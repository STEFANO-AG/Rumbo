/* Rumbo · Explicaciones de Matemática (formato 2), burbujas de símbolos, fichas y Formulario.
 *
 * Una plantilla de data-mat.js con explicación nueva devuelve `sol` con v: 2 (ver GUIA-EXPLICACIONES.md):
 *   { v: 2,
 *     piden: 'Qué hay que encontrar.',
 *     metodo: { f: 'id-ficha', t: 'Por qué funciona, en una frase.' },
 *     pasos: [ { t: 'Paso corto, en imperativo, con su operación en $...$', por: ['¿Pregunta concreta?', 'Respuesta.'] } ],
 *     estrategia: { t: 'Camino concreto.', pasos: ['...'], conecta: 'Cómo se conecta con el método.' },
 *     comp: 'Comprobación por otro camino.',            // opcional si la estrategia ya comprueba
 *     si: { idError: { t: 'Qué razonamiento hiciste y por qué falla.', paso: 3 } },
 *     orden: 'general' | 'concreto',                   // concreto: la estrategia va antes que el método
 *     tipo: 'concepto'                                 // pregunta sin cálculo: los «¿Por qué?» son opcionales
 *   }
 * La respuesta NO se escribe: se toma de la opción correcta, así siempre tiene su formato.
 * Las opciones incorrectas llevan `e: 'idError'` (en NX/CON de data-mat.js); «Si elegiste…» usa ese id.
 * Enlaces a fichas dentro del texto: [[id-ficha]] o [[id-ficha|texto del enlace]].
 *
 * Los símbolos del glosario (mat-glosario.js) se marcan solos dentro de las fórmulas con \htmlData{g=…}.
 * RMAT.explCheck() es la parte pura que usa la verificación automática (pruebas/mat-verificar.js).
 * Requiere, antes en index.html: katex.min.js, fis-motor.js, mat-motor.js, mat-glosario.js y mat-fichas.js.
 */
