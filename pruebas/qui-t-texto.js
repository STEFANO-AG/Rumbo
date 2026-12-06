/* Pruebas de texto: ninguna fórmula en texto plano y todo lo que está entre $...$ renderiza con KaTeX+mhchem
 * (throwOnError: true). Cubre teoría, errores, objetivos, ejemplos, MIS/MICRO y, por cada plantilla y semilla,
 * enunciado, opciones, pistas, solución y razones (diseño §8.3 regla 6 y §11). */
'use strict';

const SIMBOLOS = ('H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe ' +
  'Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr').split(' ')
  .sort((a, b) => b.length - a.length);
const SYM = '(?:' + SIMBOLOS.join('|') + ')';

// Patrones de fórmula en texto plano (se aplican FUERA de $...$ y sin etiquetas HTML).
const PLANO = [
  ['fórmula con subíndice (H2O, CO2, Cl2)', new RegExp('(?<![A-Za-z])' + SYM + '+\\d')],
  ['fórmula con paréntesis (Ca(OH)2)', /[A-Za-z]\)\d/],
  ['flecha de reacción en texto (->, <=>, ⇌)', /<?-{1,2}>|<=>|<->|=>|⇌|⟶|⟹|⇄/],
  ['carga en texto (Fe+3, Fe3+, Cl-, Na+)', new RegExp('(?<![A-Za-z])' + SYM + '\\d*[+\\-]\\d*(?![A-Za-z0-9])')],
  ['carga separada (SO4 2-)', new RegExp('(?<![A-Za-z])' + SYM + '+\\d*\\s\\d[+\\-](?![A-Za-z0-9])')],
  ['subíndice o signo de carga Unicode (₂, ⁻, ⁺)', /[₀-ₜ⁺⁻]/],
  ['superíndice Unicode pegado a un símbolo (Fe³)', new RegExp(SYM + '[\\u00B2\\u00B3\\u00B9\\u2070-\\u2079]')],
  ['configuración en texto (1s2 2s2)', /(?<![A-Za-z0-9])\d[spdf]\d{1,2}(?![A-Za-z0-9])/]
];

