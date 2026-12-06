/* Rumbo · pruebas de Química · catálogo curado (diseño §3, §11 y Anexo A). Dueño: T02b.
 *
 * Verifica, sin depender de qui-motor.js ni de qui-nomen.js (cuando existen, además se comparan con ellos):
 *  - Lista cerrada del Anexo A: cada id existe en su catálogo y no hay ids fuera de la lista.
 *  - Sin duplicados: claves repetidas en el código fuente, la misma especie con dos ids, nombres repetidos.
 *  - Cada especie parsea; elementos con masa; masas molares = suma (RQUI.masaMolar).
 *  - Iones: carga = la del id; tipo coherente. Compuestos iónicos: neutralidad (Σ carga × subíndice = 0)
 *    con las cantidades que salen de la fórmula.
 *  - Referencias: iones de compuestos, especies de reacciones, ids de moléculas, ácidos de los aniones.
 *  - Nombres: un oráculo local aplica las convenciones de la cabecera de qui-cat-especies.js y exige
 *    igualdad exacta en los 3 sistemas (y RQUI.nom.nombres cuando exista). Coherencia con
 *    qui-cat-elementos.js (nombres, estados de oxidación, raíces -oso/-ico, ΔEN de enlaceDudoso).
 *  - Lewis: cuenta de electrones, cargas formales, AXE, geometría, polaridad, FIM y octeto recalculados.
 *  - Reacciones: balance de átomos y carga, coeficientes mínimos (= único vector del núcleo), iguales a los
 *    del Anexo A, y 'redox' si y solo si cambia algún número de oxidación.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { ruta } = require('./rutas.js');

/* ─────────────────────────────── Anexo A (lista cerrada) ─────────────────────────────── */
const sp = s => s.trim().split(/[\s,]+/).filter(Boolean);
const ANEXO = {
  masas: { H: 1, He: 4, Li: 7, Be: 9, B: 11, C: 12, N: 14, O: 16, F: 19, Ne: 20, Na: 23, Mg: 24, Al: 27, Si: 28, P: 31, S: 32, Cl: 35.5, Ar: 40, K: 39, Ca: 40, Sc: 45, Ti: 48, V: 51, Cr: 52, Mn: 55, Fe: 56, Co: 59, Ni: 59, Cu: 63.5, Zn: 65, Ga: 70, Ge: 73, As: 75, Se: 79, Br: 80, Kr: 84, Rb: 85.5, Sr: 88, Ag: 108, Sn: 119, I: 127, Xe: 131, Cs: 133, Ba: 137, Au: 197, Hg: 201, Pb: 207 },
  sustancias: sp('H2, N2, O2, O3, F2, Cl2, Br2, I2, C, S, P4, Na, K, Mg, Ca, Al, Fe, Cu, Zn, Ag, Hg, Pb, Sn, He, Ne, Ar'),
  cationes: sp('H^+, Li^+, Na^+, K^+, Ag^+, NH4^+, H3O^+, Cu^+, Mg^2+, Ca^2+, Ba^2+, Sr^2+, Zn^2+, Cu^2+, Fe^2+, Fe^3+, Co^2+, Co^3+, Ni^2+, Ni^3+, Mn^2+, Cr^3+, Pb^2+, Pb^4+, Sn^2+, Sn^4+, Hg^2+, Al^3+'),
  anionesMono: sp('H^-, F^-, Cl^-, Br^-, I^-, O^2-, S^2-, N^3-, P^3-'),
  anionesPoli: sp('OH^-, O2^2-, CN^-, NO3^-, NO2^-, SO4^2-, SO3^2-, HSO4^-, HSO3^-, CO3^2-, HCO3^-, PO4^3-, HPO4^2-, H2PO4^-, ClO^-, ClO2^-, ClO3^-, ClO4^-, BrO3^-, IO3^-, MnO4^-, CrO4^2-, Cr2O7^2-, CH3COO^-'),
  oxBas: sp('Li2O, Na2O, K2O, MgO, CaO, BaO, Al2O3, FeO, Fe2O3, CuO, Cu2O, ZnO, Ag2O, HgO, PbO, PbO2, SnO, SnO2, MnO, MnO2, Cr2O3, NiO'),
  oxAc: sp('CO, CO2, SO2, SO3, NO, NO2, N2O, N2O3, N2O5, P2O3, P2O5, Cl2O, Cl2O3, Cl2O5, Cl2O7, SiO2'),
  perox: sp('H2O2, Na2O2, BaO2'),
  hidruros: sp('LiH, NaH, KH, CaH2, MgH2, AlH3, NH3, CH4, PH3, H2O, SiH4'),
  hidracidos: sp('HF, HCl, HBr, HI, H2S'),
  salesBin: sp('NaCl, KCl, LiCl, NaBr, KBr, KI, NaI, NaF, KF, CaF2, CaCl2, MgCl2, BaCl2, AlCl3, ZnCl2, FeCl2, FeCl3, CuCl, CuCl2, AgCl, AgBr, AgI, PbI2, PbCl2, SnCl2, SnCl4, HgCl2, NH4Cl, Na2S, K2S, CaS, ZnS, FeS, PbS, CuS, Al2S3, MnCl2, Mg3N2, Li3N, Ca3P2'),
  hidroxidos: sp('LiOH, NaOH, KOH, Mg(OH)2, Ca(OH)2, Ba(OH)2, Al(OH)3, Fe(OH)2, Fe(OH)3, CuOH, Cu(OH)2, Zn(OH)2, Pb(OH)2, Ni(OH)2, Sn(OH)2'),
  oxacidos: sp('H2CO3, HNO3, HNO2, H2SO4, H2SO3, H3PO4, HClO, HClO2, HClO3, HClO4, HBrO3, HIO3'),
  oxisales: sp('NaNO3, KNO3, AgNO3, Ca(NO3)2, Cu(NO3)2, Pb(NO3)2, Fe(NO3)3, Mg(NO3)2, Zn(NO3)2, Ba(NO3)2, NaNO2, KNO2, Na2SO4, K2SO4, CaSO4, BaSO4, CuSO4, FeSO4, Fe2(SO4)3, Al2(SO4)3, ZnSO4, MgSO4, Na2SO3, Na2CO3, K2CO3, CaCO3, MgCO3, BaCO3, Na3PO4, K3PO4, Ca3(PO4)2, NaClO, NaClO2, KClO3, KClO4, KMnO4, K2CrO4, K2Cr2O7, (NH4)2SO4, NH4NO3, (NH4)2CO3, CH3COONa, CuSO4*5H2O'),
  cuaternarias: sp('NaHCO3, KHCO3, Ca(HCO3)2, NaHSO4, KHSO4, NaH2PO4, Na2HPO4, Mg(OH)Cl, Ca(OH)Cl, Al(OH)SO4, KNaSO4, NaKCO3, KAl(SO4)2'),
  moleculares: sp('CH4, C2H6, C3H8, C4H10, C2H4, C2H2, CH3OH, C2H5OH, C6H12O6, C12H22O11, HCN, CS2, CCl4, CHCl3, CH2Cl2, HCHO, CH3COOH, N2H4, NaN3'),
  moleculasExtra: sp('BeCl2, BF3, PCl3, PCl5, SF4, ClF3, XeF2, XeF4, SF6, BrF5'),
  lewis: sp('H2, O2, N2, F2, Cl2, HF, HCl, HBr, H2O, H2S, NH3, PH3, CH4, SiH4, CCl4, CHCl3, CH2Cl2, CO2, CS2, CO, HCN, SO2, SO3, O3, H2O2, C2H4, C2H2, HCHO, CH3OH, C2H5OH, BF3, BeCl2, NO, NO2, PCl3, PCl5, SF4, ClF3, XeF2, XeF4, SF6, BrF5, NH4^+, H3O^+, OH^-, CN^-, NO3^-, NO2^-, CO3^2-, SO4^2-, PO4^3-, ClO4^-'),
  lewisAmbiguo: sp('SO4^2-, PO4^3-, ClO4^-'),
  reacciones: `
    h2-o2: 2H2+O2=2H2O | n2-h2: N2+3H2=2NH3 | na-cl2: 2Na+Cl2=2NaCl | mg-o2: 2Mg+O2=2MgO | fe-o2: 4Fe+3O2=2Fe2O3
    al-o2: 4Al+3O2=2Al2O3 | ca-o2: 2Ca+O2=2CaO | cao-h2o: CaO+H2O=Ca(OH)2 | na2o-h2o: Na2O+H2O=2NaOH
    so3-h2o: SO3+H2O=H2SO4 | co2-h2o: CO2+H2O=H2CO3 | s-o2: S+O2=SO2 | so2-o2: 2SO2+O2=2SO3 | c-o2: C+O2=CO2
    h2-cl2: H2+Cl2=2HCl | al-cl2: 2Al+3Cl2=2AlCl3
    caco3-d: CaCO3=CaO+CO2 | mgco3-d: MgCO3=MgO+CO2 | kclo3-d: 2KClO3=2KCl+3O2 | h2o2-d: 2H2O2=2H2O+O2
    hgo-d: 2HgO=2Hg+O2 | h2o-e: 2H2O=2H2+O2 | nahco3-d: 2NaHCO3=Na2CO3+H2O+CO2 | nan3-d: 2NaN3=2Na+3N2
    nh4no3-d: NH4NO3=N2O+2H2O
    zn-hcl: Zn+2HCl=ZnCl2+H2 | mg-hcl: Mg+2HCl=MgCl2+H2 | al-hcl: 2Al+6HCl=2AlCl3+3H2 | fe-cuso4: Fe+CuSO4=FeSO4+Cu
    zn-cuso4: Zn+CuSO4=ZnSO4+Cu | cu-agno3: Cu+2AgNO3=Cu(NO3)2+2Ag | na-h2o: 2Na+2H2O=2NaOH+H2
    cl2-kbr: Cl2+2KBr=2KCl+Br2 | al-fe2o3: 2Al+Fe2O3=Al2O3+2Fe
    agno3-nacl: AgNO3+NaCl=AgCl+NaNO3 | bacl2-na2so4: BaCl2+Na2SO4=BaSO4+2NaCl | pbno3-ki: Pb(NO3)2+2KI=PbI2+2KNO3
    cacl2-na2co3: CaCl2+Na2CO3=CaCO3+2NaCl | na2co3-hcl: Na2CO3+2HCl=2NaCl+H2O+CO2
    fecl3-naoh: FeCl3+3NaOH=Fe(OH)3+3NaCl | cuso4-naoh: CuSO4+2NaOH=Cu(OH)2+Na2SO4
    hcl-naoh: HCl+NaOH=NaCl+H2O | h2so4-naoh: H2SO4+2NaOH=Na2SO4+2H2O | hno3-caoh2: 2HNO3+Ca(OH)2=Ca(NO3)2+2H2O
    h3po4-koh: H3PO4+3KOH=K3PO4+3H2O | hcl-mgoh2: 2HCl+Mg(OH)2=MgCl2+2H2O | h2so4-caoh2: H2SO4+Ca(OH)2=CaSO4+2H2O
    hcl-aloh3: 3HCl+Al(OH)3=AlCl3+3H2O
    ch4-c: CH4+2O2=CO2+2H2O | c2h6-c: 2C2H6+7O2=4CO2+6H2O | c3h8-c: C3H8+5O2=3CO2+4H2O
    c4h10-c: 2C4H10+13O2=8CO2+10H2O | c2h4-c: C2H4+3O2=2CO2+2H2O | c2h2-c: 2C2H2+5O2=4CO2+2H2O
    ch3oh-c: 2CH3OH+3O2=2CO2+4H2O | c2h5oh-c: C2H5OH+3O2=2CO2+3H2O | glucosa-c: C6H12O6+6O2=6CO2+6H2O | co-c: 2CO+O2=2CO2
    kmno4-hcl: 2KMnO4+16HCl=2KCl+2MnCl2+5Cl2+8H2O | cu-hno3c: Cu+4HNO3=Cu(NO3)2+2NO2+2H2O
    cu-hno3d: 3Cu+8HNO3=3Cu(NO3)2+2NO+4H2O | mno2-hcl: MnO2+4HCl=MnCl2+Cl2+2H2O | fe2o3-co: Fe2O3+3CO=2Fe+3CO2
    h2s-so2: 2H2S+SO2=3S+2H2O | nh3-o2: 4NH3+5O2=4NO+6H2O | c-hno3: C+4HNO3=CO2+4NO2+2H2O
    fecl3-sncl2: 2FeCl3+SnCl2=2FeCl2+SnCl4`
};
// Ampliaciones del Anexo A que el propio Anexo necesita (ver cabecera de qui-cat-especies.js).
const AMPLIACION_IONES = ['Mn^4+', 'N3^-'];

