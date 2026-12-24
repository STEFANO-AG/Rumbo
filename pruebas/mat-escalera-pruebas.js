/* Rumbo · Pruebas de la escalera de refuerzo de Matemática (mat-escalera.js), con reloj simulado.
 * El motor no lee la hora: cada llamada recibe t. Aquí t avanza a mano (días y horas), así se prueban
 * caminos que en la vida real tardan semanas.
 * Uso: node pruebas/mat-escalera-pruebas.js            (todas)
 *      node pruebas/mat-escalera-pruebas.js --traza    (además imprime el recorrido de ejemplo de CAMBIOS.md)
 */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const DIR = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(DIR, f), 'utf8');

// ---------- Carga ----------
// base: solo temario y escalera (motor puro). conApp: además KaTeX, datos de Matemática, el índice de app.js,
// curso.js, mat-curso.js y el plugin de la escalera con una app mínima (sin DOM).
function cargar(conApp) {
  const win = {};
  const ctx = vm.createContext({ window: win, console, setTimeout, clearTimeout });
  win.window = win;
  vm.runInContext('Math.random = (() => { let a = 7; return () => (a = (a * 16807) % 2147483647) / 2147483647; })();', ctx);
  const run = f => vm.runInContext(read(f), ctx, { filename: f });
  if (!conApp) { run('temario-mat.js'); run('mat-escalera.js'); return { W: win }; }
  run('katex.min.js'); win.katex = win.katex || ctx.katex;
  ['temario-fis.js', 'fis-motor.js', 'temario-mat.js', 'mat-motor.js', 'mat-glosario.js', 'mat-fichas.js', 'mat-expl.js', 'data-mat.js', 'data-fis.js'].forEach(run);
  win.RUMBO_SUBJECTS = (win.RUMBO_SUBJECTS || []).filter(s => s.id === 'mat' || s.id === 'fis');
  const app = read('app.js');
  const a = app.indexOf('// ---------- Índices del contenido ----------'), b = app.indexOf('// Respuesta correcta de una pregunta guardada');
  assert(a > 0 && b > a, 'no se encontraron los marcadores de app.js');
  vm.runInContext('var __X = (function () {' + app.slice(a, b) + '; return { Q, TOPIC, SUBJ, inst }; })();', ctx);
  const X = ctx.__X;
  run('repaso.js'); run('curso.js'); run('fis-curso.js'); run('mat-curso.js'); run('mat-escalera.js');
  const S = { passed: {}, attempts: [], exams: [], errors: {}, placement: {}, lessons: {}, diag: null, settings: {}, profile: {} };
  const A = {
    EXT: { subj: {} }, routes: {}, SUBJECTS: win.RUMBO_SUBJECTS, SUBJ: X.SUBJ, TOPIC: X.TOPIC, Q: X.Q, get S() { return S; }, save() {}, inst: X.inst,
    newSeed: (() => { let k = 1; return () => k++; })(), isUnlocked: () => true, shuffle: x => x.slice(), orderFor: q => q.o.map((_, i) => i), LETTERS: 'ABCDE',
    esc: s => String(s), icon: () => '', sw: () => '', subjectMastery: () => ({ avg: 0 }), mastery: () => ({ level: 0, total: 0 }), record() {}, setCleanup() {}, qhead: () => '', msol: () => '', mq: (q, x) => String(x), qfig: () => '', fmtDate: t => new Date(t).toISOString().slice(0, 10)
  };
  (win.RUMBO_PLUGINS || []).forEach(fn => fn(A));
  return { W: win, X, S, A };
}

// ---------- Reloj simulado ----------
const T0 = new Date(2027, 0, 10, 10, 0, 0).getTime();   // domingo 10 de enero de 2027, 10:00
const DAY = 864e5;
const en = (dias, horas) => { const d = new Date(T0); d.setDate(d.getDate() + dias); d.setHours(horas == null ? 10 : horas); return d.getTime(); };
const ymd = t => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

