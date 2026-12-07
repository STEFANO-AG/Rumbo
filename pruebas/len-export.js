// Exporta ítems SIN clave para la revisión ciega (otra pasada del modelo que no ve la clave).
global.window = global; global.__rlenSilencio = true;
const fs = require('fs'), path = require('path'), vm = require('vm');
const SRC = path.join(__dirname, '..'), OUT = process.env.OUT || require('os').tmpdir();
const files = ['temario-len.js', 'len-motor.js', 'data-len-comun.js'].concat(fs.readdirSync(SRC).filter(f => /^len-textos-.*\.js$/.test(f)).sort()).concat(fs.readdirSync(SRC).filter(f => /^data-len-(?!comun).*\.js$/.test(f)).sort()).concat(['data-len.js']);
for (const f of files) vm.runInThisContext(fs.readFileSync(path.join(SRC, f), 'utf8'), { filename: f });
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function makeR(seed) { const r = rng(seed); return { int: (a, b) => a + Math.floor(r() * (b - a + 1)), pick: arr => arr[Math.floor(r() * arr.length)], sign: () => (r() < 0.5 ? -1 : 1), num: x => String(x).replace('.', ',') }; }
const strip = h => String(h).replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|li|tr|h\d|figcaption)>/gi, '\n').replace(/<td[^>]*>/gi, ' | ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&laquo;/g, '«').replace(/&raquo;/g, '»').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
const L = 'ABCDE';
function inst(p, seed) {
  const out = p.gen(makeR(seed * 7919 + 13)); if (!out) return null;
  let o = out.o.map(x => (typeof x === 'string' ? { t: x } : x)); if (p.nopt && o.length > p.nopt) o = o.slice(0, p.nopt);
  const idx = o.map((_, i) => i); if (out.sort && !(process.env.SHUF && !out.fijo && !o.some(x => /^No hay error/.test(String(x.t))))) idx.sort((a, b) => o[a].v - o[b].v);
  else if (process.env.SHUF && !out.fijo && !o.some(x => /^No hay error/.test(String(x.t)))) { const r = makeR(seed * 31 + 7 + (global.__shufN = (global.__shufN || 0) + 1) * 104729); for (let i = idx.length - 1; i > 0; i--) { const j = r.int(0, i); [idx[i], idx[j]] = [idx[j], idx[i]]; } }
  return { q: out.q, conv: out.conv, o: idx.map(i => o[i].t), c: idx.indexOf(0), key: String(out.key) };
}
const SUBJ = window.RUMBO_SUBJECTS.find(s => s.id === 'len'), ENS = window.RLEN_ENS, RL = window.RLEN;
const items = [], keys = {};
const textoPlano = tx => (tx.par ? `INTRODUCCIÓN: ${tx.intro}\n` : '') + (tx.par ? ['A', 'B'] : [null]).map(pk => { const p = pk ? tx[pk] : tx; return `${pk ? 'TEXTO ' + pk + ': ' : ''}«${p.titulo}»\n` + tx.L.filter(x => x.parte === pk).map(x => `${String(x.n).padStart(3)}  ${x.t}`).join('\n'); }).join('\n\n');
// 1) Banco de textos (incluye los textos de ejemplo): una instancia de cada pregunta, en su versión principal.
const porTexto = {};
Object.keys(ENS.plantillas).forEach(id => {
  const p = ENS.plantillas[id]; const m = /^(ln\d+)-t-(\w+)-(\d+)$/.exec(id); if (!m) return;
  if (p.hidden && !p.ejemplo) return;
  const tx = m[2], n = +m[3]; const k = tx + ':' + n; if (porTexto[k]) return;
  const it = inst(p, 1); porTexto[k] = 1;
  items.push({ grupo: 'T:' + tx, id: 'B-' + tx + '-' + n, it });
});
// 2) Generadores: todas las instancias distintas (hasta 6 por plantilla) de las versiones principales.
SUBJ.topics.forEach(t => t.preguntas.forEach(p => {
  if (p.hidden || /-t-/.test(p.id)) return;
  const vistos = new Set(); let n = 0;
  for (let s = 1; s <= 400 && n < (process.env.MAXP ? +process.env.MAXP : 6); s++) { const it = inst(p, s); if (!it || vistos.has(it.key)) continue; vistos.add(it.key); n++; items.push({ grupo: 'G:' + t.id, id: `G-${p.id}-${s}`, it }); }
}));
if (process.env.FILTRO) { const re = new RegExp(process.env.FILTRO); for (let i = items.length - 1; i >= 0; i--) if (!re.test(items[i].grupo)) items.splice(i, 1); }
items.forEach(x => { keys[x.id] = L[x.it.c]; });
// Lotes: los textos completos con sus preguntas juntos; los generadores aparte.
const lotes = []; let cur = [], peso = 0;
const flush = () => { if (cur.length) lotes.push(cur); cur = []; peso = 0; };
const grupos = {}; items.forEach(x => (grupos[x.grupo] = grupos[x.grupo] || []).push(x));
Object.keys(grupos).forEach(g => { const xs = grupos[g]; const w = g.startsWith('T:') ? xs.length + 6 : xs.length; if (peso + w > +(process.env.LOTE || 110)) flush(); cur.push([g, xs]); peso += w; });
flush();
lotes.forEach((lt, i) => {
  let s = '';
  lt.forEach(([g, xs]) => {
    if (g.startsWith('T:')) s += `\n==================== TEXTO ${g.slice(2)} ====================\n${textoPlano(RL.TX[g.slice(2)])}\n`;
    xs.forEach(x => { s += `\n--- ÍTEM ${x.id}\n${strip(x.it.q)}${x.it.conv ? '\n' + strip(x.it.conv) : ''}\n${x.it.o.map((o, j) => `(${L[j]}) ${strip(o)}`).join('\n')}\n`; });
  });
  fs.writeFileSync(path.join(OUT, `lote${i + 1}.txt`), s.trim() + '\n');
});
fs.writeFileSync(path.join(OUT, 'claves.json'), JSON.stringify(keys, null, 0));
console.log(items.length + ' ítems en ' + lotes.length + ' lotes', lotes.map(l => l.reduce((a, [, xs]) => a + xs.length, 0)).join(','));