function anexoReacciones() {
  const R = {};
  ANEXO.reacciones.split(/[|\n]/).map(s => s.trim()).filter(Boolean).forEach(linea => {
    const [id, ec] = linea.split(':').map(s => s.trim());
    const lado = txt => txt.split('+').map(x => { const m = x.trim().match(/^(\d*)(.+)$/); return [m[2], m[1] ? +m[1] : 1]; });
    const [r, p] = ec.split('=');
    R[id] = { r: lado(r), p: lado(p) };
  });
  return R;
}

/* ─────────────────────────────── Analizador de fórmulas local ─────────────────────────────── */
const SIMBOLOS = new Set(Object.keys(ANEXO.masas));
function parse(id) {
  let s = String(id), hidrato = null;
  const star = s.indexOf('*');
  if (star >= 0) {
    const m = s.slice(star + 1).match(/^(\d*)([A-Za-z0-9()]+)$/);
    if (!m) throw new Error('hidrato mal escrito');
    hidrato = { id: m[2], n: m[1] ? +m[1] : 1 };
    s = s.slice(0, star);
  }
  let carga = 0;
  const ci = s.indexOf('^');
  if (ci >= 0) {
    const m = s.slice(ci + 1).match(/^(\d*)([+-])$/);
    if (!m) throw new Error('carga mal escrita');
    carga = (m[1] ? +m[1] : 1) * (m[2] === '+' ? 1 : -1);
    if (m[1] === '1') throw new Error('carga 1 se escribe sin el número');
    s = s.slice(0, ci);
  }
  let i = 0;
  const num = () => { const m = s.slice(i).match(/^\d+/); if (!m) return 1; i += m[0].length; if (m[0] === '1' || m[0][0] === '0') throw new Error('subíndice inválido'); return +m[0]; };
  const grupo = () => {
    const comp = {};
    while (i < s.length) {
      const ch = s[i];
      if (ch === '(') {
        i++; const g = grupo(); if (s[i] !== ')') throw new Error('paréntesis sin cerrar'); i++;
        const n = num(); for (const el in g) comp[el] = (comp[el] || 0) + g[el] * n;
      } else if (ch === ')') break;
      else if (/[A-Z]/.test(ch)) {
        let el = ch; i++;
        if (i < s.length && /[a-z]/.test(s[i])) { el += s[i]; i++; }
        if (!SIMBOLOS.has(el)) throw new Error('símbolo desconocido ' + el);
        const n = num(); comp[el] = (comp[el] || 0) + n;
      } else throw new Error('carácter inesperado "' + ch + '"');
    }
    return comp;
  };
  const comp = grupo();
  if (i !== s.length || !Object.keys(comp).length) throw new Error('fórmula incompleta');
  const total = Object.assign({}, comp);
  if (hidrato) { const h = parse(hidrato.id); for (const el in h.comp) total[el] = (total[el] || 0) + h.comp[el] * hidrato.n; }
  return { comp, total, carga, hidrato };
}
const firma = p => Object.keys(p.total).sort().map(k => k + p.total[k]).join('') + '|' + p.carga;

