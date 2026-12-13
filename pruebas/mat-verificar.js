/* Rumbo · Verificación automática de las explicaciones de Matemática (node, sin dependencias).
 *
 *   node pruebas/mat-verificar.js                 verifica todo (40 semillas por plantilla)
 *   node pruebas/mat-verificar.js --semillas 200  más semillas
 *   node pruebas/mat-verificar.js --tema mt15     solo un subtema
 *   node pruebas/mat-verificar.js --huella        vuelve a guardar la huella de enunciados/opciones/claves
 *                                                 (SOLO si Stefano aprobó cambiar ejercicios)
 *   node pruebas/mat-verificar.js --avance        reescribe AVANCE-EXPLICACIONES.md (registro por subtema)
 *
 * Falla (código 1) si: falta una parte obligatoria; un paso no tiene «¿Por qué?»; una igualdad numérica no da;
 * la respuesta escrita a mano no coincide con la opción correcta; «Si elegiste…» apunta a un paso que no existe;
 * un enlace a ficha o una burbuja apunta a algo que no existe; un símbolo del glosario queda sin burbuja;
 * hay una cuenta fuera de las fórmulas; KaTeX no puede dibujar una fórmula; o cambió algún enunciado, opción,
 * respuesta correcta o dificultad respecto a pruebas/mat-huella.json.
 * Avisa (sin fallar) si: hay palabras prohibidas, frases de más de 20 palabras, más de 6 pasos, un «¿Por qué?»
 * de más de 60 palabras, coma y punto decimal mezclados, burbujas de más de 25 palabras o fichas largas.
 * Solo revisa a fondo las explicaciones en formato 2 (sol.v === 2); las demás cuentan como pendientes.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const RAIZ = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : d; };
const SEM = +opt('--semillas', 40), SOLO = opt('--tema', null);
const HUELLA = path.join(__dirname, 'mat-huella.json');

// ---------- Carga (mismo orden que index.html) ----------
function cargar() {
  const W = { console, setTimeout, clearTimeout, RUMBO_SUBJECTS: [], RUMBO_PLUGINS: [] };
  W.window = W; W.self = W;
  vm.createContext(W);
  const orden = ['katex.min.js', 'temario-fis.js', 'fis-motor.js', 'temario-mat.js', 'mat-motor.js', 'mat-glosario.js', 'mat-fichas.js', 'mat-expl.js', 'data-mat.js'];
  for (const f of orden) new vm.Script(fs.readFileSync(path.join(RAIZ, f), 'utf8'), { filename: f }).runInContext(W);
  const app = fs.readFileSync(path.join(RAIZ, 'app.js'), 'utf8');
  const m1 = '// ---------- Índices del contenido ----------', m2 = '// Respuesta correcta de una pregunta guardada';
  const i1 = app.indexOf(m1), i2 = app.indexOf(m2);
  if (i1 < 0 || i2 < i1) throw new Error('No se encontraron los marcadores de app.js. Actualiza pruebas/mat-verificar.js.');
  new vm.Script("(function(){'use strict';\n" + app.slice(i1, i2) + '\nwindow.__A = { SUBJ, TOPIC, Q, inst };\n})();', { filename: 'app.js[indices]' }).runInContext(W);
  return W;
}

const W = cargar();
const { Q, TOPIC, inst } = W.__A, M = W.RMAT, CK = M.explCheck, FI = W.RUMBO_FICHAS_MAT, G = W.RUMBO_GLOSARIO_MAT;
const TRUST = c => (c.command === '\\htmlClass') || (c.command === '\\htmlData' && Object.keys(c.attributes || {}).join() === 'data-g' && /^[a-z-]+(:[A-Z]{1,3})?$/.test(c.attributes['data-g']));
const MACROS = W.RFIS.MACROS;
function katexOk(tex, display) {
  const src = String(tex).replace(/_\{([a-záéíóúñ]{2,})\}/g, (m, w) => (/^[xyz]+$/.test(w) ? m : `_{\\text{${w}}}`));
  W.katex.renderToString(src, { displayMode: !!display, throwOnError: true, macros: Object.assign({}, MACROS), strict: 'ignore', trust: TRUST });
}

const fallos = [], avisos = [];
const F_ = (donde, txt) => fallos.push(`${donde}: ${txt}`);
const A_ = (donde, txt) => avisos.push(`${donde}: ${txt}`);

// ---------- Revisión de un texto (explicación o ficha) ----------
const PROHIBIDAS = /\b(simplemente|obviamente|evidentemente|claramente|es fácil|es facil|basta con|como ya sabes|trivial|sencillamente)\b/i;
const sinMath = s => CK.fueraMath(s).replace(CK.LINK, (m, id, t) => t || 'ficha');
const palabras = s => sinMath(s).split(/\s+/).filter(w => /[A-Za-zÁÉÍÓÚáéíóúÑñ0-9]/.test(w)).length + (String(s).match(/\$[^$]+\$/g) || []).length;
function frases(s) {
  // Corta en . ? ! seguidos de espacio y mayúscula/¿/¡ (no en decimales ni en $…$).
  const t = String(s).replace(/\$[^$]+\$/g, 'X');
  return t.split(/(?<=[.?!])\s+(?=[A-ZÁÉÍÓÚÑ¿¡«“"$])/);
}
function texto(donde, s, o) {
  o = o || {};
  if (s == null || s === '') return;
  s = String(s);
  const c = CK.checkText(s);
  c.malas.forEach(m => F_(donde, 'la igualdad no da: ' + m));
  CK.sinBurbuja(s).forEach(m => F_(donde, m));
  const fuera = sinMath(s);
  if (/\d\s*[=×÷·*/+−-]\s*\d[^]*=|\d\s*=\s*\d/.test(fuera)) F_(donde, 'hay una cuenta fuera de $…$ (no se puede verificar): «' + fuera.trim().slice(0, 60) + '»');
  let m; CK.LINK.lastIndex = 0;
  while ((m = CK.LINK.exec(s))) if (!FI[m[1]]) F_(donde, 'enlace a una ficha que no existe: ' + m[1]);
  s.replace(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, (x, d, i) => { try { katexOk(M.marca(d != null ? d : i), d != null); } catch (e) { F_(donde, 'KaTeX no puede dibujar: ' + (d || i) + ' (' + e.message.slice(0, 80) + ')'); } return x; });
  if (PROHIBIDAS.test(fuera)) A_(donde, 'palabra prohibida: «' + fuera.match(PROHIBIDAS)[0] + '»');
  frases(s).forEach(f => { const n = palabras(f); if (n > 20) A_(donde, `frase de ${n} palabras (máx. 20): «${f.slice(0, 50)}…»`); });
  if (o.max && palabras(s) > o.max) A_(donde, `${palabras(s)} palabras (máx. ${o.max})`);
  if (/\bIVA\b/.test(s)) A_(donde, 'menciona el IVA (la guía v3 no usa ejemplos de IVA)');
  return c;
}