const { W } = cargar(false);
const R = W.RESC, CE = W.RUMBO_TEMARIO_MAT.escalera;
// Motor con un mapa de temas previos de prueba: mt15 → [mt13 (dominio 2), mt03 (dominio 0)].
function mk(o) {
  o = o || {};
  let examen = o.examen == null ? null : o.examen;
  const dom = Object.assign({ mt13: 2, mt03: 0, mt31: 1, mt11: 1 }, o.dom || {});
  const M = R.motor(Object.assign({}, CE, o.C || {}), {
    previos: tid => (o.previos ? o.previos(tid) : (CE.temasPrevios[tid] || [])),
    dominio: p => dom[p] || 0, orden: p => ['mt03', 'mt11', 'mt13', 'mt31'].indexOf(p),
    sinNivel3: tid => (CE.sinNivel3 || []).includes(tid), examen: () => examen
  });
  M.setExamen = v => { examen = v; };
  return M;
}
const OK = true, MAL = false;
// Los objetos del motor vienen de otro contexto (vm): se comparan por su JSON.
const igual = (a, b, m) => assert.strictEqual(JSON.stringify(a), JSON.stringify(b), m);

const pruebas = [];
const t = (n, f) => pruebas.push([n, f]);

// ---------- 1. Caminos ----------
t('acierto inmediato: fallo → corrección → acierto → repaso a los 2 días → logrado → repaso a los 5 → dominado', () => {
  const M = mk(), E = {};
  assert.strictEqual(M.responder(E, 'mt15', MAL, en(0), { qid: 'mt15-2' }).tipo, 'n1');
  assert.strictEqual(M.paso(E.mt15).n, 1);
  const ev = M.responder(E, 'mt15', OK, en(0, 11), { qid: 'mt15-2' });
  assert.strictEqual(ev.tipo, 'espera');
  assert.strictEqual(ymd(ev.fecha), ymd(en(2)), 'primer repaso a los 2 días');
  // Aunque acierte, pasa por el repaso: el día 1 todavía no toca.
  assert.strictEqual(M.actual(E, 'mt15', en(1)).fase, 'n4-espera');
  assert.strictEqual(M.hoy(E, en(1)).length, 0);
  assert.strictEqual(M.actual(E, 'mt15', en(2, 7)).fase, 'n4');
  igual(M.hoy(E, en(2)).map(x => x.tid), ['mt15']);
  assert.strictEqual(M.responder(E, 'mt15', OK, en(2), { qid: 'mt15-1' }).tipo, 'sigue');
  const l = M.responder(E, 'mt15', OK, en(2), { qid: 'mt15-3' });
  assert.strictEqual(l.tipo, 'repaso-logrado');
  assert.strictEqual(ymd(l.fecha), ymd(en(7)), 'segundo repaso 5 días después del primero');
  M.actual(E, 'mt15', en(7));
  M.responder(E, 'mt15', OK, en(7), {});
  assert.strictEqual(M.responder(E, 'mt15', OK, en(7), {}).tipo, 'dominado');
  assert.strictEqual(E.mt15.fase, 'dominado');
  assert.strictEqual(M.paso(E.mt15), null);
});

t('lección que funciona: 2 fallos en los últimos 4 → lección → 2 de 3 → espera del repaso', () => {
  const M = mk(), E = {};
  M.responder(E, 'mt15', MAL, en(0));
  assert.strictEqual(M.responder(E, 'mt15', MAL, en(0)).tipo, 'n2');
  assert.strictEqual(E.mt15.fase, 'n2-leccion');
  assert.strictEqual(M.paso(E.mt15).n, 2);
  // Mientras no vea la lección, otros ejercicios no cambian de nivel.
  assert.strictEqual(M.responder(E, 'mt15', OK, en(0)).tipo, 'libre');
  assert.strictEqual(E.mt15.fase, 'n2-leccion');
  assert.strictEqual(M.leccionVista(E, 'mt15', en(0)).tipo, 'n2-ej');
  M.responder(E, 'mt15', OK, en(0)); M.responder(E, 'mt15', MAL, en(0));
  assert.strictEqual(M.responder(E, 'mt15', OK, en(0)).tipo, 'espera');
});

t('regla de 2 fallos en los últimos 4: un fallo viejo fuera de la ventana no cuenta', () => {
  const M = mk(), E = {};
  M.responder(E, 'mt15', MAL, en(0));            // entra al nivel 1
  M.responder(E, 'mt15', OK, en(0));             // acierta → espera
  M.actual(E, 'mt15', en(2));
  [OK, OK].forEach(x => M.responder(E, 'mt15', x, en(2)));   // repaso logrado
  M.actual(E, 'mt15', en(7));
  M.responder(E, 'mt15', MAL, en(7)); M.responder(E, 'mt15', OK, en(7)); M.responder(E, 'mt15', MAL, en(7));   // repaso fallado → nivel 1
  assert.strictEqual(E.mt15.fase, 'n1');
  // últimos 4: OK, MAL, OK, MAL → ya hay 2 fallos; un fallo más sube a la lección.
  assert.strictEqual(M.responder(E, 'mt15', MAL, en(7)).tipo, 'n2');
});