/* ─────────────────────────────── Datos locales para el oráculo ─────────────────────────────── */
const NOMBRE = { H: 'hidrógeno', Li: 'litio', Na: 'sodio', K: 'potasio', Be: 'berilio', Mg: 'magnesio', Ca: 'calcio', Sr: 'estroncio', Ba: 'bario', Al: 'aluminio', B: 'boro', C: 'carbono', Si: 'silicio', N: 'nitrógeno', P: 'fósforo', O: 'oxígeno', S: 'azufre', F: 'flúor', Cl: 'cloro', Br: 'bromo', I: 'yodo', Xe: 'xenón', Cr: 'cromo', Mn: 'manganeso', Fe: 'hierro', Co: 'cobalto', Ni: 'níquel', Cu: 'cobre', Zn: 'cinc', Ag: 'plata', Sn: 'estaño', Hg: 'mercurio', Pb: 'plomo', He: 'helio', Ne: 'neón', Ar: 'argón' };
// Estados de oxidación positivos (deben coincidir con qui-cat-elementos.js: se verifica).
const OX_POS = { H: [1], Li: [1], Na: [1], K: [1], Ag: [1], Be: [2], Mg: [2], Ca: [2], Sr: [2], Ba: [2], Zn: [2], Al: [3], B: [3], Si: [4], Fe: [2, 3], Cu: [1, 2], Co: [2, 3], Ni: [2, 3], Pb: [2, 4], Sn: [2, 4], Hg: [1, 2], Mn: [2, 3, 4, 6, 7], Cr: [2, 3, 6], C: [2, 4], N: [1, 2, 3, 4, 5], P: [3, 5], S: [2, 4, 6], Cl: [1, 3, 5, 7], Br: [1, 3, 5, 7], I: [1, 3, 5, 7], Xe: [2, 4, 6] };
const multi = el => (OX_POS[el] || []).length > 1;
const ADJ_MET = { Fe: { 2: 'ferroso', 3: 'férrico' }, Cu: { 1: 'cuproso', 2: 'cúprico' }, Co: { 2: 'cobaltoso', 3: 'cobáltico' }, Ni: { 2: 'niqueloso', 3: 'niquélico' }, Pb: { 2: 'plumboso', 4: 'plúmbico' }, Sn: { 2: 'estannoso', 4: 'estánnico' }, Hg: { 1: 'mercurioso', 2: 'mercúrico' }, Mn: { 2: 'manganoso', 3: 'mangánico' }, Cr: { 2: 'cromoso', 3: 'crómico' } };
const ADJ_AC = { C: { 2: 'carbonoso', 4: 'carbónico' }, N: { 1: 'hiponitroso', 3: 'nitroso', 5: 'nítrico' }, S: { 2: 'hiposulfuroso', 4: 'sulfuroso', 6: 'sulfúrico' }, P: { 3: 'fosforoso', 5: 'fosfórico' }, Cl: { 1: 'hipocloroso', 3: 'cloroso', 5: 'clórico', 7: 'perclórico' }, Br: { 1: 'hipobromoso', 3: 'bromoso', 5: 'brómico', 7: 'perbrómico' }, I: { 1: 'hipoyodoso', 3: 'yodoso', 5: 'yódico', 7: 'peryódico' }, Si: { 4: 'silícico' }, Mn: { 6: 'mangánico', 7: 'permangánico' }, Cr: { 6: 'crómico' } };
const URO = { F: 'fluoruro', Cl: 'cloruro', Br: 'bromuro', I: 'yoduro', S: 'sulfuro', N: 'nitruro', P: 'fosfuro', H: 'hidruro', O: 'óxido' };
const CARGA_NEG = { F: 1, Cl: 1, Br: 1, I: 1, S: 2, O: 2, N: 3, P: 3, H: 1 };
const HIDRICO = { F: 'fluorhídrico', Cl: 'clorhídrico', Br: 'bromhídrico', I: 'yodhídrico', S: 'sulfhídrico' };
const RAIZ_ATO = { C: 'carbonato', N: 'nitrato', S: 'sulfato', P: 'fosfato', Cl: 'clorato', Br: 'bromato', I: 'yodato', Mn: 'manganato', Cr: 'cromato' };
const PREF = ['', 'mono', 'di', 'tri', 'tetra', 'penta', 'hexa', 'hepta'];
const ROM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
const EN_CHANG = { H: 2.1, Li: 1.0, Be: 1.5, B: 2.0, C: 2.5, N: 3.0, O: 3.5, F: 4.0, Na: 0.9, Mg: 1.2, Al: 1.5, Si: 1.8, P: 2.1, S: 2.5, Cl: 3.0, K: 0.8, Ca: 1.0, Cr: 1.6, Mn: 1.5, Fe: 1.8, Co: 1.9, Ni: 1.9, Cu: 1.9, Zn: 1.6, Br: 2.8, Sr: 1.0, Ag: 1.9, Sn: 1.8, I: 2.5, Ba: 0.9, Hg: 1.9, Pb: 1.8, Xe: 2.6 };
const VALENCIA = { H: 1, He: 2, Li: 1, Be: 2, B: 3, C: 4, N: 5, O: 6, F: 7, Ne: 8, Na: 1, Mg: 2, Al: 3, Si: 4, P: 5, S: 6, Cl: 7, Ar: 8, Br: 7, I: 7, Xe: 8 };
const FIJO_OX = { F: -1, Li: 1, Na: 1, K: 1, Ag: 1, Be: 2, Mg: 2, Ca: 2, Sr: 2, Ba: 2, Zn: 2, Al: 3 };
const NEG_TIPICO = { F: -1, Cl: -1, Br: -1, I: -1, O: -2, S: -2, N: -3, P: -3, C: -4, Si: -4, H: -1 };

const sinTilde = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const norm = s => sinTilde(String(s).toLowerCase()).replace(/\s+/g, ' ').trim();
function conPref(n, palabra, mono) {
  if (n === 1) return mono ? (palabra[0] === 'ó' ? 'mon' + palabra : 'mono' + palabra) : palabra;
  const p = PREF[n];
  if (!p) throw new Error('sin prefijo para ' + n);
  return palabra[0] === 'ó' && /[ao]$/.test(p) ? p.slice(0, -1) + palabra : p + palabra;
}
// sulfúrico → sulfato y fosfórico → fosfato (la sal pierde la sílaba -ur- / -or- del ácido)
const atoIto = adj => sinTilde(adj).replace(/ico$/, 'ato').replace(/oso$/, 'ito').replace('sulfur', 'sulf').replace('fosfor', 'fosf');

/* Cantidades de cada ion en la fórmula: única solución entera de Σ n_i·comp(ion_i) (+ hidrato) = comp(compuesto). */
function cantidades(id, iones) {
  const P = parse(id), Ps = iones.map(parse);
  const objetivo = Object.assign({}, P.comp);
  const sols = [];
  const n = new Array(iones.length).fill(1);
  const prueba = k => {
    if (k === iones.length) {
      const suma = {};
      Ps.forEach((p, i) => { for (const el in p.comp) suma[el] = (suma[el] || 0) + p.comp[el] * n[i]; });
      const ks = new Set([...Object.keys(suma), ...Object.keys(objetivo)]);
      for (const el of ks) if ((suma[el] || 0) !== (objetivo[el] || 0)) return;
      sols.push(n.slice());
      return;
    }
    for (let v = 1; v <= 8; v++) { n[k] = v; prueba(k + 1); }
  };
  prueba(0);
  return sols;
}

/* ─────────────────────────────── Oráculo de nombres ─────────────────────────────── */
function oraculoIon(id, I) {
  const P = parse(id), els = Object.keys(P.comp);
  const fijos = { 'H^+': 1, 'NH4^+': 1, 'H3O^+': 1, 'OH^-': 1, 'O2^2-': 1, 'CN^-': 1, 'N3^-': 1, 'CH3COO^-': 1 };
  if (fijos[id]) return null;
  if (P.carga > 0 && els.length === 1 && P.comp[els[0]] === 1) {
    const M = els[0], q = P.carga;
    const adj = multi(M) ? (ADJ_MET[M] && ADJ_MET[M][q]) : NOMBRE[M];
    return { stock: 'ion ' + NOMBRE[M] + (multi(M) ? '(' + ROM[q] + ')' : ''), trad: adj ? 'ion ' + adj : null };
  }
  if (P.carga < 0 && els.length === 1) return { comun: URO[els[0]] };
  // oxoanión (con o sin hidrógeno)
  const X = els.filter(e => e !== 'O' && e !== 'H');
  if (X.length !== 1 || !P.comp.O) throw new Error('anión no previsto por el oráculo');
  const x = X[0], nX = P.comp[x], nO = P.comp.O, nH = P.comp.H || 0;
  const ox = (P.carga + 2 * nO - nH) / nX;
  const adj = ADJ_AC[x] && ADJ_AC[x][ox];
  if (!adj) throw new Error('sin adjetivo para ' + x + ' ' + ox);
  const hp = ['', 'hidrogeno', 'dihidrogeno'][nH];
  const base = (nX === 2 ? 'di' : '') + atoIto(adj);
  const o = { comun: hp + base, sis: hp + (nO === 1 ? 'oxo' : PREF[nO] + 'oxo') + (nX === 2 ? 'di' : '') + RAIZ_ATO[x] + '(' + ROM[ox] + ')' };
  if (nH) o.trad = (nH + Math.abs(P.carga) === 2) ? 'bi' + base : base + (nH === 1 ? ' ácido' : ' diácido');
  return o;
}

