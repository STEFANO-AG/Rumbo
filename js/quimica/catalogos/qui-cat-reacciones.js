// qui-cat-reacciones.js — Catálogo curado de reacciones (RQUI_CAT.reacciones). T02d.
// Solo reacciones reales; especies del Anexo A del diseño. Archivo de datos puro (sin lógica, sin DOM).
//
// Formato de cada entrada:
//   r, p   : reactivos y productos, [id de especie, estado, marca opcional]
//            estado: 's' sólido, 'l' líquido, 'g' gas, 'ac' acuoso
//            marca : '^' gas que escapa, 'v' precipitado
//   coef   : coeficientes mínimos enteros, primero los de r y luego los de p (misma longitud que r + p)
//   tipo   : el PRIMER elemento es la clasificación principal entre sintesis, descomposicion, desplazamiento-simple,
//            doble-desplazamiento, combustion, neutralizacion; después van etiquetas secundarias
//            ('precipitacion', 'redox'). 'redox' está si y solo si cambia algún número de oxidación.
//   cond   : TeX para la flecha ->[cond] (o null)
//   rev    : (opcional) true si la reacción es un equilibrio (flecha reversible)
//   redox  : (opcional, solo si 'redox' en tipo y los números de oxidación son enteros) {
//              oxida:  { el, de, a, sp }  elemento que se oxida: de (inicial) -> a (final); sp = especie reactivo (agente reductor)
//              reduce: { el, de, a, sp }  elemento que se reduce; sp = especie reactivo (agente oxidante)
//              e: electrones transferidos en la ecuación balanceada tal como está escrita }
//            Se omite en nan3-d, c3h8-c, c4h10-c, c2h5oh-c y glucosa-c (número de oxidación promedio fraccionario o no único).
(function () {
  window.RQUI_CAT = window.RQUI_CAT || {};
  window.RQUI_CAT.reacciones = {

    // Síntesis
    'h2-o2': { r: [['H2', 'g'], ['O2', 'g']], p: [['H2O', 'l']], coef: [2, 1, 2], tipo: ['sintesis', 'redox'], cond: null,
      redox: { oxida: { el: 'H', de: 0, a: 1, sp: 'H2' }, reduce: { el: 'O', de: 0, a: -2, sp: 'O2' }, e: 4 } },
    'n2-h2': { r: [['N2', 'g'], ['H2', 'g']], p: [['NH3', 'g']], coef: [1, 3, 2], tipo: ['sintesis', 'redox'], cond: '\\text{catalizador}', rev: true,
      redox: { oxida: { el: 'H', de: 0, a: 1, sp: 'H2' }, reduce: { el: 'N', de: 0, a: -3, sp: 'N2' }, e: 6 } },
    'na-cl2': { r: [['Na', 's'], ['Cl2', 'g']], p: [['NaCl', 's']], coef: [2, 1, 2], tipo: ['sintesis', 'redox'], cond: null,
      redox: { oxida: { el: 'Na', de: 0, a: 1, sp: 'Na' }, reduce: { el: 'Cl', de: 0, a: -1, sp: 'Cl2' }, e: 2 } },
    'mg-o2': { r: [['Mg', 's'], ['O2', 'g']], p: [['MgO', 's']], coef: [2, 1, 2], tipo: ['sintesis', 'redox'], cond: '\\Delta',
      redox: { oxida: { el: 'Mg', de: 0, a: 2, sp: 'Mg' }, reduce: { el: 'O', de: 0, a: -2, sp: 'O2' }, e: 4 } },
    'fe-o2': { r: [['Fe', 's'], ['O2', 'g']], p: [['Fe2O3', 's']], coef: [4, 3, 2], tipo: ['sintesis', 'redox'], cond: null,
      redox: { oxida: { el: 'Fe', de: 0, a: 3, sp: 'Fe' }, reduce: { el: 'O', de: 0, a: -2, sp: 'O2' }, e: 12 } },
    'al-o2': { r: [['Al', 's'], ['O2', 'g']], p: [['Al2O3', 's']], coef: [4, 3, 2], tipo: ['sintesis', 'redox'], cond: '\\Delta',
      redox: { oxida: { el: 'Al', de: 0, a: 3, sp: 'Al' }, reduce: { el: 'O', de: 0, a: -2, sp: 'O2' }, e: 12 } },
    'ca-o2': { r: [['Ca', 's'], ['O2', 'g']], p: [['CaO', 's']], coef: [2, 1, 2], tipo: ['sintesis', 'redox'], cond: null,
      redox: { oxida: { el: 'Ca', de: 0, a: 2, sp: 'Ca' }, reduce: { el: 'O', de: 0, a: -2, sp: 'O2' }, e: 4 } },
    'cao-h2o': { r: [['CaO', 's'], ['H2O', 'l']], p: [['Ca(OH)2', 's']], coef: [1, 1, 1], tipo: ['sintesis'], cond: null },
    'na2o-h2o': { r: [['Na2O', 's'], ['H2O', 'l']], p: [['NaOH', 'ac']], coef: [1, 1, 2], tipo: ['sintesis'], cond: null },
    'so3-h2o': { r: [['SO3', 'g'], ['H2O', 'l']], p: [['H2SO4', 'ac']], coef: [1, 1, 1], tipo: ['sintesis'], cond: null },
    'co2-h2o': { r: [['CO2', 'g'], ['H2O', 'l']], p: [['H2CO3', 'ac']], coef: [1, 1, 1], tipo: ['sintesis'], cond: null, rev: true },
    's-o2': { r: [['S', 's'], ['O2', 'g']], p: [['SO2', 'g']], coef: [1, 1, 1], tipo: ['sintesis', 'redox'], cond: '\\Delta',
      redox: { oxida: { el: 'S', de: 0, a: 4, sp: 'S' }, reduce: { el: 'O', de: 0, a: -2, sp: 'O2' }, e: 4 } },
    'so2-o2': { r: [['SO2', 'g'], ['O2', 'g']], p: [['SO3', 'g']], coef: [2, 1, 2], tipo: ['sintesis', 'redox'], cond: '\\text{catalizador}', rev: true,
      redox: { oxida: { el: 'S', de: 4, a: 6, sp: 'SO2' }, reduce: { el: 'O', de: 0, a: -2, sp: 'O2' }, e: 4 } },
    'c-o2': { r: [['C', 's'], ['O2', 'g']], p: [['CO2', 'g']], coef: [1, 1, 1], tipo: ['sintesis', 'redox'], cond: '\\Delta',
      redox: { oxida: { el: 'C', de: 0, a: 4, sp: 'C' }, reduce: { el: 'O', de: 0, a: -2, sp: 'O2' }, e: 4 } },
    'h2-cl2': { r: [['H2', 'g'], ['Cl2', 'g']], p: [['HCl', 'g']], coef: [1, 1, 2], tipo: ['sintesis', 'redox'], cond: null,
      redox: { oxida: { el: 'H', de: 0, a: 1, sp: 'H2' }, reduce: { el: 'Cl', de: 0, a: -1, sp: 'Cl2' }, e: 2 } },
    'al-cl2': { r: [['Al', 's'], ['Cl2', 'g']], p: [['AlCl3', 's']], coef: [2, 3, 2], tipo: ['sintesis', 'redox'], cond: null,
      redox: { oxida: { el: 'Al', de: 0, a: 3, sp: 'Al' }, reduce: { el: 'Cl', de: 0, a: -1, sp: 'Cl2' }, e: 6 } },

    // Descomposición
    'caco3-d': { r: [['CaCO3', 's']], p: [['CaO', 's'], ['CO2', 'g', '^']], coef: [1, 1, 1], tipo: ['descomposicion'], cond: '\\Delta' },
    'mgco3-d': { r: [['MgCO3', 's']], p: [['MgO', 's'], ['CO2', 'g', '^']], coef: [1, 1, 1], tipo: ['descomposicion'], cond: '\\Delta' },
    'kclo3-d': { r: [['KClO3', 's']], p: [['KCl', 's'], ['O2', 'g', '^']], coef: [2, 2, 3], tipo: ['descomposicion', 'redox'], cond: '\\Delta',
      redox: { oxida: { el: 'O', de: -2, a: 0, sp: 'KClO3' }, reduce: { el: 'Cl', de: 5, a: -1, sp: 'KClO3' }, e: 12 } },
    'h2o2-d': { r: [['H2O2', 'ac']], p: [['H2O', 'l'], ['O2', 'g', '^']], coef: [2, 2, 1], tipo: ['descomposicion', 'redox'], cond: '\\text{catalizador}',
      redox: { oxida: { el: 'O', de: -1, a: 0, sp: 'H2O2' }, reduce: { el: 'O', de: -1, a: -2, sp: 'H2O2' }, e: 2 } },
    'hgo-d': { r: [['HgO', 's']], p: [['Hg', 'l'], ['O2', 'g', '^']], coef: [2, 2, 1], tipo: ['descomposicion', 'redox'], cond: '\\Delta',
      redox: { oxida: { el: 'O', de: -2, a: 0, sp: 'HgO' }, reduce: { el: 'Hg', de: 2, a: 0, sp: 'HgO' }, e: 4 } },
    'h2o-e': { r: [['H2O', 'l']], p: [['H2', 'g', '^'], ['O2', 'g', '^']], coef: [2, 2, 1], tipo: ['descomposicion', 'redox'], cond: '\\text{electrólisis}',
      redox: { oxida: { el: 'O', de: -2, a: 0, sp: 'H2O' }, reduce: { el: 'H', de: 1, a: 0, sp: 'H2O' }, e: 4 } },
    'nahco3-d': { r: [['NaHCO3', 's']], p: [['Na2CO3', 's'], ['H2O', 'g'], ['CO2', 'g', '^']], coef: [2, 1, 1, 1], tipo: ['descomposicion'], cond: '\\Delta' },
    'nan3-d': { r: [['NaN3', 's']], p: [['Na', 's'], ['N2', 'g', '^']], coef: [2, 2, 3], tipo: ['descomposicion', 'redox'], cond: '\\Delta' },
    'nh4no3-d': { r: [['NH4NO3', 's']], p: [['N2O', 'g', '^'], ['H2O', 'g']], coef: [1, 1, 2], tipo: ['descomposicion', 'redox'], cond: '\\Delta',
      redox: { oxida: { el: 'N', de: -3, a: 1, sp: 'NH4NO3' }, reduce: { el: 'N', de: 5, a: 1, sp: 'NH4NO3' }, e: 4 } },

    // Desplazamiento simple
    'zn-hcl': { r: [['Zn', 's'], ['HCl', 'ac']], p: [['ZnCl2', 'ac'], ['H2', 'g', '^']], coef: [1, 2, 1, 1], tipo: ['desplazamiento-simple', 'redox'], cond: null,
      redox: { oxida: { el: 'Zn', de: 0, a: 2, sp: 'Zn' }, reduce: { el: 'H', de: 1, a: 0, sp: 'HCl' }, e: 2 } },
    'mg-hcl': { r: [['Mg', 's'], ['HCl', 'ac']], p: [['MgCl2', 'ac'], ['H2', 'g', '^']], coef: [1, 2, 1, 1], tipo: ['desplazamiento-simple', 'redox'], cond: null,
      redox: { oxida: { el: 'Mg', de: 0, a: 2, sp: 'Mg' }, reduce: { el: 'H', de: 1, a: 0, sp: 'HCl' }, e: 2 } },
    'al-hcl': { r: [['Al', 's'], ['HCl', 'ac']], p: [['AlCl3', 'ac'], ['H2', 'g', '^']], coef: [2, 6, 2, 3], tipo: ['desplazamiento-simple', 'redox'], cond: null,
      redox: { oxida: { el: 'Al', de: 0, a: 3, sp: 'Al' }, reduce: { el: 'H', de: 1, a: 0, sp: 'HCl' }, e: 6 } },
    'fe-cuso4': { r: [['Fe', 's'], ['CuSO4', 'ac']], p: [['FeSO4', 'ac'], ['Cu', 's']], coef: [1, 1, 1, 1], tipo: ['desplazamiento-simple', 'redox'], cond: null,
      redox: { oxida: { el: 'Fe', de: 0, a: 2, sp: 'Fe' }, reduce: { el: 'Cu', de: 2, a: 0, sp: 'CuSO4' }, e: 2 } },
    'zn-cuso4': { r: [['Zn', 's'], ['CuSO4', 'ac']], p: [['ZnSO4', 'ac'], ['Cu', 's']], coef: [1, 1, 1, 1], tipo: ['desplazamiento-simple', 'redox'], cond: null,
      redox: { oxida: { el: 'Zn', de: 0, a: 2, sp: 'Zn' }, reduce: { el: 'Cu', de: 2, a: 0, sp: 'CuSO4' }, e: 2 } },
    'cu-agno3': { r: [['Cu', 's'], ['AgNO3', 'ac']], p: [['Cu(NO3)2', 'ac'], ['Ag', 's']], coef: [1, 2, 1, 2], tipo: ['desplazamiento-simple', 'redox'], cond: null,
      redox: { oxida: { el: 'Cu', de: 0, a: 2, sp: 'Cu' }, reduce: { el: 'Ag', de: 1, a: 0, sp: 'AgNO3' }, e: 2 } },
    'na-h2o': { r: [['Na', 's'], ['H2O', 'l']], p: [['NaOH', 'ac'], ['H2', 'g', '^']], coef: [2, 2, 2, 1], tipo: ['desplazamiento-simple', 'redox'], cond: null,
      redox: { oxida: { el: 'Na', de: 0, a: 1, sp: 'Na' }, reduce: { el: 'H', de: 1, a: 0, sp: 'H2O' }, e: 2 } },
    'cl2-kbr': { r: [['Cl2', 'g'], ['KBr', 'ac']], p: [['KCl', 'ac'], ['Br2', 'l']], coef: [1, 2, 2, 1], tipo: ['desplazamiento-simple', 'redox'], cond: null,
      redox: { oxida: { el: 'Br', de: -1, a: 0, sp: 'KBr' }, reduce: { el: 'Cl', de: 0, a: -1, sp: 'Cl2' }, e: 2 } },
    'al-fe2o3': { r: [['Al', 's'], ['Fe2O3', 's']], p: [['Al2O3', 's'], ['Fe', 'l']], coef: [2, 1, 1, 2], tipo: ['desplazamiento-simple', 'redox'], cond: '\\Delta',
      redox: { oxida: { el: 'Al', de: 0, a: 3, sp: 'Al' }, reduce: { el: 'Fe', de: 3, a: 0, sp: 'Fe2O3' }, e: 6 } },

    // Doble desplazamiento y precipitación
    'agno3-nacl': { r: [['AgNO3', 'ac'], ['NaCl', 'ac']], p: [['AgCl', 's', 'v'], ['NaNO3', 'ac']], coef: [1, 1, 1, 1], tipo: ['doble-desplazamiento', 'precipitacion'], cond: null },
    'bacl2-na2so4': { r: [['BaCl2', 'ac'], ['Na2SO4', 'ac']], p: [['BaSO4', 's', 'v'], ['NaCl', 'ac']], coef: [1, 1, 1, 2], tipo: ['doble-desplazamiento', 'precipitacion'], cond: null },
    'pbno3-ki': { r: [['Pb(NO3)2', 'ac'], ['KI', 'ac']], p: [['PbI2', 's', 'v'], ['KNO3', 'ac']], coef: [1, 2, 1, 2], tipo: ['doble-desplazamiento', 'precipitacion'], cond: null },
    'cacl2-na2co3': { r: [['CaCl2', 'ac'], ['Na2CO3', 'ac']], p: [['CaCO3', 's', 'v'], ['NaCl', 'ac']], coef: [1, 1, 1, 2], tipo: ['doble-desplazamiento', 'precipitacion'], cond: null },
    'na2co3-hcl': { r: [['Na2CO3', 'ac'], ['HCl', 'ac']], p: [['NaCl', 'ac'], ['H2O', 'l'], ['CO2', 'g', '^']], coef: [1, 2, 2, 1, 1], tipo: ['doble-desplazamiento'], cond: null },
    'fecl3-naoh': { r: [['FeCl3', 'ac'], ['NaOH', 'ac']], p: [['Fe(OH)3', 's', 'v'], ['NaCl', 'ac']], coef: [1, 3, 1, 3], tipo: ['doble-desplazamiento', 'precipitacion'], cond: null },
    'cuso4-naoh': { r: [['CuSO4', 'ac'], ['NaOH', 'ac']], p: [['Cu(OH)2', 's', 'v'], ['Na2SO4', 'ac']], coef: [1, 2, 1, 1], tipo: ['doble-desplazamiento', 'precipitacion'], cond: null },

    // Neutralización
    'hcl-naoh': { r: [['HCl', 'ac'], ['NaOH', 'ac']], p: [['NaCl', 'ac'], ['H2O', 'l']], coef: [1, 1, 1, 1], tipo: ['neutralizacion'], cond: null },
    'h2so4-naoh': { r: [['H2SO4', 'ac'], ['NaOH', 'ac']], p: [['Na2SO4', 'ac'], ['H2O', 'l']], coef: [1, 2, 1, 2], tipo: ['neutralizacion'], cond: null },
    'hno3-caoh2': { r: [['HNO3', 'ac'], ['Ca(OH)2', 'ac']], p: [['Ca(NO3)2', 'ac'], ['H2O', 'l']], coef: [2, 1, 1, 2], tipo: ['neutralizacion'], cond: null },
    'h3po4-koh': { r: [['H3PO4', 'ac'], ['KOH', 'ac']], p: [['K3PO4', 'ac'], ['H2O', 'l']], coef: [1, 3, 1, 3], tipo: ['neutralizacion'], cond: null },
    'hcl-mgoh2': { r: [['HCl', 'ac'], ['Mg(OH)2', 's']], p: [['MgCl2', 'ac'], ['H2O', 'l']], coef: [2, 1, 1, 2], tipo: ['neutralizacion'], cond: null },
    'h2so4-caoh2': { r: [['H2SO4', 'ac'], ['Ca(OH)2', 'ac']], p: [['CaSO4', 's'], ['H2O', 'l']], coef: [1, 1, 1, 2], tipo: ['neutralizacion'], cond: null },
    'hcl-aloh3': { r: [['HCl', 'ac'], ['Al(OH)3', 's']], p: [['AlCl3', 'ac'], ['H2O', 'l']], coef: [3, 1, 1, 3], tipo: ['neutralizacion'], cond: null },

    // Combustión
    'ch4-c': { r: [['CH4', 'g'], ['O2', 'g']], p: [['CO2', 'g'], ['H2O', 'l']], coef: [1, 2, 1, 2], tipo: ['combustion', 'redox'], cond: null,
      redox: { oxida: { el: 'C', de: -4, a: 4, sp: 'CH4' }, reduce: { el: 'O', de: 0, a: -2, sp: 'O2' }, e: 8 } },
    'c2h6-c': { r: [['C2H6', 'g'], ['O2', 'g']], p: [['CO2', 'g'], ['H2O', 'l']], coef: [2, 7, 4, 6], tipo: ['combustion', 'redox'], cond: null,
      redox: { oxida: { el: 'C', de: -3, a: 4, sp: 'C2H6' }, reduce: { el: 'O', de: 0, a: -2, sp: 'O2' }, e: 28 } },
    'c3h8-c': { r: [['C3H8', 'g'], ['O2', 'g']], p: [['CO2', 'g'], ['H2O', 'l']], coef: [1, 5, 3, 4], tipo: ['combustion', 'redox'], cond: null },
    'c4h10-c': { r: [['C4H10', 'g'], ['O2', 'g']], p: [['CO2', 'g'], ['H2O', 'l']], coef: [2, 13, 8, 10], tipo: ['combustion', 'redox'], cond: null },
    'c2h4-c': { r: [['C2H4', 'g'], ['O2', 'g']], p: [['CO2', 'g'], ['H2O', 'l']], coef: [1, 3, 2, 2], tipo: ['combustion', 'redox'], cond: null,
      redox: { oxida: { el: 'C', de: -2, a: 4, sp: 'C2H4' }, reduce: { el: 'O', de: 0, a: -2, sp: 'O2' }, e: 12 } },
    'c2h2-c': { r: [['C2H2', 'g'], ['O2', 'g']], p: [['CO2', 'g'], ['H2O', 'l']], coef: [2, 5, 4, 2], tipo: ['combustion', 'redox'], cond: null,
      redox: { oxida: { el: 'C', de: -1, a: 4, sp: 'C2H2' }, reduce: { el: 'O', de: 0, a: -2, sp: 'O2' }, e: 20 } },
    'ch3oh-c': { r: [['CH3OH', 'l'], ['O2', 'g']], p: [['CO2', 'g'], ['H2O', 'l']], coef: [2, 3, 2, 4], tipo: ['combustion', 'redox'], cond: null,
      redox: { oxida: { el: 'C', de: -2, a: 4, sp: 'CH3OH' }, reduce: { el: 'O', de: 0, a: -2, sp: 'O2' }, e: 12 } },
    'c2h5oh-c': { r: [['C2H5OH', 'l'], ['O2', 'g']], p: [['CO2', 'g'], ['H2O', 'l']], coef: [1, 3, 2, 3], tipo: ['combustion', 'redox'], cond: null },
    'glucosa-c': { r: [['C6H12O6', 's'], ['O2', 'g']], p: [['CO2', 'g'], ['H2O', 'l']], coef: [1, 6, 6, 6], tipo: ['combustion', 'redox'], cond: null },
    'co-c': { r: [['CO', 'g'], ['O2', 'g']], p: [['CO2', 'g']], coef: [2, 1, 2], tipo: ['combustion', 'redox'], cond: null,
      redox: { oxida: { el: 'C', de: 2, a: 4, sp: 'CO' }, reduce: { el: 'O', de: 0, a: -2, sp: 'O2' }, e: 4 } },

    // Redox (cambio del número de oxidación)
    'kmno4-hcl': { r: [['KMnO4', 'ac'], ['HCl', 'ac']], p: [['KCl', 'ac'], ['MnCl2', 'ac'], ['Cl2', 'g', '^'], ['H2O', 'l']], coef: [2, 16, 2, 2, 5, 8], tipo: ['redox'], cond: null,
      redox: { oxida: { el: 'Cl', de: -1, a: 0, sp: 'HCl' }, reduce: { el: 'Mn', de: 7, a: 2, sp: 'KMnO4' }, e: 10 } },
    'cu-hno3c': { r: [['Cu', 's'], ['HNO3', 'ac']], p: [['Cu(NO3)2', 'ac'], ['NO2', 'g', '^'], ['H2O', 'l']], coef: [1, 4, 1, 2, 2], tipo: ['redox'], cond: null,
      redox: { oxida: { el: 'Cu', de: 0, a: 2, sp: 'Cu' }, reduce: { el: 'N', de: 5, a: 4, sp: 'HNO3' }, e: 2 } },
    'cu-hno3d': { r: [['Cu', 's'], ['HNO3', 'ac']], p: [['Cu(NO3)2', 'ac'], ['NO', 'g', '^'], ['H2O', 'l']], coef: [3, 8, 3, 2, 4], tipo: ['redox'], cond: null,
      redox: { oxida: { el: 'Cu', de: 0, a: 2, sp: 'Cu' }, reduce: { el: 'N', de: 5, a: 2, sp: 'HNO3' }, e: 6 } },
    'mno2-hcl': { r: [['MnO2', 's'], ['HCl', 'ac']], p: [['MnCl2', 'ac'], ['Cl2', 'g', '^'], ['H2O', 'l']], coef: [1, 4, 1, 1, 2], tipo: ['redox'], cond: '\\Delta',
      redox: { oxida: { el: 'Cl', de: -1, a: 0, sp: 'HCl' }, reduce: { el: 'Mn', de: 4, a: 2, sp: 'MnO2' }, e: 2 } },
    'fe2o3-co': { r: [['Fe2O3', 's'], ['CO', 'g']], p: [['Fe', 's'], ['CO2', 'g']], coef: [1, 3, 2, 3], tipo: ['redox'], cond: '\\Delta',
      redox: { oxida: { el: 'C', de: 2, a: 4, sp: 'CO' }, reduce: { el: 'Fe', de: 3, a: 0, sp: 'Fe2O3' }, e: 6 } },
    'h2s-so2': { r: [['H2S', 'g'], ['SO2', 'g']], p: [['S', 's'], ['H2O', 'l']], coef: [2, 1, 3, 2], tipo: ['redox'], cond: null,
      redox: { oxida: { el: 'S', de: -2, a: 0, sp: 'H2S' }, reduce: { el: 'S', de: 4, a: 0, sp: 'SO2' }, e: 4 } },
    'nh3-o2': { r: [['NH3', 'g'], ['O2', 'g']], p: [['NO', 'g'], ['H2O', 'g']], coef: [4, 5, 4, 6], tipo: ['redox'], cond: '\\text{catalizador}',
      redox: { oxida: { el: 'N', de: -3, a: 2, sp: 'NH3' }, reduce: { el: 'O', de: 0, a: -2, sp: 'O2' }, e: 20 } },
    'c-hno3': { r: [['C', 's'], ['HNO3', 'ac']], p: [['CO2', 'g', '^'], ['NO2', 'g', '^'], ['H2O', 'l']], coef: [1, 4, 1, 4, 2], tipo: ['redox'], cond: '\\Delta',
      redox: { oxida: { el: 'C', de: 0, a: 4, sp: 'C' }, reduce: { el: 'N', de: 5, a: 4, sp: 'HNO3' }, e: 4 } },
    'fecl3-sncl2': { r: [['FeCl3', 'ac'], ['SnCl2', 'ac']], p: [['FeCl2', 'ac'], ['SnCl4', 'ac']], coef: [2, 1, 2, 1], tipo: ['redox'], cond: null,
      redox: { oxida: { el: 'Sn', de: 2, a: 4, sp: 'SnCl2' }, reduce: { el: 'Fe', de: 3, a: 2, sp: 'FeCl3' }, e: 2 } },
  };
})();
