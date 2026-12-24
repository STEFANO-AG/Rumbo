/* Rumbo · Química · Unidad 1 · Estructura atómica (subtarea T15).
 *
 * Registra window.RQUI_C.qu11, qu12, qu13 y qu14 = { objetivo, teoria, ej, errores, preguntas } (diseño §8.2):
 *   qu11  Transformación de unidades, densidad, temperatura y cifras significativas (cadenas de factores, laboratorio)
 *   qu12  Clasificación de la materia, propiedades y cambios (diagramas de partículas; spec §3: 1, 2, 3, 16, 17)
 *   qu13  Partículas fundamentales, modelos atómicos, isótopos e iones (Z, A, masa atómica promedio; spec §3: 19)
 *   qu14  Estructura electrónica de átomos e iones (diagonales, Pauli, Hund, orbitales, números cuánticos con la
 *         convención declarada en el enunciado, iones de transición —spec §3: 14—, Cr y Cu, magnetismo).
 *         Los cálculos con radiación electromagnética van con act:'radiacionEM' (desactivados por defecto).
 * Todas las especies salen del catálogo (RQUI_CAT); las configuraciones, orbitales, números cuánticos y el magnetismo
 * se calculan con RQUI.est. Los datos numéricos se eligen para resolver sin calculadora.
 * Requiere, antes en index.html: fis-motor.js, temario-qui.js, qui-cat-*.js, qui-motor.js, qui-estructura.js,
 * qui-fig-particulas.js y data-qui-comun.js.
 */