// ---------- Explicación en formato 2 ----------
const est = { verificadas: 0, sinVerificar: 0 };
function sumar(c) { if (c) { est.verificadas += c.ok; est.sinVerificar += c.sinVerificar; } }
function revisarExpl(donde, e, q) {
  const conc = e.tipo === 'concepto';
  if (!e.piden) F_(donde, 'falta «Qué piden»');
  if (!e.metodo || !e.metodo.t) F_(donde, 'falta «Método» (o «Idea» en las conceptuales)');
  else if (!conc && !e.metodo.f) F_(donde, 'el método no enlaza a su ficha (metodo.f)');
  if (e.metodo && e.metodo.f && !FI[e.metodo.f]) F_(donde, 'metodo.f apunta a una ficha que no existe: ' + e.metodo.f);
  const P = e.pasos || [];
  if (!P.length) F_(donde, 'no tiene pasos');
  if (P.length > 6) A_(donde, `${P.length} pasos (máx. 6)`);
  P.forEach((p, i) => {
    const d = `${donde} paso ${i + 1}`;
    if (!p || !p.t) return F_(d, 'paso vacío');
    sumar(texto(d, p.t));
    if (!p.por) { if (!conc) F_(d, 'falta «¿Por qué?»'); return; }
    if (!/^¿.+\?$/.test(String(p.por[0]).trim())) F_(d, 'el título del «¿Por qué?» debe ser una pregunta: ' + p.por[0]);
    if (/^¿por qué\?$/i.test(String(p.por[0]).trim())) F_(d, 'el título del «¿Por qué?» debe ser una pregunta concreta, no solo «¿Por qué?»');
    sumar(texto(d + ' (¿Por qué?)', p.por[0])); sumar(texto(d + ' (¿Por qué?)', p.por[1], { max: 60 }));
    if (frases(p.por[1]).length > 3) A_(d, `el «¿Por qué?» tiene ${frases(p.por[1]).length} frases (máx. 3)`);
  });
  sumar(texto(donde + ' qué piden', e.piden)); if (e.metodo) sumar(texto(donde + ' método', e.metodo.t));
  if (!conc && !e.estrategia && !e.comp) F_(donde, 'falta la estrategia de examen o la comprobación');
  if (e.estrategia) { sumar(texto(donde + ' estrategia', e.estrategia.t)); (e.estrategia.pasos || []).forEach((x, i) => sumar(texto(`${donde} estrategia ${i + 1}`, x))); sumar(texto(donde + ' estrategia', e.estrategia.conecta)); sumar(texto(donde + ' estrategia', e.estrategia.conectaConcreto)); }
  if (e.comp) sumar(texto(donde + ' comprobación', e.comp));
  if (e.res != null && q.o && q.o[q.c] != null && String(q.o[q.c]).replace(/^\$|\$$/g, '') !== String(e.res)) F_(donde, `la respuesta escrita (${e.res}) no coincide con la opción correcta (${q.o[q.c]})`);
  Object.keys(e.si || {}).forEach(k => {
    const s = e.si[k];
    if (!s.t) F_(donde, `«Si elegiste…» ${k} sin texto`);
    if (s.paso != null && !(s.paso >= 1 && s.paso <= P.length)) F_(donde, `«Si elegiste…» ${k} apunta al paso ${s.paso}, que no existe`);
    sumar(texto(`${donde} si elegiste ${k}`, s.t));
  });
  (q.err || []).forEach((k, i) => { if (k && i !== q.c && !(e.si || {})[k]) A_(donde, `la opción ${q.o[i]} tiene el error «${k}» pero no hay «Si elegiste…» para él`); });
  // Coma y punto decimal mezclados en la misma pregunta.
  const todo = [q.q].concat(q.o || [], JSON.stringify(e)).join(' ');
  if (/\d\{,\}\d/.test(todo) && /\$[^$]*\d\.\d[^$]*\$/.test(todo)) A_(donde, 'mezcla coma y punto decimal');
}

