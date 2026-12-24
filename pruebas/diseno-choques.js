#!/usr/bin/env node
/* Rumbo · detector de textos, números y figuras encimados, muy pegados, cortados o salidos de su sitio.
 *
 *   node pruebas/diseno-choques.js [--ancho 390,1366] [--solo mat,fis,qui,len,paa,pantallas] [--semillas 2]
 *                                  [--filtro mt03] [--figuras] [--json archivo] [--max 40]
 *
 * Necesita Playwright. Abre index.html con progreso de prueba, recorre las pantallas (con los desplegables abiertos) y
 * dibuja cada pregunta con su explicación. Mide la TINTA de cada letra (no la caja, que siempre trae aire de sobra) y avisa:
 *   choque   dos textos se pisan            pegado   quedan con muy poco aire en vertical
 *   cortado  texto recortado por su caja    ancho    la página se desplaza de lado
 *   suelto   un signo (. , ; : ) ») quedó solo en otro renglón, separado de su fórmula
 *   desliza  un texto corrido hay que deslizarlo de lado para leerlo (las fórmulas centradas y las tablas sí pueden)
 * Con --figuras revisa además los SVG: etiqueta sobre etiqueta, etiqueta fuera del dibujo y etiqueta atravesada por una línea.
 * Sale con código 1 si hay algún aviso (los de figuras solo cuentan con --figuras).
 */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const { chromium } = require('playwright');
const URL = 'file://' + path.resolve(__dirname, '..', 'index.html'), DAY = 86400000;
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const ANCHOS = arg('ancho', '390,1366').split(',').map(Number), SOLO = arg('solo', 'pantallas,mat,fis,qui,len,paa').split(',');
const SEM = +arg('semillas', 2), FIL = arg('filtro', ''), FIG = process.argv.includes('--figuras'), OUT = arg('json', ''), MAX = +arg('max', 40);