function hastaChequeo(M, E, tid) {
  M.responder(E, tid, MAL, en(0)); M.responder(E, tid, MAL, en(0));
  M.leccionVista(E, tid, en(0));
  M.responder(E, tid, MAL, en(0)); M.responder(E, tid, OK, en(0));
  return M.responder(E, tid, MAL, en(0));
}
t('tema previo bien: 1 de 3 tras la lección → chequeo (el de menor dominio primero) → bien → vuelta → 2 de 3 → espera', () => {
  const M = mk(), E = {};
  const ev = hastaChequeo(M, E, 'mt15');
  assert.strictEqual(ev.tipo, 'n3');
  assert.strictEqual(ev.previo, 'mt03', 'mt03 tiene menor dominio que mt13');
  igual(E.mt15.prev.map(p => p.tid), ['mt03', 'mt13']);
  assert.strictEqual(M.paso(E.mt15).n, 3);
  M.responderPrevio(E, 'mt15', OK, en(0)); M.responderPrevio(E, 'mt15', MAL, en(0));
  const b = M.responderPrevio(E, 'mt15', OK, en(0));
  assert.strictEqual(b.tipo, 'previo-bien-n3'); assert.strictEqual(b.bien, 'mt03'); assert.strictEqual(b.previo, 'mt13');
  [OK, OK, OK].forEach(x => M.responderPrevio(E, 'mt15', x, en(0)));
  assert.strictEqual(E.mt15.fase, 'n3-vuelta');
  M.responder(E, 'mt15', OK, en(0)); M.responder(E, 'mt15', MAL, en(0));
  assert.strictEqual(M.responder(E, 'mt15', OK, en(0)).tipo, 'espera');
});

t('tema previo flojo: corrección y lección del tema previo, luego el siguiente previo', () => {
  const M = mk(), E = {};
  hastaChequeo(M, E, 'mt15');
  M.responderPrevio(E, 'mt15', MAL, en(0)); M.responderPrevio(E, 'mt15', OK, en(0));
  const f = M.responderPrevio(E, 'mt15', MAL, en(0));
  assert.strictEqual(f.tipo, 'previo-flojo'); assert.strictEqual(f.previo, 'mt03');
  assert.strictEqual(E.mt15.fase, 'n3-leccion-previo');
  const v = M.leccionVista(E, 'mt15', en(0));
  assert.strictEqual(v.tipo, 'n3'); assert.strictEqual(v.previo, 'mt13');
  assert.strictEqual(E.mt15.prev[0].est, 'leccion');
});

t('vuelta con pausa: 0 o 1 de 3 en la vuelta → pausa hasta mañana → nivel 1 con ejercicios nuevos', () => {
  const M = mk(), E = {};
  hastaChequeo(M, E, 'mt15');
  for (let k = 0; k < 6; k++) M.responderPrevio(E, 'mt15', OK, en(0));
  assert.strictEqual(E.mt15.fase, 'n3-vuelta');
  M.responder(E, 'mt15', MAL, en(0)); M.responder(E, 'mt15', OK, en(0));
  const p = M.responder(E, 'mt15', MAL, en(0, 20));
  assert.strictEqual(p.tipo, 'pausa');
  assert.strictEqual(ymd(p.fecha), ymd(en(1)));
  assert.strictEqual(M.paso(E.mt15).n, 3, 'la pausa muestra el paso donde quedó');
  assert.strictEqual(M.responder(E, 'mt15', OK, en(0, 22)).tipo, 'en-pausa');
  assert.strictEqual(M.hoy(E, en(0, 23)).length, 0, 'en pausa no aparece en Repasos de hoy');
  assert.strictEqual(M.actual(E, 'mt15', en(1, 0)).fase, 'n1');
  igual(M.hoy(E, en(1)).map(x => x.tid), ['mt15']);
});