// ---------- Recorrido ----------
const huellaVieja = fs.existsSync(HUELLA) ? JSON.parse(fs.readFileSync(HUELLA, 'utf8')) : null;
const huella = {};
const porTema = {};
const qids = Object.keys(Q).filter(id => Q[id].subj === 'mat' && Q[id].gen && (!SOLO || Q[id].topic === SOLO));
let instancias = 0;
const vistos = new Set();
for (const id of qids) {
  const base = Q[id], t = base.topic;
  const pt = porTema[t] = porTema[t] || { total: 0, v2: 0, ids: [] };
  const oculta = !TOPIC[t].qids.includes(id);   // versión que solo usan los simulacros PAA
  if (!oculta) pt.total++;
  const h = crypto.createHash('sha1');
  h.update(String(base.d));
  let v2 = false;
  for (let s = 1; s <= SEM; s++) {
    let q;
    try { q = inst(id, s * 7919); } catch (e) { F_(id, 'el generador lanzó un error: ' + e.message); break; }
    if (!q) { h.update('null'); continue; }
    instancias++;
    h.update(JSON.stringify([q.q, q.o, q.c, q.d]));
    if (M.isExpl(q.s)) {
      v2 = true;
      const k = id + '|' + JSON.stringify(q.s);
      if (!vistos.has(k)) { vistos.add(k); revisarExpl(`${id} (semilla ${s * 7919})`, q.s, q); }
    }
  }
  huella[id] = h.digest('hex').slice(0, 16);
  if (v2 && !oculta) { pt.v2++; pt.ids.push(id); }
  if (huellaVieja && huellaVieja._semillas === SEM && huellaVieja[id] && huellaVieja[id] !== huella[id]) F_(id, 'cambió el enunciado, las opciones, la respuesta correcta o la dificultad respecto a la huella guardada');
}

