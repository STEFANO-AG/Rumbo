/* Rumbo · Química · figuras de moléculas (T07): Lewis, geometría con cuñas, dipolos, fuerzas intermoleculares,
 * intercambio de cargas ("cruce") y redox.
 *
 * Registra en RFIS.K (contrato de fis-motor.js: spec => ({ svg, w, h, alt })):
 *   lewis      { id, cf: true, resonancia: false, puntos: false }
 *              { ionico: 'NaCl' | { cat: 'Mg' | 'Mg^2+', an: 'Cl' | 'Cl^-', n?: [nCat, nAn] }, flechas: true }
 *              id puede ser una molécula/ion de RQUI_CAT.moleculas o un átomo / ion monoatómico ('N', 'Cl^-').
 *   geometria  { id, angulos: true, nombres: true, dipolos: false, vista3d: false }
 *              vista3d: true = modelo 3D que se gira arrastrando (SOLO en práctica; simulacros siempre 2D).
 *   dipolo     { id }                         (moléculas neutras; lanza con iones)
 *   fim        { id, n: 3, otro?: id }        (si id es un ion: ion rodeado de n moléculas de otro, por defecto H2O)
 *   cruce      { cat: 'Fe^3+', an: 'O^2-' }
 *   redox      { rx }                         (solo reacciones con datos redox en el catálogo)
 *
 * Requiere fis-motor.js (RFIS), los catálogos (RQUI_CAT), qui-motor.js (RQUI) y qui-estructura.js (RQUI.est).
 * Colores por clases CSS (qui-mol.css + paleta --at-*, --q-* de qui.css): modo oscuro sin colores fijos.
 * Todo es determinista (la misma spec da la misma figura) y funciona en node (sin DOM). El tamaño se calcula
 * con una tabla de anchos de letra: la figura se recorta a su contenido y escala con el viewBox en el celular.
 * Expone window.RQUI_MOL = { uni, render3d, lewisPos, formula } (para pruebas y para la vista 3D).
 */