function oraculoCompuesto(id, c, ION) {
  const P = parse(id), els = Object.keys(P.comp);
  const nul = { sis: null, stock: null, trad: null };
  if (c.iones) {
    const sols = cantidades(id, c.iones);
    if (sols.length !== 1) throw new Error('cantidades de iones no determinadas');
    const n = sols[0];
    const cat = [], an = [];
    c.iones.forEach((ii, k) => (ION[ii].carga > 0 ? cat : an).push({ id: ii, I: ION[ii], n: n[k], p: parse(ii) }));
    const nomCat = x => x.id === 'NH4^+' ? 'amonio' : (() => { const M = Object.keys(x.p.comp)[0]; return NOMBRE[M] + (multi(M) ? '(' + ROM[x.I.carga] + ')' : ''); })();
    const deCat = x => {
      if (x.id === 'NH4^+') return ' de amonio';
      const M = Object.keys(x.p.comp)[0];
      if (!multi(M)) return ' de ' + NOMBRE[M];
      const a = ADJ_MET[M] && ADJ_MET[M][x.I.carga];
      return a ? ' ' + a : null;
    };
    let o;
    if (c.clase === 'sal-basica') {
      const X = an.find(a => a.id !== 'OH^-');
      o = { sis: 'hidroxi' + (X.I.nombres.sis || X.I.nombres.comun) + ' de ' + nomCat(cat[0]),
            stock: 'hidroxi' + X.I.nombres.comun + ' de ' + nomCat(cat[0]),
            trad: deCat(cat[0]) ? X.I.nombres.comun + ' básico' + deCat(cat[0]) : null };
    } else if (c.clase === 'sal-doble') {
      const A = an[0], lista = cat.map(nomCat).join(' y ');
      o = { sis: A.I.nombres.sis ? A.I.nombres.sis + ' de ' + lista : null, stock: A.I.nombres.comun + ' de ' + lista, trad: A.I.nombres.comun + ' doble de ' + lista };
    } else {
      if (cat.length !== 1 || an.length !== 1) throw new Error('combinación de iones no prevista');
      const C = cat[0], A = an[0], d = deCat(C);
      const binario = !A.I.poli || A.id === 'O2^2-' || A.id === 'OH^-';
      let sis;
      if (A.id === 'O2^2-') sis = conPref(P.comp.O, 'óxido', true) + ' de ' + conPref(C.n, nomCatSinStock(C), false);
      else if (binario) sis = conPref(A.n, A.I.nombres.comun, A.I.nombres.comun === 'óxido') + ' de ' + conPref(C.n, nomCatSinStock(C), false);
      else sis = A.I.nombres.sis ? A.I.nombres.sis + ' de ' + nomCat(C) : null;
      o = { sis, stock: A.I.nombres.comun + ' de ' + nomCat(C), trad: d ? (A.I.nombres.trad || A.I.nombres.comun) + d : null };
    }
    if (P.hidrato) { const suf = ' ' + PREF[P.hidrato.n] + 'hidratado'; for (const k in o) if (o[k]) o[k] += suf; }
    return o;
  }
  if (c.clase === 'elemento') return Object.assign({}, nul);
  if (id === 'H2O') return Object.assign({}, nul, { comun: 'agua' });
  if (id === 'HCN') return Object.assign({}, nul, { sis: 'cianuro de hidrógeno', ac: 'ácido cianhídrico' });
  if (c.clase === 'oxacido') {
    const A = Object.keys(ION).filter(k => ION[k].acido === id && !parse(k).comp.H);
    if (A.length !== 1) throw new Error('el oxácido no tiene un único anión de referencia');
    const pa = parse(A[0]), nH = P.comp.H;
    if (nH !== -pa.carga) throw new Error('el número de H no coincide con la carga del anión');
    const suma = Object.assign({ H: nH }, pa.comp);
    for (const el of new Set([...Object.keys(suma), ...Object.keys(P.comp)])) if ((suma[el] || 0) !== (P.comp[el] || 0)) throw new Error('fórmula del ácido distinta de anión + hidrógenos');
    const x = Object.keys(pa.comp).find(e => e !== 'O'), ox = (pa.carga + 2 * pa.comp.O) / pa.comp[x];
    return { sis: ION[A[0]].nombres.sis + ' de hidrógeno', stock: null, trad: 'ácido ' + ADJ_AC[x][ox] };
  }
  if (c.clase === 'hidracido') {
    const X = els.find(e => e !== 'H');
    return { sis: URO[X] + ' de ' + conPref(P.comp.H, 'hidrógeno', false), stock: null, trad: null, ac: 'ácido ' + HIDRICO[X] };
  }
  if (c.clase === 'hidruro-no-metalico') {
    const X = els.find(e => e !== 'H');
    return { sis: conPref(P.comp.H, 'hidruro', false) + ' de ' + NOMBRE[X], stock: null, trad: null };
  }
  if (id === 'H2O2') return { sis: 'dióxido de dihidrógeno', stock: 'peróxido de hidrógeno', trad: 'peróxido de hidrógeno' };
  if (els.length === 2 && !P.comp.H && P.carga === 0) {
    const [A, B] = els, nA = P.comp[A], nB = P.comp[B];
    const ox = nB * CARGA_NEG[B] / nA;
    if (!Number.isInteger(ox)) throw new Error('estado de oxidación no entero');
    const adj = c.clase === 'oxido-acido' && ADJ_AC[A] && ADJ_AC[A][ox];
    return { sis: conPref(nB, URO[B], B === 'O') + ' de ' + conPref(nA, NOMBRE[A], false),
             stock: URO[B] + ' de ' + NOMBRE[A] + (multi(A) ? '(' + ROM[ox] + ')' : ''),
             trad: adj ? 'anhídrido ' + adj : null };
  }
  return Object.assign({}, nul);   // moleculares con nombre común
}
function nomCatSinStock(x) { return x.id === 'NH4^+' ? 'amonio' : NOMBRE[Object.keys(x.p.comp)[0]]; }

/* ─────────────────────────────── Números de oxidación (para 'redox') ─────────────────────────────── */
function oxNeutro(comp, q, peroxido) {
  const ox = {}, els = Object.keys(comp);
  let resto = q;
  const fija = (el, v) => { ox[el] = v; resto -= v * comp[el]; };
  const hayMetal = els.some(e => FIJO_OX[e] > 0);
  for (const el of els) {
    if (el === 'O' && els.length > 1) fija(el, peroxido ? -1 : -2);
    else if (el === 'H' && els.length > 1) fija(el, hayMetal ? -1 : 1);
    else if (FIJO_OX[el] != null && els.length > 1) fija(el, FIJO_OX[el]);
  }
  let libres = els.filter(e => ox[e] == null);
  while (libres.length > 1) {
    libres.sort((a, b) => (EN_CHANG[b] || 0) - (EN_CHANG[a] || 0));
    if (NEG_TIPICO[libres[0]] == null) throw new Error('no se puede asignar el número de oxidación');
    fija(libres[0], NEG_TIPICO[libres[0]]);
    libres = libres.slice(1);
  }
  if (libres.length === 1) ox[libres[0]] = resto / comp[libres[0]];
  return ox;
}
function oxEspecie(id, CMP, ION) {
  const out = [];   // [el, ox]
  const agregar = o => { for (const el in o) out.push([el, Math.round(o[el] * 1e6) / 1e6]); };
  const c = CMP[id];
  const P = parse(id);
  if (c && c.iones) {
    for (const ii of c.iones) { const p = parse(ii); agregar(Object.keys(p.comp).length === 1 ? { [Object.keys(p.comp)[0]]: p.carga / p.comp[Object.keys(p.comp)[0]] } : oxNeutro(p.comp, p.carga, false)); }
    if (P.hidrato) agregar({ H: 1, O: -2 });
  } else if (Object.keys(P.comp).length === 1) agregar({ [Object.keys(P.comp)[0]]: P.carga / P.comp[Object.keys(P.comp)[0]] });
  else agregar(oxNeutro(P.comp, P.carga, c && c.clase === 'peroxido'));
  return out;
}

