/* Rumbo · Química · Unidad 3 · Enlace químico (qu31–qu35). Diseño §8.2–§8.3; especificación §2 (Unidad 3), §3, §5, §8.2.
 *  qu31 Enlace iónico · qu32 Enlace covalente · qu33 Estructuras de Lewis · qu34 Geometría molecular (RPECV) y polaridad ·
 *  qu35 Fuerzas intermoleculares.
 * Reglas que respeta este archivo:
 *  - Un ÚNICO criterio de electronegatividad (RQUI.est.criterio / criterioTex, escala de Chang): se explica en la teoría y
 *    va en el enunciado. Nunca se pregunta el tipo de un enlace en la zona gris (RQUI.est.tipoEnlace(...).zonaGris).
 *  - Lewis, cargas formales, resonancia y octeto solo de especies sin `ambiguo`; polaridad, ángulo, FIM y dipolo solo si
 *    RQUI.est.preguntable(id, aspecto) lo permite (noPreguntar del catálogo).
 *  - Todas las especies salen del catálogo (RQUI_CAT); los enlaces se escriben con un \ce por átomo: $\ce{O}{-}\ce{H}$.
 *  - Figuras de moléculas (lewis, geometria, dipolo, fim) solo si ya están registradas en RFIS.K; el enunciado nunca
 *    depende de la figura. Las de partículas (particulas) vienen de qui-fig-particulas.js.
 *  - Hibridación y orbitales moleculares: fuera del temario; su teoría y sus plantillas llevan act:'hibridacion' /
 *    act:'orbitalesMoleculares' (apagadas por defecto en temario-qui.js).
 * Las plantillas SOLO se agregan al final de cada lista (el id de pregunta es su posición).
 */
