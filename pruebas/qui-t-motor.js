/* Pruebas del motor de Química (qui-motor.js, diseño §4.1, §4.4 y §11).
 * Usa su PROPIO vm con un catálogo mínimo de prueba (no depende de qui-cat-*.js, que escriben otras subtareas):
 * katex + mhchem + fis-motor.js + catálogo de prueba + qui-motor.js.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { ruta } = require('./rutas.js');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');

// Masas del Anexo A (redondeadas, como en el examen).
const MASAS = { H: 1, He: 4, Li: 7, Be: 9, B: 11, C: 12, N: 14, O: 16, F: 19, Ne: 20, Na: 23, Mg: 24, Al: 27, Si: 28, P: 31, S: 32, Cl: 35.5, Ar: 40,
  K: 39, Ca: 40, Sc: 45, Ti: 48, V: 51, Cr: 52, Mn: 55, Fe: 56, Co: 59, Ni: 59, Cu: 63.5, Zn: 65, Ga: 70, Ge: 73, As: 75, Se: 79, Br: 80, Kr: 84,
  Rb: 85.5, Sr: 88, Ag: 108, Sn: 119, I: 127, Xe: 131, Cs: 133, Ba: 137, Au: 197, Hg: 201, Pb: 207 };

// Catálogo mínimo de prueba (formato §3).
const CAT = {
  masas: MASAS,
  elementos: { Fe: { z: 26, grupo: 8, clase: 'metal' }, O: { z: 8, grupo: 16, clase: 'no metal' } },
  iones: {
    'Cu^2+': { carga: 2, tipo: 'cation' }, 'Fe^3+': { carga: 3, tipo: 'cation' }, 'Fe^2+': { carga: 2, tipo: 'cation' }, 'Na^+': { carga: 1, tipo: 'cation' },
    'K^+': { carga: 1, tipo: 'cation' }, 'NH4^+': { carga: 1, tipo: 'cation', poli: true }, 'Al^3+': { carga: 3, tipo: 'cation' }, 'Ag^+': { carga: 1, tipo: 'cation' },
    'SO4^2-': { carga: -2, tipo: 'anion', poli: true }, 'NO3^-': { carga: -1, tipo: 'anion', poli: true }, 'MnO4^-': { carga: -1, tipo: 'anion', poli: true },
    'Cl^-': { carga: -1, tipo: 'anion' }, 'HCO3^-': { carga: -1, tipo: 'anion', poli: true }, 'CH3COO^-': { carga: -1, tipo: 'anion', poli: true }
  },
  compuestos: {
    H2: { clase: 'elemento' }, O2: { clase: 'elemento' }, H2O: { clase: 'molecular' }, Fe: { clase: 'elemento' },
    CuSO4: { clase: 'oxisal', iones: ['Cu^2+', 'SO4^2-'] }, 'CuSO4*5H2O': { clase: 'oxisal', iones: ['Cu^2+', 'SO4^2-'] },
    'Fe2(SO4)3': { clase: 'oxisal', iones: ['Fe^3+', 'SO4^2-'] }, NH4NO3: { clase: 'oxisal', iones: ['NH4^+', 'NO3^-'] },
    '(NH4)2SO4': { clase: 'oxisal', iones: ['NH4^+', 'SO4^2-'] }, 'Cu(NO3)2': { clase: 'oxisal', iones: ['Cu^2+', 'NO3^-'] },
    KMnO4: { clase: 'oxisal', iones: ['K^+', 'MnO4^-'] }, 'KAl(SO4)2': { clase: 'sal-doble', iones: ['K^+', 'Al^3+', 'SO4^2-'] },
    NaHCO3: { clase: 'sal-acida', iones: ['Na^+', 'HCO3^-'] }, CH3COONa: { clase: 'oxisal', iones: ['Na^+', 'CH3COO^-'] },
    FeSO4: { clase: 'oxisal', iones: ['Fe^2+', 'SO4^2-'] }, AgNO3: { clase: 'oxisal', iones: ['Ag^+', 'NO3^-'] }
  },
  reacciones: {
    'h2-o2': { r: [['H2', 'g'], ['O2', 'g']], p: [['H2O', 'l']], coef: [2, 1, 2], tipo: ['sintesis', 'redox'], cond: null },
    'n2-h2': { r: [['N2', 'g'], ['H2', 'g']], p: [['NH3', 'g']], coef: [1, 3, 2], tipo: ['sintesis', 'redox'], cond: '\\text{catalizador}', rev: true },
    'caco3-d': { r: [['CaCO3', 's']], p: [['CaO', 's'], ['CO2', 'g', '^']], coef: [1, 1, 1], tipo: ['descomposicion'], cond: '\\Delta' },
    'agno3-nacl': { r: [['AgNO3', 'ac'], ['NaCl', 'ac']], p: [['AgCl', 's', 'v'], ['NaNO3', 'ac']], coef: [1, 1, 1, 1], tipo: ['doble-desplazamiento', 'precipitacion'] },
    'kmno4-hcl': { r: [['KMnO4', 's'], ['HCl', 'ac']], p: [['KCl', 'ac'], ['MnCl2', 'ac'], ['Cl2', 'g', '^'], ['H2O', 'l']], coef: [2, 16, 2, 2, 5, 8], tipo: ['redox'] },
    'cu-hno3c': { r: [['Cu', 's'], ['HNO3', 'ac']], p: [['Cu(NO3)2', 'ac'], ['NO2', 'g', '^'], ['H2O', 'l']], coef: [1, 4, 1, 2, 2], tipo: ['redox'] },
    'h2s-so2': { r: [['H2S', 'g'], ['SO2', 'g']], p: [['S', 's'], ['H2O', 'l']], coef: [2, 1, 3, 2], tipo: ['redox'] },
    'h2o2-d': { r: [['H2O2', 'l']], p: [['H2O', 'l'], ['O2', 'g', '^']], coef: [2, 2, 1], tipo: ['descomposicion', 'redox'] },
    'nh4no3-d': { r: [['NH4NO3', 's']], p: [['N2O', 'g'], ['H2O', 'g']], coef: [1, 1, 2], tipo: ['descomposicion', 'redox'], cond: '\\Delta' },
    'fecl3-sncl2': { r: [['FeCl3', 'ac'], ['SnCl2', 'ac']], p: [['FeCl2', 'ac'], ['SnCl4', 'ac']], coef: [2, 1, 2, 1], tipo: ['redox'] },
    'na-h2o': { r: [['Na', 's'], ['H2O', 'l']], p: [['NaOH', 'ac'], ['H2', 'g', '^']], coef: [2, 2, 2, 1], tipo: ['desplazamiento-simple', 'redox'] },
    'fe2o3-co': { r: [['Fe2O3', 's'], ['CO', 'g']], p: [['Fe', 's'], ['CO2', 'g']], coef: [1, 3, 2, 3], tipo: ['redox'] },
    'nan3-d': { r: [['NaN3', 's']], p: [['Na', 's'], ['N2', 'g']], coef: [2, 2, 3], tipo: ['descomposicion', 'redox'] },
    'c3h8-c': { r: [['C3H8', 'g'], ['O2', 'g']], p: [['CO2', 'g'], ['H2O', 'g']], coef: [1, 5, 3, 4], tipo: ['combustion', 'redox'] },
    'fe-cuso4': { r: [['Fe', 's'], ['CuSO4', 'ac']], p: [['FeSO4', 'ac'], ['Cu', 's']], coef: [1, 1, 1, 1], tipo: ['desplazamiento-simple', 'redox'] },
    'cl2-kbr': { r: [['Cl2', 'g'], ['KBr', 'ac']], p: [['KCl', 'ac'], ['Br2', 'l']], coef: [1, 2, 2, 1], tipo: ['desplazamiento-simple', 'redox'] },
    'h2so4-naoh': { r: [['H2SO4', 'ac'], ['NaOH', 'ac']], p: [['Na2SO4', 'ac'], ['H2O', 'l']], coef: [1, 2, 1, 2], tipo: ['neutralizacion'] },
    'kclo3-d': { r: [['KClO3', 's']], p: [['KCl', 's'], ['O2', 'g', '^']], coef: [2, 2, 3], tipo: ['descomposicion', 'redox'], cond: '\\Delta' },
    'h2o-e': { r: [['H2O', 'l']], p: [['H2', 'g'], ['O2', 'g']], coef: [2, 2, 1], tipo: ['descomposicion', 'redox'], cond: '\\text{electrólisis}' }
  }
};

function contexto() {
  const W = { console: { log() {}, info() {}, warn() {}, error() {}, debug() {} } };
  W.window = W;
  vm.createContext(W);
  const run = f => new vm.Script(fs.readFileSync(ruta(RAIZ, f), 'utf8'), { filename: f }).runInContext(W);
  ['katex.min.js', 'katex-mhchem.min.js', 'fis-motor.js'].forEach(f => { if (fs.existsSync(ruta(RAIZ, f))) run(f); });
  W.RQUI_CAT = JSON.parse(JSON.stringify(CAT));
  W.RUMBO_TEMARIO_QUI = { tolerancia: 0.02 };
  run('qui-motor.js');
  W.renderEstricto = (tex, display) => {
    if (!W.katex) return '';
    const html = W.katex.renderToString(tex, { displayMode: !!display, throwOnError: true, strict: 'ignore', macros: Object.assign({}, W.RFIS ? W.RFIS.MACROS : {}), trust: c => c.command === '\\htmlClass' });
    if (/katex-error/.test(html)) throw new Error('KaTeX marcó error en: ' + tex);
    return html;
  };
  return W;
}

module.exports = (ctx, t) => {
  let W0 = null;
  const W = () => {
    if (!fs.existsSync(ruta(RAIZ, 'qui-motor.js'))) t.pendiente('falta qui-motor.js');
    if (!W0) W0 = contexto();
    return W0;
  };
  const Q = () => W().RQUI;
  const mhchem = () => { try { W().renderEstricto('\\ce{H2O}'); return true; } catch (e) { return false; } };
  const json = x => JSON.stringify(x);

  t('motor: parse (paréntesis, hidratos, cargas)', () => {
    const R = Q();
    const casos = [
      ['H2O', { H: 2, O: 1 }, 0], ['Ca(OH)2', { Ca: 1, O: 2, H: 2 }, 0], ['(NH4)2SO4', { N: 2, H: 8, S: 1, O: 4 }, 0],
      ['Fe2(SO4)3', { Fe: 2, S: 3, O: 12 }, 0], ['CuSO4*5H2O', { Cu: 1, S: 1, O: 9, H: 10 }, 0], ['SO4^2-', { S: 1, O: 4 }, -2],
      ['Fe^3+', { Fe: 1 }, 3], ['NH4^+', { N: 1, H: 4 }, 1], ['Cl^-', { Cl: 1 }, -1], ['O2^2-', { O: 2 }, -2],
      ['CH3COO^-', { C: 2, H: 3, O: 2 }, -1], ['KAl(SO4)2', { K: 1, Al: 1, S: 2, O: 8 }, 0], ['Mg(OH)Cl', { Mg: 1, O: 1, H: 1, Cl: 1 }, 0],
      ['Cr2O7^2-', { Cr: 2, O: 7 }, -2], ['C12H22O11', { C: 12, H: 22, O: 11 }, 0], ['Co', { Co: 1 }, 0], ['CO', { C: 1, O: 1 }, 0], ['PO4^{3-}', { P: 1, O: 4 }, -3]
    ];
    casos.forEach(([id, comp, q]) => {
      const p = R.parse(id);
      t.suave(json(p.comp) === json(comp), id + ': comp ' + json(p.comp));
      t.suave(p.carga === q, id + ': carga ' + p.carga);
    });
    t.igual(json(R.parse('CuSO4*5H2O').hidrato), json({ id: 'H2O', n: 5 }), 'hidrato');
    t.igual(R.parse('H2O').hidrato, null, 'sin hidrato');
    ['', 'H2O)', '(H2O', 'Xx2', 'h2o', 'SO4^2-^'].forEach(m => { let ok = false; try { R.parse(m); } catch (e) { ok = true; } t.suave(ok, 'debió rechazar "' + m + '"'); });
    t.igual(json(R.elementos(['H2', 'O2', 'H2O'])), json(['H', 'O']), 'elementos');
    t.igual(json(R.elementos(['NaCl', 'AgNO3'])), json(['Na', 'Cl', 'Ag', 'N', 'O']), 'elementos en orden de aparición');
  });

  t('motor: masas molares exactas (décimas)', () => {
    const R = Q();
    const casos = { H2: 2, O2: 32, H2O: 18, CO2: 44, NaCl: 58.5, H2SO4: 98, 'Ca(OH)2': 74, CaCO3: 100, 'Fe2(SO4)3': 400, 'CuSO4*5H2O': 249.5,
      KMnO4: 158, '(NH4)2SO4': 132, C6H12O6: 180, C12H22O11: 342, Fe2O3: 160, AlCl3: 133.5, 'Al2(SO4)3': 342, CuSO4: 159.5, HCl: 36.5, Cl2: 71, NH3: 17,
      'SO4^2-': 96, 'Ca3(PO4)2': 310, KClO3: 122.5, Mg3N2: 100, NaHCO3: 84, 'Mg(OH)Cl': 76.5 };
    for (const id in casos) t.suave(R.masaMolar(id) === casos[id], id + ': ' + R.masaMolar(id) + ' (esperado ' + casos[id] + ')');
    t.igual(R.masasTxt(['H2', 'O2', 'H2O']), 'Masas atómicas: $\\mathrm{H} = 1$; $\\mathrm{O} = 16$.', 'masasTxt');
    t.ok(R.masasTxt(['NaCl']).includes('35{,}5'), 'masasTxt con coma decimal');
    t.igual(R.masaMolarTex('H2O'), 'M(\\ce{H2O}) = 2(1) + 16 = 18\\ \\mathrm{g/mol}', 'masaMolarTex');
    const pc = R.pctComp('H2O');
    t.cerca(pc.H + pc.O, 100, 1e-9, 'pctComp suma 100');
    t.cerca(R.pctComp('CaCO3').Ca, 40, 1e-9, 'Ca en CaCO3');
    t.igual(R.empirica({ C: 40, H: 6.7, O: 53.3 }).id, 'CH2O', 'empírica CH2O');
    t.igual(R.empirica({ C: 85.7, H: 14.3 }).id, 'CH2', 'empírica CH2');
    t.igual(R.empirica({ Fe: 70, O: 30 }).id, 'Fe2O3', 'empírica Fe2O3');
    let lanzo = false; try { R.masaMolar('XeF2'); R.masaMolar('UF6'); } catch (e) { lanzo = /masa atómica de U/.test(e.message); }
    t.ok(lanzo, 'sin masa en el catálogo debe lanzar');
  });

  t('motor: balanceo exacto de ecuaciones reales (incluye carga)', () => {
    const R = Q();
    const casos = [
      [['H2', 'O2'], ['H2O'], [2, 1, 2]],
      [['N2', 'H2'], ['NH3'], [1, 3, 2]],
      [['Fe', 'O2'], ['Fe2O3'], [4, 3, 2]],
      [['Al', 'HCl'], ['AlCl3', 'H2'], [2, 6, 2, 3]],
      [['C4H10', 'O2'], ['CO2', 'H2O'], [2, 13, 8, 10]],
      [['C6H12O6', 'O2'], ['CO2', 'H2O'], [1, 6, 6, 6]],
      [['KMnO4', 'HCl'], ['KCl', 'MnCl2', 'Cl2', 'H2O'], [2, 16, 2, 2, 5, 8]],
      [['Cu', 'HNO3'], ['Cu(NO3)2', 'NO', 'H2O'], [3, 8, 3, 2, 4]],
      [['Cu', 'HNO3'], ['Cu(NO3)2', 'NO2', 'H2O'], [1, 4, 1, 2, 2]],
      [['NH3', 'O2'], ['NO', 'H2O'], [4, 5, 4, 6]],
      [['KClO3'], ['KCl', 'O2'], [2, 2, 3]],
      [['NaHCO3'], ['Na2CO3', 'H2O', 'CO2'], [2, 1, 1, 1]],
      [['H3PO4', 'KOH'], ['K3PO4', 'H2O'], [1, 3, 1, 3]],
      [['FeCl3', 'NaOH'], ['Fe(OH)3', 'NaCl'], [1, 3, 1, 3]],
      [['Pb(NO3)2', 'KI'], ['PbI2', 'KNO3'], [1, 2, 1, 2]],
      [['FeCl3', 'SnCl2'], ['FeCl2', 'SnCl4'], [2, 1, 2, 1]],
      [['C', 'HNO3'], ['CO2', 'NO2', 'H2O'], [1, 4, 1, 4, 2]],
      [['NaN3'], ['Na', 'N2'], [2, 2, 3]],
      [['CuSO4*5H2O'], ['CuSO4', 'H2O'], [1, 1, 5]],
      // Con carga (ecuaciones iónicas):
      [['MnO4^-', 'Fe^2+', 'H^+'], ['Mn^2+', 'Fe^3+', 'H2O'], [1, 5, 8, 1, 5, 4]],
      [['Cr2O7^2-', 'Fe^2+', 'H^+'], ['Cr^3+', 'Fe^3+', 'H2O'], [1, 6, 14, 2, 6, 7]],
      [['Cu', 'Ag^+'], ['Cu^2+', 'Ag'], [1, 2, 1, 2]],
      [['Ag^+', 'Cl^-'], ['AgCl'], [1, 1, 1]]
    ];
    casos.forEach(([r, p, c]) => {
      const b = R.balancear(r, p);
      t.suave(json(b) === json(c), r.join(' + ') + ' -> ' + p.join(' + ') + ': ' + json(b) + ' (esperado ' + json(c) + ')');
      t.suave(R.balanceada(r, p, c), 'balanceada() rechaza ' + json(c));
      t.suave(R.balanceada(r, p, c.map(x => 2 * x)), 'balanceada() acepta múltiplos (no exige mínimos)');
    });
    t.ok(!R.balanceada(['H2', 'O2'], ['H2O'], [1, 1, 1]), 'H2 + O2 -> H2O con 1,1,1 no está balanceada');
    t.ok(!R.balanceada(['Cu', 'Ag^+'], ['Cu^2+', 'Ag'], [1, 1, 1, 1]), 'carga no conservada');
    t.ok(!R.balanceada(['H2', 'O2'], ['H2O'], [2, 1]), 'longitud distinta');
    t.igual(R.balancear(['H2'], ['O2']), null, 'imposible');
    t.igual(R.balancear(['H2', 'O2'], ['H2O', 'H2O2']), null, 'indeterminada (dos grados de libertad)');
    t.igual(json(R.balancear([['H2', 'g'], ['O2', 'g']], [['H2O', 'l']])), json([2, 1, 2]), 'acepta [id, estado]');
  });

  t('motor: \\ce, ecuaciones y tabla de verificación (renderizan con KaTeX + mhchem)', () => {
    const R = Q(), W0 = W();
    t.igual(R.ce('H2O', { coef: 2, estado: 'l' }), '\\ce{2 H2O(l)}', 'ce');
    t.igual(R.ce('CO2', { estado: 'g', gas: true }), '\\ce{CO2(g) ^}', 'ce gas');
    t.igual(R.ce('SO4^2-'), '\\ce{SO4^2-}', 'ce ion');
    t.igual(R.rxTex('h2-o2'), '\\ce{2H2(g) + O2(g) -> 2H2O(l)}', 'rxTex (ejemplo de la especificación)');
    t.igual(R.rxTex('caco3-d'), '\\ce{CaCO3(s) ->[\\Delta] CaO(s) + CO2(g) ^}', 'rxTex con condición y gas');
    t.igual(R.rxTex('n2-h2', { estados: false, cond: false }), '\\ce{N2 + 3H2 <=> 2NH3}', 'rxTex reversible sin estados');
    t.igual(R.rxTex('h2-o2', { coef: false, estados: false }), '\\ce{H2 + O2 -> H2O}', 'rxTex sin coeficientes');
    t.ok(R.rxTex('h2-o2', { coef: 'cajas' }).includes('\\boxed{\\phantom{0}}'), 'rxTex con casillas');
    const tv = R.tablaVerif('h2-o2');
    t.ok(/\\text\{Elemento\} & \\text\{Reactivos\} & \\text\{Productos\}/.test(tv), 'encabezado de la tabla');
    t.ok(tv.includes('\\mathrm{H} & 2\\cdot 2 = 4 & 2\\cdot 2 = 4'), 'fila H: ' + tv);
    t.ok(tv.includes('\\mathrm{O} & 2 & 2'), 'fila O');
    const tk = R.tablaVerif('kmno4-hcl');
    t.ok(tk.includes('\\mathrm{Cl} & 16 & 2 + 2\\cdot 2 + 5\\cdot 2 = 16'), 'fila Cl con desglose: ' + tk);
    let lanzo = false; try { R.rx('no-existe'); } catch (e) { lanzo = /fuera del catálogo/.test(e.message); }
    t.ok(lanzo, 'rx inexistente lanza');
    t.ok(!R.existe('XeF6') && R.existe('CuSO4') && R.existe('SO4^2-') && R.existe('Fe'), 'existe()');
    if (!mhchem()) { t.info('sin katex-mhchem.min.js: no se probó el renderizado'); return; }
    const texs = [R.rxTex('h2-o2'), R.rxTex('caco3-d'), R.rxTex('n2-h2'), R.rxTex('agno3-nacl'), R.rxTex('h2o-e'), R.rxTex('kmno4-hcl', { coef: 'cajas' }),
      R.rxTex('n2-h2', { coef: 'cajas' }), tv, tk, R.ce('CuSO4*5H2O'), R.ce('Na^+', { estado: 'ac' })];
    Object.keys(CAT.reacciones).forEach(id => texs.push(R.tablaVerif(id), R.rxTex(id)));
    texs.forEach(x => { try { W0.renderEstricto(x, true); } catch (e) { t.suave(false, e.message); } });
  });

  t('motor: números de oxidación de especies típicas', () => {
    const R = Q();
    const casos = {
      H2O: { H: 1, O: -2 }, H2O2: { H: 1, O: -1 }, Na2O2: { Na: 1, O: -1 }, BaO2: { Ba: 2, O: -1 }, O2: { O: 0 }, O3: { O: 0 }, Fe: { Fe: 0 }, P4: { P: 0 },
      'Fe^3+': { Fe: 3 }, 'O2^2-': { O: -1 }, NaH: { Na: 1, H: -1 }, CaH2: { Ca: 2, H: -1 }, AlH3: { Al: 3, H: -1 }, NH3: { N: -3, H: 1 }, CH4: { C: -4, H: 1 },
      SiH4: { Si: 4, H: -1 }, H2S: { H: 1, S: -2 }, HCl: { H: 1, Cl: -1 }, KMnO4: { K: 1, Mn: 7, O: -2 }, K2Cr2O7: { K: 1, Cr: 6, O: -2 }, K2CrO4: { K: 1, Cr: 6, O: -2 },
      H2SO4: { H: 1, S: 6, O: -2 }, H2SO3: { H: 1, S: 4, O: -2 }, HNO3: { H: 1, N: 5, O: -2 }, HNO2: { H: 1, N: 3, O: -2 }, HClO: { H: 1, Cl: 1, O: -2 },
      HClO4: { H: 1, Cl: 7, O: -2 }, KClO3: { K: 1, Cl: 5, O: -2 }, NaClO2: { Na: 1, Cl: 3, O: -2 }, Cl2O7: { Cl: 7, O: -2 }, 'SO4^2-': { S: 6, O: -2 },
      'NH4^+': { N: -3, H: 1 }, 'Cr2O7^2-': { Cr: 6, O: -2 }, 'MnO4^-': { Mn: 7, O: -2 }, 'PO4^3-': { P: 5, O: -2 }, 'HSO4^-': { H: 1, S: 6, O: -2 },
      Fe2O3: { Fe: 3, O: -2 }, FeO: { Fe: 2, O: -2 }, Cu2O: { Cu: 1, O: -2 }, PbO2: { Pb: 4, O: -2 }, MnO2: { Mn: 4, O: -2 }, SO3: { S: 6, O: -2 },
      N2O5: { N: 5, O: -2 }, N2O: { N: 1, O: -2 }, NO2: { N: 4, O: -2 }, N2H4: { N: -2, H: 1 }, HCN: { H: 1, C: 2, N: -3 }, 'CN^-': { C: 2, N: -3 },
      CS2: { C: 4, S: -2 }, CCl4: { C: 4, Cl: -1 }, CHCl3: { C: 2, H: 1, Cl: -1 }, CH2Cl2: { C: 0, H: 1, Cl: -1 }, CO: { C: 2, O: -2 }, CO2: { C: 4, O: -2 },
      PCl5: { P: 5, Cl: -1 }, SF6: { S: 6, F: -1 }, ClF3: { Cl: 3, F: -1 }, XeF4: { Xe: 4, F: -1 }, Mg3N2: { Mg: 2, N: -3 }, Ca3P2: { Ca: 2, P: -3 },
      Al2S3: { Al: 3, S: -2 }, PbI2: { Pb: 2, I: -1 }, FeCl3: { Fe: 3, Cl: -1 }, SnCl4: { Sn: 4, Cl: -1 }, 'Fe(OH)3': { Fe: 3, O: -2, H: 1 },
      NH4Cl: { N: -3, H: 1, Cl: -1 }, C2H5OH: { C: -2, H: 1, O: -2 }, CH3COOH: { C: 0, H: 1, O: -2 }, HCHO: { H: 1, C: 0, O: -2 }, C6H12O6: { C: 0, H: 1, O: -2 },
      // Con iones del catálogo (dos elementos sin regla fija):
      CuSO4: { Cu: 2, S: 6, O: -2 }, 'Fe2(SO4)3': { Fe: 3, S: 6, O: -2 }, 'Cu(NO3)2': { Cu: 2, N: 5, O: -2 }, '(NH4)2SO4': { N: -3, H: 1, S: 6, O: -2 },
      'KAl(SO4)2': { K: 1, Al: 3, S: 6, O: -2 }, 'CuSO4*5H2O': { Cu: 2, S: 6, O: -2, H: 1 }, CH3COONa: { Na: 1, C: 0, H: 1, O: -2 }
    };
    for (const id in casos) {
      let o; try { o = R.ox(id); } catch (e) { t.suave(false, id + ': ' + e.message); continue; }
      const esp = casos[id];
      const ok = Object.keys(esp).every(el => Math.abs(o[el] - esp[el]) < 1e-9) && Object.keys(o).length === Object.keys(esp).length;
      t.suave(ok, id + ': ' + json(o) + ' (esperado ' + json(esp) + ')');
      // Suma de números de oxidación = carga
      const p = R.parse(id); let s = 0; for (const el in p.comp) s += o[el] * p.comp[el];
      t.suave(Math.abs(s - p.carga) < 1e-9, id + ': la suma de números de oxidación no es la carga');
    }
    t.cerca(R.ox('NaN3').N, -1 / 3, 1e-9, 'NaN3: N = −1/3 (promedio)');
    t.igual(R.oxTex(R.ox('NaN3').N), '-\\tfrac{1}{3}', 'oxTex fraccionario');
    t.igual(R.oxTex(3), '+3', 'oxTex +3');
    // NH4NO3: N tiene dos estados → ox() lanza; oxSitios los separa.
    let lanzo = false; try { R.ox('NH4NO3'); } catch (e) { lanzo = /ambiguo/.test(e.message); }
    t.ok(lanzo, 'ox(NH4NO3) debe lanzar (N −3 y +5)');
    const sit = R.oxSitios('NH4NO3').filter(s => s.el === 'N').map(s => s.ox).sort((a, b) => a - b);
    t.igual(json(sit), json([-3, 5]), 'oxSitios NH4NO3');
    // Compuesto sin "iones" con dos incógnitas: se resuelve con una única pareja catión + anión de RQUI_CAT.iones…
    t.igual(json(R.ox('Fe(NO3)3')), json({ Fe: 3, N: 5, O: -2 }), 'Fe(NO3)3 por pareja de iones del catálogo');
    // …y si no hay pareja en el catálogo, lanza en vez de inventar.
    lanzo = false; try { R.ox('Pb(NO3)2'); } catch (e) { lanzo = /ambiguo/.test(e.message); }
    t.ok(lanzo, 'Pb(NO3)2 sin Pb^2+ en el catálogo debe lanzar');
  });

  t('motor: redox (se oxida, se reduce, agentes y electrones)', () => {
    const R = Q();
    const casos = {
      'h2-o2': [['H', 0, 1, 'H2'], ['O', 0, -2, 'O2'], 4],
      'kmno4-hcl': [['Cl', -1, 0, 'HCl'], ['Mn', 7, 2, 'KMnO4'], 10],
      'cu-hno3c': [['Cu', 0, 2, 'Cu'], ['N', 5, 4, 'HNO3'], 2],
      'h2s-so2': [['S', -2, 0, 'H2S'], ['S', 4, 0, 'SO2'], 4],
      'h2o2-d': [['O', -1, 0, 'H2O2'], ['O', -1, -2, 'H2O2'], 2],
      'nh4no3-d': [['N', -3, 1, 'NH4NO3'], ['N', 5, 1, 'NH4NO3'], 4],
      'fecl3-sncl2': [['Sn', 2, 4, 'SnCl2'], ['Fe', 3, 2, 'FeCl3'], 2],
      'na-h2o': [['Na', 0, 1, 'Na'], ['H', 1, 0, 'H2O'], 2],
      'fe2o3-co': [['C', 2, 4, 'CO'], ['Fe', 3, 0, 'Fe2O3'], 6],
      'fe-cuso4': [['Fe', 0, 2, 'Fe'], ['Cu', 2, 0, 'CuSO4'], 2],
      'cl2-kbr': [['Br', -1, 0, 'KBr'], ['Cl', 0, -1, 'Cl2'], 2],
      'kclo3-d': [['O', -2, 0, 'KClO3'], ['Cl', 5, -1, 'KClO3'], 12],
      'h2o-e': [['O', -2, 0, 'H2O'], ['H', 1, 0, 'H2O'], 4],
      'nan3-d': [['N', -1 / 3, 0, 'NaN3'], ['Na', 1, 0, 'NaN3'], 2],
      'c3h8-c': [['C', -8 / 3, 4, 'C3H8'], ['O', 0, -2, 'O2'], 20]
    };
    const igualEv = (ev, [el, de, a, sp]) => ev && ev.el === el && Math.abs(ev.de - de) < 1e-9 && Math.abs(ev.a - a) < 1e-9 && ev.sp === sp;
    for (const id in casos) {
      const [ox, red, e] = casos[id], r = R.redox(id);
      if (!t.suave(r, id + ': redox() devolvió null')) continue;
      t.suave(igualEv(r.oxida, ox), id + ': oxida ' + json(r.oxida));
      t.suave(igualEv(r.reduce, red), id + ': reduce ' + json(r.reduce));
      t.suave(r.agenteRed === ox[3] && r.agenteOx === red[3], id + ': agentes ' + r.agenteOx + ' / ' + r.agenteRed);
      t.suave(Math.abs(r.e - e) < 1e-9 && Math.abs(r.eOx - r.eRed) < 1e-9, id + ': electrones ' + r.e + ' (ox ' + r.eOx + ', red ' + r.eRed + '; esperado ' + e + ')');
    }
    ['caco3-d', 'agno3-nacl', 'h2so4-naoh'].forEach(id => t.suave(R.redox(id) === null, id + ' no es redox'));
    // Coherencia con las etiquetas del catálogo de prueba: 'redox' ⇔ cambia algún número de oxidación.
    for (const id in CAT.reacciones) t.suave(CAT.reacciones[id].tipo.includes('redox') === !!R.redox(id), id + ': etiqueta redox incoherente');
  });

  t('motor: ejemplo de referencia H2 + O2 (spec §8.4): limitante, tabla I/C/F, 18 g, conservación 20 g', () => {
    const R = Q(), W0 = W();
    const nH2 = R.mol.deMasa('H2', 4.0), nO2 = R.mol.deMasa('O2', 16);
    t.igual(nH2, 2, 'n(H2)'); t.igual(nO2, 0.5, 'n(O2)');
    const L = R.limitante('h2-o2', { H2: nH2, O2: nO2 });
    t.igual(L.lim, 'O2', 'limitante');
    t.igual(L.exacto, false, 'no es proporción exacta');
    t.igual(L.exceso.H2, 1, 'sobra 1,0 mol de H2');
    t.igual(L.prod.H2O, 1, 'se forma 1,0 mol de H2O');
    t.igual(json(L.icf.ini), json([2, 0.5, 0]), 'Inicial');
    t.igual(json(L.icf.cambio), json([-1, -0.5, 1]), 'Cambio');
    t.igual(json(L.icf.fin), json([1, 0, 1]), 'Final');
    t.igual(R.mol.aMasa('H2O', L.prod.H2O), 18, 'm(H2O) = 18 g');
    t.igual(R.masaMasa('h2-o2', 'O2', 16, 'H2O'), 18, 'masaMasa');
    const icf = R.icfTex('h2-o2', L);
    t.ok(icf.includes('\\text{Inicial} & 2{,}0 &  & 0{,}50 &  & 0'), 'fila Inicial: ' + icf);
    t.ok(icf.includes('\\text{Cambio} & -1{,}0 &  & -0{,}50 &  & +1{,}0'), 'fila Cambio');
    t.ok(icf.includes('\\text{Final} & 1{,}0 &  & 0 &  & 1{,}0'), 'fila Final');
    const vm_ = R.verifMasaTxt('h2-o2', { H2: 2, O2: 0.5 });
    t.igual(vm_, 'Conservación de la masa: $4{,}0 + 16 = 18 + 2{,}0 = 20\\ \\mathrm{g}$ ✓', 'verificación');
    t.ok(/limitante es \$\\ce\{O2\}\$/.test(R.limTxt(L)) && R.limTxt(L).includes('$1{,}0\\ \\mathrm{mol}$ de $\\ce{H2}$'), 'texto del limitante: ' + R.limTxt(L));
    // Cadena de factores apilados con \cancel y relación molar resaltada.
    const cad = R.cadena({ v: 16, u: 'g', sp: 'O2' }, [
      { num: { v: 1, u: 'mol', sp: 'O2' }, den: { v: 32, u: 'g', sp: 'O2' } },
      { num: { v: 2, u: 'mol', sp: 'H2O' }, den: { v: 1, u: 'mol', sp: 'O2' } },
      { num: { v: 18, u: 'g', sp: 'H2O' }, den: { v: 1, u: 'mol', sp: 'H2O' } }], { v: 18, u: 'g', sp: 'H2O' });
    t.igual(cad, '16\\ \\cancel{\\mathrm{g}\\,\\ce{O2}} \\times \\dfrac{1\\ \\cancel{\\mathrm{mol}\\,\\ce{O2}}}{32\\ \\cancel{\\mathrm{g}\\,\\ce{O2}}}' +
      ' \\times \\htmlClass{qrel}{\\dfrac{2\\ \\cancel{\\mathrm{mol}\\,\\ce{H2O}}}{1\\ \\cancel{\\mathrm{mol}\\,\\ce{O2}}}}' +
      ' \\times \\dfrac{18\\ \\mathrm{g}\\,\\ce{H2O}}{1\\ \\cancel{\\mathrm{mol}\\,\\ce{H2O}}} = 18\\ \\mathrm{g}\\,\\ce{H2O}', 'cadena');
    let lanzo = false;
    try { R.cadena({ v: 16, u: 'g', sp: 'O2' }, [{ num: { v: 32, u: 'g', sp: 'O2' }, den: { v: 1, u: 'mol', sp: 'O2' } }], { v: 0.5, u: 'mol', sp: 'O2' }); } catch (e) { lanzo = /no se cancelan/.test(e.message); }
    t.ok(lanzo, 'factor invertido: las unidades no se cancelan → lanza');
    lanzo = false;
    try { R.cadena({ v: 16, u: 'g', sp: 'O2' }, [{ num: { v: 1, u: 'mol', sp: 'O2' }, den: { v: 32, u: 'g', sp: 'O2' } }], { v: 2, u: 'mol', sp: 'O2' }); } catch (e) { lanzo = /no coincide/.test(e.message); }
    t.ok(lanzo, 'resultado numérico incoherente → lanza');
    // Solución completa tipo pizarra.
    const s = {
      qsol: true,
      datos: ['m(\\ce{H2}) = 4{,}0\\un{g}', 'm(\\ce{O2}) = 16\\un{g}'],
      piden: 'La masa de agua que se forma.',
      ecuacion: 'h2-o2',
      masasMolares: ['H2', 'O2', 'H2O'],
      cadenas: [
        { izq: 'n(\\ce{H2})', ini: { v: 4, d: 1, u: 'g', sp: 'H2' }, factores: [{ num: { v: 1, u: 'mol', sp: 'H2' }, den: { v: 2, u: 'g', sp: 'H2' } }], fin: { v: 2, d: 1, u: 'mol', sp: 'H2' } },
        { izq: 'n(\\ce{O2})', ini: { v: 16, u: 'g', sp: 'O2' }, factores: [{ num: { v: 1, u: 'mol', sp: 'O2' }, den: { v: 32, u: 'g', sp: 'O2' } }], fin: { v: 0.5, d: 2, u: 'mol', sp: 'O2' } },
        { izq: 'm(\\ce{H2O})', ini: { v: 0.5, d: 2, u: 'mol', sp: 'O2' }, factores: [{ num: { v: 2, u: 'mol', sp: 'H2O' }, den: { v: 1, u: 'mol', sp: 'O2' } }, { num: { v: 18, u: 'g', sp: 'H2O' }, den: { v: 1, u: 'mol', sp: 'H2O' } }], fin: { v: 18, u: 'g', sp: 'H2O' } }
      ],
      icf: { rx: 'h2-o2', mol0: { H2: 2, O2: 0.5 }, antesDe: 2 },
      res: 'm(\\ce{H2O}) = 18\\un{g}',
      verif: R.verifMasaTxt('h2-o2', { H2: 2, O2: 0.5 })
    };
    const html = R.sol(s);
    if (!W0.RFIS) { t.info('sin fis-motor.js: no se dibujó la solución'); return; }
    const orden = ['Datos:', 'Qué piden:', 'Ecuación balanceada:', 'Verificación de átomos', 'Masas molares:', 'Factores de conversión:', 'Tabla Inicial / Cambio / Final', 'sol-res', 'Verificación:'];
    let pos = -1;
    orden.forEach(k => { const i = html.indexOf(k); t.suave(i > pos, 'orden de la pizarra: "' + k + '"'); if (i > pos) pos = i; });
    t.ok(html.indexOf('Tabla Inicial') < html.lastIndexOf('qsol-cad'), 'icf.antesDe: la tabla va antes de la última cadena');
    t.ok(!/katex-error|tex-raw/.test(html), 'la solución no tiene errores de KaTeX');
    t.ok(html.includes('qrel'), 'relación molar resaltada');
    t.ok(html.includes('20') && html.includes('✓'), 'verificación de la masa');
    if (!mhchem()) return;
    [R.icfTex('h2-o2', L), cad, R.masaMolarTex('H2O'), R.ce('H2O', { coef: 2, estado: 'l' })].concat(s.cadenas.map(c => c.izq + ' = ' + R.cadena(c.ini, c.factores, c.fin)))
      .forEach(x => { try { W0.renderEstricto(x, true); } catch (e) { t.suave(false, e.message); } });
  });

  t('motor: limitante general, rendimiento y pureza', () => {
    const R = Q();
    // Proporción exacta.
    const E = R.limitante('h2-o2', { H2: 2, O2: 1 });
    t.ok(E.exacto && Object.values(E.exceso).every(v => v === 0), 'proporción exacta');
    t.ok(R.limTxt(E).includes('proporción estequiométrica'), 'texto de proporción exacta');
    // H2 limitante.
    const L = R.limitante('h2-o2', { H2: 1, O2: 1 });
    t.igual(L.lim, 'H2', 'H2 limitante'); t.igual(L.exceso.O2, 0.5, 'sobra O2'); t.igual(L.prod.H2O, 1, 'agua');
    // N2 + 3H2: 28 g N2 (1 mol) y 9 g H2 (4,5 mol) → N2 limitante, 2 mol NH3 = 34 g; sobra 1,5 mol H2.
    const N = R.limitante('n2-h2', { N2: R.mol.deMasa('N2', 28), H2: R.mol.deMasa('H2', 9) });
    t.igual(N.lim, 'N2', 'N2 limitante'); t.igual(N.exceso.H2, 1.5, 'sobra H2'); t.igual(R.mol.aMasa('NH3', N.prod.NH3), 34, '34 g de NH3');
    // Un reactivo sin dato se toma en exceso.
    const X = R.limitante('h2so4-naoh', { H2SO4: 0.25 });
    t.igual(X.lim, 'H2SO4', 'único reactivo dado'); t.igual(X.icf.ini[1], null, 'NaOH en exceso (sin dato)');
    t.ok(R.icfTex('h2so4-naoh', X).includes('\\text{exceso}'), 'tabla con "exceso"');
    // Pureza y rendimiento: 50 g de caliza al 80 % de CaCO3 → 40 g CaCO3 → 0,40 mol CO2 = 17,6 g; con 75 % de rendimiento: 13,2 g.
    t.igual(R.puro(50, 80), 40, 'masa pura');
    t.igual(R.pureza(40, 50), 80, 'pureza %');
    t.igual(R.masaMasa('caco3-d', 'CaCO3', 50, 'CO2', { pureza: 80 }), 17.6, 'CO2 teórico con pureza');
    t.igual(R.masaMasa('caco3-d', 'CaCO3', 50, 'CO2', { pureza: 80, rendimiento: 75 }), 13.2, 'CO2 real');
    t.igual(R.rendimiento(13.2, 17.6), 75, 'rendimiento %');
    t.igual(R.real(17.6, 75), 13.2, 'masa real');
    t.igual(R.masaMasa('kclo3-d', 'KClO3', 24.5, 'O2'), 9.6, '24,5 g KClO3 → 9,6 g O2');
    t.igual(R.mol.particulas(0.5), 3.01e23, 'partículas');
    t.igual(R.mol.deParticulas(1.204e24), 2, 'moles desde partículas');
    // Cadena con pureza (etiquetas de texto) y conservación en caco3-d: 100 = 56 + 44.
    const c = R.cadena({ v: 50, u: 'g', txt: 'caliza' }, [{ num: { v: 80, u: 'g', sp: 'CaCO3' }, den: { v: 100, u: 'g', txt: 'caliza' } }], { v: 40, u: 'g', sp: 'CaCO3' });
    t.ok(c.includes('\\cancel{\\mathrm{g}\\,\\text{caliza}}'), 'cancela "g caliza"');
    t.igual(R.verifMasaTxt('caco3-d', { CaCO3: 1 }, { sig: 3 }), 'Conservación de la masa: $100 = 56{,}0 + 44{,}0 = 100\\ \\mathrm{g}$ ✓', 'conservación caco3-d');
  });

  t('motor: opciones — los distractores nunca coinciden con la respuesta y las numéricas salen ordenadas', () => {
    const R = Q();
    const o = R.opts(18, [{ v: 18, mis: 'a' }, { v: 18.2, mis: 'b' }, { v: 36, mis: 'e-olvida-coef' }, { v: 9, mis: 'e-relacion-invertida' }, { v: 36, mis: 'dup' },
      { v: 35.5, mis: 'cerca-de-36' }, { v: NaN }, { v: -18 }, { v: 4.5, mis: 'x' }, { v: 72, mis: 'y' }, { v: 144 }], 'g');
    t.ok(o && o.length === 5, '5 opciones');
    t.igual(o[0].v, 18, 'la correcta primero');
    t.igual(o[0].t, '$18\\ \\mathrm{g}$', 'formato con unidad');
    t.igual(json(o.map(x => x.v)), json([18, 36, 9, 4.5, 72]), 'filtra iguales, cercanos (≤ 2 %), repetidos, NaN y negativos');
    t.igual(o[1].mis, 'e-olvida-coef', 'conserva el código del error');
    t.igual(R.opts(18, [36, 9], 'g'), null, 'null si no alcanzan');
    t.igual(R.opts(18, [36, 9, 4.5], 'g', 4).length, 4, 'n configurable');
    // Propiedad con muchos casos al azar (semilla fija).
    let s = 12345; const rnd = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
    const leer = tx => R.numUsuario(tx.replace(/\$/g, '').replace(/\\ \\mathrm\{[^}]*\}/, '').replace(/\\times 10\^\{(-?\d+)\}/, 'e$1'));
    let n = 0;
    for (let i = 0; i < 2000; i++) {
      const ans = Math.round(rnd() * 1000) / 10 + 0.1;
      const dis = [];
      for (let k = 0; k < 9; k++) { const f = [0.5, 2, 1, 1.01, 0.99, 3, 1 / 3, 10, 0.1, 1.5][Math.floor(rnd() * 10)]; dis.push({ v: ans * f * (rnd() < 0.3 ? 1 : 1 + (rnd() - 0.5) * 0.06) }); }
      const fmt = i % 3 === 0 ? { sig: 3, u: 'g' } : i % 3 === 1 ? { d: 1, u: 'mol' } : { sci: true, sig: 3 };
      const op = R.opts(ans, dis, fmt, 5);
      if (!op) continue;
      n++;
      t.suave(op[0].v === ans, 'correcta primero');
      op.slice(1).forEach(x => t.suave(Math.abs(x.v - ans) > 0.02 * ans && x.t !== op[0].t, 'distractor igual a la correcta: ' + x.t + ' vs ' + op[0].t));
      t.suave(new Set(op.map(x => x.t)).size === op.length, 'textos repetidos');
      // Como app.js con sort: true: de menor a mayor por valor, y el texto mostrado también queda en orden creciente.
      const ord = R.ordenar(op);
      const vals = ord.o.map(x => leer(x.t));
      t.suave(vals.every((v, j) => j === 0 || v > vals[j - 1]), 'opciones no ordenadas: ' + ord.o.map(x => x.t).join(' | '));
      t.suave(ord.o[ord.c].v === ans, 'índice de la correcta tras ordenar');
    }
    t.ok(n > 500, 'suficientes casos válidos (' + n + ')');
    // Mismo orden con el instObj real de app.js (si el cargador lo reconstruyó).
    if (ctx.instObj) {
      const op = R.opts(18, [{ v: 36 }, { v: 9 }, { v: 4.5 }, { v: 72 }], 'g');
      const q = ctx.instObj({ nopt: 4 }, { q: 'x', o: op, sort: true, key: 'k' }, 1);
      t.ok(q && q.fixed, 'instObj: fixed');
      t.igual(json(q.vals), json([4.5, 9, 18, 36]), 'instObj ordena de menor a mayor (recorta a 4 primero)');
      t.igual(q.o[q.c], '$18\\ \\mathrm{g}$', 'instObj: la correcta queda marcada');
    }
    // Opciones de texto.
    const ot = R.optsTxt('$\\ce{O2}$', ['$\\ce{H2}$', '$\\ce{ O2 }$', { t: '$\\ce{H2O}$', mis: 'm' }, 'ninguno', '', 'Ninguno', 'ambos']);
    t.igual(json(ot.map(x => x.t)), json(['$\\ce{O2}$', '$\\ce{H2}$', '$\\ce{H2O}$', 'ninguno', 'ambos']), 'optsTxt sin duplicados');
    t.igual(R.optsTxt('a', ['b', 'A', 'c']), null, 'optsTxt null si no alcanzan');
  });

  t('motor: números del usuario, nombres y fórmulas en SVG', () => {
    const R = Q();
    const casos = { '18': 18, '18,5': 18.5, '18.5': 18.5, '-0,25': -0.25, '−0,25': -0.25, '6,02e23': 6.02e23, '6,02x10^23': 6.02e23, '6.02 × 10^{23}': 6.02e23,
      '1,5·10^-3': 0.0015, '10^23': 1e23, '1 000,5': 1000.5, '1.000,5': 1000.5, ',5': 0.5, '6,02E-2': 0.0602 };
    for (const k in casos) t.suave(Math.abs(R.numUsuario(k) - casos[k]) <= 1e-12 * Math.abs(casos[k]), k + ' → ' + R.numUsuario(k));
    ['', 'abc', '1,2,3x', '18 g'].forEach(k => t.suave(isNaN(R.numUsuario(k)), '"' + k + '" debería ser NaN'));
    t.igual(R.normNombre('  Óxido de  Hierro ( III ) '), 'oxido de hierro(iii)', 'normNombre');
    t.igual(R.normNombre('óxido de hierro(III)'), R.normNombre('oxido de hierro (iii)'), 'normNombre equivalentes');
    const f = R.svgF('Fe2(SO4)3');
    t.ok(/^Fe<tspan class="qsub"[^>]*>2<\/tspan>/.test(f) && f.includes('>3</tspan>') && !/\d<\/tspan>\(SO/.test(f + ''), 'svgF subíndices: ' + f);
    const g = R.svgF('SO4^2-');
    t.ok(g.includes('class="qsup"') && g.includes('2\u2212'), 'svgF carga con número antes del signo: ' + g);
    t.ok(R.svgF('CuSO4*5H2O').includes('\u00b75H'), 'svgF hidrato');
    // Desplazamientos verticales: al final se vuelve a la línea base.
    [f, g, R.svgF('NH4^+'), R.svgF('H2O')].forEach(x => { let sum = 0; x.replace(/dy="(-?\d+)"/g, (m, d) => { sum += +d; return m; }); t.suave(sum === 0, 'svgF no vuelve a la línea base: ' + x); });
    t.igual(R.svgF('NaCl'), 'NaCl', 'svgF sin subíndices');
  });

  t('motor: integración con el cargador real (qui-motor.js en el orden de index.html)', () => {
    if (!ctx.hay || !ctx.hay('RQUI')) t.pendiente('el cargador no expuso window.RQUI');
    const R = ctx.W.RQUI;
    ['cat', 'sp', 'existe', 'parse', 'masaMolar', 'elementos', 'masasTxt', 'ce', 'rx', 'rxTex', 'balancear', 'balanceada', 'tablaVerif', 'ox', 'redox', 'mol',
      'limitante', 'icfTex', 'cadena', 'n', 'sci', 'u', 'opts', 'optsTxt', 'numUsuario', 'normNombre', 'svgF', 'sol'].forEach(k => t.suave(R[k] != null, 'falta RQUI.' + k));
    t.igual(json(R.balancear(['H2', 'O2'], ['H2O'])), json([2, 1, 2]), 'balancear en el contexto real');
    if (ctx.W.RFIS && ctx.W.RQUI_CAT && ctx.W.RQUI_CAT.reacciones && ctx.W.RQUI_CAT.reacciones['h2-o2'])
      t.ok(ctx.W.RFIS.sol({ qsol: true, ecuacion: 'h2-o2', res: 'x' }).includes('qsol'), 'RFIS.sol delega en RQUI.sol');
  });
};