/* ─────────────────────────────── Álgebra exacta (BigInt) para el balanceo ─────────────────────────────── */
const gcdB = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
const fr = (n, d = 1n) => { if (d < 0n) { n = -n; d = -d; } const g = gcdB(n, d) || 1n; return [n / g, d / g]; };
const fsub = (a, b) => fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]);
const fmul = (a, b) => fr(a[0] * b[0], a[1] * b[1]);
const fdiv = (a, b) => fr(a[0] * b[1], a[1] * b[0]);
/* Núcleo de la matriz (filas = elementos + carga, columnas = especies; productos con signo −). */
function nucleo(especies, nReact) {
  const filas = {};
  especies.forEach((id, j) => {
    const p = parse(id), s = j < nReact ? 1 : -1;
    for (const el in p.total) { filas[el] = filas[el] || new Array(especies.length).fill(0); filas[el][j] += s * p.total[el]; }
    filas['carga'] = filas['carga'] || new Array(especies.length).fill(0); filas['carga'][j] += s * p.carga;
  });
  const M = Object.values(filas).map(f => f.map(v => fr(BigInt(v))));
  const nc = especies.length, piv = [];
  let r = 0;
  for (let c = 0; c < nc && r < M.length; c++) {
    let k = r; while (k < M.length && M[k][c][0] === 0n) k++;
    if (k === M.length) continue;
    [M[r], M[k]] = [M[k], M[r]];
    const pv = M[r][c];
    M[r] = M[r].map(v => fdiv(v, pv));
    for (let i = 0; i < M.length; i++) if (i !== r && M[i][c][0] !== 0n) { const f = M[i][c]; M[i] = M[i].map((v, j) => fsub(v, fmul(f, M[r][j]))); }
    piv.push(c); r++;
  }
  const libres = [...Array(nc).keys()].filter(c => !piv.includes(c));
  if (libres.length !== 1) return { dim: libres.length, v: null };
  const L = libres[0], v = new Array(nc).fill(fr(0n));
  v[L] = fr(1n);
  piv.forEach((c, i) => { v[c] = fr(-M[i][L][0], M[i][L][1]); });
  let mcm = 1n; v.forEach(x => { mcm = mcm * x[1] / gcdB(mcm, x[1]); });
  let ent = v.map(x => x[0] * (mcm / x[1]));
  const g = ent.reduce((a, b) => gcdB(a, b), 0n) || 1n;
  ent = ent.map(x => x / g);
  if (ent.some(x => x < 0n)) ent = ent.map(x => -x);
  return { dim: 1, v: ent.map(Number) };
}

/* ─────────────────────────────── Geometría RPECV ─────────────────────────────── */
const GEO = {
  AX1: ['lineal'], AX2: ['lineal'], AX2E: ['angular'], AX2E2: ['angular'], AX2E3: ['lineal'],
  AX3: ['trigonal plana'], AX3E: ['piramidal trigonal', 'trigonal piramidal', 'piramide trigonal'], AX3E2: ['forma de t', 'en forma de t'],
  AX4: ['tetraedrica'], AX4E: ['balancin', 'sube y baja', 'tetraedro irregular', 'tetraedrica irregular'], AX4E2: ['plana cuadrada', 'cuadrada plana'],
  AX5: ['bipiramidal trigonal', 'bipiramide trigonal', 'trigonal bipiramidal'], AX5E: ['piramidal cuadrada', 'piramide cuadrada', 'cuadrada piramidal'], AX6: ['octaedrica']
};
const GELEC = { 2: ['lineal'], 3: ['trigonal plana'], 4: ['tetraedrica'], 5: ['bipiramidal trigonal', 'bipiramide trigonal', 'trigonal bipiramidal'], 6: ['octaedrica'] };
const SIMETRICA = new Set(['AX2', 'AX3', 'AX4', 'AX5', 'AX6', 'AX2E3', 'AX4E2']);
const normAxe = s => String(s).replace(/E1$/, 'E');

