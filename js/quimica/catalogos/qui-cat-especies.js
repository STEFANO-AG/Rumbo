/* qui-cat-especies.js · Catálogo curado de Química (Rumbo, EPN 2026-B) · RQUI_CAT.iones y RQUI_CAT.compuestos
 *
 * Diseño §3.2, §3.3 y Anexo A. Archivo de datos puro (sin lógica, sin DOM). Solo ids del Anexo A, más dos
 * iones que el Anexo necesita implícitamente y no listaba (ver "Ampliaciones" al final de esta cabecera).
 *
 * ── Formato ────────────────────────────────────────────────────────────────────────────────────────────
 * RQUI_CAT.iones[id] = { carga, tipo: 'cation'|'anion', poli?: true, nombres, alias?, acido? }
 *   carga   entero con signo (igual a la carga escrita en el id).
 *   poli    true si es poliatómico.
 *   nombres cationes monoatómicos: { stock: 'ion hierro(III)', trad: 'ion férrico' }
 *           (metal de un solo estado de oxidación: stock = trad = 'ion sodio').
 *           cationes poliatómicos y H⁺: { comun: 'ion amonio' }.
 *           aniones: { comun: 'sulfato', sis: 'tetraoxosulfato(VI)', trad?: 'bisulfato' } — sin la palabra "ion",
 *           porque el nombre del anión es la primera palabra del nombre de la sal. `sis` solo en oxoaniones.
 *           `trad` solo cuando el nombre tradicional de la sal usa otra palabra (bicarbonato, bisulfato,
 *           fosfato ácido, fosfato diácido).
 *   acido   id del ácido del que proviene el anión (si está en el catálogo).
 *
 * RQUI_CAT.compuestos[id] = { clase, iones?, estado, enlace, enlaceDudoso?, nombres, alias?, noAislado?, nota? }
 *   clase   elemento | oxido-basico | oxido-acido | oxido-neutro | peroxido | hidruro-metalico |
 *           hidruro-no-metalico | hidracido | sal-binaria | hidroxido | oxacido | oxisal | sal-acida |
 *           sal-basica | sal-doble | molecular | combustible
 *   iones   obligatorio en compuestos iónicos: [cationes…, aniones…] en el orden de la fórmula
 *           (las cantidades salen de la fórmula; la prueba verifica la neutralidad).
 *   estado  's' | 'l' | 'g' a 25 °C y 1 atm; 'ac' = solo existe en disolución acuosa; null = no aplica.
 *   enlace  'ionico' | 'covalente' | 'metalico' | null (gases nobles). Criterio escolar: metal + no metal
 *           (o ion poliatómico) = iónico; solo no metales = covalente.
 *   enlaceDudoso  true en compuestos binarios metal–no metal con ΔEN < 2,0 (escala de Chang, la de
 *           qui-cat-elementos.js): el criterio de electronegatividad NO los clasifica como iónicos.
 *           Las preguntas "¿iónico o covalente según ΔEN?" no deben usarlos.
 *   nombres TABLA DE VALIDACIÓN: { sis, stock, trad } siempre presentes (null = ese sistema no se usa),
 *           más `ac` (hidrácidos: nombre en disolución acuosa) y `comun` (nombre común o vulgar) cuando aplica.
 *   alias   otras formas válidas que se aceptan al escribir (IUPAC 2005, variantes de uso, orden distinto).
 *   noAislado  true = fórmula de los ejercicios de nomenclatura que no se ha aislado como sustancia pura
 *           estable: no preguntar propiedades ni estado.
 *   nota    aclaración para autores (sin fórmulas en texto plano).
 *
 * ── Convenciones de nomenclatura (las mismas que debe aplicar qui-nomen.js) ─────────────────────────────
 * Sistemática (variante fijada en el temario: "oxo"):
 *   - Binarios (óxidos, peróxidos, hidruros, sales binarias, moleculares binarios) e hidróxidos: prefijo
 *     numérico en cada parte cuando el subíndice es > 1 (di, tri, tetra, penta, hexa, hepta).
 *     El prefijo mono- SOLO se escribe en "monóxido" (uso escolar latinoamericano y nombre retenido por la
 *     IUPAC: monóxido de carbono). En el resto se omite: cloruro de sodio, hidróxido de sodio, sulfuro de hierro.
 *     Elisión solo ante "óxido": monóxido, tetróxido, pentóxido, heptóxido (dióxido y trióxido no eliden).
 *     Peróxidos: por la composición (dióxido de disodio). El agua no tiene nombre sistemático aquí (null).
 *   - Hidruros no metálicos: "trihidruro de nitrógeno". Hidrácidos: "cloruro de hidrógeno",
 *     "sulfuro de dihidrógeno" (forma ácida en `ac`: "ácido clorhídrico").
 *   - Oxoaniones: [hidrogeno|dihidrogeno] + prefijo(O) + "oxo" + [di] + raíz + "ato" + (estado del átomo
 *     central en romanos): tetraoxosulfato(VI), oxoclorato(I), heptaoxodicromato(VI), hidrogenotrioxocarbonato(IV).
 *   - Oxácidos: oxoanión + " de hidrógeno" (tetraoxosulfato(VI) de hidrógeno). Alias: nombre de hidrógeno
 *     IUPAC 2005 (dihidrogeno(tetraoxidosulfato)).
 *   - Oxisales y sales ácidas: oxoanión + " de " + catión con número de Stock si el metal tiene más de un
 *     estado de oxidación positivo (tetraoxosulfato(VI) de hierro(III)); sin prefijos multiplicadores.
 *   - Sales básicas: "hidroxi" + nombre sistemático del anión; sales dobles: cationes en el orden de la fórmula
 *     unidos por "y"; hidratos: + " pentahidratado".
 *   - Aniones sin nombre sistemático en el catálogo (acetato, azida): sis = null.
 * Stock:
 *   - anión + " de " + catión; número romano SOLO si el elemento tiene más de un estado de oxidación positivo
 *     en qui-cat-elementos.js (ox). Hierro(III), cobre(I); sodio, cinc, plata, aluminio, boro, silicio sin número.
 *   - Óxidos y binarios de no metales: óxido de azufre(VI), cloruro de fósforo(V).
 *   - Hidruros no metálicos, hidrácidos y oxácidos: null (no se usa).
 *   - Peróxidos: peróxido de sodio. Sales ácidas: hidrogenocarbonato de sodio. Sales básicas: hidroxicloruro de
 *     magnesio. Sales dobles: sulfato de potasio y sodio.
 * Tradicional:
 *   - Metal con un solo estado: igual que Stock ("de" + nombre: óxido de sodio, sulfato de cinc). La forma
 *     adjetiva (óxido sódico) se acepta al escribir: qui-nomen.js debe generarla en `validos`.
 *   - Metal con dos estados: -oso (menor) / -ico (mayor), con las raíces de qui-cat-elementos.js (óxido férrico).
 *     Cromo y manganeso como metales: +2 -oso, +3 -ico; el manganeso(IV) no tiene nombre tradicional (null).
 *   - Óxidos ácidos: "anhídrido" + adjetivo (anhídrido sulfúrico); el dióxido de nitrógeno y los óxidos neutros
 *     no tienen nombre tradicional (null; el monóxido y el óxido de dinitrógeno llevan su nombre común en `comun`).
 *   - Oxácidos: "ácido" + hipo-…-oso / -oso / -ico / per-…-ico. Oxisales: -ito / -ato con el mismo prefijo.
 *   - Sales ácidas: bicarbonato, bisulfato, fosfato ácido, fosfato diácido. Sales básicas: "cloruro básico de
 *     magnesio". Sales dobles: "sulfato doble de potasio y sodio".
 *   - Moleculares binarios que no son óxidos: null.
 * Nombre del elemento 30: "cinc" (el de qui-cat-elementos.js); "zinc" va en alias.
 *
 * ── Ampliaciones del Anexo A (necesarias, avisadas al coordinador) ────────────────────────────────────────
 *   'Mn^4+' : el Anexo lista el dióxido de manganeso como óxido básico, que requiere el catión manganeso(IV).
 *   'N3^-'  : el Anexo lista la azida de sodio, que es iónica (ion azida, distinto del nitruro).
 */
window.RQUI_CAT = window.RQUI_CAT || {};

