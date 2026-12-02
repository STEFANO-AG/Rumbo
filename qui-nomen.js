/* Rumbo · Nomenclatura inorgánica por reglas (window.RQUI.nom) — diseño §4.2 · subtarea T04.
 *
 * Genera los nombres sistemático, Stock y tradicional de cualquier especie del catálogo (compuestos e iones)
 * aplicando reglas (prefijos numéricos, números romanos, -oso/-ico, hipo-/per-, -uro/-ato/-ito, hidrógeno-),
 * lee nombres escritos por el alumno (mayúsculas, tildes, espacios, "cinc"/"zinc") y arma fórmulas por el
 * método de intercambio de cargas ("cruce"). La tabla `nombres` de qui-cat-especies.js es la tabla de
 * VALIDACIÓN: las pruebas (pruebas/qui-t-nomen.js y qui-t-catalogo.js) exigen que las reglas la reproduzcan.
 *
 * Convenciones (las mismas de la cabecera de qui-cat-especies.js):
 *  Sistemática ("oxo"): prefijo numérico cuando el subíndice es > 1; "mono" solo en "monóxido"; elisión solo
 *    ante "óxido" (monóxido, tetróxido, pentóxido, heptóxido). Peróxidos por composición (dióxido de disodio).
 *    Oxoaniones: [hidrogeno|dihidrogeno] + prefijo(O) + "oxo" + [di] + raíz + "ato" + (romano).
 *    Oxácidos: oxoanión + " de hidrógeno". Oxisales: oxoanión + " de " + catión con Stock (sin multiplicadores).
 *  Stock: romano solo si el elemento tiene más de un estado de oxidación positivo (qui-cat-elementos.js `ox`).
 *    No se usa en hidruros no metálicos, hidrácidos ni oxácidos.
 *  Tradicional: valencia única → "de" + nombre (la forma adjetiva "sódico" se acepta al leer);
 *    dos estados → -oso/-ico (raíces de qui-cat-elementos.js; manganeso y cromo como metales: +2 -oso, +3 -ico;
 *    manganeso(IV) sin nombre). Óxidos ácidos: "anhídrido"; óxidos neutros y el dióxido de nitrógeno: null.
 *    Oxácidos: "ácido" + hipo-…-oso / -oso / -ico / per-…-ico; oxisales -ito / -ato.
 *
 * API (todas puras; leen window.RQUI_CAT en cada llamada; necesitan RQUI.parse de qui-motor.js):
 *  nombres(id)              → { sis, stock, trad, ac?, comun? } (iones: { sis, stock, trad, comun })
 *  nombre(id, sistema?)     → string | null   (sin sistema: stock → sis → trad → ac → comun)
 *  validos(id, sistema?)    → [nombres normalizados aceptados]; sin sistema: todos los sistemas + alias del catálogo
 *  coincide(id, str, sist?) → bool
 *  desdeNombre(str, sist?)  → id | null      leer(str) → { id, sistemas: [...] } | null
 *  cruce(cationId, anionId) → { id, pasos, nCat, nAn, sinSimplificar:{nCat,nAn}, tex } (lanza si no está en el catálogo)
 *  sufijo(el, ox)           → 'hipo-oso' | 'oso' | 'ico' | 'per-ico' | null
 *  adjetivo(el, ox)         → 'férrico', 'sulfúrico', …  | null
 *  romano(n)                → 'III'
 *  clase(id)                → clase del catálogo (o la de las reglas si la especie no la trae)
 *  claseReglas(id)          → clase deducida solo de la fórmula
 *  iones(id)                → ['Fe^3+', 'O^2-'] | null      unidades(id) → [[ionId, n], …] | null
 *  formula(partes)          → id por intercambio: formula([['Fe^3+', 2], ['O^2-', 3]]) = 'Fe2O3'
 *  distractores(id, sist?)  → [{ t, mis, sistema }] nombres equivocados típicos (-oso/-ico cambiado, Stock
 *                             equivocado, prefijos cambiados); nunca coinciden con un nombre válido de `id`
 *  norm(str)                → normalización usada para comparar
 *  SISTEMAS, ETIQUETAS      → ['sis','stock','trad','ac','comun'] y sus nombres en español
 */
