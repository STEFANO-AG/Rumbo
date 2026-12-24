/* Rumbo · Motor de Química (window.RQUI) — núcleo puro, sin DOM (diseño §4.1 y §4.4).
 * - Fórmulas: lectura con paréntesis, hidratos ('CuSO4*5H2O') y cargas ('SO4^2-'); masas molares exactas
 *   (se suman décimas enteras: 35,5 × 2 no da errores de coma flotante).
 * - Escritura: genera la fuente mhchem (\ce{...}) desde el catálogo; nunca se teclea una fórmula a mano.
 * - Balanceo exacto por álgebra lineal (núcleo de la matriz de composición con racionales BigInt; la carga es una fila más).
 * - Números de oxidación por reglas (con prioridad) y por iones del catálogo; redox con elemento que se oxida/reduce,
 *   agentes y electrones transferidos.
 * - Estequiometría: moles, limitante con tabla Inicial / Cambio / Final, rendimiento y pureza.
 * - Opciones múltiples sin duplicados ni distractores a menos de la tolerancia; números con coma decimal.
 * - Solución tipo pizarra (RQUI.sol): Datos → Qué piden → Ecuación balanceada (+ tabla de verificación) →
 *   Masas molares → Factores en cadena (fracciones apiladas, \cancel, relación molar resaltada) → Tabla I/C/F →
 *   Resultado → Verificación.
 * Lee el catálogo de window.RQUI_CAT en cada llamada (los archivos qui-cat-*.js se cargan antes; ver index.html).
 * Usa window.RFIS (fis-motor.js) para dibujar con KaTeX; los cálculos funcionan sin él.
 */
