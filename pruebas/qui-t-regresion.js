/* Rumbo · Prueba de regresión de los archivos compartidos (T09: curso.js, app.js, fis-motor.js).
 * Comprueba que Matemática y Física siguen igual y que los ganchos nuevos de Química funcionan y se ignoran
 * cuando una materia no los usa:
 *  - app.js: instObj copia why (ítems de tres niveles) y deja why = null en el resto.
 *  - fis-motor.js: L.sol deriva a RQUI.sol cuando la solución trae qsol; KaTeX confía solo en \htmlClass.
 *  - curso.js: CRI3, scoreOf().hiWrong por clasificación y equivalencias globales window.RUMBO_EQUIV.
 * Se carga sola (no depende de pruebas/qui-cargar.js). Uso directo: node pruebas/qui-t-regresion.js
 * Como módulo del corredor: module.exports = (ctx, t) => { t('nombre', () => { … }) }.
 */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const DIR = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(DIR, f), 'utf8');

// Contexto con KaTeX, motores y datos de Matemática y Física (en el orden de index.html), más el
// código de índices e instancias de app.js (entre sus marcadores) y, si se pide, el motor del curso.
function cargar(o) {
  o = o || {};
  const win = {};
  const ctx = vm.createContext({ window: win, console, setTimeout, clearTimeout });
  win.window = win;
  // Algunas figuras usan ids al azar: se fija el azar para que todo sea reproducible.
  vm.runInContext('Math.random = (() => { let a = 7; return () => (a = (a * 16807) % 2147483647) / 2147483647; })();', ctx);
  const run = f => vm.runInContext(read(f), ctx, { filename: f });
  run('katex.min.js');
  win.katex = win.katex || ctx.katex;
  ['temario-fis.js', 'fis-motor.js', 'temario-mat.js', 'mat-motor.js', 'mat-glosario.js', 'mat-fichas.js', 'mat-expl.js', 'data-mat.js', 'data-fis.js'].forEach(run);
  win.RUMBO_SUBJECTS = (win.RUMBO_SUBJECTS || []).filter(s => s.id === 'mat' || s.id === 'fis').concat(o.extra || []);
  if (o.equiv !== undefined) win.RUMBO_EQUIV = o.equiv;
  const app = read('app.js');
  const a = app.indexOf('// ---------- Índices del contenido ----------'), b = app.indexOf('// Respuesta correcta de una pregunta guardada');
  assert(a > 0 && b > a, 'no se encontraron los marcadores de app.js');
  vm.runInContext('var __X = (function () {' + app.slice(a, b) + '; return { Q, TOPIC, SUBJ, inst }; })();', ctx);
  const X = ctx.__X, out = { W: win, Q: X.Q, TOPIC: X.TOPIC, SUBJ: X.SUBJ, inst: X.inst, L: win.RFIS };
  if (o.curso) {
    run('repaso.js'); run('curso.js'); run('fis-curso.js'); run('mat-curso.js');
    (o.cursos || []).forEach(c => win.RumboCurso(c));
    const S = { passed: {}, attempts: [], exams: [], errors: {}, placement: {}, lessons: {}, diag: null, settings: {}, profile: {} };
    const shuffle = x => x.slice();
    const A = {
      EXT: { subj: {} }, routes: {}, SUBJECTS: win.RUMBO_SUBJECTS, SUBJ: X.SUBJ, TOPIC: X.TOPIC, Q: X.Q, get S() { return S; }, save() {}, inst: X.inst,
      newSeed: (() => { let k = 1; return () => k++; })(), isUnlocked: () => true, shuffle, orderFor: q => q.o.map((_, i) => i), LETTERS: 'ABCDE',
      esc: s => String(s), icon: () => '', subjectMastery: () => ({ avg: 0 }), mastery: () => ({ level: 0, total: 0 }), record() {}, setCleanup() {}
    };
    (win.RUMBO_PLUGINS || []).forEach(fn => fn(A));
    out.S = S; out.A = A;
    out.cur = sid => (win.__rumboCursos || {})[sid];   // { route, done, placeP, F, C } de cada materia
  }
  return out;
}