t('repaso fallado: 4 ejercicios sin 2 seguidos (o ya imposible) → nivel 1 y los repasos logrados se pierden', () => {
  const M = mk(), E = {};
  M.responder(E, 'mt15', MAL, en(0)); M.responder(E, 'mt15', OK, en(0));
  M.actual(E, 'mt15', en(2));
  M.responder(E, 'mt15', MAL, en(2)); M.responder(E, 'mt15', OK, en(2));
  assert.strictEqual(M.responder(E, 'mt15', MAL, en(2)).tipo, 'repaso-fallado', 'con 1 ejercicio restante ya no caben 2 seguidos');
  assert.strictEqual(E.mt15.fase, 'n1'); igual(E.mt15.rep, []);
  // Y con aciertos al final dentro de 4: MAL, OK, OK → logrado.
  const E2 = {};
  M.responder(E2, 'mt15', MAL, en(0)); M.responder(E2, 'mt15', OK, en(0)); M.actual(E2, 'mt15', en(2));
  M.responder(E2, 'mt15', MAL, en(2)); M.responder(E2, 'mt15', OK, en(2));
  assert.strictEqual(M.responder(E2, 'mt15', OK, en(2)).tipo, 'repaso-logrado');
});

t('dominio solo con 2 repasos logrados en días distintos (dos el mismo día cuentan como uno)', () => {
  const M = mk({ examen: en(1) }), E = {};   // examen mañana: el repaso queda para hoy
  M.responder(E, 'mt15', MAL, en(0)); const e = M.responder(E, 'mt15', OK, en(0));
  assert.strictEqual(ymd(e.fecha), ymd(en(0)));
  M.actual(E, 'mt15', en(0, 12)); M.responder(E, 'mt15', OK, en(0, 12));
  assert.strictEqual(M.responder(E, 'mt15', OK, en(0, 12)).tipo, 'repaso-logrado');
  M.actual(E, 'mt15', en(0, 13)); M.responder(E, 'mt15', OK, en(0, 13));
  assert.strictEqual(M.responder(E, 'mt15', OK, en(0, 13)).tipo, 'repaso-logrado', 'el mismo día no da dominio');
  assert.strictEqual(E.mt15.rep.length, 1);
  M.setExamen(null);
  M.actual(E, 'mt15', en(0, 14)); M.responder(E, 'mt15', OK, en(0, 14)); M.responder(E, 'mt15', OK, en(0, 14));
  assert.strictEqual(E.mt15.rep.length, 1);
  assert.strictEqual(M.actual(E, 'mt15', en(1)).fase, 'n4-espera', 'sin examen, el siguiente es a los 5 días');
  M.actual(E, 'mt15', en(5)); M.responder(E, 'mt15', OK, en(5));
  assert.strictEqual(M.responder(E, 'mt15', OK, en(5)).tipo, 'dominado');
});

// ---------- 2. Límite de profundidad ----------
t('profundidad: el chequeo de un tema previo no toca su propia escalera ni baja otro nivel; máximo 2 previos', () => {
  const M = mk({ previos: () => ['mt03', 'mt11', 'mt13', 'mt31'] }), E = {};
  hastaChequeo(M, E, 'mt15');
  assert.strictEqual(E.mt15.prev.length, 2);
  for (let k = 0; k < 3; k++) M.responderPrevio(E, 'mt15', MAL, en(0));
  assert.strictEqual(E.mt15.fase, 'n3-leccion-previo');
  assert.strictEqual(E.mt03, undefined, 'el tema previo no abre su propio estado');
  assert.strictEqual(E.mt11, undefined);
});
t('N2 (problemas combinados) y temas sin previos: sin nivel 3, pasan directo a la pausa', () => {
  const M = mk({ previos: tid => (tid === 'mt01' ? [] : ['mt55', 'mt62']) }), E = {};
  assert.strictEqual(hastaChequeo(M, E, 'mt80').tipo, 'pausa');
  assert.strictEqual(hastaChequeo(M, E, 'mt01').tipo, 'pausa');
});

// ---------- 3. Ejercicios agotados ----------
t('elegir: con una plantilla de una sola instancia (agotada) se usa otra; si todas están agotadas, se repite la menos reciente y se avisa', () => {
  const az = () => 0;
  let r = R.elegir({ qids: ['a', 'b'], agotada: id => id === 'a', azar: az });
  igual(r, { qid: 'b', repetida: false });
  r = R.elegir({ qids: ['a'], agotada: () => true, azar: az });
  igual(r, { qid: 'a', repetida: true });
  r = R.elegir({ qids: ['a', 'b', 'c'], agotada: () => true, reciente: id => ({ a: 5, b: -1, c: 2 })[id], azar: az });
  igual(r, { qid: 'b', repetida: true });
  r = R.elegir({ qids: ['a', 'b', 'c'], avoid: ['a'], calc: id => id === 'c', preferCalc: true, azar: az });
  assert.strictEqual(r.qid, 'c');
});