/* ═══════════════════════════════════════ Pruebas ═══════════════════════════════════════ */
module.exports = (ctx, t) => {
  const W = ctx.W;
  const CAT = () => W.RQUI_CAT || {};
  const ION = () => CAT().iones || {};
  const CMP = () => CAT().compuestos || {};
  const necesitaEspecies = () => t.necesita('RQUI_CAT.iones', 'RQUI_CAT.compuestos');
  const raiz = ctx.raiz || path.resolve(__dirname, '..');
  const fuente = f => { try { return fs.readFileSync(ruta(raiz, f), 'utf8'); } catch (e) { return null; } };
  const existe = id => !!(CMP()[id] || ION()[id]);

  t('catálogo · lista cerrada del Anexo A (iones y compuestos)', () => {
    necesitaEspecies();
    const ionesA = [...ANEXO.cationes, ...ANEXO.anionesMono, ...ANEXO.anionesPoli, ...AMPLIACION_IONES];
    const cmpA = [...ANEXO.sustancias, ...ANEXO.oxBas, ...ANEXO.oxAc, ...ANEXO.perox, ...ANEXO.hidruros, ...ANEXO.hidracidos, ...ANEXO.salesBin,
      ...ANEXO.hidroxidos, ...ANEXO.oxacidos, ...ANEXO.oxisales, ...ANEXO.cuaternarias, ...ANEXO.moleculares, ...ANEXO.moleculasExtra];
    ionesA.forEach(id => t.suave(ION()[id], 'falta el ion ' + id));
    cmpA.forEach(id => t.suave(CMP()[id], 'falta el compuesto ' + id));
    const sa = new Set(ionesA), sc = new Set(cmpA);
    Object.keys(ION()).forEach(id => t.suave(sa.has(id), 'ion fuera del Anexo A: ' + id));
    Object.keys(CMP()).forEach(id => t.suave(sc.has(id), 'compuesto fuera del Anexo A: ' + id));
    t.info(Object.keys(ION()).length + ' iones, ' + Object.keys(CMP()).length + ' compuestos (ampliación de iones: ' + AMPLIACION_IONES.join(', ') + ')');
  });

  t('catálogo · lista cerrada del Anexo A (elementos, masas, moléculas, reacciones)', () => {
    t.necesita('RQUI_CAT.elementos', 'RQUI_CAT.masas');
    const E = CAT().elementos, M = CAT().masas;
    for (const el in ANEXO.masas) { t.suave(E[el], 'falta el elemento ' + el); t.suave(M[el] === ANEXO.masas[el], 'masa de ' + el + ': ' + M[el] + ' (Anexo: ' + ANEXO.masas[el] + ')'); }
    Object.keys(E).forEach(el => t.suave(ANEXO.masas[el] != null, 'elemento fuera del Anexo A: ' + el));
    Object.keys(M).forEach(el => t.suave(ANEXO.masas[el] != null, 'masa fuera del Anexo A: ' + el));
    if (CAT().moleculas) {
      const L = new Set(ANEXO.lewis);
      ANEXO.lewis.forEach(id => t.suave(CAT().moleculas[id], 'falta la molécula ' + id));
      Object.keys(CAT().moleculas).forEach(id => t.suave(L.has(id), 'molécula fuera del Anexo A: ' + id));
      ANEXO.lewisAmbiguo.forEach(id => t.suave(!CAT().moleculas[id] || CAT().moleculas[id].ambiguo === true, id + ' debe tener ambiguo: true'));
    } else t.info('qui-cat-moleculas.js aún no está: se omite su lista');
    if (CAT().reacciones) {
      const R = anexoReacciones();
      Object.keys(R).forEach(id => t.suave(CAT().reacciones[id], 'falta la reacción ' + id));
      Object.keys(CAT().reacciones).forEach(id => t.suave(R[id], 'reacción fuera del Anexo A: ' + id));
    } else t.info('qui-cat-reacciones.js aún no está: se omite su lista');
  });

  t('catálogo · sin claves duplicadas en el código fuente', () => {
    const revisar = (archivo, obj, nombreObj, valor) => {
      const src = fuente(archivo);
      if (!src || !obj) { t.info('no está ' + archivo + ' (' + nombreObj + ')'); return; }
      for (const k of Object.keys(obj)) {
        const esc = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const re = new RegExp('(^|[\\s,{])([\'"]?)' + esc + '\\2\\s*:\\s*' + valor, 'g');
        const n = (src.match(re) || []).length;
        t.suave(n === 1, archivo + ': la clave ' + k + ' de ' + nombreObj + ' aparece ' + n + ' veces');
      }
    };
    revisar('qui-cat-especies.js', CAT().iones, 'iones', '\\{');
    revisar('qui-cat-especies.js', CAT().compuestos, 'compuestos', '\\{');
    revisar('qui-cat-elementos.js', CAT().elementos, 'elementos', '\\{');
    revisar('qui-cat-elementos.js', CAT().masas, 'masas', '\\d');
    revisar('qui-cat-moleculas.js', CAT().moleculas, 'moleculas', '\\{');
    revisar('qui-cat-reacciones.js', CAT().reacciones, 'reacciones', '\\{');
  });

  t('catálogo · ninguna especie repetida con dos ids; iones y compuestos disjuntos', () => {
    necesitaEspecies();
    const vistos = {};
    for (const [tipo, obj] of [['ion', ION()], ['compuesto', CMP()]]) {
      for (const id in obj) {
        let f; try { f = firma(parse(id)); } catch (e) { continue; }   // lo reporta la prueba de parseo
        t.suave(!vistos[f], 'la misma especie con dos ids: ' + id + ' y ' + vistos[f]);
        vistos[f] = vistos[f] || id;
      }
    }
    Object.keys(ION()).forEach(id => t.suave(!CMP()[id], id + ' está a la vez en iones y en compuestos'));
  });

  t('catálogo · cada especie parsea y sus elementos tienen masa', () => {
    necesitaEspecies();
    const M = CAT().masas;
    const ids = [...Object.keys(ION()), ...Object.keys(CMP()), ...Object.keys(CAT().moleculas || {})];
    for (const id of ids) {
      try {
        const p = parse(id);
        if (M) for (const el in p.total) t.suave(M[el] != null, id + ': el elemento ' + el + ' no tiene masa en RQUI_CAT.masas');
      } catch (e) { t.suave(false, id + ': no parsea (' + e.message + ')'); }
    }
  });

  t('catálogo · cada id se escribe con \\ce{} (KaTeX + mhchem)', () => {
    necesitaEspecies();
    if (!ctx.mhchem) t.pendiente('falta katex-mhchem.min.js');
    const ids = [...Object.keys(ION()), ...Object.keys(CMP())];
    for (const id of ids) {
      const tex = W.RQUI && W.RQUI.ce ? W.RQUI.ce(id) : '\\ce{' + id + '}';
      try { ctx.katex(tex); } catch (e) { t.suave(false, id + ': ' + tex + ' no renderiza (' + e.message + ')'); }
    }
  });

  t('catálogo · RQUI.parse y RQUI.masaMolar coinciden con la fórmula', () => {
    necesitaEspecies(); t.necesita('RQUI.parse', 'RQUI.masaMolar', 'RQUI_CAT.masas');
    const M = CAT().masas;
    for (const id of [...Object.keys(ION()), ...Object.keys(CMP())]) {
      const p = parse(id);
      let r; try { r = W.RQUI.parse(id); } catch (e) { t.suave(false, 'RQUI.parse(' + id + ') lanza: ' + e.message); continue; }
      const igualComp = (a, b) => JSON.stringify(Object.entries(a).sort()) === JSON.stringify(Object.entries(b).sort());
      t.suave(r && r.comp && (igualComp(r.comp, p.comp) || (p.hidrato && igualComp(r.comp, p.total))), 'RQUI.parse(' + id + ').comp = ' + JSON.stringify(r && r.comp));
      t.suave(r && r.carga === p.carga, 'RQUI.parse(' + id + ').carga = ' + (r && r.carga));
      let suma = 0; for (const el in p.total) suma += M[el] * p.total[el];
      suma = Math.round(suma * 10) / 10;
      let mm; try { mm = W.RQUI.masaMolar(id); } catch (e) { t.suave(false, 'RQUI.masaMolar(' + id + ') lanza: ' + e.message); continue; }
      t.suave(Math.abs(mm - suma) < 0.051, 'masa molar de ' + id + ': ' + mm + ' (suma: ' + suma + ')');
    }
  });

  t('catálogo · iones: carga, tipo, poliatómico y ácido de referencia', () => {
    necesitaEspecies();
    for (const id in ION()) {
      const I = ION()[id];
      let p; try { p = parse(id); } catch (e) { continue; }
      t.suave(Number.isInteger(I.carga) && I.carga !== 0, id + ': carga inválida');
      t.suave(I.carga === p.carga, id + ': carga ' + I.carga + ' distinta de la del id (' + p.carga + ')');
      t.suave(I.tipo === (I.carga > 0 ? 'cation' : 'anion'), id + ': tipo incoherente con la carga');
      const atomos = Object.values(p.comp).reduce((a, b) => a + b, 0);
      t.suave(!!I.poli === (atomos > 1), id + ': poli debe ser ' + (atomos > 1));
      t.suave(I.nombres && Object.values(I.nombres).some(Boolean), id + ': sin nombres');
      if (I.acido) {
        t.suave(CMP()[I.acido], id + ': su ácido ' + I.acido + ' no está en el catálogo');
        if (CMP()[I.acido]) { const pa = parse(I.acido); for (const el in p.comp) if (el !== 'H') t.suave(pa.comp[el] === p.comp[el], id + ': no proviene de ' + I.acido); }
      }
    }
  });

  t('catálogo · compuestos: clase, estado, enlace e iones existentes', () => {
    necesitaEspecies();
    const CLASES = new Set(['elemento', 'oxido-basico', 'oxido-acido', 'oxido-neutro', 'peroxido', 'hidruro-metalico', 'hidruro-no-metalico', 'hidracido', 'sal-binaria', 'hidroxido', 'oxacido', 'oxisal', 'sal-acida', 'sal-basica', 'sal-doble', 'molecular', 'combustible']);
    for (const id in CMP()) {
      const c = CMP()[id];
      let p; try { p = parse(id); } catch (e) { continue; }
      t.suave(CLASES.has(c.clase), id + ': clase desconocida ' + c.clase);
      t.suave(p.carga === 0, id + ': un compuesto no puede tener carga');
      t.suave([null, 's', 'l', 'g', 'ac'].includes(c.estado), id + ': estado inválido ' + c.estado);
      t.suave(c.estado !== null || c.noAislado || c.clase === 'elemento', id + ': estado null sin noAislado');
      t.suave([null, 'ionico', 'covalente', 'metalico'].includes(c.enlace), id + ': enlace inválido ' + c.enlace);
      t.suave(c.nombres && 'sis' in c.nombres && 'stock' in c.nombres && 'trad' in c.nombres, id + ': nombres debe traer sis, stock y trad (null si no se usa)');
      t.suave(c.nombres && Object.values(c.nombres).some(Boolean), id + ': sin ningún nombre');
      const ionicaPorClase = ['oxido-basico', 'hidruro-metalico', 'sal-binaria', 'hidroxido', 'oxisal', 'sal-acida', 'sal-basica', 'sal-doble'].includes(c.clase);
      t.suave(!ionicaPorClase || Array.isArray(c.iones), id + ': su clase exige la lista de iones');
      if (c.enlace === 'ionico') t.suave(Array.isArray(c.iones), id + ': iónico sin iones');
      if (c.iones) c.iones.forEach(ii => t.suave(ION()[ii], id + ': el ion ' + ii + ' no está en el catálogo'));
      if (c.clase === 'elemento') t.suave(Object.keys(p.comp).length === 1, id + ': un elemento tiene un solo símbolo');
    }
  });

  t('catálogo · neutralidad de los compuestos iónicos (Σ carga × subíndice = 0)', () => {
    necesitaEspecies();
    let n = 0;
    for (const id in CMP()) {
      const c = CMP()[id];
      if (!c.iones || c.iones.some(ii => !ION()[ii])) continue;
      let sols; try { sols = cantidades(id, c.iones); } catch (e) { t.suave(false, id + ': ' + e.message); continue; }
      if (!t.suave(sols.length === 1, id + ': la fórmula no se descompone de forma única en ' + c.iones.join(' + ') + ' (' + sols.length + ' soluciones)')) continue;
      const q = c.iones.reduce((s, ii, k) => s + ION()[ii].carga * sols[0][k], 0);
      t.suave(q === 0, id + ': no es neutro (carga total ' + q + ' con ' + c.iones.map((ii, k) => sols[0][k] + '×' + ii).join(' + ') + ')');
      const cat = c.iones.filter(ii => ION()[ii].carga > 0), an = c.iones.filter(ii => ION()[ii].carga < 0);
      t.suave(cat.length >= 1 && an.length >= 1, id + ': necesita al menos un catión y un anión');
      t.suave(c.iones.indexOf(an[0]) > c.iones.indexOf(cat[cat.length - 1]), id + ': los cationes van antes que los aniones');
      n++;
    }
    t.info(n + ' compuestos iónicos neutros');
  });

  t('catálogo · referencias: toda especie de compuestos, reacciones y moléculas existe', () => {
    necesitaEspecies();
    const R = CAT().reacciones || {}, Mo = CAT().moleculas || {};
    for (const rid in R) {
      const rx = R[rid];
      [...(rx.r || []), ...(rx.p || [])].forEach(e => t.suave(existe(e[0]), 'reacción ' + rid + ': ' + e[0] + ' no está en el catálogo'));
      if (rx.redox) for (const k of ['oxida', 'reduce']) if (rx.redox[k] && rx.redox[k].sp) t.suave(existe(rx.redox[k].sp), 'reacción ' + rid + ': redox.' + k + '.sp ' + rx.redox[k].sp + ' no existe');
    }
    for (const mid in Mo) t.suave(existe(mid), 'molécula ' + mid + ': no está en compuestos ni en iones');
    if (!CAT().reacciones) t.info('qui-cat-reacciones.js aún no está');
    if (!CAT().moleculas) t.info('qui-cat-moleculas.js aún no está');
  });

  t('catálogo · nombres = reglas de la cabecera (oráculo local, 3 sistemas)', () => {
    necesitaEspecies();
    const cmp = (quien, esperado, real) => {
      for (const k in esperado) {
        if (k === 'comun' && !(k in real)) continue;
        t.suave(esperado[k] === (real[k] === undefined ? null : real[k]), quien + ' [' + k + ']: esperado ' + JSON.stringify(esperado[k]) + ', catálogo ' + JSON.stringify(real[k]));
      }
    };
    let n = 0;
    for (const id in ION()) {
      try { const o = oraculoIon(id, ION()[id]); if (o) { cmp(id, o, ION()[id].nombres); n++; } } catch (e) { t.suave(false, id + ': ' + e.message); }
    }
    for (const id in CMP()) {
      const c = CMP()[id];
      if (c.iones && c.iones.some(ii => !ION()[ii])) continue;
      try { cmp(id, oraculoCompuesto(id, c, ION()), c.nombres); n++; } catch (e) { t.suave(false, id + ': ' + e.message); }
    }
    t.info(n + ' especies con nombres verificados por reglas');
  });

  t('catálogo · nombres bien escritos y sin ambigüedad (un nombre, una especie)', () => {
    necesitaEspecies();
    const dueno = {};
    const anotar = (id, nombre, esNombre) => {
      if (typeof nombre !== 'string' || !nombre) { t.suave(false, id + ': nombre vacío o no texto'); return; }
      t.suave(nombre === nombre.trim() && !/\s{2}/.test(nombre), id + ': espacios sobrantes en "' + nombre + '"');
      if (esNombre) {
        t.suave(!/[A-Z]/.test(nombre.replace(/\((?:I|II|III|IV|V|VI|VII)\)/g, '')), id + ': mayúsculas en "' + nombre + '"');
        t.suave(!/\d/.test(nombre) && !/[₀-₉²³¹]/.test(nombre), id + ': fórmula o número en el nombre "' + nombre + '"');
        t.suave(!/ \(/.test(nombre), id + ': espacio antes del número romano en "' + nombre + '"');
      }
      const k = norm(nombre);
      (dueno[k] = dueno[k] || new Set()).add(id);
    };
    for (const [obj] of [[ION()], [CMP()]]) for (const id in obj) {
      const e = obj[id];
      for (const k in (e.nombres || {})) if (e.nombres[k] != null) anotar(id, e.nombres[k], true);
      (e.alias || []).forEach(a => anotar(id, a, false));
      if (e.alias) t.suave(Array.isArray(e.alias), id + ': alias debe ser una lista');
    }
    for (const k in dueno) t.suave(dueno[k].size === 1, 'el nombre "' + k + '" corresponde a varias especies: ' + [...dueno[k]].join(', '));
  });

  t('catálogo · nombres = RQUI.nom.nombres (qui-nomen.js)', () => {
    necesitaEspecies(); t.necesita('RQUI.nom.nombres');
    for (const [obj] of [[ION()], [CMP()]]) for (const id in obj) {
      const e = obj[id];
      let r; try { r = W.RQUI.nom.nombres(id); } catch (err) { t.suave(false, 'RQUI.nom.nombres(' + id + ') lanza: ' + err.message); continue; }
      for (const k of ['sis', 'stock', 'trad', 'ac']) {
        if (!(k in e.nombres) && (r == null || r[k] == null)) continue;
        const esp = e.nombres[k] == null ? null : e.nombres[k], got = r && r[k] != null ? r[k] : null;
        t.suave(esp === got, id + ' [' + k + ']: catálogo ' + JSON.stringify(esp) + ', qui-nomen ' + JSON.stringify(got));
      }
    }
  });

  t('catálogo · coherencia con qui-cat-elementos.js (nombres, estados de oxidación, raíces, ΔEN)', () => {
    necesitaEspecies(); t.necesita('RQUI_CAT.elementos');
    const E = CAT().elementos;
    for (const el in NOMBRE) if (E[el]) t.suave(E[el].nombre === NOMBRE[el], el + ': nombre "' + E[el].nombre + '" en elementos y "' + NOMBRE[el] + '" en las especies');
    for (const el in OX_POS) if (E[el] && E[el].ox) {
      const pos = E[el].ox.filter(v => v > 0);
      t.suave(JSON.stringify(pos) === JSON.stringify(OX_POS[el]), el + ': estados positivos ' + JSON.stringify(pos) + ' en elementos y ' + JSON.stringify(OX_POS[el]) + ' en la regla de Stock');
    }
    for (const tabla of [ADJ_MET, ADJ_AC]) for (const el in tabla) {
      const r = E[el] && E[el].raices;
      if (!r) continue;
      const vals = Object.values(r);
      for (const ox in tabla[el]) {
        const adj = tabla[el][ox];
        const usado = JSON.stringify([ION(), CMP()]).includes(adj);
        if (usado) t.suave(vals.includes(adj), el + ': el adjetivo "' + adj + '" no está en sus raíces ' + JSON.stringify(r));
      }
    }
    for (const id in CMP()) {
      const c = CMP()[id];
      if (!c.iones || c.iones.length !== 2 || c.iones.some(ii => !ION()[ii] || ION()[ii].poli)) { t.suave(!c.enlaceDudoso || (c.iones && c.iones.every(ii => !ION()[ii] || !ION()[ii].poli)), id + ': enlaceDudoso solo aplica a binarios de iones monoatómicos'); continue; }
      const [a, b] = c.iones.map(ii => Object.keys(parse(ii).comp)[0]);
      if (E[a] == null || E[b] == null || E[a].en == null || E[b].en == null) continue;
      const d = Math.abs(E[a].en - E[b].en);
      t.suave(!!c.enlaceDudoso === (d < 2 - 1e-9), id + ': ΔEN = ' + d.toFixed(1) + ' → enlaceDudoso debe ser ' + (d < 2 - 1e-9));
    }
  });

  t('catálogo · moléculas: electrones, cargas formales, AXE, geometría, polaridad, FIM y octeto', () => {
    t.necesita('RQUI_CAT.moleculas');
    const Mo = CAT().moleculas;
    for (const id in Mo) {
      const m = Mo[id], q = `${id}`;
      let p; try { p = parse(id); } catch (e) { t.suave(false, q + ': no parsea'); continue; }
      const A = m.atomos || [], B = m.enlaces || [];
      t.suave((m.carga == null ? 0 : m.carga) === p.carga, q + ': carga distinta de la del id');
      const cuenta = {}; A.forEach(a => { cuenta[a.el] = (cuenta[a.el] || 0) + 1; });
      t.suave(JSON.stringify(Object.entries(cuenta).sort()) === JSON.stringify(Object.entries(p.comp).sort()), q + ': los átomos no coinciden con la fórmula');
      if (A.some(a => VALENCIA[a.el] == null)) { t.suave(false, q + ': elemento sin electrones de valencia conocidos'); continue; }
      const orden = A.map(() => 0);
      B.forEach(([i, j, o]) => { orden[i] += o; orden[j] += o; });
      const val = A.reduce((s, a) => s + VALENCIA[a.el], 0) - p.carga;
      const dib = 2 * B.reduce((s, b) => s + b[2], 0) + A.reduce((s, a) => s + 2 * a.libres + (a.impar || 0), 0);
      t.suave(val === dib, q + ': electrones de valencia ' + val + ' y dibujados ' + dib);
      const cf = A.map((a, i) => VALENCIA[a.el] - 2 * a.libres - (a.impar || 0) - orden[i]);
      t.suave(JSON.stringify(cf) === JSON.stringify(m.cf), q + ': cargas formales ' + JSON.stringify(m.cf) + ', calculadas ' + JSON.stringify(cf));
      (m.formas || []).forEach((f, k) => {
        const o2 = A.map(() => 0); f.enlaces.forEach(([i, j, o]) => { o2[i] += o; o2[j] += o; });
        const d2 = 2 * f.enlaces.reduce((s, b) => s + b[2], 0) + f.libres.reduce((s, l, i) => s + 2 * l + (A[i].impar || 0), 0);
        t.suave(d2 === val, q + ': forma resonante ' + k + ' con ' + d2 + ' electrones');
        const cf2 = A.map((a, i) => VALENCIA[a.el] - 2 * f.libres[i] - (a.impar || 0) - o2[i]);
        t.suave(JSON.stringify(cf2) === JSON.stringify(f.cf), q + ': cargas formales de la forma ' + k);
      });
      if (m.resonancia > 1) t.suave((m.formas || []).length === m.resonancia, q + ': resonancia ' + m.resonancia + ' pero ' + (m.formas || []).length + ' formas');
      // octeto
      if (!m.ambiguo) {
        const tot = val;
        let oct;
        if (tot % 2 === 1) oct = 'impar';
        else {
          const alrededor = A.map((a, i) => 2 * a.libres + 2 * orden[i]);
          const noH = A.map((a, i) => [a, alrededor[i]]).filter(([a]) => a.el !== 'H');
          oct = noH.some(([, e]) => e > 8) ? 'expandido' : noH.some(([, e]) => e < 8) ? 'incompleto' : 'cumple';
        }
        t.suave(m.octeto === oct, q + ': octeto "' + m.octeto + '", calculado "' + oct + '"');
      }
      // AXE de cada centro
      const centros = m.centros ? m.centros.map(c => ({ at: c.at, axe: c.axe, gMol: c.gMol, gElec: c.gElec })) : (m.central ? [{ at: 0, axe: m.axe, gMol: m.gMol, gElec: m.gElec }] : []);
      if (m.central) t.suave(A[0] && A[0].el === m.central, q + ': el átomo central debe ir primero');
      for (const c of centros) {
        const vec = B.filter(b => b[0] === c.at || b[1] === c.at).length;
        const E = A[c.at].libres + (A[c.at].impar ? 1 : 0);
        const axe = 'AX' + vec + (E ? 'E' + (E > 1 ? E : '') : '');
        t.suave(normAxe(c.axe) === axe, q + ' (átomo ' + c.at + '): AXE ' + c.axe + ', calculado ' + axe);
        if (GEO[axe]) t.suave(GEO[axe].includes(norm(c.gMol)), q + ': geometría molecular "' + c.gMol + '" no corresponde a ' + axe);
        if (c.gElec != null && GELEC[vec + E]) t.suave(GELEC[vec + E].includes(norm(c.gElec)), q + ': geometría electrónica "' + c.gElec + '" no corresponde a ' + (vec + E) + ' dominios');
      }
      if (!m.central && !m.centros) t.suave(A.length === 2 && norm(m.gMol) === 'lineal', q + ': sin centro solo se admiten diatómicas lineales');
      // polaridad y FIM (moléculas neutras)
      const hNOF = B.some(([i, j]) => (A[i].el === 'H' && 'NOF'.includes(A[j].el) && A[j].el.length === 1) || (A[j].el === 'H' && 'NOF'.includes(A[i].el) && A[i].el.length === 1));
      if (p.carga !== 0) { t.suave(m.polar == null, q + ': un ion no lleva polar'); continue; }
      let polar = null;
      if (!m.central && !m.centros) polar = A[0].el !== A[1].el;
      else if (m.central && !m.centros) {
        const term = B.map(([i, j]) => (i === 0 ? A[j].el : A[i].el));
        const axe = normAxe(m.axe);
        polar = !(SIMETRICA.has(axe) && term.every(e => e === term[0]));
      }
      if (polar !== null) t.suave(m.polar === polar, q + ': polar = ' + m.polar + ', por geometría y átomos terminales = ' + polar);
      const fim = new Set(m.fim || []);
      t.suave(fim.has('london'), q + ': toda sustancia molecular tiene fuerzas de London');
      t.suave(fim.has('dipolo') === (m.polar === true), q + ': "dipolo" debe estar si y solo si la molécula es polar');
      t.suave(fim.has('puente-h') === hNOF, q + ': "puente-h" debe estar si y solo si hay H unido a N, O o F');
    }
    t.info(Object.keys(Mo).length + ' moléculas recalculadas');
  });

  t('catálogo · reacciones: balance, mínimos, iguales al Anexo A y redox coherente', () => {
    necesitaEspecies(); t.necesita('RQUI_CAT.reacciones');
    const R = CAT().reacciones, AX = anexoReacciones();
    const TIPOS = new Set(['sintesis', 'descomposicion', 'desplazamiento-simple', 'doble-desplazamiento', 'combustion', 'neutralizacion', 'precipitacion', 'redox']);
    for (const rid in R) {
      const rx = R[rid], q = 'reacción ' + rid;
      const r = rx.r || [], pr = rx.p || [];
      const esp = [...r, ...pr].map(e => e[0]);
      if (esp.some(id => !existe(id))) continue;          // lo reporta la prueba de referencias
      [...r, ...pr].forEach(e => {
        t.suave(['s', 'l', 'g', 'ac'].includes(e[1]), q + ': estado inválido de ' + e[0]);
        t.suave(e[2] == null || e[2] === '^' || e[2] === 'v', q + ': marca inválida de ' + e[0]);
      });
      t.suave(Array.isArray(rx.coef) && rx.coef.length === esp.length && rx.coef.every(c => Number.isInteger(c) && c > 0), q + ': coef inválidos');
      (rx.tipo || []).forEach(x => t.suave(TIPOS.has(x), q + ': tipo desconocido ' + x));
      if (!Array.isArray(rx.coef) || rx.coef.length !== esp.length) continue;
      // balance de átomos y carga
      const bal = {};
      esp.forEach((id, j) => { const p = parse(id), s = j < r.length ? 1 : -1; for (const el in p.total) bal[el] = (bal[el] || 0) + s * rx.coef[j] * p.total[el]; bal['carga'] = (bal['carga'] || 0) + s * rx.coef[j] * p.carga; });
      Object.keys(bal).forEach(k => t.suave(bal[k] === 0, q + ': ' + k + ' no está balanceado (' + bal[k] + ')'));
      // mínimos y únicos
      const nu = nucleo(esp, r.length);
      if (nu.dim === 1) t.suave(JSON.stringify(nu.v) === JSON.stringify(rx.coef), q + ': coef ' + JSON.stringify(rx.coef) + ', mínimos ' + JSON.stringify(nu.v));
      else t.suave(false, q + ': el balanceo no es único (dimensión ' + nu.dim + ')');
      if (W.RQUI && W.RQUI.balancear) {
        try { const b = W.RQUI.balancear(r.map(e => e[0]), pr.map(e => e[0])); t.suave(JSON.stringify(b) === JSON.stringify(rx.coef), q + ': RQUI.balancear da ' + JSON.stringify(b)); }
        catch (e) { t.suave(false, q + ': RQUI.balancear lanza ' + e.message); }
      }
      // igual al Anexo A
      if (AX[rid]) {
        const mapa = (lado, coefs) => JSON.stringify(lado.map((e, k) => [e[0], coefs[k]]).sort());
        t.suave(mapa(r, rx.coef.slice(0, r.length)) === JSON.stringify(AX[rid].r.slice().sort()), q + ': reactivos distintos del Anexo A');
        t.suave(mapa(pr, rx.coef.slice(r.length)) === JSON.stringify(AX[rid].p.slice().sort()), q + ': productos distintos del Anexo A');
      }
      // redox ⇔ cambia algún número de oxidación
      let cambia;
      try {
        const lado = L => { const m = {}; L.forEach(e => oxEspecie(e[0], CMP(), ION()).forEach(([el, v]) => { (m[el] = m[el] || new Set()).add(v); })); return m; };
        const a = lado(r), b = lado(pr);
        cambia = Object.keys(a).some(el => JSON.stringify([...a[el]].sort()) !== JSON.stringify([...(b[el] || [])].sort()));
      } catch (e) { t.suave(false, q + ': números de oxidación: ' + e.message); continue; }
      const tipos = rx.tipo || [];
      t.suave(tipos.includes('redox') === cambia, q + ': "redox" ' + (cambia ? 'falta (cambia algún número de oxidación)' : 'sobra (no cambia ningún número de oxidación)'));
      if (tipos.includes('combustion')) t.suave(r.some(e => e[0] === 'O2') && pr.some(e => e[0] === 'CO2'), q + ': una combustión necesita O2 y produce CO2');
      if (tipos.includes('neutralizacion')) t.suave(pr.some(e => e[0] === 'H2O'), q + ': una neutralización produce agua');
      if (tipos.includes('precipitacion')) t.suave(pr.some(e => e[2] === 'v'), q + ': una precipitación marca el precipitado con v');
    }
    t.info(Object.keys(R).length + ' reacciones verificadas');
  });
};

// Para depurar a mano: node -e "console.log(require('./pruebas/qui-t-catalogo.js')._interno)"
module.exports._interno = { parse, oraculoIon, oraculoCompuesto, nucleo, oxEspecie, ANEXO };
