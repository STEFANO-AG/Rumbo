/* Rumbo · Motor de Física
 * - Números con coma decimal y cantidades con unidad, listos para KaTeX.
 * - L.tex(): convierte un texto con $...$ (en línea) y $$...$$ (aparte) en HTML con KaTeX.
 * - L.sol(): solución "como un profesor en la pizarra": datos, incógnita, principio, pasos alineados,
 *   resultado recuadrado y verificación.
 * - L.fig(): figuras SVG hechas con los mismos números del ejercicio (DCL, plano inclinado, proyectil,
 *   MCU, satélite, choques, barras de energía, gráficas, vectores, cuerdas, ascensor, poleas…).
 * Colores con significado fijo: fuerzas en rojo, velocidades en azul, aceleraciones en verde y
 * componentes en línea punteada (ver .fig en style.css, con versión clara y oscura).
 */
(function () {
  'use strict';
  const L = window.RFIS = {};
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  L.esc = esc;

  // ---------- Números ----------
  const round = (x, d) => { const p = Math.pow(10, d); return Math.round((x + Number.EPSILON * Math.sign(x)) * p) / p; };
  L.round = round;
  const raw = (x, d) => (d == null ? String(round(x, 4)) : round(x, d).toFixed(d));
  // Número para LaTeX: coma decimal {,} y espacio fino de miles desde 10 000.
  L.n = (x, d) => {
    let s = raw(x, d); const neg = s[0] === '-'; if (neg) s = s.slice(1);
    let [i, f] = s.split('.');
    if (i.length > 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
    return (neg ? '-' : '') + i + (f ? '{,}' + f : '');
  };
  // Número para texto normal: coma decimal y signo menos tipográfico.
  L.t = (x, d) => { let s = raw(x, d); const neg = s[0] === '-'; if (neg) s = s.slice(1); let [i, f] = s.split('.'); if (i.length > 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, ' '); return (neg ? '−' : '') + i + (f ? ',' + f : ''); };
  // Cantidad con unidad (LaTeX): 9{,}8\un{m/s^2}
  L.u = (x, u, d) => L.n(x, d) + (u ? '\\un{' + u + '}' : '');
  // Notación científica con "sig" cifras significativas: 6{,}7\times 10^{-11}
  L.sci = (x, sig) => {
    sig = sig || 2; if (x === 0) return '0';
    let e = Math.floor(Math.log10(Math.abs(x))), m = round(x / Math.pow(10, e), sig - 1);
    if (Math.abs(m) >= 10) { m = round(m / 10, sig - 1); e++; }
    return L.n(m, sig - 1) + (e === 0 ? '' : '\\times 10^{' + e + '}');
  };
  L.sciu = (x, u, sig) => L.sci(x, sig) + (u ? '\\un{' + u + '}' : '');
  // Redondeo a cifras significativas (para preguntas de cifras significativas).
  L.sig = (x, s) => { if (x === 0) return 0; const e = Math.floor(Math.log10(Math.abs(x))); return round(x, s - 1 - e); };
  L.decsFor = (x, s) => { const e = Math.floor(Math.log10(Math.abs(x))); return Math.max(0, s - 1 - e); };

  // ---------- Opciones de respuesta ----------
  // ans: respuesta correcta; dis: distractores (número o {v, mis}); u: unidad; d: decimales;
  // f: función de formato opcional (por ejemplo notación científica).
  // Descarta distractores repetidos o a menos de 2 % de la respuesta (con respuesta abierta serían "correctos").
  // Devuelve null si no quedan 4 opciones: el generador se vuelve a intentar con otros números.
  L.opts = (ans, dis, u, d, f, nOpt) => {
    nOpt = nOpt || 4;
    const fmt = f || (v => L.u(v, u, d));
    const out = [{ t: '$' + fmt(ans) + '$', v: ans }], seen = new Set([out[0].t]);
    for (const x of dis) {
      const o = typeof x === 'object' ? x : { v: x };
      if (!isFinite(o.v)) continue;
      const t = '$' + fmt(o.v) + '$';
      if (seen.has(t)) continue;
      if (Math.abs(o.v - ans) <= 0.02 * Math.abs(ans) + 1e-12) continue;
      seen.add(t); out.push({ t, v: o.v, mis: o.mis });
      if (out.length === nOpt) break;
    }
    return out.length === nOpt ? out : null;
  };

  // ---------- KaTeX ----------
  const MACROS = { '\\un': '\\ \\mathrm{#1}', '\\uf': '\\ \\dfrac{\\mathrm{#1}}{\\mathrm{#2}}', '\\sen': '\\operatorname{sen}' };
  const cache = new Map();
  // Solo se confía en \htmlClass (clases CSS como .qrel para resaltar la relación molar) y en \htmlData con un
  // único dato «g» (las burbujas de símbolos de mat-expl.js; KaTeX ≥ 0.16.21). Nada de \href, \url, \htmlId ni
  // \htmlStyle. La clase solo admite letras, cifras, guiones y espacios; «g», minúsculas, guiones y letras A–Z.
  const TRUST = c => !!c && ((c.command === '\\htmlClass' && /^[A-Za-z][\w -]*$/.test(String(c.class || ''))) ||
    (c.command === '\\htmlData' && !!c.attributes && Object.keys(c.attributes).join() === 'data-g' && /^[a-z-]+(:[A-Z]{1,3})?$/.test(String(c.attributes['data-g']))));
  let warned = false;
  function km(src, display) {
    // En los simulacros PAA los decimales van con punto (como en su cuadrícula) y las coordenadas con coma.
    if (L.dot) src = src.replace(/\{,\}/g, '.').replace(/;\\ /g, ',\\ ');
    const k = (display ? 'D' : 'I') + src;
    if (cache.has(k)) return cache.get(k);
    let h;
    // Subíndices que son palabras (neta, máx, total…) van en letra recta, como en los libros.
    src = src.replace(/_\{([a-záéíóúñ]{2,})\}/g, (m, w) => /^[xyz]+$/.test(w) ? m : `_{\\text{${w}}}`);
    if (!window.katex) {
      if (!warned) { warned = true; console.warn('Rumbo: falta katex.min.js en index.html; las fórmulas se ven como texto.'); }
      h = `<code class="tex-raw">${esc(src)}</code>`;
    } else {
      try { h = window.katex.renderToString(src, { displayMode: !!display, throwOnError: false, macros: Object.assign({}, MACROS), strict: 'ignore', output: 'htmlAndMathml', trust: TRUST }); }
      catch (e) { h = `<code class="tex-raw">${esc(src)}</code>`; }
    }
    if (cache.size > 4000) cache.clear();
    cache.set(k, h); return h;
  }
  L.km = km;
  L.MACROS = MACROS;
  // Texto con $...$ y $$...$$. Con html = true, el texto fuera de las fórmulas es HTML (lecciones).
  L.tex = (s, html) => String(s == null ? '' : s).split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/).map(part => {
    if (/^\$\$[\s\S]+\$\$$/.test(part)) return `<span class="tex-d">${km(part.slice(2, -2), true)}</span>`;
    if (/^\$[^$]+\$$/.test(part)) return km(part.slice(1, -1), false);
    if (L.dot) part = part.replace(/(\d),(\d)/g, '$1.$2');
    return html ? part : esc(part);
  }).join('');

  // ---------- Solución tipo pizarra ----------
  // Alinea cada renglón de un desarrollo en su primer signo = (o ≈) fuera de llaves, como en la pizarra.
  function amp(line) {
    if (line.includes('&')) return line;
    let d = 0;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (c === '{') d++; else if (c === '}') d--;
      else if (d === 0 && c === '=') return line.slice(0, i) + '&' + line.slice(i);
      else if (d === 0 && line.startsWith('\\approx', i)) return line.slice(0, i) + '&' + line.slice(i);
    }
    return '&' + line;
  }
  L.amp = amp;
  L.sol = s => {
    // Química: solución tipo pizarra propia (datos, ecuación balanceada, masas molares, factores en cadena, tabla I/C/F…).
    if (s && typeof s === 'object' && s.qsol && window.RQUI && typeof window.RQUI.sol === 'function') return window.RQUI.sol(s);
    if (!s) return '';
    // Matemática, formato 2 (mat-expl.js): sin la opción elegida (para eso app.js usa msol con sel).
    if (typeof s === 'object' && s.v === 2 && window.RMAT && window.RMAT.expl) return window.RMAT.expl(s);
    if (typeof s === 'object' && !s.qsol && (s.piden != null || s.estrategia != null) && window.RMAT) return window.RMAT.sol(s);
    if (typeof s === 'string') return L.tex(s);
    let h = '<div class="sol">';
    if (s.datos && s.datos.length) h += `<div class="sol-row"><b>Datos:</b><span class="sol-datos">${s.datos.map(d => `<span>${km(d)}</span>`).join('')}</span></div>`;
    if (s.incog) h += `<div class="sol-row"><b>Incógnita:</b> ${km(s.incog)}</div>`;
    if (s.fig) h += L.fig(s.fig);
    if (s.principio) h += `<p class="sol-p"><b>Principio:</b> ${L.tex(s.principio)}</p>`;
    (s.pasos || []).forEach(b => { h += `<div class="tex-d">${km('\\begin{aligned}' + b.flatMap(x => String(x).split('\\\\')).map(amp).join('\\\\') + '\\end{aligned}', true)}</div>`; });
    if (s.res) h += `<div class="tex-d sol-res">${km('\\boxed{' + s.res + '}', true)}</div>`;
    if (s.verif) h += `<p class="sol-p"><b>Verificación:</b> ${L.tex(s.verif)}</p>`;
    return h + '</div>';
  };

  // ---------- Figuras SVG ----------
  const D2R = Math.PI / 180;
  const f1 = x => Math.round(x * 10) / 10;
  let uses;   // categorías de color usadas en la figura (para la leyenda)
  function arrow(x1, y1, x2, y2, c, dash) {
    const cls = 'fa-' + (c || 'I'); uses.add(dash ? 'C' : c || 'I');
    const ang = Math.atan2(y2 - y1, x2 - x1), hl = 8, hw = 4;
    const bx = x2 - hl * Math.cos(ang), by = y2 - hl * Math.sin(ang);
    const p = [[x2, y2], [bx + hw * Math.sin(ang), by - hw * Math.cos(ang)], [bx - hw * Math.sin(ang), by + hw * Math.cos(ang)]].map(q => f1(q[0]) + ',' + f1(q[1])).join(' ');
    return `<line class="${cls}${dash ? ' dash' : ''}" x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(bx)}" y2="${f1(by)}"/><polygon class="${cls} head" points="${p}"/>`;
  }
  // Etiqueta: "N", "mg", "f_k", "v_0", "T_1", "h_{máx}". vec = flecha encima (vector).
  function lab(x, y, txt, o) {
    o = o || {};
    const anchor = o.anchor || 'middle', cls = o.c ? ' fl-' + o.c : '';
    const m = String(txt).match(/^([^_]*)(?:_\{?([^}]*)\}?)?$/), base = m ? m[1] : String(txt), sb = m && m[2] ? m[2] : '';
    const ital = o.up ? '' : ' font-style="italic"';
    let t = `<text class="fl${cls}" x="${f1(x)}" y="${f1(y)}" text-anchor="${anchor}"><tspan${ital}>${esc(base)}</tspan>${sb ? `<tspan class="fsub" dy="4">${esc(sb)}</tspan>` : ''}</text>`;
    if (o.vec) {
      const w = base.length * 7.2 + (sb ? sb.length * 4.5 : 0);
      let x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x, x1 = x0 + base.length * 7.2;
      if (base === 'mg') x0 = x0 + 10;  // en m g la flecha va solo sobre g
      t += `<line class="fl-vec${cls}" x1="${f1(x0)}" y1="${f1(y - 14)}" x2="${f1(x1 - 1)}" y2="${f1(y - 14)}"/><polygon class="fl-vech${cls}" points="${f1(x1 + 2)},${f1(y - 14)} ${f1(x1 - 3)},${f1(y - 16.5)} ${f1(x1 - 3)},${f1(y - 11.5)}"/>`;
    }
    return t;
  }
  const txt = (x, y, s, o) => `<text class="fl${o && o.c ? ' fl-' + o.c : ''}" x="${f1(x)}" y="${f1(y)}" text-anchor="${(o && o.anchor) || 'middle'}"${o && o.small ? ' font-size="11"' : ''}>${esc(s)}</text>`;
  // Texto con subíndices de verdad: "mgh_A" o "E_p (J)".
  const rtxt = (x, y, t, o) => `<text class="fl" x="${f1(x)}" y="${f1(y)}" text-anchor="${(o && o.anchor) || 'middle'}"${o && o.small ? ' font-size="11"' : ''}>${esc(t).replace(/_([A-Za-z0-9]+)/g, '<tspan class="fsub" dy="3">$1</tspan><tspan dy="-3">\u200a</tspan>')}</text>`;
  function hatch(x1, y1, x2, y2, side) {
    // Superficie con rayado (suelo, pared o techo). side: lado donde va el rayado (1 o −1).
    side = side || 1;
    const len = Math.hypot(x2 - x1, y2 - y1), n = Math.max(2, Math.floor(len / 10)), ux = (x2 - x1) / len, uy = (y2 - y1) / len;
    const nx = -uy * side, ny = ux * side;
    let h = `<line class="fsurf" x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}"/>`;
    for (let i = 0; i <= n; i++) { const px = x1 + ux * len * i / n, py = y1 + uy * len * i / n; h += `<line class="fhatch" x1="${f1(px)}" y1="${f1(py)}" x2="${f1(px + nx * 7 - ux * 6)}" y2="${f1(py + ny * 7 - uy * 6)}"/>`; }
    return h;
  }
  function arc(cx, cy, r, a1, a2, label, lr) {
    // Arco de ángulo (grados, sentido matemático: antihorario, y hacia arriba).
    const p = a => [cx + r * Math.cos(a * D2R), cy - r * Math.sin(a * D2R)];
    const [x1, y1] = p(a1), [x2, y2] = p(a2), large = Math.abs(a2 - a1) > 180 ? 1 : 0, sweep = a2 > a1 ? 0 : 1;
    let h = `<path class="farc" d="M${f1(x1)},${f1(y1)} A${r},${r} 0 ${large} ${sweep} ${f1(x2)},${f1(y2)}"/>`;
    if (label) { const am = (a1 + a2) / 2, R2 = lr || r + 12; h += txt(cx + R2 * Math.cos(am * D2R), cy - R2 * Math.sin(am * D2R) + 4, label, { small: true }); }
    return h;
  }
  function dim(x1, y1, x2, y2, label, off) {
    // Cota: línea con dos topes y el valor en el medio.
    off = off || 0;
    const ang = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(ang), ny = Math.cos(ang);
    const a = [x1 + nx * off, y1 + ny * off], b = [x2 + nx * off, y2 + ny * off];
    const tk = (q) => `<line class="fdim" x1="${f1(q[0] - nx * 4)}" y1="${f1(q[1] - ny * 4)}" x2="${f1(q[0] + nx * 4)}" y2="${f1(q[1] + ny * 4)}"/>`;
    const mx = (a[0] + b[0]) / 2 + nx * 11, my = (a[1] + b[1]) / 2 + ny * 11 + 4;
    return `<line class="fdim" x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}"/>${tk(a)}${tk(b)}${lab(mx, my, label)}`;
  }
  const boxR = (cx, cy, w, h, rot, label) => `<g transform="rotate(${f1(-(rot || 0))} ${f1(cx)} ${f1(cy)})"><rect class="fbody" x="${f1(cx - w / 2)}" y="${f1(cy - h / 2)}" width="${w}" height="${h}" rx="2"/>${label ? `<text class="fl" x="${f1(cx)}" y="${f1(cy + 4)}" text-anchor="middle" font-style="italic">${esc(label)}</text>` : ''}</g>`;
  // Flecha de fuerza (o v, a) desde (cx, cy) con ángulo a (grados, 0 = derecha, 90 = arriba) y largo len.
  function force(cx, cy, a, len, l, c, o) {
    const x2 = cx + len * Math.cos(a * D2R), y2 = cy - len * Math.sin(a * D2R);
    const lx = cx + (len + 14) * Math.cos(a * D2R), ly = cy - (len + 14) * Math.sin(a * D2R) + 5;
    return arrow(cx, cy, x2, y2, c || 'F', o && o.dash) + (l ? lab(lx, ly, l, { vec: !(o && o.novec), c: c || 'F', anchor: Math.cos(a * D2R) > 0.35 ? 'start' : Math.cos(a * D2R) < -0.35 ? 'end' : 'middle' }) : '');
  }
  const LEG = { F: 'Fuerza', V: 'Velocidad', A: 'Aceleración', C: 'Componente' };

  const K = {};
  // Diagrama de cuerpo libre. fuerzas: [{a, m (0–1), l, c}], ejes: {rot}, arcos: [{a1, a2, l}], cuerpo: 'caja' | 'punto'
  K.dcl = s => {
    const cx = 160, cy = 110; let h = '';
    if (s.suelo) h += hatch(90, cy + 15, 230, cy + 15, -1);
    if (s.ejes) {
      const r = (s.ejes.rot || 0) * D2R, L2 = 95;
      [[0, 'x'], [90, 'y']].forEach(([d, n]) => { const a = r + d * D2R; h += `<line class="faxis" x1="${f1(cx - L2 * Math.cos(a))}" y1="${f1(cy + L2 * Math.sin(a))}" x2="${f1(cx + L2 * Math.cos(a))}" y2="${f1(cy - L2 * Math.sin(a))}"/>` + txt(cx + (L2 + 8) * Math.cos(a), cy - (L2 + 8) * Math.sin(a) + 4, n, { small: true }); });
    }
    h += s.cuerpo === 'punto' ? `<circle class="fbody" cx="${cx}" cy="${cy}" r="5"/>` : boxR(cx, cy, 34, 28, s.ejes ? s.ejes.rot : 0, s.m);
    (s.arcos || []).forEach(q => { h += arc(cx, cy, 26, q.a1, q.a2, q.l, 40); });
    (s.fuerzas || []).forEach(F => { h += force(cx, cy, F.a, 26 + 52 * (F.m == null ? 0.6 : F.m), F.l, F.c, F); });
    return { svg: h, w: 320, h: 220, alt: 'Diagrama de cuerpo libre con ' + (s.fuerzas || []).map(F => F.l.replace('_', ' ')).join(', ') };
  };
  // Plano inclinado. ang (grados), fuerzas: [{l, dir: 'N'|'mg'|'arriba'|'abajo', m}], polea, d, h, ejes
  K.plano = s => {
    const th = s.ang, t = Math.tan(th * D2R);
    // El plano crece hacia arriba si es empinado, para que el bloque y sus fuerzas se lean bien.
    let base = 230, hgt = base * t; if (hgt > 165) { hgt = 165; base = hgt / t; }
    const x0 = 40, y0 = Math.max(185, Math.round(hgt + 45)), A = [x0, y0], B = [x0 + base, y0], C = [x0 + base, y0 - hgt];
    let h = hatch(x0 - 15, y0, x0 + base + 25, y0, -1);
    h += `<polygon class="fslope" points="${A.join(',')} ${B.join(',')} ${f1(C[0])},${f1(C[1])}"/>`;
    h += arc(A[0], A[1], 30, 0, th, s.angLabel || (th + '°'), 46);
    const fr = s.pos == null ? (th >= 45 ? 0.68 : 0.55) : s.pos, ux = Math.cos(th * D2R), uy = Math.sin(th * D2R);
    const px = A[0] + (C[0] - A[0]) * fr, py = A[1] + (C[1] - A[1]) * fr;
    const bx = px - uy * 15, by = py - ux * 15;   // centro del bloque, sobre el plano
    h += boxR(bx, by, 34, 28, th, s.m);
    if (s.polea) {
      const pc = [C[0] + 4, C[1] - 8];
      h += `<line class="frope" x1="${f1(bx + ux * 17)}" y1="${f1(by - uy * 17)}" x2="${f1(pc[0] - 6)}" y2="${f1(pc[1] - 6)}"/>`;
      h += `<circle class="fpulley" cx="${f1(pc[0])}" cy="${f1(pc[1])}" r="9"/><circle class="faxle" cx="${f1(pc[0])}" cy="${f1(pc[1])}" r="2"/>`;
      h += `<line class="frope" x1="${f1(pc[0] + 9)}" y1="${f1(pc[1])}" x2="${f1(pc[0] + 9)}" y2="${f1(pc[1] + 55)}"/>` + boxR(pc[0] + 9, pc[1] + 70, 26, 26, 0, s.polea.m || 'm₂');
    }
    if (s.ejes) {
      h += `<line class="faxis" x1="${f1(bx - ux * 60)}" y1="${f1(by + uy * 60)}" x2="${f1(bx + ux * 60)}" y2="${f1(by - uy * 60)}"/>` + txt(bx + ux * 70 + uy * 9, by - uy * 70 + ux * 9 + 4, 'x', { small: true });
      h += `<line class="faxis" x1="${f1(bx + uy * 0)}" y1="${f1(by)}" x2="${f1(bx - uy * 55)}" y2="${f1(by - ux * 55)}"/>` + txt(bx - uy * 62 - ux * 10, by - ux * 62 + uy * 10 + 4, 'y', { small: true });
    }
    const dirA = { N: th + 90, mg: 270, arriba: th, abajo: th + 180, hor: 0 };
    (s.fuerzas || []).forEach(F => { h += force(bx, by, dirA[F.dir] != null ? dirA[F.dir] : F.a, 24 + 46 * (F.m == null ? 0.6 : F.m), F.l, F.c || 'F'); });
    if (s.d) h += dim(A[0], A[1], C[0], C[1], s.d, -26);
    if (s.h) h += dim(B[0] + 16, B[1], C[0] + 16, C[1], s.h, 0);
    return { svg: h, w: 320, h: y0 + 25, alt: `Plano inclinado de ${th}°` + (s.fuerzas ? ' con ' + s.fuerzas.map(F => F.l.replace('_', ' ')).join(', ') : '') + (s.polea ? ', polea y bloque colgante' : '') };
  };
  // Proyectil. v0, ang (grados; 0 = horizontal), h0 (altura inicial), g. Marca h_máx y alcance R.
  K.proy = s => {
    const g = s.g || 10, vx = s.v0 * Math.cos(s.ang * D2R), vy = s.v0 * Math.sin(s.ang * D2R), h0 = s.h0 || 0;
    const T = (vy + Math.sqrt(vy * vy + 2 * g * h0)) / g, R = vx * T, H = h0 + vy * vy / (2 * g);
    let sc = Math.min(250 / R, 140 / H), sx = sc, sy = sc, noScale = false;
    if (H * sc < 40) { sy = 40 / H; noScale = true; }
    if (R * sc < 60) { sx = 60 / R; noScale = true; }
    const ox = 40, oy = 190, X = x => ox + x * sx, Y = y => oy - y * sy;
    let h = hatch(ox - 25, oy, ox + R * sx + 30, oy, -1);
    if (h0 > 0) h += `<rect class="fcliff" x="${ox - 25}" y="${f1(Y(h0))}" width="25" height="${f1(h0 * sy)}"/>` + hatch(ox - 25, Y(h0), ox, Y(h0), -1);
    let d = ''; for (let i = 0; i <= 40; i++) { const t = T * i / 40; d += (i ? ' L' : 'M') + f1(X(vx * t)) + ',' + f1(Y(h0 + vy * t - g * t * t / 2)); }
    h += `<path class="ftraj" d="${d}"/>`;
    h += `<circle class="fbody" cx="${ox}" cy="${f1(Y(h0))}" r="4.5"/>`;
    const L2 = 52, a = Math.atan2(vy * sy, vx * sx);
    if (s.ang > 0) {
      h += arrow(ox, Y(h0), ox + L2 * Math.cos(a), Y(h0) - L2 * Math.sin(a), 'V') + lab(ox + L2 * Math.cos(a) + 4, Y(h0) - L2 * Math.sin(a) - 6, 'v_0', { vec: true, c: 'V', anchor: 'start' });
      h += arrow(ox, Y(h0), ox + L2 * Math.cos(a), Y(h0), 'V', true) + arrow(ox, Y(h0), ox, Y(h0) - L2 * Math.sin(a), 'V', true);
      h += arc(ox, Y(h0), 22, 0, s.ang, s.ang + '°', 36);
    } else h += arrow(ox, Y(h0), ox + 45, Y(h0), 'V') + lab(ox + 50, Y(h0) - 8, 'v_0', { vec: true, c: 'V', anchor: 'start' });
    if (s.marcas !== false) {
      if (s.ang > 0) { const tx = vx * vy / g; h += `<line class="fdim" x1="${f1(X(tx))}" y1="${oy}" x2="${f1(X(tx))}" y2="${f1(Y(H))}" stroke-dasharray="3 3"/>` + lab(X(tx) + 6, (oy + Y(H)) / 2, 'h_máx', { anchor: 'start' }); }
      if (h0 > 0) h += dim(ox - 25, oy, ox - 25, Y(h0), 'h', 14);
      h += dim(ox, oy + 14, X(R), oy + 14, s.ang > 0 ? 'R' : 'x', 0);
    }
    return { svg: h, w: 320, h: 225, noScale, alt: s.ang > 0 ? `Proyectil lanzado a ${s.ang}° con trayectoria parabólica, altura máxima y alcance marcados` : 'Lanzamiento horizontal desde una altura, con trayectoria parabólica' };
  };
  // Movimiento circular: radio, velocidad tangente y aceleración centrípeta (y fuerza si se pide).
  K.mcu = s => {
    const cx = 150, cy = 110, r = 72, a = 35 * D2R, px = cx + r * Math.cos(a), py = cy - r * Math.sin(a);
    let h = `<circle class="forbit" cx="${cx}" cy="${cy}" r="${r}"/><circle class="faxle" cx="${cx}" cy="${cy}" r="2.5"/>`;
    h += `<line class="${s.cuerda ? 'frope' : 'fdim'}" x1="${cx}" y1="${cy}" x2="${f1(px)}" y2="${f1(py)}"/>` + lab((cx + px) / 2 - 8, (cy + py) / 2 + 14, s.r || 'r');
    h += `<circle class="fbody" cx="${f1(px)}" cy="${f1(py)}" r="6"/>`;
    const tx = -Math.sin(a), ty = -Math.cos(a);
    h += arrow(px, py, px + 50 * tx, py + 50 * ty, 'V') + lab(px + 56 * tx, py + 56 * ty - 4, 'v', { vec: true, c: 'V' });
    h += arrow(px, py, px + (cx - px) * 0.55, py + (cy - py) * 0.55, 'A') + lab(px + (cx - px) * 0.62 + 10, py + (cy - py) * 0.62 - 10, 'a_c', { vec: true, c: 'A' });
    if (s.F) h += arrow(px, py, px + (cx - px) * 0.35, py + (cy - py) * 0.35 + 22, 'F') + lab(px + (cx - px) * 0.35 + 12, py + (cy - py) * 0.35 + 36, s.F, { vec: true, c: 'F', anchor: 'start' });
    return { svg: h, w: 300, h: 220, alt: 'Movimiento circular: radio, velocidad tangente a la circunferencia y aceleración centrípeta hacia el centro' };
  };
  // Satélite en órbita circular alrededor de la Tierra.
  K.sat = s => {
    const cx = 140, cy = 112, R = 46, r = 88, a = 40 * D2R, px = cx + r * Math.cos(a), py = cy - r * Math.sin(a);
    let h = `<circle class="fearth" cx="${cx}" cy="${cy}" r="${R}"/>` + txt(cx, cy + 4, 'Tierra', { small: true });
    h += `<circle class="forbit" cx="${cx}" cy="${cy}" r="${r}"/>`;
    h += `<line class="fdim" x1="${cx}" y1="${cy}" x2="${f1(px)}" y2="${f1(py)}"/>` + lab(cx + r * 0.62 * Math.cos(a) - 18, cy - r * 0.62 * Math.sin(a) - 4, s.rl || 'r = R_T + h');
    h += `<circle class="fbody" cx="${f1(px)}" cy="${f1(py)}" r="6"/>`;
    const tx = -Math.sin(a), ty = -Math.cos(a);
    h += arrow(px, py, px + 48 * tx, py + 48 * ty, 'V') + lab(px + 54 * tx - 4, py + 54 * ty - 4, 'v', { vec: true, c: 'V' });
    h += arrow(px, py, px + (cx - px) * 0.32, py + (cy - py) * 0.32, 'F') + lab(px + (cx - px) * 0.32 + 16, py + (cy - py) * 0.32 + 4, 'F_g', { vec: true, c: 'F', anchor: 'start' });
    const sx = cx + R * Math.cos(-20 * D2R), sy = cy - R * Math.sin(-20 * D2R), ox2 = cx + r * Math.cos(-20 * D2R), oy2 = cy - r * Math.sin(-20 * D2R);
    h += dim(sx, sy, ox2, oy2, 'h', 0);
    return { svg: h, w: 300, h: 224, alt: 'Satélite en órbita circular alrededor de la Tierra, con velocidad tangente y fuerza de gravedad hacia el centro' };
  };
  // Choque en una dimensión: paneles "Antes" y "Después". antes/despues: [{m: '2,0 kg', v: número | '?', l, dir}]
  K.choque = s => {
    let h = '';
    const panel = (y, title, objs) => {
      // Si algún cuerpo cuelga (péndulo balístico), no hay piso: se dibujan sus cuerdas y el techo.
      let g = txt(16, y - 52, title, { anchor: 'start' }) + (objs.some(o => o.cuelga) ? '' : hatch(10, y + 16, 310, y + 16, -1));
      const n = objs.length;
      objs.forEach((o, i) => {
        const x = n === 1 ? 160 : 100 + i * 120, w = Math.max(30 + Math.min(20, (o.w || 1) * 6), String(o.m || '').length * 6.2 + 10);
        if (o.cuelga) g += hatch(x - 26, y - 44, x + 26, y - 44, 1) + `<line class="frope" x1="${f1(x - 10)}" y1="${f1(y - 44)}" x2="${f1(x - 10)}" y2="${f1(y - 15)}"/><line class="frope" x1="${f1(x + 10)}" y1="${f1(y - 44)}" x2="${f1(x + 10)}" y2="${f1(y - 15)}"/>`;
        g += boxR(x, y, w, 30, 0, '') + txt(x, y + 5, o.m, { small: true });
        const dir = o.v === '?' ? (o.dir || 1) : Math.sign(o.v);
        if (o.v === 0) g += txt(x, o.cuelga ? y + 30 : y - 24, 'en reposo', { small: true });
        else { const len = o.v === '?' ? 36 : 24 + Math.min(36, Math.abs(o.v) * 6); g += arrow(x + dir * (w / 2 - 4), y - 24, x + dir * (w / 2 - 4 + len), y - 24, 'V') + lab(x + dir * (w / 2 + len / 2), y - 32, o.l || 'v', { vec: true, c: 'V' }); }
      });
      return g;
    };
    h += panel(80, 'Antes', s.antes) + `<line class="fsep" x1="8" y1="112" x2="312" y2="112"/>` + panel(178, 'Después', s.despues);
    return { svg: h, w: 320, h: 210, alt: 'Choque en una dimensión: antes y después, con masas y velocidades' };
  };
  // Barras de energía (estado inicial y final). ini/fin: {Ec, Ep, Ee, W} en joules.
  K.barras = s => {
    const keys = [['Ec', 'E_c'], ['Ep', 'E_p'], ['Ee', 'E_e'], ['W', 'W_f']].filter(([k]) => (s.ini && s.ini[k] != null) || (s.fin && s.fin[k] != null));
    const vals = [].concat(...['ini', 'fin'].map(g => keys.map(([k]) => (s[g] && s[g][k]) || 0)));
    const mx = Math.max(1, ...vals), H = 120, base = 170, bw = 22, gap = keys.length <= 2 ? 26 : 8;
    const rich = (x, y, t) => rtxt(x, y, t, { small: true });
    let h = `<line class="fsurf" x1="20" y1="${base}" x2="300" y2="${base}"/>`;
    [['ini', 'Inicial', 30], ['fin', 'Final', 170]].forEach(([g, name, x0]) => {
      h += txt(x0 + (keys.length * (bw + gap) - gap) / 2, base + 36, name, { small: true });
      keys.forEach(([k, lk], i) => {
        const v = (s[g] && s[g][k]) || 0, hh = v / mx * H, x = x0 + i * (bw + gap);
        h += `<rect class="fbar fbar-${k}" x="${x}" y="${f1(base - hh)}" width="${bw}" height="${f1(Math.max(hh, 0.5))}"/>` + lab(x + bw / 2, base + 16, lk) + rich(x + bw / 2, base - hh - 5, s.txt && s.txt[g + k] != null ? s.txt[g + k] : (v ? L.t(v) : '0'));
      });
    });
    return { svg: h, w: 320, h: 215, alt: 'Gráfico de barras de energía, estado inicial y final' };
  };
  // Gráfica (x–t, v–t, a–t o F–t). pts: [[t, y], ...]; yl: 'v (m/s)'; area: [t1, t2]; pend: [t1, t2]
  K.graf = s => {
    const tmax = s.tmax || Math.max(...s.pts.map(p => p[0])), ys = s.pts.map(p => p[1]);
    const ymax = s.ymax != null ? s.ymax : Math.max(0, ...ys), ymin = s.ymin != null ? s.ymin : Math.min(0, ...ys);
    const ox = 52, ow = 238, top = 18, oh = 150, X = t => ox + t / tmax * ow, Y = y => top + (ymax - y) / (ymax - ymin || 1) * oh;
    const step = (span, n) => { const r = span / n, p = Math.pow(10, Math.floor(Math.log10(r))); return [1, 2, 2.5, 5, 10].map(k => k * p).find(k => k >= r) || r; };
    const ts = s.tstep || step(tmax, 8), yst = s.ystep || step(ymax - ymin, 6);
    let h = '';
    // Si los números del eje x no caben (por ejemplo 0,0025), se rotula una de cada k líneas.
    const tl = []; for (let t = 0; t <= tmax + 1e-9; t += ts) tl.push(t);
    const wMax = Math.max(...tl.map(t => L.t(+t.toPrecision(10)).length)) * 6 + 8, kk = Math.max(1, Math.ceil(wMax / (ts / tmax * ow)));
    tl.forEach((t, i) => { h += `<line class="fgrid" x1="${f1(X(t))}" y1="${top}" x2="${f1(X(t))}" y2="${top + oh}"/>` + (i % kk ? '' : txt(X(t), Y(Math.min(0, ymax)) + 15 > top + oh + 14 ? top + oh + 14 : Math.max(Y(0) + 14, top + 14), L.t(+t.toPrecision(10)), { small: true })); });
    for (let y = Math.ceil(ymin / yst) * yst; y <= ymax + 1e-9; y += yst) h += `<line class="fgrid" x1="${ox}" y1="${f1(Y(y))}" x2="${ox + ow}" y2="${f1(Y(y))}"/>` + txt(ox - 6, Y(y) + 4, L.t(y), { small: true, anchor: 'end' });
    h += `<line class="faxis2" x1="${ox}" y1="${f1(Y(0))}" x2="${ox + ow + 8}" y2="${f1(Y(0))}"/><line class="faxis2" x1="${ox}" y1="${top + oh}" x2="${ox}" y2="${top - 6}"/>`;
    if (s.area) {
      const [t1, t2] = s.area, inside = s.pts.filter(p => p[0] > t1 && p[0] < t2), at = t => { for (let i = 1; i < s.pts.length; i++) { const [a, b] = [s.pts[i - 1], s.pts[i]]; if (t >= a[0] && t <= b[0]) return a[1] + (b[1] - a[1]) * (t - a[0]) / ((b[0] - a[0]) || 1); } return 0; };
      const poly = [[t1, 0], [t1, at(t1)], ...inside, [t2, at(t2)], [t2, 0]];
      h += `<polygon class="farea" points="${poly.map(p => f1(X(p[0])) + ',' + f1(Y(p[1]))).join(' ')}"/>`;
    }
    if (!s.puntos) h += `<polyline class="fcurve" points="${s.pts.map(p => f1(X(p[0])) + ',' + f1(Y(p[1]))).join(' ')}"/>`;
    s.pts.forEach(p => { h += `<circle class="fdot" cx="${f1(X(p[0]))}" cy="${f1(Y(p[1]))}" r="2.5"/>`; });
    if (s.pend) {
      const [t1, t2] = s.pend, yA = s.pts.find(p => p[0] === t1), yB = s.pts.find(p => p[0] === t2);
      if (yA && yB) h += `<polyline class="fslopeline" points="${f1(X(t1))},${f1(Y(yA[1]))} ${f1(X(t2))},${f1(Y(yA[1]))} ${f1(X(t2))},${f1(Y(yB[1]))}"/>` + lab((X(t1) + X(t2)) / 2, Y(yA[1]) + 14 > Y(0) - 4 && Y(yA[1]) < Y(0) + 20 ? Y(yA[1]) - 6 : Y(yA[1]) + 14, s.dx || 'Δt', { up: true }) + lab(X(t2) + 6, (Y(yA[1]) + Y(yB[1])) / 2 + 4, s.dy || 'Δv', { anchor: 'start', up: true });
    }
    h += rtxt(ox + ow + 6, Y(0) - 6, s.xl || 't (s)', { anchor: 'end', small: true }) + rtxt(ox + 4, top - 8, s.yl, { anchor: 'start', small: true });
    return { svg: h, w: 320, h: 200, alt: `Gráfica ${String(s.yl || '').replace(/_/g, '')} contra ${s.xl ? String(s.xl).replace(/_/g, '') : 't (s), el tiempo'} con puntos ${s.pts.map(p => '(' + L.t(p[0]) + ', ' + L.t(p[1]) + ')').join(', ')}` };
  };
  // Vectores sobre cuadrícula. vs: [{x, y, l}] en unidades de cuadrícula; modo: 'cola' | 'paralelogramo'; res: etiqueta de la resultante
  K.vec = s => {
    const all = []; let px = 0, py = 0;
    s.vs.forEach(v => { if (s.modo === 'paralelogramo') all.push([0, 0], [v.x, v.y]); else { all.push([px, py]); px += v.x; py += v.y; all.push([px, py]); } });
    const rx = s.vs.reduce((a, v) => a + v.x, 0), ry = s.vs.reduce((a, v) => a + v.y, 0); all.push([rx, ry], [0, 0]);
    const minx = Math.min(...all.map(p => p[0])) - 1, maxx = Math.max(...all.map(p => p[0])) + 1, miny = Math.min(...all.map(p => p[1])) - 1, maxy = Math.max(...all.map(p => p[1])) + 1;
    const sc = Math.min(260 / (maxx - minx), 170 / (maxy - miny), 32), ox = 30 - minx * sc, oy = 24 + maxy * sc, X = x => ox + x * sc, Y = y => oy - y * sc;
    // El tamaño del dibujo se ajusta a los vectores: sin franjas vacías cuando todo está en una línea.
    const W = Math.round(Math.max(200, 60 + (maxx - minx) * sc)), H = Math.round(48 + (maxy - miny) * sc);
    let h = '';
    if (s.grid !== false) { for (let x = Math.ceil(minx); x <= maxx; x++) h += `<line class="fgrid" x1="${f1(X(x))}" y1="${f1(Y(miny))}" x2="${f1(X(x))}" y2="${f1(Y(maxy))}"/>`; for (let y = Math.ceil(miny); y <= maxy; y++) h += `<line class="fgrid" x1="${f1(X(minx))}" y1="${f1(Y(y))}" x2="${f1(X(maxx))}" y2="${f1(Y(y))}"/>`; }
    h += `<line class="faxis2" x1="${f1(X(minx))}" y1="${f1(Y(0))}" x2="${f1(X(maxx))}" y2="${f1(Y(0))}"/><line class="faxis2" x1="${f1(X(0))}" y1="${f1(Y(miny))}" x2="${f1(X(0))}" y2="${f1(Y(maxy))}"/>` + txt(X(maxx) - 2, Y(0) - 5, 'x', { small: true, anchor: 'end' }) + txt(X(0) + 6, Y(maxy) + 10, 'y', { small: true, anchor: 'start' });
    px = 0; py = 0;
    s.vs.forEach(v => {
      const x0 = s.modo === 'paralelogramo' ? 0 : px, y0 = s.modo === 'paralelogramo' ? 0 : py;
      h += arrow(X(x0), Y(y0), X(x0 + v.x), Y(y0 + v.y), s.c || 'F') + lab(X(x0 + v.x / 2) - 10 * Math.sign(v.y || 1), Y(y0 + v.y / 2) - 6, v.l, { vec: true, c: s.c || 'F' });
      px += v.x; py += v.y;
    });
    if (s.modo === 'paralelogramo' && s.vs.length === 2) { const [a, b] = s.vs; h += `<line class="fdim" stroke-dasharray="4 3" x1="${f1(X(a.x))}" y1="${f1(Y(a.y))}" x2="${f1(X(rx))}" y2="${f1(Y(ry))}"/><line class="fdim" stroke-dasharray="4 3" x1="${f1(X(b.x))}" y1="${f1(Y(b.y))}" x2="${f1(X(rx))}" y2="${f1(Y(ry))}"/>`; }
    if (s.res) h += `<g class="fres">${arrow(X(0), Y(0), X(rx), Y(ry), s.c || 'F')}</g>` + lab(X(rx / 2) + 14, Y(ry / 2) + 14, s.res, { vec: true, c: s.c || 'F', anchor: 'start' });
    return { svg: h, w: W, h: H, alt: 'Vectores dibujados ' + (s.modo === 'paralelogramo' ? 'con el método del paralelogramo' : 'punta con cola') + ' sobre una cuadrícula' };
  };
  // Cuerpo colgado de dos cuerdas. a1, a2: ángulos de cada cuerda con el techo (horizontal).
  K.cuerdas = s => {
    const kx = 160, ky = 95; let h = hatch(30, 25, 290, 25, 1);
    const p1 = [kx - 70 / Math.tan(s.a1 * D2R), 25], p2 = [kx + 70 / Math.tan(s.a2 * D2R), 25];
    const P1 = [Math.max(36, p1[0]), 25], P2 = [Math.min(284, p2[0]), 25];
    const ky1 = 25 + (kx - P1[0]) * Math.tan(s.a1 * D2R), K2 = [kx, Math.min(ky1, 25 + (P2[0] - kx) * Math.tan(s.a2 * D2R))];
    h += `<line class="frope" x1="${f1(P1[0])}" y1="25" x2="${kx}" y2="${f1(K2[1])}"/><line class="frope" x1="${f1(P2[0])}" y1="25" x2="${kx}" y2="${f1(K2[1])}"/>`;
    h += arc(P1[0], 25, 22, -s.a1, 0, s.a1 + '°', 34).replace(/A22,22 0 0 0/, 'A22,22 0 0 1') + arc(P2[0], 25, 22, 180, 180 + s.a2, s.a2 + '°', 34);
    h += `<line class="frope" x1="${kx}" y1="${f1(K2[1])}" x2="${kx}" y2="${f1(K2[1] + 45)}"/>` + boxR(kx, K2[1] + 62, 40, 34, 0, s.m || 'm');
    h += lab((P1[0] + kx) / 2 - 10, (25 + K2[1]) / 2 + 16, 'T_1', { vec: true }) + lab((P2[0] + kx) / 2 + 12, (25 + K2[1]) / 2 + 16, 'T_2', { vec: true });
    return { svg: h, w: 320, h: 200, alt: `Cuerpo colgado de dos cuerdas que forman ${s.a1}° y ${s.a2}° con el techo` };
  };
  // Ascensor con una caja. a: 'arriba' | 'abajo' | 0 ; v: 'arriba' | 'abajo' | 0
  K.asc = s => {
    let h = hatch(70, 16, 250, 16, 1) + `<line class="frope" x1="160" y1="16" x2="160" y2="40"/><rect class="fcab" x="95" y="40" width="130" height="150" rx="3"/>` + hatch(95, 190, 225, 190, -1);
    h += boxR(160, 170, 40, 40, 0, s.m || 'm');
    if (s.a) h += arrow(250, s.a === 'arriba' ? 150 : 70, 250, s.a === 'arriba' ? 70 : 150, 'A') + lab(266, 115, 'a', { vec: true, c: 'A' });
    if (s.v) h += arrow(60, s.v === 'arriba' ? 150 : 70, 60, s.v === 'arriba' ? 70 : 150, 'V') + lab(44, 115, 'v', { vec: true, c: 'V' });
    return { svg: h, w: 320, h: 205, alt: 'Ascensor con una caja adentro' + (s.a ? ', aceleración hacia ' + s.a : ', sin aceleración') };
  };
  // Poleas ideales: 'atwood' (dos masas colgadas) o 'mesa' (bloque sobre mesa y masa colgante).
  K.polea = s => {
    let h = '';
    if (s.tipo === 'mesa') {
      h += `<rect class="ftable" x="20" y="100" width="210" height="12"/>` + hatch(20, 196, 300, 196, -1) + `<line class="fsurf" x1="30" y1="112" x2="30" y2="196"/><line class="fsurf" x1="220" y1="112" x2="220" y2="196"/>`;
      h += boxR(110, 84, 50, 32, 0, s.m1 || 'm₁') + `<line class="frope" x1="135" y1="84" x2="238" y2="84"/>`;
      h += `<circle class="fpulley" cx="240" cy="94" r="10"/><circle class="faxle" cx="240" cy="94" r="2"/><line class="frope" x1="250" y1="94" x2="250" y2="140"/>` + boxR(250, 156, 32, 32, 0, s.m2 || 'm₂');
      return { svg: h, w: 320, h: 205, alt: 'Bloque sobre una mesa unido por una cuerda que pasa por una polea a un bloque colgante' };
    }
    h += hatch(100, 16, 220, 16, 1) + `<line class="frope" x1="160" y1="16" x2="160" y2="40"/><circle class="fpulley" cx="160" cy="52" r="20"/><circle class="faxle" cx="160" cy="52" r="2.5"/>`;
    h += `<line class="frope" x1="140" y1="52" x2="140" y2="110"/><line class="frope" x1="180" y1="52" x2="180" y2="145"/>` + boxR(140, 126, 34, 32, 0, s.m1 || 'm₁') + boxR(180, 162, 34, 32, 0, s.m2 || 'm₂');
    return { svg: h, w: 320, h: 205, alt: 'Máquina de Atwood: dos masas colgadas de una polea ideal' };
  };
  // Triángulo rectángulo con ángulo θ abajo a la izquierda. lados: {hip, op, ady}
  K.tri = s => {
    const th = s.ang, base = 200, hh = Math.min(140, base * Math.tan(th * D2R)), b = hh / Math.tan(th * D2R);
    const A = [50, 180], B = [50 + b, 180], C = [50 + b, 180 - hh];
    let h = `<polygon class="ftri" points="${A.join(',')} ${f1(B[0])},${B[1]} ${f1(C[0])},${f1(C[1])}"/><polyline class="fsurf" points="${f1(B[0] - 12)},180 ${f1(B[0] - 12)},168 ${f1(B[0])},168" fill="none"/>`;
    h += arc(A[0], A[1], 28, 0, th, s.angLabel || th + '°', 44);
    if (s.hip) h += lab((A[0] + C[0]) / 2 - 12, (A[1] + C[1]) / 2 - 6, s.hip, { anchor: 'end' });
    if (s.op) h += lab(C[0] + 10, (B[1] + C[1]) / 2 + 4, s.op, { anchor: 'start' });
    if (s.ady) h += lab((A[0] + B[0]) / 2, 198, s.ady);
    return { svg: h, w: 320, h: 210, alt: `Triángulo rectángulo con un ángulo de ${th}°` };
  };
  // Lanzamiento vertical o caída: altura h, flecha de velocidad inicial.
  K.vert = s => {
    let h = hatch(40, 190, 280, 190, -1), top = 190 - (s.h0 ? 120 : 0);
    if (s.edificio) h += `<rect class="fcliff" x="60" y="${top}" width="60" height="${190 - top}"/>` + hatch(60, top, 120, top, -1);
    const bx = s.edificio ? 110 : 160, by = top - 6;
    h += `<circle class="fbody" cx="${bx}" cy="${f1(by)}" r="6"/>`;
    if (s.v0) h += arrow(bx, by - 8, bx, by - 58 * (s.dir === 'abajo' ? -1 : 1) - 8 * (s.dir === 'abajo' ? -2 : 0), 'V') + lab(bx + 12, by - 36 * (s.dir === 'abajo' ? -1 : 1), 'v_0', { vec: true, c: 'V', anchor: 'start' });
    if (s.h0) h += dim(bx + 70, 190, bx + 70, top, s.hl || 'h', 0);
    if (s.ghost) h += `<circle class="fghost" cx="${bx + 50}" cy="40" r="6"/>` + txt(bx + 62, 44, 'punto más alto', { small: true, anchor: 'start' });
    return { svg: h, w: 320, h: 205, alt: s.v0 ? 'Objeto lanzado verticalmente' + (s.h0 ? ' desde una altura' : '') : 'Objeto que se suelta desde una altura' };
  };
  // Resorte comprimido contra una pared con un bloque.
  K.resorte = s => {
    let h = hatch(30, 30, 30, 170, 1) + hatch(30, 170, 300, 170, -1);
    let d = 'M30,150'; const n = 9, x2 = 150; for (let i = 1; i <= n; i++) d += ` L${f1(30 + (x2 - 30) * (i - 0.5) / n)},${i % 2 ? 140 : 160}`; d += ` L${x2},150`;
    h += `<path class="fspring" d="${d}"/>` + boxR(x2 + 22, 150, 44, 40, 0, s.m || 'm');
    if (s.x) h += `<line class="fdim" stroke-dasharray="3 3" x1="200" y1="105" x2="200" y2="172"/>` + dim(x2, 100, 200, 100, s.x, 0) + txt(200, 186, 'sin comprimir', { small: true });
    return { svg: h, w: 320, h: 200, alt: 'Bloque contra un resorte comprimido' };
  };
  // Péndulo: cuerda de largo L que forma θ con la vertical; altura h sobre el punto más bajo.
  K.pendulo = s => {
    const px = 160, py = 28, Lp = 130, th = s.ang * D2R, bx = px + Lp * Math.sin(th), by = py + Lp * Math.cos(th);
    let h = hatch(100, py, 220, py, 1) + `<line class="faxis" x1="${px}" y1="${py}" x2="${px}" y2="${py + Lp + 10}"/>`;
    h += `<line class="frope" x1="${px}" y1="${py}" x2="${f1(bx)}" y2="${f1(by)}"/><circle class="fbody" cx="${f1(bx)}" cy="${f1(by)}" r="8"/><circle class="fghost" cx="${px}" cy="${py + Lp}" r="8"/>`;
    h += arc(px, py, 30, 270, 270 + s.ang, s.ang + '°', 44) + lab((px + bx) / 2 + 12, (py + by) / 2, 'L', { anchor: 'start' });
    h += `<line class="fdim" stroke-dasharray="3 3" x1="${f1(bx)}" y1="${f1(by)}" x2="${f1(bx + 40)}" y2="${f1(by)}"/><line class="fdim" stroke-dasharray="3 3" x1="${px}" y1="${py + Lp}" x2="${f1(bx + 40)}" y2="${py + Lp}"/>` + dim(bx + 34, py + Lp, bx + 34, by, 'h', 0);
    return { svg: h, w: 320, h: 200, alt: `Péndulo que se suelta formando ${s.ang}° con la vertical` };
  };
  // Pista: rampa desde altura h que termina en un rizo de radio r.
  K.rizo = s => {
    let h = hatch(20, 190, 300, 190, -1);
    h += `<path class="ftrack" d="M30,50 Q60,190 150,190 L200,190"/><circle class="ftrackc" cx="220" cy="145" r="45"/>`;
    h += `<circle class="fbody" cx="34" cy="58" r="6"/>` + dim(18, 190, 18, 54, 'h', 0) + `<line class="fdim" x1="220" y1="145" x2="${f1(220 + 45 * Math.cos(0.6))}" y2="${f1(145 - 45 * Math.sin(0.6))}"/>` + lab(236, 140, 'r');
    return { svg: h, w: 320, h: 205, noScale: true, alt: 'Rampa sin fricción desde una altura h que termina en un rizo circular de radio r' };
  };
  // Mesa: bloque que sale disparado horizontalmente desde el borde de una mesa de altura h.
  K.mesaProy = s => {
    let h = hatch(10, 190, 310, 190, -1) + `<rect class="ftable" x="20" y="90" width="120" height="10"/><line class="fsurf" x1="130" y1="100" x2="130" y2="190"/>`;
    h += boxR(118, 80, 22, 18, 0, '') + arrow(130, 66, 172, 66, 'V') + lab(176, 60, s.vl || 'v', { vec: true, c: 'V', anchor: 'start' });
    h += `<path class="ftraj" d="M130,90 Q190,95 230,190"/>` + dim(150, 190, 150, 92, 'h', 10) + dim(130, 202, 230, 202, 'x', 0);
    return { svg: h, w: 320, h: 215, noScale: true, alt: 'Bloque que sale del borde de una mesa y cae al suelo' };
  };

  // Dos bloques en contacto sobre el piso, empujados por una fuerza horizontal.
  K.contacto = s => {
    let h = hatch(20, 160, 300, 160, -1);
    h += boxR(130, 135, 60, 50, 0, s.m1 || 'm₁') + boxR(195, 140, 70, 40, 0, s.m2 || 'm₂');
    h += arrow(40, 135, 98, 135, 'F') + lab(60, 124, s.F || 'F', { vec: true, c: 'F' });
    if (s.a) h += arrow(150, 70, 210, 70, 'A') + lab(218, 74, 'a', { vec: true, c: 'A', anchor: 'start' });
    return { svg: h, w: 320, h: 185, noScale: true, alt: 'Dos bloques en contacto sobre un piso sin fricción, empujados por una fuerza horizontal' };
  };

  L.fig = spec => {
    if (!spec || !K[spec.kind]) return '';
    uses = new Set();
    let r;
    try { r = K[spec.kind](spec); } catch (e) { console.error('Figura', spec, e); return ''; }
    const leg = ['F', 'V', 'A', 'C'].filter(k => uses.has(k));
    const note = spec.nota || (spec.escala === false || r.noScale ? 'Figura no está a escala' : '');
    return `<figure class="fig"><svg viewBox="${r.vb ? r.vb.join(' ') : '0 0 ' + r.w + ' ' + r.h}" role="img" aria-label="${esc(spec.alt || r.alt)}" focusable="false">${r.svg}</svg>${leg.length || note ? `<figcaption>${leg.map(k => `<span class="lg lg-${k}">${LEG[k]}</span>`).join('')}${note ? `<span class="lg-note">${note}</span>` : ''}</figcaption>` : ''}</figure>`;
  };
  L.FIGS = Object.keys(K);
  // Para otras materias (Matemática): registro de figuras y piezas de dibujo compartidas.
  L.K = K;
  L.prim = { f1, txt, rtxt, lab, arc, dim, hatch, esc, arrow, uses: () => uses };
})();