// ---------- 4. Examen cercano ----------
t('calendario con fecha de examen: 15 % de los días, entre 1 y 7, nunca después del día anterior al examen', () => {
  const M = mk();
  const f = (dias, k) => { M.setExamen(en(dias, 0)); return Math.round((M.fechaRepaso(k || 0, en(0)) - en(0, 0)) / DAY); };
  assert.strictEqual(f(30), 5, '15 % de 30 = 4,5 → 5');
  assert.strictEqual(f(100), 7, 'máximo 7');
  assert.strictEqual(f(10), 2, '15 % de 10 = 1,5 → 2');
  assert.strictEqual(f(4), 1, 'mínimo 1');
  assert.strictEqual(f(2), 1, 'examen en 2 días: el repaso es mañana (el día anterior al examen)');
  assert.strictEqual(f(1), 0, 'examen mañana: queda para hoy');
  assert.strictEqual(f(0), 0, 'examen hoy: queda para hoy');
  M.setExamen(en(-3, 0));
  assert.strictEqual(Math.round((M.fechaRepaso(0, en(0)) - en(0, 0)) / DAY), 2, 'examen pasado: como sin fecha');
  assert.strictEqual(Math.round((M.fechaRepaso(1, en(0)) - en(0, 0)) / DAY), 5);
  // Con una fracción alta se ve el tope del día anterior al examen.
  const M2 = mk({ C: { conFechaExamen: { fraccion: 0.9, minDias: 1, maxDias: 7, ultimoDiaAntesDelExamen: 1 } } });
  M2.setExamen(en(5, 0));
  assert.strictEqual(Math.round((M2.fechaRepaso(0, en(0)) - en(0, 0)) / DAY), 4, 'nunca después del día anterior');
});

// ---------- 5. Saltar un paso y límite de 8 ----------
t('«Prefiero intentar otro ejercicio»: se registra, no cambia de nivel y cuenta para el límite de 8 (corte hasta mañana)', () => {
  const M = mk(), E = {};
  M.responder(E, 'mt15', MAL, en(0)); M.responder(E, 'mt15', MAL, en(0));
  assert.strictEqual(E.mt15.fase, 'n2-leccion');
  let ev;
  for (let k = 1; k <= 8; k++) { M.saltar(E, 'mt15', en(0)); ev = M.responder(E, 'mt15', k % 2 === 0, en(0), { libre: true }); if (k < 8) assert.strictEqual(ev.tipo, 'libre'); }
  assert.strictEqual(ev.tipo, 'corte');
  assert.strictEqual(E.mt15.saltos, 8);
  assert.strictEqual(E.mt15.fase, 'n2-leccion', 'el corte no cambia el paso');
  assert.strictEqual(M.hoy(E, en(0, 20)).length, 0);
  assert.strictEqual(M.responder(E, 'mt15', OK, en(0, 21)).tipo, 'en-pausa');
  assert.strictEqual(M.actual(E, 'mt15', en(1)).hasta, null);
  igual(M.hoy(E, en(1)).map(x => x.tid), ['mt15']);
  assert.strictEqual(E.mt15.seg, 8, 'el contador sigue hasta que cambie de paso');
  M.leccionVista(E, 'mt15', en(1));
  assert.strictEqual(E.mt15.seg, 0);
});
t('acertar con pistas no cuenta ni a favor ni en contra', () => {
  const M = mk(), E = {};
  M.responder(E, 'mt15', MAL, en(0));
  assert.strictEqual(M.responder(E, 'mt15', OK, en(0), { help: true }).tipo, 'nada');
  assert.strictEqual(E.mt15.fase, 'n1');
});