// ---------- Fichas y glosario ----------
Object.keys(FI).forEach(id => {
  const f = FI[id], d = 'ficha ' + id;
  ['t', 'tema', 'exam', 'que', 'cuando', 'como', 'porque', 'ejemplo', 'error'].forEach(k => { if (!f[k] || (Array.isArray(f[k]) && !f[k].length)) F_(d, 'falta ' + k); });
  if (f.tema && !TOPIC[f.tema]) F_(d, 'el tema no existe en temario-mat.js: ' + f.tema);
  if (f.exam && !['EPN', 'PAA', 'AMBOS'].includes(f.exam)) F_(d, 'exam debe ser EPN, PAA o AMBOS');
  if (f.como && (f.como.length < 2 || f.como.length > 4)) A_(d, `«Cómo se usa» tiene ${f.como.length} pasos (2 a 4)`);
  (f.rel || []).forEach(r => { if (!FI[r]) F_(d, 'ficha relacionada que no existe: ' + r); });
  ['que', 'cuando', 'porque', 'ejemplo', 'error'].forEach(k => sumar(texto(`${d} ${k}`, f[k])));
  (f.como || []).concat(f.letras || []).forEach((x, i) => sumar(texto(`${d} como ${i + 1}`, x)));
  const vis = ['que', 'cuando', 'ejemplo', 'error'].reduce((a, k) => a + palabras(f[k] || ''), 0) + (f.como || []).reduce((a, x) => a + palabras(x), 0);
  if (vis > 150) A_(d, `la parte visible tiene ${vis} palabras (unas 150)`);
});
// ---------- Lecciones ----------
const lecPorTema = {};
Object.keys(TOPIC).filter(t => TOPIC[t].subj === 'mat' && (!SOLO || t === SOLO)).forEach(t => {
  const ls = TOPIC[t].leccion; lecPorTema[t] = ls ? ls.length : 0; if (!ls) return;
  ls.forEach((l, k) => {
    const d = `lección ${t}${ls.length > 1 ? '.' + (k + 1) : ''}`;
    ['para', 'concreto', 'metodo', 'ejemplo2', 'error', 'fichas', 'ahora'].forEach(x => { if (!l[x] || (Array.isArray(l[x]) && !l[x].length)) F_(d, 'falta la parte ' + x); });
    (l.fichas || []).forEach(id => { if (!FI[id]) F_(d, 'ficha que no existe: ' + id); });
    [l.concreto, l.metodo, l.ejemplo2].forEach(z => (z && z.pasos || []).forEach((p, i) => { if (!p.por) A_(d, `paso ${i + 1} sin «¿Por qué?»`); else if (/^¿Por qué\?$/.test(p.por[0])) A_(d, `paso ${i + 1}: el «¿Por qué?» no es una pregunta concreta`); }));
    M.leccionTextos(l).forEach(([dd, s]) => sumar(texto(`${d} ${dd}`, s)));
    try { M.leccionSrc(l); } catch (e) { F_(d, 'no se puede dibujar: ' + e.message); }
  });
});
Object.keys(G).forEach(k => {
  const g = G[k], n = (g.s + ' ' + g.lee + ' ' + g.sig).split(/\s+/).length + 2;
  if (n > 25) A_('glosario ' + k, `${n} palabras en la burbuja (unas 25)`);
});