// ---------- Se ejecuta dentro de la página ----------
function instalar() {
  // Entre renglones de texto basta poco aire; entre fórmulas (fracciones) hace falta más para que no parezcan una sola.
  const MIN = 2.5, MINF = 4.5, cv = document.createElement('canvas').getContext('2d'), mc = new Map();
  const vis = el => { const r = el.getClientRects(); return r.length > 0 && getComputedStyle(el).visibility !== 'hidden'; };
  // Alto real de la tinta de un texto respecto de la línea base.
  function metr(t, cs, k) {
    const font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`, key = font + '|' + t;
    if (mc.has(key)) return mc.get(key);
    cv.font = font; const m = cv.measureText(t);
    const v = { fa: m.fontBoundingBoxAscent, fd: m.fontBoundingBoxDescent, a: m.actualBoundingBoxAscent, d: m.actualBoundingBoxDescent };
    if (mc.size > 50000) mc.clear();
    mc.set(key, v); return v;
  }
  // Renglón de una tabla o desarrollo de KaTeX al que pertenece un nodo (el más externo), o la fórmula entera.
  let ids = new WeakMap(), nid = 0;
  const id = el => { if (!ids.has(el)) ids.set(el, ++nid); return ids.get(el); };
  function unidad(el) {
    const kt = el.closest('.katex'); if (!kt) return null;
    let mt = null, x = el;
    while (x && x !== kt) { if (x.classList.contains('mtable')) mt = x; x = x.parentElement; }
    if (mt) {
      let c = el; while (c && !(c.parentElement && c.parentElement.classList.contains('vlist') && c.parentElement.parentElement.parentElement.parentElement.parentElement === mt)) { c = c.parentElement; if (c === mt) { c = null; break; } }
      if (c) return 'm' + id(mt) + 'r' + [...c.parentElement.children].indexOf(c);
    }
    const b = el.closest('.base'); return 'b' + id(b ? kt : kt);
  }
  const corto = el => { const p = el.closest('li,p,button,td,th,h1,h2,h3,h4,figcaption,summary,.tex-d,div'); return ((p && p.className && typeof p.className === 'string' ? p.tagName.toLowerCase() + '.' + p.className.split(' ')[0] : p ? p.tagName.toLowerCase() : '')); };
  function tintas(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), out = [], rg = document.createRange(); let n;
    while ((n = w.nextNode())) {
      const t = n.data; if (!t.trim() || t.trim() === '\u200b') continue;
      const el = n.parentElement;
      if (el.closest('.katex-mathml,.vh,script,style,option,svg,.skip,[hidden],.gbub') || !vis(el)) continue;
      const cs = getComputedStyle(el); if (parseFloat(cs.opacity) === 0 || cs.color === 'rgba(0, 0, 0, 0)') continue;   // invisible (p. ej. \\phantom)
      const u = unidad(el);
      rg.selectNodeContents(n);
      const rs = [...rg.getClientRects()].filter(r => r.width > 0.5 && r.height > 0);
      if (!rs.length) continue;
      const poner = (t, r, i) => { const m = metr(t, cs), esc = r.height / (m.fa + m.fd) || 1, base = r.top + m.fa * esc; out.push({ x0: r.left, x1: r.right, y0: base - m.a * esc, y1: base + m.d * esc, u: u || 't' + id(n) + ':' + i, el, t: t.trim().slice(0, 28) }); };
      if (rs.length === 1) { poner(t, rs[0], 0); continue; }
      // Varios renglones: se mide palabra por palabra (cada una cae en un renglón).
      for (const m of t.matchAll(/\S+/g)) { rg.setStart(n, m.index); rg.setEnd(n, m.index + m[0].length); const r = [...rg.getClientRects()].filter(r => r.width > 0.5)[0]; if (r) poner(m[0], r, Math.round(r.top)); }
    }
    // Marcos de \boxed: la tinta también es el recuadro.
    root.querySelectorAll('.katex .boxed').forEach(b => { if (!vis(b)) return; const r = b.getBoundingClientRect(); out.push({ x0: r.left, x1: r.right, y0: r.top, y1: r.bottom, u: unidad(b), el: b, t: '[recuadro]' }); });
    return out;
  }
  // Zona visible: recorta por los ancestros con desplazamiento.
  function visible(o) {
    let e = o.el.parentElement;
    while (e && e !== document.body) {
      const cs = getComputedStyle(e);
      if (cs.overflowY !== 'visible' || cs.overflowX !== 'visible') { const r = e.getBoundingClientRect(); if (o.x1 <= r.left || o.x0 >= r.right || o.y1 <= r.top || o.y0 >= r.bottom) return false; }
      e = e.parentElement;
    }
    return true;
  }
  const fijo = el => { for (let e = el; e && e !== document.body; e = e.parentElement) { const p = getComputedStyle(e).position; if (p === 'fixed' || p === 'sticky') return e; } return null; };
  window.__medir = (root, figuras) => {
    const av = [], T = tintas(root).sort((a, b) => a.y0 - b.y0);
    for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) {
      const a = T[i], b = T[j];
      if (b.y0 - a.y1 > MINF && b.y0 - a.y0 > 200) break;
      if (a.u === b.u || a.el.closest('button.opt .l') === b.el) continue;
      const ox = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0); if (ox < 0.8) continue;
      const g = b.y0 - a.y1; if (g >= (a.u[0] !== 't' && b.u[0] !== 't' ? MINF : MIN)) continue;
      const oy = Math.min(a.y1, b.y1) - b.y0;
      if (g < 0 && oy < 0.3) continue;
      // Un subrayado de texto o un subíndice HTML del mismo renglón no es otro renglón.
      if (g < 0 && ox < 1.5) continue;
      if (a.el.closest('sup,sub,.fr,.rad') && b.el.closest('sup,sub,.fr,.rad') && a.el.parentElement.closest('p,li,span,div') === b.el.parentElement.closest('p,li,span,div')) { const fa = a.el.closest('.fr'), fb = b.el.closest('.fr'); if (fa && (fa === fb || fa.contains(fb) || fb && fb.contains(fa))) continue; }
      if (fijo(a.el) !== fijo(b.el) || !visible(a) || !visible(b)) continue;
      av.push({ k: g < 0 ? 'choque' : 'pegado', g: Math.round(g * 10) / 10, a: a.t, b: b.t, en: corto(a.el) + ' / ' + corto(b.el) });
    }
    // Texto cortado por una caja que no deja desplazarse en esa dirección.
    T.forEach(o => {
      for (let e = o.el; e && e !== root.parentElement; e = e.parentElement) {
        const cs = getComputedStyle(e); if (cs.display === 'inline') continue;
        const r = e.getBoundingClientRect();
        if (/hidden|clip/.test(cs.overflowY) && !/katex|vlist/.test(e.className) && (o.y0 < r.top - .6 || o.y1 > r.bottom + .6) && r.height > 2) { av.push({ k: 'cortado', g: Math.round(Math.max(r.top - o.y0, o.y1 - r.bottom) * 10) / 10, a: o.t, b: '', en: corto(o.el) + ' en .' + String(e.className).split(' ')[0] }); break; }
        if (/hidden|clip/.test(cs.overflowX) && (o.x1 > r.right + 1 || o.x0 < r.left - 1)) { av.push({ k: 'cortado', g: Math.round(Math.max(o.x1 - r.right, r.left - o.x0)), a: o.t, b: '→', en: corto(o.el) + ' en .' + String(e.className).split(' ')[0] }); break; }
        if (/auto|scroll/.test(cs.overflowX)) break;
      }
    });
    root.querySelectorAll('.katex').forEach(k => {
      const n = k.nextSibling; if (!n || n.nodeType !== 3 || !/^[.,;:!?)\]»”]/.test(n.data) || !vis(k)) return;
      const bs = k.querySelectorAll('.base'), rg = document.createRange(); rg.setStart(n, 0); rg.setEnd(n, 1);
      const r = rg.getBoundingClientRect(), b = bs.length && bs[bs.length - 1].getBoundingClientRect();
      if (b && r.width && r.left < b.left) av.push({ k: 'suelto', g: 0, a: n.data.slice(0, 12), b: '', en: corto(k) });
    });
    root.querySelectorAll('p,li,.feedback,.notice,.sol-row,.board,td,.opt,.q').forEach(e => { if (/auto|scroll/.test(getComputedStyle(e).overflowX) && vis(e) && e.scrollWidth > e.clientWidth + 3) av.push({ k: 'desliza', g: e.scrollWidth - e.clientWidth, a: (e.textContent || '').slice(0, 30), b: '', en: corto(e) }); });
    const de = document.documentElement;
    if (de.scrollWidth > innerWidth + 1) { const x = [...root.querySelectorAll('*')].filter(e => vis(e) && e.getBoundingClientRect().right > innerWidth + 1 && !e.closest('.katex-mathml,.vh') && !(() => { for (let q = e.parentElement; q && q !== root; q = q.parentElement) if (/auto|scroll|hidden/.test(getComputedStyle(q).overflowX)) return true; return false; })()); av.push({ k: 'ancho', g: de.scrollWidth - innerWidth, a: x[0] ? corto(x[0]) : '', b: '', en: x[0] ? (x[0].textContent || '').slice(0, 40) : '' }); }
    if (figuras) root.querySelectorAll('svg').forEach(s => { if (!s.classList.contains('i') && vis(s)) av.push(...figura(s)); });
    return av;
  };
  function figura(svg) {
    const av = [], R = svg.getBoundingClientRect(), tx = [];
    svg.querySelectorAll('text').forEach(t => {
      if (!t.textContent.trim() || !vis(t)) return;
      const cs = getComputedStyle(t), m = metr(t.textContent, cs), bb = t.getBBox(), M = t.getScreenCTM(); if (!bb.width) return;
      // Caja de tinta en las coordenadas del texto (la primera línea base está a y).
      const y = t.y.baseVal.numberOfItems ? t.y.baseVal.getItem(0).value : bb.y + m.fa, sub = t.querySelector('tspan[dy]');
      const y0 = y - m.a, y1 = Math.max(y + m.d, sub ? y + 5 : -1e9);
      const P = [[bb.x, y0], [bb.x + bb.width, y0], [bb.x + bb.width, y1], [bb.x, y1]].map(p => [M.a * p[0] + M.c * p[1] + M.e, M.b * p[0] + M.d * p[1] + M.f]);
      const xs = P.map(p => p[0]), ys = P.map(p => p[1]), rot = Math.abs(M.b) > 0.02;
      tx.push({ x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys), rot, t: t.textContent.trim().slice(0, 24), el: t, inv: M.inverse(), bx: [bb.x, y0, bb.x + bb.width, y1] });
    });
    const clase = svg.querySelector('g[class]') ? svg.querySelector('g[class]').getAttribute('class') : '';
    const en = 'svg ' + (svg.getAttribute('aria-label') || clase || '').slice(0, 60);
    tx.forEach((a, i) => {
      if (a.x0 < R.left - 1 || a.x1 > R.right + 1 || a.y0 < R.top - 1 || a.y1 > R.bottom + 1) av.push({ k: 'fig-fuera', g: Math.round(Math.max(R.left - a.x0, a.x1 - R.right, R.top - a.y0, a.y1 - R.bottom)), a: a.t, b: '', en });
      for (let j = i + 1; j < tx.length; j++) { const b = tx[j], ox = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), oy = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0); if (ox > 1.5 && oy > .8 && !a.rot && !b.rot) av.push({ k: 'fig-texto', g: -Math.round(Math.min(ox, oy) * 10) / 10, a: a.t, b: b.t, en }); }
    });
    // Etiquetas atravesadas por una línea: se recorre cada trazo y se mira si entra en la tinta (sin 1 px de borde).
    svg.querySelectorAll('line,polyline,path,polygon,circle,ellipse,rect').forEach(g => {
      const cs = getComputedStyle(g); if (cs.stroke === 'none' || parseFloat(cs.strokeWidth) === 0 || g.closest('defs,marker') || parseFloat(cs.strokeOpacity) < .1 || cs.stroke === 'rgba(0, 0, 0, 0)') return;
      if (/grid|fgrid|qt-b|hit/.test(g.getAttribute('class') || '')) return;
      let L; try { L = g.getTotalLength(); } catch (e) { return; } if (!L) return;
      const M = g.getScreenCTM(), n = Math.min(400, Math.ceil(L / 1.5)), hit = new Map();
      for (let i = 0; i <= n; i++) {
        const p = g.getPointAtLength(L * i / n), X = M.a * p.x + M.c * p.y + M.e, Y = M.b * p.x + M.d * p.y + M.f;
        tx.forEach(a => { if (X < a.x0 || X > a.x1 || Y < a.y0 || Y > a.y1) return; const q = a.inv, u = q.a * X + q.c * Y + q.e, v = q.b * X + q.d * Y + q.f, B = a.bx; if (u > B[0] + 1.2 && u < B[2] - 1.2 && v > B[1] + 1.2 && v < B[3] - 1.2) hit.set(a, (hit.get(a) || 0) + 1); });
      }
      // Lo que se dibuja encima y rellena (fondo blanco detrás del texto) tapa la línea: no cuenta.
      hit.forEach((c, a) => {
        if (c < 3) return;
        const cx = (a.x0 + a.x1) / 2, cy = (a.y0 + a.y1) / 2;
        const tapa = [...svg.querySelectorAll('rect,circle,ellipse,polygon,path')].some(f => { if (f === g || !(g.compareDocumentPosition(f) & 4) || !(f.compareDocumentPosition(a.el) & 4)) return false; const fs = getComputedStyle(f); if (fs.fill === 'none' || /rgba\(.*, 0(\.\d+)?\)/.test(fs.fill) || +fs.fillOpacity < 1 || +fs.opacity < 1) return false; const r = f.getBoundingClientRect(); return cx > r.left && cx < r.right && cy > r.top && cy < r.bottom; });
        // Borde claro alrededor de la letra (paint-order: stroke): la línea se interrumpe y se lee bien. Sobre un punto no vale: lo taparía.
        const cs2 = getComputedStyle(a.el), punto = g.tagName === 'circle' && g.r.baseVal.value < 7;
        const halo = !punto && cs2.paintOrder.startsWith('stroke') && cs2.stroke !== 'none' && (g.compareDocumentPosition(a.el) & 4);
        if (/lv-x/.test(a.el.getAttribute('class'))) return;   // la x sobre la línea de un Venn es a propósito
        if (!tapa && !halo) av.push({ k: 'fig-linea', g: c, a: a.t, b: g.tagName + '.' + (g.getAttribute('class') || ''), en });
      });
    });
    return av;
  }
  // Una pregunta dibujada igual que en la app: enunciado, opciones ya corregidas y explicación (con todo abierto).
  window.__pregunta = (qid, seed) => {
    const A = window.__A, q = A.inst(qid, seed); if (!q) return null;
    const mal = q.o && q.o.length > 1 ? (q.c + 1) % q.o.length : null;
    const op = (q.o || []).map((o, i) => `<button class="opt ${i === q.c ? 'ok' : i === mal ? 'bad' : ''}" disabled><span class="l">${A.LETTERS[i]}</span><span>${A.mq(q, o)}</span>${i === q.c ? `<span class="res">${A.icon('check')}Correcta</span>` : i === mal ? `<span class="res">${A.icon('x')}Tu respuesta</span>` : ''}</button>`).join('');
    const why = q.why ? `<div class="why" style="margin-top:16px"><p><b>${A.mq(q, q.why.q)}</b></p><div class="opts">${q.why.o.map((o, i) => `<button class="opt" disabled><span class="l">${'abcde'[i]}</span><span>${A.mq(q, o)}</span></button>`).join('')}</div></div>` : '';
    const pis = (q.hints || q.pistas || []); const ph = Array.isArray(pis) ? pis.map(p => typeof p === 'string' ? `<div class="notice info">${A.mq(q, p)}</div>` : '').join('') : '';
    A.setView(`<div class="card">${A.qhead(q)}<div class="opts">${op}</div>${why}<div class="hints">${ph}</div><div class="feedback bad"><b>No es correcta.</b> ${A.msol(q, mal, (q.o || []).map((_, i) => i))}</div></div>`);
    document.querySelectorAll('#app details').forEach(d => d.open = true);
    return true;
  };
}

function progreso() {
  const now = Date.now(), test = { pass: true, ts: now - 20 * DAY, pct: 90 }, iso = new Date(now + 40 * DAY).toISOString().slice(0, 10);
  const ids = ['mt01', 'mt02', 'mt31', 'mt32', 'mt33'];
  return {
    version: 1, created: now - 60 * DAY, profile: { name: 'Prueba', theme: process.env.TEMA || 'light', course: 'mat', examDate: iso }, lessons: {}, active: null, placement: {}, diag: null, passed: {}, tests: {},
    attempts: ids.map((t, i) => ({ qid: t + '-1', topic: t, subj: 'mat', ok: i % 2 === 0, ts: now - (9 - i) * DAY, mode: 'practice', help: false, ms: 1000 })),
    errors: Object.fromEntries(ids.map(t => [t + '-1', { qid: t + '-1', topic: t, subj: 'mat', cat: '', box: 1, count: 1, created: now - 8 * DAY, last: now - 8 * DAY, due: now - DAY, status: 'pendiente', reviews: 0, seed: 5 }])),
    exams: ['mat', 'fis', 'qui', 'len'].map(s => ({ id: 'd' + s, name: 'Diagnóstico', kind: 'diag', summary: '60 %', subj: s, fis: true, finished: now - 50 * DAY, started: now - 50 * DAY, sections: [] })),
    fis: {}, settings: {},
    matc: { steps: { mt31: { test }, mt32: { test }, mt33: { test } }, rev: { mt31: { box: 4, due: now + 9 * DAY }, mt32: { box: 1, due: now - DAY }, mt33: { box: 0, due: now } } }
  };
}

(async () => {
  const browser = await chromium.launch(), todo = [], errores = [];
  // Cada ancho y cada materia va en su propia página, de a pocas a la vez.
  const tareas = ANCHOS.flatMap(w => SOLO.map(m => [w, [m]])), N = Math.max(1, Math.min(4, os.cpus().length));
  const revisar = async ([w, solo]) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: w < 820 ? 780 : 768 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    page.on('pageerror', e => errores.push(String(e))); page.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
    await page.addInitScript(() => { (window.RUMBO_PLUGINS = window.RUMBO_PLUGINS || []).push(A => { window.__A = A; }); });
    await page.goto(URL); await page.evaluate(s => localStorage.setItem('rumbo.v1', JSON.stringify(s)), progreso()); await page.reload(); await page.waitForSelector('main h1');
    await page.evaluate(instalar); await page.evaluate(() => document.fonts.ready);
    await page.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' });
    const temas = await page.evaluate(() => window.__A.SUBJECTS.flatMap(s => Object.values(window.__A.TOPIC).filter(t => t.subj === s.id).map(t => [s.id, t.id])));
    const nota = (donde, av) => av.forEach(a => todo.push(Object.assign({ w, donde }, a)));
    const rutas = [];
    if (solo.includes('pantallas')) rutas.push('hoy', 'materias', 'repasos', 'simulacros', 'errores', 'progreso', 'formulario', 'universidades', 'ajustes', 'materia/mat', 'materia/fis', 'materia/qui', 'materia/len', 'tarjetas/qui', 'tarjetas/len', 'practica/mt03/n1', 'practica/mt03/guiada', 'escalera/mt02', 'frepaso/mat', 'mezcla/mat', 'exo/mat/n0', 'resultado/dmat', 'errores/mat');
    temas.forEach(([s, t]) => { if (solo.includes(s)) rutas.push('tema/' + t); });
    const van = rutas.filter(r => r.includes(FIL));
    for (const r of van) {
      const av = await page.evaluate(async ([r, f]) => {
        location.hash = '#/' + r; await new Promise(ok => setTimeout(ok, 30));
        document.querySelectorAll('#app details').forEach(d => d.open = true); await document.fonts.ready;
        return window.__medir(document.querySelector('.layout').parentElement, f);
      }, [r, FIG]);
      nota('#/' + r, av);
    }
    const qs = await page.evaluate(ss => Object.values(window.__A.Q).filter(q => ss.includes(q.subj)).map(q => q.id), solo);
    let hechas = 0;
    for (let i = 0; i < qs.length; i += 25) {
      const lote = qs.slice(i, i + 25).filter(q => q.includes(FIL)); hechas += lote.length;
      const r = await page.evaluate(async ([l, n, f]) => {
        const out = [];
        for (const q of l) for (let s = 1; s <= n; s++) { try { if (window.__pregunta(q, s * 7919)) { await document.fonts.ready; window.__medir(document.querySelector('#app'), f).forEach(a => out.push(Object.assign({ donde: q + ':' + s * 7919 }, a))); } } catch (e) { out.push({ donde: q, k: 'error', g: 0, a: String(e).slice(0, 80), b: '', en: '' }); } }
        return out;
      }, [lote, SEM, FIG]);
      r.forEach(a => todo.push(Object.assign({ w }, a)));
    }
    console.log(`${w} px · ${solo}: ${van.length} pantallas y ${hechas} preguntas × ${SEM} revisadas`);
    await ctx.close();
  };
  await Promise.all(Array.from({ length: N }, async () => { while (tareas.length) await revisar(tareas.shift()); }));
  await browser.close();
  if (OUT) fs.writeFileSync(OUT, JSON.stringify(todo));
  const por = {}; todo.forEach(a => { const k = a.w + ' ' + a.k; (por[k] = por[k] || new Set()).add(a.donde); });
  Object.keys(por).sort().forEach(k => console.log(`  ${k}: ${todo.filter(a => a.w + ' ' + a.k === k).length} avisos en ${por[k].size} sitios`));
  todo.slice(0, MAX).forEach(a => console.log(`  ✗ ${a.w} ${a.donde} · ${a.k} ${a.g} · «${a.a}»${a.b ? ` y «${a.b}»` : ''} · ${a.en}`));
  if (errores.length) console.log('Errores de consola (avisos que hay que arreglar):', [...new Set(errores)].slice(0, 5));
  if (!todo.length && !errores.length) console.log('Todo limpio: nada encimado, pegado ni cortado.');
  process.exit(todo.length || errores.length ? 1 : 0);
})();