(function () {
  'use strict';
  const W = window;
  const Q = W.RQUI = W.RQUI || {};
  const RF = () => W.RFIS || null;
  const tab = k => (W.RQUI_CAT && W.RQUI_CAT[k]) || {};
  Object.defineProperty(Q, 'cat', { get: () => W.RQUI_CAT || {}, enumerable: true, configurable: true });
  const T = () => W.RUMBO_TEMARIO_QUI || {};
  Q.NA = 6.02e23;

  // ---------- Números ----------
  // Limpia el ruido de coma flotante (0,1 + 0,2) sin perder cifras útiles.
  const clean = x => { if (!isFinite(x)) return x; if (Math.abs(x) < 1e-12) return 0; return +x.toPrecision(12) + 0; };
  Q.clean = clean;
  const round = (x, d) => { const p = Math.pow(10, d); return Math.round((x + Number.EPSILON * Math.sign(x)) * p) / p; };
  const raw = (x, d) => (d == null ? String(round(x, 4)) : round(x, d).toFixed(d));
  const n0 = (x, d) => {
    let s = raw(x, d); const neg = s[0] === '-'; if (neg) s = s.slice(1);
    let [i, f] = s.split('.');
    if (i.length > 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
    return (neg && /[1-9]/.test(s) ? '-' : '') + i + (f ? '{,}' + f : '');
  };
  const sigR = (x, s) => { if (x === 0) return 0; const e = Math.floor(Math.log10(Math.abs(x))); return round(x, s - 1 - e); };
  const decsFor = (x, s) => { if (x === 0) return 0; const e = Math.floor(Math.log10(Math.abs(x))); return Math.max(0, s - 1 - e); };
  Q.n = (x, d) => (RF() ? RF().n(x, d) : n0(x, d));
  Q.u = (x, u, d) => (RF() ? RF().u(x, u, d) : n0(x, d) + (u ? '\\ \\mathrm{' + u + '}' : ''));
  Q.sci = (x, sig) => {
    if (RF()) return RF().sci(x, sig);
    sig = sig || 2; if (x === 0) return '0';
    let e = Math.floor(Math.log10(Math.abs(x))), m = round(x / Math.pow(10, e), sig - 1);
    if (Math.abs(m) >= 10) { m = round(m / 10, sig - 1); e++; }
    return n0(m, sig - 1) + (e === 0 ? '' : '\\times 10^{' + e + '}');
  };
  // Número con "sig" cifras significativas (2,0 · 0,50 · 18 · 1{,}20): como se escribe en la pizarra.
  Q.ns = (x, sig) => {
    if (x === 0) return '0';
    const r = sigR(x, sig), d = decsFor(r, sig);
    return Q.n(r, d);
  };
  const plain = x => n0(x, null);   // número "tal cual" (hasta 4 decimales), sin depender de RFIS

  // ---------- Racionales exactos (BigInt) ----------
  const bgcd = (a, b) => { if (a < 0n) a = -a; if (b < 0n) b = -b; while (b) { const t = a % b; a = b; b = t; } return a; };
  const F = (n, d) => {
    n = BigInt(n); d = d == null ? 1n : BigInt(d);
    if (d === 0n) throw new Error('División por cero');
    if (d < 0n) { n = -n; d = -d; }
    const g = bgcd(n, d) || 1n;
    return { n: n / g, d: d / g };
  };
  const fsub = (a, b) => F(a.n * b.d - b.n * a.d, a.d * b.d);
  const fmul = (a, b) => F(a.n * b.n, a.d * b.d);
  const fdiv = (a, b) => F(a.n * b.d, a.d * b.n);
  const fz = a => a.n === 0n;
  // Forma escalonada reducida; devuelve las columnas pivote. Trabaja sobre las primeras "k" columnas.
  function rref(M, k) {
    const m = M.length, piv = [];
    let r = 0;
    for (let c = 0; c < k && r < m; c++) {
      let p = r; while (p < m && fz(M[p][c])) p++;
      if (p === m) continue;
      [M[r], M[p]] = [M[p], M[r]];
      const pv = M[r][c];
      M[r] = M[r].map(x => fdiv(x, pv));
      for (let i = 0; i < m; i++) if (i !== r && !fz(M[i][c])) { const f = M[i][c]; M[i] = M[i].map((x, j) => fsub(x, fmul(f, M[r][j]))); }
      piv.push(c); r++;
    }
    return piv;
  }

  // ---------- Elementos (datos mínimos para las reglas de números de oxidación) ----------
  // [grupo, electronegatividad de Pauling (solo se usa para ORDENAR), no metal]
  const SIMB = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' ');
  const SIMBS = new Set(SIMB);
  const EL = {
    H: [1, 2.20, 1], He: [18, 0, 1], Li: [1, 0.98], Be: [2, 1.57], B: [13, 2.04, 1], C: [14, 2.55, 1], N: [15, 3.04, 1], O: [16, 3.44, 1], F: [17, 3.98, 1], Ne: [18, 0, 1],
    Na: [1, 0.93], Mg: [2, 1.31], Al: [13, 1.61], Si: [14, 1.90, 1], P: [15, 2.19, 1], S: [16, 2.58, 1], Cl: [17, 3.16, 1], Ar: [18, 0, 1],
    K: [1, 0.82], Ca: [2, 1.00], Sc: [3, 1.36], Ti: [4, 1.54], V: [5, 1.63], Cr: [6, 1.66], Mn: [7, 1.55], Fe: [8, 1.83], Co: [9, 1.88], Ni: [10, 1.91], Cu: [11, 1.90], Zn: [12, 1.65],
    Ga: [13, 1.81], Ge: [14, 2.01, 1], As: [15, 2.18, 1], Se: [16, 2.55, 1], Br: [17, 2.96, 1], Kr: [18, 3.00, 1],
    Rb: [1, 0.82], Sr: [2, 0.95], Ag: [11, 1.93], Cd: [12, 1.69], Sn: [14, 1.96], Sb: [15, 2.05, 1], Te: [16, 2.1, 1], I: [17, 2.66, 1], Xe: [18, 2.60, 1],
    Cs: [1, 0.79], Ba: [2, 0.89], Pt: [10, 2.28], Au: [11, 2.54], Hg: [12, 2.00], Pb: [14, 2.33], Bi: [15, 2.02]
  };
  const elInfo = el => {
    const e = EL[el];
    if (e) return { g: e[0], en: e[1], nm: !!e[2] };
    const c = tab('elementos')[el];
    if (c) return { g: c.grupo || 0, en: c.en || 0, nm: c.clase === 'no metal' || c.clase === 'metaloide' };
    return { g: 0, en: 0, nm: false };
  };

  // ---------- Fórmulas ----------
  const PC = new Map();
  function grupo(s, i, cierre, id) {
    const comp = {};
    const add = (el, n) => { comp[el] = (comp[el] || 0) + n; };
    const num = () => { let j = i; while (j < s.length && /\d/.test(s[j])) j++; const v = j > i ? parseInt(s.slice(i, j), 10) : 1; i = j; return v; };
    while (i < s.length) {
      const c = s[i];
      if (c === '(' || c === '[') {
        const [sub, j] = grupo(s, i + 1, c === '(' ? ')' : ']', id);
        i = j; const k = num();
        for (const el in sub) add(el, sub[el] * k);
      } else if (c === ')' || c === ']') {
        if (c !== cierre) throw new Error('Paréntesis sin pareja en ' + id);
        return [comp, i + 1];
      } else if (/[A-Z]/.test(c)) {
        let sym = c;
        if (i + 1 < s.length && /[a-z]/.test(s[i + 1]) && SIMBS.has(c + s[i + 1])) sym = c + s[i + 1];
        if (!SIMBS.has(sym)) throw new Error('Símbolo desconocido "' + sym + '" en ' + id);
        i += sym.length;
        add(sym, num());
      } else throw new Error('Carácter inesperado "' + c + '" en ' + id);
    }
    if (cierre) throw new Error('Falta cerrar un paréntesis en ' + id);
    return [comp, i];
  }
  // parse('CuSO4*5H2O') → { comp: {Cu:1, S:1, O:9, H:10}, carga: 0, hidrato: {id:'H2O', n:5} }
  Q.parse = id => {
    if (typeof id !== 'string' || !id.trim()) throw new Error('Fórmula vacía');
    let r = PC.get(id);
    if (!r) {
      let s = id.replace(/\s+/g, ''), carga = 0;
      const mc = s.match(/\^\{?(\d*)([+-])(\d*)\}?$/);
      if (mc) {
        if (mc[1] && mc[3]) throw new Error('Carga mal escrita en ' + id);
        const dig = mc[1] || mc[3];
        carga = (dig ? parseInt(dig, 10) : 1) * (mc[2] === '-' ? -1 : 1);
        s = s.slice(0, mc.index);
      } else if (s.includes('^')) throw new Error('Carga mal escrita en ' + id);
      const partes = s.split('*');
      const [comp] = grupo(partes[0], 0, null, id);
      let hidrato = null;
      partes.slice(1).forEach(p => {
        const m = p.match(/^(\d*)(.+)$/);
        if (!m) throw new Error('Hidrato mal escrito en ' + id);
        const k = m[1] ? parseInt(m[1], 10) : 1, [sub] = grupo(m[2], 0, null, id);
        for (const el in sub) comp[el] = (comp[el] || 0) + sub[el] * k;
        if (!hidrato) hidrato = { id: m[2], n: k };
      });
      if (!Object.keys(comp).length) throw new Error('Fórmula vacía: ' + id);
      r = { comp, carga, hidrato };
      PC.set(id, r);
    }
    return { comp: Object.assign({}, r.comp), carga: r.carga, hidrato: r.hidrato ? Object.assign({}, r.hidrato) : null };
  };
  const ident = x => (Array.isArray(x) ? x[0] : x && typeof x === 'object' ? x.id : x);

  // ---------- Catálogo ----------
  Q.sp = id => {
    for (const k of ['compuestos', 'iones', 'moleculas', 'elementos']) {
      const t = tab(k);
      if (Object.prototype.hasOwnProperty.call(t, id)) return t[id];
    }
    throw new Error('Especie fuera del catálogo: ' + id);
  };
  Q.existe = id => { try { Q.sp(id); return true; } catch (e) { return false; } };

  // ---------- Masas ----------
  const masaAt = el => {
    const m = tab('masas')[el];
    if (m == null) throw new Error('Falta la masa atómica de ' + el + ' en RQUI_CAT.masas');
    return m;
  };
  const dec = x => Math.round(x * 10);   // décimas enteras
  Q.masaMolar = id => {
    const c = Q.parse(ident(id)).comp;
    let s = 0; for (const el in c) s += dec(masaAt(el)) * c[el];
    return s / 10;
  };
  Q.elementos = ids => {
    const out = [];
    [].concat(ids || []).forEach(x => Object.keys(Q.parse(ident(x)).comp).forEach(el => { if (!out.includes(el)) out.push(el); }));
    return out;
  };
  Q.masasTxt = ids => {
    const els = Q.elementos(ids);
    if (!els.length) return '';
    return 'Masas atómicas: ' + els.map(el => '$\\mathrm{' + el + '} = ' + plain(masaAt(el)) + '$').join('; ') + '.';
  };
  // M(\ce{H2O}) = 2(1) + 16 = 18\ \mathrm{g/mol}  (desglose para la pizarra)
  Q.masaMolarTex = (id, alinear) => {
    const c = Q.parse(id).comp, els = Object.keys(c);
    const terms = els.map(el => (c[el] === 1 ? plain(masaAt(el)) : c[el] + '(' + plain(masaAt(el)) + ')'));
    const M = plain(Q.masaMolar(id));
    const izq = 'M(' + Q.ce(id) + ')' + (alinear ? ' &= ' : ' = ');
    const mid = (els.length === 1 && c[els[0]] === 1) ? '' : terms.join(' + ') + ' = ';
    return izq + mid + M + '\\ \\mathrm{g/mol}';
  };
  // Composición porcentual en masa: { El: % } (sin redondear).
  Q.pctComp = id => {
    const c = Q.parse(ident(id)).comp, M = Q.masaMolar(id), out = {};
    for (const el in c) out[el] = clean(dec(masaAt(el)) * c[el] / 10 / M * 100);
    return out;
  };
  // Fórmula empírica desde porcentajes (o gramos) { C: 40, H: 6.7, O: 53.3 } → { comp, id }.
  Q.empirica = pcts => {
    const els = Object.keys(pcts), mol = els.map(el => pcts[el] / masaAt(el)), mn = Math.min(...mol);
    for (let k = 1; k <= 8; k++) {
      const r = mol.map(x => x / mn * k);
      if (r.every(x => Math.abs(x - Math.round(x)) < 0.1)) {
        const comp = {}; els.forEach((el, i) => { comp[el] = Math.round(r[i]); });
        return { comp, id: els.map(el => el + (comp[el] > 1 ? comp[el] : '')).join('') };
      }
    }
    return null;
  };

  // ---------- Escritura mhchem ----------
  const fmtCoef = c => (typeof c === 'number' && !Number.isInteger(c) ? String(c).replace('.', ',') : String(c));
  // ce('H2O', {coef: 2, estado: 'l'}) → '\ce{2 H2O(l)}'
  Q.ce = (id, o) => {
    o = o || {};
    Q.parse(id);   // valida la sintaxis
    let s = '';
    if (o.coef != null && o.coef !== 1 && o.coef !== '1' && o.coef !== '') s += fmtCoef(o.coef) + ' ';
    s += id;
    if (o.estado) s += '(' + o.estado + ')';
    if (o.gas) s += ' ^';
    if (o.precip) s += ' v';
    return '\\ce{' + s + '}';
  };
  Q.rx = id => {
    const r = tab('reacciones')[id];
    if (!r) throw new Error('Reacción fuera del catálogo: ' + id);
    return r;
  };
  const BC = new Map();
  const rxCoef = r => r.coef || Q.balancear(r.r, r.p);
  Q.coefRx = id => rxCoef(Q.rx(id)).slice();
  // Especies de una reacción en orden: [{ id, estado, marca, lado: 'r'|'p', coef }]
  Q.especiesRx = rxId => {
    const r = typeof rxId === 'string' ? Q.rx(rxId) : rxId, coef = rxCoef(r);
    const norm = (e, lado, i) => { const a = typeof e === 'string' ? [e] : e; return { id: a[0], estado: a[1] || null, marca: a[2] || null, lado, coef: coef[i] }; };
    return r.r.map((e, i) => norm(e, 'r', i)).concat(r.p.map((e, i) => norm(e, 'p', r.r.length + i)));
  };
  const flecha = (r, cond) => (r.rev ? '<=>' : '->') + (cond && r.cond ? '[' + r.cond + ']' : '');
  const flechaTex = (r, cond) => {
    const c = cond && r.cond ? r.cond : '';
    return r.rev ? (c ? '\\xrightleftharpoons{' + c + '}' : '\\rightleftharpoons') : (c ? '\\xrightarrow{' + c + '}' : '\\longrightarrow');
  };
  // rxTex('h2-o2') → '\ce{2H2(g) + O2(g) -> 2H2O(l)}'.  o = { estados, cond, coef: true | false | 'cajas', coefs: [...] , marcas }
  Q.rxTex = (id, o) => {
    o = Object.assign({ estados: true, cond: true, coef: true, marcas: true }, o || {});
    const r = Q.rx(id), sps = Q.especiesRx(r);
    const coefs = o.coefs || sps.map(s => s.coef);
    const fx = (s, i, cajas) => {
      let t = (!cajas && o.coef && coefs[i] !== 1 ? fmtCoef(coefs[i]) : '') + s.id + (o.estados && s.estado ? '(' + s.estado + ')' : '');
      if (o.marcas && s.marca === '^') t += ' ^';
      if (o.marcas && s.marca === 'v') t += ' v';
      return t;
    };
    const nR = r.r.length;
    if (o.coef === 'cajas') {
      const caja = '\\boxed{\\phantom{0}}\\,';
      const lado = (a, off) => a.map((s, i) => caja + '\\ce{' + fx(s, off + i, true) + '}').join(' + ');
      return lado(sps.slice(0, nR), 0) + ' ' + flechaTex(r, o.cond) + ' ' + lado(sps.slice(nR), nR);
    }
    const izq = sps.slice(0, nR).map((s, i) => fx(s, i)).join(' + ');
    const der = sps.slice(nR).map((s, i) => fx(s, nR + i)).join(' + ');
    return '\\ce{' + izq + ' ' + flecha(r, o.cond) + ' ' + der + '}';
  };

  // ---------- Balanceo exacto ----------
  // Matriz de composición: filas = elementos (+ carga), columnas = especies (productos con signo −).
  function matriz(R, P) {
    const all = R.concat(P), ps = all.map(x => Q.parse(x));
    const els = [];
    ps.forEach(p => Object.keys(p.comp).forEach(el => { if (!els.includes(el)) els.push(el); }));
    const rows = els.map(el => ps.map((p, j) => (p.comp[el] || 0) * (j < R.length ? 1 : -1)));
    const hayCarga = ps.some(p => p.carga);
    if (hayCarga) rows.push(ps.map((p, j) => p.carga * (j < R.length ? 1 : -1)));
    return { rows, els, hayCarga, ps };
  }
  Q.balancear = (reactivos, productos) => {
    const R = reactivos.map(ident), P = productos.map(ident);
    if (!R.length || !P.length) return null;
    const key = R.join('+') + '=' + P.join('+');
    if (BC.has(key)) { const v = BC.get(key); return v && v.slice(); }
    const { rows } = matriz(R, P), k = R.length + P.length;
    const M = rows.map(r => r.map(x => F(x)));
    const piv = rref(M, k);
    const libres = []; for (let c = 0; c < k; c++) if (!piv.includes(c)) libres.push(c);
    let res = null;
    if (libres.length === 1) {
      const f = libres[0], x = new Array(k).fill(null);
      x[f] = F(1);
      piv.forEach((c, i) => { x[c] = F(-M[i][f].n, M[i][f].d); });
      let L = 1n; x.forEach(v => { L = L / bgcd(L, v.d) * v.d; });
      let ints = x.map(v => v.n * (L / v.d));
      let g = 0n; ints.forEach(v => { g = bgcd(g, v); });
      ints = ints.map(v => v / (g || 1n));
      if (ints.every(v => v < 0n)) ints = ints.map(v => -v);
      if (ints.every(v => v > 0n)) res = ints.map(Number);
    }
    BC.set(key, res);
    return res && res.slice();
  };
  // ¿Conserva átomos y carga con estos coeficientes? (enteros positivos; no exige que sean mínimos)
  Q.balanceada = (reactivos, productos, coef) => {
    const R = reactivos.map(ident), P = productos.map(ident);
    if (!Array.isArray(coef) || coef.length !== R.length + P.length) return false;
    if (!coef.every(c => Number.isInteger(c) && c > 0)) return false;
    const { rows } = matriz(R, P);
    return rows.every(r => r.reduce((s, v, j) => s + v * coef[j], 0) === 0);
  };
  // Tabla de verificación: Elemento | Reactivos | Productos (con el desglose coeficiente · subíndice).
  Q.tablaVerif = (rxId, o) => {
    o = Object.assign({ check: true }, o || {});
    const sps = Q.especiesRx(rxId), ps = sps.map(s => Q.parse(s.id));
    const els = [];
    ps.forEach(p => Object.keys(p.comp).forEach(el => { if (!els.includes(el)) els.push(el); }));
    const celda = (lado, val) => {
      const terms = [];
      let tot = 0, prod = false;
      sps.forEach((s, i) => {
        if (s.lado !== lado) return;
        const n = val(ps[i]); if (!n) return;
        tot += s.coef * n;
        if (s.coef > 1 && Math.abs(n) > 1) { terms.push(s.coef + '\\cdot ' + (n < 0 ? '(' + n + ')' : n)); prod = true; }
        else terms.push(String(s.coef * n));
      });
      if (!terms.length) return { tex: '0', tot: 0 };
      const sum = terms.join(' + ').replace(/\+ -/g, '- ');
      return { tex: (terms.length > 1 || prod) ? sum + ' = ' + tot : String(tot), tot };
    };
    const filas = els.map(el => {
      const a = celda('r', p => p.comp[el] || 0), b = celda('p', p => p.comp[el] || 0);
      return '\\mathrm{' + el + '} & ' + a.tex + ' & ' + b.tex + (o.check && a.tot === b.tot ? '\\ \\checkmark' : '');
    });
    if (ps.some(p => p.carga)) {
      const a = celda('r', p => p.carga), b = celda('p', p => p.carga);
      filas.push('\\text{Carga} & ' + a.tex + ' & ' + b.tex + (o.check && a.tot === b.tot ? '\\ \\checkmark' : ''));
    }
    return '\\begin{array}{c|c|c}\\text{Elemento} & \\text{Reactivos} & \\text{Productos}\\\\ \\hline ' + filas.join('\\\\ ') + '\\end{array}';
  };

  // ---------- Números de oxidación ----------
  const G1 = new Set(['Li', 'Na', 'K', 'Rb', 'Cs']), G2 = new Set(['Be', 'Mg', 'Ca', 'Sr', 'Ba']);
  // Reglas con prioridad (F; alcalinos; alcalinotérreos; Al, Zn, Ag; H; O; el no metal más electronegativo con la
  // carga de su anión). El elemento sin regla sale de la suma = carga. Si todos tienen regla, se libera la regla de
  // menor prioridad (así salen los peróxidos: O = −1, N2H4: N = −2, OF2: O = +2). Devuelve null si quedan ≥ 2 incógnitas.
  function oxReglas(comp, q) {
    const els = Object.keys(comp);
    if (els.length === 1) return { [els[0]]: clean(q / comp[els[0]]) };
    let masEN = els[0]; els.forEach(e => { if (elInfo(e).en > elInfo(masEN).en) masEN = e; });
    const fijo = {}, pri = {};
    els.forEach(e => {
      let v = null, p = 0;
      const inf = elInfo(e);
      if (e === 'F') { v = -1; p = 1; }
      else if (G1.has(e)) { v = 1; p = 2; }
      else if (G2.has(e)) { v = 2; p = 3; }
      else if (e === 'Al') { v = 3; p = 4; }
      else if (e === 'Zn') { v = 2; p = 4; }
      else if (e === 'Ag') { v = 1; p = 4; }
      else if (e === 'H') { v = els.every(x => x === 'H' || !elInfo(x).nm || x === 'B' || x === 'Si') ? -1 : 1; p = 5; }
      else if (e === 'O') { v = -2; p = 6; }
      else if (e === masEN && inf.nm && inf.g >= 14 && inf.g <= 17) { v = inf.g - 18; p = 7; }
      if (v != null) { fijo[e] = v; pri[e] = p; }
    });
    let libres = els.filter(e => !(e in fijo));
    if (!libres.length) {
      const ult = els.slice().sort((a, b) => pri[b] - pri[a])[0];
      delete fijo[ult]; libres = [ult];
    }
    if (libres.length > 1) return null;
    const e = libres[0];
    let s = q; for (const x in fijo) s -= fijo[x] * comp[x];
    fijo[e] = clean(s / comp[e]);
    return fijo;
  }
  // Partes (iones del catálogo + agua de hidratación) con su multiplicidad, resolviendo el sistema de composición.
  function descomponer(id, lista) {
    const rec = tab('compuestos')[id];
    if (!lista && (!rec || !Array.isArray(rec.iones) || !rec.iones.length)) return null;
    const P = Q.parse(id), partes = (lista || rec.iones).slice();
    if (P.hidrato) partes.push(P.hidrato.id);
    const pp = partes.map(x => Q.parse(x));
    const els = Object.keys(P.comp);
    pp.forEach(p => Object.keys(p.comp).forEach(el => { if (!els.includes(el)) els.push(el); }));
    const k = partes.length;
    const M = els.map(el => pp.map(p => F(p.comp[el] || 0)).concat([F(P.comp[el] || 0)]));
    M.push(pp.map(p => F(p.carga)).concat([F(P.carga)]));
    const piv = rref(M, k);
    if (piv.length !== k) return null;
    for (let i = piv.length; i < M.length; i++) if (!fz(M[i][k])) return null;
    const n = piv.map((c, i) => M[i][k]);
    if (!n.every(v => v.d === 1n && v.n > 0n)) return null;
    return partes.map((x, i) => ({ id: x, n: Number(n[i].n) }));
  }
  // Respaldo cuando el compuesto no trae "iones" y las reglas dejan dos incógnitas (Cu(NO3)2, CuSO4…):
  // busca UNA pareja catión + anión de RQUI_CAT.iones que forme la fórmula; si hay varias o ninguna, null.
  const PI = new Map();
  function parejaIones(id) {
    if (PI.has(id)) return PI.get(id);
    const P = Q.parse(id), els = Object.keys(P.comp), io = tab('iones');
    const ids = Object.keys(io).filter(k => { try { const p = Q.parse(k); return p.carga && Object.keys(p.comp).every(el => els.includes(el)); } catch (e) { return false; } });
    const cat = ids.filter(k => Q.parse(k).carga > 0), an = ids.filter(k => Q.parse(k).carga < 0);
    const sols = [];
    cat.forEach(c => an.forEach(a => {
      const pc = Q.parse(c).comp, pa = Q.parse(a).comp;
      if (!els.every(el => pc[el] || pa[el])) return;
      if (Object.keys(pc).some(el => pa[el])) return;   // elemento repartido entre los dos: no se decide aquí
      const d = descomponer(id, [c, a]);
      if (d) sols.push(d);
    }));
    const r = sols.length === 1 ? sols[0] : null;
    PI.set(id, r);
    return r;
  }
  const sumarSitios = l => {
    const out = [];
    l.forEach(s => { const o = out.find(x => x.el === s.el && Math.abs(x.ox - s.ox) < 1e-9); if (o) o.n += s.n; else out.push(Object.assign({}, s)); });
    return out;
  };
  // Sitios: [{ el, ox, n }] por unidad de fórmula. Separa el mismo elemento con dos estados (NH4NO3: N −3 y N +5).
  Q.oxSitios = id => {
    id = ident(id);
    const P = Q.parse(id);
    const d = descomponer(id);
    if (d) return sumarSitios([].concat(...d.map(p => Q.oxSitios(p.id).map(s => ({ el: s.el, ox: s.ox, n: s.n * p.n })))));
    if (P.hidrato) {
      const base = id.replace(/\s+/g, '').split('*')[0];
      return sumarSitios(Q.oxSitios(base).concat(Q.oxSitios(P.hidrato.id).map(s => ({ el: s.el, ox: s.ox, n: s.n * P.hidrato.n }))));
    }
    const r = oxReglas(P.comp, P.carga);
    if (!r) {
      const d2 = parejaIones(id);
      if (d2) return sumarSitios([].concat(...d2.map(p => Q.oxSitios(p.id).map(s => ({ el: s.el, ox: s.ox, n: s.n * p.n })))));
      throw new Error('Número de oxidación ambiguo en ' + id + ': agrega sus "iones" al catálogo');
    }
    return Object.keys(P.comp).map(el => ({ el, ox: r[el], n: P.comp[el] }));
  };
  // { El: número de oxidación } (promedio si es fraccionario: NaN3 → N = −1/3). Lanza si un elemento tiene dos valores.
  Q.ox = id => {
    const out = {};
    Q.oxSitios(id).forEach(s => {
      if (s.el in out && Math.abs(out[s.el] - s.ox) > 1e-9) throw new Error('Número de oxidación ambiguo en ' + id + ': ' + s.el + ' tiene dos valores (usa RQUI.oxSitios)');
      out[s.el] = s.ox;
    });
    return out;
  };
  // Número de oxidación como se escribe sobre el símbolo: +3, -2, 0 (fracciones: -1/3).
  Q.oxTex = v => {
    if (Math.abs(v) < 1e-12) return '0';
    const sg = v > 0 ? '+' : '-', a = Math.abs(v);
    if (Number.isInteger(a)) return sg + a;
    for (let d = 2; d <= 12; d++) if (Math.abs(a * d - Math.round(a * d)) < 1e-9) return sg + '\\tfrac{' + Math.round(a * d) + '}{' + d + '}';
    return sg + plain(a);
  };
  const kv = x => String(Math.round(x * 1e6) / 1e6);
  Q.redox = rxId => {
    const sps = Q.especiesRx(rxId);
    const porEl = {};   // el → { r: Map(ox → {atoms, sp[]}), p: Map }
    sps.forEach(s => Q.oxSitios(s.id).forEach(st => {
      const e = porEl[st.el] || (porEl[st.el] = { r: new Map(), p: new Map() });
      const m = e[s.lado], k = kv(st.ox);
      const o = m.get(k) || { ox: st.ox, atoms: 0, sp: [] };
      o.atoms += s.coef * st.n; if (!o.sp.includes(s.id)) o.sp.push(s.id);
      m.set(k, o);
    }));
    const oxs = [], reds = [];
    Object.keys(porEl).forEach(el => {
      const { r, p } = porEl[el];
      const rv = [...r.values()].map(x => x.ox), pv = [...p.values()].map(x => x.ox);
      const nuevos = pv.filter(a => !r.has(kv(a))), perdidos = rv.filter(d => !p.has(kv(d)));
      if (!nuevos.length && !perdidos.length) return;
      const atomos = (de, a) => {
        const rd = (r.get(kv(de)) || { atoms: 0 }).atoms - (p.get(kv(de)) || { atoms: 0 }).atoms;
        const pa = (p.get(kv(a)) || { atoms: 0 }).atoms - (r.get(kv(a)) || { atoms: 0 }).atoms;
        return Math.min(rd, pa);
      };
      const ev = (de, a) => {
        const n = atomos(de, a), x = {
          el, de, a, sp: r.get(kv(de)).sp[0], prod: p.get(kv(a)).sp[0],
          ePorAtomo: clean(Math.abs(a - de)), e: clean(n * Math.abs(a - de))
        };
        (a > de ? oxs : reds).push(x);
      };
      const usados = new Set();
      const elegir = (cands, mayor) => {
        const pref = cands.filter(v => perdidos.some(d => kv(d) === kv(v)));
        const l = pref.length ? pref : cands;
        return l.length ? l.reduce((a, b) => (mayor ? (b > a ? b : a) : (b < a ? b : a))) : null;
      };
      nuevos.forEach(a => {
        const bajo = elegir(rv.filter(v => v < a), true), alto = elegir(rv.filter(v => v > a), false);
        if (bajo != null) { ev(bajo, a); usados.add(kv(bajo)); }
        if (alto != null) { ev(alto, a); usados.add(kv(alto)); }
      });
      perdidos.filter(d => !usados.has(kv(d))).forEach(d => {
        const arriba = pv.filter(v => v > d), abajo = pv.filter(v => v < d);
        if (arriba.length) ev(d, Math.min(...arriba)); else if (abajo.length) ev(d, Math.max(...abajo));
      });
    });
    if (!oxs.length && !reds.length) return null;
    const eRed = clean(reds.reduce((s, x) => s + x.e, 0)), eOx = clean(oxs.reduce((s, x) => s + x.e, 0));
    const oxida = oxs[0] || null, reduce = reds[0] || null;
    return {
      oxida, reduce, agenteOx: reduce ? reduce.sp : null, agenteRed: oxida ? oxida.sp : null,
      e: eRed || eOx, eOx, eRed, oxidaciones: oxs, reducciones: reds
    };
  };

  // ---------- Moles y estequiometría ----------
  Q.mol = {
    deMasa: (id, g) => clean(g / Q.masaMolar(id)),
    aMasa: (id, mol) => clean(mol * Q.masaMolar(id)),
    particulas: mol => clean(mol * Q.NA),
    deParticulas: n => clean(n / Q.NA)
  };
  // Limitante y tabla I/C/F. mol0 = { id: mol } (los reactivos que falten se toman en exceso).
  Q.limitante = (rxId, mol0) => {
    const sps = Q.especiesRx(rxId);
    let xi = Infinity, lim = null;
    sps.forEach(s => {
      if (s.lado !== 'r' || mol0[s.id] == null) return;
      const q = mol0[s.id] / s.coef;
      if (q < xi * (1 - 1e-12)) { xi = q; lim = s.id; }
    });
    if (lim == null) throw new Error('limitante: faltan los moles iniciales de los reactivos de ' + rxId);
    xi = clean(xi);
    const dados = sps.filter(s => s.lado === 'r' && mol0[s.id] != null);
    const exacto = dados.length > 1 && dados.every(s => Math.abs(mol0[s.id] / s.coef - xi) <= 1e-9 * Math.max(1, xi));
    const ini = sps.map(s => (s.lado === 'r' ? (mol0[s.id] != null ? mol0[s.id] : null) : (mol0[s.id] || 0)));
    const cambio = sps.map(s => clean((s.lado === 'r' ? -1 : 1) * s.coef * xi));
    const fin = ini.map((v, i) => (v == null ? null : clean(v + cambio[i])));
    const exceso = {}, prod = {};
    sps.forEach((s, i) => {
      if (s.lado === 'r' && s.id !== lim && fin[i] != null) exceso[s.id] = fin[i];
      if (s.lado === 'p') prod[s.id] = clean(s.coef * xi);
    });
    return { lim, exacto, avance: xi, exceso, prod, icf: { especies: sps.map(s => s.id), ini, cambio, fin } };
  };
  // Masa de "aId" que reacciona o se forma a partir de g gramos de "deId". o = { pureza: %, rendimiento: % }
  Q.masaMasa = (rxId, deId, g, aId, o) => {
    o = o || {};
    const sps = Q.especiesRx(rxId), a = sps.find(s => s.id === aId), d = sps.find(s => s.id === deId);
    if (!a || !d) throw new Error('masaMasa: especie que no está en ' + rxId);
    const puro = g * (o.pureza != null ? o.pureza / 100 : 1);
    const n = puro / Q.masaMolar(deId) * a.coef / d.coef;
    return clean(n * Q.masaMolar(aId) * (o.rendimiento != null ? o.rendimiento / 100 : 1));
  };
  Q.rendimiento = (real, teorico) => clean(real / teorico * 100);   // %
  Q.real = (teorico, pct) => clean(teorico * pct / 100);
  Q.puro = (muestra, pct) => clean(muestra * pct / 100);
  Q.pureza = (puro, muestra) => clean(puro / muestra * 100);        // %

  // Tabla Inicial / Cambio / Final bajo la ecuación. icf: resultado de limitante() o su campo icf. o = { sig: 2, d, estados }
  Q.icfTex = (rxId, icf, o) => {
    o = Object.assign({ sig: 2, estados: true }, o || {});
    if (icf && icf.icf) icf = icf.icf;
    const r = Q.rx(rxId), sps = Q.especiesRx(r), nR = r.r.length;
    const f = (x, signo) => {
      if (x == null) return '\\text{exceso}';
      if (Math.abs(x) < 1e-12) return '0';
      const t = o.d != null ? Q.n(x, o.d) : Q.ns(x, o.sig);
      return (signo && x > 0 ? '+' : '') + t;
    };
    const cols = [];
    sps.forEach((s, i) => {
      if (i > 0) cols.push(i === nR ? (r.rev ? '\\rightleftharpoons' : '\\longrightarrow') : '+');
      cols.push(i);
    });
    const fila = (lab, arr, signo) => lab + ' & ' + cols.map(c => (typeof c === 'number' ? f(arr[c], signo) : '')).join(' & ');
    const head = '\\text{(mol)} & ' + cols.map(c => (typeof c === 'number' ? Q.ce(sps[c].id, { coef: sps[c].coef, estado: o.estados ? sps[c].estado : null }) : c)).join(' & ');
    return '\\begin{array}{l|' + 'c'.repeat(cols.length) + '}' + head + '\\\\ \\hline ' +
      [fila('\\text{Inicial}', icf.ini), fila('\\text{Cambio}', icf.cambio, true), fila('\\text{Final}', icf.fin)].join('\\\\ ') + '\\end{array}';
  };
  // Texto que nombra el limitante y lo que sobra (para la pizarra).
  Q.limTxt = (res, o) => {
    o = Object.assign({ sig: 2 }, o || {});
    const num = x => (o.d != null ? Q.n(x, o.d) : Q.ns(x, o.sig));
    if (res.exacto) return 'Los reactivos están en proporción estequiométrica: se consumen por completo y no sobra ninguno.';
    const sob = Object.keys(res.exceso).filter(k => res.exceso[k] > 1e-12)
      .map(k => '$' + num(res.exceso[k]) + '\\ \\mathrm{mol}$ de $' + Q.ce(k) + '$');
    return 'El reactivo limitante es $' + Q.ce(res.lim) + '$: se consume por completo y fija cuánto producto se forma.' +
      (sob.length ? ' Sobra ' + sob.join(' y ') + ' (reactivo en exceso).' : '');
  };
  // "Conservación de la masa: $4 + 16 = 18 + 2 = 20\ \mathrm{g}$ ✓" (masa inicial de reactivos = productos + sobrantes)
  Q.verifMasaTxt = (rxId, mol0, o) => {
    o = Object.assign({ sig: 2 }, o || {});
    const res = Q.limitante(rxId, mol0), sps = Q.especiesRx(rxId);
    const izq = [], der = [];
    // Con hasta 2 decimales exactos se muestran todos, sin ceros de sobra: así la suma que ve el estudiante cuadra.
    const dec = x => [0, 1, 2].find(k => Math.abs(x * 10 ** k - Math.round(x * 10 ** k)) < 1e-6);
    const num = x => (dec(x) != null ? Q.n(x, dec(x)) : o.d != null ? Q.n(x, o.d) : Q.ns(x, o.sig));
    let mi = 0, mf = 0;
    sps.forEach((s, i) => {
      const M = Q.masaMolar(s.id);
      if (s.lado === 'r' && res.icf.ini[i] != null) { const m = clean(res.icf.ini[i] * M); izq.push(m); mi += m; }
    });
    sps.forEach((s, i) => { if (s.lado === 'p') { const m = clean(res.icf.fin[i] * Q.masaMolar(s.id)); if (m) { der.push(m); mf += m; } } });
    sps.forEach((s, i) => { if (s.lado === 'r' && res.icf.fin[i] != null && res.icf.fin[i] > 1e-12) { const m = clean(res.icf.fin[i] * Q.masaMolar(s.id)); der.push(m); mf += m; } });
    const ok = Math.abs(mi - mf) <= 1e-9 * Math.max(1, mi);
    return 'Conservación de la masa: $' + izq.map(num).join(' + ') + ' = ' + der.map(num).join(' + ') + ' = ' + num(clean(mi)) + '\\ \\mathrm{g}$' + (ok ? ' ✓' : '');
  };

  // ---------- Cadena de factores (fracciones apiladas con \cancel) ----------
  const uTex = u => (u === '%' ? '\\%' : /^[A-Za-z]{1,4}(\/[A-Za-z]{1,4})?(\^\{?-?\d\}?)?$/.test(u) ? '\\mathrm{' + u + '}' : '\\text{' + u + '}');
  const etq = q => {
    const parts = [];
    if (q.u) parts.push(uTex(q.u));
    if (q.sp) parts.push(Q.ce(q.sp));
    if (q.txt) parts.push('\\text{' + q.txt + '}');
    return parts.join('\\,');
  };
  const tok = q => (q && (q.u || q.sp || q.txt) ? [q.u || '', q.sp || '', q.txt || ''].join('|') : null);
  const val = q => (q.v == null ? '' : typeof q.v === 'string' ? q.v : q.sig ? Q.ns(q.v, q.sig) : Q.n(q.v, q.d));
  const cant = (q, tachar) => {
    const v = val(q), e = etq(q);
    if (!e) return v;
    return (v ? v + '\\ ' : '') + (tachar ? '\\cancel{' + e + '}' : e);
  };
  // ini = {v, u, sp}, factores = [{num: {v,u,sp}, den: {v,u,sp}, rel?}], fin = {v, u, sp}; o = { tol: 0.05 }
  Q.cadena = (ini, factores, fin, o) => {
    o = o || {};
    factores = factores || [];
    const nums = [ini].concat(factores.map(f => f.num)), dens = factores.map(f => f.den);
    const tn = nums.map(tok), td = dens.map(tok), cn = nums.map(() => false), cd = dens.map(() => false);
    td.forEach((k, j) => {
      if (!k) return;
      const i = tn.findIndex((x, ii) => x === k && !cn[ii]);
      if (i >= 0) { cn[i] = true; cd[j] = true; }
    });
    if (fin && tok(fin)) {
      const quedan = tn.filter((k, i) => k && !cn[i]), sinCancelar = td.filter((k, j) => k && !cd[j]);
      if (sinCancelar.length || quedan.length !== 1 || quedan[0] !== tok(fin))
        throw new Error('RQUI.cadena: las unidades no se cancelan hasta ' + tok(fin) + ' (quedan ' + quedan.concat(sinCancelar.map(x => '1/' + x)).join(', ') + ')');
    }
    if (fin && typeof fin.v === 'number' && typeof ini.v === 'number' && factores.every(f => typeof f.num.v === 'number' && typeof f.den.v === 'number')) {
      const x = factores.reduce((a, f) => a * f.num.v / f.den.v, ini.v);
      const tol = o.tol != null ? o.tol : 0.05;
      if (Math.abs(x - fin.v) > tol * Math.abs(x) + 1e-12) throw new Error('RQUI.cadena: el resultado ' + fin.v + ' no coincide con el cálculo ' + clean(x));
    }
    let tex = cant(ini, cn[0]);
    factores.forEach((f, j) => {
      const fr = '\\dfrac{' + cant(f.num, cn[j + 1]) + '}{' + cant(f.den, cd[j]) + '}';
      const rel = f.rel != null ? f.rel : (f.num.u === 'mol' && f.den.u === 'mol' && f.num.sp && f.den.sp && f.num.sp !== f.den.sp);
      tex += ' \\times ' + (rel ? '\\htmlClass{qrel}{' + fr + '}' : fr);
    });
    if (fin) tex += ' = ' + cant(fin, false);
    return tex;
  };

  // ---------- Opciones ----------
  const tolerancia = () => (typeof T().tolerancia === 'number' ? T().tolerancia : 0.02);
  const mkFmt = fmt => {
    if (typeof fmt === 'function') return fmt;
    if (typeof fmt === 'string') return v => Q.n(v) + (fmt ? '\\ ' + uTex(fmt) : '');
    if (fmt && typeof fmt === 'object') return v => (fmt.sci ? Q.sci(v, fmt.sig || 3) : fmt.sig ? Q.ns(v, fmt.sig) : Q.n(v, fmt.d)) + (fmt.u ? '\\ ' + uTex(fmt.u) : '');
    return v => Q.n(v);
  };
  // Opciones numéricas: la correcta primero; distractores {v, mis} en orden de prioridad. Descarta repetidos, no finitos,
  // los que quedan a ≤ tolerancia de la correcta o de otro distractor, y negativos si la respuesta es positiva.
  // null si no se juntan n → el generador reintenta con otros números.
  Q.opts = (ans, dis, fmt, n) => {
    n = n || 5;
    const f = mkFmt(fmt), tol = tolerancia();
    const cerca = (a, b) => Math.abs(a - b) <= tol * Math.max(Math.abs(a), Math.abs(b)) + 1e-12;
    const out = [{ t: '$' + f(ans) + '$', v: ans }];
    for (const x of dis || []) {
      if (out.length >= n) break;
      const o = typeof x === 'object' && x ? x : { v: x };
      const v = typeof o.v === 'number' ? clean(o.v) : NaN;
      if (!isFinite(v)) continue;
      if (ans > 0 && v <= 0) continue;
      if (out.some(y => cerca(y.v, v))) continue;
      const t = '$' + f(v) + '$';
      if (out.some(y => y.t === t)) continue;
      out.push({ t, v, mis: o.mis || null });
    }
    return out.length >= n ? out : null;
  };
  const normTxt = s => String(s).replace(/\$/g, '').replace(/\\[,;: ]|\s+/g, '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  Q.optsTxt = (okTex, wr, n) => {
    n = n || 5;
    const out = [{ t: okTex }], vistos = new Set([normTxt(okTex)]);
    for (const x of wr || []) {
      if (out.length >= n) break;
      const o = typeof x === 'string' ? { t: x } : x;
      if (!o || o.t == null || o.t === '') continue;
      const k = normTxt(o.t);
      if (vistos.has(k)) continue;
      vistos.add(k); out.push({ t: o.t, mis: o.mis || null });
    }
    return out.length >= n ? out : null;
  };
  // Orden en pantalla de opciones numéricas (como app.js con sort: true): de menor a mayor; c = índice de la correcta.
  Q.ordenar = o => { const idx = o.map((_, i) => i).sort((a, b) => o[a].v - o[b].v); return { o: idx.map(i => o[i]), c: idx.indexOf(0) }; };

  // ---------- Entrada del usuario ----------
  // "6,02e23", "6,02x10^23", "6.02 × 10^{23}", "−0,5", "1 000,5" → número (NaN si no se entiende).
  Q.numUsuario = str => {
    let s = String(str == null ? '' : str).trim().replace(/[\s\u00a0\u2009]+/g, '').replace(/[−–]/g, '-').replace(/\{,\}/g, ',');
    if (!s) return NaN;
    let exp = 0;
    let m = s.match(/^(.*?)(?:[x×·*]|\\times|\\cdot)10\^?\{?\(?([+-]?\d+)\)?\}?$/i);
    if (m) { s = m[1]; exp = parseInt(m[2], 10); }
    else if ((m = s.match(/^(.*?)[eE]([+-]?\d+)$/))) { s = m[1]; exp = parseInt(m[2], 10); }
    else if ((m = s.match(/^10\^\{?\(?([+-]?\d+)\)?\}?$/))) { s = '1'; exp = parseInt(m[1], 10); }
    if (s.includes(',') && s.includes('.')) {
      const dp = Math.max(s.lastIndexOf(','), s.lastIndexOf('.'));
      s = s.slice(0, dp).replace(/[.,]/g, '') + '.' + s.slice(dp + 1);
    } else s = s.replace(',', '.');
    if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(s)) return NaN;
    return clean(parseFloat(s) * Math.pow(10, exp));
  };
  // Nombres: minúsculas, sin tildes, espacios simples, "hierro ( III )" → "hierro(iii)".
  Q.normNombre = str => String(str == null ? '' : str).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ').trim().replace(/\s*\(\s*/g, '(').replace(/\s*\)/g, ')');

  // ---------- Fórmula para <text> de SVG ----------
  const escX = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  Q.svgF = id => {
    id = ident(id);
    let out = '', off = 0, buf = '';
    const dy = to => { const d = to - off; off = to; return d ? ' dy="' + d + '"' : ''; };
    const flush = () => { if (!buf) return; out += off ? '<tspan' + dy(0) + '>' + escX(buf) + '</tspan>' : escX(buf); buf = ''; };
    let s = id.replace(/\s+/g, ''), carga = '';
    const mc = s.match(/\^\{?(\d*[+-]|[+-]\d*)\}?$/);
    if (mc) { const t = mc[1].replace(/[+-]/, ''), sg = mc[1].includes('-') ? '\u2212' : '+'; carga = t + sg; s = s.slice(0, mc.index); }
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (/\d/.test(c)) {
        let j = i; while (j + 1 < s.length && /\d/.test(s[j + 1])) j++;
        const d = s.slice(i, j + 1), prev = s[i - 1];
        if (prev && /[A-Za-z)\]]/.test(prev)) { flush(); out += '<tspan class="qsub" font-size="70%"' + dy(3) + '>' + d + '</tspan>'; }
        else buf += d;
        i = j;
      } else if (c === '*') buf += '\u00b7';
      else buf += c;
    }
    flush();
    if (carga) out += '<tspan class="qsup" font-size="70%"' + dy(-5) + '>' + carga + '</tspan>';
    if (off) out += '<tspan' + dy(0) + '>\u200b</tspan>';
    return out;
  };

  // Bloques de una solución en el orden en que se leen: { k: 'ecuacion'|'masas'|'cadena'|'icf'|'texto'|'paso', cab, h }.
  // Los usan Q.sol y expl-cursos.js (ahí cada bloque es un paso con su «¿Por qué?»).
  Q.solBloques = s => {
    const L = RF(), out = [];
    if (!s || typeof s !== 'object' || !L) return out;
    const km = (x, d) => L.km(x, d);
    const disp = x => '<div class="tex-d">' + km(x, true) + '</div>';
    const rxId = typeof s.ecuacion === 'string' && tab('reacciones')[s.ecuacion] ? s.ecuacion : null;
    if (s.ecuacion) {
      let h = disp(rxId ? Q.rxTex(rxId, s.ecOpc) : String(s.ecuacion));
      if (rxId && s.tablaVerif !== false) h += '<p class="sol-p qsol-nota">Verificación de átomos:</p><div class="tex-d qsol-tab">' + km(Q.tablaVerif(rxId), true) + '</div>';
      out.push({ k: 'ecuacion', cab: '<p class="sol-p qsol-t"><b>Ecuación balanceada:</b></p>', h });
    }
    if (s.masasMolares && s.masasMolares.length)
      out.push({ k: 'masas', cab: '<p class="sol-p qsol-t"><b>Masas molares:</b></p>', h: disp('\\begin{aligned}' + s.masasMolares.map(id => Q.masaMolarTex(id, true)).join('\\\\') + '\\end{aligned}') });
    let icf = null;
    if (s.icf) {
      const ir = s.icf.rx || rxId, res = Q.limitante(ir, s.icf.mol0), op = { sig: s.icf.sig || 2, d: s.icf.d };
      let h = '<div class="tex-d qsol-tab">' + km(Q.icfTex(ir, res, op), true) + '</div>';
      if (s.icf.txt !== false) h += '<p class="sol-p">' + L.tex(typeof s.icf.txt === 'string' ? s.icf.txt : Q.limTxt(res, op)) + '</p>';
      icf = { k: 'icf', cab: '<p class="sol-p qsol-t"><b>Tabla Inicial / Cambio / Final (mol):</b></p>', h };
    }
    const cads = s.cadenas || [], antes = s.icf && s.icf.antesDe != null ? s.icf.antesDe : cads.length;
    let cab = '<p class="sol-p qsol-t"><b>Factores de conversión:</b></p>';
    // Si la tabla I/C/F va antes de la primera cadena, el rótulo de los factores ya salió (así se veía siempre).
    cads.forEach((c, i) => {
      if (i === antes && icf) { if (cab) { icf.cab = cab + icf.cab; cab = ''; } out.push(icf); icf = null; }
      out.push({ k: 'cadena', cab, t: c.t || '', h: (c.t ? '<p class="sol-p">' + L.tex(c.t) + '</p>' : '') + '<div class="tex-d qsol-cad">' + km((c.izq ? c.izq + ' = ' : '') + Q.cadena(c.ini, c.factores, c.fin), true) + '</div>' });
      cab = '';
    });
    if (icf) out.push(icf);
    (s.pasos || []).forEach(b => out.push(typeof b === 'string' ? { k: 'texto', t: b, h: '<p class="sol-p">' + L.tex(b) + '</p>' } : { k: 'paso', h: L.pasos(b) }));
    return out;
  };

  // ---------- Solución tipo pizarra (§4.4) ----------
  Q.sol = s => {
    const L = RF();
    if (!s) return '';
    if (!L) return '';
    if (typeof s === 'string') return L.tex(s);
    let h = '<div class="sol qsol">';
    if (s.datos && s.datos.length) h += '<div class="sol-row"><b>Datos:</b><span class="sol-datos">' + s.datos.map(d => '<span>' + L.tex('$' + d + '$') + '</span>').join('') + '</span></div>';
    if (s.piden) h += '<p class="sol-p"><b>Qué piden:</b> ' + L.tex(s.piden) + '</p>';
    if (s.idea) h += '<p class="sol-p"><b>Idea química:</b> ' + L.tex(s.idea) + '</p>';
    Q.solBloques(s).forEach(b => { h += (b.cab || '') + b.h; });
    if (s.fig && L.fig) h += L.fig(s.fig);
    if (s.res) h += L.caja(s.res);
    if (s.verif) h += '<p class="sol-p"><b>Verificación:</b> ' + L.tex(s.verif) + '</p>';
    return h + '</div>';
  };
})();