(function () {
  'use strict';
  const W = window, Q = W.RQUI, K = W.RQUI_K, L = W.RFIS;
  if (!Q || !K || !L || !Q.est) { console.error('Rumbo: data-qui-u1.js necesita qui-motor.js, qui-estructura.js y data-qui-comun.js antes.'); return; }
  const E = Q.est, tx = String.raw;
  const C = W.RQUI_C = W.RQUI_C || {};
  const ELS = () => (W.RQUI_CAT && W.RQUI_CAT.elementos) || {};

  // =====================================================================================================
  // Ayudantes
  // =====================================================================================================
  const ce = id => '\\ce{' + id + '}';
  const F = id => '$\\ce{' + id + '}$';
  const pk = (R, a) => a[R.int(0, a.length - 1)];
  const shuf = (R, a) => K.shuf(R, a);
  const T = s => '\\text{' + s + '}';
  const H = (a, b, c) => ['Idea: ' + a, 'Planteamiento: ' + b, 'Paso clave: ' + c];
  const nomEl = s => (ELS()[s] || {}).nombre || s;
  const zDe = s => (ELS()[s] || {}).z;
  const deZ = z => Object.keys(ELS()).find(k => ELS()[k].z === z) || null;
  // Decimales exactos de un número (hasta 8).
  const decs = x => { for (let k = 0; k <= 8; k++) { const y = x * Math.pow(10, k); if (Math.abs(y - Math.round(y)) < 1e-7 * Math.max(1, Math.abs(y))) return k; } return 8; };
  const nf = x => { x = Q.clean(x); return L.n(x, decs(x)); };
  // Número para mostrar: exacto si es corto; notación científica si es muy grande o muy pequeño; 3 cifras si no termina.
  const nx = x => {
    x = Q.clean(x);
    const a = Math.abs(x);
    if (a && (a >= 1e6 || a < 1e-3)) {
      let e = Math.floor(Math.log10(a)), m = Q.clean(x / Math.pow(10, e));
      if (Math.abs(m) >= 10) { m = Q.clean(m / 10); e++; }
      if (Math.abs(m) < 1) { m = Q.clean(m * 10); e--; }
      return (decs(m) <= 3 ? nf(m) : L.n(m, 2)) + '\\times 10^{' + e + '}';
    }
    return decs(x) <= 4 ? nf(x) : Q.ns(x, 3);
  };
  const UT = u => (!u ? '' : u === '°C' ? '\\ ^{\\circ}\\mathrm{C}' : u === '°F' ? '\\ ^{\\circ}\\mathrm{F}' : '\\ \\mathrm{' + u + '}');
  const cant = (x, u) => nx(x) + UT(u);
  const $c = (x, u) => '$' + cant(x, u) + '$';
  // Redondeo exacto (mitad hacia arriba) para números que terminan en hasta 6 decimales.
  const rsig = (x, s) => {
    const X = Math.round(x * 1e6); const len = String(X).length, drop = len - s;
    if (drop <= 0) return { v: Q.clean(x), d: 6 - drop, t: L.n(x, 6 - drop) };
    const p = Math.pow(10, drop); let q = Math.floor(X / p); if ((X % p) * 2 >= p) q++;
    const v = q * p / 1e6, d = Math.max(0, 6 - drop);
    return { v: Q.clean(v), d, t: L.n(v, d) };
  };
  const rdec = (x, d) => { const p = Math.pow(10, 6 - d), X = Math.round(x * 1e6); let q = Math.floor(X / p); if ((X % p) * 2 >= p) q++; const v = Q.clean(q * p / 1e6); return { v, d, t: L.n(v, d) }; };
  const nsig = s => s.replace(/\\times.*/, '').replace(/[^0-9]/g, '').replace(/^0+/, '').length;

  // Ítem numérico (K.num) con formato propio, unidad para el editor y relleno de reserva.
  function num(R, o) {
    const u = o.u || '', ans = Q.clean(o.ans);
    const uAns = o.uAns != null ? o.uAns : u.replace(/\^/g, '');
    let dis = (o.dis || []).filter(x => x && isFinite(x.v) && !(ans > 0 && x.v <= 0)).map(x => ({ v: Q.clean(x.v), mis: x.mis || null }));
    const rel = ans === 0 ? (o.noNeg ? [1, 2, 3, 4, 5, 6] : [1, 2, -1, 5, -5, 10]) : o.ent ? [ans + 1, ans + 2, ans - 1, ans + 3, ans * 2, ans - 2].filter(v => v >= 0 && v !== ans)
      : [ans * 2, ans / 2, ans * 10, ans / 10, ans * 3, ans * 4];
    dis = dis.concat(rel.map(v => ({ v, mis: null })));
    const p = Object.assign({}, o, { u: uAns, ans, dis, noExtra: true, f: o.fmt || (v => nx(v) + UT(u)) });
    delete p.uAns; delete p.fmt; delete p.ent; delete p.noNeg;
    return K.num(R, p);
  }
  // Ítem de opciones de texto (sin «¿Por qué?»), de cualquier kind.
  const nrm = s => String(s).replace(/\$/g, '').replace(/\s+/g, '').replace(/\{,\}/g, ',');
  function opc(R, o, kind) {
    const vis = new Set([nrm(o.ok)]), c = [];
    (o.wr || []).forEach(w => { const x = typeof w === 'string' ? { t: w, mis: null } : { t: w.t, mis: w.mis || null }; if (!x.t || vis.has(nrm(x.t))) return; vis.add(nrm(x.t)); c.push(x); });
    if (c.length < 4) return null;
    const out = {};
    Object.keys(o).forEach(k => { if (k !== 'ok' && k !== 'wr') out[k] = o[k]; });
    out.kind = kind || o.kind || 'problema';
    out.o = [{ t: o.ok }].concat(o.orden ? shuf(R, c.slice(0, 4)) : shuf(R, c).slice(0, 4));
    delete out.orden;
    if (!out.key) out.key = o.q;
    return out;
  }
  // Concepto con «¿Por qué?» (K.tt) asegurando 4 distractores distintos.
  function tt(R, o) {
    const vis = new Set([nrm(o.ok)]); const wr = [];
    (o.wr || []).forEach(w => { if (w && w.t && !vis.has(nrm(w.t))) { vis.add(nrm(w.t)); wr.push(w); } });
    if (wr.length < 4) return null;
    const o2 = Object.assign({}, o, { wr: o.orden ? wr.slice(0, 4) : wr }); delete o2.orden;
    return K.tt(R, o2);
  }

  // =====================================================================================================
  // Concepciones y errores propios de la Unidad 1 (prefijo u1-)
  // =====================================================================================================
  K.mis({
    'u1-escala': { tipo: 'lectura', tema: 'qu11', micro: null,
      t: 'Leer mal la escala de un instrumento (suponer que cada división pequeña vale 1).',
      exp: tx`Antes de leer, se calcula cuánto vale cada división: se toma la diferencia entre dos números marcados y se divide entre el número de divisiones que hay entre ellos. Por ejemplo, si entre $20\ \mathrm{mL}$ y $30\ \mathrm{mL}$ hay 5 divisiones, cada una vale $\dfrac{10}{5} = 2\ \mathrm{mL}$, y 3 divisiones por encima de $20$ son $26\ \mathrm{mL}$, no $23\ \mathrm{mL}$.` },
    'u1-si-unidad': { tipo: 'conceptual', tema: 'qu11', micro: 'mc-factor-unitario',
      t: 'Confundir la unidad del Sistema Internacional con una unidad de uso común (gramo, litro, grado Celsius).',
      exp: tx`Las unidades básicas del SI son: masa, $\mathrm{kg}$; longitud, $\mathrm{m}$; tiempo, $\mathrm{s}$; temperatura, $\mathrm{K}$; cantidad de sustancia, $\mathrm{mol}$; corriente, $\mathrm{A}$. El gramo es un submúltiplo del kilogramo, el litro ($1\ \mathrm{L} = 10^{-3}\ \mathrm{m^3}$) y el grado Celsius son unidades aceptadas, pero no son las del SI.` },
    'u1-densidad-extensiva': { tipo: 'conceptual', tema: 'qu11', micro: 'mc-despeje',
      t: 'Creer que la densidad depende del tamaño o de la masa de la muestra.',
      exp: tx`La densidad, $\rho = \dfrac{m}{V}$, es intensiva: si se toma la mitad de la muestra, la masa y el volumen se reducen a la mitad y el cociente no cambia. Por ejemplo, un clavo y una viga de hierro tienen la misma densidad, $7{,}9\ \mathrm{g/cm^3}$. Por eso un objeto flota o se hunde según su densidad, no según su masa.` },
    'u1-volumen-desplazado': { tipo: 'procedimiento', tema: 'qu11', micro: 'mc-despeje',
      t: 'Usar la lectura final de la probeta en lugar del volumen desplazado por el objeto.',
      exp: tx`En el método de desplazamiento, el volumen del objeto es lo que SUBE el nivel del agua: $V = V_{\text{final}} - V_{\text{inicial}}$. Por ejemplo, si el agua pasa de $20\ \mathrm{mL}$ a $30\ \mathrm{mL}$, el objeto ocupa $10\ \mathrm{mL} = 10\ \mathrm{cm^3}$, no $30\ \mathrm{cm^3}$.` },
    'u1-molecula-elemento': { tipo: 'conceptual', tema: 'qu12', micro: 'mc-subindices',
      t: 'Creer que una molécula formada por átomos iguales (como la del oxígeno o la del nitrógeno) es un compuesto.',
      exp: tx`Un elemento puede existir como átomos sueltos ($\ce{He}$, $\ce{Ar}$) o como moléculas de átomos IGUALES ($\ce{O2}$, $\ce{N2}$, $\ce{O3}$). Sigue siendo un elemento porque tiene una sola clase de átomo. Un compuesto necesita átomos de al menos dos elementos distintos enlazados: $\ce{H2O}$, $\ce{CO2}$.` },
    'u1-mezcla-compuesto': { tipo: 'conceptual', tema: 'qu12', micro: null,
      t: 'Creer que basta con tener dos elementos juntos para que haya un compuesto, aunque no estén enlazados.',
      exp: tx`En un compuesto los átomos de distintos elementos están UNIDOS por enlaces y en proporción fija. Por ejemplo, en $\ce{H2O}$ siempre hay 2 de hidrógeno por 1 de oxígeno. Si las moléculas $\ce{H2}$ y $\ce{O2}$ solo están revueltas, sin reaccionar, es una mezcla de dos elementos: cada una conserva sus propiedades y la proporción puede variar.` },
    'u1-compuesto-mezcla': { tipo: 'conceptual', tema: 'qu12', micro: null,
      t: 'Creer que un compuesto es una mezcla de sus elementos.',
      exp: tx`Un compuesto es UNA sustancia pura con propiedades propias, distintas de las de sus elementos. Por ejemplo, el sodio es un metal que reacciona con el agua y el cloro es un gas tóxico, pero $\ce{NaCl}$ es la sal de mesa. Sus elementos no se separan por métodos físicos (filtrar, destilar), solo con una reacción química.` },
    'u1-solido-quieto': { tipo: 'conceptual', tema: 'qu12', micro: null,
      t: 'Creer que en un sólido las partículas están completamente quietas.',
      exp: tx`En un sólido las partículas están muy juntas y ordenadas, pero VIBRAN en su lugar; al calentarlas vibran más y, si la energía alcanza, el sólido se funde. Solo en el cero absoluto ($0\ \mathrm{K}$) el movimiento sería mínimo.` },
    'u1-estado-cambia': { tipo: 'conceptual', tema: 'qu12', micro: null,
      t: 'Creer que un cambio de estado produce una sustancia nueva.',
      exp: tx`Fundir, evaporar, condensar o sublimar cambia la distancia y el orden entre las partículas, no las partículas mismas. Por ejemplo, el hielo, el agua líquida y el vapor son todos $\ce{H2O}$. Es un cambio físico y es reversible.` },
    'u1-soluto-desaparece': { tipo: 'conceptual', tema: 'qu12', micro: null,
      t: 'Creer que al disolverse el soluto desaparece y deja de tener masa.',
      exp: tx`Por ejemplo, al disolver $10\ \mathrm{g}$ de sal en $90\ \mathrm{g}$ de agua se obtienen $100\ \mathrm{g}$ de disolución: el soluto deja de verse porque sus partículas se separan y se reparten entre las del agua, pero siguen ahí. Si se evapora el agua, la sal se recupera.` },
    'u1-gas-no-pesa': { tipo: 'conceptual', tema: 'qu12', micro: 'mc-balanceo',
      t: 'Creer que los gases no tienen masa y no cuentan en la conservación de la masa.',
      exp: tx`Los gases tienen masa: un litro de aire tiene cerca de $1{,}2\ \mathrm{g}$. Por ejemplo, cuando el magnesio arde, $\ce{2Mg + O2 -> 2MgO}$, el óxido pesa MÁS que el metal porque incorpora el oxígeno del aire. Cuando un carbonato se descompone, $\ce{CaCO3 -> CaO + CO2}$, el sólido pesa menos porque el $\ce{CO2}$ escapa. En un recipiente cerrado la masa total no cambia.` },
    'u1-intensiva-extensiva': { tipo: 'conceptual', tema: 'qu12', micro: null,
      t: 'Confundir las propiedades intensivas (no dependen de la cantidad) con las extensivas.',
      exp: tx`Una propiedad extensiva depende de cuánta materia hay: masa, volumen, longitud. Una intensiva no: densidad, temperatura, punto de ebullición, color. Por ejemplo, si juntas dos vasos de agua a $25\ ^{\circ}\mathrm{C}$, la masa se duplica, pero la temperatura sigue siendo $25\ ^{\circ}\mathrm{C}$.` },
    'u1-fisica-quimica-prop': { tipo: 'conceptual', tema: 'qu12', micro: null,
      t: 'Confundir las propiedades físicas con las químicas.',
      exp: tx`Una propiedad física se mide sin cambiar la sustancia: color, densidad, punto de fusión, dureza. Una propiedad química describe cómo la sustancia se transforma en otras: arder (inflamabilidad), oxidarse al aire, reaccionar con un ácido. Para observarla hay que provocar un cambio químico.` },
    'u1-separacion-quimica': { tipo: 'conceptual', tema: 'qu12', micro: null,
      t: 'Creer que para separar una mezcla hace falta una reacción química.',
      exp: tx`Los componentes de una mezcla no están enlazados, así que se separan con procesos FÍSICOS que aprovechan una diferencia de propiedades: tamaño de partícula (filtración, tamizado), punto de ebullición (destilación), densidad (decantación), magnetismo (imantación), solubilidad (disolución y evaporación). Las reacciones químicas se necesitan para descomponer un compuesto.` },
    'u1-mas-particulas': { tipo: 'conceptual', tema: 'qu12', micro: null,
      t: 'Creer que al calentar o dilatarse una sustancia aparecen más partículas.',
      exp: tx`Al calentar una muestra cerrada el número de partículas no cambia (la masa tampoco): cada partícula se mueve más rápido y la distancia media entre ellas aumenta. Por eso el volumen crece sin que aparezca materia nueva.` },
    'u1-isotopo-protones': { tipo: 'conceptual', tema: 'qu13', micro: 'mc-z-a',
      t: 'Creer que los isótopos de un elemento tienen distinto número de protones.',
      exp: tx`Todos los átomos de un elemento tienen el mismo número de protones $Z$; si cambia $Z$, cambia el elemento. Los isótopos se diferencian en el número de neutrones y, por eso, en $A$: $\ce{^{35}_{17}Cl}$ y $\ce{^{37}_{17}Cl}$ tienen 17 protones y 18 o 20 neutrones.` },
    'u1-isotopo-masico': { tipo: 'conceptual', tema: 'qu13', micro: 'mc-z-a',
      t: 'Creer que el número másico identifica al elemento (confundir isótopos con átomos de igual número másico).',
      exp: tx`El que identifica al elemento es $Z$, no $A$. $\ce{^{40}_{18}Ar}$ y $\ce{^{40}_{20}Ca}$ tienen el mismo número másico, pero 18 y 20 protones: son elementos distintos. En cambio, $\ce{^{12}_{6}C}$ y $\ce{^{14}_{6}C}$ tienen distinto $A$ y son el mismo elemento.` },
    'u1-ion-protones': { tipo: 'conceptual', tema: 'qu13', micro: 'mc-z-a',
      t: 'Creer que un ion se forma ganando o perdiendo protones.',
      exp: tx`En las reacciones químicas el núcleo no cambia: un átomo forma un ion ganando o perdiendo ELECTRONES. Carga $=$ protones $-$ electrones. $\ce{Na}$ (11 protones, 11 electrones) pierde 1 electrón y queda $\ce{Na+}$ (11 protones, 10 electrones). Si cambiara el número de protones, cambiaría el elemento.` },
    'u1-modelo-atomico': { tipo: 'conceptual', tema: 'qu13', micro: null,
      t: 'Confundir los aportes y las pruebas de los modelos atómicos de Dalton, Thomson, Rutherford y Bohr.',
      exp: tx`Dalton: átomos indivisibles e iguales para cada elemento (explica la conservación de la masa). Thomson: descubre el electrón con los rayos catódicos; esfera positiva con electrones incrustados. Rutherford: lámina de oro y partículas alfa; núcleo pequeño, denso y positivo, y mucho espacio vacío. Bohr: el electrón tiene niveles de energía definidos; explica las líneas del espectro del hidrógeno. Modelo actual: orbitales, regiones de probabilidad.` },
    'u1-particulas': { tipo: 'conceptual', tema: 'qu13', micro: 'mc-z-a',
      t: 'Confundir la carga, la masa o la ubicación del protón, el neutrón y el electrón.',
      exp: tx`Protón: carga $+1$, masa cercana a $1\ \mathrm{u}$, en el núcleo. Neutrón: sin carga, masa cercana a $1\ \mathrm{u}$, en el núcleo. Electrón: carga $-1$, masa unas 1836 veces menor que la del protón, fuera del núcleo. Casi toda la masa del átomo está en el núcleo, que es diminuto.` },
    'u1-masa-electron': { tipo: 'conceptual', tema: 'qu13', micro: 'mc-z-a',
      t: 'Creer que el electrón tiene una masa parecida a la del protón.',
      exp: tx`La masa del electrón es casi 2000 veces menor que la del protón (unas 1836 veces). Por eso el número másico $A$ solo cuenta protones y neutrones, y la masa de un ion es prácticamente la de su átomo.` },
    'u1-orbital-orbita': { tipo: 'conceptual', tema: 'qu14', micro: 'mc-config',
      t: 'Confundir un orbital (región donde es probable hallar al electrón) con una órbita circular fija.',
      exp: tx`Las órbitas circulares con radio fijo son del modelo de Bohr. En el modelo actual no se conoce la trayectoria del electrón: un orbital es una región del espacio donde es muy probable encontrarlo, con forma propia ($s$ esférico, $p$ en dos lóbulos) y capacidad para 2 electrones.` },
    'u1-convencion': { tipo: 'procedimiento', tema: 'qu14', micro: 'mc-config',
      t: 'Usar una convención de números cuánticos distinta de la declarada (signo del espín del primer electrón u orden de llenado de las casillas).',
      exp: tx`Los libros no coinciden en dos detalles y por eso se declaran siempre. En Rumbo: las casillas de un subnivel se llenan de $m_l = -l$ a $m_l = +l$ (de izquierda a derecha) y el primer electrón de cada orbital tiene $m_s = +\tfrac{1}{2}$ (flecha hacia arriba). Con otra convención cambian $m_l$ o $m_s$ del último electrón, aunque la configuración sea la misma.` },
    'u1-par-diamagnetico': { tipo: 'conceptual', tema: 'qu14', micro: 'mc-config',
      t: 'Creer que toda especie con un número par de electrones es diamagnética.',
      exp: tx`El magnetismo depende de los electrones DESAPAREADOS, no de que el total sea par. Por ejemplo, el oxígeno tiene 8 electrones (par), pero $2p^{4}$ queda $\uparrow\downarrow\ \uparrow\ \uparrow$: 2 desapareados, paramagnético. $\ce{Fe^2+}$ tiene 24 electrones y $3d^{6}$ deja 4 desapareados. Solo es diamagnética la especie con TODOS los electrones apareados, como $\ce{Ne}$ o $\ce{Zn}$.` },
    'u1-cuanticos': { tipo: 'procedimiento', tema: 'qu14', micro: 'mc-config',
      t: 'Asignar mal los números cuánticos (valores permitidos de l y del número cuántico magnético).',
      exp: tx`Para un nivel $n$, $l$ va de $0$ a $n-1$ ($s = 0$, $p = 1$, $d = 2$, $f = 3$); para cada $l$, $m_l$ va de $-l$ a $+l$ ($2l + 1$ orbitales); $m_s = +\tfrac{1}{2}$ o $-\tfrac{1}{2}$. Por ejemplo, un electrón $3p$ tiene $n = 3$ y $l = 1$, nunca $l = 3$ ni $m_l = +2$.` },
    'u1-aufbau': { tipo: 'procedimiento', tema: 'qu14', micro: 'mc-config',
      t: 'No respetar el orden de llenado: pasar a un subnivel de más energía dejando incompleto uno anterior.',
      exp: tx`En el estado fundamental cada subnivel se llena antes de pasar al siguiente según las diagonales: $1s,\ 2s,\ 2p,\ 3s,\ 3p,\ 4s,\ 3d,\ 4p, \ldots$ Por ejemplo, el nitrógeno es $1s^{2}\,2s^{2}\,2p^{3}$ y no $1s^{2}\,2s^{1}\,2p^{4}$ (esa sería una configuración excitada). Las únicas excepciones del temario son el cromo y el cobre.` },
    'u1-nucleo': { tipo: 'procedimiento', tema: 'qu14', micro: 'mc-config',
      t: 'Usar un gas noble equivocado en la configuración abreviada u olvidar los subniveles que siguen al gas noble.',
      exp: tx`Se escribe entre corchetes el gas noble del período ANTERIOR y luego solo los electrones que faltan. Por ejemplo, el potasio, $Z = 19$: $[\mathrm{Ar}]\,4s^{1}$ ($18 + 1 = 19$). Escribir $[\mathrm{Ne}]\,4s^{1}$ deja fuera los 8 electrones de $3s^{2}\,3p^{6}$. Comprueba siempre que el gas noble más los electrones escritos sumen $Z$.` },
    'u1-excepcion': { tipo: 'conceptual', tema: 'qu14', micro: 'mc-config',
      t: 'Aplicar las diagonales sin las excepciones del cromo y del cobre, o extender esas excepciones a otros elementos.',
      exp: tx`Un subnivel $d$ semilleno ($d^{5}$) o lleno ($d^{10}$) es especialmente estable; por eso un electrón $4s$ pasa al $3d$. Por ejemplo, $\ce{Cr}$ es $[\mathrm{Ar}]\,4s^{1}\,3d^{5}$ (no $4s^{2}\,3d^{4}$) y $\ce{Cu}$ es $[\mathrm{Ar}]\,4s^{1}\,3d^{10}$ (no $4s^{2}\,3d^{9}$). En el temario solo se estudian estas dos excepciones; el hierro o el níquel siguen las diagonales.` }
  });

  // =====================================================================================================
  // qu11 · Transformación de unidades, densidad, temperatura y cifras significativas
  // =====================================================================================================
  const NOMU = { kg: 'kilogramos', g: 'gramos', mg: 'miligramos', L: 'litros', mL: 'mililitros', 'cm^3': 'centímetros cúbicos', 'm^3': 'metros cúbicos',
    cm: 'centímetros', m: 'metros', mm: 'milímetros', km: 'kilómetros', h: 'horas', min: 'minutos', s: 'segundos', nm: 'nanómetros', pm: 'picómetros' };
  const UM = u => '$\\mathrm{' + u + '}$';
  const METALES = [['aluminio', 'Al', 2.7], ['cinc', 'Zn', 7.1], ['hierro', 'Fe', 7.9], ['cobre', 'Cu', 8.9], ['plata', 'Ag', 10.5], ['plomo', 'Pb', 11.3], ['oro', 'Au', 19.3]];
  const LIQUIDOS = [['agua', 1.0], ['etanol', 0.79], ['glicerina', 1.26], ['mercurio', 13.6], ['aceite de oliva', 0.92]];
  const metTxt = m => m[0] + ' (' + F(m[1]) + ')';
  const cadTex = (ini, fac, fin) => Q.cadena(ini, fac, fin);

  C.qu11 = {
    objetivo: [
      'Usar las unidades del SI y sus prefijos (kilo, centi, mili, micro, nano, pico) sin equivocar las potencias de 10.',
      'Convertir unidades con factores unitarios encadenados, cancelando unidades como en la pizarra.',
      'Calcular masa, volumen y densidad, y usar la densidad para identificar una sustancia o decidir si flota.',
      'Pasar temperaturas entre grados Celsius, kelvin y grados Fahrenheit.',
      'Contar cifras significativas y redondear el resultado de una operación con la cantidad correcta de cifras.'
    ],
    teoria: K.teo({
      intro: tx`<p>En química casi todo se mide: la masa de un reactivo, el volumen de una disolución, la temperatura de una reacción. Una medida tiene SIEMPRE dos partes, el número y la unidad: «$25$» no dice nada; «$25\ \mathrm{mL}$» sí. En este subtema aprenderás a cambiar de unidad sin perder el sentido físico, a usar la densidad y la temperatura, y a escribir cada resultado con las cifras que de verdad se midieron. Todo se hace sin calculadora: los números están pensados para resolverse a mano.</p>`,
      ideas: [
        { t: '1. El Sistema Internacional y sus prefijos',
          macro: tx`Una balanza de cocina marca en gramos, una botella de gaseosa dice $2\ \mathrm{L}$ y un frasco de jarabe dice $120\ \mathrm{mL}$. Son la misma magnitud (masa o volumen) expresada con unidades de distinto tamaño.`,
          submicro: tx`Los químicos hablan a la vez de cosas enormes y diminutas: un átomo de sodio mide unos $186\ \mathrm{pm}$ de radio ($1{,}86 \times 10^{-10}\ \mathrm{m}$), mientras que en un vaso hay más de $10^{24}$ moléculas de agua. Los prefijos del SI permiten escribir esos tamaños sin llenar la hoja de ceros.`,
          simbolico: tx`<p>Unidades básicas del SI: masa $\mathrm{kg}$, longitud $\mathrm{m}$, tiempo $\mathrm{s}$, temperatura $\mathrm{K}$, cantidad de sustancia $\mathrm{mol}$, corriente $\mathrm{A}$. El volumen es una unidad derivada, $\mathrm{m^3}$; el litro es aceptado: $1\ \mathrm{L} = 1\ \mathrm{dm^3} = 10^{-3}\ \mathrm{m^3}$ y $1\ \mathrm{mL} = 1\ \mathrm{cm^3}$.</p><p>Prefijos: kilo $\mathrm{k} = 10^{3}$, centi $\mathrm{c} = 10^{-2}$, mili $\mathrm{m} = 10^{-3}$, micro $\mu = 10^{-6}$, nano $\mathrm{n} = 10^{-9}$, pico $\mathrm{p} = 10^{-12}$.</p>` },
        { t: '2. El factor unitario: multiplicar por 1',
          macro: tx`Cambiar $2{,}5\ \mathrm{kg}$ de azúcar a gramos no cambia el azúcar: la cantidad es la misma, solo cambia la «regla» con que se mide.`,
          submicro: tx`Ninguna conversión cambia el número de partículas ni su masa: un kilogramo de hierro contiene los mismos átomos expresado como $1000\ \mathrm{g}$. Por eso el factor de conversión debe valer exactamente 1.`,
          simbolico: tx`<p>De la equivalencia $1\ \mathrm{kg} = 1000\ \mathrm{g}$ salen dos factores iguales a 1: $\dfrac{1000\ \mathrm{g}}{1\ \mathrm{kg}}$ y $\dfrac{1\ \mathrm{kg}}{1000\ \mathrm{g}}$. Se elige el que deja la unidad de partida ABAJO, para que se cancele:</p><p>$$2{,}5\ \cancel{\mathrm{kg}} \times \dfrac{1000\ \mathrm{g}}{1\ \cancel{\mathrm{kg}}} = 2500\ \mathrm{g}$$</p><p>Con dos o más pasos se encadenan los factores: $$350\ \cancel{\mathrm{mg}} \times \dfrac{1\ \cancel{\mathrm{g}}}{1000\ \cancel{\mathrm{mg}}} \times \dfrac{1\ \mathrm{kg}}{1000\ \cancel{\mathrm{g}}} = 3{,}5 \times 10^{-4}\ \mathrm{kg}$$</p>` },
        { t: '3. Densidad: cuánta masa cabe en un volumen',
          macro: tx`Un cubo de aluminio y uno de plomo del mismo tamaño no pesan igual: el de plomo pesa unas cuatro veces más. Un trozo de hielo flota en agua y una moneda se hunde.`,
          submicro: tx`La densidad depende de cuánto pesan los átomos y de lo juntos que están. Los átomos de plomo son más pesados que los de aluminio y por eso, en el mismo volumen, hay más masa. La densidad NO depende del tamaño de la muestra: la mitad de un bloque tiene la mitad de masa y la mitad de volumen.`,
          simbolico: tx`$$\rho = \dfrac{m}{V} \qquad m = \rho\,V \qquad V = \dfrac{m}{\rho}$$ Unidades habituales: $\mathrm{g/cm^3}$ para sólidos y $\mathrm{g/mL}$ para líquidos (son lo mismo). El agua tiene $\rho \approx 1{,}0\ \mathrm{g/mL}$: lo que tiene menor densidad flota en ella y lo que tiene mayor densidad se hunde. El volumen de un sólido irregular se mide por desplazamiento: $V = V_{\text{final}} - V_{\text{inicial}}$ en una probeta con agua.`,
          fig: { kind: 'lab', items: [{ tipo: 'balanza', lectura: 27 }, { tipo: 'probeta', lectura: 20, max: 50, mostrar: true, rotulo: 'Antes' }, { tipo: 'probeta', lectura: 30, max: 50, mostrar: true, rotulo: 'Después' }] } },
        { t: '4. Temperatura: tres escalas',
          macro: tx`El agua se congela a $0\ ^{\circ}\mathrm{C}$ y hierve a $100\ ^{\circ}\mathrm{C}$ a nivel del mar; en grados Fahrenheit, a $32\ ^{\circ}\mathrm{F}$ y $212\ ^{\circ}\mathrm{F}$. La escala kelvin no tiene valores negativos.`,
          submicro: tx`La temperatura mide qué tan rápido se mueven, en promedio, las partículas. En el cero absoluto ($0\ \mathrm{K} = -273\ ^{\circ}\mathrm{C}$) el movimiento es el mínimo posible; por eso no existe nada «más frío» y la escala kelvin empieza ahí. Al calentar, las partículas se mueven más rápido, pero no crecen.`,
          simbolico: tx`$$T_{K} = T_{C} + 273 \qquad T_{F} = \tfrac{9}{5}\,T_{C} + 32 \qquad T_{C} = \tfrac{5}{9}\,(T_{F} - 32)$$ Una diferencia de $1\ ^{\circ}\mathrm{C}$ es igual a una de $1\ \mathrm{K}$, pero equivale a $1{,}8\ ^{\circ}\mathrm{F}$.` },
        { t: '5. Cifras significativas: escribir solo lo que se midió',
          macro: tx`Una probeta graduada cada $1\ \mathrm{mL}$ permite leer $36{,}5\ \mathrm{mL}$ (la última cifra es estimada); no tiene sentido escribir $36{,}527\ \mathrm{mL}$. Las cifras que escribes dicen qué tan precisa fue tu medida.`,
          submicro: tx`Ningún instrumento «ve» las partículas una por una: toda medida tiene un límite. Las cifras significativas son las que conocemos con certeza más la primera estimada.`,
          simbolico: tx`<ul><li>Cuentan todos los dígitos distintos de cero y los ceros entre ellos: $1002$ tiene 4.</li><li>No cuentan los ceros a la izquierda: $0{,}0042$ tiene 2.</li><li>Cuentan los ceros finales después de la coma: $2{,}50$ tiene 3.</li><li>En notación científica solo cuenta la mantisa: $6{,}02 \times 10^{23}$ tiene 3.</li><li>Multiplicar o dividir: el resultado lleva tantas cifras significativas como el dato que menos tenga. Sumar o restar: tantos decimales como el dato que menos decimales tenga.</li><li>Redondeo: si la primera cifra que se elimina es 5 o más, la anterior sube una unidad.</li></ul>` }
      ],
      regla: tx`Cantidad pedida $=$ cantidad dada $\times$ (factores unitarios). Cada factor vale 1, la unidad de partida queda abajo y se cancela; al final solo queda la unidad que te piden.`,
      si: ['Para cambiar de prefijo (g a kg, mL a L, pm a nm).', 'Para encadenar conversiones de varios pasos, incluida la densidad como factor ($\\dfrac{\\rho\\ \\mathrm{g}}{1\\ \\mathrm{mL}}$).', 'Para revisar si una respuesta tiene sentido: la unidad final debe ser la pedida.'],
      no: ['Las temperaturas en $^{\\circ}\\mathrm{C}$, $\\mathrm{K}$ y $^{\\circ}\\mathrm{F}$ no se convierten con un solo factor: hay que sumar o restar (las escalas no empiezan en el mismo cero).', 'No sumes cantidades con unidades distintas sin convertirlas antes.'],
      porque: tx`Un factor unitario es una fracción cuyo numerador y denominador son la MISMA cantidad escrita de dos maneras; multiplicar por 1 no cambia el valor. Si al final te queda una unidad rara (por ejemplo $\mathrm{km^2/m}$), es que pusiste un factor al revés.`,
      convenciones: tx`<ul><li>Coma decimal: $2{,}5$.</li><li>$T_{K} = T_{C} + 273$ (los libros usan a veces $273{,}15$; en Rumbo se usa $273$).</li><li>$1\ \mathrm{mL} = 1\ \mathrm{cm^3}$ y $1\ \mathrm{L} = 1000\ \mathrm{mL}$.</li><li>Redondeo: 5 o más sube.</li></ul>`
    }),
    errores: [
      'Poner el factor al revés: la unidad que quieres eliminar debe quedar en el denominador. Si la unidad final no es la pedida, revisa los factores.',
      'Equivocar los prefijos: mili es $10^{-3}$, micro $10^{-6}$, nano $10^{-9}$ y pico $10^{-12}$. Un miligramo es la milésima parte de un gramo, no la millonésima.',
      'Dividir al revés en la densidad: $\\rho = \\dfrac{m}{V}$ (masa entre volumen). Si el resultado de una masa sale menor que el volumen de una sustancia más densa que el agua, algo falló.',
      'En el método de desplazamiento, usar la lectura final de la probeta como volumen del objeto: el volumen es la DIFERENCIA de lecturas.',
      'Pensar que la densidad cambia al cortar un objeto: es una propiedad intensiva.',
      'Restar 273 cuando hay que sumarlo: $25\\ ^{\\circ}\\mathrm{C} = 298\\ \\mathrm{K}$. En kelvin nunca hay valores negativos.',
      'En la fórmula de Fahrenheit, multiplicar antes de restar 32: primero $T_{F} - 32$ y después $\\times \\tfrac{5}{9}$.',
      'Contar los ceros de la izquierda como cifras significativas, o copiar todas las cifras de la calculadora.'
    ],
    ej: [[0, 7], [6, 3], [11, 5]],
    preguntas: [
      // 1 · d1 · conversión con un prefijo (ans)
      { d: 1, kind: 'problema', tipo: 'Conversión con un factor unitario', micro: 'mc-factor-unitario', gen: R => {
        const CS = [['kg', 'g', 1e3], ['g', 'kg', 1e-3], ['mg', 'g', 1e-3], ['g', 'mg', 1e3], ['L', 'mL', 1e3], ['mL', 'L', 1e-3], ['cm', 'm', 1e-2], ['m', 'cm', 1e2],
          ['mm', 'm', 1e-3], ['km', 'm', 1e3], ['L', 'cm^3', 1e3], ['cm^3', 'L', 1e-3], ['m', 'mm', 1e3], ['mL', 'cm^3', 1]];
        const [de, a, f] = pk(R, CS), v = pk(R, [0.25, 0.5, 0.75, 1.5, 2.5, 3.2, 4.8, 12, 25, 75, 125, 350, 0.04, 0.8, 6]);
        const ans = Q.clean(v * f);
        const fac = f >= 1 ? { num: { v: nf(f), u: a }, den: { v: '1', u: de } } : { num: { v: '1', u: a }, den: { v: nf(1 / f), u: de } };
        const eq = f >= 1 ? '1' + UT(de) + ' = ' + nf(f) + UT(a) : '1' + UT(a) + ' = ' + nf(1 / f) + UT(de);
        return num(R, {
          q: 'Expresa $' + cant(v, de) + '$ en ' + NOMU[a] + ' (' + UM(a) + ').', ans, u: a,
          dis: [{ v: f === 1 ? v * 1000 : v / f, mis: f === 1 ? 'e-prefijo' : 'e-factor-invertido' }, { v: ans * 10, mis: 'e-prefijo' }, { v: ans / 10, mis: 'e-prefijo' }, { v: ans * 100, mis: 'e-prefijo' }, { v: ans / 100, mis: 'e-prefijo' }],
          sol: { qsol: true, datos: [cant(v, de)], piden: 'La misma cantidad en ' + UM(a) + '.', idea: 'Equivalencia: $' + eq + '$. El factor lleva ' + UM(de) + ' abajo para que se cancele.',
            cadenas: [{ ini: { v: nx(v), u: de }, factores: [fac], fin: { v: nx(ans), u: a } }], res: cant(ans, a),
            verif: f > 1 ? 'Al pasar a una unidad más pequeña el número crece. ✓' : f < 1 ? 'Al pasar a una unidad más grande el número disminuye. ✓' : 'Son unidades iguales: el número no cambia. ✓' },
          key: 'c1|' + de + '|' + a + '|' + v });
      } },
      // 2 · d1 · factor unitario correcto (concepto)
      { d: 1, kind: 'concepto', tipo: 'Elegir el factor unitario (dos niveles)', micro: 'mc-factor-unitario', gen: R => {
        const PS = [['km', 'm', 1000], ['kg', 'g', 1000], ['L', 'mL', 1000], ['m', 'cm', 100], ['g', 'mg', 1000], ['h', 'min', 60], ['min', 's', 60], ['m^3', 'L', 1000], ['cm', 'mm', 10]];
        const [B, S, N] = pk(R, PS), dir = R.int(0, 1), v = pk(R, [2.5, 3.5, 0.75, 12, 40, 150, 4.2]);
        const N2 = N === 60 ? 100 : N * 10;
        const fr = (a, ua, b, ub) => '$\\dfrac{' + nf(a) + '\\ \\mathrm{' + ua + '}}{' + nf(b) + '\\ \\mathrm{' + ub + '}}$';
        const de = dir ? B : S, a = dir ? S : B;
        const ok = dir ? fr(N, S, 1, B) : fr(1, B, N, S);
        const wr = dir
          ? [{ t: fr(1, B, N, S), mis: 'e-factor-invertido' }, { t: fr(1, S, N, B), mis: 'e-prefijo' }, { t: fr(N, B, 1, S), mis: 'e-prefijo' }, { t: fr(N2, S, 1, B), mis: 'e-prefijo' }]
          : [{ t: fr(N, S, 1, B), mis: 'e-factor-invertido' }, { t: fr(N, B, 1, S), mis: 'e-prefijo' }, { t: fr(1, S, N, B), mis: 'e-prefijo' }, { t: fr(1, B, N2, S), mis: 'e-prefijo' }];
        const res = dir ? v * N : v / N;
        return tt(R, {
          q: 'Quieres expresar $' + cant(v, de) + '$ en ' + UM(a) + ' multiplicando por un factor unitario. ¿Cuál es el factor correcto?', ok, wr,
          why: { ok: 'La unidad de partida debe quedar en el denominador para cancelarse, y arriba y abajo debe ir la misma cantidad: $1\\ \\mathrm{' + B + '} = ' + nf(N) + '\\ \\mathrm{' + S + '}$.',
            wr: [{ t: 'La unidad que ya tengo va en el numerador, porque es el dato que se conoce.', mis: 'e-factor-invertido' },
              { t: 'Cualquier fracción con las dos unidades sirve: el resultado es el mismo.', mis: 'e-factor-invertido' },
              { t: 'El número mayor siempre va arriba para que el resultado salga más grande.', mis: 'e-factor-invertido' }] },
          sol: 'Equivalencia: $1\\ \\mathrm{' + B + '} = ' + nf(N) + '\\ \\mathrm{' + S + '}$. Como se parte de $\\mathrm{' + de + '}$, esa unidad va abajo: $' + nx(v) + '\\ \\cancel{\\mathrm{' + de + '}} \\times ' + ok.slice(1, -1) + ' = ' + cant(Q.clean(res), a) + '$.',
          h: H('un factor unitario vale 1 y sirve para cancelar unidades.', 'escribe la equivalencia entre ' + UM(B) + ' y ' + UM(S) + '.', 'la unidad que quieres eliminar va abajo.'),
          key: 'fu|' + B + '|' + dir + '|' + v });
      } },
      // 3 · d1 · lectura de una probeta (gráfica, ans)
      { d: 1, kind: 'grafica', tipo: 'Leer una probeta', gen: R => {
        const [mx, mn] = pk(R, [[10, 0.5], [25, 1], [50, 2], [100, 5], [250, 10]]), mj = { 10: 2, 25: 5, 50: 10, 100: 20, 250: 50 }[mx];
        const k0 = Math.ceil(0.2 * mx / mn), k1 = Math.floor(0.9 * mx / mn), ks = [];
        for (let k = k0; k <= k1; k++) if (Math.abs((k * mn) / mj - Math.round((k * mn) / mj)) > 1e-9) ks.push(k);
        const r = Q.clean(pk(R, ks) * mn), base = Q.clean(Math.floor(r / mj + 1e-9) * mj), nd = Math.round((r - base) / mn);
        const modo = pk(R, ['mL', 'mL', 'mL', 'L', 'cm^3']);
        let ans, u, dis;
        if (modo === 'L') { ans = r / 1000; u = 'L'; dis = [{ v: r / 100, mis: 'e-prefijo' }, { v: (r + mn) / 1000, mis: 'u1-escala' }, { v: r, mis: 'e-prefijo' }, { v: r * 1000, mis: 'e-factor-invertido' }, { v: (base + nd) / 1000, mis: 'u1-escala' }]; }
        else { ans = r; u = modo; dis = [{ v: base + nd, mis: 'u1-escala' }, { v: r + mn, mis: 'u1-escala' }, { v: r - mn, mis: 'u1-escala' }, { v: base, mis: 'u1-escala' }, { v: base + mj, mis: 'u1-escala' }].concat(modo === 'cm^3' ? [{ v: r * 1000, mis: 'e-prefijo' }] : []); }
        return num(R, {
          q: 'La figura muestra una probeta de $' + mx + '\\ \\mathrm{mL}$ con líquido. ¿Qué volumen marca' + (modo === 'L' ? ', expresado en litros?' : modo === 'cm^3' ? ', expresado en centímetros cúbicos?' : '?') + ' Fíjate primero en cuánto vale cada división pequeña.',
          ans, u, dis, fig: { kind: 'lab', items: [{ tipo: 'probeta', lectura: r, max: mx }] },
          sol: { qsol: true, piden: 'La lectura del nivel del líquido' + (modo === 'L' ? ', en litros.' : modo === 'cm^3' ? ', en $\\mathrm{cm^3}$.' : '.'),
            idea: 'Valor de cada división $=$ diferencia entre dos números marcados $\\div$ número de divisiones entre ellos.',
            pasos: [[T('cada división') + ' = \\dfrac{' + nf(mj) + '\\ \\mathrm{mL}}{' + Math.round(mj / mn) + '} = ' + nf(mn) + '\\ \\mathrm{mL}', 'V = ' + nf(base) + ' + ' + nd + ' \\times ' + nf(mn) + ' = ' + nf(r) + '\\ \\mathrm{mL}']
              .concat(modo === 'L' ? [nf(r) + '\\ \\cancel{\\mathrm{mL}} \\times \\dfrac{1\\ \\mathrm{L}}{1000\\ \\cancel{\\mathrm{mL}}} = ' + nx(ans) + '\\ \\mathrm{L}'] : modo === 'cm^3' ? ['1\\ \\mathrm{mL} = 1\\ \\mathrm{cm^3} \\Rightarrow V = ' + nf(r) + '\\ \\mathrm{cm^3}'] : [])],
            res: cant(ans, u), verif: 'El nivel está entre las marcas $' + nf(base) + '$ y $' + nf(base + mj) + '$. ✓' },
          key: 'pr|' + mx + '|' + r + '|' + modo });
      } },
      // 4 · d1 · Celsius ↔ kelvin
      { d: 1, kind: 'problema', tipo: 'Grados Celsius y kelvin', gen: R => {
        const CTX = [['El agua hierve a nivel del mar a', 100], ['La temperatura normal del cuerpo humano es de', 37], ['El etanol hierve a', 78], ['El nitrógeno líquido hierve a', -196],
          ['El mercurio se congela a', -39], ['El sodio metálico se funde a', 98], ['Una habitación cómoda está a', 25], ['Un congelador doméstico está a', -18], ['Un horno de cocina está a', 180]];
        let ctx, c;
        if (R.int(0, 2)) { [ctx, c] = pk(R, CTX); } else { c = 5 * R.int(-12, 40); ctx = 'Una muestra está a'; }
        const k = c + 273, aK = R.int(0, 1);
        const ans = aK ? k : c;
        const dis = aK ? [{ v: c - 273, mis: 'e-kelvin' }, { v: 273 - c, mis: 'e-kelvin' }, { v: c, mis: 'e-kelvin' }, { v: 1.8 * c + 32, mis: 'e-fahrenheit' }, { v: -(c + 273), mis: 'e-kelvin' }]
          : [{ v: k + 273, mis: 'e-kelvin' }, { v: -c, mis: 'e-kelvin' }, { v: k, mis: 'e-kelvin' }, { v: Q.clean((k - 32) * 5 / 9), mis: 'e-fahrenheit' }, { v: c + 100, mis: null }];
        const dato = aK ? cant(c, '°C') : cant(k, 'K');
        return num(R, {
          q: ctx + ' $' + dato + '$. ¿Cuánto es en ' + (aK ? 'kelvin' : 'grados Celsius') + '? Usa $T_{K} = T_{C} + 273$.', ans, u: aK ? 'K' : '°C', uAns: aK ? 'K' : '°C',
          dis: dis.filter(x => x.v !== ans), fmt: v => nf(v) + UT(aK ? 'K' : '°C'),
          sol: { qsol: true, datos: [aK ? 'T_{C} = ' + cant(c, '°C') : 'T_{K} = ' + cant(k, 'K')], piden: 'La temperatura en ' + (aK ? 'kelvin.' : 'grados Celsius.'),
            pasos: [aK ? ['T_{K} = T_{C} + 273 = ' + nf(c) + ' + 273 = ' + nf(k) + '\\ \\mathrm{K}'] : ['T_{C} = T_{K} - 273 = ' + nf(k) + ' - 273 = ' + nf(c) + '\\ ^{\\circ}\\mathrm{C}']],
            res: aK ? cant(k, 'K') : cant(c, '°C'), verif: 'En kelvin el número es 273 unidades mayor que en grados Celsius, y nunca es negativo. ✓' },
          key: 'ck|' + c + '|' + aK + '|' + ctx.slice(0, 8) });
      } },
      // 5 · d1 · contar cifras significativas (concepto)
      { d: 1, kind: 'concepto', tipo: 'Contar cifras significativas (dos niveles)', gen: R => {
        const dg = () => R.int(1, 9), d0 = () => R.int(0, 9);
        const tipo = pk(R, ['izq', 'fin', 'medio', 'sci']);
        let s, why;
        if (tipo === 'izq') { s = '0,' + '0'.repeat(R.int(1, 3)) + dg() + (R.int(0, 1) ? '' + dg() : '') + (R.int(0, 1) ? '' + dg() : ''); why = 'Los ceros a la izquierda solo indican dónde está la coma: no son cifras medidas.'; }
        else if (tipo === 'fin') { s = (R.int(0, 1) ? '' + dg() : dg() + '' + d0()) + ',' + (R.int(0, 1) ? '' : '' + dg()) + '0' + (R.int(0, 2) ? '' : '0'); why = 'Los ceros finales después de la coma sí cuentan: indican hasta dónde llegó la medida.'; }
        else if (tipo === 'medio') { const z = '0'.repeat(R.int(1, 2)); s = R.int(0, 1) ? dg() + z + dg() : dg() + '0,' + z.slice(1) + '0' + dg(); why = 'Los ceros que están entre dígitos distintos de cero siempre son significativos.'; }
        else { s = dg() + ',' + d0() + (R.int(0, 1) ? '' + dg() : '') + '\\times 10^{' + pk(R, [-5, -3, 3, 4, 8, 23]) + '}'; why = 'En notación científica solo cuentan las cifras de la mantisa; la potencia de 10 no aporta cifras.'; }
        const n = nsig(s), todos = s.replace(/\\times.*/, '').replace(/[^0-9]/g, '').length, trasComa = (s.split(',')[1] || '').replace(/\\times.*/, '').length;
        const cands = [{ v: todos, mis: 'e-cifras-sig' }, { v: trasComa, mis: 'e-cifras-sig' }, { v: n - 1, mis: 'e-cifras-sig' }, { v: n + 1, mis: 'e-cifras-sig' }, { v: n + 2, mis: null }, { v: n - 2, mis: null }, { v: n + 3, mis: null }];
        const vis = new Set([n]), wr = [];
        cands.forEach(c => { if (c.v >= 1 && !vis.has(c.v)) { vis.add(c.v); wr.push({ t: '$' + c.v + '$', mis: c.mis }); } });
        const u = pk(R, ['g', 'mL', 'cm', 's']), st = s.replace(/,/g, '{,}');
        return tt(R, {
          q: 'Un instrumento da la medida $' + st + '\\ \\mathrm{' + u + '}$. ¿Cuántas cifras significativas tiene?', ok: '$' + n + '$', wr,
          why: { ok: why, wr: [{ t: 'Todos los dígitos escritos cuentan, incluidos los ceros de la izquierda.', mis: 'e-cifras-sig' },
            { t: 'Los ceros nunca cuentan como cifras significativas.', mis: 'e-cifras-sig' }, { t: 'Solo cuentan las cifras que están después de la coma.', mis: 'e-cifras-sig' },
            { t: 'La potencia de 10 también aporta cifras significativas.', mis: 'e-cifras-sig' }].filter(w => tipo === 'sci' || !/potencia/.test(w.t)) },
          sol: 'En $' + st + '$: ' + why + ' Quedan ' + n + ' cifras significativas.',
          h: H('las cifras significativas son las medidas con certeza más la primera estimada.', 'revisa los ceros: ¿están a la izquierda, en medio o al final después de la coma?', 'cuenta desde el primer dígito distinto de cero.'),
          key: 'cs|' + s + '|' + u });
      } },
      // 6 · d2 · densidad, masa o volumen (ans)
      { d: 2, kind: 'problema', tipo: 'Densidad, masa y volumen', micro: 'mc-despeje', gen: R => {
        const liq = R.int(0, 2) === 0, s = liq ? pk(R, LIQUIDOS) : pk(R, METALES);
        const rho = liq ? s[1] : s[2], nombre = liq ? s[0] : metTxt(s), uV = liq ? 'mL' : 'cm^3', uR = liq ? 'g/mL' : 'g/cm^3';
        const V = pk(R, [2, 4, 5, 10, 20, 25, 50]), m = Q.clean(rho * V), modo = pk(R, ['m', 'V', 'rho']);
        let q, ans, u, dis, paso;
        if (modo === 'm') { q = 'Una muestra de ' + nombre + ' ocupa $' + cant(V, uV) + '$. Su densidad es $' + cant(rho, uR) + '$. ¿Qué masa tiene?'; ans = m; u = 'g';
          dis = [{ v: V / rho, mis: 'e-densidad-invertida' }, { v: rho / V, mis: 'e-densidad-invertida' }, { v: m * 10, mis: null }, { v: rho + V, mis: null }]; paso = 'm = \\rho\\,V = ' + nx(rho) + ' \\times ' + nx(V) + ' = ' + nx(m) + '\\ \\mathrm{g}'; }
        else if (modo === 'V') { q = 'Se necesitan $' + cant(m, 'g') + '$ de ' + nombre + ', cuya densidad es $' + cant(rho, uR) + '$. ¿Qué volumen ocupan?'; ans = V; u = uV;
          dis = [{ v: m * rho, mis: 'e-densidad-invertida' }, { v: rho / m, mis: 'e-densidad-invertida' }, { v: m, mis: null }, { v: V * 10, mis: null }]; paso = 'V = \\dfrac{m}{\\rho} = \\dfrac{' + nx(m) + '}{' + nx(rho) + '} = ' + nx(V) + '\\ \\mathrm{' + uV + '}'; }
        else { q = 'Una muestra de ' + (liq ? 'un líquido' : 'un metal') + ' tiene una masa de $' + cant(m, 'g') + '$ y ocupa $' + cant(V, uV) + '$. ¿Cuál es su densidad?'; ans = rho; u = uR;
          dis = [{ v: V / m, mis: 'e-densidad-invertida' }, { v: m * V, mis: 'e-densidad-invertida' }, { v: m - V, mis: null }, { v: rho * 10, mis: null }]; paso = '\\rho = \\dfrac{m}{V} = \\dfrac{' + nx(m) + '}{' + nx(V) + '} = ' + nx(rho) + '\\ \\mathrm{' + uR + '}'; }
        return num(R, { q, ans, u, dis,
          sol: { qsol: true, datos: modo === 'm' ? ['V = ' + cant(V, uV), '\\rho = ' + cant(rho, uR)] : modo === 'V' ? ['m = ' + cant(m, 'g'), '\\rho = ' + cant(rho, uR)] : ['m = ' + cant(m, 'g'), 'V = ' + cant(V, uV)],
            piden: modo === 'm' ? 'La masa.' : modo === 'V' ? 'El volumen.' : 'La densidad.', idea: 'Densidad $=$ masa entre volumen: $\\rho = \\dfrac{m}{V}$.',
            pasos: [['\\rho = \\dfrac{m}{V}', paso]], res: cant(ans, u),
            verif: 'Unidades: $\\mathrm{' + uR + '} \\times \\mathrm{' + uV + '} = \\mathrm{g}$. ' + (rho > 1 ? 'Como la sustancia es más densa que el agua, la masa en gramos es mayor que el volumen. ✓' : 'Como la densidad es cercana o menor que la del agua, la masa en gramos es parecida o menor que el volumen. ✓') },
          key: 'de|' + s[0] + '|' + V + '|' + modo });
      } },
      // 7 · d2 · cadena de dos factores (pasos, ans)
      { d: 2, kind: 'pasos', tipo: 'Cadena de dos factores de conversión', micro: 'mc-factor-unitario', gen: R => {
        const CS = [
          { de: 'mg', a: 'kg', f1: [1, 'g', 1000, 'mg'], f2: [1, 'kg', 1000, 'g'], vals: [250, 500, 750, 1200, 2500, 4000, 350, 800] },
          { de: 'mL', a: 'm^3', f1: [1, 'L', 1000, 'mL'], f2: [1, 'm^3', 1000, 'L'], vals: [250, 500, 750, 1500, 2000, 50, 120] },
          { de: 'km', a: 'cm', f1: [1000, 'm', 1, 'km'], f2: [100, 'cm', 1, 'm'], vals: [0.5, 1.2, 2.5, 3, 4.5, 12, 0.08] },
          { de: 'h', a: 's', f1: [60, 'min', 1, 'h'], f2: [60, 's', 1, 'min'], vals: [0.5, 1.5, 2, 2.5, 3, 4, 0.25] },
          { de: 'mm', a: 'km', f1: [1, 'm', 1000, 'mm'], f2: [1, 'km', 1000, 'm'], vals: [500, 2500, 4000, 750, 120, 35] },
          { de: 'kg', a: 'mg', f1: [1000, 'g', 1, 'kg'], f2: [1000, 'mg', 1, 'g'], vals: [0.002, 0.05, 0.25, 1.5, 3, 0.4] },
          { de: 'm^3', a: 'mL', f1: [1000, 'L', 1, 'm^3'], f2: [1000, 'mL', 1, 'L'], vals: [0.002, 0.05, 0.25, 1.5, 2, 0.4] }];
        const c = pk(R, CS), v = pk(R, c.vals), k1 = c.f1[0] / c.f1[2], k2 = c.f2[0] / c.f2[2], ans = Q.clean(v * k1 * k2);
        const fac = f => ({ num: { v: nf(f[0]), u: f[1] }, den: { v: nf(f[2]), u: f[3] } });
        return num(R, {
          q: 'Expresa $' + cant(v, c.de) + '$ en ' + UM(c.a) + ' usando una cadena de factores unitarios.', ans, u: c.a,
          dis: [{ v: v * k1, mis: 'e-prefijo' }, { v: v / (k1 * k2), mis: 'e-factor-invertido' }, { v: ans * 10, mis: 'e-prefijo' }, { v: ans / 10, mis: 'e-prefijo' }, { v: ans * 1000, mis: 'e-prefijo' }, { v: ans / 1000, mis: 'e-prefijo' }],
          sol: { qsol: true, datos: [cant(v, c.de)], piden: 'La cantidad en ' + UM(c.a) + '.', idea: 'Se pasa por una unidad intermedia, ' + UM(c.f1[1]) + ', con dos factores unitarios encadenados.',
            cadenas: [{ ini: { v: nx(v), u: c.de }, factores: [fac(c.f1), fac(c.f2)], fin: { v: nx(ans), u: c.a } }], res: cant(ans, c.a),
            verif: 'Se cancelan ' + UM(c.de) + ' y ' + UM(c.f1[1]) + '; solo queda ' + UM(c.a) + '. ' + (k1 * k2 > 1 ? 'La unidad final es más pequeña: el número crece. ✓' : 'La unidad final es más grande: el número disminuye. ✓') },
          key: 'c2|' + c.de + '|' + c.a + '|' + v });
      } },
      // 8 · d2 · Fahrenheit ↔ Celsius
      { d: 2, kind: 'problema', tipo: 'Grados Fahrenheit y Celsius', gen: R => {
        let c = 5 * R.int(-7, 40); if (c === -40) c = -35;
        const f = Q.clean(1.8 * c + 32), aF = R.int(0, 1), ans = aF ? f : c;
        const dis = aF ? [{ v: 1.8 * c, mis: 'e-fahrenheit' }, { v: c / 1.8 + 32, mis: 'e-fahrenheit' }, { v: 1.8 * (c + 32), mis: 'e-fahrenheit' }, { v: c + 32, mis: 'e-fahrenheit' }, { v: c + 273, mis: 'e-kelvin' }]
          : [{ v: f / 1.8 - 32, mis: 'e-fahrenheit' }, { v: 1.8 * (f - 32), mis: 'e-fahrenheit' }, { v: f - 32, mis: 'e-fahrenheit' }, { v: f / 1.8, mis: 'e-fahrenheit' }, { v: f - 273, mis: 'e-kelvin' }];
        const u = aF ? '°F' : '°C';
        return num(R, {
          q: 'Un termómetro marca $' + (aF ? cant(c, '°C') : cant(f, '°F')) + '$. ¿Cuánto es en ' + (aF ? 'grados Fahrenheit' : 'grados Celsius') + '?', ans, u, uAns: aF ? '' : '°C', dis,
          fmt: v => nx(v) + UT(u),
          sol: { qsol: true, datos: [aF ? 'T_{C} = ' + cant(c, '°C') : 'T_{F} = ' + cant(f, '°F')], piden: 'La temperatura en ' + (aF ? 'grados Fahrenheit.' : 'grados Celsius.'),
            pasos: [aF ? ['T_{F} = \\tfrac{9}{5}\\,T_{C} + 32 = 1{,}8 \\times (' + nf(c) + ') + 32', '= ' + nf(1.8 * c) + ' + 32 = ' + nf(f) + '\\ ^{\\circ}\\mathrm{F}']
              : ['T_{C} = \\tfrac{5}{9}\\,(T_{F} - 32) = \\tfrac{5}{9}\\,(' + nf(f) + ' - 32)', '= \\tfrac{5}{9} \\times (' + nf(f - 32) + ') = ' + nf(c) + '\\ ^{\\circ}\\mathrm{C}']],
            res: aF ? cant(f, '°F') : cant(c, '°C'), verif: 'Puntos de control: $0\\ ^{\\circ}\\mathrm{C} = 32\\ ^{\\circ}\\mathrm{F}$ y $100\\ ^{\\circ}\\mathrm{C} = 212\\ ^{\\circ}\\mathrm{F}$; el resultado debe quedar en la misma posición relativa. ✓' },
          key: 'fc|' + c + '|' + aF });
      } },
      // 9 · d2 · cifras significativas en una operación (concepto)
      { d: 2, kind: 'concepto', tipo: 'Cifras significativas en operaciones (dos niveles)', gen: R => {
        const prod = R.int(0, 1) === 1;
        let q, ok, cands, why, s0, sol;
        if (prod) {
          const sa = R.int(2, 3), sb = sa + 1;
          const a = R.int(Math.pow(10, sa - 1) + 1, Math.pow(10, sa) - 1) / Math.pow(10, sa - 1), b = R.int(Math.pow(10, sb - 1) + 1, Math.pow(10, sb) - 1) / Math.pow(10, sb - 1);
          const p = Q.clean(a * b), r = rsig(p, sa);
          const cx = R.int(0, 1) ? ['el área de un rectángulo de $' + L.n(a, sa - 1) + '\\ \\mathrm{cm}$ por $' + L.n(b, sb - 1) + '\\ \\mathrm{cm}$', 'cm^2'] : ['la masa de $' + L.n(b, sb - 1) + '\\ \\mathrm{mL}$ de un líquido de densidad $' + L.n(a, sa - 1) + '\\ \\mathrm{g/mL}$', 'g'];
          q = 'Al calcular ' + cx[0] + ', la calculadora da $' + nf(p) + '$. ¿Cómo se informa el resultado?';
          ok = '$' + r.t + '\\ \\mathrm{' + cx[1] + '}$';
          cands = [[nf(p), 'e-cifras-sig'], [rsig(p, sb).t, 'e-cifras-sig'], [rsig(p, sa + 2).t, 'e-cifras-sig'], [rdec(p, Math.min(sa - 1, sb - 1)).t, 'e-cifras-sig'], [rsig(p, Math.max(1, sa - 1)).t, null]].map(x => ({ t: '$' + x[0] + '\\ \\mathrm{' + cx[1] + '}$', mis: x[1] }));
          why = 'En una multiplicación o una división, el resultado lleva tantas cifras significativas como el dato que menos tenga (aquí, ' + sa + ').';
          s0 = 'producto'; sol = 'Los datos tienen ' + sa + ' y ' + sb + ' cifras significativas; manda el menor, ' + sa + '. Se redondea $' + nf(p) + '$ a ' + sa + ' cifras: $' + r.t + '$.';
          q += ''; why = { ok: why, wr: [{ t: 'Se conservan todas las cifras que da la calculadora, para no perder precisión.', mis: 'e-cifras-sig' }, { t: 'Manda el dato que tiene menos decimales, como en una suma.', mis: 'e-cifras-sig' }, { t: 'Manda el dato con más cifras significativas, porque es el más preciso.', mis: 'e-cifras-sig' }] };
          return tt(R, { q, ok, wr: cands, why, sol, h: H('el resultado no puede ser más preciso que el dato menos preciso.', 'cuenta las cifras significativas de cada dato.', 'en un producto manda el menor número de cifras significativas.'), key: 'op|p|' + a + '|' + b + '|' + cx[1] });
        }
        const da = R.int(1, 2), db = da + 1;
        const a = R.int(10 * Math.pow(10, da), 99 * Math.pow(10, da)) / Math.pow(10, da), b = R.int(1, 9 * Math.pow(10, db - 1)) / Math.pow(10, db);
        const sm = Q.clean(a + b), r = rdec(sm, da), u = pk(R, ['g', 'mL']);
        ok = '$' + r.t + '\\ \\mathrm{' + u + '}$';
        cands = [[nf(sm), 'e-cifras-sig'], [rdec(sm, db).t, 'e-cifras-sig'], [rdec(sm, Math.max(0, da - 1)).t, 'e-cifras-sig'], [rsig(sm, Math.min(nsig(L.n(a, da)), nsig(L.n(b, db)))).t, 'e-cifras-sig'], [rdec(sm, db + 1).t, null], [L.n(Math.floor(sm * Math.pow(10, da) + 1e-9) / Math.pow(10, da), da), 'e-cifras-sig'], [rsig(sm, Math.min(nsig(L.n(a, da)), nsig(L.n(b, db))) + 1).t, 'e-cifras-sig'], [rdec(sm, 0).t, null]].map(x => ({ t: '$' + x[0] + '\\ \\mathrm{' + u + '}$', mis: x[1] }));
        return tt(R, {
          q: 'Se juntan dos muestras de $' + L.n(a, da) + '\\ \\mathrm{' + u + '}$ y $' + L.n(b, db) + '\\ \\mathrm{' + u + '}$. ¿Cómo se informa el total?', ok, wr: cands,
          why: { ok: 'En una suma o una resta, el resultado se redondea al menor número de decimales de los datos (aquí, ' + da + ').',
            wr: [{ t: 'Manda el dato con menos cifras significativas, como en una multiplicación.', mis: 'e-cifras-sig' }, { t: 'Se conservan todas las cifras de la suma exacta.', mis: 'e-cifras-sig' }, { t: 'Manda el dato con más decimales, porque es el más preciso.', mis: 'e-cifras-sig' }] },
          sol: 'Suma exacta: $' + nf(sm) + '$. El dato con menos decimales tiene ' + da + '; se redondea a ' + da + ' decimal' + (da > 1 ? 'es' : '') + ': $' + r.t + '\\ \\mathrm{' + u + '}$.',
          h: H('en sumas y restas importa la posición de la última cifra medida.', 'cuenta los decimales de cada dato.', 'redondea al menor número de decimales.'),
          key: 'op|s|' + a + '|' + b + '|' + u });
      } },
      // 10 · d2 · densidad por desplazamiento (gráfica, ans)
      { d: 2, kind: 'grafica', tipo: 'Densidad por desplazamiento de agua', micro: 'mc-despeje', gen: R => {
        const met = pk(R, METALES.filter(x => x[2] < 15)), dV = pk(R, [4, 6, 8, 10, 12, 14, 16, 20]), V1 = pk(R, [20, 22, 24, 26, 28]);
        const V2 = V1 + dV, m = Q.clean(met[2] * dV);
        if (V2 > 48) return null;
        return num(R, {
          q: 'Una pieza de metal se pesa en la balanza y luego se sumerge en una probeta con agua (antes y después, en la figura). ¿Cuál es la densidad del metal?',
          ans: met[2], u: 'g/cm^3',
          dis: [{ v: m / V2, mis: 'u1-volumen-desplazado' }, { v: m / V1, mis: 'u1-volumen-desplazado' }, { v: dV / m, mis: 'e-densidad-invertida' }, { v: m / (V1 + V2), mis: null }, { v: met[2] * 10, mis: null }],
          fig: { kind: 'lab', items: [{ tipo: 'balanza', lectura: m }, { tipo: 'probeta', lectura: V1, max: 50, mostrar: true, rotulo: 'Antes' }, { tipo: 'probeta', lectura: V2, max: 50, mostrar: true, rotulo: 'Después' }] },
          sol: { qsol: true, datos: ['m = ' + cant(m, 'g'), 'V_{\\text{inicial}} = ' + cant(V1, 'mL'), 'V_{\\text{final}} = ' + cant(V2, 'mL')], piden: 'La densidad del metal.',
            idea: 'El volumen del metal es lo que sube el agua: $V = V_{\\text{final}} - V_{\\text{inicial}}$, y $1\\ \\mathrm{mL} = 1\\ \\mathrm{cm^3}$.',
            pasos: [['V = ' + V2 + ' - ' + V1 + ' = ' + dV + '\\ \\mathrm{cm^3}', '\\rho = \\dfrac{m}{V} = \\dfrac{' + nx(m) + '\\ \\mathrm{g}}{' + dV + '\\ \\mathrm{cm^3}} = ' + nx(met[2]) + '\\ \\mathrm{g/cm^3}']],
            res: cant(met[2], 'g/cm^3'), verif: 'Es la densidad del ' + met[0] + ' (' + F(met[1]) + '), un valor razonable para un metal. ✓' },
          key: 'dd|' + met[1] + '|' + dV + '|' + V1 });
      } },
      // 11 · d2 · la densidad es intensiva / flotación (concepto)
      { d: 2, kind: 'concepto', tipo: 'Densidad intensiva y flotación (dos niveles)', gen: R => {
        const modo = pk(R, ['corte', 'agua', 'agua', 'hg']);
        if (modo === 'corte') {
          const met = pk(R, METALES), n = pk(R, [2, 3, 4]);
          return tt(R, {
            q: 'Un bloque de ' + metTxt(met) + ' tiene una densidad de $' + cant(met[2], 'g/cm^3') + '$. Se corta en ' + n + ' trozos iguales. ¿Cuál es la densidad de cada trozo?',
            ok: '$' + cant(met[2], 'g/cm^3') + '$',
            wr: [{ t: '$' + cant(Q.clean(met[2] / n), 'g/cm^3') + '$', mis: 'u1-densidad-extensiva' }, { t: '$' + cant(Q.clean(met[2] * n), 'g/cm^3') + '$', mis: 'u1-densidad-extensiva' },
              { t: 'No se puede saber sin pesar cada trozo.', mis: 'u1-densidad-extensiva' }, { t: 'Depende de la forma de cada trozo.', mis: 'u1-densidad-extensiva' }],
            why: { ok: 'La masa y el volumen se dividen entre ' + n + ', así que el cociente $\\dfrac{m}{V}$ no cambia: la densidad es intensiva.',
              wr: [{ t: 'Cada trozo tiene menos masa, así que su densidad baja en la misma proporción.', mis: 'u1-densidad-extensiva' }, { t: 'La densidad depende del tamaño del objeto.', mis: 'u1-densidad-extensiva' }, { t: 'Al cortar el metal cambia la sustancia.', mis: null }] },
            sol: '$\\rho = \\dfrac{m/' + n + '}{V/' + n + '} = \\dfrac{m}{V}$: la densidad sigue siendo $' + cant(met[2], 'g/cm^3') + '$.',
            h: H('la densidad es masa entre volumen.', '¿qué les pasa a la masa y al volumen de cada trozo?', 'si ambos se dividen entre lo mismo, el cociente no cambia.'),
            key: 'in|c|' + met[1] + '|' + n });
        }
        const FLOT = [['un cubo de hielo', 0.92], ['un tapón de corcho', 0.24], ['un trozo de madera de pino', 0.5], ['una vela de parafina', 0.9], ['una bolita de polietileno', 0.95]];
        const HUND = [['un clavo de hierro', 7.9], ['una lámina de aluminio', 2.7], ['un trozo de vidrio', 2.5], ['un alambre de cobre', 8.9], ['una piedra de cuarzo', 2.6], ['un perdigón de plomo', 11.3]];
        let ok, wrs, liq, rl;
        if (modo === 'agua') { liq = 'agua'; rl = 1.0; const f = pk(R, FLOT); ok = f; wrs = K.pickN(R, HUND, 4); }
        else { liq = 'mercurio líquido'; rl = 13.6; ok = ['un anillo de oro', 19.3]; wrs = K.pickN(R, HUND.filter(x => x[1] > 2.6).concat([['una moneda de plata', 10.5], ['un trozo de cinc', 7.1]]), 4); }
        const ot = x => x[0] + ' ($' + cant(x[1], 'g/cm^3') + '$)';
        const mayor = wrs.reduce((a, b) => (b[1] > a[1] ? b : a));
        return tt(R, {
          q: 'Se colocan varios objetos en ' + liq + ' ($\\rho = ' + cant(rl, 'g/mL') + '$). ¿Cuál ' + (modo === 'agua' ? 'flota' : 'se hunde') + '?',
          ok: ot(ok), wr: wrs.map(x => ({ t: ot(x), mis: modo === 'agua' ? null : (x === mayor ? 'e-densidad-invertida' : null) })),
          why: { ok: modo === 'agua' ? 'Flota lo que tiene menor densidad que el líquido, sin importar su masa ni su tamaño.' : 'Se hunde solo lo que tiene mayor densidad que el líquido; en mercurio, casi todos los metales flotan.',
            wr: [{ t: 'Flota el objeto más liviano, el de menor masa.', mis: 'u1-densidad-extensiva' }, { t: 'Los metales siempre se hunden y los no metales siempre flotan.', mis: null },
              { t: 'Flota lo que tiene mayor densidad, porque empuja más líquido.', mis: 'e-densidad-invertida' }] },
          sol: 'Se compara cada densidad con la del ' + liq + ', $' + cant(rl, 'g/mL') + '$: ' + (modo === 'agua' ? 'solo ' + ok[0] + ' tiene densidad menor, así que flota.' : 'solo ' + ok[0] + ' tiene densidad mayor, así que se hunde.'),
          h: H('un objeto flota si su densidad es menor que la del líquido.', 'compara cada densidad con la del líquido.', 'la masa del objeto no decide; decide la densidad.'),
          key: 'in|' + modo + '|' + ok[0] + '|' + wrs.map(x => x[0].slice(4, 9)).join(',') });
      } },
      // 12 · d3 · densidad y conversión encadenadas (pasos, ans)
      { d: 3, kind: 'pasos', tipo: 'Densidad en una cadena de conversiones', micro: 'mc-factor-unitario', gen: R => {
        const lq = pk(R, LIQUIDOS), V = pk(R, [0.5, 1.5, 2, 2.5, 4, 5, 20]), m = Q.clean(V * lq[1]), aKg = R.int(0, 1);
        const rhoT = { v: nx(lq[1]), u: 'g' }, uno = { v: '1', u: 'mL' };
        if (aKg) return num(R, {
          q: 'Un recipiente contiene $' + cant(V, 'L') + '$ de ' + lq[0] + ' ($\\rho = ' + cant(lq[1], 'g/mL') + '$). ¿Cuál es la masa del líquido en kilogramos?', ans: m, u: 'kg',
          dis: [{ v: m * 1000, mis: 'e-prefijo' }, { v: m / 1000, mis: 'e-prefijo' }, { v: V / lq[1], mis: 'e-densidad-invertida' }, { v: V / lq[1] * 1000, mis: 'e-densidad-invertida' }],
          sol: { qsol: true, datos: ['V = ' + cant(V, 'L'), '\\rho = ' + cant(lq[1], 'g/mL')], piden: 'La masa en $\\mathrm{kg}$.', idea: 'Se pasa el volumen a $\\mathrm{mL}$, la densidad lo convierte en gramos y al final se pasa a kilogramos.',
            cadenas: [{ ini: { v: nx(V), u: 'L' }, factores: [{ num: { v: '1000', u: 'mL' }, den: { v: '1', u: 'L' } }, { num: rhoT, den: uno }, { num: { v: '1', u: 'kg' }, den: { v: '1000', u: 'g' } }], fin: { v: nx(m), u: 'kg' } }],
            res: cant(m, 'kg'), verif: 'Atajo: $\\rho = ' + nx(lq[1]) + '\\ \\mathrm{g/mL} = ' + nx(lq[1]) + '\\ \\mathrm{kg/L}$, así que $' + nx(V) + ' \\times ' + nx(lq[1]) + ' = ' + nx(m) + '\\ \\mathrm{kg}$. ✓' },
          key: 'dc|kg|' + lq[0] + '|' + V });
        const ans = Q.clean(V * 1000);
        return num(R, {
          q: 'Se necesitan $' + cant(m, 'kg') + '$ de ' + lq[0] + ' ($\\rho = ' + cant(lq[1], 'g/mL') + '$). ¿Qué volumen hay que medir, en mililitros?', ans, u: 'mL',
          dis: [{ v: V, mis: 'e-prefijo' }, { v: m * lq[1] * 1000, mis: 'e-densidad-invertida' }, { v: ans * 1000, mis: 'e-prefijo' }, { v: m * 1000, mis: null }],
          sol: { qsol: true, datos: ['m = ' + cant(m, 'kg'), '\\rho = ' + cant(lq[1], 'g/mL')], piden: 'El volumen en $\\mathrm{mL}$.', idea: 'Se pasa la masa a gramos y se usa la densidad «al revés» ($\\dfrac{1\\ \\mathrm{mL}}{\\rho\\ \\mathrm{g}}$) para llegar a mililitros.',
            cadenas: [{ ini: { v: nx(m), u: 'kg' }, factores: [{ num: { v: '1000', u: 'g' }, den: { v: '1', u: 'kg' } }, { num: uno, den: rhoT }], fin: { v: nx(ans), u: 'mL' } }],
            res: cant(ans, 'mL'), verif: 'Son $' + nx(V) + '\\ \\mathrm{L}$; ' + (lq[1] > 1 ? 'como el líquido es más denso que el agua, el volumen en litros es menor que la masa en kilogramos. ✓' : 'como el líquido es igual o menos denso que el agua, el volumen en litros es igual o mayor que la masa en kilogramos. ✓') },
          key: 'dc|mL|' + lq[0] + '|' + V });
      } },
      // 13 · d3 · identificar un metal por su densidad (pasos, figura)
      { d: 3, kind: 'pasos', tipo: 'Identificar un metal por su densidad', gen: R => {
        const met = pk(R, METALES.filter(x => x[2] < 15)), dV = pk(R, [4, 6, 8, 10, 12, 14, 16, 20]), V1 = pk(R, [20, 22, 24, 26, 28]);
        const V2 = V1 + dV, m = Q.clean(met[2] * dV);
        if (V2 > 48) return null;
        const otros = METALES.filter(x => x !== met), malo = m / V2;
        const cerca = otros.reduce((a, b) => (Math.abs(b[2] - malo) < Math.abs(a[2] - malo) ? b : a));
        const ot = x => x[0] + ' ($' + cant(x[2], 'g/cm^3') + '$)';
        return opc(R, {
          q: 'Para identificar una pieza metálica se mide su masa y su volumen por desplazamiento de agua (figura). ¿De qué metal se trata?',
          ok: ot(met), wr: otros.map(x => ({ t: ot(x), mis: x === cerca ? 'u1-volumen-desplazado' : null })),
          fig: { kind: 'lab', items: [{ tipo: 'balanza', lectura: m }, { tipo: 'probeta', lectura: V1, max: 50, mostrar: true, rotulo: 'Antes' }, { tipo: 'probeta', lectura: V2, max: 50, mostrar: true, rotulo: 'Después' }] },
          sol: { qsol: true, datos: ['m = ' + cant(m, 'g'), 'V_{\\text{inicial}} = ' + cant(V1, 'mL'), 'V_{\\text{final}} = ' + cant(V2, 'mL')], piden: 'El metal, por comparación de su densidad.',
            pasos: [['V = ' + V2 + ' - ' + V1 + ' = ' + dV + '\\ \\mathrm{cm^3}', '\\rho = \\dfrac{' + nx(m) + '\\ \\mathrm{g}}{' + dV + '\\ \\mathrm{cm^3}} = ' + nx(met[2]) + '\\ \\mathrm{g/cm^3}']],
            res: '\\rho = ' + cant(met[2], 'g/cm^3') + '\\ ' + T('(' + met[0] + ')'), verif: 'Si se usara la lectura final, $\\dfrac{' + nx(m) + '}{' + V2 + '}$, la densidad saldría menor y se elegiría un metal equivocado.' },
          h: H('la densidad identifica a una sustancia pura.', 'calcula el volumen desplazado y luego $\\rho = \\dfrac{m}{V}$.', 'compara con las densidades de las opciones.'),
          key: 'im|' + met[1] + '|' + dV + '|' + V1 }, 'pasos');
      } },
      // 14 · d3 · comparar temperaturas en tres escalas
      { d: 3, kind: 'problema', tipo: 'Comparar temperaturas en tres escalas', gen: R => {
        const vals = [];
        for (let i = 0; i < 40 && vals.length < 5; i++) { const c = 5 * R.int(-8, 24); if (vals.every(x => Math.abs(x - c) >= 10)) vals.push(c); }
        if (vals.length < 5) return null;
        const esc = vals.map(() => pk(R, ['K', '°C', '°F']));
        if (new Set(esc).size < 2) esc[0] = esc[1] === 'K' ? '°F' : 'K';
        const alto = R.int(0, 1), mostrado = (c, e) => (e === 'K' ? c + 273 : e === '°F' ? 1.8 * c + 32 : c);
        const txt = (c, e) => '$' + nf(mostrado(c, e)) + UT(e) + '$';
        const iOk = vals.indexOf(alto ? Math.max(...vals) : Math.min(...vals));
        const nums = vals.map((c, i) => mostrado(c, esc[i]));
        const iTrampa = nums.indexOf(alto ? Math.max(...nums) : Math.min(...nums));
        const wr = vals.map((c, i) => ({ t: txt(c, esc[i]), mis: i === iTrampa && i !== iOk ? (esc[i] === 'K' ? 'e-kelvin' : esc[i] === '°F' ? 'e-fahrenheit' : null) : null })).filter((_, i) => i !== iOk);
        return opc(R, {
          q: '¿Cuál de estas temperaturas es la más ' + (alto ? 'alta' : 'baja') + '? Usa $T_{K} = T_{C} + 273$ y $T_{F} = \\tfrac{9}{5}\\,T_{C} + 32$.',
          ok: txt(vals[iOk], esc[iOk]), wr,
          sol: { qsol: true, piden: 'Comparar todas en la misma escala (grados Celsius).', idea: 'No se comparan los números tal cual: primero se pasa todo a una misma escala.',
            pasos: [vals.map((c, i) => nf(mostrado(c, esc[i])) + UT(esc[i]) + ' \\to ' + nf(c) + '\\ ^{\\circ}\\mathrm{C}')], res: txt(vals[iOk], esc[iOk]).slice(1, -1) + ' = ' + nf(vals[iOk]) + '\\ ^{\\circ}\\mathrm{C}',
            verif: 'Un número grande en kelvin no significa una temperatura alta: $300\\ \\mathrm{K}$ son apenas $27\\ ^{\\circ}\\mathrm{C}$.' },
          h: H('las escalas tienen ceros distintos; los números no se comparan directamente.', 'pasa cada temperatura a grados Celsius.', 'compara ya en la misma escala.'),
          key: 'ct|' + alto + '|' + vals.map((c, i) => c + esc[i]).join(',') });
      } },
      // 15 · d3 · densidad con cifras significativas (pasos)
      { d: 3, kind: 'pasos', tipo: 'Densidad con cifras significativas', gen: R => {
        const VV = [['4,0', 4, 2], ['5,0', 5, 2], ['2,50', 2.5, 3], ['8,0', 8, 2], ['20,0', 20, 3], ['12,5', 12.5, 3]];
        const [vt, V, sV] = pk(R, VV);
        // La densidad de un líquido real va de ~0,7 a 13,6 g/mL: se acota la masa (décimas de gramo) para que el cociente caiga ahí.
        const rg = b => [Math.max(b ? 1001 : 101, Math.ceil(0.7 * V * 10)), Math.min(b ? 9999 : 999, Math.floor(13.6 * V * 10))];
        const big = R.int(0, 1) && rg(1)[0] <= rg(1)[1] ? 1 : 0, rgm = rg(big), m = R.int(rgm[0], rgm[1]) / 10, sm = big ? 4 : 3;
        const rho = Q.clean(m / V), s = Math.min(sm, sV), r = rsig(rho, s);
        const u = ' \\ \\mathrm{g/mL}';
        const cands = [[nf(rho), 'e-cifras-sig'], [rsig(rho, s + 1).t, 'e-cifras-sig'], [rsig(rho, s - 1 >= 1 ? s - 1 : s + 2).t, 'e-cifras-sig'], [rsig(Q.clean(V / m), s).t, 'e-densidad-invertida'], [rsig(rho, Math.max(sm, sV) + 1).t, 'e-cifras-sig']];
        return opc(R, {
          q: 'Una muestra de un líquido tiene una masa de $' + L.n(m, 1) + '\\ \\mathrm{g}$ y ocupa $' + vt.replace(',', '{,}') + '\\ \\mathrm{mL}$. ¿Cuál es su densidad, escrita con las cifras significativas correctas?',
          ok: '$' + r.t + u + '$', wr: cands.map(x => ({ t: '$' + x[0] + u + '$', mis: x[1] })),
          sol: { qsol: true, datos: ['m = ' + L.n(m, 1) + '\\ \\mathrm{g}\\ (' + sm + '\\ ' + T('c. s.') + ')', 'V = ' + vt.replace(',', '{,}') + '\\ \\mathrm{mL}\\ (' + sV + '\\ ' + T('c. s.') + ')'], piden: 'La densidad con las cifras significativas correctas.',
            pasos: [['\\rho = \\dfrac{m}{V} = \\dfrac{' + L.n(m, 1) + '}{' + vt.replace(',', '{,}') + '} = ' + nf(rho), T('es un cociente: manda el dato con menos cifras, ') + s, '\\rho \\approx ' + r.t + '\\ \\mathrm{g/mL}']],
            res: '\\rho = ' + r.t + '\\ \\mathrm{g/mL}', verif: 'El resultado tiene ' + s + ' cifras significativas, las mismas que el dato menos preciso. ✓' },
          h: H('en un cociente manda el dato con menos cifras significativas.', 'calcula $\\rho = \\dfrac{m}{V}$ y cuenta las cifras de cada dato.', 'redondea el cociente a ' + s + ' cifras.'),
          key: 'dsig|' + m + '|' + vt }, 'pasos');
      } },
      // 16 · d3 · tamaño de un átomo: pm, nm y m
      { d: 3, kind: 'problema', tipo: 'Tamaño de un átomo con prefijos', micro: 'mc-factor-unitario', gen: R => {
        const els = Object.keys(ELS()).filter(k => ELS()[k].radio);
        const el = pk(R, els), r = ELS()[el].radio, diam = R.int(0, 1), x = diam ? 2 * r : r, aM = R.int(0, 1);
        const ans = aM ? x * 1e-12 : x / 1000, u = aM ? 'm' : 'nm';
        const dis = aM ? [{ v: x * 1e-9, mis: 'e-prefijo' }, { v: x * 1e-10, mis: 'e-prefijo' }, { v: x * 1e12, mis: 'e-factor-invertido' }, { v: x * 1e-6, mis: 'e-prefijo' }].concat(diam ? [{ v: r * 1e-12, mis: null }] : [{ v: 2 * r * 1e-12, mis: null }])
          : [{ v: x / 100, mis: 'e-prefijo' }, { v: x * 1000, mis: 'e-factor-invertido' }, { v: x / 1e6, mis: 'e-prefijo' }, { v: x, mis: 'e-prefijo' }].concat(diam ? [{ v: r / 1000, mis: null }] : [{ v: 2 * r / 1000, mis: null }]);
        return num(R, {
          q: 'El radio atómico del ' + nomEl(el) + ' (' + F(el) + ') es de $' + r + '\\ \\mathrm{pm}$. ¿Cuánto mide su ' + (diam ? 'diámetro' : 'radio') + ' en ' + (aM ? 'metros' : 'nanómetros') + '? ($1\\ \\mathrm{pm} = 10^{-12}\\ \\mathrm{m}$, $1\\ \\mathrm{nm} = 10^{-9}\\ \\mathrm{m}$)',
          ans, u, dis,
          sol: { qsol: true, datos: ['r = ' + r + '\\ \\mathrm{pm}'], piden: 'El ' + (diam ? 'diámetro' : 'radio') + ' en $\\mathrm{' + u + '}$.',
            idea: aM ? '$1\\ \\mathrm{pm} = 10^{-12}\\ \\mathrm{m}$.' : 'Como $1\\ \\mathrm{nm} = 1000\\ \\mathrm{pm}$, se divide entre 1000.',
            pasos: [(diam ? ['d = 2r = 2 \\times ' + r + ' = ' + x + '\\ \\mathrm{pm}'] : []).concat([aM ? x + '\\ \\cancel{\\mathrm{pm}} \\times \\dfrac{10^{-12}\\ \\mathrm{m}}{1\\ \\cancel{\\mathrm{pm}}} = ' + nx(ans) + '\\ \\mathrm{m}' : x + '\\ \\cancel{\\mathrm{pm}} \\times \\dfrac{1\\ \\mathrm{nm}}{1000\\ \\cancel{\\mathrm{pm}}} = ' + nx(ans) + '\\ \\mathrm{nm}'])],
            res: cant(ans, u), verif: 'Un átomo mide del orden de $10^{-10}\\ \\mathrm{m}$, es decir, décimas de nanómetro. ✓' },
          key: 'ra|' + el + '|' + diam + '|' + aM });
      } },
      // 17 · d1 · unidades del SI (concepto)
      { d: 1, kind: 'concepto', tipo: 'Unidades del SI (dos niveles)', gen: R => {
        const MAG = [['la masa', 'kg', ['g', 'mg']], ['la longitud', 'm', ['cm', 'km']], ['el tiempo', 's', ['min', 'h']], ['la temperatura', 'K', ['°C', '°F']],
          ['la cantidad de sustancia', 'mol', ['g']], ['el volumen (unidad derivada)', 'm^3', ['L', 'mL']], ['la densidad (unidad derivada)', 'kg/m^3', ['g/mL', 'g/cm^3']]];
        const POOL = ['kg', 'g', 'mg', 'm', 'cm', 'km', 's', 'min', 'h', 'K', '°C', '°F', 'mol', 'L', 'mL', 'A', 'g/mL'];
        const [mag, ok, cerca] = pk(R, MAG);
        const ut = u => '$' + (u === '°C' ? '^{\\circ}\\mathrm{C}' : u === '°F' ? '^{\\circ}\\mathrm{F}' : '\\mathrm{' + u + '}') + '$';
        const otros = K.pickN(R, POOL.filter(u => u !== ok && cerca.indexOf(u) < 0), 4 - Math.min(2, cerca.length));
        const wr = cerca.slice(0, 2).map(u => ({ t: ut(u), mis: 'u1-si-unidad' })).concat(otros.map(u => ({ t: ut(u), mis: null })));
        return tt(R, {
          q: '¿Cuál es la unidad del Sistema Internacional (SI) para ' + mag + '?', ok: ut(ok), wr,
          why: { ok: 'El SI fija una sola unidad para cada magnitud; las demás de la misma magnitud (' + cerca.map(ut).join(', ') + ') son múltiplos, submúltiplos o unidades aceptadas fuera del SI.',
            wr: [{ t: 'Es la unidad que más se usa en el laboratorio de química.', mis: 'u1-si-unidad' }, { t: 'Cualquier unidad de esa magnitud pertenece al SI.', mis: 'u1-si-unidad' },
              { t: 'El SI siempre usa la unidad sin prefijo y la más pequeña posible.', mis: 'u1-si-unidad' }] },
          sol: 'La unidad SI de ' + mag + ' es ' + ut(ok) + '. ' + cerca.map(ut).join(' y ') + ' mide' + (cerca.length > 1 ? 'n' : '') + ' la misma magnitud, pero no ' + (cerca.length > 1 ? 'son' : 'es') + ' la unidad del SI.',
          h: H('el SI tiene siete unidades básicas (kg, m, s, K, mol, A, cd).', 'identifica la magnitud que piden.', 'el gramo, el litro y el grado Celsius son de uso común, pero no del SI.'),
          key: 'si|' + ok + '|' + wr.map(w => w.t).sort().join(',') });
      } }
    ]
  };

  // =====================================================================================================
  // qu12 · Clasificación de la materia, propiedades y cambios
  // =====================================================================================================
  const EL_G = ['He', 'Ne', 'Ar', 'H2', 'O2', 'N2', 'Cl2', 'O3'], EL_MOL = ['H2', 'O2', 'N2', 'Cl2', 'O3'], CP_G = ['H2O', 'CO2', 'NH3', 'CH4', 'HCl', 'CO'];
  const CLS = { E: 'Un elemento', C: 'Un compuesto', ME: 'Una mezcla de elementos', MC: 'Una mezcla de compuestos', MEC: 'Una mezcla de un elemento y un compuesto' };
  const CLSm = { E: 'un elemento', C: 'un compuesto', ME: 'una mezcla de elementos', MC: 'una mezcla de compuestos', MEC: 'una mezcla de un elemento y un compuesto' };
  // Recuadro de partículas de una clase dada: { estado, especies: [{id, n}] }
  function caja(R, cl) {
    if (cl === 'E') { if (!R.int(0, 3)) return { estado: 's', especies: [{ id: pk(R, ['Fe', 'Cu']), n: R.int(9, 14) }] }; return { estado: 'g', especies: [{ id: pk(R, EL_G), n: R.int(5, 9) }] }; }
    if (cl === 'C') { const id = pk(R, CP_G); return { estado: id === 'H2O' && R.int(0, 1) ? 'l' : 'g', especies: [{ id, n: R.int(4, 8) }] }; }
    if (cl === 'ME') { const [a, b] = K.pickN(R, R.int(0, 2) ? ['N2', 'O2', 'Ar', 'He', 'H2', 'Ne'] : EL_G, 2); return { estado: 'g', especies: [{ id: a, n: R.int(2, 5) }, { id: b, n: R.int(2, 5) }] }; }
    if (cl === 'MC') { const [a, b] = K.pickN(R, CP_G, 2); return { estado: 'g', especies: [{ id: a, n: R.int(2, 5) }, { id: b, n: R.int(2, 5) }] }; }
    return { estado: 'g', especies: [{ id: pk(R, EL_G), n: R.int(2, 5) }, { id: pk(R, CP_G), n: R.int(2, 5) }] };
  }
  const cajaKey = c => c.estado + ':' + c.especies.map(e => e.id + e.n).join('+');
  const esAire = c => c.especies.length === 2 && c.especies.every(e => e.id === 'N2' || e.id === 'O2');
  const molElem = c => c.especies.length === 1 && EL_MOL.indexOf(c.especies[0].id) >= 0;
  // Error típico al confundir la clase correcta `ok` con la clase `cl`.
  function misClase(ok, cl, c) {
    if (cl === 'C' && ok === 'E' && molElem(c)) return 'u1-molecula-elemento';
    if (cl === 'C' && ok === 'ME') return esAire(c) ? 'm-aire-compuesto' : 'u1-mezcla-compuesto';
    if (cl === 'C' && (ok === 'MEC' || ok === 'MC')) return 'u1-mezcla-compuesto';
    if ((cl === 'ME' || cl === 'MC') && ok === 'C') return 'u1-compuesto-mezcla';
    if (cl === 'MC' && ok === 'MEC') return 'u1-molecula-elemento';
    return null;
  }
  const SUST = {
    E: [['el oro de una medalla', 'Au'], ['el oxígeno de un tanque de buceo puro', 'O2'], ['un diamante (carbono)', 'C'], ['el mercurio de un termómetro antiguo', 'Hg'], ['un alambre de cobre puro', 'Cu'], ['el helio de un globo', 'He'], ['el azufre en polvo', 'S'], ['el ozono', 'O3'], ['el nitrógeno gaseoso', 'N2']],
    C: [['el agua destilada', 'H2O'], ['la sal de mesa pura', 'NaCl'], ['el dióxido de carbono', 'CO2'], ['el azúcar de mesa (sacarosa)', 'C12H22O11'], ['el amoníaco gaseoso', 'NH3'], ['el bicarbonato de sodio', 'NaHCO3'], ['el etanol puro', 'C2H5OH'], ['el metano', 'CH4'], ['la cal viva', 'CaO']],
    MHO: [['el aire'], ['el agua de mar filtrada'], ['el vinagre'], ['el latón (cobre y cinc)'], ['el acero'], ['la gasolina'], ['el agua potable'], ['el suero fisiológico (agua con sal)'], ['el alcohol antiséptico (etanol y agua)'], ['el bronce (cobre y estaño)']],
    MHE: [['la arena con agua'], ['el granito'], ['una ensalada'], ['el aceite con agua'], ['las limaduras de hierro con azufre'], ['la arena con sal'], ['el agua turbia con barro'], ['el concreto'], ['la sopa de verduras']]
  };
  const SUSTn = { E: 'un elemento', C: 'un compuesto', MHO: 'una mezcla homogénea', MHE: 'una mezcla heterogénea' };
  const sustTxt = x => x[0] + (x[1] ? ' (' + F(x[1]) + ')' : '');
  const FIS = [['hervir agua', 'm-hervir-rompe-enlaces'], ['disolver azúcar en agua', 'm-disolver-quimico'], ['fundir un cubo de hielo', 'u1-estado-cambia'], ['triturar sal gruesa', null],
    ['evaporar alcohol', 'u1-estado-cambia'], ['cortar una hoja de papel', null], ['disolver sal en agua', 'm-disolver-quimico'], ['sublimar hielo seco', 'u1-estado-cambia'],
    ['doblar un alambre de cobre', null], ['condensar vapor de agua sobre un vidrio frío', 'u1-estado-cambia'], ['filtrar arena del agua', null]];
  const QUIM = ['oxidarse un clavo de hierro al aire', 'quemar papel', 'cocinar un huevo', 'fermentar jugo de uva', 'agriarse la leche', 'hornear pan', 'arder una cinta de magnesio',
    'descomponer agua por electrólisis en hidrógeno y oxígeno', 'burbujear una pastilla antiácida en agua', 'ennegrecerse una cuchara de plata'];
  const PROP = {
    int: ['la densidad', 'el punto de ebullición', 'el punto de fusión', 'el color', 'la temperatura', 'la dureza', 'la conductividad eléctrica', 'la solubilidad en agua'],
    ext: ['la masa', 'el volumen', 'la longitud', 'el peso', 'la cantidad de sustancia (moles)'],
    qui: ['la inflamabilidad (si arde)', 'la capacidad de oxidarse al aire', 'la reactividad con los ácidos', 'la capacidad de descomponerse al calentarse', 'la reactividad con el agua']
  };
  // Propiedades que tienen sentido para cada sustancia: un elemento no se descompone, el agua no arde y un líquido no tiene longitud.
  const propsDe = sus => {
    const agua = sus === 'el agua', liq = agua || sus === 'el etanol', fuera = new Set([].concat(
      agua ? ['la inflamabilidad (si arde)', 'la capacidad de oxidarse al aire', 'la reactividad con el agua', 'la solubilidad en agua', 'la reactividad con los ácidos'] : [],
      liq ? ['la longitud', 'la dureza'] : ['la capacidad de descomponerse al calentarse']));
    const f = a => a.filter(x => !fuera.has(x));
    return { int: f(PROP.int), ext: f(PROP.ext), qui: f(PROP.qui).concat(agua ? ['la capacidad de descomponerse con la electricidad', 'la reactividad con el sodio', 'la capacidad de oxidar al hierro'] : []) };
  };
  const SEP = [
    ['arena y agua', 'Filtración', 'La arena no se disuelve y sus granos son más grandes que los poros del papel de filtro.'],
    ['sal disuelta en agua, para recuperar la sal', 'Evaporación', 'El agua se evapora al calentar y la sal, que no se evapora, queda en el recipiente.'],
    ['agua y etanol', 'Destilación', 'El etanol hierve a menor temperatura que el agua: se evapora primero y se condensa aparte.'],
    ['aceite y agua', 'Decantación', 'No se mezclan y tienen distinta densidad: el aceite queda arriba y el agua se deja salir por abajo.'],
    ['limaduras de hierro y azufre en polvo', 'Imantación', 'El hierro es atraído por un imán y el azufre no.'],
    ['los pigmentos de una tinta', 'Cromatografía', 'Cada pigmento avanza a distinta velocidad con el disolvente sobre el papel.'],
    ['piedras pequeñas y arena', 'Tamizado', 'Las piedras no pasan por la malla y la arena fina sí.'],
    ['agua de mar, para obtener agua pura', 'Destilación', 'El agua se evapora y se condensa aparte; las sales no se evaporan.'],
    ['el nitrógeno, el oxígeno y el argón del aire licuado', 'Destilación fraccionada', 'Cada gas licuado hierve a una temperatura distinta.']];
  const METODOS = ['Filtración', 'Evaporación', 'Destilación', 'Decantación', 'Imantación', 'Cromatografía', 'Tamizado', 'Destilación fraccionada', 'Electrólisis'];

  C.qu12 = {
    objetivo: [
      'Clasificar la materia en sustancias puras (elementos y compuestos) y mezclas (homogéneas y heterogéneas) desde ejemplos, diagramas de partículas y fórmulas.',
      'Reconocer los estados de agregación por el orden y el movimiento de las partículas.',
      'Distinguir propiedades físicas y químicas, intensivas y extensivas.',
      'Distinguir cambios físicos y químicos, y explicar por qué disolver o hervir no forma sustancias nuevas.',
      'Elegir el método físico para separar una mezcla y aplicar la conservación de la masa.'
    ],
    teoria: K.teo({
      intro: tx`<p>Todo lo que tiene masa y ocupa lugar es materia. Para estudiarla, los químicos la ordenan en grupos según de qué está hecha y cómo se comporta. En este subtema mirarás cada idea de tres maneras: lo que se ve en el laboratorio, lo que hacen las partículas y cómo se escribe con símbolos. Los diagramas de partículas son la herramienta clave: cada esfera es un átomo y cada color, un elemento.</p>`,
      ideas: [
        { t: '1. Sustancias puras: elementos y compuestos',
          macro: tx`El cobre de un cable, el oxígeno de un tanque y el agua destilada tienen composición fija y propiedades fijas: el agua pura hierve siempre a $100\ ^{\circ}\mathrm{C}$ a nivel del mar. Un compuesto tiene propiedades muy distintas de las de sus elementos: el sodio es un metal que reacciona con el agua y el cloro es un gas tóxico, pero el cloruro de sodio es la sal de mesa.`,
          submicro: tx`Un ELEMENTO tiene una sola clase de átomo: pueden estar sueltos ($\ce{He}$) o unidos en moléculas de átomos iguales ($\ce{O2}$, $\ce{N2}$, $\ce{O3}$). Un COMPUESTO tiene átomos de dos o más elementos UNIDOS en proporción fija: cada molécula de agua tiene 2 de hidrógeno y 1 de oxígeno.`,
          simbolico: tx`Un elemento se escribe con un solo símbolo, con o sin subíndice: $\ce{Fe}$, $\ce{O2}$, $\ce{P4}$. Un compuesto lleva dos o más símbolos distintos: $\ce{H2O}$, $\ce{CO2}$, $\ce{NaCl}$. ¡Ojo! $\ce{O2}$ es un elemento aunque sea una molécula.`,
          fig: { kind: 'particulas', cajas: [{ titulo: 'Elemento (átomos)', estado: 'g', especies: [{ id: 'He', n: 6 }] }, { titulo: 'Elemento (moléculas)', estado: 'g', especies: [{ id: 'O2', n: 5 }] }, { titulo: 'Compuesto', estado: 'g', especies: [{ id: 'H2O', n: 5 }] }] } },
        { t: '2. Mezclas homogéneas y heterogéneas',
          macro: tx`El aire, el agua de mar filtrada y el latón se ven uniformes: son mezclas HOMOGÉNEAS (una sola fase; también se llaman disoluciones). La arena con agua o el granito muestran partes distintas: son mezclas HETEROGÉNEAS. En una mezcla la proporción puede variar: puedes poner más o menos sal en el agua.`,
          submicro: tx`En una mezcla hay partículas de dos o más sustancias que NO están enlazadas entre sí: cada una conserva su identidad. En el aire hay moléculas $\ce{N2}$, $\ce{O2}$ y átomos de $\ce{Ar}$ revueltos, pero ninguna molécula «$\ce{N}$ con $\ce{O}$».`,
          simbolico: tx`Una mezcla no tiene fórmula química propia; se describe por sus componentes y su proporción: aire $\approx 78\,\%$ de $\ce{N2}$, $21\,\%$ de $\ce{O2}$ y $1\,\%$ de $\ce{Ar}$. En un diagrama de partículas, una mezcla muestra dos o más tipos distintos de partículas.`,
          fig: { kind: 'particulas', cajas: [{ titulo: 'Aire (mezcla de elementos)', estado: 'g', especies: [{ id: 'N2', n: 8 }, { id: 'O2', n: 2 }, { id: 'Ar', n: 1 }] }, { titulo: 'Mezcla de compuestos', estado: 'g', especies: [{ id: 'CO2', n: 3 }, { id: 'H2O', n: 4 }] }] } },
        { t: '3. Estados de agregación',
          macro: tx`Un sólido tiene forma y volumen propios; un líquido tiene volumen propio pero toma la forma del recipiente; un gas no tiene forma ni volumen propios y llena todo el recipiente. Al calentar, un sólido se funde, un líquido hierve y un gas se dilata.`,
          submicro: tx`En el sólido las partículas están muy juntas y ordenadas y VIBRAN en su lugar. En el líquido están juntas pero desordenadas y se deslizan unas sobre otras. En el gas están muy separadas y se mueven rápido en todas direcciones. Al calentar, las partículas se mueven más rápido y se separan más; NO se hacen más grandes ni se rompen.`,
          simbolico: tx`El estado se escribe entre paréntesis después de la fórmula: $\ce{H2O(s)}$, $\ce{H2O(l)}$, $\ce{H2O(g)}$ y, si está disuelta en agua, $\ce{NaCl(ac)}$. Fusión: $\ce{H2O(s) -> H2O(l)}$; ebullición: $\ce{H2O(l) -> H2O(g)}$. La fórmula no cambia.`,
          fig: { kind: 'particulas', cajas: [{ estado: 's', especies: [{ id: 'H2O', n: 12 }] }, { estado: 'l', especies: [{ id: 'H2O', n: 10 }] }, { estado: 'g', especies: [{ id: 'H2O', n: 6 }] }] } },
        { t: '4. Propiedades físicas y químicas, intensivas y extensivas',
          macro: tx`El color, la densidad o el punto de fusión del cobre se miden sin cambiarlo (propiedades FÍSICAS). Que el papel arda o que el hierro se oxide solo se observa transformándolos (propiedades QUÍMICAS). La masa y el volumen dependen de cuánto material tomes (EXTENSIVAS); la densidad y la temperatura no (INTENSIVAS).`,
          submicro: tx`Una propiedad física se mide con las mismas partículas al principio y al final. Una propiedad química describe cómo se reorganizan los átomos para formar partículas nuevas. Una propiedad intensiva describe a cada «porción» de la sustancia; por eso sirve para identificarla.`,
          simbolico: tx`Densidad (intensiva): $\rho = \dfrac{m}{V}$, el cociente de dos extensivas. Una propiedad química se escribe como una ecuación: la inflamabilidad del metano es $\ce{CH4 + 2O2 -> CO2 + 2H2O}$.` },
        { t: '5. Cambios físicos y químicos',
          macro: tx`Fundir, hervir, cortar o DISOLVER son cambios FÍSICOS: no aparece una sustancia nueva y a menudo se pueden revertir (la sal se recupera evaporando el agua). Quemar, oxidar, cocinar o fermentar son cambios QUÍMICOS: aparecen sustancias nuevas; suelen notarse por gas, cambio de color, luz o calor, o un precipitado.`,
          submicro: tx`En un cambio físico las partículas son las mismas antes y después; solo cambian su distancia o su orden (al hervir el agua NO se rompen los enlaces $\ce{O-H}$: las burbujas son vapor de agua). En un cambio químico los átomos se reorganizan y forman partículas nuevas, pero ningún átomo aparece ni desaparece.`,
          simbolico: tx`Cambio físico: $\ce{H2O(l) -> H2O(g)}$ o $\ce{NaCl(s) -> Na+(ac) + Cl-(ac)}$ (la misma sustancia, separada en iones dentro del agua). Cambio químico: $\ce{2H2(g) + O2(g) -> 2H2O(l)}$; los átomos se cuentan igual a ambos lados.`,
          fig: { kind: 'reaccionParticulas', rx: 'h2-o2', antes: { H2: 4, O2: 2 }, despues: { H2O: 4 } } },
        { t: '6. Separar mezclas y conservar la masa',
          macro: tx`Las mezclas se separan con procesos FÍSICOS: filtración (arena y agua), evaporación (sal del agua de mar), destilación (agua y etanol), decantación (aceite y agua), imantación (hierro y azufre), tamizado y cromatografía. Al disolver $10\ \mathrm{g}$ de sal en $90\ \mathrm{g}$ de agua se obtienen $100\ \mathrm{g}$ de disolución.`,
          submicro: tx`Cada método aprovecha una diferencia de propiedades físicas entre las partículas: tamaño, punto de ebullición, densidad, magnetismo o solubilidad. Como en una mezcla las partículas no están enlazadas, no hace falta romper enlaces. En cualquier cambio el número de átomos de cada elemento se mantiene, y por eso la masa total también.`,
          simbolico: tx`Conservación de la masa: $m_{\text{inicial}} = m_{\text{final}}$. En $\ce{CaCO3(s) ->[\Delta] CaO(s) + CO2(g)}$, $100\ \mathrm{g}$ de carbonato dan $56\ \mathrm{g}$ de óxido y $44\ \mathrm{g}$ de gas: el sólido «pierde» masa solo porque el gas escapa.` }
      ],
      regla: tx`¿Una sola clase de partícula? Sustancia pura: elemento si esa partícula tiene un solo tipo de átomo, compuesto si tiene varios. ¿Dos o más clases de partículas sin enlazar? Mezcla: homogénea si se ve una sola fase, heterogénea si se ven partes distintas.`,
      si: ['Para clasificar desde un diagrama: cuenta cuántas CLASES de partículas hay y mira si cada partícula tiene átomos iguales o distintos.', 'Para decidir si un cambio es químico: pregúntate si aparece una sustancia nueva (partículas distintas).'],
      no: ['No uses «se ve un solo color» para decidir que algo es puro: el aire y el agua salada se ven uniformes y son mezclas.', 'No confundas «tiene dos átomos» con «es un compuesto»: $\\ce{O2}$ y $\\ce{N2}$ son elementos.', 'Un cambio de estado o una disolución no forman sustancias nuevas.'],
      porque: tx`Lo que define a una sustancia son sus partículas. Si las partículas no cambian, la sustancia es la misma aunque cambie su aspecto (estado, forma, tamaño de los trozos, si está disuelta). Si los átomos se reorganizan en partículas distintas, hay una sustancia nueva con propiedades nuevas.`,
      convenciones: tx`<ul><li>En los diagramas, cada esfera es un átomo y cada color, un elemento (ver la leyenda); esferas unidas forman una molécula.</li><li>Estados en español: (s), (l), (g) y (ac) para disuelto en agua.</li><li>En los diagramas de disoluciones no siempre se dibujan las moléculas de agua.</li></ul>`
    }),
    errores: [
      'Decir que el aire es un compuesto: es una mezcla homogénea de $\\ce{N2}$, $\\ce{O2}$, $\\ce{Ar}$ y otros gases, que no están enlazados entre sí.',
      'Creer que $\\ce{O2}$, $\\ce{N2}$ u $\\ce{O3}$ son compuestos porque son moléculas: tienen un solo tipo de átomo, así que son elementos.',
      'Pensar que disolver sal o azúcar es un cambio químico: no se forma ninguna sustancia nueva y el soluto se recupera evaporando el agua.',
      'Decir que al hervir el agua se rompen las moléculas en hidrógeno y oxígeno: las burbujas son vapor de agua, $\\ce{H2O(g)}$.',
      'Creer que al calentar las partículas crecen: se mueven más rápido y se separan más.',
      'Creer que las partículas de un sólido están quietas: vibran en su lugar.',
      'Confundir intensiva con extensiva: la densidad y la temperatura no dependen de la cantidad de muestra.',
      'Olvidar la masa de los gases al aplicar la conservación de la masa.'
    ],
    ej: [[0, 4], [4, 9], [9, 2]],
    preguntas: [
      // 1 · d1 · clasificar un recuadro de partículas (gráfica)
      { d: 1, kind: 'grafica', tipo: 'Clasificar desde un diagrama de partículas', gen: R => {
        const ok = pk(R, ['E', 'E', 'C', 'ME', 'MC', 'MEC']), c = caja(R, ok);
        return opc(R, {
          q: '¿Qué representa el recuadro de partículas? (Cada color es un elemento; las esferas unidas forman una molécula.)', ok: CLS[ok],
          wr: Object.keys(CLS).filter(k => k !== ok).map(k => ({ t: CLS[k], mis: misClase(ok, k, c) })),
          fig: { kind: 'particulas', cajas: [c] },
          sol: 'Hay ' + c.especies.length + ' clase' + (c.especies.length > 1 ? 's' : '') + ' de partícula: ' + c.especies.map(e => F(e.id) + ' (' + (e.id.replace(/[^A-Z]/g, '').length > 1 && new Set(e.id.match(/[A-Z][a-z]?/g)).size > 1 ? 'átomos distintos: compuesto' : 'un solo tipo de átomo: elemento') + ')').join(' y ') + '. Por eso es ' + CLSm[ok] + '.',
          h: H('cuenta cuántas CLASES distintas de partículas hay.', 'mira si cada partícula tiene un solo tipo de átomo (elemento) o varios (compuesto).', 'una clase de partícula es sustancia pura; dos o más clases son una mezcla.'),
          key: 'cl|' + cajaKey(c) }, 'grafica');
      } },
      // 2 · d1 · ejemplos cotidianos (concepto)
      { d: 1, kind: 'concepto', tipo: 'Sustancias puras y mezclas cotidianas (dos niveles)', gen: R => {
        const cl = pk(R, ['E', 'C', 'C', 'MHO', 'MHO', 'MHE']), ok = pk(R, SUST[cl]);
        const otras = Object.keys(SUST).filter(k => k !== cl);
        const wr = [];
        K.shuf(R, otras.concat(otras)).forEach(k => { if (wr.length >= 5) return; const x = pk(R, SUST[k]); if (wr.some(w => w.x === x)) return;
          let mis = null;
          if (cl === 'C' && k === 'MHO') mis = x[0] === 'el aire' ? 'm-aire-compuesto' : 'u1-mezcla-compuesto';
          else if (cl === 'C' && k === 'E' && ['O2', 'N2', 'O3'].indexOf(x[1]) >= 0) mis = 'u1-molecula-elemento';
          else if (cl === 'MHO' && k === 'C') mis = 'u1-compuesto-mezcla';
          wr.push({ x, t: sustTxt(x), mis }); });
        const WHY = {
          E: ['Está formado por una sola clase de átomo, aunque esos átomos estén unidos en moléculas.', [['Tiene una fórmula química, así que es un compuesto.', 'u1-molecula-elemento'], ['Las moléculas de dos átomos iguales son compuestos.', 'u1-molecula-elemento'], ['Todo lo que es puro es un elemento.', 'u1-compuesto-mezcla']]],
          C: ['Es una sola sustancia formada por dos o más elementos unidos químicamente en proporción fija.', [['Contiene dos o más sustancias revueltas que conservan sus propiedades.', 'u1-compuesto-mezcla'], ['Su composición es siempre la misma, como la del aire.', 'm-aire-compuesto'], ['Basta con que tenga dos elementos, aunque no estén enlazados.', 'u1-mezcla-compuesto']]],
          MHO: ['Tiene dos o más sustancias sin enlazar repartidas uniformemente: se ve una sola fase.', [['Se ve una sola fase, así que es una sustancia pura.', 'u1-compuesto-mezcla'], ['Sus componentes reaccionaron y formaron una sustancia nueva.', 'm-disolver-quimico'], ['Su composición es fija, como la de un compuesto.', 'm-aire-compuesto']]],
          MHE: ['Se distinguen a simple vista partes con propiedades distintas: tiene más de una fase.', [['Es heterogénea porque tiene más de un elemento.', null], ['Sus componentes están unidos químicamente.', 'u1-mezcla-compuesto'], ['Toda mezcla de un sólido con un líquido forma una sola sustancia.', 'm-disolver-quimico']]]
        }[cl];
        return tt(R, {
          q: '¿Cuál de los siguientes es ' + SUSTn[cl] + '?', ok: sustTxt(ok), wr: wr.map(w => ({ t: w.t, mis: w.mis })),
          why: { ok: WHY[0], wr: WHY[1].map(x => ({ t: x[0], mis: x[1] })) },
          sol: sustTxt(ok) + ' es ' + SUSTn[cl] + ': ' + WHY[0].charAt(0).toLowerCase() + WHY[0].slice(1) + ' Las demás opciones son ' + wr.slice(0, 4).map(w => w.x[0] + ' (' + SUSTn[Object.keys(SUST).find(k => SUST[k].indexOf(w.x) >= 0)] + ')').join(', ') + '.',
          h: H('una sustancia pura tiene composición fija; una mezcla, no.', 'decide primero si es pura o mezcla, y luego el tipo.', 'el aire, el agua de mar y las aleaciones son mezclas homogéneas.'),
          key: 'sc|' + cl + '|' + ok[0] + '|' + wr.map(w => w.x[0].slice(3, 9)).join(',') });
      } },
      // 3 · d1 · cambio físico o químico (concepto)
      { d: 1, kind: 'concepto', tipo: 'Cambio físico o químico (dos niveles)', gen: R => {
        const quim = R.int(0, 1) === 1;
        if (quim) {
          const ok = pk(R, QUIM), wr = K.pickN(R, FIS, 5).map(x => ({ t: x[0].charAt(0).toUpperCase() + x[0].slice(1), mis: x[1] }));
          return tt(R, { q: '¿Cuál de estos procesos es un cambio químico?', ok: ok.charAt(0).toUpperCase() + ok.slice(1), wr,
            why: { ok: 'Se forma al menos una sustancia nueva, con otra composición y otras propiedades.', wr: [{ t: 'Cambia el estado de la sustancia, así que cambia la sustancia.', mis: 'u1-estado-cambia' }, { t: 'Al disolverse, el soluto desaparece y se forma otra sustancia.', mis: 'm-disolver-quimico' }, { t: 'Al hervir se rompen los enlaces dentro de las moléculas.', mis: 'm-hervir-rompe-enlaces' }] },
            sol: 'En «' + ok + '» aparecen sustancias nuevas: es un cambio químico. Los demás procesos solo cambian el estado, la forma o el tamaño de los trozos, o forman una mezcla: son cambios físicos.',
            h: H('un cambio químico forma sustancias nuevas.', 'pregúntate en cada caso si al final hay una sustancia distinta.', 'cambiar de estado, cortar o disolver no forman sustancias nuevas.'),
            key: 'fq|q|' + ok + '|' + wr.map(w => w.t.slice(0, 6)).join(',') });
        }
        const okx = pk(R, FIS), wr = K.pickN(R, QUIM, 5).map(x => ({ t: x.charAt(0).toUpperCase() + x.slice(1), mis: null }));
        return tt(R, { q: '¿Cuál de estos procesos es un cambio físico?', ok: okx[0].charAt(0).toUpperCase() + okx[0].slice(1), wr,
          why: { ok: 'Las partículas siguen siendo las mismas: solo cambian su distancia, su orden o el tamaño de los trozos; no hay sustancia nueva.', wr: [{ t: 'Todo cambio que se puede ver a simple vista es químico.', mis: null }, { t: 'Si cambia la forma o el estado, cambia la sustancia.', mis: 'u1-estado-cambia' }, { t: 'Si se desprende gas, calor o luz, el cambio siempre es físico.', mis: null }] },
          sol: 'En «' + okx[0] + '» las partículas no cambian: es un cambio físico. En los demás procesos se forman sustancias nuevas (cambios químicos).',
          h: H('un cambio físico no forma sustancias nuevas.', 'busca el proceso en el que la sustancia sigue siendo la misma al final.', 'hervir, fundir, cortar o disolver son cambios físicos.'),
          key: 'fq|f|' + okx[0] + '|' + wr.map(w => w.t.slice(0, 6)).join(',') });
      } },
      // 4 · d1 · estados de agregación (gráfica)
      { d: 1, kind: 'grafica', tipo: 'Estados de agregación en partículas', gen: R => {
        const sp = pk(R, ['H2O', 'CO2', 'N2', 'O2', 'Br2', 'I2', 'Fe', 'Cu', 'Ar', 'CH4']), est = pk(R, ['s', 'l', 'g']), n = est === 's' ? R.int(10, 16) : est === 'l' ? R.int(9, 13) : R.int(5, 9);
        const D = { s: 'Sólido: partículas muy juntas y ordenadas que vibran en su lugar', l: 'Líquido: partículas juntas pero desordenadas, que se deslizan unas sobre otras', g: 'Gas: partículas muy separadas que se mueven rápido en todas direcciones' };
        const mol = !/^(Fe|Cu|Ar)$/.test(sp);
        const wr = Object.keys(D).filter(k => k !== est).map(k => ({ t: D[k], mis: null }));
        if (est === 's') wr.push({ t: 'Sólido: partículas juntas que no se mueven en absoluto', mis: 'u1-solido-quieto' }, { t: 'Sólido: partículas más pequeñas que las del líquido', mis: 'm-particulas-crecen' });
        if (est === 'l') wr.push({ t: 'Líquido: partículas más grandes que en el sólido', mis: 'm-particulas-crecen' }, { t: mol ? 'Líquido: moléculas que se rompieron al fundirse' : 'Líquido: átomos que se derritieron por dentro', mis: mol ? 'm-hervir-rompe-enlaces' : 'm-particulas-crecen' });
        if (est === 'g') wr.push({ t: 'Gas: partículas que se hicieron más grandes al calentarse', mis: 'm-particulas-crecen' }, { t: mol ? 'Gas: moléculas que se rompieron en átomos sueltos' : 'Gas: partículas que se multiplicaron al calentarse', mis: mol ? 'm-hervir-rompe-enlaces' : 'u1-mas-particulas' });
        return opc(R, { q: 'El recuadro muestra una muestra de ' + nomSus(sp) + ' (' + F(sp) + ') a cierta temperatura. ¿Qué descripción le corresponde?', ok: D[est], wr,
          fig: { kind: 'particulas', cajas: [{ titulo: 'Muestra', estado: est, especies: [{ id: sp, n }] }] },
          sol: 'En el recuadro las partículas están ' + { s: 'juntas y ordenadas en una red: es un sólido; vibran en su lugar.', l: 'juntas pero sin orden: es un líquido.', g: 'muy separadas: es un gas.' }[est] + ' En ningún estado cambian el tamaño ni la identidad de las partículas.',
          h: H('el estado depende de la distancia y el orden entre las partículas.', 'mira si están juntas o separadas, y ordenadas o no.', 'las partículas nunca cambian de tamaño entre estados.'),
          key: 'es|' + sp + '|' + est + '|' + n }, 'grafica');
      } },
      // 5 · d2 · antes y después: ¿físico o químico? (gráfica)
      { d: 2, kind: 'grafica', tipo: 'Cambio físico o químico en un diagrama antes/después', gen: R => {
        const quim = R.int(0, 1) === 1;
        if (quim) {
          const RX = [['h2-o2', { H2: 2, O2: 1 }, { H2O: 2 }], ['n2-h2', { N2: 1, H2: 3 }, { NH3: 2 }], ['h2-cl2', { H2: 1, Cl2: 1 }, { HCl: 2 }], ['co-c', { CO: 2, O2: 1 }, { CO2: 2 }],
            ['so2-o2', { SO2: 2, O2: 1 }, { SO3: 2 }], ['ch4-c', { CH4: 1, O2: 2 }, { CO2: 1, H2O: 2 }], ['h2o2-d', { H2O2: 2 }, { H2O: 2, O2: 1 }]];
          const [rx, a, d] = pk(R, RX), k = R.int(1, 3), sob = R.int(0, 2), r0 = Object.keys(a)[0];
          const antes = {}, despues = {};
          Object.keys(a).forEach(id => { antes[id] = a[id] * k + (id === r0 && Object.keys(a).length > 1 ? sob : 0); });
          Object.keys(d).forEach(id => { despues[id] = d[id] * k; });
          if (sob && Object.keys(a).length > 1) despues[r0] = sob;
          return opc(R, { q: 'El diagrama muestra un sistema antes y después de un proceso. ¿Qué tipo de cambio representa?',
            ok: 'Cambio químico: los átomos se reorganizaron y formaron moléculas nuevas; ningún átomo apareció ni desapareció',
            wr: [{ t: 'Cambio físico: solo cambió la distancia entre las partículas', mis: null }, { t: 'Cambio químico: algunos átomos desaparecieron durante el proceso', mis: 'm-masa-desaparece' },
              { t: 'Cambio físico: los átomos son los mismos, así que no hay sustancia nueva', mis: null }, { t: 'Cambio químico: aparecieron átomos nuevos para formar los productos', mis: 'm-masa-desaparece' }],
            fig: { kind: 'reaccionParticulas', rx, antes, despues }, rx,
            sol: { qsol: true, idea: 'Las partículas de después son distintas de las de antes: hay sustancias nuevas. Los átomos se conservan.', ecuacion: rx, res: T('Cambio químico') },
            h: H('compara las partículas de antes y de después.', '¿hay moléculas que antes no existían?', 'si hay partículas nuevas, el cambio es químico; los átomos se cuentan igual.'),
            key: 'ad|q|' + rx + '|' + k + '|' + sob }, 'grafica');
        }
        const FC = [['H2O', 's', 'l', 'la fusión del hielo'], ['H2O', 'l', 'g', 'la ebullición del agua'], ['H2O', 'g', 'l', 'la condensación del vapor de agua'], ['CO2', 's', 'g', 'la sublimación del hielo seco'],
          ['I2', 's', 'g', 'la sublimación del yodo'], ['Br2', 'l', 'g', 'la evaporación del bromo'], ['N2', 'l', 'g', 'la ebullición del nitrógeno líquido'], ['NaCl', 's', 'ac', 'la disolución de sal en agua']];
        const [sp, e1, e2, nom] = pk(R, FC), n = R.int(5, 9);
        const cajas = sp === 'NaCl' ? [{ titulo: 'Antes', estado: 's', especies: [{ id: 'Na^+', n }, { id: 'Cl^-', n }] }, { titulo: 'Después (no se dibuja el agua)', estado: 'ac', especies: [{ id: 'Na^+', n }, { id: 'Cl^-', n }] }]
          : [{ titulo: 'Antes', estado: e1, especies: [{ id: sp, n: e1 === 's' ? n + 4 : n }] }, { titulo: 'Después', estado: e2, especies: [{ id: sp, n: e1 === 's' ? n + 4 : n }] }];
        const dis = sp === 'NaCl';
        return opc(R, { q: 'El diagrama muestra ' + nom + ', antes y después. ¿Qué tipo de cambio representa?',
          ok: 'Cambio físico: las partículas son las mismas antes y después; solo cambiaron su orden y su distancia',
          wr: [{ t: 'Cambio químico: se formaron sustancias nuevas', mis: dis ? 'm-disolver-quimico' : 'u1-estado-cambia' },
            { t: dis ? 'Cambio químico: la sal desapareció al disolverse' : 'Cambio químico: las moléculas se rompieron en sus átomos', mis: dis ? 'u1-soluto-desaparece' : 'm-hervir-rompe-enlaces' },
            { t: 'Cambio físico: las partículas se hicieron más grandes al separarse', mis: 'm-particulas-crecen' },
            { t: 'Cambio químico: cambió el estado, así que cambió la sustancia', mis: 'u1-estado-cambia' }],
          fig: { kind: 'particulas', cajas },
          sol: 'Antes y después hay las mismas partículas (' + (dis ? F('Na^+') + ' y ' + F('Cl^-') : F(sp)) + ') y en el mismo número: solo cambió cómo están ordenadas y qué tan separadas están. ' + (dis ? '$\\ce{NaCl(s) -> Na+(ac) + Cl-(ac)}$ es un cambio físico: evaporando el agua se recupera la sal.' : 'Es un cambio de estado, un cambio físico.'),
          h: H('compara las partículas de antes y de después.', '¿son las mismas partículas, o hay moléculas nuevas?', 'si solo cambian el orden y la distancia, el cambio es físico.'),
          key: 'ad|f|' + sp + '|' + e1 + e2 + '|' + n }, 'grafica');
      } },
      // 6 · d2 · propiedades (concepto)
      { d: 2, kind: 'concepto', tipo: 'Propiedades físicas, químicas, intensivas y extensivas (dos niveles)', gen: R => {
        const sus = pk(R, ['el cobre', 'el etanol', 'el hierro', 'el azufre', 'el agua', 'el magnesio', 'el aluminio']), modo = pk(R, ['ext', 'int', 'qui', 'fis']);
        const PS = propsDe(sus);
        const fis = PS.int.concat(PS.ext);
        let ok, wr, why, mis;
        if (modo === 'ext') { ok = pk(R, PS.ext); wr = K.pickN(R, PS.int, 5); mis = 'u1-intensiva-extensiva'; why = ['Depende de cuánta muestra se tome: el doble de muestra tiene el doble de ' + ok.replace(/^la |^el /, '') + '.', [['No depende de la cantidad de muestra, por eso sirve para identificar la sustancia.', 'u1-intensiva-extensiva'], ['Se mide sin cambiar la sustancia, así que es extensiva.', 'u1-fisica-quimica-prop'], ['Toda propiedad que se mide con un instrumento es extensiva.', 'u1-intensiva-extensiva']]]; }
        else if (modo === 'int') { ok = pk(R, PS.int); wr = K.pickN(R, PS.ext, 5); mis = 'u1-intensiva-extensiva'; why = ['No depende de la cantidad de muestra: una gota y un litro tienen el mismo valor.', [['Depende del tamaño de la muestra.', 'u1-intensiva-extensiva'], ['Solo se puede medir cambiando la sustancia.', 'u1-fisica-quimica-prop'], ['Es intensiva porque se mide con mucha precisión.', null]]]; }
        else if (modo === 'qui') { ok = pk(R, PS.qui); wr = K.pickN(R, fis, 5); mis = 'u1-fisica-quimica-prop'; why = ['Solo se observa cuando la sustancia se transforma en otras (cambio químico).', [['Se puede medir sin cambiar la sustancia.', 'u1-fisica-quimica-prop'], ['Toda propiedad que se mide en el laboratorio es química.', 'u1-fisica-quimica-prop'], ['Es química porque depende de la cantidad de muestra.', 'u1-intensiva-extensiva']]]; }
        else { ok = pk(R, fis); wr = K.pickN(R, PS.qui, 5); mis = 'u1-fisica-quimica-prop'; why = ['Se mide u observa sin que la sustancia se transforme en otra.', [['Para medirla hay que provocar una reacción.', 'u1-fisica-quimica-prop'], ['Es física porque depende de la cantidad de muestra.', 'u1-intensiva-extensiva'], ['Las propiedades físicas son las que cambian con el tiempo.', null]]]; }
        const NOM = { ext: 'una propiedad extensiva', int: 'una propiedad intensiva', qui: 'una propiedad química', fis: 'una propiedad física' };
        const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
        return tt(R, { q: '¿Cuál de las siguientes es ' + NOM[modo] + ' ' + sus.replace(/^el /, 'del ').replace(/^la /, 'de la ') + '?', ok: cap(ok), wr: wr.map(x => ({ t: cap(x), mis })),
          why: { ok: why[0], wr: why[1].map(x => ({ t: x[0], mis: x[1] })) },
          sol: cap(ok) + ' es ' + NOM[modo] + ': ' + why[0].charAt(0).toLowerCase() + why[0].slice(1),
          h: H('intensiva/extensiva: ¿depende de la cantidad? Física/química: ¿hay que transformar la sustancia?', 'imagina que duplicas la muestra o que la sustancia reacciona.', 'la masa y el volumen son extensivas; la densidad y la temperatura, intensivas.'),
          key: 'pp|' + modo + '|' + sus + '|' + ok + '|' + wr.map(x => x.slice(3, 7)).join(',') });
      } },
      // 7 · d2 · contar en un diagrama de partículas (gráfica, ans)
      { d: 2, kind: 'grafica', tipo: 'Contar sustancias, moléculas y átomos en un diagrama', gen: R => {
        const pool = ['H2O', 'CO2', 'O2', 'N2', 'He', 'CH4', 'NH3', 'H2', 'Ar', 'CO'], ks = K.pickN(R, pool, R.int(2, 3));
        const esp = ks.map(id => ({ id, n: R.int(2, 5) }));
        const nat = id => Object.values(Q.parse(id).comp).reduce((a, b) => a + b, 0);
        const part = esp.reduce((s, e) => s + e.n, 0), atom = esp.reduce((s, e) => s + e.n * nat(e.id), 0);
        const els = []; esp.forEach(e => Object.keys(Q.parse(e.id).comp).forEach(x => { if (els.indexOf(x) < 0) els.push(x); }));
        const elX = pk(R, els), nX = esp.reduce((s, e) => s + e.n * (Q.parse(e.id).comp[elX] || 0), 0);
        const modo = pk(R, ['sust', 'part', 'atom', 'elX', 'elem']);
        const Pq = { sust: '¿Cuántas sustancias distintas hay?', part: '¿Cuántas partículas (moléculas y átomos sueltos) hay en total?', atom: '¿Cuántos átomos hay en total?', elX: '¿Cuántos átomos de ' + nomEl(elX) + ' hay en total?', elem: '¿Cuántos elementos distintos hay?' }[modo];
        const V = { sust: ks.length, part, atom, elX: nX, elem: els.length };
        const ans = V[modo];
        const dis = { sust: [{ v: els.length, mis: 'u1-compuesto-mezcla' }, { v: part, mis: 'e-atomos-vs-moleculas' }], part: [{ v: atom, mis: 'e-atomos-vs-moleculas' }, { v: ks.length, mis: null }],
          atom: [{ v: part, mis: 'e-atomos-vs-moleculas' }, { v: els.length, mis: null }], elX: [{ v: esp.reduce((s, e) => s + (Q.parse(e.id).comp[elX] ? e.n : 0), 0), mis: 'e-atomos-vs-moleculas' }, { v: atom, mis: null }],
          elem: [{ v: ks.length, mis: 'u1-compuesto-mezcla' }, { v: atom, mis: null }] }[modo];
        return num(R, { q: 'Observa el recuadro. ' + Pq, ans, u: '', ent: true, dis, fmt: v => nf(v), kind: 'grafica',
          fig: { kind: 'particulas', cajas: [{ titulo: 'Mezcla', estado: 'g', especies: esp }] },
          sol: { qsol: true, piden: Pq.replace(/^¿|\?$/g, ''), idea: 'Una sustancia es una clase de partícula; una molécula es un grupo de átomos unidos; un elemento es una clase de átomo.',
            pasos: [esp.map(e => e.n + '\\ ' + T('partículas de') + '\\ \\ce{' + e.id + '}\\ (' + nat(e.id) + '\\ ' + T('átomo' + (nat(e.id) > 1 ? 's' : '') + ' cada una') + ')')
              .concat([T('sustancias: ') + ks.length + ',\\ ' + T('partículas: ') + part + ',\\ ' + T('átomos: ') + atom + ',\\ ' + T('elementos: ') + els.length])],
            res: T(Pq.replace(/^¿Cuánt[oa]s /, '').replace(/ hay.*$/, '')) + ' = ' + ans },
          key: 'cn|' + modo + '|' + elX + '|' + esp.map(e => e.id + e.n).join('+') });
      } },
      // 8 · d2 · método de separación (concepto)
      { d: 2, kind: 'concepto', tipo: 'Métodos de separación de mezclas (dos niveles)', gen: R => {
        const [mz, met, por] = pk(R, SEP);
        const wr = K.pickN(R, METODOS.filter(m => m !== met && !(met === 'Destilación' && m === 'Destilación fraccionada') && !(met === 'Destilación fraccionada' && m === 'Destilación')), 5)
          .map(m => ({ t: m, mis: m === 'Electrólisis' ? 'u1-separacion-quimica' : null }));
        return tt(R, { q: '¿Qué método conviene para separar ' + mz + '?', ok: met, wr,
          why: { ok: por, wr: [{ t: 'Hay que romper los enlaces que unen a los componentes de la mezcla.', mis: 'u1-separacion-quimica' }, { t: 'Se separan porque uno de los componentes reacciona con el aire.', mis: 'u1-separacion-quimica' },
            { t: 'Cualquier método sirve, porque todas las mezclas se separan igual.', mis: null }] },
          sol: met + ': ' + por + ' Es un proceso físico: los componentes no cambian.',
          h: H('separar una mezcla es un proceso físico.', 'busca en qué propiedad se diferencian los componentes.', 'el método aprovecha esa diferencia (tamaño, ebullición, densidad, magnetismo…).'),
          key: 'sp|' + mz.slice(0, 12) + '|' + wr.map(w => w.t.slice(0, 4)).join(',') });
      } },
      // 9 · d1 · conservación de la masa al disolver (ans)
      { d: 1, kind: 'problema', tipo: 'Masa de una disolución', gen: R => {
        const sol = pk(R, ['sal', 'azúcar', 'bicarbonato de sodio', 'sulfato de cobre']), m1 = pk(R, [10, 12, 15, 20, 25, 30, 40, 50]), m2 = pk(R, [50, 80, 100, 150, 200, 250]);
        const ans = m1 + m2;
        return num(R, { q: 'Se disuelven por completo $' + m1 + '\\ \\mathrm{g}$ de ' + sol + ' en $' + m2 + '\\ \\mathrm{g}$ de agua. ¿Qué masa tiene la disolución?', ans, u: 'g',
          dis: [{ v: m2, mis: 'u1-soluto-desaparece' }, { v: m2 - m1, mis: 'u1-soluto-desaparece' }, { v: m1, mis: null }, { v: m1 * m2 / 10, mis: null }],
          sol: { qsol: true, datos: ['m_{\\text{soluto}} = ' + m1 + '\\ \\mathrm{g}', 'm_{\\text{agua}} = ' + m2 + '\\ \\mathrm{g}'], piden: 'La masa de la disolución.', idea: 'Disolver es un cambio físico: el soluto no desaparece, sus partículas se reparten entre las del agua. La masa se conserva.',
            pasos: [['m_{\\text{disolución}} = m_{\\text{soluto}} + m_{\\text{agua}} = ' + m1 + ' + ' + m2 + ' = ' + ans + '\\ \\mathrm{g}']], res: ans + '\\ \\mathrm{g}', verif: 'Si se evapora el agua, quedan de nuevo $' + m1 + '\\ \\mathrm{g}$ de ' + sol + '. ✓' },
          key: 'md|' + sol + '|' + m1 + '|' + m2 });
      } },
      // 10 · d3 · conservación de la masa en un cambio químico (pasos, ans)
      { d: 3, kind: 'pasos', tipo: 'Conservación de la masa en una reacción', gen: R => {
        const k = pk(R, [0.25, 0.5, 1, 1.5, 2, 2.5, 3]), cs = pk(R, ['mg', 'caco3', 'h2o2', 'c', 'nahco3']);
        const g = x => Q.clean(x * k);
        let q, ans, dis, rx, pasos, datos;
        if (cs === 'mg') { rx = 'mg-o2'; q = 'En un recipiente cerrado, $' + nf(g(24)) + '\\ \\mathrm{g}$ de magnesio reaccionan con $' + nf(g(16)) + '\\ \\mathrm{g}$ de oxígeno y no sobra ninguno de los dos. ¿Qué masa de óxido de magnesio se forma?';
          ans = g(40); dis = [{ v: g(24), mis: 'u1-gas-no-pesa' }, { v: g(8), mis: 'm-masa-desaparece' }, { v: g(16), mis: null }, { v: g(20), mis: null }]; datos = ['m(\\ce{Mg}) = ' + nf(g(24)) + '\\ \\mathrm{g}', 'm(\\ce{O2}) = ' + nf(g(16)) + '\\ \\mathrm{g}'];
          pasos = [['m(\\ce{MgO}) = m(\\ce{Mg}) + m(\\ce{O2}) = ' + nf(g(24)) + ' + ' + nf(g(16)) + ' = ' + nf(ans) + '\\ \\mathrm{g}']]; }
        else if (cs === 'c') { rx = 'c-o2'; q = 'En un recipiente cerrado arden $' + nf(g(12)) + '\\ \\mathrm{g}$ de carbono con $' + nf(g(32)) + '\\ \\mathrm{g}$ de oxígeno, sin que sobre nada. ¿Qué masa de dióxido de carbono se forma?';
          ans = g(44); dis = [{ v: g(12), mis: 'u1-gas-no-pesa' }, { v: g(20), mis: 'm-masa-desaparece' }, { v: g(32), mis: null }, { v: g(22), mis: null }]; datos = ['m(\\ce{C}) = ' + nf(g(12)) + '\\ \\mathrm{g}', 'm(\\ce{O2}) = ' + nf(g(32)) + '\\ \\mathrm{g}'];
          pasos = [['m(\\ce{CO2}) = ' + nf(g(12)) + ' + ' + nf(g(32)) + ' = ' + nf(ans) + '\\ \\mathrm{g}']]; }
        else if (cs === 'caco3') { rx = 'caco3-d'; q = 'Se calientan $' + nf(g(100)) + '\\ \\mathrm{g}$ de carbonato de calcio en un crisol abierto hasta que se descompone por completo; en el crisol quedan $' + nf(g(56)) + '\\ \\mathrm{g}$ de óxido de calcio. ¿Qué masa de dióxido de carbono escapó?';
          ans = g(44); dis = [{ v: g(56), mis: null }, { v: g(156), mis: null }, { v: g(100), mis: 'u1-gas-no-pesa' }, { v: g(22), mis: null }]; datos = ['m(\\ce{CaCO3}) = ' + nf(g(100)) + '\\ \\mathrm{g}', 'm(\\ce{CaO}) = ' + nf(g(56)) + '\\ \\mathrm{g}'];
          pasos = [['m(\\ce{CO2}) = m(\\ce{CaCO3}) - m(\\ce{CaO}) = ' + nf(g(100)) + ' - ' + nf(g(56)) + ' = ' + nf(ans) + '\\ \\mathrm{g}']]; }
        else if (cs === 'h2o2') { rx = 'h2o2-d'; q = 'Una muestra de $' + nf(g(68)) + '\\ \\mathrm{g}$ de peróxido de hidrógeno puro se descompone por completo en un recipiente abierto; quedan $' + nf(g(36)) + '\\ \\mathrm{g}$ de agua. ¿Qué masa de oxígeno se liberó?';
          ans = g(32); dis = [{ v: g(36), mis: null }, { v: g(104), mis: null }, { v: g(68), mis: 'u1-gas-no-pesa' }, { v: g(16), mis: 'e-o-vs-o2' }]; datos = ['m(\\ce{H2O2}) = ' + nf(g(68)) + '\\ \\mathrm{g}', 'm(\\ce{H2O}) = ' + nf(g(36)) + '\\ \\mathrm{g}'];
          pasos = [['m(\\ce{O2}) = ' + nf(g(68)) + ' - ' + nf(g(36)) + ' = ' + nf(ans) + '\\ \\mathrm{g}']]; }
        else { rx = 'nahco3-d'; q = 'Se calientan $' + nf(g(168)) + '\\ \\mathrm{g}$ de bicarbonato de sodio hasta su descomposición completa; queda un sólido de $' + nf(g(106)) + '\\ \\mathrm{g}$ de carbonato de sodio. ¿Qué masa total de gases (vapor de agua y dióxido de carbono) se desprendió?';
          ans = g(62); dis = [{ v: g(44), mis: null }, { v: g(106), mis: null }, { v: g(274), mis: null }, { v: g(168), mis: 'u1-gas-no-pesa' }, { v: g(18), mis: null }]; datos = ['m(\\ce{NaHCO3}) = ' + nf(g(168)) + '\\ \\mathrm{g}', 'm(\\ce{Na2CO3}) = ' + nf(g(106)) + '\\ \\mathrm{g}'];
          pasos = [['m_{\\text{gases}} = ' + nf(g(168)) + ' - ' + nf(g(106)) + ' = ' + nf(ans) + '\\ \\mathrm{g}']]; }
        return num(R, { q, ans, u: 'g', dis, rx,
          sol: { qsol: true, datos, piden: 'La masa que falta en el balance.', ecuacion: rx, idea: 'Conservación de la masa: la masa de los reactivos es igual a la de los productos, incluidos los gases.', pasos, res: nf(ans) + '\\ \\mathrm{g}',
            verif: 'La masa total antes es igual a la masa total después (contando los gases). ✓' },
          key: 'cm|' + cs + '|' + k });
      } },
      // 11 · d3 · dos recuadros (gráfica)
      { d: 3, kind: 'grafica', tipo: 'Comparar dos diagramas de partículas', gen: R => {
        const [a, b] = K.pickN(R, Object.keys(CLS), 2), ca = caja(R, a), cb = caja(R, b);
        const fr = (x, y) => 'A es ' + CLSm[x] + ' y B es ' + CLSm[y];
        const otras = Object.keys(CLS);
        const wr = [{ t: fr(b, a), mis: misClase(a, b, ca) || misClase(b, a, cb) }];
        otras.filter(k => k !== a).forEach(k => wr.push({ t: fr(k, b), mis: misClase(a, k, ca) }));
        otras.filter(k => k !== b).forEach(k => wr.push({ t: fr(a, k), mis: misClase(b, k, cb) }));
        return opc(R, { q: 'Observa los recuadros A y B. ¿Qué afirmación es correcta?', ok: fr(a, b), wr: shuf(R, wr),
          fig: { kind: 'particulas', cajas: [Object.assign({ titulo: 'A' }, ca), Object.assign({ titulo: 'B' }, cb)] },
          sol: 'En A: ' + ca.especies.map(e => F(e.id)).join(' y ') + ', así que A es ' + CLSm[a] + '. En B: ' + cb.especies.map(e => F(e.id)).join(' y ') + ', así que B es ' + CLSm[b] + '.',
          h: H('analiza cada recuadro por separado.', 'cuenta las clases de partículas y mira si cada una tiene átomos iguales o distintos.', 'una molécula de átomos iguales es un elemento.'),
          key: 'ab|' + cajaKey(ca) + '|' + cajaKey(cb) }, 'grafica');
      } },
      // 12 · d3 · el aire y otras mezclas de gases (concepto)
      { d: 3, kind: 'concepto', tipo: 'El aire es una mezcla (dos niveles)', gen: R => {
        const GAS = [['aire seco', [['N2', 8], ['O2', 2], ['Ar', 1]], 'una mezcla homogénea de elementos'], ['aire con un poco de dióxido de carbono', [['N2', 7], ['O2', 2], ['Ar', 1], ['CO2', 1]], 'una mezcla homogénea de elementos y un compuesto'],
          ['el gas de un tanque de buceo de helio y oxígeno', [['He', 6], ['O2', 2]], 'una mezcla homogénea de elementos'], ['el gas natural (metano y etano)', [['CH4', 7], ['C2H6', 2]], 'una mezcla homogénea de compuestos']];
        const [nom, esp0, cls] = pk(R, GAS), esp = esp0.map(e => ({ id: e[0], n: e[1] + R.int(-1, 1) || 1 }));
        const modo = R.int(0, 1);
        const c = { titulo: nom.charAt(0).toUpperCase() + nom.slice(1), estado: 'g', especies: esp };
        const okT = modo ? 'Que es una mezcla: sus componentes se separan por un proceso físico' : 'Es ' + cls;
        const wr = modo ? [{ t: 'Que es un compuesto que se descompone al enfriarse', mis: 'm-aire-compuesto' }, { t: 'Que al enfriarse se rompieron los enlaces entre sus componentes', mis: 'm-aire-compuesto' },
          { t: 'Que es un elemento con varias formas', mis: null }, { t: 'Que se produjo una reacción química al licuarlo', mis: 'u1-separacion-quimica' }]
          : [{ t: 'Es un compuesto de composición fija', mis: 'm-aire-compuesto' }, { t: 'Es una sustancia pura, porque se ve uniforme', mis: 'm-aire-compuesto' }, { t: 'Es una mezcla heterogénea, porque tiene varios gases', mis: null },
            { t: 'Es un elemento, porque está formado por moléculas', mis: 'u1-molecula-elemento' }, { t: 'Es un compuesto, porque sus moléculas están unidas entre sí', mis: 'u1-mezcla-compuesto' }];
        return tt(R, { q: modo ? 'El recuadro representa ' + nom + '. Si se enfría hasta licuarlo, sus componentes pueden separarse por destilación fraccionada. ¿Qué indica eso?' : 'El recuadro representa ' + nom + '. ¿Cómo se clasifica?',
          ok: okT, wr, fig: { kind: 'particulas', cajas: [c] },
          why: { ok: 'Sus componentes no están unidos químicamente: cada molécula conserva sus propiedades y la proporción puede variar.',
            wr: [{ t: 'Su composición es siempre la misma, como la de un compuesto.', mis: 'm-aire-compuesto' }, { t: 'Las moléculas de los distintos gases están enlazadas formando una sola sustancia.', mis: 'm-aire-compuesto' },
              { t: 'Una mezcla de gases siempre es heterogénea.', mis: null }] },
          sol: 'En el recuadro hay ' + esp.length + ' clases de partículas sin enlazar entre sí (' + esp.map(e => F(e.id)).join(', ') + '): es ' + cls + '. Por eso sus componentes se separan con procesos físicos.',
          h: H('cuenta las clases de partículas y mira si están unidas entre sí.', '¿hay alguna molécula que contenga átomos de dos gases distintos?', 'si no hay enlaces entre componentes, es una mezcla.'),
          key: 'ai|' + nom.slice(0, 10) + '|' + modo + '|' + esp.map(e => e.n).join(',') });
      } },
      // 13 · d3 · al calentar, ¿qué pasa con las partículas? (concepto)
      { d: 3, kind: 'concepto', tipo: 'Calentar sin que las partículas crezcan (dos niveles)', gen: R => {
        const CX = [['el mercurio de un termómetro sube al calentarse', 'Hg', 'l'], ['un globo inflado se agranda al dejarlo al sol', 'N2', 'g'], ['un riel de hierro se alarga en un día caluroso', 'Fe', 's'],
          ['el aire de una jeringa sellada empuja el émbolo al calentarse', 'O2', 'g'], ['el alcohol de un termómetro sube al calentarse', 'C2H5OH', 'l'], ['una tapa de metal se afloja al calentarla bajo el chorro de agua caliente', 'Cu', 's']];
        const [cx, sp, est] = pk(R, CX), t1 = 5 * R.int(2, 6), t2 = t1 + 5 * R.int(3, 8), n = est === 's' ? 12 : est === 'l' ? (sp === 'C2H5OH' ? 6 : 9) : 6;
        return tt(R, { q: 'Entre $' + t1 + '\\ ^{\\circ}\\mathrm{C}$ y $' + t2 + '\\ ^{\\circ}\\mathrm{C}$, ' + cx + '. ¿Qué ocurre con sus partículas?',
          ok: 'Se mueven más rápido y aumenta la distancia media entre ellas; su tamaño no cambia',
          wr: [{ t: 'Cada partícula se hace más grande', mis: 'm-particulas-crecen' }, { t: 'Aparecen más partículas', mis: 'u1-mas-particulas' },
            { t: 'Las partículas se rompen en átomos más pequeños', mis: 'm-hervir-rompe-enlaces' }, { t: 'Las partículas se quedan quietas y se separan por el calor', mis: 'u1-solido-quieto' }],
          fig: { kind: 'particulas', cajas: [{ titulo: t1 + ' °C', estado: est, especies: [{ id: sp, n }] }, { titulo: t2 + ' °C', estado: est, especies: [{ id: sp, n }] }] },
          why: { ok: 'La temperatura mide qué tan rápido se mueven las partículas; al calentar chocan con más fuerza y se separan más, pero siguen siendo las mismas.',
            wr: [{ t: 'El calor se acumula dentro de cada partícula y la infla.', mis: 'm-particulas-crecen' }, { t: 'El calor es una sustancia que se agrega a la muestra y la hace crecer.', mis: 'u1-mas-particulas' },
              { t: 'Al calentar se forma una sustancia nueva que ocupa más espacio.', mis: 'u1-estado-cambia' }] },
          sol: 'Las partículas (' + F(sp) + ') son las mismas y del mismo tamaño a ambas temperaturas; al calentarse se mueven más rápido y la distancia media entre ellas aumenta, por eso la muestra se dilata.',
          h: H('la temperatura está relacionada con el movimiento de las partículas.', '¿cambian el número o el tamaño de las partículas?', 'la dilatación se debe a que aumenta el espacio entre partículas.'),
          key: 'ca|' + sp + '|' + t1 + '|' + t2 });
      } },
      // 14 · d3 · separar una mezcla de tres componentes (pasos)
      { d: 3, kind: 'pasos', tipo: 'Separar una mezcla en varios pasos', gen: R => {
        const MZ = [
          { m: 'arena, sal y limaduras de hierro', ok: 'Pasar un imán, disolver el resto en agua, filtrar la arena y evaporar el agua para recuperar la sal', filtro: 'La arena', evap: 'La sal', agua: 'Para disolver la sal y separarla de la arena, que no se disuelve',
            wr: ['Disolver todo en agua y evaporar: así se separan los tres componentes', 'Filtrar la mezcla seca, pasar un imán y destilar la arena', 'Calentar hasta que reaccionen y luego destilar el producto', 'Evaporar primero, luego filtrar y al final pasar un imán por el agua', 'Pasar un imán y luego decantar la arena y la sal sin agua'] },
          { m: 'arena y sal', ok: 'Disolver en agua, filtrar la arena y evaporar el agua para recuperar la sal', filtro: 'La arena', evap: 'La sal', agua: 'Para disolver la sal y separarla de la arena, que no se disuelve',
            wr: ['Filtrar la mezcla seca y luego evaporar', 'Evaporar el agua primero y luego filtrar', 'Pasar un imán para retirar la sal', 'Calentar hasta que la sal reaccione con la arena', 'Destilar la mezcla seca'] },
          { m: 'arena, agua y etanol', ok: 'Filtrar la arena y luego destilar el líquido: primero se evapora el etanol', filtro: 'La arena', evap: 'El etanol (sale primero al destilar)', agua: 'No hace falta agregar agua: ya hay un líquido',
            wr: ['Destilar primero con la arena y luego filtrar el vapor', 'Decantar el etanol del agua y luego evaporar', 'Pasar un imán y luego filtrar', 'Calentar hasta que el etanol reaccione con el agua', 'Filtrar el etanol del agua con papel de filtro'] },
          { m: 'azufre en polvo, sal y limaduras de hierro', ok: 'Pasar un imán, disolver el resto en agua, filtrar el azufre y evaporar el agua para recuperar la sal', filtro: 'El azufre', evap: 'La sal', agua: 'Para disolver la sal y separarla del azufre, que no se disuelve',
            wr: ['Calentar hasta que el hierro y el azufre reaccionen, y luego filtrar', 'Disolver todo en agua y pasar un imán por la disolución', 'Filtrar la mezcla seca y destilar el azufre', 'Evaporar, filtrar y al final pasar un imán por el agua', 'Pasar un imán y decantar el azufre de la sal sin agua'] }];
        const mz = pk(R, MZ), ask = pk(R, ['ok', 'ok', 'filtro', 'evap']);
        const misW = t => (/reaccion/.test(t) ? 'u1-separacion-quimica' : null);
        if (ask === 'ok') return opc(R, { q: 'Se tiene una mezcla de ' + mz.m + '. ¿Qué secuencia permite separar sus componentes?', ok: mz.ok, wr: mz.wr.map(t => ({ t, mis: misW(t) })),
          sol: 'Cada paso aprovecha una propiedad física: ' + mz.ok.toLowerCase() + '. Ningún paso es una reacción química.', h: H('cada paso aprovecha una diferencia de propiedades físicas.', 'piensa qué componente se puede retirar primero sin afectar a los otros.', 'el orden importa: no se puede filtrar algo que todavía no se ha disuelto.'),
          key: 'ss|' + mz.m.slice(0, 10) + '|ok|' + mz.wr.map((t, i) => i).join('') + R.int(0, 9) }, 'pasos');
        const comp = ['La arena', 'La sal', 'El azufre', 'El hierro', 'El etanol (sale primero al destilar)', 'El agua'];
        const okA = mz[ask];
        return opc(R, { q: 'Se separa una mezcla de ' + mz.m + ' así: ' + mz.ok.charAt(0).toLowerCase() + mz.ok.slice(1) + '. ' + (ask === 'filtro' ? '¿Qué queda en el papel de filtro?' : '¿Qué se recupera al final por evaporación o destilación?'),
          ok: okA, wr: comp.filter(c => c !== okA).map(t => ({ t, mis: null })).concat([{ t: 'Un compuesto nuevo formado al mezclar', mis: 'u1-separacion-quimica' }]),
          sol: (ask === 'filtro' ? 'En el filtro queda el sólido que no se disolvió: ' : 'Lo que se recupera al evaporar o destilar es ') + okA.toLowerCase() + '.',
          h: H('cada método separa un componente según una propiedad.', 'filtrar retiene lo que no se disuelve; evaporar deja lo disuelto.', 'sigue la secuencia paso a paso.'),
          key: 'ss|' + mz.m.slice(0, 10) + '|' + ask + '|' + R.int(0, 9) }, 'pasos');
      } },
      // 15 · d2 · disolver o reaccionar con agua (concepto)
      { d: 2, kind: 'concepto', tipo: 'Disolver es un cambio físico (dos niveles)', gen: R => {
        const SOL = [['sal de mesa', 'NaCl', [['Na^+', 1], ['Cl^-', 1]]], ['cloruro de potasio', 'KCl', [['K^+', 1], ['Cl^-', 1]]], ['nitrato de potasio', 'KNO3', [['K^+', 1], ['NO3^-', 1]]], ['glucosa', 'C6H12O6', [['C6H12O6', 1]]],
          ['sulfato de cobre', 'CuSO4', [['Cu^2+', 1], ['SO4^2-', 1]]], ['cloruro de calcio', 'CaCl2', [['Ca^2+', 1], ['Cl^-', 2]]], ['nitrato de sodio', 'NaNO3', [['Na^+', 1], ['NO3^-', 1]]], ['bromuro de potasio', 'KBr', [['K^+', 1], ['Br^-', 1]]], ['yoduro de sodio', 'NaI', [['Na^+', 1], ['I^-', 1]]]];
        const reac = R.int(0, 4) === 0;
        if (reac) {
          const k = R.int(1, 3);
          return tt(R, { q: 'Un trocito de sodio metálico se deja caer en agua: burbujea y se forma una disolución básica. El diagrama muestra las partículas antes y después. ¿Qué tipo de cambio es?',
            ok: 'Químico: se forman sustancias nuevas, hidróxido de sodio e hidrógeno gaseoso',
            wr: [{ t: 'Físico: el sodio solo se disuelve, como la sal', mis: null }, { t: 'Físico: las burbujas son vapor de agua por el calor', mis: null }, { t: 'Químico: el sodio desaparece y su masa se pierde', mis: 'm-masa-desaparece' }, { t: 'Físico: el sodio se derrite y se mezcla con el agua', mis: 'u1-estado-cambia' }],
            fig: { kind: 'reaccionParticulas', rx: 'na-h2o', antes: { Na: 2 * k, H2O: 2 * k }, despues: { NaOH: 2 * k, H2: k } }, rx: 'na-h2o',
            why: { ok: 'Aparecen partículas que antes no existían ($\\ce{NaOH}$ y $\\ce{H2}$): los átomos se reorganizaron.', wr: [{ t: 'Toda sustancia que se mete en agua solo se disuelve.', mis: 'm-disolver-quimico' }, { t: 'Si no se ve un sólido al final, el cambio es físico.', mis: null }, { t: 'Las burbujas siempre indican ebullición.', mis: 'm-hervir-rompe-enlaces' }] },
            sol: '$\\ce{2Na(s) + 2H2O(l) -> 2NaOH(ac) + H2(g)}$: se forman sustancias nuevas, es un cambio químico. Compáralo con disolver sal, donde las partículas no cambian.',
            h: H('busca si aparecen partículas nuevas.', 'compara las partículas de antes y de después.', 'si hay moléculas nuevas, el cambio es químico.'),
            key: 'dq|na|' + k });
        }
        const [nom, id, io] = pk(R, SOL), n = io.length > 1 ? R.int(2, 6) : R.int(2, 4);
        const ant = io.map(x => ({ id: x[0], n: n * x[1] }));
        return tt(R, { q: 'Se disuelve ' + nom + ' (' + F(id) + ') en agua. El diagrama muestra el soluto antes y después (no se dibuja el agua). ¿Qué tipo de cambio es?',
          ok: 'Físico: se forma una mezcla homogénea y el soluto se recupera al evaporar el agua',
          wr: [{ t: 'Químico: el soluto desaparece y se forma una sustancia nueva', mis: 'm-disolver-quimico' }, { t: io.length > 1 ? 'Químico: los iones se separan, así que cambia la sustancia' : 'Químico: las moléculas se rompen en átomos al disolverse', mis: 'm-disolver-quimico' },
            { t: 'Físico: las partículas del soluto se encogen hasta desaparecer', mis: 'u1-soluto-desaparece' }, { t: 'Químico: la masa del soluto se pierde en el agua', mis: 'u1-soluto-desaparece' }],
          fig: { kind: 'particulas', cajas: [{ titulo: 'Antes', estado: 's', especies: ant }, { titulo: 'Después (en agua)', estado: 'ac', especies: ant }] },
          why: { ok: 'Las partículas del soluto siguen siendo las mismas: solo se separan y se reparten entre las moléculas de agua.',
            wr: [{ t: 'Si el soluto deja de verse, es que se transformó en otra sustancia.', mis: 'm-disolver-quimico' }, { t: 'Al disolverse el soluto deja de tener masa.', mis: 'u1-soluto-desaparece' }, { t: 'Toda mezcla con agua produce una reacción química.', mis: 'm-disolver-quimico' }] },
          sol: (io.length > 1 ? '$\\ce{' + id + '(s) -> ' + io.map(x => (x[1] > 1 ? x[1] + ' ' : '') + x[0].replace(/\^(.*)$/, '^{$1}') + '(ac)').join(' + ') + '}$: son las mismas partículas que formaban el sólido.' : 'Las moléculas de ' + F(id) + ' quedan enteras, rodeadas de agua.') + ' Es un cambio físico; evaporando el agua se recupera el soluto.',
          h: H('compara las partículas del soluto antes y después.', '¿hay partículas nuevas o son las mismas, más separadas?', 'disolver forma una mezcla homogénea: es un cambio físico.'),
          key: 'dq|' + id + '|' + n });
      } },
      // 16 · d3 · composición de una mezcla separada (pasos, ans)
      { d: 3, kind: 'pasos', tipo: 'Porcentaje de un componente tras separar una mezcla', micro: 'mc-regla3', gen: R => {
        const M = pk(R, [20, 25, 40, 50, 80, 100, 200, 250]), p = pk(R, [10, 15, 20, 25, 30, 40, 60, 75, 80]), sal = Q.clean(M * p / 100), arena = Q.clean(M - sal);
        if (decs(sal) > 1) return null;
        const pideSal = R.int(0, 1), ans = pideSal ? p : 100 - p;
        return num(R, { q: 'Una mezcla de arena y sal tiene una masa de $' + M + '\\ \\mathrm{g}$. Se disuelve en agua, se filtra, y la arena seca del filtro pesa $' + nf(arena) + '\\ \\mathrm{g}$. ¿Qué porcentaje en masa de la mezcla es ' + (pideSal ? 'sal' : 'arena') + '?',
          ans, u: '%', uAns: '%', fmt: v => nx(v) + '\\ \\%',
          dis: [{ v: 100 - ans, mis: null }, { v: (pideSal ? sal / arena : arena / sal) * 100, mis: 'e-porcentaje-base' }, { v: pideSal ? sal : arena, mis: null }, { v: (pideSal ? arena / sal : sal / arena) * 100, mis: 'e-porcentaje-base' }],
          sol: { qsol: true, datos: ['m_{\\text{mezcla}} = ' + M + '\\ \\mathrm{g}', 'm_{\\text{arena}} = ' + nf(arena) + '\\ \\mathrm{g}'], piden: 'El porcentaje en masa de ' + (pideSal ? 'sal.' : 'arena.'),
            idea: 'La masa se conserva al separar: $m_{\\text{sal}} = m_{\\text{mezcla}} - m_{\\text{arena}}$. El porcentaje se calcula sobre la masa TOTAL de la mezcla.',
            pasos: [['m_{\\text{sal}} = ' + M + ' - ' + nf(arena) + ' = ' + nf(sal) + '\\ \\mathrm{g}', '\\%\\,' + T(pideSal ? 'sal' : 'arena') + ' = \\dfrac{' + nf(pideSal ? sal : arena) + '}{' + M + '} \\times 100 = ' + nf(ans) + '\\ \\%']],
            res: nf(ans) + '\\ \\%', verif: 'Los porcentajes de sal y arena suman $' + nf(p) + ' + ' + nf(100 - p) + ' = 100\\ \\%$. ✓' },
          key: 'pm|' + M + '|' + p + '|' + pideSal });
      } }
    ]
  };
  function nomSus(sp) { const n = { H2O: 'agua', CO2: 'dióxido de carbono', N2: 'nitrógeno', O2: 'oxígeno', Br2: 'bromo', I2: 'yodo', Fe: 'hierro', Cu: 'cobre', Ar: 'argón', CH4: 'metano' }; return n[sp] || sp; }

  // =====================================================================================================
  // qu13 · Partículas fundamentales, modelos atómicos, isótopos e iones
  // =====================================================================================================
  // Isótopos reales (número másico) de elementos del catálogo.
  const ISO = { H: [1, 2, 3], He: [4], Li: [6, 7], Be: [9], B: [10, 11], C: [12, 13, 14], N: [14, 15], O: [16, 17, 18], F: [19], Ne: [20, 22], Na: [23], Mg: [24, 25, 26], Al: [27],
    Si: [28, 29, 30], P: [31], S: [32, 34], Cl: [35, 37], Ar: [40], K: [39, 40, 41], Ca: [40, 44], Sc: [45], Ti: [48], V: [51], Cr: [52], Mn: [55], Fe: [54, 56, 57], Co: [59], Ni: [58, 60],
    Cu: [63, 65], Zn: [64, 66], Ga: [69, 71], Ge: [74], As: [75], Se: [80], Br: [79, 81], Kr: [84], Rb: [85, 87], Sr: [88], Ag: [107, 109], Sn: [118, 120], I: [127], Xe: [132], Cs: [133],
    Ba: [138], Au: [197], Hg: [200, 202], Pb: [206, 207, 208] };
  const ISOL = []; Object.keys(ISO).forEach(el => ISO[el].forEach(A => ISOL.push([el, A])));
  const ACOM = { Li: 7, Na: 23, K: 39, Ag: 107, Cu: 63, Mg: 24, Ca: 40, Ba: 138, Sr: 88, Zn: 64, Fe: 56, Co: 59, Ni: 58, Mn: 55, Cr: 52, Pb: 208, Sn: 120, Hg: 202, Al: 27, F: 19, Cl: 35, Br: 79, I: 127, O: 16, S: 32, N: 14, P: 31, H: 1 };
  const IONES1 = ['Li^+', 'Na^+', 'K^+', 'Ag^+', 'Cu^+', 'Mg^2+', 'Ca^2+', 'Ba^2+', 'Sr^2+', 'Zn^2+', 'Cu^2+', 'Fe^2+', 'Fe^3+', 'Co^2+', 'Co^3+', 'Ni^2+', 'Mn^2+', 'Cr^3+', 'Pb^2+', 'Sn^2+', 'Hg^2+', 'Al^3+',
    'F^-', 'Cl^-', 'Br^-', 'I^-', 'O^2-', 'S^2-', 'N^3-', 'P^3-'];
  const ionEl = id => id.replace(/\^.*$/, '');
  const ionQ = id => E.especie(id).carga;
  const qTex = q => (q === 0 ? '' : '^{' + (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '-') + '}');
  const qTxt = q => (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '-');
  const nuc = (el, A, q) => '\\ce{^{' + A + '}_{' + zDe(el) + '}' + el + (q ? qTex(q) : '') + '}';
  const tabla = filas => '\\begin{array}{|l|c|c|c|}\\hline ' + T('Especie') + ' & ' + T('Protones') + ' & ' + T('Neutrones') + ' & ' + T('Electrones') + '\\\\\\hline ' +
    filas.map(f => f.join(' & ')).join('\\\\\\hline ') + '\\\\\\hline\\end{array}';
  const deM = m => (/cu[aá]ntico/i.test(m) ? m.toLowerCase() : 'de ' + m);   // «el modelo mecánico-cuántico», «el modelo de Bohr»
  const MODELOS = {
    Dalton: { d: ['la materia está formada por átomos indivisibles que no se crean ni se destruyen', 'todos los átomos de un mismo elemento son idénticos en masa y propiedades', 'en una reacción los átomos solo se reordenan', 'los compuestos se forman al unirse átomos en proporciones de números enteros sencillos'],
      p: 'Se apoyó en la conservación de la masa y en las proporciones fijas de los compuestos, sin conocer partículas más pequeñas que el átomo.',
      lim: ['No explica la existencia de los electrones ni la de los iones: el átomo sí es divisible.', 'Los isótopos muestran que no todos los átomos de un elemento tienen la misma masa.'],
      limR: ['Los rayos catódicos mostraron que de los átomos salen electrones: el átomo no es indivisible, tiene partes más pequeñas.', 'Hay átomos del mismo elemento con distinta masa (isótopos), así que no todos son idénticos.'] },
    Thomson: { d: ['el átomo es una esfera de carga positiva con electrones incrustados, como pasas en un pudín', 'el átomo contiene partículas negativas mucho más livianas que él: los electrones', 'los rayos catódicos están formados por partículas negativas presentes en todos los átomos'],
      p: 'Los rayos catódicos se desviaban hacia la placa positiva y eran iguales con cualquier metal: eran partículas negativas comunes a todos los átomos.',
      lim: ['No explica que algunas partículas alfa reboten al chocar con una lámina delgada de oro.'],
      limR: ['Con una esfera positiva uniforme las partículas alfa atravesarían la lámina sin rebotar; el rebote exige un núcleo diminuto y denso.'] },
    Rutherford: { d: ['el átomo tiene un núcleo muy pequeño, denso y con carga positiva', 'la mayor parte del volumen del átomo es espacio vacío', 'los electrones giran alrededor de un núcleo diminuto, como planetas alrededor del Sol'],
      p: 'Casi todas las partículas alfa atravesaron la lámina de oro, pero unas pocas se desviaron mucho o rebotaron: la carga positiva y la masa están concentradas en un núcleo diminuto.',
      lim: ['No explica por qué el electrón que gira no pierde energía y cae al núcleo, ni las líneas de los espectros.'],
      limR: ['Según la física clásica, una carga que gira emite energía y caería al núcleo, y el modelo tampoco explica que el hidrógeno emita luz solo de ciertos colores.'] },
    Bohr: { d: ['los electrones giran en órbitas con energías definidas (niveles)', 'un electrón absorbe o emite energía solo al saltar de un nivel a otro', 'explica las líneas del espectro del hidrógeno'],
      p: 'El hidrógeno emite luz solo de ciertos colores (espectro de líneas): la energía del electrón está cuantizada.',
      lim: ['Solo funciona bien para el hidrógeno, que tiene un electrón; no sirve para átomos con varios electrones.', 'Supone órbitas fijas, incompatibles con el comportamiento ondulatorio del electrón.'],
      limR: ['Sus niveles de energía reproducen el espectro del hidrógeno, pero fallan con los átomos que tienen varios electrones.', 'El electrón se comporta también como onda: no tiene una órbita fija, solo una probabilidad de encontrarse en cada región.'] },
    'Mecánico-cuántico (actual)': { d: ['los electrones ocupan orbitales, regiones donde es más probable encontrarlos', 'no se puede conocer la trayectoria exacta del electrón, solo la probabilidad de hallarlo', 'cada electrón se describe con cuatro números cuánticos'],
      p: 'El electrón se comporta también como una onda: solo se puede calcular la probabilidad de encontrarlo en cada región.', lim: [] }
  };
  const MOD = Object.keys(MODELOS);

  C.qu13 = {
    objetivo: [
      'Describir el protón, el neutrón y el electrón por su carga, su masa y su ubicación.',
      'Relacionar cada modelo atómico (Dalton, Thomson, Rutherford, Bohr y el actual) con la evidencia que lo originó y con sus límites.',
      'Usar $Z$ y $A$ para contar protones, neutrones y electrones de átomos e iones, y escribir la notación nuclear.',
      'Reconocer isótopos y calcular la masa atómica promedio a partir de las abundancias.',
      'Explicar cómo se forman cationes y aniones y distinguir la carga de un ion de un número de oxidación.'
    ],
    teoria: K.teo({
      intro: tx`<p>Todo lo que ves está hecho de átomos, y los átomos están hechos de tres partículas. Con solo dos números, $Z$ y $A$, sabrás cuántas de cada una tiene un átomo o un ion. Antes de llegar ahí, verás cómo se fue descubriendo el átomo: cada modelo nació de un experimento y fue reemplazado cuando otro experimento no encajó.</p>`,
      ideas: [
        { t: '1. Del átomo indivisible al átomo con núcleo',
          macro: tx`La masa se conserva en las reacciones y los compuestos tienen composición fija (Dalton, 1808). Los rayos de un tubo de descarga se desvían hacia la placa positiva (Thomson, 1897). Una lámina finísima de oro deja pasar casi todas las partículas alfa, pero hace rebotar a unas pocas (Rutherford, 1911). El hidrógeno caliente emite luz solo de algunos colores (Bohr, 1913).`,
          submicro: tx`<ul><li><b>Dalton:</b> esferas indivisibles, iguales para cada elemento.</li><li><b>Thomson:</b> esfera positiva con electrones incrustados («pudín de pasas»).</li><li><b>Rutherford:</b> núcleo diminuto, denso y positivo; alrededor, mucho espacio vacío con los electrones.</li><li><b>Bohr:</b> los electrones están en niveles de energía definidos y solo cambian de nivel absorbiendo o emitiendo energía.</li><li><b>Modelo actual:</b> el electrón ocupa orbitales, regiones donde es probable encontrarlo; no tiene trayectoria fija.</li></ul>`,
          simbolico: tx`Rutherford se dio cuenta de que el núcleo es unas $10^{5}$ veces más pequeño que el átomo: si el átomo fuera un estadio, el núcleo sería una canica en el centro. Bohr numeró los niveles con $n = 1, 2, 3, \ldots$; el modelo actual agrega los subniveles $s$, $p$, $d$ y $f$ (subtema 1.4).` },
        { t: '2. Protón, neutrón y electrón',
          macro: tx`Al frotar un globo, este atrae papelitos: los electrones pasan de un cuerpo a otro. La masa de un objeto, en cambio, viene casi toda de los núcleos de sus átomos.`,
          submicro: tx`<ul><li><b>Protón</b> ($\ce{p+}$): carga $+1$, masa $\approx 1\ \mathrm{u}$, en el núcleo.</li><li><b>Neutrón</b> ($\ce{n^0}$): sin carga, masa $\approx 1\ \mathrm{u}$, en el núcleo (Chadwick, 1932).</li><li><b>Electrón</b> ($\ce{e-}$): carga $-1$, masa unas 1836 veces menor que la del protón, fuera del núcleo.</li></ul>`,
          simbolico: tx`Número atómico $Z$ = número de protones (identifica al elemento). Número másico $A$ = protones + neutrones. Neutrones $= A - Z$. Notación nuclear: $\ce{^{A}_{Z}X}$, por ejemplo $\ce{^{35}_{17}Cl}$: 17 protones, $35 - 17 = 18$ neutrones y, si es neutro, 17 electrones.` },
        { t: '3. Isótopos y masa atómica promedio',
          macro: tx`El cloro de la sal es siempre el mismo elemento, pero en una muestra hay átomos de dos masas distintas. La masa atómica que aparece en la tabla periódica ($35{,}5$ para el cloro) es un promedio, por eso no es un número entero.`,
          submicro: tx`Los ISÓTOPOS son átomos del mismo elemento (mismo número de protones) con distinto número de neutrones. Tienen prácticamente las mismas propiedades químicas, porque esas dependen de los electrones, pero distinta masa. $\ce{^{12}_{6}C}$ y $\ce{^{14}_{6}C}$ son isótopos; $\ce{^{40}_{18}Ar}$ y $\ce{^{40}_{20}Ca}$ NO (tienen distinto $Z$).`,
          simbolico: tx`Masa atómica promedio $= \sum (\text{masa del isótopo} \times \text{fracción de abundancia})$. Para el cloro, con $75\,\%$ de $\ce{^{35}Cl}$ y $25\,\%$ de $\ce{^{37}Cl}$: $$\bar{M} = 0{,}75 \times 35 + 0{,}25 \times 37 = 26{,}25 + 9{,}25 = 35{,}5\ \mathrm{u}$$ El promedio queda más cerca del isótopo más abundante.` },
        { t: '4. Iones: se ganan o se pierden electrones',
          macro: tx`La sal disuelta en agua conduce la electricidad: contiene partículas con carga, los iones. Los metales tienden a formar iones positivos y los no metales, negativos.`,
          submicro: tx`Un átomo forma un ion ganando o perdiendo ELECTRONES; el núcleo no cambia. Un CATIÓN perdió electrones (más protones que electrones); un ANIÓN ganó electrones. $\ce{Na}$: 11 protones y 11 electrones $\to$ $\ce{Na+}$: 11 protones y 10 electrones. $\ce{Cl}$: 17 y 17 $\to$ $\ce{Cl-}$: 17 y 18.`,
          simbolico: tx`Carga $=$ protones $-$ electrones, y electrones $= Z - \text{carga}$. La carga se escribe arriba a la derecha con el número ANTES del signo: $\ce{Mg^2+}$, $\ce{O^2-}$. El número de oxidación, en cambio, se escribe con el signo ANTES del número, sobre el símbolo: $\overset{+2}{\ce{Mg}}$. En un ion monoatómico coinciden en valor; en uno poliatómico no: en $\ce{SO4^2-}$ la carga es $2-$ y el azufre tiene $+6$.` }
      ],
      regla: tx`$Z$ = protones $\quad$ $A$ = protones $+$ neutrones $\quad$ neutrones $= A - Z$ $\quad$ electrones $= Z - \text{carga}$`,
      si: ['Para contar partículas de cualquier átomo o ion a partir de $\\ce{^{A}_{Z}X^{carga}}$.', 'Para decidir si dos especies son isótopos (mismo $Z$, distinto $A$).', 'Para calcular la masa atómica promedio con abundancias.'],
      no: ['No uses $A$ para identificar el elemento: lo identifica $Z$.', 'No cambies el número de protones al formar un ion: solo cambian los electrones.', 'No promedies las masas de los isótopos sin ponderar por su abundancia.'],
      porque: tx`Los protones determinan la carga del núcleo y, con ella, cuántos electrones tiene el átomo neutro y cómo se comporta químicamente: por eso $Z$ define al elemento. Los neutrones solo agregan masa (y estabilidad al núcleo), así que cambiarlos da un isótopo del mismo elemento. Los electrones son los únicos que se intercambian en las reacciones químicas.`,
      convenciones: tx`<ul><li>Masa de cada isótopo $\approx$ su número másico, en unidades de masa atómica ($\mathrm{u}$), salvo que el problema diga otra cosa.</li><li>Carga de un ion: número antes del signo ($2+$); número de oxidación: signo antes del número ($+2$).</li></ul>`
    }),
    errores: [
      'Calcular los neutrones con $Z$ o sumando: neutrones $= A - Z$.',
      'Contar los electrones de un ion igual que los del átomo, o con el signo al revés: $\\ce{Mg^2+}$ tiene $12 - 2 = 10$ electrones y $\\ce{Cl-}$ tiene $17 + 1 = 18$.',
      'Creer que un ion se forma ganando o perdiendo protones: solo cambian los electrones.',
      'Creer que los isótopos tienen distinto número de protones, o que dos átomos con el mismo $A$ son isótopos.',
      'Calcular la masa atómica promedio con un promedio simple, sin las abundancias.',
      'Escribir la carga como un número de oxidación ($+2$ en lugar de $2+$) o confundirlos en un ion poliatómico.',
      'Atribuir a un modelo atómico lo que propuso otro: el núcleo es de Rutherford; los niveles de energía, de Bohr.'
    ],
    ej: [[0, 3], [4, 6], [12, 2]],
    preguntas: [
      // 1 · d1 · contar partículas de un átomo (ans)
      { d: 1, kind: 'problema', tipo: 'Protones, neutrones y electrones de un átomo', micro: 'mc-z-a', gen: R => {
        const [el, A] = pk(R, ISOL), Z = zDe(el), n = A - Z, modo = pk(R, ['n', 'n', 'n', 'p', 'e', 'tot']);
        const ans = { n, p: Z, e: Z, tot: A + Z }[modo];
        const P = { n: '¿Cuántos neutrones tiene?', p: '¿Cuántos protones tiene?', e: '¿Cuántos electrones tiene el átomo neutro?', tot: '¿Cuántas partículas subatómicas (protones, neutrones y electrones) tiene en total el átomo neutro?' }[modo];
        const dis = [{ v: A, mis: 'e-neutrones-z' }, { v: Z, mis: 'e-neutrones-z' }, { v: A + Z, mis: 'e-neutrones-z' }, { v: n, mis: 'e-neutrones-z' }, { v: Math.abs(A - 2 * Z), mis: null }, { v: A + n, mis: null }].filter(x => x.v !== ans && x.v > 0);
        return num(R, { q: 'Un átomo se representa como $' + nuc(el, A) + '$. ' + P, ans, u: '', ent: true, dis, fmt: v => nf(v),
          sol: { qsol: true, datos: ['Z = ' + Z, 'A = ' + A], piden: P.replace(/^¿|\?$/g, ''), idea: '$Z$ (abajo) cuenta protones; $A$ (arriba) cuenta protones más neutrones; en el átomo neutro, electrones $= Z$.',
            pasos: [[T('protones') + ' = Z = ' + Z, T('neutrones') + ' = A - Z = ' + A + ' - ' + Z + ' = ' + n, T('electrones') + ' = Z = ' + Z].concat(modo === 'tot' ? [T('total') + ' = ' + Z + ' + ' + n + ' + ' + Z + ' = ' + (A + Z)] : [])],
            res: T({ n: 'neutrones', p: 'protones', e: 'electrones', tot: 'partículas' }[modo]) + ' = ' + ans, verif: 'Protones $+$ neutrones $= ' + Z + ' + ' + n + ' = ' + A + ' = A$. ✓' },
          key: 'za|' + el + A + '|' + modo });
      } },
      // 2 · d1 · partículas de un ion (ans)
      { d: 1, kind: 'problema', tipo: 'Electrones de un ion', micro: 'mc-z-a', gen: R => {
        const id = pk(R, IONES1), el = ionEl(id), q = ionQ(id), Z = zDe(el), A = ACOM[el], e = Z - q, modo = pk(R, ['e', 'e', 'e', 'p', 'n']);
        const ans = { e, p: Z, n: A - Z }[modo];
        const P = { e: '¿Cuántos electrones tiene?', p: '¿Cuántos protones tiene?', n: '¿Cuántos neutrones tiene?' }[modo];
        const dis = (modo === 'e' ? [{ v: Z, mis: 'e-electrones-ion' }, { v: Z + q, mis: 'e-electrones-ion' }, { v: Math.abs(q), mis: null }, { v: A - e, mis: null }]
          : modo === 'p' ? [{ v: e, mis: 'e-electrones-ion' }, { v: Z + q, mis: 'u1-ion-protones' }, { v: A, mis: 'e-neutrones-z' }, { v: A - Z, mis: 'e-neutrones-z' }]
            : [{ v: A - e, mis: 'e-electrones-ion' }, { v: A, mis: 'e-neutrones-z' }, { v: Z, mis: 'e-neutrones-z' }, { v: A + Z, mis: 'e-neutrones-z' }]).filter(x => x.v !== ans && x.v > 0);
        return num(R, { q: 'El ion $' + nuc(el, A, q) + '$ es ' + (q > 0 ? 'un catión' : 'un anión') + ' de ' + nomEl(el) + '. ' + P, ans, u: '', ent: true, dis, fmt: v => nf(v),
          sol: { qsol: true, datos: ['Z = ' + Z, 'A = ' + A, T('carga') + ' = ' + qTxt(q)], piden: P.replace(/^¿|\?$/g, ''), idea: 'Al formar un ion solo cambian los electrones: electrones $= Z - \\text{carga}$.',
            pasos: [[T('protones') + ' = Z = ' + Z, T('electrones') + ' = Z - (' + (q > 0 ? '+' : '') + q + ') = ' + e, T('neutrones') + ' = A - Z = ' + (A - Z)]],
            res: T({ e: 'electrones', p: 'protones', n: 'neutrones' }[modo]) + ' = ' + ans, verif: (q > 0 ? 'Un catión tiene menos electrones que protones' : 'Un anión tiene más electrones que protones') + ': $' + Z + ' - ' + e + ' = ' + q + '$. ✓' },
          key: 'ie|' + id + '|' + modo });
      } },
      // 3 · d1 · identificar la partícula (concepto)
      { d: 1, kind: 'concepto', tipo: 'Protón, neutrón y electrón (dos niveles)', micro: 'mc-z-a', gen: R => {
        const P = {
          Protón: [['tiene carga eléctrica positiva', 1], ['está en el núcleo', 0], ['tiene una masa cercana a $1\\ \\mathrm{u}$', 0], ['su número, $Z$, identifica al elemento', 1], ['su número no cambia cuando el átomo forma un ion', 0]],
          Neutrón: [['no tiene carga eléctrica', 1], ['está en el núcleo', 0], ['tiene una masa cercana a $1\\ \\mathrm{u}$', 0], ['fue descubierto por Chadwick en 1932', 1], ['su número es $A - Z$', 1], ['su número cambia de un isótopo a otro', 1]],
          Electrón: [['tiene carga eléctrica negativa', 1], ['se encuentra fuera del núcleo', 1], ['su masa es unas 1836 veces menor que la del protón', 1], ['fue descubierto por Thomson con los rayos catódicos', 1], ['se gana o se pierde al formar iones', 1]]
        };
        const WHY = { Protón: 'El protón es la partícula del núcleo con carga positiva; su número ($Z$) define el elemento y no cambia en las reacciones.', Neutrón: 'El neutrón está en el núcleo, no tiene carga y su número ($A - Z$) es lo que cambia entre isótopos.', Electrón: 'El electrón tiene carga negativa, masa casi despreciable y está fuera del núcleo; es la partícula que se transfiere al formar iones.' };
        const ok = pk(R, Object.keys(P)), props = P[ok];
        let a, b; do { [a, b] = K.pickN(R, props, 2); } while (!a[1] && !b[1]);
        const masa = /masa cercana/.test(a[0] + b[0]);
        const cuyo = x => x.replace(/^su número/, 'cuyo número').replace(/^su masa/, 'cuya masa');
        const wr = Object.keys(P).filter(x => x !== ok).map(x => ({ t: x, mis: x === 'Electrón' && masa ? 'u1-masa-electron' : 'u1-particulas' })).concat([{ t: 'Núcleo atómico', mis: 'u1-particulas' }, { t: 'Partícula alfa', mis: 'u1-modelo-atomico' }]);
        return tt(R, { q: 'Dos pistas de una partícula subatómica: ' + a[0] + '; ' + b[0] + '. ¿Cuál es?', ok, wr,
          why: { ok: WHY[ok], wr: Object.keys(WHY).filter(x => x !== ok).map(x => ({ t: WHY[x], mis: 'u1-particulas' })).concat([{ t: 'Los electrones están dentro del núcleo, junto con los protones.', mis: 'u1-particulas' }]) },
          sol: 'Solo el ' + ok.toLowerCase() + ' cumple ambas condiciones. ' + WHY[ok],
          h: H('compara carga, masa y ubicación de las tres partículas.', 'descarta las partículas que no cumplen la primera condición.', 'comprueba la segunda condición con las que quedan.'),
          key: 'pa|' + ok + '|' + a[0].slice(0, 12) + '|' + b[0].slice(0, 12) });
      } },
      // 4 · d1 · modelos atómicos (concepto)
      { d: 1, kind: 'concepto', tipo: 'Modelos atómicos (dos niveles)', gen: R => {
        const m = pk(R, MOD), inv = R.int(0, 1);
        const whyO = { ok: MODELOS[m].p, wr: MOD.filter(x => x !== m).map(x => ({ t: MODELOS[x].p, mis: 'u1-modelo-atomico' })) };
        if (!inv) {
          const d = pk(R, MODELOS[m].d);
          return tt(R, { q: '¿Qué modelo atómico propuso que ' + d + '?', ok: m, wr: MOD.filter(x => x !== m).map(x => ({ t: x, mis: x === 'Bohr' && m !== 'Bohr' && /orbital/.test(d) ? 'u1-orbital-orbita' : 'u1-modelo-atomico' })), why: whyO,
            sol: 'Fue el modelo de ' + m + ': ' + d + '. ' + MODELOS[m].p, h: H('cada modelo nació de un experimento.', 'recuerda el orden: Dalton, Thomson, Rutherford, Bohr, modelo actual.', 'relaciona la idea con el descubrimiento que la originó.'),
            key: 'mo|' + m + '|' + d.slice(0, 20) });
        }
        const d = pk(R, MODELOS[m].d), otras = [];
        MOD.filter(x => x !== m).forEach(x => otras.push({ t: pk(R, MODELOS[x].d), mis: 'u1-modelo-atomico', x }));
        const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
        return tt(R, { q: '¿Cuál de estas ideas corresponde al modelo ' + deM(m) + '?', ok: cap(d), wr: otras.map(o => ({ t: cap(o.t), mis: o.mis })), why: whyO,
          sol: 'El modelo ' + deM(m) + ' propuso que ' + d + '. Las demás ideas son de otros modelos: ' + otras.map(o => o.x).join(', ') + '.',
          h: H('cada modelo agregó algo que el anterior no explicaba.', 'piensa qué experimento se asocia con ' + m + '.', 'descarta las ideas que pertenecen a modelos posteriores o anteriores.'),
          key: 'mi|' + m + '|' + d.slice(0, 16) + '|' + otras.map(o => o.t.slice(0, 6)).join(',') });
      } },
      // 5 · d2 · masa atómica promedio (ans)
      { d: 2, kind: 'problema', tipo: 'Masa atómica promedio', gen: R => {
        const CS = [['B', [[10, 20], [11, 80]]], ['Li', [[6, 8], [7, 92]]], ['C', [[12, 99], [13, 1]]], ['Ne', [[20, 90], [22, 10]]], ['Cl', [[35, 75], [37, 25]]], ['K', [[39, 93], [41, 7]]],
          ['Mg', [[24, 79], [25, 10], [26, 11]]], ['Si', [[28, 92], [29, 5], [30, 3]]]];
        const [el, iso0] = pk(R, CS), fr = pk(R, ['pct', 'frac', 'cien', 'pct']);
        // abundancias de la muestra: las naturales con un pequeño corrimiento (variedad de instancias)
        const iso = iso0.map(x => x.slice()), im = iso.reduce((m, x, i) => (x[1] > iso[m][1] ? i : m), 0), io = pk(R, iso.map((x, i) => i).filter(i => i !== im)), dl = R.int(0, 4);
        iso[im][1] -= dl; iso[io][1] += dl;
        const ans = Q.clean(iso.reduce((s, x) => s + x[0] * x[1] / 100, 0));
        const ab = x => (fr === 'pct' ? '$' + x[1] + '\\ \\%$' : fr === 'frac' ? 'una fracción de $' + nf(x[1] / 100) + '$' : x[1] + ' de cada 100 átomos');
        const simple = iso.reduce((s, x) => s + x[0], 0) / iso.length;
        const dis = [{ v: simple, mis: 'e-isotopo-promedio-simple' }, { v: iso.reduce((s, x) => s + x[0] * x[1], 0), mis: null }, { v: iso[iso.length - 1][0], mis: null },
          { v: iso.length === 2 ? iso[0][0] * iso[1][1] / 100 + iso[1][0] * iso[0][1] / 100 : iso[0][0] * iso[0][1] / 100, mis: iso.length === 2 ? null : null }, { v: iso.reduce((s, x) => s + x[0], 0), mis: null }];
        return num(R, { q: 'Una muestra de ' + nomEl(el) + ' está formada por ' + (L2 => L2.slice(0, -1).join(', ') + ' y ' + L2[L2.length - 1])(iso.map(x => '$\\ce{^{' + x[0] + '}' + el + '}$ (' + ab(x) + ')')) + '. Tomando la masa de cada isótopo igual a su número másico, ¿cuál es la masa atómica promedio de los átomos de esa muestra?',
          ans, u: '', fmt: v => nx(v) + '\\ \\mathrm{u}', dis,
          sol: { qsol: true, datos: iso.map(x => 'm(\\ce{^{' + x[0] + '}' + el + '}) = ' + x[0] + '\\ \\mathrm{u};\\ ' + nf(x[1] / 100)), piden: 'La masa atómica promedio.', idea: 'Es un promedio PONDERADO: cada masa se multiplica por su abundancia en forma de fracción.',
            pasos: [['\\bar{M} = ' + iso.map(x => nf(x[1] / 100) + ' \\times ' + x[0]).join(' + '), '= ' + iso.map(x => nf(Q.clean(x[0] * x[1] / 100))).join(' + ') + ' = ' + nx(ans) + '\\ \\mathrm{u}']],
            res: '\\bar{M} = ' + nx(ans) + '\\ \\mathrm{u}', verif: 'El resultado queda entre las masas de los isótopos y más cerca de la del más abundante. ✓' },
          key: 'mp|' + el + '|' + fr + '|' + iso.map(x => x[1]).join('-') });
      } },
      // 6 · d2 · isótopos (concepto)
      { d: 2, kind: 'concepto', tipo: 'Isótopos (dos niveles)', micro: 'mc-z-a', gen: R => {
        const modo = pk(R, ['comun', 'dif', 'isobaro']);
        const WHY = { ok: 'Los isótopos son átomos del mismo elemento: igual número de protones ($Z$) y distinto número de neutrones, por eso distinto $A$.',
          wr: [{ t: 'Los isótopos tienen el mismo número másico.', mis: 'u1-isotopo-masico' }, { t: 'Los isótopos se diferencian en el número de protones.', mis: 'u1-isotopo-protones' }, { t: 'Los isótopos son iones del mismo elemento.', mis: 'u1-ion-protones' }] };
        if (modo === 'isobaro') {
          const PARES = [['Ar', 40, 'Ca', 40], ['C', 14, 'N', 14], ['K', 40, 'Ca', 40], ['Ar', 40, 'K', 40], ['Fe', 54, 'Cr', 54], ['Ni', 58, 'Fe', 58], ['Zn', 64, 'Ni', 64], ['Se', 80, 'Kr', 80]];
          const [a, A, b] = pk(R, PARES);
          return tt(R, { q: '¿Son isótopos los átomos $' + nuc(a, A) + '$ y $' + nuc(b, A) + '$?', ok: 'No: tienen distinto número de protones, así que son elementos distintos',
            wr: [{ t: 'Sí: tienen el mismo número másico', mis: 'u1-isotopo-masico' }, { t: 'Sí: tienen la misma masa, así que son el mismo elemento', mis: 'u1-isotopo-masico' }, { t: 'No: tienen distinto número de electrones, pero el mismo elemento', mis: 'u1-isotopo-protones' }, { t: 'Sí: tienen el mismo número de neutrones', mis: 'e-neutrones-z' }],
            why: WHY, sol: '$' + nuc(a, A) + '$ tiene ' + zDe(a) + ' protones y $' + nuc(b, A) + '$ tiene ' + zDe(b) + ': son elementos distintos (' + nomEl(a) + ' y ' + nomEl(b) + '). Solo comparten $A$.',
            h: H('los isótopos comparten $Z$.', 'compara los números de abajo (Z).', 'mismo $A$ con distinto $Z$ no son isótopos.'), key: 'is|b|' + a + b + A });
        }
        const el = pk(R, Object.keys(ISO).filter(k => ISO[k].length > 1)), [A1, A2] = K.pickN(R, ISO[el], 2).sort((x, y) => x - y);
        const par = '$' + nuc(el, A1) + '$ y $' + nuc(el, A2) + '$';
        if (modo === 'comun') return tt(R, { q: 'Los átomos ' + par + ' son isótopos. ¿Qué tienen en común?', ok: 'El mismo número de protones',
          wr: [{ t: 'El mismo número de neutrones', mis: 'u1-isotopo-protones' }, { t: 'El mismo número másico', mis: 'u1-isotopo-masico' }, { t: 'La misma masa', mis: 'u1-isotopo-masico' }, { t: 'Nada: son elementos distintos', mis: 'u1-isotopo-protones' }],
          why: WHY, sol: 'Ambos tienen $Z = ' + zDe(el) + '$ protones (son ' + nomEl(el) + '); tienen ' + (A1 - zDe(el)) + ' y ' + (A2 - zDe(el)) + ' neutrones.',
          h: H('los isótopos son el mismo elemento.', 'compara $Z$ y $A$ de ambos.', 'lo que cambia entre isótopos son los neutrones.'), key: 'is|c|' + el + A1 + A2 });
        return tt(R, { q: 'Los átomos ' + par + ' son isótopos. ¿En qué se diferencian?', ok: 'En el número de neutrones (y, por eso, en su masa)',
          wr: [{ t: 'En el número de protones', mis: 'u1-isotopo-protones' }, { t: 'En el número de electrones del átomo neutro', mis: 'e-electrones-ion' }, { t: 'En su carga eléctrica', mis: 'u1-ion-protones' }, { t: 'En sus propiedades químicas', mis: 'u1-isotopo-protones' }],
          why: WHY, sol: 'Neutrones: $' + A1 + ' - ' + zDe(el) + ' = ' + (A1 - zDe(el)) + '$ y $' + A2 + ' - ' + zDe(el) + ' = ' + (A2 - zDe(el)) + '$. Protones y electrones son iguales, por eso su química es la misma.',
          h: H('los isótopos tienen el mismo $Z$.', 'calcula los neutrones de cada uno con $A - Z$.', 'lo único distinto son los neutrones.'), key: 'is|d|' + el + A1 + A2 });
      } },
      // 7 · d2 · tabla de partículas → notación (gráfica)
      { d: 2, kind: 'grafica', tipo: 'De la tabla de partículas a la notación nuclear', micro: 'mc-z-a', gen: R => {
        const ion = R.int(0, 2) > 0, id = ion ? pk(R, IONES1) : null, el = ion ? ionEl(id) : pk(R, Object.keys(ACOM)), q = ion ? ionQ(id) : 0;
        const A = ion ? ACOM[el] : pk(R, ISO[el]), Z = zDe(el), e = Z - q, n = A - Z;
        const nt = (x, a, z, c) => '$\\ce{^{' + a + '}_{' + z + '}' + x + qTex(c) + '}$';
        const wr = [{ t: nt(el, Z + e, Z, q), mis: 'e-neutrones-z' }, { t: nt(el, n + e, Z, q), mis: 'e-neutrones-z' }, { t: nt(el, A, Z, 0), mis: 'e-electrones-ion' }];
        if (q) wr.push({ t: nt(el, A, Z, -q), mis: 'e-electrones-ion' });
        const ez = deZ(e); if (ez && ez !== el) wr.push({ t: nt(ez, A, e, q), mis: 'e-electrones-ion' });
        wr.push({ t: nt(el, Z, A, q), mis: 'e-neutrones-z' }, { t: nt(el, A + 1, Z, q), mis: null });
        return opc(R, { q: 'Una especie tiene las partículas de la tabla. ¿Cuál es su notación?\n$$' + tabla([['X', Z, n, e]]) + '$$', ok: nt(el, A, Z, q), wr,
          sol: { qsol: true, datos: ['p = ' + Z, 'n = ' + n, 'e = ' + e], piden: 'El símbolo con $A$, $Z$ y la carga.',
            pasos: [['Z = p = ' + Z + '\\ \\Rightarrow\\ ' + T(nomEl(el)) + '\\ (\\ce{' + el + '})', 'A = p + n = ' + Z + ' + ' + n + ' = ' + A, T('carga') + ' = p - e = ' + Z + ' - ' + e + ' = ' + (q > 0 ? '+' : '') + q]],
            res: nt(el, A, Z, q).slice(1, -1), verif: 'El elemento lo da el número de protones, no el de electrones. ✓' },
          h: H('los protones identifican al elemento.', 'calcula $A = p + n$ y la carga $= p - e$.', 'la carga va con el número antes del signo.'),
          key: 'nt|' + el + A + '|' + q }, 'grafica');
      } },
      // 8 · d2 · especies isoelectrónicas
      { d: 2, kind: 'problema', tipo: 'Especies con el mismo número de electrones', micro: 'mc-z-a', gen: R => {
        const GR = { 10: ['Ne', 'Na^+', 'Mg^2+', 'Al^3+', 'F^-', 'O^2-', 'N^3-'], 18: ['Ar', 'K^+', 'Ca^2+', 'Cl^-', 'S^2-', 'P^3-'], 36: ['Kr', 'Br^-', 'Sr^2+'], 2: ['He', 'Li^+', 'H^-'] };
        const ne = pk(R, [10, 10, 18, 18, 36, 2]), [x, ok] = K.pickN(R, GR[ne], 2);
        const pool = ['Ne', 'Ar', 'He', 'Na', 'Mg', 'Al', 'F', 'O', 'N', 'K', 'Ca', 'Cl', 'S', 'P', 'Li', 'Br', 'Sr', 'Kr'].concat(IONES1, ['H^-']);
        const elec = id => E.electrones(id);
        const cand = pool.filter(id => elec(id) !== ne);
        const ignora = cand.filter(id => GR[ne].some(g => zDe(ionEl(g)) === elec(id) || ionEl(g) === id));
        const wr = K.pickN(R, ignora, 2).map(id => ({ t: F(id), mis: 'e-electrones-ion' })).concat(K.pickN(R, cand.filter(id => ignora.indexOf(id) < 0), 4).map(id => ({ t: F(id), mis: null })));
        return opc(R, { q: '¿Cuál de estas especies tiene el mismo número de electrones que ' + F(x) + '?', ok: F(ok), wr,
          sol: { qsol: true, piden: 'Una especie con el mismo número de electrones (isoelectrónica).', idea: 'Electrones $= Z - \\text{carga}$; hay que tener en cuenta la carga de cada ion.',
            pasos: [['\\ce{' + x + '}:\\ ' + zDe(ionEl(x)) + ' - (' + E.especie(x).carga + ') = ' + ne, '\\ce{' + ok + '}:\\ ' + zDe(ionEl(ok)) + ' - (' + E.especie(ok).carga + ') = ' + ne]],
            res: '\\ce{' + ok + '}\\ ' + T('tiene ' + ne + ' electrones') },
          h: H('compara electrones, no protones.', 'calcula electrones $= Z - \\text{carga}$ para cada opción.', 'un catión tiene menos electrones que su átomo; un anión, más.'),
          key: 'ie2|' + x + '|' + ok + '|' + wr.map(w => w.t).join('') }, 'problema');
      } },
      // 9 · d2 · experimento → conclusión (concepto)
      { d: 2, kind: 'concepto', tipo: 'De la evidencia al modelo (dos niveles)', gen: R => {
        const EV = [
          ['La mayoría de las partículas alfa atravesaron una lámina delgada de oro sin desviarse.', 'La mayor parte del átomo es espacio vacío.', 'Rutherford'],
          ['Unas pocas partículas alfa se desviaron mucho, y algunas rebotaron hacia atrás al chocar con la lámina de oro.', 'La carga positiva y casi toda la masa están concentradas en un núcleo muy pequeño.', 'Rutherford'],
          ['Los rayos catódicos se desvían hacia la placa positiva de un campo eléctrico.', 'Los rayos catódicos están formados por partículas con carga negativa (electrones).', 'Thomson'],
          ['Los rayos catódicos tienen las mismas propiedades con cualquier metal en el cátodo.', 'Los electrones forman parte de los átomos de todos los elementos.', 'Thomson'],
          ['El hidrógeno caliente emite luz solo de algunos colores (un espectro de líneas).', 'El electrón solo puede tener ciertas energías: los niveles están cuantizados.', 'Bohr'],
          ['En una reacción química la masa total se conserva.', 'Los átomos no se crean ni se destruyen; solo se reordenan.', 'Dalton'],
          ['La masa de los núcleos es mayor que la suma de las masas de sus protones.', 'En el núcleo hay partículas sin carga: los neutrones.', 'Chadwick'],
          ['Un compuesto siempre tiene la misma proporción en masa de sus elementos.', 'Los compuestos se forman con números enteros y fijos de átomos de cada elemento.', 'Dalton']];
        const i = R.int(0, EV.length - 1), [ob, con, quien] = EV[i];
        const otras = K.pickN(R, EV.filter((x, j) => j !== i && x[1] !== con), 5);
        return tt(R, { q: 'Observación: «' + ob + '» ¿Qué conclusión se obtuvo de ella?', ok: con, wr: otras.map(x => ({ t: x[1], mis: 'u1-modelo-atomico' })),
          why: { ok: 'La conclusión es la explicación más sencilla de esa observación concreta (' + quien + ').',
            wr: [{ t: 'Porque los electrones están dentro del núcleo, junto con los protones.', mis: 'u1-particulas' }, { t: 'Porque el átomo es una esfera maciza de carga positiva.', mis: 'u1-modelo-atomico' }, { t: 'Porque los átomos de un elemento son indivisibles.', mis: 'u1-modelo-atomico' }] },
          sol: ob + ' ' + con + ' (' + quien + ').', h: H('cada observación llevó a una idea nueva sobre el átomo.', '¿qué tendría que pasar dentro del átomo para observar eso?', 'relaciona el experimento con su autor.'),
          key: 'ev|' + i + '|' + otras.map(x => EV.indexOf(x)).join('') });
      } },
      // 10 · d2 · identificar un ion desde sus partículas (pasos)
      { d: 2, kind: 'pasos', tipo: 'Identificar un ion por sus partículas', micro: 'mc-z-a', gen: R => {
        const id = pk(R, IONES1), el = ionEl(id), q = ionQ(id), Z = zDe(el), A = pk(R, ISO[el] || [ACOM[el]]), e = Z - q, n = A - Z;
        const tipo = q > 0 ? 'Un catión' : 'Un anión', otro = q > 0 ? 'Un anión' : 'Un catión';
        const nt = (x, a, z, c) => '$\\ce{^{' + a + '}_{' + z + '}' + x + qTex(c) + '}$';
        const ez = deZ(e);
        const wr = [{ t: otro + ' de ' + nomEl(el) + ': ' + nt(el, A, Z, -q), mis: 'e-electrones-ion' },
          { t: tipo + ' de ' + nomEl(el) + ' que se escribe $\\ce{^{' + A + '}_{' + Z + '}' + el + '}^{' + (q > 0 ? '+' : '-') + Math.abs(q) + '}$', mis: 'm-carga-vs-oxidacion' },
          { t: 'Un átomo neutro de ' + nomEl(el) + ': ' + nt(el, A, Z, 0), mis: 'e-electrones-ion' },
          { t: tipo + ' de ' + nomEl(el) + ': ' + nt(el, Z + e, Z, q), mis: 'e-neutrones-z' }];
        if (ez && ez !== el) wr.push({ t: tipo + ' de ' + nomEl(ez) + ': ' + nt(ez, A, e, q), mis: 'e-electrones-ion' });
        return opc(R, { q: 'Una especie tiene ' + Z + ' protones, ' + n + ' neutrones y ' + e + ' electrones. ¿Qué es y cómo se escribe?', ok: tipo + ' de ' + nomEl(el) + ': ' + nt(el, A, Z, q), wr,
          sol: { qsol: true, datos: ['p = ' + Z, 'n = ' + n, 'e = ' + e], piden: 'El elemento, la carga y la notación.',
            pasos: [['Z = ' + Z + '\\ \\Rightarrow\\ \\ce{' + el + '}', 'A = ' + Z + ' + ' + n + ' = ' + A, T('carga') + ' = ' + Z + ' - ' + e + ' = ' + (q > 0 ? '+' : '') + q + '\\ \\Rightarrow\\ ' + qTxt(q)]],
            res: nt(el, A, Z, q).slice(1, -1), verif: 'La carga se escribe con el número antes del signo ($' + qTxt(q) + '$); la forma con el signo antes es la de un número de oxidación.' },
          h: H('los protones dan el elemento; protones menos electrones dan la carga.', 'calcula $A = p + n$ y la carga.', 'si hay más electrones que protones es un anión.'),
          key: 'ii|' + id + '|' + A }, 'pasos');
      } },
      // 11 · d3 · abundancia de un isótopo (pasos, ans)
      { d: 3, kind: 'pasos', tipo: 'Abundancia de un isótopo desde la masa promedio', gen: R => {
        const CS = [['Cl', 35, 37, 35.5], ['B', 10, 11, 10.8], ['Cu', 63, 65, 63.6], ['Ga', 69, 71, 69.8], ['Li', 6, 7, 6.92], ['K', 39, 41, 39.14], ['Rb', 85, 87, 85.56], ['Ag', 107, 109, 107.96], ['Ne', 20, 22, 20.2]];
        const [el, A1, A2, M] = pk(R, CS), lig = R.int(0, 1), fr = pk(R, ['tabla', 'medida']);
        const x1 = Q.clean((A2 - M) / (A2 - A1) * 100), ans = lig ? x1 : Q.clean(100 - x1), Ai = lig ? A1 : A2;
        return num(R, { q: (el === 'Ag' ? 'La ' : 'El ') + nomEl(el) + ' tiene dos isótopos, $\\ce{^{' + A1 + '}' + el + '}$ y $\\ce{^{' + A2 + '}' + el + '}$ (toma su masa igual al número másico). Si su masa atómica promedio ' + (fr === 'tabla' ? 'es' : 'medida es') + ' $' + nf(M) + '\\ \\mathrm{u}$, ¿qué porcentaje de los átomos es $\\ce{^{' + Ai + '}' + el + '}$?',
          ans, u: '%', uAns: '%', fmt: v => nx(v) + '\\ \\%',
          dis: [{ v: 100 - ans, mis: null }, { v: 50, mis: 'e-isotopo-promedio-simple' }, { v: Q.clean((M - A1) * 100), mis: null }, { v: Q.clean((A2 - M) * 100), mis: null }, { v: Q.clean(A1 / (A1 + A2) * 100), mis: null }],
          sol: { qsol: true, datos: ['\\bar{M} = ' + nf(M) + '\\ \\mathrm{u}', 'A_1 = ' + A1, 'A_2 = ' + A2], piden: 'El porcentaje de $\\ce{^{' + Ai + '}' + el + '}$.',
            idea: 'Si $x$ es la fracción del isótopo ligero, la del pesado es $1 - x$ y el promedio ponderado debe dar la masa atómica.',
            pasos: [[A1 + '\\,x + ' + A2 + '\\,(1 - x) = ' + nf(M), A2 + ' - ' + (A2 - A1) + '\\,x = ' + nf(M), 'x = \\dfrac{' + A2 + ' - ' + nf(M) + '}{' + (A2 - A1) + '} = ' + nf(x1 / 100) + '\\ \\Rightarrow\\ ' + nf(x1) + '\\ \\%'].concat(lig ? [] : ['1 - x = ' + nf(ans / 100) + '\\ \\Rightarrow\\ ' + nf(ans) + '\\ \\%'])],
            res: nf(ans) + '\\ \\%', verif: 'Comprobación: $' + nf(x1 / 100) + ' \\times ' + A1 + ' + ' + nf(Q.clean(1 - x1 / 100)) + ' \\times ' + A2 + ' = ' + nf(M) + '$. ✓' },
          key: 'ab|' + el + '|' + lig + '|' + fr });
      } },
      // 12 · d3 · cómo se forma un ion (concepto)
      { d: 3, kind: 'concepto', tipo: 'Formación de iones (dos niveles)', micro: 'mc-z-a', gen: R => {
        const id = pk(R, IONES1), el = ionEl(id), q = ionQ(id), k = Math.abs(q), e = k === 1 ? 'un electrón' : k + ' electrones', pr = k === 1 ? 'un protón' : k + ' protones';
        const modo = R.int(0, 1);
        const okT = modo ? 'El número de protones: sigue siendo ' + zDe(el) : (q > 0 ? 'Pierde ' : 'Gana ') + e + '; el número de protones no cambia';
        const wr = modo ? [{ t: 'El número de electrones', mis: 'e-electrones-ion' }, { t: 'La carga eléctrica total', mis: 'e-electrones-ion' }, { t: 'El tamaño de la partícula', mis: 'm-cation-mas-grande' }, { t: 'Nada: un ion es lo mismo que su átomo', mis: 'e-electrones-ion' }]
          : [{ t: (q > 0 ? 'Gana ' : 'Pierde ') + pr, mis: 'u1-ion-protones' }, { t: (q > 0 ? 'Gana ' : 'Pierde ') + e, mis: 'e-electrones-ion' }, { t: (q > 0 ? 'Pierde ' : 'Gana ') + pr, mis: 'u1-ion-protones' }, { t: 'Pierde ' + (k === 1 ? 'un neutrón' : k + ' neutrones'), mis: 'u1-ion-protones' }, { t: 'Se convierte en otro elemento', mis: 'u1-ion-protones' }];
        return tt(R, { q: 'Cuando un átomo de ' + nomEl(el) + ' (' + F(el) + ') forma el ion ' + F(id) + ', ' + (modo ? '¿qué NO cambia?' : '¿qué ocurre?'), ok: okT, wr,
          why: { ok: 'La carga es protones menos electrones; en una reacción química el núcleo no cambia, así que solo varían los electrones.',
            wr: [{ t: 'Una carga positiva indica que el átomo ganó cargas positivas, es decir, protones.', mis: 'u1-ion-protones' }, { t: 'Al ganar electrones la carga se vuelve más positiva.', mis: 'e-electrones-ion' },
              { t: 'La carga $' + qTxt(q) + '$ y el número de oxidación se escriben igual, así que el ion cambió su número de oxidación al perder protones.', mis: 'm-carga-vs-oxidacion' }] },
          sol: F(el) + ' tiene ' + zDe(el) + ' protones y ' + zDe(el) + ' electrones; ' + F(id) + ' tiene ' + zDe(el) + ' protones y ' + (zDe(el) - q) + ' electrones: ' + (q > 0 ? 'perdió ' : 'ganó ') + e + '.',
          h: H('carga $=$ protones $-$ electrones.', 'compara los electrones del átomo y del ion.', 'el número de protones nunca cambia en una reacción química.'),
          key: 'fi|' + id + '|' + modo });
      } },
      // 13 · d3 · número másico de un ion sin símbolo (pasos, ans)
      { d: 3, kind: 'pasos', tipo: 'Número másico de un ion a partir de sus partículas', micro: 'mc-z-a', gen: R => {
        const id = pk(R, IONES1.filter(x => zDe(ionEl(x)) <= 56)), el = ionEl(id), q = ionQ(id), Z = zDe(el), A = pk(R, ISO[el] || [ACOM[el]]), e = Z - q, n = A - Z;
        const modo = R.int(0, 2) ? 'A' : 'Z';
        const ans = modo === 'A' ? A : Z;
        const dis = modo === 'A' ? [{ v: e + n, mis: 'e-electrones-ion' }, { v: e - q + n, mis: 'e-electrones-ion' }, { v: Z, mis: 'e-neutrones-z' }, { v: n, mis: null }, { v: e, mis: null }]
          : [{ v: e, mis: 'e-electrones-ion' }, { v: e - q, mis: 'e-electrones-ion' }, { v: e + n, mis: 'e-neutrones-z' }, { v: n, mis: null }];
        return num(R, { q: (q > 0 ? 'Un catión' : 'Un anión') + ' con carga $' + qTxt(q) + '$ tiene ' + e + ' electrones y ' + n + ' neutrones. ' + (modo === 'A' ? '¿Cuál es su número másico $A$?' : '¿Cuál es su número atómico $Z$?'),
          ans, u: '', ent: true, dis: dis.filter(x => x.v !== ans && x.v > 0), fmt: v => nf(v),
          sol: { qsol: true, datos: ['e = ' + e, 'n = ' + n, T('carga') + ' = ' + qTxt(q)], piden: modo === 'A' ? 'El número másico.' : 'El número atómico.', idea: 'Primero los protones: carga $= p - e$, así que $p = e + \\text{carga}$.',
            pasos: [['Z = p = e + (' + (q > 0 ? '+' : '') + q + ') = ' + e + (q > 0 ? ' + ' : ' - ') + Math.abs(q) + ' = ' + Z, 'A = Z + n = ' + Z + ' + ' + n + ' = ' + A]],
            res: (modo === 'A' ? 'A = ' + A : 'Z = ' + Z) + '\\ (\\ce{^{' + A + '}_{' + Z + '}' + el + qTex(q) + '})', verif: 'Con $Z = ' + Z + '$ el elemento es ' + nomEl(el) + ', que forma el ion $\\ce{' + id + '}$. ✓' },
          key: 'ma|' + id + '|' + A + '|' + modo });
      } },
      // 14 · d2 · ¿qué par son isótopos? (gráfica, tabla)
      { d: 2, kind: 'grafica', tipo: 'Reconocer isótopos en una tabla de partículas', micro: 'mc-z-a', gen: R => {
        const el = pk(R, Object.keys(ISO).filter(k => ISO[k].length > 1 && zDe(k) <= 38)), [A1, A2] = K.pickN(R, ISO[el], 2), Z = zDe(el);
        const filas = [{ p: Z, n: A1 - Z, e: Z, t: 'iso' }, { p: Z, n: A2 - Z, e: Z, t: 'iso' }];
        const isob = ISOL.find(x => x[0] !== el && x[1] === A1 && zDe(x[0]) <= 56);
        if (isob) filas.push({ p: zDe(isob[0]), n: A1 - zDe(isob[0]), e: zDe(isob[0]), t: 'isob' });
        const ion = IONES1.find(x => E.electrones(x) === Z && ionEl(x) !== el && ISO[ionEl(x)]);
        if (ion) { const ie = ionEl(ion); filas.push({ p: zDe(ie), n: ACOM[ie] - zDe(ie), e: Z, t: 'ione' }); }
        const resto = K.shuf(R, ISOL.filter(x => zDe(x[0]) !== Z && zDe(x[0]) <= 38 && !filas.some(f => f.p === zDe(x[0]))));
        for (const x of resto) { if (filas.length >= 5) break; if (filas.some(f => f.p === zDe(x[0]) || (f.n === x[1] - zDe(x[0]) && f.t === 'otro'))) continue; filas.push({ p: zDe(x[0]), n: x[1] - zDe(x[0]), e: zDe(x[0]), t: 'otro' }); }
        const ord = K.shuf(R, filas.map((f, i) => i)), F5 = ord.map(i => filas[i]), num1 = f => F5.indexOf(f) + 1;
        const par = (a, b) => 'Las especies ' + Math.min(num1(a), num1(b)) + ' y ' + Math.max(num1(a), num1(b));
        const ok = par(filas[0], filas[1]), wr = [];
        for (let i = 0; i < F5.length; i++) for (let j = i + 1; j < F5.length; j++) {
          const a = F5[i], b = F5[j]; if (a.t === 'iso' && b.t === 'iso') continue;
          let mis = null; if (a.p + a.n === b.p + b.n) mis = 'u1-isotopo-masico'; else if (a.e === b.e) mis = 'e-electrones-ion'; else if (a.n === b.n) mis = 'u1-isotopo-protones';
          wr.push({ t: par(a, b), mis, pri: mis ? 0 : 1 });
        }
        wr.sort((a, b) => a.pri - b.pri);
        const o = opc(R, { q: '¿Qué par de especies de la tabla son isótopos del mismo elemento?\n$$' + tabla(F5.map((f, i) => [i + 1, f.p, f.n, f.e])) + '$$', ok, wr: wr.slice(0, 4).concat(K.shuf(R, wr.slice(4)).slice(0, 2)),
          sol: { qsol: true, piden: 'Dos especies con el mismo número de protones y distinto número de neutrones.', pasos: [F5.map((f, i) => T('especie ' + (i + 1) + ': ') + 'Z = ' + f.p + ',\\ A = ' + (f.p + f.n))],
            res: T(ok + ' (Z = ' + Z + ')'), verif: 'Mismo $A$ o mismos electrones no basta: los isótopos comparten $Z$.' },
          h: H('los isótopos tienen el mismo número de protones.', 'busca dos filas con los mismos protones.', 'comprueba que sus neutrones sean distintos.'),
          key: 'ti|' + F5.map(f => f.p + '-' + f.n + '-' + f.e).join(',') }, 'grafica');
        return o;
      } },
      // 15 · d1 · Z identifica al elemento (concepto)
      { d: 1, kind: 'concepto', tipo: 'Número atómico y número másico (dos niveles)', micro: 'mc-z-a', gen: R => {
        const [el, A] = pk(R, ISOL), Z = zDe(el), modo = R.int(0, 1);
        if (!modo) return tt(R, { q: 'En el átomo $' + nuc(el, A) + '$, ¿qué número indica de qué elemento se trata?', ok: 'El número atómico, $Z = ' + Z + '$',
          wr: [{ t: 'El número másico, $A = ' + A + '$', mis: 'u1-isotopo-masico' }, { t: 'El número de neutrones, $' + (A - Z) + '$', mis: 'e-neutrones-z' }, { t: 'La suma $A + Z = ' + (A + Z) + '$', mis: 'e-neutrones-z' }, { t: 'La masa atómica promedio del elemento', mis: 'u1-isotopo-masico' }],
          why: { ok: 'Todos los átomos de un elemento tienen el mismo número de protones; los isótopos cambian $A$, no $Z$.', wr: [{ t: 'El número másico es propio de cada elemento y no se repite.', mis: 'u1-isotopo-masico' }, { t: 'Los neutrones determinan las propiedades químicas del átomo.', mis: 'u1-isotopo-protones' }, { t: 'Lo que define al elemento es su masa.', mis: 'u1-isotopo-masico' }] },
          sol: '$Z = ' + Z + '$: todo átomo con ' + Z + ' protones es ' + nomEl(el) + ', tenga ' + (A - Z) + ' neutrones o cualquier otro número.',
          h: H('el elemento lo define el número de protones.', 'identifica qué número de la notación cuenta protones.', '$Z$ va abajo a la izquierda.'), key: 'zi|' + el + A });
        return tt(R, { q: 'En el átomo $' + nuc(el, A) + '$, ¿qué indica el número ' + A + '?', ok: 'La suma de protones y neutrones (número másico)',
          wr: [{ t: 'El número de protones', mis: 'e-neutrones-z' }, { t: 'El número de neutrones', mis: 'e-neutrones-z' }, { t: 'La masa atómica promedio del elemento', mis: 'e-isotopo-promedio-simple' }, { t: 'La suma de protones y electrones', mis: 'u1-masa-electron' }],
          why: { ok: 'Protones y neutrones están en el núcleo y tienen masa cercana a $1\\ \\mathrm{u}$; $A$ los cuenta a ambos. Los electrones casi no aportan masa.', wr: [{ t: 'El número de arriba siempre cuenta los protones.', mis: 'e-neutrones-z' }, { t: 'Los electrones pesan lo mismo que los protones y también cuentan en $A$.', mis: 'u1-masa-electron' }, { t: 'Es la masa que aparece en la tabla periódica.', mis: 'e-isotopo-promedio-simple' }] },
          sol: '$A = ' + A + '$ es el número másico: ' + Z + ' protones $+$ ' + (A - Z) + ' neutrones.',
          h: H('arriba va $A$, abajo $Z$.', '$A$ cuenta las partículas del núcleo.', 'neutrones $= A - Z$.'), key: 'zm|' + el + A });
      } },
      // 16 · d3 · límites de los modelos (concepto)
      { d: 3, kind: 'concepto', tipo: 'Límites de los modelos atómicos (dos niveles)', gen: R => {
        const m = pk(R, ['Dalton', 'Thomson', 'Rutherford', 'Bohr']), ok = pk(R, MODELOS[m].lim);
        const otros = [];
        ['Dalton', 'Thomson', 'Rutherford', 'Bohr'].filter(x => x !== m).forEach(x => MODELOS[x].lim.forEach(l => otros.push({ t: l, mis: 'u1-modelo-atomico' })));
        otros.push({ t: 'No explica la conservación de la masa en las reacciones químicas.', mis: 'u1-modelo-atomico' });
        const wr = K.pickN(R, otros, 5);
        return tt(R, { q: '¿Qué limitación tenía el modelo atómico de ' + m + '?', ok, wr,
          why: { ok: MODELOS[m].limR[MODELOS[m].lim.indexOf(ok)],
            wr: MOD.filter(x => x !== m).slice(0, 3).map(x => ({ t: MODELOS[x].p, mis: 'u1-modelo-atomico' })) },
          sol: 'Modelo de ' + m + ': ' + ok.charAt(0).toLowerCase() + ok.slice(1) + ' El modelo siguiente lo corrigió.',
          h: H('cada modelo fue reemplazado cuando un experimento no encajaba.', '¿qué experimento vino después de ' + m + '?', 'la limitación es lo que ese experimento mostró.'),
          key: 'li|' + m + '|' + ok.slice(0, 12) + '|' + wr.map(w => w.t.slice(3, 8)).join(',') });
      } },
      // 17 · d2 · carga de un ion y número de oxidación (concepto)
      { d: 2, kind: 'concepto', tipo: 'Carga de un ion y número de oxidación (dos niveles)', gen: R => {
        const poli = R.int(0, 1);
        const WHY = { ok: 'La carga de un ion se escribe con el número antes del signo ($2+$, $3-$); el número de oxidación lleva el signo antes del número ($+2$) y es una cuenta formal para cada átomo.',
          wr: [{ t: 'Es lo mismo escribir $2+$ que $+2$: la carga y el número de oxidación son idénticos.', mis: 'm-carga-vs-oxidacion' }, { t: 'En un ion poliatómico, la carga es el número de oxidación del átomo central.', mis: 'm-carga-vs-oxidacion' },
            { t: 'Si un átomo pierde electrones, su carga se vuelve negativa.', mis: 'e-electrones-ion' }] };
        if (poli) {
          const PI = ['SO4^2-', 'NO3^-', 'CO3^2-', 'PO4^3-', 'ClO3^-', 'MnO4^-', 'SO3^2-', 'NO2^-', 'ClO^-', 'CrO4^2-', 'ClO4^-', 'NH4^+'];
          const id = pk(R, PI), ox = Q.ox(id), cen = Object.keys(ox).find(x => x !== 'O' && x !== 'H'), q = Q.parse(id).carga, v = ox[cen];
          const sg = x => (x > 0 ? '+' : x < 0 ? '-' : '') + Math.abs(x);
          const opt = (c, n) => 'Carga del ion $' + c + '$; número de oxidación del ' + nomEl(cen) + ' $' + n + '$';
          const qs = qTxt(q);
          return tt(R, { q: 'Para el ion ' + F(id) + ', ¿cuál es la carga del ion y cuál el número de oxidación del ' + nomEl(cen) + '?', ok: opt(qs, sg(v)),
            wr: [{ t: opt(qs, sg(q)), mis: 'm-carga-vs-oxidacion' }, { t: opt(sg(v), sg(v)), mis: 'm-carga-vs-oxidacion' }, { t: opt(qs, sg(-v)), mis: 'e-numero-oxidacion' }, { t: opt(sg(q), qs), mis: 'm-carga-vs-oxidacion' }],
            why: WHY, verif: { f: 'ox', args: [id], res: ox },
            sol: 'La carga del ion es $' + qs + '$ (todo el ion). Para el ' + nomEl(cen) + ': ' + (cen === 'N' && id === 'NH4^+' ? '$x + 4(+1) = +1 \\Rightarrow x = -3$' : '$x + ' + (Q.parse(id).comp.O || 0) + '(-2) = ' + q + ' \\Rightarrow x = ' + sg(v) + '$') + '. En un ion poliatómico carga y número de oxidación no coinciden.',
            h: H('la carga es de todo el ion; el número de oxidación, de cada átomo.', 'usa $\\ce{O} = -2$ (y $\\ce{H} = +1$) y que la suma da la carga.', 'escribe la carga con el número antes del signo.'),
            key: 'cq|p|' + id });
        }
        const id = pk(R, IONES1.filter(x => Math.abs(ionQ(x)) > 1)), el = ionEl(id), q = ionQ(id), k = Math.abs(q), s = q > 0 ? '+' : '-';
        return tt(R, { q: 'Un átomo de ' + nomEl(el) + ' ' + (q > 0 ? 'pierde ' : 'gana ') + k + ' electrones. ¿Cómo se escribe correctamente el ion que se forma?', ok: '$\\ce{' + id + '}$',
          wr: [{ t: '$\\overset{' + s + k + '}{\\ce{' + el + '}}$', mis: 'm-carga-vs-oxidacion' }, { t: '$\\ce{' + el + '}^{' + s + k + '}$', mis: 'm-carga-vs-oxidacion' }, { t: '$\\ce{' + el + '}^{' + k + (q > 0 ? '-' : '+') + '}$', mis: 'e-electrones-ion' }, { t: '$\\ce{' + el + '}$, porque los electrones no cambian la carga', mis: 'e-electrones-ion' }],
          why: WHY, sol: (q > 0 ? 'Perder' : 'Ganar') + ' ' + k + ' electrones deja una carga $' + qTxt(q) + '$: $\\ce{' + id + '}$. La forma $\\overset{' + s + k + '}{\\ce{' + el + '}}$ es la notación de un número de oxidación, no de una carga.',
          h: H('carga $=$ protones $-$ electrones.', '¿perder electrones deja carga positiva o negativa?', 'la carga se escribe arriba a la derecha, con el número antes del signo.'),
          key: 'cq|m|' + id });
      } }
    ]
  };


  // =====================================================================================================
  // qu14 · Estructura electrónica de átomos e iones
  // =====================================================================================================
  const LETRA = 'spdf';
  const mkS = (sub, e) => ({ sub, n: +sub[0], l: LETRA.indexOf(sub[1]), e });
  const cpC = cf => cf.map(o => mkS(o.sub, o.e));
  const cfgT = (x, ab) => E.configTex(Array.isArray(x) ? x.filter(o => o.e > 0) : x, { abreviada: !!ab });
  const C$ = (x, ab) => '$' + cfgT(x, ab) + '$';
  const sinExc = k => k !== 'Cr' && k !== 'Cu';
  // Elementos con configuración preguntable (sin Ag ni Au) entre Z = a y Z = b, sin Cr ni Cu.
  const ELZ = (a, b) => Object.keys(ELS()).filter(k => { const z = zDe(k); return z >= a && z <= b && E.preguntable(k, 'config') && sinExc(k); }).sort((x, y) => zDe(x) - zDe(y));
  const TRANS_IONES = ['Fe^2+', 'Fe^3+', 'Co^2+', 'Co^3+', 'Ni^2+', 'Ni^3+', 'Mn^2+', 'Mn^4+', 'Cr^3+', 'Cu^+', 'Cu^2+', 'Zn^2+'];
  const MAIN_IONES = ['Li^+', 'Na^+', 'K^+', 'Mg^2+', 'Ca^2+', 'Al^3+', 'N^3-', 'O^2-', 'F^-', 'P^3-', 'S^2-', 'Cl^-', 'Br^-'];
  const esIon = id => /\^/.test(id);
  const elDe = id => id.replace(/\^.*$/, '');
  const quien = id => (esIon(id) ? 'el ion ' + F(id) + ' ($Z = ' + zDe(elDe(id)) + '$)' : 'el átomo de ' + nomEl(id) + ' (' + F(id) + ', $Z = ' + zDe(id) + '$)');
  const elOp = el => F(el) + ' (' + nomEl(el) + ')';
  const desTxt = k => (k === 0 ? 'ningún electrón desapareado' : k === 1 ? '1 electrón desapareado' : k + ' electrones desapareados');
  const GASES = ['He', 'Ne', 'Ar', 'Kr', 'Xe'];
  // Subniveles «de valencia» para dibujar: ns y np (bloque p), (n+1)s y nd (bloque d y sus iones), o el último.
  const subsVal = id => {
    const cf = E.config(id), u = cf[cf.length - 1];
    if (u.l === 1) return [u.n + 's', u.n + 'p'];
    if (u.l === 2) return [(u.n + 1) + 's', u.n + 'd'];
    return [u.sub];
  };
  const ultimo = id => { const cf = E.config(id); return cf[cf.length - 1]; };

  // ---- Diagramas de orbitales en TeX (para opciones y enunciados) ----
  const ar = a => (a === '↑' ? '\\uparrow' : '\\downarrow');
  const cajaT = b => '\\boxed{' + (!b.length ? '\\phantom{\\uparrow\\downarrow}' : b.length === 1 ? ar(b[0]) + '\\phantom{\\uparrow}' : b.map(ar).join('')) + '}';
  const diagT = rows => rows.map(r => '\\mathrm{' + r.sub + '}\\ ' + r.cajas.map(cajaT).join('\\,')).join('\\qquad ');
  const D$ = rows => '$' + diagT(rows) + '$';
  const cpR = rows => rows.map(r => ({ sub: r.sub, l: r.l, e: r.e, cajas: r.cajas.map(b => b.slice()) }));
  const llenarHund = (e, nb) => { const c = []; for (let i = 0; i < nb; i++) c.push([]); for (let i = 0; i < Math.min(e, nb); i++) c[i].push('↑'); for (let i = 0; i < e - nb; i++) c[i].push('↓'); return c; };
  const llenarPares = (e, nb) => { const c = []; for (let i = 0; i < nb; i++) c.push([]); for (let i = 0; i < e; i++) c[Math.floor(i / 2)].push(i % 2 ? '↓' : '↑'); return c; };
  // Diagramas que incumplen una regla (null si no se puede en esos subniveles).
  const VIOL = {
    hundPar: rows => { const r = cpR(rows), x = r.slice().reverse().find(o => o.e >= 2 && o.e <= 2 * o.cajas.length - 2); if (!x) return null; x.cajas = llenarPares(x.e, x.cajas.length); return r; },
    hundEspin: rows => { const r = cpR(rows), x = r.slice().reverse().find(o => o.cajas.filter(b => b.length === 1).length >= 2); if (!x) return null; const i = x.cajas.map(b => b.length).lastIndexOf(1); x.cajas[i] = [x.cajas[i][0] === '↑' ? '↓' : '↑']; return r; },
    pauli: rows => { const r = cpR(rows), x = r.find(o => o.cajas.some(b => b.length === 2)); if (!x) return null; const i = x.cajas.findIndex(b => b.length === 2); x.cajas[i] = [x.cajas[i][0], x.cajas[i][0]]; return r; },
    espejo: rows => { const r = cpR(rows); let cambia = false; r.forEach(o => { const a = JSON.stringify(o.cajas); o.cajas.reverse(); if (JSON.stringify(o.cajas) !== a) cambia = true; }); return cambia ? r : null; },
    espin: rows => { const r = cpR(rows); r.forEach(o => { o.cajas = o.cajas.map(b => b.map(a => (a === '↑' ? '↓' : '↑'))); }); return r.some(o => o.e > 0) ? r : null; },
    aufbau: rows => {
      const r = cpR(rows);
      for (let i = 0; i < r.length - 1; i++) { const a = r[i], b = r[i + 1]; if (a.l === 0 && a.e === 2 && b.e < 2 * b.cajas.length) { a.e = 1; a.cajas = [['↑']]; b.e += 1; b.cajas = llenarHund(b.e, b.cajas.length); return r; } }
      return null;
    }
  };
  const VMIS = { hundPar: 'e-hund', hundEspin: 'e-hund', pauli: 'e-pauli', espejo: 'u1-convencion', espin: 'u1-convencion', aufbau: 'u1-aufbau' };
  const desapParPrimero = id => E.config(id).reduce((s, o) => { const nb = 2 * o.l + 1; return s + (o.e < 2 * nb ? o.e % 2 : 0); }, 0);
  // Números cuánticos con otra convención (para distractores u1-convencion).
  const CONV_ALT = [{ espinPrimerElectron: '-1/2', ordenMl: 'de -l a +l' }, { espinPrimerElectron: '+1/2', ordenMl: 'de +l a -l' }, { espinPrimerElectron: '-1/2', ordenMl: 'de +l a -l' }];
  const msT = ms => (ms > 0 ? '+' : '-') + '\\tfrac{1}{2}';
  const qT = q => '(' + [q.n, q.l, (q.ml > 0 ? '+' : '') + q.ml, msT(q.ms)].join(',\\ ') + ')';
  const CONV = () => E.convTex();
  const ELQ = () => Object.keys(ELS()).filter(k => zDe(k) <= 56 && E.preguntable(k, 'cuanticos')).sort((x, y) => zDe(x) - zDe(y));
  // Pasos para escribir una configuración: subniveles con el acumulado de electrones (en renglones de 4).
  const pasosCfg = cf => {
    let ac = 0; const t = cf.map(o => { ac += o.e; return o.sub + '^{' + o.e + '}\\ (' + ac + ')'; }), out = [];
    for (let i = 0; i < t.length; i += 4) out.push(t.slice(i, i + 4).join(',\\ '));
    return out;
  };

  C.qu14 = {
    objetivo: [
      'Describir niveles, subniveles y orbitales y saber cuántos electrones caben en cada uno.',
      'Escribir la configuración electrónica completa y abreviada de átomos e iones con la regla de las diagonales, incluidas las excepciones del cromo y del cobre.',
      'Dibujar diagramas de orbitales con el principio de exclusión de Pauli, la regla de Hund y la convención declarada.',
      'Asignar los cuatro números cuánticos al electrón diferencial y, al revés, identificar el elemento a partir de ellos.',
      'Contar electrones de valencia y desapareados y decidir si una especie es paramagnética o diamagnética.'
    ].concat(K.act('radiacionEM') ? ['Relacionar longitud de onda, frecuencia y energía de la radiación electromagnética.'] : []),
    teoria: K.teo({
      intro: tx`<p>Ya sabes cuántos electrones tiene un átomo. Ahora toca saber DÓNDE están: en qué nivel, en qué subnivel y en qué orbital. Esa «dirección» de cada electrón, la configuración electrónica, explica el lugar del elemento en la tabla periódica, sus iones y sus enlaces. Se escribe siguiendo tres reglas y una convención que siempre se declara.</p>`,
      ideas: [
        { t: '1. Niveles, subniveles y orbitales',
          macro: tx`Los átomos calentados emiten luz solo de ciertos colores (el rojo del litio y el amarillo del sodio en los fuegos artificiales): la energía de los electrones no toma cualquier valor, está organizada en niveles.`,
          submicro: tx`Los electrones se ubican en NIVELES ($n = 1, 2, 3, \ldots$); cada nivel se divide en SUBNIVELES ($s$, $p$, $d$, $f$) y cada subnivel en ORBITALES. Un orbital no es una órbita circular: es la región del espacio donde es muy probable encontrar al electrón, y en cada uno caben como máximo 2 electrones.`,
          simbolico: tx`$$\begin{array}{|c|c|c|c|c|}\hline \text{Subnivel} & s & p & d & f\\\hline l & 0 & 1 & 2 & 3\\\hline \text{Orbitales } (2l + 1) & 1 & 3 & 5 & 7\\\hline \text{Electrones máx.} & 2 & 6 & 10 & 14\\\hline\end{array}$$ El nivel $n$ tiene $n$ subniveles, $n^{2}$ orbitales y caben $2n^{2}$ electrones: $n = 3$ tiene $3s$, $3p$ y $3d$, con $9$ orbitales y $18$ electrones.` },
        { t: '2. Orden de llenado: la regla de las diagonales',
          macro: tx`Como al llenar un estadio por las filas más cercanas a la cancha, los electrones ocupan primero los subniveles de menor energía (principio de Aufbau o de construcción).`,
          submicro: tx`La energía de un subnivel crece con $n + l$; si dos empatan, va primero el de menor $n$. Por eso el $4s$ ($4 + 0 = 4$) se llena ANTES que el $3d$ ($3 + 2 = 5$). Las diagonales resumen ese orden: $1s,\ 2s,\ 2p,\ 3s,\ 3p,\ 4s,\ 3d,\ 4p,\ 5s,\ 4d,\ 5p,\ 6s, \ldots$`,
          simbolico: tx`Hierro, $Z = 26$: $1s^{2}\,2s^{2}\,2p^{6}\,3s^{2}\,3p^{6}\,4s^{2}\,3d^{6}$ (los exponentes suman 26). Abreviada, con el gas noble ANTERIOR entre corchetes: $[\mathrm{Ar}]\,4s^{2}\,3d^{6}$, porque el argón ($Z = 18$) ya incluye $1s^{2}\,2s^{2}\,2p^{6}\,3s^{2}\,3p^{6}$. Los electrones de valencia son los del nivel más externo: el azufre, $[\mathrm{Ne}]\,3s^{2}\,3p^{4}$, tiene 6.`,
          fig: { kind: 'diagonales', hasta: '6s', resaltar: ['4s', '3d'] } },
        { t: '3. Pauli y Hund: cómo se llenan las casillas',
          macro: tx`Un imán muy potente atrae un poco a las sales de $\ce{Fe^3+}$ y no a las de $\ce{Zn^2+}$. El ion $\ce{Fe^3+}$ tiene cinco electrones desapareados (es paramagnético) y el $\ce{Zn^2+}$, ninguno.`,
          submicro: tx`<ul><li><b>Pauli:</b> en un orbital caben como máximo 2 electrones y con espines opuestos ($\uparrow\downarrow$).</li><li><b>Hund:</b> en un subnivel, los electrones ocupan primero cada orbital por separado y con el mismo espín; solo después se aparean.</li></ul>`,
          simbolico: tx`Oxígeno, $1s^{2}\,2s^{2}\,2p^{4}$: $\mathrm{2s}\ \boxed{\uparrow\downarrow}\qquad \mathrm{2p}\ \boxed{\uparrow\downarrow}\,\boxed{\uparrow\phantom{\uparrow}}\,\boxed{\uparrow\phantom{\uparrow}}$. Quedan 2 electrones desapareados. Si todos los electrones están apareados la especie es DIAMAGNÉTICA; si hay al menos uno desapareado, es PARAMAGNÉTICA (que el total sea par no basta: el oxígeno tiene 8).`,
          fig: { kind: 'orbitales', id: 'O', subs: ['2s', '2p'], ml: true } },
        { t: '4. Los cuatro números cuánticos',
          macro: tx`Cada electrón de un átomo tiene una «dirección» única de cuatro datos, como país, ciudad, calle y número de casa.`,
          submicro: tx`<ul><li>$n$ (principal): el nivel, $1, 2, 3, \ldots$</li><li>$l$ (secundario): el subnivel, de $0$ a $n - 1$ ($s = 0$, $p = 1$, $d = 2$, $f = 3$).</li><li>$m_l$ (magnético): el orbital, de $-l$ a $+l$.</li><li>$m_s$ (espín): $+\tfrac{1}{2}$ o $-\tfrac{1}{2}$.</li></ul> Por Pauli, dos electrones de un átomo nunca tienen los cuatro iguales.`,
          simbolico: tx`${E.convTex()} Electrón diferencial (el último que entra) del oxígeno, $2p^{4}$: el cuarto electrón del $2p$ se aparea en la primera casilla, $m_l = -1$, con espín opuesto: $(n,\ l,\ m_l,\ m_s) = (2,\ 1,\ -1,\ -\tfrac{1}{2})$.` },
        { t: '5. Iones, excepciones y magnetismo',
          macro: tx`El hierro forma dos iones, $\ce{Fe^2+}$ y $\ce{Fe^3+}$, con colores y propiedades distintas; el cobre de los cables es una de las dos excepciones del temario.`,
          submicro: tx`Un catión pierde primero los electrones del nivel con $n$ MAYOR, aunque se hayan llenado antes: el $4s$ sale antes que el $3d$. Un anión gana electrones siguiendo las diagonales. En el cromo y el cobre un electrón $4s$ pasa al $3d$, porque un subnivel $d$ semilleno ($d^{5}$) o lleno ($d^{10}$) es especialmente estable.`,
          simbolico: tx`$\ce{Fe}$: $[\mathrm{Ar}]\,4s^{2}\,3d^{6}$ $\to$ $\ce{Fe^2+}$: $[\mathrm{Ar}]\,3d^{6}$ (4 desapareados) y $\ce{Fe^3+}$: $[\mathrm{Ar}]\,3d^{5}$ (5 desapareados). $\ce{Cr}$: $[\mathrm{Ar}]\,4s^{1}\,3d^{5}$ y $\ce{Cu}$: $[\mathrm{Ar}]\,4s^{1}\,3d^{10}$. $\ce{Cl-}$: $[\mathrm{Ne}]\,3s^{2}\,3p^{6}$, igual que el argón (isoelectrónicos).` }
      ].concat(K.act('radiacionEM') ? [{ t: '6. Radiación electromagnética',
        macro: tx`La luz visible, las microondas y los rayos X son radiación electromagnética: se diferencian por su longitud de onda. Un electrón que baja de nivel emite luz de un color definido.`,
        submicro: tx`La radiación viaja a $c = 3{,}0 \times 10^{8}\ \mathrm{m/s}$. Cuanto más corta es la longitud de onda $\lambda$, mayor es la frecuencia $\nu$ y más energía lleva cada fotón.`,
        simbolico: tx`$c = \lambda\,\nu$ y $E = h\,\nu$, con $h = 6{,}6 \times 10^{-34}\ \mathrm{J\,s}$. Para $\lambda = 500\ \mathrm{nm} = 5 \times 10^{-7}\ \mathrm{m}$: $\nu = \dfrac{3 \times 10^{8}}{5 \times 10^{-7}} = 6 \times 10^{14}\ \mathrm{Hz}$ y $E = 6{,}6 \times 10^{-34} \times 6 \times 10^{14} \approx 4{,}0 \times 10^{-19}\ \mathrm{J}$.` }] : []),
      regla: tx`Llenado por diagonales $\quad$ máximo 2 electrones por orbital con espines opuestos (Pauli) $\quad$ primero uno por orbital con el mismo espín (Hund) $\quad$ los cationes pierden primero los electrones de $n$ mayor`,
      si: ['Para escribir la configuración de cualquier átomo o ion y ubicarlo en la tabla.', 'Para contar electrones de valencia y desapareados.', 'Para asignar números cuánticos con la convención del enunciado.'],
      no: ['No llenes el $3d$ antes que el $4s$.', 'No quites los electrones $3d$ antes que los $4s$ al formar un catión de transición.', 'No extiendas las excepciones a otros elementos: en el temario solo son el cromo y el cobre.'],
      porque: tx`Los electrones ocupan los estados de menor energía disponibles. La energía de un subnivel depende de $n$ y de $l$; por eso el $4s$ queda por debajo del $3d$ al llenarse. Pero, en cuanto el $3d$ empieza a ocuparse, los electrones del $4s$ son los más alejados del núcleo y salen primero al ionizar. Hund minimiza la repulsión entre electrones: estar en orbitales distintos los mantiene más separados.`,
      convenciones: '<ul><li>' + E.convTex() + '</li><li>Orden de llenado: regla de las diagonales; las configuraciones se escriben en ese orden ($4s$ antes que $3d$).</li><li>Configuración abreviada: entre corchetes, el gas noble con menos electrones más cercano.</li><li>Excepciones que se estudian: solo $\\ce{Cr}$ y $\\ce{Cu}$.</li><li>Electrón diferencial: el último que entra según las diagonales (solo en átomos neutros que no sean excepciones).</li></ul>'
    }),
    errores: [
      'Llenar el $3d$ antes que el $4s$.',
      'Formar $\\ce{Fe^2+}$ quitando electrones del $3d$: salen primero los dos del $4s$, $[\\mathrm{Ar}]\\,3d^{6}$.',
      'Aparear electrones en un subnivel cuando aún hay orbitales vacíos (regla de Hund), o poner dos flechas iguales en una casilla (Pauli).',
      'Usar otra convención para $m_l$ o $m_s$: en Rumbo las casillas van de $m_l = -l$ a $+l$ y el primer electrón tiene $m_s = +\\tfrac{1}{2}$.',
      'Creer que toda especie con número par de electrones es diamagnética.',
      'Olvidar las excepciones del cromo y el cobre, o extenderlas a otros elementos.',
      'Poner en la configuración abreviada un gas noble equivocado o repetir sus subniveles.'
    ],
    ej: [[0, 4], [4, 6], [10, 3]],
    preguntas: [
      // 1 · d1 · configuración completa (ans config)
      { d: 1, kind: 'problema', tipo: 'Configuración electrónica completa', micro: 'mc-config', gen: R => {
        const el = pk(R, ELZ(3, 36)), z = zDe(el), cf = E.config(el), ok = cfgT(el), AU = E.aufbau(), u = cf[cf.length - 1], sig = AU[AU.indexOf(u.sub) + 1];
        const wr = E.distractoresConfig(el).map(x => ({ t: '$' + x.t + '$', mis: x.mis }));
        const ex1 = cpC(cf); ex1[ex1.length - 1].e--; ex1.push(mkS(sig, 1));
        wr.push({ t: C$(ex1), mis: 'u1-aufbau' });
        if (cf.length >= 2 && u.e < 2 * (2 * u.l + 1)) { const ex2 = cpC(cf); ex2[ex2.length - 2].e--; ex2[ex2.length - 1].e++; wr.push({ t: C$(ex2), mis: 'u1-aufbau' }); }
        const sI = cf.slice(0, -1).map(o => o.l).lastIndexOf(0);
        if (sI >= 0) { const p3 = cpC(cf); p3[sI].e++; p3[p3.length - 1].e--; wr.push({ t: C$(p3), mis: 'e-pauli' }); }
        return opc(R, { q: 'Escribe la configuración electrónica completa del ' + nomEl(el) + ' (' + F(el) + ', $Z = ' + z + '$) en su estado fundamental.', ok: '$' + ok + '$', wr,
          ans: { t: 'config', id: el, abreviada: false }, verif: { f: 'configTex', args: [el], res: ok },
          sol: { qsol: true, datos: ['Z = ' + z, T('electrones (átomo neutro)') + ' = ' + z], piden: 'La configuración electrónica completa.',
            idea: 'Reparte los ' + z + ' electrones por las diagonales; cada subnivel se llena ($s$ con 2, $p$ con 6, $d$ con 10) antes de pasar al siguiente.',
            pasos: [pasosCfg(cf)], fig: { kind: 'diagonales', hasta: sig, resaltar: [u.sub] }, res: ok,
            verif: 'Los exponentes suman ' + cf.map(o => o.e).join(' + ') + ' $= ' + z + '$. ✓' },
          h: H('el número de electrones del átomo neutro es $Z$.', 'sigue el orden $1s,\\ 2s,\\ 2p,\\ 3s,\\ 3p,\\ 4s,\\ 3d,\\ 4p$.', 'llena cada subnivel por completo antes de pasar al siguiente y comprueba que los exponentes sumen ' + z + '.'),
          key: 'cf|' + el }, 'problema');
      } },
      // 2 · d1 · orden de llenado (concepto)
      { d: 1, kind: 'concepto', tipo: 'Orden de llenado (diagonales)', micro: 'mc-config', gen: R => {
        const A = E.aufbau().slice(0, 12), idx = s => A.indexOf(s), modo = pk(R, ['sig', 'sig', 'ant', 'primero']);
        const porN = s => { const n = +s[0], l = LETRA.indexOf(s[1]); return l + 1 < n ? n + LETRA[l + 1] : (n + 1) + 's'; };
        const misDe = (ok, w) => (+w[0] < +ok[0] && LETRA.indexOf(w[1]) > LETRA.indexOf(ok[1]) ? 'e-config-3d-antes-4s' : 'u1-aufbau');
        let q, ok, wr, k;
        if (modo === 'sig' || modo === 'ant') {
          const i = modo === 'sig' ? R.int(1, 10) : R.int(2, 11), s = A[i];
          ok = modo === 'sig' ? A[i + 1] : A[i - 1];
          const cand = modo === 'sig' ? [porN(s), A[i + 2], A[i - 1], A[i + 3], (+s[0] + 1) + s[1]] : [A[i + 1], A[i - 2], A[i + 2], s[0] + 's', (+s[0] - 1) + s[1], A[i - 3], A[i + 3], porN(s)];
          const cerca = E.aufbau().slice(Math.max(0, i - 4), i + 6);
          wr = cand.concat(cerca).filter(x => x && x !== ok && x !== s && /^[1-7][spdf]$/.test(x) && LETRA.indexOf(x[1]) < +x[0]).map(x => ({ t: '$' + x + '$', mis: misDe(ok, x) }));
          q = modo === 'sig' ? 'Según la regla de las diagonales, ¿qué subnivel se llena inmediatamente DESPUÉS del $' + s + '$?' : 'Según la regla de las diagonales, ¿qué subnivel se llena inmediatamente ANTES del $' + s + '$?';
          k = modo + '|' + s;
        } else {
          const par = pk(R, [['4s', '3d'], ['5s', '4d'], ['3s', '3p'], ['4s', '4p'], ['3d', '4p'], ['3p', '3d']]), A2 = E.aufbau().slice(0, 15);
          const resto = shuf(R, A2.filter(x => A2.indexOf(x) > A2.indexOf(par[0]) && x !== par[1] && A2.indexOf(x) >= 3)).slice(0, 3);
          ok = par[0];
          wr = [par[1]].concat(resto).map(x => ({ t: '$' + x + '$', mis: misDe(ok, x) }));
          q = 'De estos subniveles, ¿cuál se llena PRIMERO (tiene menor energía)?';
          k = 'pr|' + ok + '|' + par[1] + '|' + resto.slice().sort().join(',');
        }
        return tt(R, { q, ok: '$' + ok + '$', wr, orden: true,
          why: { ok: 'Los subniveles se llenan en orden creciente de $n + l$; si empatan, va primero el de menor $n$.',
            wr: [{ t: 'Se completa cada nivel $n$, con todos sus subniveles, antes de pasar al siguiente.', mis: 'e-config-3d-antes-4s' }, { t: 'Primero se llenan todos los subniveles $s$, después todos los $p$ y luego los $d$.', mis: 'u1-aufbau' }, { t: 'Se llena primero el subnivel que admite más electrones.', mis: 'u1-aufbau' }, { t: 'Cada elemento tiene su propio orden de llenado.', mis: null }] },
          sol: 'Orden de las diagonales: ' + A.map(x => '$' + x + '$').join(', ') + '. Respuesta: $' + ok + '$ (la suma $n + l$ decide; a igual suma, primero el de menor $n$).',
          fig: null, h: H('la energía de un subnivel crece con $n + l$.', 'calcula $n + l$ de cada subnivel ($s = 0$, $p = 1$, $d = 2$, $f = 3$).', 'a igual $n + l$, va primero el de menor $n$: el $4s$ ($4 + 0$) antes que el $3d$ ($3 + 2$).'),
          key: 'au|' + k });
      } },
      // 3 · d1 · electrones de valencia (ans num)
      { d: 1, kind: 'problema', tipo: 'Electrones de valencia', micro: 'mc-valencia', gen: R => {
        const el = pk(R, ELZ(1, 56).filter(k => E.valencia(k) != null)), z = zDe(el), cf = E.config(el), v = E.valencia(el), nmax = Math.max.apply(null, cf.map(o => o.n));
        const modo = pk(R, ['el', 'cfg']), u = cf[cf.length - 1];
        const dis = [{ v: z, mis: 'e-valencia' }, { v: u.e, mis: 'e-valencia' }, { v: v + 10, mis: 'e-valencia' }, { v: 8 - v, mis: null }, { v: cf.filter(o => o.n === nmax - 1).reduce((s, o) => s + o.e, 0), mis: 'e-valencia' }].filter(x => x.v > 0 && x.v !== v);
        const q = modo === 'el' ? '¿Cuántos electrones de valencia tiene ' + quien(el) + '?' : 'Un átomo neutro tiene la configuración ' + C$(el, z > 10) + '. ¿Cuántos electrones de valencia tiene?';
        const ext = cf.filter(o => o.n === nmax);
        return num(R, { q, ans: v, u: '', ent: true, dis, fmt: v2 => nf(v2),
          sol: { qsol: true, datos: [cfgT(el, z > 10)], piden: 'Los electrones de valencia.', idea: 'Son los electrones del nivel más externo (el $n$ mayor); los de capas internas no cuentan.',
            pasos: [[T('nivel más externo: ') + 'n = ' + nmax, T('subniveles con ') + 'n = ' + nmax + ':\\ ' + ext.map(o => o.sub + '^{' + o.e + '}').join(',\\ '), T('valencia') + ' = ' + (ext.length > 1 ? ext.map(o => o.e).join(' + ') + ' = ' : '') + v]],
            res: T('electrones de valencia') + ' = ' + v, verif: 'Está en el grupo ' + E.ubicar(el).grupo + '. ✓' },
          verif: { f: 'valencia', args: [el], res: v },
          key: 'va|' + el + '|' + modo });
      } },
      // 4 · d1 · capacidades de subniveles, niveles y orbitales (concepto)
      { d: 1, kind: 'concepto', tipo: 'Capacidad de subniveles y niveles', micro: 'mc-config', gen: R => {
        const modo = pk(R, ['eNL', 'oNL', 'eN', 'oN', 'sN', 'mlL']);
        const n = R.int(1, 4), l = R.int(0, n - 1), sub = n + LETRA[l];
        let q, okV, wr, u, kk, okT;
        const W1 = (v, mis) => ({ v, mis });
        if (modo === 'eNL') { q = '¿Cuántos electrones caben como máximo en el subnivel $' + sub + '$?'; okV = 2 * (2 * l + 1); u = 'electrones'; wr = [W1(2 * l + 1, 'e-pauli'), W1(2, 'e-pauli'), W1(2 * n * n, 'u1-cuanticos'), W1(2 * l, 'u1-cuanticos'), W1(8, 'u1-cuanticos'), W1(4 * l + 4, null), W1(18, null)]; kk = sub; }
        else if (modo === 'oNL') { q = '¿Cuántos orbitales tiene el subnivel $' + sub + '$?'; okV = 2 * l + 1; u = 'orbitales'; wr = [W1(2 * (2 * l + 1), 'e-pauli'), W1(l, 'u1-cuanticos'), W1(n, 'u1-cuanticos'), W1(n * n, 'u1-cuanticos'), W1(2 * l, 'u1-cuanticos'), W1(l + 3, null), W1(9, null)]; kk = sub; }
        else if (modo === 'eN') { q = '¿Cuántos electrones caben como máximo en el nivel $n = ' + n + '$?'; okV = 2 * n * n; u = 'electrones'; wr = [W1(n * n, 'e-pauli'), W1(8, 'u1-cuanticos'), W1(2 * n, 'u1-cuanticos'), W1(n, 'u1-cuanticos'), W1(2 * n * n + 2, null), W1(6, null), W1(14, null)]; kk = n; }
        else if (modo === 'oN') { q = '¿Cuántos orbitales tiene en total el nivel $n = ' + n + '$?'; okV = n * n; u = 'orbitales'; wr = [W1(2 * n * n, 'e-pauli'), W1(n, 'u1-cuanticos'), W1(2 * n, 'u1-cuanticos'), W1(2 * n - 1, 'u1-cuanticos'), W1(n + 1, null), W1(n * n + 1, null), W1(7, null)]; kk = n; }
        else if (modo === 'sN') { q = '¿Cuántos subniveles tiene el nivel $n = ' + n + '$?'; okV = n; u = 'subniveles'; wr = [W1(n * n, 'u1-cuanticos'), W1(4, 'u1-cuanticos'), W1(n - 1, 'u1-cuanticos'), W1(2 * n, null), W1(n + 1, null), W1(2 * n * n, null), W1(3, null)]; kk = n; }
        if (modo !== 'mlL') {
          const fmtN = v => v + ' ' + (v === 1 ? { electrones: 'electrón', orbitales: 'orbital', subniveles: 'subnivel' }[u] : u);
          okT = fmtN(okV);
          wr = wr.filter(x => x.v > 0 && x.v !== okV);
          [3, 4, 5, 8, 10, 12, 16].forEach(v => { if (new Set(wr.map(x => x.v)).size < 4 && v !== okV && !wr.some(x => x.v === v)) wr.push({ v, mis: null }); });
          wr = wr.map(x => ({ t: fmtN(x.v), mis: x.mis }));
        } else {
          const L2 = R.int(0, 3), rg = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(i); return o; }, lst = a => '$m_l = ' + a.map(m => (m > 0 ? '+' : '') + m).join(',\\ ') + '$';
          q = '¿Qué valores puede tomar $m_l$ en un subnivel ' + LETRA[L2] + ' ($l = ' + L2 + '$)?';
          okT = lst(rg(-L2, L2));
          wr = [{ t: lst(rg(0, L2)), mis: 'u1-cuanticos' }, { t: lst(rg(1, L2 + 1)), mis: 'u1-cuanticos' }, { t: lst(rg(0, 2 * L2)), mis: 'u1-cuanticos' }, { t: lst(rg(-L2 - 1, L2 + 1)), mis: 'u1-cuanticos' }, { t: lst(rg(-L2, L2).filter(m => m !== 0).length ? rg(-L2, L2).filter(m => m !== 0) : [1]), mis: 'u1-cuanticos' }, { t: lst(rg(1, 2 * L2 + 1)), mis: 'u1-cuanticos' }, { t: lst(rg(-L2 - 1, L2 + 1).filter(m => m !== 0)), mis: 'u1-cuanticos' }, { t: lst(rg(0, L2 + 1)), mis: 'u1-cuanticos' }];
          kk = L2;
        }
        return tt(R, { q, ok: okT, wr,
          why: { ok: 'Para cada $l$ hay $2l + 1$ orbitales ($m_l$ de $-l$ a $+l$), en cada orbital caben 2 electrones, y el nivel $n$ tiene $n$ subniveles ($l = 0$ a $n - 1$).',
            wr: [{ t: 'Cada subnivel, sea $s$, $p$ o $d$, admite 2 electrones.', mis: 'e-pauli' }, { t: 'Un subnivel tiene tantos orbitales como el valor de $l$.', mis: 'u1-cuanticos' }, { t: 'Todos los niveles admiten 8 electrones, como en la regla del octeto.', mis: 'u1-cuanticos' }, { t: 'El número cuántico $m_l$ solo toma valores positivos.', mis: 'u1-cuanticos' }] },
          sol: 'Subnivel $l$: $2l + 1$ orbitales y $2(2l + 1)$ electrones ($s$: 1 y 2; $p$: 3 y 6; $d$: 5 y 10; $f$: 7 y 14). Nivel $n$: $n$ subniveles, $n^{2}$ orbitales y $2n^{2}$ electrones. Respuesta: ' + okT + '.',
          h: H('en cada orbital caben 2 electrones.', 'cuenta los orbitales: $2l + 1$ por subnivel, $n^{2}$ por nivel.', 'multiplica por 2 los orbitales para obtener los electrones.'),
          key: 'cap|' + modo + '|' + kk });
      } },
      // 5 · d2 · diagrama de orbitales correcto (ans orbitales)
      { d: 2, kind: 'grafica', tipo: 'Diagrama de orbitales', micro: 'mc-config', gen: R => {
        const pool = ['C', 'N', 'O', 'Si', 'P', 'S', 'Ge', 'As', 'Se', 'Ti', 'V', 'Mn', 'Fe', 'Co', 'Ni', 'Fe^2+', 'Fe^3+', 'Co^2+', 'Co^3+', 'Ni^2+', 'Ni^3+', 'Mn^2+', 'Mn^4+', 'Cr^3+'];
        const id = pk(R, pool), modo = pk(R, ['val', 'val', 'ult']), subs = modo === 'val' ? subsVal(id) : [ultimo(id).sub];
        const ok = E.orbitales(id, subs), wr = [];
        Object.keys(VIOL).filter(k => k !== 'aufbau').forEach(k => { const d = VIOL[k](ok); if (d) wr.push({ t: D$(d), mis: VMIS[k] }); });
        if (esIon(id)) E.distractoresConfig(id).filter(x => x.tipo === 'quita-3d' || x.tipo === 'sin-carga').forEach(x => wr.push({ t: D$(E.orbitales(x.cfg, subs)), mis: x.mis }));
        else [-1, 1].forEach(dz => { const o = deZ(zDe(id) + dz); if (o && E.preguntable(o, 'config') && sinExc(o)) wr.push({ t: D$(E.orbitales(o, subs)), mis: null }); });
        const cf = cfgT(id, true), nb = subs.map(s => s + ':\\ ' + (2 * LETRA.indexOf(s[1]) + 1));
        return opc(R, { q: 'Elige el diagrama de orbitales correcto ' + (subs.length > 1 ? 'de los subniveles $' + subs.join('$ y $') + '$' : 'del subnivel $' + subs[0] + '$') + ' ' + quien(id).replace(/^el /, 'del ') + ' en su estado fundamental. ' + CONV(),
          ok: D$(ok), wr, fig: { kind: 'orbitales', id, subs, vacio: true, ml: true },
          ans: { t: 'orbitales', id, subs },
          sol: { qsol: true, datos: [cf], piden: 'El diagrama de orbitales de ' + subs.map(s => '$' + s + '$').join(' y ') + '.',
            idea: 'Primero la configuración; luego cada subnivel en sus casillas: Pauli (máximo $\\uparrow\\downarrow$ por casilla), Hund (primero una flecha por casilla, todas hacia arriba) y la convención (de $m_l = -l$ a $+l$).',
            pasos: [[T('configuración: ') + cf, T('casillas por subnivel: ') + nb.join(';\\ '), subs.map(s => T('electrones en ') + s + ' = ' + (ok.find(r => r.sub === s).e)).join(';\\ ')]],
            fig: { kind: 'orbitales', id, subs, ml: true }, res: diagT(ok),
            verif: 'Hay ' + desTxt(E.desapareados(id)).replace(/^1 /, 'un ') + ' en total. ✓' },
          h: H('escribe primero la configuración' + (esIon(id) ? ' del ion: salen primero los electrones $4s$' : '') + '.', 'reparte los electrones del subnivel: una flecha hacia arriba en cada casilla de izquierda a derecha y después las flechas hacia abajo.', 'descarta los diagramas con dos flechas iguales en una casilla o con pares mientras quedan casillas vacías.'),
          key: 'orb|' + id + '|' + subs.join(',') }, 'grafica');
      } },
      // 6 · d2 · electrones desapareados (ans num)
      { d: 2, kind: 'problema', tipo: 'Electrones desapareados', micro: 'mc-config', gen: R => {
        const id = pk(R, ELZ(1, 36).concat(TRANS_IONES, TRANS_IONES, ['O^2-', 'N^3-', 'Na^+', 'S^2-'])), k = E.desapareados(id), cf = E.config(id);
        const dis = [];
        if (esIon(id)) {
          E.distractoresConfig(id).forEach(x => { if (x.tipo === 'quita-3d' || x.tipo === 'sin-carga') dis.push({ v: E.desapareados(x.cfg), mis: x.mis }); });
        }
        dis.push({ v: desapParPrimero(id), mis: 'e-hund' }, { v: cf[cf.length - 1].e, mis: 'e-hund' }, { v: E.electrones(id) % 2, mis: 'u1-par-diamagnetico' }, { v: k + 1, mis: null }, { v: k + 2, mis: null }, { v: k - 1, mis: null });
        const sv = subsVal(id), rows = E.orbitales(id, sv);
        return num(R, { q: '¿Cuántos electrones desapareados tiene ' + quien(id) + ' en su estado fundamental?', ans: k, u: '', ent: true, noNeg: true, dis: dis.filter(x => x.v >= 0 && x.v !== k), fmt: v => nf(v),
          sol: { qsol: true, datos: [T('electrones') + ' = ' + E.electrones(id)], piden: 'Los electrones desapareados.', idea: 'Escribe la configuración y dibuja solo los subniveles incompletos con la regla de Hund: una flecha por casilla antes de aparear.',
            pasos: [[T('configuración: ') + cfgT(id, true), T('diagrama: ') + diagT(rows), T('desapareados') + ' = ' + k]],
            fig: { kind: 'orbitales', id, subs: sv }, res: T('desapareados') + ' = ' + k, verif: 'Los subniveles llenos no aportan desapareados. ✓' },
          verif: { f: 'desapareados', args: [id], res: k },
          key: 'de|' + id });
      } },
      // 7 · d2 · configuración de iones de transición (concepto; spec §3: Fe2+ quita 3d)
      { d: 2, kind: 'concepto', tipo: 'Configuración de cationes de transición', micro: 'mc-config', gen: R => {
        const id = pk(R, TRANS_IONES), el = elDe(id), q0 = E.especie(id).carga, ne = E.electrones(id), modo = pk(R, ['cfgA', 'cfgC', 'sale']);
        const WHY = { ok: 'Al formar un catión salen primero los electrones del nivel con $n$ mayor (el $4s$), aunque al llenar el átomo el $4s$ entre antes que el $3d$.',
          wr: [{ t: 'Salen primero los últimos electrones que entraron por las diagonales, es decir, los $3d$.', mis: 'm-fe2-quita-3d' }, { t: 'El ion conserva la configuración del átomo neutro: la carga solo cambia el núcleo.', mis: 'u1-ion-protones' }, { t: 'Un catión se forma ganando electrones en el $3d$.', mis: 'e-electrones-ion' }, { t: 'Salen primero los electrones apareados porque se repelen más.', mis: 'e-hund' }] };
        let q, ok, wr;
        if (modo !== 'sale') {
          const ab = modo === 'cfgA';
          ok = C$(id, ab);
          wr = E.distractoresConfig(id, { abreviada: ab }).map(x => ({ t: '$' + x.t + '$', mis: x.mis }));
          if (ne - 20 >= 0 && ne - 20 <= 10) wr.push({ t: C$(cpC(E.config('Ar')).concat([mkS('4s', 2), mkS('3d', ne - 20)]), ab), mis: 'm-fe2-quita-3d' });
          if (q0 >= 2) { const b = E.config(el), m = cpC(b), s4 = m.find(o => o.sub === '4s'), d3 = m.find(o => o.sub === '3d'); if (s4 && d3 && s4.e >= 1 && d3.e >= q0 - 1) { s4.e -= 1; d3.e -= q0 - 1; wr.push({ t: C$(m, ab), mis: 'm-fe2-quita-3d' }); } }
          q = '¿Cuál es la configuración electrónica ' + (ab ? 'abreviada ' : 'completa ') + '' + quien(id).replace(/^el /, 'del ') + '? El átomo neutro es ' + C$(el, true) + '.';
        } else {
          const base = E.config(el), ion = E.config(id), mapa = c => { const o = {}; c.forEach(x => { o[x.sub] = x.e; }); return o; }, mb = mapa(base), mi = mapa(ion);
          const pierde = m2 => Object.keys(mb).map(s => [s, mb[s] - (m2[s] || 0)]).filter(x => x[1] > 0);
          const txt = l2 => 'Pierde ' + l2.map(x => (x[1] === 1 ? '1 electrón' : x[1] + ' electrones') + ' del $' + x[0] + '$').join(' y ');
          ok = txt(pierde(mi));
          const qd = E.distractoresConfig(id).find(x => x.tipo === 'quita-3d');
          wr = [];
          if (qd) wr.push({ t: txt(pierde(mapa(qd.cfg))), mis: 'm-fe2-quita-3d' });
          wr.push({ t: 'Pierde ' + q0 + ' electrones del $3d$'.replace(/^(\d) electrones/, '$1 electrones'), mis: 'm-fe2-quita-3d' });
          if (q0 > 1) wr.push({ t: 'Pierde ' + q0 + ' electrones del $4s$', mis: 'e-pauli' });
          wr.push({ t: 'No pierde electrones: solo cambia la carga del núcleo', mis: 'u1-ion-protones' });
          wr.push({ t: 'Gana ' + (q0 === 1 ? '1 electrón' : q0 + ' electrones') + ' en el $3d$', mis: 'e-electrones-ion' }, { t: 'Pierde ' + (q0 === 1 ? '1 protón' : q0 + ' protones') + ' del núcleo', mis: 'u1-ion-protones' });
          if (q0 >= 2) wr.push({ t: 'Pierde 1 electrón del $4s$ y ' + (q0 - 1 === 1 ? '1 electrón' : (q0 - 1) + ' electrones') + ' del $3d$', mis: 'm-fe2-quita-3d' });
          wr = wr.map(x => ({ t: x.t.replace('Pierde 1 electrones', 'Pierde 1 electrón'), mis: x.mis }));
          q = 'El ' + nomEl(el) + ' es ' + C$(el, true) + '. ¿Qué electrones pierde el átomo al formar el ion ' + F(id) + '?';
        }
        return tt(R, { q, ok, wr, why: WHY,
          sol: 'Átomo: ' + C$(el, true) + '. Para formar ' + F(id) + ' salen ' + q0 + ' electrones, primero los del nivel con $n$ mayor ($4s$) y después los $3d$: ' + C$(id, true) + '.',
          key: 'ion|' + id + '|' + modo });
      } },
      // 8 · d2 · números cuánticos del electrón diferencial
      { d: 2, kind: 'problema', tipo: 'Números cuánticos del electrón diferencial', micro: 'mc-config', gen: R => {
        const el = pk(R, ELQ()), z = zDe(el), qq = E.cuanticos(el), u = ultimo(el), wr = [];
        CONV_ALT.forEach(c => wr.push({ t: '$' + qT(E.cuanticos(el, c)) + '$', mis: 'u1-convencion' }));
        wr.push({ t: '$' + qT({ n: qq.n, l: qq.l + 1, ml: qq.ml, ms: qq.ms }) + '$', mis: 'u1-cuanticos' });
        if (qq.l === 2) wr.push({ t: '$' + qT({ n: qq.n + 1, l: qq.l, ml: qq.ml, ms: qq.ms }) + '$', mis: 'u1-cuanticos' });
        wr.push({ t: '$' + qT({ n: qq.n, l: qq.l, ml: qq.l + 1, ms: qq.ms }) + '$', mis: 'u1-cuanticos' });
        [-1, 1].forEach(dz => { const o = deZ(z + dz); if (o && E.preguntable(o, 'cuanticos')) wr.push({ t: '$' + qT(E.cuanticos(o)) + '$', mis: null }); });
        wr.push({ t: '$' + qT({ n: qq.n + 1, l: qq.l, ml: qq.ml, ms: qq.ms }) + '$', mis: null });
        const rows = E.orbitales(el, [u.sub]);
        return opc(R, { q: 'Considera el electrón diferencial (el último que entra según las diagonales) ' + quien(el).replace(/^el /, 'del ') + '. ' + CONV() + ' ¿Cuáles son sus números cuánticos $(n,\\ l,\\ m_l,\\ m_s)$?',
          ok: '$' + qT(qq) + '$', wr, orden: true,
          sol: { qsol: true, datos: [cfgT(el, true)], piden: 'Los números cuánticos del último electrón.', idea: 'El último subnivel da $n$ y $l$; la casilla donde cae el último electrón da $m_l$; si es el primero o el segundo de su casilla da $m_s$.',
            pasos: [[T('último subnivel: ') + u.sub + '^{' + u.e + '}\\ \\Rightarrow\\ n = ' + qq.n + ',\\ l = ' + qq.l, T('diagrama: ') + diagT(rows), T('último electrón: ') + 'm_l = ' + qq.ml + ',\\ m_s = ' + msT(qq.ms)]],
            fig: { kind: 'orbitales', id: el, subs: [u.sub], ml: true }, res: E.cuanticosTex(qq), verif: '$l < n$ y $-l \\le m_l \\le +l$. ✓' },
          verif: { f: 'cuanticos', args: [el], res: qq },
          h: H('el electrón diferencial está en el último subnivel de la configuración.', 'dibuja ese subnivel con la convención: casillas de $m_l = -l$ a $+l$, primero flechas hacia arriba.', 'si el último electrón queda solo en su casilla, $m_s = +\\tfrac{1}{2}$; si completa un par, $m_s = -\\tfrac{1}{2}$.'),
          key: 'qn|' + el }, 'problema');
      } },
      // 9 · d2 · paramagnético o diamagnético (concepto)
      { d: 2, kind: 'concepto', tipo: 'Magnetismo', micro: 'mc-config', gen: R => {
        const id = pk(R, ELZ(1, 36).concat(TRANS_IONES, MAIN_IONES)), k = E.desapareados(id), mag = E.magnetismo(id), ne = E.electrones(id), cf = E.config(id);
        let ok; const wr = [];
        if (k > 0) {
          ok = 'Paramagnético: tiene ' + desTxt(k);
          wr.push({ t: 'Diamagnético: todos sus electrones están apareados', mis: 'e-hund' });
          if (ne % 2 === 0) wr.push({ t: 'Diamagnético: tiene un número par de electrones', mis: 'u1-par-diamagnetico' });
          const pp = desapParPrimero(id); if (pp > 0 && pp !== k) wr.push({ t: 'Paramagnético: tiene ' + desTxt(pp), mis: 'e-hund' });
          const qd = esIon(id) ? E.distractoresConfig(id).find(x => x.tipo === 'quita-3d') : null; if (qd && E.desapareados(qd.cfg) !== k && E.desapareados(qd.cfg) > 0) wr.push({ t: 'Paramagnético: tiene ' + desTxt(E.desapareados(qd.cfg)), mis: 'm-fe2-quita-3d' });
          [k + 1, k + 2, k - 1, k + 3].filter(x => x > 0).forEach(x => wr.push({ t: 'Paramagnético: tiene ' + desTxt(x), mis: null }));
        } else {
          ok = 'Diamagnético: todos sus electrones están apareados';
          wr.push({ t: 'Paramagnético: tiene ' + desTxt(cf[cf.length - 1].e % 2 ? 1 : 2), mis: 'e-hund' });
          wr.push({ t: 'Paramagnético: tiene ' + desTxt(cf[cf.length - 1].l > 0 ? 2 * cf[cf.length - 1].l + 1 : 1), mis: 'e-hund' });
          if (esIon(id)) wr.push({ t: 'Paramagnético: como es un ion, su carga lo hace atraído por el imán', mis: 'e-electrones-ion' });
          else wr.push({ t: 'Paramagnético: todo átomo con electrones es atraído por un imán', mis: null });
          wr.push({ t: 'Diamagnético: tiene ' + desTxt(2), mis: 'u1-par-diamagnetico' }, { t: 'Paramagnético: tiene ' + desTxt(3), mis: null });
        }
        const sv = subsVal(id);
        return tt(R, { q: '¿' + quien(id).replace(/^el /, 'El ') + ' es paramagnético o diamagnético en su estado fundamental?', ok, wr, orden: true,
          why: { ok: 'Una especie es paramagnética si tiene al menos un electrón desapareado; si todos están apareados, es diamagnética.',
            wr: [{ t: 'Toda especie con un número par de electrones es diamagnética.', mis: 'u1-par-diamagnetico' }, { t: 'Es paramagnética toda especie con electrones en subniveles $p$ o $d$.', mis: null }, { t: 'El magnetismo depende de la carga: los iones son paramagnéticos.', mis: 'e-electrones-ion' }, { t: 'En un subnivel incompleto los electrones se aparean antes de ocupar casillas vacías.', mis: 'e-hund' }] },
          sol: 'Configuración: ' + C$(id, true) + '. Diagrama: ' + D$(E.orbitales(id, sv)) + ': ' + desTxt(k) + ', así que es ' + mag + '.',
          fig: null, verif: { f: 'magnetismo', args: [id], res: mag },
          h: H('el magnetismo depende de los electrones desapareados.', 'escribe la configuración y dibuja los subniveles incompletos.', 'con al menos un electrón desapareado es paramagnético.'),
          key: 'mg|' + id });
      } },
      // 10 · d2 · configuración abreviada (ans config abreviada)
      { d: 2, kind: 'grafica', tipo: 'Configuración abreviada', micro: 'mc-config', gen: R => {
        const id = pk(R, ELZ(11, 56).concat(['Fe^2+', 'Fe^3+', 'Co^2+', 'Ni^2+', 'Mn^2+', 'Zn^2+'])), el = elDe(id), ok = cfgT(id, true);
        const m = /^\[\\mathrm\{([A-Za-z]+)\}\]\\,(.*)$/.exec(ok), core = m[1], resto = m[2], ig = GASES.indexOf(core), wr = [];
        E.distractoresConfig(id, { abreviada: true }).forEach(x => wr.push({ t: '$' + x.t + '$', mis: x.mis }));
        if (GASES[ig + 1]) wr.push({ t: '$[\\mathrm{' + GASES[ig + 1] + '}]\\,' + resto + '$', mis: 'u1-nucleo' });
        if (ig > 0) wr.push({ t: '$[\\mathrm{' + GASES[ig - 1] + '}]\\,' + resto + '$', mis: 'u1-nucleo' });
        const gc = E.config(core), nmax = Math.max.apply(null, gc.map(o => o.n)), cap = gc.filter(o => o.n === nmax);
        wr.push({ t: '$[\\mathrm{' + core + '}]\\,' + cap.map(o => o.sub + '^{' + o.e + '}').join('\\,') + '\\,' + resto + '$', mis: 'u1-nucleo' });
        const zc = zDe(core), ne = E.electrones(id);
        return opc(R, { q: 'Elige la configuración electrónica abreviada ' + quien(id).replace(/^el /, 'del ') + '. Usa la tabla para ubicar el gas noble anterior.',
          ok: '$' + ok + '$', wr, fig: { kind: 'tablaPeriodica', resaltar: [el, core] },
          ans: { t: 'config', id, abreviada: true }, verif: { f: 'configTex', args: [id, { abreviada: true }], res: ok },
          sol: { qsol: true, datos: [T('electrones') + ' = ' + ne, T('gas noble anterior: ') + '\\mathrm{' + core + '}\\ (' + zc + ')'], piden: 'La configuración abreviada.',
            idea: 'El gas noble entre corchetes reemplaza todos sus subniveles; después se escriben solo los ' + (ne - zc) + ' electrones que faltan, por las diagonales.',
            pasos: [[T('faltan: ') + ne + ' - ' + zc + ' = ' + (ne - zc), T('se agregan: ') + resto]], res: ok,
            verif: '$' + zc + ' + ' + (ne - zc) + ' = ' + ne + '$ electrones. ✓' },
          h: H('el gas noble va entre corchetes y es el anterior a la especie.', 'resta los electrones del gas noble a los de la especie.', 'escribe los electrones que faltan sin repetir los subniveles del gas noble.'),
          key: 'ab|' + id }, 'grafica');
      } },
      // 11 · d3 · configuración, desapareados y magnetismo (pasos)
      { d: 3, kind: 'pasos', tipo: 'Configuración, desapareados y magnetismo', micro: 'mc-config', gen: R => {
        const id = pk(R, TRANS_IONES.concat(['Sc', 'Ti', 'V', 'Mn', 'Fe', 'Co', 'Ni', 'Zn', 'Ga', 'Ge', 'As', 'Se', 'Br', 'C', 'N', 'O', 'Si', 'P', 'S', 'Cl', 'F', 'Al', 'B'])), k = E.desapareados(id), mag = E.magnetismo(id);
        const ab = zDe(elDe(id)) > 10, cf = E.config(id);
        const combo = (c, kk, mg) => '$' + cfgT(c, ab) + '$; ' + desTxt(kk) + '; ' + mg;
        const ok = combo(id, k, mag), wr = [];
        if (esIon(id)) E.distractoresConfig(id).filter(x => x.tipo === 'quita-3d' || x.tipo === 'sin-carga').forEach(x => { const kk = E.desapareados(x.cfg); wr.push({ t: combo(x.cfg, kk, E.magnetismo(x.cfg)), mis: x.mis }); });
        const pp = desapParPrimero(id);
        if (pp !== k) wr.push({ t: combo(id, pp, pp ? 'paramagnético' : 'diamagnético'), mis: 'e-hund' });
        if (k > 0 && E.electrones(id) % 2 === 0) wr.push({ t: combo(id, k, 'diamagnético'), mis: 'u1-par-diamagnetico' });
        if (k === 0) wr.push({ t: combo(id, 0, 'paramagnético'), mis: 'u1-par-diamagnetico' });
        const ue = cf[cf.length - 1].e; if (ue !== k) wr.push({ t: combo(id, ue, 'paramagnético'), mis: 'e-hund' });
        if (!esIon(id)) E.distractoresConfig(id).filter(x => x.tipo === '3d-antes-4s' || x.tipo === 'z-mas-1').forEach(x => { const kk = E.desapareados(x.cfg); wr.push({ t: combo(x.cfg, kk, E.magnetismo(x.cfg)), mis: x.mis }); });
        if (!esIon(id)) E.distractoresConfig(id).filter(x => x.tipo === 'z-menos-1').forEach(x => { const kk = E.desapareados(x.cfg); wr.push({ t: combo(x.cfg, kk, E.magnetismo(x.cfg)), mis: x.mis }); });
        wr.push({ t: combo(id, k + 1, 'paramagnético'), mis: null }, { t: combo(id, k, k ? 'diamagnético' : 'paramagnético'), mis: null }, { t: combo(id, k + 2, 'paramagnético'), mis: null });
        const sv = subsVal(id), rows = E.orbitales(id, sv);
        return opc(R, { q: 'Para ' + quien(id) + ': (1) escribe su configuración ' + (ab ? 'abreviada' : 'electrónica') + ', (2) cuenta sus electrones desapareados y (3) decide si es paramagnético o diamagnético. ¿Qué opción reúne los tres resultados?',
          ok, wr, orden: true,
          sol: { qsol: true, datos: [T('electrones') + ' = ' + E.electrones(id)], piden: 'Configuración, electrones desapareados y magnetismo.',
            idea: (esIon(id) && E.especie(id).carga > 0 ? 'Configuración del átomo neutro y luego se quitan primero los electrones del nivel con $n$ mayor. ' : '') + 'Los desapareados se cuentan con el diagrama de orbitales (Hund).',
            pasos: [[T('(1)\\ ') + cfgT(id, ab), T('(2)\\ ') + diagT(rows) + '\\ \\Rightarrow\\ ' + k, T('(3)\\ ') + T(mag)]],
            fig: { kind: 'orbitales', id, subs: sv }, res: cfgT(id, ab) + ';\\ ' + k + ';\\ ' + T(mag), verif: (k ? 'Con electrones desapareados la especie es atraída por un imán. ✓' : 'Todos los electrones están apareados. ✓') },
          h: H('primero la configuración, luego el diagrama del subnivel incompleto.', (esIon(id) && E.especie(id).carga > 0 ? 'en un catión salen primero los electrones $4s$; ' : '') + 'reparte las flechas con la regla de Hund.', 'paramagnético si queda al menos un electrón desapareado, sin importar si el total es par.'),
          key: 'cm|' + id }, 'pasos');
      } },
      // 12 · d3 · excepciones: cromo y cobre (concepto)
      { d: 3, kind: 'concepto', tipo: 'Excepciones: cromo y cobre', micro: 'mc-config', gen: R => {
        const modo = pk(R, ['cfg', 'cfg', 'ion', 'cual', 'desap']);
        const WHY = { ok: 'Un subnivel $d$ semilleno ($d^{5}$) o lleno ($d^{10}$) es especialmente estable; por eso en el cromo y el cobre un electrón del $4s$ pasa al $3d$. En el temario solo esos dos son excepciones.',
          wr: [{ t: 'Todos los metales de transición pasan un electrón del $4s$ al $3d$.', mis: 'u1-excepcion' }, { t: 'El $3d$ se llena antes que el $4s$ en todos los elementos.', mis: 'e-config-3d-antes-4s' }, { t: 'El $4s$ admite un solo electrón en los metales de transición.', mis: 'e-pauli' }, { t: 'Los electrones se reparten para que el total de cada subnivel sea par.', mis: 'u1-par-diamagnetico' }] };
        let q, ok, wr, k;
        if (modo === 'cfg' || modo === 'ion') {
          const id = modo === 'cfg' ? pk(R, ['Cr', 'Cu']) : pk(R, ['Cu^+', 'Cu^2+', 'Cr^3+']), ab = R.int(0, 1) === 1, el = elDe(id);
          ok = C$(id, ab);
          wr = E.distractoresConfig(id, { abreviada: ab }).map(x => ({ t: '$' + x.t + '$', mis: x.tipo === 'sin-excepcion' ? 'u1-excepcion' : x.mis }));
          const ar0 = cpC(E.config('Ar')), ne = E.electrones(id);
          if (modo === 'cfg') { wr.push({ t: C$(ar0.concat([mkS('3d', ne - 18)]), ab), mis: 'u1-excepcion' }); wr.push({ t: C$(ar0.concat([mkS('4s', 2), mkS('3d', ne - 20)]), ab), mis: 'u1-excepcion' }); }
          else { if (ne - 20 >= 0) wr.push({ t: C$(ar0.concat([mkS('4s', 2), mkS('3d', ne - 20)]), ab), mis: 'm-fe2-quita-3d' }); wr.push({ t: C$(ar0.concat([mkS('4s', 1), mkS('3d', ne - 19)]), ab), mis: 'm-fe2-quita-3d' }); }
          q = '¿Cuál es la configuración electrónica ' + (ab ? 'abreviada' : 'completa') + ' ' + quien(id).replace(/^el /, 'del ') + '?' + (modo === 'ion' ? ' Recuerda que el ' + nomEl(el) + ' es una excepción.' : '');
          k = id + '|' + ab;
        } else if (modo === 'cual') {
          const okE = pk(R, ['Cr', 'Cu']), otros = shuf(R, ['Sc', 'Ti', 'V', 'Mn', 'Fe', 'Co', 'Ni', 'Zn', 'Ca', 'Ga']).slice(0, 5);
          ok = elOp(okE); wr = otros.map(x => ({ t: elOp(x), mis: 'u1-excepcion' }));
          q = '¿Cuál de estos elementos NO sigue la regla de las diagonales en su configuración electrónica?';
          k = okE + '|' + otros.slice().sort().join(',');
        } else {
          const el = pk(R, ['Cr', 'Cu']), kk = E.desapareados(el), kauf = E.desapareados(E.distractoresConfig(el).find(x => x.tipo === 'sin-excepcion').cfg);
          ok = desTxt(kk);
          wr = [{ t: desTxt(kauf), mis: 'u1-excepcion' }, { t: desTxt(0), mis: 'u1-par-diamagnetico' }, { t: desTxt(kk === 6 ? 5 : 2), mis: 'e-hund' }, { t: desTxt(kk === 6 ? 2 : 3), mis: null }, { t: desTxt(kk === 6 ? 1 : 5), mis: null }];
          q = '¿Cuántos electrones desapareados tiene ' + quien(el) + ' en su estado fundamental?';
          k = 'd|' + el;
        }
        return tt(R, { q, ok, wr, why: WHY,
          sol: '$\\ce{Cr}$: $' + cfgT('Cr', true) + '$ (6 desapareados) y $\\ce{Cu}$: $' + cfgT('Cu', true) + '$ (1 desapareado): un electrón $4s$ pasa al $3d$ para dejarlo semilleno o lleno. Los iones se forman desde esa configuración quitando primero el $4s$. Respuesta: ' + ok + '.',
          key: 'ex|' + modo + '|' + k });
      } },
      // 13 · d3 · elemento a partir de los números cuánticos (ans formula)
      { d: 3, kind: 'pasos', tipo: 'Elemento a partir de los números cuánticos', micro: 'mc-config', gen: R => {
        const el = pk(R, ELQ().filter(k => zDe(k) >= 2 && zDe(k) <= 38)), z = zDe(el), qq = E.cuanticos(el), u = ultimo(el), wr = [];
        CONV_ALT.forEach(c => { const o = E.desdeCuanticos(qq, c); if (o && o !== el) wr.push({ t: elOp(o), mis: 'u1-convencion' }); });
        const o2 = E.desdeCuanticos({ n: qq.n, l: qq.l, ml: qq.ml, ms: -qq.ms }); if (o2 && o2 !== el) wr.push({ t: elOp(o2), mis: 'u1-cuanticos' });
        if (qq.l === 2) { const o3 = E.desdeCuanticos({ n: qq.n + 1, l: qq.l, ml: qq.ml, ms: qq.ms }); if (o3) wr.push({ t: elOp(o3), mis: 'u1-cuanticos' }); }
        [-1, 1, -2, 2, -3, 3, -4].forEach(dz => { const o = deZ(z + dz); if (o) wr.push({ t: elOp(o), mis: null }); });
        const rows = E.orbitales(el, [u.sub]), ant = E.config(el).slice(0, -1).reduce((s, o) => s + o.e, 0);
        return opc(R, { q: 'El electrón diferencial (el último que entra según las diagonales) de un átomo neutro tiene los números cuánticos $' + E.cuanticosTex(qq) + '$. ' + CONV() + ' ¿Qué elemento es?',
          ok: elOp(el), wr, orden: true, ans: { t: 'formula', id: el }, verif: { f: 'desdeCuanticos', args: [qq], res: el },
          sol: { qsol: true, datos: ['n = ' + qq.n, 'l = ' + qq.l, 'm_l = ' + qq.ml, 'm_s = ' + msT(qq.ms)], piden: 'El elemento.',
            idea: '$n$ y $l$ dan el subnivel; $m_l$ y $m_s$ dicen en qué casilla y con qué flecha entró el último electrón, y con eso cuántos electrones tiene ese subnivel.',
            pasos: [[T('subnivel: ') + 'n = ' + qq.n + ',\\ l = ' + qq.l + '\\ \\Rightarrow\\ ' + u.sub, T('casilla y flecha: ') + diagT(rows) + '\\ \\Rightarrow\\ ' + u.sub + '^{' + u.e + '}', T('electrones antes del ') + u.sub + ' = ' + ant + ';\\ Z = ' + ant + ' + ' + u.e + ' = ' + z]],
            fig: { kind: 'orbitales', id: el, subs: [u.sub], ml: true }, res: '\\ce{' + el + '}\\ (Z = ' + z + ')', verif: 'Con ' + F(el) + ' el último electrón cae en esa casilla con esa flecha. ✓' },
          h: H('$n$ y $l$ te dicen el subnivel ($l = 0$: $s$; $1$: $p$; $2$: $d$).', 'dibuja las casillas de $m_l = -l$ a $+l$ y llénalas con la convención hasta llegar a la casilla y la flecha dadas.', 'suma los electrones de los subniveles anteriores más los de ese subnivel: eso es $Z$.'),
          key: 'dq|' + el }, 'pasos');
      } },
      // 14 · d3 · contar electrones con un número cuántico dado (ans num)
      { d: 3, kind: 'pasos', tipo: 'Electrones con un número cuántico dado', micro: 'mc-config', gen: R => {
        const el = pk(R, ELZ(5, 36)), z = zDe(el), cf = E.config(el), modo = pk(R, ['l', 'n', 'ms', 'ml0']);
        const rows = E.orbitales(el, cf.map(o => o.sub));
        let q, ans, dis, pas, P;
        const suma = f => cf.filter(f).reduce((s, o) => s + o.e, 0);
        if (modo === 'l') {
          const ls = Array.from(new Set(cf.map(o => o.l))), L2 = pk(R, ls);
          ans = suma(o => o.l === L2);
          P = 'electrones con $l = ' + L2 + '$';
          dis = [0, 1, 2].filter(x => x !== L2).map(x => ({ v: suma(o => o.l === x), mis: 'u1-cuanticos' })).concat([{ v: cf.filter(o => o.l === L2).length, mis: null }, { v: 2 * (2 * L2 + 1), mis: 'u1-cuanticos' }, { v: z, mis: null }]);
          pas = [T('subniveles con ') + 'l = ' + L2 + ' (' + LETRA[L2] + '):\\ ' + cf.filter(o => o.l === L2).map(o => o.sub + '^{' + o.e + '}').join(',\\ '), T('total') + ' = ' + (cf.filter(o => o.l === L2).length > 1 ? cf.filter(o => o.l === L2).map(o => o.e).join(' + ') + ' = ' : '') + ans];
        } else if (modo === 'n') {
          const ns = Array.from(new Set(cf.map(o => o.n))), N = pk(R, ns);
          ans = suma(o => o.n === N);
          P = 'electrones con $n = ' + N + '$';
          const d3 = suma(o => o.sub === '3d');
          dis = [{ v: 2 * N * N, mis: 'u1-cuanticos' }, { v: suma(o => o.n <= N), mis: null }, { v: suma(o => o.n === N + 1) || ans + 2, mis: null }, { v: cf.filter(o => o.n === N).slice(-1)[0].e, mis: 'e-valencia' }];
          if (d3 && N === 4) dis.unshift({ v: ans + d3, mis: 'e-config-3d-antes-4s' });
          if (d3 && N === 3) dis.unshift({ v: ans - d3, mis: 'e-config-3d-antes-4s' });
          pas = [T('subniveles con ') + 'n = ' + N + ':\\ ' + cf.filter(o => o.n === N).map(o => o.sub + '^{' + o.e + '}').join(',\\ '), T('total') + ' = ' + (cf.filter(o => o.n === N).length > 1 ? cf.filter(o => o.n === N).map(o => o.e).join(' + ') + ' = ' : '') + ans];
        } else if (modo === 'ms') {
          ans = rows.reduce((s, r) => s + r.cajas.filter(b => b.length > 0).length, 0);
          P = 'electrones con $m_s = +\\tfrac{1}{2}$';
          dis = [{ v: z - ans, mis: 'u1-convencion' }, { v: E.desapareados(el), mis: 'e-hund' }, { v: z, mis: null }, { v: Math.ceil(z / 2) + 1, mis: null }, { v: ans + 1, mis: null }];
          pas = [T('cada casilla ocupada tiene un ') + '\\uparrow\\ (m_s = +\\tfrac{1}{2})', rows.map(r => r.sub + ':\\ ' + r.cajas.filter(b => b.length).length).join(',\\ '), T('total') + ' = ' + ans];
        } else {
          ans = rows.reduce((s, r) => s + r.cajas[r.ml.indexOf(0)].length, 0);
          P = 'electrones con $m_l = 0$';
          dis = [{ v: suma(o => o.l === 0), mis: 'u1-cuanticos' }, { v: cf.length, mis: 'e-pauli' }, { v: 2 * cf.length, mis: 'u1-cuanticos' }, { v: ans + 1, mis: null }, { v: ans - 1, mis: null }];
          pas = [T('en cada subnivel hay una sola casilla con ') + 'm_l = 0', rows.map(r => r.sub + ':\\ ' + r.cajas[r.ml.indexOf(0)].length).join(',\\ '), T('total') + ' = ' + ans];
        }
        const conv = modo === 'ms' || modo === 'ml0' ? ' ' + CONV() : '';
        return num(R, { q: 'En el átomo de ' + nomEl(el) + ' (' + F(el) + ', $Z = ' + z + '$) en su estado fundamental, ¿cuántos ' + P + ' hay?' + conv, ans, u: '', ent: true, dis: dis.filter(x => x.v > 0 && x.v !== ans), fmt: v => nf(v),
          sol: { qsol: true, datos: [cfgT(el)], piden: 'Los ' + P + '.', idea: modo === 'l' ? '$l$ identifica el tipo de subnivel: $s = 0$, $p = 1$, $d = 2$.' : modo === 'n' ? '$n$ es el número delante del subnivel: el $3d$ es del nivel 3, aunque se llene después del $4s$.' : modo === 'ms' ? 'Con la convención, el primer electrón de cada casilla es $\\uparrow$ ($m_s = +\\tfrac{1}{2}$): hay tantos como casillas ocupadas.' : 'Cada subnivel tiene exactamente una casilla con $m_l = 0$ (la del centro); se suman los electrones de esas casillas.',
            pasos: [pas], res: T('respuesta') + ' = ' + ans, verif: 'El total no supera $Z = ' + z + '$. ✓' },
          key: 'ct|' + el + '|' + modo + '|' + P });
      } },
      // 15 · d1 · diagrama de orbitales sin nombre → elemento (ans formula)
      { d: 1, kind: 'grafica', tipo: 'Elemento a partir de su diagrama de orbitales', micro: 'mc-config', gen: R => {
        const modo = pk(R, ['todo', 'val']), el = pk(R, modo === 'todo' ? ELZ(3, 20) : ELZ(11, 36)), z = zDe(el), cf = E.config(el);
        const core = E.nucleo(el), subs = modo === 'todo' ? cf.map(o => o.sub) : E.orbitales(el).map(r => r.sub), zc = core ? zDe(core) : 0;
        const rows = E.orbitales(el, subs), cajas = rows.reduce((s, r) => s + r.cajas.length, 0), arriba = rows.reduce((s, r) => s + r.cajas.filter(b => b.length).length, 0), vis = rows.reduce((s, r) => s + r.e, 0);
        const wr = [];
        [-1, 1, -2, 2].forEach(dz => { const o = deZ(z + dz); if (o) wr.push({ t: elOp(o), mis: null }); });
        [(modo === 'todo' ? 0 : zc) + cajas, (modo === 'todo' ? 0 : zc) + arriba, vis].forEach(zz => { const o = deZ(zz); if (o && zz !== z) wr.push({ t: elOp(o), mis: zz === vis ? 'u1-nucleo' : 'e-pauli' }); });
        return opc(R, { q: modo === 'todo' ? 'El diagrama muestra TODOS los electrones de un átomo neutro en su estado fundamental. ¿De qué elemento se trata?' : 'El diagrama muestra los electrones que siguen al núcleo de gas noble $[\\mathrm{' + core + '}]$ de un átomo neutro en su estado fundamental. ¿De qué elemento se trata?',
          ok: elOp(el), wr, fig: { kind: 'orbitales', id: el, subs, oculto: true },
          ans: { t: 'formula', id: el },
          sol: { qsol: true, datos: modo === 'todo' ? [T('flechas en el diagrama') + ' = ' + vis] : ['[\\mathrm{' + core + '}] = ' + zc + '\\ ' + T('electrones'), T('flechas en el diagrama') + ' = ' + vis], piden: 'El elemento.',
            idea: 'Cada flecha es un electrón. En un átomo neutro, el total de electrones es $Z$.',
            pasos: [[(modo === 'todo' ? '' : zc + ' + ') + rows.map(r => r.e).join(' + ') + ' = ' + z, 'Z = ' + z + '\\ \\Rightarrow\\ \\ce{' + el + '}']], res: '\\ce{' + el + '}\\ (Z = ' + z + ')', verif: 'Configuración: ' + C$(el, modo !== 'todo') + '. ✓' },
          h: H('cada flecha es un electrón, no cada casilla.', 'cuenta todas las flechas' + (modo === 'todo' ? '' : ' y suma los electrones del gas noble') + '.', 'en un átomo neutro el número de electrones es $Z$: búscalo en la tabla.'),
          key: 'od|' + el + '|' + modo }, 'grafica');
      } },
      // 16 · d3 · radiación electromagnética (solo con activar.radiacionEM)
      { d: 3, kind: 'problema', tipo: 'Longitud de onda, frecuencia y energía', act: 'radiacionEM', gen: R => {
        const LAM = [150, 200, 250, 300, 400, 500, 600, 750], lam = pk(R, LAM), nu = Q.clean(3e8 / (lam * 1e-9)), Ej = 6.6e-34 * nu, modo = pk(R, ['nu', 'E', 'lam', 'Elam']);
        // Notación científica sin Q.clean (las energías son del orden de 10^-19 J); las energías se pasan a num() en unidades de 10^-19 J.
        const sci = v => { const e = Math.floor(Math.log10(Math.abs(v)) + 1e-9); let m = Math.round(v / Math.pow(10, e) * 100) / 100; return (m === Math.round(m) ? nf(m) : L.n(m, decs(m) > 2 ? 2 : decs(m))) + '\\times 10^{' + e + '}'; };
        const EU = 1e-19;
        let q, ans, u, uAns, dis, pas, P;
        const cH = 'c = 3{,}0 \\times 10^{8}\\ \\mathrm{m/s}', hH = 'h = 6{,}6 \\times 10^{-34}\\ \\mathrm{J\\,s}';
        if (modo === 'nu') {
          q = 'Una radiación tiene una longitud de onda de $' + lam + '\\ \\mathrm{nm}$. ¿Cuál es su frecuencia? Usa $' + cH + '$.'; ans = nu; u = 'Hz'; uAns = ''; P = 'La frecuencia.';
          dis = [{ v: 3e8 / lam, mis: 'e-prefijo' }, { v: nu / 10, mis: null }, { v: nu * 100, mis: null }, { v: nu * 10, mis: null }];
          pas = ['\\lambda = ' + lam + '\\ \\mathrm{nm} = ' + sci(lam * 1e-9) + '\\ \\mathrm{m}', '\\nu = \\dfrac{c}{\\lambda} = \\dfrac{3 \\times 10^{8}}{' + sci(lam * 1e-9) + '} = ' + sci(nu) + '\\ \\mathrm{Hz}'];
        } else if (modo === 'E') {
          q = '¿Qué energía tiene un fotón de frecuencia $' + sci(nu) + '\\ \\mathrm{Hz}$? Usa $' + hH + '$.'; ans = Ej; u = 'J'; uAns = ''; P = 'La energía del fotón.';
          dis = [{ v: nu / 6.6e-34, mis: null }, { v: Ej * 10, mis: null }, { v: Ej / 10, mis: null }, { v: Ej * 100, mis: null }];
          pas = ['E = h\\,\\nu = 6{,}6 \\times 10^{-34} \\times ' + sci(nu) + ' = ' + sci(Ej) + '\\ \\mathrm{J}'];
        } else if (modo === 'lam') {
          q = 'Una radiación tiene una frecuencia de $' + sci(nu) + '\\ \\mathrm{Hz}$. ¿Cuál es su longitud de onda en nanómetros? Usa $' + cH + '$.'; ans = lam; u = 'nm'; uAns = 'nm'; P = 'La longitud de onda.';
          dis = [{ v: lam * 1e-9, mis: 'e-prefijo' }, { v: lam * 10, mis: 'e-prefijo' }, { v: lam / 10, mis: 'e-prefijo' }, { v: 3e8 * nu * 1e-18, mis: null }];
          pas = ['\\lambda = \\dfrac{c}{\\nu} = \\dfrac{3 \\times 10^{8}}{' + sci(nu) + '} = ' + sci(lam * 1e-9) + '\\ \\mathrm{m}', '= ' + lam + '\\ \\mathrm{nm}'];
        } else {
          q = '¿Qué energía tiene un fotón de luz de $' + lam + '\\ \\mathrm{nm}$? Usa $' + cH + '$ y $' + hH + '$.'; ans = Ej; u = 'J'; uAns = ''; P = 'La energía del fotón.';
          dis = [{ v: Ej * 1e9, mis: 'e-prefijo' }, { v: Ej / 10, mis: null }, { v: Ej * 100, mis: null }, { v: Ej * 10, mis: null }];
          pas = ['\\nu = \\dfrac{c}{\\lambda} = \\dfrac{3 \\times 10^{8}}{' + sci(lam * 1e-9) + '} = ' + sci(nu) + '\\ \\mathrm{Hz}', 'E = h\\,\\nu = 6{,}6 \\times 10^{-34} \\times ' + sci(nu) + ' = ' + sci(Ej) + '\\ \\mathrm{J}'];
        }
        const esc = u === 'J' ? EU : 1;
        if (u === 'J') q += ' Si escribes la respuesta, hazlo en unidades de $10^{-19}\\ \\mathrm{J}$.';
        return num(R, { q, ans: ans / esc, u, uAns, dis: dis.map(x => ({ v: x.v / esc, mis: x.mis })), fmt: v => (u === 'nm' ? nx(v) : sci(v * esc)) + '\\ \\mathrm{' + u + '}',
          sol: { qsol: true, datos: [modo === 'nu' || modo === 'Elam' ? '\\lambda = ' + lam + '\\ \\mathrm{nm}' : '\\nu = ' + sci(nu) + '\\ \\mathrm{Hz}', cH].concat(modo === 'E' || modo === 'Elam' ? [hH] : []), piden: P,
            idea: '$c = \\lambda\\,\\nu$ y $E = h\\,\\nu$; la longitud de onda debe estar en metros.', pasos: [pas], res: (modo === 'lam' ? '\\lambda = ' : modo === 'nu' ? '\\nu = ' : 'E = ') + sci(ans) + '\\ \\mathrm{' + u + '}',
            verif: 'A menor longitud de onda, mayor frecuencia y mayor energía. ✓' },
          key: 'em|' + modo + '|' + lam });
      } },
      // 17 · d2 · qué regla incumple un diagrama (concepto)
      { d: 2, kind: 'concepto', tipo: 'Reglas de llenado: Pauli, Hund, Aufbau', micro: 'mc-config', gen: R => {
        const id = pk(R, ['C', 'N', 'O', 'Si', 'P', 'S', 'Ge', 'As', 'Se', 'Ti', 'V', 'Mn', 'Fe', 'Co', 'Ni']), subs = subsVal(id), bien = E.orbitales(id, subs);
        const tipo = pk(R, ['pauli', 'hund', 'aufbau', 'conv', 'ninguna']);
        let rows;
        if (tipo === 'pauli') rows = VIOL.pauli(bien);
        else if (tipo === 'hund') rows = R.int(0, 1) ? VIOL.hundPar(bien) : (VIOL.hundEspin(bien) || VIOL.hundPar(bien));
        else if (tipo === 'aufbau') rows = VIOL.aufbau(bien);
        else if (tipo === 'conv') rows = R.int(0, 1) ? (VIOL.espejo(bien) || VIOL.espin(bien)) : VIOL.espin(bien);
        else rows = bien;
        if (!rows) return null;
        const OP = { pauli: 'El principio de exclusión de Pauli', hund: 'La regla de Hund', aufbau: 'El orden de llenado (principio de Aufbau)', conv: 'Solo la convención declarada; Pauli, Hund y el orden de llenado se cumplen', ninguna: 'Ninguna: el diagrama es correcto' };
        const RZ = { pauli: 'En una casilla caben como máximo dos electrones y deben tener espines opuestos.', hund: 'En un subnivel incompleto, los electrones ocupan primero casillas distintas con el mismo espín.', aufbau: 'Un subnivel de mayor energía se empieza a llenar solo cuando el anterior está completo.', conv: 'Las reglas físicas se cumplen, pero la convención fija desde qué casilla y con qué flecha se empieza.', ninguna: 'Cada casilla tiene a lo sumo dos flechas opuestas, se ocupan casillas vacías antes de aparear, se sigue el orden de llenado y la convención.' };
        const MI = { pauli: 'e-pauli', hund: 'e-hund', aufbau: 'u1-aufbau', conv: 'u1-convencion', ninguna: null };
        const otros = Object.keys(OP).filter(x => x !== tipo);
        return tt(R, { q: 'Un estudiante dibujó así ' + (subs.length > 1 ? 'los subniveles $' + subs.join('$ y $') + '$' : 'el subnivel $' + subs[0] + '$') + ' ' + quien(id).replace(/^el /, 'del ') + ' en su estado fundamental: $$' + diagT(rows) + '$$ ' + CONV() + ' ¿Qué regla incumple el diagrama?',
          ok: OP[tipo], wr: otros.map(x => ({ t: OP[x], mis: tipo === 'ninguna' ? MI[x] : MI[tipo] })),
          why: { ok: RZ[tipo], wr: otros.map(x => ({ t: RZ[x], mis: tipo === 'ninguna' ? MI[x] : MI[tipo] })) },
          sol: 'Diagrama correcto: ' + D$(bien) + '. ' + (tipo === 'ninguna' ? 'Coincide con el del estudiante.' : 'El del estudiante incumple: ' + OP[tipo].charAt(0).toLowerCase() + OP[tipo].slice(1) + '. ' + RZ[tipo]),
          key: 'rg|' + id + '|' + tipo + '|' + diagT(rows) });
      } }
    ]
  };
})();
