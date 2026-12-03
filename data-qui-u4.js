/* Rumbo · Química · Unidad 4 · Estequiometría (qu41–qu44). Diseño §8.2–§8.3; especificación §2 (Unidad 4), §3, §5, §6, §8.
 *  - qu41 El mol: Avogadro, masa molar, conversiones masa–mol–moléculas–átomos y composición porcentual (concepción 6).
 *  - qu42 Fórmulas empíricas y moleculares (concepción 15). El análisis por combustión va SOLO en plantillas d:3 con
 *         act:'analisisCombustion' y su teoría dentro de K.act('analisisCombustion').
 *  - qu43 Reacciones químicas: ecuaciones con estados, tipos, balanceo por tanteo y algebraico, números de oxidación,
 *         redox, agentes y balanceo por cambio del número de oxidación (concepciones 3, 4 y 5). El balanceo ion-electrón
 *         queda apagado: plantilla con act:'balanceoIonElectron' y teoría dentro de K.act('balanceoIonElectron').
 *  - qu44 Cálculos estequiométricos: mol-mol, masa-masa, masa-partículas, limitante y exceso (concepción 7),
 *         rendimiento y pureza. Ejemplo de referencia de la especificación §8.4 (4,0 g de H2 + 16 g de O2) como ejemplo estático.
 * Todas las especies y reacciones salen del catálogo (RQUI.sp / RQUI.rx). Los números se eligen para resolver sin
 * calculadora: masas = moles «bonitos» × masa molar; porcentajes limpios.
 * Las fórmulas empíricas que no son sustancias del catálogo (p. ej. la de la glucosa) se dan en las preguntas como
 * PROPORCIÓN de átomos ($\ce{C} : \ce{H} : \ce{O} = 1 : 2 : 1$) y en la solución con \ce.
 * La figura 'redox' (qui-fig-moleculas.js) se usa solo si está registrada y la reacción trae datos redox.
 */
