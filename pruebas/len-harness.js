// Arnés de pruebas en node para los generadores de Lenguaje.
// Uso: node harness.js [archivos extra...]  (carga en orden temario, motor, comun, data-len-*.js, textos, ensamblador)
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const SRC = path.join(__dirname, '..');
global.window = global; global.console = console;
const files = ['temario-len.js', 'len-motor.js', 'data-len-comun.js']
  .concat(fs.readdirSync(SRC).filter(f => /^len-textos-.*\.js$/.test(f)).sort())
  .concat(fs.readdirSync(SRC).filter(f => /^data-len-(?!comun).*\.js$/.test(f)).sort())
  .concat(['data-len.js']);
for (const f of files) vm.runInThisContext(fs.readFileSync(path.join(SRC, f), 'utf8'), { filename: f });
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function makeR(seed) { const r = rng(seed); return { int: (a, b) => a + Math.floor(r() * (b - a + 1)), pick: arr => arr[Math.floor(r() * arr.length)], sign: () => (r() < 0.5 ? -1 : 1), num: x => String(x).replace('.', ',') }; }
function instObj(base, out) {
  let o = out.o.map(x => (typeof x === 'string' ? { t: x } : x));
  if (base.nopt && o.length > base.nopt) o = o.slice(0, base.nopt);
  const texts = o.map(x => x.t);
  if (o.length < 2 || new Set(texts).size !== texts.length) return null;
  const idx = o.map((_, i) => i); if (out.sort) idx.sort((a, b) => o[a].v - o[b].v);
  return { q: out.q, o: idx.map(i => o[i].t), c: idx.indexOf(0), s: out.sol, hints: out.h || [], key: String(out.key), nopt: o.length, kind: out.kind || base.kind };
}
const SUBJ = window.RUMBO_SUBJECTS.find(s => s.id === 'len');
const strip = h => String(h).replace(/<\/?(p|div|li|br|tr|td|th|ul|ol|h\d|figure|figcaption|table|thead|tbody|svg|text|details|summary)\b[^>]*>/gi, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&laquo;/g, '«').replace(/&raquo;/g, '»').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
// Lint tipográfico: comillas rectas, tres puntos, guion como raya, ¿ ¡ sin abrir, espacios dobles, espacio antes de signo.
function lint(txt) {
  // Lo que está mal a propósito (opciones incorrectas, oración original con error, texto tachado) no se revisa.
  const t = strip(String(txt).replace(/<span class="lmal">[\s\S]*?<\/span>/g, 'X').replace(/<del\b[\s\S]*?<\/del>/g, 'X')), e = [];
  if (/\.»\./.test(t)) e.push("punto duplicado con comillas: " + (t.match(/.{0,30}\.»\./) || [''])[0]);
  if (/\.\.(?!\.)/.test(t.replace(/\s\.\.\s/g, ' ').replace(/…/g, ''))) e.push('punto doble');
  if (/"/.test(t)) e.push('comillas rectas');
  if (/\.\.\./.test(t)) e.push('tres puntos (usa …)');
  if (/\s-\s/.test(t)) e.push('guion con espacios (usa —)');
  const m = t.replace(/\s\.\.\s/g, ' ').match(/.{0,25}[^\s] [,.;:!?)»”](?![\d.]).{0,10}/); if (m) e.push('espacio antes de signo: «' + m[0] + '»');
  const tq = /lmal|<del/.test(txt) ? '' : t.replace(/«[^»]{1,4}»/g, ''); const q1 = (tq.match(/¿/g) || []).length, q2 = (tq.match(/\?/g) || []).length; if (q2 > q1) e.push('falta ¿');
  const x1 = (tq.match(/¡/g) || []).length, x2 = (tq.match(/!/g) || []).length; if (x2 > x1) e.push('falta ¡');
  return e;
}
const N = +(process.env.SEEDS || 300), only = process.env.ONLY;
const rep = [], fallos = [];
for (const tp of SUBJ.topics) {
  if (only && !tp.id.startsWith(only)) continue;
  const tot = new Set(); let plant = 0, err = 0; const porKind = {};
  for (const p of tp.preguntas) {
    plant++; err = 0;
    const keys = new Set();
    for (let s = 1; s <= N; s++) {
      let out;
      try { out = p.gen(makeR(s * 7919 + 13)); } catch (e) { fallos.push(`${p.id}: excepción ${e.message}`); err++; break; }
      if (!out) continue;
      const it = instObj(p, out);
      if (!it) { fallos.push(`${p.id} semilla ${s}: opciones repetidas o <2`); err++; continue; }
      if (it.hints.length !== 3) { fallos.push(`${p.id}: ${it.hints.length} pistas`); err++; }
      if (!p.hidden && it.nopt !== p.nopt) { fallos.push(`${p.id}: ${it.nopt} opciones (esperaba ${p.nopt})`); err++; }
      const L = lint([it.q].concat(it.o).concat([it.s]).concat(it.hints).join(' \n '));
      if (L.length) { fallos.push(`${p.id} (${it.key}): ${L.join(', ')}`); err++; }
      keys.add(it.key);
      if (err > 5 && !process.env.ALL) break;
    }
    if (!p.hidden) { keys.forEach(k => tot.add(k)); porKind[p.kind] = (porKind[p.kind] || 0) + keys.size; }
  }
  rep.push(`${tp.id.padEnd(5)} ${String(plant).padStart(3)} plantillas · ${String(tot.size).padStart(4)} ítems distintos · ${JSON.stringify(porKind)}${tp.pending ? ' · PENDIENTE' : ''}`);
}
console.log(rep.join('\n'));
const uniq = [...new Set(fallos)];
console.log('\nFallos: ' + uniq.length); uniq.slice(0, 60).forEach(f => console.log(' - ' + f));
console.log('Avisos del ensamblador/motor: ' + (window.RLEN_ENS.avisos.length + (window.RLEN.avisos || []).length));
window.RLEN_ENS.avisos.concat(window.RLEN.avisos || []).slice(0, 30).forEach(a => console.log(' · ' + a));
