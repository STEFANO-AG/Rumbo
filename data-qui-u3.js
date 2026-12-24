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
      exp: tx`Un no metal (sin carga formal) forma tantos enlaces como electrones le faltan para el octeto: $8 - (\text{electrones de valencia})$. El oxígeno tiene 6 y forma 2 enlaces ($\ce{H2O}$); el nitrógeno tiene 5 y forma 3 ($\ce{NH3}$); el carbono, 4 y 4 ($\ce{CH4}$). El hidrógeno es la excepción: busca 2 electrones, no 8, y forma 1 enlace.` },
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
      exp: tx`Primero se compara el tipo de fuerza intermolecular: puente de hidrógeno, dipolo-dipolo y London, de más a menos fuerte. Ese orden vale con masas parecidas; una molécula mucho más grande puede ganar solo con London. $\ce{H2O}$ ($18\ \mathrm{g/mol}$) hierve a $100\ ^{\circ}\mathrm{C}$ y $\ce{H2S}$ ($34\ \mathrm{g/mol}$) a $-60\ ^{\circ}\mathrm{C}$: el agua forma puentes de hidrógeno.` },
    'u3-semejante': { tipo: 'conceptual', tema: 'qu35', t: 'Creer que cualquier sustancia se disuelve en cualquier disolvente, sin mirar la polaridad.',
      exp: tx`Semejante disuelve a semejante: las sustancias iónicas y polares se disuelven en disolventes polares como el agua; las no polares, en disolventes no polares como $\ce{CCl4}$. El $\ce{I2}$ casi no se disuelve en agua y sí en $\ce{CCl4}$; el $\ce{NaCl}$ hace lo contrario.` },
    'u3-ion-orientacion': { tipo: 'conceptual', tema: 'qu35', t: 'Orientar mal las moléculas de agua alrededor de un ion.',
      exp: tx`El agua es polar: el oxígeno lleva $\delta^{-}$ y los hidrógenos $\delta^{+}$. Alrededor de un catión ($\ce{Na+}$) las moléculas apuntan el OXÍGENO hacia el ion; alrededor de un anión ($\ce{Cl-}$), los HIDRÓGENOS. Es la interacción ion-dipolo.` },
    'u3-disuelve-atomos': { tipo: 'conceptual', tema: 'qu35', t: 'Creer que al disolverse un compuesto iónico quedan átomos neutros (o unidades fórmula enteras) en el agua.',
      exp: tx`Al disolverse, la red se separa en IONES que conservan su carga: el $\ce{NaCl}$ da $\ce{Na+}$ y $\ce{Cl-}$ sueltos, cada uno rodeado de moléculas de agua (interacción ion-dipolo). Por eso la disolución conduce la corriente. No aparecen átomos neutros de sodio ni de cloro, ni «moléculas» de $\ce{NaCl}$.` },
    'u3-ph-sin-donador': { tipo: 'conceptual', tema: 'qu35', t: 'Creer que basta con tener N, O o F para que una sustancia forme puentes de hidrógeno entre sus propias moléculas.',
      exp: tx`Además hace falta un $\ce{H}$ unido DIRECTAMENTE a $\ce{N}$, $\ce{O}$ o $\ce{F}$. El metanal, $\ce{HCHO}$, tiene un oxígeno con pares libres, pero sus hidrógenos están unidos al carbono: entre moléculas de metanal no hay puentes de hidrógeno (hierve a $-19\ ^{\circ}\mathrm{C}$; el metanol, $\ce{CH3OH}$, con su $\ce{O}{-}\ce{H}$, a $65\ ^{\circ}\mathrm{C}$).` },
    'u3-ph-ambas': { tipo: 'conceptual', tema: 'qu35', t: 'Creer que, para formar un puente de hidrógeno, las dos moléculas deben tener un H unido a N, O o F.',
      exp: tx`Basta con que UNA molécula aporte el $\ce{H}$ unido a $\ce{N}$, $\ce{O}$ o $\ce{F}$ (donador) y que la otra tenga un $\ce{N}$, $\ce{O}$ o $\ce{F}$ con par libre (aceptor). El agua y el metanal, $\ce{HCHO}$, forman puentes de hidrógeno: el $\ce{H}$ de un enlace $\ce{O}{-}\ce{H}$ del agua se orienta hacia el oxígeno del metanal.` }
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
        const f0 = R.int(0, 1);
        // Solo las sales solubles se «disuelven» en agua (sin reaccionar); las demás se funden (CaF2 y MgO son poco solubles; los óxidos de metales alcalinos y alcalinotérreos reaccionan con el agua).
        const soluble = ['KCl', 'NaCl', 'NaF', 'KF', 'BaCl2'].includes(c.id), f = pr === 0 && !soluble ? 1 : f0;
        const fd = soluble ? 'fundido o disuelto' : 'fundido', fd2 = soluble ? 'fundirse o disolverse' : 'fundirse';
        const P = [
          { q: f ? 'El ' + ceT(c.id) + ' sólido no conduce la corriente eléctrica, pero fundido sí la conduce. ¿Por qué?' : '¿Por qué una disolución acuosa de ' + ceT(c.id) + ' conduce la corriente y el sólido seco no?',
            ok: 'En el sólido los iones están fijos en la red; ' + fd + ', los iones se mueven y transportan la carga',
            wr: [{ t: 'Al ' + fd2 + ' se liberan electrones que se mueven como en un metal', mis: 'u3-electrones-libres-ionico' },
              { t: 'En el sólido no hay iones: aparecen recién al ' + (soluble ? 'fundirlo o disolverlo' : 'fundirlo'), mis: 'u3-ionico-comparte' },
              { t: 'Al ' + fd2 + ' se rompen sus moléculas en átomos con carga', mis: 'm-nacl-moleculas' },
              { t: 'El sólido también conduce, pero tan poco que no se nota', mis: 'u3-ionico-conduce-solido' }],
            why: { ok: 'Una corriente eléctrica es carga en movimiento; en el compuesto iónico la carga la llevan los iones.',
              wr: [{ t: 'Una corriente eléctrica siempre la llevan electrones libres.', mis: 'u3-electrones-libres-ionico' },
                { t: 'Al calentarse, las partículas crecen y se tocan entre sí.', mis: 'm-particulas-crecen' },
                { t: 'Disolver es un cambio químico que fabrica partículas nuevas con carga.', mis: 'm-disolver-quimico' }] },
            res: 'los iones se mueven solo ' + fd },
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
        const cat = c.nC + ' ' + plural(c.nC, 'ion', 'iones') + ' ' + ceT(c.ic), an = c.nA + ' ' + plural(c.nA, 'ion', 'iones') + ' ' + ceT(c.ia);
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
          q: (f ? 'Calcula la diferencia de electronegatividad del enlace entre ' : '¿Cuánto vale $\\Delta EN$ para el enlace entre ') + nEl(p.a) + ' ($EN = ' + enT(p.a) + '$) y ' + nEl(p.b) + ' ($EN = ' + enT(p.b) + '$)' + (f ? '.' : '?'),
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
  const conEN = id => MOL()[id].atomos.every(a => ELM(a.el) && ELM(a.el).en != null);
  const NEUTRAS = () => una('neutras', () => Object.keys(MOL()).filter(id => !MOL()[id].carga && conEN(id)));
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
          simbolico: tx`En Lewis, cada par compartido se dibuja como una línea: $\ce{H}{-}\ce{H}$ y $\ce{Cl}{-}\ce{Cl}$ (cada cloro, además, con tres pares libres). Un átomo de no metal suele formar $8 - (\text{electrones de valencia})$ enlaces: $\ce{O}$ 2, $\ce{N}$ 3, $\ce{C}$ 4. El $\ce{H}$ busca 2 electrones, no 8: forma 1.`,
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
          simbolico: tx`$\ce{NH3 + H+ -> NH4+}$. Algunos libros marcan el enlace dativo con una flecha del donador al aceptor mientras se forma; en la estructura final se dibuja como cualquier enlace. Otros ejemplos: $\ce{H2O + H+ -> H3O+}$ y el monóxido de carbono, $\ce{C}{\equiv}\ce{O}$, donde el oxígeno aporta cuatro de los seis electrones del triple enlace y el carbono, dos.`,
          fig: { kind: 'lewis', id: 'NH4^+', cf: true } },
        { t: '5. Longitud y energía de enlace',
          macro: tx`Romper el triple enlace del $\ce{N2}$ exige mucha más energía ($941\ \mathrm{kJ/mol}$) que romper el enlace simple del $\ce{F2}$ ($157\ \mathrm{kJ/mol}$).`,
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
        const wr = [], ad = (t, m) => { if (t !== ok && !wr.some(w => w.t === t)) wr.push({ t, mis: m }); };
        ad(desc(c.s + c.d + c.t, 0, 0, l + c.d + 2 * c.t), 'u3-multiple-cuenta-uno'); ad(desc(c.s, c.d, c.t, l + 1), 'e-lewis-conteo');
        if (l > 0) ad(desc(c.s, c.d, c.t, l - 1), 'e-lewis-conteo');
        if (c.t) ad(desc(c.s, c.d + 1, c.t - 1, l + 1), 'u3-multiple-cuenta-uno');
        else if (c.d) ad(desc(c.s, c.d - 1, c.t + 1, Math.max(0, l - 1)), 'u3-multiple-cuenta-uno');
        if (lc != null && lc !== l) ad(desc(c.s, c.d, c.t, lc), 'e-lewis-conteo');
        ad(desc(c.s, c.d, c.t, l + 2), 'e-lewis-conteo');
        if (c.s > 0) ad(desc(c.s - 1, c.d + 1, c.t, Math.max(0, l - 1)), 'e-lewis-conteo');
        ad(desc(c.s + 1, c.d, c.t, l), 'e-lewis-conteo');
        ad(desc(c.s, c.d, c.t, l + 3), 'e-lewis-conteo');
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
        const vis = {}, pool = [];
        ENLACES().forEach(e => { const k = [e.a, e.b].sort().join(''); if (e.dEN > 0 && !vis[k]) { vis[k] = 1; pool.push({ a: e.a, b: e.b, te: { dEN: e.dEN } }); } });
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
        const id = R.pick(['O2', 'N2', 'CO2', 'HCN', 'C2H2', 'C2H4', 'HCHO', 'CO', 'CS2']), r = MOL()[id];
        const en = r.enlaces.reduce((m, e) => (e[2] > m[2] ? e : m), r.enlaces[0]);
        const a = r.atomos[en[0]].el, b = r.atomos[en[1]].el, o = en[2];
        const elec = R.int(0, 1) === 1, f = R.int(0, 1);
        const ans = elec ? 2 * o : o, tot = E.lewis(id).electrones;
        const dis = elec ? [{ v: o, mis: 'u3-pares-vs-electrones' }, { v: 2, mis: 'u3-multiple-cuenta-uno' }, { v: 2 * o + 2, mis: 'e-lewis-conteo' }, { v: 8, mis: 'm-octeto-proposito' }]
          : [{ v: 1, mis: 'u3-multiple-cuenta-uno' }, { v: 2 * o, mis: 'u3-pares-vs-electrones' }, { v: o + 1, mis: 'e-lewis-conteo' }, { v: o - 1, mis: 'e-lewis-conteo' }];
        return numI(R, {
          kind: 'pasos',
          q: (f ? 'Dibuja la estructura de Lewis de ' + ceT(id) + ' de modo que cada átomo cumpla el octeto' + (r.atomos.some(x => x.el === 'H') ? ' (el hidrógeno, el dueto). ' : '. ') : 'En la molécula ' + ceT(id) + ' todos los átomos cumplen el octeto' + (r.atomos.some(x => x.el === 'H') ? ', salvo el hidrógeno, que tiene dos electrones. ' : '. '))
            + '¿Cuántos ' + (elec ? 'electrones se comparten' : 'pares de electrones se comparten (enlaces)') + (a === b ? ' entre los dos átomos de ' + nEl(a) : ' entre el ' + nEl(a) + ' y el ' + nEl(b)) + '?',
          ans, u: '', dis, min: 1,
          sol: S('Cuenta los electrones de valencia, arma el esqueleto con enlaces simples y, si faltan electrones para los octetos, convierte pares libres en enlaces múltiples.',
            [[tx`\text{electrones de valencia: } ${tot}`, tx`\text{esqueleto con enlaces simples: } ${r.enlaces.length}\ \text{${plural(r.enlaces.length, 'par', 'pares')}} = ${2 * r.enlaces.length}\ \text{e}^{-}`],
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
        // clave más alta = respuesta. Modo 1: más largo = menor energía; más corto = mayor energía.
        // Modo 0: mayor energía = menor longitud; menor energía = mayor longitud.
        const clave = modo ? (x => -BE[bk(x)] * (mayor ? 1 : -1)) : (x => -BL[bk(x)] * (mayor ? 1 : -1));
        const porque = modo ? (mayor ? 'El enlace más largo es el más débil: el de menor energía de enlace es el de mayor longitud.' : 'El enlace más corto es el más fuerte: el de mayor energía de enlace es el de menor longitud.')
          : (mayor ? 'Entre enlaces parecidos, el más corto es el más fuerte: los núcleos quedan más cerca de los electrones compartidos y el de menor longitud tiene la mayor energía de enlace.' : 'Entre enlaces parecidos, el más largo es el más débil: los núcleos quedan más lejos de los electrones compartidos y el de mayor longitud tiene la menor energía de enlace.');
        const ok = it.slice().sort((a, b) => clave(b) - clave(a))[0];
        const inv = it.slice().sort((a, b) => clave(a) - clave(b))[0];
        const wr = it.filter(x => x !== ok).map(x => ({ t: 'El de ' + ceT(x[0]), mis: x === inv ? 'u3-largo-fuerte' : 'u3-mas-pares-mas-largo' }))
          .concat([{ t: 'Todos iguales: la energía no depende de la longitud', mis: 'u3-largo-fuerte' }, { t: 'No se puede saber sin conocer las masas molares', mis: 'u3-fim-por-masa' }, { t: 'El de la molécula con más átomos', mis: 'u3-largo-fuerte' }]);
        return tt(R, {
          q: (modo ? 'Energías de enlace: ' : 'Longitudes de enlace: ') + datos + '. Sin más datos, ¿cuál tiene ' + pide + '?',
          ok: 'El de ' + ceT(ok[0]), wr,
          why: { ok: porque,
            wr: [{ t: 'El enlace más largo es el más fuerte porque los átomos tienen más espacio.', mis: 'u3-largo-fuerte' }, { t: 'La energía de enlace depende solo de la masa de los átomos.', mis: 'u3-fim-por-masa' }, { t: 'Más pares compartidos alargan el enlace.', mis: 'u3-mas-pares-mas-largo' }] },
          sol: S('Más corto $\\Leftrightarrow$ más fuerte: invierte el orden de los datos.',
            [it.map(x => bondIt(x) + tx`:\ ${BL[bk(x)]}\ \mathrm{pm};\ ${BE[bk(x)]}\ \mathrm{kJ/mol}`)], tx`\ce{${ok[0]}}`),
          key: 'le|' + sk + '|' + modo + '|' + (mayor ? 1 : 0) + '|' + K.shuf(R, [0, 1, 2]).join(''), especies: it.map(x => x[0])
        });
      } },
      // 13 · Lewis dibujada: ¿qué enlace es el más (o el menos) polar?
      { d: 2, kind: 'grafica', tipo: 'Enlace más polar en una estructura de Lewis', micro: 'mc-en', gen: R => {
        const ordT = id => tiposDe(id).slice().sort((a, b) => b.dEN - a.dEN);
        const pool = una('lpol', () => NEUTRAS().filter(id => { const t = ordT(id); return t.length >= 2 && (t[0].dEN > t[1].dEN || t[t.length - 1].dEN < t[t.length - 2].dEN); }));
        const id = R.pick(pool), f = R.int(0, 2), t = ordT(id);
        const maxU = t[0].dEN > t[1].dEN, minU = t[t.length - 1].dEN < t[t.length - 2].dEN;
        const mas = maxU && (!minU || R.int(0, 1) === 1), e = mas ? t[0] : t[t.length - 1];
        const pesado = t.slice().sort((a, b) => (ELM(b.a).z + ELM(b.b).z) - (ELM(a.a).z + ELM(a.b).z))[0];
        const wr = t.filter(x => x !== e).map(x => ({ t: 'El enlace $' + bond(x.a, x.b, x.o) + '$', mis: x === pesado ? 'u3-delta-masa' : x.o > 1 ? 'u3-multiple-cuenta-uno' : 'e-tendencia-invertida' }))
          .concat([{ t: 'Todos los enlaces son igual de polares', mis: 'u3-criterio-en' }, mas ? { t: 'Ninguno: en una molécula covalente no hay enlaces polares', mis: 'u3-criterio-en' } : { t: 'El que une a los átomos de mayor masa', mis: 'u3-delta-masa' }, { t: 'No se puede saber sin conocer la geometría', mis: 'm-enlace-polar-molecula-polar' }]);
        const cual = mas ? 'MÁS polar' : 'MENOS polar';
        return K.rep(R, {
          q: ['La figura muestra la estructura de Lewis de ' + ceT(id) + '. ¿Cuál de sus enlaces es el ' + cual + '?',
            '¿Qué enlace de la molécula ' + ceT(id) + ' (estructura de Lewis en la figura) es el ' + cual + '?',
            'Observa la estructura de Lewis de ' + ceT(id) + ' en la figura y usa las electronegatividades dadas. ¿Cuál es el enlace ' + cual + '?'][f],
          conv: enConv(elsDe(id)), fig: figSi({ kind: 'lewis', id }) || { kind: 'particulas', cajas: [{ titulo: 'Moléculas de la sustancia', estado: 'g', especies: [{ id, n: 3 }] }] },
          ok: 'El enlace $' + bond(e.a, e.b, e.o) + '$', wr,
          sol: S('La polaridad de cada enlace depende solo de la diferencia de electronegatividad de sus dos átomos (no de la geometría).',
            [t.map(x => bond(x.a, x.b, x.o) + tx`:\ \Delta EN = ${Q.n(x.dEN, 1)}`)], bond(e.a, e.b, e.o)),
          key: 'lpol|' + id + '|' + (mas ? 1 : 0) + '|' + f, especies: [id]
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
        const x = R.pick(D), f = R.int(0, 2), io = x[1] === 'i';
        const props = 'funde a $' + x[2] + '\\ ^{\\circ}\\mathrm{C}$; el sólido no conduce la corriente' + (io ? ', pero fundido sí la conduce' : ' y fundido (líquido) tampoco') + (x[3] ? (io ? '; se disuelve en agua y la disolución conduce' : '; ' + (x[0] === 'H2O' ? 'el líquido puro casi no conduce' : 'se disuelve en agua, pero la disolución no conduce')) : '; casi no se disuelve en agua');
        const ok = io ? 'Iónica: una red de iones unidos por atracciones fuertes' : 'Molecular: moléculas covalentes unidas entre sí por fuerzas intermoleculares débiles';
        const wr = [{ t: io ? 'Molecular: moléculas covalentes unidas por fuerzas intermoleculares débiles' : 'Iónica: una red de iones unidos por atracciones fuertes', mis: io ? 'm-nacl-moleculas' : 'u3-ionico-conduce-solido' },
          { t: 'Iónica, formada por moléculas neutras con carga', mis: 'm-nacl-moleculas' },
          { t: 'Molecular, con enlaces iónicos entre una molécula y otra', mis: 'e-fim-intramolecular' },
          { t: 'Metálica: átomos con electrones libres', mis: 'u3-electrones-libres-ionico' }];
        return tt(R, {
          q: ['Una muestra de una sustancia pura ', 'Una sustancia blanca o incolora ', 'En el laboratorio se estudia una sustancia desconocida que '][f] + props + '. ' + (f === 2 ? '¿Qué tipo de sustancia es, con más probabilidad?' : '¿Qué tipo de sustancia es?'),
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

  // ======================================================================================
  // qu33 · Estructuras de Lewis
  // ======================================================================================
  const UNCENTRO = () => una('uncentro', () => LEWIS_OK().filter(id => MOL()[id].central && !MOL()[id].atomos.some(a => a.impar)));
  const RESON = ['O3', 'NO3^-', 'CO3^2-', 'NO2^-'];
  const ordAt = (id, i) => MOL()[id].enlaces.reduce((s, e) => s + (e[0] === i || e[1] === i ? e[2] : 0), 0);
  const cfAt = (id, i) => val(MOL()[id].atomos[i].el) - 2 * MOL()[id].atomos[i].libres - ordAt(id, i);
  const alrededor = (id, i) => 2 * MOL()[id].atomos[i].libres + 2 * ordAt(id, i);
  const sumVal = id => MOL()[id].atomos.reduce((s, a) => s + val(a.el), 0);
  const entornoTxt = (id, i) => {
    const r = MOL()[id], a = r.atomos[i], c = { 1: 0, 2: 0, 3: 0 };
    r.enlaces.forEach(e => { if (e[0] === i || e[1] === i) c[e[2]]++; });
    const en = [c[3] ? c[3] + ' ' + plural(c[3], 'enlace triple', 'enlaces triples') : null, c[2] ? c[2] + ' ' + plural(c[2], 'enlace doble', 'enlaces dobles') : null, c[1] ? c[1] + ' ' + plural(c[1], 'enlace simple', 'enlaces simples') : null].filter(Boolean).join(' y ');
    return 'forma ' + en + (a.libres ? ' y tiene ' + a.libres + ' ' + plural(a.libres, 'par libre', 'pares libres') : ' y no tiene ningún par libre');
  };
  const fracTex = v => { for (const d of [1, 2, 3]) { const n = Math.round(v * d); if (Math.abs(n / d - v) < 1e-9) return d === 1 ? String(n) : '\\tfrac{' + n + '}{' + d + '}'; } return Q.n(v, 2); };
  const cargaTxt = q => (q ? ' (carga $' + (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '-') + '$)' : '');

  C.qu33 = {
    objetivo: [
      'Escribir símbolos de Lewis de átomos e iones y contar los electrones de valencia de moléculas e iones poliatómicos.',
      'Dibujar estructuras de Lewis paso a paso: átomo central, esqueleto, octetos y enlaces múltiples.',
      'Reconocer las excepciones al octeto (incompleto, expandido, número impar de electrones) sin pensar que el octeto es un «propósito» de los átomos.',
      'Calcular cargas formales y explicar la resonancia como una sola estructura real (híbrido).'
    ],
    teoria: K.teo({
      intro: tx`<p>Una estructura de Lewis es un plano de la molécula hecho solo con los electrones de valencia: muestra qué átomos están unidos, con cuántos pares y dónde quedan los pares libres. A partir de ella se predicen la forma (RPECV), la polaridad y las fuerzas entre moléculas, así que vale la pena dibujarlas con método.</p>`,
      ideas: [
        { t: '1. Símbolos de Lewis',
          macro: tx`Los elementos de un mismo grupo forman compuestos con fórmulas parecidas ($\ce{H2O}$ y $\ce{H2S}$; $\ce{NH3}$ y $\ce{PH3}$) porque tienen el mismo número de electrones de valencia.`,
          submicro: tx`Solo los electrones de la capa externa participan en los enlaces. Se dibujan como puntos alrededor del símbolo, uno por lado antes de empezar a aparearlos.`,
          simbolico: tx`Grupos 1, 2, 13–18: 1, 2, 3, 4, 5, 6, 7 y 8 puntos. El nitrógeno tiene 5 (un par y tres solitarios): forma 3 enlaces. Un anión gana puntos y va entre corchetes con su carga; un catión de los grupos 1 y 2 queda sin puntos.`,
          fig: { kind: 'lewis', id: 'N' } },
        { t: '2. Cómo dibujar una estructura de Lewis',
          macro: tx`Las estructuras de Lewis no se «ven»: son un modelo, pero explican datos medibles, como que el $\ce{CO2}$ es lineal y el $\ce{H2O}$ angular.`,
          submicro: tx`1) Suma los electrones de valencia (suma la carga si es anión; réstala si es catión). 2) Elige el átomo central: el menos electronegativo, nunca el $\ce{H}$. 3) Une con enlaces simples. 4) Completa los octetos de los átomos externos. 5) Pon lo que sobre en el átomo central. 6) Si el central no completa su octeto, convierte pares libres de los vecinos en enlaces dobles o triples.`,
          simbolico: tx`$\ce{CO2}$: $4 + 2(6) = 16$ electrones. Esqueleto $\ce{O}{-}\ce{C}{-}\ce{O}$ (4 e), octetos de los $\ce{O}$ (12 e): se acabaron y el $\ce{C}$ tiene solo 4. Se forman dos dobles enlaces: $\ce{O}{=}\ce{C}{=}\ce{O}$, con 2 pares libres en cada oxígeno. Iones: $\ce{NH4+}$, $5 + 4 - 1 = 8$; $\ce{CO3^2-}$, $4 + 18 + 2 = 24$.`,
          fig: { kind: 'lewis', id: 'CO2' } },
        { t: '3. El octeto y sus excepciones',
          macro: tx`El $\ce{BF3}$, el $\ce{PCl5}$ y el $\ce{SF6}$ son sustancias reales y estables, aunque sus átomos centrales no tengan 8 electrones alrededor.`,
          submicro: tx`La regla del octeto describe lo que SUELE resultar (8 electrones como un gas noble), no un objetivo de los átomos: se enlazan porque el sistema enlazado tiene menos energía. Excepciones: octeto incompleto ($\ce{B}$ en $\ce{BF3}$ con 6, $\ce{Be}$ en $\ce{BeCl2}$ con 4); octeto expandido, solo desde el tercer período ($\ce{P}$ en $\ce{PCl5}$ con 10, $\ce{S}$ en $\ce{SF6}$ con 12, $\ce{Xe}$ en $\ce{XeF4}$ con 12); y número impar de electrones ($\ce{NO}$, $\ce{NO2}$). $\ce{C}$, $\ce{N}$, $\ce{O}$ y $\ce{F}$ nunca pasan de 8.`,
          simbolico: tx`Electrones alrededor de un átomo $= 2 \times (\text{pares libres}) + 2 \times (\text{pares compartidos})$. En $\ce{SF6}$: $0 + 2 \times 6 = 12$. En $\ce{BF3}$: $0 + 2 \times 3 = 6$.`,
          fig: { kind: 'lewis', id: 'SF6' } },
        { t: '4. Carga formal',
          macro: tx`El monóxido de carbono, $\ce{CO}$, es una molécula neutra, pero su estructura de Lewis tiene un $-1$ en el carbono y un $+1$ en el oxígeno: son cargas «de contabilidad», no iones.`,
          submicro: tx`La carga formal compara los electrones de valencia del átomo libre con los que le «tocan» en la estructura: todos sus pares libres y la MITAD de los electrones de sus enlaces. Entre varias estructuras posibles, la mejor es la de cargas formales más pequeñas, con la negativa en el átomo más electronegativo.`,
          simbolico: tx`$CF = V - L - \tfrac{B}{2}$ ($V$: electrones de valencia; $L$: electrones en pares libres; $B$: electrones de enlace). El $\ce{N}$ de $\ce{NH4+}$: $5 - 0 - \tfrac{8}{2} = +1$. La suma de las cargas formales es la carga de la especie. No es lo mismo que el número de oxidación.`,
          fig: { kind: 'lewis', id: 'CO', cf: true } },
        { t: '5. Resonancia',
          macro: tx`Los tres enlaces nitrógeno-oxígeno del ion nitrato, $\ce{NO3-}$, miden exactamente lo mismo ($124\ \mathrm{pm}$), entre lo que mide un simple y un doble.`,
          submicro: tx`Una sola estructura de Lewis pondría un doble enlace y dos simples, pero el doble puede ir en cualquiera de los tres oxígenos. La especie real es UNA: un híbrido con los electrones del doble enlace repartidos entre las tres posiciones. No salta de una forma a otra.`,
          simbolico: tx`Se dibujan las estructuras resonantes unidas por $\leftrightarrow$. Orden de enlace promedio en $\ce{NO3-}$: $\dfrac{2 + 1 + 1}{3} = \tfrac{4}{3}$; en $\ce{O3}$: $\dfrac{2 + 1}{2} = \tfrac{3}{2}$. Ejemplos: $\ce{O3}$, $\ce{NO3-}$, $\ce{NO2-}$, $\ce{CO3^2-}$.`,
          fig: { kind: 'lewis', id: 'NO3^-', resonancia: true, cf: true } }
      ],
      regla: tx`Electrones de valencia totales $=\sum V - \text{carga}$. Central: el menos electronegativo (nunca $\ce{H}$). Octetos primero en los átomos externos; si faltan, enlaces múltiples. $CF = V - L - \tfrac{B}{2}$, y la suma de las $CF$ es la carga.`,
      si: ['Antes de predecir geometría, polaridad o fuerzas intermoleculares.', 'Para elegir entre estructuras posibles: cargas formales mínimas.', 'Cuando el doble enlace puede ir en varias posiciones equivalentes: resonancia.'],
      no: ['No expandas el octeto de $\\ce{C}$, $\\ce{N}$, $\\ce{O}$ o $\\ce{F}$.', 'No confundas carga formal con número de oxidación.', 'En esta app no se pregunta la estructura de Lewis de $\\ce{SO4^2-}$, $\\ce{PO4^3-}$, $\\ce{ClO4-}$, $\\ce{SO2}$ ni $\\ce{SO3}$: los libros proponen estructuras distintas (octeto expandido o cargas formales). Su geometría sí se puede preguntar.'],
      porque: tx`Cada par de electrones, libre o compartido, ocupa una región alrededor del átomo. Contar bien los electrones y repartirlos cumpliendo el octeto (cuando se puede) reproduce las fórmulas y conectividades reales; la carga formal y la resonancia afinan la estructura cuando hay varias posibles.`,
      convenciones: [tx`Una línea es un par compartido; dos puntos sobre un átomo, un par libre. Los iones poliatómicos van entre corchetes con la carga afuera: $[\ce{NH4}]^{+}$.`,
        tx`Las cargas formales se escriben pequeñas junto al átomo, con el signo antes del número: $+1$, $-1$.`,
        tx`Las estructuras resonantes se unen con $\leftrightarrow$ (flecha de doble punta), nunca con flechas de equilibrio.`]
    }),
    ej: [[0, 4], [4, 6], [9, 2]],
    errores: [
      tx`Olvidar la carga del ion al contar electrones: en un anión se SUMA ($\ce{CO3^2-}$: $24$) y en un catión se RESTA ($\ce{NH4+}$: $8$).`,
      tx`Poner el hidrógeno o el átomo más electronegativo en el centro.`,
      tx`Creer que el octeto se cumple siempre: $\ce{BF3}$, $\ce{PCl5}$, $\ce{SF6}$ y $\ce{NO}$ son excepciones reales.`,
      tx`Pensar que los átomos se enlazan «para completar el octeto»: se enlazan porque baja la energía.`,
      tx`Expandir el octeto de un átomo del segundo período (por ejemplo, un $\ce{N}$ con cinco enlaces).`,
      tx`Calcular la carga formal contando todos los electrones del enlace (eso se parece al número de oxidación): se cuenta la MITAD.`,
      tx`Interpretar la resonancia como un cambio rápido entre estructuras: la especie real es un solo híbrido.`
    ],
    preguntas: [
      // 1 · Electrones de valencia de una molécula o ion
      { d: 1, kind: 'problema', tipo: 'Electrones de valencia totales', micro: 'mc-lewis', gen: R => {
        const id = R.pick(Object.keys(MOL()).filter(x => MOL()[x].atomos.length > 1)), f = R.int(0, 1);
        const q = MOL()[id].carga || 0, sv = sumVal(id), ans = sv - q;
        const zs = MOL()[id].atomos.reduce((s, a) => s + ELM(a.el).z, 0);
        const dis = [{ v: sv, mis: 'e-lewis-conteo' }, { v: sv + q, mis: 'e-lewis-conteo' }, { v: zs, mis: 'e-valencia' }, { v: ans / 2, mis: 'u3-pares-vs-electrones' }, { v: 8 * MOL()[id].atomos.filter(a => a.el !== 'H').length, mis: 'm-octeto-proposito' }];
        const comp = Q.parse(id).comp;
        return numI(R, {
          q: (f ? '¿Cuántos electrones de valencia hay en total en ' : 'Para dibujar la estructura de Lewis de ' ) + ceT(id) + (f ? '' : ', ¿cuántos electrones de valencia hay que repartir') + '?' + (q ? '' : ''),
          ans, u: '', dis, min: 1,
          sol: S('Suma los electrones de valencia de todos los átomos; luego suma la carga negativa o resta la positiva.',
            [[Object.keys(comp).map(el => tx`${comp[el]} \times ${val(el)}\ (\ce{${el}})`).join(' + ') + ' = ' + sv], q ? [tx`${sv} ${q < 0 ? '+' : '-'} ${Math.abs(q)} = ${ans}`] : [tx`\text{especie neutra: } ${ans}`]],
            tx`${ans}\ \text{electrones}`),
          verif: { f: 'lewis', args: [id], res: { electrones: ans } },
          key: 'ev|' + id + '|' + f, especies: [id]
        });
      } },
      // 2 · Puntos del símbolo de Lewis de un átomo o ion
      { d: 1, kind: 'problema', tipo: 'Símbolo de Lewis de átomos e iones', micro: 'mc-valencia', gen: R => {
        const ATS = ['H', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca', 'Br', 'I', 'Ba'];
        const IONES = ['Li^+', 'Na^+', 'K^+', 'Mg^2+', 'Ca^2+', 'Ba^2+', 'Al^3+', 'F^-', 'Cl^-', 'Br^-', 'I^-', 'O^2-', 'S^2-', 'N^3-'];
        const esIon = R.int(0, 2) === 0, id = esIon ? R.pick(IONES) : R.pick(ATS), f = R.int(0, 1);
        const el = id.replace(/\^.*/, ''), q = esIon ? Q.parse(id).carga : 0, v = val(el), ans = esIon ? (q > 0 ? 0 : 8) : v;
        const dis = esIon ? [{ v, mis: 'e-electrones-ion' }, { v: v - q, mis: 'u3-transfer-invertida' }, { v: q > 0 ? 8 : 0, mis: 'u3-lewis-cation' }, { v: ELM(el).z - q, mis: 'e-valencia' }]
          : [{ v: ELM(el).z, mis: 'e-valencia' }, { v: 8 - v, mis: 'u3-covalencia-valencia' }, { v: ELM(el).periodo, mis: 'e-grupo-periodo' }, { v: ELM(el).grupo, mis: 'e-grupo-periodo' }];
        return numI(R, {
          q: (f ? '¿Cuántos puntos (electrones) se dibujan alrededor del símbolo de Lewis ' : 'En el símbolo de Lewis ') + (esIon ? 'del ion ' : 'de un átomo de ' + nEl(el) + ', ') + ceT(id) + (f ? '?' : ', ¿cuántos electrones de valencia se representan con puntos?'),
          ans, u: '', dis, min: 0, max: 8,
          fig: undefined,
          sol: S('Los puntos son los electrones de valencia: los del grupo, menos los cedidos o más los ganados si es un ion.',
            [[tx`\ce{${el}}: ${v}\ \text{electrones de valencia}`].concat(esIon ? [q > 0 ? tx`${v} - ${q} = 0\ \text{(cedió todos)}` : tx`${v} + ${-q} = 8`] : [])],
            tx`${ans}\ \text{puntos}`),
          key: 'sym|' + id + '|' + f, especies: [id, el]
        });
      } },
      // 3 · ¿Qué molécula no cumple el octeto? (concepción 9)
      { d: 1, kind: 'concepto', tipo: 'Excepciones a la regla del octeto', micro: 'mc-lewis', gen: R => {
        const EXC = UNCENTRO().filter(id => !MOL()[id].carga && MOL()[id].octeto !== 'cumple').concat(['NO', 'NO2']);
        const CUM = UNCENTRO().filter(id => !MOL()[id].carga && MOL()[id].octeto === 'cumple');
        const id = R.pick(EXC), otros = K.pickN(R, CUM, 4), tipo = MOL()[id].octeto, f = R.int(0, 1);
        const cen = MOL()[id].atomos[0].el, n = tipo === 'impar' ? null : alrededor(id, 0);
        const okW = tipo === 'incompleto' ? 'El ' + nEl(cen) + ' tiene solo ' + val(cen) + ' electrones de valencia: con sus enlaces queda rodeado de ' + n + ', menos de ocho.'
          : tipo === 'expandido' ? 'El ' + nEl(cen) + ' es del período ' + ELM(cen).periodo + ' y puede rodearse de ' + n + ' electrones, más de ocho (octeto expandido).'
            : 'Tiene un número impar de electrones de valencia (' + E.lewis(id).electrones + '): es imposible que todos los átomos queden con pares completos.';
        return tt(R, {
          q: f ? '¿Cuál de estas moléculas tiene un átomo que NO cumple la regla del octeto?' : 'Una de estas sustancias es una excepción a la regla del octeto. ¿Cuál?',
          ok: ceT(id), wr: otros.map(x => ({ t: ceT(x), mis: MOL()[x].atomos.some(a => a.el === 'H') ? 'e-lewis-conteo' : 'm-octeto-proposito' })),
          why: { ok: okW, wr: [{ t: 'Todas las moléculas estables cumplen el octeto; la excepción es la que tiene hidrógeno, que solo llega a dos.', mis: 'm-octeto-proposito' },
            { t: 'Los átomos siempre se enlazan hasta completar ocho electrones, porque ese es su objetivo.', mis: 'm-octeto-proposito' },
            { t: 'Una molécula con enlaces dobles no puede cumplir el octeto.', mis: 'u3-multiple-cuenta-uno' }] },
          sol: S('Cuenta los electrones alrededor de cada átomo central: pares libres y pares compartidos, por dos.',
            [[tipo === 'impar' ? tx`\ce{${id}}:\ ${E.lewis(id).electrones}\ \text{electrones (número impar)}` : tx`\ce{${cen}}\ \text{en}\ \ce{${id}}: 2(${MOL()[id].atomos[0].libres}) + 2(${ordAt(id, 0)}) = ${n}`]], tx`\ce{${id}}`),
          fig: figSi({ kind: 'lewis', id: 'BF3' }) ? undefined : undefined,
          key: 'oct|' + id + '|' + otros.slice().sort().join(',') + '|' + f, especies: [id].concat(otros)
        });
      } },
      // 4 · Pares libres del átomo central (leer la figura)
      { d: 1, kind: 'grafica', tipo: 'Pares libres del átomo central', micro: 'mc-lewis', gen: R => {
        const id = R.pick(UNCENTRO()), cen = MOL()[id].atomos[0].el, ans = MOL()[id].atomos[0].libres, f = R.int(0, 1);
        return numI(R, {
          kind: 'grafica',
          q: (f ? 'La figura muestra la estructura de Lewis de ' + ceT(id) + '. ¿Cuántos pares libres tiene el átomo central, el ' + nEl(cen) + '?' : 'En la estructura de Lewis de ' + ceT(id) + ' (figura), ¿cuántos pares de electrones sin compartir hay sobre el ' + nEl(cen) + '?'),
          fig: figSi({ kind: 'lewis', id }) || { kind: 'particulas', cajas: [{ titulo: 'Moléculas', estado: 'g', especies: [{ id, n: 2 }] }] },
          ans, u: '', min: 0, max: 6,
          dis: [{ v: libresTot(id), mis: 'e-lewis-conteo' }, { v: 2 * ans, mis: 'u3-pares-vs-electrones' }, { v: (MOL()[id].enlaces.length), mis: 'm-geometria-sin-pares' }, { v: ans + 1, mis: 'e-lewis-conteo' }],
          sol: S('Pares libres del central $=$ (electrones de valencia que le quedan sin compartir) $/ 2$.',
            [[tx`\text{total} = ${E.lewis(id).electrones}\ \text{e}^{-}`, tx`\text{enlaces: } ${2 * sumOrd(id)}\ \text{e}^{-};\ \text{pares libres de los átomos externos: } ${2 * (libresTot(id) - ans)}\ \text{e}^{-}`],
              [tx`${E.lewis(id).electrones} - ${2 * sumOrd(id)} - ${2 * (libresTot(id) - ans)} = ${2 * ans}\ \text{e}^{-} = ${ans}\ \text{${plural(ans, 'par', 'pares')}}`]],
            tx`${ans}`),
          key: 'plc|' + id + '|' + f, especies: [id]
        });
      } },
      // 5 · Carga formal de un átomo con su entorno descrito
      { d: 2, kind: 'pasos', tipo: 'Carga formal de un átomo', micro: 'mc-lewis', gen: R => {
        const pool = LEWIS_OK().filter(x => !MOL()[x].atomos.some(a => a.impar) && MOL()[x].atomos.length > 1 && MOL()[x].atomos.some(a => a.el !== 'H'));
        const id = R.pick(pool), r = MOL()[id];
        const idx = r.atomos.map((a, i) => i).filter(i => r.atomos[i].el !== 'H');
        const i = R.pick(idx), a = r.atomos[i], V = val(a.el), Lp = a.libres, B = 2 * ordAt(id, i), ans = V - 2 * Lp - B / 2;
        return numI(R, {
          kind: 'pasos',
          q: 'En la estructura de Lewis de ' + ceT(id) + cargaTxt(r.carga) + ', un átomo de ' + nEl(a.el) + ' ' + entornoTxt(id, i) + '. ¿Cuál es su carga formal?',
          ans, u: '', min: -4, max: 5,
          dis: [{ v: V - 2 * Lp - B, mis: 'e-carga-formal' }, { v: V - Lp - B / 2, mis: 'e-carga-formal' }, { v: -ans, mis: 'e-carga-formal' }, { v: (Q.ox && (() => { try { return Q.ox(id)[a.el]; } catch (e) { return null; } })()), mis: 'u3-cf-oxidacion' }],
          sol: S('Carga formal $= V - L - \\tfrac{B}{2}$: electrones de valencia, menos los de pares libres, menos la mitad de los de enlace.',
            [[tx`V = ${V},\quad L = 2 \times ${Lp} = ${2 * Lp},\quad B = ${B}`], [tx`CF = ${V} - ${2 * Lp} - \tfrac{${B}}{2} = ${SIG(ans)}`]],
            tx`CF = ${SIG(ans)}`),
          key: 'cf|' + id + '|' + i, especies: [id]
        });
      } },
      // 6 · Significado de la resonancia
      { d: 2, kind: 'concepto', tipo: 'Resonancia: el híbrido', micro: 'mc-lewis', gen: R => {
        const id = R.pick(RESON), asp = R.int(0, 2), f = R.int(0, 2), r = MOL()[id];
        const cen = r.atomos[0].el, n = r.enlaces.length, o = fracTex(sumOrd(id) / n);
        const enl = bond(cen, 'O', 1).replace('{-}', '\\text{–}');
        const q = [['¿Qué significa que ' + ceT(id) + ' tenga ' + r.resonancia + ' estructuras resonantes?', 'Para ' + ceT(id) + ' se dibujan ' + r.resonancia + ' estructuras de Lewis unidas por flechas de doble punta. ¿Qué representan?', '¿Cómo es en realidad la especie ' + ceT(id) + ', que se describe con ' + r.resonancia + ' estructuras resonantes?'][f],
          ['Si se miden los ' + n + ' enlaces entre el ' + nEl(cen) + ' y los oxígenos en ' + ceT(id) + ', ¿qué se encuentra?', '¿Cómo son las longitudes de los enlaces $' + enl + '$ en ' + ceT(id) + '?', 'En ' + ceT(id) + ', ¿hay enlaces $' + enl + '$ simples y dobles que se puedan distinguir?'][f],
          ['¿Qué orden de enlace tienen los enlaces entre el ' + nEl(cen) + ' y los oxígenos en ' + ceT(id) + '?', 'Según la resonancia, ¿cómo es cada enlace $' + enl + '$ de ' + ceT(id) + '?', 'Si promedias las estructuras resonantes de ' + ceT(id) + ', ¿qué orden tiene cada enlace con oxígeno?'][f]][asp];
        const ok = ['Hay una sola especie real, un híbrido con los electrones del doble enlace repartidos entre las posiciones equivalentes',
          'Los ' + n + ' enlaces miden lo mismo, un valor intermedio entre el de un enlace simple y uno doble',
          'Todos tienen el mismo orden, $' + o + '$: intermedio entre simple y doble'][asp];
        const wr = [{ t: 'La especie cambia muy rápido de una estructura a otra', mis: 'u3-resonancia-alterna' },
          { t: 'En la muestra hay ' + r.resonancia + ' tipos de ' + ceT(id) + ' mezclados, uno por cada estructura', mis: 'u3-resonancia-alterna' },
          { t: 'Uno de los enlaces es doble y ' + (n - 1 === 1 ? 'el otro es simple' : 'los otros son simples') + ', y se pueden medir por separado', mis: 'u3-resonancia-alterna' },
          { t: 'Cada estructura tiene un número distinto de electrones de valencia', mis: 'e-lewis-conteo' },
          { t: 'Todos los enlaces son dobles', mis: 'u3-multiple-cuenta-uno' }];
        return tt(R, { q, ok, wr,
          why: { ok: 'Ninguna estructura de Lewis sola describe bien la especie: los electrones del enlace doble están deslocalizados sobre las posiciones equivalentes.',
            wr: [{ t: 'Los electrones saltan de un enlace a otro y por eso se dibujan varias estructuras.', mis: 'u3-resonancia-alterna' }, { t: 'Las estructuras resonantes son isómeros distintos que se pueden separar.', mis: 'u3-resonancia-alterna' }, { t: 'Cada flecha indica una reacción química entre las estructuras.', mis: 'u3-resonancia-alterna' }] },
          sol: S('Resonancia: una sola especie real (híbrido); los enlaces que cambian de una estructura a otra quedan iguales e intermedios.',
            [[tx`\text{orden promedio} = \dfrac{${MOL()[id].enlaces.map(e => e[2]).join(' + ')}}{${n}} = ${o}`]], T('híbrido de resonancia')),
          fig: figSi({ kind: 'lewis', id, resonancia: true, cf: true }),
          key: 'res|' + id + '|' + asp + '|' + f, especies: [id] });
      } },
      // 7 · Resonancia dibujada: orden de enlace, estructuras y enlaces equivalentes
      { d: 2, kind: 'grafica', tipo: 'Leer estructuras resonantes', micro: 'mc-lewis', gen: R => {
        const id = R.pick(RESON.concat(['NO2'])), asp = R.int(0, 2), f = R.int(0, 2), r = MOL()[id], n = r.enlaces.length, cen = r.atomos[0].el;
        const fig = figSi({ kind: 'lewis', id, resonancia: true }) || { kind: 'particulas', cajas: [{ titulo: 'Partículas', estado: 'g', especies: [{ id, n: 2 }] }] };
        const fr = ['La figura muestra las estructuras resonantes de ' + ceT(id) + '. ', 'Observa la resonancia de ' + ceT(id) + ' en la figura. ', 'Con las estructuras de Lewis de ' + ceT(id) + ' (figura): '][f];
        if (asp === 0) {
          const ans = sumOrd(id) / n;
          return K.num(R, { kind: 'grafica', q: fr + '¿Cuál es el orden de enlace promedio entre el ' + nEl(cen) + ' y cada oxígeno?', fig, ans, u: '', d: 2, noExtra: true,
            f: v => fracTex(v),
            dis: [{ v: 1, mis: 'u3-resonancia-alterna' }, { v: 2, mis: 'u3-resonancia-alterna' }, { v: sumOrd(id), mis: 'e-lewis-conteo' }, { v: n / sumOrd(id), mis: 'e-lewis-conteo' }, { v: 3, mis: 'u3-multiple-cuenta-uno' }],
            sol: S('Suma los órdenes de los enlaces equivalentes en una estructura y divide entre el número de enlaces.', [[tx`\dfrac{${r.enlaces.map(e => e[2]).join(' + ')}}{${n}} = ${fracTex(ans)}`]], fracTex(ans)),
            key: 'rg|' + id + '|0|' + f, especies: [id] });
        }
        const ans = asp === 1 ? r.resonancia : n;
        return numI(R, { kind: 'grafica', q: fr + (asp === 1 ? '¿Cuántas estructuras resonantes equivalentes tiene?' : 'En el híbrido de resonancia, ¿cuántos enlaces entre el ' + nEl(cen) + ' y los oxígenos son idénticos entre sí?'), fig, ans, u: '', min: 1, max: 8,
          dis: asp === 1 ? [{ v: 1, mis: 'u3-resonancia-alterna' }, { v: sumOrd(id), mis: 'e-lewis-conteo' }, { v: n + 1, mis: 'e-lewis-conteo' }] : [{ v: 1, mis: 'u3-resonancia-alterna' }, { v: n - 1, mis: 'u3-resonancia-alterna' }, { v: sumOrd(id), mis: 'u3-multiple-cuenta-uno' }],
          sol: S('Cada estructura resonante pone el doble enlace en otra posición equivalente; en el híbrido todos esos enlaces son iguales.', [[tx`\text{posiciones equivalentes del doble enlace: } ${r.resonancia}`, tx`\text{enlaces } \ce{${cen}}\text{–}\ce{O}: ${n}`]], String(ans)),
          key: 'rg|' + id + '|' + asp + '|' + f, especies: [id] });
      } },
      // 8 · Átomo central
      { d: 2, kind: 'concepto', tipo: 'Elegir el átomo central', micro: 'mc-lewis', gen: R => {
        const id = R.pick(UNCENTRO().filter(x => !MOL()[x].carga && elsDe(x).length >= 2)), cen = MOL()[id].atomos[0].el, f = R.int(0, 1);
        const otros = elsDe(id).filter(e => e !== cen);
        const masEN = otros.filter(e => e !== 'H').sort((a, b) => ELM(b).en - ELM(a).en)[0];
        const wr = otros.map(e => ({ t: 'El ' + nEl(e) + ' (' + ceT(e) + ')', mis: e === 'H' ? 'u3-h-central' : 'u3-h-central' }))
          .concat([{ t: 'Cualquiera: la estructura es la misma', mis: 'e-lewis-conteo' }, { t: 'No hay átomo central: todos se unen en cadena', mis: 'e-lewis-conteo' }, { t: 'El átomo más electronegativo' + (masEN ? ', el ' + nEl(masEN) : ''), mis: 'u3-h-central' }]);
        return tt(R, {
          q: (f ? 'Al dibujar la estructura de Lewis de ' + ceT(id) + ', ¿qué átomo va en el centro?' : '¿Cuál es el átomo central de la molécula ' + ceT(id) + '?'),
          conv: enConv(elsDe(id)),
          ok: 'El ' + nEl(cen) + ' (' + ceT(cen) + ')', wr,
          why: { ok: 'El central es el átomo menos electronegativo (sin contar el hidrógeno), que puede formar más enlaces; el hidrógeno solo forma uno.',
            wr: [{ t: 'El átomo más electronegativo atrae a los demás y por eso va en el centro.', mis: 'u3-h-central' }, { t: 'El átomo que aparece más veces en la fórmula va en el centro.', mis: 'u3-h-central' }, { t: 'El hidrógeno, por ser el más pequeño, se acomoda en el centro.', mis: 'u3-h-central' }] },
          sol: S('Descarta el H (un solo enlace) y elige el de menor electronegatividad, que suele ser el que aparece una sola vez.', [[tx`EN(\ce{${cen}}) = ${enT(cen)}`, otros.map(e => tx`EN(\ce{${e}}) = ${enT(e)}`).join(',\ ')]], tx`\ce{${cen}}`),
          key: 'cen|' + id + '|' + f, especies: [id, cen].concat(otros)
        });
      } },
      // 9 · Pares libres en toda la estructura (varios pasos)
      { d: 2, kind: 'pasos', tipo: 'Pares libres en toda la estructura', micro: 'mc-lewis', gen: R => {
        const id = R.pick(LEWIS_OK().filter(x => !MOL()[x].atomos.some(a => a.impar) && libresTot(x) > 0 && MOL()[x].atomos.length > 1));
        const tot = E.lewis(id).electrones, so = sumOrd(id), ans = libresTot(id), q = MOL()[id].carga || 0, f = R.int(0, 1);
        return numI(R, {
          kind: 'pasos',
          q: (f ? 'Dibuja la estructura de Lewis de ' + ceT(id) + '. ¿Cuántos' : 'En la estructura de Lewis correcta de ' + ceT(id) + ', ¿cuántos') + ' pares libres hay en total (sumando los de todos los átomos)?',
          ans, u: '', min: 0,
          dis: [{ v: (tot + q - 2 * so) / 2, mis: 'e-lewis-conteo' }, { v: tot - 2 * so, mis: 'u3-pares-vs-electrones' }, { v: (tot - 2 * MOL()[id].enlaces.length) / 2, mis: 'u3-multiple-cuenta-uno' }, { v: MOL()[id].atomos[0].libres, mis: 'e-lewis-conteo' }],
          sol: S('Electrones totales, menos los que están en enlaces; el resto, en pares libres.',
            [[tx`\text{total} = ${tot}\ \text{e}^{-}`, tx`\text{en enlaces: } 2 \times ${so} = ${2 * so}\ \text{e}^{-}`], [tx`\text{pares libres} = \dfrac{${tot} - ${2 * so}}{2} = ${ans}`]],
            tx`${ans}\ \text{pares libres}`),
          fig: undefined,
          key: 'plt|' + id + '|' + f, especies: [id]
        });
      } },
      // 10 · Elegir la descripción correcta de una estructura de Lewis
      { d: 3, kind: 'concepto', tipo: 'Estructura de Lewis correcta', micro: 'mc-lewis', gen: R => {
        const id = R.pick(UNCENTRO()), r = MOL()[id], cen = r.atomos[0].el, c = cuenta(id), lc = r.atomos[0].libres, tot = E.lewis(id).electrones, q = r.carga || 0, f = R.int(0, 1);
        const mt = (d, t) => (d === 0 && t === 0 ? 'solo enlaces simples' : [d ? d + ' ' + plural(d, 'enlace doble', 'enlaces dobles') : null, t ? t + ' ' + plural(t, 'enlace triple', 'enlaces triples') : null].filter(Boolean).join(' y '));
        const desc = (e, d, t, l) => e + ' electrones de valencia; ' + mt(d, t) + '; ' + (l ? l + ' ' + plural(l, 'par libre', 'pares libres') : 'ningún par libre') + ' en el ' + nEl(cen);
        const ok = desc(tot, c.d, c.t, lc), wr = [];
        if (q) wr.push({ t: desc(tot + q, c.d, c.t, Math.max(0, lc + (q > 0 ? 1 : -1))), mis: 'e-lewis-conteo' });
        if (c.d || c.t) wr.push({ t: desc(tot, 0, 0, lc + c.d + 2 * c.t), mis: 'm-octeto-proposito' });
        else wr.push({ t: desc(tot, 1, 0, Math.max(0, lc - 1)), mis: 'u3-multiple-cuenta-uno' });
        wr.push({ t: desc(tot, c.d, c.t, lc + 1), mis: 'e-lewis-conteo' });
        if (lc > 0) wr.push({ t: desc(tot, c.d, c.t, lc - 1), mis: 'm-geometria-sin-pares' });
        wr.push({ t: desc(tot + 2, c.d, c.t, lc + 1), mis: 'e-lewis-conteo' });
        wr.push({ t: desc(tot - 2, c.d, c.t, Math.max(0, lc - 1)), mis: 'e-lewis-conteo' });
        return tt(R, {
          q: (f ? '¿Qué descripción corresponde a la estructura de Lewis correcta de ' : 'Un estudiante debe dibujar la estructura de Lewis de ') + ceT(id) + (f ? '?' : '. ¿Cuál es la descripción correcta?'),
          ok, wr,
          why: { ok: 'Se cuentan los electrones con la carga, se completan los octetos de los átomos externos y solo se forman enlaces múltiples si el central queda sin octeto (si es del período 3 o mayor, puede tener más de ocho).',
            wr: [{ t: 'La carga del ion no cambia el número de electrones que se reparten.', mis: 'e-lewis-conteo' }, { t: 'Todos los átomos deben quedar siempre con exactamente ocho electrones.', mis: 'm-octeto-proposito' }, { t: 'Conviene usar siempre enlaces dobles para que haya menos pares libres.', mis: 'u3-multiple-cuenta-uno' }] },
          sol: S('Sigue el método: electrones totales, esqueleto, octetos externos, sobrantes al central, enlaces múltiples si hace falta.',
            [[q ? tx`\text{electrones: } ${sumVal(id)} ${q < 0 ? '+' : '-'} ${Math.abs(q)} = ${tot}` : tx`\text{electrones: } ${tot}`, tx`\text{enlaces: } ${MOL()[id].enlaces.length}\ \text{con } \ce{${cen}};\ \text{dobles: } ${c.d},\ \text{triples: } ${c.t}`], [tx`\text{pares libres en } \ce{${cen}}: ${lc};\ \text{electrones alrededor de } \ce{${cen}}: ${alrededor(id, 0)}`]],
            T(ok)),
          fig: undefined,
          key: 'desc|' + id + '|' + f, especies: [id]
        });
      } },
      // 11 · Analizar la afirmación «el octeto se cumple siempre» (concepción 9)
      { d: 3, kind: 'concepto', tipo: 'El octeto no es una ley', gen: R => {
        const id = R.pick(UNCENTRO().filter(x => !MOL()[x].carga && MOL()[x].octeto !== 'cumple').concat(['NO', 'NO2'])), f = R.int(0, 2);
        const r = MOL()[id], cen = r.atomos[0].el, tipo = r.octeto, n = tipo === 'impar' ? null : alrededor(id, 0);
        const af = ['«Los átomos siempre forman enlaces hasta completar su octeto, porque eso es lo que buscan».', '«Toda molécula estable cumple la regla del octeto en todos sus átomos (salvo el hidrógeno)».', '«Si una estructura no cumple el octeto, está mal dibujada».'][f];
        const okT = tipo === 'impar' ? 'No: ' + ceT(id) + ' tiene un número impar de electrones y es estable; el octeto es una tendencia, no una ley'
          : tipo === 'incompleto' ? 'No: en ' + ceT(id) + ' el ' + nEl(cen) + ' queda con ' + n + ' electrones y la molécula existe; el octeto es una tendencia, no una ley'
            : 'No: en ' + ceT(id) + ' el ' + nEl(cen) + ' (período ' + ELM(cen).periodo + ') tiene ' + n + ' electrones; el octeto es una tendencia, no una ley';
        return tt(R, {
          q: 'Un estudiante afirma: ' + af + ' ¿Qué muestra la molécula ' + ceT(id) + '?',
          ok: okT,
          wr: [{ t: 'Sí: ' + ceT(id) + ' también cumple el octeto si se dibuja bien', mis: 'm-octeto-proposito' },
            { t: 'Sí: ' + ceT(id) + ' es inestable y no existe como sustancia', mis: 'm-octeto-proposito' },
            { t: 'No, pero solo porque ' + ceT(id) + ' es un ion', mis: 'e-lewis-conteo' },
            { t: 'Sí: los átomos se enlazan con el objetivo de tener ocho electrones', mis: 'm-octeto-proposito' }],
          why: { ok: 'Los átomos se enlazan porque el sistema enlazado tiene menos energía; el octeto describe lo que resulta en muchos casos, pero no en todos.',
            wr: [{ t: 'La regla del octeto es una ley natural sin excepciones.', mis: 'm-octeto-proposito' }, { t: 'Los átomos del segundo período también pueden tener más de ocho electrones.', mis: 'u3-segundo-periodo-expande' }, { t: 'Si el central no tiene ocho, siempre se puede agregar un doble enlace.', mis: 'm-octeto-proposito' }] },
          sol: S('Cuenta los electrones alrededor del átomo central en la estructura real.', [[tipo === 'impar' ? tx`\ce{${id}}: ${E.lewis(id).electrones}\ \text{electrones (impar)}` : tx`\ce{${cen}}: 2(${r.atomos[0].libres}) + 2(${ordAt(id, 0)}) = ${n}\ \text{electrones}`]], T('el octeto tiene excepciones')),
          fig: figSi({ kind: 'lewis', id }),
          key: 'oc3|' + id + '|' + f, especies: [id]
        });
      } },
      // 12 · ¿Qué átomo puede expandir el octeto?
      { d: 1, kind: 'concepto', tipo: 'Octeto expandido: solo desde el tercer período', gen: R => {
        const P3 = ['P', 'S', 'Cl', 'Br', 'I', 'Xe'], P2 = ['C', 'N', 'O', 'F'], no = R.int(0, 1) === 1;
        const ej = { P: 'PCl5', S: 'SF6', Cl: 'ClF3', Br: 'BrF5', Xe: 'XeF4', I: null };
        let ok, wr;
        if (!no) { ok = R.pick(P3); wr = P2.map(e => ({ t: 'El ' + nEl(e) + ' (' + ceT(e) + ')', mis: 'u3-segundo-periodo-expande' })); }
        else { ok = R.pick(P2); wr = K.pickN(R, P3, 4).map(e => ({ t: 'El ' + nEl(e) + ' (' + ceT(e) + ')', mis: 'm-octeto-proposito' })); }
        return tt(R, {
          q: no ? '¿Cuál de estos átomos NUNCA puede rodearse de más de ocho electrones en una estructura de Lewis?' : '¿Cuál de estos átomos puede rodearse de más de ocho electrones (octeto expandido) como átomo central?',
          ok: 'El ' + nEl(ok) + ' (' + ceT(ok) + ')', wr,
          why: { ok: 'Solo los átomos del tercer período en adelante tienen espacio para más de cuatro pares; los del segundo período solo tienen los orbitales $2s$ y $2p$.',
            wr: [{ t: 'Los átomos más electronegativos son los que pueden acumular más electrones.', mis: 'u3-segundo-periodo-expande' }, { t: 'Ningún átomo puede pasar de ocho electrones.', mis: 'm-octeto-proposito' }, { t: 'Cualquier átomo puede pasar de ocho si forma enlaces dobles.', mis: 'u3-segundo-periodo-expande' }] },
          sol: S('Mira el período: segundo período, máximo 8 electrones; tercero o mayor, puede expandir.',
            [[tx`\ce{${ok}}:\ \text{período } ${ELM(ok).periodo}`].concat(!no && ej[ok] ? [tx`\text{ejemplo: } \ce{${ej[ok]}}`] : [])], tx`\ce{${ok}}`),
          key: 'exp|' + (no ? 1 : 0) + '|' + ok + '|' + wr.map(w => w.t.length).join(''), especies: P3.concat(P2, ['PCl5', 'SF6', 'ClF3', 'BrF5', 'XeF4'])
        });
      } },
      // 13 · Electrones alrededor del átomo central
      { d: 2, kind: 'problema', tipo: 'Electrones alrededor del átomo central', micro: 'mc-lewis', gen: R => {
        const id = R.pick(UNCENTRO()), r = MOL()[id], cen = r.atomos[0].el, ans = alrededor(id, 0), f = R.int(0, 1);
        return numI(R, {
          q: (f ? '¿Cuántos electrones rodean al átomo central (' + nEl(cen) + ') en la estructura de Lewis de ' + ceT(id) + '?' : 'En ' + ceT(id) + ', ¿cuántos electrones (de enlace y libres) hay alrededor del ' + nEl(cen) + '?'),
          ans, u: '', min: 2, max: 14,
          dis: [{ v: 8, mis: 'm-octeto-proposito' }, { v: 2 * ordAt(id, 0), mis: 'e-lewis-conteo' }, { v: ordAt(id, 0) + 2 * r.atomos[0].libres, mis: 'u3-pares-vs-electrones' }, { v: ordAt(id, 0) + r.atomos[0].libres, mis: 'u3-pares-vs-electrones' }],
          sol: S('Cada par (libre o compartido) que toca al átomo central aporta 2 electrones a su alrededor.',
            [[tx`\text{pares compartidos: } ${ordAt(id, 0)};\ \text{pares libres: } ${r.atomos[0].libres}`, tx`2(${ordAt(id, 0)}) + 2(${r.atomos[0].libres}) = ${ans}`]],
            tx`${ans}\ \text{electrones}`, { verif: ans > 8 ? 'Más de 8: octeto expandido, posible porque el ' + nEl(cen) + ' es del período ' + ELM(cen).periodo + '.' : ans < 8 ? 'Menos de 8: octeto incompleto.' : 'Cumple el octeto.' }),
          fig: figSi({ kind: 'lewis', id }),
          key: 'alr|' + id + '|' + f, especies: [id]
        });
      } },
      // 14 · Afirmación correcta sobre una estructura de Lewis dibujada (con cargas formales)
      { d: 3, kind: 'grafica', tipo: 'Revisar una estructura de Lewis', micro: 'mc-lewis', gen: R => {
        const id = R.pick(UNCENTRO()), r = MOL()[id], cen = r.atomos[0].el, n = alrededor(id, 0), q = r.carga || 0, cfc = cfAt(id, 0), f = R.int(0, 1);
        const octT = n === 8 ? 'cumple el octeto' : n > 8 ? 'tiene octeto expandido (' + n + ' electrones)' : 'tiene octeto incompleto (' + n + ' electrones)';
        const ok = 'El ' + nEl(cen) + ' ' + octT + ', su carga formal es $' + SIG(cfc) + '$ y la suma de cargas formales es $' + SIG(q) + '$';
        const wr = [{ t: 'El ' + nEl(cen) + ' ' + (n === 8 ? 'tiene octeto expandido (10 electrones)' : 'cumple el octeto') + ', su carga formal es $' + SIG(cfc) + '$ y la suma de cargas formales es $' + SIG(q) + '$', mis: 'm-octeto-proposito' },
          { t: 'El ' + nEl(cen) + ' ' + octT + ', su carga formal es $' + SIG(cfc + (cfc > 0 ? 1 : cfc < 0 ? -1 : 1)) + '$ y la suma de cargas formales es $' + SIG(q) + '$', mis: 'e-carga-formal' },
          { t: 'El ' + nEl(cen) + ' ' + octT + ', su carga formal es $' + SIG(cfc) + '$ y la suma de cargas formales es $' + SIG(q === 0 ? 1 : 0) + '$', mis: 'e-carga-formal' },
          { t: 'El ' + nEl(cen) + ' ' + octT + ', su carga formal es $' + SIG(-cfc === cfc ? -1 : -cfc) + '$ y la suma de cargas formales es $' + SIG(q) + '$', mis: 'u3-cf-oxidacion' }];
        return K.rep(R, {
          q: (f ? 'La figura muestra la estructura de Lewis de ' + ceT(id) + '. ¿Qué afirmación es correcta?' : 'Revisa la estructura de Lewis de ' + ceT(id) + ' de la figura. ¿Qué es cierto?'),
          fig: figSi({ kind: 'lewis', id, cf: false }) || { kind: 'particulas', cajas: [{ titulo: 'Partículas', estado: 'g', especies: [{ id, n: 2 }] }] },
          ok, wr,
          sol: S('Cuenta los electrones alrededor del central, calcula su carga formal con $V - L - \\tfrac{B}{2}$ y recuerda que la suma de todas las cargas formales es la carga de la especie.',
            [[tx`\text{alrededor de } \ce{${cen}}: ${n}\ \text{e}^{-}`, tx`CF(\ce{${cen}}) = ${val(cen)} - ${2 * r.atomos[0].libres} - \tfrac{${2 * ordAt(id, 0)}}{2} = ${SIG(cfc)}`], [tx`\sum CF = ${SIG(q)}`]],
            T('carga formal del central: ') + SIG(cfc)),
          key: 'rev|' + id + '|' + f, especies: [id]
        });
      } },
      // 15 · Carga formal del átomo central sin estructura dada (varios pasos)
      { d: 3, kind: 'pasos', tipo: 'Carga formal del átomo central', micro: 'mc-lewis', gen: R => {
        const id = R.pick(UNCENTRO()), r = MOL()[id], cen = r.atomos[0].el, ans = cfAt(id, 0), f = R.int(0, 1);
        const Lp = r.atomos[0].libres, B = 2 * ordAt(id, 0), V = val(cen);
        return numI(R, {
          kind: 'pasos',
          q: (f ? 'Dibuja la estructura de Lewis más adecuada de ' : 'Para la estructura de Lewis de ') + ceT(id) + cargaTxt(r.carga) + (f ? ' y calcula la carga formal del átomo central.' : ', ¿cuál es la carga formal del átomo central, el ' + nEl(cen) + '?'),
          ans, u: '', min: -3, max: 4,
          dis: [{ v: V - 2 * Lp - B, mis: 'e-carga-formal' }, { v: V - Lp - B / 2, mis: 'e-carga-formal' }, { v: r.carga || 0, mis: 'e-carga-formal' }, { v: -ans, mis: 'e-carga-formal' }],
          sol: S('Primero la estructura (electrones, esqueleto, octetos); después $CF = V - L - \\tfrac{B}{2}$ para el central.',
            [[tx`\text{electrones totales: } ${E.lewis(id).electrones}`, tx`\ce{${cen}}: ${Lp}\ \text{pares libres},\ ${ordAt(id, 0)}\ \text{pares compartidos}`], [tx`CF = ${V} - ${2 * Lp} - \tfrac{${B}}{2} = ${SIG(ans)}`]],
            tx`CF(\ce{${cen}}) = ${SIG(ans)}`),
          fig: undefined,
          key: 'cfc|' + id + '|' + f, especies: [id]
        });
      } },
      // 16 · ¿Qué especie tiene resonancia?
      { d: 2, kind: 'concepto', tipo: 'Reconocer especies con resonancia', gen: R => {
        const NO = ['H2O', 'CO2', 'NH3', 'CH4', 'HCN', 'HCHO', 'NH4^+', 'H3O^+', 'CCl4', 'BF3', 'CN^-', 'OH^-', 'PCl3', 'SF6'];
        const id = R.pick(RESON), otros = K.pickN(R, NO, 4), f = R.int(0, 1);
        return tt(R, {
          q: f ? '¿Cuál de estas especies se describe con estructuras resonantes?' : '¿Para cuál de estas especies hace falta más de una estructura de Lewis equivalente?',
          ok: ceT(id), wr: otros.map(x => ({ t: ceT(x), mis: MOL()[x].enlaces.some(e => e[2] > 1) ? 'u3-resonancia-alterna' : 'e-lewis-conteo' })),
          why: { ok: 'Su enlace doble puede colocarse en varias posiciones equivalentes (con oxígenos iguales), y ninguna estructura sola la describe.',
            wr: [{ t: 'Toda especie con un enlace doble tiene resonancia.', mis: 'u3-resonancia-alterna' }, { t: 'Las especies con carga siempre tienen resonancia.', mis: 'u3-resonancia-alterna' }, { t: 'Tiene resonancia la que cambia de forma rápidamente.', mis: 'u3-resonancia-alterna' }] },
          sol: S('Busca un enlace múltiple que pueda ir en posiciones EQUIVALENTES (átomos iguales unidos al central).', [[tx`\ce{${id}}: ${MOL()[id].resonancia}\ \text{estructuras resonantes}`]], tx`\ce{${id}}`),
          fig: figSi({ kind: 'lewis', id, resonancia: true }),
          key: 'idres|' + id + '|' + otros.slice().sort().join(',') + '|' + f, especies: [id].concat(otros)
        });
      } }
    ]
  };

  // ======================================================================================
  // qu34 · Geometría molecular (RPECV) y polaridad
  // ======================================================================================
  const GEO = () => una('geo', () => Object.keys(MOL()).filter(id => MOL()[id].central));
  const nXa = axe => +/AX(\d+)/.exec(axe)[1];
  const nEa = axe => { const m = /E(\d*)$/.exec(axe || ''); return m ? (m[1] ? +m[1] : 1) : 0; };
  const axeTex = axe => { const x = nXa(axe), e = nEa(axe); return '\\mathrm{AX}_{' + x + '}' + (e ? '\\mathrm{E}' + (e > 1 ? '_{' + e + '}' : '') : ''); };
  const GX = { 2: 'lineal', 3: 'trigonal plana', 4: 'tetraédrica', 5: 'bipiramidal trigonal', 6: 'octaédrica' };
  const GEOS = ['lineal', 'angular', 'trigonal plana', 'piramidal trigonal', 'tetraédrica', 'bipiramidal trigonal', 'balancín', 'forma de T', 'octaédrica', 'piramidal cuadrada', 'plana cuadrada'];
  const extraDom = id => MOL()[id].enlaces.reduce((s, e) => s + ((e[0] === 0 || e[1] === 0) ? e[2] - 1 : 0), 0);
  const angT = n => Q.n(n, Math.abs(n - Math.round(n)) > 1e-9 ? 1 : 0) + '^{\\circ}';
  // Ángulo que se muestra: el valor real del catálogo (p. ej. SO2: 119,5°) cuando la cadena del catálogo está redondeada.
  const angR = r => { const n = r.anguloNum && r.anguloNum[0], p = parseFloat(String(r.angulo).replace('{,}', '.')); return typeof n === 'number' && r.anguloTipo === 'real' && /^[\d{},.]+\^\{\\circ\}$/.test(String(r.angulo)) && Math.abs(p - n) > 0.05 ? angT(n) : r.angulo; };
  // Con pares libres opuestos (lineal AX2E3, plana cuadrada AX4E2) el ángulo es el ideal.
  const libresOpuestos = r => /^(lineal|plana cuadrada)$/.test(r.gMol) && nEa(r.axe) > 0;
  const ANGS = () => una('angs', () => GEO().filter(id => E.preguntable(id, 'angulo') && (MOL()[id].anguloNum || []).length === 1));
  const POLARES = () => una('polares', () => GEO().concat(['H2', 'N2', 'O2', 'F2', 'Cl2', 'HCl', 'HBr', 'HF', 'CO']).filter(id => !MOL()[id].carga && conEN(id) && E.preguntable(id, 'polar')));
  const addW = (wr, ok, t, mis) => { if (t !== ok && !wr.some(w => w.t === t)) wr.push({ t, mis }); };
  const altMol = id => 'Modelo de la molécula ' + id.replace(/(\d+)/g, '$1') + ' (sin rótulos de geometría).';

  C.qu34 = {
    objetivo: [
      'Contar las regiones de electrones alrededor del átomo central (cada enlace, simple o múltiple, es una región; cada par libre, otra) y escribir la notación AXE.',
      'Distinguir geometría electrónica y geometría molecular, y predecir ángulos de enlace considerando que los pares libres los cierran.',
      'Decidir si una molécula es polar combinando la polaridad de sus enlaces con su geometría (momento dipolar neto).'
    ],
    teoria: K.teo({
      intro: tx`<p>El dióxido de carbono y el agua tienen fórmulas parecidas, $\ce{CO2}$ y $\ce{H2O}$, pero uno es lineal y el otro angular; por eso el agua es polar y el $\ce{CO2}$ no. La teoría de Repulsión de los Pares de Electrones de la Capa de Valencia (RPECV) predice esas formas con una idea simple: los pares de electrones se alejan entre sí todo lo posible.</p>`,
      ideas: [
        { t: '1. Regiones de electrones',
          macro: tx`Las formas moleculares se miden (difracción, espectroscopía): $\ce{CO2}$ es lineal ($180^{\circ}$), $\ce{BF3}$ es plana con ángulos de $120^{\circ}$ y $\ce{CH4}$ es un tetraedro ($109{,}5^{\circ}$).`,
          submicro: tx`Alrededor del átomo central, cada enlace (simple, doble o triple: cuenta UNA vez) y cada par libre forman una región de carga negativa. Las regiones se repelen y se ubican lo más lejos posible: 2 regiones, en línea; 3, en un triángulo; 4, en un tetraedro; 5, en una bipirámide trigonal; 6, en un octaedro.`,
          simbolico: tx`Notación AXE: A átomo central, X átomos unidos, E pares libres. $\ce{CO2}$: $\mathrm{AX}_{2}$; $\ce{BF3}$: $\mathrm{AX}_{3}$; $\ce{CH4}$: $\mathrm{AX}_{4}$; $\ce{H2O}$: $\mathrm{AX}_{2}\mathrm{E}_{2}$.`,
          fig: { kind: 'geometria', id: 'CH4', angulos: true, nombres: true } },
        { t: '2. Geometría electrónica y geometría molecular',
          macro: tx`El amoníaco, $\ce{NH3}$, tiene forma de pirámide con el nitrógeno arriba; el agua es una «V».`,
          submicro: tx`La geometría ELECTRÓNICA describe todas las regiones (incluidos los pares libres); la MOLECULAR, solo dónde están los átomos. Los pares libres están ahí y empujan, pero no se «ven» en la forma. $\ce{NH3}$: 4 regiones (tetraédrica), 3 átomos: piramidal trigonal. $\ce{H2O}$: 4 regiones (tetraédrica), 2 átomos: angular. Si se ignoraran los pares libres, el agua sería lineal, y no lo es.`,
          simbolico: tx`$\mathrm{AX}_{4}$ tetraédrica · $\mathrm{AX}_{3}\mathrm{E}$ piramidal trigonal · $\mathrm{AX}_{2}\mathrm{E}_{2}$ angular · $\mathrm{AX}_{2}\mathrm{E}$ angular · $\mathrm{AX}_{4}\mathrm{E}$ balancín · $\mathrm{AX}_{3}\mathrm{E}_{2}$ forma de T · $\mathrm{AX}_{2}\mathrm{E}_{3}$ lineal · $\mathrm{AX}_{5}\mathrm{E}$ piramidal cuadrada · $\mathrm{AX}_{4}\mathrm{E}_{2}$ plana cuadrada.`,
          fig: { kind: 'geometria', id: 'NH3', angulos: true, nombres: true } },
        { t: '3. Los pares libres cierran los ángulos',
          macro: tx`Ángulos medidos: $\ce{CH4}$ $109{,}5^{\circ}$, $\ce{NH3}$ $107^{\circ}$, $\ce{H2O}$ $104{,}5^{\circ}$. Los tres tienen 4 regiones, pero el ángulo baja.`,
          submicro: tx`Un par libre solo está atraído por un núcleo y ocupa más espacio que un par enlazante: empuja a los enlaces y los junta. Más pares libres, ángulo más cerrado.`,
          simbolico: tx`Repulsiones: par libre–par libre $>$ par libre–par enlazante $>$ par enlazante–par enlazante. Por eso $\ce{H2O} < \ce{NH3} < \ce{CH4}$ en ángulo, y en $\ce{O3}$ ($\mathrm{AX}_{2}\mathrm{E}$) el ángulo es $117^{\circ}$, menor que $120^{\circ}$.`,
          fig: { kind: 'geometria', id: 'H2O', angulos: true, nombres: true } },
        { t: '4. Polaridad de la molécula',
          macro: tx`Un chorro de agua se desvía al acercarle una regla cargada; uno de tetracloruro de carbono, $\ce{CCl4}$, no. El agua es una molécula polar; el $\ce{CCl4}$, no polar, aunque sus enlaces $\ce{C}{-}\ce{Cl}$ son polares.`,
          submicro: tx`Cada enlace polar es un pequeño dipolo (una flecha hacia el átomo más electronegativo). La molécula es polar si la suma de esas flechas no es cero (momento dipolar neto $\mu \neq 0$). En geometrías simétricas con ligandos iguales ($\ce{CO2}$ lineal, $\ce{BF3}$ trigonal plana, $\ce{CCl4}$ tetraédrica) los dipolos se cancelan. En geometrías con pares libres en el central ($\ce{H2O}$, $\ce{NH3}$) o con ligandos distintos ($\ce{CHCl3}$, $\ce{HCN}$) no se cancelan.`,
          simbolico: tx`$\vec{\mu}_{\text{neto}} = \sum \vec{\mu}_{\text{enlace}}$. $\ce{CO2}$: $\overset{\delta-}{\ce{O}}{=}\overset{\delta+}{\ce{C}}{=}\overset{\delta-}{\ce{O}}$, dos flechas iguales y opuestas, $\mu = 0$. $\ce{H2O}$: las dos flechas apuntan hacia el oxígeno y se suman, $\mu \neq 0$.`,
          fig: { kind: 'dipolo', id: 'H2O' } }
      ],
      regla: tx`1) Lewis. 2) Cuenta regiones del central (enlace múltiple $=$ 1 región; par libre $=$ 1 región): geometría electrónica. 3) Mira solo los átomos: geometría molecular. 4) Pares libres $\Rightarrow$ ángulos menores que los ideales. 5) Polar si los dipolos de enlace no se cancelan.`,
      si: ['Para predecir forma y ángulos de moléculas e iones con un átomo central.', 'Antes de decidir la polaridad de una molécula y sus fuerzas intermoleculares.'],
      no: ['No digas que una molécula es polar solo porque sus enlaces lo son: mira la geometría ($\\ce{CO2}$, $\\ce{CCl4}$).', 'No cuentes un doble enlace como dos regiones.', 'La polaridad de una molécula no se aplica a iones como $\\ce{NH4+}$ o $\\ce{NO3-}$.'],
      porque: tx`Los electrones tienen carga negativa y se repelen; el arreglo que los mantiene más alejados es el de menor energía. Los pares libres, más «anchos» que los enlazantes, empujan más y cierran los ángulos.`,
      convenciones: [tx`Nombres de geometrías (Chang): lineal, angular, trigonal plana, piramidal trigonal, tetraédrica, bipiramidal trigonal, balancín, forma de T, octaédrica, piramidal cuadrada y plana cuadrada.`,
        tx`En los dibujos en perspectiva, la cuña sólida sale hacia el lector y la cuña rayada se aleja; las líneas normales están en el plano del papel.`,
        tx`Los ángulos citados son experimentales (por ejemplo, $104{,}5^{\circ}$ en $\ce{H2O}$) o ideales de la geometría electrónica. En esta app no se pregunta el ángulo exacto de moléculas como $\ce{H2S}$ o $\ce{PH3}$, que la regla escolar no explica bien, ni la polaridad de $\ce{PH3}$ y $\ce{O3}$.`, tx`Criterio de electronegatividad para la polaridad de los enlaces: ` + E.criterioTex()]
    }) + (K.act('hibridacion') ? K.teo({
      intro: tx`<p><b>Hibridación (tema adicional, activado en la configuración).</b> Para explicar las geometrías con orbitales, se combinan los orbitales de valencia del átomo central en orbitales híbridos equivalentes, uno por región de electrones.</p>`,
      ideas: [{ t: 'Orbitales híbridos según las regiones', macro: tx`Los cuatro enlaces $\ce{C}{-}\ce{H}$ del metano son idénticos, aunque el carbono tenga orbitales $2s$ y $2p$ distintos.`,
        submicro: tx`Un orbital $s$ y tres $p$ se mezclan en cuatro híbridos $sp^{3}$ iguales, dirigidos a los vértices de un tetraedro.`,
        simbolico: tx`2 regiones: $sp$ (lineal) · 3: $sp^{2}$ (trigonal plana) · 4: $sp^{3}$ (tetraédrica) · 5: $sp^{3}d$ · 6: $sp^{3}d^{2}$.` }]
    }) : '') + (K.act('orbitalesMoleculares') ? K.teo({
      intro: tx`<p><b>Orbitales moleculares (tema adicional, activado en la configuración).</b> Los orbitales atómicos de los dos átomos se combinan en orbitales enlazantes y antienlazantes que pertenecen a toda la molécula.</p>`,
      ideas: [{ t: 'Orden de enlace y magnetismo', macro: tx`El oxígeno líquido queda atrapado entre los polos de un imán: es paramagnético. La estructura de Lewis del $\ce{O2}$ no lo explica.`,
        submicro: tx`En el $\ce{O2}$ quedan dos electrones desapareados en orbitales antienlazantes $\pi^{*}$.`,
        simbolico: tx`Orden de enlace $= \tfrac{1}{2}(\text{e}^{-}\ \text{enlazantes} - \text{e}^{-}\ \text{antienlazantes})$: $\ce{H2}$ 1, $\ce{N2}$ 3, $\ce{O2}$ 2 (paramagnético), $\ce{F2}$ 1.` }]
    }) : ''),
    ej: [[0, 3], [8, 5], [6, 2]],
    errores: [
      tx`Ignorar los pares libres del átomo central: el agua sería lineal y es angular (concepción 10).`,
      tx`Confundir geometría electrónica (todas las regiones) con geometría molecular (solo los átomos).`,
      tx`Contar un doble o triple enlace como dos o tres regiones: es una sola.`,
      tx`Concluir que una molécula es polar porque tiene enlaces polares: el $\ce{CO2}$ y el $\ce{CCl4}$ no son polares (concepción 11).`,
      tx`Creer que una molécula simétrica es siempre no polar: si los ligandos son distintos ($\ce{CHCl3}$, $\ce{HCN}$) es polar.`,
      tx`Dar el ángulo ideal ($109{,}5^{\circ}$) para moléculas con pares libres: el ángulo real es menor.`
    ],
    preguntas: [
      // 1 · Geometría molecular (dos niveles)
      { d: 1, kind: 'concepto', tipo: 'Geometría molecular con RPECV', micro: 'mc-rpecv', gen: R => {
        const id = R.pick(GEO()), rp = E.rpecv(id), X = nXa(rp.axe), Ee = nEa(rp.axe), f = R.int(0, 1);
        const sinP = GX[X], dobles = GX[Math.min(6, X + Ee + extraDom(id))];
        const wr = [];
        addW(wr, rp.gMol, rp.gElec, 'u3-gelec-gmol');
        addW(wr, rp.gMol, sinP, 'm-geometria-sin-pares');
        if (dobles) addW(wr, rp.gMol, dobles, 'u3-doble-dos-regiones');
        K.shuf(R, GEOS).forEach(g => { if (wr.length < 5) addW(wr, rp.gMol, g, null); });
        return tt(R, {
          q: (f ? '¿Qué geometría molecular predice la teoría RPECV para ' : 'Según RPECV, ¿qué forma tiene ') + ceT(id) + '?',
          ok: rp.gMol, wr,
          why: { ok: tx`El átomo central tiene ${X} ${plural(X, 'región enlazante', 'regiones enlazantes')} y ${Ee} ${plural(Ee, 'par libre', 'pares libres')} ($${axeTex(rp.axe)}$): las regiones se ubican en una geometría ${rp.gElec} y la forma la dan solo los átomos.`,
            wr: [{ t: 'La forma depende solo de los átomos unidos; los pares libres no ocupan espacio.', mis: 'm-geometria-sin-pares' }, { t: 'Cada enlace doble o triple cuenta como varias regiones de electrones.', mis: 'u3-doble-dos-regiones' }, { t: 'La geometría molecular siempre coincide con la electrónica.', mis: 'u3-gelec-gmol' }] },
          sol: S('Lewis, regiones del central, geometría electrónica y, quitando los pares libres, la molecular.',
            [[tx`\ce{${id}}: ${X}\ \text{enlazadas} + ${Ee}\ \text{libres} = ${X + Ee}\ \text{regiones} \Rightarrow \text{${rp.gElec}}`, tx`${axeTex(rp.axe)} \Rightarrow \text{${rp.gMol}}`]], T(rp.gMol)),
          verif: { f: 'rpecv', args: [id], res: { gMol: rp.gMol } },
          key: 'gm|' + id + '|' + f, especies: [id]
        });
      } },
      // 2 · Regiones de electrones alrededor del central
      { d: 1, kind: 'problema', tipo: 'Regiones de electrones del átomo central', micro: 'mc-rpecv', gen: R => {
        const id = R.pick(GEO()), rp = E.rpecv(id), X = nXa(rp.axe), Ee = nEa(rp.axe), ans = X + Ee, cen = MOL()[id].atomos[0].el, f = R.int(0, 1);
        return numI(R, {
          q: (f ? '¿Cuántas regiones de densidad electrónica (dominios) hay alrededor del átomo central de ' : 'Según RPECV, ¿cuántas regiones de electrones rodean al ' + nEl(cen) + ' en ') + ceT(id) + '?',
          ans, u: '', min: 1, max: 9,
          dis: [{ v: X, mis: 'm-geometria-sin-pares' }, { v: ans + extraDom(id), mis: 'u3-doble-dos-regiones' }, { v: MOL()[id].atomos.length, mis: 'e-lewis-conteo' }, { v: val(cen), mis: 'e-valencia' }],
          sol: S('Cada átomo unido (con enlace simple, doble o triple) es una región; cada par libre del central, otra.',
            [[tx`\text{átomos unidos: } ${X};\ \text{pares libres: } ${Ee}`, tx`${X} + ${Ee} = ${ans} \Rightarrow \text{geometría electrónica ${rp.gElec}}`]], tx`${ans}\ \text{regiones}`),
          key: 'reg|' + id + '|' + f, especies: [id]
        });
      } },
      // 3 · Reconocer la geometría en el modelo dibujado
      { d: 1, kind: 'grafica', tipo: 'Nombrar la geometría de un modelo', micro: 'mc-rpecv', gen: R => {
        const id = R.pick(GEO()), rp = E.rpecv(id), f = R.int(0, 1), X = nXa(rp.axe);
        const wr = [];
        addW(wr, rp.gMol, rp.gElec, 'u3-gelec-gmol');
        addW(wr, rp.gMol, GX[X], 'm-geometria-sin-pares');
        K.shuf(R, GEOS).forEach(g => { if (wr.length < 5) addW(wr, rp.gMol, g, null); });
        return K.rep(R, {
          q: (f ? 'La figura muestra el modelo en perspectiva de ' + ceT(id) + ' (sin los nombres). ¿Cuál es su geometría molecular?' : '¿Qué nombre recibe la forma de ' + ceT(id) + ' que muestra la figura?'),
          fig: figSi({ kind: 'geometria', id, angulos: false, nombres: false, alt: altMol(id) }) || { kind: 'particulas', cajas: [{ titulo: 'Moléculas', estado: 'g', especies: [{ id, n: 2 }] }] },
          ok: rp.gMol, wr,
          sol: S('Fíjate solo en la posición de los átomos (las cuñas indican profundidad).', [[tx`${axeTex(rp.axe)} \Rightarrow \text{${rp.gMol}}`]], T(rp.gMol)),
          key: 'gfig|' + id + '|' + f, especies: [id]
        });
      } },
      // 4 · Geometría electrónica y molecular
      { d: 2, kind: 'concepto', tipo: 'Geometría electrónica frente a molecular', micro: 'mc-rpecv', gen: R => {
        const id = R.pick(GEO().filter(x => nEa(E.rpecv(x).axe) > 0)), rp = E.rpecv(id), X = nXa(rp.axe), f = R.int(0, 1);
        const op = (a, b) => 'Electrónica: ' + a + '; molecular: ' + b;
        const okT = op(rp.gElec, rp.gMol), wr = [];
        [[op(rp.gMol, rp.gElec), 'u3-gelec-gmol'], [op(rp.gElec, rp.gElec), 'u3-gelec-gmol'], [op(GX[X], GX[X]), 'm-geometria-sin-pares'], [op(rp.gMol, rp.gMol), 'u3-gelec-gmol'], [op(GX[X], rp.gMol), 'm-geometria-sin-pares'], [op(rp.gElec, GX[X]), 'm-geometria-sin-pares']]
          .forEach(([t, m]) => addW(wr, okT, t, m));
        K.shuf(R, GEOS).forEach(g => { if (wr.length < 5) addW(wr, okT, op(rp.gElec, g), null); });
        return tt(R, {
          q: (f ? '¿Cuáles son la geometría electrónica y la geometría molecular de ' : 'Para ' ) + ceT(id) + (f ? '?' : ', ¿qué geometría tienen sus regiones de electrones y qué forma tiene la molécula?'),
          ok: okT, wr,
          why: { ok: 'La electrónica incluye los pares libres del central; la molecular describe solo dónde están los átomos.',
            wr: [{ t: 'Los pares libres no cuentan para ninguna de las dos.', mis: 'm-geometria-sin-pares' }, { t: 'Son dos nombres para la misma cosa.', mis: 'u3-gelec-gmol' }, { t: 'La molecular incluye los pares libres y la electrónica no.', mis: 'u3-gelec-gmol' }] },
          sol: S('Regiones totales $\\Rightarrow$ geometría electrónica; quita los pares libres $\\Rightarrow$ molecular.', [[tx`${axeTex(rp.axe)}:\ ${X + nEa(rp.axe)}\ \text{regiones} \Rightarrow \text{${rp.gElec}}`, tx`${X}\ \text{átomos unidos} \Rightarrow \text{${rp.gMol}}`]], T(rp.gElec + ' / ' + rp.gMol)),
          verif: { f: 'rpecv', args: [id], res: { gElec: rp.gElec, gMol: rp.gMol } },
          key: 'eym|' + id + '|' + f, especies: [id]
        });
      } },
      // 5 · Comparar ángulos de enlace
      { d: 2, kind: 'concepto', tipo: 'Comparar ángulos de enlace', micro: 'mc-rpecv', gen: R => {
        let s = null;
        // Diferencias de al menos 5° y sin HCHO (120° es aproximado: H–C–H mide 116,5°) ni XeF2 (180° con cinco regiones).
        for (let k = 0; k < 60 && !s; k++) { const x = K.pickN(R, ANGS().filter(i => i !== 'HCHO' && i !== 'XeF2'), 3), g = x.map(i => MOL()[i].anguloNum[0]).sort((p, q) => p - q); if (g[1] - g[0] >= 5 && g[2] - g[1] >= 5) s = x; }
        if (!s) return null;
        const mayor = R.int(0, 1) === 1, a = id => MOL()[id].anguloNum[0];
        const ord = s.slice().sort((x, y) => a(y) - a(x)), ok = mayor ? ord[0] : ord[2];
        const wr = s.filter(x => x !== ok).map(x => ({ t: ceT(x), mis: nEa(MOL()[x].axe) ? 'm-geometria-sin-pares' : 'u3-doble-dos-regiones' }))
          .concat([{ t: 'Las tres tienen el mismo ángulo: todas tienen enlaces covalentes', mis: 'm-geometria-sin-pares' }, { t: 'Depende de la masa de los átomos unidos', mis: 'u3-fim-por-masa' }]);
        return tt(R, {
          q: '¿Cuál de estas especies tiene el ángulo de enlace ' + (mayor ? 'MAYOR' : 'MENOR') + ' alrededor del átomo central: ' + s.map(ceT).join(', ') + '?',
          ok: ceT(ok), wr,
          why: { ok: 'El ángulo lo fija el número de regiones del central (menos regiones, ángulo más abierto) y los pares libres suelen cerrarlo un poco más.',
            wr: [{ t: 'Los pares libres no influyen en los ángulos.', mis: 'm-geometria-sin-pares' }, { t: 'Un enlace doble cuenta como dos regiones y abre el ángulo.', mis: 'u3-doble-dos-regiones' }, { t: 'Los átomos más pesados se separan más.', mis: 'u3-fim-por-masa' }] },
          sol: S('Para cada especie: regiones del central, geometría electrónica y efecto de los pares libres.', [s.map(x => tx`\ce{${x}}: ${axeTex(MOL()[x].axe)},\ ${angR(MOL()[x])}`)], tx`\ce{${ok}}`),
          key: 'ang3|' + s.slice().sort().join(',') + '|' + (mayor ? 1 : 0), especies: s
        });
      } },
      // 6 · Dipolos dibujados: ¿molécula polar?
      { d: 2, kind: 'grafica', tipo: 'Leer los dipolos de una molécula', gen: R => {
        const id = R.pick(POLARES().filter(x => E.preguntable(x, 'dipolo'))), info = E.polaridadInfo(id), f = R.int(0, 1);
        const algunPolar = enlacesDe(id).some(e => E.dEN(e.a, e.b) > 0);
        const O = { p: 'Polar: los dipolos de enlace no se cancelan ($\\mu \\neq 0$)', c: 'No polar: hay enlaces polares, pero sus dipolos se cancelan ($\\mu = 0$)', n: 'No polar: ninguno de sus enlaces es polar', x: 'Polar: basta con que tenga un enlace polar', y: 'No polar: las moléculas con pares libres nunca son polares', z: 'Polar: toda molécula formada por dos elementos distintos es polar' };
        const okK = info.polar ? 'p' : algunPolar ? 'c' : 'n';
        const misK = { p: 'm-enlace-polar-molecula-polar', c: 'm-enlace-polar-molecula-polar', n: 'u3-criterio-en', x: 'm-enlace-polar-molecula-polar', y: 'm-geometria-sin-pares', z: 'm-enlace-polar-molecula-polar' };
        return K.rep(R, {
          q: (f ? 'La figura muestra los dipolos de enlace de ' + ceT(id) + ' (flechas hacia el átomo más electronegativo). ¿Qué se concluye?' : '¿Es polar la molécula ' + ceT(id) + '? Observa sus dipolos de enlace en la figura.'),
          fig: figSi({ kind: 'dipolo', id, alt: 'Molécula ' + id + ' con las cargas parciales y los dipolos de cada enlace.' }) || { kind: 'particulas', cajas: [{ titulo: 'Moléculas', estado: 'g', especies: [{ id, n: 2 }] }] },
          conv: crit(),
          ok: O[okK], wr: Object.keys(O).filter(k => k !== okK).map(k => ({ t: O[k], mis: misK[k] })),
          sol: S('Suma las flechas de los dipolos de enlace teniendo en cuenta la geometría.', [[tx`\ce{${id}}: \text{${E.rpecv(id).gMol || 'lineal'}}`, T(info.motivo || '')]], T(info.polar ? 'polar' : 'no polar')),
          verif: { f: 'polaridad', args: [id], res: info.polar },
          key: 'dip|' + id + '|' + f, especies: [id]
        });
      } },
      // 7 · ¿Cuál es polar? (concepción 11)
      { d: 2, kind: 'concepto', tipo: 'Molécula polar o no polar', micro: 'mc-rpecv', gen: R => {
        const pool = POLARES().filter(x => MOL()[x].central || MOL()[x].atomos.length === 2);
        const pol = pool.filter(x => E.polaridad(x)), np = pool.filter(x => !E.polaridad(x));
        const pidePolar = R.int(0, 1) === 1;
        const id = R.pick(pidePolar ? pol : np), otros = K.pickN(R, pidePolar ? np : pol, 4);
        const conPolares = x => enlacesDe(x).some(e => E.dEN(e.a, e.b) > 0);
        return tt(R, {
          q: '¿Cuál de estas moléculas es ' + (pidePolar ? 'POLAR' : 'NO POLAR') + '?',
          conv: crit(),
          ok: ceT(id), wr: otros.map(x => ({ t: ceT(x), mis: pidePolar ? (conPolares(x) ? 'm-enlace-polar-molecula-polar' : 'u3-criterio-en') : (nEa(E.rpecv(x).axe || '') ? 'm-geometria-sin-pares' : 'm-enlace-polar-molecula-polar') })),
          why: { ok: pidePolar ? 'Sus dipolos de enlace no se cancelan: tiene pares libres en el central, ligandos distintos o es diatómica con átomos diferentes.' : 'Su geometría es simétrica con ligandos iguales (o sus enlaces no son polares): los dipolos se cancelan.',
            wr: [{ t: 'Toda molécula con enlaces polares es polar.', mis: 'm-enlace-polar-molecula-polar' }, { t: 'Los pares libres del átomo central no afectan la polaridad.', mis: 'm-geometria-sin-pares' }, { t: 'Las moléculas con más átomos son más polares.', mis: 'u3-fim-por-masa' }] },
          sol: S('Para cada molécula: geometría y si los dipolos de enlace se cancelan.', [[id, ...otros].map(x => tx`\ce{${x}}: \text{${E.polaridad(x) ? 'polar' : 'no polar'}}`)], tx`\ce{${id}}`),
          verif: { f: 'polaridad', args: [id], res: pidePolar },
          key: 'pol|' + (pidePolar ? 1 : 0) + '|' + id + '|' + otros.slice().sort().join(','), especies: [id].concat(otros)
        });
      } },
      // 8 · Pares libres del central desde la fórmula (varios pasos)
      { d: 2, kind: 'pasos', tipo: 'Pares libres del átomo central desde la fórmula', micro: 'mc-rpecv', gen: R => {
        const id = R.pick(UNCENTRO().filter(x => MOL()[x].octeto === 'cumple' || MOL()[x].octeto === 'incompleto')), r = MOL()[id], cen = r.atomos[0].el, ans = r.atomos[0].libres, f = R.int(0, 1);
        const tot = E.lewis(id).electrones, ext = 2 * (libresTot(id) - ans), so = 2 * sumOrd(id);
        return numI(R, {
          kind: 'pasos',
          q: (f ? 'Sin ver ninguna figura, ¿cuántos pares libres tiene el átomo central de ' : 'Para predecir la geometría de ') + ceT(id) + cargaTxt(r.carga) + (f ? '?' : ' necesitas sus pares libres. ¿Cuántos tiene el ' + nEl(cen) + '?'),
          ans, u: '', min: 0, max: 4,
          dis: [{ v: 0, mis: 'm-geometria-sin-pares' }, { v: 2 * ans, mis: 'u3-pares-vs-electrones' }, { v: libresTot(id), mis: 'e-lewis-conteo' }, { v: ans + 1, mis: 'e-lewis-conteo' }],
          sol: S('Electrones totales, menos los de enlace, menos los pares libres de los átomos externos; lo que queda está en el central.',
            [[tx`\text{total} = ${tot}`, tx`\text{enlaces} = ${so};\ \text{pares libres externos} = ${ext}`], [tx`\dfrac{${tot} - ${so} - ${ext}}{2} = ${ans}`]], tx`${ans}`),
          key: 'plf|' + id + '|' + f, especies: [id]
        });
      } },
      // 9 · De Lewis a la polaridad: AXE, geometría y polaridad (varios pasos)
      { d: 3, kind: 'pasos', tipo: 'Cadena Lewis, RPECV y polaridad', micro: 'mc-rpecv', gen: R => {
        const id = R.pick(POLARES().filter(x => MOL()[x].central)), rp = E.rpecv(id), X = nXa(rp.axe), Ee = nEa(rp.axe), pol = E.polaridad(id), f = R.int(0, 2);
        const op = (axe, g, p) => '$' + axe + '$; ' + g + '; ' + (p ? 'polar' : 'no polar');
        const ok = op(axeTex(rp.axe), rp.gMol, pol), wr = [];
        const ax0 = '\\mathrm{AX}_{' + X + '}', axE1 = ax0 + '\\mathrm{E}' + (Ee + 1 > 1 ? '_{' + (Ee + 1) + '}' : '');
        [[op(ax0, GX[X], pol), 'm-geometria-sin-pares'], [op(axeTex(rp.axe), rp.gMol, !pol), 'm-enlace-polar-molecula-polar'], [op(axeTex(rp.axe), rp.gElec, pol), 'u3-gelec-gmol'],
          [op(ax0, GX[X], !pol), 'm-geometria-sin-pares'], [op(axE1, rp.gMol, pol), 'e-lewis-conteo'], [op(axeTex(rp.axe), rp.gElec, !pol), 'u3-gelec-gmol']].forEach(([t, m]) => addW(wr, ok, t, m));
        K.shuf(R, GEOS).forEach(g => { if (wr.length < 5) addW(wr, ok, op(axeTex(rp.axe), g, pol), null); });
        return pasosTT(R, {
          q: ['Completa la cadena para ' + ceT(id) + ': notación AXE, geometría molecular y polaridad.', 'A partir de la estructura de Lewis de ' + ceT(id) + ', ¿cuál es su notación AXE, su geometría molecular y su polaridad?',
            'Para la molécula ' + ceT(id) + ', indica en orden la notación AXE del átomo central, la geometría molecular y si es polar.'][f],
          conv: crit(), ok, wr,
          sol: S('Lewis, regiones del central (AXE), forma (solo átomos) y suma de los dipolos de enlace.',
            [[tx`\ce{${id}}: ${X}\ \text{átomos unidos},\ ${Ee}\ \text{pares libres} \Rightarrow ${axeTex(rp.axe)}`, tx`\text{geometría molecular: ${rp.gMol}}`], [T(E.polaridadInfo(id).motivo || '')]],
            tx`${axeTex(rp.axe)};\ \text{${rp.gMol}};\ \text{${pol ? 'polar' : 'no polar'}}`),
          fig: figSi({ kind: 'lewis', id }),
          verif: { f: 'rpecv', args: [id], res: { axe: rp.axe, gMol: rp.gMol } },
          key: 'cad|' + id + '|' + f, especies: [id]
        });
      } },
      // 10 · Misma fórmula general, distinta forma (concepción 10)
      { d: 3, kind: 'concepto', tipo: 'Fórmulas parecidas, formas distintas', micro: 'mc-rpecv', gen: R => {
        const P = [['BF3', 'NH3'], ['BF3', 'PCl3'], ['BF3', 'ClF3'], ['CO2', 'H2O'], ['CO2', 'SO2'], ['BeCl2', 'H2O'], ['CH4', 'SF4'], ['CCl4', 'SF4'], ['CCl4', 'XeF4'], ['CO2', 'O3'], ['SO3', 'NH3'], ['CO2', 'NO2'], ['BeCl2', 'H2S'], ['CS2', 'H2S'], ['NO3^-', 'NH3'], ['BF3', 'PH3']];
        const [a, b] = R.pick(P), f = R.int(0, 2), ga = E.rpecv(a).gMol, gb = E.rpecv(b).gMol, eb = MOL()[b].atomos[0].libres, cb = MOL()[b].atomos[0].el;
        const q = ['$\\ce{' + a + '}$ es ' + ga + ' y ' + ceT(b) + ' es ' + gb + ', aunque las dos fórmulas tienen la forma $\\mathrm{AB}_{' + nXa(E.rpecv(a).axe) + '}$. ¿Qué explica la diferencia?',
          '¿Por qué ' + ceT(b) + ' no tiene la misma forma ' + ga + ' que ' + ceT(a) + '?',
          'Un estudiante esperaba que ' + ceT(b) + ' fuera ' + ga + ', como ' + ceT(a) + ', pero es ' + gb + '. ¿Por qué?'][f];
        return tt(R, {
          q, ok: 'El ' + nEl(cb) + ' de ' + ceT(b) + ' tiene ' + (eb === 0 ? 'un electrón desapareado (sin par libre completo)' : eb + ' ' + plural(eb, 'par libre', 'pares libres')) + (eb === 0 ? ' que ocupa una región de electrones y cambia la forma' : eb === 1 ? ' que ocupa una región de electrones y cambia la forma' : ' que ocupan regiones de electrones y cambian la forma'),
          wr: [{ t: 'Los átomos de ' + ceT(b) + ' son más pesados y la molécula se dobla', mis: 'm-geometria-sin-pares' },
            { t: 'El átomo central de ' + ceT(b) + ' es más electronegativo y atrae a los átomos unidos', mis: 'm-geometria-sin-pares' },
            { t: ceT(b) + ' es polar y por eso se deforma', mis: 'm-enlace-polar-molecula-polar' },
            { t: ceT(a) + ' tiene enlaces dobles que cuentan como más regiones', mis: 'u3-doble-dos-regiones' }],
          why: { ok: 'Los pares libres repelen a los pares enlazantes igual (o más) que otros enlaces: cuentan para la geometría electrónica.',
            wr: [{ t: 'La forma depende solo de cuántos átomos están unidos al central.', mis: 'm-geometria-sin-pares' }, { t: 'Las moléculas polares se doblan por la atracción entre sus cargas.', mis: 'm-enlace-polar-molecula-polar' }, { t: 'Los enlaces múltiples ocupan varias regiones.', mis: 'u3-doble-dos-regiones' }] },
          sol: S('Compara la notación AXE de las dos: la diferencia está en los pares libres del central.', [[tx`\ce{${a}}: ${axeTex(E.rpecv(a).axe)} \Rightarrow \text{${ga}}`, tx`\ce{${b}}: ${axeTex(E.rpecv(b).axe)} \Rightarrow \text{${gb}}`]], T('pares libres en el central de ') + Q.ce(b)),
          key: 'ab|' + a + '|' + b + '|' + f, especies: [a, b]
        });
      } },
      // 11 · Ángulo de enlace
      { d: 1, kind: 'concepto', tipo: 'Ángulo de enlace aproximado', micro: 'mc-rpecv', gen: R => {
        const id = R.pick(ANGS()), r = MOL()[id], rp = E.rpecv(id), X = nXa(rp.axe), f = R.int(0, 1);
        const ok = '$' + angR(r) + '$', ideal = rp.anguloIdeal, sinP = { 2: 180, 3: 120, 4: 109.5, 5: 120, 6: 90 }[X];
        const wr = [];
        if (typeof ideal === 'number' && Math.abs(ideal - r.anguloNum[0]) > 0.6) wr.push({ t: '$' + angT(ideal) + '$', mis: 'm-geometria-sin-pares' });
        if (Math.abs(sinP - r.anguloNum[0]) > 0.6) wr.push({ t: '$' + angT(sinP) + '$', mis: 'm-geometria-sin-pares' });
        [180, 120, 109.5, 90, 104.5, 107].forEach(v => { if (Math.abs(v - r.anguloNum[0]) > 0.6) wr.push({ t: '$' + angT(v) + '$', mis: null }); });
        return tt(R, {
          q: (f ? '¿Cuál es el ángulo de enlace aproximado alrededor del átomo central de ' : 'Según su geometría, ¿qué ángulo forman los enlaces del átomo central en ') + ceT(id) + '?',
          ok, wr,
          why: { ok: tx`Tiene ${X + nEa(rp.axe)} regiones (geometría electrónica ${rp.gElec})` + (nEa(rp.axe) ? (libresOpuestos(r) ? ': los pares libres quedan opuestos y el ángulo es el ideal.' : ' y los pares libres cierran un poco el ángulo.') : ' sin pares libres: el ángulo es el ideal.'),
            wr: [{ t: 'Los pares libres no cambian el ángulo.', mis: 'm-geometria-sin-pares' }, { t: 'Cada enlace doble ocupa dos regiones.', mis: 'u3-doble-dos-regiones' }, { t: 'Todas las moléculas con átomo central tienen $109{,}5^{\\circ}$.', mis: 'u3-gelec-gmol' }] },
          sol: S('Regiones del central $\\Rightarrow$ ángulo ideal; pares libres $\\Rightarrow$ ' + (libresOpuestos(r) ? 'opuestos: el ángulo es el ideal.' : 'algo menor.'), [[tx`${axeTex(rp.axe)}:\ \text{${rp.gElec}}`, tx`\text{ángulo: } ${angR(r)}`]], angR(r)),
          key: 'ang|' + id + '|' + f, especies: [id]
        });
      } },
      // 12 · Pares libres del central en especies con octeto expandido e iones (varios pasos)
      { d: 3, kind: 'pasos', tipo: 'Pares libres en octetos expandidos e iones', micro: 'mc-rpecv', gen: R => {
        const pool = UNCENTRO().filter(x => MOL()[x].octeto === 'expandido' || MOL()[x].carga);
        const id = R.pick(pool), r = MOL()[id], cen = r.atomos[0].el, ans = r.atomos[0].libres, f = R.int(0, 2), rp = E.rpecv(id);
        const tot = E.lewis(id).electrones, ext = 2 * (libresTot(id) - ans), so = 2 * sumOrd(id);
        const q = ['¿Cuántos pares libres tiene el átomo central de ' + ceT(id) + cargaTxt(r.carga) + '?', 'Para aplicar RPECV a ' + ceT(id) + cargaTxt(r.carga) + ', ¿cuántos pares libres hay sobre el ' + nEl(cen) + '?', 'Dibuja la estructura de Lewis de ' + ceT(id) + cargaTxt(r.carga) + '. ¿Cuántos pares de electrones sin compartir quedan en el ' + nEl(cen) + '?'][f];
        return numI(R, {
          kind: 'pasos', q, ans, u: '', min: 0, max: 4,
          dis: [{ v: Math.max(0, (8 - 2 * ordAt(id, 0)) / 2), mis: 'm-octeto-proposito' }, { v: (tot + (r.carga || 0) - so - ext) / 2, mis: 'e-lewis-conteo' }, { v: 2 * ans, mis: 'u3-pares-vs-electrones' }, { v: 0, mis: 'm-geometria-sin-pares' }],
          sol: S('Cuenta todos los electrones (con la carga), resta los de enlace y los pares libres de los átomos externos.',
            [[tx`\text{total} = ${tot}`, tx`\text{enlaces} = ${so};\ \text{externos} = ${ext}`], [tx`\dfrac{${tot} - ${so} - ${ext}}{2} = ${ans} \Rightarrow ${axeTex(rp.axe)}\ (\text{${rp.gMol}})`]], tx`${ans}`),
          key: 'plx|' + id + '|' + f, especies: [id]
        });
      } },
      // 13 · Geometría alrededor de cada átomo en moléculas con varios centros
      { d: 2, kind: 'grafica', tipo: 'Geometría en moléculas con varios centros', micro: 'mc-rpecv', gen: R => {
        const C2 = [];
        ['C2H4', 'C2H2', 'CH3OH', 'C2H5OH', 'H2O2'].forEach(id => { const cs = E.rpecv(id).centros || []; const vis = {}; cs.forEach(c => { const k = c.el + c.axe; if (!vis[k]) { vis[k] = 1; C2.push({ id, c, n: cs.filter(x => x.el === c.el).length }); } }); });
        const sel = R.pick(C2), id = sel.id, c = sel.c, f = R.int(0, 2), pideAng = R.int(0, 1) === 1 && !!c.angulo && !(MOL()[id].noPreguntar || []).includes('angulo');
        const alr = sel.n > 1 ? 'alrededor de cada átomo de ' + nEl(c.el) : 'alrededor del átomo de ' + nEl(c.el);
        const fr = ['La figura muestra el modelo de ' + ceT(id) + '. ', 'Observa la molécula ' + ceT(id) + ' en la figura. ', 'En la molécula ' + ceT(id) + ' (figura), '][f];
        const fig = figSi({ kind: 'geometria', id, angulos: false, nombres: false, alt: altMol(id) }) || { kind: 'particulas', cajas: [{ titulo: 'Moléculas', estado: 'g', especies: [{ id, n: 2 }] }] };
        if (pideAng) {
          const op = ['180^{\\circ}', '120^{\\circ}', '109{,}5^{\\circ}', '90^{\\circ}', '60^{\\circ}'];
          const okT = c.angulo.replace('\\approx ', '').replace('< ', '');
          const okS = c.menor ? 'menor que $' + okT + '$' : '$' + c.angulo + '$';
          return K.rep(R, { q: fr + (f === 2 ? '¿qué' : '¿Qué') + ' ángulo aproximado forman los enlaces ' + alr + '?', fig,
            ok: okS, wr: op.filter(x => x !== okT).map(x => ({ t: '$' + x + '$', mis: 'm-geometria-sin-pares' })).concat(c.menor ? [{ t: '$' + okT + '$ exactos', mis: 'm-geometria-sin-pares' }] : []),
            sol: S('Mira solo las regiones alrededor de ese átomo.', [[tx`\ce{${c.el}}: ${axeTex(c.axe)} \Rightarrow \text{${c.gElec}}`, tx`\text{ángulo: } ${c.angulo}`]], c.angulo),
            key: 'mc|' + id + '|' + c.el + '|a|' + f, especies: [id] });
        }
        const wr = [];
        if (c.gElec !== c.gMol) wr.push({ t: c.gElec, mis: 'u3-gelec-gmol' });
        const sp = GX[nXa(c.axe)]; if (sp !== c.gMol) wr.push({ t: sp, mis: 'm-geometria-sin-pares' });
        ['lineal', 'angular', 'trigonal plana', 'piramidal trigonal', 'tetraédrica', 'plana cuadrada'].forEach(g => { if (g !== c.gMol) wr.push({ t: g, mis: null }); });
        return K.rep(R, { q: fr + (f === 2 ? '¿qué' : '¿Qué') + ' geometría hay ' + alr + '?', fig, ok: c.gMol, wr,
          sol: S('En moléculas con varios centros se aplica RPECV a cada átomo central por separado.', [[tx`\ce{${c.el}}: ${axeTex(c.axe)} \Rightarrow \text{${c.gMol}}`]], T(c.gMol)),
          key: 'mc|' + id + '|' + c.el + '|g|' + f, especies: [id] });
      } },
      // 14 · Ligandos distintos: polar aunque la geometría sea simétrica
      { d: 3, kind: 'concepto', tipo: 'Polaridad con ligandos distintos', micro: 'mc-rpecv', gen: R => {
        const P = [['CHCl3', 'CCl4'], ['CH2Cl2', 'CCl4'], ['CHCl3', 'CH4'], ['CH2Cl2', 'CH4'], ['HCN', 'CO2'], ['HCN', 'CS2'], ['HCHO', 'BF3'], ['HCHO', 'SO3'], ['CHCl3', 'SiH4'], ['CH2Cl2', 'SiH4'], ['HCN', 'BeCl2']];
        const [p, n] = R.pick(P), f = R.int(0, 2), g = E.rpecv(p).gMol;
        const q = ['$\\ce{' + p + '}$ y ' + ceT(n) + ' tienen la misma geometría (' + g + '), pero solo ' + ceT(p) + ' es polar. ¿Por qué?',
          '¿Por qué ' + ceT(p) + ' es polar si su geometría, ' + g + ', es la misma que la de ' + ceT(n) + ', que no es polar?',
          'Un estudiante dice: «' + ceT(p) + ' es ' + g + ' como ' + ceT(n) + ', así que tampoco es polar». ¿Qué está mal?'][f];
        return tt(R, {
          q, conv: enConv(elsDe(p).concat(elsDe(n)).filter((e, i, a) => a.indexOf(e) === i)),
          ok: 'En ' + ceT(p) + ' los átomos unidos al central son distintos: sus dipolos de enlace son diferentes y no se cancelan',
          wr: [{ t: ceT(p) + ' tiene pares libres en el átomo central', mis: 'm-geometria-sin-pares' },
            { t: 'Todo lo que tenga enlaces polares es polar; ' + ceT(n) + ' no tiene enlaces polares', mis: 'm-enlace-polar-molecula-polar' },
            { t: ceT(p) + ' es más pesada y por eso es polar', mis: 'u3-fim-por-masa' },
            { t: 'En realidad ' + ceT(n) + ' también es polar', mis: 'm-enlace-polar-molecula-polar' }],
          why: { ok: 'Para que los dipolos se anulen se necesitan geometría simétrica Y ligandos iguales.',
            wr: [{ t: 'Basta con que la geometría sea simétrica para que la molécula sea no polar.', mis: 'm-enlace-polar-molecula-polar' }, { t: 'La polaridad depende de la masa molar.', mis: 'u3-fim-por-masa' }, { t: 'Una molécula es polar solo si tiene pares libres en el central.', mis: 'm-geometria-sin-pares' }] },
          sol: S('Suma los dipolos de enlace: con ligandos distintos, la suma no se anula aunque la forma sea simétrica.', [[tx`\ce{${n}}: \text{${g}, ligandos iguales} \Rightarrow \mu = 0`, tx`\ce{${p}}: \text{${g}, ligandos distintos} \Rightarrow \mu \neq 0`]], T('ligandos distintos')),
          verif: { f: 'polaridad', args: [p], res: true },
          key: 'lig|' + p + '|' + n + '|' + f, especies: [p, n]
        });
      } },
      // 15 · Por qué el ángulo es menor (pares libres)
      { d: 2, kind: 'concepto', tipo: 'Pares libres y ángulos de enlace', micro: 'mc-rpecv', gen: R => {
        const P = [['H2O', 'CH4'], ['NH3', 'CH4'], ['H2O', 'NH3'], ['O3', 'BF3'], ['NO2^-', 'NO3^-'], ['SO2', 'SO3'], ['O3', 'SO3'], ['H2O', null], ['NH3', null], ['O3', null], ['NO2^-', null], ['SO2', null]];
        const [a, b] = R.pick(P), f = R.int(0, 2), ra = MOL()[a], ideal = E.rpecv(a).anguloIdeal;
        const refT = b ? 'el de ' + ceT(b) + ' ($' + angR(MOL()[b]) + '$)' : 'el ángulo ideal de su geometría electrónica ($' + angT(ideal) + '$)';
        const q = ['¿Por qué el ángulo de enlace de ' + ceT(a) + ' ($' + angR(ra) + '$) es menor que ' + refT + '?',
          'El ángulo en ' + ceT(a) + ' mide $' + angR(ra) + '$. ¿Por qué es más cerrado que ' + refT + '?',
          '¿Qué explica que ' + ceT(a) + ' tenga un ángulo de $' + angR(ra) + '$, menor que ' + refT + '?'][f];
        return tt(R, {
          q, ok: 'Los pares libres del átomo central ocupan más espacio que los pares enlazantes y empujan a los enlaces, cerrando el ángulo',
          wr: [{ t: 'Los pares libres no influyen; el ángulo es menor porque los átomos unidos son más pequeños', mis: 'm-geometria-sin-pares' },
            { t: 'Los átomos unidos al central se atraen entre sí', mis: 'u3-gelec-gmol' },
            { t: 'Tiene menos regiones de electrones', mis: 'u3-doble-dos-regiones' },
            { t: 'Es una molécula polar y la polaridad cierra los ángulos', mis: 'm-enlace-polar-molecula-polar' }],
          why: { ok: 'Repulsión par libre–par enlazante $>$ par enlazante–par enlazante: los enlaces se juntan.',
            wr: [{ t: 'Los pares libres no se repelen con nada porque no forman enlaces.', mis: 'm-geometria-sin-pares' }, { t: 'La geometría electrónica de las dos especies es distinta.', mis: 'u3-gelec-gmol' }, { t: 'Los enlaces dobles abren los ángulos de las demás.', mis: 'u3-doble-dos-regiones' }] },
          sol: S('Compara las notaciones AXE: misma geometría electrónica, pero con pares libres en el central.', [[tx`\ce{${a}}: ${axeTex(ra.axe)},\ ${angR(ra)}`, b ? tx`\ce{${b}}: ${axeTex(MOL()[b].axe)},\ ${angR(MOL()[b])}` : tx`\text{ideal: } ${angT(ideal)}`]], T('pares libres en el central')),
          key: 'apl|' + a + '|' + (b || 'ideal') + '|' + f, especies: [a].concat(b ? [b] : [])
        });
      } },
      // 16 · (Tema adicional, apagado) Hibridación del átomo central
      { d: 2, kind: 'concepto', act: 'hibridacion', tipo: 'Hibridación del átomo central', micro: 'mc-rpecv', gen: R => {
        const id = R.pick(GEO()), rp = E.rpecv(id), n = nXa(rp.axe) + nEa(rp.axe), f = R.int(0, 1);
        const H = { 2: 'sp', 3: 'sp^{2}', 4: 'sp^{3}', 5: 'sp^{3}d', 6: 'sp^{3}d^{2}' };
        const nx = nXa(rp.axe), nd = Math.min(6, n + extraDom(id));
        const wr = Object.keys(H).filter(k => +k !== n).map(k => ({ t: '$' + H[k] + '$', mis: +k === nx ? 'm-geometria-sin-pares' : +k === nd ? 'u3-doble-dos-regiones' : null }));
        return tt(R, {
          q: (f ? '¿Qué hibridación tiene el átomo central de ' : 'Según el número de regiones de electrones, ¿cuál es la hibridación del central en ') + ceT(id) + '?',
          ok: '$' + H[n] + '$', wr,
          why: { ok: 'Se forma un orbital híbrido por cada región de electrones del central (enlaces y pares libres).',
            wr: [{ t: 'Solo los átomos unidos cuentan para la hibridación.', mis: 'm-geometria-sin-pares' }, { t: 'Cada enlace doble necesita dos orbitales híbridos.', mis: 'u3-doble-dos-regiones' }, { t: 'La hibridación siempre es $sp^{3}$ para cumplir el octeto.', mis: 'm-octeto-proposito' }] },
          sol: S('Regiones del central $\\Rightarrow$ número de orbitales híbridos.', [[tx`${axeTex(rp.axe)}: ${n}\ \text{regiones} \Rightarrow ${H[n]}`]], H[n]),
          key: 'hib|' + id + '|' + f, especies: [id]
        });
      } },
      // 17 · (Tema adicional, apagado) Orbitales moleculares: orden de enlace y magnetismo
      { d: 3, kind: 'concepto', act: 'orbitalesMoleculares', tipo: 'Orden de enlace con orbitales moleculares', gen: R => {
        const D = { H2: [1, false], N2: [3, false], O2: [2, true], F2: [1, false] };
        const id = R.pick(Object.keys(D)), [ord, para] = D[id], f = R.int(0, 2);
        const op = (o, p) => 'Orden de enlace $' + o + '$; ' + (p ? 'paramagnético' : 'diamagnético');
        return tt(R, {
          q: ['Según la teoría de orbitales moleculares, ¿qué orden de enlace y qué comportamiento magnético tiene ', 'Con orbitales moleculares, describe ', 'Para la molécula '][f] + ceT(id) + (f === 2 ? ', ¿cuál es su orden de enlace y es para- o diamagnética?' : '?'),
          ok: op(ord, para), wr: [{ t: op(ord, !para), mis: 'e-hund' }, { t: op(ord + 1, para), mis: 'e-lewis-conteo' }, { t: op(Math.max(0, ord - 1), para), mis: 'e-lewis-conteo' }, { t: op(ord + 1, !para), mis: 'e-lewis-conteo' }],
          why: { ok: 'Orden $= \\tfrac{1}{2}(\\text{enlazantes} - \\text{antienlazantes})$; hay paramagnetismo si quedan electrones desapareados en los orbitales moleculares.',
            wr: [{ t: 'Toda molécula con octeto completo es diamagnética.', mis: 'm-octeto-proposito' }, { t: 'El orden de enlace es el número de electrones compartidos.', mis: 'u3-pares-vs-electrones' }, { t: 'El magnetismo depende solo de la masa molar.', mis: 'u3-fim-por-masa' }] },
          sol: S('Llena los orbitales moleculares y cuenta electrones enlazantes y antienlazantes.', [[tx`\ce{${id}}: \text{orden} = ${ord}`]], T(para ? 'paramagnético' : 'diamagnético')),
          key: 'om|' + id + '|' + f, especies: [id]
        });
      } }
    ]
  };

  // ======================================================================================
  // qu35 · Fuerzas intermoleculares
  // ======================================================================================
  // Puntos de ebullición normales (°C, 1 atm; valores de tablas usuales, redondeados).
  const PEB = { H2: -253, N2: -196, O2: -183, F2: -188, Cl2: -34, HF: 20, HCl: -85, HBr: -67, H2O: 100, H2S: -60, NH3: -33, CH4: -162, SiH4: -112,
    CCl4: 77, CHCl3: 61, CH2Cl2: 40, CS2: 46, CO: -191, HCN: 26, HCHO: -19, CH3OH: 65, C2H5OH: 78, H2O2: 150 };
  // Conjuntos de cinco en los que el orden real sigue la regla escolar: puentes de H primero; después, más electrones
  // (London); con igual número de electrones, la polaridad desempata.
  const SETS5 = [['H2O', 'H2S', 'SiH4', 'CH4', 'H2'], ['HF', 'Cl2', 'HCl', 'F2', 'N2'], ['CH3OH', 'HCHO', 'O2', 'N2', 'H2'], ['CCl4', 'CHCl3', 'CH2Cl2', 'CH4', 'H2'],
    ['H2O2', 'H2O', 'CS2', 'Cl2', 'F2'], ['C2H5OH', 'CH3OH', 'HCHO', 'CH4', 'H2'], ['HBr', 'HCl', 'F2', 'N2', 'H2']];
  const nE = id => { const p = Q.parse(id); let s = 0; Object.keys(p.comp).forEach(el => { s += ELM(el).z * p.comp[el]; }); return s - (p.carga || 0); };
  const phF = id => E.fim(id).includes('puente-h');
  const polF = id => !!E.polaridad(id);
  const conH = id => elsDe(id).includes('H');
  const conNOF = id => elsDe(id).some(e => ['N', 'O', 'F'].includes(e));
  // Polaridad que no depende solo de enlaces con 0 < ΔEN < 0,5 (zona gris del criterio): H2S, PH3 quedan fuera.
  const polClara = id => !(polF(id) && enlacesDe(id).every(e => E.dEN(e.a, e.b) < 0.5));
  const FIMOK = () => una('fimok', () => NEUTRAS().filter(id => E.preguntable(id, 'fim') && polClara(id)));
  const FN = { london: 'fuerzas de London', dipolo: 'fuerzas dipolo-dipolo', 'puente-h': 'puentes de hidrógeno', 'ion-dipolo': 'atracciones ion-dipolo' };
  const lista = a => (a.length < 2 ? a.join('') : (a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1]).replace(/ y (?=h?i(?!e))/g, ' e '));
  const may = s => s.charAt(0).toUpperCase() + s.slice(1);
  const fimTxt = arr => may((arr.length === 1 ? 'solo ' : '') + lista(arr.map(f => FN[f])));
  const gC = v => Q.n(v, 0) + '\\ ^{\\circ}\\mathrm{C}';
  const enlaceRep = id => { const es = enlacesDe(id); return es.find(e => e.b === 'H' && ['N', 'O', 'F'].includes(e.a)) || es[0]; };
  const SOLUBLES = () => una('solubles', () => IONICOS().filter(c => ['NaCl', 'KCl', 'NaF', 'KF', 'BaCl2'].includes(c.id)));
  const describe = id => tx`\ce{${id}}: ${phF(id) ? '\\text{puentes de H}' : polF(id) ? '\\text{polar, sin puentes de H}' : '\\text{no polar}'},\ ${nE(id)}\ \mathrm{e^{-}}`;

  C.qu35 = {
    objetivo: [
      'Distinguir los enlaces DENTRO de una molécula de las fuerzas ENTRE moléculas, y reconocer que hervir o fundir una sustancia molecular solo vence estas últimas.',
      'Identificar las fuerzas intermoleculares de una sustancia (London, dipolo-dipolo, puente de hidrógeno, ion-dipolo) a partir de su estructura y su polaridad.',
      'Usar las fuerzas intermoleculares para comparar puntos de ebullición, explicar el estado físico y predecir la solubilidad («semejante disuelve a semejante»).'
    ],
    teoria: K.teo({
      intro: tx`<p>El agua hierve a $100\ ^{\circ}\mathrm{C}$ y el sulfuro de hidrógeno, $\ce{H2S}$, cuyas moléculas pesan casi el doble, a $-60\ ^{\circ}\mathrm{C}$. La diferencia no está en los enlaces de cada molécula, sino en cuánto se atraen las moléculas entre sí: las fuerzas intermoleculares.</p>`,
      ideas: [
        { t: '1. Dentro y entre moléculas',
          macro: tx`Evaporar un mol de agua cuesta unos $41\ \mathrm{kJ}$; romper los dos enlaces $\ce{O}{-}\ce{H}$ de cada molécula de un mol de agua cuesta unos $926\ \mathrm{kJ}$. Al hervir, el vapor sigue siendo agua.`,
          submicro: tx`Los enlaces covalentes unen los átomos DENTRO de cada molécula; las fuerzas intermoleculares son atracciones mucho más débiles ENTRE moléculas vecinas. Al fundir o hervir una sustancia molecular las moléculas se separan unas de otras, pero cada una queda entera.`,
          simbolico: tx`$\ce{H2O(l) -> H2O(g)}$ es un cambio físico: la fórmula no cambia. Romper los enlaces sería otra cosa, $\ce{2H2O -> 2H2 + O2}$, un cambio químico.`,
          fig: { kind: 'fim', id: 'H2O', n: 3 } },
        { t: '2. Fuerzas de London (dispersión)',
          macro: tx`Hasta los gases nobles y el nitrógeno se pueden licuar si se enfrían lo suficiente: $\ce{N2}$ hierve a $-196\ ^{\circ}\mathrm{C}$, $\ce{Cl2}$ a $-34\ ^{\circ}\mathrm{C}$ y $\ce{CCl4}$ es líquido a temperatura ambiente.`,
          submicro: tx`En cualquier molécula, la nube de electrones se deforma un instante y crea un dipolo momentáneo, que induce otro en la molécula vecina: se atraen. Existen entre TODAS las moléculas, polares o no, y crecen con el número de electrones (moléculas más grandes, nubes más deformables).`,
          simbolico: tx`$\ce{F2}$ ($18\ \mathrm{e^{-}}$) $-188\ ^{\circ}\mathrm{C}$ $<$ $\ce{Cl2}$ ($34\ \mathrm{e^{-}}$) $-34\ ^{\circ}\mathrm{C}$; $\ce{CH4}$ ($10\ \mathrm{e^{-}}$) $-162\ ^{\circ}\mathrm{C}$ $<$ $\ce{CCl4}$ ($74\ \mathrm{e^{-}}$) $77\ ^{\circ}\mathrm{C}$.`,
          fig: { kind: 'fim', id: 'CH4', n: 3 } },
        { t: '3. Fuerzas dipolo-dipolo',
          macro: tx`El metanal, $\ce{HCHO}$, hierve a $-19\ ^{\circ}\mathrm{C}$ y el oxígeno, $\ce{O2}$, con el mismo número de electrones (16), a $-183\ ^{\circ}\mathrm{C}$.`,
          submicro: tx`Las moléculas polares tienen un extremo $\delta^{+}$ y otro $\delta^{-}$ permanentes; se orientan de modo que el extremo positivo de una quede cerca del negativo de la vecina. Se suman a las de London.`,
          simbolico: tx`Solo actúan entre moléculas POLARES (momento dipolar neto $\mu \neq 0$, tema 3.4): $\ce{HCl}$, $\ce{HCHO}$, $\ce{CHCl3}$. El $\ce{CO2}$ y el $\ce{CCl4}$ no las tienen, aunque sus enlaces sean polares.`,
          fig: { kind: 'dipolo', id: 'HCHO' } },
        { t: '4. Puente de hidrógeno',
          macro: tx`$\ce{H2O}$ ($100\ ^{\circ}\mathrm{C}$), $\ce{HF}$ ($20\ ^{\circ}\mathrm{C}$) y $\ce{NH3}$ ($-33\ ^{\circ}\mathrm{C}$) hierven mucho más alto que $\ce{CH4}$ ($-162\ ^{\circ}\mathrm{C}$), que tiene el mismo número de electrones (10).`,
          submicro: tx`Es una atracción dipolo-dipolo especialmente intensa: un $\ce{H}$ unido a $\ce{N}$, $\ce{O}$ o $\ce{F}$ queda casi sin electrones y se acerca mucho a un par libre de un $\ce{N}$, $\ce{O}$ o $\ce{F}$ de otra molécula. El $\ce{H}$ unido a carbono ($\ce{CH4}$, $\ce{HCHO}$) NO forma puentes de hidrógeno.`,
          simbolico: tx`Se dibuja punteado entre moléculas: $\ce{O}{-}\ce{H}\cdots\ce{O}$, $\ce{N}{-}\ce{H}\cdots\ce{N}$, $\ce{F}{-}\ce{H}\cdots\ce{F}$. Basta con que una molécula aporte el $\ce{H}$ y la otra el par libre: el agua forma puentes de hidrógeno con el metanal.`,
          fig: { kind: 'fim', id: 'CH3OH', n: 3 } },
        { t: '5. Ion-dipolo y solubilidad',
          macro: tx`La sal se disuelve en agua y no en tetracloruro de carbono; el aceite, al revés. «Semejante disuelve a semejante».`,
          submicro: tx`Al disolverse un compuesto iónico, cada ion queda rodeado de moléculas de agua: los cationes atraen el extremo $\delta^{-}$ (el oxígeno) y los aniones el extremo $\delta^{+}$ (los hidrógenos). Estas atracciones ion-dipolo compensan la ruptura de la red. Un disolvente no polar no puede rodear así a los iones.`,
          simbolico: tx`$\ce{NaCl(s) -> Na+(ac) + Cl-(ac)}$. Iónicas y polares se disuelven en disolventes polares ($\ce{H2O}$); no polares, en no polares ($\ce{CCl4}$, $\ce{CS2}$).`,
          fig: { kind: 'fim', id: 'Na^+', n: 4 } },
        { t: '6. Comparar puntos de ebullición',
          macro: tx`A $25\ ^{\circ}\mathrm{C}$ y $1\ \mathrm{atm}$, $\ce{CH4}$ y $\ce{HCl}$ son gases; $\ce{H2O}$, $\ce{CH3OH}$ y $\ce{CCl4}$, líquidos. Cuanto más intensas las fuerzas intermoleculares, mayor el punto de ebullición y menos volátil la sustancia.`,
          submicro: tx`Primero mira si hay puentes de hidrógeno. Entre sustancias sin ellos (o todas con ellos), el número de electrones suele decidir: las fuerzas de London de una molécula grande pueden superar a las dipolo-dipolo de una pequeña. Con igual número de electrones, la polar hierve más alto.`,
          simbolico: tx`$\ce{CCl4}$ (no polar, $74\ \mathrm{e^{-}}$, $77\ ^{\circ}\mathrm{C}$) hierve más alto que $\ce{CHCl3}$ (polar, $58\ \mathrm{e^{-}}$, $61\ ^{\circ}\mathrm{C}$). $\ce{H2O}$ ($10\ \mathrm{e^{-}}$, $100\ ^{\circ}\mathrm{C}$) hierve más alto que $\ce{H2S}$ ($18\ \mathrm{e^{-}}$, $-60\ ^{\circ}\mathrm{C}$) por sus puentes de hidrógeno.` }
      ],
      regla: tx`1) ¿Es un ion en agua? Ion-dipolo. 2) London: siempre. 3) ¿Molécula polar? Dipolo-dipolo. 4) ¿$\ce{H}$ unido a $\ce{N}$, $\ce{O}$ o $\ce{F}$? Puentes de hidrógeno. Para comparar puntos de ebullición: puentes de H primero; después, número de electrones; con igual número, la polar.`,
      si: ['Para explicar estados físicos, puntos de fusión y de ebullición de sustancias moleculares.', 'Para predecir si una sustancia se disuelve en agua o en un disolvente no polar.'],
      no: ['No digas que al hervir se rompen enlaces covalentes: se vencen fuerzas entre moléculas.', 'No supongas puentes de hidrógeno porque haya $\\ce{H}$: debe estar unido a $\\ce{N}$, $\\ce{O}$ o $\\ce{F}$ ($\\ce{CH4}$ no los forma).', 'No apliques fuerzas intermoleculares a un sólido iónico como $\\ce{NaCl}$: allí hay atracción entre iones de la red (tema 3.1).'],
      porque: tx`Las fuerzas intermoleculares son atracciones eléctricas entre cargas parciales (permanentes o momentáneas). Cuanto mayores son esas cargas y más se acercan las moléculas, más energía hace falta para separarlas.`,
      convenciones: [tx`Puntos de ebullición normales ($1\ \mathrm{atm}$) en $^{\circ}\mathrm{C}$, redondeados a la unidad. En las figuras, los enlaces covalentes van en línea continua y los puentes de hidrógeno, punteados ENTRE moléculas.`,
        tx`«Número de electrones» es el total de la molécula (suma de los números atómicos); sirve para comparar las fuerzas de London.`,
        tx`En esta app no se preguntan las fuerzas intermoleculares de $\ce{PH3}$ ni de $\ce{O3}$, cuya polaridad la regla escolar no explica bien.`, tx`Polaridad de los enlaces según el criterio: ` + E.criterioTex()]
    }),
    ej: [[0, 3], [4, 5], [9, 2]],
    errores: [
      tx`Decir que al hervir el agua se rompen los enlaces $\ce{O}{-}\ce{H}$ y se separan hidrógeno y oxígeno (concepción 1).`,
      tx`Creer que toda molécula con hidrógeno forma puentes de hidrógeno: $\ce{CH4}$, $\ce{HCl}$ y $\ce{HCHO}$ no los forman entre sus moléculas (concepción 12).`,
      tx`Pensar que las fuerzas de London solo existen entre moléculas no polares.`,
      tx`Ordenar puntos de ebullición solo por la masa, sin mirar antes los puentes de hidrógeno ($\ce{H2O}$ frente a $\ce{H2S}$).`,
      tx`Suponer que una sustancia polar siempre hierve más alto que una no polar: $\ce{CCl4}$ hierve más alto que $\ce{CHCl3}$.`,
      tx`Orientar mal el agua alrededor de los iones: el oxígeno apunta a los cationes y los hidrógenos, a los aniones.`
    ],
    preguntas: [
      // 1 · ¿Qué fuerzas actúan entre sus moléculas?
      { d: 1, kind: 'concepto', tipo: 'Fuerzas intermoleculares de una sustancia', gen: R => {
        const id = R.pick(FIMOK()), S0 = E.fim(id), f = R.int(0, 1);
        const has = (a, x) => a.includes(x);
        const subs = [['london'], ['london', 'dipolo'], ['london', 'dipolo', 'puente-h'], ['london', 'puente-h'], ['dipolo'], ['dipolo', 'puente-h'], ['puente-h']];
        const polEnl = enlacesDe(id).some(e => E.dEN(e.a, e.b) > 0);
        const wr = [];
        subs.forEach(c => {
          if (c.join() === S0.join()) return;
          let mis = null;
          if (has(c, 'puente-h') && !has(S0, 'puente-h')) mis = conH(id) ? 'm-puente-h-cualquier-h' : conNOF(id) ? 'u3-ph-sin-donador' : null;
          else if (has(c, 'dipolo') && !has(S0, 'dipolo')) mis = polEnl ? 'm-enlace-polar-molecula-polar' : 'u3-criterio-en';
          else if (!has(c, 'london')) mis = 'u3-london-solo-no-polares';
          wr.push({ t: fimTxt(c), mis });
        });
        wr.sort((a, b) => (b.mis ? 1 : 0) - (a.mis ? 1 : 0));
        const e0 = enlaceRep(id);
        const ws = wr.slice(0, 4).concat([{ t: 'Enlaces covalentes ' + bondT(e0.a, e0.b, e0.o) + ' entre las moléculas', mis: 'e-fim-intramolecular' }]);
        return tt(R, {
          q: (f ? '¿Qué fuerzas intermoleculares actúan entre las moléculas de ' : 'En una muestra de ' ) + ceT(id) + (f ? '?' : ', ¿qué fuerzas atraen a una molécula con sus vecinas?'),
          conv: crit(),
          ok: fimTxt(S0), wr: ws,
          why: { ok: 'London actúan siempre; dipolo-dipolo solo si la molécula es polar; puentes de hidrógeno solo si tiene un H unido a N, O o F.',
            wr: [{ t: 'Toda molécula que contenga hidrógeno forma puentes de hidrógeno.', mis: 'm-puente-h-cualquier-h' }, { t: 'Las fuerzas de London solo aparecen cuando la molécula no es polar.', mis: 'u3-london-solo-no-polares' },
              { t: 'Si los enlaces son polares, la molécula siempre es polar.', mis: 'm-enlace-polar-molecula-polar' }] },
          sol: S('London siempre; luego polaridad de la molécula (tema 3.4) y, por último, si hay H unido a N, O o F.',
            [[tx`\ce{${id}}: \text{${polF(id) ? 'polar' : 'no polar'}} \Rightarrow \text{${polF(id) ? 'hay' : 'no hay'} dipolo-dipolo}`, T(phF(id) ? 'tiene H unido a N, O o F: puentes de hidrógeno' : 'no tiene H unido a N, O o F: sin puentes de hidrógeno')]],
            T(fimTxt(S0))),
          verif: { f: 'fim', args: [id], res: S0 },
          key: 'fim|' + id + '|' + f, especies: [id]
        });
      } },
      // 2 · Al hervir no se rompen enlaces (concepción 1)
      { d: 1, kind: 'concepto', tipo: 'Qué se vence al hervir', gen: R => {
        const pool = ['H2O', 'CH3OH', 'C2H5OH', 'NH3', 'HF', 'CCl4', 'CS2', 'CHCl3', 'CH2Cl2', 'H2O2', 'HCl', 'HBr', 'CH4', 'HCN'].filter(x => E.preguntable(x, 'fim'));
        const id = R.pick(pool), f = R.int(0, 2), e0 = enlaceRep(id), els = elsDe(id), S0 = E.fim(id);
        const q = ['Cuando ' + ceT(id) + ' líquido hierve, ¿qué les ocurre a sus moléculas?',
          'Se calienta ' + ceT(id) + ' hasta que hierve. ¿Qué describe mejor lo que pasa a nivel de partículas?',
          'Un estudiante afirma que al hervir ' + ceT(id) + ' se separan sus átomos. ¿Qué ocurre en realidad?'][f];
        return tt(R, {
          q, ok: 'Las moléculas se separan unas de otras al vencer las fuerzas entre ellas; cada molécula ' + ceT(id) + ' queda entera',
          wr: [{ t: 'Se rompen los enlaces ' + bondT(e0.a, e0.b, e0.o) + ' y quedan átomos sueltos de ' + lista(els.map(nEl)), mis: 'm-hervir-rompe-enlaces' },
            { t: 'Las moléculas se hacen más grandes y ocupan más lugar', mis: 'm-particulas-crecen' },
            { t: 'Se rompen a la vez los enlaces covalentes y las fuerzas entre moléculas', mis: 'e-fim-intramolecular' },
            { t: 'La sustancia se descompone en los elementos que la forman, ' + lista(els.map(e => '$\\ce{' + e + '}$')), mis: 'm-hervir-rompe-enlaces' }],
          why: { ok: 'Hervir es un cambio físico: el vapor sigue siendo la misma sustancia. Las fuerzas entre moléculas son mucho más débiles que los enlaces covalentes.',
            wr: [{ t: 'Para pasar a gas, la sustancia tiene que separarse en sus átomos.', mis: 'm-hervir-rompe-enlaces' }, { t: 'Los enlaces covalentes y las fuerzas intermoleculares son igual de fuertes.', mis: 'e-fim-intramolecular' },
              { t: 'Al calentarse, las partículas se dilatan.', mis: 'm-particulas-crecen' }] },
          sol: S('Distingue lo que está DENTRO de la molécula (enlaces) de lo que está ENTRE moléculas (fuerzas intermoleculares).',
            [[tx`\ce{${id}(l) -> ${id}(g)}`, T('se vencen: ' + lista(S0.map(x => FN[x])))]], T('las moléculas se separan enteras')),
          key: 'her|' + id + '|' + f, especies: [id]
        });
      } },
      // 3 · ¿Cuántas forman puentes de hidrógeno? (concepción 12)
      { d: 1, kind: 'problema', tipo: 'Contar sustancias con puentes de hidrógeno', gen: R => {
        const SI = ['H2O', 'NH3', 'HF', 'CH3OH', 'C2H5OH', 'H2O2'], NO = ['CH4', 'SiH4', 'H2S', 'HCl', 'HBr', 'HCHO', 'CHCl3', 'CH2Cl2', 'H2', 'C2H4', 'HCN', 'CO2'];
        const k = R.int(1, 4), lst = K.shuf(R, K.pickN(R, SI, k).concat(K.pickN(R, NO, 5 - k))), f = R.int(0, 1);
        const conHs = lst.filter(conH).length, conNOFs = lst.filter(x => conNOF(x)).length, pols = lst.filter(polF).length;
        return numI(R, {
          q: (f ? '¿Cuántas de estas sustancias forman puentes de hidrógeno entre sus propias moléculas? ' : 'De la lista, ¿en cuántas sustancias hay puentes de hidrógeno entre una molécula y otra igual? ') + lst.map(ceT).join(', ') + '.',
          ans: k, u: '', min: 0, max: 5,
          dis: [{ v: conHs, mis: 'm-puente-h-cualquier-h' }, { v: conNOFs, mis: 'u3-ph-sin-donador' }, { v: pols, mis: null }, { v: 5 - k, mis: null }],
          sol: S('Busca en cada molécula un H unido directamente a N, O o F.', [lst.map(x => tx`\ce{${x}}: \text{${phF(x) ? 'sí' : 'no'}}`)], tx`${k}`),
          key: 'cph|' + lst.slice().sort().join(',') + '|' + f, especies: lst
        });
      } },
      // 4 · Gas y líquido a 25 °C (diagrama de partículas)
      { d: 2, kind: 'grafica', tipo: 'Estado físico y fuerzas intermoleculares', gen: R => {
        const P = una('estados', () => {
          const out = [], gas = ['CH4', 'H2S', 'SiH4', 'HCl', 'HBr', 'O2', 'N2', 'Cl2', 'F2', 'CO', 'H2'];
          gas.forEach(a => {
            ['H2O', 'CH3OH', 'C2H5OH'].forEach(b => { if (nE(b) <= nE(a)) out.push({ a, b, t: 'ph' }); });
            ['CCl4', 'CS2'].forEach(b => { if (nE(b) >= nE(a) + 10) out.push({ a, b, t: 'lon' }); });
          });
          return out;
        });
        const p = R.pick(P), a = p.a, b = p.b, f = R.int(0, 1);
        const O = {
          ph: { t: 'Entre las moléculas de ' + ceT(b) + ' hay puentes de hidrógeno y entre las de ' + ceT(a) + ' no', mis: null },
          lon: { t: ceT(b) + ' tiene muchos más electrones por molécula: sus fuerzas de London son más intensas', mis: 'u3-fim-por-masa' },
          cov: { t: 'Los enlaces covalentes dentro de las moléculas de ' + ceT(b) + ' son más fuertes', mis: 'e-fim-intramolecular' },
          lo: { t: 'Solo entre las moléculas de ' + ceT(b) + ' actúan fuerzas de London', mis: 'u3-london-solo-no-polares' },
          rom: { t: 'Las moléculas de ' + ceT(a) + ' están rotas en átomos sueltos', mis: 'm-hervir-rompe-enlaces' },
          cre: { t: 'Las moléculas de ' + ceT(a) + ' se dilataron con el calor', mis: 'm-particulas-crecen' }
        };
        const okK = p.t, wr = Object.keys(O).filter(k => k !== okK).map(k => O[k]);
        const fig = { kind: 'particulas', cajas: [{ titulo: 'Recuadro A', estado: 'g', especies: [{ id: a, n: 5 }] }, { titulo: 'Recuadro B', estado: 'l', especies: [{ id: b, n: 7 }] }] };
        return K.rep(R, {
          q: (f ? 'La figura muestra ' + ceT(a) + ' (recuadro A) y ' + ceT(b) + ' (recuadro B) a $25\\ ^{\\circ}\\mathrm{C}$ y $1\\ \\mathrm{atm}$. ¿Qué explica la diferencia de estado que se observa?'
            : 'A $25\\ ^{\\circ}\\mathrm{C}$ y $1\\ \\mathrm{atm}$, los recuadros muestran ' + ceT(a) + ' (A) y ' + ceT(b) + ' (B). ¿Por qué se encuentran en estados distintos?'),
          fig, ok: O[okK].t, wr,
          sol: S('El estado depende de cuánto se atraen las moléculas: si las fuerzas intermoleculares son débiles, la sustancia ya es gas a temperatura ambiente.',
            [[describe(a), describe(b)], [tx`T_{eb}(\ce{${a}}) = ${gC(PEB[a])} < 25\ ^{\circ}\mathrm{C} < T_{eb}(\ce{${b}}) = ${gC(PEB[b])}`]],
            T(okK === 'ph' ? 'puentes de hidrógeno en ' : 'más electrones (London) en ') + Q.ce(b)),
          key: 'est|' + a + '|' + b + '|' + f, especies: [a, b]
        });
      } },
      // 5 · ¿Cuál hierve más alto (o más bajo)?
      { d: 2, kind: 'concepto', tipo: 'Comparar puntos de ebullición', gen: R => {
        const set = R.pick(SETS5), tr = K.pickN(R, set, 3), alto = R.int(0, 1) === 1;
        const ord = tr.slice().sort((x, y) => PEB[y] - PEB[x]), ok = alto ? ord[0] : ord[2];
        const misDe = y => {
          if (alto) { if (phF(ok) && !phF(y) && nE(y) > nE(ok)) return 'u3-fim-por-masa'; if (polF(y) && !polF(ok)) return 'u3-dipolo-siempre-gana'; if (conH(y) && !phF(y) && phF(ok)) return 'm-puente-h-cualquier-h'; return null; }
          if (phF(y) && nE(y) < nE(ok)) return 'u3-fim-por-masa'; if (!polF(y) && polF(ok)) return 'u3-dipolo-siempre-gana'; return null;
        };
        return tt(R, {
          q: '¿Cuál de estas sustancias tiene el punto de ebullición ' + (alto ? 'MÁS ALTO' : 'MÁS BAJO') + ': ' + tr.map(ceT).join(', ') + '?',
          ok: ceT(ok), wr: tr.filter(x => x !== ok).map(y => ({ t: ceT(y), mis: misDe(y) }))
            .concat([{ t: 'Las tres hierven a la misma temperatura: en todas se rompen enlaces covalentes', mis: 'e-fim-intramolecular' }, { t: 'No se puede saber sin conocer la energía de sus enlaces covalentes', mis: 'e-fim-intramolecular' }]),
          why: { ok: 'Primero cuentan los puentes de hidrógeno; entre las que no los forman (o si todas los forman), decide sobre todo el número de electrones (London) y, si es parecido, la polaridad.',
            wr: [{ t: 'Siempre hierve más alto la de mayor masa molar.', mis: 'u3-fim-por-masa' }, { t: 'Una molécula polar siempre hierve más alto que una no polar.', mis: 'u3-dipolo-siempre-gana' },
              { t: 'Al hervir se rompen los enlaces covalentes de la molécula.', mis: 'e-fim-intramolecular' }] },
          sol: S('Para cada sustancia: ¿puentes de H?, número de electrones y polaridad.', [tr.map(describe), [ord.map(x => tx`\ce{${x}}\ (${gC(PEB[x])})`).join(' > ')]], tx`\ce{${ok}}`),
          key: 'peb|' + tr.slice().sort().join(',') + '|' + (alto ? 1 : 0), especies: tr
        });
      } },
      // 6 · Semejante disuelve a semejante
      { d: 2, kind: 'concepto', tipo: 'Solubilidad y polaridad', gen: R => {
        const enAgua = R.int(0, 1) === 1, f = R.int(0, 1);
        const POL = SOLUBLES().map(c => c.id).concat(['CH3OH', 'C2H5OH', 'H2O2', 'NH3']), NP = ['CCl4', 'CS2', 'CH4', 'N2', 'H2', 'O2', 'C2H4'];
        const NPc = ['CS2', 'Cl2', 'CH4', 'C2H4'], POLc = SOLUBLES().map(c => c.id).concat(['H2O2']);
        const ok = R.pick(enAgua ? POL : NPc), otros = K.pickN(R, enAgua ? NP : POLc, 4), sv = enAgua ? 'H2O' : 'CCl4';
        const io = x => !!CAT().compuestos[x] && !MOL()[x];
        return tt(R, {
          q: (f ? '¿Cuál de estas sustancias se disuelve mejor en ' : 'Se agrega una pequeña cantidad de cada sustancia a ') + ceT(sv) + (enAgua ? ' (disolvente polar)' : ' (disolvente no polar)') + (f ? '?' : '. ¿Cuál se disuelve mejor?'),
          ok: ceT(ok), wr: otros.map(x => ({ t: ceT(x), mis: 'u3-semejante' })),
          why: { ok: enAgua ? 'Semejante disuelve a semejante: ' + ceT(ok) + (io(ok) ? ' es iónico y sus iones quedan rodeados de agua (ion-dipolo).' : ' es polar y se atrae con el agua (dipolo-dipolo o puentes de hidrógeno).') : 'Semejante disuelve a semejante: ' + ceT(ok) + ' es no polar, como el disolvente; ambos solo se atraen por fuerzas de London.',
            wr: [{ t: 'Cualquier sustancia se disuelve en cualquier líquido si se agita lo suficiente.', mis: 'u3-semejante' }, { t: 'Se disuelve mejor la sustancia de mayor masa molar.', mis: 'u3-fim-por-masa' },
              { t: 'Al disolverse se rompen los enlaces covalentes del disolvente.', mis: 'e-fim-intramolecular' }] },
          sol: S('Compara la polaridad del soluto con la del disolvente.', [[tx`\ce{${sv}}: \text{${enAgua ? 'polar' : 'no polar'}}`, tx`\ce{${ok}}: \text{${io(ok) ? 'iónico' : enAgua ? 'polar' : 'no polar'}}`]], tx`\ce{${ok}}`),
          key: 'sol|' + sv + '|' + ok + '|' + otros.slice().sort().join(',') + '|' + f, especies: [ok, sv].concat(otros)
        });
      } },
      // 7 · Leer una figura de fuerzas intermoleculares
      { d: 2, kind: 'grafica', tipo: 'Enlaces y puentes de hidrógeno en una figura', gen: R => {
        const SC = [['H2O'], ['NH3'], ['HF'], ['CH3OH'], ['C2H5OH'], ['H2O', 'NH3'], ['H2O', 'CH3OH'], ['H2O', 'HCHO'], ['H2O', 'C2H5OH']];
        const [a, b] = R.pick(SC), tipo = R.int(0, 2), f = R.int(0, 1);
        const quien = b ? 'una mezcla de ' + ceT(a) + ' y ' + ceT(b) : 'varias moléculas de ' + ceT(a);
        const fig = figSi({ kind: 'fim', id: a, n: b ? 4 : 3, otro: b, alt: 'Moléculas de ' + a + (b ? ' y de ' + b : '') + ' con líneas continuas dentro de cada molécula y líneas punteadas entre moléculas.' })
          || { kind: 'particulas', cajas: [{ titulo: 'Líquido', estado: 'l', especies: [{ id: a, n: 4 }].concat(b ? [{ id: b, n: 3 }] : []) }] };
        const pre = (f ? 'La figura representa ' : 'Observa en la figura ') + quien + ' (líneas continuas y punteadas). ';
        let o;
        if (tipo === 0) o = { q: pre + 'Al pasar ese líquido a vapor, ¿qué líneas dejan de existir?',
          ok: 'Solo las punteadas: las moléculas se separan y cada una queda entera',
          wr: [{ t: 'Las continuas: se rompen los enlaces dentro de las moléculas', mis: 'm-hervir-rompe-enlaces' }, { t: 'Todas: se separan todos los átomos', mis: 'm-hervir-rompe-enlaces' },
            { t: 'Ninguna: las moléculas solo se hacen más grandes', mis: 'm-particulas-crecen' }, { t: 'Las continuas, porque son más débiles que las punteadas', mis: 'e-fim-intramolecular' }],
          res: 'solo las punteadas (puentes de hidrógeno)' };
        else if (tipo === 1) o = { q: pre + '¿Qué condición permite que aparezcan las líneas punteadas?',
          ok: 'Un H unido a N, O o F en una molécula y un N, O o F con par libre en la molécula vecina',
          wr: [{ t: 'Basta con que las moléculas tengan átomos de hidrógeno', mis: 'm-puente-h-cualquier-h' }, { t: 'Que las dos moléculas tengan un H unido a N, O o F', mis: 'u3-ph-ambas' },
            { t: 'Que dos átomos de H de moléculas distintas compartan un par de electrones', mis: 'e-fim-intramolecular' }, { t: 'Que las moléculas sean no polares', mis: 'u3-london-solo-no-polares' }],
          res: 'H unido a N, O o F + par libre de N, O o F en la vecina' };
        else o = { q: pre + 'Comparadas con las líneas continuas, ¿cómo son las atracciones punteadas?',
          ok: 'Mucho más débiles: son atracciones entre moléculas, no enlaces dentro de ellas',
          wr: [{ t: 'Más fuertes, porque mantienen unido todo el líquido', mis: 'e-fim-intramolecular' }, { t: 'Iguales: también son enlaces covalentes', mis: 'e-fim-intramolecular' },
            { t: 'Más fuertes, porque el hidrógeno pasa a pertenecer a dos moléculas', mis: 'e-fim-intramolecular' }, { t: 'No hay atracción: solo indican que las moléculas están cerca', mis: 'u3-london-solo-no-polares' }],
          res: 'mucho más débiles' };
        return K.rep(R, {
          q: o.q, fig, ok: o.ok, wr: o.wr,
          sol: S('Líneas continuas: enlaces covalentes dentro de cada molécula. Punteadas: puentes de hidrógeno entre moléculas.',
            [[tx`\text{enlace covalente: cientos de } \mathrm{kJ/mol}`, tx`\text{puente de hidrógeno: unos } 20\ \mathrm{kJ/mol}`]], T(o.res)),
          key: 'ffig|' + a + '|' + (b || '') + '|' + tipo + '|' + f, especies: [a].concat(b ? [b] : [])
        });
      } },
      // 8 · ¿En cuántas hay dipolo-dipolo? (varios pasos; concepción 11)
      { d: 2, kind: 'pasos', tipo: 'Contar sustancias con fuerzas dipolo-dipolo', gen: R => {
        const pool = FIMOK().filter(x => MOL()[x].central || MOL()[x].atomos.length === 2), pol = pool.filter(polF), np = pool.filter(x => !polF(x));
        const k = R.int(1, 4), lst = K.shuf(R, K.pickN(R, pol, k).concat(K.pickN(R, np, 5 - k))), f = R.int(0, 1);
        const polE = lst.filter(x => enlacesDe(x).some(e => E.dEN(e.a, e.b) > 0)).length, ph = lst.filter(phF).length;
        return numI(R, {
          kind: 'pasos',
          q: (f ? '¿Entre las moléculas de cuántas de estas sustancias actúan fuerzas dipolo-dipolo? ' : 'Para cada sustancia decide si sus moléculas son polares. ¿Cuántas tienen fuerzas dipolo-dipolo? ') + lst.map(ceT).join(', ') + '.',
          conv: crit(), ans: k, u: '', min: 0, max: 5,
          dis: [{ v: polE, mis: 'm-enlace-polar-molecula-polar' }, { v: 5, mis: null }, { v: ph, mis: 'm-puente-h-cualquier-h' }, { v: 5 - k, mis: null }],
          sol: S('Dipolo-dipolo solo entre moléculas POLARES: geometría y dipolos de enlace (tema 3.4).',
            [lst.map(x => tx`\ce{${x}}: \text{${(MOL()[x].gMol || 'lineal') + ', ' + (polF(x) ? 'polar' : 'no polar')}}`)], tx`${k}`),
          key: 'cdd|' + lst.slice().sort().join(',') + '|' + f, especies: lst
        });
      } },
      // 9 · Orientación del agua alrededor de un ion (ion-dipolo)
      { d: 2, kind: 'concepto', tipo: 'Interacción ion-dipolo', gen: R => {
        const c = R.pick(SOLUBLES()), cat = R.int(0, 1) === 1, ion = cat ? c.ic : c.ia, f = R.int(0, 3);
        const O = 'Con el átomo de oxígeno (extremo $\\delta^{-}$) hacia el ion', H = 'Con los átomos de hidrógeno (extremo $\\delta^{+}$) hacia el ion';
        return tt(R, {
          q: ['En una disolución de ' + ceT(c.id) + ', ¿cómo se ubican las moléculas de agua alrededor del ion ' + ceT(ion) + '?',
            'Al disolver ' + ceT(c.id) + ' en agua, ¿cómo se orientan las moléculas de agua que rodean a cada ion ' + ceT(ion) + '?',
            'Cada ion ' + ceT(ion) + ' de una disolución acuosa de ' + ceT(c.id) + ' queda rodeado de moléculas de agua. ¿Cómo se orientan?',
            'Al disolverse ' + ceT(c.id) + ', el agua rodea a sus iones (interacción ion-dipolo). ¿Qué extremo de cada molécula de agua queda junto al ion ' + ceT(ion) + '?'][f],
          ok: cat ? O : H,
          wr: [{ t: cat ? H : O, mis: 'u3-ion-orientacion' }, { t: 'Al azar: el agua no tiene extremos con carga parcial', mis: 'm-geometria-sin-pares' },
            { t: 'Cada molécula de agua forma un enlace covalente con el ion', mis: 'e-fim-intramolecular' }, { t: 'Las moléculas de agua se rompen y sus átomos se unen al ion', mis: 'm-disolver-quimico' }],
          why: { ok: 'El agua es polar (O con $\\delta^{-}$, H con $\\delta^{+}$): cada ion atrae el extremo de carga opuesta. Es la atracción ion-dipolo.',
            wr: [{ t: 'El oxígeno es el más pesado y siempre apunta al ion.', mis: 'u3-delta-masa' }, { t: 'El agua es lineal y sus dipolos se cancelan.', mis: 'm-geometria-sin-pares' },
              { t: 'Los iones y el agua comparten electrones al disolverse.', mis: 'e-fim-intramolecular' }] },
          sol: S('Cargas opuestas se atraen: mira el signo del ion y las cargas parciales del agua.',
            [[tx`\ce{${ion}}: \text{${cat ? 'catión' : 'anión'}}`, tx`\ce{H2O}: \overset{\delta-}{\ce{O}},\ \overset{\delta+}{\ce{H}} \Rightarrow \text{${cat ? 'el O' : 'los H'} hacia el ion}`]], T(cat ? 'oxígeno hacia el ion' : 'hidrógenos hacia el ion')),
          key: 'idp|' + c.id + '|' + (cat ? 'c' : 'a') + '|' + f, especies: [c.id, ion, 'H2O']
        });
      } },
      // 10 · Cuando la no polar hierve más alto
      { d: 3, kind: 'concepto', tipo: 'London frente a dipolo-dipolo', gen: R => {
        const P = [['CHCl3', 'CCl4'], ['CH2Cl2', 'CCl4'], ['HCl', 'Cl2'], ['HCl', 'CS2'], ['HCl', 'CCl4'], ['HBr', 'CCl4'], ['HCHO', 'CCl4'], ['HCHO', 'CS2'], ['HCN', 'CCl4'], ['HCN', 'CS2'], ['CH3OH', 'CCl4'], ['HF', 'CCl4'], ['HF', 'CS2'], ['NH3', 'CCl4'], ['NH3', 'CS2']];
        const [x, y] = R.pick(P), f = R.int(0, 2), phx = phF(x);
        const q = ['$\\ce{' + x + '}$ es una molécula polar y ' + ceT(y) + ' no lo es. ¿Cuál tiene el punto de ebullición más alto?',
          'Sin consultar tablas, ¿cuál hierve a mayor temperatura: ' + ceT(x) + ' (polar) o ' + ceT(y) + ' (no polar)?',
          'Un estudiante dice que ' + ceT(x) + ' hierve más alto que ' + ceT(y) + ' porque es polar. ¿Qué sustancia hierve realmente más alto y por qué?'][f];
        return tt(R, {
          q, ok: ceT(y) + ': tiene muchos más electrones y sus fuerzas de London superan a ' + (phx ? 'los puentes de hidrógeno' : 'las fuerzas dipolo-dipolo') + ' de ' + ceT(x),
          wr: [{ t: ceT(x) + ': una molécula polar siempre hierve más alto que una no polar', mis: 'u3-dipolo-siempre-gana' },
            phx ? { t: ceT(x) + ': los puentes de hidrógeno siempre ganan a las fuerzas de London', mis: 'u3-dipolo-siempre-gana' } : { t: ceT(x) + ': forma puentes de hidrógeno', mis: conH(x) ? 'm-puente-h-cualquier-h' : 'u3-ph-sin-donador' },
            { t: ceT(y) + ': sus enlaces covalentes son más fuertes', mis: 'e-fim-intramolecular' },
            { t: 'Hierven a la misma temperatura: las dos son sustancias moleculares', mis: 'e-fim-intramolecular' },
            { t: ceT(x) + ': las fuerzas de London solo actúan en ' + ceT(y) + ', que es no polar', mis: 'u3-london-solo-no-polares' }],
          why: { ok: 'Las fuerzas de London crecen con el número de electrones; en moléculas grandes pueden superar a las dipolo-dipolo (e incluso a los puentes de hidrógeno) de moléculas pequeñas.',
            wr: [{ t: 'Una sustancia polar siempre tiene fuerzas intermoleculares más intensas.', mis: 'u3-dipolo-siempre-gana' }, { t: 'Al hervir se rompen los enlaces covalentes.', mis: 'e-fim-intramolecular' },
              { t: 'Las moléculas polares no tienen fuerzas de London.', mis: 'u3-london-solo-no-polares' }] },
          sol: S('Compara tipo de fuerza Y tamaño: aquí la diferencia de electrones es grande.', [[describe(x), describe(y)], [tx`${gC(PEB[y])}\ (\ce{${y}}) > ${gC(PEB[x])}\ (\ce{${x}})`]], tx`\ce{${y}}`),
          verif: { f: 'polaridad', args: [x], res: true },
          key: 'lvd|' + x + '|' + y + '|' + f, especies: [x, y]
        });
      } },
      // 11 · Asignar puntos de ebullición (varios pasos)
      { d: 3, kind: 'pasos', tipo: 'Asignar puntos de ebullición', gen: R => {
        const set = R.pick(SETS5), id = R.pick(set), f = R.int(0, 1);
        const vals = set.map(x => PEB[x]).sort((p, q) => q - p), ord = set.slice().sort((p, q) => PEB[q] - PEB[p]);
        const misDe = y => {
          if (phF(id) && !phF(y)) return 'u3-fim-por-masa';
          if (!phF(id) && phF(y)) return conH(id) ? 'm-puente-h-cualquier-h' : 'u3-fim-por-masa';
          if (polF(id) && !polF(y) && nE(y) > nE(id)) return 'u3-dipolo-siempre-gana';
          if (!polF(id) && polF(y) && nE(id) > nE(y)) return 'u3-dipolo-siempre-gana';
          return null;
        };
        const lv = vals.map(v => '$' + gC(v) + '$').join(', '), disp = K.shuf(R, set);
        return numI(R, {
          kind: 'pasos',
          q: (f ? 'Las sustancias ' + disp.map(ceT).join(', ') + ' tienen, en algún orden, estos puntos de ebullición: ' + lv + '. ¿Cuál corresponde a ' + ceT(id) + '?'
            : 'Asigna a cada sustancia de la lista ' + disp.map(ceT).join(', ') + ' uno de estos puntos de ebullición: ' + lv + '. ¿Qué valor le toca a ' + ceT(id) + '?'),
          ans: PEB[id], u: '', f: gC,
          dis: set.filter(y => y !== id).map(y => ({ v: PEB[y], mis: misDe(y) })),
          sol: S('Ordena las sustancias por la intensidad de sus fuerzas intermoleculares y asigna los valores en el mismo orden.',
            [set.map(describe), [ord.map(x => tx`\ce{${x}}`).join(' > ')], [ord.map(x => tx`\ce{${x}}: ${gC(PEB[x])}`).join(';\ ')]], gC(PEB[id])),
          key: 'apeb|' + set[0] + '|' + id + '|' + f, especies: set
        });
      } },
      // 12 · Puentes de hidrógeno entre moléculas distintas
      { d: 3, kind: 'concepto', tipo: 'Puentes de hidrógeno entre sustancias distintas', gen: R => {
        const PL = una('pares-ph', () => {
          const pool = ['H2O', 'NH3', 'HF', 'CH3OH', 'C2H5OH', 'HCHO', 'HCN', 'CH4', 'CCl4', 'SiH4', 'HCl', 'CHCl3', 'CS2'], si = [], no = [];
          pool.forEach((a, i) => pool.forEach((b, j) => { if (j <= i) return; (E.fimEntre(a, b).includes('puente-h') ? si : no).push([a, b]); }));
          return { si, no };
        });
        const pide = R.int(0, 1) === 1, okP = R.pick(pide ? PL.si : PL.no), ws = K.pickN(R, pide ? PL.no : PL.si, 4), f = R.int(0, 1);
        const pt = p => ceT(p[0]) + ' y ' + ceT(p[1]);
        const misDe = p => {
          if (pide) return p.some(conH) ? 'm-puente-h-cualquier-h' : p.some(conNOF) ? 'u3-ph-sin-donador' : null;
          return phF(p[0]) && phF(p[1]) ? null : 'u3-ph-ambas';
        };
        return tt(R, {
          q: (pide ? '¿Entre cuál de estos pares de sustancias SÍ se forman puentes de hidrógeno (entre una molécula de cada una)?' : '¿Entre cuál de estos pares de sustancias NO se forman puentes de hidrógeno (entre una molécula de cada una)?') + (f ? ' Piensa en una mezcla de las dos.' : ''),
          ok: pt(okP), wr: ws.map(p => ({ t: pt(p), mis: misDe(p) })),
          why: { ok: 'Hace falta un H unido a N, O o F en una de las moléculas y un N, O o F con par libre en la otra; no es necesario que las dos aporten el H.',
            wr: [{ t: 'Basta con que alguna de las dos tenga hidrógeno.', mis: 'm-puente-h-cualquier-h' }, { t: 'Las dos moléculas deben tener un H unido a N, O o F.', mis: 'u3-ph-ambas' },
              { t: 'Basta con que alguna de las dos tenga N, O o F.', mis: 'u3-ph-sin-donador' }] },
          sol: S('Busca un donador (H unido a N, O o F) en una y un aceptor (N, O o F con par libre) en la otra.',
            [[okP, ...ws].map(p => tx`\ce{${p[0]}} + \ce{${p[1]}}: \text{${E.fimEntre(p[0], p[1]).includes('puente-h') ? 'sí' : 'no'}}`)], tx`\ce{${okP[0]}} + \ce{${okP[1]}}`),
          verif: { f: 'fimEntre', args: okP, res: E.fimEntre(okP[0], okP[1]) },
          key: 'phe|' + (pide ? 1 : 0) + '|' + okP.join('+') + '|' + ws.map(p => p.join('+')).sort().join(',') + '|' + f, especies: [okP[0], okP[1]].concat(...ws)
        });
      } },
      // 13 · Diagrama de partículas: un compuesto iónico disuelto en agua
      { d: 1, kind: 'grafica', tipo: 'Diagrama de partículas de una disolución iónica', gen: R => {
        const c = R.pick(SOLUBLES()), k = Math.max(2, Math.floor(8 / (c.nC + c.nA)));
        const cajas = [
          { mis: null, estado: 'ac', esp: [{ id: c.ic, n: k * c.nC }, { id: c.ia, n: k * c.nA }] },
          { mis: 'm-nacl-moleculas', estado: 'ac', esp: [{ id: c.id, n: 4 }] },
          { mis: 'u3-disuelve-atomos', estado: 'ac', esp: [{ id: c.m, n: k * c.nC }, { id: c.x, n: k * c.nA }] },
          { mis: 'u3-semejante', estado: 's', esp: [{ id: c.ic, n: k * c.nC }, { id: c.ia, n: k * c.nA }] }];
        const orden = K.shuf(R, [0, 1, 2, 3]), pos = j => orden.indexOf(j) + 1;
        const fig = { kind: 'particulas', cajas: orden.map((j, i) => ({ titulo: 'Recuadro ' + (i + 1), estado: cajas[j].estado, especies: cajas[j].esp })) };
        return K.rep(R, {
          q: 'La figura muestra cuatro recuadros (no se dibujan las moléculas de agua; las esferas con signo son iones). ¿Cuál representa ' + ceT(c.id) + ' disuelto en agua?',
          fig, ok: 'Recuadro ' + pos(0),
          wr: [1, 2, 3].map(j => ({ t: 'Recuadro ' + pos(j), mis: cajas[j].mis })).concat([{ t: 'Ninguno: al disolverse se forma una sustancia nueva', mis: 'm-disolver-quimico' }]),
          sol: S('Al disolverse, la red iónica se separa en iones sueltos, cada uno rodeado de agua (ion-dipolo).',
            [[tx`\ce{${c.id}(s) -> ${c.nC > 1 ? c.nC : ''}${c.ic}(ac) + ${c.nA > 1 ? c.nA : ''}${c.ia}(ac)}`],
              [tx`\text{Recuadro ${pos(1)}: unidades enteras; ${pos(2)}: átomos neutros; ${pos(3)}: sólido sin disolver}`]], T('Recuadro ' + pos(0))),
          key: 'dis|' + c.id + '|' + orden.join(''), especies: [c.id, c.ic, c.ia, c.m, c.x]
        });
      } },
      // 14 · Volatilidad y fuerzas intermoleculares (con datos)
      { d: 2, kind: 'concepto', tipo: 'Volatilidad y punto de ebullición', gen: R => {
        const LQ = ['H2O', 'CH3OH', 'C2H5OH', 'CCl4', 'CHCl3', 'CH2Cl2', 'CS2', 'H2O2'];
        const PR = una('vol', () => { const o = []; LQ.forEach((a, i) => LQ.forEach((b, j) => { if (j > i && Math.abs(PEB[a] - PEB[b]) >= 10) o.push([a, b]); })); return o; });
        const pr = K.shuf(R, R.pick(PR)), a = pr[0], b = pr[1], f = R.int(0, 1), vol = PEB[a] < PEB[b] ? a : b, otro = vol === a ? b : a;
        return tt(R, {
          q: (f ? ceT(a) + ' hierve a $' + gC(PEB[a]) + '$ y ' + ceT(b) + ' a $' + gC(PEB[b]) + '$. ¿Cuál se evapora más rápido a temperatura ambiente y por qué?'
            : 'Se dejan dos vasos abiertos, uno con ' + ceT(a) + ' ($T_{eb} = ' + gC(PEB[a]) + '$) y otro con ' + ceT(b) + ' ($T_{eb} = ' + gC(PEB[b]) + '$). ¿Cuál se evapora antes y por qué?'),
          ok: ceT(vol) + ': sus fuerzas intermoleculares son más débiles',
          wr: [{ t: ceT(otro) + ': sus fuerzas intermoleculares son más débiles', mis: 'e-fim-intramolecular' },
            { t: ceT(vol) + ': sus enlaces covalentes se rompen con más facilidad', mis: 'e-fim-intramolecular' },
            { t: ceT(otro) + ': sus moléculas se rompen al evaporarse', mis: 'm-hervir-rompe-enlaces' },
            { t: 'Ninguno: un líquido no se evapora por debajo de su punto de ebullición', mis: null }],
          why: { ok: 'Menor punto de ebullición indica fuerzas entre moléculas más débiles: más moléculas escapan del líquido a la misma temperatura.',
            wr: [{ t: 'Para evaporarse hay que romper los enlaces covalentes de las moléculas.', mis: 'e-fim-intramolecular' }, { t: 'Un punto de ebullición alto indica fuerzas intermoleculares débiles.', mis: 'e-fim-intramolecular' },
              { t: 'Por debajo del punto de ebullición las moléculas no se mueven.', mis: null }] },
          sol: S('Menor punto de ebullición, fuerzas intermoleculares más débiles, más volátil.', [[tx`${gC(PEB[vol])}\ (\ce{${vol}}) < ${gC(PEB[otro])}\ (\ce{${otro}})`, describe(vol)]], tx`\ce{${vol}}`),
          key: 'vol|' + a + '|' + b + '|' + f, especies: [a, b]
        });
      } },
      // 15 · Enlace covalente frente a fuerza intermolecular
      { d: 1, kind: 'concepto', tipo: 'Enlace covalente y fuerza intermolecular', gen: R => {
        const pool = ['H2O', 'NH3', 'HF', 'CH3OH', 'C2H5OH', 'HCl', 'HBr', 'CHCl3', 'CCl4', 'CS2', 'Cl2', 'CH4', 'HCN'];
        const id = R.pick(pool), f = R.int(0, 2), e0 = enlaceRep(id), S0 = E.fim(id), fz = phF(id) ? 'los puentes de hidrógeno' : polF(id) ? 'las fuerzas dipolo-dipolo' : 'las fuerzas de London';
        const q = ['En ' + ceT(id) + ' líquido, ¿qué es más fuerte: el enlace ' + bondT(e0.a, e0.b, e0.o) + ' dentro de cada molécula o ' + fz + ' entre moléculas?',
          '¿Cómo se compara la intensidad del enlace ' + bondT(e0.a, e0.b, e0.o) + ' de ' + ceT(id) + ' con la de ' + fz + ' que unen sus moléculas?',
          'Para fundir o hervir ' + ceT(id) + ' hay que vencer ' + fz + '. ¿Cómo son estas atracciones comparadas con el enlace ' + bondT(e0.a, e0.b, e0.o) + '?'][f];
        return tt(R, {
          q, ok: 'El enlace covalente es mucho más fuerte que las atracciones entre moléculas',
          wr: [{ t: 'Las atracciones entre moléculas son más fuertes: por eso la sustancia es líquida', mis: 'e-fim-intramolecular' },
            { t: 'Son igual de fuertes: los dos son enlaces', mis: 'e-fim-intramolecular' },
            { t: 'Las atracciones entre moléculas son más fuertes porque actúan entre muchas moléculas a la vez', mis: 'e-fim-intramolecular' },
            { t: 'No se pueden comparar: en un líquido no hay atracciones entre moléculas', mis: 'u3-london-solo-no-polares' }],
          why: { ok: 'Hervir la sustancia (vencer las fuerzas intermoleculares) cuesta muchas veces menos energía que descomponerla (romper los enlaces).',
            wr: [{ t: 'Al hervir se rompen los enlaces covalentes, así que deben ser débiles.', mis: 'm-hervir-rompe-enlaces' }, { t: 'Las fuerzas intermoleculares son enlaces covalentes entre moléculas.', mis: 'e-fim-intramolecular' },
              { t: 'Solo las moléculas no polares tienen atracciones entre sí.', mis: 'u3-london-solo-no-polares' }] },
          sol: S('Compara energías: separar moléculas (cambio físico) frente a romper la molécula (cambio químico).',
            [[tx`\text{${may(lista(S0.map(x => FN[x])))}:}\ \text{de menos de } 1 \text{ a unos } 40\ \mathrm{kJ/mol}`, tx`\text{enlace covalente: } 150 \text{ a } 1000\ \mathrm{kJ/mol}`]], T('el enlace covalente')),
          key: 'cvf|' + id + '|' + f, especies: [id]
        });
      } }
    ]
  };
})();