(function () {
  'use strict';
  const W = typeof window !== 'undefined' ? window : globalThis;
  const L = W.RFIS;
  if (!L || !L.K) { console.error('Rumbo: qui-fig-moleculas.js necesita fis-motor.js antes en index.html.'); return; }
  const K = L.K;
  const CAT = () => W.RQUI_CAT || {};
  const RQ = () => { if (!W.RQUI) throw new Error('qui-fig-moleculas.js necesita qui-motor.js (RQUI)'); return W.RQUI; };
  const EST = () => { const q = RQ(); if (!q.est) throw new Error('qui-fig-moleculas.js necesita qui-estructura.js (RQUI.est)'); return q.est; };
  const D2R = Math.PI / 180;
  const f1 = x => Math.round(x * 10) / 10;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MENOS = '−';
  const own = (o, k) => Object.prototype.hasOwnProperty.call(o || {}, k);

  // ---------- Texto ----------
  const SUBS = '₀₁₂₃₄₅₆₇₈₉', SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  // Fórmula en Unicode (solo para alt / aria-label; en el dibujo se usan subíndices reales).
  function uni(id) {
    let s = String(id).replace(/\s+/g, ''), ch = '';
    const m = s.match(/\^\{?(\d*)([+-])(\d*)\}?$/);
    if (m) { const d = m[1] || m[3]; ch = (d ? [...d].map(c => SUPS[c]).join('') : '') + (m[2] === '-' ? '⁻' : '⁺'); s = s.slice(0, m.index); }
    return s.replace(/([A-Za-z)\]])(\d+)/g, (a, b, d) => b + [...d].map(c => SUBS[c]).join('')).replace(/\*/g, '·') + ch;
  }
  const cargaTxt = q => (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : MENOS);   // número ANTES del signo
  const signo = v => (v > 0 ? '+' : v < 0 ? MENOS : '') + Math.abs(v);
  const oxTxt = v => {
    if (Math.abs(v) < 1e-9) return '0';
    const a = Math.abs(v), sg = v > 0 ? '+' : MENOS;
    if (Number.isInteger(a)) return sg + a;
    for (let d = 2; d <= 12; d++) if (Math.abs(a * d - Math.round(a * d)) < 1e-9) return sg + Math.round(a * d) + '/' + d;
    return sg + String(Math.round(a * 100) / 100).replace('.', ',');
  };
  // Anchos aproximados (em) de una sans-serif: sirven para el recorte y para evitar solapamientos.
  const AN = { I: .3, J: .52, M: .86, W: .96, C: .73, D: .74, G: .77, H: .74, N: .74, O: .78, Q: .78, U: .73,
    i: .25, j: .25, l: .25, f: .32, t: .36, r: .38, m: .86, w: .76, ' ': .3, '(': .36, ')': .36, '[': .36, ']': .36,
    ',': .3, '.': .3, ':': .3, '·': .3, '+': .62, '−': .62, '-': .38, '=': .62, '→': 1, '↔': 1, '⇌': 1, '°': .42,
    'δ': .56, 'μ': .6, '⁻': .42, '⁺': .42, '×': .62, '≈': .62, '<': .62, '÷': .62, '•': .4, '/': .36 };
  function tw(s, px, k) {
    let w = 0;
    for (const c of String(s)) {
      w += AN[c] != null ? AN[c] : /[A-ZÁÉÍÓÚÑ]/.test(c) ? .7 : /[a-záéíóúñü]/.test(c) ? .56 : /\d/.test(c) ? .58 : SUBS.includes(c) || SUPS.includes(c) ? .42 : .6;
    }
    return w * px * (k || 1.05);
  }
  // Ancho de una fórmula dibujada con RQUI.svgF (subíndices y carga al 70 %).
  function fw(id, px) {
    let s = String(id).replace(/\s+/g, ''), w = 0;
    const m = s.match(/\^\{?(\d*[+-]|[+-]\d*)\}?$/);
    if (m) { w += tw(m[1].replace('-', MENOS), px * 0.7); s = s.slice(0, m.index); }
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (/\d/.test(c) && i && /[A-Za-z)\]]/.test(s[i - 1])) { let j = i; while (j + 1 < s.length && /\d/.test(s[j + 1])) j++; w += tw(s.slice(i, j + 1), px * 0.7) + px * 0.08; i = j; }
      else w += tw(c === '*' ? '·' : c, px);
    }
    return w;
  }
  const svgF = id => (RQ().svgF ? RQ().svgF(id) : esc(uni(id)));
  // Partes de texto mezcladas: 'texto' o { f: id } (fórmula con subíndices reales) → { raw, w }
  function mezcla(partes, px) {
    let raw = '', w = 0;
    partes.forEach(p => { if (p && typeof p === 'object') { raw += svgF(p.f); w += fw(p.f, px); } else { raw += esc(p); w += tw(p, px); } });
    return { raw, w };
  }

  // ---------- Lienzo con caja envolvente ----------
  function Dib() {
    const d = { s: '', bb: [Infinity, Infinity, -Infinity, -Infinity] };
    d.ext = (x0, y0, x1, y1) => {
      const b = d.bb;
      b[0] = Math.min(b[0], x0, x1); b[1] = Math.min(b[1], y0, y1); b[2] = Math.max(b[2], x0, x1); b[3] = Math.max(b[3], y0, y1);
    };
    d.put = (svg, x0, y0, x1, y1) => { d.s += svg; if (x0 != null) d.ext(x0, y0, x1, y1); return d; };
    d.ln = (x1, y1, x2, y2, cls, extra) => d.put(`<line class="${cls}" x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}"${extra || ''}/>`, x1, y1, x2, y2);
    d.dot = (x, y, r, cls) => d.put(`<circle class="${cls}" cx="${f1(x)}" cy="${f1(y)}" r="${r}"/>`, x - r, y - r, x + r, y + r);
    d.circ = (x, y, r, cls) => d.dot(x, y, r, cls);
    // Texto: y = línea base. o: { sz, cls, anchor, raw (svg ya escapado), w (ancho si raw) }
    d.tx = (x, y, s, o) => {
      o = o || {};
      const sz = o.sz || 12, an = o.anchor || 'middle', w = o.w != null ? o.w : tw(s, sz);
      const x0 = an === 'middle' ? x - w / 2 : an === 'end' ? x - w : x;
      return d.put(`<text class="qm-t ${o.cls || ''}" x="${f1(x)}" y="${f1(y)}" font-size="${sz}" text-anchor="${an}">${o.raw ? s : esc(s)}</text>`,
        x0, y - 0.8 * sz, x0 + w, y + 0.25 * sz);
    };
    d.poly = (pts, cls) => {
      d.put(`<polygon class="${cls}" points="${pts.map(p => f1(p[0]) + ',' + f1(p[1])).join(' ')}"/>`);
      pts.forEach(p => d.ext(p[0], p[1], p[0], p[1]));
      return d;
    };
    d.path = (dstr, pts, cls) => { d.put(`<path class="${cls}" d="${dstr}"/>`); pts.forEach(p => d.ext(p[0], p[1], p[0], p[1])); return d; };
    d.sub = (o, dx, dy, cls, attrs) => {
      d.s += `<g${cls ? ` class="${cls}"` : ''} transform="translate(${f1(dx)},${f1(dy)})"${attrs || ''}>${o.s}</g>`;
      if (isFinite(o.bb[0])) d.ext(o.bb[0] + dx, o.bb[1] + dy, o.bb[2] + dx, o.bb[3] + dy);
      return d;
    };
    return d;
  }
  // Cabeza de flecha en (x, y) apuntando con ángulo de pantalla a (radianes).
  function cabeza(d, x, y, a, cls, hl) {
    hl = hl || 7; const hw = hl * 0.5, bx = x - hl * Math.cos(a), by = y - hl * Math.sin(a);
    return d.poly([[x, y], [bx + hw * Math.sin(a), by - hw * Math.cos(a)], [bx - hw * Math.sin(a), by + hw * Math.cos(a)]], cls);
  }
  function flecha(d, x1, y1, x2, y2, cls, hcls, hl) {
    hl = hl || 7; const a = Math.atan2(y2 - y1, x2 - x1);
    d.ln(x1, y1, x2 - hl * 0.8 * Math.cos(a), y2 - hl * 0.8 * Math.sin(a), cls);
    return cabeza(d, x2, y2, a, hcls, hl);
  }
  function fin(d, alt, pad, minW) {
    pad = pad == null ? 8 : pad;
    const b = d.bb, cw = b[2] - b[0], w = Math.ceil(Math.max(cw + 2 * pad, minW == null ? 300 : minW)), h = Math.ceil(b[3] - b[1] + 2 * pad);
    const tx = (w - cw) / 2 - b[0], ty = pad - b[1];
    return { svg: `<g class="qm" transform="translate(${f1(tx)},${f1(ty)})">${d.s}</g>`, w, h, alt };
  }
  // Texto en varias líneas (corte por palabras) para leyendas al pie.
  function envolver(txt, px, maxW) {
    const out = []; let cur = '';
    String(txt).split(' ').forEach(p => { const t2 = cur ? cur + ' ' + p : p; if (cur && tw(t2, px) > maxW) { out.push(cur); cur = p; } else cur = t2; });
    if (cur) out.push(cur);
    return out;
  }

  // ---------- Datos ----------
  const molRec = id => { const m = CAT().moleculas || {}; return own(m, id) ? m[id] : null; };
  const elem = el => (CAT().elementos || {})[el] || {};
  const enDe = el => elem(el).en;
  const atomClass = el => (W.RQUI_FIG && W.RQUI_FIG.atomClass ? W.RQUI_FIG.atomClass(el) : 'at-' + el);
  const vecinos = (n, enl) => { const v = Array.from({ length: n }, () => []); enl.forEach(([i, j]) => { v[i].push(j); v[j].push(i); }); return v; };
  const texAng = t => String(t).replace(/\\approx\s*/g, '≈').replace(/\{,\}/g, ',').replace(/\^\{\\circ\}/g, '°').replace(/\\text\{\s*y\s*\}/g, ' y ').replace(/\s+/g, ' ').replace(/< /g, '<').trim();
  const nombreAt = el => elem(el).nombre || el;
  const dist = (a, b) => { const d = Math.abs((((a - b) % 360) + 360) % 360); return Math.min(d, 360 - d); };
  const angTo = (a, b) => ((Math.atan2(-(b[1] - a[1]), b[0] - a[0]) / D2R) + 360) % 360;   // ángulo matemático en pantalla
  const P = (x, y, ang, r) => [x + r * Math.cos(ang * D2R), y - r * Math.sin(ang * D2R)];

  // Reparte k dominios (pares libres) en los huecos que dejan los ángulos ocupados.
  function huecos(occ, k) {
    if (!k) return [];
    const o = [...new Set(occ.map(a => Math.round((((a % 360) + 360) % 360) * 1000) / 1000))].sort((a, b) => a - b);
    if (!o.length) return [90, 0, 270, 180, 45, 135, 225, 315].slice(0, k);
    const G = o.map((a, i) => ({ a, g: (i + 1 < o.length ? o[i + 1] : o[0] + 360) - a, n: 0 }));
    const pos = g => Array.from({ length: g.n }, (_, i) => g.a + g.g * (i + 1) / (g.n + 1));
    for (let q = 0; q < k; q++) {
      let best = null, key = null;
      G.forEach(g => {
        const sc = g.g / (g.n + 2);
        const otros = [].concat(...G.filter(x => x !== g).map(pos));
        const cand = Array.from({ length: g.n + 1 }, (_, i) => g.a + g.g * (i + 1) / (g.n + 2));
        const md = otros.length ? Math.min(...cand.map(c => Math.min(...otros.map(x => dist(c, x))))) : 360;
        const mid = g.a + g.g / 2, pref = -Math.min(dist(mid, 90), dist(mid, 270) + 1);
        const k2 = [Math.round(sc * 1000), Math.round(md * 1000), pref];
        if (!key || k2[0] > key[0] || (k2[0] === key[0] && (k2[1] > key[1] || (k2[1] === key[1] && k2[2] > key[2])))) { key = k2; best = g; }
      });
      best.n++;
    }
    return [].concat(...G.map(pos)).map(a => ((a % 360) + 360) % 360);
  }

  // =====================================================================================================
  // LEWIS
  // =====================================================================================================
  const BL = 46, FS = 17;
  const semi = el => [tw(el, FS) / 2 + 2, 8.5];
  function radio(el, ang, extra) {
    const s = semi(el), A = s[0] + extra, B = s[1] + extra, c = Math.cos(ang * D2R), sn = Math.sin(ang * D2R);
    return A * B / Math.sqrt((B * c) * (B * c) + (A * sn) * (A * sn));
  }
  // Posiciones del dibujo de Lewis (pantalla, y hacia abajo).
  function lewisPos(id, rec) {
    const at = rec.atomos, N = at.length;
    if (rec.xy) return rec.xy.map(p => [p[0] * BL, p[1] * BL]);
    if (N === 1) return [[0, 0]];
    if (N === 2) {
      const ia = String(id).indexOf(at[0].el), ib = String(id).indexOf(at[1].el, at[0].el === at[1].el ? ia + 1 : 0);
      return ib >= 0 && ib < ia ? [[BL, 0], [0, 0]] : [[0, 0], [BL, 0]];
    }
    const v = vecinos(N, rec.enlaces), c = v.reduce((b, x, i) => (x.length > v[b].length ? i : b), 0);
    const X = v[c].length, E = at[c].libres + (at[c].impar || 0);
    const dirs = X === 2 ? [180, 0] : X === 3 ? (E ? [180, 0, 270] : [90, 210, 330]) : X === 4 ? [180, 0, 90, 270]
      : X === 5 ? [90, 162, 234, 306, 18] : [90, 150, 210, 270, 330, 30];
    const bl = X >= 5 ? BL * 1.12 : BL, pos = at.map(() => [0, 0]);
    v[c].forEach((j, k) => { pos[j] = P(0, 0, dirs[k], bl); });
    return pos;
  }
  // Dibuja una forma de Lewis. Devuelve { d, e } (e = electrones dibujados).
  function lewisForma(id, rec, forma, o) {
    const N = rec.atomos.length, pos = lewisPos(id, rec), d = Dib();
    const at = rec.atomos.map((a, i) => ({ el: a.el, x: pos[i][0], y: pos[i][1], lib: forma.libres[i], imp: a.impar || 0, cf: forma.cf ? forma.cf[i] : 0 }));
    const occ = at.map(() => []);
    forma.enlaces.forEach(([i, j]) => { occ[i].push(angTo(pos[i], pos[j])); occ[j].push(angTo(pos[j], pos[i])); });
    let e = 0;
    // Enlaces: líneas (o pares de puntos si o.puntos)
    forma.enlaces.forEach(([i, j, ord]) => {
      const A = at[i], B = at[j], a = angTo(pos[i], pos[j]);
      const ra = radio(A.el, a, 1.5), rb = radio(B.el, a + 180, 1.5);
      const p1 = P(A.x, A.y, a, ra), p2 = P(B.x, B.y, a + 180, rb);
      const nx = Math.sin(a * D2R), ny = Math.cos(a * D2R);   // normal en pantalla
      if (o.puntos) {
        const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2, ux = Math.cos(a * D2R), uy = -Math.sin(a * D2R);
        for (let k = 0; k < ord; k++) {
          const s = (k - (ord - 1) / 2) * 6.5, cx = mx + ux * s, cy = my + uy * s;
          d.dot(cx + nx * 3.2, cy + ny * 3.2, 1.9, 'qm-e qm-eb'); d.dot(cx - nx * 3.2, cy - ny * 3.2, 1.9, 'qm-e qm-eb'); e += 2;
        }
      } else {
        const off = ord === 1 ? [0] : ord === 2 ? [-2.7, 2.7] : [-4.2, 0, 4.2];
        off.forEach(s => { d.ln(p1[0] + nx * s, p1[1] + ny * s, p2[0] + nx * s, p2[1] + ny * s, 'qm-b'); e += 2; });
      }
    });
    // Símbolos, pares libres, electrón impar y cargas formales
    at.forEach((A, i) => {
      d.tx(A.x, A.y + 6, A.el, { sz: FS, cls: 'qm-s' });
      const dom = huecos(occ[i], A.lib + A.imp);
      dom.forEach((g, k) => {
        const r = radio(A.el, g, 6), c = P(A.x, A.y, g, r), nx = Math.sin(g * D2R) * 3.3, ny = Math.cos(g * D2R) * 3.3;
        if (k < A.lib) { d.dot(c[0] + nx, c[1] + ny, 1.9, 'qm-e'); d.dot(c[0] - nx, c[1] - ny, 1.9, 'qm-e'); e += 2; }
        else { d.dot(c[0], c[1], 2.1, 'qm-e qm-imp'); e += 1; }
      });
      if (o.cf !== false && A.cf) {
        const ocu = occ[i].concat(dom), cand = [45, 135, 315, 225, 90, 0, 270, 180];
        let g = cand[0], best = -1;
        cand.forEach(c => { const m = ocu.length ? Math.min(...ocu.map(x => dist(c, x))) : 360; if (m > best + 1e-6) { best = m; g = c; } });
        const p = P(A.x, A.y, g, radio(A.el, g, 9) + 3);
        d.tx(p[0], p[1] + 4, signo(A.cf), { sz: 10.5, cls: 'qm-cf ' + (A.cf > 0 ? 'qm-pos' : 'qm-neg') });
      }
    });
    if (rec.carga) corchetes(d, rec.carga);
    return { d, e };
  }
  function corchetes(d, q) {
    const b = d.bb, x0 = b[0] - 5, x1 = b[2] + 5, y0 = b[1] - 4, y1 = b[3] + 4;
    d.path(`M${f1(x0 + 5)},${f1(y0)} H${f1(x0)} V${f1(y1)} H${f1(x0 + 5)}`, [[x0, y0], [x0, y1]], 'qm-br');
    d.path(`M${f1(x1 - 5)},${f1(y0)} H${f1(x1)} V${f1(y1)} H${f1(x1 - 5)}`, [[x1, y0], [x1, y1]], 'qm-br');
    d.tx(x1 + 2, y0 + 9, cargaTxt(q), { sz: 13, anchor: 'start', cls: 'qm-q' });
  }
  // Átomo o ion monoatómico (no está en RQUI_CAT.moleculas): símbolo de Lewis.
  function lewisAtomo(id) {
    const p = RQ().parse(id), els = Object.keys(p.comp);
    if (els.length !== 1 || p.comp[els[0]] !== 1) throw new Error('Lewis: especie fuera del catálogo de moléculas: ' + id);
    const el = els[0], v = EST().valencia(el);
    if (v == null) throw new Error('Lewis: ' + el + ' no tiene electrones de valencia definidos (metal de transición)');
    const n = v - (p.carga || 0);
    if (n < 0 || n > 8) throw new Error('Lewis: carga imposible en ' + id);
    const d = Dib(); d.tx(0, 6, el, { sz: FS, cls: 'qm-s' });
    const lados = [90, 0, 270, 180], cnt = [0, 0, 0, 0];
    for (let k = 0; k < n; k++) cnt[k % 4]++;
    if (el === 'He' && n === 2) { cnt[0] = 2; cnt[1] = 0; }
    lados.forEach((g, k) => {
      const r = radio(el, g, 6), c = P(0, 0, g, r), nx = Math.sin(g * D2R) * 3.3, ny = Math.cos(g * D2R) * 3.3;
      if (cnt[k] === 2) { d.dot(c[0] + nx, c[1] + ny, 1.9, 'qm-e'); d.dot(c[0] - nx, c[1] - ny, 1.9, 'qm-e'); }
      else if (cnt[k] === 1) d.dot(c[0], c[1], 1.9, 'qm-e');
    });
    if (p.carga && n > 0) corchetes(d, p.carga);
    else if (p.carga) d.tx(tw(el, FS, 0.92) / 2 + 1, -4, cargaTxt(p.carga), { sz: 12, anchor: 'start', cls: 'qm-q' });
    return { d, e: n, el, carga: p.carga || 0 };
  }

  K.lewis = s => {
    if (s.ionico) return lewisIonico(s);
    const id = s.id, rec = molRec(id);
    if (!rec) {
      const r = lewisAtomo(id), d = Dib();
      d.sub(r.d, 0, 0, 'qm-forma', ` data-e="${r.e}"`);
      return fin(d, 'Símbolo de Lewis de ' + uni(id) + ': ' + r.e + ' electrones de valencia alrededor del ' + r.el + (r.carga ? ', entre corchetes con su carga' : '') + '.');
    }
    EST().lewis(id);   // valida la estructura del catálogo (lanza si la cuenta de electrones no cuadra)
    const formas = s.resonancia && rec.formas && rec.formas.length > 1 ? rec.formas
      : [{ enlaces: rec.enlaces, libres: rec.atomos.map(a => a.libres), cf: rec.cf }];
    const dibs = formas.map(f => lewisForma(id, rec, f, s));
    // Composición: formas unidas por ↔ (en dos filas si no caben en el ancho de un celular)
    const d = Dib(), MAXW = 380, GAP = 40;
    let x = 0, y = 0, rowH = 0;
    dibs.forEach((r, k) => {
      const b = r.d.bb, w = b[2] - b[0];
      if (k && x + w > MAXW) { x = 0; y += rowH + 22; rowH = 0; }
      d.sub(r.d, x - b[0], y, 'qm-forma', ` data-e="${r.e}"`);
      x += w; rowH = Math.max(rowH, b[3] - b[1]);
      if (k < dibs.length - 1) {
        const yy = y + (b[1] + b[3]) / 2;
        d.ln(x + 9, yy, x + GAP - 9, yy, 'qm-res');
        cabeza(d, x + GAP - 7, yy, 0, 'qm-resh', 6); cabeza(d, x + 7, yy, Math.PI, 'qm-resh', 6);
        x += GAP;
      }
    });
    const E = dibs[0].e, enl = rec.enlaces.length, pl = rec.atomos.reduce((t, a) => t + a.libres, 0);
    let alt = 'Estructura de Lewis de ' + uni(id) + ': ' + E + ' electrones de valencia';
    if (rec.central) alt += ', ' + rec.central + ' central unido a ' + (rec.atomos.length - 1) + ' átomos';
    alt += '; ' + enl + ' enlaces (' + rec.enlaces.map(e2 => rec.atomos[e2[0]].el + (e2[2] === 1 ? '–' : e2[2] === 2 ? '=' : '≡') + rec.atomos[e2[1]].el).join(', ') + ') y ' + pl + ' pares libres';
    if (rec.atomos.some(a => a.impar)) alt += ', con un electrón desapareado';
    if (s.cf !== false && rec.cf.some(Boolean)) alt += '; cargas formales: ' + rec.atomos.map((a, i) => rec.cf[i] ? a.el + ' ' + signo(rec.cf[i]) : '').filter(Boolean).join(', ');
    if (rec.carga) alt += '; ion entre corchetes con carga ' + cargaTxt(rec.carga);
    if (formas.length > 1) alt += '. Se muestran ' + formas.length + ' estructuras resonantes unidas por flechas de doble punta';
    return fin(d, alt + '.');
  };

  // ---------- Transferencia de electrones en compuestos iónicos ----------
  function ionDe(x, signoQ) {
    if (/\^/.test(x)) return x;
    const io = CAT().iones || {};
    const c = Object.keys(io).filter(k => { try { const p = RQ().parse(k); return Object.keys(p.comp).length === 1 && p.comp[x] === 1 && Math.sign(p.carga) === signoQ; } catch (e) { return false; } });
    if (c.length !== 1) throw new Error('Lewis iónico: indica la carga de ' + x + (c.length ? ' (' + c.join(', ') + ')' : ''));
    return c[0];
  }
  function lewisIonico(s) {
    let io = s.ionico, cat, an, nC, nA;
    if (typeof io === 'string') {
      const c = (CAT().compuestos || {})[io];
      if (!c || !c.iones || c.iones.length !== 2) throw new Error('Lewis iónico: compuesto sin iones en el catálogo: ' + io);
      [cat, an] = c.iones;
    } else { cat = ionDe(io.cat, 1); an = ionDe(io.an, -1); }
    const pc = RQ().parse(cat), pa = RQ().parse(an), elC = Object.keys(pc.comp)[0], elA = Object.keys(pa.comp)[0];
    [pc, pa].forEach((p, k) => { const ks = Object.keys(p.comp); if (ks.length !== 1 || p.comp[ks[0]] !== 1) throw new Error('Lewis iónico: solo iones monoatómicos (' + (k ? an : cat) + ')'); });
    const qc = pc.carga, qa = pa.carga, vC = EST().valencia(elC), vA = EST().valencia(elA);
    if (!(qc > 0) || !(qa < 0)) throw new Error('Lewis iónico: el catión debe ser positivo y el anión negativo');
    if (vC !== qc || vA + (-qa) !== 8) throw new Error('Lewis iónico: ' + elC + '/' + elA + ' no forman el ion por ganar o perder sus electrones de valencia');
    const g = (a, b) => (b ? g(b, a % b) : a), gg = g(qc, -qa);
    nC = -qa / gg; nA = qc / gg;
    if (typeof io === 'object' && Array.isArray(io.n)) { if (io.n[0] * qc + io.n[1] * qa !== 0) throw new Error('Lewis iónico: n no da un compuesto neutro'); [nC, nA] = io.n; }
    if (nC + nA > 6) throw new Error('Lewis iónico: demasiados iones para dibujar');
    // Disposición
    const U = [];   // {t:'c'|'a', el, x, y}
    const SP = 64;
    if (nC === 1 && nA > 2) { U.push({ t: 'c', el: elC, x: 0, y: 0 }); [180, 0, 270, 90].slice(0, nA).forEach(a => { const p = P(0, 0, a, SP); U.push({ t: 'a', el: elA, x: p[0], y: p[1], ang: a }); }); }
    else if (nA === 1 && nC > 2) { U.push({ t: 'a', el: elA, x: 0, y: 0 }); [180, 0, 270, 90].slice(0, nC).forEach(a => { const p = P(0, 0, a, SP); U.push({ t: 'c', el: elC, x: p[0], y: p[1], ang: a }); }); }
    else {
      const prim = nA > nC ? 'a' : 'c', seg = prim === 'a' ? 'c' : 'a', tot = nC + nA;
      for (let k = 0; k < tot; k++) { const t = k % 2 ? seg : prim; U.push({ t, el: t === 'c' ? elC : elA, x: k * SP, y: 0 }); }
    }
    U.forEach(u => { u.need = u.t === 'a' ? -qa : 0; u.have = u.t === 'c' ? qc : 0; });
    // Transferencias (catión → aniones vecinos)
    const T = [];
    const centro = U.length > 3 && (nC === 1 && nA > 2 || nA === 1 && nC > 2);
    const vecinosDe = i => centro ? (i === 0 ? U.map((u, k) => k).slice(1) : [0]) : [i - 1, i + 1].filter(k => k >= 0 && k < U.length);
    U.forEach((u, i) => {
      if (u.t !== 'c') return;
      vecinosDe(i).forEach(j => { const a = U[j]; if (a.t !== 'a' || !u.have || !a.need) return; const k = Math.min(u.have, a.need); u.have -= k; a.need -= k; T.push({ c: i, a: j, k }); });
      if (u.have) throw new Error('Lewis iónico: no se pudo repartir los electrones');
    });
    if (U.some(u => u.need)) throw new Error('Lewis iónico: no se pudo repartir los electrones');
    const lado = (i, j) => { const a = angTo([U[i].x, U[i].y], [U[j].x, U[j].y]); return [0, 90, 180, 270].reduce((b, x) => (dist(a, x) < dist(a, b) ? x : b), 0); };
    // Puntos de cada átomo: lados → número de electrones; marcar qué electrones viajan
    const ORD = [90, 270, 180, 0];
    U.forEach((u, i) => {
      u.sides = {}; u.sal = []; u.lleg = [];
      if (u.t === 'c') {
        const pref = []; T.filter(t => t.c === i).forEach(t => { for (let m = 0; m < t.k; m++) pref.push({ side: lado(i, t.a), to: t.a }); });
        const used = new Set();
        pref.forEach(p => { let sd = p.side; if (used.has(sd)) sd = ORD.find(x => !used.has(x)); used.add(sd); u.sides[sd] = 1; u.sal.push({ side: sd, to: p.to }); });
      } else {
        const v = vA, singles = 8 - v, pares = (v - singles) / 2, inc = [];
        T.filter(t => t.a === i).forEach(t => { for (let m = 0; m < t.k; m++) inc.push({ side: lado(i, t.c), from: t.c }); });
        const used = new Set();
        inc.forEach(p => { let sd = p.side; if (used.has(sd)) sd = ORD.find(x => !used.has(x)); used.add(sd); u.sides[sd] = 1; u.lleg.push({ side: sd, from: p.from }); });
        for (let m = 0; m < pares; m++) { const sd = ORD.find(x => !used.has(x)); used.add(sd); u.sides[sd] = 2; }
      }
    });
    const d = Dib(), R = Dib();
    const dotPos = (u, side) => { const r = radio(u.el, side, 6); return P(u.x, u.y, side, r); };
    let eR = 0;
    U.forEach(u => {
      R.tx(u.x, u.y + 6, u.el, { sz: FS, cls: 'qm-s' });
      Object.keys(u.sides).forEach(k => {
        const sd = +k, n = u.sides[k], c = dotPos(u, sd), nx = Math.sin(sd * D2R) * 3.3, ny = Math.cos(sd * D2R) * 3.3;
        if (n === 2) { R.dot(c[0] + nx, c[1] + ny, 1.9, 'qm-e'); R.dot(c[0] - nx, c[1] - ny, 1.9, 'qm-e'); }
        else R.dot(c[0], c[1], 1.9, 'qm-e' + (u.t === 'c' ? ' qm-et' : ''));
        eR += n;
      });
    });
    // Flechas curvas: una por electrón transferido
    if (s.flechas !== false) {
      const cuenta = {};
      U.forEach((u, i) => {
        if (u.t !== 'c') return;
        u.sal.forEach(sx => {
          const a = U[sx.to], ll = a.lleg.find(l => l.from === i && !l.ok); ll.ok = true;
          const p1 = dotPos(u, sx.side), p2 = dotPos(a, ll.side);
          const key = Math.min(i, sx.to) + '-' + Math.max(i, sx.to); cuenta[key] = (cuenta[key] || 0) + 1;
          const dx = p2[0] - p1[0], dy = p2[1] - p1[1], L2 = Math.hypot(dx, dy) || 1;
          let nx = dy / L2, ny = -dx / L2; if (ny > 0 || (Math.abs(ny) < 1e-6 && nx < 0)) { nx = -nx; ny = -ny; }
          const h = (0.32 + 0.22 * (cuenta[key] - 1)) * L2, sg = cuenta[key] % 2 === 0 && Math.abs(dy) > Math.abs(dx) ? -1 : 1;
          const cx = (p1[0] + p2[0]) / 2 + nx * h * sg, cy = (p1[1] + p2[1]) / 2 + ny * h * sg;
          const ea = Math.atan2(p2[1] - cy, p2[0] - cx), ex = p2[0] - 4 * Math.cos(ea), ey = p2[1] - 4 * Math.sin(ea);
          R.path(`M${f1(p1[0])},${f1(p1[1])} Q${f1(cx)},${f1(cy)} ${f1(ex)},${f1(ey)}`, [p1, [ex, ey], [(p1[0] + 2 * cx + ex) / 4, (p1[1] + 2 * cy + ey) / 4]], 'qm-tr');
          cabeza(R, ex, ey, ea, 'qm-trh', 6.5);
        });
      });
    }
    d.sub(R, 0, 0, 'qm-forma qm-reac', ` data-e="${eR}"`);
    // Productos: iones con corchetes; los electrones recibidos en otro color
    const P2 = Dib(); let eP = 0;
    const esc2 = centro ? 1.25 : 1;
    let xs = [];
    if (!centro) { let x = 0; U.forEach(u => { const w = u.t === 'a' ? tw(u.el, FS) + 40 : tw(u.el, FS) + 18; xs.push(x + w / 2); x += w + 10; }); }
    U.forEach((u, i) => {
      const g = Dib(), x = centro ? u.x * esc2 : xs[i], y = centro ? u.y * esc2 : 0;
      g.tx(0, 6, u.el, { sz: FS, cls: 'qm-s' });
      if (u.t === 'a') {
        ORD.forEach(sd => {
          const c = P(0, 0, sd, radio(u.el, sd, 6)), nx = Math.sin(sd * D2R) * 3.3, ny = Math.cos(sd * D2R) * 3.3, nueva = u.sides[sd] === 1;
          g.dot(c[0] + nx, c[1] + ny, 1.9, 'qm-e'); g.dot(c[0] - nx, c[1] - ny, 1.9, 'qm-e' + (nueva ? ' qm-et' : '')); eP += 2;
        });
        corchetes(g, qa);
      } else g.tx(tw(u.el, FS, 0.92) / 2 + 1, -4, cargaTxt(qc), { sz: 12, anchor: 'start', cls: 'qm-q' });
      P2.sub(g, x, y);
    });
    const yP = d.bb[3] + 50 - P2.bb[1];
    const cxR = (d.bb[0] + d.bb[2]) / 2, cxP = (P2.bb[0] + P2.bb[2]) / 2;
    flecha(d, cxR, d.bb[3] + 8, cxR, d.bb[3] + 38, 'qm-fl', 'qm-flh', 8);
    d.sub(P2, cxR - cxP, yP, 'qm-forma qm-prod', ` data-e="${eP}"`);
    const f = formulaIonica(cat, nC, an, nA);
    const m = mezcla(['Se forma ', { f }, ': los iones ', { f: cat }, ' y ', { f: an }, ' se atraen.'], 12);
    d.tx(cxR, d.bb[3] + 20, m.raw, { sz: 12, raw: true, w: m.w, cls: 'qm-cap' });
    const alt = 'Formación de ' + uni(f) + ': ' + (nC > 1 ? nC + ' átomos de ' + elC + ' ceden' : 'el ' + elC + ' cede') + ' ' + (nC * qc) + ' electrones en total (flechas curvas) a ' +
      (nA > 1 ? nA + ' átomos de ' + elA : 'el ' + elA) + '. Quedan ' + nC + ' ' + uni(cat) + ' y ' + nA + ' ' + uni(an) + ' entre corchetes con 8 electrones de valencia.';
    return fin(d, alt);
  }
  function formulaIonica(cat, nC, an, nA) {
    const base = x => x.replace(/\^.*$/, '');
    const poli = x => { const p = RQ().parse(x).comp; return Object.keys(p).length > 1 || Object.values(p)[0] > 1; };
    const parte = (x, n) => (poli(x) && n > 1 ? '(' + base(x) + ')' + n : base(x) + (n > 1 ? n : ''));
    return parte(cat, nC) + parte(an, nA);
  }

  // =====================================================================================================
  // GEOMETRÍA (perspectiva con cuñas) · plantillas por notación AXE
  // =====================================================================================================
  // b: enlaces [ángulo, tipo 'p' plano | 'w' cuña sólida (hacia ti) | 'd' cuña rayada (hacia atrás)]; e: pares libres; arc: [a1, a2] (antihorario)
  function plantilla(axe, ang) {
    const a = ang || null;
    switch (axe) {
      case 'AX2': return { b: [[180, 'p'], [0, 'p']], e: [], arc: [[0, 180]] };
      case 'AX3': return { b: [[90, 'p'], [210, 'p'], [330, 'p']], e: [], arc: [[210, 330]] };
      case 'AX2E': { const h = (a || 118) / 2; return { b: [[270 - h, 'p'], [270 + h, 'p']], e: [90], arc: [[270 - h, 270 + h]] }; }
      case 'AX4': return { b: [[90, 'p'], [212, 'p'], [285, 'd'], [335, 'w']], e: [], arc: [[90, 212]] };
      case 'AX3E': return { b: [[212, 'p'], [285, 'd'], [335, 'w']], e: [90], arc: [[212, 285]] };
      case 'AX2E2': { const h = (a || 104.5) / 2; return { b: [[270 - h, 'p'], [270 + h, 'p']], e: [52, 128], arc: [[270 - h, 270 + h]] }; }
      case 'AX5': return { b: [[90, 'p'], [270, 'p'], [180, 'p'], [325, 'w'], [35, 'd']], e: [], arc: [[90, 180], [325, 395]] };
      case 'AX4E': return { b: [[85, 'p'], [275, 'p'], [325, 'w'], [35, 'd']], e: [180], arc: [[325, 395]] };
      case 'AX3E2': return { b: [[87.5, 'p'], [272.5, 'p'], [0, 'p']], e: [150, 210], arc: [[0, 87.5]] };
      case 'AX2E3': return { b: [[90, 'p'], [270, 'p']], e: [180, 325, 35], arc: [] };
      case 'AX6': return { b: [[90, 'p'], [270, 'p'], [180, 'p'], [0, 'p'], [235, 'w'], [55, 'd']], e: [], arc: [[90, 180]] };
      case 'AX5E': return { b: [[90, 'p'], [175, 'p'], [5, 'p'], [235, 'w'], [55, 'd']], e: [270], arc: [[90, 175]] };
      case 'AX4E2': return { b: [[180, 'p'], [0, 'p'], [235, 'w'], [55, 'd']], e: [90, 270], arc: [[180, 235]] };
      default: throw new Error('Geometría: notación sin plantilla ' + axe);
    }
  }
  const GL = 54;   // largo de enlace (geometría)
  const rAt = (el, central) => (el === 'H' ? 10 : central ? 14 : 12.5);
  // Modelo 2D: átomos (pantalla), enlaces con tipo, pares libres del centro. Para centro único, diatómicas y varios centros.
  function modelo2D(id, rec) {
    const N = rec.atomos.length, at = rec.atomos.map(a => ({ el: a.el, x: 0, y: 0, r: 0, lib: a.libres }));
    let enl = [], lob = [], arcos = [], tipo, cen = null;
    const multi = rec.resonancia === 1;
    if (N === 2) {
      tipo = 'diatomica';
      const p = lewisPos(id, rec); at.forEach((a, i) => { a.x = p[i][0] / BL * (GL + 6); a.y = 0; });
      enl = rec.enlaces.map(([i, j, o]) => ({ i, j, t: 'p', o: multi ? o : 1 }));
    } else if (rec.xy) {
      tipo = 'multi';
      at.forEach((a, i) => { a.x = rec.xy[i][0] * GL; a.y = rec.xy[i][1] * GL; });
      enl = rec.enlaces.map(([i, j, o]) => ({ i, j, t: 'p', o: multi ? o : 1 }));
    } else {
      tipo = 'centro';
      const v = vecinos(N, rec.enlaces); cen = v.reduce((b, x, i) => (x.length > v[b].length ? i : b), 0);
      const T = plantilla(rec.axe, rec.anguloNum && rec.anguloNum[0]);
      if (T.b.length !== v[cen].length) throw new Error('Geometría de ' + id + ': la plantilla ' + rec.axe + ' no coincide con los enlaces');
      v[cen].forEach((j, k) => {
        const [g, t] = T.b[k], l = t === 'p' ? GL : GL * 0.9, p = P(0, 0, g, l);
        at[j].x = p[0]; at[j].y = p[1]; at[j].g = g;
        const e = rec.enlaces.find(x => (x[0] === cen && x[1] === j) || (x[1] === cen && x[0] === j));
        enl.push({ i: cen, j, t, o: multi && t === 'p' ? e[2] : 1 });
      });
      lob = T.e.slice(); arcos = T.arc.slice();
    }
    at.forEach((a, i) => { a.r = rAt(a.el, i === cen); });
    return { at, enl, lob, arcos, tipo, cen };
  }
  // Dibuja el modelo con esferas, cuñas, pares libres y (opcional) arcos de ángulo.
  function dibujaModelo(d, M, o) {
    const at = M.at;
    // Pares libres (lóbulos) detrás de todo
    if (M.cen != null) M.lob.forEach(g => {
      const c = at[M.cen], p = P(c.x, c.y, g, 26), rot = -g;
      d.put(`<ellipse class="qm-lobe" cx="${f1(p[0])}" cy="${f1(p[1])}" rx="14" ry="8.5" transform="rotate(${f1(rot)} ${f1(p[0])} ${f1(p[1])})"/>`, p[0] - 14, p[1] - 14, p[0] + 14, p[1] + 14);
      const q = P(c.x, c.y, g, 29), nx = Math.sin(g * D2R) * 3.2, ny = Math.cos(g * D2R) * 3.2;
      d.dot(q[0] + nx, q[1] + ny, 1.8, 'qm-le'); d.dot(q[0] - nx, q[1] - ny, 1.8, 'qm-le');
    });
    // Enlaces: rayadas primero, luego planos, luego cuñas sólidas
    const orden = { d: 0, p: 1, w: 2 };
    M.enl.slice().sort((a, b) => orden[a.t] - orden[b.t]).forEach(e => {
      const A = at[e.i], B = at[e.j], dx = B.x - A.x, dy = B.y - A.y, Lg = Math.hypot(dx, dy), ux = dx / Lg, uy = dy / Lg, nx = -uy, ny = ux;
      if (e.t === 'p') {
        const off = e.o === 1 ? [0] : e.o === 2 ? [-3, 3] : [-4.5, 0, 4.5];
        off.forEach(s => d.ln(A.x + nx * s, A.y + ny * s, B.x + nx * s, B.y + ny * s, 'qm-gb'));
      } else if (e.t === 'w') {
        const s0 = A.r * 0.55, p0 = [A.x + ux * s0, A.y + uy * s0], p1 = [B.x - ux * B.r * 0.3, B.y - uy * B.r * 0.3], hw = 5.5;
        d.poly([[p0[0] + nx * 0.8, p0[1] + ny * 0.8], [p1[0] + nx * hw, p1[1] + ny * hw], [p1[0] - nx * hw, p1[1] - ny * hw], [p0[0] - nx * 0.8, p0[1] - ny * 0.8]], 'qm-wedge');
      } else {
        const a0 = A.r * 0.9, a1 = Lg - B.r * 0.7, n = 7;
        for (let k = 0; k < n; k++) { const t = a0 + (a1 - a0) * k / (n - 1), hw = 1.2 + 4.6 * k / (n - 1), cx = A.x + ux * t, cy = A.y + uy * t; d.ln(cx + nx * hw, cy + ny * hw, cx - nx * hw, cy - ny * hw, 'qm-hash'); }
      }
    });
    // Arcos de ángulo
    if (o.arcos && o.arcos.length) o.arcos.forEach(([a1, a2, lab]) => {
      const c = at[M.cen], r = 22, p1 = P(c.x, c.y, a1, r), p2 = P(c.x, c.y, a2, r), large = a2 - a1 > 180 ? 1 : 0;
      d.path(`M${f1(p1[0])},${f1(p1[1])} A${r},${r} 0 ${large} 0 ${f1(p2[0])},${f1(p2[1])}`, [p1, p2, P(c.x, c.y, (a1 + a2) / 2, r)], 'qm-arc');
      if (lab) { const m = (a1 + a2) / 2, R2 = 36 + Math.abs(Math.cos(m * D2R)) * tw(lab, 11) * 0.35, p = P(c.x, c.y, m, R2); d.tx(p[0], p[1] + 4, lab, { sz: 11, cls: 'qm-ang' }); }
    });
    // Átomos (esferas con el símbolo)
    at.forEach(a => {
      d.circ(a.x, a.y, a.r, 'qm-ga ' + atomClass(a.el));
      d.tx(a.x, a.y + (a.el.length > 1 ? 3.8 : 4.2), a.el, { sz: a.el === 'H' ? 11 : a.el.length > 1 ? 11 : 12.5, cls: 'qm-gt' });
    });
  }
  // Etiquetas de ángulo para los arcos de la plantilla (partes del TeX del catálogo).
  function etiquetasArco(rec, arcos) {
    if (!rec.angulo) return [];
    const partes = String(rec.angulo).split(/\\text\{\s*y\s*\}/).map(texAng);
    if (rec.axe === 'AX2E3') return [];
    return arcos.map((a, k) => [a[0], a[1], partes[Math.min(k, partes.length - 1)]]);
  }

  // ---------- Dipolos ----------
  // Dipolos de enlace (vector en pantalla, de δ+ a δ−) y cargas parciales por átomo.
  function dipolos(M) {
    const q = M.at.map(() => 0), bonds = [];
    M.enl.forEach(e => {
      const A = M.at[e.i], B = M.at[e.j], ea = enDe(A.el), eb = enDe(B.el);
      let dEN;
      if (ea != null && eb != null) dEN = Math.round((eb - ea) * 10) / 10;
      else if (ea == null && eb != null && eb >= 3.5) dEN = 0.5;   // gas noble con F/O: el F/O es más electronegativo
      else if (eb == null && ea != null && ea >= 3.5) dEN = -0.5;
      else dEN = 0;
      if (!dEN) return;
      const [mas, menos] = dEN > 0 ? [e.j, e.i] : [e.i, e.j];   // mas = δ−
      q[mas] -= Math.abs(dEN); q[menos] += Math.abs(dEN);
      const P1 = M.at[menos], P2 = M.at[mas], Lg = Math.hypot(P2.x - P1.x, P2.y - P1.y);
      bonds.push({ de: menos, a: mas, w: Math.abs(dEN), ux: (P2.x - P1.x) / Lg, uy: (P2.y - P1.y) / Lg, e });
    });
    const net = bonds.reduce((s, b) => [s[0] + b.ux * b.w, s[1] + b.uy * b.w], [0, 0]);
    return { q, bonds, net };
  }
  function dibujaDipolos(d, M, rec, o) {
    const D = dipolos(M), np = rec.noPreguntar || [];
    if (np.includes('dipolo')) return { D, neto: false, sinDibujo: true };
    D.bonds.forEach(b => {
      const A = M.at[b.de], B = M.at[b.a], mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2, nx = -b.uy, ny = b.ux, off = 11, hl = 17;
      const x1 = mx - b.ux * hl + nx * off, y1 = my - b.uy * hl + ny * off, x2 = mx + b.ux * hl + nx * off, y2 = my + b.uy * hl + ny * off;
      flecha(d, x1, y1, x2, y2, 'qm-dip', 'qm-diph', 6);
      const cx = x1 + b.ux * 6, cy = y1 + b.uy * 6; d.ln(cx + nx * 3.5, cy + ny * 3.5, cx - nx * 3.5, cy - ny * 3.5, 'qm-dip');   // cruz del extremo +
    });
    // δ+ / δ−
    M.at.forEach((a, i) => {
      const qv = D.q[i]; if (Math.abs(qv) < 1e-9) return;
      const occ = M.enl.filter(e => e.i === i || e.j === i).map(e => angTo([a.x, a.y], [M.at[e.i === i ? e.j : e.i].x, M.at[e.i === i ? e.j : e.i].y]));
      if (i === M.cen) M.lob.forEach(g => occ.push(g));
      D.bonds.forEach(b => { if (b.de === i || b.a === i) { const o2 = b.de === i ? b.a : b.de; const g = angTo([a.x, a.y], [M.at[o2].x, M.at[o2].y]); occ.push(g + 20); } });
      const g = huecos(occ, 1)[0], p = P(a.x, a.y, g, a.r + 9);
      d.tx(p[0], p[1] + 4, qv > 0 ? 'δ+' : 'δ' + MENOS, { sz: 12, cls: qv > 0 ? 'qm-pos' : 'qm-neg' });
    });
    const info = EST().polaridadInfo(rec.id || o.id);
    const nn = Math.hypot(D.net[0], D.net[1]);
    const neto = info.polar === true && !np.includes('polar') && M.tipo !== 'multi' && nn > 0.05;
    if (neto) {
      const b = d.bb, ux = D.net[0] / nn, uy = D.net[1] / nn, cx = b[2] + 34, cy = (b[1] + b[3]) / 2, h = 22;
      flecha(d, cx - ux * h, cy - uy * h, cx + ux * h, cy + uy * h, 'qm-net', 'qm-neth', 9);
      const tx = cx - ux * (h - 7), ty = cy - uy * (h - 7); d.ln(tx - uy * 5, ty + ux * 5, tx + uy * 5, ty - ux * 5, 'qm-net');
      d.tx(cx, Math.max(cy + h, cy) + 18, 'dipolo neto', { sz: 11, cls: 'qm-netl' });
    }
    return { D, neto };
  }

  // ---------- Vista 3D (solo práctica) ----------
  const norm = v => { const n = Math.hypot(v[0], v[1], v[2]); return [v[0] / n, v[1] / n, v[2] / n]; };
  function dominios3D(rec) {
    const axe = rec.axe, X = +axe.match(/X(\d)/)[1], Em = axe.match(/E(\d?)$/), E = Em ? (+Em[1] || 1) : 0, a = rec.anguloNum && rec.anguloNum[0];
    const T = 109.4712, rad = x => x * D2R;
    let lig = [], lp = [];
    const ang2 = (ab, up) => { const h = rad(ab / 2); return [[-Math.sin(h), -Math.cos(h), 0], [Math.sin(h), -Math.cos(h), 0]]; };
    switch (X + E) {
      case 2: lig = [[-1, 0, 0], [1, 0, 0]]; break;
      case 3:
        if (E) { lig = ang2(a || 120); lp = [[0, 1, 0]]; }
        else lig = [90, 210, 330].map(g => [Math.cos(rad(g)), Math.sin(rad(g)), 0]);
        break;
      case 4: {
        if (E === 2) { lig = ang2(a || 104.5); const b = rad(T / 2); lp = [[0, Math.cos(b), Math.sin(b)], [0, Math.cos(b), -Math.sin(b)]]; break; }
        let th = rad(T);
        if (E === 1 && a) { const s2 = (1 - Math.cos(rad(a))) / 1.5; th = Math.PI - Math.asin(Math.sqrt(Math.min(1, s2))); }
        const tri = [0, 120, 240].map(p => [Math.sin(th) * Math.cos(rad(p)), Math.cos(th), Math.sin(th) * Math.sin(rad(p))]);
        if (E === 1) { lig = tri; lp = [[0, 1, 0]]; } else lig = [[0, 1, 0]].concat(tri);
        break;
      }
      case 5: {
        const ax = [[0, 1, 0], [0, -1, 0]], eq = [0, 120, 240].map(p => [Math.cos(rad(p)), 0, Math.sin(rad(p))]);
        lp = eq.slice(0, E); lig = ax.concat(eq.slice(E));
        if (E === 3) lig = ax;
        break;
      }
      case 6: {
        const all = [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]];
        if (E === 1) { lp = [[0, -1, 0]]; lig = all.filter((v, k) => k !== 1); }
        else if (E === 2) { lp = [[0, 1, 0], [0, -1, 0]]; lig = all.slice(2); }
        else lig = all;
        break;
      }
      default: throw new Error('Vista 3D: notación no prevista ' + axe);
    }
    return { lig: lig.map(norm), lp: lp.map(norm) };
  }
  function datos3D(id, rec) {
    const N = rec.atomos.length;
    if (N === 2) return { a: rec.atomos.map((x, i) => [x.el, i ? 0.55 : -0.55, 0, 0, atomClass(x.el)]), b: [[0, 1, rec.resonancia === 1 ? rec.enlaces[0][2] : 1]], l: [], c: -1 };
    if (!rec.axe) return null;
    const v = vecinos(N, rec.enlaces), c = v.reduce((b, x, i) => (x.length > v[b].length ? i : b), 0), D = dominios3D(rec);
    const a = rec.atomos.map(x => [x.el, 0, 0, 0, atomClass(x.el)]);
    v[c].forEach((j, k) => { const L3 = rec.atomos[j].el === 'H' ? 0.85 : 1; a[j][1] = D.lig[k][0] * L3; a[j][2] = D.lig[k][1] * L3; a[j][3] = D.lig[k][2] * L3; });
    const b = v[c].map(j => { const e = rec.enlaces.find(x => (x[0] === c && x[1] === j) || (x[1] === c && x[0] === j)); return [c, j, rec.resonancia === 1 ? e[2] : 1]; });
    return { a, b, l: D.lp, c };
  }
  // Proyección ortográfica con giro (grados): yaw alrededor de y, pitch alrededor de x.
  function render3d(D, yaw, pitch) {
    const cy = Math.cos(yaw * D2R), sy = Math.sin(yaw * D2R), cp = Math.cos(pitch * D2R), sp = Math.sin(pitch * D2R), S = 58;
    const pr = (x, y, z) => { const x1 = x * cy + z * sy, z1 = -x * sy + z * cy, y1 = y * cp - z1 * sp, z2 = y * sp + z1 * cp; return [x1 * S, -y1 * S, z2]; };
    const items = [];
    const A = D.a.map(q => pr(q[1], q[2], q[3]));
    const rr = i => (D.a[i][0] === 'H' ? 10 : i === D.c ? 15 : 13) * (1 + A[i][2] * 0.08);
    D.b.forEach(([i, j, o]) => items.push({ z: (A[i][2] + A[j][2]) / 2 - 0.01, s: (() => {
      const p0 = A[i], q0 = A[j], dx = q0[0] - p0[0], dy = q0[1] - p0[1], Lg = Math.hypot(dx, dy) || 1, nx = -dy / Lg, ny = dx / Lg;
      const ri = rr(i) * 0.8, rj = rr(j) * 0.8;
      if (Lg <= ri + rj) return '';
      const p = [p0[0] + dx / Lg * ri, p0[1] + dy / Lg * ri], q = [q0[0] - dx / Lg * rj, q0[1] - dy / Lg * rj];
      const off = o === 1 ? [0] : o === 2 ? [-3.2, 3.2] : [-4.6, 0, 4.6];
      return off.map(s => `<line class="qm-3b" x1="${f1(p[0] + nx * s)}" y1="${f1(p[1] + ny * s)}" x2="${f1(q[0] + nx * s)}" y2="${f1(q[1] + ny * s)}"/>`).join('');
    })() }));
    if (D.c >= 0) D.l.forEach(v => {
      const p = pr(v[0] * 0.5, v[1] * 0.5, v[2] * 0.5), c0 = A[D.c], x = c0[0] + p[0], y = c0[1] + p[1];
      const len = Math.hypot(p[0], p[1]), rx = 8 + Math.min(1, len / (S * 0.5)) * 7, rot = Math.atan2(p[1], p[0]) / D2R;
      items.push({ z: p[2] + c0[2], s: `<ellipse class="qm-lobe" cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="8.5" transform="rotate(${f1(rot)} ${f1(x)} ${f1(y)})"/>` });
    });
    D.a.forEach((q, i) => {
      const p = A[i], r = rr(i);
      items.push({ z: p[2] + 0.02, s: `<circle class="qm-ga ${q[4]}" cx="${f1(p[0])}" cy="${f1(p[1])}" r="${f1(r)}"/><text class="qm-t qm-gt" x="${f1(p[0])}" y="${f1(p[1] + 4)}" font-size="${q[0].length > 1 ? 11 : 12}" text-anchor="middle">${esc(q[0])}</text>` });
    });
    return items.sort((a, b) => a.z - b.z).map(x => x.s).join('');
  }
  function bind3d() {
    if (typeof document === 'undefined' || !document.addEventListener || W.__rquiMol3d) return;
    W.__rquiMol3d = true;
    let dr = null;
    const pintar = (g, yaw, pitch) => {
      g.setAttribute('data-yaw', yaw); g.setAttribute('data-pitch', pitch);
      const c = g.querySelector('.qm-3d-c'); if (!c) return;
      try { c.innerHTML = render3d(JSON.parse(g.getAttribute('data-m3d')), yaw, pitch); } catch (e) { /* datos dañados: se deja la vista */ }
    };
    const leer = g => [parseFloat(g.getAttribute('data-yaw')) || 0, parseFloat(g.getAttribute('data-pitch')) || 0];
    document.addEventListener('pointerdown', e => {
      const g = e.target && e.target.closest && e.target.closest('.qm-3d'); if (!g) return;
      const [yaw, pitch] = leer(g); dr = { g, x: e.clientX, y: e.clientY, yaw, pitch };
      g.classList.add('qm-3d-on'); e.preventDefault();
    });
    document.addEventListener('pointermove', e => {
      if (!dr) return;
      const yaw = dr.yaw + (e.clientX - dr.x) * 0.7, pitch = Math.max(-89, Math.min(89, dr.pitch + (e.clientY - dr.y) * 0.7));
      pintar(dr.g, Math.round(yaw * 10) / 10, Math.round(pitch * 10) / 10);
    });
    const soltar = () => { if (dr) dr.g.classList.remove('qm-3d-on'); dr = null; };
    document.addEventListener('pointerup', soltar); document.addEventListener('pointercancel', soltar);
    document.addEventListener('keydown', e => {
      const g = e.target && e.target.closest && e.target.closest('.qm-3d'); if (!g) return;
      const k = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[e.key]; if (!k) return;
      const [yaw, pitch] = leer(g); pintar(g, yaw + k[0], Math.max(-89, Math.min(89, pitch + k[1]))); e.preventDefault();
    });
  }
  bind3d();

  // ---------- K.geometria ----------
  const NOMBRE_X = { 2: 'dos', 3: 'tres', 4: 'cuatro', 5: 'cinco', 6: 'seis' };
  K.geometria = s => {
    const id = s.id, rec = molRec(id);
    if (!rec) throw new Error('Geometría: especie fuera del catálogo de moléculas: ' + id);
    EST().lewis(id);
    const M = modelo2D(id, rec), d = Dib(), angOn = s.angulos !== false, nomOn = s.nombres !== false;
    const d3 = s.vista3d && M.tipo !== 'multi' ? datos3D(id, rec) : null;
    if (d3) {
      const yaw = 35, pitch = 22, R = 80, r3 = z => Math.round(z * 1000) / 1000;
      const m3 = { a: d3.a.map(x => [x[0], r3(x[1]), r3(x[2]), r3(x[3]), x[4]]), b: d3.b, l: d3.l.map(v => v.map(r3)), c: d3.c };
      d.put(`<g class="qm-3d" tabindex="0" role="img" aria-label="Modelo 3D de ${esc(uni(id))}: arrastra o usa las flechas para girarlo" data-m3d="${esc(JSON.stringify(m3))}" data-yaw="${yaw}" data-pitch="${pitch}"><rect class="qm-3d-hit" x="${-R}" y="${-R}" width="${2 * R}" height="${2 * R}" rx="10"/><g class="qm-3d-c">${render3d(d3, yaw, pitch)}</g></g>`, -R, -R, R, R);
      d.tx(0, R + 14, 'Arrastra el modelo para girarlo', { sz: 11, cls: 'qm-soft' });
    } else {
      const arcos = angOn && !s.dipolos && M.tipo === 'centro' ? etiquetasArco(rec, M.arcos) : [];
      dibujaModelo(d, M, { arcos });
      if (s.dipolos) dibujaDipolos(d, M, Object.assign({ id }, rec), { id });
    }
    // Título (iones: fórmula con su carga) y leyenda de cuñas
    const lineas = [];
    if (rec.carga) { const m = mezcla(['Ion ', { f: id }], 13); d.tx(d.bb[0], d.bb[1] - 8, m.raw, { sz: 13, raw: true, w: m.w, anchor: 'start', cls: 'qm-cap qm-b6' }); }
    const hayW = !d3 && M.enl.some(e => e.t === 'w'), hayD = !d3 && M.enl.some(e => e.t === 'd');
    if (nomOn) {
      if (M.tipo === 'diatomica') lineas.push('Molécula diatómica: geometría lineal');
      else if (M.tipo === 'multi') {
        const grupos = [];
        rec.centros.forEach(c => { const el = rec.atomos[c.at].el, g = grupos.find(x => x.el === el && x.gMol === c.gMol); if (g) g.n++; else grupos.push({ el, gMol: c.gMol, ang: c.angulo, n: 1 }); });
        grupos.forEach(g => lineas.push((g.n > 1 ? 'Cada ' + g.el : 'Alrededor del ' + g.el) + ': ' + g.gMol + (angOn && g.ang ? ' (' + texAng(g.ang) + ')' : '')));
      } else {
        lineas.push('Geometría electrónica: ' + rec.gElec);
        lineas.push('Geometría molecular: ' + rec.gMol);
      }
    }
    if (angOn && M.tipo === 'centro' && rec.angulo) lineas.push('Ángulo de enlace: ' + texAng(rec.angulo));
    let y = d.bb[3] + 20;
    const cx = (d.bb[0] + d.bb[2]) / 2;
    lineas.forEach(t => { d.tx(cx, y, t, { sz: 12, cls: 'qm-cap' }); y += 16; });
    if (hayW || hayD) {
      const w1 = tw('hacia ti', 10.5), w2 = tw('hacia atrás', 10.5), tot = (hayW ? 22 + w1 : 0) + (hayW && hayD ? 14 : 0) + (hayD ? 22 + w2 : 0);
      let x = cx - tot / 2; y += 2;
      if (hayW) { d.poly([[x, y - 4], [x + 18, y - 7], [x + 18, y - 1]], 'qm-wedge'); d.tx(x + 22, y, 'hacia ti', { sz: 10.5, anchor: 'start', cls: 'qm-soft' }); x += 22 + w1 + 14; }
      if (hayD) { for (let k = 0; k < 5; k++) { const xx = x + k * 4.2, hw = 0.8 + k * 0.7; d.ln(xx, y - 4 - hw, xx, y - 4 + hw, 'qm-hash'); } d.tx(x + 22, y, 'hacia atrás', { sz: 10.5, anchor: 'start', cls: 'qm-soft' }); }
    }
    let alt = (d3 ? 'Modelo 3D que se puede girar de ' : 'Geometría de ') + uni(id);
    if (M.tipo === 'centro') {
      const X = M.enl.length, E = M.lob.length;
      alt += ': ' + rec.central + ' central con ' + NOMBRE_X[X] + ' enlaces' + (E ? ' y ' + E + (E === 1 ? ' par libre' : ' pares libres') : '') + ' (' + rec.axe + ')';
      if (nomOn) alt += '; geometría electrónica ' + rec.gElec + ' y molecular ' + rec.gMol;
      if (angOn && rec.angulo) alt += '; ángulo de enlace ' + texAng(rec.angulo);
      if (!d3 && (hayW || hayD)) alt += '. Las cuñas sólidas apuntan hacia el lector y las rayadas hacia atrás';
    } else if (M.tipo === 'diatomica') alt += ': molécula diatómica, lineal';
    else if (nomOn) alt += ': ' + lineas.join('; ');
    if (s.dipolos && !d3) alt += '. Con flechas de dipolo de enlace';
    return fin(d, alt + '.');
  };

  // ---------- K.dipolo ----------
  K.dipolo = s => {
    const id = s.id, rec = molRec(id);
    if (!rec) throw new Error('Dipolo: especie fuera del catálogo de moléculas: ' + id);
    if (rec.carga) throw new Error('Dipolo: ' + id + ' es un ion (la polaridad de una molécula no se aplica)');
    const M = modelo2D(id, rec), d = Dib();
    dibujaModelo(d, M, { arcos: [] });
    const r = dibujaDipolos(d, M, Object.assign({ id }, rec), { id });
    const info = EST().polaridadInfo(id), np = rec.noPreguntar || [];
    let cap;
    if (np.includes('dipolo')) cap = 'Momento dipolar muy pequeño: su sentido no se deduce con la electronegatividad.';
    else if (np.includes('polar')) cap = 'Es polar, pero no por diferencias de electronegatividad entre sus enlaces.';
    else if (!r.D.bonds.length) cap = info.polar ? 'Molécula polar.' : 'Enlaces no polares: molécula no polar.';
    else if (info.polar) cap = M.tipo === 'multi' ? 'Los dipolos de enlace no se cancelan: molécula polar.' : 'Los dipolos de enlace no se cancelan: molécula polar.';
    else cap = 'Los dipolos de enlace se cancelan: molécula no polar (dipolo neto cero).';
    let y = d.bb[3] + 20; const cx = (d.bb[0] + d.bb[2]) / 2;
    envolver(cap, 12, 300).forEach(t => { d.tx(cx, y, t, { sz: 12, cls: 'qm-cap' }); y += 16; });
    let alt = 'Dipolos de ' + uni(id) + ': ';
    if (r.sinDibujo) alt += 'no se dibuja el sentido del dipolo. ';
    else if (r.D.bonds.length) {
      const pares = [...new Set(r.D.bonds.map(b => M.at[b.de].el + '–' + M.at[b.a].el))];
      alt += 'enlaces polares ' + pares.join(', ') + ' (flecha de δ+ hacia δ−, hacia el átomo más electronegativo). ';
    } else alt += 'sin enlaces polares. ';
    alt += cap + (r.neto ? ' Se dibuja el dipolo neto.' : '');
    return fin(d, alt);
  };

  // =====================================================================================================
  // FUERZAS INTERMOLECULARES
  // =====================================================================================================
  const NOF = ['N', 'O', 'F'];
  const FL = 30, HB = 40;   // largo de enlace covalente y de puente de H (dibujo)
  // Forma 2D en coordenadas matemáticas (y hacia arriba) con direcciones de pares libres.
  function forma(id) {
    const rec = molRec(id);
    if (!rec) throw new Error('FIM: especie fuera del catálogo de moléculas: ' + id);
    const M = modelo2D(id, rec), esc2 = FL / GL;
    const at = M.at.map((a, i) => ({ el: a.el, x: a.x * esc2, y: -a.y * esc2, r: a.el === 'H' ? 7 : 10, lib: rec.atomos[i].libres }));
    if (M.tipo === 'centro') M.enl.forEach(e => { if (e.t !== 'p') { const A = at[e.j]; A.x *= 0.85; A.y *= 0.85; } });
    const v = vecinos(at.length, rec.enlaces);
    at.forEach((a, i) => {
      if (i === M.cen) a.lp = M.lob.slice();
      else a.lp = a.lib ? huecos(v[i].map(j => (Math.atan2(at[j].y - a.y, at[j].x - a.x) / D2R + 360) % 360), a.lib) : [];
    });
    const don = [], acc = [];
    at.forEach((a, i) => {
      if (a.el === 'H' && v[i].some(j => NOF.includes(at[j].el))) don.push({ h: i, d: v[i][0] });
      if (NOF.includes(a.el) && a.lp.length) a.lp.forEach(g => acc.push({ i, g }));
    });
    return { id, rec, at, enl: rec.enlaces, don, acc, polar: rec.carga ? null : EST().polaridad(id) };
  }
  const rot = (x, y, t) => [x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t)];
  function colocar(F, th, tx, ty) {
    return { F, th, tx, ty, at: F.at.map(a => { const p = rot(a.x, a.y, th); return { el: a.el, r: a.r, x: p[0] + tx, y: p[1] + ty }; }), usD: new Set(), usA: new Set() };
  }
  const cen = m => [m.at.reduce((s, a) => s + a.x, 0) / m.at.length, m.at.reduce((s, a) => s + a.y, 0) / m.at.length];
  const choca = (m, prev) => m.at.some(a => prev.some(p => p.at.some(b => Math.hypot(a.x - b.x, a.y - b.y) < a.r + b.r + 6)));
  function dirDon(m, dn) { const H = m.at[dn.h], D = m.at[dn.d], L2 = Math.hypot(H.x - D.x, H.y - D.y); return [(H.x - D.x) / L2, (H.y - D.y) / L2]; }
  function netDip(F) {
    let x = 0, y = 0;
    F.enl.forEach(([i, j]) => { const a = F.at[i], b = F.at[j], ea = enDe(a.el), eb = enDe(b.el); if (ea == null || eb == null || ea === eb) return; const s = eb > ea ? 1 : -1, w = Math.abs(eb - ea), L2 = Math.hypot(b.x - a.x, b.y - a.y); x += s * w * (b.x - a.x) / L2; y += s * w * (b.y - a.y) / L2; });
    return [x, y];
  }
  function cadena(ids) {
    const out = [], hb = [];
    ids.forEach((id, k) => {
      const F = forma(id);
      if (!k) {
        let th = 0;
        if (F.don.length) { const best = F.don[0], H = F.at[best.h], D = F.at[best.d]; th = -Math.atan2(H.y - D.y, H.x - D.x); }
        else if (F.polar) { const n = netDip(F); if (Math.hypot(n[0], n[1]) > 0.05) th = -Math.atan2(n[1], n[0]); }
        out.push(colocar(F, th, 0, 0)); return;
      }
      const A = out[k - 1], cands = [];
      // (1) A dona un H a un par libre de B
      A.F.don.forEach((dn, di) => {
        if (A.usD.has(di)) return;
        const u = dirDon(A, dn), H = A.at[dn.h];
        F.acc.forEach((ac, ai) => {
          const th = Math.atan2(-u[1], -u[0]) - ac.g * D2R, X = F.at[ac.i], p = rot(X.x, X.y, th);
          const m = colocar(F, th, H.x + u[0] * HB - p[0], H.y + u[1] * HB - p[1]);
          cands.push({ m, hb: [k - 1, dn.h, k, ac.i], usaD: [A, di], usaA: [m, ai], sc: cen(m)[0] - Math.abs(cen(m)[1] - cen(out[0])[1]) * 0.4 });
        });
      });
      // (2) B dona un H a un par libre de A
      A.F.acc.forEach((ac, ai) => {
        if (A.usA.has(ai)) return;
        const X = A.at[ac.i], g = ac.g * D2R + A.th, u = [Math.cos(g), Math.sin(g)];
        F.don.forEach((dn, di) => {
          const H0 = F.at[dn.h], D0 = F.at[dn.d], v = Math.atan2(H0.y - D0.y, H0.x - D0.x), th = Math.atan2(-u[1], -u[0]) - v, p = rot(H0.x, H0.y, th);
          const m = colocar(F, th, X.x + u[0] * HB - p[0], X.y + u[1] * HB - p[1]);
          cands.push({ m, hb: [k, dn.h, k - 1, ac.i], usaD: [m, di], usaA: [A, ai], sc: cen(m)[0] - Math.abs(cen(m)[1] - cen(out[0])[1]) * 0.4 });
        });
      });
      const ok = cands.filter(c => !choca(c.m, out)).sort((a, b) => b.sc - a.sc);
      if (ok.length) {
        const c = ok[0]; c.usaD[0].usD.add(c.usaD[1]); c.usaA[0].usA.add(c.usaA[1]); out.push(c.m); hb.push(c.hb);
      } else {
        // (3) sin puente de H: al lado, con el dipolo hacia la derecha
        let th = 0; if (F.polar) { const n = netDip(F); if (Math.hypot(n[0], n[1]) > 0.05) th = -Math.atan2(n[1], n[0]); }
        const m0 = colocar(F, th, 0, 0), maxA = Math.max(...A.at.map(a => a.x + a.r)), minB = Math.min(...m0.at.map(a => a.x - a.r));
        const ca = cen(A), cb = cen(m0);
        out.push(colocar(F, th, maxA - minB + 22, ca[1] - cb[1]));
      }
    });
    return { mols: out, hb };
  }
  const FIMN = { london: 'dispersión de London', dipolo: 'dipolo-dipolo', 'puente-h': 'puentes de hidrógeno', 'dipolo-inducido': 'dipolo-dipolo inducido', 'ion-dipolo': 'ion-dipolo', 'ion-dipolo-inducido': 'ion-dipolo inducido' };
  const lista = a => (a.length > 1 ? a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1] : a[0] || '');
  function dibujaMol(d, m, k) {
    const S = (x, y) => [x, -y];
    m.F.enl.forEach(([i, j, o]) => {
      const A = m.at[i], B = m.at[j], [x1, y1] = S(A.x, A.y), [x2, y2] = S(B.x, B.y), Lg = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / Lg, ny = (x2 - x1) / Lg;
      const off = o === 1 || m.F.rec.resonancia !== 1 ? [0] : o === 2 ? [-2.6, 2.6] : [-4, 0, 4];
      off.forEach(s => d.ln(x1 + nx * s, y1 + ny * s, x2 + nx * s, y2 + ny * s, 'qm-cov', ` data-m="${k}"`));
    });
    m.at.forEach(a => { const [x, y] = S(a.x, a.y); d.circ(x, y, a.r, 'qm-ga ' + atomClass(a.el)); d.tx(x, y + (a.el === 'H' ? 3.3 : 3.8), a.el, { sz: a.el === 'H' ? 9.5 : a.el.length > 1 ? 9.5 : 11, cls: 'qm-gt' }); });
  }
  function leyendaFim(d, items, y) {
    const cx = (d.bb[0] + d.bb[2]) / 2, ws = items.map(it => 30 + tw(it[1], 10.5)), tot = ws.reduce((a, b) => a + b, 0) + 14 * (items.length - 1);
    if (tot > 330) { items.forEach((it, k) => { const x = cx - ws[k] / 2; d.ln(x, y - 4, x + 22, y - 4, it[0]); d.tx(x + 28, y, it[1], { sz: 10.5, anchor: 'start', cls: 'qm-soft' }); y += 15; }); return y; }
    let x = cx - tot / 2;
    items.forEach((it, k) => { d.ln(x, y - 4, x + 22, y - 4, it[0]); d.tx(x + 28, y, it[1], { sz: 10.5, anchor: 'start', cls: 'qm-soft' }); x += ws[k] + 14; });
    return y + 15;
  }
  K.fim = s => {
    const id = s.id, rec = molRec(id), esIon = (rec && rec.carga) || (!rec && /\^/.test(id));
    if (esIon) return fimIon(s);
    if (!rec) throw new Error('FIM: especie fuera del catálogo de moléculas: ' + id);
    const n = Math.max(2, Math.min(6, s.n || 3)), otro = s.otro && s.otro !== id ? s.otro : null;
    if (otro && !molRec(otro)) throw new Error('FIM: especie fuera del catálogo de moléculas: ' + otro);
    if (otro && molRec(otro).carga) throw new Error('FIM: usa { id: ion, otro: molécula } para ion-dipolo');
    const ids = Array.from({ length: n }, (_, k) => (otro && k % 2 ? otro : id));
    const C = cadena(ids), d = Dib();
    C.hb.forEach(([ma, ha, mb, xb], q) => {
      const H = C.mols[ma].at[ha], X = C.mols[mb].at[xb], dx = X.x - H.x, dy = X.y - H.y, Lg = Math.hypot(dx, dy), ux = dx / Lg, uy = dy / Lg;
      const x1 = H.x + ux * (H.r + 2), y1 = H.y + uy * (H.r + 2), x2 = X.x - ux * (X.r + 2), y2 = X.y - uy * (X.r + 2);
      d.ln(x1, -y1, x2, -y2, 'qm-hb', ` data-a="${ma}" data-b="${mb}"`);
    });
    C.mols.forEach((m, k) => dibujaMol(d, m, k));
    if (C.hb.length) {
      const [ma, ha, mb, xb] = C.hb[0], H = C.mols[ma].at[ha], X = C.mols[mb].at[xb], mx = (H.x + X.x) / 2, my = -(H.y + X.y) / 2;
      const top = d.bb[1] - 12; d.ln(mx, my - 4, mx, top + 4, 'qm-lead'); d.tx(mx, top, 'puente de hidrógeno', { sz: 10.5, cls: 'qm-hbl' });
    }
    const fz = otro ? EST().fimEntre(id, otro) : EST().fim(id);
    let y = d.bb[3] + 18;
    const items = [['qm-cov', 'enlace covalente (dentro de la molécula)']];
    if (C.hb.length) items.push(['qm-hb', 'puente de hidrógeno (entre moléculas)']);
    y = leyendaFim(d, items, y) + 4;
    const cab = otro ? mezcla(['Fuerzas entre ', { f: id }, ' y ', { f: otro }, ':'], 12) : mezcla(['Fuerzas entre moléculas de ', { f: id }, ':'], 12);
    const cx = (d.bb[0] + d.bb[2]) / 2;
    d.tx(cx, y, cab.raw, { sz: 12, raw: true, w: cab.w, cls: 'qm-cap' }); y += 16;
    envolver(lista(fz.map(f => FIMN[f] || f)) + '.', 12, 300).forEach(t => { d.tx(cx, y, t, { sz: 12, cls: 'qm-cap' }); y += 16; });
    const alt = n + ' moléculas (' + ids.map(uni).join(', ') + ') dibujadas con sus enlaces covalentes en línea continua' +
      (C.hb.length ? '; ' + C.hb.length + (C.hb.length === 1 ? ' puente de hidrógeno punteado' : ' puentes de hidrógeno punteados') + ' entre un H unido a N, O o F de una molécula y un par libre de N, O o F de otra molécula' : '; no hay puentes de hidrógeno') +
      '. Fuerzas intermoleculares: ' + lista(fz.map(f => FIMN[f] || f)) + '.';
    return fin(d, alt);
  }
  // Ion rodeado de moléculas polares (ion-dipolo).
  function fimIon(s) {
    const id = s.id, otro = s.otro || 'H2O', n = Math.max(2, Math.min(6, s.n || 4)), p = RQ().parse(id), q = p.carga;
    if (!q) throw new Error('FIM: ' + id + ' no es un ion');
    if (!molRec(otro) || molRec(otro).carga) throw new Error('FIM: ' + otro + ' debe ser una molécula del catálogo');
    const F = forma(otro), d = Dib(), net = netDip(F), nn = Math.hypot(net[0], net[1]), polar = EST().polaridad(otro);
    const RI = 18, Rm = 62;
    for (let k = 0; k < n; k++) {
      const g = (90 + 360 * k / n) * D2R, ux = Math.cos(g), uy = Math.sin(g);
      // catión: el extremo δ− (dirección del dipolo) mira al ion; anión: el extremo δ+ mira al ion
      let th = 0; if (nn > 0.05) th = Math.atan2(-uy * Math.sign(q), -ux * Math.sign(q)) - Math.atan2(net[1], net[0]);
      const m0 = colocar(F, th, 0, 0);
      // átomo más cercano al ion: el de carga parcial opuesta
      const objetivo = m0.at.map((a, i) => ({ i, t: a.x * ux + a.y * uy })).sort((a, b) => a.t - b.t)[0];
      const A = m0.at[objetivo.i], dd = RI + Rm * 0.45 + A.r;
      const m = colocar(F, th, ux * dd - A.x, uy * dd - A.y);
      const B = m.at[objetivo.i], L2 = Math.hypot(B.x, B.y);
      if (polar) d.ln(ux * (RI + 2), -uy * (RI + 2), B.x - B.x / L2 * (B.r + 2), -(B.y - B.y / L2 * (B.r + 2)), 'qm-idl', ' data-i="' + k + '"');
      dibujaMol(d, m, k + 1);
    }
    d.circ(0, 0, RI, 'qm-ion ' + (q > 0 ? 'qm-ionp' : 'qm-ionn'));
    const f = mezcla([{ f: id }], 12); d.tx(0, 4, f.raw, { sz: 12, raw: true, w: f.w, cls: 'qm-gt' });
    let y = d.bb[3] + 18;
    y = leyendaFim(d, [['qm-cov', 'enlace covalente'], ['qm-idl', 'atracción ion-dipolo']], y) + 4;
    const cab = mezcla(['Ion ', { f: id }, ' rodeado de moléculas de ', { f: otro }, '.'], 12);
    d.tx((d.bb[0] + d.bb[2]) / 2, y, cab.raw, { sz: 12, raw: true, w: cab.w, cls: 'qm-cap' });
    const alt = 'Ion ' + uni(id) + ' rodeado de ' + n + ' moléculas de ' + uni(otro) + ' orientadas con su extremo ' + (q > 0 ? 'negativo (δ−)' : 'positivo (δ+)') + ' hacia el ion; atracciones ion-dipolo punteadas.';
    return fin(d, alt);
  }

  // =====================================================================================================
  // CRUCE (intercambio de cargas)
  // =====================================================================================================
  K.cruce = s => {
    const cat = s.cat, an = s.an, pc = RQ().parse(cat), pa = RQ().parse(an), qc = pc.carga, qa = pa.carga;
    if (!(qc > 0) || !(qa < 0)) throw new Error('Cruce: hace falta un catión (+) y un anión (−): ' + cat + ', ' + an);
    const base = x => x.replace(/\^.*$/, '');
    const poli = p => { const ks = Object.keys(p.comp); return ks.length > 1 || p.comp[ks[0]] > 1; };
    const sC = -qa, sA = qc, g = (a, b) => (b ? g(b, a % b) : a), gg = g(sC, sA);
    const d = Dib(), FZ = 20, y1 = 0, y2 = 70, gap = 56;
    // Fila 1: iones con su carga (número antes del signo)
    const wC = fw(base(cat), FZ), wA = fw(base(an), FZ), chC = cargaTxt(qc), chA = cargaTxt(qa);
    const xC = 0, xA = xC + wC + tw(chC, 13) + gap;
    d.tx(xC, y1, svgF(base(cat)), { sz: FZ, raw: true, w: wC, anchor: 'start', cls: 'qm-s' });
    d.tx(xC + wC + 1, y1 - 10, chC, { sz: 13, anchor: 'start', cls: 'qm-pos qm-b6' });
    d.tx(xA, y1, svgF(base(an)), { sz: FZ, raw: true, w: wA, anchor: 'start', cls: 'qm-s' });
    d.tx(xA + wA + 1, y1 - 10, chA, { sz: 13, anchor: 'start', cls: 'qm-neg qm-b6' });
    // Fila 2: cada ion con el número de carga del otro como subíndice (paréntesis si es poliatómico)
    const parC = poli(pc) && sC > 1, parA = poli(pa) && sA > 1;
    const fila = (x0, f, par, n, cls) => {
      let x = x0;
      if (par) { d.tx(x, y2, '(', { sz: FZ, anchor: 'start', cls: 'qm-s' }); x += tw('(', FZ); }
      d.tx(x, y2, svgF(f), { sz: FZ, raw: true, w: fw(f, FZ), anchor: 'start', cls: 'qm-s' }); x += fw(f, FZ);
      if (par) { d.tx(x, y2, ')', { sz: FZ, anchor: 'start', cls: 'qm-s' }); x += tw(')', FZ); }
      const xs = x + 1; d.tx(xs, y2 + 6, String(n), { sz: 14, anchor: 'start', cls: cls + (n === 1 ? ' qm-uno' : '') + ' qm-b6' });
      return xs + tw(String(n), 14) / 2;
    };
    const xsC = fila(xC, base(cat), parC, sC, 'qm-neg'), xsA = fila(xA, base(an), parA, sA, 'qm-pos');
    const xqC = xC + wC + 1 + tw(chC, 13) / 2, xqA = xA + wA + 1 + tw(chA, 13) / 2;
    flecha(d, xqC, y1 - 2, xsA + (parA ? 4 : 0), y2 - (parA ? 12 : 9), 'qm-crp', 'qm-crph', 7);
    flecha(d, xqA, y1 - 2, xsC, y2 - 9, 'qm-crn', 'qm-crnh', 7);
    // Fila 3: fórmula final (simplificada si hace falta)
    const fF = formulaIonica(cat, sC / gg, an, sA / gg);
    let y = y2 + 38;
    const cx = (d.bb[0] + d.bb[2]) / 2;
    const linea = gg > 1 ? mezcla(['Se simplifica (÷', String(gg), '): ', { f: fF }], 15) : mezcla(['Fórmula: ', { f: fF }], 15);
    d.tx(cx, y, linea.raw, { sz: 15, raw: true, w: linea.w, cls: 'qm-cap qm-b6' });
    if (sC === 1 || sA === 1) { y += 17; d.tx(cx, y, 'El subíndice 1 no se escribe.', { sz: 11, cls: 'qm-soft' }); }
    const alt = 'Método del cruce: la carga del ' + uni(cat) + ' (' + chC + ') pasa como subíndice del ' + uni(base(an)) + ' y la carga del ' + uni(an) + ' (' + chA + ') pasa como subíndice del ' + uni(base(cat)) + ' (flechas cruzadas)' +
      (gg > 1 ? '; los subíndices se simplifican entre ' + gg : '') + '. Fórmula: ' + uni(fF) + '.';
    return fin(d, alt);
  };

  // =====================================================================================================
  // REDOX
  // =====================================================================================================
  // Fichas de una fórmula: [{ t: 'el'|'sub'|'txt'|'q', s }]
  function fichas(id) {
    let s = String(id).replace(/\s+/g, ''), q = null;
    const m = s.match(/\^\{?(\d*[+-]|[+-]\d*)\}?$/);
    if (m) { q = m[1].replace(/[+-]/, '') + (m[1].includes('-') ? MENOS : '+'); s = s.slice(0, m.index); }
    const out = [];
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (/[A-Z]/.test(c)) { let e = c; if (/[a-z]/.test(s[i + 1] || '')) { e += s[i + 1]; i++; } out.push({ t: 'el', s: e }); }
      else if (/\d/.test(c)) { let j = i; while (/\d/.test(s[j + 1] || '')) j++; out.push({ t: i && /[A-Za-z)\]]/.test(s[i - 1]) ? 'sub' : 'txt', s: s.slice(i, j + 1) }); i = j; }
      else out.push({ t: 'txt', s: c === '*' ? '·' : c });
    }
    if (q) out.push({ t: 'q', s: q });
    return out;
  }
  // Número de oxidación de cada aparición de un elemento en la fórmula (separa NH4NO3: N −3 y N +5).
  function oxPorAparicion(id) {
    const els = fichas(id).filter(f => f.t === 'el').map(f => f.s), sit = RQ().oxSitios(id), val = {};
    sit.forEach(x => { (val[x.el] = val[x.el] || []).push(x.ox); });
    if (Object.keys(val).every(k => val[k].length === 1)) return els.map(e => val[e][0]);
    const c = (CAT().compuestos || {})[id];
    if (c && c.iones) {
      const out = [];
      c.iones.forEach(io => { const ox = RQ().ox(io); fichas(io).filter(f => f.t === 'el').forEach(f => out.push({ el: f.s, ox: ox[f.s] })); });
      // Las apariciones del compuesto siguen el orden de sus iones (cada ion escrito una vez)
      if (out.length === els.length && out.every((o, k) => o.el === els[k])) return out.map(o => o.ox);
    }
    throw new Error('Redox: no se pudo asignar el número de oxidación de cada elemento en ' + id);
  }
  K.redox = s => {
    const rxId = s.rx, rx = RQ().rx(rxId);
    if (!rx.redox) throw new Error('Redox: la reacción ' + rxId + ' no tiene datos redox en el catálogo');
    const sps = RQ().especiesRx(rxId), R = RQ().redox(rxId);
    if (!R) throw new Error('Redox: ningún número de oxidación cambia en ' + rxId);
    const d = Dib(), FZ = 16, SZ = 11, Y = 0, OXY = Y - 19;
    let x = 0;
    const occ = [];   // { sp, lado, el, ox, x }
    const cent = [];  // centro x de cada especie
    sps.forEach((sp, k) => {
      if (k) {
        const sep = sp.lado === 'p' && sps[k - 1].lado === 'r' ? (rx.rev ? '⇌' : '→') : '+', w = tw(sep, FZ);
        x += 7; d.tx(x + w / 2, Y, sep, { sz: FZ, cls: 'qm-s' }); x += w + 7;
      }
      const x0 = x;
      if (sp.coef !== 1) { const t = String(sp.coef); d.tx(x, Y, t, { sz: FZ, anchor: 'start', cls: 'qm-s' }); x += tw(t, FZ, 0.95) + 1.5; }
      const xf = x, oxs = oxPorAparicion(sp.id); let ei = 0;
      fichas(sp.id).forEach(f => {
        if (f.t === 'el') { const w = tw(f.s, FZ, 0.95); d.tx(x + w / 2, Y, f.s, { sz: FZ, cls: 'qm-s', w }); occ.push({ sp: sp.id, lado: sp.lado, k, el: f.s, ox: oxs[ei++], x: x + w / 2 }); x += w + 0.5; }
        else if (f.t === 'sub') { const w = tw(f.s, SZ, 0.95); d.tx(x - 0.5, Y + 4.5, f.s, { sz: SZ, anchor: 'start', cls: 'qm-s', w }); x += w; }
        else if (f.t === 'q') { const w = tw(f.s, SZ); d.tx(x, Y - 8, f.s, { sz: SZ, anchor: 'start', cls: 'qm-s' }); x += w + 1; }
        else { const w = tw(f.s, FZ); d.tx(x, Y, f.s, { sz: FZ, anchor: 'start', cls: 'qm-s' }); x += w; }
      });
      cent.push({ k, id: sp.id, lado: sp.lado, x: (xf + x) / 2, x0, x1: x });
    });
    // Qué apariciones cambian
    const marca = (lista, cls) => lista.forEach(o => {
      const a = occ.find(z => z.lado === 'r' && z.sp === o.sp && z.el === o.el && Math.abs(z.ox - o.de) < 1e-9);
      const b = occ.find(z => z.lado === 'p' && z.sp === o.prod && z.el === o.el && Math.abs(z.ox - o.a) < 1e-9);
      if (!a || !b) throw new Error('Redox: no se encontró ' + o.el + ' en ' + o.sp + ' o ' + o.prod);
      a.cls = a.cls || cls; b.cls = b.cls || cls; o.xa = a.x; o.xb = b.x;
    });
    marca(R.oxidaciones, 'qm-ox'); marca(R.reducciones, 'qm-red');
    // Números de oxidación sobre cada elemento (suben un renglón si se tocan)
    let ult = -Infinity, nOx = 0;
    occ.forEach(o => {
      const t = oxTxt(o.ox), w = tw(t, 10.5, 0.95); let yy = OXY;
      if (o.x - w / 2 < ult + 3) yy = OXY - 11;
      d.tx(o.x, yy, t, { sz: 10.5, cls: 'qm-oxn ' + (o.cls || 'qm-soft') + (o.cls ? ' qm-b6' : '') });
      if (yy === OXY) ult = o.x + w / 2; nOx++;
    });
    const altoOx = occ.some((o, i) => i && o.x - tw(oxTxt(o.ox), 10.5, 0.95) / 2 < occ[i - 1].x + tw(oxTxt(occ[i - 1].ox), 10.5, 0.95) / 2 + 3) ? 11 : 0;
    // Corchetes: oxidación arriba, reducción abajo
    const W0 = d.bb[0], W1 = d.bb[2];
    const ocup = [];
    const corchete = (o, k, arriba) => {
      const cls = arriba ? 'qm-ox' : 'qm-red';
      const ya = arriba ? OXY - 13 - altoOx : Y + 9, yl = arriba ? ya - 14 - k * 30 : ya + 14 + k * 30;
      d.path(`M${f1(o.xa)},${f1(ya)} V${f1(yl)} H${f1(o.xb)} V${f1(ya + (arriba ? -7 : 7))}`, [[o.xa, ya], [o.xb, yl]], 'qm-brk ' + cls);
      cabeza(d, o.xb, ya, arriba ? Math.PI / 2 : -Math.PI / 2, 'qm-brkh ' + cls, 7);
      const n = Math.round(o.e / o.ePorAtomo), et = String(o.ePorAtomo).replace('.', ',');
      const lab = (arriba ? 'se oxida: pierde ' : 'se reduce: gana ') + et + ' e⁻' + (n > 1 ? ' × ' + n + ' = ' + String(o.e).replace('.', ',') + ' e⁻' : '');
      const w = tw(lab, 11); let cx = (o.xa + o.xb) / 2; cx = Math.max(W0 + w / 2, Math.min(W1 - w / 2, cx));
      if (!arriba) ocup.push([Math.min(o.xa, o.xb, cx - w / 2) - 6, Math.max(o.xa, o.xb, cx + w / 2) + 6]);
      d.tx(cx, arriba ? yl - 5 : yl + 13, lab, { sz: 11, cls: cls + ' qm-b6' });
      return arriba ? yl - 5 : yl + 13;
    };
    R.oxidaciones.forEach((o, k) => corchete(o, k, true));
    let yb = Y + 10; R.reducciones.forEach((o, k) => { yb = corchete(o, k, false); });
    // Agentes (debajo de cada reactivo)
    const red = [...new Set(R.oxidaciones.map(o => o.sp))], oxd = [...new Set(R.reducciones.map(o => o.sp))];
    const etq = cent.filter(c => c.lado === 'r').map(c => {
      const r1 = red.includes(c.id), o1 = oxd.includes(c.id);
      if (!r1 && !o1) return null;
      return { x: c.x, l1: r1 && o1 ? 'agente oxidante' : 'agente', l2: r1 && o1 ? 'y reductor' : r1 ? 'reductor' : 'oxidante', cls: r1 && o1 ? 'qm-ag' : r1 ? 'qm-ox' : 'qm-red' };
    }).filter(Boolean);
    let yA = yb + 22, ultX = -Infinity, nivel = 0;
    etq.forEach(e => {
      const w = Math.max(tw(e.l1, 11), tw(e.l2, 11));
      nivel = e.x - w / 2 < ultX + 4 ? nivel + 1 : 0;
      const yy = yA + nivel * 28, x2 = Math.max(W0 + w / 2, Math.min(W1 - w / 2, e.x));
      // La guía sale de la fórmula, salvo que un corchete de reducción pase por ahí.
      const libre = !ocup.some(([a, b]) => e.x > a && e.x < b);
      d.ln(e.x, libre ? Y + 9 : yb + 6, e.x, yy - 11, 'qm-lead');
      d.tx(x2, yy, e.l1, { sz: 11, cls: e.cls + ' qm-b6' }); d.tx(x2, yy + 13, e.l2, { sz: 11, cls: e.cls + ' qm-b6' });
      ultX = x2 + w / 2;
    });
    const eqTxt = sps.map((sp, k) => (k && sp.lado === 'p' && sps[k - 1].lado === 'r' ? (rx.rev ? ' ⇌ ' : ' → ') : k ? ' + ' : '') + (sp.coef !== 1 ? sp.coef + ' ' : '') + uni(sp.id)).join('');
    const pr = (o, v) => o.el + ' ' + oxTxt(o.de) + ' → ' + oxTxt(o.a) + ' en ' + uni(o.prod) + ' (' + v + ' ' + String(o.ePorAtomo).replace('.', ',') + ' e⁻ por átomo)';
    const alt = 'Reacción redox ' + eqTxt + ', con el número de oxidación sobre cada elemento. Se oxida: ' + R.oxidaciones.map(o => pr(o, 'pierde')).join('; ') +
      '. Se reduce: ' + R.reducciones.map(o => pr(o, 'gana')).join('; ') + '. Agente reductor: ' + red.map(uni).join(', ') + '; agente oxidante: ' + oxd.map(uni).join(', ') +
      '. Electrones transferidos: ' + String(R.e).replace('.', ',') + '.';
    const r = fin(d, alt);
    r.nOx = nOx;
    return r;
  };

  W.RQUI_MOL = { uni, render3d, lewisPos, formula: formulaIonica, oxPorAparicion, datos3D: id => datos3D(id, molRec(id)) };
  if (typeof module !== 'undefined' && module.exports) module.exports = W.RQUI_MOL;
})();