// ---------- Salida ----------
if (args.includes('--huella')) {
  if (SOLO) { console.error('--huella se guarda con todas las plantillas: quita --tema.'); process.exit(2); }
  fs.writeFileSync(HUELLA, JSON.stringify({ _semillas: SEM, ...huella }, null, 0).replace(/,"/g, ',\n"') + '\n');
  console.log(`Huella guardada: ${Object.keys(huella).length} plantillas, ${SEM} semillas.`);
}
if (huellaVieja && huellaVieja._semillas !== SEM) avisos.unshift(`La huella se guardó con ${huellaVieja._semillas} semillas: para comparar enunciados usa --semillas ${huellaVieja._semillas}.`);
if (!huellaVieja) avisos.unshift('No hay huella guardada (pruebas/mat-huella.json): no se pudo comprobar que los ejercicios no cambiaron.');

if (args.includes('--avance')) {
  const TT = Object.keys(porTema).sort((a, b) => (TOPIC[a].codigo || '').localeCompare(TOPIC[b].codigo || '', 'es', { numeric: true }));
  let md = '# Avance de las explicaciones de Matemática\n\nSe genera con `node pruebas/mat-verificar.js --avance`. No lo edites a mano.\n\n| Subtema | Plantillas | Formato nuevo | Avance |\n|---|---|---|---|\n';
  let T0 = 0, T2 = 0;
  TT.forEach(t => { const p = porTema[t]; T0 += p.total; T2 += p.v2; md += `| ${TOPIC[t].codigo} ${TOPIC[t].title} | ${p.total} | ${p.v2}${p.ids.length ? ' (' + p.ids.join(', ') + ')' : ''} | ${p.total ? Math.round(100 * p.v2 / p.total) : 0} % |\n`; });
  md += `| **Total** | **${T0}** | **${T2}** | **${T0 ? Math.round(100 * T2 / T0) : 0} %** |\n`;
  const TL = Object.keys(lecPorTema).sort((a, b) => (TOPIC[a].codigo || '').localeCompare(TOPIC[b].codigo || '', 'es', { numeric: true }));
  md += `\n## Lecciones (formato de la guía, sección 11)\n\n| Subtema | Lecciones nuevas |\n|---|---|\n` + TL.map(t => `| ${TOPIC[t].codigo} ${TOPIC[t].title} | ${lecPorTema[t] || '—'} |`).join('\n') + `\n\nSubtemas con lección nueva: ${TL.filter(t => lecPorTema[t]).length} de ${TL.length}.\n`;
  fs.writeFileSync(path.join(RAIZ, 'AVANCE-EXPLICACIONES.md'), md);
  console.log('AVANCE-EXPLICACIONES.md actualizado.');
}

const tot = Object.values(porTema).reduce((a, p) => [a[0] + p.total, a[1] + p.v2], [0, 0]);
console.log(`Plantillas: ${tot[0]} (${tot[1]} con explicación en formato 2). Instancias revisadas: ${instancias} (${SEM} semillas).`);
console.log(`Igualdades verificadas: ${est.verificadas}. Igualdades con letras o unidades (no se pueden evaluar): ${est.sinVerificar}.`);
if (avisos.length) { console.log(`\nAvisos (${avisos.length}):`); avisos.slice(0, 60).forEach(a => console.log('  · ' + a)); if (avisos.length > 60) console.log(`  … y ${avisos.length - 60} más.`); }
if (fallos.length) { console.log(`\nFALLOS (${fallos.length}):`); fallos.slice(0, 80).forEach(a => console.log('  ✗ ' + a)); if (fallos.length > 80) console.log(`  … y ${fallos.length - 80} más.`); process.exit(1); }
console.log('\nVerificación correcta.');
