/* Rumbo · Verificación de las guías de Física, Química y Lenguaje (node, sin dependencias).
 *
 *   node pruebas/cursos-verificar.js                      todo (6 semillas por plantilla)
 *   node pruebas/cursos-verificar.js --solo fis           una materia (fis, qui, len)
 *   node pruebas/cursos-verificar.js --tema f21,f22       esos subtemas (con todos sus avisos)
 *   node pruebas/cursos-verificar.js --ver f21-1          muestra una plantilla: enunciado, opciones, error de cada una, bloques
 *   node pruebas/cursos-verificar.js --semillas 40        más semillas
 *
 * Falla (código 1) si: a un subtema le falta su lección o alguna de las 8 partes; una plantilla no tiene explicación
 * propia (RUMBO_GUIA.expl) o le falta «Qué piden», la ficha o un «¿Por qué?» concreto; un enlace apunta a una ficha que no
 * existe; una igualdad numérica no da; KaTeX no puede dibujar algo; una clave de error (mis) o de microlección (micro) no
 * existe. Avisa si hay palabras prohibidas, frases de más de 22 palabras o textos largos.
 */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const RAIZ = path.resolve(__dirname, '..'), args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 && args[i + 1] ? args[i + 1] : d; };
const SEM = +opt('--semillas', 6), SOLO = opt('--solo', null), TEMAS = opt('--tema', null) && new Set(opt('--tema').split(',')), VER = opt('--ver', null);