(function () {
  'use strict';
  const W = window;
  const Q = W.RQUI = W.RQUI || {};
  const N = Q.nom = {};
  const tab = k => (W.RQUI_CAT && W.RQUI_CAT[k]) || {};
  const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const EL = el => tab('elementos')[el] || null;

  N.SISTEMAS = ['sis', 'stock', 'trad', 'ac', 'comun'];
  N.ETIQUETAS = { sis: 'sistemática', stock: 'Stock', trad: 'tradicional', ac: 'en disolución acuosa', comun: 'nombre común' };

  // ---------- Normalización ----------
  const normBase = s => String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/\s+/g, ' ').trim().replace(/\s*\(\s*/g, '(').replace(/\s*\)/g, ')');
  N.norm = s => {
    const b = (Q.normNombre ? Q.normNombre(s) : normBase(s));
    return b.replace(/[.;:]+$/, '').replace(/\s*-\s*/g, '-').replace(/\bzinc/g, 'cinc').trim();
  };

  // ---------- Prefijos y números romanos ----------
  const PRE = ['', '', 'di', 'tri', 'tetra', 'penta', 'hexa', 'hepta', 'octa', 'nona', 'deca'];
  const pre = n => (n > 1 ? PRE[n] || String(n) : '');
  const OXIDO = { 1: 'monóxido', 2: 'dióxido', 3: 'trióxido', 4: 'tetróxido', 5: 'pentóxido', 6: 'hexóxido', 7: 'heptóxido', 8: 'octóxido' };
  N.romano = n => {
    n = Math.round(Math.abs(n));
    if (!n) return '0';
    const V = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
    let s = '';
    for (const [v, r] of V) while (n >= v) { s += r; n -= v; }
    return s;
  };
  const rom = n => '(' + N.romano(n) + ')';

  // ---------- Raíces y sufijos ----------
  // Raíz para -uro / -ito / -ato (sulfuro, sulfito, sulfato) y, con ICO, para -oso / -ico (sulfuroso, sulfúrico).
  const URO = { F: 'fluor', Cl: 'clor', Br: 'brom', I: 'yod', S: 'sulf', Se: 'selen', N: 'nitr', P: 'fosf', As: 'arsen', C: 'carb', Si: 'silic', B: 'bor' };
  const ATO = { S: 'sulf', Se: 'selen', N: 'nitr', P: 'fosf', As: 'arsen', C: 'carbon', Si: 'silic', B: 'bor', Cl: 'clor', Br: 'brom', I: 'yod', Mn: 'mangan', Cr: 'crom' };
  const ICO = { S: 'sulfur', P: 'fosfor', Fe: 'ferr', Cu: 'cupr', Pb: 'plumb', Sn: 'estann', Au: 'aur', Hg: 'mercur', Co: 'cobalt', Ni: 'niquel' };
  // Estados con nombre tradicional (sin importar el papel del elemento). Los metales que no están aquí se
  // deducen de `ox` en qui-cat-elementos.js: un estado positivo → -ico; dos → -oso / -ico.
  const HAL = { 1: 'hipo-oso', 3: 'oso', 5: 'ico', 7: 'per-ico' };
  const SUF = {
    Cl: HAL, Br: HAL, I: HAL,
    S: { 2: 'hipo-oso', 4: 'oso', 6: 'ico' }, Se: { 2: 'hipo-oso', 4: 'oso', 6: 'ico' },
    N: { 1: 'hipo-oso', 3: 'oso', 5: 'ico' }, P: { 1: 'hipo-oso', 3: 'oso', 5: 'ico' }, As: { 3: 'oso', 5: 'ico' },
    C: { 2: 'oso', 4: 'ico' }, Si: { 4: 'ico' }, B: { 3: 'ico' },
    Mn: { 2: 'oso', 3: 'ico', 6: 'ico', 7: 'per-ico' }, Cr: { 2: 'oso', 3: 'ico', 6: 'ico' }
  };
  // Forma adjetiva de metales con un solo estado (solo se ACEPTA al leer; el nombre generado usa "de sodio").
  const ADJ1 = { Li: 'lítico', Na: 'sódico', K: 'potásico', Rb: 'rubídico', Cs: 'césico', Be: 'berílico', Mg: 'magnésico', Ca: 'cálcico',
    Sr: 'estróncico', Ba: 'bárico', Al: 'alumínico', Zn: 'cíncico', Ag: 'argéntico' };

  const ACENTO = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' };
  const acentoFinal = r => { const m = r.match(/^(.*)([aeiou])([^aeiou]*)$/); return m ? m[1] + ACENTO[m[2]] + m[3] : r; };
  const positivos = el => { const e = EL(el); return e && e.ox ? e.ox.filter(v => v > 0) : []; };
  const multi = el => positivos(el).length > 1;
  const nombreEl = el => { const e = EL(el); if (!e || !e.nombre) throw new Error('Elemento sin nombre en el catálogo: ' + el); return e.nombre; };

  N.sufijo = (el, ox) => {
    if (SUF[el]) return SUF[el][ox] || null;
    const p = positivos(el);
    if (!p.includes(ox)) return null;
    if (p.length === 1) return 'ico';
    if (p.length === 2) return ox === p[0] ? 'oso' : 'ico';
    return null;
  };
  N.adjetivo = (el, ox) => {
    const s = N.sufijo(el, ox);
    if (!s) return null;
    const e = EL(el), r = e && e.raices, k = s.replace('-', '_');
    if (r && r[k]) return r[k];
    const raiz = ICO[el] || ATO[el];
    if (!raiz) return null;
    return { 'hipo-oso': 'hipo' + raiz + 'oso', oso: raiz + 'oso', ico: acentoFinal(raiz) + 'ico', 'per-ico': 'per' + acentoFinal(raiz) + 'ico' }[s];
  };
  const palabraOxo = (el, suf, nx) => {
    const r = ATO[el];
    if (!r || !suf) return null;
    const d = nx > 1 ? pre(nx) : '';
    return { 'hipo-oso': 'hipo' + d + r + 'ito', oso: d + r + 'ito', ico: d + r + 'ato', 'per-ico': 'per' + d + r + 'ato' }[suf];
  };

  // ---------- Iones ----------
  // Nombres retenidos (no salen de reglas). base = palabra que se usa dentro del nombre del compuesto.
  const RET = {
    'OH^-': { base: 'hidróxido' }, 'O2^2-': { base: 'peróxido' }, 'CN^-': { base: 'cianuro' }, 'N3^-': { base: 'azida' },
    'CH3COO^-': { base: 'acetato', org: true },
    'NH4^+': { base: 'amonio' }, 'H3O^+': { base: 'hidronio' }, 'H^+': { base: 'hidrógeno' }
  };
  const cuerpo = id => String(id).split('^')[0];
  const carga = id => Q.parse(id).carga;

  // Información de un anión (con `ox`/`suf` opcionales para fabricar distractores).
  function infoAnion(id, alt) {
    if (RET[id]) return { id, tipo: RET[id].org ? 'org' : 'ret', comun: RET[id].base, sis: null, trad: null, carga: carga(id) };
    const p = Q.parse(id), els = Object.keys(p.comp);
    if (els.length === 1 && p.comp[els[0]] === 1) {
      const el = els[0];
      const w = el === 'O' ? 'óxido' : el === 'H' ? 'hidruro' : URO[el] ? URO[el] + 'uro' : null;
      return { id, tipo: 'mono', el, comun: w, sis: null, trad: null, carga: p.carga };
    }
    const xs = els.filter(e => e !== 'H' && e !== 'O');
    if (xs.length !== 1 || !p.comp.O) return null;
    const X = xs[0], h = p.comp.H || 0, nx = p.comp[X], no = p.comp.O;
    const ox = alt && alt.ox != null ? alt.ox : (p.carga - h + 2 * no) / nx;
    const suf = alt && alt.suf ? alt.suf : N.sufijo(X, ox);
    const base = palabraOxo(X, suf, nx);
    if (!base) return null;
    const hp = h ? pre(h) + 'hidrogeno' : '';
    const sis = hp + pre(no) + 'oxo' + (nx > 1 ? pre(nx) : '') + ATO[X] + 'ato' + rom(ox);
    let trad = null;
    const tot = h - p.carga;
    if (h && tot === 2 && h === 1) trad = 'bi' + base;
    else if (h && tot === 3) trad = h === 1 ? base + ' ácido' : h === 2 ? base + ' diácido' : null;
    const extra = [];
    if (h && tot === 2 && h === 1) extra.push(base + ' ácido');
    if (h && tot === 3 && h === 1) extra.push(base + ' monoácido');
    return { id, tipo: 'oxo', el: X, ox, suf, h, nx, no, base, comun: hp + base, sis, trad, tradAlt: extra, carga: p.carga,
      sis05: pre(no) + 'oxido' + (nx > 1 ? pre(nx) : '') + ATO[X] + 'ato' };
  }

  // Información de un catión (con `ox` opcional para distractores).
  function infoCation(id, alt) {
    if (RET[id]) return { id, poli: true, base: RET[id].base, stockBase: RET[id].base, multi: false, carga: carga(id) };
    const p = Q.parse(id), el = Object.keys(p.comp)[0];
    const q = alt && alt.ox != null ? alt.ox : p.carga;
    const m = multi(el), nom = nombreEl(el);
    return { id, el, poli: false, base: nom, carga: q, multi: m, stockBase: nom + (m ? rom(q) : ''), adj: m ? N.adjetivo(el, q) : null, adj1: m ? null : ADJ1[el] || null };
  }
  // Nombre tradicional "palabra + catión": "óxido férrico", "óxido de sodio", "nitrato de amonio".
  const tradCon = (w, c) => (c.poli || !c.multi ? w + ' de ' + c.base : c.adj ? w + ' ' + c.adj : null);
  const tradAdj1 = (w, c) => (!c.poli && !c.multi && c.adj1 ? w + ' ' + c.adj1 : null);

  function nombresIon(id) {
    const i = tab('iones')[id], q = i && i.carga != null ? i.carga : carga(id);
    if (q > 0) {
      if (RET[id]) return { sis: null, stock: null, trad: null, comun: 'ion ' + RET[id].base, _v: {} };
      const c = infoCation(id);
      return { sis: null, stock: 'ion ' + c.stockBase, trad: c.multi ? (c.adj ? 'ion ' + c.adj : null) : 'ion ' + c.base, _v: { trad: c.adj1 ? ['ion ' + c.adj1] : [] } };
    }
    const a = infoAnion(id);
    if (!a) return { sis: null, stock: null, trad: null, _v: {} };
    return { sis: a.sis, stock: null, trad: a.trad, comun: a.comun, _v: { comun: ['ion ' + a.comun], sis: a.sis ? ['ion ' + a.sis] : [], trad: a.trad ? ['ion ' + a.trad] : [] } };
  }

  // ---------- Fórmulas por intercambio ----------
  const atomos = id => { const c = Q.parse(id).comp; let s = 0; for (const k in c) s += c[k]; return s; };
  N.formula = partes => {
    let ps = partes.map(x => (Array.isArray(x) ? x : [x.id, x.n]));
    const org = ps.findIndex(([id]) => RET[id] && RET[id].org);
    if (org > 0) ps = [ps[org]].concat(ps.filter((x, i) => i !== org));
    const varios = ps.length > 2;
    return ps.map(([id, n]) => {
      const b = cuerpo(id), poli = atomos(id) > 1;
      if (n === 1) return id === 'OH^-' && varios ? '(OH)' : b;
      return poli ? '(' + b + ')' + n : b + n;
    }).join('');
  };
  const mcd = (a, b) => (b ? mcd(b, a % b) : Math.abs(a));

  // Mapa fórmula → [catión, anión] de todas las combinaciones binarias de iones del catálogo.
  let MAPA = null, MAPA_REF = null;
  function mapa() {
    const I = tab('iones');
    if (MAPA && MAPA_REF === I) return MAPA;
    MAPA = new Map(); MAPA_REF = I;
    const cats = Object.keys(I).filter(k => I[k].carga > 0 && k !== 'H3O^+');
    const ans = Object.keys(I).filter(k => I[k].carga < 0);
    for (const c of cats) for (const a of ans) {
      if (c === 'H^+' && (a === 'H^-' || a === 'OH^-' || (RET[a] && RET[a].org) || Q.parse(a).comp.H)) continue;
      const qc = I[c].carga, qa = -I[a].carga, g = mcd(qc, qa);
      const f = N.formula([[c, qa / g], [a, qc / g]]);
      if (!MAPA.has(f)) MAPA.set(f, [c, a]);
    }
    return MAPA;
  }
  const sinHidrato = id => String(id).split('*')[0];

  N.iones = id => {
    const c = tab('compuestos')[id];
    if (c && Array.isArray(c.iones) && c.iones.length) return c.iones.slice();
    const m = mapa().get(sinHidrato(id));
    return m ? m.slice() : null;
  };
  // Cantidad de cada ion: la única combinación (1–8) que es neutra y reproduce la fórmula.
  const UC = new Map();
  N.unidades = id => {
    const io = N.iones(id);
    if (!io) return null;
    const clave = id + '|' + io.join(',');
    if (UC.has(clave)) return UC.get(clave).map(x => x.slice());
    const I = tab('iones'), base = sinHidrato(id), qs = io.map(i => (I[i] ? I[i].carga : carga(i)));
    let res = null;
    const n = io.map(() => 1);
    const rec = k => {
      if (res) return;
      if (k === io.length) {
        if (qs.reduce((s, q, i) => s + q * n[i], 0) !== 0) return;
        if (N.formula(io.map((x, i) => [x, n[i]])) === base) res = io.map((x, i) => [x, n[i]]);
        return;
      }
      for (let v = 1; v <= 8 && !res; v++) { n[k] = v; rec(k + 1); }
    };
    rec(0);
    UC.set(clave, res);
    return res ? res.map(x => x.slice()) : null;
  };

  // ---------- Clase por reglas ----------
  const NEUTROS = new Set(['CO', 'NO', 'N2O']);   // óxidos no metálicos que no forman ácido con agua
  N.claseReglas = id => {
    if (own(tab('iones'), id) || Q.parse(id).carga) return Q.parse(id).carga > 0 ? 'cation' : 'anion';
    if (String(id).includes('*')) return N.claseReglas(sinHidrato(id));
    const p = Q.parse(id), els = Object.keys(p.comp);
    if (els.length === 1) return 'elemento';
    const io = N.iones(id);
    if (io) {
      const I = tab('iones'), cats = io.filter(i => (I[i] ? I[i].carga : carga(i)) > 0), ans = io.filter(i => !cats.includes(i));
      if (cats.length === 1 && cats[0] === 'H^+') {
        const a = ans[0];
        if (a === 'O^2-') return 'hidruro-no-metalico';
        if (a === 'O2^2-') return 'peroxido';
        const ia = infoAnion(a);
        return ia && ia.tipo === 'oxo' ? 'oxacido' : 'hidracido';
      }
      if (cats.length > 1) return 'sal-doble';
      if (ans.length > 1) return ans.includes('OH^-') ? 'sal-basica' : 'sal-binaria';
      const a = ans[0];
      if (a === 'O^2-') return 'oxido-basico';
      if (a === 'O2^2-') return 'peroxido';
      if (a === 'H^-') return 'hidruro-metalico';
      if (a === 'OH^-') return 'hidroxido';
      const ia = infoAnion(a);
      if (ia && ia.tipo === 'oxo') return ia.h ? 'sal-acida' : 'oxisal';
      if (ia && ia.tipo === 'org') return 'oxisal';
      return 'sal-binaria';
    }
    if (els.length === 2) {
      const [X, Y] = els;
      if (Y === 'O' && X !== 'H') return NEUTROS.has(id) ? 'oxido-neutro' : 'oxido-acido';
      if (Y === 'H' && p.comp[X] === 1) return 'hidruro-no-metalico';
    }
    return 'molecular';
  };
  N.clase = id => {
    const c = tab('compuestos')[id];
    if (c && c.clase) return c.clase;
    const i = tab('iones')[id];
    if (i) return i.tipo || (i.carga > 0 ? 'cation' : 'anion');
    return N.claseReglas(id);
  };

  // ---------- Nombres por reglas ----------
  // alt: { cat: ox del catión, an: {ox,suf} del anión, x: ox del elemento central covalente, swap: true }
  function reglas(id, alt) {
    alt = alt || {};
    if (own(tab('iones'), id)) return nombresIon(id);
    const vacio = () => ({ sis: null, stock: null, trad: null, _v: { sis: [], stock: [], trad: [], ac: [] } });
    const r = vacio(), v = r._v;
    if (String(id).includes('*')) {
      const b = reglas(sinHidrato(id), alt), n = Q.parse(id).hidrato.n;
      const hid = (n === 1 ? 'mono' : pre(n)) + 'hidratado', hid2 = (n === 1 ? 'mono' : pre(n)) + 'hidrato';
      for (const k of ['sis', 'stock', 'trad']) {
        r[k] = b[k] ? b[k] + ' ' + hid : null;
        v[k] = (b._v[k] || []).map(x => x + ' ' + hid);
      }
      if (b.stock) v.stock.push(b.stock + ' ' + hid2, b.stock + '-agua (1/' + n + ')');
      return r;
    }
    const cl = N.claseReglas(id), p = Q.parse(id), els = Object.keys(p.comp);
    if (cl === 'elemento' || (cl === 'molecular' && !binCov(id))) return r;
    const u = N.unidades(id);
    if (u) {
      const I = tab('iones'), esCat = i => (I[i] ? I[i].carga : carga(i)) > 0;
      const cats = u.filter(([i]) => esCat(i)), ans = u.filter(([i]) => !esCat(i));
      const C = cats.map(([i]) => infoCation(i, cats.length === 1 && alt.cat != null ? { ox: alt.cat } : null));
      const c = C[0], nC = cats[0][1];
      if (cl === 'hidruro-no-metalico') return r;   // agua: solo nombre común
      if (cl === 'hidracido') {
        const a = infoAnion(ans[0][0]), nH = nC;
        r.sis = a.comun + ' de ' + pre(nH) + 'hidrógeno';
        r.ac = 'ácido ' + a.comun.replace(/uro$/, '') + 'hídrico';
        return r;
      }
      if (cl === 'oxacido') {
        const a = infoAnion(ans[0][0], alt.an);
        if (!a) return r;
        r.sis = a.sis + ' de hidrógeno';
        const adj = a.suf ? adjDeSuf(a.el, a.suf) : null;
        r.trad = adj ? 'ácido ' + adj : null;
        v.sis.push(pre(nC) + 'hidrogeno(' + a.sis05 + ')');
        return r;
      }
      if (cl === 'peroxido') {
        const nO = p.comp.O, nM = c.poli ? nC : p.comp[c.el];
        const a = alt.swap ? [nM, nO] : [nO, nM];
        r.sis = (OXIDO[a[0]] || pre(a[0]) + 'óxido') + ' de ' + pre(a[1]) + c.base;
        r.stock = 'peróxido de ' + c.stockBase;
        r.trad = tradCon('peróxido', c);
        const t1 = tradAdj1('peróxido', c); if (t1) v.trad.push(t1);
        return r;
      }
      if (cl === 'sal-doble') {
        const a = infoAnion(ans[0][0], alt.an), w = a.comun;
        const j = C.map(x => x.stockBase), j2 = j.slice().reverse();
        r.sis = a.sis ? a.sis + ' de ' + j.join(' y ') : null;
        r.stock = w + ' de ' + j.join(' y ');
        r.trad = w + ' doble de ' + j.join(' y ');
        if (a.sis) v.sis.push(a.sis + ' de ' + j2.join(' y '));
        v.stock.push(w + ' de ' + j2.join(' y '));
        v.trad.push(w + ' doble de ' + j2.join(' y '));
        return r;
      }
      if (cl === 'sal-basica') {
        const nOH = ans.find(([i]) => i === 'OH^-')[1], X = infoAnion(ans.find(([i]) => i !== 'OH^-')[0], alt.an);
        const hx = (nOH > 1 ? pre(nOH) : '') + 'hidroxi';
        const xs = X.sis || (X.tipo === 'mono' ? X.comun : null);
        r.sis = xs ? hx + xs + ' de ' + c.stockBase : null;
        r.stock = hx + X.comun + ' de ' + c.stockBase;
        r.trad = tradCon(X.comun + ' básico', c);
        const orden = ['hidróxido', X.comun].sort((a, b) => N.norm(a) < N.norm(b) ? -1 : 1).join(' ');
        v.stock.push(orden + ' de ' + c.stockBase);
        if (xs) v.sis.push(orden + ' de ' + c.stockBase);
        return r;
      }
      const a = infoAnion(ans[0][0], alt.an), nA = ans[0][1];
      if (!a) return r;
      if (cl === 'oxisal' || cl === 'sal-acida') {
        const w = a.comun;
        r.sis = a.sis ? a.sis + ' de ' + c.stockBase : null;
        r.stock = w + ' de ' + c.stockBase;
        r.trad = tradCon(a.trad || w, c);
        const t1 = tradAdj1(a.trad || w, c); if (t1) v.trad.push(t1);
        for (const x of a.tradAlt || []) { const t = tradCon(x, c); if (t) v.trad.push(t); }
        return r;
      }
      // Binarios iónicos: óxidos básicos, hidruros metálicos, sales binarias, hidróxidos.
      const w = a.comun;
      const [k1, k2] = alt.swap ? [nC, nA] : [nA, nC];
      if (a.tipo === 'mono' || a.id === 'OH^-') {
        r.sis = (w === 'óxido' ? OXIDO[k1] : pre(k1) + w) + ' de ' + pre(k2) + c.base;
        if (w !== 'óxido' && k1 === 1 && !alt.swap) v.sis.push('mono' + r.sis);
      } else r.sis = null;   // anión poliatómico sin nombre sistemático (azida)
      r.stock = w + ' de ' + c.stockBase;
      r.trad = tradCon(w, c);
      const t1 = tradAdj1(w, c); if (t1) v.trad.push(t1);
      return r;
    }
    // Covalentes sin iones del catálogo
    if (cl === 'oxido-acido' || cl === 'oxido-neutro') {
      const X = els[0], a = p.comp[X], b = p.comp.O, ox = alt.x != null ? alt.x : 2 * b / a;
      const [k1, k2] = alt.swap ? [a, b] : [b, a];
      r.sis = (OXIDO[k1] || pre(k1) + 'óxido') + ' de ' + pre(k2) + nombreEl(X);
      r.stock = 'óxido de ' + nombreEl(X) + (multi(X) ? rom(ox) : '');
      if (!multi(X)) v.stock.push('óxido de ' + nombreEl(X) + rom(ox));
      const adj = cl === 'oxido-neutro' && alt.x == null ? null : N.adjetivo(X, ox);
      r.trad = adj ? 'anhídrido ' + adj : null;
      return r;
    }
    if (cl === 'hidruro-no-metalico') {
      const X = els[0], n = p.comp.H;
      r.sis = (alt.swap ? pre(p.comp[X]) + 'hidruro de ' + pre(n) : pre(n) + 'hidruro de ') + nombreEl(X);
      return r;
    }
    if (cl === 'molecular' && els.length === 2 && binCov(id)) {
      const [X, Y] = els, a = p.comp[X], b = p.comp[Y], qY = Math.min.apply(null, EL(Y).ox), ox = alt.x != null ? alt.x : -qY * b / a;
      const w = URO[Y] + 'uro', [k1, k2] = alt.swap ? [a, b] : [b, a];
      r.sis = pre(k1) + w + ' de ' + pre(k2) + nombreEl(X);
      r.stock = w + ' de ' + nombreEl(X) + (multi(X) ? rom(ox) : '');
      if (!multi(X)) v.stock.push(w + ' de ' + nombreEl(X) + rom(ox));
      if (b === 1) v.sis.push('mono' + r.sis);
      return r;
    }
    return r;
  }
  // Binario covalente nombrable: X_a Y_b con Y no metal de estado negativo (no H ni O) y X con nombre.
  function binCov(id) {
    const els = Object.keys(Q.parse(id).comp);
    if (els.length !== 2) return false;
    const [X, Y] = els, eY = EL(Y);
    return !!(EL(X) && eY && Y !== 'H' && Y !== 'O' && URO[Y] && eY.ox && Math.min.apply(null, eY.ox) < 0);
  }
  function adjDeSuf(el, suf) {
    const ox = Object.keys(SUF[el] || {}).find(k => SUF[el][k] === suf);
    if (ox != null) return N.adjetivo(el, +ox);
    const raiz = ICO[el] || ATO[el];
    if (!raiz) return null;
    return { 'hipo-oso': 'hipo' + raiz + 'oso', oso: raiz + 'oso', ico: acentoFinal(raiz) + 'ico', 'per-ico': 'per' + acentoFinal(raiz) + 'ico' }[suf];
  }

  N.nombres = id => {
    const r = reglas(id);
    const out = { sis: r.sis || null, stock: r.stock || null, trad: r.trad || null };
    if (r.ac) out.ac = r.ac;
    const c = tab('compuestos')[id];
    if (r.comun) out.comun = r.comun;
    else if (c && c.nombres && c.nombres.comun) out.comun = c.nombres.comun;
    return out;
  };
  N.nombre = (id, sistema) => {
    const r = N.nombres(id);
    if (sistema) return r[sistema] || null;
    for (const k of N.SISTEMAS) if (r[k]) return r[k];
    return null;
  };

  // ---------- Nombres aceptados ----------
  N.validos = (id, sistema) => {
    const r = reglas(id), nb = N.nombres(id), v = r._v || {}, out = [];
    const sist = sistema ? (sistema === 'trad' ? ['trad', 'ac'] : [sistema]) : N.SISTEMAS;
    for (const k of sist) {
      if (nb[k]) out.push(nb[k]);
      for (const x of v[k] || []) out.push(x);
    }
    if (!sistema) {
      const e = tab('compuestos')[id] || tab('iones')[id];
      for (const a of (e && e.alias) || []) out.push(a);
      if (e && e.nombres) for (const k in e.nombres) if (e.nombres[k]) out.push(e.nombres[k]);
    }
    return [...new Set(out.filter(Boolean).map(N.norm))];
  };
  N.coincide = (id, str, sistema) => { const s = N.norm(str); return !!s && N.validos(id, sistema).includes(s); };

  // Índice nombre normalizado → [{id, sistema}] de todo el catálogo (compuestos e iones).
  let IDX = null, IDX_REF = null;
  function indice() {
    const C = tab('compuestos'), I = tab('iones');
    if (IDX && IDX_REF && IDX_REF[0] === C && IDX_REF[1] === I && IDX_REF[2] === Object.keys(C).length + Object.keys(I).length) return IDX;
    IDX = new Map();
    const add = (n, id, s) => { if (!IDX.has(n)) IDX.set(n, []); const l = IDX.get(n); if (!l.some(x => x.id === id && x.sistema === s)) l.push({ id, sistema: s }); };
    for (const id of Object.keys(C).concat(Object.keys(I))) {
      let ok = true;
      for (const s of N.SISTEMAS) { try { for (const n of N.validos(id, s)) add(n, id, s); } catch (e) { ok = false; } }
      try { for (const n of N.validos(id)) add(n, id, 'alias'); } catch (e) { ok = false; }
      if (!ok) continue;
    }
    IDX_REF = [C, I, Object.keys(C).length + Object.keys(I).length];
    return IDX;
  }
  N.leer = str => {
    const l = indice().get(N.norm(str));
    if (!l || !l.length) return null;
    const ids = [...new Set(l.map(x => x.id))];
    if (ids.length !== 1) return null;   // ambiguo
    return { id: ids[0], sistemas: [...new Set(l.map(x => x.sistema).filter(s => s !== 'alias'))] };
  };
  N.desdeNombre = (str, sistema) => {
    const r = N.leer(str);
    if (!r) return null;
    if (sistema && !N.coincide(r.id, str, sistema)) return null;
    return r.id;
  };
  N.ambiguos = () => { const out = []; for (const [n, l] of indice()) { const ids = [...new Set(l.map(x => x.id))]; if (ids.length > 1) out.push({ nombre: n, ids }); } return out; };

  // ---------- Cruce (intercambio de cargas) ----------
  const signo = q => (q > 0 ? '+' : '-') + Math.abs(q);
  N.cruce = (cationId, anionId) => {
    const I = tab('iones');
    if (!own(I, cationId) || !own(I, anionId)) throw new Error('Ion fuera del catálogo: ' + (own(I, cationId) ? anionId : cationId));
    const qc = I[cationId].carga, qa = I[anionId].carga;
    if (!(qc > 0) || !(qa < 0)) throw new Error('El cruce necesita un catión y un anión');
    const g = mcd(qc, -qa), nCat = -qa / g, nAn = qc / g;
    const id = N.formula([[cationId, nCat], [anionId, nAn]]);
    if (!own(tab('compuestos'), id)) throw new Error('Compuesto fuera del catálogo: ' + id);
    const crudo = N.formula([[cationId, -qa], [anionId, qc]]);
    const ce = x => (Q.ce ? Q.ce(x) : '\\ce{' + x + '}');
    const pasos = [
      'Se escriben los iones con sus cargas: $' + ce(cationId) + '$ (carga $' + signo(qc) + '$) y $' + ce(anionId) + '$ (carga $' + signo(qa) + '$).',
      'Cruce: el valor de la carga del catión ($' + qc + '$) pasa como subíndice del anión y el de la carga del anión ($' + (-qa) +
        '$) pasa como subíndice del catión: $\\ce{' + crudo + '}$.'
    ];
    if (g > 1) pasos.push('Los subíndices $' + (-qa) + '$ y $' + qc + '$ tienen el factor común $' + g + '$: se dividen entre $' + g + '$ y queda $' + ce(id) + '$.');
    else pasos.push('Los subíndices no tienen factor común: la fórmula es $' + ce(id) + '$.');
    pasos.push('Comprobación de neutralidad: $' + nCat + '(' + signo(qc) + ') + ' + nAn + '(' + signo(qa) + ') = 0$.');
    return { id, pasos, nCat, nAn, sinSimplificar: { nCat: -qa, nAn: qc }, tex: ce(cationId) + ' + ' + ce(anionId) + ' \\longrightarrow ' + ce(id) };
  };

  // ---------- Distractores ----------
  // Sufijos alternativos reales del átomo central (los que tienen estado en la tabla SUF; si no, -ito/-ato).
  const altSuf = a => {
    const reales = [...new Set(Object.values(SUF[a.el] || {}))];
    const base = reales.length > 1 ? reales : ['oso', 'ico'];
    return base.filter(s => s !== a.suf);
  };
  N.distractores = (id, sistema) => {
    const sist = sistema ? [sistema] : ['sis', 'stock', 'trad'];
    const ok = new Set(N.validos(id)), vistos = new Set(), out = [];
    const add = (t, mis, s) => { if (!t) return; const n = N.norm(t); if (ok.has(n) || vistos.has(n)) return; vistos.add(n); out.push({ t, mis, sistema: s }); };
    const usar = (alt, misPor) => { let r; try { r = reglas(id, alt); } catch (e) { return; } for (const s of sist) add(r[s], misPor[s] || misPor.def, s); };
    const cl = N.claseReglas(id);
    if (cl === 'cation' && !RET[id]) {
      const c = infoCation(id);
      for (const q of positivos(c.el).filter(q => q !== c.carga)) {
        if (sist.includes('stock')) add('ion ' + c.base + rom(q), 'm-carga-vs-oxidacion', 'stock');
        const a = N.adjetivo(c.el, q);
        if (a && sist.includes('trad')) add('ion ' + a, 'm-oso-ico-stock', 'trad');
      }
      if (c.multi && sist.includes('stock')) add('ion ' + c.base, 'm-oso-ico-stock', 'stock');
      return out;
    }
    if (cl === 'anion') {
      const a = infoAnion(id);
      if (a && a.tipo === 'oxo') for (const s of altSuf(a)) {
        const b = palabraOxo(a.el, s, a.nx);
        if (b) add((a.h ? pre(a.h) + 'hidrogeno' : '') + b, 'm-oso-ico-stock', sistema || 'comun');
      }
      return out;
    }
    if (cl === 'elemento') return out;
    if (cl === 'hidracido') {
      const a = infoAnion(N.unidades(id).find(([i]) => i !== 'H^+')[0]);
      if (a && a.el && (!sistema || sistema === 'ac' || sistema === 'trad')) for (const s of ['oso', 'ico']) { const j = adjDeSuf(a.el, s); if (j) add('ácido ' + j, 'm-oso-ico-stock', 'ac'); }
    }
    const u = N.unidades(id);
    const I = tab('iones');
    if (u) {
      const cats = u.filter(([i]) => I[i] && I[i].carga > 0), ans = u.filter(([i]) => !(I[i] && I[i].carga > 0));
      const c = cats.length === 1 && !RET[cats[0][0]] ? infoCation(cats[0][0]) : null;
      if (c) {
        // Stock equivocado y -oso/-ico cambiado: otro estado del mismo metal.
        const estados = positivos(c.el).filter(q => q !== c.carga);
        for (const q of estados) usar({ cat: q }, { stock: 'e-numero-oxidacion', sis: 'e-numero-oxidacion', trad: 'm-oso-ico-stock' });
        // Romano tomado del subíndice (confundir subíndice con estado de oxidación).
        const sub = ans.length ? ans[0][1] : 0;
        if (sub && sub !== c.carga) usar({ cat: sub }, { stock: 'm-carga-vs-oxidacion', sis: 'm-carga-vs-oxidacion', trad: 'm-oso-ico-stock' });
        // Stock sin romano en metal de varios estados / con romano en metal de uno solo.
        const r = reglas(id);
        if (c.multi && r.stock && sist.includes('stock')) add(r.stock.replace(/\([IVX]+\)/, ''), 'm-oso-ico-stock', 'stock');
        if (!c.multi && r.stock && sist.includes('stock')) add(r.stock.replace(c.base, c.base + rom(c.carga)), 'm-oso-ico-stock', 'stock');
        // Tradicional con adjetivo y número romano a la vez (mezcla de sistemas).
        if (c.multi && r.trad && c.adj && sist.includes('trad')) add(r.trad.replace(c.adj, c.adj + rom(c.carga)), 'm-oso-ico-stock', 'trad');
      }
      // -ito / -ato cambiado (y hipo-/per-): otro sufijo del átomo central del oxoanión.
      for (const [ai] of ans) {
        const a = infoAnion(ai);
        if (!a || a.tipo !== 'oxo') continue;
        for (const s of altSuf(a)) {
          const oxs = Object.keys(SUF[a.el] || {}).filter(k => SUF[a.el][k] === s).map(Number);
          usar({ an: { suf: s, ox: oxs.length ? oxs[oxs.length - 1] : a.ox } }, { def: 'm-oso-ico-stock', sis: 'e-numero-oxidacion' });
        }
      }
    } else {
      const p = Q.parse(id), els = Object.keys(p.comp), X = els[0];
      if (cl === 'oxido-acido' || cl === 'oxido-neutro' || (cl === 'molecular' && binCov(id))) {
        const ox0 = cl === 'molecular' ? -Math.min.apply(null, EL(els[1]).ox) * p.comp[els[1]] / p.comp[X] : 2 * p.comp.O / p.comp[X];
        const otros = Object.keys(SUF[X] || {}).map(Number).concat(positivos(X)).filter(q => q !== ox0);
        for (const q of [...new Set(otros)]) usar({ x: q }, { stock: 'e-numero-oxidacion', trad: 'm-oso-ico-stock' });
        // Romano tomado del subíndice del oxígeno (o del otro elemento).
        const sub = p.comp[els[1]];
        if (sub !== ox0) usar({ x: sub }, { stock: 'm-carga-vs-oxidacion', trad: 'm-oso-ico-stock' });
      }
    }
    // Prefijos intercambiados en la sistemática.
    usar({ swap: true }, { sis: 'e-prefijos-nomen' });
    return out;
  };
})();
