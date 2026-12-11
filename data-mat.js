/* Rumbo · Matemática para los exámenes de admisión de la EPN y de la USFQ (PAA).
 * El temario (subtemas, etiquetas EPN/PAA/AMBOS, prerrequisitos, umbrales y formatos) está en temario-mat.js.
 * Aquí va el contenido: clase tipo pizarra, ejemplos resueltos, preguntas de comprensión, errores comunes y
 * PLANTILLAS de ejercicios. Cada plantilla genera ejercicios nuevos (cambian números, contexto, incógnita y
 * representación). La respuesta se calcula con aritmética EXACTA (fracciones y radicales, nunca se redondea)
 * y los distractores salen de errores típicos reales (catálogo MIS), así la opción elegida delata el error.
 * Estilo: ejercicios ORIGINALES al modo de Stewart, Redlin y Watson (Precálculo), Moise y Downs (Geometría
 * moderna) y Lehmann (Geometría analítica). No se copian enunciados de libros ni de pruebas oficiales.
 * Todo se entrena SIN calculadora: valores que se resuelven a mano.
 * Requiere, antes en index.html: katex.min.js, temario-mat.js, fis-motor.js y mat-motor.js.
 */
(function () {
  'use strict';
  const L = window.RFIS, T = window.RUMBO_TEMARIO_MAT, M = window.RMAT;
  if (!L || !T || !M) { console.error('Rumbo: data-mat.js necesita fis-motor.js, mat-motor.js y temario-mat.js antes en index.html.'); return; }
  const tx = String.raw;
  const { F, fr, num, rad, poly, lin, add, sub, mul, div, neg, pow, val, eq, isInt, abs, gcd, lcm } = M;
  const SET = M.set, IV = M.iv, PT = M.pt;
  const $ = s => '$' + s + '$';
  const shuf = (R, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R.int(0, i); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  const pickN = (R, a, k) => shuf(R, a).slice(0, k);
  const nz = (R, a, b) => { let x = 0; while (!x) x = R.int(a, b); return x; };          // entero distinto de 0
  const sg = x => (x < 0 ? '-' : '+');                                                    // signo para encadenar
  const pm = x => (x < 0 ? tx`- ${-x}` : tx`+ ${x}`);                                       // "+ 3" / "- 3"
  const P_ = x => M.par(typeof x === 'number' ? String(x) : x);                           // (−3) entre paréntesis
  const TX = x => M.exTex(norm(x));                                                       // TeX de un valor exacto
  // Valor exacto normalizado: entero o decimal → fracción; {c, r} radical; {pi} múltiplo de π.
  function norm(x) {
    if (x == null) return x;
    if (typeof x === 'number') return F(x);
    if (x.r != null) { const [k, r] = M.sqrtSimp(x.r); const c = mul(x.c, k); return r === 1 ? c : { c, r }; }
    if (x.pi != null) return { pi: F(x.pi) };
    return F(x);
  }
  const sameEx = (a, b) => { a = norm(a); b = norm(b); if (a.r || b.r) return !!(a.r && b.r && a.r === b.r && eq(a.c, b.c)); if (a.pi || b.pi) return !!(a.pi && b.pi && eq(a.pi, b.pi)); return eq(a, b); };
  // Valor en Python/SymPy (para la verificación automática de las respuestas).
  const PY = x => { x = norm(x); if (x.r) return `Rational(${x.c.n},${x.c.d})*sqrt(${x.r})`; if (x.pi) return `Rational(${x.pi.n},${x.pi.d})*pi`; return `Rational(${x.n},${x.d})`; };
  const PYset = vs => (vs.length ? `FiniteSet(${vs.map(PY).join(',')})` : 'EmptySet');
  const PYiv = I => (!I.length ? 'EmptySet' : `Union(${I.map(i => `Interval(${i.a == null ? '-oo' : PY(i.a)},${i.b == null ? 'oo' : PY(i.b)},${i.a == null || !i.ca ? 'True' : 'False'},${i.b == null || !i.cb ? 'True' : 'False'})`).join(',')})`);

  // ---------- Opciones ----------
  // Numérica exacta: la correcta y distractores con el error que delatan. Si faltan, se completa con vecinos
  // (sin error asociado). Siempre 5 opciones: la app muestra 4 (estilo EPN) o 5 (estilo PAA).
  // o: { u: unidad, lhs: 'x', deg: true, forma: 'simplificada'|'fraccion'|'racionalizada', pos: solo positivos, mixed, dec }
  function autoExtra(a) {
    a = norm(a);
    if (a.r) return [{ c: add(a.c, 1), r: a.r }, { c: neg(a.c), r: a.r }, { c: mul(a.c, 2), r: a.r }, mul(a.c, a.r), { c: a.c, r: a.r + 1 }].map(v => ({ v }));
    if (a.pi) return [{ pi: mul(a.pi, 2) }, { pi: div(a.pi, 2) }, { pi: add(a.pi, 1) }, mul(a.pi, 3), { pi: neg(a.pi) }].map(v => ({ v }));
    if (isInt(a)) { const n = a.n, s = Math.max(1, Math.round(Math.abs(n) / 10)); return [n + s, n - s, n + 2 * s, n * 2 || 3, n - 2 * s, -n || 4, n + 3 * s].map(v => ({ v })); }
    return [add(a, 1), sub(a, 1), F(a.d, a.n || 1), F(a.n + 1, a.d), F(a.n, a.d + 1), neg(a), mul(a, 2)].map(v => ({ v }));
  }
  // Opciones en el formato del ejercicio: porcentajes y dinero en decimal (dinero con 2 decimales), nunca como fracción.
  // Solo cambia cómo se muestra el número; el valor guardado es el mismo.
  const optTex = (x, o) => { x = norm(x); o = o || {}; const plano = !x.r && !x.pi, din = o.money || o.u === 'USD', pct = o.u === '\\%', red = din || pct || o.redondea;
    let t = o.mixed && plano ? M.mixed(x) : plano && !isInt(x) && (o.dec || red) && (red || M.terminating(x)) ? (din || !M.terminating(x) ? num(val(x), 2) : num(val(x))) : TX(x);
    if (o.deg) t += '^{\\circ}'; if (o.u) t += tx`\ \mathrm{${o.u}}`; return $(t); };
  function NX(ans, dis, o) {
    o = o || {}; ans = norm(ans);
    const out = [{ t: optTex(ans, o), v: M.exVal(ans) }], seen = [ans];
    const tryAdd = d => {
      if (out.length >= 5 || d == null || d.v == null) return;
      let x, xv; try { x = norm(d.v); xv = M.exVal(x); } catch (e) { return; }
      if (!isFinite(xv)) return;
      if (o.pos && xv <= 0) return;
      if (o.max != null && xv > o.max) return;
      if (seen.some(s => sameEx(s, x)) || out.some(z => z.t === optTex(x, o))) return;
      seen.push(x); out.push({ t: optTex(x, o), v: xv, mis: d.mis || null, e: d.e || null });
    };
    (dis || []).forEach(tryAdd);
    if (out.length < 5) autoExtra(ans).forEach(tryAdd);
    if (out.length < 5 && o.max != null && !ans.r && !ans.pi) [F(ans.n, ans.d + 2), F(Math.max(1, ans.n - 1), ans.d), F(1, ans.d), F(ans.n, 2 * ans.d), F(ans.n + 2, ans.d + 3), F(1, 2), F(1, 3), F(2, 3), F(1, 4), F(3, 4), F(1, 5)].forEach(v => tryAdd({ v }));
    if (out.length < 5) [1, 2, 3, 5, 7, 10, 12].forEach(k => tryAdd({ v: ans.r ? { c: add(ans.c, k), r: ans.r } : ans.pi ? { pi: add(ans.pi, k) } : add(ans, k) }));
    const a = { t: o.deg ? 'deg' : 'num', v: ans };
    if (o.lhs) a.lhs = o.lhs; if (o.u) a.u = o.u; if (o.forma) a.forma = o.forma; if (o.dec || o.money || o.redondea || o.u === '\\%' || o.u === 'USD') a.dec = true;
    return out.length >= 4 ? { o: out, sort: true, ans: a, sy: { a: PY(ans) } } : null;
  }
  // Conjunto solución: vals (exactos) y distractores [{v: [..], mis}].
  function NS(vals, dis, o) {
    o = o || {};
    const S = vs => $(tx`S = ` + SET(vs.map(norm).sort((p, q) => M.exVal(p) - M.exVal(q)).map(TX))), out = [{ t: S(vals) }];
    (dis || []).forEach(d => { if (out.length < 5 && !out.some(z => z.t === S(d.v))) out.push({ t: S(d.v), mis: d.mis || null, e: d.e || null }); });
    const xs = [vals.map(v => neg(v)), vals.length > 1 ? [vals[0]] : [add(vals[0] || 0, 1)], [], vals.concat([0]), vals.map(v => add(v, 1)), vals.concat([1]), vals.map(v => sub(v, 2)), [F(-1)], [F(2)]];
    xs.forEach(v => { if (out.length < 5 && !out.some(z => z.t === S(v))) out.push({ t: S(v) }); });
    return { o: out, ans: { t: 'set', v: vals.map(norm), missMis: o.missMis, extraMis: o.extraMis }, sy: { a: PYset(vals) } };
  }
  // Intervalos: I = [{a, b, ca, cb}] (a/b null = ∓∞).
  function NI(I, dis) {
    const S = J => $(tx`S = ` + IV(J)), out = [{ t: S(I) }];
    (dis || []).forEach(d => { if (out.length < 5 && !out.some(z => z.t === S(d.v))) out.push({ t: S(d.v), mis: d.mis || null, e: d.e || null }); });
    const flip = I.map(i => ({ a: i.a, b: i.b, ca: !i.ca, cb: !i.cb }));
    [flip, [{ a: null, b: null }], []].forEach(v => { if (out.length < 5 && !out.some(z => z.t === S(v))) out.push({ t: S(v) }); });
    return { o: out, ans: { t: 'int', v: I.map(i => ({ a: i.a == null ? null : norm(i.a), b: i.b == null ? null : norm(i.b), ca: !!i.ca, cb: !!i.cb })) }, sy: { a: PYiv(I) } };
  }
  // Par o terna ordenada.
  function NP(vs, dis, names) {
    const S = w => $(tx`\left(${w.map(TX).join(';\ ')}\right)`), out = [{ t: S(vs) }];
    (dis || []).forEach(d => { if (out.length < 5 && !out.some(z => z.t === S(d.v))) out.push({ t: S(d.v), mis: d.mis || null, e: d.e || null }); });
    [vs.slice().reverse(), vs.map(neg), vs.map(v => add(v, 1)), vs.map((v, i) => (i ? v : neg(v))), vs.map((v, i) => (i ? neg(v) : v)), vs.map(v => sub(v, 2)), vs.map(v => mul(v, 2))].forEach(v => { if (out.length < 5 && !out.some(z => z.t === S(v))) out.push({ t: S(v) }); });
    const a = { t: vs.length === 2 ? 'pair' : 'triple', v: vs.map(norm) }; if (names) a.names = names;
    return { o: out, ans: a, sy: { a: `Tuple(${vs.map(PY).join(',')})` } };
  }
  // Opciones de texto o de expresión: la correcta + 4 distractores (texto con $...$ o {t, mis}).
  function CON(R, ok, wr, keep) {
    const seen = new Set([ok]), w = [];
    (keep ? wr : shuf(R, wr)).forEach(x => { const o = typeof x === 'string' ? { t: x } : x; if (w.length < 4 && o && o.t && !seen.has(o.t)) { seen.add(o.t); w.push(o); } });
    return w.length >= 4 ? { o: [{ t: ok }].concat(w) } : null;
  }
  // Expresiones en TeX como opciones ($...$ automático).
  const EX = (R, ok, wr) => CON(R, $(ok), wr.map(x => (typeof x === 'string' ? $(x) : { t: $(x.t), mis: x.mis, e: x.e })));
  const X = (base, extra) => (base ? Object.assign(base, extra, base.sy && extra.sy ? { sy: Object.assign({}, base.sy, extra.sy) } : {}) : null);
  // Pregunta de comprensión a partir de variantes.
  const CV = variants => R => { const v0 = R.pick(variants); const v = typeof v0 === 'function' ? v0(R) : v0; return v && X(CON(R, v.ok, v.wr), { q: v.q, fig: v.fig, sol: v.s, h: v.h, kind: 'concepto', key: v.k }); };
  // "¿En qué paso está el error?": pasos de un estudiante, uno con un error típico.
  function STEPERR(R, o) {
    const n = o.steps.length, opts = o.steps.map((_, i) => ({ t: `Paso ${i + 1}`, v: i + 1 })).concat([{ t: 'Ningún paso tiene error', v: n + 1 }]);
    [['Todos los pasos tienen error', n + 2], ['Falta un paso, pero ninguno está mal', n + 3]].forEach(([t, v]) => { if (opts.length < 5) opts.push({ t, v }); });
    const ok = opts[o.bad == null ? n : o.bad], wr = opts.filter(x => x !== ok).map(x => Object.assign({ mis: x.v === n + 1 && o.bad != null ? o.mis || null : null }, x));  // decir «no hay error» delata la idea equivocada
    return {
      q: `${o.intro} ¿En qué paso está el primer error?$$\\begin{aligned}${o.steps.map((s, i) => tx`&\text{Paso ${i + 1}:}\quad ${s}`).join('\\\\')}\\end{aligned}$$`,
      o: [ok].concat(wr).slice(0, 5), sort: true, kind: 'concepto',
      sol: { piden: 'Encontrar el primer paso que no es válido.', estrategia: 'Revisa cada paso con la regla que lo justifica.', txt: o.why, res: o.bad == null ? tx`\text{No hay error}` : tx`\text{Paso ${o.bad + 1}}` },
      key: 'se|' + o.steps.join('|')
    };
  }
  // "¿Qué propiedad se usó?"
  function PROP(R, o) {
    return X(CON(R, o.ok, o.wr), { q: `¿Qué propiedad justifica el paso $${o.from} \\;\\Rightarrow\\; ${o.to}$?`, kind: 'concepto', sol: { piden: 'La propiedad que permite pasar de una expresión a la otra.', txt: o.why, res: tx`\text{${o.ok.replace(/\$/g, '')}}` }, key: 'pr|' + o.from + o.to });
  }
  // Clase tipo pizarra: la idea, la regla o teorema, cuándo sí, cuándo NO y por qué funciona.
  const BOARD = o => `<div class="board"><h4>La idea</h4>${o.idea}<div class="law">${o.regla}</div>
    <div class="when"><div><b>Cuándo sí</b>${o.si}</div><div><b>Cuándo NO</b>${o.no}</div></div>
    <h4>Por qué funciona</h4>${o.porque}${o.extra || ''}</div>`;

  // ---------- Errores típicos (se detectan por la opción elegida o la respuesta escrita, y la certeza) ----------
  // tipo: conceptual, procedimiento, signo, lectura o cálculo.
  const MIS = {
    'binom2': { tipo: 'conceptual', t: '(a + b)² = a² + b²', exp: '$(a+b)^2 = (a+b)(a+b) = a^2 + 2ab + b^2$. Falta el doble producto $2ab$. Con números: $(3+4)^2 = 49$, pero $3^2 + 4^2 = 25$.' },
    'raiz-suma': { tipo: 'conceptual', t: '√(a + b) = √a + √b', exp: 'La raíz no se reparte en una suma: $\\sqrt{9+16} = \\sqrt{25} = 5$, pero $\\sqrt{9} + \\sqrt{16} = 7$. Sí se reparte en un producto: $\\sqrt{ab} = \\sqrt{a}\\,\\sqrt{b}$ (con $a, b \\ge 0$).' },
    'cancela-terminos': { tipo: 'conceptual', t: 'Cancelar términos en lugar de factores', exp: 'Solo se simplifica lo que MULTIPLICA a todo el numerador y a todo el denominador: $\\dfrac{x+3}{x} \\ne 3$. Primero factoriza: $\\dfrac{x^2-9}{x-3} = \\dfrac{(x-3)(x+3)}{x-3} = x+3$.' },
    'menos-parentesis': { tipo: 'signo', t: '−(a − b) = −a − b', exp: 'El signo menos delante de un paréntesis cambia el signo de TODOS los términos: $-(a-b) = -a + b$.' },
    'menos-cuadrado': { tipo: 'signo', t: '−3² = 9', exp: 'El exponente se aplica solo al número que toca: $-3^2 = -(3^2) = -9$. En cambio $(-3)^2 = 9$.' },
    'inv-suma': { tipo: 'conceptual', t: '1/(a + b) = 1/a + 1/b', exp: '$\\dfrac{1}{2+3} = \\dfrac{1}{5}$, pero $\\dfrac12 + \\dfrac13 = \\dfrac56$. Una fracción no se separa por el denominador.' },
    'frac-suma': { tipo: 'conceptual', t: 'Sumar fracciones sumando numeradores y denominadores', exp: '$\\dfrac{a}{b} + \\dfrac{c}{d} = \\dfrac{ad + bc}{bd}$, no $\\dfrac{a+c}{b+d}$. Primero se busca un denominador común.' },
    'exp-cero': { tipo: 'conceptual', t: 'x⁰ = 0', exp: 'Para $x \\ne 0$: $x^0 = 1$, porque $\\dfrac{x^n}{x^n} = x^{n-n} = x^0$ y también vale 1.' },
    'exp-neg': { tipo: 'conceptual', t: 'a⁻ⁿ = −aⁿ', exp: 'El exponente negativo no hace negativo al número: indica el recíproco. $a^{-n} = \\dfrac{1}{a^n}$; por ejemplo $2^{-3} = \\dfrac18$.' },
    'ineq-signo': { tipo: 'procedimiento', t: 'No invertir la desigualdad al multiplicar o dividir por un negativo', exp: 'Si $-2x < 6$, al dividir para $-2$ el sentido cambia: $x > -3$. Comprueba con un número: $x = 0$ cumple $-2(0) < 6$ y también $0 > -3$.' },
    'abs-neg': { tipo: 'conceptual', t: 'Creer que |x| = −3 tiene solución', exp: 'El valor absoluto es una distancia: nunca es negativo. $|x| = -3$ no tiene solución, $S = \\varnothing$.' },
    'divide-x': { tipo: 'procedimiento', t: 'Perder soluciones al dividir para x', exp: 'En $x^2 = 5x$, dividir para $x$ pierde $x = 0$. Lo correcto: $x^2 - 5x = 0 \\Rightarrow x(x-5) = 0 \\Rightarrow x = 0$ o $x = 5$.' },
    'raiz-extrana': { tipo: 'procedimiento', t: 'No comprobar las raíces extrañas', exp: 'Al elevar al cuadrado o multiplicar por una expresión con $x$ pueden aparecer valores que no cumplen la ecuación original. Siempre se reemplazan en la ecuación ORIGINAL.' },
    'pct-ida-vuelta': { tipo: 'conceptual', t: '+20 % y luego −20 % vuelve al valor original', exp: 'Los porcentajes sucesivos se multiplican: $1{,}2 \\cdot 0{,}8 = 0{,}96$, es decir, baja 4 %. El segundo porcentaje se calcula sobre un valor distinto.' },
    'pct-base': { tipo: 'conceptual', t: 'Calcular el porcentaje sobre la cantidad equivocada', exp: 'El porcentaje de cambio se calcula sobre el valor ORIGINAL: $\\dfrac{\\text{nuevo} - \\text{original}}{\\text{original}} \\cdot 100\\,\\%$.' },
    'media-mediana': { tipo: 'conceptual', t: 'Confundir media y mediana', exp: 'La media es la suma dividida para la cantidad de datos. La mediana es el dato del centro con los datos ORDENADOS (o el promedio de los dos centrales).' },
    'pendiente-inv': { tipo: 'procedimiento', t: 'Invertir la pendiente (Δx/Δy)', exp: 'La pendiente es $m = \\dfrac{\\Delta y}{\\Delta x} = \\dfrac{y_2 - y_1}{x_2 - x_1}$: lo vertical arriba, lo horizontal abajo.' },
    'centro-signo': { tipo: 'signo', t: 'Signo equivocado en el centro de la circunferencia', exp: 'En $(x-h)^2 + (y-k)^2 = r^2$ el centro es $(h;\\ k)$. Si dice $(x+2)^2$, entonces $h = -2$.' },
    'sen-suma': { tipo: 'conceptual', t: 'sen(A + B) = sen A + sen B', exp: 'El seno no se reparte: $\\operatorname{sen}(30^\\circ + 60^\\circ) = \\operatorname{sen} 90^\\circ = 1$, pero $\\operatorname{sen}30^\\circ + \\operatorname{sen}60^\\circ = \\tfrac12 + \\tfrac{\\sqrt3}{2} \\ne 1$.' },
    'sem-cong': { tipo: 'conceptual', t: 'Confundir semejanza con congruencia', exp: 'Congruentes ($\\cong$): misma forma y mismo tamaño. Semejantes ($\\sim$): misma forma (ángulos iguales, lados proporcionales), no necesariamente el mismo tamaño.' },
    'area-k': { tipo: 'conceptual', t: 'Creer que el área crece con k (y no con k²)', exp: 'Si las longitudes se multiplican por $k$, el área se multiplica por $k^2$ y el volumen por $k^3$. Duplicar el lado de un cuadrado cuadruplica su área.' },
    'figura-escala': { tipo: 'lectura', t: 'Suponer medidas por cómo se ve la figura', exp: 'Si dice «la figura no está necesariamente a escala», solo valen los datos y las marcas (rayitas, ángulo recto, flechas de paralelas). Un ángulo que «parece» recto no lo es si no está marcado.' },
    'caso-ambiguo': { tipo: 'conceptual', t: 'Ignorar el caso ambiguo de la ley de senos', exp: 'Con dos lados y un ángulo no comprendido (LLA) puede haber 0, 1 o 2 triángulos: si $\\operatorname{sen} B$ da un valor entre 0 y 1, también sirve el suplemento $180^\\circ - B$ cuando la suma de ángulos lo permite.' },
    'jerarquia': { tipo: 'procedimiento', t: 'Operar de izquierda a derecha sin respetar la jerarquía', exp: 'Orden: signos de agrupación, potencias y raíces, multiplicaciones y divisiones (de izquierda a derecha), sumas y restas (de izquierda a derecha).' },
    'mcm-mcd': { tipo: 'conceptual', t: 'Confundir MCD con mcm', exp: 'El MCD es el mayor número que divide a todos (sirve para simplificar y repartir en partes iguales). El mcm es el menor múltiplo común (sirve para sumar fracciones y para «cuándo vuelven a coincidir»).' },
    'exp-suma': { tipo: 'conceptual', t: 'Multiplicar exponentes al multiplicar potencias', exp: 'Al multiplicar potencias de igual base se SUMAN los exponentes: $a^m a^n = a^{m+n}$. Se multiplican solo en la potencia de una potencia: $(a^m)^n = a^{mn}$.' },
    'conteo-suma': { tipo: 'conceptual', t: 'Sumar en lugar de multiplicar al contar', exp: 'Si una elección se hace de $m$ formas Y después otra de $n$ formas, hay $m \\cdot n$ formas en total (principio multiplicativo). Se suma solo cuando es una U otra (casos que no se mezclan).' },
    'prob-union': { tipo: 'conceptual', t: 'Contar dos veces la intersección', exp: '$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$: los que están en ambos se cuentan dos veces si solo se suma.' },
    'pitagoras': { tipo: 'procedimiento', t: 'Usar mal el teorema de Pitágoras', exp: 'En un triángulo rectángulo $c^2 = a^2 + b^2$, donde $c$ es la hipotenusa (el lado opuesto al ángulo recto, el más largo). Para un cateto se resta: $a^2 = c^2 - b^2$.' },
    'sohcahtoa': { tipo: 'procedimiento', t: 'Confundir seno, coseno y tangente', exp: '$\\operatorname{sen}\\theta = \\dfrac{\\text{opuesto}}{\\text{hipotenusa}}$, $\\cos\\theta = \\dfrac{\\text{adyacente}}{\\text{hipotenusa}}$, $\\tan\\theta = \\dfrac{\\text{opuesto}}{\\text{adyacente}}$, siempre respecto al ángulo $\\theta$.' },
    'perim-area': { tipo: 'conceptual', t: 'Confundir perímetro con área', exp: 'El perímetro es la longitud del borde (unidades: cm). El área es la superficie encerrada (unidades: cm²).' },
    'orden': { tipo: 'lectura', t: 'Invertir el orden del par o de la operación', exp: 'En un par ordenado el primer número es $x$ y el segundo $y$. En «a menos b» el orden importa: $a - b$.' },
    'corchete': { tipo: 'procedimiento', t: 'Usar el corchete equivocado en un intervalo', exp: 'Con $\\le$ o $\\ge$ el extremo SÍ está: corchete $[\\ ]$. Con $<$ o $>$ el extremo NO está: paréntesis $(\\ )$. En $\\pm\\infty$ siempre va paréntesis.' },
    'radian': { tipo: 'conceptual', t: 'Confundir grados con radianes', exp: '$180^\\circ = \\pi$ rad. Para pasar de grados a radianes se multiplica por $\\dfrac{\\pi}{180^\\circ}$; de radianes a grados, por $\\dfrac{180^\\circ}{\\pi}$.' },
    'lectura': { tipo: 'lectura', t: 'Responder otra cosa de la que se pregunta', exp: 'Antes de responder, vuelve a leer qué piden: ¿el valor de $x$ o el de $2x+1$? ¿el total o la parte? ¿el área o el perímetro?' },
    'calculo': { tipo: 'cálculo', t: 'Error de cálculo', exp: 'El planteamiento estaba bien, pero hubo un error al operar. Revisa cada cuenta y comprueba el resultado al final.' }
  };
  // Microlecciones: lo justo del prerrequisito exacto cuando fallas dos veces seguidas el mismo tipo de ejercicio.
  const MICRO = {
    jer: { t: 'Jerarquía de operaciones', tema: 'mt02', html: 'Primero lo de adentro de los paréntesis; después potencias y raíces; luego multiplicaciones y divisiones de izquierda a derecha; al final sumas y restas. Ejemplo: $8 - 2 \\cdot 3^2 = 8 - 2 \\cdot 9 = 8 - 18 = -10$.' },
    frac: { t: 'Sumar y simplificar fracciones', tema: 'mt03', html: 'Para sumar: denominador común (el mcm). $\\dfrac{1}{4} + \\dfrac{1}{6} = \\dfrac{3}{12} + \\dfrac{2}{12} = \\dfrac{5}{12}$. Para simplificar: divide arriba y abajo para el MCD. Para dividir: multiplica por el recíproco.' },
    signos: { t: 'Leyes de los signos', tema: 'mt11', html: 'Producto o cociente de signos iguales: positivo. De signos distintos: negativo. Un menos delante de un paréntesis cambia todos los signos de adentro: $-(3 - x) = -3 + x$.' },
    exp: { t: 'Leyes de los exponentes', tema: 'mt14', html: '$a^m a^n = a^{m+n}$, $\\dfrac{a^m}{a^n} = a^{m-n}$, $(a^m)^n = a^{mn}$, $a^0 = 1$, $a^{-n} = \\dfrac{1}{a^n}$, $a^{1/n} = \\sqrt[n]{a}$.' },
    rad: { t: 'Simplificar radicales', tema: 'mt14', html: 'Busca el mayor cuadrado perfecto que divide al radicando: $\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}$. Para racionalizar $\\dfrac{a}{\\sqrt{b}}$ multiplica arriba y abajo por $\\sqrt{b}$.' },
    pct: { t: 'Porcentajes', tema: 'mt15', html: '$p\\,\\%$ de $N$ es $\\dfrac{p}{100}N$. Aumentar $p\\,\\%$ es multiplicar por $1 + \\dfrac{p}{100}$; disminuir, por $1 - \\dfrac{p}{100}$. Varios cambios seguidos se multiplican.' },
    prod: { t: 'Productos notables', tema: 'mt22', html: '$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$; $(a+b)(a-b) = a^2 - b^2$; $(x+a)(x+b) = x^2 + (a+b)x + ab$.' },
    fact: { t: 'Factorizar', tema: 'mt23', html: 'En orden: 1) factor común; 2) diferencia de cuadrados $a^2 - b^2 = (a-b)(a+b)$; 3) trinomio $x^2 + bx + c = (x+p)(x+q)$ con $p+q = b$ y $pq = c$; 4) trinomio cuadrado perfecto. Comprueba multiplicando.' },
    lineal: { t: 'Resolver una ecuación lineal', tema: 'mt31', html: 'Quita denominadores multiplicando TODO por el mcm, quita paréntesis, junta las $x$ en un lado y los números en el otro, y divide. Comprueba reemplazando.' },
    cuad: { t: 'Fórmula general', tema: 'mt33', html: 'Para $ax^2 + bx + c = 0$: $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$. Si $\\Delta = b^2 - 4ac < 0$ no hay soluciones reales; si $\\Delta = 0$, hay una (doble).' },
    ineq: { t: 'Inecuaciones', tema: 'mt35', html: 'Se resuelven como ecuaciones, pero al multiplicar o dividir por un negativo se invierte el sentido. La respuesta es un intervalo: con $\\le$ corchete, con $<$ paréntesis.' },
    pend: { t: 'Pendiente de una recta', tema: 'mt65', html: '$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$. Recta: $y - y_1 = m(x - x_1)$. Paralelas: misma pendiente. Perpendiculares: $m_1 m_2 = -1$.' },
    ang: { t: 'Ángulos entre paralelas', tema: 'mt53', html: 'Si dos paralelas son cortadas por una transversal: los ángulos correspondientes y los alternos internos son iguales; los conjugados internos suman $180^\\circ$. En un triángulo los ángulos suman $180^\\circ$.' },
    pit: { t: 'Teorema de Pitágoras', tema: 'mt55', html: 'En un triángulo rectángulo con hipotenusa $c$: $c^2 = a^2 + b^2$. Ternas útiles: 3-4-5, 5-12-13, 8-15-17, 7-24-25 y sus múltiplos.' },
    trig: { t: 'Razones trigonométricas', tema: 'mt62', html: 'Respecto al ángulo $\\theta$: $\\operatorname{sen}\\theta = \\dfrac{\\text{op}}{\\text{hip}}$, $\\cos\\theta = \\dfrac{\\text{ady}}{\\text{hip}}$, $\\tan\\theta = \\dfrac{\\text{op}}{\\text{ady}}$. Valores: $\\operatorname{sen}30^\\circ = \\tfrac12$, $\\cos 30^\\circ = \\tfrac{\\sqrt3}{2}$, $\\operatorname{sen}45^\\circ = \\cos 45^\\circ = \\tfrac{\\sqrt2}{2}$.' },
    area: { t: 'Áreas básicas', tema: 'mt05', html: 'Rectángulo $b\\,h$; triángulo $\\dfrac{b\\,h}{2}$; trapecio $\\dfrac{(B+b)\\,h}{2}$; círculo $\\pi r^2$ (perímetro $2\\pi r$).' },
    conj: { t: 'Contar con conjuntos', tema: 'mt16', html: '$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$. En un diagrama de Venn llena primero la intersección y después el resto de cada conjunto.' },
    prop: { t: 'Proporciones', tema: 'mt15', html: 'Si $\\dfrac{a}{b} = \\dfrac{c}{d}$ entonces $a\\,d = b\\,c$ (productos cruzados). Directa: si una se duplica, la otra también. Inversa: si una se duplica, la otra se reduce a la mitad.' }
  };
  const C = {};   // contenido por subtema

  // =====================================================================================
  // NIVEL 0 · Bases (solo si el diagnóstico lo pide)
  // =====================================================================================
  Object.assign(MIS, {
    'div-frac': { tipo: 'procedimiento', t: 'Dividir fracciones sin invertir la segunda', exp: 'Dividir es multiplicar por el recíproco: $\\dfrac{a}{b} \\div \\dfrac{c}{d} = \\dfrac{a}{b} \\cdot \\dfrac{d}{c}$.' },
    'den-mayor': { tipo: 'conceptual', t: 'Creer que un denominador mayor da una fracción mayor', exp: 'Con el mismo numerador, cuanto mayor el denominador, MÁS PEQUEÑAS son las partes: $\\dfrac13 > \\dfrac15$. Para comparar, usa denominador común o productos cruzados.' },
    'signo-sust': { tipo: 'signo', t: 'No usar paréntesis al reemplazar un número negativo', exp: 'Al reemplazar $x = -2$ en $x^2$ se escribe $(-2)^2 = 4$. Sin paréntesis se obtiene $-2^2 = -4$, que es otra cosa.' },
    'tri-mitad': { tipo: 'procedimiento', t: 'Olvidar dividir para 2 el área del triángulo', exp: 'Un triángulo es la mitad de un rectángulo con la misma base y altura: $A = \\dfrac{b\\,h}{2}$.' },
    'cero-cociente': { tipo: 'procedimiento', t: 'Olvidar el cero en el cociente de la división larga', exp: 'Cada vez que bajas una cifra y el número todavía es menor que el divisor, escribes 0 en el cociente antes de bajar la siguiente.' },
    'valor-posicional': { tipo: 'cálculo', t: 'No correr el producto parcial un lugar', exp: 'En la multiplicación larga, el producto por la cifra de las decenas se escribe corrido un lugar a la izquierda (vale 10 veces más).' }
  });

  // ---------- 0.1 Operaciones con naturales y división larga ----------
  // Pasos de la división en casita, cifra por cifra (para las explicaciones en formato 2).
  const vez = c => (c === 1 ? 'vez' : 'veces');
  const cabePor = (d, c, P) => [`¿Cómo sé que cabe $${c}$ ${vez(c)}?`, `Prueba con la tabla del $${d}$: $${d} \\cdot ${c} = ${d * c}$ no pasa de $${P}$, y $${d} \\cdot ${c + 1} = ${d * (c + 1)}$ ya se pasa.`];
  function pasosCasita(D, d) {
    const s = String(D); let k = 0, P = 0, prev = 0;
    while (k < s.length && P < d) { prev = P; P = P * 10 + +s[k]; k++; }
    const pasos = [{ t: `Empieza con $${P}$: las primeras cifras de $${D}$ que alcanzan para $${d}$.`,
      por: ['¿Por qué empezar con ese número?', k > 1 ? `Con una cifra menos tendrías $${prev}$, y ahí $${d}$ no cabe ni una vez.` : `$${P}$ ya alcanza: $${d}$ cabe ahí al menos una vez.`] }];
    let c = Math.floor(P / d), r = P - c * d, cero = 0;
    pasos.push({ t: `$${d}$ cabe $${c}$ ${vez(c)} en $${P}$: $${d} \\cdot ${c} = ${d * c}$ y sobran $${P} - ${d * c} = ${r}$.`, por: cabePor(d, c, P) });
    for (; k < s.length; k++) {
      P = r * 10 + +s[k]; c = Math.floor(P / d);
      if (!c) { pasos.push({ t: `Baja el $${s[k]}$: tienes $${P}$, que no alcanza para $${d}$. Escribe $0$ en el cociente.`, por: ['¿Por qué hay que escribir el $0$?', 'El $0$ guarda el lugar de esa cifra. Sin él, el cociente tendría una cifra menos y valdría mucho menos.'] }); r = P; if (!cero) cero = pasos.length; }
      else { r = P - c * d; pasos.push({ t: `Baja el $${s[k]}$: tienes $${P}$. Cabe $${c}$ ${vez(c)}: $${d} \\cdot ${c} = ${d * c}$ y sobran $${P} - ${d * c} = ${r}$.`, por: cabePor(d, c, P) }); }
    }
    return { pasos, cero };
  }
  const casita = (D, d, oculto) => ({ kind: 'casita', dividendo: D, divisor: d, oculto, alt: `División de ${D} para ${d} en casita: el dividendo a la izquierda, el divisor a la derecha y el cociente debajo del divisor` });
  C.mt01 = {
    objetivo: ['Sumar, restar y multiplicar números naturales a mano', 'Dividir en «casita» como se enseña en Ecuador: dividendo a la izquierda, divisor a la derecha y cociente debajo del divisor', 'Comprobar una división con $D = d \\cdot q + r$'],
    teoria: BOARD({
      idea: '<p>Todo cálculo de examen sin calculadora se apoya en las cuatro operaciones con números naturales. La división larga es la más delicada: se hace cifra por cifra, de izquierda a derecha.</p>',
      regla: 'División: dividendo $D$, divisor $d$, cociente $q$ y residuo $r$ cumplen $$D = d \\cdot q + r, \\qquad 0 \\le r < d.$$ En la casita: el dividendo va a la izquierda, el divisor a la derecha (dentro de la casita) y el cociente debajo del divisor.',
      si: '<p>Para repartir en partes iguales, para saber cuántas veces cabe un número en otro y para simplificar fracciones.</p>',
      no: '<p>El residuo nunca puede ser igual o mayor que el divisor: si lo es, el cociente puede crecer. No olvides escribir 0 en el cociente cuando la cifra que bajas no alcanza.</p>',
      porque: '<p>Cada paso resta del dividendo la mayor cantidad posible de «grupos de $d$» en ese lugar (centenas, decenas, unidades). Lo que queda es el residuo. Por eso al final $d \\cdot q + r$ devuelve el dividendo.</p>',
      extra: '<h4>Ejemplo en casita</h4>' + L.fig(casita(1236, 12, false))
    }),
    ej: [[1, 7], [3, 4], [0, 2]],
    errores: ['Olvidar el 0 del cociente: $1236 \\div 12 = 103$, no $13$.', 'Dejar un residuo mayor que el divisor.', 'En la multiplicación larga, no correr un lugar el segundo producto parcial.', 'Restar mal al «bajar» la cifra siguiente.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Multiplicación larga', micro: 'jer', gen: R => {
        const a = R.int(120, 899), b = R.int(12, 89), b1 = b % 10, b2 = Math.floor(b / 10), ans = a * b;
        const A0 = Math.floor(a / 100) * 100, B0 = b2 * 10;
        return X(NX(ans, [{ v: a * b1 + a * b2, mis: 'valor-posicional', e: 'sinCorrer' }, { v: a * b1 + a * b2 * 100, mis: 'valor-posicional', e: 'dosLugares' }, { v: ans + 10 * a, mis: 'calculo' }, { v: ans - a, mis: 'calculo' }], { pos: true }), {
          q: `Calcula sin calculadora: $${a} \\times ${b}$.`,
          sol: {
            v: 2, piden: `El resultado de multiplicar $${a}$ por $${b}$.`,
            metodo: { f: 'multiplicacion-larga', t: 'Multiplica por cada cifra por separado, según el lugar que ocupa, y suma los resultados.' },
            pasos: [
              { t: `Multiplica por las unidades de $${b}$: $${a} \\cdot ${b1} = ${a * b1}$.`, por: [`¿Por qué se separa $${b}$ en dos partes?`, `$${b} = ${B0} + ${b1}$. Multiplicar por cada parte es más fácil que por todo junto. Al final se suman.`] },
              { t: `Multiplica por las decenas: $${a} \\cdot ${B0} = ${a * B0}$.`, por: [`¿Por qué por $${B0}$ y no por $${b2}$?`, `La cifra $${b2}$ está en el lugar de las decenas: vale $${B0}$. Por eso, en el papel, ese producto se escribe corrido un lugar a la izquierda.`] },
              { t: `Suma los dos productos: $${a * b1} + ${a * B0} = ${ans}$.`, por: ['¿Por qué se suman?', `Multiplicar por $${b}$ es multiplicar por $${B0}$ y por $${b1}$ y juntar: $${a} \\cdot ${b} = ${a * B0} + ${a * b1}$.`] }
            ],
            comp: `Estima con números redondos. $${a}$ está entre $${A0}$ y $${A0 + 100}$, y $${b}$ entre $${B0}$ y $${B0 + 10}$. Entonces el resultado está entre $${A0} \\cdot ${B0} = ${A0 * B0}$ y $${A0 + 100} \\cdot ${B0 + 10} = ${(A0 + 100) * (B0 + 10)}$. Y $${ans}$ está ahí.`,
            si: {
              sinCorrer: { t: `Sumaste $${a * b1} + ${a * b2}$ sin correr el segundo producto. La cifra $${b2}$ vale $${B0}$, así que ese producto es $${a * B0}$.`, paso: 2 },
              dosLugares: { t: `Corriste el segundo producto dos lugares, como si la cifra $${b2}$ valiera $${b2 * 100}$. Está en las decenas: vale $${B0}$ y se corre un solo lugar.`, paso: 2 }
            },
            siSinError: 3
          },
          key: `m${a}x${b}`, sy: { e: `${a}*${b}` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'División en casita: cociente', micro: 'jer', gen: R => {
        const d = R.pick([6, 7, 8, 9, 12, 15, 24, 25]), q = R.pick([R.int(1, 9) * 100 + R.int(1, 9), R.int(1, 9) * 100 + R.int(1, 9) * 10, R.int(10, 99) * 10 + R.int(1, 9)]), r = R.int(0, d - 1), D = d * q + r;
        const qs = String(q), noZero = +qs.replace(/0/g, '') || q + 1;
        const pc = pasosCasita(D, d);
        return X(NX(q, [{ v: noZero, mis: 'cero-cociente', e: qs.includes('0') ? 'sinCero' : null }, { v: q + 1, mis: 'calculo' }, { v: q * 10, mis: 'cero-cociente', e: 'ceroDeMas' }, { v: q - 1, mis: 'calculo' }], { pos: true }), {
          q: `Resuelve en casita la división de $${D}$ para $${d}$. ¿Cuál es el cociente?`, fig: casita(D, d, true),
          sol: {
            v: 2, fig: casita(D, d, false), piden: `El cociente: cuántas veces cabe $${d}$ en $${D}$.`,
            metodo: { f: 'division-larga', t: 'Divide de izquierda a derecha. Cada cifra que bajas da una cifra del cociente.' },
            pasos: pc.pasos.concat([{ t: `El cociente es $${q}$ y sobran $${r}$.`, por: ['¿Cómo sé que terminé?', `Ya no quedan cifras por bajar. Lo que sobra, $${r}$, es menor que $${d}$.`] }]),
            comp: `Multiplica y suma lo que sobró: $${d} \\cdot ${q} + ${r} = ${D}$, que es el número que se dividía.`,
            si: {
              sinCero: { t: `Te saltaste el $0$ del cociente. Cuando bajas una cifra y no alcanza para $${d}$, igual se escribe $0$ en el cociente.`, paso: pc.cero || 1 },
              ceroDeMas: { t: `Escribiste un $0$ de más: $${q * 10}$ tiene una cifra más que el cociente. Cada cifra que bajas da una sola cifra del cociente.`, paso: 1 }
            },
            siSinError: pc.pasos.length + 1
          },
          key: `d${D}/${d}`, sy: { e: `floor(Rational(${D},${d}))` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Residuo de una división', micro: 'jer', gen: R => {
        const d = R.pick([7, 8, 9, 11, 12, 13, 15]), q = R.int(21, 140), r = R.int(1, d - 1), D = d * q + r;
        return X(NX(r, [{ v: q, mis: 'lectura', e: 'cociente' }, { v: d - r, mis: 'calculo' }, { v: r + d, mis: 'calculo' }], { pos: true }), {
          q: `Al dividir $${D}$ para $${d}$, ¿cuál es el residuo?`,
          sol: {
            v: 2, piden: `El residuo: lo que sobra al repartir $${D}$ en grupos de $${d}$.`,
            metodo: { f: 'division-larga', t: 'Halla cuántos grupos completos caben y resta lo que ya se repartió.' },
            pasos: [
              { t: `Divide en casita: $${d}$ cabe $${q}$ veces en $${D}$.`, por: [`¿Cómo sé que son $${q}$ veces?`, `$${d} \\cdot ${q} = ${d * q}$ no pasa de $${D}$, y $${d} \\cdot ${q + 1} = ${d * (q + 1)}$ ya se pasa.`] },
              { t: `Resta lo que forman esos grupos: $${D} - ${d * q} = ${r}$.`, por: [`¿Por qué se resta $${d * q}$?`, `$${q}$ grupos de $${d}$ son $${d} \\cdot ${q} = ${d * q}$. Lo que queda después de formar esos grupos es el residuo.`] }
            ],
            comp: `Junta los grupos y lo que sobra: $${d} \\cdot ${q} + ${r} = ${D}$. Además, $${r}$ es menor que $${d}$, como debe ser.`,
            si: { cociente: { t: `Respondiste el cociente: cuántas veces cabe $${d}$. Piden el residuo, lo que sobra después de formar los grupos.`, paso: 2 } },
            siSinError: 2
          },
          key: `r${D}/${d}`, sy: { e: `Mod(${D},${d})` }
        });
      } },
      { d: 3, kind: 'pasos', tipo: 'Problema de reparto', micro: 'jer', gen: R => {
        const k = R.pick([6, 8, 12, 15, 24]), each = R.int(14, 60), left = R.int(1, k - 1), N = k * each + left, ctx = R.pick([['caramelos', 'niños'], ['hojas', 'carpetas'], ['libros', 'cajas'], ['sillas', 'filas']]);
        const ask = R.int(0, 1);
        const ans = ask ? left : each;
        const uno = ctx[1].slice(0, -1);
        return X(NX(ans, ask ? [{ v: each, mis: 'lectura', e: 'cociente' }, { v: k - left, mis: 'calculo' }] : [{ v: each + 1, mis: 'calculo' }, { v: left, mis: 'lectura', e: 'residuo' }, { v: N - k, mis: 'calculo' }], { pos: true }), {
          q: `Se reparten ${N} ${ctx[0]} en ${k} ${ctx[1]}, en partes iguales y lo más posible en cada una. ${ask ? '¿Cuántos sobran?' : `¿Cuántos ${ctx[0]} van en cada una?`}`,
          sol: {
            v: 2, piden: ask ? `Cuántos ${ctx[0]} sobran después de repartir.` : `Cuántos ${ctx[0]} le tocan a cada ${uno}.`,
            metodo: { f: 'division-larga', t: `Repartir en partes iguales es dividir: $${N} \\div ${k}$.` },
            pasos: [
              { t: `Divide $${N}$ para $${k}$: cabe $${each}$ veces.`, por: [`¿Cómo sé que son $${each}$?`, `$${k} \\cdot ${each} = ${k * each}$ no pasa de $${N}$, y $${k} \\cdot ${each + 1} = ${k * (each + 1)}$ ya se pasa.`] },
              { t: `Resta lo repartido: $${N} - ${k * each} = ${left}$.`, por: ['¿Por qué no se reparten los que sobran?', `$${left}$ es menor que $${k}$: no alcanza para dar uno más a cada ${uno}.`] },
              { t: ask ? `Responde lo que piden: sobran $${left}$.` : `Responde lo que piden: $${each}$ ${ctx[0]} por ${uno}.`, por: [ask ? '¿Por qué el residuo?' : '¿Por qué el cociente?', ask ? 'Lo que sobra después de repartir es el residuo de la división.' : `Lo que recibe cada ${uno} es el cociente: cuántas vueltas completas da el reparto.`] }
            ],
            comp: `Junta lo repartido y lo que sobra: $${k} \\cdot ${each} + ${left} = ${N}$, los ${ctx[0]} del inicio.`,
            si: {
              cociente: { t: `Respondiste cuántos le tocan a cada ${uno}, que es el cociente. Piden cuántos sobran, que es el residuo.`, paso: 3 },
              residuo: { t: `Respondiste cuántos sobran, que es el residuo. Piden cuántos le tocan a cada ${uno}, que es el cociente.`, paso: 3 }
            },
            siSinError: 1
          },
          key: `rep${N}/${k}/${ask}`, sy: { e: ask ? `Mod(${N},${k})` : `floor(Rational(${N},${k}))` }
        });
      } },
      { d: 1, kind: 'concepto', tipo: 'Comprobar una división', gen: CV([
        R => { const d = R.int(6, 15), q = R.int(20, 90), r = R.int(1, d - 1), D = d * q + r; return { q: `En la división de $${D}$ para $${d}$ el cociente es $${q}$ y el residuo $${r}$. ¿Qué igualdad comprueba que está bien hecha?`, ok: `$${D} = ${d} \\cdot ${q} + ${r}$`, wr: [`$${D} = ${q} \\cdot ${r} + ${d}$`, `$${d} = ${D} \\cdot ${q} + ${r}$`, `$${D} = ${d} + ${q} + ${r}$`, `$${r} = ${d} \\cdot ${q} - ${D}$`], s: { v: 2, tipo: 'concepto', piden: 'La igualdad que sirve para comprobar la división.', metodo: { f: 'division-larga', t: 'El divisor por el cociente, más lo que sobró, devuelve el número que se dividía.' },
          pasos: [
            { t: `El cociente $${q}$ dice cuántos grupos de $${d}$ caben: $${d} \\cdot ${q} = ${d * q}$.`, por: ['¿Por qué se multiplica el divisor por el cociente?', `Cada vez que cabe $${d}$ se forma un grupo de $${d}$. Con $${q}$ grupos tienes $${d} \\cdot ${q}$.`] },
            { t: `Suma lo que sobró: $${d * q} + ${r} = ${D}$, el número que se dividía.`, por: ['¿Por qué se suma el residuo?', 'El residuo es lo que no alcanzó para otro grupo. Los grupos más lo que sobra son todo lo que había.'] }
          ] }, k: `cmp${D}/${d}` }; },
        R => { const d = R.int(5, 12), q = R.int(11, 40), r = d + R.int(0, 3), D = d * q + r; return { q: `Un estudiante dividió $${D}$ para $${d}$ y obtuvo cociente $${q}$ y residuo $${r}$. ¿Qué se puede decir?`, ok: `Está mal: el residuo $${r}$ no puede ser mayor o igual que el divisor $${d}$`, wr: [{ t: 'Está bien, porque se cumple la igualdad de la división', e: 'soloIgualdad' }, 'Está mal: el residuo debe ser 0', `Está mal: el cociente debe ser menor que $${d}$`, 'Está bien: el residuo puede ser cualquier número'], s: { v: 2, tipo: 'concepto', piden: 'Si la división del estudiante está bien hecha.', metodo: { f: 'division-larga', t: 'Una división está bien si cumple dos cosas: la igualdad, y que lo que sobra sea menor que el divisor.' },
          pasos: [
            { t: `La igualdad se cumple: $${d} \\cdot ${q} + ${r} = ${D}$.`, por: ['¿Entonces por qué no basta?', 'La igualdad también se cumple con un cociente más pequeño y un residuo más grande. Por eso hay una segunda condición.'] },
            { t: `Pero el residuo $${r}$ no es menor que el divisor $${d}$.`, por: ['¿Por qué el residuo debe ser menor que el divisor?', `Si sobran $${d}$ o más, alcanza para un grupo más. Entonces la división no había terminado.`] },
            { t: `Con un grupo más, el cociente es $${q + 1}$ y sobran $${r} - ${d} = ${r - d}$.`, por: ['¿Cómo se corrige?', `Se forma un grupo más con $${d}$ de lo que sobraba: $${d} \\cdot ${q + 1} + ${r - d} = ${D}$.`] }
          ],
          si: { soloIgualdad: { t: 'Revisaste solo la igualdad. También hace falta que el residuo sea menor que el divisor.', paso: 2 } } }, k: `res${D}/${d}` }; }
      ]) },
      { d: 2, kind: 'concepto', tipo: 'Cifras del cociente', gen: R => {
        const d = R.pick([12, 13, 15, 17, 21, 25]), D = R.int(1000, 9999), first2 = Math.floor(D / 100), q = Math.floor(D / d), nd = String(q).length;
        const opts = [1, 2, 3, 4, 5].filter(k => k !== nd).slice(0, 4).map(k => ({ t: `${k} cifras`, v: k }));
        return { q: `Sin hacer toda la división, ¿cuántas cifras tiene el cociente de $${D}$ para $${d}$?`, o: [{ t: `${nd} cifras`, v: nd }].concat(opts), sort: true, kind: 'concepto',
          sol: (() => {
            const dos = first2 >= d, rest = dos ? 2 : 1;
            return { v: 2, tipo: 'concepto', piden: `Cuántas cifras tiene el cociente de $${D}$ para $${d}$, sin hacer toda la división.`,
              metodo: { f: 'division-larga', t: 'La primera cifra del cociente sale del primer número que alcanza para el divisor. Después, cada cifra que bajas da una cifra más.' },
              pasos: [
                { t: dos ? `Las dos primeras cifras, $${first2}$, ya alcanzan para $${d}$.` : `Las dos primeras cifras, $${first2}$, no alcanzan para $${d}$. Con tres, $${Math.floor(D / 10)}$, sí.`, por: ['¿Por qué se empieza por ahí?', `La división empieza con el primer número que alcanza para $${d}$. Con menos cifras, $${d}$ no cabe ni una vez.`] },
                { t: `Esa división da la primera cifra. Quedan $${rest}$ por bajar: $1 + ${rest} = ${nd}$ cifras.`, por: ['¿Por qué cada cifra que bajas da una cifra del cociente?', 'Al bajar una cifra siempre se escribe algo en el cociente, aunque sea un $0$.'] }
              ],
              comp: `El cociente es $${q}$ y sobran $${D - d * q}$: $${d} \\cdot ${q} + ${D - d * q} = ${D}$. Tiene ${nd} cifras.` };
          })(), key: `cif${D}/${d}` };
      } }
    ]
  };

  // ---------- 0.2 Jerarquía de operaciones y signos de agrupación ----------
  C.mt02 = {
    objetivo: ['Aplicar el orden correcto: agrupación, potencias, multiplicación y división, suma y resta', 'Eliminar paréntesis, corchetes y llaves de adentro hacia afuera', 'Escribir con símbolos una operación dicha con palabras'],
    teoria: BOARD({
      idea: '<p>Una expresión numérica tiene un solo valor. Para que todos lleguemos al mismo, hay un orden acordado.</p>',
      regla: '1) Signos de agrupación, de adentro hacia afuera: $(\\ ),\\ [\\ ],\\ \\{\\ \\}$. 2) Potencias y raíces. 3) Multiplicaciones y divisiones, de izquierda a derecha. 4) Sumas y restas, de izquierda a derecha. $$12 - 3 \\cdot 2^2 = 12 - 3 \\cdot 4 = 12 - 12 = 0$$',
      si: '<p>En toda expresión con varias operaciones, también cuando tiene letras.</p>',
      no: '<p>No operes simplemente de izquierda a derecha: $2 + 3 \\cdot 4 = 14$, no $20$. No olvides que $-3^2 = -9$: el exponente se aplica solo al 3.</p>',
      porque: '<p>La multiplicación es una suma abreviada ($3\\cdot 4 = 4 + 4 + 4$), así que se resuelve antes de sumarla con otros términos. Los paréntesis existen justamente para cambiar ese orden cuando hace falta.</p>'
    }),
    ej: [[1, 3], [2, 8]],
    errores: ['Sumar antes de multiplicar: $5 + 2 \\cdot 3 = 21$ ✗ (es $11$).', 'Creer que $-3^2 = 9$ ✗ (es $-9$).', 'Al quitar un paréntesis precedido de menos, cambiar solo el primer signo.', 'Dividir de derecha a izquierda: $24 \\div 4 \\div 2 = 3$, no $12$.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Jerarquía básica', micro: 'jer', gen: R => {
        const a = R.int(2, 20), b = R.int(2, 9), c = R.int(2, 9), k = R.int(0, 1);
        if (k === 0) { const ans = a + b * c; return X(NX(ans, [{ v: (a + b) * c, mis: 'jerarquia', e: 'sumaPrimero' }, { v: a * b + c, mis: 'jerarquia' }, { v: ans + 1, mis: 'calculo' }]), { q: `Calcula $${a} + ${b} \\cdot ${c}$.`, sol: {
          v: 2, piden: `El valor de $${a} + ${b} \\cdot ${c}$.`, metodo: { f: 'jerarquia', t: 'Primero se multiplica y después se suma o se resta.' },
          pasos: [
            { t: `Multiplica primero: $${b} \\cdot ${c} = ${b * c}$.`, por: ['¿Por qué no se suma primero?', `La multiplicación va antes que la suma. $${b} \\cdot ${c}$ es una suma abreviada: $${c}$ veces el $${b}$. Primero se completa ese grupo.`] },
            { t: `Suma: $${a} + ${b * c} = ${ans}$.`, por: ['¿Por qué ahora sí se suma?', 'Ya no queda ninguna multiplicación. Solo falta la suma.'] }
          ],
          comp: `Haz las operaciones inversas: $${ans} - ${a} = ${b * c}$ y $${b * c} \\div ${c} = ${b}$. Vuelves a los números del inicio.`,
          si: { sumaPrimero: { t: `Sumaste $${a} + ${b}$ antes de multiplicar. La multiplicación va primero: el $${c}$ multiplica solo al $${b}$.`, paso: 1 } }, siSinError: 1 }, key: `j1${a},${b},${c}`, sy: { e: `${a}+${b}*${c}` } }); }
        const ans = a * c - b * c;
        return X(NX(ans, [{ v: (a * c - b) * c, mis: 'jerarquia', e: 'restaPrimero' }, { v: a * (c - b) * c, mis: 'jerarquia' }, { v: a * c + b * c, mis: 'signo', e: 'signo' }]), { q: `Calcula $${a} \\cdot ${c} - ${b} \\cdot ${c}$.`, sol: {
          v: 2, piden: `El valor de $${a} \\cdot ${c} - ${b} \\cdot ${c}$.`, metodo: { f: 'jerarquia', t: 'Primero se multiplica y después se suma o se resta.' },
          pasos: [
            { t: `Haz las dos multiplicaciones: $${a} \\cdot ${c} = ${a * c}$ y $${b} \\cdot ${c} = ${b * c}$.`, por: ['¿Por qué las dos antes de restar?', 'Las multiplicaciones van antes que las sumas y las restas, estén donde estén.'] },
            { t: `Resta: $${a * c} - ${b * c} = ${ans}$.`, por: ['¿Por qué ahora sí se resta?', 'Ya no queda ninguna multiplicación. Solo falta la resta.'] }
          ],
          comp: `Por otro camino: son $${a}$ veces $${c}$ menos $${b}$ veces $${c}$, es decir, $${a - b}$ veces $${c}$: $${P_(a - b)} \\cdot ${c} = ${ans}$.`,
          si: {
            restaPrimero: { t: `Restaste $${a * c} - ${b}$ antes de multiplicar $${b} \\cdot ${c}$. El $${c}$ multiplica solo al $${b}$, y esa multiplicación va primero.`, paso: 1 },
            signo: { t: 'Sumaste los dos productos. Entre ellos hay un signo menos: se restan.', paso: 2 }
          }, siSinError: 1 }, key: `j2${a},${b},${c}`, sy: { e: `${a}*${c}-${b}*${c}` } });
      } },
      { d: 2, kind: 'problema', tipo: 'Potencias y signo menos', micro: 'jer', gen: R => {
        const a = R.int(2, 6), b = R.int(2, 5), c = R.int(1, 9), ans = -(a * a) + b * c;
        return X(NX(ans, [{ v: a * a + b * c, mis: 'menos-cuadrado', e: 'menosCuadrado' }, { v: (-(a * a) + b) * c, mis: 'jerarquia', e: 'sumaPrimero' }, { v: -(a * 2) + b * c, mis: 'calculo', e: 'doble' }]), {
          q: `Calcula $-${a}^2 + ${b} \\cdot ${c}$.`,
          sol: {
            v: 2, piden: `El valor de $-${a}^2 + ${b} \\cdot ${c}$.`, metodo: { f: 'jerarquia', t: 'Primero la potencia, después la multiplicación y al final la suma.' },
            pasos: [
              { t: `Eleva al cuadrado solo el $${a}$: $${a}^2 = ${a * a}$, así que $-${a}^2$ vale $-${a * a}$.`, por: [`¿Por qué da $-${a * a}$ y no $${a * a}$?`, `La potencia va antes que el signo menos. El cuadrado afecta solo al $${a}$, que es el número que toca. El menos se pone después.`] },
              { t: `Multiplica: $${b} \\cdot ${c} = ${b * c}$.`, por: ['¿Por qué la multiplicación antes de la suma?', 'Las multiplicaciones van antes que las sumas.'] },
              { t: `Suma: $-${a * a} + ${b * c} = ${ans}$.`, por: ['¿Cómo se suma un negativo con un positivo?', `Es lo mismo que restar: $${b * c} - ${a * a} = ${ans}$.${ans < 0 ? ' Como lo que se quita es mayor, el resultado es negativo.' : ''}`] }
            ],
            comp: `Vuelve atrás: $${P_(ans)} + ${a * a} = ${b * c}$, que es $${b} \\cdot ${c}$.`,
            si: {
              menosCuadrado: { t: `Elevaste $-${a}$ al cuadrado, como si estuviera entre paréntesis. Sin paréntesis, el cuadrado es solo del $${a}$: el resultado lleva el menos.`, paso: 1 },
              sumaPrimero: { t: `Sumaste $-${a * a} + ${b}$ antes de multiplicar por $${c}$. La multiplicación va primero.`, paso: 2 },
              doble: { t: `Multiplicaste $${a}$ por $2$. El $2$ de arriba es un exponente: $${a}^2 = ${a} \\cdot ${a} = ${a * a}$.`, paso: 1 }
            }
          },
          key: `j3${a},${b},${c}`, sy: { e: `-${a}**2+${b}*${c}` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Signos de agrupación', micro: 'signos', gen: R => {
        const a = R.int(10, 30), b = R.int(2, 9), c = R.int(2, 9), d = R.int(1, 9), ans = a - (b - (c - d));
        const p1 = c - d, p2 = b - p1;
        return X(NX(ans, [{ v: a - b - c - d, mis: 'menos-parentesis', e: 'sinCambiar' }, { v: a - b + c + d, mis: 'menos-parentesis', e: 'unaVez' }, { v: a - (b - c) - d, mis: 'menos-parentesis' }]), {
          q: `Calcula $${a} - [\\,${b} - (${c} - ${d})\\,]$.`,
          sol: {
            v: 2, piden: `El valor de $${a} - [\\,${b} - (${c} - ${d})\\,]$.`, metodo: { f: 'signos-agrupacion', t: 'Resuelve de adentro hacia afuera: primero el paréntesis, después el corchete.' },
            pasos: [
              { t: `Resuelve el paréntesis de adentro: $${c} - ${d} = ${p1}$.`, por: ['¿Por qué se empieza por adentro?', 'El corchete contiene al paréntesis. Para saber cuánto vale el corchete, primero necesitas el número del paréntesis.'] },
              { t: `Resuelve el corchete: $${b} - ${P_(p1)} = ${p2}$.`, por: ['¿Qué número se resta aquí?', `El corchete es $${b}$ menos lo que vale el paréntesis, que es $${p1}$.${p1 < 0 ? ' Restar un negativo es sumar.' : ''}`] },
              { t: `Resta el corchete completo: $${a} - ${P_(p2)} = ${ans}$.`, por: ['¿Por qué se resta todo el corchete?', `El signo menos de afuera afecta a todo el corchete, que vale $${p2}$.`] }
            ],
            comp: `Quitando los signos de agrupación: $${a} - ${b} + ${c} - ${d} = ${ans}$. Cada menos delante de un paréntesis cambia el signo de todo lo de adentro.`,
            si: {
              sinCambiar: { t: 'Quitaste el corchete y el paréntesis sin cambiar los signos. Un menos delante de un paréntesis cambia el signo de todo lo de adentro.', paso: 2 },
              unaVez: { t: `Cambiaste el signo del $${d}$ una sola vez. Está dentro de dos signos menos, el del corchete y el del paréntesis: con dos cambios vuelve a ser menos.`, paso: 2 }
            }
          },
          key: `j4${a},${b},${c},${d}`, sy: { e: `${a}-(${b}-(${c}-${d}))` }
        });
      } },
      { d: 3, kind: 'pasos', tipo: 'De palabras a operaciones', micro: 'jer', gen: R => {
        const a = R.int(3, 9), b = R.int(2, 8), c = R.int(2, 5), ans = 2 * (a + b) - c * c;
        return X(NX(ans, [{ v: 2 * a + b - c * c, mis: 'jerarquia', e: 'sinParentesis' }, { v: 2 * (a + b) - 2 * c, mis: 'calculo', e: 'doble' }, { v: (2 * (a + b) - c) * c, mis: 'jerarquia' }]), {
          q: `Al doble de la suma de ${a} y ${b} réstale el cuadrado de ${c}. ¿Qué número se obtiene?`,
          sol: {
            v: 2, piden: 'El número que resulta de la operación descrita con palabras.', metodo: { f: 'jerarquia', t: 'Escribe la operación con símbolos, con paréntesis donde haga falta, y resuélvela en orden.' },
            pasos: [
              { t: `Escribe la operación: $2(${a} + ${b}) - ${c}^2$.`, por: ['¿Por qué va la suma entre paréntesis?', `«El doble de la suma» dice que primero se suma y después se duplica el resultado. Sin paréntesis, solo se duplicaría el $${a}$.`] },
              { t: `Resuelve el paréntesis y el cuadrado: $${a} + ${b} = ${a + b}$ y $${c}^2 = ${c * c}$.`, por: [`¿Por qué $${c}^2$ es $${c * c}$?`, `El cuadrado de un número es el número por sí mismo: $${c} \\cdot ${c} = ${c * c}$.`] },
              { t: `Duplica y resta: $2 \\cdot ${a + b} - ${c * c} = ${2 * (a + b)} - ${c * c} = ${ans}$.`, por: ['¿Por qué se duplica antes de restar?', 'La multiplicación va antes que la resta.'] }
            ],
            comp: `Vuelve atrás: $${P_(ans)} + ${c * c} = ${2 * (a + b)}$, que es el doble de $${a + b}$.`,
            si: {
              sinParentesis: { t: `Duplicaste solo el $${a}$. «El doble de la suma» pide duplicar $${a} + ${b}$ completo.`, paso: 1 },
              doble: { t: `Calculaste $${c}^2$ como $2 \\cdot ${c}$. El cuadrado es $${c} \\cdot ${c} = ${c * c}$.`, paso: 2 }
            }, siSinError: 3
          },
          key: `j5${a},${b},${c}`, sy: { e: `2*(${a}+${b})-${c}**2` }
        });
      } },
      { d: 2, kind: 'concepto', tipo: '¿En qué paso está el error?', gen: R => {
        const a = R.int(2, 9), b = R.int(2, 6), c = R.int(2, 6), bad = R.int(0, 1);
        const steps = bad === 0 ? [tx`${a} + ${b} \cdot ${c} = ${a + b} \cdot ${c}`, tx`= ${(a + b) * c}`, tx`\text{Resultado: } ${(a + b) * c}`] : [tx`${a} + ${b} \cdot ${c} = ${a} + ${b * c}`, tx`= ${a + b * c + 1}`, tx`\text{Resultado: } ${a + b * c + 1}`];
        return X(STEPERR(R, { intro: `Un estudiante calculó $${a} + ${b} \\cdot ${c}$ así:`, steps, bad, mis: bad === 0 ? 'jerarquia' : 'calculo', why: bad === 0 ? `En el paso 1 sumó antes de multiplicar. Lo correcto: $${a} + ${b * c} = ${a + b * c}$.` : `El paso 1 está bien; en el paso 2 la suma es $${a} + ${b * c} = ${a + b * c}$.` }), { key: `se2${a},${b},${c},${bad}`,
          sol: { v: 2, tipo: 'concepto', piden: 'El primer paso del estudiante que no es válido.', metodo: { f: 'jerarquia', t: 'Revisa cada paso con el orden de las operaciones: primero se multiplica y después se suma.' },
            pasos: bad === 0 ? [
              { t: `En el paso 1 sumó $${a} + ${b}$ antes de multiplicar.`, por: ['¿Por qué eso está mal?', `La multiplicación va antes que la suma: $${b} \\cdot ${c}$ se resuelve primero.`] },
              { t: `Lo correcto es $${a} + ${b} \\cdot ${c} = ${a} + ${b * c} = ${a + b * c}$.`, por: ['¿Por qué la multiplicación va primero?', `$${b} \\cdot ${c}$ es una suma abreviada: $${c}$ veces el $${b}$. Primero se completa ese grupo y después se suma lo demás.`] }
            ] : [
              { t: `El paso 1 está bien: hizo primero $${b} \\cdot ${c} = ${b * c}$.`, por: ['¿Por qué ese paso está bien?', 'Respeta el orden: la multiplicación va antes que la suma.'] },
              { t: `En el paso 2 la suma da $${a} + ${b * c} = ${a + b * c}$, no $${a + b * c + 1}$.`, por: ['¿Cómo se comprueba la suma?', `Resta para volver: $${a + b * c} - ${b * c} = ${a}$.`] }
            ] } });
      } },
      { d: 3, kind: 'problema', tipo: 'Expresión con llaves y división', micro: 'jer', gen: R => {
        const b = R.int(2, 5), c = R.int(2, 6), inner = b * c, k = R.pick([2, 3, 4]), a = inner * k + R.int(1, 9), ans = a - inner * k, e = R.int(2, 9);
        const tot = (a - b * c * k) + e;
        return X(NX(tot, [{ v: a - b * c * k - e, mis: 'menos-parentesis', e: 'menosLlave' }, { v: Math.round((a - b * c) * k) + e, mis: 'jerarquia', e: 'restaPrimero' }, { v: tot + k, mis: 'calculo' }]), {
          q: `Calcula $\\{\\,${a} - ${k}\\,[\\,${b} \\cdot ${c}\\,]\\,\\} + ${e}$.`,
          sol: {
            v: 2, piden: `El valor de $\\{\\,${a} - ${k}\\,[\\,${b} \\cdot ${c}\\,]\\,\\} + ${e}$.`, metodo: { f: 'signos-agrupacion', t: 'De adentro hacia afuera. Dentro de cada signo de agrupación, primero se multiplica y después se resta.' },
            pasos: [
              { t: `Resuelve el corchete: $${b} \\cdot ${c} = ${inner}$.`, por: ['¿Por qué se empieza por el corchete?', 'Es el signo de agrupación de más adentro. Hay que saber cuánto vale antes de usarlo.'] },
              { t: `Multiplica: $${k} \\cdot ${inner} = ${inner * k}$.`, por: [`¿Por qué se multiplica por $${k}$?`, `El $${k}$ está pegado al corchete: eso es una multiplicación. Y va antes que la resta.`] },
              { t: `Resuelve la llave: $${a} - ${inner * k} = ${ans}$.`, por: ['¿Por qué ahora la resta?', 'Dentro de la llave ya no queda ninguna multiplicación.'] },
              { t: `Suma lo de afuera: $${ans} + ${e} = ${tot}$.`, por: [`¿Por qué el $${e}$ va al final?`, 'Está fuera de la llave. Se suma cuando la llave ya es un solo número.'] }
            ],
            comp: `Vuelve atrás: $${tot} - ${e} = ${ans}$ y $${ans} + ${inner * k} = ${a}$, el número del inicio.`,
            si: {
              menosLlave: { t: `Restaste también el $${e}$, como si estuviera dentro de la llave. Está afuera y con signo más: se suma.`, paso: 4 },
              restaPrimero: { t: `Restaste $${a} - ${inner}$ antes de multiplicar por $${k}$. El $${k}$ multiplica solo al corchete, y esa multiplicación va primero.`, paso: 2 }
            }, siSinError: 3
          },
          key: `j6${a},${b},${c},${k},${e}`, sy: { e: `(${a}-${k}*(${b}*${c}))+${e}` }
        });
      } }
    ]
  };

  // ---------- 0.3 Fracciones y decimales desde cero ----------
  // Paso de simplificar una fracción (explicaciones en formato 2).
  const simpPaso = (N, D, res) => { const g = gcd(Math.abs(N), D); return g > 1
    ? { t: `Simplifica: divide arriba y abajo para $${g}$: $\\dfrac{${N}}{${D}} = ${fr(res)}$.`, por: [`¿Por qué para $${g}$?`, `$${g}$ es el número más grande que divide a $${Math.abs(N)}$ y a $${D}$. Así queda simplificada de una vez.`] }
    : { t: `$\\dfrac{${N}}{${D}}$ ya no se puede simplificar.`, por: ['¿Cómo sé que no se simplifica?', `Ningún número mayor que $1$ divide a la vez a $${Math.abs(N)}$ y a $${D}$.`] }; };
  C.mt03 = {
    objetivo: ['Sumar, restar, multiplicar y dividir fracciones', 'Simplificar y comparar fracciones', 'Pasar de decimal a fracción y de fracción a decimal'],
    teoria: BOARD({
      idea: '<p>Una fracción $\\dfrac{a}{b}$ es $a$ partes de un entero partido en $b$ partes iguales. También es una división: $\\dfrac{a}{b} = a \\div b$.</p>',
      regla: '$$\\dfrac{a}{b} + \\dfrac{c}{d} = \\dfrac{ad + bc}{bd}, \\qquad \\dfrac{a}{b}\\cdot\\dfrac{c}{d} = \\dfrac{ac}{bd}, \\qquad \\dfrac{a}{b}\\div\\dfrac{c}{d} = \\dfrac{a}{b}\\cdot\\dfrac{d}{c}$$ Para sumar conviene el mcm de los denominadores. Para simplificar se divide arriba y abajo para el MCD. Decimal finito → fracción: $0{,}375 = \\dfrac{375}{1000} = \\dfrac{3}{8}$.',
      si: '<p>Cuando hay partes de un todo, repartos, porcentajes y en todo el álgebra (las fracciones algebraicas siguen las mismas reglas).</p>',
      no: '<p>No sumes numerador con numerador y denominador con denominador: $\\dfrac12 + \\dfrac13 \\ne \\dfrac25$. No simplifiques sumandos, solo factores.</p>',
      porque: '<p>Solo se pueden sumar partes del mismo tamaño: por eso primero se cambia a un denominador común. Multiplicar arriba y abajo por el mismo número no cambia el valor, porque es multiplicar por 1.</p>'
    }),
    ej: [[0, 5], [2, 3], [4, 9]],
    errores: ['Sumar «en línea»: $\\dfrac{a}{b} + \\dfrac{c}{d} = \\dfrac{a + c}{b + d}$ ✗.', 'Dividir sin invertir la segunda fracción.', 'Creer que $\\dfrac17 > \\dfrac13$ porque 7 es mayor que 3.', 'Escribir $0{,}25 = \\dfrac{25}{10}$ (son centésimos: $\\dfrac{25}{100}$).'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Suma y resta de fracciones', micro: 'frac', gen: R => {
        const b = R.pick([2, 3, 4, 5, 6, 8, 10, 12]), d = R.pick([3, 4, 5, 6, 8, 9, 10]), a = R.int(1, b + 2), c = R.int(1, d), s = R.sign();
        if (b === d) return null;
        const ans = s > 0 ? add(F(a, b), F(c, d)) : sub(F(a, b), F(c, d)), m = lcm(b, d);
        const op = s > 0 ? '+' : '-', A1 = a * m / b, C1 = c * m / d, Nn = s > 0 ? A1 + C1 : A1 - C1;
        return X(NX(ans, [{ v: F(s > 0 ? a + c : a - c, b + d), mis: 'frac-suma', e: 'enLinea' }, { v: F(s > 0 ? a + c : a - c, b * d), mis: 'frac-suma', e: 'soloDen' }, { v: F(s > 0 ? a * d + c * b + 1 : a * d - c * b + 1, b * d), mis: 'calculo' }], { forma: 'simplificada' }), {
          q: `Calcula y simplifica: $\\dfrac{${a}}{${b}} ${s > 0 ? '+' : '-'} \\dfrac{${c}}{${d}}$.`,
          sol: {
            v: 2, piden: `El resultado de $\\dfrac{${a}}{${b}} ${op} \\dfrac{${c}}{${d}}$, como fracción simplificada.`, metodo: { f: 'sumar-fracciones', t: `Pasa las dos fracciones al mismo denominador y ${s > 0 ? 'suma' : 'resta'} solo los numeradores.` },
            pasos: [
              { t: `Busca el número más pequeño que está en la tabla del $${b}$ y en la del $${d}$: $${m}$.`, por: ['¿Por qué hace falta un denominador común?', `$\\dfrac{1}{${b}}$ y $\\dfrac{1}{${d}}$ son pedazos de distinto tamaño. Si partes el entero en $${m}$ partes iguales, las dos fracciones se cuentan con el mismo pedazo.`] },
              { t: `Amplía las dos a denominador $${m}$: $\\dfrac{${a}}{${b}} = \\dfrac{${A1}}{${m}}$ y $\\dfrac{${c}}{${d}} = \\dfrac{${C1}}{${m}}$.`, por: ['¿Por qué se puede multiplicar arriba y abajo?', `Multiplicar arriba y abajo por el mismo número es multiplicar por $1$: el valor no cambia. La primera se multiplica por $${m / b}$ y la segunda por $${m / d}$.`] },
              { t: `${s > 0 ? 'Suma' : 'Resta'} los numeradores: $\\dfrac{${A1}}{${m}} ${op} \\dfrac{${C1}}{${m}} = \\dfrac{${Nn}}{${m}}$.`, por: ['¿Por qué el denominador no cambia?', 'El denominador dice el tamaño de cada pedazo. Al juntar pedazos del mismo tamaño, cuentas cuántos hay; el tamaño sigue igual.'] },
              simpPaso(Nn, m, ans)
            ],
            comp: `Vuelve atrás con la operación inversa: $${fr(ans)} ${s > 0 ? '-' : '+'} \\dfrac{${c}}{${d}} = \\dfrac{${a}}{${b}}$.`,
            si: {
              enLinea: { t: `${s > 0 ? 'Sumaste' : 'Restaste'} numerador con numerador y denominador con denominador. Así no se opera con fracciones: primero hay que tener pedazos del mismo tamaño.`, paso: 1 },
              soloDen: { t: 'Cambiaste el denominador sin ampliar los numeradores. Si el denominador se multiplica, el numerador se multiplica por el mismo número.', paso: 2 }
            }, siSinError: 3
          },
          key: `f1${a}/${b}${s}${c}/${d}`, sy: { e: `Rational(${a},${b})${s > 0 ? '+' : '-'}Rational(${c},${d})` }
        });
      } },
      { d: 1, kind: 'problema', tipo: 'Decimal a fracción', micro: 'frac', gen: R => {
        const f = R.pick([[1, 4], [3, 4], [1, 8], [3, 8], [5, 8], [7, 8], [1, 5], [2, 5], [3, 5], [4, 5], [1, 20], [3, 20], [7, 20], [9, 25], [6, 25], [1, 40], [3, 50]]), w = R.pick([0, 0, 1, 2]);
        const ans = add(w, F(f[0], f[1])), v = val(ans), dec = num(v), places = (String(+v.toFixed(6)).split('.')[1] || '').length, den = Math.pow(10, places), nm = Math.round(v * den);
        const gg = gcd(nm, den), unidad = { 10: 'décimos', 100: 'centésimos', 1000: 'milésimos' }[den] || 'partes de ' + den;
        return X(NX(ans, [{ v: F(nm, Math.pow(10, places - 1)), mis: 'calculo', e: places > 1 ? 'unaMenos' : null }, { v: F(nm, den * 10), mis: 'calculo', e: 'unaMas' }, { v: F(f[1], f[0]), mis: 'calculo' }], { forma: 'simplificada' }), {
          q: `Escribe $${dec}$ como fracción simplificada.`,
          sol: {
            v: 2, piden: `Una fracción simplificada que valga lo mismo que $${dec}$.`, metodo: { f: 'decimal-a-fraccion', t: 'Escribe el número sin coma sobre $1$ seguido de tantos ceros como cifras decimales tenga, y simplifica.' },
            pasos: [
              { t: `Hay ${places} ${places === 1 ? 'cifra' : 'cifras'} después de la coma. Escribe el número sin coma sobre $${den}$: $${dec} = \\dfrac{${nm}}{${den}}$.`, por: [`¿Por qué sobre $${den}$?`, `Cada cifra después de la coma es un lugar más pequeño: décimos, centésimos, milésimos. Con ${places} ${places === 1 ? 'cifra' : 'cifras'}, el número cuenta ${unidad}.`] },
              simpPaso(nm, den, ans)
            ],
            comp: `Divide para volver: $${ans.n} \\div ${ans.d} = ${dec}$.`,
            si: {
              unaMenos: { t: `Pusiste $${Math.pow(10, places - 1)}$ abajo: contaste una cifra decimal de menos. Hay ${places} después de la coma, así que va sobre $${den}$.`, paso: 1 },
              unaMas: { t: `Pusiste $${den * 10}$ abajo: contaste una cifra decimal de más. Hay ${places} después de la coma, así que va sobre $${den}$.`, paso: 1 }
            }, siSinError: gg > 1 ? 2 : 1
          },
          key: `f2${dec}`, sy: { e: `Rational('${String(+v.toFixed(6))}')` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Multiplicar y dividir fracciones', micro: 'frac', gen: R => {
        const a = R.int(1, 9), b = R.int(2, 9), c = R.int(1, 9), d = R.int(2, 9), op = R.int(0, 1);
        if (op && c === 0) return null;
        const ans = op ? div(F(a, b), F(c, d)) : mul(F(a, b), F(c, d));
        const dis = op ? [{ v: mul(F(a, b), F(c, d)), mis: 'div-frac', e: 'sinInvertir' }, { v: div(F(c, d), F(a, b)), mis: 'orden', e: 'orden' }] : [{ v: F(a * d, b * c), mis: 'div-frac', e: 'comoDivision' }, { v: F(a + c, b + d), mis: 'frac-suma', e: 'enLinea' }];
        return X(NX(ans, dis.concat([{ v: F(a * c, b + d), mis: 'calculo' }]), { forma: 'simplificada' }), {
          q: `Calcula y simplifica: $\\dfrac{${a}}{${b}} ${op ? '\\div' : '\\cdot'} \\dfrac{${c}}{${d}}$.`,
          sol: {
            v: 2, piden: `El resultado de $\\dfrac{${a}}{${b}} ${op ? '\\div' : '\\cdot'} \\dfrac{${c}}{${d}}$, simplificado.`, metodo: { f: 'multiplicar-fracciones', t: op ? 'Dividir para una fracción es multiplicar por esa fracción al revés.' : 'Numerador por numerador y denominador por denominador.' },
            pasos: op ? [
              { t: `Cambia la división por una multiplicación: $\\dfrac{${a}}{${b}} \\div \\dfrac{${c}}{${d}} = \\dfrac{${a}}{${b}} \\cdot \\dfrac{${d}}{${c}}$.`, por: ['¿Por qué se le da la vuelta a la segunda fracción?', `Dividir para un número es multiplicar por su inverso, el que multiplicado por él da $1$: $\\dfrac{${c}}{${d}} \\cdot \\dfrac{${d}}{${c}} = 1$.`] },
              { t: `Multiplica: $\\dfrac{${a}}{${b}} \\cdot \\dfrac{${d}}{${c}} = \\dfrac{${a * d}}{${b * c}}$.`, por: ['¿Cómo se multiplican dos fracciones?', 'Numerador por numerador y denominador por denominador.'] },
              simpPaso(a * d, b * c, ans)
            ] : [
              { t: `Multiplica: $\\dfrac{${a}}{${b}} \\cdot \\dfrac{${c}}{${d}} = \\dfrac{${a * c}}{${b * d}}$.`, por: ['¿Por qué se multiplica en línea recta?', `Tomar $\\dfrac{${c}}{${d}}$ de algo es partir cada pedazo en $${d}$ y quedarse con $${c}$. Quedan $${a * c}$ pedazos de un entero partido en $${b * d}$.`] },
              simpPaso(a * c, b * d, ans)
            ],
            comp: op ? `Multiplica para volver: $${fr(ans)} \\cdot \\dfrac{${c}}{${d}} = \\dfrac{${a}}{${b}}$.` : `Divide para volver: $${fr(ans)} \\div \\dfrac{${c}}{${d}} = \\dfrac{${a}}{${b}}$.`,
            si: op ? {
              sinInvertir: { t: 'Multiplicaste sin darle la vuelta a la segunda fracción. Al dividir, la segunda fracción se invierte antes de multiplicar.', paso: 1 },
              orden: { t: 'Invertiste la primera fracción en lugar de la segunda. Se invierte la fracción que divide, la de la derecha.', paso: 1 }
            } : {
              comoDivision: { t: 'Invertiste la segunda fracción, pero eso se hace solo al dividir. Al multiplicar se va en línea recta.', paso: 1 },
              enLinea: { t: 'Sumaste numeradores y denominadores. Piden multiplicar.', paso: 1 }
            }, siSinError: op ? 2 : 1
          },
          key: `f3${a}/${b}${op}${c}/${d}`, sy: { e: `Rational(${a},${b})${op ? '/' : '*'}Rational(${c},${d})` }
        });
      } },
      { d: 2, kind: 'concepto', tipo: 'Comparar fracciones', micro: 'frac', gen: R => {
        const n = R.int(1, 4), ds = pickN(R, [3, 4, 5, 6, 7, 8, 9, 10, 12], 4), fs = ds.map(d => F(n, d)).concat([F(n + 1, ds[0] + 4)]);
        const best = fs.reduce((m, f) => (val(f) > val(m) ? f : m), fs[0]);
        const maxDen = F(n, Math.max(...ds));
        const o = [best].concat(fs.filter(f => !eq(f, best))).map(f => ({ t: $(fr(f)), v: val(f), mis: eq(f, maxDen) && !eq(f, best) ? 'den-mayor' : null, e: eq(f, maxDen) && !eq(f, best) ? 'denMayor' : null }));
        const otras = fs.filter(f => !eq(f, best)), cruz = (x, k) => ({ opcion: $(fr(x)), t: `$${fr(x)}$ contra $${fr(best)}$: $${x.n} \\cdot ${best.d} = ${x.n * best.d}$ y $${best.n} \\cdot ${x.d} = ${best.n * x.d}$. Gana $${fr(best)}$.`,
          por: k ? [`¿Por qué gana $${fr(best)}$?`, `Su producto en cruz, $${best.n * x.d}$, es el mayor.`] : ['¿Por qué sirve multiplicar en cruz?', `Es pasar las dos fracciones al mismo denominador, $${x.d} \\cdot ${best.d}$, y comparar solo los numeradores. El de cada una es su numerador por el denominador de la otra.`] });
        if (o.length < 5 || new Set(o.map(x => x.t)).size !== o.length) return null;
        return { q: '¿Cuál de estas fracciones es la mayor?', o, sort: true, kind: 'concepto', sol: { v: 2, tipo: 'concepto', piden: 'Cuál de las fracciones vale más.', metodo: { f: 'comparar-fracciones', t: 'Compara de dos en dos multiplicando en cruz. Se queda la que gana cada vez.' },
          pasos: otras.map(cruz),
          si: { denMayor: { t: 'Elegiste la de denominador más grande. Un denominador grande corta el entero en más partes, y cada parte es más pequeña.', paso: 1 } } }, key: `f4${ds.join(',')}${n}` };
      } },
      { d: 3, kind: 'pasos', tipo: 'Fracción de un resto', micro: 'frac', gen: R => {
        const a = R.int(1, 3), b = R.pick([4, 5, 6, 7, 8]), c = R.int(1, 2), d = R.pick([3, 4, 5]);
        if (a >= b || c >= d) return null;
        const resto = sub(1, F(a, b)), seg = mul(F(c, d), resto), falta = sub(resto, seg), who = R.pick(['Ana', 'Luis', 'Sofía', 'Mateo']);
        return X(NX(falta, [{ v: sub(1, add(F(a, b), F(c, d))), mis: 'lectura', e: 'delTotal' }, { v: seg, mis: 'lectura', e: 'soloMartes' }, { v: add(F(a, b), seg), mis: 'lectura', e: 'leido' }], { forma: 'simplificada' }), {
          q: `${who} leyó $\\dfrac{${a}}{${b}}$ de un libro el lunes y el martes leyó $\\dfrac{${c}}{${d}}$ de lo que le faltaba. ¿Qué fracción del libro le falta leer?`,
          sol: {
            v: 2, piden: 'Qué fracción del libro le falta leer después del martes.', metodo: { f: 'multiplicar-fracciones', t: '«Una fracción de algo» se calcula multiplicando. Aquí ese algo es lo que faltaba, no el libro entero.' },
            pasos: [
              { t: `Lo que faltaba después del lunes: $1 - \\dfrac{${a}}{${b}} = ${fr(resto)}$.`, por: ['¿Por qué se resta de $1$?', 'El libro entero es $1$. Lo que no leyó es el entero menos lo que leyó.'] },
              { t: `El martes lee $\\dfrac{${c}}{${d}}$ de eso: $\\dfrac{${c}}{${d}} \\cdot ${fr(resto)} = ${fr(seg)}$.`, por: ['¿Por qué se multiplica?', `«$\\dfrac{${c}}{${d}}$ de lo que le faltaba» es una fracción de una cantidad, y eso se calcula multiplicando. La cantidad es lo que faltaba.`] },
              { t: `Quita lo del martes: $${fr(resto)} - ${fr(seg)} = ${fr(falta)}$.`, por: ['¿Por qué se resta de lo que faltaba?', 'Lo que falta ahora es lo que faltaba el lunes menos lo que leyó el martes.'] }
            ],
            comp: `Las tres partes forman el libro entero: $\\dfrac{${a}}{${b}} + ${fr(seg)} + ${fr(falta)} = 1$.`,
            si: {
              delTotal: { t: `Tomaste $\\dfrac{${c}}{${d}}$ del libro entero. El enunciado dice «de lo que le faltaba»: es $\\dfrac{${c}}{${d}}$ de $${fr(resto)}$.`, paso: 2 },
              soloMartes: { t: 'Respondiste lo que leyó el martes. Piden lo que le falta leer.', paso: 3 },
              leido: { t: 'Respondiste todo lo que ya leyó. Piden lo que le falta leer.', paso: 3 }
            }
          },
          key: `f5${a}/${b},${c}/${d}`, sy: { e: `(1-Rational(${a},${b}))*(1-Rational(${c},${d}))` }
        });
      } },
      { d: 1, kind: 'grafica', tipo: 'Fracción sombreada', micro: 'frac', gen: R => {
        const cols = R.pick([3, 4, 5, 6]), rows = R.pick([2, 3]), n = cols * rows, k = R.int(1, n - 1), ans = F(k, n);
        const pts = {}, poly = [];
        for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { const id = i * cols + j; poly.push({ p: [[j, i], [j + 1, i], [j + 1, i + 1], [j, i + 1]], fill: id < k ? 1 : 0 }); }
        pts._a = [0, 0]; pts._b = [cols, rows];
        return X(NX(ans, [{ v: F(k, n - k), mis: 'lectura', e: 'sobreBlancas' }, { v: F(n - k, n), mis: 'lectura', e: 'blancas' }, { v: F(k, n + 1), mis: 'calculo' }], { forma: undefined }), {
          q: 'El rectángulo está dividido en partes iguales. ¿Qué fracción del rectángulo está sombreada?', fig: { kind: 'geo', pts, poly, lab: false, w: 260, h: 160, alt: `Rectángulo dividido en ${n} partes iguales, ${k} sombreadas` },
          sol: {
            v: 2, piden: 'Qué parte del rectángulo está sombreada, como fracción.', metodo: { f: 'sumar-fracciones', t: 'Una fracción es partes tomadas sobre partes iguales en total.' },
            pasos: [
              { t: `Cuenta las partes iguales: $${rows} \\cdot ${cols} = ${n}$.`, por: ['¿Por qué se multiplica?', `Hay $${rows}$ filas de $${cols}$ partes cada una.`] },
              { t: `Cuenta las sombreadas: $${k}$. La fracción es $\\dfrac{${k}}{${n}}$.`, por: ['¿Por qué las sombreadas van arriba?', 'El numerador cuenta las partes que se toman. El denominador cuenta en cuántas partes iguales está dividido el todo.'] }
            ].concat(gcd(k, n) > 1 ? [simpPaso(k, n, ans)] : []),
            comp: `Las no sombreadas son $${n} - ${k} = ${n - k}$, y $\\dfrac{${k}}{${n}} + \\dfrac{${n - k}}{${n}} = 1$: entre las dos forman el rectángulo.`,
            si: {
              sobreBlancas: { t: `Pusiste las sombreadas sobre las no sombreadas. El denominador es el total de partes: $${n}$.`, paso: 2 },
              blancas: { t: 'Contaste las partes sin sombrear. Piden la parte sombreada.', paso: 2 }
            }, siSinError: 1
          },
          key: `f6${k}/${n}/${cols}`, sy: { e: `Rational(${k},${n})` }
        });
      } }
    ]
  };

  // ---------- 0.4 Prealgebra ----------
  C.mt04 = {
    objetivo: ['Traducir frases a expresiones con letras', 'Calcular el valor numérico de una expresión', 'Resolver ecuaciones de uno y dos pasos'],
    teoria: BOARD({
      idea: '<p>Una letra representa un número que todavía no conocemos o que puede cambiar. Con letras se escriben reglas y se plantean problemas.</p>',
      regla: 'Valor numérico: se reemplaza la letra por el número, <b>entre paréntesis</b>. Ecuación: se hace la misma operación en los dos lados hasta dejar sola la incógnita. $$3x - 5 = 16 \\;\\Rightarrow\\; 3x = 21 \\;\\Rightarrow\\; x = 7$$',
      si: '<p>Siempre que un problema dice «un número», «el doble», «disminuido en», «la mitad de»… y para comprobar resultados.</p>',
      no: '<p>No confundas «el triple de un número disminuido en 5» ($3x - 5$) con «el triple de un número disminuido en 5 unidades antes» ($3(x - 5)$): lee con cuidado dónde va el paréntesis. Al reemplazar un negativo, no olvides el paréntesis.</p>',
      porque: '<p>Una ecuación es una balanza en equilibrio: si se suma, resta, multiplica o divide lo mismo en los dos lados (sin dividir para 0), sigue en equilibrio y la solución no cambia.</p>'
    }),
    ej: [[0, 4], [3, 2]],
    errores: ['Reemplazar $x = -2$ en $x^2$ sin paréntesis: $-2^2 = -4$ ✗.', 'Pasar a restar un número que multiplica.', 'Traducir «la diferencia entre a y b» como $b - a$.', 'Olvidar comprobar la solución en la ecuación original.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Valor numérico', micro: 'signos', gen: R => {
        const a = R.int(1, 4), b = nz(R, -5, 5), c = R.int(-6, 6), x = R.int(-4, -1), ans = a * x * x + b * x + c;
        const A = a * x * x, B = b * x, co = a === 1 ? '' : a, cc = c ? ' ' + pm(c) : '';
        return X(NX(ans, [{ v: -a * x * x + b * x + c, mis: 'signo-sust', e: 'sinParentesis' }, { v: a * x * x - b * x + c, mis: 'signo', e: 'signoProducto' }, { v: a * 2 * x + b * x + c, mis: 'calculo', e: 'doble' }]), {
          q: `Calcula el valor de $${poly([a, b, c])}$ para $x = ${x}$.`,
          sol: {
            v: 2, piden: `El número que resulta al poner $${x}$ en lugar de $x$.`, metodo: { f: 'valor-numerico', t: 'Cambia la letra por el número, entre paréntesis, y calcula con el orden de las operaciones.' },
            pasos: [
              { t: `Reemplaza $x$ por $${P_(x)}$: $${co}(${x})^2 ${b < 0 ? '-' : '+'} ${Math.abs(b)}(${x})${cc}$.`, por: ['¿Por qué va entre paréntesis?', `El signo menos es parte del número. Sin paréntesis, el cuadrado tocaría solo al $${-x}$ y el menos quedaría afuera.`] },
              { t: `Calcula primero la potencia: $(${x})^2 = ${P_(x)}\\cdot ${P_(x)} = ${x * x}$.`, por: ['¿Por qué la potencia va primero y da positivo?', 'En el orden de las operaciones, las potencias van antes que lo demás. Y es negativo por negativo: dos signos menos dan más.'] },
              { t: `Haz las multiplicaciones: $${a}\\cdot ${x * x} = ${A}$ y $${b}\\cdot ${P_(x)} = ${B}$.`, por: ['¿Por qué se multiplica antes de sumar?', 'Por la [[jerarquia|jerarquía de operaciones]]: multiplicaciones antes que sumas y restas. Al multiplicar, signos iguales dan $+$ y signos distintos dan $-$.'] },
              { t: `Suma de izquierda a derecha: $${A} ${pm(B)}${cc} = ${ans}$.`, por: ['¿Cómo se suman números con signo?', 'En la recta numérica, un $+$ avanza a la derecha y un $-$ retrocede. Ve un número a la vez.'] }
            ],
            comp: `Calcula por otro orden: $${co}x^2 ${pm(b)}x$ es lo mismo que $x\\cdot(${co}x ${pm(b)})$, por la [[propiedades|propiedad distributiva]]. Con $x = ${x}$: $${P_(x)}\\cdot(${a}\\cdot ${P_(x)} ${pm(b)})${cc} = ${ans}$.`,
            si: {
              sinParentesis: { t: `Elevaste al cuadrado sin paréntesis y el resultado quedó negativo. $(${x})^2$ es negativo por negativo, que da $${x * x}$.`, paso: 2 },
              signoProducto: { t: `El signo de $${b}\\cdot ${P_(x)}$ quedó mal. ${b < 0 ? 'Dos signos menos dan más' : 'Un más por un menos da menos'}: $${b}\\cdot ${P_(x)} = ${B}$.`, paso: 3 },
              doble: { t: `Calculaste $(${x})^2$ como $2\\cdot ${P_(x)}$. El cuadrado es el número por sí mismo: $${P_(x)}\\cdot ${P_(x)} = ${x * x}$.`, paso: 2 }
            }, siSinError: 4
          },
          key: `p1${a},${b},${c},${x}`, sy: { e: `(${a})*(${x})**2+(${b})*(${x})+(${c})` }
        });
      } },
      { d: 1, kind: 'problema', tipo: 'Ecuación de un paso', micro: 'lineal', gen: R => {
        const k = R.int(0, 2), a = R.int(2, 9), x = R.int(-12, 15);
        const met = { f: 'despejar', t: 'Deja sola la $x$ haciendo la operación contraria en los dos lados de la igualdad.' };
        const balanza = 'Una igualdad es como una balanza en equilibrio. Si haces lo mismo en los dos lados, sigue en equilibrio.';
        if (k === 0) { const b = x + a; return X(NX(x, [{ v: b + a, mis: 'signo', e: 'sumaste' }, { v: -x, mis: 'signo', e: 'alReves' }, { v: F(b, a), mis: 'calculo', e: 'dividiste' }], { lhs: 'x' }), { q: `Resuelve: $x + ${a} = ${b}$.`,
          sol: { v: 2, piden: `El número $x$ que, sumado con $${a}$, da $${b}$.`, metodo: met,
            pasos: [
              { t: `Resta $${a}$ en los dos lados: $x + ${a} - ${a} = ${b} - ${a}$.`, por: [`¿Por qué restar $${a}$ y en los dos lados?`, `Restar deshace sumar. ${balanza}`] },
              { t: `Como $${a} - ${a} = 0$, queda $x = ${b} - ${a} = ${x}$.`, por: ['¿Por qué desaparece el $+' + a + '$?', `Sumar $${a}$ y luego restar $${a}$ es no hacer nada: $x$ queda sola.`] }
            ],
            comp: `Reemplaza en la ecuación: $${P_(x)} + ${a} = ${b}$.`,
            si: {
              sumaste: { t: `Sumaste $${a}$ en vez de restarlo. Para quitar un $+${a}$ se hace lo contrario: restar $${a}$.`, paso: 1 },
              alReves: { t: `Restaste $${a} - ${P_(b)}$, al revés. En la resta importa el orden: es $${b} - ${a}$.`, paso: 2 },
              dividiste: { t: `Dividiste para $${a}$. Pero $${a}$ está sumado a $x$, no multiplicado: se quita restando.`, paso: 1 }
            } },
          key: `p2a${a},${b}`, sy: { e: `solve(Eq(x+${a},${b}),x)[0]` } }); }
        if (k === 1) { const b = a * x; return X(NX(x, [{ v: b - a, mis: 'calculo', e: 'restaste' }, { v: b * a, mis: 'calculo', e: 'multiplicaste' }, { v: -x, mis: 'signo', e: 'signoDiv' }], { lhs: 'x' }), { q: `Resuelve: $${a}x = ${b}$.`,
          sol: { v: 2, piden: `El número $x$ que, multiplicado por $${a}$, da $${b}$.`, metodo: met,
            pasos: [
              { t: `$${a}x$ es $${a}$ por $x$. Divide los dos lados para $${a}$: $\\dfrac{${a}x}{${a}} = \\dfrac{${b}}{${a}}$.`, por: ['¿Por qué dividir y no restar?', `$x$ está multiplicada por $${a}$, y dividir deshace multiplicar. ${balanza}`] },
              { t: `Calcula: $x = ${b} \\div ${a} = ${x}$.`, por: ['¿Qué signo lleva el resultado?', 'Al dividir, signos iguales dan $+$ y signos distintos dan $-$.'] }
            ],
            comp: `Reemplaza en la ecuación: $${a}\\cdot ${P_(x)} = ${b}$.`,
            si: {
              restaste: { t: `Restaste $${a}$. Pero $${a}x$ es $${a}$ por $x$: se deshace dividiendo para $${a}$.`, paso: 1 },
              multiplicaste: { t: `Multiplicaste por $${a}$ en vez de dividir. Para deshacer una multiplicación se divide.`, paso: 1 },
              signoDiv: { t: `El signo quedó mal. $${b} \\div ${a}$ tiene ${b < 0 ? 'signos distintos, así que da negativo' : 'signos iguales, así que da positivo'}.`, paso: 2 }
            } },
          key: `p2b${a},${b}`, sy: { e: `solve(Eq(${a}*x,${b}),x)[0]` } }); }
        const b = x; return X(NX(a * b, [{ v: F(b, a), mis: 'calculo', e: 'dividiste' }, { v: b + a, mis: 'calculo', e: 'sumaste' }, { v: -a * b, mis: 'signo', e: 'signoMul' }], { lhs: 'x' }), { q: `Resuelve: $\\dfrac{x}{${a}} = ${b}$.`,
          sol: { v: 2, piden: `El número $x$ que, dividido para $${a}$, da $${b}$.`, metodo: met,
            pasos: [
              { t: `$\\dfrac{x}{${a}}$ es $x$ dividido para $${a}$. Multiplica los dos lados por $${a}$: $${a}\\cdot\\dfrac{x}{${a}} = ${a}\\cdot ${P_(b)}$.`, por: ['¿Por qué multiplicar?', `Multiplicar deshace dividir: $x$ queda sola. ${balanza}`] },
              { t: `Calcula: $x = ${a}\\cdot ${P_(b)} = ${a * b}$.`, por: ['¿Qué signo lleva el resultado?', 'Al multiplicar, signos iguales dan $+$ y signos distintos dan $-$.'] }
            ],
            comp: `Reemplaza en la ecuación: $\\dfrac{${a * b}}{${a}} = ${b}$.`,
            si: {
              dividiste: { t: `Dividiste para $${a}$. Pero $x$ ya está dividida para $${a}$: se deshace multiplicando.`, paso: 1 },
              sumaste: { t: `Sumaste $${a}$. Pero $${a}$ divide a $x$, no está sumado: se deshace multiplicando.`, paso: 1 },
              signoMul: { t: `El signo quedó mal. $${a}\\cdot ${P_(b)}$ tiene ${b < 0 ? 'signos distintos, así que da negativo' : 'signos iguales, así que da positivo'}.`, paso: 2 }
            } },
          key: `p2c${a},${b}`, sy: { e: `solve(Eq(x/${a},${b}),x)[0]` } });
      } },
      { d: 2, kind: 'concepto', tipo: 'Traducir al lenguaje algebraico', gen: CV([
        R => { const k = R.int(2, 5), m = R.int(2, 9), w = ['doble', 'triple', 'cuádruple', 'quíntuple'][k - 2]; return { q: `¿Qué expresión representa «el ${w} de un número, disminuido en ${m}»?`, ok: `$${k}x - ${m}$`, wr: [{ t: `$${k}(x - ${m})$`, mis: 'lectura', e: 'parentesis' }, { t: `$${m} - ${k}x$`, e: 'alReves' }, { t: `$x^{${k}} - ${m}$`, e: 'potencia' }, { t: `$${k}x + ${m}$`, e: 'suma' }],
          s: { v: 2, tipo: 'concepto', piden: 'La expresión con letras que dice lo mismo que la frase.', metodo: { f: 'lenguaje-algebraico', t: 'Traduce la frase por partes, en el orden en que se hacen las operaciones.' },
            pasos: [
              { t: '«Un número» es el que no conoces: llámalo $x$.', por: ['¿Para qué sirve la letra?', 'La letra guarda el lugar del número que no conoces. Así puedes escribir operaciones con él.'] },
              { t: `«El ${w} de un número» es $${k}x$, o sea, $${k}$ por $x$.`, por: [`¿Por qué $${k}x$ y no $x^{${k}}$?`, `El ${w} es $${k}$ veces el número: se multiplica por $${k}$. En cambio, $x^{${k}}$ multiplica $x$ por sí misma $${k}$ veces.`] },
              { t: `«Disminuido en $${m}$» le resta $${m}$ a ese ${w}: $${k}x - ${m}$.`, por: ['¿Por qué no lleva paréntesis?', `Lo que se disminuye es el ${w} ya calculado. Con paréntesis, $${k}(x - ${m})$, se restaría $${m}$ antes de multiplicar.`] }
            ],
            si: {
              parentesis: { t: `Restaste $${m}$ antes de multiplicar. La frase disminuye el ${w}, ya calculado, así que no va paréntesis.`, paso: 3 },
              alReves: { t: `Pusiste $${m}$ primero. «Disminuido en $${m}$» quita $${m}$ al ${w}: el ${w} va primero.`, paso: 3 },
              potencia: { t: `Usaste una potencia. El ${w} es multiplicar por $${k}$, no elevar a la $${k}$.`, paso: 2 },
              suma: { t: `Sumaste $${m}$. «Disminuido» significa que se hace más pequeño: se resta.`, paso: 3 }
            } }, k: `t1${k},${m}` }; },
        R => { const m = R.int(2, 9); return { q: `¿Qué expresión representa «la mitad de la suma de un número y ${m}»?`, ok: `$\\dfrac{x + ${m}}{2}$`, wr: [{ t: `$\\dfrac{x}{2} + ${m}$`, mis: 'lectura', e: 'soloX' }, { t: `$2(x + ${m})$`, e: 'doble' }, `$\\dfrac{x}{${m}} + 2$`, { t: `$x + \\dfrac{${m}}{2}$`, e: 'soloM' }],
          s: { v: 2, tipo: 'concepto', piden: 'La expresión con letras que dice lo mismo que la frase.', metodo: { f: 'lenguaje-algebraico', t: 'Traduce la frase por partes, en el orden en que se hacen las operaciones.' },
            pasos: [
              { t: `«La suma de un número y $${m}$» es $x + ${m}$.`, por: ['¿Qué pide la palabra «suma»?', `Juntar los dos con un $+$: el número, que llamas $x$, y el $${m}$.`] },
              { t: `«La mitad de» esa suma la divide para $2$: $\\dfrac{x + ${m}}{2}$.`, por: ['¿Por qué va toda la suma arriba?', '«De la suma» dice que se parte el resultado de sumar. Primero se suma y después se divide para $2$.'] }
            ],
            si: {
              soloX: { t: `Sacaste la mitad solo de $x$. La frase pide la mitad de toda la suma, $x + ${m}$.`, paso: 2 },
              soloM: { t: `Sacaste la mitad solo de $${m}$. La frase pide la mitad de toda la suma, $x + ${m}$.`, paso: 2 },
              doble: { t: 'Multiplicaste por $2$, que es el doble. La mitad es dividir para $2$.', paso: 2 }
            }, siSinError: 2 }, k: `t2${m}` }; },
        R => { const m = R.int(2, 9); return { q: `¿Qué expresión representa «el cuadrado de la diferencia entre un número y ${m}»?`, ok: `$(x - ${m})^2$`, wr: [{ t: `$x^2 - ${m}^2$`, mis: 'binom2', e: 'cadaUno' }, { t: `$x^2 - ${m}$`, e: 'soloX' }, `$${m} - x^2$`, { t: `$2(x - ${m})$`, e: 'doble' }],
          s: { v: 2, tipo: 'concepto', piden: 'La expresión con letras que dice lo mismo que la frase.', metodo: { f: 'lenguaje-algebraico', t: 'Traduce la frase por partes, en el orden en que se hacen las operaciones.' },
            pasos: [
              { t: `«La diferencia entre un número y $${m}$» es la resta $x - ${m}$.`, por: [`¿Por qué $x - ${m}$ y no $${m} - x$?`, `Diferencia es resta, en el orden en que se nombran: primero el número, después el $${m}$.`] },
              { t: `«El cuadrado de» esa diferencia eleva toda la resta: $(x - ${m})^2$.`, por: [`¿No es lo mismo que $x^2 - ${m}^2$?`, `No. Pruébalo con $x = 10$: $(10 - ${m})^2 = ${(10 - m) * (10 - m)}$, pero $10^2 - ${m}^2 = ${100 - m * m}$.`] }
            ],
            si: {
              cadaUno: { t: `Elevaste al cuadrado cada parte por separado. La frase eleva el resultado de la resta, $x - ${m}$, completo.`, paso: 2 },
              soloX: { t: `Elevaste al cuadrado solo $x$. La frase eleva toda la diferencia, $x - ${m}$.`, paso: 2 },
              doble: { t: 'Multiplicaste por $2$. El cuadrado es multiplicar la resta por sí misma, no por $2$.', paso: 2 }
            }, siSinError: 1 }, k: `t3${m}` }; }
      ]) },
      { d: 2, kind: 'problema', tipo: 'Ecuación de dos pasos', micro: 'lineal', gen: R => {
        const a = nz(R, -6, 9), b = R.int(-12, 12), x0 = F(R.int(-20, 20), R.pick([1, 1, 1, 2, 3])), c = add(mul(a, x0), b);
        if (a === 1 || !isInt(c)) return null;
        const A = a === -1 ? '-' : a, N = c.n - b, g = gcd(Math.abs(N), Math.abs(a));
        const p1 = b === 0
          ? { t: `El $+ 0$ no cambia nada: queda $${A}x = ${c.n}$.`, por: ['¿Por qué se puede borrar el $+ 0$?', 'Sumar $0$ deja el número igual.'] }
          : { t: `${b > 0 ? 'Resta' : 'Suma'} $${Math.abs(b)}$ en los dos lados: $${A}x = ${c.n} ${pm(-b)} = ${N}$.`, por: [`¿Por qué se quita primero el $${pm(b)}$?`, `A la $x$ primero se la multiplicó y después se le ${b > 0 ? 'sumó' : 'restó'} $${Math.abs(b)}$. Se deshace al revés: primero eso, y en los dos lados para mantener la igualdad.`] };
        const simp = isInt(x0) ? '' : ` Simplifica dividiendo arriba y abajo para $${g}$.`;
        const p2 = a > 0
          ? { t: `Divide los dos lados para $${a}$: $x = \\dfrac{${N}}{${a}} = ${fr(x0)}$.`, por: [`¿Por qué se divide para $${a}$?`, `$${a}x$ es $${a}$ por $x$, y dividir deshace multiplicar. Se hace en los dos lados.${simp}`] }
          : { t: `Divide los dos lados para $${P_(a)}$: $x = \\dfrac{${N}}{${a}} = ${fr(x0)}$.`, por: ['¿Qué pasa con el signo al dividir para un negativo?', `$${A}x$ es $${P_(a)}$ por $x$, así que se divide para $${P_(a)}$. Signos iguales dan $+$; signos distintos dan $-$.${simp}`] };
        return X(NX(x0, [{ v: div(add(c, b), a), mis: 'signo', e: 'cambioSigno' }, { v: sub(c, b) .n / 1 === 0 ? 1 : div(a, sub(c, b)), mis: 'calculo', e: N !== 0 ? 'invertiste' : null }, { v: sub(div(c, a), b), mis: 'jerarquia', e: 'dividisteAntes' }], { lhs: 'x' }), {
          q: `Resuelve: $${a === -1 ? '-' : a}x ${pm(b)} = ${c.n}$.`,
          sol: {
            v: 2, piden: 'El valor de $x$ que hace cierta la igualdad.', metodo: { f: 'despejar', t: 'Deshaz las operaciones de la $x$ en orden inverso, haciendo lo mismo en los dos lados.' },
            pasos: [p1, p2],
            comp: `Reemplaza en la ecuación: $${P_(a)}\\cdot ${M.par(fr(x0))} ${pm(b)} = ${c.n}$.`,
            si: {
              cambioSigno: { t: b > 0 ? `Sumaste $${b}$ en vez de restarlo. Para quitar un $+${b}$ se resta $${b}$ en los dos lados.` : `Restaste $${-b}$ en vez de sumarlo. Para quitar un $-${-b}$ se suma $${-b}$ en los dos lados.`, paso: 1 },
              invertiste: { t: `Dividiste al revés. Lo que queda al otro lado, $${N}$, va arriba, y el número que multiplica a $x$ va abajo.`, paso: 2 },
              dividisteAntes: { t: `Dividiste solo el $${c.n}$ y el $${pm(b)}$ quedó sin dividir. Primero quita el $${pm(b)}$; después divide todo lo que queda.`, paso: 1 }
            }, siSinError: 2
          },
          key: `p4${a},${b},${c.n}`, sy: { e: `solve(Eq(${a}*x+${b},${c.n}),x)[0]` }
        });
      } },
      { d: 3, kind: 'pasos', tipo: 'Planteamiento: perímetro', micro: 'lineal', gen: R => {
        const w = R.int(3, 25), k = R.int(2, 12), P = 2 * (w + w + k), ask = R.int(0, 1), ans = ask ? w + k : w;
        return X(NX(ans, [{ v: ask ? w : w + k, mis: 'lectura', e: 'otroLado' }, { v: (P - k) / 2, mis: 'calculo' }, { v: (P - 2 * k) / 2, mis: 'calculo', e: ask ? null : 'paraDos' }], { pos: true, u: 'cm' }), {
          q: `El largo de un rectángulo mide ${k} cm más que su ancho y su perímetro es ${P} cm. ¿Cuánto mide el ${ask ? 'largo' : 'ancho'}?`,
          sol: {
            v: 2, piden: `Cuánto mide el ${ask ? 'largo' : 'ancho'} del rectángulo.`, metodo: { f: 'plantear-ecuacion', t: 'Escribe los dos lados con una sola letra, arma la ecuación del perímetro y despeja.' },
            pasos: [
              { t: `Llama $x$ al ancho. El largo mide $${k}$ más: $x + ${k}$.`, por: ['¿Por qué la letra va en el ancho?', 'El largo se describe a partir del ancho. Si nombras el ancho, los dos lados quedan escritos con la misma letra.'] },
              { t: `El perímetro suma los cuatro lados: $2x + 2(x + ${k}) = ${P}$.`, por: ['¿Por qué $2x$ y $2(x + ' + k + ')$?', 'El perímetro es el largo del borde. Un rectángulo tiene dos anchos iguales y dos largos iguales.'] },
              { t: `Quita el paréntesis y junta las $x$: $4x + ${2 * k} = ${P}$.`, por: [`¿De dónde sale $4x + ${2 * k}$?`, `El $2$ multiplica a cada término: $2(x + ${k}) = 2x + ${2 * k}$. Luego $2x + 2x = 4x$.`] },
              { t: `Resta $${2 * k}$ en los dos lados: $4x = ${P} - ${2 * k} = ${P - 2 * k}$.`, por: ['¿Por qué en los dos lados?', 'Una igualdad es como una balanza: si quitas lo mismo de los dos lados, sigue en equilibrio.'] },
              { t: `Divide para $4$: $x = ${P - 2 * k} \\div 4 = ${w}$.`, por: ['¿Por qué para $4$?', '$4x$ es $4$ por $x$, y dividir deshace multiplicar.'] },
              ask
                ? { t: `Responde lo que piden, el largo: $x + ${k} = ${w} + ${k} = ${w + k}$ cm.`, por: ['¿Por qué no se responde $x$?', `$x$ es el ancho. La pregunta pide el largo, que mide $${k}$ más.`] }
                : { t: `Responde lo que piden: el ancho es $x = ${w}$ cm.`, por: ['¿Por qué se responde $x$?', 'Al principio llamaste $x$ al ancho, que es lo que piden.'] }
            ],
            comp: `Comprueba en el enunciado: $${w + k} - ${w} = ${k}$, así que el largo mide $${k}$ más. Y $${w} + ${w + k} + ${w} + ${w + k} = ${P}$.`,
            si: {
              otroLado: { t: ask ? `Diste el ancho, que es $x$. La pregunta pide el largo, que mide $${k}$ más.` : `Diste el largo. La pregunta pide el ancho, que es $x$.`, paso: 6 },
              paraDos: { t: 'Dividiste para $2$. Pero $4x$ es $4$ veces $x$, porque hay cuatro lados: se divide para $4$.', paso: 5 }
            }, siSinError: 3
          },
          key: `p5${w},${k},${ask}`, sy: { e: `solve(Eq(2*x+2*(x+${k}),${P}),x)[0]${ask ? '+' + k : ''}` }
        });
      } },
      { d: 2, kind: 'concepto', tipo: '¿Qué propiedad se usó?', gen: R => {
        const a = R.int(2, 9), b = R.int(2, 9), c = R.int(2, 9), k = R.int(0, 2);
        const V = [
          { from: tx`${a}(x + ${b})`, to: tx`${a}x + ${a * b}`, ok: 'Propiedad distributiva', why: `Se multiplicó ${a} por cada término del paréntesis.`,
            pasos: [
              { t: `Mira qué cambió: el $${a}$ ya no está afuera. Multiplicó a cada término: $${a}\\cdot x$ y $${a}\\cdot ${b} = ${a * b}$.`, por: ['¿Qué dice la propiedad distributiva?', `Un número que multiplica a una suma multiplica a cada sumando. Con números: $${a}(10 + ${b}) = ${a}\\cdot 10 + ${a}\\cdot ${b} = ${a * (10 + b)}$.`] }
            ] },
          { from: tx`x + ${b} = ${c + b}`, to: tx`x = ${c}`, ok: 'Restar lo mismo en los dos lados de una igualdad', why: `Se restó ${b} en los dos lados.`,
            pasos: [
              { t: `Mira qué cambió: a la izquierda desapareció el $+${b}$, y a la derecha $${c + b} - ${b} = ${c}$.`, por: ['¿Por qué se puede restar en los dos lados?', 'Una igualdad es como una balanza en equilibrio. Si quitas lo mismo de los dos lados, sigue en equilibrio.'] }
            ] },
          { from: tx`${a}\cdot x\cdot ${b}`, to: tx`${a * b}x`, ok: 'Propiedades conmutativa y asociativa de la multiplicación', why: 'El orden de los factores no cambia el producto: se juntaron los números.',
            pasos: [
              { t: `Mira qué cambió: los números se juntaron, $${a}\\cdot ${b} = ${a * b}$, y la $x$ quedó al final.`, por: ['¿Por qué se pueden mover los factores?', `Al multiplicar, el orden no cambia el resultado. Tampoco importa qué par multiplicas primero. Ejemplo: $${a}\\cdot 10\\cdot ${b} = ${a}\\cdot ${b}\\cdot 10 = ${a * b * 10}$.`] }
            ] }
        ][k];
        return X(PROP(R, { from: V.from, to: V.to, ok: V.ok, wr: ['Propiedad distributiva', 'Restar lo mismo en los dos lados de una igualdad', 'Propiedades conmutativa y asociativa de la multiplicación', 'Elemento neutro de la suma', 'Ley de los signos'].filter(x => x !== V.ok), why: V.why }), {
          sol: { v: 2, tipo: 'concepto', piden: 'La regla que permite pasar de la primera expresión a la segunda.', metodo: { f: 'propiedades', t: 'Compara las dos expresiones, mira qué cambió y busca la regla que permite ese cambio.' }, pasos: V.pasos, siSinError: 1 } });
      } }
    ]
  };

  // ---------- 0.5 Plano cartesiano, ángulos, perímetro y área ----------
  C.mt05 = {
    objetivo: ['Ubicar y leer puntos en el plano cartesiano', 'Medir y clasificar ángulos', 'Calcular perímetros y áreas de rectángulos, triángulos y figuras compuestas'],
    teoria: BOARD({
      idea: '<p>El plano cartesiano ubica cada punto con dos números: $(x;\\ y)$. El primero es el desplazamiento horizontal y el segundo el vertical. Perímetro y área miden cosas distintas: el borde y la superficie.</p>',
      regla: 'Punto $P(x;\\ y)$: primero $x$ (horizontal), luego $y$ (vertical). Ángulos: agudo $< 90^\\circ$, recto $= 90^\\circ$, obtuso entre $90^\\circ$ y $180^\\circ$, llano $= 180^\\circ$. Áreas: rectángulo $b\\,h$; triángulo $\\dfrac{b\\,h}{2}$; perímetro = suma de los lados.',
      si: '<p>En toda la geometría, en las gráficas de funciones y en problemas de terrenos, pisos y cercas.</p>',
      no: '<p>No inviertas el orden del par: $(2;\\ 5) \\ne (5;\\ 2)$. No des un área en cm (es cm²). La altura de un triángulo es perpendicular a la base, no un lado inclinado.</p>',
      porque: '<p>Un rectángulo de $b \\times h$ contiene $b \\cdot h$ cuadraditos de 1×1. Un triángulo es la mitad de un rectángulo de la misma base y altura; por eso se divide para 2.</p>'
    }),
    ej: [[0, 3], [2, 6], [4, 2]],
    errores: ['Leer $(y;\\ x)$ en lugar de $(x;\\ y)$.', 'Dar el perímetro cuando piden el área, o al revés.', 'Olvidar dividir para 2 en el área del triángulo.', 'Usar como altura un lado inclinado.'],
    preguntas: [
      { d: 1, kind: 'grafica', tipo: 'Leer coordenadas', gen: R => {
        const x = nz(R, -5, 5), y = nz(R, -4, 4);
        if (Math.abs(x) === Math.abs(y)) return null;
        const pasos = [
          { t: `Desde el origen, ve ${x > 0 ? 'a la derecha' : 'a la izquierda'} hasta quedar debajo o encima de $P$: $x = ${x}$.`, por: [`¿Por qué $x$ es ${x > 0 ? 'positiva' : 'negativa'}?`, `El origen es donde se cruzan los ejes, el punto $(0;\\ 0)$. ${x > 0 ? 'A la derecha del origen, la $x$ es positiva.' : 'A la izquierda del origen, la $x$ es negativa.'}`] },
          { t: `Luego ${y > 0 ? 'sube' : 'baja'} hasta $P$: $y = ${y}$.`, por: [`¿Por qué $y$ es ${y > 0 ? 'positiva' : 'negativa'}?`, y > 0 ? 'Arriba del eje horizontal, la $y$ es positiva.' : 'Abajo del eje horizontal, la $y$ es negativa.'] },
          { t: `Escribe el par en orden, primero $x$: $P(${x};\\ ${y})$.`, por: ['¿Por qué importa el orden?', 'En un par ordenado va siempre primero la $x$ y después la $y$. Si cambias el orden, es otro punto.'] }
        ];
        return X(NP([x, y], [{ v: [y, x], mis: 'orden', e: 'orden' }, { v: [-x, y], mis: 'signo', e: 'signoX' }, { v: [x, -y], mis: 'signo', e: 'signoY' }]), {
          q: '¿Cuáles son las coordenadas del punto $P$?', fig: { kind: 'cart', x: [-6, 6], y: [-5, 5], grid: true, pts: [{ p: [x, y], l: 'P' }], alt: `Punto P en el plano, en x = ${x} e y = ${y}` },
          sol: {
            v: 2, piden: 'El par $(x;\\ y)$ que ubica al punto $P$.',
            metodo: { f: 'plano-cartesiano', t: 'Cada punto lleva dos números. El primero ($x$) es el avance horizontal desde el origen; el segundo ($y$), el vertical.' },
            pasos,
            comp: `Revisa los signos: $P$ está ${x > 0 ? 'a la derecha' : 'a la izquierda'} y ${y > 0 ? 'arriba' : 'abajo'}. Por eso $x$ es ${x > 0 ? 'positiva' : 'negativa'} e $y$ es ${y > 0 ? 'positiva' : 'negativa'}.`,
            si: {
              orden: { t: `Escribiste el par al revés. Primero va la $x$, el movimiento horizontal: $(${x};\\ ${y})$.`, paso: 3 },
              signoX: { t: `La $x$ tiene el signo cambiado. $P$ está a la ${x > 0 ? 'derecha' : 'izquierda'} del eje vertical, así que $x$ es ${x > 0 ? 'positiva' : 'negativa'}.`, paso: 1 },
              signoY: { t: `La $y$ tiene el signo cambiado. $P$ está ${y > 0 ? 'arriba' : 'abajo'} del eje horizontal, así que $y$ es ${y > 0 ? 'positiva' : 'negativa'}.`, paso: 2 }
            }, siSinError: 1
          },
          key: `c1${x},${y}`
        });
      } },
      { d: 1, kind: 'problema', tipo: 'Área o perímetro del rectángulo', micro: 'area', gen: R => {
        const b = R.int(3, 20), h = R.int(2, 15), ask = R.int(0, 1), A = b * h, P = 2 * (b + h);
        if (b === h) return null;
        const pasos = ask ? [
          { t: 'El perímetro es el largo del borde: suma los cuatro lados.', por: ['¿Por qué cuatro lados?', 'Un rectángulo tiene dos largos iguales y dos anchos iguales.'] },
          { t: `$P = ${b} + ${h} + ${b} + ${h} = ${P}$ m.`, por: ['¿Hay un atajo?', `Sí: un largo y un ancho son medio borde. El doble es todo: $2 \\cdot (${b} + ${h}) = ${P}$.`] }
        ] : [
          { t: 'El área es la superficie: largo por ancho.', por: ['¿Por qué se multiplica?', `En el terreno caben ${h} filas de ${b} cuadrados de $1$ m de lado. Contarlos es multiplicar.`] },
          { t: `$A = ${b} \\cdot ${h} = ${A}$ metros cuadrados.`, por: ['¿Por qué metros cuadrados?', 'Cada cuadrado que se cuenta mide $1$ m por $1$ m: es un metro cuadrado.'] }
        ];
        return X(NX(ask ? P : A, ask ? [{ v: A, mis: 'perim-area', e: 'area' }, { v: b + h, mis: 'calculo', e: 'mitad' }] : [{ v: P, mis: 'perim-area', e: 'perimetro' }, { v: A / 2, mis: 'tri-mitad', e: 'mitad' }], { pos: true, u: ask ? 'm' : 'm^2' }), {
          q: `Un terreno rectangular mide ${b} m de largo y ${h} m de ancho. ¿Cuál es su ${ask ? 'perímetro' : 'área'}?`,
          sol: {
            v: 2, piden: ask ? 'El perímetro: el largo de todo el borde del terreno.' : 'El área: cuánta superficie ocupa el terreno.',
            metodo: { f: 'area-perimetro', t: ask ? 'El perímetro suma todos los lados del borde.' : 'El área de un rectángulo es largo por ancho.' },
            pasos,
            comp: ask ? 'Revisa las unidades: el perímetro es una longitud, en metros. El área iría en metros cuadrados.' : 'Revisa las unidades: el área va en metros cuadrados. El perímetro iría en metros.',
            si: ask ? {
              area: { t: 'Calculaste el área, la superficie. El perímetro es el largo del borde: se suman los lados.', paso: 1 },
              mitad: { t: 'Sumaste solo un largo y un ancho. El borde tiene dos largos y dos anchos.', paso: 2 }
            } : {
              perimetro: { t: 'Calculaste el perímetro, el borde. El área es la superficie: largo por ancho.', paso: 1 },
              mitad: { t: 'Dividiste para $2$, como en un triángulo. El área del rectángulo es largo por ancho, sin dividir.', paso: 1 }
            }, siSinError: 1
          },
          key: `c2${b},${h},${ask}`, sy: { e: ask ? `2*(${b}+${h})` : `${b}*${h}` }
        });
      } },
      { d: 2, kind: 'grafica', tipo: 'Área del triángulo', micro: 'area', gen: R => {
        const b = R.int(4, 16), h = R.int(3, 12), off = R.int(1, b - 1), A = F(b * h, 2), side = Math.round(Math.hypot(off, h));
        return X(NX(A, [{ v: b * h, mis: 'tri-mitad', e: 'sinMitad' }, { v: F(b * side, 2), mis: 'lectura', e: 'lado' }, { v: b + h, mis: 'perim-area', e: 'suma' }], { pos: true, u: 'cm^2' }), {
          q: `Calcula el área del triángulo $ABC$ (medidas en cm).`, fig: { kind: 'geo', pts: { A: [0, 0], B: [b, 0], C: [off, h], H: [off, 0] }, seg: [['A', 'B', { l: String(b) }], ['B', 'C'], ['C', 'A'], ['C', 'H', { d: true, l: String(h), ls: off > b / 2 }]], ang: [{ v: 'H', a: 'B', b: 'C', right: true }], hide: ['H'], alt: `Triángulo de base ${b} cm y altura ${h} cm` },
          sol: {
            v: 2, piden: 'El área del triángulo: cuánta superficie ocupa.',
            metodo: { f: 'area-perimetro', t: 'El área de un triángulo es base por altura, dividido para $2$. La altura forma $90^\\circ$ con la base.' },
            pasos: [
              { t: `La base es el lado de abajo, de $${b}$ cm. La altura es la línea punteada, de $${h}$ cm.`, por: ['¿Qué es la altura?', 'Es la distancia de $C$ a la base, medida en línea recta y formando $90^\\circ$ con ella. No es un lado inclinado.'] },
              { t: `Multiplica base por altura: $${b} \\cdot ${h} = ${b * h}$.`, por: ['¿Por qué base por altura?', 'Eso da el área de un rectángulo con esa base y esa altura. El triángulo ocupa justo la mitad.'] },
              { t: `Divide para $2$: $A = ${b * h} \\div 2 = ${fr(A)}$ centímetros cuadrados.`, por: ['¿Por qué la mitad?', 'Dos triángulos iguales forman un paralelogramo, cuya área es base por altura. Uno solo es la mitad.'] }
            ],
            comp: `Revisa el tamaño: el rectángulo de $${b}$ por $${h}$ mide $${b * h}$, y el triángulo cabe dentro con la mitad.`,
            si: {
              sinMitad: { t: 'Te faltó dividir para $2$. Base por altura da el rectángulo completo; el triángulo es la mitad.', paso: 3 },
              lado: { t: 'Usaste un lado inclinado en lugar de la altura. La altura es la línea punteada, que forma $90^\\circ$ con la base.', paso: 1 },
              suma: { t: 'Sumaste base y altura. El área multiplica, porque cuenta superficie.', paso: 2 }
            }, siSinError: 2
          },
          key: `c3${b},${h},${off}`, sy: { e: `Rational(${b}*${h},2)` }
        });
      } },
      { d: 1, kind: 'concepto', tipo: 'Clasificar ángulos', gen: R => {
        const a = R.pick([R.int(10, 80), R.int(100, 170), 90, 180]), cls = a < 90 ? 'Agudo' : a === 90 ? 'Recto' : a < 180 ? 'Obtuso' : 'Llano';
        const k = R.int(0, 1);
        const met = { f: 'tipos-de-angulo', t: 'Los ángulos se clasifican comparándolos con $90^\\circ$, una esquina, y con $180^\\circ$, media vuelta.' };
        if (k === 0) {
          const fin = a < 90 ? `$${a}^\\circ$ es menor que $90^\\circ$: es agudo.` : a === 90 ? 'Mide justo $90^\\circ$: es recto.' : a < 180 ? `$${a}^\\circ$ está entre $90^\\circ$ y $180^\\circ$: es obtuso.` : 'Mide $180^\\circ$, media vuelta: es llano.';
          return X(CON(R, cls, ['Agudo', 'Recto', 'Obtuso', 'Llano', 'Completo'].filter(x => x !== cls).map(t => ({ t, e: t === 'Completo' ? 'completo' : 'clase' }))), { q: `Un ángulo mide $${a}^\\circ$. ¿Cómo se clasifica?`, kind: 'concepto',
            sol: {
              v: 2, tipo: 'concepto', piden: 'El tipo de ángulo según cuánto mide.', metodo: met,
              pasos: [
                { t: `Compara $${a}^\\circ$ con $90^\\circ$ y con $180^\\circ$.`, por: ['¿Por qué esos dos números?', 'Son los límites. $90^\\circ$ es una esquina, como la de una hoja. $180^\\circ$ es media vuelta: forma una línea recta.'] },
                { t: fin, por: ['¿Cómo se recuerdan los nombres?', 'Agudo: más cerrado que una esquina. Obtuso: más abierto que una esquina, sin llegar a la línea recta.'] }
              ],
              si: {
                clase: { t: 'Revisa los límites: agudo, menos de $90^\\circ$; recto, $90^\\circ$; obtuso, entre $90^\\circ$ y $180^\\circ$; llano, $180^\\circ$.', paso: 2 },
                completo: { t: 'Un ángulo completo mide $360^\\circ$: una vuelta entera.', paso: 2 }
              }, siSinError: 2
            }, key: `a1${a}` });
        }
        const x = R.int(15, 75);
        return X(NX(90 - x, [{ v: 180 - x, mis: 'calculo', e: 'suplemento' }, { v: x, mis: 'lectura', e: 'mismo' }, { v: 360 - x, mis: 'calculo', e: 'vuelta' }], { deg: true, pos: true }), { q: `Un ángulo recto se divide en dos ángulos. Uno mide $${x}^\\circ$. ¿Cuánto mide el otro?`, kind: 'problema',
          sol: {
            v: 2, piden: 'Cuánto mide el otro ángulo.', metodo: met,
            pasos: [
              { t: 'Los dos ángulos juntos forman el ángulo recto: suman $90^\\circ$.', por: ['¿Por qué suman $90^\\circ$?', 'Juntos llenan el ángulo recto, que mide $90^\\circ$.'] },
              { t: `Resta: $90^\\circ - ${x}^\\circ = ${90 - x}^\\circ$.`, por: ['¿Por qué se resta?', 'Si el total es $90^\\circ$ y una parte es conocida, la otra parte es lo que falta.'] }
            ],
            comp: `Suma los dos: $${x}^\\circ + ${90 - x}^\\circ = 90^\\circ$.`,
            si: {
              suplemento: { t: 'Restaste de $180^\\circ$. El ángulo que se divide es recto, de $90^\\circ$.', paso: 1 },
              mismo: { t: 'Los dos ángulos no tienen por qué ser iguales. Lo que se sabe es que juntos suman $90^\\circ$.', paso: 1 },
              vuelta: { t: 'Restaste de $360^\\circ$, una vuelta entera. Aquí se divide un ángulo recto, de $90^\\circ$.', paso: 1 }
            }, siSinError: 1
          }, key: `a2${x}`, sy: { e: `90-${x}` } });
      } },
      { d: 3, kind: 'pasos', tipo: 'Área de una figura compuesta', micro: 'area', gen: R => {
        const W = R.int(8, 14), H = R.int(6, 12), w = R.int(2, W - 3), h = R.int(2, H - 3), A = W * H - w * h, P = 2 * (W + H);
        return X(NX(A, [{ v: W * H + w * h, mis: 'calculo', e: 'sumar' }, { v: W * H, mis: 'lectura', e: 'sinQuitar' }, { v: P, mis: 'perim-area', e: 'perimetro' }], { pos: true, u: 'm^2' }), {
          q: `La figura es un rectángulo de ${W} m por ${H} m al que se le quitó una esquina rectangular de ${w} m por ${h} m. ¿Cuál es el área de la figura?`,
          fig: { kind: 'geo', pts: { A: [0, 0], B: [W, 0], C: [W, H - h], D: [W - w, H - h], E: [W - w, H], G: [0, H] }, poly: [{ p: ['A', 'B', 'C', 'D', 'E', 'G'], fill: 1 }], seg: [['A', 'B', { l: W + ' m' }], ['B', 'C'], ['C', 'D', { l: w + ' m' }], ['D', 'E', { l: h + ' m' }], ['E', 'G'], ['G', 'A', { l: H + ' m' }]], ang: [{ v: 'A', a: 'B', b: 'G', right: true }, { v: 'B', a: 'C', b: 'A', right: true }], lab: false, alt: 'Rectángulo sin una esquina rectangular' },
          sol: {
            v: 2, piden: 'El área de la figura sombreada.',
            metodo: { f: 'area-compuesta', t: 'Una figura con una parte quitada se calcula como el rectángulo completo menos la parte que falta.' },
            pasos: [
              { t: `Imagina el rectángulo completo, sin quitar la esquina: $${W} \\cdot ${H} = ${W * H}$.`, por: ['¿Por qué empezar por el rectángulo completo?', 'Su área sale directo: largo por ancho. Luego se quita lo que no es parte de la figura.'] },
              { t: `Calcula la esquina que falta: $${w} \\cdot ${h} = ${w * h}$.`, por: ['¿Por qué también largo por ancho?', 'La esquina quitada también es un rectángulo.'] },
              { t: `Resta: $A = ${W * H} - ${w * h} = ${A}$ metros cuadrados.`, por: ['¿Por qué se resta?', 'La esquina no es parte de la figura. Se quita del rectángulo completo.'] }
            ],
            comp: `Otra forma: parte la figura en dos rectángulos. $${W} \\cdot ${H - h} + ${W - w} \\cdot ${h} = ${W * (H - h) + (W - w) * h}$. Da lo mismo.`,
            si: {
              sumar: { t: 'Sumaste la esquina. Esa parte se quitó, así que se resta.', paso: 3 },
              sinQuitar: { t: 'Te faltó quitar la esquina. El rectángulo completo tiene más superficie que la figura.', paso: 2 },
              perimetro: { t: 'Calculaste el perímetro del rectángulo, que es el borde. Piden el área, la superficie.', paso: 1 }
            }, siSinError: 1
          },
          key: `c5${W},${H},${w},${h}`, sy: { e: `${W}*${H}-${w}*${h}` }
        });
      } },
      { d: 2, kind: 'grafica', tipo: 'Distancia en el plano (horizontal o vertical)', gen: R => {
        const x1 = R.int(-5, 0), x2 = R.int(1, 5), y = nz(R, -4, 4), vert = R.int(0, 1);
        const A = vert ? [y, x1] : [x1, y], B = vert ? [y, x2] : [x2, y], d = x2 - x1;
        return X(NX(d, [{ v: x2 + x1, mis: 'signo', e: x1 ? 'sumoCoord' : null }, { v: Math.abs(x2 + x1) + 1, mis: 'calculo' }, { v: d + 1, mis: 'calculo', e: 'contarPuntos' }], { pos: true }), {
          q: `¿Cuál es la distancia entre los puntos $A${PT(A[0], A[1])}$ y $B${PT(B[0], B[1])}$?`, fig: { kind: 'cart', x: [-6, 6], y: [-6, 6], grid: true, pts: [{ p: A, l: 'A' }, { p: B, l: 'B' }], segs: [{ p1: A, p2: B, d: true }], alt: `Puntos A y B en ${vert ? 'la misma vertical' : 'la misma horizontal'}` },
          sol: {
            v: 2, piden: 'La distancia $AB$, el largo del segmento que une $A$ y $B$.',
            metodo: { f: 'plano-cartesiano', t: `Los dos puntos están en la misma ${vert ? 'vertical' : 'horizontal'}. Su distancia es la resta de la coordenada que cambia: la mayor menos la menor.` },
            pasos: [
              { t: `$A$ y $B$ están en la misma ${vert ? 'vertical' : 'horizontal'}: solo cambia la ${vert ? '$y$' : '$x$'}, de $${x1}$ a $${x2}$.`, por: [`¿Por qué importa que estén en la misma ${vert ? 'vertical' : 'horizontal'}?`, 'Si una coordenada no cambia, la distancia se mide como en una recta numérica, con la otra.'] },
              { t: `Resta la mayor menos la menor: $AB = ${x2} - ${P_(x1)} = ${d}$.`, por: x1 ? ['¿Por qué restar un negativo suma?', `Del $${x1}$ al $0$ hay $${-x1}$, y del $0$ al $${x2}$ hay $${x2}$. En total, $${-x1} + ${x2} = ${d}$.`] : ['¿Por qué se resta?', `Del $0$ al $${x2}$ hay $${x2}$ unidades.`] }
            ],
            comp: `Cuenta los saltos de la cuadrícula entre $A$ y $B$: son $${d}$.`,
            si: {
              sumoCoord: { t: `Sumaste las coordenadas. Restar un negativo es sumar su valor: $${x2} - ${P_(x1)} = ${d}$.`, paso: 2 },
              contarPuntos: { t: 'Contaste los puntos de la cuadrícula, incluidos $A$ y $B$. La distancia cuenta los saltos, que son uno menos.', paso: 2 }
            }, siSinError: 2
          },
          key: `c6${x1},${x2},${y},${vert}`, sy: { e: `${x2}-(${x1})` }
        });
      } }
    ]
  };

  // =====================================================================================
  // UNIDAD 1 · Números y aritmética
  // =====================================================================================
  Object.assign(MIS, {
    'neg-mayor': { tipo: 'conceptual', t: 'Creer que −8 es mayor que −3', exp: 'En la recta numérica, el mayor está más a la derecha: $-3 > -8$. Un negativo «más grande en valor absoluto» es MENOR.' },
    'primo-impar': { tipo: 'conceptual', t: 'Creer que todo impar es primo', exp: 'Un primo tiene exactamente dos divisores: 1 y él mismo. $51 = 3 \\cdot 17$ y $91 = 7 \\cdot 13$ son impares pero no son primos. Prueba dividir para 3, 7, 11, 13…' },
    'razon-total': { tipo: 'conceptual', t: 'Confundir la razón parte:parte con parte:total', exp: 'Si niñas : niños $= 3 : 5$, de cada $3 + 5 = 8$ estudiantes, 3 son niñas: la fracción de niñas es $\\dfrac38$, no $\\dfrac35$.' },
    'inversa-directa': { tipo: 'conceptual', t: 'Tratar una variación inversa como directa', exp: 'Más trabajadores terminan en MENOS días: es inversa, el producto se mantiene ($t_1 d_1 = t_2 d_2$). En la directa se mantiene el cociente.' },
    'periodico': { tipo: 'procedimiento', t: 'Convertir mal un decimal periódico', exp: '$0{,}\\overline{3} = \\dfrac39 = \\dfrac13$, no $\\dfrac{3}{10}$. Cada cifra del período va sobre un 9 en el denominador.' },
    'sci-exp': { tipo: 'procedimiento', t: 'Operar mal las potencias de 10', exp: 'Al multiplicar se SUMAN los exponentes de 10 y al dividir se RESTAN. Al final, el número debe quedar entre 1 y 10: $25 \\times 10^{3} = 2{,}5 \\times 10^{4}$.' },
    'compleja': { tipo: 'procedimiento', t: 'Simplificar mal una fracción compuesta', exp: 'Resuelve por separado el numerador y el denominador grandes y después divide: $\\dfrac{a/b}{c/d} = \\dfrac{a}{b}\\cdot\\dfrac{d}{c}$.' }
  });

  // ---------- 1.1 Números enteros ----------
  C.mt11 = {
    objetivo: ['Sumar, restar, multiplicar y dividir enteros con la ley de los signos', 'Ubicar y comparar enteros en la recta numérica', 'Usar el valor absoluto como distancia al cero'],
    teoria: BOARD({
      idea: '<p>Los enteros son $\\ldots, -3, -2, -1, 0, 1, 2, 3, \\ldots$. Sirven para medir cambios con sentido: temperaturas bajo cero, deudas, alturas bajo el nivel del mar.</p>',
      regla: 'Ley de los signos: $(+)(+) = +$, $(-)(-) = +$, $(+)(-) = -$. Restar es sumar el opuesto: $a - (-b) = a + b$. Valor absoluto: $|a|$ es la distancia de $a$ al 0; la distancia entre $a$ y $b$ es $|a - b|$.',
      si: '<p>En toda operación con negativos: álgebra, ecuaciones, plano cartesiano y física.</p>',
      no: '<p>La ley de los signos es para multiplicar y dividir; en la suma, signos distintos se RESTAN y queda el signo del de mayor valor absoluto: $-7 + 3 = -4$.</p>',
      porque: '<p>Multiplicar por $-1$ refleja el número al otro lado del 0; hacerlo dos veces lo devuelve a su lugar. Por eso $(-)(-) = +$.</p>'
    }),
    ej: [[0, 3], [1, 5], [4, 2]],
    errores: ['Creer que $-8 > -3$.', 'Confundir $-(-5) = 5$ con $-5$.', 'Aplicar la ley de los signos a la suma: $-3 + (-4) = 7$ ✗.', 'Olvidar que $|a - b| = |b - a|$.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Operaciones con enteros', micro: 'signos', gen: R => {
        const a = R.int(-15, 15), b = R.int(2, 12), c = R.int(2, 6), d = R.int(2, 6), ans = a - (-b) + c * (-d);
        return X(NX(ans, [{ v: a - b + c * (-d), mis: 'menos-parentesis', e: 'menosMenos' }, { v: a + b + c * d, mis: 'signo', e: 'signoProducto' }, { v: (a + b + c) * (-d), mis: 'jerarquia', e: 'sumaPrimero' }]), {
          q: `Calcula $${a} - (-${b}) + ${c}\\cdot(-${d})$.`,
          sol: {
            v: 2, piden: 'El número que da toda la expresión.', metodo: { f: 'enteros-signos', t: 'Cambia los dobles signos, multiplica antes de sumar y suma con la recta numérica.' },
            pasos: [
              { t: `Cambia el doble signo: $-(-${b}) = +${b}$. Queda $${a} + ${b} + ${c}\\cdot(-${d})$.`, por: ['¿Por qué restar un negativo es sumar?', `Restar es sumar el opuesto, y el opuesto de $-${b}$ es $${b}$. Quitar una deuda de $${b}$ es como ganar $${b}$.`] },
              { t: `Multiplica: $${c}\\cdot(-${d}) = -${c * d}$.`, por: ['¿Por qué va primero y da negativo?', 'En la [[jerarquia|jerarquía de operaciones]], multiplicar va antes que sumar. Y más por menos da menos.'] },
              { t: `Suma de izquierda a derecha: $${a} + ${b} = ${a + b}$ y $${a + b} - ${c * d} = ${ans}$.`, por: ['¿Cómo se suma con negativos?', 'En la recta numérica, sumar avanza a la derecha y restar retrocede a la izquierda.'] }
            ],
            comp: `Vuelve atrás desde el resultado: $${P_(ans)} + ${c * d} - ${b} = ${a}$, el número del inicio.`,
            si: {
              menosMenos: { t: `Dejaste $-(-${b})$ como $-${b}$. Dos signos menos seguidos se convierten en más.`, paso: 1 },
              signoProducto: { t: `Tomaste $${c}\\cdot(-${d})$ como positivo. Más por menos da menos: $-${c * d}$.`, paso: 2 },
              sumaPrimero: { t: `Sumaste antes de multiplicar. El $-${d}$ multiplica solo al $${c}$, y eso se hace primero.`, paso: 2 }
            }
          },
          key: `e1${a},${b},${c},${d}`, sy: { e: `${a}-(-${b})+${c}*(-${d})` }
        });
      } },
      { d: 2, kind: 'grafica', tipo: 'Distancia en la recta numérica', gen: R => {
        const a = R.int(-9, -1), b = R.int(1, 9), ans = b - a;
        return X(NX(ans, [{ v: b + a, mis: 'signo', e: 'mismoLado' }, { v: Math.abs(b + a) + 2, mis: 'calculo' }, { v: ans - 1, mis: 'calculo', e: 'marcas' }], { pos: true }), {
          q: 'En la recta numérica están marcados $P$ y $Q$. ¿Cuál es la distancia entre ellos?', fig: { kind: 'nl', min: -10, max: 10, step: 1, pts: [{ x: a, closed: true, l: 'P' }, { x: b, closed: true, l: 'Q' }], alt: `Recta numérica con P en ${a} y Q en ${b}` },
          sol: {
            v: 2, piden: 'Cuántas unidades hay de $P$ a $Q$.', metodo: { f: 'valor-absoluto', t: 'La distancia entre dos números es el mayor menos el menor. Nunca es negativa.' },
            pasos: [
              { t: `Lee los puntos: $P$ está en $${a}$ y $Q$ en $${b}$.`, por: ['¿Cómo se leen?', 'Cada marca es una unidad. A la izquierda del $0$ están los negativos.'] },
              { t: `Resta el mayor menos el menor: $${b} - (${a}) = ${b} + ${-a} = ${ans}$.`, por: [`¿Por qué $- (${a})$ se vuelve suma?`, `Restar un negativo es sumar. Tiene sentido: de $P$ al $0$ hay $${-a}$ unidades, y del $0$ a $Q$ hay $${b}$.`] }
            ],
            comp: `Cuenta los saltos en la figura: $${-a}$ hasta el $0$ y $${b}$ después. En total, $${-a} + ${b} = ${ans}$.`,
            si: {
              mismoLado: { t: `Restaste $${b} - ${-a}$, como si los dos estuvieran del mismo lado del $0$. Están a lados distintos: las dos distancias al $0$ se suman.`, paso: 2 },
              marcas: { t: 'Contaste las marcas que hay entre $P$ y $Q$. La distancia cuenta los saltos de una marca a la siguiente.', paso: 2 }
            }, siSinError: 2
          },
          key: `e2${a},${b}`, sy: { e: `Abs(${b}-(${a}))` }
        });
      } },
      { d: 1, kind: 'concepto', tipo: 'Comparar enteros y valor absoluto', gen: CV([
        R => { const a = R.int(2, 9), b = a + R.int(2, 6); return { q: `¿Cuál afirmación es verdadera?`, ok: `$-${a} > -${b}$`, wr: [{ t: `$-${b} > -${a}$`, mis: 'neg-mayor', e: 'negMayor' }, `$|-${b}| < |-${a}|$`, { t: `$-${a} < -${b}$`, e: 'negMayor' }, { t: `$|-${a}| = -${a}$`, e: 'absNeg' }],
          s: { v: 2, tipo: 'concepto', piden: 'La única afirmación que es cierta.', metodo: { f: 'comparar-enteros', t: 'En la recta numérica, el número que está más a la derecha es el mayor.' },
            pasos: [
              { t: `En la recta numérica, $-${a}$ está a la derecha de $-${b}$.`, por: [`¿Por qué $-${a}$ queda a la derecha?`, `$-${a}$ está a $${a}$ pasos a la izquierda del $0$, y $-${b}$ a $${b}$ pasos. El que está más cerca del $0$ queda más a la derecha.`] },
              { t: `El que está más a la derecha es mayor: $-${a} > -${b}$.`, por: [`¿No es mayor $-${b}$, porque $${b}$ es más grande?`, `Piensa en deudas: deber $${b}$ es peor que deber $${a}$. Entre negativos, el más lejano al $0$ vale menos.`] },
              { t: `Revisa las de valor absoluto: $|-${b}| = ${b}$ y $|-${a}| = ${a}$. Ninguna de esas afirmaciones se cumple.`, por: ['¿Qué es el valor absoluto?', 'Es la distancia del número al $0$. Una distancia nunca es negativa.'] }
            ],
            si: {
              negMayor: { t: `Pensaste que $-${b}$ es mayor porque $${b}$ es mayor que $${a}$. Entre negativos es al revés: $-${b}$ está más a la izquierda.`, paso: 2 },
              absNeg: { t: `Dejaste el signo dentro del valor absoluto. Es una distancia, así que $|-${a}| = ${a}$.`, paso: 3 }
            }, siSinError: 3 }, k: `cmp${a},${b}` }; },
        R => { const a = R.int(3, 12), b = R.int(2, 9); return { q: `¿Cuánto vale $|-${a}| - |${b}| \\cdot |-1|$?`, ok: `$${a - b}$`, wr: [{ t: `$${-a - b}$`, mis: 'signo', e: 'absNeg' }, `$${a + b}$`, `$${-a + b}$`, { t: `$${(a - b) * -1}$`, e: 'absMenosUno' }].filter(x => (typeof x === 'string' ? x : x.t) !== `$${a - b}$`),
          s: { v: 2, tipo: 'concepto', piden: 'El número que da la expresión.', metodo: { f: 'valor-absoluto', t: 'Cambia cada valor absoluto por la distancia al cero y después opera.' },
            pasos: [
              { t: `Calcula cada valor absoluto: $|-${a}| = ${a}$, $|${b}| = ${b}$ y $|-1| = 1$.`, por: [`¿Por qué $|-${a}|$ es positivo?`, 'El valor absoluto es la distancia al $0$, y una distancia nunca es negativa.'] },
              { t: `Multiplica antes de restar: $${b}\\cdot 1 = ${b}$.`, por: ['¿Por qué se multiplica primero?', 'En la [[jerarquia|jerarquía de operaciones]], multiplicar va antes que restar.'] },
              { t: `Resta: $${a} - ${b} = ${a - b}$.`, por: ['¿Puede dar negativo?', 'Sí. Las barras quitan el signo solo a lo que está dentro de ellas. La resta de afuera puede dar cualquier signo.'] }
            ],
            si: {
              absNeg: { t: `Tomaste $|-${a}|$ como $-${a}$. Es la distancia del $-${a}$ al $0$: $|-${a}| = ${a}$.`, paso: 1 },
              absMenosUno: { t: 'Tomaste $|-1|$ como $-1$. Es la distancia del $-1$ al $0$: $|-1| = 1$.', paso: 1 }
            }, siSinError: 3 }, k: `abs${a},${b}` }; }
      ]) },
      { d: 2, kind: 'problema', tipo: 'Cambios de temperatura', micro: 'signos', gen: R => {
        const t1 = R.int(-12, 8), t2 = R.int(-15, 10), city = R.pick(['Quito', 'una ciudad de los Andes', 'un pueblo del páramo', 'una estación de esquí']);
        if (t1 === t2) return null;
        const ans = t2 - t1;
        return X(NX(ans, [{ v: t1 - t2, mis: 'orden', e: 'alReves' }, { v: t2 + t1, mis: 'signo', e: 'sumaste' }, { v: Math.abs(t2) - Math.abs(t1), mis: 'signo', e: 'sinSignos' }], { u: '^{\\circ}C' }), {
          q: `En ${city} la temperatura pasó de $${t1}\\ ^{\\circ}\\mathrm{C}$ a $${t2}\\ ^{\\circ}\\mathrm{C}$. ¿Cuál fue el cambio de temperatura (final menos inicial)?`,
          sol: {
            v: 2, piden: 'Cuánto cambió la temperatura: la final menos la inicial.', metodo: { f: 'enteros-signos', t: 'Un cambio es lo de después menos lo de antes. El signo dice si subió o bajó.' },
            pasos: [
              { t: `Escribe la resta, final menos inicial: $${t2} - ${P_(t1)}$.`, por: ['¿Por qué final menos inicial?', 'Así el signo del resultado dice qué pasó: positivo si subió y negativo si bajó.'] },
              t1 < 0
                ? { t: `Restar un negativo es sumar: $${t2} - (${t1}) = ${t2} + ${-t1} = ${ans}$.`, por: ['¿Por qué se vuelve suma?', `Restar es sumar el opuesto, y el opuesto de $${t1}$ es $${-t1}$.`] }
                : { t: `Resta: $${t2} - ${t1} = ${ans}$.`, por: ['¿Cómo se resta con la recta numérica?', `Parte de $${t2}$ y retrocede $${t1}$ pasos a la izquierda.`] }
            ],
            comp: `Vuelve atrás: la inicial más el cambio da la final, $${t1} ${pm(ans)} = ${t2}$. ${ans > 0 ? 'Es positivo: la temperatura subió.' : 'Es negativo: la temperatura bajó.'}`,
            si: {
              alReves: { t: 'Restaste inicial menos final. El cambio es final menos inicial; por eso el signo salió al revés.', paso: 1 },
              sumaste: { t: 'Sumaste las dos temperaturas. Un cambio es una resta: final menos inicial.', paso: 1 },
              sinSignos: { t: 'Restaste los números sin sus signos. El signo menos es parte de la temperatura y cuenta en la resta.', paso: 2 }
            }
          },
          key: `e4${t1},${t2}`, sy: { e: `${t2}-(${t1})` }
        });
      } },
      { d: 3, kind: 'pasos', tipo: 'Potencias y cocientes con signos', micro: 'signos', gen: R => {
        const a = R.pick([2, 3]), n = R.pick([2, 3]), b = R.int(2, 5), k = R.int(2, 4), c = k * R.int(2, 6), ans = Math.pow(-a, n) * (-b) - (-c) / k;
        const pw = Math.pow(-a, n), pr = pw * -b, q = -c / k;
        return X(NX(ans, [{ v: -Math.pow(a, n) * (-b) - (-c) / k, mis: 'menos-cuadrado', e: 'potSigno' }, { v: Math.pow(-a, n) * (-b) + (-c) / k, mis: 'menos-parentesis', e: 'menosFraccion' }, { v: Math.pow(-a, n) * b - c / k, mis: 'signo', e: 'sinSignos' }]), {
          q: `Calcula $(-${a})^{${n}}\\cdot(-${b}) - \\dfrac{-${c}}{${k}}$.`,
          sol: {
            v: 2, piden: 'El número que da toda la expresión.', metodo: { f: 'enteros-signos', t: 'Sigue la jerarquía: potencia, después multiplicación y división, al final la resta. Cuida el signo en cada paso.' },
            pasos: [
              { t: `Calcula la potencia: $${Array(n).fill(`(-${a})`).join('\\cdot ')} = ${pw}$.`, por: [n % 2 ? '¿Por qué da negativo?' : '¿Por qué da positivo?', n % 2 ? 'Cada par de signos menos da más. Con tres factores negativos, sobra uno: el resultado es negativo.' : 'Son dos factores negativos, y menos por menos da más.'] },
              { t: `Multiplica: $${pw}\\cdot(-${b}) = ${pr}$.`, por: ['¿Qué signo lleva?', 'Al multiplicar, signos iguales dan $+$ y signos distintos dan $-$.'] },
              { t: `Divide: $\\dfrac{-${c}}{${k}} = ${q}$.`, por: ['¿Qué signo lleva?', 'Al dividir, signos distintos dan $-$.'] },
              { t: `Resta: $${pr} - (${q}) = ${pr} + ${-q} = ${ans}$.`, por: ['¿Por qué el menos se vuelve más?', 'Restar un negativo es sumar su opuesto.'] }
            ],
            comp: `Vuelve atrás desde el resultado: $${P_(ans)} - ${-q} = ${pr}$, el producto del paso 2.`,
            si: {
              potSigno: { t: `Calculaste $(-${a})^{${n}}$ como $-${Math.pow(a, n)}$. El paréntesis dice que se eleva el $-${a}$ completo, con su signo.`, paso: 1 },
              menosFraccion: { t: 'Olvidaste el menos que está delante de la fracción. Restar un negativo es sumar.', paso: 4 },
              sinSignos: { t: `Tomaste $-${b}$ y $-${c}$ como positivos. El signo menos es parte de cada número.`, paso: 2 }
            }
          },
          key: `e5${a},${n},${b},${c},${k}`, sy: { e: `(-${a})**${n}*(-${b})-Rational(-${c},${k})` }
        });
      } },
      { d: 2, kind: 'concepto', tipo: '¿En qué paso está el error?', gen: R => {
        const a = R.int(2, 9), b = R.int(2, 9), c = R.int(2, 9), bad = R.pick([0, 1, null]);
        const s1 = bad === 0 ? tx`${a} - (${b} - ${c}) = ${a} - ${b} - ${c}` : tx`${a} - (${b} - ${c}) = ${a} - ${b} + ${c}`;
        const v1 = bad === 0 ? a - b - c : a - b + c;
        const s2 = bad === 1 ? tx`= ${a - b} + ${c} = ${a - b + c + 2}` : tx`= ${a - b} ${pm(bad === 0 ? -c : c)} = ${v1}`;
        const bien1 = { t: `El paso 1 está bien: $-(${b} - ${c}) = -${b} + ${c}$.`, por: [`¿Por qué cambia el signo del $${c}$?`, 'Un menos delante de un paréntesis cambia el signo de todo lo que está adentro.'] };
        const compr = [`¿Cómo se comprueba?`, `Resuelve primero el paréntesis: $${b} - ${c} = ${b - c}$ y $${a} - ${P_(b - c)} = ${a - b + c}$.`];
        return X(STEPERR(R, { intro: `Un estudiante calculó $${a} - (${b} - ${c})$:`, steps: [s1, s2, tx`\text{Respuesta: } ${bad === 1 ? a - b + c + 2 : v1}`], bad, mis: bad === 0 ? 'menos-parentesis' : 'calculo', why: bad === 0 ? `El menos delante del paréntesis cambia TODOS los signos: $-(${b} - ${c}) = -${b} + ${c}$. Resultado correcto: $${a - b + c}$.` : bad === 1 ? `El paso 1 está bien, pero $${a - b} + ${c} = ${a - b + c}$.` : 'Todos los pasos son correctos.' }), { key: `se11${a},${b},${c},${bad}`,
          sol: { v: 2, tipo: 'concepto', piden: 'El primer paso del estudiante que no es válido, si hay alguno.', metodo: { f: 'signos-agrupacion', t: 'Un menos delante de un paréntesis cambia el signo de todo lo que está adentro.' },
            pasos: bad === 0 ? [
              { t: `En el paso 1, el menos cambió solo el signo del $${b}$.`, por: ['¿Qué debía pasar?', `El menos afecta a todo el paréntesis: $-(${b} - ${c}) = -${b} + ${c}$.`] },
              { t: `Lo correcto es $${a} - ${b} + ${c} = ${a - b + c}$.`, por: compr }
            ] : bad === 1 ? [
              bien1,
              { t: `En el paso 2, $${a - b} + ${c} = ${a - b + c}$, no $${a - b + c + 2}$.`, por: ['¿Cómo se comprueba la suma?', `Resta para volver: $${a - b + c} - ${c} = ${a - b}$.`] }
            ] : [
              bien1,
              { t: `El paso 2 también: $${a - b} + ${c} = ${a - b + c}$. No hay error.`, por: compr }
            ], siSinError: bad === 1 ? 2 : 1 } });
      } }
    ]
  };

  // ---------- 1.2 Teoría de números ----------
  const factTex = n => { const f = []; let m = n; for (let p = 2; p * p <= m; p++) { let e = 0; while (m % p === 0) { m /= p; e++; } if (e) f.push(e > 1 ? `${p}^{${e}}` : String(p)); } if (m > 1) f.push(String(m)); return f.join(' \\cdot '); };
  const isPrime = n => { if (n < 2) return false; for (let p = 2; p * p <= n; p++) if (n % p === 0) return false; return true; };
  // Pasos de las explicaciones de 1.2 (formato 2).
  const cadena = n => { const c = []; let m = n, p = 2; while (m > 1) { if (m % p === 0) { c.push(`$${m} \\div ${p} = ${m / p}$`); m /= p; } else p++; } return c.join(', '); };
  const pasoDesc = n => ({ t: `Descompón $${n}$ en primos: $${n} = ${factTex(n)}$.`, por: ['¿Cómo se descompone?', `Divide para el primo más pequeño que se pueda, y repite: ${cadena(n)}.`] });
  const pasoMCD = g => ({ t: `Toma los primos que están en los dos, con el menor exponente: $\\text{MCD} = ${factTex(g)} = ${g}$.`, por: ['¿Por qué los comunes, con el menor exponente?', 'Un divisor de los dos solo puede usar primos que estén en ambos. Y cada primo, a lo sumo, tantas veces como en el número que menos lo tiene.'] });
  const pasoMCM = L => ({ t: `Toma todos los primos, cada uno con su mayor exponente: $\\text{mcm} = ${factTex(L)} = ${L}$.`, por: ['¿Por qué todos, con el mayor exponente?', 'Un múltiplo de los dos debe contener a cada número completo. Por eso lleva cada primo tantas veces como el número que más lo tiene.'] });
  const CUANDO_P = {
    2: ['¿Cuándo se puede dividir para $2$?', 'Cuando el número es par: termina en $0$, $2$, $4$, $6$ u $8$.'],
    3: ['¿Cuándo se puede dividir para $3$?', 'Cuando sus cifras suman un número de la tabla del $3$.'],
    5: ['¿Cuándo se puede dividir para $5$?', 'Cuando el número termina en $0$ o en $5$.'],
    7: ['¿Cómo se sabe si se divide para $7$?', 'No hay un truco sencillo: haz la división y mira si es exacta.']
  };
  C.mt12 = {
    objetivo: ['Descomponer un número en factores primos', 'Calcular el MCD y el mcm y saber cuándo usar cada uno', 'Reconocer primos, múltiplos y divisores'],
    teoria: BOARD({
      idea: '<p>Todo número natural mayor que 1 se escribe de una sola forma como producto de primos. Con esa «huella» se encuentran divisores, el MCD y el mcm.</p>',
      regla: 'MCD: primos comunes con el MENOR exponente. mcm: todos los primos con el MAYOR exponente. $$\\text{MCD}(a, b)\\cdot \\text{mcm}(a, b) = a\\,b$$ Ejemplo: $12 = 2^2\\cdot 3$, $18 = 2\\cdot 3^2$; MCD $= 2\\cdot 3 = 6$, mcm $= 2^2 \\cdot 3^2 = 36$.',
      si: '<p>MCD: repartir o cortar en partes iguales lo más grandes posible; simplificar fracciones. mcm: cuándo vuelven a coincidir dos ciclos; denominador común.</p>',
      no: '<p>No confundas: si la respuesta debe ser MAYOR que los datos (coincidir), es el mcm; si debe ser MENOR (cortar en trozos), es el MCD. Un impar no es necesariamente primo.</p>',
      porque: '<p>Un divisor común solo puede usar primos que están en ambos números, y como mucho tantas veces como en el que menos los tiene. Un múltiplo común necesita todos los primos de ambos.</p>'
    }),
    ej: [[0, 4], [2, 6], [5, 3]],
    errores: ['Usar el mcm donde va el MCD (o al revés).', 'Creer que 1 es primo, o que 51 y 91 son primos.', 'En el MCD tomar el mayor exponente.', 'Olvidar factores primos que aparecen en un solo número al calcular el mcm.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Máximo común divisor', micro: 'frac', gen: R => {
        const g = R.pick([2, 3, 4, 5, 6, 8, 9, 12, 15]), p = R.int(2, 9), q = R.int(2, 9);
        if (gcd(p, q) !== 1 || p === q) return null;
        const a = g * p, b = g * q, L_ = lcm(a, b);
        return X(NX(g, [{ v: L_, mis: 'mcm-mcd', e: 'mcm' }, { v: g * Math.min(p, q), mis: 'calculo' }, { v: a * b, mis: 'mcm-mcd', e: 'producto' }], { pos: true }), {
          q: `¿Cuál es el máximo común divisor de $${a}$ y $${b}$?`,
          sol: {
            v: 2, piden: `El número más grande que divide exacto a $${a}$ y a $${b}$.`, metodo: { f: 'mcd-mcm', t: 'Descompón los dos en primos y toma solo los primos comunes, con el menor exponente.' },
            pasos: [pasoDesc(a), pasoDesc(b), pasoMCD(g)],
            comp: `Divide: $${a} \\div ${g} = ${p}$ y $${b} \\div ${g} = ${q}$. Ningún número mayor que $1$ divide a la vez a $${p}$ y a $${q}$. Por eso no hay un divisor común más grande.`,
            si: {
              mcm: { t: 'Calculaste el mcm: todos los primos con el mayor exponente. El MCD usa solo los comunes, con el menor.', paso: 3 },
              producto: { t: 'Multiplicaste los dos números. Eso da un múltiplo de los dos, no un divisor.', paso: 3 }
            }, siSinError: 3
          },
          key: `t1${a},${b}`, sy: { e: `gcd(${a},${b})` }
        });
      } },
      { d: 1, kind: 'problema', tipo: 'Mínimo común múltiplo', micro: 'frac', gen: R => {
        const a = R.pick([4, 6, 8, 9, 10, 12, 14, 15, 18, 20]), b = R.pick([6, 8, 9, 10, 12, 15, 16, 21, 24, 25]);
        if (a === b) return null;
        const L_ = lcm(a, b), g = gcd(a, b);
        return X(NX(L_, [{ v: g, mis: 'mcm-mcd', e: 'mcd' }, { v: a * b === L_ ? L_ * 2 : a * b, mis: 'calculo', e: a * b === L_ ? null : 'producto' }, { v: a + b, mis: 'calculo' }], { pos: true }), {
          q: `¿Cuál es el mínimo común múltiplo de $${a}$ y $${b}$?`,
          sol: {
            v: 2, piden: `El número más pequeño que está en la tabla del $${a}$ y en la del $${b}$.`, metodo: { f: 'mcd-mcm', t: 'Descompón los dos en primos y toma todos los primos, con el mayor exponente.' },
            pasos: [pasoDesc(a), pasoDesc(b), pasoMCM(L_)],
            comp: `Divide: $${L_} \\div ${a} = ${L_ / a}$ y $${L_} \\div ${b} = ${L_ / b}$. Las dos son exactas: es múltiplo de los dos.`,
            si: {
              mcd: { t: 'Calculaste el MCD: solo los primos comunes. El mcm necesita todos los primos de los dos números.', paso: 3 },
              producto: { t: `Multiplicaste los dos números. Es un múltiplo común, pero no el menor: $${a}$ y $${b}$ comparten primos.`, paso: 3 }
            }, siSinError: 3
          },
          key: `t2${a},${b}`, sy: { e: `lcm(${a},${b})` }
        });
      } },
      { d: 2, kind: 'pasos', tipo: 'Problema: ¿MCD o mcm?', micro: 'frac', gen: R => {
        const k = R.int(0, 1);
        if (k === 0) { const a = R.pick([12, 15, 18, 20, 24, 30]), b = R.pick([16, 20, 25, 36, 40, 45]); if (a === b) return null; const L_ = lcm(a, b); return X(NX(L_, [{ v: gcd(a, b), mis: 'mcm-mcd', e: 'mcd' }, { v: a * b === L_ ? L_ + a : a * b, mis: 'calculo', e: a * b === L_ ? null : 'producto' }, { v: a + b, mis: 'calculo' }], { pos: true, u: 's' }), { q: `Dos luces se encienden juntas. Una parpadea cada ${a} segundos y la otra cada ${b} segundos. ¿Después de cuántos segundos vuelven a encenderse juntas por primera vez?`,
          sol: {
            v: 2, piden: 'El primer momento, en segundos, en que las dos luces vuelven a encenderse juntas.', metodo: { f: 'mcd-mcm', t: 'Coincidir otra vez es estar en la tabla de los dos tiempos. La primera vez es el mcm.' },
            pasos: [
              { t: `Busca un tiempo que esté en la tabla del $${a}$ y en la del $${b}$.`, por: ['¿Por qué en las dos tablas?', `La primera luz se enciende a los $${a}$, $${2 * a}$, $${3 * a}$… segundos. Las dos coinciden en un múltiplo de los dos tiempos.`] },
              { t: `Descompón: $${a} = ${factTex(a)}$ y $${b} = ${factTex(b)}$.`, por: ['¿Cómo se descompone?', `Divide para el primo más pequeño que se pueda, y repite. Por ejemplo: ${cadena(a)}.`] },
              Object.assign(pasoMCM(L_), { t: `Piden la primera vez: toma todos los primos con su mayor exponente, $\\text{mcm} = ${factTex(L_)} = ${L_}$.` })
            ],
            comp: `$${L_} \\div ${a} = ${L_ / a}$ y $${L_} \\div ${b} = ${L_ / b}$: las dos divisiones son exactas.`,
            si: {
              mcd: { t: 'Calculaste el MCD. Ese número es menor que los dos tiempos; las luces necesitan un tiempo que sea múltiplo de ambos.', paso: 1 },
              producto: { t: 'Multiplicaste los dos tiempos. Ahí también coinciden, pero no es la primera vez.', paso: 3 }
            }, siSinError: 3
          }, key: `t3a${a},${b}`, sy: { e: `lcm(${a},${b})` } }); }
        const g = R.pick([4, 5, 6, 8, 12]), p = R.int(3, 9), q = R.int(3, 9); if (gcd(p, q) !== 1 || p === q) return null; const a = g * p, b = g * q, ask = R.int(0, 1);
        const ans = ask ? p + q : g;
        return X(NX(ans, ask ? [{ v: g, mis: 'lectura', e: 'medida' }, { v: a + b, mis: 'calculo' }, { v: lcm(a, b) / g, mis: 'mcm-mcd' }] : [{ v: lcm(a, b), mis: 'mcm-mcd', e: 'mcm' }, { v: g / 2, mis: 'calculo' }, { v: p + q, mis: 'lectura', e: 'cuantos' }], { pos: true, u: ask ? '' : 'cm' }), { q: `Se tienen dos cintas de ${a} cm y ${b} cm. Se quieren cortar en trozos iguales, lo más largos posible, sin que sobre nada. ${ask ? '¿Cuántos trozos se obtienen en total?' : '¿Cuánto mide cada trozo?'}`,
          sol: {
            v: 2, piden: ask ? 'Cuántos trozos salen entre las dos cintas.' : 'Cuánto mide cada trozo, en centímetros.', metodo: { f: 'mcd-mcm', t: 'El trozo debe caber exacto en las dos cintas y ser el más largo: es el MCD.' },
            pasos: [
              { t: `El trozo debe caber exacto en $${a}$ y en $${b}$: es un divisor de los dos.`, por: ['¿Por qué un divisor?', 'Si no sobra nada, el trozo cabe un número exacto de veces en cada cinta.'] },
              { t: `Descompón: $${a} = ${factTex(a)}$ y $${b} = ${factTex(b)}$.`, por: ['¿Cómo se descompone?', `Divide para el primo más pequeño que se pueda, y repite. Por ejemplo: ${cadena(a)}.`] },
              Object.assign(pasoMCD(g), { t: `Piden el trozo más largo: toma los primos comunes con el menor exponente, $\\text{MCD} = ${factTex(g)} = ${g}$.` })
            ].concat(ask ? [{ t: `Cuenta los trozos: $\\dfrac{${a}}{${g}} + \\dfrac{${b}}{${g}} = ${p} + ${q} = ${p + q}$.`, por: ['¿Por qué se divide?', `Cada cinta se parte en trozos de $${g}$ cm. Dividir cuenta cuántos trozos caben en ella.`] }] : []),
            comp: `$${g}\\cdot ${p} = ${a}$ y $${g}\\cdot ${q} = ${b}$: no sobra nada.`,
            si: ask ? {
              medida: { t: `Diste cuánto mide cada trozo, $${g}$ cm. Piden cuántos trozos salen en total.`, paso: 4 }
            } : {
              mcm: { t: 'Calculaste el mcm. Ese número es más largo que las cintas: un trozo así no cabe.', paso: 3 },
              cuantos: { t: 'Diste cuántos trozos salen. Piden cuánto mide cada uno: el MCD.', paso: 3 }
            }, siSinError: 3
          }, key: `t3b${a},${b},${ask}`, sy: { e: ask ? `${a}/gcd(${a},${b})+${b}/gcd(${a},${b})` : `gcd(${a},${b})` } });
      } },
      { d: 2, kind: 'concepto', tipo: 'Números primos', gen: R => {
        const primes = [29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97], fake = [51, 57, 87, 91, 39, 69, 93, 49, 77, 81, 63];
        const p = R.pick(primes), w = pickN(R, fake, 4), s = Math.floor(Math.sqrt(p)) + 1, ps = [2, 3, 5, 7].filter(x => x < s);
        const lista = ps.map(x => `$${x}$`).join(', ').replace(/, ([^,]+)$/, ' ni $1');
        const base = CON(R, $(String(p)), w.map(n => ({ t: $(String(n)), mis: 'primo-impar', e: 'n' + n })));
        if (!base) return null;
        const orden = base.o.slice(1).map(o => +o.t.replace(/\$/g, '')), si = {};
        orden.forEach((n, j) => { si['n' + n] = { t: `$${n}$ es impar, pero ser impar no lo hace primo: $${n} = ${factTex(n)}$.`, paso: j + 2 }; });
        return X(base, { q: '¿Cuál de estos números es primo?', kind: 'concepto',
          sol: { v: 2, tipo: 'concepto', piden: 'El número que solo se divide exacto para $1$ y para sí mismo.', metodo: { f: 'numeros-primos', t: 'Prueba dividir cada número para los primos pequeños. El que no se deja dividir es primo.' },
            pasos: [
              { t: `$${p}$ no se divide exacto para ${lista}. Es primo.`, por: [`¿Por qué basta probar hasta el $${ps[ps.length - 1]}$?`, `Si $${p}$ fuera un producto de dos números, uno sería menor que $${s}$, porque $${s}\\cdot ${s} = ${s * s}$ ya pasa a $${p}$.`] }
            ].concat(orden.map(n => { const f = [3, 7].find(x => n % x === 0), d = String(n).split('').map(Number); return { opcion: $(String(n)), t: `$${n} = ${factTex(n)}$: no es primo.`, por: f === 3 ? ['¿Cómo se ve que se divide para $3$?', `Sus cifras suman $${d[0]} + ${d[1]} = ${d[0] + d[1]}$, que está en la tabla del $3$. Entonces $${n}$ también.`] : ['¿Cómo se encuentra ese factor?', `Prueba con $7$: $${n} \\div 7 = ${n / 7}$, exacto.`] }; })),
            si },
          key: `t4${p},${w.join(',')}` });
      } },
      { d: 2, kind: 'problema', tipo: 'Descomposición en factores primos', gen: R => {
        const ps = [[2, R.int(1, 4)], [3, R.int(0, 3)], [5, R.int(0, 2)], [7, R.int(0, 1)]], n = ps.reduce((m, [p, e]) => m * Math.pow(p, e), 1);
        if (n < 40 || n > 3000) return null;
        const ok = factTex(n), wr = [];
        const alt = (f) => ps.map(([p, e], i) => { const ee = f(i, e); return ee ? (ee > 1 ? `${p}^{${ee}}` : String(p)) : ''; }).filter(Boolean).join(' \\cdot ');
        const mitad = `${n / 2} \\cdot 2`;
        [alt((i, e) => (i === 0 ? e + 1 : e)), alt((i, e) => (i === 1 ? e + 1 : e)), alt((i, e) => (i === 0 && e > 1 ? e - 1 : e)), mitad, alt((i, e) => (i === 2 ? e + 1 : e))].forEach(t => { if (t && t !== ok && !wr.includes(t)) wr.push(t); });
        const usados = ps.filter(([, e]) => e > 0), pot = usados.map(([p, e]) => Math.pow(p, e));
        const pasos = []; let m = n;
        usados.forEach(([p, e]) => { const c = []; for (let j = 0; j < e; j++) { c.push(`$${m} \\div ${p} = ${m / p}$`); m /= p; } pasos.push({ t: `Divide para $${p}$ mientras se pueda: ${c.join(', ')}.`, por: CUANDO_P[p] }); });
        pasos.push({ t: `Junta los primos que salieron, cada uno con las veces que salió: $${n} = ${ok}$.`, por: ['¿Qué significa el exponente?', 'Dice cuántas veces se multiplica el primo por sí mismo. Por ejemplo, $2^{3} = 2\\cdot 2\\cdot 2 = 8$.'] });
        return X(CON(R, $(ok), wr.map(t => ({ t: $(t), e: t === mitad ? 'noPrimo' : 'contar' }))), { q: `¿Cuál es la descomposición en factores primos de $${n}$?`, kind: 'problema',
          sol: { v: 2, piden: `Escribir $${n}$ como una multiplicación de números primos.`, metodo: { f: 'factores-primos', t: 'Divide para $2$, $3$, $5$, $7$… mientras se pueda, y cuenta cuántas veces sale cada primo.' },
            pasos,
            comp: `Multiplica para volver: ${usados.map(([p, e], i) => e > 1 ? `$${p}^{${e}} = ${pot[i]}$` : '').filter(Boolean).join(', ')}${usados.some(([, e]) => e > 1) ? ', y ' : ''}$${pot.join('\\cdot ')} = ${n}$.`,
            si: {
              contar: { t: 'Contaste mal cuántas veces sale un primo. Esa multiplicación da otro número.', paso: pasos.length },
              noPrimo: { t: `$${n / 2}$ no es primo: todavía se puede dividir. Todos los factores deben ser primos.`, paso: pasos.length }
            } },
          key: `t5${n}`, sy: { e: `${n}`, a: ok.replace(/\\cdot/g, '*').replace(/\^\{(\d+)\}/g, '**$1'), forma: true } });
      } },
      { d: 3, kind: 'problema', tipo: 'Residuos y mcm', micro: 'frac', gen: R => {
        const ns = R.pick([[4, 6], [6, 8], [4, 6, 9], [3, 4, 5], [6, 10], [8, 12], [5, 6, 8]]), r = R.int(1, Math.min(...ns) - 1), L_ = ns.reduce((m, x) => lcm(m, x), 1), ans = L_ + r;
        const prod = ns.reduce((m, x) => m * x, 1), y = ns.join(', ').replace(/, (\d+)$/, ' y $1');
        return X(NX(ans, [{ v: L_, mis: 'lectura', e: 'sinResiduo' }, { v: prod + r, mis: 'mcm-mcd', e: prod === L_ ? null : 'producto' }, { v: L_ - r, mis: 'calculo', e: 'restaste' }], { pos: true }), {
          q: `¿Cuál es el menor número mayor que ${r} que al dividirlo para ${y} deja siempre residuo ${r}?`,
          sol: {
            v: 2, piden: `El número más pequeño que, dividido para ${ns.map(d => `$${d}$`).join(', ').replace(/, ([^,]+)$/, ' y $1')}, siempre deja $${r}$ de sobra.`, metodo: { f: 'mcd-mcm', t: 'Si le quitas el residuo, el número queda en la tabla de todos los divisores: es el mcm.' },
            pasos: [
              { t: `Quita el residuo: si al número le quitas $${r}$, la división ya es exacta.`, por: ['¿Por qué quitar el residuo?', `Al dividir sobran $${r}$. Sin esos $${r}$ no sobra nada, así que lo que queda es un múltiplo de todos.`] },
              { t: `Descompón: ${ns.map(d => `$${d} = ${factTex(d)}$`).join(', ')}.`, por: ['¿Para qué se descompone?', 'Para armar el número más pequeño que está en la tabla de todos: el mínimo común múltiplo.'] },
              Object.assign(pasoMCM(L_), { t: `Piden el menor: toma todos los primos con su mayor exponente, $\\text{mcm} = ${factTex(L_)} = ${L_}$.` }),
              { t: `Devuelve el residuo: $${L_} + ${r} = ${ans}$.`, por: ['¿Por qué se suma?', `Al principio quitaste los $${r}$ que sobraban. Ahora se vuelven a poner.`] }
            ],
            comp: 'Comprueba en el enunciado: ' + ns.map(d => `$${ans} = ${d}\\cdot ${(ans - r) / d} + ${r}$`).join('; ') + `. Siempre sobran $${r}$.`,
            si: {
              sinResiduo: { t: `Diste el mcm. Ese número se divide exacto y no deja residuo $${r}$: falta sumarle el $${r}$.`, paso: 4 },
              producto: { t: 'Multiplicaste los divisores. Da un múltiplo común, pero no el menor, porque comparten primos.', paso: 3 },
              restaste: { t: `Restaste el residuo. Lo que sobra se suma al múltiplo: $${L_} + ${r}$.`, paso: 4 }
            }, siSinError: 3
          },
          key: `t6${ns.join(',')},${r}`, sy: { e: `ilcm(${ns.join(',')})+${r}` }
        });
      } }
    ]
  };

  // ---------- 1.3 Números racionales ----------
  const cf = (a, b) => tx`\dfrac{${a}}{${b}}`;
  C.mt13 = {
    objetivo: ['Operar fracciones y números mixtos', 'Simplificar fracciones compuestas (con la raya principal más larga)', 'Convertir decimales finitos y periódicos en fracciones'],
    teoria: BOARD({
      idea: '<p>Un número racional es el cociente de dos enteros, $\\dfrac{a}{b}$ con $b \\ne 0$. Sus decimales son finitos o periódicos.</p>',
      regla: 'Fracción compuesta: se resuelve el numerador grande y el denominador grande por separado y luego se divide. $$\\dfrac{\\dfrac{1}{2} + \\dfrac{1}{3}}{\\dfrac{5}{6}} = \\dfrac{\\dfrac{5}{6}}{\\dfrac{5}{6}} = 1$$ Periódico puro: $0{,}\\overline{ab} = \\dfrac{ab}{99}$. Mixto: $0{,}1\\overline{6} = \\dfrac{16 - 1}{90} = \\dfrac{1}{6}$.',
      si: '<p>En cualquier cálculo con partes, en las fracciones algebraicas y al resolver ecuaciones con denominadores.</p>',
      no: '<p>No separes una fracción por su denominador: $\\dfrac{1}{a + b} \\ne \\dfrac1a + \\dfrac1b$. En una fracción compuesta, mira bien cuál es la raya principal (la más larga).</p>',
      porque: '<p>Si $x = 0{,}\\overline{3}$, entonces $10x = 3{,}\\overline{3}$; al restar, $9x = 3$ y $x = \\dfrac13$. Ese truco funciona con cualquier período.</p>'
    }),
    ej: [[1, 2], [2, 5], [3, 7]],
    errores: ['Sumar «en línea» numeradores y denominadores.', 'En una fracción compuesta, dividir para la raya equivocada.', '$0{,}\\overline{3} = \\dfrac{3}{10}$ ✗ (es $\\dfrac39 = \\dfrac13$).', 'Separar $\\dfrac{1}{a + b}$ en $\\dfrac1a + \\dfrac1b$.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Números mixtos', micro: 'frac', gen: R => {
        const w1 = R.int(1, 4), w2 = R.int(1, 3), b = R.pick([2, 3, 4, 5, 6]), d = R.pick([3, 4, 6, 8, 9]), a = R.int(1, b - 1), c = R.int(1, d - 1), s = R.sign();
        const A = add(w1, F(a, b)), B = add(w2, F(c, d)), ans = s > 0 ? add(A, B) : sub(A, B);
        const linea0 = F(s > 0 ? w1 + w2 : w1 - w2, 1).n + val(F(s > 0 ? a + c : a - c, b + d)) === 0;
        const op = s > 0 ? '+' : '-', m = lcm(b, d), An = A.n * (m / A.d), Bn = B.n * (m / B.d), N = s > 0 ? An + Bn : An - Bn;
        const aImp = (w, x, y, Z) => ({ t: `Pasa $${w}\\tfrac{${x}}{${y}}$ a fracción: es $${w} + \\dfrac{${x}}{${y}} = \\dfrac{${w}\\cdot ${y} + ${x}}{${y}} = ${fr(Z)}$.`, por: [`¿Por qué $${w}\\cdot ${y} + ${x}$ arriba?`, `Cada entero tiene $${y}$ pedazos de $\\dfrac{1}{${y}}$. Los $${w}$ enteros son $${w * y}$ pedazos, y se suman los $${x}$ que ya había.`] });
        const pasos = [aImp(w1, a, b, A), aImp(w2, c, d, B),
          { t: `${s > 0 ? 'Suma' : 'Resta'} con denominador $${m}$: $${fr(A)} ${op} ${fr(B)} = \\dfrac{${An}}{${m}} ${op} \\dfrac{${Bn}}{${m}} = \\dfrac{${N}}{${m}}$.`, por: ['¿Por qué hace falta el mismo denominador?', `Solo se juntan pedazos del mismo tamaño. $${m}$ es el número más pequeño que está en la tabla del $${b}$ y en la del $${d}$.`] },
          simpPaso(N, m, ans)];
        if (ans.d !== 1 && Math.abs(ans.n) > ans.d) {
          const n0 = Math.abs(ans.n), w = Math.trunc(n0 / ans.d), r = n0 - w * ans.d, ng = ans.n < 0;
          pasos.push({ t: `Pasa a número mixto, como las opciones: $${fr(ans)} = ${ng ? '-(' : ''}${w} + \\dfrac{${r}}{${ans.d}}${ng ? ')' : ''}$, que se escribe $${M.mixed(ans)}$.`, por: ['¿Cómo se pasa a número mixto?', `Divide $${n0}$ para $${ans.d}$: cabe $${w}$ veces y sobran $${r}$. Los enteros son $${w}$, y los pedazos que sobran, $\\dfrac{${r}}{${ans.d}}$.`] });
        }
        return X(NX(ans, [{ v: linea0 ? 1 : add(s > 0 ? w1 + w2 : w1 - w2, F(s > 0 ? a + c : a - c, b + d)), mis: 'frac-suma', e: linea0 ? null : 'enLinea' }, { v: add(ans, F(1, b * d)), mis: 'calculo' }, { v: s > 0 ? add(w1 + w2, F(a * c, b * d)) : neg(ans), mis: 'calculo', e: s > 0 ? 'multiplicaste' : 'alReves' }], { forma: 'simplificada', mixed: true }), {
          q: `Calcula: $${w1}\\tfrac{${a}}{${b}} ${s > 0 ? '+' : '-'} ${w2}\\tfrac{${c}}{${d}}$.`,
          sol: {
            v: 2, piden: 'El resultado de la operación, como número mixto si pasa de un entero.', metodo: { f: 'numero-mixto', t: 'Pasa cada número mixto a fracción, opera con denominador común y vuelve a número mixto.' },
            pasos,
            comp: `Vuelve atrás: $${fr(ans)} ${s > 0 ? '-' : '+'} ${fr(B)} = ${fr(A)}$, el primer número.`,
            si: {
              enLinea: { t: `Juntaste enteros con enteros y ${s > 0 ? 'sumaste' : 'restaste'} las fracciones en línea, arriba con arriba y abajo con abajo. Las fracciones necesitan el mismo denominador.`, paso: 3 },
              multiplicaste: { t: 'Multiplicaste las fracciones en vez de sumarlas. Para sumar se pasan al mismo denominador.', paso: 3 },
              alReves: { t: 'Restaste al revés: el segundo menos el primero. En la resta importa el orden.', paso: 3 }
            }, siSinError: 3
          },
          key: `r1${w1},${a},${b},${s},${w2},${c},${d}`, sy: { e: `${w1}+Rational(${a},${b})${s > 0 ? '+' : '-'}(${w2}+Rational(${c},${d}))` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Fracción compuesta', micro: 'frac', gen: R => {
        const a = R.int(1, 5), b = R.pick([2, 3, 4, 5]), c = R.int(1, 5), d = R.pick([3, 4, 6]), e = R.int(1, 6), f = R.pick([2, 3, 4, 5, 6]), g = R.int(1, 3), h = R.pick([3, 4, 6, 8]);
        const top = add(F(a, b), F(c, d)), bot = sub(F(e, f), F(g, h));
        if (!bot.n || eq(top, bot)) return null;
        const ans = div(top, bot);
        const parte = (x, y, z, w, sg, res) => { const m = lcm(y, w), X1 = x * m / y, X2 = z * m / w, S = sg > 0 ? X1 + X2 : X1 - X2, f0 = tx`\dfrac{${S}}{${m}}`; return `$\\dfrac{${x}}{${y}} ${sg > 0 ? '+' : '-'} \\dfrac{${z}}{${w}} = \\dfrac{${X1}}{${m}} ${sg > 0 ? '+' : '-'} \\dfrac{${X2}}{${m}} = ${f0}${fr(res) === f0 ? '' : ' = ' + fr(res)}$`; };
        return X(NX(ans, [{ v: div(bot, top), mis: 'compleja', e: 'invertida' }, { v: mul(top, bot), mis: 'div-frac', e: 'multiplicaste' }, { v: div(F(a + c, b + d), F(e - g || 1, f + h)), mis: 'frac-suma', e: e - g ? 'enLinea' : null }], { forma: 'simplificada' }), {
          q: `Simplifica: $$\\dfrac{\\dfrac{${a}}{${b}} + \\dfrac{${c}}{${d}}}{\\dfrac{${e}}{${f}} - \\dfrac{${g}}{${h}}}$$`,
          sol: {
            v: 2, piden: 'Una sola fracción simplificada que valga lo mismo que toda la expresión.', metodo: { f: 'fraccion-compuesta', t: 'Resuelve por separado lo de arriba y lo de abajo de la raya larga, y después divide.' },
            pasos: [
              { t: `Resuelve lo de arriba: ${parte(a, b, c, d, 1, top)}.`, por: ['¿Por qué se empieza por separado?', 'La raya más larga divide todo lo de arriba entre todo lo de abajo. Cada parte se resuelve primero, como si tuviera paréntesis.'] },
              { t: `Resuelve lo de abajo: ${parte(e, f, g, h, -1, bot)}.`, por: ['¿Cómo se restan dos fracciones?', 'Se pasan al mismo denominador y se restan solo los numeradores. Ver [[sumar-fracciones]].'] },
              { t: `Divide: multiplica lo de arriba por lo de abajo al revés, $${fr(top)}\\cdot ${M.par(fr(div(1, bot)))} = ${fr(ans)}$.`, por: ['¿Por qué se le da la vuelta a lo de abajo?', 'Dividir para una fracción es multiplicar por esa fracción al revés. Ver [[multiplicar-fracciones]].'] }
            ],
            comp: `Vuelve atrás: $${M.par(fr(ans))}\\cdot ${M.par(fr(bot))} = ${fr(top)}$, que es lo de arriba.`,
            si: {
              invertida: { t: 'Dividiste lo de abajo para lo de arriba. La raya larga pone arriba lo que se divide.', paso: 3 },
              multiplicaste: { t: 'Multiplicaste lo de arriba por lo de abajo. La raya larga es una división: hay que dar la vuelta a lo de abajo.', paso: 3 },
              enLinea: { t: 'Sumaste y restaste las fracciones en línea, arriba con arriba y abajo con abajo. Primero va el mismo denominador.', paso: 1 }
            }, siSinError: 3
          },
          key: `r2${[a, b, c, d, e, f, g, h].join(',')}`, sy: { e: `(Rational(${a},${b})+Rational(${c},${d}))/(Rational(${e},${f})-Rational(${g},${h}))` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Decimal periódico a fracción', micro: 'frac', gen: R => {
        const k = R.int(0, 2);
        let tex, ans, wrong, pasos, si;
        const simp = (Nn, D) => { const g = gcd(Nn, D); return [`$x = \\dfrac{${Nn}}{${D}}${g > 1 ? ` = ${fr(F(Nn, D))}` : ''}$`, g > 1 ? `Se simplifica: $${Nn}$ y $${D}$ se dividen para $${g}$.` : `No se simplifica: ningún número mayor que $1$ divide a $${Nn}$ y a $${D}$.`]; };
        const anula = ['¿Por qué la resta da un número exacto?', 'Los dos números tienen la misma cola infinita después de la coma. Al restar, esa cola se anula.'];
        if (k === 0 || k === 1) {
          const p = k === 0 ? R.int(1, 8) : R.int(10, 98); if (k === 1 && p % 11 === 0) return null;
          const P10 = k === 0 ? 10 : 100, N9 = P10 - 1, cif = k === 0 ? 'una cifra' : 'dos cifras';
          tex = tx`0{,}\overline{${p}}`; ans = F(p, N9); wrong = F(p, P10); const [t4, p4] = simp(p, N9);
          pasos = [
            { t: `Llama $x$ al número: $x = ${tex}$. La raya dice que el $${p}$ se repite sin fin.`, por: [`¿Por qué no es $\\dfrac{${p}}{${P10}}$?`, `$\\dfrac{${p}}{${P10}}$ es $0{,}${k === 0 ? p : String(p).padStart(2, '0')}$ y se acaba ahí. Aquí el $${p}$ sigue para siempre.`] },
            { t: `Multiplica por $${P10}$: $${P10}x = ${p}{,}\\overline{${p}}$.`, por: [`¿Por qué por $${P10}$?`, `El período tiene ${cif}. Multiplicar por $${P10}$ corre la coma ${k === 0 ? 'un lugar' : 'dos lugares'}, y la parte que se repite queda igual.`] },
            { t: `Resta las dos igualdades: $${P10}x - x = ${N9}x$, y a la derecha queda $${p}$. Entonces $${N9}x = ${p}$.`, por: anula },
            { t: `Divide para $${N9}$: ${t4}.`, por: ['¿Se puede simplificar?', p4] }
          ];
          si = { comoFinito: { t: `Lo escribiste como si se acabara: $\\dfrac{${p}}{${P10}}$. Como se repite sin fin, va sobre $${N9}$.`, paso: 1 } };
        } else {
          const a = R.int(1, 9), p = R.int(1, 9); if (a === p) return null; tex = tx`0{,}${a}\overline{${p}}`; ans = F(10 * a + p - a, 90); wrong = F(10 * a + p, 100);
          const [t4, p4] = simp(10 * a + p - a, 90);
          pasos = [
            { t: `Llama $x$ al número: $x = ${tex}$. Solo el $${p}$ se repite; el $${a}$ aparece una vez.`, por: ['¿Qué marca la raya?', `Las cifras que se repiten sin fin. El $${a}$ queda fuera de la raya.`] },
            { t: `Multiplica por $100$ y por $10$: $100x = ${a}${p}{,}\\overline{${p}}$ y $10x = ${a}{,}\\overline{${p}}$.`, por: ['¿Por qué esos dos números?', 'Los dos dejan después de la coma solo la parte que se repite. Así tienen la misma cola infinita.'] },
            { t: `Resta: $100x - 10x = 90x$, y a la derecha $${a}${p} - ${a} = ${10 * a + p - a}$. Entonces $90x = ${10 * a + p - a}$.`, por: anula },
            { t: `Divide para $90$: ${t4}.`, por: ['¿Se puede simplificar?', p4] }
          ];
          si = { comoFinito: { t: `Lo leíste como $0{,}${a}${p}$, que se acaba. El $${p}$ se repite sin fin, así que no va sobre $100$.`, paso: 1 } };
        }
        return X(NX(ans, [{ v: wrong, mis: 'periodico', e: 'comoFinito' }, { v: add(ans, F(1, 9)), mis: 'calculo' }, { v: F(ans.n, ans.d * 10), mis: 'periodico' }], { forma: 'simplificada' }), {
          q: `Escribe $${tex}$ como fracción simplificada.`,
          sol: {
            v: 2, piden: `Una fracción simplificada que valga lo mismo que $${tex}$.`, metodo: { f: 'periodico-a-fraccion', t: 'Multiplica para que la parte que se repite quede igual en dos números, y resta: la cola infinita se anula.' },
            pasos, comp: `Divide para volver: $${ans.n} \\div ${ans.d}$ da $${tex}$.`, si, siSinError: 2
          },
          key: `r3${tex}`, sy: { e: `nsimplify(${(val(ans)).toFixed(12)}, tolerance=1e-10, rational=True)` }
        });
      } },
      { d: 3, kind: 'pasos', tipo: 'Problema con fracciones', micro: 'frac', gen: R => {
        const tot = R.pick([120, 180, 240, 360, 480, 600]), a = R.pick([[1, 3], [1, 4], [2, 5], [1, 6], [3, 8]]), b = R.pick([[1, 2], [1, 3], [2, 3], [3, 4], [1, 5]]);
        const g1 = tot * a[0] / a[1], rest = tot - g1, g2 = rest * b[0] / b[1], left = rest - g2;
        if (!Number.isInteger(g1) || !Number.isInteger(g2)) return null;
        const parteDe = (f, q) => `$${q} \\div ${f[1]} = ${q / f[1]}$${f[0] > 1 ? ` y $${q / f[1]}\\cdot ${f[0]} = ${q * f[0] / f[1]}$` : ''}`;
        return X(NX(left, [{ v: tot - g1 - tot * b[0] / b[1], mis: 'lectura', e: 'delTotal' }, { v: g2, mis: 'lectura', e: 'transporte' }, { v: rest, mis: 'lectura', e: 'soloLibros' }], { pos: true, u: 'USD' }), {
          q: `Un estudiante tenía ${tot} dólares. Gastó $\\dfrac{${a[0]}}{${a[1]}}$ en libros y $\\dfrac{${b[0]}}{${b[1]}}$ de lo que le quedó en transporte. ¿Cuánto dinero le sobra?`,
          sol: {
            v: 2, piden: 'Cuántos dólares le quedan después de los dos gastos.', metodo: { f: 'multiplicar-fracciones', t: 'Saca cada fracción de la cantidad que corresponde: la segunda, de lo que quedó.' },
            pasos: [
              { t: `Libros: $\\dfrac{${a[0]}}{${a[1]}}$ de $${tot}$. ${parteDe(a, tot)}.`, por: ['¿Cómo se saca una fracción de una cantidad?', 'Divide para el denominador y tienes una parte. Multiplica por el numerador para tomar las partes que piden.'] },
              { t: `Le quedan: $${tot} - ${g1} = ${rest}$.`, por: ['¿Por qué calcular lo que queda?', 'La segunda fracción se saca «de lo que le quedó», no del total.'] },
              { t: `Transporte: $\\dfrac{${b[0]}}{${b[1]}}$ de $${rest}$. ${parteDe(b, rest)}.`, por: [`¿Por qué de $${rest}$ y no de $${tot}$?`, `El enunciado dice «de lo que le quedó», y le quedaron $${rest}$.`] },
              { t: `Le sobran: $${rest} - ${g2} = ${left}$ dólares.`, por: ['¿Por qué se resta otra vez?', 'Piden lo que sobra después de pagar los dos gastos.'] }
            ],
            comp: `Suma todo: $${g1} + ${g2} + ${left} = ${tot}$, el dinero del inicio.`,
            si: {
              delTotal: { t: `Sacaste el transporte del total, $${tot}$. El enunciado dice «de lo que le quedó»: se saca de $${rest}$.`, paso: 3 },
              transporte: { t: 'Diste lo que gastó en transporte. Piden lo que le sobra al final.', paso: 4 },
              soloLibros: { t: 'Diste lo que le quedó después de los libros. Falta restar el transporte.', paso: 4 }
            }
          },
          key: `r4${tot},${a},${b}`, sy: { e: `${tot}*(1-Rational(${a[0]},${a[1]}))*(1-Rational(${b[0]},${b[1]}))` }
        });
      } },
      { d: 2, kind: 'concepto', tipo: '¿En qué paso está el error?', gen: R => {
        const a = R.int(1, 4), b = R.pick([3, 5, 7]), c = R.int(1, 4), d = R.pick([2, 4, 6]), bad = R.pick([0, 1, null]);
        const okSum = add(F(a, b), F(c, d)), m = b * d;
        const s1 = bad === 0 ? tx`\dfrac{${a}}{${b}} + \dfrac{${c}}{${d}} = \dfrac{${a + c}}{${b + d}}` : tx`\dfrac{${a}}{${b}} + \dfrac{${c}}{${d}} = \dfrac{${a * d}}{${m}} + \dfrac{${c * b}}{${m}}`;
        const s2 = bad === 0 ? tx`= ${fr(F(a + c, b + d))}` : bad === 1 ? tx`= \dfrac{${a * d + c * b}}{${2 * m}}` : tx`= \dfrac{${a * d + c * b}}{${m}}`;
        const s3 = bad === 0 ? tx`\text{Resultado: } ${fr(F(a + c, b + d))}` : bad === 1 ? tx`\text{Resultado: } ${fr(F(a * d + c * b, 2 * m))}` : tx`= ${fr(okSum)}`;
        const bien1 = { t: `El paso 1 está bien: $\\dfrac{${a}}{${b}} = \\dfrac{${a * d}}{${m}}$ y $\\dfrac{${c}}{${d}} = \\dfrac{${c * b}}{${m}}$.`, por: ['¿Por qué se puede cambiar el denominador?', 'Multiplicar arriba y abajo por el mismo número es multiplicar por $1$: el valor no cambia.'] };
        return X(STEPERR(R, { intro: `Un estudiante sumó $\\dfrac{${a}}{${b}} + \\dfrac{${c}}{${d}}$:`, steps: [s1, s2, s3], bad, mis: bad === 0 ? 'frac-suma' : 'calculo', why: bad === 0 ? `No se suman numeradores y denominadores. Lo correcto es $${fr(okSum)}$.` : bad === 1 ? `Al sumar fracciones con el mismo denominador, el denominador se mantiene: $\\dfrac{${a * d + c * b}}{${m}}$.` : `Todo está bien: $${fr(okSum)}$.` }), { key: `se13${a},${b},${c},${d},${bad}`,
          sol: { v: 2, tipo: 'concepto', piden: 'El primer paso del estudiante que no es válido, si hay alguno.', metodo: { f: 'sumar-fracciones', t: 'Para sumar fracciones, primero el mismo denominador; después se suman solo los numeradores.' },
            pasos: bad === 0 ? [
              { t: 'En el paso 1 sumó numeradores con numeradores y denominadores con denominadores.', por: ['¿Por qué eso está mal?', 'Solo se suman pedazos del mismo tamaño. Primero hay que pasar las dos fracciones al mismo denominador.'] },
              { t: `Lo correcto: $\\dfrac{${a * d}}{${m}} + \\dfrac{${c * b}}{${m}} = ${fr(okSum)}$.`, por: ['¿De dónde salen esos numeradores?', `Se multiplica arriba y abajo de la primera por $${d}$, y de la segunda por $${b}$. Eso no cambia su valor.`] }
            ] : bad === 1 ? [
              bien1,
              { t: `En el paso 2 sumó también los denominadores: $${m} + ${m} = ${2 * m}$.`, por: ['¿Por qué el denominador no se suma?', `El denominador dice el tamaño de cada pedazo. Al juntar pedazos iguales, solo cuentas cuántos hay: $\\dfrac{${a * d + c * b}}{${m}}$.`] }
            ] : [
              bien1,
              { t: `El paso 2 también: suma los numeradores, $${a * d} + ${c * b} = ${a * d + c * b}$, y deja el denominador.`, por: ['¿Por qué el denominador se queda igual?', 'El denominador dice el tamaño de cada pedazo. Al juntar pedazos iguales, el tamaño no cambia.'] },
              { t: `El paso 3 simplifica bien: $\\dfrac{${a * d + c * b}}{${m}} = ${fr(okSum)}$. No hay error.`, por: ['¿Cómo se comprueba?', 'Divide arriba y abajo para el mismo número: el valor no cambia.'] }
            ], siSinError: bad === 1 ? 2 : 1 } });
      } },
      { d: 1, kind: 'concepto', tipo: 'Racionales en la recta', gen: R => {
        const a = F(R.int(1, 7), R.pick([3, 4, 5, 6, 8])), b = add(a, F(1, R.pick([2, 3, 4])));
        const mid = div(add(a, b), 2), w = [neg(mid), add(b, F(1, 2)), sub(a, F(1, 4)), mul(b, 2)], ab = add(a, b);
        return X(CON(R, $(fr(mid)), w.map(v => $(fr(v)))), { q: `¿Qué número está entre $${fr(a)}$ y $${fr(b)}$?`, kind: 'concepto',
          sol: { v: 2, tipo: 'concepto', piden: `Un número mayor que $${fr(a)}$ y menor que $${fr(b)}$.`, metodo: { f: 'sumar-fracciones', t: 'El promedio de dos números está justo a la mitad entre ellos.' },
            pasos: [
              { t: 'Busca el punto medio: suma los dos números y divide para $2$.', por: ['¿Por qué el promedio queda en medio?', 'El promedio está a la misma distancia de los dos números, a mitad de camino.'] },
              { t: `Calcula: $${fr(a)} + ${fr(b)} = ${fr(ab)}$ y $${fr(ab)} \\div 2 = ${fr(mid)}$.`, por: ['¿Cómo se divide una fracción para $2$?', 'Multiplica el denominador por $2$, y simplifica si se puede. Es partir cada pedazo en dos.'] },
              { t: `Las otras opciones quedan fuera: son menores que $${fr(a)}$ o mayores que $${fr(b)}$.`, por: ['¿Cómo se revisa rápido?', `Un negativo es menor que cualquier positivo. Restarle algo a $${fr(a)}$ da menos; sumarle a $${fr(b)}$ o duplicarlo da más.`] }
            ], siSinError: 3 },
          key: `r6${fr(a)},${fr(b)}` });
      } }
    ]
  };

  // ---------- 1.4 Números reales ----------
  C.mt14 = {
    objetivo: ['Aplicar las leyes de los exponentes, incluidos negativos y fraccionarios', 'Simplificar, sumar y racionalizar radicales', 'Operar en notación científica sin calculadora'],
    teoria: BOARD({
      idea: '<p>Los reales son los racionales más los irracionales ($\\sqrt2$, $\\pi$). Con exponentes y radicales se escriben números muy grandes, muy pequeños o con raíces de forma exacta.</p>',
      regla: '$a^m a^n = a^{m+n}$, $\\dfrac{a^m}{a^n} = a^{m-n}$, $(a^m)^n = a^{mn}$, $a^0 = 1$, $a^{-n} = \\dfrac{1}{a^n}$, $a^{m/n} = \\sqrt[n]{a^m}$. Radicales: $\\sqrt{ab} = \\sqrt a\\,\\sqrt b$; racionalizar: $\\dfrac{1}{\\sqrt a} = \\dfrac{\\sqrt a}{a}$ y $\\dfrac{1}{\\sqrt a - \\sqrt b} = \\dfrac{\\sqrt a + \\sqrt b}{a - b}$. Notación científica: $a \\times 10^n$ con $1 \\le a < 10$.',
      si: '<p>Para simplificar expresiones antes de operar, para dar resultados exactos (sin decimales aproximados) y en física y química (notación científica).</p>',
      no: '<p>La raíz no se reparte en sumas: $\\sqrt{a + b} \\ne \\sqrt a + \\sqrt b$. Solo se suman radicales semejantes: $2\\sqrt3 + 5\\sqrt3 = 7\\sqrt3$, pero $\\sqrt2 + \\sqrt3$ no se junta.</p>',
      porque: '<p>$a^m a^n$ son $m$ factores más $n$ factores: $m + n$ factores. Racionalizar multiplica por 1 escrito como $\\dfrac{\\sqrt a}{\\sqrt a}$, y el conjugado usa $(x - y)(x + y) = x^2 - y^2$ para que desaparezcan las raíces abajo.</p>'
    }),
    ej: [[0, 3], [1, 5], [2, 8]],
    errores: ['$2^3 \\cdot 2^4 = 2^{12}$ ✗ (es $2^7$).', '$5^0 = 0$ ✗ (es 1).', '$2^{-3} = -8$ ✗ (es $\\dfrac18$).', '$\\sqrt{9 + 16} = 3 + 4$ ✗ (es 5).'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Leyes de los exponentes', micro: 'exp', gen: R => {
        const b = R.pick([2, 3, 5]), m = R.int(2, 6), n = R.int(-3, 4), p = R.int(1, 6), e = m + n - p;
        if (Math.abs(e) > 4 || Math.pow(b, Math.abs(e)) > 300) return null;
        const ans = pow(F(b), e);
        const p3 = e > 0
          ? { t: `Calcula la potencia: $${b}^{${e}} = ${fr(ans)}$.`, por: ['¿Cómo se calcula la potencia?', `Multiplica $${b}$ por sí mismo $${e}$ ${e === 1 ? 'vez' : 'veces'}.`] }
          : e === 0
            ? { t: `Un número distinto de $0$ elevado a $0$ vale $1$: $${b}^{0} = 1$.`, por: ['¿Por qué da $1$?', `$\\dfrac{${b}^{2}}{${b}^{2}} = 1$, y restando exponentes es $${b}^{0}$.`] }
            : { t: `El exponente negativo pide el recíproco: $${b}^{${e}} = \\dfrac{1}{${b}^{${-e}}} = ${fr(ans)}$.`, por: ['¿Por qué un exponente negativo da una fracción?', `Bajar el exponente en $1$ es dividir para $${b}$: $${b}^{1} = ${b}$, $${b}^{0} = 1$, $${b}^{-1} = \\dfrac{1}{${b}}$. No vuelve negativo al número.`] };
        return X(NX(ans, [{ v: e < 0 ? -Math.pow(b, -e) : Math.pow(b, e) + 1, mis: e < 0 ? 'exp-neg' : 'calculo', e: e < 0 ? 'negativo' : null }, { v: pow(F(b), m * n - p), mis: 'exp-suma', e: 'multiplicaste' }, { v: pow(F(b), m + n + p), mis: 'calculo', e: 'sumasteTodo' }]), {
          q: `Calcula $\\dfrac{${b}^{${m}}\\cdot ${b}^{${n}}}{${b}^{${p}}}$.`,
          sol: {
            v: 2, piden: 'El número exacto que da la expresión.', metodo: { f: 'leyes-exponentes', t: 'Con la misma base, al multiplicar se suman los exponentes y al dividir se restan.' },
            pasos: [
              { t: `Arriba se multiplica la misma base: suma los exponentes, $${b}^{${m}}\\cdot ${b}^{${n}} = ${b}^{${m} ${pm(n)}} = ${b}^{${m + n}}$.`, por: ['¿Por qué se suman?', `Cuenta los factores: $${b}^{3}\\cdot ${b}^{2}$ son $3 + 2 = 5$ factores de $${b}$, o sea $${b}^{5}$.`] },
              { t: `Al dividir, resta el exponente de abajo: $\\dfrac{${b}^{${m + n}}}{${b}^{${p}}} = ${b}^{${m + n} - ${p}} = ${b}^{${e}}$.`, por: ['¿Por qué se restan?', `Cada factor de abajo se cancela con uno de arriba. Por ejemplo, $\\dfrac{${b}^{5}}{${b}^{2}} = ${b}^{3}$.`] },
              p3
            ],
            comp: `Calcula cada potencia por separado: $\\dfrac{${fr(pow(F(b), m))}\\cdot ${fr(pow(F(b), n))}}{${fr(pow(F(b), p))}} = ${fr(ans)}$.`,
            si: {
              negativo: { t: 'Tomaste el exponente negativo como un número negativo. Un exponente negativo pide el recíproco: $1$ dividido para la potencia.', paso: 3 },
              multiplicaste: { t: `Multiplicaste los exponentes de arriba. Al multiplicar potencias de la misma base, los exponentes se suman: $${m} ${pm(n)}$.`, paso: 1 },
              sumasteTodo: { t: 'Sumaste también el exponente de abajo. Al dividir, el exponente de abajo se resta.', paso: 2 }
            }, siSinError: 3
          },
          key: `x1${b},${m},${n},${p}`, sy: { e: `Rational(${b})**${m}*Rational(${b})**(${n})/Rational(${b})**${p}` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Suma de radicales', micro: 'rad', gen: R => {
        const r = R.pick([2, 3, 5, 6, 7]), a = R.int(1, 5), b = R.int(1, 5), s = R.sign();
        const A = a * a * r, B = b * b * r, c = s > 0 ? a + b : a - b;
        if (!c || A === B) return null;
        const op = s > 0 ? '+' : '-';
        const saca = (k, N) => k === 1
          ? { t: `$\\sqrt{${N}}$ ya no tiene cuadrados perfectos dentro: se queda así.`, por: ['¿Cómo sé que no se simplifica?', `Ningún cuadrado perfecto mayor que $1$, como $4$, $9$ o $16$, divide a $${N}$.`] }
          : { t: `Saca el cuadrado perfecto: $${N} = ${k * k}\\cdot ${r}$, así que $\\sqrt{${N}} = ${rad(k, r)}$.`, por: ['¿Por qué se puede sacar?', `La raíz se reparte en una multiplicación: $\\sqrt{${k * k}\\cdot ${r}} = \\sqrt{${k * k}}\\cdot\\sqrt{${r}}$. Y $\\sqrt{${k * k}} = ${k}$, porque $${k}\\cdot ${k} = ${k * k}$.`] };
        return X(NX({ c: F(c), r }, [{ v: { c: F(1), r: s > 0 ? A + B : Math.abs(A - B) }, mis: 'raiz-suma', e: 'juntaste' }, { v: { c: F(s > 0 ? a - b || 1 : a + b), r }, mis: 'signo', e: s > 0 ? null : 'sumaste' }, { v: { c: F(c), r: r * 2 }, mis: 'calculo' }], { forma: 'racionalizada' }), {
          q: `Simplifica: $\\sqrt{${A}} ${s > 0 ? '+' : '-'} \\sqrt{${B}}$.`,
          sol: {
            v: 2, piden: 'La expresión más corta posible, con raíces simplificadas.', metodo: { f: 'radicales', t: `Simplifica cada raíz hasta que las dos tengan $\\sqrt{${r}}$. Después se juntan como términos semejantes.` },
            pasos: [
              saca(a, A), saca(b, B),
              { t: `${s > 0 ? 'Suma' : 'Resta'} los números de adelante: $${rad(a, r)} ${op} ${rad(b, r)} = ${rad(c, r)}$.`, por: ['¿Por qué se pueden juntar?', `Las dos cuentan lo mismo, $\\sqrt{${r}}$: $${a}$ veces $\\sqrt{${r}}$ ${s > 0 ? 'más' : 'menos'} $${b}$ veces $\\sqrt{${r}}$ son $${c}$ veces $\\sqrt{${r}}$.`] }
            ],
            comp: `Vuelve atrás: $${rad(c, r)} ${s > 0 ? '-' : '+'} ${rad(b, r)} = ${rad(a, r)}$, que es $\\sqrt{${A}}$.`,
            si: {
              juntaste: { t: `Juntaste todo en una sola raíz. La raíz no se reparte en sumas ni restas: $\\sqrt{${A}} ${op} \\sqrt{${B}}$ no es $\\sqrt{${s > 0 ? A + B : Math.abs(A - B)}}$.`, paso: 3 },
              sumaste: { t: 'Sumaste los números de adelante, pero la operación es una resta.', paso: 3 }
            }, siSinError: 3
          },
          key: `x2${A},${s},${B}`, sy: { e: `sqrt(${A})${s > 0 ? '+' : '-'}sqrt(${B})` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Racionalizar', micro: 'rad', gen: R => {
        const k = R.int(0, 1);
        const met = { f: 'racionalizar', t: 'Multiplica arriba y abajo por lo que hace desaparecer la raíz de abajo. Multiplicar por algo sobre sí mismo no cambia el valor.' };
        if (k === 0) { const r = R.pick([2, 3, 5, 6, 7, 10]), a = R.int(1, 12); const ans = { c: F(a, r), r }, g = gcd(a, r); return X(NX(ans, [{ v: { c: F(a), r }, mis: 'calculo', e: 'sinDividir' }, { v: F(a, r), mis: 'calculo', e: 'sinRaiz' }, { v: { c: F(1, a * r), r }, mis: 'calculo' }], { forma: 'racionalizada' }), { q: `Racionaliza: $\\dfrac{${a}}{\\sqrt{${r}}}$.`,
          sol: { v: 2, piden: 'Una expresión que valga lo mismo, sin raíz en el denominador.', metodo: met,
            pasos: [
              { t: `Multiplica arriba y abajo por $\\sqrt{${r}}$: $\\dfrac{${a}}{\\sqrt{${r}}}\\cdot\\dfrac{\\sqrt{${r}}}{\\sqrt{${r}}}$.`, por: ['¿Por qué se puede multiplicar así?', `$\\dfrac{\\sqrt{${r}}}{\\sqrt{${r}}}$ es un número dividido para sí mismo: vale $1$. Multiplicar por $1$ no cambia el valor.`] },
              { t: `Abajo, $\\sqrt{${r}}\\cdot\\sqrt{${r}} = ${r}$. Queda $\\dfrac{${a === 1 ? '' : a}\\sqrt{${r}}}{${r}}$.`, por: [`¿Por qué $\\sqrt{${r}}\\cdot\\sqrt{${r}}$ da $${r}$?`, `La raíz de $${r}$ es justo el número que, multiplicado por sí mismo, da $${r}$.`] },
              g > 1
                ? { t: `Simplifica la parte sin raíz: $\\dfrac{${a}}{${r}} = ${fr(F(a, r))}$. Queda $${rad(F(a, r), r)}$.`, por: ['¿Qué se puede simplificar?', 'Solo los números de afuera de la raíz entre sí. Lo de adentro de la raíz no se toca.'] }
                : { t: `$\\dfrac{${a}}{${r}}$ no se simplifica: queda $${rad(F(a, r), r)}$.`, por: ['¿Cómo sé que no se simplifica?', `Ningún número mayor que $1$ divide a la vez a $${a}$ y a $${r}$.`] }
            ],
            comp: `Comprueba: $${rad(F(a, r), r)}$ por $\\sqrt{${r}}$ da $\\dfrac{${a}\\cdot ${r}}{${r}} = ${a}$, el número de arriba.`,
            si: {
              sinDividir: { t: `Multiplicaste arriba por $\\sqrt{${r}}$, pero olvidaste lo de abajo. Abajo queda $\\sqrt{${r}}\\cdot\\sqrt{${r}} = ${r}$, que sigue dividiendo.`, paso: 2 },
              sinRaiz: { t: `Quitaste la raíz de arriba. Arriba también se multiplicó por $\\sqrt{${r}}$, y ahí se queda.`, paso: 2 }
            }, siSinError: 3 },
          key: `x3a${a},${r}`, sy: { e: `${a}/sqrt(${r})` } }); }
        const p = R.pick([3, 5, 6, 7, 11]), q = R.pick([2, 3, 5]), a = R.int(1, 6);
        if (p <= q || (p - q) === 0) return null;
        const den = p - q, A = F(a, den);
        const okT = a % den === 0 ? `${a / den === 1 ? '' : a / den}(\\sqrt{${p}} + \\sqrt{${q}})` : `\\dfrac{${A.n === 1 ? '' : A.n}(\\sqrt{${p}} + \\sqrt{${q}})}{${A.d}}`;
        const wr = [{ t: $(okT.replace('+ \\sqrt', '- \\sqrt')), mis: 'signo', e: 'mismoSigno' }, { t: $(a % (p + q) === 0 ? `${a / (p + q)}(\\sqrt{${p}} + \\sqrt{${q}})` : `\\dfrac{${a}(\\sqrt{${p}} + \\sqrt{${q}})}{${p + q}}`), e: 'denSuma' }, { t: $(`\\dfrac{${a}}{\\sqrt{${p - q}}}`), e: 'raizResta' }, { t: $(`\\dfrac{${a}}{${p - q}}`), mis: 'raiz-suma', e: 'sinRaices' }];
        const arriba = `${a === 1 ? '' : a}(\\sqrt{${p}} + \\sqrt{${q}})`;
        return X(CON(R, $(okT), wr), { q: `Racionaliza: $\\dfrac{${a}}{\\sqrt{${p}} - \\sqrt{${q}}}$.`, kind: 'problema',
          sol: { v: 2, piden: 'Una expresión que valga lo mismo, sin raíces en el denominador.', metodo: met,
            pasos: [
              { t: `Multiplica arriba y abajo por $\\sqrt{${p}} + \\sqrt{${q}}$, el conjugado: los mismos números con el signo del medio cambiado.`, por: ['¿Por qué el signo cambiado?', 'Así abajo queda $(x - y)(x + y) = x^2 - y^2$, una diferencia de cuadrados. Al elevar al cuadrado, las raíces desaparecen.'] },
              { t: `Abajo: $(\\sqrt{${p}} - \\sqrt{${q}})(\\sqrt{${p}} + \\sqrt{${q}}) = ${p} - ${q} = ${den}$.`, por: ['¿Por qué se van las raíces?', `Los dos productos cruzados se anulan. Quedan $\\sqrt{${p}}\\cdot\\sqrt{${p}}$, que es $${p}$, menos $\\sqrt{${q}}\\cdot\\sqrt{${q}}$, que es $${q}$.`] },
              { t: `Arriba queda $${arriba}$. ${a % den === 0 || A.d !== den ? `Simplifica el número de afuera: $\\dfrac{${a}}{${den}} = ${fr(A)}$.` : 'El número de afuera no se simplifica.'} Queda $${okT}$.`, por: ['¿Qué se puede simplificar?', 'Solo los números de afuera del paréntesis entre sí. Las raíces quedan iguales, porque no se pueden juntar.'] }
            ],
            comp: `Comprueba: $${okT}$ por $\\sqrt{${p}} - \\sqrt{${q}}$ da $\\dfrac{${a}}{${den}}\\cdot ${den} = ${a}$, el número de arriba.`,
            si: {
              mismoSigno: { t: 'Arriba dejaste el signo menos. Se multiplicó por el conjugado, que lleva $+$, así que arriba queda $+$.', paso: 1 },
              denSuma: { t: `Abajo pusiste $${p} + ${q}$. La diferencia de cuadrados da una resta: $${p} - ${q} = ${den}$.`, paso: 2 },
              raizResta: { t: `Juntaste $\\sqrt{${p}} - \\sqrt{${q}}$ en $\\sqrt{${p - q}}$. La raíz no se reparte en restas.`, paso: 1 },
              sinRaices: { t: 'Quitaste las raíces de arriba. Arriba se multiplicó por el conjugado, y esas raíces se quedan.', paso: 3 }
            }, siSinError: 3 },
          key: `x3b${a},${p},${q}`, sy: { e: `${a}/(sqrt(${p})-sqrt(${q}))`, a: `${a}*(sqrt(${p})+sqrt(${q}))/${den}` } });
      } },
      { d: 2, kind: 'problema', tipo: 'Notación científica', micro: 'exp', gen: R => {
        const a = R.pick([1.2, 1.5, 2, 2.5, 3, 4, 4.5, 6, 8]), b = R.pick([2, 3, 4, 5, 1.5, 2.5]), m = R.int(-6, 8), n = R.int(-5, 6), op = R.int(0, 1);
        let c = op ? a / b : a * b, e = op ? m - n : m + n;
        if (!Number.isFinite(c) || Math.abs(c * 100 - Math.round(c * 100)) > 1e-9) return null;
        const C0 = +c.toFixed(4), E0 = e;
        while (c >= 10) { c /= 10; e++; } while (c < 1) { c *= 10; e--; }
        c = +c.toFixed(4); if (String(c).replace('.', '').length > 4) return null;
        const T_ = (k, ex) => `${num(k)} \\times 10^{${ex}}`, ok = T_(c, e);
        const wr = [{ t: $(T_(c, op ? m + n : m * n)), mis: 'sci-exp', e: op ? 'sumaste' : 'multiplicaste' }, { t: $(T_(+(c * 10).toFixed(4), e - 2)), mis: 'calculo' }, { t: $(T_(c, e + 1)), mis: 'sci-exp' }, { t: $(T_(c, -e)), mis: 'exp-neg' }, { t: $(T_(c, e - 1)), mis: 'sci-exp' }, { t: $(T_(+(c * 2).toFixed(4) < 10 ? +(c * 2).toFixed(4) : +(c / 2).toFixed(4), e)), mis: 'calculo' }];
        const wf = wr.filter((w, i) => w.t !== $(ok) && wr.findIndex(z => z.t === w.t) === i); if (wf.length < 4) return null;
        const p1 = op
          ? { t: `Divide los números y las potencias por separado: $${num(a)} \\div ${num(b)} = ${num(C0)}$ y $\\dfrac{10^{${m}}}{10^{${n}}} = 10^{${m} - ${P_(n)}} = 10^{${E0}}$.`, por: ['¿Por qué se restan los exponentes?', 'Al dividir se quitan ceros: $\\dfrac{10^{5}}{10^{2}} = \\dfrac{100000}{100} = 1000 = 10^{3}$.'] }
          : { t: `Multiplica los números y las potencias por separado: $${num(a)}\\cdot ${num(b)} = ${num(C0)}$ y $10^{${m}}\\cdot 10^{${n}} = 10^{${m} + ${P_(n)}} = 10^{${E0}}$.`, por: ['¿Por qué se suman los exponentes?', 'Al multiplicar se juntan los ceros: $10^{2}\\cdot 10^{3} = 100\\cdot 1000 = 100000 = 10^{5}$.'] };
        const p2 = E0 === e
          ? { t: `$${num(C0)}$ ya está entre $1$ y $10$: el resultado es $${ok}$.`, por: ['¿Qué pide la notación científica?', 'Un número desde $1$ hasta menos de $10$, multiplicado por una potencia de $10$.'] }
          : { t: `Ajusta para que el número quede entre $1$ y $10$: $${num(C0)} \\times 10^{${E0}} = ${ok}$.`, por: [e > E0 ? '¿Por qué sube el exponente?' : '¿Por qué baja el exponente?', e > E0 ? 'Dividir el número para $10$ corre la coma a la izquierda. Para no cambiar el valor, la potencia se multiplica por $10$: el exponente sube $1$.' : 'Multiplicar el número por $10$ corre la coma a la derecha. Para no cambiar el valor, la potencia se divide para $10$: el exponente baja $1$.'] };
        return X(CON(R, $(ok), wf, true), { q: `Calcula y expresa en notación científica: $(${num(a)} \\times 10^{${m}}) ${op ? '\\div' : '\\cdot'} (${num(b)} \\times 10^{${n}})$.`, kind: 'problema',
          sol: { v: 2, piden: 'El resultado escrito como un número de $1$ a menos de $10$, por una potencia de $10$.', metodo: { f: 'notacion-cientifica', t: `${op ? 'Divide' : 'Multiplica'} los números por un lado y las potencias de $10$ por otro. Al final, ajusta el número.` },
            pasos: [p1, p2],
            comp: op ? `Vuelve atrás: $(${ok})\\cdot(${num(b)} \\times 10^{${n}}) = ${num(a)} \\times 10^{${m}}$.` : `Vuelve atrás: $\\dfrac{${ok}}{${num(b)} \\times 10^{${n}}} = ${num(a)} \\times 10^{${m}}$.`,
            si: {
              sumaste: { t: 'Sumaste los exponentes. Al dividir potencias de $10$, los exponentes se restan.', paso: 1 },
              multiplicaste: { t: 'Multiplicaste los exponentes. Al multiplicar potencias de $10$, los exponentes se suman.', paso: 1 }
            }, siSinError: 2 },
          key: `x4${a},${b},${m},${n},${op}`, sy: { e: `Rational('${a}')*Integer(10)**(${m})${op ? '/' : '*'}(Rational('${b}')*Integer(10)**(${n}))`, a: `Rational('${c}')*Integer(10)**(${e})` } });
      } },
      { d: 1, kind: 'concepto', tipo: 'Exponente cero y negativo', gen: CV([
        R => { const a = R.int(2, 9); return { q: `¿Cuánto vale $${a}^{0} + ${a}^{-1}$?`, ok: `$1 + \\dfrac{1}{${a}}$`, wr: [{ t: `$0 - ${a}$`, mis: 'exp-cero' }, { t: `$1 - ${a}$`, mis: 'exp-neg', e: 'negativo' }, { t: `$\\dfrac{1}{${a}}$`, mis: 'exp-cero', e: 'ceroCero' }, `$${a} - 1$`],
          s: { v: 2, tipo: 'concepto', piden: 'El valor de la suma, escrito como en las opciones.', metodo: { f: 'leyes-exponentes', t: 'Exponente $0$ da $1$. Exponente negativo da el recíproco: $1$ dividido para la potencia.' },
            pasos: [
              { t: `$${a}^{0} = 1$.`, por: ['¿Por qué un número a la $0$ da $1$?', `$\\dfrac{${a}^{2}}{${a}^{2}} = 1$, y restando exponentes eso es $${a}^{0}$.`] },
              { t: `$${a}^{-1} = \\dfrac{1}{${a}}$. La suma queda $1 + \\dfrac{1}{${a}}$.`, por: ['¿Por qué el exponente negativo da una fracción?', `Bajar el exponente en $1$ es dividir para $${a}$: de $${a}^{0} = 1$ pasas a $${a}^{-1} = \\dfrac{1}{${a}}$.`] }
            ],
            si: {
              negativo: { t: `Tomaste $${a}^{-1}$ como $-${a}$. El exponente negativo pide el recíproco, $\\dfrac{1}{${a}}$; no cambia el signo.`, paso: 2 },
              ceroCero: { t: `Tomaste $${a}^{0}$ como $0$. Un número distinto de $0$ elevado a $0$ vale $1$.`, paso: 1 }
            }, siSinError: 2 }, k: `c1${a}` }; },
        R => { const a = R.int(2, 5), n = R.int(2, 3), P = Math.pow(a, n); return { q: `¿Cuál es igual a $${a}^{-${n}}$?`, ok: `$\\dfrac{1}{${P}}$`, wr: [{ t: `$-${P}$`, mis: 'exp-neg', e: 'negativo' }, { t: `$-\\dfrac{1}{${P}}$`, mis: 'exp-neg', e: 'negativo' }, `$${P}$`, `$-${a * n}$`],
          s: { v: 2, tipo: 'concepto', piden: `Otra forma de escribir $${a}^{-${n}}$.`, metodo: { f: 'leyes-exponentes', t: 'Un exponente negativo pide el recíproco: $1$ dividido para la potencia con exponente positivo.' },
            pasos: [
              { t: `El exponente negativo da el recíproco: $${a}^{-${n}} = \\dfrac{1}{${a}^{${n}}}$.`, por: ['¿Qué es el recíproco?', 'Es $1$ dividido para el número. El exponente negativo no vuelve negativo al resultado.'] },
              { t: `Calcula abajo: $${a}^{${n}} = ${Array(n).fill(a).join('\\cdot ')} = ${P}$. Queda $\\dfrac{1}{${P}}$.`, por: ['¿Cómo se ve la regla con números?', `$${a}^{1} = ${a}$, $${a}^{0} = 1$ y $${a}^{-1} = \\dfrac{1}{${a}}$: cada vez que baja el exponente, se divide para $${a}$.`] }
            ],
            si: { negativo: { t: 'Pusiste el resultado negativo. El exponente negativo pide dar la vuelta al número, no cambiarle el signo.', paso: 1 } }, siSinError: 2 }, k: `c2${a},${n}` }; },
        R => { const a = R.pick([9, 16, 25, 36]), b = R.pick([16, 64, 144]), sa = Math.sqrt(a), sb = Math.sqrt(b); return { q: `¿Cuál afirmación es verdadera?`, ok: `$\\sqrt{${a}\\cdot ${b}} = \\sqrt{${a}}\\cdot\\sqrt{${b}}$`, wr: [{ t: `$\\sqrt{${a} + ${b}} = \\sqrt{${a}} + \\sqrt{${b}}$`, mis: 'raiz-suma', e: 'raizSuma' }, { t: `$(${sa} + ${sb})^2 = ${a} + ${b}$`, mis: 'binom2', e: 'binomio' }, `$\\sqrt{${a}} + \\sqrt{${b}} = \\sqrt{${a * b}}$`, { t: `$${sa}^{0} = 0$`, mis: 'exp-cero', e: 'ceroCero' }],
          s: { v: 2, tipo: 'concepto', piden: 'La única igualdad que es cierta.', metodo: { f: 'radicales', t: 'La raíz se reparte en una multiplicación, pero no en una suma. Pruébalo con los números.' },
            pasos: [
              { t: `Prueba la del producto: $\\sqrt{${a}\\cdot ${b}} = \\sqrt{${a * b}} = ${sa * sb}$, y $\\sqrt{${a}}\\cdot\\sqrt{${b}} = ${sa}\\cdot ${sb} = ${sa * sb}$. Se cumple.`, por: ['¿Por qué la raíz se reparte en un producto?', `Si $${sa}\\cdot ${sa} = ${a}$ y $${sb}\\cdot ${sb} = ${b}$, entonces $(${sa}\\cdot ${sb})\\cdot(${sa}\\cdot ${sb}) = ${a * b}$.`] },
              { t: `Con la suma no se cumple: $\\sqrt{${a}} + \\sqrt{${b}} = ${sa} + ${sb} = ${sa + sb}$, pero $${sa + sb}\\cdot ${sa + sb} = ${(sa + sb) * (sa + sb)}$, no $${a + b}$.`, por: ['¿Y el cuadrado de una suma?', `Tampoco se reparte: $(${sa} + ${sb})^2 = ${(sa + sb) * (sa + sb)}$, y $${a} + ${b} = ${a + b}$.`] },
              { t: `Y $${sa}^{0} = 1$, no $0$.`, por: [`¿Por qué $${sa}^{0}$ no es $0$?`, `Restando exponentes, $\\dfrac{${sa}^{2}}{${sa}^{2}}$ es $${sa}^{0}$, y un número dividido para sí mismo da $1$.`] }
            ],
            si: {
              raizSuma: { t: 'Repartiste la raíz en una suma. La raíz solo se reparte en multiplicaciones.', paso: 2 },
              binomio: { t: 'Repartiste el cuadrado en una suma. $(x + y)^2$ no es $x^2 + y^2$: falta el doble producto.', paso: 2 },
              ceroCero: { t: 'Un número distinto de $0$ elevado a $0$ vale $1$, no $0$.', paso: 3 }
            }, siSinError: 2 }, k: `c3${a},${b}` }; }
      ]) },
      { d: 3, kind: 'pasos', tipo: 'Exponentes fraccionarios', micro: 'exp', gen: R => {
        const B = R.pick([[8, 3], [27, 3], [16, 4], [32, 5], [4, 2], [9, 2], [25, 2], [64, 3], [81, 4]]), m = R.pick([1, 2, 3]), neg_ = R.int(0, 1);
        const root = Math.round(Math.pow(B[0], 1 / B[1])), e = F(neg_ ? -m : m, B[1]), ans = pow(F(root), neg_ ? -m : m);
        if (Math.pow(root, m) > 1000) return null;
        const kk = e.d, mm = Math.abs(e.n), rk = Math.round(Math.pow(B[0], 1 / kk)), ex = fr(e, { t: true }).replace('\\tfrac', '\\frac');
        const raiz = kk === 2 ? `\\sqrt{${B[0]}}` : `\\sqrt[${kk}]{${B[0]}}`;
        const pasos = kk === 1
          ? [{ t: `El exponente es un entero: $${B[0]}^{${e.n}}$.`, por: ['¿Por qué es entero?', `La fracción del exponente se simplifica: $${fr(e)}$ es un número entero.`] }]
          : [
            { t: `En el exponente $${ex}$, el $${kk}$ de abajo es una raíz y el $${mm}$ de arriba es una potencia.`, por: [`¿Por qué el $${kk}$ de abajo es una raíz?`, `$${B[0]}^{\\frac{1}{${kk}}}$ multiplicado $${kk}$ veces por sí mismo da $${B[0]}^{1}$. Eso es justo lo que hace la raíz${kk === 2 ? ' cuadrada' : ''}.`] },
            { t: `Saca la raíz primero: $${raiz} = ${rk}$, porque $${Array(kk).fill(rk).join('\\cdot ')} = ${B[0]}$.`, por: ['¿Por qué la raíz va primero?', 'Así trabajas con números pequeños. Elevar primero da lo mismo, pero con números grandes.'] }
          ];
        pasos.push({ t: `Eleva a la $${mm}$: $${rk}^{${mm}} = ${Math.pow(rk, mm)}$.`, por: ['¿Cómo se eleva?', `Multiplica $${rk}$ por sí mismo $${mm}$ ${mm === 1 ? 'vez' : 'veces'}.`] });
        if (neg_) pasos.push({ t: `El exponente es negativo: da la vuelta, $\\dfrac{1}{${Math.pow(rk, mm)}} = ${fr(ans)}$.`, por: ['¿Por qué se da la vuelta?', 'Un exponente negativo pide el recíproco: $1$ dividido para el número. No vuelve negativo al resultado.'] });
        return X(NX(ans, [{ v: neg_ ? -Math.pow(root, m) : Math.pow(B[0], m) / B[1], mis: neg_ ? 'exp-neg' : 'calculo', e: neg_ ? 'negativo' : kk === B[1] ? 'dividiste' : null }, { v: pow(F(root), neg_ ? m : -m), mis: 'exp-neg', e: neg_ ? 'olvidasteNeg' : null }, { v: F(B[0] * m, B[1]), mis: 'calculo', e: 'multiplicaste' }]), {
          q: `Calcula $${B[0]}^{${fr(e, { t: true }).replace('\\tfrac', '\\frac')}}$.`,
          sol: {
            v: 2, piden: 'El número exacto que da la potencia.', metodo: { f: 'leyes-exponentes', t: 'En un exponente fraccionario, el denominador es la raíz y el numerador es la potencia.' },
            pasos,
            comp: `Comprueba al revés: $${M.par(fr(ans))}^{${kk}} = ${fr(pow(F(B[0]), e.n))}$, que es $${B[0]}^{${e.n}}$.`,
            si: {
              negativo: { t: 'Tomaste el exponente negativo como un número negativo. Pide el recíproco: $1$ dividido para el número.', paso: pasos.length },
              olvidasteNeg: { t: 'Olvidaste el signo menos del exponente. Al final hay que dar la vuelta al número.', paso: pasos.length },
              dividiste: { t: `Elevaste $${B[0]}$ y dividiste para $${kk}$. El $${kk}$ de abajo es una raíz, no una división.`, paso: 1 },
              multiplicaste: { t: `Multiplicaste $${B[0]}$ por el exponente. El exponente dice cuántas veces se multiplica la base, y su denominador es una raíz.`, paso: 1 }
            }, siSinError: 2
          },
          key: `x6${B[0]},${m},${neg_}`, sy: { e: `Rational(${B[0]})**Rational(${neg_ ? -m : m},${B[1]})` }
        });
      } }
    ]
  };

  // ---------- 1.5 Razones, proporciones, porcentajes y variación ----------
  C.mt15 = {
    objetivo: ['Plantear y resolver proporciones', 'Calcular porcentajes, aumentos, descuentos y porcentajes sucesivos', 'Distinguir variación directa e inversa'],
    teoria: BOARD({
      idea: '<p>Una razón compara dos cantidades por cociente. Una proporción es una igualdad de razones. El porcentaje es una razón «por cada 100».</p>',
      regla: 'Proporción: $\\dfrac{a}{b} = \\dfrac{c}{d} \\iff a\\,d = b\\,c$. Porcentaje: $p\\,\\%$ de $N = \\dfrac{p}{100}N$. Aumento de $p\\,\\%$: $\\times\\left(1 + \\dfrac{p}{100}\\right)$; descuento: $\\times\\left(1 - \\dfrac{p}{100}\\right)$; sucesivos: se multiplican. Directa: $\\dfrac{y}{x} = k$. Inversa: $x\\,y = k$.',
      si: '<p>Escalas de mapas, recetas, precios, descuentos, mezclas, velocidad y tiempo, trabajadores y días.</p>',
      no: '<p>Subir 20 % y luego bajar 20 % NO deja igual: $1{,}2 \\cdot 0{,}8 = 0{,}96$. No uses regla de tres directa cuando una cantidad aumenta y la otra disminuye (es inversa).</p>',
      porque: '<p>En la directa, si una se multiplica por $k$ la otra también: el cociente no cambia. En la inversa, si una se multiplica por $k$ la otra se divide para $k$: el producto no cambia. Los porcentajes sucesivos se aplican sobre valores distintos, por eso se multiplican.</p>'
    }),
    ej: [[1, 4], [4, 2], [3, 6]],
    errores: ['Creer que $+20\\,\\%$ y $-20\\,\\%$ se anulan.', 'Calcular el porcentaje de cambio sobre el valor nuevo.', 'Confundir la razón parte:parte con la fracción parte:total.', 'Usar regla de tres directa en una situación inversa.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Porcentaje de una cantidad', micro: 'pct', gen: R => {
        const p = R.pick([5, 8, 12, 15, 20, 25, 30, 35, 40, 45, 60, 75]), N = R.pick([40, 60, 80, 120, 150, 200, 240, 360, 480, 500]), ans = F(p * N, 100);
        const A = fr(ans, { dec: true });
        return X(NX(ans, [{ v: F(N * 100, p), mis: 'pct-base', e: 'alReves' }, { v: add(N, ans), mis: 'lectura', e: 'sumaste' }, { v: F(p * N, 10), mis: 'calculo', e: 'unaCifra' }], { pos: true, dec: true, redondea: true }), {
          q: `¿Cuánto es el $${p}\\,\\%$ de $${N}$?`,
          sol: {
            v: 2, piden: `Cuánto es $${p}$ de cada $100$ partes de $${N}$.`, metodo: { f: 'porcentaje', t: 'Halla el $1\\,\\%$ dividiendo para $100$, y multiplica por el porcentaje.' },
            pasos: [
              { t: `El $1\\,\\%$ de $${N}$ es $${N} \\div 100 = ${num(N / 100)}$.`, por: ['¿Por qué dividir para $100$?', 'Por ciento quiere decir «de cada $100$». El $1\\,\\%$ es una de esas cien partes: corre la coma dos lugares a la izquierda.'] },
              { t: `El $${p}\\,\\%$ es $${p}$ veces eso: $${p}\\cdot ${num(N / 100)} = ${A}$.`, por: ['¿Cómo se multiplica de cabeza?', `Multiplica sin la coma, $${p}\\cdot ${N} = ${p * N}$, y después corre la coma dos lugares: $${p * N} \\div 100 = ${A}$.`] }
            ],
            comp: `Otro camino con el $10\\,\\%$: es $${N} \\div 10 = ${num(N / 10)}$, y el $${p}\\,\\%$ es $\\dfrac{${p}}{10}$ veces eso: $\\dfrac{${p}}{10}\\cdot ${num(N / 10)} = ${A}$.`,
            si: {
              alReves: { t: `Dividiste $${N}$ para $${p}$ y multiplicaste por $100$. Eso responde otra pregunta: de qué número es $${N}$ el $${p}\\,\\%$.`, paso: 1 },
              sumaste: { t: `Sumaste el resultado a $${N}$. Eso sería aumentar el $${p}\\,\\%$; piden solo el $${p}\\,\\%$.`, paso: 2 },
              unaCifra: { t: 'Dividiste para $10$ en vez de $100$. Por ciento es «de cada $100$»: la coma corre dos lugares.', paso: 1 }
            }
          },
          key: `p1${p},${N}`, sy: { e: `Rational(${p},100)*${N}` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Porcentajes sucesivos', micro: 'pct', gen: R => {
        const a = R.pick([10, 20, 25, 30, 40, 50]), b = R.pick([10, 20, 25, 30, 40, 50]), up = R.int(0, 1);
        const f = mul(F(100 + (up ? a : -a), 100), F(100 + (up ? -b : b), 100)), net = mul(sub(f, 1), 100);
        if (!net.n) return null;
        const name = R.pick(['El precio de un celular', 'La matrícula de un curso', 'El arriendo de un local', 'El precio de una bicicleta']);
        // Explicación (formato 2, GUIA-EXPLICACIONES.md). s1/s2: sentido de cada cambio; m1, m2: multiplicadores;
        // P1, P2: el mismo camino con precio 100; p: lo que mueve el segundo cambio sobre m1; q: lo mismo sobre P1.
        const s1 = up ? 1 : -1, s2 = -s1, N = x => num(x), pc = x => `${N(x)}\\,\\%`, N2 = x => num(x, 2);
        const m1 = F(100 + s1 * a, 100), m2 = F(100 + s2 * b, 100), p = mul(m1, F(b, 100)), P1 = F(100 + s1 * a), q = mul(P1, F(b, 100)), P2 = mul(f, 100);
        const verbo = s => (s > 0 ? 'Sube' : 'Baja'), op = s => (s > 0 ? '+' : '-');
        const decs = x => { const t = String(+val(x).toFixed(10)); return t.includes('.') ? t.split('.')[1].length : 0; };
        // «El b % de X …»: el camino de cabeza según b.
        const pctDe = (X, b_) => {
          const r = mul(X, F(b_, 100)), d10 = mul(X, F(1, 10));
          if (b_ === 10) return `es $${N(r)}$: corres la coma un lugar a la izquierda`;
          if (b_ === 25) return `es la cuarta parte: $${N(X)} \\div 4 = ${N(r)}$`;
          if (b_ === 50) return `es la mitad: $${N(X)} \\div 2 = ${N(r)}$`;
          const k = b_ / 10;
          return `sale del $10\\,\\%$, que es $${N(d10)}$ (corres la coma): $${k} \\cdot ${N(d10)} = ${N(r)}$`;
        };
        const fr = !isInt(net), mal1 = up ? a - b : b - a, mal2 = up ? a + b : -(a + b);
        // Regla 3.6: si el producto no se hace de cabeza en dos movimientos, el camino principal es el del precio 100.
        const dificil = decs(p) >= 4 || ([30, 40].includes(b) && decs(p) >= 3);
        const porPaso = (s, x, P, m) => s > 0
          ? [`¿Por qué por $${N2(m)}$?`, `El precio original es el $100\\,\\%$. Al subir $${pc(x)}$ queda el $100\\,\\% + ${pc(x)} = ${pc(P)}$. Para pasar un porcentaje a número, divide entre $100$: $${N(P)} \\div 100 = ${N2(m)}$.`]
          : [`¿Por qué por $${N2(m)}$ y no por $${N2(F(x, 100))}$?`, `Bajar $${pc(x)}$ es quedarte con lo que sobra: $100\\,\\% - ${pc(x)} = ${pc(P)}$. Y $${N(P)} \\div 100 = ${N2(m)}$. Multiplicar por $${N2(F(x, 100))}$ daría solo la parte que se quita.`];
        const sol = {
          v: 2,
          piden: 'Cuánto cambió el precio en total, en porcentaje del precio original.',
          metodo: { f: 'pct-sucesivos', t: 'Cada cambio se convierte en un [[pct-multiplicador|multiplicador]], y los multiplicadores se multiplican. Los porcentajes no se suman ni se restan.' },
          pasos: [
            { t: `${verbo(s1)} $${pc(a)}$: multiplica por $${N2(m1)}$.`, por: porPaso(s1, a, 100 + s1 * a, m1) },
            { t: `${verbo(s2)} $${pc(b)}$: multiplica por $${N2(m2)}$.`, por: porPaso(s2, b, 100 + s2 * b, m2) },
            { t: `Junta los dos cambios: $${N2(m1)} \\cdot ${N2(m2)} = ${N(m1)} ${op(s2)} ${N(p)} = ${N(f)}$.`,
              por: ['¿Por qué se multiplica en vez de juntar los dos porcentajes?', `El segundo cambio se aplica sobre el precio que ya cambió. Multiplicar por $${N2(m2)}$ es ${s2 > 0 ? 'añadir' : 'quitar'} el $${pc(b)}$. El $${pc(b)}$ de $${N(m1)}$ ${pctDe(m1, b)}.`] },
            { t: `Pasa a porcentaje: $${N(f)} \\cdot 100\\,\\% = ${pc(P2)}$ del precio original.`,
              por: [`¿Por qué $${pc(P2)}$ quiere decir que ${net.n > 0 ? 'subió' : 'bajó'}?`, `El precio original era el $100\\,\\%$. La diferencia es $${pc(P2)} - 100\\,\\% = ${pc(net)}$. Como es ${net.n > 0 ? 'positiva, subió' : 'negativa, bajó'}.`] },
            { t: `Responde con el signo que pide el enunciado: $${N(net)}$${fr ? `, que en las opciones es $${TX(net)}$` : ''}.`,
              por: [`¿Por qué ${net.n > 0 ? 'positivo' : 'negativo'}${fr ? ' y por qué como fracción' : ''}?`, `El enunciado pide positivo si sube y negativo si baja; aquí ${net.n > 0 ? 'subió' : 'bajó'}.${fr ? ` Las opciones escriben el número como fracción: $${N(abs(net))} = ${TX(abs(net))}$.` : ''}`] }
          ],
          estrategia: {
            t: 'Si no recuerdas el método, supón que el precio es $100$.',
            pasos: [
              `${verbo(s1)} $${pc(a)}$: $100 ${op(s1)} ${a} = ${N(P1)}$.`,
              `El $${pc(b)}$ de $${N(P1)}$ ${pctDe(P1, b)}.`,
              `${verbo(s2)} esa cantidad: $${N(P1)} ${op(s2)} ${N(q)} = ${N(P2)}$.`,
              `Cambió $${N(P2)} - 100 = ${N(net)}$ sobre $100$, es decir, $${pc(net)}$.`
            ],
            conecta: `Son los mismos números del método, multiplicados por $100$: $${N(m1)}$ es $${N(P1)}$ y $${N(f)}$ es $${N(P2)}$.`,
            conectaConcreto: `Los pasos de abajo hacen lo mismo con multiplicadores: $${N(P1)}$ y $${N(P2)}$ divididos entre $100$ son $${N(m1)}$ y $${N(f)}$.`
          },
          si: {
            resta: { t: `Juntaste $${a}$ y $${b}$ como si los dos porcentajes salieran del mismo precio. Pero el segundo se calcula sobre $${N(P1)}$, no sobre $100$: cambia $${N(q)}$ y no $${b}$.`, paso: 3 },
            suma: { t: 'Sumaste los dos porcentajes como si los dos cambios fueran en el mismo sentido. Pero uno sube y el otro baja.', paso: 2 },
            nivel: { t: `Respondiste el precio final como porcentaje del original${isInt(P2) ? '' : `: $${TX(P2)} = ${N(P2)}$`}. Piden cuánto cambió: $${N(P2)} - 100 = ${N(net)}$.`, paso: 4 }
          }
        };
        if (dificil) sol.orden = 'concreto';
        return X(NX(net, [{ v: mal1, mis: 'pct-ida-vuelta', e: 'resta' }, { v: mal2, mis: 'pct-ida-vuelta', e: 'suma' }, { v: mul(f, 100), mis: 'lectura', e: 'nivel' }], { u: '\\%' }), {
          q: `${name} ${up ? `sube un $${a}\\,\\%$ y después baja un $${b}\\,\\%$` : `baja un $${a}\\,\\%$ y después sube un $${b}\\,\\%$`}. ¿Cuál es el cambio porcentual total? (Positivo si sube, negativo si baja.)`,
          sol,
          key: `p2${a},${b},${up}`, sy: { e: `(Rational(${100 + (up ? a : -a)},100)*Rational(${100 + (up ? -b : b)},100)-1)*100` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Proporción directa', micro: 'prop', gen: R => {
        const k = R.int(0, 1);
        const met = { f: 'regla-de-tres', t: 'Las dos cantidades crecen en la misma medida. Su división no cambia, así que se arma una proporción.' };
        if (k === 0) { const cm = R.int(2, 9), km = R.pick([5, 10, 25, 50]), d = R.int(2, 15), ans = F(d * km, cm); if (!isInt(ans)) return null; return X(NX(ans, [{ v: F(cm * d, km), mis: 'orden', e: 'alReves' }, { v: d * km, mis: 'calculo', e: 'sinDividir' }, { v: F(cm * km, d), mis: 'orden' }], { pos: true, u: 'km' }), { q: `En un mapa, $${cm}\\ \\mathrm{cm}$ representan $${cm * km / cm * cm}\\ \\mathrm{km}$ reales. Dos ciudades están a $${d}\\ \\mathrm{cm}$ en el mapa. ¿A qué distancia real están?`.replace(`$${cm * km / cm * cm}\\ \\mathrm{km}$`, `$${km}\\ \\mathrm{km}$`),
          sol: { v: 2, piden: 'Cuántos kilómetros reales hay entre las dos ciudades.', metodo: met,
            pasos: [
              { t: `Escribe la proporción, mapa sobre real: $\\dfrac{${cm}}{${km}} = \\dfrac{${d}}{x}$.`, por: ['¿Por qué es una proporción?', 'Si la distancia en el mapa se duplica, la real también. Las dos crecen igual, así que mapa dividido para real no cambia.'] },
              { t: `Multiplica en cruz: $${cm}\\,x = ${km}\\cdot ${d} = ${km * d}$.`, por: ['¿Por qué se puede multiplicar en cruz?', `Es multiplicar los dos lados por $${km}$ y por $x$. Lo que se hace en los dos lados mantiene la igualdad.`] },
              { t: `Divide para $${cm}$: $x = ${km * d} \\div ${cm} = ${fr(ans)}$ km.`, por: [`¿Por qué dividir para $${cm}$?`, `$${cm}\\,x$ es $${cm}$ por $x$, y dividir deshace multiplicar.`] }
            ],
            comp: `Otro camino: $${d}$ cm son $\\dfrac{${d}}{${cm}}$ veces $${cm}$ cm, así que la distancia real es $\\dfrac{${d}}{${cm}}\\cdot ${km} = ${fr(ans)}$ km.`,
            si: {
              alReves: { t: 'Pusiste la proporción al revés en un lado: mapa sobre real a un lado y real sobre mapa al otro. Los dos lados deben ir en el mismo orden.', paso: 1 },
              sinDividir: { t: `Multiplicaste $${d}\\cdot ${km}$ y no dividiste para $${cm}$. Los $${km}$ km son de $${cm}$ cm, no de $1$ cm.`, paso: 3 }
            }, siSinError: 2 },
          key: `p3a${cm},${km},${d}`, sy: { e: `Rational(${d}*${km},${cm})` } }); }
        const g = R.int(2, 6), per = R.pick([150, 200, 250, 300]), want = R.int(3, 12), ans = F(per * want, g);
        if (!isInt(ans) || g === want) return null;
        const u = F(per, g);
        return X(NX(ans, [{ v: F(per * g, want), mis: 'inversa-directa', e: 'inversa' }, { v: per + want - g, mis: 'calculo', e: 'sumaste' }, { v: per * want, mis: 'calculo', e: 'sinDividir' }], { pos: true, u: 'g' }), { q: `Una receta para ${g} personas lleva ${per} g de harina. ¿Cuántos gramos se necesitan para ${want} personas?`,
          sol: { v: 2, piden: `Cuántos gramos de harina hacen falta para $${want}$ personas.`, metodo: met,
            pasos: [
              { t: `Más personas, más harina en la misma medida: $\\dfrac{${per}}{${g}} = \\dfrac{x}{${want}}$.`, por: ['¿Por qué es una proporción directa?', 'Si las personas se duplican, la harina también. Los gramos por persona no cambian.'] },
              { t: `Despeja: $x = \\dfrac{${per}\\cdot ${want}}{${g}} = \\dfrac{${per * want}}{${g}} = ${fr(ans)}$ g.`, por: [`¿Por qué se multiplica por $${want}$?`, `$x$ está dividida para $${want}$. Multiplicar los dos lados por $${want}$ la deja sola.`] }
            ],
            comp: `Por persona van $\\dfrac{${per}}{${g}}${isInt(u) ? ` = ${u.n}` : ''}$ g. Para $${want}$ personas: $${isInt(u) ? u.n : `\\dfrac{${per}}{${g}}`}\\cdot ${want} = ${fr(ans)}$ g.`,
            si: {
              inversa: { t: 'Lo resolviste como si más personas necesitaran menos harina. Aquí, a más personas, más harina: es directa.', paso: 1 },
              sumaste: { t: `Sumaste las $${want - g}$ personas de diferencia como si fueran gramos. La harina no crece sumando: crece en proporción, multiplicando.`, paso: 1 },
              sinDividir: { t: `Multiplicaste por $${want}$ sin dividir para $${g}$. Los $${per}$ g son para $${g}$ personas, no para una.`, paso: 2 }
            }, siSinError: 2 },
          key: `p3b${g},${per},${want}`, sy: { e: `Rational(${per}*${want},${g})` } });
      } },
      { d: 2, kind: 'problema', tipo: 'Variación inversa', micro: 'prop', gen: R => {
        const w1 = R.int(3, 12), w2 = R.int(2, 20);
        if (w1 === w2) return null;
        const ans = F(R.int(1, 6) * w1 / gcd(w1, w2)), d1 = ans.n * w2 / w1;
        if (d1 < 2 || ans.n > 60) return null;
        const T = w1 * d1;
        return X(NX(ans, [{ v: F(d1 * w2, w1), mis: 'inversa-directa', e: 'directa' }, { v: d1 + w1 - w2, mis: 'calculo', e: 'sumaste' }, { v: F(w1 * w2, d1), mis: 'calculo' }], { pos: true }), {
          q: `${w1} obreros terminan una obra en ${d1} días. Si trabajan al mismo ritmo, ¿en cuántos días la terminarían ${w2} obreros?`,
          sol: {
            v: 2, piden: `Cuántos días tardan $${w2}$ obreros en hacer la misma obra.`, metodo: { f: 'variacion-inversa', t: 'Más obreros, menos días. El trabajo total, obreros por días, no cambia.' },
            pasos: [
              { t: `Calcula el trabajo total en días de un obrero: $${w1}\\cdot ${d1} = ${T}$.`, por: ['¿Por qué se multiplica?', `Cada uno de los $${w1}$ obreros trabaja $${d1}$ días. Juntos son $${T}$ días de trabajo de un obrero, y la obra necesita eso.`] },
              { t: `Reparte ese trabajo entre $${w2}$ obreros: $${T} \\div ${w2} = ${fr(ans)}$ días.`, por: ['¿Por qué se divide?', `El mismo trabajo se reparte entre $${w2}$ obreros que trabajan a la vez. Cada uno hace una parte, en menos días si son más.`] }
            ],
            comp: `${w2 > w1 ? 'Hay más obreros, así que debe tardar menos' : 'Hay menos obreros, así que debe tardar más'}: $${fr(ans)}$ días contra $${d1}$. Y $${w2}\\cdot ${fr(ans)} = ${T}$.`,
            si: {
              directa: { t: 'Usaste una regla de tres directa. Con más obreros se tarda menos: es inversa, y obreros por días no cambia.', paso: 1 },
              sumaste: { t: 'Sumaste y restaste la diferencia de obreros a los días. Los días no cambian sumando: el producto obreros por días se mantiene.', paso: 1 }
            }, siSinError: 2
          },
          key: `p4${w1},${d1},${w2}`, sy: { e: `Rational(${w1}*${d1},${w2})` }
        });
      } },
      { d: 3, kind: 'pasos', tipo: 'Precio original tras un descuento', micro: 'pct', gen: R => {
        const p = R.pick([10, 15, 20, 25, 30, 40]), orig = R.pick([40, 60, 80, 120, 160, 200, 240, 300]), fin = orig * (100 - p) / 100;
        if (!Number.isInteger(fin)) return null;
        const q = gcd(p, 100), k = (100 - p) / q, u = fin / k;
        return X(NX(orig, [{ v: F(fin * (100 + p), 100), mis: 'pct-base', e: 'subiste' }, { v: fin + p, mis: 'calculo', e: 'sumastePct' }, { v: F(fin * 100, 100 + p), mis: 'pct-base' }], { pos: true, u: 'USD' }), {
          q: `Con un descuento del $${p}\\,\\%$, una chompa cuesta ${fin} dólares. ¿Cuál era su precio original?`,
          sol: {
            v: 2, piden: 'El precio de la chompa antes del descuento, en dólares.', metodo: { f: 'porcentaje', t: `Los $${fin}$ dólares son el $${100 - p}\\,\\%$ del precio original. Con eso se arma el $100\\,\\%$.` },
            pasos: [
              { t: `Con $${p}\\,\\%$ de descuento pagas el $100\\,\\% - ${p}\\,\\% = ${100 - p}\\,\\%$ del precio original.`, por: [`¿Por qué el $${100 - p}\\,\\%$?`, 'El precio original es el $100\\,\\%$. El descuento quita una parte; lo que pagas es lo que queda.'] },
              { t: `Parte ese $${100 - p}\\,\\%$ en pedazos de $${q}\\,\\%$: $${100 - p} \\div ${q} = ${k}$ pedazos.`, por: [`¿Para qué pedazos de $${q}\\,\\%$?`, 'Así sabes cuánto vale un pedazo. Con ese valor armas el $100\\,\\%$ de cabeza.'] },
              { t: `Un pedazo de $${q}\\,\\%$ vale $${fin} \\div ${k} = ${u}$ dólares.`, por: ['¿Por qué se divide?', `Los $${fin}$ dólares son $${k}$ pedazos iguales.`] },
              { t: `El original es el $100\\,\\%$: $100 \\div ${q} = ${100 / q}$ pedazos. Entonces $${u}\\cdot ${100 / q} = ${orig}$ dólares.`, por: [`¿Por qué $${100 / q}$ pedazos?`, `En el $100\\,\\%$ caben $${100 / q}$ pedazos de $${q}\\,\\%$.`] }
            ],
            comp: `Comprueba en el enunciado: el $${p}\\,\\%$ de $${orig}$ es $${orig} \\div 100\\cdot ${p} = ${orig * p / 100}$, y $${orig} - ${orig * p / 100} = ${fin}$.`,
            si: {
              subiste: { t: `Le sumaste el $${p}\\,\\%$ a $${fin}$. Pero el descuento se calculó sobre el original, que es mayor. Por eso no vuelves al original.`, paso: 1 },
              sumastePct: { t: `Sumaste $${p}$ dólares. El descuento es el $${p}\\,\\%$ del precio, no $${p}$ dólares.`, paso: 1 }
            }, siSinError: 4
          },
          key: `p5${p},${orig}`, sy: { e: `solve(Eq(Rational(${100 - p},100)*x,${fin}),x)[0]` }
        });
      } },
      { d: 2, kind: 'concepto', tipo: 'Razón parte:parte y parte:total', gen: R => {
        const a = R.int(2, 7), b = R.int(2, 9);
        if (gcd(a, b) !== 1) return null;
        const g = R.pick(['niñas', 'estudiantes de la mañana', 'bolas rojas']), h = { 'niñas': 'niños', 'estudiantes de la mañana': 'estudiantes de la tarde', 'bolas rojas': 'bolas azules' }[g];
        return X(CON(R, $(fr(F(a, a + b))), [{ t: $(fr(F(a, b))), mis: 'razon-total', e: 'parteParte' }, { t: $(fr(F(b, a + b))), e: 'laOtra' }, { t: $(fr(F(b, a))), mis: 'orden' }, $(fr(F(a, a + b + 1)))]), {
          q: `La razón entre ${g} y ${h} es $${a} : ${b}$. ¿Qué fracción del total son ${g}?`, kind: 'concepto',
          sol: { v: 2, tipo: 'concepto', piden: `Qué parte de todo el grupo son ${g}.`, metodo: { f: 'razones', t: 'Una razón compara las partes entre sí. Para la fracción del total, el total va abajo.' },
            pasos: [
              { t: `La razón $${a} : ${b}$ dice: por cada $${a}$ ${g} hay $${b}$ ${h}.`, por: ['¿Qué es una razón?', 'Compara dos cantidades: cuántas hay de una por cada tantas de la otra.'] },
              { t: `En cada grupo de $${a} + ${b} = ${a + b}$ hay $${a}$ ${g}. La fracción del total es $\\dfrac{${a}}{${a + b}}$.`, por: ['¿Por qué se suma abajo?', 'El total es todo el grupo: los de un tipo más los del otro. La fracción del total lleva el total abajo.'] }
            ],
            si: {
              parteParte: { t: `Pusiste $\\dfrac{${a}}{${b}}$: comparaste con la otra parte, no con el total.`, paso: 2 },
              laOtra: { t: `Diste la fracción de ${h}. La pregunta es por ${g}, que son los $${a}$ de la razón.`, paso: 1 }
            }, siSinError: 2 },
          key: `p6${a},${b},${g}`
        });
      } }
    ]
  };

  // ---------- 1.6 Conjuntos y diagramas de Venn ----------
  const venn2 = (nA, nAB, nB, nU, sh, alt) => ({ kind: 'venn', sets: ['A', 'B'], n: { A: nA, AB: nAB, B: nB, U: nU }, U: 'U', sh: sh || [], alt: alt || `Diagrama de Venn: solo A ${nA}, A y B ${nAB}, solo B ${nB}, fuera ${nU}` });
  C.mt16 = {
    objetivo: ['Operar conjuntos: unión, intersección, diferencia y complemento', 'Leer y completar diagramas de Venn', 'Resolver problemas de encuestas'],
    teoria: BOARD({
      idea: '<p>Un conjunto es una colección de elementos. Un diagrama de Venn muestra con regiones qué elementos están en cada conjunto y en ambos.</p>',
      regla: '$A \\cup B$: en $A$ o en $B$ (o en ambos). $A \\cap B$: en los dos. $A - B$: en $A$ pero no en $B$. $A^c$: lo que no está en $A$. $$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$$',
      si: '<p>Encuestas («a cuántos les gusta…»), clasificaciones y conteos con superposición.</p>',
      no: '<p>No sumes $n(A) + n(B)$ sin restar la intersección: los de ambos quedarían contados dos veces. «Solo $A$» no es lo mismo que «$A$».</p>',
      porque: '<p>Al sumar $n(A) + n(B)$, cada elemento de $A \\cap B$ aparece en los dos conjuntos; restarlo una vez deja cada elemento contado exactamente una vez.</p>'
    }),
    ej: [[0, 3], [3, 5]],
    errores: ['Contar dos veces la intersección.', 'Confundir «solo $A$» con «$A$».', 'Olvidar a los que no están en ningún conjunto.', 'Confundir $A - B$ con $B - A$.'],
    preguntas: [
      { d: 1, kind: 'grafica', tipo: 'Unión con el diagrama de Venn', micro: 'conj', gen: R => {
        const a = R.int(3, 20), ab = R.int(1, 12), b = R.int(3, 20), u = R.int(0, 10), ans = a + ab + b;
        return X(NX(ans, [{ v: a + 2 * ab + b, mis: 'prob-union', e: 'dosVeces' }, { v: a + b, mis: 'lectura', e: 'sinComun' }, { v: ans + u, mis: 'lectura', e: 'conFuera' }], { pos: true }), {
          q: 'Según el diagrama, ¿cuántos elementos tiene $A \\cup B$?', fig: venn2(a, ab, b, u),
          sol: {
            v: 2, piden: 'Cuántos elementos están en $A$, en $B$ o en los dos.', metodo: { f: 'conjuntos-venn', t: 'La unión son todas las regiones dentro de algún círculo. Cada región se cuenta una sola vez.' },
            pasos: [
              { t: '$A \\cup B$ son los elementos que están en $A$, en $B$ o en los dos.', por: ['¿Qué significa el símbolo $\\cup$?', 'Se lee «unión». Junta los dos conjuntos en uno solo, sin repetir elementos.'] },
              { t: 'En el diagrama son las tres regiones de dentro de los círculos: solo $A$, los dos y solo $B$.', por: ['¿Y lo de afuera?', u ? `Los $${u}$ de afuera no están en ningún círculo, así que no son de la unión.` : 'Afuera no hay elementos. Si hubiera, no serían de la unión.'] },
              { t: `Suma cada región una vez: $${a} + ${ab} + ${b} = ${ans}$.`, por: ['¿Por qué la parte común se cuenta una sola vez?', 'Cada elemento de la parte común es un solo elemento, aunque esté dentro de los dos círculos.'] }
            ],
            comp: `Con la fórmula, donde $n(A)$ es cuántos elementos tiene $A$: $n(A) + n(B) - n(A \\cap B) = ${a + ab} + ${b + ab} - ${ab} = ${ans}$.`,
            si: {
              dosVeces: { t: `Contaste dos veces la parte común. Esos $${ab}$ elementos están en los dos círculos, pero son solo $${ab}$.`, paso: 3 },
              sinComun: { t: `Dejaste fuera la parte común. Los $${ab}$ de en medio también están en $A$ y en $B$.`, paso: 2 },
              conFuera: { t: `Sumaste también los $${u}$ de afuera. Esos no están en ningún círculo.`, paso: 2 }
            }
          },
          key: `v1${a},${ab},${b},${u}`, sy: { e: `${a + ab}+${b + ab}-${ab}` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Encuesta con dos conjuntos', micro: 'conj', gen: R => {
        const T_ = R.pick([40, 50, 60, 80, 100]), A = R.int(12, T_ / 2 + 10), B = R.int(10, T_ / 2 + 5), both = R.int(3, Math.min(A, B) - 2), neither = T_ - (A + B - both);
        if (neither < 0) return null;
        const ctx = R.pick([['fútbol', 'básquet'], ['Matemática', 'Física'], ['té', 'café'], ['música', 'dibujo']]), ask = R.int(0, 1), ans = ask ? neither : A - both;
        const pasos = [
          { t: `Empieza por la parte común: a $${both}$ les gustan los dos.`, por: ['¿Por qué se empieza por ahí?', `Esos $${both}$ también están contados en los $${A}$ y en los $${B}$. Hay que separarlos primero.`] },
          { t: `Solo ${ctx[0]}: $${A} - ${both} = ${A - both}$. Solo ${ctx[1]}: $${B} - ${both} = ${B - both}$.`, por: ['¿Por qué se resta?', `De los $${A}$ que gustan de ${ctx[0]}, $${both}$ también gustan de ${ctx[1]}. Los que quedan gustan solo de ${ctx[0]}.`] }
        ].concat(ask ? [
          { t: `Les gusta alguno: $${A - both} + ${both} + ${B - both} = ${A + B - both}$.`, por: ['¿Por qué se suman tres regiones?', 'Cada estudiante que gusta de algo está en una sola de esas tres regiones.'] },
          { t: `Ninguno: $${T_} - ${A + B - both} = ${neither}$.`, por: ['¿Por qué se resta del total?', 'El grupo completo son los de dentro de los círculos más los de afuera.'] }
        ] : [
          { t: `Responde lo que piden: solo ${ctx[0]} son $${A - both}$.`, por: [`¿Por qué no se responde $${A}$?`, `Los $${A}$ incluyen a quienes también gustan de ${ctx[1]}. «Solo» los deja fuera.`] }
        ]);
        return X(NX(ans, ask ? [{ v: T_ - A - B, mis: 'prob-union', e: 'dosVeces' }, { v: A + B - both, mis: 'lectura', e: 'union' }, { v: both, mis: 'lectura', e: 'losDos' }] : [{ v: A, mis: 'lectura', e: 'todoA' }, { v: A + B - 2 * both, mis: 'lectura', e: 'soloUno' }, { v: both, mis: 'lectura', e: 'losDos' }], { pos: false }), {
          q: `En un grupo de ${T_} estudiantes, a ${A} les gusta ${ctx[0]}, a ${B} les gusta ${ctx[1]} y a ${both} les gustan los dos. ${ask ? '¿A cuántos no les gusta ninguno?' : `¿A cuántos les gusta solo ${ctx[0]}?`}`,
          sol: {
            v: 2, piden: ask ? 'Cuántos estudiantes están fuera de los dos grupos.' : `Cuántos gustan de ${ctx[0]} y no de ${ctx[1]}.`, metodo: { f: 'conjuntos-venn', t: 'Llena el diagrama de Venn desde la parte común hacia afuera.' }, fig: venn2(A - both, both, B - both, neither),
            pasos,
            comp: `Comprueba en el enunciado: las cuatro regiones suman el grupo, $${A - both} + ${both} + ${B - both} + ${neither} = ${T_}$.`,
            si: ask ? {
              dosVeces: { t: `Restaste $${A}$ y $${B}$ del total. Así los $${both}$ de la parte común se restan dos veces.`, paso: 3 },
              union: { t: 'Diste los que gustan de alguno. Piden los de afuera: falta restarlos del total.', paso: 4 },
              losDos: { t: 'Diste los que gustan de los dos. Piden los que no gustan de ninguno.', paso: 4 }
            } : {
              todoA: { t: `Diste todos los que gustan de ${ctx[0]}. «Solo» deja fuera a los $${both}$ que también gustan de ${ctx[1]}.`, paso: 3 },
              soloUno: { t: 'Contaste a los que gustan de uno solo, de cualquiera de los dos. Piden solo uno de ellos.', paso: 3 },
              losDos: { t: 'Diste los que gustan de los dos. Piden los que gustan solo de uno.', paso: 2 }
            }, siSinError: 2
          },
          key: `v2${T_},${A},${B},${both},${ask}`, sy: { e: ask ? `${T_}-(${A}+${B}-${both})` : `${A}-${both}` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Operaciones con conjuntos', gen: R => {
        const U = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], A = pickN(R, U, 5).sort((a, b) => a - b), B = pickN(R, U, 5).sort((a, b) => a - b), op = R.int(0, 2);
        const I = A.filter(x => B.includes(x)), D = A.filter(x => !B.includes(x)), Un = [...new Set(A.concat(B))].sort((a, b) => a - b), D2 = B.filter(x => !A.includes(x));
        const S = vs => $(vs.length ? `\\{${vs.join(',\\ ')}\\}` : '\\varnothing');
        const res = [I, D, Un][op], wr = [[Un, I, I][op], [D2, D2, D][op], [D, Un, D2][op], [A, B, B][op]];
        const E_ = [['union', null, null, null], ['comunes', 'alReves', 'union', null], ['comunes', null, null, null]][op];
        const w = []; wr.forEach((v, i) => { const t = S(v); if (t !== S(res) && !w.some(z => z.t === t)) w.push({ t, mis: i === 1 && op === 1 ? 'orden' : null, e: E_[i] }); });
        if (w.length < 4) w.push({ t: S(res.concat([13])) });
        const vacio = res.length ? '' : ' El símbolo $\\varnothing$ es el conjunto vacío: no tiene elementos.';
        const P = [
          [{ t: '$A \\cap B$ son los elementos que están en los dos conjuntos.', por: ['¿Qué significa el símbolo $\\cap$?', 'Se lee «intersección». Es la parte común: lo que está en $A$ y también en $B$.'] },
            { t: `Revisa cada elemento de $A$ y quédate con los que también están en $B$: ${S(res)}.`, por: ['¿Cómo no se me pasa ninguno?', `Recorre $A$ de izquierda a derecha y busca cada número en $B$.${vacio}`] }],
          [{ t: '$A - B$ son los elementos de $A$ que no están en $B$.', por: ['¿Importa el orden?', 'Sí. $A - B$ parte de $A$ y le quita lo que también está en $B$. $B - A$ es otro conjunto.'] },
            { t: `Quita de $A$ los que también están en $B$: quedan ${S(res)}.`, por: ['¿Y los de $B$ que no están en $A$?', `No cuentan: $A - B$ solo usa elementos de $A$.${vacio}`] }],
          [{ t: '$A \\cup B$ son los elementos que están en $A$, en $B$ o en los dos.', por: ['¿Qué significa el símbolo $\\cup$?', 'Se lee «unión». Junta los dos conjuntos en uno.'] },
            { t: `Escribe todos los de $A$ y agrega los de $B$ que faltan, sin repetir: ${S(res)}.`, por: ['¿Por qué no se repiten?', 'En un conjunto, cada elemento aparece una sola vez.'] }]
        ][op];
        const SI = [
          { union: { t: 'Juntaste todos los elementos: eso es la unión. La intersección son solo los que están en los dos.', paso: 1 } },
          { comunes: { t: 'Diste los elementos comunes. $A - B$ son los de $A$ que no están en $B$.', paso: 1 }, alReves: { t: 'Calculaste $B - A$: los de $B$ que no están en $A$. El orden importa: aquí se parte de $A$.', paso: 1 }, union: { t: 'Juntaste todos los elementos. $A - B$ solo usa elementos de $A$.', paso: 2 } },
          { comunes: { t: 'Diste solo los elementos comunes: eso es la intersección. La unión junta todos.', paso: 1 } }
        ][op];
        return X(CON(R, S(res), w, true), { q: `Si $A = \\{${A.join(',\\ ')}\\}$ y $B = \\{${B.join(',\\ ')}\\}$, ¿cuál es $${['A \\cap B', 'A - B', 'A \\cup B'][op]}$?`, kind: 'problema',
          sol: { v: 2, piden: ['Los elementos que están en $A$ y también en $B$.', 'Los elementos de $A$ que no están en $B$.', 'Todos los elementos de $A$ y de $B$, sin repetir.'][op], metodo: { f: 'conjuntos-venn', t: 'Revisa los elementos uno por uno con la regla de la operación.' },
            pasos: P, si: SI, siSinError: 2,
            comp: [`Comprueba desde $B$: los elementos de $B$ que también están en $A$ son los mismos, ${S(res)}.`, `Comprueba: si juntas ${S(res)} con los comunes, ${S(I)}, vuelves a tener todo $A$.`, 'Comprueba: cada número de $A$ y de $B$ aparece en la respuesta, una sola vez.'][op] },
          key: `v3${A},${B},${op}` });
      } },
      { d: 3, kind: 'pasos', tipo: 'Encuesta con tres conjuntos', micro: 'conj', gen: R => {
        const abc = R.int(1, 4), ab = R.int(1, 5), ac = R.int(1, 5), bc = R.int(1, 5), a = R.int(2, 10), b = R.int(2, 10), c = R.int(2, 10), none = R.int(0, 6);
        const nA = a + ab + ac + abc, nB = b + ab + bc + abc, nC = c + ac + bc + abc, tot = a + b + c + ab + ac + bc + abc + none, ans = a + b + c;
        return X(NX(ans, [{ v: tot - none, mis: 'lectura', e: 'alguna' }, { v: nA + nB + nC, mis: 'prob-union', e: 'sumaste' }, { v: a, mis: 'lectura', e: 'soloA' }], { pos: true }), {
          q: `En una encuesta a ${tot} personas sobre tres aplicaciones $A$, $B$ y $C$: ${nA} usan $A$, ${nB} usan $B$, ${nC} usan $C$; ${ab + abc} usan $A$ y $B$, ${ac + abc} usan $A$ y $C$, ${bc + abc} usan $B$ y $C$; ${abc} usan las tres. ¿Cuántas personas usan exactamente una aplicación?`,
          fig: { kind: 'venn', sets: ['A', 'B', 'C'], n: { ABC: abc }, U: 'U', alt: 'Diagrama de Venn de tres conjuntos con la región central marcada' },
          sol: {
            v: 2, piden: 'Cuántas personas usan una aplicación y ninguna otra.', metodo: { f: 'conjuntos-venn', t: 'Llena el diagrama desde el centro hacia afuera. Al final suma las regiones de «solo una».' },
            fig: { kind: 'venn', sets: ['A', 'B', 'C'], n: { A: a, B: b, C: c, AB: ab, AC: ac, BC: bc, ABC: abc, U: none }, U: 'U', alt: 'Diagrama de Venn completo' },
            pasos: [
              { t: `Empieza por el centro: $${abc}$ usan las tres.`, por: ['¿Por qué desde el centro?', 'El centro está dentro de los tres círculos. Cada dato de «dos aplicaciones» lo incluye, así que hay que conocerlo primero.'] },
              { t: `Quita el centro a los de dos: $A$ y $B$, $${ab + abc} - ${abc} = ${ab}$; $A$ y $C$, $${ac + abc} - ${abc} = ${ac}$; $B$ y $C$, $${bc + abc} - ${abc} = ${bc}$.`, por: ['¿Por qué se resta el centro?', `Los $${ab + abc}$ que usan $A$ y $B$ incluyen a los $${abc}$ que usan las tres.`] },
              { t: `Solo $A$: $${nA} - ${ab} - ${ac} - ${abc} = ${a}$.`, por: ['¿Por qué se restan esas tres regiones?', 'El círculo $A$ tiene cuatro regiones. Al quitar las tres que comparte, queda solo $A$.'] },
              { t: `Igual con los otros: solo $B$, $${nB} - ${ab} - ${bc} - ${abc} = ${b}$; solo $C$, $${nC} - ${ac} - ${bc} - ${abc} = ${c}$.`, por: ['¿Es el mismo cálculo?', 'Sí: el total de cada círculo menos sus tres regiones compartidas.'] },
              { t: `Exactamente una: $${a} + ${b} + ${c} = ${ans}$.`, por: ['¿Qué significa «exactamente una»?', 'Usan una aplicación y ninguna otra: son las tres regiones de «solo».'] }
            ],
            comp: `Comprueba con el total: las ocho regiones suman $${a} + ${b} + ${c} + ${ab} + ${ac} + ${bc} + ${abc} + ${none} = ${tot}$.`,
            si: {
              alguna: { t: 'Contaste a todos los que usan alguna aplicación. Piden solo a los que usan una, no dos ni tres.', paso: 5 },
              sumaste: { t: 'Sumaste los totales de los tres círculos. Así, quien usa dos o tres aplicaciones se cuenta varias veces.', paso: 1 },
              soloA: { t: 'Diste solo los de $A$. Faltan los que usan solo $B$ y solo $C$.', paso: 5 }
            }
          },
          key: `v4${[a, b, c, ab, ac, bc, abc, none].join(',')}`, sy: { e: `${nA}+${nB}+${nC}-2*(${ab + abc}+${ac + abc}+${bc + abc})+3*${abc}` }
        });
      } },
      { d: 2, kind: 'concepto', tipo: 'Región sombreada', gen: R => {
        const k = R.int(0, 7), sh = [['A'], ['AB'], ['A', 'B', 'AB'], ['U'], ['B'], ['B', 'U'], ['A', 'B', 'U'], ['A', 'B']][k], ok = ['$A - B$', '$A \\cap B$', '$A \\cup B$', '$(A \\cup B)^c$', '$B - A$', '$A^c$', '$(A \\cap B)^c$', '$(A \\cup B) - (A \\cap B)$'][k];
        const all = ['$A - B$', '$A \\cap B$', '$A \\cup B$', '$(A \\cup B)^c$', '$B - A$', '$A^c$', '$(A \\cap B)^c$', '$(A \\cup B) - (A \\cap B)$'];
        const comp_ = ['¿Qué significa la $c$ de arriba?', 'Es el complemento: todo lo que no está en ese conjunto, incluido lo de afuera de los círculos.'];
        const D_ = [
          ['La región sombreada está dentro de $A$, pero fuera de $B$.', 'Eso es $A - B$: a $A$ se le quita lo que también está en $B$.', ['¿Por qué no es $B - A$?', 'En $A - B$ se parte de $A$. La parte sombreada está en el círculo $A$.']],
          ['La región sombreada está dentro de los dos círculos a la vez.', 'Eso es $A \\cap B$, la parte común.', ['¿Qué significa el símbolo $\\cap$?', 'Se lee «intersección»: lo que está en $A$ y también en $B$.']],
          ['Están sombreados los dos círculos completos.', 'Eso es $A \\cup B$: lo que está en $A$, en $B$ o en los dos.', ['¿Qué significa el símbolo $\\cup$?', 'Se lee «unión»: junta los dos conjuntos.']],
          ['Solo está sombreado lo de afuera de los dos círculos.', 'Eso es $(A \\cup B)^c$: lo que no está en la unión.', comp_],
          ['La región sombreada está dentro de $B$, pero fuera de $A$.', 'Eso es $B - A$: a $B$ se le quita lo que también está en $A$.', ['¿Por qué no es $A - B$?', 'En $B - A$ se parte de $B$. La parte sombreada está en el círculo $B$.']],
          ['Está sombreado todo lo que no está en $A$: solo $B$ y lo de afuera.', 'Eso es $A^c$, el complemento de $A$.', comp_],
          ['Está sombreado todo, menos la parte común.', 'Eso es $(A \\cap B)^c$: lo que no está en la intersección.', comp_],
          ['Están sombreadas las partes que están en un solo círculo.', 'Eso es $(A \\cup B) - (A \\cap B)$: a la unión se le quita la parte común.', ['¿Por qué esa resta?', 'La unión tiene las tres regiones de dentro. Al quitar la del medio, quedan las de un solo círculo.']]
        ][k];
        return X(CON(R, ok, all.filter(x => x !== ok)), { q: '¿Qué conjunto representa la región sombreada?', fig: venn2('', '', '', '', sh, 'Diagrama de Venn con una región sombreada'), kind: 'concepto',
          sol: { v: 2, tipo: 'concepto', piden: 'La operación entre conjuntos que da justo la región sombreada.', metodo: { f: 'conjuntos-venn', t: 'Mira qué regiones están sombreadas y cuáles no, y busca la operación que da esas regiones.' },
            pasos: [
              { t: D_[0], por: ['¿Cuáles son las regiones?', 'Un diagrama de dos conjuntos tiene cuatro: solo $A$, los dos, solo $B$ y afuera.'] },
              { t: D_[1], por: D_[2] }
            ], siSinError: 2 },
          key: `v5${k}` });
      } }
    ]
  };

  // ---------- 1.7 Conteo ----------
  C.mt17 = {
    objetivo: ['Usar el principio multiplicativo', 'Contar con listas ordenadas y diagramas de árbol', 'Decidir cuándo se suma y cuándo se multiplica'],
    teoria: BOARD({
      idea: '<p>Contar sin olvidar ni repetir casos. Si una tarea se hace en etapas, el árbol muestra todas las combinaciones.</p>',
      regla: 'Principio multiplicativo: si una etapa tiene $m$ opciones Y la siguiente $n$ opciones, hay $m \\cdot n$ resultados. Principio aditivo: si se elige una cosa U otra (sin superposición), hay $m + n$.',
      si: '<p>Combinaciones de ropa, menús, códigos, placas, números con cifras dadas, caminos.</p>',
      no: '<p>No sumes etapas que van juntas («camisa Y pantalón»: se multiplica). Si no se puede repetir, la segunda etapa tiene una opción menos. En este curso no se usan fórmulas de combinatoria: se razona por etapas o con listas.</p>',
      porque: '<p>Por cada una de las $m$ primeras opciones hay $n$ continuaciones: son $m$ grupos de $n$, es decir $m \\cdot n$. El árbol lo muestra: $m$ ramas, cada una con $n$ ramitas.</p>'
    }),
    ej: [[0, 2], [1, 4], [3, 6]],
    errores: ['Sumar cuando hay que multiplicar.', 'Olvidar que una cifra no puede repetirse cuando así lo dice el problema.', 'Permitir el 0 como primera cifra de un número.', 'Contar dos veces el mismo par en un apretón de manos.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Principio multiplicativo', gen: R => {
        const a = R.int(2, 6), b = R.int(2, 5), c = R.int(1, 4), ans = a * b * c, three = c > 1, ab = a * b;
        const pasos = [
          { t: `Arma el almuerzo por etapas: entrada, plato fuerte${three ? ' y postre' : ''}. Cada etapa es una casilla.`, por: ['¿Por qué pensar en etapas?', 'Cada almuerzo lleva una cosa de cada grupo. Elegir por partes permite contar sin olvidar ni repetir casos.'] },
          { t: `Entrada y plato fuerte: $${a} \\cdot ${b} = ${ab}$ parejas.`, por: ['¿Por qué se multiplica y no se suma?', `Cada una de las $${a}$ entradas se combina con los $${b}$ platos fuertes. Son $${a}$ grupos de $${b}$.`] }
        ];
        if (three) pasos.push({ t: `Agrega el postre: $${ab} \\cdot ${c} = ${ans}$ almuerzos.`, por: ['¿Por qué se vuelve a multiplicar?', `Cada una de las $${ab}$ parejas puede ir con cualquiera de los $${c}$ postres.`] });
        const si = three ? {
          sumaste: { t: `Sumaste las opciones: $${a} + ${b} + ${c}$. Eso sería elegir un solo plato. El almuerzo lleva entrada Y plato Y postre, así que se multiplica.`, paso: 2 },
          sumoPostre: { t: 'Multiplicaste entrada y plato, pero sumaste el postre. El postre también va junto con los otros dos: se multiplica.', paso: 3 },
          sinPostre: { t: `Contaste solo entrada y plato fuerte. Falta multiplicar por los $${c}$ postres.`, paso: 3 }
        } : { sumaste: { t: `Sumaste $${a} + ${b}$. Eso sería elegir solo una entrada o solo un plato. El almuerzo lleva los dos, así que se multiplica.`, paso: 2 } };
        return X(NX(three ? ans : ab, three ? [{ v: a + b + c, mis: 'conteo-suma', e: 'sumaste' }, { v: ab + c, mis: 'conteo-suma', e: 'sumoPostre' }, { v: ab, mis: 'lectura', e: 'sinPostre' }] : [{ v: a + b, mis: 'conteo-suma', e: 'sumaste' }, { v: ab + 1, mis: 'conteo-suma' }, { v: ab * 2, mis: 'lectura' }], { pos: true }), {
          q: `Un menú tiene ${a} entradas, ${b} platos fuertes${three ? ` y ${c} postres` : ''}. Si un almuerzo tiene una entrada, un plato fuerte${three ? ' y un postre' : ''}, ¿cuántos almuerzos distintos se pueden armar?`,
          sol: {
            v: 2, piden: 'Cuántos almuerzos distintos se pueden armar.', metodo: { f: 'principio-multiplicativo', t: 'Las etapas van juntas (entrada Y plato' + (three ? ' Y postre' : '') + '). Por eso las opciones de cada etapa se multiplican.' },
            pasos,
            estrategia: { t: 'Si dudas entre sumar y multiplicar, prueba con números pequeños.', pasos: ['Con $2$ entradas (E1, E2) y $3$ platos (P1, P2, P3) salen E1P1, E1P2, E1P3, E2P1, E2P2 y E2P3.', 'Son $6 = 2 \\cdot 3$ almuerzos, no $2 + 3 = 5$.'], conecta: 'Con tus números pasa lo mismo: cada entrada se combina con todos los platos.' },
            si
          },
          key: `k1${a},${b},${c}`, sy: { e: three ? `${a}*${b}*${c}` : `${a}*${b}` }
        });
      } },
      { d: 2, kind: 'grafica', tipo: 'Diagrama de árbol', gen: R => {
        const L1 = pickN(R, ['Roja', 'Azul', 'Blanca', 'Negra'], R.int(2, 3)), L2 = pickN(R, ['Jean', 'Negro', 'Café'], R.int(2, 3)), L3 = R.int(0, 1) ? ['Tenis', 'Zapatos'] : null;
        const lv = L3 ? [L1, L2, L3] : [L1, L2], ans = lv.reduce((m, l) => m * l.length, 1), n = lv.map(l => l.length), p = n[0] * n[1], sum = n.reduce((s, x) => s + x, 0);
        const pasos = [
          { t: `Cuenta las opciones de cada nivel: $${n[0]}$ camisetas, $${n[1]}$ pantalones${L3 ? ' y $2$ calzados' : ''}.`, por: ['¿Qué es cada nivel del árbol?', 'Cada nivel es una elección. Las ramas que salen de un mismo punto son las opciones de esa elección.'] },
          { t: `De cada camiseta salen $${n[1]}$ ramas: $${n[0]} \\cdot ${n[1]} = ${p}$.`, por: ['¿Por qué se multiplica?', `Cada camiseta se combina con cada pantalón. Son $${n[0]}$ grupos de $${n[1]}$ ramas.`] }
        ];
        if (L3) pasos.push({ t: `De cada una de esas $${p}$ ramas salen $2$: $${p} \\cdot 2 = ${ans}$.`, por: ['¿Por qué otra vez se multiplica?', 'Cada combinación de camiseta y pantalón puede ir con tenis o con zapatos.'] });
        return X(NX(ans, [{ v: sum, mis: 'conteo-suma', e: 'sumaste' }, { v: ans - L1.length, mis: 'calculo' }, { v: ans * 2, mis: 'calculo' }], { pos: true }), {
          q: `El diagrama muestra las formas de elegir camiseta, pantalón${L3 ? ' y calzado' : ''}. ¿Cuántas combinaciones distintas hay?`, fig: { kind: 'arbol', levels: lv, alt: 'Diagrama de árbol de las combinaciones' },
          sol: {
            v: 2, piden: 'Cuántas combinaciones distintas hay: las ramas finales del árbol.', metodo: { f: 'principio-multiplicativo', t: 'Se elige una prenda de cada nivel. Por eso las opciones de los niveles se multiplican.' },
            pasos,
            comp: `Cuenta las puntas del último nivel del árbol: son $${ans}$, una por cada combinación.`,
            si: { sumaste: { t: `Sumaste las opciones de los niveles ($${sum}$). Eso sería elegir una sola prenda. Aquí se elige una de cada nivel, así que se multiplica.`, paso: 2 } }
          },
          key: `k2${lv.map(l => l.join('')).join('|')}`, sy: { e: lv.map(l => l.length).join('*') }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Códigos con y sin repetición', gen: R => {
        const n = R.pick([3, 4]), letters = R.int(0, 1), pool = letters ? R.pick([5, 6, 26]) : 10, rep = R.int(0, 1);
        if (pool === 26 && n === 4) return null;
        const ans = rep ? Math.pow(pool, n) : Array.from({ length: n }, (_, i) => pool - i).reduce((m, x) => m * x, 1);
        const alt = rep ? Array.from({ length: n }, (_, i) => pool - i).reduce((m, x) => m * x, 1) : Math.pow(pool, n);
        const uni = letters ? 'símbolo' : 'dígito', slots = rep ? Array(n).fill(pool) : Array.from({ length: n }, (_, i) => pool - i);
        const lista = slots.slice(0, -1).map(x => `$${x}$`).join(', ') + ` y $${slots[n - 1]}$`, cero = letters ? '' : ' En un código el $0$ sí puede ir primero: 007 es válido.';
        const si = { porPosiciones: { t: `Multiplicaste $${pool}$ opciones por $${n}$ posiciones. Las opciones de las casillas se multiplican entre sí: $${slots.join(' \\cdot ')}$.`, paso: 3 } };
        if (rep) si.quitaste = { t: 'Quitaste una opción en cada casilla. Eso se hace cuando no se puede repetir, y aquí sí se puede.', paso: 2 };
        else si.repetiste = { t: `Dejaste $${pool}$ opciones en todas las casillas. Pero no se puede repetir: lo usado en una casilla ya no está para la siguiente.`, paso: 2 };
        return X(NX(ans, [{ v: alt, mis: 'lectura', e: rep ? 'quitaste' : 'repetiste' }, { v: pool * n, mis: 'conteo-suma', e: 'porPosiciones' }, { v: pool + n, mis: 'conteo-suma' }], { pos: true }), {
          q: `¿Cuántos códigos de ${n} ${letters ? 'símbolos' : 'dígitos'} se pueden formar con ${letters ? `${pool} símbolos distintos` : 'los dígitos del 0 al 9'}, ${rep ? 'si se pueden repetir' : 'sin repetir ninguno'}?`,
          sol: {
            v: 2, piden: 'Cuántos códigos distintos se pueden formar.', metodo: { f: 'principio-multiplicativo', t: 'Una casilla por posición. Se anota cuántas opciones tiene cada una y se multiplican.' },
            pasos: [
              { t: `Dibuja $${n}$ casillas, una por cada posición del código.`, por: ['¿Por qué una casilla por posición?', `Cada posición se llena con un ${uni}. Contar las opciones de cada casilla ordena el conteo.`] },
              rep ? { t: `Cada casilla tiene $${pool}$ opciones.`, por: ['¿Por qué todas tienen las mismas opciones?', `Se pueden repetir: usar un ${uni} en una casilla no lo gasta.` + cero] }
                : { t: `Las casillas tienen ${lista} opciones.`, por: ['¿Por qué cada casilla tiene una opción menos?', `No se puede repetir. El ${uni} usado en una casilla ya no está para las siguientes.` + cero] },
              { t: `Multiplica las casillas: $${slots.join(' \\cdot ')} = ${ans}$.`, por: ['¿Por qué se multiplica?', 'Se llenan todas las posiciones: una Y otra. Cada opción de una casilla se combina con todas las de las demás.'] }
            ],
            estrategia: rep
              ? { t: 'Para ver por qué se multiplica, prueba con $2$ posiciones y $3$ símbolos: A, B y C.', pasos: ['Salen AA, AB, AC, BA, BB, BC, CA, CB y CC.', 'Son $9 = 3 \\cdot 3$ códigos.'], conecta: `Con tus números es lo mismo: $${pool}$ opciones en cada una de las $${n}$ posiciones.` }
              : { t: 'Para ver por qué se quita una opción, prueba con $2$ posiciones y $3$ símbolos: A, B y C.', pasos: ['Sin repetir salen AB, AC, BA, BC, CA y CB.', 'Son $6 = 3 \\cdot 2$ códigos: la segunda posición tiene una opción menos.'], conecta: `Con tus números: $${pool}$ opciones en la primera posición y una menos en cada siguiente.` },
            si
          },
          key: `k3${n},${pool},${rep}`, sy: { e: rep ? `${pool}**${n}` : `ff(${pool},${n})` }
        });
      } },
      { d: 3, kind: 'pasos', tipo: 'Números con condiciones', gen: R => {
        const k = R.int(0, 2);
        if (k === 0) return X(NX(328, [{ v: 256, mis: 'lectura', e: 'soloPares' }, { v: 320, mis: 'lectura', e: 'sinCasos' }, { v: 360, mis: 'lectura', e: 'primeroInicio' }, { v: 450, mis: 'lectura', e: 'conRepetir' }], { pos: true }), { q: '¿Cuántos números pares de tres cifras distintas hay?',
          sol: {
            v: 2, piden: 'Cuántos números de $3$ cifras son pares y no repiten ninguna cifra.', metodo: { f: 'principio-aditivo', t: 'Separa en casos y cuenta cada uno con casillas. Empieza por la casilla con más condiciones: la última, que debe ser par.' },
            pasos: [
              { t: 'Separa en dos casos según la última cifra: $0$, o bien $2$, $4$, $6$ u $8$.', por: ['¿Por qué separar en casos?', 'El $0$ no puede ir primero. Si el $0$ está al final, la primera cifra tiene más opciones. Por eso cada caso se cuenta aparte.'] },
              { t: 'Caso 1, termina en $0$: la primera cifra tiene $9$ opciones y la del medio $8$. Son $9 \\cdot 8 = 72$.', por: ['¿Por qué $9$ y luego $8$?', 'El $0$ ya está al final, así que la primera cifra va del $1$ al $9$: son $9$. La del medio no repite las dos usadas: $10 - 2 = 8$.'] },
              { t: 'Caso 2, termina en $2$, $4$, $6$ u $8$: $4$ opciones al final, $8$ al inicio y $8$ en medio. Son $4 \\cdot 8 \\cdot 8 = 256$.', por: ['¿Por qué la primera cifra tiene $8$ opciones y no $9$?', 'No puede ser $0$ ni la cifra par del final: $10 - 2 = 8$. La del medio sí puede ser $0$, pero no repite las otras dos.'] },
              { t: 'Suma los dos casos: $72 + 256 = 328$.', por: ['¿Por qué aquí se suma y no se multiplica?', 'Un número termina en $0$ o en otra cifra par, no en las dos. Los casos que no se mezclan se suman.'] }
            ],
            comp: 'Estima: hay $9 \\cdot 9 \\cdot 8 = 648$ números de $3$ cifras distintas (la primera sin $0$). Cerca de la mitad son pares: $648 \\div 2 = 324$, muy cerca de $328$.',
            si: {
              soloPares: { t: 'Contaste solo los que terminan en $2$, $4$, $6$ u $8$. Faltan los $72$ que terminan en $0$.', paso: 4 },
              sinCasos: { t: 'Pusiste $5$ opciones al final y $8$ al inicio en todos los casos: $5 \\cdot 8 \\cdot 8$. Pero si el final es $0$, la primera cifra tiene $9$ opciones. Por eso se separa en casos.', paso: 1 },
              primeroInicio: { t: 'Llenaste primero la cifra inicial ($9$ opciones) y dejaste $5$ pares para el final: $9 \\cdot 8 \\cdot 5$. Pero si la inicial es par, al final quedan menos pares. Empieza por la casilla con más condiciones.', paso: 1 },
              conRepetir: { t: 'Contaste como si las cifras se pudieran repetir: $9 \\cdot 10 \\cdot 5$. El enunciado pide cifras distintas.', paso: 2 }
            }
          }, key: 'k4a' + R.int(0, 9), sy: { e: 'len([n for n in range(100,1000) if n%2==0 and len(set(str(n)))==3])' } });
        if (k === 1) {
          const d = R.pick([[1, 2, 3, 4], [1, 2, 3, 4, 5], [2, 3, 5, 7]]), m = d.length, ans = m * (m - 1) * (m - 2), rest = d.slice(1), lista = [];
          rest.forEach(x => rest.forEach(y => { if (x !== y) lista.push('' + d[0] + x + y); }));
          return X(NX(ans, [{ v: Math.pow(m, 3), mis: 'lectura', e: 'conRepetir' }, { v: m * 3, mis: 'conteo-suma', e: 'porPosiciones' }, { v: ans / 6, mis: 'lectura' }], { pos: true }), { q: `¿Cuántos números de tres cifras distintas se pueden formar con los dígitos ${d.join(', ').replace(/, (\d)$/, ' y $1')}?`,
            sol: {
              v: 2, piden: 'Cuántos números de $3$ cifras distintas salen con esos dígitos.', metodo: { f: 'principio-multiplicativo', t: 'Una casilla por cifra. Como no se repiten, cada casilla tiene una opción menos que la anterior.' },
              pasos: [
                { t: 'Usa tres casillas: centenas, decenas y unidades.', por: ['¿Por qué tres casillas?', 'El número tiene tres cifras. Cada casilla es una posición que hay que llenar.'] },
                { t: `Centenas: $${m}$ opciones. Decenas: $${m - 1}$. Unidades: $${m - 2}$.`, por: ['¿Por qué una opción menos cada vez?', 'Las cifras deben ser distintas. La cifra usada en una casilla ya no se puede usar en las siguientes.'] },
                { t: `Multiplica: $${m} \\cdot ${m - 1} \\cdot ${m - 2} = ${ans}$.`, por: ['¿Por qué se multiplica?', 'Cada opción de las centenas se combina con cada opción de las decenas, y así. Son elecciones que van juntas.'] }
              ],
              estrategia: { t: 'Si no recuerdas el método, haz una lista ordenada.', pasos: [`Los que empiezan con ${d[0]}: ${lista.join(', ')}. Son $${lista.length}$.`], conecta: `Cada uno de los $${m}$ dígitos puede ir primero: $${m} \\cdot ${lista.length} = ${ans}$.` },
              si: {
                conRepetir: { t: `Pusiste $${m}$ opciones en cada casilla. Eso permite repetir cifras, como en ${d[0]}${d[0]}${d[0]}. Aquí deben ser distintas.`, paso: 2 },
                porPosiciones: { t: `Multiplicaste $${m}$ dígitos por $3$ posiciones. Las opciones de cada casilla se multiplican entre sí, no por el número de casillas.`, paso: 3 }
              }
            }, key: `k4b${d}`, sy: { e: `ff(${m},3)` } });
        }
        const m = R.int(4, 7), ans = m * (m - 1) / 2, P = m * (m - 1);
        return X(NX(ans, [{ v: P, mis: 'lectura', e: 'dosVeces' }, { v: m * m, mis: 'lectura' }, { v: m + (m - 1), mis: 'conteo-suma' }], { pos: true }), { q: `En una reunión hay ${m} personas y cada una saluda con un apretón de manos a cada una de las demás una sola vez. ¿Cuántos apretones hay?`,
          sol: {
            v: 2, piden: 'Cuántos apretones de manos hay en total.', metodo: { f: 'contar-pares', t: 'Cuenta los saludos de cada persona y divide para $2$, porque cada apretón une a dos personas.' },
            pasos: [
              { t: `Cada persona saluda a las otras $${m - 1}$.`, por: [`¿Por qué $${m - 1}$ y no $${m}$?`, 'Nadie se saluda a sí mismo. Cada persona saluda a todas menos a ella.'] },
              { t: `Junta los saludos de todos: $${m} \\cdot ${m - 1} = ${P}$.`, por: ['¿Por qué se multiplica?', `Son $${m}$ personas y cada una da $${m - 1}$ saludos: $${m}$ grupos de $${m - 1}$.`] },
              { t: `Divide para $2$: $${P} \\div 2 = ${ans}$.`, por: ['¿Por qué se divide para $2$?', 'El saludo de Ana con Beto es el mismo que el de Beto con Ana. En la multiplicación cada apretón se contó dos veces.'] }
            ],
            comp: `Cuenta en orden: la primera saluda a $${m - 1}$, la segunda a $${m - 2}$ nuevas, y así: $${Array.from({ length: m - 1 }, (_, i) => m - 1 - i).join(' + ')} = ${ans}$.`,
            si: { dosVeces: { t: 'Contaste cada apretón dos veces, una por cada persona del par. Un apretón entre dos personas es uno solo.', paso: 3 } }
          }, key: `k4c${m}`, sy: { e: `${m}*${m - 1}/2` } });
      } },
      { d: 1, kind: 'concepto', tipo: '¿Sumar o multiplicar?', gen: CV([
        R => { const a = R.int(3, 8), b = R.int(2, 7); return { q: `En una librería hay ${a} novelas y ${b} libros de cuentos distintos. Quieres llevar UN solo libro, novela o cuento. ¿Cuántas opciones tienes?`, ok: `$${a + b}$`, wr: [{ t: `$${a * b}$`, mis: 'conteo-suma', e: 'multiplicaste' }, `$${a}$`, `$${a + b - 1}$`, `$${2 * (a + b)}$`],
          s: { v: 2, tipo: 'concepto', piden: 'Cuántas opciones hay para llevar un solo libro.', metodo: { f: 'principio-aditivo', t: 'Es una cosa U otra, y los grupos no se mezclan. Por eso las opciones se suman.' },
            pasos: [
              { t: 'Llevas UN solo libro: o es novela, o es cuento.', por: ['¿Por qué importa que sea uno solo?', 'No armas una pareja de novela y cuento. Cada opción es un libro, y los dos grupos no se mezclan.'] },
              { t: `Junta las opciones: $${a} + ${b} = ${a + b}$.`, por: ['¿Por qué se suma y no se multiplica?', 'Multiplicar cuenta parejas, y aquí no hay parejas. Elegir una cosa U otra se suma.'] }
            ],
            si: { multiplicaste: { t: 'Multiplicaste, como si llevaras una novela Y un cuento. Pero llevas un solo libro: las opciones se suman.', paso: 2 } } }, k: `s1${a},${b}` }; },
        R => { const a = R.int(3, 8), b = R.int(2, 7); return { q: `Tienes ${a} camisetas y ${b} gorras. Quieres llevar una camiseta Y una gorra. ¿Cuántas combinaciones hay?`, ok: `$${a * b}$`, wr: [{ t: `$${a + b}$`, mis: 'conteo-suma', e: 'sumaste' }, `$${a * b - 1}$`, `$${a}$`, `$${a * b * 2}$`],
          s: { v: 2, tipo: 'concepto', piden: 'Cuántas combinaciones de camiseta y gorra hay.', metodo: { f: 'principio-multiplicativo', t: 'Son dos elecciones que van juntas. Por eso las opciones se multiplican.' },
            pasos: [
              { t: 'Llevas una camiseta Y una gorra: son dos elecciones juntas.', por: ['¿Cómo se sabe que van juntas?', 'Cada combinación tiene las dos prendas. Primero eliges la camiseta y después la gorra.'] },
              { t: `Por cada camiseta hay $${b}$ gorras: $${a} \\cdot ${b} = ${a * b}$.`, por: ['¿Por qué se multiplica?', `Cada una de las $${a}$ camisetas se combina con cada una de las $${b}$ gorras. Son $${a}$ grupos de $${b}$.`] }
            ],
            si: { sumaste: { t: 'Sumaste, como si eligieras una camiseta O una gorra. Pero llevas las dos: las elecciones se multiplican.', paso: 2 } } }, k: `s2${a},${b}` }; }
      ]) }
    ]
  };

  // =====================================================================================
  // UNIDAD 2 · Expresiones algebraicas
  // =====================================================================================
  Object.assign(MIS, {
    'ruffini-signo': { tipo: 'signo', t: 'Usar en Ruffini el número con el signo equivocado', exp: 'Para dividir para $(x - a)$ se usa $a$; para $(x + 3)$ se usa $-3$. El residuo es $P(a)$ (teorema del residuo).' },
    'fact-incompleta': { tipo: 'procedimiento', t: 'Dejar la factorización incompleta', exp: 'Después de sacar el factor común, revisa si lo que queda se puede factorizar otra vez: $2x^3 - 18x = 2x(x^2 - 9) = 2x(x - 3)(x + 3)$.' },
    'dominio-frac': { tipo: 'conceptual', t: 'Olvidar los valores que anulan el denominador', exp: 'Una fracción algebraica no existe donde el denominador vale 0. Esas restricciones se miran ANTES de simplificar.' },
    'op-definida': { tipo: 'lectura', t: 'Aplicar la operación definida con el orden cambiado', exp: 'En $a \\star b = 2a - b$, el primer número que aparece ocupa el lugar de $a$. Cambiar el orden cambia el resultado.' },
    'progresion': { tipo: 'procedimiento', t: 'Confundir la diferencia con la razón en una sucesión', exp: 'Aritmética: se SUMA la misma diferencia $d$; $a_n = a_1 + (n - 1)d$. Geométrica: se MULTIPLICA por la misma razón $r$; $a_n = a_1 r^{n-1}$.' }
  });
  const PYp = (cs, v) => { v = v || 'x'; const n = cs.length - 1; return cs.map((c, i) => `(${typeof c === 'object' ? `Rational(${c.n},${c.d})` : c})*${v}**${n - i}`).join('+'); };
  const pmul = (p, q) => { const r = Array(p.length + q.length - 1).fill(0); p.forEach((a, i) => q.forEach((b, j) => { r[i + j] += a * b; })); return r; };
  const pval = (cs, x) => cs.reduce((s, c) => s * x + c, 0);
  const lf = (a, b) => (a === 1 ? 'x' : a === -1 ? '-x' : a + 'x') + (b ? (b > 0 ? ' + ' + b : ' - ' + (-b)) : '');   // ax + b
  const LF = (a, b) => `(${lf(a, b)})`;
  // Reemplaza a y b en la regla de una operación definida, con · explícito y paréntesis en los negativos.
  const SB = (t, a, b) => { const v = z => (typeof z === 'number' ? P_(z) : z); return t.replace(/(\d)([ab])/g, '$1 \\cdot $2').replace(/ab/g, 'a \\cdot b').replace(/\)\(/g, ') \\cdot (').replace(/a/g, v(a)).replace(/b/g, v(b)); };

  // ---------- 2.1 Lenguaje algebraico y operaciones definidas ----------
  const OPS = [
    { s: '\\star', f: (a, b) => 2 * a - b, t: '2a - b', py: '2*a-b', w: 'el doble del primero, menos el segundo' },
    { s: '\\star', f: (a, b) => a * b - a, t: 'ab - a', py: 'a*b-a', w: 'el primero por el segundo, menos el primero' },
    { s: '\\diamond', f: (a, b) => a * a - 3 * b, t: 'a^2 - 3b', py: 'a**2-3*b', w: 'el cuadrado del primero, menos el triple del segundo' },
    { s: '\\diamond', f: (a, b) => a + b * b, t: 'a + b^2', py: 'a+b**2', w: 'el primero, más el cuadrado del segundo' },
    { s: '\\otimes', f: (a, b) => 3 * a + 2 * b - 1, t: '3a + 2b - 1', py: '3*a+2*b-1', w: 'el triple del primero, más el doble del segundo, menos 1' },
    { s: '\\otimes', f: (a, b) => (a - b) * (a + b), t: '(a - b)(a + b)', py: '(a-b)*(a+b)', w: 'la resta de los dos por su suma' }
  ];
  C.mt21 = {
    objetivo: ['Traducir enunciados a expresiones y ecuaciones', 'Reducir términos semejantes y quitar paréntesis', 'Evaluar operaciones definidas como $a \\star b = 2a - b$'],
    teoria: BOARD({
      idea: '<p>El álgebra es aritmética con letras. Una «operación definida» es una regla nueva que el enunciado inventa: solo hay que reemplazar con cuidado.</p>',
      regla: 'Términos semejantes: misma letra con el mismo exponente; se suman sus coeficientes: $5x^2 - 2x^2 = 3x^2$. Operación definida: si $a \\star b = 2a - b$, entonces $4 \\star (-1) = 2(4) - (-1) = 9$.',
      si: '<p>Para plantear problemas («el doble de», «excede en», «la suma de dos consecutivos») y en las preguntas de razonamiento de la PAA.</p>',
      no: '<p>No sumes términos que no son semejantes: $3x + 2y$ no se junta. En una operación definida no cambies el orden: $a \\star b$ no tiene por qué ser igual a $b \\star a$.</p>',
      porque: '<p>Reducir términos semejantes es la propiedad distributiva al revés: $5x^2 - 2x^2 = (5 - 2)x^2$. Una operación definida es una función de dos entradas: cada lugar tiene su papel.</p>'
    }),
    ej: [[0, 3], [4, 7], [5, 2]],
    errores: ['Cambiar el orden en una operación definida.', '$-2(x - 4) = -2x - 8$ ✗ (es $-2x + 8$).', 'Juntar $3x + 2x^2$ como $5x^3$.', '«$a$ excede a $b$ en 5» es $a = b + 5$, no $b = a + 5$.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Operación definida', micro: 'signos', gen: R => {
        const op = R.pick(OPS), a = R.int(-6, 7), b = R.int(-6, 7), ans = op.f(a, b);
        if (op.f(a, b) === op.f(b, a)) return null;
        const neg = a < 0 || b < 0, menos = op.t === '2a - b' && b < 0, sb = SB(op.t, a, b);
        const si = { orden: { t: `Pusiste $${b}$ en el lugar de $a$ y $${a}$ en el de $b$. El número de la izquierda del símbolo va siempre en $a$.`, paso: 1 } };
        if (menos) si.menosNeg = { t: `Al restar $${P_(b)}$ quitaste el paréntesis sin cambiar el signo. Restar un negativo es sumar: $-${P_(b)} = +${-b}$.`, paso: 3 };
        return X(NX(ans, [{ v: op.f(b, a), mis: 'op-definida', e: 'orden' }, { v: ans + 2 * (b < 0 ? b : -b), mis: 'signo', e: menos ? 'menosNeg' : null }, { v: -ans, mis: 'signo' }]), {
          q: `Se define $a ${op.s} b = ${op.t}$. Calcula $${P_(a)} ${op.s} ${P_(b)}$.`,
          sol: {
            v: 2, piden: `El resultado de $${P_(a)} ${op.s} ${P_(b)}$ con la regla nueva.`, metodo: { f: 'operacion-definida', t: 'La regla dice qué hacer con el primer número ($a$) y con el segundo ($b$). Solo hay que reemplazar.' },
            pasos: [
              { t: `Identifica los lugares: $a = ${a}$ y $b = ${b}$.`, por: ['¿Cómo se sabe cuál es $a$ y cuál es $b$?', `En $a ${op.s} b$, el número de la izquierda del símbolo ocupa el lugar de $a$. El de la derecha, el de $b$.`] },
              { t: `Reemplaza en la regla $${op.t}$: queda $${sb}$.`, por: neg ? ['¿Por qué los negativos van entre paréntesis?', 'Cada número reemplaza a una letra completa. El paréntesis evita mezclar su signo con el de la operación.'] : ['¿Qué significa reemplazar?', 'Cada letra se cambia por su número. Todo lo demás de la regla queda igual.'] },
              { t: `Calcula: $${sb} = ${ans}$.`, por: ['¿En qué orden se calcula?', 'Primero las potencias, después las multiplicaciones y al final las sumas y restas.'] }
            ],
            comp: `Lee la regla en palabras: «${op.w}». Con $${a}$ como primero y $${b}$ como segundo da $${ans}$.`,
            si
          },
          key: `o1${op.t},${a},${b}`, sy: { e: `(lambda a,b: ${op.py})(${a},${b})` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Operación definida dos veces', micro: 'signos', gen: R => {
        const op = R.pick(OPS.filter(o => /star|otimes/.test(o.s))), a = R.int(-4, 5), b = R.int(-3, 4), c = R.int(-3, 4), m = op.f(a, b), ans = op.f(m, c);
        if (Math.abs(ans) > 200 || ans === op.f(a, op.f(b, c))) return null;
        return X(NX(ans, [{ v: op.f(a, op.f(b, c)), mis: 'jerarquia', e: 'alReves' }, { v: op.f(c, m), mis: 'op-definida', e: 'ordenSegunda' }, { v: m, mis: 'lectura', e: 'soloParentesis' }]), {
          q: `Se define $a ${op.s} b = ${op.t}$. Calcula $(${a} ${op.s} ${P_(b)}) ${op.s} ${P_(c)}$.`,
          sol: {
            v: 2, piden: 'El resultado final, después de usar la regla dos veces.', metodo: { f: 'operacion-definida', t: 'Se usa la regla dos veces. El resultado de la primera entra como número en la segunda.' },
            pasos: [
              { t: `Primero el paréntesis: $${a} ${op.s} ${P_(b)} = ${SB(op.t, a, b)} = ${m}$.`, por: ['¿Por qué se empieza por el paréntesis?', 'Lo que está entre paréntesis se calcula antes que todo. Su resultado es un solo número.'] },
              { t: `Ese resultado ocupa el lugar de $a$: calcula $${P_(m)} ${op.s} ${P_(c)}$.`, por: ['¿Por qué va en el lugar de $a$?', 'El paréntesis está a la izquierda del símbolo. Lo de la izquierda siempre ocupa el lugar de $a$.'] },
              { t: `Calcula: $${SB(op.t, m, c)} = ${ans}$.`, por: ['¿Se usa la misma regla?', 'Sí. La regla es la misma; solo cambian los números que entran.'] }
            ],
            comp: `Lee la regla en palabras: «${op.w}». Con $${m}$ como primero y $${c}$ como segundo da $${ans}$.`,
            si: {
              alReves: { t: `Calculaste primero $${b} ${op.s} ${P_(c)}$. Pero el paréntesis encierra $${a} ${op.s} ${P_(b)}$: eso va primero.`, paso: 1 },
              ordenSegunda: { t: `En la segunda vuelta pusiste $${c}$ en el lugar de $a$. El resultado del paréntesis está a la izquierda: va en $a$.`, paso: 2 },
              soloParentesis: { t: `Te detuviste en el paréntesis. Falta usar la regla otra vez con $${P_(c)}$.`, paso: 3 }
            }
          },
          key: `o2${op.t},${a},${b},${c}`, sy: { e: `(lambda f: f(f(${a},${b}),${c}))(lambda a,b: ${op.py})` }
        });
      } },
      { d: 2, kind: 'concepto', tipo: 'Traducir a una ecuación', gen: CV([
        R => { const k = R.int(2, 4), m = R.int(2, 9), w = ['doble', 'triple', 'cuádruple'][k - 2]; return { q: `La edad de Ana ($a$) es el ${w} de la edad de Luis ($l$) disminuida en ${m} años. ¿Qué ecuación lo representa?`, ok: `$a = ${k}l - ${m}$`, wr: [{ t: `$a = ${k}(l - ${m})$`, mis: 'lectura' }, { t: `$l = ${k}a - ${m}$`, mis: 'orden', e: 'letras' }, `$a - ${m} = ${k}l$`, `$${k}a = l - ${m}$`],
          s: { v: 2, tipo: 'concepto', piden: 'La ecuación que dice lo mismo que la frase.', metodo: { f: 'lenguaje-algebraico', t: 'Traduce la frase por partes, en el orden en que aparece. Cada parte se vuelve una operación.' },
            pasos: [
              { t: 'La frase habla de la edad de Ana: la ecuación empieza con $a =$.', por: ['¿Cómo se sabe qué va a la izquierda?', '«La edad de Ana es…» dice qué es igual a qué. Lo que viene después de «es» va al otro lado del igual.'] },
              { t: `«El ${w} de la edad de Luis» es $${k}l$.`, por: [`¿Por qué $${k}l$?`, `El ${w} es $${k}$ veces. $${k}$ veces la edad de Luis se escribe $${k} \\cdot l$, o $${k}l$.`] },
              { t: `«Disminuida en ${m} años» resta $${m}$: queda $a = ${k}l - ${m}$.`, por: ['¿Qué operación es «disminuida en»?', `Disminuir es quitar. Por eso se resta $${m}$.`] }
            ],
            si: { letras: { t: 'Cambiaste las letras de lugar. La frase dice cómo es la edad de Ana, así que $a$ va sola a la izquierda.', paso: 1 } } }, k: `q1${k},${m}` }; },
        R => { const s = R.int(21, 99); return { q: `La suma de tres números enteros consecutivos es ${s}. Si $n$ es el menor, ¿qué ecuación lo representa?`, ok: `$n + (n + 1) + (n + 2) = ${s}$`, wr: [{ t: `$n + n + n = ${s}$`, e: 'mismo' }, { t: `$n(n + 1)(n + 2) = ${s}$`, e: 'producto' }, { t: `$n + 2n + 3n = ${s}$`, mis: 'lectura', e: 'doble' }, `$(n - 1) + n + (n + 2) = ${s}$`],
          s: { v: 2, tipo: 'concepto', piden: 'La ecuación de la suma de tres consecutivos.', metodo: { f: 'lenguaje-algebraico', t: 'Escribe cada número con la letra $n$ y después traduce «la suma» con signos $+$.' },
            pasos: [
              { t: 'Si el menor es $n$, los siguientes son $n + 1$ y $n + 2$.', por: ['¿Por qué se suma $1$ cada vez?', 'Los enteros consecutivos van uno tras otro, como $7$, $8$ y $9$. Cada uno es el anterior más $1$.'] },
              { t: `«La suma» los une con $+$: $n + (n + 1) + (n + 2) = ${s}$.`, por: ['¿Por qué no se multiplican?', 'La palabra «suma» pide sumar. Multiplicar sería «el producto».'] }
            ],
            si: {
              mismo: { t: 'Escribiste el mismo número tres veces. Los consecutivos son distintos: cada uno es el anterior más $1$.', paso: 1 },
              producto: { t: 'Multiplicaste los tres números. El enunciado dice «la suma».', paso: 2 },
              doble: { t: 'Escribiste $2n$ y $3n$, que son el doble y el triple de $n$. El siguiente de $n$ es $n + 1$.', paso: 1 }
            } }, k: `q2${s}` }; },
        R => { const m = R.int(3, 15); return { q: `Pedro tiene $p$ dólares y María tiene $m$ dólares. Pedro tiene ${m} dólares más que María. ¿Qué ecuación es correcta?`, ok: `$p = m + ${m}$`, wr: [{ t: `$m = p + ${m}$`, mis: 'orden', e: 'alReves' }, `$p + m = ${m}$`, { t: `$p = ${m}m$`, e: 'veces' }, { t: `$m - p = ${m}$`, e: 'alReves' }],
          s: { v: 2, tipo: 'concepto', piden: 'La ecuación que dice que Pedro tiene más que María.', metodo: { f: 'lenguaje-algebraico', t: 'Fíjate quién tiene más. Al que tiene menos se le suma la diferencia para igualar al otro.' },
            pasos: [
              { t: 'Pedro tiene más, así que $p$ es la cantidad mayor.', por: ['¿Para qué fijarse en quién tiene más?', 'Así sabes a qué lado va la suma. El que tiene menos necesita que le sumen para llegar al otro.'] },
              { t: `A lo de María súmale $${m}$: $p = m + ${m}$.`, por: ['¿Cómo se comprueba?', `Prueba con números. Si María tiene $10$, Pedro tiene $10 + ${m} = ${10 + m}$. Pedro queda con más.`] }
            ],
            si: {
              alReves: { t: `Esa ecuación dice que María tiene más. Pero el que tiene más es Pedro: a lo de María se le suma $${m}$.`, paso: 1 },
              veces: { t: `$${m}m$ significa ${m} veces lo de María. «${m} dólares más» es sumar $${m}$, no multiplicar.`, paso: 2 }
            } }, k: `q3${m}` }; }
      ]) },
      { d: 2, kind: 'problema', tipo: 'Valor numérico con dos variables', micro: 'signos', gen: R => {
        const a = R.int(-4, 4), b = R.int(-3, 5), x = nz(R, -3, 3), y = nz(R, -3, 3);
        if (!a || !b) return null;
        const ans = F(a * x * x - b * x * y, x - y || 1);
        if (x === y) return null;
        const N = a * x * x - b * x * y, D = x - y, sg = b > 0 ? '-' : '+', B = Math.abs(b), I = a * x - b * y;
        const si = { denAlReves: { t: `Restaste al revés en el denominador. Es $x - y$: $${x} - ${P_(y)} = ${D}$.`, paso: 3 }, signoXY: { t: `Revisa el signo del término con $xy$: $${sg} ${B} \\cdot ${P_(x)} \\cdot ${P_(y)} = ${-b * x * y}$.`, paso: 2 } };
        if (x < 0) si.cuadradoNeg = { t: `Calculaste $${P_(x)}^2$ como negativo. Un negativo al cuadrado es positivo: $${P_(x)}^2 = ${x * x}$.`, paso: 2 };
        return X(NX(ans, [{ v: F(-a * x * x - b * x * y, x - y), mis: 'signo-sust', e: x < 0 ? 'cuadradoNeg' : null }, { v: F(a * x * x - b * x * y, y - x), mis: 'orden', e: 'denAlReves' }, { v: F(a * x * x + b * x * y, x - y), mis: 'signo', e: 'signoXY' }], { forma: 'simplificada' }), {
          q: `Calcula el valor de $\\dfrac{${a === 1 ? '' : a === -1 ? '-' : a}x^2 ${b > 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}xy}{x - y}$ para $x = ${x}$ e $y = ${y}$.`,
          sol: {
            v: 2, piden: 'El valor de la fracción cuando $x$ y $y$ toman esos números.', metodo: { f: 'valor-numerico', t: 'Reemplaza cada letra por su número, con paréntesis. Resuelve arriba y abajo por separado y al final divide.' },
            pasos: [
              { t: `Reemplaza con paréntesis: $x = ${x}$ y $y = ${y}$.`, por: ['¿Por qué con paréntesis?', 'Así el signo del número no se mezcla con el de la operación. Por ejemplo, $(-2)^2 = 4$, pero $-2^2 = -4$.'] },
              { t: `Numerador: $${a} \\cdot ${P_(x)}^2 ${sg} ${B} \\cdot ${P_(x)} \\cdot ${P_(y)} = ${a * x * x} ${pm(-b * x * y)} = ${N}$.`, por: ['¿Qué se calcula primero?', `La potencia: $${P_(x)}^2 = ${x * x}$. Después las multiplicaciones, y al final la suma o la resta.`] },
              { t: `Denominador: $${x} - ${P_(y)} = ${D}$.`, por: ['¿Por qué se calcula aparte?', 'La raya de fracción agrupa todo lo de arriba y todo lo de abajo. Cada parte se resuelve completa antes de dividir.'] },
              { t: `Divide${isInt(ans) ? '' : ' y simplifica'}: $\\dfrac{${N}}{${D}} = ${fr(ans)}$.`, por: isInt(ans) ? ['¿Cómo se divide con signos?', 'Signos iguales dan positivo; signos distintos, negativo.'] : ['¿Por qué simplificar?', 'Las opciones están simplificadas. Se dividen arriba y abajo para el mismo número hasta que no se pueda más.'] }
            ],
            comp: `Otra forma para el numerador: saca $x$ de factor común. $${P_(x)} \\cdot (${a * x} ${pm(-b * y)}) = ${P_(x)} \\cdot ${P_(I)} = ${N}$.`,
            si
          },
          key: `o4${a},${b},${x},${y}`, sy: { e: `Rational(${a}*(${x})**2-${b}*(${x})*(${y}),${x}-(${y}))` }
        });
      } },
      { d: 3, kind: 'pasos', tipo: 'Ecuación con operación definida', micro: 'lineal', gen: R => {
        const op = R.pick(OPS.filter(o => !/\^2|\(a - b\)/.test(o.t))), b = R.int(-5, 6), x = R.int(-6, 8), ans = op.f(x, b);
        const coef = op.f(1, b) - op.f(0, b);
        if (!coef) return null;
        const k0 = op.f(0, b), cx = (coef === 1 ? '' : coef === -1 ? '-' : coef) + 'x', r = ans - k0;
        const pasos = [
          { t: `Aplica la regla con $x$ en el lugar de $a$: $${SB(op.t, 'x', b)} = ${ans}$.`, por: ['¿Por qué $x$ va en el lugar de $a$?', `En $x ${op.s} ${P_(b)}$, la $x$ está a la izquierda del símbolo. Lo de la izquierda ocupa el lugar de $a$.`] },
          { t: `Reduce: $${cx}${k0 ? ' ' + pm(k0) : ''} = ${ans}$.`, por: ['¿Cómo se reduce?', 'Multiplica los números que ya se pueden multiplicar. Junta los términos con $x$ y junta los números sueltos.'] }
        ];
        const si = { aplicaste: { t: `Calculaste $${P_(ans)} ${op.s} ${P_(b)}$. Pero $${ans}$ es el resultado, no lo que entra. Lo que se busca es la $x$.`, paso: 1 } };
        if (k0) {
          pasos.push({ t: `${k0 > 0 ? 'Resta' : 'Suma'} $${Math.abs(k0)}$ en los dos lados: $${cx} = ${r}$.`, por: ['¿Por qué en los dos lados?', 'Una ecuación es una balanza. Si haces lo mismo en los dos lados, sigue en equilibrio.'] });
          si.signoPasar = { t: `Pasaste el $${k0}$ al otro lado sin cambiarle el signo. Para quitarlo se hace la operación contraria en los dos lados.`, paso: 3 };
          si.olvidaste = { t: `Dividiste $${ans}$ para $${coef}$ sin quitar antes el número suelto $${k0}$. Primero se quita ese número.`, paso: 3 };
        }
        if (coef !== 1) pasos.push({ t: `Divide para $${coef}$ en los dos lados: $x = ${r} \\div ${P_(coef)} = ${x}$.`, por: ['¿Por qué se divide?', `$${cx}$ significa $${coef}$ por $x$. Dividir deshace esa multiplicación.`] });
        return X(NX(x, [{ v: F(ans + op.f(0, b), coef), mis: 'signo', e: k0 ? 'signoPasar' : null }, { v: F(ans, coef), mis: 'calculo', e: k0 ? 'olvidaste' : null }, { v: op.f(ans, b), mis: 'lectura', e: 'aplicaste' }], { lhs: 'x' }), {
          q: `Se define $a ${op.s} b = ${op.t}$. Si $x ${op.s} ${P_(b)} = ${ans}$, ¿cuánto vale $x$?`,
          sol: {
            v: 2, piden: 'El valor de $x$.', metodo: { f: 'operacion-definida', t: 'La regla convierte el enunciado en una ecuación de primer grado. Después se despeja $x$.' },
            pasos,
            comp: `Reemplaza en el enunciado: $${P_(x)} ${op.s} ${P_(b)} = ${SB(op.t, x, b)} = ${ans}$ ✓`,
            si
          },
          key: `o5${op.t},${b},${x}`, sy: { e: `solve(Eq((lambda a,b: ${op.py})(x,${b}),${ans}),x)[0]` }
        });
      } },
      { d: 1, kind: 'concepto', tipo: 'Reducir términos semejantes', micro: 'signos', gen: R => {
        const a = R.int(2, 9), b = R.int(2, 5), c = R.int(1, 9), d = R.int(1, 6), A = a - b, B = b * c + d;
        const ok = $(poly([A, B])), wr = [{ t: $(poly([A, -b * c + d])), mis: 'menos-parentesis', e: 'signo' }, { t: $(poly([a + b, -b * c + d])), mis: 'menos-parentesis' }, { t: $(poly([A, c + d])), e: 'soloX' }, $(poly([A - 1, B]))].filter(w => (w.t || w) !== ok);
        return X(CON(R, ok, wr), { q: `Simplifica: $${a}x - ${b}(x - ${c}) + ${d}$.`, kind: 'problema',
          sol: {
            v: 2, piden: 'La expresión más corta que vale lo mismo.', metodo: { f: 'terminos-semejantes', t: 'Primero quita el paréntesis repartiendo el número de afuera. Después junta los términos semejantes.' },
            pasos: [
              { t: `Reparte el $-${b}$ a los dos términos del paréntesis: $-${b} \\cdot x$ y $-${b} \\cdot (-${c})$.`, por: [`¿Por qué el $-${b}$ multiplica a los dos?`, 'Es la propiedad distributiva: lo que multiplica a un paréntesis multiplica a todo lo de adentro. El signo menos va con el número.'] },
              { t: `Queda $${a}x - ${b}x + ${b * c} + ${d}$.`, por: [`¿Por qué $-${b} \\cdot (-${c})$ da $+${b * c}$?`, `Menos por menos da más: $-${b} \\cdot (-${c}) = ${b * c}$.`] },
              { t: `Junta los semejantes: $${a}x - ${b}x = ${poly([A, 0])}$ y $${b * c} + ${d} = ${B}$. Resultado: $${poly([A, B])}$.`, por: ['¿Qué son términos semejantes?', 'Son los que tienen la misma letra con el mismo exponente. Se juntan sumando o restando sus números.'] }
            ],
            comp: `Prueba con $x = 1$: $${a} - ${b}(1 - ${c}) + ${d} = ${a - b * (1 - c) + d}$ y $${A} ${pm(B)} = ${A + B}$. Dan lo mismo.`,
            si: {
              signo: { t: `Escribiste $-${b} \\cdot (-${c})$ como $-${b * c}$. Menos por menos da más: $+${b * c}$.`, paso: 2 },
              soloX: { t: `Multiplicaste el $${b}$ solo por la $x$. También multiplica al $${c}$: $-${b} \\cdot (-${c}) = ${b * c}$.`, paso: 1 }
            }
          }, key: `o6${a},${b},${c},${d}`, sy: { e: `${a}*x-${b}*(x-${c})+${d}`, a: PYp([A, B]) } });
      } }
    ]
  };

  // ---------- 2.2 Polinomios ----------
  C.mt22 = {
    objetivo: ['Sumar, restar y multiplicar polinomios', 'Usar los productos notables', 'Dividir polinomios (división larga y Ruffini) y usar el teorema del residuo'],
    teoria: BOARD({
      idea: '<p>Un polinomio es una suma de términos $a x^n$ con exponentes naturales. Los productos notables son multiplicaciones que aparecen tanto que conviene saberlas de memoria.</p>',
      regla: '$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$, $(a + b)(a - b) = a^2 - b^2$, $(a \\pm b)^3 = a^3 \\pm 3a^2b + 3ab^2 \\pm b^3$. Teorema del residuo: al dividir $P(x)$ para $(x - a)$, el residuo es $P(a)$. Ruffini: se escriben los coeficientes (con 0 si falta un grado) y se usa $a$.',
      si: '<p>Para simplificar, factorizar, resolver ecuaciones de grado mayor y comprobar si $(x - a)$ es factor (si $P(a) = 0$).</p>',
      no: '<p>$(a + b)^2 \\ne a^2 + b^2$: falta $2ab$. En Ruffini, para $(x + 2)$ se usa $-2$, y no olvides los ceros de los grados que faltan.</p>',
      porque: '<p>$P(x) = (x - a)\\,Q(x) + r$; al reemplazar $x = a$ el primer término se anula y queda $P(a) = r$. Por eso Ruffini y el teorema del residuo dan el mismo residuo.</p>'
    }),
    ej: [[0, 4], [2, 3], [3, 8]],
    errores: ['$(x + 3)^2 = x^2 + 9$ ✗.', 'En Ruffini usar $+2$ para dividir para $(x + 2)$.', 'Olvidar el 0 de un grado que falta: $x^3 - 5x + 2$ tiene coeficientes $1, 0, -5, 2$.', 'Restar polinomios sin cambiar el signo de todos los términos del segundo.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Cuadrado de un binomio', micro: 'prod', gen: R => {
        const a = R.int(1, 5), b = nz(R, -9, 9), ok = poly([a * a, 2 * a * b, b * b]), AX = a === 1 ? 'x' : a + 'x';
        return X(EX(R, ok, [{ t: poly([a * a, 0, b * b]), mis: 'binom2', e: 'sinDoble' }, { t: poly([a * a, a * b, b * b]), mis: 'calculo', e: 'sinDos' }, { t: poly([a * a, -2 * a * b, b * b]), e: 'signo' }, { t: poly([a, 2 * a * b, b * b]), mis: 'calculo', e: 'sinCuadrado' }]), {
          q: `Desarrolla $${LF(a, b)}^2$.`, kind: 'problema',
          sol: {
            v: 2, piden: `El desarrollo de $${LF(a, b)}^2$, sin paréntesis.`, metodo: { f: 'productos-notables', t: 'Cuadrado de un binomio. Es el cuadrado del primero, más el doble del primero por el segundo, más el cuadrado del segundo.' },
            pasos: [
              { t: `Usa $(p + q)^2 = p^2 + 2pq + q^2$, con $p = ${AX}$ y $q = ${b}$.`, por: ['¿Por qué no se eleva solo cada término?', '$(p + q)^2$ es $(p + q)(p + q)$. Al multiplicar aparecen también $pq$ y $qp$: por eso está el término $2pq$.'] },
              { t: `Cuadrado del primero: $(${AX})^2 = ${poly([a * a, 0, 0])}$.`, por: a === 1 ? ['¿Qué es $x^2$?', 'Es $x \\cdot x$: la $x$ multiplicada por sí misma.'] : [`¿Por qué el $${a}$ también se eleva?`, `$(${a}x)^2 = ${a}x \\cdot ${a}x$. El $${a}$ aparece dos veces: $${a} \\cdot ${a} = ${a * a}$.`] },
              { t: `Doble del primero por el segundo: $2 \\cdot ${AX} \\cdot ${P_(b)} = ${poly([2 * a * b, 0])}$.`, por: ['¿De dónde sale el doble?', 'Al multiplicar $(p + q)(p + q)$ salen $pq$ y $qp$, que son iguales. Juntos dan $2pq$.'] },
              { t: `Cuadrado del segundo: $${P_(b)}^2 = ${b * b}$. Junta todo: $${ok}$.`, por: ['¿Por qué el último término es positivo?', 'Un número por sí mismo da positivo, aunque sea negativo: menos por menos da más.'] }
            ],
            comp: `Prueba con $x = 1$: $(${a} ${pm(b)})^2 = ${(a + b) * (a + b)}$ y $${a * a} ${pm(2 * a * b)} ${pm(b * b)} = ${(a + b) * (a + b)}$. Dan lo mismo.`,
            si: {
              sinDoble: { t: `Elevaste cada término y olvidaste el doble producto, $${poly([2 * a * b, 0])}$. $(p + q)^2$ no es $p^2 + q^2$.`, paso: 3 },
              sinDos: { t: `Pusiste $${poly([a * b, 0])}$ en el medio. Falta multiplicar por $2$: el término del medio es $2pq$.`, paso: 3 },
              signo: { t: `El término del medio tiene el signo de $2 \\cdot ${AX} \\cdot ${P_(b)}$: es $${poly([2 * a * b, 0])}$.`, paso: 3 },
              sinCuadrado: { t: `No elevaste el $${a}$ al cuadrado. $(${a}x)^2 = ${a * a}x^2$, no $${a}x^2$.`, paso: 2 }
            }
          },
          key: `y1${a},${b}`, sy: { e: `expand((${a}*x+${b})**2)`, a: PYp([a * a, 2 * a * b, b * b]) }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Producto de polinomios', micro: 'prod', gen: R => {
        const a = R.int(1, 4), b = nz(R, -6, 6), c = R.int(1, 4), d = nz(R, -6, 6), k = R.int(0, 1);
        const P = k ? pmul([a, b], [c, 0, d]) : pmul([a, b], [c, d]);
        const okT = poly(P), mono = (v, n) => poly([v].concat(Array(n).fill(0))), AX = mono(a, 1), CX = k ? mono(c, 2) : mono(c, 1);
        const W = k ? [{ t: poly([a * c, b * c, a * d, b * d].slice(0, 4)) }, { t: poly([a * c, 0, b * d]) }, { t: poly([a * c, b * c, -a * d, b * d]), e: 'signoAD' }] : [{ t: poly([a * c, 0, b * d]), e: 'soloExtremos' }, { t: poly([a * c, a * d - b * c, b * d]), e: 'cruzados' }, { t: poly([a + c, b + d]), e: 'sumaste' }];
        const prods = `$${AX} \\cdot ${CX} = ${mono(a * c, k ? 3 : 2)}$, $${AX} \\cdot ${P_(d)} = ${mono(a * d, 1)}$, $${P_(b)} \\cdot ${CX} = ${mono(b * c, k ? 2 : 1)}$ y $${P_(b)} \\cdot ${P_(d)} = ${b * d}$.`;
        return X(EX(R, okT, W.filter(w => w.t !== okT).concat([{ t: poly(P.map((x, i) => (i === P.length - 1 ? -x : x))), e: 'signoUltimo' }]).map(w => ({ t: w.t, mis: 'calculo', e: w.e }))), {
          q: `Multiplica: $${LF(a, b)}(${k ? (c === 1 ? '' : c) + 'x^2' + (d > 0 ? ' + ' + d : ' - ' + (-d)) : lf(c, d)})$.`, kind: 'problema',
          sol: {
            v: 2, piden: 'El producto, ordenado de mayor a menor exponente.', metodo: { f: 'propiedades', t: 'Propiedad distributiva: cada término del primer paréntesis multiplica a cada término del segundo. Después se juntan los semejantes.' },
            pasos: [
              { t: 'Multiplica cada término del primero por cada término del segundo.', por: ['¿Por qué cada uno con cada uno?', 'Es la propiedad distributiva dos veces. Cada término del primer paréntesis multiplica a todo el segundo.'] },
              { t: prods, por: ['¿Cómo se multiplican las potencias de $x$?', 'Se multiplican los números y se suman los exponentes: $x \\cdot x^2 = x^3$.'] },
              k ? { t: `Ordena de mayor a menor exponente: $${okT}$.`, por: ['¿Hay términos semejantes para juntar?', 'No. Cada término tiene un exponente distinto, así que solo se ordenan.'] }
                : { t: `Junta los términos con $x$: $${mono(a * d, 1)} ${b * c < 0 ? '-' : '+'} ${mono(Math.abs(b * c), 1)} = ${mono(a * d + b * c, 1)}$. Queda $${okT}$.`, por: ['¿Por qué se pueden juntar?', 'Los dos tienen $x$ con exponente $1$: son términos semejantes.'] }
            ],
            comp: `Prueba con $x = 1$: $${P_(a + b)} \\cdot ${P_(c + d)} = ${(a + b) * (c + d)}$ y $${P[0]} ${P.slice(1).map(pm).join(' ')} = ${(a + b) * (c + d)}$. Dan lo mismo.`,
            si: {
              soloExtremos: { t: `Multiplicaste solo primero por primero y último por último. Faltan los productos cruzados: $${mono(a * d, 1)}$ y $${mono(b * c, 1)}$.`, paso: 2 },
              cruzados: { t: `Restaste uno de los productos cruzados. Los dos se suman, cada uno con su signo: $${mono(a * d, 1)}$ y $${mono(b * c, 1)}$.`, paso: 3 },
              sumaste: { t: 'Sumaste los términos de los dos paréntesis. Pero los paréntesis se multiplican: cada término por cada término.', paso: 1 },
              signoAD: { t: `Revisa el signo de $${AX} \\cdot ${P_(d)} = ${mono(a * d, 1)}$.`, paso: 2 },
              signoUltimo: { t: `Revisa el signo del último término: $${P_(b)} \\cdot ${P_(d)} = ${b * d}$.`, paso: 2 }
            }
          },
          key: `y2${a},${b},${c},${d},${k}`, sy: { e: k ? `expand((${a}*x+${b})*(${c}*x**2+${d}))` : `expand((${a}*x+${b})*(${c}*x+${d}))`, a: PYp(P) }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Teorema del residuo', micro: 'prod', gen: R => {
        const cs = [R.int(1, 3), R.int(-5, 5), R.int(-6, 6), R.int(-9, 9)], a = nz(R, -3, 3), r = pval(cs, a);
        if (r === pval(cs, -a)) return null;
        const t3 = cs[0] * a * a * a, t2 = cs[1] * a * a, t1 = cs[2] * a, fila = [cs[0]];
        for (let i = 1; i < 4; i++) fila.push(cs[i] + a * fila[i - 1]);
        return X(NX(r, [{ v: pval(cs, -a), mis: 'ruffini-signo', e: 'signoA' }, { v: cs[3], mis: 'calculo' }, { v: r + cs[0], mis: 'calculo' }]), {
          q: `¿Cuál es el residuo de dividir $P(x) = ${poly(cs)}$ para $(${lf(1, -a)})$?`,
          sol: {
            v: 2, piden: `El residuo de la división, sin hacer toda la división.`, metodo: { f: 'teorema-residuo', t: `Al dividir para $(${lf(1, -a)})$, el residuo es $P(${a})$. Solo hay que reemplazar.` },
            pasos: [
              { t: `El residuo es $P(${a})$.`, por: [`¿Por qué $${a}$ y no $${-a}$?`, `$${a}$ es el número que hace cero al divisor: $${a} - ${P_(a)} = 0$.`] },
              { t: `Reemplaza $x = ${a}$: $P(${a}) = ${cs[0]} \\cdot ${P_(a)}^3 ${pm(cs[1])} \\cdot ${P_(a)}^2 ${pm(cs[2])} \\cdot ${P_(a)} ${pm(cs[3])}$.`, por: ['¿Por qué con paréntesis?', 'Así se eleva el número completo, con su signo. Por ejemplo, $(-2)^3 = -8$.'] },
              { t: `Calcula: $${t3} ${pm(t2)} ${pm(t1)} ${pm(cs[3])} = ${r}$.`, por: ['¿En qué orden se calcula?', 'Primero las potencias, después las multiplicaciones y al final las sumas y restas.'] }
            ],
            comp: `Con [[ruffini|Ruffini]], usando $${a}$, la fila de abajo queda $${fila.join(',\\ ')}$. El último número, $${r}$, es el residuo.`,
            si: { signoA: { t: `Reemplazaste $x = ${-a}$. Para $(${lf(1, -a)})$ se usa el número que lo hace cero: $${a}$.`, paso: 1 } }
          },
          key: `y3${cs},${a}`, sy: { e: `rem(${PYp(cs)},x-(${a}),x)` }
        });
      } },
      { d: 3, kind: 'pasos', tipo: 'Cociente con Ruffini', micro: 'prod', gen: R => {
        const q = [1, R.int(-4, 4), R.int(-5, 5)], a = nz(R, -3, 3), r = R.int(-5, 5);
        const P = pmul(q, [1, -a]); P[P.length - 1] += r;
        const ok = poly(q) + (r ? ` \\text{, residuo } ${r}` : ' \\text{, residuo } 0');
        const qs = [q[0], q[1] - 2 * a, q[2]];
        const sb = [1, P[1] - a, 0]; sb[2] = P[2] - a * sb[1];
        const wr = [{ t: $(poly(sb) + ` \\text{, residuo } ${P[3] - a * sb[2]}`), mis: 'ruffini-signo', e: 'signoA' }, $(poly(qs) + ` \\text{, residuo } ${r}`), $(poly([q[0], q[1], q[2] + 1]) + ` \\text{, residuo } ${r + 1}`), $(poly(P.slice(0, 3)) + ` \\text{, residuo } ${P[3]}`)];
        const s1 = [P[0]];
        for (let i = 1; i < P.length; i++) s1.push(P[i] + a * s1[i - 1]);
        const vuelta = i => `$${P[i]} + ${P_(a)} \\cdot ${P_(s1[i - 1])} = ${s1[i]}$`;
        return X(CON(R, $(ok), wr.filter(w => (w.t || w) !== $(ok))), {
          q: `Divide $${poly(P)}$ para $(${lf(1, -a)})$ con Ruffini. ¿Cuál es el cociente y el residuo?`, kind: 'pasos',
          sol: {
            v: 2, piden: 'El cociente $Q(x)$ y el residuo $r$ de la división.', metodo: { f: 'ruffini', t: 'Ruffini es la división larga abreviada: solo se trabaja con los coeficientes y con el número que anula el divisor.' },
            fig: { kind: 'ruffini', a, c: P },
            pasos: [
              { t: `Escribe los coeficientes $${P.join(',\\ ')}$ y, a la izquierda, el número $${a}$.`, por: [`¿Por qué $${a}$?`, `Es el número que hace cero al divisor: $${a} - ${P_(a)} = 0$. Si falta un grado, su coeficiente se escribe como $0$.`] },
              { t: `Baja el primer coeficiente, $${s1[0]}$. Después multiplica por $${a}$ y suma al siguiente: ${vuelta(1)}.`, por: ['¿Por qué se multiplica y se suma?', 'Cada vuelta calcula un coeficiente del cociente y lleva lo que sobra al grado siguiente.'] },
              { t: `Sigue igual: ${vuelta(2)} y ${vuelta(3)}.`, por: ['¿Hasta cuándo se repite?', 'Hasta llegar al último coeficiente. El último número de abajo ya no es del cociente: es el residuo.'] },
              { t: `Lee el resultado: $Q(x) = ${poly(q)}$ y el residuo es $${r}$.`, por: ['¿Por qué el cociente es de grado $2$?', 'Un polinomio de grado $3$ dividido para uno de grado $1$ da un cociente de grado $2$. Los números $' + s1.slice(0, 3).join(',\\ ') + '$ son sus coeficientes.'] }
            ],
            comp: `Con el [[teorema-residuo|teorema del residuo]]: $P(${a}) = ${r}$, el mismo residuo.`,
            si: { signoA: { t: `Usaste $${-a}$ en la tabla. Para $(${lf(1, -a)})$ se usa el número que lo hace cero: $${a}$.`, paso: 1 } },
            siSinError: 2
          },
          key: `y4${q},${a},${r}`, sy: { e: `div(${PYp(P)},x-(${a}),x)[0]`, a: PYp(q) }
        });
      } },
      { d: 2, kind: 'concepto', tipo: '¿En qué paso está el error?', gen: R => {
        const a = R.int(2, 7), bad = R.pick([0, 1, null]), k = R.int(0, 1), a2 = a * a, d2 = 2 * a;
        const met = { f: 'productos-notables', t: k ? 'Suma por diferencia: $(p + q)(p - q) = p^2 - q^2$. Los términos del medio se cancelan.' : 'Cuadrado de un binomio: el término del medio es el doble producto, y no se puede olvidar.' };
        if (k === 0) {
          const st = bad === 0 ? [tx`(x - ${a})^2 = x^2 - ${a * a}`, tx`\text{Resultado: } x^2 - ${a * a}`, tx`\text{con } x = 1:\ ${1 - a * a}`] : bad === 1 ? [tx`(x - ${a})^2 = x^2 - ${2 * a}x + ${a * a}`, tx`\text{con } x = 1:\ 1 - ${2 * a} + ${a * a} = ${1 + 2 * a + a * a}`, tx`\text{Resultado: } x^2 - ${2 * a}x + ${a * a}`] : [tx`(x - ${a})^2 = (x - ${a})(x - ${a})`, tx`= x^2 - ${a}x - ${a}x + ${a * a}`, tx`= x^2 - ${2 * a}x + ${a * a}`];
          const bien1 = { t: `El paso 1 está bien: $(x - ${a})^2 = x^2 - ${d2}x + ${a2}$.`, por: ['¿Por qué está bien?', 'Es el cuadrado del primero, menos el doble del primero por el segundo, más el cuadrado del segundo.'] };
          return X(STEPERR(R, { intro: `Un estudiante desarrolló $(x - ${a})^2$:`, steps: st, bad, mis: bad === 0 ? 'binom2' : 'calculo', why: bad === 0 ? `Falta el doble producto: $(x - ${a})^2 = x^2 - ${2 * a}x + ${a * a}$.` : bad === 1 ? `El desarrollo está bien, pero $1 - ${2 * a} + ${a * a} = ${(1 - a) * (1 - a)}$.` : 'Todos los pasos son correctos.' }), { key: `se22a${a},${bad}`,
            sol: { v: 2, tipo: 'concepto', piden: 'El primer paso del estudiante que no es válido, si hay alguno.', metodo: met,
              pasos: bad === 0 ? [
                { t: `En el paso 1 elevó cada término por separado y escribió $x^2 - ${a2}$.`, por: ['¿Por qué eso está mal?', `$(x - ${a})^2$ es $(x - ${a})(x - ${a})$. Al multiplicar aparece también el término del medio, $-${d2}x$.`] },
                { t: `Lo correcto: $(x - ${a})^2 = x^2 - ${d2}x + ${a2}$.`, por: ['¿Cómo se comprueba?', `Con $x = 1$: $(1 - ${a})^2 = ${(1 - a) * (1 - a)}$ y $1 - ${d2} + ${a2} = ${(1 - a) * (1 - a)}$.`] }
              ] : bad === 1 ? [
                bien1,
                { t: `En el paso 2 la cuenta falla: $1 - ${d2} + ${a2} = ${(1 - a) * (1 - a)}$, no $${1 + d2 + a2}$.`, por: ['¿Dónde está la falla?', `Sumó el $${d2}$ en lugar de restarlo.`] }
              ] : [
                { t: `El paso 1 está bien: elevar al cuadrado es multiplicar por sí mismo.`, por: [`¿Por qué $(x - ${a})^2 = (x - ${a})(x - ${a})$?`, 'El exponente $2$ dice que la base se multiplica por sí misma.'] },
                { t: `El paso 2 también: cada término por cada término da $x^2 - ${a}x - ${a}x + ${a2}$.`, por: [`¿Por qué $+${a2}$ al final?`, `$(-${a}) \\cdot (-${a}) = ${a2}$: menos por menos da más.`] },
                { t: `El paso 3 junta bien: $-${a}x - ${a}x = -${d2}x$. No hay error.`, por: ['¿Por qué se pueden juntar?', 'Los dos tienen $x$ con exponente $1$: son términos semejantes.'] }
              ], siSinError: bad === 1 ? 2 : 1 } });
        }
        const st = bad === 0 ? [tx`(x + ${a})(x - ${a}) = x^2 + ${a * a}`, tx`\text{Resultado: } x^2 + ${a * a}`, tx`\text{grado } 2`] : bad === 1 ? [tx`(x + ${a})(x - ${a}) = x^2 - ${a}x + ${a}x - ${a * a}`, tx`= x^2 - ${2 * a}x - ${a * a}`, tx`\text{Resultado: } x^2 - ${2 * a}x - ${a * a}`] : [tx`(x + ${a})(x - ${a}) = x^2 - ${a}x + ${a}x - ${a * a}`, tx`= x^2 - ${a * a}`, tx`\text{Resultado: } x^2 - ${a * a}`];
        const bien1 = { t: 'El paso 1 está bien: multiplicó cada término por cada término.', por: [`¿De dónde sale $-${a2}$?`, `$${a} \\cdot (-${a}) = -${a2}$: más por menos da menos.`] };
        return X(STEPERR(R, { intro: `Un estudiante multiplicó $(x + ${a})(x - ${a})$:`, steps: st, bad, mis: bad === 0 ? 'menos-parentesis' : 'calculo', why: bad === 0 ? `Es una diferencia de cuadrados: $x^2 - ${a * a}$.` : bad === 1 ? `$-${a}x + ${a}x = 0$: los términos en $x$ se cancelan.` : 'Todos los pasos son correctos.' }), { key: `se22b${a},${bad}`,
          sol: { v: 2, tipo: 'concepto', piden: 'El primer paso del estudiante que no es válido, si hay alguno.', metodo: met,
            pasos: bad === 0 ? [
              { t: `En el paso 1 el último término tiene el signo equivocado: $${a} \\cdot (-${a}) = -${a2}$.`, por: ['¿Por qué es negativo?', 'Más por menos da menos.'] },
              { t: `Lo correcto es una diferencia de cuadrados: $x^2 - ${a2}$.`, por: ['¿Y los términos con $x$?', `$-${a}x + ${a}x = 0$: se cancelan.`] }
            ] : bad === 1 ? [
              bien1,
              { t: `En el paso 2 juntó mal: $-${a}x + ${a}x = 0$, no $-${d2}x$.`, por: ['¿Por qué da $0$?', 'Es el mismo término, una vez restado y otra sumado: se cancelan.'] }
            ] : [
              bien1,
              { t: `El paso 2 cancela bien: $-${a}x + ${a}x = 0$ y queda $x^2 - ${a2}$. No hay error.`, por: ['¿Por qué se cancelan?', 'Son el mismo término con signos opuestos.'] }
            ], siSinError: bad === 1 ? 2 : 1 } });
      } },
      { d: 3, kind: 'problema', tipo: 'Hallar k para que sea divisible', micro: 'prod', gen: R => {
        const a = nz(R, -3, 3), c1 = R.int(1, 2), c2 = R.int(-4, 4), c0 = R.int(-8, 8);
        // P(x) = c1 x^3 + c2 x^2 + k x + c0 ; P(a) = 0 → k = -(c1 a^3 + c2 a^2 + c0)/a
        const k = F(-(c1 * a * a * a + c2 * a * a + c0), a);
        if (!isInt(k)) return null;
        const kk = k.n, kw = F(-(c1 * -a * -a * -a + c2 * a * a + c0), -a), C = c1 * a * a * a + c2 * a * a + c0, AK = a === 1 ? 'k' : a === -1 ? '-k' : a + 'k';
        const si = { signoA: { t: `Reemplazaste $x = ${-a}$. Para $(${lf(1, -a)})$ el número que lo hace cero es $${a}$.`, paso: 1 } };
        if (C) si.despeje = { t: `Pasaste el $${C}$ al otro lado sin cambiarle el signo. Se resta el mismo número en los dos lados.`, paso: 4 };
        return X(NX(kk, [{ v: kw, mis: 'ruffini-signo', e: 'signoA' }, { v: -kk, mis: 'signo', e: C ? 'despeje' : null }, { v: kk + 1, mis: 'calculo' }]), {
          q: `¿Qué valor debe tener $k$ para que $P(x) = ${poly([c1, c2, 0, 0])} + kx${c0 ? ' ' + pm(c0) : ''}$ sea divisible para $(${lf(1, -a)})$?`,
          sol: {
            v: 2, piden: 'El valor de $k$ que hace que la división sea exacta.', metodo: { f: 'teorema-residuo', t: `Divisible quiere decir residuo $0$. Por el teorema del residuo, eso es $P(${a}) = 0$.` },
            pasos: [
              { t: `Plantea $P(${a}) = 0$.`, por: [`¿Por qué se reemplaza $x = ${a}$?`, `El residuo de dividir para $(${lf(1, -a)})$ es $P(${a})$, porque $${a}$ hace cero al divisor. Divisible significa residuo $0$.`] },
              { t: `Reemplaza la $x$: $${c1} \\cdot ${P_(a)}^3${c2 ? ` ${pm(c2)} \\cdot ${P_(a)}^2` : ''} + k \\cdot ${P_(a)}${c0 ? ' ' + pm(c0) : ''} = 0$.`, por: ['¿Por qué la $k$ queda como letra?', 'Es lo que se busca. Solo se reemplaza la $x$.'] },
              { t: `Calcula los números: $${c1 * a * a * a}${c2 ? ' ' + pm(c2 * a * a) : ''}${c0 ? ' ' + pm(c0) : ''} = ${C}$. Queda $${AK} ${pm(C)} = 0$.`, por: ['¿Qué números se juntan?', 'Los que no tienen $k$. Se calculan sus potencias y se suman.'] },
              { t: `Despeja: $${AK} = ${-C}$, así que $k = ${-C} \\div ${P_(a)} = ${kk}$.`, por: ['¿Cómo se despeja?', `Resta $${C}$ en los dos lados y luego divide para $${a}$. Así la igualdad se mantiene.`] }
            ],
            comp: `Reemplaza $k = ${kk}$: $P(${a}) = ${c1 * a * a * a} ${pm(c2 * a * a)} ${pm(kk * a)} ${pm(c0)} = 0$ ✓`,
            si
          },
          key: `y6${a},${c1},${c2},${c0}`, sy: { e: `solve(Eq((${c1})*(${a})**3+(${c2})*(${a})**2+x*(${a})+(${c0}),0),x)[0]` }
        });
      } }
    ]
  };

  // ---------- 2.3 Factorización ----------
  C.mt23 = {
    objetivo: ['Sacar factor común', 'Factorizar diferencias de cuadrados y trinomios', 'Combinar métodos hasta factorizar por completo'],
    teoria: BOARD({
      idea: '<p>Factorizar es escribir una suma como un producto. Es la herramienta para simplificar fracciones y resolver ecuaciones.</p>',
      regla: 'Orden: 1) factor común $ab + ac = a(b + c)$; 2) diferencia de cuadrados $a^2 - b^2 = (a - b)(a + b)$; 3) trinomio $x^2 + bx + c = (x + p)(x + q)$ con $p + q = b$ y $pq = c$; 4) trinomio cuadrado perfecto $a^2 \\pm 2ab + b^2 = (a \\pm b)^2$; 5) $ax^2 + bx + c$: busca dos números que sumen $b$ y multipliquen $ac$.',
      si: '<p>Antes de simplificar una fracción algebraica, para resolver ecuaciones de segundo grado y para calcular «a mano» cosas como $101^2 - 99^2$.</p>',
      no: '<p>$a^2 + b^2$ no se factoriza con números reales. No te detengas en el primer paso: revisa si cada factor se puede factorizar otra vez.</p>',
      porque: '<p>Cada método es un producto notable leído al revés. Comprobar es fácil: multiplica los factores y debe salir la expresión original.</p>'
    }),
    ej: [[2, 3], [3, 6], [4, 5]],
    errores: ['Factorizar $x^2 + 9$ como $(x + 3)(x - 3)$.', 'Dejar $2x(x^2 - 9)$ sin terminar.', 'Equivocar los signos de $p$ y $q$ en el trinomio.', 'Olvidar el factor común numérico.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Factor común', micro: 'fact', gen: R => {
        const g = R.pick([2, 3, 4, 5, 6]), a = R.int(1, 5), b = R.int(1, 5), e1 = R.int(1, 3);
        if (gcd(a, b) !== 1) return null;
        const t1 = `${g * a}x^{${e1 + 1}}y`, t2 = `${g * b}x^{${e1}}y^{2}`, ok = `${g}x^{${e1}}y(${a === 1 ? '' : a}x - ${b === 1 ? '' : b}y)`.replace('x^{1}', 'x');
        const wr = [{ t: $(`${g}x^{${e1}}y(${a === 1 ? '' : a}x - ${b * g}y)`.replace('x^{1}', 'x')), mis: 'calculo', e: 'sinDividir' }, { t: $(`${g}xy(${a === 1 ? '' : a}x^{${e1}} - ${b === 1 ? '' : b}y)`.replace('x^{1}', 'x')), mis: 'calculo', e: 'pocasX' }, $(`x^{${e1}}y(${g * a}x + ${g * b}y)`.replace('x^{1}', 'x')), { t: $(`${g}(${a === 1 ? '' : a}x^{${e1 + 1}}y - ${b === 1 ? '' : b}x^{${e1}}y^{2})`), mis: 'fact-incompleta', e: 'incompleto' }, { t: $(`${g}x^{${e1}}y(${a === 1 ? '' : a}x + ${b === 1 ? '' : b}y)`.replace('x^{1}', 'x')), mis: 'signo', e: 'signo' }, { t: $(`${g}x^{${e1 + 1}}y^{2}(${a === 1 ? '' : a}x - ${b === 1 ? '' : b}y)`), mis: 'calculo', e: 'mayorExp' }];
        const X1 = e1 === 1 ? 'x' : `x^{${e1}}`, FC = `${g}${X1}y`, v = g * a * Math.pow(2, e1 + 1) - g * b * Math.pow(2, e1);
        return X(CON(R, $(ok), wr.filter(w => (w.t || w) !== $(ok))), { q: `Factoriza por completo (saca todo el factor común): $${t1} - ${t2}$.`.replace('x^{1}', 'x'), kind: 'problema',
          sol: {
            v: 2, piden: 'La expresión escrita como un producto, con todo el factor común afuera.', metodo: { f: 'factor-comun', t: 'Se saca lo que se repite en todos los términos. Es el MCD de los números y cada letra común con su menor exponente.' },
            pasos: [
              { t: `Números: el mayor que divide a $${g * a}$ y a $${g * b}$ es $${g}$.`, por: ['¿Cómo se sabe que es el mayor?', `$${g * a} = ${g} \\cdot ${a}$ y $${g * b} = ${g} \\cdot ${b}$. Como $${a}$ y $${b}$ no tienen divisores comunes, no se puede sacar más.`] },
              { t: `Letras que están en los dos términos, con su menor exponente: $${X1}y$.`, por: ['¿Por qué el menor exponente?', `El primer término tiene $x^{${e1 + 1}}$ y el segundo $${X1}$. Solo se saca lo que está en los dos: $${X1}$. Con la $y$ pasa igual.`] },
              { t: `Divide cada término para $${FC}$ y escribe lo que queda dentro del paréntesis: $${ok}$.`, por: ['¿Cómo se divide cada término?', 'Divide los números y resta los exponentes de cada letra. Si una letra queda con exponente $0$, desaparece.'] }
            ],
            comp: `Prueba con $x = 2$ y $y = 1$: $${g * a} \\cdot 2^{${e1 + 1}} - ${g * b} \\cdot 2^{${e1}} = ${v}$ y $${g} \\cdot 2^{${e1}} \\cdot (${a} \\cdot 2 - ${b}) = ${v}$. Dan lo mismo.`,
            si: {
              sinDividir: { t: `Dentro del paréntesis dejaste $${b * g}y$ sin dividirlo para $${g}$. Cada término se divide para todo el factor común.`, paso: 3 },
              pocasX: { t: `Sacaste solo una $x$. Los dos términos tienen al menos $${X1}$: se saca $${X1}$ completo.`, paso: 2 },
              incompleto: { t: `Sacaste solo el $${g}$. Las letras $${X1}y$ también están en los dos términos y deben salir.`, paso: 2 },
              signo: { t: 'Cambiaste la resta por una suma. Al sacar el factor común, cada término conserva su signo.', paso: 3 },
              mayorExp: { t: `Sacaste $x^{${e1 + 1}}y^2$, pero el segundo término solo tiene $${X1}$ y el primero solo una $y$. Se saca cada letra con su menor exponente.`, paso: 2 }
            }
          }, key: `f1${g},${a},${b},${e1}`, sy: { e: `${g * a}*x**${e1 + 1}*y-${g * b}*x**${e1}*y**2`, a: `${g}*x**${e1}*y*(${a}*x-${b}*y)`, forma: true } });
      } },
      { d: 1, kind: 'problema', tipo: 'Diferencia de cuadrados', micro: 'fact', gen: R => {
        const a = R.int(1, 5), b = R.int(1, 9);
        if (gcd(a, b) !== 1) return null;
        const A = a === 1 ? 'x' : a + 'x', ok = `(${A} - ${b})(${A} + ${b})`, AA = `${a * a === 1 ? '' : a * a}x^2`, v = a * a * 4 - b * b;
        return X(EX(R, ok, [{ t: `(${A} - ${b})^2`, mis: 'binom2', e: 'cuadrado' }, { t: `(${A} + ${b})^2`, mis: 'binom2', e: 'cuadrado' }, `(${A} - ${b * b})(${A} + 1)`, `${a * a === 1 ? '' : a * a}(x - ${b})(x + ${b})`]), {
          q: `Factoriza: $${AA} - ${b * b}$.`, kind: 'problema',
          sol: {
            v: 2, piden: `$${AA} - ${b * b}$ escrito como producto.`, metodo: { f: 'diferencia-cuadrados', t: 'Un cuadrado menos otro cuadrado se factoriza como $(p - q)(p + q)$.' },
            pasos: [
              { t: `Reconoce dos cuadrados: $${AA} = (${A})^2$ y $${b * b} = ${b}^2$.`, por: ['¿Cómo se reconoce un cuadrado?', `Sale de multiplicar algo por sí mismo: $${A} \\cdot ${A} = ${AA}$ y $${b} \\cdot ${b} = ${b * b}$.`] },
              { t: `Usa $p^2 - q^2 = (p - q)(p + q)$ con $p = ${A}$ y $q = ${b}$: queda $${ok}$.`, por: ['¿Por qué funciona?', 'Al multiplicar $(p - q)(p + q)$, los términos del medio se cancelan y queda $p^2 - q^2$.'] }
            ],
            comp: `Prueba con $x = 2$: $${a * a} \\cdot 4 - ${b * b} = ${v}$ y $(${a} \\cdot 2 - ${b})(${a} \\cdot 2 + ${b}) = ${v}$. Dan lo mismo.`,
            si: { cuadrado: { t: `Un binomio al cuadrado da tres términos, con uno en el medio. $${AA} - ${b * b}$ no tiene término con $x$: es suma por diferencia.`, paso: 2 } }
          },
          key: `f2${a},${b}`, sy: { e: `${a * a}*x**2-${b * b}`, a: `(${a}*x-${b})*(${a}*x+${b})` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Trinomio x² + bx + c', micro: 'fact', gen: R => {
        const p = nz(R, -9, 9), q = nz(R, -9, 9);
        if (p === q || p === -q) return null;
        const b = p + q, c = p * q, ok = `(${lf(1, p)})(${lf(1, q)})`, v = 4 + 2 * b + c;
        return X(EX(R, ok, [{ t: `(${lf(1, -p)})(${lf(1, -q)})`, mis: 'signo', e: 'signos' }, `(${lf(1, b)})(${lf(1, 1)})`, `(${lf(1, p)})(${lf(1, -q)})`, `(${lf(1, -p)})(${lf(1, q)})`].concat(p === 1 || q === 1 || c === 1 ? [] : [`(${lf(1, c)})(${lf(1, 1)})`])), {
          q: `Factoriza: $${poly([1, b, c])}$.`, kind: 'problema',
          sol: {
            v: 2, piden: 'El trinomio escrito como producto de dos binomios.', metodo: { f: 'factorizar-trinomio', t: `Se buscan dos números que multiplicados den el último término y sumados den el número de la $x$.` },
            pasos: [
              { t: `Busca dos números que multiplicados den $${c}$ y sumados den $${b}$.`, por: ['¿Por qué esos dos números?', '$(x + m)(x + n) = x^2 + (m + n)x + mn$. El número de la $x$ es la suma y el último es el producto.'] },
              { t: `Son $${p}$ y $${q}$: $${P_(p)} \\cdot ${P_(q)} = ${c}$ y $${P_(p)} + ${P_(q)} = ${b}$.`, por: ['¿Cómo se encuentran?', `Prueba los pares que multiplicados dan $${c}$${c < 0 ? '; como es negativo, uno es positivo y el otro negativo' : ''}. Quédate con el que suma $${b}$.`] },
              { t: `Escribe un binomio con cada número: $${ok}$.`, por: ['¿Por qué cada número va con su signo?', 'Cada binomio es $x$ más uno de los números. Si el número es negativo, queda una resta.'] }
            ],
            comp: `Prueba con $x = 2$: $4 ${pm(2 * b)} ${pm(c)} = ${v}$ y $(2 ${pm(p)})(2 ${pm(q)}) = ${v}$. Dan lo mismo.`,
            si: { signos: { t: `Cambiaste los signos de los dos números. Con $${-p}$ y $${-q}$ la suma da $${-b}$, no $${b}$.`, paso: 2 } }
          },
          key: `f3${p},${q}`, sy: { e: PYp([1, b, c]), a: `(x+(${p}))*(x+(${q}))` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Trinomio ax² + bx + c', micro: 'fact', gen: R => {
        const a = R.pick([2, 3, 5]), p = nz(R, -5, 5), q = nz(R, -6, 6);
        if (gcd(a, Math.abs(p)) !== 1) return null;
        const P = pmul([a, p], [1, q]), ok = `(${lf(a, p)})(${lf(1, q)})`, aq = a * q, ac = a * P[2], v = P[0] * 4 + P[1] * 2 + P[2];
        const px = n => (n < 0 ? '- ' : '+ ') + (Math.abs(n) === 1 ? '' : Math.abs(n)) + 'x';
        const si = { signos: { t: `Cambiaste los signos de los dos binomios. Así el término de la $x$ daría $${-P[1]}x$, no $${P[1]}x$.`, paso: 2 } };
        if (p !== q) si.cruzados = { t: `Pusiste los números en los binomios equivocados. En $(${lf(a, q)})(${lf(1, p)})$ el término de la $x$ es $${a} \\cdot ${P_(p)} + ${P_(q)} = ${a * p + q}$, no $${P[1]}$.`, paso: 4 };
        return X(EX(R, ok, [{ t: `(${lf(a, -p)})(${lf(1, -q)})`, mis: 'signo', e: 'signos' }, `${a}(${lf(1, p)})(${lf(1, q)})`, { t: `(${lf(a, -p)})(${lf(1, q)})`, mis: 'signo' }, { t: `(${lf(a, p)})(${lf(1, -q)})`, mis: 'signo' }].concat(p === q ? [] : [{ t: `(${lf(a, q)})(${lf(1, p)})`, e: 'cruzados' }, `(${lf(1, p)})(${lf(a, q)})`])), {
          q: `Factoriza: $${poly(P)}$.`, kind: 'problema',
          sol: {
            v: 2, piden: 'El trinomio escrito como producto de dos binomios.', metodo: { f: 'factorizar-trinomio', t: 'Si hay un número delante de $x^2$, se parte el término del medio y se agrupa de dos en dos.' },
            pasos: [
              { t: `Multiplica el primer número por el último: $${a} \\cdot ${P_(P[2])} = ${ac}$.`, por: ['¿Para qué sirve ese producto?', `Los dos números que parten el término del medio deben multiplicar $${ac}$ y sumar $${P[1]}$. Así se pueden agrupar después.`] },
              { t: `Busca esos dos números: $${P_(aq)} \\cdot ${P_(p)} = ${ac}$ y $${P_(aq)} + ${P_(p)} = ${P[1]}$.`, por: ['¿Cómo se buscan?', `Prueba los pares de factores de $${ac}$ hasta encontrar el que suma $${P[1]}$.`] },
              { t: `Parte el término del medio: $${a}x^2 ${px(aq)} ${px(p)} ${pm(P[2])}$.`, por: ['¿Por qué se puede partir?', `Porque $${P_(aq)} + ${P_(p)} = ${P[1]}$: la expresión sigue valiendo lo mismo.`] },
              { t: `Agrupa de dos en dos y saca factor común: $${a}x(${lf(1, q)}) ${p < 0 ? '-' : '+'} ${Math.abs(p)}(${lf(1, q)}) = ${ok}$.`, por: ['¿Por qué aparece dos veces el mismo paréntesis?', `Los números se eligieron para eso. El paréntesis común, $(${lf(1, q)})$, se saca como factor.`] }
            ],
            comp: `Prueba con $x = 2$: $${P[0]} \\cdot 4 ${pm(P[1])} \\cdot 2 ${pm(P[2])} = ${v}$ y $(${a} \\cdot 2 ${pm(p)})(2 ${pm(q)}) = ${v}$. Dan lo mismo.`,
            si
          },
          key: `f4${a},${p},${q}`, sy: { e: PYp(P), a: `(${a}*x+(${p}))*(x+(${q}))` }
        });
      } },
      { d: 3, kind: 'pasos', tipo: 'Factorización completa', micro: 'fact', gen: R => {
        const k = R.int(0, 1), g = R.pick([2, 3, 5]), b = R.int(1, 6);
        const met = { f: 'factor-comun', t: 'Factoriza por partes: primero el factor común, después revisa cada factor hasta que ninguno se pueda factorizar más.' };
        if (k === 0) {
          const ok = `${g}x(x - ${b})(x + ${b})`, v = g * 8 - g * b * b * 2;
          return X(EX(R, ok, [{ t: `${g}x(x^2 - ${b * b})`, mis: 'fact-incompleta', e: 'incompleto' }, { t: `${g}x(x - ${b})^2`, mis: 'binom2', e: 'cuadrado' }, `x(${g}x - ${b})(${g}x + ${b})`, { t: `${g}(x - ${b})(x + ${b})`, e: 'sinX' }]), { q: `Factoriza por completo: $${g}x^3 - ${g * b * b}x$.`, kind: 'pasos',
            sol: {
              v: 2, piden: 'La factorización completa: ningún factor se puede factorizar más.', metodo: met,
              pasos: [
                { t: `Saca el factor común $${g}x$: $${g}x^3 - ${g * b * b}x = ${g}x(x^2 - ${b * b})$.`, por: ['¿Por qué se empieza por el factor común?', 'Después de sacarlo quedan números más pequeños, y se ve mejor qué caso es lo que queda.'] },
                { t: `Lo que queda es una [[diferencia-cuadrados|diferencia de cuadrados]]: $x^2 - ${b * b} = (x - ${b})(x + ${b})$.`, por: ['¿Cómo se reconoce?', `Son dos cuadrados restados: $x^2$ y $${b * b} = ${b}^2$.`] },
                { t: `Junta todo: $${ok}$.`, por: ['¿Cómo se sabe que ya está completa?', `Ningún factor se puede factorizar más: $x - ${b}$ y $x + ${b}$ ya son de grado $1$.`] }
              ],
              comp: `Prueba con $x = 2$: $${g} \\cdot 8 - ${g * b * b} \\cdot 2 = ${v}$ y $${g} \\cdot 2 \\cdot (2 - ${b})(2 + ${b}) = ${v}$. Dan lo mismo.`,
              si: {
                incompleto: { t: `Te detuviste en $${g}x(x^2 - ${b * b})$. El paréntesis todavía es una diferencia de cuadrados.`, paso: 2 },
                cuadrado: { t: `$(x - ${b})^2$ tiene un término del medio. $x^2 - ${b * b}$ no lo tiene: es $(x - ${b})(x + ${b})$.`, paso: 2 },
                sinX: { t: `Sacaste solo el $${g}$ y se perdió una $x$. Los dos términos tienen $x$: el factor común es $${g}x$.`, paso: 1 }
              }
            }, key: `f5a${g},${b}`, sy: { e: `${g}*x**3-${g * b * b}*x`, a: `${g}*x*(x-${b})*(x+${b})`, forma: true } });
        }
        const c = R.pick([1, 2, 3]), ok = c === 1 ? `(x - 1)(x + 1)(x^2 + 1)` : `(x - ${c})(x + ${c})(x^2 + ${c * c})`, c2 = c * c, c4 = Math.pow(c, 4), v = 256 - c4;
        return X(EX(R, ok, [{ t: `(x^2 - ${c * c})(x^2 + ${c * c})`, mis: 'fact-incompleta', e: 'incompleto' }, `(x - ${c})^2(x + ${c})^2`, `(x - ${c})(x + ${c})(x + ${c})^2`, { t: `(x - ${c})^4`, mis: 'binom2' }]), { q: `Factoriza por completo: $x^4 - ${Math.pow(c, 4)}$.`, kind: 'pasos',
          sol: {
            v: 2, piden: 'La factorización completa, con números reales.', metodo: { f: 'diferencia-cuadrados', t: 'Es una diferencia de cuadrados dos veces seguidas. Se factoriza hasta que ningún factor se pueda más.' },
            pasos: [
              { t: `Mira $x^4 - ${c4}$ como $(x^2)^2 - ${c2}^2$: queda $(x^2 - ${c2})(x^2 + ${c2})$.`, por: ['¿Por qué $x^4$ es un cuadrado?', '$x^4 = x^2 \\cdot x^2$, o sea $(x^2)^2$.'] },
              { t: `El primer factor otra vez es diferencia de cuadrados: $x^2 - ${c2} = (x - ${c})(x + ${c})$.`, por: ['¿Por qué se sigue?', 'Piden la factorización completa. Si un factor todavía se puede factorizar, falta un paso.'] },
              { t: `El factor $x^2 + ${c2}$ se queda así. Resultado: $${ok}$.`, por: [`¿Por qué $x^2 + ${c2}$ no se factoriza?`, `Es una suma de cuadrados. $x^2$ nunca es negativo, así que $x^2 + ${c2}$ nunca vale $0$ y no tiene factores de grado $1$.`] }
            ],
            comp: `Prueba con $x = 4$: $256 - ${c4} = ${v}$ y $(4 - ${c})(4 + ${c})(16 + ${c2}) = ${v}$. Dan lo mismo.`,
            si: { incompleto: { t: `Te detuviste en $(x^2 - ${c2})(x^2 + ${c2})$. El primer factor todavía es una diferencia de cuadrados.`, paso: 2 } },
            siSinError: 2
          }, key: `f5b${c}`, sy: { e: `x**4-${Math.pow(c, 4)}`, a: `(x-${c})*(x+${c})*(x**2+${c * c})`, forma: true } });
      } },
      { d: 2, kind: 'concepto', tipo: 'Cálculo rápido factorizando', micro: 'fact', gen: R => {
        const m = R.pick([50, 100, 200, 1000]), d = R.int(1, 4), a = m + d, b = m - d, ans = a * a - b * b;
        return X(NX(ans, [{ v: (a - b) * (a - b), mis: 'binom2', e: 'cuadradoResta' }, { v: 2 * m, mis: 'calculo', e: 'soloSuma' }, { v: a + b, mis: 'calculo', e: 'soloSuma' }], { pos: true }), { q: `Sin calculadora: ¿cuánto es $${a}^2 - ${b}^2$?`, kind: 'concepto',
          sol: {
            v: 2, piden: `El valor de $${a}^2 - ${b}^2$ sin elevar al cuadrado números grandes.`, metodo: { f: 'diferencia-cuadrados', t: 'Una resta de cuadrados se escribe como (resta) por (suma), que son cuentas fáciles.' },
            pasos: [
              { t: `Factoriza: $${a}^2 - ${b}^2 = (${a} - ${b})(${a} + ${b})$.`, por: ['¿Por qué conviene factorizar?', `Elevar $${a}$ al cuadrado a mano es largo. La resta y la suma de los dos números son cortas.`] },
              { t: `Calcula: $${a} - ${b} = ${a - b}$ y $${a} + ${b} = ${a + b}$.`, por: ['¿Por qué la suma sale redonda?', `$${a}$ y $${b}$ están a la misma distancia de $${m}$, uno arriba y otro abajo. Al sumarlos, esas distancias se cancelan.`] },
              { t: `Multiplica: $${a - b} \\cdot ${a + b} = ${ans}$.`, por: ['¿Por qué esta multiplicación sale rápido?', `$${a + b}$ es un número redondo: solo se multiplica $${a - b}$ por él.`] }
            ],
            comp: `Por el camino largo: $${a}^2 = ${a * a}$ y $${b}^2 = ${b * b}$. Restando, $${a * a} - ${b * b} = ${ans}$.`,
            si: {
              cuadradoResta: { t: `Calculaste $(${a} - ${b})^2$. Pero $${a}^2 - ${b}^2$ no es lo mismo: es $(${a} - ${b})(${a} + ${b})$.`, paso: 1 },
              soloSuma: { t: `Te quedaste con la suma, $${a + b}$. Falta multiplicarla por la resta, $${a - b}$.`, paso: 3 }
            }
          }, key: `f6${a},${b}`, sy: { e: `${a}**2-${b}**2` } });
      } }
    ]
  };

  // ---------- 2.4 Fracciones algebraicas ----------
  C.mt24 = {
    objetivo: ['Simplificar fracciones algebraicas factorizando', 'Sumar, restar, multiplicar y dividir fracciones algebraicas', 'Indicar los valores donde la expresión no está definida'],
    teoria: BOARD({
      idea: '<p>Una fracción algebraica es un cociente de polinomios. Se opera igual que las fracciones numéricas, pero primero se factoriza.</p>',
      regla: 'Simplificar: factoriza arriba y abajo y cancela FACTORES iguales: $\\dfrac{x^2 - 9}{x^2 + 3x} = \\dfrac{\\cancel{(x + 3)}(x - 3)}{x\\,\\cancel{(x + 3)}} = \\dfrac{x - 3}{x}$, con $x \\ne 0,\\ x \\ne -3$. Sumar: denominador común (el mcm de los denominadores factorizados).',
      si: '<p>Para simplificar expresiones y para resolver ecuaciones racionales.</p>',
      no: '<p>No canceles términos que están sumando: $\\dfrac{x + 3}{x} \\ne 3$. Las restricciones se miran en la expresión ORIGINAL (antes de cancelar).</p>',
      porque: '<p>Cancelar es dividir numerador y denominador para el mismo factor distinto de 0, como $\\dfrac{6}{9} = \\dfrac{2\\cdot 3}{3 \\cdot 3}$. Un término sumado no es un factor de todo el numerador.</p>'
    }),
    ej: [[0, 2], [1, 5], [3, 4]],
    errores: ['Cancelar términos: $\\dfrac{x + 5}{x + 2} = \\dfrac{5}{2}$ ✗.', 'Olvidar que $x$ no puede anular el denominador original.', 'Sumar numeradores y denominadores.', 'Al restar, no cambiar el signo de todo el segundo numerador.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Simplificar', micro: 'fact', gen: R => {
        const a = nz(R, -7, 7), b = nz(R, -7, 7);
        if (a === b || a === -b) return null;
        const num_ = pmul([1, a], [1, b]), den = pmul([1, a], [1, 0]), ok = tx`\dfrac{${lf(1, b)}}{x}`;
        const x0 = a === -1 ? 2 : 1, N0 = pval(num_, x0), D0 = pval(den, x0);
        return X(EX(R, ok, [{ t: tx`\dfrac{${b}}{x}`, mis: 'cancela-terminos', e: 'terminos' }, { t: tx`${lf(1, b)}`, mis: 'cancela-terminos', e: 'xDeMas' }, { t: tx`\dfrac{${lf(1, -b)}}{x}`, e: 'signo' }, { t: tx`\dfrac{${lf(1, b)}}{${lf(1, a)}}`, e: 'cancelX' }]), {
          q: `Simplifica: $\\dfrac{${poly(num_)}}{${poly(den)}}$.`, kind: 'problema',
          sol: {
            v: 2, piden: 'La fracción más simple que vale lo mismo.', metodo: { f: 'fraccion-algebraica', t: 'Se factoriza arriba y abajo. Después se cancelan los factores que se repiten.' },
            pasos: [
              { t: `Factoriza el numerador: $${poly(num_)} = (${lf(1, a)})(${lf(1, b)})$.`, por: ['¿Cómo se factoriza?', `Busca dos números que multiplicados den $${a * b}$ y sumados den $${a + b}$: son $${a}$ y $${b}$.`] },
              { t: `Factoriza el denominador: $${poly(den)} = x(${lf(1, a)})$.`, por: ['¿Qué se sacó?', 'Factor común: los dos términos tienen $x$.'] },
              { t: `Cancela el factor que se repite, $(${lf(1, a)})$. Queda $${ok}$.`, por: ['¿Por qué se puede cancelar?', `$(${lf(1, a)})$ multiplica a todo arriba y a todo abajo. Dividir arriba y abajo para lo mismo no cambia el valor.`] }
            ],
            comp: `Prueba con $x = ${x0}$: $\\dfrac{${N0}}{${D0}} = ${fr(F(N0, D0))}$ y $\\dfrac{${x0 + b}}{${x0}} = ${fr(F(x0 + b, x0))}$. Dan lo mismo.`,
            si: {
              terminos: { t: 'Tachaste las $x$ que están sumando. Solo se cancelan factores: cosas que multiplican a todo.', paso: 3 },
              xDeMas: { t: 'Cancelaste también la $x$ de abajo. Arriba no hay un factor $x$ para cancelarla.', paso: 3 },
              signo: { t: `Cambiaste el signo del número. El factor que queda arriba es $(${lf(1, b)})$.`, paso: 1 },
              cancelX: { t: `Cancelaste la $x$ en lugar de $(${lf(1, a)})$. La $x$ no es factor del numerador.`, paso: 3 }
            }
          },
          key: `a1${a},${b}`, sy: { e: `cancel((${PYp(num_)})/(${PYp(den)}))`, a: `(x+(${b}))/x` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Suma de fracciones algebraicas', micro: 'frac', gen: R => {
        const a = nz(R, -5, 5), b = nz(R, -5, 5), p = R.int(1, 5), q = R.int(1, 5), s = R.sign();
        if (a === b) return null;
        const N = [p + s * q, p * b + s * q * a], D = pmul([1, a], [1, b]);
        if (!N[0] && !N[1]) return null;
        const ok = tx`\dfrac{${poly(N)}}{(${lf(1, a)})(${lf(1, b)})}`, op = s > 0 ? '+' : '-', mono = v => poly([v, 0]);
        const x0 = [1, 2, 3, 4, 6, 7].find(z => z !== -a && z !== -b), V = add(F(p, x0 + a), F(s * q, x0 + b)), N0 = pval(N, x0), D0 = pval(D, x0);
        const red = s > 0 ? `${mono(p)} ${pm(p * b)} + ${mono(q)} ${pm(q * a)}` : `${mono(p)} ${pm(p * b)} - ${mono(q)} ${pm(-q * a)}`;
        const si = { sumaTodo: { t: 'Sumaste numeradores con numeradores y denominadores con denominadores. Con fracciones eso no vale: primero se busca un denominador común.', paso: 1 }, cruzado: { t: `Multiplicaste cada numerador por su propio binomio. A la primera fracción le falta $(${lf(1, b)})$, no $(${lf(1, a)})$.`, paso: 2 } };
        if (s < 0) si.menos = { t: `Sumaste $${q}(${lf(1, a)})$ en lugar de restarlo. El menos de la segunda fracción cambia el signo de todo su numerador.`, paso: 3 };
        return X(EX(R, ok, [{ t: tx`\dfrac{${p + s * q}}{${poly([2, a + b])}}`, mis: 'frac-suma', e: 'sumaTodo' }, { t: tx`\dfrac{${poly([p - s * q, p * b - s * q * a])}}{(${lf(1, a)})(${lf(1, b)})}`, mis: 'menos-parentesis', e: s < 0 ? 'menos' : null }, tx`\dfrac{${poly(N)}}{${lf(1, a)}}`, { t: tx`\dfrac{${poly([p + s * q, p * a + s * q * b])}}{(${lf(1, a)})(${lf(1, b)})}`, e: 'cruzado' }]), {
          q: `Efectúa: $\\dfrac{${p}}{${lf(1, a)}} ${s > 0 ? '+' : '-'} \\dfrac{${q}}{${lf(1, b)}}$.`, kind: 'problema',
          sol: {
            v: 2, piden: 'Una sola fracción.', metodo: { f: 'operar-fracciones-algebraicas', t: 'Como con números: se busca un denominador común, se amplifica y se suman los numeradores.' },
            pasos: [
              { t: `Usa como denominador común $(${lf(1, a)})(${lf(1, b)})$.`, por: ['¿Por qué ese denominador?', 'Los dos binomios no tienen factores comunes. Su producto es el menor que contiene a los dos.'] },
              { t: `Amplifica cada fracción. Arriba queda $${p}(${lf(1, b)}) ${op} ${q}(${lf(1, a)})$.`, por: ['¿Qué es amplificar?', `Multiplicar arriba y abajo por lo que le falta al denominador. A la primera le falta $(${lf(1, b)})$; a la segunda, $(${lf(1, a)})$.`] },
              { t: `Reduce el numerador: $${red} = ${poly(N)}$. Queda $${ok}$.`, por: s < 0 ? [`¿Por qué cambia el signo de $${q * a}$?`, `El menos va delante de todo $${q}(${lf(1, a)})$. Multiplica a los dos términos del paréntesis.`] : ['¿Cómo se reduce?', 'Reparte cada número y junta los términos con $x$ y los números sueltos.'] }
            ],
            comp: `Prueba con $x = ${x0}$: $\\dfrac{${p}}{${x0 + a}} ${op} \\dfrac{${q}}{${x0 + b}} = ${fr(V)}$ y $\\dfrac{${N0}}{${D0}} = ${fr(V)}$. Dan lo mismo.`,
            si
          },
          key: `a2${a},${b},${p},${q},${s}`, sy: { e: `together(${p}/(x+(${a}))${s > 0 ? '+' : '-'}${q}/(x+(${b})))`, a: `(${PYp(N)})/((x+(${a}))*(x+(${b})))` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Producto y cociente', micro: 'fact', gen: R => {
        const a = R.int(1, 6), b = R.int(1, 5), k = R.int(2, 4);
        const ok = tx`\dfrac{${k}}{x - ${b}}`;
        return X(EX(R, ok, [{ t: tx`\dfrac{${k}(x + ${a})}{x - ${b}}`, mis: 'calculo', e: 'sinCancelar' }, { t: tx`\dfrac{x - ${b}}{${k}}`, mis: 'div-frac', e: 'invertiste' }, { t: tx`\dfrac{${k}}{x + ${b}}`, e: 'otroFactor' }, { t: tx`\dfrac{${k * a}}{${b}}`, mis: 'cancela-terminos', e: 'terminos' }]), {
          q: `Simplifica: $\\dfrac{${k}x + ${k * a}}{x^2 - ${b * b}} \\div \\dfrac{x + ${a}}{x + ${b}}$.`, kind: 'problema',
          sol: {
            v: 2, piden: 'La expresión más simple que vale lo mismo.', metodo: { f: 'operar-fracciones-algebraicas', t: 'Dividir es multiplicar por la fracción volteada. Después se factoriza y se cancelan factores.' },
            pasos: [
              { t: `Cambia la división por una multiplicación por la fracción volteada: $\\dfrac{${k}x + ${k * a}}{x^2 - ${b * b}} \\cdot \\dfrac{x + ${b}}{x + ${a}}$.`, por: ['¿Por qué se voltea la segunda?', 'Dividir para una fracción es multiplicar por su recíproca: la misma fracción, volteada.'] },
              { t: `Factoriza: $${k}x + ${k * a} = ${k}(x + ${a})$ y $x^2 - ${b * b} = (x - ${b})(x + ${b})$.`, por: ['¿Qué casos de factorización son?', `Arriba, [[factor-comun|factor común]] $${k}$. Abajo, [[diferencia-cuadrados|diferencia de cuadrados]].`] },
              { t: `Cancela lo que está arriba y abajo: $(x + ${a})$ y $(x + ${b})$. Queda $${ok}$.`, por: ['¿Por qué se pueden cancelar?', 'Cada uno multiplica arriba y también abajo. Dividir arriba y abajo para lo mismo no cambia el valor.'] }
            ],
            comp: `Prueba con $x = 0$: $\\dfrac{${k * a}}{-${b * b}} \\div \\dfrac{${a}}{${b}} = ${fr(F(-k, b))}$ y $\\dfrac{${k}}{0 - ${b}} = ${fr(F(-k, b))}$. Dan lo mismo.`,
            si: {
              sinCancelar: { t: `Dejaste $(x + ${a})$ arriba. También está abajo, en la fracción volteada: se cancela.`, paso: 3 },
              invertiste: { t: 'Volteaste la fracción equivocada, o el resultado. Solo se voltea la que divide, la segunda.', paso: 1 },
              otroFactor: { t: `Cancelaste $(x - ${b})$, pero ese factor solo está abajo. El que está arriba y abajo es $(x + ${b})$.`, paso: 3 },
              terminos: { t: 'Tachaste las $x$ que están sumando. Solo se cancelan factores completos.', paso: 3 }
            }
          },
          key: `a3${a},${b},${k}`, sy: { e: `cancel((${k}*x+${k * a})/(x**2-${b * b})/((x+${a})/(x+${b})))`, a: `${k}/(x-${b})` }
        });
      } },
      { d: 3, kind: 'pasos', tipo: 'Fracción compuesta algebraica', micro: 'frac', gen: R => {
        const a = R.int(1, 5), ok = tx`\dfrac{x}{x + ${a}}`, a2 = a * a, x0 = a + 1;
        return X(EX(R, ok, [{ t: tx`\dfrac{x + ${a}}{x}`, mis: 'compleja', e: 'invertida' }, tx`\dfrac{x}{x - ${a}}`, { t: tx`\dfrac{1}{${a}}`, mis: 'cancela-terminos' }, tx`x - ${a}`]), {
          q: `Simplifica: $$\\dfrac{1 - \\dfrac{${a}}{x}}{1 - \\dfrac{${a * a}}{x^2}}$$`, kind: 'pasos',
          sol: {
            v: 2, piden: 'La fracción más simple que vale lo mismo.', metodo: { f: 'fraccion-compuesta', t: 'Se resuelve arriba y abajo por separado. Después se divide, se factoriza y se cancela.' },
            pasos: [
              { t: `Arriba: $1 - \\dfrac{${a}}{x} = \\dfrac{x - ${a}}{x}$.`, por: ['¿Por qué $1$ se escribe como $\\dfrac{x}{x}$?', 'Para restar fracciones hace falta el mismo denominador. Un número dividido para sí mismo es $1$.'] },
              { t: `Abajo: $1 - \\dfrac{${a2}}{x^2} = \\dfrac{x^2 - ${a2}}{x^2} = \\dfrac{(x - ${a})(x + ${a})}{x^2}$.`, por: [`¿Por qué se factoriza $x^2 - ${a2}$?`, 'Es una diferencia de cuadrados. Factorizada, se ve qué se puede cancelar.'] },
              { t: `Divide: multiplica lo de arriba por lo de abajo volteado, $\\dfrac{x - ${a}}{x} \\cdot \\dfrac{x^2}{(x - ${a})(x + ${a})}$.`, por: ['¿Por qué se voltea la de abajo?', 'La raya grande es una división. Dividir es multiplicar por la fracción volteada.'] },
              { t: `Cancela $(x - ${a})$ y una $x$. Queda $${ok}$.`, por: ['¿Por qué se cancela solo una $x$?', 'Arriba hay $x^2 = x \\cdot x$ y abajo una sola $x$. Se cancela una y queda una $x$ arriba.'] }
            ],
            comp: `Prueba con $x = ${x0}$: $\\dfrac{1 - \\dfrac{${a}}{${x0}}}{1 - \\dfrac{${a2}}{${x0 * x0}}} = ${fr(F(x0, x0 + a))}$ y $\\dfrac{${x0}}{${x0 + a}} = ${fr(F(x0, x0 + a))}$. Dan lo mismo.`,
            si: { invertida: { t: 'Volteaste la fracción equivocada y el resultado quedó al revés. La que se voltea es la de abajo.', paso: 3 } },
            siSinError: 4
          },
          key: `a4${a}`, sy: { e: `cancel((1-${a}/x)/(1-${a * a}/x**2))`, a: `x/(x+${a})` }
        });
      } },
      { d: 2, kind: 'concepto', tipo: 'Valores no permitidos', gen: R => {
        const a = nz(R, -6, 6), b = nz(R, -6, 6);
        if (a === b) return null;
        const ok = `$x \\ne ${-a}$ y $x \\ne ${-b}$`, D = poly(pmul([1, a], [1, b]));
        return X(CON(R, ok, [{ t: `$x \\ne ${a}$ y $x \\ne ${b}$`, mis: 'signo', e: 'signo' }, { t: `$x \\ne ${-b}$`, mis: 'dominio-frac' }, `$x \\ne 0$`, `Cualquier número real`]), {
          q: `¿Para qué valores NO está definida $\\dfrac{${lf(1, b)}}{${D}}$?`, kind: 'concepto',
          sol: {
            v: 2, tipo: 'concepto', piden: 'Los valores de $x$ que hacen cero el denominador.', metodo: { f: 'fraccion-algebraica', t: 'Una fracción no existe donde su denominador vale $0$. Esos valores se buscan en la fracción original.' },
            pasos: [
              { t: 'Una fracción no está definida cuando su denominador vale $0$.', por: ['¿Por qué no se puede dividir para $0$?', 'Dividir es buscar qué número por el divisor da el dividendo. Ningún número por $0$ da algo distinto de $0$.'] },
              { t: `Factoriza el denominador: $${D} = (${lf(1, a)})(${lf(1, b)})$.`, por: ['¿Para qué factorizar?', 'Un producto vale $0$ cuando alguno de sus factores vale $0$. Así se ve cada caso.'] },
              { t: `Iguala cada factor a $0$: $x = ${-a}$ o $x = ${-b}$.`, por: [`¿Y si $(${lf(1, b)})$ se cancela con el numerador?`, 'Igual está prohibido. Los valores no permitidos se miran en la fracción original, antes de simplificar.'] }
            ],
            si: { signo: { t: `Tomaste los números con el signo con que aparecen en los binomios. $${lf(1, a)}$ vale $0$ cuando $x = ${-a}$, no $${a}$.`, paso: 3 } }
          }, key: `a5${a},${b}`
        });
      } },
      { d: 2, kind: 'concepto', tipo: '¿En qué paso está el error?', gen: R => {
        const a = R.int(2, 9), b = R.int(2, 9), bad = R.pick([0, null]);
        if (a === b) return null;
        const st = bad === 0 ? [tx`\dfrac{x + ${a}}{x + ${b}} = \dfrac{\cancel{x} + ${a}}{\cancel{x} + ${b}}`, tx`= \dfrac{${a}}{${b}}`, tx`\text{Resultado: } \dfrac{${a}}{${b}}`] : [tx`\dfrac{x^2 - ${a * a}}{x + ${a}} = \dfrac{(x - ${a})(x + ${a})}{x + ${a}}`, tx`= x - ${a}`, tx`\text{con } x \ne ${-a}`];
        return X(STEPERR(R, { intro: bad === 0 ? `Un estudiante simplificó $\\dfrac{x + ${a}}{x + ${b}}$:` : `Un estudiante simplificó $\\dfrac{x^2 - ${a * a}}{x + ${a}}$:`, steps: st, bad, mis: 'cancela-terminos', why: bad === 0 ? 'La $x$ está sumando, no multiplicando a todo el numerador: no se puede cancelar. La fracción ya está simplificada.' : 'Todo está bien: se factorizó y se canceló un factor.' }), { key: `se24${a},${b},${bad}`,
          sol: { v: 2, tipo: 'concepto', piden: 'El primer paso del estudiante que no es válido, si hay alguno.', metodo: { f: 'fraccion-algebraica', t: 'Solo se cancelan factores: cosas que multiplican a todo el numerador y a todo el denominador.' },
            pasos: bad === 0 ? [
              { t: 'En el paso 1 tachó la $x$ de arriba con la de abajo.', por: ['¿Por qué eso no vale?', 'La $x$ está sumando, no multiplica a todo el numerador. Solo se cancelan factores.'] },
              { t: `Compruébalo con $x = 1$: $\\dfrac{1 + ${a}}{1 + ${b}} = ${fr(F(1 + a, 1 + b))}$, que no es $\\dfrac{${a}}{${b}}$.`, por: ['¿Entonces cómo se simplifica?', 'No se puede: arriba y abajo no tienen factores comunes. La fracción ya está simplificada.'] }
            ] : [
              { t: `El paso 1 está bien: $x^2 - ${a * a} = (x - ${a})(x + ${a})$.`, por: ['¿Qué caso de factorización es?', 'Diferencia de cuadrados: un cuadrado menos otro cuadrado.'] },
              { t: `El paso 2 también: cancela $(x + ${a})$, que multiplica arriba y abajo.`, por: ['¿Por qué esta vez sí se cancela?', `Porque $(x + ${a})$ es un factor: multiplica a todo el numerador y a todo el denominador.`] },
              { t: `El paso 3 anota bien que $x \\ne ${-a}$. No hay error.`, por: ['¿Por qué hace falta esa nota?', `En la fracción original, $x = ${-a}$ hace cero el denominador.`] }
            ], siSinError: 1 } });
      } }
    ]
  };

  // ---------- 2.5 Patrones y sucesiones ----------
  C.mt25 = {
    objetivo: ['Encontrar la regla de una sucesión aritmética o geométrica', 'Calcular un término lejano sin escribir todos', 'Resolver patrones que se repiten'],
    teoria: BOARD({
      idea: '<p>Un patrón es una regla que se repite. Si encuentras la regla, puedes saltar directamente al término 100 sin escribir los anteriores.</p>',
      regla: 'Aritmética (se suma $d$): $a_n = a_1 + (n - 1)\\,d$. Geométrica (se multiplica por $r$): $a_n = a_1\\,r^{\\,n-1}$. Patrón que se repite cada $k$ lugares: el lugar $n$ es igual al lugar del residuo de $n \\div k$ (si el residuo es 0, el último del ciclo).',
      si: '<p>Figuras que crecen, ahorros constantes, bacterias que se duplican, preguntas de «¿qué figura va en el lugar 100?».</p>',
      no: '<p>No uses $a_1 + n\\,d$: del primer al enésimo término hay $n - 1$ saltos. No confundas sumar la diferencia con multiplicar por la razón.</p>',
      porque: '<p>Para llegar al término $n$ desde el primero hay $n - 1$ pasos iguales; cada paso suma $d$ (o multiplica por $r$).</p>'
    }),
    ej: [[0, 3], [3, 6], [5, 2]],
    errores: ['Usar $a_1 + n\\,d$ en lugar de $a_1 + (n - 1)d$.', 'Creer que una sucesión es aritmética cuando se multiplica.', 'En un patrón cíclico, olvidar el caso de residuo 0.', 'Contar mal los saltos entre dos términos.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Término de una sucesión aritmética', gen: R => {
        const a1 = R.int(-10, 15), d = nz(R, -6, 7), n = R.int(8, 40), ans = a1 + (n - 1) * d, rara = a1 * Math.pow(d, 2) === ans;
        return X(NX(ans, [{ v: a1 + n * d, mis: 'progresion', e: 'nSaltos' }, { v: rara ? ans + 3 : a1 + (n - 2) * d, mis: 'calculo', e: rara ? null : 'unoMenos' }, { v: n * d, mis: 'lectura', e: 'sinA1' }]), {
          q: `En la sucesión $${[0, 1, 2, 3].map(i => a1 + i * d).join(',\\ ')},\\ \\ldots$ ¿cuál es el término número ${n}?`,
          sol: {
            v: 2, piden: `El término que está en el lugar ${n}.`, metodo: { f: 'sucesion-aritmetica', t: 'Cada término suma lo mismo. El término del lugar $n$ es el primero más $n - 1$ saltos.' },
            pasos: [
              { t: `Halla la diferencia: $${a1 + d} - ${P_(a1)} = ${d}$. Cada término suma $${d}$.`, por: ['¿Cómo se sabe que es aritmética?', 'La resta entre dos términos seguidos siempre da lo mismo. Esa resta se llama diferencia.'] },
              { t: `Del primer término al término ${n} hay $${n} - 1 = ${n - 1}$ saltos.`, por: [`¿Por qué $${n - 1}$ saltos y no $${n}$?`, `El primer término ya está puesto. Al término 2 se llega con 1 salto; al término ${n}, con ${n - 1}.`] },
              { t: `Suma esos saltos al primero: $${a1} + ${n - 1} \\cdot ${P_(d)} = ${ans}$.`, por: ['¿Hay una fórmula para esto?', 'Sí: $a_n = a_1 + (n - 1) \\cdot d$. Aquí $a_1$ es el primer término y $d$ la diferencia.'] }
            ],
            comp: `Revisa la regla con el término 4: $${a1} + 3 \\cdot ${P_(d)} = ${a1 + 3 * d}$, que es el cuarto de la lista.`,
            si: {
              nSaltos: { t: `Usaste ${n} saltos. Son ${n - 1}: el primer término ya está puesto antes de saltar.`, paso: 2 },
              unoMenos: { t: `Usaste ${n - 2} saltos, uno de menos. Del término 1 al ${n} hay ${n - 1}.`, paso: 2 },
              sinA1: { t: `Multiplicaste ${n} por la diferencia y olvidaste el primer término, $${a1}$.`, paso: 3 }
            }
          },
          key: `s1${a1},${d},${n}`, sy: { e: `${a1}+(${n}-1)*(${d})` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Sucesión geométrica', gen: R => {
        const a1 = R.pick([1, 2, 3, 5, -2, 64, 81]), r = R.pick([2, 3, -2, F(1, 2), F(1, 3)]), n = R.int(5, 7), ans = mul(a1, pow(F(r), n - 1));
        if (Math.abs(val(ans)) > 5000 || (!isInt(ans) && ans.d > 81)) return null;
        const t = [0, 1, 2, 3].map(i => fr(mul(a1, pow(F(r), i))));
        const rT = fr(F(r)), rP = isInt(F(r)) && val(F(r)) > 0 ? rT : `\\left(${rT}\\right)`, pw = pow(F(r), n - 1), neg_ = val(F(r)) < 0;
        const lista = Array.from({ length: n }, (_, i) => fr(mul(a1, pow(F(r), i))));
        return X(NX(ans, [{ v: mul(a1, pow(F(r), n)), mis: 'progresion', e: 'nExp' }, { v: add(t.length && mul(a1, pow(F(r), 3)), mul(sub(mul(a1, F(r)), a1), n - 4)), mis: 'progresion' }, { v: neg(ans), mis: 'signo', e: 'signo' }]), {
          q: `¿Cuál es el término número ${n} de la sucesión $${t.join(',\\ ')},\\ \\ldots$?`,
          sol: {
            v: 2, piden: `El término que está en el lugar ${n}.`, metodo: { f: 'sucesion-geometrica', t: 'Cada término se multiplica por lo mismo. El término del lugar $n$ es el primero por la razón elevada a $n - 1$.' },
            pasos: [
              { t: `Halla la razón: $${t[1]} \\div ${P_(t[0])} = ${rT}$. Cada término se multiplica por $${rT}$.`, por: ['¿Cómo se sabe que es geométrica?', 'La división entre dos términos seguidos siempre da lo mismo. Ese número se llama razón.'] },
              { t: `Del primer término al término ${n} hay $${n - 1}$ multiplicaciones por $${rT}$.`, por: [`¿Por qué $${n - 1}$ y no $${n}$?`, `El primer término ya está puesto. Cada paso al siguiente es una multiplicación más.`] },
              { t: `Calcula: $${P_(a1)} \\cdot ${rP}^{${n - 1}} = ${P_(a1)} \\cdot ${M.par(fr(pw))} = ${fr(ans)}$.`, por: ['¿Por qué se eleva la razón?', `Multiplicar ${n - 1} veces por el mismo número es elevarlo a ${n - 1}. La fórmula es $a_n = a_1 \\cdot r^{n - 1}$.`] }
            ],
            comp: `Sigue la lista multiplicando por $${rT}$: $${lista.join(',\\ ')}$. El término ${n} es $${fr(ans)}$.`,
            si: {
              nExp: { t: `Elevaste la razón a ${n}. Son ${n - 1} multiplicaciones: el primer término ya está puesto.`, paso: 2 },
              signo: { t: neg_ ? `Revisa el signo. Un negativo elevado a ${n - 1} da ${(n - 1) % 2 ? 'negativo' : 'positivo'}, porque el exponente es ${(n - 1) % 2 ? 'impar' : 'par'}.` : 'Revisa el signo. Con razón positiva, todos los términos tienen el signo del primero.', paso: 3 }
            }
          },
          key: `s2${a1},${fr(F(r))},${n}`, sy: { e: `(${a1})*(${PY(r)})**(${n}-1)` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Figuras que crecen', gen: R => {
        const shape = R.pick([{ w: 'triángulos', a: 3, d: 2, t: 'fósforos' }, { w: 'cuadrados', a: 4, d: 3, t: 'palitos' }, { w: 'hexágonos', a: 6, d: 5, t: 'palitos' }]), n = R.int(10, 40), ans = shape.a + (n - 1) * shape.d;
        const A = shape.a, D = shape.d, T = shape.t, uno = T.slice(0, -1);
        return X(NX(ans, [{ v: A * n, mis: 'progresion', e: 'sinCompartir' }, { v: A + n * D, mis: 'progresion', e: 'nSaltos' }, { v: D * n, mis: 'calculo', e: 'sinPrimero' }], { pos: true }), {
          q: `Con ${shape.t} se forma una fila de ${shape.w} pegados, uno al lado del otro, compartiendo un lado. Un ${shape.w.slice(0, -1)} usa ${shape.a} ${shape.t}; cada ${shape.w.slice(0, -1)} nuevo agrega ${shape.d}. ¿Cuántos ${shape.t} se necesitan para ${n} ${shape.w}?`,
          sol: {
            v: 2, piden: `Cuántos ${T} hacen falta para ${n} ${shape.w}.`, metodo: { f: 'sucesion-aritmetica', t: `Es una sucesión aritmética: la primera figura usa ${A} y cada figura nueva suma ${D}.` },
            pasos: [
              { t: `La primera figura usa $${A}$ ${T}.`, por: ['¿Por qué la primera es distinta?', `No tiene con quién compartir lados. Usa sus ${A} ${T} completos.`] },
              { t: `Cada una de las otras $${n} - 1 = ${n - 1}$ figuras agrega $${D}$.`, por: [`¿Por qué agrega $${D}$ y no $${A}$?`, `Comparte un lado con la anterior. Ese ${uno} ya estaba puesto: $${A} - 1 = ${D}$.`] },
              { t: `Suma: $${A} + ${n - 1} \\cdot ${D} = ${ans}$.`, por: ['¿Por qué se multiplica?', `Son ${n - 1} figuras y cada una agrega ${D}: es sumar ${D} muchas veces.`] }
            ],
            comp: `Revisa la regla con 2 ${shape.w}: $${A} + 1 \\cdot ${D} = ${A + D}$, porque comparten un lado y ese ${uno} no se pone dos veces.`,
            si: {
              sinCompartir: { t: `Contaste ${A} ${T} por figura. Cada figura nueva comparte un lado con la anterior y solo agrega ${D}.`, paso: 2 },
              nSaltos: { t: `Sumaste ${D} para las ${n} figuras. La primera ya está contada con ${A}; solo agregan ${D} las otras ${n - 1}.`, paso: 2 },
              sinPrimero: { t: `Contaste ${D} por cada figura. La primera usa ${A}: falta un ${uno}.`, paso: 1 }
            }
          },
          key: `s3${shape.w},${n}`, sy: { e: `${shape.a}+(${n}-1)*${shape.d}` }
        });
      } },
      { d: 3, kind: 'pasos', tipo: '¿Qué lugar ocupa?', gen: R => {
        const a1 = R.int(2, 20), d = R.int(3, 9), n = R.int(15, 80), N = a1 + (n - 1) * d;
        return X(NX(n, [{ v: n - 1, mis: 'progresion', e: 'sinSumar1' }, { v: n + 1, mis: 'progresion' }, { v: F(N, d), mis: 'calculo' }], { pos: true }), {
          q: `En la sucesión $${a1},\\ ${a1 + d},\\ ${a1 + 2 * d},\\ \\ldots$ ¿qué lugar ocupa el número $${N}$?`,
          sol: {
            v: 2, piden: `El lugar $n$ donde aparece $${N}$.`, metodo: { f: 'sucesion-aritmetica', t: 'Se escribe el término del lugar $n$ con la fórmula, se iguala al número dado y se despeja $n$.' },
            pasos: [
              { t: `Halla la diferencia: $${a1 + d} - ${a1} = ${d}$.`, por: ['¿Para qué sirve la diferencia?', `Dice cuánto suma cada salto. Desde $${a1}$ hay que dar saltos de $${d}$ hasta llegar a $${N}$.`] },
              { t: `Plantea: $${a1} + (n - 1) \\cdot ${d} = ${N}$.`, por: ['¿Por qué esa ecuación?', `El término del lugar $n$ es el primero más $n - 1$ saltos. Ese término debe ser $${N}$.`] },
              { t: `Resta $${a1}$ y divide para $${d}$: $n - 1 = (${N} - ${a1}) \\div ${d} = ${n - 1}$.`, por: ['¿Por qué se resta primero?', 'Para dejar solo lo que tiene $n$. Es la balanza: lo mismo en los dos lados.'] },
              { t: `Suma $1$: $n = ${n}$.`, por: ['¿Por qué se suma $1$ al final?', `$${n - 1}$ son los saltos. El lugar es uno más, porque se empieza a contar desde el primer término.`] }
            ],
            comp: `Reemplaza en la regla: $${a1} + ${n - 1} \\cdot ${d} = ${N}$ ✓`,
            si: { sinSumar1: { t: `Respondiste los saltos, $${n - 1}$. El lugar es uno más: $${n}$.`, paso: 4 } }
          },
          key: `s4${a1},${d},${n}`, sy: { e: `solve(Eq(${a1}+(x-1)*${d},${N}),x)[0]` }
        });
      } },
      { d: 1, kind: 'concepto', tipo: 'Identificar la regla', gen: CV([
        R => { const a = R.int(2, 5), r = R.int(2, 3), t = [0, 1, 2, 3].map(i => a * Math.pow(r, i)); return { q: `¿Qué regla genera $${t.join(',\\ ')},\\ \\ldots$?`, ok: `Multiplicar por ${r}`, wr: [{ t: `Sumar ${t[1] - t[0]}`, mis: 'progresion', e: 'soloDos' }, `Sumar ${r}`, `Multiplicar por ${r + 1}`, 'Elevar al cuadrado'],
          s: { v: 2, tipo: 'concepto', piden: 'La regla que pasa de un término al siguiente.', metodo: { f: 'sucesion-geometrica', t: 'Se prueba con restas y con divisiones entre términos seguidos. La que da siempre lo mismo es la regla.' },
            pasos: [
              { t: `Prueba restando: $${t[1]} - ${t[0]} = ${t[1] - t[0]}$, pero $${t[2]} - ${t[1]} = ${t[2] - t[1]}$.`, por: ['¿Por qué no es sumar siempre lo mismo?', 'Las restas entre términos seguidos dan distinto. Si la regla fuera sumar, darían igual.'] },
              { t: `Prueba dividiendo: $${t[1]} \\div ${t[0]} = ${r}$ y $${t[2]} \\div ${t[1]} = ${r}$.`, por: ['¿Qué quiere decir que las divisiones den igual?', `Cada término es el anterior multiplicado por $${r}$.`] }
            ],
            si: { soloDos: { t: `Miraste solo los dos primeros términos. Del segundo al tercero no se suma ${t[1] - t[0]}: se suma ${t[2] - t[1]}.`, paso: 1 } } }, k: `i1${a},${r}` }; },
        R => { const a = R.int(1, 9), d = R.int(2, 9), t = [0, 1, 2, 3].map(i => a + i * d); return { q: `¿Cuál será el siguiente término de $${t.join(',\\ ')},\\ \\ldots$?`, ok: `$${a + 4 * d}$`, wr: [{ t: `$${t[3] * 2}$`, mis: 'progresion' }, `$${a + 4 * d + 1}$`, `$${a + 5 * d}$`, `$${t[3] + d - 1}$`],
          s: { v: 2, tipo: 'concepto', piden: 'El número que sigue en la lista.', metodo: { f: 'sucesion-aritmetica', t: 'Si la resta entre términos seguidos es siempre la misma, el siguiente es el último más esa diferencia.' },
            pasos: [
              { t: `Halla la diferencia: $${t[1]} - ${t[0]} = ${d}$.`, por: ['¿Cómo se comprueba que siempre suma lo mismo?', `Resta los otros pares seguidos: $${t[2]} - ${t[1]} = ${d}$ y $${t[3]} - ${t[2]} = ${d}$.`] },
              { t: `Suma $${d}$ al último: $${t[3]} + ${d} = ${a + 4 * d}$.`, por: ['¿Por qué al último?', 'El siguiente término viene justo después del último que se ve.'] }
            ] }, k: `i2${a},${d}` }; }
      ]) },
      { d: 2, kind: 'problema', tipo: 'Patrón que se repite', gen: R => {
        const cyc = R.pick([['A', 'B', 'C', 'D'], ['rojo', 'azul', 'verde', 'amarillo', 'blanco'], ['do', 're', 'mi', 'fa', 'sol'], ['triángulo', 'cuadrado', 'círculo', 'estrella']]), n = R.int(40, 200), k = cyc.length, r = n % k, pos = r === 0 ? k : r, q = Math.floor(n / k);
        return X(CON(R, cyc[pos - 1], cyc.filter((_, i) => i !== pos - 1).map(x => (r === 0 && x === cyc[0] ? { t: x, e: 'residuo0' } : x)).concat(['No se puede saber']), true), {
          q: `Una secuencia repite siempre el mismo ciclo: ${cyc.join(', ')}, ${cyc.join(', ')}, … ¿Qué elemento ocupa el lugar ${n}?`, kind: 'problema',
          sol: {
            v: 2, piden: `El elemento que está en el lugar ${n}.`, metodo: { f: 'patron-ciclico', t: 'Un ciclo se repite igual. El residuo de dividir el lugar para el tamaño del ciclo dice dónde cae.' },
            pasos: [
              { t: `El ciclo tiene $${k}$ elementos: cada $${k}$ lugares vuelve a empezar.`, por: ['¿Por qué importa el tamaño del ciclo?', `Los lugares $${k}$, $${2 * k}$, $${3 * k}$… cierran siempre un ciclo. Así se avanza de ${k} en ${k} sin escribir todo.`] },
              { t: `Divide: $${n} = ${k} \\cdot ${q} + ${r}$.`, por: ['¿Qué dice esa división?', `Caben ${q} ciclos completos y sobran ${r} lugares.`] },
              r === 0 ? { t: `Residuo $0$: el lugar ${n} cierra un ciclo, así que es el último, ${cyc[k - 1]}.`, por: ['¿Por qué residuo $0$ es el último y no el primero?', `El lugar ${n} termina justo un ciclo. Igual que el lugar ${k}, que es el último elemento.`] }
                : { t: `Residuo $${r}$: es el lugar ${r} del ciclo, ${cyc[pos - 1]}.`, por: ['¿Por qué se cuenta desde el inicio del ciclo?', `Cada ciclo completo empieza de nuevo. Los ${r} lugares que sobran se cuentan desde el primer elemento.`] }
            ],
            comp: r === 0 ? `Revisa con el lugar ${k}: es ${cyc[k - 1]}, el último del ciclo. El lugar ${n} también cierra un ciclo.` : `Revisa: el lugar ${k * q} cierra un ciclo con ${cyc[k - 1]}. ${r === 1 ? 'El lugar siguiente' : `Los ${r} lugares siguientes`} empiezan otra vez y llegan a ${cyc[pos - 1]}.`,
            si: { residuo0: { t: 'Con residuo $0$ elegiste el primero del ciclo. Residuo $0$ quiere decir que el ciclo terminó justo: es el último.', paso: 3 } }
          },
          key: `s6${cyc.join('')},${n}`
        });
      } }
    ]
  };
  // =====================================================================================
  // UNIDAD 3 · Ecuaciones e inecuaciones
  // =====================================================================================
  Object.assign(MIS, {
    'transponer': { tipo: 'signo', t: 'Pasar un término al otro lado sin cambiarle el signo', exp: '«Pasar restando» es restar en AMBOS lados: si $3x + 5 = 20$, entonces $3x = 20 - 5 = 15$, no $20 + 5$.' },
    'mcm-parcial': { tipo: 'procedimiento', t: 'Multiplicar por el mcm solo algunos términos', exp: 'Para quitar denominadores se multiplica TODO término de los dos lados por el mcm, también los que no tienen denominador.' },
    'despeje-div': { tipo: 'procedimiento', t: 'Restar o dividir mal al despejar', exp: 'Si $ax = b$, entonces $x = \\dfrac{b}{a}$ (se divide para el coeficiente completo, con su signo). Restar $a$ no deja sola a la $x$.' },
    'sistema-resta': { tipo: 'signo', t: 'Restar mal las ecuaciones al eliminar', exp: 'Al restar dos ecuaciones se resta TODO: $(2x + 3y) - (2x - y) = 4y$, porque $3y - (-y) = 4y$.' },
    'sistema-tipo': { tipo: 'conceptual', t: 'Confundir sistema sin solución con sistema de infinitas soluciones', exp: 'Si los coeficientes de $x$ y de $y$ son proporcionales pero los términos independientes no, las rectas son paralelas: no hay solución. Si TODO es proporcional, es la misma recta: infinitas soluciones.' },
    'una-raiz': { tipo: 'procedimiento', t: 'Quedarse con una sola solución de una ecuación de segundo grado', exp: 'Si $(x - a)(x - b) = 0$, puede anularse el primer factor O el segundo: hay dos soluciones, $x = a$ y $x = b$.' },
    'raiz-pm': { tipo: 'conceptual', t: 'Olvidar la solución negativa de x² = k', exp: '$x^2 = 9$ tiene dos soluciones, $x = 3$ y $x = -3$, porque $(-3)^2 = 9$. Por eso se escribe $x = \\pm 3$.' },
    'formula-general': { tipo: 'procedimiento', t: 'Usar mal la fórmula general', exp: '$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$: el $2a$ divide a TODO el numerador y $-b$ es el opuesto de $b$.' },
    'eleva-cuadrado': { tipo: 'procedimiento', t: 'No elevar bien al cuadrado', exp: 'Para quitar $\\sqrt{A} = c$ se elevan los DOS lados al cuadrado: $A = c^2$. Si el lado derecho es un binomio, $(x - 3)^2 = x^2 - 6x + 9$, no $x^2 - 9$.' },
    'ineq-cuadratica': { tipo: 'conceptual', t: 'Tomar la zona equivocada en una inecuación cuadrática o racional', exp: 'Con las raíces marcadas, prueba un número de cada zona. Para $(x - a)(x - b)$ con $a < b$: negativo ENTRE las raíces y positivo AFUERA.' },
    'multiplica-den': { tipo: 'procedimiento', t: 'Multiplicar una inecuación por un denominador con x', exp: 'En $\\dfrac{x - 1}{x - 3} \\ge 0$ no se puede multiplicar por $(x - 3)$ sin saber su signo. Se usan los puntos críticos y una tabla de signos.' },
    'abs-un-caso': { tipo: 'procedimiento', t: 'Resolver solo un caso del valor absoluto', exp: '$|A| = c$ con $c > 0$ da DOS casos: $A = c$ o $A = -c$.' },
    'abs-ineq': { tipo: 'conceptual', t: 'Confundir |A| < c con |A| > c', exp: '$|A| < c$: distancia menor que $c$, un solo tramo, $-c < A < c$. $|A| > c$: dos tramos, $A < -c$ o $A > c$.' }
  });
  Object.assign(MICRO, {
    sist: { t: 'Sistemas por eliminación', tema: 'mt32', html: 'Multiplica una o las dos ecuaciones para que una incógnita tenga el mismo coeficiente; resta (o suma, si quedan opuestos) y esa incógnita desaparece. Con el valor hallado, reemplaza en una de las ecuaciones originales y comprueba en la otra.' },
    radic: { t: 'Ecuaciones con radicales', tema: 'mt34', html: 'Aísla la raíz, eleva al cuadrado los DOS lados (el lado derecho completo, como binomio) y resuelve. Después reemplaza cada resultado en la ecuación ORIGINAL: los que no cumplen son raíces extrañas.' },
    abs: { t: 'Valor absoluto', tema: 'mt36', html: '$|A|$ es la distancia de $A$ al 0. $|A| = c$ con $c > 0$: $A = c$ o $A = -c$. $|A| < c$: $-c < A < c$. $|A| > c$: $A < -c$ o $A > c$. Si $c < 0$, $|A| = c$ no tiene solución.' }
  });
  const tm = (k, v) => { v = v || 'x'; return k === 1 ? v : k === -1 ? '-' + v : k + v; };                  // 3x, -x, x
  const LT = (cs, vs) => { let s = ''; cs.forEach((k, i) => { if (!k) return; const t = (Math.abs(k) === 1 && vs[i] ? '' : Math.abs(k)) + (vs[i] || ''); s += s ? (k < 0 ? ' - ' : ' + ') + t : (k < 0 ? '-' : '') + t; }); return s || '0'; };
  const SYS = (rows, vs) => tx`\begin{cases} ${rows.map(r => LT(r.slice(0, -1), vs) + ' = ' + r[r.length - 1]).join(' \\\\ ')} \end{cases}`;
  const UNIQ = rows => rows.filter(Boolean).filter((r, i, A) => !(A[i + 1] && A[i + 1][0] === r[0]));
  const RELS = [{ t: '<', p: '<', s: true, lt: true }, { t: '\\le', p: '<=', s: false, lt: true }, { t: '>', p: '>', s: true, lt: false }, { t: '\\ge', p: '>=', s: false, lt: false }];
  const flipRel = r => RELS.find(z => z.s === r.s && z.lt !== r.lt);
  const strRel = r => RELS.find(z => z.lt === r.lt && z.s !== r.s);
  const rayI = (r, v) => (r.lt ? [{ a: null, b: F(v), cb: !r.s }] : [{ a: F(v), b: null, ca: !r.s }]);
  const sortV = vs => vs.slice().sort((p, q) => val(F(p)) - val(F(q)));
  function nlFig(I, alt) {
    const xs = [].concat(...I.map(i => [i.a, i.b])).filter(z => z != null).map(z => val(F(z)));
    const lo = Math.floor(Math.min(...xs)) - 3, hi = Math.ceil(Math.max(...xs)) + 3, step = hi - lo > 16 ? 2 : 1;
    return { kind: 'nl', min: lo, max: hi, step, iv: I.map(i => ({ a: i.a == null ? null : val(F(i.a)), b: i.b == null ? null : val(F(i.b)), ca: !!i.ca, cb: !!i.cb })), alt };
  }
  const ivAlt = I => 'Recta numérica con la solución sombreada: ' + I.map(i => (i.a == null ? 'desde menos infinito' : `desde ${M.n(val(F(i.a)))} (${i.ca ? 'incluido' : 'sin incluir'})`) + ' ' + (i.b == null ? 'hasta más infinito' : `hasta ${M.n(val(F(i.b)))} (${i.cb ? 'incluido' : 'sin incluir'})`)).join(' y ');

  // ---------- 3.1 Ecuaciones de primer grado y planteamiento ----------
  C.mt31 = {
    objetivo: ['Resolver ecuaciones de primer grado con paréntesis y fracciones', 'Despejar una letra en una fórmula', 'Plantear y resolver problemas con una ecuación'],
    teoria: BOARD({
      idea: '<p>Una ecuación es una balanza en equilibrio: lo que hagas en un lado, hazlo en el otro, y la balanza sigue equilibrada. Resolver es dejar sola a la $x$.</p>',
      regla: 'Pasos: 1) quita denominadores multiplicando TODO por el mcm; 2) quita paréntesis; 3) junta las $x$ en un lado y los números en el otro; 4) divide para el coeficiente de $x$; 5) comprueba. Ejemplo: $\\dfrac{x}{2} + 3 = x - 1 \\;\\Rightarrow\\; x + 6 = 2x - 2 \\;\\Rightarrow\\; 8 = x$.',
      si: '<p>En todo problema que se traduce a «algo es igual a algo» con la incógnita sin exponente: edades, dinero, perímetros, mezclas, y en los despejes de fórmulas de Física.</p>',
      no: '<p>«Pasar restando» no es magia: es restar en AMBOS lados. Si multiplicas por el mcm, multiplica también los términos sin denominador. Si la $x$ queda al cuadrado, ya no es de primer grado (subtema 3.3).</p>',
      porque: '<p>Si $a = b$, entonces $a + c = b + c$ y $a \\cdot c = b \\cdot c$ (y se puede dividir para $c \\ne 0$). Cada paso da una ecuación equivalente: con las mismas soluciones.</p>'
    }),
    ej: [[0, 3], [2, 5], [3, 8]],
    errores: ['Pasar un término al otro lado sin cambiarle el signo.', 'Multiplicar por el mcm solo los términos con denominador.', '$-3(x - 2) = -3x - 6$ ✗ (es $-3x + 6$).', 'En $5x = 20$, restar 5 en lugar de dividir para 5.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Ecuación lineal', micro: 'lineal', gen: R => {
        const a = nz(R, -9, 9), c = nz(R, -9, 9), b = R.int(-20, 20), d = R.int(-20, 20);
        if (a === c || b === d) return null;
        const k = a - c, ans = F(d - b, k);
        if (ans.d > 6) return null;
        const bal = ['¿Por qué se hace lo mismo en los dos lados?', 'Una ecuación es como una balanza en equilibrio. Si haces lo mismo en los dos lados, sigue en equilibrio. «Pasa restando» es solo el atajo.'];
        const pasos = [{ t: `${c < 0 ? 'Suma' : 'Resta'} $${tm(Math.abs(c))}$ en los dos lados para juntar las $x$: $${tm(k)}${b ? ' ' + pm(b) : ''} = ${d}$.`, por: bal }], si = { signoX: { t: `Pasaste $${tm(c)}$ al lado izquierdo sin cambiarle el signo: quedó $${tm(a + c)}$ en lugar de $${tm(k)}$.`, paso: 1 } };
        if (b) { pasos.push({ t: `${b > 0 ? 'Resta' : 'Suma'} $${Math.abs(b)}$ en los dos lados: $${tm(k)} = ${d} ${pm(-b)} = ${d - b}$.`, por: [`¿Por qué ${b > 0 ? 'restar' : 'sumar'} $${Math.abs(b)}$?`, `Para dejar sola la parte con $x$ hay que quitar el $${b}$. Se quita con la operación contraria, en los dos lados.`] }); si.signoNum = { t: `Pasaste el $${b}$ sin cambiarle el signo. Para quitarlo de un lado se hace la operación contraria en los dos.`, paso: pasos.length }; }
        if (k !== 1) { pasos.push({ t: `Divide los dos lados para $${k}$: $x = ${d - b} \\div ${P_(k)} = ${fr(ans)}$.`, por: [`¿Por qué se divide para $${k}$?`, `$${tm(k)}$ quiere decir $${k}$ por $x$. Dividir deshace esa multiplicación.`] }); si.invertida = { t: `Dividiste al revés. Se divide el número para el coeficiente de $x$: $${d - b} \\div ${P_(k)}$.`, paso: pasos.length }; si.restaste = { t: `Restaste $${k}$ en lugar de dividir. $${tm(k)}$ es una multiplicación: se deshace dividiendo.`, paso: pasos.length }; }
        const L = add(mul(a, ans), b), xs = M.par(fr(ans));
        return X(NX(ans, [{ v: F(d + b, k), mis: 'transponer', e: b ? 'signoNum' : null }, { v: a + c ? F(d - b, a + c) : null, mis: 'transponer', e: 'signoX' }, { v: d - b ? F(k, d - b) : null, mis: 'despeje-div', e: k !== 1 ? 'invertida' : null }, { v: (d - b) - k, mis: 'despeje-div', e: k !== 1 ? 'restaste' : null }], { lhs: 'x' }), {
          q: `Resuelve: $${lf(a, b)} = ${lf(c, d)}$.`,
          sol: {
            v: 2, piden: 'El valor de $x$ que hace verdadera la igualdad.', metodo: { f: 'despejar', t: 'Junta las $x$ en un lado y los números en el otro, haciendo lo mismo en los dos lados.' },
            pasos,
            comp: `Reemplaza en la ecuación de partida: $${a} \\cdot ${xs} ${pm(b)} = ${fr(L)}$ y $${c} \\cdot ${xs} ${pm(d)} = ${fr(L)}$. Los dos lados dan lo mismo.`,
            si
          },
          key: `l1${a},${b},${c},${d}`, sy: { e: `solve(Eq(${a}*x+(${b}),${c}*x+(${d})),x)[0]` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Ecuación con paréntesis', micro: 'signos', gen: R => {
        const a = R.int(2, 7), c = R.int(2, 6), b = R.int(1, 6), d = R.int(1, 6), s = R.int(-6, 9);
        if (a === c) return null;
        const e = a * (s - b) - c * (s + d), k = a - c, ab = a * b, cd = c * d, S = ab + cd;
        const pasos = [
          { t: `Quita los paréntesis: $${a}x - ${ab} - ${c}x - ${cd} = ${e}$.`, por: [`¿Por qué $-${c}(x + ${d})$ da $-${c}x - ${cd}$?`, `El $-${c}$ multiplica a los dos términos del paréntesis: $-${c} \\cdot x$ y $-${c} \\cdot ${d} = -${cd}$.`] },
          { t: `Junta lo parecido: $${tm(k)} - ${S} = ${e}$.`, por: ['¿Qué se junta?', `Las $x$: $${a}x - ${c}x = ${tm(k)}$. Los números: $-${ab} - ${cd} = -${S}$.`] },
          { t: `Suma $${S}$ en los dos lados: $${tm(k)} = ${e} + ${S} = ${e + S}$.`, por: ['¿Por qué sumar en los dos lados?', 'Una ecuación es una balanza. Para quitar una resta se suma lo mismo en los dos lados, y sigue en equilibrio.'] }
        ];
        if (k !== 1) pasos.push({ t: `Divide para $${k}$: $x = ${e + S} \\div ${P_(k)} = ${s}$.`, por: [`¿Por qué se divide para $${k}$?`, `$${tm(k)}$ quiere decir $${k}$ por $x$. Dividir deshace esa multiplicación.`] });
        return X(NX(s, [{ v: F(e + a * b - c * d, k), mis: 'menos-parentesis', e: 'menosParentesis' }, { v: F(e + b + c * d, k), mis: 'calculo', e: 'sinMultiplicar' }, { v: F(e - a * b - c * d, k), mis: 'transponer', e: 'signoNum' }], { lhs: 'x' }), {
          q: `Resuelve: $${a}(x - ${b}) - ${c}(x + ${d}) = ${e}$.`,
          sol: {
            v: 2, piden: 'El valor de $x$ que hace verdadera la igualdad.', metodo: { f: 'despejar', t: 'Primero quita los paréntesis con la propiedad distributiva. Después junta las $x$ y despeja con la balanza.' },
            pasos,
            comp: `Reemplaza en la ecuación de partida: $${a}(${s} - ${b}) - ${c}(${s} + ${d}) = ${a * (s - b)} - ${P_(c * (s + d))} = ${e}$.`,
            si: {
              menosParentesis: { t: `Escribiste $+${cd}$: el menos no llegó al segundo término del paréntesis. $-${c} \\cdot ${d} = -${cd}$.`, paso: 1 },
              sinMultiplicar: { t: `Escribiste $-${b}$ en lugar de $-${ab}$. El $${a}$ multiplica también al $${b}$.`, paso: 1 },
              signoNum: { t: `Pasaste el $-${S}$ al otro lado restando. Para quitar una resta se suma en los dos lados.`, paso: 3 }
            }
          },
          key: `l2${a},${b},${c},${d},${s}`, sy: { e: `solve(Eq(${a}*(x-${b})-${c}*(x+${d}),${e}),x)[0]` }
        });
      } },
      { d: 2, kind: 'pasos', tipo: 'Ecuación con fracciones', micro: 'lineal', gen: R => {
        const p = R.pick([2, 3, 4, 5, 6]), r = R.pick([2, 3, 4, 5, 6]), q = R.int(1, 9), s = R.int(1, 6);
        if (p === r) return null;
        const m = lcm(p, r), u = m / p, w = m / r, ans = F(m * s + w * q, u + w);
        if (ans.d > 9) return null;
        const si = { sinMultS: { t: `No multiplicaste el $${s}$ por $${m}$. Todos los términos se multiplican, también el del lado derecho.`, paso: 2 }, signo: { t: `Escribiste $+${w * q}$. El $${w}$ multiplica a $-${q}$: da $-${w * q}$.`, paso: 3 } };
        if (w > 1) si.sinMultQ = { t: `Multiplicaste por $${w}$ solo la $x$ del paréntesis. El $${q}$ también se multiplica: $${w} \\cdot ${q} = ${w * q}$.`, paso: 3 };
        return X(NX(ans, [{ v: F(s + w * q, u + w), mis: 'mcm-parcial', e: 'sinMultS' }, { v: F(m * s - w * q, u + w), mis: 'menos-parentesis', e: 'signo' }, { v: F(m * s + q, u + w), mis: 'mcm-parcial', e: w > 1 ? 'sinMultQ' : null }], { lhs: 'x' }), {
          q: `Resuelve: $\\dfrac{x}{${p}} + \\dfrac{x - ${q}}{${r}} = ${s}$.`,
          sol: {
            v: 2, piden: 'El valor de $x$ que hace verdadera la igualdad.', metodo: { f: 'ecuacion-fracciones', t: 'Multiplica todos los términos por el mcm de los denominadores. Así desaparecen las fracciones y queda una ecuación sin fracciones.' },
            pasos: [
              { t: `El mcm de $${p}$ y $${r}$ es $${m}$.`, por: ['¿Para qué sirve el mcm?', 'Es el número más pequeño que se puede dividir para los dos denominadores. Multiplicar por él quita todas las fracciones.'] },
              { t: `Multiplica cada término por $${m}$. Como $${m} \\div ${p} = ${u}$ y $${m} \\div ${r} = ${w}$, queda $${tm(u)} + ${w === 1 ? '' : w}(x - ${q}) = ${m * s}$.`, por: [`¿Por qué se multiplica también el $${s}$?`, `Es la balanza: lo que se hace a un lado se hace al otro. Por eso $${s} \\cdot ${m} = ${m * s}$.`] },
              { t: `Quita el paréntesis: $${tm(u)} + ${tm(w)} - ${w * q} = ${m * s}$.`, por: [`¿Por qué $-${w * q}$?`, `El $${w}$ multiplica a los dos términos de $(x - ${q})$: $${w} \\cdot (-${q}) = -${w * q}$.`] },
              { t: `Junta las $x$ y suma $${w * q}$ en los dos lados: $${tm(u + w)} = ${m * s} + ${w * q} = ${m * s + w * q}$.`, por: ['¿Por qué sumar en los dos lados?', `Para quitar el $-${w * q}$ de la izquierda. Haciendo lo mismo en los dos lados, la igualdad se mantiene.`] },
              { t: `Divide para $${u + w}$: $x = ${m * s + w * q} \\div ${u + w} = ${fr(ans)}$.`, por: [`¿Por qué se divide para $${u + w}$?`, `$${tm(u + w)}$ quiere decir $${u + w}$ por $x$. Dividir deshace esa multiplicación.`] }
            ],
            comp: `Reemplaza $x = ${fr(ans)}$ en la ecuación de partida. Primer término: $${M.par(fr(ans))} \\div ${p} = ${fr(div(ans, p))}$. Segundo: $(${fr(ans)} - ${q}) \\div ${r} = ${fr(div(sub(ans, q), r))}$. Suma: $${fr(div(ans, p))} + ${M.par(fr(div(sub(ans, q), r)))} = ${s}$.`,
            si
          },
          key: `l3${p},${r},${q},${s}`, sy: { e: `solve(Eq(x/${p}+(x-${q})/${r},${s}),x)[0]` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Problema de planteamiento', micro: 'lineal', gen: R => {
        const k = R.int(0, 3);
        // Explicaciones en formato 2 (GUIA-EXPLICACIONES.md). El despeje se justifica con la balanza y la
        // comprobación reemplaza en el ENUNCIADO, no en la ecuación armada.
        const met = { f: 'plantear-ecuacion', t: 'Escribe con una letra lo que no conoces y traduce el enunciado a una [[plantear-ecuacion|ecuación]]. Luego despeja la letra con la balanza.' };
        const balanza = q_ => [q_ || '¿Por qué se hace lo mismo en los dos lados?', 'Una ecuación es como una balanza en equilibrio. Si haces lo mismo en los dos lados, sigue en equilibrio. «Pasa restando» es solo el atajo de esto.'];
        const divide = (c, v) => [`¿Por qué se divide entre $${c}$?`, `$${c}${v}$ quiere decir $${c}$ por $${v}$. Dividir entre $${c}$ deshace esa multiplicación; se hace en los dos lados para mantener el equilibrio.`];
        if (k === 0) {
          const n = 2 * R.int(5, 40), N = 3 * n + 6, ans = n + 4;
          return X(NX(ans, [{ v: n, mis: 'lectura', e: 'menor' }, { v: n + 2, mis: 'lectura', e: 'medio' }, { v: F(N, 3), mis: 'calculo' }, { v: n + 6, mis: 'calculo', e: 'tercio' }], { pos: true }), {
            q: `La suma de tres números pares consecutivos es ${N}. ¿Cuál es el mayor de los tres?`,
            sol: {
              v: 2, piden: 'El mayor de los tres números pares.', metodo: met,
              pasos: [
                { t: 'Nombra los números: el menor es $n$; los siguientes, $n + 2$ y $n + 4$.', por: ['¿Por qué se suma de $2$ en $2$?', 'Consecutivos quiere decir uno detrás de otro. Entre dos pares seguidos hay un impar: después de $6$ viene $8$, y $6 + 2 = 8$.'] },
                { t: `Plantea la ecuación: $n + (n + 2) + (n + 4) = ${N}$.`, por: [`¿Por qué se iguala a $${N}$?`, `El enunciado dice que la suma de los tres es ${N}. La ecuación escribe esa frase con símbolos.`] },
                { t: `Junta lo parecido: $3n + 6 = ${N}$.`, por: ['¿De dónde salen $3n$ y $6$?', 'Hay tres veces $n$: $n + n + n = 3n$. Los números sueltos suman $2 + 4 = 6$.'] },
                { t: `Resta $6$ en los dos lados: $3n = ${N} - 6 = ${N - 6}$.`, por: balanza('¿Por qué se resta $6$ en los dos lados?') },
                { t: `Divide los dos lados entre $3$: $n = ${N - 6} \\div 3 = ${n}$.`, por: divide(3, 'n') },
                { t: `Responde lo que piden, el mayor: $${n} + 4 = ${ans}$.`, por: ['¿Por qué no se responde $n$?', `La pregunta pide el mayor de los tres. $n = ${n}$ es el menor; el mayor es $n + 4$.`] }
              ],
              estrategia: { t: 'Atajo: con tres números seguidos y separados igual, el del medio es la suma dividida entre $3$.', pasos: [`El del medio: $${N} \\div 3 = ${n + 2}$.`, `El mayor está $2$ más arriba: $${n + 2} + 2 = ${ans}$.`] },
              comp: `Reemplaza en el enunciado: los números son $${n}$, $${n + 2}$ y $${ans}$. Son pares y seguidos, y $${n} + ${n + 2} + ${ans} = ${N}$.`,
              si: {
                menor: { t: `Respondiste $n$, el menor de los tres. La pregunta pide el mayor: $${n} + 4 = ${ans}$.`, paso: 6 },
                medio: { t: `Respondiste el número del medio. La pregunta pide el mayor, que está $2$ más arriba: $${n + 2} + 2 = ${ans}$.`, paso: 6 },
                tercio: { t: `Dividiste la suma entre $3$ como si fuera el menor y le sumaste $4$. Pero $${N} \\div 3 = ${n + 2}$ es el del medio, porque la suma tiene el $+ 6$.`, paso: 3 }
              }
            },
            key: `p0${N}`, sy: { e: `solve(Eq(3*x+6,${N}),x)[0]+4` }
          });
        }
        if (k === 1) {
          const m = R.pick([3, 4]), h = R.int(4, 14), f = (m - 2) * h, Mh = m * h, nm = R.pick(['Marta', 'Rosa', 'Elena', 'Lucía']);
          const veces = m === 3 ? 'el triple' : 'el cuádruple';
          const pasos = [
            { t: `Nombra lo que no conoces: hoy el hijo tiene $h$ años y ${nm}, $${m}h$.`, por: [`¿Por qué ${nm} tiene $${m}h$ años?`, `Su edad es ${veces} de la del hijo, es decir, $${m}$ veces $h$. $${m}h$ quiere decir $${m}$ por $h$.`] },
            { t: `Suma ${f} años a cada uno: el hijo tendrá $h + ${f}$ y ${nm}, $${m}h + ${f}$.`, por: ['¿Por qué se suman a los dos?', `Dentro de ${f} años, los dos habrán vivido ${f} años más. El tiempo pasa igual para todos.`] },
            { t: `Plantea la ecuación: $${m}h + ${f} = 2(h + ${f})$.`, por: [`¿Por qué $2(h + ${f})$ y no $2h + ${f}$?`, `El enunciado pide el doble de la edad futura del hijo, que es $h + ${f}$. El paréntesis hace que se duplique todo, también los ${f} años.`] },
            { t: `Quita el paréntesis: $${m}h + ${f} = 2h + ${2 * f}$.`, por: [`¿De dónde sale $${2 * f}$?`, `El $2$ multiplica a todo lo que está dentro del paréntesis: $2 \\cdot h = 2h$ y $2 \\cdot ${f} = ${2 * f}$.`] },
            { t: `Resta $2h$ y $${f}$ en los dos lados: $${tm(m - 2, 'h')} = ${2 * f} - ${f} = ${f}$.`, por: balanza('¿Por qué se resta en los dos lados?') }
          ];
          pasos.push(m === 3
            ? { t: `Responde lo que piden: hoy el hijo tiene $h = ${h}$ años.`, por: ['¿Por qué esta es la respuesta y no la edad de dentro de unos años?', `La pregunta pide la edad de hoy, que es $h$. Dentro de ${f} años tendrá $${h} + ${f} = ${h + f}$.`] }
            : { t: `Divide entre $2$ y responde: hoy el hijo tiene $h = ${f} \\div 2 = ${h}$ años.`, por: divide(2, 'h') });
          return X(NX(h, [{ v: Mh, mis: 'lectura', e: 'madre' }, { v: h + f, mis: 'lectura', e: 'futuro' }, { v: F(f, m), mis: 'calculo' }, { v: 2 * h, mis: 'calculo' }], { pos: true }), {
            q: `Hoy la edad de ${nm} es ${veces} de la de su hijo. Dentro de ${f} años, la edad de ${nm} será el doble de la de su hijo. ¿Cuántos años tiene hoy el hijo?`,
            sol: {
              v: 2, piden: 'La edad que tiene hoy el hijo.', metodo: met, pasos,
              comp: `Reemplaza en el enunciado: hoy el hijo tiene $${h}$ y ${nm} $${m} \\cdot ${h} = ${Mh}$. En ${f} años tendrán $${h + f}$ y $${Mh + f}$, y $2 \\cdot ${h + f} = ${Mh + f}$.`,
              si: {
                madre: { t: `Respondiste la edad de ${nm}. La pregunta pide la edad del hijo: $h = ${h}$.`, paso: 6 },
                futuro: { t: `Respondiste la edad del hijo dentro de ${f} años. La pregunta pide la de hoy: $${h + f} - ${f} = ${h}$.`, paso: 6 }
              }
            },
            key: `p1${m},${h}`, sy: { e: `solve(Eq(${m}*x+${f},2*(x+${f})),x)[0]` }
          });
        }
        if (k === 2) {
          const A = R.pick([6, 8, 10, 12]), B = R.pick([3, 4, 5]), x = R.int(20, 90), y = R.int(15, 80), N = x + y, T_ = A * x + B * y;
          return X(NX(x, [{ v: y, mis: 'lectura', e: 'ninos' }, { v: F(T_ - B * N, A + B), mis: 'calculo', e: 'signo' }, { v: F(T_, A + B), mis: 'calculo', e: 'parejas' }, { v: F(N, 2), mis: 'calculo', e: 'mitad' }], { pos: true }), {
            q: `Para una función de teatro se vendieron ${N} entradas: las de adulto a ${A} dólares y las de niño a ${B} dólares. Se recaudaron ${T_} dólares. ¿Cuántas entradas de adulto se vendieron?`,
            sol: {
              v: 2, piden: 'Cuántas entradas de adulto se vendieron.', metodo: met,
              pasos: [
                { t: `Nombra lo que no conoces: entradas de adulto, $a$; de niño, $${N} - a$.`, por: [`¿Por qué las de niño son $${N} - a$?`, `En total hay ${N} entradas. Si $a$ son de adulto, las que sobran son de niño.`] },
                { t: `Plantea el dinero: $${A}a + ${B}(${N} - a) = ${T_}$.`, por: ['¿Por qué se multiplica cada grupo por su precio?', `Cada entrada de adulto deja ${A} dólares, así que $a$ entradas dejan $${A}a$. Con las de niño pasa lo mismo, a ${B} dólares.`] },
                { t: `Quita el paréntesis: $${A}a + ${B * N} - ${B}a = ${T_}$.`, por: [`¿De dónde sale $${B * N}$?`, `El $${B}$ multiplica a los dos términos del paréntesis: $${B} \\cdot ${N} = ${B * N}$ y $${B} \\cdot a = ${B}a$.`] },
                { t: `Junta las $a$: $${A - B}a + ${B * N} = ${T_}$.`, por: [`¿Por qué $${A}a - ${B}a$ da $${A - B}a$?`, `Son ${A} veces $a$ menos ${B} veces $a$: quedan $${A} - ${B} = ${A - B}$ veces $a$.`] },
                { t: `Resta $${B * N}$ en los dos lados: $${A - B}a = ${T_} - ${B * N} = ${T_ - B * N}$.`, por: balanza(`¿Por qué se resta $${B * N}$ en los dos lados?`) },
                { t: `Divide entre $${A - B}$: $a = ${T_ - B * N} \\div ${A - B} = ${x}$.`, por: divide(A - B, 'a') }
              ],
              comp: `Reemplaza en el enunciado: $${x}$ de adulto y $${N} - ${x} = ${y}$ de niño. Dinero: $${A} \\cdot ${x} + ${B} \\cdot ${y} = ${T_}$.`,
              si: {
                ninos: { t: `Respondiste las entradas de niño. La pregunta pide las de adulto: $${N} - ${y} = ${x}$.`, paso: 1 },
                signo: { t: `Al juntar las $a$ sumaste $${A}a + ${B}a$. Pero el $${B}a$ va restando, porque sale de $-${B} \\cdot a$.`, paso: 4 },
                parejas: { t: 'Dividiste el dinero entre la suma de los dos precios. Eso supone que se vendió una de niño por cada una de adulto, y el enunciado no lo dice.', paso: 2 },
                mitad: { t: 'Repartiste las entradas por mitades. El enunciado no dice que se vendió el mismo número de cada tipo.', paso: 1 }
              }
            },
            key: `p2${A},${B},${x},${y}`, sy: { e: `solve(Eq(${A}*x+${B}*(${N}-x),${T_}),x)[0]` }
          });
        }
        const w = R.int(3, 25), d = R.int(2, 12), P = 4 * w + 2 * d;
        return X(NX(w, [{ v: w + d, mis: 'lectura', e: 'largo' }, { v: F(P - d, 4), mis: 'calculo', e: 'parentesis' }, { v: F(P - 2 * d, 2), mis: 'calculo' }, { v: w * (w + d), mis: 'perim-area', e: 'area' }], { pos: true, u: 'cm' }), {
          q: `El largo de un rectángulo mide ${d} cm más que el ancho, y su perímetro es ${P} cm. ¿Cuánto mide el ancho?`,
          sol: {
            v: 2, piden: 'Cuánto mide el ancho del rectángulo.', metodo: met,
            pasos: [
              { t: `Nombra lo que no conoces: el ancho es $a$ y el largo, $a + ${d}$.`, por: [`¿Por qué el largo es $a + ${d}$?`, `El largo mide ${d} cm más que el ancho: al ancho se le suman ${d}.`] },
              { t: `Plantea el perímetro: $2a + 2(a + ${d}) = ${P}$.`, por: ['¿Por qué hay dos anchos y dos largos?', 'El perímetro es la suma de los cuatro lados. Un rectángulo tiene dos anchos iguales y dos largos iguales.'] },
              { t: `Quita el paréntesis y junta las $a$: $4a + ${2 * d} = ${P}$.`, por: [`¿De dónde salen $4a$ y $${2 * d}$?`, `El $2$ multiplica a todo lo de adentro: $2 \\cdot ${d} = ${2 * d}$. Y $2a + 2a$ son cuatro veces $a$, o sea, $4a$.`] },
              { t: `Resta $${2 * d}$ en los dos lados: $4a = ${P} - ${2 * d} = ${P - 2 * d}$.`, por: balanza(`¿Por qué se resta $${2 * d}$ en los dos lados?`) },
              { t: `Divide entre $4$: $a = ${P - 2 * d} \\div 4 = ${w}$.`, por: divide(4, 'a') },
              { t: `Responde lo que piden: el ancho mide $${w}\\ \\mathrm{cm}$.`, por: ['¿Por qué no se responde el largo?', `La pregunta pide el ancho, que es $a$. El largo mide $${w} + ${d} = ${w + d}$ cm.`] }
            ],
            comp: `Reemplaza en el enunciado: ancho $${w}$ cm y largo $${w + d}$ cm, que son ${d} más. Perímetro: $2 \\cdot ${w} + 2 \\cdot ${w + d} = ${P}$.`,
            si: {
              largo: { t: `Respondiste el largo. La pregunta pide el ancho, que mide ${d} cm menos: $${w + d} - ${d} = ${w}$.`, paso: 6 },
              parentesis: { t: `En $2(a + ${d})$ multiplicaste solo la $a$ y dejaste el ${d} sin duplicar. El $2$ multiplica a todo lo que está dentro.`, paso: 3 },
              area: { t: 'Multiplicaste el ancho por el largo: eso es el área. La pregunta pide el ancho.', paso: 6 }
            }
          },
          key: `p3${w},${d}`, sy: { e: `solve(Eq(2*x+2*(x+${d}),${P}),x)[0]` }
        });
      } },
      { d: 1, kind: 'concepto', tipo: '¿Qué propiedad se usó?', gen: R => {
        const k = R.int(0, 3), a = R.int(2, 9), b = R.int(2, 15), c = R.int(16, 40);
        const S = (f, t, pasos, si) => ({ sol: { v: 2, tipo: 'concepto', piden: 'La regla que permite pasar de la primera igualdad a la segunda.', metodo: { f, t }, pasos, si, siSinError: 1 } });
        const igual = 'Compara las dos igualdades, mira qué cambió y busca la operación que produce ese cambio.';
        if (k === 0) return X(PROP(R, { from: `${a}x + ${b} = ${c}`, to: `${a}x = ${c - b}`, ok: `Restar ${b} en ambos lados`, wr: [{ t: `Sumar ${b} en ambos lados`, mis: 'transponer', e: 'sumar' }, `Dividir ambos lados para ${b}`, `Restar ${b} solo en el lado izquierdo`, `Multiplicar ambos lados por ${b}`], why: `Restar el mismo número en los dos lados mantiene la igualdad: $${a}x + ${b} - ${b} = ${c} - ${b}$. Eso es lo que se abrevia como «pasa restando».` }),
          S('despejar', igual, [
            { t: `A la izquierda desapareció el $+ ${b}$, y a la derecha quedó $${c} - ${b} = ${c - b}$.`, por: [`¿Qué operación quita un $+ ${b}$?`, `Restar $${b}$, porque $${b} - ${b} = 0$.`] },
            { t: `Se restó $${b}$ en los dos lados.`, por: ['¿Por qué en los dos lados?', 'Una igualdad es una balanza. Si haces lo mismo en los dos lados, sigue en equilibrio. «Pasa restando» es el atajo.'] }
          ], { sumar: { t: `Sumar $${b}$ dejaría $${a}x + ${2 * b}$ a la izquierda. Para quitar el $+ ${b}$ se resta.`, paso: 1 } }));
        if (k === 1) return X(PROP(R, { from: `-${a}x = ${a * b}`, to: `x = -${b}`, ok: `Dividir ambos lados para $-${a}$`, wr: [{ t: `Dividir ambos lados para $${a}$`, mis: 'signo', e: 'sinSigno' }, { t: `Sumar $${a}$ en ambos lados`, mis: 'despeje-div' }, `Multiplicar ambos lados por $-${a}$`, `Restar $${a}$ en ambos lados`], why: `Para dejar sola la $x$ se divide para su coeficiente COMPLETO, con signo: $\\dfrac{-${a}x}{-${a}} = \\dfrac{${a * b}}{-${a}} = -${b}$.` }),
          S('despejar', igual, [
            { t: `A la izquierda quedó solo $x$: desapareció el $-${a}$ que multiplicaba.`, por: ['¿Qué deshace una multiplicación?', `La división. $-${a}x$ quiere decir $-${a}$ por $x$.`] },
            { t: `Se dividió para $-${a}$ en los dos lados: $${a * b} \\div (-${a}) = -${b}$.`, por: [`¿Por qué para $-${a}$ y no para $${a}$?`, `El número que multiplica a $x$ es $-${a}$, con su signo. Dividiendo para $${a}$ quedaría $-x$, no $x$.`] }
          ], { sinSigno: { t: `Dividir para $${a}$ deja $-x = ${b}$, no $x = -${b}$. Hay que dividir para $-${a}$, con su signo.`, paso: 2 } }));
        if (k === 2) return X(PROP(R, { from: `\\dfrac{x}{${a}} = ${b}`, to: `x = ${a * b}`, ok: `Multiplicar ambos lados por $${a}$`, wr: [{ t: `Dividir ambos lados para $${a}$`, mis: 'despeje-div', e: 'dividir' }, `Restar $${a}$ en ambos lados`, `Sumar $${a}$ en ambos lados`, `Restar $x$ en ambos lados`], why: `Multiplicar los dos lados por $${a}$ deshace la división: $${a}\\cdot\\dfrac{x}{${a}} = ${a}\\cdot ${b}$.` }),
          S('despejar', igual, [
            { t: `A la izquierda desapareció la división para $${a}$.`, por: ['¿Qué deshace una división?', `La multiplicación: $${a}$ por $\\dfrac{x}{${a}}$ da $x$.`] },
            { t: `Se multiplicó por $${a}$ en los dos lados: $${b} \\cdot ${a} = ${a * b}$.`, por: ['¿Por qué también a la derecha?', 'Es la balanza: lo que se hace a un lado se hace al otro.'] }
          ], { dividir: { t: `Dividir para $${a}$ daría $\\dfrac{x}{${a * a}}$. Para deshacer una división se multiplica.`, paso: 1 } }));
        return X(PROP(R, { from: `${a}(x - ${b}) = ${c}`, to: `${a}x - ${a * b} = ${c}`, ok: 'Propiedad distributiva', wr: ['Propiedad conmutativa', 'Propiedad asociativa', { t: `Restar ${b} en ambos lados`, mis: 'transponer', e: 'restar' }, 'Elemento neutro de la suma'], why: `Se multiplicó $${a}$ por cada término del paréntesis: $${a}\\cdot x - ${a}\\cdot ${b}$.` }),
          S('propiedades', igual, [
            { t: `Desapareció el paréntesis: el $${a}$ multiplicó a $x$ y a $${b}$.`, por: ['¿Qué propiedad hace eso?', 'La distributiva: un número que multiplica a un paréntesis multiplica a cada término de adentro.'] },
            { t: `Por eso aparece $-${a * b}$: $${a} \\cdot ${b} = ${a * b}$.`, por: [`¿Por qué no cambió el $${c}$?`, 'La distributiva solo reescribe el lado izquierdo. No se hizo ninguna operación en los dos lados.'] }
          ], { restar: { t: `Si se restara $${b}$ en los dos lados, cambiaría también el $${c}$. Aquí el $${c}$ sigue igual: solo se quitó el paréntesis.`, paso: 2 } }));
      } },
      { d: 2, kind: 'concepto', tipo: '¿En qué paso está el error?', gen: R => {
        const c = R.int(1, 4), a = c + R.int(2, 6), b = R.int(1, 9), d = R.int(1, 12), v = R.pick([0, 2, null]), k = a - c;
        const ok = F(d + b, k), w0 = F(d - b, k);
        const st = v === 0 ? [tx`${a}x - ${tm(c)} = ${d} - ${b}`, tx`${tm(k)} = ${d - b}`, tx`x = ${fr(w0)}`]
          : v === 2 ? [tx`${a}x - ${tm(c)} = ${d} + ${b}`, tx`${tm(k)} = ${d + b}`, tx`x = ${d + b} - ${k} = ${d + b - k}`]
            : [tx`${a}x - ${tm(c)} = ${d} + ${b}`, tx`${tm(k)} = ${d + b}`, tx`x = ${fr(ok)}`];
        const xs = M.par(fr(ok)), L = sub(mul(a, ok), b);
        const comp = `Reemplaza en la ecuación de partida: $${a} \\cdot ${xs} - ${b} = ${fr(L)}$ y $${c} \\cdot ${xs} + ${d} = ${fr(L)}$.`;
        const bien1 = { t: `El paso 1 está bien: restó $${tm(c)}$ y sumó $${b}$ en los dos lados.`, por: ['¿Por qué está bien?', 'Hizo lo mismo en los dos lados: la balanza sigue en equilibrio.'] };
        const bien2 = { t: `El paso 2 también: $${a}x - ${tm(c)} = ${tm(k)}$.`, por: ['¿Por qué se restan los números de las $x$?', 'Son términos semejantes: se restan sus coeficientes y la $x$ se queda.'] };
        return X(STEPERR(R, { intro: `Un estudiante resolvió $${a}x - ${b} = ${tm(c)} + ${d}$:`, steps: st, bad: v, mis: v === 0 ? 'transponer' : 'despeje-div', why: v === 0 ? `Al restar $${tm(c)}$ y SUMAR $${b}$ en ambos lados queda $${tm(k)} = ${d} + ${b}$. El estudiante pasó el $-${b}$ sin cambiarle el signo.` : v === 2 ? `De $${k}x = ${d + b}$ se DIVIDE para $${k}$: $x = ${fr(ok)}$. Restar $${k}$ no deja sola a la $x$.` : `Todo es correcto: $x = ${fr(ok)}$.` }), { key: `se31${a},${b},${c},${d},${v}`,
          sol: { v: 2, tipo: 'concepto', piden: 'El primer paso del estudiante que no es válido, si hay alguno.', metodo: { f: 'despejar', t: 'Revisa cada paso con la balanza: ¿se hizo lo mismo en los dos lados?' },
            pasos: v === 0 ? [
              { t: `En el paso 1 pasó el $-${b}$ a la derecha como $-${b}$.`, por: ['¿Qué debía hacer?', `Para quitar un $-${b}$ se suma $${b}$ en los dos lados. A la derecha queda $${d} + ${b}$.`] },
              { t: `Lo correcto: $${tm(k)} = ${d + b}$, y $x = ${d + b} \\div ${k} = ${fr(ok)}$.`, por: ['¿Cómo se comprueba?', comp] }
            ] : v === 2 ? [
              bien1, bien2,
              { t: `En el paso 3 restó $${k}$. Lo correcto es dividir: $x = ${d + b} \\div ${k} = ${fr(ok)}$.`, por: ['¿Por qué dividir?', `$${tm(k)}$ es $${k}$ por $x$. Una multiplicación se deshace dividiendo.`] }
            ] : [
              bien1, bien2,
              { t: `El paso 3 divide bien: $${d + b} \\div ${k} = ${fr(ok)}$. No hay error.`, por: ['¿Cómo se comprueba?', comp] }
            ], siSinError: v === 2 ? 3 : 1 } });
      } },
      { d: 2, kind: 'concepto', tipo: 'Despejar una letra en una fórmula', gen: CV([
        { q: 'En la fórmula del área del trapecio $A = \\dfrac{(B + b)\\,h}{2}$, ¿cuál es el despeje correcto de $h$?', ok: '$h = \\dfrac{2A}{B + b}$', wr: [{ t: '$h = \\dfrac{A}{2(B + b)}$', mis: 'despeje-div', e: 'dividirDos' }, { t: '$h = 2A - (B + b)$', mis: 'despeje-div', e: 'restar' }, '$h = \\dfrac{2A}{B} - b$', '$h = \\dfrac{A(B + b)}{2}$'],
          s: { v: 2, tipo: 'concepto', piden: 'La fórmula con $h$ sola a un lado.', metodo: { f: 'despejar-formula', t: 'Se deshacen las operaciones que rodean a $h$, de afuera hacia adentro, haciendo lo mismo en los dos lados.' },
            pasos: [
              { t: 'Multiplica los dos lados por $2$: $2A = (B + b)\\,h$.', por: ['¿Por qué primero por $2$?', 'Todo el lado derecho está dividido para $2$. Multiplicar por $2$ deshace esa división.'] },
              { t: 'Divide los dos lados para $(B + b)$: $h = \\dfrac{2A}{B + b}$.', por: ['¿Por qué se divide para todo $(B + b)$?', 'La $h$ está multiplicada por todo el paréntesis. Se divide para todo, no solo para una parte.'] }
            ],
            si: { dividirDos: { t: 'Dividiste para $2$ en vez de multiplicar. La fórmula ya divide para $2$; para deshacerlo se multiplica.', paso: 1 }, restar: { t: '$(B + b)$ multiplica a $h$: se deshace dividiendo, no restando.', paso: 2 } } }, k: 'd1' },
        { q: 'En $v = v_0 + a\\,t$, ¿cuál es el despeje correcto de $t$?', ok: '$t = \\dfrac{v - v_0}{a}$', wr: [{ t: '$t = \\dfrac{v + v_0}{a}$', mis: 'transponer', e: 'signo' }, { t: '$t = \\dfrac{v}{a} - v_0$', mis: 'despeje-div', e: 'orden' }, '$t = a(v - v_0)$', '$t = v - v_0 - a$'],
          s: { v: 2, tipo: 'concepto', piden: 'La fórmula con $t$ sola a un lado.', metodo: { f: 'despejar-formula', t: 'Primero se quita lo que suma; después, lo que multiplica.' },
            pasos: [
              { t: 'Resta $v_0$ en los dos lados: $v - v_0 = a\\,t$.', por: ['¿Por qué se resta primero?', 'La $t$ está multiplicada por $a$, y además hay un $v_0$ sumando. Primero se quita lo que suma.'] },
              { t: 'Divide los dos lados para $a$: $t = \\dfrac{v - v_0}{a}$.', por: ['¿Por qué se divide todo $v - v_0$?', 'Al dividir un lado, se divide el lado completo, no solo una parte.'] }
            ],
            si: { signo: { t: 'Pasaste $v_0$ sumando. Está sumando, así que se resta en los dos lados.', paso: 1 }, orden: { t: 'Dividiste solo $v$ para $a$. Al dividir un lado se divide todo: $\\dfrac{v - v_0}{a}$.', paso: 2 } } }, k: 'd2' },
        { q: 'En el perímetro de un rectángulo $P = 2(\\ell + a)$, ¿cuál es el despeje correcto de $\\ell$?', ok: '$\\ell = \\dfrac{P}{2} - a$', wr: [{ t: '$\\ell = \\dfrac{P}{2} + a$', mis: 'transponer', e: 'signo' }, { t: '$\\ell = \\dfrac{P - a}{2}$', mis: 'despeje-div', e: 'orden' }, '$\\ell = 2P - a$', '$\\ell = P - 2 - a$'],
          s: { v: 2, tipo: 'concepto', piden: 'La fórmula con $\\ell$ sola a un lado.', metodo: { f: 'despejar-formula', t: 'Primero se quita lo que multiplica a todo el paréntesis; después, lo que suma dentro.' },
            pasos: [
              { t: 'Divide los dos lados para $2$: $\\dfrac{P}{2} = \\ell + a$.', por: ['¿Por qué primero dividir?', 'El $2$ multiplica a todo el paréntesis. Al dividir para $2$ queda el paréntesis solo.'] },
              { t: 'Resta $a$ en los dos lados: $\\ell = \\dfrac{P}{2} - a$.', por: ['¿Por qué se resta $a$?', 'Dentro del paréntesis $a$ está sumando. Se quita restándolo en los dos lados.'] }
            ],
            si: { signo: { t: '$a$ está sumando a $\\ell$: se resta, no se suma.', paso: 2 }, orden: { t: 'Restaste $a$ antes de dividir. Pero el $2$ multiplica también a $a$: $2(\\ell + a) = 2\\ell + 2a$.', paso: 1 } } }, k: 'd3' },
        { q: 'Para pasar de grados Celsius a Fahrenheit se usa $F = \\dfrac{9}{5}C + 32$. ¿Cuál es el despeje correcto de $C$?', ok: '$C = \\dfrac{5(F - 32)}{9}$', wr: [{ t: '$C = \\dfrac{5F}{9} - 32$', mis: 'despeje-div', e: 'orden' }, { t: '$C = \\dfrac{5(F + 32)}{9}$', mis: 'transponer', e: 'signo' }, '$C = \\dfrac{9(F - 32)}{5}$', '$C = \\dfrac{5}{9}F + 32$'],
          s: { v: 2, tipo: 'concepto', piden: 'La fórmula con $C$ sola a un lado.', metodo: { f: 'despejar-formula', t: 'Primero se quita lo que suma; después, lo que multiplica a $C$.' },
            pasos: [
              { t: 'Resta $32$ en los dos lados: $F - 32 = \\dfrac{9}{5}C$.', por: ['¿Por qué se resta primero?', 'El $32$ está sumando aparte. Al quitarlo, la $C$ queda sola con su número delante.'] },
              { t: 'Multiplica los dos lados por $\\dfrac{5}{9}$: $C = \\dfrac{5(F - 32)}{9}$.', por: ['¿Por qué por $\\dfrac{5}{9}$?', 'La $C$ está multiplicada por $\\dfrac{9}{5}$. Su recíproco la deja sola: $\\dfrac{5}{9} \\cdot \\dfrac{9}{5} = 1$.'] }
            ],
            si: { orden: { t: 'Multiplicaste antes de restar el $32$. Al multiplicar por $\\dfrac{5}{9}$ se multiplica todo $F - 32$.', paso: 1 }, signo: { t: 'El $32$ está sumando: se resta en los dos lados.', paso: 1 } } }, k: 'd4' },
        { q: 'En la ecuación de la recta $y = m x + b$, ¿cuál es el despeje correcto de $x$?', ok: '$x = \\dfrac{y - b}{m}$', wr: [{ t: '$x = \\dfrac{y}{m} - b$', mis: 'despeje-div', e: 'orden' }, { t: '$x = \\dfrac{y + b}{m}$', mis: 'transponer', e: 'signo' }, '$x = m(y - b)$', '$x = y - b - m$'],
          s: { v: 2, tipo: 'concepto', piden: 'La fórmula con $x$ sola a un lado.', metodo: { f: 'despejar-formula', t: 'Primero se quita lo que suma; después, lo que multiplica a $x$.' },
            pasos: [
              { t: 'Resta $b$ en los dos lados: $y - b = m\\,x$.', por: ['¿Por qué se resta primero?', 'La $b$ está sumando aparte. Al quitarla, la $x$ queda sola con su $m$ delante.'] },
              { t: 'Divide los dos lados para $m$: $x = \\dfrac{y - b}{m}$.', por: ['¿Y si $m = 0$?', 'No se puede dividir para $0$. Por eso este despeje pide $m \\ne 0$.'] }
            ],
            si: { orden: { t: 'Dividiste solo $y$ para $m$. Al dividir un lado se divide todo: $\\dfrac{y - b}{m}$.', paso: 2 }, signo: { t: 'La $b$ está sumando: se resta en los dos lados.', paso: 1 } } }, k: 'd5' },
        { q: 'En el volumen del cilindro $V = \\pi r^2 h$, ¿cuál es el despeje correcto de $h$?', ok: '$h = \\dfrac{V}{\\pi r^2}$', wr: [{ t: '$h = V - \\pi r^2$', mis: 'despeje-div', e: 'restar' }, { t: '$h = \\dfrac{\\pi r^2}{V}$', e: 'invertida' }, '$h = \\dfrac{V}{\\pi} - r^2$', '$h = V\\pi r^2$'],
          s: { v: 2, tipo: 'concepto', piden: 'La fórmula con $h$ sola a un lado.', metodo: { f: 'despejar-formula', t: 'La $h$ solo está multiplicada. Se deshace dividiendo los dos lados.' },
            pasos: [
              { t: 'La $h$ está multiplicada por $\\pi r^2$.', por: ['¿Qué significa $\\pi r^2 h$?', 'Son tres cosas multiplicadas: $\\pi$, $r^2$ y $h$.'] },
              { t: 'Divide los dos lados para $\\pi r^2$: $h = \\dfrac{V}{\\pi r^2}$.', por: ['¿Por qué dividir?', 'Una multiplicación se deshace dividiendo. Se divide en los dos lados para mantener la igualdad.'] }
            ],
            si: { restar: { t: 'Restaste $\\pi r^2$. Pero $\\pi r^2$ multiplica a $h$: se deshace dividiendo.', paso: 2 }, invertida: { t: 'Dividiste al revés. La $h$ queda con $V$ arriba y $\\pi r^2$ abajo.', paso: 2 } } }, k: 'd6' }
      ]) }
    ]
  };

  // ---------- 3.2 Sistemas de ecuaciones lineales ----------
  // Eliminación en un sistema 2×2 (formato 2): pasos para hallar y, luego x en (1).
  const EL2 = (a1, b1, c1, a2, b2, c2, x0, y0) => {
    const same = a1 === a2, opp = a1 === -a2, m1 = same || opp ? 1 : a2, m2 = same ? 1 : opp ? -1 : a1;
    const Y = b1 * m1 - b2 * m2, C = c1 * m1 - c2 * m2, V = ['x', 'y'], pasos = [];
    if (same) pasos.push({ t: `La $x$ ya lleva el mismo número, $${a1}$, en (1) y en (2).`, por: ['¿Para qué sirve que sea el mismo?', 'Al restar las dos ecuaciones, la $x$ se va. Queda una ecuación con una sola letra, la $y$.'] });
    else if (opp) pasos.push({ t: `La $x$ lleva números opuestos: $${a1}$ en (1) y $${a2}$ en (2).`, por: ['¿Para qué sirven los opuestos?', `Al sumar las dos ecuaciones, la $x$ se va: $${a1} + ${P_(a2)} = 0$. Queda una ecuación con una sola letra, la $y$.`] });
    else {
      const qu = [m1 !== 1 ? `(1) por $${P_(m1)}$` : null, m2 !== 1 ? `(2) por $${P_(m2)}$` : null].filter(Boolean).join(' y ');
      pasos.push({ t: `Multiplica ${qu}. Quedan $${LT([a1 * m1, b1 * m1], V)} = ${c1 * m1}$ y $${LT([a2 * m2, b2 * m2], V)} = ${c2 * m2}$.`, por: ['¿Por qué por esos números?', `Así la $x$ lleva el mismo número, $${a1 * a2}$, en las dos. Multiplicar toda una ecuación por un número la mantiene cierta.`] });
    }
    if (opp) pasos.push({ t: `Suma (1) y (2): la $x$ se va y queda $${tm(Y, 'y')} = ${C}$.`, por: [`¿De dónde salen $${Y}$ y $${C}$?`, `La $y$: $${b1} + ${P_(b2)} = ${Y}$. El lado derecho: $${c1} + ${P_(c2)} = ${C}$.`] });
    else pasos.push({ t: `Resta las ecuaciones${same ? '' : ' nuevas'}: la $x$ se va y queda $${tm(Y, 'y')} = ${C}$.`, por: [`¿De dónde salen $${Y}$ y $${C}$?`, `La $y$: $${b1 * m1} - ${P_(b2 * m2)} = ${Y}$. El lado derecho: $${c1 * m1} - ${P_(c2 * m2)} = ${C}$.${b2 * m2 < 0 || c2 * m2 < 0 ? ' Restar un negativo es sumar.' : ''}`] });
    pasos.push(Y === 1 ? { t: `Ya tienes $y = ${y0}$.`, por: ['¿Por qué ya está?', 'La $y$ quedó sola: ningún número la multiplica.'] }
      : { t: `Divide los dos lados para $${P_(Y)}$: $y = ${C} \\div ${P_(Y)} = ${y0}$.`, por: [`¿Por qué para $${P_(Y)}$?`, `$${tm(Y, 'y')}$ quiere decir $${Y}$ por $y$. Dividir deshace la multiplicación. Se hace en los dos lados para mantener el equilibrio.`] });
    const by = b1 * y0, rx = c1 - by, xs = a1 === 1 ? 'x' : tm(a1);
    pasos.push(by ? { t: `Reemplaza $y = ${y0}$ en (1): $${xs} ${pm(by)} = ${c1}$. ${by > 0 ? 'Resta' : 'Suma'} $${Math.abs(by)}$ en los dos lados: $${xs} = ${rx}$.`, por: [`¿De dónde sale el $${pm(by)}$?`, `Es el número de la $y$ por su valor: $${P_(b1)} \\cdot ${P_(y0)} = ${by}$. Para dejar sola la $x$ se hace lo mismo en los dos lados.`] }
      : { t: `Reemplaza $y = 0$ en (1): queda $${xs} = ${c1}$.`, por: ['¿Por qué desaparece la $y$?', `Porque $${P_(b1)} \\cdot 0 = 0$.`] });
    if (a1 !== 1) pasos.push({ t: `Divide para $${P_(a1)}$: $x = ${rx} \\div ${P_(a1)} = ${x0}$.`, por: [`¿Por qué para $${P_(a1)}$?`, `$${tm(a1)}$ quiere decir $${a1}$ por $x$, y dividir deshace multiplicar.`] });
    return { pasos, iRes: 2, iX: pasos.length };
  };
  const NOMBRA2 = 'Llamamos (1) a la ecuación de arriba y (2) a la de abajo.';
  const ORDEN = (v, w) => ({ t: `Escribe ${w ? 'la terna' : 'el par'} en orden, primero $x$: $${v}$.`, por: ['¿Por qué importa el orden?', `En ${w ? 'una terna ordenada' : 'un par ordenado'} va siempre primero la $x$${w ? ', luego la $y$ y al final la $z$' : ' y después la $y$'}. Si cambias el orden, es otro punto.`] });

  C.mt32 = {
    objetivo: ['Resolver sistemas 2×2 por sustitución, igualación o eliminación', 'Plantear problemas con dos incógnitas', 'Reconocer si un sistema tiene una, ninguna o infinitas soluciones', 'Resolver sistemas 3×3 (EPN)'],
    teoria: BOARD({
      idea: '<p>Un sistema pide los valores que cumplen TODAS las ecuaciones a la vez. En el plano, cada ecuación lineal es una recta y la solución es el punto donde se cortan.</p>',
      regla: 'Eliminación: multiplica las ecuaciones para que una incógnita tenga el mismo coeficiente y resta. Ejemplo: $\\begin{cases} x + y = 7 \\\\ x - y = 1 \\end{cases}$; sumando: $2x = 8$, $x = 4$, $y = 3$. Sustitución: despeja una letra en una ecuación y reemplázala en la otra.',
      si: '<p>Cuando hay dos (o tres) cantidades desconocidas y dos (o tres) relaciones entre ellas: entradas de dos precios, autos y motos, mezclas, monedas.</p>',
      no: '<p>Al restar ecuaciones, resta TODO el segundo miembro: $3y - (-y) = 4y$. Si una ecuación es múltiplo de la otra, no hay un punto único: son la misma recta (infinitas soluciones) o rectas paralelas (ninguna).</p>',
      porque: '<p>Si dos igualdades son ciertas, su suma y su diferencia también lo son. Eliminar una incógnita deja una ecuación de primer grado que ya sabes resolver.</p>'
    }),
    ej: [[0, 2], [2, 4], [4, 3]],
    errores: ['Restar mal las ecuaciones: $3y - (-y) = 2y$ ✗.', 'Dar $(y;\\ x)$ en lugar de $(x;\\ y)$.', 'Creer que todo sistema tiene exactamente una solución.', 'No comprobar en la SEGUNDA ecuación.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Sistema 2×2', micro: 'sist', gen: R => {
        const x0 = R.int(-6, 8), y0 = nz(R, -6, 8), a1 = nz(R, -5, 5), b1 = nz(R, -5, 5), a2 = nz(R, -5, 5), b2 = nz(R, -5, 5);
        const det = a1 * b2 - a2 * b1; if (!det || (Math.abs(a1) === Math.abs(a2) && Math.abs(b1) === Math.abs(b2))) return null;
        const c1 = a1 * x0 + b1 * y0, c2 = a2 * x0 + b2 * y0, E = EL2(a1, b1, c1, a2, b2, c2, x0, y0), pasos = E.pasos.concat([ORDEN(`(${x0};\\ ${y0})`)]);
        return X(NP([x0, y0], [{ v: [y0, x0], mis: 'orden', e: 'orden' }, { v: [x0, -y0], mis: 'sistema-resta', e: 'signoY' }, { v: [-x0, y0], mis: 'signo', e: 'signoX' }], ['x', 'y']), {
          q: `Resuelve el sistema: $$${SYS([[a1, b1, c1], [a2, b2, c2]], ['x', 'y'])}$$`, kind: 'problema',
          sol: {
            v: 2, piden: `El par $(x;\\ y)$ que cumple las dos ecuaciones. ${NOMBRA2}`,
            metodo: { f: 'sistemas-2x2', t: 'Eliminación: haz que la $x$ lleve el mismo número en las dos ecuaciones. Al restarlas, la $x$ se va y queda una ecuación con solo $y$.' },
            pasos,
            comp: `Reemplaza en (2), la ecuación que no usaste para hallar $x$: $${a2} \\cdot ${P_(x0)} + ${P_(b2)} \\cdot ${P_(y0)} = ${c2}$.`,
            si: {
              orden: { t: `Escribiste el par al revés, como $(y;\\ x)$. En un par ordenado va primero la $x$: $(${x0};\\ ${y0})$.`, paso: pasos.length },
              signoY: { t: `Tu $y$ tiene el signo cambiado: es $${y0}$. Revisa los signos al restar las ecuaciones. Reemplazar el par en (2) detecta este error.`, paso: E.iRes },
              signoX: { t: `Tu $x$ tiene el signo cambiado: es $${x0}$. Revisa el despeje: lo que pasa al otro lado cambia de signo, y se divide con el signo del número.`, paso: E.iX }
            }, siSinError: E.iRes
          },
          key: `s1${[a1, b1, a2, b2, x0, y0].join(',')}`, sy: { e: `tuple(linsolve([${a1}*x+(${b1})*y-(${c1}),${a2}*x+(${b2})*y-(${c2})],[x,y]))[0]` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Valor de una expresión con la solución', micro: 'sist', gen: R => {
        const x0 = R.int(-5, 9), y0 = R.int(-5, 9), a1 = R.int(1, 5), b1 = R.int(1, 5), a2 = R.int(1, 5), b2 = -R.int(1, 5), w = R.int(0, 2);
        const det = a1 * b2 - a2 * b1; if (!det) return null;
        const c1 = a1 * x0 + b1 * y0, c2 = a2 * x0 + b2 * y0;
        const ask = [['x + y', x0 + y0], ['x - y', x0 - y0], ['xy', x0 * y0]][w], E = EL2(a1, b1, c1, a2, b2, c2, x0, y0);
        const cuenta = w === 2 ? `${P_(x0)} \\cdot ${P_(y0)}` : `${x0} ${w === 0 ? '+' : '-'} ${P_(y0)}`;
        const pasos = E.pasos.concat([{ t: `Responde lo que piden: $${ask[0]} = ${cuenta} = ${ask[1]}$.`, por: [`¿Por qué no se responde $x$ o $y$?`, `La pregunta pide $${ask[0]}$. Los valores de $x$ e $y$ son solo el camino para calcularlo.`] }]), L = pasos.length;
        return X(NX(ask[1], [{ v: x0, mis: 'lectura', e: 'soloX' }, { v: y0, mis: 'lectura', e: 'soloY' }, { v: w === 0 ? x0 - y0 : x0 + y0, mis: 'calculo', e: 'otraOp' }, { v: -ask[1], mis: 'signo', e: w === 1 ? 'alReves' : null }]), {
          q: `Si $(x;\\ y)$ es la solución de $$${SYS([[a1, b1, c1], [a2, b2, c2]], ['x', 'y'])}$$ ¿cuánto vale $${ask[0]}$?`,
          sol: {
            v: 2, piden: `El valor de $${ask[0]}$, no solo $x$ o $y$. ${NOMBRA2}`,
            metodo: { f: 'sistemas-2x2', t: 'Resuelve el sistema por eliminación: haz que la $x$ lleve el mismo número en las dos ecuaciones y réstalas. Con $x$ e $y$, calcula lo que piden.' },
            pasos,
            comp: `Reemplaza $x = ${x0}$ e $y = ${y0}$ en (2): $${a2} \\cdot ${P_(x0)} + ${P_(b2)} \\cdot ${P_(y0)} = ${c2}$.`,
            si: {
              soloX: { t: `Respondiste solo $x$. La pregunta pide $${ask[0]}$, que da $${ask[1]}$.`, paso: L },
              soloY: { t: `Respondiste solo $y$. La pregunta pide $${ask[0]}$, que da $${ask[1]}$.`, paso: L },
              otraOp: { t: w === 0 ? 'Restaste $x - y$. La pregunta pide la suma, $x + y$.' : w === 1 ? 'Sumaste $x + y$. La pregunta pide la resta, $x - y$.' : 'Sumaste $x + y$. Pero $xy$ quiere decir $x$ por $y$: se multiplica.', paso: L },
              ...(w === 1 ? { alReves: { t: `Calculaste $y - x$. En una resta el orden importa: $x - y = ${x0} - ${P_(y0)} = ${ask[1]}$.`, paso: L } } : {})
            }, siSinError: E.iRes
          },
          key: `s2${[a1, b1, a2, b2, x0, y0, w].join(',')}`, sy: { e: `(lambda s: ${['s[0]+s[1]', 's[0]-s[1]', 's[0]*s[1]'][w]})(tuple(linsolve([${a1}*x+(${b1})*y-(${c1}),${a2}*x+(${b2})*y-(${c2})],[x,y]))[0])` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Problema con dos incógnitas', micro: 'sist', gen: R => {
        const k = R.int(0, 2);
        const met = { f: 'sistemas-2x2', t: 'Usa una letra para cada cantidad que no conoces. Cada dato del enunciado da una ecuación, y el sistema se resuelve reemplazando una letra.' };
        const dos = ['¿Por qué dos letras?', 'Hay dos cantidades que no conoces. Cada una lleva su letra, y el enunciado da dos datos para encontrarlas.'];
        const reemp = ['¿Por qué se reemplaza?', 'Así queda una ecuación con una sola letra, y esa ya sabes resolverla. Este camino se llama sustitución.'];
        if (k === 0) {
          const a = R.int(5, 40), m = R.int(5, 40), V = a + m, W = 4 * a + 2 * m, askA = R.int(0, 1) === 0, ans = askA ? a : m;
          const pasos = [
            { t: `Nombra: $a$ autos y $m$ motos. Hay ${V} vehículos: $a + m = ${V}$.`, por: dos },
            { t: `Cuenta las ruedas: $4a + 2m = ${W}$.`, por: ['¿Por qué $4a$ y $2m$?', 'Cada auto tiene $4$ ruedas y cada moto, $2$. Con $a$ autos hay $4a$ ruedas de autos.'] },
            { t: `De la primera, $m = ${V} - a$. Reemplaza en la segunda: $4a + 2(${V} - a) = ${W}$.`, por: reemp },
            { t: `Quita el paréntesis y junta: $4a + ${2 * V} - 2a = ${W}$, o sea $2a + ${2 * V} = ${W}$.`, por: ['¿De dónde sale $2a$?', `El $2$ multiplica a cada término del paréntesis: $2 \\cdot ${V} = ${2 * V}$. Luego $4a - 2a = 2a$.`] },
            { t: `Resta $${2 * V}$ en los dos lados: $2a = ${W} - ${2 * V} = ${W - 2 * V}$. Divide para $2$: $a = ${a}$.`, por: ['¿Por qué en los dos lados?', 'Una ecuación es como una balanza: si haces lo mismo en los dos lados, sigue en equilibrio. $2a$ es $2$ por $a$; dividir para $2$ lo deshace.'] },
            askA ? { t: `Responde lo que piden: hay $${a}$ autos.`, por: ['¿Por qué se responde $a$?', 'Al principio llamaste $a$ a los autos, que es lo que piden.'] }
              : { t: `Responde lo que piden, las motos: $m = ${V} - ${a} = ${m}$.`, por: ['¿Por qué no se responde $a$?', `$a$ son los autos. La pregunta pide las motos, que son los ${V} vehículos menos los autos.`] }
          ];
          return X(NX(ans, [{ v: askA ? m : a, mis: 'lectura', e: 'otro' }, { v: F(W, 4), mis: 'calculo', e: 'ruedas4' }, { v: F(W - 2 * V, 4), mis: 'calculo', e: askA ? 'dividir4' : null }, { v: F(V, 2), mis: 'calculo', e: 'mitad' }], { pos: true }), {
            q: `En un parqueadero hay ${V} vehículos entre autos y motos, y en total se cuentan ${W} ruedas. ¿${askA ? 'Cuántos autos' : 'Cuántas motos'} hay?`,
            sol: {
              v: 2, piden: `El número de ${askA ? 'autos' : 'motos'}.`, metodo: met, pasos,
              estrategia: { t: 'Si no recuerdas el método, supón que todos son motos.', pasos: [`Con ${V} motos habría $2 \\cdot ${V} = ${2 * V}$ ruedas.`, `Faltan $${W} - ${2 * V} = ${W - 2 * V}$ ruedas. Cada auto pone $2$ ruedas más que una moto.`, `Autos: $${W - 2 * V} \\div 2 = ${a}$. Motos: $${V} - ${a} = ${m}$.`], conecta: 'Es la misma cuenta del paso 5: $2a$ son las ruedas de más que ponen los autos.' },
              comp: `Reemplaza en el enunciado: $${a} + ${m} = ${V}$ vehículos y $4 \\cdot ${a} + 2 \\cdot ${m} = ${W}$ ruedas.`,
              si: {
                otro: { t: askA ? 'Respondiste las motos. La pregunta pide los autos.' : 'Respondiste los autos. La pregunta pide las motos.', paso: 6 },
                ruedas4: { t: 'Dividiste todas las ruedas para $4$, como si todos fueran autos. Pero las motos tienen $2$ ruedas: hay que contar los dos tipos.', paso: 2 },
                dividir4: { t: `Dividiste $${W - 2 * V}$ para $4$. Pero $${W - 2 * V}$ es $2a$: se divide para $2$.`, paso: 5 },
                mitad: { t: `Partiste los ${V} vehículos por la mitad. Eso solo pasa si hay tantos autos como motos, y las ruedas dicen que no.`, paso: 2 }
              }, siSinError: 4
            },
            key: `s3a${a},${m},${askA}`, sy: { e: `(lambda s: s[${askA ? 0 : 1}])(tuple(linsolve([x+y-${V},4*x+2*y-${W}],[x,y]))[0])` }
          });
        }
        if (k === 1) {
          const p = R.int(4, 30), d = R.int(4, 30), N = p + d, T_ = 25 * p + 10 * d;
          const pasos = [
            { t: `Nombra: $p$ monedas de 25 centavos y $d$ de 10. Hay ${N} monedas: $p + d = ${N}$.`, por: dos },
            { t: `Cuenta el dinero en centavos: $25p + 10d = ${T_}$.`, por: ['¿Por qué $25p$?', 'Cada moneda de 25 centavos vale $25$. Con $p$ monedas son $25p$ centavos. En centavos no hay decimales.'] },
            { t: `De la primera, $d = ${N} - p$. Reemplaza en la segunda: $25p + 10(${N} - p) = ${T_}$.`, por: reemp },
            { t: `Quita el paréntesis y junta: $25p + ${10 * N} - 10p = ${T_}$, o sea $15p + ${10 * N} = ${T_}$.`, por: ['¿De dónde sale $15p$?', `El $10$ multiplica a cada término del paréntesis: $10 \\cdot ${N} = ${10 * N}$. Luego $25p - 10p = 15p$.`] },
            { t: `Resta $${10 * N}$ en los dos lados: $15p = ${T_} - ${10 * N} = ${T_ - 10 * N}$. Divide para $15$: $p = ${T_ - 10 * N} \\div 15 = ${p}$.`, por: ['¿Por qué en los dos lados?', 'Una ecuación es como una balanza: si haces lo mismo en los dos lados, sigue en equilibrio. $15p$ es $15$ por $p$; dividir para $15$ lo deshace.'] },
            { t: `Responde lo que piden: hay $${p}$ monedas de 25 centavos.`, por: ['¿Por qué se responde $p$?', 'Al principio llamaste $p$ a las monedas de 25 centavos, que es lo que piden.'] }
          ];
          return X(NX(p, [{ v: d, mis: 'lectura', e: 'otro' }, { v: F(T_, 35), mis: 'calculo', e: 'parejas' }, { v: F(T_ - 10 * N, 25), mis: 'calculo', e: 'dividir25' }, { v: F(N, 2), mis: 'calculo', e: 'mitad' }], { pos: true }), {
            q: `En una alcancía hay ${N} monedas, unas de 25 centavos y otras de 10 centavos. En total hay ${T_} centavos. ¿Cuántas monedas de 25 centavos hay?`,
            sol: {
              v: 2, piden: 'Cuántas monedas de 25 centavos hay.', metodo: met, pasos,
              estrategia: { t: 'Si no recuerdas el método, supón que todas son de 10 centavos.', pasos: [`Con ${N} monedas de 10 habría $10 \\cdot ${N} = ${10 * N}$ centavos.`, `Faltan $${T_} - ${10 * N} = ${T_ - 10 * N}$ centavos. Cada moneda de 25 vale $15$ más que una de 10.`, `Monedas de 25: $${T_ - 10 * N} \\div 15 = ${p}$.`], conecta: 'Es la misma cuenta del paso 5: $15p$ son los centavos de más que ponen las monedas de 25.' },
              comp: `Reemplaza en el enunciado: $${p} + ${d} = ${N}$ monedas y $25 \\cdot ${p} + 10 \\cdot ${d} = ${T_}$ centavos.`,
              si: {
                otro: { t: 'Respondiste las monedas de 10 centavos. La pregunta pide las de 25.', paso: 6 },
                parejas: { t: 'Dividiste el total para $25 + 10 = 35$, como si hubiera igual número de cada moneda. El enunciado no dice eso.', paso: 2 },
                dividir25: { t: `Dividiste $${T_ - 10 * N}$ para $25$. Pero al juntar queda $25p - 10p = 15p$: se divide para $15$.`, paso: 4 },
                mitad: { t: `Partiste las ${N} monedas por la mitad. Eso solo pasa si hay tantas de cada tipo, y el dinero dice que no.`, paso: 2 }
              }, siSinError: 4
            },
            key: `s3b${p},${d}`, sy: { e: `solve(Eq(25*x+10*(${N}-x),${T_}),x)[0]` }
          });
        }
        const big = R.int(10, 90), sm = R.int(2, big - 1), S_ = big + sm, D_ = big - sm, askBig = R.int(0, 1) === 0, ans = askBig ? big : sm;
        const pasos = [
          { t: `Nombra: $M$ el mayor y $m$ el menor. Plantea: $M + m = ${S_}$ y $M - m = ${D_}$.`, por: ['¿Por qué $M - m$ y no $m - M$?', 'La diferencia de dos números es el mayor menos el menor, para que dé positiva.'] },
          { t: `Suma las dos ecuaciones: $2M = ${S_} + ${D_} = ${S_ + D_}$.`, por: ['¿Por qué sumar?', 'En una hay $+m$ y en la otra $-m$: al sumar se cancelan. Si dos igualdades son ciertas, su suma también lo es.'] },
          { t: `Divide para $2$: $M = ${S_ + D_} \\div 2 = ${big}$.`, por: ['¿Por qué para $2$?', '$2M$ quiere decir $2$ por $M$, y dividir deshace multiplicar.'] },
          askBig ? { t: `Responde lo que piden: el mayor es $${big}$.`, por: ['¿Por qué se responde $M$?', 'Al principio llamaste $M$ al mayor, que es lo que piden.'] }
            : { t: `Responde lo que piden, el menor: $m = ${S_} - ${big} = ${sm}$.`, por: ['¿Por qué no se responde $M$?', `$M$ es el mayor. El menor es lo que le falta a $${big}$ para llegar a la suma, $${S_}$.`] }
        ];
        return X(NX(ans, [{ v: askBig ? sm : big, mis: 'lectura', e: 'otro' }, { v: F(S_, 2), mis: 'calculo', e: 'mitad' }, { v: S_ - D_, mis: 'calculo', e: askBig ? null : 'sinDividir' }, { v: D_, mis: 'lectura', e: 'diferencia' }], { pos: true }), {
          q: `Dos números suman ${S_} y su diferencia es ${D_}. ¿Cuál es el ${askBig ? 'mayor' : 'menor'}?`,
          sol: {
            v: 2, piden: `El número ${askBig ? 'mayor' : 'menor'}.`, metodo: { f: 'sistemas-2x2', t: 'Usa una letra para cada número. La suma y la diferencia dan dos ecuaciones; al sumarlas, el menor se cancela.' }, pasos,
            comp: `Reemplaza en el enunciado: $${big} + ${sm} = ${S_}$ y $${big} - ${sm} = ${D_}$.`,
            si: {
              otro: { t: askBig ? 'Respondiste el menor. La pregunta pide el mayor.' : 'Respondiste el mayor. La pregunta pide el menor.', paso: 4 },
              mitad: { t: `Partiste la suma por la mitad. Eso daría dos números iguales, y su diferencia sería $0$, no $${D_}$.`, paso: 2 },
              sinDividir: { t: `Restaste las ecuaciones: $2m = ${S_} - ${D_} = ${S_ - D_}$. Faltó dividir para $2$: $m = ${sm}$.`, paso: 3 },
              diferencia: { t: `Respondiste la diferencia, $${D_}$. La diferencia dice cuánto se separan los dos números; no es ninguno de ellos.`, paso: 1 }
            }, siSinError: 2
          },
          key: `s3c${big},${sm},${askBig}`, sy: { e: `(lambda s: s[${askBig ? 0 : 1}])(tuple(linsolve([x+y-${S_},x-y-${D_}],[x,y]))[0])` }
        });
      } },
      { d: 2, kind: 'concepto', tipo: '¿Cuántas soluciones tiene el sistema?', gen: R => {
        const a = nz(R, -5, 5), b = nz(R, -5, 5), c = R.int(-9, 9), m = R.pick([2, 3, -2, -1]), w = R.int(0, 2);
        let a2 = a * m, b2 = b * m, c2 = c * m;
        if (w === 0) c2 = c * m + R.pick([1, 2, 3, -1, -2]);
        if (w === 2) { b2 = b * m + R.pick([1, -1, 2]); if (!b2 || a * b2 - a2 * b === 0) return null; }
        const opts = ['Ninguna: las rectas son paralelas', 'Infinitas: es la misma recta', 'Exactamente una'], eid = [w === 2 ? 'soloX' : 'paralelas', w === 2 ? 'soloX' : 'soloXY', 'una'];
        const wr = opts.map((t, i) => ({ t, i })).filter(z => z.i !== w).map(z => ({ t: z.t, mis: w < 2 && z.t !== opts[2] ? 'sistema-tipo' : null, e: eid[z.i] })).concat([{ t: 'Exactamente dos', e: 'dos' }, { t: 'No se puede saber sin graficar', e: 'graficar' }]);
        const pasos = [{ t: `Compara los números de la $x$: $${a} \\cdot ${P_(m)} = ${a2}$. En la segunda ecuación, la $x$ va multiplicada por $${m}$.`, por: ['¿Qué se busca al comparar?', 'Si la segunda ecuación es la primera multiplicada por un número, todos sus números salen multiplicados por ese mismo número.'] }];
        if (w === 2) pasos.push(
          { t: `Compara los de la $y$: $${b} \\cdot ${P_(m)} = ${b * m}$, pero la segunda tiene $${b2}$.`, por: ['¿Qué quiere decir que no coincida?', `La $y$ no va multiplicada por $${m}$ como la $x$. Las dos rectas tienen distinta inclinación.`] },
          { t: 'Dos rectas con distinta inclinación se cortan en un solo punto: hay exactamente una solución.', por: ['¿Por qué no hace falta mirar el lado derecho?', 'Rectas con distinta inclinación siempre se cruzan, y solo una vez. El lado derecho solo mueve la recta de lugar.'] });
        else pasos.push(
          { t: `Compara los de la $y$: $${b} \\cdot ${P_(m)} = ${b2}$. También van multiplicados por $${m}$.`, por: ['¿Qué quiere decir que coincida?', 'La $x$ y la $y$ van multiplicadas por el mismo número. Las dos rectas tienen la misma inclinación.'] },
          w === 1 ? { t: `Compara los lados derechos: $${c} \\cdot ${P_(m)} = ${c2}$. Es la misma ecuación multiplicada por $${m}$: es la misma recta, con infinitas soluciones.`, por: ['¿Por qué infinitas?', 'Las dos ecuaciones dibujan la misma recta. Cada punto de esa recta cumple las dos, y una recta tiene infinitos puntos.'] }
            : { t: `Compara los lados derechos: $${c} \\cdot ${P_(m)} = ${c * m}$, pero la segunda tiene $${c2}$. Son rectas paralelas: no hay solución.`, por: ['¿Por qué ninguna?', 'Misma inclinación pero distinto lugar: las rectas son paralelas y nunca se cortan. Ningún punto cumple las dos ecuaciones.'] });
        return X(CON(R, opts[w], wr, true), {
          q: `¿Cuántas soluciones tiene el sistema $$${SYS([[a, b, c], [a2, b2, c2]], ['x', 'y'])}$$`,
          sol: {
            v: 2, tipo: 'concepto', piden: 'Saber si las dos rectas se cortan en un punto, son paralelas o son la misma.',
            metodo: { f: 'tipos-de-sistema', t: 'Compara los números de las dos ecuaciones. Si la segunda es la primera multiplicada por un número, son la misma recta. Si eso pasa con la $x$ y la $y$ pero no con el lado derecho, son paralelas.' },
            pasos,
            si: {
              paralelas: { t: `Viste que la $x$ y la $y$ van multiplicadas por $${m}$, y pensaste en paralelas. Pero el lado derecho también: es la misma recta.`, paso: 3 },
              soloXY: { t: `Viste que la $x$ y la $y$ van multiplicadas por $${m}$, pero no revisaste el lado derecho. Ese no se multiplicó igual: son paralelas.`, paso: 3 },
              soloX: { t: `Miraste solo la $x$. La $y$ no va multiplicada por el mismo número: las rectas se cortan.`, paso: 2 },
              una: { t: 'No todo sistema tiene exactamente una solución. Si la $x$ y la $y$ van multiplicadas por el mismo número, las rectas son paralelas o la misma.', paso: 2 },
              dos: { t: 'Dos rectas distintas se cortan una vez o ninguna. Nunca se cortan en exactamente dos puntos.', paso: pasos.length },
              graficar: { t: 'Comparar los números de las ecuaciones dice cuántas soluciones hay, sin graficar.', paso: 1 }
            }, siSinError: 1
          },
          key: `s4${[a, b, c, a2, b2, c2].join(',')}`
        });
      } },
      { d: 3, kind: 'pasos', tipo: 'Sistema 3×3', tag: 'EPN', micro: 'sist', gen: R => {
        const x0 = R.int(-4, 5), y0 = R.int(-4, 5), z0 = R.int(-4, 5);
        const a1 = nz(R, -3, 3), b1 = nz(R, -3, 3), a2 = R.int(-3, 3), b2 = R.int(-3, 3), a3 = R.int(-3, 3), b3 = R.int(-3, 3), c3 = R.pick([2, 3, -2, -1]);
        const A1 = a1 + a2, B1 = b1 + b2, A2 = a3 - c3 * a1, B2 = b3 - c3 * b1;
        if (!(A1 * B2 - A2 * B1) || (!a2 && !b2) || (!a3 && !b3)) return null;
        const d1 = a1 * x0 + b1 * y0 + z0, d2 = a2 * x0 + b2 * y0 - z0, d3 = a3 * x0 + b3 * y0 + c3 * z0, V = ['x', 'y', 'z'], XY = ['x', 'y'];
        const op3 = c3 === -1 ? '(3) más (1)' : c3 < 0 ? `(3) más ${-c3} veces (1)` : `(3) menos ${c3} veces (1)`;
        const E1 = d1 + d2, E2 = d3 - c3 * d1;
        // Eliminar x entre (4) y (5)
        let how, K, KC;
        if (!A1) { how = '(4) ya no tiene $x$'; K = B1; KC = E1; }
        else if (!A2) { how = '(5) ya no tiene $x$'; K = B2; KC = E2; }
        else if (A1 === A2) { how = 'Resta (4) menos (5): la $x$ se va'; K = B1 - B2; KC = E1 - E2; }
        else if (A1 === -A2) { how = 'Suma (4) y (5): la $x$ se va'; K = B1 + B2; KC = E1 + E2; }
        else { how = `Multiplica (4) por $${P_(A2)}$ y (5) por $${P_(A1)}$, y resta: la $x$ se va`; K = B1 * A2 - B2 * A1; KC = E1 * A2 - E2 * A1; }
        const yTxt = K === 1 ? `$y = ${y0}$` : `$${tm(K, 'y')} = ${KC}$, así $y = ${KC} \\div ${P_(K)} = ${y0}$`;
        const [XA, XB, XE, xn] = A1 ? [A1, B1, E1, '(4)'] : [A2, B2, E2, '(5)'], rx = XE - XB * y0;
        const pasos = [
          { t: `Suma (1) y (2): la $z$ se va. Queda (4): $${LT([A1, B1], XY)} = ${E1}$.`, por: ['¿Por qué se va la $z$?', 'En (1) hay $+z$ y en (2) hay $-z$: al sumar se cancelan. Si dos igualdades son ciertas, su suma también lo es.'] },
          { t: `Haz ${op3}: la $z$ se va otra vez. Queda (5): $${LT([A2, B2], XY)} = ${E2}$.`, por: [`¿Por qué ${op3}?`, `En (3) la $z$ lleva $${c3}$ y en (1) lleva $1$. Con ${op3}, las $z$ se cancelan. Lado derecho: $${d3} - ${P_(c3)} \\cdot ${P_(d1)} = ${E2}$.`] },
          { t: `${how}. Queda ${yTxt}.`, por: !A1 || !A2 ? ['¿Por qué ya sale la $y$?', `${!A1 ? '(4)' : '(5)'} no tiene $x$: es una ecuación con solo $y$.`] : ['¿Qué se hace con (4) y (5)?', 'Son dos ecuaciones con $x$ e $y$: un sistema 2×2. Se busca que la $x$ lleve el mismo número en las dos, y se cancela.'] },
          { t: `Reemplaza $y = ${y0}$ en ${xn}: $${tm(XA)} = ${XE} - ${P_(XB)} \\cdot ${P_(y0)} = ${rx}$${XA === 1 ? '' : `, y $x = ${rx} \\div ${P_(XA)} = ${x0}$`}.`, por: [`¿Por qué en ${xn}?`, `${xn} solo tiene $x$ e $y$. Con $y$ conocida, queda una ecuación con solo $x$.`] },
          { t: `Despeja $z$ en (1): $z = ${d1} - ${P_(a1)} \\cdot ${P_(x0)} - ${P_(b1)} \\cdot ${P_(y0)} = ${z0}$.`, por: ['¿Por qué en (1)?', 'En (1) la $z$ no lleva número delante. Se pasa lo demás al otro lado, y lo que pasa cambia de signo.'] },
          ORDEN(`(${x0};\\ ${y0};\\ ${z0})`, true)
        ];
        return X(NP([x0, y0, z0], [{ v: [y0, x0, z0], mis: 'orden', e: 'orden' }, { v: [x0, y0, -z0], mis: 'sistema-resta', e: 'signoZ' }, { v: [-x0, y0, z0], mis: 'signo', e: 'signoX' }], V), {
          q: `Resuelve el sistema: $$${SYS([[a1, b1, 1, d1], [a2, b2, -1, d2], [a3, b3, c3, d3]], V)}$$`, kind: 'pasos',
          sol: {
            v: 2, piden: 'La terna $(x;\\ y;\\ z)$ que cumple las tres ecuaciones. Llamamos (1), (2) y (3) a las ecuaciones, de arriba abajo.',
            metodo: { f: 'sistemas-3x3', t: 'Elimina la misma letra, la $z$, en dos pares de ecuaciones. Quedan dos ecuaciones con $x$ e $y$: un sistema 2×2.' },
            pasos,
            comp: `Reemplaza en (2): $${a2} \\cdot ${P_(x0)} + ${P_(b2)} \\cdot ${P_(y0)} - ${P_(z0)} = ${d2}$. Y en (3): $${a3} \\cdot ${P_(x0)} + ${P_(b3)} \\cdot ${P_(y0)} + ${P_(c3)} \\cdot ${P_(z0)} = ${d3}$.`,
            si: {
              orden: { t: `Escribiste $x$ e $y$ en el orden contrario. En la terna va primero la $x$: $(${x0};\\ ${y0};\\ ${z0})$.`, paso: 6 },
              signoZ: { t: `Tu $z$ tiene el signo cambiado: es $${z0}$. Revisa los signos al despejar $z$. Reemplazar la terna en (2) detecta este error.`, paso: 5 },
              signoX: { t: `Tu $x$ tiene el signo cambiado: es $${x0}$. Revisa el despeje de $x$: se divide con el signo del número.`, paso: 4 }
            }, siSinError: 2
          },
          key: `s5${[a1, b1, a2, b2, a3, b3, c3, x0, y0, z0].join(',')}`, sy: { e: `tuple(linsolve([${a1}*x+(${b1})*y+z-(${d1}),${a2}*x+(${b2})*y-z-(${d2}),${a3}*x+(${b3})*y+(${c3})*z-(${d3})],[x,y,z]))[0]` }
        });
      } },
      { d: 2, kind: 'concepto', tipo: '¿En qué paso está el error?', gen: R => {
        const a = R.int(1, 5), b = R.int(1, 6), e = R.int(1, 6), x0 = R.int(-4, 6), y0 = nz(R, -5, 5), v = R.pick([1, null]);
        if (b === e) return null;
        const c1 = a * x0 + b * y0, c2 = a * x0 - e * y0, yy = v === 1 ? F(c1 - c2, b - e) : F(y0);
        const st = [tx`(${LT([a, b], ['x', 'y'])}) - (${LT([a, -e], ['x', 'y'])}) = ${c1} - ${P_(c2)}`, v === 1 ? tx`${tm(b - e, 'y')} = ${c1 - c2}` : tx`${tm(b + e, 'y')} = ${c1 - c2}`, tx`y = ${fr(yy)}`];
        const ax = tm(a), comp = `Reemplaza $y = ${y0}$ y despeja $${ax}$ en las dos ecuaciones: $${c1} - ${b} \\cdot ${P_(y0)} = ${a * x0}$ y $${c2} + ${e} \\cdot ${P_(y0)} = ${a * x0}$. Coinciden.`;
        const p1 = { t: `El paso 1 está bien: las dos ecuaciones tienen $${ax}$, y al restarlas la $x$ se va.`, por: ['¿Se puede restar dos ecuaciones?', 'Sí. Si dos igualdades son ciertas, su diferencia también lo es.'] };
        const negS = ['¿Por qué se suman?', `Restar un negativo es sumar: $-(-${tm(e, 'y')}) = +${tm(e, 'y')}$. Quitar una deuda te deja con más.`];
        return X(STEPERR(R, { intro: `Para resolver $$${SYS([[a, b, c1], [a, -e, c2]], ['x', 'y'])}$$ un estudiante restó las ecuaciones.`, steps: st, bad: v, mis: 'sistema-resta', why: v === 1 ? `$${tm(b, 'y')} - (-${tm(e, 'y')}) = ${tm(b + e, 'y')}$: restar un negativo es sumar. Lo correcto es $${tm(b + e, 'y')} = ${c1 - c2}$ y $y = ${y0}$.` : `Todo es correcto: $y = ${y0}$.` }), { key: `se32${a},${b},${e},${x0},${y0},${v}`,
          sol: { v: 2, tipo: 'concepto', piden: 'El primer paso del estudiante que no es válido, si hay alguno.', metodo: { f: 'sistemas-2x2', t: 'Revisa cada paso con su regla. Al restar ecuaciones, se resta todo el segundo paréntesis, con sus signos.' },
            pasos: v === 1 ? [
              p1,
              { t: `En el paso 2, la $y$ quedó con $${b} - ${e}$. Lo correcto es $${tm(b, 'y')} - (-${tm(e, 'y')}) = ${tm(b + e, 'y')}$.`, por: negS },
              { t: `Lo correcto: $${tm(b + e, 'y')} = ${c1 - c2}$ y $y = ${c1 - c2} \\div ${b + e} = ${y0}$.`, por: ['¿Cómo se comprueba?', comp] }
            ] : [
              p1,
              { t: `El paso 2 también: $${tm(b, 'y')} - (-${tm(e, 'y')}) = ${tm(b + e, 'y')}$ y $${c1} - ${P_(c2)} = ${c1 - c2}$.`, por: negS },
              { t: `El paso 3 divide bien: $y = ${c1 - c2} \\div ${b + e} = ${y0}$. No hay error.`, por: ['¿Cómo se comprueba?', comp] }
            ], siSinError: v === 1 ? 2 : 1 } });
      } },
      { d: 3, kind: 'problema', tipo: 'Valor de k para que no haya solución', gen: R => {
        const b = R.pick([1, 2, 3, 4, -2, -3]), d = R.pick([2, 4, 6, -2, 3, -4]), a = R.int(1, 6), c = R.int(-8, 9), e = R.int(-8, 9);
        const kk = F(a * d, b); if (!isInt(kk) || c * d === e * b) return null;
        const r = F(d, b), rs = fr(r), ce = F(c * d, b);
        return X(NX(kk, [{ v: F(b * d, a), mis: 'orden', e: 'cruzado' }, { v: neg(kk), mis: 'signo', e: b < 0 || d < 0 ? 'signo' : null }, { v: a * d, mis: 'calculo', e: 'sinDividir' }, { v: F(a * b, d), mis: 'orden', e: 'invertida' }], { lhs: 'k' }), {
          q: `¿Para qué valor de $k$ el sistema $$\\begin{cases} ${LT([a, b], ['x', 'y'])} = ${c} \\\\ kx ${d < 0 ? '- ' + tm(-d, 'y') : '+ ' + tm(d, 'y')} = ${e} \\end{cases}$$ no tiene solución?`,
          sol: {
            v: 2, piden: 'El valor de $k$ que hace paralelas a las dos rectas.',
            metodo: { f: 'tipos-de-sistema', t: 'Un sistema no tiene solución cuando sus rectas son paralelas y distintas. Eso pasa si la $x$ y la $y$ de la segunda son las de la primera por un mismo número. El lado derecho no.' },
            pasos: [
              { t: 'Sin solución quiere decir rectas paralelas: la $x$ y la $y$ van multiplicadas por el mismo número.', por: ['¿Por qué paralelas?', 'Cada ecuación es una recta, y una solución es un punto común. Dos rectas paralelas y distintas no tienen ningún punto común.'] },
              { t: `Mira la $y$: pasa de $${b}$ a $${d}$. Se multiplicó por $${d} \\div ${P_(b)} = ${rs}$.`, por: [`¿Por qué $${d} \\div ${P_(b)}$ y no al revés?`, `Se busca el número que convierte $${b}$ en $${d}$. Ese número es $${d} \\div ${P_(b)}$.`] },
              { t: `La $x$ también va multiplicada por $${rs}$: $k = ${a} \\cdot ${M.par(rs)} = ${fr(kk)}$.`, por: ['¿Por qué la $x$ por el mismo número?', 'Si la $x$ y la $y$ van multiplicadas por lo mismo, las rectas tienen la misma inclinación: son paralelas.'] }
            ],
            comp: `Revisa el lado derecho: $${c} \\cdot ${M.par(rs)} = ${fr(ce)}$, y la segunda ecuación tiene $${e}$. No coinciden, así que las rectas son paralelas y distintas.`,
            si: {
              cruzado: { t: `Mezclaste los números: multiplicaste los de la $y$, $${b} \\cdot ${P_(d)}$, y dividiste para el de la $x$. Compara cada letra con la misma letra.`, paso: 2 },
              signo: { t: `Tu $k$ tiene el signo cambiado. Revisa el signo al dividir: $${d} \\div ${P_(b)} = ${rs}$.`, paso: 2 },
              sinDividir: { t: `Multiplicaste $${a} \\cdot ${P_(d)}$ y no dividiste para $${b}$. La $y$ se multiplicó por $${d} \\div ${P_(b)}$, no por $${d}$.`, paso: 2 },
              invertida: { t: `Tomaste la $y$ al revés: $${b} \\div ${P_(d)}$ en lugar de $${d} \\div ${P_(b)}$. Se divide lo de la segunda ecuación para lo de la primera.`, paso: 2 }
            }, siSinError: 2
          },
          key: `s7${[a, b, c, d, e].join(',')}`, sy: { e: `solve(Eq(${a}*(${d})-(${b})*x,0),x)[0]` }
        });
      } }
    ]
  };

  // ---------- 3.3 Ecuaciones de segundo grado ----------
  C.mt33 = {
    objetivo: ['Resolver ecuaciones de segundo grado por factorización y con la fórmula general', 'Usar el discriminante para saber cuántas soluciones hay', 'Usar la suma y el producto de las raíces', 'Plantear problemas que llevan a una cuadrática'],
    teoria: BOARD({
      idea: '<p>Una ecuación de segundo grado tiene la forma $ax^2 + bx + c = 0$ y puede tener dos, una o ninguna solución real. La herramienta clave: si un producto vale 0, alguno de los factores vale 0.</p>',
      regla: 'Factorizando: $x^2 - 5x + 6 = 0 \\Rightarrow (x - 2)(x - 3) = 0 \\Rightarrow x = 2$ o $x = 3$. Fórmula general: $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$. Discriminante $\\Delta = b^2 - 4ac$: $\\Delta > 0$ dos soluciones, $\\Delta = 0$ una (doble), $\\Delta < 0$ ninguna real. Además $x_1 + x_2 = -\\dfrac{b}{a}$ y $x_1 x_2 = \\dfrac{c}{a}$.',
      si: '<p>Áreas de rectángulos, números consecutivos, alturas de objetos lanzados, y siempre que aparece $x^2$ después de plantear.</p>',
      no: '<p>No dividas para $x$: pierdes la solución $x = 0$. En $x^2 = 9$ no olvides $x = -3$. La regla del producto cero solo vale si el otro lado es 0: $(x - 1)(x - 2) = 6$ NO da $x - 1 = 6$.</p>',
      porque: '<p>Si $p \\cdot q = 0$, entonces $p = 0$ o $q = 0$ (no hay dos números distintos de 0 cuyo producto sea 0). La fórmula general sale de completar el cuadrado en $ax^2 + bx + c = 0$.</p>'
    }),
    ej: [[0, 2], [2, 5], [5, 3]],
    errores: ['Dividir para $x$ y perder $x = 0$.', 'Olvidar la solución negativa de $x^2 = k$.', 'En la fórmula general, dividir para $2a$ solo la raíz.', 'Usar la regla del producto cero cuando el otro lado no es 0.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Resolver factorizando', micro: 'cuad', gen: R => {
        const r1 = nz(R, -9, 9), r2 = nz(R, -9, 9); if (r1 === r2) return null;
        const b = -(r1 + r2), c = r1 * r2, lo = Math.min(r1, r2), hi = Math.max(r1, r2);
        const ch = r => `${-r > 0 ? 'Resta' : 'Suma'} $${Math.abs(r)}$ en los dos lados: $x = ${r}$`;
        const pv = r => `$${P_(r)}^{2} + ${P_(b)} \\cdot ${P_(r)} + ${P_(c)} = 0$`;
        return X(NS([F(r1), F(r2)], [{ v: [F(-r1), F(-r2)], mis: 'signo', e: 'signo' }, { v: [F(r1)], mis: 'una-raiz', e: 'unaRaiz' }, { v: [F(r1 + r2), F(r1 * r2)], mis: 'calculo' }], { missMis: 'una-raiz' }), {
          q: `Resuelve: $${poly([1, b, c])} = 0$.`, kind: 'problema',
          sol: {
            v: 2, piden: 'Todas las soluciones de la ecuación.',
            metodo: { f: 'producto-cero', t: 'Escribe el lado izquierdo como una multiplicación ([[factorizar-trinomio|factoriza]]). Si un producto vale $0$, uno de sus factores vale $0$.' },
            pasos: [
              { t: `Busca dos números que multiplicados den $${c}$ y sumados den $${b}$: son $${-r1}$ y $${-r2}$.`, por: ['¿Por qué esos dos números?', `Porque $(x + p)(x + q) = x^2 + (p + q)x + pq$. Aquí: $${P_(-r1)} \\cdot ${P_(-r2)} = ${c}$ y $${-r1} + ${P_(-r2)} = ${b}$.`] },
              { t: `Factoriza: $(${lf(1, -r1)})(${lf(1, -r2)}) = 0$.`, por: ['¿De dónde sale cada paréntesis?', `Cada número va junto a una $x$: $x ${pm(-r1)}$ y $x ${pm(-r2)}$.`] },
              { t: `Iguala cada factor a $0$: $${lf(1, -r1)} = 0$ o $${lf(1, -r2)} = 0$.`, por: ['¿Por qué cada factor a $0$?', 'Si un producto vale $0$, alguno de los factores vale $0$. Dos números distintos de $0$ nunca dan $0$ al multiplicarse.'] },
              { t: `${ch(r1)}. ${ch(r2)}. Responde: $S = \\{${lo};\\ ${hi}\\}$.`, por: ['¿Por qué cambia el signo?', 'Para dejar sola la $x$ se hace lo contrario en los dos lados. Por eso el número aparece con el signo cambiado.'] }
            ],
            comp: `Reemplaza en la ecuación de partida. Con $x = ${r1}$: ${pv(r1)}. Con $x = ${r2}$: ${pv(r2)}.`,
            si: {
              signo: { t: `Cambiaste los signos de las soluciones. De $${lf(1, -r1)} = 0$ sale $x = ${r1}$: el número cambia de signo al pasar al otro lado.`, paso: 4 },
              unaRaiz: { t: `Te quedaste con una sola solución. Cualquiera de los dos factores puede valer $0$, así que hay dos: $${lo}$ y $${hi}$.`, paso: 3 }
            }, siSinError: 1
          },
          key: `q1${lo},${hi}`, sy: { e: `FiniteSet(*solve(${PYp([1, b, c])},x))` }
        });
      } },
      { d: 1, kind: 'problema', tipo: 'Ecuaciones incompletas', micro: 'cuad', gen: R => {
        if (R.int(0, 1) === 0) {
          const a = R.int(1, 6), b = nz(R, -24, 24), r = F(b, a);
          if (r.d > 4) return null;
          const A = a === 1 ? '' : a, S = tx`S = ${SET(sortV([F(0), r]))}`;
          return X(NS([F(0), r], [{ v: [r], mis: 'divide-x', e: 'divideX' }, { v: [F(0), neg(r)], mis: 'signo', e: 'signo' }, { v: [F(0), F(b)], mis: 'despeje-div', e: a === 1 ? null : 'sinDividir' }], { missMis: 'divide-x' }), {
            q: `Resuelve: $${A}x^2 = ${tm(b)}$.`, kind: 'problema',
            sol: {
              v: 2, piden: 'Todas las soluciones de la ecuación.',
              metodo: { f: 'cuadratica-incompleta', t: 'No dividas para $x$. Pasa todo a un lado, saca $x$ como [[factor-comun|factor común]] y usa la [[producto-cero|regla del producto cero]].' },
              pasos: [
                { t: `Pasa todo a un lado: $${A}x^2 ${b < 0 ? '+ ' + tm(-b) : '- ' + tm(b)} = 0$.`, por: ['¿Por qué no se divide para $x$?', 'La $x$ podría valer $0$, y no se puede dividir para $0$. Si divides, pierdes la solución $x = 0$.'] },
                { t: `Saca $x$ como factor común: $x(${lf(a, -b)}) = 0$.`, por: ['¿De dónde sale el paréntesis?', 'Los dos términos tienen una $x$. Al sacarla, cada término queda con una $x$ menos.'] },
                { t: `Iguala cada factor a $0$: $x = 0$ o $${lf(a, -b)} = 0$.`, por: ['¿Por qué cada factor a $0$?', 'Si un producto vale $0$, alguno de los factores vale $0$.'] },
                a === 1 ? { t: `Despeja en el segundo: $x = ${b}$.`, por: ['¿Por qué cambia el signo?', `${b > 0 ? 'Suma' : 'Resta'} $${Math.abs(b)}$ en los dos lados para dejar sola la $x$.`] }
                  : { t: `Despeja en el segundo: $${tm(a)} = ${b}$, así $x = ${b} \\div ${a} = ${fr(r)}$.`, por: [`¿Por qué se divide para $${a}$?`, `$${tm(a)}$ quiere decir $${a}$ por $x$, y dividir deshace multiplicar.`] },
                { t: `Responde con las dos soluciones: $${S}$.`, por: ['¿Por qué también el $0$?', `Con $x = 0$, los dos lados valen $0$. Es una solución tan válida como $${fr(r)}$.`] }
              ],
              comp: `Reemplaza $x = ${fr(r)}$ en la ecuación de partida: $${a} \\cdot \\left(${fr(r)}\\right)^{2} = ${fr(mul(a, mul(r, r)))}$ y $${P_(b)} \\cdot ${M.par(fr(r))} = ${fr(mul(b, r))}$. Dan lo mismo.`,
              si: {
                divideX: { t: 'Dividiste para $x$ y perdiste la solución $x = 0$. Pasa todo a un lado y saca factor común: así no se pierde ninguna.', paso: 1 },
                signo: { t: `La segunda solución tiene el signo cambiado: es $${fr(r)}$.`, paso: 4 },
                ...(a === 1 ? {} : { sinDividir: { t: `Te faltó dividir para $${a}$: de $${tm(a)} = ${b}$ sale $x = ${fr(r)}$.`, paso: 4 } })
              }, siSinError: 2
            },
            key: `q2a${a},${b}`, sy: { e: `FiniteSet(*solve(Eq(${a}*x**2,${b}*x),x))` }
          });
        }
        const k = R.int(1, 9), a = R.pick([1, 1, 2, 3, 4]), c = a * k * k, A = a === 1 ? '' : a;
        const pasos = [{ t: `Suma $${c}$ en los dos lados: $${A}x^2 = ${c}$.`, por: ['¿Por qué en los dos lados?', 'Una ecuación es como una balanza: si haces lo mismo en los dos lados, sigue en equilibrio.'] }];
        if (a !== 1) pasos.push({ t: `Divide para $${a}$: $x^2 = ${c} \\div ${a} = ${k * k}$.`, por: [`¿Por qué para $${a}$?`, `$${a}x^2$ quiere decir $${a}$ por $x^2$, y dividir deshace multiplicar.`] });
        pasos.push({ t: `Busca los números que al cuadrado dan $${k * k}$: $x = ${k}$ o $x = -${k}$.`, por: ['¿Por qué también el negativo?', `Un negativo al cuadrado da positivo: $(-${k}) \\cdot (-${k}) = ${k * k}$. Por eso $-${k}$ también cumple.`] },
          { t: `Responde con las dos: $S = \\{-${k};\\ ${k}\\}$.`, por: ['¿Por qué se escriben las dos?', 'La pregunta pide todas las soluciones. Si das solo una, la respuesta queda incompleta.'] });
        return X(NS([F(-k), F(k)], [{ v: [F(k)], mis: 'raiz-pm', e: 'soloPositiva' }, { v: [F(-c), F(c)], mis: 'calculo', e: a === 1 ? 'sinRaiz' : null }, { v: [F(k * k)], mis: 'calculo' }], { missMis: 'raiz-pm' }), {
          q: `Resuelve: $${A}x^2 - ${c} = 0$.`, kind: 'problema',
          sol: {
            v: 2, piden: 'Todas las soluciones de la ecuación.',
            metodo: { f: 'cuadratica-incompleta', t: 'Deja sola la $x^2$ y saca raíz cuadrada. Hay dos soluciones: una positiva y una negativa.' },
            pasos,
            comp: `Reemplaza $x = -${k}$ en la ecuación de partida: $${a} \\cdot (-${k})^{2} - ${c} = 0$.`,
            si: {
              soloPositiva: { t: `Olvidaste la solución negativa. También $(-${k})^{2} = ${k * k}$, así que $-${k}$ cumple.`, paso: pasos.length - 1 },
              ...(a === 1 ? { sinRaiz: { t: `Te faltó sacar la raíz. De $x^2 = ${c}$ no sale $x = ${c}$: sale el número que al cuadrado da $${c}$.`, paso: pasos.length - 1 } } : {})
            }, siSinError: 1
          },
          key: `q2b${a},${k}`, sy: { e: `FiniteSet(*solve(${a}*x**2-${c},x))` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Fórmula general', micro: 'cuad', gen: R => {
        const a = R.pick([1, 1, 2, 3]), b = R.int(-8, 8), c = R.int(-9, 9), D = b * b - 4 * a * c;
        if (D <= 0 || Number.isInteger(Math.sqrt(D))) return null;
        const root = (B, K, Dn, m) => { const top = `${B ? B + ' \\pm ' : '\\pm '}${K === 1 ? '' : K}\\sqrt{${m}}`; return Dn === 1 ? `x = ${top}` : `x = \\dfrac{${top}}{${Dn}}`; };
        const simp = (B, K, Dn, m) => { const g = gcd(gcd(Math.abs(B), K), Math.abs(Dn)); return root(B / g, K / g, Dn / g, m); };
        const [k, m] = M.sqrtSimp(D), ok = simp(-b, k, 2 * a, m), g = gcd(gcd(Math.abs(b), k), 2 * a);
        const wr = [{ t: simp(b, k, 2 * a, m), mis: 'formula-general', e: 'signoB' }, { t: simp(-b, k, a, m), mis: 'formula-general', e: 'sinDos' }];
        const D2 = b * b + 4 * a * c; if (D2 > 0 && !Number.isInteger(Math.sqrt(D2))) { const [k2, m2] = M.sqrtSimp(D2); wr.push({ t: simp(-b, k2, 2 * a, m2), mis: 'signo', e: 'signoC' }); }
        wr.push({ t: `x = ${b ? -b + ' \\pm ' : '\\pm '}\\dfrac{${k === 1 ? '' : k}\\sqrt{${m}}}{${2 * a}}`, mis: 'formula-general', e: b ? 'soloRaiz' : null }, simp(-b, k + 1, 2 * a, m));
        const arriba = `${b ? -b + ' \\pm ' : '\\pm '}`;
        const pasos = [
          { t: `Identifica los números: $a = ${a}$, $b = ${b}$ y $c = ${c}$.`, por: ['¿Cuál es cada letra?', 'En $ax^2 + bx + c = 0$, $a$ acompaña a $x^2$ y $b$ a la $x$. $c$ es el número solo. Cada uno lleva su signo.'] },
          { t: `Calcula el discriminante: $\\Delta = ${P_(b)}^{2} - 4 \\cdot ${a} \\cdot ${P_(c)} = ${b * b} ${pm(-4 * a * c)} = ${D}$.`, por: ['¿Qué es $\\Delta$?', 'Es lo que va dentro de la raíz en la fórmula: $b^2 - 4ac$. Se calcula aparte para no confundir los signos.'] },
          { t: `Reemplaza en la fórmula: $x = \\dfrac{${arriba}\\sqrt{${D}}}{${2 * a}}$.`, por: [b ? '¿Por qué arriba va $' + (-b) + '$?' : '¿Por qué arriba no hay número?', b ? `La fórmula empieza con $-b$, el opuesto de $b$. Como $b = ${b}$, se escribe $${-b}$. Abajo va $2a = 2 \\cdot ${a} = ${2 * a}$.` : `La fórmula empieza con $-b$, y aquí $b = 0$. Abajo va $2a = 2 \\cdot ${a} = ${2 * a}$.`] }
        ];
        if (k !== 1) pasos.push({ t: `Simplifica la raíz: $\\sqrt{${D}} = \\sqrt{${k * k} \\cdot ${m}} = ${k}\\sqrt{${m}}$.`, por: ['¿Cómo se simplifica?', `Busca un cuadrado que divida a $${D}$: $${k * k} = ${k}^{2}$. Su raíz, $${k}$, sale afuera.`] });
        pasos.push(g > 1 ? { t: `Divide arriba y abajo para $${g}$: $${ok}$.`, por: [`¿Por qué todo para $${g}$?`, 'La raya de la fracción divide a todo lo de arriba. Para simplificar, cada término de arriba y el de abajo se dividen por el mismo número.'] }
          : { t: `La fracción ya no se simplifica: $${ok}$.`, por: ['¿Qué significa el $\\pm$?', 'Junta las dos soluciones en una línea: una con $+$ y otra con $-$.'] });
        const L = pasos.length;
        return X(EX(R, ok, wr), {
          q: `Resuelve con la fórmula general: $${poly([a, b, c])} = 0$.`, kind: 'problema',
          sol: {
            v: 2, piden: 'Las dos soluciones exactas, con raíces.',
            metodo: { f: 'formula-general', t: 'Cuando no se puede factorizar con números enteros, la fórmula general $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$ da las dos soluciones.' },
            pasos,
            comp: `Suma las dos soluciones: las raíces se cancelan y queda $\\dfrac{2 \\cdot ${P_(-b)}}{${2 * a}} = ${fr(F(-b, a))}$. Debe coincidir con $-\\dfrac{b}{a} = ${fr(F(-b, a))}$, la [[suma-producto-raices|suma de las soluciones]].`,
            si: {
              signoB: { t: `Usaste $b$ en lugar de $-b$. La fórmula empieza con el opuesto de $b$: aquí $${-b}$.`, paso: 3 },
              sinDos: { t: `Dividiste para $a$ en lugar de $2a$. Abajo va $2 \\cdot ${a} = ${2 * a}$.`, paso: 3 },
              signoC: { t: `Cambiaste el signo de $4ac$. El discriminante es $b^2 - 4ac$, y con $c = ${c}$ da $${D}$.`, paso: 2 },
              soloRaiz: { t: `Dividiste para $${2 * a}$ solo la raíz. La raya de la fracción divide también al $${-b}$.`, paso: L }
            }, siSinError: 2
          },
          key: `q3${a},${b},${c}`, sy: { e: `FiniteSet(*solve(${PYp([a, b, c])},x))`, a: `FiniteSet((${-b}+sqrt(${D}))/${2 * a},(${-b}-sqrt(${D}))/${2 * a})` }
        });
      } },
      { d: 2, kind: 'concepto', tipo: 'Discriminante', micro: 'cuad', gen: R => {
        const w = R.int(0, 2), a = R.int(1, 4);
        let b, c;
        if (w === 1) { const r = nz(R, -6, 6); b = -2 * a * r; c = a * r * r; }
        else { b = R.int(-9, 9); c = nz(R, -9, 9); const D0 = b * b - 4 * a * c; if (w === 0 ? D0 <= 0 : D0 >= 0) return null; }
        const D = b * b - 4 * a * c, opts = ['Dos soluciones reales distintas', 'Una solución real (raíz doble)', 'Ninguna solución real'];
        const fin = w === 0 ? { t: `$${D}$ es positivo: hay dos soluciones reales distintas.`, por: ['¿Por qué dos?', 'En la fórmula aparece $\\pm\\sqrt{\\Delta}$. Si $\\Delta$ es positivo, sumar y restar su raíz da dos resultados distintos.'] }
          : w === 1 ? { t: '$\\Delta = 0$: hay una sola solución, llamada raíz doble.', por: ['¿Por qué una?', 'La raíz de $0$ es $0$. Sumar o restar $0$ da el mismo resultado.'] }
            : { t: `$${D}$ es negativo: no hay solución real.`, por: ['¿Por qué ninguna?', 'Ningún número real al cuadrado da negativo. Por eso la raíz de $\\Delta$ no existe entre los números reales.'] };
        return X(CON(R, opts[w], opts.filter((_, i) => i !== w).concat([{ t: 'Tres soluciones reales', e: 'mas' }, { t: 'Infinitas soluciones', e: 'mas' }]), true), {
          q: `Sin resolverla, ¿cuántas soluciones reales tiene $${poly([a, b, c])} = 0$?`,
          sol: {
            v: 2, tipo: 'concepto', piden: 'Cuántas soluciones reales tiene la ecuación, sin resolverla.',
            metodo: { f: 'discriminante', t: 'El discriminante $\\Delta = b^2 - 4ac$ dice cuántas soluciones hay: si es positivo, dos; si es cero, una; si es negativo, ninguna.' },
            pasos: [
              { t: `Identifica los números: $a = ${a}$, $b = ${b}$ y $c = ${c}$.`, por: ['¿Cuál es cada letra?', 'En $ax^2 + bx + c = 0$, $a$ acompaña a $x^2$ y $b$ a la $x$. $c$ es el número solo.'] },
              { t: `Calcula $\\Delta = ${P_(b)}^{2} - 4 \\cdot ${a} \\cdot ${P_(c)} = ${b * b} ${pm(-4 * a * c)} = ${D}$.`, por: ['¿Por qué el discriminante?', 'Es lo que va dentro de la raíz en la fórmula general. Su signo dice cuántas soluciones hay.'] },
              fin
            ],
            si: { mas: { t: 'Una ecuación de segundo grado tiene como máximo dos soluciones. Nunca tres ni infinitas.', paso: 3 } }, siSinError: 2
          },
          key: `q4${a},${b},${c}`
        });
      } },
      { d: 2, kind: 'concepto', tipo: 'Suma y producto de las raíces', gen: R => {
        const a = R.pick([1, 2, 3, 4, 5]), b = nz(R, -12, 12), c = nz(R, -12, 12), w = R.int(0, 1);
        if (b * b - 4 * a * c <= 0) return null;
        const ans = w === 0 ? F(-b, a) : F(c, a);
        return X(NX(ans, w === 0 ? [{ v: F(b, a), mis: 'signo', e: 'signo' }, { v: F(c, a), mis: 'lectura', e: 'otra' }, { v: F(-b, 2 * a), mis: 'formula-general', e: 'dosA' }] : [{ v: F(-c, a), mis: 'signo', e: 'signo' }, { v: F(-b, a), mis: 'lectura', e: 'otra' }, { v: F(c * a), mis: 'calculo', e: 'multiplicar' }]), {
          q: `Sin resolver la ecuación $${poly([a, b, c])} = 0$, ¿cuánto vale ${w === 0 ? 'la suma' : 'el producto'} de sus dos soluciones?`,
          sol: {
            v: 2, tipo: 'concepto', piden: w === 0 ? 'La suma de las dos soluciones, $x_1 + x_2$.' : 'El producto de las dos soluciones, $x_1 \\cdot x_2$.',
            metodo: { f: 'suma-producto-raices', t: 'En $ax^2 + bx + c = 0$, las soluciones suman $-\\dfrac{b}{a}$ y su producto es $\\dfrac{c}{a}$. No hace falta hallarlas.' },
            pasos: [
              { t: `Identifica los números: $a = ${a}$, $b = ${b}$ y $c = ${c}$.`, por: ['¿Cuál es cada letra?', 'En $ax^2 + bx + c = 0$, $a$ acompaña a $x^2$ y $b$ a la $x$. $c$ es el número solo.'] },
              w === 0 ? { t: `Suma: $x_1 + x_2 = -\\dfrac{b}{a} = \\dfrac{${-b}}{${a}} = ${fr(ans)}$.`, por: ['¿De dónde sale $-\\dfrac{b}{a}$?', 'Suma las dos soluciones de la fórmula general: el $+\\sqrt{\\Delta}$ y el $-\\sqrt{\\Delta}$ se cancelan. Queda $\\dfrac{-2b}{2a} = -\\dfrac{b}{a}$.'] }
                : { t: `Producto: $x_1 \\cdot x_2 = \\dfrac{c}{a} = \\dfrac{${c}}{${a}} = ${fr(ans)}$.`, por: ['¿De dónde sale $\\dfrac{c}{a}$?', 'La ecuación se puede escribir $a(x - x_1)(x - x_2) = 0$. Al multiplicar, el número solo es $a \\cdot x_1 x_2$, y ese número es $c$.'] }
            ],
            si: w === 0 ? {
              signo: { t: 'Olvidaste el signo menos: la suma es $-\\dfrac{b}{a}$, no $\\dfrac{b}{a}$.', paso: 2 },
              otra: { t: 'Calculaste el producto, $\\dfrac{c}{a}$. La pregunta pide la suma.', paso: 2 },
              dosA: { t: 'Dividiste para $2a$. Eso da la mitad de la suma; la suma es $-\\dfrac{b}{a}$.', paso: 2 }
            } : {
              signo: { t: 'El producto es $\\dfrac{c}{a}$, sin signo menos.', paso: 2 },
              otra: { t: 'Calculaste la suma, $-\\dfrac{b}{a}$. La pregunta pide el producto.', paso: 2 },
              multiplicar: { t: 'Multiplicaste $c$ por $a$. El producto de las soluciones es $c$ dividido para $a$.', paso: 2 }
            }, siSinError: 2
          },
          key: `q5${a},${b},${c},${w}`, sy: { e: w === 0 ? `Add(*solve(${PYp([a, b, c])},x))` : `Mul(*solve(${PYp([a, b, c])},x))` }
        });
      } },
      { d: 3, kind: 'pasos', tipo: 'Problema que lleva a una cuadrática', micro: 'cuad', gen: R => {
        const w = R.int(0, 2);
        const met = { f: 'producto-cero', t: '[[plantear-ecuacion|Plantea la ecuación]] con los datos. Como queda un cuadrado, pasa todo a un lado, factoriza y usa la regla del producto cero.' };
        const cero = ['¿Por qué igualar a $0$?', 'La regla del producto cero solo funciona si un lado vale $0$. Por eso primero se pasa todo a un lado.'];
        if (w === 0) {
          const a = R.int(3, 15), d = R.int(2, 9), A = a * (a + d);
          return X(NX(a, [{ v: a + d, mis: 'lectura', e: 'largo' }, { v: F(A, d), mis: 'calculo' }, { v: a + 1, mis: 'calculo' }], { pos: true, u: 'm' }), {
            q: `Un terreno rectangular tiene $${A}\\ \\mathrm{m^2}$ de área y su largo mide ${d} m más que su ancho. ¿Cuánto mide el ancho?`,
            sol: {
              v: 2, piden: 'Cuánto mide el ancho del terreno.', metodo: met,
              pasos: [
                { t: `Llama $a$ al ancho. El largo mide $${d}$ más: $a + ${d}$.`, por: ['¿Por qué la letra va en el ancho?', 'El largo se describe a partir del ancho. Así los dos lados quedan escritos con la misma letra.'] },
                { t: `El área es ancho por largo: $a(a + ${d}) = ${A}$.`, por: ['¿Por qué se multiplica?', 'El área de un rectángulo es su ancho por su largo.'] },
                { t: `Quita el paréntesis y pasa todo a un lado: $a^2 + ${d}a - ${A} = 0$.`, por: cero },
                { t: `Factoriza: $(a - ${a})(a + ${a + d}) = 0$.`, por: [`¿Cómo se hallan $${a}$ y $${a + d}$?`, `Se buscan dos números que multiplicados den $-${A}$ y sumados den $${d}$: $${P_(-a)} \\cdot ${a + d} = -${A}$ y $-${a} + ${a + d} = ${d}$.`] },
                { t: `Así $a = ${a}$ o $a = -${a + d}$. Una medida no puede ser negativa: el ancho mide $${a}$ m.`, por: ['¿Por qué se descarta el negativo?', 'Los lados de un terreno miden más que $0$. La ecuación da dos soluciones, pero solo una tiene sentido aquí.'] }
              ],
              estrategia: { t: 'Si no recuerdas el método, prueba las opciones.', pasos: [`Cada opción es un ancho: multiplícala por ella más $${d}$.`, `Con $${a}$: $${a} \\cdot ${a + d} = ${A}$. Cumple.`], conecta: 'Es la ecuación del paso 2, probada con números.' },
              comp: `Reemplaza en el enunciado: el largo mide $${a} + ${d} = ${a + d}$ m, y el área es $${a} \\cdot ${a + d} = ${A}$ metros cuadrados.`,
              si: { largo: { t: `Respondiste el largo, $${a + d}$ m. La pregunta pide el ancho, $${a}$ m.`, paso: 5 } }, siSinError: 4
            },
            key: `q6a${a},${d}`, sy: { e: `Max(*solve(x*(x+${d})-${A},x))` }
          });
        }
        if (w === 1) {
          const n = R.int(4, 30), P = n * (n + 1);
          return X(NX(n, [{ v: n + 1, mis: 'lectura', e: 'mayor' }, { v: F(P, 2), mis: 'calculo' }, { v: n - 1, mis: 'calculo' }], { pos: true }), {
            q: `El producto de dos números enteros positivos consecutivos es ${P}. ¿Cuál es el menor?`,
            sol: {
              v: 2, piden: 'El menor de los dos números.', metodo: met,
              pasos: [
                { t: 'Llama $n$ al menor. El siguiente es $n + 1$.', por: ['¿Por qué $n + 1$?', 'Consecutivos quiere decir uno detrás de otro: el siguiente es una unidad mayor.'] },
                { t: `Plantea: $n(n + 1) = ${P}$.`, por: ['¿Por qué se multiplica?', `El enunciado dice que el producto de los dos es ${P}.`] },
                { t: `Quita el paréntesis y pasa todo a un lado: $n^2 + n - ${P} = 0$.`, por: cero },
                { t: `Factoriza: $(n - ${n})(n + ${n + 1}) = 0$.`, por: [`¿Cómo se hallan $${n}$ y $${n + 1}$?`, `Se buscan dos números que multiplicados den $-${P}$ y sumados den $1$: $${P_(-n)} \\cdot ${n + 1} = -${P}$ y $-${n} + ${n + 1} = 1$.`] },
                { t: `Así $n = ${n}$ o $n = -${n + 1}$. Los números son positivos: el menor es $${n}$.`, por: ['¿Por qué se descarta el negativo?', 'El enunciado dice que los números son positivos.'] }
              ],
              estrategia: { t: 'Si no recuerdas el método, prueba con números seguidos.', pasos: [`$${n - 1} \\cdot ${n} = ${(n - 1) * n}$: no llega a ${P}.`, `$${n} \\cdot ${n + 1} = ${P}$: cumple.`], conecta: 'Es la ecuación del paso 2, probada con números.' },
              comp: `Reemplaza en el enunciado: $${n}$ y $${n + 1}$ son seguidos, y $${n} \\cdot ${n + 1} = ${P}$.`,
              si: { mayor: { t: `Respondiste el mayor, $${n + 1}$. La pregunta pide el menor, $${n}$.`, paso: 5 } }, siSinError: 4
            },
            key: `q6b${n}`, sy: { e: `Max(*solve(x*(x+1)-${P},x))` }
          });
        }
        const t = R.int(2, 8), v = 5 * t;
        return X(NX(t, [{ v: F(t, 2), mis: 'lectura', e: 'mitad' }, { v: v, mis: 'calculo' }, { v: t * t, mis: 'calculo' }, { v: t + 5, mis: 'calculo' }], { pos: true, u: 's' }), {
          q: `La altura de una pelota lanzada hacia arriba desde el suelo es $h = ${v}t - 5t^2$ ($h$ en metros, $t$ en segundos). ¿Después de cuántos segundos vuelve al suelo?`,
          sol: {
            v: 2, piden: 'El tiempo, distinto de $0$, en que la altura vuelve a ser $0$.',
            metodo: { f: 'producto-cero', t: 'En el suelo la altura es $0$. Iguala la fórmula a $0$, saca [[factor-comun|factor común]] y usa la regla del producto cero.' },
            pasos: [
              { t: `En el suelo la altura es $0$: $${v}t - 5t^2 = 0$.`, por: ['¿Por qué $h = 0$?', '$h$ mide la altura sobre el suelo. Cuando la pelota toca el suelo, esa altura es $0$.'] },
              { t: `Saca $5t$ como factor común: $5t(${t} - t) = 0$.`, por: ['¿De dónde sale el paréntesis?', `$${v}t$ es $5t$ por $${t}$, y $5t^2$ es $5t$ por $t$. Al sacar $5t$, queda $${t} - t$.`] },
              { t: `Iguala cada factor a $0$: $5t = 0$ o $${t} - t = 0$. Así $t = 0$ o $t = ${t}$.`, por: ['¿Por qué cada factor a $0$?', 'Si un producto vale $0$, alguno de los factores vale $0$.'] },
              { t: `$t = 0$ es el lanzamiento. Responde: vuelve al suelo a los $${t}$ s.`, por: ['¿Por qué no sirve $t = 0$?', 'En $t = 0$ la pelota recién sale del suelo. La pregunta pide cuándo vuelve.'] }
            ],
            comp: `Reemplaza $t = ${t}$ en la fórmula: $${v} \\cdot ${t} - 5 \\cdot ${t}^{2} = 0$.`,
            si: { mitad: { t: `En $${fr(F(t, 2))}$ s la pelota está en lo más alto, a mitad del vuelo. Vuelve al suelo en el doble de ese tiempo.`, paso: 4 } }, siSinError: 2
          },
          key: `q6c${t}`, sy: { e: `Max(*solve(${v}*x-5*x**2,x))` }
        });
      } },
      { d: 2, kind: 'concepto', tipo: '¿En qué paso está el error?', gen: R => {
        const v = R.int(0, 2), k = R.int(2, 9), a = R.int(1, 9), b = R.int(1, 9);
        const met = { f: 'producto-cero', t: 'Revisa cada paso con su regla. Si hay $x^2$, nunca se divide para $x$: se factoriza y se usa la regla del producto cero.' };
        const cero = ['¿Por qué cada factor a $0$?', 'Si un producto vale $0$, alguno de los factores vale $0$.'];
        const S2 = (pasos, siSinError) => ({ v: 2, tipo: 'concepto', piden: 'El primer paso del estudiante que no es válido, si hay alguno.', metodo: met, pasos, siSinError });
        if (v === 0) return X(STEPERR(R, { intro: `Un estudiante resolvió $x^2 = ${k}x$:`, steps: [tx`\dfrac{x^2}{x} = \dfrac{${k}x}{x}`, tx`x = ${k}`, tx`S = \{${k}\}`], bad: 0, mis: 'divide-x', why: `Dividir para $x$ supone que $x \\ne 0$, y así se pierde la solución $x = 0$. Lo correcto: $x^2 - ${k}x = 0$, $x(x - ${k}) = 0$, $S = \\{0;\\ ${k}\\}$.` }), { key: `se33a${k}`,
          sol: S2([
            { t: 'En el paso 1 dividió los dos lados para $x$.', por: ['¿Qué tiene de malo?', 'Si $x = 0$, dividir para $x$ es dividir para $0$, y eso no se puede. Así se pierde la solución $x = 0$.'] },
            { t: `Lo correcto: $x^2 - ${k}x = 0$, o sea $x(x - ${k}) = 0$. Así $S = \\{0;\\ ${k}\\}$.`, por: ['¿Cómo se comprueba?', `$0^{2} = ${k} \\cdot 0$ y $${k}^{2} = ${k} \\cdot ${k}$. Las dos cumplen.`] }
          ], 1) });
        if (v === 1) return X(STEPERR(R, { intro: `Un estudiante resolvió $(x - ${a})(x + ${b}) = 0$:`, steps: [tx`x - ${a} = 0 \ \text{o}\ x + ${b} = 0`, tx`x = ${-a} \ \text{o}\ x = ${b}`, tx`S = \{${Math.min(-a, b)};\ ${Math.max(-a, b)}\}`], bad: 1, mis: 'signo', why: `De $x - ${a} = 0$ sale $x = ${a}$, y de $x + ${b} = 0$ sale $x = -${b}$: $S = \\{-${b};\\ ${a}\\}$.` }), { key: `se33b${a},${b}`,
          sol: S2([
            { t: 'El paso 1 está bien: iguala cada factor a $0$.', por: cero },
            { t: `En el paso 2 cambió mal los signos. De $x - ${a} = 0$ sale $x = ${a}$, y de $x + ${b} = 0$ sale $x = -${b}$.`, por: ['¿Por qué ese signo?', `Para quitar el $-${a}$ se suma $${a}$ en los dos lados. Para quitar el $+${b}$ se resta $${b}$.`] },
            { t: `Lo correcto: $S = \\{-${b};\\ ${a}\\}$.`, por: ['¿Cómo se comprueba?', `Con $x = ${a}$, el primer paréntesis vale $${a} - ${a} = 0$. Con $x = -${b}$, el segundo vale $-${b} + ${b} = 0$.`] }
          ], 2) });
        return X(STEPERR(R, { intro: `Un estudiante resolvió $x^2 - ${k}x = 0$:`, steps: [tx`x(x - ${k}) = 0`, tx`x = 0 \ \text{o}\ x - ${k} = 0`, tx`S = \{0;\ ${k}\}`], bad: null, why: 'Todo es correcto: factor común y producto igual a cero.' }), { key: `se33c${k}`,
          sol: S2([
            { t: `El paso 1 saca bien la $x$ como factor común: $x(x - ${k})$ vuelve a dar $x^2 - ${k}x$.`, por: ['¿Cómo se comprueba?', `Multiplica: $x$ por $x$ da $x^2$, y $x$ por $-${k}$ da $-${k}x$.`] },
            { t: 'El paso 2 usa bien la regla del producto cero.', por: cero },
            { t: `El paso 3 despeja bien: $x = ${k}$. No hay error.`, por: ['¿Cómo se comprueba?', `$${k}^{2} - ${k} \\cdot ${k} = 0$ y $0^{2} - ${k} \\cdot 0 = 0$.`] }
          ], 1) });
      } }
    ]
  };

  // ---------- 3.4 Ecuaciones racionales y con radicales ----------
  C.mt34 = {
    objetivo: ['Resolver ecuaciones con la incógnita en el denominador', 'Resolver ecuaciones con un radical', 'Detectar y descartar raíces extrañas'],
    teoria: BOARD({
      idea: '<p>Para quitar denominadores se multiplica por una expresión con $x$; para quitar una raíz se eleva al cuadrado. Las dos cosas pueden «fabricar» valores que NO cumplen la ecuación original: las raíces extrañas.</p>',
      regla: 'Racionales: 1) anota las restricciones (lo que anula un denominador); 2) multiplica todo por el denominador común; 3) resuelve; 4) descarta lo prohibido. Radicales: 1) aísla la raíz; 2) eleva al cuadrado los dos lados; 3) resuelve; 4) COMPRUEBA en la ecuación original. Ejemplo: $\\sqrt{x + 2} = x$ da $x^2 - x - 2 = 0$, $x = 2$ o $x = -1$; pero $\\sqrt{1} \\ne -1$: $S = \\{2\\}$.',
      si: '<p>Problemas de trabajo conjunto (dos grifos, dos impresoras), velocidades y tiempos, y fórmulas con raíces.</p>',
      no: '<p>No des por buena una solución sin comprobarla. Al elevar al cuadrado, el lado derecho se eleva COMPLETO: $(x - 3)^2 = x^2 - 6x + 9$.</p>',
      porque: '<p>Elevar al cuadrado no es reversible: $2 \\ne -2$, pero $2^2 = (-2)^2$. Multiplicar por $(x - a)$ cuando $x = a$ es multiplicar por 0, y eso vuelve «cierta» cualquier igualdad.</p>'
    }),
    ej: [[0, 2], [1, 4], [3, 6]],
    errores: ['No comprobar y aceptar una raíz extraña.', 'Aceptar un valor que anula el denominador.', 'Elevar al cuadrado término a término: $(x - 3)^2 = x^2 - 9$ ✗.', 'En trabajo conjunto, sumar los tiempos en lugar de las rapideces.'],
    preguntas: [
      { d: 2, kind: 'problema', tipo: 'Ecuación racional', micro: 'frac', gen: R => {
        const a = R.int(1, 9), b = R.int(1, 9), p = R.int(-6, 6), q = R.int(-6, 6);
        if (a === b) return null;
        const ans = F(-(a * q + b * p), a - b);
        if (!isInt(ans) || eq(ans, F(p)) || eq(ans, F(-q))) return null;
        const x0 = ans.n / ans.d, k = a - b, rhs = -b * p - a * q;
        const pasos = [
          { t: `Anota los valores prohibidos: $x \\ne ${p}$ y $x \\ne ${-q}$.`, por: ['¿Por qué están prohibidos?', 'Con esos valores, un denominador vale $0$, y no se puede dividir para $0$. Si la respuesta es uno de ellos, se descarta.'] },
          { t: `Multiplica en cruz: $${a}(${lf(1, q)}) = ${b}(${lf(1, -p)})$.`, por: ['¿Por qué en cruz?', 'Es multiplicar los dos lados por los dos denominadores. Cada numerador queda multiplicado por el denominador del otro lado.'] },
          { t: `Quita los paréntesis: $${lf(a, a * q)} = ${lf(b, -b * p)}$.`, por: ['¿Cómo se quitan?', `El número de afuera multiplica a cada término: $${a} \\cdot ${P_(q)} = ${a * q}$ y $${b} \\cdot ${P_(-p)} = ${-b * p}$.`] },
          { t: `Junta las $x$ a la izquierda y los números a la derecha: $${tm(k)} = ${rhs}$.`, por: ['¿Por qué cambian de signo?', `Se resta lo mismo en los dos lados, como en una balanza. Números: $${-b * p} - ${P_(a * q)} = ${rhs}$.`] }
        ];
        if (k !== 1) pasos.push({ t: `Divide para $${P_(k)}$: $x = ${rhs} \\div ${P_(k)} = ${x0}$.`, por: [`¿Por qué para $${P_(k)}$?`, `$${tm(k)}$ quiere decir $${k}$ por $x$, y dividir deshace multiplicar.`] });
        pasos.push({ t: `Revisa: $${x0}$ no es ningún valor prohibido. La respuesta es $x = ${x0}$.`, por: ['¿Por qué revisar?', 'Al multiplicar por expresiones con $x$ pueden aparecer valores que anulan un denominador. Esos no son solución.'] });
        return X(NX(ans, [{ v: F(a * q + b * p, a - b), mis: 'signo', e: 'signo' }, { v: F(a * p + b * q, a - b), mis: 'calculo', e: 'cruzado' }, { v: F(-(a * q + b * p), a + b), mis: 'transponer', e: 'transponer' }], { lhs: 'x' }), {
          q: `Resuelve: $\\dfrac{${a}}{${lf(1, -p)}} = \\dfrac{${b}}{${lf(1, q)}}$.`,
          sol: {
            v: 2, piden: 'El valor de $x$ que cumple la ecuación.',
            metodo: { f: 'ecuacion-racional', t: 'Anota qué valores anulan los denominadores. Multiplica en cruz para quitar las fracciones, resuelve y descarta esos valores.' },
            pasos,
            comp: `Reemplaza $x = ${x0}$ en la ecuación de partida: $\\dfrac{${a}}{${x0}${p ? ' ' + pm(-p) : ''}} = ${fr(F(a, x0 - p))}$ y $\\dfrac{${b}}{${x0}${q ? ' ' + pm(q) : ''}} =${fr(F(b, x0 + q))}$. Son iguales.`,
            si: {
              signo: { t: `Tu $x$ tiene el signo cambiado: es $${x0}$. Revisa los signos al juntar las $x$ y los números.`, paso: 4 },
              cruzado: { t: `Multiplicaste cada numerador por su propio denominador. En cruz, el $${a}$ va con $(${lf(1, q)})$, el denominador del otro lado.`, paso: 2 },
              transponer: { t: `Pasaste $${tm(b)}$ a la izquierda sumando. Para quitarlo de la derecha se resta: queda $${tm(k)}$.`, paso: 4 }
            }, siSinError: 2
          },
          key: `r1${a},${b},${p},${q}`, sy: { e: `solve(Eq(${a}/(x-(${p})),${b}/(x+(${q}))),x)[0]` }
        });
      } },
      { d: 2, kind: 'pasos', tipo: 'Raíces extrañas en ecuaciones racionales', micro: 'frac', gen: R => {
        const a = nz(R, -6, 7), D = lf(1, -a);
        const met = { f: 'ecuacion-racional', t: 'Anota el valor que anula el denominador. Multiplica todo por el denominador, resuelve y descarta los valores prohibidos.' };
        const prohibido = { t: `Anota el valor prohibido: $x \\ne ${a}$.`, por: ['¿Por qué está prohibido?', `Con $x = ${a}$, el denominador vale $${a} - ${P_(a)} = 0$, y no se puede dividir para $0$.`] };
        if (R.int(0, 2) === 0) {
          return X(NS([], [{ v: [F(a)], mis: 'raiz-extrana', e: 'extrana' }, { v: [F(0)], mis: 'calculo' }, { v: [F(-a)], mis: 'signo' }]), {
            q: `Resuelve: $\\dfrac{x}{${D}} + 1 = \\dfrac{${a}}{${D}}$.`, kind: 'pasos',
            sol: {
              v: 2, piden: 'El conjunto de todas las soluciones.', metodo: met,
              pasos: [
                prohibido,
                { t: `Multiplica cada término por $(${D})$: $x + (${D}) = ${a}$.`, por: [`¿Por qué el $1$ se vuelve $(${D})$?`, `Se multiplica cada término. En las fracciones, el denominador se cancela; el $1$ por $(${D})$ da $(${D})$.`] },
                { t: `Junta: $2x ${pm(-a)} = ${a}$, así $2x = ${2 * a}$ y $x = ${a}$.`, por: ['¿Cómo se despeja?', `${-a < 0 ? 'Suma' : 'Resta'} $${Math.abs(a)}$ en los dos lados y divide para $2$: $${2 * a} \\div 2 = ${a}$.`] },
                { t: `Pero $x = ${a}$ es el valor prohibido: se descarta. No hay solución: $S = \\varnothing$.`, por: ['¿Qué significa $\\varnothing$?', 'Es el conjunto vacío: ningún número cumple la ecuación.'] }
              ],
              comp: `Con $x = ${a}$, el denominador vale $${a} - ${P_(a)} = 0$: la ecuación tendría una división para $0$.`,
              si: { extrana: { t: `Diste $x = ${a}$, pero ese valor anula el denominador. Los valores prohibidos se descartan, y aquí no queda ninguna solución.`, paso: 4 } }, siSinError: 3
            },
            key: `r2a${a}`, sy: { e: `FiniteSet(*solve(Eq(x/(x-(${a}))+1,${a}/(x-(${a}))),x))`, a: 'EmptySet' }
          });
        }
        const r = nz(R, -7, 8), s = a + r, p = a * r; if (r === a || !s) return null;
        return X(NS([F(r)], [{ v: [F(a), F(r)], mis: 'raiz-extrana', e: 'ambas' }, { v: [F(a)], mis: 'raiz-extrana', e: 'soloExtrana' }, { v: [F(-a), F(-r)], mis: 'signo', e: 'signo' }], { extraMis: 'raiz-extrana' }), {
          q: `Resuelve: $\\dfrac{x^2}{${D}} = \\dfrac{${lf(s, -p)}}{${D}}$.`, kind: 'pasos',
          sol: {
            v: 2, piden: 'El conjunto de todas las soluciones.', metodo: met,
            pasos: [
              prohibido,
              { t: `Multiplica los dos lados por $(${D})$: $x^2 = ${lf(s, -p)}$.`, por: ['¿Por qué desaparecen los denominadores?', 'Los dos lados tienen el mismo denominador. Al multiplicar por él, se cancela en los dos.'] },
              { t: `Pasa todo a un lado: $${poly([1, -s, p])} = 0$.`, por: ['¿Por qué igualar a $0$?', 'La regla del producto cero solo funciona si un lado vale $0$.'] },
              { t: `Factoriza: $(${D})(${lf(1, -r)}) = 0$, así $x = ${a}$ o $x = ${r}$.`, por: ['¿Cómo se factoriza?', `Busca dos números que multiplicados den $${p}$ y sumados den $${s}$: $${P_(a)} \\cdot ${P_(r)} = ${p}$ y $${a} + ${P_(r)} = ${s}$.`] },
              { t: `Descarta $x = ${a}$: es el valor prohibido. Responde: $S = \\{${r}\\}$.`, por: ['¿Por qué se descarta?', `Con $x = ${a}$, el denominador vale $0$. La ecuación de partida no existe ahí.`] }
            ],
            comp: `Reemplaza $x = ${r}$: el denominador vale $${r} - ${P_(a)} = ${r - a}$, que no es $0$. Y los numeradores coinciden: $${P_(r)}^{2} = ${r * r}$ y $${s} \\cdot ${P_(r)} - ${P_(p)} = ${s * r - p}$.`,
            si: {
              ambas: { t: `Incluiste $x = ${a}$, que anula el denominador. Hay que descartarlo.`, paso: 5 },
              soloExtrana: { t: `Te quedaste con $x = ${a}$, el valor prohibido, y descartaste el bueno, $x = ${r}$.`, paso: 5 },
              signo: { t: `Cambiaste los signos al despejar. De $${lf(1, -r)} = 0$ sale $x = ${r}$.`, paso: 4 }
            }, siSinError: 3
          },
          key: `r2b${a},${r}`, sy: { e: `FiniteSet(*solve(Eq(x**2/(x-(${a})),(${s}*x-(${p}))/(x-(${a}))),x))` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Ecuación con un radical', micro: 'radic', gen: R => {
        const a = R.int(1, 5), b = R.int(-9, 9), c = R.int(2, 7), ans = F(c * c - b, a);
        if (ans.d > 5) return null;
        const pasos = [{ t: `Eleva al cuadrado los dos lados: $${lf(a, b)} = ${c}^{2} = ${c * c}$.`, por: ['¿Por qué al cuadrado?', 'Elevar al cuadrado deshace la raíz cuadrada. Se hace en los dos lados para mantener la igualdad.'] }];
        if (b) pasos.push({ t: `${b > 0 ? 'Resta' : 'Suma'} $${Math.abs(b)}$ en los dos lados: $${tm(a)} = ${c * c} ${pm(-b)} = ${c * c - b}$.`, por: ['¿Por qué en los dos lados?', 'Una ecuación es como una balanza: si haces lo mismo en los dos lados, sigue en equilibrio.'] });
        const iB = pasos.length;
        if (a !== 1) pasos.push({ t: `Divide para $${a}$: $x = ${c * c - b} \\div ${a} = ${fr(ans)}$.`, por: [`¿Por qué para $${a}$?`, `$${tm(a)}$ quiere decir $${a}$ por $x$, y dividir deshace multiplicar.`] });
        return X(NX(ans, [{ v: F(c - b, a), mis: 'eleva-cuadrado', e: 'sinCuadrado' }, { v: F(c * c + b, a), mis: 'transponer', e: b ? 'transponer' : null }, { v: c * c - b, mis: 'despeje-div', e: a === 1 ? null : 'sinDividir' }, { v: F(c * c, a), mis: 'calculo' }], { lhs: 'x' }), {
          q: `Resuelve: $\\sqrt{${lf(a, b)}} = ${c}$.`,
          sol: {
            v: 2, piden: 'El valor de $x$ que cumple la ecuación.',
            metodo: { f: 'ecuacion-radical', t: 'Para quitar la raíz, eleva al cuadrado los dos lados. Luego despeja y comprueba en la ecuación de partida.' },
            pasos,
            comp: `Reemplaza en la ecuación de partida: adentro de la raíz queda $${a} \\cdot ${M.par(fr(ans))} + ${P_(b)} = ${c * c}$, y $\\sqrt{${c * c}} = ${c}$.`,
            si: {
              sinCuadrado: { t: `No elevaste el $${c}$ al cuadrado. Para quitar la raíz se elevan los dos lados: $${c}^{2} = ${c * c}$.`, paso: 1 },
              ...(b ? { transponer: { t: `${b > 0 ? 'Sumaste' : 'Restaste'} $${Math.abs(b)}$ en lugar de ${b > 0 ? 'restarlo' : 'sumarlo'}. Para quitar un número se hace la operación contraria.`, paso: iB } } : {}),
              ...(a === 1 ? {} : { sinDividir: { t: `Te faltó dividir para $${a}$: $x = ${c * c - b} \\div ${a} = ${fr(ans)}$.`, paso: pasos.length } })
            }, siSinError: 1
          },
          key: `r3${a},${b},${c}`, sy: { e: `solve(Eq(sqrt(${a}*x+(${b})),${c}),x)[0]` }
        });
      } },
      { d: 3, kind: 'pasos', tipo: 'Radical con raíz extraña', micro: 'radic', gen: R => {
        const q = R.int(0, 5), r = q + R.int(2, 6), s = 2 * q + 1 - r, p = q * q - r * s;
        const lhs = p ? `\\sqrt{${lf(1, p)}}` : '\\sqrt{x}', rhs = lf(1, -q);
        const pasos = q ? [
          { t: `Eleva al cuadrado los dos lados: $${lf(1, p)} = (${rhs})^{2}$.`, por: ['¿Por qué al cuadrado?', 'Elevar al cuadrado deshace la raíz cuadrada. Se hace en los dos lados para mantener la igualdad.'] },
          { t: `Desarrolla el cuadrado: $(${rhs})^{2} = ${poly([1, -2 * q, q * q])}$.`, por: [`¿Por qué no es $x^2 - ${q * q}$?`, `Un binomio al cuadrado tiene tres términos: el primero al cuadrado, el doble producto y el segundo al cuadrado. El doble producto es $2 \\cdot ${q} = ${2 * q}$.`] }
        ] : [{ t: `Eleva al cuadrado los dos lados: $${lf(1, p)} = x^2$.`, por: ['¿Por qué al cuadrado?', 'Elevar al cuadrado deshace la raíz cuadrada. Se hace en los dos lados para mantener la igualdad.'] }];
        pasos.push(
          { t: `Pasa todo a un lado: $${poly([1, -(2 * q + 1), q * q - p])} = 0$.`, por: ['¿Por qué igualar a $0$?', 'Así se puede factorizar y usar la regla del producto cero.'] },
          s === 0 ? { t: `Saca $x$ como factor común: $x(${lf(1, -r)}) = 0$, así $x = ${r}$ o $x = 0$.`, por: ['¿De dónde sale el paréntesis?', `Los dos términos tienen una $x$. Al sacarla, queda $x - ${r}$. Luego cada factor se iguala a $0$.`] }
            : { t: `Factoriza: $(${lf(1, -r)})(${lf(1, -s)}) = 0$, así $x = ${r}$ o $x = ${s}$.`, por: ['¿Cómo se factoriza?', `Busca dos números que multiplicados den $${q * q - p}$ y sumados den $${2 * q + 1}$: $${P_(r)} \\cdot ${P_(s)} = ${q * q - p}$ y $${r} + ${P_(s)} = ${2 * q + 1}$.`] },
          { t: `Comprueba $x = ${s}$: $\\sqrt{${s + p}} = ${q - s}$, pero $${s} - ${q} = ${s - q}$. No cumple.`, por: ['¿Por qué aparece un valor que no cumple?', `Al elevar al cuadrado, $${s - q}$ y $${q - s}$ dan lo mismo. Pero la raíz cuadrada nunca da negativo.`] },
          { t: `Comprueba $x = ${r}$: $\\sqrt{${r + p}} = ${r - q}$ y $${r} - ${q} = ${r - q}$. Cumple: $S = \\{${r}\\}$.`, por: ['¿Por qué se comprueba en la ecuación de partida?', 'La ecuación elevada al cuadrado acepta valores de más. Solo la de partida dice cuáles sirven.'] });
        const iS = pasos.length - 1;
        return X(NS([F(r)], [{ v: [F(s), F(r)], mis: 'raiz-extrana', e: 'ambas' }, { v: [F(s)], mis: 'raiz-extrana', e: 'soloExtrana' }, { v: [F(r + 1)] }], { extraMis: 'raiz-extrana' }), {
          q: `Resuelve: $${lhs} = ${rhs}$.`, kind: 'pasos',
          sol: {
            v: 2, piden: 'El conjunto de todas las soluciones, comprobando cada valor.',
            metodo: { f: 'ecuacion-radical', t: 'Eleva al cuadrado los dos lados y resuelve. Al elevar pueden aparecer valores falsos, así que cada uno se comprueba en la ecuación de partida.' },
            pasos,
            comp: `Revisa la raíz con la operación inversa: $${r - q}^{2} = ${r + p}$, así que $\\sqrt{${r + p}}$ sí es $${r - q}$.`,
            si: {
              ambas: { t: `Incluiste $x = ${s}$ sin comprobarlo. En la ecuación de partida la raíz da $${q - s}$ y el lado derecho, $${s - q}$.`, paso: iS },
              soloExtrana: { t: `Te quedaste con $x = ${s}$, que no cumple, y descartaste $x = ${r}$, que sí. Comprueba los dos en la ecuación de partida.`, paso: iS }
            }, siSinError: 1
          },
          key: `r4${q},${r}`, sy: { e: `FiniteSet(*solve(Eq(sqrt(x+(${p})),x-(${q})),x))` }
        });
      } },
      { d: 1, kind: 'concepto', tipo: '¿Qué valores sirven?', gen: R => {
        if (R.int(0, 1) === 0) {
          const a = nz(R, -6, 6), r = nz(R, -6, 6); if (a === r) return null;
          return X(CON(R, `Solo $x = ${r}$, porque $x = ${a}$ anula el denominador`, [{ t: `Las dos: $x = ${a}$ y $x = ${r}$`, mis: 'raiz-extrana', e: 'ambas' }, { t: `Solo $x = ${a}$`, e: 'soloExtrana' }, 'Ninguna de las dos', 'Cualquier número real']), {
            q: `Al resolver una ecuación con el denominador $(${lf(1, -a)})$, un estudiante multiplicó por $(${lf(1, -a)})$ y obtuvo $x = ${a}$ y $x = ${r}$. ¿Cuáles son soluciones de la ecuación original?`, kind: 'concepto',
            sol: {
              v: 2, tipo: 'concepto', piden: 'Cuáles de los dos valores cumplen la ecuación de partida.',
              metodo: { f: 'ecuacion-racional', t: 'Un valor que anula un denominador nunca es solución. Por eso cada resultado se revisa.' },
              pasos: [
                { t: `Con $x = ${a}$, el denominador vale $${a} - ${P_(a)} = 0$.`, por: ['¿Qué pasa si un denominador vale $0$?', 'No se puede dividir para $0$. La ecuación de partida no tiene sentido con ese valor.'] },
                { t: `Por eso $x = ${a}$ se descarta. La solución es solo $x = ${r}$.`, por: [`¿De dónde salió entonces $x = ${a}$?`, 'Al multiplicar por una expresión con $x$, pueden aparecer valores de más. Por eso cada resultado se revisa.'] }
              ],
              si: {
                ambas: { t: `Incluiste $x = ${a}$, que anula el denominador. Ese valor no es solución.`, paso: 1 },
                soloExtrana: { t: `Te quedaste con $x = ${a}$, justo el valor que anula el denominador.`, paso: 1 }
              }, siSinError: 1
            }, key: `r5a${a},${r}`
          });
        }
        const q = R.int(0, 4), r = q + R.int(2, 5), s = 2 * q + 1 - r, p = q * q - r * s;
        return X(CON(R, `Solo $x = ${r}$`, [{ t: `Las dos: $x = ${s}$ y $x = ${r}$`, mis: 'raiz-extrana', e: 'ambas' }, { t: `Solo $x = ${s}$`, e: 'soloExtrana' }, 'Ninguna de las dos', 'Cualquier número real']), {
          q: `Al resolver $${p ? `\\sqrt{${lf(1, p)}}` : '\\sqrt{x}'} = ${lf(1, -q)}$ elevando al cuadrado, se obtuvo $x = ${s}$ y $x = ${r}$. ¿Cuáles son soluciones de la ecuación original?`, kind: 'concepto',
          sol: {
            v: 2, tipo: 'concepto', piden: 'Cuáles de los dos valores cumplen la ecuación de partida.',
            metodo: { f: 'ecuacion-radical', t: 'Al elevar al cuadrado pueden aparecer soluciones falsas. Cada valor se comprueba en la ecuación de partida.' },
            pasos: [
              { t: `Comprueba $x = ${s}$: la raíz da $\\sqrt{${s + p}} = ${q - s}$, pero el lado derecho da $${s} - ${q} = ${s - q}$. No cumple.`, por: ['¿Por qué puede fallar?', 'Al elevar al cuadrado, un número y su opuesto dan lo mismo. Así aparecen valores que no cumplen la ecuación de partida.'] },
              { t: `Comprueba $x = ${r}$: $\\sqrt{${r + p}} = ${r - q}$ y $${r} - ${q} = ${r - q}$. Cumple.`, por: ['¿Por qué se comprueba en la ecuación de partida?', 'La ecuación elevada al cuadrado acepta valores de más. Solo la de partida dice cuáles sirven.'] }
            ],
            si: {
              ambas: { t: `Incluiste $x = ${s}$ sin comprobarlo. En la ecuación de partida, la raíz da $${q - s}$ y el lado derecho, $${s - q}$.`, paso: 1 },
              soloExtrana: { t: `Te quedaste con $x = ${s}$, que no cumple, y descartaste $x = ${r}$, que sí.`, paso: 1 }
            }, siSinError: 1
          }, key: `r5b${q},${r}`
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Trabajo conjunto', micro: 'frac', gen: R => {
        const a = R.int(2, 12), b = R.int(2, 12); if (a === b) return null;
        const ans = F(a * b, a + b); if (ans.d > 8) return null;
        const ctx = R.pick([['Un grifo llena un tanque', 'otro grifo lo llena', 'los dos grifos abiertos a la vez'], ['Una impresora imprime un pedido', 'otra impresora lo imprime', 'las dos impresoras juntas'], ['Ana pinta una pared', 'Luis la pinta', 'los dos trabajando juntos']]);
        const red = gcd(a * b, a + b) > 1, mn = Math.min(a, b);
        return X(NX(ans, [{ v: a + b, mis: 'inv-suma', e: 'sumar' }, { v: F(a + b, 2), mis: 'calculo', e: 'promedio' }, { v: F(a + b, a * b), mis: 'inv-suma', e: 'sinInvertir' }, { v: Math.abs(a - b), mis: 'calculo' }], { pos: true, u: 'h' }), {
          q: `${ctx[0]} en ${a} horas y ${ctx[1]} en ${b} horas. ¿En cuántas horas lo hacen ${ctx[2]}?`,
          sol: {
            v: 2, piden: 'El tiempo $t$, en horas, trabajando juntos.',
            metodo: { f: 'trabajo-conjunto', t: 'Convierte cada tiempo en la parte del trabajo que se hace en una hora. Esas partes se suman; el tiempo juntos es esa fracción invertida.' },
            pasos: [
              { t: `En $1$ hora, el primero hace $\\dfrac{1}{${a}}$ del trabajo y el segundo, $\\dfrac{1}{${b}}$.`, por: [`¿Por qué $\\dfrac{1}{${a}}$?`, `Si tarda ${a} horas en todo el trabajo, en cada hora hace una de ${a} partes iguales.`] },
              { t: `Juntos, en $1$ hora: $\\dfrac{1}{${a}} + \\dfrac{1}{${b}} = \\dfrac{${b}}{${a * b}} + \\dfrac{${a}}{${a * b}} = \\dfrac{${a + b}}{${a * b}}$ del trabajo.`, por: ['¿Por qué se suman las partes y no las horas?', 'Lo que se suma es lo que hace cada uno en la misma hora. Sumar las horas daría más tiempo, y juntos tardan menos.'] },
              { t: `El trabajo completo toma $t = 1 \\div \\dfrac{${a + b}}{${a * b}} = \\dfrac{${a * b}}{${a + b}}${red ? ' = ' + fr(ans) : ''}$ horas.`, por: ['¿Por qué se invierte la fracción?', 'Tiempo es trabajo total dividido para lo que se hace en una hora. El trabajo total es $1$, y dividir para una fracción es multiplicar por su inversa.'] }
            ],
            comp: `En $${fr(ans)}$ horas, el primero hace $${fr(F(b, a + b))}$ del trabajo y el segundo $${fr(F(a, a + b))}$: $${fr(F(b, a + b))} + ${fr(F(a, a + b))} = 1$. Además, juntos tardan menos que el más rápido, que tarda ${mn} horas.`,
            si: {
              sumar: { t: 'Sumaste las horas. Trabajando juntos se tarda menos que cualquiera de los dos solo, no más.', paso: 2 },
              promedio: { t: `Sacaste el promedio de los tiempos. Juntos tardan menos que el más rápido, que tarda ${mn} horas.`, paso: 2 },
              sinInvertir: { t: 'Esa fracción es lo que hacen juntos en una hora, no el tiempo. El tiempo es la fracción invertida.', paso: 3 }
            }, siSinError: 2
          },
          key: `r6${Math.min(a, b)},${Math.max(a, b)},${ctx[2]}`, sy: { e: `solve(Eq(1/x,Rational(1,${a})+Rational(1,${b})),x)[0]` }
        });
      } }
    ]
  };

  // ---------- 3.5 Inecuaciones ----------
  C.mt35 = {
    objetivo: ['Resolver inecuaciones lineales y dobles (también PAA)', 'Resolver inecuaciones cuadráticas y racionales con tabla de signos', 'Escribir la solución como intervalo y en la recta numérica'],
    teoria: BOARD({
      idea: '<p>Una inecuación no tiene una solución sino un conjunto de soluciones: un intervalo de la recta. Se resuelve casi como una ecuación, con UNA regla extra.</p>',
      regla: 'Regla extra: al multiplicar o dividir por un número NEGATIVO, el sentido se invierte: $-2x < 6 \\Rightarrow x > -3$. Con $\\le$ o $\\ge$ el extremo entra (corchete $[\\;]$, punto relleno); con $<$ o $>$ no entra (paréntesis, punto vacío). Cuadráticas y racionales: halla los puntos críticos, divide la recta en zonas y prueba un número de cada zona.',
      si: '<p>«Al menos», «como máximo», «no más de», presupuestos, notas mínimas para aprobar, rangos de valores permitidos.</p>',
      no: '<p>No multipliques por una expresión con $x$ (no sabes su signo). En una racional, el valor que anula el denominador NUNCA se incluye, aunque haya $\\le$.</p>',
      porque: '<p>Multiplicar por un negativo da la vuelta a la recta: $2 < 5$ pero $-2 > -5$. Un polinomio solo cambia de signo en sus raíces, así que en cada zona entre raíces tiene un solo signo.</p>'
    }),
    ej: [[0, 2], [2, 5], [3, 3]],
    errores: ['No invertir el sentido al dividir para un negativo.', 'Usar el corchete equivocado en los extremos.', 'Tomar la zona de adentro cuando era la de afuera (o al revés).', 'Incluir el valor que anula el denominador.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Inecuación lineal', tag: 'AMBOS', micro: 'ineq', gen: R => {
        const a = nz(R, -6, 6), b = R.int(-12, 12), c = R.int(-12, 12), rel = R.pick(RELS), v = F(c - b, a);
        if (v.d > 4) return null;
        const fin = a < 0 ? flipRel(rel) : rel, I = rayI(fin, v), vs = fr(v), vv = val(v);
        const pasos = [];
        if (b) pasos.push({ t: `${b > 0 ? 'Resta' : 'Suma'} $${Math.abs(b)}$ en los dos lados: $${tm(a)} ${rel.t} ${c - b}$.`, por: ['¿Se hace igual que en una ecuación?', `Sí. Sumar o restar lo mismo en los dos lados no cambia el sentido. Aquí: $${c} ${pm(-b)} = ${c - b}$.`] });
        if (a > 1) pasos.push({ t: `Divide para $${a}$: $x ${fin.t} ${vs}$. El sentido no cambia.`, por: ['¿Por qué no cambia el sentido?', `Dividir para un número positivo mantiene el orden. Aquí: $${c - b} \\div ${a} = ${vs}$.`] });
        if (a < 0) pasos.push({ t: `Divide para $${P_(a)}$ e invierte el sentido: $x ${fin.t} ${vs}$.`, por: ['¿Por qué se invierte?', `Dividir para un negativo cambia el orden: $2 < 6$, pero $-1 > -3$. Aquí: $${c - b} \\div ${P_(a)} = ${vs}$.`] });
        const iDiv = Math.max(1, pasos.length);
        pasos.push({ t: `Escribe el intervalo: $S = ${IV(I)}$.`, por: ['¿Paréntesis o corchete?', `${fin.s ? `Con $${fin.t}$, el $${vs}$ no entra: va paréntesis.` : `Con $${fin.t}$, el $${vs}$ sí entra: va corchete.`} El infinito siempre lleva paréntesis.`] });
        const tst = fin.lt ? Math.floor(vv) - 1 : Math.ceil(vv) + 1, y = a * tst + b;
        return X(NI(I, [{ v: rayI(a < 0 ? rel : flipRel(rel), v), mis: 'ineq-signo', e: a < 0 ? 'sinInvertir' : 'invirtio' }, { v: rayI(fin, F(c + b, a)), mis: 'transponer', e: b ? 'transponer' : null }, { v: rayI(strRel(fin), v), mis: 'corchete', e: 'corchete' }]), {
          q: `Resuelve: $${lf(a, b)} ${rel.t} ${c}$.`,
          sol: {
            v: 2, piden: 'Todos los valores de $x$ que cumplen la desigualdad, escritos como intervalo.',
            metodo: { f: 'inecuacion-lineal', t: 'Despeja la $x$ como en una ecuación. La única diferencia: al multiplicar o dividir para un negativo, el sentido se invierte.' },
            pasos, fig: nlFig(I, ivAlt(I)),
            comp: `Prueba un número de la solución, $x = ${tst}$: $${a} \\cdot ${P_(tst)} + ${P_(b)} = ${y}$, y $${y} ${rel.t} ${c}$ se cumple.`,
            si: {
              sinInvertir: { t: `No invertiste el sentido. Al dividir para $${P_(a)}$, que es negativo, $${rel.t}$ se vuelve $${fin.t}$.`, paso: iDiv },
              invirtio: { t: `Invertiste el sentido sin necesidad. Solo se invierte al multiplicar o dividir para un negativo, y $${a}$ es positivo.`, paso: iDiv },
              ...(b ? { transponer: { t: `${b > 0 ? 'Sumaste' : 'Restaste'} $${Math.abs(b)}$ en lugar de ${b > 0 ? 'restarlo' : 'sumarlo'}. Para quitar un número se hace la operación contraria.`, paso: 1 } } : {}),
              corchete: { t: `Cambiaste el tipo de extremo. Con $${fin.t}$, el $${vs}$ ${fin.s ? 'no entra y va paréntesis' : 'sí entra y va corchete'}.`, paso: pasos.length }
            }, siSinError: 1
          },
          key: `i1${a},${b},${c},${rel.p}`, sy: { e: `solve_univariate_inequality(${a}*x+(${b}) ${rel.p} ${c},x,relational=False)` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Inecuación doble', tag: 'AMBOS', micro: 'ineq', gen: R => {
        const a = nz(R, -5, 5), b = R.int(-9, 9), lo = R.int(-15, 5), hi = lo + R.int(3, 18), cl = R.int(0, 1) === 1, ch = R.int(0, 1) === 1;
        const u = F(lo - b, a), w = F(hi - b, a);
        if (u.d > 3 || w.d > 3) return null;
        const Lr = cl ? '\\le' : '<', Hr = ch ? '\\le' : '<';
        const I = a > 0 ? [{ a: u, b: w, ca: cl, cb: ch }] : [{ a: w, b: u, ca: ch, cb: cl }];
        const u2 = F(lo + b, a), w2 = F(hi + b, a), m = F(lo + hi - 2 * b, 2 * a);
        const pasos = [];
        if (b) pasos.push({ t: `${b > 0 ? 'Resta' : 'Suma'} $${Math.abs(b)}$ en las tres partes: $${lo - b} ${Lr} ${tm(a)} ${Hr} ${hi - b}$.`, por: ['¿Por qué en las tres partes?', `Son dos desigualdades a la vez. Lo que se hace en una parte se hace en todas: $${lo} ${pm(-b)} = ${lo - b}$ y $${hi} ${pm(-b)} = ${hi - b}$.`] });
        if (a > 1) pasos.push({ t: `Divide las tres partes para $${a}$: $${fr(u)} ${Lr} x ${Hr} ${fr(w)}$.`, por: ['¿Cambian los sentidos?', 'No. Dividir para un número positivo mantiene el orden.'] });
        if (a < 0) pasos.push({ t: `Divide las tres partes para $${P_(a)}$ e invierte los dos sentidos: $${fr(u)} ${cl ? '\\ge' : '>'} x ${ch ? '\\ge' : '>'} ${fr(w)}$.`, por: ['¿Por qué se invierten?', 'Dividir para un negativo cambia el orden: $2 < 6$, pero $-1 > -3$. Pasa en los dos sentidos a la vez.'] },
          { t: `Léelo de menor a mayor: $${fr(w)} ${Hr} x ${Lr} ${fr(u)}$.`, por: ['¿Por qué se da la vuelta?', 'Es la misma desigualdad leída al revés. Así el número menor queda a la izquierda, como en la recta.'] });
        const iDiv = Math.max(1, pasos.length);
        pasos.push({ t: `Escribe el intervalo: $S = ${IV(I)}$.`, por: ['¿Paréntesis o corchete?', 'Un extremo con $\\le$ entra y lleva corchete. Uno con $<$ no entra y lleva paréntesis.'] });
        return X(NI(I, [{ v: [{ a: I[0].a, b: I[0].b, ca: !I[0].ca, cb: !I[0].cb }], mis: 'corchete', e: 'corchete' }, { v: a > 0 ? [{ a: u2, b: w2, ca: cl, cb: ch }] : [{ a: w2, b: u2, ca: ch, cb: cl }], mis: 'transponer', e: b ? 'transponer' : null }, { v: [{ a: null, b: I[0].a, cb: I[0].ca }, { a: I[0].b, b: null, ca: I[0].cb }], mis: a < 0 ? 'ineq-signo' : 'lectura', e: 'afuera' }]), {
          q: `Resuelve: $${lo} ${Lr} ${lf(a, b)} ${Hr} ${hi}$.`,
          sol: {
            v: 2, piden: 'Todos los valores de $x$ que cumplen las dos desigualdades, como intervalo.',
            metodo: { f: 'inecuacion-lineal', t: 'Deja sola la $x$ en el centro, haciendo lo mismo en las tres partes. Si divides para un negativo, se invierten los dos sentidos.' },
            pasos, fig: nlFig(I, ivAlt(I)),
            comp: `Prueba el punto medio, $x = ${fr(m)}$: $${a} \\cdot ${M.par(fr(m))} + ${P_(b)} = ${fr(F(lo + hi, 2))}$, que está entre $${lo}$ y $${hi}$.`,
            si: {
              corchete: { t: 'Cambiaste los dos extremos. Con $\\le$ el extremo entra y lleva corchete; con $<$, no entra y lleva paréntesis.', paso: pasos.length },
              ...(b ? { transponer: { t: `${b > 0 ? 'Sumaste' : 'Restaste'} $${Math.abs(b)}$ en lugar de ${b > 0 ? 'restarlo' : 'sumarlo'}. Para quitar un número se hace la operación contraria.`, paso: 1 } } : {}),
              afuera: a < 0 ? { t: 'Tomaste lo de afuera del intervalo. Aunque se inviertan los sentidos, la $x$ sigue estando entre los dos números.', paso: iDiv } : { t: 'Tomaste lo de afuera. La $x$ está entre los dos números: una inecuación doble da un solo tramo.', paso: pasos.length }
            }, siSinError: 1
          },
          key: `i2${a},${b},${lo},${hi},${cl},${ch}`, sy: { e: `Intersection(solve_univariate_inequality(${lo} ${cl ? '<=' : '<'} ${a}*x+(${b}),x,relational=False),solve_univariate_inequality(${a}*x+(${b}) ${ch ? '<=' : '<'} ${hi},x,relational=False))` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Inecuación cuadrática', micro: 'ineq', gen: R => {
        const r1 = R.int(-8, 7), r2 = r1 + R.int(1, 9), rel = R.pick(RELS), s = !rel.s;
        const mk = (p, q, inside, c) => (inside ? [{ a: F(p), b: F(q), ca: c, cb: c }] : [{ a: null, b: F(p), cb: c }, { a: F(q), b: null, ca: c }]);
        const I = mk(r1, r2, rel.lt, s);
        const fA = r => (r === 0 ? 'x' : `(${lf(1, -r)})`), fac = r1 === 0 ? `x${fA(r2)}` : r2 === 0 ? `x${fA(r1)}` : `${fA(r1)}${fA(r2)}`;
        const pr = t => `$(${t} - ${P_(r1)})(${t} - ${P_(r2)}) = ${(t - r1) * (t - r2)}$`;
        const prueba = r2 - r1 >= 2 ? `Con $x = ${r1 + 1}$, entre los dos: ${pr(r1 + 1)}, negativo. Con $x = ${r2 + 1}$, a la derecha: ${pr(r2 + 1)}, positivo.`
          : `Con $x = ${r2 + 1}$, a la derecha: ${pr(r2 + 1)}, positivo. Con $x = ${r1 - 1}$, a la izquierda: ${pr(r1 - 1)}, positivo.`;
        return X(NI(I, [{ v: mk(r1, r2, !rel.lt, s), mis: 'ineq-cuadratica', e: 'zona' }, { v: mk(-r2, -r1, rel.lt, s), mis: 'signo', e: 'signo' }, { v: mk(r1, r2, rel.lt, !s), mis: 'corchete', e: 'corchete' }]), {
          q: `Resuelve: $${poly([1, -(r1 + r2), r1 * r2])} ${rel.t} 0$.`,
          sol: {
            v: 2, piden: 'Todos los valores de $x$ que cumplen la desigualdad, como intervalo o unión de intervalos.',
            metodo: { f: 'tabla-de-signos', t: 'Factoriza y busca dónde vale $0$. Esos puntos parten la recta en zonas; en cada zona el signo no cambia.' },
            pasos: [
              { t: `Factoriza: $${fac} ${rel.t} 0$.`, por: ['¿Cómo se factoriza?', `Busca dos números que multiplicados den $${r1 * r2}$ y sumados den $${-(r1 + r2)}$: $${P_(-r1)} \\cdot ${P_(-r2)} = ${r1 * r2}$ y $${-r1} + ${P_(-r2)} = ${-(r1 + r2)}$.`] },
              { t: `Los puntos críticos son $x = ${r1}$ y $x = ${r2}$. Parten la recta en tres zonas.`, por: ['¿Qué es un punto crítico?', 'Es donde la expresión vale $0$. Solo ahí puede cambiar de signo.'] },
              { t: `Prueba un número en cada zona: entre $${r1}$ y $${r2}$ el producto es negativo; afuera, positivo.`, por: ['¿Cómo se prueba?', prueba] },
              { t: `Piden ${rel.lt ? 'negativo' : 'positivo'}${rel.s ? '' : ' o cero'}: ${rel.lt ? 'la zona de adentro' : 'las zonas de afuera'}. $S = ${IV(I)}$.`, por: ['¿Entran los puntos críticos?', rel.s ? `No. Ahí el producto vale $0$, y $0 ${rel.t} 0$ es falso. Van con paréntesis.` : `Sí. Ahí el producto vale $0$, y $0 ${rel.t} 0$ es cierto. Van con corchete.`] }
            ],
            fig: nlFig(I, ivAlt(I)),
            estrategia: { t: 'Si no recuerdas la tabla, piensa en la gráfica.', pasos: [`$y = ${poly([1, -(r1 + r2), r1 * r2])}$ es una parábola que abre hacia arriba, porque $x^2$ va con $+$.`, `Corta el eje en $${r1}$ y $${r2}$.`, 'Entre esos puntos queda bajo el eje (negativa); afuera, encima (positiva).'], conecta: 'Son los mismos signos de la tabla del paso 3.' },
            si: {
              zona: { t: rel.lt ? 'Tomaste las zonas de afuera. Piden negativo, y el producto es negativo entre los puntos críticos.' : 'Tomaste la zona de adentro. Piden positivo, y el producto es positivo afuera de los puntos críticos.', paso: 4 },
              signo: { t: `Cambiaste los signos de los puntos críticos. De $${lf(1, -r2)} = 0$ sale $x = ${r2}$.`, paso: 2 },
              corchete: { t: rel.s ? 'Incluiste los puntos críticos. Con $<$ o $>$, el $0$ no cumple: van con paréntesis.' : 'Dejaste fuera los puntos críticos. Con $\\le$ o $\\ge$, el $0$ cumple: van con corchete.', paso: 4 }
            }, siSinError: 3
          },
          key: `i3${r1},${r2},${rel.p}`, sy: { e: `solve_univariate_inequality(${PYp([1, -(r1 + r2), r1 * r2])} ${rel.p} 0,x,relational=False)` }
        });
      } },
      { d: 3, kind: 'pasos', tipo: 'Inecuación racional', micro: 'ineq', gen: R => {
        const a = R.int(-7, 7), b = R.int(-7, 7), rel = R.pick(RELS); if (a === b) return null;
        const lo = Math.min(a, b), hi = Math.max(a, b), s = !rel.s, cl = v => v === a && s;
        const mk = (inside, cf) => (inside ? [{ a: F(lo), b: F(hi), ca: cf(lo), cb: cf(hi) }] : [{ a: null, b: F(lo), cb: cf(lo) }, { a: F(hi), b: null, ca: cf(hi) }]);
        const I = mk(rel.lt, cl);
        const fq = t => `$\\dfrac{${t} - ${P_(a)}}{${t} - ${P_(b)}} = ${fr(F(t - a, t - b))}$`;
        const prueba = `Con $x = ${hi + 1}$: ${fq(hi + 1)}, positivo.` + (hi - lo >= 2 ? ` Con $x = ${lo + 1}$: ${fq(lo + 1)}, negativo.` : ` Con $x = ${lo - 1}$: ${fq(lo - 1)}, positivo; en medio cambia.`);
        return X(NI(I, [{ v: mk(rel.lt, () => s), mis: 'dominio-frac', e: s ? 'incluyeB' : null }, { v: mk(!rel.lt, cl), mis: 'ineq-cuadratica', e: 'zona' }, { v: rayI(rel, a), mis: 'multiplica-den', e: 'multiplico' }]), {
          q: `Resuelve: $\\dfrac{${lf(1, -a)}}{${lf(1, -b)}} ${rel.t} 0$.`, kind: 'pasos',
          sol: {
            v: 2, piden: 'Todos los valores de $x$ que cumplen la desigualdad.',
            metodo: { f: 'tabla-de-signos', t: 'No multipliques por el denominador: su signo depende de $x$. Busca dónde se anulan el numerador y el denominador, y prueba el signo en cada zona.' },
            pasos: [
              { t: `El numerador vale $0$ en $x = ${a}$.`, por: ['¿Por qué buscar dónde vale $0$?', 'Una fracción solo puede cambiar de signo donde su numerador o su denominador valen $0$.'] },
              { t: `El denominador vale $0$ en $x = ${b}$. Ese valor nunca entra en la solución.`, por: ['¿Por qué nunca entra?', `Con $x = ${b}$ habría una división para $0$.`] },
              { t: `Prueba un número en cada zona: afuera de $${lo}$ y $${hi}$ la fracción es positiva; entre ellos, negativa.`, por: ['¿Cómo se prueba?', prueba] },
              { t: `Piden ${rel.lt ? 'negativo' : 'positivo'}${rel.s ? '' : ' o cero'}: ${rel.lt ? 'la zona de adentro' : 'las zonas de afuera'}. $S = ${IV(I)}$.`, por: ['¿Qué extremos entran?', rel.s ? `Ninguno. Con $${rel.t}$ el $0$ no cumple, y $${b}$ anula el denominador.` : `Solo $${a}$, donde la fracción vale $0$. El $${b}$ nunca: anula el denominador.`] }
            ],
            fig: nlFig(I, ivAlt(I)),
            estrategia: { t: 'Otra forma de ver los signos.', pasos: [`Una fracción tiene el mismo signo que el producto $(${lf(1, -a)})(${lf(1, -b)})$.`, 'Ese producto es una parábola que abre hacia arriba: negativa entre los puntos críticos y positiva afuera.', `Al final, quita $x = ${b}$.`], conecta: 'Son los mismos signos de la tabla del paso 3.' },
            si: {
              incluyeB: { t: `Incluiste $x = ${b}$, pero ahí el denominador vale $0$. Ese extremo siempre va con paréntesis.`, paso: 2 },
              zona: { t: rel.lt ? 'Tomaste las zonas de afuera. Piden negativo, y la fracción es negativa entre los puntos críticos.' : 'Tomaste la zona de adentro. Piden positivo, y la fracción es positiva afuera de los puntos críticos.', paso: 4 },
              multiplico: { t: 'Multiplicaste por el denominador como si fuera positivo. Su signo cambia según $x$, así que no sabes si invertir el sentido.', paso: 3 }
            }, siSinError: 3
          },
          key: `i4${a},${b},${rel.p}`, sy: { e: `solve_univariate_inequality((x-(${a}))/(x-(${b})) ${rel.p} 0,x,relational=False)` }
        });
      } },
      { d: 1, kind: 'concepto', tipo: 'Leer la recta numérica', tag: 'AMBOS', gen: R => {
        const a = R.int(-6, 4);
        const punto = ['¿Cómo se lee cada punto?', 'Punto relleno: ese número entra en la solución. Punto vacío: no entra.'];
        const met = { f: 'intervalos', t: 'Lo sombreado son los valores que cumplen. Un punto relleno entra ($\\le$ o $\\ge$); un punto vacío no entra ($<$ o $>$).' };
        if (R.int(0, 1) === 0) {
          const b = a + R.int(2, 6), ca = R.int(0, 1) === 1, cb = R.int(0, 1) === 1, L1 = ca ? '\\le' : '<', L2 = cb ? '\\le' : '<', I = [{ a: F(a), b: F(b), ca, cb }];
          return X(CON(R, `$${a} ${L1} x ${L2} ${b}$`, [{ t: `$${a} ${ca ? '<' : '\\le'} x ${cb ? '<' : '\\le'} ${b}$`, mis: 'corchete', e: 'puntos' }, { t: `$x ${ca ? '<' : '\\le'} ${a}$ o $x ${cb ? '>' : '\\ge'} ${b}$`, mis: 'lectura', e: 'afuera' }, { t: `$${a} ${ca ? '<' : '\\le'} x ${L2} ${b}$`, mis: 'corchete', e: 'puntos' }, { t: `$${-b} ${L2} x ${L1} ${-a}$`, mis: 'signo', e: 'signo' }]), {
            q: '¿Qué desigualdad representa el dibujo?', fig: nlFig(I, ivAlt(I)), kind: 'concepto',
            sol: {
              v: 2, tipo: 'concepto', piden: 'La desigualdad que corresponde al dibujo.', metodo: met,
              pasos: [
                { t: `El tramo sombreado va de $${a}$ a $${b}$: la $x$ está entre esos dos números.`, por: ['¿Qué indica el tramo sombreado?', 'Son todos los valores que cumplen la desigualdad.'] },
                { t: `En $${a}$ el punto está ${ca ? 'relleno: entra, va $\\le$' : 'vacío: no entra, va $<$'}. En $${b}$ está ${cb ? 'relleno: va $\\le$' : 'vacío: va $<$'}.`, por: punto }
              ],
              si: {
                puntos: { t: 'Confundiste los puntos. Relleno quiere decir que el número entra ($\\le$); vacío, que no entra ($<$).', paso: 2 },
                afuera: { t: `Tomaste lo de afuera. Lo sombreado está entre $${a}$ y $${b}$.`, paso: 1 },
                signo: { t: `Cambiaste los signos de los extremos. El dibujo marca $${a}$ y $${b}$.`, paso: 1 }
              }, siSinError: 1
            },
            key: `i5s${a},${b},${ca},${cb}`
          });
        }
        const rel = R.pick(RELS), I = rayI(rel, a), o = flipRel(rel);
        return X(CON(R, `$x ${rel.t} ${a}$`, [{ t: `$x ${strRel(rel).t} ${a}$`, mis: 'corchete', e: 'puntos' }, { t: `$x ${o.t} ${a}$`, mis: 'lectura', e: 'direccion' }, { t: `$x ${strRel(o).t} ${a}$`, e: 'direccion' }, { t: `$x = ${a}$`, e: 'igual' }]), {
          q: '¿Qué desigualdad representa el dibujo?', fig: nlFig(I, ivAlt(I)), kind: 'concepto',
          sol: {
            v: 2, tipo: 'concepto', piden: 'La desigualdad que corresponde al dibujo.', metodo: met,
            pasos: [
              { t: `La flecha sigue hacia la ${rel.lt ? 'izquierda: son los números menores' : 'derecha: son los números mayores'} que $${a}$.`, por: ['¿Hacia dónde crecen los números?', 'En la recta numérica, los números crecen hacia la derecha. A la izquierda están los menores.'] },
              { t: `En $${a}$ el punto está ${rel.s ? 'vacío: no entra' : 'relleno: entra'}. Por eso va $${rel.t}$.`, por: punto }
            ],
            si: {
              puntos: { t: 'Confundiste el punto. Relleno quiere decir que el número entra; vacío, que no entra.', paso: 2 },
              direccion: { t: `Leíste la flecha al revés. Apunta a la ${rel.lt ? 'izquierda, donde están los menores' : 'derecha, donde están los mayores'}.`, paso: 1 },
              igual: { t: `$x = ${a}$ es un solo punto. El dibujo sombrea todo un tramo.`, paso: 1 }
            }, siSinError: 1
          },
          key: `i5r${a},${rel.p}`
        });
      } },
      { d: 2, kind: 'concepto', tipo: '¿En qué paso está el error?', tag: 'AMBOS', gen: R => {
        const a = R.int(2, 6), c = nz(R, -9, 9), d = R.int(-9, 12), v = R.pick([1, null]), rel = R.pick(RELS);
        if (c === d) return null;
        const vv = F(d - c, -a), fin = flipRel(rel), use = v === 1 ? rel : fin;
        const st = [tx`-${a}x ${rel.t} ${d - c}`, tx`x ${use.t} ${fr(vv)}`, tx`S = ${IV(rayI(use, vv))}`];
        const tst = fin.lt ? Math.floor(val(vv)) - 1 : Math.ceil(val(vv)) + 1;
        const p1 = { t: `El paso 1 está bien: quitó el $${c}$ de los dos lados: $${d} - ${P_(c)} = ${d - c}$.`, por: ['¿Cambia el sentido al restar?', 'No. Sumar o restar lo mismo en los dos lados nunca cambia el sentido.'] };
        const inv = ['¿Por qué se invierte?', `Dividir para un negativo cambia el orden: $2 < 6$, pero $-1 > -3$. Aquí: $${d - c} \\div (-${a}) = ${fr(vv)}$.`];
        return X(STEPERR(R, { intro: `Un estudiante resolvió $${c} - ${a}x ${rel.t} ${d}$:`, steps: st, bad: v, mis: 'ineq-signo', why: v === 1 ? `Al dividir para $-${a}$ (negativo) el sentido se invierte: $x ${fin.t} ${fr(vv)}$.` : 'Todo es correcto: al dividir para un negativo se invirtió el sentido.' }), { key: `se35${a},${c},${d},${v},${rel.p}`,
          sol: { v: 2, tipo: 'concepto', piden: 'El primer paso del estudiante que no es válido, si hay alguno.', metodo: { f: 'inecuacion-lineal', t: 'Revisa cada paso. Sumar o restar no cambia el sentido; dividir para un negativo, sí.' },
            pasos: v === 1 ? [
              p1,
              { t: `En el paso 2 dividió para $-${a}$ y no invirtió el sentido. Lo correcto: $x ${fin.t} ${fr(vv)}$.`, por: inv }
            ] : [
              p1,
              { t: `El paso 2 divide para $-${a}$ e invierte el sentido, como debe: $x ${fin.t} ${fr(vv)}$.`, por: inv },
              { t: 'El paso 3 escribe bien el intervalo. No hay error.', por: ['¿Cómo se comprueba?', `Prueba $x = ${tst}$ en la de partida: $${c} - ${a} \\cdot ${P_(tst)} = ${c - a * tst}$, y $${c - a * tst} ${rel.t} ${d}$ se cumple.`] }
            ], siSinError: v === 1 ? 2 : 1 } });
      } },
      { d: 2, kind: 'problema', tipo: '¿Cuántos enteros cumplen?', tag: 'AMBOS', micro: 'ineq', gen: R => {
        const a = R.pick([2, 3, 4, 5, -2, -3]), b = R.int(-9, 9), lo = R.int(-20, 0), hi = lo + R.int(6, 30), cl = R.int(0, 1) === 1, ch = R.int(0, 1) === 1;
        const xs = [], cnt = (fl, fh) => { let n = 0; for (let x = -300; x <= 300; x++) { const y = a * x + b; if ((fl ? y >= lo : y > lo) && (fh ? y <= hi : y < hi)) n++; } return n; };
        for (let x = -300; x <= 300; x++) { const y = a * x + b; if ((cl ? y >= lo : y > lo) && (ch ? y <= hi : y < hi)) xs.push(x); }
        const n = xs.length; if (n < 2) return null;
        const u = F(lo - b, a), w = F(hi - b, a), Lr = cl ? '\\le' : '<', Hr = ch ? '\\le' : '<', x1 = xs[0], xn = xs[n - 1];
        const pasos = [];
        if (b) pasos.push({ t: `${b > 0 ? 'Resta' : 'Suma'} $${Math.abs(b)}$ en las tres partes: $${lo - b} ${Lr} ${tm(a)} ${Hr} ${hi - b}$.`, por: ['¿Por qué en las tres partes?', `Lo que se hace en una parte se hace en todas: $${lo} ${pm(-b)} = ${lo - b}$ y $${hi} ${pm(-b)} = ${hi - b}$.`] });
        pasos.push(a > 0 ? { t: `Divide para $${a}$: $${fr(u)} ${Lr} x ${Hr} ${fr(w)}$.`, por: ['¿Cambian los sentidos?', 'No. Dividir para un número positivo mantiene el orden.'] }
          : { t: `Divide para $${P_(a)}$, invierte los sentidos y léelo de menor a mayor: $${fr(w)} ${Hr} x ${Lr} ${fr(u)}$.`, por: ['¿Por qué se invierten?', 'Dividir para un negativo cambia el orden: $2 < 6$, pero $-1 > -3$.'] });
        pasos.push({ t: `Cuenta los enteros de ese tramo: van del $${x1}$ al $${xn}$. Son $${xn} - ${P_(x1)} + 1 = ${n}$.`, por: ['¿Por qué se suma $1$?', `Restar da los saltos entre $${x1}$ y $${xn}$. Los números son uno más que los saltos: de $1$ a $3$ hay $2$ saltos y $3$ números.`] });
        const fy = x => `$${a} \\cdot ${P_(x)} + ${P_(b)} = ${a * x + b}$`;
        return X(NX(n, [{ v: cnt(true, true), mis: 'corchete', e: 'conExtremos' }, { v: cnt(false, false), mis: 'corchete', e: 'sinExtremos' }, { v: n + 1, mis: 'calculo' }, { v: hi - lo, mis: 'lectura' }], { pos: true }), {
          q: `¿Cuántos números enteros $x$ cumplen $${lo} ${Lr} ${lf(a, b)} ${Hr} ${hi}$?`,
          sol: {
            v: 2, piden: 'Cuántos números enteros cumplen la desigualdad.',
            metodo: { f: 'inecuacion-lineal', t: 'Resuelve la inecuación doble y cuenta los enteros del intervalo, mirando si los extremos entran.' },
            pasos,
            comp: `Revisa los bordes en el enunciado. Con $x = ${x1}$: ${fy(x1)}, que cumple. Con $x = ${x1 - 1}$: ${fy(x1 - 1)}, que ya no cumple.`,
            si: {
              conExtremos: { t: 'Contaste un extremo que no entra. Con $<$, el borde queda fuera.', paso: pasos.length },
              sinExtremos: { t: 'Dejaste fuera un extremo que sí entra. Con $\\le$, el borde cuenta.', paso: pasos.length }
            }, siSinError: pasos.length
          },
          key: `i7${a},${b},${lo},${hi},${cl},${ch}`, sy: { e: `len([n for n in range(-300,301) if ${lo} ${cl ? '<=' : '<'} ${a}*n+(${b}) ${ch ? '<=' : '<'} ${hi}])` }
        });
      } }
    ]
  };

  // ---------- 3.6 Valor absoluto ----------
  C.mt36 = {
    objetivo: ['Resolver ecuaciones con valor absoluto (dos casos)', 'Resolver inecuaciones $|A| < c$ y $|A| > c$', 'Interpretar el valor absoluto como distancia'],
    teoria: BOARD({
      idea: '<p>$|A|$ es la distancia de $A$ al cero; $|x - a|$ es la distancia entre $x$ y $a$. Por eso nunca es negativo.</p>',
      regla: '$|A| = c$ ($c > 0$): $A = c$ o $A = -c$. $|A| = 0$: $A = 0$. $|A| = c$ con $c < 0$: no hay solución. $|A| < c$: $-c < A < c$ (un tramo). $|A| > c$: $A < -c$ o $A > c$ (dos tramos). Ejemplo: $|x - 2| < 3 \\Rightarrow -1 < x < 5$.',
      si: '<p>Tolerancias («la medida puede diferir de 50 en no más de 2»), distancias en la recta y desigualdades de error.</p>',
      no: '<p>No resuelvas solo el caso positivo. Si a la derecha hay una expresión con $x$, comprueba: el lado derecho debe ser $\\ge 0$.</p>',
      porque: '<p>En la recta hay exactamente dos puntos a distancia $c$ del 0: $c$ y $-c$. Los puntos a distancia menor que $c$ están entre ellos; los de distancia mayor, afuera.</p>'
    }),
    ej: [[0, 3], [1, 2], [4, 5]],
    errores: ['Resolver solo $A = c$ y olvidar $A = -c$.', 'Creer que $|x| = -3$ tiene solución.', 'Escribir $|A| > c$ como $-c < A < c$.', 'No comprobar cuando el otro lado tiene $x$.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Ecuación con valor absoluto', micro: 'abs', gen: R => {
        const a = R.pick([1, 1, 2, 3, -1, -2]), b = R.int(-9, 9), c = R.int(-4, 12);
        if (c === 0) return null;
        const met = { f: 'ecuacion-valor-absoluto', t: 'Un valor absoluto es una distancia al $0$. Si vale $c$, lo de adentro vale $c$ o $-c$: se resuelven los dos casos.' };
        if (c < 0) return X(NS([], [{ v: [F(c - b, a), F(-c - b, a)], mis: 'abs-neg', e: 'ignoroSigno' }, { v: [F(c - b, a)], mis: 'abs-neg', e: 'sinBarras' }, { v: [F(-b, a)], mis: 'calculo' }]), {
          q: `Resuelve: $|${lf(a, b)}| = ${c}$.`, kind: 'problema',
          sol: {
            v: 2, piden: 'El conjunto de todas las soluciones.',
            metodo: { f: 'ecuacion-valor-absoluto', t: 'Un valor absoluto es una distancia: nunca es negativo. Si el lado derecho es negativo, no hay solución.' },
            pasos: [
              { t: `Mira el lado derecho: $${c}$ es negativo.`, por: ['¿Qué es un valor absoluto?', 'Es la distancia de un número al $0$. Una distancia nunca es negativa.'] },
              { t: `$|${lf(a, b)}|$ nunca puede valer $${c}$. No hay solución: $S = \\varnothing$.`, por: ['¿Hace falta despejar?', 'No. Antes de plantear los casos, revisa el signo del lado derecho. Si es negativo, ya terminaste.'] }
            ],
            comp: `Prueba cualquier número, por ejemplo $x = 0$: adentro queda $${b}$, y su distancia al $0$ es $${Math.abs(b)}$. Nunca sale negativa.`,
            si: {
              ignoroSigno: { t: `Planteaste los dos casos sin mirar el signo. Como $${c}$ es negativo, ningún valor de $x$ cumple.`, paso: 1 },
              sinBarras: { t: `Resolviste $${lf(a, b)} = ${c}$ como si no hubiera barras. Pero $|${lf(a, b)}|$ nunca es negativo.`, paso: 2 }
            }, siSinError: 1
          },
          key: `v1n${a},${b},${c}`, sy: { e: `solveset(Eq(Abs(${a}*x+(${b})),${c}),x,S.Reals)`, a: 'EmptySet' }
        });
        const x1 = F(c - b, a), x2 = F(-c - b, a);
        if (x1.d > 3 || x2.d > 3) return null;
        const dsp = r => [b ? `${b > 0 ? 'Resta' : 'Suma'} $${Math.abs(b)}$ en los dos lados.` : '', a !== 1 ? `Divide para $${P_(a)}$: $${r - b} \\div ${P_(a)} = ${fr(F(r - b, a))}$.` : ''].filter(Boolean).join(' ') || 'La $x$ ya queda sola.';
        const en = x => `$${a} \\cdot ${M.par(fr(x))}${b ? ' ' + pm(b) : ''} = ${fr(add(mul(a, x), b))}$`;
        return X(NS([x1, x2], [{ v: [x1], mis: 'abs-un-caso', e: 'unCaso' }, { v: [F(c + b, a), F(-c + b, a)], mis: 'signo', e: b ? 'transponer' : null }, { v: [x1, neg(x1)], mis: 'abs-un-caso', e: 'opuesto' }], { missMis: 'abs-un-caso' }), {
          q: `Resuelve: $|${lf(a, b)}| = ${c}$.`, kind: 'problema',
          sol: {
            v: 2, piden: 'Todas las soluciones de la ecuación.', metodo: met,
            pasos: [
              { t: `Lo de adentro está a $${c}$ del $0$: vale $${c}$ o vale $-${c}$.`, por: ['¿Por qué dos casos?', `Hay dos números a distancia $${c}$ del $0$: $${c}$ y $-${c}$.`] },
              { t: `Primer caso: $${lf(a, b)} = ${c}$, así $x = ${fr(x1)}$.`, por: ['¿Cómo se despeja?', dsp(c)] },
              { t: `Segundo caso: $${lf(a, b)} = -${c}$, así $x = ${fr(x2)}$.`, por: ['¿Cómo se despeja?', dsp(-c)] },
              { t: `Responde con las dos: $S = ${SET(sortV([x1, x2]))}$.`, por: ['¿Por qué las dos?', `Cada una deja lo de adentro a distancia $${c}$ del $0$.`] }
            ],
            comp: `Reemplaza. Con $x = ${fr(x1)}$, adentro queda ${en(x1)}. Con $x = ${fr(x2)}$, queda ${en(x2)}. Los dos están a distancia $${c}$ del $0$.`,
            si: {
              unCaso: { t: `Te faltó el segundo caso: lo de adentro también puede valer $-${c}$. Eso da $x = ${fr(x2)}$.`, paso: 3 },
              ...(b ? { transponer: { t: `Pasaste el $${b}$ sin cambiarle el signo. Para quitarlo se hace la operación contraria en los dos lados.`, paso: 2 } } : {}),
              opuesto: { t: `La segunda solución no es el opuesto de la primera. Hay que resolver $${lf(a, b)} = -${c}$ aparte.`, paso: 3 }
            }, siSinError: 2
          },
          key: `v1${a},${b},${c}`, sy: { e: `solveset(Eq(Abs(${a}*x+(${b})),${c}),x,S.Reals)` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Inecuación |A| menor que c', micro: 'abs', gen: R => {
        const a = R.pick([1, 1, 2, 3, -2]), b = R.int(-9, 9), c = R.int(1, 10), cl = R.int(0, 1) === 1, Rr = cl ? '\\le' : '<';
        const u = F(-c - b, a), w = F(c - b, a), lo = a > 0 ? u : w, hi = a > 0 ? w : u;
        if (lo.d > 3 || hi.d > 3) return null;
        const I = [{ a: lo, b: hi, ca: cl, cb: cl }], m = F(-b, a);
        const pasos = [{ t: `Distancia ${cl ? 'menor o igual' : 'menor'} que $${c}$: lo de adentro está entre $-${c}$ y $${c}$. $-${c} ${Rr} ${lf(a, b)} ${Rr} ${c}$.`, por: ['¿Por qué entre?', `Los números a menos de $${c}$ del $0$ están juntos, entre $-${c}$ y $${c}$. Es un solo tramo.`] }];
        if (b) pasos.push({ t: `${b > 0 ? 'Resta' : 'Suma'} $${Math.abs(b)}$ en las tres partes: $${-c - b} ${Rr} ${tm(a)} ${Rr} ${c - b}$.`, por: ['¿De dónde salen esos números?', `$-${c} ${pm(-b)} = ${-c - b}$ y $${c} ${pm(-b)} = ${c - b}$.`] });
        if (a > 1) pasos.push({ t: `Divide las tres partes para $${a}$: $${fr(lo)} ${Rr} x ${Rr} ${fr(hi)}$.`, por: ['¿Cambian los sentidos?', 'No. Dividir para un número positivo mantiene el orden.'] });
        if (a < 0) pasos.push({ t: `Divide para $${P_(a)}$, invierte los sentidos y ordena de menor a mayor: $${fr(lo)} ${Rr} x ${Rr} ${fr(hi)}$.`, por: ['¿Por qué se invierten?', 'Dividir para un negativo cambia el orden: $2 < 6$, pero $-1 > -3$.'] });
        pasos.push({ t: `Escribe el intervalo: $S = ${IV(I)}$.`, por: ['¿Paréntesis o corchete?', cl ? 'Con $\\le$ los extremos entran: corchete.' : 'Con $<$ los extremos no entran: paréntesis.'] });
        return X(NI(I, [{ v: [{ a: null, b: lo, cb: cl }, { a: hi, b: null, ca: cl }], mis: 'abs-ineq', e: 'afuera' }, { v: [{ a: null, b: hi, cb: cl }], mis: 'abs-un-caso', e: 'unCaso' }, { v: [{ a: lo, b: hi, ca: !cl, cb: !cl }], mis: 'corchete', e: 'corchete' }]), {
          q: `Resuelve: $|${lf(a, b)}| ${Rr} ${c}$.`,
          sol: {
            v: 2, piden: 'Todos los valores de $x$ que cumplen, como intervalo.',
            metodo: { f: 'inecuacion-valor-absoluto', t: `Si un valor absoluto es ${cl ? 'menor o igual' : 'menor'} que $c$, lo de adentro está cerca del $0$. Queda entre $-c$ y $c$.` },
            pasos, fig: nlFig(I, ivAlt(I)),
            comp: `Prueba el punto medio, $x = ${fr(m)}$: adentro queda $${a} \\cdot ${M.par(fr(m))}${b ? ' ' + pm(b) : ''} = 0$. Su distancia al $0$ es $0$, menor que $${c}$.`,
            si: {
              afuera: { t: `Tomaste lo de afuera. Con $${Rr}$, lo de adentro está cerca del $0$: entre $-${c}$ y $${c}$.`, paso: 1 },
              unCaso: { t: `Resolviste solo $${lf(a, b)} ${Rr} ${c}$. También hace falta que lo de adentro no baje de $-${c}$: por eso hay dos extremos.`, paso: 1 },
              corchete: { t: cl ? 'Con $\\le$ los extremos entran y llevan corchete.' : 'Con $<$ los extremos no entran y llevan paréntesis.', paso: pasos.length }
            }, siSinError: 1
          },
          key: `v2${a},${b},${c},${cl}`, sy: { e: `solveset(Abs(${a}*x+(${b})) ${cl ? '<=' : '<'} ${c},x,S.Reals)` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Inecuación |A| mayor que c', micro: 'abs', gen: R => {
        const a = R.pick([1, 1, 2, 3, -2]), b = R.int(-9, 9), c = R.int(1, 10), cl = R.int(0, 1) === 1, G = cl ? '\\ge' : '>', Lr = cl ? '\\le' : '<';
        const u = F(-c - b, a), w = F(c - b, a), lo = a > 0 ? u : w, hi = a > 0 ? w : u;
        if (lo.d > 3 || hi.d > 3) return null;
        const I = [{ a: null, b: lo, cb: cl }, { a: hi, b: null, ca: cl }];
        const dsp = r => [b ? `${b > 0 ? 'Resta' : 'Suma'} $${Math.abs(b)}$ en los dos lados.` : '', a !== 1 ? `Divide para $${P_(a)}$${a < 0 ? ' e invierte el sentido, porque es negativo' : ''}: $${r - b} \\div ${P_(a)} = ${fr(F(r - b, a))}$.` : ''].filter(Boolean).join(' ') || 'La $x$ ya queda sola.';
        const t = Math.ceil(val(hi)) + 1, y = a * t + b;
        return X(NI(I, [{ v: [{ a: lo, b: hi, ca: cl, cb: cl }], mis: 'abs-ineq', e: 'adentro' }, { v: [{ a: hi, b: null, ca: cl }], mis: 'abs-un-caso', e: 'unCaso' }, { v: [{ a: null, b: lo, cb: !cl }, { a: hi, b: null, ca: !cl }], mis: 'corchete', e: 'corchete' }]), {
          q: `Resuelve: $|${lf(a, b)}| ${G} ${c}$.`,
          sol: {
            v: 2, piden: 'Todos los valores de $x$ que cumplen: son dos tramos.',
            metodo: { f: 'inecuacion-valor-absoluto', t: `Si un valor absoluto es ${cl ? 'mayor o igual' : 'mayor'} que $c$, lo de adentro está lejos del $0$. Queda antes de $-c$ o después de $c$.` },
            pasos: [
              { t: `Lo de adentro está lejos del $0$: $${lf(a, b)} ${G} ${c}$ o $${lf(a, b)} ${Lr} -${c}$.`, por: ['¿Por qué dos tramos?', `Los números a más de $${c}$ del $0$ están a los dos lados. Unos pasan de $${c}$; otros quedan antes de $-${c}$.`] },
              { t: `Despeja el primero: $x ${a > 0 ? G : Lr} ${fr(w)}$.`, por: ['¿Cómo se despeja?', dsp(c)] },
              { t: `Despeja el segundo: $x ${a > 0 ? Lr : G} ${fr(u)}$.`, por: ['¿Cómo se despeja?', dsp(-c)] },
              { t: `Une los dos tramos: $S = ${IV(I)}$.`, por: ['¿Qué significa $\\cup$?', 'Es la unión: la $x$ puede estar en un tramo o en el otro.'] }
            ],
            fig: nlFig(I, ivAlt(I)),
            comp: `Prueba $x = ${t}$: adentro queda $${a} \\cdot ${P_(t)}${b ? ' ' + pm(b) : ''} = ${y}$, que está a más de $${c}$ del $0$.`,
            si: {
              adentro: { t: `Tomaste lo de adentro. Con $${G}$, lo de adentro está lejos del $0$: afuera de $-${c}$ y $${c}$.`, paso: 1 },
              unCaso: { t: `Te faltó un tramo: lo de adentro también puede quedar antes de $-${c}$.`, paso: 3 },
              corchete: { t: cl ? 'Con $\\ge$ los extremos entran y llevan corchete.' : 'Con $>$ los extremos no entran y llevan paréntesis.', paso: 4 }
            }, siSinError: 2
          },
          key: `v3${a},${b},${c},${cl}`, sy: { e: `solveset(Abs(${a}*x+(${b})) ${cl ? '>=' : '>'} ${c},x,S.Reals)` }
        });
      } },
      { d: 2, kind: 'concepto', tipo: 'Valor absoluto como distancia', gen: R => {
        const m = nz(R, -8, 8), d = R.int(1, 9), w = R.int(0, 1); if (d === Math.abs(m)) return null;
        const xm = m < 0 ? `x + ${-m}` : `x - ${m}`, xp = m < 0 ? `x - ${-m}` : `x + ${m}`, rel = w === 0 ? '<' : '>';
        const I = w === 0 ? [{ a: F(m - d), b: F(m + d) }] : [{ a: null, b: F(m - d) }, { a: F(m + d), b: null }];
        return X(CON(R, `$|${xm}| ${rel} ${d}$`, [{ t: `$|${xp}| ${rel} ${d}$`, mis: 'signo', e: 'signo' }, { t: `$|${xm}| ${w === 0 ? '>' : '<'} ${d}$`, mis: 'abs-ineq', e: 'sentido' }, { t: `$|x - ${d}| ${rel} ${Math.abs(m)}$`, mis: 'lectura', e: 'cambio' }, { t: `$${xm} ${rel} ${d}$`, mis: 'abs-un-caso', e: 'sinBarras' }]), {
          q: `¿Qué expresión describe los números $x$ cuya distancia a $${m}$ es ${w === 0 ? 'menor' : 'mayor'} que $${d}$ (los del dibujo)?`, kind: 'concepto', fig: nlFig(I, ivAlt(I)),
          sol: {
            v: 2, tipo: 'concepto', piden: 'La expresión con valor absoluto que describe el dibujo.',
            metodo: { f: 'valor-absoluto', t: 'El valor absoluto de una resta mide distancias: $|x - m|$ es la distancia entre $x$ y $m$.' },
            pasos: [
              { t: `La distancia entre $x$ y $${m}$ se escribe $|x - ${M.par(String(m))}|$, o sea $|${xm}|$.`, por: ['¿Por qué una resta?', 'La distancia entre dos números es su diferencia, sin signo. Entre $7$ y $3$ hay $4$, porque $7 - 3 = 4$.'] },
              { t: `«${w === 0 ? 'Menor' : 'Mayor'} que $${d}$» se escribe $${rel} ${d}$: $|${xm}| ${rel} ${d}$.`, por: ['¿Coincide con el dibujo?', w === 0 ? `Sí: lo sombreado va de $${m - d}$ a $${m + d}$, a menos de $${d}$ de $${m}$.` : `Sí: lo sombreado está antes de $${m - d}$ y después de $${m + d}$, a más de $${d}$ de $${m}$.`] }
            ],
            si: {
              signo: { t: `$|${xp}|$ es la distancia a $${-m}$, no a $${m}$. Para la distancia a $${m}$ se resta $${m}$.`, paso: 1 },
              sentido: { t: `Cambiaste el sentido. ${w === 0 ? 'Menor' : 'Mayor'} que $${d}$ se escribe con $${rel}$.`, paso: 2 },
              cambio: { t: `Cambiaste los papeles: $${m}$ es el punto de referencia y $${d}$ es la distancia.`, paso: 1 },
              sinBarras: { t: `Sin barras, $${xm} ${rel} ${d}$ ${w === 0 ? 'acepta también números muy lejos a la izquierda' : 'deja fuera los números de la izquierda'}. La distancia necesita las barras.`, paso: 1 }
            }, siSinError: 1
          },
          key: `v4${m},${d},${w}`
        });
      } },
      { d: 3, kind: 'pasos', tipo: 'Valor absoluto igual a una expresión con x', micro: 'abs', gen: R => {
        const p = R.int(-6, 6), k = R.pick([2, 3]), x2 = R.int(-6, 6), q = p - (1 + k) * x2, x1 = F(p + q, 1 - k);
        if (!isInt(x1) || x1.n === x2 || Math.abs(q) > 20) return null;
        const ok1 = k * x1.n + q >= 0, ok2 = k * x2 + q >= 0, S_ = [x1.n, x2].filter((_, i) => [ok1, ok2][i]);
        const chk = (x, ok) => ({ t: `Comprueba: con $x = ${x}$, el lado derecho vale $${k} \\cdot ${P_(x)}${q ? ' ' + pm(q) : ''} = ${k * x + q}$. ${ok ? 'No es negativo: sirve.' : 'Es negativo: no sirve.'}`, por: ['¿Por qué se mira el lado derecho?', 'El lado izquierdo es un valor absoluto, y nunca es negativo. Si el derecho sale negativo, no pueden ser iguales.'] });
        const In = lf(1, -p), Sx = S_.slice().sort((p_, q_) => p_ - q_);
        const malo = !ok1 ? 2 : 4;
        return X(NS(S_.map(z => F(z)), [{ v: [x1, F(x2)], mis: 'raiz-extrana', e: 'sinComprobar' }, { v: [ok1 ? F(x2) : x1], mis: 'raiz-extrana', e: ok1 && ok2 ? 'falta' : 'malo' }, { v: [neg(x1), F(-x2)], mis: 'signo', e: 'signo' }], { extraMis: 'raiz-extrana' }), {
          q: `Resuelve: $|${In}| = ${lf(k, q)}$.`, kind: 'pasos',
          sol: {
            v: 2, piden: 'El conjunto de todas las soluciones, comprobando cada valor.',
            metodo: { f: 'ecuacion-valor-absoluto', t: 'Plantea los dos casos: lo de adentro tal cual y con el signo cambiado. Cada resultado se comprueba: el lado derecho no puede ser negativo.' },
            pasos: [
              { t: `Primer caso, lo de adentro tal cual: $${In} = ${lf(k, q)}$. Así $x = ${x1.n}$.`, por: ['¿Cómo se despeja?', `Pasa las $x$ a un lado y los números al otro: $${tm(1 - k)} = ${p + q}$. Divide: $${p + q} \\div ${P_(1 - k)} = ${x1.n}$.`] },
              chk(x1.n, ok1),
              { t: `Segundo caso, lo de adentro con el signo cambiado: $-(${In}) = ${lf(k, q)}$. Así $x = ${x2}$.`, por: ['¿Cómo se despeja?', `Quita el paréntesis y junta: $${tm(-(1 + k))} = ${q - p}$. Divide: $${q - p} \\div ${P_(-(1 + k))} = ${x2}$.`] },
              chk(x2, ok2),
              { t: `Responde con las que sirven: $S = ${SET(Sx.map(String))}$.`, por: ['¿Por qué no van todas?', 'Las que dejan negativo el lado derecho aparecieron al plantear los casos, pero no cumplen la ecuación de partida.'] }
            ],
            comp: Sx.length ? Sx.map(s => `Con $x = ${s}$: adentro queda $${s}${p ? ' ' + pm(-p) : ''} = ${s - p}$, a distancia $${Math.abs(s - p)}$ del $0$, y el lado derecho vale $${k * s + q}$.`).join(' ') + ' Coinciden.' : 'Ningún valor deja el lado derecho sin signo negativo, y una distancia no puede ser negativa.',
            si: {
              sinComprobar: { t: 'Incluiste un valor sin comprobarlo. Con él, el lado derecho sale negativo, y un valor absoluto nunca lo es.', paso: malo },
              falta: { t: 'Te faltó una solución: las dos cumplen la comprobación.', paso: 5 },
              malo: { t: 'Ese valor deja el lado derecho negativo, así que no cumple. Revisa la comprobación de cada caso.', paso: malo },
              signo: { t: 'Cambiaste los signos de las soluciones. Revisa el despeje de cada caso.', paso: 1 }
            }, siSinError: 1
          },
          key: `v5${p},${k},${q}`, sy: { e: `solveset(Eq(Abs(x-(${p})),${k}*x+(${q})),x,S.Reals)` }
        });
      } },
      { d: 2, kind: 'concepto', tipo: '¿En qué paso está el error?', gen: R => {
        const a = R.int(1, 3), b = nz(R, -7, 7), c = R.int(2, 9), v = R.pick([0, null]);
        const x1 = F(c - b, a), x2 = F(-c - b, a);
        if (x1.d > 1 || x2.d > 1) return null;
        const st = v === 0 ? [tx`${lf(a, b)} = ${c}`, tx`${tm(a)} = ${c - b}`, tx`S = \{${fr(x1)}\}`] : [tx`${lf(a, b)} = ${c} \ \text{o}\ ${lf(a, b)} = -${c}`, tx`x = ${fr(x1)} \ \text{o}\ x = ${fr(x2)}`, tx`S = ${SET(sortV([x1, x2]))}`];
        const comp = ['¿Cómo se comprueba?', `Con $x = ${x2.n}$, adentro queda $${a} \\cdot ${P_(x2.n)}${b ? ' ' + pm(b) : ''} = -${c}$, a distancia $${c}$ del $0$.`];
        return X(STEPERR(R, { intro: `Un estudiante resolvió $|${lf(a, b)}| = ${c}$:`, steps: st, bad: v, mis: 'abs-un-caso', why: v === 0 ? `Faltó el segundo caso, $${lf(a, b)} = -${c}$, que da $x = ${fr(x2)}$.` : 'Todo es correcto: se plantearon los dos casos.' }), { key: `se36${a},${b},${c},${v}`,
          sol: { v: 2, tipo: 'concepto', piden: 'El primer paso del estudiante que no es válido, si hay alguno.', metodo: { f: 'ecuacion-valor-absoluto', t: 'Revisa que estén los dos casos: lo de adentro vale el número o su opuesto.' },
            pasos: v === 0 ? [
              { t: `En el paso 1 planteó solo $${lf(a, b)} = ${c}$.`, por: ['¿Qué faltó?', `Lo de adentro también puede valer $-${c}$: está a la misma distancia del $0$.`] },
              { t: `Lo correcto: también $${lf(a, b)} = -${c}$, que da $x = ${x2.n}$. Así $S = ${SET(sortV([x1, x2]))}$.`, por: comp }
            ] : [
              { t: `El paso 1 plantea los dos casos: $${c}$ y $-${c}$.`, por: ['¿Por qué dos casos?', `Hay dos números a distancia $${c}$ del $0$: $${c}$ y $-${c}$.`] },
              { t: `El paso 2 despeja bien cada caso: $x = ${x1.n}$ y $x = ${x2.n}$.`, por: comp },
              { t: 'El paso 3 junta las dos soluciones. No hay error.', por: ['¿Por qué van las dos?', `Cada una deja lo de adentro a distancia $${c}$ del $0$.`] }
            ], siSinError: 1 } });
      } },
      { d: 1, kind: 'concepto', tipo: '¿Tiene solución?', gen: R => {
        const a = nz(R, -6, 6), b = R.int(1, 9), xa = a < 0 ? `x + ${-a}` : `x - ${a}`;
        return X(CON(R, `$|${xa}| = -${b}$`, [{ t: `$-|${xa}| = -${b}$`, mis: 'lectura', e: 'menosAfuera' }, { t: `$|${xa}| = 0$`, e: 'cero' }, { t: `$|${xa}| = ${b}$`, e: 'positivo' }, { t: `$|${xa}| - ${b} = 0$`, e: 'resta' }, { t: `$|-x| = ${b}$`, e: 'menosX' }]), {
          q: '¿Cuál de estas ecuaciones NO tiene solución?', kind: 'concepto',
          sol: {
            v: 2, tipo: 'concepto', piden: 'La ecuación que ningún número puede cumplir.',
            metodo: { f: 'valor-absoluto', t: 'Un valor absoluto es una distancia: es positivo o $0$, nunca negativo.' },
            pasos: [
              { t: 'Un valor absoluto nunca es negativo.', por: ['¿Por qué nunca es negativo?', 'Es la distancia de un número al $0$. El valor absoluto de $-5$ es $5$, y el de $5$ también es $5$.'] },
              { t: `Por eso $|${xa}| = -${b}$ no tiene solución: pide una distancia negativa.`, por: [`¿Y $-|${xa}| = -${b}$?`, `Esa sí tiene: multiplica los dos lados por $-1$ y queda $|${xa}| = ${b}$.`] }
            ],
            si: {
              menosAfuera: { t: `$-|${xa}| = -${b}$ sí tiene solución: multiplicando por $-1$ queda $|${xa}| = ${b}$.`, paso: 2 },
              cero: { t: `$|${xa}| = 0$ sí tiene solución: $x = ${a}$, donde lo de adentro vale $0$.`, paso: 1 },
              positivo: { t: `$|${xa}| = ${b}$ sí tiene solución: lo de adentro vale $${b}$ o $-${b}$.`, paso: 1 },
              resta: { t: `$|${xa}| - ${b} = 0$ es lo mismo que $|${xa}| = ${b}$, y sí tiene solución.`, paso: 1 },
              menosX: { t: `$|-x| = ${b}$ sí tiene solución: $x = ${b}$ o $x = -${b}$.`, paso: 1 }
            }, siSinError: 1
          },
          key: `v7${a},${b}`
        });
      } }
    ]
  };
  // =====================================================================================
  // UNIDAD 4 · Funciones (PAA)
  // =====================================================================================
  Object.assign(MIS, {
    'funcion-def': { tipo: 'conceptual', t: 'Creer que si se repite un valor de y ya no es función', exp: 'Una función no puede dar DOS salidas para la MISMA entrada: lo prohibido es repetir $x$ con distinto $y$. Que dos entradas den la misma salida está permitido.' },
    'traslacion': { tipo: 'signo', t: 'Trasladar hacia el lado contrario', exp: '$f(x - 3)$ mueve la gráfica 3 a la DERECHA y $f(x + 3)$ 3 a la izquierda (al revés de lo que parece). $f(x) + 2$ la sube 2.' },
    'composicion': { tipo: 'procedimiento', t: 'Componer en el orden equivocado', exp: '$f(g(x))$: primero se aplica $g$ y a ese resultado se le aplica $f$. En general $f(g(x)) \\ne g(f(x))$.' },
    'modelo-lineal': { tipo: 'lectura', t: 'Confundir el valor fijo con la tasa de cambio', exp: 'En $C = 15 + 2n$, el 15 es lo fijo (cuando $n = 0$) y el 2 es lo que aumenta por cada unidad (la pendiente).' }
  });
  const PTS = (xs, ys) => xs.map((x, i) => `(${x};\\ ${ys[i]})`).join(',\\ ');
  const fx = (cs, v) => cs.reduce((s, c) => s * v + c, 0);

  // ---------- 4.1 Concepto de función, notación, dominio y recorrido ----------
  C.mt41 = {
    objetivo: ['Reconocer cuándo una relación es función', 'Evaluar $f(x)$ y componer funciones', 'Hallar dominio y recorrido de funciones sencillas', 'Leer valores en una gráfica'],
    teoria: BOARD({
      idea: '<p>Una función es una máquina: a cada entrada $x$ le asigna UNA sola salida $f(x)$. El dominio son las entradas permitidas y el recorrido, las salidas que se obtienen.</p>',
      regla: 'Evaluar es reemplazar con paréntesis: si $f(x) = x^2 - 3x$, entonces $f(-2) = (-2)^2 - 3(-2) = 10$. Dominio: se excluye lo que anula un denominador y lo que deja negativo un radicando de raíz cuadrada. Composición: $f(g(x))$ aplica primero $g$ y después $f$.',
      si: '<p>Fórmulas que dependen de un dato (costo según cantidad, área según lado), tablas y gráficas que relacionan dos magnitudes.</p>',
      no: '<p>$f(x + 1)$ no es $f(x) + 1$. Una relación con la misma $x$ y dos $y$ distintas no es función (falla la prueba de la recta vertical).</p>',
      porque: '<p>Si una entrada tuviera dos salidas, $f(x)$ no tendría un valor definido. Un denominador 0 o una raíz de un número negativo no dan un número real.</p>'
    }),
    ej: [[0, 2], [1, 3], [4, 5]],
    errores: ['Olvidar los paréntesis al reemplazar un negativo: $-2^2 = -4$ ✗ en lugar de $(-2)^2 = 4$.', 'Componer en el orden equivocado.', 'Poner en el dominio un valor que anula el denominador.', 'Confundir dominio (las $x$) con recorrido (las $y$).'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Evaluar una función', micro: 'signos', gen: R => {
        const a = nz(R, -3, 4), b = R.int(-6, 6), c = R.int(-9, 9), k = nz(R, -5, 5), ans = a * k * k + b * k + c;
        return X(NX(ans, [{ v: k < 0 ? -a * k * k + b * k + c : null, mis: 'menos-cuadrado' }, { v: a * 2 * k + b * k + c, mis: 'calculo' }, { v: a * k * k - b * k + c, mis: 'signo' }, { v: (a * k) * (a * k) + b * k + c, mis: 'calculo' }]), {
          q: `Si $f(x) = ${poly([a, b, c])}$, ¿cuánto vale $f(${k})$?`,
          sol: { piden: `El valor de la función cuando $x = ${k}$.`, estrategia: 'Reemplaza cada $x$ por el número, ENTRE PARÉNTESIS.', pasos: [[tx`f(${k}) = ${a === 1 ? '' : a === -1 ? '-' : a + '\\cdot '}${P_(k)}^2 ${b ? pm(b) + '\\cdot ' + P_(k) : ''} ${c ? pm(c) : ''}`, 'reemplazar'], [tx`= ${a * k * k} ${b ? pm(b * k) : ''} ${c ? pm(c) : ''}`, ''], [tx`= ${ans}`, '']], res: tx`f(${k}) = ${ans}` },
          key: `f1${a},${b},${c},${k}`, sy: { e: `Lambda(x, ${PYp([a, b, c])})(${k})` }
        });
      } },
      { d: 2, kind: 'pasos', tipo: 'Composición de funciones', gen: R => {
        const m = nz(R, -4, 4), n = R.int(-6, 6), p = R.pick([1, 2, -1]), q = R.int(-5, 5), k = R.int(-4, 4);
        // f(x) = m x + n ; g(x) = p x^2 + q
        const g = p * k * k + q, ans = m * g + n, fk = m * k + n, wrong = p * fk * fk + q;
        if (ans === wrong) return null;
        const G = poly([p, 0, q]), Fx = lf(m, n);
        return X(NX(ans, [{ v: wrong, mis: 'composicion' }, { v: fk * g, mis: 'lectura' }, { v: fk + g, mis: 'lectura' }, { v: m * k + n + q, mis: 'calculo' }]), {
          q: `Si $f(x) = ${Fx}$ y $g(x) = ${G}$, ¿cuánto vale $f(g(${k}))$?`,
          sol: { piden: `$f(g(${k}))$: primero $g$, luego $f$.`, estrategia: 'Trabaja de adentro hacia afuera.', pasos: [[tx`g(${k}) = ${p === 1 ? '' : p === -1 ? '-' : p + '\\cdot '}${P_(k)}^2 ${q ? pm(q) : ''} = ${g}`, 'primero g'], [tx`f(${g}) = ${m === 1 ? '' : m === -1 ? '-' : m + '\\cdot '}${P_(g)} ${n ? pm(n) : ''} = ${ans}`, 'luego f']], res: tx`f(g(${k})) = ${ans}` },
          key: `f2${m},${n},${p},${q},${k}`, sy: { e: `Lambda(x, ${m}*x+(${n}))(Lambda(x, ${p}*x**2+(${q}))(${k}))` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Dominio', micro: 'frac', gen: R => {
        const a = nz(R, -7, 7), w = R.int(0, 3);
        const ex = [[tx`\sqrt{${lf(1, -a)}}`, `sqrt(x-(${a}))`, [{ a: F(a), b: null, ca: true }]], [tx`\sqrt{${lf(-1, a)}}`, `sqrt(${a}-x)`, [{ a: null, b: F(a), cb: true }]], [tx`\dfrac{${R.int(1, 9)}}{${lf(1, -a)}}`, `1/(x-(${a}))`, [{ a: null, b: F(a) }, { a: F(a), b: null }]], [tx`\dfrac{1}{\sqrt{${lf(1, -a)}}}`, `1/sqrt(x-(${a}))`, [{ a: F(a), b: null }]]][w];
        const I = ex[2], dis = [{ v: [{ a: F(-a), b: null, ca: w !== 3 }], mis: 'signo' }, { v: [{ a: null, b: null }], mis: 'dominio-frac' }];
        if (w === 0) dis.push({ v: [{ a: F(a), b: null }], mis: 'corchete' }, { v: [{ a: null, b: F(a), cb: true }], mis: 'lectura' });
        if (w === 1) dis.push({ v: [{ a: F(a), b: null, ca: true }], mis: 'ineq-signo' }, { v: [{ a: null, b: F(a) }], mis: 'corchete' });
        if (w === 2) dis.push({ v: [{ a: null, b: F(-a) }, { a: F(-a), b: null }], mis: 'signo' }, { v: [{ a: F(a), b: null }], mis: 'lectura' });
        if (w === 3) dis.push({ v: [{ a: F(a), b: null, ca: true }], mis: 'dominio-frac' }, { v: [{ a: null, b: F(a) }, { a: F(a), b: null }], mis: 'lectura' });
        return X(NI(I, dis), {
          q: `¿Cuál es el dominio de $f(x) = ${ex[0]}$?`,
          sol: { piden: 'Todos los $x$ para los que $f(x)$ es un número real.', estrategia: 'Excluye lo que anula un denominador y lo que deja negativo el radicando.', txt: w === 0 ? `Radicando $\\ge 0$: $x - ${P_(a)} \\ge 0$, o sea $x \\ge ${a}$.` : w === 1 ? `Radicando $\\ge 0$: $${a} - x \\ge 0$, o sea $x \\le ${a}$.` : w === 2 ? `El denominador no puede ser 0: $x \\ne ${a}$.` : `La raíz está en el denominador: el radicando debe ser POSITIVO (ni negativo ni 0): $x > ${a}$.`, res: tx`\text{Dom } f = ${IV(I)}`, fig: nlFig(I, ivAlt(I)) },
          key: `f3${w},${a}`, sy: { e: `continuous_domain(${ex[1]}, x, S.Reals)` }
        });
      } },
      { d: 1, kind: 'concepto', tipo: '¿Es función?', gen: R => {
        const xs = pickN(R, [-3, -2, -1, 0, 1, 2, 3, 4], 3).sort((p, q) => p - q), Y = () => R.int(-4, 6);
        const fn = () => { const ys = xs.map(Y); return `$\\{${PTS(xs, ys)}\\}$`; };
        const rep = xs[R.int(0, 2)], ysb = xs.map(Y), bad = `$\\{${PTS(xs.concat([rep]), ysb.concat([ysb[xs.indexOf(rep)] + R.int(1, 3)]))}\\}$`;
        const same = R.int(-3, 5), yf = `$\\{${PTS(xs, xs.map(() => same))}\\}$`;
        return X(CON(R, bad, [{ t: yf, mis: 'funcion-def' }, fn(), fn(), fn(), fn()]), {
          q: '¿Cuál de estas relaciones NO es una función?', kind: 'concepto',
          sol: { piden: 'La relación en la que una misma entrada tiene dos salidas.', txt: `En ${bad} la entrada $x = ${rep}$ aparece con dos valores distintos de $y$. Que varias entradas tengan la misma salida (como en ${yf}) sí está permitido.`, res: tx`x = ${rep}\ \text{tiene dos salidas}` },
          key: `f4${bad}`
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Leer una gráfica', gen: R => {
        const xs = [-4, -2, 0, 2, 4], ys = xs.map(() => R.int(-4, 4)), i = R.int(0, 4), w = R.int(0, 1);
        if (new Set(ys).size < 4) return null;
        const fig = { kind: 'cart', x: [-5, 5], y: [-5, 5], grid: true, curves: [{ pts: xs.map((x, j) => [x, ys[j]]) }], pts: xs.map((x, j) => ({ p: [x, ys[j]] })), alt: `Gráfica de f formada por segmentos que unen los puntos ${xs.map((x, j) => `(${x}, ${ys[j]})`).join(', ')}` };
        if (w === 0 || ys.filter(y => y === ys[i]).length > 1) {
          const ans = ys[i];
          return X(NX(ans, [{ v: xs[i], mis: 'lectura' }, { v: ys[Math.min(4, i + 1)], mis: 'lectura' }, { v: -ans, mis: 'signo' }]), {
            q: `En la figura está la gráfica de $f$. ¿Cuánto vale $f(${xs[i]})$?`, fig,
            sol: { piden: `La altura de la gráfica cuando $x = ${xs[i]}$.`, estrategia: `Ubica $x = ${xs[i]}$ en el eje horizontal, sube (o baja) hasta la gráfica y lee el valor de $y$.`, pasos: [[tx`x = ${xs[i]} \;\to\; \text{punto } (${xs[i]};\ ${ys[i]})`, ''], [tx`f(${xs[i]}) = ${ans}`, '']], res: tx`f(${xs[i]}) = ${ans}` },
            key: `f5a${ys.join(',')},${i}`, sy: { e: `Integer(${ys[i]})` }
          });
        }
        const ans = xs[i];
        return X(NX(ans, [{ v: ys[i], mis: 'lectura' }, { v: -ans, mis: 'signo' }, { v: xs[(i + 1) % 5], mis: 'lectura' }]), {
          q: `En la figura está la gráfica de $f$. ¿Para qué valor de $x$ se cumple $f(x) = ${ys[i]}$?`, fig,
          sol: { piden: `La entrada $x$ cuya salida es ${ys[i]}.`, estrategia: `Busca en la gráfica el punto de altura $y = ${ys[i]}$ y lee su $x$.`, pasos: [[tx`y = ${ys[i]} \;\to\; \text{punto } (${xs[i]};\ ${ys[i]})`, 'solo hay uno'], [tx`x = ${ans}`, '']], res: tx`x = ${ans}` },
          key: `f5b${ys.join(',')},${i}`, sy: { e: `Integer(${xs[i]})` }
        });
      } },
      { d: 2, kind: 'concepto', tipo: 'Recorrido', gen: R => {
        const h = R.int(-5, 5), k = R.int(-6, 6), up = R.int(0, 1) === 1;
        const f = up ? tx`(${lf(1, -h)})^2 ${k ? pm(k) : ''}` : tx`${k} - (${lf(1, -h)})^2`;
        const I = up ? [{ a: F(k), b: null, ca: true }] : [{ a: null, b: F(k), cb: true }];
        return X(NI(I, [{ v: up ? [{ a: F(h), b: null, ca: true }] : [{ a: null, b: F(h), cb: true }], mis: 'lectura' }, { v: up ? [{ a: F(k), b: null }] : [{ a: null, b: F(k) }], mis: 'corchete' }, { v: up ? [{ a: null, b: F(k), cb: true }] : [{ a: F(k), b: null, ca: true }], mis: 'signo' }]), {
          q: `¿Cuál es el recorrido de $f(x) = ${f}$?`, kind: 'concepto',
          sol: { piden: 'Todos los valores que puede tomar $f(x)$.', estrategia: 'Un cuadrado nunca es negativo: $(x - h)^2 \\ge 0$, y vale 0 en $x = h$.', txt: up ? `Como $(${lf(1, -h)})^2 \\ge 0$, entonces $f(x) \\ge ${k}$, y el valor $${k}$ sí se alcanza (en $x = ${h}$).` : `Como $(${lf(1, -h)})^2 \\ge 0$, a $${k}$ se le resta algo no negativo: $f(x) \\le ${k}$, y $${k}$ se alcanza en $x = ${h}$.`, res: tx`\text{Rec } f = ${IV(I)}` },
          key: `f6${h},${k},${up}`, sy: { e: `function_range(${up ? `(x-(${h}))**2+(${k})` : `${k}-(x-(${h}))**2`}, x, S.Reals)` }
        });
      } }
    ]
  };

  // ---------- 4.2 Gráficas y transformaciones ----------
  C.mt42 = {
    objetivo: ['Trasladar y reflejar gráficas', 'Reconocer la ecuación de una parábola por su vértice', 'Seguir un punto bajo una transformación'],
    teoria: BOARD({
      idea: '<p>Con pocas gráficas básicas ($y = x$, $y = x^2$, $y = |x|$) se obtienen muchas otras moviéndolas o reflejándolas.</p>',
      regla: '$f(x) + k$: sube $k$. $f(x) - k$: baja $k$. $f(x - h)$: se mueve $h$ a la DERECHA. $f(x + h)$: $h$ a la IZQUIERDA. $-f(x)$: se refleja en el eje $x$. $f(-x)$: se refleja en el eje $y$. Así, $y = a(x - h)^2 + k$ es una parábola con vértice $(h;\\ k)$ que abre hacia arriba si $a > 0$.',
      si: '<p>Para reconocer una gráfica sin tabular punto por punto y en las preguntas de la PAA que piden la nueva ecuación después de mover una gráfica.</p>',
      no: '<p>El movimiento horizontal va al revés del signo: $(x - 3)^2$ tiene el vértice en $x = 3$, no en $x = -3$.</p>',
      porque: '<p>En $g(x) = f(x - 3)$, la gráfica de $g$ hace en $x = 5$ lo que $f$ hacía en $x = 2$: todo ocurre 3 unidades más tarde, es decir, más a la derecha.</p>'
    }),
    ej: [[0, 2], [2, 3], [5, 4]],
    errores: ['Mover hacia el lado contrario en las traslaciones horizontales.', 'Confundir $-f(x)$ (refleja en el eje $x$) con $f(-x)$ (refleja en el eje $y$).', 'Leer el vértice de $(x + 2)^2 - 1$ como $(2;\\ -1)$.', 'Cambiar el orden de las coordenadas del vértice.'],
    preguntas: [
      { d: 1, kind: 'concepto', tipo: 'Vértice de una parábola', gen: R => {
        const a = R.pick([1, -1, 2, -2, 3]), h = nz(R, -6, 6), k = nz(R, -6, 6); if (h === k) return null;
        return X(NP([h, k], [{ v: [-h, k], mis: 'traslacion' }, { v: [k, h], mis: 'orden' }, { v: [h, -k], mis: 'signo' }], ['x', 'y']), {
          q: `¿Cuál es el vértice de la parábola $y = ${a === 1 ? '' : a === -1 ? '-' : a}(${lf(1, -h)})^2 ${pm(k)}$?`, kind: 'concepto',
          sol: { piden: 'Las coordenadas del vértice.', estrategia: 'En $y = a(x - h)^2 + k$ el vértice es $(h;\\ k)$: ojo con el signo de $h$.', pasos: [[tx`${lf(1, -h)} = x - ${P_(h)} \;\Rightarrow\; h = ${h}`, 'el número que anula el paréntesis'], [tx`k = ${k}`, '']], res: PT(F(h), F(k)) },
          key: `g1${a},${h},${k}`, sy: { e: `Tuple(solve(diff(${a}*(x-(${h}))**2+(${k}),x),x)[0], (${a}*(x-(${h}))**2+(${k})).subs(x, solve(diff(${a}*(x-(${h}))**2+(${k}),x),x)[0]))` }
        });
      } },
      { d: 2, kind: 'concepto', tipo: 'Nueva ecuación después de trasladar', gen: R => {
        const h = R.int(1, 6), k = R.int(1, 6), lr = R.sign(), ud = R.sign(), base = R.pick([['x^2', '(X)^2'], ['|x|', '|X|'], ['\\sqrt{x}', '\\sqrt{X}']]);
        if (h === k) return null;
        const ins = s => base[1].replace('X', s), ok = `$y = ${ins(lr > 0 ? `x - ${h}` : `x + ${h}`)} ${ud > 0 ? '+' : '-'} ${k}$`;
        return X(CON(R, ok, [{ t: `$y = ${ins(lr > 0 ? `x + ${h}` : `x - ${h}`)} ${ud > 0 ? '+' : '-'} ${k}$`, mis: 'traslacion' }, { t: `$y = ${ins(lr > 0 ? `x - ${k}` : `x + ${k}`)} ${ud > 0 ? '+' : '-'} ${h}$`, mis: 'orden' }, `$y = ${ins(lr > 0 ? `x - ${h}` : `x + ${h}`)} ${ud > 0 ? '-' : '+'} ${k}$`, `$y = ${ins('x')} ${lr * h + ud * k < 0 ? '-' : '+'} ${Math.abs(lr * h + ud * k) || 1}$`]), {
          q: `La gráfica de $y = ${base[0]}$ se traslada ${h} ${h === 1 ? 'unidad' : 'unidades'} hacia la ${lr > 0 ? 'derecha' : 'izquierda'} y ${k} ${k === 1 ? 'unidad' : 'unidades'} hacia ${ud > 0 ? 'arriba' : 'abajo'}. ¿Cuál es la ecuación de la nueva gráfica?`, kind: 'concepto',
          sol: { piden: 'La ecuación trasladada.', txt: `Horizontal: hacia la ${lr > 0 ? 'derecha se RESTA' : 'izquierda se SUMA'} dentro: $x ${lr > 0 ? '-' : '+'} ${h}$. Vertical: hacia ${ud > 0 ? 'arriba se suma' : 'abajo se resta'} afuera: $${ud > 0 ? '+' : '-'}\\,${k}$.`, res: ok.replace(/\$/g, '') },
          key: `g2${base[0]},${h},${k},${lr},${ud}`
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Ecuación de la parábola de la figura', gen: R => {
        const a = R.pick([1, -1, 2, -2]), h = R.int(-3, 3), k = R.int(-3, 3); if (!h && !k) return null;
        const E = (A, H, K) => `$y = ${A === 1 ? '' : A === -1 ? '-' : A}${H ? `(${lf(1, -H)})^2` : 'x^2'}${K ? ' ' + pm(K) : ''}$`;
        const fig = { kind: 'cart', x: [-6, 6], y: [-6, 6], grid: true, curves: [{ f: 'par', a, h, k }], pts: [{ p: [h, k], l: 'V' }, { p: [h + 1, k + a] }], alt: `Parábola que abre hacia ${a > 0 ? 'arriba' : 'abajo'} con vértice V en (${h}, ${k}) y que pasa por (${h + 1}, ${k + a})` };
        return X(CON(R, E(a, h, k), [{ t: E(a, -h, k), mis: 'traslacion' }, { t: E(-a, h, k), mis: 'lectura' }, { t: E(a, k, h), mis: 'orden' }, E(a, h, -k), E(2 * a, h, k)]), {
          q: 'La figura muestra una parábola con su vértice $V$ y otro punto marcado. ¿Cuál es su ecuación?', fig, kind: 'problema',
          sol: { piden: 'La ecuación $y = a(x - h)^2 + k$.', estrategia: 'Lee el vértice $(h;\\ k)$; con el otro punto calcula $a$.', pasos: [[tx`V = (${h};\ ${k})`, 'vértice'], [tx`${k + a} = a(${h + 1} - ${P_(h)})^2 ${pm(k)} \;\Rightarrow\; a = ${a}`, 'reemplazar el otro punto']], res: E(a, h, k).replace(/\$/g, '') },
          key: `g3${a},${h},${k}`
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Seguir un punto en una traslación', gen: R => {
        const a = R.int(-4, 4), b = R.int(-4, 6), h = nz(R, -5, 5), k = nz(R, -5, 5); if (h === k) return null;
        return X(NP([a + h, b + k], [{ v: [a - h, b + k], mis: 'traslacion' }, { v: [a + k, b + h], mis: 'orden' }, { v: [a - h, b - k], mis: 'signo' }], ['x', 'y']), {
          q: `El punto $(${a};\\ ${b})$ está en la gráfica de $y = f(x)$. ¿Qué punto está seguro en la gráfica de $y = f(${lf(1, -h)}) ${pm(k)}$?`, kind: 'problema',
          sol: { piden: 'El punto trasladado.', estrategia: `$f(x ${h > 0 ? '-' : '+'} ${Math.abs(h)})$ mueve ${Math.abs(h)} a la ${h > 0 ? 'derecha' : 'izquierda'}; $${pm(k)}$ mueve ${Math.abs(k)} hacia ${k > 0 ? 'arriba' : 'abajo'}.`, pasos: [[tx`x = ${a} ${pm(h)} = ${a + h}`, `así $x - ${P_(h)} = ${a}$`], [tx`y = f(${a}) ${pm(k)} = ${b} ${pm(k)} = ${b + k}`, '']], res: PT(F(a + h), F(b + k)) },
          key: `g4${a},${b},${h},${k}`, sy: { e: `Tuple(${a}+(${h}),${b}+(${k}))` }
        });
      } },
      { d: 1, kind: 'concepto', tipo: 'Reflexiones', gen: R => {
        const w = R.int(0, 3), f = R.pick([['x^2 - 3x', 'x^2'], ['\\sqrt{x}', '\\sqrt{x}'], ['2^x', '2^x'], ['x^3 + 1', 'x^3']])[0];
        const opt = ['Se refleja en el eje $x$', 'Se refleja en el eje $y$', 'Se traslada 1 unidad hacia abajo', 'Se traslada 1 unidad hacia la izquierda'];
        const q = [`y = -f(x)`, `y = f(-x)`, `y = f(x) - 1`, `y = f(x + 1)`][w];
        return X(CON(R, opt[w], opt.filter((_, i) => i !== w).map((t, i) => ({ t, mis: (w < 2 && t === opt[1 - w]) || (w > 1 && t === opt[5 - w]) ? 'lectura' : null })).concat(['No cambia']), true), {
          q: `Si $f(x) = ${f}$, ¿qué le pasa a la gráfica de $f$ al dibujar $${q}$?`, kind: 'concepto',
          sol: { piden: 'El efecto de la transformación.', txt: ['Cambiar el signo de TODA la salida voltea la gráfica de arriba abajo: reflejo en el eje $x$.', 'Cambiar el signo de la ENTRADA voltea la gráfica de izquierda a derecha: reflejo en el eje $y$.', 'Restar 1 afuera baja todos los puntos 1 unidad.', 'Sumar 1 dentro mueve la gráfica 1 unidad a la izquierda.'][w], res: tx`\text{${opt[w].replace(/\$/g, '')}}` },
          key: `g5${w},${f}`
        });
      } },
      { d: 2, kind: 'pasos', tipo: 'Recta de la figura', micro: 'pend', gen: R => {
        const x1 = R.int(-4, 0), y1 = R.int(-4, 4), dx = R.int(1, 4), dy = nz(R, -4, 4), x2 = x1 + dx, y2 = y1 + dy, k = R.int(5, 12);
        if (Math.abs(y2) > 5 || x2 > 5) return null;
        const m = F(dy, dx), b = sub(F(y1), mul(m, x1)), ans = add(mul(m, k), b);
        if (ans.d > 4) return null;
        return X(NX(ans, [{ v: add(mul(F(dx, dy), k), sub(F(y1), mul(F(dx, dy), x1))), mis: 'pendiente-inv' }, { v: add(mul(neg(m), k), add(F(y1), mul(m, x1))), mis: 'signo' }, { v: mul(m, k), mis: 'lectura' }]), {
          q: `La recta de la figura es la gráfica de una función lineal $f$. ¿Cuánto vale $f(${k})$?`, fig: { kind: 'cart', x: [-6, 6], y: [-6, 6], grid: true, lines: [{ p1: [x1, y1], p2: [x2, y2] }], pts: [{ p: [x1, y1] }, { p: [x2, y2] }], slope: { p1: [x1, y1], p2: [x2, y2] }, alt: `Recta que pasa por los puntos (${x1}, ${y1}) y (${x2}, ${y2})` },
          sol: { piden: `El valor de la función en $x = ${k}$, fuera de la figura.`, estrategia: 'Halla la pendiente con dos puntos de la recta, luego la ecuación, y reemplaza.', pasos: [[tx`m = \dfrac{${y2} - ${P_(y1)}}{${x2} - ${P_(x1)}} = ${fr(m)}`, 'pendiente'], [tx`f(x) = ${fr(m)}\,x ${b.n < 0 ? '-' : '+'} ${fr(abs(b))}`, `pasa por $(${x1};\\ ${y1})$`], [tx`f(${k}) = ${fr(ans)}`, '']], res: tx`f(${k}) = ${fr(ans)}` },
          key: `g6${x1},${y1},${dx},${dy},${k}`, sy: { e: `Rational(${dy},${dx})*(${k}-(${x1}))+(${y1})` }
        });
      } }
    ]
  };

  // ---------- 4.3 Funciones lineal y cuadrática como modelos ----------
  C.mt43 = {
    objetivo: ['Plantear un modelo lineal a partir de un enunciado o una tabla', 'Interpretar la pendiente y el valor inicial', 'Hallar el máximo o el mínimo de un modelo cuadrático'],
    teoria: BOARD({
      idea: '<p>Un modelo lineal $y = mx + b$ describe algo que cambia a ritmo constante: $b$ es el valor inicial y $m$, cuánto cambia por cada unidad. Un modelo cuadrático $y = ax^2 + bx + c$ sube y baja (o baja y sube): tiene un máximo o un mínimo en el vértice.</p>',
      regla: 'Lineal: $m = \\dfrac{y_2 - y_1}{x_2 - x_1}$ (cambio de $y$ por cada unidad de $x$). Cuadrática: el vértice está en $x = -\\dfrac{b}{2a}$; si $a < 0$ es un máximo y si $a > 0$, un mínimo. Ejemplo: $h = -5t^2 + 20t$ tiene su máximo en $t = 2$: $h = 20$.',
      si: '<p>Tarifas con cargo fijo, crecimiento constante de una población, ganancias que aumentan y después disminuyen, alturas de objetos lanzados.</p>',
      no: '<p>No confundas el cargo fijo con el costo por unidad. El máximo de una cuadrática no está donde $y = 0$, sino en el vértice (justo en medio de las raíces).</p>',
      porque: '<p>Una parábola es simétrica: el vértice está a la misma distancia de las dos raíces. Completando el cuadrado, $ax^2 + bx + c = a\\left(x + \\dfrac{b}{2a}\\right)^2 + \\ldots$, que es mínimo (o máximo) cuando el paréntesis vale 0.</p>'
    }),
    ej: [[0, 2], [1, 3], [2, 4]],
    errores: ['Confundir el cargo fijo con el costo por unidad.', 'Calcular la pendiente al revés: $\\dfrac{\\Delta x}{\\Delta y}$.', 'Dar el tiempo del máximo cuando piden la altura máxima.', 'Usar $x = \\dfrac{b}{2a}$ sin el signo menos.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Modelo lineal con cargo fijo', gen: R => {
        const ctx = R.pick([['Un gimnasio cobra una inscripción de', 'y una mensualidad de', 'meses', 'pagar en total quien se inscribe y asiste'], ['Un servicio de internet cobra una instalación de', 'y una tarifa mensual de', 'meses', 'pagar en total una familia que lo usa'], ['Un parqueadero cobra', 'por entrar y', 'horas', 'pagar quien deja su auto']]);
        const I = R.pick([10, 15, 20, 25, 30, 40, 50]), m = R.int(3, 35), n = R.int(3, 14), ans = I + m * n;
        const hora = ctx[2] === 'horas';
        return X(NX(ans, [{ v: (I + m) * n, mis: 'modelo-lineal' }, { v: I * n + m, mis: 'modelo-lineal' }, { v: m * n, mis: 'lectura' }, { v: I + m * (n - 1), mis: 'calculo' }], { pos: true }), {
          q: hora ? `Un parqueadero cobra ${I} dólares fijos por entrar y ${m} dólares por cada hora. ¿Cuánto debe pagar quien deja su auto ${n} horas?` : `${ctx[0]} ${I} dólares ${ctx[1]} ${m} dólares. ¿Cuánto debe ${ctx[3]} ${n} ${ctx[2]}?`,
          sol: { piden: 'El costo total.', estrategia: 'Costo = lo fijo + (precio por unidad) por (número de unidades).', pasos: [[tx`C(n) = ${I} + ${m}n`, 'modelo lineal'], [tx`C(${n}) = ${I} + ${m}\cdot ${n} = ${ans}`, '']], res: tx`${ans}\ \text{dólares}` },
          key: `m1${I},${m},${n},${hora}`, sy: { e: `${I}+${m}*${n}` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Modelo desde una tabla', micro: 'pend', gen: R => {
        const m = nz(R, -6, 9), b = R.int(-10, 20), x0 = R.int(0, 2), st = R.pick([1, 2]), xs = [0, 1, 2, 3].map(i => x0 + i * st), K = R.int(15, 60), ans = m * K + b;
        const tab = tx`\begin{array}{c|c|c|c|c} x & ${xs.join(' & ')} \\ \hline y & ${xs.map(x => m * x + b).join(' & ')} \end{array}`;
        return X(NX(ans, [{ v: m * K, mis: 'lectura' }, { v: (m * st) * K + b, mis: 'pendiente-inv' }, { v: m * (K - x0) + (m * x0 + b) + m, mis: 'calculo' }, { v: m * K - b, mis: 'signo' }]), {
          q: `La tabla muestra valores de una función lineal. ¿Cuánto vale $y$ cuando $x = ${K}$? $$${tab}$$`,
          sol: { piden: `El valor de $y$ para $x = ${K}$.`, estrategia: 'La pendiente es el cambio de $y$ dividido para el cambio de $x$ (no solo lo que cambia $y$ de una columna a otra).', pasos: [[tx`m = \dfrac{${m * xs[1] + b} - ${P_(m * xs[0] + b)}}{${xs[1]} - ${xs[0]}} = ${m}`, 'pendiente'], [tx`y = ${m}x ${b ? pm(b) : ''}`, x0 === 0 ? 'cuando $x = 0$, $y = ' + b + '$' : `$b = ${m * x0 + b} - ${P_(m)}\\cdot ${x0} = ${b}$`], [tx`y(${K}) = ${m}\cdot ${K} ${b ? pm(b) : ''} = ${ans}`, '']], res: String(ans) },
          key: `m2${m},${b},${x0},${st},${K}`, sy: { e: `${m}*${K}+(${b})` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Máximo de un modelo cuadrático', micro: 'cuad', gen: R => {
        if (R.int(0, 1) === 0) {
          const t = R.int(1, 5), v = 10 * t, h0 = R.pick([0, 5, 10, 15, 20, 25]), hm = h0 + 5 * t * t;
          return X(NX(hm, [{ v: t, mis: 'lectura' }, { v: h0, mis: 'lectura' }, { v: h0 + v * t, mis: 'calculo' }, { v: h0 + 10 * t * t, mis: 'formula-general' }], { pos: true, u: 'm' }), {
            q: `La altura de una piedra lanzada hacia arriba es $h(t) = -5t^2 + ${v}t${h0 ? ' + ' + h0 : ''}$ ($h$ en metros, $t$ en segundos). ¿Cuál es la altura máxima?`,
            sol: { piden: 'La altura máxima (no el tiempo).', estrategia: 'El máximo está en el vértice: $t = -\\dfrac{b}{2a}$.', pasos: [[tx`t = -\dfrac{${v}}{2\cdot(-5)} = ${t}`, 'tiempo del máximo'], [tx`h(${t}) = -5\cdot ${t}^2 + ${v}\cdot ${t}${h0 ? ' + ' + h0 : ''} = ${hm}`, 'altura en ese tiempo']], res: tx`${hm}\ \mathrm{m}` },
            key: `m3a${t},${h0}`, sy: { e: `maximum(-5*x**2+${v}*x+${h0}, x, S.Reals)` }
          });
        }
        const a = 2 * R.int(10, 60), p = a / 2, I = p * p, u = R.pick([['precio', 'dólares', 'ingreso'], ['precio', 'dólares', 'ingreso diario']]);
        return X(NX(I, [{ v: p, mis: 'lectura' }, { v: a * a, mis: 'calculo' }, { v: F(a * a, 2), mis: 'calculo' }], { pos: true }), {
          q: `Si un producto se vende a $p$ dólares, se venden $${a} - p$ unidades, así que el ingreso es $I(p) = p(${a} - p)$. ¿Cuál es el ingreso máximo posible, en dólares?`,
          sol: { piden: 'El valor máximo de $I(p)$.', estrategia: 'Las raíces son $p = 0$ y $p = ' + a + '$; por simetría el máximo está justo en medio.', pasos: [[tx`p = \dfrac{0 + ${a}}{2} = ${p}`, 'en medio de las raíces'], [tx`I(${p}) = ${p}\cdot(${a} - ${p}) = ${I}`, '']], res: tx`${I}\ \text{dólares}` },
          key: `m3b${a},${u[2]}`, sy: { e: `maximum(x*(${a}-x), x, S.Reals)` }
        });
      } },
      { d: 1, kind: 'concepto', tipo: 'Interpretar un modelo lineal', gen: R => {
        const b = R.int(5, 60), m = R.int(2, 25), ctx = R.pick([['C', 'n', 'el costo, en dólares, de imprimir $n$ camisetas'], ['V', 't', 'el valor, en dólares, de una cuenta de ahorros después de $t$ semanas'], ['L', 'd', 'el nivel de agua, en centímetros, de un tanque después de $d$ días']]), w = R.int(0, 1);
        const qv = w === 0 ? b : m, ok = w === 0 ? `El valor de $${ctx[0]}$ cuando $${ctx[1]} = 0$ (el valor inicial)` : `Lo que aumenta $${ctx[0]}$ por cada unidad de $${ctx[1]}$`;
        const other = w === 0 ? `Lo que aumenta $${ctx[0]}$ por cada unidad de $${ctx[1]}$` : `El valor de $${ctx[0]}$ cuando $${ctx[1]} = 0$ (el valor inicial)`;
        return X(CON(R, ok, [{ t: other, mis: 'modelo-lineal' }, `El valor de $${ctx[0]}$ cuando $${ctx[1]} = 1$`, `El valor máximo de $${ctx[0]}$`, `El número de unidades que hay que alcanzar`]), {
          q: `La fórmula $${ctx[0]} = ${b} + ${m}${ctx[1]}$ da ${ctx[2]}. ¿Qué representa el número $${qv}$?`, kind: 'concepto',
          sol: { piden: 'El significado del número en el contexto.', txt: `En $${ctx[0]} = ${b} + ${m}${ctx[1]}$: si $${ctx[1]} = 0$, $${ctx[0]} = ${b}$ (valor inicial); cada vez que $${ctx[1]}$ aumenta 1, $${ctx[0]}$ aumenta ${m} (la pendiente).`, res: tx`\text{${w === 0 ? 'valor inicial' : 'cambio por unidad'}}` },
          key: `m4${b},${m},${ctx[0]},${w}`
        });
      } },
      { d: 3, kind: 'pasos', tipo: 'Modelo lineal con dos datos', micro: 'pend', gen: R => {
        const y1 = R.pick([2014, 2016, 2018]), gap = R.pick([2, 4, 5]), y2 = y1 + gap, P1 = 10 * R.int(20, 80), r = R.int(1, 12) * 5, P2 = P1 + r * gap, yq = y2 + R.int(3, 10), ans = P2 + r * (yq - y2);
        return X(NX(ans, [{ v: P2 + (P2 - P1) * (yq - y2), mis: 'pendiente-inv' }, { v: P1 + r * (yq - y2), mis: 'lectura' }, { v: P2 + r * (yq - y1), mis: 'calculo' }], { pos: true }), {
          q: `Una ciudad tenía ${P1} mil habitantes en ${y1} y ${P2} mil en ${y2}. Si la población crece de forma lineal, ¿cuántos miles de habitantes tendrá en ${yq}?`,
          sol: { piden: `La población en ${yq}, en miles.`, estrategia: 'Calcula cuánto crece por año (pendiente) y avanza desde el último dato.', pasos: [[tx`m = \dfrac{${P2} - ${P1}}{${y2} - ${y1}} = \dfrac{${P2 - P1}}{${gap}} = ${r}`, 'miles por año'], [tx`${yq} - ${y2} = ${yq - y2}\ \text{años}`, ''], [tx`P = ${P2} + ${r}\cdot ${yq - y2} = ${ans}`, '']], res: tx`${ans}\ \text{mil}` },
          key: `m5${y1},${gap},${P1},${r},${yq}`, sy: { e: `${P2}+Rational(${P2 - P1},${gap})*(${yq}-${y2})` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Mínimo de una cuadrática', micro: 'cuad', gen: R => {
        const h = nz(R, -6, 6), k = R.int(-12, 10), b = -2 * h, c = h * h + k;
        return X(NX(k, [{ v: c, mis: 'lectura' }, { v: h, mis: 'lectura' }, { v: c + h * h, mis: 'signo' }, { v: -h, mis: 'formula-general' }]), {
          q: `¿Cuál es el valor mínimo de $f(x) = ${poly([1, b, c])}$?`,
          sol: { piden: 'El menor valor de $f(x)$ (la altura del vértice).', estrategia: 'El vértice está en $x = -\\dfrac{b}{2a}$; el mínimo es $f$ en ese punto.', pasos: [[tx`x = -\dfrac{${b}}{2} = ${h}`, 'abscisa del vértice'], [tx`f(${h}) = ${P_(h)}^2 ${pm(b)}\cdot ${P_(h)} ${pm(c)} = ${k}`, '']], res: tx`f_{\min} = ${k}` },
          key: `m6${h},${k}`, sy: { e: `minimum(${PYp([1, b, c])}, x, S.Reals)` }
        });
      } }
    ]
  };
  // =====================================================================================
  // UNIDAD 5 · Geometría plana (Moise y Downs: postulados, congruencia, semejanza)
  // =====================================================================================
  Object.assign(MIS, {
    'compl-supl': { tipo: 'conceptual', t: 'Confundir complementarios con suplementarios', exp: 'Complementarios: suman $90^\\circ$. Suplementarios: suman $180^\\circ$. Un par lineal (dos ángulos sobre una recta) es suplementario.' },
    'paralelas-ang': { tipo: 'conceptual', t: 'Confundir ángulos congruentes con suplementarios entre paralelas', exp: 'Entre paralelas, los correspondientes, los alternos internos y los alternos externos son CONGRUENTES; los conjugados internos SUMAN $180^\\circ$.' },
    'criterio': { tipo: 'conceptual', t: 'Creer que LLA o AAA aseguran congruencia', exp: 'Los criterios son LLL, LAL, ALA y LAA. Con LLA (el ángulo no está entre los lados) puede haber dos triángulos distintos, y con AAA solo se asegura semejanza.' },
    'proporcion-aditiva': { tipo: 'conceptual', t: 'Sumar la diferencia en lugar de multiplicar por la razón', exp: 'En figuras semejantes los lados se MULTIPLICAN por la misma razón $k$; no se les suma la misma cantidad.' }
  });
  const DG = v => tx`${v}^{\circ}`;
  const ESC = ' (La figura no está necesariamente a escala.)';
  // Dos paralelas r y s cortadas por una transversal; ángulos numerados del 1 al 8 (1–4 arriba, 5–8 abajo).
  const TR_CL = { 1: 0, 4: 0, 5: 0, 8: 0, 2: 1, 3: 1, 6: 1, 7: 1 };
  const TR_REL = [['Correspondientes', [[1, 5], [2, 6], [3, 7], [4, 8]]], ['Alternos internos', [[3, 6], [4, 5]]], ['Alternos externos', [[1, 8], [2, 7]]], ['Conjugados internos', [[3, 5], [4, 6]]], ['Opuestos por el vértice', [[1, 4], [2, 3], [5, 8], [6, 7]]], ['Par lineal', [[1, 2], [1, 3], [2, 4], [3, 4], [5, 6], [5, 7], [6, 8], [7, 8]]]];
  const TR_DEF = { 'Correspondientes': 'Ocupan la misma posición en cada cruce. Por ejemplo, los dos de arriba a la izquierda.', 'Alternos internos': 'Están entre las paralelas y a distinto lado de la transversal.', 'Alternos externos': 'Están fuera de las paralelas y a distinto lado de la transversal.', 'Conjugados internos': 'Están entre las paralelas y del mismo lado de la transversal.', 'Opuestos por el vértice': 'Están en el mismo cruce, frente a frente. No comparten ningún lado.', 'Par lineal': 'Están en el mismo cruce, uno al lado del otro. Juntos forman una línea recta.' };
  const trRel = (i, j) => { const e = TR_REL.find(r => r[1].some(([p, q]) => (p === i && q === j) || (p === j && q === i))); return e ? e[0] : null; };
  const RAD = Math.PI / 180;
  const apex = (a, b, L) => { L = L || 5; const r = L * Math.sin(b * RAD) / Math.sin((180 - a - b) * RAD); return [r * Math.cos(a * RAD), r * Math.sin(a * RAD)]; };
  function transFig(lab, alt, th) {
    th = th || 60; const u = [Math.cos(th * RAD), Math.sin(th * RAD)], k = 2 / u[1], Qx = u[0] * k, lo = Math.min(0, Qx) - 2.2, hi = Math.max(0, Qx) + 2.6;
    const pts = { _a: [lo, 2], _b: [hi, 2], _c: [lo, 0], _d: [hi, 0], Q: [Qx, 2], P: [0, 0], _t1: [-u[0] * 1.1, -u[1] * 1.1], _t2: [Qx + u[0] * 1.1, 2 + u[1] * 1.1] };
    const A = { 1: ['_t2', '_a', 'Q'], 2: ['_b', '_t2', 'Q'], 3: ['_a', 'P', 'Q'], 4: ['P', '_b', 'Q'], 5: ['Q', '_c', 'P'], 6: ['_d', 'Q', 'P'], 7: ['_c', '_t1', 'P'], 8: ['_t1', '_d', 'P'] };
    return { kind: 'geo', pts, lab: false, seg: [['_a', '_b', { line: true, p: 1 }], ['_c', '_d', { line: true, p: 1 }], ['_t1', '_t2', { line: true }]], ang: Object.keys(lab).map(k => ({ v: A[k][2], a: A[k][0], b: A[k][1], l: lab[k], r: 13, lr: 10 })), txt: [[hi + 0.3, 2.3, 'r'], [hi + 0.3, 0.3, 's']], alt };
  }
  // Triángulo con rótulos de ángulos {A: '50°'} (R = ángulo recto) y de lados {AB: '7'}.
  function triFig(nm, labA, labS, alt, c) {
    const [A, B, C] = nm, P = { [A]: [0, 0], [B]: [5, 0], [C]: c || [1.7, 3] };
    return { kind: 'geo', pts: P, h: Math.round(Math.max(220, 60 + 48 * P[C][1])), seg: [[A, B, { l: labS[A + B] }], [B, C, { l: labS[B + C] }], [C, A, { l: labS[C + A] }]], ang: Object.keys(labA).map(k => { const o = nm.filter(n => n !== k); return labA[k] === 'R' ? { v: k, a: o[0], b: o[1], right: true } : { v: k, a: o[0], b: o[1], l: labA[k] }; }), alt };
  }
  // Demostraciones en dos columnas (originales, al estilo de Moise y Downs). Razones cortas para que quepan en el celular.
  const RZ = ['Dado', 'Definición de punto medio', 'Opuestos por el vértice', 'Definición de bisectriz', 'Propiedad reflexiva', 'Alternos internos entre paralelas', 'Ángulos rectos son congruentes', 'LAL', 'ALA', 'LLL', 'LAA', 'Partes correspondientes'];
  const RZ_DEF = { 'Dado': 'Está escrito en el enunciado.', 'Definición de punto medio': 'El punto medio parte al segmento en dos partes congruentes.', 'Opuestos por el vértice': 'Dos ángulos opuestos por el vértice siempre son congruentes.', 'Definición de bisectriz': 'La bisectriz parte al ángulo en dos ángulos congruentes.', 'Propiedad reflexiva': 'Todo segmento es congruente consigo mismo. Se usa cuando dos triángulos comparten un lado.', 'Alternos internos entre paralelas': 'Entre paralelas, los ángulos alternos internos son congruentes.', 'Ángulos rectos son congruentes': 'Todos los ángulos rectos miden $90^{\\circ}$, así que son congruentes.', 'LAL': 'Dos lados y el ángulo entre ellos, congruentes, aseguran triángulos congruentes.', 'ALA': 'Dos ángulos y el lado entre ellos, congruentes, aseguran triángulos congruentes.', 'LLL': 'Tres lados congruentes aseguran triángulos congruentes.', 'LAA': 'Dos ángulos y un lado que no está entre ellos aseguran triángulos congruentes.', 'Partes correspondientes': 'Si dos triángulos son congruentes, sus partes correspondientes también lo son.' };
  const RZ_CRIT = { LAL: 'dos lados y el ángulo entre ellos', ALA: 'dos ángulos y el lado entre ellos', LLL: 'tres lados', LAA: 'dos ángulos y un lado que no está entre ellos' };
  const PROOFS = [
    { dado: tx`M\ \text{es punto medio de}\ \overline{AB}\ \text{y de}\ \overline{CD}`, dem: tx`\triangle AMC \cong \triangle BMD`, rows: [[tx`\overline{AM} \cong \overline{MB}`, 'Definición de punto medio'], [tx`\overline{CM} \cong \overline{MD}`, 'Definición de punto medio'], [tx`\angle AMC \cong \angle BMD`, 'Opuestos por el vértice'], [tx`\triangle AMC \cong \triangle BMD`, 'LAL']], bad: [tx`\overline{AM} \cong \overline{MD}`, tx`\angle AMC \cong \angle AMD`, tx`\triangle AMC \cong \triangle MBD`],
      fig: { kind: 'geo', pts: { A: [0, 2], B: [4, 0], C: [0, 0], D: [4, 2], M: [2, 1] }, lab: { M: 'n' }, seg: [['A', 'M', { t: 1 }], ['M', 'B', { t: 1 }], ['C', 'M', { t: 2 }], ['M', 'D', { t: 2 }], ['A', 'C'], ['B', 'D']], alt: 'Segmentos AB y CD que se cortan en su punto medio M, con los triángulos AMC y BMD' } },
    { dado: tx`\overline{AB} \cong \overline{AC}\ \text{y}\ \overrightarrow{AD}\ \text{biseca}\ \angle BAC`, dem: tx`\triangle ABD \cong \triangle ACD`, rows: [[tx`\overline{AB} \cong \overline{AC}`, 'Dado'], [tx`\angle BAD \cong \angle CAD`, 'Definición de bisectriz'], [tx`\overline{AD} \cong \overline{AD}`, 'Propiedad reflexiva'], [tx`\triangle ABD \cong \triangle ACD`, 'LAL']], bad: [tx`\overline{BD} \cong \overline{AD}`, tx`\angle ABD \cong \angle CAD`, tx`\triangle ABD \cong \triangle ADC`],
      fig: { kind: 'geo', pts: { A: [2, 3], B: [0, 0], C: [4, 0], D: [2, 0] }, seg: [['A', 'B', { t: 1 }], ['A', 'C', { t: 1 }], ['A', 'D'], ['B', 'D'], ['D', 'C']], ang: [{ v: 'A', a: 'B', b: 'D', r: 22 }, { v: 'A', a: 'D', b: 'C', r: 22 }], alt: 'Triángulo ABC con AB igual a AC y el segmento AD que biseca el ángulo A' } },
    { dado: tx`\overline{AB} \parallel \overline{CD}\ \text{y}\ M\ \text{es punto medio de}\ \overline{AD}`, dem: tx`\triangle ABM \cong \triangle DCM`, rows: [[tx`\angle BAM \cong \angle CDM`, 'Alternos internos entre paralelas'], [tx`\overline{AM} \cong \overline{MD}`, 'Definición de punto medio'], [tx`\angle AMB \cong \angle DMC`, 'Opuestos por el vértice'], [tx`\triangle ABM \cong \triangle DCM`, 'ALA']], bad: [tx`\angle BAM \cong \angle DCM`, tx`\overline{AB} \cong \overline{MD}`, tx`\triangle ABM \cong \triangle CDM`],
      fig: { kind: 'geo', pts: { A: [0, 2], B: [2, 2], C: [2, 0], D: [4, 0], M: [2, 1] }, lab: { M: 'e' }, seg: [['A', 'B', { p: 1 }], ['C', 'D', { p: 1 }], ['A', 'M', { t: 1 }], ['M', 'D', { t: 1 }], ['B', 'C']], alt: 'Segmentos paralelos AB y CD; los segmentos AD y BC se cortan en M, punto medio de AD' } },
    { dado: tx`\overline{CD} \perp \overline{AB}\ \text{y}\ D\ \text{es punto medio de}\ \overline{AB}`, dem: tx`\overline{CA} \cong \overline{CB}`, rows: [[tx`\angle CDA \cong \angle CDB`, 'Ángulos rectos son congruentes'], [tx`\overline{AD} \cong \overline{DB}`, 'Definición de punto medio'], [tx`\overline{CD} \cong \overline{CD}`, 'Propiedad reflexiva'], [tx`\triangle CDA \cong \triangle CDB`, 'LAL'], [tx`\overline{CA} \cong \overline{CB}`, 'Partes correspondientes']], bad: [tx`\overline{AD} \cong \overline{CD}`, tx`\angle CAD \cong \angle CDB`, tx`\triangle CDA \cong \triangle BDC`],
      fig: { kind: 'geo', pts: { A: [0, 0], B: [4, 0], D: [2, 0], C: [2, 3] }, seg: [['A', 'D', { t: 1 }], ['D', 'B', { t: 1 }], ['C', 'D'], ['C', 'A'], ['C', 'B']], ang: [{ v: 'D', a: 'B', b: 'C', right: true }], alt: 'Triángulo ABC con el segmento CD perpendicular a AB en su punto medio D' } },
    { dado: tx`\overline{AB} \cong \overline{CD}\ \text{y}\ \overline{BC} \cong \overline{DA}`, dem: tx`\angle B \cong \angle D`, rows: [[tx`\overline{AB} \cong \overline{CD}`, 'Dado'], [tx`\overline{BC} \cong \overline{DA}`, 'Dado'], [tx`\overline{AC} \cong \overline{CA}`, 'Propiedad reflexiva'], [tx`\triangle ABC \cong \triangle CDA`, 'LLL'], [tx`\angle B \cong \angle D`, 'Partes correspondientes']], bad: [tx`\overline{AB} \cong \overline{BC}`, tx`\triangle ABC \cong \triangle ACD`, tx`\angle A \cong \angle B`],
      fig: { kind: 'geo', pts: { A: [0, 0], B: [4, 0], C: [5, 2.5], D: [1, 2.5] }, seg: [['A', 'B', { t: 1 }], ['C', 'D', { t: 1 }], ['B', 'C', { t: 2 }], ['D', 'A', { t: 2 }], ['A', 'C', { d: true }]], alt: 'Cuadrilátero ABCD con lados opuestos iguales y la diagonal AC' } }
  ];
  const proofTex = (pf, hide, what) => tx`\begin{array}{|l|l|} \hline \textbf{Afirmación} & \textbf{Razón} \\ \hline ${pf.rows.map((r, i) => `${i + 1}.\\ ${i === hide && what === 's' ? '\\boxed{\\;?\\;}' : r[0]} & ${i === hide && what === 'r' ? '\\boxed{\\;?\\;}' : `\\text{${r[1]}}`}`).join(' \\\\ \\hline ')} \\ \hline \end{array}`;

  // ---------- 5.1 Punto, recta y distancia ----------
  C.mt51 = {
    objetivo: ['Usar el postulado de la regla para medir distancias', 'Usar «estar entre» y la adición de segmentos', 'Reconocer los postulados de punto, recta y plano'],
    teoria: BOARD({
      idea: '<p>La geometría de Moise y Downs empieza con pocas ideas aceptadas sin demostrar (postulados). Una de ellas: los puntos de una recta se pueden numerar como una regla.</p>',
      regla: 'Postulado de la regla: si $P$ y $Q$ tienen coordenadas $p$ y $q$, entonces $PQ = |p - q|$. Si $B$ está entre $A$ y $C$, entonces $AB + BC = AC$. $M$ es punto medio de $\\overline{AB}$ si está entre $A$ y $B$ y $AM = MB$; su coordenada es $\\dfrac{a + b}{2}$. Por dos puntos distintos pasa exactamente una recta.',
      si: '<p>Cuando hay puntos alineados con longitudes expresadas con $x$, o coordenadas en una recta numérica.</p>',
      no: '<p>Una distancia nunca es negativa: por eso lleva valor absoluto. «Estar entre» exige que los tres puntos estén en la misma recta.</p>',
      porque: '<p>Restar coordenadas mide cuántas unidades hay de un punto al otro; el valor absoluto quita el signo que depende del orden.</p>'
    }),
    ej: [[0, 2], [2, 3], [4, 5]],
    errores: ['Restar coordenadas sin valor absoluto y obtener una distancia negativa.', 'Usar $AB = BC$ cuando solo se sabe que $B$ está entre $A$ y $C$.', 'Dar $x$ cuando piden una longitud.', 'Calcular el punto medio como $\\dfrac{b - a}{2}$.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Distancia con coordenadas', micro: 'signos', gen: R => {
        const a = R.int(-9, 6), b = a + R.int(2, 12), sw = R.int(0, 1) === 1, P = sw ? b : a, Q = sw ? a : b, ans = b - a;
        const mixto = a < 0 && b > 0, dif = P - Q;
        return X(NX(ans, [{ v: Math.abs(a + b), mis: 'signo', e: a && b ? 'signo' : null }, { v: Math.abs(Math.abs(a) - Math.abs(b)), mis: 'calculo' }, { v: ans + 1, mis: 'calculo', e: 'contarPuntos' }], { pos: true }), {
          q: `En una recta, al punto $P$ le corresponde la coordenada $${P}$ y al punto $Q$, la coordenada $${Q}$. ¿Cuánto mide $PQ$?`,
          fig: { kind: 'nl', min: a - 2, max: b + 2, step: b - a > 12 ? 2 : 1, pts: [{ x: P, l: 'P' }, { x: Q, l: 'Q' }], alt: `Recta numérica con P en ${P} y Q en ${Q}` },
          sol: {
            v: 2, piden: 'La distancia $PQ$: cuántas unidades hay de $P$ a $Q$.',
            metodo: { f: 'postulado-regla', t: 'Numera la recta como una regla. La distancia entre dos puntos es la resta de sus coordenadas, sin signo.' },
            pasos: [
              { t: `Escribe la distancia: $PQ = |${P} - ${P_(Q)}|$.`, por: ['¿Qué hacen las barras $|\\ |$?', 'Son el valor absoluto: quitan el signo. Así la distancia sale positiva, restes en el orden que restes.'] },
              { t: `Resta: $${P} - ${P_(Q)} = ${dif}$.`, por: Q < 0 ? ['¿Por qué restar un negativo suma?', `Restar $${Q}$ es lo mismo que sumar $${-Q}$: $${P} + ${-Q} = ${dif}$.`] : ['¿Por qué se resta?', 'La resta dice cuántas unidades separan las dos coordenadas en la recta.'] },
              dif < 0
                ? { t: `Quita el signo: $PQ = ${ans}$.`, por: ['¿Por qué se quita el signo?', 'Salió negativo solo por el orden de la resta. Una distancia nunca es negativa.'] }
                : { t: `Ya es positivo: $PQ = ${ans}$.`, por: ['¿Y si hubiera salido negativo?', 'Se quita el signo. Una distancia nunca es negativa.'] }
            ],
            comp: mixto ? `Cuenta en la recta: del $${a}$ al $0$ hay $${-a}$, y del $0$ al $${b}$ hay $${b}$. En total, $${-a} + ${b} = ${ans}$.` : `Cuenta los saltos en la recta, de $${a}$ a $${b}$: son $${ans}$.`,
            si: {
              signo: { t: mixto ? `Restaste un negativo como si fuera positivo. Restar un negativo suma: $${b} - ${P_(a)} = ${b} + ${-a} = ${ans}$.` : `Sumaste las coordenadas. La distancia es su resta: $${b} - ${P_(a)} = ${ans}$.`, paso: 2 },
              contarPuntos: { t: 'Contaste las marcas de la recta, incluidas las de $P$ y $Q$. La distancia cuenta los saltos, que son uno menos.', paso: 2 }
            }, siSinError: 2
          },
          key: `d1${P},${Q}`, sy: { e: `Abs(${P}-(${Q}))` }
        });
      } },
      { d: 1, kind: 'problema', tipo: 'Coordenada del punto medio', gen: R => {
        const a = R.int(-12, 6), b = a + R.int(2, 15), ans = F(a + b, 2);
        const m = num(val(ans)), mP = val(ans) < 0 ? `(${m})` : m, h = num((b - a) / 2);
        return X(NX(ans, [{ v: F(b - a, 2), mis: 'lectura', e: a ? 'mitadDist' : null }, { v: a + b, mis: 'calculo', e: a + b ? 'sinDividir' : null }, { v: add(ans, 1), mis: 'calculo' }], { dec: true }), {
          q: `En una recta, $A$ tiene coordenada $${a}$ y $B$ tiene coordenada $${b}$. ¿Qué coordenada tiene el punto medio $M$ de $\\overline{AB}$?`,
          sol: {
            v: 2, piden: 'La coordenada de $M$, el punto que está justo en la mitad de $\\overline{AB}$.',
            metodo: { f: 'punto-medio', t: 'La coordenada del punto medio es el promedio de las coordenadas de los extremos.' },
            pasos: [
              { t: `Suma las coordenadas de los extremos: $${a} + ${P_(b)} = ${a + b}$.`, por: ['¿Por qué se suman?', 'Para promediar dos números se suman y se divide para 2. El promedio queda justo entre los dos.'] },
              { t: `Divide para 2: $${a + b} \\div 2 = ${m}$.`, por: ['¿Por qué para 2?', 'Son dos extremos. Dividir la suma para 2 reparte el total en partes iguales.'] }
            ],
            comp: `$M$ debe quedar a igual distancia de $A$ y de $B$: $${m} - ${P_(a)} = ${h}$ y $${b} - ${mP} = ${h}$.`,
            si: {
              mitadDist: { t: `Dividiste la distancia $AB$ para 2. Eso da cuánto mide cada mitad, no dónde está $M$. La coordenada sale de promediar $${a}$ y $${b}$.`, paso: 1 },
              sinDividir: { t: 'Sumaste las coordenadas, pero no dividiste para 2. Sin dividir no es un promedio.', paso: 2 }
            }, siSinError: 2
          },
          key: `d2${a},${b}`, sy: { e: `Rational(${a}+(${b}),2)` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Adición de segmentos', gen: R => {
        const x0 = R.int(2, 9), p = R.int(1, 4), r = R.int(1, 4), q = R.int(-3, 6), s = R.int(-3, 6), AB = p * x0 + q, BC = r * x0 + s, T = AB + BC, w = R.int(0, 1);
        if (AB < 2 || BC < 2) return null;
        const ans = w ? AB : x0, k = p + r, cs = q + s, U = T - cs;
        const pasos = [
          { t: `$B$ está entre $A$ y $C$, así que $AB + BC = AC$: $(${lf(p, q)}) + (${lf(r, s)}) = ${T}$.`, por: ['¿Por qué se suman las dos partes?', 'Ir de $A$ a $C$ es ir de $A$ a $B$ y luego de $B$ a $C$. Las dos partes juntas forman el segmento entero.'] },
          { t: `Junta los términos semejantes: $${tm(k)}${cs ? ' ' + pm(cs) : ''} = ${T}$.`, por: ['¿Qué se junta con qué?', `Las $x$ con las $x$: $${p} + ${r} = ${k}$. Los números solos aparte: $${q} + ${P_(s)} = ${cs}$.`] },
          { t: cs ? `Despeja: $${tm(k)} = ${T} ${pm(-cs)} = ${U}$, y $x = ${U} \\div ${k} = ${x0}$.` : `Despeja: $x = ${T} \\div ${k} = ${x0}$.`, por: ['¿Por qué se puede pasar al otro lado?', `Una ecuación es una balanza: si haces lo mismo en los dos lados, sigue en equilibrio. ${cs ? 'Primero se quita el número solo; después se divide.' : 'Por eso se dividen los dos lados para el mismo número.'}`] },
          ...(w ? [{ t: `Responde lo que piden: $AB = ${p === 1 ? '' : p + ' \\cdot '}${x0}${q ? ' ' + pm(q) : ''} = ${AB}$.`, por: ['¿Por qué no se responde con $x$?', 'Piden la longitud de $\\overline{AB}$, no $x$. Reemplaza $x$ en la expresión de $AB$.'] }] : [])
        ];
        const fin = w ? 4 : 3;
        return X(NX(ans, w ? [{ v: x0, mis: 'lectura', e: 'darX' }, { v: BC, mis: 'lectura', e: 'otroSeg' }, { v: T, mis: 'lectura', e: 'total' }] : [{ v: AB, mis: 'lectura', e: 'darAB' }, { v: F(T - q + s, p + r), mis: 'signo', e: s ? 'signoConst' : null }, { v: F(T, p + r), mis: 'calculo', e: cs ? 'sinConst' : null }], { pos: true }), {
          q: `Los puntos $A$, $B$ y $C$ están en una recta y $B$ está entre $A$ y $C$. Si $AB = ${lf(p, q)}$, $BC = ${lf(r, s)}$ y $AC = ${T}$, ¿cuánto ${w ? 'mide $AB$' : 'vale $x$'}?`,
          fig: { kind: 'geo', pts: { A: [0, 0], B: [AB, 0], C: [T, 0] }, h: 110, seg: [['A', 'B', { l: lf(p, q) }], ['B', 'C', { l: lf(r, s) }]], txt: [[T / 2, -T * 0.12, `AC = ${T}`]], dotsOn: true, alt: `Puntos A, B y C alineados; AB = ${lf(p, q)}, BC = ${lf(r, s)} y AC = ${T}` },
          sol: {
            v: 2, piden: w ? 'La longitud de $\\overline{AB}$.' : 'El valor de $x$.',
            metodo: { f: 'adicion-segmentos', t: 'Si un punto está entre otros dos, las dos partes suman el segmento entero. Eso da una ecuación.' },
            pasos,
            comp: `Reemplaza $x = ${x0}$ en el enunciado: $AB = ${AB}$ y $BC = ${BC}$. Suman $${AB} + ${BC} = ${T}$, igual que $AC$.`,
            si: w ? {
              darX: { t: `Te quedaste en $x = ${x0}$. Piden $AB$: reemplaza $x$ en $${lf(p, q)}$.`, paso: 4 },
              otroSeg: { t: `Calculaste $BC$. Piden $AB$, que es $${lf(p, q)}$.`, paso: 4 },
              total: { t: `$${T}$ es $AC$, el segmento entero. $AB$ es solo una parte.`, paso: 4 }
            } : {
              darAB: { t: `Calculaste $AB$. Piden $x$, que es $${x0}$.`, paso: 3 },
              signoConst: { t: `Cambiaste mal un signo al despejar. Los dos números solos se quitan de $${T}$: $${T} ${pm(-cs)} = ${U}$.`, paso: 3 },
              sinConst: { t: `Dividiste $${T}$ para $${k}$ sin quitar antes los números solos. Primero se despejan los números; después se divide.`, paso: 3 }
            }, siSinError: fin
          },
          key: `d3${x0},${p},${q},${r},${s},${w}`, sy: { e: w ? `(lambda v: ${p}*v+(${q}))(solve(Eq(${p}*x+(${q})+${r}*x+(${s}),${T}),x)[0])` : `solve(Eq(${p}*x+(${q})+${r}*x+(${s}),${T}),x)[0]` }
        });
      } },
      { d: 1, kind: 'concepto', tipo: 'Postulados y definiciones', gen: CV([
        { q: 'Si $B$ está entre $A$ y $C$, ¿qué se cumple siempre?', ok: '$AB + BC = AC$', wr: [{ t: '$AB = BC$', mis: 'lectura', e: 'puntoMedio' }, { t: '$AB + AC = BC$', e: 'orden' }, { t: '$AC < AB$', e: 'menor' }, '$AB \\cdot BC = AC$'],
          s: { v: 2, tipo: 'concepto', piden: 'La igualdad que siempre se cumple cuando $B$ está entre $A$ y $C$.',
            metodo: { f: 'adicion-segmentos', t: 'Si un punto está entre otros dos, las dos partes suman el segmento entero.' },
            pasos: [
              { t: '«$B$ está entre $A$ y $C$» quiere decir que $B$ queda en el camino recto de $A$ a $C$.', por: ['¿Qué exige «estar entre»?', 'Que los tres puntos estén en una misma recta y que $B$ quede en medio de los otros dos.'] },
              { t: 'Por eso $\\overline{AC}$ se parte en dos: $AB + BC = AC$.', por: ['¿Por qué se suman?', 'Recorrer de $A$ a $B$ y luego de $B$ a $C$ es recorrer todo $\\overline{AC}$.'] }
            ],
            si: {
              puntoMedio: { t: '$AB = BC$ solo pasa si $B$ es el punto medio. «Estar entre» no exige partes iguales.', paso: 2 },
              orden: { t: 'Esa suma pondría a $A$ en medio de $B$ y $C$. Aquí el que está en medio es $B$.', paso: 1 },
              menor: { t: '$AC$ es el segmento entero y $AB$ es una parte. El entero mide más: $AC > AB$.', paso: 2 }
            }, siSinError: 2 }, k: 'po1' },
        { q: 'Por dos puntos distintos pasa(n)…', ok: 'exactamente una recta', wr: [{ t: 'infinitas rectas', e: 'unPunto' }, 'exactamente dos rectas', 'ninguna recta', 'a lo más un plano'],
          s: { v: 2, tipo: 'concepto', piden: 'Cuántas rectas pasan por dos puntos distintos.',
            metodo: { f: 'postulados-basicos', t: 'Postulado de la recta: dos puntos distintos determinan una sola recta.' },
            pasos: [
              { t: 'Por un solo punto pasan infinitas rectas, en todas las direcciones.', por: ['¿Qué cambia con un segundo punto?', 'La recta ya no puede girar: tiene que pasar también por el otro punto.'] },
              { t: 'Con dos puntos distintos, la recta queda fija: es exactamente una.', por: ['¿Por qué no dos rectas?', 'Es un postulado: se acepta sin demostrar. Con una regla, por dos puntos solo puedes trazar una línea recta.'] }
            ],
            si: { unPunto: { t: 'Infinitas rectas pasan por un solo punto. Con dos puntos distintos, la recta queda fija.', paso: 1 } }, siSinError: 2 }, k: 'po2' },
        { q: 'Si dos rectas distintas se cortan, su intersección es…', ok: 'exactamente un punto', wr: [{ t: 'dos puntos', e: 'dos' }, { t: 'infinitos puntos', e: 'misma' }, 'un segmento', { t: 'una recta', e: 'misma' }],
          s: { v: 2, tipo: 'concepto', piden: 'Qué tienen en común dos rectas distintas que se cortan.',
            metodo: { f: 'postulados-basicos', t: 'Se usa el postulado de la recta: por dos puntos distintos pasa una sola recta.' },
            pasos: [
              { t: 'Supón que las rectas tuvieran dos puntos en común.', por: ['¿Por qué suponer eso?', 'Para ver qué pasaría. Si se llega a algo imposible, la suposición era falsa.'] },
              { t: 'Por esos dos puntos pasa una sola recta. Entonces las dos rectas serían la misma.', por: ['¿Qué postulado se usa?', 'Por dos puntos distintos pasa exactamente una recta.'] },
              { t: 'Pero las rectas son distintas. Por eso comparten exactamente un punto.', por: ['¿Por qué no ninguno?', 'El enunciado dice que se cortan: tienen al menos un punto en común.'] }
            ],
            si: {
              dos: { t: 'Si compartieran dos puntos, serían la misma recta. Dos rectas distintas se cortan en un solo punto.', paso: 2 },
              misma: { t: 'Eso pasa solo si las dos rectas son la misma. El enunciado dice que son distintas.', paso: 3 }
            }, siSinError: 3 }, k: 'po3' },
        { q: 'Tres puntos que no están en una misma recta determinan…', ok: 'exactamente un plano', wr: [{ t: 'una recta', e: 'recta' }, { t: 'infinitos planos', e: 'colineales' }, 'dos planos', 'ningún plano'],
          s: { v: 2, tipo: 'concepto', piden: 'Cuántos planos pasan por tres puntos que no están en una misma recta.',
            metodo: { f: 'postulados-basicos', t: 'Postulado del plano: tres puntos que no están en una misma recta determinan un solo plano.' },
            pasos: [
              { t: 'Los tres puntos no están en una recta: forman un triángulo.', por: ['¿Por qué importa que no estén en una recta?', 'Si estuvieran en una recta, un plano podría girar alrededor de ella. Habría infinitos planos.'] },
              { t: 'Ese triángulo queda apoyado en un solo plano.', por: ['¿Cómo se ve esto en la vida real?', 'Un trípode tiene tres patas y nunca cojea. Sus tres puntos de apoyo fijan un solo plano: el piso.'] }
            ],
            si: {
              recta: { t: 'Los tres puntos no están en una misma recta, así que no determinan una recta.', paso: 1 },
              colineales: { t: 'Infinitos planos pasan por tres puntos solo si están en una recta. Aquí no lo están.', paso: 1 }
            }, siSinError: 2 }, k: 'po4' },
        { q: 'La distancia entre dos puntos distintos es…', ok: 'un número positivo', wr: [{ t: 'un número que puede ser negativo', mis: 'abs-neg', e: 'negativa' }, { t: 'siempre un número entero', e: 'entero' }, { t: 'cero', e: 'cero' }, 'la suma de sus coordenadas'],
          s: { v: 2, tipo: 'concepto', piden: 'Qué tipo de número es una distancia entre dos puntos distintos.',
            metodo: { f: 'postulado-regla', t: 'Postulado de la distancia: a cada par de puntos distintos le corresponde un número positivo.' },
            pasos: [
              { t: 'La distancia dice cuántas unidades hay de un punto al otro.', por: ['¿Por qué no puede ser negativa?', 'Contar unidades nunca da un número negativo. Por eso la fórmula lleva valor absoluto: $PQ = |p - q|$.'] },
              { t: 'Si los puntos son distintos, hay separación: la distancia es positiva.', por: ['¿Cuándo sería cero?', 'Solo si los dos puntos fueran el mismo punto.'] }
            ],
            si: {
              negativa: { t: 'Restar coordenadas puede dar un negativo, pero la distancia es ese número sin signo.', paso: 1 },
              entero: { t: 'Una distancia también puede tener decimales. Por ejemplo, de $0$ a $2{,}5$ hay $2{,}5$ unidades.', paso: 1 },
              cero: { t: 'La distancia es cero solo de un punto a sí mismo. Aquí los puntos son distintos.', paso: 2 }
            }, siSinError: 2 }, k: 'po5' },
        { q: 'Si $M$ es el punto medio de $\\overline{AB}$, ¿cuál afirmación es FALSA?', ok: '$AM = 2\\,AB$', wr: [{ t: '$AM = MB$', e: 'verdadera' }, { t: '$AB = 2\\,AM$', e: 'verdadera' }, { t: '$M$ está entre $A$ y $B$', e: 'verdadera' }, { t: '$AM + MB = AB$', e: 'verdadera' }],
          s: { v: 2, tipo: 'concepto', piden: 'La única afirmación FALSA sobre el punto medio.',
            metodo: { f: 'punto-medio', t: 'El punto medio parte al segmento en dos mitades iguales.' },
            pasos: [
              { t: '$M$ parte a $\\overline{AB}$ en dos mitades iguales: $AM = MB$.', por: ['¿Qué es el punto medio?', 'Es el punto que está entre $A$ y $B$, a la misma distancia de los dos.'] },
              { t: 'Cada mitad mide la mitad del total: $AB = 2\\,AM$. Decir $AM = 2\\,AB$ es falso.', por: ['¿Por qué es falsa?', 'Una mitad no puede medir el doble del segmento entero. $AM$ es más corto que $AB$.'] }
            ],
            si: { verdadera: { t: 'Esa afirmación es verdadera para el punto medio. La pregunta pide la FALSA.', paso: 2 } }, siSinError: 2 }, k: 'po6' }
      ]) },
      { d: 2, kind: 'pasos', tipo: 'Punto medio con expresiones', gen: R => {
        const x0 = R.int(2, 9), a = R.int(2, 5), c = R.int(1, a - 1), b = R.int(-6, 6), d = a * x0 + b - c * x0, AM = a * x0 + b, AB = 2 * AM;
        if (AM < 2) return null;
        const k = a - c, U = d - b;
        const pasos = [
          { t: `$M$ es el punto medio, así que $AM = MB$: $${lf(a, b)} = ${lf(c, d)}$.`, por: ['¿Por qué se igualan?', 'El punto medio parte al segmento en dos mitades iguales. Las dos expresiones miden lo mismo.'] },
          { t: `Deja las $x$ a la izquierda y los números a la derecha: $${tm(k)} = ${U}$.`, por: ['¿Cómo se pasan los términos?', `Es una balanza: resta $${tm(c)}$ en los dos lados${b ? ` y ${b > 0 ? 'resta' : 'suma'} $${Math.abs(b)}$` : ''}. Queda $${a} - ${c} = ${k}$ veces $x$.`] },
          ...(k > 1 ? [{ t: `Divide para $${k}$: $x = ${U} \\div ${k} = ${x0}$.`, por: ['¿Por qué dividir?', `$${tm(k)}$ significa $${k}$ veces $x$. Dividir los dos lados para $${k}$ deja una sola $x$.`] }] : []),
          { t: `Calcula $AM$: $${a} \\cdot ${x0}${b ? ' ' + pm(b) : ''} = ${AM}$.`, por: ['¿Por qué no se responde con $x$?', 'Piden una longitud, no $x$. Reemplaza $x$ en la expresión de $AM$.'] },
          { t: `Responde lo que piden: $AB = 2 \\cdot ${AM} = ${AB}$.`, por: ['¿Por qué el doble?', '$\\overline{AB}$ está formado por dos mitades iguales: $AM$ y $MB$.'] }
        ];
        const n = pasos.length;
        return X(NX(AB, [{ v: AM, mis: 'lectura', e: 'soloMitad' }, { v: x0, mis: 'lectura', e: 'darX' }, { v: AM + x0, mis: 'calculo' }], { pos: true }), {
          q: `$M$ es el punto medio de $\\overline{AB}$. Si $AM = ${lf(a, b)}$ y $MB = ${lf(c, d)}$, ¿cuánto mide $AB$?`,
          fig: { kind: 'geo', pts: { A: [0, 0], M: [3, 0], B: [6, 0] }, h: 90, seg: [['A', 'M', { t: 1, l: lf(a, b) }], ['M', 'B', { t: 1, l: lf(c, d) }]], dotsOn: true, alt: `Segmento AB con su punto medio M; AM = ${lf(a, b)} y MB = ${lf(c, d)}` },
          sol: {
            v: 2, piden: 'La longitud de todo el segmento $\\overline{AB}$.',
            metodo: { f: 'punto-medio', t: 'El punto medio da dos mitades iguales. Se igualan, se halla $x$ y se duplica una mitad.' },
            pasos,
            comp: `Reemplaza $x = ${x0}$ en $MB$: $${c === 1 ? '' : c + ' \\cdot '}${x0}${d ? ' ' + pm(d) : ''} = ${AM}$. Es igual a $AM$, como debe ser.`,
            si: {
              soloMitad: { t: `$${AM}$ es solo $AM$, una mitad. $AB$ son las dos mitades: $2 \\cdot ${AM} = ${AB}$.`, paso: n },
              darX: { t: `$${x0}$ es el valor de $x$, no una longitud. Reemplázalo en $AM$ y duplica.`, paso: n - 1 }
            }, siSinError: n
          },
          key: `d5${x0},${a},${b},${c}`, sy: { e: `2*(lambda v: ${a}*v+(${b}))(solve(Eq(${a}*x+(${b}),${c}*x+(${d})),x)[0])` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Puntos a una distancia dada', micro: 'abs', gen: R => {
        const p = R.int(-8, 8), d = R.int(2, 9);
        return X(NS([F(p - d), F(p + d)], [{ v: [F(p + d)], mis: 'abs-un-caso', e: 'unLado' }, { v: [F(d - p), F(-d - p)], mis: 'signo', e: p ? 'signoP' : null }, { v: [F(d)], mis: 'lectura', e: 'soloD' }], { missMis: 'abs-un-caso' }), {
          q: `En una recta, $P$ tiene coordenada $${p}$. ¿Qué coordenadas puede tener un punto $Q$ tal que $PQ = ${d}$?`, kind: 'problema',
          sol: {
            v: 2, piden: 'Todas las coordenadas posibles de $Q$.',
            metodo: { f: 'postulado-regla', t: 'La distancia no dice hacia qué lado está $Q$. Por eso hay un punto a cada lado de $P$.' },
            pasos: [
              { t: `$Q$ está a $${d}$ unidades de $P$: a la derecha o a la izquierda.`, por: ['¿Por qué hay dos lugares?', 'La distancia no tiene dirección. Desde $P$ puedes avanzar o retroceder las mismas unidades.'] },
              { t: `A la derecha, suma: $${p} + ${d} = ${p + d}$.`, por: ['¿Por qué sumar es ir a la derecha?', 'En la recta numérica, los números crecen hacia la derecha.'] },
              { t: `A la izquierda, resta: $${p} - ${d} = ${p - d}$.`, por: ['¿Puede salir negativo?', 'Sí, y está bien: es una coordenada, no una distancia. Los números decrecen hacia la izquierda.'] }
            ],
            comp: `Mide las dos: $${p + d} - ${P_(p)} = ${d}$ y $${p} - ${P_(p - d)} = ${d}$.`,
            si: {
              unLado: { t: `Solo miraste a la derecha. También hay un punto a la izquierda: $${p - d}$.`, paso: 3 },
              signoP: { t: `Cambiaste el signo de $P$. Se parte de $${p}$: $${p} + ${d}$ y $${p} - ${d}$.`, paso: 2 },
              soloD: { t: `$${d}$ es la distancia, no una coordenada. Súmala y réstala a la coordenada de $P$.`, paso: 1 }
            }, siSinError: 3
          },
          key: `d6${p},${d}`, sy: { e: `solveset(Eq(Abs(x-(${p})),${d}),x,S.Reals)` }
        });
      } }
    ]
  };

  // ---------- 5.2 Ángulos ----------
  const linFig = (th, l1, l2) => ({ kind: 'geo', h: 160, pts: { _W: [-3, 0], O: [0, 0], _E: [3, 0], _R: [3 * Math.cos(th * Math.PI / 180), 3 * Math.sin(th * Math.PI / 180)] }, lab: false, seg: [['_W', '_E', { line: true }], ['O', '_R', { ray: true }]], ang: [{ v: 'O', a: '_E', b: '_R', l: l1, r: 20 }, { v: 'O', a: '_R', b: '_W', l: l2, r: 26 }], alt: `Recta con un rayo desde un punto, que forma dos ángulos adyacentes: ${l1} y ${l2}` });
  const vertFig = (labs, alt, A) => { A = A || 110; const d = a => [3 * Math.cos(a * Math.PI / 180), 3 * Math.sin(a * Math.PI / 180)]; return { kind: 'geo', h: 170, pts: { O: [0, 0], _a: d(25), _b: d(25 + A), _c: d(205), _d: d(205 + A) }, lab: false, seg: [['_a', '_c', { line: true }], ['_b', '_d', { line: true }]], ang: [['_a', '_b'], ['_b', '_c'], ['_c', '_d'], ['_d', '_a']].map(([a, b], i) => (labs[i] != null ? { v: 'O', a, b, l: labs[i], r: 18 } : null)).filter(Boolean), alt }; };
  C.mt52 = {
    objetivo: ['Usar par lineal, opuestos por el vértice, complementarios y suplementarios', 'Plantear ecuaciones con medidas de ángulos', 'Usar la bisectriz de un ángulo'],
    teoria: BOARD({
      idea: '<p>Muchos problemas de ángulos se resuelven con dos hechos: lo que está sobre una recta suma $180^\\circ$ y los ángulos opuestos por el vértice son iguales.</p>',
      regla: 'Complementarios: $m\\angle A + m\\angle B = 90^\\circ$. Suplementarios: suman $180^\\circ$. Par lineal (adyacentes sobre una recta): suplementarios. Opuestos por el vértice: congruentes. Bisectriz de $\\angle ABC$: rayo $\\overrightarrow{BD}$ con $m\\angle ABD = m\\angle DBC = \\tfrac{1}{2}\\,m\\angle ABC$.',
      si: '<p>Cuando dos rectas se cortan, cuando un rayo sale de una recta y en problemas de «el suplemento es el triple del complemento».</p>',
      no: '<p>No confundas complemento ($90^\\circ$) con suplemento ($180^\\circ$). Que dos ángulos «se vean» iguales no prueba nada: la figura puede no estar a escala.</p>',
      porque: '<p>Si $\\angle 1$ y $\\angle 2$ forman par lineal y $\\angle 2$ y $\\angle 3$ también, entonces $m\\angle 1 = 180^\\circ - m\\angle 2 = m\\angle 3$: por eso los opuestos por el vértice son iguales.</p>'
    }),
    ej: [[0, 2], [2, 3], [3, 4]],
    errores: ['Confundir complementarios con suplementarios.', 'Dar el valor de $x$ cuando piden el ángulo.', 'Creer que dos ángulos adyacentes cualesquiera suman $180^\\circ$.', 'Suponer medidas por cómo se ve la figura.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Par lineal', gen: R => {
        const x0 = R.int(5, 30), a = R.int(1, 4), c = R.int(1, 5), b = R.int(-10, 30), A1 = a * x0 + b, d = 180 - A1 - c * x0, A2 = c * x0 + d, w = R.int(0, 1);
        if (A1 < 25 || A1 > 155 || Math.abs(d) > 60) return null;
        const ans = w ? A2 : x0, k = a + c, cs = b + d, U = 180 - cs;
        const pasos = [
          { t: `Los dos ángulos forman un par lineal, así que suman $180^{\\circ}$: $(${lf(a, b)}) + (${lf(c, d)}) = 180$.`, por: ['¿Por qué suman $180^{\\circ}$?', 'Juntos forman una línea recta, que es media vuelta. Media vuelta mide $180^{\\circ}$.'] },
          { t: `Junta los términos semejantes: $${tm(k)}${cs ? ' ' + pm(cs) : ''} = 180$.`, por: ['¿Qué se junta con qué?', `Las $x$ con las $x$: $${a} + ${c} = ${k}$. Los números solos aparte: $${b} + ${P_(d)} = ${cs}$.`] },
          { t: cs ? `Despeja: $${tm(k)} = 180 ${pm(-cs)} = ${U}$, y $x = ${U} \\div ${k} = ${x0}$.` : `Despeja: $x = 180 \\div ${k} = ${x0}$.`, por: ['¿Por qué se puede pasar al otro lado?', `Una ecuación es una balanza: si haces lo mismo en los dos lados, sigue en equilibrio. ${cs ? 'Primero se quita el número solo; después se divide.' : 'Por eso se dividen los dos lados para el mismo número.'}`] },
          ...(w ? [{ t: `Responde lo que piden: $${c === 1 ? '' : c + ' \\cdot '}${x0}${d ? ' ' + pm(d) : ''} = ${A2}$. El ángulo mide $${A2}^{\\circ}$.`, por: ['¿Por qué no se responde con $x$?', 'Piden la medida del ángulo, no $x$. Reemplaza $x$ en su expresión.'] }] : [])
        ];
        return X(NX(ans, w ? [{ v: A1, mis: 'lectura', e: 'otroAng' }, { v: x0, mis: 'lectura', e: 'darX' }, { v: 90 - A1 > 0 ? 90 - A1 : 360 - A2, mis: 'compl-supl', e: 90 - A1 > 0 ? 'compl' : null }] : [{ v: F(90 - b - d, a + c), mis: 'compl-supl', e: 'usar90' }, { v: A1, mis: 'lectura', e: 'darAngulo' }, { v: x0 + 2, mis: 'calculo' }], w ? { deg: true } : {}), {
          q: `En la figura, los dos ángulos forman un par lineal. ¿Cuánto ${w ? `mide el ángulo de $(${lf(c, d)})^{\\circ}$` : 'vale $x$'}?` + ESC, fig: linFig(A1, `(${lf(a, b)})°`, `(${lf(c, d)})°`),
          sol: {
            v: 2, piden: w ? `La medida del ángulo de $(${lf(c, d)})^{\\circ}$.` : 'El valor de $x$.',
            metodo: { f: 'pares-de-angulos', t: 'Un par lineal son dos ángulos vecinos sobre una recta. Siempre suman $180^{\\circ}$.' },
            pasos,
            comp: `Reemplaza $x = ${x0}$: los ángulos miden $${A1}^{\\circ}$ y $${A2}^{\\circ}$. Suman $${A1} + ${A2} = 180$.`,
            si: w ? {
              otroAng: { t: `$${A1}^{\\circ}$ es el otro ángulo, el de $(${lf(a, b)})^{\\circ}$. Piden el de $(${lf(c, d)})^{\\circ}$.`, paso: 4 },
              darX: { t: `$${x0}$ es el valor de $x$, no el ángulo. Reemplázalo en $${lf(c, d)}$.`, paso: 4 },
              ...(90 - A1 > 0 ? { compl: { t: 'Restaste de $90^{\\circ}$, como si fueran complementarios. Un par lineal suma $180^{\\circ}$.', paso: 1 } } : {})
            } : {
              usar90: { t: 'Igualaste la suma a $90^{\\circ}$. Un par lineal forma una recta: suma $180^{\\circ}$.', paso: 1 },
              darAngulo: { t: `$${A1}$ es la medida del primer ángulo. Piden $x$, que es $${x0}$.`, paso: 3 }
            }, siSinError: w ? 4 : 3
          },
          key: `a1${x0},${a},${b},${c},${w}`, sy: { e: w ? `(lambda v: ${c}*v+(${d}))(solve(Eq(${a}*x+(${b})+${c}*x+(${d}),180),x)[0])` : `solve(Eq(${a}*x+(${b})+${c}*x+(${d}),180),x)[0]` }
        });
      } },
      { d: 1, kind: 'problema', tipo: 'Opuestos por el vértice', gen: R => {
        const x0 = R.int(4, 25), a = R.int(2, 6), c = R.int(1, a - 1), b = R.int(-20, 20), A = a * x0 + b, d = A - c * x0, w = R.int(0, 1);
        if (A < 20 || A > 160 || A === 90) return null;
        const ans = w ? 180 - A : A, k = a - c, U = d - b;
        const pasos = [
          { t: `Los opuestos por el vértice miden lo mismo: $${lf(a, b)} = ${lf(c, d)}$.`, por: ['¿Por qué miden lo mismo?', 'Cada uno forma un par lineal con el mismo ángulo vecino. Los dos son $180^{\\circ}$ menos ese vecino.'] },
          { t: `Deja las $x$ a la izquierda y los números a la derecha: $${tm(k)} = ${U}$.`, por: ['¿Cómo se pasan los términos?', `Es una balanza: resta $${tm(c)}$ en los dos lados${b ? ` y ${b > 0 ? 'resta' : 'suma'} $${Math.abs(b)}$` : ''}. Queda $${a} - ${c} = ${k}$ veces $x$.`] },
          ...(k > 1 ? [{ t: `Divide para $${k}$: $x = ${U} \\div ${k} = ${x0}$.`, por: ['¿Por qué dividir?', `$${tm(k)}$ significa $${k}$ veces $x$. Dividir los dos lados para $${k}$ deja una sola $x$.`] }] : []),
          { t: `Calcula el ángulo: $${a} \\cdot ${x0}${b ? ' ' + pm(b) : ''} = ${A}$. Mide $${A}^{\\circ}$.`, por: ['¿Por qué no se responde con $x$?', 'Piden un ángulo, no $x$. Reemplaza $x$ en una de las expresiones.'] },
          ...(w ? [{ t: `Los otros dos forman par lineal con él: $180 - ${A} = ${180 - A}$. Miden $${180 - A}^{\\circ}$.`, por: ['¿Por qué $180$ menos?', 'Cada vecino forma una línea recta con este ángulo. Juntos suman $180^{\\circ}$.'] }] : [])
        ];
        const n = pasos.length, iA = w ? n - 1 : n;
        return X(NX(ans, [{ v: w ? A : 180 - A, mis: w ? 'lectura' : 'compl-supl', e: w ? 'opuesto' : 'vecino' }, { v: x0, mis: 'lectura', e: 'darX' }, { v: 90 - A > 0 ? 90 - A : A + 10, mis: 'compl-supl', e: 90 - A > 0 ? 'compl' : null }], { deg: true }), {
          q: `Dos rectas se cortan y forman los ángulos opuestos por el vértice de $(${lf(a, b)})^{\\circ}$ y $(${lf(c, d)})^{\\circ}$. ¿Cuánto mide ${w ? 'cada uno de los otros dos ángulos' : 'cada uno de esos dos ángulos'}?` + ESC,
          fig: vertFig([`(${lf(a, b)})°`, w ? '?' : null, `(${lf(c, d)})°`, null], 'Dos rectas que se cortan; dos ángulos opuestos por el vértice rotulados con expresiones en x', A),
          sol: {
            v: 2, piden: w ? 'La medida de los dos ángulos que no tienen rótulo.' : 'La medida de los dos ángulos rotulados.',
            metodo: { f: 'pares-de-angulos', t: 'Los opuestos por el vértice son iguales. Los vecinos forman un par lineal y suman $180^{\\circ}$.' },
            pasos,
            comp: `Reemplaza $x = ${x0}$ en la otra expresión: $${c === 1 ? '' : c + ' \\cdot '}${x0}${d ? ' ' + pm(d) : ''} = ${A}$. Los dos miden lo mismo.`,
            si: {
              ...(w ? { opuesto: { t: `$${A}^{\\circ}$ es lo que miden los ángulos rotulados. Piden los otros dos, sus vecinos: $180 - ${A} = ${180 - A}$.`, paso: n } } : { vecino: { t: `$${180 - A}^{\\circ}$ es lo que miden los vecinos. Piden los ángulos rotulados, que miden $${A}^{\\circ}$.`, paso: n } }),
              darX: { t: `$${x0}$ es el valor de $x$, no un ángulo. Reemplázalo en una de las expresiones.`, paso: iA },
              ...(90 - A > 0 ? { compl: { t: 'Restaste de $90^{\\circ}$. Los ángulos de dos rectas que se cortan se relacionan con $180^{\\circ}$, no con $90^{\\circ}$.', paso: n } } : {})
            }, siSinError: n
          },
          key: `a2${x0},${a},${b},${c},${w}`, sy: { e: `${w ? '180-' : ''}(lambda v: ${a}*v+(${b}))(solve(Eq(${a}*x+(${b}),${c}*x+(${d})),x)[0])` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Complementos y suplementos', gen: R => {
        const w = R.int(0, 2);
        const met = { f: 'complemento-suplemento', t: 'El complemento de un ángulo es lo que le falta para $90^{\\circ}$. El suplemento, lo que le falta para $180^{\\circ}$.' };
        if (w === 0) {
          const k = R.pick([3, 4, 7, 10]), ans = (90 * k - 180) / (k - 1);
          return X(NX(ans, [{ v: 90 - ans, mis: 'lectura', e: 'complemento' }, { v: F(180 * k - 90, k - 1) , mis: 'compl-supl', e: 'alReves' }, { v: 180 - ans, mis: 'lectura', e: 'suplemento' }], { deg: true }), {
            q: `El suplemento de un ángulo mide ${k} veces lo que mide su complemento. ¿Cuánto mide el ángulo?`,
            sol: {
              v: 2, piden: 'La medida del ángulo (no la de su complemento ni la de su suplemento).', metodo: met,
              pasos: [
                { t: 'Llama $x$ al ángulo. Su complemento es $90 - x$ y su suplemento, $180 - x$.', por: ['¿Por qué $90 - x$?', 'Al ángulo le falta $90 - x$ para llegar a $90^{\\circ}$. Y le falta $180 - x$ para llegar a $180^{\\circ}$.'] },
                { t: `Traduce el enunciado: $180 - x = ${k}(90 - x)$.`, por: [`¿Cómo se traduce «mide ${k} veces»?`, `El suplemento es igual a ${k} por el complemento.`] },
                { t: `Multiplica el paréntesis: $180 - x = ${90 * k} - ${k}x$.`, por: [`¿Por qué el ${k} multiplica a los dos términos?`, `Multiplica a todo el paréntesis: $${k} \\cdot 90 = ${90 * k}$ y $${k}$ por $x$ es $${k}x$.`] },
                { t: `Deja las $x$ a la izquierda y los números a la derecha: $${k - 1}x = ${90 * k - 180}$.`, por: [`¿Por qué queda $${k - 1}x$?`, `Suma $${k}x$ y resta $180$ en los dos lados. Queda $${k}x - x = ${k - 1}x$, y $${90 * k} - 180 = ${90 * k - 180}$.`] },
                { t: `Divide para $${k - 1}$: $x = ${90 * k - 180} \\div ${k - 1} = ${ans}$. El ángulo mide $${ans}^{\\circ}$.`, por: ['¿Por qué dividir?', `$${k - 1}x$ significa $${k - 1}$ veces $x$. Dividir deja una sola $x$.`] }
              ],
              comp: `Complemento: $90 - ${ans} = ${90 - ans}$. Suplemento: $180 - ${ans} = ${180 - ans}$. Y $${k} \\cdot ${90 - ans} = ${180 - ans}$, como dice el enunciado.`,
              si: {
                complemento: { t: `$${90 - ans}^{\\circ}$ es el complemento. Piden el ángulo, que es $x$.`, paso: 5 },
                suplemento: { t: `$${180 - ans}^{\\circ}$ es el suplemento. Piden el ángulo, que es $x$.`, paso: 5 },
                alReves: { t: `Planteaste $90 - x = ${k}(180 - x)$, al revés. Es el suplemento el que mide ${k} veces el complemento.`, paso: 2 }
              }, siSinError: 5
            },
            key: `a3a${k}`, sy: { e: `solve(Eq(180-x,${k}*(90-x)),x)[0]` }
          });
        }
        if (w === 1) {
          const dd = 2 * R.int(3, 35), big = (90 + dd) / 2, sm = big - dd;
          return X(NX(big, [{ v: big - dd, mis: 'lectura', e: 'menor' }, { v: (180 + dd) / 2, mis: 'compl-supl', e: 'usar180' }, { v: 90 - dd, mis: 'calculo' }], { deg: true }), {
            q: `Dos ángulos son complementarios y uno mide ${dd}° más que el otro. ¿Cuánto mide el mayor?`,
            sol: {
              v: 2, piden: 'La medida del ángulo mayor.', metodo: { f: 'complemento-suplemento', t: 'Dos ángulos complementarios suman $90^{\\circ}$. Con eso se arma una ecuación.' },
              pasos: [
                { t: `Llama $x$ al menor. El mayor es $x + ${dd}$.`, por: ['¿Por qué así?', `El mayor mide ${dd}° más que el menor.`] },
                { t: `Complementarios suman $90^{\\circ}$: $x + (x + ${dd}) = 90$.`, por: ['¿Qué son ángulos complementarios?', 'Dos ángulos que juntos forman una esquina, como la de una hoja: suman $90^{\\circ}$.'] },
                { t: `Despeja: $2x = 90 - ${dd} = ${90 - dd}$, y $x = ${90 - dd} \\div 2 = ${sm}$.`, por: ['¿Por qué $2x$?', `$x + x$ son dos veces $x$. Luego se resta $${dd}$ en los dos lados y se divide para 2.`] },
                { t: `Responde lo que piden: el mayor mide $${sm} + ${dd} = ${big}$, o sea $${big}^{\\circ}$.`, por: ['¿Por qué no se responde con $x$?', '$x$ es el ángulo menor. Piden el mayor.'] }
              ],
              comp: `Los ángulos miden $${sm}^{\\circ}$ y $${big}^{\\circ}$. Suman $${sm} + ${big} = 90$ y se diferencian en $${big} - ${sm} = ${dd}$.`,
              si: {
                menor: { t: `$${sm}^{\\circ}$ es el ángulo menor. Piden el mayor: súmale $${dd}$.`, paso: 4 },
                usar180: { t: 'Usaste $180^{\\circ}$. Los complementarios suman $90^{\\circ}$; los que suman $180^{\\circ}$ son los suplementarios.', paso: 2 }
              }, siSinError: 4
            },
            key: `a3b${dd}`, sy: { e: `solve(Eq(2*x+${dd},90),x)[0]+${dd}` }
          });
        }
        const c = R.int(10, 80), ans = 90 + c;
        return X(NX(ans, [{ v: 180 - c, mis: 'compl-supl', e: 'suplDelCompl' }, { v: 90 - c, mis: 'compl-supl', e: 'elAngulo' }, { v: c, mis: 'lectura', e: 'dato' }], { deg: true }), {
          q: `El complemento de un ángulo mide ${c}°. ¿Cuánto mide su suplemento?`,
          sol: {
            v: 2, piden: 'El suplemento del ángulo (no el del complemento).', metodo: met,
            pasos: [
              { t: `Halla el ángulo: $90 - ${c} = ${90 - c}$. Mide $${90 - c}^{\\circ}$.`, por: ['¿Por qué $90$ menos?', `El ángulo y su complemento suman $90^{\\circ}$. Si el complemento mide $${c}^{\\circ}$, el ángulo es lo que falta.`] },
              { t: `Halla su suplemento: $180 - ${90 - c} = ${ans}$. Mide $${ans}^{\\circ}$.`, por: ['¿Por qué $180$ menos?', 'El suplemento es lo que le falta al ángulo para llegar a $180^{\\circ}$.'] }
            ],
            comp: `Otro camino: el suplemento siempre mide $90^{\\circ}$ más que el complemento. $${c} + 90 = ${ans}$.`,
            si: {
              suplDelCompl: { t: `Calculaste el suplemento del complemento: $180 - ${c}$. Piden el suplemento del ángulo, que mide $${90 - c}^{\\circ}$.`, paso: 2 },
              elAngulo: { t: `$${90 - c}^{\\circ}$ es el ángulo. Falta un paso: su suplemento.`, paso: 2 },
              dato: { t: `$${c}^{\\circ}$ es el complemento que te dieron. Piden el suplemento del ángulo.`, paso: 1 }
            }, siSinError: 2
          },
          key: `a3c${c}`, sy: { e: `180-(90-${c})` }
        });
      } },
      { d: 2, kind: 'pasos', tipo: 'Bisectriz de un ángulo', gen: R => {
        const x0 = R.int(4, 20), a = R.int(2, 5), c = R.int(1, a - 1), b = R.int(-10, 15), h = a * x0 + b, d = h - c * x0, tot = 2 * h;
        if (h < 10 || tot > 170) return null;
        const k = a - c, U = d - b;
        const pasos = [
          { t: `$\\overrightarrow{BD}$ es la bisectriz, así que $m\\angle ABD = m\\angle DBC$: $${lf(a, b)} = ${lf(c, d)}$.`, por: ['¿Qué hace una bisectriz?', 'Es un rayo que sale del vértice y parte al ángulo en dos ángulos iguales.'] },
          { t: `Deja las $x$ a la izquierda y los números a la derecha: $${tm(k)} = ${U}$.`, por: ['¿Cómo se pasan los términos?', `Es una balanza: resta $${tm(c)}$ en los dos lados${b ? ` y ${b > 0 ? 'resta' : 'suma'} $${Math.abs(b)}$` : ''}. Queda $${a} - ${c} = ${k}$ veces $x$.`] },
          ...(k > 1 ? [{ t: `Divide para $${k}$: $x = ${U} \\div ${k} = ${x0}$.`, por: ['¿Por qué dividir?', `$${tm(k)}$ significa $${k}$ veces $x$. Dividir los dos lados para $${k}$ deja una sola $x$.`] }] : []),
          { t: `Calcula una mitad: $m\\angle ABD = ${a} \\cdot ${x0}${b ? ' ' + pm(b) : ''} = ${h}$.`, por: ['¿Por qué no se responde con $x$?', 'Piden un ángulo, no $x$. Reemplaza $x$ en la expresión de una mitad.'] },
          { t: `Responde lo que piden: $m\\angle ABC = 2 \\cdot ${h} = ${tot}$. Mide $${tot}^{\\circ}$.`, por: ['¿Por qué el doble?', '$\\angle ABC$ está formado por las dos mitades iguales: $\\angle ABD$ y $\\angle DBC$.'] }
        ];
        const n = pasos.length;
        return X(NX(tot, [{ v: h, mis: 'lectura', e: 'soloMitad' }, { v: x0, mis: 'lectura', e: 'darX' }, { v: 180 - tot, mis: 'compl-supl', e: 'suple' }], { deg: true }), {
          q: `$\\overrightarrow{BD}$ es la bisectriz de $\\angle ABC$. Si $m\\angle ABD = (${lf(a, b)})^{\\circ}$ y $m\\angle DBC = (${lf(c, d)})^{\\circ}$, ¿cuánto mide $\\angle ABC$?` + ESC,
          fig: { kind: 'geo', h: 170, pts: { B: [0, 0], A: [4, 0], D: [4 * Math.cos(h * RAD), 4 * Math.sin(h * RAD)], C: [4 * Math.cos(tot * RAD), 4 * Math.sin(tot * RAD)] }, seg: [['B', 'A', { ray: true }], ['B', 'D', { ray: true }], ['B', 'C', { ray: true }]], ang: [{ v: 'B', a: 'A', b: 'D', r: 26 }, { v: 'B', a: 'D', b: 'C', r: 30 }], alt: 'Ángulo ABC con el rayo BD en su interior que lo divide en dos ángulos iguales' },
          sol: {
            v: 2, piden: 'La medida de todo el ángulo $\\angle ABC$.',
            metodo: { f: 'bisectriz', t: 'La bisectriz parte al ángulo en dos mitades iguales. Se igualan, se halla $x$ y se duplica una mitad.' },
            pasos,
            comp: `Reemplaza $x = ${x0}$ en $m\\angle DBC$: $${c === 1 ? '' : c + ' \\cdot '}${x0}${d ? ' ' + pm(d) : ''} = ${h}$. Es igual a $m\\angle ABD$, como debe ser.`,
            si: {
              soloMitad: { t: `$${h}^{\\circ}$ es solo una mitad, $\\angle ABD$. El ángulo entero son las dos mitades: $2 \\cdot ${h} = ${tot}$.`, paso: n },
              darX: { t: `$${x0}$ es el valor de $x$, no un ángulo. Reemplázalo en una mitad y duplica.`, paso: n - 1 },
              suple: { t: 'Restaste de $180^{\\circ}$. Aquí no hay par lineal: el ángulo entero son las dos mitades.', paso: n }
            }, siSinError: n
          },
          key: `a4${x0},${a},${b},${c}`, sy: { e: `2*(lambda v: ${a}*v+(${b}))(solve(Eq(${a}*x+(${b}),${c}*x+(${d})),x)[0])` }
        });
      } },
      { d: 1, kind: 'concepto', tipo: 'Reconocer pares de ángulos', gen: R => {
        const w = R.int(0, 1), pr = [[1, 2], [2, 3], [3, 4], [4, 1]], vt = [[1, 3], [2, 4]], s = p => `$\\angle ${p[0]}$ y $\\angle ${p[1]}$`;
        const fig = vertFig(['1', '2', '3', '4'], 'Dos rectas que se cortan y forman cuatro ángulos numerados del 1 al 4 en sentido antihorario');
        const met = { f: 'pares-de-angulos', t: 'Los ángulos vecinos sobre una recta forman un par lineal. Los que están frente a frente son opuestos por el vértice.' };
        if (w === 0) { const ok = R.pick(vt); return X(CON(R, s(ok), pr.map(p => ({ t: s(p), mis: 'lectura', e: 'parLineal' })).concat([{ t: 'Ninguna pareja', e: 'ninguna' }])), { q: '¿Qué pareja de ángulos de la figura son opuestos por el vértice?', fig, kind: 'concepto',
          sol: { v: 2, tipo: 'concepto', piden: 'Dos ángulos con el mismo vértice que no comparten ningún lado.', metodo: met,
            pasos: [
              { t: 'Dos rectas que se cortan forman cuatro ángulos alrededor del punto de corte.', por: ['¿Qué son ángulos opuestos por el vértice?', 'Los que comparten el vértice y no comparten ningún lado. Quedan uno frente al otro.'] },
              { t: `Frente a frente están los ángulos 1 y 3, y también los ángulos 2 y 4. En las opciones aparecen los ángulos ${ok[0]} y ${ok[1]}.`, por: ['¿Cómo distinguirlos de un par lineal?', 'Los de un par lineal son vecinos: comparten un lado. Los opuestos por el vértice no se tocan.'] }
            ],
            si: {
              parLineal: { t: 'Esos ángulos son vecinos: comparten un lado y forman un par lineal. Los opuestos por el vértice no se tocan.', paso: 2 },
              ninguna: { t: 'Dos rectas que se cortan siempre forman dos parejas de ángulos opuestos por el vértice.', paso: 1 }
            }, siSinError: 2 }, key: `a5a${ok.join('')}` }); }
        const ok = R.pick(pr); return X(CON(R, s(ok), vt.map(p => ({ t: s(p), mis: 'lectura', e: 'opuestos' })).concat([s(pr.find(p => p !== ok && p[0] !== ok[0] && p[1] !== ok[1]) || [1, 1]), { t: 'Ninguna pareja', e: 'ninguna' }]).filter(z => (z.t || z) !== s(ok))), { q: '¿Qué pareja de ángulos de la figura forma un par lineal?', fig, kind: 'concepto',
          sol: { v: 2, tipo: 'concepto', piden: 'Dos ángulos vecinos cuyos lados no comunes forman una recta.', metodo: met,
            pasos: [
              { t: 'Un par lineal son dos ángulos vecinos: comparten un lado, y los otros dos lados forman una recta.', por: ['¿Por qué suman $180^{\\circ}$?', 'Juntos forman una línea recta, que es media vuelta.'] },
              { t: `Los ángulos ${ok[0]} y ${ok[1]} son vecinos y juntos forman media vuelta: son un par lineal.`, por: ['¿Cómo se ve en la figura?', 'Comparten un lado, y sus otros dos lados quedan sobre la misma recta.'] }
            ],
            si: {
              opuestos: { t: 'Esos ángulos están frente a frente: son opuestos por el vértice, no un par lineal.', paso: 1 },
              ninguna: { t: 'Dos rectas que se cortan forman cuatro pares lineales: cada ángulo con cada uno de sus dos vecinos.', paso: 1 }
            }, siSinError: 2 }, key: `a5b${ok.join('')}` });
      } },
      { d: 2, kind: 'concepto', tipo: '¿En qué paso está el error?', gen: R => {
        const c = R.int(12, 78), v = R.pick([0, null]);
        const st = v === 0 ? [tx`m\angle A + m\angle B = 180^{\circ}`, tx`m\angle B = 180^{\circ} - ${DG(c)}`, tx`m\angle B = ${DG(180 - c)}`] : [tx`m\angle A + m\angle B = 90^{\circ}`, tx`m\angle B = 90^{\circ} - ${DG(c)}`, tx`m\angle B = ${DG(90 - c)}`];
        return X(STEPERR(R, { intro: `$\\angle A$ y $\\angle B$ son complementarios y $m\\angle A = ${DG(c)}$. Un estudiante calculó $m\\angle B$:`, steps: st, bad: v, mis: 'compl-supl', why: v === 0 ? `Complementarios suman $90^\\circ$, no $180^\\circ$: $m\\angle B = ${DG(90 - c)}$.` : 'Todo es correcto: los complementarios suman $90^\\circ$.' }), { key: `se52${c},${v}`,
          sol: { v: 2, tipo: 'concepto', piden: 'El primer paso del estudiante que no es válido, si hay alguno.',
            metodo: { f: 'complemento-suplemento', t: 'Revisa cada paso con la definición: complementarios suman $90^{\\circ}$; suplementarios, $180^{\\circ}$.' },
            pasos: v === 0 ? [
              { t: 'En el paso 1 escribió que los ángulos suman $180^{\\circ}$.', por: ['¿Qué está mal?', 'Los complementarios suman $90^{\\circ}$. Los que suman $180^{\\circ}$ son los suplementarios.'] },
              { t: `Lo correcto: $m\\angle B = 90 - ${c} = ${90 - c}$, o sea $${90 - c}^{\\circ}$.`, por: ['¿Cómo se comprueba?', `$${c} + ${90 - c} = 90$: juntos forman una esquina.`] }
            ] : [
              { t: 'El paso 1 usa bien que los complementarios suman $90^{\\circ}$.', por: ['¿Qué son ángulos complementarios?', 'Dos ángulos que juntos forman una esquina: suman $90^{\\circ}$.'] },
              { t: `El paso 2 resta $${c}^{\\circ}$ en los dos lados para despejar $m\\angle B$.`, por: ['¿Por qué se puede restar?', 'Es una balanza: lo que haces en un lado lo haces en el otro.'] },
              { t: `El paso 3 calcula bien: $90 - ${c} = ${90 - c}$. No hay error.`, por: ['¿Cómo se comprueba?', `$${c} + ${90 - c} = 90$: juntos forman una esquina.`] }
            ], siSinError: v === 0 ? 1 : 3 } });
      } }
    ]
  };

  // ---------- 5.3 Paralelismo y suma de ángulos del triángulo ----------
  C.mt53 = {
    objetivo: ['Usar los ángulos que forman dos paralelas y una transversal', 'Usar la suma de los ángulos interiores de un triángulo', 'Usar el teorema del ángulo exterior'],
    teoria: BOARD({
      idea: '<p>Cuando una recta corta a dos paralelas, se forman 8 ángulos pero solo hay DOS medidas: los agudos son iguales entre sí y los obtusos también.</p>',
      regla: 'Si $r \\parallel s$: correspondientes, alternos internos y alternos externos son congruentes; conjugados internos (mismo lado, entre las paralelas) suman $180^\\circ$. En todo triángulo: $m\\angle A + m\\angle B + m\\angle C = 180^\\circ$. Ángulo exterior = suma de los dos interiores no adyacentes.',
      si: '<p>Figuras con rectas paralelas (marcadas con flechitas), triángulos con ángulos dados con $x$ y polígonos.</p>',
      no: '<p>Si las rectas NO son paralelas, esas igualdades no valen. No midas con la vista: lee las marcas y los datos.</p>',
      porque: '<p>Por un vértice del triángulo se traza la paralela al lado opuesto: los tres ángulos del triángulo quedan juntos sobre esa recta (alternos internos), y una recta mide $180^\\circ$.</p>'
    }),
    ej: [[0, 2], [1, 3], [4, 4]],
    errores: ['Tomar como iguales dos ángulos conjugados internos (suman 180°).', 'Usar las reglas de paralelas sin que las rectas sean paralelas.', 'Sumar al exterior el ángulo adyacente.', 'Suponer un ángulo recto porque «se ve» recto.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Paralelas cortadas por una transversal', gen: R => {
        const k = R.int(1, 8), j = R.int(1, 8), v = R.int(40, 140); if (k === j || v === 90 || !trRel(k, j)) return null;
        const th = TR_CL[k] ? v : 180 - v, ans = TR_CL[j] ? th : 180 - th, rel = trRel(k, j), eq = ans === v, pl = rel === 'Par lineal' || rel === 'Opuestos por el vértice';
        return X(NX(ans, [{ v: 180 - ans, mis: 'paralelas-ang', e: 'suple' }, { v: 90 - ans > 0 ? 90 - ans : ans - 90, mis: 'compl-supl', e: 90 - ans > 0 ? 'compl' : null }, { v: ans === v ? v + 10 : v, mis: 'lectura' }], { deg: true }), {
          q: `En la figura, $r \\parallel s$. Si $m\\angle ${k} = ${DG(v)}$, ¿cuánto mide $\\angle ${j}$?` + ESC, fig: transFig({ [k]: v + '°', [j]: '?' }, `Rectas paralelas r y s cortadas por una transversal; están marcados el ángulo ${k}, de ${v} grados, y el ángulo ${j}`, th),
          sol: {
            v: 2, piden: `Cuántos grados mide el ángulo ${j}.`,
            metodo: { f: 'paralelas-transversal', t: 'Cuando una recta corta a dos paralelas, los ocho ángulos tienen solo dos medidas. Un agudo y un obtuso suman $180^{\\circ}$.' },
            pasos: [
              { t: `Los ángulos ${k} y ${j} son ${rel.toLowerCase()}.`, por: [`¿Cómo se reconocen los ${rel.toLowerCase()}?`, TR_DEF[rel]] },
              eq
                ? { t: `${pl ? 'Por eso' : 'Como $r \\parallel s$,'} miden lo mismo: el ángulo ${j} mide $${v}^{\\circ}$.`, por: ['¿Por qué miden lo mismo?', pl ? 'Los opuestos por el vértice siempre son iguales: cada uno es $180^{\\circ}$ menos el mismo vecino.' : 'Entre paralelas solo hay dos medidas. Los ángulos agudos miden lo mismo, y los obtusos también.'] }
                : { t: `${pl ? 'Por eso' : 'Como $r \\parallel s$,'} suman $180^{\\circ}$: el ángulo ${j} mide $180 - ${v} = ${ans}$, o sea $${ans}^{\\circ}$.`, por: ['¿Por qué suman $180^{\\circ}$?', pl ? 'Son vecinos y juntos forman una línea recta, que es media vuelta.' : 'Entre paralelas solo hay dos medidas, una aguda y una obtusa. Un agudo y un obtuso siempre suman $180^{\\circ}$.'] }
            ],
            comp: `Los ocho ángulos miden $${th}^{\\circ}$ o $${180 - th}^{\\circ}$, y $${th} + ${180 - th} = 180$. La respuesta, $${ans}^{\\circ}$, es una de esas dos medidas.`,
            si: {
              suple: { t: eq ? `Restaste de $180^{\\circ}$. Pero los ángulos ${k} y ${j} son ${rel.toLowerCase()}: miden lo mismo.` : `Tomaste los dos ángulos como iguales. Pero los ángulos ${k} y ${j} son ${rel.toLowerCase()}: suman $180^{\\circ}$.`, paso: 2 },
              ...(90 - ans > 0 ? { compl: { t: 'Restaste de $90^{\\circ}$. Entre paralelas, los ángulos se relacionan con $180^{\\circ}$, no con $90^{\\circ}$.', paso: 2 } } : {})
            }, siSinError: 2
          },
          key: `p1${k},${j},${v}`, sy: { e: `${ans === v ? v : `180-${v}`}` }
        });
      } },
      { d: 1, kind: 'problema', tipo: 'Suma de los ángulos de un triángulo', gen: R => {
        const x0 = R.int(8, 30), p = R.int(1, 3), r = R.int(1, 4), q = R.int(-10, 20), s = R.int(-10, 20), A = p * x0 + q, B = r * x0 + s, Cc = 180 - A - B;
        if (A < 15 || B < 15 || Cc < 15) return null;
        const big = Math.max(A, B, Cc), k = p + r, cs = q + s + Cc, U = 180 - cs;
        const ex = (m, n) => `${m === 1 ? '' : m + ' \\cdot '}${x0}${n ? ' ' + pm(n) : ''}`;
        return X(NX(big, [{ v: x0, mis: 'lectura', e: 'darX' }, { v: 180 - big, mis: 'lectura', e: 'otrosDos' }, { v: 360 - A - B > 180 ? 90 - A > 0 ? 90 - A : big + 5 : 360 - A - B, mis: 'calculo' }], { deg: true }), {
          q: `En $\\triangle ABC$: $m\\angle A = (${lf(p, q)})^{\\circ}$, $m\\angle B = (${lf(r, s)})^{\\circ}$ y $m\\angle C = ${DG(Cc)}$. ¿Cuánto mide el MAYOR ángulo del triángulo?` + ESC,
          fig: triFig(['A', 'B', 'C'], { A: `(${lf(p, q)})°`, B: `(${lf(r, s)})°`, C: Cc + '°' }, {}, `Triángulo ABC con los ángulos A = (${lf(p, q)}) grados, B = (${lf(r, s)}) grados y C = ${Cc} grados`, apex(60 + (A - 60) * 0.55, 60 + (B - 60) * 0.55)),
          sol: {
            v: 2, piden: 'La medida del mayor de los tres ángulos.',
            metodo: { f: 'suma-angulos-triangulo', t: 'Los tres ángulos de un triángulo suman $180^{\\circ}$. Eso da una ecuación para hallar $x$.' },
            pasos: [
              { t: `Los tres ángulos suman $180^{\\circ}$: $(${lf(p, q)}) + (${lf(r, s)}) + ${Cc} = 180$.`, por: ['¿Por qué suman $180^{\\circ}$?', 'Pasa en todo triángulo. Si recortas las tres esquinas y las juntas, forman una línea recta.'] },
              { t: `Junta los términos semejantes: $${tm(k)}${cs ? ' ' + pm(cs) : ''} = 180$.`, por: ['¿Qué se junta con qué?', `Las $x$ con las $x$: $${p} + ${r} = ${k}$. Los números solos aparte: $${q} + ${P_(s)} + ${Cc} = ${cs}$.`] },
              { t: cs ? `Despeja: $${tm(k)} = 180 ${pm(-cs)} = ${U}$, y $x = ${U} \\div ${k} = ${x0}$.` : `Despeja: $x = 180 \\div ${k} = ${x0}$.`, por: ['¿Por qué se puede pasar al otro lado?', 'Una ecuación es una balanza: si haces lo mismo en los dos lados, sigue en equilibrio. Primero se quita el número solo; después se divide.'] },
              { t: `Calcula los ángulos: $m\\angle A = ${ex(p, q)} = ${A}$ y $m\\angle B = ${ex(r, s)} = ${B}$.`, por: ['¿Por qué no se responde con $x$?', 'Piden un ángulo, no $x$. Reemplaza $x$ en cada expresión.'] },
              { t: `Compara $${A}^{\\circ}$, $${B}^{\\circ}$ y $${Cc}^{\\circ}$: el mayor es $${big}^{\\circ}$.`, por: ['¿Por qué hay que comparar?', 'Piden el MAYOR de los tres ángulos. Hay que ver cuál es el número más grande.'] }
            ],
            comp: `Suma los tres ángulos: $${A} + ${B} + ${Cc} = 180$.`,
            si: {
              darX: { t: `$${x0}$ es el valor de $x$, no un ángulo. Reemplázalo en las expresiones.`, paso: 4 },
              otrosDos: { t: `$${180 - big}^{\\circ}$ es lo que suman los otros dos ángulos. Piden el mayor, que es $${big}^{\\circ}$.`, paso: 5 }
            }, siSinError: 5
          },
          key: `p2${x0},${p},${q},${r},${s}`, sy: { e: `Max((lambda v: ${p}*v+(${q}))(solve(Eq(${p}*x+(${q})+${r}*x+(${s})+${Cc},180),x)[0]),(lambda v: ${r}*v+(${s}))(solve(Eq(${p}*x+(${q})+${r}*x+(${s})+${Cc},180),x)[0]),${Cc})` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Ángulo exterior', gen: R => {
        const a = R.int(25, 80), b = R.int(25, 80), ext = a + b; if (ext >= 170) return null;
        return X(NX(ext, [{ v: 180 - ext, mis: 'lectura', e: 'interior' }, { v: 180 - a, mis: 'lectura' }, { v: 360 - ext, mis: 'calculo' }], { deg: true }), {
          q: `En la figura, $m\\angle A = ${DG(a)}$ y $m\\angle B = ${DG(b)}$. Se prolonga $\\overline{BC}$ hasta $D$. ¿Cuánto mide el ángulo exterior $\\angle ACD$?` + ESC,
          fig: { kind: 'geo', pts: { A: apex(b, 180 - a - b, 4), B: [0, 0], C: [4, 0], D: [6, 0] }, seg: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['C', 'D', { d: true }]], ang: [{ v: 'A', a: 'B', b: 'C', l: a + '°' }, { v: 'B', a: 'C', b: 'A', l: b + '°' }, { v: 'C', a: 'D', b: 'A', l: '?', r: 16 }], alt: `Triángulo ABC con el lado BC prolongado hasta D; el ángulo A mide ${a} grados, el B mide ${b} grados y se pregunta el ángulo exterior en C` },
          sol: {
            v: 2, piden: 'La medida del ángulo exterior $\\angle ACD$, el que queda afuera del triángulo en $C$.',
            metodo: { f: 'angulo-exterior', t: 'El ángulo exterior forma par lineal con el interior de su vértice. Por eso es igual a la suma de los otros dos interiores.' },
            pasos: [
              { t: `Halla el ángulo interior en $C$: $180 - ${a} - ${b} = ${180 - ext}$. Mide $${180 - ext}^{\\circ}$.`, por: ['¿Por qué $180$ menos los otros dos?', 'Los tres ángulos de un triángulo suman $180^{\\circ}$. El de $C$ es lo que falta.'] },
              { t: `El exterior forma par lineal con él: $m\\angle ACD = 180 - ${180 - ext} = ${ext}$. Mide $${ext}^{\\circ}$.`, por: ['¿Por qué forman par lineal?', '$B$, $C$ y $D$ están en una recta. Los dos ángulos en $C$ juntos forman esa recta: suman $180^{\\circ}$.'] }
            ],
            comp: `Atajo del ángulo exterior: es la suma de los dos interiores lejanos. $${a} + ${b} = ${ext}$, lo mismo.`,
            si: {
              interior: { t: `$${180 - ext}^{\\circ}$ es el ángulo interior en $C$. Piden el exterior, $\\angle ACD$, que forma par lineal con él.`, paso: 2 }
            }, siSinError: 2
          },
          key: `p3${a},${b}`, sy: { e: `180-(180-${a}-${b})` }
        });
      } },
      { d: 1, kind: 'concepto', tipo: 'Nombre de los pares de ángulos', gen: R => {
        const rel = R.pick(TR_REL.slice(0, 5)), pr = R.pick(rel[1]);
        const [u, w2] = pr, AI = 'Alternos internos', AE = 'Alternos externos', CI = 'Conjugados internos';
        const ein = n => [3, 4, 5, 6].includes(n), pos = n => `en el cruce de ${n <= 4 ? 'arriba' : 'abajo'}, ${ein(n) ? 'entre las paralelas' : 'fuera de las paralelas'}, a la ${n % 2 ? 'izquierda' : 'derecha'}`;
        const eOf = r => ([AI, CI].includes(rel[0]) && [AI, CI].includes(r[0]) ? 'lado' : [AI, AE].includes(rel[0]) && [AI, AE].includes(r[0]) ? 'dentro' : null);
        return X(CON(R, rel[0], TR_REL.filter(r => r !== rel).map(r => ({ t: r[0], mis: rel[0] === 'Conjugados internos' && r[0] === 'Alternos internos' ? 'paralelas-ang' : null, e: eOf(r) })), false), {
          q: `En la figura, $r \\parallel s$. ¿Cómo se llaman los ángulos $${pr[0]}$ y $${pr[1]}$?`, fig: transFig({ 1: '1', 2: '2', 3: '3', 4: '4', 5: '5', 6: '6', 7: '7', 8: '8' }, 'Rectas paralelas r y s cortadas por una transversal; los ocho ángulos están numerados: 1 a 4 en el cruce de arriba y 5 a 8 en el de abajo, en el orden arriba-izquierda, arriba-derecha, abajo-izquierda, abajo-derecha'),
          sol: {
            v: 2, tipo: 'concepto', piden: `El nombre de la pareja formada por los ángulos ${u} y ${w2}.`,
            metodo: { f: 'paralelas-transversal', t: 'El nombre depende del lugar: si están entre las paralelas o afuera, y de qué lado de la transversal.' },
            pasos: [
              { t: `El ángulo ${u} está ${pos(u)}. El ángulo ${w2} está ${pos(w2)}.`, por: ['¿Qué es la transversal?', 'Es la recta que corta a las dos paralelas. Los ángulos se nombran según su lugar respecto a ella.'] },
              { t: `Por su ubicación, son ${rel[0].toLowerCase()}.`, por: [`¿Qué son ángulos ${rel[0].toLowerCase()}?`, TR_DEF[rel[0]]] }
            ],
            si: {
              ...(rel[0] === AI ? { lado: { t: `Los ángulos ${u} y ${w2} están a lados distintos de la transversal. Los conjugados están del mismo lado.`, paso: 1 }, dentro: { t: `Los ángulos ${u} y ${w2} están entre las paralelas: son internos, no externos.`, paso: 1 } } : {}),
              ...(rel[0] === CI ? { lado: { t: `Los ángulos ${u} y ${w2} están del mismo lado de la transversal. Los alternos están a lados distintos.`, paso: 1 } } : {}),
              ...(rel[0] === AE ? { dentro: { t: `Los ángulos ${u} y ${w2} están fuera de las paralelas: son externos, no internos.`, paso: 1 } } : {})
            }, siSinError: 2
          },
          key: `p4${pr.join('')}`
        });
      } },
      { d: 2, kind: 'pasos', tipo: 'Triángulo isósceles', gen: R => {
        const w = R.int(0, 1);
        // Explicación en formato 2 (GUIA-EXPLICACIONES.md), con la figura junto a los pasos.
        const met = { f: 'triangulo-isosceles', t: 'Dos lados iguales obligan a que los ángulos de la base sean iguales. Con eso y la suma de $180^{\\circ}$ se despeja el ángulo que falta.' };
        const lee = { t: 'Lee la marca: $\\overline{AB} \\cong \\overline{AC}$, así que $\\triangle ABC$ es [[triangulo-isosceles|isósceles]].', por: ['¿Qué quiere decir que dos lados sean congruentes?', 'Congruentes quiere decir que miden lo mismo. Un triángulo con dos lados iguales se llama isósceles.'] };
        const base = q_ => ({ t: q_, por: ['¿Por qué $\\angle B$ y $\\angle C$ miden lo mismo?', 'En un isósceles, los ángulos frente a los lados iguales miden lo mismo. $\\angle B$ está frente a $\\overline{AC}$, y $\\angle C$ frente a $\\overline{AB}$.'] });
        const suma = { t: 'Usa la suma de los ángulos: $m\\angle A + m\\angle B + m\\angle C = 180^{\\circ}$.', por: ['¿Por qué suman $180^{\\circ}$?', 'Los tres ángulos de cualquier triángulo suman $180^{\\circ}$. Vale para todos los triángulos, de cualquier forma.'] };
        if (w === 0) {
          const a = 2 * R.int(10, 75), ans = (180 - a) / 2;
          const fig = triFig(['B', 'C', 'A'], { A: a + '°', B: '?' }, {}, `Triángulo isósceles con AB igual a AC y el ángulo A de ${a} grados`, apex(ans, ans));
          return X(NX(ans, [{ v: 180 - a, mis: 'calculo', e: 'sinMitad' }, { v: a, mis: 'lectura', e: 'vertice' }, { v: 90 - a / 2 === ans ? ans + 10 : 90 - a / 2, mis: 'calculo' }], { deg: true }), {
            q: `En $\\triangle ABC$, $\\overline{AB} \\cong \\overline{AC}$ y $m\\angle A = ${DG(a)}$. ¿Cuánto mide $\\angle B$?` + ESC, fig,
            sol: {
              v: 2, fig, piden: 'Cuántos grados mide $\\angle B$, uno de los ángulos de la base.', metodo: met,
              pasos: [
                lee,
                base('Usa la propiedad del isósceles: $m\\angle B = m\\angle C$.'),
                suma,
                { t: `Reemplaza y resta: $2\\,m\\angle B = 180^{\\circ} - ${DG(a)} = ${DG(180 - a)}$.`, por: ['¿Por qué queda $2\\,m\\angle B$?', `Como $m\\angle C = m\\angle B$, sumar los dos es sumar dos veces $m\\angle B$. Luego se resta $${DG(a)}$ en los dos lados, como en una balanza.`] },
                { t: `Divide entre $2$: $m\\angle B = \\dfrac{${180 - a}^{\\circ}}{2} = ${DG(ans)}$.`, por: ['¿Por qué se divide entre $2$?', `Los $${DG(180 - a)}$ se reparten por igual entre $\\angle B$ y $\\angle C$. La mitad de $${180 - a}$ es $${ans}$.`] }
              ],
              comp: `Suma los tres ángulos: $${a} + ${ans} + ${ans} = 180$. Además, los dos ángulos de la base salen menores que $90^{\\circ}$, como en todo isósceles.`,
              si: {
                sinMitad: { t: `$${DG(180 - a)}$ es lo que miden $\\angle B$ y $\\angle C$ juntos. Falta repartirlo entre los dos: $${180 - a} \\div 2 = ${ans}$.`, paso: 5 },
                vertice: { t: 'Respondiste la medida de $\\angle A$. Los ángulos iguales son los de la base, $\\angle B$ y $\\angle C$; $\\angle A$ es el del vértice.', paso: 2 }
              }
            },
            key: `p5a${a}`, sy: { e: `Rational(180-${a},2)` }
          });
        }
        const b = R.int(20, 85), ans = 180 - 2 * b;
        const fig = triFig(['B', 'C', 'A'], { B: b + '°', A: '?' }, {}, `Triángulo isósceles con AB igual a AC y el ángulo B de ${b} grados`, apex(b, b));
        return X(NX(ans, [{ v: 180 - b, mis: 'calculo', e: 'unaVez' }, { v: b, mis: 'lectura', e: 'igual' }, { v: 90 - b, mis: 'compl-supl', e: 'complemento' }], { deg: true }), {
          q: `En $\\triangle ABC$, $\\overline{AB} \\cong \\overline{AC}$ y $m\\angle B = ${DG(b)}$. ¿Cuánto mide $\\angle A$?` + ESC, fig,
          sol: {
            v: 2, fig, piden: 'Cuántos grados mide $\\angle A$, el ángulo del vértice.', metodo: met,
            pasos: [
              lee,
              base(`Usa la propiedad del isósceles: $m\\angle C = m\\angle B = ${DG(b)}$.`),
              suma,
              { t: `Resta los dos ángulos de la base: $m\\angle A = 180^{\\circ} - ${DG(b)} - ${DG(b)} = ${DG(ans)}$.`, por: [`¿Por qué se resta $${DG(b)}$ dos veces?`, `A los $180^{\\circ}$ hay que quitarles los dos ángulos de la base, y los dos miden $${DG(b)}$. De cabeza: $2 \\cdot ${b} = ${2 * b}$ y $180 - ${2 * b} = ${ans}$.`] }
            ],
            comp: `Suma los tres ángulos: $${ans} + ${b} + ${b} = 180$.`,
            si: {
              unaVez: { t: `Restaste solo un ángulo de la base. Pero $\\angle C$ también mide $${DG(b)}$: hay que restar los dos.`, paso: 4 },
              igual: { t: 'Tomaste $\\angle A$ igual a $\\angle B$. Los ángulos iguales son los de la base, $\\angle B$ y $\\angle C$; el del vértice puede ser distinto.', paso: 2 },
              complemento: { t: `Restaste de $90^{\\circ}$. Pero los ángulos de un triángulo suman $180^{\\circ}$, y hay que restar los dos de la base.`, paso: 3 }
            }
          },
          key: `p5b${b}`, sy: { e: `180-2*${b}` }
        });
      } },
      { d: 2, kind: 'concepto', tipo: 'La figura no está a escala', gen: R => {
        const a = R.int(35, 60), b = R.int(32, 58), c = 180 - a - b; if (c === 90 || Math.abs(c - 90) > 12) return null;
        return X(NX(c, [{ v: 90, mis: 'figura-escala', e: 'aEscala' }, { v: 180 - c, mis: 'lectura', e: 'sumaPQ' }, { v: a + b === c ? c + 5 : a + b, mis: 'calculo', e: a + b === c ? null : 'sumaPQ' }], { deg: true }), {
          q: `En $\\triangle PQR$, $m\\angle P = ${DG(a)}$ y $m\\angle Q = ${DG(b)}$. ¿Cuánto mide $\\angle R$?` + ESC,
          fig: { kind: 'geo', pts: { P: [0, 0], Q: [4, 0], R: apex(a, b, 4) }, seg: [['P', 'Q'], ['Q', 'R'], ['R', 'P']], ang: [{ v: 'P', a: 'Q', b: 'R', l: a + '°' }, { v: 'Q', a: 'R', b: 'P', l: b + '°' }, { v: 'R', a: 'P', b: 'Q', l: '?' }], alt: `Triángulo PQR; el ángulo P mide ${a} grados y el Q mide ${b} grados. El dibujo no está a escala` },
          sol: {
            v: 2, piden: 'La medida de $\\angle R$ según los datos, no según el dibujo.',
            metodo: { f: 'suma-angulos-triangulo', t: 'Los tres ángulos de un triángulo suman $180^{\\circ}$. El que falta se halla restando los otros dos.' },
            pasos: [
              { t: 'La figura no está a escala: usa solo los datos.', por: ['¿Por qué no fiarse del dibujo?', 'El dibujo es solo una guía. Un ángulo puede parecer recto sin serlo: las medidas salen de los números.'] },
              { t: `Resta los otros dos de $180^{\\circ}$: $m\\angle R = 180 - ${a} - ${b} = ${c}$. Mide $${c}^{\\circ}$.`, por: ['¿Cómo se resta de cabeza?', `Primero suma lo que quitas: $${a} + ${b} = ${a + b}$. Luego $180 - ${a + b} = ${c}$.`] },
              { t: `No mide $90^{\\circ}$: es ${c > 90 ? 'obtuso' : 'agudo'}, aunque parezca recto.`, por: ['¿Cómo se marca un ángulo recto?', 'Con un cuadradito en la esquina. Aquí no hay cuadradito, así que no se puede suponer que mide $90^{\\circ}$.'] }
            ],
            comp: `Suma los tres ángulos: $${a} + ${b} + ${c} = 180$.`,
            si: {
              aEscala: { t: `Supusiste $90^{\\circ}$ porque se ve recto. La figura no está a escala: el cálculo da $${c}^{\\circ}$.`, paso: 1 },
              sumaPQ: { t: `$${a + b}^{\\circ}$ es lo que suman $\\angle P$ y $\\angle Q$. $\\angle R$ es lo que les falta para $180^{\\circ}$.`, paso: 2 }
            }, siSinError: 2
          },
          key: `p6${a},${b}`, sy: { e: `180-${a}-${b}` }
        });
      } }
    ]
  };

  // ---------- 5.4 Congruencia y demostraciones en dos columnas ----------
  C.mt54 = {
    objetivo: ['Reconocer los criterios LLL, LAL, ALA y LAA', 'Completar demostraciones en dos columnas eligiendo la razón', 'Usar las partes correspondientes de triángulos congruentes'],
    teoria: BOARD({
      idea: '<p>Dos triángulos congruentes ($\\cong$) son copias exactas: lados y ángulos correspondientes iguales. No hace falta comprobar las seis medidas: bastan tres bien elegidas (un criterio).</p>',
      regla: 'Criterios: LLL (tres lados), LAL (dos lados y el ángulo ENTRE ellos), ALA (dos ángulos y el lado entre ellos), LAA (dos ángulos y un lado no incluido). NO son criterios: LLA y AAA. El orden de las letras importa: si $\\triangle ABC \\cong \\triangle DEF$, entonces $A \\leftrightarrow D$, $B \\leftrightarrow E$, $C \\leftrightarrow F$. Demostración en dos columnas: cada afirmación lleva su razón (dato, definición, postulado o teorema ya probado).',
      si: '<p>Para probar que dos segmentos o dos ángulos son iguales: se encuentran dos triángulos que los contengan, se prueba que son congruentes y se concluye por partes correspondientes.</p>',
      no: '<p>AAA da triángulos de la misma forma pero no necesariamente del mismo tamaño (semejantes). Un lado compartido es igual a sí mismo por la propiedad reflexiva: no lo olvides en la lista.</p>',
      porque: '<p>Con LAL, por ejemplo, el ángulo fija la abertura y los dos lados fijan dónde terminan: el tercer lado queda determinado y no hay otra forma de armar el triángulo.</p>'
    }),
    ej: [[0, 2], [1, 3], [4, 4]],
    errores: ['Usar LLA o AAA como criterio de congruencia.', 'Escribir la congruencia con las letras en otro orden.', 'Olvidar la propiedad reflexiva para un lado común.', 'Llamar «dado» a algo que hay que demostrar.'],
    preguntas: [
      { d: 1, kind: 'concepto', tipo: 'Criterio de congruencia', tag: 'AMBOS', gen: R => {
        const cases = [['LAL', [tx`\overline{AB} \cong \overline{DE}`, tx`\angle B \cong \angle E`, tx`\overline{BC} \cong \overline{EF}`], { s: ['AB', 'BC'], a: ['B'] }], ['ALA', [tx`\angle A \cong \angle D`, tx`\overline{AB} \cong \overline{DE}`, tx`\angle B \cong \angle E`], { s: ['AB'], a: ['A', 'B'] }], ['LLL', [tx`\overline{AB} \cong \overline{DE}`, tx`\overline{BC} \cong \overline{EF}`, tx`\overline{CA} \cong \overline{FD}`], { s: ['AB', 'BC', 'CA'], a: [] }], ['LAA', [tx`\angle A \cong \angle D`, tx`\angle B \cong \angle E`, tx`\overline{BC} \cong \overline{EF}`], { s: ['BC'], a: ['A', 'B'] }], ['No', [tx`\angle A \cong \angle D`, tx`\angle B \cong \angle E`, tx`\angle C \cong \angle F`], { s: [], a: ['A', 'B', 'C'] }], ['No', [tx`\overline{AB} \cong \overline{DE}`, tx`\overline{BC} \cong \overline{EF}`, tx`\angle A \cong \angle D`], { s: ['AB', 'BC'], a: ['A'] }]];
        const k = R.int(0, 5), [cr, facts, mk] = cases[k], NO = 'No se puede asegurar que sean congruentes';
        const map = { A: 'D', B: 'E', C: 'F' }, nT = { AB: 1, BC: 2, CA: 3 }, nA = { A: 1, B: 2, C: 3 };
        const seg = [], ang = [];
        [['A', 'B'], ['B', 'C'], ['C', 'A']].forEach(([p, q]) => { const t = mk.s.includes(p + q) ? nT[p + q] : 0; seg.push([p, q, t ? { t } : {}], [map[p], map[q], t ? { t } : {}]); });
        const oth = (v, tri) => tri.filter(z => z !== v);
        mk.a.forEach(v => { const o = oth(v, ['A', 'B', 'C']); ang.push({ v, a: o[0], b: o[1], n: nA[v] }, { v: map[v], a: map[o[0]], b: map[o[1]], n: nA[v] }); });
        const fig = { kind: 'geo', pts: { A: [0, 0], B: [4, 0], C: [1.4, 2.6], D: [6, 0], E: [10, 0], F: [7.4, 2.6] }, seg, ang, alt: `Triángulos ABC y DEF con marcas: ${facts.map(f => f.replace(/\\(overline|angle|cong)/g, m => ({ '\\overline': 'segmento ', '\\angle': 'ángulo ', '\\cong': 'congruente con' })[m])).join('; ')}` };
        const eOf = t => (cr === 'No' ? (k === 4 ? 'aaa' : 'lla') : t === NO ? 'noSe' : ({ ALA: 'LAA', LAA: 'ALA' })[cr] === t ? 'incluido' : null);
        const ok = cr === 'No' ? NO : cr, wr = ['LAL', 'ALA', 'LLL', 'LAA', NO].filter(z => z !== ok).map(t => ({ t, mis: cr === 'No' ? 'criterio' : null, e: eOf(t) }));
        const P1 = [
          { t: 'El ángulo $\\angle B$ está entre $\\overline{AB}$ y $\\overline{BC}$: es el ángulo comprendido.', por: ['¿Cómo se sabe que está entre los dos lados?', 'Su vértice, $B$, es el punto donde se juntan los dos lados.'] },
          { t: 'El lado $\\overline{AB}$ une los vértices de $\\angle A$ y $\\angle B$: está entre los dos ángulos.', por: ['¿Cómo se sabe que está entre los dos ángulos?', 'Sus extremos, $A$ y $B$, son los vértices de los dos ángulos conocidos.'] },
          { t: 'Los datos son los tres lados. No hace falta ningún ángulo.', por: ['¿Por qué bastan los tres lados?', 'Con tres palitos de medidas fijas solo se arma un triángulo. No se puede deformar.'] },
          { t: 'El lado $\\overline{BC}$ no une los vértices de $\\angle A$ y $\\angle B$: no está entre ellos.', por: ['¿Por qué igual sirve?', 'Si dos ángulos son iguales, el tercero también, porque los tres suman $180^{\\circ}$. Así se vuelve ALA.'] },
          { t: 'Los datos son tres ángulos y ningún lado.', por: ['¿Por qué no basta?', 'Un triángulo y su ampliación tienen los mismos ángulos, pero distinto tamaño.'] },
          { t: 'El ángulo $\\angle A$ no está entre $\\overline{AB}$ y $\\overline{BC}$: el vértice común de esos lados es $B$.', por: ['¿Por qué eso importa?', 'Con dos lados y un ángulo que no está entre ellos, a veces se arman dos triángulos distintos.'] }
        ][k];
        const DESC = { LAL: 'dos lados y el ángulo entre ellos', ALA: 'dos ángulos y el lado entre ellos', LLL: 'los tres lados', LAA: 'dos ángulos y un lado que no está entre ellos' };
        return X(CON(R, ok, wr, true), {
          q: `En $\\triangle ABC$ y $\\triangle DEF$ se sabe que $${facts.join(',\\ ')}$. ¿Qué se puede concluir?`, fig, kind: 'concepto',
          sol: {
            v: 2, tipo: 'concepto', piden: 'El criterio que asegura la congruencia, si hay alguno.',
            metodo: { f: 'criterios-congruencia', t: 'Bastan tres datos bien elegidos: LLL, LAL, ALA o LAA. Con LLA o AAA no se puede asegurar.' },
            pasos: [
              P1,
              cr === 'No'
                ? { t: `Los datos son ${k === 4 ? 'AAA' : 'LLA'}, que no es criterio: no se puede asegurar que sean congruentes.`, por: ['¿Qué dicen los criterios?', 'Solo LLL, LAL, ALA y LAA aseguran triángulos congruentes.'] }
                : { t: `Los datos son ${DESC[cr]}: el criterio ${cr}.`, por: [`¿Qué asegura ${cr}?`, `Si ${DESC[cr]} son congruentes, los triángulos son congruentes.`] }
            ],
            si: {
              noSe: { t: `Sí se puede asegurar: los datos forman ${cr}, que es un criterio.`, paso: 2 },
              ...(cr === 'ALA' ? { incluido: { t: 'El lado $\\overline{AB}$ está entre los dos ángulos: es ALA, no LAA.', paso: 1 } } : {}),
              ...(cr === 'LAA' ? { incluido: { t: 'El lado $\\overline{BC}$ no está entre los dos ángulos: es LAA, no ALA.', paso: 1 } } : {}),
              ...(k === 4 ? { aaa: { t: 'Tres ángulos iguales solo aseguran la misma forma, no el mismo tamaño. AAA no es criterio.', paso: 1 } } : {}),
              ...(k === 5 ? { lla: { t: 'El ángulo $\\angle A$ no está entre los dos lados conocidos. Eso es LLA, que no es criterio.', paso: 1 } } : {})
            }, siSinError: 2
          },
          key: `c1${k}`
        });
      } },
      { d: 2, kind: 'concepto', tipo: 'Razón en una demostración', gen: R => {
        const pi = R.int(0, PROOFS.length - 1), pf = PROOFS[pi], rows = pf.rows.map((r, i) => i).filter(i => pf.rows[i][1] !== 'Dado'), k = R.pick(rows), ok = pf.rows[k][1];
        const crit = ['LAL', 'ALA', 'LLL', 'LAA'], pool = crit.includes(ok) ? crit.filter(z => z !== ok).concat(['Propiedad reflexiva']) : RZ.filter(z => z !== ok && z !== 'Dado');
        const esCrit = crit.includes(ok);
        return X(CON(R, ok, pool.map(t => ({ t, mis: crit.includes(ok) && crit.includes(t) ? 'criterio' : null, e: esCrit && crit.includes(t) ? 'criterio' : null }))), {
          q: `Dado: $${pf.dado}$. Demostrar: $${pf.dem}$. ¿Qué razón va en el casillero vacío? $$${proofTex(pf, k, 'r')}$$`, fig: pf.fig, kind: 'concepto',
          sol: {
            v: 2, tipo: 'concepto', piden: `La razón que justifica la fila ${k + 1} de la tabla.`,
            metodo: { f: 'demostracion-dos-columnas', t: 'Cada afirmación lleva una razón: un dato, una definición, un postulado o un teorema ya probado.' },
            pasos: [
              { t: `Lee la afirmación de la fila ${k + 1}: $${pf.rows[k][0]}$.`, por: ['¿Qué se busca?', 'La regla que hace verdadera esa afirmación. Tiene que ser un dato, una definición o un teorema.'] },
              esCrit
                ? { t: `Las filas anteriores dan ${RZ_CRIT[ok]}. Por eso la razón es ${ok}.`, por: [`¿Qué asegura ${ok}?`, RZ_DEF[ok]] }
                : { t: `La justifica la razón «${ok}».`, por: [`¿Qué dice «${ok}»?`, RZ_DEF[ok]] }
            ],
            si: esCrit ? { criterio: { t: `Las filas anteriores dan ${RZ_CRIT[ok]}. Eso es ${ok}.`, paso: 2 } } : {}, siSinError: 2
          },
          key: `c2${pi},${k}`
        });
      } },
      { d: 1, kind: 'problema', tipo: 'Partes correspondientes', tag: 'AMBOS', gen: R => {
        const x0 = R.int(2, 12), a = R.int(2, 6), c = R.int(1, a - 1), b = R.int(-8, 10), v = a * x0 + b, d = v - c * x0, w = R.int(0, 1);
        if (v < 3 || (w && (v < 20 || v > 160))) return null;
        const S = w ? [tx`m\angle B = (${lf(a, b)})^{\circ}`, tx`m\angle E = (${lf(c, d)})^{\circ}`, 'mide $\\angle E$'] : [tx`AB = ${lf(a, b)}`, tx`DE = ${lf(c, d)}`, 'mide $\\overline{DE}$'];
        const kk = a - c, U = d - b, ex = (m, n) => `${m === 1 ? '' : m + ' \\cdot '}${x0}${n ? ' ' + pm(n) : ''}`;
        const pasos = [
          { t: `En $\\triangle ABC \\cong \\triangle DEF$, ${w ? '$\\angle B$ y $\\angle E$' : '$\\overline{AB}$ y $\\overline{DE}$'} ocupan el mismo lugar: miden lo mismo.`, por: ['¿Cómo se sabe qué parte va con cuál?', 'Por el orden de las letras: la primera con la primera, la segunda con la segunda. $A$ va con $D$, y $B$ con $E$.'] },
          { t: `Iguala las expresiones: $${lf(a, b)} = ${lf(c, d)}$.`, por: ['¿Por qué se pueden igualar?', 'Son partes correspondientes de triángulos congruentes. Por eso miden lo mismo.'] },
          { t: `Deja las $x$ a la izquierda y los números a la derecha: $${tm(kk)} = ${U}$.`, por: ['¿Cómo se pasan los términos?', `Es una balanza: resta $${tm(c)}$ en los dos lados${b ? ` y ${b > 0 ? 'resta' : 'suma'} $${Math.abs(b)}$` : ''}. Queda $${a} - ${c} = ${kk}$ veces $x$.`] },
          ...(kk > 1 ? [{ t: `Divide para $${kk}$: $x = ${U} \\div ${kk} = ${x0}$.`, por: ['¿Por qué dividir?', `$${tm(kk)}$ significa $${kk}$ veces $x$. Dividir los dos lados para $${kk}$ deja una sola $x$.`] }] : []),
          { t: `Calcula ${w ? '$m\\angle E$' : '$DE$'}: $${ex(c, d)} = ${v}$.${w ? ` Mide $${v}^{\\circ}$.` : ''}`, por: ['¿Por qué no se responde con $x$?', `Piden ${w ? 'un ángulo' : 'una longitud'}, no $x$. Reemplaza $x$ en su expresión.`] }
        ];
        const n = pasos.length;
        return X(NX(v, [{ v: x0, mis: 'lectura', e: 'darX' }, { v: w ? 180 - v : 2 * v, mis: 'calculo', e: w ? 'suple' : null }, { v: v + c, mis: 'calculo' }], w ? { deg: true } : { pos: true }), {
          q: `$\\triangle ABC \\cong \\triangle DEF$. Si $${S[0]}$ y $${S[1]}$, ¿cuánto ${S[2]}?`,
          sol: {
            v: 2, piden: w ? 'La medida de $\\angle E$.' : 'La longitud de $\\overline{DE}$.',
            metodo: { f: 'partes-correspondientes', t: 'En triángulos congruentes, las partes que ocupan el mismo lugar en el nombre miden lo mismo.' },
            pasos,
            comp: `Reemplaza $x = ${x0}$ en la otra expresión: $${ex(a, b)} = ${v}$. Da lo mismo, como debe ser.`,
            si: {
              darX: { t: `$${x0}$ es el valor de $x$. Reemplázalo en la expresión de ${w ? '$m\\angle E$' : '$DE$'}.`, paso: n },
              ...(w ? { suple: { t: 'Restaste de $180^{\\circ}$. Los ángulos correspondientes miden lo mismo; no suman $180^{\\circ}$.', paso: 1 } } : {})
            }, siSinError: n
          },
          key: `c3${x0},${a},${b},${c},${w}`, sy: { e: `(lambda t: ${c}*t+(${d}))(solve(Eq(${a}*x+(${b}),${c}*x+(${d})),x)[0])` }
        });
      } },
      { d: 1, kind: 'concepto', tipo: 'Correspondencia en la congruencia', gen: R => {
        const L1 = ['A', 'B', 'C'], L2 = shuf(R, ['P', 'Q', 'R']), i = R.int(0, 2), j = (i + 1) % 3, w = R.int(0, 1);
        const nm = `\\triangle ${L1.join('')} \\cong \\triangle ${L2.join('')}`;
        const met = { f: 'partes-correspondientes', t: 'El orden de las letras en el nombre de la congruencia dice qué parte va con cuál.' };
        const p1 = { t: `Empareja las letras por su lugar: $${L1[0]}$ con $${L2[0]}$, $${L1[1]}$ con $${L2[1]}$ y $${L1[2]}$ con $${L2[2]}$.`, por: ['¿Por qué por su lugar?', 'Al escribir la congruencia, las letras van en el orden de la correspondencia: la primera con la primera, y así.'] };
        if (w === 0) {
          const ok = `$\\overline{${L1[i]}${L1[j]}}$`, wr = [[i, (i + 2) % 3], [j, (j + 1) % 3]].map(([p, q]) => ({ t: `$\\overline{${L1[p]}${L1[q]}}$`, e: 'otroLado' })).concat([{ t: `$\\overline{${L2[i]}${L2[j]}}$`, mis: 'lectura', e: 'mismo' }, { t: `$\\overline{${L1[j]}${L1[(j + 1) % 3]}}$`, mis: 'orden', e: 'otroLado' }]);
          return X(CON(R, ok, wr.filter(z => (z.t || z) !== ok)), { q: `Si $${nm}$, ¿qué segmento es congruente con $\\overline{${L2[i]}${L2[j]}}$?`, kind: 'concepto',
            sol: { v: 2, tipo: 'concepto', piden: `El lado de $\\triangle ABC$ que corresponde a $\\overline{${L2[i]}${L2[j]}}$.`, metodo: met,
              pasos: [
                p1,
                { t: `$${L2[i]}$ va con $${L1[i]}$, y $${L2[j]}$ va con $${L1[j]}$. Por eso $\\overline{${L2[i]}${L2[j]}} \\cong \\overline{${L1[i]}${L1[j]}}$.`, por: ['¿Por qué no fiarse de cómo se ven?', 'Un triángulo puede estar girado o reflejado. El nombre de la congruencia siempre manda.'] }
              ],
              si: {
                otroLado: { t: `Ese lado no corresponde. Empareja letra por letra: $${L2[i]}$ con $${L1[i]}$, y $${L2[j]}$ con $${L1[j]}$.`, paso: 2 },
                mismo: { t: 'Ese es el mismo segmento del enunciado. Piden su pareja en $\\triangle ABC$.', paso: 1 }
              }, siSinError: 2 }, key: `c4a${L2.join('')},${i}` });
        }
        const ok = `$\\angle ${L1[i]}$`, wr = L1.filter((_, k) => k !== i).map(z => ({ t: `$\\angle ${z}$`, mis: 'orden', e: 'otroAng' })).concat([{ t: `$\\angle ${L2[i]}$`, e: 'mismo' }, { t: `$\\angle ${L2[j]}$`, e: 'mismoTri' }]);
        return X(CON(R, ok, wr), { q: `Si $${nm}$, ¿qué ángulo es congruente con $\\angle ${L2[i]}$?`, kind: 'concepto',
          sol: { v: 2, tipo: 'concepto', piden: `El ángulo de $\\triangle ABC$ que corresponde a $\\angle ${L2[i]}$.`, metodo: met,
            pasos: [
              p1,
              { t: `$${L2[i]}$ ocupa el lugar ${i + 1} en el segundo nombre, igual que $${L1[i]}$ en el primero. Por eso $\\angle ${L2[i]} \\cong \\angle ${L1[i]}$.`, por: ['¿Por qué no fiarse de cómo se ven?', 'Un triángulo puede estar girado o reflejado. El nombre de la congruencia siempre manda.'] }
            ],
            si: {
              otroAng: { t: `Ese ángulo no corresponde. $${L2[i]}$ está en el lugar ${i + 1}, y en el primer nombre ese lugar es de $${L1[i]}$.`, paso: 2 },
              mismo: { t: 'Ese es el mismo ángulo del enunciado. Piden su pareja en $\\triangle ABC$.', paso: 1 },
              mismoTri: { t: `Ese ángulo está en el mismo triángulo que $\\angle ${L2[i]}$. Piden su pareja en $\\triangle ABC$.`, paso: 1 }
            }, siSinError: 2 }, key: `c4b${L2.join('')},${i}` });
      } },
      { d: 3, kind: 'pasos', tipo: 'Afirmación que falta en una demostración', gen: R => {
        const pi = R.int(0, PROOFS.length - 1), pf = PROOFS[pi], rows = pf.rows.map((r, i) => i).filter(i => pf.rows[i][1] !== 'Dado'), k = R.pick(rows), ok = `$${pf.rows[k][0]}$`;
        const rz = pf.rows[k][1];
        const wr = pf.bad.map(t => ({ t: `$${t}$`, mis: 'orden', e: 'orden' })).concat(pf.rows.filter((_, i) => i !== k).map(r => ({ t: `$${r[0]}$`, e: 'otraFila' })));
        return X(CON(R, ok, wr.filter(z => (z.t || z) !== ok)), {
          q: `Dado: $${pf.dado}$. Demostrar: $${pf.dem}$. ¿Qué afirmación va en el casillero vacío? $$${proofTex(pf, k, 's')}$$`, fig: pf.fig, kind: 'pasos',
          sol: {
            v: 2, piden: `La afirmación que va en la fila ${k + 1} de la tabla.`,
            metodo: { f: 'demostracion-dos-columnas', t: 'Cada fila tiene una afirmación y la razón que la justifica. La razón dice qué tipo de afirmación falta.' },
            pasos: [
              { t: `Lee la razón de la fila ${k + 1}: «${rz}».`, por: ['¿Para qué sirve la razón?', 'Dice qué regla se usó. La afirmación tiene que ser justo lo que esa regla asegura.'] },
              { t: `Esa razón asegura $${pf.rows[k][0]}$.`, por: [`¿Qué dice «${rz}»?`, RZ_DEF[rz]] },
              { t: 'Revisa el orden de las letras: cada vértice va con su pareja.', por: ['¿Por qué importa el orden?', 'En una congruencia, la primera letra va con la primera, la segunda con la segunda. Otro orden empareja partes distintas.'] }
            ],
            comp: 'Mira la figura: las marcas iguales están justo en las partes que nombra la afirmación.',
            si: {
              orden: { t: `Esa afirmación empareja partes que no se corresponden, o cambia el orden de las letras. «${rz}» no la asegura.`, paso: 3 },
              otraFila: { t: 'Esa afirmación ya aparece en otra fila. Cada fila agrega algo nuevo.', paso: 1 }
            }, siSinError: 2
          },
          key: `c5${pi},${k}`
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Triángulo isósceles: perímetro', tag: 'AMBOS', gen: R => {
        const x0 = R.int(2, 9), a = R.int(2, 5), c = R.int(1, a - 1), b = R.int(-5, 6), L = a * x0 + b, d = L - c * x0, base = R.int(2, 2 * L - 1), P = 2 * L + base;
        if (L < 3) return null;
        const kk = a - c, U = d - b, ex = (m, n) => `${m === 1 ? '' : m + ' \\cdot '}${x0}${n ? ' ' + pm(n) : ''}`;
        const pasos = [
          { t: `Los lados congruentes miden lo mismo: $${lf(a, b)} = ${lf(c, d)}$.`, por: ['¿Qué quiere decir $\\overline{AB} \\cong \\overline{AC}$?', 'Que los dos segmentos miden lo mismo. Por eso sus expresiones se pueden igualar.'] },
          { t: `Deja las $x$ a la izquierda y los números a la derecha: $${tm(kk)} = ${U}$.`, por: ['¿Cómo se pasan los términos?', `Es una balanza: resta $${tm(c)}$ en los dos lados${b ? ` y ${b > 0 ? 'resta' : 'suma'} $${Math.abs(b)}$` : ''}. Queda $${a} - ${c} = ${kk}$ veces $x$.`] },
          ...(kk > 1 ? [{ t: `Divide para $${kk}$: $x = ${U} \\div ${kk} = ${x0}$.`, por: ['¿Por qué dividir?', `$${tm(kk)}$ significa $${kk}$ veces $x$. Dividir los dos lados para $${kk}$ deja una sola $x$.`] }] : []),
          { t: `Calcula los lados iguales: $AB = ${ex(a, b)} = ${L}$, y $AC$ también mide $${L}$.`, por: ['¿Por qué no se responde con $x$?', 'Piden el perímetro, no $x$. Con $x$ se calculan los lados.'] },
          { t: `Suma los tres lados: $P = ${L} + ${L} + ${base} = ${P}$.`, por: ['¿Qué es el perímetro?', 'Es el largo del contorno: la suma de todos los lados.'] }
        ];
        const n = pasos.length;
        return X(NX(P, [{ v: L + base, mis: 'calculo', e: 'dosLados' }, { v: x0, mis: 'lectura', e: 'darX' }, { v: 3 * L, mis: 'lectura', e: 'tresIguales' }], { pos: true }), {
          q: `En $\\triangle ABC$, $\\overline{AB} \\cong \\overline{AC}$, con $AB = ${lf(a, b)}$, $AC = ${lf(c, d)}$ y $BC = ${base}$. ¿Cuál es el perímetro del triángulo?`,
          sol: {
            v: 2, piden: 'El perímetro: la suma de los tres lados.',
            metodo: { f: 'triangulo-isosceles', t: 'Los lados congruentes miden lo mismo. Se igualan, se halla $x$ y se suman los tres lados.' },
            pasos,
            comp: `Reemplaza $x = ${x0}$ en $AC$: $${ex(c, d)} = ${L}$, igual que $AB$.`,
            si: {
              dosLados: { t: `Sumaste $AB$ y $BC$, y faltó $AC$. El perímetro suma los tres lados.`, paso: n },
              darX: { t: `$${x0}$ es el valor de $x$, no el perímetro. Con $x$ se calculan los lados.`, paso: n - 1 },
              tresIguales: { t: `Tomaste los tres lados iguales. Solo $AB$ y $AC$ son iguales; $BC$ mide $${base}$.`, paso: n }
            }, siSinError: n
          },
          key: `c6${x0},${a},${b},${c},${base}`, sy: { e: `2*(lambda t: ${a}*t+(${b}))(solve(Eq(${a}*x+(${b}),${c}*x+(${d})),x)[0])+${base}` }
        });
      } }
    ]
  };

  // ---------- 5.5 Semejanza, Tales y Pitágoras ----------
  const RAIZ = s => { let f = 1; for (let i = 2; i * i <= s; i++) if (s % (i * i) === 0) f = i; const m = s / (f * f); return { f, m, paso: L => (m === 1 ? { t: `Saca la raíz cuadrada: $${L} = \\sqrt{${s}} = ${f}$.`, por: ['¿Por qué la raíz?', `Buscas el número que multiplicado por sí mismo da $${s}$: $${f} \\cdot ${f} = ${s}$.`] } : f > 1 ? { t: `Saca la raíz y simplifica: $${L} = \\sqrt{${s}} = \\sqrt{${f * f} \\cdot ${m}} = ${f}\\sqrt{${m}}$.`, por: ['¿Cómo se simplifica la raíz?', `$${f * f}$ es un cuadrado perfecto: $${f} \\cdot ${f} = ${f * f}$. Sale de la raíz como $${f}$, y el $${m}$ se queda adentro.`] } : { t: `Saca la raíz cuadrada: $${L} = \\sqrt{${s}}$.`, por: ['¿Por qué se deja como raíz?', `$${s}$ no es un cuadrado perfecto ni tiene uno como factor. La respuesta exacta es $\\sqrt{${s}}$.`] }) }; };
  const rtFig = (lab, alt) => ({ kind: 'geo', pts: { A: [0, 0], B: [4, 0], C: [0, 3] }, seg: [['A', 'B', { l: lab.c1 }], ['A', 'C', { l: lab.c2 }], ['B', 'C', { l: lab.h }]], ang: [{ v: 'A', a: 'B', b: 'C', right: true }], alt });
  C.mt55 = {
    objetivo: ['Usar el teorema de Pitágoras y su recíproco', 'Resolver proporciones en triángulos semejantes y con el teorema de Tales', 'Usar que las áreas de figuras semejantes cambian con $k^2$'],
    teoria: BOARD({
      idea: '<p>Figuras semejantes ($\\sim$) tienen la misma forma: sus ángulos son iguales y sus lados son proporcionales (se multiplican por la misma razón $k$).</p>',
      regla: 'Pitágoras: en un triángulo rectángulo $c^2 = a^2 + b^2$ ($c$ = hipotenusa, opuesta al ángulo recto). Semejanza: $\\dfrac{a\'}{a} = \\dfrac{b\'}{b} = \\dfrac{c\'}{c} = k$. Tales: si $\\overline{DE} \\parallel \\overline{BC}$ en $\\triangle ABC$, entonces $\\dfrac{AD}{DB} = \\dfrac{AE}{EC}$. Si los lados se multiplican por $k$, el área se multiplica por $k^2$ (y el volumen por $k^3$).',
      si: '<p>Alturas con sombras, escaleras apoyadas en paredes, maquetas y planos a escala, distancias en una cuadrícula.</p>',
      no: '<p>$c \\ne a + b$: la hipotenusa es menor que la suma de los catetos. En semejanza no se suma la misma cantidad a todos los lados: se multiplica.</p>',
      porque: '<p>Pitágoras: un cuadrado de lado $a + b$ se puede llenar con 4 triángulos iguales y un cuadrado de lado $c$, o con los mismos 4 triángulos, un cuadrado de lado $a$ y uno de lado $b$; las áreas que sobran son iguales: $c^2 = a^2 + b^2$.</p>'
    }),
    ej: [[0, 2], [2, 3], [7, 4]],
    errores: ['Sumar los catetos para obtener la hipotenusa.', 'Restar cuadrados cuando hay que sumarlos (o al revés).', 'Sumar la diferencia en lugar de multiplicar por la razón.', 'Multiplicar el área por $k$ en lugar de $k^2$.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Pitágoras: hipotenusa', micro: 'pit', gen: R => {
        const T = R.pick([[3, 4], [5, 12], [8, 15], [6, 8], [1, 2], [2, 3], [1, 3], [2, 5], [3, 5], [4, 7], [2, 4], [3, 6]]), k = R.pick([1, 1, 2, 3]), a = T[0] * k, b = T[1] * k, s = a * a + b * b, ans = { c: 1, r: s };
        const rz = RAIZ(s);
        return X(NX(ans, [{ v: a + b, mis: 'pitagoras', e: 'sumaLados' }, { v: s, mis: 'calculo', e: 'sinRaiz' }, { v: Math.abs(b * b - a * a) ? { c: 1, r: Math.abs(b * b - a * a) } : null, mis: 'pitagoras', e: 'resta' }]), {
          q: `Los catetos de un triángulo rectángulo miden ${a} y ${b}. ¿Cuánto mide la hipotenusa?`, fig: rtFig({ c1: String(b), c2: String(a), h: 'c' }, `Triángulo rectángulo con catetos ${a} y ${b} e hipotenusa c`),
          sol: {
            v: 2, piden: 'La hipotenusa $c$, el lado frente al ángulo recto.',
            metodo: { f: 'pitagoras', t: 'En un triángulo rectángulo, $c^2 = a^2 + b^2$, donde $c$ es la hipotenusa.' },
            pasos: [
              { t: `Usa Pitágoras con los catetos: $c^2 = ${a}^2 + ${b}^2$.`, por: ['¿Qué dice el teorema de Pitágoras?', 'En un triángulo rectángulo, la hipotenusa al cuadrado es igual a la suma de los catetos al cuadrado.'] },
              { t: `Calcula y suma los cuadrados: $${a * a} + ${b * b} = ${s}$. Entonces $c^2 = ${s}$.`, por: ['¿Qué es elevar al cuadrado?', `Multiplicar el número por sí mismo: $${a} \\cdot ${a} = ${a * a}$ y $${b} \\cdot ${b} = ${b * b}$.`] },
              rz.paso('c')
            ],
            comp: `La hipotenusa es el lado más largo, pero más corta que los catetos juntos. Debe estar entre $${Math.max(a, b)}$ y $${a + b}$.`,
            si: {
              sumaLados: { t: `Sumaste los catetos. Pitágoras suma sus cuadrados, no los lados: $c^2 = ${a * a} + ${b * b}$.`, paso: 1 },
              sinRaiz: { t: `$${s}$ es $c^2$, no $c$. Falta sacar la raíz cuadrada.`, paso: 3 },
              resta: { t: 'Restaste los cuadrados. Para hallar la hipotenusa, los cuadrados de los catetos se suman.', paso: 1 }
            }, siSinError: 3
          },
          key: `s1${a},${b}`, sy: { e: `sqrt(${a}**2+${b}**2)` }
        });
      } },
      { d: 1, kind: 'problema', tipo: 'Pitágoras: cateto', micro: 'pit', gen: R => {
        const T = R.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [2, null, 3], [3, null, 4], [4, null, 6], [5, null, 7]]), k = R.pick([1, 1, 2]), a = T[0] * k, c = T[2] * k, d2 = c * c - a * a, ans = { c: 1, r: d2 };
        const rz = RAIZ(d2);
        return X(NX(ans, [{ v: { c: 1, r: c * c + a * a }, mis: 'pitagoras', e: 'suma' }, { v: c - a, mis: 'pitagoras', e: 'restaLados' }, { v: d2, mis: 'calculo', e: 'sinRaiz' }]), {
          q: `En un triángulo rectángulo la hipotenusa mide ${c} y un cateto mide ${a}. ¿Cuánto mide el otro cateto?`, fig: rtFig({ c1: 'b', c2: String(a), h: String(c) }, `Triángulo rectángulo con hipotenusa ${c}, un cateto ${a} y el otro cateto b`),
          sol: {
            v: 2, piden: 'El cateto $b$ que falta.',
            metodo: { f: 'pitagoras', t: 'En un triángulo rectángulo, $a^2 + b^2 = c^2$. Si falta un cateto, se despeja restando.' },
            pasos: [
              { t: `La hipotenusa mide $${c}$. Pitágoras: $b^2 + ${a}^2 = ${c}^2$.`, por: ['¿Qué dice el teorema de Pitágoras?', 'En un triángulo rectángulo, la hipotenusa al cuadrado es igual a la suma de los catetos al cuadrado.'] },
              { t: `Despeja $b^2$: $b^2 = ${c * c} - ${a * a} = ${d2}$.`, por: ['¿Por qué se resta?', `Es una balanza: resta $${a}^2 = ${a * a}$ en los dos lados. Así $b^2$ queda sola.`] },
              rz.paso('b')
            ],
            comp: `Un cateto siempre es más corto que la hipotenusa, que mide $${c}$. Así que $b$ debe ser menor que $${c}$.`,
            si: {
              suma: { t: `Sumaste los cuadrados, como si buscaras la hipotenusa. Aquí la hipotenusa ya es $${c}$: se resta.`, paso: 2 },
              restaLados: { t: `Restaste los lados. Pitágoras resta sus cuadrados: $${c * c} - ${a * a}$.`, paso: 2 },
              sinRaiz: { t: `$${d2}$ es $b^2$, no $b$. Falta sacar la raíz cuadrada.`, paso: 3 }
            }, siSinError: 3
          },
          key: `s2${a},${c}`, sy: { e: `sqrt(${c}**2-${a}**2)` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Triángulos semejantes', gen: R => {
        const a = R.int(2, 9), b = R.int(2, 12), k = R.pick([F(2), F(3), F(3, 2), F(5, 2), F(4, 3), F(1, 2)]), a2 = mul(a, k), ans = mul(b, k);
        if (!isInt(a2) || a === b || ans.d > 2) return null;
        const K = M.terminating(k) ? num(val(k)) : fr(k), res = num(val(ans)), gr = val(k) > 1;
        return X(NX(ans, [{ v: add(b, sub(a2, a)), mis: 'proporcion-aditiva', e: 'suma' }, { v: div(mul(b, a), a2), mis: 'inversa-directa', e: 'inversa' }, { v: a2, mis: 'lectura', e: 'dato' }], { dec: true }), {
          q: `$\\triangle ABC \\sim \\triangle DEF$, con $AB = ${a}$, $BC = ${b}$ y $DE = ${fr(a2)}$. ¿Cuánto mide $EF$?` + ESC,
          fig: { kind: 'geo', pts: { A: [0, 0], B: [3, 0], C: [0.9, 1.8], D: [4.5, 0], E: [4.5 + 3 * val(k), 0], F: [4.5 + 0.9 * val(k), 1.8 * val(k)] }, seg: [['A', 'B', { l: String(a) }], ['B', 'C', { l: String(b) }], ['C', 'A'], ['D', 'E', { l: num(val(a2)) }], ['E', 'F', { l: '?' }], ['F', 'D']], alt: `Triángulos semejantes ABC y DEF; AB = ${a}, BC = ${b}, DE = ${num(val(a2))} y se pregunta EF` },
          sol: {
            v: 2, piden: 'La longitud de $\\overline{EF}$, el lado que corresponde a $\\overline{BC}$.',
            metodo: { f: 'semejanza', t: 'En triángulos semejantes, cada lado es su pareja multiplicada por un mismo número: la razón de semejanza.' },
            pasos: [
              { t: '$\\overline{AB}$ va con $\\overline{DE}$, y $\\overline{BC}$ va con $\\overline{EF}$.', por: ['¿Cómo se sabe qué lado va con cuál?', 'Por el orden de las letras en $\\triangle ABC \\sim \\triangle DEF$: $A$ con $D$, $B$ con $E$, $C$ con $F$.'] },
              { t: `Halla la razón: $DE \\div AB = ${fr(a2)} \\div ${a} = ${K}$.`, por: ['¿Qué es la razón de semejanza?', 'Es el número por el que se multiplica cada lado de $\\triangle ABC$ para obtener su pareja. Es el mismo para todos los lados.'] },
              { t: `Multiplica $BC$ por la razón: $EF = ${K} \\cdot ${b} = ${res}$.`, por: ['¿Por qué se multiplica $BC$?', '$\\overline{EF}$ es la pareja de $\\overline{BC}$. Todos los lados cambian por el mismo número.'] }
            ],
            comp: `$DE$ es ${gr ? 'mayor' : 'menor'} que $AB$, así que $EF$ debe ser ${gr ? 'mayor' : 'menor'} que $BC = ${b}$. Lo es: $${res}$.`,
            si: {
              suma: { t: `Sumaste a $BC$ la diferencia $${fr(a2)} - ${a}$. En la semejanza los lados se multiplican por la razón; no se suman.`, paso: 2 },
              inversa: { t: 'Usaste la razón al revés, $AB \\div DE$. Para ir de $\\triangle ABC$ a $\\triangle DEF$ se usa $DE \\div AB$.', paso: 2 },
              dato: { t: `$${fr(a2)}$ es $DE$, un dato. Piden $EF$.`, paso: 3 }
            }, siSinError: 3
          },
          key: `s3${a},${b},${fr(k)}`, sy: { e: `Rational(${a2.n},${a2.d})/${a}*${b}` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Teorema de Tales', gen: R => {
        const p = R.int(2, 9), q = R.int(2, 9), r = R.int(2, 12), ans = F(r * q, p);
        if (p === q || ans.d > 2) return null;
        const res = num(val(ans));
        return X(NX(ans, [{ v: F(r * p, q), mis: 'inversa-directa', e: 'alReves' }, { v: r + q - p > 0 ? r + q - p : null, mis: 'proporcion-aditiva', e: 'suma' }, { v: add(ans, r), mis: 'lectura', e: 'todoAC' }], { dec: true, pos: true }), {
          q: `En $\\triangle ABC$, $\\overline{DE} \\parallel \\overline{BC}$ con $D$ en $\\overline{AB}$ y $E$ en $\\overline{AC}$. Si $AD = ${p}$, $DB = ${q}$ y $AE = ${r}$, ¿cuánto mide $EC$?` + ESC,
          fig: { kind: 'geo', pts: { A: [1.5, 4], B: [0, 0], C: [5, 0], D: [0.75, 2], E: [3.25, 2] }, seg: [['A', 'D', { l: String(p) }], ['D', 'B', { l: String(q) }], ['A', 'E', { l: String(r) }], ['E', 'C', { l: '?' }], ['D', 'E', { p: 1 }], ['B', 'C', { p: 1 }]], alt: `Triángulo ABC con DE paralelo a BC; AD = ${p}, DB = ${q}, AE = ${r} y se pregunta EC` },
          sol: {
            v: 2, piden: 'La longitud de $\\overline{EC}$, el pedazo de abajo del lado $\\overline{AC}$.',
            metodo: { f: 'teorema-tales', t: 'Teorema de Tales: una paralela a un lado corta a los otros dos en pedazos proporcionales.' },
            pasos: [
              { t: 'Como $\\overline{DE} \\parallel \\overline{BC}$, los dos lados quedan cortados en la misma proporción.', por: ['¿Qué dice el teorema de Tales?', 'Si una recta paralela a un lado corta a los otros dos, los parte en pedazos proporcionales.'] },
              { t: `Plantea: $\\dfrac{AD}{DB} = \\dfrac{AE}{EC}$, o sea $\\dfrac{${p}}{${q}} = \\dfrac{${r}}{EC}$.`, por: ['¿Por qué arriba van los pedazos de arriba?', 'Cada fracción compara el pedazo de arriba con el de abajo de un mismo lado. Así las dos fracciones son iguales.'] },
              { t: `Despeja con producto cruzado: $EC = ${r} \\cdot ${q} \\div ${p} = ${r * q} \\div ${p} = ${res}$.`, por: ['¿Qué es el producto cruzado?', `En dos fracciones iguales, se multiplica en cruz. Aquí $${p} \\cdot EC = ${q} \\cdot ${r}$, y luego se divide para $${p}$.`] }
            ],
            comp: `Producto cruzado: $${p} \\cdot ${res} = ${p * val(ans)}$ y $${q} \\cdot ${r} = ${q * r}$. Coinciden.`,
            si: {
              alReves: { t: `Pusiste $${p}$ y $${q}$ al revés. $AD$ y $AE$ son los pedazos de arriba: van en el mismo lugar de cada fracción.`, paso: 2 },
              suma: { t: 'Sumaste la diferencia de los pedazos. Tales usa proporciones: se multiplica y se divide, no se suma.', paso: 2 },
              todoAC: { t: `$${num(val(add(ans, r)))}$ es todo $AC$. Piden solo el pedazo $EC$.`, paso: 3 }
            }, siSinError: 3
          },
          key: `s4${p},${q},${r}`, sy: { e: `Rational(${r * q},${p})` }
        });
      } },
      { d: 2, kind: 'concepto', tipo: 'Áreas de figuras semejantes', gen: R => {
        const a = R.int(1, 4), b = R.int(a + 1, 6), A = R.pick([2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20]) * a * a, ans = F(A * b * b, a * a), fig = R.pick(['dos triángulos semejantes', 'dos rectángulos semejantes', 'dos terrenos con la misma forma (uno es ampliación del otro)']);
        if (ans.d > 1 || gcd(a, b) !== 1) return null;
        const kT = a === 1 ? `${b}` : `\\dfrac{${b}}{${a}}`, k2 = a === 1 ? `${b * b}` : `\\dfrac{${b * b}}{${a * a}}`, Aa = A / (a * a);
        return X(NX(ans, [{ v: F(A * b, a), mis: 'area-k', e: 'lineal' }, { v: F(A * b * b * b, a * a * a), mis: 'calculo', e: 'cubo' }, { v: A + (b - a), mis: 'proporcion-aditiva' }], { pos: true }), {
          q: `Se tienen ${fig}. Sus lados correspondientes están en la razón $${a} : ${b}$. Si el área de la figura menor es ${A} cm², ¿cuál es el área de la mayor, en cm²?`,
          sol: {
            v: 2, piden: 'El área de la figura mayor, en cm².',
            metodo: { f: 'area-semejantes', t: 'Si los lados se multiplican por $k$, el área se multiplica por $k^2$.' },
            pasos: [
              { t: `Halla la razón de los lados: $k = ${kT}$.`, por: [`¿Qué dice la razón $${a} : ${b}$?`, `Cada lado de la figura mayor mide $${kT}$ veces su pareja en la menor.`] },
              { t: `El área cambia con $k^2$: $${a === 1 ? `${b}^{2}` : `\\left(${kT}\\right)^{2}`} = ${k2}$.`, por: ['¿Por qué al cuadrado?', 'El área usa dos medidas, largo y ancho. Cada una se multiplica por $k$, así que el área se multiplica por $k \\cdot k$.'] },
              { t: a === 1 ? `Multiplica: $${A} \\cdot ${b * b} = ${fr(ans)}$. Son $${fr(ans)}$ cm².` : `Multiplica: $${A} \\cdot ${k2} = ${fr(ans)}$. Son $${fr(ans)}$ cm².`, por: ['¿Cómo se hace de cabeza?', a === 1 ? `Descompón: $${A} \\cdot ${b * b}$ es ${b * b} veces $${A}$.` : `Divide primero: $${A} \\div ${a * a} = ${Aa}$. Luego $${Aa} \\cdot ${b * b} = ${fr(ans)}$.`] }
            ],
            comp: `Con cuadrados: uno de lado $${a}$ tiene área $${a * a}$, y uno de lado $${b}$, área $${b * b}$. El área crece más rápido que los lados.`,
            si: {
              lineal: { t: 'Multiplicaste el área por $k$. Pero el área usa dos medidas, así que cambia con $k^2$.', paso: 2 },
              cubo: { t: 'Usaste $k^3$. Eso es para volúmenes; el área cambia con $k^2$.', paso: 2 }
            }, siSinError: 3
          },
          key: `s5${a},${b},${A}`, sy: { e: `${A}*Rational(${b},${a})**2` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Alturas con sombras', gen: R => {
        const h = R.pick([F(3, 2), F(8, 5), F(17, 10), F(9, 5), F(2)]), s = R.pick([F(1), F(6, 5), F(2), F(5, 2), F(3)]), S = R.int(4, 20), ans = div(mul(h, S), s);
        if (!M.terminating(ans) || ans.d > 20) return null;
        const hs = num(val(h)), ss = num(val(s)), res = num(val(ans)), hS = num(val(mul(h, S)));
        return X(NX(ans, [{ v: div(mul(s, S), h), mis: 'inversa-directa', e: 'alReves' }, { v: add(S, sub(h, s)), mis: 'proporcion-aditiva', e: 'suma' }, { v: mul(h, S), mis: 'calculo', e: 'sinDividir' }], { dec: true, u: 'm', pos: true }), {
          q: `A la misma hora, una persona de $${num(val(h))}\\ \\mathrm{m}$ de estatura proyecta una sombra de $${num(val(s))}\\ \\mathrm{m}$ y un árbol proyecta una sombra de $${S}\\ \\mathrm{m}$. ¿Cuánto mide el árbol?`,
          sol: {
            v: 2, piden: 'La altura $H$ del árbol, en metros.',
            metodo: { f: 'semejanza', t: 'La persona y el árbol forman con sus sombras triángulos semejantes. Por eso altura entre sombra da lo mismo en los dos.' },
            pasos: [
              { t: 'Los rayos del sol llegan paralelos: persona y árbol forman triángulos semejantes con sus sombras.', por: ['¿Por qué son semejantes?', 'Los dos tienen un ángulo recto con el piso y el mismo ángulo de los rayos. Dos ángulos iguales bastan para la semejanza.'] },
              { t: `Plantea altura entre sombra: $\\dfrac{H}{${S}} = \\dfrac{${hs}}{${ss}}$.`, por: ['¿Por qué altura entre sombra?', 'En triángulos semejantes, la razón entre dos lados es la misma. Aquí, altura entre sombra.'] },
              { t: `Despeja: $H = ${hs} \\cdot ${S} \\div ${ss} = ${hS} \\div ${ss} = ${res}$.`, por: ['¿Cómo se despeja $H$?', `Multiplica los dos lados por $${S}$. Así $H$ queda sola.`] }
            ],
            comp: `Revisa el tamaño: la sombra del árbol es más larga que la de la persona. Entonces el árbol debe medir más de $${hs}$ m, y $${res}$ m cumple.`,
            si: {
              alReves: { t: 'Pusiste la proporción al revés. Si arriba va la altura del árbol, arriba también va la altura de la persona.', paso: 2 },
              suma: { t: 'Sumaste una diferencia. En la semejanza las medidas se multiplican por el mismo número; no se suman.', paso: 2 },
              sinDividir: { t: `Multiplicaste $${hs} \\cdot ${S}$, pero faltó dividir para la sombra de la persona, $${ss}$.`, paso: 3 }
            }, siSinError: 3
          },
          key: `s6${fr(h)},${fr(s)},${S}`, sy: { e: `Rational(${h.n},${h.d})*${S}/Rational(${s.n},${s.d})` }
        });
      } },
      { d: 1, kind: 'concepto', tipo: '¿Es un triángulo rectángulo?', micro: 'pit', gen: R => {
        const T = R.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]), k = R.pick([1, 2, 3]), ok = T.map(v => v * k);
        if (ok[2] > 60) return null;
        const near = [[ok[0], ok[1], ok[2] + 1], [ok[0] + 1, ok[1], ok[2]], [ok[0], ok[1], ok[0] + ok[1] - 1], [ok[0] * 2, ok[1], ok[2] + ok[0]], [ok[0], ok[1] + 2, ok[2] + 1]];
        const S = t => `${t[0]}, ${t[1]} y ${t[2]}`;
        const malos = near.filter(t => t[0] * t[0] + t[1] * t[1] !== t[2] * t[2] && t[0] + t[1] > t[2]);
        const si = {};
        malos.forEach((t, i) => { const m = Math.max(...t), o = t.filter((_, j) => j !== t.indexOf(m)); si['n' + i] = { t: `Con ${S(t)}: $${o[0]}^2 + ${o[1]}^2 = ${o[0] * o[0] + o[1] * o[1]}$, pero $${m}^2 = ${m * m}$. No coinciden.`, paso: 2 }; });
        return X(CON(R, S(ok), malos.map((t, i) => ({ t: S(t), mis: t[2] === ok[0] + ok[1] - 1 ? 'pitagoras' : null, e: 'n' + i }))), {
          q: '¿Con cuál de estas medidas se forma un triángulo RECTÁNGULO?', kind: 'concepto',
          sol: {
            v: 2, tipo: 'concepto', piden: 'Las tres medidas que cumplen el teorema de Pitágoras.',
            metodo: { f: 'pitagoras', t: 'Recíproco de Pitágoras. Si el lado mayor al cuadrado es la suma de los otros dos al cuadrado, hay ángulo recto.' },
            pasos: [
              { t: 'Para cada terna, compara el cuadrado del lado mayor con la suma de los cuadrados de los otros dos.', por: ['¿Por qué el lado mayor?', 'En un triángulo rectángulo, la hipotenusa es siempre el lado más largo.'] },
              { t: `Con ${S(ok)}: $${ok[0]}^2 + ${ok[1]}^2 = ${ok[0] * ok[0]} + ${ok[1] * ok[1]} = ${ok[2] * ok[2]}$, y $${ok[2]}^2 = ${ok[2] * ok[2]}$. Se cumple.`, por: ['¿Por qué eso prueba que es rectángulo?', 'Pitágoras también vale al revés: si los cuadrados cumplen la igualdad, el ángulo frente al lado mayor mide $90^{\\circ}$.'] }
            ],
            si, siSinError: 2
          },
          key: `s7${ok.join(',')}`
        });
      } },
      { d: 2, kind: 'pasos', tipo: 'Pitágoras en un problema', micro: 'pit', gen: R => {
        const T = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25]]), w = R.int(0, 1);
        const [c0, c1, c2] = T, met = { f: 'pitagoras', t: 'En un triángulo rectángulo, $c^2 = a^2 + b^2$, donde $c$ es la hipotenusa.' };
        if (w === 0) return X(NX(T[1], [{ v: T[2] - T[0], mis: 'pitagoras', e: 'restaLados' }, { v: { c: 1, r: T[2] * T[2] + T[0] * T[0] }, mis: 'pitagoras', e: 'suma' }, { v: T[0], mis: 'lectura', e: 'dato' }], { u: 'm', pos: true }), { q: `Una escalera de ${T[2]} m se apoya en una pared vertical. Su pie está a ${T[0]} m de la pared. ¿A qué altura de la pared llega la escalera?`, fig: { kind: 'geo', pts: { _s: [0, 0], _p: [0, 4], P: [3, 0], T: [0, 4] }, lab: false, seg: [['_s', 'P', { l: T[0] + ' m' }], ['_s', '_p', { w: true }], ['P', 'T', { l: T[2] + ' m' }]], ang: [{ v: '_s', a: 'P', b: '_p', right: true }], alt: `Escalera de ${T[2]} metros apoyada en una pared, con el pie a ${T[0]} metros de la pared` },
          sol: {
            v: 2, piden: 'La altura $h$ a la que llega la escalera, en metros.', metodo: met,
            pasos: [
              { t: `Pared, piso y escalera forman un triángulo rectángulo. La escalera, de $${c2}$ m, es la hipotenusa.`, por: ['¿Por qué la escalera es la hipotenusa?', 'La pared y el piso forman el ángulo recto. La escalera queda frente a ese ángulo.'] },
              { t: `Pitágoras: $h^2 + ${c0}^2 = ${c2}^2$. Despeja: $h^2 = ${c2 * c2} - ${c0 * c0} = ${c1 * c1}$.`, por: ['¿Por qué se resta?', `Es una balanza: resta $${c0}^2 = ${c0 * c0}$ en los dos lados.`] },
              { t: `Saca la raíz: $h = ${c1}$, porque $${c1} \\cdot ${c1} = ${c1 * c1}$. Llega a $${c1}$ m.`, por: ['¿Por qué solo la raíz positiva?', 'Es una altura, y una longitud nunca es negativa.'] }
            ],
            comp: `Reemplaza en el enunciado: $${c0}^2 + ${c1}^2 = ${c0 * c0} + ${c1 * c1} = ${c2 * c2}$, que es $${c2}^2$.`,
            si: {
              restaLados: { t: `Restaste los lados. Pitágoras resta sus cuadrados: $${c2 * c2} - ${c0 * c0}$.`, paso: 2 },
              suma: { t: 'Sumaste los cuadrados, como si la escalera fuera un cateto. La escalera es la hipotenusa: se resta.', paso: 1 },
              dato: { t: `$${c0}$ m es la distancia del pie a la pared. Piden la altura.`, paso: 3 }
            }, siSinError: 3
          }, key: `s8a${T.join(',')}`, sy: { e: `sqrt(${T[2]}**2-${T[0]}**2)` } });
        return X(NX(T[2], [{ v: T[0] + T[1], mis: 'pitagoras', e: 'sumaLados' }, { v: 2 * (T[0] + T[1]), mis: 'perim-area', e: 'perimetro' }, { v: T[1], mis: 'lectura', e: 'dato' }], { u: 'm', pos: true }), { q: `Un terreno rectangular mide ${T[0]} m por ${T[1]} m. ¿Cuánto mide el camino recto que lo cruza de una esquina a la esquina opuesta?`, fig: { kind: 'geo', pts: { A: [0, 0], B: [4, 0], C: [4, 3], D: [0, 3] }, lab: false, seg: [['A', 'B', { l: T[1] + ' m' }], ['B', 'C', { l: T[0] + ' m' }], ['C', 'D'], ['D', 'A'], ['A', 'C', { d: true, l: '?' }]], alt: `Rectángulo de ${T[0]} por ${T[1]} metros con su diagonal punteada` },
          sol: {
            v: 2, piden: 'El largo $d$ de la diagonal del terreno, en metros.', metodo: met,
            pasos: [
              { t: 'La diagonal parte el rectángulo en dos triángulos rectángulos. La diagonal es la hipotenusa.', por: ['¿Por qué hay un ángulo recto?', 'Las esquinas de un rectángulo miden $90^{\\circ}$. Los lados del terreno son los catetos.'] },
              { t: `Pitágoras: $d^2 = ${c0}^2 + ${c1}^2 = ${c0 * c0} + ${c1 * c1} = ${c2 * c2}$.`, por: ['¿Qué es elevar al cuadrado?', `Multiplicar el número por sí mismo: $${c0} \\cdot ${c0} = ${c0 * c0}$.`] },
              { t: `Saca la raíz: $d = ${c2}$, porque $${c2} \\cdot ${c2} = ${c2 * c2}$. Mide $${c2}$ m.`, por: ['¿Por qué solo la raíz positiva?', 'Es una longitud, y una longitud nunca es negativa.'] }
            ],
            comp: `La diagonal debe ser más larga que el lado mayor, $${c1}$ m, y más corta que $${c0} + ${c1} = ${c0 + c1}$ m. $${c2}$ m cumple.`,
            si: {
              sumaLados: { t: 'Sumaste los lados: eso es ir por el borde. El camino recto es más corto; Pitágoras suma los cuadrados.', paso: 2 },
              perimetro: { t: 'Calculaste el perímetro, el contorno entero. Piden la diagonal.', paso: 1 },
              dato: { t: `$${c1}$ m es un lado del terreno. Piden la diagonal.`, paso: 1 }
            }, siSinError: 3
          }, key: `s8b${T.join(',')}`, sy: { e: `sqrt(${T[0]}**2+${T[1]}**2)` } });
      } }
    ]
  };
  // ---------- 5.6 Desigualdad triangular y triángulos especiales ----------
  Object.assign(MIS, {
    'desig-triang': { tipo: 'conceptual', t: 'Olvidar la desigualdad triangular', exp: 'Cada lado debe ser MENOR que la suma de los otros dos (y mayor que su diferencia). Con $3$, $4$ y $7$ no se forma triángulo: $3 + 4 = 7$ deja todo «aplastado».' },
    'especiales': { tipo: 'procedimiento', t: 'Confundir las razones de los triángulos especiales', exp: '$45^\\circ$-$45^\\circ$-$90^\\circ$: lados $1 : 1 : \\sqrt{2}$. $30^\\circ$-$60^\\circ$-$90^\\circ$: lados $1 : \\sqrt{3} : 2$ (el menor frente a $30^\\circ$, la hipotenusa es el doble del menor).' },
    'radio-diam': { tipo: 'lectura', t: 'Usar el diámetro como si fuera el radio', exp: 'El radio es la mitad del diámetro. $A = \\pi r^2$ y $C = 2\\pi r = \\pi d$.' },
    'vol-escala': { tipo: 'conceptual', t: 'Creer que el volumen crece con k (y no con k³)', exp: 'Si todas las longitudes se multiplican por $k$, el área se multiplica por $k^2$ y el volumen por $k^3$: duplicar el lado de un cubo multiplica su volumen por 8.' },
    'reflexion': { tipo: 'signo', t: 'Cambiar el signo de la coordenada equivocada', exp: 'Reflejar en el eje $x$ cambia el signo de $y$: $(x;\\ y) \\to (x;\\ -y)$. En el eje $y$ cambia el signo de $x$: $(-x;\\ y)$.' }
  });
  C.mt56 = {
    objetivo: ['Decidir si tres medidas forman un triángulo', 'Usar los triángulos de $45^\\circ$-$45^\\circ$-$90^\\circ$ y $30^\\circ$-$60^\\circ$-$90^\\circ$', 'Relacionar el lado mayor con el ángulo mayor'],
    teoria: BOARD({
      idea: '<p>No con cualquier trío de palitos se arma un triángulo: los dos cortos tienen que alcanzar a cerrar sobre el largo. Además, dos triángulos aparecen tanto que conviene saberse sus lados de memoria.</p>',
      regla: 'Desigualdad triangular: $|a - b| < c < a + b$. Mayor lado frente al mayor ángulo. $45^\\circ$-$45^\\circ$-$90^\\circ$: catetos $\\ell$ e hipotenusa $\\ell\\sqrt{2}$. $30^\\circ$-$60^\\circ$-$90^\\circ$: cateto menor $s$, cateto mayor $s\\sqrt{3}$, hipotenusa $2s$. Equilátero de lado $\\ell$: altura $\\dfrac{\\ell\\sqrt{3}}{2}$, área $\\dfrac{\\ell^2\\sqrt{3}}{4}$.',
      si: '<p>Preguntas de «¿cuántos valores enteros puede tomar el tercer lado?», diagonales de cuadrados, alturas de triángulos equiláteros y figuras con ángulos de 30°, 45° o 60°.</p>',
      no: '<p>Con $a + b = c$ NO hay triángulo. En el de $30^\\circ$-$60^\\circ$-$90^\\circ$, el lado con $\\sqrt{3}$ es el opuesto a $60^\\circ$, no la hipotenusa.</p>',
      porque: '<p>El camino recto es el más corto: ir de $A$ a $C$ pasando por $B$ es más largo que ir directo. La diagonal de un cuadrado de lado 1 mide $\\sqrt{1 + 1} = \\sqrt{2}$; medio triángulo equilátero de lado 2 da los lados $1$, $\\sqrt{3}$ y $2$.</p>'
    }),
    ej: [[0, 2], [2, 3], [3, 4]],
    errores: ['Aceptar un triángulo con $a + b = c$.', 'Contar los extremos al buscar los valores enteros del tercer lado.', 'Poner $\\sqrt{3}$ en la hipotenusa del triángulo de 30-60-90.', 'Creer que el ángulo mayor está frente al lado menor.'],
    preguntas: [
      { d: 2, kind: 'problema', tipo: 'Valores posibles del tercer lado', micro: 'ineq', gen: R => {
        const b = R.int(2, 9), a = b + R.int(1, 9), w = R.int(0, 2), ans = [2 * b - 1, a + b - 1, a - b + 1][w];
        const lo = a - b + 1, hi = a + b - 1;
        const c1 = `Con $c = ${lo}$: $${b} + ${lo} = ${a + 1}$, más que $${a}$.`, c2 = `Con $c = ${hi}$: $${a} + ${b} = ${a + b}$, más que $${hi}$.`;
        return X(NX(ans, w === 0 ? [{ v: 2 * b + 1, mis: 'corchete', e: 'conExtremos' }, { v: 2 * b, mis: 'corchete', e: 'unExtremo' }, { v: a + b - 1, mis: 'lectura', e: 'mayor' }] : w === 1 ? [{ v: a + b, mis: 'desig-triang', e: 'suma' }, { v: a + b + 1, mis: 'desig-triang' }, { v: a - b + 1, mis: 'lectura', e: 'menor' }] : [{ v: a - b, mis: 'desig-triang', e: 'resta' }, { v: a - b - 1 || 1, mis: 'desig-triang' }, { v: a + b - 1, mis: 'lectura', e: 'mayor2' }], { pos: true }), {
          q: `Dos lados de un triángulo miden ${a} y ${b}. Si el tercer lado mide un número entero, ${['¿cuántos valores distintos puede tener?', '¿cuál es el MAYOR valor que puede tener?', '¿cuál es el MENOR valor que puede tener?'][w]}`,
          sol: {
            v: 2, piden: ['Cuántos valores enteros puede tener el tercer lado.', 'El mayor valor entero que puede tener el tercer lado.', 'El menor valor entero que puede tener el tercer lado.'][w],
            metodo: { f: 'desigualdad-triangular', t: 'Desigualdad triangular: el tercer lado es mayor que la resta de los otros dos y menor que su suma.' },
            pasos: [
              { t: `Escribe los límites del tercer lado $c$: $${a} - ${b} < c < ${a} + ${b}$.`, por: ['¿Por qué menor que la suma?', 'Los dos lados juntos tienen que rodear al tercero. Si apenas igualan su largo, quedan aplastados en una línea.'] },
              { t: `Calcula: $${a - b} < c < ${a + b}$. Los extremos no sirven.`, por: ['¿Por qué no sirven los extremos?', `Con $c = ${a + b}$ o con $c = ${a - b}$, la figura queda aplastada en una línea. Por eso es $<$ y no $\\le$.`] },
              [
                { t: `Los enteros posibles van de $${lo}$ a $${hi}$: son $${hi} - ${lo} + 1 = ${2 * b - 1}$ valores.`, por: ['¿Por qué se suma 1?', 'Al restar los extremos cuentas los saltos. Los números son uno más que los saltos: de $1$ a $3$ hay $3$ números.'] },
                { t: `El mayor entero menor que $${a + b}$ es $${hi}$.`, por: [`¿Por qué no $${a + b}$?`, 'El lado tiene que ser menor que la suma, no igual.'] },
                { t: `El menor entero mayor que $${a - b}$ es $${lo}$.`, por: [`¿Por qué no $${a - b}$?`, 'El lado tiene que ser mayor que la resta, no igual.'] }
              ][w]
            ],
            comp: [`${c1} ${c2} Los dos extremos cierran el triángulo.`, `${c2} Sí cierra el triángulo.`, `${c1} Sí cierra el triángulo.`][w],
            si: [
              { conExtremos: { t: `Contaste también $${a - b}$ y $${a + b}$. Con esos valores la figura queda aplastada.`, paso: 2 }, unExtremo: { t: `Contaste uno de los extremos. Ni $${a - b}$ ni $${a + b}$ sirven: la desigualdad es estricta.`, paso: 2 }, mayor: { t: `$${hi}$ es el mayor valor posible, no la cantidad de valores.`, paso: 3 } },
              { suma: { t: `Con $c = ${a + b}$, los otros dos lados quedan en línea recta: no hay triángulo.`, paso: 2 }, menor: { t: `$${lo}$ es el menor valor posible. Piden el mayor.`, paso: 3 } },
              { resta: { t: `Con $c = ${a - b}$, la figura queda aplastada. El lado debe ser mayor que $${a - b}$.`, paso: 2 }, mayor2: { t: `$${hi}$ es el mayor valor posible. Piden el menor.`, paso: 3 } }
            ][w], siSinError: 3
          },
          key: `t1${a},${b},${w}`, sy: { e: `len([c for c in range(1,100) if ${a}-${b} < c < ${a}+${b}])` + (w === 1 ? '*0+max([c for c in range(1,100) if ' + (a - b) + ' < c < ' + (a + b) + '])' : w === 2 ? `*0+min([c for c in range(1,100) if ${a - b} < c < ${a + b}])` : '') }
        });
      } },
      { d: 1, kind: 'concepto', tipo: '¿Se forma un triángulo?', gen: R => {
        const a = R.int(2, 9), b = R.int(2, 9), eqc = R.int(0, 1) === 1, bad = [a, b, eqc ? a + b : a + b + R.int(1, 4)];
        const good = () => { const x = R.int(2, 12), y = R.int(2, 12), z = R.int(Math.abs(x - y) + 1, x + y - 1); return [x, y, z]; };
        const S = t => `${t[0]}, ${t[1]} y ${t[2]}`;
        const G = [good(), good(), good(), good(), good()], si = {};
        G.forEach((t, i) => { const s2 = [...t].sort((p, q) => p - q); si['g' + i] = { t: `Con ${S(t)} sí se forma: $${s2[0]} + ${s2[1]} = ${s2[0] + s2[1]}$, más que $${s2[2]}$.`, paso: 1 }; });
        return X(CON(R, S(bad), G.map((t, i) => ({ t: S(t), e: 'g' + i }))), {
          q: '¿Con cuál de estas medidas NO se puede construir un triángulo?', kind: 'concepto',
          sol: {
            v: 2, tipo: 'concepto', piden: 'Las tres medidas con las que NO se cierra un triángulo.',
            metodo: { f: 'desigualdad-triangular', t: 'Los dos lados menores, juntos, tienen que ser más largos que el lado mayor.' },
            pasos: [
              { t: 'Para cada terna, suma los dos lados menores y compara con el mayor.', por: ['¿Por qué solo se revisan los dos menores?', 'Si los dos lados cortos superan al largo, las otras comparaciones también se cumplen.'] },
              { t: `Con ${S(bad)}: $${a} + ${b} = ${a + b}$, ${eqc ? 'igual al' : 'menos que el'} tercer lado. No se forma.`, por: ['¿Por qué no se forma?', eqc ? 'Los dos lados cortos quedan estirados sobre el largo, en una sola línea. No encierran nada.' : 'Los dos lados cortos no alcanzan a unir los extremos del lado largo.'] }
            ],
            si, siSinError: 2
          },
          key: `t2${bad.join(',')}`
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Triángulo de 45°-45°-90°', gen: R => {
        const w = R.int(0, 1), l = R.int(2, 12);
        const met = { f: 'triangulos-especiales', t: 'En el triángulo de 45°-45°-90°, los catetos son iguales y la hipotenusa es el cateto por $\\sqrt{2}$.' };
        if (w === 0) return X(NX({ c: l, r: 2 }, [{ v: 2 * l, mis: 'especiales', e: 'doble' }, { v: { c: l, r: 3 }, mis: 'especiales', e: 'raiz3' }, { v: l * l * 2, mis: 'calculo', e: 'sinRaiz' }]), { q: `Un cuadrado tiene lados de ${l} cm. ¿Cuánto mide su diagonal, en cm?`, fig: { kind: 'geo', pts: { A: [0, 0], B: [3, 0], C: [3, 3], D: [0, 3] }, lab: false, seg: [['A', 'B', { l: l + ' cm' }], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'C', { d: true, l: 'd' }]], alt: `Cuadrado de lado ${l} centímetros con una diagonal d` },
          sol: {
            v: 2, piden: 'El largo $d$ de la diagonal, en cm.', metodo: met,
            pasos: [
              { t: `La diagonal parte el cuadrado en dos triángulos rectángulos, con catetos de $${l}$ cm.`, por: ['¿Por qué son rectángulos?', 'Las esquinas del cuadrado miden $90^{\\circ}$. La diagonal queda frente a esa esquina: es la hipotenusa.'] },
              { t: `Pitágoras: $d^2 = ${l}^2 + ${l}^2 = ${l * l} + ${l * l} = ${2 * l * l}$.`, por: ['¿Por qué los dos catetos miden lo mismo?', 'Son dos lados del cuadrado, y en un cuadrado todos los lados son iguales.'] },
              { t: `Saca la raíz y simplifica: $d = \\sqrt{${2 * l * l}} = \\sqrt{${l * l} \\cdot 2} = ${l}\\sqrt{2}$.`, por: ['¿Cómo se simplifica la raíz?', `$${l * l}$ es un cuadrado perfecto: $${l} \\cdot ${l} = ${l * l}$. Sale de la raíz como $${l}$.`] }
            ],
            comp: `Atajo del triángulo de 45°-45°-90°: la hipotenusa es el cateto por $\\sqrt{2}$. Con cateto $${l}$ da $${l}\\sqrt{2}$, lo mismo.`,
            si: {
              doble: { t: 'Sumaste dos lados. La diagonal es más corta que ir por dos lados: Pitágoras suma los cuadrados.', paso: 2 },
              raiz3: { t: '$\\sqrt{3}$ sale en el triángulo de 30°-60°-90°. Aquí los catetos son iguales y sale $\\sqrt{2}$.', paso: 3 },
              sinRaiz: { t: `$${2 * l * l}$ es $d^2$, no $d$. Falta sacar la raíz.`, paso: 3 }
            }, siSinError: 3
          }, key: `t3a${l}`, sy: { e: `sqrt(2*${l}**2)` } });
        const H = { c: l, r: 2 }, leg = l;
        return X(NX(leg, [{ v: F(l, 2), mis: 'especiales', e: 'mitad' }, { v: { c: l, r: 2 }, mis: 'lectura', e: 'dato' }, { v: { c: F(l, 2), r: 2 }, mis: 'especiales', e: 'mitadRaiz' }]), { q: `La hipotenusa de un triángulo rectángulo isósceles mide $${TX(H)}$. ¿Cuánto mide cada cateto?`, fig: { kind: 'geo', pts: { A: [0, 0], B: [3, 0], C: [0, 3] }, lab: false, seg: [['A', 'B', { l: 'x' }], ['A', 'C', { l: 'x' }], ['B', 'C', { l: TX(H).replace(/\\sqrt\{(\d+)\}/, '√$1') }]], ang: [{ v: 'A', a: 'B', b: 'C', right: true }, { v: 'B', a: 'C', b: 'A', l: '45°' }], alt: `Triángulo rectángulo isósceles con hipotenusa ${l} raíz de 2 y catetos x` },
          sol: {
            v: 2, piden: 'El largo $x$ de cada cateto.', metodo: met,
            pasos: [
              { t: 'En un triángulo rectángulo isósceles, los dos catetos miden lo mismo: llámalos $x$.', por: ['¿Por qué miden lo mismo?', 'Isósceles quiere decir con dos lados iguales. En el rectángulo isósceles, esos lados son los catetos.'] },
              { t: `Pitágoras: $x^2 + x^2 = (${l}\\sqrt{2})^2$, o sea $2x^2 = ${l * l} \\cdot 2 = ${2 * l * l}$.`, por: [`¿Cómo se eleva $${l}\\sqrt{2}$ al cuadrado?`, `Se eleva cada parte: $${l}^2 = ${l * l}$ y $(\\sqrt{2})^2 = 2$. Luego se multiplican.`] },
              { t: `Despeja: $x^2 = ${2 * l * l} \\div 2 = ${l * l}$, y $x = ${l}$.`, por: [`¿Por qué $x = ${l}$?`, `Porque $${l} \\cdot ${l} = ${l * l}$. Es una longitud, así que se toma la raíz positiva.`] }
            ],
            comp: `Atajo del triángulo de 45°-45°-90°: hipotenusa = cateto por $\\sqrt{2}$. Con $x = ${l}$ da $${l}\\sqrt{2}$, el dato.`,
            si: {
              mitad: { t: 'Dividiste para 2. Se divide para $\\sqrt{2}$, porque la hipotenusa es el cateto por $\\sqrt{2}$.', paso: 3 },
              dato: { t: 'Esa es la hipotenusa, el dato. Piden un cateto, que es más corto.', paso: 1 },
              mitadRaiz: { t: `Dividiste la hipotenusa para 2. Se divide para $\\sqrt{2}$, y queda $x = ${l}$.`, paso: 3 }
            }, siSinError: 3
          }, key: `t3b${l}`, sy: { e: `${l}*sqrt(2)/sqrt(2)` } });
      } },
      { d: 2, kind: 'pasos', tipo: 'Triángulo de 30°-60°-90°', gen: R => {
        const s = R.int(2, 12), w = R.int(0, 2);
        const giv = [`el cateto menor (opuesto a $30^\\circ$) mide ${s}`, `la hipotenusa mide ${2 * s}`, `el cateto menor mide ${s}`][w], ask = ['la hipotenusa', 'el cateto menor', 'el cateto mayor (opuesto a $60^\\circ$)'][w];
        const ans = [2 * s, s, { c: s, r: 3 }][w];
        const dis = [[{ v: { c: s, r: 3 }, mis: 'especiales', e: 'mayor' }, { v: { c: s, r: 2 }, mis: 'especiales', e: 'raiz2' }, { v: s + 1, mis: 'calculo' }], [{ v: { c: s, r: 3 }, mis: 'especiales', e: 'mayor' }, { v: 4 * s, mis: 'especiales', e: 'doble' }, { v: { c: 2 * s, r: 3 }, mis: 'calculo' }], [{ v: 2 * s, mis: 'especiales', e: 'hip' }, { v: { c: s, r: 2 }, mis: 'especiales', e: 'raiz2' }, { v: { c: 2 * s, r: 3 }, mis: 'especiales' }]][w];
        const doblePor = ['¿Por qué el doble?', 'El triángulo de 30°-60°-90° es la mitad de un equilátero. La hipotenusa es un lado entero; el cateto menor, la mitad de un lado.'];
        return X(NX(ans, dis), {
          q: `En un triángulo rectángulo con ángulos de $30^\\circ$ y $60^\\circ$, ${giv}. ¿Cuánto mide ${ask}?`,
          fig: { kind: 'geo', pts: { A: [0, 0], B: [3.46, 0], C: [0, 2] }, lab: false, seg: [['A', 'B'], ['A', 'C'], ['B', 'C']], ang: [{ v: 'A', a: 'B', b: 'C', right: true }, { v: 'B', a: 'C', b: 'A', l: '30°' }, { v: 'C', a: 'A', b: 'B', l: '60°' }], alt: 'Triángulo rectángulo con ángulos de 30 y 60 grados' },
          sol: {
            v: 2, piden: ['La hipotenusa.', 'El cateto menor, el que está frente a $30^{\\circ}$.', 'El cateto mayor, el que está frente a $60^{\\circ}$.'][w],
            metodo: { f: 'triangulos-especiales', t: 'En el triángulo de 30°-60°-90°, los lados están en la razón $1 : \\sqrt{3} : 2$.' },
            pasos: [
              { t: 'Los lados van en la razón $1 : \\sqrt{3} : 2$: cateto menor, cateto mayor, hipotenusa.', por: ['¿Qué significa esa razón?', 'Si el cateto menor mide $1$, el mayor mide $\\sqrt{3}$ y la hipotenusa $2$. En otro tamaño, todo se multiplica por el mismo número.'] },
              { t: 'Ubica cada lado: el cateto menor está frente a $30^{\\circ}$, y la hipotenusa, frente al ángulo recto.', por: ['¿Por qué el menor está frente a $30^{\\circ}$?', 'En todo triángulo, el lado más corto está frente al ángulo más pequeño.'] },
              [
                { t: `La hipotenusa es el doble del cateto menor: $2 \\cdot ${s} = ${2 * s}$.`, por: doblePor },
                { t: `El cateto menor es la mitad de la hipotenusa: $${2 * s} \\div 2 = ${s}$.`, por: doblePor },
                { t: `El cateto mayor es el menor por $\\sqrt{3}$: mide $${s}\\sqrt{3}$.`, por: ['¿Por qué por $\\sqrt{3}$?', `Con Pitágoras: $${2 * s}^2 - ${s}^2 = ${4 * s * s} - ${s * s} = ${3 * s * s}$, y $\\sqrt{${3 * s * s}} = ${s}\\sqrt{3}$.`] }
              ][w]
            ],
            comp: `Pitágoras con los tres lados: $${s}^2 + ${3 * s * s} = ${s * s} + ${3 * s * s} = ${4 * s * s}$, que es $${2 * s}^2$. Aquí $${3 * s * s}$ es el cateto mayor al cuadrado.`,
            si: {
              ...(w < 2 ? { mayor: { t: `$${s}\\sqrt{3}$ es el cateto mayor, frente a $60^{\\circ}$. Piden ${ask}.`, paso: 3 } } : {}),
              raiz2: { t: '$\\sqrt{2}$ sale en el triángulo de 45°-45°-90°. En el de 30°-60°-90° aparece $\\sqrt{3}$.', paso: 1 },
              ...(w === 1 ? { doble: { t: 'Multiplicaste por 2. Pero vas de la hipotenusa al cateto menor, que es más corto: se divide.', paso: 3 } } : {}),
              ...(w === 2 ? { hip: { t: `$${2 * s}$ es la hipotenusa. Piden el cateto mayor, frente a $60^{\\circ}$.`, paso: 3 } } : {})
            }, siSinError: 3
          },
          key: `t4${s},${w}`, sy: { e: [`2*${s}`, `${2 * s}/2`, `${s}*sqrt(3)`][w] }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Triángulo equilátero', gen: R => {
        const l = 2 * R.int(1, 8), w = R.int(0, 1), ans = w ? { c: F(l, 2), r: 3 } : { c: F(l * l, 4), r: 3 };
        const m = l / 2, hT = TX({ c: F(l, 2), r: 3 }), rz = RAIZ(3 * m * m);
        return X(NX(ans, w ? [{ v: { c: l, r: 3 }, mis: 'especiales', e: 'ladoRaiz' }, { v: { c: F(l, 2), r: 2 }, mis: 'especiales', e: 'raiz2' }, { v: F(l, 2), mis: 'calculo', e: 'mitad' }] : [{ v: F(l * l, 2), mis: 'calculo', e: 'ladoAltura' }, { v: { c: F(l * l, 2), r: 3 }, mis: 'calculo', e: 'sinMitad' }, { v: 3 * l, mis: 'perim-area', e: 'perimetro' }]), {
          q: `Un triángulo equilátero tiene lados de ${l} cm. ¿Cuánto mide su ${w ? 'altura, en cm' : 'área, en cm²'}?`,
          fig: { kind: 'geo', pts: { A: [0, 0], B: [4, 0], C: [2, 3.46], _h: [2, 0] }, seg: [['A', 'B', { l: l + ' cm', ld: 16 }], ['B', 'C'], ['C', 'A'], ['C', '_h', { d: true, l: 'h', ls: true }]], ang: [{ v: '_h', a: 'B', b: 'C', right: true }], alt: `Triángulo equilátero de lado ${l} centímetros con su altura h` },
          sol: {
            v: 2, piden: w ? 'La altura $h$ del triángulo, en cm.' : 'El área del triángulo, en cm².',
            metodo: { f: 'triangulos-especiales', t: 'La altura parte al equilátero en dos triángulos rectángulos. Con Pitágoras sale la altura.' },
            pasos: [
              { t: `Traza la altura: parte el equilátero en dos triángulos rectángulos, con base $${l} \\div 2 = ${m}$.`, por: ['¿Por qué la altura cae en la mitad?', 'En un equilátero todo es simétrico: la altura parte la base en dos partes iguales.'] },
              { t: `Pitágoras: $h^2 = ${l}^2 - ${m}^2 = ${l * l} - ${m * m} = ${3 * m * m}$.`, por: ['¿Por qué se resta?', `El lado de $${l}$ es la hipotenusa. Un cateto mide $${m}$; para hallar el otro se resta.`] },
              rz.paso('h'),
              ...(w ? [] : [{ t: `Área: base por altura entre 2: $${l} \\cdot ${hT} \\div 2 = ${TX(ans)}$.`, por: ['¿Por qué entre 2?', 'Un triángulo es la mitad de un rectángulo con la misma base y la misma altura.'] }])
            ],
            comp: w ? `Atajo: la altura del equilátero es el lado por $\\dfrac{\\sqrt{3}}{2}$. Con lado $${l}$ da $${hT}$, lo mismo.` : `Atajo: el área del equilátero es el lado al cuadrado por $\\dfrac{\\sqrt{3}}{4}$. Aquí $${l * l} \\div 4 = ${l * l / 4}$, y da $${TX(ans)}$.`,
            si: w ? {
              ladoRaiz: { t: `Multiplicaste el lado por $\\sqrt{3}$. Eso es el doble de la altura: el cateto corto mide $${m}$, no $${l}$.`, paso: 1 },
              raiz2: { t: '$\\sqrt{2}$ sale en el triángulo de 45°-45°-90°. La altura del equilátero lleva $\\sqrt{3}$.', paso: 3 },
              mitad: { t: `$${m}$ es la mitad de la base. La altura es el otro cateto.`, paso: 1 }
            } : {
              ladoAltura: { t: `Usaste el lado como altura. La altura es más corta: $${hT}$.`, paso: 3 },
              sinMitad: { t: 'Faltó dividir para 2. El área del triángulo es base por altura entre 2.', paso: 4 },
              perimetro: { t: `$${3 * l}$ es el perímetro. Piden el área.`, paso: 4 }
            }, siSinError: w ? 3 : 4
          },
          key: `t5${l},${w}`, sy: { e: w ? `sqrt(${l}**2-Rational(${l},2)**2)` : `${l}*sqrt(${l}**2-Rational(${l},2)**2)/2` }
        });
      } },
      { d: 1, kind: 'concepto', tipo: 'Lado mayor y ángulo mayor', gen: R => {
        const s = pickN(R, [4, 5, 6, 7, 8, 9, 10, 11], 3), [ab, bc, ca] = s; if (ab + bc <= ca || bc + ca <= ab || ab + ca <= bc) return null;
        const big = Math.max(...s), ok = big === bc ? 'A' : big === ca ? 'B' : 'C', w = R.int(0, 1), small = Math.min(...s), okS = small === bc ? 'A' : small === ca ? 'B' : 'C';
        const ans = w ? okS : ok, op = { A: 'BC', B: 'CA', C: 'AB' }[ans], pal = w ? 'menor' : 'mayor';
        return X(CON(R, `$\\angle ${ans}$`, ['A', 'B', 'C'].filter(z => z !== ans).map(z => ({ t: `$\\angle ${z}$`, mis: 'lectura', e: 'toca' })).concat([{ t: 'Los tres son iguales', e: 'iguales' }, { t: 'No se puede saber sin medir', e: 'medir' }]), true), {
          q: `En $\\triangle ABC$: $AB = ${ab}$, $BC = ${bc}$ y $CA = ${ca}$. ¿Cuál es el ángulo ${w ? 'MENOR' : 'MAYOR'}?`, kind: 'concepto',
          sol: {
            v: 2, tipo: 'concepto', piden: `El ángulo ${pal} del triángulo.`,
            metodo: { f: 'lado-mayor-angulo-mayor', t: `En todo triángulo, el ángulo ${pal} está frente al lado ${pal}.` },
            pasos: [
              { t: `Compara los lados: el ${pal} es $\\overline{${op}}$, que mide $${w ? small : big}$.`, por: ['¿Por qué empezar por los lados?', 'Los lados tienen números y se pueden comparar. Los ángulos siguen el mismo orden que sus lados de enfrente.'] },
              { t: `El ángulo frente a $\\overline{${op}}$ es el del vértice que no lo toca: $\\angle ${ans}$.`, por: [`¿Por qué el ${pal} está frente al lado ${pal}?`, 'Un ángulo más abierto separa más sus lados. Por eso el lado de enfrente queda más largo.'] }
            ],
            si: {
              toca: { t: `Ese ángulo toca el lado $\\overline{${op}}$. El ángulo ${pal} está frente a ese lado, en el vértice que no lo toca.`, paso: 2 },
              iguales: { t: 'Los tres lados miden distinto, así que los ángulos también son distintos.', paso: 1 },
              medir: { t: `Sí se puede saber: el ángulo ${pal} siempre está frente al lado ${pal}.`, paso: 2 }
            }, siSinError: 2
          },
          key: `t6${s.join(',')},${w}`
        });
      } }
    ]
  };

  // ---------- 5.7 Polígonos: ángulos, perímetros, áreas y áreas sombreadas ----------
  C.mt57 = {
    objetivo: ['Calcular la suma de ángulos interiores y el ángulo de un polígono regular', 'Calcular perímetros y áreas de polígonos', 'Resolver áreas sombreadas restando o sumando figuras'],
    teoria: BOARD({
      idea: '<p>Todo polígono se puede partir en triángulos desde un vértice; por eso sus ángulos se calculan con los $180^\\circ$ del triángulo. Un área sombreada casi siempre es «figura grande menos figura pequeña».</p>',
      regla: 'Suma de ángulos interiores: $(n - 2)\\cdot 180^\\circ$. Polígono regular: cada ángulo interior mide $\\dfrac{(n - 2)\\,180^\\circ}{n}$ y cada exterior $\\dfrac{360^\\circ}{n}$. Áreas: rectángulo $b\\,h$; triángulo $\\dfrac{b\\,h}{2}$; paralelogramo $b\\,h$; trapecio $\\dfrac{(B + b)\\,h}{2}$. Diagonales de un polígono de $n$ lados: $\\dfrac{n(n - 3)}{2}$.',
      si: '<p>Baldosas, terrenos, figuras compuestas y preguntas con áreas sombreadas.</p>',
      no: '<p>No confundas perímetro (contorno, en cm) con área (superficie, en cm²). En el paralelogramo la altura es perpendicular a la base, no el lado inclinado.</p>',
      porque: '<p>Desde un vértice salen $n - 3$ diagonales que forman $n - 2$ triángulos; cada uno aporta $180^\\circ$. Los exteriores suman una vuelta completa, $360^\\circ$.</p>'
    }),
    ej: [[0, 2], [2, 3], [5, 4]],
    errores: ['Usar $n \\cdot 180^\\circ$ en lugar de $(n - 2)\\cdot 180^\\circ$.', 'Confundir perímetro con área.', 'Usar el lado inclinado como altura.', 'Olvidar dividir para 2 en triángulos y trapecios.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Ángulos de un polígono', gen: R => {
        const n = R.pick([5, 6, 8, 9, 10, 12, 15, 18, 20]), w = R.int(0, 1), S = (n - 2) * 180, ans = w ? S / n : S;
        const nm = { 5: 'pentágono', 6: 'hexágono', 8: 'octógono', 9: 'eneágono', 10: 'decágono', 12: 'dodecágono', 15: 'polígono de 15 lados', 18: 'polígono de 18 lados', 20: 'polígono de 20 lados' }[n];
        const ex = 360 / n;
        return X(NX(ans, w ? [{ v: 360 / n, mis: 'lectura', e: 'exterior' }, { v: F(n * 180, n), mis: 'calculo', e: 'nVeces180' }, { v: S, mis: 'lectura', e: 'suma' }] : [{ v: n * 180, mis: 'calculo', e: 'nVeces180' }, { v: (n - 1) * 180, mis: 'calculo', e: 'menos1' }, { v: 360, mis: 'lectura', e: 'exterior360' }], { deg: true }), {
          q: w ? `¿Cuánto mide cada ángulo interior de un ${nm} regular?` : `¿Cuánto suman los ángulos interiores de un ${nm}?`,
          sol: {
            v: 2, piden: w ? 'La medida de cada ángulo interior.' : 'La suma de todos los ángulos interiores.',
            metodo: { f: 'angulos-poligono', t: 'Un polígono de $n$ lados se parte en $n - 2$ triángulos. Cada triángulo aporta $180^{\\circ}$.' },
            pasos: [
              { t: `Desde un vértice, traza diagonales: el ${nm} (${n} lados) queda partido en $${n} - 2 = ${n - 2}$ triángulos.`, por: [`¿Por qué ${n} menos 2?`, 'Las diagonales de un vértice van a todos los demás, menos a sus dos vecinos. Así se forman $n - 2$ triángulos.'] },
              { t: `Cada triángulo suma $180^{\\circ}$: $${n - 2} \\cdot 180 = ${S}$. La suma es $${S}^{\\circ}$.`, por: ['¿Por qué se multiplica por $180$?', 'Los ángulos de los triángulos juntos forman los ángulos del polígono. Cada triángulo aporta $180^{\\circ}$.'] },
              ...(w ? [{ t: `En un polígono regular todos los ángulos son iguales: $${S} \\div ${n} = ${ans}$. Cada uno mide $${ans}^{\\circ}$.`, por: ['¿Qué es un polígono regular?', 'Uno con todos los lados iguales y todos los ángulos iguales.'] }] : [])
            ],
            comp: w ? `Cada ángulo exterior mide $360 \\div ${n} = ${ex}$, y $${ans} + ${ex} = 180$. Cuadra: interior y exterior forman un par lineal.` : `Otra forma: en cada vértice, interior y exterior suman $180^{\\circ}$, y los exteriores suman $360^{\\circ}$. Entonces $${n} \\cdot 180 - 360 = ${S}$.`,
            si: w ? {
              exterior: { t: `$${ex}^{\\circ}$ es el ángulo exterior. Piden el interior, que forma un par lineal con él.`, paso: 3 },
              nVeces180: { t: `Usaste ${n} triángulos. El polígono se parte en $${n} - 2$.`, paso: 1 },
              suma: { t: `$${S}^{\\circ}$ es la suma de todos los ángulos. Falta repartirla entre los ${n}.`, paso: 3 }
            } : {
              nVeces180: { t: `Usaste ${n} triángulos. El polígono se parte en $${n} - 2$.`, paso: 1 },
              menos1: { t: `Usaste $${n} - 1$ triángulos. Desde un vértice se forman $${n} - 2$.`, paso: 1 },
              exterior360: { t: '$360^{\\circ}$ es la suma de los ángulos exteriores. Piden la de los interiores.', paso: 2 }
            }, siSinError: w ? 3 : 2
          },
          key: `y1${n},${w}`, sy: { e: w ? `Rational((${n}-2)*180,${n})` : `(${n}-2)*180` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Número de lados', gen: R => {
        const n = R.pick([5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]), w = R.int(0, 1), e = 360 / n, i = 180 - e;
        const div = { t: `Los exteriores suman $360^{\\circ}$ y son iguales: $n = 360 \\div ${e} = ${n}$.`, por: ['¿Por qué suman $360^{\\circ}$?', 'Si recorres el borde del polígono, en cada vértice giras un ángulo exterior. Al terminar diste una vuelta completa.'] };
        return X(NX(n, [{ v: w ? F(360, i) : F(180, e), mis: 'calculo', e: w ? 'interior' : 'usar180' }, { v: n + 2, mis: 'calculo' }, { v: n - 2, mis: 'calculo' }], { pos: true }), {
          q: w ? `Cada ángulo interior de un polígono regular mide ${i}°. ¿Cuántos lados tiene?` : `Cada ángulo exterior de un polígono regular mide ${e}°. ¿Cuántos lados tiene?`,
          sol: {
            v: 2, piden: 'El número de lados $n$.',
            metodo: { f: 'angulos-poligono', t: 'Los ángulos exteriores de cualquier polígono suman $360^{\\circ}$. En uno regular, todos son iguales.' },
            pasos: w ? [
              { t: `Halla el ángulo exterior: $180 - ${i} = ${e}$. Mide $${e}^{\\circ}$.`, por: ['¿Por qué $180$ menos?', 'Interior y exterior forman un par lineal en cada vértice: suman $180^{\\circ}$.'] },
              div
            ] : [div],
            comp: `Con ${n} lados, los interiores suman $(${n} - 2) \\cdot 180 = ${(n - 2) * 180}$, y $${(n - 2) * 180} \\div ${n} = ${i}$. ${w ? 'Es el dato.' : `Y $${i} + ${e} = 180$.`}`,
            si: w ? { interior: { t: 'Dividiste 360 para el ángulo interior. Los $360^{\\circ}$ son la suma de los exteriores: primero halla el exterior.', paso: 1 } } : { usar180: { t: 'Dividiste 180 para el exterior. Los exteriores suman $360^{\\circ}$, una vuelta completa.', paso: 1 } },
            siSinError: w ? 2 : 1
          },
          key: `y2${n},${w}`, sy: { e: `360/(180-${i})` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Área sombreada', gen: R => {
        const w = R.int(0, 2);
        const met = { f: 'area-compuesta', t: 'Área sombreada: calcula la figura completa y resta lo que no está sombreado.' };
        if (w === 0) { const s = R.int(5, 14), t = R.int(2, s - 2), ans = s * s - t * t; return X(NX(ans, [{ v: (s - t) * (s - t), mis: 'binom2', e: 'restaLados' }, { v: 4 * s - 4 * t, mis: 'perim-area', e: 'perimetro' }, { v: s * s, mis: 'lectura', e: 'sinHueco' }], { pos: true }), { q: `Un cuadrado de ${s} cm de lado tiene recortado, en su interior, un cuadrado de ${t} cm de lado. ¿Cuál es el área de la parte sombreada, en cm²?`, fig: { kind: 'geo', pts: { _a: [0, 0], _b: [s, 0], _c: [s, s], _d: [0, s], _e: [(s - t) / 2, (s - t) / 2], _f: [(s + t) / 2, (s - t) / 2], _g: [(s + t) / 2, (s + t) / 2], _h: [(s - t) / 2, (s + t) / 2] }, lab: false, poly: [{ p: ['_a', '_b', '_c', '_d'], fill: true }, { p: ['_e', '_f', '_g', '_h'], fill: false }], circ: [], seg: [['_a', '_b', { l: s + ' cm' }], ['_b', '_c'], ['_c', '_d'], ['_d', '_a'], ['_e', '_f', { l: t + ' cm' }], ['_f', '_g'], ['_g', '_h'], ['_h', '_e']], alt: `Cuadrado sombreado de lado ${s} centímetros con un hueco cuadrado blanco de lado ${t} centímetros` },
          sol: {
            v: 2, piden: 'El área de la parte sombreada, en cm².', metodo: met,
            pasos: [
              { t: `Área del cuadrado grande: $${s} \\cdot ${s} = ${s * s}$.`, por: ['¿Por qué empezar por el grande?', 'Lo sombreado es el cuadrado grande con un hueco. Primero se calcula todo y luego se quita el hueco.'] },
              { t: `Área del hueco: $${t} \\cdot ${t} = ${t * t}$.`, por: ['¿Por qué también lado por lado?', 'El hueco también es un cuadrado. Su área es lado por lado.'] },
              { t: `Resta: $${s * s} - ${t * t} = ${ans}$. Son $${ans}$ cm².`, por: ['¿Por qué se resta?', 'El hueco no está sombreado. Se quita del total.'] }
            ],
            comp: `Otra forma, con diferencia de cuadrados: $(${s} - ${t})(${s} + ${t}) = ${s - t} \\cdot ${s + t} = ${ans}$.`,
            si: {
              restaLados: { t: `Restaste los lados y luego elevaste al cuadrado. Se restan las áreas: $${s * s} - ${t * t}$.`, paso: 3 },
              perimetro: { t: 'Trabajaste con perímetros. Piden un área: lado por lado.', paso: 1 },
              sinHueco: { t: `$${s * s}$ es el cuadrado entero. Falta quitar el hueco.`, paso: 3 }
            }, siSinError: 3
          }, key: `y3a${s},${t}`, sy: { e: `${s}**2-${t}**2` } }); }
        if (w === 1) { const b = R.int(4, 16), h = R.int(3, 12), ans = F(b * h, 2); return X(NX(ans, [{ v: b * h, mis: 'calculo', e: 'rect' }, { v: F(b * h, 4), mis: 'calculo' }, { v: 2 * (b + h), mis: 'perim-area', e: 'perimetro' }], { pos: true }), { q: `En un rectángulo de ${b} cm por ${h} cm se dibuja un triángulo cuya base es el lado de abajo y cuyo vértice opuesto está en el lado de arriba. ¿Cuál es el área de la región sombreada (fuera del triángulo), en cm²?`, fig: { kind: 'geo', pts: { _a: [0, 0], _b: [b, 0], _c: [b, h], _d: [0, h], _v: [b * 0.35, h] }, lab: false, poly: [{ p: ['_a', '_b', '_c', '_d'], fill: true }, { p: ['_a', '_b', '_v'], fill: false }], seg: [['_a', '_b', { l: b + ' cm' }], ['_b', '_c', { l: h + ' cm' }], ['_c', '_d'], ['_d', '_a'], ['_a', '_v'], ['_v', '_b']], alt: `Rectángulo de ${b} por ${h} centímetros con un triángulo blanco cuya base es el lado inferior y su vértice está en el lado superior; el resto está sombreado` },
          sol: {
            v: 2, piden: 'El área sombreada, fuera del triángulo, en cm².', metodo: met,
            pasos: [
              { t: `Área del rectángulo: $${b} \\cdot ${h} = ${b * h}$.`, por: ['¿Por qué empezar por el rectángulo?', 'Lo sombreado es el rectángulo sin el triángulo. Primero se calcula todo.'] },
              { t: `El triángulo tiene la misma base y la misma altura: $${b} \\cdot ${h} \\div 2 = ${fr(ans)}$.`, por: [`¿Por qué su altura es ${h}?`, 'Su vértice está en el lado de arriba. La distancia de ahí a la base es el alto del rectángulo.'] },
              { t: `Resta: $${b * h} - ${fr(ans)} = ${fr(ans)}$. Son $${fr(ans)}$ cm².`, por: ['¿Por qué se resta?', 'El triángulo no está sombreado. Se quita del total.'] }
            ],
            comp: `El triángulo ocupa justo la mitad del rectángulo, así que lo sombreado es la otra mitad: $${b * h} \\div 2 = ${fr(ans)}$.`,
            si: {
              rect: { t: `$${b * h}$ es el rectángulo entero. Falta quitar el triángulo.`, paso: 3 },
              perimetro: { t: 'Calculaste el perímetro. Piden un área.', paso: 1 }
            }, siSinError: 3
          }, key: `y3b${b},${h}`, sy: { e: `${b}*${h}-Rational(${b * h},2)` } }); }
        const W = R.int(6, 16), H = R.int(5, 12), p = R.int(2, W - 2), q = R.int(2, H - 2), ans = F(2 * W * H - p * q, 2), tri = F(p * q, 2);
        return X(NX(ans, [{ v: W * H - p * q, mis: 'calculo', e: 'sinMitad' }, { v: F(p * q, 2), mis: 'lectura', e: 'soloTri' }, { v: 2 * (W + H), mis: 'perim-area', e: 'perimetro' }], { pos: true }), { q: `A un rectángulo de ${W} cm por ${H} cm se le recorta en una esquina un triángulo rectángulo de catetos ${p} cm y ${q} cm. ¿Cuál es el área de la figura que queda, en cm²?`, fig: { kind: 'geo', pts: { _a: [0, 0], _b: [W, 0], _c: [W, H - q], _e: [W - p, H], _d: [0, H] }, lab: false, poly: [{ p: ['_a', '_b', '_c', '_e', '_d'], fill: true }], seg: [['_a', '_b', { l: W + ' cm' }], ['_b', '_c'], ['_c', '_e', { d: true }], ['_e', '_d'], ['_d', '_a', { l: H + ' cm' }]], txt: [[W - p / 2, H + 0.6, p + ' cm'], [W + 0.9, H - q / 2, q + ' cm']], alt: `Rectángulo de ${W} por ${H} centímetros al que le falta, en la esquina superior derecha, un triángulo rectángulo de catetos ${p} y ${q} centímetros` },
          sol: {
            v: 2, piden: 'El área de la figura que queda, en cm².', metodo: met,
            pasos: [
              { t: `Área del rectángulo completo: $${W} \\cdot ${H} = ${W * H}$.`, por: ['¿Por qué el rectángulo completo?', 'La figura es el rectángulo sin una esquina. Primero se calcula todo.'] },
              { t: `Área del triángulo recortado: $${p} \\cdot ${q} \\div 2 = ${fr(tri)}$.`, por: ['¿Por qué entre 2?', 'Un triángulo rectángulo es la mitad de un rectángulo con esos mismos catetos.'] },
              { t: `Resta: $${W * H} - ${fr(tri)} = ${fr(ans)}$. Son $${fr(ans)}$ cm².`, por: ['¿Por qué se resta?', 'El triángulo ya no es parte de la figura. Se quita del total.'] }
            ],
            comp: `Otra forma: parte la figura en una franja de abajo, un rectángulo arriba y lo que queda de la esquina. $${W} \\cdot ${H - q} + ${W - p} \\cdot ${q} + ${fr(tri)} = ${fr(ans)}$.`,
            si: {
              sinMitad: { t: `Quitaste $${p} \\cdot ${q}$ entero. El recorte es un triángulo: su área es la mitad, $${fr(tri)}$.`, paso: 2 },
              soloTri: { t: `$${fr(tri)}$ es el triángulo recortado. Piden la figura que queda.`, paso: 3 },
              perimetro: { t: 'Calculaste el perímetro. Piden un área.', paso: 1 }
            }, siSinError: 3
          }, key: `y3c${W},${H},${p},${q}`, sy: { e: `${W}*${H}-Rational(${p * q},2)` } });
      } },
      { d: 2, kind: 'problema', tipo: 'Trapecio y paralelogramo', gen: R => {
        if (R.int(0, 1) === 0) { const B = R.int(6, 16), b = R.int(2, B - 2), h = R.int(2, 10), ans = F((B + b) * h, 2); return X(NX(ans, [{ v: (B + b) * h, mis: 'calculo', e: 'sinMitad' }, { v: F(B * b * h, 2), mis: 'calculo' }, { v: B * h, mis: 'lectura', e: 'soloBase' }], { pos: true }), { q: `Un trapecio tiene bases de ${B} cm y ${b} cm, y una altura de ${h} cm. ¿Cuál es su área, en cm²? (La figura no está necesariamente a escala.)`, fig: { kind: 'geo', pts: { _a: [0, 0], _b: [B, 0], _c: [(B + b) / 2 + 0.5, Math.max(h * 0.6, B * 0.3)], _d: [(B - b) / 2 + 0.5, Math.max(h * 0.6, B * 0.3)], _h: [(B - b) / 2 + 0.5, 0] }, lab: false, seg: [['_a', '_b', { l: B + ' cm' }], ['_b', '_c'], ['_c', '_d', { l: b + ' cm' }], ['_d', '_a'], ['_d', '_h', { d: true, l: h + ' cm', ls: true }]], ang: [{ v: '_h', a: '_b', b: '_d', right: true }], alt: `Trapecio de bases ${B} y ${b} centímetros y altura ${h} centímetros` },
          sol: {
            v: 2, piden: 'El área del trapecio, en cm².',
            metodo: { f: 'area-cuadrilateros', t: 'Área del trapecio: la suma de las bases por la altura, dividida entre 2.' },
            pasos: [
              { t: `Suma las bases: $${B} + ${b} = ${B + b}$.`, por: ['¿Por qué se suman las bases?', `Dos trapecios iguales, uno de cabeza, forman un paralelogramo. Su base es $${B} + ${b}$.`] },
              { t: `Multiplica por la altura: $${B + b} \\cdot ${h} = ${(B + b) * h}$.`, por: ['¿Por qué por la altura?', 'Es el área de ese paralelogramo: base por altura.'] },
              { t: `Divide entre 2: $${(B + b) * h} \\div 2 = ${fr(ans)}$. Son $${fr(ans)}$ cm².`, por: ['¿Por qué entre 2?', 'El paralelogramo está formado por dos trapecios iguales. El área de uno es la mitad.'] }
            ],
            comp: `Revisa el tamaño: el área debe quedar entre $${b} \\cdot ${h} = ${b * h}$ y $${B} \\cdot ${h} = ${B * h}$.`,
            si: {
              sinMitad: { t: `$${(B + b) * h}$ es el área de dos trapecios juntos. Falta dividir entre 2.`, paso: 3 },
              soloBase: { t: 'Usaste solo la base mayor. El trapecio es más angosto arriba: se usan las dos bases.', paso: 1 }
            }, siSinError: 3
          }, key: `y4a${B},${b},${h}`, sy: { e: `Rational((${B}+${b})*${h},2)` } }); }
        const T = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]), b = R.int(6, 15), h = T[1], sl = T[2], ans = b * h;
        return X(NX(ans, [{ v: b * sl, mis: 'lectura', e: 'inclinado' }, { v: F(b * h, 2), mis: 'calculo', e: 'mitad' }, { v: 2 * (b + sl), mis: 'perim-area', e: 'perimetro' }], { pos: true }), { q: `Un paralelogramo tiene base de ${b} cm, lado inclinado de ${sl} cm y altura de ${h} cm. ¿Cuál es su área, en cm²?`, fig: { kind: 'geo', pts: { _a: [0, 0], _b: [b, 0], _c: [b + T[0], h], _d: [T[0], h], _h: [T[0], 0] }, lab: false, seg: [['_a', '_b', { l: b + ' cm' }], ['_b', '_c'], ['_c', '_d'], ['_d', '_a', { l: sl + ' cm' }], ['_d', '_h', { d: true, l: h + ' cm', ls: true }]], ang: [{ v: '_h', a: '_b', b: '_d', right: true }], alt: `Paralelogramo de base ${b} centímetros, lado inclinado ${sl} y altura ${h}` },
          sol: {
            v: 2, piden: 'El área del paralelogramo, en cm².',
            metodo: { f: 'area-cuadrilateros', t: 'Área del paralelogramo: base por altura. La altura forma $90^{\\circ}$ con la base.' },
            pasos: [
              { t: `Usa la altura, no el lado inclinado: la altura mide $${h}$ cm.`, por: ['¿Por qué no el lado inclinado?', 'La altura es la distancia recta entre las bases, formando $90^{\\circ}$. El lado inclinado es más largo.'] },
              { t: `Área: base por altura: $${b} \\cdot ${h} = ${ans}$. Son $${ans}$ cm².`, por: ['¿Por qué base por altura?', `Si cortas un triángulo de un lado y lo pegas en el otro, queda un rectángulo de $${b}$ por $${h}$.`] }
            ],
            comp: `El lado inclinado, la altura y un pedazo de base de $${T[0]}$ cm forman un triángulo rectángulo: $${T[0]}^2 + ${h}^2 = ${T[0] * T[0]} + ${h * h} = ${sl * sl}$, que es $${sl}^2$. Los datos cuadran.`,
            si: {
              inclinado: { t: `Multiplicaste por el lado inclinado, $${sl}$. El área usa la altura, $${h}$, que forma $90^{\\circ}$ con la base.`, paso: 1 },
              mitad: { t: 'Dividiste entre 2. Eso es para triángulos; el paralelogramo es base por altura.', paso: 2 },
              perimetro: { t: 'Calculaste el perímetro. Piden un área.', paso: 2 }
            }, siSinError: 2
          }, key: `y4b${b},${T.join('')}`, sy: { e: `${b}*${h}` } });
      } },
      { d: 1, kind: 'concepto', tipo: 'Escala y área', gen: R => {
        const k = R.pick([2, 3]), w = R.int(0, 1), shape = R.pick(['un rectángulo', 'un cuadrado', 'un triángulo']);
        const opts = w ? [`Se multiplica por ${k * k}`, { t: `Se multiplica por ${k}`, mis: 'area-k', e: 'lineal' }, { t: `Se multiplica por ${2 * k}`, e: 'doble' }, { t: `Aumenta en ${k} unidades`, e: 'suma' }, { t: 'No cambia', e: 'noCambia' }] : [`Se multiplica por ${k}`, { t: `Se multiplica por ${k * k}`, mis: 'perim-area', e: 'cuadrado' }, { t: `Se multiplica por ${2 * k}`, e: 'doble' }, { t: `Aumenta en ${k} unidades`, e: 'suma' }, { t: 'No cambia', e: 'noCambia' }];
        return X(CON(R, opts[0], opts.slice(1), true), {
          q: `Si cada lado de ${shape} se multiplica por ${k}, ¿qué le pasa a su ${w ? 'área' : 'perímetro'}?`, kind: 'concepto',
          sol: {
            v: 2, tipo: 'concepto', piden: `Cómo cambia el ${w ? 'área' : 'perímetro'} cuando cada lado se multiplica por ${k}.`,
            metodo: { f: 'area-semejantes', t: 'Si las medidas se multiplican por $k$, el perímetro se multiplica por $k$ y el área por $k^2$.' },
            pasos: w ? [
              { t: 'El área usa dos medidas: largo y ancho, o base y altura.', por: ['¿Qué pasa con cada medida?', `Cada una se multiplica por ${k}.`] },
              { t: `Entonces el área se multiplica por $${k} \\cdot ${k} = ${k * k}$.`, por: ['¿Cómo se ve con un ejemplo?', `Un cuadrado de lado $1$ tiene área $1$. Con lado $${k}$, su área es $${k * k}$.`] }
            ] : [
              { t: 'El perímetro es la suma de los lados.', por: ['¿Qué pasa con cada lado?', `Cada uno se multiplica por ${k}.`] },
              { t: `Si cada sumando se multiplica por ${k}, la suma también: el perímetro se multiplica por ${k}.`, por: ['¿Cómo se ve con un ejemplo?', `Un cuadrado de lado $1$ tiene perímetro $4$. Con lado $${k}$, su perímetro es $${4 * k}$, o sea $4 \\cdot ${k}$.`] }
            ],
            si: {
              lineal: { t: `El área no crece igual que los lados: usa dos medidas, así que se multiplica por $${k} \\cdot ${k} = ${k * k}$.`, paso: 2 },
              cuadrado: { t: `El perímetro es una suma de lados, no un producto. Se multiplica por ${k}, no por ${k * k}.`, paso: 2 },
              doble: { t: `Multiplicaste por $2 \\cdot ${k}$. Cada medida se multiplica por ${k}, y nada más se duplica.`, paso: 2 },
              suma: { t: `Los lados se multiplican por ${k}; no se les suma ${k}.`, paso: 1 },
              noCambia: { t: `Si los lados crecen, la figura crece. Su ${w ? 'área' : 'perímetro'} también cambia.`, paso: 1 }
            }, siSinError: 2
          },
          key: `y5${k},${w},${shape}`
        });
      } },
      { d: 2, kind: 'pasos', tipo: 'Del perímetro al área', gen: R => {
        const L = R.int(5, 20), Wd = R.int(2, L - 1), P = 2 * (L + Wd), ans = L * Wd;
        return X(NX(ans, [{ v: P * L, mis: 'perim-area', e: 'perimetroPorLargo' }, { v: L * (P - L), mis: 'calculo', e: 'sinMitad' }, { v: L * (P / 2), mis: 'calculo', e: 'semiperimetro' }], { pos: true }), {
          q: `Un rectángulo tiene un perímetro de ${P} cm y su largo mide ${L} cm. ¿Cuál es su área, en cm²?`,
          sol: {
            v: 2, piden: 'El área del rectángulo, en cm². Antes hay que hallar el ancho.',
            metodo: { f: 'area-perimetro', t: 'Del perímetro sale el ancho. Después, el área es largo por ancho.' },
            pasos: [
              { t: `El perímetro suma dos largos y dos anchos: $2 \\cdot ${L} + 2a = ${P}$.`, por: ['¿Por qué dos de cada uno?', 'Un rectángulo tiene dos lados largos iguales y dos anchos iguales.'] },
              { t: `Halla un largo más un ancho: $${P} \\div 2 = ${P / 2}$.`, por: ['¿Por qué dividir entre 2?', 'El perímetro tiene dos largos y dos anchos. La mitad tiene un largo y un ancho.'] },
              { t: `Despeja el ancho: $a = ${P / 2} - ${L} = ${Wd}$.`, por: ['¿Por qué se resta el largo?', `Un largo más un ancho dan $${P / 2}$. Si quitas el largo, queda el ancho.`] },
              { t: `Área: largo por ancho: $${L} \\cdot ${Wd} = ${ans}$. Son $${ans}$ cm².`, por: ['¿Por qué largo por ancho?', `El área cuenta cuadraditos de $1$ cm de lado: hay ${Wd} filas de ${L}.`] }
            ],
            comp: `Reemplaza en el enunciado: $2 \\cdot ${L} + 2 \\cdot ${Wd} = ${P}$. Es el perímetro dado.`,
            si: {
              perimetroPorLargo: { t: 'Multiplicaste el perímetro por el largo. Primero hay que hallar el ancho.', paso: 1 },
              sinMitad: { t: `Usaste $${P} - ${L}$ como ancho. Eso todavía tiene otro largo y dos anchos.`, paso: 2 },
              semiperimetro: { t: `Usaste $${P / 2}$ como ancho. Ese número es un largo más un ancho; falta restar el largo.`, paso: 3 }
            }, siSinError: 4
          },
          key: `y6${L},${Wd}`, sy: { e: `${L}*(${P}/2-${L})` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Diagonales de un polígono', gen: R => {
        const n = R.int(5, 20), ans = n * (n - 3) / 2;
        return X(NX(ans, [{ v: n * (n - 3), mis: 'calculo', e: 'doble' }, { v: n - 3, mis: 'lectura', e: 'unVertice' }, { v: n * (n - 1) / 2, mis: 'calculo', e: 'segmentos' }], { pos: true }), {
          q: `¿Cuántas diagonales tiene un polígono convexo de ${n} lados?`,
          sol: {
            v: 2, piden: 'El número total de diagonales.',
            metodo: { f: 'diagonales-poligono', t: 'Desde cada vértice salen $n - 3$ diagonales. Cada diagonal se cuenta dos veces, una desde cada punta.' },
            pasos: [
              { t: `Desde cada vértice salen $${n} - 3 = ${n - 3}$ diagonales.`, por: [`¿Por qué ${n} menos 3?`, 'Un vértice no se une consigo mismo. Con sus dos vecinos forma lados, no diagonales.'] },
              { t: `Con ${n} vértices: $${n} \\cdot ${n - 3} = ${n * (n - 3)}$.`, por: ['¿Por qué multiplicar?', `Cada uno de los ${n} vértices aporta ${n - 3} diagonales.`] },
              { t: `Divide entre 2: $${n * (n - 3)} \\div 2 = ${ans}$.`, por: ['¿Por qué entre 2?', 'Cada diagonal une dos vértices, así que se contó dos veces: una desde cada punta.'] }
            ],
            comp: 'Prueba la regla con un cuadrado: $4 \\cdot (4 - 3) \\div 2 = 2$. Un cuadrado tiene justo 2 diagonales.',
            si: {
              doble: { t: 'Faltó dividir entre 2. Cada diagonal se contó dos veces, una desde cada punta.', paso: 3 },
              unVertice: { t: `$${n - 3}$ son las diagonales de un solo vértice. Faltan las de los demás.`, paso: 2 },
              segmentos: { t: `Contaste todos los segmentos entre vértices, incluidos los ${n} lados. Los lados no son diagonales.`, paso: 1 }
            }, siSinError: 3
          },
          key: `y7${n}`, sy: { e: `${n}*(${n}-3)/2` }
        });
      } }
    ]
  };

  // ---------- 5.8 Círculo ----------
  const PI = k => ({ pi: F(k) });
  C.mt58 = {
    objetivo: ['Calcular longitud de circunferencia y área del círculo', 'Calcular longitudes de arco y áreas de sectores', 'Usar la relación entre ángulo central e inscrito'],
    teoria: BOARD({
      idea: '<p>Todo en el círculo depende del radio. Un arco o un sector es una FRACCIÓN de la vuelta completa: $\\dfrac{\\theta}{360^\\circ}$.</p>',
      regla: 'Circunferencia: $C = 2\\pi r = \\pi d$. Área: $A = \\pi r^2$. Arco: $\\ell = \\dfrac{\\theta}{360^\\circ}\\cdot 2\\pi r$. Sector: $A_s = \\dfrac{\\theta}{360^\\circ}\\cdot \\pi r^2$. Un ángulo inscrito mide la mitad del ángulo central que abarca el mismo arco. Las respuestas se dejan en términos de $\\pi$ (sin calculadora).',
      si: '<p>Ruedas, pistas, pizzas y relojes, figuras sombreadas con círculos dentro de cuadrados.</p>',
      no: '<p>No uses el diámetro en $\\pi r^2$. No confundas la longitud (cm) con el área (cm²).</p>',
      porque: '<p>$\\pi$ es, por definición, cuántas veces cabe el diámetro en la circunferencia: $C = \\pi d$. El área se obtiene cortando el círculo en tajadas finas y armando casi un rectángulo de base $\\pi r$ y altura $r$.</p>'
    }),
    ej: [[0, 2], [1, 3], [3, 4]],
    errores: ['Usar el diámetro como radio.', 'Confundir $2\\pi r$ con $\\pi r^2$.', 'Olvidar la fracción $\\dfrac{\\theta}{360^\\circ}$ en arcos y sectores.', 'Creer que el ángulo inscrito es igual al central.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Circunferencia y área', gen: R => {
        const w = R.int(0, 3), r = R.int(2, 12);
        const cfg = [[`Un círculo tiene radio ${r} cm. ¿Cuál es la longitud de su circunferencia, en cm?`, 2 * r, [[r * r, 'perim-area', 'area'], [r, 'calculo', 'sinDos'], [4 * r, 'radio-diam', 'diametro']], tx`C = 2\pi\cdot ${r} = ${2 * r}\pi`], [`Un círculo tiene radio ${r} cm. ¿Cuál es su área, en cm²?`, r * r, [[2 * r, 'perim-area', 'longitud'], [4 * r * r, 'radio-diam', 'diametro'], [2 * r * r, 'calculo']], tx`A = \pi\cdot ${r}^2 = ${r * r}\pi`], [`Un círculo tiene diámetro ${2 * r} cm. ¿Cuál es su área, en cm²?`, r * r, [[4 * r * r, 'radio-diam', 'diametro'], [2 * r, 'perim-area', 'longitud'], [2 * r * r, 'calculo']], tx`r = ${r},\quad A = \pi\cdot ${r}^2 = ${r * r}\pi`], [`El área de un círculo es $${r * r}\\pi$ cm². ¿Cuál es la longitud de su circunferencia, en cm?`, 2 * r, [[r, 'calculo', 'sinDos'], [r * r, 'lectura', 'area'], [4 * r, 'radio-diam', 'diametro']], tx`r^2 = ${r * r} \Rightarrow r = ${r},\quad C = 2\pi\cdot ${r} = ${2 * r}\pi`]][w];
        const pk = k => TX(PI(k));
        const pLong = { t: `Circunferencia: $2 \\cdot ${r} = ${2 * r}$. Mide $${pk(2 * r)}$ cm.`, por: ['¿Por qué $2\\pi r$?', '$\\pi$ es cuántas veces cabe el diámetro en el contorno. El diámetro es $2r$, así que el contorno mide $\\pi \\cdot 2r$.'] };
        const pArea = { t: `Área: $${r}^2 = ${r} \\cdot ${r} = ${r * r}$. Mide $${pk(r * r)}$ cm².`, por: ['¿Por qué solo el radio va al cuadrado?', 'En $\\pi r^2$ el exponente afecta solo a $r$. El $\\pi$ queda multiplicando una sola vez.'] };
        const pasos = [
          [{ t: `Usa la fórmula de la circunferencia, $2\\pi r$, con $r = ${r}$.`, por: ['¿Por qué se deja $\\pi$ sin calcular?', 'Las opciones dejan $\\pi$ como letra. Así el resultado es exacto y no hace falta calculadora.'] }, pLong],
          [{ t: `Usa la fórmula del área, $\\pi r^2$, con $r = ${r}$.`, por: ['¿Por qué $\\pi r^2$?', 'Si cortas el círculo en tajadas finas, se arma casi un rectángulo. Mide $\\pi r$ de base y $r$ de alto.'] }, pArea],
          [{ t: `Halla el radio: $${2 * r} \\div 2 = ${r}$.`, por: ['¿Por qué la mitad del diámetro?', 'El diámetro cruza el círculo pasando por el centro. Mide dos radios.'] }, pArea],
          [{ t: `Halla el radio: $r^2 = ${r * r}$, entonces $r = ${r}$.`, por: [`¿Por qué $r = ${r}$?`, `El área es $\\pi r^2 = ${pk(r * r)}$, así que $r^2 = ${r * r}$. Y $${r} \\cdot ${r} = ${r * r}$.`] }, pLong]
        ][w];
        const si = [
          { area: { t: `$${pk(r * r)}$ es el área, $\\pi r^2$. Piden la circunferencia, $2\\pi r$.`, paso: 2 }, sinDos: { t: `Usaste $\\pi r$. La circunferencia es $2\\pi r$: falta el 2.`, paso: 2 }, diametro: { t: `Usaste el diámetro, $${2 * r}$, como radio. El radio es $${r}$.`, paso: 1 } },
          { longitud: { t: `$${pk(2 * r)}$ es la circunferencia, $2\\pi r$. Piden el área, $\\pi r^2$.`, paso: 1 }, diametro: { t: `Elevaste al cuadrado el diámetro, $${2 * r}$. La fórmula usa el radio, $${r}$.`, paso: 2 } },
          { diametro: { t: `Usaste el diámetro, $${2 * r}$, como radio. El radio es la mitad: $${r}$.`, paso: 1 }, longitud: { t: `$${pk(2 * r)}$ es la circunferencia. Piden el área, $\\pi r^2$.`, paso: 2 } },
          { sinDos: { t: `Usaste $\\pi r$. La circunferencia es $2\\pi r$: falta el 2.`, paso: 2 }, area: { t: `$${pk(r * r)}$ es el área que da el enunciado. Piden la circunferencia.`, paso: 2 }, diametro: { t: `Usaste el diámetro, $${2 * r}$, como radio. El radio es $${r}$.`, paso: 2 } }
        ][w];
        const comp = w === 0 || w === 3
          ? `Estima con $\\pi \\approx 3$: $3 \\cdot ${2 * r} = ${6 * r}$. El contorno mide un poco más de $3$ diámetros.`
          : `Estima con $\\pi \\approx 3$: $3 \\cdot ${r * r} = ${3 * r * r}$. Es menor que el cuadrado que rodea al círculo: $${2 * r} \\cdot ${2 * r} = ${4 * r * r}$.`;
        return X(NX(PI(cfg[1]), cfg[2].map(([v, m, e]) => (e ? { v: PI(v), mis: m, e } : { v: PI(v), mis: m }))), {
          q: cfg[0], fig: { kind: 'geo', pts: { O: [0, 0], _p: [w === 2 ? -2 : 0, 0], _q: [2, 0] }, lab: { O: 's' }, circ: [{ c: 'O', r: 2 }], seg: [['_p', '_q', { l: w === 2 ? `${2 * r} cm` : w === 3 ? 'r' : `${r} cm`, ls: w === 2 }]], dotsOn: false, alt: `Círculo de centro O con ${w === 2 ? 'su diámetro de ' + 2 * r + ' cm' : w === 3 ? 'su radio r' : 'radio ' + r + ' cm'}` },
          sol: {
            v: 2, piden: w === 0 || w === 3 ? 'La longitud de la circunferencia, en cm.' : 'El área del círculo, en cm².',
            metodo: { f: 'circulo', t: 'Todo sale del radio $r$. La circunferencia (el contorno) mide $2\\pi r$ y el área mide $\\pi r^2$.' },
            pasos, comp, si, siSinError: 2
          },
          key: `o1${w},${r}`, sy: { e: `${cfg[1]}*pi` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Longitud de arco', gen: R => {
        const th = R.pick([30, 40, 45, 60, 72, 90, 120, 135, 150, 180, 240, 270]), r = R.pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18]), ans = F(th * 2 * r, 360);
        if (ans.d > 4) return null;
        const q = F(th, 360);
        return X(NX({ pi: ans }, [{ v: { pi: F(th * r * r, 360) }, mis: 'perim-area', e: 'sector' }, { v: { pi: F(th * r, 360) }, mis: 'calculo', e: 'sinDos' }, { v: { pi: F(2 * r) }, mis: 'lectura', e: 'completa' }]), {
          q: `En un círculo de radio ${r} cm, un ángulo central de $${DG(th)}$ abarca un arco. ¿Cuál es la longitud del arco, en cm?`,
          fig: { kind: 'geo', pts: { O: [0, 0], _a: [2, 0], _b: [2 * Math.cos(th * RAD), 2 * Math.sin(th * RAD)] }, lab: { O: 's' }, circ: [{ c: 'O', r: 2, dash: true }], sector: [{ c: 'O', r: 2, a1: 0, a2: th, fill: true }], seg: [['O', '_a', { l: r + ' cm' }], ['O', '_b']], ang: [{ v: 'O', a: '_a', b: '_b', l: th + '°', r: 12 }], alt: `Círculo de radio ${r} cm con un sector de ${th} grados sombreado` },
          sol: {
            v: 2, piden: 'La longitud del arco, en cm.',
            metodo: { f: 'arco-sector', t: 'Un arco es una parte de la circunferencia. La parte es el ángulo central entre $360^{\\circ}$.' },
            pasos: [
              { t: `Parte de la vuelta: $\\dfrac{${th}}{360} = ${TX(q)}$.`, por: ['¿Por qué entre $360$?', 'Una vuelta completa mide $360^{\\circ}$. El ángulo central dice qué parte de la vuelta ocupa el arco.'] },
              { t: `Circunferencia completa: $2 \\cdot ${r} = ${2 * r}$, o sea $${TX(PI(2 * r))}$ cm.`, por: ['¿Por qué $2\\pi r$?', 'El contorno mide $\\pi$ veces el diámetro, y el diámetro es $2r$.'] },
              { t: `Toma esa parte: $${TX(q)} \\cdot ${2 * r} = ${TX(ans)}$. El arco mide $${TX({ pi: ans })}$ cm.`, por: ['¿Por qué multiplicar por la parte?', 'El arco ocupa solo esa parte del contorno. Por ejemplo, un cuarto de vuelta es un cuarto del contorno.'] }
            ],
            comp: `Revisa el tamaño: $${th} < 360$, así que el arco debe ser menor que la circunferencia completa, $${TX(PI(2 * r))}$ cm.`,
            si: {
              sector: { t: 'Usaste $\\pi r^2$, que es de área. El arco es una longitud: sale de $2\\pi r$.', paso: 2 },
              sinDos: { t: 'Usaste $\\pi r$. La circunferencia es $2\\pi r$: falta el 2.', paso: 2 },
              completa: { t: `$${TX(PI(2 * r))}$ es la circunferencia completa. Falta tomar solo la parte $${TX(q)}$.`, paso: 3 }
            }, siSinError: 3
          },
          key: `o2${th},${r}`, sy: { e: `Rational(${th},360)*2*pi*${r}` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Área de un sector', gen: R => {
        const th = R.pick([30, 45, 60, 90, 120, 135, 150, 180, 240, 270, 300]), r = R.pick([2, 3, 4, 6, 8, 9, 10, 12]), ans = F(th * r * r, 360);
        if (ans.d > 4) return null;
        const q = F(th, 360);
        return X(NX({ pi: ans }, [{ v: { pi: F(th * 2 * r, 360) }, mis: 'perim-area', e: 'arco' }, { v: { pi: F(r * r) }, mis: 'lectura', e: 'completa' }, { v: { pi: F(th * r * r, 180) }, mis: 'calculo', e: 'entre180' }]), {
          q: `¿Cuál es el área, en cm², de un sector circular de radio ${r} cm y ángulo central $${DG(th)}$?`,
          fig: { kind: 'geo', pts: { O: [0, 0], _a: [2, 0], _b: [2 * Math.cos(th * RAD), 2 * Math.sin(th * RAD)] }, lab: { O: 's' }, circ: [{ c: 'O', r: 2, dash: true }], sector: [{ c: 'O', r: 2, a1: 0, a2: th, fill: true }], seg: [['O', '_a', { l: r + ' cm' }], ['O', '_b']], ang: [{ v: 'O', a: '_a', b: '_b', l: th + '°', r: 12 }], alt: `Sector circular de radio ${r} cm y ángulo de ${th} grados` },
          sol: {
            v: 2, piden: 'El área del sector, en cm².',
            metodo: { f: 'arco-sector', t: 'Un sector es una parte del círculo, como una tajada de pizza. La parte es el ángulo central entre $360^{\\circ}$.' },
            pasos: [
              { t: `Parte de la vuelta: $\\dfrac{${th}}{360} = ${TX(q)}$.`, por: ['¿Por qué entre $360$?', 'Una vuelta completa mide $360^{\\circ}$. El ángulo central dice qué parte del círculo ocupa el sector.'] },
              { t: `Área del círculo completo: $${r} \\cdot ${r} = ${r * r}$, o sea $${TX(PI(r * r))}$ cm².`, por: ['¿Por qué $\\pi r^2$?', 'Es el área de todo el círculo. El sector es solo una parte de ella.'] },
              { t: `Toma esa parte: $${TX(q)} \\cdot ${r * r} = ${TX(ans)}$. El sector mide $${TX({ pi: ans })}$ cm².`, por: ['¿Por qué multiplicar por la parte?', 'El sector ocupa solo esa parte del círculo. Por ejemplo, un cuarto de vuelta es un cuarto del área.'] }
            ],
            comp: `Revisa el tamaño: $${th} < 360$, así que el sector debe ser menor que el círculo completo, $${TX(PI(r * r))}$ cm².`,
            si: {
              arco: { t: 'Usaste $2\\pi r$, que da el largo del arco. Piden un área: sale de $\\pi r^2$.', paso: 2 },
              completa: { t: `$${TX(PI(r * r))}$ es el área del círculo completo. Falta tomar solo la parte $${TX(q)}$.`, paso: 3 },
              entre180: { t: 'Dividiste entre $180$. Una vuelta completa mide $360^{\\circ}$.', paso: 1 }
            }, siSinError: 3
          },
          key: `o3${th},${r}`, sy: { e: `Rational(${th},360)*pi*${r}**2` }
        });
      } },
      { d: 3, kind: 'pasos', tipo: 'Área sombreada con círculos', gen: R => {
        const w = R.int(0, 1), s = 2 * R.int(1, 7);
        const T = (a, b) => `$${a} - ${b === 1 ? '' : b}\\pi$`;
        const met = { f: 'area-compuesta', t: 'Área sombreada: calcula la figura completa y resta lo que no está sombreado.' };
        const pk = k => TX(PI(k));
        const piR2 = ['¿Por qué $\\pi r^2$?', 'Es la fórmula del área del círculo. El exponente afecta solo al radio.'];
        const pRes = ['¿Por qué la resta queda indicada?', 'Uno de los términos lleva $\\pi$ y el otro no. No son términos semejantes, así que no se juntan.'];
        if (w === 0) { const r = s / 2; return X(CON(R, T(s * s, r * r), [{ t: T(s * s, s * s), mis: 'radio-diam', e: 'diametro' }, { t: T(4 * s, s), mis: 'perim-area', e: 'perimetro' }, { t: `$${r * r}\\pi - ${s * s}$`, mis: 'lectura', e: 'alReves' }, T(s * s, 2 * r)]), { q: `Un cuadrado de lado ${s} cm tiene dibujado adentro el círculo más grande posible. ¿Cuál es el área de la región del cuadrado que queda fuera del círculo, en cm²?`, fig: { kind: 'geo', pts: { _a: [0, 0], _b: [s, 0], _c: [s, s], _d: [0, s], _o: [s / 2, s / 2] }, lab: false, poly: [{ p: ['_a', '_b', '_c', '_d'], fill: true }], circ: [{ c: '_o', r: s / 2, fill: 'w' }], seg: [['_a', '_b', { l: s + ' cm' }]], alt: `Cuadrado sombreado de lado ${s} centímetros con un círculo blanco inscrito` }, kind: 'pasos',
          sol: {
            v: 2, piden: 'El área del cuadrado que queda fuera del círculo, en cm².', metodo: met,
            pasos: [
              { t: `Área del cuadrado: $${s} \\cdot ${s} = ${s * s}$.`, por: ['¿Por qué empezar por el cuadrado?', 'Lo sombreado es el cuadrado sin el círculo. Primero se calcula todo y luego se quita el círculo.'] },
              { t: `Radio del círculo: $${s} \\div 2 = ${r}$.`, por: ['¿Por qué la mitad del lado?', 'El círculo más grande toca los cuatro lados. Su diámetro mide lo mismo que el lado.'] },
              { t: `Área del círculo: $${r} \\cdot ${r} = ${r * r}$, o sea $${pk(r * r)}$.`, por: piR2 },
              { t: `Resta: la región mide $${s * s} - ${pk(r * r)}$ cm².`, por: pRes }
            ],
            comp: `Estima con $\\pi \\approx 3$: $${s * s} - 3 \\cdot ${r * r} = ${s * s - 3 * r * r}$. Es positivo y menor que $${s * s}$: cuadra.`,
            si: {
              diametro: { t: `Usaste el lado, $${s}$, como radio. El radio es la mitad: $${r}$.`, paso: 2 },
              perimetro: { t: 'Restaste contornos: $4$ lados y $\\pi d$. Piden un área: lado por lado y $\\pi r^2$.', paso: 1 },
              alReves: { t: 'Restaste al revés. El círculo está dentro del cuadrado: se resta del cuadrado.', paso: 4 }
            }, siSinError: 4
          }, key: `o4a${s}`, sy: { e: `${s}**2-pi*${r}**2`, a: `${s * s}-${r * r}*pi` } }); }
        const r = s / 2, sq = 2 * r * r;
        return X(CON(R, `$${r * r === 1 ? '' : r * r}\\pi - ${sq}$`, [{ t: `$${r * r === 1 ? '' : r * r}\\pi - ${4 * r * r}$`, mis: 'radio-diam', e: 'ladoDiam' }, { t: `$${4 * r * r}\\pi - ${sq}$`, mis: 'radio-diam', e: 'diametro' }, { t: `$${2 * r}\\pi - ${4 * r}$`, mis: 'perim-area', e: 'perimetro' }, { t: `$${sq} - ${r * r === 1 ? '' : r * r}\\pi$`, e: 'alReves' }]), { q: `Un círculo de radio ${r} cm tiene dibujado adentro un cuadrado cuyos vértices tocan la circunferencia. ¿Cuál es el área de la región del círculo que queda fuera del cuadrado, en cm²?`, fig: { kind: 'geo', pts: { _o: [0, 0], _a: [r, 0], _b: [0, r], _c: [-r, 0], _d: [0, -r] }, lab: false, circ: [{ c: '_o', r, fill: true }], poly: [{ p: ['_a', '_b', '_c', '_d'], fill: false }], seg: [['_a', '_b'], ['_b', '_c'], ['_c', '_d'], ['_d', '_a'], ['_o', '_a', { d: true, l: r + ' cm' }]], alt: `Círculo sombreado de radio ${r} centímetros con un cuadrado blanco inscrito` }, kind: 'pasos',
          sol: {
            v: 2, piden: 'El área del círculo que queda fuera del cuadrado, en cm².', metodo: met,
            pasos: [
              { t: `Área del círculo: $${r} \\cdot ${r} = ${r * r}$, o sea $${pk(r * r)}$.`, por: piR2 },
              { t: `La diagonal del cuadrado es un diámetro: $2 \\cdot ${r} = ${2 * r}$.`, por: ['¿Por qué la diagonal es un diámetro?', 'Los vértices tocan la circunferencia. La diagonal une dos vértices opuestos y pasa por el centro.'] },
              { t: `Área del cuadrado con su diagonal: $\\dfrac{${2 * r} \\cdot ${2 * r}}{2} = ${sq}$.`, por: ['¿Por qué diagonal por diagonal entre 2?', `Las diagonales parten el cuadrado en $4$ triángulos rectángulos. Cada uno tiene catetos de $${r}$, y $4 \\cdot \\dfrac{${r} \\cdot ${r}}{2} = ${sq}$.`] },
              { t: `Resta: la región mide $${pk(r * r)} - ${sq}$ cm².`, por: pRes }
            ],
            comp: `Estima con $\\pi \\approx 3$: $3 \\cdot ${r * r} - ${sq} = ${r * r}$. Es positivo: el círculo es mayor que el cuadrado de adentro.`,
            si: {
              ladoDiam: { t: `Usaste el diámetro, $${2 * r}$, como lado: $${2 * r} \\cdot ${2 * r} = ${4 * r * r}$. El diámetro es la diagonal, no el lado.`, paso: 3 },
              diametro: { t: `Usaste el diámetro, $${2 * r}$, como radio. El radio es $${r}$.`, paso: 1 },
              perimetro: { t: 'Restaste contornos: $2\\pi r$ y $4$ lados. Piden un área.', paso: 1 },
              alReves: { t: 'Restaste al revés. El cuadrado está dentro del círculo: se resta del círculo.', paso: 4 }
            }, siSinError: 4
          }, key: `o4b${r}`, sy: { e: `pi*${r}**2-(2*${r})**2/2`, a: `${r * r}*pi-${sq}` } });
      } },
      { d: 2, kind: 'concepto', tipo: 'Ángulo inscrito y central', gen: R => {
        const c = 2 * R.int(20, 80), w = R.int(0, 1), ans = w ? c : c / 2, given = w ? c / 2 : c;
        const P = a => [2 * Math.cos(a * RAD), 2 * Math.sin(a * RAD)], a0 = -90 + (360 - c) / 2 - 180;
        return X(NX(ans, [{ v: given, mis: 'lectura', e: 'igual' }, { v: w ? c / 4 : 2 * c, mis: 'calculo', e: 'alReves' }, { v: 180 - ans, mis: 'compl-supl', e: 'suplemento' }], { deg: true }), {
          q: w ? `Un ángulo inscrito en una circunferencia mide $${DG(given)}$. ¿Cuánto mide el ángulo central que abarca el mismo arco?` : `En una circunferencia, un ángulo central mide $${DG(given)}$. ¿Cuánto mide un ángulo inscrito que abarca el mismo arco?`,
          fig: { kind: 'geo', pts: { O: [0, 0], A: P(a0), B: P(a0 + c), V: P(a0 + c + (360 - c) / 2) }, lab: { O: 's' }, circ: [{ c: 'O', r: 2 }], seg: [['O', 'A'], ['O', 'B'], ['V', 'A'], ['V', 'B']], ang: [{ v: 'O', a: 'A', b: 'B', l: w ? '?' : given + '°', r: 12 }, { v: 'V', a: 'A', b: 'B', l: w ? given + '°' : '?', r: 16 }], alt: `Circunferencia de centro O con el ángulo central AOB y el ángulo inscrito AVB, que abarcan el mismo arco AB` },
          sol: {
            v: 2, tipo: 'concepto', piden: w ? 'La medida del ángulo central.' : 'La medida del ángulo inscrito.',
            metodo: { f: 'angulo-inscrito', t: 'Un ángulo inscrito mide la mitad del ángulo central que abarca el mismo arco.' },
            pasos: [
              { t: 'Reconoce los ángulos: $\\angle AOB$ es central y $\\angle AVB$ es inscrito.', por: ['¿Cómo se distinguen?', 'El central tiene el vértice en el centro $O$. El inscrito tiene el vértice sobre la circunferencia. Los dos abarcan el arco entre $A$ y $B$.'] },
              w ? { t: `El central es el doble: $2 \\cdot ${given} = ${ans}$. Mide $${DG(ans)}$.`, por: ['¿Por qué el doble?', 'Desde el centro, el arco se ve con el doble de apertura que desde un punto del borde. La ficha muestra por qué.'] }
                : { t: `El inscrito es la mitad: $${given} \\div 2 = ${ans}$. Mide $${DG(ans)}$.`, por: ['¿Por qué la mitad?', 'Desde un punto del borde, el arco se ve con la mitad de apertura que desde el centro. La ficha muestra por qué.'] }
            ],
            comp: 'Mira la figura: desde el centro, los lados del ángulo se abren más que desde $V$. El central siempre es el mayor.',
            si: {
              igual: { t: 'Pusiste los dos ángulos iguales. Abarcan el mismo arco, pero el inscrito mide la mitad del central.', paso: 2 },
              alReves: { t: w ? 'Dividiste entre 2. El central es el mayor: es el doble del inscrito.' : 'Multiplicaste por 2. El inscrito es el menor: es la mitad del central.', paso: 2 },
              suplemento: { t: 'Restaste de $180^{\\circ}$, como en un par lineal. Aquí la relación es de mitad y doble.', paso: 2 }
            }, siSinError: 2
          },
          key: `o5${c},${w}`, sy: { e: w ? `2*${given}` : `Rational(${given},2)` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Del área a la circunferencia (y al revés)', gen: R => {
        const r = R.int(2, 15), w = R.int(0, 1);
        const pk = k => TX(PI(k));
        const met = { f: 'circulo', t: 'Todo sale del radio $r$. La circunferencia (el contorno) mide $2\\pi r$ y el área mide $\\pi r^2$.' };
        const piR2c = ['¿Por qué $\\pi r^2$?', 'Es la fórmula del área del círculo. El exponente afecta solo al radio.'];
        if (w === 0) return X(NX(PI(r * r), [{ v: PI(2 * r), mis: 'perim-area', e: 'longitud' }, { v: PI(4 * r * r), mis: 'radio-diam', e: 'diametro' }, { v: PI(r), mis: 'calculo', e: 'sinCuadrado' }]), { q: `La circunferencia de una rueda mide $${2 * r}\\pi$ cm. ¿Cuál es el área del círculo, en cm²?`,
          sol: {
            v: 2, piden: 'El área del círculo, en cm².', metodo: met,
            pasos: [
              { t: `Halla el radio: $2\\pi r = ${pk(2 * r)}$, así que $r = ${2 * r} \\div 2 = ${r}$.`, por: ['¿Por qué se divide entre 2?', `En $2\\pi r$ el radio está multiplicado por $2$ y por $\\pi$. Los dos lados llevan $\\pi$, así que $2r = ${2 * r}$.`] },
              { t: `Área: $${r} \\cdot ${r} = ${r * r}$. Mide $${pk(r * r)}$ cm².`, por: piR2c }
            ],
            comp: `Vuelve al dato: con radio $${r}$, la circunferencia es $2 \\cdot ${r} = ${2 * r}$, o sea $${pk(2 * r)}$ cm. Coincide.`,
            si: {
              longitud: { t: `$${pk(2 * r)}$ es la circunferencia que da el enunciado. Piden el área.`, paso: 2 },
              diametro: { t: `Usaste $${2 * r}$ como radio. Ese número es el diámetro: el radio es $${r}$.`, paso: 1 },
              sinCuadrado: { t: `$${pk(r)}$ usa el radio sin elevarlo al cuadrado. El área es $\\pi r^2$.`, paso: 2 }
            }, siSinError: 2
          }, key: `o6a${r}`, sy: { e: `pi*${r}**2` } });
        const n = R.int(2, 10), d = 2 * r;
        return X(NX(PI(n * d), [{ v: PI(n * r), mis: 'radio-diam', e: 'radio' }, { v: PI(n * r * r), mis: 'perim-area', e: 'area' }, { v: PI(d), mis: 'lectura', e: 'unaVuelta' }]), { q: `Una rueda de ${d} cm de diámetro da ${n} vueltas completas sin resbalar. ¿Qué distancia recorre, en cm?`,
          sol: {
            v: 2, piden: 'La distancia recorrida, en cm.', metodo: met,
            pasos: [
              { t: `Una vuelta avanza la circunferencia: $\\pi \\cdot ${d} = ${pk(d)}$ cm.`, por: ['¿Por qué una vuelta avanza la circunferencia?', 'Al rodar sin resbalar, el borde se va apoyando en el suelo. En una vuelta, todo el contorno tocó el suelo una vez.'] },
              { t: `En ${n} vueltas: $${n} \\cdot ${d} = ${n * d}$. Recorre $${pk(n * d)}$ cm.`, por: ['¿Por qué se multiplica?', `Cada vuelta avanza lo mismo. Son ${n} vueltas iguales.`] }
            ],
            comp: `Estima con $\\pi \\approx 3$: cada vuelta avanza unos $3 \\cdot ${d} = ${3 * d}$ cm. Y $${n} \\cdot ${3 * d} = ${3 * n * d}$, un poco menos que $${pk(n * d)}$.`,
            si: {
              radio: { t: `Usaste el radio, $${r}$: $\\pi r$ es solo media vuelta. La circunferencia es $\\pi d$.`, paso: 1 },
              area: { t: 'Usaste el área, $\\pi r^2$. La distancia es una longitud: sale de la circunferencia.', paso: 1 },
              unaVuelta: { t: `$${pk(d)}$ es una sola vuelta. Falta multiplicar por ${n}.`, paso: 2 }
            }, siSinError: 2
          }, key: `o6b${r},${n}`, sy: { e: `${n}*pi*${d}` } });
      } }
    ]
  };

  // ---------- 5.9 Sólidos: volumen ----------
  C.mt59 = {
    objetivo: ['Calcular volúmenes de prismas, cilindros, conos, pirámides y esferas', 'Usar que el volumen cambia con $k^3$ al escalar', 'Resolver problemas de capacidad'],
    teoria: BOARD({
      idea: '<p>El volumen mide cuántos cubitos de 1 unidad caben. Prismas y cilindros son «base por altura»; conos y pirámides son la tercera parte de eso.</p>',
      regla: 'Prisma y cilindro: $V = A_{\\text{base}}\\cdot h$ (cilindro: $\\pi r^2 h$). Pirámide y cono: $V = \\dfrac{1}{3}A_{\\text{base}}\\cdot h$ (cono: $\\dfrac{1}{3}\\pi r^2 h$). Esfera: $V = \\dfrac{4}{3}\\pi r^3$. Si las longitudes se multiplican por $k$, el volumen se multiplica por $k^3$.',
      si: '<p>Tanques, cajas, vasos, helados, piscinas y maquetas.</p>',
      no: '<p>No olvides el $\\dfrac{1}{3}$ del cono y de la pirámide. Las unidades del volumen van al cubo (cm³).</p>',
      porque: '<p>Un prisma se llena con capas iguales a la base, una por cada unidad de altura. Tres pirámides iguales llenan exactamente un prisma con la misma base y altura.</p>'
    }),
    ej: [[0, 2], [1, 3], [5, 4]],
    errores: ['Olvidar el $\\dfrac{1}{3}$ en conos y pirámides.', 'Usar el diámetro en lugar del radio.', 'Multiplicar el volumen por $k$ en lugar de $k^3$.', 'Confundir área de la base con perímetro de la base.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Volumen de un prisma', gen: R => {
        const a = R.int(2, 12), b = R.int(2, 10), h = R.int(2, 15), ans = a * b * h;
        return X(NX(ans, [{ v: 2 * (a * b + a * h + b * h), mis: 'perim-area', e: 'superficie' }, { v: a + b + h, mis: 'calculo', e: 'suma' }, { v: F(ans, 3), mis: 'calculo', e: 'tercio' }], { pos: true }), {
          q: `Una caja con forma de prisma rectangular mide ${a} cm de largo, ${b} cm de ancho y ${h} cm de alto. ¿Cuál es su volumen, en cm³?`, fig: { kind: 'solido', tipo: 'prisma', l: { a: a + ' cm', b: b + ' cm', h: h + ' cm' }, alt: `Prisma rectangular de ${a} por ${b} por ${h} centímetros` },
          sol: {
            v: 2, piden: 'El volumen de la caja, en cm³.',
            metodo: { f: 'volumen-prisma', t: 'El volumen de un prisma es el área de la base por la altura.' },
            pasos: [
              { t: `Área de la base: $${a} \\cdot ${b} = ${a * b}$.`, por: ['¿Qué es la base?', 'Es la cara de abajo de la caja: un rectángulo de largo por ancho.'] },
              { t: `Volumen: $${a * b} \\cdot ${h} = ${ans}$. Son $${ans}$ cm³.`, por: ['¿Por qué base por altura?', `Sobre la base caben $${a * b}$ cubitos de $1$ cm. Se apilan ${h} capas iguales, una por cada centímetro de alto.`] }
            ],
            comp: `Otro orden da lo mismo: $${a} \\cdot ${h} = ${a * h}$, y $${a * h} \\cdot ${b} = ${ans}$.`,
            si: {
              superficie: { t: 'Sumaste las áreas de las 6 caras: eso es la superficie. El volumen es lo que cabe adentro.', paso: 2 },
              suma: { t: 'Sumaste las tres medidas. El volumen se obtiene multiplicándolas.', paso: 2 },
              tercio: { t: 'Dividiste entre 3, como en una pirámide. Una caja es un prisma: no lleva el tercio.', paso: 2 }
            }, siSinError: 2
          },
          key: `v1${a},${b},${h}`, sy: { e: `${a}*${b}*${h}` }
        });
      } },
      { d: 1, kind: 'problema', tipo: 'Volumen de un cilindro', gen: R => {
        const r = R.int(1, 10), h = R.int(2, 15), dia = R.int(0, 1) === 1, ans = r * r * h;
        const pk = k => TX(PI(k)), o = dia ? 1 : 0;
        return X(NX(PI(ans), [{ v: PI(4 * r * r * h), mis: 'radio-diam', e: 'diametro' }, { v: PI(2 * r * h), mis: 'perim-area', e: 'lateral' }, { v: PI(F(ans, 3)), mis: 'calculo', e: 'tercio' }]), {
          q: `Un tanque cilíndrico tiene ${dia ? `diámetro de ${2 * r} m` : `radio de ${r} m`} y altura de ${h} m. ¿Cuál es su volumen, en m³?`, fig: { kind: 'solido', tipo: 'cilindro', l: dia ? { d: 2 * r + ' m', h: h + ' m' } : { r: r + ' m', h: h + ' m' }, alt: `Cilindro de ${dia ? 'diámetro ' + 2 * r : 'radio ' + r} metros y altura ${h} metros` },
          sol: {
            v: 2, piden: 'El volumen del tanque, en m³.',
            metodo: { f: 'volumen-prisma', t: 'Un cilindro se llena como un prisma: área de la base por la altura. Su base es un círculo.' },
            pasos: [
              ...(dia ? [{ t: `Radio: $${2 * r} \\div 2 = ${r}$.`, por: ['¿Por qué la mitad del diámetro?', 'El diámetro cruza el círculo pasando por el centro. Mide dos radios.'] }] : []),
              { t: `Área de la base: $${r} \\cdot ${r} = ${r * r}$, o sea $${pk(r * r)}$ m².`, por: ['¿Por qué la base es $\\pi r^2$?', 'La base del cilindro es un círculo, y el área de un círculo es $\\pi r^2$.'] },
              { t: `Volumen: $${r * r} \\cdot ${h} = ${ans}$. Son $${pk(ans)}$ m³.`, por: ['¿Por qué base por altura?', 'Como en una caja, se apilan capas iguales a la base, una por cada metro de alto.'] }
            ],
            comp: `Estima con $\\pi \\approx 3$: $3 \\cdot ${ans} = ${3 * ans}$. Es menor que la caja que lo rodea: $${2 * r} \\cdot ${2 * r} \\cdot ${h} = ${4 * r * r * h}$.`,
            si: {
              diametro: { t: `Usaste el diámetro, $${2 * r}$, como radio. El radio es $${r}$.`, paso: 1 },
              lateral: { t: 'Usaste $2\\pi r$, que es la circunferencia. La base aporta su área, $\\pi r^2$.', paso: 1 + o },
              tercio: { t: 'Dividiste entre 3, como en un cono. El cilindro no lleva el tercio.', paso: 2 + o }
            }, siSinError: 2 + o
          },
          key: `v2${r},${h},${dia}`, sy: { e: `pi*${r}**2*${h}` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Cono y pirámide', gen: R => {
        const met = { f: 'volumen-cono-piramide', t: 'Un cono o una pirámide ocupa la tercera parte del cilindro o prisma con igual base y altura.' };
        const porTercio = ['¿Por qué la tercera parte?', 'Tres conos llenos de agua llenan exactamente el cilindro de igual base y altura. Con pirámides y prismas pasa lo mismo.'];
        if (R.int(0, 1) === 0) { const r = R.int(1, 9), h = 3 * R.int(1, 6), ans = F(r * r * h, 3), pk = k => TX(PI(k)); return X(NX(PI(ans), [{ v: PI(r * r * h), mis: 'calculo', e: 'sinTercio' }, { v: PI(F(4 * r * r * h, 3)), mis: 'radio-diam', e: 'diametro' }, { v: PI(F(r * h, 3)), mis: 'calculo', e: 'sinCuadrado' }]), { q: `Un cono tiene radio de ${r} cm y altura de ${h} cm. ¿Cuál es su volumen, en cm³?`, fig: { kind: 'solido', tipo: 'cono', l: { r: r + ' cm', h: h + ' cm' }, alt: `Cono de radio ${r} centímetros y altura ${h} centímetros` },
          sol: {
            v: 2, piden: 'El volumen del cono, en cm³.', metodo: met,
            pasos: [
              { t: `Área de la base: $${r} \\cdot ${r} = ${r * r}$, o sea $${pk(r * r)}$.`, por: ['¿Por qué $\\pi r^2$?', 'La base del cono es un círculo, y su área es $\\pi r^2$.'] },
              { t: `Cilindro de igual base y altura: $${r * r} \\cdot ${h} = ${r * r * h}$.`, por: ['¿Por qué calcular un cilindro?', 'El cono cabe tres veces en ese cilindro. Primero se calcula el cilindro.'] },
              { t: `El cono es la tercera parte: $${r * r * h} \\div 3 = ${TX(ans)}$. Son $${pk(ans)}$ cm³.`, por: porTercio }
            ],
            comp: `Vuelve a juntar: $3 \\cdot ${TX(ans)} = ${r * r * h}$, que es el cilindro.`,
            si: {
              sinTercio: { t: 'Calculaste el cilindro. El cono es su tercera parte.', paso: 3 },
              diametro: { t: `Usaste el doble del radio, $${2 * r}$. La base usa el radio, $${r}$.`, paso: 1 },
              sinCuadrado: { t: 'No elevaste el radio al cuadrado. La base es $\\pi r^2$.', paso: 1 }
            }, siSinError: 3
          }, key: `v3a${r},${h}`, sy: { e: `pi*${r}**2*${h}/3` } }); }
        const a = R.int(2, 12), h = R.int(2, 15), ans = F(a * a * h, 3);
        if (ans.d > 1) return null;
        return X(NX(ans, [{ v: a * a * h, mis: 'calculo', e: 'sinTercio' }, { v: F(4 * a * h, 3), mis: 'perim-area', e: 'perimetro' }, { v: F(a * h, 3), mis: 'calculo', e: 'sinCuadrado' }], { pos: true }), { q: `Una pirámide de base cuadrada tiene lado de la base ${a} m y altura ${h} m. ¿Cuál es su volumen, en m³?`,
          sol: {
            v: 2, piden: 'El volumen de la pirámide, en m³.', metodo: met,
            pasos: [
              { t: `Área de la base: $${a} \\cdot ${a} = ${a * a}$.`, por: ['¿Por qué lado por lado?', 'La base es un cuadrado. Su área es lado por lado.'] },
              { t: `Prisma de igual base y altura: $${a * a} \\cdot ${h} = ${a * a * h}$.`, por: ['¿Por qué calcular un prisma?', 'La pirámide cabe tres veces en ese prisma. Primero se calcula el prisma.'] },
              { t: `La pirámide es la tercera parte: $${a * a * h} \\div 3 = ${fr(ans)}$. Son $${fr(ans)}$ m³.`, por: porTercio }
            ],
            comp: `Vuelve a juntar: $3 \\cdot ${fr(ans)} = ${a * a * h}$, que es el prisma.`,
            si: {
              sinTercio: { t: 'Calculaste el prisma. La pirámide es su tercera parte.', paso: 3 },
              perimetro: { t: `Usaste el perímetro de la base, $4 \\cdot ${a}$. La base aporta su área: $${a} \\cdot ${a}$.`, paso: 1 },
              sinCuadrado: { t: 'Usaste el lado una sola vez. El área de la base es lado por lado.', paso: 1 }
            }, siSinError: 3
          }, key: `v3b${a},${h}`, sy: { e: `Rational(${a * a * h},3)` } });
      } },
      { d: 2, kind: 'problema', tipo: 'Volumen de una esfera', gen: R => {
        const r = R.pick([3, 6, 9, 1, 2, 4, 5]), ans = F(4 * r * r * r, 3), r3 = r * r * r;
        return X(NX(PI(ans), [{ v: PI(4 * r * r), mis: 'perim-area', e: 'superficie' }, { v: PI(F(4 * r * r, 3)), mis: 'calculo', e: 'cuadrado' }, { v: PI(F(32 * r * r * r, 3)), mis: 'radio-diam', e: 'diametro' }]), {
          q: `¿Cuál es el volumen, en cm³, de una esfera de radio ${r} cm?`, fig: { kind: 'solido', tipo: 'esfera', l: { r: r + ' cm' }, alt: `Esfera de radio ${r} centímetros` },
          sol: {
            v: 2, piden: 'El volumen de la esfera, en cm³.',
            metodo: { f: 'volumen-esfera', t: 'El volumen de una esfera de radio $r$ es $\\dfrac{4}{3}\\pi r^3$.' },
            pasos: [
              { t: `Eleva el radio al cubo: $${r} \\cdot ${r} \\cdot ${r} = ${r3}$.`, por: ['¿Por qué al cubo?', 'El volumen tiene tres medidas: largo, ancho y alto. Por eso el radio aparece tres veces.'] },
              { t: `Multiplica por $\\dfrac{4}{3}$: $\\dfrac{4 \\cdot ${r3}}{3} = ${TX(ans)}$. Son $${TX({ pi: ans })}$ cm³.`, por: ['¿De dónde sale $\\dfrac{4}{3}$?', 'Es parte de la fórmula. La esfera ocupa dos tercios del cilindro que la envuelve, que mide $2\\pi r^3$.'] }
            ],
            comp: `Estima con $\\pi \\approx 3$: $\\dfrac{4}{3} \\cdot 3 \\cdot ${r3} = ${4 * r3}$. La esfera cabe en un cubo de lado $${2 * r}$, de volumen $${8 * r3}$: cuadra.`,
            si: {
              superficie: { t: 'Usaste $4\\pi r^2$, que es la superficie de la esfera. El volumen usa $r^3$.', paso: 1 },
              cuadrado: { t: 'Elevaste el radio al cuadrado. En el volumen va al cubo.', paso: 1 },
              diametro: { t: `Usaste el diámetro, $${2 * r}$, como radio. El radio es $${r}$.`, paso: 1 }
            }, siSinError: 2
          },
          key: `v4${r}`, sy: { e: `Rational(4,3)*pi*${r}**3` }
        });
      } },
      { d: 2, kind: 'concepto', tipo: 'Escala y volumen', gen: R => {
        const k = R.pick([2, 3, F(1, 2)]), V = R.pick([5, 8, 10, 12, 20, 24, 40]), w = R.int(0, 1), kk = F(k), ans = mul(V, pow(kk, 3)), shape = R.pick(['un cubo', 'una esfera', 'un cilindro (radio y altura)']);
        const f = fr(kk), k3 = pow(kk, 3), f3 = fr(k3);
        const met = { f: 'escala-volumen', t: 'Si todas las medidas se multiplican por un número, el volumen se multiplica por ese número al cubo.' };
        const pFac = { t: `El volumen se multiplica por $${f} \\cdot ${f} \\cdot ${f} = ${f3}$.`, por: ['¿Por qué se multiplica tres veces?', `El volumen usa tres medidas: largo, ancho y alto. Cada una aporta su propio factor $${f}$.`] };
        if (w === 0) return X(NX(k3, [{ v: kk, mis: 'vol-escala', e: 'lineal' }, { v: pow(kk, 2), mis: 'area-k', e: 'area' }, { v: mul(kk, 3), mis: 'calculo', e: 'por3' }]), { q: `Si todas las medidas de ${shape} se multiplican por $${f}$, ¿por cuánto se multiplica su volumen?`, kind: 'concepto',
          sol: {
            v: 2, tipo: 'concepto', piden: 'El número por el que se multiplica el volumen.', metodo: met,
            pasos: [pFac],
            comp: `Pruébalo con un cubo de lado $2$ y volumen $8$. El nuevo tiene lado $${fr(mul(kk, 2))}$ y volumen $${fr(mul(k3, 8))}$. Y $${fr(mul(k3, 8))} \\div 8 = ${f3}$.`,
            si: {
              lineal: { t: `Multiplicaste el volumen solo por $${f}$. Eso les pasa a las longitudes; el volumen tiene tres medidas.`, paso: 1 },
              area: { t: `Usaste $${f}$ al cuadrado, que es el factor del área (dos medidas). El volumen tiene tres.`, paso: 1 },
              por3: { t: `Multiplicaste $${f} \\cdot 3$. Hay que multiplicar $${f}$ por sí mismo tres veces.`, paso: 1 }
            }, siSinError: 1
          }, key: `v5a${fr(kk)},${shape}`, sy: { e: `Rational(${kk.n},${kk.d})**3` } });
        return X(NX(ans, [{ v: mul(V, kk), mis: 'vol-escala', e: 'lineal' }, { v: mul(V, pow(kk, 2)), mis: 'area-k', e: 'area' }, { v: add(V, kk), mis: 'proporcion-aditiva', e: 'suma' }], { pos: true }), { q: `Una maqueta tiene un volumen de ${V} cm³. Se construye otra igual pero con todas las medidas multiplicadas por $${f}$. ¿Cuál es el volumen de la nueva, en cm³?`, kind: 'concepto',
          sol: {
            v: 2, tipo: 'concepto', piden: 'El volumen de la maqueta nueva, en cm³.', metodo: met,
            pasos: [
              pFac,
              { t: `Volumen nuevo: $${V} \\cdot ${f3} = ${fr(ans)}$. Son $${fr(ans)}$ cm³.`, por: ['¿Por qué se multiplica el volumen viejo?', 'Todo el volumen cambia por el mismo factor. Se aplica al volumen completo de la maqueta.'] }
            ],
            comp: `Las medidas se ${eq(kk, F(1, 2)) ? 'achicaron, así que el volumen nuevo debe ser menor' : 'agrandaron, así que el volumen nuevo debe ser mayor'} que $${V}$. Cuadra.`,
            si: {
              lineal: { t: `Multiplicaste por $${f}$ una sola vez. El volumen tiene tres medidas: el factor es $${f3}$.`, paso: 1 },
              area: { t: `Usaste $${f}$ al cuadrado, que es el factor del área. El volumen tiene tres medidas.`, paso: 1 },
              suma: { t: `Sumaste $${f}$. Multiplicar las medidas multiplica el volumen; no le suma.`, paso: 2 }
            }, siSinError: 2
          }, key: `v5b${fr(kk)},${V}`, sy: { e: `${V}*Rational(${kk.n},${kk.d})**3` } });
      } },
      { d: 3, kind: 'pasos', tipo: 'Capacidad y nivel del agua', gen: R => {
        if (R.int(0, 1) === 0) { const a = R.int(10, 40), b = R.int(10, 30), V = a * b * R.int(1, 6), ans = F(V, a * b); return X(NX(ans, [{ v: F(V, a + b), mis: 'calculo', e: 'suma' }, { v: F(V, 2 * (a + b)), mis: 'perim-area', e: 'perimetro' }, { v: V, mis: 'lectura', e: 'dato' }], { pos: true, u: 'cm' }), { q: `Un acuario con base rectangular de ${a} cm por ${b} cm tiene agua. Se mete por completo una piedra de ${V} cm³. ¿Cuántos centímetros sube el nivel del agua?`,
          sol: {
            v: 2, piden: 'Cuántos centímetros sube el nivel del agua.',
            metodo: { f: 'volumen-prisma', t: 'El agua que sube forma un prisma: la base del acuario por la subida.' },
            pasos: [
              { t: `El agua desplazada mide lo mismo que la piedra: $${V}$ cm³.`, por: ['¿Por qué sube el agua?', 'La piedra ocupa un espacio que antes tenía agua. Esa agua sube y ocupa el mismo volumen.'] },
              { t: `Área de la base: $${a} \\cdot ${b} = ${a * b}$. Si sube $s$ cm, la capa cumple $${a * b} \\cdot s = ${V}$.`, por: ['¿Por qué una capa?', 'El agua que sube toma la forma del acuario: un prisma con su base y altura $s$, la subida.'] },
              { t: `Despeja: $s = ${V} \\div ${a * b} = ${fr(ans)}$. Sube $${fr(ans)}$ cm.`, por: ['¿Por qué se divide?', `Si divides los dos lados entre $${a * b}$, la igualdad se mantiene y queda sola la $s$.`] }
            ],
            comp: `Vuelve al enunciado: una capa de $${a} \\cdot ${b} \\cdot ${fr(ans)} = ${V}$ cm³ es justo la piedra.`,
            si: {
              suma: { t: `Dividiste entre $${a} + ${b}$. La base es un área: $${a} \\cdot ${b}$.`, paso: 2 },
              perimetro: { t: `Dividiste entre el perímetro de la base. Hay que dividir entre su área, $${a * b}$.`, paso: 2 },
              dato: { t: `$${V}$ es el volumen de la piedra. Falta repartirlo sobre la base.`, paso: 3 }
            }, siSinError: 3
          }, key: `v6a${a},${b},${V}`, sy: { e: `Rational(${V},${a * b})` } }); }
        const c = R.pick([2, 3]), a = c * R.int(2, 6), b = c * R.int(2, 6), h = c * R.int(2, 6), ans = (a * b * h) / (c * c * c), abh = a * b * h, c3 = c * c * c;
        return X(NX(ans, [{ v: abh / c, mis: 'vol-escala', e: 'entreArista' }, { v: abh / (c * c), mis: 'area-k', e: 'entreCara' }, { v: abh, mis: 'lectura', e: 'dato' }], { pos: true }), { q: `¿Cuántos cubitos de ${c} cm de arista caben exactamente en una caja de ${a} cm × ${b} cm × ${h} cm?`,
          sol: {
            v: 2, piden: 'Cuántos cubitos caben en la caja.',
            metodo: { f: 'volumen-prisma', t: 'Cuenta cuántos cubitos caben a lo largo, a lo ancho y a lo alto, y multiplica.' },
            pasos: [
              { t: `A lo largo: $${a} \\div ${c} = ${a / c}$. A lo ancho: $${b} \\div ${c} = ${b / c}$. A lo alto: $${h} \\div ${c} = ${h / c}$.`, por: ['¿Por qué dividir cada medida?', `Cada cubito ocupa ${c} cm en cada dirección. Así se cuenta cuántos caben en fila.`] },
              { t: `Multiplica: $${a / c} \\cdot ${b / c} \\cdot ${h / c} = ${ans}$. Caben ${ans} cubitos.`, por: ['¿Por qué multiplicar?', 'Una capa tiene filas por columnas de cubitos. Luego se apilan tantas capas como caben a lo alto.'] }
            ],
            comp: `Con volúmenes: la caja mide $${a} \\cdot ${b} \\cdot ${h} = ${abh}$ cm³ y cada cubito $${c} \\cdot ${c} \\cdot ${c} = ${c3}$. Y $${abh} \\div ${c3} = ${ans}$.`,
            si: {
              entreArista: { t: `Dividiste el volumen entre ${c}. Cada cubito ocupa $${c} \\cdot ${c} \\cdot ${c} = ${c3}$ cm³.`, paso: 1 },
              entreCara: { t: 'Dividiste entre el área de una cara del cubito. Falta la tercera medida: la altura.', paso: 1 },
              dato: { t: `$${abh}$ es el volumen de la caja en cm³. Cada cubito ocupa más de 1 cm³.`, paso: 1 }
            }, siSinError: 2
          }, key: `v6b${c},${a},${b},${h}`, sy: { e: `${abh}/${c}**3` } });
      } }
    ]
  };

  // ---------- 5.10 Transformaciones geométricas y sentido espacial ----------
  const planoPt = (P, l, alt) => ({ kind: 'cart', x: [-7, 7], y: [-7, 7], grid: true, pts: [{ p: P, l }], alt });
  C.mt510 = {
    objetivo: ['Reflejar, rotar y trasladar puntos en el plano', 'Reconocer ejes de simetría', 'Razonar con cubos, caras, aristas y vértices'],
    teoria: BOARD({
      idea: '<p>Las transformaciones mueven una figura sin deformarla. En el plano basta seguir qué les pasa a las coordenadas de cada punto.</p>',
      regla: 'Reflexión en el eje $x$: $(x;\\ y) \\to (x;\\ -y)$. En el eje $y$: $(-x;\\ y)$. En la recta $y = x$: $(y;\\ x)$. Rotación de $90^\\circ$ antihoraria (centro en el origen): $(-y;\\ x)$; horaria: $(y;\\ -x)$; de $180^\\circ$: $(-x;\\ -y)$. Traslación por $(a;\\ b)$: $(x + a;\\ y + b)$. Prisma de base con $n$ lados: $n + 2$ caras, $3n$ aristas, $2n$ vértices.',
      si: '<p>Preguntas de «¿dónde queda el punto después de…?», figuras simétricas, cubos pintados y desarrollos de sólidos.</p>',
      no: '<p>Reflejar en el eje $x$ cambia la $y$ (no la $x$). En las rotaciones fíjate en el sentido: antihorario es el contrario a las agujas del reloj.</p>',
      porque: '<p>Reflejar en el eje $x$ es mirar el punto en un espejo horizontal: queda a la misma distancia del eje pero del otro lado, con la misma $x$.</p>'
    }),
    ej: [[0, 2], [1, 3], [4, 4]],
    errores: ['Cambiar el signo de la coordenada equivocada al reflejar.', 'Girar en el sentido contrario.', 'Olvidar que en un cubo pintado las esquinas tienen 3 caras pintadas.', 'Contar mal las aristas de un prisma.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Reflexiones de un punto', gen: R => {
        const x = nz(R, -6, 6), y = nz(R, -6, 6), w = R.int(0, 2); if (x === y || x === -y) return null;
        const img = [[x, -y], [-x, y], [y, x]][w], nm = ['el eje $x$', 'el eje $y$', 'la recta $y = x$'][w];
        const E = w === 2 ? ['diagonalOtra', 'ambos', 'ejeX'] : ['otroEje', 'ambos', 'intercambio'];
        const pt = (a, b) => `(${a};\\ ${b})`;
        const pasos = [
          [{ t: 'Reflejar en el eje $x$ deja igual la $x$ y cambia el signo de la $y$.', por: ['¿Por qué solo cambia la $y$?', 'El eje $x$ es horizontal, como un espejo acostado. El punto pasa al otro lado, arriba o abajo, a la misma distancia.'] },
            { t: `La $y$ pasa de $${y}$ a $${-y}$. La imagen es $${pt(x, -y)}$.`, por: ['¿Por qué no cambia la $x$?', 'El reflejo mueve el punto en vertical. No lo mueve ni a la izquierda ni a la derecha.'] }],
          [{ t: 'Reflejar en el eje $y$ deja igual la $y$ y cambia el signo de la $x$.', por: ['¿Por qué solo cambia la $x$?', 'El eje $y$ es vertical, como un espejo de pie. El punto pasa al otro lado, a la misma distancia.'] },
            { t: `La $x$ pasa de $${x}$ a $${-x}$. La imagen es $${pt(-x, y)}$.`, por: ['¿Por qué no cambia la $y$?', 'El reflejo mueve el punto en horizontal. No lo mueve ni arriba ni abajo.'] }],
          [{ t: 'Reflejar en la recta $y = x$ intercambia las coordenadas.', por: ['¿Por qué se intercambian?', 'En la recta $y = x$ las dos coordenadas son iguales. El espejo cambia los papeles de $x$ y de $y$.'] },
            { t: `La imagen es $${pt(y, x)}$.`, por: ['¿Cambian los signos?', 'No. Solo cambian de lugar: la primera coordenada pasa a segunda y al revés.'] }]
        ][w];
        const comp = [
          `El punto medio entre $P$ y su imagen es $${pt(x, 0)}$: está sobre el eje $x$, que es el espejo.`,
          `El punto medio entre $P$ y su imagen es $${pt(0, y)}$: está sobre el eje $y$, que es el espejo.`,
          'El punto medio entre $P$ y su imagen tiene sus dos coordenadas iguales. Está sobre la recta $y = x$, el espejo.'
        ][w];
        const si = w === 2 ? {
          diagonalOtra: { t: 'Intercambiaste y cambiaste los dos signos. Eso refleja en la otra diagonal, $y = -x$.', paso: 2 },
          ambos: { t: 'Cambiaste los dos signos. Eso es un giro de $180^{\\circ}$. Aquí solo se intercambian.', paso: 1 },
          ejeX: { t: 'Cambiaste el signo de la $y$: eso refleja en el eje $x$. Aquí el espejo es $y = x$.', paso: 1 }
        } : {
          otroEje: { t: `Cambiaste el signo de la otra coordenada. Eso refleja en el eje ${w ? '$x$' : '$y$'}.`, paso: 1 },
          ambos: { t: 'Cambiaste los dos signos. Eso es un giro de $180^{\\circ}$, no un reflejo.', paso: 1 },
          intercambio: { t: 'Intercambiaste las coordenadas. Eso refleja en la recta $y = x$.', paso: 1 }
        };
        return X(NP(img, [{ v: w === 0 ? [-x, y] : w === 1 ? [x, -y] : [-y, -x], mis: 'reflexion', e: E[0] }, { v: [-x, -y], mis: 'reflexion', e: E[1] }, { v: w === 2 ? [x, -y] : [y, x], mis: 'orden', e: E[2] }], ['x', 'y']), {
          q: `¿Cuáles son las coordenadas de la imagen del punto $P(${x};\\ ${y})$ al reflejarlo en ${nm}?`, fig: planoPt([x, y], 'P', `Punto P en (${x}, ${y}) en el plano cartesiano`),
          sol: {
            v: 2, piden: 'Las coordenadas del punto reflejado.',
            metodo: { f: 'reflexiones', t: 'Un reflejo deja el punto a la misma distancia del espejo, pero del otro lado.' },
            pasos, comp, si, siSinError: 2
          },
          key: `w1${x},${y},${w}`, sy: { e: `Tuple(${img[0]},${img[1]})` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Rotaciones de un punto', gen: R => {
        const x = nz(R, -6, 6), y = nz(R, -6, 6), w = R.int(0, 2); if (Math.abs(x) === Math.abs(y)) return null;
        const img = [[-y, x], [y, -x], [-x, -y]][w], nm = ['$90^\\circ$ en sentido antihorario', '$90^\\circ$ en sentido horario', '$180^\\circ$'][w];
        const pt = (a, b) => `(${a};\\ ${b})`;
        const E = w < 2 ? ['sentido', 'reflejo', 'intercambio'] : ['unaCoord', 'unaCoord', 'intercambio'];
        const regla = [
          { t: 'Regla del giro de $90^{\\circ}$ antihorario: $(x;\\ y) \\to (-y;\\ x)$.', por: ['¿De dónde sale la regla?', 'El punto $(1;\\ 0)$ está sobre el eje $x$. Al girar $90^{\\circ}$ antihorario llega a $(0;\\ 1)$, sobre el eje $y$.'] },
          { t: 'Regla del giro de $90^{\\circ}$ horario: $(x;\\ y) \\to (y;\\ -x)$.', por: ['¿De dónde sale la regla?', 'El punto $(1;\\ 0)$ está sobre el eje $x$. Al girar $90^{\\circ}$ horario llega a $(0;\\ -1)$, hacia abajo.'] },
          { t: 'Regla del giro de $180^{\\circ}$: $(x;\\ y) \\to (-x;\\ -y)$.', por: ['¿De dónde sale la regla?', 'Media vuelta lleva el punto al lado opuesto del origen. Las dos coordenadas cambian de signo.'] }
        ][w];
        const apl = [
          { t: `Aplica: la imagen es $${pt(-y, x)}$.`, por: ['¿Cómo no confundir los signos?', `Primero intercambia: $${pt(y, x)}$. Luego cambia el signo de la primera.`] },
          { t: `Aplica: la imagen es $${pt(y, -x)}$.`, por: ['¿Cómo no confundir los signos?', `Primero intercambia: $${pt(y, x)}$. Luego cambia el signo de la segunda.`] },
          { t: `Aplica: la imagen es $${pt(-x, -y)}$.`, por: ['¿Se intercambian las coordenadas?', 'No. En media vuelta solo cambian los dos signos.'] }
        ][w];
        return X(NP(img, [{ v: w === 0 ? [y, -x] : w === 1 ? [-y, x] : [x, -y], mis: w < 2 ? 'orden' : 'reflexion', e: E[0] }, { v: [-x, y], mis: 'reflexion', e: E[1] }, { v: [y, x], mis: 'orden', e: E[2] }], ['x', 'y']), {
          q: `El punto $P(${x};\\ ${y})$ se rota ${nm} alrededor del origen. ¿Cuáles son las coordenadas de su imagen?`, fig: planoPt([x, y], 'P', `Punto P en (${x}, ${y}) en el plano cartesiano`),
          sol: {
            v: 2, piden: 'Las coordenadas del punto rotado.',
            metodo: { f: 'rotaciones', t: 'Un giro alrededor del origen mantiene la distancia al origen. Cada giro tiene su regla para las coordenadas.' },
            pasos: [regla, apl],
            comp: `La distancia al origen no cambia: $${P_(x)}^2 + ${P_(y)}^2 = ${x * x + y * y}$ y $${P_(img[0])}^2 + ${P_(img[1])}^2 = ${x * x + y * y}$.`,
            si: w < 2 ? {
              sentido: { t: `Giraste en el sentido contrario. ${w ? 'Horario es como las agujas del reloj.' : 'Antihorario es al revés que las agujas del reloj.'}`, paso: 1 },
              reflejo: { t: 'Cambiaste un signo sin intercambiar. Eso es un reflejo, no un giro de $90^{\\circ}$.', paso: 1 },
              intercambio: { t: 'Intercambiaste sin cambiar ningún signo. Eso es un reflejo en la recta $y = x$.', paso: 2 }
            } : {
              unaCoord: { t: 'Cambiaste el signo de una sola coordenada. Eso es un reflejo; media vuelta cambia las dos.', paso: 1 },
              intercambio: { t: 'Intercambiaste las coordenadas. En media vuelta no se intercambian: solo cambian de signo.', paso: 2 }
            }, siSinError: 2
          },
          key: `w2${x},${y},${w}`, sy: { e: `Tuple(${img[0]},${img[1]})` }
        });
      } },
      { d: 2, kind: 'pasos', tipo: 'Dos transformaciones seguidas', gen: R => {
        const x = R.int(-5, 5), y = nz(R, -5, 5), a = nz(R, -4, 4), b = nz(R, -4, 4), w = R.int(0, 1);
        const img = w ? [x + a, -(y + b)] : [x + a, -y + b];
        const pt = (p, q) => `(${p};\\ ${q})`;
        const tras = ['¿Cómo se traslada?', 'A la derecha se suma a la $x$ y a la izquierda se resta. Arriba se suma a la $y$ y abajo se resta.'];
        const refl = ['¿Por qué solo cambia la $y$?', 'El eje $x$ es horizontal. El reflejo mueve el punto solo arriba o abajo, a la misma distancia del eje.'];
        const pasos = w ? [
          { t: `Primero traslada: $${x} ${pm(a)} = ${x + a}$ y $${y} ${pm(b)} = ${y + b}$. Queda en $${pt(x + a, y + b)}$.`, por: tras },
          { t: `Luego refleja en el eje $x$: la $y$ cambia de signo. Queda en $${pt(x + a, -(y + b))}$.`, por: refl }
        ] : [
          { t: `Primero refleja en el eje $x$: la $y$ cambia de signo. Queda en $${pt(x, -y)}$.`, por: refl },
          { t: `Luego traslada: $${x} ${pm(a)} = ${x + a}$ y $${-y} ${pm(b)} = ${-y + b}$. Queda en $${pt(x + a, -y + b)}$.`, por: tras }
        ];
        const comp = w
          ? `Deshaz al revés. Reflejar otra vez da $${pt(x + a, y + b)}$. Y $${x + a} ${pm(-a)} = ${x}$, $${y + b} ${pm(-b)} = ${y}$: vuelves a $P$.`
          : `Deshaz al revés. $${x + a} ${pm(-a)} = ${x}$ y $${-y + b} ${pm(-b)} = ${-y}$. Reflejar otra vez da $${pt(x, y)}$: vuelves a $P$.`;
        return X(NP(img, [{ v: w ? [x + a, -y + b] : [x + a, -(y + b)], mis: 'orden', e: 'orden' }, w ? { v: [x - a, -y - b], mis: 'signo' } : { v: [x - a, -y - b], mis: 'signo', e: 'signo' }, w ? { v: [-(x + a), y + b], mis: 'reflexion', e: 'ejeY' } : { v: [-(x + a), y + b], mis: 'reflexion' }], ['x', 'y']), {
          q: w ? `El punto $P(${x};\\ ${y})$ se traslada $${a > 0 ? a + '$ unidades a la derecha' : -a + '$ unidades a la izquierda'} y $${b > 0 ? b + '$ hacia arriba' : -b + '$ hacia abajo'}, y LUEGO se refleja en el eje $x$. ¿Dónde queda?` : `El punto $P(${x};\\ ${y})$ se refleja en el eje $x$ y LUEGO se traslada $${a > 0 ? a + '$ unidades a la derecha' : -a + '$ unidades a la izquierda'} y $${b > 0 ? b + '$ hacia arriba' : -b + '$ hacia abajo'}. ¿Dónde queda?`,
          sol: {
            v: 2, piden: 'Las coordenadas finales del punto.',
            metodo: { f: 'traslaciones', t: 'Aplica las transformaciones una por una, en el orden del enunciado. Cada una parte del punto que dejó la anterior.' },
            pasos, comp,
            si: w ? {
              orden: { t: 'Hiciste las transformaciones en el otro orden. El orden cambia el resultado: sigue el del enunciado.', paso: 1 },
              ejeY: { t: 'Cambiaste el signo de la $x$: eso refleja en el eje $y$. En el eje $x$ cambia la $y$.', paso: 2 }
            } : {
              orden: { t: 'Hiciste las transformaciones en el otro orden. El orden cambia el resultado: sigue el del enunciado.', paso: 1 },
              signo: { t: 'Trasladaste al revés. A la derecha y arriba se suma; a la izquierda y abajo se resta.', paso: 2 }
            }, siSinError: 2
          },
          key: `w3${x},${y},${a},${b},${w}`, sy: { e: `Tuple(${img[0]},${img[1]})` }
        });
      } },
      { d: 1, kind: 'concepto', tipo: 'Ejes de simetría', gen: R => {
        const S = R.pick([['un cuadrado', 4], ['un rectángulo que no es cuadrado', 2], ['un triángulo equilátero', 3], ['un triángulo isósceles que no es equilátero', 1], ['un pentágono regular', 5], ['un hexágono regular', 6], ['un rombo que no es cuadrado', 2], ['un paralelogramo que no es rectángulo ni rombo', 0], ['un octógono regular', 8], ['un trapecio isósceles', 1]]);
        const n = S[1], reg = /regular|equilátero|cuadrado$/.test(S[0]) && !/no es/.test(S[0]);
        const por = {
          'un cuadrado': 'Dos ejes pasan por los puntos medios de lados opuestos. Los otros dos son las diagonales.',
          'un rectángulo que no es cuadrado': 'Dos ejes pasan por los puntos medios de lados opuestos. Las diagonales no sirven: al doblar, las esquinas no coinciden.',
          'un triángulo equilátero': 'Cada eje va de un vértice al punto medio del lado opuesto. Hay 3 vértices.',
          'un triángulo isósceles que no es equilátero': 'El único eje va del vértice entre los lados iguales al punto medio del lado desigual.',
          'un pentágono regular': 'Cada eje va de un vértice al punto medio del lado opuesto. Hay 5 vértices.',
          'un hexágono regular': '3 ejes unen vértices opuestos y otros 3 unen puntos medios de lados opuestos.',
          'un rombo que no es cuadrado': 'Los dos ejes son las diagonales. Las rectas por los puntos medios de los lados no sirven.',
          'un paralelogramo que no es rectángulo ni rombo': 'Ninguna recta lo dobla en dos mitades que coincidan. Media vuelta sí lo deja igual, pero eso no es un eje.',
          'un octógono regular': '4 ejes unen vértices opuestos y otros 4 unen puntos medios de lados opuestos.',
          'un trapecio isósceles': 'El único eje pasa por los puntos medios de los dos lados paralelos.'
        }[S[0]];
        return X(NX(S[1], [{ v: S[1] * 2, mis: 'lectura' }, { v: S[1] + 1, mis: 'calculo' }, { v: S[1] === 4 ? 2 : 4, mis: 'lectura' }]), {
          q: `¿Cuántos ejes de simetría tiene ${S[0]}?`, kind: 'concepto',
          sol: {
            v: 2, tipo: 'concepto', piden: 'Cuántas rectas doblan la figura en dos mitades que coinciden.',
            metodo: { f: 'ejes-simetria', t: 'Un eje de simetría es una recta que dobla la figura en dos mitades que coinciden exactamente.' },
            pasos: [
              { t: 'Busca las rectas que doblan la figura en dos mitades iguales.', por: ['¿Cómo se comprueba un eje?', 'Imagina doblar la figura por esa recta. Si las dos mitades quedan una encima de la otra, es un eje.'] },
              { t: `${por} ${n === 0 ? 'No tiene ejes.' : n === 1 ? 'Tiene 1 eje.' : `Tiene ${n} ejes.`}`, por: reg ? ['¿Hay una regla?', 'Un polígono regular de $n$ lados tiene $n$ ejes de simetría.'] : ['¿Por qué no hay más?', 'Prueba otra recta cualquiera. Al doblar, alguna esquina queda fuera de la otra mitad.'] }
            ],
            si: {}, siSinError: 2
          },
          key: `w4${S[0]}`, sy: { e: `${S[1]}` }
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Cubo pintado', gen: R => {
        const n = R.int(3, 6), w = R.int(0, 3), vals = [8, 12 * (n - 2), 6 * (n - 2) * (n - 2), (n - 2) ** 3], nm = ['exactamente 3 caras pintadas', 'exactamente 2 caras pintadas', 'exactamente 1 cara pintada', 'ninguna cara pintada'][w], ans = vals[w];
        const EI = ['esquinas', 'aristas', 'caras', 'interior'], m = n - 2;
        const grupo = ['3 caras pintadas', '2 caras pintadas', '1 cara pintada', 'ninguna cara pintada'];
        const pasos = [
          [{ t: 'Los cubitos con 3 caras pintadas están en las esquinas.', por: ['¿Por qué en las esquinas?', 'En una esquina se juntan 3 caras del cubo grande. Ningún otro lugar toca 3 caras.'] },
            { t: 'Un cubo tiene 8 esquinas: son 8 cubitos.', por: ['¿Por qué 8?', 'Hay 4 esquinas arriba y 4 abajo.'] }],
          [{ t: 'Los cubitos con 2 caras pintadas están en las aristas, sin contar las esquinas.', por: ['¿Por qué en las aristas?', 'En una arista se juntan 2 caras. Las esquinas tocan 3, así que no cuentan.'] },
            { t: `Cada arista tiene $${n} - 2 = ${m}$ de ellos, y hay 12 aristas: $12 \\cdot ${m} = ${vals[1]}$.`, por: [`¿Por qué ${n} menos 2?`, `Cada arista tiene ${n} cubitos. Los 2 de las puntas son esquinas. Las 12 aristas son 4 arriba, 4 abajo y 4 de pie.`] }],
          [{ t: 'Los cubitos con 1 cara pintada están en el centro de cada cara, sin tocar los bordes.', por: ['¿Por qué sin los bordes?', 'Un cubito del borde de una cara toca también otra cara.'] },
            { t: `Cada cara tiene un cuadrado de $${m} \\cdot ${m} = ${m * m}$, y hay 6 caras: $6 \\cdot ${m * m} = ${vals[2]}$.`, por: [`¿Por qué ${m} por lado?`, `Cada lado de la cara tiene ${n} cubitos. Se quitan los 2 del borde.`] }],
          [{ t: 'Los cubitos sin pintar están adentro, sin tocar la superficie.', por: ['¿Por qué adentro?', 'Cualquier cubito de la superficie tiene al menos una cara pintada.'] },
            { t: `El interior es un cubo de lado $${n} - 2 = ${m}$: $${m} \\cdot ${m} \\cdot ${m} = ${vals[3]}$.`, por: [`¿Por qué ${n} menos 2?`, 'Se quita una capa de cubitos a cada lado: una al principio y otra al final.'] }]
        ][w];
        const si = {};
        vals.forEach((v, i) => { if (i !== w) si[EI[i]] = { t: `$${v}$ es el número de cubitos con ${grupo[i]}. Piden los de ${grupo[w]}.`, paso: 1 }; });
        si.total = { t: `$${n ** 3}$ es el total de cubitos. Piden solo los de ${grupo[w]}.`, paso: 1 };
        return X(NX(ans, vals.map((v, i) => ({ v, mis: 'lectura', e: EI[i] })).filter((v, i) => i !== w).concat([{ v: n ** 3, mis: 'lectura', e: 'total' }]), { pos: true }), {
          q: `Un cubo de ${n} cm de arista se pinta por fuera y luego se corta en cubitos de 1 cm. ¿Cuántos cubitos tienen ${nm}?`, fig: { kind: 'solido', tipo: 'cubo', l: { a: n + ' cm' }, alt: `Cubo de ${n} centímetros de arista` },
          sol: {
            v: 2, piden: `Cuántos cubitos tienen ${nm}.`,
            metodo: { f: 'cubo-pintado', t: 'Cuántas caras pintadas tiene un cubito depende de dónde está: esquina, arista, centro de cara o interior.' },
            pasos,
            comp: `Los cuatro grupos suman el total: $8 + ${vals[1]} + ${vals[2]} + ${vals[3]} = ${n ** 3}$, que es $${n} \\cdot ${n} \\cdot ${n}$.`,
            si, siSinError: 2
          },
          key: `w5${n},${w}`, sy: { e: `${['8', `12*(${n}-2)`, `6*(${n}-2)**2`, `(${n}-2)**3`][w]}` }
        });
      } },
      { d: 2, kind: 'concepto', tipo: 'Caras, aristas y vértices', gen: R => {
        const n = R.int(3, 10), pr = R.int(0, 1) === 1, w = R.int(0, 2), nm = { 3: 'triangular', 4: 'cuadrangular', 5: 'pentagonal', 6: 'hexagonal', 7: 'heptagonal', 8: 'octagonal', 9: 'de base de 9 lados', 10: 'decagonal' }[n];
        const v = pr ? [n + 2, 3 * n, 2 * n] : [n + 1, 2 * n, n + 1], ans = v[w], what = ['caras', 'aristas', 'vértices'][w];
        const o = (w + 1) % 3;
        const p1 = pr
          ? { t: `Un prisma ${nm} tiene dos bases iguales de ${n} lados, unidas por caras laterales.`, por: ['¿Qué es un prisma?', 'Es un sólido con dos bases iguales y paralelas. Sus caras laterales son rectángulos.'] }
          : { t: `Una pirámide ${nm} tiene una base de ${n} lados y una punta arriba.`, por: ['¿Qué es una pirámide?', 'Es un sólido con una base y caras triangulares que suben hasta una punta.'] };
        const p2 = (pr ? [
          { t: `Caras: $2$ bases y ${n} laterales: $2 + ${n} = ${n + 2}$.`, por: [`¿Por qué ${n} caras laterales?`, 'Cada lado de la base sube formando una cara lateral.'] },
          { t: `Aristas: ${n} arriba, ${n} abajo y ${n} laterales: $3 \\cdot ${n} = ${3 * n}$.`, por: ['¿Qué es una arista?', 'Es un borde donde se juntan dos caras.'] },
          { t: `Vértices: ${n} arriba y ${n} abajo: $2 \\cdot ${n} = ${2 * n}$.`, por: ['¿Qué es un vértice?', 'Es una punta donde se juntan aristas.'] }
        ] : [
          { t: `Caras: $1$ base y ${n} triángulos: $1 + ${n} = ${n + 1}$.`, por: [`¿Por qué ${n} triángulos?`, 'Cada lado de la base sube hasta la punta formando un triángulo.'] },
          { t: `Aristas: ${n} en la base y ${n} que suben a la punta: $2 \\cdot ${n} = ${2 * n}$.`, por: ['¿Qué es una arista?', 'Es un borde donde se juntan dos caras.'] },
          { t: `Vértices: ${n} en la base y $1$ arriba: $${n} + 1 = ${n + 1}$.`, por: ['¿Qué es un vértice?', 'Es una punta donde se juntan aristas.'] }
        ])[w];
        return X(NX(ans, [{ v: v[o], mis: 'lectura', e: 'otraCosa' }, { v: pr ? [n + 1, 2 * n, n + 1][w] : [n + 2, 3 * n, 2 * n][w], mis: 'lectura', e: 'otroSolido' }, { v: ans + 2, mis: 'calculo' }], { pos: true }), {
          q: `¿Cuántas ${what} tiene una ${pr ? 'prisma' : 'pirámide'} ${nm}?`.replace('una prisma', 'un prisma'), kind: 'concepto',
          sol: {
            v: 2, tipo: 'concepto', piden: `El número de ${what}.`,
            metodo: { f: 'poliedros', t: 'Cuenta por partes: lo que hay en la base, lo que hay arriba y lo que une las dos.' },
            pasos: [p1, p2],
            comp: `Fórmula de Euler: caras + vértices − aristas $= 2$. Aquí: $${v[0]} + ${v[2]} - ${v[1]} = 2$.`,
            si: {
              otraCosa: { t: `$${v[o]}$ es el número de ${['caras', 'aristas', 'vértices'][o]}. Piden ${what}.`, paso: 2 },
              otroSolido: { t: pr ? 'Contaste como en una pirámide. Un prisma tiene dos bases, no una base y una punta.' : 'Contaste como en un prisma. Una pirámide tiene una sola base y una punta.', paso: 1 }
            }, siSinError: 2
          },
          key: `w6${n},${pr},${w}`, sy: { e: `${ans}` }
        });
      } }
    ]
  };
  // =====================================================================================
  // UNIDAD 6 · Trigonometría [EPN] (al estilo de Stewart, Redlin y Watson: Precálculo)
  // =====================================================================================
  Object.assign(MIS, {
    'cuadrante-signo': { tipo: 'signo', t: 'Olvidar el signo que da el cuadrante', exp: 'El número sale del ángulo de referencia, pero el SIGNO lo da el cuadrante: en el I todas son positivas; en el II solo el seno; en el III solo la tangente; en el IV solo el coseno. Ejemplo: $\\cos 120^\\circ = -\\cos 60^\\circ = -\\tfrac{1}{2}$.' },
    'notables': { tipo: 'procedimiento', t: 'Cruzar los valores notables de seno y coseno', exp: '$\\operatorname{sen}30^\\circ = \\tfrac{1}{2}$ y $\\cos 30^\\circ = \\tfrac{\\sqrt{3}}{2}$; con $60^\\circ$ es al revés. Truco: el seno CRECE de $0^\\circ$ a $90^\\circ$: $\\tfrac{\\sqrt{0}}{2},\\ \\tfrac{\\sqrt{1}}{2},\\ \\tfrac{\\sqrt{2}}{2},\\ \\tfrac{\\sqrt{3}}{2},\\ \\tfrac{\\sqrt{4}}{2}$; el coseno hace lo mismo al revés.' },
    'angulo-ref': { tipo: 'procedimiento', t: 'Calcular mal el ángulo de referencia', exp: 'El ángulo de referencia es el ángulo agudo que forma el lado terminal con el eje $x$ (nunca con el eje $y$): en el cuadrante II es $180^\\circ - \\theta$; en el III, $\\theta - 180^\\circ$; en el IV, $360^\\circ - \\theta$.' },
    'identidad': { tipo: 'conceptual', t: 'Usar una identidad equivocada', exp: 'Las fundamentales: $\\operatorname{sen}^2\\theta + \\cos^2\\theta = 1$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$, $\\tan\\theta = \\dfrac{\\operatorname{sen}\\theta}{\\cos\\theta}$, $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\csc\\theta = \\dfrac{1}{\\operatorname{sen}\\theta}$.' },
    'angulo-doble': { tipo: 'conceptual', t: 'Creer que sen 2θ = 2 sen θ', exp: 'El 2 no «sale» del seno: $\\operatorname{sen}2\\theta = 2\\operatorname{sen}\\theta\\cos\\theta$. Con $\\theta = 30^\\circ$: $\\operatorname{sen}60^\\circ = \\tfrac{\\sqrt{3}}{2}$, pero $2\\operatorname{sen}30^\\circ = 1$.' }
  });
  Object.assign(MICRO, {
    notables: { t: 'Valores notables y círculo unitario', tema: 'mt61', html: '$\\operatorname{sen}$: $0,\\ \\tfrac{1}{2},\\ \\tfrac{\\sqrt{2}}{2},\\ \\tfrac{\\sqrt{3}}{2},\\ 1$ para $0^\\circ, 30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$; el coseno, al revés. Para otro ángulo: busca el ángulo de referencia (con el eje $x$) y pon el signo del cuadrante: en el II solo el seno es positivo, en el III la tangente, en el IV el coseno.' },
    ident: { t: 'Identidades fundamentales', tema: 'mt63', html: 'Pasa todo a senos y cosenos y usa $\\operatorname{sen}^2\\theta + \\cos^2\\theta = 1$ (o sus formas $1 - \\cos^2\\theta = \\operatorname{sen}^2\\theta$ y $1 - \\operatorname{sen}^2\\theta = \\cos^2\\theta$). Ejemplo: $\\dfrac{1 - \\cos^2\\theta}{\\operatorname{sen}\\theta} = \\dfrac{\\operatorname{sen}^2\\theta}{\\operatorname{sen}\\theta} = \\operatorname{sen}\\theta$.' }
  });
  const SEN = tx`\operatorname{sen}`;
  const FNT = { sen: SEN, cos: tx`\cos`, tan: tx`\tan`, csc: tx`\csc`, sec: tx`\sec`, cot: tx`\cot` };
  const FPY = { sen: 'sin', cos: 'cos', tan: 'tan', csc: 'csc', sec: 'sec', cot: 'cot' };
  const SWF = { sen: 'cos', cos: 'sen', tan: 'cot', cot: 'tan', sec: 'csc', csc: 'sec' };
  const QR = ['', 'I', 'II', 'III', 'IV'];
  const ACT6 = (T.activar || {}).identidadesSumaYAnguloDoble;
  // Valor exacto c·√r (r = 1: racional) para operar sin redondear.
  const QZ = x => { x = norm(x); return x.r ? { c: F(x.c), r: x.r } : { c: F(x), r: 1 }; };
  const QV = q => (q == null ? null : !q.c.n ? F(0) : norm(q.r === 1 ? q.c : { c: q.c, r: q.r }));
  const qmul = (a, b) => QZ({ c: mul(a.c, b.c), r: a.r * b.r });
  const qdiv = (a, b) => (a && b && b.c.n ? QZ({ c: div(a.c, mul(b.c, b.r)), r: a.r * b.r }) : null);
  const qadd = (a, b) => (!a || !b ? null : !a.c.n ? b : !b.c.n ? a : a.r === b.r ? QZ({ c: add(a.c, b.c), r: a.r }) : null);
  const qneg = a => (a ? { c: neg(a.c), r: a.r } : null);
  const qk = (k, a) => (a ? QZ({ c: mul(a.c, k), r: a.r }) : null);
  const TAB6 = { 0: [0, 1], 30: [F(1, 2), { c: F(1, 2), r: 3 }], 45: [{ c: F(1, 2), r: 2 }, { c: F(1, 2), r: 2 }], 60: [{ c: F(1, 2), r: 3 }, F(1, 2)], 90: [1, 0] };
  // [ángulo de referencia, signo del seno, signo del coseno, cuadrante]
  const refOf = d => { d = ((d % 360) + 360) % 360; return d <= 90 ? [d, 1, 1, 1] : d <= 180 ? [180 - d, 1, -1, 2] : d <= 270 ? [d - 180, -1, -1, 3] : [360 - d, -1, 1, 4]; };
  const refTex = d => { const q = refOf(d)[3]; return [null, DG(d), tx`180^{\circ} - ${DG(d)}`, tx`${DG(d)} - 180^{\circ}`, tx`360^{\circ} - ${DG(d)}`][q]; };
  function TRIG(fn, d) {
    const [r, ss, cs] = refOf(d); if (!TAB6[r]) return null;
    let s = QZ(TAB6[r][0]), c = QZ(TAB6[r][1]); if (ss < 0) s = qneg(s); if (cs < 0) c = qneg(c);
    return { sen: s, cos: c, tan: qdiv(s, c), cot: qdiv(c, s), sec: qdiv(QZ(1), c), csc: qdiv(QZ(1), s) }[fn];
  }
  const TPY = (fn, d) => `${FPY[fn]}(pi*${d}/180)`;
  const co6 = k => (k === 1 ? '' : k === -1 ? '-' : String(k));
  const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]];
  // Triángulo rectángulo en C con el ángulo agudo en A; a = BC (opuesto a A), b = CA (adyacente), c = AB (hipotenusa).
  function rtTri(a, b, lab, alt, angA) {
    const s = 4.5 / Math.max(a, b);
    return { kind: 'geo', pts: { A: [0, 0], C: [b * s, 0], B: [b * s, a * s] }, seg: [['A', 'C', { l: lab.b }], ['C', 'B', { l: lab.a }], ['A', 'B', { l: lab.c }]], ang: [{ v: 'C', a: 'A', b: 'B', right: true }].concat(angA ? [{ v: 'A', a: 'C', b: 'B', l: angA }] : []), alt };
  }
  // Triángulo rectángulo con un ángulo notable: x = L·(lado buscado)/(lado conocido), con la hipotenusa como unidad.
  const UNIT6 = (th, sw) => { const s = TRIG('sen', th), c = TRIG('cos', th); return { hip: QZ(1), op: sw ? c : s, ady: sw ? s : c }; };
  const UPY6 = th => ({ hip: '1', op: `sin(pi*${th}/180)`, ady: `cos(pi*${th}/180)` });
  const RELF = (kn, un) => ({ ophip: 'sen', hipop: 'sen', adyhip: 'cos', hipady: 'cos', opady: 'tan', adyop: 'tan' })[kn + un];
  const NUMDEN = { sen: ['op', 'hip'], cos: ['ady', 'hip'], tan: ['op', 'ady'] };
  const solveRt = (th, kn, un, L, sw) => { const U = UNIT6(th, sw); return qk(L, qdiv(U[un], U[kn])); };
  function rtSteps(th, kn, un, L, ans, u) {
    const f = RELF(kn, un), [nu, de] = NUMDEN[f], v = TRIG(f, th), up = nu === un;
    return [[tx`${FNT[f]}\,${DG(th)} = \dfrac{${nu === un ? 'x' : L}}{${de === un ? 'x' : L}}`, 'SOH-CAH-TOA respecto al ángulo dado'],
      [up ? tx`x = ${L}\cdot ${FNT[f]}\,${DG(th)} = ${L}\cdot ${TX(QV(v))}` : tx`x = \dfrac{${L}}{${FNT[f]}\,${DG(th)}} = \dfrac{${L}}{${TX(QV(v))}}`, up ? 'se despeja $x$' : 'se despeja $x$ (está abajo)'],
      [tx`x = ${TX(QV(ans))}${u ? tx`\ \mathrm{${u}}` : ''}`, up ? 'valor notable' : 'se simplifica y se racionaliza']];
  }
  const SIDE_N = { hip: 'la hipotenusa', op: 'el cateto opuesto al ángulo', ady: 'el cateto adyacente al ángulo' };

  // ---------- 6.1 Grados y radianes, valores notables, círculo unitario ----------
  const NOTAB = tx`$$\begin{array}{c|ccccc} \theta & 0^{\circ} & 30^{\circ} & 45^{\circ} & 60^{\circ} & 90^{\circ}\\ \hline \operatorname{sen}\theta & 0 & \tfrac{1}{2} & \tfrac{\sqrt{2}}{2} & \tfrac{\sqrt{3}}{2} & 1\\ \cos\theta & 1 & \tfrac{\sqrt{3}}{2} & \tfrac{\sqrt{2}}{2} & \tfrac{1}{2} & 0\\ \tan\theta & 0 & \tfrac{\sqrt{3}}{3} & 1 & \sqrt{3} & \text{no existe} \end{array}$$`;
  C.mt61 = {
    objetivo: ['Pasar ángulos de grados a radianes y de radianes a grados', 'Usar sin calculadora los valores de $0^\\circ$, $30^\\circ$, $45^\\circ$, $60^\\circ$ y $90^\\circ$', 'Hallar seno, coseno y tangente de cualquier ángulo con el círculo unitario'],
    teoria: BOARD({
      idea: '<p>Un ángulo se mide en grados o en radianes: una vuelta completa son $360^\\circ$ o $2\\pi$ radianes. En la circunferencia de radio 1 con centro en el origen (círculo unitario), el lado terminal del ángulo $\\theta$ la corta en el punto $(\\cos\\theta;\\ \\operatorname{sen}\\theta)$. Así se definen seno y coseno para CUALQUIER ángulo, no solo para los agudos.</p>',
      regla: tx`$180^{\circ} = \pi\ \text{rad}$: de grados a radianes se multiplica por $\dfrac{\pi}{180^{\circ}}$; de radianes a grados, por $\dfrac{180^{\circ}}{\pi}$. Longitud de arco: $s = r\,\theta$ ($\theta$ en radianes).` + NOTAB + tx`Para otro ángulo: valor del <b>ángulo de referencia</b> (agudo, con el eje $x$) y signo del <b>cuadrante</b>: en el I todas positivas; en el II solo $\operatorname{sen}$; en el III solo $\tan$; en el IV solo $\cos$.`,
      si: '<p>Cada vez que el ángulo es múltiplo de $30^\\circ$ o de $45^\\circ$ (o de $\\tfrac{\\pi}{6}$ y $\\tfrac{\\pi}{4}$): el examen se resuelve sin calculadora.</p>',
      no: '<p>No midas el ángulo de referencia desde el eje $y$. No olvides el signo: $\\operatorname{sen}210^\\circ$ es NEGATIVO aunque $\\operatorname{sen}30^\\circ$ sea positivo.</p>',
      porque: '<p>Medio triángulo equilátero de lado 2 tiene lados $1$, $\\sqrt{3}$ y $2$: de ahí salen los valores de $30^\\circ$ y $60^\\circ$. Medio cuadrado de lado 1 tiene diagonal $\\sqrt{2}$: de ahí $45^\\circ$. En el círculo unitario, un ángulo y su ángulo de referencia dan puntos simétricos: mismas coordenadas salvo el signo.</p>'
    }),
    ej: [[0, 1], [2, 3], [4, 2]],
    errores: ['Multiplicar por $\\dfrac{180^\\circ}{\\pi}$ cuando se pasa de grados a radianes.', 'Cruzar $\\operatorname{sen}30^\\circ$ con $\\cos 30^\\circ$.', 'Olvidar el signo del cuadrante: $\\cos 120^\\circ$ es negativo.', 'Medir el ángulo de referencia desde el eje $y$.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Grados ↔ radianes', micro: 'notables', gen: R => {
        const k = R.pick([15, 18, 20, 30, 36, 40, 45, 60, 72, 75, 90, 105, 120, 135, 150, 210, 225, 240, 270, 300, 315, 330, 360, 540, 720]), th = { pi: F(k, 180) }, f = F(k, 180);
        if (R.int(0, 1) === 0) return X(NX(th, [{ v: f, mis: 'radian' }, { v: { pi: F(180, k) }, mis: 'radian' }, { v: { pi: F(k, 360) }, mis: 'calculo' }, { v: { pi: F(k, 90) }, mis: 'calculo' }]), {
          q: `Expresa el ángulo de $${DG(k)}$ en radianes.`,
          sol: { piden: 'La medida del ángulo en radianes.', estrategia: 'Como $180^\\circ = \\pi$ rad, se multiplica por $\\dfrac{\\pi}{180^\\circ}$.', pasos: [[tx`${DG(k)}\cdot\dfrac{\pi}{180^{\circ}} = \dfrac{${k}\pi}{180}`, 'factor de conversión'], [tx`= ${TX(th)}`, 'se simplifica la fracción']], res: tx`${TX(th)}\ \text{rad}`, comp: `De regreso: $${TX(th)}\\cdot\\dfrac{180^\\circ}{\\pi} = ${DG(k)}$.` },
          key: `g1a${k}`, sy: { e: `Rational(${k},180)*pi` } });
        return X(NX(k, [{ v: f, mis: 'radian' }, { v: 2 * k, mis: 'calculo' }, { v: F(k, 2), mis: 'calculo' }, { v: k + 180, mis: 'calculo' }], { deg: true, pos: true }), {
          q: `Expresa en grados el ángulo de $${TX(th)}$ radianes.`,
          sol: { piden: 'La medida en grados.', estrategia: 'Se multiplica por $\\dfrac{180^\\circ}{\\pi}$: es lo mismo que cambiar $\\pi$ por $180^\\circ$.', pasos: [[tx`${TX(th)}\cdot\dfrac{180^{\circ}}{\pi} = ${f.d === 1 ? tx`${f.n}\cdot 180^{\circ}` : tx`\dfrac{${f.n === 1 ? '' : f.n + tx`\cdot `}180^{\circ}}{${f.d}}`}`, 'se cancela $\\pi$'], [tx`= ${DG(k)}`, '']], res: DG(k) },
          key: `g1b${k}`, sy: { e: `Rational(${k},180)*pi*180/pi` } });
      } },
      { d: 2, kind: 'problema', tipo: 'Valores notables sin calculadora', micro: 'notables', gen: R => {
        for (let t = 0; t < 60; t++) {
          const w = R.int(0, 3), f = R.pick(['sen', 'cos', 'tan']), g = R.pick(['sen', 'cos', 'tan']), A = R.int(0, 5) ? R.pick([30, 45, 60]) : R.pick([0, 90]), B = R.pick([30, 45, 60]);
          const p = w === 1 ? R.pick([1, 2, 4, 6]) : R.int(1, 4), q = nz(R, -3, 4);
          if (w === 2 && f === g && A === B) continue;
          if ((A === 0 || A === 90) && w !== 0) continue;
          const val = (sw, nosq) => { const a = TRIG(sw ? SWF[f] : f, A), b = TRIG(sw ? SWF[g] : g, B); if (!a || !b) return null;
            if (w === 0) return nosq ? qadd(qk(p, a), qk(q, b)) : qadd(qk(p, qmul(a, a)), qk(q, qmul(b, b)));
            if (w === 1) return qk(p, qmul(a, b));
            if (w === 2) return qdiv(a, b);
            return qadd(qk(p, a), qk(q, b)); };
          const ans = val(false); if (!ans) continue;
          const tf = (h, ang, sq) => tx`${FNT[h]}${sq ? '^2' : ''}${h === 'sen' && !sq ? tx`\,` : ' '}${DG(ang)}`, py = (h, ang) => TPY(h, ang);
          const sgq = q < 0 ? '-' : '+', aq = Math.abs(q);
          const E = [tx`${co6(p)}${tf(f, A, 1)} ${sgq} ${co6(aq)}${tf(g, B, 1)}`, tx`${co6(p)}${tf(f, A)}\cdot ${tf(g, B)}`, tx`\dfrac{${tf(f, A)}}{${tf(g, B)}}`, tx`${co6(p)}${tf(f, A)} ${sgq} ${co6(aq)}${tf(g, B)}`][w];
          const EP = [`${p}*${py(f, A)}**2+(${q})*${py(g, B)}**2`, `${p}*${py(f, A)}*${py(g, B)}`, `${py(f, A)}/${py(g, B)}`, `${p}*${py(f, A)}+(${q})*${py(g, B)}`][w];
          const va = QV(TRIG(f, A)), vb = QV(TRIG(g, B)), P_a = TX(va), P_b = TX(vb), par = s => (/^-|\\sqrt|dfrac/.test(s) ? tx`\left(${s}\right)` : s);
          const S = [tx`${co6(p)}${par(P_a)}^2 ${sgq} ${co6(aq)}${par(P_b)}^2`, tx`${p === 1 ? '' : p + tx`\cdot `}${P_a}\cdot ${par(P_b)}`, tx`\dfrac{${P_a}}{${P_b}}`, tx`${p === 1 ? '' : p + tx`\cdot `}${par(P_a)} ${sgq} ${aq === 1 ? '' : aq + tx`\cdot `}${par(P_b)}`][w];
          return X(NX(QV(ans), [{ v: QV(val(true)), mis: 'notables' }, { v: w === 0 ? QV(val(false, true)) : null, mis: 'calculo' }, { v: QV(qneg(ans)), mis: null }]), {
            q: `Calcula el valor exacto (sin calculadora): $$${E}$$`,
            sol: { piden: 'El valor exacto de la expresión.', estrategia: 'Se reemplaza cada razón por su valor notable y se opera con fracciones y radicales.', pasos: [[tx`${tf(f, A)} = ${P_a},\quad ${tf(g, B)} = ${P_b}`, 'valores notables'], [tx`${E} = ${S}`, 'se reemplaza'], [tx`= ${TX(QV(ans))}`, 'se opera']], res: TX(QV(ans)) },
            key: `g2${w}${f}${A}${g}${B}${p}${q}`, sy: { e: EP } });
        }
        return null;
      } },
      { d: 2, kind: 'problema', tipo: 'Círculo unitario: referencia y signo', micro: 'notables', gen: R => {
        const d = R.pick([120, 135, 150, 210, 225, 240, 300, 315, 330]), fn = R.pick(['sen', 'cos', 'tan']), v = TRIG(fn, d), [r, , , qd] = refOf(d);
        const cx = Math.cos(d * RAD), cy = Math.sin(d * RAD), neg_ = v.c.n < 0, alt = TRIG(fn, 90 - r);
        return X(NX(QV(v), [{ v: QV(qneg(v)), mis: 'cuadrante-signo' }, { v: QV(TRIG(SWF[fn], d)), mis: 'notables' }, { v: QV(neg_ ? qneg(alt) : alt), mis: 'angulo-ref' }, { v: QV(qneg(TRIG(SWF[fn], d))), mis: 'notables' }]), {
          q: `En el círculo unitario de la figura, el lado terminal del ángulo $\\theta = ${DG(d)}$ corta a la circunferencia en $P$. ¿Cuál es el valor exacto de $${FNT[fn]}\\,${DG(d)}$?`,
          fig: { kind: 'cart', x: [-1.5, 1.5], y: [-1.5, 1.5], grid: false, labStep: 1, circles: [{ c: [0, 0], r: 1 }], segs: [{ p1: [0, 0], p2: [cx, cy] }, { p1: [cx, cy], p2: [cx, 0], d: true }], pts: [{ p: [cx, cy], l: 'P', pos: cx < 0 ? (cy < 0 ? 'so' : 'no') : (cy < 0 ? 'se' : 'ne') }], alt: `Círculo unitario con el punto P sobre el lado terminal de un ángulo de ${d} grados, en el cuadrante ${QR[qd]}` },
          sol: { piden: `El valor de $${FNT[fn]}\\,${DG(d)}$.`, estrategia: 'Ángulo de referencia (con el eje $x$) y signo del cuadrante.', pasos: [[tx`${DG(d)}\ \text{está en el cuadrante ${QR[qd]}}`, ''], [tx`\theta_{\text{ref}} = ${refTex(d)} = ${DG(r)}`, 'ángulo agudo con el eje $x$'], [tx`${FNT[fn]}\,${DG(d)} = ${neg_ ? '-' : ''}${FNT[fn]}\,${DG(r)} = ${TX(QV(v))}`, `en el cuadrante ${QR[qd]} ${FNT[fn] === SEN ? 'el seno' : fn === 'cos' ? 'el coseno' : 'la tangente'} es ${neg_ ? 'negativ' : 'positiv'}${fn === 'tan' ? 'a' : 'o'}`]], res: TX(QV(v)), comp: `El punto $P$ está ${cx < 0 ? 'a la izquierda' : 'a la derecha'} del eje $y$ y ${cy < 0 ? 'debajo' : 'encima'} del eje $x$: su coseno es ${cx < 0 ? 'negativo' : 'positivo'} y su seno ${cy < 0 ? 'negativo' : 'positivo'}.` },
          key: `g3${d}${fn}`, sy: { e: TPY(fn, d) } });
      } },
      { d: 1, kind: 'concepto', tipo: 'Cuadrantes, referencia y ángulos coterminales', gen: CV([
        R => {
          const qd = R.int(1, 4), sS = [1, 1, -1, -1][qd - 1], cS = [1, -1, -1, 1][qd - 1], useTan = R.int(0, 1) === 1, Q4 = ['Primer cuadrante', 'Segundo cuadrante', 'Tercer cuadrante', 'Cuarto cuadrante'];
          const c2 = useTan ? tx`\tan\theta ${sS * cS > 0 ? '>' : '<'} 0` : tx`\cos\theta ${cS > 0 ? '>' : '<'} 0`;
          return { q: `Si $${SEN}\\,\\theta ${sS > 0 ? '>' : '<'} 0$ y $${c2}$, ¿en qué cuadrante está el lado terminal de $\\theta$?`, ok: Q4[qd - 1], wr: Q4.filter((_, i) => i !== qd - 1).map(t => ({ t, mis: 'cuadrante-signo' })).concat(['Sobre uno de los ejes']),
            s: { piden: 'El cuadrante a partir de los signos.', txt: `En el círculo unitario, $\\cos\\theta$ es la abscisa y $${SEN}\\,\\theta$ la ordenada del punto. Seno ${sS > 0 ? 'positivo: el punto está ARRIBA' : 'negativo: el punto está ABAJO'} del eje $x$. ${useTan ? `La tangente es seno entre coseno; como es ${sS * cS > 0 ? 'positiva' : 'negativa'}, el coseno ${cS > 0 ? 'es positivo' : 'es negativo'}` : `Coseno ${cS > 0 ? 'positivo' : 'negativo'}`}: el punto está a la ${cS > 0 ? 'DERECHA' : 'IZQUIERDA'} del eje $y$. Eso es el ${Q4[qd - 1].toLowerCase()}.`, res: tx`\text{${Q4[qd - 1]}}` }, k: `g4a${qd}${useTan}` };
        },
        R => {
          let d; do { d = 5 * R.int(19, 71); } while (d % 90 === 0);
          const [r, , , qd] = refOf(d), cand = [Math.abs(d - 90), 90 - r, 360 - d, d - 180, d, 90 + r, 180 - r + 90].filter(v => v > 0 && v !== r);
          return { q: `¿Cuál es el ángulo de referencia de $${DG(d)}$?`, ok: '$' + DG(r) + '$', wr: cand.map((v, i) => ({ t: '$' + DG(v) + '$', mis: i < 2 ? 'angulo-ref' : 'calculo' })),
            s: { piden: 'El ángulo agudo que forma el lado terminal con el eje $x$.', txt: `$${DG(d)}$ está en el cuadrante ${QR[qd]}, así que el ángulo de referencia es $${refTex(d)} = ${DG(r)}$. Se mide SIEMPRE con el eje $x$.`, res: DG(r) }, k: `g4b${d}` };
        },
        R => {
          let b; do { b = 5 * R.int(2, 70); } while (b % 90 === 0);
          const k = R.pick([1, -1, 2]), okv = b + 360 * k;
          return { q: `¿Cuál de estos ángulos es coterminal con $${DG(b)}$ (tiene el mismo lado terminal)?`, ok: '$' + DG(okv) + '$', wr: [{ t: '$' + DG(b + 180) + '$', mis: 'calculo' }, { t: '$' + DG(180 - b) + '$', mis: 'angulo-ref' }, { t: '$' + DG(360 - b) + '$', mis: 'calculo' }, { t: '$' + DG(-b) + '$', mis: 'calculo' }, { t: '$' + DG(b + 90) + '$', mis: 'calculo' }],
            s: { piden: 'Un ángulo que difiera en vueltas completas.', txt: `Dos ángulos son coterminales si difieren en un múltiplo de $360^\\circ$: $${DG(okv)} ${k > 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k) + tx`\cdot `}360^\\circ = ${DG(b)}$.`, res: DG(okv) }, k: `g4c${b},${k}` };
        }
      ]) },
      { d: 2, kind: 'pasos', tipo: 'Radianes: valor exacto y longitud de arco', micro: 'notables', gen: R => {
        const w = R.int(0, 2);
        if (w === 0) {
          const den = R.pick([6, 4, 3]), n = R.pick({ 6: [5, 7, 11], 4: [3, 5, 7], 3: [2, 4, 5] }[den]), d = 180 * n / den, fn = R.pick(['sen', 'cos', 'tan']), v = TRIG(fn, d), [r, , , qd] = refOf(d), neg_ = v.c.n < 0;
          return X(NX(QV(v), [{ v: QV(qneg(v)), mis: 'cuadrante-signo' }, { v: QV(TRIG(SWF[fn], d)), mis: 'notables' }, { v: QV(TRIG(fn, r)), mis: 'cuadrante-signo' }, { v: QV(TRIG(SWF[fn], r)), mis: 'notables' }]), {
            q: `Calcula el valor exacto de $${FNT[fn]}\\left(\\dfrac{${n}\\pi}{${den}}\\right)$.`,
            sol: { piden: 'El valor exacto.', estrategia: 'Se pasa a grados, se busca el ángulo de referencia y se pone el signo del cuadrante.', pasos: [[tx`\dfrac{${n}\pi}{${den}} = \dfrac{${n}\cdot 180^{\circ}}{${den}} = ${DG(d)}`, 'se cambia $\\pi$ por $180^\\circ$'], [tx`${DG(d)} \in \text{cuadrante ${QR[qd]}},\quad \theta_{\text{ref}} = ${DG(r)}`, ''], [tx`${FNT[fn]}\,${DG(d)} = ${neg_ ? '-' : ''}${FNT[fn]}\,${DG(r)} = ${TX(QV(v))}`, 'signo del cuadrante']], res: TX(QV(v)) },
            key: `g5a${n},${den}${fn}`, sy: { e: `${FPY[fn]}(${n}*pi/${den})` } });
        }
        if (w === 1) {
          const r = R.int(2, 12), den = R.pick([2, 3, 4, 6]); let n; do { n = R.int(1, 2 * den - 1); } while (gcd(n, den) !== 1);
          const th = { pi: F(n, den) }, s = { pi: F(r * n, den) }, deg = 180 * n / den;
          return X(NX(s, [{ v: { pi: F(2 * r * n, den) }, mis: 'radio-diam' }, { v: r * deg, mis: 'radian' }, { v: { pi: F(n, den * r) }, mis: 'calculo' }, { v: { pi: F(r * r * n, den) }, mis: 'perim-area' }], { u: 'cm' }), {
            q: `En una circunferencia de radio ${r} cm, un ángulo central de $${TX(th)}$ radianes abarca un arco. ¿Cuánto mide el arco, en cm?`,
            fig: { kind: 'geo', pts: { O: [0, 0], _a: [3, 0], _b: [3 * Math.cos(deg * RAD), 3 * Math.sin(deg * RAD)] }, lab: false, sector: [{ c: 'O', r: 3, a1: 0, a2: deg, fill: true }], circ: [{ c: 'O', r: 3, dash: true }], seg: [['O', '_a', { l: r + ' cm' }], ['O', '_b']], alt: `Circunferencia de radio ${r} centímetros con un sector de ángulo central de ${deg} grados sombreado` },
            sol: { piden: 'La longitud del arco $s$.', estrategia: 'Con el ángulo EN RADIANES, el arco es radio por ángulo.', pasos: [[tx`s = r\,\theta`, '$\\theta$ en radianes'], [tx`s = ${r}\cdot ${TX(th)} = ${TX(s)}`, '']], res: tx`${TX(s)}\ \mathrm{cm}` },
            key: `g5b${r},${n},${den}`, sy: { e: `${r}*${n}*pi/${den}` } });
        }
        const r = R.int(2, 12), s = R.int(1, 30); if (s === r) return null;
        const th = F(s, r);
        return X(NX(th, [{ v: F(r, s), mis: 'calculo' }, { v: { pi: th }, mis: 'radian' }, { v: F(s, 2 * r), mis: 'radio-diam' }, { v: s * r, mis: 'calculo' }]), {
          q: `En una circunferencia de radio ${r} cm, un arco mide ${s} cm. ¿Cuánto mide el ángulo central que lo abarca, en radianes?`,
          sol: { piden: 'El ángulo central $\\theta$ en radianes.', estrategia: 'De $s = r\\,\\theta$ se despeja $\\theta$.', pasos: [[tx`${s} = ${r}\,\theta`, '$s = r\\,\\theta$'], [tx`\theta = \dfrac{${s}}{${r}} = ${fr(th)}`, '']], res: tx`${fr(th)}\ \text{rad}`, comp: 'Un radián es el ángulo cuyo arco mide lo mismo que el radio: por eso la respuesta no lleva $\\pi$.' },
          key: `g5c${r},${s}`, sy: { e: `Rational(${s},${r})` } });
      } },
      { d: 2, kind: 'concepto', tipo: '¿Cuál paso es incorrecto? (círculo unitario)', gen: R => {
        const d = R.pick([120, 135, 150, 210, 225, 240, 300, 315, 330]), fn = R.pick(['sen', 'cos']), [r, ss, cs, qd] = refOf(d);
        let bad = R.pick([null, 1, 2, 3]); if (r === 45 && (bad === 1 || bad === 3)) bad = null;
        const neg_ = (fn === 'sen' ? ss : cs) < 0, R1 = bad === 1 ? 90 - r : r, n1 = bad === 2 ? !neg_ : neg_;
        let v = TRIG(bad === 3 ? SWF[fn] : fn, R1); if (n1) v = qneg(v);
        const steps = [tx`${DG(d)}\ \text{está en el cuadrante ${QR[qd]}}`, bad === 1 ? tx`\theta_{\text{ref}} = ${Math.abs(d - (qd === 2 ? 90 : qd === 3 ? 270 : 270))}^{\circ}` : tx`\theta_{\text{ref}} = ${refTex(d)} = ${DG(r)}`,
          tx`${FNT[fn]}\,${DG(d)} = ${n1 ? '-' : ''}${FNT[fn]}\,${DG(R1)}`, tx`${FNT[fn]}\,${DG(d)} = ${TX(QV(v))}`];
        if (bad === 1 && Math.abs(d - (qd === 2 ? 90 : 270)) !== R1) return null;
        const why = bad == null ? `Todo está bien: $${DG(d)}$ está en el cuadrante ${QR[qd]}, su referencia es $${DG(r)}$ y ahí ${fn === 'sen' ? 'el seno' : 'el coseno'} es ${neg_ ? 'negativo' : 'positivo'}.`
          : bad === 1 ? `El paso 2 mide el ángulo desde el eje $y$. El ángulo de referencia se mide con el eje $x$: $${refTex(d)} = ${DG(r)}$.`
            : bad === 2 ? `El paso 3 pone mal el signo: en el cuadrante ${QR[qd]} ${fn === 'sen' ? 'el seno' : 'el coseno'} es ${neg_ ? 'negativo' : 'positivo'}.`
              : `El paso 4 cruza los valores notables: $${FNT[fn]}\\,${DG(r)} = ${TX(QV(TRIG(fn, r)))}$, no $${TX(QV(TRIG(SWF[fn], r)))}$.`;
        return STEPERR(R, { intro: `Un estudiante calculó $${FNT[fn]}\\,${DG(d)}$ así.`, steps, bad, mis: [null, 'angulo-ref', 'cuadrante-signo', 'notables'][bad || 0], why });
      } },
      { d: 1, kind: 'problema', tipo: 'Ángulo coterminal entre 0° y 360°', gen: R => {
        let b; do { b = 5 * R.int(1, 71); } while (b % 90 === 0);
        const k = R.pick([-2, -1, 1, 2, 3]), th = b + 360 * k;
        return X(NX(b, [{ v: 360 - b, mis: 'calculo' }, { v: Math.abs(th) % 360, mis: 'calculo' }, { v: (b + 180) % 360, mis: 'calculo' }, { v: Math.abs(th) % 180 || 90, mis: 'calculo' }], { deg: true, pos: true }), {
          q: `¿Qué ángulo entre $0^\\circ$ y $360^\\circ$ es coterminal con $${DG(th)}$?`,
          sol: { piden: 'El ángulo coterminal en una sola vuelta.', estrategia: 'Se suman o restan vueltas completas ($360^\\circ$) hasta caer entre $0^\\circ$ y $360^\\circ$.', pasos: [[tx`${DG(th)} ${k > 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k) + tx`\cdot `}360^{\circ} = ${DG(th)} ${k > 0 ? '-' : '+'} ${DG(360 * Math.abs(k))} = ${DG(b)}`, `${Math.abs(k) === 1 ? 'una vuelta' : Math.abs(k) + ' vueltas'}`]], res: DG(b) },
          key: `g7${th}`, sy: { e: `Mod(${th},360)` } });
      } }
    ]
  };

  // ---------- 6.2 Razones trigonométricas en el triángulo rectángulo ----------
  const RAT6 = (op, ad, hy) => ({ sen: [op, hy], cos: [ad, hy], tan: [op, ad], csc: [hy, op], sec: [hy, ad], cot: [ad, op] });
  const CTX62 = [
    { kn: 'ady', un: 'op', q: (L, th) => `Desde un punto del suelo, a ${L} m de la base de un edificio, se ve su parte más alta con un ángulo de elevación de $${DG(th)}$. ¿Cuál es la altura del edificio, en m?`, alt: 'Edificio vertical; desde el suelo se mira su parte más alta con un ángulo de elevación' },
    { kn: 'op', un: 'ady', dep: true, q: (L, th) => `Desde lo alto de un faro de ${L} m de altura se observa un bote con un ángulo de depresión de $${DG(th)}$. ¿A qué distancia de la base del faro está el bote, en m?`, alt: 'Faro vertical y un bote en el mar; desde lo alto del faro se mira el bote hacia abajo' },
    { kn: 'hip', un: 'op', q: (L, th) => `Una escalera de ${L} m está apoyada en una pared vertical y forma con el suelo un ángulo de $${DG(th)}$. ¿A qué altura de la pared llega la escalera, en m?`, alt: 'Escalera apoyada en una pared vertical, inclinada respecto al suelo' },
    { kn: 'hip', un: 'ady', q: (L, th) => `Una escalera de ${L} m está apoyada en una pared vertical y forma con el suelo un ángulo de $${DG(th)}$. ¿A qué distancia de la pared está el pie de la escalera, en m?`, alt: 'Escalera apoyada en una pared vertical, inclinada respecto al suelo' },
    { kn: 'op', un: 'hip', q: (L, th) => `Una rampa sube ${L} m de altura con una inclinación de $${DG(th)}$ respecto al suelo. ¿Cuánto mide la rampa, en m?`, alt: 'Rampa inclinada que sube cierta altura' },
    { kn: 'hip', un: 'op', q: (L, th) => `Una cometa está sujeta con un hilo tenso de ${L} m que forma con el suelo un ángulo de $${DG(th)}$. ¿A qué altura está la cometa, en m?`, alt: 'Cometa sujeta con un hilo tenso desde el suelo' },
    { kn: 'ady', un: 'hip', q: (L, th) => `Un cable tenso va desde lo alto de un poste hasta un punto del suelo situado a ${L} m de su base, y forma con el suelo un ángulo de $${DG(th)}$. ¿Cuánto mide el cable, en m?`, alt: 'Poste vertical con un cable tenso desde su punta hasta el suelo' }
  ];
  const EXP62 = [
    [tx`${SEN}\,\theta + \cos\theta`, (s, c) => add(s, c), 'sin(TH)+cos(TH)'],
    [tx`${SEN}\,\theta\cos\theta`, (s, c) => mul(s, c), 'sin(TH)*cos(TH)'],
    [tx`\sec\theta + \tan\theta`, (s, c) => add(div(F(1), c), div(s, c)), '1/cos(TH)+tan(TH)'],
    [tx`\dfrac{1 - \cos\theta}{${SEN}\,\theta}`, (s, c) => div(sub(F(1), c), s), '(1-cos(TH))/sin(TH)'],
    [tx`\cos^2\theta - ${SEN}^2\theta`, (s, c) => sub(mul(c, c), mul(s, s)), 'cos(TH)**2-sin(TH)**2'],
    [tx`\csc\theta + \cot\theta`, (s, c) => div(add(F(1), c), s), '1/sin(TH)+cos(TH)/sin(TH)'],
    [tx`\dfrac{${SEN}\,\theta - \cos\theta}{\tan\theta}`, (s, c) => div(sub(s, c), div(s, c)), '(sin(TH)-cos(TH))/tan(TH)']
  ];
  C.mt62 = {
    objetivo: ['Definir seno, coseno y tangente en un triángulo rectángulo (y sus recíprocas)', 'Hallar lados desconocidos con un ángulo notable', 'Resolver problemas de ángulos de elevación y de depresión'],
    teoria: BOARD({
      idea: '<p>En un triángulo rectángulo, si se fija un ángulo agudo $\\theta$, las razones entre sus lados NO dependen del tamaño del triángulo (todos los triángulos con ese ángulo son semejantes). Esas razones tienen nombre: seno, coseno y tangente.</p>',
      regla: tx`Respecto al ángulo $\theta$: $\operatorname{sen}\theta = \dfrac{\text{opuesto}}{\text{hipotenusa}}$, $\cos\theta = \dfrac{\text{adyacente}}{\text{hipotenusa}}$, $\tan\theta = \dfrac{\text{opuesto}}{\text{adyacente}}$ (SOH-CAH-TOA). Recíprocas: $\csc\theta = \dfrac{1}{\operatorname{sen}\theta}$, $\sec\theta = \dfrac{1}{\cos\theta}$, $\cot\theta = \dfrac{1}{\tan\theta}$. Si $A$ y $B$ son los ángulos agudos: $\operatorname{sen}A = \cos B$.`,
      si: '<p>Alturas de edificios, escaleras, rampas, cometas, sombras: cualquier situación con un ángulo recto, un ángulo agudo y un lado conocido. El ángulo de DEPRESIÓN (mirando hacia abajo) es igual al de elevación desde el otro punto (alternos internos).</p>',
      no: '<p>«Opuesto» y «adyacente» cambian si cambias de ángulo: siempre di respecto a QUÉ ángulo. La hipotenusa nunca es cateto adyacente.</p>',
      porque: '<p>Todos los triángulos rectángulos con el mismo ángulo agudo son semejantes (AA), así que sus lados son proporcionales y los cocientes no cambian. Por eso una razón trigonométrica es un número que depende solo del ángulo.</p>'
    }),
    ej: [[0, 1], [2, 4], [3, 2]],
    errores: ['Tomar como opuesto el lado opuesto al OTRO ángulo agudo.', 'Usar el coseno cuando la relación es opuesto/hipotenusa.', 'Despejar mal: si $\\cos\\theta = \\dfrac{5}{x}$, entonces $x = \\dfrac{5}{\\cos\\theta}$, no $5\\cos\\theta$.', 'Olvidar que la hipotenusa es el lado frente al ángulo recto.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Razones a partir de los lados', micro: 'trig', gen: R => {
        const [p, q, h] = R.pick(TRIPLES), k = R.int(1, 3), sw = R.int(0, 1), a = (sw ? q : p) * k, b = (sw ? p : q) * k, c = h * k;
        const at = R.pick(['A', 'B']), fn = R.pick(['sen', 'cos', 'tan']), hide = R.int(0, 2);
        const op = at === 'A' ? a : b, ad = at === 'A' ? b : a, RT = RAT6(op, ad, c), ans = F(RT[fn][0], RT[fn][1]);
        const dis = ['sen', 'cos', 'tan', 'csc', 'sec', 'cot'].filter(f => f !== fn).map(f => ({ v: F(RT[f][0], RT[f][1]), mis: f === SWF[fn] || ['sen', 'cos', 'tan'].includes(f) ? 'sohcahtoa' : 'lectura' }));
        const pre = hide === 1 ? [[tx`c = \sqrt{${a}^2 + ${b}^2} = \sqrt{${a * a + b * b}} = ${c}`, 'Pitágoras']] : hide === 2 ? [[tx`a = \sqrt{${c}^2 - ${b}^2} = \sqrt{${c * c - b * b}} = ${a}`, 'Pitágoras']] : [];
        return X(NX(ans, dis, { pos: true }), {
          q: `En el triángulo $ABC$ de la figura (recto en $C$), ¿cuál es el valor de $${FNT[fn]}\\,${at}$?${hide ? ' (Primero calcula el lado que falta.)' : ''}`,
          fig: rtTri(a, b, { a: hide === 2 ? '' : String(a), b: String(b), c: hide === 1 ? '' : String(c) }, `Triángulo rectángulo ABC, recto en C, con BC = ${hide === 2 ? 'desconocido' : a}, CA = ${b} y AB = ${hide === 1 ? 'desconocida' : c}`),
          sol: { piden: `$${FNT[fn]}\\,${at}$.`, estrategia: `Respecto al ángulo $${at}$: identificar opuesto, adyacente e hipotenusa.`, pasos: pre.concat([[tx`\text{op} = ${op},\quad \text{ady} = ${ad},\quad \text{hip} = ${c}`, `respecto a $${at}$`], [tx`${FNT[fn]}\,${at} = \dfrac{${RT[fn][0]}}{${RT[fn][1]}} = ${fr(ans)}`, '']]), res: fr(ans) },
          key: `r1${a},${b},${at},${fn},${hide}`, sy: { e: `${FPY[fn]}(atan(Rational(${op},${ad})))` } });
      } },
      { d: 2, kind: 'pasos', tipo: 'Dada una razón, hallar otra', micro: 'trig', gen: R => {
        const gf = R.pick(['sen', 'cos', 'tan']), q0 = R.int(2, 9), p0 = gf === 'tan' ? R.int(1, 9) : R.int(1, q0 - 1); if (gcd(p0, q0) !== 1 || (gf === 'tan' && p0 === q0)) return null;
        const sides = (bad) => { const m = gf === 'tan' ? p0 * p0 + q0 * q0 : q0 * q0 - p0 * p0, mq = bad ? QZ(m) : QZ({ c: 1, r: m });
          return gf === 'sen' ? { op: QZ(p0), hy: QZ(q0), ad: mq, m, miss: 'ady' } : gf === 'cos' ? { ad: QZ(p0), hy: QZ(q0), op: mq, m, miss: 'op' } : { op: QZ(p0), ad: QZ(q0), hy: mq, m, miss: 'hip' }; };
        const af = R.pick(['sen', 'cos', 'tan', 'sec', 'csc', 'cot'].filter(f => f !== gf)), S0 = sides(false), S1 = sides(true);
        const val = (S, f) => { const RT = RAT6(S.op, S.ad, S.hy); return QV(qdiv(RT[f][0], RT[f][1])); };
        const ans = val(S0, af), RT0 = RAT6(S0.op, S0.ad, S0.hy);
        const nm = { op: 'op', ady: 'ady', hip: 'hip' }, gN = gf === 'cos' ? ['ady', 'hip'] : gf === 'sen' ? ['op', 'hip'] : ['op', 'ady'];
        const missT = gf === 'tan' ? tx`\text{hip} = \sqrt{${p0}^2 + ${q0}^2}` : tx`\text{${S0.miss}} = \sqrt{${q0}^2 - ${p0}^2}`;
        const sv = x => (x.r === 1 ? M.exVal(QV(x)) : Math.sqrt(x.r) * M.exVal(x.c)), opN = sv(S0.op), adN = sv(S0.ad);
        const lb = (k, Q) => (S0.miss === k ? 'x' : TX(QV(Q)));
        return X(NX(ans, [{ v: val(S0, SWF[af]), mis: 'sohcahtoa' }, { v: QV(qdiv(RT0[af][1], RT0[af][0])), mis: 'lectura' }, { v: val(S1, af), mis: 'pitagoras' }, { v: QV(qneg(QZ(ans))), mis: null }]), {
          q: `Si $\\theta$ es un ángulo agudo y $${FNT[gf]}\\,\\theta = ${fr(F(p0, q0))}$, ¿cuánto vale $${FNT[af]}\\,\\theta$?`,
          fig: rtTri(opN, adN, { a: lb('op', S0.op), b: lb('ady', S0.ad), c: lb('hip', S0.hy) }, `Triángulo rectángulo con el ángulo agudo θ en A; se conocen dos lados (${p0} y ${q0}) y falta el tercero`, 'θ'),
          sol: { piden: `$${FNT[af]}\\,\\theta$.`, estrategia: 'Se dibuja un triángulo rectángulo con esos lados, se halla el tercero con Pitágoras y se lee la razón pedida.', pasos: [[tx`${FNT[gf]}\,\theta = \dfrac{${p0}}{${q0}} = \dfrac{\text{${nm[gN[0]]}}}{\text{${nm[gN[1]]}}}`, 'se toman esos lados'], [tx`${missT} = ${TX(QV(gf === 'tan' ? S0.hy : S0[S0.miss === 'ady' ? 'ad' : 'op']))}`, 'Pitágoras'], [tx`${FNT[af]}\,\theta = \dfrac{${TX(QV(RT0[af][0]))}}{${TX(QV(RT0[af][1]))}} = ${TX(ans)}`, 'se racionaliza si hace falta']], res: TX(ans) },
          key: `r2${gf}${p0},${q0}${af}`, sy: { e: `${FPY[af]}(${{ sen: 'asin', cos: 'acos', tan: 'atan' }[gf]}(Rational(${p0},${q0})))` } });
      } },
      { d: 2, kind: 'problema', tipo: 'Lado desconocido con un ángulo notable', micro: 'trig', gen: R => {
        const th = R.pick([30, 45, 60]), kn = R.pick(['hip', 'ady', 'op']), un = R.pick(['hip', 'ady', 'op'].filter(z => z !== kn)), L = R.int(2, 12) * (kn === 'hip' && th !== 45 ? 2 : 1);
        const ans = solveRt(th, kn, un, L), Up = UPY6(th);
        const lab = { a: kn === 'op' ? String(L) : un === 'op' ? 'x' : '', b: kn === 'ady' ? String(L) : un === 'ady' ? 'x' : '', c: kn === 'hip' ? String(L) : un === 'hip' ? 'x' : '' };
        return X(NX(QV(ans), [{ v: QV(solveRt(th, kn, un, L, true)), mis: 'sohcahtoa' }, { v: QV(qk(L, qdiv(UNIT6(th)[kn], UNIT6(th)[un]))), mis: 'despeje-div' }, { v: L, mis: 'lectura' }, { v: QV(qk(L, qmul(UNIT6(th)[un], UNIT6(th)[kn]))), mis: 'calculo' }]), {
          q: `En el triángulo rectángulo de la figura, el ángulo en $A$ mide $${DG(th)}$ y ${SIDE_N[kn]} $A$ mide ${L}. ¿Cuánto mide $x$?`,
          fig: rtTri(Math.sin(th * RAD), Math.cos(th * RAD), lab, `Triángulo rectángulo con un ángulo de ${th} grados en A; ${SIDE_N[kn]} mide ${L} y el lado x es ${SIDE_N[un]}`, th + '°'),
          sol: { piden: `El lado $x$ (${SIDE_N[un]}).`, estrategia: `Se elige la razón que relaciona ${SIDE_N[kn]} con ${SIDE_N[un]}.`, pasos: rtSteps(th, kn, un, L, ans), res: TX(QV(ans)) },
          key: `r3${th}${kn}${un}${L}`, sy: { e: `${L}*(${Up[un]})/(${Up[kn]})` } });
      } },
      { d: 2, kind: 'pasos', tipo: 'Elevación, depresión, escaleras y rampas', micro: 'trig', gen: R => {
        const cx = R.pick(CTX62), th = R.pick([30, 45, 60]), L = R.int(2, 25) * (cx.kn === 'hip' && th !== 45 ? 2 : 1), { kn, un } = cx;
        const ans = solveRt(th, kn, un, L), Up = UPY6(th);
        const lab = { a: kn === 'op' ? L + ' m' : un === 'op' ? 'x' : '', b: kn === 'ady' ? L + ' m' : un === 'ady' ? 'x' : '', c: kn === 'hip' ? L + ' m' : un === 'hip' ? 'x' : '' };
        const steps = rtSteps(th, kn, un, L, ans, 'm');
        if (cx.dep) steps.unshift([tx`\text{ángulo en el bote} = ${DG(th)}`, 'depresión = elevación (alternos internos)']);
        return X(NX(QV(ans), [{ v: QV(solveRt(th, kn, un, L, true)), mis: 'sohcahtoa' }, { v: QV(qk(L, qdiv(UNIT6(th)[kn], UNIT6(th)[un]))), mis: 'despeje-div' }, { v: L, mis: 'lectura' }], { u: 'm' }), {
          q: cx.q(L, th),
          fig: rtTri(Math.sin(th * RAD), Math.cos(th * RAD), lab, `${cx.alt}: triángulo rectángulo con un ángulo de ${th} grados en A`, th + '°'),
          sol: { piden: `La medida $x$ (${SIDE_N[un]}).`, estrategia: 'Se dibuja el triángulo rectángulo, se marca el ángulo y se elige la razón que une el dato con la incógnita.', pasos: steps, res: tx`${TX(QV(ans))}\ \mathrm{m}` },
          key: `r4${CTX62.indexOf(cx)},${th},${L}`, sy: { e: `${L}*(${Up[un]})/(${Up[kn]})` } });
      } },
      { d: 1, kind: 'concepto', tipo: 'Opuesto, adyacente y cofunciones', gen: CV([
        R => {
          const at = R.pick(['A', 'B']), fn = R.pick(['sen', 'cos', 'tan']), op = at === 'A' ? 'a' : 'b', ad = at === 'A' ? 'b' : 'a';
          const RT = RAT6(op, ad, 'c'), T_ = f => tx`$\dfrac{${RT[f][0]}}{${RT[f][1]}}$`;
          return { q: `En el triángulo $ABC$ de la figura (recto en $C$), los lados opuestos a $A$, $B$ y $C$ miden $a$, $b$ y $c$. ¿Cuál es igual a $${FNT[fn]}\\,${at}$?`, fig: rtTri(3, 4, { a: 'a', b: 'b', c: 'c' }, 'Triángulo rectángulo ABC, recto en C; a es el lado BC, b es el lado CA y c es la hipotenusa AB'),
            ok: T_(fn), wr: ['sen', 'cos', 'tan', 'csc', 'sec', 'cot'].filter(f => T_(f) !== T_(fn)).map(f => ({ t: T_(f), mis: 'sohcahtoa' })),
            s: { piden: `$${FNT[fn]}\\,${at}$ en letras.`, txt: `Respecto a $${at}$: el opuesto es $${op}$, el adyacente es $${ad}$ y la hipotenusa es $c$. Entonces $${FNT[fn]}\\,${at} = ${T_(fn).replace(/\$/g, '')}$.`, res: T_(fn).replace(/\$/g, '') }, k: `r5a${at}${fn}` };
        },
        R => {
          const TR = [tx`$${SEN}\,A = \cos B$`, tx`$\cos A = ${SEN}\,B$`, tx`$\tan A = \dfrac{1}{\tan B}$`, tx`$\tan A = \cot B$`], FA = [tx`$${SEN}\,A = ${SEN}\,B$`, tx`$\cos A = \cos B$`, tx`$\tan A = \tan B$`, tx`$${SEN}\,A + \cos B = 1$`, tx`$${SEN}\,A = \dfrac{1}{\cos B}$`, tx`$\tan A = -\tan B$`];
          const ok = R.pick(TR);
          return { q: 'Si $A$ y $B$ son los ángulos agudos de un triángulo rectángulo, ¿cuál igualdad es SIEMPRE verdadera?', ok, wr: FA.map(t => ({ t, mis: 'sohcahtoa' })),
            s: { piden: 'La relación entre las razones de los dos ángulos agudos.', txt: 'El cateto opuesto a $A$ es el adyacente a $B$ (y al revés), y la hipotenusa es la misma. Por eso $\\operatorname{sen}A = \\cos B$, $\\cos A = \\operatorname{sen}B$ y $\\tan A = \\dfrac{1}{\\tan B} = \\cot B$ (cofunciones: $A + B = 90^\\circ$).', res: ok.replace(/\$/g, '') }, k: `r5b${TR.indexOf(ok)}` };
        },
        R => {
          const f = R.pick(['sen', 'cos', 'tan']), up = f !== 'cos', Q = ['Aumenta', 'Disminuye', 'No cambia', 'Primero aumenta y luego disminuye', 'Depende del tamaño del triángulo'];
          return { q: `En un triángulo rectángulo, si el ángulo agudo $\\theta$ crece (sin llegar a $90^\\circ$), ¿qué pasa con $${FNT[f]}\\,\\theta$?`, ok: up ? Q[0] : Q[1], wr: [up ? Q[1] : Q[0], Q[2], Q[3], { t: Q[4], mis: 'sohcahtoa' }],
            s: { piden: 'Cómo cambia la razón con el ángulo.', txt: f === 'cos' ? 'Con la hipotenusa fija, al abrir el ángulo el cateto adyacente se acorta: el coseno disminuye ($\\cos 30^\\circ > \\cos 60^\\circ$).' : f === 'sen' ? 'Con la hipotenusa fija, al abrir el ángulo el cateto opuesto se alarga: el seno aumenta ($\\operatorname{sen}30^\\circ < \\operatorname{sen}60^\\circ$).' : 'Con el adyacente fijo, al abrir el ángulo el opuesto crece sin límite: la tangente aumenta ($\\tan 30^\\circ < \\tan 45^\\circ < \\tan 60^\\circ$). La razón NO depende del tamaño del triángulo.', res: tx`\text{${up ? Q[0] : Q[1]}}` }, k: `r5c${f}` };
        }
      ]) },
      { d: 2, kind: 'problema', tipo: 'Dada una razón, evaluar una expresión', micro: 'trig', gen: R => {
        const [a, b, c] = R.pick(TRIPLES), sw = R.int(0, 1), op = sw ? b : a, ad = sw ? a : b, gf = R.pick(['tan', 'sen', 'cos']), E = R.pick(EXP62);
        const s = F(op, c), co = F(ad, c), giv = { tan: F(op, ad), sen: s, cos: co }[gf], ans = E[1](s, co);
        const TH = { tan: `atan(Rational(${op},${ad}))`, sen: `asin(Rational(${op},${c}))`, cos: `acos(Rational(${ad},${c}))` }[gf];
        return X(NX(ans, [{ v: E[1](co, s), mis: 'sohcahtoa' }, { v: E[1](F(op, ad), co), mis: 'sohcahtoa' }, { v: E[1](s, F(ad, op)), mis: 'lectura' }]), {
          q: `Si $\\theta$ es agudo y $${FNT[gf]}\\,\\theta = ${fr(giv)}$, calcula $$${E[0]}$$`,
          sol: { piden: 'El valor de la expresión.', estrategia: 'Se dibuja el triángulo, se completa el lado que falta y se reemplazan seno y coseno.', pasos: [[tx`\text{op} = ${op},\quad \text{ady} = ${ad},\quad \text{hip} = \sqrt{${op}^2 + ${ad}^2} = ${c}`, 'Pitágoras'], [tx`${SEN}\,\theta = ${fr(s)},\quad \cos\theta = ${fr(co)}`, ''], [tx`${E[0]} = ${fr(ans)}`, 'se reemplaza y se simplifica']], res: fr(ans) },
          key: `r6${op},${ad},${gf},${EXP62.indexOf(E)}`, sy: { e: E[2].replace(/TH/g, TH) } });
      } },
      { d: 2, kind: 'concepto', tipo: '¿Cuál paso es incorrecto? (triángulo rectángulo)', gen: R => {
        const th = R.pick([30, 60, 45]), h = 2 * R.int(2, 9); let bad = R.pick([null, 0, 1, 2, 3]);
        if (th === 45 && (bad === 0 || bad === 2)) bad = null;
        const f1 = bad === 0 ? 'cos' : 'sen', dv = bad === 1, v3 = TRIG(bad === 2 ? SWF[f1] : f1, th);
        let r4 = dv ? qdiv(QZ(h), v3) : qk(h, v3); if (bad === 3) r4 = qk(2, r4);
        const steps = [tx`${FNT[f1]}\,${DG(th)} = \dfrac{x}{${h}}`, dv ? tx`x = \dfrac{${h}}{${FNT[f1]}\,${DG(th)}}` : tx`x = ${h}\cdot ${FNT[f1]}\,${DG(th)}`, dv ? tx`x = \dfrac{${h}}{${TX(QV(v3))}}` : tx`x = ${h}\cdot ${TX(QV(v3))}`, tx`x = ${TX(QV(r4))}`];
        const ok = qk(h, TRIG('sen', th));
        const why = bad == null ? `Todo está bien: $x$ es el opuesto a $${DG(th)}$ y $${h}$ es la hipotenusa, así que se usa el seno: $x = ${TX(QV(ok))}$.` : [`El paso 1 usa el coseno, pero $x$ es el cateto OPUESTO al ángulo y ${h} la hipotenusa: opuesto/hipotenusa es el SENO.`, `El paso 2 despeja mal: si $\\dfrac{x}{${h}} = ${SEN}\\,${DG(th)}$, entonces $x = ${h}\\cdot ${SEN}\\,${DG(th)}$ (se multiplica, no se divide).`, `El paso 3 usa el valor de $\\cos ${DG(th)}$: $${SEN}\\,${DG(th)} = ${TX(QV(TRIG('sen', th)))}$.`, `El paso 4 opera mal: $${h}\\cdot ${TX(QV(TRIG('sen', th)))} = ${TX(QV(ok))}$.`][bad];
        return STEPERR(R, { intro: `En un triángulo rectángulo, la hipotenusa mide ${h} y el cateto $x$ es opuesto al ángulo de $${DG(th)}$. Un estudiante calculó $x$ así.`, steps, bad, mis: [null, 'sohcahtoa', 'despeje-div', 'notables', 'calculo'][bad == null ? 0 : bad + 1], why });
      } }
    ]
  };

  // ---------- 6.3 Identidades trigonométricas fundamentales ----------
  const RES6 = { sen: [tx`${SEN}\,\theta`, 'sin(theta)'], cos: [tx`\cos\theta`, 'cos(theta)'], tan: [tx`\tan\theta`, 'tan(theta)'], cot: [tx`\cot\theta`, 'cot(theta)'], sec: [tx`\sec\theta`, 'sec(theta)'], csc: [tx`\csc\theta`, 'csc(theta)'], uno: ['1', '1'], sen2: [tx`${SEN}^2\theta`, 'sin(theta)**2'], cos2: [tx`\cos^2\theta`, 'cos(theta)**2'], tan2: [tx`\tan^2\theta`, 'tan(theta)**2'], sec2: [tx`\sec^2\theta`, 'sec(theta)**2'] };
  const SIMP6 = [
    [tx`\dfrac{1 - \cos^2\theta}{${SEN}\,\theta}`, '(1-cos(theta)**2)/sin(theta)', 'sen', [[tx`= \dfrac{${SEN}^2\theta}{${SEN}\,\theta}`, 'pitagórica: $1 - \\cos^2\\theta = \\operatorname{sen}^2\\theta$'], [tx`= ${SEN}\,\theta`, 'se simplifica']]],
    [tx`\tan\theta\cos\theta`, 'tan(theta)*cos(theta)', 'sen', [[tx`= \dfrac{${SEN}\,\theta}{\cos\theta}\cdot\cos\theta`, 'de cociente'], [tx`= ${SEN}\,\theta`, 'se simplifica']]],
    [tx`\dfrac{${SEN}\,\theta}{\tan\theta}`, 'sin(theta)/tan(theta)', 'cos', [[tx`= ${SEN}\,\theta\cdot\dfrac{\cos\theta}{${SEN}\,\theta}`, 'dividir es multiplicar por el recíproco'], [tx`= \cos\theta`, 'se simplifica']]],
    [tx`(1 + \tan^2\theta)\cos^2\theta`, '(1+tan(theta)**2)*cos(theta)**2', 'uno', [[tx`= \sec^2\theta\cos^2\theta`, 'pitagórica'], [tx`= \dfrac{1}{\cos^2\theta}\cdot\cos^2\theta = 1`, 'recíproca']]],
    [tx`\dfrac{\sec^2\theta - 1}{\tan\theta}`, '(sec(theta)**2-1)/tan(theta)', 'tan', [[tx`= \dfrac{\tan^2\theta}{\tan\theta}`, 'pitagórica'], [tx`= \tan\theta`, 'se simplifica']]],
    [tx`\cos\theta\,(\sec\theta - \cos\theta)`, 'cos(theta)*(sec(theta)-cos(theta))', 'sen2', [[tx`= \cos\theta\sec\theta - \cos^2\theta`, 'distributiva'], [tx`= 1 - \cos^2\theta = ${SEN}^2\theta`, 'recíproca y pitagórica']]],
    [tx`${SEN}\,\theta\csc\theta - \cos^2\theta`, 'sin(theta)*csc(theta)-cos(theta)**2', 'sen2', [[tx`= 1 - \cos^2\theta`, 'recíproca'], [tx`= ${SEN}^2\theta`, 'pitagórica']]],
    [tx`(1 - ${SEN}^2\theta)\sec\theta`, '(1-sin(theta)**2)*sec(theta)', 'cos', [[tx`= \cos^2\theta\cdot\dfrac{1}{\cos\theta}`, 'pitagórica y recíproca'], [tx`= \cos\theta`, 'se simplifica']]],
    [tx`(${SEN}\,\theta + \cos\theta)^2 - 2${SEN}\,\theta\cos\theta`, '(sin(theta)+cos(theta))**2-2*sin(theta)*cos(theta)', 'uno', [[tx`= ${SEN}^2\theta + 2${SEN}\,\theta\cos\theta + \cos^2\theta - 2${SEN}\,\theta\cos\theta`, 'cuadrado de un binomio'], [tx`= ${SEN}^2\theta + \cos^2\theta = 1`, 'pitagórica']]],
    [tx`\dfrac{\csc\theta}{\sec\theta}`, 'csc(theta)/sec(theta)', 'cot', [[tx`= \dfrac{1}{${SEN}\,\theta}\cdot\cos\theta`, 'recíprocas'], [tx`= \dfrac{\cos\theta}{${SEN}\,\theta} = \cot\theta`, 'de cociente']]],
    [tx`\cot\theta\,${SEN}\,\theta`, 'cot(theta)*sin(theta)', 'cos', [[tx`= \dfrac{\cos\theta}{${SEN}\,\theta}\cdot ${SEN}\,\theta`, 'de cociente'], [tx`= \cos\theta`, 'se simplifica']]],
    [tx`\sec^2\theta - \tan^2\theta`, 'sec(theta)**2-tan(theta)**2', 'uno', [[tx`= (1 + \tan^2\theta) - \tan^2\theta`, 'pitagórica'], [tx`= 1`, '']]],
    [tx`\dfrac{\tan\theta}{\sec\theta}`, 'tan(theta)/sec(theta)', 'sen', [[tx`= \dfrac{${SEN}\,\theta}{\cos\theta}\cdot\cos\theta`, 'de cociente y recíproca'], [tx`= ${SEN}\,\theta`, 'se simplifica']]],
    [tx`${SEN}^2\theta\,(1 + \cot^2\theta)`, 'sin(theta)**2*(1+cot(theta)**2)', 'uno', [[tx`= ${SEN}^2\theta\csc^2\theta`, 'pitagórica'], [tx`= 1`, 'recíproca']]],
    [tx`\sec\theta - ${SEN}\,\theta\tan\theta`, 'sec(theta)-sin(theta)*tan(theta)', 'cos', [[tx`= \dfrac{1}{\cos\theta} - \dfrac{${SEN}^2\theta}{\cos\theta}`, 'recíproca y de cociente'], [tx`= \dfrac{1 - ${SEN}^2\theta}{\cos\theta} = \dfrac{\cos^2\theta}{\cos\theta} = \cos\theta`, 'pitagórica']]],
    [tx`\dfrac{1 - \cos^2\theta}{\cos^2\theta}`, '(1-cos(theta)**2)/cos(theta)**2', 'tan2', [[tx`= \dfrac{${SEN}^2\theta}{\cos^2\theta}`, 'pitagórica'], [tx`= \tan^2\theta`, 'de cociente']]],
    [tx`\dfrac{\cos^4\theta - ${SEN}^4\theta}{\cos^2\theta - ${SEN}^2\theta}`, '(cos(theta)**4-sin(theta)**4)/(cos(theta)**2-sin(theta)**2)', 'uno', [[tx`= \dfrac{(\cos^2\theta - ${SEN}^2\theta)(\cos^2\theta + ${SEN}^2\theta)}{\cos^2\theta - ${SEN}^2\theta}`, 'diferencia de cuadrados'], [tx`= \cos^2\theta + ${SEN}^2\theta = 1`, 'pitagórica']]],
    [tx`\csc\theta\tan\theta`, 'csc(theta)*tan(theta)', 'sec', [[tx`= \dfrac{1}{${SEN}\,\theta}\cdot\dfrac{${SEN}\,\theta}{\cos\theta}`, 'recíproca y de cociente'], [tx`= \dfrac{1}{\cos\theta} = \sec\theta`, 'recíproca']]],
    [tx`1 + \dfrac{${SEN}^2\theta}{\cos^2\theta}`, '1+sin(theta)**2/cos(theta)**2', 'sec2', [[tx`= 1 + \tan^2\theta`, 'de cociente'], [tx`= \sec^2\theta`, 'pitagórica']]]
  ];
  const IDV = [tx`$${SEN}^2\theta + \cos^2\theta = 1$`, tx`$1 + \tan^2\theta = \sec^2\theta$`, tx`$1 + \cot^2\theta = \csc^2\theta$`, tx`$\tan\theta = \dfrac{${SEN}\,\theta}{\cos\theta}$`, tx`$\sec\theta = \dfrac{1}{\cos\theta}$`, tx`$\csc\theta = \dfrac{1}{${SEN}\,\theta}$`, tx`$\cot\theta = \dfrac{\cos\theta}{${SEN}\,\theta}$`];
  const IDF = [tx`$${SEN}\,\theta + \cos\theta = 1$`, tx`$1 + \tan^2\theta = \csc^2\theta$`, tx`$\sec\theta = \dfrac{1}{${SEN}\,\theta}$`, tx`$\tan\theta = \dfrac{\cos\theta}{${SEN}\,\theta}$`, tx`$${SEN}^2\theta - \cos^2\theta = 1$`, tx`$1 + \cot^2\theta = \sec^2\theta$`, tx`$\csc\theta = \dfrac{1}{\cos\theta}$`, tx`$\cot\theta = \dfrac{${SEN}\,\theta}{\cos\theta}$`];
  const PR6 = [[tx`1 - \cos^2\theta`, tx`${SEN}^2\theta`, 'Identidad pitagórica'], [tx`\sec^2\theta - 1`, tx`\tan^2\theta`, 'Identidad pitagórica'], [tx`1 + \cot^2\theta`, tx`\csc^2\theta`, 'Identidad pitagórica'],
    [tx`\dfrac{${SEN}\,\theta}{\cos\theta}`, tx`\tan\theta`, 'Identidad de cociente'], [tx`\dfrac{\cos\theta}{${SEN}\,\theta}`, tx`\cot\theta`, 'Identidad de cociente'], [tx`\dfrac{1}{\cos\theta}`, tx`\sec\theta`, 'Identidad recíproca'], [tx`${SEN}\,\theta\csc\theta`, '1', 'Identidad recíproca'],
    [tx`(${SEN}\,\theta + \cos\theta)^2`, tx`${SEN}^2\theta + 2${SEN}\,\theta\cos\theta + \cos^2\theta`, 'Cuadrado de un binomio'], [tx`\cos^4\theta - ${SEN}^4\theta`, tx`(\cos^2\theta - ${SEN}^2\theta)(\cos^2\theta + ${SEN}^2\theta)`, 'Diferencia de cuadrados'], [tx`\cos\theta\,(\sec\theta - \cos\theta)`, tx`\cos\theta\sec\theta - \cos^2\theta`, 'Propiedad distributiva']];
  const NAMES6 = ['Identidad pitagórica', 'Identidad de cociente', 'Identidad recíproca', 'Cuadrado de un binomio', 'Diferencia de cuadrados', 'Propiedad distributiva'];
  // Suma de radicales {r: c} → TeX con denominador común y expresión para SymPy.
  function radSum(terms) {
    const m = {}; terms.forEach(q => { if (q && q.c.n) m[q.r] = add(m[q.r] || F(0), q.c); });
    const ks = Object.keys(m).map(Number).filter(r => m[r].n).sort((a, b) => b - a); if (!ks.length) return { t: '0', py: '0', key: '0' };
    const D = ks.reduce((l, r) => lcm(l, m[r].d), 1), parts = ks.map(r => [mul(m[r], D).n, r]);
    const py = '(' + parts.map(([n, r]) => `(${n})*sqrt(${r})`).join('+') + `)/${D}`;
    if (parts.length === 1) { const t1 = TX(QV(QZ({ c: m[ks[0]], r: ks[0] }))); return { t: t1, py, key: t1 }; }
    const allNeg = parts.every(([n]) => n < 0), ord = parts.slice().sort((a, b) => (b[0] > 0) - (a[0] > 0));
    let t = ''; ord.forEach(([n, r], i) => { const an = Math.abs(n), body = r === 1 ? String(an) : (an === 1 ? '' : an) + tx`\sqrt{${r}}`; t += (allNeg ? (i ? '+' : '') : n < 0 ? '-' : i ? '+' : '') + body; });
    const t2 = D === 1 ? (allNeg ? tx`-\left(${t}\right)` : t) : (allNeg ? '-' : '') + tx`\dfrac{${t}}{${D}}`;
    return { t: t2, py, key: t2 };
  }
  C.mt63 = {
    objetivo: ['Usar las identidades pitagóricas, recíprocas y de cociente', 'Simplificar expresiones trigonométricas', 'Hallar todas las razones a partir de una, con el signo del cuadrante'].concat(ACT6 ? ['Usar las fórmulas de suma, resta y ángulo doble'] : []),
    teoria: BOARD({
      idea: '<p>Una identidad es una igualdad que se cumple para TODO ángulo donde ambos lados existen. Sirven para cambiar una expresión por otra más simple: casi siempre conviene pasar todo a senos y cosenos.</p>',
      regla: tx`Pitagóricas: $\operatorname{sen}^2\theta + \cos^2\theta = 1$, $\ 1 + \tan^2\theta = \sec^2\theta$, $\ 1 + \cot^2\theta = \csc^2\theta$. De cociente: $\tan\theta = \dfrac{\operatorname{sen}\theta}{\cos\theta}$, $\cot\theta = \dfrac{\cos\theta}{\operatorname{sen}\theta}$. Recíprocas: $\csc\theta = \dfrac{1}{\operatorname{sen}\theta}$, $\sec\theta = \dfrac{1}{\cos\theta}$, $\cot\theta = \dfrac{1}{\tan\theta}$.` + (ACT6 ? tx` Suma y resta: $\operatorname{sen}(\alpha \pm \beta) = \operatorname{sen}\alpha\cos\beta \pm \cos\alpha\operatorname{sen}\beta$, $\ \cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \operatorname{sen}\alpha\operatorname{sen}\beta$. Ángulo doble: $\operatorname{sen}2\theta = 2\operatorname{sen}\theta\cos\theta$, $\ \cos 2\theta = \cos^2\theta - \operatorname{sen}^2\theta$.` : ''),
      si: '<p>Para simplificar, para comprobar que dos expresiones son iguales y para hallar todas las razones cuando se conoce una sola (con el cuadrante para el signo).</p>',
      no: '<p>El seno no se reparte: $\\operatorname{sen}(\\alpha + \\beta) \\ne \\operatorname{sen}\\alpha + \\operatorname{sen}\\beta$. Tampoco $\\operatorname{sen}\\theta + \\cos\\theta = 1$: lo que vale 1 es la suma de los CUADRADOS. Al despejar con una raíz, el signo lo decide el cuadrante.</p>',
      porque: '<p>En el círculo unitario el punto $(\\cos\\theta;\\ \\operatorname{sen}\\theta)$ está a distancia 1 del origen: por Pitágoras, $\\cos^2\\theta + \\operatorname{sen}^2\\theta = 1$. Dividiendo esa igualdad para $\\cos^2\\theta$ sale $1 + \\tan^2\\theta = \\sec^2\\theta$; dividiéndola para $\\operatorname{sen}^2\\theta$ sale la tercera.</p>'
    }),
    ej: [[0, 1], [1, 2], [4, 3]],
    errores: ['Escribir $\\operatorname{sen}\\theta + \\cos\\theta = 1$.', 'Elevar al cuadrado un binomio sin el doble producto.', 'Olvidar el signo del cuadrante al sacar la raíz.', 'Confundir $\\sec\\theta$ con $\\dfrac{1}{\\operatorname{sen}\\theta}$.'],
    preguntas: [
      { d: 2, kind: 'problema', tipo: 'Simplificar con identidades', micro: 'ident', gen: R => {
        const i = R.int(0, SIMP6.length - 1), [e, py, rk, st] = SIMP6[i], k = R.pick([1, 1, 2, 3]), K = s => (k === 1 ? s : s === '1' ? String(k) : k + s);
        const others = Object.keys(RES6).filter(z => z !== rk);
        return X(EX(R, K(RES6[rk][0]), others.map(z => ({ t: K(RES6[z][0]), mis: z === SWF[rk] || (rk === 'sen2' && z === 'cos2') || (rk === 'cos' && z === 'sen') ? 'identidad' : null }))), {
          q: `Simplifica por completo: $$${k === 1 ? e : tx`${k}\left(${e}\right)`}$$`,
          sol: { piden: 'La expresión más simple equivalente.', estrategia: 'Pasar a senos y cosenos y usar $\\operatorname{sen}^2\\theta + \\cos^2\\theta = 1$.', pasos: [[k === 1 ? e : tx`${k}\left(${e}\right)`, '']].concat(st.map(([t, a]) => [k === 1 ? t : t.replace(/^= /, tx`= ${k}\cdot\left(`) + tx`\right)`, a])).concat(k === 1 ? [] : [[tx`= ${K(RES6[rk][0])}`, '']]), res: K(RES6[rk][0]) },
          key: `i1${i},${k}`, sy: { e: `${k}*(${py})`, a: `${k}*(${RES6[rk][1]})` } });
      } },
      { d: 2, kind: 'pasos', tipo: 'Todas las razones a partir de una (con cuadrante)', micro: 'ident', gen: R => {
        const gf = R.pick(['sen', 'cos']), q0 = R.int(2, 9), p0 = R.int(1, q0 - 1); if (gcd(p0, q0) !== 1) return null;
        const qd = R.int(1, 4), sS = [1, 1, -1, -1][qd - 1], cS = [1, -1, -1, 1][qd - 1], m = q0 * q0 - p0 * p0;
        let s = gf === 'sen' ? QZ(F(p0, q0)) : QZ({ c: F(1, q0), r: m }), c = gf === 'cos' ? QZ(F(p0, q0)) : QZ({ c: F(1, q0), r: m });
        if (sS < 0) s = qneg(s); if (cS < 0) c = qneg(c);
        const RT = { sen: s, cos: c, tan: qdiv(s, c), cot: qdiv(c, s), sec: qdiv(QZ(1), c), csc: qdiv(QZ(1), s) };
        const af = R.pick(['sen', 'cos', 'tan', 'sec', 'csc', 'cot'].filter(f => f !== gf)), ans = QV(RT[af]), giv = RT[gf];
        const nosq = gf === 'sen' ? { s, c: QZ({ c: mul(F(1, q0), m * cS), r: 1 }) } : { s: QZ({ c: mul(F(1, q0), m * sS), r: 1 }), c };
        const RN = { sen: nosq.s, cos: nosq.c, tan: qdiv(nosq.s, nosq.c), cot: qdiv(nosq.c, nosq.s), sec: qdiv(QZ(1), nosq.c), csc: qdiv(QZ(1), nosq.s) };
        const thPy = { sen: ['', 'asin(A)', 'pi - asin(A)', 'pi + asin(A)', '2*pi - asin(A)'], cos: ['', 'acos(A)', 'pi - acos(A)', 'pi + acos(A)', '2*pi - acos(A)'] }[gf][qd].replace(/A/g, `Rational(${p0},${q0})`);
        const other = gf === 'sen' ? 'cos' : 'sen', ov = RT[other];
        return X(NX(ans, [{ v: QV(qneg(RT[af])), mis: 'cuadrante-signo' }, { v: QV(RT[SWF[af]]), mis: 'identidad' }, { v: QV(RN[af]), mis: 'pitagoras' }, { v: QV(qdiv(QZ(1), RT[af])), mis: 'identidad' }]), {
          q: `Si $${FNT[gf]}\\,\\theta = ${TX(QV(giv))}$ y $\\theta$ está en el cuadrante ${QR[qd]}, ¿cuánto vale $${FNT[af]}\\,\\theta$?`,
          sol: { piden: `$${FNT[af]}\\,\\theta$ con su signo.`, estrategia: 'Pitagórica para la otra razón (el signo lo da el cuadrante) y luego cociente o recíproca.', pasos: [[tx`${FNT[other]}^2\theta = 1 - \left(${TX(QV(giv))}\right)^2 = ${fr(F(m, q0 * q0))}`, '$\\operatorname{sen}^2\\theta + \\cos^2\\theta = 1$'], [tx`${FNT[other]}\,\theta = ${(other === 'sen' ? sS : cS) < 0 ? '-' : '+'}\sqrt{${fr(F(m, q0 * q0))}} = ${TX(QV(ov))}`, `en el cuadrante ${QR[qd]} ${other === 'sen' ? 'el seno' : 'el coseno'} es ${(other === 'sen' ? sS : cS) < 0 ? 'negativo' : 'positivo'}`], [tx`${FNT[af]}\,\theta = ${TX(ans)}`, af === 'tan' || af === 'cot' ? 'de cociente' : af === 'sen' || af === 'cos' ? '' : 'recíproca']], res: TX(ans) },
          key: `i2${gf}${p0},${q0}${qd}${af}`, sy: { e: `${FPY[af]}(${thPy})` } });
      } },
      { d: 1, kind: 'concepto', tipo: '¿Cuál es una identidad?', gen: CV([
        R => { const ok = R.pick(IDV); return { q: '¿Cuál de estas igualdades es una identidad (se cumple para todo ángulo $\\theta$ donde ambos lados existen)?', ok, wr: pickN(R, IDF, 4).map(t => ({ t, mis: 'identidad' })), s: { piden: 'La igualdad que siempre se cumple.', txt: `${ok} es una de las identidades fundamentales. Las otras fallan: por ejemplo, con $\\theta = 45^\\circ$, $\\operatorname{sen}\\theta + \\cos\\theta = \\sqrt{2} \\ne 1$; y la secante es $\\dfrac{1}{\\cos\\theta}$, no $\\dfrac{1}{\\operatorname{sen}\\theta}$.`, res: ok.replace(/\$/g, '') }, k: `i3a${IDV.indexOf(ok)}` }; },
        R => { const ok = R.pick(IDF); return { q: '¿Cuál de estas igualdades NO es una identidad?', ok, wr: pickN(R, IDV, 4).map(t => ({ t, mis: 'identidad' })), s: { piden: 'La igualdad que falla para algún ángulo.', txt: `${ok} es falsa: basta probar un ángulo concreto, por ejemplo $\\theta = 30^\\circ$ o $\\theta = 45^\\circ$, y los dos lados no coinciden. Las demás son identidades fundamentales.`, res: ok.replace(/\$/g, '') }, k: `i3b${IDF.indexOf(ok)}` }; }
      ]) },
      { d: 1, kind: 'concepto', tipo: '¿Qué identidad se usó?', gen: R => {
        const [f, t, ok] = R.pick(PR6);
        return PROP(R, { from: f, to: t, ok, wr: NAMES6.filter(n => n !== ok).map(n => ({ t: n, mis: /Identidad/.test(n) ? 'identidad' : null })), why: `Se usó la ${ok.toLowerCase()}: ${{ 'Identidad pitagórica': '$\\operatorname{sen}^2\\theta + \\cos^2\\theta = 1$ o una de sus formas ($1 + \\tan^2\\theta = \\sec^2\\theta$, $1 + \\cot^2\\theta = \\csc^2\\theta$).', 'Identidad de cociente': '$\\tan\\theta = \\dfrac{\\operatorname{sen}\\theta}{\\cos\\theta}$ y $\\cot\\theta = \\dfrac{\\cos\\theta}{\\operatorname{sen}\\theta}$.', 'Identidad recíproca': '$\\sec\\theta = \\dfrac{1}{\\cos\\theta}$, $\\csc\\theta = \\dfrac{1}{\\operatorname{sen}\\theta}$.', 'Cuadrado de un binomio': '$(a + b)^2 = a^2 + 2ab + b^2$.', 'Diferencia de cuadrados': '$a^2 - b^2 = (a - b)(a + b)$ con $a = \\cos^2\\theta$ y $b = \\operatorname{sen}^2\\theta$.', 'Propiedad distributiva': '$a(b - c) = ab - ac$.' }[ok]}` });
      } },
      { d: 3, kind: 'pasos', tipo: 'Si sen θ + cos θ = k, hallar sen θ · cos θ', micro: 'ident', gen: R => {
        const w = R.int(0, 3);
        if (w <= 1) {
          const q = R.int(2, 7), p = R.int(1, Math.floor(q * 1.41)); if (p === q || gcd(p, q) !== 1) return null;
          const k = F(p, q), k2 = mul(k, k), ans = w === 0 ? div(sub(k2, 1), 2) : div(sub(F(1), k2), 2), op = w === 0 ? '+' : '-';
          return X(NX(ans, [{ v: w === 0 ? sub(k2, 1) : sub(F(1), k2), mis: 'calculo' }, { v: div(k2, 2), mis: 'binom2' }, { v: neg(ans), mis: 'menos-parentesis' }, { v: div(k, 2), mis: 'binom2' }]), {
            q: `Si $${SEN}\\,\\theta ${op} \\cos\\theta = ${fr(k)}$, ¿cuánto vale $${SEN}\\,\\theta\\cos\\theta$?`,
            sol: { piden: 'El producto $\\operatorname{sen}\\theta\\cos\\theta$.', estrategia: 'Elevar al cuadrado: aparece $\\operatorname{sen}^2\\theta + \\cos^2\\theta = 1$ y el doble producto.', pasos: [[tx`(${SEN}\,\theta ${op} \cos\theta)^2 = \left(${fr(k)}\right)^2`, 'se eleva al cuadrado'], [tx`${SEN}^2\theta ${op} 2${SEN}\,\theta\cos\theta + \cos^2\theta = ${fr(k2)}`, 'cuadrado de un binomio'], [tx`1 ${op} 2${SEN}\,\theta\cos\theta = ${fr(k2)}`, 'pitagórica'], [tx`${SEN}\,\theta\cos\theta = ${w === 0 ? tx`\dfrac{${fr(k2)} - 1}{2}` : tx`\dfrac{1 - ${fr(k2)}}{2}`} = ${fr(ans)}`, 'se despeja']], res: fr(ans) },
            key: `i5${w}${p},${q}`, sy: { e: `(lambda S: simplify(S[0][0]*S[0][1]))(solve([Eq(x${op}y,Rational(${p},${q})),Eq(x**2+y**2,1)],[x,y]))` } });
        }
        if (w === 2) {
          const q = R.int(1, 5), p = R.int(2 * q, 9 * q); if (gcd(p, q) !== 1) return null;
          const k = F(p, q), ans = div(F(1), k);
          return X(NX(ans, [{ v: k, mis: 'identidad' }, { v: div(F(1), mul(k, 2)), mis: 'calculo' }, { v: sub(k, 1), mis: 'identidad' }]), {
            q: `Si $\\tan\\theta + \\cot\\theta = ${fr(k)}$, ¿cuánto vale $${SEN}\\,\\theta\\cos\\theta$?`,
            sol: { piden: 'El producto $\\operatorname{sen}\\theta\\cos\\theta$.', estrategia: 'Pasar a senos y cosenos y sumar las fracciones.', pasos: [[tx`\dfrac{${SEN}\,\theta}{\cos\theta} + \dfrac{\cos\theta}{${SEN}\,\theta} = ${fr(k)}`, 'de cociente'], [tx`\dfrac{${SEN}^2\theta + \cos^2\theta}{${SEN}\,\theta\cos\theta} = ${fr(k)}`, 'denominador común'], [tx`\dfrac{1}{${SEN}\,\theta\cos\theta} = ${fr(k)} \;\Rightarrow\; ${SEN}\,\theta\cos\theta = ${fr(ans)}`, 'pitagórica']], res: fr(ans) },
            key: `i5c${p},${q}`, sy: { e: `(lambda S: simplify(S[0][0]*S[0][1]))(solve([Eq(x/y+y/x,Rational(${p},${q})),Eq(x**2+y**2,1)],[x,y]))` } });
        }
        const q = R.int(2, 9), p = nz(R, -Math.floor(q / 2), Math.floor(q / 2)); if (gcd(Math.abs(p), q) !== 1) return null;
        const m = F(p, q), ans = add(F(1), mul(m, 2));
        return X(NX(ans, [{ v: F(1), mis: 'binom2' }, { v: add(F(1), m), mis: 'calculo' }, { v: sub(F(1), mul(m, 2)), mis: 'menos-parentesis' }, { v: mul(m, 2), mis: 'identidad' }]), {
          q: `Si $${SEN}\\,\\theta\\cos\\theta = ${fr(m)}$, ¿cuánto vale $(${SEN}\\,\\theta + \\cos\\theta)^2$?`,
          sol: { piden: 'El cuadrado de la suma.', estrategia: 'Desarrollar el cuadrado y usar la pitagórica.', pasos: [[tx`(${SEN}\,\theta + \cos\theta)^2 = ${SEN}^2\theta + 2${SEN}\,\theta\cos\theta + \cos^2\theta`, 'cuadrado de un binomio'], [tx`= 1 + 2\left(${fr(m)}\right) = ${fr(ans)}`, 'pitagórica']], res: fr(ans) },
          key: `i5d${p},${q}`, sy: { e: `(lambda S: simplify((S[0][0]+S[0][1])**2))(solve([Eq(x*y,Rational(${p},${q})),Eq(x**2+y**2,1)],[x,y]))` } });
      } },
      { d: 2, kind: 'problema', tipo: 'Dada la tangente, evaluar un cociente', micro: 'ident', gen: R => {
        const q = R.int(1, 4), p = nz(R, -6, 6); if (gcd(Math.abs(p), q) !== 1) return null;
        const k = F(p, q), a = nz(R, -5, 5), b = nz(R, -5, 5), c = nz(R, -5, 5), d = nz(R, -5, 5);
        const den = add(mul(k, c), d); if (!den.n || (a === c && b === d)) return null;
        const ans = div(add(mul(k, a), b), den), cd = add(F(c), mul(k, d));
        const L_ = (u, v) => M.lin([[u, tx`${SEN}\,\theta`], [v, tx`\cos\theta`]]), Lt = (u, v) => M.lin([[u, tx`\tan\theta`], [v, '']]);
        return X(NX(ans, [{ v: cd.n ? div(add(F(a), mul(k, b)), cd) : null, mis: 'identidad' }, { v: F(a + b, c + d || 1), mis: 'cancela-terminos' }, { v: F(a, c), mis: 'cancela-terminos' }]), {
          q: `Si $\\tan\\theta = ${fr(k)}$, calcula $$\\dfrac{${L_(a, b)}}{${L_(c, d)}}$$`,
          sol: { piden: 'El valor del cociente.', estrategia: 'Dividir numerador y denominador para $\\cos\\theta$: aparece $\\tan\\theta$.', pasos: [[tx`\dfrac{${L_(a, b)}}{${L_(c, d)}} = \dfrac{${Lt(a, b)}}{${Lt(c, d)}}`, 'se divide todo para $\\cos\\theta$'], [tx`= \dfrac{${a}\cdot ${P_(fr(k))} ${pm(b)}}{${c}\cdot ${P_(fr(k))} ${pm(d)}} = \dfrac{${fr(add(mul(k, a), b))}}{${fr(den)}}`, 'se reemplaza'], [tx`= ${fr(ans)}`, '']], res: fr(ans) },
          key: `i6${p},${q},${a},${b},${c},${d}`, sy: { e: `(lambda t: (${a}*sin(t)+(${b})*cos(t))/(${c}*sin(t)+(${d})*cos(t)))(atan(Rational(${p},${q})))` } });
      } },
      { d: 2, kind: 'concepto', tipo: '¿Cuál paso es incorrecto? (identidades)', gen: R => {
        const SC = [
          { e: tx`(${SEN}\,\theta + \cos\theta)^2`, ok: [tx`= ${SEN}^2\theta + 2${SEN}\,\theta\cos\theta + \cos^2\theta`, tx`= 1 + 2${SEN}\,\theta\cos\theta`], bad: [[0, tx`= ${SEN}^2\theta + \cos^2\theta`, tx`= 1`, 'binom2', 'El paso 1 olvida el doble producto: $(a + b)^2 = a^2 + 2ab + b^2$.']] },
          { e: tx`\tan\theta\cos\theta`, ok: [tx`= \dfrac{${SEN}\,\theta}{\cos\theta}\cdot\cos\theta`, tx`= ${SEN}\,\theta`], bad: [[0, tx`= \dfrac{\cos\theta}{${SEN}\,\theta}\cdot\cos\theta`, tx`= \dfrac{\cos^2\theta}{${SEN}\,\theta}`, 'identidad', 'El paso 1 invierte la tangente: $\\tan\\theta = \\dfrac{\\operatorname{sen}\\theta}{\\cos\\theta}$.']] },
          { e: tx`(1 - ${SEN}^2\theta)\sec\theta`, ok: [tx`= \cos^2\theta\sec\theta`, tx`= \cos^2\theta\cdot\dfrac{1}{\cos\theta}`, tx`= \cos\theta`], bad: [[1, tx`= \cos^2\theta\cdot\dfrac{1}{${SEN}\,\theta}`, tx`= \dfrac{\cos^2\theta}{${SEN}\,\theta}`, 'identidad', 'El paso 2 confunde la secante con la cosecante: $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$.'], [0, tx`= \cos\theta\sec\theta`, tx`= 1`, 'identidad', 'El paso 1 olvida el cuadrado: $1 - \\operatorname{sen}^2\\theta = \\cos^2\\theta$, no $\\cos\\theta$.']] },
          { e: tx`\dfrac{\sec^2\theta - 1}{\tan\theta}`, ok: [tx`= \dfrac{\tan^2\theta}{\tan\theta}`, tx`= \tan\theta`], bad: [[0, tx`= \dfrac{\sec^2\theta}{\tan\theta} - 1`, tx`= \dfrac{\sec^2\theta - \tan\theta}{\tan\theta}`, 'frac-suma', 'El paso 1 reparte mal la fracción: $\\dfrac{a - 1}{b} = \\dfrac{a}{b} - \\dfrac{1}{b}$, no $\\dfrac{a}{b} - 1$.'], [0, tx`= \dfrac{\cot^2\theta}{\tan\theta}`, tx`= \cot^3\theta`, 'identidad', 'El paso 1 usa una pitagórica falsa: $\\sec^2\\theta - 1 = \\tan^2\\theta$.']] }
        ];
        const sc = R.pick(SC), useBad = R.int(0, 3) > 0 ? R.pick(sc.bad) : null;
        let steps = sc.ok.slice(), bad = null, mis = null, why = 'Todos los pasos son válidos: cada uno usa una identidad fundamental o una regla del álgebra.';
        if (useBad) { const [at, s1, s2, m_, w_] = useBad; steps = sc.ok.slice(0, at).concat([s1, s2]); bad = at; mis = m_; why = w_; }
        return STEPERR(R, { intro: `Un estudiante simplificó $${sc.e}$ así.`, steps, bad, mis, why });
      } },
      { d: 3, kind: 'problema', act: 'identidadesSumaYAnguloDoble', tipo: 'Fórmulas de suma y resta', micro: 'ident', gen: R => {
        for (let t = 0; t < 50; t++) {
          const al = R.pick([30, 60, 90, 120, 150, 180]), be = R.pick([45, 135]), sw = R.int(0, 1), A = sw ? be : al, B = sw ? al : be, op = R.pick(['+', '-']), tg = op === '+' ? A + B : A - B;
          if (tg <= 0 || tg >= 360 || tg % 30 === 0 || tg % 45 === 0) continue;
          const fn = R.pick(['sen', 'cos']), sA = TRIG('sen', A), cA = TRIG('cos', A), sB = TRIG('sen', B), cB = TRIG('cos', B), sg = op === '+' ? 1 : -1;
          const form = (f, s) => (f === 'sen' ? [qmul(sA, cB), qk(s, qmul(cA, sB))] : [qmul(cA, cB), qk(-s, qmul(sA, sB))]);
          const ans = radSum(form(fn, sg));
          const W = [{ t: radSum([TRIG(fn, A), qk(sg, TRIG(fn, B))]).t, mis: 'sen-suma' }, { t: radSum(form(fn, -sg)).t, mis: 'identidad' }, { t: radSum(form(SWF[fn], sg)).t, mis: 'identidad' }, { t: radSum(form(fn, sg).map(qneg)).t, mis: 'cuadrante-signo' }, { t: radSum([qmul(sA, sB), qmul(cA, cB)]).t, mis: 'identidad' }];
          const r = X(EX(R, ans.t, W), {
            q: `Usa $${DG(tg)} = ${DG(A)} ${op} ${DG(B)}$ para calcular el valor exacto de $${FNT[fn]}\\,${DG(tg)}$.`,
            sol: { piden: `$${FNT[fn]}\\,${DG(tg)}$ exacto.`, estrategia: fn === 'sen' ? 'Seno de una suma o resta: el signo del medio es el mismo de la operación.' : 'Coseno de una suma o resta: el signo del medio es el CONTRARIO.', pasos: [[fn === 'sen' ? tx`${SEN}(${DG(A)} ${op} ${DG(B)}) = ${SEN}\,${DG(A)}\cos ${DG(B)} ${op} \cos ${DG(A)}\,${SEN}\,${DG(B)}` : tx`\cos(${DG(A)} ${op} ${DG(B)}) = \cos ${DG(A)}\cos ${DG(B)} ${op === '+' ? '-' : '+'} ${SEN}\,${DG(A)}\,${SEN}\,${DG(B)}`, 'fórmula'], [tx`= ${radSum(form(fn, sg).slice(0, 1)).t} ${op === (fn === 'sen' ? '+' : '-') ? '+' : '-'} \left(${radSum([qk(fn === 'sen' ? 1 : 1, fn === 'sen' ? qmul(cA, sB) : qmul(sA, sB))]).t}\right)`, 'valores notables'], [tx`= ${ans.t}`, '']], res: ans.t },
            key: `i8${A}${op}${B}${fn}`, sy: { e: TPY(fn, tg), a: ans.py } });
          if (r) return r;
        }
        return null;
      } },
      { d: 3, kind: 'pasos', act: 'identidadesSumaYAnguloDoble', tipo: 'Ángulo doble', micro: 'ident', gen: R => {
        const [a, b, c] = R.pick(TRIPLES), sw = R.int(0, 1), op = sw ? b : a, ad = sw ? a : b, qd = R.pick([1, 2]), gf = R.pick(['sen', 'cos']), af = R.pick(['sen', 'cos', 'tan']);
        const s = F(op, c), co = F(qd === 2 ? -ad : ad, c), s2 = mul(F(2), mul(s, co)), c2 = sub(mul(co, co), mul(s, s)), ans = af === 'sen' ? s2 : af === 'cos' ? c2 : (c2.n ? div(s2, c2) : null);
        if (!ans) return null;
        const giv = gf === 'sen' ? s : co, thPy = gf === 'sen' ? (qd === 1 ? `asin(Rational(${op},${c}))` : `pi - asin(Rational(${op},${c}))`) : `acos(Rational(${co.n},${co.d}))`;
        return X(NX(ans, [{ v: af === 'sen' ? mul(F(2), s) : af === 'cos' ? mul(F(2), co) : div(mul(F(2), s), co), mis: 'angulo-doble' }, { v: neg(ans), mis: 'cuadrante-signo' }, { v: af === 'cos' ? sub(mul(s, s), mul(co, co)) : mul(s, co), mis: 'identidad' }]), {
          q: `Si $${FNT[gf]}\\,\\theta = ${fr(giv)}$ y $\\theta$ está en el cuadrante ${QR[qd]}, ¿cuánto vale $${FNT[af]}\\,2\\theta$?`,
          sol: { piden: `$${FNT[af]}\\,2\\theta$.`, estrategia: 'Hallar seno y coseno de $\\theta$ (con el signo del cuadrante) y usar la fórmula del ángulo doble.', pasos: [[tx`${SEN}\,\theta = ${fr(s)},\quad \cos\theta = ${fr(co)}`, `pitagórica; cuadrante ${QR[qd]}`], [af === 'sen' ? tx`${SEN}\,2\theta = 2${SEN}\,\theta\cos\theta = 2\cdot ${P_(fr(s))}\cdot ${P_(fr(co))}` : af === 'cos' ? tx`\cos 2\theta = \cos^2\theta - ${SEN}^2\theta = ${fr(mul(co, co))} - ${fr(mul(s, s))}` : tx`\tan 2\theta = \dfrac{${SEN}\,2\theta}{\cos 2\theta} = \dfrac{${fr(s2)}}{${fr(c2)}}`, 'ángulo doble'], [tx`= ${fr(ans)}`, '']], res: fr(ans) },
          key: `i9${op},${ad},${qd},${gf},${af}`, sy: { e: `${FPY[af]}(2*(${thPy}))` } });
      } }
    ]
  };
  // ---------- 6.4 Ley de senos (caso ambiguo) y ley de cosenos ----------
  Object.assign(MIS, {
    'ley-senos-inv': { tipo: 'procedimiento', t: 'Invertir la proporción de la ley de senos', exp: 'Cada lado va con el seno de SU ángulo opuesto: $\\dfrac{a}{\\operatorname{sen}A} = \\dfrac{b}{\\operatorname{sen}B}$, así que $a = \\dfrac{b\\,\\operatorname{sen}A}{\\operatorname{sen}B}$.' },
    'angulos-lados': { tipo: 'conceptual', t: 'Creer que los lados son proporcionales a los ángulos', exp: 'Los lados son proporcionales a los SENOS de los ángulos opuestos, no a los ángulos: un ángulo el doble de grande no tiene enfrente un lado el doble de largo.' },
    'coseno-signo': { tipo: 'signo', t: 'Error de signo en la ley de cosenos', exp: '$c^2 = a^2 + b^2 - 2ab\\cos C$. Si $C$ es obtuso, $\\cos C < 0$ y el término queda SUMANDO: con $C = 120^\\circ$, $-2ab\\left(-\\tfrac{1}{2}\\right) = +ab$.' },
    'perp-paral': { tipo: 'conceptual', t: 'Confundir paralelas con perpendiculares', exp: 'Paralelas: MISMA pendiente ($m_1 = m_2$). Perpendiculares: pendientes inversas y de signo contrario ($m_1 m_2 = -1$, o sea $m_2 = -\\dfrac{1}{m_1}$).' },
    'radio-cuadrado': { tipo: 'procedimiento', t: 'Tomar r² como si fuera el radio', exp: 'En $(x - h)^2 + (y - k)^2 = r^2$ el número de la derecha es el radio AL CUADRADO: si dice 49, el radio es 7; si dice 20, el radio es $\\sqrt{20} = 2\\sqrt{5}$.' },
    'tangente-radio': { tipo: 'conceptual', t: 'Usar la pendiente del radio para la tangente', exp: 'La recta tangente es PERPENDICULAR al radio en el punto de tangencia: su pendiente es $-\\dfrac{1}{m_{\\text{radio}}}$.' }
  });
  Object.assign(MICRO, {
    leyes: { t: 'Leyes de senos y de cosenos', tema: 'mt64', html: 'Senos: $\\dfrac{a}{\\operatorname{sen}A} = \\dfrac{b}{\\operatorname{sen}B} = \\dfrac{c}{\\operatorname{sen}C}$ (cuando conoces un lado y su ángulo opuesto). Cosenos: $c^2 = a^2 + b^2 - 2ab\\cos C$ (dos lados y el ángulo entre ellos, o los tres lados). Con dos lados y un ángulo NO comprendido puede haber 0, 1 o 2 triángulos.' },
    circ: { t: 'Ecuación de la circunferencia', tema: 'mt66', html: '$(x - h)^2 + (y - k)^2 = r^2$: centro $(h;\\ k)$ (signos cambiados respecto a la ecuación) y radio $r$ (raíz del número de la derecha). Desde $x^2 + y^2 + Dx + Ey + F = 0$ se completan cuadrados: $h = -\\dfrac{D}{2}$, $k = -\\dfrac{E}{2}$, $r^2 = h^2 + k^2 - F$.' }
  });
  // Triángulo ABC con base AB y ángulos A y B (en grados, para dibujar); lab: rótulos de los lados a = BC, b = CA, c = AB.
  function lawFig(Aa, Bb, lab, alt, angLab) {
    const Cp = apex(Aa, Bb, 5);
    return { kind: 'geo', pts: { A: [0, 0], B: [5, 0], C: Cp }, seg: [['A', 'B', { l: lab.c }], ['B', 'C', { l: lab.a }], ['C', 'A', { l: lab.b }]], ang: Object.keys(angLab || {}).filter(k => angLab[k]).map(k => { const o = ['A', 'B', 'C'].filter(n => n !== k); return { v: k, a: o[0], b: o[1], l: angLab[k] }; }), alt };
  }
  const angFromSides = (a, b, c) => Math.acos((b * b + c * c - a * a) / (2 * b * c)) / RAD;   // ángulo opuesto a "a"
  const NOT6 = [30, 45, 60, 90, 120, 135, 150];
  // Ternas con un ángulo de 60°, 90° o 120° y lados enteros.
  const TRI3 = []; for (let a = 2; a <= 15; a++) for (let b = a + 1; b <= 16; b++) [[60, -1], [120, 1], [90, 0]].forEach(([C, s]) => { const c2 = a * a + b * b + s * a * b, c = Math.round(Math.sqrt(c2)); if (c * c === c2 && (C !== 90 || b <= 12)) TRI3.push([a, b, c, C]); });
  const CASOS = ['No existe ningún triángulo', 'Exactamente uno', 'Exactamente dos', 'Infinitos', 'No se puede saber con esos datos'];
  C.mt64 = {
    objetivo: ['Usar la ley de senos para hallar lados y ángulos', 'Reconocer el caso ambiguo (0, 1 o 2 triángulos)', 'Usar la ley de cosenos y la fórmula del área con dos lados y el ángulo comprendido'],
    teoria: BOARD({
      idea: '<p>En un triángulo cualquiera (no necesariamente rectángulo) los lados y los ángulos siguen relacionados: a mayor ángulo, mayor lado opuesto. Dos leyes convierten esa idea en igualdades exactas.</p>',
      regla: tx`Ley de senos: $\dfrac{a}{\operatorname{sen}A} = \dfrac{b}{\operatorname{sen}B} = \dfrac{c}{\operatorname{sen}C}$. Ley de cosenos: $c^2 = a^2 + b^2 - 2ab\cos C$ (y sus versiones para $a$ y $b$). Área: $\dfrac{1}{2}ab\operatorname{sen}C$. <b>Caso ambiguo</b> (dos lados y un ángulo NO comprendido, LLA): con $A$ agudo y $h = b\operatorname{sen}A$: si $a < h$, ningún triángulo; si $a = h$, uno (rectángulo); si $h < a < b$, DOS; si $a \ge b$, uno.`,
      si: '<p>Senos: conoces un lado y su ángulo opuesto (ALA, LAA, LLA). Cosenos: conoces dos lados y el ángulo entre ellos (LAL) o los tres lados (LLL).</p>',
      no: '<p>Los lados NO son proporcionales a los ángulos, sino a sus senos. En la ley de cosenos, si el ángulo es obtuso el coseno es negativo y el último término termina sumando. Si $\\operatorname{sen}B = 0{,}5$, $B$ puede ser $30^\\circ$ o $150^\\circ$: revisa ambos.</p>',
      porque: '<p>La altura desde $C$ se puede escribir de dos formas: $b\\operatorname{sen}A = a\\operatorname{sen}B$, y de ahí sale la ley de senos. La ley de cosenos es Pitágoras corregido: si $C = 90^\\circ$, $\\cos C = 0$ y queda $c^2 = a^2 + b^2$.</p>'
    }),
    ej: [[0, 1], [1, 2], [7, 3]],
    errores: ['Poner cada lado con el seno de un ángulo que no es el opuesto.', 'Olvidar que $\\cos 120^\\circ = -\\tfrac{1}{2}$ y restar en lugar de sumar.', 'Dar un solo triángulo en el caso ambiguo cuando hay dos.', 'Usar la ley de senos sin conocer ningún par lado-ángulo opuesto.'],
    preguntas: [
      { d: 2, kind: 'problema', tipo: 'Ley de senos: hallar un lado', micro: 'leyes', gen: R => {
        const w = R.int(0, 1);
        if (w === 0) {
          const A = R.pick(NOT6), B = R.pick(NOT6.filter(v => v !== A && A + v <= 165)); if (!B) return null;
          const b = R.int(2, 12), sA = TRIG('sen', A), sB = TRIG('sen', B), ans = qk(b, qdiv(sA, sB)), cB = TRIG('cos', B);
          return X(NX(QV(ans), [{ v: QV(qk(b, qdiv(sB, sA))), mis: 'ley-senos-inv' }, { v: QV(qk(b, sA)), mis: 'calculo' }, { v: F(b * A, B), mis: 'angulos-lados' }, { v: cB && cB.c.n ? QV(qk(b, qdiv(TRIG('cos', A), cB))) : null, mis: 'sohcahtoa' }]), {
            q: `En el triángulo $ABC$, $A = ${DG(A)}$, $B = ${DG(B)}$ y $b = ${b}$. ¿Cuánto mide el lado $a$?`,
            fig: lawFig(A, B, { a: 'a', b: String(b), c: '' }, `Triángulo ABC con ángulos de ${A} grados en A y ${B} grados en B; el lado b mide ${b}`, { A: A + '°', B: B + '°' }),
            sol: { piden: 'El lado $a$ (opuesto a $A$).', estrategia: 'Se conoce el par $b$, $B$: ley de senos.', pasos: [[tx`\dfrac{a}{${SEN}\,A} = \dfrac{b}{${SEN}\,B}`, 'ley de senos'], [tx`a = \dfrac{${b}\cdot ${SEN}\,${DG(A)}}{${SEN}\,${DG(B)}} = \dfrac{${b}\cdot ${TX(QV(sA))}}{${TX(QV(sB))}}`, 'se despeja $a$'], [tx`a = ${TX(QV(ans))}`, 'se simplifica']], res: TX(QV(ans)) },
            key: `l1a${A},${B},${b}`, sy: { e: `${b}*sin(pi*${A}/180)/sin(pi*${B}/180)` } });
        }
        const A = R.pick([30, 45, 60, 120, 135]), Cc = R.pick(NOT6.filter(v => v !== A && A + v <= 165 && v !== 90)), B = 180 - A - Cc, c = R.int(2, 12);
        const sA = TRIG('sen', A), sC = TRIG('sen', Cc), ans = qk(c, qdiv(sA, sC));
        return X(NX(QV(ans), [{ v: QV(qk(c, qdiv(sC, sA))), mis: 'ley-senos-inv' }, { v: QV(qk(c, sA)), mis: 'calculo' }, { v: F(c * A, Cc), mis: 'angulos-lados' }, { v: c, mis: 'lectura' }]), {
          q: `En el triángulo $ABC$, $A = ${DG(A)}$, $B = ${DG(B)}$ y el lado $c = ${c}$. ¿Cuánto mide el lado $a$?`,
          fig: lawFig(A, B, { a: 'a', b: '', c: String(c) }, `Triángulo ABC con ángulos de ${A} grados en A y ${B} grados en B; el lado c mide ${c}`, { A: A + '°', B: B + '°' }),
          sol: { piden: 'El lado $a$.', estrategia: 'Primero el ángulo $C$ (suma $180^\\circ$); luego ley de senos con el par $c$, $C$.', pasos: [[tx`C = 180^{\circ} - ${DG(A)} - ${DG(B)} = ${DG(Cc)}`, 'suma de ángulos'], [tx`a = \dfrac{c\,${SEN}\,A}{${SEN}\,C} = \dfrac{${c}\cdot ${TX(QV(sA))}}{${TX(QV(sC))}}`, 'ley de senos'], [tx`a = ${TX(QV(ans))}`, 'se simplifica']], res: TX(QV(ans)) },
          key: `l1b${A},${B},${c}`, sy: { e: `${c}*sin(pi*${A}/180)/sin(pi*(180-${A}-${B})/180)` } });
      } },
      { d: 2, kind: 'pasos', tipo: 'Ley de cosenos: hallar un lado', micro: 'leyes', gen: R => {
        const Cc = R.pick([60, 120]), a = R.int(2, 12), b = R.int(2, 12); if (a === b && Cc === 60) return null;
        const s = Cc === 60 ? -1 : 1, c2 = a * a + b * b + s * a * b, ans = { c: 1, r: c2 }, w = R.int(0, 2), cosC = F(-s, 2);
        const cN = Math.sqrt(c2), An = angFromSides(a, b, cN), Bn = angFromSides(b, a, cN);
        const ctx = [`En el triángulo $ABC$, $a = ${a}$, $b = ${b}$ y el ángulo comprendido $C = ${DG(Cc)}$. ¿Cuánto mide el lado $c$?`,
          `Dos caminos rectos salen del mismo punto y forman un ángulo de $${DG(Cc)}$. Ana camina ${a} km por uno y Beto ${b} km por el otro. ¿A qué distancia en línea recta quedan, en km?`,
          `Dos barcos salen del mismo puerto en rumbos que forman un ángulo de $${DG(Cc)}$. Uno recorre ${a} km y el otro ${b} km. ¿Qué distancia los separa, en km?`][w];
        return X(NX(ans, [{ v: { c: 1, r: a * a + b * b - s * a * b }, mis: 'coseno-signo' }, { v: { c: 1, r: a * a + b * b }, mis: 'pitagoras' }, { v: c2, mis: 'calculo' }, { v: Math.abs(a - b) || a + b, mis: 'calculo' }], w ? { u: 'km' } : {}), {
          q: ctx, fig: lawFig(An, Bn, { a: String(a) + (w ? ' km' : ''), b: String(b) + (w ? ' km' : ''), c: w ? 'd' : 'c' }, `Triángulo con lados de ${a} y ${b} que forman un ángulo de ${Cc} grados; se busca el tercer lado`, { C: Cc + '°' }),
          sol: { piden: w ? 'La distancia $d$ (el tercer lado).' : 'El lado $c$.', estrategia: 'Dos lados y el ángulo entre ellos (LAL): ley de cosenos.', pasos: [[tx`c^2 = a^2 + b^2 - 2ab\cos C`, 'ley de cosenos'], [tx`c^2 = ${a}^2 + ${b}^2 - 2\cdot ${a}\cdot ${b}\cdot ${P_(fr(cosC))}`, `$\\cos ${DG(Cc)} = ${fr(cosC)}$`], [tx`c^2 = ${a * a} + ${b * b} ${s > 0 ? '+' : '-'} ${a * b} = ${c2}`, s > 0 ? 'menos por menos: suma' : ''], [tx`c = \sqrt{${c2}} = ${TX(ans)}`, '']], res: TX(ans) + (w ? tx`\ \mathrm{km}` : '') },
          key: `l2${a},${b},${Cc},${w}`, sy: { e: `sqrt(${a}**2+${b}**2-2*${a}*${b}*cos(pi*${Cc}/180))` } });
      } },
      { d: 2, kind: 'problema', tipo: 'Ley de cosenos: hallar un ángulo', micro: 'leyes', gen: R => {
        const [a0, b0, c, Cc] = R.pick(TRI3), sw = R.int(0, 1), a = sw ? b0 : a0, b = sw ? a0 : b0, num = a * a + b * b - c * c, cosC = F(num, 2 * a * b);
        const dis = [{ v: 180 - Cc, mis: 'coseno-signo' }, { v: 30, mis: 'notables' }, { v: 45, mis: 'calculo' }, { v: 150, mis: 'notables' }];
        return X(NX(Cc, dis, { deg: true }), {
          q: `Los lados de un triángulo miden ${a}, ${b} y ${c}. ¿Cuánto mide el ángulo opuesto al lado de ${c}?`,
          fig: lawFig(angFromSides(a, b, c), angFromSides(b, a, c), { a: String(a), b: String(b), c: String(c) }, `Triángulo de lados ${a}, ${b} y ${c}; se busca el ángulo C, opuesto al lado de ${c}`, { C: '?' }),
          sol: { piden: 'El ángulo $C$, opuesto al lado de ' + c + '.', estrategia: 'Tres lados (LLL): ley de cosenos despejando $\\cos C$.', pasos: [[tx`\cos C = \dfrac{a^2 + b^2 - c^2}{2ab}`, 'ley de cosenos despejada'], [tx`\cos C = \dfrac{${a * a} + ${b * b} - ${c * c}}{2\cdot ${a}\cdot ${b}} = \dfrac{${num}}{${2 * a * b}} = ${fr(cosC)}`, ''], [tx`C = ${DG(Cc)}`, `ángulo entre $0^\\circ$ y $180^\\circ$ con coseno $${fr(cosC)}$`]], res: DG(Cc), comp: Cc === 120 ? 'Es el ángulo mayor, frente al lado mayor, y es obtuso porque el coseno salió negativo.' : 'Coseno positivo: ángulo agudo; coseno cero: recto.' },
          key: `l3${a},${b},${c}`, sy: { e: `acos(Rational(${num},${2 * a * b}))*180/pi` } });
      } },
      { d: 3, kind: 'problema', tipo: 'Caso ambiguo: ¿cuántos triángulos?', micro: 'leyes', gen: R => {
        const A = R.pick([30, 30, 45, 60, 120, 150]), b = 2 * R.int(2, 7), cs = R.int(0, 3);
        let a, n;
        if (A > 90) { a = cs < 2 ? R.int(1, b) : R.int(b + 1, b + 6); n = a > b ? 1 : 0; }
        else {
          const h2 = A === 30 ? F(b * b, 4) : A === 45 ? F(b * b, 2) : F(3 * b * b, 4), cmp = v => M.cmp(F(v * v), h2);
          if (cs === 0) { a = R.int(1, b - 1); while (a > 1 && cmp(a) >= 0) a--; }
          else if (cs === 1 && A === 30) a = b / 2;
          else if (cs === 2) { a = R.int(1, b - 1); let t = 0; while (cmp(a) <= 0 && t++ < 20) a++; if (a >= b) return null; }
          else a = R.int(b, b + 5);
          if (A !== 30 && cmp(a) === 0) return null;
          n = cmp(a) < 0 ? 0 : cmp(a) === 0 ? 1 : a < b ? 2 : 1;
        }
        if (a < 1) return null;
        const sA = TRIG('sen', A), h = qk(b, sA), ok = CASOS[n];
        const wr = CASOS.filter(x => x !== ok).map(x => ({ t: x, mis: (n === 2 && x === CASOS[1]) || (n === 1 && x === CASOS[2]) || (n === 0 && x !== CASOS[4]) ? 'caso-ambiguo' : x === CASOS[4] ? 'criterio' : null }));
        const cmpT = A > 90 ? (a > b ? tx`a = ${a} > b = ${b}` : tx`a = ${a} \le b = ${b}`) : n === 0 ? tx`a = ${a} < h` : n === 1 && a < b ? tx`a = h` : n === 2 ? tx`h < a = ${a} < b = ${b}` : tx`a = ${a} \ge b = ${b}`;
        return X(CON(R, ok, wr), {
          q: `En un triángulo $ABC$ se sabe que $A = ${DG(A)}$, $a = ${a}$ y $b = ${b}$. ¿Cuántos triángulos distintos cumplen esos datos?`, kind: 'problema',
          sol: { piden: 'El número de triángulos posibles (caso LLA).', estrategia: A > 90 ? 'Con $A$ obtuso, el lado $a$ tiene que ser el MAYOR: si $a \\le b$ no hay triángulo; si $a > b$ hay uno.' : 'Se compara $a$ con la altura $h = b\\operatorname{sen}A$ y con $b$.', pasos: (A > 90 ? [] : [[tx`h = b\,${SEN}\,A = ${b}\cdot ${TX(QV(sA))} = ${TX(QV(h))}`, 'altura desde $C$']]).concat([[cmpT, ''], [tx`\text{${ok}}`, n === 2 ? 'el lado $a$ «cae» en dos lugares' : '']]), res: tx`\text{${ok}}` },
          key: `l4${A},${a},${b}`, sy: { e: `(lambda k: 0 if k > 1 else len(set([B for B in [asin(k), pi - asin(k)] if (B + pi*${A}/180 < pi) == True])))(${b}*sin(pi*${A}/180)/${a})`, a: `${n}` } });
      } },
      { d: 1, kind: 'concepto', tipo: '¿Ley de senos o de cosenos?', gen: R => {
        const OP = ['Ley de senos', 'Ley de cosenos', 'Ley de senos, revisando el caso ambiguo', 'Teorema de Pitágoras', 'Ninguna: los datos no alcanzan'];
        const a = R.int(3, 15), b = R.int(3, 15), c = R.int(3, 15), A = R.pick([35, 40, 50, 70, 80, 100]), B = R.pick([25, 30, 55, 65]);
        const D = [
          [`se conocen $a = ${a}$, $b = ${b}$ y el ángulo $C = ${DG(A)}$, comprendido entre ellos`, 1, 'hallar el lado $c$', 'Dos lados y el ángulo ENTRE ellos (LAL): no hay ningún par lado-ángulo opuesto conocido, así que se usa la ley de cosenos.'],
          [`se conocen los tres lados: $a = ${a}$, $b = ${a + b}$ y $c = ${a + b + 1}$`, 1, 'hallar el ángulo $A$', 'Tres lados (LLL): la ley de cosenos despejada da $\\cos A$.'],
          [`se conocen $A = ${DG(A)}$, $B = ${DG(B)}$ y el lado $c = ${c}$`, 0, 'hallar el lado $a$', 'Con dos ángulos sale el tercero ($C = 180^\\circ - A - B$) y ya hay un par lado-ángulo opuesto ($c$ y $C$): ley de senos.'],
          [`se conocen $A = ${DG(A)}$, $B = ${DG(B)}$ y el lado $a = ${a}$`, 0, 'hallar el lado $b$', 'Se conoce el par $a$, $A$ y el ángulo $B$: ley de senos.'],
          [`se conocen $a = ${a}$, $b = ${b + a}$ y el ángulo $A = ${DG(B)}$, opuesto al lado $a$`, 2, 'hallar el ángulo $B$', 'Dos lados y un ángulo NO comprendido (LLA): ley de senos, pero puede haber dos ángulos con el mismo seno (caso ambiguo).'],
          [`el ángulo $C$ es recto y se conocen los catetos $a = ${a}$ y $b = ${b}$`, 3, 'hallar la hipotenusa $c$', 'Triángulo rectángulo con los dos catetos: basta Pitágoras (la ley de cosenos con $\\cos 90^\\circ = 0$ da lo mismo).'],
          [`se conocen los tres ángulos: $A = ${DG(A)}$, $B = ${DG(B)}$ y $C = ${DG(180 - A - B)}$`, 4, 'hallar el lado $a$', 'Con solo los ángulos se conoce la FORMA pero no el tamaño: hay infinitos triángulos semejantes. Falta al menos un lado.']
        ];
        const i = R.int(0, D.length - 1), [txt, k, goal, why] = D[i], ok = OP[k];
        return X(CON(R, ok, OP.filter(o => o !== ok).map(o => ({ t: o, mis: k === 2 && o === OP[0] ? 'caso-ambiguo' : k === 4 ? 'criterio' : null }))), {
          q: `En un triángulo $ABC$ ${txt}. Para ${goal}, ¿qué conviene usar?`, kind: 'concepto',
          sol: { piden: 'La herramienta adecuada según los datos.', txt: why, res: tx`\text{${ok}}` }, key: `l5${i},${a},${b},${c},${A},${B}` });
      } },
      { d: 2, kind: 'problema', tipo: 'Área con dos lados y el ángulo comprendido', micro: 'leyes', gen: R => {
        const Cc = R.pick(NOT6), a = R.int(2, 14), b = R.int(2, 14), sC = TRIG('sen', Cc), ans = qk(F(a * b, 2), sC), cC = TRIG('cos', Cc);
        const An = Math.atan2(b * Math.sin(Cc * RAD), a - b * Math.cos(Cc * RAD)) / RAD;
        return X(NX(QV(ans), [{ v: QV(qk(a * b, sC)), mis: 'tri-mitad' }, { v: cC.c.n ? QV(qk(F(a * b, 2), cC)) : null, mis: 'sohcahtoa' }, { v: F(a * b, 2), mis: 'lectura' }], { pos: true }), {
          q: `Dos lados de un triángulo miden ${a} cm y ${b} cm, y el ángulo comprendido entre ellos mide $${DG(Cc)}$. ¿Cuál es el área del triángulo, en cm²?`,
          fig: lawFig(An > 0 ? An : An + 180, 180 - Cc - (An > 0 ? An : An + 180), { a: a + ' cm', b: b + ' cm', c: '' }, `Triángulo con lados de ${a} y ${b} centímetros que forman un ángulo de ${Cc} grados`, { C: Cc + '°' }),
          sol: { piden: 'El área del triángulo.', estrategia: 'Área $= \\dfrac{1}{2}ab\\operatorname{sen}C$ (la altura sobre $a$ es $b\\operatorname{sen}C$).', pasos: [[tx`A = \dfrac{1}{2}\,ab\,${SEN}\,C`, 'dos lados y el ángulo comprendido'], [tx`A = \dfrac{1}{2}\cdot ${a}\cdot ${b}\cdot ${TX(QV(sC))}`, `$${SEN}\\,${DG(Cc)} = ${TX(QV(sC))}$`], [tx`A = ${TX(QV(ans))}`, '']], res: tx`${TX(QV(ans))}\ \mathrm{cm^2}` },
          key: `l6${a},${b},${Cc}`, sy: { e: `Rational(1,2)*${a}*${b}*sin(pi*${Cc}/180)` } });
      } },
      { d: 2, kind: 'concepto', tipo: '¿Cuál paso es incorrecto? (ley de cosenos)', gen: R => {
        const Cc = R.pick([60, 120]), a = R.int(2, 9), b = R.int(2, 9), s = Cc === 60 ? -1 : 1, c2 = a * a + b * b + s * a * b;
        let bad = R.pick([null, 0, 1, 2, 3]); if (bad === 2 && Cc === 60) bad = 1;
        const plus0 = bad === 0, cv = bad === 1 ? F(s, 2) : F(-s, 2);
        let t = plus0 ? -s : s; if (bad === 1) t = -s; if (bad === 2) t = -1;
        const c2b = a * a + b * b + t * a * b, steps = [plus0 ? tx`c^2 = a^2 + b^2 + 2ab\cos C` : tx`c^2 = a^2 + b^2 - 2ab\cos C`, tx`c^2 = ${a}^2 + ${b}^2 ${plus0 ? '+' : '-'} 2\cdot ${a}\cdot ${b}\cdot ${P_(fr(cv))}`, tx`c^2 = ${a * a} + ${b * b} ${t > 0 ? '+' : '-'} ${a * b} = ${c2b}`, bad === 3 ? tx`c = ${c2b}` : tx`c = \sqrt{${c2b}} = ${TX({ c: 1, r: c2b })}`];
        if (c2b <= 0) return null;
        const why = bad == null ? `Todo está bien: $\\cos ${DG(Cc)} = ${fr(F(-s, 2))}$ y $c = ${TX({ c: 1, r: c2 })}$.` : [`El paso 1 escribe mal la ley: es $c^2 = a^2 + b^2 - 2ab\\cos C$ (con MENOS).`, `El paso 2 usa mal el coseno: $\\cos ${DG(Cc)} = ${fr(F(-s, 2))}$.`, `El paso 3 se equivoca de signo: $-2\\cdot ${a}\\cdot ${b}\\cdot\\left(-\\tfrac{1}{2}\\right) = +${a * b}$.`, `El paso 4 olvida sacar la raíz: $c^2 = ${c2b}$, así que $c = ${TX({ c: 1, r: c2b })}$.`][bad];
        return STEPERR(R, { intro: `En un triángulo, $a = ${a}$, $b = ${b}$ y $C = ${DG(Cc)}$. Un estudiante calculó el lado $c$ así.`, steps, bad, mis: [null, 'coseno-signo', 'cuadrante-signo', 'menos-parentesis', 'calculo'][bad == null ? 0 : bad + 1], why });
      } },
      { d: 3, kind: 'pasos', tipo: 'Caso ambiguo: hallar los ángulos posibles', micro: 'leyes', gen: R => {
        const A = R.pick([30, 45, 60]), B1 = R.pick([30, 45, 60, 90].filter(v => v !== A || R.int(0, 3) === 0)), a = R.int(2, 10);
        const sA = TRIG('sen', A), sB = TRIG('sen', B1), b = QV(qk(a, qdiv(sB, sA))), two = B1 !== 90 && B1 > A, B2 = 180 - B1;
        const both = tx`$B = ${DG(B1)}$ o $B = ${DG(B2)}$`, one1 = tx`Solo $B = ${DG(B1)}$`, one2 = tx`Solo $B = ${DG(B2)}$`, ok = two ? both : one1;
        const wr = [{ t: two ? one1 : both, mis: 'caso-ambiguo' }, { t: one2, mis: 'caso-ambiguo' }, { t: tx`Solo $B = ${DG(A)}$`, mis: 'ley-senos-inv' }, 'No existe ningún triángulo', { t: tx`Solo $B = ${DG(90 - B1 || 45)}$`, mis: 'notables' }];
        const ks = two ? `${B1}, ${B2}` : `${B1}`;
        return X(CON(R, ok, wr), {
          q: `En el triángulo $ABC$, $A = ${DG(A)}$, $a = ${a}$ y $b = ${TX(b)}$. ¿Cuánto puede medir el ángulo $B$?`, kind: 'pasos',
          sol: { piden: 'Todos los valores posibles de $B$.', estrategia: 'Ley de senos para $\\operatorname{sen}B$; luego se revisan los DOS ángulos con ese seno.', pasos: [[tx`${SEN}\,B = \dfrac{b\,${SEN}\,A}{a} = \dfrac{${TX(b)}\cdot ${TX(QV(sA))}}{${a}} = ${TX(QV(sB))}`, 'ley de senos'], [B1 === 90 ? tx`B = 90^{\circ}` : tx`B = ${DG(B1)}\ \text{o}\ B = 180^{\circ} - ${DG(B1)} = ${DG(B2)}`, 'mismo seno'], [B1 === 90 ? tx`\text{un solo triángulo (rectángulo)}` : tx`${DG(A)} + ${DG(B2)} = ${DG(A + B2)} ${A + B2 < 180 ? '<' : '\\ge'} 180^{\circ}`, B1 === 90 ? '' : A + B2 < 180 ? 'también sirve: caso ambiguo' : 'no sirve: no queda ángulo para C']], res: ok.replace(/\$/g, '') },
          key: `l8${A},${B1},${a}`, sy: { e: `(lambda k: FiniteSet(*[Bx*180/pi for Bx in set([asin(k), pi - asin(k)]) if (Bx + pi*${A}/180 < pi) == True]))((${PY(b)})*sin(pi*${A}/180)/${a})`, a: `FiniteSet(${ks})` } });
      } }
    ]
  };

  // ---------- 6.5 Rectas en el plano (Lehmann) ----------
  const LINE = (m, b) => tx`y = ${M.lin([[m, 'x'], [b, '']])}`;
  const RHS = (m, b) => M.lin([[m, 'x'], [b, '']]);
  const GEN = (A, B, C) => tx`${M.lin([[A, 'x'], [B, 'y'], [C, '']])} = 0`;
  const ptT = (x, y) => PT(x, y);
  const lineOpt = (m, b, mis) => ({ t: '$' + LINE(m, b) + '$', rhs: RHS(m, b), mis: mis || null });
  const withRhs = r => { if (r) r.sy = Object.assign({}, r.sy, { o: r.o.map(o => '$' + o.rhs + '$') }); return r; };
  C.mt65 = {
    objetivo: ['Calcular la pendiente entre dos puntos e interpretarla', 'Escribir la ecuación de una recta (punto-pendiente, pendiente-ordenada y general)', 'Usar paralelismo y perpendicularidad, distancias y punto medio'],
    teoria: BOARD({
      idea: '<p>Una recta queda determinada por un punto y su inclinación. La inclinación se mide con la pendiente: cuánto sube (o baja) $y$ por cada unidad que avanza $x$.</p>',
      regla: tx`Pendiente: $m = \dfrac{y_2 - y_1}{x_2 - x_1}$. Punto-pendiente: $y - y_1 = m(x - x_1)$. Pendiente-ordenada: $y = mx + b$. General: $Ax + By + C = 0$, con $m = -\dfrac{A}{B}$. Paralelas: $m_1 = m_2$. Perpendiculares: $m_1 m_2 = -1$. Distancia entre puntos: $\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$. Punto medio: $\left(\dfrac{x_1 + x_2}{2};\ \dfrac{y_1 + y_2}{2}\right)$. Distancia de $(x_0;\ y_0)$ a la recta: $\dfrac{|Ax_0 + By_0 + C|}{\sqrt{A^2 + B^2}}$.`,
      si: '<p>Cuando conoces dos puntos, o un punto y una dirección (paralela o perpendicular a otra recta). La forma general sirve para distancias; la de pendiente-ordenada, para graficar.</p>',
      no: '<p>La pendiente es $\\dfrac{\\Delta y}{\\Delta x}$, no al revés. Perpendicular NO es solo cambiar el signo: también se invierte ($2 \\to -\\tfrac{1}{2}$). En $y - y_1 = m(x - x_1)$ los signos de las coordenadas cambian.</p>',
      porque: '<p>Entre dos puntos de una recta, el triángulo «avance–subida» siempre es semejante: por eso la pendiente no depende de qué puntos elijas. Girar una recta $90^\\circ$ intercambia avance y subida y cambia un signo: de ahí $m_2 = -\\dfrac{1}{m_1}$.</p>'
    }),
    ej: [[0, 1], [1, 2], [5, 3]],
    errores: ['Calcular $\\dfrac{\\Delta x}{\\Delta y}$ en lugar de $\\dfrac{\\Delta y}{\\Delta x}$.', 'Usar la misma pendiente para una perpendicular.', 'Equivocarse de signo al reemplazar en $y - y_1 = m(x - x_1)$.', 'Olvidar el valor absoluto o la raíz en la distancia de un punto a una recta.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Pendiente entre dos puntos', micro: 'pend', gen: R => {
        const x1 = R.int(-7, 7), y1 = R.int(-7, 7), x2 = R.int(-7, 7), y2 = R.int(-7, 7); if (x1 === x2 || y1 === y2) return null;
        const dy = y2 - y1, dx = x2 - x1, m = F(dy, dx), w = R.int(0, 1);
        return X(NX(m, [{ v: F(dx, dy), mis: 'pendiente-inv' }, { v: neg(m), mis: 'signo-sust' }, { v: x1 + x2 ? F(y1 + y2, x1 + x2) : null, mis: 'calculo' }, { v: F(-dx, dy), mis: 'pendiente-inv' }]), {
          q: w ? 'Los puntos $P$ y $Q$ de la figura están sobre una recta. ¿Cuál es su pendiente?' : `¿Cuál es la pendiente de la recta que pasa por $P${ptT(x1, y1)}$ y $Q${ptT(x2, y2)}$?`,
          fig: w ? { kind: 'cart', x: [-8, 8], y: [-8, 8], grid: true, labStep: 2, pts: [{ p: [x1, y1], l: 'P' }, { p: [x2, y2], l: 'Q' }], lines: [{ p1: [x1, y1], p2: [x2, y2] }], slope: { p1: [x1, y1], p2: [x2, y2] }, alt: `Recta que pasa por P en (${x1}; ${y1}) y por Q en (${x2}; ${y2}), con el triángulo de avance y subida` } : undefined,
          sol: { piden: 'La pendiente $m$.', estrategia: 'Subida entre avance: $\\dfrac{\\Delta y}{\\Delta x}$, en el mismo orden arriba y abajo.', pasos: [[tx`m = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{${y2} - ${P_(y1)}}{${x2} - ${P_(x1)}} = \dfrac{${dy}}{${dx}}`, w ? 'se leen las coordenadas en la cuadrícula' : ''], [tx`m = ${fr(m)}`, '']], res: fr(m), comp: `${m.n > 0 ? 'Positiva: la recta sube hacia la derecha.' : 'Negativa: la recta baja hacia la derecha.'}` },
          key: `p1${x1},${y1},${x2},${y2},${w}`, sy: { e: `Rational(${y2}-(${y1}),${x2}-(${x1}))` } });
      } },
      { d: 2, kind: 'problema', tipo: 'Ecuación de la recta', micro: 'pend', gen: R => {
        const q = R.pick([1, 1, 2, 3]), p = nz(R, -6, 6); if (gcd(Math.abs(p), q) !== 1) return null;
        const m = F(p, q), x1 = R.int(-6, 6), y1 = R.int(-6, 6), t = R.pick([1, 2, -1]), x2 = x1 + q * t, y2 = y1 + p * t, b = sub(F(y1), mul(m, x1)), w = R.int(0, 1);
        const W = [lineOpt(m, add(F(y1), mul(m, x1)), 'signo-sust'), lineOpt(div(F(1), m), sub(F(y1), div(F(x1), m)), 'pendiente-inv'), lineOpt(neg(m), add(F(y1), mul(m, x1)), 'signo-sust'), lineOpt(m, F(y1), 'lectura'), lineOpt(neg(m), b, 'signo-sust'), lineOpt(m, neg(b), 'signo-sust')];
        const r = X(CON(R, '$' + LINE(m, b) + '$', W), {
          q: w ? `¿Cuál es la ecuación de la recta que pasa por $${ptT(x1, y1)}$ y $${ptT(x2, y2)}$?` : `¿Cuál es la ecuación de la recta con pendiente $${fr(m)}$ que pasa por $${ptT(x1, y1)}$?`,
          sol: { piden: 'La ecuación en la forma $y = mx + b$.', estrategia: w ? 'Pendiente con los dos puntos y luego punto-pendiente.' : 'Punto-pendiente y se despeja $y$.', pasos: (w ? [[tx`m = \dfrac{${y2} - ${P_(y1)}}{${x2} - ${P_(x1)}} = ${fr(m)}`, 'pendiente']] : []).concat([[tx`y - ${P_(y1)} = ${fr(m)}\left(x - ${P_(x1)}\right)`, 'punto-pendiente'], [tx`${LINE(m, b)}`, 'se despeja $y$']]), res: LINE(m, b), comp: `Con $x = ${x1}$: $y = ${fr(add(mul(m, x1), b))}$ ✓.` },
          key: `p2${p},${q},${x1},${y1},${w}`, sy: { e: `expand(${y1} + Rational(${y2 - y1},${x2 - x1})*(x - (${x1})))`, a: `${PY(m)}*x + ${PY(b)}` } });
        if (r) r.o[0].rhs = RHS(m, b);
        return withRhs(r);
      } },
      { d: 2, kind: 'problema', tipo: 'Paralela o perpendicular por un punto', micro: 'pend', gen: R => {
        const A = nz(R, -6, 6), B = nz(R, -6, 6), Cc = R.int(-9, 9); if (gcd(Math.abs(A), Math.abs(B)) !== 1) return null;
        const x0 = R.int(-6, 6), y0 = R.int(-6, 6), per = R.int(0, 1) === 1, m0 = F(-A, B), m = per ? div(F(-1), m0) : m0, b = sub(F(y0), mul(m, x0));
        const bOf = mm => sub(F(y0), mul(mm, x0)), other = per ? m0 : div(F(-1), m0);
        const W = [lineOpt(other, bOf(other), 'perp-paral'), lineOpt(neg(m), bOf(neg(m)), 'signo-sust'), lineOpt(per ? div(F(1), m0) : neg(m0), bOf(per ? div(F(1), m0) : neg(m0)), per ? 'signo-sust' : 'perp-paral'), lineOpt(m, add(F(y0), mul(m, x0)), 'signo-sust'), lineOpt(m, F(Cc), 'lectura')];
        const r = X(CON(R, '$' + LINE(m, b) + '$', W), {
          q: `¿Cuál es la ecuación de la recta que pasa por $${ptT(x0, y0)}$ y es ${per ? 'PERPENDICULAR' : 'PARALELA'} a la recta $${GEN(A, B, Cc)}$?`,
          sol: { piden: 'La recta pedida en la forma $y = mx + b$.', estrategia: per ? 'Pendiente de la dada: $-\\dfrac{A}{B}$; la perpendicular tiene la inversa con signo contrario.' : 'Paralela: la misma pendiente que la dada, $-\\dfrac{A}{B}$.', pasos: [[tx`m_1 = -\dfrac{${A}}{${B}} = ${fr(m0)}`, 'pendiente de la recta dada'], [per ? tx`m = -\dfrac{1}{m_1} = ${fr(m)}` : tx`m = m_1 = ${fr(m)}`, per ? '$m_1 m = -1$' : 'paralelas'], [tx`y - ${P_(y0)} = ${fr(m)}\left(x - ${P_(x0)}\right)\ \Rightarrow\ ${LINE(m, b)}`, 'punto-pendiente']], res: LINE(m, b) },
          key: `p3${A},${B},${Cc},${x0},${y0},${per}`, sy: { e: per ? `expand(${y0} + (-1/Rational(${-A},${B}))*(x - (${x0})))` : `expand(${y0} + Rational(${-A},${B})*(x - (${x0})))`, a: `${PY(m)}*x + ${PY(b)}` } });
        if (r) r.o[0].rhs = RHS(m, b);
        return withRhs(r);
      } },
      { d: 1, kind: 'concepto', tipo: 'Posición relativa de dos rectas', gen: R => {
        const OP = ['Paralelas (no se cortan)', 'La misma recta (coincidentes)', 'Perpendiculares', 'Se cortan, pero no son perpendiculares', 'No se puede saber sin graficarlas'];
        const A1 = nz(R, -5, 5), B1 = nz(R, -5, 5), C1 = R.int(-8, 8), rel = R.int(0, 3), k = R.pick([2, 3, -2, -1]);
        let A2, B2, C2;
        if (rel === 0) { A2 = k * A1; B2 = k * B1; C2 = k * C1 + nz(R, -4, 4); }
        else if (rel === 1) { A2 = k * A1; B2 = k * B1; C2 = k * C1; }
        else if (rel === 2) { const s = R.pick([1, -1, 2]); A2 = s * B1; B2 = -s * A1; C2 = R.int(-8, 8); }
        else { A2 = nz(R, -5, 5); B2 = nz(R, -5, 5); C2 = R.int(-8, 8); if (A1 * B2 === A2 * B1 || A1 * A2 + B1 * B2 === 0) return null; }
        const m1 = F(-A1, B1), m2 = F(-A2, B2), ok = OP[rel];
        const why = rel === 0 ? `Misma pendiente ($${fr(m1)}$) y distinta ordenada: nunca se cortan.` : rel === 1 ? `La segunda ecuación es la primera multiplicada por $${k}$: es la misma recta.` : rel === 2 ? `$m_1 = ${fr(m1)}$ y $m_2 = ${fr(m2)}$: su producto es $-1$.` : `$m_1 = ${fr(m1)}$ y $m_2 = ${fr(m2)}$: son distintas (se cortan) y su producto no es $-1$.`;
        return X(CON(R, ok, OP.filter(o => o !== ok).map(o => ({ t: o, mis: (rel === 1 && o === OP[0]) || (rel === 0 && o === OP[1]) ? 'lectura' : (rel === 3 && o === OP[2]) || (rel === 2 && o === OP[0]) ? 'perp-paral' : null }))), {
          q: `¿Cómo son las rectas $${GEN(A1, B1, C1)}$ y $${GEN(A2, B2, C2)}$?`, kind: 'concepto',
          sol: { piden: 'La posición relativa de las dos rectas.', txt: `Pendientes: $m = -\\dfrac{A}{B}$. ${why}`, res: tx`\text{${ok}}` }, key: `p4${A1},${B1},${C1},${A2},${B2},${C2}` });
      } },
      { d: 2, kind: 'problema', tipo: 'Distancia entre puntos y punto medio', gen: R => {
        const x1 = R.int(-8, 8), y1 = R.int(-8, 8), x2 = R.int(-8, 8), y2 = R.int(-8, 8), w = R.int(0, 2), dx = x2 - x1, dy = y2 - y1; if (!dx || !dy) return null;
        if (w === 0) {
          const d2 = dx * dx + dy * dy, ans = { c: 1, r: d2 };
          return X(NX(ans, [{ v: Math.abs(dx) + Math.abs(dy), mis: 'pitagoras' }, { v: d2, mis: 'calculo' }, { v: dx * dx !== dy * dy ? { c: 1, r: Math.abs(dx * dx - dy * dy) } : null, mis: 'signo-sust' }, { v: { c: 1, r: (x1 + x2) ** 2 + (y1 + y2) ** 2 || 2 }, mis: 'signo-sust' }], { pos: true }), {
            q: `¿Cuál es la distancia entre los puntos $A${ptT(x1, y1)}$ y $B${ptT(x2, y2)}$?`,
            sol: { piden: 'La distancia $AB$.', estrategia: 'Pitágoras con los catetos $\\Delta x$ y $\\Delta y$.', pasos: [[tx`\Delta x = ${x2} - ${P_(x1)} = ${dx},\quad \Delta y = ${y2} - ${P_(y1)} = ${dy}`, ''], [tx`d = \sqrt{${P_(dx)}^2 + ${P_(dy)}^2} = \sqrt{${d2}} = ${TX(ans)}`, 'Pitágoras']], res: TX(ans) },
            key: `p5a${x1},${y1},${x2},${y2}`, sy: { e: `Point(${x1},${y1}).distance(Point(${x2},${y2}))` } });
        }
        if (w === 1) {
          const Mx = F(x1 + x2, 2), My = F(y1 + y2, 2);
          return X(NP([Mx, My], [{ v: [F(dx, 2), F(dy, 2)], mis: 'signo-sust' }, { v: [F(x1 + x2), F(y1 + y2)], mis: 'calculo' }]), {
            q: `¿Cuál es el punto medio del segmento con extremos $A${ptT(x1, y1)}$ y $B${ptT(x2, y2)}$?`,
            sol: { piden: 'El punto medio $M$.', estrategia: 'Promedio de las $x$ y promedio de las $y$.', pasos: [[tx`M = \left(\dfrac{${x1} ${pm(x2)}}{2};\ \dfrac{${y1} ${pm(y2)}}{2}\right) = ${ptT(Mx, My)}`, 'promedios']], res: ptT(Mx, My) },
            key: `p5b${x1},${y1},${x2},${y2}`, sy: { e: `Tuple(*Segment(Point(${x1},${y1}),Point(${x2},${y2})).midpoint)` } });
        }
        const mx = x1, my = y1, ax = x2, ay = y2, bx = 2 * mx - ax, by = 2 * my - ay;
        return X(NP([F(bx), F(by)], [{ v: [F(mx + ax, 2), F(my + ay, 2)], mis: 'lectura' }, { v: [F(mx - ax), F(my - ay)], mis: 'calculo' }, { v: [F(2 * ax - mx), F(2 * ay - my)], mis: 'lectura' }]), {
          q: `El punto medio del segmento $AB$ es $M${ptT(mx, my)}$ y uno de sus extremos es $A${ptT(ax, ay)}$. ¿Cuál es el otro extremo $B$?`,
          sol: { piden: 'El extremo $B$.', estrategia: 'Desde $A$ hasta $M$ hay el mismo avance que desde $M$ hasta $B$: $B = 2M - A$.', pasos: [[tx`\dfrac{${ax} + x}{2} = ${mx} \Rightarrow x = ${bx}`, ''], [tx`\dfrac{${ay} + y}{2} = ${my} \Rightarrow y = ${by}`, '']], res: ptT(bx, by) },
          key: `p5c${mx},${my},${ax},${ay}`, sy: { e: `(lambda S: Tuple(S[x], S[y]))(solve([Eq((${ax}+x)/2, ${mx}), Eq((${ay}+y)/2, ${my})], [x, y]))` } });
      } },
      { d: 3, kind: 'pasos', tipo: 'Distancia de un punto a una recta', gen: R => {
        const A = nz(R, -8, 8), B = nz(R, -8, 8), Cc = R.int(-12, 12), x0 = R.int(-6, 6), y0 = R.int(-6, 6); if (gcd(gcd(Math.abs(A), Math.abs(B)), Math.abs(Cc) || 1) !== 1) return null;
        const v = A * x0 + B * y0 + Cc, s = A * A + B * B; if (!v) return null;
        const ans = QZ({ c: F(Math.abs(v), s), r: s }), v0 = Math.abs(A * x0 + B * y0);
        return X(NX(QV(ans), [{ v: F(Math.abs(v), s), mis: 'calculo' }, { v: v0 ? QV(QZ({ c: F(v0, s), r: s })) : null, mis: 'lectura' }, { v: F(Math.abs(v), Math.abs(A) + Math.abs(B)), mis: 'pitagoras' }, { v: Math.abs(v), mis: 'calculo' }], { pos: true }), {
          q: `¿Cuál es la distancia del punto $P${ptT(x0, y0)}$ a la recta $${GEN(A, B, Cc)}$?`,
          sol: { piden: 'La distancia (perpendicular) de $P$ a la recta.', estrategia: 'Fórmula de la distancia con la recta en forma general.', pasos: [[tx`d = \dfrac{|Ax_0 + By_0 + C|}{\sqrt{A^2 + B^2}}`, 'fórmula'], [tx`d = \dfrac{|${A}\cdot ${P_(x0)} ${pm(B)}\cdot ${P_(y0)} ${pm(Cc)}|}{\sqrt{${P_(A)}^2 + ${P_(B)}^2}} = \dfrac{${Math.abs(v)}}{\sqrt{${s}}}`, 'se reemplaza'], [tx`d = ${TX(QV(ans))}`, 'se simplifica y se racionaliza']], res: TX(QV(ans)) },
          key: `p6${A},${B},${Cc},${x0},${y0}`, sy: { e: `Line(Point(0, Rational(${-Cc},${B})), Point(1, Rational(${-Cc - A},${B}))).distance(Point(${x0},${y0}))` } });
      } },
      { d: 2, kind: 'pasos', tipo: 'Triángulo que forma una recta con los ejes', gen: R => {
        const xi = nz(R, -8, 8), yi = nz(R, -8, 8), L = lcm(Math.abs(xi), Math.abs(yi));
        let A = L / xi, B = L / yi, Cc = L; const g = gcd(gcd(Math.abs(A), Math.abs(B)), Cc); A /= g; B /= g; Cc /= g;
        const ans = F(Math.abs(xi * yi), 2);
        return X(NX(ans, [{ v: Math.abs(xi * yi), mis: 'tri-mitad' }, { v: Math.abs(xi) + Math.abs(yi), mis: 'perim-area' }, { v: F(Math.abs(xi * yi), 4), mis: 'calculo' }, { v: { c: 1, r: xi * xi + yi * yi }, mis: 'perim-area' }], { pos: true }), {
          q: `La recta $${M.lin([[A, 'x'], [B, 'y']])} = ${Cc}$ forma con los ejes coordenados un triángulo. ¿Cuál es su área?`,
          fig: { kind: 'cart', x: [Math.min(0, xi) - 2, Math.max(0, xi) + 2], y: [Math.min(0, yi) - 2, Math.max(0, yi) + 2], grid: true, labStep: 2, lines: [{ p1: [xi, 0], p2: [0, yi] }], polys: [{ pts: [[0, 0], [xi, 0], [0, yi]], fill: true }], alt: `Recta que corta a los ejes y forma con ellos un triángulo sombreado` },
          sol: { piden: 'El área del triángulo rectángulo formado con los ejes.', estrategia: 'Los catetos son los cortes con los ejes ($x = 0$ y $y = 0$).', pasos: [[tx`y = 0:\ ${A}x = ${Cc} \Rightarrow x = ${xi}`, 'corte con el eje $x$'], [tx`x = 0:\ ${B}y = ${Cc} \Rightarrow y = ${yi}`, 'corte con el eje $y$'], [tx`A = \dfrac{${Math.abs(xi)}\cdot ${Math.abs(yi)}}{2} = ${fr(ans)}`, 'catetos en valor absoluto']], res: fr(ans) },
          key: `p7${xi},${yi}`, sy: { e: `Abs(Rational(${Cc},${A})*Rational(${Cc},${B}))/2` } });
      } },
      { d: 2, kind: 'problema', tipo: 'Valor de k para paralelas o perpendiculares', micro: 'pend', gen: R => {
        const B1 = nz(R, -6, 6), A2 = nz(R, -6, 6), B2 = nz(R, -6, 6), C1 = R.int(-9, 9), C2 = R.int(-9, 9), per = R.int(0, 1) === 1;
        const kPer = F(-B1 * B2, A2), kPar = F(A2 * B1, B2), ans = per ? kPer : kPar, oth = per ? kPar : kPer; if (!ans.n || eq(kPer, kPar)) return null;
        return X(NX(ans, [{ v: oth, mis: 'perp-paral' }, { v: neg(ans), mis: 'signo-sust' }, { v: div(F(1), ans), mis: 'pendiente-inv' }]), {
          q: `¿Para qué valor de $k$ las rectas $${M.lin([[1, 'kx'], [B1, 'y'], [C1, '']])} = 0$ y $${GEN(A2, B2, C2)}$ son ${per ? 'PERPENDICULARES' : 'PARALELAS'}?`,
          sol: { piden: 'El valor de $k$.', estrategia: per ? 'Producto de pendientes igual a $-1$.' : 'Pendientes iguales.', pasos: [[tx`m_1 = -\dfrac{k}{${B1}},\quad m_2 = -\dfrac{${A2}}{${B2}} = ${fr(F(-A2, B2))}`, '$m = -\\dfrac{A}{B}$'], [per ? tx`\left(-\dfrac{k}{${B1}}\right)\cdot\left(${fr(F(-A2, B2))}\right) = -1` : tx`-\dfrac{k}{${B1}} = ${fr(F(-A2, B2))}`, per ? 'perpendiculares' : 'paralelas'], [tx`k = ${fr(ans)}`, 'se despeja']], res: tx`k = ${fr(ans)}` },
          key: `p8${B1},${A2},${B2},${per}`, sy: { e: per ? `solve(Eq((-x/(${B1}))*Rational(${-A2},${B2}), -1), x)[0]` : `solve(Eq(-x/(${B1}), Rational(${-A2},${B2})), x)[0]` } });
      } },
      { d: 2, kind: 'concepto', tipo: '¿Cuál paso es incorrecto? (ecuación de la recta)', gen: R => {
        const x1 = R.int(-6, 6), y1 = R.int(-6, 6), x2 = R.int(-6, 6), y2 = R.int(-6, 6); if (x1 === x2 || y1 === y2 || !x1 || !y1) return null;
        const m = F(y2 - y1, x2 - x1); let bad = R.pick([null, 0, 1, 2]);
        const mU = bad === 0 ? F(x2 - x1, y2 - y1) : m, xs = bad === 1 ? -x1 : x1, ys = bad === 1 ? -y1 : y1, bU = sub(F(ys), mul(mU, xs));
        let bFinal = bU; if (bad === 2) bFinal = add(F(ys), mul(mU, xs));
        if (bad === 2 && eq(bFinal, bU)) bad = null;
        const steps = [bad === 0 ? tx`m = \dfrac{${x2} - ${P_(x1)}}{${y2} - ${P_(y1)}} = ${fr(mU)}` : tx`m = \dfrac{${y2} - ${P_(y1)}}{${x2} - ${P_(x1)}} = ${fr(mU)}`, tx`y ${pm(-ys)} = ${fr(mU)}\left(x ${pm(-xs)}\right)`, tx`${LINE(mU, bad === 2 ? bFinal : bU)}`];
        const why = bad == null ? 'Todo está bien: pendiente $\\dfrac{\\Delta y}{\\Delta x}$, punto-pendiente con los signos cambiados y despeje correcto.' : [`El paso 1 invierte la pendiente: $m = \\dfrac{\\Delta y}{\\Delta x} = ${fr(m)}$.`, `El paso 2 no cambia los signos: con el punto $${ptT(x1, y1)}$ se escribe $y ${pm(-y1)} = m\\left(x ${pm(-x1)}\\right)$.`, 'El paso 3 despeja mal: al pasar el número al otro lado cambia de signo.'][bad];
        return STEPERR(R, { intro: `Un estudiante buscó la recta que pasa por $${ptT(x1, y1)}$ y $${ptT(x2, y2)}$.`, steps, bad, mis: [null, 'pendiente-inv', 'signo-sust', 'transponer'][bad == null ? 0 : bad + 1], why });
      } }
    ]
  };

  // ---------- 6.6 Circunferencia (Lehmann) ----------
  const sq = (v, h) => (h === 0 ? tx`${v}^2` : tx`(${v} ${h > 0 ? '-' : '+'} ${Math.abs(h)})^2`);
  const CIRC = (h, k, R2) => tx`${sq('x', h)} + ${sq('y', k)} = ${R2}`;
  const CIRCX = (h, k, R2) => tx`${sq('x', h)} + ${sq('y', k)} - ${R2}`;
  const CGEN = (D, E, Fv) => tx`${M.lin([[1, 'x^2'], [1, 'y^2'], [D, 'x'], [E, 'y'], [Fv, '']])} = 0`;
  const cPy = (h, k, R2) => `expand((x-(${h}))**2+(y-(${k}))**2-${R2})`;
  const circOpt = (h, k, R2, mis) => ({ t: '$' + CIRC(h, k, R2) + '$', ex: CIRCX(h, k, R2), mis: mis || null });
  const circFig = (h, k, r, extra) => Object.assign({ kind: 'cart', x: [Math.min(-1, h - r) - 1, Math.max(1, h + r) + 1], y: [Math.min(-1, k - r) - 1, Math.max(1, k + r) + 1], grid: true, labStep: 2, circles: [{ c: [h, k], r }], pts: [{ p: [h, k], l: 'C' }] }, extra);
  const TRIP2 = [[3, 4], [4, 3], [6, 8], [8, 6], [5, 12], [12, 5]];
  C.mt66 = {
    objetivo: ['Escribir la ecuación ordinaria de una circunferencia', 'Pasar de la forma general a la ordinaria completando cuadrados', 'Usar la circunferencia con puntos y rectas (tangentes)'],
    teoria: BOARD({
      idea: '<p>Una circunferencia es el conjunto de puntos que están a la misma distancia $r$ de un centro $C(h;\\ k)$. Su ecuación es solo la fórmula de la distancia, elevada al cuadrado.</p>',
      regla: tx`Ordinaria: $(x - h)^2 + (y - k)^2 = r^2$, centro $(h;\ k)$ y radio $r$. General: $x^2 + y^2 + Dx + Ey + F = 0$, con $h = -\dfrac{D}{2}$, $k = -\dfrac{E}{2}$ y $r^2 = h^2 + k^2 - F$ (si sale $r^2 > 0$ es circunferencia; si $r^2 = 0$, un punto; si $r^2 < 0$, ningún punto). La tangente en un punto $P$ es perpendicular al radio $CP$.`,
      si: '<p>Cuando la ecuación tiene $x^2$ y $y^2$ con el MISMO coeficiente y no hay término $xy$. Para pasar de general a ordinaria se completan cuadrados sumando lo mismo a ambos lados.</p>',
      no: '<p>En $(x + 3)^2$ el centro tiene $h = -3$, no $3$. El número de la derecha es $r^2$, no $r$. Al completar cuadrados no olvides sumar también del otro lado.</p>',
      porque: '<p>Un punto $(x;\\ y)$ está en la circunferencia si su distancia al centro es $r$: $\\sqrt{(x - h)^2 + (y - k)^2} = r$. Elevando al cuadrado sale la ecuación ordinaria; desarrollando los cuadrados sale la general.</p>'
    }),
    ej: [[0, 1], [1, 2], [4, 3]],
    errores: ['Leer el centro de $(x + 2)^2 + (y - 5)^2 = 9$ como $(2;\\ -5)$.', 'Decir que el radio es 9 en lugar de 3.', 'Completar cuadrados sin sumar lo mismo al otro lado.', 'Usar la pendiente del radio como pendiente de la tangente.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Centro y radio (forma ordinaria)', micro: 'circ', gen: R => {
        const h = R.int(-8, 8), k = R.int(-8, 8), sqr = R.int(0, 2) > 0, r = R.int(1, 9); let R2 = sqr ? r * r : R.int(2, 60); if (!sqr && M.isSquare(R2)) R2++;
        if (R.int(0, 1) === 0) {
          if (h === 0 && k === 0) return null;
          return X(NP([F(h), F(k)], [{ v: [F(-h), F(-k)], mis: 'centro-signo' }, { v: [F(h), F(-k)], mis: 'centro-signo' }, { v: [F(-h), F(k)], mis: 'centro-signo' }, { v: [F(k), F(h)], mis: 'lectura' }]), {
            q: `¿Cuál es el centro de la circunferencia $${CIRC(h, k, R2)}$?`,
            sol: { piden: 'El centro $(h;\\ k)$.', estrategia: 'Se compara con $(x - h)^2 + (y - k)^2 = r^2$: el centro tiene los signos CONTRARIOS a los que se ven.', pasos: [[tx`${sq('x', h)} = (x - ${P_(h)})^2 \Rightarrow h = ${h}`, ''], [tx`${sq('y', k)} = (y - ${P_(k)})^2 \Rightarrow k = ${k}`, '']], res: ptT(h, k) },
            key: `c1a${h},${k},${R2}`, sy: { e: `Tuple(*Circle(${cPy(h, k, R2)}).center)` } });
        }
        const ans = { c: 1, r: R2 };
        return X(NX(ans, [{ v: R2, mis: 'radio-cuadrado' }, { v: F(R2, 2), mis: 'calculo' }, { v: { c: 2, r: R2 }, mis: 'radio-diam' }, { v: { c: F(1, 2), r: R2 }, mis: 'radio-diam' }], { pos: true }), {
          q: `¿Cuánto mide el radio de la circunferencia $${CIRC(h, k, R2)}$?`,
          sol: { piden: 'El radio $r$.', estrategia: 'El número de la derecha es $r^2$: se saca la raíz.', pasos: [[tx`r^2 = ${R2} \Rightarrow r = \sqrt{${R2}} = ${TX(ans)}`, 'el radio es positivo']], res: TX(ans) },
          key: `c1b${h},${k},${R2}`, sy: { e: `Circle(${cPy(h, k, R2)}).radius` } });
      } },
      { d: 2, kind: 'pasos', tipo: 'De la forma general a la ordinaria', micro: 'circ', gen: R => {
        const h = R.int(-7, 7), k = R.int(-7, 7); if (!h || !k) return null;
        const sqr = R.int(0, 1) === 0; let R2 = sqr ? R.int(1, 8) ** 2 : R.int(2, 50); if (!sqr && M.isSquare(R2)) R2++;
        const D = -2 * h, E = -2 * k, Fv = h * h + k * k - R2, w = R.int(0, 1);
        const steps = [[tx`\left(x^2 ${pm(D)}x\right) + \left(y^2 ${pm(E)}y\right) = ${-Fv}`, 'se agrupa y el número pasa al otro lado'], [tx`\left(x^2 ${pm(D)}x + ${h * h}\right) + \left(y^2 ${pm(E)}y + ${k * k}\right) = ${-Fv} + ${h * h} + ${k * k}`, 'se completan cuadrados en AMBOS lados'], [tx`${CIRC(h, k, R2)}`, ''], [w ? tx`r = \sqrt{${R2}} = ${TX({ c: 1, r: R2 })}` : tx`C = ${ptT(h, k)}`, '']];
        const base = w ? NX({ c: 1, r: R2 }, [{ v: R2, mis: 'radio-cuadrado' }, { v: Fv < 0 ? { c: 1, r: -Fv } : Fv > 0 ? { c: 1, r: Fv } : null, mis: 'lectura' }, { v: 2 * h * h + 2 * k * k - R2 > 0 ? { c: 1, r: 2 * h * h + 2 * k * k - R2 } : null, mis: 'signo-sust' }], { pos: true }) : NP([F(h), F(k)], [{ v: [F(-h), F(-k)], mis: 'centro-signo' }, { v: [F(D), F(E)], mis: 'calculo' }, { v: [F(-D), F(-E)], mis: 'calculo' }]);
        return X(base, {
          q: `¿Cuál es ${w ? 'el radio' : 'el centro'} de la circunferencia $${CGEN(D, E, Fv)}$?`,
          sol: { piden: w ? 'El radio.' : 'El centro.', estrategia: 'Completar cuadrados: a cada grupo se le suma el cuadrado de la mitad de su coeficiente.', pasos: steps, res: w ? TX({ c: 1, r: R2 }) : ptT(h, k) },
          key: `c2${h},${k},${R2},${w}`, sy: { e: w ? `Circle(${cPy(h, k, R2)}).radius` : `Tuple(*Circle(${cPy(h, k, R2)}).center)` } });
      } },
      { d: 2, kind: 'problema', tipo: 'Ecuación de la circunferencia', micro: 'circ', gen: R => {
        const w = R.int(0, 2), h = R.int(-6, 6), k = R.int(-6, 6); if (!h && !k) return null;
        let R2, q, steps, e;
        if (w === 0) { const r = R.int(1, 9); R2 = r * r; q = `¿Cuál es la ecuación de la circunferencia con centro $${ptT(h, k)}$ y radio ${r}?`; steps = [[tx`(x - ${P_(h)})^2 + (y - ${P_(k)})^2 = ${r}^2`, 'forma ordinaria'], [CIRC(h, k, R2), '']]; e = `Circle(Point(${h},${k}),${r}).equation(x, y)`; }
        else if (w === 1) { const a = nz(R, -5, 5), b = R.int(-5, 5), px = h + a, py = k + b; R2 = a * a + b * b; q = `¿Cuál es la ecuación de la circunferencia con centro $${ptT(h, k)}$ que pasa por el punto $${ptT(px, py)}$?`; steps = [[tx`r^2 = (${px} - ${P_(h)})^2 + (${py} - ${P_(k)})^2 = ${a * a} + ${b * b} = ${R2}`, 'el radio es la distancia del centro al punto'], [CIRC(h, k, R2), '']]; e = `Circle(Point(${h},${k}),Point(${h},${k}).distance(Point(${px},${py}))).equation(x, y)`; }
        else { const a = nz(R, -5, 5), b = R.int(-5, 5), x1 = h - a, y1 = k - b, x2 = h + a, y2 = k + b; R2 = a * a + b * b; q = `¿Cuál es la ecuación de la circunferencia que tiene como diámetro el segmento de extremos $${ptT(x1, y1)}$ y $${ptT(x2, y2)}$?`; steps = [[tx`C = \left(\dfrac{${x1} ${pm(x2)}}{2};\ \dfrac{${y1} ${pm(y2)}}{2}\right) = ${ptT(h, k)}`, 'el centro es el punto medio'], [tx`r^2 = (${x2} - ${P_(h)})^2 + (${y2} - ${P_(k)})^2 = ${R2}`, 'el radio es la mitad del diámetro'], [CIRC(h, k, R2), '']]; e = `(lambda S: Circle(S.midpoint, S.length/2).equation(x, y))(Segment(Point(${x1},${y1}),Point(${x2},${y2})))`; }
        const W = [circOpt(-h, -k, R2, 'centro-signo'), circOpt(h, k, 4 * R2, 'radio-diam'), circOpt(-h, k, R2, 'centro-signo'), circOpt(h, -k, R2, 'centro-signo'), circOpt(k, h, R2, 'lectura'), circOpt(h, k, R2 + 2 * Math.abs(h) + 1, 'calculo')];
        if (w === 0 && R2 > 1) W.unshift(circOpt(h, k, Math.round(Math.sqrt(R2)), 'radio-cuadrado'));
        const r = X(CON(R, '$' + CIRC(h, k, R2) + '$', W), { q, sol: { piden: 'La ecuación ordinaria.', estrategia: 'Hace falta el centro y $r^2$.', pasos: steps, res: CIRC(h, k, R2) }, key: `c3${w},${h},${k},${R2}`, sy: { e, a: `(x-(${h}))**2+(y-(${k}))**2-${R2}` } });
        if (r) { r.o[0].ex = CIRCX(h, k, R2); r.sy.o = r.o.map(o => '$' + o.ex + '$'); }
        return r;
      } },
      { d: 1, kind: 'concepto', tipo: 'Circunferencia, punto o nada; posición de un punto', gen: CV([
        R => {
          const h = R.int(-5, 5), k = R.int(-5, 5), D = -2 * h, E = -2 * k, t = R.int(0, 2), R2 = [R.int(1, 30), 0, -R.int(1, 20)][t], Fv = h * h + k * k - R2;
          const OP = ['Una circunferencia', 'Un solo punto', 'Ningún punto del plano', 'Una recta', 'Una parábola'], ok = OP[t];
          return { q: `¿Qué representa en el plano la ecuación $${CGEN(D, E, Fv)}$?`, ok, wr: OP.filter(o => o !== ok).map(o => ({ t: o, mis: o === OP[0] ? 'radio-cuadrado' : 'lectura' })),
            s: { piden: 'El tipo de conjunto que describe la ecuación.', txt: `Completando cuadrados: $${sq('x', h)} + ${sq('y', k)} = ${R2}$. ${t === 0 ? 'El lado derecho es positivo: es una circunferencia.' : t === 1 ? `Una suma de cuadrados vale 0 solo si ambos son 0: es el punto $${ptT(h, k)}$.` : 'Una suma de cuadrados nunca es negativa: ningún punto la cumple.'}`, res: tx`\text{${ok}}` }, k: `c4a${h},${k},${R2}` };
        },
        R => {
          const h = R.int(-5, 5), k = R.int(-5, 5), r = R.int(2, 7), t = R.int(0, 2), [a, b] = R.pick([[3, 4], [0, 1], [1, 0], [6, 8], [5, 12]]);
          const sc = t === 1 ? r / Math.hypot(a, b) : 0;
          let px, py;
          if (t === 1) { if (!Number.isInteger(a * sc) || !Number.isInteger(b * sc)) { px = h + r; py = k; } else { px = h + a * sc; py = k + b * sc; } }
          else { const dd = t === 0 ? R.int(0, r - 1) : R.int(r + 1, r + 4); px = h + dd; py = k + (R.int(0, 1) && dd > 0 ? 0 : 0); }
          const d2 = (px - h) ** 2 + (py - k) ** 2, rel = d2 < r * r ? 0 : d2 === r * r ? 1 : 2, OP = ['Dentro de la circunferencia', 'Sobre la circunferencia', 'Fuera de la circunferencia', 'En el centro de la circunferencia', 'No se puede saber sin graficar'], ok = d2 === 0 ? OP[3] : OP[rel];
          return { q: `¿Dónde está el punto $P${ptT(px, py)}$ respecto a la circunferencia $${CIRC(h, k, r * r)}$?`, ok, wr: OP.filter(o => o !== ok).map(o => ({ t: o, mis: o === OP[4] ? null : 'radio-cuadrado' })),
            s: { piden: 'La posición del punto.', txt: `Se compara la distancia al centro con el radio: $(${px} - ${P_(h)})^2 + (${py} - ${P_(k)})^2 = ${d2} ${d2 < r * r ? '<' : d2 === r * r ? '=' : '>'} ${r * r} = r^2$.`, res: tx`\text{${ok}}` }, k: `c4b${h},${k},${r},${px},${py}` };
        }
      ]) },
      { d: 3, kind: 'pasos', tipo: 'Recta tangente en un punto', micro: 'circ', gen: R => {
        const h = R.int(-5, 5), k = R.int(-5, 5), [a0, b0] = R.pick(TRIP2), a = a0 * R.sign(), b = b0 * R.sign(), r = Math.hypot(a, b), px = h + a, py = k + b, mr = F(b, a), m = F(-a, b), c = sub(F(py), mul(m, px)), w = R.int(0, 1);
        const ctx = `La circunferencia $${CIRC(h, k, r * r)}$ pasa por el punto $P${ptT(px, py)}$.`;
        const steps = [[tx`m_{CP} = \dfrac{${py} - ${P_(k)}}{${px} - ${P_(h)}} = ${fr(mr)}`, 'pendiente del radio $CP$'], [tx`m_t = -\dfrac{1}{m_{CP}} = ${fr(m)}`, 'la tangente es perpendicular al radio']];
        const fig = circFig(h, k, r, { pts: [{ p: [h, k], l: 'C' }, { p: [px, py], l: 'P' }], segs: [{ p1: [h, k], p2: [px, py], d: true }], lines: [{ m: Number(m.n) / m.d, b: c.n / c.d }], alt: `Circunferencia de centro C en (${h}; ${k}), radio ${r} y la recta tangente en P (${px}; ${py})` });
        if (w === 0) return X(NX(m, [{ v: mr, mis: 'tangente-radio' }, { v: neg(m), mis: 'signo-sust' }, { v: neg(mr), mis: 'pendiente-inv' }]), {
          q: `${ctx} ¿Cuál es la pendiente de la recta tangente en $P$?`, fig,
          sol: { piden: 'La pendiente de la tangente en $P$.', estrategia: 'La tangente es perpendicular al radio que llega a $P$.', pasos: steps, res: fr(m) },
          key: `c5a${h},${k},${a},${b}`, sy: { e: `Circle(Point(${h},${k}),${r}).tangent_lines(Point(${px},${py}))[0].slope` } });
        const W = [lineOpt(mr, sub(F(py), mul(mr, px)), 'tangente-radio'), lineOpt(m, add(F(py), mul(m, px)), 'signo-sust'), lineOpt(neg(m), sub(F(py), mul(neg(m), px)), 'signo-sust'), lineOpt(neg(mr), sub(F(py), mul(neg(mr), px)), 'pendiente-inv'), lineOpt(m, sub(F(k), mul(m, h)), 'lectura')];
        const res = X(CON(R, '$' + LINE(m, c) + '$', W), {
          q: `${ctx} ¿Cuál es la ecuación de la recta tangente en $P$?`, fig, kind: 'pasos',
          sol: { piden: 'La recta tangente en $P$.', estrategia: 'Pendiente perpendicular al radio y punto-pendiente con $P$.', pasos: steps.concat([[tx`y ${pm(-py)} = ${fr(m)}\left(x ${pm(-px)}\right)\ \Rightarrow\ ${LINE(m, c)}`, 'punto-pendiente']]), res: LINE(m, c) },
          key: `c5b${h},${k},${a},${b}`, sy: { e: `(lambda Lt: solve(Lt.equation(x, y), y)[0])(Circle(Point(${h},${k}),${r}).tangent_lines(Point(${px},${py}))[0])`, a: `${PY(m)}*x + ${PY(c)}` } });
        if (res) res.o[0].rhs = RHS(m, c);
        return withRhs(res);
      } },
      { d: 2, kind: 'problema', tipo: 'Rectas horizontales o verticales tangentes', micro: 'circ', gen: R => {
        const h = R.int(-6, 6), k = R.int(-6, 6), r = R.int(1, 7), vert = R.int(0, 1) === 1, gen = R.int(0, 2) === 0, c0 = vert ? h : k, o0 = vert ? k : h; if (!c0) return null;
        const eqT = gen ? CGEN(-2 * h, -2 * k, h * h + k * k - r * r) : CIRC(h, k, r * r), v = vert ? 'x' : 'y';
        return X(NS([F(c0 - r), F(c0 + r)], [{ v: [F(-c0 - r), F(-c0 + r)], mis: 'centro-signo' }, { v: r > 1 ? [F(c0 - r * r), F(c0 + r * r)] : [F(c0 - 2), F(c0 + 2)], mis: r > 1 ? 'radio-cuadrado' : 'calculo' }, { v: [F(c0 + r)], mis: 'una-raiz' }, { v: o0 !== c0 ? [F(o0 - r), F(o0 + r)] : [F(c0)], mis: 'lectura' }]), {
          q: `¿Para qué valores de $c$ la recta $${v} = c$ es tangente a la circunferencia $${eqT}$?`,
          sol: { piden: 'Los valores de $c$.', estrategia: `Una recta ${vert ? 'vertical' : 'horizontal'} es tangente cuando está a una distancia igual al radio del centro: ${vert ? 'a la izquierda o a la derecha' : 'arriba o abajo'}.`, pasos: (gen ? [[CIRC(h, k, r * r), 'se completan cuadrados']] : []).concat([[tx`C = ${ptT(h, k)},\quad r = ${r}`, ''], [tx`c = ${c0} \pm ${r}`, 'a un radio del centro'], [tx`c = ${c0 - r}\ \text{o}\ c = ${c0 + r}`, '']]), res: tx`c \in \{${c0 - r};\ ${c0 + r}\}` },
          key: `c6${h},${k},${r},${vert},${gen}`, sy: { e: `FiniteSet(*solve(Eq(${r * r} - (z - (${c0}))**2, 0), z))` } });
      } },
      { d: 2, kind: 'concepto', tipo: '¿Cuál paso es incorrecto? (completar cuadrados)', gen: R => {
        const h = nz(R, -6, 6), k = nz(R, -6, 6), r = R.int(2, 7), D = -2 * h, E = -2 * k, Fv = h * h + k * k - r * r;
        let bad = R.pick([null, 1, 3, 3]); const two = R.int(0, 1);
        const rhs = bad === 1 ? -Fv : r * r;
        if (bad === 1 && rhs <= 0) bad = null;
        const R2 = bad === 1 ? -Fv : r * r;
        const steps = [tx`\left(x^2 ${pm(D)}x\right) + \left(y^2 ${pm(E)}y\right) = ${-Fv}`, bad === 1 ? tx`\left(x^2 ${pm(D)}x + ${h * h}\right) + \left(y^2 ${pm(E)}y + ${k * k}\right) = ${-Fv}` : tx`\left(x^2 ${pm(D)}x + ${h * h}\right) + \left(y^2 ${pm(E)}y + ${k * k}\right) = ${-Fv} + ${h * h} + ${k * k}`, CIRC(h, k, R2), bad === 3 ? (two ? tx`C = ${ptT(-h, -k)},\quad r = ${TX({ c: 1, r: R2 })}` : tx`C = ${ptT(h, k)},\quad r = ${R2}`) : tx`C = ${ptT(h, k)},\quad r = ${TX({ c: 1, r: R2 })}`];
        const why = bad == null ? 'Todo está bien: se completan cuadrados sumando lo mismo en ambos lados, el centro lleva los signos contrarios y el radio es la raíz.' : bad === 1 ? `El paso 2 suma $${h * h}$ y $${k * k}$ solo a la izquierda; hay que sumarlos también a la derecha.` : two ? `El paso 4 lee mal el centro: de $${sq('x', h)}$ sale $h = ${h}$, no $${-h}$.` : `El paso 4 toma $r^2$ como radio: $r = \\sqrt{${R2}}$.`;
        return STEPERR(R, { intro: `Un estudiante buscó el centro y el radio de $${CGEN(D, E, Fv)}$.`, steps, bad, mis: bad === 1 ? 'calculo' : bad === 3 ? (two ? 'centro-signo' : 'radio-cuadrado') : null, why });
      } }
    ]
  };
  // =====================================================================================
  // UNIDAD 7 · Datos y probabilidad [PAA] (análisis de datos de la PAA de la USFQ)
  // =====================================================================================
  Object.assign(MIS, {
    'escala': { tipo: 'lectura', t: 'Leer mal la escala del gráfico', exp: 'Mira cuánto vale cada línea de la cuadrícula antes de leer una barra: si las líneas van de 5 en 5, una barra que llega a la cuarta línea vale 20, no 4.' },
    'orden-datos': { tipo: 'procedimiento', t: 'Buscar la mediana sin ordenar los datos', exp: 'La mediana es el dato del centro de la lista ORDENADA de menor a mayor. Si la cantidad de datos es par, es el promedio de los dos centrales.' },
    'media-ponderada': { tipo: 'conceptual', t: 'Promediar promedios sin tomar en cuenta cuántos hay', exp: 'Si un grupo tiene más personas, pesa más: la media conjunta es $\\dfrac{n_1 m_1 + n_2 m_2}{n_1 + n_2}$, no $\\dfrac{m_1 + m_2}{2}$. En una tabla de frecuencias, cada valor se multiplica por su frecuencia.' },
    'prob-casos': { tipo: 'conceptual', t: 'Dividir para los casos desfavorables', exp: 'La probabilidad es $\\dfrac{\\text{casos favorables}}{\\text{casos POSIBLES}}$. Con 3 rojas y 5 azules, $P(\\text{roja}) = \\dfrac{3}{8}$, no $\\dfrac{3}{5}$.' },
    'prob-complemento': { tipo: 'lectura', t: 'Calcular el complemento en lugar del evento', exp: '$P(\\text{no } A) = 1 - P(A)$. Lee bien si piden que ocurra o que NO ocurra.' },
    'independencia': { tipo: 'conceptual', t: 'Creer que lo que ya salió cambia la probabilidad', exp: 'Una moneda o un dado no tienen memoria: aunque hayan salido cinco caras seguidas, la probabilidad de cara en el siguiente lanzamiento sigue siendo $\\dfrac{1}{2}$.' },
    'orden-casos': { tipo: 'procedimiento', t: 'Olvidar que con dos dados el orden cuenta', exp: 'Con dos dados (uno rojo y uno azul) hay 36 resultados igual de probables: $(1;\\ 4)$ y $(4;\\ 1)$ son DOS resultados distintos.' }
  });
  Object.assign(MICRO, {
    datos: { t: 'Leer gráficos y tablas', tema: 'mt71', html: 'Primero el título, los ejes y la escala (cuánto vale cada línea). Luego responde exactamente lo que piden: ¿diferencia, total, fracción del total o porcentaje de cambio? El porcentaje de cambio se calcula sobre el valor ORIGINAL.' },
    centro: { t: 'Media, mediana y moda', tema: 'mt72', html: 'Media: suma de los datos entre cuántos son. Mediana: el del centro con los datos ORDENADOS. Moda: el que más se repite. Si conoces la media y cuántos datos hay, conoces la SUMA: suma $=$ media $\\cdot n$.' },
    prob: { t: 'Probabilidad simple', tema: 'mt73', html: '$P = \\dfrac{\\text{casos favorables}}{\\text{casos posibles}}$ cuando todos son igual de probables. Siempre $0 \\le P \\le 1$ y $P(\\text{no } A) = 1 - P(A)$. Con dos dados hay 36 casos.' }
  });
  // Tabla en KaTeX (las celdas de texto van en \text).
  const TBL = (head, rows) => tx`$$\begin{array}{|l|${'c|'.repeat(head.length - 1)}}\hline ${head.map(h => tx`\text{${h}}`).join(' & ')}\\ \hline ${rows.map(r => r.map((c, i) => (i === 0 ? tx`\text{${c}}` : String(c))).join(' & ') + tx`\\ \hline`).join(' ')}\end{array}$$`;
  const CTX71 = [
    { title: 'Libros prestados por mes', yl: 'Libros', cats: ['Ene', 'Feb', 'Mar', 'Abr', 'May'], u: 'libros', de: 'en' },
    { title: 'Bicicletas alquiladas por día', yl: 'Bicicletas', cats: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'], u: 'bicicletas', de: 'el' },
    { title: 'Votos por candidato', yl: 'Votos', cats: ['A', 'B', 'C', 'D', 'E'], u: 'votos', de: 'el candidato' },
    { title: 'Árboles sembrados por curso', yl: 'Árboles', cats: ['1.º', '2.º', '3.º', '4.º', '5.º'], u: 'árboles', de: 'el curso' }
  ];
  const barVals = (R, st) => { const v = []; while (v.length < 5) { const x = R.int(1, 9) * st; if (!v.includes(x)) v.push(x); } return v; };
  const barFig = (cx, vals, st, extra) => Object.assign({ kind: 'barras2', title: cx.title, cats: cx.cats.slice(0, vals.length), vals, yl: cx.yl, step: st, ymax: Math.ceil(Math.max(...vals) / st) * st }, extra || {});

  // ---------- 7.1 Lectura de tablas y gráficos ----------
  C.mt71 = {
    objetivo: ['Leer valores en gráficos de barras, de líneas y circulares, y en tablas', 'Calcular diferencias, totales, fracciones y porcentajes a partir de un gráfico', 'Decidir qué afirmaciones se apoyan en los datos'],
    teoria: BOARD({
      idea: '<p>Un gráfico es una tabla dibujada. Antes de calcular, hay que saber QUÉ mide (título y ejes) y CUÁNTO vale cada línea (escala). La mayoría de errores no son de cuentas: son de lectura.</p>',
      regla: tx`Barras y líneas: el valor es la altura, leída en la escala del eje vertical. Circular: cada sector es un porcentaje del total; su ángulo es $\text{porcentaje}\cdot 3{,}6^{\circ}$ (porque $100\,\% \to 360^{\circ}$). Fracción del total: $\dfrac{\text{parte}}{\text{total}}$. Cambio porcentual: $\dfrac{\text{nuevo} - \text{original}}{\text{original}}\cdot 100\,\%$.`,
      si: '<p>En la PAA aparecen gráficos con preguntas de «cuántos más», «qué fracción», «en qué porcentaje aumentó» y «cuál afirmación es verdadera».</p>',
      no: '<p>No confundas la diferencia (en unidades) con el porcentaje de cambio. El porcentaje se calcula sobre el valor ORIGINAL, no sobre el nuevo. En una tabla de doble entrada, fíjate si piden la fracción de una fila, de una columna o del total.</p>',
      porque: '<p>Un porcentaje compara con una base: «aumentó 25 %» significa que el aumento es la cuarta parte de lo que había ANTES. Un sector circular de $25\\,\\%$ ocupa la cuarta parte de la vuelta: $90^\\circ$.</p>'
    }),
    ej: [[0, 1], [2, 2], [5, 3]],
    errores: ['Contar cuadritos en lugar de leer la escala.', 'Calcular el porcentaje de cambio sobre el valor nuevo.', 'Usar el total general cuando piden la fracción de una fila.', 'Responder la diferencia cuando piden el porcentaje.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Gráfico de barras: diferencia, total y fracción', micro: 'datos', gen: R => {
        const cx = R.pick(CTX71), st = R.pick([2, 5, 10, 20, 50]), v = barVals(R, st), i = R.int(0, 4), j = R.pick([0, 1, 2, 3, 4].filter(z => z !== i)), w = R.int(0, 2), tot = v.reduce((a, b) => a + b, 0);
        const L = `[${v.join(',')}]`;
        if (w === 0) { const d = Math.abs(v[i] - v[j]), hi = v[i] > v[j] ? i : j, lo = hi === i ? j : i;
          return X(NX(d, [{ v: v[i] + v[j], mis: 'calculo' }, { v: d / st, mis: 'escala' }, { v: v[hi], mis: 'lectura' }, { v: d + st, mis: 'escala' }], { pos: true }), {
            q: `Según el gráfico, ¿cuántos ${cx.u} más hubo ${cx.de} ${cx.cats[hi]} que ${cx.de} ${cx.cats[lo]}?`, fig: barFig(cx, v, st),
            sol: { piden: 'La diferencia entre dos barras.', estrategia: 'Leer cada barra en la escala y restar.', pasos: [[tx`\text{${cx.cats[hi]}} = ${v[hi]},\quad \text{${cx.cats[lo]}} = ${v[lo]}`, `la escala va de ${st} en ${st}`], [tx`${v[hi]} - ${v[lo]} = ${d}`, '']], res: String(d) },
            key: `d1a${v.join(',')},${hi},${lo}`, sy: { e: `abs(${L}[${i}]-${L}[${j}])` } }); }
        if (w === 1) return X(NX(tot, [{ v: tot - v[i], mis: 'lectura' }, { v: tot / st, mis: 'escala' }, { v: Math.max(...v) * 5, mis: 'calculo' }, { v: tot + st, mis: 'calculo' }], { pos: true }), {
          q: `Según el gráfico, ¿cuántos ${cx.u} hubo en total?`, fig: barFig(cx, v, st),
          sol: { piden: 'La suma de todas las barras.', estrategia: 'Leer las cinco barras y sumar.', pasos: [[tx`${v.join(' + ')} = ${tot}`, `escala de ${st} en ${st}`]], res: String(tot) },
          key: `d1b${v.join(',')}`, sy: { e: `sum(${L})` } });
        const ans = F(v[i], tot);
        return X(NX(ans, [{ v: F(v[i], tot - v[i]), mis: 'prob-casos' }, { v: F(v[i], Math.max(...v)), mis: 'lectura' }, { v: F(1, 5), mis: 'lectura' }, { v: F(tot - v[i], tot), mis: 'prob-complemento' }], { pos: true, max: 1 }), {
          q: `Según el gráfico, ¿qué fracción del total corresponde a ${cx.de} ${cx.cats[i]}?`, fig: barFig(cx, v, st, { hl: i }),
          sol: { piden: 'Parte entre total.', estrategia: 'Total de todas las barras; luego la barra pedida sobre ese total.', pasos: [[tx`\text{total} = ${v.join(' + ')} = ${tot}`, ''], [tx`\dfrac{${v[i]}}{${tot}} = ${fr(ans)}`, 'se simplifica']], res: fr(ans) },
          key: `d1c${v.join(',')},${i}`, sy: { e: `Rational(${L}[${i}], sum(${L}))` } });
      } },
      { d: 2, kind: 'problema', tipo: 'Gráfico de líneas: cambio y porcentaje de cambio', micro: 'datos', gen: R => {
        const xs = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'], A = R.pick([20, 40, 50, 80, 100, 200]), p = R.pick([10, 20, 25, 50, 75, -10, -20, -25, -50]), B = A * (100 + p) / 100;
        if (!Number.isInteger(B)) return null;
        const ys = [A]; for (let i = 1; i < 5; i++) ys.push(R.int(1, 10) * (A >= 100 ? 20 : 10)); ys.push(B);
        const w = R.int(0, 1), ttl = R.pick(['Ventas de una tienda (unidades)', 'Visitantes de un museo (cientos)', 'Mensajes enviados por un grupo']);
        if (w === 0) {
          const d = Math.abs(B - A), ans = Math.abs(p);
          return X(NX(ans, [{ v: d, mis: 'lectura' }, { v: F(100 * d, B), mis: 'pct-base' }, { v: ans + 10, mis: 'calculo' }, { v: F(B, A) * 1 === 0 ? null : F(100 * B, A), mis: 'pct-base' }], { pos: true, u: '\\%' }), {
            q: `Según el gráfico, ¿en qué porcentaje ${p > 0 ? 'aumentó' : 'disminuyó'} el valor de enero a junio?`, fig: { kind: 'lineas', title: ttl, xs, ys, step: A >= 100 ? 40 : 20, ymax: Math.ceil(Math.max(...ys) / (A >= 100 ? 40 : 20)) * (A >= 100 ? 40 : 20) },
            sol: { piden: 'El cambio porcentual de enero a junio.', estrategia: 'Cambio dividido para el valor ORIGINAL (enero), por 100.', pasos: [[tx`\text{cambio} = ${B} - ${A} = ${B - A}`, ''], [tx`\dfrac{${B - A}}{${A}}\cdot 100\,\% = ${p}\,\%`, 'sobre el valor de enero']], res: tx`${ans}\,\%` },
            key: `d2a${ys.join(',')}`, sy: { e: `abs(Rational(${B}-${A},${A})*100)` } });
        }
        const inc = ys.slice(1).map((y, i) => y - ys[i]), mx = Math.max(...inc), k = inc.indexOf(mx); if (mx <= 0 || inc.filter(z => z === mx).length > 1) return null;
        const lab = i => `De ${xs[i]} a ${xs[i + 1]}`, ok = lab(k), imax = ys.indexOf(Math.max(...ys));
        const wr = [0, 1, 2, 3, 4].filter(i => i !== k).map(i => ({ t: lab(i), mis: i === imax - 1 || i === imax ? 'lectura' : 'calculo' }));
        return X(CON(R, ok, wr), {
          q: 'Según el gráfico, ¿entre qué meses consecutivos hubo el MAYOR aumento?', kind: 'problema', fig: { kind: 'lineas', title: ttl, xs, ys, step: A >= 100 ? 40 : 20, ymax: Math.ceil(Math.max(...ys) / (A >= 100 ? 40 : 20)) * (A >= 100 ? 40 : 20) },
          sol: { piden: 'El tramo con la subida más grande.', txt: `Cambios mes a mes: ${inc.map((z, i) => `$${xs[i]}\\to ${xs[i + 1]}$: $${z > 0 ? '+' : ''}${z}$`).join(', ')}. El mayor aumento es $+${mx}$, ${lab(k).toLowerCase()}. No es lo mismo que el mes con el valor más alto.`, res: tx`\text{${ok}}` }, key: `d2b${ys.join(',')}` });
      } },
      { d: 1, kind: 'problema', tipo: 'Gráfico circular: cantidades y ángulos', micro: 'datos', gen: R => {
        const OPTS = [['Fútbol', 'Básquet', 'Vóley', 'Natación'], ['Bus', 'Caminando', 'Auto', 'Bicicleta'], ['Ciencias', 'Arte', 'Deportes', 'Música']];
        const names = R.pick(OPTS), a = 5 * R.int(2, 8), b = 5 * R.int(2, 8), c = 5 * R.int(1, 6), d = 100 - a - b - c; if (d < 5) return null;
        const P = [a, b, c, d], N = 20 * R.int(2, 15), i = R.int(0, 3), j = R.pick([0, 1, 2, 3].filter(z => z !== i)), w = R.int(0, 2);
        const fig = { kind: 'circular', title: `Preferencias de ${N} estudiantes`, parts: names.map((l, k) => ({ l, v: P[k] })) };
        if (w === 0) { const ans = P[i] * N / 100;
          return X(NX(ans, [{ v: P[i], mis: 'lectura' }, { v: F(N, P[i]), mis: 'calculo' }, { v: N - ans, mis: 'prob-complemento' }, { v: P[i] * N / 10, mis: 'calculo' }], { pos: true }), {
            q: `En la encuesta del gráfico participaron ${N} estudiantes. ¿Cuántos eligieron ${names[i]}?`, fig,
            sol: { piden: 'Cuántas personas son ese porcentaje.', estrategia: `El ${P[i]} % de ${N}.`, pasos: [[tx`\dfrac{${P[i]}}{100}\cdot ${N} = ${fr(F(ans))}`, '']], res: String(ans) },
            key: `d3a${P.join(',')},${N},${i}`, sy: { e: `Rational(${P[i]},100)*${N}` } }); }
        if (w === 1) { const ans = P[i] * 18 / 5;
          return X(NX(ans, [{ v: P[i], mis: 'lectura' }, { v: P[i] * 2, mis: 'calculo' }, { v: 360 - ans, mis: 'prob-complemento' }, { v: P[i] * 18 / 10, mis: 'calculo' }], { deg: true, pos: true }), {
            q: `¿Cuánto mide el ángulo central del sector de ${names[i]} en el gráfico?`, fig,
            sol: { piden: 'El ángulo del sector.', estrategia: 'El círculo completo, $360^\\circ$, es el $100\\,\\%$.', pasos: [[tx`\dfrac{${P[i]}}{100}\cdot 360^{\circ} = ${DG(ans)}`, '']], res: DG(ans) },
            key: `d3b${P.join(',')},${i}`, sy: { e: `Rational(${P[i]},100)*360` } }); }
        const ans = (P[i] - P[j]) * N / 100; if (ans <= 0) return null;
        return X(NX(ans, [{ v: P[i] - P[j], mis: 'lectura' }, { v: P[i] * N / 100, mis: 'lectura' }, { v: (P[i] + P[j]) * N / 100, mis: 'calculo' }, { v: ans * 2, mis: 'calculo' }], { pos: true }), {
          q: `En la encuesta del gráfico participaron ${N} estudiantes. ¿Cuántos estudiantes más eligieron ${names[i]} que ${names[j]}?`, fig,
          sol: { piden: 'Una diferencia en personas (no en porcentaje).', estrategia: 'Diferencia de porcentajes y luego ese porcentaje del total.', pasos: [[tx`${P[i]}\,\% - ${P[j]}\,\% = ${P[i] - P[j]}\,\%`, ''], [tx`\dfrac{${P[i] - P[j]}}{100}\cdot ${N} = ${fr(F(ans))}`, '']], res: String(ans) },
          key: `d3c${P.join(',')},${N},${i},${j}`, sy: { e: `Rational(${P[i]}-${P[j]},100)*${N}` } });
      } },
      { d: 2, kind: 'problema', tipo: 'Tabla de doble entrada', micro: 'datos', gen: R => {
        const rowsN = R.pick([['Primero', 'Segundo'], ['Mañana', 'Tarde'], ['Hombres', 'Mujeres']]), cols = R.pick([['Fútbol', 'Básquet', 'Ajedrez'], ['Pizza', 'Sushi', 'Ensalada'], ['Bus', 'Auto', 'A pie']]);
        const T_ = rowsN.map(() => cols.map(() => R.int(3, 25))), r = R.int(0, 1), c = R.int(0, 2), rowT = T_[r].reduce((a, b) => a + b, 0), colT = T_[0][c] + T_[1][c], tot = rowT + T_[1 - r].reduce((a, b) => a + b, 0), cell = T_[r][c], w = R.int(0, 1);
        const tbl = TBL(['', ...cols], rowsN.map((n, k) => [n, ...T_[k]]));
        const ans = w ? F(cell, colT) : F(cell, rowT);
        return X(NX(ans, [{ v: F(cell, tot), mis: 'pct-base' }, { v: w ? F(cell, rowT) : F(cell, colT), mis: 'lectura' }, { v: w ? F(colT, tot) : F(rowT, tot), mis: 'lectura' }, { v: F(cell, (w ? colT : rowT) - cell), mis: 'prob-casos' }], { pos: true, max: 1 }), {
          q: `La tabla muestra la preferencia de un grupo de personas.${tbl}${w ? `De quienes eligieron ${cols[c]}, ¿qué fracción es del grupo «${rowsN[r]}»?` : `Del grupo «${rowsN[r]}», ¿qué fracción eligió ${cols[c]}?`}`,
          sol: { piden: w ? `Fracción dentro de la columna «${cols[c]}».` : `Fracción dentro de la fila «${rowsN[r]}».`, estrategia: 'El denominador es el total del grupo del que se habla, no el total general.', pasos: [[w ? tx`\text{total de la columna} = ${T_[0][c]} + ${T_[1][c]} = ${colT}` : tx`\text{total de la fila} = ${T_[r].join(' + ')} = ${rowT}`, ''], [tx`\dfrac{${cell}}{${w ? colT : rowT}} = ${fr(ans)}`, '']], res: fr(ans) },
          key: `d4${T_.flat().join(',')},${r},${c},${w}`, sy: { e: `Rational(${cell},${w ? `${T_[0][c]}+${T_[1][c]}` : T_[r].join('+')})` } });
      } },
      { d: 2, kind: 'concepto', tipo: '¿Qué afirmación se apoya en el gráfico?', gen: R => {
        const cx = R.pick(CTX71), st = R.pick([5, 10, 20]), v = barVals(R, st), tot = v.reduce((a, b) => a + b, 0), im = v.indexOf(Math.max(...v)), i = R.int(0, 4), j = R.pick([0, 1, 2, 3, 4].filter(z => z !== i));
        const C_ = cx.cats, other = R.pick([0, 1, 2, 3, 4].filter(z => z !== im)), hi = v[i] > v[j] ? i : j, lo = hi === i ? j : i, d = v[hi] - v[lo];
        const S = [
          [`${C_[im]} tiene el valor más alto.`, `${C_[other]} tiene el valor más alto.`, 'lectura'],
          [`${C_[hi]} superó a ${C_[lo]} en ${d}.`, `${C_[hi]} superó a ${C_[lo]} en ${d + st}.`, 'escala'],
          [`En total hubo ${tot}.`, `En total hubo ${tot - st}.`, 'calculo'],
          [`${C_[lo]} tuvo menos que ${C_[hi]}.`, `${C_[lo]} tuvo más que ${C_[hi]}.`, 'lectura'],
          [`El total fue mayor que ${tot - 1}.`, `${C_[hi]} tuvo exactamente ${d / st} ${cx.u}.`, 'escala']
        ];
        const k = R.int(0, 3), ok = S[k][0], wr = S.filter((_, z) => z !== k).map(s => ({ t: s[1], mis: s[2] })).concat([{ t: `${C_[lo]} tuvo ${v[lo] + st} ${cx.u}.`, mis: 'escala' }]);
        return X(CON(R, ok, wr), {
          q: 'Según el gráfico, ¿cuál de estas afirmaciones es VERDADERA?', kind: 'concepto', fig: barFig(cx, v, st),
          sol: { piden: 'La única afirmación que coincide con los datos.', txt: `Valores leídos con la escala (de ${st} en ${st}): ${C_.map((c, z) => `${c}: ${v[z]}`).join('; ')}. Total: ${tot}. Por eso: «${ok}»`, res: tx`\text{${ok.replace(/\.$/, '')}}` }, key: `d5${v.join(',')},${k},${i},${j}` });
      } },
      { d: 2, kind: 'pasos', tipo: 'Proyectar con el mismo porcentaje', micro: 'datos', gen: R => {
        const [p, base] = R.pick([[10, 100], [20, 25], [25, 16], [50, 4]]), A = base * R.int(1, 6), B = A * (100 + p) / 100, Cv = B * (100 + p) / 100;
        if (!Number.isInteger(Cv) || A > 600) return null;
        const cx = R.pick(CTX71), st = A >= 200 ? 50 : A >= 50 ? 20 : 5;
        return X(NX(Cv, [{ v: 2 * B - A, mis: 'proporcion-aditiva' }, { v: A * (100 + 2 * p) / 100, mis: 'calculo' }, { v: B * p / 100, mis: 'lectura' }, { v: B, mis: 'lectura' }], { pos: true }), {
          q: `El gráfico muestra ${cx.title.toLowerCase()} en ${cx.cats[0]} y ${cx.cats[1]}. Si de ${cx.cats[1]} a ${cx.cats[2]} hay el MISMO porcentaje de aumento que de ${cx.cats[0]} a ${cx.cats[1]}, ¿cuántos ${cx.u} habrá en ${cx.cats[2]}?`,
          fig: barFig(cx, [A, B], st),
          sol: { piden: `El valor de ${cx.cats[2]}.`, estrategia: 'Hallar el porcentaje de aumento y aplicarlo al nuevo valor (no sumar la misma cantidad).', pasos: [[tx`\dfrac{${B} - ${A}}{${A}}\cdot 100\,\% = ${p}\,\%`, 'porcentaje de aumento'], [tx`${B}\cdot\left(1 + \dfrac{${p}}{100}\right) = ${B}\cdot ${fr(F(100 + p, 100))} = ${Cv}`, 'se aplica al nuevo valor']], res: String(Cv), comp: `Aumentar la misma CANTIDAD (${B - A}) daría ${2 * B - A}, que es un aumento menor en porcentaje.` },
          key: `d6${A},${p}`, sy: { e: `${B}*(1+Rational(${B}-${A},${A}))` } });
      } },
      { d: 2, kind: 'concepto', tipo: '¿Cuál paso es incorrecto? (porcentaje de cambio)', gen: R => {
        const A = R.pick([20, 40, 50, 80, 200]), p = R.pick([25, 50, -20, -25, 75]), B = A * (100 + p) / 100; if (!Number.isInteger(B)) return null;
        let bad = R.pick([null, 1, 1, 2]); const d = B - A, base = bad === 1 ? B : A, pr = F(100 * d, base);
        if (bad === 1 && !isInt(pr)) bad = null;
        const prv = bad === 1 ? pr : F(100 * d, A), shown = bad === 2 ? F(d) : prv;
        const steps = [tx`\text{cambio} = ${B} - ${A} = ${d}`, tx`\dfrac{${d}}{${bad === 1 ? B : A}}\cdot 100\,\% = ${fr(prv)}\,\%`, bad === 2 ? tx`\text{cambió}\ ${fr(shown)}\,\%` : tx`\text{${p > 0 ? 'aumentó' : 'disminuyó'}}\ ${fr(abs(prv))}\,\%`];
        const why = bad == null ? 'Todo está bien: el cambio se divide para el valor ORIGINAL.' : bad === 1 ? `El paso 2 divide para el valor nuevo (${B}); el porcentaje de cambio se calcula sobre el ORIGINAL (${A}).` : `El paso 3 confunde el cambio en unidades (${d}) con el porcentaje (${p} %).`;
        return STEPERR(R, { intro: `Un valor pasó de ${A} a ${B}. Un estudiante calculó el porcentaje de cambio así.`, steps, bad, mis: bad === 1 ? 'pct-base' : bad === 2 ? 'lectura' : null, why });
      } }
    ]
  };

  // ---------- 7.2 Media, mediana y moda ----------
  const median = L => { const s = L.slice().sort((a, b) => a - b), n = s.length; return n % 2 ? F(s[(n - 1) / 2]) : F(s[n / 2 - 1] + s[n / 2], 2); };
  const PYmed = L => `(lambda L: (L[(len(L)-1)//2] + L[len(L)//2])*Rational(1,2))(sorted([${L.join(',')}]))`;
  const listT = L => L.join(';\\ ');
  C.mt72 = {
    objetivo: ['Calcular media, mediana, moda y rango', 'Usar la relación suma = media × cantidad', 'Elegir la medida adecuada y prever cómo cambia'],
    teoria: BOARD({
      idea: '<p>Media, mediana y moda resumen una lista de datos con un solo número «típico», pero cada una mira algo distinto: la media reparte por igual, la mediana busca el centro y la moda lo más frecuente.</p>',
      regla: tx`Media: $\bar{x} = \dfrac{\text{suma de los datos}}{n}$, así que $\text{suma} = \bar{x}\cdot n$. Mediana: el dato central de la lista ORDENADA (si $n$ es par, el promedio de los dos centrales). Moda: el dato que más se repite. Rango: mayor $-$ menor. Media de dos grupos: $\dfrac{n_1\bar{x}_1 + n_2\bar{x}_2}{n_1 + n_2}$.`,
      si: '<p>En la PAA: «el promedio de 5 notas es 8, ¿cuánto debe sacar en la sexta…?», tablas de frecuencias, y preguntas de qué pasa con la media o la mediana si cambia un dato.</p>',
      no: '<p>No busques la mediana sin ordenar. No promedies dos promedios de grupos de distinto tamaño. En una tabla de frecuencias, la moda es el VALOR con mayor frecuencia, no la frecuencia.</p>',
      porque: '<p>Si todos los datos fueran iguales a la media, la suma sería la misma: por eso suma $=$ media $\\cdot n$. Un dato muy grande arrastra la media, pero casi no mueve la mediana: la mediana solo mira la posición.</p>'
    }),
    ej: [[0, 1], [3, 2], [4, 3]],
    errores: ['Buscar la mediana en la lista sin ordenar.', 'Dividir para $n - 1$ en lugar de $n$.', 'Promediar los promedios de dos grupos de distinto tamaño.', 'Dar la frecuencia en lugar del valor como moda.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Media de una lista', micro: 'centro', gen: R => {
        const n = R.int(5, 8), L = [], m = R.int(6, 14); for (let i = 0; i < n - 1; i++) L.push(R.int(Math.max(1, m - 6), m + 6)); const last = m * n - L.reduce((a, b) => a + b, 0); if (last < 1 || last > 25) return null; L.push(last);
        const Ls = shuf(R, L), sum = m * n, md = median(Ls);
        return X(NX(m, [{ v: eq(md, m) ? null : md, mis: 'media-mediana' }, { v: F(sum, n - 1), mis: 'calculo' }, { v: sum, mis: 'lectura' }, { v: F(Math.max(...L) + Math.min(...L), 2), mis: 'calculo' }], { pos: true }), {
          q: `¿Cuál es la media (promedio) de estos datos? $$${listT(Ls)}$$`,
          sol: { piden: 'La media.', estrategia: 'Sumar todo y dividir para la cantidad de datos.', pasos: [[tx`\text{suma} = ${Ls.join(' + ')} = ${sum}`, ''], [tx`\bar{x} = \dfrac{${sum}}{${n}} = ${m}`, `son ${n} datos`]], res: String(m) },
          key: `e1${Ls.join(',')}`, sy: { e: `Rational(${Ls.join('+')},${n})` } });
      } },
      { d: 1, kind: 'problema', tipo: 'Mediana (con datos desordenados)', micro: 'centro', gen: R => {
        const n = R.int(5, 8), L = []; for (let i = 0; i < n; i++) L.push(R.int(1, 30)); const s = L.slice().sort((a, b) => a - b), md = median(L);
        const raw = n % 2 ? F(L[(n - 1) / 2]) : F(L[n / 2 - 1] + L[n / 2], 2), mean = F(L.reduce((a, b) => a + b, 0), n);
        if (eq(raw, md)) return null;
        return X(NX(md, [{ v: raw, mis: 'orden-datos' }, { v: mean, mis: 'media-mediana' }, { v: F(s[0] + s[n - 1], 2), mis: 'calculo' }, { v: n % 2 ? F(s[(n - 1) / 2 + 1]) : F(s[n / 2]), mis: 'orden-datos' }], { pos: true }), {
          q: `¿Cuál es la mediana de estos datos? $$${listT(L)}$$`,
          sol: { piden: 'La mediana.', estrategia: 'Ordenar de menor a mayor y tomar el centro.', pasos: [[tx`${listT(s)}`, 'datos ordenados'], [n % 2 ? tx`\text{central (posición ${(n + 1) / 2})} = ${fr(md)}` : tx`\dfrac{${s[n / 2 - 1]} + ${s[n / 2]}}{2} = ${fr(md)}`, n % 2 ? `$n = ${n}$ es impar` : `$n = ${n}$ es par: promedio de los dos centrales`]], res: fr(md) },
          key: `e2${L.join(',')}`, sy: { e: PYmed(L) } });
      } },
      { d: 1, kind: 'problema', tipo: 'Moda y rango', micro: 'centro', gen: R => {
        const n = R.int(7, 10), L = []; for (let i = 0; i < n; i++) L.push(R.int(1, 15)); const mo = R.pick(L); L.push(mo, mo);
        const cnt = v => L.filter(z => z === v).length, mx = Math.max(...L.map(cnt)); if (L.filter(v => cnt(v) === mx && v !== mo).length) return null;
        const Ls = shuf(R, L), w = R.int(0, 1), rg = Math.max(...L) - Math.min(...L);
        if (w === 0) return X(NX(mo, [{ v: mx, mis: 'lectura' }, { v: Math.max(...L) === mo ? null : Math.max(...L), mis: 'lectura' }, { v: median(L), mis: 'media-mediana' }, { v: Ls[Math.floor(Ls.length / 2)], mis: 'orden-datos' }], { pos: true }), {
          q: `¿Cuál es la moda de estos datos? $$${listT(Ls)}$$`,
          sol: { piden: 'El dato que más se repite.', estrategia: 'Contar cuántas veces aparece cada valor.', pasos: [[tx`${mo}\ \text{aparece ${mx} veces (más que cualquier otro)}`, '']], res: String(mo) },
          key: `e3a${Ls.join(',')}`, sy: { e: `max(set([${Ls.join(',')}]), key=[${Ls.join(',')}].count)` } });
        return X(NX(rg, [{ v: Math.max(...L), mis: 'lectura' }, { v: Math.max(...L) + Math.min(...L), mis: 'calculo' }, { v: Math.abs(Ls[Ls.length - 1] - Ls[0]) === rg ? null : Math.abs(Ls[Ls.length - 1] - Ls[0]), mis: 'orden-datos' }, { v: rg + 1, mis: 'calculo' }], { pos: true }), {
          q: `¿Cuál es el rango de estos datos? $$${listT(Ls)}$$`,
          sol: { piden: 'El rango: mayor menos menor.', estrategia: 'Buscar el mayor y el menor de TODA la lista.', pasos: [[tx`${Math.max(...L)} - ${Math.min(...L)} = ${rg}`, 'mayor $-$ menor']], res: String(rg) },
          key: `e3b${Ls.join(',')}`, sy: { e: `max([${Ls.join(',')}])-min([${Ls.join(',')}])` } });
      } },
      { d: 2, kind: 'pasos', tipo: 'El dato que falta para un promedio', micro: 'centro', gen: R => {
        const n = R.int(4, 7), m = R.int(6, 18), others = []; for (let i = 0; i < n - 1; i++) others.push(R.int(Math.max(1, m - 6), m + 6));
        const x0 = n * m - others.reduce((a, b) => a + b, 0); if (x0 < 0 || x0 > 30) return null;
        const ctx = R.pick([[`El promedio de ${n} notas de un estudiante es ${m}. Las primeras ${n - 1} son`, '¿cuál es la última nota?'], [`Un equipo jugó ${n} partidos y anotó en promedio ${m} puntos por partido. En los primeros ${n - 1} anotó`, '¿cuántos puntos anotó en el último?'], [`En ${n} días se vendieron en promedio ${m} helados por día. Los primeros ${n - 1} días se vendieron`, '¿cuántos se vendieron el último día?']]);
        const sO = others.reduce((a, b) => a + b, 0);
        return X(NX(x0, [{ v: m, mis: 'lectura' }, { v: n * m, mis: 'lectura' }, { v: (n - 1) * m - sO >= 0 ? (n - 1) * m - sO : null, mis: 'calculo' }, { v: x0 + n, mis: 'calculo' }, { v: Math.round(sO / (n - 1)), mis: 'media-mediana' }]), {
          q: `${ctx[0]} $${listT(others)}$. ${ctx[1][0].toUpperCase() + ctx[1].slice(1)}`,
          sol: { piden: 'El dato que falta.', estrategia: 'La media por la cantidad da la suma total; se resta lo que ya se conoce.', pasos: [[tx`\text{suma total} = ${m}\cdot ${n} = ${n * m}`, 'suma $=$ media $\\cdot n$'], [tx`\text{suma conocida} = ${others.join(' + ')} = ${sO}`, ''], [tx`x = ${n * m} - ${sO} = ${x0}`, '']], res: String(x0), comp: `Con ${x0}: $\\dfrac{${sO} + ${x0}}{${n}} = ${m}$ ✓.` },
          key: `e4${n},${m},${others.join(',')}`, sy: { e: `solve(Eq((${others.join('+')}+x)/${n}, ${m}), x)[0]` } });
      } },
      { d: 2, kind: 'problema', tipo: 'Media de dos grupos', micro: 'centro', gen: R => {
        const nA = R.int(5, 30), nB = R.int(5, 30), mA = R.int(5, 18), mB = R.int(5, 18); if (nA === nB || mA === mB) return null;
        const ans = F(nA * mA + nB * mB, nA + nB), g = R.pick([['En un paralelo de', 'estudiantes el promedio de la prueba fue', 'y en otro paralelo de', 'estudiantes fue', '¿cuál es el promedio de todos los estudiantes juntos?'], ['Un grupo de', 'personas tiene una edad promedio de', 'años y otro grupo de', 'personas, de', 'años. ¿Cuál es la edad promedio de todas las personas juntas?']]);
        return X(NX(ans, [{ v: F(mA + mB, 2), mis: 'media-ponderada' }, { v: F(nA * mB + nB * mA, nA + nB), mis: 'calculo' }, { v: nA * mA + nB * mB, mis: 'lectura' }]), {
          q: `${g[0]} ${nA} ${g[1]} ${mA} ${g[2]} ${nB} ${g[3]} ${mB}${g === undefined ? '' : g[4].startsWith('¿') ? ', ' : ' '}${g[4]}`,
          sol: { piden: 'La media de todos juntos.', estrategia: 'Sumar los totales de cada grupo y dividir para el número total de personas.', pasos: [[tx`${nA}\cdot ${mA} + ${nB}\cdot ${mB} = ${nA * mA} + ${nB * mB} = ${nA * mA + nB * mB}`, 'suma de todos'], [tx`\dfrac{${nA * mA + nB * mB}}{${nA + nB}} = ${fr(ans)}`, `${nA + nB} personas`]], res: fr(ans), comp: `Queda más cerca de ${nA > nB ? mA : mB}, el promedio del grupo más grande.` },
          key: `e5${nA},${mA},${nB},${mB}`, sy: { e: `Rational(${nA}*${mA}+${nB}*${mB},${nA}+${nB})` } });
      } },
      { d: 1, kind: 'concepto', tipo: '¿Qué pasa con la media y la mediana?', gen: CV([
        R => { const k = R.int(2, 9), n = R.int(5, 12); return { q: `A cada uno de ${n} datos se le SUMA ${k}. ¿Qué pasa con la media?`, ok: `Aumenta en ${k}`, wr: ['No cambia', { t: `Aumenta en ${k * n}`, mis: 'calculo' }, { t: `Se multiplica por ${k}`, mis: 'calculo' }, 'Depende de cuáles sean los datos'], s: { piden: 'El efecto de sumar una constante.', txt: `La suma aumenta en $${k}\\cdot ${n}$, y al dividir para $${n}$ la media aumenta exactamente en ${k}. Lo mismo pasa con la mediana y la moda.`, res: tx`\text{Aumenta en ${k}}` }, k: `e6a${k},${n}` }; },
        R => { const k = R.int(2, 6); return { q: `Cada dato de una lista se MULTIPLICA por ${k}. ¿Qué pasa con la media?`, ok: `Se multiplica por ${k}`, wr: [{ t: `Aumenta en ${k}`, mis: 'proporcion-aditiva' }, 'No cambia', { t: `Se multiplica por ${k * k}`, mis: 'calculo' }, 'Depende de cuáles sean los datos'], s: { piden: 'El efecto de multiplicar por una constante.', txt: `La suma se multiplica por ${k} y la cantidad de datos no cambia: la media se multiplica por ${k}.`, res: tx`\text{Se multiplica por ${k}}` }, k: `e6b${k}` }; },
        R => { const n = R.int(6, 15); return { q: `A una lista de ${n} sueldos parecidos se agrega el sueldo del gerente, que es muchísimo mayor. ¿Qué medida cambia MÁS?`, ok: 'La media', wr: [{ t: 'La mediana', mis: 'media-mediana' }, { t: 'La moda', mis: 'media-mediana' }, 'Ninguna cambia', 'Las tres cambian lo mismo'], s: { piden: 'La medida más sensible a un valor extremo.', txt: 'La media usa el VALOR de todos los datos: un dato enorme la arrastra hacia arriba. La mediana solo se corre medio lugar y la moda puede ni moverse.', res: tx`\text{La media}` }, k: `e6c${n}` }; },
        R => { const L = []; for (let i = 0; i < 5; i++) L.push(R.int(1, 12)); L.push(R.int(30, 60)); const me = F(L.reduce((a, b) => a + b, 0), 6), md = median(L), OP = ['La media es mayor que la mediana', 'La mediana es mayor que la media', 'Son iguales', 'No se puede saber sin ordenar', 'Depende del orden de los datos'];
          const ok = M.cmp(me, md) > 0 ? OP[0] : M.cmp(me, md) < 0 ? OP[1] : OP[2];
          return { q: `Sin calcular con detalle, compara la media y la mediana de: $$${listT(shuf(R, L))}$$`, ok, wr: OP.filter(o => o !== ok).map(o => ({ t: o, mis: 'media-mediana' })), s: { piden: 'Cuál es mayor.', txt: `La mediana es $${fr(md)}$ y la media es $${fr(me)}$: el dato grande (${L[5]}) arrastra la media hacia arriba.`, res: tx`\text{${ok}}` }, k: `e6d${L.join(',')}` }; }
      ]) },
      { d: 2, kind: 'problema', tipo: 'Tabla de frecuencias', micro: 'centro', gen: R => {
        const ctx = R.pick([['Número de hermanos', 'Estudiantes', 0], ['Nota (sobre 10)', 'Estudiantes', 5], ['Goles por partido', 'Partidos', 0]]), vals = [0, 1, 2, 3, 4].map(z => z + ctx[2]), fq = vals.map(() => R.int(1, 9)), N = fq.reduce((a, b) => a + b, 0), w = R.int(0, 2);
        const tbl = TBL([ctx[0], ...vals.map(String)], [[ctx[1], ...fq]]), L = [].concat(...vals.map((v, k) => Array(fq[k]).fill(v))), mx = Math.max(...fq);
        if (w === 0) { const S = vals.reduce((a, v, k) => a + v * fq[k], 0), ans = F(S, N);
          return X(NX(ans, [{ v: F(vals.reduce((a, b) => a + b, 0), 5), mis: 'media-ponderada' }, { v: F(N, 5), mis: 'lectura' }, { v: F(S, 5), mis: 'media-ponderada' }, { v: median(L), mis: 'media-mediana' }], { pos: true }), {
            q: `La tabla resume unos datos.${tbl}¿Cuál es la media?`,
            sol: { piden: 'La media de todos los datos.', estrategia: 'Cada valor se multiplica por su frecuencia; se divide para el total de datos.', pasos: [[tx`\text{suma} = ${vals.map((v, k) => `${v}\\cdot ${fq[k]}`).join(' + ')} = ${S}`, ''], [tx`n = ${fq.join(' + ')} = ${N}`, ''], [tx`\bar{x} = \dfrac{${S}}{${N}} = ${fr(ans)}`, '']], res: fr(ans) },
            key: `e7a${ctx[0]}${fq.join(',')}`, sy: { e: `Rational(${vals.map((v, k) => `${v}*${fq[k]}`).join('+')},${N})` } }); }
        if (w === 1) { if (fq.filter(f => f === mx).length > 1) return null; const mo = vals[fq.indexOf(mx)];
          return X(NX(mo, [{ v: mx, mis: 'lectura' }, { v: vals[4] === mo ? vals[3] : vals[4], mis: 'lectura' }, { v: median(L), mis: 'media-mediana' }, { v: vals[2] === mo ? vals[1] : vals[2], mis: 'orden-datos' }]), {
            q: `La tabla resume unos datos.${tbl}¿Cuál es la moda?`,
            sol: { piden: 'El VALOR más frecuente.', estrategia: 'Buscar la mayor frecuencia y responder el valor que le corresponde.', pasos: [[tx`\text{mayor frecuencia} = ${mx}\ \Rightarrow\ \text{moda} = ${mo}`, 'la moda es el valor, no la frecuencia']], res: String(mo) },
            key: `e7b${ctx[0]}${fq.join(',')}`, sy: { e: `${JSON.stringify(vals)}[${JSON.stringify(fq)}.index(max(${JSON.stringify(fq)}))]` } }); }
        const md = median(L);
        return X(NX(md, [{ v: vals[2], mis: 'orden-datos' }, { v: F(L.reduce((a, b) => a + b, 0), N), mis: 'media-mediana' }, { v: F(N + 1, 2), mis: 'lectura' }, { v: vals[fq.indexOf(mx)], mis: 'media-mediana' }], { pos: true }), {
          q: `La tabla resume unos datos.${tbl}¿Cuál es la mediana?`,
          sol: { piden: 'El dato del centro.', estrategia: 'Hay que ubicar la posición central acumulando las frecuencias.', pasos: [[tx`n = ${N}\ \Rightarrow\ \text{posición${N % 2 ? '' : 'es'} central${N % 2 ? '' : 'es'}: } ${N % 2 ? (N + 1) / 2 : N / 2 + tx`\ \text{y}\ ` + (N / 2 + 1)}`, ''], [tx`\text{acumuladas: } ${fq.map((_, k) => fq.slice(0, k + 1).reduce((a, b) => a + b, 0)).join(',\\ ')}`, ''], [tx`\text{mediana} = ${fr(md)}`, '']], res: fr(md) },
          key: `e7c${ctx[0]}${fq.join(',')}`, sy: { e: PYmed(L) } });
      } },
      { d: 2, kind: 'concepto', tipo: '¿Cuál paso es incorrecto? (mediana y media)', gen: R => {
        const n = R.pick([5, 7]), L = []; for (let i = 0; i < n; i++) L.push(R.int(1, 25)); const s = L.slice().sort((a, b) => a - b), md = s[(n - 1) / 2], raw = L[(n - 1) / 2];
        let bad = R.pick([null, 0, 1]); if (bad === 0 && raw === md) bad = null;
        const sum = L.reduce((a, b) => a + b, 0);
        if (R.int(0, 1)) {
          const steps = bad === 0 ? [tx`${listT(L)}`, tx`\text{mediana} = ${raw}`] : [tx`${listT(s)}`, bad === 1 ? tx`\text{mediana} = ${s[(n - 1) / 2 + 1]}` : tx`\text{mediana} = ${md}`];
          if (bad === 1 && s[(n - 1) / 2 + 1] === md) bad = null;
          return STEPERR(R, { intro: `Un estudiante buscó la mediana de $${listT(L)}$.`, steps: bad === null ? [tx`${listT(s)}`, tx`\text{mediana} = ${md}`] : steps, bad, mis: bad === 0 ? 'orden-datos' : bad === 1 ? 'lectura' : null, why: bad == null ? 'Todo está bien: primero se ordena y luego se toma el central.' : bad === 0 ? 'El paso 1 no ordena los datos: la mediana se busca en la lista ORDENADA.' : `El paso 2 toma un dato que no está en el centro: con ${n} datos, el central es el de la posición ${(n + 1) / 2}.` });
        }
        const dv = bad === 1 ? n - 1 : n, steps = [tx`\text{suma} = ${L.join(' + ')} = ${sum}`, tx`\bar{x} = \dfrac{${sum}}{${dv}} = ${fr(F(sum, dv))}`];
        return STEPERR(R, { intro: `Un estudiante calculó la media de $${listT(L)}$.`, steps, bad: bad === 1 ? 1 : null, mis: bad === 1 ? 'calculo' : null, why: bad === 1 ? `El paso 2 divide para ${n - 1}; son ${n} datos.` : 'Todo está bien: suma de los datos entre la cantidad de datos.' });
      } }
    ]
  };

  // ---------- 7.3 Probabilidad de un evento simple ----------
  const COL = [['rojas', 'roja'], ['azules', 'azul'], ['verdes', 'verde'], ['amarillas', 'amarilla']];
  const DIE = [['un número par', n => n % 2 === 0], ['un número impar', n => n % 2 === 1], ['un número primo', n => [2, 3, 5].includes(n)], ['un múltiplo de 3', n => n % 3 === 0], ['un número mayor que 4', n => n > 4], ['un número menor que 3', n => n < 3], ['un divisor de 6', n => 6 % n === 0]];
  C.mt73 = {
    objetivo: ['Calcular probabilidades como casos favorables entre casos posibles', 'Usar el complemento y contar con tablas o diagramas', 'Interpretar probabilidades (frecuencia esperada, valores posibles)'],
    teoria: BOARD({
      idea: '<p>Cuando todos los resultados son igual de probables, la probabilidad de un evento es qué fracción de los resultados posibles lo cumple. Es un número entre 0 (imposible) y 1 (seguro).</p>',
      regla: tx`$P(A) = \dfrac{\text{casos favorables}}{\text{casos posibles}}$. $\ 0 \le P(A) \le 1$. $\ P(\text{no }A) = 1 - P(A)$. $\ P(A\ \text{o}\ B) = P(A) + P(B) - P(A\ \text{y}\ B)$. Con dos dados hay $6\cdot 6 = 36$ resultados. Frecuencia esperada en $n$ repeticiones: $n\cdot P(A)$.`,
      si: '<p>Bolsas con bolas de colores, dados, ruletas, encuestas en tablas y dardos que caen al azar en una figura (probabilidad como fracción de área).</p>',
      no: '<p>El denominador son TODOS los casos, no los «otros». Con dos dados, $(2;\\ 3)$ y $(3;\\ 2)$ son resultados distintos. Lo que ya salió no cambia una moneda ni un dado.</p>',
      porque: '<p>Si repites un experimento muchas veces, el evento ocurre aproximadamente en la fracción $P(A)$ de las veces. Por eso la probabilidad se calcula como una fracción del total.</p>'
    }),
    ej: [[0, 1], [1, 2], [3, 3]],
    errores: ['Dividir para los casos desfavorables en lugar de los posibles.', 'Contar una sola vez $(2;\\ 3)$ y $(3;\\ 2)$ con dos dados.', 'Sumar $P(A) + P(B)$ sin restar los que cumplen ambos.', 'Creer que después de varias caras seguidas «toca» sello.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Bolsa con bolas de colores', micro: 'prob', gen: R => {
        const k = R.int(2, 4), cols = pickN(R, COL, k), ns = cols.map(() => R.int(1, 12)), N = ns.reduce((a, b) => a + b, 0), i = R.int(0, k - 1), w = R.int(0, 2);
        const desc = cols.map((c, z) => `${ns[z]} ${c[0]}`).join(', ').replace(/, ([^,]*)$/, ' y $1');
        const fav = w === 0 ? ns[i] : w === 1 ? N - ns[i] : ns[i] + ns[(i + 1) % k], ans = F(fav, N), ev = w === 0 ? `sea ${cols[i][1]}` : w === 1 ? `NO sea ${cols[i][1]}` : `sea ${cols[i][1]} o ${cols[(i + 1) % k][1]}`;
        if (fav === 0 || fav === N) return null;
        return X(NX(ans, [{ v: F(fav, N - fav), mis: 'prob-casos' }, { v: F(N - fav, N), mis: 'prob-complemento' }, { v: F(1, k), mis: 'lectura' }, { v: F(fav, N + 1), mis: 'calculo' }], { pos: true, max: 1 }), {
          q: `Una bolsa tiene ${desc}. Si se saca una al azar, ¿cuál es la probabilidad de que ${ev}?`,
          sol: { piden: `$P(\\text{${ev}})$.`, estrategia: 'Casos favorables sobre el TOTAL de bolas.', pasos: [[tx`\text{total} = ${ns.join(' + ')} = ${N}`, ''], [tx`\text{favorables} = ${fav}`, w === 1 ? 'todas menos esas' : ''], [tx`P = \dfrac{${fav}}{${N}} = ${fr(ans)}`, '']], res: fr(ans) },
          key: `b1${ns.join(',')},${i},${w}`, sy: { e: `Rational(${fav},${ns.join('+')})` } });
      } },
      { d: 2, kind: 'problema', tipo: 'Dados y ruletas', micro: 'prob', gen: R => {
        const w = R.int(0, 2);
        if (w === 0) { const [d, f] = R.pick(DIE), fav = [1, 2, 3, 4, 5, 6].filter(f), ans = F(fav.length, 6);
          return X(NX(ans, [{ v: F(fav.length, 6 - fav.length), mis: 'prob-casos' }, { v: F(6 - fav.length, 6), mis: 'prob-complemento' }, { v: F(1, 6), mis: 'lectura' }, { v: F(fav.length, 12), mis: 'calculo' }], { pos: true, max: 1 }), {
            q: `Se lanza un dado normal de seis caras. ¿Cuál es la probabilidad de obtener ${d}?`,
            sol: { piden: `$P(\\text{${d}})$.`, estrategia: 'Listar los resultados favorables entre los 6 posibles.', pasos: [[tx`\text{favorables: } \{${fav.join(';\\ ')}\}`, ''], [tx`P = \dfrac{${fav.length}}{6} = ${fr(ans)}`, '']], res: fr(ans) },
            key: `b2a${d}`, sy: { e: `Rational(len([n for n in range(1,7) if ${f.toString().replace(/^n => /, '').replace(/===/g, '==').replace(/\[2, 3, 5\]\.includes\(n\)/, 'n in [2,3,5]')}]),6)` } }); }
        if (w === 1) { const s = R.int(3, 11), pairs = []; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b === s) pairs.push([a, b]); const ans = F(pairs.length, 36), un = pairs.filter(([a, b]) => a <= b).length;
          return X(NX(ans, [{ v: F(un, 36), mis: 'orden-casos' }, { v: F(pairs.length, 12), mis: 'conteo-suma' }, { v: F(1, 11), mis: 'orden-casos' }, { v: F(un, 21), mis: 'orden-casos' }], { pos: true, max: 1 }), {
            q: `Se lanzan dos dados normales. ¿Cuál es la probabilidad de que la suma sea ${s}?`,
            sol: { piden: `$P(\\text{suma} = ${s})$.`, estrategia: 'Hay $6\\cdot 6 = 36$ resultados igual de probables; el orden cuenta.', pasos: [[tx`${pairs.map(([a, b]) => `(${a};\\ ${b})`).join(',\\ ')}`, `${pairs.length} favorables`], [tx`P = \dfrac{${pairs.length}}{36} = ${fr(ans)}`, '']], res: fr(ans) },
            key: `b2b${s}`, sy: { e: `Rational(len([1 for a in range(1,7) for b in range(1,7) if a+b==${s}]),36)` } }); }
        const n = R.int(8, 20), k = R.int(2, 5), fav = Math.floor(n / k), ans = F(fav, n);
        return X(NX(ans, [{ v: F(fav, n - fav), mis: 'prob-casos' }, { v: F(1, k), mis: 'lectura' }, { v: F(n - fav, n), mis: 'prob-complemento' }, { v: F(fav + 1, n), mis: 'calculo' }], { pos: true, max: 1 }), {
          q: `Una ruleta tiene ${n} sectores iguales numerados del 1 al ${n}. ¿Cuál es la probabilidad de que salga un múltiplo de ${k}?`,
          sol: { piden: `$P(\\text{múltiplo de ${k}})$.`, estrategia: 'Contar los múltiplos de ' + k + ' entre 1 y ' + n + '.', pasos: [[tx`${Array.from({ length: fav }, (_, z) => k * (z + 1)).join(',\\ ')}`, `${fav} favorables`], [tx`P = \dfrac{${fav}}{${n}} = ${fr(ans)}`, '']], res: fr(ans) },
          key: `b2c${n},${k}`, sy: { e: `Rational(len([m for m in range(1,${n + 1}) if m % ${k} == 0]),${n})` } });
      } },
      { d: 2, kind: 'problema', tipo: 'Probabilidad con dos grupos (o, y, ninguno)', micro: 'prob', gen: R => {
        const N = R.int(25, 60), A = R.int(6, 25), B = R.int(6, 25), Cb = R.int(1, Math.min(A, B) - 1), none = N - A - B + Cb; if (none < 1) return null;
        const w = R.int(0, 2), show = R.int(0, 1) === 1, ctx = R.pick([['fútbol', 'básquet', 'F', 'B'], ['inglés', 'francés', 'I', 'Fr'], ['guitarra', 'piano', 'G', 'P']]);
        const fav = [A + B - Cb, A - Cb, none][w], ev = [`practique ${ctx[0]} o ${ctx[1]} (al menos uno)`, `practique SOLO ${ctx[0]}`, `no practique ninguno de los dos`][w], ans = F(fav, N);
        const dis = [[{ v: F(A + B, N), mis: 'prob-union' }, { v: F(Cb, N), mis: 'lectura' }, { v: F(none, N), mis: 'prob-complemento' }], [{ v: F(A, N), mis: 'prob-union' }, { v: F(Cb, N), mis: 'lectura' }, { v: F(A - Cb, A), mis: 'pct-base' }], [{ v: F(N - A - B, N), mis: 'prob-union' }, { v: F(A + B - Cb, N), mis: 'prob-complemento' }, { v: F(Cb, N), mis: 'lectura' }]][w];
        return X(NX(ans, dis.filter(d => d.v.n > 0), { pos: true, max: 1 }), {
          q: `En un grupo de ${N} estudiantes, ${A} practican ${ctx[0]}, ${B} practican ${ctx[1]} y ${Cb} practican ambos. ${show ? 'El diagrama ya está lleno. ' : ''}Si se elige un estudiante al azar, ¿cuál es la probabilidad de que ${ev}?`,
          fig: show ? { kind: 'venn', sets: [ctx[2], ctx[3]], n: { A: A - Cb, AB: Cb, B: B - Cb, U: none }, U: 'U', alt: `Diagrama de Venn: solo ${ctx[0]} ${A - Cb}, ambos ${Cb}, solo ${ctx[1]} ${B - Cb}, ninguno ${none}` } : undefined,
          sol: { piden: `$P(\\text{${ev.replace(/\(.*\)/, '').trim()}})$.`, estrategia: 'Llenar el diagrama desde la intersección y contar.', pasos: [[tx`\text{solo ${ctx[0]}} = ${A} - ${Cb} = ${A - Cb},\quad \text{solo ${ctx[1]}} = ${B} - ${Cb} = ${B - Cb}`, 'se empieza por los que hacen ambos'], [tx`\text{favorables} = ${fav}`, w === 0 ? `$${A} + ${B} - ${Cb}$` : w === 2 ? `$${N} - (${A} + ${B} - ${Cb})$` : ''], [tx`P = \dfrac{${fav}}{${N}} = ${fr(ans)}`, '']], res: fr(ans) },
          key: `b3${N},${A},${B},${Cb},${w},${show}`, sy: { e: `Rational(${['A+B-C', 'A-C', 'N-A-B+C'][w].replace(/A/g, A).replace(/B/g, B).replace(/C/g, Cb).replace(/N/g, N)},${N})` } });
      } },
      { d: 3, kind: 'pasos', tipo: 'Cuántas agregar para lograr una probabilidad', micro: 'prob', gen: R => {
        const r = R.int(1, 8), o = R.int(2, 12), x0 = R.int(1, 12), N = r + o, ans0 = F(r + x0, N + x0); if (ans0.d > 12) return null;
        const p = ans0.n, q = ans0.d, wrong = mul(F(p, q), N);
        return X(NX(x0, [{ v: isInt(wrong) && wrong.n - r > 0 && wrong.n - r !== x0 ? wrong.n - r : null, mis: 'calculo' }, { v: x0 + 1, mis: 'calculo' }, { v: p, mis: 'lectura' }, { v: q - p > 0 ? q - p : null, mis: 'lectura' }], { pos: true }), {
          q: `Una caja tiene ${r} fichas rojas y ${o} blancas. ¿Cuántas fichas rojas hay que AGREGAR para que la probabilidad de sacar una roja sea $${fr(ans0)}$?`,
          sol: { piden: 'Las fichas rojas que se agregan ($x$).', estrategia: 'Al agregar $x$ rojas, aumentan las rojas Y el total.', pasos: [[tx`\dfrac{${r} + x}{${N} + x} = ${fr(ans0)}`, 'favorables y total cambian'], [tx`${q}(${r} + x) = ${p}(${N} + x)`, 'productos cruzados'], [tx`${q * r} + ${q}x = ${p * N} + ${p}x \Rightarrow ${q - p}x = ${p * N - q * r}`, ''], [tx`x = ${x0}`, '']], res: String(x0), comp: `$\\dfrac{${r + x0}}{${N + x0}} = ${fr(ans0)}$ ✓.` },
          key: `b4${r},${o},${x0}`, sy: { e: `solve(Eq((${r}+x)/(${N}+x), Rational(${p},${q})), x)[0]` } });
      } },
      { d: 1, kind: 'concepto', tipo: 'Qué es (y qué no es) una probabilidad', gen: CV([
        R => { const bad = R.pick([['\\dfrac{5}{4}', 'mayor que 1'], ['-0{,}2', 'negativo'], ['1{,}3', 'mayor que 1'], ['\\dfrac{7}{6}', 'mayor que 1'], ['120\\,\\%', 'más del 100 %']]), good = ['0', '1', '\\dfrac{3}{7}', '0{,}25', '\\dfrac{1}{100}', '99\\,\\%'];
          return { q: '¿Cuál de estos valores NO puede ser la probabilidad de un evento?', ok: `$${bad[0]}$`, wr: pickN(R, good, 4).map(g => `$${g}$`), s: { piden: 'El valor imposible.', txt: `Una probabilidad está siempre entre 0 y 1 (entre 0 % y 100 %). $${bad[0]}$ es ${bad[1]}. El 0 (imposible) y el 1 (seguro) sí son posibles.`, res: bad[0] }, k: `b5a${bad[0]}` }; },
        R => { const q = R.int(3, 12), p = R.int(1, q - 1); if (gcd(p, q) !== 1) return null; return { q: `Si la probabilidad de que llueva mañana es $${fr(F(p, q))}$, ¿cuál es la probabilidad de que NO llueva?`, ok: `$${fr(F(q - p, q))}$`, wr: [{ t: `$${fr(F(q, p))}$`, mis: 'prob-complemento' }, { t: `$${fr(F(p, q))}$`, mis: 'prob-complemento' }, { t: `$${fr(F(q - p, p))}$`, mis: 'prob-casos' }, { t: `$${fr(F(1, q))}$`, mis: 'calculo' }], s: { piden: 'El complemento.', txt: `$P(\\text{no}) = 1 - ${fr(F(p, q))} = ${fr(F(q - p, q))}$.`, res: fr(F(q - p, q)) }, k: `b5b${p},${q}` }; },
        R => { const k = R.int(3, 7); return { q: `Una moneda normal se lanzó ${k} veces y salió cara las ${k}. ¿Cuál es la probabilidad de que en el siguiente lanzamiento salga cara?`, ok: '$\\dfrac{1}{2}$', wr: [{ t: 'Menos de $\\dfrac{1}{2}$, porque ya salieron muchas caras', mis: 'independencia' }, { t: 'Más de $\\dfrac{1}{2}$, porque está en racha', mis: 'independencia' }, { t: `$\\dfrac{1}{${2 ** (k + 1)}}$`, mis: 'independencia' }, '$0$'], s: { piden: 'La probabilidad de cara en UN lanzamiento.', txt: 'La moneda no tiene memoria: cada lanzamiento es independiente de los anteriores y tiene probabilidad $\\dfrac{1}{2}$ de cara.', res: tx`\dfrac{1}{2}` }, k: `b5c${k}` }; }
      ]) },
      { d: 2, kind: 'problema', tipo: 'Probabilidad con áreas (dardos)', micro: 'prob', gen: R => {
        if (R.int(0, 1) === 0) {
          const m = R.int(3, 5), n = R.int(3, 6), tot = m * n, s = R.int(1, tot - 1), cells = shuf(R, Array.from({ length: tot }, (_, z) => z)).slice(0, s), ans = F(s, tot), pts = {}, poly = [];
          for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const z = i * n + j; pts['_' + z + 'a'] = [j, i]; pts['_' + z + 'b'] = [j + 1, i]; pts['_' + z + 'c'] = [j + 1, i + 1]; pts['_' + z + 'd'] = [j, i + 1]; poly.push({ p: ['a', 'b', 'c', 'd'].map(c => '_' + z + c), fill: cells.includes(z) }); }
          return X(NX(ans, [{ v: F(s, tot - s), mis: 'prob-casos' }, { v: F(tot - s, tot), mis: 'prob-complemento' }, { v: F(s, m + n), mis: 'calculo' }, { v: F(1, s), mis: 'lectura' }], { pos: true, max: 1 }), {
            q: `Un dardo cae al azar dentro del tablero rectangular de la figura, formado por cuadrados iguales. ¿Cuál es la probabilidad de que caiga en una zona sombreada?`,
            fig: { kind: 'geo', pts, lab: false, poly, alt: `Tablero de ${m} por ${n} cuadrados iguales; ${s} de los ${tot} están sombreados` },
            sol: { piden: 'Área sombreada entre área total.', estrategia: 'Como los cuadrados son iguales, basta contarlos.', pasos: [[tx`\text{sombreados} = ${s},\quad \text{total} = ${m}\cdot ${n} = ${tot}`, ''], [tx`P = \dfrac{${s}}{${tot}} = ${fr(ans)}`, '']], res: fr(ans) },
            key: `b6a${m},${n},${cells.sort((a, b) => a - b).join(',')}`, sy: { e: `Rational(${s},${m}*${n})` } });
        }
        const r1 = R.int(1, 5), r2 = r1 + R.int(1, 6), ans = F(r1 * r1, r2 * r2), w = R.int(0, 1), a2 = w ? sub(F(1), ans) : ans;
        return X(NX(a2, [{ v: w ? F(r2 - r1, r2) : F(r1, r2), mis: 'area-k' }, { v: w ? ans : sub(F(1), ans), mis: 'prob-complemento' }, { v: F(r1 * r1, r2 * r2 - r1 * r1), mis: 'prob-casos' }, { v: F(r1, r2 - r1), mis: 'calculo' }], { pos: true, max: 1 }), {
          q: `Una diana está formada por dos círculos con el mismo centro, de radios ${r1} cm y ${r2} cm. Si un dardo cae al azar dentro de la diana, ¿cuál es la probabilidad de que caiga ${w ? 'en el anillo exterior (fuera del círculo pequeño)' : 'en el círculo pequeño'}?`,
          fig: { kind: 'geo', pts: { O: [0, 0], _a: [r2, 0], _b: [-r1 * 0.5, r1 * 0.866] }, lab: false, circ: [{ c: 'O', r: r2, fill: w ? true : false }, { c: 'O', r: r1, fill: w ? 'w' : true }], seg: [['O', '_a'], ['O', '_b', { d: true }]], txt: [[r2 * 1.06, 0.02 * r2, 'R', { anchor: 'start' }], [-r1 * 0.25 + r2 * 0.11, r1 * 0.433 + r2 * 0.02, 'r', { anchor: 'start' }], [0, -r2 * 1.3, `r = ${r1} cm,  R = ${r2} cm`, {}]], alt: `Dos círculos concéntricos de radios ${r1} y ${r2} centímetros; está sombreado ${w ? 'el anillo exterior' : 'el círculo pequeño'}` },
          sol: { piden: 'La fracción del área.', estrategia: 'Probabilidad $=$ área favorable entre área total; las áreas van con el CUADRADO del radio.', pasos: [[tx`\dfrac{\pi\cdot ${r1}^2}{\pi\cdot ${r2}^2} = \dfrac{${r1 * r1}}{${r2 * r2}}`, 'se cancela $\\pi$'], ...(w ? [[tx`1 - \dfrac{${r1 * r1}}{${r2 * r2}} = ${fr(a2)}`, 'el anillo es el resto']] : [[tx`= ${fr(a2)}`, '']])], res: fr(a2) },
          key: `b6b${r1},${r2},${w}`, sy: { e: w ? `1-(pi*${r1}**2)/(pi*${r2}**2)` : `(pi*${r1}**2)/(pi*${r2}**2)` } });
      } },
      { d: 1, kind: 'problema', tipo: 'Frecuencia esperada', micro: 'prob', gen: R => {
        const q = R.pick([2, 3, 4, 5, 6, 8, 10]), p = R.int(1, q - 1); if (gcd(p, q) !== 1) return null;
        const n = q * R.int(5, 40), ans = n * p / q, ctx = R.pick([`Un jugador encesta con probabilidad $${fr(F(p, q))}$. Si lanza ${n} veces, ¿cuántas canastas se espera que haga?`, `La probabilidad de que una pieza salga defectuosa es $${fr(F(p, q))}$. En un lote de ${n} piezas, ¿cuántas defectuosas se esperan?`, `Una ruleta cae en verde con probabilidad $${fr(F(p, q))}$. Si se gira ${n} veces, ¿cuántas veces se espera que caiga en verde?`]);
        return X(NX(ans, [{ v: n - ans, mis: 'prob-complemento' }, { v: n * q / p !== ans && Number.isInteger(n * q / p) ? n * q / p : null, mis: 'calculo' }, { v: F(n, q), mis: 'calculo' }, { v: n * p, mis: 'calculo' }], { pos: true }), {
          q: ctx,
          sol: { piden: 'La cantidad esperada.', estrategia: 'Número de repeticiones por la probabilidad.', pasos: [[tx`${n}\cdot ${fr(F(p, q))} = ${ans}`, '']], res: String(ans) },
          key: `b7${p},${q},${n}`, sy: { e: `${n}*Rational(${p},${q})` } });
      } },
      { d: 2, kind: 'concepto', tipo: '¿Cuál paso es incorrecto? (dos dados)', gen: R => {
        const s = R.int(4, 10), pairs = []; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b === s) pairs.push([a, b]);
        const un = pairs.filter(([a, b]) => a <= b); let bad = R.pick([null, 0, 1]); if (bad === 0 && un.length === pairs.length) bad = null;
        const favs = bad === 0 ? un : pairs, tot = bad === 1 ? 12 : 36;
        const steps = [tx`\text{favorables: } ${favs.map(([a, b]) => `(${a};\\ ${b})`).join(',\\ ')}`, tx`\text{posibles} = ${bad === 1 ? '6 + 6' : '6\\cdot 6'} = ${tot}`, tx`P = \dfrac{${favs.length}}{${tot}} = ${fr(F(favs.length, tot))}`];
        const why = bad == null ? 'Todo está bien: los pares ordenados favorables sobre los 36 resultados.' : bad === 0 ? `El paso 1 olvida pares: con dos dados el orden cuenta, así que también van ${pairs.filter(([a, b]) => a > b).map(([a, b]) => `$(${a};\\ ${b})$`).join(', ')}.` : 'El paso 2 suma en lugar de multiplicar: cada resultado del primer dado se combina con los 6 del segundo, $6\\cdot 6 = 36$.';
        return STEPERR(R, { intro: `Un estudiante calculó la probabilidad de que la suma de dos dados sea ${s}.`, steps, bad, mis: bad === 0 ? 'orden-casos' : bad === 1 ? 'conteo-suma' : null, why });
      } }
    ]
  };
  // =====================================================================================
  // NIVEL 2 · Problemas combinados tipo examen (varios temas en un mismo problema)
  // =====================================================================================
  Object.assign(MICRO, {
    combinado: { t: 'Resolver un problema combinado', tema: 'mt80', html: '1) Lee qué piden y nombra la incógnita. 2) Haz un dibujo o una tabla con los datos. 3) Escribe la ecuación (o el sistema) que une los datos. 4) Resuelve sin calculadora, con valores exactos. 5) Comprueba en el enunciado y descarta soluciones que no tengan sentido (longitudes negativas, por ejemplo).' }
  });
  C.mt80 = {
    objetivo: ['Combinar álgebra, geometría, trigonometría y porcentajes en un mismo problema', 'Plantear la ecuación a partir de un enunciado largo', 'Comprobar y descartar soluciones sin sentido'],
    teoria: BOARD({
      idea: '<p>En el examen, los problemas difíciles casi nunca piden un tema nuevo: juntan dos o tres temas que ya sabes. La dificultad está en PLANTEAR. Un buen dibujo y nombrar bien la incógnita resuelven la mitad.</p>',
      regla: tx`Método de cuatro pasos (Pólya): <b>comprender</b> (¿qué piden?, ¿qué datos hay?), <b>planear</b> (¿qué fórmula o ecuación los une?), <b>ejecutar</b> (resolver con valores exactos) y <b>revisar</b> (¿la respuesta tiene sentido?, ¿cumple el enunciado?). Si sale una ecuación cuadrática, revisa las DOS soluciones: muchas veces una no sirve.`,
      si: '<p>En los últimos ítems del examen de la EPN y en los problemas de varios pasos de la PAA: áreas que llevan a una cuadrática, alturas con dos ángulos, precios con descuento e IVA, edades, rectas que cortan parábolas o circunferencias, ganancias máximas.</p>',
      no: '<p>No empieces a operar sin saber qué piden. No mezcles unidades. No te quedes con una solución negativa si representa una longitud, una edad o una cantidad de objetos.</p>',
      porque: '<p>Un problema combinado es una cadena: cada eslabón es un tema que ya dominas. Si se rompe uno, el resultado sale mal; por eso conviene comprobar al final con los datos originales.</p>'
    }),
    ej: [[0, 1], [2, 2], [3, 3]],
    errores: ['Responder un valor intermedio (el ancho) cuando piden otro (la diagonal).', 'Aceptar una solución negativa para una longitud.', 'Aplicar descuento e IVA como si se sumaran los porcentajes.', 'Usar mal el ángulo de elevación al pasar de un punto de observación al otro.'],
    preguntas: [
      { d: 3, kind: 'pasos', tipo: 'Rectángulo: perímetro y área → diagonal', micro: 'combinado', gen: R => {
        const b = R.int(2, 12), a = b + R.int(1, 9), P = 2 * (a + b), A = a * b, w = R.int(0, 2), d2 = a * a + b * b;
        const ans = w === 0 ? { c: 1, r: d2 } : w === 1 ? a : a - b;
        const dis = w === 0 ? [{ v: a + b, mis: 'pitagoras' }, { v: d2, mis: 'calculo' }, { v: a, mis: 'lectura' }] : w === 1 ? [{ v: b, mis: 'lectura' }, { v: a + b, mis: 'lectura' }, { v: F(P, 4), mis: 'perim-area' }] : [{ v: a + b, mis: 'lectura' }, { v: a, mis: 'lectura' }, { v: b, mis: 'lectura' }];
        return X(NX(ans, dis, { pos: true }), {
          q: `Un terreno rectangular tiene un perímetro de ${P} m y un área de ${A} m². ¿${['Cuánto mide su diagonal, en m', 'Cuánto mide su lado mayor, en m', 'Cuántos metros más mide el largo que el ancho'][w]}?`,
          sol: { piden: ['La diagonal.', 'El lado mayor.', 'La diferencia entre largo y ancho.'][w], estrategia: 'Del perímetro sale la suma de los lados y del área, su producto: una cuadrática.', pasos: [[tx`x + y = ${P / 2},\quad x\,y = ${A}`, 'semiperímetro y área'], [tx`x(${P / 2} - x) = ${A} \Rightarrow x^2 - ${P / 2}x + ${A} = 0`, ''], [tx`(x - ${a})(x - ${b}) = 0 \Rightarrow \text{lados } ${a}\ \text{y}\ ${b}`, 'se factoriza'], [w === 0 ? tx`d = \sqrt{${a}^2 + ${b}^2} = \sqrt{${d2}} = ${TX(ans)}` : w === 1 ? tx`\text{lado mayor} = ${a}` : tx`${a} - ${b} = ${a - b}`, w === 0 ? 'Pitágoras' : '']], res: TX(ans) + tx`\ \mathrm{m}` },
          key: `n1${a},${b},${w}`, sy: { e: w === 0 ? `(lambda S: sqrt(S[0]**2+S[1]**2))(solve(Eq(x*(${P / 2}-x), ${A}), x))` : w === 1 ? `max(solve(Eq(x*(${P / 2}-x), ${A}), x))` : `(lambda S: abs(S[0]-S[1]))(solve(Eq(x*(${P / 2}-x), ${A}), x))` } });
      } },
      { d: 3, kind: 'pasos', tipo: 'Triángulo rectángulo con lados en función de x', micro: 'combinado', gen: R => {
        const [p, q, r] = R.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [20, 21, 29]]), k = R.int(1, p === 3 ? 4 : 1), x0 = p * k, d1 = (q - p) * k, d2 = (r - p) * k, w = R.int(0, 1);
        const A = x0 * (x0 + d1) / 2, Pm = x0 + (x0 + d1) + (x0 + d2), ans = w ? Pm : A;
        return X(NX(ans, w ? [{ v: A, mis: 'perim-area' }, { v: 3 * x0, mis: 'lectura' }, { v: x0, mis: 'lectura' }] : [{ v: 2 * A, mis: 'tri-mitad' }, { v: Pm, mis: 'perim-area' }, { v: x0, mis: 'lectura' }], { pos: true }), {
          q: `Los catetos de un triángulo rectángulo miden $x$ y $x + ${d1}$, y la hipotenusa mide $x + ${d2}$ (en cm). ¿Cuál es ${w ? 'su perímetro, en cm' : 'su área, en cm²'}?`,
          sol: { piden: w ? 'El perímetro.' : 'El área.', estrategia: 'Pitágoras da una ecuación en $x$; la solución negativa no sirve.', pasos: [[tx`x^2 + (x + ${d1})^2 = (x + ${d2})^2`, 'Pitágoras'], [tx`x^2 + ${2 * d1 - 2 * d2}x + ${d1 * d1 - d2 * d2} = 0`, 'se desarrolla y se simplifica'], [tx`x = ${x0}\quad (\text{la otra raíz no es positiva})`, 'se resuelve'], [w ? tx`P = ${x0} + ${x0 + d1} + ${x0 + d2} = ${Pm}` : tx`A = \dfrac{${x0}\cdot ${x0 + d1}}{2} = ${A}`, '']], res: String(ans) },
          key: `n2${x0},${d1},${d2},${w}`, sy: { e: w ? `(lambda s: s + (s+${d1}) + (s+${d2}))(max(solve(Eq(x**2+(x+${d1})**2,(x+${d2})**2),x)))` : `(lambda s: s*(s+${d1})/2)(max(solve(Eq(x**2+(x+${d1})**2,(x+${d2})**2),x)))` } });
      } },
      { d: 3, kind: 'pasos', tag: 'EPN', tipo: 'Altura con dos ángulos de elevación', micro: 'combinado', gen: R => {
        const d = 2 * R.int(2, 30), w = R.int(0, 1), h = { c: F(d, 2), r: 3 }, xN = F(d, 2);
        const ctx = R.pick(['un edificio', 'una torre', 'un árbol']);
        return X(NX(w ? xN : h, w ? [{ v: d, mis: 'lectura' }, { v: { c: F(d, 2), r: 3 }, mis: 'lectura' }, { v: F(d, 3), mis: 'notables' }] : [{ v: { c: F(d, 3), r: 3 }, mis: 'notables' }, { v: { c: d, r: 3 }, mis: 'calculo' }, { v: F(d, 2), mis: 'sohcahtoa' }]), {
          q: `Desde un punto $A$ del suelo se ve la parte más alta de ${ctx} con un ángulo de elevación de $30^\\circ$. Después de caminar ${d} m en línea recta hacia ${ctx}, el ángulo de elevación es $60^\\circ$. ¿${w ? `A qué distancia de la base de ${ctx} está el segundo punto, en m` : `Cuál es la altura de ${ctx}, en m`}?`,
          fig: { kind: 'geo', pts: { A: [0, 0], B: [2, 0], _P: [3, 0], T: [3, 1.732] }, lab: { A: 's', B: 's', T: 'n' }, seg: [['A', 'B', { l: d + ' m' }], ['B', '_P', { l: 'x' }], ['_P', 'T', { l: 'h' }], ['A', 'T', { d: true }], ['B', 'T', { d: true }]], ang: [{ v: 'A', a: 'B', b: 'T', l: '30°' }, { v: 'B', a: '_P', b: 'T', l: '60°' }, { v: '_P', a: 'B', b: 'T', right: true }], alt: `Dos puntos del suelo separados ${d} metros desde los que se ve la punta T con ángulos de 30 y 60 grados` },
          sol: { piden: w ? 'La distancia $x$ del segundo punto a la base.' : 'La altura $h$.', estrategia: 'Dos triángulos rectángulos con la misma altura: se escribe $h$ de dos formas con la tangente.', pasos: [[tx`h = x\tan 60^{\circ} = x\sqrt{3}`, 'desde el segundo punto'], [tx`h = (x + ${d})\tan 30^{\circ} = \dfrac{x + ${d}}{\sqrt{3}}`, 'desde el primer punto'], [tx`x\sqrt{3} = \dfrac{x + ${d}}{\sqrt{3}} \Rightarrow 3x = x + ${d} \Rightarrow x = ${fr(xN)}`, 'se igualan'], [w ? tx`x = ${fr(xN)}\ \mathrm{m}` : tx`h = ${fr(xN)}\sqrt{3} = ${TX(h)}\ \mathrm{m}`, '']], res: (w ? fr(xN) : TX(h)) + tx`\ \mathrm{m}` },
          key: `n3${d},${w}`, sy: { e: w ? `solve(Eq(x*tan(pi/3), (x+${d})*tan(pi/6)), x)[0]` : `solve(Eq(x*tan(pi/3), (x+${d})*tan(pi/6)), x)[0]*tan(pi/3)` } });
      } },
      { d: 3, kind: 'pasos', tipo: 'Precio con descuento e IVA', micro: 'combinado', gen: R => {
        const dsc = R.pick([10, 20, 25, 30, 40, 50]), stp = 2000 / gcd(2000, 100 - dsc), P0 = stp * R.int(1, Math.max(1, Math.floor(1000 / stp))), fin = F(P0 * (100 - dsc) * 115, 10000); if (!isInt(fin)) return null;
        const f = fin.n, w = R.int(0, 1);
        if (w === 0) return X(NX(P0, [{ v: F(f * (100 + dsc), 115), mis: 'pct-ida-vuelta' }, { v: F(f * 100, 115), mis: 'lectura' }, { v: F(f * 100, 100 + 15 - dsc), mis: 'pct-ida-vuelta' }, { v: F(f * (100 - 15 + dsc), 100), mis: 'pct-ida-vuelta' }], { pos: true, money: true }), {
          q: `Una tienda rebaja un ${dsc} % el precio de un artículo y luego cobra el IVA del 15 % sobre el precio rebajado. Si se pagan $${f}$ dólares, ¿cuál era el precio original, en dólares?`,
          sol: { piden: 'El precio original $x$.', estrategia: 'Los porcentajes sucesivos se MULTIPLICAN: rebajar es multiplicar por $1 - \\tfrac{d}{100}$ y el IVA, por $1{,}15$.', pasos: [[tx`x\cdot ${fr(F(100 - dsc, 100))}\cdot ${fr(F(115, 100))} = ${f}`, 'rebaja y luego IVA'], [tx`x\cdot ${fr(F((100 - dsc) * 115, 10000))} = ${f}`, ''], [tx`x = ${f}\cdot ${fr(F(10000, (100 - dsc) * 115))} = ${P0}`, '']], res: String(P0), comp: `$${P0}\\cdot ${fr(F(100 - dsc, 100))} = ${fr(F(P0 * (100 - dsc), 100))}$; con IVA: $${fr(F(P0 * (100 - dsc), 100))}\\cdot 1{,}15 = ${f}$ ✓.` },
          key: `n4a${P0},${dsc}`, sy: { e: `solve(Eq(x*Rational(${100 - dsc},100)*Rational(115,100), ${f}), x)[0]` } });
        return X(NX(f, [{ v: F(P0 * (100 - dsc + 15), 100), mis: 'pct-ida-vuelta' }, { v: F(P0 * (100 - dsc), 100), mis: 'lectura' }, { v: F(P0 * 115, 100), mis: 'lectura' }, { v: F(P0 * (100 - dsc) * 85, 10000), mis: 'calculo' }], { pos: true, money: true }), {
          q: `Un artículo cuesta ${P0} dólares. Se rebaja un ${dsc} % y luego se cobra el IVA del 15 % sobre el precio rebajado. ¿Cuánto se paga, en dólares?`,
          sol: { piden: 'El precio final.', estrategia: 'Rebaja y luego IVA: se multiplican los factores.', pasos: [[tx`${P0}\cdot ${fr(F(100 - dsc, 100))} = ${fr(F(P0 * (100 - dsc), 100))}`, 'precio rebajado'], [tx`${fr(F(P0 * (100 - dsc), 100))}\cdot ${fr(F(115, 100))} = ${f}`, 'con IVA']], res: String(f) },
          key: `n4b${P0},${dsc}`, sy: { e: `${P0}*Rational(${100 - dsc},100)*Rational(115,100)` } });
      } },
      { d: 3, kind: 'pasos', tipo: 'Edades y mezclas (sistemas)', micro: 'combinado', gen: R => {
        const w = R.int(0, 1);
        if (w === 0) {
          const B = R.int(4, 20), k = R.int(2, 3), n = R.int(2, 10), A = k * (B + n) - n; if (A <= B || A > 70) return null;
          const S = A + B;
          return X(NX(A, [{ v: B, mis: 'lectura' }, { v: k * B, mis: 'calculo' }, { v: A + n, mis: 'lectura' }, { v: S - k * B, mis: 'calculo' }], { pos: true }), {
            q: `La suma de las edades de Ana y Bruno es ${S} años. Dentro de ${n} años, Ana tendrá ${k === 2 ? 'el doble' : 'el triple'} de la edad que tenga Bruno. ¿Cuántos años tiene Ana ahora?`,
            sol: { piden: 'La edad actual de Ana ($a$).', estrategia: 'Dos incógnitas, dos ecuaciones: una de hoy y otra de dentro de ' + n + ' años.', pasos: [[tx`a + b = ${S}`, 'hoy'], [tx`a + ${n} = ${k}(b + ${n})`, `dentro de ${n} años`], [tx`(${S} - b) + ${n} = ${k}b + ${k * n} \Rightarrow b = ${B}`, 'sustitución'], [tx`a = ${S} - ${B} = ${A}`, '']], res: String(A), comp: `Dentro de ${n} años: Ana ${A + n} y Bruno ${B + n}; $${A + n} = ${k}\\cdot ${B + n}$ ✓.` },
            key: `n5a${A},${B},${n},${k}`, sy: { e: `solve([Eq(x+y,${S}), Eq(x+${n}, ${k}*(y+${n}))], [x, y])[x]` } });
        }
        const p1 = R.pick([2, 3, 4, 5]), p2 = p1 + R.int(2, 6), x1 = R.int(2, 12), x2 = R.int(2, 12), T_ = x1 + x2, V = p1 * x1 + p2 * x2;
        return X(NX(x2, [{ v: x1, mis: 'lectura' }, { v: F(V, p2), mis: 'calculo' }, { v: T_ - x1 + 1, mis: 'calculo' }, { v: F(V - p1 * T_, p2 + p1), mis: 'sistema-resta' }], { pos: true }), {
          q: `Se mezclan dos tipos de café: uno de ${p1} dólares el kilo y otro de ${p2} dólares el kilo. Se obtienen ${T_} kg de mezcla que valen ${V} dólares en total. ¿Cuántos kilos del café de ${p2} dólares se usaron?`,
          sol: { piden: `Los kilos del café de ${p2} dólares ($y$).`, estrategia: 'Una ecuación para los kilos y otra para el dinero.', pasos: [[tx`x + y = ${T_}`, 'kilos'], [tx`${p1}x + ${p2}y = ${V}`, 'dólares'], [tx`${p1}(${T_} - y) + ${p2}y = ${V} \Rightarrow ${p2 - p1}y = ${V - p1 * T_}`, 'sustitución'], [tx`y = ${x2}`, '']], res: String(x2) },
          key: `n5b${p1},${p2},${x1},${x2}`, sy: { e: `solve([Eq(x+y,${T_}), Eq(${p1}*x+${p2}*y, ${V})], [x, y])[y]` } });
      } },
      { d: 3, kind: 'problema', tag: 'EPN', tipo: 'Recta que corta a una parábola', micro: 'combinado', gen: R => {
        const r1 = R.int(-5, 3), r2 = r1 + R.int(1, 6), m = r1 + r2, b = -r1 * r2, w = R.int(0, 1);
        if (w === 0) { const d = r2 - r1, ans = { c: d, r: 1 + m * m };
          return X(NX(ans, [{ v: d, mis: 'lectura' }, { v: { c: 1, r: d * d + (r2 * r2 - r1 * r1) }, mis: 'calculo' }, { v: { c: d, r: 1 + m * m + 1 }, mis: 'calculo' }, { v: Math.abs(r2 * r2 - r1 * r1) || 2 * d, mis: 'lectura' }], { pos: true }), {
            q: `La recta $${LINE(F(m), F(b))}$ corta a la parábola $y = x^2$ en dos puntos $P$ y $Q$. ¿Cuál es la distancia $PQ$?`,
            fig: { kind: 'cart', x: [Math.min(-2, r1 - 1), Math.max(2, r2 + 1)], y: [-2, Math.max(r1 * r1, r2 * r2) + 2], grid: true, labStep: 2, curves: [{ f: 'par', a: 1, h: 0, k: 0 }], lines: [{ m, b }], pts: [{ p: [r1, r1 * r1], l: 'P' }, { p: [r2, r2 * r2], l: 'Q' }], alt: `Parábola y igual a x al cuadrado cortada por una recta en dos puntos P y Q` },
            sol: { piden: 'La distancia entre los puntos de corte.', estrategia: 'Igualar para hallar los cortes; luego la distancia entre puntos.', pasos: [[tx`x^2 = ${RHS(F(m), F(b))} \Rightarrow ${M.poly([1, -m, -b])} = 0`, 'se igualan'], [tx`(x ${pm(-r1)})(x ${pm(-r2)}) = 0 \Rightarrow x = ${r1},\ x = ${r2}`, ''], [tx`P${ptT(r1, r1 * r1)},\quad Q${ptT(r2, r2 * r2)}`, '$y = x^2$'], [tx`PQ = \sqrt{${d}^2 + ${r2 * r2 - r1 * r1 < 0 ? `(${r2 * r2 - r1 * r1})` : r2 * r2 - r1 * r1}^2} = ${TX(ans)}`, 'distancia']], res: TX(ans) },
            key: `n6a${r1},${r2}`, sy: { e: `(lambda S: Point(S[0], S[0]**2).distance(Point(S[1], S[1]**2)))(sorted(solve(Eq(x**2, ${m}*x + (${b})), x)))` } }); }
        const Mx = F(r1 + r2, 2), My = F(r1 * r1 + r2 * r2, 2);
        return X(NP([Mx, My], [{ v: [Mx, mul(Mx, Mx)], mis: 'lectura' }, { v: [F(r1 + r2), F(r1 * r1 + r2 * r2)], mis: 'calculo' }, { v: [My, Mx], mis: 'orden' }]), {
          q: `La recta $${LINE(F(m), F(b))}$ corta a la parábola $y = x^2$ en los puntos $P$ y $Q$. ¿Cuál es el punto medio del segmento $PQ$?`,
          sol: { piden: 'El punto medio de $PQ$.', estrategia: 'Hallar los cortes y promediar coordenadas.', pasos: [[tx`${M.poly([1, -m, -b])} = 0 \Rightarrow x = ${r1},\ x = ${r2}`, 'se igualan'], [tx`P${ptT(r1, r1 * r1)},\quad Q${ptT(r2, r2 * r2)}`, ''], [tx`M = ${ptT(Mx, My)}`, 'promedios']], res: ptT(Mx, My) },
          key: `n6b${r1},${r2}`, sy: { e: `(lambda S: Tuple((S[0]+S[1])/2, (S[0]**2+S[1]**2)/2))(solve(Eq(x**2, ${m}*x + (${b})), x))` } });
      } },
      { d: 3, kind: 'problema', tag: 'EPN', tipo: 'Cuerda de una circunferencia', micro: 'combinado', gen: R => {
        const r = R.int(3, 10), c = R.int(1, r - 1), h = R.int(-4, 4), k = R.int(-4, 4), ans = { c: 2, r: r * r - c * c }, vert = R.int(0, 1) === 1;
        return X(NX(ans, [{ v: { c: 1, r: r * r - c * c }, mis: 'lectura' }, { v: 2 * (r - c), mis: 'calculo' }, { v: { c: 2, r: r * r + c * c }, mis: 'pitagoras' }, { v: 2 * r, mis: 'lectura' }], { pos: true }), {
          q: `¿Cuánto mide la cuerda que la recta $${vert ? 'x' : 'y'} = ${(vert ? h : k) + c}$ determina en la circunferencia $${CIRC(h, k, r * r)}$?`,
          fig: circFig(h, k, r, { lines: [vert ? { vx: h + c } : { m: 0, b: k + c }], alt: `Circunferencia de centro (${h}; ${k}) y radio ${r} cortada por una recta ${vert ? 'vertical' : 'horizontal'}` }),
          sol: { piden: 'La longitud de la cuerda.', estrategia: 'La distancia del centro a la recta, el radio y media cuerda forman un triángulo rectángulo.', pasos: [[tx`\text{distancia del centro a la recta} = ${c}`, ''], [tx`\text{media cuerda} = \sqrt{${r}^2 - ${c}^2} = ${TX({ c: 1, r: r * r - c * c })}`, 'Pitágoras'], [tx`\text{cuerda} = ${TX(ans)}`, 'el doble']], res: TX(ans) },
          key: `n7${r},${c},${h},${k},${vert}`, sy: { e: vert ? `(lambda S: abs(S[0]-S[1]))(solve(Eq((${c})**2 + (y-(${k}))**2, ${r * r}), y))` : `(lambda S: abs(S[0]-S[1]))(solve(Eq((x-(${h}))**2 + (${c})**2, ${r * r}), x))` } });
      } },
      { d: 3, kind: 'pasos', tipo: 'Ingreso máximo (modelo cuadrático)', micro: 'combinado', gen: R => {
        const p0 = R.int(5, 20), k = R.int(2, 10), x0 = R.int(1, 15), q0 = k * (2 * x0 + p0), best = p0 + x0, Rmax = best * (q0 - k * x0), w = R.int(0, 1);
        return X(NX(w ? Rmax : best, w ? [{ v: p0 * q0, mis: 'lectura' }, { v: best * q0, mis: 'calculo' }, { v: Rmax + k, mis: 'calculo' }] : [{ v: p0, mis: 'lectura' }, { v: x0, mis: 'lectura' }, { v: p0 + 2 * x0, mis: 'calculo' }], { pos: true }), {
          q: `Un cine cobra ${p0} dólares por entrada y vende ${q0} entradas por función. Por cada dólar que sube el precio, vende ${k} entradas menos. ¿${w ? 'Cuál es el ingreso máximo por función, en dólares' : 'Qué precio, en dólares, da el mayor ingreso'}?`,
          sol: { piden: w ? 'El ingreso máximo.' : 'El precio que maximiza el ingreso.', estrategia: 'Ingreso = precio por cantidad; es una parábola que abre hacia abajo: el máximo está en el vértice.', pasos: [[tx`I(x) = (${p0} + x)(${q0} - ${k}x)`, '$x$: dólares que sube'], [tx`\text{raíces: } x = -${p0},\ x = ${q0 / k}`, ''], [tx`x_v = \dfrac{-${p0} + ${q0 / k}}{2} = ${x0}`, 'el vértice está en el punto medio de las raíces'], [w ? tx`I(${x0}) = ${best}\cdot ${q0 - k * x0} = ${Rmax}` : tx`\text{precio} = ${p0} + ${x0} = ${best}`, '']], res: String(w ? Rmax : best) },
          key: `n8${p0},${k},${x0},${w}`, sy: { e: w ? `(lambda f: f.subs(x, solve(diff(f,x),x)[0]))((${p0}+x)*(${q0}-${k}*x))` : `${p0}+solve(diff((${p0}+x)*(${q0}-${k}*x),x),x)[0]` } });
      } },
      { d: 2, kind: 'concepto', tipo: '¿Cuál es el planteamiento correcto?', gen: R => {
        const a = R.int(2, 9), b = R.int(10, 60), c = R.int(2, 6);
        const S = [
          [`El largo de un rectángulo mide ${a} cm más que el ancho $x$ y su área es ${b} cm².`, tx`x(x + ${a}) = ${b}`, [[tx`2x + 2(x + ${a}) = ${b}`, 'perim-area'], [tx`x + (x + ${a}) = ${b}`, 'perim-area'], [tx`x(x - ${a}) = ${b}`, 'lectura'], [tx`x^2 + ${a} = ${b}`, 'calculo'], [tx`\dfrac{x(x + ${a})}{2} = ${b}`, 'tri-mitad']]],
          [`La suma de un número $x$ y su cuadrado es ${b}.`, tx`x + x^2 = ${b}`, [[tx`(x + x)^2 = ${b}`, 'lectura'], [tx`2x = ${b}`, 'lectura'], [tx`x^2 = ${b} + x`, 'transponer'], [tx`x\cdot x^2 = ${b}`, 'lectura']]],
          [`Un número $x$ aumentado en su ${c === 2 ? 'mitad' : c === 3 ? 'tercera parte' : c === 4 ? 'cuarta parte' : 'quinta parte'} da ${b}.`, tx`x + \dfrac{x}{${c}} = ${b}`, [[tx`\dfrac{x + ${b}}{${c}} = x`, 'lectura'], [tx`x + ${c}x = ${b}`, 'lectura'], [tx`\dfrac{x}{${c}} = ${b}`, 'lectura'], [tx`x - \dfrac{x}{${c}} = ${b}`, 'transponer']]],
          [`Un precio $x$ con un aumento del ${a * 5} % es ${b * 10} dólares.`, tx`x\left(1 + \dfrac{${a * 5}}{100}\right) = ${b * 10}`, [[tx`x + ${a * 5} = ${b * 10}`, 'proporcion-aditiva'], [tx`\dfrac{${a * 5}}{100}x = ${b * 10}`, 'pct-base'], [tx`${b * 10}\left(1 - \dfrac{${a * 5}}{100}\right) = x`, 'pct-ida-vuelta'], [tx`x\left(1 - \dfrac{${a * 5}}{100}\right) = ${b * 10}`, 'signo-sust']]],
          [`La hipotenusa de un triángulo rectángulo mide ${a + 10} cm y un cateto mide ${c} cm más que el otro, $x$.`, tx`x^2 + (x + ${c})^2 = ${(a + 10) ** 2}`, [[tx`x + (x + ${c}) = ${a + 10}`, 'pitagoras'], [tx`x^2 + x^2 + ${c * c} = ${(a + 10) ** 2}`, 'binom2'], [tx`x^2 + (x + ${c})^2 = ${a + 10}`, 'pitagoras'], [tx`(x + ${c})^2 - x^2 = ${(a + 10) ** 2}`, 'pitagoras']]]
        ];
        const [txt, ok, wr] = R.pick(S);
        return X(EX(R, ok, wr.map(([t, mis]) => ({ t, mis }))), {
          q: `${txt} ¿Qué ecuación representa la situación?`, kind: 'concepto',
          sol: { piden: 'La ecuación que traduce el enunciado.', txt: `Se traduce cada frase: la ecuación correcta es $${ok}$. Las otras confunden área con perímetro, suman en lugar de multiplicar o cambian un signo.`, res: ok }, key: `n9${S.findIndex(s => s[0] === txt)},${a},${b},${c}` });
      } }
    ]
  };

  // =====================================================================================
  // Armar la materia a partir del temario (temario-mat.js manda: qué subtemas hay, en qué orden y con qué etiqueta)
  // =====================================================================================
  // Cada plantilla se envuelve para completar lo que falte: pistas progresivas (idea → planteamiento → paso clave)
  // a partir de la solución, y la versión de cuadrícula (PAA) cuando la respuesta es un número que cabe en 4 columnas.
  const rowTxt = r => String(Array.isArray(r) ? r[0] : r).replace(/&/g, '');
  const rowsOf = so => { const P = so.pasos || []; return P.length && Array.isArray(P[0]) && Array.isArray(P[0][0]) ? [].concat(...P) : P; };
  function gridRep(a) {
    if (!a || a.t !== 'num' || a.v == null || a.v.r || a.v.pi) return null;
    const f = F(a.v); if (f.n < 0) return null;
    const v = f.n / f.d, fs = f.d === 1 ? String(f.n) : f.n + '/' + f.d;
    let ds = null; if (M.terminating(f)) { ds = String(+v.toFixed(6)); if (ds.startsWith('0.')) ds = ds.slice(1); }
    const s = [fs, ds].filter(x => x && x.length <= 4);
    if (!s.length && v < 10) return { v, s: v < 1 ? '.' + String(Math.round(v * 1000)).padStart(3, '0') : v.toFixed(2), approx: true };
    return s.length ? { v, s: s[0], alt: s[1] && s[1] !== s[0] ? s[1] : null } : null;
  }
  function wrap(p, nopt, grid) {
    const gen = p.gen;
    return Object.assign({}, p, { nopt, gen: R => {
      const out = gen(R); if (!out) return null;
      const so = out.sol;
      // Explicación en formato 2 (mat-expl.js): idea = método; planteamiento y paso clave = los dos primeros pasos.
      if (!out.h && so && so.v === 2) {
        const P = (so.pasos || []).map(p => ({ t: String(p.t).replace(/\[\[[a-z0-9-]+\|?([^\]]*)\]\]/g, '$1') }));
        out.h = ['Idea: ' + ((so.metodo && so.metodo.t) || 'Vuelve a la regla de la clase de este subtema.'), P[0] ? 'Planteamiento: ' + P[0].t : 'Escribe con símbolos lo que dice el enunciado.', P[1] ? 'Paso clave: ' + P[1].t : 'Revisa la regla de la clase de este subtema.'];
      }
      if (!out.h && so && typeof so === 'object') {
        const P = rowsOf(so);
        out.h = ['Idea: ' + (so.estrategia || 'Vuelve a la regla de la clase de este subtema.'), P[0] ? 'Planteamiento: $' + rowTxt(P[0]) + '$' : 'Escribe con símbolos lo que dice el enunciado.', P[1] ? 'Paso clave: $' + rowTxt(P[1]) + '$' : 'Comprueba tu resultado en el enunciado original.'];
      }
      if (!out.h) out.h = ['Idea: vuelve a la regla de la clase de este subtema.', 'Descarta las opciones que contradicen esa regla.', 'Si dudas entre dos, prueba cada una con un número sencillo.'];
      if (!out.kind) out.kind = p.kind || (out.ans ? 'problema' : 'concepto');
      if (grid) out.grid = gridRep(out.ans);
      return out;
    } });
  }
  const ACT = T.activar || {};
  const TAGS = { EPN: ['EPN'], PAA: ['PAA'], AMBOS: ['EPN', 'PAA'] };
  const SH = T.compartidoConFisica || {};
  const topics = [], niveles = [];
  T.niveles.forEach(nv => {
    const ids = [];
    nv.temas.forEach(tm => {
      const c = C[tm.id], nopt = (T.opcionesPorEstilo || {})[tm.etiqueta] || 4;
      const pre = c ? c.preguntas.filter(p => !p.act || ACT[p.act]) : [];
      const main = pre.map(p => wrap(p, nopt, false));
      // Versiones que solo usan los simulacros PAA: 5 opciones (A–E) y respuesta en cuadrícula.
      const hid = [];
      pre.forEach((p, i) => {
        if ((p.tag || tm.etiqueta) === 'EPN') return;                  // la plantilla puede tener su propia etiqueta
        const id = tm.id + '-' + (i + 1);
        hid.push(Object.assign(wrap(p, 5, false), { id: id + 'p', hidden: true, of: id, grid: false }));
        if (p.kind !== 'concepto' && p.grid !== false) hid.push(Object.assign(wrap(p, 5, true), { id: id + 'g', hidden: true, of: id, grid: true }));
      });
      const equiv = [];
      if (SH.ambos && SH.ambos[tm.id]) equiv.push({ sid: 'fis', tid: SH.ambos[tm.id] });
      topics.push({
        id: tm.id, codigo: tm.codigo, title: tm.titulo, minutes: tm.minutos, prereq: (tm.prereq || []).slice(), equiv,
        etiqueta: nv.base ? 'AMBOS' : tm.etiqueta, notaEtiqueta: tm.notaEtiqueta || '', base: !!nv.base, nivel: nv.id, tags: nv.base ? ['Nivel 0', 'EPN', 'PAA'] : TAGS[tm.etiqueta] || ['EPN', 'PAA'],
        objetivo: c ? c.objetivo : [], teoria: c ? c.teoria : '', ejemplo: '', ej: c ? c.ej || [] : [], errores: c ? c.errores : [],
        preguntas: main.concat(hid), pending: !c || !main.length
      });
      ids.push(tm.id);
    });
    niveles.push({ id: nv.id, name: nv.nombre, desc: nv.desc || '', topics: ids, base: !!nv.base });
  });
  window.RUMBO_SUBJECTS = window.RUMBO_SUBJECTS || [];
  window.RUMBO_SUBJECTS.push({
    id: 'mat', name: 'Matemática', short: 'MAT', color: 'mat', weight: 0.4, tags: ['EPN', 'USFQ'],
    desc: 'Prioritaria: habilitante en la EPN (razonamiento algebraico, geométrico y trigonométrico) y la sección de razonamiento matemático de la PAA de la USFQ. Todo sin calculadora.',
    why: 'Matemática es la materia prioritaria: habilitante en la EPN y la mitad de la PAA',
    fisMode: true, niveles, topics, temario: T, MIS, ERR: {}, MICRO
  });
})();
