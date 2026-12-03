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
    const rel = ans === 0 ? [1, 2, -1, 5, -5, 10] : o.ent ? [ans + 1, ans + 2, ans - 1, ans + 3, ans * 2, ans - 2].filter(v => v >= 0 && v !== ans)
      : [ans * 2, ans / 2, ans * 10, ans / 10, ans * 3, ans * 4];
    dis = dis.concat(rel.map(v => ({ v, mis: null })));
    const p = Object.assign({}, o, { u: uAns, ans, dis, noExtra: true, f: o.fmt || (v => nx(v) + UT(u)) });
    delete p.uAns; delete p.fmt; delete p.ent;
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
    out.o = [{ t: o.ok }].concat(shuf(R, c).slice(0, 4));
    if (!out.key) out.key = o.q;
    return out;
  }
  // Concepto con «¿Por qué?» (K.tt) asegurando 4 distractores distintos.
  function tt(R, o) {
    const vis = new Set([nrm(o.ok)]); const wr = [];
    (o.wr || []).forEach(w => { if (w && w.t && !vis.has(nrm(w.t))) { vis.add(nrm(w.t)); wr.push(w); } });
    if (wr.length < 4) return null;
    return K.tt(R, Object.assign({}, o, { wr }));
  }

  // =====================================================================================================
  // Concepciones y errores propios de la Unidad 1 (prefijo u1-)
  // =====================================================================================================
  K.mis({
    'u1-escala': { tipo: 'lectura', tema: 'qu11', micro: null,
      t: 'Leer mal la escala de un instrumento (suponer que cada división pequeña vale 1).',
      exp: tx`Antes de leer, se calcula cuánto vale cada división: se toma la diferencia entre dos números marcados y se divide entre el número de divisiones que hay entre ellos. Si entre $20\ \mathrm{mL}$ y $30\ \mathrm{mL}$ hay 5 divisiones, cada una vale $\dfrac{10}{5} = 2\ \mathrm{mL}$, y 3 divisiones por encima de $20$ son $26\ \mathrm{mL}$, no $23\ \mathrm{mL}$.` },
    'u1-si-unidad': { tipo: 'conceptual', tema: 'qu11', micro: 'mc-factor-unitario',
      t: 'Confundir la unidad del Sistema Internacional con una unidad de uso común (gramo, litro, grado Celsius).',
      exp: tx`Las unidades básicas del SI son: masa, $\mathrm{kg}$; longitud, $\mathrm{m}$; tiempo, $\mathrm{s}$; temperatura, $\mathrm{K}$; cantidad de sustancia, $\mathrm{mol}$; corriente, $\mathrm{A}$. El gramo es un submúltiplo del kilogramo, el litro ($1\ \mathrm{L} = 10^{-3}\ \mathrm{m^3}$) y el grado Celsius son unidades aceptadas, pero no son las del SI.` },
    'u1-densidad-extensiva': { tipo: 'conceptual', tema: 'qu11', micro: 'mc-despeje',
      t: 'Creer que la densidad depende del tamaño o de la masa de la muestra.',
      exp: tx`La densidad, $\rho = \dfrac{m}{V}$, es intensiva: si se toma la mitad de la muestra, la masa y el volumen se reducen a la mitad y el cociente no cambia. Un clavo y una viga de hierro tienen la misma densidad, $7{,}9\ \mathrm{g/cm^3}$. Por eso un objeto flota o se hunde según su densidad, no según su masa.` },
    'u1-volumen-desplazado': { tipo: 'procedimiento', tema: 'qu11', micro: 'mc-despeje',
      t: 'Usar la lectura final de la probeta en lugar del volumen desplazado por el objeto.',
      exp: tx`En el método de desplazamiento, el volumen del objeto es lo que SUBE el nivel del agua: $V = V_{\text{final}} - V_{\text{inicial}}$. Si el agua pasa de $20\ \mathrm{mL}$ a $30\ \mathrm{mL}$, el objeto ocupa $10\ \mathrm{mL} = 10\ \mathrm{cm^3}$, no $30\ \mathrm{cm^3}$.` },
    'u1-molecula-elemento': { tipo: 'conceptual', tema: 'qu12', micro: 'mc-subindices',
      t: 'Creer que una molécula formada por átomos iguales (como la del oxígeno o la del nitrógeno) es un compuesto.',
      exp: tx`Un elemento puede existir como átomos sueltos ($\ce{He}$, $\ce{Ar}$) o como moléculas de átomos IGUALES ($\ce{O2}$, $\ce{N2}$, $\ce{O3}$). Sigue siendo un elemento porque tiene una sola clase de átomo. Un compuesto necesita átomos de al menos dos elementos distintos enlazados: $\ce{H2O}$, $\ce{CO2}$.` },
    'u1-mezcla-compuesto': { tipo: 'conceptual', tema: 'qu12', micro: null,
      t: 'Creer que basta con tener dos elementos juntos para que haya un compuesto, aunque no estén enlazados.',
      exp: tx`En un compuesto los átomos de distintos elementos están UNIDOS por enlaces y en proporción fija: en $\ce{H2O}$ siempre hay 2 de hidrógeno por 1 de oxígeno. Si las moléculas $\ce{H2}$ y $\ce{O2}$ solo están revueltas, sin reaccionar, es una mezcla de dos elementos: cada una conserva sus propiedades y la proporción puede variar.` },
    'u1-compuesto-mezcla': { tipo: 'conceptual', tema: 'qu12', micro: null,
      t: 'Creer que un compuesto es una mezcla de sus elementos.',
      exp: tx`Un compuesto es UNA sustancia pura con propiedades propias, distintas de las de sus elementos: el sodio es un metal que reacciona con el agua y el cloro es un gas tóxico, pero $\ce{NaCl}$ es la sal de mesa. Sus elementos no se separan por métodos físicos (filtrar, destilar), solo con una reacción química.` },
    'u1-solido-quieto': { tipo: 'conceptual', tema: 'qu12', micro: null,
      t: 'Creer que en un sólido las partículas están completamente quietas.',
      exp: tx`En un sólido las partículas están muy juntas y ordenadas, pero VIBRAN en su lugar; al calentarlas vibran más y, si la energía alcanza, el sólido se funde. Solo en el cero absoluto ($0\ \mathrm{K}$) el movimiento sería mínimo.` },
    'u1-estado-cambia': { tipo: 'conceptual', tema: 'qu12', micro: null,
      t: 'Creer que un cambio de estado produce una sustancia nueva.',
      exp: tx`Fundir, evaporar, condensar o sublimar cambia la distancia y el orden entre las partículas, no las partículas mismas: el hielo, el agua líquida y el vapor son todos $\ce{H2O}$. Es un cambio físico y es reversible.` },
    'u1-soluto-desaparece': { tipo: 'conceptual', tema: 'qu12', micro: null,
      t: 'Creer que al disolverse el soluto desaparece y deja de tener masa.',
      exp: tx`Al disolver $10\ \mathrm{g}$ de sal en $90\ \mathrm{g}$ de agua se obtienen $100\ \mathrm{g}$ de disolución: el soluto deja de verse porque sus partículas se separan y se reparten entre las del agua, pero siguen ahí. Si se evapora el agua, la sal se recupera.` },
    'u1-gas-no-pesa': { tipo: 'conceptual', tema: 'qu12', micro: 'mc-balanceo',
      t: 'Creer que los gases no tienen masa y no cuentan en la conservación de la masa.',
      exp: tx`Los gases tienen masa: un litro de aire tiene cerca de $1{,}2\ \mathrm{g}$. Cuando el magnesio arde, $\ce{2Mg + O2 -> 2MgO}$, el óxido pesa MÁS que el metal porque incorpora el oxígeno del aire. Cuando un carbonato se descompone, $\ce{CaCO3 -> CaO + CO2}$, el sólido pesa menos porque el $\ce{CO2}$ escapa. En un recipiente cerrado la masa total no cambia.` },
    'u1-intensiva-extensiva': { tipo: 'conceptual', tema: 'qu12', micro: null,
      t: 'Confundir las propiedades intensivas (no dependen de la cantidad) con las extensivas.',
      exp: tx`Una propiedad extensiva depende de cuánta materia hay: masa, volumen, longitud. Una intensiva no: densidad, temperatura, punto de ebullición, color. Si juntas dos vasos de agua a $25\ ^{\circ}\mathrm{C}$, la masa se duplica, pero la temperatura sigue siendo $25\ ^{\circ}\mathrm{C}$.` },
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
      exp: tx`El magnetismo depende de los electrones DESAPAREADOS, no de que el total sea par. El oxígeno tiene 8 electrones (par), pero $2p^{4}$ queda $\uparrow\downarrow\ \uparrow\ \uparrow$: 2 desapareados, paramagnético. $\ce{Fe^2+}$ tiene 24 electrones y $3d^{6}$ deja 4 desapareados. Solo es diamagnética la especie con TODOS los electrones apareados, como $\ce{Ne}$ o $\ce{Zn}$.` },
    'u1-cuanticos': { tipo: 'procedimiento', tema: 'qu14', micro: 'mc-config',
      t: 'Asignar mal los números cuánticos (valores permitidos de l y del número cuántico magnético).',
      exp: tx`Para un nivel $n$, $l$ va de $0$ a $n-1$ ($s = 0$, $p = 1$, $d = 2$, $f = 3$); para cada $l$, $m_l$ va de $-l$ a $+l$ ($2l + 1$ orbitales); $m_s = +\tfrac{1}{2}$ o $-\tfrac{1}{2}$. Un electrón $3p$ tiene $n = 3$ y $l = 1$, nunca $l = 3$ ni $m_l = +2$.` },
    'u1-aufbau': { tipo: 'procedimiento', tema: 'qu14', micro: 'mc-config',
      t: 'No respetar el orden de llenado: pasar a un subnivel de más energía dejando incompleto uno anterior.',
      exp: tx`En el estado fundamental cada subnivel se llena antes de pasar al siguiente según las diagonales: $1s,\ 2s,\ 2p,\ 3s,\ 3p,\ 4s,\ 3d,\ 4p, \ldots$ Así, el nitrógeno es $1s^{2}\,2s^{2}\,2p^{3}$ y no $1s^{2}\,2s^{1}\,2p^{4}$ (esa sería una configuración excitada). Las únicas excepciones del temario son el cromo y el cobre.` },
    'u1-nucleo': { tipo: 'procedimiento', tema: 'qu14', micro: 'mc-config',
      t: 'Usar un gas noble equivocado en la configuración abreviada u olvidar los subniveles que siguen al gas noble.',
      exp: tx`Se escribe entre corchetes el gas noble del período ANTERIOR y luego solo los electrones que faltan. Potasio, $Z = 19$: $[\mathrm{Ar}]\,4s^{1}$ ($18 + 1 = 19$). Escribir $[\mathrm{Ne}]\,4s^{1}$ deja fuera los 8 electrones de $3s^{2}\,3p^{6}$. Comprueba siempre que el gas noble más los electrones escritos sumen $Z$.` },
    'u1-excepcion': { tipo: 'conceptual', tema: 'qu14', micro: 'mc-config',
      t: 'Aplicar las diagonales sin las excepciones del cromo y del cobre, o extender esas excepciones a otros elementos.',
      exp: tx`Un subnivel $d$ semilleno ($d^{5}$) o lleno ($d^{10}$) es especialmente estable; por eso un electrón $4s$ pasa al $3d$: $\ce{Cr}$ es $[\mathrm{Ar}]\,4s^{1}\,3d^{5}$ (no $4s^{2}\,3d^{4}$) y $\ce{Cu}$ es $[\mathrm{Ar}]\,4s^{1}\,3d^{10}$ (no $4s^{2}\,3d^{9}$). En el temario solo se estudian estas dos excepciones; el hierro o el níquel siguen las diagonales.` }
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
        const [vt, V, sV] = pk(R, VV), big = R.int(0, 1), m = big ? R.int(1001, 9999) / 10 : R.int(101, 999) / 10, sm = big ? 4 : 3;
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

})();
