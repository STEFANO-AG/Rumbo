/* Rumbo · pruebas de Química · cargador (node, sin dependencias).
 *
 * Carga en un `vm` los archivos de Química en el orden de index.html (diseño §12) y reconstruye
 * SUBJ / TOPIC / Q / inst a partir del código REAL de app.js (entre los marcadores
 * "Índices del contenido" y "Respuesta correcta de una pregunta guardada"): así las pruebas usan
 * exactamente el mismo inst()/instObj() que la aplicación.
 *
 *   const { cargar } = require('./qui-cargar.js');
 *   const ctx = cargar();            // nunca lanza por archivos faltantes o con errores
 *   cargar({ alCargar: (archivo, W, ctx) => {...} })  // gancho tras cada archivo (p. ej. cambiar el temario antes del ensamblador)
 *
 * ctx = {
 *   raiz, W (window del vm), Q, TOPIC, SUBJ, inst(qid, semilla), instObj, makeR(semilla), newSeed,
 *   katex(tex, display) -> html (throwOnError: true, mismas macros que RFIS.km),
 *   mhchem: bool (hay \ce), T (RUMBO_TEMARIO_QUI | null), qui (materia 'qui' nueva | null),
 *   qids: ids de preguntas de Química (con generador) en orden,
 *   cargados: [archivo], faltan: [archivo], errores: [{archivo, error}], avisos: [texto], logs: [{nivel, texto}],
 *   hay(nombre) -> bool: existe window[nombre] (p. ej. hay('RQUI'), hay('RQUI.nom'))
 * }
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { ruta } = require('./rutas.js');

// QUI_RAIZ permite apuntar a otra copia del repo (útil para probar las propias pruebas con maquetas).
const RAIZ = process.env.QUI_RAIZ ? path.resolve(process.env.QUI_RAIZ) : path.resolve(__dirname, '..');

// Orden del diseño §12 (solo lo que se carga en node: sin qui-curso.js ni qui-tarjetas.js ni CSS).
const ORDEN_DEFECTO = [
  'katex.min.js', 'katex-mhchem.min.js',
  'temario-fis.js', 'fis-motor.js',
  'temario-qui.js',
  'qui-cat-elementos.js', 'qui-cat-especies.js', 'qui-cat-moleculas.js', 'qui-cat-reacciones.js',
  'qui-motor.js', 'qui-nomen.js', 'qui-estructura.js',
  'qui-fig-particulas.js', 'qui-fig-moleculas.js', 'qui-editor.js',
  'data-qui-comun.js',
  'data-qui-n0.js', 'data-qui-u1.js', 'data-qui-u2.js', 'data-qui-u2n.js', 'data-qui-u3.js', 'data-qui-u4.js', 'data-qui-n2.js',
  'data-qui.js',
  'qui-diag.js'
];
const ES_DE_NODE = /^(katex.*\.js|temario-fis\.js|fis-motor\.js|temario-qui\.js|qui-.*\.js|data-qui.*\.js)$/;
const NO_NODE = /^(qui-curso\.js|qui-tarjetas\.js)$/;

function ordenDeIndex(avisos) {
  let html = '';
  try { html = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8'); } catch (e) { avisos.push('No se pudo leer index.html; se usa el orden del diseño §12.'); return ORDEN_DEFECTO.slice(); }
  const srcs = [];  // index.html usa carpetas; aquí se trabaja solo con el nombre del archivo (ver rutas.js)
  html.replace(/<script[^>]*\ssrc\s*=\s*["']([^"']+)["']/g, (m, s) => { srcs.push(path.basename(s.split('?')[0])); return m; });
  const nodo = srcs.filter(s => ES_DE_NODE.test(s) && !NO_NODE.test(s));
  // Mientras index.html no tenga el orden nuevo (T23), se usa el del diseño.
  if (!nodo.includes('qui-motor.js')) {
    avisos.push('index.html aún no lista los archivos nuevos de Química (T23 pendiente): se usa el orden del diseño §12.');
    return ORDEN_DEFECTO.slice();
  }
  return nodo;
}

function cargar(opciones) {
  opciones = opciones || {};
  const ctx = { raiz: RAIZ, cargados: [], faltan: [], errores: [], avisos: [], logs: [] };
  const log = nivel => (...a) => ctx.logs.push({ nivel, texto: a.map(x => (typeof x === 'string' ? x : (x && x.message) || JSON.stringify(x))).join(' ') });
  const consola = { log: log('log'), info: log('log'), warn: log('warn'), error: log('error'), debug: () => {} };
  const W = { console: consola, setTimeout, clearTimeout, setInterval, clearInterval };
  W.window = W; W.self = W;
  W.RUMBO_SUBJECTS = []; W.RUMBO_PLUGINS = [];   // en el navegador los crean data-mat.js / curso.js antes
  vm.createContext(W);
  ctx.W = W;

  const orden = ordenDeIndex(ctx.avisos);
  ctx.orden = orden;
  for (const f of orden) {
    const r = ruta(RAIZ, f);
    if (!fs.existsSync(r)) { ctx.faltan.push(f); continue; }
    try {
      new vm.Script(fs.readFileSync(r, 'utf8'), { filename: f }).runInContext(W);
      ctx.cargados.push(f);
      if (opciones.alCargar) opciones.alCargar(f, W, ctx);
    } catch (e) { ctx.errores.push({ archivo: f, error: e }); }
  }
  if (ctx.faltan.length) ctx.avisos.push('Archivos que aún no existen (se saltan las pruebas que los necesitan): ' + ctx.faltan.join(', '));

  ctx.hay = nombre => {
    let o = W;
    for (const k of String(nombre).split('.')) { if (o == null || o[k] == null) return false; o = o[k]; }
    return true;
  };
  ctx.T = W.RUMBO_TEMARIO_QUI || null;

  // La materia vieja (data-qui.js anterior) no tiene `temario`: no se usa.
  const lista = W.RUMBO_SUBJECTS || [];
  const viejas = lista.filter(s => s.id === 'qui' && !s.temario);
  if (viejas.length) {
    W.RUMBO_SUBJECTS = lista.filter(s => !viejas.includes(s));
    ctx.avisos.push('data-qui.js todavía es la versión anterior (sin `temario`): se ignora hasta que T12 entregue el ensamblador.');
  }

  // Reconstruir SUBJ/TOPIC/Q/inst con el código real de app.js.
  ctx.SUBJ = {}; ctx.TOPIC = {}; ctx.Q = {}; ctx.inst = () => { throw new Error('inst no disponible'); };
  try {
    const app = fs.readFileSync(ruta(RAIZ, 'app.js'), 'utf8');
    const m1 = '// ---------- Índices del contenido ----------', m2 = '// Respuesta correcta de una pregunta guardada';
    const i1 = app.indexOf(m1), i2 = app.indexOf(m2);
    if (i1 < 0 || i2 < 0 || i2 < i1) throw new Error('No se encontraron los marcadores de app.js ("' + m1 + '" … "' + m2 + '"). Actualiza pruebas/qui-cargar.js.');
    const trozo = app.slice(i1, i2);
    const envoltura = "(function(){'use strict';\n" + trozo + "\nwindow.__RUMBO_APP = { SUBJ, TOPIC, Q, inst, instObj, makeR, rng, newSeed };\n})();";
    new vm.Script(envoltura, { filename: 'app.js[indices]' }).runInContext(W);
    const A = W.__RUMBO_APP;
    Object.assign(ctx, { SUBJ: A.SUBJ, TOPIC: A.TOPIC, Q: A.Q, inst: A.inst, instObj: A.instObj, makeR: A.makeR, newSeed: A.newSeed });
  } catch (e) { ctx.errores.push({ archivo: 'app.js (índices)', error: e }); }

  ctx.qui = ctx.SUBJ.qui || null;
  ctx.qids = Object.keys(ctx.Q).filter(id => ctx.Q[id].subj === 'qui' && ctx.Q[id].gen);

  // KaTeX estricto (lanza ante cualquier error) con las mismas macros y el mismo preproceso que RFIS.km.
  ctx.katex = (tex, display) => {
    if (!W.katex) throw new Error('katex.min.js no está cargado');
    let src = String(tex).replace(/_\{([a-záéíóúñ]{2,})\}/g, (m, w) => (/^[xyz]+$/.test(w) ? m : `_{\\text{${w}}}`));
    const macros = Object.assign({}, W.RFIS ? W.RFIS.MACROS : {});
    const html = W.katex.renderToString(src, { displayMode: !!display, throwOnError: true, macros, strict: 'ignore', output: 'htmlAndMathml', trust: c => c.command === '\\htmlClass' });
    if (/katex-error/.test(html)) throw new Error('KaTeX marcó error en: ' + tex);
    return html;
  };
  ctx.mhchem = false;
  try { ctx.katex('\\ce{H2O}'); ctx.mhchem = true; } catch (e) { /* sin mhchem o sin katex */ }
  if (!W.katex) ctx.avisos.push('katex.min.js no se cargó: las pruebas de renderizado quedan pendientes.');
  else if (!ctx.mhchem) ctx.avisos.push('KaTeX no reconoce \\ce (falta katex-mhchem.min.js): las pruebas de renderizado quedan pendientes.');
  return ctx;
}

module.exports = { cargar, ORDEN_DEFECTO };