function cargar() {
  const W = { console: { log() {}, warn: m => errs.push(String(m)), error: (...m) => errs.push(m.join(' ')) }, setTimeout, clearTimeout, RUMBO_SUBJECTS: [], RUMBO_PLUGINS: [], __rlenSilencio: true };
  W.window = W; W.self = W; vm.createContext(W);
  const html = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
  const fuera = /^(app|curso|repaso|formulario|mat-escalera|qui-tarjetas|(mat|fis|qui|len)-curso)\.js$/;
  [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(f => !fuera.test(f)).forEach(f => {
    try { new vm.Script(fs.readFileSync(path.join(RAIZ, f), 'utf8'), { filename: f }).runInContext(W); } catch (e) { errs.push(`${f}: ${e.stack.split('\n').slice(0, 5).join(' | ')}`); }
  });
  const app = fs.readFileSync(path.join(RAIZ, 'app.js'), 'utf8');
  const i1 = app.indexOf('// ---------- Índices del contenido ----------'), i2 = app.indexOf('// Respuesta correcta de una pregunta guardada');
  new vm.Script("(function(){'use strict';\n" + app.slice(i1, i2) + '\nwindow.__A = { SUBJ, TOPIC, Q, inst };\n})();', { filename: 'app.js[indices]' }).runInContext(W);
  return W;
}
const errs = [], W = cargar(), { SUBJ, TOPIC, Q, inst } = W.__A, M = W.RMAT, L = W.RFIS, G = W.RUMBO_GUIA, FI = G.fichas, CK = M.explCheck;
const fallos = [], avisos = [], F_ = (d, t) => fallos.push(`${d}: ${t}`), A_ = (d, t) => avisos.push(`${d}: ${t}`);
errs.concat([]).forEach(e => F_('carga', e));

if (VER) {
  VER.split(',').forEach(id => [11, 222, 3333].forEach(s => {
    const q = inst(id, s), p = M.explPartes(q), t = x => String(x == null ? '' : x).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    console.log(`\n=== ${id} · ${q.tipo} · ${q.kind} · semilla ${s}\nPregunta: ${t(q.q)} ${t(q.qk)}`);
    q.o.forEach((o, i) => console.log(`  ${i === q.c ? '✓' : ' '} ${t(o)}   [${(q.mis || [])[i] || ''}]`));
    if (q.lhtml) console.log('Tipo:', q.inst && q.inst.tipo, '\nSolución:', t(q.s)); else console.log('Solución:', JSON.stringify(q.s).slice(0, 1500));
    if (p) p.bloques.forEach((b, i) => console.log(`  bloque ${i + 1} (${b.k}): ${b.t || ''} ${b.tex ? JSON.stringify(b.tex) : ''}`));
  }));
  process.exit(0);
}

const PROH = /\b(simplemente|obviamente|evidentemente|claramente|es fácil|basta con|como ya sabes|trivial|sencillamente)\b/i;
const sin = s => CK.fueraMath(s).replace(CK.LINK, (m, id, t) => t || 'ficha');
const pal = s => sin(s).split(/\s+/).filter(w => /[A-Za-zÁÉÍÓÚáéíóúñ0-9]/.test(w)).length + (String(s).match(/\$[^$]+\$/g) || []).length;
const frases = s => String(s).replace(/\$[^$]+\$/g, 'X').split(/(?<=[.?!])\s+(?=[A-ZÁÉÍÓÚÑ¿¡«“"X])/);
const est = { ok: 0, sv: 0 };
const TRUST = c => c.command === '\\htmlClass' || (c.command === '\\htmlData' && Object.keys(c.attributes || {}).join() === 'data-g');
const vistos = new Set();
function katex(d, s) {
  String(s).replace(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, (x, a, b) => {
    const t = M.marca(a != null ? a : b); if (vistos.has(t)) return x; vistos.add(t);
    try { W.katex.renderToString(t.replace(/_\{([a-záéíóúñ]{2,})\}/g, (m, w) => (/^[xyz]+$/.test(w) ? m : `_{\\text{${w}}}`)), { throwOnError: true, macros: Object.assign({}, L.MACROS), strict: 'ignore', trust: TRUST }); }
    catch (e) { F_(d, `KaTeX no puede dibujar: ${a || b} (${e.message.slice(0, 90)})`); }
    return x;
  });
}
const sinUn = s => String(s).replace(/\\uf\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}\{[^{}]*\}/g, '').replace(/\\(?:un|mathrm|text)\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}/g, '').replace(/\\ /g, '');
function texto(d, s, max) {
  if (s == null || s === '') return; s = String(s);
  if ((s.match(/\$/g) || []).length % 2) F_(d, 'signo $ sin cerrar: ' + s.slice(0, 80));
  if (/undefined|NaN|\[object/.test(s)) F_(d, 'texto roto: ' + s.slice(0, 80));
  if (/[^\\]\\(?![\\$%#_{},;:!| a-zA-Z])/.test(s)) A_(d, 'barra invertida suelta');
  if (/[\u0007\u0008\u000b\u000c]|\t/.test(s)) F_(d, 'carácter de control: falta una barra (\\\\) en una fórmula');
  if (/(?:^|[^\\a-zA-Z])(?:dfrac|frac|cdot|text|overline|sqrt|theta|circ|un|ce|times)\{/.test(s)) F_(d, 'comando TeX sin barra: ' + s.slice(0, 80));
  const c = CK.checkText(s); c.malas.forEach(m => F_(d, 'la igualdad no da: ' + m));
  if (/\\un|\\uf|\\mathrm|\\text/.test(s)) { const u = CK.checkText(sinUn(s)); u.malas.forEach(m => A_(d, 'revisa esta igualdad (sin mirar unidades no da): ' + m)); est.ok += u.ok; est.sv += u.sinVerificar; } else { est.ok += c.ok; est.sv += c.sinVerificar; }
  let m; CK.LINK.lastIndex = 0; while ((m = CK.LINK.exec(s))) if (!FI[m[1]]) F_(d, 'enlace a una ficha que no existe: ' + m[1]);
  katex(d, s);
  const f = sin(s); if (PROH.test(f)) A_(d, 'palabra prohibida: ' + f.match(PROH)[0]);
  if (/\b(vos|tenés|podés|vosotros|coged)\b/i.test(f)) A_(d, 'no es español de Ecuador con tú');
  frases(s).forEach(x => { const n = pal(x); if (n > 22) A_(d, `frase de ${n} palabras: «${x.slice(0, 60)}…»`); });
  if (max && pal(s) > max) A_(d, `${pal(s)} palabras (máx. ${max})`);
}
function porque(d, p) {
  if (!Array.isArray(p) || p.length !== 2) return F_(d, '«por» debe ser [pregunta, respuesta]');
  if (!/^¿.+\?$/.test(String(p[0]).trim())) F_(d, 'el título del «¿Por qué?» debe ser una pregunta: ' + p[0]);
  if (/^¿por qué\?$/i.test(String(p[0]).trim())) F_(d, 'el «¿Por qué?» debe ser una pregunta concreta');
  texto(d + ' (pregunta)', p[0]); texto(d + ' (respuesta)', p[1], 65);
}
const quiero = (sid, tid) => (!SOLO || SOLO === sid) && (!TEMAS || TEMAS.has(tid));
const res = [];
['fis', 'qui', 'len'].forEach(sid => {
  const S = SUBJ[sid], MIS = S.MIS || {}, ERR = S.ERR || {}, MICRO = S.MICRO || {};
  let nT = 0, nL = 0, nLec = 0, nQ = 0, nE = 0;
  S.topics.forEach(t => {
    if (!quiero(sid, t.id)) return; nT++;
    const ls = G.lecciones[t.id];
    if (!ls || !ls.length) F_('lección ' + t.id, 'falta'); else { nL++; nLec += ls.length; }
    (ls || []).forEach((l, k) => {
      const d = `lección ${t.id}.${k + 1}`;
      ['t', 'para', 'palabras', 'concreto', 'metodo', 'ejemplo2', 'error', 'fichas', 'truco', 'ahora'].forEach(x => { if (!l[x] || (Array.isArray(l[x]) && !l[x].length)) F_(d, 'falta la parte ' + x); });
      (l.fichas || []).forEach(id => { if (!FI[id]) F_(d, 'ficha que no existe: ' + id); });
      ['concreto', 'metodo', 'ejemplo2'].forEach(z => (l[z] && l[z].pasos || []).forEach((p, i) => { if (!p.por) F_(d, `${z}, paso ${i + 1}: falta «¿Por qué?»`); else if (!/^¿.+\?$/.test(p.por[0].trim())) F_(d, `${z}, paso ${i + 1}: el «¿Por qué?» no es una pregunta`); }));
      M.leccionTextos(l).forEach(([dd, s]) => texto(`${d} ${dd}`, s));
      try { L.tex(M.leccionSrc([l]), true); } catch (e) { F_(d, 'no se puede dibujar: ' + e.message); }
    });
    t.qids.forEach(id => {
      const b = Q[id], tipoTexto = /-t-/.test(id); nQ++;
      if (b.micro && !MICRO[b.micro]) F_(id, 'micro que no existe: ' + b.micro);
      const una = new Set(); let propio = true;
      for (let s = 1; s <= SEM; s++) {
        let q; try { q = inst(id, s * 7919); } catch (e) { F_(id, 'el generador falló: ' + e.message); break; }
        if (sid !== 'len') q.mis.forEach((m, i) => { if (m && i !== q.c && !MIS[m] && !ERR[m]) F_(id, 'mis que no existe: ' + m); });
        let p; try { p = M.explPartes(q); } catch (e) { F_(id, 'explicación: ' + e.message); break; }
        if (!p) { F_(id, 'sin explicación'); break; }
        if (!p.propio) { propio = false; break; }
        const e = p.e, g = p.g, d = `${id} (semilla ${s * 7919})`, k = JSON.stringify([g, e.pasos.map(x => [x.t, x.por])]);
        if (una.has(k)) continue; una.add(k);
        if (!g.piden && !(M.isExpl(q.s) && q.s.piden)) F_(d, 'falta «piden»');
        texto(d + ' qué piden', e.piden);
        if (!e.metodo || !e.metodo.f) F_(d, 'falta la ficha del método (f)'); else if (!FI[e.metodo.f]) F_(d, 'ficha que no existe: ' + e.metodo.f);
        if (e.metodo) { if (!e.metodo.t) F_(d, 'falta «metodo»'); texto(d + ' método', e.metodo.t); }
        if (!e.pasos.length) F_(d, 'no tiene pasos');
        const nb = p.bloques.length;
        e.pasos.forEach((x, i) => { const dd = `${d} paso ${i + 1}`; if (!x.t && !x.h) F_(dd, 'vacío'); texto(dd, x.t); if (!x.por) F_(dd, 'falta «¿Por qué?»'); else porque(dd, x.por); });
        if (nb && (g.pasos || []).length < nb) A_(d, `la solución tiene ${nb} bloques y la guía explica ${(g.pasos || []).length} (los demás usan el texto general)`);
        if (e.estrategia) texto(d + ' truco', e.estrategia.t);
        Object.keys(e.si || {}).forEach(k2 => { if (!e.si[k2].gen) texto(`${d} si elegiste ${k2}`, e.si[k2].t); if (e.si[k2].paso && e.si[k2].paso > e.pasos.length) F_(d, `«Si elegiste» ${k2}: paso que no existe`); });
        if (sid !== 'len') p.err.forEach((m, i) => { if (i !== q.c && !m) A_(d, `la opción «${String(q.o[i]).slice(0, 50)}» no dice qué error delata (mis)`); });
        try { M.explCurso(q, 0, [0, 1, 2, 3]); } catch (x) { F_(d, 'no se puede dibujar: ' + x.message); }
      }
      if (propio) nE++; else F_(id, 'sin explicación propia en la guía' + (tipoTexto ? ` (tipo de pregunta: ${(inst(id, 7919).inst || {}).tipo})` : ''));
    });
  });
  res.push(`${S.name}: ${nL} de ${nT} subtemas con lección (${nLec} lecciones) · ${nE} de ${nQ} plantillas con explicación`);
});
// ---------- Fichas ----------
let nF = 0;
Object.keys(FI).forEach(id => {
  const f = FI[id], d = 'ficha ' + id; if (f.subj === 'mat' || !quiero(f.subj, f.tema)) return; nF++;
  ['t', 'tema', 'exam', 'que', 'cuando', 'como', 'porque', 'ejemplo', 'error'].forEach(k => { if (!f[k] || (Array.isArray(f[k]) && !f[k].length)) F_(d, 'falta ' + k); });
  if (!TOPIC[f.tema] || TOPIC[f.tema].subj !== f.subj) F_(d, 'tema que no existe en su materia: ' + f.tema);
  if (!['EPN', 'PAA', 'AMBOS'].includes(f.exam)) F_(d, 'exam debe ser EPN, PAA o AMBOS');
  (f.rel || []).forEach(r => { if (!FI[r]) F_(d, 'ficha relacionada que no existe: ' + r); });
  [].concat(f.formula || []).forEach(x => katex(d, '$$' + x + '$$'));
  if (f.tabla) f.tabla.filas.forEach((r, i) => { if (r.length !== f.tabla.cab.length) F_(d, `tabla, fila ${i + 1}: ${r.length} celdas y ${f.tabla.cab.length} columnas`); r.forEach(x => katex(d, x)); });
  ['t', 'que', 'cuando', 'porque', 'ejemplo', 'error', 'truco'].forEach(k => texto(`${d} ${k}`, f[k]));
  (f.como || []).concat(f.letras || []).forEach((x, i) => texto(`${d} como/letras ${i + 1}`, x));
  try { M.ficha(id); } catch (e) { F_(d, 'no se puede dibujar: ' + e.message); }
});
res.forEach(r => console.log(r));
console.log(`Fichas revisadas: ${nF}. Igualdades verificadas: ${est.ok}; con letras (no se evalúan): ${est.sv}. Semillas: ${SEM}.`);
const topeA = TEMAS ? 400 : 40, topeF = TEMAS ? 400 : 60;
if (avisos.length) { console.log(`\nAvisos (${avisos.length}):`); avisos.slice(0, topeA).forEach(a => console.log('  · ' + a)); if (avisos.length > topeA) console.log(`  … y ${avisos.length - topeA} más.`); }
if (fallos.length) { console.log(`\nFALLOS (${fallos.length}):`); fallos.slice(0, topeF).forEach(a => console.log('  ✗ ' + a)); if (fallos.length > topeF) console.log(`  … y ${fallos.length - topeF} más.`); process.exit(1); }
console.log('\nVerificación correcta.');