// Quita corchetes de \ce{...} / \pu{...} con llaves balanceadas.
function sinCe(tex) {
  let out = '', i = 0;
  while (i < tex.length) {
    const m = /^\\(?:ce|pu)\s*\{/.exec(tex.slice(i));
    if (!m) { out += tex[i++]; continue; }
    let d = 1, j = i + m[0].length;
    while (j < tex.length && d > 0) { if (tex[j] === '{') d++; else if (tex[j] === '}') d--; j++; }
    out += ' ';
    i = j;
  }
  return out;
}

// Problemas dentro de una fórmula TeX que debería ir en \ce.
function problemasTex(tex) {
  const r = [];
  const fuera = sinCe(tex);
  if (/\\(?:mathrm|textrm|text|mathit)\s*\{[^{}]*[A-Z][a-z]?(?:_\{?\d|\d)/.test(fuera)) r.push('fórmula escrita con \\mathrm/\\text en lugar de \\ce');
  if (/(?<!\\)(?:<=>|<->|-->|->)/.test(fuera)) r.push('flecha "->" fuera de \\ce');
  return r;
}

// Divide un texto con $...$ y $$...$$ (igual que RFIS.tex): [{math, display, s}]
function partir(s) {
  return String(s).split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/).map(p => {
    if (/^\$\$[\s\S]+\$\$$/.test(p)) return { math: true, display: true, s: p.slice(2, -2) };
    if (/^\$[^$]+\$$/.test(p)) return { math: true, display: false, s: p.slice(1, -1) };
    return { math: false, s: p };
  });
}

const quitarHtml = h => String(h).replace(/<svg[\s\S]*?<\/svg>/gi, ' ').replace(/<\/?[a-zA-Z][^>]*>/g, ' ').replace(/&[a-zA-Z#0-9]+;/g, ' ');

// Analiza un campo. tipo: 'txt' (prosa con $), 'html' (HTML con $), 'tex' (TeX puro). Devuelve {planos:[], tex:[{s,display}], mal:[]}
function analizar(texto, tipo) {
  const res = { planos: [], tex: [], mal: [] };
  if (texto == null || texto === '') return res;
  if (tipo === 'tex') { res.tex.push({ s: String(texto), display: false }); problemasTex(String(texto)).forEach(p => res.mal.push(p + ': ' + String(texto).slice(0, 80))); return res; }
  const base = tipo === 'html' ? String(texto) : String(texto);
  partir(base).forEach(p => {
    if (p.math) { res.tex.push({ s: p.s, display: p.display }); problemasTex(p.s).forEach(m => res.mal.push(m + ': $' + p.s.slice(0, 80) + '$')); return; }
    const plano = tipo === 'html' ? quitarHtml(p.s) : p.s;
    PLANO.forEach(([nombre, re]) => {
      const m = re.exec(plano);
      if (m) { const i = Math.max(0, m.index - 15); res.planos.push(nombre + ' → "…' + plano.slice(i, m.index + m[0].length + 15).replace(/\s+/g, ' ') + '…"'); }
    });
  });
  return res;
}

// Campos de una solución (objeto de pizarra o texto): [{texto, tipo}]
function camposSol(s, out) {
  if (s == null) return;
  if (typeof s === 'string') { out.push({ texto: s, tipo: 'txt' }); return; }
  if (typeof s !== 'object') return;
  (s.datos || []).forEach(d => out.push({ texto: d, tipo: 'tex' }));
  if (s.incog) out.push({ texto: s.incog, tipo: 'tex' });
  ['piden', 'principio', 'verif', 'estrategia'].forEach(k => { if (typeof s[k] === 'string') out.push({ texto: s[k], tipo: 'txt' }); });
  (s.pasos || []).forEach(b => (Array.isArray(b) ? b : [b]).forEach(x => { if (typeof x === 'string') out.push({ texto: x.replace(/&/g, ''), tipo: 'tex' }); }));
  if (typeof s.res === 'string') out.push({ texto: s.res, tipo: 'tex' });
  // `ecuacion`, `masasMolares`, `cadenas`, `icf`, `fig` son datos (ids y números): el código los dibuja.
}

// Campos de texto de un objeto cualquiera (teoría de MIS/MICRO/ejemplos), saltando datos no textuales.
function camposGenerico(o, out, clave) {
  if (o == null) return;
  if (typeof o === 'string') { if (!['tipo', 'tema', 'id', 'kind', 'key', 'k'].includes(clave)) out.push({ texto: o, tipo: /<\w+[^>]*>/.test(o) ? 'html' : 'txt' }); return; }
  if (Array.isArray(o)) { o.forEach(x => camposGenerico(x, out, clave)); return; }
  if (typeof o === 'object') Object.keys(o).forEach(k => { if (k === 'fig' || k === 'figura') return; if (k === 'sol') camposSol(o[k], out); else camposGenerico(o[k], out, k); });
}

module.exports = (ctx, t) => {
  t('texto: el detector reconoce fórmulas en texto plano y acepta \\ce', () => {
    const malos = ['H2O', 'el CO2 es un gas', 'Ca(OH)2', 'SO4 2-', 'Fe+3', 'Fe3+', 'Na+', 'Cl-', 'A -> B', 'A <=> B', 'H₂O', 'Fe³⁺', 'SO₄²⁻', '1s2 2s2', 'C-12', 'NaCl2', 'Mg2+'];
    const buenos = ['agua', 'Unidad 1: átomos', 'Parte A', 'el nivel 2', 'pH 7', 'Na-K', '3 mol de átomos', '$\\ce{H2O}$ es agua', '$\\ce{SO4^2-}$', '$$\\ce{2H2 + O2 -> 2H2O}$$', '<div class="board q3"><b>Idea</b></div>', 'Fe', 'sodio (Na)', 'A y B', 'EPN 2026-B', 'H–O–H', 'm = 5 g'];
    malos.forEach(s => t.suave(analizar(s, 'txt').planos.length > 0, 'el detector NO marcó "' + s + '"'));
    buenos.forEach(s => t.suave(analizar(s, s.startsWith('<') ? 'html' : 'txt').planos.length === 0, 'el detector marcó por error "' + s + '": ' + analizar(s, 'txt').planos.join(' | ')));
    t.suave(analizar('$\\mathrm{H_2O}$', 'txt').mal.length > 0, 'no marcó \\mathrm{H_2O} dentro de $…$');
    t.suave(analizar('$\\text{CO2}$', 'txt').mal.length > 0, 'no marcó \\text{CO2}');
    t.suave(analizar('$A -> B$', 'txt').mal.length > 0, 'no marcó "->" dentro de $…$ fuera de \\ce');
    t.suave(analizar('$\\ce{A -> B}$', 'txt').mal.length === 0, 'marcó "->" dentro de \\ce');
    t.suave(analizar('$5\\un{mol/L} \\mathrm{M}$ y $x^{-1}$ $\\mathrm{L^{-1}}$ $\\un{g/cm^3}$', 'txt').mal.length === 0, 'falsos positivos en unidades');
  });

  t('texto: KaTeX con mhchem renderiza las construcciones químicas del diseño', () => {
    if (!ctx.W.katex) t.pendiente('katex.min.js no cargó');
    if (!ctx.mhchem) t.pendiente('falta katex-mhchem.min.js');
    ['\\ce{H2O}', '\\ce{SO4^2-}', '\\ce{Fe^3+}', '\\ce{2H2(g) + O2(g) -> 2H2O(l)}', '\\ce{CuSO4*5H2O}', '\\ce{^{12}_{6}C}', '\\ce{NaCl(ac)}',
      '\\ce{CaCO3(s) ->[\\Delta] CaO(s) + CO2(g)^}', '\\ce{AgCl(s)v}', '\\ce{N2 + 3H2 <=> 2NH3}', '\\ce{Ca(OH)2}', '\\ce{[Ar]}', '\\cancel{\\mathrm{g}}', '\\htmlClass{qrel}{\\dfrac{1}{2}}']
      .forEach(s => { try { ctx.katex(s); } catch (e) { t.suave(false, 'no renderiza ' + s + ': ' + e.message.slice(0, 100)); } });
    let lanza = false;
    try { ctx.katex('\\ce{H2O} \\fooBar'); } catch (e) { lanza = true; }
    t.suave(lanza, 'el renderizado de prueba debería lanzar ante una macro inexistente (throwOnError)');
  });

  // ---------- Revisión de contenido ----------
  function revisar(t, campos, ctxMsg, ya, informe) {
    campos.forEach(c => {
      const clave = c.tipo + '|' + c.texto;
      if (ya.has(clave)) return; ya.add(clave);
      const a = analizar(c.texto, c.tipo);
      a.planos.forEach(p => informe.planos.push(ctxMsg + ': ' + p));
      a.mal.forEach(p => informe.planos.push(ctxMsg + ': ' + p));
      a.tex.forEach(x => { informe.tex.push({ ctx: ctxMsg, s: x.s, display: x.display }); });
    });
  }
  function renderizar(t, informe) {
    const hechos = new Set();
    informe.tex.forEach(x => {
      const k = (x.display ? 'D' : 'I') + x.s; if (hechos.has(k)) return; hechos.add(k);
      let src = x.s;
      // Los pasos de pizarra usan alineación con & dentro de un aligned.
      if (/&/.test(src)) src = '\\begin{aligned}' + src + '\\end{aligned}';
      try { ctx.katex(src, x.display); } catch (e) { t.suave(false, x.ctx + ': no renderiza «' + x.s.slice(0, 90) + '» → ' + String(e.message).replace(/\s+/g, ' ').slice(0, 110)); }
    });
    return hechos.size;
  }

  function camposDeTemas() {
    const lista = [];
    ctx.qui.topics.forEach(x => {
      const campos = [];
      campos.push({ texto: x.title, tipo: 'txt' });
      (x.objetivo || []).forEach(o => campos.push({ texto: o, tipo: 'txt' }));
      if (x.teoria) campos.push({ texto: x.teoria, tipo: 'html' });
      (x.errores || []).forEach(o => campos.push({ texto: o, tipo: /<\w+[^>]*>/.test(o) ? 'html' : 'txt' }));
      camposGenerico((x.ej || []).filter(e => !Array.isArray(e)), campos);
      lista.push({ id: x.id, campos });
    });
    return lista;
  }

  t('texto: teoría, objetivos, errores y ejemplos sin fórmulas en texto plano y con KaTeX válido', () => {
    t.necesita('katex');
    if (!ctx.qui) t.pendiente('el ensamblador data-qui.js nuevo aún no existe (T12)');
    const informe = { planos: [], tex: [] }, ya = new Set();
    const lista = camposDeTemas();
    lista.forEach(l => revisar(t, l.campos, l.id, ya, informe));
    const extra = [];
    camposGenerico(ctx.qui.MIS, extra); camposGenerico(ctx.qui.MICRO, extra);
    revisar(t, extra, 'MIS/MICRO', ya, informe);
    informe.planos.forEach(p => t.suave(false, p));
    if (!ctx.mhchem) t.info('(renderizado omitido: falta mhchem; solo se revisó el texto plano)');
    else t.info('fórmulas distintas renderizadas: ' + renderizar(t, informe));
    if (!ya.size) t.pendiente('ningún subtema tiene teoría todavía');
  });

  t('texto: enunciados, opciones, pistas, soluciones y razones de todas las plantillas (por semilla)', () => {
    t.necesita('katex');
    if (!ctx.qui) t.pendiente('el ensamblador data-qui.js nuevo aún no existe (T12)');
    if (!ctx.qids.length) t.pendiente('no hay plantillas todavía');
    const informe = { planos: [], tex: [] }, ya = new Set();
    let inst = 0, fallan = 0;
    ctx.qids.forEach(qid => {
      for (let i = 0; i < ctx.semillas; i++) {
        const seed = i + 1;
        let q;
        try { q = ctx.inst(qid, seed); } catch (e) { fallan++; continue; }
        inst++;
        const campos = [{ texto: q.q, tipo: 'txt' }, { texto: q.qk, tipo: 'txt' }];
        (q.o || []).forEach(o => campos.push({ texto: o, tipo: 'txt' }));
        (q.hints && q.hints.length ? q.hints : [q.h]).forEach(h => campos.push({ texto: h, tipo: 'txt' }));
        camposSol(q.s, campos);
        if (q.why) { campos.push({ texto: q.why.q, tipo: 'txt' }); (q.why.o || []).forEach(o => campos.push({ texto: typeof o === 'string' ? o : o.t, tipo: 'txt' })); }
        revisar(t, campos, qid + ' semilla ' + seed, ya, informe);
        // La solución tipo pizarra completa debe renderizar sin caer a <code class="tex-raw">.
        if (q.s && typeof q.s === 'object' && ctx.W.RFIS && ctx.W.RQUI && ctx.W.RQUI.sol) {
          const k = 'sol|' + qid + '|' + (q.key || seed);
          if (!ya.has(k)) { ya.add(k); let html = ''; try { html = ctx.W.RFIS.sol(q.s); } catch (e) { t.suave(false, qid + ' semilla ' + seed + ': RFIS.sol lanzó ' + e.message); } if (/tex-raw|katex-error/.test(html)) t.suave(false, qid + ' semilla ' + seed + ': la solución tiene una fórmula que no renderiza (tex-raw/katex-error)'); }
        }
      }
    });
    // Un mismo problema repetido en muchas semillas se informa una vez por patrón.
    const vistos = new Set();
    informe.planos.forEach(p => { const clave = p.replace(/^[^:]*:/, ''); if (!vistos.has(clave)) { vistos.add(clave); t.suave(false, p); } });
    if (!ctx.mhchem) t.info('(renderizado omitido: falta mhchem; solo se revisó el texto plano)');
    else t.info(inst + ' instancias revisadas; fórmulas distintas renderizadas: ' + renderizar(t, informe));
    if (fallan) t.info(fallan + ' instancias no se pudieron generar (ver qui-t-generadores)');
  });
};