// Materia mínima de prueba (no es Química real): un tema con una plantilla de tres niveles.
function materiaPrueba(gen) {
  return {
    id: 'qzz', name: 'Prueba', short: 'PRU', color: 'qui', weight: 0, tags: [], desc: '', fisMode: true, MIS: { m1: { t: 'idea', exp: 'x' }, m2: { t: 'razón', exp: 'y' } }, ERR: {}, MICRO: {},
    niveles: [{ id: 'n0', name: 'Nivel 0', desc: '', topics: ['qz01'], base: true }, { id: 'u1', name: 'Unidad 1', desc: '', topics: ['qz11'] }],
    topics: [
      { id: 'qz01', codigo: '0.1', title: 'Base', minutes: 10, prereq: [], base: true, objetivo: [], teoria: '', ej: [], errores: [], preguntas: [{ d: 1, kind: 'concepto', gen }] },
      { id: 'qz11', codigo: '1.1', title: 'Tema', minutes: 10, prereq: [], objetivo: [], teoria: '', ej: [], errores: [], preguntas: [{ d: 1, kind: 'concepto', gen }] }
    ]
  };
}
const temarioPrueba = { umbrales: { certezaAlta: 4, pruebaSubtema: 80, exoneracion: 85, reintentoHoras: 24 }, repasoDias: [1, 3, 7, 14] };
const genWhy = R => ({ q: 'Pregunta $x$', o: [{ t: 'Bien' }, { t: 'Mal 1', mis: 'm1' }, { t: 'Mal 2' }], kind: 'concepto', key: 'k' + R.int(1, 50),
  why: { o: [{ t: 'Razón buena' }, { t: 'Razón mala', mis: 'm2' }, 'Razón mala 2'] } });

