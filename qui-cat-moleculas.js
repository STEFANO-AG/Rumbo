/* Catálogo de moléculas · Química · Rumbo  (RQUI_CAT.moleculas — diseño §3.4, Anexo A)
 *
 * Datos curados de Lewis, cargas formales, resonancia, RPECV, polaridad y fuerzas intermoleculares (FIM).
 * Solo ids del Anexo A. Este archivo define ÚNICAMENTE RQUI_CAT.moleculas.
 *
 * Formato de cada entrada:
 *  carga       carga total (0 en moléculas neutras).
 *  central     símbolo del átomo central (índice 0 de `atomos`); null en diatómicas y en moléculas con
 *              varios centros (ver `centros`).
 *  atomos      [{ el, libres, impar? }]: libres = pares libres; impar = 1 si el átomo lleva el electrón
 *              desapareado (NO, NO2). El átomo central va primero.
 *  enlaces     [[i, j, orden]] (1 simple, 2 doble, 3 triple).
 *  cf          cargas formales por átomo (mismo orden que `atomos`); suman `carga`.
 *  resonancia  número de estructuras resonantes equivalentes. Si es > 1, `formas` trae TODAS
 *              (formas[0] = la de los campos principales): [{ enlaces, libres: [n por átomo], cf }].
 *  axe         notación RPECV del átomo central ('AX2E2'); null si no hay un centro único.
 *              E cuenta pares libres; el electrón desapareado de NO2 se cuenta como un dominio E.
 *  gElec/gMol  geometría electrónica / molecular (nombres de Chang en español):
 *              'lineal' | 'trigonal plana' | 'tetraédrica' | 'bipiramidal trigonal' | 'octaédrica' (gElec)
 *              'lineal' | 'angular' | 'trigonal plana' | 'piramidal trigonal' | 'tetraédrica' |
 *              'bipiramidal trigonal' | 'balancín' | 'forma de T' | 'octaédrica' | 'piramidal cuadrada' |
 *              'plana cuadrada' (gMol). En diatómicas: gElec null, gMol 'lineal'.
 *  angulo      ángulo de enlace en TeX ('104{,}5^{\\circ}'); null si no aplica o no se fija.
 *  anguloNum   [números en grados] del mismo ángulo (o null).
 *  anguloTipo  'real' (experimental) | 'ideal' (exacto por simetría) | 'aprox' (≈ valor ideal; los
 *              ángulos reales difieren poco) | 'rpecv' (solo la predicción cualitativa) | null.
 *  anguloIdeal ángulo de la geometría electrónica (número o lista), para "mayor/menor que".
 *  centros     (moléculas con varios centros) [{ at: índice, axe, gElec, gMol, angulo, anguloNum, anguloTipo }].
 *  xy          (moléculas con varios centros) posiciones sugeridas para dibujar el Lewis plano,
 *              en longitudes de enlace; x a la derecha, y hacia abajo (como SVG).
 *  polar       true | false (molécula); null en iones (la polaridad de una molécula no se pregunta a iones).
 *  fim         fuerzas intermoleculares de la sustancia pura: 'london' | 'dipolo' | 'puente-h';
 *              en iones: ['ion-dipolo'] (interacción con el agua al disolverse).
 *  octeto      'cumple' | 'incompleto' | 'expandido' | 'impar' (según la estructura dibujada; H con 2 e⁻ cumple).
 *  ambiguo     true = los libros difieren en su Lewis (octeto expandido vs. cargas formales): NO se
 *              pregunta su Lewis, sus cargas formales, su resonancia ni si cumple el octeto. La
 *              geometría sí es inequívoca y se puede preguntar. La estructura guardada es la que cumple el octeto.
 *  noPreguntar lista de aspectos que NO se preguntan porque la regla escolar no los justifica
 *              ('polar' | 'angulo' | 'fim' | 'dipolo'); el dato guardado es el real.
 *  nota        aclaración para autores (TeX con \ce{} si nombra fórmulas).
 */