(function () {
  'use strict';
  const W = window, Q = W.RQUI, K = W.RQUI_K, L = W.RFIS;
  if (!Q || !K || !L) { console.error('Rumbo: data-qui-u4.js necesita qui-motor.js, fis-motor.js y data-qui-comun.js antes.'); return; }
  const C = W.RQUI_C = W.RQUI_C || {};
  const tx = String.raw;

  // ======================================================================================
  // Errores propios de la unidad 4 (prefijo u4-)
  // ======================================================================================
  K.mis({
    'u4-pct-atomos': { tipo: 'cálculo', tema: 'qu41', micro: 'mc-masa-molar', t: 'Calcular el porcentaje en masa contando átomos en lugar de usar sus masas.',
      exp: tx`La composición porcentual es en MASA: $\%\,E = \dfrac{(\text{subíndice})\times(\text{masa atómica})}{M} \times 100$. En $\ce{CH4}$ hay 1 átomo de $\ce{C}$ de 5, pero el carbono es el $\dfrac{12}{16}\times 100 = 75\,\%$ de la masa, no el $20\,\%$.` },
    'u4-masas-como-moles': { tipo: 'procedimiento', tema: 'qu42', micro: 'mc-mol', t: 'Usar los gramos o los porcentajes como si fueran moles al buscar la fórmula empírica.',
      exp: tx`Los subíndices cuentan ÁTOMOS, así que primero se pasa cada masa a moles: $n = \dfrac{m}{M}$. Con $70\un{g}$ de $\ce{Fe}$ y $30\un{g}$ de $\ce{O}$ la proporción NO es $7 : 3$: es $\dfrac{70}{56} : \dfrac{30}{16} = 1{,}25 : 1{,}875 = 2 : 3$, es decir $\ce{Fe2O3}$.` },
    'u4-olvida-resta': { tipo: 'procedimiento', tema: 'qu42', micro: null, t: 'Tomar la masa del producto como si fuera la masa del elemento que se le unió.',
      exp: tx`Si un metal se calienta en el aire y su masa sube de $2{,}4\un{g}$ a $4{,}0\un{g}$, el oxígeno que se unió es la DIFERENCIA: $4{,}0 - 2{,}4 = 1{,}6\un{g}$. La masa no aparece de la nada: es el oxígeno del aire que quedó combinado.` },
    'u4-olvida-oxigeno': { tipo: 'procedimiento', tema: 'qu42', micro: null, t: 'Olvidar el oxígeno del compuesto cuando su masa se calcula por diferencia.',
      exp: tx`En un compuesto de $\ce{C}$, $\ce{H}$ y $\ce{O}$ la masa de oxígeno casi nunca se da: se calcula restando, $m(\ce{O}) = m_{\text{muestra}} - m(\ce{C}) - m(\ce{H})$. Si la omites, obtienes la fórmula de un hidrocarburo que no es la sustancia analizada.` },
    'u4-coef-no-minimos': { tipo: 'procedimiento', tema: 'qu43', micro: 'mc-balanceo', t: 'Dejar coeficientes que balancean pero no son los enteros más pequeños.',
      exp: tx`$\ce{4H2 + 2O2 -> 4H2O}$ conserva los átomos, pero por convención la ecuación se escribe con los enteros MÁS PEQUEÑOS: se divide todo entre 2 y queda $\ce{2H2 + O2 -> 2H2O}$.` },
    'u4-tipo-reaccion': { tipo: 'conceptual', tema: 'qu43', micro: null, t: 'Confundir los tipos de reacción (síntesis, descomposición, desplazamiento, combustión, neutralización).',
      exp: tx`Síntesis: varias sustancias forman UNA ($\ce{A + B -> AB}$). Descomposición: UNA sustancia da varias ($\ce{AB -> A + B}$). Desplazamiento simple: un elemento reemplaza a otro en un compuesto ($\ce{A + BC -> AC + B}$). Doble desplazamiento: dos compuestos intercambian sus iones ($\ce{AB + CD -> AD + CB}$). Combustión: un combustible con $\ce{O2}$ da $\ce{CO2}$ y $\ce{H2O}$. Neutralización: ácido $+$ base $\to$ sal $+$ agua.` },
    'u4-estados': { tipo: 'lectura', tema: 'qu43', micro: null, t: 'Leer mal los símbolos de estado y las marcas de una ecuación.',
      exp: tx`(s) sólido, (l) líquido, (g) gas, (ac) disuelto en agua (acuoso). La flecha hacia arriba indica un gas que se desprende y la flecha hacia abajo, un sólido que precipita. Sobre la flecha van las condiciones: $\Delta$ es calentamiento. Por ejemplo, $\ce{NaCl(ac)}$ es sal disuelta, no sal líquida (fundida, a más de $800\ ^{\circ}\mathrm{C}$).` },
    'u4-algebra-subindice': { tipo: 'procedimiento', tema: 'qu43', micro: 'mc-balanceo', t: 'Plantear mal una ecuación del balanceo algebraico (olvidar el subíndice o el lado de la ecuación).',
      exp: tx`En el método algebraico cada coeficiente es una letra y, para cada elemento, los átomos de la izquierda se igualan con los de la derecha, multiplicando cada letra por el subíndice del elemento en esa fórmula. En $a\,\ce{CH4} + b\,\ce{O2} \longrightarrow c\,\ce{CO2} + d\,\ce{H2O}$: $\ce{C}$: $a = c$; $\ce{H}$: $4a = 2d$; $\ce{O}$: $2b = 2c + d$.` },
    'u4-electrones-por-atomo': { tipo: 'cálculo', tema: 'qu43', micro: 'mc-oxidacion', t: 'Contar los electrones de un solo átomo y no los de todos los átomos que cambian en la ecuación.',
      exp: tx`Los electrones transferidos son (cambio del número de oxidación) $\times$ (número de átomos que cambian, con coeficientes y subíndices). En $\ce{4Fe + 3O2 -> 2Fe2O3}$ cada $\ce{Fe}$ pierde 3, pero son 4 átomos: $4 \times 3 = 12$ electrones; los 6 átomos de $\ce{O}$ ganan $6 \times 2 = 12$.` },
    'u4-limitante-exceso': { tipo: 'procedimiento', tema: 'qu44', micro: 'mc-relacion-molar', t: 'Calcular el producto con el reactivo en exceso en lugar del limitante.',
      exp: tx`El producto lo fija el reactivo que se ACABA primero. Si haces la cuenta con el reactivo en exceso, supones que reacciona entero, pero no hay suficiente del otro: obtienes más producto del posible. Calcula el producto que daría cada reactivo; el menor es el correcto y su reactivo es el limitante.` },
    'u4-reacciona-vs-sobra': { tipo: 'cálculo', tema: 'qu44', micro: 'mc-relacion-molar', t: 'Confundir la cantidad de reactivo en exceso que reacciona con la que sobra.',
      exp: tx`Del reactivo en exceso, una parte reacciona (la que pide la relación molar con el limitante) y el resto sobra: sobrante $=$ inicial $-$ consumido. En la tabla Inicial / Cambio / Final el sobrante es la fila Final.` },
    'u4-rendimiento-reactivo': { tipo: 'procedimiento', tema: 'qu44', micro: 'mc-regla3', t: 'Comparar el producto real con la masa del reactivo en lugar de con el rendimiento teórico.',
      exp: tx`El rendimiento compara producto con producto: $\dfrac{\text{masa real de producto}}{\text{masa teórica de producto}} \times 100$. La masa teórica sale de la estequiometría; la masa del reactivo no es la referencia.` }
  });

  // ======================================================================================
  // Ayudantes
  // ======================================================================================
  const CAT = () => W.RQUI_CAT;
  const cl = Q.clean;
  const cs = x => +x.toPrecision(12);   // limpia sin anular números muy pequeños (masa de una molécula)
  const ce = (id, o) => Q.ce(id, o);
  const cd = (id, o) => '$' + Q.ce(id, o) + '$';
  const MM = id => Q.masaMolar(id);
  const A = el => CAT().masas[el];
  const comp = id => Q.parse(id).comp;
  const elsDe = id => Object.keys(comp(id));
  const nd = x => { x = Math.abs(x); for (let d = 0; d <= 6; d++) { const p = Math.pow(10, d); if (Math.abs(Math.round(x * p) - x * p) < 1e-6 * Math.max(1, x * p)) return d; } return 7; };
  const N = (x, d) => Q.n(cl(x), d);
  const UU = u => (u === '%' ? '\\%' : '\\mathrm{' + u + '}');
  const G = (x, u, d) => N(x, d) + '\\ ' + UU(u);
  const $G = (x, u, d) => '$' + G(x, u, d) + '$';
  const NAt = '6{,}02 \\times 10^{23}';
  const sci = (x, s) => Q.sci(x, s || 3);
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const mas = ids => Q.elementos(ids);
  const shuf = (R, a) => K.shuf(R, a);
  const T = s => '\\text{' + s + '}';
  const sub1 = (id, el) => comp(id)[el] || 0;
  const totAt = id => Object.values(comp(id)).reduce((s, v) => s + v, 0);
  const nomEl = el => (CAT().elementos[el] && CAT().elementos[el].nombre) || el;
  const DIAT = ['H2', 'N2', 'O2', 'F2', 'Cl2', 'Br2', 'I2'];
  // Decimales de las opciones numéricas: los de la respuesta y los distractores (máx. 2).
  const dOf = (ans, dis) => Math.min(2, Math.max(nd(ans), ...(dis || []).map(x => Math.min(2, nd(x.v)))));
  const NICE = [0.1, 0.2, 0.25, 0.4, 0.5, 1, 1.5, 2, 2.5, 3, 4, 5];
  const limpio = (x, d) => nd(x) <= (d == null ? 2 : d);
  // Masa molar sin multiplicar por los subíndices (error típico).
  const Msin = id => cl(elsDe(id).reduce((s, e) => s + A(e), 0));
  // Masa molar sin el subíndice de afuera del paréntesis.
  const Mparen = id => (/\)\d+/.test(id) ? MM(id.replace(/\)(\d+)/g, ')')) : null);
  // Masa molar olvidando el subíndice del elemento que más pesa en la fórmula.
  const MolvidaSub = id => {
    const c = comp(id); let best = null;
    Object.keys(c).forEach(e => { if (c[e] > 1) { const v = cl(MM(id) - (c[e] - 1) * A(e)); if (best == null || v < best) best = v; } });
    return best;
  };
  // Fórmula escrita a mano desde [[coef, id, estado?]] (solo ids del catálogo).
  const eqTex = (izq, der, flecha) => {
    const t = l => l.map(([c, id, e]) => (c > 1 ? c : '') + id + (e ? '(' + e + ')' : '')).join(' + ');
    return '\\ce{' + t(izq) + ' ' + (flecha || '->') + ' ' + t(der) + '}';
  };
  const sps = rx => Q.especiesRx(rx);
  const coef = (rx, id) => sps(rx).find(s => s.id === id).coef;
  const rxT = (rx, o) => '$' + Q.rxTex(rx, o) + '$';
  // Factores de la cadena
  const fMol = sp => ({ num: { v: 1, u: 'mol', sp }, den: { v: MM(sp), u: 'g', sp } });
  const fMasa = sp => ({ num: { v: MM(sp), u: 'g', sp }, den: { v: 1, u: 'mol', sp } });
  const fRel = (rx, a, de) => ({ num: { v: coef(rx, a), u: 'mol', sp: a }, den: { v: coef(rx, de), u: 'mol', sp: de }, rel: true });
  const fNA = (sp, txt) => ({ num: { v: NAt, txt: txt || 'moléculas', sp }, den: { v: 1, u: 'mol', sp } });
  const figSi = spec => (spec && L.K && L.K[spec.kind] ? spec : undefined);
  const figRedox = rx => (L.K && L.K.redox && Q.rx(rx).redox ? { kind: 'redox', rx } : undefined);
  // Opciones de texto para kinds 'problema' / 'pasos' (sin why): primero los distractores con error, luego el relleno.
  function txtOpts(R, o) {
    const conMis = shuf(R, (o.wr || []).filter(w => w && w.t && w.mis)), sin = shuf(R, (o.wr || []).filter(w => w && w.t && !w.mis));
    const op = Q.optsTxt(o.ok, conMis.concat(sin), 5);
    if (!op) return null;
    const out = {};
    Object.keys(o).forEach(k => { if (k !== 'ok' && k !== 'wr') out[k] = o[k]; });
    out.o = op; out.kind = o.kind || 'problema';
    return out;
  }
  // Numérica: decimales comunes y distractores positivos y finitos.
  function num(R, o) {
    const dis = (o.dis || []).filter(x => x && isFinite(x.v) && x.v > 0 && Math.abs(x.v - o.ans) > 0.021 * Math.abs(o.ans));
    const d = o.d != null ? o.d : (o.f ? 0 : dOf(o.ans, dis));
    return K.num(R, Object.assign({}, o, { dis, d }));
  }
  // Proporción de átomos (fórmula empírica que no es una sustancia del catálogo): $\ce{C} : \ce{H} = 1 : 2$
  const prop = (els, ns) => '$' + els.map(e => '\\ce{' + e + '}').join(' : ') + ' = ' + ns.join(' : ') + '$';
  const empComp = id => { const c = comp(id), v = Object.values(c), g = v.reduce(gcd); const o = {}; Object.keys(c).forEach(e => { o[e] = c[e] / g; }); return { comp: o, n: g }; };
  const formulaDe = (els, ns) => els.map((e, i) => e + (ns[i] > 1 ? ns[i] : '')).join('');
  const pal = id => { const s = Q.sp(id); return s.enlace === 'ionico' ? 'unidades fórmula' : (s.enlace === 'metalico' || elsDe(id).length === 1 && totAt(id) === 1) ? 'átomos' : 'moléculas'; };

  // Especies frecuentes
  const POOL_MM = ['H2O', 'CO2', 'NH3', 'CH4', 'H2SO4', 'HNO3', 'CaCO3', 'NaOH', 'Ca(OH)2', 'Mg(OH)2', 'Fe2O3', 'NaCl', 'KClO3', 'C6H12O6',
    'Na2CO3', 'NaHCO3', 'CuSO4', 'Al2O3', 'MgCl2', 'C2H5OH', 'Ca3(PO4)2', 'Fe(OH)3', '(NH4)2SO4', 'H3PO4', 'KMnO4', 'C3H8', 'SO3', 'Mg3N2',
    'Al(OH)3', 'Ba(OH)2', 'Cu(NO3)2', 'Ca(NO3)2', 'Al2(SO4)3', 'K2Cr2O7', 'NH4NO3', 'C12H22O11', 'Na2SO4', 'KNO3', 'AgNO3', 'BaSO4', 'SO2',
    'HCl', 'MgO', 'CaO', 'Na3PO4', 'Pb(NO3)2', 'C4H10'];
  const POOL_N = ['H2O', 'CO2', 'NH3', 'CH4', 'O2', 'N2', 'Cl2', 'H2', 'NaOH', 'CaCO3', 'HCl', 'H2SO4', 'NaCl', 'MgO', 'Fe2O3', 'C6H12O6', 'SO2',
    'SO3', 'KOH', 'Ca(OH)2', 'C2H5OH', 'Fe', 'Cu', 'Mg', 'Al', 'C', 'S', 'Na', 'Ca', 'Zn', 'HNO3', 'CuSO4', 'Al2O3', 'C3H8', 'NH4NO3', 'KClO3'];
  const POOL_MOLEC = ['H2O', 'CO2', 'NH3', 'CH4', 'C2H4', 'C2H2', 'H2O2', 'SO2', 'SO3', 'HCl', 'CH3OH', 'HCN', 'O3', 'C2H5OH', 'HCHO', 'CS2',
    'CCl4', 'CHCl3', 'H2S', 'PH3', 'C2H6', 'C3H8', 'N2H4', 'O2', 'N2', 'Cl2'];
  const POOL_DRAW = ['H2O', 'CO2', 'NH3', 'CH4', 'C2H4', 'C2H2', 'H2O2', 'SO2', 'SO3', 'HCl', 'CH3OH', 'HCN', 'O3', 'HCHO', 'CS2', 'H2S', 'C2H6', 'N2H4', 'PH3'];
  const POOL_PAREN = ['Ca(OH)2', 'Mg(OH)2', 'Al(OH)3', 'Fe(OH)3', 'Ba(OH)2', 'Ca(NO3)2', 'Cu(NO3)2', 'Pb(NO3)2', 'Mg(NO3)2', 'Al2(SO4)3', 'Fe2(SO4)3',
    '(NH4)2SO4', 'Ca3(PO4)2', 'CuSO4*5H2O', 'Zn(NO3)2', 'Ba(NO3)2', 'Fe(NO3)3', 'Ca(HCO3)2', '(NH4)2CO3', 'Cu(OH)2', 'Zn(OH)2', 'Ni(OH)2', 'Fe(OH)2', 'Pb(OH)2'];
  const POOL_EL = ['Fe2O3', 'CaCO3', 'H2O', 'CO2', 'NH3', 'CH4', 'MgO', 'SO3', 'SO2', 'NaOH', 'Al2O3', 'C6H12O6', 'H2SO4', 'CuO', 'CaO', 'NaCl', 'C3H8',
    'HNO3', 'Na2CO3', 'KClO3', 'Mg3N2', 'C2H6', 'SiO2', 'Ca(OH)2', 'Al(OH)3', 'Fe2(SO4)3'];

  // ======================================================================================
  // qu41 · El mol, masa molar y composición porcentual
  // ======================================================================================
  const teo41 = K.teo({
    intro: tx`<p>En el laboratorio no se cuentan átomos: se pesan. El <b>mol</b> es el puente entre lo que medimos con la balanza (gramos) y lo que ocurre entre partículas (átomos, moléculas, iones). Con él una ecuación química, que habla de partículas, se convierte en una receta en gramos. Esta clase es la base de toda la unidad: las fórmulas empíricas (4.2) y los cálculos estequiométricos (4.4) son conversiones mol ↔ gramos ↔ partículas.</p>`,
    ideas: [
      { t: 'El mol: una «docena» gigantesca',
        macro: tx`Una cucharada de agua (unos $18\ \mathrm{g}$), un clavo grande de hierro ($56\ \mathrm{g}$) o una cucharadita de sal ($58{,}5\ \mathrm{g}$) contienen cada uno UN mol de partículas. Son cantidades que se pueden pesar y tocar.`,
        submicro: tx`Un mol es la cantidad de sustancia que contiene $6{,}02 \times 10^{23}$ partículas: el número de Avogadro, $N_A$. Las partículas pueden ser átomos ($\ce{Fe}$), moléculas ($\ce{H2O}$) o unidades fórmula de un compuesto iónico ($\ce{NaCl}$, que no forma moléculas). Igual que una docena son 12 cosas, un mol son $6{,}02 \times 10^{23}$ cosas: el número es enorme porque las partículas son diminutas.`,
        simbolico: tx`$N = n \cdot N_A$, con $N_A = 6{,}02 \times 10^{23}\ \mathrm{mol^{-1}}$. Ejemplo: $0{,}5\ \mathrm{mol}$ de $\ce{CO2}$ son $0{,}5 \times 6{,}02 \times 10^{23} = 3{,}01 \times 10^{23}$ moléculas. Al revés, $n = \dfrac{N}{N_A}$: $1{,}204 \times 10^{24}$ átomos de $\ce{Fe}$ son $2\ \mathrm{mol}$.` },
      { t: 'Masa molar: la masa de un mol',
        macro: tx`Si pesas un mol de distintas sustancias obtienes masas distintas: $2\ \mathrm{g}$ de hidrógeno gaseoso, $18\ \mathrm{g}$ de agua, $44\ \mathrm{g}$ de dióxido de carbono, $342\ \mathrm{g}$ de azúcar de mesa. Esa masa es la <b>masa molar</b> $M$, en $\mathrm{g/mol}$.`,
        submicro: tx`Cada partícula tiene su propia masa, que depende de los átomos que la forman. La masa molar es la suma de las masas atómicas de TODOS los átomos de la fórmula: cada masa atómica se multiplica por su subíndice, y un subíndice fuera de un paréntesis multiplica todo lo que está dentro. En un hidrato, como el sulfato de cobre pentahidratado, también se suman las moléculas de agua de la red.`,
        simbolico: tx`$M(\ce{H2SO4}) = 2(1) + 32 + 4(16) = 98\ \mathrm{g/mol}$.<br>$M(\ce{Ca(OH)2}) = 40 + 2(16 + 1) = 74\ \mathrm{g/mol}$.<br>$M(\ce{CuSO4*5H2O}) = 63{,}5 + 32 + 4(16) + 5(18) = 249{,}5\ \mathrm{g/mol}$.<br>Error típico: olvidar el subíndice, $1 + 32 + 16 = 49$, que no corresponde a ninguna fórmula.` },
      { t: 'Moles de moléculas y moles de átomos',
        macro: tx`Si una receta pide «2 huevos por torta», para 3 tortas necesitas 6 huevos. Igual, una sustancia aporta tantos moles de cada átomo como indique su subíndice por cada mol de sustancia.`,
        submicro: tx`Una molécula de $\ce{H2O}$ tiene 2 átomos de $\ce{H}$ y 1 de $\ce{O}$, en total 3 átomos. Entonces $1\ \mathrm{mol}$ de agua contiene $2\ \mathrm{mol}$ de átomos de $\ce{H}$, $1\ \mathrm{mol}$ de átomos de $\ce{O}$ y $3\ \mathrm{mol}$ de átomos en total. Contar moléculas cuando piden átomos (o al revés) es un error muy frecuente.`,
        simbolico: tx`$n(\ce{H}) = 2\,n(\ce{H2O})$; $n(\ce{O}) = n(\ce{H2O})$. Con coeficiente: $\ce{3H2O}$ son 3 moléculas con $3 \times 2 = 6$ átomos de $\ce{H}$. El subíndice va dentro de la fórmula y no se cambia; el coeficiente cuenta fórmulas enteras.`,
        fig: { kind: 'particulas', cajas: [{ titulo: '4 moléculas de agua', estado: 'g', especies: [{ id: 'H2O', n: 4 }] }] } },
      { t: 'El mapa de conversiones: gramos ↔ moles ↔ partículas',
        macro: tx`La balanza da gramos; las preguntas suelen pedir moles, moléculas o átomos. El camino siempre pasa por los moles: gramos → (÷ $M$) → moles → (× $N_A$) → partículas → (× subíndice) → átomos.`,
        submicro: tx`Pasar de gramos a moles es «contar pesando»: si cada mol de agua pesa $18\ \mathrm{g}$, en $36\ \mathrm{g}$ caben 2 moles. Pasar de moles a partículas es multiplicar por el tamaño del paquete, $N_A$.`,
        simbolico: tx`Factores de conversión apilados, con la unidad que se cancela tachada:<br>$$36\ \cancel{\mathrm{g}\,\ce{H2O}} \times \dfrac{1\ \cancel{\mathrm{mol}\,\ce{H2O}}}{18\ \cancel{\mathrm{g}\,\ce{H2O}}} \times \dfrac{6{,}02 \times 10^{23}\ \text{moléculas}}{1\ \cancel{\mathrm{mol}\,\ce{H2O}}} = 1{,}20 \times 10^{24}\ \text{moléculas}$$ Comprueba siempre: lo que buscas va arriba y lo que tienes va abajo.` },
      { t: 'Un mol de cada sustancia: misma cantidad, distinta masa',
        macro: tx`Una docena de huevos y una docena de sandías tienen las mismas 12 unidades, pero no pesan lo mismo. Un mol de agua ($18\ \mathrm{g}$) y un mol de dióxido de carbono ($44\ \mathrm{g}$) tienen el mismo número de moléculas y masas distintas.`,
        submicro: tx`Las dos cajas del dibujo tienen el mismo número de moléculas, pero cada molécula de $\ce{CO2}$ es más pesada que una de $\ce{H2O}$. Por eso, con la MISMA masa de dos sustancias, hay más moles (y más partículas) de la que tiene menor masa molar.`,
        simbolico: tx`$n = \dfrac{m}{M}$: con $m = 88\ \mathrm{g}$, $n(\ce{CO2}) = \dfrac{88}{44} = 2\ \mathrm{mol}$ y $n(\ce{H2O}) = \dfrac{88}{18} \approx 4{,}9\ \mathrm{mol}$. «Un mol de cualquier sustancia pesa lo mismo» es una concepción errónea.`,
        fig: { kind: 'particulas', cajas: [{ titulo: 'Agua', estado: 'g', especies: [{ id: 'H2O', n: 5 }] }, { titulo: 'Dióxido de carbono', estado: 'g', especies: [{ id: 'CO2', n: 5 }] }] } },
      { t: 'Composición porcentual en masa',
        macro: tx`La etiqueta de un fertilizante dice «$35\,\%$ de nitrógeno»: de cada $100\ \mathrm{g}$, $35\ \mathrm{g}$ son nitrógeno. La composición porcentual es la misma en una pizca o en un camión del compuesto.`,
        submicro: tx`Como todas las unidades del compuesto son iguales, basta mirar UNA fórmula: qué fracción de su masa aportan los átomos de cada elemento. Cuenta la MASA de los átomos, no cuántos átomos hay: en $\ce{CH4}$ el carbono es 1 de 5 átomos, pero el $75\,\%$ de la masa.`,
        simbolico: tx`$\%\,E = \dfrac{(\text{subíndice de }E) \times A(E)}{M} \times 100$. En $\ce{CaCO3}$ ($M = 100\ \mathrm{g/mol}$): $\%\ce{Ca} = \dfrac{40}{100}\times 100 = 40\,\%$; $\%\ce{C} = 12\,\%$; $\%\ce{O} = \dfrac{3(16)}{100}\times 100 = 48\,\%$. Comprobación: $40 + 12 + 48 = 100\,\%$. En $\ce{NH4NO3}$ ($M = 80$): $\%\ce{N} = \dfrac{2(14)}{80}\times 100 = 35\,\%$.` }
    ],
    regla: tx`$n = \dfrac{m}{M}$ · $N = n \cdot N_A$ · $\%\,E = \dfrac{\text{subíndice} \times A(E)}{M} \times 100$`,
    si: [tx`Para pasar entre gramos, moles, moléculas y átomos de UNA sustancia.`, tx`Para saber qué fracción de la masa de un compuesto es un elemento (y cuánta masa de ese elemento hay en una muestra).`],
    no: [tx`Para pasar de una sustancia a OTRA en una reacción: eso necesita la ecuación balanceada y la relación molar (4.4).`, tx`No uses el número de átomos como si fuera la masa: el porcentaje es en masa.`],
    porque: tx`Las masas atómicas son relativas (el $\ce{C}$ pesa 12 veces lo que el $\ce{H}$). El número de Avogadro se eligió para que la masa atómica en $\mathrm{u}$ y la masa de un mol en gramos tengan el mismo número: $1\ \mathrm{u} \times 6{,}02 \times 10^{23} = 1\ \mathrm{g}$. Por eso la masa molar se lee directamente de las masas atómicas.`,
    convenciones: [tx`$N_A = 6{,}02 \times 10^{23}\ \mathrm{mol^{-1}}$ (tres cifras significativas).`, tx`Masas atómicas redondeadas que da el enunciado: $\mathrm{H} = 1$; $\mathrm{C} = 12$; $\mathrm{N} = 14$; $\mathrm{O} = 16$; $\mathrm{Na} = 23$; $\mathrm{Cl} = 35{,}5$; $\mathrm{Cu} = 63{,}5$…`, tx`Masa molar en $\mathrm{g/mol}$; coma decimal; resultados con las cifras significativas de los datos.`]
  });

  // ---- distractores reutilizables ----
  function disMM(id, k) {
    k = k == null ? 1 : k;
    const out = [], M = MM(id);
    const P = Q.parse(id);
    if (P.hidrato) { const base = id.split('*')[0]; out.push({ v: cl(k * MM(base)), mis: null }); out.push({ v: cl(k * (MM(base) + MM(P.hidrato.id))), mis: 'e-masa-molar-subindice' }); }
    const mp = Mparen(id); if (mp) out.push({ v: cl(k * mp), mis: 'e-masa-molar-subindice' });
    const ms = MolvidaSub(id); if (ms) out.push({ v: cl(k * ms), mis: 'e-masa-molar-subindice' });
    out.push({ v: cl(k * Msin(id)), mis: 'e-masa-molar-subindice' });
    if (k !== 1) { out.push({ v: M, mis: 'e-factor-invertido' }); out.push({ v: cl(M / k), mis: 'e-factor-invertido' }); }
    return out;
  }

  C.qu41 = {
    objetivo: [
      'Explicar qué es un mol y usar el número de Avogadro para contar partículas.',
      'Calcular masas molares (con subíndices, paréntesis e hidratos) a partir de las masas atómicas.',
      'Convertir entre gramos, moles, moléculas (o unidades fórmula) y átomos con factores de conversión.',
      'Calcular la composición porcentual en masa y la masa de un elemento contenida en una muestra.'
    ],
    teoria: teo41,
    ej: [[6, 3], [10, 5], [12, 4]],
    errores: [
      tx`Sumar las masas atómicas sin multiplicar por los subíndices: $M(\ce{H2SO4})$ no es $1 + 32 + 16$.`,
      tx`Olvidar que el subíndice de un paréntesis multiplica todo su contenido: $M(\ce{Ca(OH)2}) = 40 + 2(17) = 74$, no $57$.`,
      tx`Invertir el factor: para pasar de gramos a moles se DIVIDE entre la masa molar ($n = m/M$), no se multiplica.`,
      tx`Dividir entre $N_A$ cuando hay que multiplicar: medio mol son $3{,}01 \times 10^{23}$ partículas, no $8 \times 10^{-25}$.`,
      tx`Dar moléculas cuando piden átomos: en $1\ \mathrm{mol}$ de $\ce{NH3}$ hay $3\ \mathrm{mol}$ de átomos de $\ce{H}$.`,
      tx`Usar la masa del átomo para un elemento diatómico: $M(\ce{O2}) = 32\ \mathrm{g/mol}$, no $16$.`,
      tx`Creer que un mol de cualquier sustancia pesa lo mismo: un mol siempre tiene $6{,}02 \times 10^{23}$ partículas, pero su masa depende de la sustancia.`,
      tx`Calcular el porcentaje con el número de átomos o sobre la base equivocada: el total es la masa molar del compuesto.`
    ],
    preguntas: [
      // 1 · masa molar
      { d: 1, kind: 'problema', tipo: 'Masa molar de un compuesto', micro: 'mc-masa-molar', gen: R => {
        const id = R.pick(POOL_MM), M = MM(id);
        return num(R, { q: 'Calcula la masa molar de ' + cd(id) + '.', ans: M, u: 'g/mol', dis: disMM(id),
          masas: mas([id]), especies: [id], key: 'mm|' + id, verif: { f: 'masaMolar', args: [id], res: M },
          sol: { qsol: true, idea: 'Suma la masa de TODOS los átomos de la fórmula: cada masa atómica por su subíndice (un subíndice fuera del paréntesis multiplica todo lo de dentro).',
            piden: 'La masa de un mol de ' + cd(id) + '.', masasMolares: [id], res: 'M(' + ce(id) + ') = ' + G(M, 'g/mol'),
            verif: 'La masa molar debe ser mayor que la del átomo más pesado de la fórmula y se expresa en $\\mathrm{g/mol}$.' } });
      } },
      // 2 · gramos → moles
      { d: 1, kind: 'problema', tipo: 'De gramos a moles', micro: 'mc-mol', gen: R => {
        const id = R.pick(POOL_N), M = MM(id), n = R.pick(NICE), m = cl(n * M);
        if (!limpio(m)) return null;
        const dis = [{ v: cl(m * M), mis: 'e-factor-invertido' }, { v: cl(M / m), mis: 'e-factor-invertido' }];
        if (DIAT.includes(id)) dis.unshift({ v: cl(m / (M / 2)), mis: 'e-o-vs-o2' });
        if (Msin(id) !== M) dis.push({ v: cl(m / Msin(id)), mis: 'e-masa-molar-subindice' });
        return num(R, { q: '¿Cuántos moles hay en ' + $G(m, 'g') + ' de ' + cd(id) + '?', ans: n, u: 'mol', dis,
          masas: mas([id]), especies: [id], key: 'g2n|' + id + '|' + n, verif: { f: 'deMasa', args: [id, m], res: n },
          sol: { qsol: true, idea: 'Los moles se obtienen dividiendo la masa entre la masa molar: $n = \\dfrac{m}{M}$.', datos: ['m = ' + G(m, 'g')], piden: 'Los moles de ' + cd(id) + '.',
            masasMolares: [id], cadenas: [{ ini: { v: m, u: 'g', sp: id }, factores: [fMol(id)], fin: { v: n, u: 'mol', sp: id } }],
            res: 'n(' + ce(id) + ') = ' + G(n, 'mol'), verif: 'Orden de magnitud: $' + N(m) + '$ es ' + (n >= 1 ? 'mayor' : 'menor') + ' que $M = ' + N(M) + '$, así que el resultado debe ser ' + (n >= 1 ? 'mayor' : 'menor') + ' que $1\\ \\mathrm{mol}$ ✓' } });
      } },
      // 3 · moles → gramos
      { d: 1, kind: 'problema', tipo: 'De moles a gramos', micro: 'mc-mol', gen: R => {
        const id = R.pick(POOL_N), M = MM(id), n = R.pick(NICE), m = cl(n * M);
        if (!limpio(m)) return null;
        const dis = [{ v: cl(n / M), mis: 'e-factor-invertido' }, { v: cl(M / n), mis: 'e-factor-invertido' }];
        if (DIAT.includes(id)) dis.unshift({ v: cl(n * M / 2), mis: 'e-o-vs-o2' });
        if (Msin(id) !== M) dis.push({ v: cl(n * Msin(id)), mis: 'e-masa-molar-subindice' });
        return num(R, { q: '¿Qué masa tienen ' + $G(n, 'mol') + ' de ' + cd(id) + '?', ans: m, u: 'g', dis,
          masas: mas([id]), especies: [id], key: 'n2g|' + id + '|' + n, verif: { f: 'aMasa', args: [id, n], res: m },
          sol: { qsol: true, idea: 'La masa es moles por masa molar: $m = n \\cdot M$.', datos: ['n = ' + G(n, 'mol')], piden: 'La masa de ' + cd(id) + ' en gramos.',
            masasMolares: [id], cadenas: [{ ini: { v: n, u: 'mol', sp: id }, factores: [fMasa(id)], fin: { v: m, u: 'g', sp: id } }],
            res: 'm(' + ce(id) + ') = ' + G(m, 'g'), verif: 'Unidades: $\\mathrm{mol} \\times \\mathrm{g/mol} = \\mathrm{g}$ ✓' } });
      } },
      // 4 · concepto: un mol de distintas sustancias (concepción 6)
      { d: 1, kind: 'concepto', tipo: 'Un mol de distintas sustancias (dos niveles)', micro: 'mc-mol', gen: R => {
        const [a, b] = K.pickN(R, POOL_MOLEC.filter(x => !['HCl'].includes(x)), 2).sort((x, y) => MM(y) - MM(x));
        if (MM(a) === MM(b)) return null;
        const k = R.pick([1, 2, 0.5]), v = R.pick(['part', 'masa']);
        const muestras = $G(k, 'mol') + ' de ' + cd(a) + ' y ' + $G(k, 'mol') + ' de ' + cd(b);
        const why = { ok: 'Un mol siempre contiene $6{,}02 \\times 10^{23}$ partículas, pero la masa de cada partícula depende de la sustancia: por eso cada una tiene su propia masa molar.',
          wr: [{ t: 'Un mol es una cantidad fija de gramos, la misma para cualquier sustancia.', mis: 'm-mol-misma-masa' },
            { t: 'El número de partículas de un mol depende de la masa molar: a mayor masa molar, más partículas.', mis: 'm-mol-misma-masa' },
            { t: 'Las partículas más pesadas ocupan más lugar, así que en un mol caben menos.', mis: 'm-particulas-crecen' }] };
        if (v === 'part') return K.tt(R, { q: 'Se tienen ' + muestras + '. ¿Qué afirmación es correcta?',
          ok: 'Las dos muestras tienen el mismo número de moléculas.',
          wr: [{ t: 'Las dos muestras tienen la misma masa.', mis: 'm-mol-misma-masa' }, { t: 'La muestra de ' + cd(a) + ' tiene más moléculas porque su masa molar es mayor.', mis: 'm-mol-misma-masa' },
            { t: 'La muestra de ' + cd(b) + ' tiene más moléculas porque sus moléculas son más livianas.', mis: 'm-mol-misma-masa' }, { t: 'No se pueden comparar sin conocer el volumen de cada muestra.', mis: null }],
          why, masas: mas([a, b]), especies: [a, b], key: 'molmasa|' + a + '|' + b + '|' + k + '|' + v,
          sol: { qsol: true, idea: 'El mol cuenta partículas: misma cantidad de moles, mismo número de partículas.', datos: ['M(' + ce(a) + ') = ' + G(MM(a), 'g/mol'), 'M(' + ce(b) + ') = ' + G(MM(b), 'g/mol')],
            pasos: [['N = n \\cdot N_A = ' + N(k) + ' \\times ' + NAt + '\\ \\text{en las dos muestras}']], res: '\\text{mismo número de moléculas: } ' + sci(k * Q.NA) } });
        return K.tt(R, { q: 'Se tienen ' + muestras + '. ¿Cuál muestra tiene mayor masa?',
          ok: 'La de ' + cd(a) + ': ' + $G(cl(k * MM(a)), 'g') + '.',
          wr: [{ t: 'Las dos tienen la misma masa, porque las dos son ' + $G(k, 'mol') + '.', mis: 'm-mol-misma-masa' }, { t: 'La de ' + cd(b) + ': ' + $G(cl(k * MM(b)), 'g') + '.', mis: null },
            { t: 'La que tenga más átomos en cada molécula, aunque sean más livianos.', mis: 'e-atomos-vs-moleculas' }, { t: 'No se puede saber sin pesar las muestras.', mis: null }],
          why, masas: mas([a, b]), especies: [a, b], key: 'molmasa|' + a + '|' + b + '|' + k + '|' + v,
          sol: { qsol: true, idea: 'Misma cantidad de moles, pero cada sustancia tiene su masa molar: $m = n \\cdot M$.', masasMolares: [a, b],
            pasos: [['m(' + ce(a) + ') = ' + N(k) + ' \\times ' + N(MM(a)) + ' = ' + G(cl(k * MM(a)), 'g'), 'm(' + ce(b) + ') = ' + N(k) + ' \\times ' + N(MM(b)) + ' = ' + G(cl(k * MM(b)), 'g')]],
            res: 'm(' + ce(a) + ') > m(' + ce(b) + ')' } });
      } },
      // 5 · gráfica: contar átomos en un diagrama
      { d: 1, kind: 'grafica', tipo: 'Contar moléculas y átomos en un diagrama', micro: 'mc-subindices', gen: R => {
        const id = R.pick(POOL_DRAW), k = R.int(2, 6), c = comp(id), es = Object.keys(c), Tt = totAt(id);
        const v = R.pick(es.length > 1 ? ['el', 'el', 'tot', 'mol'] : ['el', 'mol']);
        const el = R.pick(es), s = c[el];
        let q, ans, dis;
        if (v === 'el') { q = '¿Cuántos átomos de ' + cd(el) + ' hay en el recuadro?'; ans = k * s; dis = [{ v: k, mis: 'e-atomos-vs-moleculas' }, { v: s, mis: 'm-coef-igual-subindice' }, { v: k + s, mis: 'm-coef-igual-subindice' }, { v: k * Tt, mis: 'e-atomos-vs-moleculas' }]; }
        else if (v === 'tot') { q = '¿Cuántos átomos hay en total en el recuadro?'; ans = k * Tt; dis = [{ v: k, mis: 'e-atomos-vs-moleculas' }, { v: Tt, mis: 'm-coef-igual-subindice' }, { v: k + Tt, mis: 'm-coef-igual-subindice' }, { v: k * s, mis: null }]; }
        else { q = '¿Cuántas moléculas hay en el recuadro?'; ans = k; dis = [{ v: k * Tt, mis: 'e-atomos-vs-moleculas' }, { v: Tt, mis: 'm-coef-igual-subindice' }, { v: k * s, mis: 'e-atomos-vs-moleculas' }, { v: k + 1, mis: null }]; }
        return num(R, { kind: 'grafica', q: 'El diagrama de partículas muestra una muestra gaseosa de ' + cd(id) + ' (cada esfera es un átomo). ' + q, ans, u: '', d: 0, dis,
          fig: { kind: 'particulas', cajas: [{ titulo: 'Muestra', estado: 'g', especies: [{ id, n: k }] }] }, especies: [id], key: 'cuenta|' + id + '|' + k + '|' + v + '|' + el,
          sol: { qsol: true, idea: 'Cada molécula del dibujo es una fórmula; el subíndice cuenta átomos dentro de UNA molécula y el número de moléculas hace de coeficiente.',
            datos: [T('moléculas: ') + k, T('fórmula: ') + ce(id)], pasos: [['\\text{El dibujo se escribe } ' + ce(id, { coef: k }), (v === 'mol' ? '\\text{moléculas} = ' + k : v === 'tot' ? '\\text{átomos} = ' + k + ' \\times ' + Tt + ' = ' + (k * Tt) : '\\text{átomos de } ' + ce(el) + ' = ' + k + ' \\times ' + s + ' = ' + (k * s))]],
            res: (v === 'mol' ? k + '\\ \\text{moléculas}' : v === 'tot' ? (k * Tt) + '\\ \\text{átomos}' : (k * s) + '\\ \\text{átomos de } ' + ce(el)) } });
      } },
      // 6 · moles → moléculas o átomos
      { d: 2, kind: 'problema', tipo: 'De moles a moléculas y átomos', micro: 'mc-mol', gen: R => {
        const id = R.pick(POOL_MOLEC.filter(x => totAt(x) > 1)), n = R.pick([0.1, 0.2, 0.25, 0.5, 1.5, 2, 2.5, 3, 4, 5]), c = comp(id), el = R.pick(Object.keys(c)), s = c[el], Tt = totAt(id);
        const v = R.pick(['mol', 'at']);
        const ans = cl(n * Q.NA * (v === 'at' ? s : 1)), uw = v === 'at' ? 'átomos' : 'moléculas';
        const dis = v === 'at'
          ? [{ v: cl(n * Q.NA), mis: 'e-atomos-vs-moleculas' }, { v: cs(n * s / Q.NA), mis: 'e-avogadro-invertido' }, { v: cl(n * Tt * Q.NA), mis: 'e-atomos-vs-moleculas' }, { v: cl(s * Q.NA), mis: null }]
          : [{ v: cs(n / Q.NA), mis: 'e-avogadro-invertido' }, { v: cl(n * Tt * Q.NA), mis: 'e-atomos-vs-moleculas' }, { v: cl(Q.NA / n), mis: 'e-avogadro-invertido' }, { v: cl(n * Q.NA * 10), mis: null }];
        const f = x => sci(x) + '\\ \\text{' + uw + '}';
        const fin = { v: sci(ans), txt: uw, sp: v === 'at' ? el : id };
        const facs = v === 'at' ? [{ num: { v: s, u: 'mol', sp: el }, den: { v: 1, u: 'mol', sp: id }, rel: false }, fNA(el, 'átomos')] : [fNA(id)];
        return num(R, { q: '¿Cuántos' + (v === 'at' ? ' átomos de ' + cd(el) : ' moléculas') + ' hay en ' + $G(n, 'mol') + ' de ' + cd(id) + '? Usa $N_A = ' + NAt + '\\ \\mathrm{mol^{-1}}$.',
          ans, u: uw, f, dis, especies: [id], key: 'n2N|' + id + '|' + n + '|' + v + '|' + (v === 'at' ? el : ''), verif: { f: 'particulas', args: [cl(n * (v === 'at' ? s : 1))], res: ans },
          sol: { qsol: true, idea: 'De moles a partículas se MULTIPLICA por $N_A$; para átomos de un elemento, antes se multiplica por su subíndice.', datos: ['n = ' + G(n, 'mol'), 'N_A = ' + NAt + '\\ \\mathrm{mol^{-1}}'],
            piden: v === 'at' ? 'El número de átomos de ' + cd(el) + '.' : 'El número de moléculas.',
            cadenas: [{ ini: { v: n, u: 'mol', sp: id }, factores: facs, fin }], res: 'N = ' + f(ans),
            verif: 'Orden de magnitud: ' + (n < 1 ? 'menos' : 'más') + ' de un mol debe dar ' + (n < 1 ? 'menos' : 'más') + ' de $' + NAt + '$ ' + (v === 'at' && s > 1 ? 'moléculas (y ' + s + ' veces más átomos)' : 'partículas') + ' ✓' } });
      } },
      // 7 · gramos → moléculas / átomos (varios pasos)
      { d: 2, kind: 'pasos', tipo: 'De gramos a moléculas y átomos', micro: 'mc-mol', gen: R => {
        const id = R.pick(POOL_MOLEC.filter(x => totAt(x) > 1)), M = MM(id), n = R.pick([0.1, 0.2, 0.25, 0.5, 1.5, 2, 2.5, 3]), m = cl(n * M);
        if (!limpio(m)) return null;
        const c = comp(id), el = R.pick(Object.keys(c)), s = c[el], v = R.pick(['mol', 'at']), uw = v === 'at' ? 'átomos' : 'moléculas';
        const ans = cl(n * Q.NA * (v === 'at' ? s : 1));
        const dis = [{ v: cl(m * Q.NA * (v === 'at' ? s : 1)), mis: 'e-factor-invertido' }, { v: cs(n / Q.NA), mis: 'e-avogadro-invertido' },
          v === 'at' ? { v: cl(n * Q.NA), mis: 'e-atomos-vs-moleculas' } : { v: cl(n * totAt(id) * Q.NA), mis: 'e-atomos-vs-moleculas' },
          { v: cl(m / Msin(id) * Q.NA * (v === 'at' ? s : 1)), mis: 'e-masa-molar-subindice' }];
        const f = x => sci(x) + '\\ \\text{' + uw + '}';
        const facs = [fMol(id)].concat(v === 'at' ? [{ num: { v: s, u: 'mol', sp: el }, den: { v: 1, u: 'mol', sp: id }, rel: false }, fNA(el, 'átomos')] : [fNA(id)]);
        return num(R, { kind: 'pasos', q: '¿Cuántos' + (v === 'at' ? ' átomos de ' + cd(el) : ' moléculas') + ' hay en ' + $G(m, 'g') + ' de ' + cd(id) + '? Usa $N_A = ' + NAt + '\\ \\mathrm{mol^{-1}}$.',
          ans, u: uw, f, dis, masas: mas([id]), especies: [id], key: 'g2N|' + id + '|' + n + '|' + v + '|' + (v === 'at' ? el : ''), verif: { f: 'particulas', args: [cl(m / M * (v === 'at' ? s : 1))], res: ans },
          sol: { qsol: true, idea: 'Siempre se pasa por los moles: gramos → moles (÷ M) → partículas (× $N_A$)' + (v === 'at' ? ', y el subíndice da los átomos de cada molécula.' : '.'), datos: ['m = ' + G(m, 'g')],
            piden: v === 'at' ? 'Los átomos de ' + cd(el) + '.' : 'Las moléculas de ' + cd(id) + '.', masasMolares: [id],
            cadenas: [{ ini: { v: m, u: 'g', sp: id }, factores: facs, fin: { v: sci(ans), txt: uw, sp: v === 'at' ? el : id } }], res: 'N = ' + f(ans),
            verif: 'Hay $' + N(n) + '\\ \\mathrm{mol}$ de moléculas' + (v === 'at' ? ' y ' + s + ' átomos de $' + ce(el) + '$ en cada una' : '') + ': el resultado es ' + N(cl(n * (v === 'at' ? s : 1))) + ' veces $N_A$ ✓' } });
      } },
      // 8 · composición porcentual
      { d: 2, kind: 'problema', tipo: 'Composición porcentual en masa', micro: 'mc-masa-molar', gen: R => {
        const cands = [];
        ['CaCO3', 'NaOH', 'MgO', 'SO2', 'SO3', 'CH4', 'Fe2O3', 'NH4NO3', 'C2H6', 'C6H12O6', 'CH3COOH', 'N2H4', 'CH3OH', 'Mg3N2', 'Li3N', 'SiH4', 'MgSO4', 'HCHO', 'NaNO3', 'CuSO4', 'KOH', 'H2O', 'NH3', 'H2SO4', 'Ca(OH)2', 'C3H8']
          .forEach(id => { const p = Q.pctComp(id); Object.keys(p).forEach(el => { if (nd(p[el]) <= 1) cands.push([id, el]); }); });
        const [id, el] = R.pick(cands), M = MM(id), s = sub1(id, el), p = Q.pctComp(id)[el];
        const dis = [{ v: cl(A(el) / M * 100), mis: 'e-masa-molar-subindice' }, { v: cl(s * A(el) / (M - s * A(el)) * 100), mis: 'e-porcentaje-base' },
          { v: cl(s / totAt(id) * 100), mis: 'u4-pct-atomos' }, { v: cl(100 - p), mis: null }, { v: cl(M / (s * A(el))), mis: 'e-porcentaje-base' }];
        const f = x => Q.n(x, nd(x) === 0 ? 0 : 1) + '\\,\\%';
        return num(R, { q: '¿Qué porcentaje en masa de ' + cd(el) + ' contiene ' + cd(id) + '?', ans: p, u: '%', f, dis,
          masas: mas([id]), especies: [id], key: 'pct|' + id + '|' + el, verif: { f: 'pctComp', args: [id], res: { [el]: p } },
          sol: { qsol: true, idea: 'Porcentaje $=$ masa de los átomos del elemento en UNA fórmula entre la masa molar, por 100.', piden: 'El porcentaje en masa de ' + cd(el) + '.', masasMolares: [id],
            pasos: [['\\%\\,' + ce(el) + ' = \\dfrac{' + (s > 1 ? s + '(' + N(A(el)) + ')' : N(A(el))) + '}{' + N(M) + '} \\times 100 = ' + N(p) + '\\,\\%']],
            res: '\\%\\,' + ce(el) + ' = ' + N(p) + '\\,\\%', verif: 'Los porcentajes de todos los elementos de $' + ce(id) + '$ suman $100\\,\\%$ ✓' } });
      } },
      // 9 · concepto: igual masa, ¿cuál tiene más moles?
      { d: 2, kind: 'concepto', tipo: 'Igual masa de dos sustancias (dos niveles)', micro: 'mc-mol', gen: R => {
        const [a, b] = K.pickN(R, POOL_MOLEC, 2).sort((x, y) => MM(x) - MM(y));
        if (MM(a) === MM(b)) return null;
        const m = R.pick([10, 20, 50, 100]), v = R.pick(['moles', 'moléculas']);
        return K.tt(R, { q: 'Se pesan ' + $G(m, 'g') + ' de ' + cd(a) + ' y ' + $G(m, 'g') + ' de ' + cd(b) + '. ¿Cuál muestra contiene más ' + v + '?',
          ok: 'La de ' + cd(a) + '.',
          wr: [{ t: 'La de ' + cd(b) + ', porque su masa molar es mayor.', mis: 'm-mol-misma-masa' }, { t: 'Las dos tienen la misma cantidad, porque tienen la misma masa.', mis: 'm-mol-misma-masa' },
            { t: 'La que tenga más átomos en cada molécula.', mis: 'e-atomos-vs-moleculas' }, { t: 'No se puede saber sin conocer la densidad.', mis: null }],
          why: { ok: 'Como $n = \\dfrac{m}{M}$, con la misma masa hay más moles (y más moléculas) de la sustancia de menor masa molar: sus moléculas son más livianas.',
            wr: [{ t: 'Igual masa significa igual número de partículas.', mis: 'm-mol-misma-masa' }, { t: 'Las moléculas más pesadas son más numerosas.', mis: 'm-mol-misma-masa' },
              { t: 'Hay más moléculas donde cada molécula tiene más átomos.', mis: 'e-atomos-vs-moleculas' }] },
          masas: mas([a, b]), especies: [a, b], key: 'igm|' + a + '|' + b + '|' + m + '|' + v,
          sol: { qsol: true, idea: 'Con la misma masa, gana la sustancia de menor masa molar.', masasMolares: [a, b],
            pasos: [['n(' + ce(a) + ') = \\dfrac{' + m + '}{' + N(MM(a)) + '} \\approx ' + N(Math.round(m / MM(a) * 100) / 100) + '\\ \\mathrm{mol}', 'n(' + ce(b) + ') = \\dfrac{' + m + '}{' + N(MM(b)) + '} \\approx ' + N(Math.round(m / MM(b) * 100) / 100) + '\\ \\mathrm{mol}']],
            res: 'n(' + ce(a) + ') > n(' + ce(b) + ')' } });
      } },
      // 10 · gráfica: diagrama → masa de la muestra
      { d: 2, kind: 'grafica', tipo: 'Del diagrama de partículas a la masa', micro: 'mc-mol', gen: R => {
        const id = R.pick(POOL_DRAW), k = R.int(2, 6), s = R.pick([0.1, 0.5, 1, 2]), M = MM(id), n = cl(k * s), ans = cl(n * M);
        if (!limpio(ans)) return null;
        const dis = [{ v: cl(k * M), mis: null }, { v: cl(n * Msin(id)), mis: 'e-masa-molar-subindice' }, { v: cl(k * totAt(id) * s * M), mis: 'e-atomos-vs-moleculas' }, { v: cl(n / M), mis: 'e-factor-invertido' }, { v: cl(M / n), mis: 'e-factor-invertido' }];
        return num(R, { kind: 'grafica', q: 'En el diagrama, cada molécula dibujada representa ' + $G(s, 'mol') + ' de ' + cd(id) + '. ¿Cuál es la masa de la muestra?', ans, u: 'g', dis,
          fig: { kind: 'particulas', cajas: [{ titulo: 'Muestra', estado: 'g', especies: [{ id, n: k }] }] }, masas: mas([id]), especies: [id],
          key: 'figm|' + id + '|' + k + '|' + s, verif: { f: 'aMasa', args: [id, n], res: ans },
          sol: { qsol: true, idea: 'Cuenta las MOLÉCULAS (no los átomos), pásalas a moles con la escala del dibujo y multiplica por la masa molar.', datos: [T('moléculas dibujadas: ') + k, T('escala: ') + G(s, 'mol') + T(' por molécula')],
            masasMolares: [id], pasos: [['n = ' + k + ' \\times ' + N(s) + ' = ' + G(n, 'mol')]], cadenas: [{ ini: { v: n, u: 'mol', sp: id }, factores: [fMasa(id)], fin: { v: ans, u: 'g', sp: id } }],
            res: 'm = ' + G(ans, 'g') } });
      } },
      // 11 · masa de un elemento en una muestra
      { d: 3, kind: 'pasos', tipo: 'Masa de un elemento en una muestra', micro: 'mc-masa-molar', gen: R => {
        const id = R.pick(POOL_EL), M = MM(id), n = R.pick([0.1, 0.2, 0.25, 0.5, 1, 2, 3]), m = cl(n * M), c = comp(id), el = R.pick(Object.keys(c)), s = c[el], ans = cl(n * s * A(el));
        if (!limpio(m) || !limpio(ans)) return null;
        const dis = [{ v: cl(n * A(el)), mis: 'e-masa-molar-subindice' }, { v: cl(m - ans), mis: 'e-porcentaje-base' }, { v: cl(m * s * A(el) / 100), mis: 'e-porcentaje-base' }];
        if (['O', 'N', 'H', 'Cl'].includes(el)) dis.push({ v: cl(2 * ans), mis: 'e-o-vs-o2' });
        dis.push({ v: cl(m * M / (s * A(el))), mis: 'e-factor-invertido' });
        return num(R, { kind: 'pasos', q: '¿Cuántos gramos de ' + cd(el) + ' hay en ' + $G(m, 'g') + ' de ' + cd(id) + '?', ans, u: 'g', dis,
          masas: mas([id]), especies: [id], key: 'mel|' + id + '|' + n + '|' + el, verif: { f: 'aMasa', args: [el, cl(n * s)], res: ans },
          sol: { qsol: true, idea: 'Pasa la muestra a moles; cada mol de compuesto tiene tantos moles de átomos del elemento como su subíndice.', datos: ['m(' + ce(id) + ') = ' + G(m, 'g')],
            piden: 'La masa de ' + cd(el) + ' contenida en la muestra.', masasMolares: [id],
            cadenas: [{ ini: { v: m, u: 'g', sp: id }, factores: [fMol(id), { num: { v: s, u: 'mol', sp: el }, den: { v: 1, u: 'mol', sp: id }, rel: false }, fMasa(el)], fin: { v: ans, u: 'g', sp: el } }],
            res: 'm(' + ce(el) + ') = ' + G(ans, 'g'), verif: 'Con la composición porcentual: $' + N(m) + ' \\times \\dfrac{' + N(cl(s * A(el))) + '}{' + N(M) + '} = ' + N(ans) + '$ ✓ (menor que la masa de la muestra)' } });
      } },
      // 12 · masa de una molécula
      { d: 3, kind: 'pasos', tipo: 'Masa de una sola molécula', micro: 'mc-mol', gen: R => {
        const id = R.pick(POOL_MOLEC.concat(['Fe', 'Cu', 'Mg', 'Al', 'Na', 'Ca', 'C', 'S', 'Zn', 'Ag', 'Pb', 'Hg'])), M = MM(id), ans = cs(M / Q.NA), at = totAt(id) === 1;
        const f = x => sci(x) + '\\ \\mathrm{g}';
        return num(R, { kind: 'pasos', q: '¿Cuál es la masa, en gramos, de ' + (at ? 'UN átomo' : 'UNA molécula') + ' de ' + cd(id) + '? Usa $N_A = ' + NAt + '\\ \\mathrm{mol^{-1}}$.', ans, u: 'g', f,
          dis: [{ v: cl(M * Q.NA), mis: 'e-avogadro-invertido' }, { v: cl(Q.NA / M), mis: 'e-avogadro-invertido' }, { v: M, mis: 'e-avogadro-invertido' }, { v: cl(1 / M), mis: 'e-factor-invertido' }, { v: Q.NA, mis: null }],
          masas: mas([id]), especies: [id], key: 'm1|' + id,
          sol: { qsol: true, idea: 'Un mol ($6{,}02 \\times 10^{23}$ partículas) pesa $M$ gramos; una sola partícula pesa $M$ dividido entre $N_A$.', masasMolares: [id],
            cadenas: [{ ini: { v: 1, txt: at ? 'átomo' : 'molécula', sp: id }, factores: [{ num: { v: 1, u: 'mol', sp: id }, den: { v: NAt, txt: at ? 'átomo' : 'molécula', sp: id } }, fMasa(id)], fin: { v: sci(ans), u: 'g', sp: id } }],
            res: 'm = ' + f(ans), verif: 'Una molécula es diminuta: su masa debe ser muchísimo menor que $1\\ \\mathrm{g}$ (exponente negativo) ✓' } });
      } },
      // 13 · masa de compuesto que contiene cierta masa de un elemento
      { d: 3, kind: 'pasos', tipo: 'Masa de compuesto para cierta masa de un elemento', micro: 'mc-masa-molar', gen: R => {
        const id = R.pick(POOL_EL), M = MM(id), n = R.pick([0.1, 0.2, 0.25, 0.5, 1, 2]), c = comp(id), el = R.pick(Object.keys(c)), s = c[el], mE = cl(n * s * A(el)), ans = cl(n * M);
        if (!limpio(mE) || !limpio(ans)) return null;
        const dis = [{ v: cl(mE * M / A(el)), mis: 'e-masa-molar-subindice' }, { v: cl(mE * s * A(el) / M), mis: 'e-porcentaje-base' }, { v: cl(mE + n * (M - s * A(el)) * 2), mis: null }, { v: cl(n * M / s), mis: 'e-masa-molar-subindice' }];
        return num(R, { kind: 'pasos', q: '¿Qué masa de ' + cd(id) + ' contiene exactamente ' + $G(mE, 'g') + ' de ' + cd(el) + '?', ans, u: 'g', dis,
          masas: mas([id]), especies: [id], key: 'rmel|' + id + '|' + n + '|' + el, verif: { f: 'aMasa', args: [id, n], res: ans },
          sol: { qsol: true, idea: 'Ahora el camino va al revés: gramos del elemento → moles del elemento → moles de compuesto (÷ subíndice) → gramos de compuesto.', datos: ['m(' + ce(el) + ') = ' + G(mE, 'g')],
            masasMolares: [id], cadenas: [{ ini: { v: mE, u: 'g', sp: el }, factores: [fMol(el), { num: { v: 1, u: 'mol', sp: id }, den: { v: s, u: 'mol', sp: el }, rel: false }, fMasa(id)], fin: { v: ans, u: 'g', sp: id } }],
            res: 'm(' + ce(id) + ') = ' + G(ans, 'g'), verif: 'La muestra de compuesto debe pesar MÁS que el elemento que contiene: $' + N(ans) + ' > ' + N(mE) + '$ ✓' } });
      } },
      // 14 · masa molar con paréntesis e hidratos
      { d: 2, kind: 'problema', tipo: 'Masa molar con paréntesis e hidratos', micro: 'mc-masa-molar', gen: R => {
        const id = R.pick(POOL_PAREN), M = MM(id), k = R.pick([1, 1, 0.5, 2, 3]), ans = cl(k * M);
        if (!limpio(ans)) return null;
        const q = k === 1 ? 'Calcula la masa molar de ' + cd(id) + '.' : '¿Qué masa tienen ' + $G(k, 'mol') + ' de ' + cd(id) + '?';
        return num(R, { q, ans, u: k === 1 ? 'g/mol' : 'g', dis: disMM(id, k), masas: mas([id]), especies: [id], key: 'mmp|' + id + '|' + k,
          verif: k === 1 ? { f: 'masaMolar', args: [id], res: M } : { f: 'aMasa', args: [id, k], res: ans },
          sol: { qsol: true, idea: 'El subíndice de afuera del paréntesis multiplica a TODOS los átomos de adentro; en un hidrato se suman las moléculas de agua.', masasMolares: [id],
            pasos: k === 1 ? [] : [['m = n \\cdot M = ' + N(k) + ' \\times ' + N(M) + ' = ' + G(ans, 'g')]], res: k === 1 ? 'M(' + ce(id) + ') = ' + G(M, 'g/mol') : 'm = ' + G(ans, 'g') } });
      } },
      // 15 · concepto: ¿dónde hay más átomos de un elemento?
      { d: 3, kind: 'concepto', tipo: 'Comparar átomos en dos muestras (dos niveles)', micro: 'mc-mol', gen: R => {
        const OX = ['H2O', 'CO2', 'SO2', 'SO3', 'O2', 'O3', 'H2O2', 'CaCO3', 'NaOH', 'MgO', 'Fe2O3', 'HNO3', 'H2SO4', 'CO', 'NO2', 'CH3OH', 'C6H12O6', 'Al2O3'];
        const [a, b] = K.pickN(R, OX, 2), na = R.pick([0.5, 1, 1.5, 2, 3]), nb = R.pick([0.5, 1, 1.5, 2, 3]);
        const ma = cl(na * MM(a)), mb = cl(nb * MM(b)), oa = cl(na * sub1(a, 'O')), ob = cl(nb * sub1(b, 'O'));
        if (!limpio(ma) || !limpio(mb)) return null;
        const ok = oa > ob ? 'En la de ' + cd(a) + '.' : ob > oa ? 'En la de ' + cd(b) + '.' : 'En las dos hay el mismo número de átomos de oxígeno.';
        const todas = ['En la de ' + cd(a) + '.', 'En la de ' + cd(b) + '.', 'En las dos hay el mismo número de átomos de oxígeno.'];
        const mayorMasa = ma > mb ? todas[0] : mb > ma ? todas[1] : null;
        const wr = todas.filter(x => x !== ok).map(x => ({ t: x, mis: x === mayorMasa ? 'm-mol-misma-masa' : 'e-atomos-vs-moleculas' }))
          .concat([{ t: 'No se puede comparar porque son sustancias distintas.', mis: null }, { t: 'No se puede saber sin contar las moléculas una por una.', mis: null }]);
        return K.tt(R, { q: 'Se tienen ' + $G(ma, 'g') + ' de ' + cd(a) + ' y ' + $G(mb, 'g') + ' de ' + cd(b) + '. ¿En qué muestra hay más átomos de oxígeno?', ok, wr,
          why: { ok: 'Hay que pasar cada masa a moles ($n = m/M$) y multiplicar por el subíndice del oxígeno: los átomos de $\\ce{O}$ son proporcionales a $n \\times$ subíndice.',
            wr: [{ t: 'La muestra con más gramos tiene más átomos.', mis: 'm-mol-misma-masa' }, { t: 'Basta mirar el subíndice del oxígeno de cada fórmula.', mis: 'e-atomos-vs-moleculas' },
              { t: 'Los moles de la sustancia son los moles de átomos de oxígeno.', mis: 'e-atomos-vs-moleculas' }] },
          masas: mas([a, b]), especies: [a, b], key: 'atO|' + a + '|' + na + '|' + b + '|' + nb,
          sol: { qsol: true, idea: 'Compara moles de átomos de $\\ce{O}$: $n(\\ce{O}) = \\dfrac{m}{M} \\times \\text{subíndice}$.', masasMolares: [a, b],
            pasos: [['n_{\\ce{O}}(' + ce(a) + ') = \\dfrac{' + N(ma) + '}{' + N(MM(a)) + '} \\times ' + sub1(a, 'O') + ' = ' + N(oa) + '\\ \\mathrm{mol}', 'n_{\\ce{O}}(' + ce(b) + ') = \\dfrac{' + N(mb) + '}{' + N(MM(b)) + '} \\times ' + sub1(b, 'O') + ' = ' + N(ob) + '\\ \\mathrm{mol}']],
            res: oa > ob ? ce(a) : ob > oa ? ce(b) : T('iguales') } });
      } },
      // 16 · moles de átomos en moles de compuesto
      { d: 1, kind: 'problema', tipo: 'Moles de átomos en un compuesto', micro: 'mc-subindices', gen: R => {
        const id = R.pick(POOL_MM.filter(x => Object.values(comp(x)).some(v => v > 1))), c = comp(id), el = R.pick(Object.keys(c).filter(e => c[e] > 1)), s = c[el], n = R.pick([0.5, 1, 2, 3, 4, 5, 0.25]), ans = cl(n * s);
        const dis = [{ v: n, mis: 'e-atomos-vs-moleculas' }, { v: s, mis: null }, { v: cl(n * totAt(id)), mis: 'e-atomos-vs-moleculas' }, { v: cl(n + s), mis: 'm-coef-igual-subindice' }, { v: cl(n / s), mis: null }];
        return num(R, { q: '¿Cuántos moles de átomos de ' + cd(el) + ' hay en ' + $G(n, 'mol') + ' de ' + cd(id) + '?', ans, u: 'mol', dis, especies: [id], key: 'nat|' + id + '|' + el + '|' + n,
          sol: { qsol: true, idea: 'Cada unidad de ' + cd(id) + ' tiene ' + s + ' átomos de ' + cd(el) + ': los moles de átomos son ' + s + ' veces los moles de compuesto.', datos: ['n(' + ce(id) + ') = ' + G(n, 'mol')],
            cadenas: [{ ini: { v: n, u: 'mol', sp: id }, factores: [{ num: { v: s, u: 'mol', sp: el }, den: { v: 1, u: 'mol', sp: id }, rel: false }], fin: { v: ans, u: 'mol', sp: el } }],
            res: 'n(' + ce(el) + ') = ' + G(ans, 'mol') } });
      } }
    ]
  };
  // @@FIN
})();