module.exports = (ctx, t) => {
  t('regresión: Matemática y Física generan todas sus instancias sin why', () => {
    const { Q, inst, L } = cargar();
    let n = 0;
    Object.keys(Q).filter(id => Q[id].subj === 'mat' || Q[id].subj === 'fis').forEach(id => {
      (Q[id].gen ? [1, 2, 3, 4, 5] : [1]).forEach(sd => {
        const q = inst(id, sd); n++;
        assert(!q.why, id + ': no debe traer why');
        assert(q.o.length >= 2, id + ': opciones');
        if (q.tex) { L.tex(q.q); L.sol(q.s); if (q.fig) L.fig(q.fig); }
      });
    });
    assert(n > 3000, 'muy pocas instancias: ' + n);
  });

  t('regresión: instObj copia why (tres niveles)', () => {
    const { Q, inst } = cargar({ extra: [materiaPrueba(genWhy)] });
    const q = inst('qz11-1', 3);
    assert.deepStrictEqual(JSON.parse(JSON.stringify(q.why)), { q: '¿Por qué?', o: ['Razón buena', 'Razón mala', 'Razón mala 2'], mis: [null, 'm2', null], c: 0 });
    assert.strictEqual(q.o[q.c], 'Bien');
    const { inst: inst2 } = cargar({ extra: [materiaPrueba(R => Object.assign(genWhy(R), { why: { q: '¿Por qué ocurre?', o: ['a', 'a'] } }))] });
    assert.throws(() => inst2('qz11-1', 1), /sin opciones distintas/, 'razones repetidas deben rechazarse');
    void Q;
  });

  t('regresión: fis-motor L.sol con qsol y trust solo para \\htmlClass', () => {
    const { W, L } = cargar();
    const s = { qsol: true, piden: 'La masa.', res: 'm = 18\\un{g}' };
    // Sin RQUI no se manda a RMAT.sol: se usa la solución genérica (muestra res).
    assert(/sol-res/.test(L.sol(s)), 'sin RQUI debe usar la solución genérica');
    W.RQUI = { sol: x => '<div class="qsol">' + x.res + '</div>' };
    assert.strictEqual(L.sol(s), '<div class="qsol">m = 18\\un{g}</div>');
    // Las soluciones de Matemática (piden sin qsol) siguen yendo a RMAT.
    const sm = { piden: 'x', pasos: [] };
    assert.strictEqual(L.sol(sm), W.RMAT.sol(sm));
    delete W.RQUI;
    const hc = L.km('\\htmlClass{qrel}{2\\,\\text{mol}}');
    assert(/class="[^"]*\bqrel\b/.test(hc), '\\htmlClass debe poner la clase');
    const hr = L.km('\\href{https://example.com}{x}');
    assert(!/<a [^>]*href/.test(hr), '\\href no debe ser de confianza');
    const bad = L.km('\\htmlClass{x" onclick="y}{z}');
    assert(!/onclick/.test(bad.replace(/<annotation[\s\S]*?<\/annotation>/g, '')), 'clase rara no debe pasar');
    const st = L.km('\\htmlStyle{color:red}{z}');
    assert(!/style="color:red/.test(st), '\\htmlStyle no debe ser de confianza');
  });

  t('regresión: curso.js CRI3 y hiWrong', () => {
    const X = cargar({ curso: true });
    const C = X.cur('mat').C;
    assert(C && C.CRI3 && C.hasWhy, 'C exporta CRI3 y hasWhy');
    const HI = C.HI;
    assert.strictEqual(C.CRI3(true, true, HI), 'domina');
    assert.strictEqual(C.CRI3(true, true, HI - 1), 'fragil');
    assert.strictEqual(C.CRI3(true, false, 5), 'fragil');
    assert.strictEqual(C.CRI3(false, true, 5), 'erronea');
    assert.strictEqual(C.CRI3(false, false, HI - 1), 'falta');
    // Ítems sin razón: igual que antes (incorrecta, sin "No lo sé", con certeza alta).
    const old = [{ ok: false, conf: 5, cri: 'erronea' }, { ok: false, conf: 5, idk: true, cri: 'erronea' }, { ok: false, conf: 2, cri: 'falta' }, { ok: true, conf: 5, cri: 'domina' }];
    assert.strictEqual(C.scoreOf(old).hiWrong.length, 1);
    // Tres niveles: respuesta bien y razón mal con certeza 5 es frágil (no bloquea); respuesta mal con certeza 5 sí.
    const tres = [{ ok: false, ansOk: true, whyOk: false, conf: 5, cri: 'fragil' }, { ok: false, ansOk: false, whyOk: true, conf: 5, cri: 'erronea' }, { ok: true, ansOk: true, whyOk: true, conf: 5, cri: 'domina' }];
    const sc = C.scoreOf(tres);
    assert.strictEqual(sc.hiWrong.length, 1); assert.strictEqual(sc.ok, 1);
  });

  t('regresión: equivalencias propias de Física y Matemática sin cambios', () => {
    const X = cargar({ curso: true });
    const f = X.cur('fis'), m = X.cur('mat');
    const all = Object.values(X.TOPIC).filter(tp => tp.subj === 'fis' || tp.subj === 'mat');
    assert(all.every(tp => !(tp.subj === 'fis' ? f : m).done(tp.id)), 'sin progreso nada está aprobado');
    X.S.passed.mt31 = { ts: Date.now(), score: '8 de 8' };
    assert(f.done('f01'), 'f01 se aprueba por mt31 (equivMat)');
    assert(/Matemática/.test(f.C.howDone('f01')), f.C.howDone('f01'));
    assert(!f.done('f02'));
  });

  t('regresión: RUMBO_EQUIV en ambos sentidos, con grupos y sin cadenas', () => {
    const qz = materiaPrueba(genWhy);
    const reglas = [
      { si: [{ sid: 'fis', tid: 'f04' }, { sid: 'fis', tid: 'f06' }], entonces: { sid: 'qzz', tid: 'qz01' } },
      { si: [{ sid: 'mat', tid: 'mt01' }], entonces: { sid: 'qzz', tid: 'qz01' } },
      { si: [{ sid: 'qzz', tid: 'qz01' }], entonces: { sid: 'fis', tid: 'f04' } },
      { si: [{ sid: 'qzz', tid: 'nada' }], entonces: { sid: 'fis', tid: 'f06' } },
      { si: ['qzz:qz01'], entonces: 'mat:mt02' }   // también como texto 'sid:tid'
    ];
    const X = cargar({ curso: true, extra: [qz], equiv: reglas, cursos: [{ sid: 'qzz', key: 'qzzc', temario: temarioPrueba }] });
    const f = X.cur('fis'), z = X.cur('qzz'), now = Date.now();
    assert(z && !z.done('qz01'));
    X.S.passed.f04 = { ts: now, score: 'x' };
    assert(!z.done('qz01'), 'grupo Y: falta f06');
    X.S.passed.f06 = { ts: now, score: 'x' };
    assert(z.done('qz01'), 'grupo Y completo');
    assert(/Física/.test(z.C.howDone('qz01')), z.C.howDone('qz01'));
    delete X.S.passed.f04; delete X.S.passed.f06;
    assert(!z.done('qz01'));
    X.S.passed.mt01 = { ts: now, score: 'x' };
    assert(z.done('qz01'), 'regla O (otra regla con el mismo entonces)');
    // Sin cadenas: qz01 aprobado solo por equivalencia no aprueba f04.
    assert(!f.done('f04'), 'no hay cadenas de equivalencias');
    // Otro sentido: aprobar qz01 por su cuenta aprueba f04 en Física.
    X.S.passed.qz01 = { ts: now, score: 'x' };
    assert(f.done('f04'));
    assert(/Prueba/.test(f.C.howDone('f04')), f.C.howDone('f04'));
    assert(!f.done('f06'), 'regla con un tema inexistente no aprueba nada');
    assert(X.cur('mat').done('mt02'), 'regla escrita como texto sid:tid');
    // Reabrir el tema anula la equivalencia (igual que antes).
    f.F().reopen.f04 = now + 1;
    assert(!f.done('f04'));
  });
};

if (require.main === module) {
  let fail = 0, n = 0;
  module.exports(null, (name, fn) => {
    n++;
    try { fn(); console.log('ok   ' + name); } catch (e) { fail++; console.log('FALLA ' + name + '\n      ' + (e && e.stack ? e.stack.split('\n').slice(0, 3).join('\n      ') : e)); }
  });
  console.log(`${n - fail} de ${n} pruebas bien`);
  process.exit(fail ? 1 : 0);
}