window.RQUI_CAT.iones = {
  /* ── Cationes monoatómicos ───────────────────────────────────────────────────────────────────────── */
  'H^+':    { carga: 1, tipo: 'cation', nombres: { comun: 'ion hidrógeno' }, alias: ['protón', 'hidrón'] },
  'Li^+':   { carga: 1, tipo: 'cation', nombres: { stock: 'ion litio', trad: 'ion litio' } },
  'Na^+':   { carga: 1, tipo: 'cation', nombres: { stock: 'ion sodio', trad: 'ion sodio' } },
  'K^+':    { carga: 1, tipo: 'cation', nombres: { stock: 'ion potasio', trad: 'ion potasio' } },
  'Ag^+':   { carga: 1, tipo: 'cation', nombres: { stock: 'ion plata', trad: 'ion plata' } },
  'Cu^+':   { carga: 1, tipo: 'cation', nombres: { stock: 'ion cobre(I)', trad: 'ion cuproso' } },
  'Mg^2+':  { carga: 2, tipo: 'cation', nombres: { stock: 'ion magnesio', trad: 'ion magnesio' } },
  'Ca^2+':  { carga: 2, tipo: 'cation', nombres: { stock: 'ion calcio', trad: 'ion calcio' } },
  'Ba^2+':  { carga: 2, tipo: 'cation', nombres: { stock: 'ion bario', trad: 'ion bario' } },
  'Sr^2+':  { carga: 2, tipo: 'cation', nombres: { stock: 'ion estroncio', trad: 'ion estroncio' } },
  'Zn^2+':  { carga: 2, tipo: 'cation', nombres: { stock: 'ion cinc', trad: 'ion cinc' }, alias: ['ion zinc'] },
  'Cu^2+':  { carga: 2, tipo: 'cation', nombres: { stock: 'ion cobre(II)', trad: 'ion cúprico' } },
  'Fe^2+':  { carga: 2, tipo: 'cation', nombres: { stock: 'ion hierro(II)', trad: 'ion ferroso' } },
  'Fe^3+':  { carga: 3, tipo: 'cation', nombres: { stock: 'ion hierro(III)', trad: 'ion férrico' } },
  'Co^2+':  { carga: 2, tipo: 'cation', nombres: { stock: 'ion cobalto(II)', trad: 'ion cobaltoso' } },
  'Co^3+':  { carga: 3, tipo: 'cation', nombres: { stock: 'ion cobalto(III)', trad: 'ion cobáltico' } },
  'Ni^2+':  { carga: 2, tipo: 'cation', nombres: { stock: 'ion níquel(II)', trad: 'ion niqueloso' } },
  'Ni^3+':  { carga: 3, tipo: 'cation', nombres: { stock: 'ion níquel(III)', trad: 'ion niquélico' } },
  'Mn^2+':  { carga: 2, tipo: 'cation', nombres: { stock: 'ion manganeso(II)', trad: 'ion manganoso' } },
  'Mn^4+':  { carga: 4, tipo: 'cation', nombres: { stock: 'ion manganeso(IV)', trad: null } },
  'Cr^3+':  { carga: 3, tipo: 'cation', nombres: { stock: 'ion cromo(III)', trad: 'ion crómico' } },
  'Pb^2+':  { carga: 2, tipo: 'cation', nombres: { stock: 'ion plomo(II)', trad: 'ion plumboso' } },
  'Pb^4+':  { carga: 4, tipo: 'cation', nombres: { stock: 'ion plomo(IV)', trad: 'ion plúmbico' } },
  'Sn^2+':  { carga: 2, tipo: 'cation', nombres: { stock: 'ion estaño(II)', trad: 'ion estannoso' } },
  'Sn^4+':  { carga: 4, tipo: 'cation', nombres: { stock: 'ion estaño(IV)', trad: 'ion estánnico' } },
  'Hg^2+':  { carga: 2, tipo: 'cation', nombres: { stock: 'ion mercurio(II)', trad: 'ion mercúrico' } },
  'Al^3+':  { carga: 3, tipo: 'cation', nombres: { stock: 'ion aluminio', trad: 'ion aluminio' } },

  /* ── Cationes poliatómicos ───────────────────────────────────────────────────────────────────────── */
  'NH4^+':  { carga: 1, tipo: 'cation', poli: true, nombres: { comun: 'ion amonio' } },
  'H3O^+':  { carga: 1, tipo: 'cation', poli: true, nombres: { comun: 'ion hidronio' }, alias: ['ion oxonio'] },

  /* ── Aniones monoatómicos ────────────────────────────────────────────────────────────────────────── */
  'H^-':    { carga: -1, tipo: 'anion', nombres: { comun: 'hidruro' } },
  'F^-':    { carga: -1, tipo: 'anion', nombres: { comun: 'fluoruro' }, acido: 'HF' },
  'Cl^-':   { carga: -1, tipo: 'anion', nombres: { comun: 'cloruro' }, acido: 'HCl' },
  'Br^-':   { carga: -1, tipo: 'anion', nombres: { comun: 'bromuro' }, acido: 'HBr' },
  'I^-':    { carga: -1, tipo: 'anion', nombres: { comun: 'yoduro' }, acido: 'HI' },
  'O^2-':   { carga: -2, tipo: 'anion', nombres: { comun: 'óxido' } },
  'S^2-':   { carga: -2, tipo: 'anion', nombres: { comun: 'sulfuro' }, acido: 'H2S' },
  'N^3-':   { carga: -3, tipo: 'anion', nombres: { comun: 'nitruro' } },
  'P^3-':   { carga: -3, tipo: 'anion', nombres: { comun: 'fosfuro' } },

  /* ── Aniones poliatómicos ────────────────────────────────────────────────────────────────────────── */
  'OH^-':     { carga: -1, tipo: 'anion', poli: true, nombres: { comun: 'hidróxido' } },
  'O2^2-':    { carga: -2, tipo: 'anion', poli: true, nombres: { comun: 'peróxido' } },
  'CN^-':     { carga: -1, tipo: 'anion', poli: true, nombres: { comun: 'cianuro' }, acido: 'HCN' },
  'N3^-':     { carga: -1, tipo: 'anion', poli: true, nombres: { comun: 'azida' } },
  'NO3^-':    { carga: -1, tipo: 'anion', poli: true, nombres: { comun: 'nitrato', sis: 'trioxonitrato(V)' }, acido: 'HNO3' },
  'NO2^-':    { carga: -1, tipo: 'anion', poli: true, nombres: { comun: 'nitrito', sis: 'dioxonitrato(III)' }, acido: 'HNO2' },
  'SO4^2-':   { carga: -2, tipo: 'anion', poli: true, nombres: { comun: 'sulfato', sis: 'tetraoxosulfato(VI)' }, acido: 'H2SO4' },
  'SO3^2-':   { carga: -2, tipo: 'anion', poli: true, nombres: { comun: 'sulfito', sis: 'trioxosulfato(IV)' }, acido: 'H2SO3' },
  'HSO4^-':   { carga: -1, tipo: 'anion', poli: true, nombres: { comun: 'hidrogenosulfato', sis: 'hidrogenotetraoxosulfato(VI)', trad: 'bisulfato' }, acido: 'H2SO4' },
  'HSO3^-':   { carga: -1, tipo: 'anion', poli: true, nombres: { comun: 'hidrogenosulfito', sis: 'hidrogenotrioxosulfato(IV)', trad: 'bisulfito' }, acido: 'H2SO3' },
  'CO3^2-':   { carga: -2, tipo: 'anion', poli: true, nombres: { comun: 'carbonato', sis: 'trioxocarbonato(IV)' }, acido: 'H2CO3' },
  'HCO3^-':   { carga: -1, tipo: 'anion', poli: true, nombres: { comun: 'hidrogenocarbonato', sis: 'hidrogenotrioxocarbonato(IV)', trad: 'bicarbonato' }, acido: 'H2CO3' },
  'PO4^3-':   { carga: -3, tipo: 'anion', poli: true, nombres: { comun: 'fosfato', sis: 'tetraoxofosfato(V)' }, acido: 'H3PO4' },
  'HPO4^2-':  { carga: -2, tipo: 'anion', poli: true, nombres: { comun: 'hidrogenofosfato', sis: 'hidrogenotetraoxofosfato(V)', trad: 'fosfato ácido' }, acido: 'H3PO4' },
  'H2PO4^-':  { carga: -1, tipo: 'anion', poli: true, nombres: { comun: 'dihidrogenofosfato', sis: 'dihidrogenotetraoxofosfato(V)', trad: 'fosfato diácido' }, acido: 'H3PO4' },
  'ClO^-':    { carga: -1, tipo: 'anion', poli: true, nombres: { comun: 'hipoclorito', sis: 'oxoclorato(I)' }, acido: 'HClO' },
  'ClO2^-':   { carga: -1, tipo: 'anion', poli: true, nombres: { comun: 'clorito', sis: 'dioxoclorato(III)' }, acido: 'HClO2' },
  'ClO3^-':   { carga: -1, tipo: 'anion', poli: true, nombres: { comun: 'clorato', sis: 'trioxoclorato(V)' }, acido: 'HClO3' },
  'ClO4^-':   { carga: -1, tipo: 'anion', poli: true, nombres: { comun: 'perclorato', sis: 'tetraoxoclorato(VII)' }, acido: 'HClO4' },
  'BrO3^-':   { carga: -1, tipo: 'anion', poli: true, nombres: { comun: 'bromato', sis: 'trioxobromato(V)' }, acido: 'HBrO3' },
  'IO3^-':    { carga: -1, tipo: 'anion', poli: true, nombres: { comun: 'yodato', sis: 'trioxoyodato(V)' }, acido: 'HIO3' },
  'MnO4^-':   { carga: -1, tipo: 'anion', poli: true, nombres: { comun: 'permanganato', sis: 'tetraoxomanganato(VII)' } },
  'CrO4^2-':  { carga: -2, tipo: 'anion', poli: true, nombres: { comun: 'cromato', sis: 'tetraoxocromato(VI)' } },
  'Cr2O7^2-': { carga: -2, tipo: 'anion', poli: true, nombres: { comun: 'dicromato', sis: 'heptaoxodicromato(VI)' } },
  'CH3COO^-': { carga: -1, tipo: 'anion', poli: true, nombres: { comun: 'acetato' }, alias: ['etanoato'], acido: 'CH3COOH' }
};

