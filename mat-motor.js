/* Rumbo · Motor de Matemática (window.RMAT).
 * - Aritmética EXACTA: fracciones y radicales (nunca se redondea un resultado exacto).
 * - Escritura como en la pizarra (KaTeX): fracciones apiladas, radicales, polinomios, conjuntos e intervalos,
 *   coma decimal (punto en los simulacros PAA), sen/cos/tan en español.
 * - Solución tipo pizarra: Qué piden → Estrategia → Desarrollo alineado con la operación anotada en gris →
 *   Resultado destacado → Comprobación.
 * - Figuras SVG generadas con los mismos datos del ejercicio: geometría (marcas de congruencia, arcos,
 *   paralelas, ángulo recto), plano cartesiano, recta numérica, Venn, árbol, gráficos, sólidos y la
 *   división en "casita" como se enseña en Ecuador.
 * - Respuesta "como en papel": editor por plantillas (fracción apilada, radical, π, ±, conjuntos, intervalos con
 *   corchetes y ∞, pares ordenados, grados) que acepta formas equivalentes salvo que se pida una forma.
 * Requiere fis-motor.js (window.RFIS) antes en index.html.
 */
(function () {
  'use strict';
  const L = window.RFIS;
  if (!L) { console.error('Rumbo: mat-motor.js necesita fis-motor.js antes en index.html.'); return; }
  const M = window.RMAT = {};
  const P = L.prim, f1 = P.f1, esc = P.esc;

  // =====================================================================================
  // Aritmética exacta
  // =====================================================================================
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a || 1; };
  const lcm = (a, b) => Math.abs(a * b) / gcd(a, b);
  M.gcd = gcd; M.lcm = lcm;
  // Fracción normalizada {n, d}, d > 0. Acepta números enteros, otra fracción o (n, d).
  function F(n, d) {
    if (n && typeof n === 'object') return F(n.n, n.d);
    if (d == null) d = 1;
    if (!isFinite(n) || !isFinite(d)) throw new Error('Valor no finito');
    if (!Number.isInteger(n) || !Number.isInteger(d)) {
      // Decimal finito → fracción exacta (por ejemplo 0,25 → 1/4).
      const k = Math.pow(10, 9); return F(Math.round(n * k), Math.round(d * k));
    }
    if (d === 0) throw new Error('Denominador cero');
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d); return { n: n / g, d: d / g };
  }
  M.F = F;
  const add = (a, b) => { a = F(a); b = F(b); return F(a.n * b.d + b.n * a.d, a.d * b.d); };
  const sub = (a, b) => { a = F(a); b = F(b); return F(a.n * b.d - b.n * a.d, a.d * b.d); };
  const mul = (a, b) => { a = F(a); b = F(b); return F(a.n * b.n, a.d * b.d); };
  const div = (a, b) => { a = F(a); b = F(b); if (!b.n) throw new Error('División para cero'); return F(a.n * b.d, a.d * b.n); };
  const neg = a => { a = F(a); return F(-a.n, a.d); };
  const pow = (a, k) => { a = F(a); return k >= 0 ? F(Math.pow(a.n, k), Math.pow(a.d, k)) : div(1, pow(a, -k)); };
  const val = a => { a = F(a); return a.n / a.d; };
  const eq = (a, b) => { a = F(a); b = F(b); return a.n === b.n && a.d === b.d; };
  const cmp = (a, b) => Math.sign(val(sub(a, b)));
  const isInt = a => F(a).d === 1;
  const abs = a => { a = F(a); return F(Math.abs(a.n), a.d); };
  Object.assign(M, { add, sub, mul, div, neg, pow, val, eq, cmp, isInt, abs });
  // Suma de varias fracciones.
  M.sum = arr => arr.reduce((s, x) => add(s, x), F(0));
  // ¿Decimal finito? (denominador con solo 2 y 5)
  M.terminating = a => { let d = F(a).d; while (d % 2 === 0) d /= 2; while (d % 5 === 0) d /= 5; return d === 1; };

  // Radicales: √n = a√r con r libre de cuadrados.
  M.sqrtSimp = n => { let a = 1, r = n; for (let k = 2; k * k <= r; k++) while (r % (k * k) === 0) { r /= k * k; a *= k; } return [a, r]; };
  M.isSquare = n => n >= 0 && Number.isInteger(Math.sqrt(n));

  // =====================================================================================
  // Escritura (TeX)
  // =====================================================================================
  // Número decimal con coma decimal en TeX: 2{,}5 ; miles con espacio fino: 12\,500.
  function num(x, dec) {
    if (typeof x === 'object') x = val(x);
    let s = dec == null ? String(+x.toFixed(10)) : x.toFixed(dec);
    let sign = ''; if (s[0] === '-') { sign = '-'; s = s.slice(1); }
    let [i, f] = s.split('.');
    if (i.length > 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
    return sign + i + (f ? '{,}' + f : '');
  }
  M.num = num;
  // Fracción en TeX: entero, o \dfrac apilada (\tfrac con o.t), signo adelante.
  function fr(a, o) {
    o = o || {}; a = F(a);
    if (a.d === 1) return String(a.n);
    if (o.dec && M.terminating(a)) return num(val(a));
    const f = o.t ? '\\tfrac' : '\\dfrac';
    return (a.n < 0 ? '-' : '') + `${f}{${Math.abs(a.n)}}{${a.d}}`;
  }
  M.fr = fr;
  // Número mixto 2\tfrac{1}{3}
  M.mixed = a => { a = F(a); if (a.d === 1 || Math.abs(a.n) < a.d) return fr(a); const w = Math.trunc(a.n / a.d), r = Math.abs(a.n - w * a.d); return `${w}\\tfrac{${r}}{${a.d}}`; };
  // Entre paréntesis si es negativo (para sustituir: 3(-2) → 3(-2)).
  M.par = (a, o) => { const s = typeof a === 'string' ? a : fr(a, o); return /^-/.test(s) ? `\\left(${s}\\right)` : s; };
  // c·√r con c fracción: 3\sqrt{2}, \dfrac{\sqrt{3}}{2}, -\dfrac{5\sqrt{2}}{3}
  M.rad = (c, r) => {
    c = F(c); if (r === 1) return fr(c);
    if (!c.n) return '0';
    const sg = c.n < 0 ? '-' : '', an = Math.abs(c.n), top = (an === 1 ? '' : an) + `\\sqrt{${r}}`;
    return c.d === 1 ? sg + top : `${sg}\\dfrac{${top}}{${c.d}}`;
  };
  // Monomio c·v^e (c fracción). Devuelve el término con signo para encadenar.
  function term(c, v, e, first) {
    c = F(c); if (!c.n) return '';
    const sg = c.n < 0 ? '-' : first ? '' : '+', ac = abs(c);
    const coef = e === 0 ? fr(ac) : eq(ac, 1) ? '' : ac.d === 1 ? String(ac.n) : fr(ac);
    const pw = e === 0 ? '' : e === 1 ? v : `${v}^{${e}}`;
    return sg + coef + pw;
  }
  // Polinomio a partir de coeficientes de mayor a menor grado: [3, -2, 1] → 3x^{2}-2x+1
  M.poly = (cs, v) => {
    v = v || 'x'; const n = cs.length - 1; let s = '';
    cs.forEach((c, i) => { const t = term(c, v, n - i, !s); s += t; });
    return s || '0';
  };
  // Expresión lineal a·x + b·y + c (variables arbitrarias): M.lin([[2,'x'],[-1,'y'],[3,'']])
  M.lin = parts => { let s = ''; parts.forEach(([c, v]) => { s += term(c, v, v ? 1 : 0, !s); }); return s || '0'; };
  M.term = term;
  // Conjunto solución
  M.set = vs => (vs.length ? `\\{${vs.map(x => (typeof x === 'string' ? x : fr(x, { t: false }))).join(';\\ ')}\\}` : '\\varnothing');
  // Intervalos: {a, b, ca, cb} con a/b = null para ±∞
  M.iv = I => {
    const one = i => `${i.a == null ? '(' : i.ca ? '[' : '('}${i.a == null ? '-\\infty' : typeof i.a === 'string' ? i.a : fr(i.a)},\\ ${i.b == null ? '+\\infty' : typeof i.b === 'string' ? i.b : fr(i.b)}${i.b == null ? ')' : i.cb ? ']' : ')'}`;
    if (!I || !I.length) return '\\varnothing';
    if (I.length === 1 && I[0].a == null && I[0].b == null) return '\\mathbb{R}';
    return I.map(one).join(' \\cup ');
  };
  // Pares ordenados con punto y coma (coma decimal): (2{,}5;\ -3)
  M.pt = (x, y) => `\\left(${typeof x === 'string' ? x : fr(x)};\\ ${typeof y === 'string' ? y : fr(y)}\\right)`;

  // =====================================================================================
  // Solución tipo pizarra
  // =====================================================================================
  // Anotación en gris a la derecha: texto con partes $...$ en fórmula.
  function annot(s) {
    if (!s) return '';
    const parts = String(s).split(/(\$[^$]+\$)/).map(p => (/^\$[^$]+\$$/.test(p) ? p.slice(1, -1) : p ? `\\text{${p.replace(/([#%&_{}])/g, '\\$1').replace(/~/g, '\\~{}')}}` : ''));
    return `&& \\color{gray}{${parts.join('')}}`;
  }
  M.annot = annot;
  function block(rows) {
    const lines = rows.map(r => (Array.isArray(r) ? L.amp(r[0]) + (r[1] ? annot(r[1]) : '') : L.amp(r)));
    return `<div class="tex-d">${L.km('\\begin{aligned}' + lines.join('\\\\[2pt]') + '\\end{aligned}', true)}</div>`;
  }
  M.block = block;
  M.sol = s => {
    let h = '<div class="sol msol">';
    if (s.piden) h += `<p class="sol-p"><b>Qué piden:</b> ${L.tex(s.piden)}</p>`;
    if (s.estrategia) h += `<p class="sol-p"><b>Estrategia:</b> ${L.tex(s.estrategia)}</p>`;
    if (s.fig) h += L.fig(s.fig);
    if (s.demo) h += M.demoTable(s.demo);
    const pasos = s.pasos || [];
    // pasos: lista de renglones, o lista de bloques (cada bloque, una lista de renglones).
    const blocks = pasos.length && Array.isArray(pasos[0]) && Array.isArray(pasos[0][0]) ? pasos : pasos.length && Array.isArray(pasos[0]) && pasos[0].length > 2 ? pasos : pasos.length ? [pasos] : [];
    blocks.forEach(b => { h += Array.isArray(b) ? block(b) : `<p class="sol-p">${L.tex(b)}</p>`; });
    if (s.txt) h += `<p class="sol-p">${L.tex(s.txt)}</p>`;
    if (s.res) h += L.caja(s.res);
    if (s.comp) h += `<p class="sol-p"><b>Comprobación:</b> ${L.tex(s.comp)}</p>`;
    return h + '</div>';
  };
  // Demostración en dos columnas: [[afirmación TeX, razón texto], ...]
  M.demoTable = rows => `<div class="tw"><table class="demo"><thead><tr><th>Afirmación</th><th>Razón</th></tr></thead><tbody>${rows.map((r, i) => `<tr><td>${i + 1}. ${L.tex('$' + r[0] + '$')}</td><td>${L.tex(r[1])}</td></tr>`).join('')}</tbody></table></div>`;

  // =====================================================================================
  // Figuras
  // =====================================================================================
  const K = L.K, txt = P.txt, rtxt = P.rtxt;
  const D2R = Math.PI / 180;
  // Texto en figura con cursiva para letras sueltas (vértices, variables) y subíndices: "x_1", "θ".
  const it = (x, y, s, o) => {
    o = o || {};
    const ital = /^[A-Za-zθαβγ](_\w+)?'?$/.test(String(s)) && !o.up;
    return `<text class="fl${o.c ? ' ' + o.c : ''}${o.small ? ' fl-s' : ''}" x="${f1(x)}" y="${f1(y)}" text-anchor="${o.anchor || 'middle'}"${ital ? ' font-style="italic"' : ''}>${esc(String(s)).replace(/_(\w+)/g, '<tspan class="fsub" dy="3">$1</tspan><tspan dy="-3">\u200a</tspan>')}</text>`;
  };
  M.it = it;
  // Lugar de un rótulo: de varias posiciones posibles (la primera es la preferida) elige la que menos pisa otros rótulos
  // (cajas) y trazos (puntos). cands: [{x, y, anchor}] con y = línea base; w: ancho del texto; alto: altura de la letra.
  const lugar = (cands, w, alto, cajas, trazos) => {
    let mejor = null, min = Infinity;
    cands.forEach((c, i) => {
      const x0 = c.anchor === 'start' ? c.x : c.anchor === 'end' ? c.x - w : c.x - w / 2, b = [x0 - 1.5, c.y - alto - 1.5, x0 + w + 1.5, c.y + 1.5];
      let costo = i * 0.4;
      cajas.forEach(k => { if (b[0] < k[2] && k[0] < b[2] && b[1] < k[3] && k[1] < b[3]) costo += 40; });
      trazos.forEach(t => { if (t[0] > b[0] && t[0] < b[2] && t[1] > b[1] && t[1] < b[3]) costo += 1; });
      if (costo < min) { min = costo; mejor = c; mejor.caja = b; }
    });
    return mejor;
  };
  const muestras = (x1, y1, x2, y2, out) => { const n = Math.min(400, Math.max(1, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 2))); for (let i = 0; i <= n; i++) out.push([x1 + (x2 - x1) * i / n, y1 + (y2 - y1) * i / n]); };
  const muestrasArco = (cx, cy, r, a1, a2, out) => { const n = Math.min(400, Math.max(2, Math.ceil(Math.abs(a2 - a1) * r / 2))); for (let i = 0; i <= n; i++) { const a = a1 + (a2 - a1) * i / n; out.push([cx + r * Math.cos(a), cy - r * Math.sin(a)]); } };

  // ---------- Geometría: puntos, segmentos con marcas, ángulos, polígonos, circunferencias ----------
  // spec: { pts: {A:[x,y]}, seg: [[A,B,{d, t, p, l, ray, line, w}]], poly: [{p:[...], fill}], ang: [{v, a, b, n, l, right}],
  //         circ: [{c, r, fill, dash}], sector: [{c, r, a1, a2, fill}], lab: {A: 'ne'} | false, hide: [..], txt: [[x,y,'t']] }
  K.geo = s => {
    const pts = s.pts || {}, names = Object.keys(pts);
    let xs = names.map(k => pts[k][0]), ys = names.map(k => pts[k][1]);
    (s.circ || []).concat(s.sector || []).forEach(c => { const p = typeof c.c === 'string' ? pts[c.c] : c.c; xs.push(p[0] - c.r, p[0] + c.r); ys.push(p[1] - c.r, p[1] + c.r); });
    (s.txt || []).forEach(t => { xs.push(t[0]); ys.push(t[1]); });
    const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
    const W0 = s.w || 300, H0 = s.h || 220, pad = s.pad || 30;
    const sc = Math.min((W0 - 2 * pad) / ((maxx - minx) || 1), (H0 - 2 * pad) / ((maxy - miny) || 1));
    const W = Math.round((maxx - minx) * sc + 2 * pad), H = Math.round((maxy - miny) * sc + 2 * pad);
    const X = x => pad + (x - minx) * sc, Y = y => H - pad - (y - miny) * sc;
    const P_ = k => (typeof k === 'string' ? pts[k] : k);
    const cx = xs.reduce((a, b) => a + b, 0) / xs.length, cy = ys.reduce((a, b) => a + b, 0) / ys.length;
    // Rótulos: se mide lo que ocupan para que ninguno quede cortado en el borde.
    const ext = [0, 0, W, H];
    const boxes = [], trazos = [];   // rótulos ya puestos y puntos de cada trazo: los vértices buscan un lugar libre
    const bx = (x, y, str, o) => { o = o || {}; const w = String(str).replace(/_(\w+)/g, '$1').length * (o.small ? 6.2 : 7.8), an = o.anchor || 'middle', a = an === 'start' ? x : an === 'end' ? x - w : x - w / 2; return [a, y - (o.small ? 10 : 12), a + w, y + 3]; };
    const hits = b => boxes.some(c => b[0] < c[2] && c[0] < b[2] && b[1] < c[3] && c[1] < b[3]);
    const itg = (x, y, str, o) => { const b = bx(x, y, str, o); boxes.push(b); ext[0] = Math.min(ext[0], b[0] - 3); ext[2] = Math.max(ext[2], b[2] + 3); ext[1] = Math.min(ext[1], y - 14); ext[3] = Math.max(ext[3], y + 5); return it(x, y, str, o); };
    let h = '';
    (s.sector || []).forEach(c => {
      const p = P_(c.c), r = c.r * sc, a1 = c.a1 * D2R, a2 = c.a2 * D2R, large = (c.a2 - c.a1) % 360 > 180 ? 1 : 0;
      h += `<path class="${c.fill ? 'mg-fill' : 'mg-line'}" d="M${f1(X(p[0]))},${f1(Y(p[1]))} L${f1(X(p[0]) + r * Math.cos(a1))},${f1(Y(p[1]) - r * Math.sin(a1))} A${f1(r)},${f1(r)} 0 ${large} 0 ${f1(X(p[0]) + r * Math.cos(a2))},${f1(Y(p[1]) - r * Math.sin(a2))} Z"/>`;
    });
    (s.poly || []).forEach(pg => { h += `<polygon class="${pg.fill ? (pg.fill === 2 ? 'mg-fill2' : 'mg-fill') + (pg.stroke === false ? '' : ' mg-line') : 'mg-none'}" points="${pg.p.map(k => f1(X(P_(k)[0])) + ',' + f1(Y(P_(k)[1]))).join(' ')}"/>`; });
    (s.sector || []).forEach(c => { const p = P_(c.c), q = [X(p[0]), Y(p[1])], r = c.r * sc; muestrasArco(q[0], q[1], r, c.a1 * D2R, c.a2 * D2R, trazos); [c.a1, c.a2].forEach(a => muestras(q[0], q[1], q[0] + r * Math.cos(a * D2R), q[1] - r * Math.sin(a * D2R), trazos)); });
    (s.poly || []).forEach(pg => pg.p.forEach((k, i) => { const a = P_(k), b = P_(pg.p[(i + 1) % pg.p.length]); muestras(X(a[0]), Y(a[1]), X(b[0]), Y(b[1]), trazos); }));
    (s.circ || []).forEach(c => { const p = P_(c.c); muestrasArco(X(p[0]), Y(p[1]), c.r * sc, 0, 2 * Math.PI, trazos); h += `<circle class="${c.fill === 'w' ? 'mg-white' : c.fill ? (c.fill === 2 ? 'mg-fill2' : 'mg-fill') : 'mg-none'}${c.dash ? ' mg-dash' : ''} mg-line" cx="${f1(X(p[0]))}" cy="${f1(Y(p[1]))}" r="${f1(c.r * sc)}"/>`; });
    (s.seg || []).forEach(g => {
      const a = P_(g[0]), b = P_(g[1]), o = g[2] || {};
      let x1 = X(a[0]), y1 = Y(a[1]), x2 = X(b[0]), y2 = Y(b[1]);
      const L_ = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L_, uy = (y2 - y1) / L_;
      if (o.line || o.ray) { const e = o.ext || 22; x2 += ux * e; y2 += uy * e; if (o.line) { x1 -= ux * e; y1 -= uy * e; } }
      h += `<line class="mg-line${o.d ? ' mg-dash' : ''}${o.w ? ' mg-thick' : ''}${o.c ? ' ' + o.c : ''}" x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}"/>`;
      muestras(x1, y1, x2, y2, trazos);
      if (o.ray || o.line) { h += head(x2, y2, ux, uy); [-4, 4].forEach(k => muestras(x2, y2, x2 - ux * 8 - uy * k, y2 - uy * 8 + ux * k, trazos)); }
      if (o.line) h += head(x1, y1, -ux, -uy);
      const mx = (X(a[0]) + X(b[0])) / 2, my = (Y(a[1]) + Y(b[1])) / 2, nx = -uy, ny = ux;
      if (o.t) for (let i = 0; i < o.t; i++) { const off = (i - (o.t - 1) / 2) * 5; h += `<line class="mg-tick" x1="${f1(mx + ux * off - nx * 6)}" y1="${f1(my + uy * off - ny * 6)}" x2="${f1(mx + ux * off + nx * 6)}" y2="${f1(my + uy * off + ny * 6)}"/>`; }
      if (o.p) for (let i = 0; i < o.p; i++) { const off = (i - (o.p - 1) / 2) * 7 + (o.t ? 12 : 0), px = mx + ux * off, py = my + uy * off; h += `<polyline class="mg-tick" points="${f1(px - ux * 5 - nx * 5)},${f1(py - uy * 5 - ny * 5)} ${f1(px)},${f1(py)} ${f1(px - ux * 5 + nx * 5)},${f1(py - uy * 5 + ny * 5)}"/>`; }
      if (o.l != null) {
        // Rótulo del lado, del lado opuesto al centro de la figura.
        let sx = nx, sy = ny; if ((mx + nx * 10 - X(cx)) ** 2 + (my + ny * 10 - Y(cy)) ** 2 < (mx - nx * 10 - X(cx)) ** 2 + (my - ny * 10 - Y(cy)) ** 2) { sx = -nx; sy = -ny; }
        if (o.ls) { sx = -sx; sy = -sy; }
        const dist = o.ld || 14;
        h += itg(mx + sx * dist, my + sy * dist + 4, o.l, { anchor: Math.abs(sx) < 0.3 ? 'middle' : sx > 0 ? 'start' : 'end' });
      }
    });
    (s.ang || []).forEach(g => {
      const v = P_(g.v), a = P_(g.a), b = P_(g.b), vx = X(v[0]), vy = Y(v[1]);
      let t1 = Math.atan2(-(Y(a[1]) - vy), X(a[0]) - vx), t2 = Math.atan2(-(Y(b[1]) - vy), X(b[0]) - vx);
      let dt = t2 - t1; while (dt <= -Math.PI) dt += 2 * Math.PI; while (dt > Math.PI) dt -= 2 * Math.PI;
      if (g.big) dt = dt > 0 ? dt - 2 * Math.PI : dt + 2 * Math.PI;
      const r0 = g.r || 18;
      if (g.right) {
        const e1 = [Math.cos(t1), -Math.sin(t1)], e2 = [Math.cos(t2), -Math.sin(t2)], k = 10;
        h += `<polyline class="mg-thin" points="${f1(vx + e1[0] * k)},${f1(vy + e1[1] * k)} ${f1(vx + (e1[0] + e2[0]) * k)},${f1(vy + (e1[1] + e2[1]) * k)} ${f1(vx + e2[0] * k)},${f1(vy + e2[1] * k)}"/>`;
      } else {
        for (let i = 0; i < (g.n || 1); i++) {
          const r = r0 + i * 4, a1 = t1, a2 = t1 + dt;
          muestrasArco(vx, vy, r, a1, a2, trazos);
          h += `<path class="mg-arc${g.c ? ' ' + g.c : ''}" d="M${f1(vx + r * Math.cos(a1))},${f1(vy - r * Math.sin(a1))} A${r},${r} 0 ${Math.abs(dt) > Math.PI ? 1 : 0} ${dt > 0 ? 0 : 1} ${f1(vx + r * Math.cos(a2))},${f1(vy - r * Math.sin(a2))}"/>`;
        }
      }
      if (g.l != null) {
        // El rótulo crece hacia afuera del vértice: así no se encima con el otro lado ni con rótulos vecinos.
        const tm = t1 + dt / 2, rl = r0 + (g.n || 1) * 4 + (g.lr || 12), ct = Math.cos(tm), long = String(g.l).length > 4;
        const an = !long || Math.abs(ct) < 0.35 ? 'middle' : ct > 0 ? 'start' : 'end', o = { small: String(g.l).length > 3, anchor: an, c: g.c ? g.c.replace('mg-', 'fl-') : '' };
        // Si choca con otro rótulo, se aleja del vértice por la bisectriz.
        let rr = an === 'middle' ? rl : rl - 6;
        const ad = Math.abs(dt);
        if (an !== 'middle' && ad < 0.9) rr = Math.min(90, Math.max(rr, 12 / Math.max(0.12, Math.cos(ad / 2) * Math.tan(ad) - Math.sin(ad / 2))));
        if (an === 'middle' && Math.abs(dt) < 1.2) { const b0 = bx(0, 0, g.l, o); rr = Math.min(70, Math.max(rr, ((b0[2] - b0[0]) / 2 + 4) / Math.tan(Math.abs(dt) / 2))); }
        for (let k = 0; k < 8 && hits(bx(vx + rr * ct, vy - rr * Math.sin(tm) + 4, g.l, o)); k++) rr += 7;
        h += itg(vx + rr * ct, vy - rr * Math.sin(tm) + 4, g.l, o);
      }
    });
    (s.dots || names).forEach(k => { if (!(s.hide || []).includes(k) && s.dotsOn) h += `<circle class="mg-pt" cx="${f1(X(pts[k][0]))}" cy="${f1(Y(pts[k][1]))}" r="2.8"/>`; });
    if (s.lab !== false) names.forEach(k => {
      if ((s.hide || []).includes(k) || /^_/.test(k)) return;
      const p = pts[k], o = (s.lab || {})[k];
      let dx = X(p[0]) - X(cx), dy = Y(p[1]) - Y(cy); const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
      const dirs = { n: [0, -1], s: [0, 1], e: [1, 0], o: [-1, 0], ne: [0.7, -0.7], no: [-0.7, -0.7], se: [0.7, 0.7], so: [-0.7, 0.7] };
      if (o && dirs[o]) [dx, dy] = dirs[o];
      // Primero la dirección natural (o la pedida); si ahí pasa una línea u otro rótulo, se gira o se aleja un poco.
      const a0 = Math.atan2(dy, dx), cands = [];
      [13, 17, 21].forEach(r => [0, 20, -20, 40, -40, 65, -65, 90, -90, 130, -130, 180].forEach(g => { const a = a0 + g * D2R; cands.push({ x: X(p[0]) + Math.cos(a) * r, y: Y(p[1]) + Math.sin(a) * r + 5, anchor: 'middle' }); }));
      const c = lugar(cands, k.length * 7.8, 10, boxes, trazos);
      h += itg(c.x, c.y, k.replace(/\d+$/, m => '_' + m));
    });
    (s.txt || []).forEach(t => { h += itg(X(t[0]), Y(t[1]) + 4, t[2], t[3] || { small: true }); });
    return { svg: h, w: f1(ext[2] - ext[0]), h: f1(ext[3] - ext[1]), vb: [f1(ext[0]), f1(ext[1]), f1(ext[2] - ext[0]), f1(ext[3] - ext[1])], alt: s.alt || 'Figura geométrica' };
  };
  function head(x, y, ux, uy) { const nx = -uy, ny = ux; return `<polygon class="mg-head" points="${f1(x + ux * 2)},${f1(y + uy * 2)} ${f1(x - ux * 7 + nx * 3.5)},${f1(y - uy * 7 + ny * 3.5)} ${f1(x - ux * 7 - nx * 3.5)},${f1(y - uy * 7 - ny * 3.5)}"/>`; }

  // ---------- Plano cartesiano ----------
  // spec: { x:[min,max], y:[min,max], step, grid, pts:[{p:[x,y], l, c}], lines:[{p1, p2, d, l, c}], segs:[{p1,p2,d}],
  //         circles:[{c:[h,k], r, d, l}], curves:[{f:'par', a,h,k} | {pts:[[x,y]...]}, d, c, l], slope:{p1,p2,dx,dy}, polys:[{pts, d, fill}], vlines:[x] }
  K.cart = s => {
    const [x0, x1] = s.x, [y0, y1] = s.y, st = s.step || 1;
    const W0 = s.w || 300, H0 = s.h || 260, pad = 24, ex = 12;   // ex: aire extra a la derecha y arriba para «x» e «y»
    const sc = Math.min((W0 - 2 * pad) / (x1 - x0), (H0 - 2 * pad) / (y1 - y0));
    // Si un eje es mucho más largo que el otro (y no hay circunferencias), cada eje lleva su propia escala.
    const ratio = (x1 - x0) / (y1 - y0), free = !(s.circles && s.circles.length) && !s.equal && (ratio > 2.2 || ratio < 0.45);
    const sx = free ? (W0 - 2 * pad) / (x1 - x0) : sc, sy = free ? (H0 - 2 * pad) / (y1 - y0) : sc;
    const W = Math.round((x1 - x0) * sx + 2 * pad), H = Math.round((y1 - y0) * sy + 2 * pad), cajas = [], trazos = [];
    const X = x => pad + (x - x0) * sx, Y = y => H - pad - (y - y0) * sy;
    // Dos puntos de cada recta (l.m y l.b, x = l.vx, o por p1 y p2) y puntos de cada curva.
    const recta = l => {
      if (l.m != null) return [[x0 - 1, l.m * (x0 - 1) + l.b], [x1 + 1, l.m * (x1 + 1) + l.b]];
      if (l.vx != null) return [[l.vx, y0 - 1], [l.vx, y1 + 1]];
      const dx = l.p2[0] - l.p1[0], dy = l.p2[1] - l.p1[1], k = 100; return [[l.p1[0] - dx * k, l.p1[1] - dy * k], [l.p2[0] + dx * k, l.p2[1] + dy * k]];
    };
    const curva = c => {
      let pp = c.pts;
      if (c.f === 'par') { pp = []; for (let x = x0 - 0.5; x <= x1 + 0.5; x += (x1 - x0) / 120) pp.push([x, c.a * (x - c.h) * (x - c.h) + c.k]); }
      if (c.fn) { pp = []; for (let x = c.from != null ? c.from : x0 - 0.5; x <= (c.to != null ? c.to : x1 + 0.5) + 1e-9; x += (x1 - x0) / 160) { const y = c.fn(x); if (isFinite(y)) pp.push([x, y]); } }
      return pp;
    };
    // Por dónde pasa cada trazo dentro del plano: los rótulos lo esquivan. Los números de los ejes solo esquivan arcos, catetos y puntos.
    const tramo = (p, q) => {   // recorta el segmento al rectángulo del plano (Liang–Barsky)
      let t0 = 0, t1 = 1; const dx = q[0] - p[0], dy = q[1] - p[1];
      for (const [d, r] of [[-dx, p[0] - x0], [dx, x1 - p[0]], [-dy, p[1] - y0], [dy, y1 - p[1]]]) { if (!d) { if (r < 0) return; } else { const t = r / d; if (d < 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t); } }
      if (t0 < t1) muestras(X(p[0] + dx * t0), Y(p[1] + dy * t0), X(p[0] + dx * t1), Y(p[1] + dy * t1), trazos);
    };
    (s.circles || []).forEach(c => muestrasArco(X(c.c[0]), Y(c.c[1]), c.r * sc, 0, 2 * Math.PI, trazos));
    if (s.slope) { const { p1, p2 } = s.slope; tramo(p1, [p2[0], p1[1]]); tramo([p2[0], p1[1]], p2); }
    const arcos = trazos.slice();
    (s.pts || []).forEach(p => [2, 4.5].forEach(r => muestrasArco(X(p.p[0]), Y(p.p[1]), r, 0, 2 * Math.PI, arcos)));
    (s.lines || []).forEach(l => tramo(...recta(l)));
    (s.segs || []).forEach(l => tramo(l.p1, l.p2));
    (s.curves || []).forEach(c => curva(c).forEach((p, i, v) => { if (i) tramo(v[i - 1], p); }));
    (s.polys || []).forEach(g => g.pts.forEach((p, i) => tramo(p, g.pts[(i + 1) % g.pts.length])));
    // Número de un eje. Si un trazo pasa justo por ahí, se corre un poco (otras: [[dx, dy], …]). Se dibujan al final, sobre las curvas.
    let nums = '';
    const nota = (x, y, t, o, otras) => { const w = String(t).length * 6.6; if (arcos.length && otras) { const c = lugar([[0, 0]].concat(otras).map(d => ({ x: x + d[0], y: y + d[1], anchor: o.anchor || 'middle' })), w, 9, cajas, arcos); x = c.x; y = c.y; } const a = o.anchor === 'end' ? x - w : o.anchor === 'start' ? x : x - w / 2; cajas.push([a, y - 9, a + w, y]); nums += txt(x, y, t, o); return ''; };
    // Paso de rótulos y de cuadrícula según el espacio disponible (sin números encimados).
    const nice = (px, min) => { for (const k of [1, 2, 5, 10, 20, 50, 100]) if (st * k * px >= min) return st * k; return st * 200; };
    const gx = st * sx >= 6 ? st : nice(sx, 6), gy = st * sy >= 6 ? st : nice(sy, 6);
    let h = '';
    if (s.grid !== false) { for (let x = Math.ceil(x0 / gx) * gx; x <= x1 + 1e-9; x += gx) h += `<line class="fgrid" x1="${f1(X(x))}" y1="${f1(Y(y0))}" x2="${f1(X(x))}" y2="${f1(Y(y1))}"/>`; for (let y = Math.ceil(y0 / gy) * gy; y <= y1 + 1e-9; y += gy) h += `<line class="fgrid" x1="${f1(X(x0))}" y1="${f1(Y(y))}" x2="${f1(X(x1))}" y2="${f1(Y(y))}"/>`; }
    // Ejes con flecha y nombre
    const ax = Math.min(Math.max(0, y0), y1), ay = Math.min(Math.max(0, x0), x1);
    h += `<line class="mg-axis" x1="${f1(X(x0))}" y1="${f1(Y(ax))}" x2="${f1(X(x1) + 8)}" y2="${f1(Y(ax))}"/>` + head(X(x1) + 10, Y(ax), 1, 0);
    h += `<line class="mg-axis" x1="${f1(X(ay))}" y1="${f1(Y(y0))}" x2="${f1(X(ay))}" y2="${f1(Y(y1) - 8)}"/>` + head(X(ay), Y(y1) - 10, 0, -1);
    h += it(X(x1) + 17, Y(ax) + 4, s.xl || 'x', { anchor: 'start' }) + it(X(ay) - 9, Y(y1) - 13, s.yl || 'y', { anchor: 'end' });
    // Separación mínima entre números: según lo que ocupa el más largo (en x) y el alto de la letra (en y; deja libre el 0).
    const largoX = Math.max(M.n(x0).length, M.n(x1).length) * 6.6, cabe = (px, min) => { if (!s.labStep) return nice(px, min); for (const k of [1, 2, 3, 5, 10]) if (s.labStep * k * px >= min) return s.labStep * k; return nice(px, min); };
    const labX = cabe(sx, Math.max(24, largoX + 8)), labY = cabe(sy, 21), y0n = labY * sy < 25 ? 12 : 13;
    cajas.push([X(ay) - 18, Y(y1) - 21, X(ay) - 8, Y(y1) - 9]);
    if (x0 <= 0 && y0 <= 0) nota(X(0) - 6, Y(0) + y0n, '0', { small: true, anchor: 'end' });
    for (let x = Math.ceil(x0 / labX) * labX; x <= x1 + 1e-9; x += labX) if (Math.abs(x) > 1e-9) h += `<line class="mg-thin" x1="${f1(X(x))}" y1="${f1(Y(ax) - 3)}" x2="${f1(X(x))}" y2="${f1(Y(ax) + 3)}"/>` + nota(X(x), Y(ax) + 14, M.n(+x.toFixed(6)), { small: true }, [[7, 0], [-7, 0], [10, 0], [-10, 0], [0, 6]]);
    for (let y = Math.ceil(y0 / labY) * labY; y <= y1 + 1e-9; y += labY) if (Math.abs(y) > 1e-9) h += `<line class="mg-thin" x1="${f1(X(ay) - 3)}" y1="${f1(Y(y))}" x2="${f1(X(ay) + 3)}" y2="${f1(Y(y))}"/>` + nota(X(ay) - 6, Y(y) + 4, M.n(+y.toFixed(6)), { small: true, anchor: 'end' }, [[0, -8], [0, 9], [0, -11], [0, 12], [-9, 0], [-14, 0]]);
    muestras(X(x0), Y(ax), X(x1) + 8, Y(ax), trazos); muestras(X(ay), Y(y0), X(ay), Y(y1) - 8, trazos);
    // Clip para curvas y rectas
    const cid = 'cl' + Math.random().toString(36).slice(2, 8);
    h += `<defs><clipPath id="${cid}"><rect x="${f1(X(x0))}" y="${f1(Y(y1))}" width="${f1(X(x1) - X(x0))}" height="${f1(Y(y0) - Y(y1))}"/></clipPath></defs><g clip-path="url(#${cid})">`;
    (s.polys || []).forEach(pg => { h += `<polygon class="${pg.fill ? 'mg-fill' : 'mg-none'} ${pg.d ? 'mg-orig' : 'mg-curve'}" points="${pg.pts.map(p => f1(X(p[0])) + ',' + f1(Y(p[1]))).join(' ')}"/>`; });
    (s.lines || []).forEach(l => {
      const [p1, p2] = recta(l);
      h += `<line class="${l.d ? 'mg-orig' : l.c || 'mg-curve'}" x1="${f1(X(p1[0]))}" y1="${f1(Y(p1[1]))}" x2="${f1(X(p2[0]))}" y2="${f1(Y(p2[1]))}"/>`;
    });
    (s.segs || []).forEach(l => { h += `<line class="${l.d ? 'mg-orig' : l.c || 'mg-curve'}" x1="${f1(X(l.p1[0]))}" y1="${f1(Y(l.p1[1]))}" x2="${f1(X(l.p2[0]))}" y2="${f1(Y(l.p2[1]))}"/>`; });
    (s.circles || []).forEach(c => { h += `<circle class="${c.d ? 'mg-orig' : c.cls || 'mg-curve'}" fill="none" cx="${f1(X(c.c[0]))}" cy="${f1(Y(c.c[1]))}" r="${f1(c.r * sc)}"/>`; });
    (s.curves || []).forEach(c => {
      const pp = curva(c);
      h += `<polyline class="${c.d ? 'mg-orig' : c.c || 'mg-curve'}" fill="none" points="${pp.map(p => f1(X(p[0])) + ',' + f1(Y(Math.max(y0 - 50, Math.min(y1 + 50, p[1]))))).join(' ')}"/>`;
    });
    h += '</g>' + nums;
    (s.vlines || []).forEach(x => { h += `<line class="mg-dash mg-line" x1="${f1(X(x))}" y1="${f1(Y(y0))}" x2="${f1(X(x))}" y2="${f1(Y(y1))}"/>`; });
    if (s.slope) {
      const { p1, p2 } = s.slope;
      h += `<polyline class="fslopeline" points="${f1(X(p1[0]))},${f1(Y(p1[1]))} ${f1(X(p2[0]))},${f1(Y(p1[1]))} ${f1(X(p2[0]))},${f1(Y(p2[1]))}"/>`;
const ab = p2[1] > p1[1], yh = Y(p1[1]), xv = X(p2[0]), dx = s.slope.dx || 'Δx', dy = s.slope.dy || 'Δy', cx = [], cy = [];
      [0.5, 0.7, 0.3, 0.9].forEach(k => { const x = X(p1[0]) + (xv - X(p1[0])) * k; cx.push({ x, y: yh + (ab ? 14 : -6), anchor: 'middle' }); });
      cx.push({ x: xv + 6, y: yh + (ab ? 12 : -4), anchor: 'start' }, { x: (X(p1[0]) + xv) / 2, y: yh + (ab ? 26 : -18), anchor: 'middle' });
      [0.5, 0.65, 0.35, 0.8, 0.2].forEach(k => { const y = yh + (Y(p2[1]) - yh) * k + 4; cy.push({ x: xv + 6, y, anchor: 'start' }); });
      const a = lugar(cx, dx.length * 7, 9, cajas, trazos); cajas.push(a.caja);
      const b = lugar(cy, dy.length * 7, 9, cajas, trazos); cajas.push(b.caja);
      h += it(a.x, a.y, dx, { up: true, small: true, anchor: a.anchor }) + it(b.x, b.y, dy, { anchor: b.anchor, up: true, small: true });
    }
    const puntos = (s.pts || []).map(p => [X(p.p[0]) - 4, Y(p.p[1]) - 4, X(p.p[0]) + 4, Y(p.p[1]) + 4, p]);
    (s.pts || []).forEach(p => {
      h += `<circle class="${p.open ? 'mg-open' : 'mg-dot'}" cx="${f1(X(p.p[0]))}" cy="${f1(Y(p.p[1]))}" r="3.5"/>`;
if (!p.l) return;
      // Alrededor del punto: primero la posición pedida; si pisa una curva, un eje o un número, la más libre.
      const D = { ne: [6, -7, 'start'], no: [-6, -7, 'end'], se: [6, 15, 'start'], so: [-6, 15, 'end'], n: [0, -9, 'middle'], s: [0, 17, 'middle'], e: [8, 4, 'start'], o: [-8, 4, 'end'] };
      const px = X(p.p[0]), py = Y(p.p[1]), pos = p.pos || 'ne', cands = [];
      [0, 6, 12].forEach(k => [pos, 'ne', 'no', 'se', 'so', 'e', 'o', 'n', 's'].filter((q, i, v) => v.indexOf(q) === i).forEach(q => { const [a, b, an] = D[q]; cands.push({ x: px + a + Math.sign(a) * k, y: py + b + (b > 4 ? k : b < 0 ? -k : 0), anchor: an }); }));
      const c = lugar(cands.filter(c => c.y > 8 && c.y < H + ex), String(p.l).length * 6.6, 9, cajas.concat(puntos.filter(q => q[4] !== p)), trazos);
      cajas.push(c.caja); h += txt(c.x, c.y, p.l, { small: true, anchor: c.anchor });
    });
    (s.labels || []).forEach(t => { h += txt(X(t[0]), Y(t[1]), t[2], { small: true, anchor: t[3] || 'middle' }); });
    return { svg: h, w: W + ex, h: H + ex, vb: [0, -ex, W + ex, H + ex], alt: s.alt || 'Plano cartesiano' };
  };
  M.n = x => { const s = String(+(+x).toFixed(6)).replace('.', ','); return s.replace(/^-/, '−'); };

  // ---------- Recta numérica (inecuaciones y valor absoluto) ----------
  // spec: { min, max, step, iv:[{a, b, ca, cb}] (a/b null = ±∞), pts:[{x, closed, l}], marks:[x] }
  K.nl = s => {
    const W = 320, H = s.iv && s.iv.length ? 70 : 56, pad = 26, y = 34;
    const X = x => pad + (x - s.min) / (s.max - s.min) * (W - 2 * pad);
    let h = `<line class="mg-axis" x1="${pad - 14}" y1="${y}" x2="${W - pad + 14}" y2="${y}"/>` + head(W - pad + 16, y, 1, 0) + head(pad - 16, y, -1, 0);
    const st = s.step || 1, px = st / (s.max - s.min) * (W - 2 * pad), every = [1, 2, 5, 10, 20].find(k => k * px >= 20) || 50;
    for (let x = Math.ceil(s.min / st) * st, i = 0; x <= s.max + 1e-9; x += st, i++) { const lb = !(s.lab || []).length && Math.abs(Math.round(x / st) % every) === 0; h += `<line class="mg-thin" x1="${f1(X(x))}" y1="${y - (lb ? 5 : 3)}" x2="${f1(X(x))}" y2="${y + (lb ? 5 : 3)}"/>` + (lb ? txt(X(x), y + 18, M.n(+x.toFixed(6)), { small: true }) : ''); }
    (s.lab || []).forEach(([x, t]) => { h += txt(X(x), y + 18, t, { small: true }); });
    (s.iv || []).forEach(i => {
      const a = i.a == null ? pad - 14 : X(i.a), b = i.b == null ? W - pad + 14 : X(i.b);
      h += `<line class="mg-sol" x1="${f1(a)}" y1="${y}" x2="${f1(b)}" y2="${y}"/>`;
      if (i.a == null) h += `<polygon class="mg-solh" points="${f1(a - 8)},${y} ${f1(a)},${y - 5} ${f1(a)},${y + 5}"/>`;
      if (i.b == null) h += `<polygon class="mg-solh" points="${f1(b + 8)},${y} ${f1(b)},${y - 5} ${f1(b)},${y + 5}"/>`;
      if (i.a != null) h += `<circle class="${i.ca ? 'mg-dot' : 'mg-open'}" cx="${f1(a)}" cy="${y}" r="4.5"/>`;
      if (i.b != null) h += `<circle class="${i.cb ? 'mg-dot' : 'mg-open'}" cx="${f1(b)}" cy="${y}" r="4.5"/>`;
    });
    (s.pts || []).forEach(p => { h += `<circle class="${p.closed === false ? 'mg-open' : 'mg-dot'}" cx="${f1(X(p.x))}" cy="${y}" r="4.5"/>` + (p.l ? it(X(p.x), y - 10, p.l) : ''); });
    return { svg: h, w: W, h: H, alt: s.alt || 'Recta numérica' };
  };

  // ---------- Diagramas de Venn (2 o 3 conjuntos) ----------
  // spec: { sets:['A','B'], n: {A:3, AB:2, B:5, U:4} (para 3: A,B,C,AB,AC,BC,ABC,U), U:'U', sh:['A','AB'] (regiones sombreadas) }
  K.venn = s => {
    const W = 300, H = s.sets.length === 3 ? 230 : 180;
    let h = `<rect class="mg-none mg-line" x="8" y="8" width="${W - 16}" height="${H - 16}" rx="6"/>` + it(22, 26, s.U || 'U');
    const C = s.sets.length === 3 ? [[120, 92, 58], [180, 92, 58], [150, 145, 58]] : [[120, 92, 62], [182, 92, 62]];
    const sh = s.sh || [];
    // Sombreado por regiones con máscaras simples: se dibuja el círculo con relleno si su región "sola" está sombreada.
    const ids = 'v' + Math.random().toString(36).slice(2, 7);
    if (sh.length) {
      h += `<defs>${C.map((c, i) => `<clipPath id="${ids}${i}"><circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}"/></clipPath>`).join('')}</defs>`;
      const regions = s.sets.length === 2 ? { A: [[0], [1]], B: [[1], [0]], AB: [[0, 1], []] } : { A: [[0], [1, 2]], B: [[1], [0, 2]], C: [[2], [0, 1]], AB: [[0, 1], [2]], AC: [[0, 2], [1]], BC: [[1, 2], [0]], ABC: [[0, 1, 2], []] };
      sh.forEach(r => {
        if (r === 'U') { h += `<rect class="mg-fill" x="8" y="8" width="${W - 16}" height="${H - 16}" rx="6"/>` + C.map(c => `<circle class="mg-bg" cx="${c[0]}" cy="${c[1]}" r="${c[2]}"/>`).join(''); return; }
        const [inn, out] = regions[r] || [[], []];
        let g = `<rect class="mg-fill" x="0" y="0" width="${W}" height="${H}"/>`;
        out.forEach(i => { g += `<circle class="mg-bg" cx="${C[i][0]}" cy="${C[i][1]}" r="${C[i][2]}"/>`; });
        let wrap = g; inn.forEach(i => { wrap = `<g clip-path="url(#${ids}${i})">${wrap}</g>`; });
        h += wrap;
      });
    }
    C.forEach((c, i) => { h += `<circle class="mg-none mg-line" cx="${c[0]}" cy="${c[1]}" r="${c[2]}"/>` + it(c[0] + (i === 0 ? -48 : i === 1 ? 48 : 52), c[1] + (i === 2 ? 52 : -48), s.sets[i]); });
    const n = s.n || {}, P2 = { A: [98, 96], AB: [151, 96], B: [205, 96], U: [270, H - 18] }, P3 = { A: [100, 80], B: [200, 80], C: [150, 172], AB: [150, 66], AC: [118, 132], BC: [182, 132], ABC: [150, 112], U: [270, H - 18] };
    const PP = s.sets.length === 3 ? P3 : P2;
    Object.entries(n).forEach(([k, v]) => { if (PP[k] && v != null) h += txt(PP[k][0], PP[k][1] + 4, String(v)); });
    return { svg: h, w: W, h: H, alt: s.alt || `Diagrama de Venn de ${s.sets.join(', ')}` };
  };

  // ---------- Diagrama de árbol ----------
  // spec: { levels: [['Camisa roja','Camisa azul'], ['Pantalón negro','Pantalón café','Jean']] , max: 12 }
  // ---------- Tabla de Ruffini ----------
  // spec: { a: 2, c: [1, -3, 0, 5] }: número que anula el divisor y coeficientes completos del dividendo.
  K.ruffini = s => {
    const c = s.c, a = s.a, n = c.length, cw = 46, x0 = 50, W = x0 + n * cw + 10, H = 114, m = [null], b = [c[0]];
    for (let i = 1; i < n; i++) { m.push(a * b[i - 1]); b.push(c[i] + a * b[i - 1]); }
    const X = i => x0 + cw * (i + 0.5), ms = v => String(v).replace('-', '\u2212');
    let h = txt(26, 34, ms(a));
    c.forEach((v, i) => { h += txt(X(i), 34, ms(v)); if (m[i] != null) h += txt(X(i), 66, ms(m[i])); h += txt(X(i), 102, ms(b[i])); });
    h += `<line class="mg-line" x1="${x0}" y1="10" x2="${x0}" y2="80"/><line class="mg-line" x1="${x0 - 10}" y1="80" x2="${W - 6}" y2="80"/>`;
    h += `<rect class="mg-line" x="${f1(X(n - 1) - 21)}" y="84" width="42" height="26" rx="3"/>`;
    return { svg: h, w: W, h: H, alt: s.alt || `Tabla de Ruffini: coeficientes ${c.join(', ')}; con ${a} quedan ${b.join(', ')}` };
  };
  K.arbol = s => {
    const lv = s.levels, leaves = lv.reduce((a, l) => a * l.length, 1), rowH = Math.max(18, Math.min(26, 260 / leaves));
    const W = 120 + lv.length * 110, H = Math.max(80, leaves * rowH + 20);
    let h = `<circle class="mg-dot" cx="20" cy="${H / 2}" r="3.5"/>`;
    function draw(x, y0, y1, depth, py) {
      if (depth >= lv.length) return;
      const opts = lv[depth], hh = (y1 - y0) / opts.length;
      opts.forEach((o, i) => {
        const y = y0 + hh * (i + 0.5), nx = x + 110;
        h += `<line class="mg-line" x1="${x}" y1="${f1(py)}" x2="${nx - 4}" y2="${f1(y)}"/><circle class="mg-dot" cx="${nx}" cy="${f1(y)}" r="3"/>` + txt(nx + 6, y + 4, o, { anchor: 'start', small: true });
        draw(nx + 30, y - hh / 2, y + hh / 2, depth + 1, y);
      });
    }
    // Para que el texto no choque: cada nivel se separa 140 px.
    (function d2(x, y0, y1, depth, py) {
      if (depth >= lv.length) return;
      const opts = lv[depth], hh = (y1 - y0) / opts.length;
      opts.forEach((o, i) => {
        const y = y0 + hh * (i + 0.5), nx = x + 70;
        h += `<line class="mg-line" x1="${x + 3}" y1="${f1(py)}" x2="${nx - 3}" y2="${f1(y)}"/><circle class="mg-dot" cx="${nx}" cy="${f1(y)}" r="3"/>` + txt(nx + 6, y + 4, o, { anchor: 'start', small: true });
        d2(nx + (s.gap || 80), y - hh / 2, y + hh / 2, depth + 1, y);
      });
    })(20, 10, H - 10, 0, H / 2);
    void draw;
    return { svg: h, w: 40 + lv.length * (70 + (s.gap || 80)), h: H, alt: s.alt || 'Diagrama de árbol' };
  };

  // ---------- Gráficos estadísticos ----------
  // barras: { title, cats, vals, yl, step, ymax }  ·  lineas: { title, xs, ys, xl, yl, step }  ·  circular: { title, parts:[{l, v}] }
  // Un valor que no cae en una línea ni a mitad de dos no se puede leer: se rotula.
  const offGrid = (v, st) => Math.abs(v / (st / 2) - Math.round(v / (st / 2))) > 1e-9;
  K.barras2 = s => {
    const W = 320, H = 220, ox = 44, oy = 180, ow = 260, oh = 140, n = s.cats.length;
    const ymax = s.ymax || Math.max(...s.vals), st = s.step || Math.max(1, Math.ceil(ymax / 5));
    let h = s.title ? txt(W / 2, 14, s.title, { small: true }) : '';
    for (let y = 0; y <= ymax + 1e-9; y += st) { const Y = oy - y / ymax * oh; h += `<line class="fgrid" x1="${ox}" y1="${f1(Y)}" x2="${ox + ow}" y2="${f1(Y)}"/>` + txt(ox - 5, Y + 4, M.n(y), { small: true, anchor: 'end' }); }
    const bw = ow / n * 0.6;
    s.vals.forEach((v, i) => { const x = ox + ow / n * (i + 0.5), hh = v / ymax * oh; h += `<rect class="mg-bar${s.hl === i ? ' mg-bar2' : ''}" x="${f1(x - bw / 2)}" y="${f1(oy - hh)}" width="${f1(bw)}" height="${f1(hh)}"/>` + txt(x, oy + 14, s.cats[i], { small: true }); if (offGrid(v, st)) h += txt(x, oy - hh - 5, M.n(v), { small: true }); });
    h += `<line class="mg-axis" x1="${ox}" y1="${oy}" x2="${ox + ow}" y2="${oy}"/><line class="mg-axis" x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy - oh - 6}"/>`;
    if (s.yl) h += txt(ox - 36, oy - oh - 12, s.yl, { small: true, anchor: 'start' });
    if (s.xl) h += txt(ox + ow / 2, oy + 32, s.xl, { small: true });
    return { svg: h, w: W, h: H + (s.xl ? 14 : 0), alt: s.alt || `Gráfico de barras${s.title ? ': ' + s.title : ''}. ${s.cats.map((c, i) => c + ' ' + s.vals[i]).join(', ')}` };
  };
  K.lineas = s => {
    const W = 320, H = 220, ox = 44, oy = 180, ow = 250, oh = 140, n = s.xs.length;
    const ymax = s.ymax || Math.max(...s.ys), st = s.step || Math.max(1, Math.ceil(ymax / 5));
    let h = s.title ? txt(W / 2, 14, s.title, { small: true }) : '';
    for (let y = 0; y <= ymax + 1e-9; y += st) { const Y = oy - y / ymax * oh; h += `<line class="fgrid" x1="${ox}" y1="${f1(Y)}" x2="${ox + ow}" y2="${f1(Y)}"/>` + txt(ox - 5, Y + 4, M.n(y), { small: true, anchor: 'end' }); }
    const X = i => ox + ow * (i + 0.5) / n, Y = v => oy - v / ymax * oh;
    h += `<polyline class="mg-curve" fill="none" points="${s.ys.map((v, i) => f1(X(i)) + ',' + f1(Y(v))).join(' ')}"/>`;
    s.ys.forEach((v, i) => { h += `<circle class="mg-dot" cx="${f1(X(i))}" cy="${f1(Y(v))}" r="3"/>` + txt(X(i), oy + 14, s.xs[i], { small: true }); if (offGrid(v, st)) h += txt(X(i), Y(v) - 7, M.n(v), { small: true }); });
    h += `<line class="mg-axis" x1="${ox}" y1="${oy}" x2="${ox + ow}" y2="${oy}"/><line class="mg-axis" x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy - oh - 6}"/>`;
    if (s.yl) h += txt(ox - 36, oy - oh - 12, s.yl, { small: true, anchor: 'start' });
    if (s.xl) h += txt(ox + ow / 2, oy + 32, s.xl, { small: true });
    return { svg: h, w: W, h: H + (s.xl ? 14 : 0), alt: s.alt || `Gráfico de líneas${s.title ? ': ' + s.title : ''}. ${s.xs.map((c, i) => c + ' ' + s.ys[i]).join(', ')}` };
  };
  K.circular = s => {
    const W = 320, H = 200, cx = 100, cy = 105, r = 78, tot = s.parts.reduce((a, p) => a + p.v, 0);
    let h = s.title ? txt(W / 2, 14, s.title, { small: true }) : '', a = 90;
    s.parts.forEach((p, i) => {
      const da = p.v / tot * 360, a1 = a * D2R, a2 = (a - da) * D2R;
      h += `<path class="mg-pie mg-pie${i % 6}" d="M${cx},${cy} L${f1(cx + r * Math.cos(a1))},${f1(cy - r * Math.sin(a1))} A${r},${r} 0 ${da > 180 ? 1 : 0} 1 ${f1(cx + r * Math.cos(a2))},${f1(cy - r * Math.sin(a2))} Z"/>`;
      const am = (a - da / 2) * D2R; if (p.pct !== false) h += txt(cx + r * 0.62 * Math.cos(am), cy - r * 0.62 * Math.sin(am) + 4, p.t != null ? p.t : M.n(Math.round(p.v / tot * 1000) / 10) + ' %', { small: true, c: 'mg-pielab' });
      h += `<rect class="mg-pie mg-pie${i % 6}" x="200" y="${40 + i * 22}" width="12" height="12"/>` + txt(218, 50 + i * 22, p.l, { small: true, anchor: 'start' });
      a -= da;
    });
    return { svg: h, w: W, h: H, alt: s.alt || `Gráfico circular${s.title ? ': ' + s.title : ''}. ${s.parts.map(p => p.l + ' ' + M.n(Math.round(p.v / tot * 1000) / 10) + ' %').join(', ')}` };
  };

  // ---------- División larga en "casita" (como se enseña en Ecuador) ----------
  // Dividendo a la izquierda; divisor a la derecha dentro de la casita; cociente debajo del divisor.
  // Debajo del dividendo: lo que se resta y el residuo de cada paso, bajando la cifra siguiente.
  M.longDiv = (D, d) => {
    const ds = String(D).split('').map(Number), steps = []; let cur = 0, q = '', started = false;
    ds.forEach((dg, i) => {
      cur = cur * 10 + dg;
      if (!started && cur < d && i < ds.length - 1) return;
      started = true;
      const k = Math.floor(cur / d); q += k; steps.push({ i, cur, prod: k * d, rest: cur - k * d });
      cur = cur - k * d;
    });
    return { q: +q, r: cur, steps };
  };
  K.casita = s => {
    const D = String(s.dividendo), d = String(s.divisor), cw = 13, rh = 20, info = M.longDiv(+D, +d), hide = !!s.oculto;
    const x0 = 20, y0 = 26, xr = x0 + D.length * cw + 10;
    let h = '';
    const digits = (str, xEnd, y, cls) => str.split('').map((c, i) => `<text class="fl mg-mono${cls ? ' ' + cls : ''}" x="${f1(xEnd - (str.length - 1 - i) * cw)}" y="${f1(y)}" text-anchor="middle">${esc(c)}</text>`).join('');
    h += digits(D, x0 + (D.length - 1) * cw + cw / 2, y0);
    h += digits(d, xr + 8 + (d.length - 1) * cw + cw / 2, y0);
    // Casita: línea vertical a la izquierda del divisor y horizontal debajo.
    h += `<line class="mg-line" x1="${xr}" y1="${y0 - 16}" x2="${xr}" y2="${y0 + 6}"/><line class="mg-line" x1="${xr}" y1="${y0 + 6}" x2="${f1(xr + 16 + Math.max(d.length, String(info.q).length) * cw)}" y2="${y0 + 6}"/>`;
    if (!hide) h += digits(String(info.q), xr + 8 + (String(info.q).length - 1) * cw + cw / 2, y0 + 24, 'mg-q');
    let y = y0;
    if (!hide) info.steps.forEach((st, k) => {
      const xEnd = x0 + st.i * cw + cw / 2;
      y += rh; h += digits('−' + st.prod, xEnd, y, 'mg-soft'); h += `<line class="mg-thin" x1="${f1(xEnd - String(st.prod).length * cw)}" y1="${f1(y + 5)}" x2="${f1(xEnd + cw / 2)}" y2="${f1(y + 5)}"/>`;
      y += rh; const next = k < info.steps.length - 1 ? D[info.steps[k + 1].i] : '';
      const restStr = String(st.rest) + (next && info.steps[k + 1].i === st.i + 1 ? next : '');
      h += digits(k === info.steps.length - 1 ? String(st.rest) : restStr, xEnd + (next ? cw : 0), y, k === info.steps.length - 1 ? 'mg-r' : '');
    });
    const W = Math.max(xr + 30 + Math.max(d.length, String(info.q).length) * cw, x0 + D.length * cw + 40), H = hide ? y0 + 40 : y + 16;
    return { svg: h, w: W, h: H, alt: s.alt || `División de ${D} para ${d} en casita${hide ? '' : `: cociente ${info.q} y residuo ${info.r}`}` };
  };

  // ---------- Sólidos ----------
  // spec: { tipo: 'prisma'|'cubo'|'cilindro'|'cono'|'esfera'|'piramide', l:{a,b,h,r} (rótulos) }
  K.solido = s => {
    const l = s.l || {}; let h = '', W = 260, H = 200;
    if (s.tipo === 'prisma' || s.tipo === 'cubo') {
      const a = 120, b = 70, c = s.tipo === 'cubo' ? 120 : 90, dx = 40, dy = 28, x = 52, y = 170; W = 272;
      const F = [[x, y], [x + a, y], [x + a, y - c], [x, y - c]], Bk = F.map(p => [p[0] + dx, p[1] - dy]);
      h += `<polygon class="mg-fill3 mg-line" points="${F.map(p => p.join(',')).join(' ')}"/>`;
      h += `<polyline class="mg-line" points="${F[3].join(',')} ${Bk[3].join(',')} ${Bk[2].join(',')} ${F[2].join(',')}"/><polyline class="mg-line" points="${Bk[2].join(',')} ${Bk[1].join(',')} ${F[1].join(',')}"/>`;
      h += `<polyline class="mg-line mg-dash" points="${F[0].join(',')} ${Bk[0].join(',')} ${Bk[1].join(',')}"/><line class="mg-line mg-dash" x1="${Bk[0][0]}" y1="${Bk[0][1]}" x2="${Bk[3][0]}" y2="${Bk[3][1]}"/>`;
      if (l.a) h += it(x + a / 2, y + 16, l.a); if (l.b) h += it(x + a + dx / 2 + 12, y - dy / 2 + 4, l.b, { anchor: 'start' }); if (l.h) h += it(x - 8, y - c / 2 + 4, l.h, { anchor: 'end' });
      void b;
    } else if (s.tipo === 'cilindro' || s.tipo === 'cono') {
      const cx = 130, top = 44, bot = 160, rx = s.tipo === 'cono' ? 72 : 60, ry = 16; H = 214;
      h += `<ellipse class="mg-fill3 mg-line" cx="${cx}" cy="${bot}" rx="${rx}" ry="${ry}"/>`;
      if (s.tipo === 'cilindro') {
        h += `<rect class="mg-fill3" x="${cx - rx}" y="${top}" width="${2 * rx}" height="${bot - top}"/><line class="mg-line" x1="${cx - rx}" y1="${top}" x2="${cx - rx}" y2="${bot}"/><line class="mg-line" x1="${cx + rx}" y1="${top}" x2="${cx + rx}" y2="${bot}"/>`;
        h += `<path class="mg-line" fill="none" d="M${cx - rx},${bot} A${rx},${ry} 0 0 0 ${cx + rx},${bot}"/><path class="mg-line mg-dash" fill="none" d="M${cx - rx},${bot} A${rx},${ry} 0 0 1 ${cx + rx},${bot}"/>`;
        h += `<ellipse class="mg-fill3 mg-line" cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}"/>`;
        h += `<line class="mg-line mg-dash" x1="${l.d ? cx - rx : cx}" y1="${top}" x2="${cx + rx}" y2="${top}"/><circle class="mg-dot" cx="${cx}" cy="${top}" r="2.5"/>`;
        // Rótulo del radio (o del diámetro) encima de la tapa, sin tocar la elipse.
        if (l.r) h += it(cx + rx / 2, top - ry - 6, l.r); if (l.d) h += it(cx, top - ry - 6, l.d); if (l.h) h += it(cx + rx + 8, (top + bot) / 2 + 4, l.h, { anchor: 'start' });
      } else {
        h += `<polygon class="mg-fill3" points="${cx - rx},${bot} ${cx + rx},${bot} ${cx},${top - 10}"/><line class="mg-line" x1="${cx - rx}" y1="${bot}" x2="${cx}" y2="${top - 10}"/><line class="mg-line" x1="${cx + rx}" y1="${bot}" x2="${cx}" y2="${top - 10}"/>`;
        h += `<path class="mg-line" fill="none" d="M${cx - rx},${bot} A${rx},${ry} 0 0 0 ${cx + rx},${bot}"/><path class="mg-line mg-dash" fill="none" d="M${cx - rx},${bot} A${rx},${ry} 0 0 1 ${cx + rx},${bot}"/>`;
        h += `<line class="mg-line mg-dash" x1="${cx}" y1="${top - 10}" x2="${cx}" y2="${bot}"/><line class="mg-line mg-dash" x1="${cx}" y1="${bot}" x2="${cx + rx}" y2="${bot}"/>`;
        // Altura: dentro del cono, a la derecha del eje y cerca de la base; radio: debajo de la elipse.
        if (l.r) h += it(cx + rx / 2, bot + ry + 16, l.r); if (l.h) h += it(cx + 6, bot - 24, l.h, { anchor: 'start' }); if (l.g) h += it(cx + rx / 2 + 12, (top + bot) / 2 - 6, l.g, { anchor: 'start' });
      }
    } else if (s.tipo === 'esfera') {
      const cx = 130, cy = 100, r = 70;
      h += `<circle class="mg-fill3 mg-line" cx="${cx}" cy="${cy}" r="${r}"/><path class="mg-line" fill="none" d="M${cx - r},${cy} A${r},${r * 0.28} 0 0 0 ${cx + r},${cy}"/><path class="mg-line mg-dash" fill="none" d="M${cx - r},${cy} A${r},${r * 0.28} 0 0 1 ${cx + r},${cy}"/>`;
      // Radio inclinado hacia arriba: el rótulo queda por encima del ecuador punteado.
      const ex = cx + r * Math.cos(Math.PI / 6), ey = cy - r * Math.sin(Math.PI / 6);
      h += `<line class="mg-line mg-dash" x1="${cx}" y1="${cy}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}"/><circle class="mg-dot" cx="${cx}" cy="${cy}" r="2.5"/>`;
      if (l.r) h += it(cx + 24, cy - 30, l.r, { anchor: 'end' });
    } else if (s.tipo === 'piramide') {
      const A = [50, 165], B = [170, 165], C = [210, 135], Dd = [90, 135], V = [130, 30];
      h += `<polygon class="mg-fill3" points="${A} ${B} ${C} ${V}"/><polyline class="mg-line" points="${A} ${B} ${C}"/><polyline class="mg-line mg-dash" points="${A} ${Dd} ${C}"/>`;
      h += `<line class="mg-line" x1="${A[0]}" y1="${A[1]}" x2="${V[0]}" y2="${V[1]}"/><line class="mg-line" x1="${B[0]}" y1="${B[1]}" x2="${V[0]}" y2="${V[1]}"/><line class="mg-line" x1="${C[0]}" y1="${C[1]}" x2="${V[0]}" y2="${V[1]}"/><line class="mg-line mg-dash" x1="${Dd[0]}" y1="${Dd[1]}" x2="${V[0]}" y2="${V[1]}"/>`;
      h += `<line class="mg-line mg-dash" x1="130" y1="150" x2="${V[0]}" y2="${V[1]}"/>`;
      if (l.a) h += it(110, 182, l.a); if (l.h) h += it(136, 100, l.h, { anchor: 'start' });
    }
    return { svg: h, w: W, h: H, alt: s.alt || 'Sólido' };
  };

  // =====================================================================================
  // Respuesta "como en papel": editor por plantillas
  // =====================================================================================
  // Tipos: num (entero, decimal, fracción, radical, múltiplo de π), set (soluciones), int (intervalos),
  //        pair/triple (par o terna ordenada), deg (grados).
  // Valor exacto: {n,d} fracción; radical {c:{n,d}, r}; π: {pi:{n,d}}.
  const parseSimple = s => {
    s = String(s == null ? '' : s).trim().replace(/−/g, '-').replace(/\s+/g, '').replace(/,/g, '.');
    if (!s) return null;
    if (/^[-+]?\d+(\.\d+)?$/.test(s) || /^[-+]?\.\d+$/.test(s)) { const v = parseFloat(s); return { v, f: F(v), dec: s.includes('.') }; }
    const m = s.match(/^([-+]?\d+)\/(\d+)$/); if (m && +m[2]) return { v: +m[1] / +m[2], f: F(+m[1], +m[2]), frac: true, raw: [+m[1], +m[2]] };
    return null;
  };
  M.parseSimple = parseSimple;
  // Valor numérico de una respuesta exacta del ejercicio.
  const exVal = a => (a == null ? NaN : a.r ? val(a.c) * Math.sqrt(a.r) : a.pi ? val(a.pi) * Math.PI : val(a));
  M.exVal = exVal;
  const exTex = a => (a == null ? '' : a.r ? M.rad(a.c, a.r) : a.pi ? (eq(a.pi, 1) ? '\\pi' : eq(a.pi, -1) ? '-\\pi' : fr(a.pi).replace(/\\dfrac\{(\d+)\}/, (m, n) => '\\dfrac{' + (n === '1' ? '' : n) + '\\pi}') + (isInt(a.pi) ? '\\pi' : '')) : fr(a));
  M.exTex = exTex;
  // Un "casillero numérico": número; fracción apilada (a/b); radical (c√r / d); π (k·π).
  function numBox(id, st, ph) {
    st = st || { mode: 'n' };
    const inp = (k, w, p) => `<input class="mbox" data-k="${k}" id="${id}-${k}" value="${esc(st[k] || '')}" inputmode="text" autocomplete="off" spellcheck="false" style="width:${w}" placeholder="${p || ''}" aria-label="${p || k}">`;
    let body;
    if (st.mode === 'f') body = `<span class="mfrac">${inp('a', '4.2em', 'num.')}<span class="mbar"></span>${inp('b', '4.2em', 'den.')}</span>`;
    else if (st.mode === 'r') body = `<span class="mfrac">${`<span class="mrad">${inp('a', '3em', 'coef.')}<span class="msq">√</span><span class="mrads">${inp('r', '3em', 'radicando')}</span></span>`}<span class="mbar"></span>${inp('b', '3em', 'den. (1)')}</span>`;
    else if (st.mode === 'p') body = `<span class="mfrac">${`<span class="mrad">${inp('a', '3em', 'coef.')}<span class="mpi">π</span></span>`}<span class="mbar"></span>${inp('b', '3em', 'den. (1)')}</span>`;
    else body = inp('a', '6.5em', ph || 'número');
    return `<span class="mnum" data-box="${id}">${body}<span class="mtools" role="group" aria-label="Forma del número">
      <button type="button" data-mode="n" aria-pressed="${st.mode === 'n'}" title="Número o decimal">12</button>
      <button type="button" data-mode="f" aria-pressed="${st.mode === 'f'}" title="Fracción apilada">${L.km('\\tfrac{a}{b}')}</button>
      <button type="button" data-mode="r" aria-pressed="${st.mode === 'r'}" title="Radical">${L.km('\\sqrt{\\ }')}</button>
      <button type="button" data-mode="p" aria-pressed="${st.mode === 'p'}" title="Múltiplo de π">π</button></span></span>`;
  }
  // Lee un casillero → {v: número, ex: exacto?, tex, form: {...}} o null.
  function readBox(st) {
    if (!st) return null;
    const P_ = x => parseSimple(x);
    if (st.mode === 'f') {
      const a = P_(st.a), b = P_(st.b); if (!a || !b || !b.v) return null;
      const exact = !a.dec && !b.dec && Number.isInteger(a.v) && Number.isInteger(b.v);
      return { v: a.v / b.v, f: exact ? F(a.v, b.v) : null, tex: `\\dfrac{${M.num(a.v)}}{${M.num(b.v)}}`, form: { frac: true, simp: exact && gcd(a.v, b.v) === 1 && b.v > 0, den: b.v } };
    }
    if (st.mode === 'r') {
      const a = st.a == null || String(st.a).trim() === '' || String(st.a).trim() === '-' ? { v: String(st.a).trim() === '-' ? -1 : 1 } : P_(st.a), r = P_(st.r), b = st.b == null || String(st.b).trim() === '' ? { v: 1 } : P_(st.b);
      if (!a || !r || !b || !b.v || r.v < 0) return null;
      const [k, rr] = M.sqrtSimp(r.v);
      return { v: a.v * Math.sqrt(r.v) / b.v, rad: { c: F(a.v * k, b.v), r: rr }, tex: `${b.v === 1 ? '' : '\\dfrac{'}${a.v === 1 ? '' : a.v === -1 ? '-' : M.num(a.v)}\\sqrt{${M.num(r.v)}}${b.v === 1 ? '' : '}{' + M.num(b.v) + '}'}`, form: { rad: true, simpRad: k === 1, ratDen: true } };
    }
    if (st.mode === 'p') {
      const a = st.a == null || String(st.a).trim() === '' ? { v: 1 } : String(st.a).trim() === '-' ? { v: -1 } : P_(st.a), b = st.b == null || String(st.b).trim() === '' ? { v: 1 } : P_(st.b);
      if (!a || !b || !b.v) return null;
      return { v: a.v * Math.PI / b.v, pi: F(a.v, b.v), tex: `${b.v === 1 ? '' : '\\dfrac{'}${a.v === 1 ? '' : a.v === -1 ? '-' : M.num(a.v)}\\pi${b.v === 1 ? '' : '}{' + M.num(b.v) + '}'}` };
    }
    const a = P_(st.a); if (!a) return null;
    return { v: a.v, f: a.f, tex: a.frac ? `\\dfrac{${a.raw[0]}}{${a.raw[1]}}` : M.num(a.v), form: { dec: a.dec, frac: a.frac, simp: a.frac ? gcd(a.raw[0], a.raw[1]) === 1 : true } };
  }
  M.readBox = readBox;
  // Igualdad de valores (exacta cuando se puede; si no, numérica muy estricta).
  const sameV = (u, ex) => {
    if (!u) return false;
    if (ex && !ex.r && !ex.pi && u.f && !u.rad && !u.pi) return eq(u.f, ex);
    return Math.abs(u.v - exVal(ex)) <= 1e-9 * Math.max(1, Math.abs(exVal(ex)));
  };
  M.sameV = sameV;
  // HTML del editor para una respuesta (spec del ejercicio) y su estado.
  M.editor = (ans, st) => {
    st = st || {};
    if (ans.t === 'num' || ans.t === 'deg') return `<div class="meditor" data-t="${ans.t}">${ans.lhs ? `<span class="mlhs">${L.km(ans.lhs + ' =')}</span>` : ''}${numBox('m0', st.m0)}${ans.t === 'deg' ? '<span class="munit">°</span>' : ans.u ? `<span class="munit">${L.km('\\mathrm{' + ans.u + '}')}</span>` : ''}</div>`;
    if (ans.t === 'pair' || ans.t === 'triple') {
      const k = ans.t === 'pair' ? 2 : 3, nm = ans.names || (k === 2 ? ['x', 'y'] : ['x', 'y', 'z']);
      return `<div class="meditor" data-t="${ans.t}">${nm.map((v, i) => `<span class="mrow"><span class="mlhs">${L.km(v + ' =')}</span>${numBox('m' + i, st['m' + i])}</span>`).join('')}</div>`;
    }
    if (ans.t === 'set') {
      const n = st.n || 1, v = ans.v || 'x';
      return `<div class="meditor" data-t="set">${st.none ? '' : Array.from({ length: n }, (_, i) => `<span class="mrow"><span class="mlhs">${L.km(n > 1 ? `${v}_{${i + 1}} =` : `${v} =`)}</span>${numBox('m' + i, st['m' + i])}</span>`).join('')}
        <span class="row mrow" style="gap:8px">${st.none ? '' : `<button type="button" class="btn small" data-act="more">+ otra solución</button>${n > 1 ? '<button type="button" class="btn small" data-act="less">− quitar</button>' : ''}`}
        <label class="mchk"><input type="checkbox" data-act="none" ${st.none ? 'checked' : ''}> No tiene solución ($\\varnothing$)</label></span></div>`.replace('$\\varnothing$', L.km('\\varnothing'));
    }
    if (ans.t === 'int') {
      const n = st.n || 1;
      const one = i => {
        const s = st['i' + i] || {};
        return `<span class="mint" data-i="${i}"><button type="button" class="mbr" data-act="bl" data-i="${i}" aria-label="Corchete izquierdo">${s.ca ? '[' : '('}</button>
          ${s.ainf ? `<span class="minf">${L.km('-\\infty')}</span>` : numBox('a' + i, s.ma)}<button type="button" class="btn small minfb" data-act="ainf" data-i="${i}" aria-pressed="${!!s.ainf}">${L.km('-\\infty')}</button>
          <span class="mcomma">,</span>
          ${s.binf ? `<span class="minf">${L.km('+\\infty')}</span>` : numBox('b' + i, s.mb)}<button type="button" class="btn small minfb" data-act="binf" data-i="${i}" aria-pressed="${!!s.binf}">${L.km('+\\infty')}</button>
          <button type="button" class="mbr" data-act="br" data-i="${i}" aria-label="Corchete derecho">${s.cb ? ']' : ')'}</button></span>`;
      };
      return `<div class="meditor" data-t="int">${st.none ? '' : Array.from({ length: n }, (_, i) => (i ? `<span class="mcup">${L.km('\\cup')}</span>` : '') + one(i)).join('')}
        <span class="row mrow" style="gap:8px">${st.none ? '' : `<button type="button" class="btn small" data-act="more">${L.km('\\cup')} otro intervalo</button>${n > 1 ? '<button type="button" class="btn small" data-act="less">− quitar</button>' : ''}`}
        <label class="mchk"><input type="checkbox" data-act="none" ${st.none ? 'checked' : ''}> Sin solución (${L.km('\\varnothing')})</label></span>
        <p class="small muted" style="margin:6px 0 0">Toca el corchete para cambiar entre abierto ( ) y cerrado [ ].</p></div>`;
    }
    return '';
  };
  // Conecta el editor: actualiza st y llama a onChange(st) (que vuelve a dibujar).
  M.bindEditor = (root, ans, st, onChange, onInput) => {
    root.querySelectorAll('[data-box]').forEach(box => {
      const id = box.dataset.box, path = boxPath(id), get = () => getP(st, path) || { mode: 'n' };
      box.querySelectorAll('input.mbox').forEach(inp => { inp.oninput = () => { const s = get(); s[inp.dataset.k] = inp.value; setP(st, path, s); if (onInput) onInput(st); }; });
      box.querySelectorAll('[data-mode]').forEach(b => { b.onclick = () => { const s = get(); s.mode = b.dataset.mode; setP(st, path, s); onChange(st, id); }; });
    });
    root.querySelectorAll('[data-act]').forEach(b => {
      const act = b.dataset.act, i = b.dataset.i;
      const h = () => {
        if (act === 'more') st.n = (st.n || 1) + 1;
        else if (act === 'less') st.n = Math.max(1, (st.n || 1) - 1);
        else if (act === 'none') st.none = b.checked;
        else { const s = st['i' + i] || (st['i' + i] = {}); if (act === 'bl') s.ca = !s.ca; if (act === 'br') s.cb = !s.cb; if (act === 'ainf') { s.ainf = !s.ainf; s.ca = false; } if (act === 'binf') { s.binf = !s.binf; s.cb = false; } }
        onChange(st);
      };
      if (b.tagName === 'INPUT') b.onchange = h; else b.onclick = h;
    });
  };
  // Caminos de estado de cada casillero: m0..m5 → st.m0 ; a0/b0 → st.i0.ma / st.i0.mb
  const boxPath = id => (/^[ab]\d+$/.test(id) ? ['i' + id.slice(1), 'm' + id[0]] : [id]);
  const getP = (o, p) => p.reduce((a, k) => (a ? a[k] : undefined), o);
  const setP = (o, p, v) => { let a = o; for (let i = 0; i < p.length - 1; i++) a = a[p[i]] || (a[p[i]] = {}); a[p[p.length - 1]] = v; };
  // ¿Hay algo escrito para poder comprobar?
  M.ready = (ans, st) => {
    if (!st) return false;
    if (ans.t === 'num' || ans.t === 'deg') return !!readBox(st.m0);
    if (ans.t === 'pair') return !!readBox(st.m0) && !!readBox(st.m1);
    if (ans.t === 'triple') return [0, 1, 2].every(i => readBox(st['m' + i]));
    if (ans.t === 'set') return !!st.none || Array.from({ length: st.n || 1 }, (_, i) => readBox(st['m' + i])).every(Boolean);
    if (ans.t === 'int') return !!st.none || Array.from({ length: st.n || 1 }, (_, i) => { const s = st['i' + i] || {}; return (s.ainf || readBox(s.ma)) && (s.binf || readBox(s.mb)); }).every(Boolean);
    return false;
  };
  // Lo que escribió, en TeX (para mostrarlo como en la hoja).
  M.userTex = (ans, st) => {
    const bt = k => { const r = readBox(k); return r ? r.tex : '?'; };
    if (ans.t === 'num') return (ans.lhs ? ans.lhs + ' = ' : '') + bt(st.m0) + (ans.u ? `\\ \\mathrm{${ans.u}}` : '');
    if (ans.t === 'deg') return bt(st.m0) + '^\\circ';
    if (ans.t === 'pair') return `\\left(${bt(st.m0)};\\ ${bt(st.m1)}\\right)`;
    if (ans.t === 'triple') return `\\left(${bt(st.m0)};\\ ${bt(st.m1)};\\ ${bt(st.m2)}\\right)`;
    if (ans.t === 'set') return st.none ? 'S = \\varnothing' : `S = \\{${Array.from({ length: st.n || 1 }, (_, i) => bt(st['m' + i])).join(';\\ ')}\\}`;
    if (ans.t === 'int') return st.none ? 'S = \\varnothing' : 'S = ' + Array.from({ length: st.n || 1 }, (_, i) => { const s = st['i' + i] || {}; return `${s.ainf ? '(' : s.ca ? '[' : '('}${s.ainf ? '-\\infty' : bt(s.ma)},\\ ${s.binf ? '+\\infty' : bt(s.mb)}${s.binf ? ')' : s.cb ? ']' : ')'}`; }).join(' \\cup ');
    return '';
  };
  // Respuesta correcta en TeX.
  M.ansTex = ans => {
    if (ans.t === 'num') return (ans.lhs ? ans.lhs + ' = ' : '') + (ans.dec && ans.v && ans.v.d != null && M.terminating(ans.v) ? num(val(ans.v)) : exTex(ans.v)) + (ans.u ? `\\ \\mathrm{${ans.u}}` : '');
    if (ans.t === 'deg') return exTex(ans.v) + '^\\circ';
    if (ans.t === 'pair' || ans.t === 'triple') return `\\left(${ans.v.map(exTex).join(';\\ ')}\\right)`;
    if (ans.t === 'set') return 'S = ' + (ans.v.length ? `\\{${ans.v.map(exTex).join(';\\ ')}\\}` : '\\varnothing');
    if (ans.t === 'int') return 'S = ' + M.iv(ans.v);
    return '';
  };
  // Comprueba. Devuelve {ok, msg, mis}. Formas equivalentes valen, salvo ans.forma: 'simplificada' | 'racionalizada' | 'fraccion'.
  M.check = (ans, st, q) => {
    const bad = (msg, mis) => ({ ok: false, msg: msg || '', mis: mis || null });
    if (ans.t === 'num' || ans.t === 'deg') {
      const u = readBox(st.m0); if (!u) return bad('No entendí lo que escribiste. Usa los botones para fracción, radical o π.');
      if (!sameV(u, ans.v)) {
        // ¿Coincide con un error típico (un distractor)?
        const i = q && q.vals ? q.vals.findIndex((x, k) => k !== q.c && x != null && Math.abs(u.v - x) <= 1e-9 * Math.max(1, Math.abs(x))) : -1;
        return bad('', i >= 0 ? q.mis[i] : null);
      }
      if (ans.forma === 'simplificada' && u.form && u.form.frac && !u.form.simp) return { ok: false, msg: 'El valor es correcto, pero piden la fracción simplificada: divide numerador y denominador para su MCD.', forma: true };
      if (ans.forma === 'fraccion' && u.form && u.form.dec) return { ok: false, msg: 'El valor es correcto, pero piden la respuesta como fracción.', forma: true };
      if (ans.forma === 'racionalizada' && u.form && u.form.rad && !u.form.simpRad) return { ok: false, msg: 'El valor es correcto, pero simplifica el radical (saca los cuadrados perfectos).', forma: true };
      return { ok: true, msg: '' };
    }
    if (ans.t === 'pair' || ans.t === 'triple') {
      const us = ans.v.map((_, i) => readBox(st['m' + i]));
      if (us.some(x => !x)) return bad('Completa todos los casilleros.');
      if (us.every((u, i) => sameV(u, ans.v[i]))) return { ok: true, msg: '' };
      if (ans.t === 'pair' && sameV(us[0], ans.v[1]) && sameV(us[1], ans.v[0])) return bad('Tienes los valores, pero al revés: el primero es ' + (ans.names ? ans.names[0] : 'x') + '.', 'orden');
      return bad('');
    }
    if (ans.t === 'set') {
      if (st.none) return ans.v.length ? bad('Sí tiene solución.') : { ok: true, msg: '' };
      const us = Array.from({ length: st.n || 1 }, (_, i) => readBox(st['m' + i]));
      if (us.some(x => !x)) return bad('Completa todos los casilleros.');
      const left = ans.v.slice(); let extra = 0;
      us.forEach(u => { const k = left.findIndex(v => sameV(u, v)); if (k >= 0) left.splice(k, 1); else extra++; });
      if (!left.length && !extra) return { ok: true, msg: '' };
      if (!extra && left.length) return bad(`Te falta ${left.length === 1 ? 'una solución' : left.length + ' soluciones'}.`, ans.missMis || null);
      if (extra && !left.length) return bad('Sobra un valor: revisa si alguna solución no sirve (raíz extraña o fuera del dominio).', ans.extraMis || null);
      return bad('');
    }
    if (ans.t === 'int') {
      if (st.none) return ans.v.length ? bad('Sí tiene solución.') : { ok: true, msg: '' };
      const us = Array.from({ length: st.n || 1 }, (_, i) => { const s = st['i' + i] || {}; return { a: s.ainf ? null : readBox(s.ma), b: s.binf ? null : readBox(s.mb), ca: !!s.ca && !s.ainf, cb: !!s.cb && !s.binf }; });
      const same = (u, e) => (e.a == null ? u.a == null : u.a && sameV(u.a, e.a)) && (e.b == null ? u.b == null : u.b && sameV(u.b, e.b));
      if (us.length !== ans.v.length) return bad(ans.v.length > us.length ? 'La solución tiene más de un intervalo (unión).' : '');
      const used = []; let brk = false, ok = true;
      us.forEach(u => { const k = ans.v.findIndex((e, j) => !used.includes(j) && same(u, e)); if (k < 0) { ok = false; return; } used.push(k); const e = ans.v[k]; if ((e.a != null && !!e.ca !== u.ca) || (e.b != null && !!e.cb !== u.cb)) brk = true; });
      if (ok && !brk) return { ok: true, msg: '' };
      if (ok && brk) return bad('Los extremos están bien, pero revisa los corchetes: [ ] incluye el extremo y ( ) no lo incluye.', 'corchete');
      return bad('');
    }
    return bad('');
  };
})();