(function () {
  'use strict';
  const W = window, Q = W.RQUI, K = W.RQUI_K, L = W.RFIS;
  if (!Q || !K || !L || !Q.est) { console.error('Rumbo: data-qui-u3.js necesita qui-motor.js, qui-estructura.js y data-qui-comun.js antes.'); return; }
  const E = Q.est;
  const C = W.RQUI_C = W.RQUI_C || {};
  const CAT = () => W.RQUI_CAT;
  const tx = String.raw;

  // ======================================================================================
  // Concepciones y errores propios de la unidad 3
  // ======================================================================================
  K.mis({
    'u3-ionico-comparte': { tipo: 'conceptual', tema: 'qu31', t: 'Creer que en el enlace iónico los átomos comparten electrones.',
      exp: tx`En el enlace iónico hay TRANSFERENCIA: el metal cede electrones y el no metal los gana. Quedan iones de carga opuesta, $\ce{Na+}$ y $\ce{Cl-}$, que se atraen. Compartir pares de electrones es lo que ocurre en el enlace covalente, por ejemplo en $\ce{HCl}$ o en $\ce{H2O}$.` },
    'u3-transfer-invertida': { tipo: 'conceptual', tema: 'qu31', t: 'Invertir el sentido de la transferencia: creer que el no metal cede electrones al metal.',
      exp: tx`El átomo de MENOR electronegatividad (el metal) pierde electrones y queda como catión; el de MAYOR electronegatividad (el no metal) los gana y queda como anión. En el óxido de calcio: $\ce{Ca -> Ca^2+ + 2e-}$ y $\ce{O + 2e- -> O^2-}$.` },
    'u3-suma-en': { tipo: 'cálculo', tema: 'qu31', micro: 'mc-en', t: 'Sumar las electronegatividades en lugar de restarlas.',
      exp: tx`Lo que decide el tipo de enlace es la DIFERENCIA de electronegatividad, en valor absoluto: $\Delta EN = |EN_A - EN_B|$. Para sodio ($0{,}9$) y cloro ($3{,}0$): $\Delta EN = 3{,}0 - 0{,}9 = 2{,}1$, no $3{,}9$.` },
    'u3-criterio-en': { tipo: 'procedimiento', tema: 'qu31', micro: 'mc-en', t: 'Clasificar mal un enlace al comparar la diferencia de electronegatividad con el criterio.',
      exp: tx`Criterio de esta app (Chang): $\Delta EN = 0$, covalente no polar; $0 < \Delta EN < 2{,}0$, covalente polar; $\Delta EN \geq 2{,}0$, iónico. Primero se calcula $\Delta EN$ restando y después se ubica en el intervalo. Ejemplo: $\ce{H}$ ($2{,}1$) y $\ce{Cl}$ ($3{,}0$) dan $0{,}9$: covalente polar.` },
    'u3-ionizacion-libera': { tipo: 'conceptual', tema: 'qu31', t: 'Creer que arrancar electrones a un átomo libera energía.',
      exp: tx`Quitar un electrón SIEMPRE cuesta energía (energía de ionización: $496\ \mathrm{kJ/mol}$ para el sodio). El compuesto iónico se forma porque la atracción entre los iones de la red cristalina libera mucha más energía de la que costó formarlos.` },
    'u3-ionico-conduce-solido': { tipo: 'conceptual', tema: 'qu31', t: 'Creer que un compuesto iónico sólido conduce la electricidad.',
      exp: tx`En el sólido los iones están fijos en sus posiciones de la red y no pueden desplazarse: no conduce. Fundido o disuelto en agua, los iones quedan libres para moverse y sí conduce. Así se comporta el $\ce{NaCl}$.` },
    'u3-electrones-libres-ionico': { tipo: 'conceptual', tema: 'qu31', t: 'Creer que un compuesto iónico fundido conduce gracias a electrones libres.',
      exp: tx`Los portadores de carga en un compuesto iónico fundido o disuelto son los IONES que se mueven ($\ce{Na+}$ hacia un electrodo y $\ce{Cl-}$ hacia el otro), no electrones libres como en un metal.` },
    'u3-por-atomo-total': { tipo: 'cálculo', tema: 'qu31', t: 'Confundir los electrones que cede cada átomo con el total transferido en la unidad fórmula.',
      exp: tx`Cada átomo de calcio cede 2 electrones; en $\ce{CaF2}$ hay un calcio y dos flúor, y cada flúor gana 1. El total transferido por unidad fórmula es $1 \times 2 = 2$ electrones (lo que cede uno es lo que ganan los otros, no se suma dos veces).` },
    'u3-carga-coulomb': { tipo: 'conceptual', tema: 'qu31', t: 'Ignorar el efecto de la carga y del tamaño de los iones en la fuerza de la atracción.',
      exp: tx`La atracción entre iones crece con el producto de sus cargas y disminuye con la distancia entre ellos. $\ce{MgO}$ (iones $2+$ y $2-$) funde a $2852\ ^{\circ}\mathrm{C}$; $\ce{NaF}$, de tamaño parecido pero con iones $1+$ y $1-$, funde a $993\ ^{\circ}\mathrm{C}$. Con iguales cargas, iones más pequeños se atraen más: $\ce{NaF}$ funde más alto que $\ce{NaCl}$.` },
    'u3-masa-explica': { tipo: 'conceptual', tema: 'qu31', t: 'Creer que la masa molar decide el punto de fusión de un compuesto iónico.',
      exp: tx`En un compuesto iónico lo que hay que vencer al fundir es la atracción entre iones, que depende de sus cargas y tamaños, no de la masa. $\ce{BaO}$ ($153\ \mathrm{g/mol}$) funde a $1923\ ^{\circ}\mathrm{C}$ y $\ce{MgO}$ ($40\ \mathrm{g/mol}$) a $2852\ ^{\circ}\mathrm{C}$: el $\ce{Mg^2+}$ es más pequeño y se acerca más al $\ce{O^2-}$.` },
    'u3-mezcla-elementos': { tipo: 'conceptual', tema: 'qu31', t: 'Creer que un compuesto es una mezcla de sus elementos.',
      exp: tx`Un compuesto tiene composición fija y sus partículas están unidas: el $\ce{NaCl}$ es una red de iones $\ce{Na+}$ y $\ce{Cl-}$, con propiedades muy distintas del sodio (metal que reacciona con el agua) y del cloro (gas verde tóxico). Una mezcla de sodio y cloro no es sal de mesa.` },
    'u3-lewis-cation': { tipo: 'procedimiento', tema: 'qu31', micro: 'mc-lewis', t: 'Dibujar puntos de valencia alrededor de un catión que ya los perdió.',
      exp: tx`El catión de un metal de los grupos 1 o 2 ha cedido TODOS sus electrones de valencia: su símbolo de Lewis no lleva puntos, solo la carga, $\ce{Na+}$ o $\ce{Ca^2+}$. El anión, en cambio, se dibuja con sus ocho electrones (cuatro pares de puntos) entre corchetes y la carga afuera: $[\ce{Cl}]^{-}$ con ocho puntos alrededor del símbolo.` },
    'u3-mas-pares-mas-largo': { tipo: 'conceptual', tema: 'qu32', t: 'Creer que un enlace con más pares compartidos es más largo.',
      exp: tx`Más pares compartidos atraen con más fuerza a los dos núcleos y los acercan: el triple es el más corto y el más fuerte. $\ce{C}{-}\ce{C}$ $154\ \mathrm{pm}$, $\ce{C}{=}\ce{C}$ $133\ \mathrm{pm}$, $\ce{C}{\equiv}\ce{C}$ $120\ \mathrm{pm}$.` },
    'u3-largo-fuerte': { tipo: 'conceptual', tema: 'qu32', t: 'Creer que el enlace más largo es el más fuerte.',
      exp: tx`Entre enlaces parecidos, cuanto más corto es el enlace, más fuerte es (mayor energía de enlace): los núcleos están más cerca de los electrones compartidos. $\ce{H}{-}\ce{F}$ es más corto y más fuerte que $\ce{H}{-}\ce{Cl}$, y este más que $\ce{H}{-}\ce{Br}$.` },
    'u3-multiple-cuenta-uno': { tipo: 'cálculo', tema: 'qu32', micro: 'mc-lewis', t: 'Contar un enlace doble o triple como un solo par de electrones.',
      exp: tx`Un enlace simple es 1 par compartido (2 electrones); un doble, 2 pares (4 electrones); un triple, 3 pares (6 electrones). En $\ce{N2}$, $\ce{N}{\equiv}\ce{N}$, se comparten 6 electrones.` },
    'u3-pares-vs-electrones': { tipo: 'cálculo', tema: 'qu32', micro: 'mc-lewis', t: 'Confundir pares de electrones con electrones.',
      exp: tx`Cada par son DOS electrones. Si una molécula tiene 4 pares compartidos, comparte 8 electrones. Al contar, escribe siempre la unidad: «pares» o «electrones».` },
    'u3-dativo-distinto': { tipo: 'conceptual', tema: 'qu32', t: 'Creer que un enlace coordinado sigue siendo distinto de los demás una vez formado.',
      exp: tx`El enlace coordinado (dativo) solo se distingue por el ORIGEN del par: los dos electrones los aporta un mismo átomo. Una vez formado es un par compartido como cualquier otro. En $\ce{NH4+}$ los cuatro enlaces $\ce{N}{-}\ce{H}$ son idénticos en longitud y energía.` },
    'u3-dativo-donador': { tipo: 'conceptual', tema: 'qu32', t: 'Equivocar qué especie aporta el par de electrones en un enlace coordinado.',
      exp: tx`Aporta el par la especie que TIENE un par libre: el $\ce{N}$ de $\ce{NH3}$ o el $\ce{O}$ de $\ce{H2O}$. El $\ce{H+}$ no tiene ningún electrón; solo ofrece un orbital vacío. Por eso en $\ce{NH3 + H+ -> NH4+}$ el nitrógeno pone los dos electrones.` },
    'u3-delta-masa': { tipo: 'conceptual', tema: 'qu32', micro: 'mc-en', t: 'Asignar la carga parcial negativa al átomo de mayor masa en lugar del más electronegativo.',
      exp: tx`En un enlace polar los electrones se desplazan hacia el átomo MÁS ELECTRONEGATIVO, que queda con $\delta^{-}$; el otro queda con $\delta^{+}$. La masa no interviene: en $\ce{H}{-}\ce{Cl}$ el cloro ($3{,}0$) lleva $\delta^{-}$; en $\ce{C}{=}\ce{O}$, el oxígeno ($3{,}5$).` },
    'u3-covalencia-valencia': { tipo: 'procedimiento', tema: 'qu32', micro: 'mc-valencia', t: 'Creer que un átomo forma tantos enlaces como electrones de valencia tiene.',
      exp: tx`Un no metal (sin carga formal) forma tantos enlaces como electrones le faltan para el octeto: $8 - (\text{electrones de valencia})$. El oxígeno tiene 6 y forma 2 enlaces ($\ce{H2O}$); el nitrógeno tiene 5 y forma 3 ($\ce{NH3}$); el carbono, 4 y 4 ($\ce{CH4}$). El hidrógeno forma 1.` },
    'u3-h-central': { tipo: 'procedimiento', tema: 'qu33', micro: 'mc-lewis', t: 'Poner como átomo central un hidrógeno o el átomo más electronegativo.',
      exp: tx`El hidrógeno solo forma un enlace: siempre va en un extremo. El átomo central suele ser el MENOS electronegativo (sin contar el $\ce{H}$), que es el que forma más enlaces: $\ce{C}$ en $\ce{CO2}$ y en $\ce{HCN}$, $\ce{N}$ en $\ce{NH3}$, $\ce{S}$ en $\ce{SF6}$.` },
    'u3-cf-oxidacion': { tipo: 'conceptual', tema: 'qu33', micro: 'mc-lewis', t: 'Confundir la carga formal con el número de oxidación.',
      exp: tx`La carga formal reparte los electrones de cada enlace MITAD y MITAD: $CF = V - L - \tfrac{B}{2}$. El número de oxidación, en cambio, da todos los electrones del enlace al átomo más electronegativo. En $\ce{H2O}$ el oxígeno tiene carga formal $0$ y número de oxidación $-2$.` },
    'u3-resonancia-alterna': { tipo: 'conceptual', tema: 'qu33', micro: 'mc-lewis', t: 'Creer que una especie con resonancia salta de una estructura a otra.',
      exp: tx`Las estructuras resonantes no existen por separado ni se alternan: la especie real es UNA sola, el híbrido de resonancia, con los electrones repartidos. En $\ce{NO3-}$ los tres enlaces $\ce{N}{-}\ce{O}$ son idénticos, intermedios entre simple y doble (orden $\tfrac{4}{3}$).` },
    'u3-segundo-periodo-expande': { tipo: 'conceptual', tema: 'qu33', micro: 'mc-lewis', t: 'Creer que un átomo del segundo período puede rodearse de más de ocho electrones.',
      exp: tx`$\ce{C}$, $\ce{N}$, $\ce{O}$ y $\ce{F}$ (segundo período) nunca pasan de 8 electrones: solo tienen los orbitales $2s$ y $2p$. El octeto expandido aparece a partir del tercer período: $\ce{PCl5}$ (10 electrones alrededor del $\ce{P}$), $\ce{SF6}$ (12).` },
    'u3-gelec-gmol': { tipo: 'conceptual', tema: 'qu34', micro: 'mc-rpecv', t: 'Confundir la geometría electrónica con la geometría molecular.',
      exp: tx`La geometría ELECTRÓNICA cuenta todas las regiones de electrones (enlaces y pares libres). La MOLECULAR describe solo la posición de los átomos. En $\ce{NH3}$: 4 regiones, geometría electrónica tetraédrica; 3 átomos unidos y 1 par libre, geometría molecular piramidal trigonal.` },
    'u3-doble-dos-regiones': { tipo: 'procedimiento', tema: 'qu34', micro: 'mc-rpecv', t: 'Contar un enlace doble o triple como varias regiones de electrones.',
      exp: tx`En RPECV un enlace múltiple ocupa UNA sola región (todos sus electrones están entre los mismos dos átomos). $\ce{CO2}$ tiene dos dobles enlaces y ningún par libre en el carbono: 2 regiones, lineal, $180^{\circ}$.` },
    'u3-london-solo-no-polares': { tipo: 'conceptual', tema: 'qu35', t: 'Creer que las fuerzas de London solo actúan entre moléculas no polares.',
      exp: tx`Las fuerzas de London (dipolos instantáneos) existen entre TODAS las moléculas, polares o no. En $\ce{HCl}$ hay London y dipolo-dipolo; en $\ce{H2O}$, London, dipolo-dipolo y puentes de hidrógeno.` },
    'u3-dipolo-siempre-gana': { tipo: 'conceptual', tema: 'qu35', t: 'Creer que una sustancia polar siempre hierve a mayor temperatura que una no polar, sin importar su tamaño.',
      exp: tx`Las fuerzas de London crecen con el número de electrones (tamaño de la molécula) y pueden superar a las dipolo-dipolo. $\ce{CCl4}$, no polar, hierve a $77\ ^{\circ}\mathrm{C}$; $\ce{CHCl3}$, polar, a $61\ ^{\circ}\mathrm{C}$. $\ce{Cl2}$ ($-34\ ^{\circ}\mathrm{C}$) hierve más alto que $\ce{HCl}$ ($-85\ ^{\circ}\mathrm{C}$).` },
    'u3-fim-por-masa': { tipo: 'procedimiento', tema: 'qu35', t: 'Decidir qué sustancia hierve más alto solo por su masa molar, sin mirar las fuerzas intermoleculares.',
      exp: tx`Primero se compara el tipo de fuerza intermolecular y solo entre sustancias con fuerzas del mismo tipo se usa el tamaño. $\ce{H2O}$ ($18\ \mathrm{g/mol}$) hierve a $100\ ^{\circ}\mathrm{C}$ y $\ce{H2S}$ ($34\ \mathrm{g/mol}$) a $-60\ ^{\circ}\mathrm{C}$: el agua forma puentes de hidrógeno.` },
    'u3-semejante': { tipo: 'conceptual', tema: 'qu35', t: 'Creer que cualquier sustancia se disuelve en cualquier disolvente, sin mirar la polaridad.',
      exp: tx`Semejante disuelve a semejante: las sustancias iónicas y polares se disuelven en disolventes polares como el agua; las no polares, en disolventes no polares como $\ce{CCl4}$. El $\ce{I2}$ casi no se disuelve en agua y sí en $\ce{CCl4}$; el $\ce{NaCl}$ hace lo contrario.` },
    'u3-ion-orientacion': { tipo: 'conceptual', tema: 'qu35', t: 'Orientar mal las moléculas de agua alrededor de un ion.',
      exp: tx`El agua es polar: el oxígeno lleva $\delta^{-}$ y los hidrógenos $\delta^{+}$. Alrededor de un catión ($\ce{Na+}$) las moléculas apuntan el OXÍGENO hacia el ion; alrededor de un anión ($\ce{Cl-}$), los HIDRÓGENOS. Es la interacción ion-dipolo.` }
  });

  // ======================================================================================
  // Ayudantes
  // ======================================================================================
  const memo = {};
  const una = (k, f) => (memo[k] === undefined ? (memo[k] = f()) : memo[k]);
  const ceT = id => '$' + Q.ce(id) + '$';
  const T = s => '\\text{' + s + '}';
  const ELM = el => CAT().elementos[el];
  const nEl = el => ELM(el).nombre;
  const enT = el => Q.n(ELM(el).en, 1);
  const val = el => E.valencia(el);
  const MOL = () => CAT().moleculas;
  const figSi = spec => (L.K && L.K[spec.kind] ? spec : undefined);
  const plural = (n, s, p) => (n === 1 ? s : (p || s + 's'));
  const bond = (a, b, o) => Q.ce(a) + (o === 3 ? '{\\equiv}' : o === 2 ? '{=}' : '{-}') + Q.ce(b);
  const bondT = (a, b, o) => '$' + bond(a, b, o) + '$';
  const NOB = ['He', 'Ne', 'Ar', 'Kr', 'Xe'];
  const nombreComp = id => { const n = (CAT().compuestos[id] || {}).nombres || {}; return n.stock || n.sis || n.trad || n.comun || null; };
  const S = (idea, pasos, res, o) => Object.assign({ qsol: true, idea, pasos, res }, o || {});
  const geoTex = g => T(g);
  const crit = () => E.criterioTex();
  const SIG = v => (v > 0 ? '+' + v : String(v));

  // Numéricas enteras (5 opciones): primero los distractores con su error, luego vecinos sin error.
  function numI(R, o) {
    const seen = new Set([o.ans]), ds = [];
    const okv = v => Number.isInteger(v) && (o.min == null || v >= o.min) && (o.max == null || v <= o.max);
    (o.dis || []).forEach(x => { if (x && okv(x.v) && !seen.has(x.v)) { seen.add(x.v); ds.push(x); } });
    for (let k = 1; ds.length < 4 && k < 30; k++) [1, -1].forEach(s => { const v = o.ans + s * k; if (ds.length < 4 && okv(v) && !seen.has(v)) { seen.add(v); ds.push({ v }); } });
    return K.num(R, Object.assign({}, o, { dis: ds.slice(0, 4), noExtra: true, d: 0 }));
  }
  // Numéricas con un decimal (diferencias de electronegatividad).
  function numD(R, o) {
    const r1 = x => Math.round(x * 10) / 10;
    const seen = new Set([r1(o.ans)]), ds = [];
    (o.dis || []).forEach(x => { if (x && isFinite(x.v) && x.v >= 0 && !seen.has(r1(x.v))) { seen.add(r1(x.v)); ds.push({ v: r1(x.v), mis: x.mis }); } });
    for (let k = 1; ds.length < 4 && k < 40; k++) [1, -1].forEach(s => { const v = r1(o.ans + s * 0.3 * k); if (ds.length < 4 && v >= 0 && !seen.has(v)) { seen.add(v); ds.push({ v }); } });
    return K.num(R, Object.assign({}, o, { dis: ds.slice(0, 4), noExtra: true, d: 1 }));
  }
  const tt = (R, o) => K.tt(R, o);
  const pasosTT = (R, o) => K.tt(R, Object.assign({ kind: 'pasos' }, o));
  const probTT = (R, o) => K.tt(R, Object.assign({ kind: 'problema' }, o));

  // ---------- Compuestos iónicos sin zona gris ----------
  const IONICOS = () => una('ionicos', () => {
    const comp = CAT().compuestos, io = CAT().iones, out = [];
    Object.keys(comp).forEach(id => {
      const r = comp[id];
      if (!r.iones || r.iones.length !== 2 || r.enlaceDudoso) return;
      if (r.iones.some(i => !io[i] || io[i].poli)) return;
      const [ic, ia] = io[r.iones[0]].carga > 0 ? r.iones : [r.iones[1], r.iones[0]];
      const m = ic.replace(/\^.*/, ''), x = ia.replace(/\^.*/, '');
      let te; try { te = E.tipoEnlace(m, x); } catch (e) { return; }
      if (te.tipo !== 'ionico' || te.zonaGris) return;
      const p = Q.parse(id).comp;
      const x2 = { O: 'O2', F: 'F2', Cl: 'Cl2', Br: 'Br2', I: 'I2', N: 'N2' }[x];
      out.push({ id, ic, ia, m, x, x2, qc: io[ic].carga, qa: -io[ia].carga, nC: p[m], nA: p[x], dEN: te.dEN });
    });
    return out;
  });
  // Puntos de fusión (°C, 1 atm; valores de tablas usuales, redondeados).
  const PF = { NaCl: 801, KCl: 770, NaF: 993, KF: 858, CaF2: 1418, MgO: 2852, CaO: 2613, BaO: 1923, Li2O: 1438, Na2O: 1132, BaCl2: 962 };

  // ---------- Pares de elementos para clasificar enlaces (sin zona gris) ----------
  const PARES = () => una('pares', () => {
    const els = ['H', 'Li', 'Na', 'K', 'Mg', 'Ca', 'Ba', 'C', 'N', 'O', 'F', 'Cl', 'Br', 'I', 'S', 'P'];
    const out = [];
    els.forEach((a, i) => els.forEach((b, j) => {
      if (j < i) return;
      const ma = ELM(a).clase !== 'no metal', mb = ELM(b).clase !== 'no metal';
      if (ma && mb) return;
      if (a === b && !['H', 'N', 'O', 'F', 'Cl', 'Br', 'I'].includes(a)) return;
      let te; try { te = E.tipoEnlace(a, b); } catch (e) { return; }
      if (te.zonaGris) return;
      if (a !== b && te.dEN === 0) return;            // ΔEN = 0 entre elementos distintos (C y S, P y H): se evita
      out.push({ a, b, te });
    }));
    return out;
  });
  const TIPO_T = { ionico: 'Iónico', 'covalente-polar': 'Covalente polar', 'covalente-no-polar': 'Covalente no polar' };

  // ======================================================================================
  // qu31 · Enlace iónico
  // ======================================================================================
  C.qu31 = {
    objetivo: [
      'Explicar el enlace iónico como transferencia de electrones de un metal a un no metal y la atracción entre los iones que se forman.',
      'Escribir con símbolos de Lewis la formación de un compuesto iónico (iones entre corchetes con su carga).',
      'Reconocer que un compuesto iónico es una red cristalina de iones, no un conjunto de moléculas (unidad fórmula).',
      'Usar el criterio único de diferencia de electronegatividad de esta app y relacionar la estructura con las propiedades: punto de fusión alto, fragilidad y conductividad solo fundido o disuelto.'
    ],
    teoria: K.teo({
      intro: tx`<p>Si se acerca un trozo de sodio (un metal blando y brillante) a un recipiente con cloro (un gas verde y tóxico), reaccionan con una llama intensa y queda un polvo blanco: cloruro de sodio, la sal de mesa. Ninguna propiedad del sodio ni del cloro sobrevive en la sal. En esta clase verás qué les pasó a los electrones y por qué el resultado es un sólido duro que funde a $801\ ^{\circ}\mathrm{C}$.</p>`,
      ideas: [
        { t: '1. Transferencia de electrones',
          macro: tx`El sodio y el cloro reaccionan con desprendimiento de luz y calor; el producto, $\ce{NaCl}$, es un sólido blanco cristalino, muy distinto de sus elementos.`,
          submicro: tx`Cada átomo de sodio tiene un solo electrón de valencia, débilmente retenido; cada átomo de cloro tiene siete y atrae electrones con fuerza (electronegatividad $3{,}0$ frente a $0{,}9$). El electrón de valencia del sodio pasa al cloro: el sodio queda como catión $\ce{Na+}$ y el cloro como anión $\ce{Cl-}$.`,
          simbolico: tx`$\ce{Na -> Na+ + e-}$ y $\ce{Cl + e- -> Cl-}$. En la ecuación global, $\ce{2Na(s) + Cl2(g) -> 2NaCl(s)}$. Con símbolos de Lewis: el sodio con un punto cede ese punto al cloro (siete puntos); queda $\ce{Na+}$ sin puntos y el cloruro con ocho puntos entre corchetes y la carga $-$ fuera.`,
          fig: { kind: 'lewis', ionico: 'NaCl', flechas: true } },
        { t: '2. Iones con configuración de gas noble',
          macro: tx`Los metales de los grupos 1 y 2 (sodio, potasio, magnesio, calcio) forman compuestos iónicos con los no metales de los grupos 16 y 17 (oxígeno, flúor, cloro). Sus fórmulas son siempre las mismas: $\ce{NaCl}$, $\ce{CaF2}$, $\ce{MgO}$, $\ce{Na2O}$.`,
          submicro: tx`El metal pierde todos sus electrones de valencia y queda con la configuración del gas noble ANTERIOR; el no metal gana los que le faltan y queda con la del gas noble de su mismo período. $\ce{Ca}$ ($[\mathrm{Ar}]\,4s^{2}$) pierde 2 y $\ce{Ca^2+}$ es isoelectrónico con el argón; $\ce{O}$ ($[\mathrm{He}]\,2s^{2}\,2p^{4}$) gana 2 y $\ce{O^2-}$ es isoelectrónico con el neón.`,
          simbolico: tx`Carga del catión $=$ electrones de valencia del metal (grupo 1: $1+$; grupo 2: $2+$). Carga del anión $= -(8 - \text{electrones de valencia})$ (grupo 17: $1-$; grupo 16: $2-$). La fórmula se arma para que las cargas sumen cero: $\ce{Ca^2+}$ con $\ce{F-}$ da $\ce{CaF2}$, porque $(+2) + 2(-1) = 0$. La carga se escribe con el número ANTES del signo: $2+$, no $+2$.`,
          fig: { kind: 'lewis', ionico: { cat: 'Ca', an: 'F', n: [1, 2] }, flechas: true } },
        { t: '3. ¿Por qué se forma? Una cuestión de energía',
          macro: tx`La reacción entre el sodio y el cloro libera mucho calor: el producto es mucho más estable que los reactivos.`,
          submicro: tx`Arrancar el electrón al sodio CUESTA energía ($496\ \mathrm{kJ/mol}$, su energía de ionización), y el cloro, al ganarlo, libera menos de la que costó ($349\ \mathrm{kJ/mol}$). El balance se vuelve favorable porque los iones de carga opuesta se atraen y se acomodan en una red: esa atracción libera mucha energía (energía reticular, $787\ \mathrm{kJ/mol}$ para el $\ce{NaCl}$). Los átomos no «quieren» completar su octeto: el octeto describe el resultado, la causa es la disminución de energía.`,
          simbolico: tx`Cuenta de energía (cualitativa): $\underbrace{+\,EI(\ce{Na})}_{\text{cuesta}}\ \underbrace{-\,AE(\ce{Cl})}_{\text{libera un poco}}\ \underbrace{-\,U_{\text{red}}}_{\text{libera mucho}} < 0$.` },
        { t: '4. Red cristalina y unidad fórmula',
          macro: tx`Un cristal de sal es un cubo diminuto; al romperlo salen cubos más pequeños. No hay forma de separar «una partícula de $\ce{NaCl}$».`,
          submicro: tx`Cada ion $\ce{Na+}$ está rodeado por seis iones $\ce{Cl-}$ y cada $\ce{Cl-}$ por seis $\ce{Na+}$: la atracción actúa en todas las direcciones. No hay pares aislados ni moléculas. La fórmula $\ce{NaCl}$ solo dice que hay un ion de cada clase por cada uno de la otra (proporción $1:1$): se llama unidad fórmula.`,
          simbolico: tx`Fórmula de un compuesto iónico $=$ proporción mínima de iones: $\ce{CaF2}$ significa 1 $\ce{Ca^2+}$ por cada 2 $\ce{F-}$, no una molécula de tres átomos.`,
          fig: { kind: 'particulas', cajas: [{ titulo: 'Cristal de cloruro de sodio', estado: 's', especies: [{ id: 'Na^+', n: 8 }, { id: 'Cl^-', n: 8 }] }] } },
        { t: '5. Propiedades de los compuestos iónicos',
          macro: tx`Son sólidos a temperatura ambiente, duros pero quebradizos, con puntos de fusión altos ($\ce{NaCl}$ $801\ ^{\circ}\mathrm{C}$, $\ce{MgO}$ $2852\ ^{\circ}\mathrm{C}$). Sólidos no conducen la corriente; fundidos o disueltos en agua, sí. Muchos se disuelven en agua.`,
          submicro: tx`Fundir exige separar iones que se atraen fuertemente en toda la red. Si un golpe desliza una capa de la red, quedan enfrentados iones de igual carga, se repelen y el cristal se parte. En el sólido los iones están fijos; al fundirlo o disolverlo se mueven y transportan la carga. La atracción es mayor cuanto mayores son las cargas y menores los iones: $\ce{MgO}$ ($2+$ y $2-$) funde mucho más alto que $\ce{NaF}$ ($1+$ y $1-$).`,
          simbolico: tx`Fuerza de atracción entre dos iones $\propto \dfrac{q_{+}\,q_{-}}{d^{2}}$ (ley de Coulomb, cualitativa): más carga, más fuerza; más distancia (iones más grandes), menos fuerza.` },
        { t: '6. Un único criterio para decidir si un enlace es iónico',
          macro: tx`En la práctica, los compuestos de un metal muy activo (grupos 1 y 2) con un no metal muy electronegativo (flúor, oxígeno, cloro) se comportan como iónicos.`,
          submicro: tx`Lo que decide el tipo de enlace es cuánto más atrae los electrones un átomo que el otro: la diferencia de electronegatividad. Si la diferencia es grande, el electrón pasa casi por completo al más electronegativo.`,
          simbolico: E.criterioTex() + tx` Se usa la escala de Pauling con los valores de Chang ($\ce{Na}$ $0{,}9$; $\ce{K}$ $0{,}8$; $\ce{Mg}$ $1{,}2$; $\ce{Ca}$ $1{,}0$; $\ce{O}$ $3{,}5$; $\ce{F}$ $4{,}0$; $\ce{Cl}$ $3{,}0$). Ejemplo: $\ce{K}$ y $\ce{F}$: $\Delta EN = 4{,}0 - 0{,}8 = 3{,}2 \geq 2{,}0$, iónico.` }
      ],
      regla: tx`Enlace iónico: el metal (menor EN) cede electrones, el no metal (mayor EN) los gana; los iones forman una red cristalina neutra. Criterio de esta app: $\Delta EN \geq 2{,}0$.`,
      si: ['Metal de los grupos 1 o 2 con flúor, oxígeno o cloro.', 'Cuando te piden la fórmula de un compuesto iónico: cargas que sumen cero.', 'Para explicar propiedades: punto de fusión, fragilidad, conductividad.'],
      no: ['Entre dos no metales (comparten electrones: covalente).', 'No digas «molécula de $\\ce{NaCl}$»: es una unidad fórmula.', 'No apliques el criterio a enlaces con $\\Delta EN$ entre $1{,}5$ y $2{,}0$: los libros no coinciden (Hein y Arena usan $1{,}7$) y en esta app no se pregunta por ellos.'],
      porque: tx`El metal tiene una energía de ionización baja y el no metal una afinidad electrónica alta, pero lo que hace que el proceso ocurra es la enorme energía que se libera al acomodar los iones en la red. Por eso los compuestos iónicos son tan estables y funden a temperaturas tan altas.`,
      convenciones: [tx`Criterio de electronegatividad (único en toda la app): ` + E.criterioTex() + tx` La zona entre $1{,}5$ y $2{,}0$ depende del libro y no se pregunta.`,
        tx`Cargas de iones con el número antes del signo: $\ce{Ca^2+}$, $\ce{O^2-}$. En Lewis, el anión va entre corchetes con sus 8 electrones y la carga afuera; el catión de los grupos 1 y 2, sin puntos.`,
        tx`Los puntos de fusión citados son a $1\ \mathrm{atm}$, redondeados.`]
    }),
    ej: [[5, 3], [6, 11], [12, 7]],
    errores: [
      tx`Decir que el $\ce{NaCl}$ está formado por moléculas: es una red de iones y la fórmula es solo la proporción (unidad fórmula).`,
      tx`Pensar que los átomos se enlazan «para completar el octeto»: el compuesto se forma porque la red de iones tiene menos energía que los átomos separados.`,
      tx`Invertir la transferencia: el que pierde electrones es el metal (menor electronegatividad) y queda como catión.`,
      tx`Sumar las electronegatividades en vez de restarlas: $\Delta EN = |EN_A - EN_B|$.`,
      tx`Creer que un compuesto iónico sólido conduce la electricidad: solo conduce fundido o disuelto, cuando los iones se mueven.`,
      tx`Dibujar puntos alrededor del catión: $\ce{Na+}$ y $\ce{Ca^2+}$ ya cedieron sus electrones de valencia.`,
      tx`Escribir la carga con el signo antes del número ($+2$): eso es un número de oxidación; la carga de un ion se escribe $2+$.`
    ],
    preguntas: [
      // 1 · Tipo de enlace con el criterio único (dos niveles)
      { d: 1, kind: 'concepto', tipo: 'Tipo de enlace según la diferencia de electronegatividad', micro: 'mc-en', gen: R => {
        const p = R.pick(PARES()), { a, b, te } = p, ea = ELM(a).en, eb = ELM(b).en;
        const ok = TIPO_T[te.tipo];
        const wr = Object.keys(TIPO_T).filter(k => k !== te.tipo).map(k => ({ t: TIPO_T[k], mis: 'u3-criterio-en' }))
          .concat([{ t: 'Metálico', mis: 'u3-criterio-en' }, { t: 'Puente de hidrógeno', mis: 'e-fim-intramolecular' }]);
        const d = te.dEN, s = Math.round((ea + eb) * 10) / 10;
        const okWhy = te.tipo === 'ionico' ? tx`$\Delta EN = ${Q.n(d, 1)}$, mayor o igual que $2{,}0$: un átomo cede electrones al otro.`
          : te.tipo === 'covalente-polar' ? tx`$\Delta EN = ${Q.n(d, 1)}$, entre $0$ y $2{,}0$: comparten electrones de forma desigual.`
            : tx`$\Delta EN = 0$: los dos átomos atraen los electrones compartidos por igual.`;
        const variante = R.int(0, 1);
        const quien = a === b ? 'dos átomos de ' + nEl(a) + ' ($EN = ' + enT(a) + '$)' : 'un átomo de ' + nEl(a) + ' ($EN = ' + enT(a) + '$) y uno de ' + nEl(b) + ' ($EN = ' + enT(b) + '$)';
        return tt(R, {
          q: (variante ? '¿Qué tipo de enlace se forma entre ' : 'Según el criterio de electronegatividad de esta app, ¿qué tipo de enlace hay entre ') + quien + '?',
          conv: crit(), ok, wr,
          why: { ok: okWhy, wr: [
            { t: tx`Se suman las electronegatividades: $${enT(a)} + ${enT(b)} = ${Q.n(s, 1)}$, y eso decide el tipo de enlace.`, mis: 'u3-suma-en' },
            { t: te.tipo === 'ionico' ? 'Los dos átomos comparten un par de electrones por igual.' : 'Siempre que un elemento es distinto del otro, uno cede electrones al otro.', mis: te.tipo === 'ionico' ? 'u3-ionico-comparte' : 'u3-criterio-en' },
            { t: 'Los átomos se unen así para completar su octeto, sin importar su electronegatividad.', mis: 'm-octeto-proposito' }] },
          sol: S('Calcula la diferencia de electronegatividad (restando) y ubícala en el criterio.',
            [[tx`\Delta EN = |${enT(a)} - ${enT(b)}| = ${Q.n(d, 1)}`], [d === 0 ? tx`\Delta EN = 0 \Rightarrow \text{covalente no polar}` : d >= 2 ? tx`${Q.n(d, 1)} \geq 2{,}0 \Rightarrow \text{iónico}` : tx`0 < ${Q.n(d, 1)} < 2{,}0 \Rightarrow \text{covalente polar}`]],
            T(ok)),
          key: 'te|' + a + '|' + b + '|' + variante, especies: [a, b]
        });
      } },
      // 2 · Electrones que pierde o gana cada átomo
      { d: 1, kind: 'problema', tipo: 'Electrones que cede o gana cada átomo', micro: 'mc-valencia', gen: R => {
        const c = R.pick(IONICOS()), gana = R.int(0, 1) === 1, frase = R.int(0, 1);
        const ans = gana ? c.qa : c.qc;
        const dis = gana
          ? [{ v: val(c.x), mis: 'e-valencia' }, { v: c.qa * c.nA, mis: 'u3-por-atomo-total' }, { v: c.qc, mis: 'u3-transfer-invertida' }, { v: 8, mis: 'm-octeto-proposito' }]
          : [{ v: 8 - c.qc, mis: 'u3-transfer-invertida' }, { v: c.qc * c.nC, mis: 'u3-por-atomo-total' }, { v: c.nA, mis: 'e-carga-al-armar' }, { v: c.qa, mis: 'u3-transfer-invertida' }];
        const el = gana ? c.x : c.m;
        return numI(R, {
          q: (frase ? 'Al formarse el compuesto iónico ' + ceT(c.id) + ' a partir de sus elementos, ' : 'En la formación de ' + ceT(c.id) + ' (compuesto iónico), ') + '¿cuántos electrones ' + (gana ? 'gana' : 'pierde') + ' cada átomo de ' + nEl(el) + '?',
          ans, u: '', dis, min: 0, max: 8,
          sol: S('El metal cede todos sus electrones de valencia; el no metal gana los que le faltan para tener ocho.',
            [[tx`\ce{${c.m}}: ${val(c.m)}\ \text{e}^{-}\ \text{de valencia} \Rightarrow \ce{${c.ic}}`, tx`\ce{${c.x}}: ${val(c.x)}\ \text{e}^{-}\ \text{de valencia} \Rightarrow 8 - ${val(c.x)} = ${c.qa} \Rightarrow \ce{${c.ia}}`],
              [gana ? tx`\ce{${c.x} + ${c.qa === 1 ? '' : c.qa}e- -> ${c.ia}}` : tx`\ce{${c.m} -> ${c.ic} + ${c.qc === 1 ? '' : c.qc}e-}`]],
            tx`${ans}\ ${T(plural(ans, 'electrón', 'electrones'))}`),
          key: 'eg|' + c.id + '|' + (gana ? 1 : 0) + '|' + frase, especies: [c.id, c.ic, c.ia]
        });
      } },
      // 3 · Red cristalina, no moléculas (concepción 8)
      { d: 1, kind: 'concepto', tipo: 'El compuesto iónico es una red, no moléculas', gen: R => {
        const c = R.pick(IONICOS()), v = R.int(0, 2), nom = nombreComp(c.id);
        const q = [
          '¿Cómo están organizadas las partículas en un cristal de ' + ceT(c.id) + '?',
          '¿Qué representa la fórmula ' + ceT(c.id) + ' de este compuesto iónico?',
          'Un estudiante dice que el ' + (nom || 'compuesto') + ' sólido, ' + ceT(c.id) + ', está formado por moléculas. ¿Qué es lo correcto?'][v];
        return tt(R, {
          q, ok: 'Una red de iones ' + ceT(c.ic) + ' y ' + ceT(c.ia) + ' alternados; la fórmula solo da su proporción, $' + c.nC + ' : ' + c.nA + '$ (unidad fórmula)',
          wr: [{ t: 'Moléculas ' + ceT(c.id) + ' separadas, cada una con ' + (c.nC + c.nA) + ' átomos unidos entre sí', mis: 'm-nacl-moleculas' },
            { t: 'Átomos neutros de ' + nEl(c.m) + ' y de ' + nEl(c.x) + ' que comparten pares de electrones', mis: 'u3-ionico-comparte' },
            { t: 'Iones negativos de ' + nEl(c.m) + ' y positivos de ' + nEl(c.x) + ' alternados', mis: 'u3-transfer-invertida' },
            { t: 'Una mezcla de átomos de ' + nEl(c.m) + ' y moléculas de ' + ceT(c.x2), mis: 'u3-mezcla-elementos' }],
          why: { ok: 'Cada ion atrae a todos los iones de carga opuesta que lo rodean, en todas las direcciones; no se forman parejas aisladas.',
            wr: [{ t: 'Cada átomo del metal se une solo al número de átomos que dice la fórmula, compartiendo electrones.', mis: 'm-nacl-moleculas' },
              { t: 'Los átomos se unen para completar su octeto y por eso quedan agrupados de a pocos.', mis: 'm-octeto-proposito' },
              { t: 'Una fórmula química siempre dice cuántos átomos tiene una molécula.', mis: 'm-nacl-moleculas' }] },
          sol: S('En un compuesto iónico la atracción entre iones no tiene dirección: se forma una red tridimensional, no moléculas.',
            [[tx`\ce{${c.id}} \Rightarrow ${c.nC}\ \ce{${c.ic}} : ${c.nA}\ \ce{${c.ia}}`, tx`\text{carga total: } ${c.nC}(+${c.qc}) + ${c.nA}(-${c.qa}) = 0`]],
            T('red cristalina de iones (unidad fórmula)')),
          key: 'red|' + c.id + '|' + v, especies: [c.id, c.ic, c.ia, c.x2, c.m]
        });
      } },
      // 4 · Diagrama de partículas: ¿qué recuadro es el compuesto iónico sólido?
      { d: 1, kind: 'grafica', tipo: 'Diagrama de partículas de un sólido iónico', gen: R => {
        const c = R.pick(IONICOS());
        const k = Math.max(2, Math.floor(10 / (c.nC + c.nA)));
        const malC = c.nC === c.nA ? 1 : 1, malA = c.nC === c.nA ? 2 : 1;
        const cajas = [
          { tipo: 'red', mis: null, esp: [{ id: c.ic, n: k * c.nC }, { id: c.ia, n: k * c.nA }] },
          { tipo: 'mol', mis: 'm-nacl-moleculas', esp: [{ id: c.id, n: 4 }] },
          { tipo: 'mez', mis: 'u3-mezcla-elementos', esp: [{ id: c.m, n: 4 }, { id: c.x2, n: 3 }] },
          { tipo: 'pro', mis: 'e-carga-al-armar', esp: [{ id: c.ic, n: 4 * malC }, { id: c.ia, n: 4 * malA }] }];
        const orden = K.shuf(R, [0, 1, 2, 3]);
        const fig = { kind: 'particulas', cajas: orden.map((j, i) => ({ titulo: 'Recuadro ' + (i + 1), estado: 's', especies: cajas[j].esp })) };
        const pos = j => orden.indexOf(j) + 1;
        return K.rep(R, {
          q: 'La figura muestra cuatro recuadros con partículas (las esferas con signo son iones). ¿Cuál representa mejor una porción de ' + ceT(c.id) + ' sólido?',
          fig, ok: 'Recuadro ' + pos(0),
          wr: [1, 2, 3].map(j => ({ t: 'Recuadro ' + pos(j), mis: cajas[j].mis })).concat([{ t: 'Ninguno de los cuatro', mis: 'm-nacl-moleculas' }]),
          sol: S('Busca iones (no átomos neutros ni unidades sueltas) en la proporción que hace la carga total cero.',
            [[tx`\ce{${c.id}}: ${c.nC}\ \ce{${c.ic}}\ \text{por cada}\ ${c.nA}\ \ce{${c.ia}}`, tx`${c.nC}(+${c.qc}) + ${c.nA}(-${c.qa}) = 0`],
              [tx`\text{Recuadro ${pos(1)}: unidades sueltas (como moléculas), recuadro ${pos(2)}: mezcla de elementos, recuadro ${pos(3)}: proporción que no es neutra}`]],
            T('Recuadro ' + pos(0))),
          key: 'part|' + c.id + '|' + orden.join(''), especies: [c.id, c.ic, c.ia, c.m, c.x2]
        });
      } },
      // 5 · Propiedades de los compuestos iónicos
      { d: 1, kind: 'concepto', tipo: 'Propiedades de los compuestos iónicos', gen: R => {
        let c = R.pick(IONICOS()), pr = R.int(0, 2);
        if (pr === 1 && PF[c.id] == null) pr = 0;
        const f = R.int(0, 1);
        const P = [
          { q: f ? 'El ' + ceT(c.id) + ' sólido no conduce la corriente eléctrica, pero fundido sí la conduce. ¿Por qué?' : '¿Por qué una disolución acuosa de ' + ceT(c.id) + ' conduce la corriente y el sólido seco no?',
            ok: 'En el sólido los iones están fijos en la red; fundido o disuelto, los iones se mueven y transportan la carga',
            wr: [{ t: 'Al fundirse o disolverse se liberan electrones que se mueven como en un metal', mis: 'u3-electrones-libres-ionico' },
              { t: 'En el sólido no hay iones: aparecen recién al fundirlo o disolverlo', mis: 'u3-ionico-comparte' },
              { t: 'Al fundirse o disolverse se rompen sus moléculas en átomos con carga', mis: 'm-nacl-moleculas' },
              { t: 'El sólido también conduce, pero tan poco que no se nota', mis: 'u3-ionico-conduce-solido' }],
            why: { ok: 'Una corriente eléctrica es carga en movimiento; en el compuesto iónico la carga la llevan los iones.',
              wr: [{ t: 'Una corriente eléctrica siempre la llevan electrones libres.', mis: 'u3-electrones-libres-ionico' },
                { t: 'Al calentarse, las partículas crecen y se tocan entre sí.', mis: 'm-particulas-crecen' },
                { t: 'Disolver es un cambio químico que fabrica partículas nuevas con carga.', mis: 'm-disolver-quimico' }] },
            res: 'los iones se mueven solo fundido o disuelto' },
          { q: (f ? 'El ' + ceT(c.id) + ' funde a ' : 'Se sabe que el ' + ceT(c.id) + ' tiene un punto de fusión de ') + '$' + PF[c.id] + '\\ ^{\\circ}\\mathrm{C}$. ¿Por qué los compuestos iónicos funden a temperaturas tan altas?',
            ok: 'Para fundirlo hay que separar iones de carga opuesta que se atraen fuertemente en todas las direcciones de la red',
            wr: [{ t: 'Porque hay que romper los enlaces covalentes dentro de cada molécula', mis: 'm-nacl-moleculas' },
              { t: 'Porque sus átomos son muy pesados', mis: 'u3-masa-explica' },
              { t: 'Porque al calentarse sus partículas crecen y quedan trabadas', mis: 'm-particulas-crecen' },
              { t: 'Porque sus átomos comparten muchos pares de electrones', mis: 'u3-ionico-comparte' }],
            why: { ok: 'La atracción entre cargas opuestas es intensa y cada ion está rodeado de varios iones contrarios.',
              wr: [{ t: 'Cuanto más pesada es una sustancia, más alto funde.', mis: 'u3-masa-explica' },
                { t: 'Fundir rompe los enlaces dentro de las moléculas.', mis: 'm-hervir-rompe-enlaces' },
                { t: 'Los átomos ya completaron su octeto y no quieren separarse.', mis: 'm-octeto-proposito' }] },
            res: 'atracción intensa entre iones en toda la red' },
          { q: f ? 'Al golpear un cristal de ' + ceT(c.id) + ' con un martillo, se parte en trozos en lugar de doblarse. ¿Por qué?' : 'Un cristal de ' + ceT(c.id) + ' es duro, pero se rompe con un golpe seco. ¿Qué lo explica?',
            ok: 'Al desplazarse una capa de la red, quedan enfrentados iones de igual carga, que se repelen y el cristal se fractura',
            wr: [{ t: 'Sus moléculas son pequeñas y se separan con facilidad', mis: 'm-nacl-moleculas' },
              { t: 'Los enlaces iónicos son débiles', mis: 'u3-carga-coulomb' },
              { t: 'Con el golpe, los iones vuelven a ser átomos neutros', mis: 'u3-transfer-invertida' },
              { t: 'Tiene electrones libres que se desordenan con el golpe', mis: 'u3-electrones-libres-ionico' }],
            why: { ok: 'Cargas iguales se repelen: un pequeño desplazamiento convierte atracciones en repulsiones.',
              wr: [{ t: 'Todo sólido que es duro es también débil.', mis: 'u3-carga-coulomb' },
                { t: 'Los compuestos iónicos están formados por moléculas sueltas.', mis: 'm-nacl-moleculas' },
                { t: 'El golpe rompe los enlaces covalentes del cristal.', mis: 'u3-ionico-comparte' }] },
            res: 'repulsión entre iones de igual carga' }][pr];
        return tt(R, { q: P.q, ok: P.ok, wr: P.wr, why: P.why,
          sol: S('Relaciona la propiedad con lo que pasa a nivel de iones en la red cristalina.',
            [[tx`\ce{${c.id}}: \text{red de } \ce{${c.ic}} \text{ y } \ce{${c.ia}}`]], T(P.res)),
          key: 'prop|' + c.id + '|' + pr + '|' + f, especies: [c.id, c.ic, c.ia] });
      } },
      // 6 · Lewis de la formación de un compuesto iónico (figura)
      { d: 2, kind: 'grafica', tipo: 'Lewis de un compuesto iónico', micro: 'mc-lewis', gen: R => {
        const c = R.pick(IONICOS()), v = R.int(0, 2);
        const cat = c.nC + ' ' + plural(c.nC, 'ion') + ' ' + ceT(c.ic), an = c.nA + ' ' + plural(c.nA, 'ion') + ' ' + ceT(c.ia);
        const malN = c.nC === c.nA ? 'dos iones ' + ceT(c.ia) + ' por cada ' + ceT(c.ic) : 'un ion ' + ceT(c.ic) + ' por cada ' + ceT(c.ia) + ' (proporción $1:1$)';
        const q = ['La figura muestra, con símbolos de Lewis, la formación de ' + ceT(c.id) + '. ¿Qué describe correctamente lo que ocurre?',
          'Observa la estructura de Lewis de la formación de ' + ceT(c.id) + ' en la figura. ¿Cuál afirmación es correcta?',
          '¿Cuál de estas descripciones corresponde a la estructura de Lewis de ' + ceT(c.id) + '?'][v];
        return K.rep(R, {
          q, fig: figSi({ kind: 'lewis', ionico: { cat: c.m, an: c.x, n: [c.nC, c.nA] }, flechas: v !== 2 }) || { kind: 'particulas', cajas: [{ titulo: 'Cristal', estado: 's', especies: [{ id: c.ic, n: 2 * c.nC }, { id: c.ia, n: 2 * c.nA }] }] },
          ok: 'Cada ' + nEl(c.m) + ' cede ' + c.qc + ' ' + plural(c.qc, 'electrón', 'electrones') + ' y cada ' + nEl(c.x) + ' gana ' + c.qa + '; quedan ' + cat + ' sin puntos y ' + an + ' entre corchetes con ocho electrones',
          wr: [{ t: 'Cada ' + nEl(c.x) + ' cede electrones al ' + nEl(c.m) + ', que queda con carga negativa', mis: 'u3-transfer-invertida' },
            { t: 'El ' + nEl(c.m) + ' y el ' + nEl(c.x) + ' comparten pares de electrones y se dibujan unidos por líneas', mis: 'u3-ionico-comparte' },
            { t: 'Se forman ' + malN + ', porque cada átomo cede o gana un solo electrón', mis: 'e-carga-al-armar' },
            { t: 'El catión ' + ceT(c.ic) + ' se dibuja con ocho puntos alrededor, igual que el anión', mis: 'u3-lewis-cation' }],
          sol: S('En Lewis, el metal entrega sus electrones de valencia; el anión se escribe entre corchetes con 8 electrones y su carga.',
            [[tx`\ce{${c.m}}: ${c.qc}\ \text{e}^{-}\ \text{de valencia} \Rightarrow \ce{${c.ic}}`, tx`\ce{${c.x}}: ${val(c.x)} + ${c.qa} = 8 \Rightarrow \ce{${c.ia}}`],
              [tx`${c.nC}(+${c.qc}) + ${c.nA}(-${c.qa}) = 0 \Rightarrow \ce{${c.id}}`]],
            tx`${c.nC}\ \ce{${c.ic}}\ +\ ${c.nA}\ \ce{${c.ia}}`),
          key: 'lwi|' + c.id + '|' + v, especies: [c.id, c.ic, c.ia]
        });
      } },
      // 7 · Subíndices de la fórmula a partir de las cargas (varios pasos)
      { d: 2, kind: 'pasos', tipo: 'Fórmula de un compuesto iónico desde los grupos', micro: 'mc-cruce', gen: R => {
        const c = R.pick(IONICOS()), deX = R.int(0, 1) === 1, f = R.int(0, 1);
        const gm = ELM(c.m).grupo, gx = ELM(c.x).grupo;
        const ans = deX ? c.nA : c.nC;
        const dis = deX ? [{ v: c.qa, mis: 'e-carga-al-armar' }, { v: val(c.x), mis: 'e-valencia' }, { v: gx, mis: 'e-grupo-periodo' }, { v: c.qc * c.nA, mis: 'e-carga-al-armar' }]
          : [{ v: c.qc, mis: 'e-carga-al-armar' }, { v: gm + 1, mis: 'e-grupo-periodo' }, { v: c.qa * c.nC, mis: 'e-carga-al-armar' }, { v: val(c.x), mis: 'e-valencia' }];
        return numI(R, {
          kind: 'pasos',
          q: (f ? 'El ' + nEl(c.m) + ' (grupo ' + gm + ') reacciona con el ' + nEl(c.x) + ' (grupo ' + gx + ') y forma un compuesto iónico.' : 'Un metal del grupo ' + gm + ', el ' + nEl(c.m) + ', se combina con un no metal del grupo ' + gx + ', el ' + nEl(c.x) + '.')
            + ' En la fórmula mínima del compuesto, ¿cuál es el subíndice del ' + nEl(deX ? c.x : c.m) + '? (Si no lleva subíndice, la respuesta es 1.)',
          ans, u: '', dis, min: 1, max: 9,
          sol: S('Carga de cada ion desde su grupo; luego la proporción que hace la carga total cero.',
            [[tx`\text{grupo } ${gm} \Rightarrow \ce{${c.ic}}`, tx`\text{grupo } ${gx} \Rightarrow 8 - ${val(c.x)} = ${c.qa} \Rightarrow \ce{${c.ia}}`],
              [tx`${c.nC}(+${c.qc}) + ${c.nA}(-${c.qa}) = 0`, tx`\Rightarrow \ce{${c.id}}`]],
            tx`${ans}`),
          key: 'sub|' + c.id + '|' + (deX ? 1 : 0) + '|' + f, especies: [c.id, c.ic, c.ia]
        });
      } },
      // 8 · ¿Por qué se forma el compuesto iónico? (concepción 9)
      { d: 2, kind: 'concepto', tipo: 'Por qué se forma un compuesto iónico', gen: R => {
        const c = R.pick(IONICOS()), v = R.int(0, 2);
        const q = ['¿Por qué el ' + nEl(c.m) + ' y el ' + nEl(c.x) + ' forman el compuesto iónico ' + ceT(c.id) + '?',
          'Quitarle electrones a un átomo de ' + nEl(c.m) + ' cuesta energía. Aun así se forma ' + ceT(c.id) + '. ¿Qué lo explica?',
          'Un estudiante afirma que el ' + nEl(c.m) + ' cede electrones «porque quiere completar su octeto». ¿Cuál es la explicación correcta de la formación de ' + ceT(c.id) + '?'][v];
        return tt(R, {
          q, ok: 'La atracción entre los iones de carga opuesta en la red libera más energía de la que cuesta formarlos: el compuesto tiene menos energía',
          wr: [{ t: 'Porque el ' + nEl(c.m) + ' quiere completar su octeto y busca a quién darle electrones', mis: 'm-octeto-proposito' },
            { t: 'Porque arrancarle electrones al ' + nEl(c.m) + ' libera energía', mis: 'u3-ionizacion-libera' },
            { t: 'Porque los dos átomos comparten electrones y así los dos ganan', mis: 'u3-ionico-comparte' },
            { t: 'Porque el ' + nEl(c.x) + ' cede electrones al ' + nEl(c.m) + ', que los necesita', mis: 'u3-transfer-invertida' }],
          why: { ok: 'Un sistema evoluciona hacia estados de menor energía; la energía reticular compensa la de ionización.',
            wr: [{ t: 'Los átomos buscan la configuración de gas noble porque es su objetivo.', mis: 'm-octeto-proposito' },
              { t: 'Perder electrones siempre estabiliza a cualquier átomo.', mis: 'u3-ionizacion-libera' },
              { t: 'La regla del octeto es una ley que obliga a los átomos a reaccionar.', mis: 'm-octeto-proposito' }] },
          sol: S('Haz la cuenta de energía: ionizar cuesta, la afinidad electrónica devuelve algo y la red libera mucho más.',
            [[tx`\ce{${c.m} -> ${c.ic} + ${c.qc === 1 ? '' : c.qc}e-}\quad \text{(cuesta energía)}`, tx`\text{iones} \longrightarrow \text{red cristalina}\quad \text{(libera mucha energía)}`]],
            T('la red de iones tiene menos energía')),
          key: 'porq|' + c.id + '|' + v, especies: [c.id, c.ic]
        });
      } },
      // 9 · Iones isoelectrónicos con gases nobles
      { d: 2, kind: 'concepto', tipo: 'Iones con configuración de gas noble', micro: 'mc-config', gen: R => {
        const c = R.pick(IONICOS()), v = R.int(0, 2);
        const gc = E.isoelectronico(c.ic), ga = E.isoelectronico(c.ia);
        const iN = g => NOB.indexOf(g);
        const opt = (x, y) => ceT(c.ic) + ': ' + ceT(x) + '; ' + ceT(c.ia) + ': ' + ceT(y);
        const ok = opt(gc, ga), cand = [];
        const add = (x, y, mis) => { if (x && y) cand.push({ t: opt(x, y), mis }); };
        add(NOB[iN(gc) + 1], ga, 'e-electrones-ion');
        add(gc, NOB[iN(ga) - 1], 'e-electrones-ion');
        add(NOB[iN(gc) + 1], NOB[iN(ga) - 1], 'u3-transfer-invertida');
        add(ga, gc, 'e-electrones-ion');
        add(gc, NOB[iN(ga) + 1], 'e-electrones-ion');
        add(NOB[iN(gc) - 1], ga, 'e-electrones-ion');
        const q = ['En el compuesto ' + ceT(c.id) + ', ¿con qué gas noble es isoelectrónico cada ion?',
          'Los iones de ' + ceT(c.id) + ' tienen configuración de gas noble. ¿Cuál es el gas noble de cada uno?',
          '¿Qué configuración electrónica (de qué gas noble) tienen los iones que forman ' + ceT(c.id) + '?'][v];
        return tt(R, {
          q, ok, wr: cand,
          why: { ok: 'El catión pierde sus electrones de valencia y queda como el gas noble anterior; el anión gana los que faltan y queda como el gas noble de su período.',
            wr: [{ t: 'Cada ion queda con la configuración del gas noble de su mismo período.', mis: 'e-electrones-ion' },
              { t: 'El catión gana electrones y el anión los pierde.', mis: 'u3-transfer-invertida' },
              { t: 'Los iones conservan el mismo número de electrones que el átomo neutro.', mis: 'e-electrones-ion' }] },
          sol: S('Cuenta los electrones de cada ion: $Z$ menos la carga.',
            [[tx`\ce{${c.ic}}: ${ELM(c.m).z} - ${c.qc} = ${ELM(c.m).z - c.qc}\ \text{e}^{-} \Rightarrow \ce{${gc}}`, tx`\ce{${c.ia}}: ${ELM(c.x).z} + ${c.qa} = ${ELM(c.x).z + c.qa}\ \text{e}^{-} \Rightarrow \ce{${ga}}`]],
            tx`\ce{${c.ic}}: \ce{${gc}};\ \ce{${c.ia}}: \ce{${ga}}`),
          key: 'iso|' + c.id + '|' + v, especies: [c.id, c.ic, c.ia, gc, ga].concat(NOB)
        });
      } },
      // 10 · Mayor carácter iónico entre varios pares (sin depender del umbral)
      { d: 2, kind: 'problema', tipo: 'Mayor carácter iónico de un enlace', micro: 'mc-en', gen: R => {
        const pool = PARES().filter(p => p.a !== p.b);
        let sel = null;
        for (let k = 0; k < 30 && !sel; k++) {
          const s = K.pickN(R, pool, 5), ds = s.map(p => p.te.dEN);
          if (new Set(ds).size === 5) sel = s;
        }
        if (!sel) return null;
        const max = sel.reduce((m, p) => (p.te.dEN > m.te.dEN ? p : m), sel[0]);
        const sumMax = sel.reduce((m, p) => (ELM(p.a).en + ELM(p.b).en > ELM(m.a).en + ELM(m.b).en ? p : m), sel[0]);
        const min = sel.reduce((m, p) => (p.te.dEN < m.te.dEN ? p : m), sel[0]);
        const txp = p => ceT(p.a) + ' y ' + ceT(p.b);
        const els = []; sel.forEach(p => [p.a, p.b].forEach(e => { if (!els.includes(e)) els.push(e); }));
        return probTT(R, {
          q: '¿Cuál de estos pares de elementos forma el enlace con mayor carácter iónico?',
          conv: 'Electronegatividades: ' + els.map(e => '$\\ce{' + e + '}$ $' + enT(e) + '$').join('; ') + '.',
          ok: txp(max),
          wr: sel.filter(p => p !== max).map(p => ({ t: txp(p), mis: p === sumMax ? 'u3-suma-en' : p === min ? 'e-tendencia-invertida' : 'u3-criterio-en' })),
          sol: S('El carácter iónico crece con la diferencia de electronegatividad.',
            [sel.map(p => tx`\ce{${p.a}}\text{ y }\ce{${p.b}}: \Delta EN = ${Q.n(p.te.dEN, 1)}`)], tx`\ce{${max.a}}\text{ y }\ce{${max.b}}`),
          key: 'cari|' + sel.map(p => p.a + p.b).join(','), especies: els
        });
      } },
      // 11 · Calcular la diferencia de electronegatividad
      { d: 1, kind: 'problema', tipo: 'Diferencia de electronegatividad', micro: 'mc-en', gen: R => {
        const p = R.pick(PARES().filter(x => x.a !== x.b)), ea = ELM(p.a).en, eb = ELM(p.b).en;
        const ans = p.te.dEN, f = R.int(0, 1);
        return numD(R, {
          q: (f ? 'Calcula la diferencia de electronegatividad del enlace entre ' : '¿Cuánto vale $\\Delta EN$ para el enlace entre ') + nEl(p.a) + ' ($EN = ' + enT(p.a) + '$) y ' + nEl(p.b) + ' ($EN = ' + enT(p.b) + '$)?',
          ans, u: '', dis: [{ v: ea + eb, mis: 'u3-suma-en' }, { v: Math.max(ea, eb), mis: 'u3-criterio-en' }, { v: Math.min(ea, eb), mis: 'u3-criterio-en' }, { v: Math.abs(ea - eb) / 2, mis: 'u3-criterio-en' }],
          sol: S('Resta las electronegatividades y toma el valor absoluto.',
            [[tx`\Delta EN = |${enT(p.a)} - ${enT(p.b)}|`, tx`\Delta EN = ${Q.n(ans, 1)}`], [ans >= 2 ? tx`${Q.n(ans, 1)} \geq 2{,}0:\ \text{iónico}` : tx`0 < ${Q.n(ans, 1)} < 2{,}0:\ \text{covalente polar}`]],
            tx`\Delta EN = ${Q.n(ans, 1)}`),
          verif: { f: 'dEN', args: [p.a, p.b], res: ans },
          key: 'den|' + p.a + '|' + p.b + '|' + f, especies: [p.a, p.b]
        });
      } },
      // 12 · Comparar puntos de fusión (carga y tamaño de los iones)
      { d: 3, kind: 'concepto', tipo: 'Punto de fusión: carga y tamaño de los iones', gen: R => {
        const pool = ['MgO', 'CaO', 'BaO', 'NaF', 'NaCl', 'KF', 'KCl'];
        let tri = null;
        for (let k = 0; k < 40 && !tri; k++) { const s = K.pickN(R, pool, 3); if (!(s.includes('KF') && s.includes('NaCl'))) tri = s; }
        if (!tri) return null;
        const mayor = R.int(0, 1) === 1;
        const ord = tri.slice().sort((a, b) => PF[b] - PF[a]);
        const ans = mayor ? ord[0] : ord[2];
        const pesado = tri.slice().sort((a, b) => Q.masaMolar(b) - Q.masaMolar(a))[0];
        const wr = tri.filter(x => x !== ans).map(x => ({ t: ceT(x), mis: x === (mayor ? pesado : tri.slice().sort((a, b) => Q.masaMolar(a) - Q.masaMolar(b))[0]) ? 'u3-masa-explica' : 'u3-carga-coulomb' }))
          .concat([{ t: 'Los tres funden a la misma temperatura, porque todos son iónicos', mis: 'u3-carga-coulomb' }, { t: 'No se puede predecir sin conocer sus masas molares', mis: 'u3-masa-explica' }]);
        return tt(R, {
          q: '¿Cuál de estos compuestos iónicos tiene el punto de fusión ' + (mayor ? 'MÁS ALTO' : 'MÁS BAJO') + ': ' + tri.map(ceT).join(', ') + '?',
          ok: ceT(ans), wr,
          why: { ok: 'La atracción entre iones crece con sus cargas y es mayor cuanto más pequeños son (quedan más cerca).',
            wr: [{ t: 'Cuanto mayor es la masa molar, más alto es el punto de fusión.', mis: 'u3-masa-explica' },
              { t: 'Al fundir se rompen enlaces covalentes, y las moléculas más grandes tienen más.', mis: 'm-nacl-moleculas' },
              { t: 'Los iones más grandes se atraen más porque tienen más electrones.', mis: 'u3-carga-coulomb' }] },
          sol: S('Compara primero las cargas de los iones ($2+/2-$ frente a $1+/1-$); con iguales cargas, gana el par de iones más pequeños.',
            [tri.map(x => tx`\ce{${x}}: ${PF[x]}\ ^{\circ}\mathrm{C}`)], tx`\ce{${ans}}`),
          key: 'pf|' + tri.slice().sort().join(',') + '|' + (mayor ? 1 : 0), especies: tri
        });
      } },
      // 13 · Electrones transferidos en varias unidades fórmula
      { d: 3, kind: 'pasos', tipo: 'Electrones transferidos en varias unidades fórmula', gen: R => {
        const c = R.pick(IONICOS()), k = R.int(2, 6);
        const ans = k * c.nC * c.qc;
        return numI(R, {
          kind: 'pasos',
          q: '¿Cuántos electrones se transfieren en total del ' + nEl(c.m) + ' al ' + nEl(c.x) + ' al formarse ' + k + ' unidades fórmula de ' + ceT(c.id) + '?',
          ans, u: '', min: 1,
          dis: [{ v: k * c.qc, mis: 'u3-por-atomo-total' }, { v: c.nC * c.qc, mis: 'e-olvida-coef' }, { v: k * (c.nC + c.nA), mis: 'e-atomos-vs-moleculas' }, { v: 2 * ans, mis: 'u3-por-atomo-total' }],
          sol: S('Por unidad fórmula: (átomos de metal) × (electrones que cede cada uno). Luego multiplica por el número de unidades.',
            [[tx`\text{Por unidad fórmula: } ${c.nC} \times ${c.qc} = ${c.nC * c.qc}\ \text{e}^{-}`, tx`\text{(comprobación: } ${c.nA} \times ${c.qa} = ${c.nA * c.qa}\ \text{e}^{-}\ \text{ganados)}`],
              [tx`${k} \times ${c.nC * c.qc} = ${ans}\ \text{e}^{-}`]],
            tx`${ans}\ \text{electrones}`, { verif: 'Lo que cede el metal es exactamente lo que gana el no metal: $' + c.nC * c.qc + ' = ' + c.nA * c.qa + '$ por unidad fórmula.' }),
          key: 'etot|' + c.id + '|' + k, especies: [c.id]
        });
      } },
      // 14 · Analizar la afirmación de un estudiante (moléculas y octeto)
      { d: 3, kind: 'concepto', tipo: 'Analizar una explicación sobre el enlace iónico', gen: R => {
        const c = R.pick(IONICOS()), v = R.int(0, 2);
        const n1 = c.nA === 1 ? 'un átomo' : c.nA + ' átomos';
        const af = ['«En el ' + ceT(c.id) + ' cada átomo de ' + nEl(c.m) + ' está unido a ' + n1 + ' de ' + nEl(c.x) + ' formando una molécula, y se unen porque el ' + nEl(c.m) + ' quiere completar su octeto».',
          '«El ' + ceT(c.id) + ' sólido está hecho de moléculas; el enlace se forma porque los átomos buscan tener ocho electrones».',
          '«Cada unidad ' + ceT(c.id) + ' es una molécula independiente, y el ' + nEl(c.m) + ' cede electrones con el propósito de quedar como un gas noble».'][v];
        return tt(R, {
          q: 'Un estudiante explica: ' + af + ' ¿Qué opinas de su explicación?',
          ok: 'Las dos ideas son erróneas: hay una red de iones, no moléculas, y el compuesto se forma porque la red tiene menos energía, no por un «deseo» de octeto',
          wr: [{ t: 'Las dos ideas son correctas', mis: 'm-nacl-moleculas' },
            { t: 'Lo de las moléculas es correcto; solo falla la razón del octeto', mis: 'm-nacl-moleculas' },
            { t: 'La razón del octeto es correcta; solo falla lo de las moléculas', mis: 'm-octeto-proposito' },
            { t: 'Solo falla en que los átomos comparten electrones en lugar de transferirlos', mis: 'u3-ionico-comparte' }],
          why: { ok: 'La atracción iónica actúa en todas las direcciones (red, unidad fórmula) y los procesos ocurren cuando disminuye la energía.',
            wr: [{ t: 'Toda fórmula química representa una molécula.', mis: 'm-nacl-moleculas' },
              { t: 'Los átomos reaccionan con el objetivo de llegar a ocho electrones.', mis: 'm-octeto-proposito' },
              { t: 'Los compuestos iónicos se forman compartiendo pares de electrones.', mis: 'u3-ionico-comparte' }] },
          sol: S('Separa las dos afirmaciones y compáralas con el modelo de red iónica y con la explicación energética.',
            [[tx`\ce{${c.id}}: \text{red de } \ce{${c.ic}} \text{ y } \ce{${c.ia}}\ (\text{unidad fórmula, no molécula})`, tx`\text{energía de la red} \gg \text{energía para formar los iones}`]],
            T('las dos ideas son erróneas')),
          key: 'est|' + c.id + '|' + v, especies: [c.id, c.ic, c.ia]
        });
      } },
      // 15 · Símbolo de Lewis de un ion
      { d: 1, kind: 'concepto', tipo: 'Símbolo de Lewis de un ion', micro: 'mc-lewis', gen: R => {
        const c = R.pick(IONICOS()), anion = R.int(0, 1) === 1, f = R.int(0, 1);
        const ion = anion ? c.ia : c.ic, el = anion ? c.x : c.m, q = anion ? c.qa : c.qc;
        const ok = anion ? 'El símbolo ' + ceT(el) + ' con ocho puntos (cuatro pares), entre corchetes y con la carga $' + q + '-$ afuera'
          : 'El símbolo ' + ceT(el) + ' sin puntos, con la carga $' + q + '+$';
        const wr = anion
          ? [{ t: 'El símbolo ' + ceT(el) + ' con ' + val(el) + ' puntos y la carga $' + q + '-$', mis: 'e-valencia' },
            { t: 'El símbolo ' + ceT(el) + ' con ' + (val(el) - q) + ' puntos, porque al formar el anión pierde electrones', mis: 'u3-transfer-invertida' },
            { t: 'El símbolo ' + ceT(el) + ' con ocho puntos y la carga $' + q + '+$', mis: 'm-carga-vs-oxidacion' },
            { t: 'El símbolo ' + ceT(el) + ' unido por una línea al ' + nEl(c.m), mis: 'u3-ionico-comparte' }]
          : [{ t: 'El símbolo ' + ceT(el) + ' con ' + val(el) + ' ' + plural(val(el), 'punto') + ' y la carga $' + q + '+$', mis: 'u3-lewis-cation' },
            { t: 'El símbolo ' + ceT(el) + ' con ocho puntos entre corchetes y la carga $' + q + '+$', mis: 'u3-lewis-cation' },
            { t: 'El símbolo ' + ceT(el) + ' con ' + (val(el) + q) + ' puntos, porque gana electrones', mis: 'u3-transfer-invertida' },
            { t: 'El símbolo ' + ceT(el) + ' sin puntos y la carga $-' + q + '$', mis: 'm-carga-vs-oxidacion' }];
        return tt(R, {
          q: (f ? '¿Cómo se representa con símbolos de Lewis el ion ' : 'En la estructura de Lewis de ' + ceT(c.id) + ', ¿cómo se dibuja el ion ') + ceT(ion) + (f ? ' que forma parte de ' + ceT(c.id) + '?' : '?'),
          ok, wr,
          why: { ok: anion ? 'El anión ganó los electrones que le faltaban: tiene ocho electrones de valencia, y los corchetes indican que la carga es de todo el ion.' : 'El catión cedió todos sus electrones de valencia: no le queda ninguno en la capa externa.',
            wr: [{ t: 'Los iones conservan los mismos electrones de valencia que el átomo.', mis: 'e-electrones-ion' },
              { t: 'Todos los iones se dibujan con ocho puntos porque cumplen el octeto.', mis: 'u3-lewis-cation' },
              { t: 'En los compuestos iónicos los iones se unen por líneas de enlace.', mis: 'u3-ionico-comparte' }] },
          sol: S('Cuenta los electrones de valencia del ion: los del átomo menos los cedidos o más los ganados.',
            [[anion ? tx`\ce{${el}}: ${val(el)} + ${q} = 8 \Rightarrow [\,\ce{${el}}\,]^{${q === 1 ? '' : q}-}\ \text{con 8 puntos}` : tx`\ce{${el}}: ${val(el)} - ${q} = 0 \Rightarrow \ce{${ion}}\ \text{sin puntos}`]],
            anion ? T('8 puntos, corchetes y carga') + '\\ ' + q + '-' : T('sin puntos, carga') + '\\ ' + q + '+'),
          key: 'lion|' + c.id + '|' + ion + '|' + f, especies: [c.id, ion, el]
        });
      } }
    ]
  };

  // ======================================================================================
  // Moléculas: ayudantes comunes (qu32–qu35)
  // ======================================================================================
  const vec = rec => { const v = rec.atomos.map(() => []); rec.enlaces.forEach(([i, j]) => { v[i].push(j); v[j].push(i); }); return v; };
  // Enlaces de una especie: [{a, b, o}] con el H siempre al final (O–H, C–H).
  const enlacesDe = id => { const r = MOL()[id]; return r.enlaces.map(([i, j, o]) => { let a = r.atomos[i].el, b = r.atomos[j].el; if (a === 'H') { const t = a; a = b; b = t; } return { a, b, o }; }); };
  // Tipos distintos de enlace (par de elementos + orden), con ΔEN.
  const tiposDe = id => { const m = {}; enlacesDe(id).forEach(e => { const k = e.a + '|' + e.b + '|' + e.o; if (!m[k]) m[k] = Object.assign({ n: 0, dEN: E.dEN(e.a, e.b) }, e); m[k].n++; }); return Object.values(m); };
  const sinZona = e => { try { const te = E.tipoEnlace(e.a, e.b); return !te.zonaGris; } catch (x) { return false; } };
  const NEUTRAS = () => una('neutras', () => Object.keys(MOL()).filter(id => !MOL()[id].carga));
  const LEWIS_OK = () => una('lewisok', () => Object.keys(MOL()).filter(id => E.preguntable(id, 'lewis')));
  const sumOrd = id => MOL()[id].enlaces.reduce((s, e) => s + e[2], 0);
  const libresTot = id => MOL()[id].atomos.reduce((s, a) => s + a.libres, 0);
  const cuenta = id => { const c = { s: 0, d: 0, t: 0 }; MOL()[id].enlaces.forEach(e => { c[['', 's', 'd', 't'][e[2]]]++; }); return c; };
  const elsDe = id => { const o = []; MOL()[id].atomos.forEach(a => { if (!o.includes(a.el)) o.push(a.el); }); return o; };
  const enConv = els => 'Electronegatividades (Chang): ' + els.map(e => '$\\ce{' + e + '}$ $' + enT(e) + '$').join('; ') + '.';
  const ORD_T = ['', 'simple', 'doble', 'triple'];
  // Longitudes (pm) y energías (kJ/mol) de enlace de referencia (Chang, valores promedio redondeados).
  const BL = { CC1: 154, CC2: 133, CC3: 120, CO1: 143, CO2: 121, CO3: 113, NN1: 147, NN3: 110, OO1: 148, OO2: 121, HF1: 92, HCl1: 127, HBr1: 141 };
  const BE = { CC1: 347, CC2: 620, CC3: 812, CO1: 351, CO2: 745, CO3: 1070, NN1: 193, NN3: 941, OO1: 142, OO2: 498, HF1: 568, HCl1: 432, HBr1: 366 };
  const SETS = {
    CC: { nom: 'carbono-carbono', it: [['C2H6', 'C', 'C', 1], ['C2H4', 'C', 'C', 2], ['C2H2', 'C', 'C', 3]] },
    CO: { nom: 'carbono-oxígeno', it: [['CH3OH', 'C', 'O', 1], ['HCHO', 'C', 'O', 2], ['CO', 'C', 'O', 3]] },
    NN: { nom: 'nitrógeno-nitrógeno', it: [['N2H4', 'N', 'N', 1], ['N2', 'N', 'N', 3]] },
    OO: { nom: 'oxígeno-oxígeno', it: [['H2O2', 'O', 'O', 1], ['O2', 'O', 'O', 2]] },
    HX: { nom: 'hidrógeno-halógeno', it: [['HF', 'H', 'F', 1], ['HCl', 'H', 'Cl', 1], ['HBr', 'H', 'Br', 1]] }
  };
  const bk = it => (it[1] === 'H' ? 'H' + it[2] : it[1] + it[2]) + it[3];
  const bondIt = it => (it[1] === 'H' ? bond(it[2], 'H', it[3]) : bond(it[1], it[2], it[3]));

  // Enlaces (sin zona gris) presentes en moléculas neutras del catálogo: [{a, b, o, id}]
  const ENLACES = () => una('enlaces', () => {
    const vistos = {}, out = [];
    NEUTRAS().forEach(id => tiposDe(id).forEach(e => {
      if (!sinZona(e)) return;
      if (e.dEN === 0 && e.a !== e.b) return;
      const k = e.a + e.b + e.o + '|' + id;
      if (vistos[k]) return; vistos[k] = 1;
      out.push({ a: e.a, b: e.b, o: e.o, dEN: e.dEN, id });
    }));
    return out;
  });

  // ======================================================================================
  // qu32 · Enlace covalente
  // ======================================================================================
  C.qu32 = {
    objetivo: [
      'Explicar el enlace covalente como un par de electrones compartido entre dos núcleos.',
      'Distinguir enlace covalente polar y no polar con el criterio único de electronegatividad y ubicar las cargas parciales.',
      'Reconocer enlaces simples, dobles y triples, y el enlace coordinado (dativo).',
      'Relacionar de forma cualitativa el número de pares compartidos y el tamaño de los átomos con la longitud y la energía del enlace.'
    ],
    teoria: K.teo({
      intro: tx`<p>El gas cloro, el agua o el metano no conducen la electricidad en ningún estado y muchos hierven a temperaturas bajas: no están formados por iones. Sus átomos son no metales con electronegatividades parecidas; ninguno logra arrancarle electrones al otro, así que los COMPARTEN. Ese par compartido es el enlace covalente.</p>`,
      ideas: [
        { t: '1. Un par de electrones compartido',
          macro: tx`El hidrógeno y el cloro son gases formados por moléculas de dos átomos, $\ce{H2}$ y $\ce{Cl2}$. Para separar esos átomos hace falta mucha energía (por eso las moléculas no se deshacen al calentarlas un poco).`,
          submicro: tx`Cuando dos átomos de hidrógeno se acercan, cada núcleo atrae el electrón del otro. Los dos electrones quedan entre los núcleos, atraídos por ambos a la vez: ese par compartido mantiene unidos a los átomos. Ningún átomo se convierte en ion.`,
          simbolico: tx`En Lewis, cada par compartido se dibuja como una línea: $\ce{H}{-}\ce{H}$ y $\ce{Cl}{-}\ce{Cl}$ (cada cloro, además, con tres pares libres). Un átomo de no metal suele formar $8 - (\text{electrones de valencia})$ enlaces: $\ce{H}$ 1, $\ce{O}$ 2, $\ce{N}$ 3, $\ce{C}$ 4.`,
          fig: { kind: 'lewis', id: 'Cl2' } },
        { t: '2. Polar o no polar',
          macro: tx`El cloruro de hidrógeno, $\ce{HCl}$, se orienta en un campo eléctrico; el $\ce{Cl2}$ no. Hay moléculas con un extremo ligeramente negativo y otro ligeramente positivo.`,
          submicro: tx`Si los dos átomos son iguales, atraen el par por igual: enlace covalente NO POLAR. Si uno es más electronegativo, el par se desplaza hacia él: queda con una carga parcial negativa $\delta^{-}$ y el otro con $\delta^{+}$. Es un enlace covalente POLAR. Si la diferencia es muy grande, el electrón pasa por completo: enlace iónico.`,
          simbolico: E.criterioTex() + tx` En $\overset{\delta+}{\ce{H}}{-}\overset{\delta-}{\ce{Cl}}$: $\Delta EN = 3{,}0 - 2{,}1 = 0{,}9$, covalente polar, con $\delta^{-}$ sobre el cloro.`,
          fig: { kind: 'dipolo', id: 'HCl' } },
        { t: '3. Enlaces simples, dobles y triples',
          macro: tx`El nitrógeno del aire, $\ce{N2}$, es muy poco reactivo; el flúor, $\ce{F2}$, reacciona con casi todo. La diferencia está en cuántos pares comparten sus átomos.`,
          submicro: tx`Dos átomos pueden compartir uno, dos o tres pares de electrones. En $\ce{F2}$ comparten 1 par (2 electrones), en $\ce{O2}$ 2 pares (4 electrones) y en $\ce{N2}$ 3 pares (6 electrones). Más pares compartidos acercan más a los núcleos y los unen con más fuerza.`,
          simbolico: tx`Simple $\ce{F}{-}\ce{F}$, doble $\ce{O}{=}\ce{O}$, triple $\ce{N}{\equiv}\ce{N}$. En $\ce{CO2}$ hay dos dobles enlaces, $\ce{O}{=}\ce{C}{=}\ce{O}$; en $\ce{HCN}$, uno simple y uno triple, $\ce{H}{-}\ce{C}{\equiv}\ce{N}$.`,
          fig: { kind: 'lewis', id: 'N2' } },
        { t: '4. Enlace coordinado (dativo)',
          macro: tx`El amoníaco, $\ce{NH3}$, reacciona con los ácidos y forma el ion amonio, $\ce{NH4+}$, presente en abonos como el $\ce{NH4NO3}$.`,
          submicro: tx`El nitrógeno del $\ce{NH3}$ tiene un par libre; el $\ce{H+}$ no tiene electrones. El nitrógeno pone LOS DOS electrones del nuevo enlace: es un enlace coordinado o dativo. Una vez formado, es idéntico a los otros tres: los cuatro enlaces $\ce{N}{-}\ce{H}$ del amonio miden lo mismo.`,
          simbolico: tx`$\ce{NH3 + H+ -> NH4+}$. Algunos libros marcan el enlace dativo con una flecha del donador al aceptor mientras se forma; en la estructura final se dibuja como cualquier enlace. Otros ejemplos: $\ce{H2O + H+ -> H3O+}$ y el monóxido de carbono, $\ce{C}{\equiv}\ce{O}$, donde el oxígeno aporta dos de los seis electrones del triple enlace.`,
          fig: { kind: 'lewis', id: 'NH4^+', cf: true } },
        { t: '5. Longitud y energía de enlace',
          macro: tx`Romper el triple enlace del $\ce{N2}$ exige mucha más energía ($941\ \mathrm{kJ/mol}$) que romper el enlace simple del $\ce{F2}$ ($156\ \mathrm{kJ/mol}$).`,
          submicro: tx`La longitud de enlace es la distancia entre los núcleos; la energía de enlace, la que hay que dar para separarlos. Para los mismos dos átomos: triple más corto y más fuerte que doble, y doble más corto y más fuerte que simple. Con el mismo tipo de enlace, átomos más grandes forman enlaces más largos y más débiles: $\ce{H}{-}\ce{F}$, $\ce{H}{-}\ce{Cl}$, $\ce{H}{-}\ce{Br}$.`,
          simbolico: tx`Valores de referencia (pm; kJ/mol): $\ce{C}{-}\ce{C}$ $154$; $347$ · $\ce{C}{=}\ce{C}$ $133$; $620$ · $\ce{C}{\equiv}\ce{C}$ $120$; $812$. $\ce{H}{-}\ce{F}$ $92$; $568$ · $\ce{H}{-}\ce{Cl}$ $127$; $432$ · $\ce{H}{-}\ce{Br}$ $141$; $366$. Regla: más corto $\Rightarrow$ más fuerte.` }
      ],
      regla: tx`Covalente: no metales que comparten pares de electrones. No polar si $\Delta EN = 0$; polar si $0 < \Delta EN < 2{,}0$ ($\delta^{-}$ en el más electronegativo). Más pares compartidos: enlace más corto y más fuerte.`,
      si: ['Entre dos no metales (H, C, N, O, halógenos, S, P).', 'Para ubicar $\\delta^{+}$ y $\\delta^{-}$: mira la electronegatividad, no la masa.', 'Para comparar longitudes o energías de enlaces entre los mismos átomos: cuenta los pares compartidos.'],
      no: ['Un enlace coordinado no es «más débil» ni distinto una vez formado.', 'No clasifiques enlaces con $\\Delta EN$ entre $1{,}5$ y $2{,}0$ (zona gris entre libros): en esta app no se pregunta por ellos.', 'Algunos libros llaman «no polar» a un enlace con $\\Delta EN$ menor que $0{,}5$, como $\\ce{C}{-}\\ce{H}$ ($0{,}4$): en esta app no se pregunta su tipo.'],
      porque: tx`Los electrones compartidos están entre los dos núcleos y los atraen a ambos: esa atracción doble es más fuerte que la repulsión entre los núcleos. Con más pares compartidos hay más carga negativa entre los núcleos, que se acercan y quedan más fuertemente unidos.`,
      convenciones: [tx`Criterio de electronegatividad (único en toda la app): ` + E.criterioTex(),
        tx`Los enlaces se escriben con un guión por par compartido: $\ce{C}{-}\ce{H}$, $\ce{C}{=}\ce{O}$, $\ce{N}{\equiv}\ce{N}$.`,
        tx`Las longitudes (pm) y energías de enlace (kJ/mol) son valores promedio de tablas (Chang), redondeados; se usan solo para comparar.`]
    }),
    ej: [[5, 2], [7, 5], [10, 9]],
    errores: [
      tx`Asignar $\delta^{-}$ al átomo más pesado: va en el MÁS ELECTRONEGATIVO.`,
      tx`Contar un doble enlace como un solo par: comparte 2 pares (4 electrones).`,
      tx`Creer que el enlace triple es el más largo: es el más corto y el más fuerte.`,
      tx`Pensar que el enlace coordinado del $\ce{NH4+}$ es distinto de los otros: una vez formado, los cuatro son iguales.`,
      tx`Decir que el $\ce{H+}$ aporta el par del enlace coordinado: el $\ce{H+}$ no tiene electrones; los aporta el átomo con par libre.`,
      tx`Pensar que un átomo forma tantos enlaces como electrones de valencia tiene: forma $8 - (\text{valencia})$ (el oxígeno, 2).`,
      tx`Confundir los enlaces DENTRO de una molécula con las fuerzas ENTRE moléculas.`
    ],
    preguntas: [
      // 1 · Tipo de enlace dentro de una molécula
      { d: 1, kind: 'concepto', tipo: 'Covalente polar o no polar', micro: 'mc-en', gen: R => {
        const e = R.pick(ENLACES()), f = R.int(0, 1);
        const te = E.tipoEnlace(e.a, e.b), ok = TIPO_T[te.tipo];
        const wr = Object.keys(TIPO_T).filter(k => k !== te.tipo).map(k => ({ t: TIPO_T[k], mis: k === 'ionico' ? 'u3-ionico-comparte' : 'u3-criterio-en' }))
          .concat([{ t: 'Coordinado, porque un átomo aporta todos los electrones', mis: 'u3-dativo-donador' }, { t: 'Puente de hidrógeno', mis: 'e-fim-intramolecular' }]);
        const d = te.dEN;
        return tt(R, {
          q: (f ? 'En la molécula ' + ceT(e.id) + ', ¿de qué tipo es el enlace ' : 'Según el criterio de esta app, ¿cómo se clasifica el enlace ') + bondT(e.a, e.b, e.o) + (f ? '?' : ' de la molécula ' + ceT(e.id) + '?'),
          conv: crit() + ' ' + enConv(e.a === e.b ? [e.a] : [e.a, e.b]),
          ok, wr,
          why: { ok: d === 0 ? 'Los dos átomos son iguales: atraen el par compartido por igual.' : tx`$\Delta EN = ${Q.n(d, 1)}$: el par se desplaza hacia el ${nEl(ELM(e.a).en > ELM(e.b).en ? e.a : e.b)}, pero sin pasar por completo.`,
            wr: [{ t: tx`La suma de electronegatividades, $${Q.n(ELM(e.a).en + ELM(e.b).en, 1)}$, es mayor que $2{,}0$.`, mis: 'u3-suma-en' },
              { t: d === 0 ? 'Todo enlace entre no metales es polar.' : 'Si los dos son no metales, el enlace siempre es no polar.', mis: 'u3-criterio-en' },
              { t: 'Un enlace doble o triple siempre es iónico.', mis: 'u3-multiple-cuenta-uno' }] },
          sol: S('Calcula $\\Delta EN$ y compáralo con el criterio.',
            [[tx`\Delta EN = |${enT(e.a)} - ${enT(e.b)}| = ${Q.n(d, 1)}`], [d === 0 ? tx`\Delta EN = 0 \Rightarrow \text{no polar}` : tx`0 < ${Q.n(d, 1)} < 2{,}0 \Rightarrow \text{covalente polar}`]], T(ok)),
          key: 'cov|' + e.id + '|' + e.a + e.b + e.o + '|' + f, especies: [e.id, e.a, e.b]
        });
      } },
      // 2 · ¿Dónde va δ−?
      { d: 1, kind: 'concepto', tipo: 'Cargas parciales en un enlace polar', micro: 'mc-en', gen: R => {
        const pool = ENLACES().filter(e => e.dEN > 0);
        const e = R.pick(pool), f = R.int(0, 1);
        const neg = ELM(e.a).en > ELM(e.b).en ? e.a : e.b, pos = neg === e.a ? e.b : e.a;
        const pesado = ELM(e.a).z > ELM(e.b).z ? e.a : e.b;
        const wr = [{ t: 'Sobre el ' + nEl(pos) + ' ($\\delta^{-}$) y el ' + nEl(neg) + ' queda con $\\delta^{+}$', mis: pesado === pos ? 'u3-delta-masa' : 'e-tendencia-invertida' },
          { t: 'Sobre los dos átomos por igual: el enlace es no polar', mis: 'u3-criterio-en' },
          { t: 'No hay cargas parciales: el ' + nEl(neg) + ' tiene carga $1-$ completa', mis: 'u3-ionico-comparte' },
          { t: 'Sobre el átomo que tenga menos electrones de valencia', mis: 'e-valencia' }];
        return tt(R, {
          q: (f ? 'En el enlace ' + bondT(e.a, e.b, e.o) + ' de ' + ceT(e.id) + ', ¿sobre qué átomo queda la carga parcial negativa $\\delta^{-}$?' : '¿Hacia qué átomo se desplazan los electrones compartidos del enlace ' + bondT(e.a, e.b, e.o) + ' en ' + ceT(e.id) + '?'),
          conv: enConv([e.a, e.b]),
          ok: 'Sobre el ' + nEl(neg) + ' ($\\delta^{-}$); el ' + nEl(pos) + ' queda con $\\delta^{+}$', wr,
          why: { ok: 'El ' + nEl(neg) + ' es más electronegativo: atrae con más fuerza el par compartido.',
            wr: [{ t: 'El átomo de mayor masa atrae más a los electrones.', mis: 'u3-delta-masa' },
              { t: 'Los electrones compartidos siempre quedan exactamente en el medio.', mis: 'u3-criterio-en' },
              { t: 'El átomo con más electrones de valencia los cede al otro.', mis: 'u3-transfer-invertida' }] },
          sol: S('El par compartido se desplaza hacia el átomo de mayor electronegatividad.',
            [[tx`EN(\ce{${neg}}) = ${enT(neg)} > EN(\ce{${pos}}) = ${enT(pos)}`, tx`\overset{\delta+}{\ce{${pos}}} \cdots \overset{\delta-}{\ce{${neg}}}`]], tx`\delta^{-}\ \text{sobre}\ \ce{${neg}}`),
          key: 'delta|' + e.id + '|' + e.a + e.b + '|' + f, especies: [e.id, e.a, e.b]
        });
      } },
      // 3 · Pares o electrones compartidos en una molécula
      { d: 1, kind: 'problema', tipo: 'Pares y electrones compartidos', micro: 'mc-lewis', gen: R => {
        const id = R.pick(LEWIS_OK().filter(x => !MOL()[x].carga && !MOL()[x].atomos.some(a => a.impar))), pares = R.int(0, 1) === 1;
        const so = sumOrd(id), nb = MOL()[id].enlaces.length, ans = pares ? so : 2 * so;
        const c = cuenta(id);
        const dis = pares ? [{ v: nb, mis: 'u3-multiple-cuenta-uno' }, { v: 2 * so, mis: 'u3-pares-vs-electrones' }, { v: so + libresTot(id), mis: 'e-lewis-conteo' }]
          : [{ v: so, mis: 'u3-pares-vs-electrones' }, { v: 2 * nb, mis: 'u3-multiple-cuenta-uno' }, { v: 2 * (so + libresTot(id)), mis: 'e-lewis-conteo' }];
        return numI(R, {
          q: 'En la estructura de Lewis de ' + ceT(id) + ', ¿cuántos ' + (pares ? 'PARES de electrones están compartidos' : 'ELECTRONES están compartidos en enlaces') + ' en total? (No cuentes los pares libres.)',
          ans, u: '', dis, min: 1,
          fig: figSi({ kind: 'lewis', id }),
          sol: S('Cada enlace simple es 1 par, cada doble 2 pares y cada triple 3 pares; cada par son 2 electrones.',
            [[tx`\text{simples: } ${c.s},\ \text{dobles: } ${c.d},\ \text{triples: } ${c.t}`, tx`\text{pares compartidos} = ${c.s} + 2(${c.d}) + 3(${c.t}) = ${so}`], pares ? [] : [tx`\text{electrones} = 2 \times ${so} = ${2 * so}`]].filter(b => b.length),
            tx`${ans}\ \text{${pares ? 'pares' : 'electrones'}}`),
          key: 'comp|' + id + '|' + (pares ? 1 : 0), especies: [id]
        });
      } },
      // 4 · Longitud y energía según el número de pares compartidos
      { d: 1, kind: 'concepto', tipo: 'Enlace simple, doble y triple: longitud y fuerza', gen: R => {
        const sk = R.pick(['CC', 'CO', 'NN', 'OO']), set = SETS[sk], pide = R.int(0, 3), f = R.int(0, 1);
        const it = set.it, maxO = it.reduce((m, x) => (x[3] > m[3] ? x : m), it[0]), minO = it.reduce((m, x) => (x[3] < m[3] ? x : m), it[0]);
        const P = [['más corto', maxO, minO], ['más largo', minO, maxO], ['más fuerte (mayor energía de enlace)', maxO, minO], ['más débil (menor energía de enlace)', minO, maxO]][pide];
        const ok = it.find(x => x === P[1]);
        const wr = it.filter(x => x !== ok).map(x => ({ t: 'El de ' + ceT(x[0]) + ', ' + bondIt(x).replace(/^/, '$') + '$', mis: x === P[2] ? (pide % 2 ? 'u3-largo-fuerte' : 'u3-mas-pares-mas-largo') : 'u3-mas-pares-mas-largo' }))
          .concat([{ t: 'Todos son iguales: siempre se unen los mismos dos elementos', mis: 'u3-multiple-cuenta-uno' }, { t: 'El de la molécula de mayor masa molar', mis: 'u3-largo-fuerte' }, { t: 'No se puede predecir sin medirlo', mis: null }]);
        return tt(R, {
          q: (f ? '¿En cuál de estas sustancias es ' + P[0] + ' el enlace ' + set.nom + '?' : 'Compara el enlace ' + set.nom + ' en ' + it.map(x => ceT(x[0])).join(', ') + '. ¿Cuál es el ' + P[0] + '?'),
          ok: 'El de ' + ceT(ok[0]) + ', $' + bondIt(ok) + '$', wr,
          why: { ok: 'Más pares compartidos entre los mismos dos átomos acercan más a los núcleos y los unen con más fuerza.',
            wr: [{ t: 'Más electrones entre los núcleos se repelen y alargan el enlace.', mis: 'u3-mas-pares-mas-largo' },
              { t: 'Un enlace más largo es más fuerte porque abarca más espacio.', mis: 'u3-largo-fuerte' },
              { t: 'Un enlace doble o triple cuenta como un solo par compartido.', mis: 'u3-multiple-cuenta-uno' }] },
          sol: S('Cuenta los pares compartidos entre los dos átomos: a más pares, enlace más corto y más fuerte.',
            [it.map(x => bondIt(x) + tx`:\ ${BL[bk(x)]}\ \mathrm{pm},\ ${BE[bk(x)]}\ \mathrm{kJ/mol}`)], tx`\ce{${ok[0]}}`),
          key: 'mult|' + sk + '|' + pide + '|' + f, especies: it.map(x => x[0])
        });
      } },
      // 5 · Número de enlaces que forma un no metal
      { d: 1, kind: 'problema', tipo: 'Cuántos enlaces forma cada átomo', micro: 'mc-valencia', gen: R => {
        const ej = { H: 'H2O', C: 'CH4', N: 'NH3', O: 'H2O', F: 'HF', Cl: 'HCl', Br: 'HBr', S: 'H2S', P: 'PCl3', Si: 'SiH4' };
        const el = R.pick(Object.keys(ej)), f = R.int(0, 2), v = val(el), ans = el === 'H' ? 1 : 8 - v;
        const q = ['¿Cuántos enlaces covalentes forma normalmente un átomo de ' + nEl(el) + ' ($' + v + '$ ' + plural(v, 'electrón', 'electrones') + ' de valencia) cuando no tiene carga formal, como en ' + ceT(ej[el]) + '?',
          'Para completar ' + (el === 'H' ? 'su dueto' : 'su octeto') + ' compartiendo electrones, ¿cuántos enlaces simples necesita un átomo de ' + nEl(el) + '?',
          '¿Cuál es la covalencia habitual del ' + nEl(el) + ' (número de enlaces que forma), por ejemplo en ' + ceT(ej[el]) + '?'][f];
        return numI(R, {
          q, ans, u: '', min: 0, max: 8,
          dis: [{ v, mis: 'u3-covalencia-valencia' }, { v: 8, mis: 'm-octeto-proposito' }, { v: ELM(el).grupo, mis: 'e-grupo-periodo' }, { v: ELM(el).periodo, mis: 'e-grupo-periodo' }],
          sol: S(el === 'H' ? 'El hidrógeno completa 2 electrones (dueto) con un solo enlace.' : 'Cada enlace aporta un electrón más a su capa: forma tantos enlaces como electrones le faltan para 8.',
            [[el === 'H' ? tx`2 - 1 = 1` : tx`8 - ${v} = ${ans}`], [tx`\text{ejemplo: } \ce{${ej[el]}}`]], tx`${ans}\ \text{${plural(ans, 'enlace', 'enlaces')}}`),
          key: 'covl|' + el + '|' + f, especies: [el, ej[el]]
        });
      } },
      // 6 · Lewis dibujada: contar enlaces simples, dobles, triples y pares libres
      { d: 2, kind: 'grafica', tipo: 'Leer una estructura de Lewis', micro: 'mc-lewis', gen: R => {
        const id = R.pick(LEWIS_OK().filter(x => !MOL()[x].atomos.some(a => a.impar))), c = cuenta(id), l = libresTot(id), lc = MOL()[id].central ? MOL()[id].atomos[0].libres : null;
        const desc = (s, d, t, lp) => [s ? s + ' ' + plural(s, 'enlace simple', 'enlaces simples') : null, d ? d + ' ' + plural(d, 'doble', 'dobles') : null, t ? t + ' ' + plural(t, 'triple', 'triples') : null].filter(Boolean).join(', ') + '; ' + lp + ' ' + plural(lp, 'par libre', 'pares libres') + ' en total';
        const ok = desc(c.s, c.d, c.t, l);
        const wr = [{ t: desc(c.s + c.d + c.t, 0, 0, l + c.d + 2 * c.t), mis: 'u3-multiple-cuenta-uno' }, { t: desc(c.s, c.d, c.t, l + 1), mis: 'e-lewis-conteo' }];
        if (l > 0) wr.push({ t: desc(c.s, c.d, c.t, l - 1), mis: 'e-lewis-conteo' });
        if (c.t) wr.push({ t: desc(c.s, c.d + 1, c.t - 1, l + 1), mis: 'u3-multiple-cuenta-uno' });
        else if (c.d) wr.push({ t: desc(c.s, c.d - 1, c.t + 1, Math.max(0, l - 1)), mis: 'u3-multiple-cuenta-uno' });
        if (lc != null && lc !== l) wr.push({ t: desc(c.s, c.d, c.t, lc), mis: 'e-lewis-conteo' });
        wr.push({ t: desc(c.s, c.d, c.t, l + 2), mis: 'e-lewis-conteo' });
        const f = R.int(0, 1);
        return K.rep(R, {
          q: (f ? 'La figura muestra la estructura de Lewis de ' + ceT(id) + '. ¿Qué tiene?' : 'Observa la estructura de Lewis de ' + ceT(id) + ' (figura). ¿Cuántos enlaces de cada tipo y cuántos pares libres hay?'),
          fig: figSi({ kind: 'lewis', id }), ok, wr,
          sol: S('Cada línea es un par compartido; los pares libres son parejas de puntos sobre un solo átomo.',
            [[tx`\text{electrones de valencia} = ${E.lewis(id).electrones}`, tx`2(${c.s} + 2 \cdot ${c.d} + 3 \cdot ${c.t}) + 2(${l}) = ${2 * (c.s + 2 * c.d + 3 * c.t) + 2 * l}`]], T(ok)),
          key: 'leer|' + id + '|' + f, especies: [id]
        });
      } },
      // 7 · Enlace coordinado (dativo)
      { d: 2, kind: 'concepto', tipo: 'Enlace coordinado (dativo)', gen: R => {
        const sp = R.pick(['NH4^+', 'H3O^+', 'CO']), asp = R.int(0, 1), mar = R.int(0, 1), f = R.int(0, 2);
        const base = { 'NH4^+': { don: 'N', mol: 'NH3', n: 4, rx: '\\ce{NH3 + H^+ -> NH4^+}' }, 'H3O^+': { don: 'O', mol: 'H2O', n: 3, rx: '\\ce{H2O + H^+ -> H3O^+}' }, CO: { don: 'O', acc: 'C' } }[sp];
        const intro = sp === 'CO' ? (mar ? 'En el monóxido de carbono, ' + ceT('CO') + ', el triple enlace $' + bond('C', 'O', 3) + '$ incluye un enlace coordinado. ' : 'La molécula ' + ceT('CO') + ' tiene un triple enlace en el que uno de los pares es coordinado (dativo). ')
          : (mar ? 'El ion ' + ceT(sp) + ' se forma según $' + base.rx + '$. ' : 'En el ion ' + ceT(sp) + ' uno de los enlaces es coordinado (dativo). ');
        let q, ok, wr, why, res;
        if (asp === 0) {
          q = intro + ['¿Quién aporta los dos electrones del enlace coordinado?', '¿De dónde provienen los electrones de ese enlace?', '¿Qué átomo actúa como donador del par?'][f];
          ok = sp === 'CO' ? 'El oxígeno, que pone un par libre en común con el carbono' : 'El ' + nEl(base.don) + ' del ' + ceT(base.mol) + ', que tiene un par libre';
          wr = sp === 'CO' ? [{ t: 'El carbono, que es el menos electronegativo', mis: 'u3-dativo-donador' }, { t: 'Cada átomo aporta un electrón, como en cualquier enlace', mis: 'u3-dativo-distinto' }, { t: 'Ninguno: es un enlace iónico entre $\\ce{C}$ y $\\ce{O}$', mis: 'u3-ionico-comparte' }, { t: 'Los aporta un ion externo que se agrega a la molécula', mis: 'u3-dativo-donador' }]
            : [{ t: 'El $\\ce{H^+}$, que cede su electrón', mis: 'u3-dativo-donador' }, { t: 'Cada átomo aporta un electrón, como en cualquier enlace', mis: 'u3-dativo-distinto' }, { t: 'Ninguno: es un enlace iónico entre el ' + nEl(base.don) + ' y el $\\ce{H^+}$', mis: 'u3-ionico-comparte' }, { t: 'Los otros hidrógenos de la molécula', mis: 'u3-dativo-donador' }];
          why = { ok: sp === 'CO' ? 'Solo un átomo con un par libre puede aportar los dos electrones; aquí el oxígeno.' : 'El $\\ce{H^+}$ no tiene ningún electrón; el ' + nEl(base.don) + ' tiene un par libre que comparte.',
            wr: [{ t: 'El átomo más electronegativo nunca comparte sus pares.', mis: 'u3-dativo-donador' }, { t: 'En todo enlace cada átomo aporta exactamente un electrón.', mis: 'u3-dativo-distinto' }, { t: 'Un ion positivo siempre cede electrones.', mis: 'u3-transfer-invertida' }] };
          res = T('donador: ') + Q.ce(base.don);
        } else if (sp === 'CO') {
          q = intro + ['¿Cuántos de los seis electrones del triple enlace aporta el oxígeno?', 'De los seis electrones compartidos, ¿cuántos provienen del oxígeno?', '¿Cuántos electrones del triple enlace pone el oxígeno?'][f];
          ok = '4 electrones (uno de los pares completo y un electrón de cada uno de los otros dos)';
          wr = [{ t: '3 electrones, la mitad de los compartidos', mis: 'u3-dativo-distinto' }, { t: '2 electrones, solo el par coordinado', mis: 'u3-pares-vs-electrones' }, { t: '6 electrones: el carbono no aporta ninguno', mis: 'u3-dativo-donador' }, { t: '1 electrón por cada enlace, es decir 3', mis: 'u3-multiple-cuenta-uno' }];
          why = { ok: 'Dos de los pares son normales (un electrón de cada átomo) y el tercero es coordinado (los dos del oxígeno): $1 + 1 + 2 = 4$.',
            wr: [{ t: 'En todo enlace cada átomo aporta la mitad de los electrones.', mis: 'u3-dativo-distinto' }, { t: 'Un enlace coordinado aporta un solo electrón.', mis: 'u3-pares-vs-electrones' }, { t: 'El átomo más electronegativo aporta todos los electrones de un enlace.', mis: 'u3-dativo-donador' }] };
          res = tx`4\ \text{electrones}`;
        } else {
          q = intro + ['Ya formado el ion, ¿cómo son sus ' + base.n + ' enlaces ' + bondT(base.don, 'H', 1) + '?', 'Si se miden los enlaces ' + bondT(base.don, 'H', 1) + ' del ion ya formado, ¿qué se encuentra?', '¿Se puede distinguir el enlace coordinado de los demás en el ion ya formado?'][f];
          ok = 'Los ' + base.n + ' enlaces son idénticos en longitud y energía: el coordinado ya no se distingue';
          wr = [{ t: 'El enlace coordinado es más largo y más débil que los demás', mis: 'u3-dativo-distinto' }, { t: 'El enlace coordinado es iónico y los demás covalentes', mis: 'u3-dativo-distinto' }, { t: 'El enlace coordinado es más corto porque tiene dos electrones del mismo átomo', mis: 'u3-dativo-distinto' }, { t: 'El enlace coordinado no es polar y los demás sí', mis: 'u3-criterio-en' }];
          why = { ok: 'Un par compartido es un par compartido: su origen no cambia cómo une a los átomos.',
            wr: [{ t: 'Los electrones «recuerdan» de qué átomo vinieron.', mis: 'u3-dativo-distinto' }, { t: 'El $\\ce{H^+}$ queda unido por atracción iónica.', mis: 'u3-ionico-comparte' }, { t: 'Un enlace coordinado es siempre más débil que uno normal.', mis: 'u3-dativo-distinto' }] };
          res = T('enlaces idénticos');
        }
        return tt(R, { q, ok, wr, why,
          sol: S('Enlace coordinado: los dos electrones del par los pone un mismo átomo (el que tiene par libre). Una vez formado, es un enlace covalente más.',
            [[sp === 'CO' ? tx`\ce{C}{\equiv}\ce{O}:\ \text{pares } (1{+}1),\ (1{+}1),\ (0{+}2)` : base.rx, sp === 'CO' ? tx`CF(\ce{C}) = -1,\ CF(\ce{O}) = +1` : tx`\text{el } \ce{${base.don}} \text{ aporta su par libre al } \ce{H^+}`]], res),
          fig: figSi({ kind: 'lewis', id: sp, cf: true }),
          key: 'dat|' + sp + '|' + asp + '|' + mar + '|' + f, especies: [sp, 'H^+', 'NH3', 'H2O'] });
      } },
      // 8 · ΔEN del enlace más (o menos) polar de una molécula
      { d: 2, kind: 'pasos', tipo: 'Enlace más polar de una molécula', micro: 'mc-en', gen: R => {
        const pool = NEUTRAS().filter(id => { const t = tiposDe(id); return t.length >= 2 && new Set(t.map(x => x.dEN)).size === t.length; });
        const id = R.pick(pool), mas = R.int(0, 1) === 1, f = R.int(0, 2);
        const t = tiposDe(id).slice().sort((a, b) => a.dEN - b.dEN), e = mas ? t[t.length - 1] : t[0];
        const ans = e.dEN, otros = t.filter(x => x !== e);
        const dis = otros.map(x => ({ v: x.dEN, mis: 'e-tendencia-invertida' })).concat([{ v: ELM(e.a).en + ELM(e.b).en, mis: 'u3-suma-en' }]);
        return numD(R, {
          kind: 'pasos',
          q: ['En la molécula ' + ceT(id) + ', ¿cuál es la diferencia de electronegatividad del enlace ' + (mas ? 'MÁS' : 'MENOS') + ' polar?',
            'Calcula $\\Delta EN$ para cada tipo de enlace de ' + ceT(id) + ' y da el valor del enlace ' + (mas ? 'más' : 'menos') + ' polar.',
            '¿Qué valor de $\\Delta EN$ tiene el enlace ' + (mas ? 'más' : 'menos') + ' polar de ' + ceT(id) + '?'][f],
          conv: enConv(elsDe(id)), ans, u: '', dis,
          fig: figSi({ kind: 'lewis', id }),
          sol: S('Identifica los tipos de enlace de la molécula, calcula $\\Delta EN$ de cada uno y compara.',
            [t.map(x => bond(x.a, x.b, x.o) + tx`:\ |${enT(x.a)} - ${enT(x.b)}| = ${Q.n(x.dEN, 1)}`)], tx`${bond(e.a, e.b, e.o)}:\ \Delta EN = ${Q.n(ans, 1)}`),
          verif: { f: 'dEN', args: [e.a, e.b], res: ans },
          key: 'mpol|' + id + '|' + (mas ? 1 : 0) + '|' + f, especies: [id]
        });
      } },
      // 9 · Diagrama de partículas de un gas diatómico: dentro y entre moléculas
      { d: 2, kind: 'grafica', tipo: 'Enlace dentro de la molécula y fuerzas entre moléculas', gen: R => {
        const id = R.pick(['H2', 'N2', 'O2', 'F2', 'Cl2', 'HCl', 'HBr', 'CO']), n = R.int(5, 8), f = R.int(0, 1);
        const e = enlacesDe(id)[0], pol = E.dEN(e.a, e.b) > 0;
        const tipo = 'covalente ' + (pol ? 'polar' : 'no polar') + ' ' + ORD_T[e.o];
        return K.rep(R, {
          q: (f ? 'La figura muestra moléculas de ' + ceT(id) + ' en estado gaseoso. ¿Qué une a los átomos DENTRO de cada molécula y qué actúa ENTRE moléculas vecinas?' : 'En el recuadro hay ' + n + ' moléculas de ' + ceT(id) + ' (gas). ¿Qué describe correctamente las interacciones?'),
          conv: crit(),
          fig: { kind: 'particulas', cajas: [{ titulo: 'Gas', estado: 'g', especies: [{ id, n }] }] },
          ok: 'Dentro: enlace ' + tipo + ' ($' + bond(e.a, e.b, e.o) + '$); entre moléculas: fuerzas intermoleculares, mucho más débiles',
          wr: [{ t: 'Dentro: enlace iónico; entre moléculas: enlaces covalentes', mis: 'u3-ionico-comparte' },
            { t: 'Dentro: fuerzas intermoleculares; entre moléculas: enlaces covalentes', mis: 'e-fim-intramolecular' },
            { t: 'Dentro: enlace covalente ' + (pol ? 'no polar' : 'polar') + '; entre moléculas: fuerzas intermoleculares', mis: 'u3-criterio-en' },
            { t: 'Dentro: enlace ' + tipo + '; entre moléculas: el mismo enlace covalente, que las une en cadenas', mis: 'e-fim-intramolecular' }],
          sol: S('Los enlaces covalentes están DENTRO de cada partícula; entre partículas solo hay fuerzas intermoleculares débiles (por eso es un gas).',
            [[tx`\Delta EN = |${enT(e.a)} - ${enT(e.b)}| = ${Q.n(E.dEN(e.a, e.b), 1)}`, tx`${bond(e.a, e.b, e.o)}:\ \text{enlace ${ORD_T[e.o]}}`]], T(tipo)),
          key: 'diat|' + id + '|' + n + '|' + f, especies: [id, e.a, e.b]
        });
      } },
      // 10 · Ordenar enlaces por polaridad
      { d: 2, kind: 'concepto', tipo: 'Ordenar enlaces por polaridad', micro: 'mc-en', gen: R => {
        const pool = PARES().filter(p => p.a !== p.b && p.te.tipo === 'covalente-polar');
        let s = null;
        for (let k = 0; k < 30 && !s; k++) { const x = K.pickN(R, pool, 3); if (new Set(x.map(p => p.te.dEN)).size === 3) s = x; }
        if (!s) return null;
        const ord = s.slice().sort((a, b) => a.te.dEN - b.te.dEN);
        const bt = p => (p.b === 'H' ? bond(p.a, 'H', 1) : p.a === 'H' ? bond(p.b, 'H', 1) : bond(p.a, p.b, 1));
        const txo = o => '$' + o.map(bt).join(' < ') + '$';
        const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
        const masa = p => ELM(p.a).z + ELM(p.b).z;
        const porMasa = s.slice().sort((a, b) => masa(a) - masa(b));
        const wr = perms.slice(1).map(pm => { const o = pm.map(i => ord[i]); const inv = pm.join('') === '210'; const pm2 = o.every((x, i) => x === porMasa[i]); return { t: txo(o), mis: inv ? 'e-tendencia-invertida' : pm2 ? 'u3-delta-masa' : 'u3-criterio-en' }; });
        const els = []; s.forEach(p => [p.a, p.b].forEach(e => { if (!els.includes(e)) els.push(e); }));
        return tt(R, {
          q: 'Ordena estos enlaces de MENOR a MAYOR polaridad: ' + s.map(p => '$' + bt(p) + '$').join(', ') + '.',
          conv: enConv(els), ok: txo(ord), wr,
          why: { ok: 'La polaridad de un enlace crece con la diferencia de electronegatividad entre sus átomos.',
            wr: [{ t: 'Es más polar el enlace cuya suma de electronegatividades es mayor.', mis: 'u3-suma-en' }, { t: 'Es más polar el enlace entre los átomos más pesados.', mis: 'u3-delta-masa' }, { t: 'Todos los enlaces covalentes polares son igual de polares.', mis: 'u3-criterio-en' }] },
          sol: S('Calcula $\\Delta EN$ de cada enlace y ordénalos.', [ord.map(p => bt(p) + tx`:\ \Delta EN = ${Q.n(p.te.dEN, 1)}`)], ord.map(bt).join(' < ')),
          key: 'ordp|' + ord.map(p => p.a + p.b).join(','), especies: els
        });
      } },
      // 11 · Deducir el orden de enlace con el octeto (varios pasos)
      { d: 3, kind: 'pasos', tipo: 'Deducir si un enlace es simple, doble o triple', micro: 'mc-lewis', gen: R => {
        const L1 = [['O2', 0, 1], ['N2', 0, 1], ['CO2', 0, 1], ['HCN', 0, 2], ['C2H2', 0, 1], ['C2H4', 0, 1], ['HCHO', 0, 3], ['CO', 0, 1], ['CS2', 0, 1]];
        const pk = R.pick(L1), id = pk[0], r = MOL()[id];
        const en = r.enlaces.find(e => (e[0] === pk[1] && e[1] === pk[2]) || (e[1] === pk[1] && e[0] === pk[2]));
        const a = r.atomos[pk[1]].el, b = r.atomos[pk[2]].el, o = en[2];
        const elec = R.int(0, 1) === 1, f = R.int(0, 1);
        const ans = elec ? 2 * o : o, tot = E.lewis(id).electrones;
        const dis = elec ? [{ v: o, mis: 'u3-pares-vs-electrones' }, { v: 2, mis: 'u3-multiple-cuenta-uno' }, { v: 2 * o + 2, mis: 'e-lewis-conteo' }, { v: 8, mis: 'm-octeto-proposito' }]
          : [{ v: 1, mis: 'u3-multiple-cuenta-uno' }, { v: 2 * o, mis: 'u3-pares-vs-electrones' }, { v: o + 1, mis: 'e-lewis-conteo' }, { v: o - 1, mis: 'e-lewis-conteo' }];
        return numI(R, {
          kind: 'pasos',
          q: (f ? 'Dibuja la estructura de Lewis de ' + ceT(id) + ' de modo que cada átomo cumpla el octeto (el hidrógeno, el dueto). ' : 'En la molécula ' + ceT(id) + ' todos los átomos cumplen el octeto, salvo el hidrógeno, que tiene dos electrones. ')
            + '¿Cuántos ' + (elec ? 'electrones se comparten' : 'pares de electrones se comparten (enlaces)') + ' entre el ' + nEl(a) + ' y el ' + nEl(b) + (a === b ? ' (entre los dos átomos de ' + nEl(a) + ')' : '') + '?',
          ans, u: '', dis, min: 1,
          sol: S('Cuenta los electrones de valencia, arma el esqueleto con enlaces simples y, si faltan electrones para los octetos, convierte pares libres en enlaces múltiples.',
            [[tx`\text{electrones de valencia: } ${tot}`, tx`\text{esqueleto con enlaces simples: } ${r.enlaces.length}\ \text{pares} = ${2 * r.enlaces.length}\ \text{e}^{-}`],
              [tx`\text{faltan electrones para los octetos} \Rightarrow ${bond(a, b, o)}\ (\text{enlace ${ORD_T[o]}})`]],
            tx`${ans}\ \text{${elec ? 'electrones' : plural(ans, 'par', 'pares')}}`),
          fig: undefined,
          key: 'orden|' + id + '|' + (elec ? 1 : 0) + '|' + f, especies: [id]
        });
      } },
      // 12 · Longitud y energía con datos (inversa)
      { d: 3, kind: 'concepto', tipo: 'Relación entre longitud y energía de enlace', gen: R => {
        const sk = R.pick(Object.keys(SETS)), it = SETS[sk].it, modo = R.int(0, 1), mayor = R.int(0, 1) === 1;
        const datos = it.map(x => '$' + bondIt(x) + '$ en ' + ceT(x[0]) + ': ' + (modo ? '$' + BE[bk(x)] + '\\ \\mathrm{kJ/mol}$' : '$' + BL[bk(x)] + '\\ \\mathrm{pm}$')).join('; ');
        // modo 0: se dan longitudes y se pide energía; modo 1: se dan energías y se pide longitud.
        const pide = modo ? (mayor ? 'el enlace MÁS LARGO' : 'el enlace MÁS CORTO') : (mayor ? 'la MAYOR energía de enlace' : 'la MENOR energía de enlace');
        const clave = modo ? (x => -BE[bk(x)] * (mayor ? 1 : -1)) : (x => -BL[bk(x)] * (mayor ? -1 : 1));
        const ok = it.slice().sort((a, b) => clave(b) - clave(a))[0];
        const inv = it.slice().sort((a, b) => clave(a) - clave(b))[0];
        const wr = it.filter(x => x !== ok).map(x => ({ t: 'El de ' + ceT(x[0]), mis: x === inv ? 'u3-largo-fuerte' : 'u3-mas-pares-mas-largo' }))
          .concat([{ t: 'Todos iguales: la energía no depende de la longitud', mis: 'u3-largo-fuerte' }, { t: 'No se puede saber sin conocer las masas molares', mis: 'u3-fim-por-masa' }, { t: 'El de la molécula con más átomos', mis: 'u3-largo-fuerte' }]);
        return tt(R, {
          q: (modo ? 'Energías de enlace: ' : 'Longitudes de enlace: ') + datos + '. Sin más datos, ¿cuál tiene ' + pide + '?',
          ok: 'El de ' + ceT(ok[0]), wr,
          why: { ok: 'Entre enlaces parecidos, el más corto es el más fuerte: los núcleos quedan más cerca de los electrones compartidos.',
            wr: [{ t: 'El enlace más largo es el más fuerte porque los átomos tienen más espacio.', mis: 'u3-largo-fuerte' }, { t: 'La energía de enlace depende solo de la masa de los átomos.', mis: 'u3-fim-por-masa' }, { t: 'Más pares compartidos alargan el enlace.', mis: 'u3-mas-pares-mas-largo' }] },
          sol: S('Más corto $\\Leftrightarrow$ más fuerte: invierte el orden de los datos.',
            [it.map(x => bondIt(x) + tx`:\ ${BL[bk(x)]}\ \mathrm{pm};\ ${BE[bk(x)]}\ \mathrm{kJ/mol}`)], tx`\ce{${ok[0]}}`),
          key: 'le|' + sk + '|' + modo + '|' + (mayor ? 1 : 0) + '|' + K.shuf(R, [0, 1, 2]).join(''), especies: it.map(x => x[0])
        });
      } },
      // 13 · Lewis dibujada: ¿qué enlace es el más polar?
      { d: 2, kind: 'grafica', tipo: 'Enlace más polar en una estructura de Lewis', micro: 'mc-en', gen: R => {
        const pool = NEUTRAS().filter(id => { const t = tiposDe(id); if (t.length < 2) return false; const ds = t.map(x => x.dEN).sort((a, b) => b - a); return ds[0] > ds[1]; });
        const id = R.pick(pool), f = R.int(0, 1), t = tiposDe(id).slice().sort((a, b) => b.dEN - a.dEN), e = t[0];
        const pesado = t.slice().sort((a, b) => (ELM(b.a).z + ELM(b.b).z) - (ELM(a.a).z + ELM(a.b).z))[0];
        const wr = t.slice(1).map(x => ({ t: 'El enlace $' + bond(x.a, x.b, x.o) + '$', mis: x === pesado ? 'u3-delta-masa' : x.o > 1 ? 'u3-multiple-cuenta-uno' : 'e-tendencia-invertida' }))
          .concat([{ t: 'Todos los enlaces son igual de polares', mis: 'u3-criterio-en' }, { t: 'Ninguno: en una molécula covalente no hay enlaces polares', mis: 'u3-criterio-en' }, { t: 'No se puede saber sin conocer la geometría', mis: 'm-enlace-polar-molecula-polar' }]);
        return K.rep(R, {
          q: (f ? 'La figura muestra la estructura de Lewis de ' + ceT(id) + '. ¿Cuál de sus enlaces es el más polar?' : '¿Qué enlace de la molécula ' + ceT(id) + ' (estructura de Lewis en la figura) tiene mayor polaridad?'),
          conv: enConv(elsDe(id)), fig: figSi({ kind: 'lewis', id }) || { kind: 'particulas', cajas: [{ titulo: 'Moléculas de la sustancia', estado: 'g', especies: [{ id, n: 3 }] }] },
          ok: 'El enlace $' + bond(e.a, e.b, e.o) + '$', wr,
          sol: S('La polaridad de cada enlace depende solo de la diferencia de electronegatividad de sus dos átomos (no de la geometría).',
            [t.map(x => bond(x.a, x.b, x.o) + tx`:\ \Delta EN = ${Q.n(x.dEN, 1)}`)], bond(e.a, e.b, e.o)),
          key: 'lpol|' + id + '|' + f, especies: [id]
        });
      } },
      // 14 · Contar enlaces polares (y no polares) de una molécula
      { d: 3, kind: 'pasos', tipo: 'Contar los enlaces polares de una molécula', micro: 'mc-en', gen: R => {
        const pool = NEUTRAS().filter(id => E.preguntable(id, 'lewis') && MOL()[id].atomos.length > 1 && enlacesDe(id).every(e => sinZona(e) && !(e.a !== e.b && E.dEN(e.a, e.b) === 0)));
        const id = R.pick(pool), pide = R.int(0, 1), f = R.int(0, 1);
        const en = enlacesDe(id), pol = en.filter(e => E.dEN(e.a, e.b) > 0), np = en.filter(e => E.dEN(e.a, e.b) === 0);
        const ans = pide ? np.length : pol.length;
        const porOrden = (pide ? np : pol).reduce((s, e) => s + e.o, 0);
        const polar = E.polaridad(id);
        const dis = [{ v: porOrden, mis: 'u3-multiple-cuenta-uno' }, { v: en.length, mis: 'u3-criterio-en' }, { v: pide ? pol.length : np.length, mis: 'u3-criterio-en' }];
        if (!pide && polar === false) dis.unshift({ v: 0, mis: 'm-enlace-polar-molecula-polar' });
        return numI(R, {
          kind: 'pasos',
          q: (f ? 'En la molécula ' + ceT(id) + ', ¿cuántos enlaces son covalentes ' + (pide ? 'NO POLARES' : 'POLARES') + '?' : 'Clasifica cada enlace de ' + ceT(id) + ' con el criterio de esta app. ¿Cuántos son ' + (pide ? 'no polares' : 'polares') + '?')
            + ' (Cuenta cada enlace doble o triple como un solo enlace.)',
          conv: crit() + ' ' + enConv(elsDe(id)), ans, u: '', dis, min: 0,
          fig: figSi({ kind: 'lewis', id }),
          sol: S('Haz la estructura de Lewis, recorre cada enlace y calcula su $\\Delta EN$.',
            [tiposDe(id).map(x => tx`${x.n} \times ${bond(x.a, x.b, x.o)}:\ \Delta EN = ${Q.n(x.dEN, 1)}\ (\text{${x.dEN > 0 ? 'polar' : 'no polar'}})`)],
            tx`${ans}\ \text{${plural(ans, 'enlace', 'enlaces')} ${pide ? 'no polares' : 'polares'}}`,
            { verif: polar === false && pol.length ? 'Ojo: la molécula tiene enlaces polares aunque, por su geometría, la molécula sea no polar.' : undefined }),
          key: 'npol|' + id + '|' + pide + '|' + f, especies: [id]
        });
      } },
      // 15 · Tipo de sustancia desde sus propiedades
      { d: 3, kind: 'concepto', tipo: 'Iónica o molecular según sus propiedades', gen: R => {
        const D = [['NaCl', 'i', 801, 1], ['KCl', 'i', 770, 1], ['KF', 'i', 858, 1], ['NaF', 'i', 993, 1], ['BaCl2', 'i', 962, 1], ['CaF2', 'i', 1418, 0], ['MgO', 'i', 2852, 0],
          ['CCl4', 'm', -23, 0], ['CH4', 'm', -182, 0], ['C6H12O6', 'm', 146, 1], ['I2', 'm', 114, 0], ['H2O', 'm', 0, 1], ['CHCl3', 'm', -64, 0]];
        const x = R.pick(D), f = R.int(0, 1), io = x[1] === 'i';
        const props = 'funde a $' + x[2] + '\\ ^{\\circ}\\mathrm{C}$; el sólido no conduce la corriente' + (io ? ', pero fundido sí la conduce' : ' y fundido (líquido) tampoco') + (x[3] ? (io ? '; se disuelve en agua y la disolución conduce' : '; ' + (x[0] === 'H2O' ? 'el líquido puro casi no conduce' : 'se disuelve en agua, pero la disolución no conduce')) : '; casi no se disuelve en agua');
        const ok = io ? 'Iónica: una red de iones unidos por atracciones fuertes' : 'Molecular: moléculas covalentes unidas entre sí por fuerzas intermoleculares débiles';
        const wr = [{ t: io ? 'Molecular: moléculas covalentes unidas por fuerzas intermoleculares débiles' : 'Iónica: una red de iones unidos por atracciones fuertes', mis: io ? 'm-nacl-moleculas' : 'u3-ionico-conduce-solido' },
          { t: 'Iónica, formada por moléculas neutras con carga', mis: 'm-nacl-moleculas' },
          { t: 'Molecular, con enlaces iónicos entre una molécula y otra', mis: 'e-fim-intramolecular' },
          { t: 'Metálica: átomos con electrones libres', mis: 'u3-electrones-libres-ionico' }];
        return tt(R, {
          q: (f ? 'Una sustancia blanca o incolora ' : 'Una muestra de una sustancia pura ') + props + '. ¿Qué tipo de sustancia es?',
          ok, wr,
          why: { ok: io ? 'Un punto de fusión alto exige vencer atracciones fuertes; que conduzca fundida indica iones que se mueven.' : 'Funde a baja temperatura porque solo se vencen fuerzas débiles entre moléculas, y no tiene iones que transporten carga.',
            wr: [{ t: 'Todas las sustancias sólidas a temperatura ambiente son iónicas.', mis: 'u3-ionico-conduce-solido' }, { t: 'Al fundir una sustancia molecular se rompen sus enlaces covalentes.', mis: 'm-hervir-rompe-enlaces' }, { t: 'Si no conduce en estado sólido, no puede ser iónica.', mis: 'u3-ionico-conduce-solido' }] },
          sol: S('Combina las pistas: temperatura de fusión (fuerza de las atracciones) y conductividad (¿hay iones móviles?).',
            [[tx`\text{Punto de fusión: } ${x[2]}\ ^{\circ}\mathrm{C}\ (\text{${x[2] > 500 ? 'alto' : 'bajo'}})`, tx`\text{conduce fundido: ${io ? 'sí' : 'no'}} \Rightarrow \text{${io ? 'hay iones' : 'no hay iones'}}`], [tx`\text{Ejemplo real: } \ce{${x[0]}}`]],
            T(io ? 'sustancia iónica' : 'sustancia molecular')),
          key: 'tipos|' + x[0] + '|' + f, especies: [x[0]]
        });
      } }
    ]
  };
})();