(function () {
  'use strict';
  const L = window.RFIS, M = window.RMAT, G = window.RUMBO_GLOSARIO_MAT, FI = window.RUMBO_GUIA ? window.RUMBO_GUIA.fichas : window.RUMBO_FICHAS_MAT;
  const ORDEN = () => ((window.RUMBO_TEMARIO_MAT || {}).explicaciones || {}).orden === 'concreto' ? 'concreto' : 'general';
  if (!L || !M || !G || !FI) { console.error('Rumbo: mat-expl.js necesita fis-motor.js, mat-motor.js, mat-glosario.js y mat-fichas.js antes en index.html.'); return; }
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // =====================================================================================
  // Símbolos: marcar en TeX y texto de la burbuja
  // =====================================================================================
  const W_ = (g, inner) => `\\htmlData{g=${g}}{${inner}}`;
  // Un solo recorrido para que nada se marque dos veces. m∠ antes que ∠.
  const RX = /(m\s*)?\\angle\s*\{?([A-Z]{1,3})\}?|\\triangle\s*\{?([A-Z]{3})\}?|\\overline\{([A-Z]{2})\}|\\overleftrightarrow\{([A-Z]{2})\}|\\(cong|sim|parallel|perp|pi|sen|sin|cos|tan)(?![A-Za-z])|\\operatorname\{sen\}/g;
  const CMD = { cong: 'cong', sim: 'sem', parallel: 'par', perp: 'perp', pi: 'pi', sen: 'sen', sin: 'sen', cos: 'cos', tan: 'tan' };
  // Símbolos de Física: vector, suma, cambio y coeficiente de rozamiento.
  const RXF = /\\vec\s*(?:\{[A-Za-z]\}|[A-Za-z])|\\sum(?![A-Za-z])|\\Delta(?=\s*\\?,?\s*(?:[a-zE]|\\vec))|\\mu(?=_)/g;
  const CMDF = m => (m[1] === 'v' ? 'vec' : m[1] === 's' ? 'suma' : m[1] === 'D' ? 'delta' : 'mu');
  // Lee un grupo {…} (con llaves anidadas) o un solo carácter desde la posición i.
  function group(s, i) {
    if (s[i] !== '{') return i < s.length ? i + 1 : i;
    let d = 0;
    for (let j = i; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) return j + 1; }
    return s.length;
  }
  function marca(s) {
    s = String(s);
    if (s.includes('\\htmlData') || s.includes('\\ce{')) return s;   // las fórmulas químicas no llevan burbujas
    s = s.replace(RX, (m, mm, a, t, sg, rc, cmd) => {
      if (a) return W_((mm ? 'mang:' : 'ang:') + a, m);
      if (t) return W_('tri:' + t, m);
      if (sg) return W_('seg:' + sg, m);
      if (rc) return W_('recta:' + rc, m);
      if (cmd) return W_(CMD[cmd], m);
      return W_('sen', m);
    });
    s = s.replace(RXF, m => W_(CMDF(m), m));
    // Raíces: \sqrt[n]{…} o \sqrt{…}, con todo su radicando.
    let out = '', i = 0;
    for (;;) {
      const k = s.indexOf('\\sqrt', i);
      if (k < 0) { out += s.slice(i); break; }
      let j = k + 5;
      while (s[j] === ' ') j++;
      if (s[j] === '[') { const c = s.indexOf(']', j); j = c < 0 ? j : c + 1; }
      j = group(s, j);
      const inner = s.slice(k, j);
      out += s.slice(i, k) + W_('raiz', marcaRaiz(inner));
      i = j;
    }
    s = out;
    // Valor absoluto: \left| … \right| y |…| sencillo.
    s = s.replace(/\\left\|(.+?)\\right\|/g, m => W_('abs', m));
    s = s.replace(/(^|[^\\])\|([^|{}]+)\|/g, (m, p, x) => p + W_('abs', '|' + x + '|'));
    return s;
  }
  // Dentro de una raíz se marcan las raíces interiores (√ de √).
  function marcaRaiz(inner) {
    const b = inner.indexOf('{');
    if (b < 0) return inner;
    const body = inner.slice(b + 1, -1);
    return body.includes('\\sqrt') ? inner.slice(0, b + 1) + marca(body) + '}' : inner;
  }
  // Texto de la burbuja para un código como "ang:ABC".
  function burbuja(code) {
    const [id, letras] = String(code).split(':'), g = G[id];
    if (!g) return null;
    const ls = (letras || '').split(''), Lt = ls.join(' '), V = ls.length === 3 ? ls[1] : ls[0] || '';
    const f = x => x.replace(/\{L\}/g, Lt).replace(/\{V\}/g, V);
    const sym = letras ? g.s.replace(/AB(C)?/, letras) : g.s;
    return { sym, lee: f(g.lee).trim(), sig: f(g.sig) };
  }

  // =====================================================================================
  // Texto: fórmulas marcadas, enlaces a fichas y burbujas accesibles
  // =====================================================================================
  const LINK = /\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g;
  const marcaTex = s => String(s == null ? '' : s).replace(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, (m, d, i) => (d != null ? '$$' + marca(d) + '$$' : '$' + marca(i) + '$'));
  const conBurbuja = h => h.replace(/ data-g="([^"]+)"/g, (m, g) => { const b = burbuja(g); return b ? `${m} tabindex="0" role="button" aria-label="${esc(b.lee)}"` : m; });
  function txt(s) {
    s = String(s == null ? '' : s);
    let h = '', last = 0, m;
    LINK.lastIndex = 0;
    while ((m = LINK.exec(s))) {
      h += L.tex(marcaTex(s.slice(last, m.index)));
      const f = FI[m[1]];
      h += `<a href="#" class="flink" data-f="${esc(m[1])}">${L.tex(marcaTex(m[2] || (f ? f.t : m[1])))}</a>`;
      last = LINK.lastIndex;
    }
    h += L.tex(marcaTex(s.slice(last)));
    return conBurbuja(h);
  }
  M.xtxt = txt;
  M.marca = marca;
  M.burbuja = burbuja;
  const flink = (id, label) => `<a href="#" class="flink" data-f="${esc(id)}">${txt(label || (FI[id] ? FI[id].t : id))}</a>`;

  // =====================================================================================
  // Explicación (formato 2)
  // =====================================================================================
  let uid = 0;
  const isEx = s => !!s && typeof s === 'object' && s.v === 2;
  M.isExpl = isEx;
  // ctx: { o: textos de las opciones, c: índice de la correcta, err: id de error de cada opción, sel: opción elegida, qid,
  //        order: orden en que se ven las opciones (sin él, la explicación no nombra letras) }
  function expl(e, ctx) {
    ctx = ctx || {};
    const id = 'xp' + (++uid);
    const o = ctx.o || [], err = ctx.err || [], sel = ctx.sel;
    const hasSel = sel != null && sel >= 0 && sel < o.length, ok = hasSel && sel === ctx.c;
    const selErr = hasSel && !ok ? err[sel] : null;
    const si = e.si || {}, miss = selErr && si[selErr] ? si[selErr] : null;
    const marked = miss && miss.paso ? miss.paso : 0;
    // Un paso puede depender de una opción (p.opcion): si esa opción no se muestra (4 opciones en vez de 5), se omite.
    const PS = (e.pasos || []).filter(p => !p.opcion || !o.length || o.includes(p.opcion));
    // La letra es la que se ve en pantalla: las opciones se barajan (ctx.order). Si no están a la vista, no hay letra.
    const L_ = i => { const k = Array.isArray(ctx.order) ? ctx.order.indexOf(i) : -1; return k >= 0 ? String.fromCharCode(65 + k) + ') ' : ''; };
    const res = e.resH != null ? e.resH : e.res != null ? txt('$' + e.res + '$') : o[ctx.c] != null ? L_(ctx.c) + txt(o[ctx.c]) : '';

    // Botones para ocultar y mostrar la explicación completa. Se recuerda la última elección del estudiante.
    const oculta = xpOculta();
    let h = `<div class="sol xp${oculta ? ' xp-oculta' : ''}" id="${id}">`;
    h += `<div class="xp-bar"><b>Explicación</b><span class="xp-bar-b"><button type="button" class="btn small ghost" data-xp="ocultar" aria-controls="${id}-c"${oculta ? ' hidden' : ''}>Ocultar explicación</button><button type="button" class="btn small" data-xp="mostrar" aria-controls="${id}-c"${oculta ? '' : ' hidden'}>Mostrar explicación</button></span></div>`;
    h += `<div class="xp-cuerpo" id="${id}-c"${oculta ? ' hidden' : ''}>`;
    h += `<p class="xp-p"><b>Qué piden:</b> ${txt(e.piden)}</p>`;
    const met = e.metodo ? `<p class="xp-p"><b>${e.tipo === 'concepto' ? 'Idea' : 'Método'}:</b> ${e.metodo.f ? flink(e.metodo.f) + '. ' : ''}${txt(e.metodo.t)}</p>` : '';
    const orden = e.orden || ORDEN(), conecta = e.estrategia && (orden === 'concreto' && e.estrategia.conectaConcreto ? e.estrategia.conectaConcreto : e.estrategia.conecta);
    const estr = e.estrategia ? `<div class="xp-estr"><p class="xp-p"><b>${e.estrategia.n || (orden === 'concreto' ? 'Con números concretos' : 'Estrategia de examen')}:</b> ${txt(e.estrategia.t)}</p>${(e.estrategia.pasos || []).length ? `<ul>${e.estrategia.pasos.map(p => `<li>${txt(p)}</li>`).join('')}</ul>` : ''}${conecta ? `<p class="xp-p">${txt(conecta)}</p>` : ''}</div>` : '';
    const pasos = PS.length ? `<ol class="xp-pasos">${PS.map((p, i) => {
      const n = i + 1, here = n === marked;
      return `<li class="xp-paso${here ? ' xp-aqui' : ''}" id="${id}-p${n}"><div class="xp-t">${txt(p.t)}${p.h || ''}${here ? ' <span class="xp-mark">Aquí estuvo el error</span>' : ''}</div>${p.por ? `<details class="xp-por"><summary>${txt(p.por[0])}</summary><div class="xp-pa">${txt(p.por[1])}</div></details>` : ''}</li>`;
    }).join('')}</ol>` : '';
    // La figura va junto a los pasos (al lado en computadora, arriba y fija al bajar en el celular).
    const cuerpo = e.fig && L.fig ? `<div class="xp-dos"><div class="xp-fig">${L.fig(e.fig)}</div><div class="xp-col">${pasos}</div></div>` : pasos;
    if (e.datosH) h += e.datosH;
    if (orden === 'concreto') h += estr + met + cuerpo; else h += met + cuerpo;
    if (e.cuerpoH) h += e.cuerpoH;
    if (res) h += `<p class="xp-p xp-res"><b>Respuesta:</b> ${res}</p>`;
    if (orden !== 'concreto') h += estr;
    if (e.comp) h += `<p class="xp-p"><b>Comprobación:</b> ${txt(e.comp)}</p>`;
    if (miss) h += `<div class="misc xp-si"><b>Si elegiste ${L_(sel)}${txt(o[sel] + ':')}</b> ${txt(miss.t)}${miss.paso ? ` <a href="#${id}-p${miss.paso}" class="xp-ir">Ver el paso ${miss.paso}</a>` : ''}${miss.h || ''}</div>`;
    else if (selErr === null && hasSel && !ok && e.siSinError) h += `<div class="misc xp-si">Esta opción no sale de un error común. Revisa el paso ${e.siSinError}.</div>`;
    if (!hasSel || ok) {
      const items = o.map((t, i) => (i !== ctx.c && err[i] && si[err[i]] ? `<li><b>${L_(i)}${txt(t)}:</b> ${txt(si[err[i]].t)}</li>` : '')).filter(Boolean);
      if (items.length) h += `<details class="xp-errs"><summary>Errores comunes</summary><ul>${items.join('')}</ul></details>`;
    }
    const nP = PS.length;
    if (ctx.qid) h += `<div class="xp-fb" data-q="${esc(ctx.qid)}"><span>¿Te quedó claro?</span> <button type="button" class="btn small ghost" data-fb="si">Sí</button> <button type="button" class="btn small ghost" data-fb="perdi" aria-expanded="false">Me perdí en un paso</button><span class="xp-fbp" hidden>${Array.from({ length: nP }, (_, i) => `<button type="button" class="btn small ghost" data-fb="${i + 1}" aria-label="Me perdí en el paso ${i + 1}">${i + 1}</button>`).join('')}</span><span class="xp-fbok small muted" role="status"></span></div>`;
    return h + '</div></div>';
  }
  M.expl = expl;
  const XPK = 'rumbo-xp-oculta';
  function xpOculta() { try { return localStorage.getItem(XPK) === '1'; } catch (_) { return false; } }
  function xpVer(box, ver) {
    const c = box.querySelector('.xp-cuerpo'), bo = box.querySelector('[data-xp="ocultar"]'), bm = box.querySelector('[data-xp="mostrar"]');
    if (!c) return;
    c.hidden = !ver; box.classList.toggle('xp-oculta', !ver);
    if (bo) bo.hidden = !ver; if (bm) bm.hidden = ver;
    try { localStorage.setItem(XPK, ver ? '0' : '1'); } catch (_) {}
    const f = ver ? bo : bm; if (f) f.focus();
  }

  // =====================================================================================
  // Ficha (panel y Formulario)
  // =====================================================================================
  const EXN = { EPN: 'EPN', PAA: 'USFQ (PAA)', AMBOS: 'EPN y USFQ (PAA)' };
  function ficha(id, hid) {
    const f = FI[id]; if (!f) return '<p>Esta ficha todavía no existe.</p>';
    return `<h2 id="${hid || ''}" tabindex="-1">${txt(f.t)}</h2><p class="small muted">${EXN[f.exam] || ''}</p>
      ${f.formula ? `<div class="fi-formula">${[].concat(f.formula).map(x => txt('$$' + x + '$$')).join('')}</div>` : ''}<p><b>Qué es:</b> ${txt(f.que)}</p>
      <p><b>Cuándo se usa:</b> ${txt(f.cuando)}</p>
      <p><b>Cómo se usa:</b></p><ol>${(f.como || []).map(x => `<li>${txt(x)}</li>`).join('')}</ol>
      ${f.letras ? `<p><b>Qué significa cada letra:</b></p><ul>${f.letras.map(x => `<li>${txt(x)}</li>`).join('')}</ul>` : ''}
      ${f.tabla ? `<div class="tw"><table class="fi-tabla"><tr>${f.tabla.cab.map(x => `<th>${txt(x)}</th>`).join('')}</tr>${f.tabla.filas.map(r => `<tr>${r.map(x => `<td>${txt(x)}</td>`).join('')}</tr>`).join('')}</table></div>` : ''}
      <details class="xp-por"><summary>¿Por qué funciona?</summary><div class="xp-pa">${txt(f.porque)}</div></details>
      <p><b>Ejemplo resuelto:</b> ${txt(f.ejemplo)}</p>
      <p><b>Error típico:</b> ${txt(f.error)}</p>
      ${f.truco ? `<p class="fi-truco"><b>Para recordarlo:</b> ${txt(f.truco)}</p>` : ''}
      ${f.tema ? `<p class="small"><a href="#/tema/${esc(f.tema)}">Ver la lección completa de este tema</a></p>` : ''}
      ${(f.rel || []).filter(r => FI[r]).length ? `<p><b>Fichas relacionadas:</b> ${f.rel.filter(r => FI[r]).map(r => flink(r)).join(' · ')}</p>` : ''}`;
  }
  M.ficha = ficha;

  // =====================================================================================
  // Lección (guía, sección 11): de lo concreto a lo general. Una o varias por subtema.
  // { t, para, palabras: [[término, qué es]], concreto: { t, pasos, cierre }, metodo: { t, pasos, conecta },
  //   ejemplo2: { cambia, t, pasos, cierre }, error, fichas: [id], ahora: { q, sol: [línea] } }
  // pasos: [{ t, por: [pregunta, respuesta] }]; fig (opcional, HTML ya dibujado con L.fig) en concreto, metodo y ejemplo2. Devuelve HTML con las fórmulas aún en $…$: lo dibuja L.tex(…, true).
  // =====================================================================================
  const src = s => marcaTex(String(s == null ? '' : s).replace(LINK, (m, id, lab) => `<a href="#" class="flink" data-f="${esc(id)}">${lab || (FI[id] ? FI[id].t : id)}</a>`));
  const lecPasos = ps => (ps || []).length ? `<ol class="xp-pasos">${ps.map(p => `<li class="xp-paso"><div class="xp-t">${src(p.t)}</div>${p.por ? `<details class="xp-por"><summary>${src(p.por[0])}</summary><div class="xp-pa">${src(p.por[1])}</div></details>` : ''}</li>`).join('')}</ol>` : '';
  const lecP = s => (s ? `<p class="xp-p">${src(s)}</p>` : '');
  const lecFig = f => (!f ? '' : typeof f === 'string' ? f : L.fig ? L.fig(f) : '');
  // len: Lenguaje no tiene números ni símbolos, y sus títulos lo dicen.
  function leccionUna(l, len) {
    let h = `<div class="board lec">${l.t ? `<h4 class="lec-t">${src(l.t)}</h4>` : ''}`;
    h += `<h4>Para qué sirve</h4>${lecP(l.para)}`;
    if ((l.palabras || []).length) h += `<h4>${len ? 'Palabras nuevas' : 'Palabras y símbolos nuevos'}</h4><ul>${l.palabras.map(([a, b]) => `<li><b>${src(a)}:</b> ${src(b)}</li>`).join('')}</ul>`;
    if (l.concreto) h += `<h4>${len ? 'Un caso concreto' : 'Un caso con números fáciles'}</h4>${lecP(l.concreto.t)}${lecFig(l.concreto.fig)}${lecPasos(l.concreto.pasos)}${lecP(l.concreto.cierre)}`;
    if (l.metodo) h += `<h4>El método general</h4>${lecP(l.metodo.t)}${lecFig(l.metodo.fig)}${lecPasos(l.metodo.pasos)}${l.metodo.conecta ? `<p class="xp-p"><b>Conexión con el caso:</b> ${src(l.metodo.conecta)}</p>` : ''}`;
    if (l.ejemplo2) h += `<h4>Otro ejemplo: ${src(l.ejemplo2.cambia)}</h4>${lecP(l.ejemplo2.t)}${lecFig(l.ejemplo2.fig)}${lecPasos(l.ejemplo2.pasos)}${lecP(l.ejemplo2.cierre)}`;
    if (l.error) h += `<h4>Error típico</h4>${lecP(l.error)}`;
    if ((l.fichas || []).length) h += `<h4>Fichas del tema</h4><p class="xp-p">${l.fichas.map(id => `<a href="#" class="flink" data-f="${esc(id)}">${FI[id] ? FI[id].t : id}</a>`).join(' · ')}</p>`;
    if (l.truco) h += `<h4>Para que no se te olvide</h4>${lecP(l.truco)}`;
    if (l.ahora) h += `<h4>Ahora tú</h4>${lecP(l.ahora.q)}<details class="xp-por"><summary>Ver la solución</summary><div class="xp-pa">${(l.ahora.sol || []).map(lecP).join('')}</div></details>`;
    return h + '</div>';
  }
  // Clase de un subtema de Física, Química o Lenguaje: sus lecciones y, plegado, el resumen que ya existía.
  M.claseDe = (tid, resumen) => {
    const ls = window.RUMBO_GUIA && window.RUMBO_GUIA.lecciones[tid];
    if (!ls || !ls.length) return resumen || '';
    return M.leccionSrc(ls, /^ln/.test(tid)) + (resumen ? `<details class="lec-res"><summary><b>Resumen en la pizarra</b> · para repasar rápido</summary>${resumen}</details>` : '');
  };
  // La idea clave de un subtema para volver a mirarla tras un error: el método de cada lección, sin los ejemplos.
  M.ideaDe = ls => `<div class="board lec">${[].concat(ls).map(l => `<h4>${src(l.t)}</h4>${lecP(l.metodo && l.metodo.t)}${l.metodo && l.metodo.pasos ? `<ol>${l.metodo.pasos.map(p => `<li>${src(p.t)}</li>`).join('')}</ol>` : ''}`).join('')}</div>`;
  M.leccionSrc = (ls, len) => (Array.isArray(ls) ? ls : [ls]).map(l => leccionUna(l, !!len)).join('');
  // Todos los textos de una lección, con el nombre de la parte (para la verificación).
  M.leccionTextos = l => {
    const out = [], add = (d, s) => { if (s != null && s !== '') out.push([d, s]); }, pasos = (d, ps) => (ps || []).forEach((p, i) => { add(`${d} paso ${i + 1}`, p.t); if (p.por) { add(`${d} paso ${i + 1} (¿Por qué?)`, p.por[0]); add(`${d} paso ${i + 1} (respuesta)`, p.por[1]); } });
    add('título', l.t); add('para qué sirve', l.para);
    (l.palabras || []).forEach(([a, b], i) => { add(`palabra ${i + 1}`, a); add(`palabra ${i + 1} (qué es)`, b); });
    if (l.concreto) { add('caso concreto', l.concreto.t); pasos('caso concreto', l.concreto.pasos); add('caso concreto (cierre)', l.concreto.cierre); }
    if (l.metodo) { add('método', l.metodo.t); pasos('método', l.metodo.pasos); add('método (conexión)', l.metodo.conecta); }
    if (l.ejemplo2) { add('otro ejemplo (qué cambia)', l.ejemplo2.cambia); add('otro ejemplo', l.ejemplo2.t); pasos('otro ejemplo', l.ejemplo2.pasos); add('otro ejemplo (cierre)', l.ejemplo2.cierre); }
    add('error típico', l.error); add('truco', l.truco);
    if (l.ahora) { add('ahora tú', l.ahora.q); (l.ahora.sol || []).forEach((s, i) => add(`ahora tú (solución ${i + 1})`, s)); }
    return out;
  };

  // =====================================================================================
  // Verificación (pura; la usa pruebas/mat-verificar.js)
  // =====================================================================================
  // Aritmética exacta con BigInt: [n, d] con d > 0.
  const bg = x => BigInt(x);
  const gcdB = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
  const R_ = (n, d) => { if (d === 0n) throw new Error('div0'); if (d < 0n) { n = -n; d = -d; } const g = gcdB(n, d) || 1n; return [n / g, d / g]; };
  const ops = {
    '+': (a, b) => R_(a[0] * b[1] + b[0] * a[1], a[1] * b[1]),
    '-': (a, b) => R_(a[0] * b[1] - b[0] * a[1], a[1] * b[1]),
    '*': (a, b) => R_(a[0] * b[0], a[1] * b[1]),
    '/': (a, b) => R_(a[0] * b[1], a[1] * b[0])
  };
  function pow(a, b) {
    if (b[1] !== 1n) throw new Error('pot'); let e = b[0], r = [1n, 1n], base = a;
    if (e < 0n) { base = R_(a[1], a[0]); e = -e; }
    if (e > 60n) throw new Error('pot');
    for (let i = 0n; i < e; i++) r = ops['*'](r, base);
    return r;
  }
  function isqrt(n) { if (n < 0n) throw new Error('raiz'); if (n < 2n) return n; let x = BigInt(Math.floor(Math.sqrt(Number(n)))); while (x * x > n) x--; while ((x + 1n) * (x + 1n) <= n) x++; return x; }
  function sqrtQ(a) { const p = isqrt(a[0]), q = isqrt(a[1]); if (p * p !== a[0] || q * q !== a[1]) throw new Error('raiz'); return [p, q]; }
  // TeX → expresión aritmética simple. Devuelve null si el lado tiene letras, unidades u otras cosas.
  function limpia(t) {
    let s = String(t);
    s = s.replace(/\\htmlData\{[^}]*\}/g, '');
    s = s.replace(/\\(?:left|right|big|Big|bigl|bigr|Bigl|Bigr)/g, '');
    s = s.replace(/\\[dt]?frac/g, '\\frac');
    s = s.replace(/\{,\}/g, '.').replace(/\\[,;:! ]|~/g, '').replace(/\\%|%/g, '');
    s = s.replace(/\^\{\\circ\}|\^\\circ|°/g, '');
    s = s.replace(/\\cdot|\\times|×|·/g, '*').replace(/\\div|÷/g, '/').replace(/−/g, '-');
    s = s.replace(/\\boxed/g, '');
    return s;
  }
  function evalTex(t) {
    const s = limpia(t);
    let i = 0;
    const sp = () => { while (s[i] === ' ' || s[i] === '\n') i++; };
    const peek = () => { sp(); return s[i]; };
    function arg() { sp(); if (s[i] !== '{') throw new Error('arg'); i++; const v = expr(); sp(); if (s[i] !== '}') throw new Error('arg}'); i++; return v; }
    function atom() {
      sp();
      const c = s[i];
      if (c === '(' || c === '{' || c === '[') { const close = c === '(' ? ')' : c === '{' ? '}' : ']'; i++; const v = expr(); sp(); if (s[i] !== close) throw new Error('par'); i++; return v; }
      if (s.startsWith('\\frac', i)) { i += 5; const a = arg(), b = arg(); return ops['/'](a, b); }
      if (s.startsWith('\\sqrt', i)) { i += 5; sp(); if (s[i] === '[') throw new Error('raizn'); return sqrtQ(arg()); }
      const m = /^\d+(?:\.\d+)?/.exec(s.slice(i));
      if (m) { i += m[0].length; const [ip, fp] = m[0].split('.'); return fp ? R_(bg(ip + fp), 10n ** BigInt(fp.length)) : [bg(ip), 1n]; }
      throw new Error('tok');
    }
    function power() { let a = atom(); if (peek() === '^') { i++; sp(); const b = s[i] === '{' ? arg() : atom(); a = pow(a, b); } return a; }
    function unary() { const c = peek(); if (c === '-') { i++; const v = unary(); return [-v[0], v[1]]; } if (c === '+') { i++; return unary(); } return power(); }
    function term() { let a = unary(); for (;;) { const c = peek(); if (c === '*' || c === '/') { i++; a = ops[c](a, unary()); } else if (c === '(' || c === '\\' && s.startsWith('\\frac', i)) { a = ops['*'](a, unary()); } else return a; } }
    function expr() { let a = term(); for (;;) { const c = peek(); if (c === '+' || c === '-') { i++; a = ops[c](a, term()); } else return a; } }
    try { const v = expr(); sp(); if (i !== s.length) return null; return v; } catch (e) { return null; }
  }
  // Divide en el = de nivel cero (fuera de llaves). \approx corta la cadena (no se exige igualdad).
  const CORTE = /^(?:\\to(?![a-z])|\\Rightarrow|\\Longrightarrow|\\iff|\\le(?![a-z])|\\leq|\\ge(?![a-z])|\\geq|\\neq|\\quad|\\qquad|\\text\{ y \}|[<>;])/;
  function lados(t) {
    t = String(t).replace(/\\\\\s*&?\s*=/g, ' =').replace(/&/g, '');   // renglones de aligned que siguen con «= …»
    if (t.includes('\\\\')) return [].concat(...t.split('\\\\').map(x => lados(x).concat([null])));
    const out = []; let d = 0, cur = '';
    for (let i = 0; i < t.length; i++) {
      const c = t[i];
      if (c === '{') d++; else if (c === '}') d--;
      if (d === 0 && c === '=') { out.push(cur); cur = ''; continue; }
      if (d === 0 && t.startsWith('\\approx', i)) { out.push(cur); out.push(null); cur = ''; i += 6; continue; }
      if (d === 0) { const m = CORTE.exec(t.slice(i)); if (m) { out.push(cur); out.push(null); cur = ''; i += m[0].length - 1; continue; } }
      cur += c;
    }
    out.push(cur);
    return out;
  }
  // Revisa todas las igualdades numéricas de un texto. Devuelve { ok: n, malas: [texto], sinVerificar: n }.
  function checkText(s) {
    const r = { ok: 0, malas: [], sinVerificar: 0 };
    String(s == null ? '' : s).replace(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, (m, d, i) => {
      const t = d != null ? d : i;
      if (!t.includes('=')) return m;
      const ls = lados(t);
      for (let k = 0; k + 1 < ls.length; k++) {
        if (ls[k] == null || ls[k + 1] == null) continue;
        const a = evalTex(ls[k]), b = evalTex(ls[k + 1]);
        if (!a || !b) { r.sinVerificar++; continue; }
        if (a[0] === b[0] && a[1] === b[1]) r.ok++; else r.malas.push(`${ls[k].trim()} = ${ls[k + 1].trim()}`);
      }
      return m;
    });
    return r;
  }
  // Fuera de las fórmulas no debe haber cuentas («125 ÷ 100 = 1,25» va en $…$) ni símbolos sueltos.
  const fueraMath = s => String(s == null ? '' : s).replace(/\$\$[\s\S]+?\$\$|\$[^$]+?\$/g, ' ');
  const SUELTOS = /[∠△√π≅∥⊥]/;
  const CRUDOS = /\\angle|\\triangle|\\overline\{[A-Z]{2}\}|\\overleftrightarrow|\\cong(?![A-Za-z])|\\sim(?![A-Za-z])|\\parallel|\\perp|\\sqrt|\\pi(?![A-Za-z])|\\sen(?![A-Za-z])|\\sin(?![A-Za-z])|\\cos(?![A-Za-z])|\\tan(?![A-Za-z])/;
  function sinBurbuja(s) {
    const malos = [];
    const out = fueraMath(s);
    if (SUELTOS.test(out)) malos.push('símbolo fuera de una fórmula: ' + out.match(SUELTOS)[0]);
    String(s == null ? '' : s).replace(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, (m, d, i) => {
      let t = marca(d != null ? d : i);
      // Quita lo ya marcado (con llaves anidadas) y busca lo que quedó sin marcar.
      for (let k = t.indexOf('\\htmlData{'); k >= 0; k = t.indexOf('\\htmlData{')) { const a = group(t, k + 9); const b = group(t, a); t = t.slice(0, k) + ' ' + t.slice(b); }
      if (CRUDOS.test(t)) malos.push('símbolo sin burbuja: ' + t.match(CRUDOS)[0]);
      if (SUELTOS.test(t)) malos.push('símbolo sin burbuja: ' + t.match(SUELTOS)[0]);
      return m;
    });
    return malos;
  }
  M.explCheck = { evalTex, checkText, lados, sinBurbuja, fueraMath, LINK };

  // =====================================================================================
  // Interfaz: burbujas, panel de fichas, opinión y Formulario (solo en el navegador)
  // =====================================================================================
  if (typeof document === 'undefined' || !document.addEventListener) return;
  let bub = null, bubFor = null, hideT = 0, lastPtr = 'mouse', shownAt = 0;
  function ensureBub() {
    if (bub) return bub;
    bub = document.createElement('div'); bub.className = 'gbub'; bub.id = 'gbub'; bub.setAttribute('role', 'tooltip'); bub.hidden = true;
    bub.addEventListener('mouseenter', () => clearTimeout(hideT));
    bub.addEventListener('mouseleave', () => schedHide());
    document.body.appendChild(bub); return bub;
  }
  function showBub(el) {
    const b = burbuja(el.getAttribute('data-g')); if (!b) return;
    clearTimeout(hideT); ensureBub();
    if (bubFor && bubFor !== el) bubFor.removeAttribute('aria-describedby');
    bub.innerHTML = `<b>${esc(b.sym)}</b> · Se lee <i>${esc(b.lee)}</i>. ${esc(b.sig)}`;
    if (bub.hidden || bubFor !== el) shownAt = Date.now();
    bub.hidden = false; bubFor = el; el.setAttribute('aria-describedby', 'gbub');
    const r = el.getBoundingClientRect(), w = bub.offsetWidth, hgt = bub.offsetHeight, vw = document.documentElement.clientWidth;
    let left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), vw - w - 8), top = r.bottom + 8;
    if (top + hgt > window.innerHeight - 8 && r.top - hgt - 8 > 0) top = r.top - hgt - 8;   // arriba si no cabe abajo; nunca encima del símbolo
    bub.style.left = (left + window.scrollX) + 'px'; bub.style.top = (top + window.scrollY) + 'px';
  }
  function hideBub() { clearTimeout(hideT); if (bub) bub.hidden = true; if (bubFor) bubFor.removeAttribute('aria-describedby'); bubFor = null; }
  function schedHide() { clearTimeout(hideT); hideT = setTimeout(hideBub, 300); }
  const gEl = t => (t && t.closest ? t.closest('[data-g]') : null);
  document.addEventListener('pointerdown', ev => { lastPtr = ev.pointerType || 'mouse'; }, true);
  document.addEventListener('mouseover', ev => { if (lastPtr !== 'mouse') return; const el = gEl(ev.target); if (el) showBub(el); });
  document.addEventListener('mouseout', ev => { const el = gEl(ev.target); if (el && el === bubFor && !(ev.relatedTarget && (el.contains(ev.relatedTarget) || (bub && bub.contains(ev.relatedTarget))))) schedHide(); });
  document.addEventListener('focusin', ev => { const el = gEl(ev.target); if (el) showBub(el); else if (bubFor && !(bub && bub.contains(ev.target))) hideBub(); });
  document.addEventListener('focusout', ev => { if (gEl(ev.target) === bubFor) schedHide(); });

  // ---------- Panel de fichas ----------
  let pane = null, stack = [], opener = null;
  function ensurePane() {
    if (pane) return pane;
    pane = document.createElement('aside');
    pane.className = 'fpanel'; pane.id = 'fpanel'; pane.hidden = true;
    pane.setAttribute('role', 'dialog'); pane.setAttribute('aria-modal', 'false'); pane.setAttribute('aria-labelledby', 'fp-t');
    document.body.appendChild(pane); return pane;
  }
  function drawPane() {
    const id = stack[stack.length - 1];
    pane.innerHTML = `<div class="fp-head">${stack.length > 1 ? '<button type="button" class="btn small ghost" data-fp="back">← Ficha anterior</button>' : '<span></span>'}<button type="button" class="btn fp-close" data-fp="close" aria-label="Cerrar la ficha">Cerrar</button></div><div class="fp-body">${ficha(id, 'fp-t')}</div>`;
    const h = pane.querySelector('#fp-t'); if (h) h.focus({ preventScroll: true });
  }
  function openFicha(id, from) {
    if (!FI[id]) return;
    ensurePane(); hideBub();
    if (pane.hidden) { opener = from || document.activeElement; stack = [id]; try { history.pushState({ rumboFicha: 1 }, ''); } catch (e) { /* file:// sin historial */ } }
    else if (stack[stack.length - 1] !== id) stack.push(id);
    pane.hidden = false; document.body.classList.add('fp-open');
    drawPane();
  }
  function closePane(fromHistory) {
    if (!pane || pane.hidden) return;
    pane.hidden = true; document.body.classList.remove('fp-open'); stack = [];
    if (!fromHistory && history.state && history.state.rumboFicha) { try { history.back(); } catch (e) { /* nada */ } }
    if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
    opener = null;
  }
  M.openFicha = openFicha;
  window.addEventListener('popstate', () => { if (pane && !pane.hidden) closePane(true); });
  window.addEventListener('hashchange', () => { if (pane && !pane.hidden) { pane.hidden = true; document.body.classList.remove('fp-open'); stack = []; } hideBub(); });

  // ---------- Opinión: «¿Te quedó claro?» ----------
  let APP = null;
  function fbSave(qid, k) {
    if (!APP) return;
    const S = APP.S; S.explFb = S.explFb || {};
    const tid = String(qid).replace(/(\d)[pg]$/, '$1');   // las versiones de simulacro cuentan como la plantilla
    const r = S.explFb[tid] = S.explFb[tid] || { si: 0, pasos: {} };
    if (k === 'si') r.si++; else r.pasos[k] = (r.pasos[k] || 0) + 1;
    APP.save();
  }

  // ---------- Clics y teclado ----------
  document.addEventListener('click', ev => {
    const t = ev.target;
    const fl = t.closest && t.closest('a.flink');
    if (fl) { ev.preventDefault(); openFicha(fl.getAttribute('data-f'), fl); return; }
    const fp = t.closest && t.closest('[data-fp]');
    if (fp) { if (fp.dataset.fp === 'close') closePane(false); else { stack.pop(); drawPane(); } return; }
    const ir = t.closest && t.closest('a.xp-ir');
    if (ir) { ev.preventDefault(); const p = document.getElementById(ir.getAttribute('href').slice(1)); if (p) { p.scrollIntoView({ block: 'center', behavior: 'smooth' }); const s = p.querySelector('summary'); if (s) s.focus({ preventScroll: true }); } return; }
    const xv = t.closest && t.closest('[data-xp]');
    if (xv) { const box = xv.closest('.xp'); if (box) xpVer(box, xv.dataset.xp === 'mostrar'); return; }
    const fb = t.closest && t.closest('[data-fb]');
    if (fb) {
      const box = fb.closest('.xp-fb'), k = fb.dataset.fb, okEl = box.querySelector('.xp-fbok');
      if (k === 'perdi') { const p = box.querySelector('.xp-fbp'); p.hidden = !p.hidden; fb.setAttribute('aria-expanded', String(!p.hidden)); okEl.textContent = p.hidden ? '' : '¿En qué paso?'; return; }
      fbSave(box.dataset.q, k);
      box.querySelectorAll('button').forEach(b => { b.disabled = true; });
      okEl.textContent = k === 'si' ? 'Gracias.' : `Gracias. El paso ${k} queda en la lista para mejorarlo.`;
      return;
    }
    const g = gEl(t);
    // Toque: abre; otro toque cierra (el foco del mismo toque ya la abrió hace un instante: no se cierra).
    if (g) { if (lastPtr !== 'mouse') { if (bubFor === g && bub && !bub.hidden && Date.now() - shownAt > 400) hideBub(); else showBub(g); } return; }
    if (bub && !bub.hidden && !(bub.contains(t))) hideBub();
  });
  document.addEventListener('keydown', ev => {
    if (ev.key === 'Escape') { if (bub && !bub.hidden) { hideBub(); return; } if (pane && !pane.hidden) closePane(false); return; }
    const g = gEl(ev.target);
    if (g && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); if (bubFor === g && bub && !bub.hidden) hideBub(); else showBub(g); }
  });
  window.addEventListener('resize', hideBub);
  window.addEventListener('scroll', () => { if (bub && !bub.hidden && lastPtr !== 'mouse') hideBub(); }, { passive: true });

  // La página Formulario (#/formulario) está en formulario.js.
  (window.RUMBO_PLUGINS = window.RUMBO_PLUGINS || []).push(A => { APP = A; });
})();
