/* Rumbo · Química · Nivel 2 · Integración tipo examen (qu50). Diseño §8.2–§8.3.
 * Problemas que combinan unidades, siempre de opción múltiple y sin calculadora (kind 'pasos', d 2–3):
 *  - composición porcentual / masas + fórmula + nombre (qu41, qu42, qu23);
 *  - Lewis + geometría + polaridad + fuerzas intermoleculares (qu33, qu34, qu35);
 *  - nombre + limitante + rendimiento + pureza (qu23, qu43, qu44);
 *  - configuración + ubicación + propiedad periódica + compuesto que forman (qu14, qu21, qu22, qu31).
 * Todo sale del catálogo y de RQUI, RQUI.nom y RQUI.est. Las figuras de moléculas (lewis, geometria, fim, cruce)
 * se piden solo si ya están registradas en RFIS.K (qui-fig-moleculas.js); el enunciado nunca depende de ellas.
 */
(function () {
  'use strict';
  const W = window, Q = W.RQUI, K = W.RQUI_K, L = W.RFIS;
  if (!Q || !K || !L || !Q.est || !Q.nom) { console.error('Rumbo: data-qui-n2.js necesita qui-motor.js, qui-nomen.js, qui-estructura.js y data-qui-comun.js antes.'); return; }
  const E = Q.est, N = Q.nom;
  const C = W.RQUI_C = W.RQUI_C || {};
  const CAT = () => W.RQUI_CAT;

  // ---------- Errores propios del nivel 2 ----------
  K.mis({
    'n2-olvida-rendimiento': { tipo: 'procedimiento', tema: 'qu44', micro: 'mc-regla3', t: 'Dar la masa teórica como si fuera la que realmente se obtiene.',
      exp: String.raw`El rendimiento porcentual compara lo REAL con lo TEÓRICO. Si el enunciado da un rendimiento, la masa que se obtiene es $m_{\text{real}} = m_{\text{teórica}} \times \dfrac{\eta}{100}$, siempre menor que la teórica. Con $12\un{g}$ teóricos y $75\,\%$: $12 \times 0{,}75 = 9\un{g}$.` },
    'n2-pureza-producto': { tipo: 'procedimiento', tema: 'qu44', micro: 'mc-regla3', t: 'Aplicar el porcentaje de pureza al producto en lugar de al reactivo impuro.',
      exp: String.raw`Las impurezas están en el REACTIVO: la pureza se aplica a la masa de muestra ANTES de pasar a moles y de buscar el limitante. Si la corriges al final, ya elegiste el limitante con una masa de reactivo que en realidad no hay, y el resultado puede ser otro.` },
    'n2-fim-por-masa': { tipo: 'procedimiento', tema: 'qu35', micro: null, t: 'Decidir quién hierve a mayor temperatura solo por su masa molar, sin mirar las fuerzas intermoleculares.',
      exp: String.raw`La masa molar sola no decide. Entre $\ce{H2O}$ ($18\un{g/mol}$) y $\ce{H2S}$ ($34\un{g/mol}$) gana el agua, que forma puentes de hidrógeno, aunque su masa sea menor. Primero se compara el tipo de fuerza (puente de hidrógeno $>$ dipolo-dipolo $>$ London) y después la masa o el tamaño. Ese orden vale con masas parecidas: una molécula mucho más grande puede ganar solo con London.` },
    'n2-semejante-mal': { tipo: 'conceptual', tema: 'qu35', micro: null, t: 'Creer que una sustancia molecular se disuelve en cualquier disolvente, sin mirar la polaridad.',
      exp: String.raw`Semejante disuelve a semejante: las sustancias polares y iónicas se disuelven en disolventes polares (agua) y las no polares en disolventes no polares (como $\ce{CCl4}$). Que dos sustancias sean «moléculas» no basta: lo que decide son las fuerzas intermoleculares que pueden formar entre sí.` },
    'n2-sobrante-inicial': { tipo: 'cálculo', tema: 'qu44', micro: 'mc-relacion-molar', t: 'Dar como sobrante la masa inicial del reactivo en exceso, sin restar lo que reaccionó.',
      exp: String.raw`El reactivo en exceso también reacciona, pero solo en la proporción que fija el limitante. Sobrante $=$ inicial $-$ consumido. Para hallar lo consumido, pasa los moles del limitante a moles del exceso con la relación molar y luego a gramos.` },
    'n2-suma-masas': { tipo: 'procedimiento', tema: 'qu44', micro: 'mc-relacion-molar', t: 'Suponer que toda la masa mezclada se convierte en producto.',
      exp: String.raw`Con un reactivo en exceso, una parte de la mezcla sobra sin reaccionar. La masa del producto sale del limitante, no de la suma de masas. Conservación: masa inicial $=$ producto $+$ sobrante.` },
    'n2-desapareados-atomo': { tipo: 'conceptual', tema: 'qu14', micro: 'mc-config', t: 'Contar los electrones desapareados del átomo neutro en lugar de los del ion.',
      exp: String.raw`El magnetismo de un ion depende de SU configuración, no de la del átomo. $\ce{Fe}$ ($[\mathrm{Ar}]\,4s^{2}\,3d^{6}$) tiene 4 electrones desapareados; $\ce{Fe^3+}$ ($[\mathrm{Ar}]\,3d^{5}$) tiene 5.` }
  });

  // ---------- Ayudantes ----------
  const memo = {};
  const una = (k, f) => (memo[k] === undefined ? (memo[k] = f()) : memo[k]);
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const ceT = id => '$' + Q.ce(id) + '$';
  const T = s => '\\text{' + s + '}';
  // Texto con $…$ → TeX: lo de fuera va en \text{} y lo de dentro (\ce…) queda como fórmula.
  const mix = s => String(s).split(/(\$[^$]+\$)/).filter(x => x !== '').map(x => (x[0] === '$' && x.length > 2 ? x.slice(1, -1) : '\\text{' + x + '}')).join('\\ ');
  const nEl = el => CAT().elementos[el].nombre;
  const figSi = spec => (L.K && L.K[spec.kind] ? spec : undefined);
  const ND = (x, d) => Q.n(x, d == null ? K.dd(x) : d);
  const NP = x => (Math.abs(x - Math.round(x)) < 1e-6 ? String(Math.round(x)) : ND(x));   // proporciones: 1 y no «1,0»
  const qty = (x, u) => '$' + ND(x) + '\\ \\mathrm{' + u + '}$';
  const entero = (x, e) => Math.abs(x - Math.round(x)) < (e || 1e-9);
  const dec1 = x => Math.abs(x * 10 - Math.round(x * 10)) < 1e-6;
  const dec2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const rd = (x, d) => Math.round(x * Math.pow(10, d)) / Math.pow(10, d);
  const NOMEN = { sis: 'sistemática', stock: 'Stock', trad: 'tradicional' };
  const fPct = d => v => Q.n(v, d) + '\\,\\%';
  const mas = id => Q.masaMolar(id);
  const shuf = (R, a) => K.shuf(R, a);
  const opt = (id, nm) => ceT(id) + '; ' + nm;
  const roman = n => N.romano(n);

  // Numérica con 5 opciones: redondea los distractores a los decimales de la respuesta.
  function numero(R, o) {
    const d = o.d != null ? o.d : Math.min(2, K.dd(o.ans));
    const dis = (o.dis || []).filter(x => x && isFinite(x.v) && x.v > 0).map(x => ({ v: rd(x.v, d), mis: x.mis }));
    return K.num(R, Object.assign({}, o, { d, dis, kind: 'pasos' }));
  }
  const texto = (R, o) => K.tt(R, Object.assign({ kind: 'pasos' }, o));

  // ======================================================================================
  // Especies y reacciones
  // ======================================================================================
  const mismosEls = (a, b) => { const x = Object.keys(Q.parse(a).comp), y = Object.keys(Q.parse(b).comp); return x.length === y.length && x.every(e => y.includes(e)); };
  const binarios = () => {
    const comp = CAT().compuestos, out = [];
    Object.keys(comp).forEach(id => {
      const c = comp[id];
      if (!['oxido-basico', 'oxido-acido', 'oxido-neutro', 'sal-binaria'].includes(c.clase) || c.noAislado || id === 'NH4Cl' || id === 'NaN3') return;
      const p = Q.parse(id), els = Object.keys(p.comp);
      if (p.carga || els.length !== 2) return;
      const sub = els.map(e => p.comp[e]);
      if (gcd(sub[0], sub[1]) > 1) return;
      const sib = Object.keys(comp).filter(o => o !== id && comp[o].clase !== 'elemento' && !comp[o].noAislado && !Q.parse(o).carga && mismosEls(id, o));
      if (sib.length) out.push({ id, els, sub, sib });
    });
    return out;
  };
  const OTRO = /(ico|oso)\(/;
  const nombreRaro = (t, ok) => OTRO.test(t) || (t.indexOf('(') >= 0 && ok.indexOf('(') < 0);

  const rxPool = maxCoef => una('rx' + maxCoef, () => Object.keys(CAT().reacciones).filter(id => {
    const r = CAT().reacciones[id];
    if (r.rev) return false;
    const sps = Q.especiesRx(id);
    return sps.filter(s => s.lado === 'r').length === 2 && Math.max(...sps.map(s => s.coef)) <= maxCoef;
  }));
  const reactivos = id => Q.especiesRx(id).filter(s => s.lado === 'r');
  const productos = id => Q.especiesRx(id).filter(s => s.lado === 'p');

  // Mezcla con reactivo limitante. o = { maxCoef, trampa, solido }
  function armarLim(R, o) {
    o = o || {};
    for (let k = 0; k < 40; k++) {
      const rx = R.pick(rxPool(o.maxCoef || 6));
      const rs = reactivos(rx), ps = productos(rx);
      if (o.solido && !rs.some(s => s.estado === 's')) continue;
      const li = o.solido ? (R.int(0, 1) ? rs.findIndex(s => s.estado === 's') : R.int(0, 1)) : R.int(0, 1);
      const xL = R.pick([0.25, 0.5, 1, 1.5, 2, 3]);
      const f = R.pick([1.5, 2, 2.5, 3]);
      const mol0 = {}, m0 = {};
      rs.forEach((s, i) => { const x = i === li ? xL : xL * f; mol0[s.id] = Q.clean(s.coef * x); m0[s.id] = Q.clean(mol0[s.id] * mas(s.id)); });
      if (Object.keys(m0).some(id => m0[id] < 1 || m0[id] > 400 || !dec1(m0[id]))) continue;
      if (o.trampa && k < 25 && !(m0[rs[li].id] > m0[rs[1 - li].id])) continue;
      const res = Q.limitante(rx, mol0);
      if (res.lim !== rs[li].id || res.exacto) continue;
      const P = R.pick(ps.filter(s => s.estado));
      const mP = Q.clean(res.prod[P.id] * mas(P.id));
      if (mP < 1 || mP > 500 || !dec2(mP)) continue;
      return { rx, rs, ps, P, mol0, m0, res, li, xL, f, mP, L: rs[li], E: rs[1 - li] };
    }
    return null;
  }
  const mDesde = (s, id) => 0;   // (reservado)
  // Producto (g) si el reactivo `s` fuese el limitante, con `mol` moles de él.
  const prodDe = (g, s, mol) => Q.clean(mol / s.coef * g.P.coef * mas(g.P.id));

  // Cadenas de la pizarra: masa → mol de cada reactivo
  const cadMol = (id, m, mol) => ({ izq: 'n(' + Q.ce(id) + ')', ini: { v: m, u: 'g', sp: id, d: K.dd(m) }, factores: [{ num: { v: 1, u: 'mol', sp: id }, den: { v: mas(id), u: 'g', sp: id, d: K.dd(mas(id)) } }], fin: { v: mol, u: 'mol', sp: id, d: K.dd(mol) } });
  const cadProd = (g, molL, mP, izq) => ({ izq: izq || 'm(' + Q.ce(g.P.id) + ')', ini: { v: molL, u: 'mol', sp: g.L.id, d: K.dd(molL) },
    factores: [{ num: { v: g.P.coef, u: 'mol', sp: g.P.id }, den: { v: g.L.coef, u: 'mol', sp: g.L.id } }, { num: { v: mas(g.P.id), u: 'g', sp: g.P.id, d: K.dd(mas(g.P.id)) }, den: { v: 1, u: 'mol', sp: g.P.id } }],
    fin: { v: mP, u: 'g', sp: g.P.id, d: K.dd(mP) } });
  const enunciadoRx = g => '$' + Q.rxTex(g.rx) + '$';
  const idsRx = g => g.rs.concat(g.ps).map(s => s.id);

  // ======================================================================================
  // Moléculas
  // ======================================================================================
  const nLibres = axe => { const m = /E(\d*)$/.exec(axe || ''); return m ? (m[1] ? +m[1] : 1) : 0; };
  const nX = axe => +/AX(\d+)/.exec(axe)[1];
  const libresTxt = k => (k === 0 ? 'sin pares libres' : k === 1 ? '1 par libre' : k + ' pares libres');
  const polTxt = p => (p ? 'polar' : 'no polar');
  const GEOS = ['lineal', 'angular', 'trigonal plana', 'piramidal trigonal', 'tetraédrica', 'bipiramidal trigonal', 'octaédrica', 'plana cuadrada'];
  const axeTex = axe => { const x = nX(axe), e = nLibres(axe); return '\\mathrm{AX}_{' + x + '}' + (e ? '\\mathrm{E}' + (e > 1 ? '_{' + e + '}' : '') : ''); };
  function dMol(id) {
    const rec = CAT().moleculas[id], lw = E.lewis(id);
    let rp = null; try { rp = E.rpecv(id); } catch (e) { rp = null; }
    const comp = Q.parse(id).comp, carga = rec.carga || 0;
    const terms = Object.keys(comp).map(el => (comp[el] === 1 ? String(E.valencia(el)) : comp[el] + '(' + E.valencia(el) + ')'));
    const suma = terms.join(' + ') + (carga < 0 ? ' + ' + (-carga) : carga > 0 ? ' - ' + carga : '') + ' = ' + lw.electrones;
    const tieneCentro = !!(rp && rp.axe);
    return { id, rec, lw, rp, tot: lw.electrones, suma, carga, axe: tieneCentro ? rp.axe : null, gE: tieneCentro ? rp.gElec : null, gM: tieneCentro ? rp.gMol : null,
      k: tieneCentro ? nLibres(rp.axe) : 0, ion: !!carga };
  }
  const molPool = clave => una('mol' + clave, () => {
    const M = CAT().moleculas;
    const ok = (id, asp) => { try { return E.preguntable(id, asp); } catch (e) { return false; } };
    const lista = {
      simple: ['H2O', 'NH3', 'CH4', 'CO2', 'CCl4', 'BF3', 'H2S', 'CS2', 'HCN', 'HCHO', 'SiH4', 'BeCl2', 'CHCl3', 'PCl3'],
      todas: ['H2O', 'NH3', 'CH4', 'CO2', 'CCl4', 'BF3', 'H2S', 'CS2', 'HCN', 'HCHO', 'SiH4', 'BeCl2', 'CHCl3', 'PCl3', 'CH2Cl2', 'XeF2', 'XeF4', 'SF6', 'SF4', 'ClF3', 'PCl5', 'BrF5'],
      iones: ['NH4^+', 'H3O^+', 'NO3^-', 'CO3^2-', 'NO2^-'],
      fim: ['H2O', 'NH3', 'CH4', 'CO2', 'CCl4', 'HF', 'HCl', 'HBr', 'H2S', 'HCN', 'HCHO', 'CHCl3', 'CH2Cl2', 'BF3', 'BeCl2', 'SiH4', 'CS2', 'CH3OH', 'C2H5OH', 'H2O2', 'C2H4', 'PCl3', 'Cl2', 'N2', 'F2', 'H2']
    }[clave];
    return lista.filter(id => M[id] && !M[id].ambiguo && !M[id].impar && (clave === 'fim' ? ok(id, 'fim') && ok(id, 'polar') : ok(id, 'lewis')));
  });
  const razonFim = id => { const f = E.fim(id); return f.includes('puente-h') ? 'puente-h' : f.includes('dipolo') ? 'dipolo' : 'london'; };
  const FNOM = { 'puente-h': 'puentes de hidrógeno', dipolo: 'fuerzas dipolo-dipolo', london: 'fuerzas de London' };
  const cuentaH = id => (Q.parse(id).comp.H || 0);

  // ======================================================================================
  // Plantillas
  // ======================================================================================
  const P = [];

  // ---------- A1 · masas o % → fórmula empírica → nombre ----------
  P.push({ d: 2, kind: 'pasos', tipo: 'Composición → fórmula → nombre', micro: 'mc-masa-molar', gen: R => {
    const t = R.pick(una('bin', binarios));
    const sist = R.pick(['sis', 'stock', 'trad']);
    const nombre = N.nombre(t.id, sist);
    if (!nombre) return null;
    const Ms = t.els.map(e => CAT().masas[e]);
    const pct = Q.pctComp(t.id);
    const usarPct = t.els.every(e => entero(pct[e])) && R.int(0, 1) === 1;
    let ms, esc = null;
    if (usarPct) ms = t.els.map(e => pct[e]);
    else {
      esc = shuf(R, [0.1, 0.2, 0.25, 0.5, 1, 2]).find(s => t.sub.every((n, i) => { const m = Q.clean(n * Ms[i] * s); return m >= 1 && m <= 150 && dec2(m); }));
      if (esc == null) return null;
      ms = t.els.map((e, i) => Q.clean(t.sub[i] * Ms[i] * esc));
    }
    const dat = usarPct ? 'contiene ' + t.els.map((e, i) => '$' + ND(ms[i]) + '\\,\\%$ de ' + nEl(e)).join(' y ') + ' en masa'
      : 'contiene ' + t.els.map((e, i) => qty(ms[i], 'g') + ' de ' + nEl(e)).join(' y ');
    const q = 'Un compuesto formado solo por ' + nEl(t.els[0]) + ' y ' + nEl(t.els[1]) + ' ' + dat + '. ¿Cuál es su fórmula más sencilla y su nombre en la nomenclatura ' + NOMEN[sist] + '?';
    const wr = [];
    shuf(R, t.sib).forEach(s => {
      const ns = N.nombre(s, sist);
      if (!ns) return;
      wr.push({ t: opt(s, ns), mis: 'e-empirica-redondeo' });
      wr.push({ t: opt(t.id, ns), mis: 'e-numero-oxidacion' });
    });
    (N.distractores(t.id, sist) || []).forEach(x => { if (!nombreRaro(x.t, nombre)) wr.push({ t: opt(t.id, x.t), mis: x.mis }); });
    t.sib.forEach(s => wr.push({ t: opt(s, nombre), mis: 'e-empirica-redondeo' }));
    const stk = N.nombre(t.id, 'stock');
    if (stk && sist !== 'stock') { const sinR = stk.replace(/\([IVX]+\)/, '').trim(); if (sinR !== stk) { wr.push({ t: opt(t.id, sinR), mis: 'm-oso-ico-stock' }); t.sib.forEach(s => wr.push({ t: opt(s, sinR), mis: 'm-oso-ico-stock' })); } }
    if (sist === 'sis') {
      const pf = /^(mono|di|tri|tetra|penta|hexa|hepta)(ó|o)/.exec(nombre);
      if (pf) ['mono', 'di', 'tri', 'tetra', 'penta'].filter(x => x !== pf[1]).forEach(x => wr.push({ t: opt(t.id, nombre.replace(pf[0], x + (x === 'mono' || x === 'di' || x === 'tri' ? 'ó' : 'a') + 'x').replace(/xx/, 'x').replace(/^(\w+)axido/, '$1óxido')), mis: 'e-prefijos-nomen' }));
    }
    const rm = /\((I|II|III|IV|V|VI|VII)\)/.exec(nombre);
    if (rm) [1, -1, 2, -2].forEach(dl => { const nv = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'].indexOf(rm[1]) + 1 + dl; if (nv >= 1 && nv <= 7) wr.push({ t: opt(t.id, nombre.replace(rm[0], '(' + roman(nv) + ')')), mis: 'e-numero-oxidacion' }); });
    if (new Set(wr.map(x => x.t).filter(x => x !== opt(t.id, nombre))).size < 4) return null;
    // Solución
    const mol = ms.map((m, i) => m / Ms[i]), mn = Math.min(...mol), r = mol.map(x => x / mn);
    let k = 1; while (k < 5 && !r.every(x => entero(x * k, 1e-6))) k++;
    const pasos = t.els.map((e, i) => ['n(' + Q.ce(e) + ') = \\dfrac{' + ND(ms[i]) + '}{' + ND(Ms[i]) + '} = ' + ND(mol[i]) + '\\ \\mathrm{mol}']);
    pasos.push([Q.ce(t.els[0]) + ' : ' + Q.ce(t.els[1]) + ' = ' + (mn === 1 ? '' : NP(mol[0]) + ' : ' + NP(mol[1]) + ' = ') + NP(r[0]) + ' : ' + NP(r[1]) + (k > 1 ? ' = ' + r.map(x => Math.round(x * k)).join(' : ') + '\\quad ' + T('(se multiplica por ' + k + ')') : '')]);
    pasos.push([T('Fórmula: ') + Q.ce(t.id)]);
    let verif = 'Comprueba con la masa molar: $' + Q.masaMolarTex(t.id).replace('M(', 'M(') + '$.';
    if (sist !== 'sis') {
      const ox = Q.ox(t.id), pos = t.els.find(e => ox[e] > 0), neg = t.els.find(e => ox[e] < 0), i0 = t.els.indexOf(pos), i1 = t.els.indexOf(neg);
      pasos.push([Q.ce(t.id) + ':\\ ' + (t.sub[i0] === 1 ? '' : t.sub[i0]) + 'x + ' + t.sub[i1] + '(' + ox[neg] + ') = 0 \\Rightarrow x = +' + ox[pos]]);
      verif = 'La suma de los números de oxidación debe ser cero: $' + t.sub[i0] + '(+' + ox[pos] + ') + ' + t.sub[i1] + '(' + ox[neg] + ') = 0$.';
    }
    pasos.push([T('Nombre (nomenclatura ' + NOMEN[sist] + '): ') + T(nombre)]);
    return texto(R, { q, ok: opt(t.id, nombre), wr, masas: t.els, especies: [t.id].concat(t.sib), key: ['A1', t.id, sist, usarPct ? 'p' : esc].join('|'),
      verif: { f: 'empirica', args: [Object.fromEntries(t.els.map((e, i) => [e, ms[i]]))], res: { id: t.id } },
      sol: { qsol: true, datos: t.els.map((e, i) => 'm(' + Q.ce(e) + ') = ' + ND(ms[i]) + (usarPct ? '\\,\\% \\ (\\text{en } 100\\ \\mathrm{g})' : '\\ \\mathrm{g}')),
        piden: 'La fórmula más sencilla del compuesto y su nombre en la nomenclatura ' + NOMEN[sist] + '.',
        idea: 'Los gramos de cada elemento se pasan a moles; la proporción de moles, simplificada, da los subíndices; después se nombra el compuesto.',
        pasos, res: Q.ce(t.id) + ',\\ ' + T(nombre), verif } });
  } });

  // ---------- A2 · masas + masa molar → fórmula molecular (y nombre) ----------
  P.push({ d: 3, kind: 'pasos', tipo: 'Fórmula empírica, molecular y nombre', micro: 'mc-masa-molar', gen: R => {
    const carbo = R.int(0, 1) === 0;
    if (carbo) {
      const ids = ['HCHO', 'CH3COOH', 'C6H12O6', 'C12H22O11'];
      const t = R.pick(ids);
      const comp = Q.parse(t).comp, els = Object.keys(comp);
      const esc = shuf(R, [0.1, 0.2, 0.25, 0.5, 1]).find(s => els.every(e => { const m = Q.clean(comp[e] * CAT().masas[e] * s); return m >= 1 && m <= 150 && dec2(m); }));
      if (esc == null) return null;
      const ms = els.map(e => Q.clean(comp[e] * CAT().masas[e] * esc));
      const M = mas(t), Mmuestra = Q.clean(M);
      const emp = Q.empirica(Object.fromEntries(els.map((e, i) => [e, ms[i]])));
      const g = gcd(gcd(comp.C, comp.H), comp.O);
      const wrIds = ids.concat(['CH3OH', 'C2H5OH']).filter(x => x !== t);
      const wr = wrIds.map(x => ({ t: ceT(x), mis: g === 1 ? null : (x === 'HCHO' ? 'm-empirica-igual-molecular' : null) }));
      const mEmp = Q.clean(M / g);
      const pasos = els.map((e, i) => ['n(' + Q.ce(e) + ') = \\dfrac{' + ND(ms[i]) + '}{' + ND(CAT().masas[e]) + '} = ' + ND(ms[i] / CAT().masas[e]) + '\\ \\mathrm{mol}']);
      pasos.push([T('Proporción más sencilla (fórmula empírica): ') + els.map(e => Q.ce(e) + (comp[e] === g ? '' : '_{' + (comp[e] / g) + '}')).join('')]);
      pasos.push(['M_{' + T('emp') + '} = ' + ND(mEmp) + '\\ \\mathrm{g/mol}']);
      pasos.push(['n = \\dfrac{' + ND(M) + '}{' + ND(mEmp) + '} = ' + NP(g)]);
      return texto(R, { q: 'El análisis de una muestra de un compuesto formado por carbono, hidrógeno y oxígeno da ' + qty(ms[0], 'g') + ' de carbono, ' + qty(ms[1], 'g') + ' de hidrógeno y ' + qty(ms[2], 'g') + ' de oxígeno. Su masa molar es ' + qty(M, 'g/mol') + '. ¿Cuál es su fórmula molecular?',
        ok: ceT(t), wr, masas: ['C', 'H', 'O'], especies: ['HCHO', 'CH3COOH', 'C6H12O6', 'C12H22O11', 'CH3OH', 'C2H5OH'], key: ['A2c', t, esc].join('|'),
        verif: { f: 'masaMolar', args: [t], res: M },
        sol: { qsol: true, datos: els.map((e, i) => 'm(' + Q.ce(e) + ') = ' + ND(ms[i]) + '\\ \\mathrm{g}').concat(['M = ' + ND(M) + '\\ \\mathrm{g/mol}']),
          piden: 'La fórmula molecular del compuesto.', idea: 'Primero la fórmula empírica (proporción de moles); después se compara su masa con la masa molar real: la molecular es un múltiplo entero de la empírica.',
          pasos, res: Q.ce(t), verif: 'La masa molar de la fórmula obtenida debe ser ' + ND(M) + ' g/mol: ' + 'se cumple.' } });
    }
    const t = R.pick([['Na2O2', 'Na2O'], ['BaO2', 'BaO']]);
    const sist = R.pick(['sis', 'stock']);
    const id = t[0], sb = t[1];
    const comp = Q.parse(id).comp, els = Object.keys(comp);
    const esc = shuf(R, [0.05, 0.1, 0.2, 0.25, 0.5, 1]).find(s => els.every(e => { const m = Q.clean(comp[e] * CAT().masas[e] * s); return m >= 1 && m <= 170 && dec2(m); }));
    if (esc == null) return null;
    const ms = els.map(e => Q.clean(comp[e] * CAT().masas[e] * esc));
    const nT = N.nombre(id, sist), nS = N.nombre(sb, sist);
    if (!nT || !nS) return null;
    const wr = [{ t: opt(sb, nS), mis: 'e-numero-oxidacion' }, { t: opt(id, nS), mis: 'e-numero-oxidacion' }, { t: opt(sb, nT), mis: null },
      { t: opt(id, N.nombre(id, sist === 'sis' ? 'stock' : 'sis')), mis: 'e-prefijos-nomen' }];
    (N.distractores(id, sist) || []).forEach(x => wr.push({ t: opt(id, x.t), mis: x.mis }));
    const M = mas(id);
    const pasos = els.map((e, i) => ['n(' + Q.ce(e) + ') = \\dfrac{' + ND(ms[i]) + '}{' + ND(CAT().masas[e]) + '} = ' + ND(ms[i] / CAT().masas[e]) + '\\ \\mathrm{mol}']);
    pasos.push([T('Proporción: ') + Q.ce(els[0]) + ' : ' + Q.ce(els[1]) + ' = ' + (comp[els[0]] / gcd(comp[els[0]], comp[els[1]])) + ' : ' + (comp[els[1]] / gcd(comp[els[0]], comp[els[1]]))]);
    pasos.push([T('Con ') + 'M = ' + ND(M) + '\\ \\mathrm{g/mol}' + T(' la fórmula molecular es ') + Q.ce(id)]);
    pasos.push([T('Aquí el oxígeno es ') + '-1' + T(' (peróxido, ion ') + Q.ce('O2^2-') + T(')')]);
    return texto(R, { q: 'Una muestra de un compuesto de ' + nEl(els[0]) + ' y oxígeno contiene ' + qty(ms[0], 'g') + ' de ' + nEl(els[0]) + ' y ' + qty(ms[1], 'g') + ' de oxígeno. Su masa molar es ' + qty(M, 'g/mol') + '. ¿Cuál es su fórmula y su nombre en la nomenclatura ' + NOMEN[sist] + '?',
      ok: opt(id, nT), wr, masas: els, especies: [id, sb, 'O2^2-'], key: ['A2p', id, esc, sist].join('|'),
      verif: { f: 'masaMolar', args: [id], res: M },
      sol: { qsol: true, datos: els.map((e, i) => 'm(' + Q.ce(e) + ') = ' + ND(ms[i]) + '\\ \\mathrm{g}').concat(['M = ' + ND(M) + '\\ \\mathrm{g/mol}']),
        piden: 'La fórmula y el nombre del compuesto.', idea: 'La proporción de moles da la fórmula más sencilla; la masa molar decide si es un óxido o un peróxido.',
        pasos, res: Q.ce(id) + ',\\ ' + T(nT), verif: 'Comprueba: la masa molar de ' + '$' + Q.ce(id) + '$ es $' + ND(M) + '\\ \\mathrm{g/mol}$.' } });
  } });

  // ---------- A3 · nombre → fórmula → % de un elemento ----------
  const pctPares = () => {
    const comp = CAT().compuestos, out = [];
    Object.keys(comp).forEach(id => {
      const c = comp[id];
      if (['elemento', 'combustible', 'molecular'].includes(c.clase) || c.noAislado || id === 'CuOH' || id.indexOf('*') >= 0) return;
      const p = Q.parse(id); if (p.carga || Object.keys(p.comp).length < 2) return;
      if (!N.nombre(id, 'sis') && !N.nombre(id, 'stock') && !N.nombre(id, 'trad')) return;
      const pc = Q.pctComp(id);
      Object.keys(pc).forEach(el => { if (dec1(pc[el]) && pc[el] >= 5 && pc[el] <= 95) out.push({ id, el, pct: pc[el] }); });
    });
    return out;
  };
  P.push({ d: 2, kind: 'pasos', tipo: 'Nombre → fórmula → composición porcentual', micro: 'mc-masa-molar', gen: R => {
    const t = R.pick(una('pp', pctPares));
    const sists = ['sis', 'stock', 'trad'].filter(s => N.nombre(t.id, s));
    const sist = R.pick(sists);
    const nombre = N.nombre(t.id, sist);
    const comp = Q.parse(t.id).comp, M = mas(t.id), Mel = CAT().masas[t.el], sub = comp[t.el];
    const parte = Q.clean(sub * Mel);
    const d = entero(t.pct) ? 0 : 1;
    const sibs = Object.keys(CAT().compuestos).filter(o => o !== t.id && CAT().compuestos[o].clase !== 'elemento' && !CAT().compuestos[o].noAislado && !Q.parse(o).carga && mismosEls(t.id, o) && Q.parse(o).comp[t.el]);
    const dis = [];
    sibs.forEach(s => dis.push({ v: Q.pctComp(s)[t.el], mis: 'm-oso-ico-stock' }));
    if (sub > 1) dis.push({ v: Q.clean(Mel / M * 100), mis: 'e-masa-molar-subindice' });
    const otros = Object.keys(comp).filter(e => e !== t.el);
    dis.push({ v: Q.clean(100 - t.pct), mis: 'e-porcentaje-base' });
    dis.push({ v: Q.clean(parte / (M - parte) * 100), mis: 'e-porcentaje-base' });
    otros.forEach(e => dis.push({ v: Q.pctComp(t.id)[e], mis: 'e-porcentaje-base' }));
    const masasTxt = Object.keys(comp).map(e => comp[e] + '(' + ND(CAT().masas[e]) + ')').join(' + ');
    return numero(R, { q: '¿Qué porcentaje en masa de ' + nEl(t.el) + ' contiene el compuesto llamado «' + nombre + '» (nombre en la nomenclatura ' + NOMEN[sist] + ')?', ans: t.pct, u: '%', f: fPct(d), d, dis,
      masas: Object.keys(comp), especies: [t.id], key: ['A3', t.id, t.el, sist].join('|'),
      verif: { f: 'pctComp', args: [t.id], res: { [t.el]: t.pct } },
      sol: { qsol: true, datos: [T('Nombre: ') + T(nombre)], piden: 'El porcentaje en masa de ' + nEl(t.el) + ' en el compuesto.',
        idea: 'Primero la fórmula (por el nombre); después la masa molar y la parte que aporta el elemento.',
        pasos: [[T('Fórmula: ') + Q.ce(t.id)], [Q.masaMolarTex(t.id)], ['\\%' + Q.ce(t.el) + ' = \\dfrac{' + sub + '(' + ND(Mel) + ')}{' + ND(M) + '} \\times 100 = \\dfrac{' + ND(parte) + '}{' + ND(M) + '} \\times 100 = ' + ND(t.pct, d) + '\\,\\%']],
        res: ND(t.pct, d) + '\\,\\%', verif: 'Los porcentajes de todos los elementos deben sumar $100\\,\\%$.' } });
  } });

  // ---------- A4 · nombre → fórmula → masa de un elemento en una muestra ----------
  P.push({ d: 3, kind: 'pasos', tipo: 'Nombre → fórmula → masa de un elemento', micro: 'mc-mol', gen: R => {
    const t = R.pick(una('pp', pctPares));
    const sists = ['sis', 'stock', 'trad'].filter(s => N.nombre(t.id, s));
    const sist = R.pick(sists), nombre = N.nombre(t.id, sist);
    const comp = Q.parse(t.id).comp, M = mas(t.id), Mel = CAT().masas[t.el], sub = comp[t.el];
    const n = R.pick([0.25, 0.5, 1, 1.5, 2]);
    const X = Q.clean(n * M), mEl = Q.clean(n * sub * Mel);
    if (X > 500 || !dec1(X) || !dec2(mEl)) return null;
    const otros = Object.keys(comp).filter(e => e !== t.el);
    const sibs = Object.keys(CAT().compuestos).filter(o => o !== t.id && CAT().compuestos[o].clase !== 'elemento' && !CAT().compuestos[o].noAislado && !Q.parse(o).carga && mismosEls(t.id, o));
    const dis = [{ v: n * Mel, mis: 'e-masa-molar-subindice' }, { v: X - mEl, mis: 'e-porcentaje-base' }, { v: X / M * Mel * 1, mis: 'e-masa-molar-subindice' }, { v: X * Mel / (M - sub * Mel), mis: 'e-porcentaje-base' }];
    sibs.forEach(s => dis.push({ v: Q.clean(X * (Q.parse(s).comp[t.el] || 0) * Mel / mas(s)), mis: 'm-oso-ico-stock' }));
    dis.push({ v: Q.clean(n * sub), mis: 'e-atomos-vs-moleculas' });
    return numero(R, { q: '¿Qué masa de ' + nEl(t.el) + ' hay en ' + qty(X, 'g') + ' de «' + nombre + '» (nomenclatura ' + NOMEN[sist] + ')?', ans: mEl, u: 'g', dis,
      masas: Object.keys(comp), especies: [t.id], key: ['A4', t.id, t.el, sist, n].join('|'),
      verif: { f: 'masaMolar', args: [t.id], res: M },
      sol: { qsol: true, datos: ['m = ' + ND(X) + '\\ \\mathrm{g}', T('Nombre: ') + T(nombre)], piden: 'La masa de ' + nEl(t.el) + ' contenida en la muestra.', ecuacion: null,
        idea: 'Fórmula por el nombre; después gramos del compuesto, moles del compuesto, moles del elemento (subíndice) y gramos del elemento.',
        masasMolares: [t.id],
        cadenas: [{ t: T('Fórmula: ') && 'La fórmula es $' + Q.ce(t.id) + '$.', ini: { v: X, u: 'g', sp: t.id, d: K.dd(X) },
          factores: [{ num: { v: 1, u: 'mol', sp: t.id }, den: { v: M, u: 'g', sp: t.id, d: K.dd(M) } }, { num: { v: sub, u: 'mol', sp: t.el }, den: { v: 1, u: 'mol', sp: t.id } }, { num: { v: Mel, u: 'g', sp: t.el, d: K.dd(Mel) }, den: { v: 1, u: 'mol', sp: t.el } }],
          fin: { v: mEl, u: 'g', sp: t.el, d: K.dd(mEl) } }],
        res: 'm(' + Q.ce(t.el) + ') = ' + ND(mEl) + '\\ \\mathrm{g}', verif: 'La masa del elemento debe ser menor que la de la muestra: $' + ND(mEl) + ' < ' + ND(X) + '\\ \\mathrm{g}$.' } });
  } });

  // ---------- B1 · Lewis → geometría → polaridad (tres variantes) ----------
  P.push({ d: 2, kind: 'pasos', tipo: 'Lewis → geometría → polaridad', micro: 'mc-rpecv', gen: R => {
    const v = R.int(0, 2);
    const id = R.pick(v === 0 ? molPool('simple') : molPool('simple').concat(molPool('iones')));
    const m = dMol(id);
    if (!m.axe) return null;
    const regs = nX(m.axe) + m.k, base = regs <= 4 ? GEOS.slice(0, 5) : GEOS;
    const outros = G => shuf(R, base.filter(g => g !== m.gM && g !== m.gE && g !== G));
    const alt = outros();
    let q, ok, wr = [];
    const pol = m.ion ? null : E.polaridad(id);
    if (v === 0 && !m.ion) {
      q = 'Para la molécula ' + ceT(id) + ': dibuja su estructura de Lewis, determina su forma con la teoría RPECV y decide si es polar. ¿Cuál es la geometría molecular y la polaridad?';
      ok = m.gM + '; molécula ' + polTxt(pol);
      if (m.gE !== m.gM) wr.push({ t: m.gE + '; molécula ' + polTxt(pol), mis: 'm-geometria-sin-pares' }, { t: m.gE + '; molécula ' + polTxt(!pol), mis: 'm-geometria-sin-pares' });
      wr.push({ t: m.gM + '; molécula ' + polTxt(!pol), mis: pol ? null : 'm-enlace-polar-molecula-polar' });
      alt.slice(0, 3).forEach((g, i) => wr.push({ t: g + '; molécula ' + polTxt(i % 2 ? pol : !pol), mis: null }));
    } else if (v === 1 || (v === 0 && m.ion)) {
      q = 'En la estructura de Lewis ' + (m.ion ? 'del ion ' : 'de la molécula ') + ceT(id) + ', ¿cuántos pares libres hay sobre el átomo central y cuáles son las geometrías electrónica y molecular?';
      ok = libresTxt(m.k) + '; electrónica ' + m.gE + '; molecular ' + m.gM;
      [m.k + 1, m.k - 1, m.k + 2].filter(k => k >= 0 && k <= 3).forEach(k => wr.push({ t: libresTxt(k) + '; electrónica ' + m.gE + '; molecular ' + m.gM, mis: 'e-lewis-conteo' }));
      if (m.gE !== m.gM) wr.push({ t: libresTxt(m.k) + '; electrónica ' + m.gE + '; molecular ' + m.gE, mis: 'm-geometria-sin-pares' }, { t: libresTxt(0) + '; electrónica ' + m.gE + '; molecular ' + m.gE, mis: 'm-geometria-sin-pares' });
      alt.slice(0, 3).forEach(g => wr.push({ t: libresTxt(m.k) + '; electrónica ' + m.gE + '; molecular ' + g, mis: null }));
    } else {
      q = 'Para ' + (m.ion ? 'el ion ' : 'la molécula ') + ceT(id) + ': ¿cuántos electrones de valencia deben aparecer en su estructura de Lewis y cuál es su geometría molecular?';
      ok = m.tot + ' electrones; ' + m.gM;
      [m.tot + 2, m.tot - 2, m.tot - m.carga * 2, m.tot + m.carga].forEach(n => { if (n > 0 && n !== m.tot) wr.push({ t: n + ' electrones; ' + m.gM, mis: 'e-lewis-conteo' }); });
      if (m.gE !== m.gM) wr.push({ t: m.tot + ' electrones; ' + m.gE, mis: 'm-geometria-sin-pares' });
      alt.slice(0, 2).forEach(g => wr.push({ t: m.tot + ' electrones; ' + g, mis: null }));
    }
    const pasos = [[T('Electrones de valencia: ') + m.suma, '\\Rightarrow ' + (m.tot / 2) + T(' pares')]];
    pasos[0] = [T('Electrones de valencia: ') + m.suma];
    pasos.push([T('Átomo central ') + Q.ce(m.rp.central) + T(': ') + nX(m.axe) + T(' regiones de enlace, ' + libresTxt(m.k))]);
    pasos.push([axeTex(m.axe) + '\\ \\Rightarrow\\ ' + T('geometría electrónica ' + m.gE + ', molecular ' + m.gM)]);
    if (!m.ion) pasos.push([T(E.polaridadInfo(id).motivo.replace(/ΔEN/g, 'diferencia de electronegatividad'))]);
    const resTxt = v === 0 && !m.ion ? m.gM + ', ' + polTxt(pol) : v === 2 ? m.tot + ' e; ' + m.gM : libresTxt(m.k) + ', ' + m.gE + ' / ' + m.gM;
    return texto(R, { q, ok, wr, fig: figSi({ kind: 'lewis', id, cf: true, resonancia: false }), especies: [id], key: ['B1', id, v].join('|'),
      verif: { f: 'rpecv', args: [id], res: { gMol: m.gM } },
      sol: { qsol: true, datos: [Q.ce(id)], piden: 'La estructura de Lewis, la geometría molecular y, si es una molécula, su polaridad.',
        idea: 'Se cuentan los electrones, se dibuja la estructura, se cuentan las regiones de electrones alrededor del átomo central (pares libres incluidos) y se estudia si los dipolos se cancelan.',
        pasos, fig: figSi({ kind: 'geometria', id, angulos: true, nombres: true, dipolos: !m.ion }), res: T(resTxt) } });
  } });

  // ---------- B2 · Lewis → geometría → polaridad → fuerzas intermoleculares ----------
  P.push({ d: 3, kind: 'pasos', tipo: 'Lewis → geometría → polaridad → fuerzas intermoleculares', micro: 'mc-rpecv', gen: R => {
    const id = R.pick(molPool('fim'));
    const v = R.int(0, 1);
    const m = dMol(id), fi = E.fim(id), dom = razonFim(id), pol = E.polaridad(id), conH = cuentaH(id) > 0;
    const LON = 'solo fuerzas de London', DIP = 'fuerzas de London y dipolo-dipolo', PH = 'fuerzas de London, dipolo-dipolo y puentes de hidrógeno';
    let q, ok, wr = [];
    if (v === 0) {
      q = 'Una muestra líquida o sólida de ' + ceT(id) + ' (molécula). Tras analizar su estructura de Lewis, su geometría y su polaridad, ¿qué fuerzas intermoleculares actúan entre sus moléculas?';
      const todos = { london: LON, dipolo: DIP, 'puente-h': PH };
      ok = todos[dom];
      ['london', 'dipolo', 'puente-h'].filter(x => x !== dom).forEach(x => {
        let mis = null;
        if (x === 'dipolo' && dom === 'london') mis = 'm-enlace-polar-molecula-polar';
        if (x === 'puente-h' && conH) mis = 'm-puente-h-cualquier-h';
        wr.push({ t: todos[x], mis });
      });
      wr.push({ t: 'enlaces covalentes entre los átomos de cada molécula', mis: 'e-fim-intramolecular' }, { t: 'fuerzas ion-dipolo', mis: null });
    } else {
      q = 'Entre las moléculas de ' + ceT(id) + ' actúan varias fuerzas intermoleculares. Según su Lewis, su geometría y su polaridad, ¿cuál es la más intensa?';
      ok = FNOM[dom];
      ['london', 'dipolo', 'puente-h'].filter(x => x !== dom).forEach(x => {
        let mis = null;
        if (x === 'dipolo' && dom === 'london') mis = 'm-enlace-polar-molecula-polar';
        if (x === 'puente-h' && conH) mis = 'm-puente-h-cualquier-h';
        wr.push({ t: FNOM[x], mis });
      });
      wr.push({ t: 'los enlaces covalentes dentro de cada molécula', mis: 'e-fim-intramolecular' }, { t: 'fuerzas ion-dipolo', mis: null });
    }
    const info = E.polaridadInfo(id);
    const pasos = [[T('Electrones de valencia: ') + m.suma]];
    if (m.axe) { pasos.push([axeTex(m.axe) + '\\ \\Rightarrow\\ ' + T('geometría molecular ' + m.gM)]); }
    pasos.push([T(info.motivo.replace(/ΔEN/g, 'diferencia de electronegatividad'))]);
    pasos.push([T('Molécula ' + polTxt(pol) + (conH ? (fi.includes('puente-h') ? '; el hidrógeno está unido a N, O o F: hay puentes de hidrógeno' : '; el hidrógeno NO está unido a N, O ni F: no hay puentes de hidrógeno') : ''))]);
    pasos.push([T('Fuerzas presentes: ' + fi.map(x => ({ london: 'London', dipolo: 'dipolo-dipolo', 'puente-h': 'puentes de hidrógeno' }[x])).join(', '))]);
    return texto(R, { q, ok, wr, fig: figSi({ kind: 'lewis', id, cf: true, resonancia: false }), especies: [id], key: ['B2', id, v].join('|'),
      verif: { f: 'fim', args: [id], res: fi },
      sol: { qsol: true, datos: [Q.ce(id)], piden: v === 0 ? 'Las fuerzas intermoleculares entre moléculas de la sustancia.' : 'La fuerza intermolecular más intensa.',
        idea: 'Se encadena: Lewis, geometría, polaridad y, con ella, el tipo de fuerza. Los enlaces dentro de la molécula no cuentan.',
        pasos, fig: figSi({ kind: 'fim', id, n: 3 }), res: T(v === 0 ? ok : FNOM[dom]) } });
  } });

  // ---------- B3 · comparar puntos de ebullición por las fuerzas ----------
  const PARES_PE = [['H2O', 'H2S'], ['HF', 'HCl'], ['HF', 'HBr'], ['NH3', 'H2S'], ['H2O', 'CH4'], ['NH3', 'CH4'], ['CH3OH', 'CH4'], ['H2S', 'CH4'], ['H2S', 'SiH4'], ['C2H5OH', 'H2S'], ['CH3OH', 'H2S'], ['H2O2', 'H2S'], ['HF', 'CH4'], ['HCl', 'CH4']];
  P.push({ d: 3, kind: 'pasos', tipo: 'Punto de ebullición y fuerzas intermoleculares', micro: 'mc-puente-h', gen: R => {
    const par = R.pick(PARES_PE), orden = R.int(0, 1), menor = R.int(0, 1) === 1;
    const [hi, lo] = par;
    if (!E.preguntable(hi, 'fim') || !E.preguntable(lo, 'fim')) return null;
    const A = orden ? lo : hi, B = orden ? hi : lo;
    const dh = razonFim(hi), dl = razonFim(lo);
    const ganador = menor ? lo : hi, perdedor = menor ? hi : lo;
    const pte = x => razonFim(x) === 'puente-h', cmp = x => (menor ? 'más débiles' : pte(x) ? 'más intensos' : 'más intensas');
    const frase = (x, y) => ceT(x) + ': entre sus moléculas hay ' + FNOM[razonFim(x)] + ', ' + cmp(x) + ' que ' + (pte(y) ? 'los puentes de hidrógeno' : 'las ' + FNOM[razonFim(y)]) + ' de ' + ceT(y);
    const ok = frase(ganador, perdedor);
    const wr = [];
    wr.push({ t: frase(perdedor, ganador), mis: cuentaH(perdedor) > 0 && razonFim(perdedor) !== 'puente-h' ? 'm-puente-h-cualquier-h' : null });
    // Quien ordena solo por la masa: se ofrece cuando esa idea lleva a la otra sustancia (si lleva a la misma, la opción sería discutible).
    if (menor ? mas(perdedor) < mas(ganador) : mas(perdedor) > mas(ganador)) wr.push({ t: ceT(perdedor) + ': tiene ' + (menor ? 'la menor masa molar, por eso hierve a menor' : 'la mayor masa molar, por eso hierve a mayor') + ' temperatura', mis: 'n2-fim-por-masa' });
    wr.push({ t: ceT(ganador) + ': sus enlaces covalentes internos son ' + (menor ? 'más débiles' : 'más fuertes') + ' y hay que romperlos para hervir', mis: 'e-fim-intramolecular' });
    wr.push({ t: ceT(perdedor) + ': tiene ' + (cuentaH(perdedor) > cuentaH(ganador) ? 'más' : 'menos') + ' átomos de hidrógeno, por lo que ' + (menor ? 'hierve a menor' : 'hierve a mayor') + ' temperatura', mis: cuentaH(perdedor) > cuentaH(ganador) ? 'm-puente-h-cualquier-h' : null });
    wr.push({ t: 'Hierven a la misma temperatura, porque las dos sustancias son moléculas covalentes', mis: 'e-fim-intramolecular' });
    const info = x => { const m = dMol(x); return [T(x === hi || true ? '' : '')]; };
    const lin = x => T('Molécula ') + Q.ce(x) + T(': ' + polTxt(E.polaridad(x)) + '; fuerzas: ' + E.fim(x).map(f => ({ london: 'London', dipolo: 'dipolo-dipolo', 'puente-h': 'puentes de hidrógeno' }[f])).join(', '));
    return texto(R, { q: 'Se comparan dos sustancias moleculares: ' + ceT(A) + ' y ' + ceT(B) + '. Analizando su Lewis, su polaridad y sus fuerzas intermoleculares, ¿cuál tiene el punto de ebullición ' + (menor ? 'MENOR' : 'MAYOR') + ' y por qué?',
      ok, wr, masas: Q.elementos([hi, lo]), especies: [hi, lo], key: ['B3', hi, lo, orden, menor ? 'menor' : 'mayor'].join('|'),
      verif: { f: 'fim', args: [hi], res: E.fim(hi) },
      sol: { qsol: true, datos: [Q.ce(hi) + T(' y ') + Q.ce(lo)], piden: 'La sustancia de ' + (menor ? 'menor' : 'mayor') + ' punto de ebullición.',
        idea: 'Hervir vence las fuerzas ENTRE moléculas, no los enlaces dentro de ellas. Con masas parecidas, el orden es: puentes de hidrógeno, dipolo-dipolo, London. Una molécula mucho más grande puede ganar solo con London.',
        pasos: [[lin(hi)], [lin(lo)], [T('Mayor punto de ebullición: ') + Q.ce(hi)]], res: Q.ce(ganador) } });
  } });

  // ---------- B4 · ordenar tres sustancias por punto de ebullición ----------
  const TERNAS_PE = [['CH4', 'H2S', 'H2O'], ['CH4', 'HCl', 'HF'], ['SiH4', 'H2S', 'H2O'], ['CH4', 'H2S', 'NH3'], ['SiH4', 'HCl', 'HF'], ['CH4', 'SiH4', 'H2O'], ['CH4', 'SiH4', 'H2S'], ['CH4', 'H2S', 'CH3OH']];
  P.push({ d: 3, kind: 'pasos', tipo: 'Ordenar puntos de ebullición', micro: 'mc-puente-h', gen: R => {
    const base = R.pick(TERNAS_PE), mayorAMenor = R.int(0, 1) === 1;
    if (!base.every(x => E.preguntable(x, 'fim'))) return null;
    const mostrado = shuf(R, base);
    const asc = base.slice();
    const sec = arr => arr.map(x => ceT(x)).join(' $<$ ');
    const ord = a => (mayorAMenor ? a.slice().reverse() : a);
    const txt = a => ord(a).map(x => '$' + Q.ce(x) + '$').join(mayorAMenor ? ' $>$ ' : ' $<$ ');
    const ok = txt(asc);
    const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map(p => p.map(i => asc[i]));
    const porMasa = asc.slice().sort((a, b) => mas(a) - mas(b)), porH = asc.slice().sort((a, b) => cuentaH(a) - cuentaH(b));
    const wr = [{ t: txt(asc.slice().reverse()), mis: 'n2-fim-por-masa' }];
    if (porMasa.join() !== asc.join()) wr.push({ t: txt(porMasa), mis: 'n2-fim-por-masa' });
    if (porH.join() !== asc.join()) wr.push({ t: txt(porH), mis: 'm-puente-h-cualquier-h' });
    perms.forEach(p => wr.push({ t: txt(p), mis: null }));
    const lin = x => T('Molécula ') + Q.ce(x) + T(': fuerza principal: ' + FNOM[razonFim(x)] + ', ' + ND(mas(x)) + ' g/mol');
    return texto(R, { q: 'Las sustancias ' + mostrado.map(ceT).join(', ') + ' son moleculares. Según sus fuerzas intermoleculares, ¿cuál es el orden de sus puntos de ebullición, de ' + (mayorAMenor ? 'mayor a menor' : 'menor a mayor') + '?',
      ok, wr, masas: Q.elementos(base), especies: base, key: ['B4', base.join(), mostrado.join(), mayorAMenor].join('|'),
      verif: { f: 'fim', args: [asc[2]], res: E.fim(asc[2]) },
      sol: { qsol: true, datos: base.map(x => Q.ce(x)), piden: 'El orden de los puntos de ebullición.', idea: 'Se clasifica la fuerza intermolecular de cada una (puente de hidrógeno > dipolo-dipolo > London, con masas parecidas); si son del mismo tipo, hierve más alto la de mayor masa molar.',
        pasos: asc.map(x => [lin(x)]), res: T('de menor a mayor: ') + asc.map(x => Q.ce(x)).join('\\ <\\ ') } });
  } });

  // ---------- B5 · solubilidad: semejante disuelve a semejante ----------
  const SOLUTOS = [['NH3', 'polar'], ['CH3OH', 'polar'], ['C2H5OH', 'polar'], ['HF', 'polar'], ['HCHO', 'polar'], ['NaCl', 'ionico'], ['KCl', 'ionico'], ['KNO3', 'ionico'], ['NaOH', 'ionico'], ['CH4', 'no'], ['CCl4', 'no'], ['CS2', 'no'], ['C2H4', 'no'], ['Cl2', 'no'], ['SiH4', 'no']];
  P.push({ d: 3, kind: 'pasos', tipo: 'Solubilidad y polaridad', micro: 'mc-puente-h', gen: R => {
    const [s, tipo] = R.pick(SOLUTOS);
    const nop = ['CCl4', 'CS2'].find(x => x !== s) ? R.pick(['CCl4', 'CS2'].filter(x => x !== s)) : 'CCl4';
    const orden = R.int(0, 1);
    const pol = 'H2O';
    const A = orden ? nop : pol, B = orden ? pol : nop;
    const mejor = tipo === 'no' ? nop : pol, peor = mejor === pol ? nop : pol;
    const hayH = tipo === 'polar' && E.fim(s).includes('puente-h');
    const razon = tipo === 'ionico' ? 'las moléculas polares del agua rodean a los iones y los atraen (ion-dipolo)'
      : tipo === 'polar' ? (hayH ? 'ambas son polares y pueden formar puentes de hidrógeno entre sí' : 'ambas son polares y se atraen con fuerzas dipolo-dipolo')
        : 'ambas son no polares y solo tienen fuerzas de London (semejante disuelve a semejante)';
    const ok = ceT(mejor) + ', porque ' + razon;
    const wr = [];
    if (tipo === 'ionico') wr.push({ t: ceT(peor) + ', porque ' + ceT(s) + ' es una molécula igual que el disolvente', mis: 'm-nacl-moleculas' }, { t: ceT(peor) + ', porque el enlace iónico se parece al enlace covalente del disolvente', mis: 'n2-semejante-mal' });
    if (tipo === 'polar') wr.push({ t: ceT(peor) + ', porque las dos sustancias son moléculas covalentes', mis: 'n2-semejante-mal' }, { t: ceT(peor) + ', porque tiene mayor masa molar que el agua', mis: 'n2-fim-por-masa' });
    if (tipo === 'no') {
      wr.push({ t: ceT(peor) + ', porque sus enlaces son polares y por eso la molécula es polar', mis: 'm-enlace-polar-molecula-polar' });
      if (cuentaH(s) > 0) wr.push({ t: ceT(peor) + ', porque contiene hidrógeno y forma puentes de hidrógeno con el agua', mis: 'm-puente-h-cualquier-h' });
      wr.push({ t: ceT(peor) + ', porque todas las sustancias moleculares se disuelven en agua', mis: 'n2-semejante-mal' });
    }
    wr.push({ t: ceT(mejor) + ', porque tiene mayor masa molar y por eso atrae más al soluto', mis: 'n2-fim-por-masa' });
    wr.push({ t: 'En los dos por igual, porque el disolvente no influye en la solubilidad', mis: 'n2-semejante-mal' });
    wr.push({ t: ceT(peor) + ', porque al disolverse se rompen los enlaces covalentes del soluto', mis: 'e-fim-intramolecular' });
    const clasif = tipo === 'ionico' ? 'compuesto iónico (red de iones)' : tipo === 'polar' ? 'molécula polar' : 'molécula no polar';
    return texto(R, { q: 'Se quiere disolver ' + ceT(s) + ' en uno de dos disolventes líquidos: ' + ceT(A) + ' o ' + ceT(B) + '. ¿En cuál se disuelve mejor y por qué?',
      ok, wr, masas: Q.elementos([s, pol, nop]), especies: [s, pol, nop], key: ['B5', s, nop, orden].join('|'),
      sol: { qsol: true, datos: [Q.ce(s) + T(': ' + clasif), Q.ce(pol) + T(': polar'), Q.ce(nop) + T(': no polar')], piden: 'El mejor disolvente y la razón.',
        idea: 'Semejante disuelve a semejante: lo polar o iónico con disolventes polares; lo no polar con disolventes no polares.',
        pasos: [[T('Soluto: ' + clasif)], [T('Mejor disolvente: ') + Q.ce(mejor)]], res: Q.ce(mejor) } });
  } });

  // ---------- C1 · limitante → masa de producto ----------
  P.push({ d: 2, kind: 'pasos', tipo: 'Limitante → masa de producto', micro: 'mc-relacion-molar', gen: R => {
    const g = armarLim(R, { maxCoef: 3, trampa: true });
    if (!g) return null;
    const [A, B] = g.rs, E_ = g.E, L_ = g.L, molL = g.mol0[L_.id];
    const dis = [{ v: prodDe(g, E_, g.mol0[E_.id]), mis: 'm-limitante-menor-masa' }, { v: Q.clean(molL * mas(g.P.id)), mis: 'e-olvida-coef' },
      { v: Q.clean(molL * L_.coef / g.P.coef * mas(g.P.id)), mis: 'e-relacion-invertida' }, { v: Q.clean(g.m0[L_.id] * g.P.coef / L_.coef), mis: 'e-relacion-masas' },
      { v: Q.clean(g.m0[A.id] + g.m0[B.id]), mis: 'n2-suma-masas' }];
    return numero(R, { q: 'En un recipiente se mezclan ' + qty(g.m0[A.id], 'g') + ' de ' + ceT(A.id) + ' con ' + qty(g.m0[B.id], 'g') + ' de ' + ceT(B.id) + ' según la ecuación ' + enunciadoRx(g) + '. Si la reacción es completa (rendimiento $100\\,\\%$), ¿qué masa de ' + ceT(g.P.id) + ' se forma?',
      ans: g.mP, u: 'g', dis, masas: Q.elementos(idsRx(g)), especies: idsRx(g), rx: g.rx, key: ['C1', g.rx, g.m0[A.id], g.m0[B.id], g.P.id].join('|'),
      verif: { f: 'limitante', args: [g.rx, g.mol0], res: { lim: L_.id, prod: { [g.P.id]: g.res.prod[g.P.id] } } },
      sol: { qsol: true, datos: [A, B].map(s => 'm(' + Q.ce(s.id) + ') = ' + ND(g.m0[s.id]) + '\\ \\mathrm{g}'), piden: 'La masa de ' + ceT(g.P.id) + ' que se forma.', ecuacion: g.rx,
        masasMolares: idsRx(g).filter((x, i, a) => a.indexOf(x) === i),
        cadenas: [cadMol(A.id, g.m0[A.id], g.mol0[A.id]), cadMol(B.id, g.m0[B.id], g.mol0[B.id]), cadProd(g, molL, g.mP)],
        icf: { rx: g.rx, mol0: g.mol0, sig: 3, antesDe: 2 }, res: 'm(' + Q.ce(g.P.id) + ') = ' + ND(g.mP) + '\\ \\mathrm{g}',
        verif: Q.verifMasaTxt(g.rx, g.mol0, { sig: 3 }) } });
  } });

  // ---------- C2 · limitante → masa que sobra ----------
  P.push({ d: 3, kind: 'pasos', tipo: 'Limitante → masa del reactivo en exceso', micro: 'mc-relacion-molar', gen: R => {
    const g = armarLim(R, { maxCoef: 4, trampa: true });
    if (!g) return null;
    const [A, B] = g.rs, E_ = g.E, L_ = g.L, molL = g.mol0[L_.id];
    const molE = g.res.exceso[E_.id], ans = Q.clean(molE * mas(E_.id));
    if (!(ans >= 1) || !dec2(ans)) return null;
    const consumidoMol = Q.clean(molL * E_.coef / L_.coef), consumidoG = Q.clean(consumidoMol * mas(E_.id));
    const dis = [{ v: g.m0[E_.id], mis: 'n2-sobrante-inicial' }, { v: Q.clean(g.m0[E_.id] - molL * mas(E_.id)), mis: 'e-olvida-coef' }, { v: Q.clean(g.m0[E_.id] - molL * L_.coef / E_.coef * mas(E_.id)), mis: 'e-relacion-invertida' },
      { v: Q.clean(g.m0[E_.id] - g.m0[L_.id]), mis: 'e-relacion-masas' }, { v: consumidoG, mis: null }];
    return numero(R, { q: 'Se mezclan ' + qty(g.m0[A.id], 'g') + ' de ' + ceT(A.id) + ' con ' + qty(g.m0[B.id], 'g') + ' de ' + ceT(B.id) + ' y reaccionan por completo según ' + enunciadoRx(g) + '. Cuando termina la reacción, ¿qué masa del reactivo en exceso queda sin reaccionar?',
      ans, u: 'g', dis, masas: Q.elementos(idsRx(g)), especies: idsRx(g), rx: g.rx, key: ['C2', g.rx, g.m0[A.id], g.m0[B.id]].join('|'),
      verif: { f: 'limitante', args: [g.rx, g.mol0], res: { lim: L_.id, exceso: { [E_.id]: molE } } },
      sol: { qsol: true, datos: [A, B].map(s => 'm(' + Q.ce(s.id) + ') = ' + ND(g.m0[s.id]) + '\\ \\mathrm{g}'), piden: 'La masa que sobra del reactivo en exceso.', ecuacion: g.rx,
        masasMolares: [A.id, B.id], cadenas: [cadMol(A.id, g.m0[A.id], g.mol0[A.id]), cadMol(B.id, g.m0[B.id], g.mol0[B.id])], icf: { rx: g.rx, mol0: g.mol0, sig: 3 },
        pasos: [['m_{' + T('sobra') + '}(' + Q.ce(E_.id) + ') = ' + ND(molE) + '\\ \\mathrm{mol} \\times ' + ND(mas(E_.id)) + '\\ \\mathrm{g/mol} = ' + ND(ans) + '\\ \\mathrm{g}']],
        res: 'm_{' + T('sobra') + '}(' + Q.ce(E_.id) + ') = ' + ND(ans) + '\\ \\mathrm{g}', verif: 'Inicial $-$ consumido: $' + ND(g.m0[E_.id]) + ' - ' + ND(consumidoG) + ' = ' + ND(ans) + '\\ \\mathrm{g}$.' } });
  } });

  // ---------- C3 · limitante + rendimiento → masa real ----------
  P.push({ d: 3, kind: 'pasos', tipo: 'Limitante + rendimiento', micro: 'mc-relacion-molar', gen: R => {
    const g = armarLim(R, { maxCoef: 4, trampa: true });
    if (!g) return null;
    const eta = R.pick([50, 60, 75, 80, 90]);
    const [A, B] = g.rs, E_ = g.E, L_ = g.L, molL = g.mol0[L_.id];
    const real = Q.clean(g.mP * eta / 100);
    if (!dec2(real) || real < 1) return null;
    const mE = prodDe(g, E_, g.mol0[E_.id]);
    const dis = [{ v: g.mP, mis: 'n2-olvida-rendimiento' }, { v: Q.clean(g.mP * 100 / eta), mis: 'e-rendimiento-invertido' }, { v: Q.clean(mE * eta / 100), mis: 'm-limitante-menor-masa' },
      { v: Q.clean(molL * mas(g.P.id) * eta / 100), mis: 'e-olvida-coef' }, { v: Q.clean(g.mP * (100 - eta) / 100), mis: null }];
    return numero(R, { q: 'Se hacen reaccionar ' + qty(g.m0[A.id], 'g') + ' de ' + ceT(A.id) + ' con ' + qty(g.m0[B.id], 'g') + ' de ' + ceT(B.id) + ' según ' + enunciadoRx(g) + '. El rendimiento de la reacción es de $' + eta + '\\,\\%$. ¿Qué masa de ' + ceT(g.P.id) + ' se obtiene realmente?',
      ans: real, u: 'g', dis, masas: Q.elementos(idsRx(g)), especies: idsRx(g), rx: g.rx, key: ['C3', g.rx, g.m0[A.id], g.m0[B.id], g.P.id, eta].join('|'),
      verif: { f: 'limitante', args: [g.rx, g.mol0], res: { lim: L_.id, prod: { [g.P.id]: g.res.prod[g.P.id] } } },
      sol: { qsol: true, datos: [A, B].map(s => 'm(' + Q.ce(s.id) + ') = ' + ND(g.m0[s.id]) + '\\ \\mathrm{g}').concat(['\\eta = ' + eta + '\\,\\%']), piden: 'La masa real de ' + ceT(g.P.id) + '.', ecuacion: g.rx,
        masasMolares: idsRx(g).filter((x, i, a) => a.indexOf(x) === i),
        cadenas: [cadMol(A.id, g.m0[A.id], g.mol0[A.id]), cadMol(B.id, g.m0[B.id], g.mol0[B.id]), cadProd(g, molL, g.mP, 'm_{' + T('teórica') + '}(' + Q.ce(g.P.id) + ')')],
        icf: { rx: g.rx, mol0: g.mol0, sig: 3, antesDe: 2 }, pasos: [['m_{' + T('real') + '} = ' + ND(g.mP) + '\\ \\mathrm{g} \\times \\dfrac{' + eta + '}{100} = ' + ND(real) + '\\ \\mathrm{g}']],
        res: 'm_{' + T('real') + '}(' + Q.ce(g.P.id) + ') = ' + ND(real) + '\\ \\mathrm{g}', verif: 'La masa real ($' + ND(real) + '\\ \\mathrm{g}$) es menor que la teórica ($' + ND(g.mP) + '\\ \\mathrm{g}$), como debe ser.' } });
  } });

  // ---------- C4 · limitante → rendimiento porcentual ----------
  P.push({ d: 3, kind: 'pasos', tipo: 'Limitante → rendimiento porcentual', micro: 'mc-regla3', gen: R => {
    const g = armarLim(R, { maxCoef: 4, trampa: true });
    if (!g) return null;
    const eta = R.pick([50, 60, 75, 80, 90]);
    const [A, B] = g.rs, E_ = g.E, L_ = g.L, molL = g.mol0[L_.id];
    const real = Q.clean(g.mP * eta / 100);
    if (!dec2(real) || real < 1) return null;
    const mE = prodDe(g, E_, g.mol0[E_.id]), sinCoef = Q.clean(molL * mas(g.P.id));
    const dis = [{ v: g.mP / real * 100, mis: 'e-rendimiento-invertido' }, { v: real / mE * 100, mis: 'm-limitante-menor-masa' }, { v: real / sinCoef * 100, mis: 'e-olvida-coef' }, { v: 100 - eta, mis: null }, { v: real, mis: null }];
    return numero(R, { q: 'Se hacen reaccionar ' + qty(g.m0[A.id], 'g') + ' de ' + ceT(A.id) + ' con ' + qty(g.m0[B.id], 'g') + ' de ' + ceT(B.id) + ' según ' + enunciadoRx(g) + '. Al final se recogen ' + qty(real, 'g') + ' de ' + ceT(g.P.id) + '. ¿Cuál es el rendimiento porcentual?',
      ans: eta, u: '%', f: fPct(0), d: 0, dis, masas: Q.elementos(idsRx(g)), especies: idsRx(g), rx: g.rx, key: ['C4', g.rx, g.m0[A.id], g.m0[B.id], g.P.id, eta].join('|'),
      verif: { f: 'rendimiento', args: [real, g.mP], res: eta },
      sol: { qsol: true, datos: [A, B].map(s => 'm(' + Q.ce(s.id) + ') = ' + ND(g.m0[s.id]) + '\\ \\mathrm{g}').concat(['m_{' + T('real') + '} = ' + ND(real) + '\\ \\mathrm{g}']), piden: 'El rendimiento porcentual.', ecuacion: g.rx,
        masasMolares: idsRx(g).filter((x, i, a) => a.indexOf(x) === i),
        cadenas: [cadMol(A.id, g.m0[A.id], g.mol0[A.id]), cadMol(B.id, g.m0[B.id], g.mol0[B.id]), cadProd(g, molL, g.mP, 'm_{' + T('teórica') + '}(' + Q.ce(g.P.id) + ')')],
        icf: { rx: g.rx, mol0: g.mol0, sig: 3, antesDe: 2 }, pasos: [['\\eta = \\dfrac{m_{' + T('real') + '}}{m_{' + T('teórica') + '}} \\times 100 = \\dfrac{' + ND(real) + '}{' + ND(g.mP) + '} \\times 100 = ' + eta + '\\,\\%']],
        res: '\\eta = ' + eta + '\\,\\%', verif: 'Un rendimiento nunca supera $100\\,\\%$: $' + eta + '\\,\\% \\le 100\\,\\%$ ✓' } });
  } });

  // ---------- C5 · pureza + rendimiento (descomposición) ----------
  const DESC = ['caco3-d', 'mgco3-d', 'kclo3-d', 'hgo-d', 'nahco3-d', 'nh4no3-d'];
  P.push({ d: 3, kind: 'pasos', tipo: 'Pureza + rendimiento', micro: 'mc-regla3', gen: R => {
    const rx = R.pick(DESC), rs = reactivos2(rx)[0], ps = productos(rx).filter(s => s.estado !== 'l');
    const Pd = R.pick(ps.length ? ps : productos(rx));
    const x = R.pick([0.25, 0.5, 1, 1.5, 2]), p = R.pick([50, 60, 75, 80, 90]), eta = R.pick([50, 60, 75, 80, 90]);
    const molPuro = Q.clean(rs.coef * x), mPuro = Q.clean(molPuro * mas(rs.id)), mMuestra = Q.clean(mPuro * 100 / p);
    const teor = Q.clean(x * Pd.coef * mas(Pd.id)), real = Q.clean(teor * eta / 100);
    if (!dec1(mMuestra) || mMuestra > 600 || mMuestra < 1 || !dec2(real) || real < 1 || !dec2(teor)) return null;
    const Tfull = Q.clean(mMuestra / mas(rs.id) * Pd.coef / rs.coef * mas(Pd.id));
    const dis = [{ v: Tfull * eta / 100, mis: 'e-pureza' }, { v: teor, mis: 'n2-olvida-rendimiento' }, { v: teor * 100 / eta, mis: 'e-rendimiento-invertido' }, { v: Tfull, mis: 'e-pureza' },
      { v: mMuestra / mas(rs.id) * mas(Pd.id) * p / 100 * eta / 100, mis: 'e-olvida-coef' }, { v: teor * (100 - eta) / 100, mis: null }];
    const nombreR = N.nombre(rs.id, 'trad') || N.nombre(rs.id, 'stock') || N.nombre(rs.id, 'sis');
    const g = { rx, rs: [rs], P: Pd, L: rs };
    return numero(R, { q: 'Una muestra de ' + qty(mMuestra, 'g') + ' de ' + nombreR + ' impuro (' + ceT(rs.id) + ') tiene una pureza del $' + p + '\\,\\%$ y se descompone con calor según ' + enunciadoRx({ rx }) + '. Si el rendimiento es del $' + eta + '\\,\\%$, ¿qué masa de ' + ceT(Pd.id) + ' se obtiene?',
      ans: real, u: 'g', dis, masas: Q.elementos(idsRx({ rs: [rs], ps: productos(rx) })), especies: [rs.id].concat(productos(rx).map(s => s.id)), rx, key: ['C5', rx, mMuestra, p, eta, Pd.id].join('|'),
      verif: { f: 'masaMasa', args: [rx, rs.id, mMuestra, Pd.id, { pureza: p, rendimiento: eta }], res: real },
      sol: { qsol: true, datos: ['m_{' + T('muestra') + '} = ' + ND(mMuestra) + '\\ \\mathrm{g}', T('pureza ') + p + '\\,\\%', '\\eta = ' + eta + '\\,\\%'], piden: 'La masa real de ' + ceT(Pd.id) + '.', ecuacion: rx,
        masasMolares: [rs.id, Pd.id],
        cadenas: [{ t: 'Solo la parte pura reacciona: $' + ND(mMuestra) + '\\ \\mathrm{g} \\times ' + ND(p / 100) + ' = ' + ND(mPuro) + '\\ \\mathrm{g}$.', izq: 'm(' + Q.ce(Pd.id) + ')_{' + T('teórica') + '}',
          ini: { v: mPuro, u: 'g', sp: rs.id, d: K.dd(mPuro) }, factores: [{ num: { v: 1, u: 'mol', sp: rs.id }, den: { v: mas(rs.id), u: 'g', sp: rs.id, d: K.dd(mas(rs.id)) } }, { num: { v: Pd.coef, u: 'mol', sp: Pd.id }, den: { v: rs.coef, u: 'mol', sp: rs.id } }, { num: { v: mas(Pd.id), u: 'g', sp: Pd.id, d: K.dd(mas(Pd.id)) }, den: { v: 1, u: 'mol', sp: Pd.id } }], fin: { v: teor, u: 'g', sp: Pd.id, d: K.dd(teor) } }],
        pasos: [['m_{' + T('real') + '} = ' + ND(teor) + '\\ \\mathrm{g} \\times \\dfrac{' + eta + '}{100} = ' + ND(real) + '\\ \\mathrm{g}']],
        res: 'm_{' + T('real') + '}(' + Q.ce(Pd.id) + ') = ' + ND(real) + '\\ \\mathrm{g}', verif: 'Orden de las correcciones: pureza (antes de los moles) y rendimiento (sobre el resultado teórico).' } });
  } });
  function reactivos2(rx) { return Q.especiesRx(rx).filter(s => s.lado === 'r'); }

  // ---------- C6 · pureza + limitante + rendimiento ----------
  P.push({ d: 3, kind: 'pasos', tipo: 'Pureza + limitante + rendimiento', micro: 'mc-relacion-molar', gen: R => {
    const g = armarLim(R, { maxCoef: 3, solido: true });
    if (!g) return null;
    const sIdx = g.rs.findIndex(s => s.estado === 's'); if (sIdx < 0) return null;
    const S = g.rs[sIdx], O = g.rs[1 - sIdx];
    const p = R.pick([50, 60, 75, 80, 90]), eta = R.pick([60, 75, 80, 90]);
    const mImp = Q.clean(g.m0[S.id] * 100 / p);
    if (!dec1(mImp) || mImp > 600) return null;
    const real = Q.clean(g.mP * eta / 100);
    if (!dec2(real) || real < 1) return null;
    // Con la masa impura tratada como pura
    const molBrutoS = mImp / mas(S.id), molO = g.mol0[O.id];
    const xs = molBrutoS / S.coef, xo = molO / O.coef;
    const limRaw = xs <= xo ? S : O, xRaw = Math.min(xs, xo);
    const pSinPureza = Q.clean(xRaw * g.P.coef * mas(g.P.id));
    const molPureO = g.mol0[O.id], prodOtro = prodDe(g, limRawOtro(g, limRaw), g.mol0[limRawOtro(g, limRaw).id]);
    const dis = [{ v: pSinPureza * eta / 100, mis: 'e-pureza' }, { v: g.mP, mis: 'n2-olvida-rendimiento' }, { v: pSinPureza * p / 100 * eta / 100, mis: 'n2-pureza-producto' }, { v: g.mP * 100 / eta, mis: 'e-rendimiento-invertido' },
      { v: prodDe(g, g.E, g.mol0[g.E.id]) * eta / 100, mis: 'm-limitante-menor-masa' }, { v: g.mP * (100 - eta) / 100, mis: null }];
    const mols = Object.assign({}, g.mol0);
    return numero(R, { q: 'Una muestra de ' + qty(mImp, 'g') + ' de ' + ceT(S.id) + ' con pureza del $' + p + '\\,\\%$ reacciona con ' + qty(g.m0[O.id], 'g') + ' de ' + ceT(O.id) + ' puro según ' + enunciadoRx(g) + '. Si el rendimiento es del $' + eta + '\\,\\%$, ¿qué masa de ' + ceT(g.P.id) + ' se obtiene?',
      ans: real, u: 'g', dis, masas: Q.elementos(idsRx(g)), especies: idsRx(g), rx: g.rx, key: ['C6', g.rx, mImp, g.m0[O.id], p, eta, g.P.id].join('|'),
      verif: { f: 'limitante', args: [g.rx, g.mol0], res: { lim: g.L.id, prod: { [g.P.id]: g.res.prod[g.P.id] } } },
      sol: { qsol: true, datos: ['m(' + Q.ce(S.id) + ')_{' + T('impuro') + '} = ' + ND(mImp) + '\\ \\mathrm{g}', T('pureza ') + p + '\\,\\%', 'm(' + Q.ce(O.id) + ') = ' + ND(g.m0[O.id]) + '\\ \\mathrm{g}', '\\eta = ' + eta + '\\,\\%'],
        piden: 'La masa real de ' + ceT(g.P.id) + '.', ecuacion: g.rx, masasMolares: idsRx(g).filter((x, i, a) => a.indexOf(x) === i),
        cadenas: [{ t: 'Primero la pureza: solo el $' + p + '\\,\\%$ de la muestra es ' + ceT(S.id) + ' (' + '$' + ND(mImp) + '\\ \\mathrm{g} \\times ' + ND(p / 100) + ' = ' + ND(g.m0[S.id]) + '\\ \\mathrm{g}$).', izq: 'n(' + Q.ce(S.id) + ')', ini: { v: g.m0[S.id], u: 'g', sp: S.id, d: K.dd(g.m0[S.id]) }, factores: [{ num: { v: 1, u: 'mol', sp: S.id }, den: { v: mas(S.id), u: 'g', sp: S.id, d: K.dd(mas(S.id)) } }], fin: { v: g.mol0[S.id], u: 'mol', sp: S.id, d: K.dd(g.mol0[S.id]) } },
          cadMol(O.id, g.m0[O.id], g.mol0[O.id]), cadProd(g, g.mol0[g.L.id], g.mP, 'm_{' + T('teórica') + '}(' + Q.ce(g.P.id) + ')')],
        icf: { rx: g.rx, mol0: g.mol0, sig: 3, antesDe: 2 }, pasos: [['m_{' + T('real') + '} = ' + ND(g.mP) + '\\ \\mathrm{g} \\times \\dfrac{' + eta + '}{100} = ' + ND(real) + '\\ \\mathrm{g}']],
        res: 'm_{' + T('real') + '}(' + Q.ce(g.P.id) + ') = ' + ND(real) + '\\ \\mathrm{g}', verif: 'Orden: pureza, moles, limitante, producto teórico y al final el rendimiento.' } });
  } });
  function limRawOtro(g, l) { return g.rs.find(s => s.id !== l.id); }

  // ---------- C7 · nombres + limitante ----------
  const nombreSp = (s, sist) => {
    const sp = CAT().compuestos[s.id];
    if (sp && sp.clase === 'elemento') return CAT().elementos[s.id] ? CAT().elementos[s.id].nombre : null;
    if (s.estado === 'ac') { const n = N.nombres(s.id); if (n && n.ac) return n.ac; }
    return N.nombre(s.id, sist) || N.nombre(s.id, 'trad') || N.nombre(s.id, 'stock') || N.nombre(s.id, 'sis') || (N.nombres(s.id) || {}).comun || null;
  };
  const rxNombres = () => una('rxn', () => rxPool(4).filter(id => reactivos(id).every(s => { const c = CAT().compuestos[s.id]; return !(c && c.clase === 'elemento') || CAT().elementos[s.id]; })
    && productos(id).some(s => CAT().compuestos[s.id] && CAT().compuestos[s.id].clase !== 'elemento')));
  P.push({ d: 3, kind: 'pasos', tipo: 'Nombres → ecuación → limitante', micro: 'mc-relacion-molar', gen: R => {
    const sist = R.pick(['stock', 'trad']);
    let g = null;
    for (let k = 0; k < 30 && !g; k++) {
      const c = armarLim(R, { maxCoef: 4, trampa: true });
      if (!c) continue;
      if (!rxNombres().includes(c.rx)) continue;
      if (CAT().compuestos[c.P.id].clase === 'elemento') continue;
      if (c.rs.concat([c.P]).some(s => !nombreSp(s, sist))) continue;
      g = c;
    }
    if (!g) return null;
    const [A, B] = g.rs, E_ = g.E, L_ = g.L, molL = g.mol0[L_.id];
    const nm = s => nombreSp(s, sist);
    const dis = [{ v: prodDe(g, E_, g.mol0[E_.id]), mis: 'm-limitante-menor-masa' }, { v: Q.clean(molL * mas(g.P.id)), mis: 'e-olvida-coef' }, { v: Q.clean(molL * L_.coef / g.P.coef * mas(g.P.id)), mis: 'e-relacion-invertida' },
      { v: Q.clean(g.m0[A.id] + g.m0[B.id]), mis: 'n2-suma-masas' }, { v: Q.clean(g.m0[L_.id] * g.P.coef / L_.coef), mis: 'e-relacion-masas' }];
    return numero(R, { q: 'Se mezclan ' + qty(g.m0[A.id], 'g') + ' de ' + nm(A) + ' con ' + qty(g.m0[B.id], 'g') + ' de ' + nm(B) + '. Si la reacción es completa y el producto principal es ' + nm(g.P) + ', ¿qué masa de ese producto se forma? (Escribe las fórmulas y balancea la ecuación.)',
      ans: g.mP, u: 'g', dis, masas: Q.elementos(idsRx(g)), especies: idsRx(g), rx: g.rx, key: ['C7', g.rx, g.m0[A.id], g.m0[B.id], g.P.id, sist].join('|'),
      verif: { f: 'limitante', args: [g.rx, g.mol0], res: { lim: L_.id, prod: { [g.P.id]: g.res.prod[g.P.id] } } },
      sol: { qsol: true, datos: [A, B].map(s => 'm(' + T(nm(s)) + ') = ' + ND(g.m0[s.id]) + '\\ \\mathrm{g}'), piden: 'La masa de ' + nm(g.P) + ' que se forma.', ecuacion: g.rx,
        idea: 'Por los nombres se escriben las fórmulas; se balancea la ecuación; se pasa a moles, se halla el limitante y de él sale el producto.',
        masasMolares: idsRx(g).filter((x, i, a) => a.indexOf(x) === i),
        cadenas: [cadMol(A.id, g.m0[A.id], g.mol0[A.id]), cadMol(B.id, g.m0[B.id], g.mol0[B.id]), cadProd(g, molL, g.mP)],
        icf: { rx: g.rx, mol0: g.mol0, sig: 3, antesDe: 2 }, res: 'm(' + Q.ce(g.P.id) + ') = ' + ND(g.mP) + '\\ \\mathrm{g}', verif: Q.verifMasaTxt(g.rx, g.mol0, { sig: 3 }) } });
  } });

  // ---------- C8 · diagrama de partículas: limitante ----------
  const RX_PART = ['h2-o2', 'h2-cl2', 'co-c', 'ch4-c', 'c2h4-c'];
  P.push({ d: 3, kind: 'pasos', tipo: 'Diagrama de partículas y reactivo limitante', micro: 'mc-relacion-molar', gen: R => {
    const rx = R.pick(RX_PART), rs = reactivos(rx), ps = productos(rx);
    const li = R.int(0, 1), xL = R.int(1, 3), extra = R.int(1, 3);
    const n = {}; rs.forEach((s, i) => { n[s.id] = s.coef * xL + (i === li ? 0 : extra); });
    const res = Q.limitante(rx, n);
    const fin = {}; ps.forEach(s => { fin[s.id] = res.prod[s.id]; }); rs.forEach(s => { const v = Q.clean(res.exceso[s.id] || 0); if (v > 0) fin[s.id] = v; });
    const final = o => Object.keys(o).filter(id => o[id] > 0).map(id => o[id] + ' de ' + ceT(id)).join(', ');
    const L_ = rs[li], E_ = rs[1 - li];
    const wr = [];
    // 1:1 sin coeficientes
    const m1 = Math.min(n[L_.id], n[E_.id]), g1 = {}; ps.forEach(s => { g1[s.id] = m1; }); const sob1 = {}; rs.forEach(s => { sob1[s.id] = n[s.id] - m1; });
    wr.push({ t: final(Object.assign({}, g1, sob1)), mis: 'e-olvida-coef' });
    // productos sin coeficiente de producto
    const g2 = {}; ps.forEach(s => { g2[s.id] = xL; }); wr.push({ t: final(Object.assign({}, g2, { [E_.id]: extra })), mis: 'e-olvida-coef' });
    // el sobrante equivocado
    wr.push({ t: final(Object.assign({}, fin, { [E_.id]: 0, [L_.id]: extra })), mis: 'm-limitante-menor-masa' });
    // nada sobra
    const g4 = Object.assign({}, fin); delete g4[E_.id]; wr.push({ t: final(g4), mis: null });
    // el limitante es el que tiene menos partículas
    const menos = n[rs[0].id] <= n[rs[1].id] ? rs[0] : rs[1];
    if (menos.id !== L_.id) { const xm = n[menos.id] / menos.coef, g5 = {}; ps.forEach(s => { g5[s.id] = Q.clean(s.coef * xm); }); g5[L_.id] = Q.clean(n[L_.id] - L_.coef * xm); if (g5[L_.id] >= 0) wr.push({ t: final(g5), mis: 'm-limitante-menor-masa' }); }
    wr.push({ t: final(Object.assign({}, fin, { [E_.id]: extra + 1 })), mis: 'm-masa-desaparece' });
    const caja = { titulo: 'Antes de reaccionar', estado: 'g', especies: rs.map(s => ({ id: s.id, n: n[s.id] })) };
    const lista = rs.map(s => n[s.id] + ' de ' + ceT(s.id)).join(' y ');
    return texto(R, { q: 'El diagrama muestra la mezcla inicial de ' + lista + '. Si la reacción ' + enunciadoRx({ rx }) + ' es completa, ¿qué hay en el recipiente al final?',
      ok: final(fin), wr, fig: figSi({ kind: 'particulas', cajas: [caja], leyenda: true }), especies: idsRx({ rs, ps }), rx, key: ['C8', rx, n[rs[0].id], n[rs[1].id]].join('|'),
      verif: { f: 'limitante', args: [rx, n], res: { lim: L_.id } },
      sol: { qsol: true, datos: rs.map(s => Q.ce(s.id) + ':\\ ' + n[s.id] + T(' moléculas')), piden: 'Qué queda al final de la reacción.', ecuacion: rx,
        idea: 'Los coeficientes son proporciones de partículas: se busca cuántas «veces» de la ecuación alcanza cada reactivo; la menor es la del limitante.',
        pasos: rs.map(s => [Q.ce(s.id) + ':\\ \\dfrac{' + n[s.id] + '}{' + s.coef + '} = ' + NP(n[s.id] / s.coef)]).concat([[T('Limitante: ') + Q.ce(L_.id) + T(xL === 1 ? '; la ecuación ocurre 1 vez' : '; la ecuación ocurre ' + xL + ' veces')]]),
        fig: figSi({ kind: 'reaccionParticulas', rx, antes: n, despues: fin }), res: mix(final(fin)) } });
  } });

  // ---------- D1 · configuración → ubicación ----------
  const ZNUC = { He: 2, Ne: 10, Ar: 18, Kr: 36, Xe: 54, Rn: 86 };
  P.push({ d: 2, kind: 'pasos', tipo: 'Configuración → grupo y período', micro: 'mc-config', gen: R => {
    const els = una('d1', () => Object.keys(CAT().elementos).filter(el => CAT().elementos[el].ubicar && el !== 'H' && E.preguntable(el, 'config')));
    const el = R.pick(els), completa = R.int(0, 1) === 1;
    const u = E.ubicar(el), z = CAT().elementos[el].z, nuc = E.nucleo(el), zn = ZNUC[nuc] || 0;
    const val = E.valencia(el);
    const fmt = (g, p, b) => 'grupo ' + g + ', período ' + p + ', bloque ' + b;
    const ok = fmt(u.grupo, u.periodo, u.bloque);
    const cand = [];
    const bl = ['s', 'p', 'd'].filter(b => b !== u.bloque);
    if (u.bloque === 'p') cand.push({ t: fmt(val, u.periodo, 'p'), mis: 'e-valencia' });
    if (u.bloque === 'd') { const eOut = z - zn; cand.push({ t: fmt(eOut - 10 > 0 ? eOut - 10 : 2, u.periodo, 'd'), mis: 'e-valencia' }, { t: fmt(u.grupo, u.periodo - 1, 'd'), mis: 'e-grupo-periodo' }, { t: fmt(2, u.periodo, 's'), mis: 'e-config-3d-antes-4s' }); }
    cand.push({ t: fmt(u.grupo, u.periodo + 1, u.bloque), mis: 'e-grupo-periodo' }, { t: fmt(u.grupo, Math.max(1, u.periodo - 1), u.bloque), mis: 'e-grupo-periodo' });
    if (u.grupo <= 7) cand.push({ t: fmt(u.periodo, u.grupo, u.bloque), mis: 'e-grupo-periodo' });
    cand.push({ t: fmt(u.grupo + (u.grupo > 13 ? -1 : 1), u.periodo, u.bloque), mis: 'e-valencia' }, { t: fmt(u.grupo, u.periodo, bl[0]), mis: null }, { t: fmt(Math.min(18, u.grupo + 2), u.periodo, u.bloque), mis: null });
    const cfg = '$' + E.configTex(el, { abreviada: !completa }) + '$';
    const eOut = z - zn;
    const pas = [[T('Nivel más alto ocupado: ' + u.periodo + ' ⇒ período ' + u.periodo)]];
    pas[0] = [T('Nivel más alto ocupado: n = ' + u.periodo) + '\\Rightarrow ' + T('período ' + u.periodo)];
    if (u.bloque === 's') pas.push([T('Electrones de valencia: ' + val + ' ⇒ grupo ' + u.grupo + ' (bloque s)')]);
    else if (u.bloque === 'p') pas.push([T('Electrones de valencia: ' + val + ' ⇒ grupo 10 + ' + val + ' = ' + u.grupo + ' (bloque p)')]);
    else pas.push([T('Electrones fuera del gas noble: ' + eOut + ' ⇒ grupo ' + u.grupo + ' (bloque d)')]);
    return texto(R, { q: 'Un átomo neutro tiene la configuración electrónica ' + (completa ? '' : 'abreviada ') + cfg + '. ¿Dónde se ubica en la tabla periódica?', ok, wr: cand,
      especies: [el], key: ['D1', el, completa ? 'c' : 'a'].join('|'),
      verif: { f: 'ubicar', args: [el], res: { grupo: u.grupo, periodo: u.periodo, bloque: u.bloque } },
      sol: { qsol: true, datos: [cfg.replace(/\$/g, '')], piden: 'El grupo, el período y el bloque del elemento.', idea: 'El período es el mayor nivel ocupado; el grupo se obtiene de los electrones fuera del gas noble (y su bloque, del último subnivel que se llena).',
        pasos: pas, res: T(ok) } });
  } });

  // ---------- D2 · configuración de un catión → elemento → magnetismo ----------
  const IONES_D2 = ['Fe^2+', 'Fe^3+', 'Co^2+', 'Co^3+', 'Ni^2+', 'Ni^3+', 'Mn^2+', 'Mn^4+', 'Cr^3+', 'Cu^+', 'Cu^2+', 'Zn^2+'];
  const elDeZ = z => { const e = CAT().elementos; return Object.keys(e).find(k => e[k].z === z) || null; };
  P.push({ d: 3, kind: 'pasos', tipo: 'Ion de transición → elemento → magnetismo', micro: 'mc-config', gen: R => {
    const id = R.pick(IONES_D2), completa = R.int(0, 1) === 1, ask = R.int(0, 1);
    const sp = E.especie(id), el = sp.el, q = sp.carga;
    const cfg = '$' + E.configTex(id, { abreviada: !completa }) + '$';
    const desp = E.desapareados(id), magn = E.magnetismo(id), gru = E.ubicar(el).grupo;
    const desAt = E.desapareados(el);
    // quitar primero 3d (error): se parte de la configuración del átomo
    const d3 = (E.config(el).find(o => o.sub === '3d') || { e: 0 }).e;
    const falsoD = d3 - q >= 0 ? (d3 - q <= 5 ? d3 - q : 10 - (d3 - q)) : null;
    const txtEl = x => ceT(x) + ' (' + nEl(x) + ')';
    const mk = (x, g, n) => ask === 0 ? txtEl(x) + ', grupo ' + g + ', ' + n + (n === 1 ? ' electrón desapareado' : ' electrones desapareados')
      : txtEl(x) + ', ' + (n > 0 ? 'ion paramagnético' : 'ion diamagnético') + ' (' + n + (n === 1 ? ' desapareado)' : ' desapareados)');
    const ok = mk(el, gru, desp), wr = [];
    [sp.electrones - q, sp.electrones].forEach(zz => { const x = elDeZ(zz); if (x && x !== el) { let ub; try { ub = E.ubicar(x); } catch (e) { return; } wr.push({ t: mk(x, ub.grupo, desp), mis: 'e-electrones-ion' }); } });
    if (desAt !== desp) wr.push({ t: mk(el, gru, desAt), mis: 'n2-desapareados-atomo' });
    if (falsoD != null && falsoD !== desp) wr.push({ t: mk(el, gru, falsoD), mis: 'm-fe2-quita-3d' });
    [desp + 1, Math.max(0, desp - 1), desp + 2].forEach(n => { if (n !== desp && n <= 7) wr.push({ t: mk(el, gru, n), mis: null }); });
    wr.push({ t: mk(el, gru + 1, desp), mis: null });
    const orb = E.config(id).filter(o => o.sub === '3d');
    return texto(R, { q: 'Un catión de carga $' + q + '+$ tiene la configuración electrónica ' + cfg + '. ' + (ask === 0 ? '¿De qué elemento es, en qué grupo está ese elemento y cuántos electrones desapareados tiene el ion?' : '¿De qué elemento es y es paramagnético o diamagnético?') +
      ' (Orden de llenado de orbitales: regla de las diagonales.)', ok, wr, especies: [id, el], key: ['D2', id, completa, ask].join('|'),
      verif: { f: 'desapareados', args: [id], res: desp },
      sol: { qsol: true, datos: [cfg.replace(/\$/g, '') + T(' con carga ') + q + '+'], piden: 'El elemento, su grupo y el magnetismo del ion.', idea: 'El átomo tiene q electrones más que el ion: se agregan primero los de 4s (los últimos en salir son los 3d). Así se halla Z y el elemento.',
        pasos: [[T('Electrones del ion: ' + sp.electrones + ' ⇒ Z = ' + sp.electrones + ' + ' + q + ' = ' + sp.z)], [T('Elemento: ') + Q.ce(el) + T(', grupo ' + gru)], [T('Electrones desapareados del ion: ' + desp + ' ⇒ ' + magn)]],
        fig: figSi({ kind: 'orbitales', id, subs: ['3d'] }), res: mix(ok) } });
  } });

  // ---------- D3 · tres configuraciones → ordenar una propiedad periódica ----------
  const PROPN = { radio: 'el radio atómico', ei1: 'la primera energía de ionización', en: 'la electronegatividad' };
  P.push({ d: 3, kind: 'pasos', tipo: 'Configuraciones → ubicación → propiedad periódica', micro: 'mc-en', gen: R => {
    const els = una('rep', () => Object.keys(CAT().elementos).filter(el => CAT().elementos[el].ubicar && /[sp]/.test(CAT().elementos[el].bloque) && el !== 'H' && E.preguntable(el, 'config')));
    const prop = R.pick(['radio', 'ei1', 'en']);
    let tri = null;
    for (let k = 0; k < 80 && !tri; k++) {
      const c = K.pickN(R, els, 3);
      if (c.every((a, i) => c.every((b, j) => i === j || E.coincide(prop, a, b)))) tri = c;
    }
    if (!tri) return null;
    const let_ = ['A', 'B', 'C'], porLetra = {}; tri.forEach((e, i) => { porLetra[let_[i]] = e; });
    const asc = let_.slice().sort((a, b) => E.valor(prop, porLetra[a]) - E.valor(prop, porLetra[b]));
    const txt = a => a.map(x => '$\\mathrm{' + x + '}$').join(' $<$ ');
    const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map(p => p.map(i => asc[i]));
    const wr = [{ t: txt(asc.slice().reverse()), mis: 'e-tendencia-invertida' }];
    perms.forEach(p => wr.push({ t: txt(p), mis: null }));
    const lineas = let_.map(l => '$\\mathrm{' + l + '}$: $' + E.configTex(porLetra[l], { abreviada: true }) + '$');
    const pas = let_.map(l => { const u = E.ubicar(porLetra[l]); return ['\\mathrm{' + l + '}:\\ ' + T('período ' + u.periodo + ', grupo ' + u.grupo + ' ⇒ ') + Q.ce(porLetra[l])]; });
    const marcas = {}; let_.forEach(l => { marcas[porLetra[l]] = l; });
    return texto(R, { q: 'Tres átomos neutros tienen estas configuraciones electrónicas abreviadas: ' + lineas.join('; ') + '. Ordena los elementos de MENOR a MAYOR ' + PROPN[prop].replace(/^el /, '').replace(/^la /, '') + '.', ok: txt(asc), wr,
      especies: tri, key: ['D3', prop, tri.join(',')].join('|'),
      verif: { f: 'comparar', args: [prop, porLetra[asc[0]], porLetra[asc[2]]], res: porLetra[asc[2]] },
      sol: { qsol: true, datos: lineas.map(s => s.replace(/\$/g, '')), piden: 'El orden de ' + PROPN[prop] + '.', idea: 'Cada configuración da el elemento (período = mayor nivel; grupo = electrones de valencia). Después se aplica la tendencia: en un período y en un grupo.',
        pasos: pas, fig: figSi({ kind: 'tablaPeriodica', resaltar: tri, bloques: true, tendencia: prop, marcas }), res: asc.map(x => '\\mathrm{' + x + '}').join('\\ <\\ ') } });
  } });

  // ---------- D4 · configuración de un ion → elemento → radio iónico ----------
  P.push({ d: 3, kind: 'pasos', tipo: 'Ion monoatómico → elemento → radio', micro: 'mc-config', gen: R => {
    const ions = una('d4', () => {
      const out = [];
      Object.keys(CAT().elementos).forEach(el => { const ri = CAT().elementos[el].radioIonico; if (ri) Object.keys(ri).forEach(i => { try { E.especie(i); E.configTex(i); if (CAT().elementos[el].ubicar !== false && E.preguntable(el, 'config')) out.push(i); } catch (e) { /* no se usa */ } }); });
      return out;
    });
    if (!ions.length) return null;
    const id = R.pick(ions), forma = R.int(0, 2), completa = forma;
    const sp = E.especie(id), el = sp.el, q = sp.carga, u = E.ubicar(el);
    const catn = q > 0;
    const cargaTxt = Math.abs(q) + (catn ? '+' : '-');
    const gn = E.isoelectronico(id);
    const cfg = forma === 2 ? 'isoelectrónico con el ' + nEl(gn) + ' (' + sp.electrones + ' electrones)' : '$' + E.configTex(id, { abreviada: forma === 1 }) + '$';
    const mk = (x, mayor) => { const ub = E.ubicar(x); return txtEl(x) + ', grupo ' + ub.grupo + '; el radio del ion es ' + (mayor ? 'mayor' : 'menor') + ' que el del átomo neutro'; };
    function txtEl(x) { return ceT(x) + ' (' + nEl(x) + ')'; }
    const ok = mk(el, !catn), wr = [{ t: mk(el, catn), mis: catn ? 'm-cation-mas-grande' : null }];
    [sp.electrones, sp.electrones - q].forEach(zz => { const x = elDeZ(zz); if (x && x !== el && CAT().elementos[x].ubicar !== false) { wr.push({ t: mk(x, !catn), mis: 'e-electrones-ion' }, { t: mk(x, catn), mis: 'e-electrones-ion' }); } });
    wr.push({ t: txtEl(el) + ', grupo ' + (u.grupo + 1) + '; el radio del ion es ' + (catn ? 'menor' : 'mayor') + ' que el del átomo neutro', mis: null });
    wr.push({ t: txtEl(el) + ', grupo ' + Math.max(1, u.grupo - 1) + '; el radio del ion es ' + (catn ? 'mayor' : 'menor') + ' que el del átomo neutro', mis: null });
    wr.push({ t: txtEl(el) + ', grupo ' + u.grupo + '; el radio del ion es igual al del átomo neutro, porque el núcleo no cambia', mis: null });
    return texto(R, { q: 'Un ion monoatómico de carga $' + cargaTxt + '$ tiene la configuración electrónica ' + cfg + '. ¿De qué elemento es el ion, en qué grupo está ese elemento y cómo es el radio del ion comparado con el del átomo neutro?', ok, wr,
      especies: [id, el], key: ['D4', id, completa].join('|'),
      verif: { f: 'ubicar', args: [el], res: { grupo: u.grupo } },
      sol: { qsol: true, datos: [forma === 2 ? T('ion de carga ' + cargaTxt + ', isoelectrónico con ') + Q.ce(gn) : cfg.replace(/\$/g, '') + T(', carga ' + cargaTxt)], piden: 'El elemento, su grupo y la comparación de radios.', idea: 'Los electrones del ion más (o menos) la carga dan el número atómico. Un catión pierde electrones y es menor que su átomo; un anión los gana y es mayor.',
        pasos: [[T('Electrones del ion: ' + sp.electrones + ' ⇒ Z = ' + sp.electrones + (catn ? ' + ' : ' - ') + Math.abs(q) + ' = ' + sp.z)], [T('Elemento: ') + Q.ce(el) + T(', período ' + u.periodo + ', grupo ' + u.grupo)],
          [T(catn ? 'Catión: menos electrones, misma carga nuclear: radio menor' : 'Anión: más electrones y más repulsión: radio mayor')]], res: mix(ok) } });
  } });

  // ---------- D5 · configuraciones de dos elementos → compuesto, nombre y enlace ----------
  const CAT_IONES = ['Li', 'Na', 'K', 'Mg', 'Ca', 'Ba', 'Al', 'Sr'], AN_IONES = ['F', 'Cl', 'Br', 'I', 'O', 'S', 'N', 'P'];
  const ionDe = el => { const i = CAT().elementos[el].radioIonico; const ids = Object.keys(CAT().iones).filter(k => /^[A-Z][a-z]?\^/.test(k) && k.split('^')[0] === el); return ids[0] || (i ? Object.keys(i)[0] : null); };
  const parIonico = () => una('d5', () => {
    const out = [];
    CAT_IONES.forEach(c => AN_IONES.forEach(a => {
      const ci = ionDe(c), ai = ionDe(a); if (!ci || !ai) return;
      try {
        const cr = N.cruce(ci, ai);
        if (!Q.existe(cr.id)) return;
        const te = E.tipoEnlace(c, a);
        if (te.tipo !== 'ionico' || te.zonaGris) return;
        out.push({ c, a, ci, ai, id: cr.id, cr, te });
      } catch (e) { /* no existe */ }
    }));
    return out;
  });
  const TIPO_TXT = { ionico: 'iónico', 'covalente-polar': 'covalente polar', 'covalente-no-polar': 'covalente no polar' };
  P.push({ d: 3, kind: 'pasos', tipo: 'Configuraciones → fórmula, nombre y tipo de enlace', micro: 'mc-cruce', gen: R => {
    const covalente = R.int(0, 4) === 0;
    let c, a, id, te, cr = null, ci = null, ai = null;
    if (covalente) {
      const par = R.pick([['H', 'Cl', 'HCl'], ['H', 'Br', 'HBr']]);
      [c, a, id] = par; te = E.tipoEnlace(c, a); if (te.zonaGris) return null;
    } else {
      const p = R.pick(parIonico()); ({ c, a, id, te, cr, ci, ai } = p);
    }
    const sist = R.pick(['sis', 'stock']);
    const nombre = N.nombre(id, sist);
    if (!nombre) return null;
    const tipo = TIPO_TXT[te.tipo];
    const mk = (f, nm, tp) => ceT(f) + '; ' + nm + '; enlace ' + tp;
    const ok = mk(id, nombre, tipo), wr = [];
    const otroTipo = covalente ? 'iónico' : 'covalente polar';
    wr.push({ t: mk(id, nombre, otroTipo), mis: covalente ? null : null });
    const compat = (cc, aa) => { try { if (covalente) return null; const x = N.cruce(ionDe(cc), ionDe(aa)); const t2 = E.tipoEnlace(cc, aa); if (!Q.existe(x.id) || t2.tipo !== 'ionico' || t2.zonaGris) return null; return x.id; } catch (e) { return null; } };
    if (!covalente) {
      const vec = (lista, el) => { const i = lista.indexOf(el); return [lista[i + 1], lista[i - 1]].filter(Boolean); };
      vec(CAT_IONES, c).forEach(cc => { const f = compat(cc, a); if (f && f !== id && N.nombre(f, sist)) wr.push({ t: mk(f, N.nombre(f, sist), 'iónico'), mis: 'e-grupo-periodo' }); });
      vec(AN_IONES, a).forEach(aa => { const f = compat(c, aa); if (f && f !== id && N.nombre(f, sist)) wr.push({ t: mk(f, N.nombre(f, sist), 'iónico'), mis: 'e-grupo-periodo' }); });
      parIonico().filter(p => p.id !== id).sort((x, y) => ((y.c === c || y.a === a) ? 1 : 0) - ((x.c === c || x.a === a) ? 1 : 0)).slice(0, 4).forEach(p => { const nn = N.nombre(p.id, sist); if (nn) wr.push({ t: mk(p.id, nn, 'iónico'), mis: 'e-grupo-periodo' }); });
      (N.distractores(id, sist) || []).forEach(x => { if (!nombreRaro(x.t, nombre)) wr.push({ t: mk(id, x.t, 'iónico'), mis: x.mis }); });
      wr.push({ t: mk(id, N.nombre(id, sist === 'sis' ? 'stock' : 'sis'), 'iónico'), mis: 'e-prefijos-nomen' });
    } else {
      const o = id === 'HCl' ? 'HBr' : 'HCl';
      wr.push({ t: mk(o, N.nombre(o, sist), tipo), mis: 'e-grupo-periodo' }, { t: mk(id, N.nombre(o, sist), tipo), mis: null }, { t: mk(id, nombre, 'covalente no polar'), mis: null });
      wr.push({ t: mk(id, nombre, 'metálico'), mis: null });
    }
    const ord = R.int(0, 1), ex = ord ? [a, c] : [c, a];
    const cfgs = ex.map(x => '$' + E.configTex(x, { abreviada: true }) + '$');
    const cfgTxt = cfgs[0];
    const ub = x => E.ubicar(x);
    const pas = [['\\mathrm{X}:\\ ' + T('período ' + ub(ex[0]).periodo + ', grupo ' + ub(ex[0]).grupo + ' ⇒ ') + Q.ce(ex[0])], ['\\mathrm{Z}:\\ ' + T('período ' + ub(ex[1]).periodo + ', grupo ' + ub(ex[1]).grupo + ' ⇒ ') + Q.ce(ex[1])]];
    if (!covalente) pas.push([cr.tex]);
    pas.push(['\\Delta EN = ' + ND(Math.max(CAT().elementos[c].en, CAT().elementos[a].en)) + ' - ' + ND(Math.min(CAT().elementos[c].en, CAT().elementos[a].en)) + ' = ' + ND(te.dEN) + '\\ \\Rightarrow\\ ' + T('enlace ' + tipo)]);
    pas.push([T('Nombre (nomenclatura ' + NOMEN[sist] + '): ' + nombre)]);
    return texto(R, { q: 'El elemento $\\mathrm{X}$ tiene la configuración electrónica ' + cfgTxt + ' y el elemento $\\mathrm{Z}$ tiene ' + cfgs[1] + '. Forman un compuesto binario. ¿Cuáles son su fórmula, su nombre en la nomenclatura ' + NOMEN[sist] + ' y su tipo de enlace? ' + E.criterioTex(),
      ok, wr, especies: [id], key: ['D5', id, sist, ord].join('|'),
      verif: { f: 'nombre', args: [id, sist], res: nombre },
      sol: { qsol: true, datos: cfgs.map(s => s.replace(/\$/g, '')), piden: 'La fórmula, el nombre y el tipo de enlace.', idea: 'La configuración da el grupo; el grupo da la carga del ion (o los electrones que se comparten); el cruce de cargas da la fórmula; la diferencia de electronegatividad da el tipo de enlace.',
        pasos: pas, fig: covalente || !cr ? undefined : figSi({ kind: 'cruce', cat: ci, an: ai }), res: mix(ok) } });
  } });

  // ======================================================================================
  // Teoría, ejemplos y errores
  // ======================================================================================
  const tx = K.tx;
  const teoria = K.teo({
    intro: tx`En el examen casi ningún problema usa una sola unidad: un mismo enunciado te da un nombre, una configuración o unas masas, y te pide algo que está tres pasos más adelante. Aquí aprendes a leer ese camino, a ejecutar cada eslabón con lo que ya sabes y a controlar el tiempo. Todos los problemas son de opción múltiple y SIN calculadora: las masas atómicas vienen en el enunciado y los números están elegidos para dar cuentas limpias.`,
    ideas: [
      { t: '1. Un problema de examen es una cadena de eslabones',
        macro: tx`Lo que se ve: una muestra que se pesa, una sustancia con nombre o un elemento descrito por su configuración, y una pregunta final (una masa, una fórmula, una propiedad). Entre los dos hay varios cálculos o razonamientos encadenados.`,
        submicro: tx`Lo que pasa con las partículas: cada eslabón cambia de nivel. Los gramos son lo que se mide; los moles cuentan partículas; los electrones y sus pares explican forma y fuerzas. Pasar de un nivel a otro exige siempre un puente: la masa molar, el coeficiente de la ecuación o la configuración.`,
        simbolico: tx`Cómo se escribe: dibuja el camino antes de calcular, por ejemplo $\text{nombre} \to \text{fórmula} \to M \to \text{moles} \to \text{coeficientes} \to \text{producto}$. Cada flecha es una operación que ya dominas. Anota las unidades en cada paso: si no se cancelan hasta la unidad pedida, el camino está mal.` },
      { t: '2. Composición, fórmula y nombre',
        macro: tx`Lo que se ve: el análisis de una muestra da gramos (o porcentajes) de cada elemento, y se pide el compuesto. Por ejemplo, $14\un{g}$ de hierro y $6{,}0\un{g}$ de oxígeno.`,
        submicro: tx`Las partículas: los átomos se combinan en una proporción fija de ÁTOMOS, no de gramos. Por eso se pasa de gramos a moles (se divide entre la masa atómica) y se busca la razón entera más sencilla: $0{,}25 : 0{,}375 = 1 : 1{,}5 = 2 : 3$.`,
        simbolico: tx`Se escribe $\ce{Fe2O3}$. Con $2x + 3(-2) = 0$ el hierro es $+3$: óxido de hierro(III), trióxido de dihierro u óxido férrico. Si te dan también la masa molar y la fórmula más sencilla no coincide con ella, la fórmula molecular es un múltiplo entero. Y recuerda: en un peróxido ($\ce{Na2O2}$) el oxígeno es $-1$, no $-2$.` },
      { t: '3. Lewis, geometría, polaridad y fuerzas intermoleculares',
        macro: tx`Lo que se ve: puntos de ebullición, solubilidad y estado físico distintos para sustancias de masas parecidas ($\ce{H2O}$ hierve a $100\ ^{\circ}\mathrm{C}$ y $\ce{H2S}$ a $-60\ ^{\circ}\mathrm{C}$).`,
        submicro: tx`Las partículas: la estructura de Lewis dice cuántas regiones de electrones rodean al átomo central (pares libres incluidos); la RPECV da la forma; si los dipolos de enlace se cancelan, la molécula es no polar. De la polaridad salen las fuerzas entre moléculas: London (todas), dipolo-dipolo (polares) y puente de hidrógeno (H unido a N, O o F).`,
        simbolico: tx`Se escribe como cadena: $\ce{CO2}$: $16$ electrones, $\mathrm{AX}_{2}$, lineal, no polar, solo London. $\ce{H2O}$: $8$ electrones, $\mathrm{AX}_{2}\mathrm{E}_{2}$, angular, polar, puentes de hidrógeno. Los enlaces DENTRO de la molécula no se rompen al hervir.` },
      { t: '4. Limitante, pureza y rendimiento: el orden importa',
        macro: tx`Lo que se ve: una muestra impura, dos reactivos que no están en proporción y un producto que no sale completo.`,
        submicro: tx`Las partículas: las impurezas son otras partículas que no reaccionan; el limitante se acaba primero y fija cuánto producto es posible; el rendimiento dice qué fracción de esa cantidad máxima se logra de verdad.`,
        simbolico: tx`Orden fijo: 1) pureza: $m_{\text{puro}} = m_{\text{muestra}} \times \dfrac{\text{pureza}}{100}$; 2) a moles con la masa molar; 3) limitante: el menor cociente $\dfrac{n}{\text{coeficiente}}$; 4) moles y masa del producto (teórico); 5) rendimiento: $m_{\text{real}} = m_{\text{teórica}} \times \dfrac{\eta}{100}$.` },
      { t: '5. Configuración, ubicación y propiedad periódica',
        macro: tx`Lo que se ve: un elemento con sus propiedades (metal o no metal, tamaño, facilidad para perder electrones) y su compuesto con otro elemento.`,
        submicro: tx`Las partículas: el mayor nivel ocupado da el período; los electrones de valencia dan el grupo; la carga nuclear efectiva y el número de capas explican radio, energía de ionización y electronegatividad. Un catión es menor que su átomo y un anión es mayor.`,
        simbolico: tx`$[\mathrm{Ne}]\,3s^{2}\,3p^{5}$ $\Rightarrow$ período 3, grupo $10 + 7 = 17$: $\ce{Cl}$. Para un ion de transición se vuelve al átomo agregando primero los electrones $4s$: $[\mathrm{Ar}]\,3d^{5}$ con carga $3+$ es $\ce{Fe^3+}$ ($Z = 18 + 5 + 3 = 26$), paramagnético con 5 electrones desapareados.` },
      { t: '6. Estrategia de examen',
        macro: tx`Lo que se ve: 20 preguntas en 40 minutos, es decir, unos 2 minutos por pregunta; los problemas combinados son los más largos.`,
        submicro: tx`Las partículas: la pregunta casi siempre trae trampas hechas con errores comunes (invertir la relación molar, olvidar el coeficiente, usar la masa en vez de los moles, ignorar los pares libres). Las opciones incorrectas son los resultados de esos errores.`,
        simbolico: tx`Haz el problema SIN mirar las opciones; luego compáralas. Comprueba el orden de magnitud (una masa real no supera la teórica), las unidades y que las fórmulas sean neutras. Si dos pasos te toman más de dos minutos, marca la pregunta y vuelve después.` }
    ],
    regla: tx`<b>Camino del problema combinado:</b> 1) lee y subraya lo que piden; 2) escribe el camino con flechas; 3) resuelve cada eslabón con su regla; 4) comprueba unidades y orden de magnitud; 5) recién entonces elige la opción.`,
    si: 'Cuando el enunciado mezcla nombres, masas, configuraciones o propiedades y la respuesta pide algo de otra unidad.',
    no: 'Cuando el problema pide una sola operación: ahí basta la regla de su subtema (4.1, 3.4, 2.2…).',
    porque: tx`Cada unidad del curso es un eslabón; el examen mide si puedes unirlos. Los errores más comunes aparecen en las uniones: usar la masa de la muestra impura como si fuera pura, tomar la geometría electrónica por la molecular, o sumar la carga de un ion en lugar de restarla al hallar el elemento.`,
    convenciones: [tx`Masas atómicas: las da cada problema (por ejemplo $\ce{H} = 1$; $\ce{O} = 16$; $\ce{Cl} = 35{,}5$). Sin calculadora.`, 'Rendimiento: $\\eta = \\dfrac{\\text{real}}{\\text{teórico}} \\times 100$. Pureza: porcentaje en masa de sustancia pura en la muestra.', 'Espín y orden de llenado: regla de las diagonales; los cationes de transición pierden primero los electrones $4s$.', E.criterioTex(), 'Se usa la regla escolar: puente de hidrógeno si hay H unido a N, O o F y un par libre en la molécula vecina.']
  });

  const ej = [[0, 3], [5, 5], [14, 2]];

  // Si un intento no cuaja (números que no dan cuentas limpias), se reintenta con el mismo R: sigue siendo reproducible.
  P.forEach(p => { const g = p.gen; p.gen = R => { for (let k = 0; k < 12; k++) { const o = g(R); if (o) return o; } return null; }; });

  C.qu50 = {
    objetivo: [
      'Resolver problemas que unen composición porcentual, fórmula empírica y molecular, y nombre del compuesto.',
      'Encadenar Lewis, geometría RPECV, polaridad y fuerzas intermoleculares para predecir propiedades.',
      'Combinar reactivo limitante, pureza y rendimiento en un solo cálculo, en el orden correcto y sin calculadora.',
      'Pasar de una configuración electrónica a la ubicación, el ion, la propiedad periódica y el compuesto que forma.'
    ],
    teoria,
    ej,
    errores: [
      tx`Mezclar el orden de las correcciones: la pureza va ANTES de pasar a moles y el rendimiento va al FINAL, sobre la masa teórica.`,
      tx`Elegir el limitante por la masa menor, sin pasar a moles ni usar los coeficientes: $\ce{H2}$ ($4\un{g}$) es el de menor masa, pero el limitante con $16\un{g}$ de $\ce{O2}$ es el oxígeno.`,
      tx`Usar la geometría electrónica como si fuera la molecular: $\ce{NH3}$ tiene 4 regiones de electrones (tetraédrica) pero su forma es piramidal trigonal.`,
      tx`Decir que una molécula con enlaces polares es polar sin mirar la geometría: $\ce{CO2}$ y $\ce{CCl4}$ son no polares.`,
      tx`Suponer puentes de hidrógeno en cualquier molécula con hidrógeno: $\ce{CH4}$ y $\ce{HCl}$ no los forman; $\ce{H2O}$, $\ce{NH3}$ y $\ce{HF}$ sí.`,
      tx`Comparar puntos de ebullición solo por la masa molar: $\ce{H2O}$ ($18\un{g/mol}$) hierve a más temperatura que $\ce{H2S}$ ($34\un{g/mol}$).`,
      tx`Redondear una razón de moles como $1 : 1{,}5$ a $1 : 1$ en lugar de multiplicar por 2 ($2 : 3$): sale $\ce{FeO}$ en vez de $\ce{Fe2O3}$.`,
      tx`Al hallar el elemento de un ion, restar la carga en vez de sumarla a los electrones del catión (Z = electrones + carga).`,
      tx`Dar el mismo número de electrones desapareados del átomo y del ion: $\ce{Fe}$ tiene 4 y $\ce{Fe^3+}$ tiene 5.`
    ],
    preguntas: P
  };
})();
