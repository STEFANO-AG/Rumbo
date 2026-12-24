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
      exp: tx`La composición porcentual es en MASA: $\%\,E = \dfrac{(\text{subíndice})\times(\text{masa atómica})}{M} \times 100$. Por ejemplo, en $\ce{CH4}$ hay 1 átomo de $\ce{C}$ de 5, pero el carbono es el $\dfrac{12}{16}\times 100 = 75\,\%$ de la masa, no el $20\,\%$.` },
    'u4-masas-como-moles': { tipo: 'procedimiento', tema: 'qu42', micro: 'mc-mol', t: 'Usar los gramos o los porcentajes como si fueran moles al buscar la fórmula empírica.',
      exp: tx`Los subíndices cuentan ÁTOMOS, así que primero se pasa cada masa a moles: $n = \dfrac{m}{M}$. Por ejemplo, con $70\un{g}$ de $\ce{Fe}$ y $30\un{g}$ de $\ce{O}$ la proporción NO es $7 : 3$: es $\dfrac{70}{56} : \dfrac{30}{16} = 1{,}25 : 1{,}875 = 2 : 3$, es decir $\ce{Fe2O3}$.` },
    'u4-volumen-gramos': { tipo: 'procedimiento', tema: 'qu41', micro: 'mc-mol', t: 'Multiplicar los gramos de un gas por el volumen molar.',
      exp: tx`El volumen molar cuenta litros por cada MOL: $22{,}4\un{L/mol}$ a $0\,^{\circ}\mathrm{C}$ y $1\un{atm}$. Los gramos se pasan antes a moles. Por ejemplo, $34\un{g}$ de $\ce{NH3}$ son $2\un{mol}$, es decir $44{,}8\un{L}$, no $34 \times 22{,}4$.` },
    'u4-olvida-resta': { tipo: 'procedimiento', tema: 'qu42', micro: null, t: 'Tomar la masa del producto como si fuera la masa del elemento que se le unió.',
      exp: tx`Por ejemplo, si un metal se calienta en el aire y su masa sube de $2{,}4\un{g}$ a $4{,}0\un{g}$, el oxígeno que se unió es la DIFERENCIA: $4{,}0 - 2{,}4 = 1{,}6\un{g}$. La masa no aparece de la nada: es el oxígeno del aire que quedó combinado.` },
    'u4-olvida-oxigeno': { tipo: 'procedimiento', tema: 'qu42', micro: null, t: 'Olvidar el oxígeno del compuesto cuando su masa se calcula por diferencia.',
      exp: tx`En un compuesto de $\ce{C}$, $\ce{H}$ y $\ce{O}$ la masa de oxígeno casi nunca se da: se calcula restando, $m(\ce{O}) = m_{\text{muestra}} - m(\ce{C}) - m(\ce{H})$. Si la omites, obtienes la fórmula de un hidrocarburo que no es la sustancia analizada.` },
    'u4-coef-no-minimos': { tipo: 'procedimiento', tema: 'qu43', micro: 'mc-balanceo', t: 'Dejar coeficientes que balancean pero no son los enteros más pequeños.',
      exp: tx`Por ejemplo, $\ce{4H2 + 2O2 -> 4H2O}$ conserva los átomos, pero por convención la ecuación se escribe con los enteros MÁS PEQUEÑOS: se divide todo entre 2 y queda $\ce{2H2 + O2 -> 2H2O}$.` },
    'u4-tipo-reaccion': { tipo: 'conceptual', tema: 'qu43', micro: null, t: 'Confundir los tipos de reacción (síntesis, descomposición, desplazamiento, combustión, neutralización).',
      exp: tx`Síntesis: varias sustancias forman UNA ($\ce{A + B -> AB}$). Descomposición: UNA sustancia da varias ($\ce{AB -> A + B}$). Desplazamiento simple: un elemento reemplaza a otro en un compuesto ($\ce{A + BC -> AC + B}$). Doble desplazamiento: dos compuestos intercambian sus iones ($\ce{AB + CD -> AD + CB}$). Combustión: un combustible con $\ce{O2}$ da $\ce{CO2}$ y $\ce{H2O}$. Neutralización: ácido $+$ base $\to$ sal $+$ agua.` },
    'u4-estados': { tipo: 'lectura', tema: 'qu43', micro: null, t: 'Leer mal los símbolos de estado y las marcas de una ecuación.',
      exp: tx`(s) sólido, (l) líquido, (g) gas, (ac) disuelto en agua (acuoso). La flecha hacia arriba indica un gas que se desprende y la flecha hacia abajo, un sólido que precipita. Sobre la flecha van las condiciones: $\Delta$ es calentamiento. Por ejemplo, $\ce{NaCl(ac)}$ es sal disuelta, no sal líquida (fundida, a más de $800\ ^{\circ}\mathrm{C}$).` },
    'u4-algebra-subindice': { tipo: 'procedimiento', tema: 'qu43', micro: 'mc-balanceo', t: 'Plantear mal una ecuación del balanceo algebraico (olvidar el subíndice o el lado de la ecuación).',
      exp: tx`En el método algebraico cada coeficiente es una letra y, para cada elemento, los átomos de la izquierda se igualan con los de la derecha, multiplicando cada letra por el subíndice del elemento en esa fórmula. Por ejemplo, en $a\,\ce{CH4} + b\,\ce{O2} \longrightarrow c\,\ce{CO2} + d\,\ce{H2O}$: $\ce{C}$: $a = c$; $\ce{H}$: $4a = 2d$; $\ce{O}$: $2b = 2c + d$.` },
    'u4-electrones-por-atomo': { tipo: 'cálculo', tema: 'qu43', micro: 'mc-oxidacion', t: 'Contar los electrones de un solo átomo y no los de todos los átomos que cambian en la ecuación.',
      exp: tx`Los electrones transferidos son (cambio del número de oxidación) $\times$ (número de átomos que cambian, con coeficientes y subíndices). Por ejemplo, en $\ce{4Fe + 3O2 -> 2Fe2O3}$ cada $\ce{Fe}$ pierde 3, pero son 4 átomos: $4 \times 3 = 12$ electrones; los 6 átomos de $\ce{O}$ ganan $6 \times 2 = 12$.` },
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
  const VM = 22.4;   // volumen molar de un gas a 0 °C y 1 atm, en L/mol
  const fVol = sp => ({ num: { v: VM, u: 'L', sp }, den: { v: 1, u: 'mol', sp } });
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
    let dis = (o.dis || []).filter(x => x && isFinite(x.v) && x.v > 0 && Math.abs(x.v - o.ans) > 0.021 * Math.abs(o.ans));
    let d = o.d != null ? o.d : (o.f ? 0 : dOf(o.ans, dis));
    if (o.d == null && !o.f && isFinite(o.ans)) {
      // Que ningún distractor se muestre redondeado (0,125 → «0,13») ni se añadan decimales de sobra a una respuesta entera («159,00 g»):
      // se usan los decimales de la respuesta y se descartan los distractores que no caben en ellos (si quedan opciones suficientes).
      for (let d1 = Math.min(2, nd(o.ans)); d1 <= d; d1++) {
        const cabe = x => x > 0 && nd(x) <= d1;
        const cand = new Set(dis.filter(x => cabe(x.v)).map(x => x.v));
        [2, 0.5, 4, 0.25, 10, 0.1, 3].map(k => o.ans * k).filter(cabe).forEach(x => cand.add(x));
        cand.delete(o.ans);
        if (cand.size >= 4) { dis = dis.filter(x => cabe(x.v)); d = d1; break; }
      }
    }
    return K.num(R, Object.assign({}, o, { dis, d }));
  }
  // Proporción de átomos (fórmula empírica que no es una sustancia del catálogo): $\ce{C} : \ce{H} = 1 : 2$
  const prop = (els, ns) => '$' + els.map(e => '\\ce{' + e + '}').join(' : ') + ' = ' + ns.join(' : ') + '$';
  const empComp = id => { const c = comp(id), v = Object.values(c), g = v.reduce(gcd); const o = {}; Object.keys(c).forEach(e => { o[e] = c[e] / g; }); return { comp: o, n: g }; };
  const formulaDe = (els, ns) => els.map((e, i) => e + (ns[i] > 1 ? ns[i] : '')).join('');
  // Plural de la partícula de una sustancia (molécula, átomo o unidad fórmula) según su enlace en el catálogo.
  const plPart = id => ({ 'molécula': 'moléculas', 'átomo': 'átomos', 'unidad fórmula': 'unidades fórmula' })[K.particula(id)];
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
        macro: tx`Una cucharada grande de agua (unos $18\ \mathrm{g}$), un trozo de hierro de $56\ \mathrm{g}$ o unas diez cucharaditas de sal ($58{,}5\ \mathrm{g}$) contienen cada uno UN mol de partículas. Son cantidades que se pueden pesar y tocar.`,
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
        return num(R, { q: '¿Cuántos moles hay en ' + $G(m, 'g') + ' de ' + cd(id) + '?', ans: n, u: 'mol', dis: dis.filter(x => x.v >= n / 50 && x.v <= n * 50),   // sin valores absurdos (p. ej. 100 000 mol)
          masas: mas([id]), especies: [id], key: 'g2n|' + id + '|' + n, verif: { f: 'deMasa', args: [id, m], res: n },
          sol: { qsol: true, idea: 'Los moles se obtienen dividiendo la masa entre la masa molar: $n = \\dfrac{m}{M}$.', datos: ['m = ' + G(m, 'g')], piden: 'Los moles de ' + cd(id) + '.',
            masasMolares: [id], cadenas: [{ ini: { v: m, u: 'g', sp: id }, factores: [fMol(id)], fin: { v: n, u: 'mol', sp: id } }],
            res: 'n(' + ce(id) + ') = ' + G(n, 'mol'), verif: n === 1 ? 'La masa es igual a la masa molar: es justo $1\\ \\mathrm{mol}$ ✓' : 'Orden de magnitud: $' + N(m) + '$ es ' + (n > 1 ? 'mayor' : 'menor') + ' que $M = ' + N(M) + '$, así que el resultado debe ser ' + (n > 1 ? 'mayor' : 'menor') + ' que $1\\ \\mathrm{mol}$ ✓' } });
      } },
      // 3 · moles → gramos
      { d: 1, kind: 'problema', tipo: 'De moles a gramos', micro: 'mc-mol', gen: R => {
        const id = R.pick(POOL_N), M = MM(id), n = R.pick(NICE), m = cl(n * M);
        if (!limpio(m)) return null;
        const dis = [{ v: cl(n / M), mis: 'e-factor-invertido' }, { v: cl(M / n), mis: 'e-factor-invertido' }];
        if (DIAT.includes(id)) dis.unshift({ v: cl(n * M / 2), mis: 'e-o-vs-o2' });
        if (Msin(id) !== M) dis.push({ v: cl(n * Msin(id)), mis: 'e-masa-molar-subindice' });
        return num(R, { q: '¿Qué masa ' + (n > 1 ? 'tienen ' : 'tiene ') + $G(n, 'mol') + ' de ' + cd(id) + '?', ans: m, u: 'g', dis,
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
        return num(R, { q: (v === 'at' ? '¿Cuántos átomos de ' + cd(el) : '¿Cuántas moléculas') + ' hay en ' + $G(n, 'mol') + ' de ' + cd(id) + '? Usa $N_A = ' + NAt + '\\ \\mathrm{mol^{-1}}$.',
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
        return num(R, { kind: 'pasos', q: (v === 'at' ? '¿Cuántos átomos de ' + cd(el) : '¿Cuántas moléculas') + ' hay en ' + $G(m, 'g') + ' de ' + cd(id) + '? Usa $N_A = ' + NAt + '\\ \\mathrm{mol^{-1}}$.',
          ans, u: uw, f, dis, masas: mas([id]), especies: [id], key: 'g2N|' + id + '|' + n + '|' + v + '|' + (v === 'at' ? el : ''), verif: { f: 'particulas', args: [cl(m / M * (v === 'at' ? s : 1))], res: ans },
          sol: { qsol: true, idea: 'Siempre se pasa por los moles: gramos → moles (÷ M) → partículas (× $N_A$)' + (v === 'at' ? ', y el subíndice da los átomos de cada molécula.' : '.'), datos: ['m = ' + G(m, 'g')],
            piden: v === 'at' ? 'Los átomos de ' + cd(el) + '.' : 'Las moléculas de ' + cd(id) + '.', masasMolares: [id],
            cadenas: [{ ini: { v: m, u: 'g', sp: id }, factores: facs, fin: { v: sci(ans), txt: uw, sp: v === 'at' ? el : id } }], res: 'N = ' + f(ans),
            verif: 'Hay $' + N(n) + '\\ \\mathrm{mol}$ de moléculas' + (v === 'at' ? ' y ' + s + ' átomos de $' + ce(el) + '$ en cada una' : '') + ': el resultado es ' + (cl(n * (v === 'at' ? s : 1)) === 1 ? 'justo $N_A$' : N(cl(n * (v === 'at' ? s : 1))) + ' veces $N_A$') + ' ✓' } });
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
        const q = k === 1 ? 'Calcula la masa molar de ' + cd(id) + '.' : '¿Qué masa ' + (k > 1 ? 'tienen ' : 'tiene ') + $G(k, 'mol') + ' de ' + cd(id) + '?';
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
      } },
      // 17 · volumen molar de un gas
      { d: 2, kind: 'pasos', tipo: 'Volumen de un gas a 0 °C y 1 atm', micro: 'mc-mol', gen: R => {
        const id = R.pick(['NH3', 'CO2', 'CH4', 'O2', 'N2', 'H2', 'SO2']), M = MM(id), n = R.pick([0.25, 0.5, 1.5, 2, 2.5, 3, 5]), m = cl(n * M), V = cl(n * VM), aV = R.int(0, 2) > 0;
        if (!limpio(m)) return null;
        const cond = ' Un mol de gas ocupa $22{,}4\\un{L}$ en esas condiciones.';
        const datos = [aV ? 'm = ' + G(m, 'g') : 'V = ' + G(V, 'L')];
        if (aV) return num(R, { kind: 'pasos', q: '¿Qué volumen ocupan ' + $G(m, 'g') + ' de ' + cd(id) + ' gaseoso a $0\\,^{\\circ}\\mathrm{C}$ y $1\\un{atm}$?' + cond, ans: V, u: 'L',
          dis: [{ v: cl(m * VM), mis: 'u4-volumen-gramos' }, { v: cl(VM / n), mis: 'e-factor-invertido' }, { v: DIAT.includes(id) ? cl(2 * V) : cl(V / 2), mis: DIAT.includes(id) ? 'e-o-vs-o2' : null }, { v: cl(VM + n), mis: null }, { v: cl(2 * V), mis: null }],
          masas: mas([id]), especies: [id], key: 'volmol|' + id + '|' + n + '|V',
          sol: { qsol: true, idea: 'Gramos → moles (÷ M) → litros (× 22,4).', datos, piden: 'El volumen del gas en litros.', masasMolares: [id],
            cadenas: [{ ini: { v: m, u: 'g', sp: id }, factores: [fMol(id), fVol(id)], fin: { v: V, u: 'L', sp: id } }], res: 'V(' + ce(id) + ') = ' + G(V, 'L') } });
        return num(R, { kind: 'pasos', q: '¿Qué masa tienen ' + $G(V, 'L') + ' de ' + cd(id) + ' gaseoso a $0\\,^{\\circ}\\mathrm{C}$ y $1\\un{atm}$?' + cond, ans: m, u: 'g',
          dis: [{ v: cl(V * M), mis: 'u4-volumen-gramos' }, { v: cl(M / n), mis: 'e-factor-invertido' }, { v: DIAT.includes(id) ? cl(m / 2) : cl(2 * m), mis: DIAT.includes(id) ? 'e-o-vs-o2' : null }, { v: M, mis: null }, { v: cl(m / 2), mis: null }],
          masas: mas([id]), especies: [id], key: 'volmol|' + id + '|' + n + '|m',
          sol: { qsol: true, idea: 'Litros → moles (÷ 22,4) → gramos (× M).', datos, piden: 'La masa del gas en gramos.', masasMolares: [id],
            cadenas: [{ ini: { v: V, u: 'L', sp: id }, factores: [{ num: { v: 1, u: 'mol', sp: id }, den: { v: VM, u: 'L', sp: id } }, fMasa(id)], fin: { v: m, u: 'g', sp: id } }], res: 'm(' + ce(id) + ') = ' + G(m, 'g') } });
      } }
    ]
  };
  // ======================================================================================
  // qu42 · Fórmulas empíricas y moleculares
  // ======================================================================================
  const emp = id => { const c = comp(id), els = Object.keys(c), v = els.map(e => c[e]), g = v.reduce(gcd); return { els, ns: v.map(x => x / g), mol: v, n: g, f: formulaDe(els, v.map(x => x / g)) }; };
  // Proporción de números pequeños para dos o más cantidades de moles (null si no sale con factor ≤ 6).
  const ratioDe = vals => {
    const mn = Math.min(...vals);
    for (let k = 1; k <= 6; k++) { const r = vals.map(x => x / mn * k); if (r.every(x => Math.abs(x - Math.round(x)) < 0.08)) return r.map(Math.round); }
    return null;
  };
  const propEq = (a, b) => a.length === b.length && a.every((x, i) => x * b[0] === b[i] * a[0]);
  // Distractores de proporción: los que traen error primero; el relleno no puede ser proporcional a la correcta.
  function ratioWr(els, ns, cands) {
    const out = [], vistos = new Set([ns.join(':')]);
    (cands || []).forEach(c => { if (!c || !c.ns || c.ns.some(x => !(x > 0) || !Number.isInteger(x))) return; const k = c.ns.join(':'); if (vistos.has(k)) return; vistos.add(k); out.push({ t: prop(els, c.ns), mis: c.mis || null }); });
    const fill = [];
    ns.forEach((x, i) => { [x + 1, x - 1, x * 2, x + 2, x * 3].forEach(y => { const a = ns.slice(); a[i] = y; fill.push(a); }); });
    fill.push(ns.slice().reverse());
    fill.forEach(a => { if (a.some(x => !(x > 0))) return; const k = a.join(':'); if (vistos.has(k) || propEq(a, ns)) return; vistos.add(k); out.push({ t: prop(els, a), mis: null }); });
    return out;
  }
  const MOLEC_EMP = ['C2H6', 'C4H10', 'C2H4', 'C2H2', 'C6H12O6', 'CH3COOH', 'H2O2', 'N2H4', 'HCHO', 'CH4', 'C3H8', 'CH3OH', 'C2H5OH', 'H2O', 'CO2', 'NH3', 'SO2', 'H2SO4', 'HNO3', 'CCl4', 'HCN', 'CS2', 'N2O5'];
  const HC = ['CH4', 'C2H6', 'C3H8', 'C4H10', 'C2H4', 'C2H2'];
  const CHO = ['HCHO', 'CH3COOH', 'C6H12O6', 'CH3OH', 'C2H5OH'];
  const SIN_O = { CH3OH: 'CH4', C2H5OH: 'C2H6', CH3COOH: 'C2H4' };
  const CTX42 = ['Un laboratorio de control de calidad', 'Un estudiante en el laboratorio', 'Una empresa de alimentos', 'Un químico forense', 'Una refinería', 'Un laboratorio farmacéutico'];
  const textoN = k => (k === 1 ? 'Son iguales ($n = 1$): sus subíndices ya no se pueden simplificar.' : 'La molecular tiene ' + k + ' veces los átomos de la empírica ($n = ' + k + '$).');
  // Renglones de la pizarra para la fórmula empírica (moles, ÷ menor, × entero). Devuelve un bloque de pasos.
  const tablaEmp = (els, masas) => {
    const mol = els.map((e, i) => masas[i] / A(e)), mn = Math.min(...mol), r = mol.map(x => x / mn), rr = ratioDe(mol), f = rr ? Math.round(rr[0] / r[0]) : 1;
    return els.map((e, i) => '\\ce{' + e + '}:\\ n = \\dfrac{' + N(masas[i]) + '}{' + N(A(e)) + '} = ' + N(Math.round(mol[i] * 1000) / 1000) + '\\ \\mathrm{mol} \\quad \\div\\ \\text{menor} \\to ' + N(Math.round(r[i] * 100) / 100) + (f > 1 ? ' \\quad \\times ' + f + ' \\to ' + Math.round(r[i] * f) : ''));
  };


  const teo42 = K.teo({
    intro: tx`<p>Una fórmula química se puede escribir de dos maneras. La <b>fórmula empírica</b> da la proporción más sencilla de átomos; la <b>fórmula molecular</b> da cuántos átomos hay realmente en una molécula. El análisis de laboratorio (cuántos gramos de cada elemento tiene una muestra) da directamente la empírica; para llegar a la molecular hace falta, además, la masa molar.</p>`,
    ideas: [
      { t: 'Fórmula empírica y fórmula molecular',
        macro: tx`La glucosa (un azúcar sólido y dulce) y el metanal (un gas irritante) tienen exactamente la misma composición: $40\,\%$ de carbono, $6{,}7\,\%$ de hidrógeno y $53{,}3\,\%$ de oxígeno. Son sustancias distintas con la misma fórmula empírica.`,
        submicro: tx`Una molécula de glucosa tiene 6 átomos de $\ce{C}$, 12 de $\ce{H}$ y 6 de $\ce{O}$; una de metanal, 1, 2 y 1. En las dos hay 2 átomos de $\ce{H}$ por cada $\ce{C}$ y por cada $\ce{O}$: la misma proporción, distinto tamaño de molécula. En el dibujo, cada molécula de etino tiene 2 átomos de $\ce{C}$ y 2 de $\ce{H}$, pero la proporción más simple es $1 : 1$.`,
        simbolico: tx`Glucosa: molecular $\ce{C6H12O6}$, empírica $\ce{CH2O}$, $n = 6$. Etino: molecular $\ce{C2H2}$, empírica $\ce{CH}$, $n = 2$. Agua: molecular y empírica $\ce{H2O}$, $n = 1$. En general, fórmula molecular $= (\text{fórmula empírica})_n$ con $n$ entero. Los compuestos iónicos ($\ce{NaCl}$, $\ce{Fe2O3}$) no forman moléculas: su fórmula es la unidad fórmula, que ya es la proporción más simple.`,
        fig: { kind: 'particulas', cajas: [{ titulo: 'Etino', estado: 'g', especies: [{ id: 'C2H2', n: 4 }] }] } },
      { t: 'De la composición a la fórmula empírica',
        macro: tx`Al calentar $2{,}4\ \mathrm{g}$ de magnesio en el aire, la cinta brilla y queda un polvo blanco que pesa $4{,}0\ \mathrm{g}$. La masa SUBE porque se le unió oxígeno del aire: $4{,}0 - 2{,}4 = 1{,}6\ \mathrm{g}$ de $\ce{O}$. Con esas dos masas se puede deducir la fórmula del óxido.`,
        submicro: tx`Los subíndices cuentan átomos, así que hay que contar átomos de cada elemento, y eso se hace con moles: $\dfrac{2{,}4}{24} = 0{,}10\ \mathrm{mol}$ de $\ce{Mg}$ y $\dfrac{1{,}6}{16} = 0{,}10\ \mathrm{mol}$ de $\ce{O}$. Por cada átomo de magnesio hay uno de oxígeno: $\ce{MgO}$. Usar los gramos (2,4 y 1,6) como si fueran átomos daría una proporción falsa.`,
        simbolico: tx`Método: 1) masa de cada elemento (con porcentajes, se supone una muestra de $100\ \mathrm{g}$); 2) moles de cada uno, $n = m/A$; 3) se divide entre el MENOR número de moles; 4) si no salen enteros, se multiplica por un entero pequeño. Ejemplo, $70\,\%$ de $\ce{Fe}$ y $30\,\%$ de $\ce{O}$: $$\begin{array}{c|c|c|c|c}\text{Elemento} & \text{g en }100\ \mathrm{g} & n\ (\mathrm{mol}) & \div\ \text{menor} & \times 2\\ \hline \ce{Fe} & 70 & \dfrac{70}{56} = 1{,}25 & 1 & 2\\ \ce{O} & 30 & \dfrac{30}{16} = 1{,}875 & 1{,}5 & 3\end{array}$$ Fórmula empírica: $\ce{Fe2O3}$.`,
        fig: { kind: 'lab', items: [{ tipo: 'balanza', lectura: 2.4, rotulo: 'Magnesio' }, { tipo: 'mechero' }, { tipo: 'balanza', lectura: 4.0, rotulo: 'Óxido' }] } },
      { t: 'Cuando la proporción no sale entera',
        macro: tx`Los datos de laboratorio tienen pequeños errores: una proporción de $1 : 1{,}98$ se lee como $1 : 2$. Pero $1 : 1{,}5$ NO es «casi 2»: es exactamente la mitad de camino y significa $2 : 3$.`,
        submicro: tx`No existen medios átomos: si por cada átomo de $\ce{Fe}$ hay $1{,}5$ de $\ce{O}$, por cada 2 de $\ce{Fe}$ hay 3 de $\ce{O}$. Por eso se multiplica, no se redondea.`,
        simbolico: tx`Decimales típicos y su factor: $x{,}5 \to \times 2$; $x{,}33$ o $x{,}67 \to \times 3$; $x{,}25$ o $x{,}75 \to \times 4$. Solo se redondea cuando el valor está a menos de $0{,}1$ de un entero ($2{,}04 \to 2$). Redondear $1{,}5$ a $1$ o a $2$ es un error frecuente.` },
      { t: 'De la fórmula empírica a la molecular',
        macro: tx`Para saber cuál de las sustancias con fórmula empírica $\ce{CH2O}$ tienes (metanal, ácido acético o glucosa), hay que medir otra propiedad: su masa molar ($30$, $60$ o $180\ \mathrm{g/mol}$).`,
        submicro: tx`La molécula real contiene la unidad empírica un número entero de veces, $n$. Como cada unidad empírica aporta su masa, la masa molar de la molécula es $n$ veces la masa de la fórmula empírica.`,
        simbolico: tx`$n = \dfrac{M_{\text{molecular}}}{M_{\text{empírica}}}$. Con empírica $\ce{CH2O}$ ($M = 12 + 2 + 16 = 30\ \mathrm{g/mol}$) y $M = 180\ \mathrm{g/mol}$: $n = \dfrac{180}{30} = 6$, fórmula molecular $\ce{C6H12O6}$. Con $M = 30$, $n = 1$ y la molecular es igual a la empírica. Que la empírica siempre coincida con la molecular es una concepción errónea.` }
    ].concat(K.act('analisisCombustion') ? [{ t: 'Análisis por combustión (nivel tipo examen)',
      macro: tx`Para analizar un compuesto orgánico se quema una muestra pesada en exceso de oxígeno y se recogen los productos: el $\ce{CO2}$ y el $\ce{H2O}$ se atrapan en tubos con sustancias que los absorben y se pesan.`,
      submicro: tx`Todos los átomos de $\ce{C}$ de la muestra terminan en moléculas de $\ce{CO2}$ y todos los de $\ce{H}$ en moléculas de $\ce{H2O}$. El oxígeno de los productos viene en parte del aire, así que el $\ce{O}$ de la muestra se calcula por DIFERENCIA.`,
      simbolico: tx`$m(\ce{C}) = m(\ce{CO2}) \times \dfrac{12}{44}$; $m(\ce{H}) = m(\ce{H2O}) \times \dfrac{2}{18}$; $m(\ce{O}) = m_{\text{muestra}} - m(\ce{C}) - m(\ce{H})$. Ejemplo: $4{,}6\ \mathrm{g}$ de etanol dan $8{,}8\ \mathrm{g}$ de $\ce{CO2}$ y $5{,}4\ \mathrm{g}$ de $\ce{H2O}$: $n(\ce{C}) = 0{,}2$, $n(\ce{H}) = 0{,}6$, $m(\ce{O}) = 4{,}6 - 2{,}4 - 0{,}6 = 1{,}6\ \mathrm{g}$, $n(\ce{O}) = 0{,}1$; proporción $2 : 6 : 1$, $\ce{C2H6O}$.` }] : []),
    regla: tx`Empírica: moles de cada elemento $\div$ el menor ($\times$ entero si hace falta). Molecular: $n = \dfrac{M}{M_{\text{empírica}}}$, fórmula $= (\text{empírica})_n$.`,
    si: [tx`Cuando conoces la composición (porcentajes o masas de cada elemento) y quieres la fórmula.`, tx`Para la molecular, cuando además conoces la masa molar.`],
    no: [tx`Sin la masa molar no puedes decidir la fórmula molecular: la composición solo da la proporción.`, tx`No uses los gramos ni los porcentajes como si fueran átomos: primero pásalos a moles.`],
    porque: tx`La composición porcentual depende solo de la PROPORCIÓN de átomos: $\ce{CH2O}$ y $\ce{C6H12O6}$ tienen los mismos porcentajes porque la segunda es seis veces la primera. Por eso el análisis químico da la empírica, y la masa molar (que sí depende del tamaño de la molécula) da el factor $n$.`,
    convenciones: [tx`Si los datos son porcentajes se toma una muestra de $100\ \mathrm{g}$.`, tx`Los elementos se escriben en el orden habitual de la fórmula (en orgánicos: $\ce{C}$, $\ce{H}$, $\ce{O}$).`, tx`En las preguntas, una fórmula empírica que no es una sustancia conocida se da como proporción de átomos: $\ce{C} : \ce{H} : \ce{O} = 1 : 2 : 1$ equivale a $\ce{CH2O}$.`]
  });

  // Opciones de fórmula molecular (sustancias del catálogo) con su error.
  function molOpts(ok, familia, extra) {
    return familia.filter(x => x !== ok).map(x => ({ t: cd(x), mis: (extra && extra[x]) || null }));
  }

  C.qu42 = {
    objetivo: [
      'Distinguir fórmula empírica (proporción más simple) y fórmula molecular (átomos reales de una molécula).',
      'Obtener la fórmula empírica a partir de masas o de la composición porcentual.',
      'Pasar de la fórmula empírica a la molecular con la masa molar ($n = M/M_{\\text{empírica}}$).',
      'Interpretar un análisis por combustión (nivel tipo examen).'
    ],
    teoria: teo42,
    ej: [[4, 2], [8, 6], [9, 3]],
    errores: [
      tx`Creer que la fórmula empírica siempre es la molecular: la del etino, $\ce{C2H2}$, es $\ce{CH}$; la de la glucosa, $\ce{C6H12O6}$, es $\ce{CH2O}$.`,
      tx`Usar los gramos o los porcentajes como si fueran moles: $70\,\%$ de $\ce{Fe}$ y $30\,\%$ de $\ce{O}$ no dan $\ce{Fe7O3}$.`,
      tx`Redondear $1{,}5$ a $1$ o a $2$: hay que multiplicar por 2 ($\ce{Fe2O3}$).`,
      tx`Dividir entre el mayor número de moles en lugar de entre el menor.`,
      tx`Tomar la masa del óxido como masa de oxígeno, sin restar la del metal.`,
      tx`Usar $32$ (la masa de $\ce{O2}$) para pasar a moles de átomos de oxígeno: un átomo de $\ce{O}$ tiene $16$.`,
      tx`Calcular $n$ al revés: $n = M_{\text{molecular}}/M_{\text{empírica}}$, que siempre es un entero $\geq 1$.`
    ].concat(K.act('analisisCombustion') ? [tx`En el análisis por combustión, olvidar el oxígeno del compuesto (que se calcula por diferencia) o usar la masa de $\ce{CO2}$ como masa de carbono.`] : []),
    preguntas: [
      // 1 · concepto: relación molecular / empírica
      { d: 1, kind: 'concepto', tipo: 'Molecular y empírica: el factor n (dos niveles)', micro: 'mc-masa-molar', gen: R => {
        const id = R.pick(MOLEC_EMP), e = emp(id), c = R.int(0, 2);
        const q = ['La fórmula molecular de una sustancia es ', 'Un frasco del laboratorio indica la fórmula molecular ', 'En un libro aparece la fórmula molecular '][c] + cd(id) + '. ¿Qué relación hay entre su fórmula molecular y su fórmula empírica?';
        const wr = [1, 2, 3, 4, 6].filter(k => k !== e.n).map(k => ({ t: textoN(k), mis: k === 1 ? 'm-empirica-igual-molecular' : null }));
        return K.tt(R, { q, ok: textoN(e.n), wr,
          why: { ok: e.n > 1 ? 'Los subíndices de ' + cd(id) + ' tienen como máximo común divisor ' + e.n + ': al dividirlos entre ' + e.n + ' queda la proporción más simple.' : 'Los subíndices de ' + cd(id) + ' no tienen ningún divisor común mayor que 1.',
            wr: [{ t: 'La fórmula empírica de una sustancia siempre es igual a su fórmula molecular.', mis: 'm-empirica-igual-molecular' }, { t: 'La empírica se obtiene dividiendo todos los subíndices entre el mayor de ellos.', mis: 'e-empirica-redondeo' },
              { t: 'El factor $n$ es el número de elementos distintos de la fórmula.', mis: null }] },
          especies: [id], key: 'nrel|' + id + '|' + c,
          sol: { qsol: true, idea: 'La empírica sale de dividir todos los subíndices entre su máximo común divisor.', pasos: [['\\text{subíndices de } ' + ce(id) + ': ' + e.mol.join(',\\ '), '\\text{m.c.d.} = ' + e.n + ' \\Rightarrow \\text{empírica } \\ce{' + e.f + '}']], res: 'n = ' + e.n } });
      } },
      // 2 · masa molar de la empírica
      { d: 1, kind: 'problema', tipo: 'Masa molar de la fórmula empírica', micro: 'mc-masa-molar', gen: R => {
        const id = R.pick(MOLEC_EMP), e = emp(id), M = MM(id), ans = MM(e.f), c = R.int(0, 2);
        const dis = [{ v: M, mis: 'm-empirica-igual-molecular' }, { v: Msin(e.f), mis: 'e-masa-molar-subindice' }, { v: cl(M * e.n), mis: null }, { v: MolvidaSub(e.f), mis: 'e-masa-molar-subindice' }];
        return num(R, { q: ['La fórmula molecular de una sustancia es ', 'Un compuesto tiene fórmula molecular ', 'Se sabe que la fórmula molecular de un compuesto es '][c] + cd(id) + '. ¿Cuál es la masa molar de su fórmula EMPÍRICA?', ans, u: 'g/mol', dis,
          masas: mas([id]), especies: [id], key: 'memp|' + id + '|' + c, verif: { f: 'masaMolar', args: [e.f], res: ans },
          sol: { qsol: true, idea: 'Primero simplifica los subíndices (fórmula empírica) y luego suma las masas atómicas.', pasos: [['\\text{empírica: } \\ce{' + e.f + '}\\quad (n = ' + e.n + ')', 'M = ' + e.els.map((x, i) => (e.ns[i] > 1 ? e.ns[i] + '(' + N(A(x)) + ')' : N(A(x)))).join(' + ') + ' = ' + G(ans, 'g/mol')]],
            res: 'M_{\\text{emp}} = ' + G(ans, 'g/mol'), verif: 'Comprobación: $M = n \\times M_{\\text{emp}} = ' + e.n + ' \\times ' + N(ans) + ' = ' + N(M) + '$ ✓' } });
      } },
      // 3 · gráfica: diagrama de partículas → proporción empírica
      { d: 1, kind: 'grafica', tipo: 'Fórmula empírica desde un diagrama de partículas', micro: 'mc-subindices', gen: R => {
        const id = R.pick(['C2H4', 'C2H2', 'H2O2', 'C2H6', 'N2H4', 'CH4', 'H2O', 'NH3', 'CO2', 'SO3', 'SO2', 'H2S', 'HCHO', 'CH3OH']), e = emp(id), k = R.int(2, 5);
        const wr = ratioWr(e.els, e.ns, [e.n > 1 ? { ns: e.mol, mis: 'm-empirica-igual-molecular' } : null, { ns: e.mol.map(x => x * k), mis: 'e-atomos-vs-moleculas' }]);
        return K.rep(R, { q: 'El recuadro muestra una muestra de una sustancia molecular (cada esfera es un átomo; mira la leyenda). ¿Cuál es la proporción de átomos de su fórmula EMPÍRICA?',
          ok: prop(e.els, e.ns), wr, fig: { kind: 'particulas', cajas: [{ titulo: 'Muestra', estado: 'g', especies: [{ id, n: k }] }] }, especies: [id], key: 'figemp|' + id + '|' + k,
          sol: { qsol: true, idea: 'Mira UNA molécula: cuenta sus átomos (fórmula molecular) y simplifica los subíndices.', pasos: [['\\text{una molécula: } ' + ce(id), '\\text{simplificando: } \\ce{' + e.f + '}']], res: prop(e.els, e.ns).slice(1, -1) } });
      } },
      // 4 · moles de átomos de un elemento (primer paso)
      { d: 1, kind: 'problema', tipo: 'Moles de átomos de un elemento en una muestra', micro: 'mc-mol', gen: R => {
        const el = R.pick(['C', 'H', 'O', 'N', 'S', 'Fe', 'Mg', 'Ca', 'Cl', 'Na', 'Cu', 'Al']), n = R.pick([0.05, 0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 1.5, 2]), m = cl(n * A(el));
        if (!limpio(m)) return null;
        const dis = [{ v: cl(m * A(el)), mis: 'e-factor-invertido' }, { v: cl(A(el) / m), mis: 'e-factor-invertido' }];
        if (['H', 'O', 'N', 'Cl'].includes(el)) dis.unshift({ v: cl(n / 2), mis: 'e-o-vs-o2' });
        dis.push({ v: m, mis: 'u4-masas-como-moles' });
        const c = R.int(0, 2);
        return num(R, { q: ['El análisis de un compuesto indica que contiene ', 'Una muestra de un compuesto tiene ', 'En el laboratorio se determina que un compuesto contiene '][c] + $G(m, 'g') + ' de ' + nomEl(el) + ' (' + cd(el) + '). ¿Cuántos moles de átomos de ' + cd(el) + ' son?',
          ans: n, u: 'mol', dis, masas: [el], especies: [el], key: 'natm|' + el + '|' + n + '|' + c, verif: { f: 'deMasa', args: [el, m], res: n },
          sol: { qsol: true, idea: 'Para contar átomos se divide la masa entre la masa ATÓMICA del elemento (no la de su molécula diatómica).', cadenas: [{ ini: { v: m, u: 'g', sp: el }, factores: [fMol(el)], fin: { v: n, u: 'mol', sp: el } }],
            res: 'n(' + ce(el) + ') = ' + G(n, 'mol') } });
      } },
      // 5 · pasos: % o masas → proporción empírica
      { d: 2, kind: 'pasos', tipo: 'Fórmula empírica desde la composición porcentual', micro: 'mc-mol', gen: R => {
        const id = R.pick(['CaCO3', 'NaOH', 'MgO', 'SO2', 'SO3', 'CH4', 'Fe2O3', 'NH4NO3', 'C2H6', 'N2H4', 'CH3OH', 'Mg3N2', 'Li3N', 'SiH4', 'C6H12O6']), e = emp(id);
        const pc = Q.pctComp(id), pcts = e.els.map(x => Math.round(pc[x] * 10) / 10), ms = R.pick([100, 100, 50, 20, 200, 10]);
        const masas = pcts.map(p => cl(p * ms / 100));
        if (masas.some(x => !limpio(x))) return null;
        const mol = e.els.map((x, i) => masas[i] / A(x)), rr = ratioDe(mol);
        if (!rr || !propEq(rr, e.ns)) return null;
        const cands = [];
        const ent = masas.map(x => Math.round(x * 10)), g = ent.reduce(gcd), mc = ent.map(x => x / g);
        if (mc.every(x => x <= 60)) cands.push({ ns: mc, mis: 'u4-masas-como-moles' });
        const mn = Math.min(...mol), r = mol.map(x => x / mn);
        if (r.some(x => Math.abs(x - Math.round(x)) > 0.1)) { cands.push({ ns: r.map(x => Math.max(1, Math.round(x))), mis: 'e-empirica-redondeo' }); cands.push({ ns: r.map(x => Math.max(1, Math.floor(x + 1e-9))), mis: 'e-empirica-redondeo' }); }
        if (e.els.includes('O')) { const m2 = e.els.map((x, i) => masas[i] / (x === 'O' ? 32 : A(x))), r2 = ratioDe(m2); if (r2) cands.push({ ns: r2, mis: 'e-o-vs-o2' }); }
        const datos = ms === 100 && R.int(0, 1) === 0
          ? 'Un compuesto contiene, en masa, ' + e.els.map((x, i) => N(pcts[i]) + '\\,\\%').map((t, i) => '$' + t + '$ de ' + cd(e.els[i])).join(', ') + '.'
          : 'Una muestra de ' + $G(ms, 'g') + ' de un compuesto contiene ' + e.els.map((x, i) => $G(masas[i], 'g') + ' de ' + cd(x)).join(', ') + '.';
        return txtOpts(R, { kind: 'pasos', q: datos + ' ¿Cuál es la proporción de átomos de su fórmula empírica?', ok: prop(e.els, e.ns), wr: ratioWr(e.els, e.ns, cands),
          masas: e.els.slice(), especies: e.els.slice(), key: 'pctemp|' + id + '|' + ms + '|' + datos.length, verif: { f: 'empirica', args: [Object.fromEntries(e.els.map((x, i) => [x, masas[i]]))], res: { id: e.f } },
          sol: { qsol: true, idea: 'Pasa cada masa a moles de átomos, divide entre el menor y, si no salen enteros, multiplica por un entero pequeño.', piden: 'La proporción más simple de átomos.',
            pasos: [tablaEmp(e.els, masas)], res: '\\text{fórmula empírica: } \\ce{' + e.f + '}', verif: 'Con la fórmula $\\ce{' + e.f + '}$ los porcentajes recalculados coinciden con los datos ✓' } });
      } },
      // 6 · n y átomos de la molecular
      { d: 2, kind: 'problema', tipo: 'De la empírica a la molecular: n y subíndices', micro: 'mc-masa-molar', gen: R => {
        const id = R.pick(MOLEC_EMP.filter(x => x !== 'CCl4')), e = emp(id), M = MM(id), Me = MM(e.f), v = R.pick(['n', 'at']), i = R.int(0, e.els.length - 1);
        const base = 'Un compuesto tiene la proporción ' + prop(e.els, e.ns) + ' (fórmula empírica) y su masa molar es ' + $G(M, 'g/mol') + '. ';
        const ans = v === 'n' ? e.n : e.mol[i];
        const dis = v === 'n'
          ? [{ v: 1, mis: 'm-empirica-igual-molecular' }, { v: cl(Me / M), mis: 'e-factor-invertido' }, { v: e.n + 1, mis: null }, { v: e.n * 2, mis: null }, { v: cl(M / Msin(e.f)), mis: 'e-masa-molar-subindice' }]
          : [{ v: e.ns[i], mis: 'm-empirica-igual-molecular' }, { v: e.n, mis: null }, { v: e.ns[i] + e.n, mis: null }, { v: e.mol[i] * 2, mis: null }, { v: e.mol[i] + 1, mis: null }];
        return num(R, { q: base + (v === 'n' ? '¿Cuánto vale $n$ (cuántas veces cabe la fórmula empírica en la molecular)?' : '¿Cuántos átomos de ' + cd(e.els[i]) + ' tiene UNA molécula?'), ans, u: '', d: v === 'n' ? (nd(Me / M) ? 2 : 0) : 0, dis,
          masas: e.els.slice(), especies: [id], key: 'nmol|' + id + '|' + v + '|' + i,
          sol: { qsol: true, idea: 'n = masa molar entre masa de la fórmula empírica; la molecular multiplica por n todos los subíndices.', masasMolares: [id],
            pasos: [['M_{\\text{emp}}(\\ce{' + e.f + '}) = ' + G(Me, 'g/mol'), 'n = \\dfrac{' + N(M) + '}{' + N(Me) + '} = ' + e.n, '\\text{molecular: } (\\ce{' + e.f + '})_{' + e.n + '} = ' + ce(id)]],
            res: v === 'n' ? 'n = ' + e.n : e.mol[i] + '\\ \\text{átomos de } ' + ce(e.els[i]) } });
      } },
      // 7 · concepto: ¿molecular = empírica?
      { d: 2, kind: 'concepto', tipo: '¿La molecular es igual a la empírica? (dos niveles)', micro: 'mc-masa-molar', gen: R => {
        const id = R.pick(MOLEC_EMP.filter(x => x !== 'CCl4')), e = emp(id), M = MM(id), Me = MM(e.f), c = R.int(0, CTX42.length - 1);
        const txtN = k => (k === 1 ? 'Tiene razón: $n = 1$, la molecular es igual a la empírica.' : 'No tiene razón: la molecular tiene ' + k + ' veces los átomos de la empírica ($n = ' + k + '$).');
        const wr = [1, 2, 3, 4, 6].filter(k => k !== e.n).map(k => ({ t: txtN(k), mis: k === 1 ? 'm-empirica-igual-molecular' : null }))
          .concat([{ t: 'No se puede saber: falta la composición porcentual.', mis: null }]);
        return K.tt(R, { q: CTX42[c] + ' determina que una sustancia molecular tiene la proporción ' + prop(e.els, e.ns) + ' y una masa molar de ' + $G(M, 'g/mol') + '. Alguien afirma que su fórmula molecular es igual a la empírica. ¿Qué concluyes?',
          ok: txtN(e.n), wr,
          why: { ok: 'La masa molar dividida entre la masa de la fórmula empírica dice cuántas veces cabe la empírica en la molécula: $n = \\dfrac{M}{M_{\\text{emp}}}$.',
            wr: [{ t: 'La fórmula empírica y la molecular siempre coinciden.', mis: 'm-empirica-igual-molecular' }, { t: 'La masa molar no da información sobre la fórmula.', mis: null },
              { t: 'El factor se obtiene dividiendo los porcentajes entre las masas atómicas.', mis: 'u4-masas-como-moles' }] },
          masas: e.els.slice(), especies: [id], key: 'eqmol|' + id + '|' + c,
          sol: { qsol: true, idea: 'Calcula $n$ con la masa molar.', pasos: [['M_{\\text{emp}}(\\ce{' + e.f + '}) = ' + G(Me, 'g/mol'), 'n = \\dfrac{' + N(M) + '}{' + N(Me) + '} = ' + e.n]], res: e.n === 1 ? '\\text{molecular} = \\text{empírica} = ' + ce(id) : '\\text{molecular } ' + ce(id) + ',\\ n = ' + e.n } });
      } },
      // 8 · gráfica: experimento con balanza (metal + oxígeno)
      { d: 2, kind: 'grafica', tipo: 'Fórmula de un óxido con datos de balanza', micro: 'mc-mol', gen: R => {
        const [me, ox] = R.pick([['Mg', 'MgO'], ['Ca', 'CaO'], ['Fe', 'Fe2O3'], ['Cu', 'CuO'], ['Al', 'Al2O3'], ['Zn', 'ZnO'], ['Sn', 'SnO2'], ['Pb', 'PbO'], ['Cu', 'Cu2O'], ['Fe', 'FeO']]);
        const k = R.pick([0.05, 0.1, 0.2, 0.25, 0.5]), e = emp(ox), mMe = cl(k * sub1(ox, me) * A(me)), mOx = cl(k * MM(ox)), mO = cl(mOx - mMe);
        if (![mMe, mOx].every(x => limpio(x, 2))) return null;
        const nMe = mMe / A(me), cands = [];
        const r1 = ratioDe([nMe, mOx / 16]); if (r1) cands.push({ ns: r1, mis: 'u4-olvida-resta' });
        const r2 = ratioDe([nMe, mO / 32]); if (r2) cands.push({ ns: r2, mis: 'e-o-vs-o2' });
        const rm = mO / mMe * sub1(ox, me) / sub1(ox, 'O');
        if (Math.abs(sub1(ox, 'O') / sub1(ox, me) - Math.round(sub1(ox, 'O') / sub1(ox, me))) > 0.1) { const r = sub1(ox, 'O') / sub1(ox, me); cands.push({ ns: [1, Math.round(r)], mis: 'e-empirica-redondeo' }); cands.push({ ns: [1, Math.floor(r)], mis: 'e-empirica-redondeo' }); }
        const r3 = ratioDe([mMe, mO]); if (r3 && r3.every(x => x <= 12)) cands.push({ ns: r3, mis: 'u4-masas-como-moles' });
        void rm;
        return K.rep(R, { q: 'Una muestra de ' + nomEl(me) + ' (' + cd(me) + ') se une por completo con oxígeno y forma un óxido. La primera balanza marca la masa del metal y la segunda, la del óxido que se formó. ¿Cuál es la proporción de átomos ' + cd(me) + ' : ' + cd('O') + ' en el óxido?',
          ok: prop([me, 'O'], e.ns), wr: ratioWr([me, 'O'], e.ns, cands),
          fig: { kind: 'lab', items: [{ tipo: 'balanza', lectura: mMe, rotulo: 'Metal' }, { tipo: 'mechero' }, { tipo: 'balanza', lectura: mOx, rotulo: 'Óxido' }] },
          masas: [me, 'O'], especies: [me, ox], key: 'balox|' + ox + '|' + k,
          sol: { qsol: true, idea: 'La masa aumenta porque se une oxígeno: la masa de oxígeno es la diferencia. Luego se comparan MOLES de átomos.', datos: ['m(' + ce(me) + ') = ' + G(mMe, 'g'), 'm(\\text{óxido}) = ' + G(mOx, 'g')],
            pasos: [['m(' + ce('O') + ') = ' + N(mOx) + ' - ' + N(mMe) + ' = ' + G(mO, 'g')], tablaEmp([me, 'O'], [mMe, mO])], res: '\\text{óxido: } ' + ce(ox),
            verif: 'Conservación de la masa: metal $+$ oxígeno $= ' + N(mMe) + ' + ' + N(mO) + ' = ' + N(mOx) + '\\ \\mathrm{g}$ ✓' } });
      } },
      // 9 · % + M → fórmula molecular
      { d: 3, kind: 'pasos', tipo: 'Fórmula molecular desde la composición y la masa molar', micro: 'mc-masa-molar', gen: R => {
        const id = R.pick(['HCHO', 'CH3COOH', 'C6H12O6', 'C2H6', 'CH4', 'CH3OH', 'C6H12O6', 'CH3COOH']), e = emp(id), M = MM(id), Me = MM(e.f);
        const pc = Q.pctComp(id), pcts = e.els.map(x => Math.round(pc[x] * 10) / 10), ms = R.pick([100, 100, 50, 200, 10]), c = R.int(0, CTX42.length - 1);
        const masas = pcts.map(p => cl(p * ms / 100));
        if (masas.some(x => !limpio(x))) return null;
        const fam = HC.includes(id) ? HC : CHO.concat(['C12H22O11']);
        const extra = {}; if (!HC.includes(id) && id !== 'HCHO') extra.HCHO = 'm-empirica-igual-molecular';
        const datos = ms === 100 ? e.els.map((x, i) => '$' + N(pcts[i]) + '\\,\\%$ de ' + cd(x)).join(', ') : e.els.map((x, i) => $G(masas[i], 'g') + ' de ' + cd(x)).join(', ') + ' en una muestra de ' + $G(ms, 'g');
        return txtOpts(R, { kind: 'pasos', q: CTX42[c] + ' analiza una sustancia molecular: contiene ' + datos + '. Su masa molar es ' + $G(M, 'g/mol') + '. ¿Cuál es su fórmula molecular?',
          ok: cd(id), wr: molOpts(id, fam, extra), ans: { t: 'formula', id }, masas: e.els.slice(), especies: fam.slice(), key: 'pctmol|' + id + '|' + ms + '|' + c,
          sol: { qsol: true, idea: 'Primero la fórmula empírica (moles y proporción); después $n = M / M_{\\text{emp}}$.', pasos: [tablaEmp(e.els, masas), ['M_{\\text{emp}}(\\ce{' + e.f + '}) = ' + G(Me, 'g/mol'), 'n = \\dfrac{' + N(M) + '}{' + N(Me) + '} = ' + e.n]],
            res: '\\text{fórmula molecular: } ' + ce(id), verif: 'Comprobación: $M(' + ce(id) + ') = ' + N(M) + '\\ \\mathrm{g/mol}$ ✓' } });
      } },
      // 10 · masas de C e H → hidrocarburo
      { d: 3, kind: 'pasos', tipo: 'Fórmula molecular de un hidrocarburo desde masas', micro: 'mc-mol', gen: R => {
        const id = R.pick(HC), e = emp(id), M = MM(id), k = R.pick([0.05, 0.1, 0.2, 0.25, 0.5, 1]), mC = cl(k * sub1(id, 'C') * 12), mH = cl(k * sub1(id, 'H')), m = cl(mC + mH);
        if (![mC, mH].every(x => limpio(x))) return null;
        return txtOpts(R, { kind: 'pasos', q: 'Una muestra de ' + $G(m, 'g') + ' de un hidrocarburo contiene ' + $G(mC, 'g') + ' de carbono y ' + $G(mH, 'g') + ' de hidrógeno. Su masa molar es ' + $G(M, 'g/mol') + '. ¿Cuál es su fórmula molecular?',
          ok: cd(id), wr: molOpts(id, HC), ans: { t: 'formula', id }, masas: ['C', 'H'], especies: HC.slice(), key: 'hcm|' + id + '|' + k,
          sol: { qsol: true, idea: 'Moles de $\\ce{C}$ y de $\\ce{H}$, proporción más simple y luego el factor $n$ con la masa molar.', pasos: [tablaEmp(['C', 'H'], [mC, mH]), ['M_{\\text{emp}}(\\ce{' + e.f + '}) = ' + G(MM(e.f), 'g/mol'), 'n = \\dfrac{' + N(M) + '}{' + N(MM(e.f)) + '} = ' + e.n]],
            res: ce(id), verif: 'Comprobación: $' + N(mC) + ' + ' + N(mH) + ' = ' + N(m) + '\\ \\mathrm{g}$, la masa de la muestra ✓' } });
      } },
      // 11 · ¿por qué entero se multiplica?
      { d: 2, kind: 'problema', tipo: 'Proporciones que no salen enteras', micro: 'mc-mol', gen: R => {
        const id = R.pick(['Fe2O3', 'Al2O3', 'N2O3', 'N2O5', 'Cl2O3', 'Cl2O5', 'Cl2O7', 'P2O5', 'P2O3', 'Mg3N2', 'Ca3P2', 'C3H8', 'C4H10', 'Al2S3', 'Cr2O3']), e = emp(id), k = R.pick([0.05, 0.1, 0.2, 0.25, 0.5]);
        const mol = e.mol.map(x => cl(x * k)), mn = Math.min(...mol), r = mol.map(x => x / mn), f = Math.round(Math.min(...e.mol) / 1);
        const dis = [{ v: 1, mis: 'e-empirica-redondeo' }].concat([2, 3, 4, 5, 6, 10].filter(x => x !== f).map(v => ({ v, mis: null })));
        return num(R, { q: 'Al analizar un compuesto de ' + e.els.map(x => nomEl(x)).join(' y ') + ' se obtienen ' + e.els.map((x, i) => $G(mol[i], 'mol') + ' de átomos de ' + cd(x)).join(' y ') + '. Al dividir entre el menor número de moles, la proporción no sale entera. ¿Por qué número entero, el menor posible, hay que multiplicar para obtener los subíndices?',
          ans: f, u: '', d: 0, dis, especies: [id], key: 'fact|' + id + '|' + k,
          sol: { qsol: true, idea: 'No hay fracciones de átomo: si al dividir entre el menor sale 1,5 se multiplica por 2; si sale 1,33 o 1,67, por 3; si sale 1,25 o 1,75, por 4.',
            pasos: [[e.els.map((x, i) => '\\ce{' + x + '}: \\dfrac{' + N(mol[i]) + '}{' + N(mn) + '} = ' + N(Math.round(r[i] * 100) / 100)).join(',\\quad '), '\\times ' + f + ' \\Rightarrow ' + e.els.map((x, i) => Math.round(r[i] * f)).join(' : ') + '\\ \\Rightarrow\\ ' + ce(id)]],
            res: '\\times ' + f } });
      } },
      // 12 · ACT combustión: hidrocarburo
      { d: 3, kind: 'pasos', tipo: 'Análisis por combustión de un hidrocarburo', act: 'analisisCombustion', micro: 'mc-mol', gen: R => {
        const id = R.pick(HC), e = emp(id), M = MM(id), k = R.pick([0.05, 0.1, 0.2, 0.25, 0.5, 1]), c = sub1(id, 'C'), h = sub1(id, 'H');
        const m = cl(k * M), mCO2 = cl(k * c * 44), mH2O = cl(k * h / 2 * 18);
        if (![m, mCO2, mH2O].every(x => limpio(x))) return null;
        return txtOpts(R, { kind: 'pasos', q: 'Se queman por completo ' + $G(m, 'g') + ' de un hidrocarburo y se obtienen ' + $G(mCO2, 'g') + ' de ' + cd('CO2') + ' y ' + $G(mH2O, 'g') + ' de ' + cd('H2O') + '. Su masa molar es ' + $G(M, 'g/mol') + '. ¿Cuál es su fórmula molecular?',
          ok: cd(id), wr: molOpts(id, HC), ans: { t: 'formula', id }, masas: ['C', 'H', 'O'], especies: HC.concat(['CO2', 'H2O']), key: 'combhc|' + id + '|' + k,
          sol: { qsol: true, idea: 'Todo el carbono termina en $\\ce{CO2}$ y todo el hidrógeno en $\\ce{H2O}$ (2 átomos de $\\ce{H}$ por molécula).',
            cadenas: [{ ini: { v: mCO2, u: 'g', sp: 'CO2' }, factores: [fMol('CO2'), { num: { v: 1, u: 'mol', sp: 'C' }, den: { v: 1, u: 'mol', sp: 'CO2' }, rel: false }], fin: { v: cl(k * c), u: 'mol', sp: 'C' } },
              { ini: { v: mH2O, u: 'g', sp: 'H2O' }, factores: [fMol('H2O'), { num: { v: 2, u: 'mol', sp: 'H' }, den: { v: 1, u: 'mol', sp: 'H2O' }, rel: false }], fin: { v: cl(k * h), u: 'mol', sp: 'H' } }],
            pasos: [['\\ce{C} : \\ce{H} = ' + N(cl(k * c)) + ' : ' + N(cl(k * h)) + ' = ' + e.ns.join(' : ') + ' \\Rightarrow \\ce{' + e.f + '}', 'n = \\dfrac{' + N(M) + '}{' + N(MM(e.f)) + '} = ' + e.n]],
            res: ce(id), verif: 'Comprobación: $m(\\ce{C}) + m(\\ce{H}) = ' + N(cl(k * c * 12)) + ' + ' + N(cl(k * h)) + ' = ' + N(m) + '\\ \\mathrm{g}$, toda la muestra ✓' } });
      } },
      // 13 · ACT combustión: compuesto con C, H y O
      { d: 3, kind: 'pasos', tipo: 'Análisis por combustión con oxígeno por diferencia', act: 'analisisCombustion', micro: 'mc-mol', gen: R => {
        const id = R.pick(CHO), e = emp(id), M = MM(id), k = R.pick([0.05, 0.1, 0.2, 0.25, 0.5]), c = sub1(id, 'C'), h = sub1(id, 'H'), o = sub1(id, 'O');
        const m = cl(k * M), mCO2 = cl(k * c * 44), mH2O = cl(k * h / 2 * 18), mC = cl(k * c * 12), mH = cl(k * h), mO = cl(m - mC - mH);
        if (![m, mCO2, mH2O].every(x => limpio(x))) return null;
        const extra = {}; if (SIN_O[id]) extra[SIN_O[id]] = 'u4-olvida-oxigeno';
        const fam = CHO.concat(SIN_O[id] ? [SIN_O[id]] : []);
        const c13 = R.int(0, 1);
        return txtOpts(R, { kind: 'pasos', q: (c13 ? 'En un análisis por combustión se' : 'Se') + ' queman ' + $G(m, 'g') + ' de un compuesto que contiene carbono, hidrógeno y oxígeno; se obtienen ' + $G(mCO2, 'g') + ' de ' + cd('CO2') + ' y ' + $G(mH2O, 'g') + ' de ' + cd('H2O') + '. Su masa molar es ' + $G(M, 'g/mol') + '. ¿Cuál es su fórmula molecular?',
          ok: cd(id), wr: molOpts(id, fam, extra), ans: { t: 'formula', id }, masas: ['C', 'H', 'O'], especies: fam.concat(['CO2', 'H2O']), key: 'combcho|' + id + '|' + k + '|' + c13,
          sol: { qsol: true, idea: 'Carbono desde el $\\ce{CO2}$, hidrógeno desde el $\\ce{H2O}$ y el oxígeno del compuesto por diferencia.',
            pasos: [['m(\\ce{C}) = ' + N(mCO2) + ' \\times \\dfrac{12}{44} = ' + G(mC, 'g'), 'm(\\ce{H}) = ' + N(mH2O) + ' \\times \\dfrac{2}{18} = ' + G(mH, 'g'), 'm(\\ce{O}) = ' + N(m) + ' - ' + N(mC) + ' - ' + N(mH) + ' = ' + G(mO, 'g')],
              ['n:\\ ' + N(cl(k * c)) + ' : ' + N(cl(k * h)) + ' : ' + N(cl(k * o)) + ' = ' + e.ns.join(' : ') + ' \\Rightarrow \\ce{' + e.f + '}', 'n = \\dfrac{' + N(M) + '}{' + N(MM(e.f)) + '} = ' + e.n]],
            res: ce(id) } });
      } },
      // 14 · ACT combustión: masa de C o de H
      { d: 3, kind: 'problema', tipo: 'Masa de carbono o hidrógeno desde los productos de combustión', act: 'analisisCombustion', micro: 'mc-mol', gen: R => {
        const v = R.pick(['C', 'H']), n = R.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 1, 1.5, 2]);
        const sp = v === 'C' ? 'CO2' : 'H2O', m = cl(n * MM(sp)), ans = cl(v === 'C' ? n * 12 : n * 2);
        const dis = v === 'C' ? [{ v: m, mis: 'u4-olvida-resta' }, { v: cl(m * 44 / 12), mis: 'e-factor-invertido' }, { v: cl(n * 32), mis: null }, { v: cl(m * 12 / 32), mis: 'e-o-vs-o2' }]
          : [{ v: cl(n), mis: 'e-masa-molar-subindice' }, { v: m, mis: 'u4-olvida-resta' }, { v: cl(n * 16), mis: null }, { v: cl(m * 18 / 2), mis: 'e-factor-invertido' }];
        const c14 = R.int(0, 2);
        return num(R, { q: ['En un análisis por combustión se recogen ', 'Al quemar una muestra de un compuesto orgánico se forman ', 'El tubo absorbente de un analizador gana '][c14] + $G(m, 'g') + ' de ' + cd(sp) + '. ¿Qué masa de ' + (v === 'C' ? 'carbono' : 'hidrógeno') + ' contenía la muestra quemada?', ans, u: 'g', dis,
          masas: [v, 'O'].concat(v === 'C' ? [] : ['H']), especies: [sp, v], key: 'mcomb|' + v + '|' + n + '|' + c14, verif: { f: 'aMasa', args: [v, cl(v === 'C' ? n : 2 * n)], res: ans },
          sol: { qsol: true, idea: v === 'C' ? 'Cada mol de $\\ce{CO2}$ lleva un mol de átomos de $\\ce{C}$: $12\\ \\mathrm{g}$ de cada $44\\ \\mathrm{g}$.' : 'Cada mol de $\\ce{H2O}$ lleva DOS moles de átomos de $\\ce{H}$: $2\\ \\mathrm{g}$ de cada $18\\ \\mathrm{g}$.',
            cadenas: [{ ini: { v: m, u: 'g', sp }, factores: [fMol(sp), { num: { v: v === 'C' ? 1 : 2, u: 'mol', sp: v }, den: { v: 1, u: 'mol', sp }, rel: false }, fMasa(v)], fin: { v: ans, u: 'g', sp: v } }],
            res: 'm(' + ce(v) + ') = ' + G(ans, 'g') } });
      } },
      // 15 · concepto: qué dato falta para la molecular
      { d: 3, kind: 'concepto', tipo: 'Qué se necesita para la fórmula molecular (dos niveles)', micro: 'mc-masa-molar', gen: R => {
        const grupos = [['C', 'H'], ['C', 'H', 'O'], ['N', 'H'], ['H', 'O'], ['S', 'O'], ['N', 'O'], ['C', 'H', 'N'], ['P', 'O'], ['C', 'Cl']];
        const g = R.pick(grupos), c = R.int(0, CTX42.length - 1), v = R.int(0, 1);
        return K.tt(R, { q: CTX42[c] + ' conoce la composición porcentual de una sustancia MOLECULAR formada por ' + g.map(cd).join(', ').replace(/, ([^,]*)$/, ' y $1') + (v ? ' y ya calculó su fórmula empírica' : '') + '. ¿Qué dato adicional necesita para conocer su fórmula molecular?',
          ok: 'Su masa molar.',
          wr: [{ t: 'Ninguno: la composición porcentual ya da la fórmula molecular.', mis: 'm-empirica-igual-molecular' }, { t: 'La masa de la muestra que analizó.', mis: 'u4-masas-como-moles' },
            { t: 'Su densidad.', mis: null }, { t: 'Su punto de ebullición.', mis: null }, { t: 'El número de Avogadro.', mis: null }],
          why: { ok: 'La composición solo fija la proporción de átomos (fórmula empírica); la masa molar dice cuántas veces cabe la empírica en una molécula: $n = M/M_{\\text{emp}}$.',
            wr: [{ t: 'Los porcentajes ya son los subíndices reales de la molécula.', mis: 'm-empirica-igual-molecular' }, { t: 'Una muestra más grande tiene subíndices más grandes.', mis: 'u4-masas-como-moles' },
              { t: 'Dos sustancias distintas nunca tienen la misma composición porcentual.', mis: 'm-empirica-igual-molecular' }] },
          especies: g.slice(), key: 'faltaM|' + g.join('') + '|' + c + '|' + v,
          sol: { qsol: true, idea: 'Ejemplo: $\\ce{HCHO}$, $\\ce{CH3COOH}$ y $\\ce{C6H12O6}$ tienen la misma composición ($\\ce{CH2O}$); solo la masa molar ($30$, $60$ o $180\\ \\mathrm{g/mol}$) las distingue.',
            pasos: [['n = \\dfrac{M_{\\text{molecular}}}{M_{\\text{empírica}}}']], res: '\\text{la masa molar}' } });
      } },
      // 16 · óxidos de nitrógeno desde masas
      { d: 2, kind: 'problema', tipo: 'Identificar un óxido de nitrógeno por sus masas', micro: 'mc-mol', gen: R => {
        const NOX = ['NO', 'NO2', 'N2O', 'N2O3', 'N2O5'], id = R.pick(NOX), k = R.pick([0.05, 0.1, 0.2, 0.25, 0.5, 1]), c = R.int(0, 1);
        const a = sub1(id, 'N'), b = sub1(id, 'O'), mN = cl(k * a * 14), mO = cl(k * b * 16), rOk = b / a, rMasa = mO / mN;
        const extra = {};
        NOX.forEach(x => { const r = sub1(x, 'O') / sub1(x, 'N'); if (x !== id && Math.abs(r - rOk) <= 0.5 && Math.abs(rOk - Math.round(rOk)) > 0.1 && (r === Math.floor(rOk) || r === Math.ceil(rOk))) extra[x] = 'e-empirica-redondeo'; });
        const cerca = NOX.filter(x => x !== id && !extra[x]).sort((x, y) => Math.abs(sub1(x, 'O') / sub1(x, 'N') - rMasa) - Math.abs(sub1(y, 'O') / sub1(y, 'N') - rMasa))[0];
        if (cerca) extra[cerca] = 'u4-masas-como-moles';
        return txtOpts(R, { q: (c ? 'Una muestra de un óxido de nitrógeno contiene ' : 'Al descomponer una muestra de un gas, un óxido de nitrógeno, se obtienen ') + $G(mN, 'g') + ' de nitrógeno y ' + $G(mO, 'g') + ' de oxígeno. ¿De qué óxido se trata?',
          ok: cd(id), wr: molOpts(id, NOX, extra), ans: { t: 'formula', id }, masas: ['N', 'O'], especies: NOX.slice(), key: 'nox|' + id + '|' + k + '|' + c,
          sol: { qsol: true, idea: 'Compara MOLES de átomos, no gramos.', pasos: [tablaEmp(['N', 'O'], [mN, mO])], res: ce(id) } });
      } },
      // 17 · concepto: ¿cuál es (o no es) una fórmula empírica?
      { d: 1, kind: 'concepto', tipo: 'Reconocer fórmulas empíricas (dos niveles)', micro: 'mc-subindices', gen: R => {
        const SI = ['H2O', 'CO2', 'NH3', 'CH4', 'C3H8', 'SO2', 'SO3', 'CCl4', 'HCN', 'H2SO4', 'HNO3', 'NaCl', 'CaCO3', 'Fe2O3', 'N2O5', 'C12H22O11', 'H3PO4', 'Al2O3'];
        const NO = ['C2H4', 'C2H2', 'C2H6', 'H2O2', 'N2H4', 'C6H12O6', 'C4H10'];
        const v = R.pick(['si', 'no']);
        const ok = v === 'si' ? R.pick(SI) : R.pick(NO), otros = K.pickN(R, v === 'si' ? NO : SI, 5);
        return K.tt(R, { q: v === 'si' ? '¿Cuál de estas fórmulas YA es una fórmula empírica (no se puede simplificar)?' : '¿Cuál de estas fórmulas moleculares NO es a la vez su fórmula empírica?',
          ok: cd(ok), wr: otros.map(x => ({ t: cd(x), mis: v === 'si' ? 'm-empirica-igual-molecular' : null })),
          why: { ok: 'En una fórmula empírica los subíndices no tienen ningún divisor común mayor que 1.',
            wr: [{ t: 'Toda fórmula molecular es también una fórmula empírica.', mis: 'm-empirica-igual-molecular' }, { t: 'Es empírica la fórmula que tiene menos átomos en total.', mis: null },
              { t: 'Es empírica la fórmula que tiene un solo átomo del primer elemento.', mis: null }] },
          especies: [ok].concat(otros), key: 'esemp|' + v + '|' + ok + '|' + otros.slice(0, 3).sort().join(','),
          sol: { qsol: true, idea: 'Busca un divisor común de todos los subíndices.', pasos: [[ce(ok) + ': \\text{subíndices } ' + Object.values(comp(ok)).join(',\\ ') + ' \\Rightarrow \\text{empírica } \\ce{' + emp(ok).f + '}']], res: ce(ok) } });
      } },
      // 18 · masas de C, H y O (por diferencia) → fórmula molecular
      { d: 3, kind: 'pasos', tipo: 'Fórmula molecular con oxígeno por diferencia', micro: 'mc-mol', gen: R => {
        const id = R.pick(CHO), e = emp(id), M = MM(id), k = R.pick([0.05, 0.1, 0.2, 0.25, 0.5, 1]), mC = cl(k * sub1(id, 'C') * 12), mH = cl(k * sub1(id, 'H')), m = cl(k * M), mO = cl(m - mC - mH);
        if (![m, mC, mH].every(x => limpio(x))) return null;
        const extra = {}; if (SIN_O[id]) extra[SIN_O[id]] = 'u4-olvida-oxigeno';
        const fam = CHO.concat(SIN_O[id] ? [SIN_O[id]] : []);
        return txtOpts(R, { kind: 'pasos', q: 'Una muestra de ' + $G(m, 'g') + ' de un compuesto orgánico contiene ' + $G(mC, 'g') + ' de carbono, ' + $G(mH, 'g') + ' de hidrógeno y el resto es oxígeno. Su masa molar es ' + $G(M, 'g/mol') + '. ¿Cuál es su fórmula molecular?',
          ok: cd(id), wr: molOpts(id, fam, extra), ans: { t: 'formula', id }, masas: ['C', 'H', 'O'], especies: fam.slice(), key: 'chodif|' + id + '|' + k,
          sol: { qsol: true, idea: 'El oxígeno se calcula por diferencia; después, moles, proporción y factor $n$.', pasos: [['m(\\ce{O}) = ' + N(m) + ' - ' + N(mC) + ' - ' + N(mH) + ' = ' + G(mO, 'g')], tablaEmp(['C', 'H', 'O'], [mC, mH, mO]), ['n = \\dfrac{' + N(M) + '}{' + N(MM(e.f)) + '} = ' + e.n]],
            res: ce(id) } });
      } }
    ]
  };

  // ======================================================================================
  // qu43 · Reacciones químicas: ecuaciones, tipos, balanceo y redox
  // ======================================================================================
  K.mis({
    'u4-ecuacion-sobrante': { tipo: 'procedimiento', tema: 'qu43', micro: 'mc-balanceo', t: 'Escribir la ecuación con las cantidades del dibujo, incluido el reactivo que sobra.',
      exp: tx`La ecuación cuenta solo lo que REACCIONA, en la proporción más simple. Por ejemplo, si antes hay 6 moléculas de $\ce{H2}$ y 2 de $\ce{O2}$ y después quedan 4 de $\ce{H2O}$ y 2 de $\ce{H2}$ sin reaccionar, reaccionaron $4\,\ce{H2}$ con $2\,\ce{O2}$: la ecuación es $\ce{2H2 + O2 -> 2H2O}$; el $\ce{H2}$ sobrante no se escribe.` }
  });
  const TIPOS = ['sintesis', 'descomposicion', 'desplazamiento-simple', 'doble-desplazamiento', 'combustion', 'neutralizacion'];
  const TNOM = { sintesis: 'Síntesis', descomposicion: 'Descomposición', 'desplazamiento-simple': 'Desplazamiento simple', 'doble-desplazamiento': 'Doble desplazamiento', combustion: 'Combustión', neutralizacion: 'Neutralización' };
  const TDEF = { sintesis: 'Dos o más sustancias se combinan y forman un solo producto.', descomposicion: 'Un solo reactivo se separa en dos o más sustancias.',
    'desplazamiento-simple': 'Un elemento libre reemplaza a otro elemento dentro de un compuesto.', 'doble-desplazamiento': 'Dos compuestos intercambian sus iones y se forma un precipitado, un gas o agua.',
    combustion: 'Un combustible reacciona con oxígeno y forma dióxido de carbono y agua.', neutralizacion: 'Un ácido reacciona con una base y forma una sal y agua.' };
  const RX_TIPO = {
    sintesis: ['n2-h2', 'na-cl2', 'cao-h2o', 'na2o-h2o', 'so3-h2o', 'co2-h2o', 'h2-cl2', 'al-cl2'],
    descomposicion: ['caco3-d', 'mgco3-d', 'kclo3-d', 'h2o2-d', 'hgo-d', 'h2o-e', 'nahco3-d', 'nan3-d', 'nh4no3-d'],
    'desplazamiento-simple': ['zn-hcl', 'mg-hcl', 'al-hcl', 'fe-cuso4', 'zn-cuso4', 'cu-agno3', 'na-h2o', 'cl2-kbr', 'al-fe2o3'],
    'doble-desplazamiento': ['agno3-nacl', 'bacl2-na2so4', 'pbno3-ki', 'cacl2-na2co3', 'fecl3-naoh', 'cuso4-naoh', 'na2co3-hcl'],
    neutralizacion: ['hcl-naoh', 'h2so4-naoh', 'hno3-caoh2', 'h3po4-koh', 'hcl-mgoh2', 'h2so4-caoh2', 'hcl-aloh3'],
    combustion: ['ch4-c', 'c2h6-c', 'c3h8-c', 'c4h10-c', 'c2h4-c', 'c2h2-c', 'ch3oh-c', 'c2h5oh-c', 'glucosa-c']
  };
  const tipoDe = rx => TIPOS.find(t => RX_TIPO[t].includes(rx));
  // Tipos que también serían correctos (no se ofrecen como distractores).
  const excl = rx => { const t = tipoDe(rx); return t === 'neutralizacion' ? ['doble-desplazamiento'] : rx === 'na2co3-hcl' ? ['neutralizacion'] : []; };
  const RX_TODAS = [].concat(...TIPOS.map(t => RX_TIPO[t]));
  const RX_BAL = RX_TODAS.concat(['h2-o2', 'mg-o2', 'fe-o2', 'al-o2', 'ca-o2', 'co-c', 'kmno4-hcl', 'cu-hno3c', 'cu-hno3d', 'mno2-hcl', 'fe2o3-co', 'h2s-so2', 'nh3-o2', 'c-hno3', 'fecl3-sncl2'])
    .filter(rx => !Q.rx(rx).rev && Math.max(...Q.coefRx(rx)) > 1);
  const RX_O2 = ['h2-o2', 'mg-o2', 'fe-o2', 'al-o2', 'ca-o2', 'c-o2', 's-o2', 'ch4-c', 'c2h6-c', 'c3h8-c', 'c2h4-c', 'c2h2-c', 'ch3oh-c', 'c2h5oh-c', 'glucosa-c', 'co-c', 'nh3-o2'];
  const RX_PART = ['h2-o2', 'h2-cl2', 'co-c', 'ch4-c', 'c-o2', 's-o2', 'mg-o2', 'na-cl2', 'c2h4-c', 'h2o2-d', 'h2o-e', 'hgo-d'];
  const RX_RED1 = ['zn-hcl', 'mg-hcl', 'al-hcl', 'fe-cuso4', 'zn-cuso4', 'cu-agno3', 'na-h2o', 'cl2-kbr', 'al-fe2o3', 'na-cl2', 'mg-o2', 'fe-o2', 'al-o2', 'ca-o2', 'al-cl2', 'h2-cl2', 's-o2', 'c-o2'];
  const RX_RED2 = ['kmno4-hcl', 'cu-hno3c', 'cu-hno3d', 'mno2-hcl', 'fe2o3-co', 'h2s-so2', 'nh3-o2', 'c-hno3', 'fecl3-sncl2', 'kclo3-d', 'hgo-d', 'h2o-e', 'h2o2-d', 'nh4no3-d', 'ch4-c', 'c2h6-c', 'c2h4-c', 'c2h2-c', 'ch3oh-c', 'co-c'];
  const RX_CNO = ['kmno4-hcl', 'cu-hno3d', 'cu-hno3c', 'mno2-hcl', 'fe2o3-co', 'h2s-so2', 'nh3-o2', 'c-hno3', 'fecl3-sncl2', 'al-fe2o3', 'al-hcl', 'fe-o2', 'al-o2', 'kclo3-d', 'zn-hcl', 'cu-agno3', 'al-cl2', 'ch4-c', 'c2h4-c', 'co-c'];
  const rxC = (rx, coefs) => '$' + Q.rxTex(rx, { coefs, estados: false, cond: false, marcas: false }) + '$';
  const rxSin = rx => '$' + Q.rxTex(rx, { coef: false, estados: false, cond: false, marcas: false }) + '$';
  const oxs = v => Q.oxTex(v);
  const redoxRen = rd => [
    '\\text{Se oxida: } \\ce{' + rd.oxida.el + '}\\ (' + oxs(rd.oxida.de) + ' \\to ' + oxs(rd.oxida.a) + '),\\ \\text{pierde } ' + rd.oxida.ePorAtomo + '\\,e^{-}\\ \\text{por átomo}',
    '\\text{Se reduce: } \\ce{' + rd.reduce.el + '}\\ (' + oxs(rd.reduce.de) + ' \\to ' + oxs(rd.reduce.a) + '),\\ \\text{gana } ' + rd.reduce.ePorAtomo + '\\,e^{-}\\ \\text{por átomo}'];
  const ejCNO = 'cu-hno3d', rdCNO = Q.redox(ejCNO);

  const teo43 = K.teo({
    intro: tx`<p>Una reacción química es un reordenamiento de átomos: se rompen enlaces de los reactivos y se forman enlaces nuevos en los productos. La <b>ecuación química</b> lo resume con fórmulas, coeficientes, estados y condiciones. En esta clase aprenderás a leerla, a reconocer el tipo de reacción, a balancearla (por tanteo, por el método algebraico y por cambio del número de oxidación) y a identificar qué se oxida y qué se reduce.</p>`,
    ideas: [
      { t: 'La ecuación química',
        macro: tx`Sabemos que ocurrió una reacción cuando aparece algo nuevo: burbujas de un gas, un sólido que se forma en un líquido transparente (precipitado), un cambio de color, luz o calor. Si mezclamos hidrógeno y oxígeno y aplicamos una chispa, se forma agua.`,
        submicro: tx`Las moléculas de $\ce{H2}$ y de $\ce{O2}$ chocan, sus enlaces se rompen y los átomos se unen de otra manera, formando moléculas de $\ce{H2O}$. En el dibujo hay los MISMOS átomos antes y después (8 de $\ce{H}$ y 4 de $\ce{O}$): solo cambió cómo están unidos.`,
        simbolico: tx`${'$' + Q.rxTex('h2-o2') + '$'}. A la izquierda los reactivos, a la derecha los productos. Estados: (s) sólido, (l) líquido, (g) gas, (ac) disuelto en agua. Una flecha hacia arriba indica un gas que escapa y una hacia abajo, un precipitado: ${'$' + Q.rxTex('agno3-nacl') + '$'}. Sobre la flecha, las condiciones: $\Delta$ (calor), catalizador, electrólisis: ${'$' + Q.rxTex('caco3-d') + '$'}.`,
        fig: { kind: 'reaccionParticulas', rx: 'h2-o2', antes: { H2: 4, O2: 2 }, despues: { H2O: 4 } } },
      { t: 'Conservación de la masa',
        macro: tx`Cuando arde una vela o un papel, parece que la masa desaparece; cuando un clavo se oxida, parece que aumenta. En un recipiente CERRADO sobre una balanza, la lectura no cambia durante la reacción: lo que «desaparecía» eran gases que se iban al aire y lo que «aparecía» era oxígeno que venía del aire.`,
        submicro: tx`En una reacción los átomos no se crean ni se destruyen: solo se reordenan. Por eso el número de átomos de cada elemento es el mismo antes y después, y la masa total también (ley de Lavoisier).`,
        simbolico: tx`$\ce{CH4 + 2O2 -> CO2 + 2H2O}$: $16\ \mathrm{g} + 64\ \mathrm{g} = 44\ \mathrm{g} + 36\ \mathrm{g} = 80\ \mathrm{g}$. Una ecuación balanceada es la forma simbólica de la conservación de la masa.` },
      { t: 'Coeficientes y subíndices',
        macro: tx`El agua y el agua oxigenada son sustancias distintas: una se bebe, la otra se usa como desinfectante. Su única diferencia en la fórmula es un subíndice.`,
        submicro: tx`El SUBÍNDICE cuenta átomos dentro de una molécula: $\ce{H2O}$ tiene 2 de $\ce{H}$ y 1 de $\ce{O}$. El COEFICIENTE cuenta moléculas enteras: $\ce{3H2O}$ son 3 moléculas, con 6 átomos de $\ce{H}$ y 3 de $\ce{O}$. Los elementos $\ce{H2}$, $\ce{N2}$, $\ce{O2}$, $\ce{F2}$, $\ce{Cl2}$, $\ce{Br2}$ e $\ce{I2}$ existen como moléculas de dos átomos.`,
        simbolico: tx`Para balancear SOLO se cambian coeficientes. Cambiar $\ce{H2O}$ por $\ce{H2O2}$ para que «cuadre» el oxígeno describe otra reacción. Tampoco se escribe $\ce{O}$ suelto en lugar de $\ce{O2}$: $\ce{2H2 + O2 -> 2H2O}$, no $\ce{H2 + O -> H2O}$.` },
      { t: 'Balanceo por tanteo',
        macro: tx`Es como equilibrar una balanza de dos platos: se agregan «unidades» (moléculas enteras) a un lado o al otro hasta que todo coincida.`,
        submicro: tx`Se cuentan los átomos de cada elemento a cada lado y se ajustan los coeficientes. Conviene empezar por el elemento que aparece en menos sustancias y dejar para el final el $\ce{O}$ y el $\ce{H}$, y sobre todo los elementos libres (como el $\ce{O2}$), porque cambiar su coeficiente no altera nada más.`,
        simbolico: tx`Propano: $\ce{C3H8 + O2 -> CO2 + H2O}$. 1) $\ce{C}$: 3 a la izquierda, ponemos $3\,\ce{CO2}$. 2) $\ce{H}$: 8, ponemos $4\,\ce{H2O}$. 3) $\ce{O}$ a la derecha: $3(2) + 4(1) = 10$, ponemos $5\,\ce{O2}$. Resultado: ${'$' + Q.rxTex('c3h8-c', { estados: false }) + '$'} y la tabla de verificación: $$${Q.tablaVerif('c3h8-c')}$$ Los coeficientes finales deben ser los enteros MÁS PEQUEÑOS.` },
      { t: 'Balanceo algebraico',
        macro: tx`Cuando el tanteo se enreda (muchas sustancias, el mismo elemento en varias), conviene un método sistemático que siempre funciona.`,
        submicro: tx`Cada coeficiente es una incógnita. Como los átomos de cada elemento se conservan, cada elemento da una ecuación: átomos a la izquierda $=$ átomos a la derecha.`,
        simbolico: tx`$a\,\ce{CH4} + b\,\ce{O2} \longrightarrow c\,\ce{CO2} + d\,\ce{H2O}$. $\ce{C}$: $a = c$. $\ce{H}$: $4a = 2d$. $\ce{O}$: $2b = 2c + d$. Con $a = 1$: $c = 1$, $d = 2$, $2b = 2 + 2 \Rightarrow b = 2$. Si sale una fracción, se multiplican todos por el denominador.` },
      { t: 'Tipos de reacción',
        macro: tx`Muchas reacciones se parecen entre sí: el hierro que se oxida y el sodio que arde en cloro «juntan» sustancias; la piedra caliza que se calienta «separa» una. Clasificarlas ayuda a predecir los productos.`,
        submicro: tx`Se miran los reactivos y productos: cuántas sustancias hay a cada lado y si son elementos o compuestos, y qué partes intercambian.`,
        simbolico: [tx`Síntesis ($\ce{A + B -> AB}$): ${'$' + Q.rxTex('na-cl2', { estados: false, cond: false }) + '$'}.`, tx`Descomposición ($\ce{AB -> A + B}$): ${'$' + Q.rxTex('hgo-d', { estados: false, cond: false }) + '$'}.`,
          tx`Desplazamiento simple ($\ce{A + BC -> AC + B}$): ${'$' + Q.rxTex('zn-cuso4', { estados: false }) + '$'}.`, tx`Doble desplazamiento ($\ce{AB + CD -> AD + CB}$): ${'$' + Q.rxTex('pbno3-ki', { estados: false, marcas: false }) + '$'}.`,
          tx`Combustión (combustible $+$ $\ce{O2}$ $\to$ $\ce{CO2}$ $+$ $\ce{H2O}$): ${'$' + Q.rxTex('ch4-c', { estados: false }) + '$'}.`, tx`Neutralización (ácido $+$ base $\to$ sal $+$ agua): ${'$' + Q.rxTex('hcl-naoh', { estados: false }) + '$'}; es un caso de doble desplazamiento.`] },
      { t: 'Números de oxidación',
        macro: tx`Al hierro oxidado lo llamamos «óxido de hierro(III)»: ese III es un número de oxidación. Indica cuántos electrones «perdió» el hierro, contándolos como si todos los enlaces fueran iónicos.`,
        submicro: tx`Es una carga aparente: la que tendría el átomo si los electrones de cada enlace fueran del más electronegativo. Reglas: el elemento libre tiene 0; el $\ce{H}$, $+1$ ($-1$ con metales y con elementos menos electronegativos que él, como Si o B); el $\ce{O}$, $-2$ (en peróxidos, $-1$); los alcalinos, $+1$; los alcalinotérreos, $+2$. La suma vale 0 en un compuesto neutro y es igual a la carga en un ion.`,
        simbolico: tx`Se escribe con el SIGNO ANTES del número, sobre el símbolo: $\overset{+7}{\ce{Mn}}$ en $\ce{KMnO4}$: $+1 + x + 4(-2) = 0 \Rightarrow x = +7$. La carga de un ion se escribe con el número antes del signo: $\ce{SO4^2-}$ tiene carga $2-$, y su azufre, número de oxidación $+6$.` },
      { t: 'Oxidación, reducción y agentes',
        macro: tx`Al sumergir un clavo de hierro en una solución azul de sulfato de cobre(II), el clavo se cubre de cobre rojizo y el azul se aclara: el hierro «le entrega» electrones a los iones de cobre.`,
        submicro: tx`Oxidación: un átomo PIERDE electrones y su número de oxidación SUBE. Reducción: GANA electrones y su número de oxidación BAJA. Ocurren siempre juntas: los electrones que uno pierde los gana otro. El agente OXIDANTE es la sustancia que se reduce (le quita electrones al otro); el agente REDUCTOR es la que se oxida.`,
        simbolico: tx`${'$' + Q.rxTex('fe-cuso4', { estados: false }) + '$'}: $\overset{0}{\ce{Fe}} \to \overset{+2}{\ce{Fe}}$ (pierde $2e^{-}$, se oxida, agente reductor); $\overset{+2}{\ce{Cu}} \to \overset{0}{\ce{Cu}}$ (gana $2e^{-}$, se reduce: el $\ce{CuSO4}$ es el agente oxidante).`,
        fig: figRedox('fe-cuso4') },
      { t: 'Balanceo por cambio del número de oxidación',
        macro: tx`En reacciones redox complicadas, como la del cobre con ácido nítrico diluido (se desprende un gas incoloro que en el aire se vuelve pardo), el tanteo es lento. El método redox empieza por lo esencial: los electrones.`,
        submicro: tx`Los electrones que se pierden deben ser los mismos que se ganan. Se buscan los átomos que cambian de número de oxidación, se calcula cuántos electrones pierde o gana cada uno y se multiplica para igualar; luego se termina por tanteo (primero los demás elementos, al final $\ce{H}$ y $\ce{O}$).`,
        simbolico: tx`${'$' + Q.rxTex(ejCNO, { coef: false, estados: false }) + '$'}. 1) $\ce{Cu}$: $0 \to +2$, pierde $2e^{-}$. $\ce{N}$: $+5 \to +2$ (en $\ce{NO}$), gana $3e^{-}$. 2) Igualar: $3 \times 2 = 2 \times 3 = 6\,e^{-}$: $3\,\ce{Cu}$ y $2\,\ce{NO}$. 3) Tanteo: $3\,\ce{Cu(NO3)2}$ lleva 6 $\ce{N}$ más; en total $8\,\ce{HNO3}$; los 8 $\ce{H}$ dan $4\,\ce{H2O}$. Resultado: ${'$' + Q.rxTex(ejCNO, { estados: false }) + '$'}.` }
    ].concat(K.act('balanceoIonElectron') ? [{ t: 'Método del ion-electrón (ampliación)',
      macro: tx`En disolución acuosa las reacciones redox ocurren entre iones; en medio ácido participan iones $\ce{H+}$ y moléculas de agua.`,
      submicro: tx`Se separa la reacción en dos semirreacciones (oxidación y reducción); en cada una se balancean los átomos, luego el $\ce{O}$ con $\ce{H2O}$, el $\ce{H}$ con $\ce{H+}$ y por último la carga con electrones.`,
      simbolico: tx`$\ce{MnO4^- + 8H+ + 5e- -> Mn^2+ + 4H2O}$: carga a la izquierda $-1 + 8 - 5 = +2$, igual que a la derecha. Se multiplican las semirreacciones para igualar electrones y se suman.` }] : []),
    regla: tx`Átomos de cada elemento: reactivos $=$ productos. Solo se cambian coeficientes (enteros mínimos). En redox: electrones perdidos $=$ electrones ganados.`,
    si: [tx`Antes de cualquier cálculo estequiométrico: la ecuación debe estar balanceada.`, tx`Método redox cuando hay átomos que cambian de número de oxidación y el tanteo se complica.`],
    no: [tx`No cambies subíndices ni agregues sustancias que no participan.`, tx`No confundas la carga de un ion ($2+$) con el número de oxidación ($+2$).`],
    porque: tx`Los átomos son las piezas que se conservan; las moléculas no. Por eso la ecuación puede tener distinto número de moléculas a cada lado ($3 \to 2$ en ${'$' + Q.rxTex('n2-h2', { estados: false, cond: false }) + '$'}) pero siempre el mismo número de átomos de cada elemento.`,
    convenciones: [tx`Estados en español: (s), (l), (g), (ac). Flecha hacia arriba: gas que se desprende; hacia abajo: precipitado.`, tx`Coeficientes: enteros mínimos; el 1 no se escribe.`, tx`Números de oxidación con signo antes del número ($+3$); cargas con el número antes del signo ($3+$).`]
  });

  const ERR_TXT = { sub: 'Cambió un subíndice: escribió otra sustancia.', o: 'Escribió átomos de oxígeno sueltos en lugar de la molécula de oxígeno.', nomin: 'Balanceó, pero no usó los enteros más pequeños.', unbal: 'La ecuación no conserva los átomos: no está balanceada.', ok: 'No cometió ningún error: la ecuación está bien balanceada.' };
  const ERR_MIS = { sub: 'm-cambiar-subindices', o: 'e-o-vs-o2', nomin: 'u4-coef-no-minimos', unbal: 'm-masa-desaparece', ok: null };
  const ERR_WHY = { sub: 'Los subíndices definen qué sustancia es; para balancear solo se cambian los coeficientes.', o: 'El oxígeno elemental es una molécula diatómica: el coeficiente va delante de la molécula, no de átomos sueltos.',
    nomin: 'Todos los coeficientes tienen un divisor común: hay que dividirlos hasta los enteros más pequeños.', unbal: 'Al contar los átomos de cada elemento a cada lado, no coinciden: los átomos no se crean ni se destruyen.',
    ok: 'Cada elemento tiene el mismo número de átomos a cada lado y los coeficientes son los enteros más pequeños.' };
  // Ecuación «del estudiante» con un error dado; null si ese error no se puede escribir con especies del catálogo.
  function ecEstudiante(rx, v) {
    const s = sps(rx), co = s.map(x => x.coef), R_ = s.filter(x => x.lado === 'r'), P_ = s.filter(x => x.lado === 'p');
    const arr = (l, f) => l.map(x => [f ? f(x) : x.coef, x.id]);
    if (v === 'ok') return rxC(rx);
    if (v === 'nomin') { const k = R_.length + P_.length > 3 ? 2 : 2; return rxC(rx, co.map(c => c * k)); }
    if (v === 'unbal') { const uno = co.map(() => 1); return Q.balanceada(R_.map(x => x.id), P_.map(x => x.id), uno) ? null : rxC(rx, uno); }
    if (v === 'o') { if (!R_.some(x => x.id === 'O2')) return null; return '$' + eqTex(R_.map(x => (x.id === 'O2' ? [x.coef * 2, 'O'] : [x.coef, x.id])), arr(P_)) + '$'; }
    if (v === 'sub') {
      if (rx === 'h2-o2') return '$' + eqTex([[1, 'H2'], [1, 'O2']], [[1, 'H2O2']]) + '$';
      if (rx === 'h2o-e') return '$' + eqTex([[1, 'H2O2']], [[1, 'H2'], [1, 'O2']]) + '$';
      return null;
    }
    return null;
  }

  C.qu43 = {
    objetivo: [
      'Leer y escribir ecuaciones químicas con estados físicos, condiciones y marcas de gas y precipitado.',
      'Aplicar la conservación de la masa y distinguir coeficientes de subíndices.',
      'Clasificar reacciones: síntesis, descomposición, desplazamiento simple, doble desplazamiento, combustión y neutralización.',
      'Balancear ecuaciones por tanteo y por el método algebraico.',
      'Asignar números de oxidación, reconocer qué se oxida y qué se reduce, los agentes, y balancear por cambio del número de oxidación.'
    ],
    teoria: teo43,
    ej: [[6, 4], [14, 2], [9, 7]],
    errores: [
      tx`Cambiar subíndices para balancear: $\ce{H2 + O2 -> H2O2}$ «cuadra», pero ya no es la formación de agua.`,
      tx`Confundir coeficiente con subíndice: $\ce{3H2O}$ tiene 6 átomos de $\ce{H}$, no 5.`,
      tx`Escribir $\ce{O}$ en lugar de $\ce{O2}$ (y lo mismo con $\ce{H2}$, $\ce{N2}$, $\ce{Cl2}$…).`,
      tx`Dejar coeficientes que no son los mínimos, como $\ce{4H2 + 2O2 -> 4H2O}$.`,
      tx`Creer que en una combustión la masa desaparece: los productos son gases que se van al aire.`,
      tx`Confundir $(\mathrm{ac})$ con «ácido» o con «líquido»: significa disuelto en agua.`,
      tx`Llamar agente oxidante a la sustancia que se oxida: el agente oxidante es la que se REDUCE.`,
      tx`Confundir ganar electrones con subir el número de oxidación: ganar electrones lo BAJA.`
    ],
    preguntas: [
      // 1 · tipo de reacción (dos niveles)
      { d: 1, kind: 'concepto', tipo: 'Tipo de reacción (dos niveles)', gen: R => {
        const rx = R.pick(RX_TODAS), t = tipoDe(rx), ex = excl(rx);
        const otros = TIPOS.filter(x => x !== t && !ex.includes(x));
        return K.tt(R, { q: '¿Qué tipo de reacción es ' + rxT(rx) + '?', ok: TNOM[t], wr: otros.map(x => ({ t: TNOM[x], mis: 'u4-tipo-reaccion' })),
          why: { ok: TDEF[t], wr: otros.map(x => ({ t: TDEF[x], mis: 'u4-tipo-reaccion' })) },
          especies: Q.especiesRx(rx).map(x => x.id), rx, key: 'tipo|' + rx,
          sol: { qsol: true, idea: 'Mira cuántas sustancias hay a cada lado y si son elementos o compuestos.', ecuacion: rx, tablaVerif: false, res: '\\text{' + TNOM[t] + '}' } });
      } },
      // 2 · coeficiente de una especie
      { d: 1, kind: 'problema', tipo: 'Coeficiente al balancear', micro: 'mc-balanceo', gen: R => {
        const rx = R.pick(RX_BAL), s = sps(rx), x = R.pick(s.filter(y => y.coef > 1).concat(s)), c = x.coef;
        const subMax = Math.max(...Object.values(comp(x.id)));
        const dis = [{ v: subMax, mis: 'm-coef-igual-subindice' }, { v: c * 2, mis: 'u4-coef-no-minimos' }].concat(s.filter(y => y.id !== x.id).map(y => ({ v: y.coef, mis: null }))).concat([{ v: c + 1, mis: null }, { v: c + 2, mis: null }, { v: 1, mis: null }]);
        return num(R, { q: 'Balancea con los enteros más pequeños: ' + rxSin(rx) + '. ¿Qué coeficiente lleva ' + cd(x.id) + '?', ans: c, u: '', d: 0, dis,
          especies: s.map(y => y.id), rx, key: 'coef|' + rx + '|' + x.id, verif: { f: 'coefRx', args: [rx], res: s.map(y => y.coef) },
          sol: { qsol: true, idea: 'Cuenta los átomos de cada elemento a cada lado y ajusta solo los coeficientes.', ecuacion: rx, ecOpc: { estados: false }, res: '\\text{coeficiente de } ' + ce(x.id) + ' = ' + c } });
      } },
      // 3 · gráfica: diagrama antes/después → ecuación
      { d: 1, kind: 'grafica', tipo: 'Del diagrama de partículas a la ecuación', micro: 'mc-balanceo', gen: R => {
        const rx = R.pick(RX_PART), s = sps(rx), k = R.int(1, 3), co = s.map(x => x.coef);
        if (Math.max(...co) * k > 12) return null;
        const antes = {}, despues = {}; s.forEach(x => { (x.lado === 'r' ? antes : despues)[x.id] = x.coef * k; });
        const wr = [{ t: rxC(rx, co.map(c => c * (k > 1 ? k : 2))), mis: 'u4-coef-no-minimos' }];
        ['o', 'sub', 'unbal'].forEach(v => { const e = ecEstudiante(rx, v); if (e) wr.push({ t: e, mis: ERR_MIS[v] }); });
        const r0 = s.filter(x => x.lado === 'r');
        co.forEach((c, i) => { const a = co.slice(); a[i] = c + 1; if (!Q.balanceada(s.filter(x => x.lado === 'r').map(x => x.id), s.filter(x => x.lado === 'p').map(x => x.id), a)) wr.push({ t: rxC(rx, a), mis: 'm-masa-desaparece' }); });
        void r0;
        return K.rep(R, { q: 'El diagrama muestra las partículas antes y después de una reacción completa (cada esfera es un átomo). ¿Qué ecuación balanceada la representa?',
          ok: rxC(rx), wr, fig: { kind: 'reaccionParticulas', rx, antes, despues }, especies: s.map(x => x.id), rx, key: 'figec|' + rx + '|' + k,
          sol: { qsol: true, idea: 'Cuenta las moléculas de cada clase antes y después y simplifica a la proporción más pequeña.', pasos: [['\\text{Dibujo: } ' + Q.rxTex(rx, { coefs: co.map(c => c * k), estados: false, cond: false, marcas: false }).replace(/^\\ce/, '\\ce'), '\\text{Simplificando: } ' + Q.rxTex(rx, { estados: false, cond: false, marcas: false })]],
            ecuacion: rx, ecOpc: { estados: false }, res: Q.rxTex(rx, { estados: false, cond: false }) } });
      } },
      // 4 · conservación de la masa (dos niveles)
      { d: 1, kind: 'concepto', tipo: 'Conservación de la masa (dos niveles)', micro: 'mc-balanceo', gen: R => {
        const rx = R.pick(['caco3-d', 'mgco3-d', 'h2o2-d', 'nahco3-d', 'zn-hcl', 'mg-hcl', 'na2co3-hcl', 'kclo3-d', 'hgo-d']), s = sps(rx), k = R.pick([0.1, 0.2, 0.25, 0.5]);
        const gas = s.find(x => x.lado === 'p' && (x.marca === '^' || x.estado === 'g'));
        const mR = cl(s.filter(x => x.lado === 'r').reduce((a, x) => a + k * x.coef * MM(x.id), 0)), mG = cl(k * gas.coef * MM(gas.id));
        if (!limpio(mR) || !limpio(mG)) return null;
        const v = R.pick(['cerrado', 'abierto']), fin = v === 'cerrado' ? mR : cl(mR - mG);
        const opc = [[mR, v === 'abierto' ? null : null], [cl(mR - mG), 'm-masa-desaparece'], [cl(mR + mG), null], [mG, null], [cl(mR / 2), 'm-masa-desaparece']];
        const wr = opc.filter(o => o[0] !== fin).map(o => ({ t: $G(o[0], 'g'), mis: v === 'cerrado' && o[0] < mR ? 'm-masa-desaparece' : o[1] }));
        return K.tt(R, { q: 'En un recipiente ' + (v === 'cerrado' ? 'CERRADO herméticamente' : 'ABIERTO') + ' colocado sobre una balanza ocurre por completo la reacción ' + rxT(rx) + '. Los reactivos pesan ' + $G(mR, 'g') + ' (sin contar el recipiente). Al terminar, ¿cuánto marca la balanza (sin el recipiente)?',
          ok: $G(fin, 'g'), wr,
          why: { ok: v === 'cerrado' ? 'Los átomos solo se reordenan y en un recipiente cerrado ninguno entra ni sale: la masa total no cambia.' : 'La masa se conserva, pero el gas que se forma sale del recipiente abierto: su masa ya no está sobre la balanza.',
            wr: [{ t: 'En la reacción parte de la materia se destruye.', mis: 'm-masa-desaparece' }, { t: 'Los gases no tienen masa.', mis: 'm-masa-desaparece' },
              { t: v === 'cerrado' ? 'El gas que se forma sale de la balanza aunque el recipiente esté cerrado.' : 'La masa no cambia nunca, aunque el gas salga del recipiente.', mis: null }] },
          masas: mas(s.map(x => x.id)), especies: s.map(x => x.id), rx, key: 'masa|' + rx + '|' + k + '|' + v,
          sol: { qsol: true, idea: 'Ley de conservación de la masa: masa de reactivos $=$ masa de productos.', ecuacion: rx, masasMolares: [gas.id],
            pasos: [['m(' + ce(gas.id) + ') = ' + N(cl(k * gas.coef)) + ' \\times ' + N(MM(gas.id)) + ' = ' + G(mG, 'g'), v === 'cerrado' ? 'm_{\\text{final}} = m_{\\text{inicial}} = ' + G(mR, 'g') : 'm_{\\text{balanza}} = ' + N(mR) + ' - ' + N(mG) + ' = ' + G(fin, 'g')]],
            res: G(fin, 'g') } });
      } },
      // 5 · símbolos de estado (dos niveles)
      { d: 1, kind: 'concepto', tipo: 'Estados físicos en una ecuación (dos niveles)', gen: R => {
        const rx = R.pick(RX_TODAS.concat(['h2-o2', 'mg-o2', 'fe-o2', 'c-o2', 's-o2'])), s = sps(rx).filter(x => x.estado), x = R.pick(s);
        if (!x) return null;
        const SIG = { s: 'Que la sustancia está en estado sólido.', l: 'Que la sustancia es un líquido.', g: 'Que la sustancia está en estado gaseoso.', ac: 'Que la sustancia está disuelta en agua (acuosa).' };
        const WHY = { s: 'La «s» es la inicial de sólido: partículas fijas en su lugar, que solo vibran.', l: 'La «l» es la inicial de líquido: la sustancia pura en estado líquido, no disuelta.',
          g: 'La «g» es la inicial de gas: partículas separadas que se mueven libremente.', ac: '«ac» abrevia «acuoso»: la sustancia está mezclada con agua, rodeada de moléculas de agua.' };
        const wr = Object.keys(SIG).filter(e => e !== x.estado).map(e => ({ t: SIG[e], mis: 'u4-estados' })).concat([{ t: 'Que la sustancia es un ácido.', mis: x.estado === 'ac' ? 'u4-estados' : null }, { t: 'Que la reacción necesita calor.', mis: 'u4-estados' }]);
        return K.tt(R, { q: 'En la ecuación ' + rxT(rx) + ', ¿qué indica el símbolo $(\\mathrm{' + x.estado + '})$ junto a ' + cd(x.id) + '?', ok: SIG[x.estado], wr,
          why: { ok: WHY[x.estado], wr: [{ t: '«ac» es la abreviatura de ácido.', mis: 'u4-estados' }, { t: 'Disolver una sustancia en agua la convierte en un líquido puro.', mis: 'm-disolver-quimico' }, { t: 'El símbolo indica las condiciones en que ocurre la reacción.', mis: 'u4-estados' }].filter(w => !(x.estado === 'l' && w.mis === 'm-disolver-quimico')) },
          especies: sps(rx).map(y => y.id), rx, key: 'estado|' + rx + '|' + x.id,
          sol: { qsol: true, idea: 'Estados en español: (s) sólido, (l) líquido, (g) gas, (ac) acuoso, es decir, disuelto en agua.', res: '(\\mathrm{' + x.estado + '}):\\ \\text{' + { s: 'sólido', l: 'líquido', g: 'gas', ac: 'disuelto en agua' }[x.estado] + '}' } });
      } },
      // 6 · átomos con coeficiente y subíndice
      { d: 1, kind: 'problema', tipo: 'Átomos con coeficiente y subíndice', micro: 'mc-subindices', gen: R => {
        const id = R.pick(['H2O', 'CO2', 'NH3', 'CH4', 'H2SO4', 'Ca(OH)2', 'Al2(SO4)3', 'Fe2O3', 'C6H12O6', 'HNO3', 'Mg(OH)2', 'C3H8', 'KClO3', 'Ca(NO3)2', 'Al(OH)3', 'O2', '(NH4)2SO4', 'CaCO3', 'C2H5OH', 'H3PO4']);
        const k = R.int(2, 6), c = comp(id), el = R.pick(Object.keys(c)), s = c[el], ans = k * s;
        const pa = Mparen(id) != null ? Q.parse(id.replace(/\)(\d+)/g, ')')).comp[el] : null;
        const dis = [{ v: s, mis: 'm-coef-igual-subindice' }, { v: k + s, mis: 'm-coef-igual-subindice' }, { v: k, mis: 'm-coef-igual-subindice' }, pa && pa !== s ? { v: k * pa, mis: 'e-masa-molar-subindice' } : null, { v: k * totAt(id), mis: 'e-atomos-vs-moleculas' }].filter(Boolean);
        return num(R, { q: '¿Cuántos átomos de ' + cd(el) + ' representa ' + cd(id, { coef: k }) + '?', ans, u: '', d: 0, dis, especies: [id], key: 'atcoef|' + id + '|' + k + '|' + el,
          sol: { qsol: true, idea: 'El coeficiente multiplica TODA la fórmula; el subíndice cuenta átomos en una sola fórmula (y el de un paréntesis multiplica todo lo de dentro).', pasos: [['\\text{átomos de } ' + ce(el) + ' = ' + k + ' \\times ' + s + ' = ' + ans]], res: ans + '\\ \\text{átomos de } ' + ce(el) } });
      } },
      // 7 · suma de coeficientes (tanteo)
      { d: 2, kind: 'problema', tipo: 'Balanceo por tanteo: suma de coeficientes', micro: 'mc-balanceo', gen: R => {
        const rx = R.pick(RX_BAL), s = sps(rx), co = s.map(x => x.coef), S = co.reduce((a, b) => a + b, 0);
        const dis = [{ v: 2 * S, mis: 'u4-coef-no-minimos' }, { v: s.length, mis: 'm-masa-desaparece' }, { v: S - 1, mis: null }, { v: S + 1, mis: null }, { v: s.filter(x => x.lado === 'r').reduce((a, x) => a + x.coef, 0), mis: null }];
        return num(R, { q: 'Al balancear ' + rxSin(rx) + ' con los enteros más pequeños, ¿cuánto vale la suma de TODOS los coeficientes (reactivos y productos)?', ans: S, u: '', d: 0, dis,
          especies: s.map(x => x.id), rx, key: 'suma|' + rx, verif: { f: 'coefRx', args: [rx], res: co },
          sol: { qsol: true, idea: 'Balancea por tanteo (deja el $\\ce{O}$, el $\\ce{H}$ y los elementos libres para el final) y comprueba con la tabla de verificación.', ecuacion: rx, ecOpc: { estados: false },
            pasos: [[co.join(' + ') + ' = ' + S]], res: '\\text{suma} = ' + S } });
      } },
      // 8 · ¿qué coeficientes balancean? (respuesta abierta con casillas)
      { d: 2, kind: 'problema', tipo: 'Elegir los coeficientes correctos', micro: 'mc-balanceo', gen: R => {
        const rx = R.pick(RX_BAL), s = sps(rx), co = s.map(x => x.coef), rI = s.filter(x => x.lado === 'r').map(x => x.id), pI = s.filter(x => x.lado === 'p').map(x => x.id);
        const wr = [{ t: rxC(rx, co.map(c => c * 2)), mis: 'u4-coef-no-minimos' }];
        const uno = co.map(() => 1); if (!Q.balanceada(rI, pI, uno)) wr.push({ t: rxC(rx, uno), mis: 'm-masa-desaparece' });
        co.forEach((c, i) => [c + 1, c - 1].forEach(v => { if (v < 1) return; const a = co.slice(); a[i] = v; if (!Q.balanceada(rI, pI, a)) wr.push({ t: rxC(rx, a), mis: null }); }));
        return txtOpts(R, { q: '¿Cuál es la ecuación ' + rxSin(rx) + ' balanceada correctamente con los enteros más pequeños?', ok: rxC(rx), wr, ans: { t: 'coef', rx },
          especies: s.map(x => x.id), rx, key: 'cajas|' + rx,
          sol: { qsol: true, idea: 'Comprueba elemento por elemento; si todos los coeficientes tienen un divisor común, simplifica.', ecuacion: rx, ecOpc: { estados: false }, res: Q.rxTex(rx, { estados: false }) } });
      } },
      // 9 · balanceo algebraico
      { d: 2, kind: 'pasos', tipo: 'Balanceo algebraico: ecuaciones del sistema', micro: 'mc-balanceo', gen: R => {
        const RX_ALG = ['ch4-c', 'c2h6-c', 'c3h8-c', 'c2h4-c', 'c2h2-c', 'ch3oh-c', 'c2h5oh-c', 'glucosa-c', 'nahco3-d', 'kclo3-d', 'al-hcl', 'na-h2o', 'fecl3-naoh', 'cuso4-naoh', 'h2so4-naoh', 'hno3-caoh2', 'h3po4-koh', 'hcl-mgoh2', 'hcl-aloh3', 'na2co3-hcl', 'cu-hno3d', 'cu-hno3c', 'mno2-hcl', 'fe2o3-co', 'nh3-o2', 'c-hno3', 'al-fe2o3', 'h2s-so2', 'fe-o2', 'al-o2'];
        const rx = R.pick(RX_ALG), s = sps(rx), L_ = 'abcdefgh'.split('');
        const elsRx = []; s.forEach(x => Object.keys(comp(x.id)).forEach(e => { if (!elsRx.includes(e)) elsRx.push(e); }));
        const cand = elsRx.filter(e => s.filter(x => comp(x.id)[e]).length >= 2);
        if (!cand.length) return null;
        const el = R.pick(cand);
        const lado = (l, f) => s.map((x, i) => [x, i]).filter(([x]) => x.lado === l && comp(x.id)[f.el || el]).map(([x, i]) => f(x, i)).join(' + ');
        const term = (x, i, e) => { const n = comp(x.id)[e]; return (n > 1 ? n : '') + L_[i]; };
        const ecu = (e, f) => '$\\ce{' + e + '}:\\ ' + s.map((x, i) => [x, i]).filter(([x]) => x.lado === 'r' && comp(x.id)[e]).map(([x, i]) => f(x, i, e)).join(' + ') + ' = ' + s.map((x, i) => [x, i]).filter(([x]) => x.lado === 'p' && comp(x.id)[e]).map(([x, i]) => f(x, i, e)).join(' + ') + '$';
        void lado;
        const ok = ecu(el, term);
        const wr = [{ t: ecu(el, (x, i) => L_[i]), mis: 'u4-algebra-subindice' }, { t: ecu(el, (x, i, e) => { const n = comp(x.id)[e]; return (n > 1 ? n + ' + ' : '') + L_[i]; }), mis: 'm-coef-igual-subindice' }];
        // un término del lado equivocado
        const ts = s.map((x, i) => [x, i]).filter(([x]) => comp(x.id)[el]);
        if (ts.length >= 3) { const mv = ts[ts.length - 1]; const izq = ts.filter(([x]) => x.lado === 'r').map(([x, i]) => term(x, i, el)).concat([term(mv[0], mv[1], el)]); const der = ts.filter(([x]) => x.lado === 'p' && x !== mv[0]).map(([x, i]) => term(x, i, el)); if (der.length) wr.push({ t: '$\\ce{' + el + '}:\\ ' + izq.join(' + ') + ' = ' + der.join(' + ') + '$', mis: 'u4-algebra-subindice' }); }
        elsRx.filter(e => e !== el).forEach(e => wr.push({ t: ecu(e, term).replace('\\ce{' + e + '}', '\\ce{' + el + '}'), mis: null }));
        const letras = s.map((x, i) => L_[i] + '\\,' + ce(x.id));
        const nR = s.filter(x => x.lado === 'r').length;
        const plantilla = '$' + letras.slice(0, nR).join(' + ') + ' \\longrightarrow ' + letras.slice(nR).join(' + ') + '$';
        const co = s.map(x => x.coef);
        return txtOpts(R, { kind: 'pasos', q: 'Para balancear por el método algebraico se escribe ' + plantilla + '. ¿Cuál es la ecuación que corresponde a la conservación de los átomos de ' + cd(el) + '?', ok, wr,
          especies: s.map(x => x.id), rx, key: 'alg|' + rx + '|' + el,
          sol: { qsol: true, idea: 'Para cada elemento: (subíndice × letra) sumado en los reactivos $=$ lo mismo en los productos.', pasos: [elsRx.map(e => ecu(e, term).slice(1, -1))], ecuacion: rx, ecOpc: { estados: false },
            res: s.map((x, i) => L_[i] + ' = ' + co[i]).join(',\\ ') } });
      } },
      // 10 · ¿qué error cometió? (dos niveles)
      { d: 2, kind: 'concepto', tipo: 'Diagnosticar un balanceo (dos niveles)', micro: 'mc-balanceo', gen: R => {
        const rx = R.pick(RX_O2.concat(['h2o-e'])), v = R.pick(['sub', 'o', 'nomin', 'unbal', 'ok']), e = ecEstudiante(rx, v);
        if (!e) return null;
        const wr = Object.keys(ERR_TXT).filter(x => x !== v).map(x => ({ t: ERR_TXT[x], mis: ERR_MIS[x] }));
        return K.tt(R, { q: 'Un estudiante escribió esta ecuación para la reacción ' + rxSin(rx) + ': ' + e + '. ¿Qué opinas?', ok: ERR_TXT[v], wr,
          why: { ok: ERR_WHY[v], wr: [{ t: 'Para balancear se puede cambiar cualquier número de las fórmulas.', mis: 'm-cambiar-subindices' }, { t: 'El coeficiente y el subíndice significan lo mismo.', mis: 'm-coef-igual-subindice' },
            { t: 'Basta que aparezcan los mismos elementos a cada lado, aunque no el mismo número de átomos.', mis: 'm-masa-desaparece' }] },
          especies: sps(rx).map(x => x.id).concat(v === 'o' ? ['O'] : v === 'sub' ? ['H2O2'] : []), rx, key: 'diag|' + rx + '|' + v,
          sol: { qsol: true, idea: 'Revisa en orden: ¿las fórmulas son las correctas?, ¿cada elemento tiene los mismos átomos a cada lado?, ¿los coeficientes son los mínimos?', ecuacion: rx, ecOpc: { estados: false }, res: '\\text{' + ERR_TXT[v].replace(/:.*/, '') + '}' } });
      } },
      // 11 · número de oxidación
      { d: 2, kind: 'problema', tipo: 'Número de oxidación de un elemento', micro: 'mc-oxidacion', gen: R => {
        const POOL = ['KMnO4', 'K2Cr2O7', 'H2SO4', 'HNO3', 'NH3', 'CH4', 'H2O2', 'Fe2O3', 'SO2', 'SO3', 'NO2', 'N2O5', 'KClO3', 'HClO4', 'NaClO', 'Cr2O7^2-', 'MnO4^-', 'SO4^2-', 'NO3^-', 'PO4^3-', 'ClO3^-', 'CO3^2-', 'NH4^+', 'Na2O2', 'CaH2', 'NaH', 'HNO2', 'H3PO4', 'Cl2O7', 'MnO2', 'PbO2', 'SnCl4', 'FeCl3', 'CuCl', 'Cu2O', 'N2H4', 'N2O', 'Cl2', 'O3', 'Fe', 'H2S', 'SO3^2-', 'NO2^-', 'CrO4^2-', 'K2CrO4'];
        const id = R.pick(POOL), ox = Q.ox(id), P = Q.parse(id), es = Object.keys(ox);
        const fijo = e => (e === 'O' && ox[e] === -2) || (e === 'H' && ox[e] === 1) || ['K', 'Na', 'Ca'].includes(e);
        const el = es.find(e => !fijo(e)) || es[0], v = ox[el], n = P.comp[el];
        const otros = es.filter(e => e !== el).reduce((a, e) => a + ox[e] * P.comp[e], 0);
        const dis = [{ v: -v, mis: 'e-redox-signo' }];
        if (P.carga) dis.push({ v: cl(-otros / n), mis: 'm-carga-vs-oxidacion' });
        const sinSub = cl(P.carga - es.filter(e => e !== el).reduce((a, e) => a + ox[e], 0));
        dis.push({ v: sinSub, mis: 'e-numero-oxidacion' });
        if (n > 1) dis.push({ v: cl(v * n), mis: 'e-numero-oxidacion' });
        dis.push({ v: P.carga || 0, mis: 'm-carga-vs-oxidacion' });
        [v + 1, v - 1, v + 2, v - 2].forEach(x => dis.push({ v: x, mis: null }));
        const vistos = new Set([v]); const dd = dis.filter(x => Number.isInteger(x.v) && Math.abs(x.v) <= 8 && !vistos.has(x.v) && vistos.add(x.v));
        return K.num(R, { q: '¿Cuál es el número de oxidación de ' + cd(el) + ' en ' + cd(id) + '?', ans: v, u: '', d: 0, f: x => oxs(x), dis: dd, noExtra: true,
          especies: [id], key: 'nox|' + id + '|' + el, verif: { f: 'ox', args: [id], res: { [el]: v } },
          sol: { qsol: true, idea: 'La suma de los números de oxidación (cada uno por su subíndice) es 0 en un compuesto neutro e igual a la carga en un ion.',
            pasos: [[es.map(e => (P.comp[e] > 1 ? P.comp[e] : '') + (e === el ? 'x' : '(' + oxs(ox[e]) + ')')).join(' + ') + ' = ' + (P.carga || 0), 'x = ' + oxs(v)]], res: '\\overset{' + oxs(v) + '}{\\ce{' + el + '}}\\ \\text{en } ' + ce(id) } });
      } },
      // 12 · agentes en redox sencillas (dos niveles)
      { d: 2, kind: 'concepto', tipo: 'Agente oxidante y reductor (dos niveles)', micro: 'mc-oxidacion', gen: R => {
        const rx = R.pick(RX_RED1), rd = Q.redox(rx), s = sps(rx), v = R.pick(['agenteOx', 'agenteRed', 'oxida', 'reduce']);
        const ok = v === 'agenteOx' || v === 'reduce' ? rd.agenteOx : rd.agenteRed, inv = v === 'agenteOx' || v === 'reduce' ? rd.agenteRed : rd.agenteOx;
        const PREG = { agenteOx: '¿qué sustancia actúa como agente oxidante?', agenteRed: '¿qué sustancia actúa como agente reductor?', oxida: '¿qué reactivo se oxida (contiene el elemento que pierde electrones)?', reduce: '¿qué reactivo se reduce (contiene el elemento que gana electrones)?' };
        const WOK = { agenteOx: 'Contiene el elemento que GANA electrones: su número de oxidación baja (se reduce) y así oxida a la otra sustancia.', agenteRed: 'Contiene el elemento que PIERDE electrones: su número de oxidación sube (se oxida) y así reduce a la otra sustancia.',
          oxida: 'Contiene el elemento cuyo número de oxidación SUBE: pierde electrones.', reduce: 'Contiene el elemento cuyo número de oxidación BAJA: gana electrones.' };
        const wr = s.filter(x => x.id !== ok).map(x => ({ t: cd(x.id), mis: x.id === inv ? 'e-agente-invertido' : null })).concat([{ t: (v === 'oxida' || v === 'reduce' ? 'Ninguno' : 'Ninguna') + ': no es una reacción redox.', mis: null }, { t: 'Las dos sustancias reactivas por igual.', mis: 'e-agente-invertido' }]);
        return K.tt(R, { q: 'En la reacción ' + rxT(rx) + ', ' + PREG[v], ok: cd(ok), wr,
          why: { ok: WOK[v], wr: [{ t: v === 'agenteOx' || v === 'reduce' ? 'Es la sustancia que pierde electrones.' : 'Es la sustancia que gana electrones.', mis: 'e-agente-invertido' },
            { t: v === 'agenteOx' || v === 'reduce' ? 'Contiene el elemento cuyo número de oxidación aumenta.' : 'Contiene el elemento cuyo número de oxidación disminuye.', mis: 'e-redox-signo' }, { t: 'Es siempre la sustancia que contiene oxígeno.', mis: null }] },
          fig: figRedox(rx), especies: s.map(x => x.id), rx, key: 'ag|' + rx + '|' + v,
          sol: { qsol: true, idea: 'Asigna números de oxidación: el que sube se oxida (agente reductor); el que baja se reduce (agente oxidante).', ecuacion: rx, tablaVerif: false, pasos: [redoxRen(rd)],
            res: '\\text{agente oxidante: } ' + ce(rd.agenteOx) + ';\\ \\text{agente reductor: } ' + ce(rd.agenteRed) } });
      } },
      // 13 · gráfica: tipo de reacción desde el diagrama
      { d: 2, kind: 'grafica', tipo: 'Tipo de reacción desde un diagrama de partículas', gen: R => {
        const rx = R.pick(['h2-cl2', 'h2o-e', 'h2o2-d', 'hgo-d', 'na-cl2', 'cl2-kbr', 'ch4-c', 'c2h4-c', 'c2h2-c', 'al-cl2', 'cao-h2o', 'zn-hcl', 'mg-hcl', 'agno3-nacl', 'hcl-naoh', 'kclo3-d', 'n2-h2', 'fe-cuso4']);
        const t = tipoDe(rx), ex = excl(rx), k = R.int(1, 2), s = sps(rx);
        if (Math.max(...s.map(x => x.coef)) * k > 10) return null;
        const antes = {}, despues = {}; s.forEach(x => { (x.lado === 'r' ? antes : despues)[x.id] = x.coef * k; });
        return K.rep(R, { q: 'El diagrama muestra las partículas antes y después de una reacción (mira la leyenda de colores). ¿De qué tipo de reacción se trata?', ok: TNOM[t],
          wr: TIPOS.filter(x => x !== t && !ex.includes(x)).map(x => ({ t: TNOM[x], mis: 'u4-tipo-reaccion' })), fig: { kind: 'reaccionParticulas', rx, antes, despues },
          especies: s.map(x => x.id), rx, key: 'figtipo|' + rx + '|' + k,
          sol: { qsol: true, idea: TDEF[t], ecuacion: rx, tablaVerif: false, res: '\\text{' + TNOM[t] + '}' } });
      } },
      // 14 · electrones transferidos
      { d: 3, kind: 'pasos', tipo: 'Electrones transferidos en una reacción redox', micro: 'mc-oxidacion', gen: R => {
        const rx = R.pick(RX_CNO.concat(['na-cl2', 'mg-o2', 'zn-cuso4', 'fe-cuso4', 'h2-o2', 'ca-o2', 'na-h2o', 'cl2-kbr'])), rd = Q.redox(rx), s = sps(rx);
        const e = rd.e, ox = rd.oxida, rdd = rd.reduce;
        const dis = [{ v: ox.ePorAtomo, mis: 'u4-electrones-por-atomo' }, { v: rdd.ePorAtomo, mis: 'u4-electrones-por-atomo' }, { v: 2 * e, mis: null }, { v: cl(e / 2), mis: null }, { v: ox.ePorAtomo * coef(rx, ox.sp), mis: 'u4-electrones-por-atomo' }, { v: e + 1, mis: null }];
        const c14 = R.int(0, 1);
        return num(R, { kind: 'pasos', q: 'En la reacción balanceada ' + rxT(rx, { estados: false }) + (c14 ? ', ¿cuántos electrones en total gana la especie que se reduce (y pierde la que se oxida)?' : ', ¿cuántos electrones en total pierde la especie que se oxida (y gana la que se reduce)?'), ans: e, u: '', d: 0, dis,
          especies: s.map(x => x.id), rx, key: 'elec|' + rx + '|' + c14, verif: { f: 'redox', args: [rx], res: { e } },
          sol: { qsol: true, idea: 'Electrones $=$ (cambio del número de oxidación por átomo) $\\times$ (número de átomos que cambian según coeficientes y subíndices).', ecuacion: rx, tablaVerif: false,
            pasos: [redoxRen(rd), ['e^{-}\\ \\text{transferidos} = ' + e]], res: e + '\\ e^{-}', verif: 'Electrones perdidos $=$ electrones ganados $= ' + e + '$ ✓' } });
      } },
      // 15 · balanceo por cambio del número de oxidación
      { d: 3, kind: 'pasos', tipo: 'Balanceo por cambio del número de oxidación', micro: 'mc-oxidacion', gen: R => {
        const rx = R.pick(RX_CNO), rd = Q.redox(rx), s = sps(rx), x = R.pick(s.filter(y => y.coef > 1)), c = x.coef;
        const subMax = Math.max(...Object.values(comp(x.id)));
        const dis = [{ v: rd.oxida.ePorAtomo, mis: 'u4-electrones-por-atomo' }, { v: rd.reduce.ePorAtomo, mis: 'u4-electrones-por-atomo' }, { v: 2 * c, mis: 'u4-coef-no-minimos' }, { v: subMax, mis: 'm-coef-igual-subindice' }].concat(s.filter(y => y.id !== x.id).map(y => ({ v: y.coef, mis: null }))).concat([{ v: c + 1, mis: null }, { v: c - 1, mis: null }]);
        return num(R, { kind: 'pasos', q: 'Balancea por el método del cambio del número de oxidación: ' + rxSin(rx) + '. Con los enteros más pequeños, ¿qué coeficiente lleva ' + cd(x.id) + '?', ans: c, u: '', d: 0, dis,
          especies: s.map(y => y.id), rx, key: 'cno|' + rx + '|' + x.id, verif: { f: 'coefRx', args: [rx], res: s.map(y => y.coef) },
          sol: { qsol: true, idea: '1) Números de oxidación; 2) electrones perdidos y ganados; 3) multiplicar para igualarlos; 4) terminar por tanteo ($\\ce{H}$ y $\\ce{O}$ al final).',
            pasos: [redoxRen(rd), ['\\text{electrones igualados: } ' + rd.e + '\\,e^{-}']], ecuacion: rx, ecOpc: { estados: false }, res: '\\text{coeficiente de } ' + ce(x.id) + ' = ' + c } });
      } },
      // 16 · agentes en redox complejas (dos niveles)
      { d: 3, kind: 'concepto', tipo: 'Agentes en reacciones redox complejas (dos niveles)', micro: 'mc-oxidacion', gen: R => {
        const rx = R.pick(RX_RED2), rd = Q.redox(rx), s = sps(rx), v = R.pick(['agenteOx', 'agenteRed']), mismo = rd.agenteOx === rd.agenteRed;
        const AMB = 'La misma sustancia actúa a la vez como agente oxidante y como agente reductor.';
        const okSp = v === 'agenteOx' ? rd.agenteOx : rd.agenteRed, inv = v === 'agenteOx' ? rd.agenteRed : rd.agenteOx;
        const ok = mismo ? AMB : cd(okSp);
        const wr = s.filter(x => mismo || x.id !== okSp).map(x => ({ t: cd(x.id), mis: !mismo && x.id === inv ? 'e-agente-invertido' : null })).concat(mismo ? [] : [{ t: AMB, mis: null }]).concat([{ t: 'Ninguna: no es una reacción redox.', mis: null }]);
        return K.tt(R, { q: 'En la reacción ' + rxT(rx, { estados: false }) + ', ¿cuál es el agente ' + (v === 'agenteOx' ? 'oxidante' : 'reductor') + '?', ok, wr,
          why: { ok: v === 'agenteOx' ? 'El agente oxidante contiene el elemento que se reduce: su número de oxidación baja porque gana electrones.' : 'El agente reductor contiene el elemento que se oxida: su número de oxidación sube porque pierde electrones.',
            wr: [{ t: v === 'agenteOx' ? 'El agente oxidante es el que se oxida.' : 'El agente reductor es el que se reduce.', mis: 'e-agente-invertido' }, { t: 'Ganar electrones hace subir el número de oxidación.', mis: 'e-redox-signo' },
              { t: 'El agente oxidante es siempre el oxígeno o la sustancia que lo contiene.', mis: null }] },
          fig: figRedox(rx), especies: s.map(x => x.id), rx, key: 'ag2|' + rx + '|' + v,
          sol: { qsol: true, idea: 'Busca los elementos que cambian de número de oxidación y en qué sustancia están ANTES de reaccionar.', ecuacion: rx, tablaVerif: false, pasos: [redoxRen(rd)],
            res: mismo ? ce(okSp) + '\\ \\text{es oxidante y reductor}' : '\\text{agente ' + (v === 'agenteOx' ? 'oxidante' : 'reductor') + ': } ' + ce(okSp) } });
      } },
      // 17 · gráfica: diagrama con sobrante → ecuación
      { d: 3, kind: 'grafica', tipo: 'Ecuación desde un diagrama con reactivo sobrante', micro: 'mc-balanceo', gen: R => {
        const rx = R.pick(['h2-o2', 'h2-cl2', 'co-c', 'ch4-c', 'c-o2', 's-o2', 'mg-o2', 'na-cl2', 'c2h4-c']), s = sps(rx), k = R.int(1, 2), r2 = s.filter(x => x.lado === 'r'), sob = R.pick(r2), L0 = R.int(1, 3);
        const antes = {}, despues = {}; s.forEach(x => { (x.lado === 'r' ? antes : despues)[x.id] = x.coef * k; }); antes[sob.id] += L0; despues[sob.id] = L0;
        if (Object.values(antes).some(v => v > 12)) return null;
        const co = s.map(x => x.coef), nR = r2.length;
        const dibu = s.map(x => (x.lado === 'r' ? antes[x.id] : despues[x.id]));
        const wr = [{ t: '$' + eqTex(r2.map(x => [antes[x.id], x.id]), s.filter(x => x.lado === 'p').map(x => [despues[x.id], x.id]).concat([[L0, sob.id]])) + '$', mis: 'u4-ecuacion-sobrante' },
          { t: rxC(rx, dibu), mis: 'm-masa-desaparece' }, { t: rxC(rx, co.map(c => c * 2)), mis: 'u4-coef-no-minimos' }];
        const eo = ecEstudiante(rx, 'o'); if (eo) wr.push({ t: eo, mis: 'e-o-vs-o2' });
        co.forEach((c, i) => { const a = co.slice(); a[i] = c + 1; if (!Q.balanceada(r2.map(x => x.id), s.slice(nR).map(x => x.id), a)) wr.push({ t: rxC(rx, a), mis: null }); });
        return K.rep(R, { q: 'El diagrama muestra una mezcla antes y después de reaccionar (los círculos punteados marcan lo que sobró). ¿Qué ecuación balanceada representa la reacción?',
          ok: rxC(rx), wr, fig: { kind: 'reaccionParticulas', rx, antes, despues }, especies: s.map(x => x.id), rx, key: 'figsob|' + rx + '|' + k + '|' + sob.id + '|' + L0,
          sol: { qsol: true, idea: 'La ecuación cuenta solo lo que reaccionó: resta el sobrante y simplifica.', pasos: [['\\text{reaccionan: } ' + r2.map(x => (x.coef * k) + '\\,' + ce(x.id)).join(' + ') + ',\\ \\text{sobran } ' + L0 + '\\,' + ce(sob.id)]],
            ecuacion: rx, ecOpc: { estados: false }, res: Q.rxTex(rx, { estados: false, cond: false }) } });
      } },
      // 18 · ACT ion-electrón: electrones de una semirreacción
      { d: 3, kind: 'problema', tipo: 'Semirreacciones: electrones para balancear la carga', act: 'balanceoIonElectron', micro: 'mc-oxidacion', gen: R => {
        const SEMI = [['MnO4^- + 8H^+', 'Mn^2+ + 4H2O', 5, 7, 2, 'izq'], ['Cr2O7^2- + 14H^+', '2Cr^3+ + 7H2O', 6, 6, 3, 'izq'], ['NO3^- + 4H^+', 'NO + 2H2O', 3, 5, 3, 'izq'], ['NO3^- + 2H^+', 'NO2 + H2O', 1, 5, 1, 'izq'],
          ['Cu', 'Cu^2+', 2, 2, 2, 'der'], ['Fe^2+', 'Fe^3+', 1, 3, 1, 'der'], ['2Cl^-', 'Cl2', 2, 1, 1, 'der'], ['MnO2 + 4H^+', 'Mn^2+ + 2H2O', 2, 4, 2, 'izq'], ['Zn', 'Zn^2+', 2, 2, 2, 'der'], ['Ag^+', 'Ag', 1, 1, 1, 'izq'],
          ['Al', 'Al^3+', 3, 3, 3, 'der'], ['ClO3^- + 6H^+', 'Cl^- + 3H2O', 6, 5, 6, 'izq'], ['SO4^2- + 4H^+', 'SO2 + 2H2O', 2, 6, 2, 'izq'], ['H2O2 + 2H^+', '2H2O', 2, 1, 1, 'izq'], ['O2 + 4H^+', '2H2O', 4, 2, 2, 'izq']];
        const [iz, de, e, oxn, porAt, lado] = R.pick(SEMI), c = R.int(0, 2);
        const dis = [{ v: porAt, mis: 'u4-electrones-por-atomo' }, { v: oxn, mis: 'e-numero-oxidacion' }, { v: e + 1, mis: null }, { v: 2 * e, mis: null }, { v: e + 2, mis: null }];
        return num(R, { q: ['En medio ácido, la semirreacción ', 'Para el método del ion-electrón se escribe la semirreacción ', 'Completa la semirreacción '][c] + '$\\ce{' + iz + ' -> ' + de + '}$ tiene los átomos balanceados. ¿Cuántos electrones hay que agregar' + ' (del lado que corresponda) para balancear la carga?',
          ans: e, u: '', d: 0, dis, especies: [], key: 'semi|' + iz + '|' + c,
          sol: { qsol: true, idea: 'Los electrones se agregan del lado con más carga positiva hasta igualar la carga total de los dos lados.', pasos: [['\\text{electrones: } ' + e + '\\ \\text{del lado ' + (lado === 'izq' ? 'izquierdo (reducción)' : 'derecho (oxidación)') + '}']],
            res: '\\ce{' + (lado === 'izq' ? iz + ' + ' + e + 'e^- -> ' + de : iz + ' -> ' + de + ' + ' + e + 'e^-') + '}' } });
      } }
    ]
  };

  // ======================================================================================
  // qu44 · Cálculos estequiométricos: mol-mol, masa-masa, partículas, limitante, rendimiento y pureza
  // ======================================================================================
  K.mis({
    'u4-suma-masas': { tipo: 'procedimiento', tema: 'qu44', micro: 'mc-relacion-molar', t: 'Suponer que toda la masa mezclada se convierte en producto, aunque sobre un reactivo.',
      exp: tx`Con un reactivo en exceso, una parte de la mezcla no reacciona. La masa de producto sale del limitante; la conservación de la masa se cumple contando también el sobrante: masa inicial $=$ productos $+$ sobrante. Por ejemplo, con $4{,}0\un{g}$ de $\ce{H2}$ y $16\un{g}$ de $\ce{O2}$ se forman $18\un{g}$ de agua (no $20$) y sobran $2{,}0\un{g}$ de $\ce{H2}$.` }
  });
  const RX_EST = ['h2-o2', 'mg-o2', 'fe-o2', 'al-o2', 'ca-o2', 'c-o2', 's-o2', 'h2-cl2', 'al-cl2', 'na-cl2', 'cao-h2o', 'na2o-h2o', 'so3-h2o', 'caco3-d', 'mgco3-d', 'kclo3-d', 'h2o2-d', 'hgo-d', 'h2o-e',
    'nahco3-d', 'zn-hcl', 'mg-hcl', 'al-hcl', 'fe-cuso4', 'zn-cuso4', 'cu-agno3', 'na-h2o', 'al-fe2o3', 'agno3-nacl', 'bacl2-na2so4', 'cacl2-na2co3', 'na2co3-hcl', 'fecl3-naoh', 'cuso4-naoh',
    'hcl-naoh', 'h2so4-naoh', 'hno3-caoh2', 'hcl-mgoh2', 'ch4-c', 'c2h6-c', 'c3h8-c', 'c2h4-c', 'c2h2-c', 'ch3oh-c', 'c2h5oh-c', 'glucosa-c', 'co-c', 'fe2o3-co'];
  const RX_LIM = RX_EST.filter(rx => Q.rx(rx).r.length === 2);
  // Los recuadros de partículas son de un solo estado: solo reacciones con todos los reactivos gaseosos (no C, S, Mg ni Na, que son sólidos).
  const RX_FIG2 = ['h2-o2', 'h2-cl2', 'co-c', 'ch4-c', 'c2h2-c', 'c2h6-c', 'c3h8-c', 'c2h4-c'].filter(rx => Q.rx(rx).r.every(x => x[1] === 'g'));
  const RX_PUR = ['caco3-d', 'mgco3-d', 'kclo3-d', 'hgo-d', 'nahco3-d', 'zn-hcl', 'mg-hcl', 'fe-cuso4', 'zn-cuso4', 'al-hcl', 'fe2o3-co', 'h2o2-d', 'c-o2', 's-o2'];
  const NICE2 = [0.1, 0.2, 0.25, 0.4, 0.5, 1, 1.5, 2, 2.5, 3, 4, 5];
  // Par (de, a) de una reacción y moles «bonitos» que dan masas limpias. o.de / o.a: 'r' | 'p' | null
  function par(R, rx, o) {
    o = o || {};
    const s = sps(rx), lD = s.filter(x => !o.de || x.lado === o.de), de = R.pick(lD), lA = s.filter(x => x.id !== de.id && (!o.a || x.lado === o.a));
    if (!lA.length) return null;
    const a = R.pick(lA);
    for (let k = 0; k < 6; k++) {
      const nA = R.pick(NICE2), nD = cl(nA * de.coef / a.coef), mD = cl(nD * MM(de.id)), mA = cl(nA * MM(a.id));
      if (limpio(nD, 3) && limpio(mD) && limpio(mA) && mD < 1000 && mA < 1000) return { de: de.id, a: a.id, cD: de.coef, cA: a.coef, nD, nA, mD, mA };
    }
    return null;
  }
  // Mezcla con limitante. Devuelve moles, masas y el producto elegido.
  function mezcla(R, rx, o) {
    o = o || {};
    const s = sps(rx), r = s.filter(x => x.lado === 'r'), p = s.filter(x => x.lado === 'p');
    for (let k = 0; k < 10; k++) {
      const xi = R.pick([0.1, 0.2, 0.25, 0.5, 1, 1.5, 2]), iL = R.int(0, 1), L_ = r[iL], O_ = r[1 - iL], extra = cl(R.pick([0.1, 0.2, 0.25, 0.5, 1]) * O_.coef * (o.grande ? 2 : 1));
      const nL = cl(L_.coef * xi), nO = cl(O_.coef * xi + extra), mL = cl(nL * MM(L_.id)), mO = cl(nO * MM(O_.id)), P = R.pick(p), nP = cl(P.coef * xi), mP = cl(nP * MM(P.id));
      if (![mL, mO, mP].every(x => limpio(x)) || !limpio(nO, 3) || mL > 1000 || mO > 1000) continue;
      if (o.pesado && k < 8 && mL <= mO) continue;           // concepción 7: que el limitante NO sea el de menor masa
      return { xi, L: L_.id, O: O_.id, cL: L_.coef, cO: O_.coef, nL, nO, mL, mO, P: P.id, cP: P.coef, nP, mP, extra, mExtra: cl(extra * MM(O_.id)), mol0: { [L_.id]: nL, [O_.id]: nO } };
    }
    return null;
  }
  const cadMM = (rx, de, a, mD, mA, t) => ({ t, ini: { v: mD, u: 'g', sp: de }, factores: [fMol(de), fRel(rx, a, de), fMasa(a)], fin: { v: mA, u: 'g', sp: a } });
  const disMasaMasa = (rx, p) => {
    const out = [{ v: cl(p.nD * p.cD / p.cA * MM(p.a)), mis: 'e-relacion-invertida' }, { v: cl(p.nD * MM(p.a)), mis: 'e-olvida-coef' }, { v: cl(p.mD * p.cA / p.cD), mis: 'e-relacion-masas' }];
    if (p.a === 'O2') out.push({ v: cl(p.mA / 2), mis: 'e-o-vs-o2' });
    if (p.de === 'O2') out.push({ v: cl(p.mA * 2), mis: 'e-o-vs-o2' });
    if (Msin(p.a) !== MM(p.a)) out.push({ v: cl(p.nA * Msin(p.a)), mis: 'e-masa-molar-subindice' });
    out.push({ v: p.mD, mis: 'e-relacion-masas' });
    return out;
  };
  const fPct = x => Q.n(x, nd(x) === 0 ? 0 : 1) + '\\,\\%';
  const PUR = [50, 60, 75, 80, 90, 40];
  // «¿qué masa de A …?»: el sujeto es «masa» (singular).
  const fraseMasa = (rx, a, de) => {
    const la = sps(rx).find(x => x.id === a).lado, ld = sps(rx).find(x => x.id === de).lado;
    return la === 'r' ? (ld === 'r' ? 'reacciona con' : 'reacciona para formar') : (ld === 'r' ? 'se forma cuando reaccionan' : 'se forma junto con');
  };
  const verbo = (rx, id) => (sps(rx).find(x => x.id === id).lado === 'r' ? 'reaccionan' : 'se forman');

  const teo44 = K.teo({
    intro: tx`<p>La <b>estequiometría</b> responde preguntas de cantidades: ¿cuánto producto se obtiene?, ¿cuánto reactivo se necesita?, ¿cuál se acaba primero?, ¿cuánto se pierde en el proceso? Todo se resuelve con la misma herramienta: la ecuación balanceada, cuyos coeficientes son la «receta» en moles, y las conversiones de la clase 4.1.</p>`,
    ideas: [
      { t: 'Los coeficientes son una receta en moles',
        macro: tx`Una receta dice «2 tazas de harina por cada huevo». La ecuación $\ce{N2 + 3H2 -> 2NH3}$ dice: por cada mol de nitrógeno se necesitan 3 de hidrógeno y se forman 2 de amoníaco. Duplicar la receta duplica todo.`,
        submicro: tx`Cada vez que la reacción ocurre «una vez», 1 molécula de $\ce{N2}$ y 3 de $\ce{H2}$ forman 2 de $\ce{NH3}$. Como un mol es un número fijo de moléculas, la misma proporción vale en moles. NO vale en gramos: cada sustancia tiene distinta masa molar.`,
        simbolico: tx`Relación molar (lo que buscas arriba, lo que tienes abajo): $\htmlClass{qrel}{\dfrac{2\ \mathrm{mol}\,\ce{NH3}}{3\ \mathrm{mol}\,\ce{H2}}}$. Con $6\ \mathrm{mol}$ de $\ce{H2}$: $6 \times \dfrac{2}{3} = 4\ \mathrm{mol}$ de $\ce{NH3}$. Errores típicos: invertir el factor ($9\ \mathrm{mol}$), olvidar los coeficientes ($6\ \mathrm{mol}$) o usarlos como gramos.` },
      { t: 'Masa-masa: el camino por los moles',
        macro: tx`En el laboratorio se pesan gramos. Para saber cuántos gramos de producto dará una masa de reactivo, hay que «traducir» a moles, usar la receta y volver a gramos.`,
        submicro: tx`Gramos de A → moles de A (÷ $M_A$) → moles de B (relación molar) → gramos de B (× $M_B$). La relación molar es el único paso que conecta dos sustancias distintas.`,
        simbolico: tx`¿Qué masa de agua forman $8{,}0\ \mathrm{g}$ de $\ce{H2}$ en $\ce{2H2 + O2 -> 2H2O}$? $$${Q.cadena({ v: 8, sig: 2, u: 'g', sp: 'H2' }, [fMol('H2'), fRel('h2-o2', 'H2O', 'H2'), fMasa('H2O')], { v: 72, u: 'g', sp: 'H2O' })}$$ Las unidades tachadas se cancelan; la relación molar va resaltada.` },
      { t: 'Masa y partículas',
        macro: tx`A veces la pregunta no es por gramos sino por cuántas moléculas o átomos se forman.`,
        submicro: tx`El camino es el mismo hasta los moles de la sustancia buscada; al final se multiplica por $N_A$ (y por el subíndice si piden átomos).`,
        simbolico: tx`$9{,}0\ \mathrm{g}$ de $\ce{H2O}$ que se forman son $0{,}50\ \mathrm{mol}$, es decir $0{,}50 \times 6{,}02 \times 10^{23} = 3{,}01 \times 10^{23}$ moléculas.` },
      { t: 'Reactivo limitante y reactivo en exceso',
        macro: tx`Cada sánduche lleva 2 panes y 1 rebanada de queso. Con 10 panes y 3 rebanadas salen 3 sánduches y sobran 4 panes. El queso es el «limitante»: se acaba primero y fija cuánto se produce.`,
        submicro: tx`En el dibujo hay 4 moléculas de $\ce{H2}$ y solo 1 de $\ce{O2}$. Cada $\ce{O2}$ reacciona con 2 $\ce{H2}$: se forman 2 $\ce{H2O}$ y sobran 2 $\ce{H2}$ (círculos punteados). El limitante es el $\ce{O2}$, aunque haya MÁS gramos de él que de $\ce{H2}$: lo que cuenta son las partículas (moles) y la proporción de la ecuación, no la masa.`,
        simbolico: tx`Se divide los moles de cada reactivo entre su coeficiente; el menor cociente es el limitante. Con $4{,}0\ \mathrm{g}$ de $\ce{H2}$ ($2{,}0\ \mathrm{mol}$) y $16\ \mathrm{g}$ de $\ce{O2}$ ($0{,}50\ \mathrm{mol}$): $\dfrac{2{,}0}{2} = 1{,}0$ y $\dfrac{0{,}50}{1} = 0{,}50$: limita el $\ce{O2}$. Tabla Inicial / Cambio / Final (mol): $$${Q.icfTex('h2-o2', Q.limitante('h2-o2', { H2: 2, O2: 0.5 }))}$$`,
        fig: { kind: 'reaccionParticulas', rx: 'h2-o2', antes: { H2: 4, O2: 1 }, despues: { H2O: 2, H2: 2 } } },
      { t: 'Rendimiento teórico, real y porcentual',
        macro: tx`En la práctica nunca se recoge todo el producto: parte queda en las paredes, hay reacciones secundarias o la reacción no se completa.`,
        submicro: tx`El rendimiento TEÓRICO es lo que permite el limitante si todas sus partículas reaccionan y todo se recoge. El REAL es lo que se obtiene y se pesa. El real no puede superar al teórico; si «lo supera», el producto está húmedo o impuro.`,
        simbolico: tx`$\text{rendimiento} = \dfrac{m_{\text{real}}}{m_{\text{teórica}}} \times 100\,\%$. Con $18\ \mathrm{g}$ teóricos de agua y $13{,}5\ \mathrm{g}$ reales: $\dfrac{13{,}5}{18} \times 100 = 75\,\%$. Al revés, $m_{\text{real}} = m_{\text{teórica}} \times \dfrac{\%}{100}$.` },
      { t: 'Pureza de los reactivos',
        macro: tx`La piedra caliza no es carbonato de calcio puro: tiene arena y otras impurezas que no reaccionan. Una muestra de $200\ \mathrm{g}$ al $80\,\%$ solo tiene $160\ \mathrm{g}$ del reactivo.`,
        submicro: tx`Solo las partículas del reactivo puro participan en la reacción; las impurezas pasan sin cambiar.`,
        simbolico: tx`$m_{\text{puro}} = m_{\text{muestra}} \times \dfrac{\%\ \text{pureza}}{100}$, y SOLO esa masa se pasa a moles. Ejemplo: $250\ \mathrm{g}$ de caliza al $80\,\%$: $200\ \mathrm{g}$ de $\ce{CaCO3}$, $2{,}0\ \mathrm{mol}$, que forman $2{,}0\ \mathrm{mol}$ de $\ce{CO2}$ ($88\ \mathrm{g}$).` }
    ],
    regla: tx`gramos A $\xrightarrow{\div M_A}$ mol A $\xrightarrow{\text{relación molar}}$ mol B $\xrightarrow{\times M_B}$ gramos B · limitante: menor $\dfrac{n}{\text{coeficiente}}$ · rendimiento $= \dfrac{\text{real}}{\text{teórico}} \times 100$`,
    si: [tx`Siempre con la ecuación BALANCEADA.`, tx`Si te dan cantidades de dos reactivos, busca primero el limitante.`],
    no: [tx`No uses los coeficientes como gramos ni compares gramos para elegir el limitante.`, tx`No uses la masa de una muestra impura como si fuera reactivo puro.`],
    porque: tx`La ecuación balanceada es una proporción entre partículas. Los moles cuentan partículas; los gramos no (cada partícula pesa distinto). Por eso el camino siempre pasa por los moles. Al final, la conservación de la masa sirve de control: reactivos iniciales $=$ productos $+$ sobrantes.`,
    convenciones: [tx`La relación molar se resalta con color en las cadenas de factores.`, tx`Tabla Inicial / Cambio / Final en moles, bajo la ecuación.`, tx`Resultados con las cifras significativas de los datos; masas atómicas dadas en el enunciado.`]
  });

  // Ejemplo de referencia de la especificación §8.4 (estático).
  const ejH2O2 = { static: {
    q: '¿Qué masa de agua se forma al hacer reaccionar $4{,}0\\ \\mathrm{g}$ de ' + cd('H2') + ' con $16\\ \\mathrm{g}$ de ' + cd('O2') + '? ¿Qué reactivo sobra y cuánto?',
    conv: Q.masasTxt(['H', 'O']),
    sol: { qsol: true, idea: 'Hay cantidades de DOS reactivos: primero se busca el limitante comparando moles entre coeficientes.',
      datos: ['m(' + ce('H2') + ') = 4{,}0\\ \\mathrm{g}', 'm(' + ce('O2') + ') = 16\\ \\mathrm{g}'], piden: 'La masa de agua que se forma y el reactivo que sobra.',
      ecuacion: 'h2-o2', masasMolares: ['H2', 'O2', 'H2O'],
      cadenas: [{ t: 'Moles de cada reactivo:', ini: { v: 4, sig: 2, u: 'g', sp: 'H2' }, factores: [fMol('H2')], fin: { v: 2, sig: 2, u: 'mol', sp: 'H2' } },
        { ini: { v: 16, u: 'g', sp: 'O2' }, factores: [fMol('O2')], fin: { v: 0.5, sig: 2, u: 'mol', sp: 'O2' } },
        { t: 'Con el limitante ($\\ce{O2}$) se calcula el agua:', ini: { v: 0.5, sig: 2, u: 'mol', sp: 'O2' }, factores: [fRel('h2-o2', 'H2O', 'O2'), fMasa('H2O')], fin: { v: 18, u: 'g', sp: 'H2O' } }],
      icf: { rx: 'h2-o2', mol0: { H2: 2, O2: 0.5 }, sig: 2, antesDe: 2 },
      fig: { kind: 'reaccionParticulas', rx: 'h2-o2', antes: { H2: 4, O2: 1 }, despues: { H2O: 2, H2: 2 } },
      res: 'm(' + ce('H2O') + ') = 18\\ \\mathrm{g};\\ \\text{sobran } 1{,}0\\ \\mathrm{mol} = 2{,}0\\ \\mathrm{g}\\ \\text{de } ' + ce('H2'),
      verif: Q.verifMasaTxt('h2-o2', { H2: 2, O2: 0.5 }, { sig: 2 }) + ' (el diagrama, con 4 $\\ce{H2}$ y 1 $\\ce{O2}$, muestra la misma proporción: 2 $\\ce{H2O}$ y 2 $\\ce{H2}$ sobrantes).' },
    fig: { kind: 'reaccionParticulas', rx: 'h2-o2', antes: { H2: 4, O2: 1 }, despues: { H2O: 2, H2: 2 } } } };

  C.qu44 = {
    objetivo: [
      'Usar los coeficientes de una ecuación balanceada como relación molar.',
      'Resolver problemas mol-mol, masa-masa y masa-partículas con factores de conversión en cadena.',
      'Identificar el reactivo limitante y el reactivo en exceso, y calcular el producto y el sobrante (tabla Inicial / Cambio / Final).',
      'Calcular rendimiento teórico, real y porcentual, y trabajar con reactivos impuros.'
    ],
    teoria: teo44,
    ej: [ejH2O2, [4, 3], [11, 5]],
    errores: [
      tx`Invertir la relación molar: lo que buscas va arriba y lo que tienes, abajo.`,
      tx`Usar los coeficientes como gramos: $\ce{2H2 + O2 -> 2H2O}$ no significa «2 g con 1 g».`,
      tx`Olvidar los coeficientes y suponer una proporción $1:1$.`,
      tx`Usar $16\ \mathrm{g/mol}$ para el $\ce{O2}$: su masa molar es $32\ \mathrm{g/mol}$.`,
      tx`Elegir el limitante por tener menos gramos: hay que comparar moles divididos entre coeficientes.`,
      tx`Calcular el producto con el reactivo en exceso, o dar como sobrante la cantidad inicial.`,
      tx`Invertir el rendimiento (teórico entre real) o usar la masa del reactivo como referencia.`,
      tx`Usar toda la masa de una muestra impura como si fuera reactivo puro.`
    ],
    preguntas: [
      // 1 · mol-mol
      { d: 1, kind: 'problema', tipo: 'Relación mol-mol', micro: 'mc-relacion-molar', gen: R => {
        const rx = R.pick(RX_EST), p = par(R, rx);
        if (!p) return null;
        const dis = [{ v: cl(p.nD * p.cD / p.cA), mis: 'e-relacion-invertida' }, { v: p.nD, mis: 'e-olvida-coef' }, { v: cl(p.nD * MM(p.de) / MM(p.a)), mis: 'e-relacion-masas' }];
        if (p.a === 'O2') dis.push({ v: cl(2 * p.nA), mis: 'e-o-vs-o2' });
        dis.push({ v: cl(p.nA * 2), mis: null }, { v: cl(p.nA / 2), mis: null });
        return num(R, { q: 'Según ' + rxT(rx) + ', ¿cuántos moles de ' + cd(p.a) + ' ' + verbo(rx, p.a) + ' cuando ' + verbo(rx, p.de) + ' ' + $G(p.nD, 'mol') + ' de ' + cd(p.de) + '?', ans: p.nA, u: 'mol', dis,
          especies: sps(rx).map(x => x.id), rx, key: 'molmol|' + rx + '|' + p.de + '|' + p.a + '|' + p.nD, verif: { f: 'masaMasa', args: [rx, p.de, p.mD, p.a], res: p.mA },
          sol: { qsol: true, idea: 'Los coeficientes son la relación en moles: lo que buscas arriba, lo que tienes abajo.', ecuacion: rx, tablaVerif: false,
            cadenas: [{ ini: { v: p.nD, u: 'mol', sp: p.de }, factores: [fRel(rx, p.a, p.de)], fin: { v: p.nA, u: 'mol', sp: p.a } }], res: 'n(' + ce(p.a) + ') = ' + G(p.nA, 'mol') } });
      } },
      // 2 · qué significa un coeficiente (dos niveles)
      { d: 1, kind: 'concepto', tipo: 'Qué significan los coeficientes (dos niveles)', micro: 'mc-relacion-molar', gen: R => {
        const rx = R.pick(RX_EST), s = sps(rx), x = R.pick(s.filter(y => y.coef > 1));
        if (!x) return null;
        const c = x.coef;
        return K.tt(R, { q: 'En la ecuación ' + rxT(rx) + ', ¿qué indica el ' + c + ' escrito delante de ' + cd(x.id) + '?',
          ok: 'Que por cada vez que ocurre la reacción tal como está escrita participan ' + c + ' ' + plPart(x.id) + ' (o ' + c + ' moles) de ' + cd(x.id) + '.',
          wr: [{ t: 'Que participan ' + c + ' gramos de ' + cd(x.id) + '.', mis: 'e-relacion-masas' }, { t: 'Que cada unidad de ' + cd(x.id) + ' tiene ' + c + ' átomos.', mis: 'm-coef-igual-subindice' },
            { t: 'Que ' + cd(x.id) + ' pesa ' + c + ' veces más que las demás sustancias.', mis: 'e-relacion-masas' }, { t: 'Que la reacción ocurre ' + c + ' veces más rápido.', mis: null }],
          why: { ok: 'Los coeficientes son proporciones de partículas y, por tanto, de moles; las masas se obtienen después multiplicando por cada masa molar.',
            wr: [{ t: 'Los coeficientes indican los gramos de cada sustancia.', mis: 'e-relacion-masas' }, { t: 'El coeficiente y el subíndice indican lo mismo.', mis: 'm-coef-igual-subindice' },
              { t: 'Los coeficientes se ajustan para que coincidan las masas de cada lado.', mis: 'm-cambiar-subindices' }] },
          especies: s.map(y => y.id), rx, key: 'coefsig|' + rx + '|' + x.id,
          sol: { qsol: true, idea: 'Coeficiente: número de ' + plPart(x.id) + ' (o de moles) de esa sustancia en la «receta» de la ecuación.', ecuacion: rx, tablaVerif: false, res: c + '\\ \\mathrm{mol}\\ ' + ce(x.id) } });
      } },
      // 3 · gráfica: partículas en proporción exacta
      { d: 1, kind: 'grafica', tipo: 'Producto que se forma desde un diagrama', micro: 'mc-relacion-molar', gen: R => {
        const rx = R.pick(RX_FIG2), s = sps(rx), k = R.int(1, 3), r = s.filter(x => x.lado === 'r'), P = R.pick(s.filter(x => x.lado === 'p')), ans = P.coef * k;
        if (Math.max(...r.map(x => x.coef * k)) > 12) return null;
        const tot = r.reduce((a, x) => a + x.coef * k, 0);
        const dis = [{ v: tot, mis: 'm-masa-desaparece' }, { v: k, mis: 'e-olvida-coef' }, { v: P.coef, mis: null }, { v: ans * 2, mis: null }, { v: Math.max(...r.map(x => x.coef * k)), mis: 'e-olvida-coef' }];
        return num(R, { kind: 'grafica', q: 'El recuadro muestra las partículas de reactivos para ' + rxT(rx, { estados: false }) + '. Si reaccionan por completo, ¿cuántas partículas de ' + cd(P.id) + ' se forman?', ans, u: '', d: 0, dis,
          fig: { kind: 'particulas', cajas: [{ titulo: 'Antes de reaccionar', estado: 'g', especies: r.map(x => ({ id: x.id, n: x.coef * k })) }] }, especies: s.map(x => x.id), rx, key: 'figprod|' + rx + '|' + k + '|' + P.id,
          sol: { qsol: true, idea: 'Cuenta las partículas de un reactivo y usa la relación de coeficientes.', pasos: [[r.map(x => (x.coef * k) + '\\,' + ce(x.id)).join(' + ') + '\\ \\Rightarrow\\ ' + ans + '\\,' + ce(P.id)]],
            fig: { kind: 'reaccionParticulas', rx, antes: Object.fromEntries(r.map(x => [x.id, x.coef * k])), despues: Object.fromEntries(s.filter(x => x.lado === 'p').map(x => [x.id, x.coef * k])) }, res: ans + '\\ \\text{partículas de } ' + ce(P.id) } });
      } },
      // 4 · el factor de relación molar correcto
      { d: 1, kind: 'problema', tipo: 'Elegir el factor de relación molar', micro: 'mc-relacion-molar', gen: R => {
        const rx = R.pick(RX_EST), s = sps(rx), [D, A_] = K.pickN(R, s, 2);
        const fr = (n1, u1, s1, n2, u2, s2) => '$\\dfrac{' + n1 + '\\ \\mathrm{' + u1 + '}\\,' + ce(s1) + '}{' + n2 + '\\ \\mathrm{' + u2 + '}\\,' + ce(s2) + '}$';
        const ok = fr(A_.coef, 'mol', A_.id, D.coef, 'mol', D.id);
        const wr = [{ t: fr(D.coef, 'mol', D.id, A_.coef, 'mol', A_.id), mis: 'e-relacion-invertida' }, { t: fr(A_.coef, 'g', A_.id, D.coef, 'g', D.id), mis: 'e-relacion-masas' },
          { t: fr(1, 'mol', A_.id, 1, 'mol', D.id), mis: 'e-olvida-coef' }, { t: fr(D.coef, 'mol', A_.id, A_.coef, 'mol', D.id), mis: 'e-relacion-invertida' }, { t: fr(N(MM(A_.id)), 'g', A_.id, N(MM(D.id)), 'g', D.id), mis: 'e-relacion-masas' }];
        return txtOpts(R, { q: 'Según ' + rxT(rx) + ', ¿qué factor convierte moles de ' + cd(D.id) + ' en moles de ' + cd(A_.id) + '?', ok, wr, especies: s.map(x => x.id), rx, key: 'factor|' + rx + '|' + D.id + '|' + A_.id,
          sol: { qsol: true, idea: 'La sustancia que BUSCAS va arriba y la que TIENES abajo, con los coeficientes como moles.', ecuacion: rx, tablaVerif: false, res: '\\htmlClass{qrel}{' + ok.slice(1, -1) + '}' } });
      } },
      // 5 · masa-masa
      { d: 2, kind: 'pasos', tipo: 'Cálculo masa-masa', micro: 'mc-relacion-molar', gen: R => {
        const rx = R.pick(RX_EST), p = par(R, rx, { de: R.int(0, 2) ? 'r' : null });
        if (!p) return null;
        return num(R, { kind: 'pasos', q: 'Según ' + rxT(rx) + ', ¿qué masa de ' + cd(p.a) + ' ' + fraseMasa(rx, p.a, p.de) + ' ' + $G(p.mD, 'g') + ' de ' + cd(p.de) + '?', ans: p.mA, u: 'g', dis: disMasaMasa(rx, p),
          masas: mas([p.de, p.a]), especies: sps(rx).map(x => x.id), rx, key: 'mm2|' + rx + '|' + p.de + '|' + p.a + '|' + p.nD, verif: { f: 'masaMasa', args: [rx, p.de, p.mD, p.a], res: p.mA },
          sol: { qsol: true, idea: 'Gramos → moles → relación molar → moles → gramos.', datos: ['m(' + ce(p.de) + ') = ' + G(p.mD, 'g')], piden: 'La masa de ' + cd(p.a) + '.', ecuacion: rx, masasMolares: [p.de, p.a],
            cadenas: [cadMM(rx, p.de, p.a, p.mD, p.mA)], res: 'm(' + ce(p.a) + ') = ' + G(p.mA, 'g'), verif: 'Unidades: queda $\\mathrm{g}\\,' + ce(p.a) + '$ ✓; los moles siguen la proporción $' + p.cD + ' : ' + p.cA + '$ de la ecuación ✓' } });
      } },
      // 6 · masa → partículas de otra sustancia
      { d: 2, kind: 'pasos', tipo: 'De masa a partículas de otra sustancia', micro: 'mc-relacion-molar', gen: R => {
        const rx = R.pick(RX_EST.filter(x => sps(x).some(y => y.lado === 'p' && pal(y.id) === 'moléculas'))), s = sps(rx);
        const p = par(R, rx, { de: 'r', a: 'p' });
        if (!p || pal(p.a) !== 'moléculas') return null;
        const ans = cl(p.nA * Q.NA), f = x => sci(x) + '\\ \\text{moléculas}';
        const dis = [{ v: cl(p.nD * p.cD / p.cA * Q.NA), mis: 'e-relacion-invertida' }, { v: cl(p.nD * Q.NA), mis: 'e-olvida-coef' }, { v: cs(p.nA / Q.NA), mis: 'e-avogadro-invertido' }, { v: cl(p.mD * Q.NA), mis: 'e-factor-invertido' }, { v: cl(p.nA * totAt(p.a) * Q.NA), mis: 'e-atomos-vs-moleculas' }];
        return num(R, { kind: 'pasos', q: 'Según ' + rxT(rx) + ', ¿cuántas moléculas de ' + cd(p.a) + ' se forman a partir de ' + $G(p.mD, 'g') + ' de ' + cd(p.de) + '? Usa $N_A = ' + NAt + '\\ \\mathrm{mol^{-1}}$.', ans, u: 'moléculas', f, dis,
          masas: mas([p.de]), especies: s.map(x => x.id), rx, key: 'mpart|' + rx + '|' + p.de + '|' + p.a + '|' + p.nD, verif: { f: 'particulas', args: [p.nA], res: ans },
          sol: { qsol: true, idea: 'Mismo camino que masa-masa, pero al final se multiplica por $N_A$ en lugar de por la masa molar.', ecuacion: rx, tablaVerif: false, masasMolares: [p.de],
            cadenas: [{ ini: { v: p.mD, u: 'g', sp: p.de }, factores: [fMol(p.de), fRel(rx, p.a, p.de), fNA(p.a)], fin: { v: sci(ans), txt: 'moléculas', sp: p.a } }], res: 'N = ' + f(ans) } });
      } },
      // 7 · reactivo limitante (concepción 7, dos niveles)
      { d: 2, kind: 'concepto', tipo: 'Reactivo limitante (dos niveles)', micro: 'mc-relacion-molar', gen: R => {
        const rx = R.pick(RX_LIM), m = mezcla(R, rx, { pesado: true });
        if (!m) return null;
        const otroMis = m.mO < m.mL ? 'm-limitante-menor-masa' : m.nO < m.nL ? 'e-olvida-coef' : null;
        return K.tt(R, { q: 'Se mezclan ' + $G(m.mL, 'g') + ' de ' + cd(m.L) + ' y ' + $G(m.mO, 'g') + ' de ' + cd(m.O) + ', que reaccionan según ' + rxT(rx) + '. ¿Cuál es el reactivo limitante?',
          ok: cd(m.L), wr: [{ t: cd(m.O), mis: otroMis }, { t: 'Ninguno: los dos se consumen por completo.', mis: null }, { t: 'No se puede saber sin conocer la masa del producto.', mis: null }, { t: 'Depende del orden en que se mezclen.', mis: null }],
          why: { ok: 'Hay que pasar a moles y dividir entre el coeficiente de cada reactivo: el menor cociente se acaba primero.',
            wr: [{ t: 'El limitante es el reactivo del que hay menos gramos.', mis: 'm-limitante-menor-masa' }, { t: 'El limitante es el reactivo del que hay menos moles, sin mirar los coeficientes.', mis: 'e-olvida-coef' },
              { t: 'El limitante es el reactivo de mayor masa molar.', mis: null }] },
          masas: mas([m.L, m.O]), especies: sps(rx).map(x => x.id), rx, key: 'lim|' + rx + '|' + m.L + '|' + m.nL + '|' + m.nO,
          sol: { qsol: true, idea: 'Compara $n/\\text{coeficiente}$, no los gramos.', ecuacion: rx, tablaVerif: false, masasMolares: [m.L, m.O],
            pasos: [['\\dfrac{n(' + ce(m.L) + ')}{' + m.cL + '} = \\dfrac{' + N(m.nL) + '}{' + m.cL + '} = ' + N(cl(m.nL / m.cL)), '\\dfrac{n(' + ce(m.O) + ')}{' + m.cO + '} = \\dfrac{' + N(m.nO) + '}{' + m.cO + '} = ' + N(cl(m.nO / m.cO))]],
            icf: { rx, mol0: m.mol0, d: 2 }, res: '\\text{limitante: } ' + ce(m.L) } });
      } },
      // 8 · gráfica: limitante y sobrante con partículas
      { d: 2, kind: 'grafica', tipo: 'Limitante y sobrante en un diagrama', micro: 'mc-relacion-molar', gen: R => {
        const rx = R.pick(RX_FIG2), s = sps(rx), r = s.filter(x => x.lado === 'r'), k = R.int(1, 3), iL = R.int(0, 1), Lr = r[iL], Or = r[1 - iL], L0 = R.int(1, 3);
        const nL = Lr.coef * k, nO = Or.coef * k + L0;
        if (Math.max(nL, nO) > 12) return null;
        const txt = (lim, sob, n) => 'Limitante: ' + cd(lim) + '; ' + (n === 1 ? 'sobra 1 partícula' : 'sobran ' + n + ' partículas') + ' de ' + cd(sob) + '.';
        const wr = [{ t: txt(Or.id, Lr.id, Math.max(1, Math.abs(nL - nO))), mis: nO < nL ? 'e-olvida-coef' : 'e-relacion-invertida' }, { t: txt(Lr.id, Or.id, nO), mis: 'u4-reacciona-vs-sobra' },
          { t: txt(Lr.id, Or.id, Or.coef * k), mis: 'u4-reacciona-vs-sobra' }, { t: txt(Lr.id, Or.id, Math.abs(nO - nL) || L0 + 1), mis: 'e-olvida-coef' }, { t: 'No hay limitante: reaccionan todas las partículas.', mis: null },
          { t: txt(Or.id, Lr.id, L0), mis: 'e-relacion-invertida' }, { t: txt(Lr.id, Or.id, L0 + 1), mis: null }, { t: txt(Lr.id, Or.id, nO + nL), mis: 'u4-reacciona-vs-sobra' }];
        const antes = { [Lr.id]: nL, [Or.id]: nO }, despues = { [Or.id]: L0 }; s.filter(x => x.lado === 'p').forEach(x => { despues[x.id] = x.coef * k; });
        return K.rep(R, { q: 'El recuadro muestra una mezcla de reactivos para ' + rxT(rx, { estados: false }) + '. Si la reacción ocurre hasta que se acabe uno de ellos, ¿cuál es el limitante y qué sobra?',
          ok: txt(Lr.id, Or.id, L0), wr, fig: { kind: 'particulas', cajas: [{ titulo: 'Antes de reaccionar', estado: 'g', especies: [{ id: Lr.id, n: nL }, { id: Or.id, n: nO }] }] },
          especies: s.map(x => x.id), rx, key: 'figlim|' + rx + '|' + k + '|' + Lr.id + '|' + L0,
          sol: { qsol: true, idea: 'Divide las partículas de cada reactivo entre su coeficiente: el menor cociente se acaba primero.', pasos: [['\\dfrac{' + nL + '}{' + Lr.coef + '} = ' + N(cl(nL / Lr.coef)) + '\\ (' + ce(Lr.id) + '),\\quad \\dfrac{' + nO + '}{' + Or.coef + '} = ' + N(cl(nO / Or.coef)) + '\\ (' + ce(Or.id) + ')', '\\text{reaccionan } ' + (Or.coef * k) + '\\,' + ce(Or.id) + ',\\ \\text{sobran } ' + nO + ' - ' + (Or.coef * k) + ' = ' + L0]],
            fig: { kind: 'reaccionParticulas', rx, antes, despues }, res: '\\text{limitante } ' + ce(Lr.id) + ';\\ \\text{sobran } ' + L0 + '\\ ' + ce(Or.id) } });
      } },
      // 9 · rendimiento porcentual
      { d: 2, kind: 'problema', tipo: 'Rendimiento porcentual', micro: 'mc-regla3', gen: R => {
        const rx = R.pick(RX_EST), p = par(R, rx, { de: 'r', a: 'p' }), pct = R.pick([50, 60, 75, 80, 90, 40, 25]);
        if (!p) return null;
        const real = cl(p.mA * pct / 100);
        if (!limpio(real)) return null;
        const dis = [{ v: cl(p.mA / real * 100), mis: 'e-rendimiento-invertido' }, { v: cl(real / p.mD * 100), mis: 'u4-rendimiento-reactivo' }, { v: cl(real / (p.nD * MM(p.a)) * 100), mis: 'e-olvida-coef' }, { v: 100 - pct, mis: null }];
        return num(R, { q: 'Según ' + rxT(rx) + ', a partir de ' + $G(p.mD, 'g') + ' de ' + cd(p.de) + ' se obtienen en el laboratorio ' + $G(real, 'g') + ' de ' + cd(p.a) + '. ¿Cuál es el rendimiento porcentual?', ans: pct, u: '%', f: fPct, dis,
          masas: mas([p.de, p.a]), especies: sps(rx).map(x => x.id), rx, key: 'rend|' + rx + '|' + p.de + '|' + p.a + '|' + p.nD + '|' + pct, verif: { f: 'rendimiento', args: [real, p.mA], res: pct },
          sol: { qsol: true, idea: 'Primero el rendimiento teórico (masa-masa); después real entre teórico por 100.', ecuacion: rx, tablaVerif: false, masasMolares: [p.de, p.a], cadenas: [cadMM(rx, p.de, p.a, p.mD, p.mA, 'Rendimiento teórico:')],
            pasos: [['\\text{rendimiento} = \\dfrac{' + N(real) + '}{' + N(p.mA) + '} \\times 100 = ' + pct + '\\,\\%']], res: pct + '\\,\\%', verif: 'El rendimiento queda entre $0$ y $100\\,\\%$ ✓' } });
      } },
      // 10 · pureza
      { d: 2, kind: 'problema', tipo: 'Reactivo impuro', micro: 'mc-regla3', gen: R => {
        const rx = R.pick(RX_PUR), p = par(R, rx, { de: 'r', a: 'p' }), pu = R.pick(PUR);
        if (!p) return null;
        const mu = cl(p.mD * 100 / pu);
        if (!limpio(mu)) return null;
        const dis = [{ v: cl(mu / p.mD * p.mA), mis: 'e-pureza' }, { v: cl(p.mA * (100 - pu) / pu), mis: 'e-pureza' }, { v: cl(p.mA * 100 / pu * 100 / pu), mis: 'e-pureza' }, { v: cl(p.nD / p.cD * p.cA * p.cD / p.cA * MM(p.a) * (p.cD === p.cA ? 2 : p.cD / p.cA)), mis: 'e-relacion-invertida' }, { v: cl(p.nD * MM(p.a)), mis: 'e-olvida-coef' }];
        return num(R, { q: 'Una muestra de ' + $G(mu, 'g') + ' de ' + cd(p.de) + ' tiene una pureza del $' + pu + '\\,\\%$ (las impurezas no reaccionan). Según ' + rxT(rx) + ', ¿qué masa de ' + cd(p.a) + ' se puede obtener como máximo?', ans: p.mA, u: 'g', dis,
          masas: mas([p.de, p.a]), especies: sps(rx).map(x => x.id), rx, key: 'pur|' + rx + '|' + p.de + '|' + p.a + '|' + p.nD + '|' + pu, verif: { f: 'masaMasa', args: [rx, p.de, mu, p.a, { pureza: pu }], res: p.mA },
          sol: { qsol: true, idea: 'Solo la parte pura reacciona: primero se calcula su masa y después el camino masa-masa.', ecuacion: rx, tablaVerif: false, masasMolares: [p.de, p.a],
            pasos: [['m_{\\text{puro}} = ' + N(mu) + ' \\times \\dfrac{' + pu + '}{100} = ' + G(p.mD, 'g')]], cadenas: [cadMM(rx, p.de, p.a, p.mD, p.mA)], res: 'm(' + ce(p.a) + ') = ' + G(p.mA, 'g') } });
      } },
      // 11 · masa de reactivo necesaria
      { d: 2, kind: 'problema', tipo: 'Masa de reactivo necesaria', micro: 'mc-relacion-molar', gen: R => {
        const rx = R.pick(RX_EST), q0 = par(R, rx, { de: 'p', a: 'r' });
        if (!q0) return null;
        const p = q0;   // de = producto deseado, a = reactivo necesario
        return num(R, { q: 'Según ' + rxT(rx) + ', ¿qué masa de ' + cd(p.a) + ' se necesita para obtener ' + $G(p.mD, 'g') + ' de ' + cd(p.de) + '?', ans: p.mA, u: 'g', dis: disMasaMasa(rx, p),
          masas: mas([p.de, p.a]), especies: sps(rx).map(x => x.id), rx, key: 'nec|' + rx + '|' + p.de + '|' + p.a + '|' + p.nD, verif: { f: 'masaMasa', args: [rx, p.de, p.mD, p.a], res: p.mA },
          sol: { qsol: true, idea: 'El camino es el mismo, partiendo del producto que se quiere obtener.', ecuacion: rx, tablaVerif: false, masasMolares: [p.de, p.a], cadenas: [cadMM(rx, p.de, p.a, p.mD, p.mA)], res: 'm(' + ce(p.a) + ') = ' + G(p.mA, 'g') } });
      } },
      // 12 · limitante → masa de producto
      { d: 3, kind: 'pasos', tipo: 'Limitante y masa de producto', micro: 'mc-relacion-molar', gen: R => {
        const rx = R.pick(RX_LIM), m = mezcla(R, rx, { pesado: R.int(0, 1) === 1 });
        if (!m) return null;
        const mExc = cl(m.nO / m.cO * m.cP * MM(m.P));
        const dis = [{ v: mExc, mis: m.mO < m.mL ? 'm-limitante-menor-masa' : 'u4-limitante-exceso' }, { v: cl(m.mL + m.mO), mis: 'u4-suma-masas' }, { v: cl(m.nL * MM(m.P)), mis: 'e-olvida-coef' }, { v: cl(m.nL * m.cL / m.cP * MM(m.P)), mis: 'e-relacion-invertida' }];
        return num(R, { kind: 'pasos', q: 'Se hacen reaccionar ' + $G(m.mL, 'g') + ' de ' + cd(m.L) + ' con ' + $G(m.mO, 'g') + ' de ' + cd(m.O) + ' según ' + rxT(rx) + '. ¿Qué masa de ' + cd(m.P) + ' se forma como máximo?', ans: m.mP, u: 'g', dis,
          masas: mas([m.L, m.O, m.P]), especies: sps(rx).map(x => x.id), rx, key: 'limp|' + rx + '|' + m.L + '|' + m.nL + '|' + m.nO + '|' + m.P, verif: { f: 'masaMasa', args: [rx, m.L, m.mL, m.P], res: m.mP },
          sol: { qsol: true, idea: 'Con dos reactivos, primero el limitante (moles entre coeficiente); el producto se calcula SOLO con el limitante.', datos: ['m(' + ce(m.L) + ') = ' + G(m.mL, 'g'), 'm(' + ce(m.O) + ') = ' + G(m.mO, 'g')],
            piden: 'La masa de ' + cd(m.P) + '.', ecuacion: rx, masasMolares: [m.L, m.O, m.P],
            cadenas: [{ t: 'Moles de cada reactivo:', ini: { v: m.mL, u: 'g', sp: m.L }, factores: [fMol(m.L)], fin: { v: m.nL, u: 'mol', sp: m.L } }, { ini: { v: m.mO, u: 'g', sp: m.O }, factores: [fMol(m.O)], fin: { v: m.nO, u: 'mol', sp: m.O } },
              { t: 'Producto a partir del limitante:', ini: { v: m.nL, u: 'mol', sp: m.L }, factores: [fRel(rx, m.P, m.L), fMasa(m.P)], fin: { v: m.mP, u: 'g', sp: m.P } }],
            icf: { rx, mol0: m.mol0, d: 2, antesDe: 2 }, res: 'm(' + ce(m.P) + ') = ' + G(m.mP, 'g'), verif: Q.verifMasaTxt(rx, m.mol0, { d: 2 }) } });
      } },
      // 13 · masa del reactivo en exceso que sobra
      { d: 3, kind: 'pasos', tipo: 'Masa de reactivo en exceso que sobra', micro: 'mc-relacion-molar', gen: R => {
        const rx = R.pick(RX_LIM), m = mezcla(R, rx);
        if (!m) return null;
        const mReac = cl(m.mO - m.mExtra);
        const dis = [{ v: mReac, mis: 'u4-reacciona-vs-sobra' }, { v: m.mO, mis: 'u4-reacciona-vs-sobra' }, { v: cl(Math.abs(m.mO - m.mL)), mis: 'e-relacion-masas' }, { v: cl(Math.abs(m.nO - m.nL) * MM(m.O)), mis: 'e-olvida-coef' }];
        return num(R, { kind: 'pasos', q: 'Se mezclan ' + $G(m.mL, 'g') + ' de ' + cd(m.L) + ' y ' + $G(m.mO, 'g') + ' de ' + cd(m.O) + ', que reaccionan según ' + rxT(rx) + '. ¿Qué masa del reactivo en exceso queda sin reaccionar?', ans: m.mExtra, u: 'g', dis,
          masas: mas([m.L, m.O]), especies: sps(rx).map(x => x.id), rx, key: 'sob|' + rx + '|' + m.L + '|' + m.nL + '|' + m.nO, verif: { f: 'limitante', args: [rx, m.mol0], res: { lim: m.L, exceso: { [m.O]: m.extra } } },
          sol: { qsol: true, idea: 'Limitante → moles del exceso que reaccionan (relación molar) → sobrante $=$ inicial $-$ consumido.', ecuacion: rx, tablaVerif: false, masasMolares: [m.L, m.O],
            cadenas: [{ t: 'Moles de ' + cd(m.O) + ' que reaccionan con el limitante:', ini: { v: m.mL, u: 'g', sp: m.L }, factores: [fMol(m.L), fRel(rx, m.O, m.L)], fin: { v: cl(m.nO - m.extra), u: 'mol', sp: m.O } }],
            icf: { rx, mol0: m.mol0, d: 2 }, pasos: [['m_{\\text{sobra}} = ' + N(m.extra) + ' \\times ' + N(MM(m.O)) + ' = ' + G(m.mExtra, 'g')]], res: 'm(' + ce(m.O) + ')_{\\text{sobra}} = ' + G(m.mExtra, 'g'),
            verif: Q.verifMasaTxt(rx, m.mol0, { d: 2 }) } });
      } },
      // 14 · limitante + rendimiento
      { d: 3, kind: 'pasos', tipo: 'Limitante y rendimiento porcentual', micro: 'mc-regla3', gen: R => {
        const rx = R.pick(RX_LIM), m = mezcla(R, rx), pct = R.pick([50, 60, 75, 80, 90]);
        if (!m) return null;
        const real = cl(m.mP * pct / 100), mExc = cl(m.nO / m.cO * m.cP * MM(m.P));
        if (!limpio(real)) return null;
        const dis = [{ v: cl(real / mExc * 100), mis: 'u4-limitante-exceso' }, { v: cl(m.mP / real * 100), mis: 'e-rendimiento-invertido' }, { v: cl(real / (m.mL + m.mO) * 100), mis: 'u4-rendimiento-reactivo' }, { v: 100 - pct, mis: null }];
        return num(R, { kind: 'pasos', q: 'Se hacen reaccionar ' + $G(m.mL, 'g') + ' de ' + cd(m.L) + ' con ' + $G(m.mO, 'g') + ' de ' + cd(m.O) + ' según ' + rxT(rx) + ' y se recogen ' + $G(real, 'g') + ' de ' + cd(m.P) + '. ¿Cuál es el rendimiento porcentual?', ans: pct, u: '%', f: fPct, dis,
          masas: mas([m.L, m.O, m.P]), especies: sps(rx).map(x => x.id), rx, key: 'limrend|' + rx + '|' + m.L + '|' + m.nL + '|' + m.nO + '|' + m.P + '|' + pct, verif: { f: 'rendimiento', args: [real, m.mP], res: pct },
          sol: { qsol: true, idea: 'Limitante → rendimiento teórico → real entre teórico.', ecuacion: rx, tablaVerif: false, masasMolares: [m.L, m.O, m.P], icf: { rx, mol0: m.mol0, d: 2 },
            cadenas: [{ t: 'Rendimiento teórico (con el limitante):', ini: { v: m.nL, u: 'mol', sp: m.L }, factores: [fRel(rx, m.P, m.L), fMasa(m.P)], fin: { v: m.mP, u: 'g', sp: m.P } }],
            pasos: [['\\text{rendimiento} = \\dfrac{' + N(real) + '}{' + N(m.mP) + '} \\times 100 = ' + pct + '\\,\\%']], res: pct + '\\,\\%' } });
      } },
      // 15 · pureza + rendimiento
      { d: 3, kind: 'pasos', tipo: 'Pureza y rendimiento a la vez', micro: 'mc-regla3', gen: R => {
        const rx = R.pick(RX_PUR), p = par(R, rx, { de: 'r', a: 'p' }), pu = R.pick(PUR), re = R.pick([50, 60, 75, 80, 90]);
        if (!p) return null;
        const mu = cl(p.mD * 100 / pu), real = cl(p.mA * re / 100);
        if (!limpio(mu) || !limpio(real)) return null;
        const dis = [{ v: cl(real * 100 / pu), mis: 'e-pureza' }, { v: p.mA, mis: 'e-rendimiento-invertido' }, { v: cl(p.mA * 100 / re), mis: 'e-rendimiento-invertido' }, { v: cl(p.mA * 100 / pu), mis: 'e-pureza' }, { v: cl(real * (100 - pu) / pu), mis: 'e-pureza' }];
        return num(R, { kind: 'pasos', q: 'Se usan ' + $G(mu, 'g') + ' de ' + cd(p.de) + ' con una pureza del $' + pu + '\\,\\%$. La reacción ' + rxT(rx) + ' tiene un rendimiento del $' + re + '\\,\\%$. ¿Qué masa de ' + cd(p.a) + ' se obtiene realmente?', ans: real, u: 'g', dis,
          masas: mas([p.de, p.a]), especies: sps(rx).map(x => x.id), rx, key: 'purrend|' + rx + '|' + p.de + '|' + p.a + '|' + p.nD + '|' + pu + '|' + re, verif: { f: 'masaMasa', args: [rx, p.de, mu, p.a, { pureza: pu, rendimiento: re }], res: real },
          sol: { qsol: true, idea: 'La pureza se aplica al REACTIVO (antes de pasar a moles) y el rendimiento al PRODUCTO (al final).', ecuacion: rx, tablaVerif: false, masasMolares: [p.de, p.a],
            pasos: [['m_{\\text{puro}} = ' + N(mu) + ' \\times \\dfrac{' + pu + '}{100} = ' + G(p.mD, 'g')]], cadenas: [cadMM(rx, p.de, p.a, p.mD, p.mA, 'Rendimiento teórico:')],
            res: 'm_{\\text{real}} = ' + N(p.mA) + ' \\times \\dfrac{' + re + '}{100} = ' + G(real, 'g') } });
      } },
      // 16 · rendimiento mayor que el teórico (dos niveles)
      { d: 3, kind: 'concepto', tipo: 'Interpretar un rendimiento imposible (dos niveles)', micro: 'mc-regla3', gen: R => {
        const rx = R.pick(RX_EST), p = par(R, rx, { de: 'r', a: 'p' }), ex = R.pick([110, 115, 120, 125]);
        if (!p || p.a === 'H2O') return null;   // el agua como producto no admite la explicación de «impurezas»
        const real = cl(p.mA * ex / 100);
        if (!limpio(real)) return null;
        return K.tt(R, { q: 'Según ' + rxT(rx) + ', ' + $G(p.mD, 'g') + ' de ' + cd(p.de) + ' deberían dar como máximo ' + $G(p.mA, 'g') + ' de ' + cd(p.a) + '. Un estudiante pesa su producto y obtiene ' + $G(real, 'g') + ' (un «rendimiento» del $' + ex + '\\,\\%$). ¿Qué concluyes?',
          ok: 'El producto pesado contiene agua u otras impurezas (o hubo un error de medida): el rendimiento real no puede superar el teórico.',
          wr: [{ t: 'La reacción formó materia extra, así que el resultado es válido.', mis: 'm-masa-desaparece' }, { t: 'Es correcto: el rendimiento puede superar el $100\\,\\%$ si la reacción es muy eficiente.', mis: 'e-rendimiento-invertido' },
            { t: 'El reactivo estaba impuro y por eso se obtuvo más producto.', mis: 'e-pureza' }, { t: 'El reactivo limitante era otro y el teórico real es mayor.', mis: 'm-limitante-menor-masa' }],
          why: { ok: 'Por la conservación de la masa, el producto no puede tener más átomos de los que aporta el reactivo limitante: lo que sobra en la balanza no es producto.',
            wr: [{ t: 'En una reacción se puede crear masa.', mis: 'm-masa-desaparece' }, { t: 'El rendimiento porcentual es teórico entre real.', mis: 'e-rendimiento-invertido' }, { t: 'Las impurezas del reactivo aumentan la cantidad de producto.', mis: 'e-pureza' }] },
          masas: mas([p.de, p.a]), especies: sps(rx).map(x => x.id), rx, key: 'imp|' + rx + '|' + p.de + '|' + p.a + '|' + p.nD + '|' + ex,
          sol: { qsol: true, idea: 'El rendimiento teórico es el máximo posible.', masasMolares: [p.de, p.a], cadenas: [cadMM(rx, p.de, p.a, p.mD, p.mA, 'Rendimiento teórico:')], res: m_teo(p) } });
      } },
      // 17 · gráfica: pureza desde la pérdida de masa al calentar
      { d: 3, kind: 'grafica', tipo: 'Pureza de una muestra con datos de balanza', micro: 'mc-regla3', gen: R => {
        const rx = R.pick(['caco3-d', 'mgco3-d', 'kclo3-d', 'nahco3-d']), s = sps(rx), de = s[0], gases = s.filter(x => x.lado === 'p' && (x.marca === '^' || x.estado === 'g'));
        const n = R.pick([0.1, 0.2, 0.25, 0.5, 1]), pu = R.pick(PUR), puro = cl(n * de.coef * MM(de.id)), mu = cl(puro * 100 / pu), perd = cl(gases.reduce((a, g) => a + n * g.coef * MM(g.id), 0)), fin = cl(mu - perd);
        if (![puro, mu, perd, fin].every(x => limpio(x))) return null;
        const dis = [{ v: cl(perd / mu * 100), mis: 'u4-olvida-resta' }, { v: cl(fin / mu * 100), mis: 'u4-olvida-resta' }, { v: cl(mu / puro * 100), mis: 'e-rendimiento-invertido' }, { v: 100 - pu, mis: 'e-pureza' }];
        return num(R, { kind: 'grafica', q: 'Una muestra impura de ' + cd(de.id) + ' se calienta hasta que se descompone por completo según ' + rxT(rx) + '; las impurezas no cambian. Las balanzas muestran la masa antes y después de calentar (los gases escapan). ¿Cuál es la pureza de la muestra?', ans: pu, u: '%', f: fPct, dis,
          fig: { kind: 'lab', items: [{ tipo: 'balanza', lectura: mu, rotulo: 'Antes' }, { tipo: 'mechero' }, { tipo: 'balanza', lectura: fin, rotulo: 'Después' }] },
          masas: mas(s.map(x => x.id)), especies: s.map(x => x.id), rx, key: 'purbal|' + rx + '|' + n + '|' + pu,
          sol: { qsol: true, idea: 'La masa que se pierde es la del gas que escapa (conservación de la masa); con ella se calcula cuánto reactivo puro se descompuso.', ecuacion: rx, tablaVerif: false, masasMolares: gases.map(g => g.id).concat([de.id]),
            pasos: [['m_{\\text{gas}} = ' + N(mu) + ' - ' + N(fin) + ' = ' + G(perd, 'g'), 'n_{\\text{gas}} \\Rightarrow n(' + ce(de.id) + ') = ' + N(cl(n * de.coef)) + '\\ \\mathrm{mol} \\Rightarrow m_{\\text{puro}} = ' + G(puro, 'g'), '\\text{pureza} = \\dfrac{' + N(puro) + '}{' + N(mu) + '} \\times 100 = ' + pu + '\\,\\%']],
            res: '\\text{pureza} = ' + pu + '\\,\\%' } });
      } },
      // 18 · volumen de gas que se forma
      { d: 3, kind: 'pasos', tipo: 'Volumen de gas que se desprende', micro: 'mc-relacion-molar', gen: R => {
        const rx = R.pick(RX_EST.filter(x => sps(x).some(y => y.lado === 'p' && y.estado === 'g' && y.id !== 'H2O'))), gas = R.pick(sps(rx).filter(y => y.lado === 'p' && y.estado === 'g' && y.id !== 'H2O')).id, p = par(R, rx, { de: 'r', a: 'p' });
        if (!p || p.a !== gas) return null;
        const V = cl(p.nA * VM);
        return num(R, { kind: 'pasos', q: 'Según ' + rxT(rx) + ', ¿qué volumen de ' + cd(gas) + ' se forma con ' + $G(p.mD, 'g') + ' de ' + cd(p.de) + '? El gas se mide a $0\\,^{\\circ}\\mathrm{C}$ y $1\\un{atm}$: un mol ocupa $22{,}4\\un{L}$.', ans: V, u: 'L',
          dis: [{ v: cl(p.mA * VM), mis: 'u4-volumen-gramos' }, { v: cl(p.nD * p.cD / p.cA * VM), mis: 'e-relacion-invertida' }, { v: cl(p.nD * VM), mis: 'e-olvida-coef' }, { v: cl(p.mD * VM), mis: 'u4-volumen-gramos' }, { v: cl(2 * V), mis: null }, { v: cl(V / 2), mis: null }],
          masas: mas([p.de]), especies: sps(rx).map(x => x.id), rx, key: 'rxvol|' + rx + '|' + p.de + '|' + gas + '|' + p.nD,
          sol: { qsol: true, idea: 'Gramos → moles → relación molar → moles de gas → litros.', datos: ['m(' + ce(p.de) + ') = ' + G(p.mD, 'g')], piden: 'El volumen de ' + cd(gas) + ' en litros.', ecuacion: rx, tablaVerif: false, masasMolares: [p.de],
            cadenas: [{ ini: { v: p.mD, u: 'g', sp: p.de }, factores: [fMol(p.de), fRel(rx, gas, p.de), fVol(gas)], fin: { v: V, u: 'L', sp: gas } }], res: 'V(' + ce(gas) + ') = ' + G(V, 'L') } });
      } }
    ]
  };
  function m_teo(p) { return 'm_{\\text{teórica}}(' + ce(p.a) + ') = ' + G(p.mA, 'g'); }

})();