// ---------- 6 y 7. Con la app: respuestas escritas, modos y elección real ----------
const APP = cargar(true);
const Mo = APP.W.RMAT;
t('respuesta escrita equivalente: «12.5», «12,5», «25/2» y «12,50» valen igual; 0,125 no', () => {
  const { inst } = APP.X;
  let q = null;
  for (let s = 1; s < 400 && !q; s++) { const x = inst('mt15-2', s); if (x.ans && x.ans.t === 'num' && x.ans.v.d === 2) q = x; }
  assert(q, 'no hay una instancia de mt15-2 con respuesta n/2');
  const v = q.ans.v.n / 2, dec = String(v), coma = dec.replace('.', ',');
  [dec, coma, `${q.ans.v.n}/2`, coma + '0'].forEach(a => assert.strictEqual(Mo.check(q.ans, { m0: { a } }, q).ok, true, a));
  assert.strictEqual(Mo.check(q.ans, { m0: { a: String(v / 100).replace('.', ',') } }, q).ok, false);
  // Y la escalera recibe un acierto: no entra al nivel 1.
  const S = APP.S; S.matc = S.matc || {};
  APP.W.RUMBO_ON_RECORD.forEach(f => f('mt15-2', Mo.check(q.ans, { m0: { a: dec } }, q).ok, { mode: 'practice' }));
  assert(!S.matc.esc || !S.matc.esc.mt15 || S.matc.esc.mt15.fase === 'fuera');
});
t('modos: práctica activa la escalera; diagnóstico, simulacro y tests solo dejan una corrección pendiente; la escalera ignora sus propios avisos', () => {
  const S = APP.S, rec = (q, ok, o) => APP.W.RUMBO_ON_RECORD.forEach(f => f(q, ok, o));
  rec('mt31-4', false, { mode: 'practice', seed: 3, sel: 1 });
  assert.strictEqual(S.matc.esc.mt31.fase, 'n1'); assert.strictEqual(S.matc.esc.mt31.pend, null);
  rec('mt53-5', false, { mode: 'diag', seed: 4, sel: 2 });
  assert.strictEqual(S.matc.esc.mt53.fase, 'n1'); assert.strictEqual(S.matc.esc.mt53.pend.modo, 'diag');
  assert.strictEqual(S.matc.esc.mt53.err.visto, false, 'la corrección muestra el ejercicio fallado');
  rec('mt53-5', false, { mode: 'exam' });
  assert.strictEqual(S.matc.esc.mt53.fase, 'n1', 'un simulacro no sube de nivel');
  rec('mt11-1', false, { mode: 'practice', prueba: true });
  assert.strictEqual(S.matc.esc.mt11.fase, 'n1'); assert.strictEqual(S.matc.esc.mt11.pend.modo, 'test');
  rec('mt21-1', false, { mode: 'escalera' });
  assert(!S.matc.esc.mt21);
  rec('f01-1', false, { mode: 'practice' });
  igual(Object.keys(S.matc.esc).sort(), ['mt11', 'mt15', 'mt31', 'mt53'].filter(k => S.matc.esc[k]).sort());
  assert.strictEqual(APP.W.RESC.app.M.hoy(S.matc.esc, Date.now())[0].st.pend != null, true, 'las correcciones pendientes van primero');
});
t('Matemática no usa el repaso viejo de problemas equivalentes (lo hace la escalera)', () => {
  assert(APP.W.RUMBO_REPASO_PROPIO.includes('mat'));
});
t('elección real: subtema con todas las plantillas agotadas → repite la de uso menos reciente, se avisa en el registro y la instancia es la vista hace más tiempo', () => {
  const S = APP.S, { inst, TOPIC } = APP.X, K = APP.A.EXT.subj.mat.esc;
  S.matc.seen = S.matc.seen || {};
  TOPIC.mt05.qids.forEach(id => { const ks = new Set(); for (let k = 1; k <= 60; k++) ks.add(inst(id, k * 7919).key); for (let k = 1; k <= 3000; k++) ks.add(inst(id, k).key); S.matc.seen[id] = [...ks]; });
  assert(TOPIC.mt05.qids.every(K.exhausted));
  S.matc.esc.mt05 = APP.W.RESC.app.M.actual({}, 'mt05', Date.now());
  const qid = APP.W.RESC.app.plantilla('mt05', [], true);
  assert(TOPIC.mt05.qids.includes(qid));
  assert.strictEqual(S.matc.esc.mt05.agotados, 1);
  const seen = S.matc.seen[qid], n = seen.length, antes = seen.slice(), it = K.mk(qid), key = inst(qid, it.seed).key;
  assert(antes.includes(key), 'repite una instancia ya vista (no hay nuevas)');
  assert.strictEqual(seen.length, n);
  assert.strictEqual(seen[seen.length - 1], key, 'la instancia elegida pasa al final de la lista (la próxima vez se elige otra)');
});
t('cada subtema de Matemática tiene lección y al menos una plantilla elegible', () => {
  const { TOPIC } = APP.X, K = APP.A.EXT.subj.mat.esc;
  APP.X.SUBJ.mat.topics.filter(x => !x.pending).forEach(x => {
    assert(K.lesson(x.id).length > 200, x.id + ': lección vacía');
    const q = APP.W.RESC.app.plantilla(x.id, [], true);
    assert(TOPIC[x.id].qids.includes(q), x.id);
  });
});
t('mapa de temas previos: todos existen y ninguno es el propio subtema', () => {
  const { TOPIC } = APP.X, P = CE.temasPrevios;
  Object.keys(P).forEach(k => { assert(TOPIC[k], k); P[k].forEach(p => { assert(TOPIC[p], p); assert.notStrictEqual(p, k); }); });
  CE.sinNivel3.forEach(k => assert(TOPIC[k], k));
});