window.RQUI_CAT.compuestos = {
  /* ── Sustancias elementales ──────────────────────────────────────────────────────────────────────── */
  'H2':  { clase: 'elemento', estado: 'g', enlace: 'covalente', nombres: { sis: null, stock: null, trad: null, comun: 'hidrógeno' }, alias: ['dihidrógeno'] },
  'N2':  { clase: 'elemento', estado: 'g', enlace: 'covalente', nombres: { sis: null, stock: null, trad: null, comun: 'nitrógeno' }, alias: ['dinitrógeno'] },
  'O2':  { clase: 'elemento', estado: 'g', enlace: 'covalente', nombres: { sis: null, stock: null, trad: null, comun: 'oxígeno' }, alias: ['dioxígeno'] },
  'O3':  { clase: 'elemento', estado: 'g', enlace: 'covalente', nombres: { sis: null, stock: null, trad: null, comun: 'ozono' }, alias: ['trioxígeno'] },
  'F2':  { clase: 'elemento', estado: 'g', enlace: 'covalente', nombres: { sis: null, stock: null, trad: null, comun: 'flúor' }, alias: ['diflúor'] },
  'Cl2': { clase: 'elemento', estado: 'g', enlace: 'covalente', nombres: { sis: null, stock: null, trad: null, comun: 'cloro' }, alias: ['dicloro'] },
  'Br2': { clase: 'elemento', estado: 'l', enlace: 'covalente', nombres: { sis: null, stock: null, trad: null, comun: 'bromo' }, alias: ['dibromo'] },
  'I2':  { clase: 'elemento', estado: 's', enlace: 'covalente', nombres: { sis: null, stock: null, trad: null, comun: 'yodo' }, alias: ['diyodo'] },
  'C':   { clase: 'elemento', estado: 's', enlace: 'covalente', nombres: { sis: null, stock: null, trad: null, comun: 'carbono' }, alias: ['grafito'], nota: 'Como reactivo se toma el grafito (red covalente).' },
  'S':   { clase: 'elemento', estado: 's', enlace: 'covalente', nombres: { sis: null, stock: null, trad: null, comun: 'azufre' } },
  'P4':  { clase: 'elemento', estado: 's', enlace: 'covalente', nombres: { sis: null, stock: null, trad: null, comun: 'fósforo blanco' }, alias: ['tetrafósforo', 'fósforo'] },
  'Na':  { clase: 'elemento', estado: 's', enlace: 'metalico', nombres: { sis: null, stock: null, trad: null, comun: 'sodio' } },
  'K':   { clase: 'elemento', estado: 's', enlace: 'metalico', nombres: { sis: null, stock: null, trad: null, comun: 'potasio' } },
  'Mg':  { clase: 'elemento', estado: 's', enlace: 'metalico', nombres: { sis: null, stock: null, trad: null, comun: 'magnesio' } },
  'Ca':  { clase: 'elemento', estado: 's', enlace: 'metalico', nombres: { sis: null, stock: null, trad: null, comun: 'calcio' } },
  'Al':  { clase: 'elemento', estado: 's', enlace: 'metalico', nombres: { sis: null, stock: null, trad: null, comun: 'aluminio' } },
  'Fe':  { clase: 'elemento', estado: 's', enlace: 'metalico', nombres: { sis: null, stock: null, trad: null, comun: 'hierro' } },
  'Cu':  { clase: 'elemento', estado: 's', enlace: 'metalico', nombres: { sis: null, stock: null, trad: null, comun: 'cobre' } },
  'Zn':  { clase: 'elemento', estado: 's', enlace: 'metalico', nombres: { sis: null, stock: null, trad: null, comun: 'cinc' }, alias: ['zinc'] },
  'Ag':  { clase: 'elemento', estado: 's', enlace: 'metalico', nombres: { sis: null, stock: null, trad: null, comun: 'plata' } },
  'Hg':  { clase: 'elemento', estado: 'l', enlace: 'metalico', nombres: { sis: null, stock: null, trad: null, comun: 'mercurio' } },
  'Pb':  { clase: 'elemento', estado: 's', enlace: 'metalico', nombres: { sis: null, stock: null, trad: null, comun: 'plomo' } },
  'Sn':  { clase: 'elemento', estado: 's', enlace: 'metalico', nombres: { sis: null, stock: null, trad: null, comun: 'estaño' } },
  'He':  { clase: 'elemento', estado: 'g', enlace: null, nombres: { sis: null, stock: null, trad: null, comun: 'helio' } },
  'Ne':  { clase: 'elemento', estado: 'g', enlace: null, nombres: { sis: null, stock: null, trad: null, comun: 'neón' } },
  'Ar':  { clase: 'elemento', estado: 'g', enlace: null, nombres: { sis: null, stock: null, trad: null, comun: 'argón' } },

  /* ── Óxidos básicos (metálicos) ──────────────────────────────────────────────────────────────────── */
  'Li2O':  { clase: 'oxido-basico', iones: ['Li^+', 'O^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'monóxido de dilitio', stock: 'óxido de litio', trad: 'óxido de litio' } },
  'Na2O':  { clase: 'oxido-basico', iones: ['Na^+', 'O^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'monóxido de disodio', stock: 'óxido de sodio', trad: 'óxido de sodio' } },
  'K2O':   { clase: 'oxido-basico', iones: ['K^+', 'O^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'monóxido de dipotasio', stock: 'óxido de potasio', trad: 'óxido de potasio' } },
  'MgO':   { clase: 'oxido-basico', iones: ['Mg^2+', 'O^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'monóxido de magnesio', stock: 'óxido de magnesio', trad: 'óxido de magnesio' } },
  'CaO':   { clase: 'oxido-basico', iones: ['Ca^2+', 'O^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'monóxido de calcio', stock: 'óxido de calcio', trad: 'óxido de calcio', comun: 'cal viva' } },
  'BaO':   { clase: 'oxido-basico', iones: ['Ba^2+', 'O^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'monóxido de bario', stock: 'óxido de bario', trad: 'óxido de bario' } },
  'Al2O3': { clase: 'oxido-basico', iones: ['Al^3+', 'O^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'trióxido de dialuminio', stock: 'óxido de aluminio', trad: 'óxido de aluminio' }, nota: 'Es anfótero; en el temario se clasifica como óxido metálico (básico).' },
  'FeO':   { clase: 'oxido-basico', iones: ['Fe^2+', 'O^2-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'monóxido de hierro', stock: 'óxido de hierro(II)', trad: 'óxido ferroso' } },
  'Fe2O3': { clase: 'oxido-basico', iones: ['Fe^3+', 'O^2-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'trióxido de dihierro', stock: 'óxido de hierro(III)', trad: 'óxido férrico' } },
  'CuO':   { clase: 'oxido-basico', iones: ['Cu^2+', 'O^2-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'monóxido de cobre', stock: 'óxido de cobre(II)', trad: 'óxido cúprico' } },
  'Cu2O':  { clase: 'oxido-basico', iones: ['Cu^+', 'O^2-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'monóxido de dicobre', stock: 'óxido de cobre(I)', trad: 'óxido cuproso' } },
  'ZnO':   { clase: 'oxido-basico', iones: ['Zn^2+', 'O^2-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'monóxido de cinc', stock: 'óxido de cinc', trad: 'óxido de cinc' }, alias: ['óxido de zinc', 'monóxido de zinc'], nota: 'Es anfótero; en el temario se clasifica como óxido metálico (básico).' },
  'Ag2O':  { clase: 'oxido-basico', iones: ['Ag^+', 'O^2-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'monóxido de diplata', stock: 'óxido de plata', trad: 'óxido de plata' } },
  'HgO':   { clase: 'oxido-basico', iones: ['Hg^2+', 'O^2-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'monóxido de mercurio', stock: 'óxido de mercurio(II)', trad: 'óxido mercúrico' } },
  'PbO':   { clase: 'oxido-basico', iones: ['Pb^2+', 'O^2-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'monóxido de plomo', stock: 'óxido de plomo(II)', trad: 'óxido plumboso' } },
  'PbO2':  { clase: 'oxido-basico', iones: ['Pb^4+', 'O^2-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'dióxido de plomo', stock: 'óxido de plomo(IV)', trad: 'óxido plúmbico' } },
  'SnO':   { clase: 'oxido-basico', iones: ['Sn^2+', 'O^2-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'monóxido de estaño', stock: 'óxido de estaño(II)', trad: 'óxido estannoso' } },
  'SnO2':  { clase: 'oxido-basico', iones: ['Sn^4+', 'O^2-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'dióxido de estaño', stock: 'óxido de estaño(IV)', trad: 'óxido estánnico' } },
  'MnO':   { clase: 'oxido-basico', iones: ['Mn^2+', 'O^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'monóxido de manganeso', stock: 'óxido de manganeso(II)', trad: 'óxido manganoso' } },
  'MnO2':  { clase: 'oxido-basico', iones: ['Mn^4+', 'O^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'dióxido de manganeso', stock: 'óxido de manganeso(IV)', trad: null }, nota: 'Es anfótero; el manganeso(IV) no tiene nombre tradicional con -oso/-ico.' },
  'Cr2O3': { clase: 'oxido-basico', iones: ['Cr^3+', 'O^2-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'trióxido de dicromo', stock: 'óxido de cromo(III)', trad: 'óxido crómico' } },
  'NiO':   { clase: 'oxido-basico', iones: ['Ni^2+', 'O^2-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'monóxido de níquel', stock: 'óxido de níquel(II)', trad: 'óxido niqueloso' } },

  /* ── Óxidos ácidos y neutros (no metálicos) ──────────────────────────────────────────────────────── */
  'CO':    { clase: 'oxido-neutro', estado: 'g', enlace: 'covalente', nombres: { sis: 'monóxido de carbono', stock: 'óxido de carbono(II)', trad: null } },
  'CO2':   { clase: 'oxido-acido', estado: 'g', enlace: 'covalente', nombres: { sis: 'dióxido de carbono', stock: 'óxido de carbono(IV)', trad: 'anhídrido carbónico' } },
  'SO2':   { clase: 'oxido-acido', estado: 'g', enlace: 'covalente', nombres: { sis: 'dióxido de azufre', stock: 'óxido de azufre(IV)', trad: 'anhídrido sulfuroso' } },
  'SO3':   { clase: 'oxido-acido', estado: 'l', enlace: 'covalente', nombres: { sis: 'trióxido de azufre', stock: 'óxido de azufre(VI)', trad: 'anhídrido sulfúrico' }, nota: 'Funde a 17 grados Celsius y hierve a 45: a 25 grados es líquido; en las reacciones industriales se trabaja como gas.' },
  'NO':    { clase: 'oxido-neutro', estado: 'g', enlace: 'covalente', nombres: { sis: 'monóxido de nitrógeno', stock: 'óxido de nitrógeno(II)', trad: null, comun: 'óxido nítrico' } },
  'NO2':   { clase: 'oxido-acido', estado: 'g', enlace: 'covalente', nombres: { sis: 'dióxido de nitrógeno', stock: 'óxido de nitrógeno(IV)', trad: null }, nota: 'Con agua da una mezcla de ácidos (nítrico y nitroso): no tiene nombre de anhídrido.' },
  'N2O':   { clase: 'oxido-neutro', estado: 'g', enlace: 'covalente', nombres: { sis: 'monóxido de dinitrógeno', stock: 'óxido de nitrógeno(I)', trad: null, comun: 'óxido nitroso' }, alias: ['gas hilarante'] },
  'N2O3':  { clase: 'oxido-acido', estado: 'g', enlace: 'covalente', nombres: { sis: 'trióxido de dinitrógeno', stock: 'óxido de nitrógeno(III)', trad: 'anhídrido nitroso' }, nota: 'Solo es estable por debajo de 3 grados Celsius (líquido azul); a temperatura ambiente se descompone en gases.' },
  'N2O5':  { clase: 'oxido-acido', estado: 's', enlace: 'covalente', nombres: { sis: 'pentóxido de dinitrógeno', stock: 'óxido de nitrógeno(V)', trad: 'anhídrido nítrico' } },
  'P2O3':  { clase: 'oxido-acido', estado: 's', enlace: 'covalente', nombres: { sis: 'trióxido de difósforo', stock: 'óxido de fósforo(III)', trad: 'anhídrido fosforoso' }, nota: 'Fórmula empírica: la molécula real tiene el doble de átomos (tetrafósforo hexaóxido). Funde a 24 grados Celsius.' },
  'P2O5':  { clase: 'oxido-acido', estado: 's', enlace: 'covalente', nombres: { sis: 'pentóxido de difósforo', stock: 'óxido de fósforo(V)', trad: 'anhídrido fosfórico' }, nota: 'Fórmula empírica: la molécula real tiene el doble de átomos.' },
  'Cl2O':  { clase: 'oxido-acido', estado: 'g', enlace: 'covalente', nombres: { sis: 'monóxido de dicloro', stock: 'óxido de cloro(I)', trad: 'anhídrido hipocloroso' } },
  'Cl2O3': { clase: 'oxido-acido', estado: null, enlace: 'covalente', noAislado: true, nombres: { sis: 'trióxido de dicloro', stock: 'óxido de cloro(III)', trad: 'anhídrido cloroso' }, nota: 'Solo se ha obtenido a baja temperatura (explota por encima de 0 grados Celsius): úsese solo en nomenclatura.' },
  'Cl2O5': { clase: 'oxido-acido', estado: null, enlace: 'covalente', noAislado: true, nombres: { sis: 'pentóxido de dicloro', stock: 'óxido de cloro(V)', trad: 'anhídrido clórico' }, nota: 'Fórmula de los ejercicios de nomenclatura; no se ha aislado: úsese solo en nomenclatura.' },
  'Cl2O7': { clase: 'oxido-acido', estado: 'l', enlace: 'covalente', nombres: { sis: 'heptóxido de dicloro', stock: 'óxido de cloro(VII)', trad: 'anhídrido perclórico' } },
  'SiO2':  { clase: 'oxido-acido', estado: 's', enlace: 'covalente', nombres: { sis: 'dióxido de silicio', stock: 'óxido de silicio', trad: 'anhídrido silícico', comun: 'sílice' }, alias: ['óxido de silicio(IV)'], nota: 'Sólido de red covalente (no forma moléculas).' },

  /* ── Peróxidos ───────────────────────────────────────────────────────────────────────────────────── */
  'H2O2':  { clase: 'peroxido', estado: 'l', enlace: 'covalente', nombres: { sis: 'dióxido de dihidrógeno', stock: 'peróxido de hidrógeno', trad: 'peróxido de hidrógeno', comun: 'agua oxigenada' } },
  'Na2O2': { clase: 'peroxido', iones: ['Na^+', 'O2^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'dióxido de disodio', stock: 'peróxido de sodio', trad: 'peróxido de sodio' } },
  'BaO2':  { clase: 'peroxido', iones: ['Ba^2+', 'O2^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'dióxido de bario', stock: 'peróxido de bario', trad: 'peróxido de bario' } },

  /* ── Hidruros metálicos ──────────────────────────────────────────────────────────────────────────── */
  'LiH':   { clase: 'hidruro-metalico', iones: ['Li^+', 'H^-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'hidruro de litio', stock: 'hidruro de litio', trad: 'hidruro de litio' } },
  'NaH':   { clase: 'hidruro-metalico', iones: ['Na^+', 'H^-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'hidruro de sodio', stock: 'hidruro de sodio', trad: 'hidruro de sodio' } },
  'KH':    { clase: 'hidruro-metalico', iones: ['K^+', 'H^-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'hidruro de potasio', stock: 'hidruro de potasio', trad: 'hidruro de potasio' } },
  'CaH2':  { clase: 'hidruro-metalico', iones: ['Ca^2+', 'H^-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'dihidruro de calcio', stock: 'hidruro de calcio', trad: 'hidruro de calcio' } },
  'MgH2':  { clase: 'hidruro-metalico', iones: ['Mg^2+', 'H^-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'dihidruro de magnesio', stock: 'hidruro de magnesio', trad: 'hidruro de magnesio' } },
  'AlH3':  { clase: 'hidruro-metalico', iones: ['Al^3+', 'H^-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'trihidruro de aluminio', stock: 'hidruro de aluminio', trad: 'hidruro de aluminio' }, nota: 'Sólido polimérico con enlaces covalentes: no usarlo como ejemplo de enlace iónico.' },

  /* ── Hidruros no metálicos ───────────────────────────────────────────────────────────────────────── */
  'NH3':   { clase: 'hidruro-no-metalico', estado: 'g', enlace: 'covalente', nombres: { sis: 'trihidruro de nitrógeno', stock: null, trad: null, comun: 'amoníaco' }, alias: ['amoniaco', 'azano'] },
  'CH4':   { clase: 'hidruro-no-metalico', estado: 'g', enlace: 'covalente', nombres: { sis: 'tetrahidruro de carbono', stock: null, trad: null, comun: 'metano' } },
  'PH3':   { clase: 'hidruro-no-metalico', estado: 'g', enlace: 'covalente', nombres: { sis: 'trihidruro de fósforo', stock: null, trad: null, comun: 'fosfina' }, alias: ['fosfano'] },
  'H2O':   { clase: 'hidruro-no-metalico', estado: 'l', enlace: 'covalente', nombres: { sis: null, stock: null, trad: null, comun: 'agua' }, alias: ['oxidano', 'monóxido de dihidrógeno', 'óxido de dihidrógeno'] },
  'SiH4':  { clase: 'hidruro-no-metalico', estado: 'g', enlace: 'covalente', nombres: { sis: 'tetrahidruro de silicio', stock: null, trad: null, comun: 'silano' } },

  /* ── Hidrácidos ──────────────────────────────────────────────────────────────────────────────────── */
  'HF':    { clase: 'hidracido', estado: 'g', enlace: 'covalente', nombres: { sis: 'fluoruro de hidrógeno', stock: null, trad: null, ac: 'ácido fluorhídrico' }, nota: 'Hierve a 20 grados Celsius: a 25 grados es gas.' },
  'HCl':   { clase: 'hidracido', estado: 'g', enlace: 'covalente', nombres: { sis: 'cloruro de hidrógeno', stock: null, trad: null, ac: 'ácido clorhídrico' } },
  'HBr':   { clase: 'hidracido', estado: 'g', enlace: 'covalente', nombres: { sis: 'bromuro de hidrógeno', stock: null, trad: null, ac: 'ácido bromhídrico' } },
  'HI':    { clase: 'hidracido', estado: 'g', enlace: 'covalente', nombres: { sis: 'yoduro de hidrógeno', stock: null, trad: null, ac: 'ácido yodhídrico' } },
  'H2S':   { clase: 'hidracido', estado: 'g', enlace: 'covalente', nombres: { sis: 'sulfuro de dihidrógeno', stock: null, trad: null, ac: 'ácido sulfhídrico' }, alias: ['sulfuro de hidrógeno'] },

  /* ── Sales binarias ──────────────────────────────────────────────────────────────────────────────── */
  'NaCl':  { clase: 'sal-binaria', iones: ['Na^+', 'Cl^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'cloruro de sodio', stock: 'cloruro de sodio', trad: 'cloruro de sodio', comun: 'sal común' }, alias: ['sal de mesa'] },
  'KCl':   { clase: 'sal-binaria', iones: ['K^+', 'Cl^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'cloruro de potasio', stock: 'cloruro de potasio', trad: 'cloruro de potasio' } },
  'LiCl':  { clase: 'sal-binaria', iones: ['Li^+', 'Cl^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'cloruro de litio', stock: 'cloruro de litio', trad: 'cloruro de litio' } },
  'NaBr':  { clase: 'sal-binaria', iones: ['Na^+', 'Br^-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'bromuro de sodio', stock: 'bromuro de sodio', trad: 'bromuro de sodio' } },
  'KBr':   { clase: 'sal-binaria', iones: ['K^+', 'Br^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'bromuro de potasio', stock: 'bromuro de potasio', trad: 'bromuro de potasio' } },
  'KI':    { clase: 'sal-binaria', iones: ['K^+', 'I^-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'yoduro de potasio', stock: 'yoduro de potasio', trad: 'yoduro de potasio' } },
  'NaI':   { clase: 'sal-binaria', iones: ['Na^+', 'I^-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'yoduro de sodio', stock: 'yoduro de sodio', trad: 'yoduro de sodio' } },
  'NaF':   { clase: 'sal-binaria', iones: ['Na^+', 'F^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'fluoruro de sodio', stock: 'fluoruro de sodio', trad: 'fluoruro de sodio' } },
  'KF':    { clase: 'sal-binaria', iones: ['K^+', 'F^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'fluoruro de potasio', stock: 'fluoruro de potasio', trad: 'fluoruro de potasio' } },
  'CaF2':  { clase: 'sal-binaria', iones: ['Ca^2+', 'F^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'difluoruro de calcio', stock: 'fluoruro de calcio', trad: 'fluoruro de calcio' } },
  'CaCl2': { clase: 'sal-binaria', iones: ['Ca^2+', 'Cl^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'dicloruro de calcio', stock: 'cloruro de calcio', trad: 'cloruro de calcio' } },
  'MgCl2': { clase: 'sal-binaria', iones: ['Mg^2+', 'Cl^-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'dicloruro de magnesio', stock: 'cloruro de magnesio', trad: 'cloruro de magnesio' } },
  'BaCl2': { clase: 'sal-binaria', iones: ['Ba^2+', 'Cl^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'dicloruro de bario', stock: 'cloruro de bario', trad: 'cloruro de bario' } },
  'AlCl3': { clase: 'sal-binaria', iones: ['Al^3+', 'Cl^-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'tricloruro de aluminio', stock: 'cloruro de aluminio', trad: 'cloruro de aluminio' } },
  'ZnCl2': { clase: 'sal-binaria', iones: ['Zn^2+', 'Cl^-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'dicloruro de cinc', stock: 'cloruro de cinc', trad: 'cloruro de cinc' }, alias: ['cloruro de zinc', 'dicloruro de zinc'] },
  'FeCl2': { clase: 'sal-binaria', iones: ['Fe^2+', 'Cl^-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'dicloruro de hierro', stock: 'cloruro de hierro(II)', trad: 'cloruro ferroso' } },
  'FeCl3': { clase: 'sal-binaria', iones: ['Fe^3+', 'Cl^-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'tricloruro de hierro', stock: 'cloruro de hierro(III)', trad: 'cloruro férrico' } },
  'CuCl':  { clase: 'sal-binaria', iones: ['Cu^+', 'Cl^-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'cloruro de cobre', stock: 'cloruro de cobre(I)', trad: 'cloruro cuproso' } },
  'CuCl2': { clase: 'sal-binaria', iones: ['Cu^2+', 'Cl^-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'dicloruro de cobre', stock: 'cloruro de cobre(II)', trad: 'cloruro cúprico' } },
  'AgCl':  { clase: 'sal-binaria', iones: ['Ag^+', 'Cl^-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'cloruro de plata', stock: 'cloruro de plata', trad: 'cloruro de plata' } },
  'AgBr':  { clase: 'sal-binaria', iones: ['Ag^+', 'Br^-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'bromuro de plata', stock: 'bromuro de plata', trad: 'bromuro de plata' } },
  'AgI':   { clase: 'sal-binaria', iones: ['Ag^+', 'I^-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'yoduro de plata', stock: 'yoduro de plata', trad: 'yoduro de plata' } },
  'PbI2':  { clase: 'sal-binaria', iones: ['Pb^2+', 'I^-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'diyoduro de plomo', stock: 'yoduro de plomo(II)', trad: 'yoduro plumboso' } },
  'PbCl2': { clase: 'sal-binaria', iones: ['Pb^2+', 'Cl^-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'dicloruro de plomo', stock: 'cloruro de plomo(II)', trad: 'cloruro plumboso' } },
  'SnCl2': { clase: 'sal-binaria', iones: ['Sn^2+', 'Cl^-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'dicloruro de estaño', stock: 'cloruro de estaño(II)', trad: 'cloruro estannoso' } },
  'SnCl4': { clase: 'sal-binaria', iones: ['Sn^4+', 'Cl^-'], estado: 'l', enlace: 'covalente', enlaceDudoso: true, nombres: { sis: 'tetracloruro de estaño', stock: 'cloruro de estaño(IV)', trad: 'cloruro estánnico' }, nota: 'Es un líquido molecular: los iones solo sirven para la nomenclatura y el intercambio de cargas.' },
  'HgCl2': { clase: 'sal-binaria', iones: ['Hg^2+', 'Cl^-'], estado: 's', enlace: 'covalente', enlaceDudoso: true, nombres: { sis: 'dicloruro de mercurio', stock: 'cloruro de mercurio(II)', trad: 'cloruro mercúrico' }, nota: 'Sólido formado por moléculas lineales: los iones solo sirven para la nomenclatura y el intercambio de cargas.' },
  'NH4Cl': { clase: 'sal-binaria', iones: ['NH4^+', 'Cl^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'cloruro de amonio', stock: 'cloruro de amonio', trad: 'cloruro de amonio' }, nota: 'Sal de un catión poliatómico: tiene tres elementos, pero se nombra como sal binaria.' },
  'Na2S':  { clase: 'sal-binaria', iones: ['Na^+', 'S^2-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'sulfuro de disodio', stock: 'sulfuro de sodio', trad: 'sulfuro de sodio' } },
  'K2S':   { clase: 'sal-binaria', iones: ['K^+', 'S^2-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'sulfuro de dipotasio', stock: 'sulfuro de potasio', trad: 'sulfuro de potasio' } },
  'CaS':   { clase: 'sal-binaria', iones: ['Ca^2+', 'S^2-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'sulfuro de calcio', stock: 'sulfuro de calcio', trad: 'sulfuro de calcio' } },
  'ZnS':   { clase: 'sal-binaria', iones: ['Zn^2+', 'S^2-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'sulfuro de cinc', stock: 'sulfuro de cinc', trad: 'sulfuro de cinc' }, alias: ['sulfuro de zinc'] },
  'FeS':   { clase: 'sal-binaria', iones: ['Fe^2+', 'S^2-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'sulfuro de hierro', stock: 'sulfuro de hierro(II)', trad: 'sulfuro ferroso' }, alias: ['monosulfuro de hierro'] },
  'PbS':   { clase: 'sal-binaria', iones: ['Pb^2+', 'S^2-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'sulfuro de plomo', stock: 'sulfuro de plomo(II)', trad: 'sulfuro plumboso' }, alias: ['monosulfuro de plomo'] },
  'CuS':   { clase: 'sal-binaria', iones: ['Cu^2+', 'S^2-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'sulfuro de cobre', stock: 'sulfuro de cobre(II)', trad: 'sulfuro cúprico' }, alias: ['monosulfuro de cobre'] },
  'Al2S3': { clase: 'sal-binaria', iones: ['Al^3+', 'S^2-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'trisulfuro de dialuminio', stock: 'sulfuro de aluminio', trad: 'sulfuro de aluminio' } },
  'MnCl2': { clase: 'sal-binaria', iones: ['Mn^2+', 'Cl^-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'dicloruro de manganeso', stock: 'cloruro de manganeso(II)', trad: 'cloruro manganoso' } },
  'Mg3N2': { clase: 'sal-binaria', iones: ['Mg^2+', 'N^3-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'dinitruro de trimagnesio', stock: 'nitruro de magnesio', trad: 'nitruro de magnesio' } },
  'Li3N':  { clase: 'sal-binaria', iones: ['Li^+', 'N^3-'], estado: 's', enlace: 'ionico', nombres: { sis: 'nitruro de trilitio', stock: 'nitruro de litio', trad: 'nitruro de litio' } },
  'Ca3P2': { clase: 'sal-binaria', iones: ['Ca^2+', 'P^3-'], estado: 's', enlace: 'ionico', enlaceDudoso: true, nombres: { sis: 'difosfuro de tricalcio', stock: 'fosfuro de calcio', trad: 'fosfuro de calcio' } },

  /* ── Hidróxidos ──────────────────────────────────────────────────────────────────────────────────── */
  'LiOH':    { clase: 'hidroxido', iones: ['Li^+', 'OH^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'hidróxido de litio', stock: 'hidróxido de litio', trad: 'hidróxido de litio' } },
  'NaOH':    { clase: 'hidroxido', iones: ['Na^+', 'OH^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'hidróxido de sodio', stock: 'hidróxido de sodio', trad: 'hidróxido de sodio', comun: 'soda cáustica' }, alias: ['sosa cáustica'] },
  'KOH':     { clase: 'hidroxido', iones: ['K^+', 'OH^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'hidróxido de potasio', stock: 'hidróxido de potasio', trad: 'hidróxido de potasio' } },
  'Mg(OH)2': { clase: 'hidroxido', iones: ['Mg^2+', 'OH^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'dihidróxido de magnesio', stock: 'hidróxido de magnesio', trad: 'hidróxido de magnesio' } },
  'Ca(OH)2': { clase: 'hidroxido', iones: ['Ca^2+', 'OH^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'dihidróxido de calcio', stock: 'hidróxido de calcio', trad: 'hidróxido de calcio', comun: 'cal apagada' } },
  'Ba(OH)2': { clase: 'hidroxido', iones: ['Ba^2+', 'OH^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'dihidróxido de bario', stock: 'hidróxido de bario', trad: 'hidróxido de bario' } },
  'Al(OH)3': { clase: 'hidroxido', iones: ['Al^3+', 'OH^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'trihidróxido de aluminio', stock: 'hidróxido de aluminio', trad: 'hidróxido de aluminio' } },
  'Fe(OH)2': { clase: 'hidroxido', iones: ['Fe^2+', 'OH^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'dihidróxido de hierro', stock: 'hidróxido de hierro(II)', trad: 'hidróxido ferroso' } },
  'Fe(OH)3': { clase: 'hidroxido', iones: ['Fe^3+', 'OH^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'trihidróxido de hierro', stock: 'hidróxido de hierro(III)', trad: 'hidróxido férrico' } },
  'CuOH':    { clase: 'hidroxido', iones: ['Cu^+', 'OH^-'], estado: null, enlace: 'ionico', noAislado: true, nombres: { sis: 'hidróxido de cobre', stock: 'hidróxido de cobre(I)', trad: 'hidróxido cuproso' }, nota: 'Inestable: no se ha aislado como sólido puro. Úsese solo en nomenclatura.' },
  'Cu(OH)2': { clase: 'hidroxido', iones: ['Cu^2+', 'OH^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'dihidróxido de cobre', stock: 'hidróxido de cobre(II)', trad: 'hidróxido cúprico' } },
  'Zn(OH)2': { clase: 'hidroxido', iones: ['Zn^2+', 'OH^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'dihidróxido de cinc', stock: 'hidróxido de cinc', trad: 'hidróxido de cinc' }, alias: ['hidróxido de zinc', 'dihidróxido de zinc'] },
  'Pb(OH)2': { clase: 'hidroxido', iones: ['Pb^2+', 'OH^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'dihidróxido de plomo', stock: 'hidróxido de plomo(II)', trad: 'hidróxido plumboso' } },
  'Ni(OH)2': { clase: 'hidroxido', iones: ['Ni^2+', 'OH^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'dihidróxido de níquel', stock: 'hidróxido de níquel(II)', trad: 'hidróxido niqueloso' } },
  'Sn(OH)2': { clase: 'hidroxido', iones: ['Sn^2+', 'OH^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'dihidróxido de estaño', stock: 'hidróxido de estaño(II)', trad: 'hidróxido estannoso' } },

  /* ── Oxácidos ────────────────────────────────────────────────────────────────────────────────────── */
  'H2CO3': { clase: 'oxacido', estado: 'ac', enlace: 'covalente', nombres: { sis: 'trioxocarbonato(IV) de hidrógeno', stock: null, trad: 'ácido carbónico' }, alias: ['dihidrogeno(trioxidocarbonato)'], nota: 'Solo existe en disolución acuosa (se descompone en agua y dióxido de carbono).' },
  'HNO3':  { clase: 'oxacido', estado: 'l', enlace: 'covalente', nombres: { sis: 'trioxonitrato(V) de hidrógeno', stock: null, trad: 'ácido nítrico' }, alias: ['hidrogeno(trioxidonitrato)'] },
  'HNO2':  { clase: 'oxacido', estado: 'ac', enlace: 'covalente', nombres: { sis: 'dioxonitrato(III) de hidrógeno', stock: null, trad: 'ácido nitroso' }, alias: ['hidrogeno(dioxidonitrato)'], nota: 'Solo existe en disolución acuosa diluida.' },
  'H2SO4': { clase: 'oxacido', estado: 'l', enlace: 'covalente', nombres: { sis: 'tetraoxosulfato(VI) de hidrógeno', stock: null, trad: 'ácido sulfúrico' }, alias: ['dihidrogeno(tetraoxidosulfato)'] },
  'H2SO3': { clase: 'oxacido', estado: 'ac', enlace: 'covalente', nombres: { sis: 'trioxosulfato(IV) de hidrógeno', stock: null, trad: 'ácido sulfuroso' }, alias: ['dihidrogeno(trioxidosulfato)'], nota: 'Solo existe en disolución acuosa (dióxido de azufre disuelto).' },
  'H3PO4': { clase: 'oxacido', estado: 's', enlace: 'covalente', nombres: { sis: 'tetraoxofosfato(V) de hidrógeno', stock: null, trad: 'ácido fosfórico' }, alias: ['trihidrogeno(tetraoxidofosfato)', 'ácido ortofosfórico'], nota: 'Funde a 42 grados Celsius; se vende como disolución concentrada.' },
  'HClO':  { clase: 'oxacido', estado: 'ac', enlace: 'covalente', nombres: { sis: 'oxoclorato(I) de hidrógeno', stock: null, trad: 'ácido hipocloroso' }, alias: ['hidrogeno(oxidoclorato)'], nota: 'Solo existe en disolución acuosa.' },
  'HClO2': { clase: 'oxacido', estado: 'ac', enlace: 'covalente', nombres: { sis: 'dioxoclorato(III) de hidrógeno', stock: null, trad: 'ácido cloroso' }, alias: ['hidrogeno(dioxidoclorato)'], nota: 'Solo existe en disolución acuosa y es inestable.' },
  'HClO3': { clase: 'oxacido', estado: 'ac', enlace: 'covalente', nombres: { sis: 'trioxoclorato(V) de hidrógeno', stock: null, trad: 'ácido clórico' }, alias: ['hidrogeno(trioxidoclorato)'], nota: 'Solo existe en disolución acuosa.' },
  'HClO4': { clase: 'oxacido', estado: 'l', enlace: 'covalente', nombres: { sis: 'tetraoxoclorato(VII) de hidrógeno', stock: null, trad: 'ácido perclórico' }, alias: ['hidrogeno(tetraoxidoclorato)'] },
  'HBrO3': { clase: 'oxacido', estado: 'ac', enlace: 'covalente', nombres: { sis: 'trioxobromato(V) de hidrógeno', stock: null, trad: 'ácido brómico' }, alias: ['hidrogeno(trioxidobromato)'], nota: 'Solo existe en disolución acuosa.' },
  'HIO3':  { clase: 'oxacido', estado: 's', enlace: 'covalente', nombres: { sis: 'trioxoyodato(V) de hidrógeno', stock: null, trad: 'ácido yódico' }, alias: ['hidrogeno(trioxidoyodato)'] },

  /* ── Oxisales ────────────────────────────────────────────────────────────────────────────────────── */
  'NaNO3':     { clase: 'oxisal', iones: ['Na^+', 'NO3^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'trioxonitrato(V) de sodio', stock: 'nitrato de sodio', trad: 'nitrato de sodio' } },
  'KNO3':      { clase: 'oxisal', iones: ['K^+', 'NO3^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'trioxonitrato(V) de potasio', stock: 'nitrato de potasio', trad: 'nitrato de potasio' } },
  'AgNO3':     { clase: 'oxisal', iones: ['Ag^+', 'NO3^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'trioxonitrato(V) de plata', stock: 'nitrato de plata', trad: 'nitrato de plata' } },
  'Ca(NO3)2':  { clase: 'oxisal', iones: ['Ca^2+', 'NO3^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'trioxonitrato(V) de calcio', stock: 'nitrato de calcio', trad: 'nitrato de calcio' } },
  'Cu(NO3)2':  { clase: 'oxisal', iones: ['Cu^2+', 'NO3^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'trioxonitrato(V) de cobre(II)', stock: 'nitrato de cobre(II)', trad: 'nitrato cúprico' } },
  'Pb(NO3)2':  { clase: 'oxisal', iones: ['Pb^2+', 'NO3^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'trioxonitrato(V) de plomo(II)', stock: 'nitrato de plomo(II)', trad: 'nitrato plumboso' } },
  'Fe(NO3)3':  { clase: 'oxisal', iones: ['Fe^3+', 'NO3^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'trioxonitrato(V) de hierro(III)', stock: 'nitrato de hierro(III)', trad: 'nitrato férrico' } },
  'Mg(NO3)2':  { clase: 'oxisal', iones: ['Mg^2+', 'NO3^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'trioxonitrato(V) de magnesio', stock: 'nitrato de magnesio', trad: 'nitrato de magnesio' } },
  'Zn(NO3)2':  { clase: 'oxisal', iones: ['Zn^2+', 'NO3^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'trioxonitrato(V) de cinc', stock: 'nitrato de cinc', trad: 'nitrato de cinc' }, alias: ['nitrato de zinc'] },
  'Ba(NO3)2':  { clase: 'oxisal', iones: ['Ba^2+', 'NO3^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'trioxonitrato(V) de bario', stock: 'nitrato de bario', trad: 'nitrato de bario' } },
  'NaNO2':     { clase: 'oxisal', iones: ['Na^+', 'NO2^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'dioxonitrato(III) de sodio', stock: 'nitrito de sodio', trad: 'nitrito de sodio' } },
  'KNO2':      { clase: 'oxisal', iones: ['K^+', 'NO2^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'dioxonitrato(III) de potasio', stock: 'nitrito de potasio', trad: 'nitrito de potasio' } },
  'Na2SO4':    { clase: 'oxisal', iones: ['Na^+', 'SO4^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'tetraoxosulfato(VI) de sodio', stock: 'sulfato de sodio', trad: 'sulfato de sodio' } },
  'K2SO4':     { clase: 'oxisal', iones: ['K^+', 'SO4^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'tetraoxosulfato(VI) de potasio', stock: 'sulfato de potasio', trad: 'sulfato de potasio' } },
  'CaSO4':     { clase: 'oxisal', iones: ['Ca^2+', 'SO4^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'tetraoxosulfato(VI) de calcio', stock: 'sulfato de calcio', trad: 'sulfato de calcio' } },
  'BaSO4':     { clase: 'oxisal', iones: ['Ba^2+', 'SO4^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'tetraoxosulfato(VI) de bario', stock: 'sulfato de bario', trad: 'sulfato de bario' } },
  'CuSO4':     { clase: 'oxisal', iones: ['Cu^2+', 'SO4^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'tetraoxosulfato(VI) de cobre(II)', stock: 'sulfato de cobre(II)', trad: 'sulfato cúprico' } },
  'FeSO4':     { clase: 'oxisal', iones: ['Fe^2+', 'SO4^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'tetraoxosulfato(VI) de hierro(II)', stock: 'sulfato de hierro(II)', trad: 'sulfato ferroso' } },
  'Fe2(SO4)3': { clase: 'oxisal', iones: ['Fe^3+', 'SO4^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'tetraoxosulfato(VI) de hierro(III)', stock: 'sulfato de hierro(III)', trad: 'sulfato férrico' } },
  'Al2(SO4)3': { clase: 'oxisal', iones: ['Al^3+', 'SO4^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'tetraoxosulfato(VI) de aluminio', stock: 'sulfato de aluminio', trad: 'sulfato de aluminio' } },
  'ZnSO4':     { clase: 'oxisal', iones: ['Zn^2+', 'SO4^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'tetraoxosulfato(VI) de cinc', stock: 'sulfato de cinc', trad: 'sulfato de cinc' }, alias: ['sulfato de zinc'] },
  'MgSO4':     { clase: 'oxisal', iones: ['Mg^2+', 'SO4^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'tetraoxosulfato(VI) de magnesio', stock: 'sulfato de magnesio', trad: 'sulfato de magnesio' } },
  'Na2SO3':    { clase: 'oxisal', iones: ['Na^+', 'SO3^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'trioxosulfato(IV) de sodio', stock: 'sulfito de sodio', trad: 'sulfito de sodio' } },
  'Na2CO3':    { clase: 'oxisal', iones: ['Na^+', 'CO3^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'trioxocarbonato(IV) de sodio', stock: 'carbonato de sodio', trad: 'carbonato de sodio' } },
  'K2CO3':     { clase: 'oxisal', iones: ['K^+', 'CO3^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'trioxocarbonato(IV) de potasio', stock: 'carbonato de potasio', trad: 'carbonato de potasio' } },
  'CaCO3':     { clase: 'oxisal', iones: ['Ca^2+', 'CO3^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'trioxocarbonato(IV) de calcio', stock: 'carbonato de calcio', trad: 'carbonato de calcio' } },
  'MgCO3':     { clase: 'oxisal', iones: ['Mg^2+', 'CO3^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'trioxocarbonato(IV) de magnesio', stock: 'carbonato de magnesio', trad: 'carbonato de magnesio' } },
  'BaCO3':     { clase: 'oxisal', iones: ['Ba^2+', 'CO3^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'trioxocarbonato(IV) de bario', stock: 'carbonato de bario', trad: 'carbonato de bario' } },
  'Na3PO4':    { clase: 'oxisal', iones: ['Na^+', 'PO4^3-'], estado: 's', enlace: 'ionico', nombres: { sis: 'tetraoxofosfato(V) de sodio', stock: 'fosfato de sodio', trad: 'fosfato de sodio' } },
  'K3PO4':     { clase: 'oxisal', iones: ['K^+', 'PO4^3-'], estado: 's', enlace: 'ionico', nombres: { sis: 'tetraoxofosfato(V) de potasio', stock: 'fosfato de potasio', trad: 'fosfato de potasio' } },
  'Ca3(PO4)2': { clase: 'oxisal', iones: ['Ca^2+', 'PO4^3-'], estado: 's', enlace: 'ionico', nombres: { sis: 'tetraoxofosfato(V) de calcio', stock: 'fosfato de calcio', trad: 'fosfato de calcio' } },
  'NaClO':     { clase: 'oxisal', iones: ['Na^+', 'ClO^-'], estado: 'ac', enlace: 'ionico', nombres: { sis: 'oxoclorato(I) de sodio', stock: 'hipoclorito de sodio', trad: 'hipoclorito de sodio' }, nota: 'Se usa en disolución (lejía o cloro de uso doméstico); el sólido anhidro es inestable.' },
  'NaClO2':    { clase: 'oxisal', iones: ['Na^+', 'ClO2^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'dioxoclorato(III) de sodio', stock: 'clorito de sodio', trad: 'clorito de sodio' } },
  'KClO3':     { clase: 'oxisal', iones: ['K^+', 'ClO3^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'trioxoclorato(V) de potasio', stock: 'clorato de potasio', trad: 'clorato de potasio' } },
  'KClO4':     { clase: 'oxisal', iones: ['K^+', 'ClO4^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'tetraoxoclorato(VII) de potasio', stock: 'perclorato de potasio', trad: 'perclorato de potasio' } },
  'KMnO4':     { clase: 'oxisal', iones: ['K^+', 'MnO4^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'tetraoxomanganato(VII) de potasio', stock: 'permanganato de potasio', trad: 'permanganato de potasio' } },
  'K2CrO4':    { clase: 'oxisal', iones: ['K^+', 'CrO4^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'tetraoxocromato(VI) de potasio', stock: 'cromato de potasio', trad: 'cromato de potasio' } },
  'K2Cr2O7':   { clase: 'oxisal', iones: ['K^+', 'Cr2O7^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'heptaoxodicromato(VI) de potasio', stock: 'dicromato de potasio', trad: 'dicromato de potasio' } },
  '(NH4)2SO4': { clase: 'oxisal', iones: ['NH4^+', 'SO4^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'tetraoxosulfato(VI) de amonio', stock: 'sulfato de amonio', trad: 'sulfato de amonio' } },
  'NH4NO3':    { clase: 'oxisal', iones: ['NH4^+', 'NO3^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'trioxonitrato(V) de amonio', stock: 'nitrato de amonio', trad: 'nitrato de amonio' } },
  '(NH4)2CO3': { clase: 'oxisal', iones: ['NH4^+', 'CO3^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'trioxocarbonato(IV) de amonio', stock: 'carbonato de amonio', trad: 'carbonato de amonio' } },
  'CH3COONa':  { clase: 'oxisal', iones: ['Na^+', 'CH3COO^-'], estado: 's', enlace: 'ionico', nombres: { sis: null, stock: 'acetato de sodio', trad: 'acetato de sodio' }, alias: ['etanoato de sodio'], nota: 'El anión se escribe primero en la fórmula por costumbre de la química orgánica.' },
  'CuSO4*5H2O':{ clase: 'oxisal', iones: ['Cu^2+', 'SO4^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'tetraoxosulfato(VI) de cobre(II) pentahidratado', stock: 'sulfato de cobre(II) pentahidratado', trad: 'sulfato cúprico pentahidratado' }, alias: ['sulfato de cobre(II) pentahidrato', 'sulfato de cobre(II)-agua (1/5)'], nota: 'Hidrato: cinco moléculas de agua por cada unidad de sulfato de cobre(II).' },

  /* ── Sales ácidas ────────────────────────────────────────────────────────────────────────────────── */
  'NaHCO3':    { clase: 'sal-acida', iones: ['Na^+', 'HCO3^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'hidrogenotrioxocarbonato(IV) de sodio', stock: 'hidrogenocarbonato de sodio', trad: 'bicarbonato de sodio' }, alias: ['carbonato ácido de sodio'] },
  'KHCO3':     { clase: 'sal-acida', iones: ['K^+', 'HCO3^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'hidrogenotrioxocarbonato(IV) de potasio', stock: 'hidrogenocarbonato de potasio', trad: 'bicarbonato de potasio' }, alias: ['carbonato ácido de potasio'] },
  'Ca(HCO3)2': { clase: 'sal-acida', iones: ['Ca^2+', 'HCO3^-'], estado: 'ac', enlace: 'ionico', nombres: { sis: 'hidrogenotrioxocarbonato(IV) de calcio', stock: 'hidrogenocarbonato de calcio', trad: 'bicarbonato de calcio' }, alias: ['carbonato ácido de calcio'], nota: 'Solo existe en disolución acuosa (agua dura); no se aísla como sólido.' },
  'NaHSO4':    { clase: 'sal-acida', iones: ['Na^+', 'HSO4^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'hidrogenotetraoxosulfato(VI) de sodio', stock: 'hidrogenosulfato de sodio', trad: 'bisulfato de sodio' }, alias: ['sulfato ácido de sodio'] },
  'KHSO4':     { clase: 'sal-acida', iones: ['K^+', 'HSO4^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'hidrogenotetraoxosulfato(VI) de potasio', stock: 'hidrogenosulfato de potasio', trad: 'bisulfato de potasio' }, alias: ['sulfato ácido de potasio'] },
  'NaH2PO4':   { clase: 'sal-acida', iones: ['Na^+', 'H2PO4^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'dihidrogenotetraoxofosfato(V) de sodio', stock: 'dihidrogenofosfato de sodio', trad: 'fosfato diácido de sodio' } },
  'Na2HPO4':   { clase: 'sal-acida', iones: ['Na^+', 'HPO4^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'hidrogenotetraoxofosfato(V) de sodio', stock: 'hidrogenofosfato de sodio', trad: 'fosfato ácido de sodio' }, alias: ['fosfato monoácido de sodio'] },

  /* ── Sales básicas ───────────────────────────────────────────────────────────────────────────────── */
  'Mg(OH)Cl':  { clase: 'sal-basica', iones: ['Mg^2+', 'OH^-', 'Cl^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'hidroxicloruro de magnesio', stock: 'hidroxicloruro de magnesio', trad: 'cloruro básico de magnesio' }, alias: ['cloruro hidróxido de magnesio'] },
  'Ca(OH)Cl':  { clase: 'sal-basica', iones: ['Ca^2+', 'OH^-', 'Cl^-'], estado: 's', enlace: 'ionico', nombres: { sis: 'hidroxicloruro de calcio', stock: 'hidroxicloruro de calcio', trad: 'cloruro básico de calcio' }, alias: ['cloruro hidróxido de calcio'] },
  'Al(OH)SO4': { clase: 'sal-basica', iones: ['Al^3+', 'OH^-', 'SO4^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'hidroxitetraoxosulfato(VI) de aluminio', stock: 'hidroxisulfato de aluminio', trad: 'sulfato básico de aluminio' }, alias: ['hidróxido sulfato de aluminio'] },

  /* ── Sales dobles ────────────────────────────────────────────────────────────────────────────────── */
  'KNaSO4':    { clase: 'sal-doble', iones: ['K^+', 'Na^+', 'SO4^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'tetraoxosulfato(VI) de potasio y sodio', stock: 'sulfato de potasio y sodio', trad: 'sulfato doble de potasio y sodio' }, alias: ['sulfato de sodio y potasio', 'sulfato doble de sodio y potasio'] },
  'NaKCO3':    { clase: 'sal-doble', iones: ['Na^+', 'K^+', 'CO3^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'trioxocarbonato(IV) de sodio y potasio', stock: 'carbonato de sodio y potasio', trad: 'carbonato doble de sodio y potasio' }, alias: ['carbonato de potasio y sodio', 'carbonato doble de potasio y sodio'] },
  'KAl(SO4)2': { clase: 'sal-doble', iones: ['K^+', 'Al^3+', 'SO4^2-'], estado: 's', enlace: 'ionico', nombres: { sis: 'tetraoxosulfato(VI) de potasio y aluminio', stock: 'sulfato de potasio y aluminio', trad: 'sulfato doble de potasio y aluminio' }, alias: ['sulfato de aluminio y potasio', 'sulfato doble de aluminio y potasio'], nota: 'El alumbre común es su hidrato con doce moléculas de agua.' },

  /* ── Moleculares y combustibles (nombre común) ───────────────────────────────────────────────────── */
  'C2H6':      { clase: 'combustible', estado: 'g', enlace: 'covalente', nombres: { sis: null, stock: null, trad: null, comun: 'etano' } },
  'C3H8':      { clase: 'combustible', estado: 'g', enlace: 'covalente', nombres: { sis: null, stock: null, trad: null, comun: 'propano' } },
  'C4H10':     { clase: 'combustible', estado: 'g', enlace: 'covalente', nombres: { sis: null, stock: null, trad: null, comun: 'butano' } },
  'C2H4':      { clase: 'combustible', estado: 'g', enlace: 'covalente', nombres: { sis: null, stock: null, trad: null, comun: 'eteno' }, alias: ['etileno'] },
  'C2H2':      { clase: 'combustible', estado: 'g', enlace: 'covalente', nombres: { sis: null, stock: null, trad: null, comun: 'etino' }, alias: ['acetileno'] },
  'CH3OH':     { clase: 'combustible', estado: 'l', enlace: 'covalente', nombres: { sis: null, stock: null, trad: null, comun: 'metanol' }, alias: ['alcohol metílico'] },
  'C2H5OH':    { clase: 'combustible', estado: 'l', enlace: 'covalente', nombres: { sis: null, stock: null, trad: null, comun: 'etanol' }, alias: ['alcohol etílico'] },
  'C6H12O6':   { clase: 'molecular', estado: 's', enlace: 'covalente', nombres: { sis: null, stock: null, trad: null, comun: 'glucosa' } },
  'C12H22O11': { clase: 'molecular', estado: 's', enlace: 'covalente', nombres: { sis: null, stock: null, trad: null, comun: 'sacarosa' }, alias: ['azúcar de mesa'] },
  'HCN':       { clase: 'molecular', estado: 'l', enlace: 'covalente', nombres: { sis: 'cianuro de hidrógeno', stock: null, trad: null, ac: 'ácido cianhídrico' }, nota: 'Hierve a 26 grados Celsius: a 25 grados es un líquido muy volátil.' },
  'CS2':       { clase: 'molecular', estado: 'l', enlace: 'covalente', nombres: { sis: 'disulfuro de carbono', stock: 'sulfuro de carbono(IV)', trad: null } },
  'CCl4':      { clase: 'molecular', estado: 'l', enlace: 'covalente', nombres: { sis: 'tetracloruro de carbono', stock: 'cloruro de carbono(IV)', trad: null }, alias: ['tetraclorometano'] },
  'CHCl3':     { clase: 'molecular', estado: 'l', enlace: 'covalente', nombres: { sis: null, stock: null, trad: null, comun: 'cloroformo' }, alias: ['triclorometano'] },
  'CH2Cl2':    { clase: 'molecular', estado: 'l', enlace: 'covalente', nombres: { sis: null, stock: null, trad: null, comun: 'diclorometano' }, alias: ['cloruro de metileno'] },
  'HCHO':      { clase: 'molecular', estado: 'g', enlace: 'covalente', nombres: { sis: null, stock: null, trad: null, comun: 'metanal' }, alias: ['formaldehído'] },
  'CH3COOH':   { clase: 'molecular', estado: 'l', enlace: 'covalente', nombres: { sis: null, stock: null, trad: null, comun: 'ácido acético' }, alias: ['ácido etanoico'] },
  'N2H4':      { clase: 'molecular', estado: 'l', enlace: 'covalente', nombres: { sis: null, stock: null, trad: null, comun: 'hidracina' }, alias: ['hidrazina', 'diazano'] },
  'NaN3':      { clase: 'sal-binaria', iones: ['Na^+', 'N3^-'], estado: 's', enlace: 'ionico', nombres: { sis: null, stock: 'azida de sodio', trad: 'azida de sodio' }, nota: 'Sal del ion azida (tres nitrógenos con una carga negativa), distinto del ion nitruro. Se usa en las bolsas de aire de los autos.' },
  /* Moléculas de los ejercicios de Lewis y geometría (Anexo A, "Añadir al catálogo de compuestos") */
  'BeCl2':     { clase: 'molecular', estado: 's', enlace: 'covalente', nombres: { sis: 'dicloruro de berilio', stock: 'cloruro de berilio', trad: null }, nota: 'La molécula lineal aislada existe en fase gaseosa; el sólido es un polímero.' },
  'BF3':       { clase: 'molecular', estado: 'g', enlace: 'covalente', nombres: { sis: 'trifluoruro de boro', stock: 'fluoruro de boro', trad: null } },
  'PCl3':      { clase: 'molecular', estado: 'l', enlace: 'covalente', nombres: { sis: 'tricloruro de fósforo', stock: 'cloruro de fósforo(III)', trad: null } },
  'PCl5':      { clase: 'molecular', estado: 's', enlace: 'covalente', nombres: { sis: 'pentacloruro de fósforo', stock: 'cloruro de fósforo(V)', trad: null }, nota: 'El sólido es iónico; la molécula bipiramidal existe en fase gaseosa.' },
  'SF4':       { clase: 'molecular', estado: 'g', enlace: 'covalente', nombres: { sis: 'tetrafluoruro de azufre', stock: 'fluoruro de azufre(IV)', trad: null } },
  'ClF3':      { clase: 'molecular', estado: 'g', enlace: 'covalente', nombres: { sis: 'trifluoruro de cloro', stock: 'fluoruro de cloro(III)', trad: null }, nota: 'Hierve a 12 grados Celsius.' },
  'XeF2':      { clase: 'molecular', estado: 's', enlace: 'covalente', nombres: { sis: 'difluoruro de xenón', stock: 'fluoruro de xenón(II)', trad: null } },
  'XeF4':      { clase: 'molecular', estado: 's', enlace: 'covalente', nombres: { sis: 'tetrafluoruro de xenón', stock: 'fluoruro de xenón(IV)', trad: null } },
  'SF6':       { clase: 'molecular', estado: 'g', enlace: 'covalente', nombres: { sis: 'hexafluoruro de azufre', stock: 'fluoruro de azufre(VI)', trad: null } },
  'BrF5':      { clase: 'molecular', estado: 'l', enlace: 'covalente', nombres: { sis: 'pentafluoruro de bromo', stock: 'fluoruro de bromo(V)', trad: null } }
};
