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
  // \ce sin el grupo {…} que lo envuelve: así una ecuación larga puede pasar de renglón después de una flecha o un «+».
  const CEQ = ctx => {
    const r = ctx.macros.get('\\ce')(ctx);
    let d = 0;
    for (let i = 0; i < r.length; i++) {
      if (r[i] === '\\') i++;
      else if (r[i] === '{') d++;
      else if (r[i] === '}' && --d === 0) return i === r.length - 1 ? r.slice(1, -1) : r;
    }
    return r;
  };
  const KOPT = display => ({ displayMode: !!display, throwOnError: false, macros: Object.assign({}, MACROS, { '\\ceq': CEQ }), strict: 'ignore', output: 'htmlAndMathml', trust: TRUST });
  // Aire entre renglones. KaTeX (como LaTeX) deja las fracciones de un renglón pegadas a las del siguiente: solo separa
  // bien los renglones bajitos. Aquí se mide cada renglón y, si entre dos queda menos de AIRE em, se agrega lo que falta
  // con «\\[…em]». Los renglones de puros números o letras no cambian. Vale para aligned, cases, array, matrices…
  const AIRE = 0.55, AIRE_RAYA = 0.32;   // entre renglones · entre un renglón y la raya (\hline) de una tabla
  const DISP = /^(aligned|alignedat|gathered|split|align|align\*|gather|gather\*|dcases|rcases)$/, FILAS = /^(array|cases|[pbvBV]?matrix|smallmatrix|subarray)$/;
  const ALTO = /\\(?:[dtc]?frac|uf\b|[dt]?binom|sum|int|prod|lim|begin|left|[bB]igg?|sqrt|under|over|sub|htmlData|boxed|ce\b|un\b|raisebox|text|mathrm)|[\^_]/;
  const medidas = new Map();
  function medir(fila, disp) {
    const k = (disp ? 'D' : 'T') + fila;
    if (medidas.has(k)) return medidas.get(k);
    let h = 0, d = 0;
    try { window.katex.__renderToDomTree((disp ? '\\displaystyle ' : '\\textstyle ') + fila, KOPT(false)).children.forEach(function ver(n) { if (n.classes && n.classes.includes('base')) { h = Math.max(h, n.height); d = Math.max(d, n.depth); } else if (n.classes && n.children) n.children.forEach(ver); }); } catch (e) { /* sin medida: se deja como estaba */ }
    if (medidas.size > 4000) medidas.clear();
    const v = [h, d]; medidas.set(k, v); return v;
  }
  function aire(src) {
    if (!src.includes('\\begin{') || !window.katex.__renderToDomTree) return src;
    let out = '', i = 0;
    while (i < src.length) {
      const a = src.indexOf('\\begin{', i); if (a < 0) break;
      const nom = src.slice(a + 7, src.indexOf('}', a)), ini = a + 8 + nom.length, re = /\\(?:begin|end)\{[^}]*\}/g;
      let n = 1, m; re.lastIndex = ini;
      while (n && (m = re.exec(src))) n += m[0][1] === 'b' ? 1 : -1;
      if (n) break;   // \begin sin \end: que KaTeX muestre el error
      const cuerpo = aire(src.slice(ini, m.index));
      out += src.slice(i, ini) + (DISP.test(nom) || FILAS.test(nom) ? separar(nom, cuerpo) : cuerpo) + m[0];
      i = re.lastIndex;
    }
    return out + src.slice(i);
  }
  function separar(nom, s) {
    // Columnas de array («{r|l}») o alignedat («{2}»): van antes del primer renglón.
    const cab = (/^(array|alignedat|subarray)$/.test(nom) && (s.match(/^\s*(?:\[[^\]]*\])?\s*\{(?:[^{}]|\{[^{}]*\})*\}/) || [''])[0]) || '';
    s = s.slice(cab.length);
    // Renglones: «\\\\» fuera de llaves y de otros entornos, con su separación escrita a mano si la trae.
    const filas = [], gaps = []; let n = 0, e = 0, k = 0;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (c === '\\') {
        if (s[i + 1] === '\\' && !n && !e) { const g = s.slice(i + 2).match(/^\s*\[\s*(-?[\d.]+)\s*(em|pt)\s*\]/); filas.push(s.slice(k, i)); gaps.push(g ? +g[1] / (g[2] === 'pt' ? 10 : 1) : null); i += 1 + (g ? g[0].length : 0); k = i + 1; continue; }
        if (!n && !e && /^\\cr(?![A-Za-z])/.test(s.slice(i, i + 4))) { filas.push(s.slice(k, i)); gaps.push(null); i += 2; k = i + 1; continue; }   // «\cr» también cambia de renglón
        if (s.startsWith('begin{', i + 1)) e++; else if (s.startsWith('end{', i + 1)) e--;
        i++;
      } else if (c === '{') n++; else if (c === '}') n--;
    }
    if (!filas.length) return cab + s;
    filas.push(s.slice(k));
    const disp = DISP.test(nom), jot = disp && !/cases/.test(nom) ? 0.3 : 0, st = /cases/.test(nom) ? 1.2 : 1, sh = 0.84 * st, sd = 0.36 * st;
    const RAYA = /^\s*(?:\\h(?:dash)?line\s*)+/;
    const med = filas.map(f => { const t = f.replace(RAYA, '').replace(/(^|[^\\])&/g, '$1 '); return ALTO.test(t) ? medir(t, disp) : null; });   // null: renglón bajito, KaTeX ya lo separa bien
    let h = cab;
    filas.forEach((f, i) => {
      const [al, ba] = med[i] || [0.7, 0.2], raya = RAYA.exec(f);
      if (raya && al + AIRE_RAYA > sh) f = raya[0] + `\\rule{0pt}{${(al + AIRE_RAYA).toFixed(3)}em}` + f.slice(raya[0].length);
      h += f;
      if (i === filas.length - 1) return;
      const hay = Math.max(ba, sd) + jot, sig = med[i + 1] || [0.7, 0.2];
      const falta = RAYA.test(filas[i + 1]) ? ba + AIRE_RAYA - hay : !med[i] && !med[i + 1] ? 0 : AIRE - (hay - ba + Math.max(sig[0], sh) - sig[0]);
      const g = Math.max(falta > 0.02 ? Math.max(ba, sd) + falta - sd : 0, gaps[i] || 0) || gaps[i];
      h += '\\\\' + (g ? `[${(+g).toFixed(3)}em]` : '');
      if (!g && /^\s*\[/.test(filas[i + 1])) h += '{}';   // un «[» al empezar el renglón no es una separación
    });
    return h;
  }
  // Un paréntesis que encierra una fracción crece con ella: (20 m/s)². Los pares y los intervalos se quedan como están.
  function crecer(src) {
    if (!/\([^()]*\\(?:uf|d?frac)\{/.test(src)) return src;
    let out = '';
    for (let i = 0; i < src.length; i++) {
      if (src[i] === '(' && !/\\(?:left|[bB]igg?l?)$/.test(src.slice(0, i))) {
        let j = i, p = 0, k = 0;
        for (; j < src.length; j++) { const c = src[j]; if (c === '(') p++; else if (c === ')') { if (!--p) break; } else if (c === '{') k++; else if (c === '}' && --k < 0) break; }
        const x = src.slice(i + 1, j);
        if (src[j] === ')' && !p && !k && /\\(?:uf|d?frac)\{/.test(x) && !/&|\\\\|\\cr|[[\]]|,\\ |\\(?:left|right|begin|ce)/.test(x)) { out += '\\mathopen{}\\left(' + crecer(x) + '\\right)'; i = j; continue; }
      }
      out += src[i];
    }
    return out;
  }
  // Fórmula dentro de un texto: KaTeX la deja partirse después de cualquier «+», «÷» o «=». Aquí los trozos se agrupan
  // para que, si no cabe en el renglón, se parta después de una igualdad o de una flecha («x = 14 ÷ 5 =» / «14/5»).
  // Las que tienen un solo «=» y las ecuaciones químicas pasan enteras al renglón siguiente mientras quepan en él.
  const BASE = '<span class="base">', FIN = '</span></span></span></span>';   // cierres de: trozo, grupo, katex-html y katex
  function agrupar(h, entera) {
    h = h.replace(/<span class="base"><span class="strut" style="height:0em;"><\/span><span class="mord"><\/span><\/span>(?=<\/span><\/span>$)/, '');
    const a = h.indexOf(BASE);
    if (a < 0) return h;
    const G = [''];
    let n = 0;
    h.slice(a, -14).split(BASE).slice(1).forEach(t => {
      G[G.length - 1] += BASE + t;
      const r = t.lastIndexOf('<span class="mrel');
      if (r > t.lastIndexOf('<span class="mbin') && !/[↑↓]<\/span>/.test(t.slice(r))) { n++; G.push(''); }
    });
    if (G.length > 1 && !G[G.length - 1]) G.pop();
    h = h.slice(0, a) + G.map(g => `<span class="kx-u">${g}</span>`).join('') + '</span></span>';
    return entera || n < 2 ? h.replace('<span class="katex">', '<span class="katex kx-u">') : h;
  }
  function km(src, display) {
    // En los simulacros PAA los decimales van con punto (como en su cuadrícula) y las coordenadas con coma.
    if (L.dot) src = src.replace(/\{,\}/g, '.').replace(/;\\ /g, ',\\ ');
    const k = (display ? 'D' : 'I') + src;
    if (cache.has(k)) return cache.get(k);
    let h;
    src = crecer(src);
    // Subíndices que son palabras (neta, máx, total…) van en letra recta, como en los libros.
    src = src.replace(/_\{([a-záéíóúñ]{2,})\}/g, (m, w) => /^[xyz]+$/.test(w) ? m : `_{\\text{${w}}}`);
    if (!window.katex) {
      if (!warned) { warned = true; console.warn('Rumbo: falta katex.min.js en index.html; las fórmulas se ven como texto.'); }
      h = `<code class="tex-raw">${esc(src)}</code>`;
    } else {
      try {
        let t = aire(src).replace(/(^|[^_^{\\])\\ce(?=\{)/g, '$1\\ceq');
        if (!display && t.length > 30) t = t.replace(/,\\ |\\qquad |\^\{?\d+\}?\\,(?=\d[spdf])/g, m => m + '\\allowbreak ');   // una lista o una configuración electrónica larga pasa de renglón entre sus partes
        h = window.katex.renderToString(t, KOPT(display))
          .replace(/(<annotation[^>]*>)[\s\S]*?(?=<\/annotation>)/, (m, x) => x + esc(src))   // al copiar o leer en voz alta: la fórmula original
          .replace(/<span class="mord mathnormal" style="margin-right:0.0785em;color:transparent;">X<\/span>/g, '');   // X invisible de mhchem: ensanchaba el renglón
        if (!display) h = agrupar(h, /^\s*\\ce\{/.test(src));
      }
      catch (e) { h = `<code class="tex-raw">${esc(src)}</code>`; }
    }
    if (cache.size > 4000) cache.clear();
    cache.set(k, h); return h;
  }
  L.km = km;
  L.MACROS = MACROS;
  // El navegador puede dejar solo en otro renglón el punto que sigue a una fórmula (o el paréntesis que la abre).
  // Por eso esos signos se meten dentro del último (o primer) trozo de la fórmula, que nunca se parte.
  function pegar(h, antes, despues) {
    const a = h.indexOf(BASE);
    if (a < 0 || !h.endsWith(FIN)) return antes + h + despues;
    const sig = t => t && `<span class="kx-s">${t}</span>`, cuerpo = h.slice(a + BASE.length, -FIN.length);
    return h.slice(0, a) + BASE + sig(antes) + (despues ? cuerpo.replace(/<span class="mspace"[^>]*><\/span>$/, '') : cuerpo) + sig(despues) + FIN;
  }
  // Texto con $...$ y $$...$$. Con html = true, el texto fuera de las fórmulas es HTML (lecciones).
  L.tex = (s, html) => {
    const P = String(s == null ? '' : s).split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/), enLinea = i => /^\$[^$]+\$$/.test(P[i] || '');
    const pre = [], pos = [];
    P.forEach((part, i) => {
      if (!enLinea(i)) return;
      const d = /^[.,;:?!)\]»”]+/.exec(P[i + 1] || ''), a = /[(\[¿¡«“]+$/.exec(P[i - 1] || '');
      if (d) { pos[i] = d[0]; P[i + 1] = P[i + 1].slice(d[0].length); }
      if (a) { pre[i] = a[0]; P[i - 1] = P[i - 1].slice(0, -a[0].length); }
    });
    return P.map((part, i) => {
      if (/^\$\$[\s\S]+\$\$$/.test(part)) return `<span class="tex-d">${km(part.slice(2, -2), true)}</span>`;
      if (enLinea(i)) {
        const f = part.includes('\\text{') ? frase(part.slice(1, -1), 14) : null;
        if (f != null) return L.tex((pre[i] || '') + f + (pos[i] || ''));
        const h = km(part.slice(1, -1), false); return pre[i] || pos[i] ? pegar(h, pre[i] || '', pos[i] || '') : h;
      }
      if (L.dot) part = part.replace(/(\d),(\d)/g, '$1.$2');
      return html ? part : esc(part);
    }).join('');
  };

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
  // Trozos de un renglón: [es texto, contenido]. Solo cuentan los \text{…} que no están dentro de otra llave.
  function trozos(line) {
    const out = [];
    let d = 0, ini = 0, i = 0;
    const corta = (n, t) => { if (n > ini) out.push([t, line.slice(ini, n)]); ini = n; };
    while (i < line.length) {
      if (d === 0 && line.startsWith('\\text{', i)) {
        corta(i, false); i += 5; ini = i + 1;
        let k = 0;
        do { if (line[i] === '\\') i++; else if (line[i] === '{') k++; else if (line[i] === '}') k--; i++; } while (k && i < line.length);
        corta(i - 1, true); ini = i; continue;
      }
      if (line[i] === '\\') i++; else if (line[i] === '{') d++; else if (line[i] === '}') d--;
      i++;
    }
    corta(i, false);
    return out;
  }
  // Un renglón que es una frase («Tipo: sal binaria…») se escribe como texto normal, que sí pasa de línea en el celular.
  // Devuelve el texto con sus $fórmulas$, o null si el renglón es una ecuación. min = letras de texto para contar como frase.
  function frase(line, min) {
    if (line.includes('$') || /[&~]|\\begin/.test(line)) return null;
    const T = trozos(line), largo = T.reduce((n, [t, x]) => n + (t ? x.length : 0), 0);
    if (!largo || (min ? largo < min : largo < 24 && amp(line)[0] !== '&') || T.some(([t, x]) => t && /[\\{}]/.test(x.replace(/\\[%#_]|\{,\}/g, '')))) return null;
    return T.map(([t, x]) => {
      if (t) return x.replace(/\\([%#_])/g, '$1').replace(/\{,\}/g, ',');
      const m = /^((?:\\[ ,;:]|\\q?quad(?![a-z])|\s)*)([\s\S]*?)((?:\\[ ,;:]|\\q?quad(?![a-z])|\s)*)$/.exec(x);
      return (m[1] ? ' ' : '') + (m[2] ? `$${m[2]}$` : '') + (m[3] ? ' ' : '');
    }).join('').replace(/ +/g, ' ').trim();
  }
  const renglones = b => b.flatMap(x => {
    const out = ['']; let env = 0;
    String(x).split(/(\\\\|\\begin\{|\\end\{)/).forEach(t => {
      if (t === '\\begin{') env++; else if (t === '\\end{') env--;
      if (t === '\\\\' && !env) out.push(''); else out[out.length - 1] += t;
    });
    return out;
  });
  // Un bloque de pasos: las ecuaciones seguidas van alineadas en su «=»; las frases y las tablas, en su propio renglón.
  L.pasos = b => {
    let h = '', ecs = [];
    const sale = () => {
      if (!ecs.length) return;
      const am = ecs.map(amp), libre = am.some(l => l[0] === '&') && !ecs.some(l => l.includes('&'));
      h += `<div class="tex-d">${km('\\begin{aligned}' + (libre ? ecs.map(l => '&' + l) : am).join('\\\\') + '\\end{aligned}', true)}</div>`;
      ecs = [];
    };
    renglones(b).forEach(l => {
      const f = frase(l), tabla = /^\s*\\begin\{array\}[\s\S]*\\end\{array\}\s*$/.test(l);
      if (f == null && !tabla) { ecs.push(l); return; }
      sale();
      h += tabla ? `<div class="tex-d">${km(l, true)}</div>` : `<p class="sol-p">${L.tex(f)}</p>`;
    });
    sale();
    return h;
  };
  // Resultado en su recuadro; si es una frase larga, el recuadro es de texto y pasa de línea.
  L.caja = res => {
    const f = String(res).length > 40 ? frase(String(res)) : null;
    return f == null ? `<div class="tex-d sol-res">${km('\\boxed{' + res + '}', true)}</div>` : `<div class="sol-res"><span class="sol-caja">${L.tex(f)}</span></div>`;
  };
  L.sol = s => {
    // Química: solución tipo pizarra propia (datos, ecuación balanceada, masas molares, factores en cadena, tabla I/C/F…).
    if (s && typeof s === 'object' && s.qsol && window.RQUI && typeof window.RQUI.sol === 'function') return window.RQUI.sol(s);
    if (!s) return '';
    // Matemática, formato 2 (mat-expl.js): sin la opción elegida (para eso app.js usa msol con sel).
    if (typeof s === 'object' && s.v === 2 && window.RMAT && window.RMAT.expl) return window.RMAT.expl(s);
    if (typeof s === 'object' && !s.qsol && (s.piden != null || s.estrategia != null) && window.RMAT) return window.RMAT.sol(s);
    if (typeof s === 'string') return L.tex(s);
    let h = '<div class="sol">';
    if (s.datos && s.datos.length) h += `<div class="sol-row"><b>Datos:</b><span class="sol-datos">${s.datos.map(d => `<span>${L.tex('$' + d + '$')}</span>`).join('')}</span></div>`;
    if (s.incog) h += `<div class="sol-row"><b>Incógnita:</b> ${km(s.incog)}</div>`;
    if (s.fig) h += L.fig(s.fig);
    if (s.principio) h += `<p class="sol-p"><b>Principio:</b> ${L.tex(s.principio)}</p>`;
    (s.pasos || []).forEach(b => { h += L.pasos(b); });
    if (s.res) h += L.caja(s.res);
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
  // small: letra chica (clase fl-s; el atributo font-size no sirve porque la clase .fl manda sobre él). dentro: va sobre un relleno, sin borde claro.
  const cls = o => (o && o.c ? ' fl-' + o.c : '') + (o && o.small ? ' fl-s' : '') + (o && o.dentro ? ' fl-in' : '');
  const txt = (x, y, s, o) => `<text class="fl${cls(o)}" x="${f1(x)}" y="${f1(y)}" text-anchor="${(o && o.anchor) || 'middle'}">${esc(s)}</text>`;
  // Texto con subíndices de verdad: "mgh_A" o "E_p (J)".
  const rtxt = (x, y, t, o) => `<text class="fl${cls(o)}" x="${f1(x)}" y="${f1(y)}" text-anchor="${(o && o.anchor) || 'middle'}">${esc(t).replace(/_([A-Za-z0-9]+)/g, '<tspan class="fsub" dy="3">$1</tspan><tspan dy="-3">\u200a</tspan>')}</text>`;
  function hatch(x1, y1, x2, y2, side) {
    // Superficie con rayado (suelo, pared o techo). side: lado donde va el rayado (1 o −1).
    side = side || 1;
    const len = Math.hypot(x2 - x1, y2 - y1), n = Math.max(2, Math.floor(len / 10)), ux = (x2 - x1) / len, uy = (y2 - y1) / len;
    // Suelo (side −1): rayado por debajo. Techo (side 1): por encima. Pared: hacia afuera.
    const nx = -uy * side, ny = -ux * side;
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
  function dim(x1, y1, x2, y2, label, off, o) {
    // Cota: línea con dos topes y el valor al lado, siempre fuera de la línea y del lado que se aleja del dibujo (el de off).
    // o.lado: 1 o −1 para elegir el lado; o.en: en qué parte de la línea va el valor (0 a 1, por defecto la mitad).
    off = off || 0; o = o || {};
    const ang = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(ang), ny = Math.cos(ang), k = o.lado || (off < 0 ? -1 : 1), en = o.en == null ? 0.5 : o.en;
    const a = [x1 + nx * off, y1 + ny * off], b = [x2 + nx * off, y2 + ny * off];
    const tk = (q) => `<line class="fdim" x1="${f1(q[0] - nx * 4)}" y1="${f1(q[1] - ny * 4)}" x2="${f1(q[0] + nx * 4)}" y2="${f1(q[1] + ny * 4)}"/>`;
    // En una línea vertical o inclinada el texto crece hacia afuera: centrado, la línea lo cruzaría.
    const sx = nx * k, anchor = Math.abs(sx) < 0.35 ? 'middle' : sx > 0 ? 'start' : 'end', dd = anchor === 'middle' ? 11 : 8;
    const mx = a[0] + (b[0] - a[0]) * en + sx * dd, my = a[1] + (b[1] - a[1]) * en + ny * k * dd + 4;
    return `<line class="fdim" x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}"/>${tk(a)}${tk(b)}${lab(mx, my, label, { anchor })}`;
  }
  const boxR = (cx, cy, w, h, rot, label) => `<g transform="rotate(${f1(-(rot || 0))} ${f1(cx)} ${f1(cy)})"><rect class="fbody" x="${f1(cx - w / 2)}" y="${f1(cy - h / 2)}" width="${w}" height="${h}" rx="2"/>${label ? `<text class="fl fl-in" x="${f1(cx)}" y="${f1(cy + 4)}" text-anchor="middle" font-style="italic">${esc(label)}</text>` : ''}</g>`;
  // Ancho de una caja para que su rótulo (masa, «auto»…) quepa con aire.
  const anchoCaja = (label, min) => Math.max(min, Math.round(String(label || '').length * 7.2 + 14));
  // Distancia del centro al borde de una caja w × h en la dirección a (grados), girada rot: ahí nacen las flechas, para no tapar el rótulo.
  const borde = (w, h, a, rot) => { const t = (a - (rot || 0)) * D2R; return Math.min(w / 2 / Math.max(1e-6, Math.abs(Math.cos(t))), h / 2 / Math.max(1e-6, Math.abs(Math.sin(t)))); };
  // Flecha de fuerza (o v, a) desde (cx, cy) con ángulo a (grados, 0 = derecha, 90 = arriba) y largo len.
  function force(cx, cy, a, len, l, c, o) {
    const x2 = cx + len * Math.cos(a * D2R), y2 = cy - len * Math.sin(a * D2R);
    const lx = cx + (len + 14) * Math.cos(a * D2R), ly = cy - (len + 14) * Math.sin(a * D2R) + 5;
    const d0 = Math.min((o && o.desde) || 0, len - 10);
    return arrow(cx + d0 * Math.cos(a * D2R), cy - d0 * Math.sin(a * D2R), x2, y2, c || 'F', o && o.dash) + (l ? lab(lx, ly, l, { vec: !(o && o.novec), c: c || 'F', anchor: Math.cos(a * D2R) > 0.35 ? 'start' : Math.cos(a * D2R) < -0.35 ? 'end' : 'middle' }) : '');
  }
  const LEG = { F: 'Fuerza', V: 'Velocidad', A: 'Aceleración', C: 'Componente' };

  const K = {};
  // Diagrama de cuerpo libre. fuerzas: [{a, m (0–1), l, c}], ejes: {rot}, arcos: [{a1, a2, l}], cuerpo: 'caja' | 'punto'
  K.dcl = s => {
    const cx = 160, cy = 110, wc = anchoCaja(s.m, 34), rot = s.ejes ? s.ejes.rot || 0 : 0; let h = '';
    if (s.suelo) h += hatch(90, cy + 15, 230, cy + 15, -1);
    if (s.ejes) {
      const r = (s.ejes.rot || 0) * D2R, L2 = 95;
      [[0, 'x'], [90, 'y']].forEach(([d, n]) => { const a = r + d * D2R; h += `<line class="faxis" x1="${f1(cx - L2 * Math.cos(a))}" y1="${f1(cy + L2 * Math.sin(a))}" x2="${f1(cx + L2 * Math.cos(a))}" y2="${f1(cy - L2 * Math.sin(a))}"/>` + txt(cx + (L2 + 8) * Math.cos(a), cy - (L2 + 8) * Math.sin(a) + 4, n, { small: true }); });
    }
    h += s.cuerpo === 'punto' ? `<circle class="fbody" cx="${cx}" cy="${cy}" r="5"/>` : boxR(cx, cy, wc, 28, rot, s.m);
    (s.arcos || []).forEach(q => { h += arc(cx, cy, 26, q.a1, q.a2, q.l, 40); });
    (s.fuerzas || []).forEach(F => { const d0 = s.cuerpo === 'punto' ? 0 : borde(wc, 28, F.a, rot); h += force(cx, cy, F.a, Math.max(26 + 52 * (F.m == null ? 0.6 : F.m), d0 + 22), F.l, F.c, Object.assign({ desde: d0 }, F)); });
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
    if (s.polea) {
      const pc = [C[0] + 4, C[1] - 8];
      h += `<line class="frope" x1="${f1(bx + ux * 17)}" y1="${f1(by - uy * 17)}" x2="${f1(pc[0] - 6)}" y2="${f1(pc[1] - 6)}"/>`;
      h += `<circle class="fpulley" cx="${f1(pc[0])}" cy="${f1(pc[1])}" r="9"/><circle class="faxle" cx="${f1(pc[0])}" cy="${f1(pc[1])}" r="2"/>`;
      h += `<line class="frope" x1="${f1(pc[0] + 9)}" y1="${f1(pc[1])}" x2="${f1(pc[0] + 9)}" y2="${f1(pc[1] + 55)}"/>` + boxR(pc[0] + 9, pc[1] + 70, 26, 26, 0, s.polea.m || 'm₂');
    }
    const largo = F => Math.max(24 + 46 * (F.m == null ? 0.6 : F.m), 40);
    if (s.ejes) {
      // Los ejes van detrás del bloque; sus letras, más allá de la flecha que comparte el eje y a un lado de ella.
      const ex = Math.max(60, ...(s.fuerzas || []).filter(F => F.dir === 'arriba').map(F => largo(F) + 34));
      h += `<line class="faxis" x1="${f1(bx - ux * 60)}" y1="${f1(by + uy * 60)}" x2="${f1(bx + ux * ex)}" y2="${f1(by - uy * ex)}"/>` + txt(bx + ux * (ex + 8) - uy * 9, by - uy * (ex + 8) - ux * 9 + 4, 'x', { small: true });
      h += `<line class="faxis" x1="${f1(bx)}" y1="${f1(by)}" x2="${f1(bx - uy * 62)}" y2="${f1(by - ux * 62)}"/>` + txt(bx - uy * 58 + ux * 13, by - ux * 58 - uy * 13 + 4, 'y', { small: true });
    }
    h += boxR(bx, by, 34, 28, th, s.m);
    const dirA = { N: th + 90, mg: 270, arriba: th, abajo: th + 180, hor: 0 };
    (s.fuerzas || []).forEach(F => {
      const a = dirA[F.dir] != null ? dirA[F.dir] : F.a, len = largo(F), o = { desde: borde(34, 28, a, th) };
      // Si la letra del peso cae sobre el suelo, va al costado de la punta.
      if (F.dir === 'mg' && by + len + 20 > y0 && by + len + 4 < y0 + 14) h += force(bx, by, a, len, '', F.c || 'F', o) + lab(bx + 9, Math.min(by + len, y0 - 5), F.l, { vec: true, c: F.c || 'F', anchor: 'start' });
      else h += force(bx, by, a, len, F.l, F.c || 'F', o);
    });
    // La cota del plano pasa por encima del bloque y su valor queda en el tramo de abajo, lejos de las flechas.
    if (s.d) h += dim(A[0], A[1], C[0], C[1], s.d, -40, { en: 0.26 });
    if (s.h) h += dim(B[0] + 16, B[1], C[0] + 16, C[1], s.h, 0);
    const izq = s.d ? Math.min(0, A[0] + (C[0] - A[0]) * 0.26 - 48 * uy - String(s.d).length * 7.2 - 6) : 0, der = s.h ? Math.max(320, B[0] + 30 + String(s.h).length * 7.2) : 320;
    return { svg: h, w: 320, vb: [f1(izq), 0, f1(der - izq), y0 + 25], h: y0 + 25, alt: `Plano inclinado de ${th}°` + (s.fuerzas ? ' con ' + s.fuerzas.map(F => F.l.replace('_', ' ')).join(', ') : '') + (s.polea ? ', polea y bloque colgante' : '') };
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
      if (h0 > 0) h += dim(ox - 25, oy, ox - 25, Y(h0), 'h', -9, { lado: 1 });
      h += dim(ox, oy + 14, X(R), oy + 14, s.ang > 0 ? 'R' : 'x', 0);
    }
    return { svg: h, w: 320, h: 225, noScale, alt: s.ang > 0 ? `Proyectil lanzado a ${s.ang}° con trayectoria parabólica, altura máxima y alcance marcados` : 'Lanzamiento horizontal desde una altura, con trayectoria parabólica' };
  };
  // Movimiento circular: radio, velocidad tangente y aceleración centrípeta (y fuerza si se pide).
  K.mcu = s => {
    const cx = 150, cy = 110, r = 72, a = 35 * D2R, px = cx + r * Math.cos(a), py = cy - r * Math.sin(a);
    let h = `<circle class="forbit" cx="${cx}" cy="${cy}" r="${r}"/><circle class="faxle" cx="${cx}" cy="${cy}" r="2.5"/>`;
    h += `<line class="${s.cuerda ? 'frope' : 'fdim'}" x1="${cx}" y1="${cy}" x2="${f1(px)}" y2="${f1(py)}"/>` + lab(cx + 0.27 * r * Math.cos(a) + 13 * Math.sin(a), cy - 0.27 * r * Math.sin(a) + 13 * Math.cos(a) + 4, s.r || 'r');
    h += `<circle class="fbody" cx="${f1(px)}" cy="${f1(py)}" r="6"/>`;
    const tx = -Math.sin(a), ty = -Math.cos(a);
    h += arrow(px, py, px + 50 * tx, py + 50 * ty, 'V') + lab(px + 56 * tx, py + 56 * ty - 4, 'v', { vec: true, c: 'V' });
    h += arrow(px, py, px + (cx - px) * 0.55, py + (cy - py) * 0.55, 'A') + lab(cx + 0.6 * r * Math.cos(a) - 15 * Math.sin(a), cy - 0.6 * r * Math.sin(a) - 15 * Math.cos(a) + 6, 'a_c', { vec: true, c: 'A' });
    if (s.F) h += arrow(px, py, px + (cx - px) * 0.35, py + (cy - py) * 0.35 + 22, 'F') + lab(px + (cx - px) * 0.35 + 12, py + (cy - py) * 0.35 + 36, s.F, { vec: true, c: 'F', anchor: 'start' });
    return { svg: h, w: 300, h: 220, alt: 'Movimiento circular: radio, velocidad tangente a la circunferencia y aceleración centrípeta hacia el centro' };
  };
  // Satélite en órbita circular alrededor de la Tierra.
  K.sat = s => {
    const cx = 140, cy = 122, R = 46, r = 88, a = 40 * D2R, px = cx + r * Math.cos(a), py = cy - r * Math.sin(a);
    let h = `<circle class="fearth" cx="${cx}" cy="${cy}" r="${R}"/>` + txt(cx, cy + 24, 'Tierra', { small: true, dentro: true });
    h += `<circle class="forbit" cx="${cx}" cy="${cy}" r="${r}"/>`;
    h += `<line class="fdim" x1="${cx}" y1="${cy}" x2="${f1(px)}" y2="${f1(py)}"/>` + lab(cx + 60 * Math.cos(a) - 11 * Math.sin(a), cy - 60 * Math.sin(a) - 11 * Math.cos(a) + 4, 'r') + rtxt(cx, cy + r + 24, s.rl || 'r = R_T + h', {});
    h += `<circle class="fbody" cx="${f1(px)}" cy="${f1(py)}" r="6"/>`;
    const tx = -Math.sin(a), ty = -Math.cos(a);
    h += arrow(px, py, px + 48 * tx, py + 48 * ty, 'V') + lab(px + 54 * tx - 4, py + 54 * ty - 4, 'v', { vec: true, c: 'V' });
    h += arrow(px, py, px + (cx - px) * 0.32, py + (cy - py) * 0.32, 'F') + lab(cx + 66 * Math.cos(a) + 15 * Math.sin(a), cy - 66 * Math.sin(a) + 15 * Math.cos(a) + 6, 'F_g', { vec: true, c: 'F', anchor: 'start' });
    const sx = cx + R * Math.cos(-20 * D2R), sy = cy - R * Math.sin(-20 * D2R), ox2 = cx + r * Math.cos(-20 * D2R), oy2 = cy - r * Math.sin(-20 * D2R);
    h += dim(sx, sy, ox2, oy2, 'h', 0);
    return { svg: h, w: 300, h: 244, alt: 'Satélite en órbita circular alrededor de la Tierra, con velocidad tangente y fuerza de gravedad hacia el centro' };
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
    const ox = 52, ow = 238, top = 26, oh = 150, X = t => ox + t / tmax * ow, Y = y => top + (ymax - y) / (ymax - ymin || 1) * oh;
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
    // Nombres de los ejes por fuera: el del eje x, debajo de sus números; el del eje y, encima del dibujo.
    h += rtxt(ox + ow + 8, top + oh + 30, s.xl || 't (s)', { anchor: 'end', small: true }) + rtxt(ox - 6, top - 12, s.yl, { anchor: 'start', small: true });
    return { svg: h, w: 320, h: 212, alt: `Gráfica ${String(s.yl || '').replace(/_/g, '')} contra ${s.xl ? String(s.xl).replace(/_/g, '') : 't (s), el tiempo'} con puntos ${s.pts.map(p => '(' + L.t(p[0]) + ', ' + L.t(p[1]) + ')').join(', ')}` };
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
    h += `<line class="faxis2" x1="${f1(X(minx))}" y1="${f1(Y(0))}" x2="${f1(X(maxx))}" y2="${f1(Y(0))}"/><line class="faxis2" x1="${f1(X(0))}" y1="${f1(Y(miny))}" x2="${f1(X(0))}" y2="${f1(Y(maxy))}"/>` + txt(X(maxx) - 2, Y(0) - 5, 'x', { small: true, anchor: 'end' }) + txt(X(0) - 6, Y(maxy) + 8, 'y', { small: true, anchor: 'end' });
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
    h += arc(P1[0], 25, 22, -s.a1, 0, s.a1 + '°', 38).replace(/A22,22 0 0 0/, 'A22,22 0 0 1') + arc(P2[0], 25, 22, 180, 180 + s.a2, s.a2 + '°', 38);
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
      const w1 = anchoCaja(s.m1, 50), w2 = anchoCaja(s.m2, 32);
      h += boxR(110, 84, w1, 32, 0, s.m1 || 'm₁') + `<line class="frope" x1="${f1(110 + w1 / 2)}" y1="84" x2="238" y2="84"/>`;
      h += `<circle class="fpulley" cx="240" cy="94" r="10"/><circle class="faxle" cx="240" cy="94" r="2"/><line class="frope" x1="250" y1="94" x2="250" y2="140"/>` + boxR(250, 156, w2, 32, 0, s.m2 || 'm₂');
      return { svg: h, w: 320, h: 205, alt: 'Bloque sobre una mesa unido por una cuerda que pasa por una polea a un bloque colgante' };
    }
    h += hatch(100, 16, 220, 16, 1) + `<line class="frope" x1="160" y1="16" x2="160" y2="40"/><circle class="fpulley" cx="160" cy="52" r="20"/><circle class="faxle" cx="160" cy="52" r="2.5"/>`;
    h += `<line class="frope" x1="140" y1="52" x2="140" y2="110"/><line class="frope" x1="180" y1="52" x2="180" y2="145"/>` + boxR(140, 126, anchoCaja(s.m1, 34), 32, 0, s.m1 || 'm₁') + boxR(180, 164, anchoCaja(s.m2, 34), 32, 0, s.m2 || 'm₂');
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
    if (s.x) h += `<line class="fdim" stroke-dasharray="3 3" x1="200" y1="105" x2="200" y2="172"/>` + dim(x2, 100, 200, 100, s.x, 0, { lado: -1 }) + txt(200, 191, 'sin comprimir', { small: true });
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
    h += `<path class="ftraj" d="M130,90 Q190,95 230,190"/>` + dim(150, 190, 150, 92, 'h', 10) + dim(130, 204, 230, 204, 'x', 0);
    return { svg: h, w: 320, h: 226, noScale: true, alt: 'Bloque que sale del borde de una mesa y cae al suelo' };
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