// ---------- Corredor ----------
let ok = 0;
const fallos = [];
pruebas.forEach(([n, f]) => { try { f(); ok++; } catch (e) { fallos.push(n + '\n    ' + (e && e.message)); } });
console.log(`Escalera: ${ok} de ${pruebas.length} pruebas correctas.`);
fallos.forEach(x => console.log('  FALLA: ' + x));

// ---------- Recorrido de ejemplo (para CAMBIOS.md) ----------
if (process.argv.includes('--traza')) {
  const M = mk(), E = {}, L = [];
  const dia = t => ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'][new Date(t).getDay()] + ' ' + ymd(t).slice(5);
  const paso = () => { const p = M.paso(E.mt15); return p ? `paso ${p.n}/4 (${p.nombre})` : E.mt15.fase; };
  const log = (t, que, ev) => L.push(`${dia(t)} | ${que.padEnd(46)} | ${(ev && ev.tipo || '').padEnd(15)} | ${paso()}${E.mt15.due && E.mt15.fase === 'n4-espera' ? ' · repaso ' + dia(E.mt15.due) : ''}${E.mt15.hasta ? ' · se retoma ' + dia(E.mt15.hasta) : ''}`);
  log(en(0), 'Práctica: falla porcentajes sucesivos', M.responder(E, 'mt15', MAL, en(0), { qid: 'mt15-2' }));
  log(en(0), 'Corrección: falla el parecido', M.responder(E, 'mt15', MAL, en(0), { qid: 'mt15-2' }));
  log(en(0), 'Ve la lección completa', M.leccionVista(E, 'mt15', en(0)));
  [MAL, OK, MAL].forEach((x, i) => log(en(0), `Ejercicio nuevo ${i + 1} de 3: ${x ? 'acierta' : 'falla'}`, M.responder(E, 'mt15', x, en(0))));
  [OK, OK, MAL].forEach((x, i) => log(en(0), `Chequeo de 0.3 Fracciones, ${i + 1} de 3: ${x ? 'acierta' : 'falla'}`, M.responderPrevio(E, 'mt15', x, en(0))));
  [MAL, OK, MAL].forEach((x, i) => log(en(0), `Chequeo de 1.3 Racionales, ${i + 1} de 3: ${x ? 'acierta' : 'falla'}`, M.responderPrevio(E, 'mt15', x, en(0))));
  log(en(0), 'Ve la lección de 1.3 Racionales', M.leccionVista(E, 'mt15', en(0)));
  [OK, MAL, OK].forEach((x, i) => log(en(0), `Vuelta ${i + 1} de 3: ${x ? 'acierta' : 'falla'}`, M.responder(E, 'mt15', x, en(0))));
  M.actual(E, 'mt15', en(2)); log(en(2), 'Llega el día del repaso', null);
  [MAL, OK, OK].forEach((x, i) => log(en(2), `Repaso 1, ejercicio ${i + 1}: ${x ? 'acierta' : 'falla'}`, M.responder(E, 'mt15', x, en(2))));
  M.actual(E, 'mt15', en(7)); log(en(7), 'Llega el día del segundo repaso', null);
  [OK, OK].forEach((x, i) => log(en(7), `Repaso 2, ejercicio ${i + 1}: acierta`, M.responder(E, 'mt15', x, en(7))));
  console.log('\n' + L.join('\n'));
}
process.exitCode = fallos.length ? 1 : 0;