window.RQUI_CAT = window.RQUI_CAT || {};
(function () {
  const a = (el, libres, impar) => impar ? { el, libres, impar } : { el, libres };
  const H = () => a('H', 0);
  const T = '109{,}5^{\\circ}';

  RQUI_CAT.moleculas = {
    /* ── Diatómicas ─────────────────────────────────────────────────────────────── */
    'H2': { carga: 0, central: null, atomos: [H(), H()], enlaces: [[0, 1, 1]], cf: [0, 0], resonancia: 1,
      axe: null, gElec: null, gMol: 'lineal', angulo: null, anguloNum: null, anguloTipo: null, anguloIdeal: null,
      polar: false, fim: ['london'], octeto: 'cumple' },
    'O2': { carga: 0, central: null, atomos: [a('O', 2), a('O', 2)], enlaces: [[0, 1, 2]], cf: [0, 0], resonancia: 1,
      axe: null, gElec: null, gMol: 'lineal', angulo: null, anguloNum: null, anguloTipo: null, anguloIdeal: null,
      polar: false, fim: ['london'], octeto: 'cumple',
      nota: 'La estructura de Lewis del $\\ce{O2}$ no explica que sea paramagnético (eso lo explican los orbitales moleculares, fuera del temario).' },
    'N2': { carga: 0, central: null, atomos: [a('N', 1), a('N', 1)], enlaces: [[0, 1, 3]], cf: [0, 0], resonancia: 1,
      axe: null, gElec: null, gMol: 'lineal', angulo: null, anguloNum: null, anguloTipo: null, anguloIdeal: null,
      polar: false, fim: ['london'], octeto: 'cumple' },
    'F2': { carga: 0, central: null, atomos: [a('F', 3), a('F', 3)], enlaces: [[0, 1, 1]], cf: [0, 0], resonancia: 1,
      axe: null, gElec: null, gMol: 'lineal', angulo: null, anguloNum: null, anguloTipo: null, anguloIdeal: null,
      polar: false, fim: ['london'], octeto: 'cumple' },
    'Cl2': { carga: 0, central: null, atomos: [a('Cl', 3), a('Cl', 3)], enlaces: [[0, 1, 1]], cf: [0, 0], resonancia: 1,
      axe: null, gElec: null, gMol: 'lineal', angulo: null, anguloNum: null, anguloTipo: null, anguloIdeal: null,
      polar: false, fim: ['london'], octeto: 'cumple' },
    'HF': { carga: 0, central: null, atomos: [a('F', 3), H()], enlaces: [[0, 1, 1]], cf: [0, 0], resonancia: 1,
      axe: null, gElec: null, gMol: 'lineal', angulo: null, anguloNum: null, anguloTipo: null, anguloIdeal: null,
      polar: true, fim: ['london', 'dipolo', 'puente-h'], octeto: 'cumple' },
    'HCl': { carga: 0, central: null, atomos: [a('Cl', 3), H()], enlaces: [[0, 1, 1]], cf: [0, 0], resonancia: 1,
      axe: null, gElec: null, gMol: 'lineal', angulo: null, anguloNum: null, anguloTipo: null, anguloIdeal: null,
      polar: true, fim: ['london', 'dipolo'], octeto: 'cumple' },
    'HBr': { carga: 0, central: null, atomos: [a('Br', 3), H()], enlaces: [[0, 1, 1]], cf: [0, 0], resonancia: 1,
      axe: null, gElec: null, gMol: 'lineal', angulo: null, anguloNum: null, anguloTipo: null, anguloIdeal: null,
      polar: true, fim: ['london', 'dipolo'], octeto: 'cumple' },
    'CO': { carga: 0, central: null, atomos: [a('C', 1), a('O', 1)], enlaces: [[0, 1, 3]], cf: [-1, 1], resonancia: 1,
      axe: null, gElec: null, gMol: 'lineal', angulo: null, anguloNum: null, anguloTipo: null, anguloIdeal: null,
      polar: true, fim: ['london', 'dipolo'], octeto: 'cumple', noPreguntar: ['dipolo'],
      nota: 'El momento dipolar del $\\ce{CO}$ es muy pequeño (0,11 D) y su extremo negativo está en el $\\ce{C}$, no en el $\\ce{O}$: no se pide el sentido del dipolo.' },
    'NO': { carga: 0, central: null, atomos: [a('N', 1, 1), a('O', 2)], enlaces: [[0, 1, 2]], cf: [0, 0], resonancia: 1,
      axe: null, gElec: null, gMol: 'lineal', angulo: null, anguloNum: null, anguloTipo: null, anguloIdeal: null,
      polar: true, fim: ['london', 'dipolo'], octeto: 'impar',
      nota: '11 electrones de valencia: el electrón desapareado se dibuja en el $\\ce{N}$.' },

    /* ── Hidruros y derivados con un átomo central ─────────────────────────────── */
    'H2O': { carga: 0, central: 'O', atomos: [a('O', 2), H(), H()], enlaces: [[0, 1, 1], [0, 2, 1]], cf: [0, 0, 0], resonancia: 1,
      axe: 'AX2E2', gElec: 'tetraédrica', gMol: 'angular', angulo: '104{,}5^{\\circ}', anguloNum: [104.5], anguloTipo: 'real', anguloIdeal: 109.5,
      polar: true, fim: ['london', 'dipolo', 'puente-h'], octeto: 'cumple' },
    'H2S': { carga: 0, central: 'S', atomos: [a('S', 2), H(), H()], enlaces: [[0, 1, 1], [0, 2, 1]], cf: [0, 0, 0], resonancia: 1,
      axe: 'AX2E2', gElec: 'tetraédrica', gMol: 'angular', angulo: '92^{\\circ}', anguloNum: [92.1], anguloTipo: 'real', anguloIdeal: 109.5,
      polar: true, fim: ['london', 'dipolo'], octeto: 'cumple', noPreguntar: ['angulo'],
      nota: 'El ángulo real (92°) es mucho menor de lo que la RPECV sugiere; solo se puede afirmar "menor que 109,5°".' },
    'NH3': { carga: 0, central: 'N', atomos: [a('N', 1), H(), H(), H()], enlaces: [[0, 1, 1], [0, 2, 1], [0, 3, 1]], cf: [0, 0, 0, 0], resonancia: 1,
      axe: 'AX3E', gElec: 'tetraédrica', gMol: 'piramidal trigonal', angulo: '107^{\\circ}', anguloNum: [107], anguloTipo: 'real', anguloIdeal: 109.5,
      polar: true, fim: ['london', 'dipolo', 'puente-h'], octeto: 'cumple' },
    'PH3': { carga: 0, central: 'P', atomos: [a('P', 1), H(), H(), H()], enlaces: [[0, 1, 1], [0, 2, 1], [0, 3, 1]], cf: [0, 0, 0, 0], resonancia: 1,
      axe: 'AX3E', gElec: 'tetraédrica', gMol: 'piramidal trigonal', angulo: '93{,}5^{\\circ}', anguloNum: [93.5], anguloTipo: 'real', anguloIdeal: 109.5,
      polar: true, fim: ['london', 'dipolo'], octeto: 'cumple', noPreguntar: ['polar', 'angulo', 'fim'],
      nota: 'Con la escala de Chang, $\\ce{P}$ y $\\ce{H}$ tienen la misma electronegatividad (2,1); la molécula es algo polar (0,58 D) por el par libre. Su polaridad no se deduce con la regla escolar: no se pregunta.' },
    'CH4': { carga: 0, central: 'C', atomos: [a('C', 0), H(), H(), H(), H()], enlaces: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], cf: [0, 0, 0, 0, 0], resonancia: 1,
      axe: 'AX4', gElec: 'tetraédrica', gMol: 'tetraédrica', angulo: T, anguloNum: [109.5], anguloTipo: 'ideal', anguloIdeal: 109.5,
      polar: false, fim: ['london'], octeto: 'cumple' },
    'SiH4': { carga: 0, central: 'Si', atomos: [a('Si', 0), H(), H(), H(), H()], enlaces: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], cf: [0, 0, 0, 0, 0], resonancia: 1,
      axe: 'AX4', gElec: 'tetraédrica', gMol: 'tetraédrica', angulo: T, anguloNum: [109.5], anguloTipo: 'ideal', anguloIdeal: 109.5,
      polar: false, fim: ['london'], octeto: 'cumple' },
    'CCl4': { carga: 0, central: 'C', atomos: [a('C', 0), a('Cl', 3), a('Cl', 3), a('Cl', 3), a('Cl', 3)], enlaces: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], cf: [0, 0, 0, 0, 0], resonancia: 1,
      axe: 'AX4', gElec: 'tetraédrica', gMol: 'tetraédrica', angulo: T, anguloNum: [109.5], anguloTipo: 'ideal', anguloIdeal: 109.5,
      polar: false, fim: ['london'], octeto: 'cumple' },
    'CHCl3': { carga: 0, central: 'C', atomos: [a('C', 0), H(), a('Cl', 3), a('Cl', 3), a('Cl', 3)], enlaces: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], cf: [0, 0, 0, 0, 0], resonancia: 1,
      axe: 'AX4', gElec: 'tetraédrica', gMol: 'tetraédrica', angulo: '\\approx ' + T, anguloNum: [109.5], anguloTipo: 'aprox', anguloIdeal: 109.5,
      polar: true, fim: ['london', 'dipolo'], octeto: 'cumple',
      nota: 'Tetraedro algo deformado (ligandos distintos): ángulos reales entre 108° y 111°.' },
    'CH2Cl2': { carga: 0, central: 'C', atomos: [a('C', 0), H(), H(), a('Cl', 3), a('Cl', 3)], enlaces: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], cf: [0, 0, 0, 0, 0], resonancia: 1,
      axe: 'AX4', gElec: 'tetraédrica', gMol: 'tetraédrica', angulo: '\\approx ' + T, anguloNum: [109.5], anguloTipo: 'aprox', anguloIdeal: 109.5,
      polar: true, fim: ['london', 'dipolo'], octeto: 'cumple',
      nota: 'Tetraedro algo deformado (ligandos distintos): ángulos reales entre 108° y 113°.' },
    'PCl3': { carga: 0, central: 'P', atomos: [a('P', 1), a('Cl', 3), a('Cl', 3), a('Cl', 3)], enlaces: [[0, 1, 1], [0, 2, 1], [0, 3, 1]], cf: [0, 0, 0, 0], resonancia: 1,
      axe: 'AX3E', gElec: 'tetraédrica', gMol: 'piramidal trigonal', angulo: '100^{\\circ}', anguloNum: [100.3], anguloTipo: 'real', anguloIdeal: 109.5,
      polar: true, fim: ['london', 'dipolo'], octeto: 'cumple', noPreguntar: ['angulo'],
      nota: 'Ángulo real 100°: la RPECV solo predice "menor que 109,5°".' },

    /* ── Lineales y trigonales con enlaces múltiples ──────────────────────────── */
    'CO2': { carga: 0, central: 'C', atomos: [a('C', 0), a('O', 2), a('O', 2)], enlaces: [[0, 1, 2], [0, 2, 2]], cf: [0, 0, 0], resonancia: 1,
      axe: 'AX2', gElec: 'lineal', gMol: 'lineal', angulo: '180^{\\circ}', anguloNum: [180], anguloTipo: 'ideal', anguloIdeal: 180,
      polar: false, fim: ['london'], octeto: 'cumple' },
    'CS2': { carga: 0, central: 'C', atomos: [a('C', 0), a('S', 2), a('S', 2)], enlaces: [[0, 1, 2], [0, 2, 2]], cf: [0, 0, 0], resonancia: 1,
      axe: 'AX2', gElec: 'lineal', gMol: 'lineal', angulo: '180^{\\circ}', anguloNum: [180], anguloTipo: 'ideal', anguloIdeal: 180,
      polar: false, fim: ['london'], octeto: 'cumple' },
    'HCN': { carga: 0, central: 'C', atomos: [a('C', 0), H(), a('N', 1)], enlaces: [[0, 1, 1], [0, 2, 3]], cf: [0, 0, 0], resonancia: 1,
      axe: 'AX2', gElec: 'lineal', gMol: 'lineal', angulo: '180^{\\circ}', anguloNum: [180], anguloTipo: 'ideal', anguloIdeal: 180,
      polar: true, fim: ['london', 'dipolo'], octeto: 'cumple',
      nota: 'El $\\ce{H}$ está unido al $\\ce{C}$ (no a $\\ce{N}$, $\\ce{O}$ ni $\\ce{F}$): no hay puentes de hidrógeno entre sus moléculas.' },
    'HCHO': { carga: 0, central: 'C', atomos: [a('C', 0), a('O', 2), H(), H()], enlaces: [[0, 1, 2], [0, 2, 1], [0, 3, 1]], cf: [0, 0, 0, 0], resonancia: 1,
      axe: 'AX3', gElec: 'trigonal plana', gMol: 'trigonal plana', angulo: '\\approx 120^{\\circ}', anguloNum: [120], anguloTipo: 'aprox', anguloIdeal: 120,
      polar: true, fim: ['london', 'dipolo'], octeto: 'cumple',
      nota: 'Ángulos reales: $\\ce{H-C-H}$ 116,5° y $\\ce{H-C-O}$ 121,7°. El $\\ce{H}$ está unido al $\\ce{C}$: sin puentes de hidrógeno entre sus moléculas.' },
    'BF3': { carga: 0, central: 'B', atomos: [a('B', 0), a('F', 3), a('F', 3), a('F', 3)], enlaces: [[0, 1, 1], [0, 2, 1], [0, 3, 1]], cf: [0, 0, 0, 0], resonancia: 1,
      axe: 'AX3', gElec: 'trigonal plana', gMol: 'trigonal plana', angulo: '120^{\\circ}', anguloNum: [120], anguloTipo: 'ideal', anguloIdeal: 120,
      polar: false, fim: ['london'], octeto: 'incompleto',
      nota: 'El $\\ce{B}$ queda con 6 electrones (octeto incompleto); así las cargas formales son todas cero.' },
    'BeCl2': { carga: 0, central: 'Be', atomos: [a('Be', 0), a('Cl', 3), a('Cl', 3)], enlaces: [[0, 1, 1], [0, 2, 1]], cf: [0, 0, 0], resonancia: 1,
      axe: 'AX2', gElec: 'lineal', gMol: 'lineal', angulo: '180^{\\circ}', anguloNum: [180], anguloTipo: 'ideal', anguloIdeal: 180,
      polar: false, fim: ['london'], octeto: 'incompleto',
      nota: 'Molécula aislada (fase gaseosa); el $\\ce{Be}$ queda con 4 electrones. El sólido real es un polímero.' },

    /* ── Resonancia y moléculas de número impar ───────────────────────────────── */
    'O3': { carga: 0, central: 'O', atomos: [a('O', 1), a('O', 2), a('O', 3)], enlaces: [[0, 1, 2], [0, 2, 1]], cf: [1, 0, -1], resonancia: 2,
      formas: [
        { enlaces: [[0, 1, 2], [0, 2, 1]], libres: [1, 2, 3], cf: [1, 0, -1] },
        { enlaces: [[0, 1, 1], [0, 2, 2]], libres: [1, 3, 2], cf: [1, -1, 0] }],
      axe: 'AX2E', gElec: 'trigonal plana', gMol: 'angular', angulo: '117^{\\circ}', anguloNum: [116.8], anguloTipo: 'real', anguloIdeal: 120,
      polar: true, fim: ['london', 'dipolo'], octeto: 'cumple', noPreguntar: ['polar', 'fim'],
      nota: 'Es polar (0,53 D) aunque sus átomos son iguales: se debe a la distribución de carga (cargas formales), no a diferencias de electronegatividad.' },
    'SO2': { carga: 0, central: 'S', atomos: [a('S', 1), a('O', 2), a('O', 3)], enlaces: [[0, 1, 2], [0, 2, 1]], cf: [1, 0, -1], resonancia: 2,
      formas: [
        { enlaces: [[0, 1, 2], [0, 2, 1]], libres: [1, 2, 3], cf: [1, 0, -1] },
        { enlaces: [[0, 1, 1], [0, 2, 2]], libres: [1, 3, 2], cf: [1, -1, 0] }],
      axe: 'AX2E', gElec: 'trigonal plana', gMol: 'angular', angulo: '119^{\\circ}', anguloNum: [119.5], anguloTipo: 'real', anguloIdeal: 120,
      polar: true, fim: ['london', 'dipolo'], octeto: 'cumple', ambiguo: true,
      nota: 'Algunos libros dibujan $\\ce{O=S=O}$ con octeto expandido (cargas formales cero) y otros la forma con octeto y resonancia: no se pregunta su Lewis. La geometría sí.' },
    'SO3': { carga: 0, central: 'S', atomos: [a('S', 0), a('O', 2), a('O', 3), a('O', 3)], enlaces: [[0, 1, 2], [0, 2, 1], [0, 3, 1]], cf: [2, 0, -1, -1], resonancia: 3,
      formas: [
        { enlaces: [[0, 1, 2], [0, 2, 1], [0, 3, 1]], libres: [0, 2, 3, 3], cf: [2, 0, -1, -1] },
        { enlaces: [[0, 1, 1], [0, 2, 2], [0, 3, 1]], libres: [0, 3, 2, 3], cf: [2, -1, 0, -1] },
        { enlaces: [[0, 1, 1], [0, 2, 1], [0, 3, 2]], libres: [0, 3, 3, 2], cf: [2, -1, -1, 0] }],
      axe: 'AX3', gElec: 'trigonal plana', gMol: 'trigonal plana', angulo: '120^{\\circ}', anguloNum: [120], anguloTipo: 'ideal', anguloIdeal: 120,
      polar: false, fim: ['london'], octeto: 'cumple', ambiguo: true,
      nota: 'Algunos libros dibujan tres dobles enlaces (octeto expandido) y otros la forma con octeto y resonancia: no se pregunta su Lewis. La geometría sí.' },
    'NO2': { carga: 0, central: 'N', atomos: [a('N', 0, 1), a('O', 2), a('O', 3)], enlaces: [[0, 1, 2], [0, 2, 1]], cf: [1, 0, -1], resonancia: 2,
      formas: [
        { enlaces: [[0, 1, 2], [0, 2, 1]], libres: [0, 2, 3], cf: [1, 0, -1] },
        { enlaces: [[0, 1, 1], [0, 2, 2]], libres: [0, 3, 2], cf: [1, -1, 0] }],
      axe: 'AX2E', gElec: 'trigonal plana', gMol: 'angular', angulo: '134^{\\circ}', anguloNum: [134.1], anguloTipo: 'real', anguloIdeal: 120,
      polar: true, fim: ['london', 'dipolo'], octeto: 'impar', noPreguntar: ['angulo'],
      nota: '17 electrones de valencia; el electrón desapareado (en el $\\ce{N}$) ocupa un dominio que repele menos que un par: el ángulo real (134°) es MAYOR que 120°.' },

    /* ── Octeto expandido ─────────────────────────────────────────────────────── */
    'PCl5': { carga: 0, central: 'P', atomos: [a('P', 0), a('Cl', 3), a('Cl', 3), a('Cl', 3), a('Cl', 3), a('Cl', 3)],
      enlaces: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1]], cf: [0, 0, 0, 0, 0, 0], resonancia: 1,
      axe: 'AX5', gElec: 'bipiramidal trigonal', gMol: 'bipiramidal trigonal', angulo: '90^{\\circ}\\text{ y }120^{\\circ}', anguloNum: [90, 120], anguloTipo: 'ideal', anguloIdeal: [90, 120],
      polar: false, fim: ['london'], octeto: 'expandido' },
    'SF4': { carga: 0, central: 'S', atomos: [a('S', 1), a('F', 3), a('F', 3), a('F', 3), a('F', 3)],
      enlaces: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], cf: [0, 0, 0, 0, 0], resonancia: 1,
      axe: 'AX4E', gElec: 'bipiramidal trigonal', gMol: 'balancín', angulo: '102^{\\circ}\\text{ y }173^{\\circ}', anguloNum: [101.6, 173.1], anguloTipo: 'real', anguloIdeal: [90, 120],
      polar: true, fim: ['london', 'dipolo'], octeto: 'expandido', noPreguntar: ['angulo'],
      nota: 'El par libre va en posición ecuatorial. Chang también la llama "tetraedro distorsionado". Ángulos reales: $\\ce{F-S-F}$ ecuatorial 102° y axial 173°.' },
    'ClF3': { carga: 0, central: 'Cl', atomos: [a('Cl', 2), a('F', 3), a('F', 3), a('F', 3)],
      enlaces: [[0, 1, 1], [0, 2, 1], [0, 3, 1]], cf: [0, 0, 0, 0], resonancia: 1,
      axe: 'AX3E2', gElec: 'bipiramidal trigonal', gMol: 'forma de T', angulo: '87{,}5^{\\circ}', anguloNum: [87.5], anguloTipo: 'real', anguloIdeal: [90, 120],
      polar: true, fim: ['london', 'dipolo'], octeto: 'expandido', noPreguntar: ['angulo'],
      nota: 'Los dos pares libres van en posiciones ecuatoriales. Ángulo real $\\ce{F-Cl-F}$ (axial-ecuatorial) 87,5°.' },
    'XeF2': { carga: 0, central: 'Xe', atomos: [a('Xe', 3), a('F', 3), a('F', 3)], enlaces: [[0, 1, 1], [0, 2, 1]], cf: [0, 0, 0], resonancia: 1,
      axe: 'AX2E3', gElec: 'bipiramidal trigonal', gMol: 'lineal', angulo: '180^{\\circ}', anguloNum: [180], anguloTipo: 'ideal', anguloIdeal: [90, 120],
      polar: false, fim: ['london'], octeto: 'expandido',
      nota: 'Los tres pares libres van en posiciones ecuatoriales.' },
    'XeF4': { carga: 0, central: 'Xe', atomos: [a('Xe', 2), a('F', 3), a('F', 3), a('F', 3), a('F', 3)],
      enlaces: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], cf: [0, 0, 0, 0, 0], resonancia: 1,
      axe: 'AX4E2', gElec: 'octaédrica', gMol: 'plana cuadrada', angulo: '90^{\\circ}', anguloNum: [90], anguloTipo: 'ideal', anguloIdeal: 90,
      polar: false, fim: ['london'], octeto: 'expandido',
      nota: 'Los dos pares libres quedan opuestos (trans).' },
    'SF6': { carga: 0, central: 'S', atomos: [a('S', 0), a('F', 3), a('F', 3), a('F', 3), a('F', 3), a('F', 3), a('F', 3)],
      enlaces: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1], [0, 6, 1]], cf: [0, 0, 0, 0, 0, 0, 0], resonancia: 1,
      axe: 'AX6', gElec: 'octaédrica', gMol: 'octaédrica', angulo: '90^{\\circ}', anguloNum: [90], anguloTipo: 'ideal', anguloIdeal: 90,
      polar: false, fim: ['london'], octeto: 'expandido' },
    'BrF5': { carga: 0, central: 'Br', atomos: [a('Br', 1), a('F', 3), a('F', 3), a('F', 3), a('F', 3), a('F', 3)],
      enlaces: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1]], cf: [0, 0, 0, 0, 0, 0], resonancia: 1,
      axe: 'AX5E', gElec: 'octaédrica', gMol: 'piramidal cuadrada', angulo: '85^{\\circ}', anguloNum: [84.8], anguloTipo: 'real', anguloIdeal: 90,
      polar: true, fim: ['london', 'dipolo'], octeto: 'expandido', noPreguntar: ['angulo'],
      nota: 'Ángulo real $\\ce{F-Br-F}$ (apical-basal) 85°: la RPECV solo predice "algo menor que 90°".' },

    /* ── Moléculas con varios centros ─────────────────────────────────────────── */
    'H2O2': { carga: 0, central: null, atomos: [a('O', 2), a('O', 2), H(), H()],
      enlaces: [[0, 1, 1], [0, 2, 1], [1, 3, 1]], cf: [0, 0, 0, 0], resonancia: 1,
      axe: null, gElec: null, gMol: null, angulo: null, anguloNum: null, anguloTipo: null, anguloIdeal: null,
      centros: [
        { at: 0, axe: 'AX2E2', gElec: 'tetraédrica', gMol: 'angular', angulo: '95^{\\circ}', anguloNum: [94.8], anguloTipo: 'real' },
        { at: 1, axe: 'AX2E2', gElec: 'tetraédrica', gMol: 'angular', angulo: '95^{\\circ}', anguloNum: [94.8], anguloTipo: 'real' }],
      xy: [[0, 0], [1, 0], [-1, 0], [2, 0]],
      polar: true, fim: ['london', 'dipolo', 'puente-h'], octeto: 'cumple', noPreguntar: ['angulo'],
      nota: 'La molécula no es plana (ángulo diedro de unos 111°). Ángulo $\\ce{H-O-O}$ real 95°.' },
    'C2H4': { carga: 0, central: null, atomos: [a('C', 0), a('C', 0), H(), H(), H(), H()],
      enlaces: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]], cf: [0, 0, 0, 0, 0, 0], resonancia: 1,
      axe: null, gElec: null, gMol: null, angulo: null, anguloNum: null, anguloTipo: null, anguloIdeal: null,
      centros: [
        { at: 0, axe: 'AX3', gElec: 'trigonal plana', gMol: 'trigonal plana', angulo: '\\approx 120^{\\circ}', anguloNum: [120], anguloTipo: 'aprox' },
        { at: 1, axe: 'AX3', gElec: 'trigonal plana', gMol: 'trigonal plana', angulo: '\\approx 120^{\\circ}', anguloNum: [120], anguloTipo: 'aprox' }],
      xy: [[0, 0], [1, 0], [-0.7, -0.7], [-0.7, 0.7], [1.7, -0.7], [1.7, 0.7]],
      polar: false, fim: ['london'], octeto: 'cumple',
      nota: 'Toda la molécula es plana. Ángulos reales: $\\ce{H-C-H}$ 117° y $\\ce{H-C-C}$ 121°.' },
    'C2H2': { carga: 0, central: null, atomos: [a('C', 0), a('C', 0), H(), H()],
      enlaces: [[0, 1, 3], [0, 2, 1], [1, 3, 1]], cf: [0, 0, 0, 0], resonancia: 1,
      axe: null, gElec: null, gMol: null, angulo: null, anguloNum: null, anguloTipo: null, anguloIdeal: null,
      centros: [
        { at: 0, axe: 'AX2', gElec: 'lineal', gMol: 'lineal', angulo: '180^{\\circ}', anguloNum: [180], anguloTipo: 'ideal' },
        { at: 1, axe: 'AX2', gElec: 'lineal', gMol: 'lineal', angulo: '180^{\\circ}', anguloNum: [180], anguloTipo: 'ideal' }],
      xy: [[0, 0], [1, 0], [-1, 0], [2, 0]],
      polar: false, fim: ['london'], octeto: 'cumple',
      nota: 'Toda la molécula es lineal.' },
    'CH3OH': { carga: 0, central: null, atomos: [a('C', 0), a('O', 2), H(), H(), H(), H()],
      enlaces: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [1, 5, 1]], cf: [0, 0, 0, 0, 0, 0], resonancia: 1,
      axe: null, gElec: null, gMol: null, angulo: null, anguloNum: null, anguloTipo: null, anguloIdeal: null,
      centros: [
        { at: 0, axe: 'AX4', gElec: 'tetraédrica', gMol: 'tetraédrica', angulo: '\\approx ' + T, anguloNum: [109.5], anguloTipo: 'aprox' },
        { at: 1, axe: 'AX2E2', gElec: 'tetraédrica', gMol: 'angular', angulo: '< ' + T, anguloNum: null, anguloTipo: 'rpecv' }],
      xy: [[0, 0], [1, 0], [-1, 0], [0, -1], [0, 1], [2, 0]],
      polar: true, fim: ['london', 'dipolo', 'puente-h'], octeto: 'cumple' },
    'C2H5OH': { carga: 0, central: null, atomos: [a('C', 0), a('C', 0), a('O', 2), H(), H(), H(), H(), H(), H()],
      enlaces: [[0, 1, 1], [1, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1], [1, 6, 1], [1, 7, 1], [2, 8, 1]], cf: [0, 0, 0, 0, 0, 0, 0, 0, 0], resonancia: 1,
      axe: null, gElec: null, gMol: null, angulo: null, anguloNum: null, anguloTipo: null, anguloIdeal: null,
      centros: [
        { at: 0, axe: 'AX4', gElec: 'tetraédrica', gMol: 'tetraédrica', angulo: '\\approx ' + T, anguloNum: [109.5], anguloTipo: 'aprox' },
        { at: 1, axe: 'AX4', gElec: 'tetraédrica', gMol: 'tetraédrica', angulo: '\\approx ' + T, anguloNum: [109.5], anguloTipo: 'aprox' },
        { at: 2, axe: 'AX2E2', gElec: 'tetraédrica', gMol: 'angular', angulo: '< ' + T, anguloNum: null, anguloTipo: 'rpecv' }],
      xy: [[0, 0], [1, 0], [2, 0], [-1, 0], [0, -1], [0, 1], [1, -1], [1, 1], [3, 0]],
      polar: true, fim: ['london', 'dipolo', 'puente-h'], octeto: 'cumple' },

    /* ── Iones poliatómicos ───────────────────────────────────────────────────── */
    'NH4^+': { carga: 1, central: 'N', atomos: [a('N', 0), H(), H(), H(), H()], enlaces: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], cf: [1, 0, 0, 0, 0], resonancia: 1,
      axe: 'AX4', gElec: 'tetraédrica', gMol: 'tetraédrica', angulo: T, anguloNum: [109.5], anguloTipo: 'ideal', anguloIdeal: 109.5,
      polar: null, fim: ['ion-dipolo'], octeto: 'cumple',
      nota: 'Se forma por un enlace coordinado (dativo) del par libre del $\\ce{NH3}$ con un $\\ce{H+}$; una vez formado, los cuatro enlaces $\\ce{N-H}$ son idénticos.' },
    'H3O^+': { carga: 1, central: 'O', atomos: [a('O', 1), H(), H(), H()], enlaces: [[0, 1, 1], [0, 2, 1], [0, 3, 1]], cf: [1, 0, 0, 0], resonancia: 1,
      axe: 'AX3E', gElec: 'tetraédrica', gMol: 'piramidal trigonal', angulo: null, anguloNum: null, anguloTipo: null, anguloIdeal: 109.5,
      polar: null, fim: ['ion-dipolo'], octeto: 'cumple', noPreguntar: ['angulo'],
      nota: 'Enlace coordinado del par libre del $\\ce{H2O}$ con un $\\ce{H+}$. Su ángulo experimental (cercano a 110°) no se pregunta.' },
    'OH^-': { carga: -1, central: null, atomos: [a('O', 3), H()], enlaces: [[0, 1, 1]], cf: [-1, 0], resonancia: 1,
      axe: null, gElec: null, gMol: 'lineal', angulo: null, anguloNum: null, anguloTipo: null, anguloIdeal: null,
      polar: null, fim: ['ion-dipolo'], octeto: 'cumple' },
    'CN^-': { carga: -1, central: null, atomos: [a('C', 1), a('N', 1)], enlaces: [[0, 1, 3]], cf: [-1, 0], resonancia: 1,
      axe: null, gElec: null, gMol: 'lineal', angulo: null, anguloNum: null, anguloTipo: null, anguloIdeal: null,
      polar: null, fim: ['ion-dipolo'], octeto: 'cumple' },
    'NO3^-': { carga: -1, central: 'N', atomos: [a('N', 0), a('O', 2), a('O', 3), a('O', 3)], enlaces: [[0, 1, 2], [0, 2, 1], [0, 3, 1]], cf: [1, 0, -1, -1], resonancia: 3,
      formas: [
        { enlaces: [[0, 1, 2], [0, 2, 1], [0, 3, 1]], libres: [0, 2, 3, 3], cf: [1, 0, -1, -1] },
        { enlaces: [[0, 1, 1], [0, 2, 2], [0, 3, 1]], libres: [0, 3, 2, 3], cf: [1, -1, 0, -1] },
        { enlaces: [[0, 1, 1], [0, 2, 1], [0, 3, 2]], libres: [0, 3, 3, 2], cf: [1, -1, -1, 0] }],
      axe: 'AX3', gElec: 'trigonal plana', gMol: 'trigonal plana', angulo: '120^{\\circ}', anguloNum: [120], anguloTipo: 'ideal', anguloIdeal: 120,
      polar: null, fim: ['ion-dipolo'], octeto: 'cumple' },
    'NO2^-': { carga: -1, central: 'N', atomos: [a('N', 1), a('O', 2), a('O', 3)], enlaces: [[0, 1, 2], [0, 2, 1]], cf: [0, 0, -1], resonancia: 2,
      formas: [
        { enlaces: [[0, 1, 2], [0, 2, 1]], libres: [1, 2, 3], cf: [0, 0, -1] },
        { enlaces: [[0, 1, 1], [0, 2, 2]], libres: [1, 3, 2], cf: [0, -1, 0] }],
      axe: 'AX2E', gElec: 'trigonal plana', gMol: 'angular', angulo: '115^{\\circ}', anguloNum: [115], anguloTipo: 'real', anguloIdeal: 120,
      polar: null, fim: ['ion-dipolo'], octeto: 'cumple' },
    'CO3^2-': { carga: -2, central: 'C', atomos: [a('C', 0), a('O', 2), a('O', 3), a('O', 3)], enlaces: [[0, 1, 2], [0, 2, 1], [0, 3, 1]], cf: [0, 0, -1, -1], resonancia: 3,
      formas: [
        { enlaces: [[0, 1, 2], [0, 2, 1], [0, 3, 1]], libres: [0, 2, 3, 3], cf: [0, 0, -1, -1] },
        { enlaces: [[0, 1, 1], [0, 2, 2], [0, 3, 1]], libres: [0, 3, 2, 3], cf: [0, -1, 0, -1] },
        { enlaces: [[0, 1, 1], [0, 2, 1], [0, 3, 2]], libres: [0, 3, 3, 2], cf: [0, -1, -1, 0] }],
      axe: 'AX3', gElec: 'trigonal plana', gMol: 'trigonal plana', angulo: '120^{\\circ}', anguloNum: [120], anguloTipo: 'ideal', anguloIdeal: 120,
      polar: null, fim: ['ion-dipolo'], octeto: 'cumple' },
    'SO4^2-': { carga: -2, central: 'S', atomos: [a('S', 0), a('O', 3), a('O', 3), a('O', 3), a('O', 3)], enlaces: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], cf: [2, -1, -1, -1, -1], resonancia: 1,
      axe: 'AX4', gElec: 'tetraédrica', gMol: 'tetraédrica', angulo: T, anguloNum: [109.5], anguloTipo: 'ideal', anguloIdeal: 109.5,
      polar: null, fim: ['ion-dipolo'], octeto: 'cumple', ambiguo: true,
      nota: 'Los libros difieren (octeto con cargas formales vs. octeto expandido con dobles enlaces): no se pregunta su Lewis. La geometría tetraédrica sí.' },
    'PO4^3-': { carga: -3, central: 'P', atomos: [a('P', 0), a('O', 3), a('O', 3), a('O', 3), a('O', 3)], enlaces: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], cf: [1, -1, -1, -1, -1], resonancia: 1,
      axe: 'AX4', gElec: 'tetraédrica', gMol: 'tetraédrica', angulo: T, anguloNum: [109.5], anguloTipo: 'ideal', anguloIdeal: 109.5,
      polar: null, fim: ['ion-dipolo'], octeto: 'cumple', ambiguo: true,
      nota: 'Los libros difieren (octeto con cargas formales vs. octeto expandido con un doble enlace): no se pregunta su Lewis. La geometría tetraédrica sí.' },
    'ClO4^-': { carga: -1, central: 'Cl', atomos: [a('Cl', 0), a('O', 3), a('O', 3), a('O', 3), a('O', 3)], enlaces: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], cf: [3, -1, -1, -1, -1], resonancia: 1,
      axe: 'AX4', gElec: 'tetraédrica', gMol: 'tetraédrica', angulo: T, anguloNum: [109.5], anguloTipo: 'ideal', anguloIdeal: 109.5,
      polar: null, fim: ['ion-dipolo'], octeto: 'cumple', ambiguo: true,
      nota: 'Los libros difieren (octeto con cargas formales vs. octeto expandido con dobles enlaces): no se pregunta su Lewis. La geometría tetraédrica sí.' }
  };
})();
