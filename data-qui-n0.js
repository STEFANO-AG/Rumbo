/* Rumbo · Química · Nivel 0 (bases) · RQUI_C.qu01 · qu02 · qu03
 *
 *  qu01  Herramientas matemáticas para química (fracciones, porcentajes, regla de tres, despeje, notación científica, redondeo)
 *  qu02  Química desde cero: materia, átomo, molécula, elemento, compuesto, símbolos y lectura de fórmulas (subíndices)
 *  qu03  Uso de la tabla periódica: ubicar elementos comunes, metales y no metales, familias y estados de oxidación comunes
 *
 * Todo el Nivel 0 se entrena SIN calculadora y SIN tabla periódica (el interruptor «tabla periódica disponible en el examen»
 * está apagado por defecto): los números son manejables y las figuras muestran la tabla vacía con casillas marcadas.
 * Formato de cada subtema (diseño §8.2): { objetivo, teoria (K.teo), ej, errores, preguntas:[{d, kind, tipo, micro?, gen}] }.
 * Las preguntas SOLO se agregan al final: el id de pregunta es la posición (qu01-1, qu01-2…).
 * Especies solo del catálogo (RQUI.sp). Fórmulas siempre con \ce dentro de $…$ (RQUI.ce).
 * Requiere, antes en index.html: katex(+mhchem), fis-motor.js, qui-cat-*.js, qui-motor.js, qui-fig-particulas.js y data-qui-comun.js.
 */
(function () {
  'use strict';
  const W = window, Q = W.RQUI, K = W.RQUI_K, L = W.RFIS;
  if (!Q || !K || !L) { console.error('Rumbo: data-qui-n0.js necesita qui-motor.js, fis-motor.js y data-qui-comun.js antes.'); return; }
  const C = W.RQUI_C = W.RQUI_C || {};
  const tx = K.tx;

  // ======================================================================================
  // Ayudantes de este archivo
  // ======================================================================================
  const CAT = () => W.RQUI_CAT || {};
  const EL = el => { const e = (CAT().elementos || {})[el]; if (!e) throw new Error('Elemento fuera del catálogo: ' + el); return e; };
  const nombre = el => EL(el).nombre;
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const ce = (id, o) => '$' + Q.ce(id, o) + '$';                 // $\ce{…}$ validado contra el catálogo
  const sym = el => { EL(el); return '$\\ce{' + el + '}$'; };       // símbolo de un elemento
  // Número con coma decimal para TeX, con los decimales que necesite (hasta 12) y espacio fino de miles.
  const dec = v => {
    v = +(+v).toPrecision(12);
    const a = Math.abs(v);
    let s = String(a);
    if (/e/i.test(s)) { const k = Math.min(12, 3 - Math.floor(Math.log10(a))); s = a.toFixed(k).replace(/0+$/, '').replace(/\.$/, ''); }
    let [i, f] = s.split('.');
    if (i.length > 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
    return (v < 0 ? '-' : '') + i + (f ? '{,}' + f : '');
  };
  const n$ = v => '$' + dec(v) + '$';
  const u$ = (v, u) => '$' + dec(v) + '\\un{' + u + '}$';
  const pct$ = v => '$' + dec(v) + '\\,\\%$';
  const frac = (n, d) => (d === 1 ? String(n) : '\\dfrac{' + n + '}{' + d + '}');
  const toFrac = v => { for (let d = 1; d <= 60; d++) { const n = Math.round(v * d); if (Math.abs(n / d - v) < 1e-9) { const g = gcd(n, d) || 1; return { n: n / g, d: d / g }; } } return null; };
  const fracV = v => { const f = toFrac(v); return f ? (f.n < 0 ? '-' : '') + frac(Math.abs(f.n), f.d) : dec(v); };
  // Notación científica con la mantisa mínima: 6\times10^{7}, 4{,}5\times10^{-3}
  const sci = v => {
    if (v === 0) return '0';
    let e = Math.floor(Math.log10(Math.abs(v)) + 1e-12), m = +(v / Math.pow(10, e)).toPrecision(10);
    if (Math.abs(m) >= 10) { m = +(m / 10).toPrecision(10); e++; }
    return dec(m) + '\\times10^{' + e + '}';
  };
  const sciM = (m, e) => dec(m) + '\\times10^{' + e + '}';           // mantisa y exponente explícitos (sin normalizar)
  const pot = e => '10^{' + e + '}';
  const sg = v => (v > 0 ? '+' : v < 0 ? '-' : '') + Math.abs(v);    // +2, -1 (número de oxidación: signo ANTES del número)
  const baraja = (R, a) => K.shuf(R, a);
  const toma = (R, a, k) => K.pickN(R, a, k);
  const pick = (R, a) => a[R.int(0, a.length - 1)];
  const key = (...p) => p.join('|');
  // Solución tipo pizarra de un ítem conceptual / de texto (el ensamblador deriva las 3 pistas de idea y pasos).
  // Texto con $…$ → renglón de TeX (el texto va en \text{}): los pasos de la pizarra son siempre TeX.
  const aTex = s => String(s).split('$').map((p, i) => (i % 2 ? p : (p ? '\\text{' + p.replace(/%/g, '\\%') + '}' : ''))).join('\\ ').replace(/^(\\ )+|(\\ )+$/g, '');
  const pt = s => [aTex(s)];
  const solC = (idea, pasos, res, verif) => ({ qsol: true, idea, pasos: (pasos || []).map(s => (typeof s === 'string' ? pt(s) : s)), res, verif });
  const txt = s => '\\text{' + s + '}';

  // ======================================================================================
  // Concepciones y errores propios del Nivel 0 (prefijo n0-)
  // ======================================================================================
  K.mis({
    // ---- qu01 ----
    'n0-fraccion-invertida': { tipo: 'cálculo', tema: 'qu01', micro: 'mc-fracciones',
      t: 'Usar la fracción al revés: dividir entre el numerador y multiplicar por el denominador.',
      exp: tx`$\dfrac{a}{b}$ de una cantidad es $\dfrac{a}{b} \times \text{cantidad}$: se divide entre $b$ (las partes en que se reparte) y se multiplica por $a$ (las partes que se toman). Los $\dfrac{3}{4}$ de $20\un{g}$ son $\dfrac{3 \times 20}{4} = 15\un{g}$, no $\dfrac{4 \times 20}{3}$. Comprobación: una fracción menor que 1 siempre da menos que la cantidad completa.` },
    'n0-fraccion-numerador': { tipo: 'cálculo', tema: 'qu01', micro: 'mc-fracciones',
      t: 'Dividir solo entre el denominador y olvidar cuántas partes se toman.',
      exp: tx`El denominador dice en cuántas partes iguales se reparte el total; el numerador dice cuántas de esas partes se toman. Los $\dfrac{3}{4}$ de $20\un{g}$ son $3$ partes de $5\un{g}$ cada una, es decir $15\un{g}$. Dividir solo entre $4$ da una sola parte, $5\un{g}$, que corresponde a $\dfrac{1}{4}$.` },
    'n0-complemento': { tipo: 'cálculo', tema: 'qu01', micro: 'mc-fracciones',
      t: 'Dar lo que queda (el complemento) en lugar de la parte que se pidió.',
      exp: tx`Si se usa el $30\,\%$ de una muestra de $50\un{g}$, la parte usada es $0{,}30 \times 50\un{g} = 15\un{g}$; lo que queda es $35\un{g}$. Lee con cuidado si te piden lo que se toma, lo que queda o la parte pura: un porcentaje o una fracción se refieren a LA PARTE que nombra el enunciado.` },
    'n0-fraccion-suma': { tipo: 'cálculo', tema: 'qu01', micro: 'mc-fracciones',
      t: 'Sumar fracciones sumando los numeradores entre sí y los denominadores entre sí.',
      exp: tx`Para sumar fracciones hace falta un denominador común y solo se suman los numeradores: $\dfrac{1}{2} + \dfrac{1}{4} = \dfrac{2}{4} + \dfrac{1}{4} = \dfrac{3}{4}$. Sumar arriba con arriba y abajo con abajo daría $\dfrac{2}{6} = \dfrac{1}{3}$, que es MENOR que $\dfrac{1}{2}$: imposible al sumar algo.` },
    'n0-porcentaje-dividir': { tipo: 'cálculo', tema: 'qu01', micro: 'mc-fracciones',
      t: 'Dividir la cantidad entre el porcentaje en vez de multiplicarla por el porcentaje entre 100.',
      exp: tx`El $x\,\%$ de una cantidad es $\dfrac{x}{100} \times \text{cantidad}$. El $25\,\%$ de $80\un{g}$ es $0{,}25 \times 80\un{g} = 20\un{g}$. Dividir $80 \div 25$ no tiene significado aquí. Comprobación: el $25\,\%$ debe ser aproximadamente un cuarto del total.` },
    'n0-porcentaje-sin-cien': { tipo: 'cálculo', tema: 'qu01', micro: 'mc-fracciones',
      t: 'Olvidar dividir entre 100 (o multiplicar por 100) al pasar entre porcentaje y fracción.',
      exp: tx`Un porcentaje es una fracción sobre 100: $25\,\% = \dfrac{25}{100} = 0{,}25$. Para pasar de fracción a porcentaje se multiplica por 100: $\dfrac{3}{8} = 0{,}375 = 37{,}5\,\%$. Si el resultado de una parte te da MÁS que el total, probablemente olvidaste dividir entre 100.` },
    'n0-coma-corrida': { tipo: 'cálculo', tema: 'qu01', micro: 'mc-notacion',
      t: 'Correr la coma decimal una posición de más o de menos.',
      exp: tx`Cada lugar que se corre la coma multiplica o divide por 10. $0{,}0045 = 4{,}5 \times 10^{-3}$ porque la coma se corre 3 lugares a la derecha para llegar a $4{,}5$. Para comprobar, estima: $4{,}5 \times 10^{-3}$ es unas cuatro milésimas, no unas centésimas ni unas diezmilésimas.` },
    'n0-regla3-invertida': { tipo: 'procedimiento', tema: 'qu01', micro: 'mc-regla3',
      t: 'Plantear la regla de tres al revés, como si fuera proporción inversa cuando es directa.',
      exp: tx`En una proporción DIRECTA, si una cantidad crece, la otra crece en la misma proporción: el doble de muestra contiene el doble de sustancia. Se ordena $\dfrac{a}{b} = \dfrac{c}{x}$ con las magnitudes iguales en la misma posición y se despeja $x = \dfrac{b \times c}{a}$. Comprueba: si $c$ es mayor que $a$, entonces $x$ debe ser mayor que $b$.` },
    'n0-regla3-suma': { tipo: 'procedimiento', tema: 'qu01', micro: 'mc-regla3',
      t: 'Razonar con sumas (sumar la diferencia) en lugar de con proporciones.',
      exp: tx`Si $4\un{g}$ de muestra contienen $1\un{g}$ de azufre, con $20\un{g}$ de muestra NO hay $1 + 16 = 17\un{g}$ de azufre: hay $5$ veces más muestra y, por eso, $5$ veces más azufre, $5\un{g}$. Una proporción se resuelve multiplicando o dividiendo, no sumando la diferencia.` },
    'n0-regla3-sin-dividir': { tipo: 'procedimiento', tema: 'qu01', micro: 'mc-regla3',
      t: 'Multiplicar dos datos y olvidar dividir entre el tercero.',
      exp: tx`En $x = \dfrac{b \times c}{a}$ el dato que va solo en el denominador es el que está emparejado con la incógnita al lado opuesto. Multiplicar $b \times c$ sin dividir entre $a$ da una cantidad con unidades equivocadas (g$^2$) y mucho mayor de lo razonable.` },
    'n0-exponentes-producto': { tipo: 'cálculo', tema: 'qu01', micro: 'mc-notacion',
      t: 'Multiplicar los exponentes en lugar de sumarlos al multiplicar potencias de 10.',
      exp: tx`Al multiplicar potencias de la misma base se SUMAN los exponentes: $10^{3} \times 10^{4} = 10^{7}$, porque $1000 \times 10\,000 = 10\,000\,000$. Multiplicarlos ($10^{12}$) daría un número un millón de veces más grande.` },
    'n0-exponentes-division': { tipo: 'cálculo', tema: 'qu01', micro: 'mc-notacion',
      t: 'Sumar los exponentes al dividir potencias de 10 (en lugar de restarlos).',
      exp: tx`Al dividir potencias de la misma base se RESTAN los exponentes: $\dfrac{10^{8}}{10^{5}} = 10^{3}$, porque $\dfrac{100\,000\,000}{100\,000} = 1000$. Si dividiendo salió un exponente mayor que el del numerador, algo está mal.` },
    'n0-exponente-signo': { tipo: 'cálculo', tema: 'qu01', micro: 'mc-notacion',
      t: 'Ignorar el signo del exponente: tratar $10^{-3}$ como $10^{3}$.',
      exp: tx`Un exponente negativo indica un número pequeño: $10^{-3} = \dfrac{1}{1000} = 0{,}001$. Un exponente positivo indica un número grande: $10^{3} = 1000$. $4{,}5 \times 10^{-3} = 0{,}0045$ (corre la coma a la izquierda) y $4{,}5 \times 10^{3} = 4500$ (a la derecha).` },
    'n0-notacion-mantisa': { tipo: 'lectura', tema: 'qu01', micro: 'mc-notacion',
      t: 'Comparar números en notación científica mirando solo la mantisa y no el exponente.',
      exp: tx`En notación científica manda el EXPONENTE: $2 \times 10^{5}$ es mayor que $9 \times 10^{4}$ porque $200\,000 > 90\,000$, aunque $9 > 2$. Solo cuando los exponentes son iguales se comparan las mantisas.` },
    'n0-notacion-arrastre': { tipo: 'cálculo', tema: 'qu01', micro: 'mc-notacion',
      t: 'No ajustar el exponente cuando la mantisa del resultado queda con dos cifras enteras.',
      exp: tx`En notación científica la mantisa va entre 1 y 10. $(4 \times 10^{5})(5 \times 10^{3}) = 20 \times 10^{8}$, y como $20 = 2 \times 10$, queda $2 \times 10^{9}$. Cada vez que corres la coma de la mantisa un lugar, el exponente cambia en uno.` },
    'n0-redondeo-trunca': { tipo: 'cálculo', tema: 'qu01', micro: 'mc-fracciones',
      t: 'Cortar las cifras sobrantes (truncar) en lugar de redondear.',
      exp: tx`Redondear significa mirar la primera cifra que se descarta: si es $5$ o más, la última cifra que se conserva SUBE una unidad; si es menos de $5$, se queda igual. $2{,}678$ a dos decimales es $2{,}68$ (se descarta un $8$), no $2{,}67$ (eso es truncar).` },
    'n0-redondeo-lugar': { tipo: 'cálculo', tema: 'qu01', micro: 'mc-fracciones',
      t: 'Redondear en una posición decimal distinta de la que pide el enunciado.',
      exp: tx`Cuenta bien las posiciones: un decimal es la décima, dos decimales son las centésimas y tres son las milésimas. $12{,}346$ a un decimal es $12{,}3$ y a dos decimales es $12{,}35$. Redondear a la posición equivocada cambia el resultado.` },
    'n0-redondeo-arriba': { tipo: 'cálculo', tema: 'qu01', micro: 'mc-fracciones',
      t: 'Redondear siempre hacia arriba, sin mirar la cifra que se descarta.',
      exp: tx`Solo se sube la última cifra cuando la cifra descartada es $5$ o más. $3{,}412$ a un decimal es $3{,}4$ (se descarta un $1$), no $3{,}5$. Redondear siempre hacia arriba sobrestima el valor.` },
    'n0-despeje-invertido': { tipo: 'procedimiento', tema: 'qu01', micro: 'mc-despeje',
      t: 'Despejar con la operación contraria equivocada (multiplicar donde hay que dividir, o al revés).',
      exp: tx`Lo que MULTIPLICA a la incógnita pasa al otro lado DIVIDIENDO, y lo que DIVIDE pasa multiplicando. De $\rho = \dfrac{m}{V}$ se obtiene $m = \rho\,V$ (el $V$ que dividía pasa multiplicando) y $V = \dfrac{m}{\rho}$. Comprueba con las unidades: $\mathrm{g/mL} \times \mathrm{mL} = \mathrm{g}$.` },
    'n0-cociente-invertido': { tipo: 'cálculo', tema: 'qu01', micro: 'mc-fracciones',
      t: 'Calcular total entre parte, en vez de parte entre total, para obtener un porcentaje.',
      exp: tx`Porcentaje $= \dfrac{\text{parte}}{\text{total}} \times 100$. Si en $200\un{g}$ de mineral hay $50\un{g}$ de hierro, el porcentaje es $\dfrac{50}{200} \times 100 = 25\,\%$, no $\dfrac{200}{50} \times 100 = 400\,\%$. Una parte nunca puede ser más del $100\,\%$ del total.` },
    'n0-porcentaje-cantidad': { tipo: 'lectura', tema: 'qu01', micro: 'mc-fracciones',
      t: 'Comparar cantidades absolutas (cuántas partículas hay) en lugar de porcentajes cuando los totales son distintos.',
      exp: tx`Un porcentaje compara la parte con SU total. Un recuadro con 8 átomos de $\ce{He}$ entre 40 tiene el $20\,\%$; otro con 6 entre 20 tiene el $30\,\%$. Aunque el primero tenga más átomos de $\ce{He}$, el segundo es más rico en $\ce{He}$.` },
    'n0-orden-operaciones': { tipo: 'cálculo', tema: 'qu01', micro: 'mc-fracciones',
      t: 'Hacer las operaciones de izquierda a derecha sin respetar la prioridad (primero multiplicar y dividir, luego sumar y restar).',
      exp: tx`Primero se hacen las multiplicaciones y divisiones y después las sumas y restas: $2 + 3 \times 4 = 2 + 12 = 14$, no $5 \times 4 = 20$. Los paréntesis cambian el orden: $(2 + 3) \times 4 = 20$.` },
    // ---- qu02 ----
    'n0-diatomica-compuesto': { tipo: 'conceptual', tema: 'qu02', micro: 'mc-simbolos',
      t: 'Creer que una molécula con dos átomos, como la de oxígeno, es un compuesto.',
      exp: tx`Un compuesto necesita átomos de DISTINTOS elementos. $\ce{O2}$ tiene dos átomos, pero los dos son de oxígeno: es una molécula de un elemento. $\ce{CO}$ también tiene dos átomos, pero de elementos distintos (carbono y oxígeno): es un compuesto. Contar átomos no basta: hay que mirar de qué elementos son.` },
    'n0-mezcla-compuesto': { tipo: 'conceptual', tema: 'qu02', micro: 'mc-simbolos',
      t: 'Confundir una mezcla de sustancias con un compuesto.',
      exp: tx`En una mezcla las sustancias están juntas pero no unidas químicamente: se pueden separar por métodos físicos y cada una conserva su fórmula ($\ce{O2}$ y $\ce{N2}$ en el aire). En un compuesto, los átomos de elementos distintos están enlazados formando UNA sola clase de partícula con fórmula propia ($\ce{CO2}$).` },
    'n0-compuesto-mezcla': { tipo: 'conceptual', tema: 'qu02', micro: 'mc-simbolos',
      t: 'Pensar que un compuesto es una mezcla de átomos sueltos.',
      exp: tx`En un compuesto los átomos de distintos elementos están UNIDOS en una proporción fija: en $\ce{H2O}$ siempre hay 2 átomos de $\ce{H}$ por cada $\ce{O}$ y no se pueden separar con métodos físicos. Una mezcla puede tener cualquier proporción (más o menos sal en agua) y se separa por filtración, destilación, etc.` },
    'n0-atomo-molecula': { tipo: 'conceptual', tema: 'qu02', micro: 'mc-subindices',
      t: 'Pensar que átomo y molécula son lo mismo.',
      exp: tx`El átomo es la partícula más pequeña de un elemento. La molécula es un GRUPO de átomos unidos: $\ce{H2O}$ es una molécula de 3 átomos (2 de $\ce{H}$ y 1 de $\ce{O}$); $\ce{He}$ es un átomo suelto. Algunos elementos forman moléculas de átomos iguales, como $\ce{O2}$ o $\ce{N2}$.` },
    'n0-subindice-omitido': { tipo: 'lectura', tema: 'qu02', micro: 'mc-subindices',
      t: 'Pensar que un símbolo sin subíndice no cuenta o que no se sabe cuántos átomos hay.',
      exp: tx`Cuando un símbolo no lleva subíndice, el número de átomos es 1. En $\ce{H2SO4}$ hay 2 átomos de $\ce{H}$, 1 de $\ce{S}$ (sin subíndice) y 4 de $\ce{O}$: 7 átomos en total. El 1 nunca se escribe.` },
    'n0-contar-simbolos': { tipo: 'lectura', tema: 'qu02', micro: 'mc-subindices',
      t: 'Contar cuántos símbolos distintos aparecen en lugar de cuántos átomos hay.',
      exp: tx`El número de símbolos distintos dice cuántos ELEMENTOS forman la sustancia; los subíndices dicen cuántos ÁTOMOS hay. $\ce{H2SO4}$ tiene 3 elementos distintos ($\ce{H}$, $\ce{S}$, $\ce{O}$) pero 7 átomos.` },
    'n0-parentesis-subindice': { tipo: 'lectura', tema: 'qu02', micro: 'mc-subindices',
      t: 'Aplicar el subíndice de un paréntesis solo al último símbolo, o ignorarlo.',
      exp: tx`El subíndice fuera de un paréntesis multiplica TODOS los subíndices de adentro. En $\ce{Ca(OH)2}$ hay 1 $\ce{Ca}$, 2 $\ce{O}$ y 2 $\ce{H}$ (no 1 $\ce{H}$). En $\ce{Al2(SO4)3}$: 2 $\ce{Al}$, 3 $\ce{S}$ y $3 \times 4 = 12$ $\ce{O}$.` },
    'n0-simbolo-confusion': { tipo: 'lectura', tema: 'qu02', micro: 'mc-simbolos',
      t: 'Confundir el símbolo de un elemento con el de otro de inicial parecida.',
      exp: tx`Muchos símbolos empiezan igual: $\ce{C}$ carbono, $\ce{Ca}$ calcio, $\ce{Cl}$ cloro, $\ce{Cu}$ cobre; $\ce{S}$ azufre, $\ce{Si}$ silicio, $\ce{Sn}$ estaño. La inicial no basta: hay que recordar el símbolo completo, y algunos vienen del latín ($\ce{Na}$ sodio, $\ce{K}$ potasio, $\ce{Fe}$ hierro, $\ce{Cu}$ cobre, $\ce{Ag}$ plata, $\ce{Au}$ oro, $\ce{Hg}$ mercurio, $\ce{Pb}$ plomo).` },
    'n0-simbolo-mayuscula': { tipo: 'lectura', tema: 'qu02', micro: 'mc-simbolos',
      t: 'No distinguir mayúsculas y minúsculas en los símbolos (Co y CO).',
      exp: tx`La primera letra de un símbolo es mayúscula y la segunda, si existe, minúscula. $\ce{Co}$ es cobalto, un elemento; $\ce{CO}$ son dos símbolos, carbono y oxígeno: el compuesto monóxido de carbono. Un cambio de mayúscula es otra sustancia.` },
    'n0-coeficiente-ignorado': { tipo: 'cálculo', tema: 'qu02', micro: 'mc-subindices',
      t: 'Contar los átomos de una sola molécula e ignorar el coeficiente que indica cuántas moléculas hay.',
      exp: tx`El coeficiente multiplica la fórmula completa. En $\ce{3 H2SO4}$ hay 3 moléculas, y cada una tiene 4 átomos de $\ce{O}$: $3 \times 4 = 12$ átomos de $\ce{O}$ en total, no 4.` },
    'n0-materia-visible': { tipo: 'conceptual', tema: 'qu02', micro: 'mc-simbolos',
      t: 'Pensar que solo es materia lo que se puede ver o tocar.',
      exp: tx`Materia es todo lo que tiene masa y ocupa un lugar en el espacio, se vea o no. El aire no se ve, pero tiene masa (un litro pesa más de un gramo) y ocupa lugar: está formado por moléculas como $\ce{N2}$ y $\ce{O2}$. La luz, el calor o el sonido son formas de energía, no materia.` },
    // ---- qu03 ----
    'n0-h-metal': { tipo: 'conceptual', tema: 'qu03', micro: 'mc-tabla',
      t: 'Pensar que el hidrógeno es un metal alcalino porque está en el grupo 1.',
      exp: tx`El $\ce{H}$ se escribe arriba del grupo 1 por su configuración electrónica, pero es un NO METAL: es un gas formado por moléculas $\ce{H2}$ y no tiene el brillo ni la conductividad de los metales alcalinos ($\ce{Li}$, $\ce{Na}$, $\ce{K}$…).` },
    'n0-periodo-parecido': { tipo: 'conceptual', tema: 'qu03', micro: 'mc-tabla',
      t: 'Creer que los elementos de una misma fila (período) se parecen más que los de una misma columna (grupo).',
      exp: tx`Las propiedades químicas se repiten en cada COLUMNA (grupo): $\ce{Li}$, $\ce{Na}$ y $\ce{K}$ son metales blandos que reaccionan con el agua. A lo largo de un período cambian de metales a no metales: $\ce{Na}$ (metal) y $\ce{Cl}$ (no metal) están en la misma fila y no se parecen.` },
    'n0-z-vecino': { tipo: 'conceptual', tema: 'qu03', micro: 'mc-tabla',
      t: 'Creer que el elemento vecino en la lista (número atómico consecutivo) se parece al elemento dado.',
      exp: tx`Los vecinos por número atómico suelen ser muy distintos: $\ce{Ne}$ (gas noble) es seguido por $\ce{Na}$ (metal muy reactivo). Los elementos parecidos están en el mismo grupo, uno debajo de otro: $\ce{Na}$ se parece a $\ce{K}$, no a $\ce{Ne}$ ni a $\ce{Mg}$.` },
    'n0-zona-invertida': { tipo: 'lectura', tema: 'qu03', micro: 'mc-tabla',
      t: 'Colocar los metales a la derecha y los no metales a la izquierda de la tabla.',
      exp: tx`Los METALES ocupan la izquierda y el centro de la tabla; los NO METALES, la esquina superior derecha (con el $\ce{H}$ aparte, arriba a la izquierda); los METALOIDES forman una escalera entre ambos grupos ($\ce{B}$, $\ce{Si}$, $\ce{Ge}$, $\ce{As}$...). Los gases nobles (grupo 18) son el borde derecho.` },
    'n0-familia-confusion': { tipo: 'lectura', tema: 'qu03', micro: 'mc-tabla',
      t: 'Confundir el nombre de una familia con el de otra (alcalinos con alcalinotérreos, halógenos con gases nobles).',
      exp: tx`Grupo 1 (sin el $\ce{H}$): alcalinos. Grupo 2: alcalinotérreos. Grupo 17: halógenos. Grupo 18: gases nobles. Regla para no confundirlos: los alcalinos y los alcalinotérreos son los dos primeros grupos de la izquierda; los halógenos son los penúltimos y los gases nobles son los últimos.` },
    'n0-ion-grupo': { tipo: 'lectura', tema: 'qu03', micro: 'mc-tabla',
      t: 'Usar el número del grupo como carga del ion sin pensar si el átomo pierde o gana electrones.',
      exp: tx`El grupo 1 forma iones $1+$ y el grupo 2 forma $2+$ (pierden electrones), pero el grupo 17 forma iones $1-$ y el grupo 16 forma $2-$ (ganan electrones): $\ce{Cl^-}$, $\ce{S^2-}$. La carga de los no metales se cuenta desde el gas noble siguiente: grupo 17, a 1 del 18; grupo 16, a 2; grupo 15, a 3.` },
    'n0-carga-signo': { tipo: 'cálculo', tema: 'qu03', micro: 'mc-tabla',
      t: 'Dar el signo contrario al estado de oxidación: positivo a un no metal o negativo a un metal.',
      exp: tx`Los metales pierden electrones y quedan con estado de oxidación POSITIVO: $\ce{Na}$ es $+1$ y $\ce{Mg}$ es $+2$. Los no metales suelen ganar electrones frente a los metales y quedan NEGATIVOS: $\ce{Cl}$ es $-1$ y $\ce{O}$ es $-2$.` },
    'n0-metaloide-metal': { tipo: 'conceptual', tema: 'qu03', micro: 'mc-tabla',
      t: 'No distinguir los metaloides y tratarlos siempre como metales (o siempre como no metales).',
      exp: tx`Los metaloides ($\ce{B}$, $\ce{Si}$, $\ce{Ge}$, $\ce{As}$) tienen propiedades intermedias: brillo metálico pero frágiles, y conducen la electricidad solo un poco (semiconductores). Se ubican en la escalera que separa metales de no metales.` }
  });

  // ======================================================================================
  // Plantillas: constructor
  // ======================================================================================
  // Cada plantilla reintenta con otros números (misma semilla = misma instancia) si el generador rechaza la combinación.
  const P = (d, kind, tipo, micro, gen) => ({ d, kind, tipo, micro, gen: R => { for (let i = 0; i < 60; i++) { const o = gen(R); if (o) return o; } return null; } });
  const NO_FIG = null;

  const fu = u => v => dec(v) + (u ? '\\un{' + u + '}' : '');
  const D = (v, mis) => ({ v, mis });
  const r2 = x => Math.round(x * 100) / 100;
  const limpio = (x, k) => Math.abs(Math.round(x * Math.pow(10, k)) / Math.pow(10, k) - x) < 1e-9;     // x tiene a lo más k decimales
  const METALES = ['Cu', 'Zn', 'Fe', 'Al', 'Sn', 'Pb', 'Ag'];
  const MUESTRAS = ['NaCl', 'CaCO3', 'C12H22O11', 'Fe', 'Cu', 'Al', 'Mg', 'Zn', 'S', 'C'];

  // ======================================================================================
  // qu01 · Herramientas matemáticas para química
  // ======================================================================================
  const fig1 = { kind: 'particulas', cajas: [{ titulo: 'Recuadro', estado: 'g', especies: [{ id: 'He', n: 6 }, { id: 'Ne', n: 2 }] }] };
  const Q01 = [];

  // ---- d1 ----
  Q01.push(P(1, 'problema', 'Fracción de una cantidad', 'mc-fracciones', R => {
    const [a, b] = pick(R, [[1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 3], [2, 3], [3, 10], [1, 10], [7, 10], [3, 8], [5, 8], [1, 2]]);
    const k = R.int(2, 12), m = b * k, ans = a * k, sp = pick(R, MUESTRAS);
    const o = K.num(R, {
      q: 'Una muestra de ' + ce(sp) + ' tiene una masa de ' + u$(m, 'g') + '. En un ensayo se usan los $' + frac(a, b) + '$ de la muestra. ¿Cuántos gramos se usan?',
      ans, u: 'g', d: 2, f: fu('g'),
      dis: [D(m * b / a, 'n0-fraccion-invertida'), D(m / b, 'n0-fraccion-numerador'), D(m * a, 'n0-fraccion-invertida'), D(m - ans, 'n0-complemento')],
      key: key('frac', sp, a, b, m),
      especies: [sp],
      sol: { qsol: true, datos: ['m = ' + dec(m) + '\\un{g}', 'f = ' + frac(a, b)], piden: 'La masa que se usa, $x$.',
        idea: 'Una fracción $' + frac(a, b) + '$ de una cantidad: se reparte en $' + b + '$ partes iguales y se toman $' + a + '$.',
        pasos: [['x = ' + frac(a, b) + ' \\times ' + dec(m) + '\\un{g}', '= \\dfrac{' + a + ' \\times ' + dec(m) + '}{' + b + '}\\un{g}']],
        res: 'x = ' + dec(ans) + '\\un{g}', verif: 'Como $' + frac(a, b) + '$ es menor que 1, el resultado debe ser menor que ' + u$(m, 'g') + ' ✓' }
    });
    return o;
  }));

  Q01.push(P(1, 'problema', 'Fracción a decimal y a porcentaje', 'mc-fracciones', R => {
    const b = pick(R, [2, 4, 5, 8, 10, 20, 25]);
    const cand = []; for (let a = 1; a < b; a++) if (gcd(a, b) === 1) cand.push(a);
    const a = pick(R, cand), modo = R.int(0, 1) ? 'pct' : 'dec';
    const v = a / b, ans = modo === 'pct' ? 100 * v : v;
    const dis = modo === 'pct'
      ? [D(v, 'n0-porcentaje-sin-cien'), D(100 * b / a, 'n0-fraccion-invertida'), D(10 * v, 'n0-coma-corrida'), D(100 - 100 * v, 'n0-complemento')]
      : [D(b / a, 'n0-fraccion-invertida'), D(10 * v, 'n0-coma-corrida'), D(v / 10, 'n0-coma-corrida'), D(1 - v, 'n0-complemento')];
    return K.num(R, {
      q: 'En un recuadro, los $' + frac(a, b) + '$ de las partículas son átomos de $\\ce{He}$. Exprésalo como ' + (modo === 'pct' ? 'porcentaje.' : 'número decimal.'),
      ans, u: modo === 'pct' ? '%' : '', d: 6, f: modo === 'pct' ? (x => dec(x) + '\\,\\%') : dec, dis,
      key: key('f2d', modo, a, b), especies: ['He'],
      sol: { qsol: true, datos: ['f = ' + frac(a, b)], piden: modo === 'pct' ? 'El porcentaje.' : 'El decimal.',
        idea: 'Una fracción es una división: numerador entre denominador. Un porcentaje es esa división multiplicada por 100.',
        pasos: modo === 'pct' ? [[frac(a, b) + ' = ' + dec(v), dec(v) + ' \\times 100 = ' + dec(100 * v) + '\\,\\%']] : [[frac(a, b) + ' = ' + a + ' \\div ' + b + ' = ' + dec(v)]],
        res: modo === 'pct' ? dec(100 * v) + '\\,\\%' : dec(v), verif: 'Comprobación: ' + (modo === 'pct' ? '$' + dec(ans) + '\\,\\%$ de 100 da ' + n$(a / b * 100) + ' ✓' : 'al multiplicar $' + dec(v) + ' \\times ' + b + ' = ' + dec(a) + '$ ✓') }
    });
  }));

  Q01.push(P(1, 'problema', 'Porcentaje de una cantidad', 'mc-fracciones', R => {
    const x = pick(R, [5, 10, 12, 15, 20, 25, 30, 40, 50, 60, 75, 80]), m = 20 * R.int(1, 20), ans = m * x / 100, el = pick(R, METALES);
    if (!limpio(ans, 2)) return null;
    return K.num(R, {
      q: 'Una aleación tiene una masa de ' + u$(m, 'g') + ' y contiene ' + pct$(x) + ' de ' + nombre(el) + ' ' + sym(el) + '. ¿Cuántos gramos de ' + nombre(el) + ' hay?',
      ans, u: 'g', d: 2, f: fu('g'),
      dis: [D(m / x, 'n0-porcentaje-dividir'), D(m * x, 'n0-porcentaje-sin-cien'), D(m * x / 10, 'n0-coma-corrida'), D(m * (100 - x) / 100, 'n0-complemento')],
      key: key('pct', el, x, m), especies: [el],
      sol: { qsol: true, datos: ['m = ' + dec(m) + '\\un{g}', 'p = ' + dec(x) + '\\,\\%'], piden: 'La masa de ' + nombre(el) + '.',
        idea: 'El $' + dec(x) + '\\,\\%$ significa $' + dec(x) + '$ de cada $100$: se multiplica la cantidad por $\\dfrac{' + dec(x) + '}{100}$.',
        pasos: [['x = \\dfrac{' + dec(x) + '}{100} \\times ' + dec(m) + '\\un{g}', '= ' + dec(x / 100) + ' \\times ' + dec(m) + '\\un{g}']],
        res: 'x = ' + dec(ans) + '\\un{g}', verif: 'Estimación: el ' + pct$(x) + ' de ' + u$(m, 'g') + ' debe ser menor que el total ✓' }
    });
  }));

  Q01.push(P(1, 'problema', 'Regla de tres directa', 'mc-regla3', R => {
    const a = pick(R, [4, 5, 8, 10, 20, 25]), b = R.int(1, a - 1), k = R.int(2, 9), c = a * k, ans = b * k, el = pick(R, METALES);
    return K.num(R, {
      q: 'En ' + u$(a, 'g') + ' de un mineral hay ' + u$(b, 'g') + ' de ' + nombre(el) + ' ' + sym(el) + '. ¿Cuántos gramos de ' + nombre(el) + ' hay en ' + u$(c, 'g') + ' del mismo mineral?',
      ans, u: 'g', d: 2, f: fu('g'),
      dis: [D(a * b / c, 'n0-regla3-invertida'), D(b + c - a, 'n0-regla3-suma'), D(b * c, 'n0-regla3-sin-dividir'), D(c / b, 'n0-regla3-invertida')],
      key: key('r3', el, a, b, c), especies: [el],
      sol: { qsol: true, datos: [dec(a) + '\\un{g}\\ \\text{mineral} \\rightarrow ' + dec(b) + '\\un{g}\\ \\text{' + nombre(el) + '}', dec(c) + '\\un{g}\\ \\text{mineral} \\rightarrow x'], piden: 'La masa de ' + nombre(el) + ' en la segunda muestra.',
        idea: 'A más mineral, más metal, en la misma proporción: proporción directa.',
        pasos: [['\\dfrac{' + dec(a) + '}{' + dec(b) + '} = \\dfrac{' + dec(c) + '}{x}'], ['x = \\dfrac{' + dec(b) + ' \\times ' + dec(c) + '}{' + dec(a) + '}\\un{g}']],
        res: 'x = ' + dec(ans) + '\\un{g}', verif: 'La muestra es ' + dec(k) + ' veces mayor, así que el metal también: $' + dec(b) + ' \\times ' + dec(k) + ' = ' + dec(ans) + '$ ✓' }
    });
  }));

  Q01.push(P(1, 'grafica', 'Porcentaje de partículas en un recuadro', 'mc-fracciones', R => {
    const N = pick(R, [10, 20, 25, 40, 50]), ps = [10, 20, 25, 30, 40, 60, 70, 75, 80].filter(p => (N * p) % 100 === 0 && p !== 50);
    const p = pick(R, ps), n1 = N * p / 100, n2 = N - n1, [e1, e2] = toma(R, ['He', 'Ne', 'Ar'], 2);
    const cand = [{ t: pct$(100 - p), mis: 'n0-complemento' }, { t: pct$(n1), mis: 'n0-porcentaje-cantidad' }, { t: pct$(r2(n1 / n2 * 100)), mis: 'n0-cociente-invertido' }, { t: pct$(p / 2), mis: null }, { t: pct$(p * 2 > 100 ? p / 4 : p * 2), mis: null }, { t: pct$(r2(N / n1)), mis: null }];
    return K.rep(R, {
      q: 'El recuadro muestra átomos de ' + sym(e1) + ' y de ' + sym(e2) + '. ¿Qué porcentaje de las partículas son átomos de ' + sym(e1) + '?',
      ok: pct$(p), wr: cand,
      fig: { kind: 'particulas', cajas: [{ titulo: 'Recuadro', estado: 'g', especies: [{ id: e1, n: n1 }, { id: e2, n: n2 }] }] },
      key: key('pp', e1, e2, N, n1), especies: [e1, e2],
      sol: { qsol: true, datos: ['\\text{' + nombre(e1) + '}: ' + n1, '\\text{total}: ' + N], piden: 'El porcentaje de ' + nombre(e1) + '.',
        idea: 'Porcentaje = parte entre total, por 100. Primero se cuentan las partículas del dibujo.',
        pasos: [['\\% = \\dfrac{' + n1 + '}{' + N + '} \\times 100', '= ' + dec(n1 / N) + ' \\times 100 = ' + dec(p) + '\\,\\%']],
        res: dec(p) + '\\,\\%', verif: 'Los dos elementos suman $' + dec(p) + ' + ' + dec(100 - p) + ' = 100\\,\\%$ ✓' }
    });
  }));

  Q01.push(P(1, 'concepto', 'Comparar números en notación científica', 'mc-notacion', R => {
    const exps = toma(R, [-6, -5, -4, -3, -2, -1, 2, 3, 4, 5, 6], 5).sort((x, y) => y - x);   // exps[0] es el mayor
    const mant = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 7, 8, 9];
    const mOk = pick(R, [1, 1.5, 2, 2.5, 3]), mBig = pick(R, [7, 8, 9]);
    const ms = exps.map((e, i) => (i === 0 ? mOk : i === 1 ? mBig : pick(R, mant)));
    const lista = exps.map((e, i) => ({ t: '$' + sciM(ms[i], e) + '$', e, m: ms[i], i }));
    const ok = lista[0], big = lista[1], menor = lista[lista.length - 1];
    const wr = lista.slice(1).map(x => ({ t: x.t, mis: x.i === 1 ? 'n0-notacion-mantisa' : (x === menor && menor.e < 0 ? 'n0-exponente-signo' : null) }));
    return K.tt(R, {
      q: 'Una muestra de laboratorio contiene cinco cantidades de partículas, escritas en notación científica. ¿Cuál es la MAYOR?',
      ok: ok.t, wr,
      why: { q: '¿Por qué?', ok: 'Cuando los exponentes son distintos, manda el exponente más grande: cada unidad de exponente multiplica el número por 10.',
        wr: [{ t: 'Manda la mantisa: el número con la mantisa mayor es el mayor.', mis: 'n0-notacion-mantisa' },
          { t: 'Un exponente negativo grande, como $-6$, hace que el número sea muy grande.', mis: 'n0-exponente-signo' },
          { t: 'Se suman la mantisa y el exponente de cada número y se compara el total.', mis: null },
          { t: 'Es el que tiene la mantisa más cercana a 1.', mis: null }] },
      key: key('mayor', exps.join(','), ms.join(',')),
      sol: solC('En notación científica se compara primero el exponente; la mantisa solo desempata si los exponentes son iguales.',
        ['El mayor exponente es $' + ok.e + '$, que corresponde a $' + sciM(ok.m, ok.e) + '$.', 'Aunque $' + sciM(big.m, big.e) + '$ tiene la mantisa $' + dec(big.m) + '$ (mayor), su exponente $' + big.e + '$ es menor.'],
        txt('El de mayor exponente') , 'Estimación: $' + sciM(ok.m, ok.e) + ' = ' + dec(ok.m * Math.pow(10, ok.e)) + '$ frente a $' + sciM(big.m, big.e) + ' = ' + dec(big.m * Math.pow(10, big.e)) + '$ ✓')
    });
  }));

  Q01.push(P(1, 'grafica', 'Redondeo de la lectura de una balanza', 'mc-fracciones', R => {
    const ent = R.int(2, 99), dg = [R.int(0, 9), R.int(0, 9), pick(R, [1, 2, 3, 4, 6, 7, 8, 9])];
    const x = ent + dg[0] / 10 + dg[1] / 100 + dg[2] / 1000, k = R.int(0, 2);
    const p = Math.pow(10, k), rd = Math.round(x * p + 1e-9) / p, tr = Math.floor(x * p + 1e-9) / p, ar = Math.ceil(x * p - 1e-9) / p;
    const f = (v, d) => '$' + Q.n(v, d) + '\\un{g}$';
    const lugar = n => ({ 0: 'unidades', 1: 'décimas', 2: 'centésimas' }[n]);
    const cand = [{ t: f(tr, k), mis: 'n0-redondeo-trunca' }, { t: f(ar, k), mis: 'n0-redondeo-arriba' }, { t: f(Math.round(x * p * 10 + 1e-9) / (p * 10), k + 1), mis: 'n0-redondeo-lugar' }, { t: f(x, 3), mis: 'n0-redondeo-lugar' }];
    if (k > 0) cand.push({ t: f(Math.round(x * p / 10 + 1e-9) / (p / 10), k - 1), mis: 'n0-redondeo-lugar' });
    cand.push({ t: f(Math.floor(x * p * 10 + 1e-9) / (p * 10), k + 1), mis: 'n0-redondeo-trunca' }, { t: f(ar + 1 / p, k), mis: 'n0-redondeo-arriba' });
    return K.rep(R, {
      q: 'La balanza digital de la figura da la masa de una muestra. Redondea la lectura a ' + (k === 0 ? 'unidades (número entero)' : k === 1 ? 'un decimal (décimas)' : 'dos decimales (centésimas)') + '.',
      ok: f(rd, k), wr: cand,
      fig: { kind: 'lab', items: [{ tipo: 'balanza', lectura: Q.n(x, 3).replace('{,}', ',').replace('\\,', ''), unidad: 'g', rotulo: 'Balanza' }] },
      key: key('redb', x.toFixed(3), k),
      sol: { qsol: true, datos: ['m = ' + Q.n(x, 3) + '\\un{g}'], piden: 'La masa redondeada a ' + lugar(k) + '.',
        idea: 'Se conserva la cifra de las ' + lugar(k) + ' y se mira la siguiente: si es 5 o más, sube una unidad; si es menos de 5, se queda igual.',
        pasos: [pt('La cifra siguiente es $' + (k === 0 ? Math.floor(x * 10) % 10 : dg[k]) + '$, así que ' + ((k === 0 ? Math.floor(x * 10) % 10 : dg[k]) >= 5 ? 'la cifra anterior sube.' : 'la cifra anterior se queda.'))],
        res: 'm \\approx ' + Q.n(rd, k) + '\\un{g}', verif: 'Si truncaras, quedaría $' + Q.n(tr, k) + '$: eso no es redondear.' }
    });
  }));

  Q01.push(P(1, 'problema', 'Escribir en notación científica', 'mc-notacion', R => {
    const m = pick(R, [1.2, 2, 2.5, 3, 4.5, 5, 6.4, 7, 8.1, 9.6]), e = R.int(3, 8), N = Math.round(m * Math.pow(10, e)), v = N;
    return K.num(R, {
      q: 'Una muestra tiene ' + n$(N) + ' partículas. Escribe esta cantidad en notación científica.',
      ans: v, u: '', d: 9, f: sci,
      dis: [D(v * 10, 'n0-coma-corrida'), D(v / 10, 'n0-coma-corrida'), D(m / Math.pow(10, e), 'n0-exponente-signo'), D(v * 100, 'n0-coma-corrida')],
      key: key('sci', m, e),
      sol: { qsol: true, datos: ['N = ' + dec(N)], piden: 'La cantidad como $a \\times 10^{n}$ con $1 \\le a < 10$.',
        idea: 'Se corre la coma hasta dejar una sola cifra entera; el número de lugares recorridos es el exponente.',
        pasos: [['N = ' + dec(m) + ' \\times 10^{' + e + '}'], ['\\text{la coma se corrió } ' + e + ' \\text{ lugares a la izquierda}']],
        res: 'N = ' + sciM(m, e), verif: 'Al revés: $' + dec(m) + ' \\times 10^{' + e + '}$ corre la coma ' + e + ' lugares a la derecha y da ' + n$(N) + ' ✓' }
    });
  }));

  // ---- d2 ----
  Q01.push(P(2, 'problema', 'Porcentaje de una parte respecto del total', 'mc-fracciones', R => {
    const t = pick(R, [40, 80, 120, 160, 200, 240, 400]), pc = pick(R, [5, 10, 12.5, 15, 20, 25, 30, 40, 60, 62.5, 75, 80]), p = t * pc / 100, el = pick(R, METALES);
    if (!limpio(p, 2) || p >= t) return null;
    return K.num(R, {
      q: 'Un mineral de ' + u$(t, 'g') + ' contiene ' + u$(p, 'g') + ' de ' + nombre(el) + ' ' + sym(el) + '. ¿Qué porcentaje de la masa del mineral es ' + nombre(el) + '?',
      ans: pc, u: '%', d: 2, f: v => dec(v) + '\\,\\%',
      dis: [D(r2(t / p * 100), 'n0-cociente-invertido'), D(r2(p / t), 'n0-porcentaje-sin-cien'), D(r2(p / (t - p) * 100), 'e-porcentaje-base'), D(100 - pc, 'n0-complemento')],
      key: key('pp2', el, t, p), especies: [el],
      sol: { qsol: true, datos: ['\\text{parte} = ' + dec(p) + '\\un{g}', '\\text{total} = ' + dec(t) + '\\un{g}'], piden: 'El porcentaje de ' + nombre(el) + '.',
        idea: 'Porcentaje = parte entre total, por 100.',
        pasos: [['\\% = \\dfrac{' + dec(p) + '}{' + dec(t) + '} \\times 100', '= ' + dec(p / t) + ' \\times 100']],
        res: dec(pc) + '\\,\\%', verif: 'La parte es menor que el total, así que el porcentaje es menor que $100\\,\\%$ ✓' }
    });
  }));

  Q01.push(P(2, 'problema', 'Despejar una incógnita', 'mc-despeje', R => {
    const forma = R.int(0, 1), obj = R.int(0, 1);
    if (forma === 0) {
      const rho = pick(R, [0.8, 1.2, 1.5, 2, 2.5, 0.9, 1.25]), V = pick(R, [10, 20, 25, 40, 50, 80, 100]), m = r2(rho * V);
      const base = '$\\rho = \\dfrac{m}{V}$, donde $\\rho$ es la densidad en $\\mathrm{g/mL}$, $m$ la masa en gramos y $V$ el volumen en mililitros. ';
      if (obj === 0) return K.num(R, { q: base + 'Una muestra tiene $\\rho = ' + dec(rho) + '\\un{g/mL}$ y $V = ' + dec(V) + '\\un{mL}$. ¿Cuál es su masa?', ans: m, u: 'g', d: 2, f: fu('g'),
        dis: [D(r2(rho / V), 'n0-despeje-invertido'), D(r2(V / rho), 'n0-despeje-invertido'), D(r2(rho + V)), D(r2(V - rho))], key: key('desp', 'rho-m', rho, V),
        sol: { qsol: true, datos: ['\\rho = ' + dec(rho) + '\\un{g/mL}', 'V = ' + dec(V) + '\\un{mL}'], piden: 'La masa $m$.', idea: 'El volumen $V$ divide a $m$; al despejar pasa al otro lado multiplicando.',
          pasos: [['\\rho = \\dfrac{m}{V} \\Rightarrow m = \\rho\\,V'], ['m = ' + dec(rho) + '\\un{g/mL} \\times ' + dec(V) + '\\un{mL}']], res: 'm = ' + dec(m) + '\\un{g}', verif: 'Unidades: $\\mathrm{g/mL} \\times \\mathrm{mL} = \\mathrm{g}$ ✓' } });
      return K.num(R, { q: base + 'Una muestra de ' + u$(m, 'g') + ' tiene $\\rho = ' + dec(rho) + '\\un{g/mL}$. ¿Qué volumen ocupa?', ans: V, u: 'mL', d: 2, f: fu('mL'),
        dis: [D(r2(m * rho), 'n0-despeje-invertido'), D(r2(rho / m), 'n0-despeje-invertido'), D(r2(m - rho)), D(r2(m + rho))], key: key('desp', 'rho-v', rho, V),
        sol: { qsol: true, datos: ['m = ' + dec(m) + '\\un{g}', '\\rho = ' + dec(rho) + '\\un{g/mL}'], piden: 'El volumen $V$.', idea: 'Se multiplican los dos lados por $V$ y luego se divide entre $\\rho$.',
          pasos: [['\\rho = \\dfrac{m}{V} \\Rightarrow V = \\dfrac{m}{\\rho}'], ['V = \\dfrac{' + dec(m) + '\\un{g}}{' + dec(rho) + '\\un{g/mL}}']], res: 'V = ' + dec(V) + '\\un{mL}', verif: 'Unidades: $\\mathrm{g} \\div (\\mathrm{g/mL}) = \\mathrm{mL}$ ✓' } });
    }
    const M = pick(R, [18, 40, 44, 58.5, 98, 32, 17, 74]), n = pick(R, [0.25, 0.5, 1, 1.5, 2, 2.5, 3, 4]), m = r2(n * M);
    const base = '$n = \\dfrac{m}{M}$, donde $n$ es la cantidad en mol, $m$ la masa en gramos y $M$ la masa molar en $\\mathrm{g/mol}$. ';
    if (obj === 0) return K.num(R, { q: base + 'Una sustancia tiene $M = ' + dec(M) + '\\un{g/mol}$ y se tienen $n = ' + dec(n) + '\\un{mol}$. ¿Cuál es la masa?', ans: m, u: 'g', d: 2, f: fu('g'),
      dis: [D(r2(M / n), 'n0-despeje-invertido'), D(r2(n / M), 'n0-despeje-invertido'), D(r2(M + n)), D(r2(M - n))], key: key('desp', 'n-m', M, n),
      sol: { qsol: true, datos: ['n = ' + dec(n) + '\\un{mol}', 'M = ' + dec(M) + '\\un{g/mol}'], piden: 'La masa $m$.', idea: 'La masa molar $M$ divide a $m$; al despejar pasa multiplicando.',
        pasos: [['n = \\dfrac{m}{M} \\Rightarrow m = n\\,M'], ['m = ' + dec(n) + '\\un{mol} \\times ' + dec(M) + '\\un{g/mol}']], res: 'm = ' + dec(m) + '\\un{g}', verif: 'Unidades: $\\mathrm{mol} \\times \\mathrm{g/mol} = \\mathrm{g}$ ✓' } });
    return K.num(R, { q: base + 'Se tienen ' + u$(m, 'g') + ' de una sustancia, que son $n = ' + dec(n) + '\\un{mol}$. ¿Cuál es su masa molar?', ans: M, u: 'g/mol', d: 2, f: fu('g/mol'),
      dis: [D(r2(m * n), 'n0-despeje-invertido'), D(r2(n / m), 'n0-despeje-invertido'), D(r2(m - n)), D(r2(m + n))], key: key('desp', 'n-M', M, n),
      sol: { qsol: true, datos: ['m = ' + dec(m) + '\\un{g}', 'n = ' + dec(n) + '\\un{mol}'], piden: 'La masa molar $M$.', idea: 'Se multiplica por $M$ y se divide entre $n$.',
        pasos: [['n = \\dfrac{m}{M} \\Rightarrow M = \\dfrac{m}{n}'], ['M = \\dfrac{' + dec(m) + '\\un{g}}{' + dec(n) + '\\un{mol}}']], res: 'M = ' + dec(M) + '\\un{g/mol}', verif: 'Unidades: $\\mathrm{g} \\div \\mathrm{mol} = \\mathrm{g/mol}$ ✓' } });
  }));

  Q01.push(P(2, 'problema', 'Regla de tres con decimales y prefijos', 'mc-regla3', R => {
    const el = pick(R, METALES), modo = R.int(0, 1);
    if (modo === 0) {
      const a = pick(R, [0.5, 2, 2.5, 4, 5]), r = pick(R, [0.2, 0.4, 0.5, 0.6, 0.8]), b = r2(a * r), c = pick(R, [1.5, 3, 7.5, 10, 12.5, 15, 20]), ans = b * c / a;
      if (!limpio(ans, 3) || !limpio(b, 2)) return null;
      return K.num(R, { q: 'En ' + u$(a, 'g') + ' de una roca hay ' + u$(b, 'g') + ' de ' + nombre(el) + ' ' + sym(el) + '. ¿Cuántos gramos de ' + nombre(el) + ' hay en ' + u$(c, 'g') + ' de la misma roca?',
        ans, u: 'g', d: 3, f: fu('g'), dis: [D(a * b / c, 'n0-regla3-invertida'), D(b + c - a, 'n0-regla3-suma'), D(b * c, 'n0-regla3-sin-dividir'), D(c / b, 'n0-regla3-invertida')],
        key: key('r3d', el, a, b, c), especies: [el],
        sol: { qsol: true, datos: [dec(a) + '\\un{g} \\rightarrow ' + dec(b) + '\\un{g}', dec(c) + '\\un{g} \\rightarrow x'], piden: 'La masa de ' + nombre(el) + '.', idea: 'Proporción directa con decimales: se plantea igual que con enteros.',
          pasos: [['\\dfrac{' + dec(a) + '}{' + dec(b) + '} = \\dfrac{' + dec(c) + '}{x}'], ['x = \\dfrac{' + dec(b) + ' \\times ' + dec(c) + '}{' + dec(a) + '}\\un{g}']], res: 'x = ' + dec(ans) + '\\un{g}', verif: 'La roca es ' + n$(c / a) + ' veces mayor, el metal también ✓' } });
    }
    const a = pick(R, [200, 250, 400, 500]), b = pick(R, [20, 40, 50, 80, 100]), cg = pick(R, [0.5, 1, 1.5, 2, 2.5]), ans = b * cg * 1000 / a;
    if (!limpio(ans, 2) || b >= a) return null;
    return K.num(R, { q: 'En ' + u$(a, 'mg') + ' de una roca hay ' + u$(b, 'mg') + ' de ' + nombre(el) + ' ' + sym(el) + '. ¿Cuántos miligramos de ' + nombre(el) + ' hay en ' + u$(cg, 'g') + ' de la misma roca? (' + n$(1) + ' g = ' + n$(1000) + ' mg)',
      ans, u: 'mg', d: 2, f: fu('mg'), dis: [D(r2(b * cg / a), 'e-prefijo'), D(r2(ans / 1000), 'e-prefijo'), D(r2(ans * 1000), 'e-prefijo'), D(r2(a * b / (cg * 1000)), 'n0-regla3-invertida')],
      key: key('r3m', el, a, b, cg), especies: [el],
      sol: { qsol: true, datos: [dec(a) + '\\un{mg} \\rightarrow ' + dec(b) + '\\un{mg}', dec(cg) + '\\un{g} = ' + dec(cg * 1000) + '\\un{mg}'], piden: 'Los miligramos de ' + nombre(el) + '.', idea: 'Primero se pasan las dos masas de roca a la misma unidad (mg) y luego se aplica la regla de tres.',
        pasos: [[dec(cg) + '\\un{g} \\times \\dfrac{1000\\un{mg}}{1\\un{g}} = ' + dec(cg * 1000) + '\\un{mg}'], ['x = \\dfrac{' + dec(b) + ' \\times ' + dec(cg * 1000) + '}{' + dec(a) + '}\\un{mg}']], res: 'x = ' + dec(ans) + '\\un{mg}', verif: 'La roca de ' + u$(cg * 1000, 'mg') + ' es ' + n$(cg * 1000 / a) + ' veces mayor que la de ' + u$(a, 'mg') + ' ✓' } });
  }));

  Q01.push(P(2, 'problema', 'Suma y resta de fracciones', 'mc-fracciones', R => {
    const dens = [2, 3, 4, 5, 6, 8, 10, 12], b = pick(R, dens), d = pick(R, dens), a = R.int(1, b - 1), c = R.int(1, d - 1), s = a / b + c / d;
    if (s >= 0.95 || b === d && a + c >= b) return null;
    const modo = R.int(0, 1), ans = modo === 0 ? s : 1 - s;
    const mcm = b * d / gcd(b, d), nn = a * mcm / b + c * mcm / d;
    const dis = modo === 0 ? [D((a + c) / (b + d), 'n0-fraccion-suma'), D(1 - s, 'n0-complemento'), D(a / b * c / d), D(Math.abs(a / b - c / d)), D(a / b), D(c / d), D(s + 0.5 > 1 ? s / 2 : s + 0.5)]
      : [D(s, 'n0-complemento'), D(1 - (a + c) / (b + d), 'n0-fraccion-suma'), D(1 - a / b), D(1 - c / d), D(a / b), D(c / d), D(s / 2)];
    return K.num(R, {
      q: 'El lunes se usa $' + frac(a, b) + '$ de una muestra de $\\ce{NaCl}$ y el martes $' + frac(c, d) + '$ de la misma muestra. ¿Qué fracción de la muestra ' + (modo === 0 ? 'se usó en total?' : 'queda sin usar?'),
      ans, u: '', d: 6, f: fracV, conservar: true, dis, key: key('fsum', a, b, c, d, modo), especies: ['NaCl'],
      sol: { qsol: true, datos: ['\\text{lunes} = ' + frac(a, b), '\\text{martes} = ' + frac(c, d)], piden: modo === 0 ? 'La fracción usada en total.' : 'La fracción que queda.',
        idea: 'Para sumar fracciones se busca un denominador común y se suman solo los numeradores.',
        pasos: [[frac(a, b) + ' + ' + frac(c, d) + ' = \\dfrac{' + a * mcm / b + '}{' + mcm + '} + \\dfrac{' + c * mcm / d + '}{' + mcm + '} = \\dfrac{' + nn + '}{' + mcm + '} = ' + fracV(s)]].concat(modo === 1 ? [['1 - ' + fracV(s) + ' = ' + fracV(ans)]] : []),
        res: fracV(ans), verif: 'El resultado ' + (modo === 0 ? 'está entre 0 y 1 y es mayor que cada fracción por separado' : 'es menor que 1 y, sumado a lo usado, da 1') + ' ✓' }
    });
  }));

  Q01.push(P(2, 'problema', 'Multiplicar y dividir con notación científica', 'mc-notacion', R => {
    const modo = R.int(0, 1);
    if (modo === 0) {
      const a = pick(R, [1, 1.5, 2, 3, 4]), b = pick(R, [1, 2, 2.5, 3]), m = R.int(-5, 8), n = R.int(-5, 8);
      if (a * b >= 10) return null;
      const ans = a * b * Math.pow(10, m + n);
      return K.num(R, { q: 'Calcula $(' + sciM(a, m) + ')(' + sciM(b, n) + ')$ y escribe el resultado en notación científica.', ans, u: '', d: 9, f: sci,
        dis: [D(a * b * Math.pow(10, m * n), 'n0-exponentes-producto'), D(a * b * Math.pow(10, m - n), 'n0-exponentes-division'), D((a + b) * Math.pow(10, m + n)), D(a * b * Math.pow(10, -(m + n)), 'n0-exponente-signo')],
        key: key('smul', a, m, b, n),
        sol: { qsol: true, datos: ['(' + sciM(a, m) + ')(' + sciM(b, n) + ')'], piden: 'El producto en notación científica.', idea: 'Se multiplican las mantisas y se SUMAN los exponentes.',
          pasos: [['(' + dec(a) + ' \\times ' + dec(b) + ') \\times 10^{' + m + ' + ' + (n < 0 ? '(' + n + ')' : n) + '}'], ['= ' + dec(a * b) + ' \\times 10^{' + (m + n) + '}']], res: sci(ans), verif: 'La mantisa $' + dec(a * b) + '$ está entre 1 y 10: no hay que ajustar el exponente ✓' } });
    }
    const b = pick(R, [1, 2, 3, 4, 5]), q = pick(R, [1, 1.5, 2, 3]), a = b * q, m = R.int(-2, 9), n = R.int(-4, 5);
    if (a >= 10 || !limpio(a, 2)) return null;
    const ans = q * Math.pow(10, m - n);
    return K.num(R, { q: 'Calcula $\\dfrac{' + sciM(a, m) + '}{' + sciM(b, n) + '}$ y escribe el resultado en notación científica.', ans, u: '', d: 9, f: sci,
      dis: [D(q * Math.pow(10, m + n), 'n0-exponentes-division'), D(q * Math.pow(10, n - m), 'n0-exponente-signo'), D(q * Math.pow(10, m / (n || 1)), null), D(b / a * Math.pow(10, m - n), 'n0-fraccion-invertida')],
      key: key('sdiv', a, m, b, n),
      sol: { qsol: true, datos: ['\\dfrac{' + sciM(a, m) + '}{' + sciM(b, n) + '}'], piden: 'El cociente en notación científica.', idea: 'Se dividen las mantisas y se RESTAN los exponentes.',
        pasos: [['\\dfrac{' + dec(a) + '}{' + dec(b) + '} \\times 10^{' + m + ' - (' + n + ')}'], ['= ' + dec(q) + ' \\times 10^{' + (m - n) + '}']], res: sci(ans), verif: 'La mantisa $' + dec(q) + '$ está entre 1 y 10 ✓' } });
  }));

  Q01.push(P(2, 'grafica', 'Comparar porcentajes de dos recuadros', 'mc-fracciones', R => {
    const tot = [10, 20, 25, 30, 40, 50], tA = pick(R, tot), tB = pick(R, tot.filter(x => x !== tA));
    const lista = [10, 20, 25, 30, 40, 50, 60, 70, 75, 80];
    const pA = pick(R, lista.filter(p => (tA * p) % 100 === 0)), pB = pick(R, lista.filter(p => (tB * p) % 100 === 0 && p !== pA));
    const nA = tA * pA / 100, nB = tB * pB / 100;
    if ((nA > nB) === (pA > pB) || nA === nB) return null;
    const win = pA > pB ? 'A' : 'B', lose = win === 'A' ? 'B' : 'A';
    return K.rep(R, {
      q: 'Cada recuadro contiene átomos de $\\ce{He}$ y de $\\ce{Ne}$. ¿En cuál recuadro es MAYOR el porcentaje de átomos de $\\ce{He}$?',
      ok: 'En el recuadro ' + win,
      wr: [{ t: 'En el recuadro ' + lose, mis: 'n0-porcentaje-cantidad' }, { t: 'En los dos es igual', mis: null }, { t: 'No se puede decidir sin conocer la masa de cada átomo', mis: null }, { t: 'No se puede decidir porque los recuadros tienen distinto número de partículas', mis: 'n0-porcentaje-cantidad' }],
      fig: { kind: 'particulas', cajas: [{ titulo: 'Recuadro A', estado: 'g', especies: [{ id: 'He', n: nA }, { id: 'Ne', n: tA - nA }] }, { titulo: 'Recuadro B', estado: 'g', especies: [{ id: 'He', n: nB }, { id: 'Ne', n: tB - nB }] }] },
      key: key('cmp', tA, nA, tB, nB), especies: ['He', 'Ne'],
      sol: { qsol: true, datos: ['A: ' + nA + '\\ \\text{de}\\ ' + tA, 'B: ' + nB + '\\ \\text{de}\\ ' + tB], piden: 'El recuadro con mayor porcentaje de $\\ce{He}$.', idea: 'Se compara la fracción de cada recuadro, no la cantidad de átomos de $\\ce{He}$.',
        pasos: [['A:\\ \\dfrac{' + nA + '}{' + tA + '} \\times 100 = ' + dec(pA) + '\\,\\%'], ['B:\\ \\dfrac{' + nB + '}{' + tB + '} \\times 100 = ' + dec(pB) + '\\,\\%']],
        res: txt('Recuadro ' + win), verif: 'El recuadro ' + lose + ' tiene más átomos de $\\ce{He}$ en cantidad, pero un porcentaje menor ✓' }
    });
  }));

  Q01.push(P(2, 'concepto', 'Proporcionalidad directa', 'mc-regla3', R => {
    const sp = pick(R, ['Fe', 'Cu', 'Al', 'NaCl', 'CaCO3', 'C12H22O11', 'Mg', 'Zn', 'S', 'H2O', 'C6H12O6', 'Ag']), f = pick(R, [2, 3, 4, 5, 10]), reduce = R.int(0, 1);
    const par = pick(R, [['la masa de la muestra', 'el número de partículas que contiene'], ['el número de partículas de la muestra', 'su masa'], ['la masa de la muestra', 'el volumen que ocupa a la misma temperatura']]);
    const cambio = reduce ? 'se reduce a la ' + ({ 2: 'mitad', 3: 'tercera parte', 4: 'cuarta parte', 5: 'quinta parte', 10: 'décima parte' }[f]) : 'se ' + ({ 2: 'duplica', 3: 'triplica', 4: 'cuadruplica', 5: 'multiplica por 5', 10: 'multiplica por 10' }[f]);
    const ok = reduce ? 'También se divide entre $' + f + '$' : 'También se multiplica por $' + f + '$';
    return K.tt(R, {
      q: 'Una muestra pura de ' + ce(sp) + ' se analiza a temperatura constante. Si ' + par[0] + ' ' + cambio + ', ¿qué pasa con ' + par[1] + '?',
      ok, wr: [{ t: reduce ? 'Se multiplica por $' + f + '$' : 'Se divide entre $' + f + '$', mis: 'n0-regla3-invertida' }, { t: reduce ? 'Disminuye en $' + f + '$ unidades' : 'Aumenta en $' + f + '$ unidades', mis: 'n0-regla3-suma' }, { t: 'No cambia', mis: null }, { t: 'Se multiplica por $' + f * f + '$', mis: null }],
      why: { ok: 'El cociente entre las dos cantidades es constante: si una se multiplica por un número, la otra se multiplica por el mismo número.',
        wr: [{ t: 'Cuando una cantidad aumenta, la otra debe disminuir para compensar.', mis: 'n0-regla3-invertida' }, { t: 'A las dos cantidades se les suma o se les resta el mismo número.', mis: 'n0-regla3-suma' }, { t: 'Las dos cantidades son independientes entre sí.', mis: null }, { t: 'Depende del color de la sustancia.', mis: null }] },
      key: key('prop', sp, f, reduce, par[0].length), especies: [sp],
      sol: solC('En una muestra pura, más masa significa proporcionalmente más partículas (y más volumen): es una proporción directa.',
        ['Si una cantidad ' + cambio + ', la otra cambia igual: $\\dfrac{a}{b} = \\text{constante}$.'], txt(reduce ? 'Se divide entre ' + f : 'Se multiplica por ' + f), 'Regla de tres: $\\dfrac{1}{x} = \\dfrac{' + (reduce ? '1/' + f : f) + '}{y}$ mantiene el cociente ✓')
    });
  }));

  Q01.push(P(2, 'problema', 'Notación científica y decimales', 'mc-notacion', R => {
    const m = pick(R, [1.5, 2, 2.5, 3, 4.5, 5, 6.4, 7, 8, 9]);
    if (R.int(0, 1) === 0) {
      const e = pick(R, [-6, -5, -4, -3, -2, 2, 3, 4, 5]), v = m * Math.pow(10, e);
      return K.num(R, { q: 'Una masa medida es $' + sciM(m, e) + '\\un{g}$. Escríbela como número decimal (en gramos).', ans: v, u: 'g', d: 9, f: fu('g'),
        dis: [D(v * 10, 'n0-coma-corrida'), D(v / 10, 'n0-coma-corrida'), D(m * Math.pow(10, -e), 'n0-exponente-signo'), D(v * 100, 'n0-coma-corrida')], key: key('dec', m, e),
        sol: { qsol: true, datos: ['m = ' + sciM(m, e) + '\\un{g}'], piden: 'La masa como decimal.', idea: 'El exponente ' + (e < 0 ? 'negativo corre la coma a la izquierda' : 'positivo corre la coma a la derecha') + ' tantos lugares como indique.',
          pasos: [['10^{' + e + '} = ' + dec(Math.pow(10, e))], ['' + dec(m) + ' \\times ' + dec(Math.pow(10, e)) + ' = ' + dec(v)]], res: 'm = ' + dec(v) + '\\un{g}', verif: 'Un exponente ' + (e < 0 ? 'negativo' : 'positivo') + ' da un número ' + (e < 0 ? 'pequeño' : 'grande') + ' ✓' } });
    }
    const e = pick(R, [-6, -5, -4, -3, -2]), v = m * Math.pow(10, e);
    return K.num(R, { q: 'El espesor de una lámina, en metros, es $' + dec(v) + '$. Escríbela en notación científica.', ans: v, u: 'm', d: 12, f: v2 => sci(v2) + '\\un{m}',
      dis: [D(m * Math.pow(10, e + 1), 'n0-coma-corrida'), D(m * Math.pow(10, e - 1), 'n0-coma-corrida'), D(m * Math.pow(10, -e), 'n0-exponente-signo'), D(m * Math.pow(10, e + 2), 'n0-coma-corrida')], key: key('dec2', m, e),
      sol: { qsol: true, datos: ['x = ' + dec(v)], piden: 'El número como $a \\times 10^{n}$.', idea: 'Se corre la coma a la derecha hasta dejar una cifra entera distinta de cero; el exponente es negativo e igual al número de lugares.',
        pasos: [['x = ' + sciM(m, e)], ['\\text{la coma se corrió } ' + (-e) + ' \\text{ lugares a la derecha}']], res: 'x = ' + sciM(m, e) + '\\un{m}', verif: 'Al revés: $10^{' + e + '} = ' + dec(Math.pow(10, e)) + '$ y $' + dec(m) + ' \\times ' + dec(Math.pow(10, e)) + ' = ' + dec(v) + '$ ✓' } });
  }));

  Q01.push(P(2, 'pasos', 'Pureza de una muestra', 'mc-fracciones', R => {
    const a = pick(R, [40, 50, 80, 100, 200, 250]), ip = pick(R, [5, 10, 15, 20, 25, 30, 40]), b = a * ip / 100, sp = pick(R, ['CaCO3', 'NaCl', 'Fe', 'Cu', 'Zn', 'Al']);
    if (!limpio(b, 2)) return null;
    const ans = 100 - ip;
    return K.num(R, {
      q: 'Una muestra impura de ' + ce(sp) + ' tiene una masa de ' + u$(a, 'g') + ' y contiene ' + u$(b, 'g') + ' de impurezas. ¿Qué porcentaje de la muestra es ' + ce(sp) + ' puro?',
      kind: 'pasos', ans, u: '%', d: 2, f: v => dec(v) + '\\,\\%',
      dis: [D(ip, 'n0-complemento'), D(r2((a - b) / b * 100), 'e-porcentaje-base'), D(r2(a / (a - b) * 100), 'n0-cociente-invertido'), D(r2((a - b) / a), 'n0-porcentaje-sin-cien')],
      key: key('pur', sp, a, b), especies: [sp],
      sol: { qsol: true, datos: ['m_{\\text{muestra}} = ' + dec(a) + '\\un{g}', 'm_{\\text{impurezas}} = ' + dec(b) + '\\un{g}'], piden: 'El porcentaje de sustancia pura.', idea: 'Primero se halla la masa pura; luego se calcula su porcentaje sobre la masa total de la muestra.',
        pasos: [['m_{\\text{pura}} = ' + dec(a) + ' - ' + dec(b) + ' = ' + dec(a - b) + '\\un{g}'], ['\\% = \\dfrac{' + dec(a - b) + '}{' + dec(a) + '} \\times 100']], res: dec(ans) + '\\,\\%', verif: 'Pureza + impurezas: $' + dec(ans) + ' + ' + dec(ip) + ' = 100\\,\\%$ ✓' }
    });
  }));

  // ---- d3 ----
  Q01.push(P(3, 'pasos', 'Porcentajes encadenados', 'mc-fracciones', R => {
    const m = pick(R, [200, 400, 500, 800, 1000]), p1 = pick(R, [25, 50, 60, 75, 80, 90]), p2 = pick(R, [10, 20, 25, 40, 50, 60]), ans = m * p1 * p2 / 10000, sp = pick(R, ['CaCO3', 'Fe2O3', 'NaCl', 'Zn']);
    if (!limpio(ans, 2)) return null;
    return K.num(R, {
      q: 'Una muestra de ' + ce(sp) + ' de ' + u$(m, 'g') + ' tiene una pureza de ' + pct$(p1) + '. De la parte pura, solo reacciona el ' + pct$(p2) + '. ¿Cuántos gramos de ' + ce(sp) + ' reaccionan?',
      kind: 'pasos', ans, u: 'g', d: 2, f: fu('g'),
      dis: [D(m * (p1 + p2) / 100, null), D(m * p1 / 100, null), D(m * p2 / 100, null), D(m * p1 * p2 / 100, 'n0-porcentaje-sin-cien'), D(m * (100 - p1) * p2 / 10000, 'n0-complemento')],
      key: key('ench', sp, m, p1, p2), especies: [sp],
      sol: { qsol: true, datos: ['m = ' + dec(m) + '\\un{g}', '\\text{pureza} = ' + dec(p1) + '\\,\\%', '\\text{reacciona} = ' + dec(p2) + '\\,\\%'], piden: 'Los gramos que reaccionan.', idea: 'Cada porcentaje se aplica a la cantidad que dejó el paso anterior: primero la pureza, luego la parte que reacciona.',
        pasos: [['m_{\\text{pura}} = ' + dec(m) + ' \\times ' + dec(p1 / 100) + ' = ' + dec(m * p1 / 100) + '\\un{g}'], ['m_{\\text{reacciona}} = ' + dec(m * p1 / 100) + ' \\times ' + dec(p2 / 100) + ' = ' + dec(ans) + '\\un{g}']], res: 'm = ' + dec(ans) + '\\un{g}', verif: 'El resultado es menor que la masa pura ' + u$(m * p1 / 100, 'g') + ' y que la muestra ✓' }
    });
  }));

  Q01.push(P(3, 'pasos', 'Notación científica con ajuste del exponente', 'mc-notacion', R => {
    const modo = R.int(0, 1);
    if (modo === 0) {
      const a = pick(R, [2, 3, 4, 5, 6, 7, 8]), b = pick(R, [2, 3, 4, 5, 6, 7, 8]), m = R.int(15, 21), n = R.int(2, 6);
      if (a * b < 10) return null;
      const ans = a * b * Math.pow(10, m + n);
      return K.num(R, { q: 'Cada gota de un líquido tiene $' + sciM(a, m) + '$ moléculas y se usan $' + sciM(b, n) + '$ gotas. ¿Cuántas moléculas hay en total? Escribe el resultado en notación científica.', kind: 'pasos', ans, u: '', d: 0, f: sci,
        dis: [D(a * b * Math.pow(10, m + n) / 10, 'n0-notacion-arrastre'), D(a * b * Math.pow(10, m + n) * 10, 'n0-notacion-arrastre'), D(a * b * Math.pow(10, m * n), 'n0-exponentes-producto'), D((a + b) * Math.pow(10, m + n))],
        key: key('sadj', a, m, b, n),
        sol: { qsol: true, datos: ['N_1 = ' + sciM(a, m), 'N_2 = ' + sciM(b, n)], piden: 'El producto en notación científica.', idea: 'Se multiplican mantisas y se suman exponentes; si la mantisa pasa de 10, se corre la coma y se ajusta el exponente.',
          pasos: [['(' + dec(a) + ' \\times ' + dec(b) + ') \\times 10^{' + (m + n) + '} = ' + dec(a * b) + ' \\times 10^{' + (m + n) + '}'], ['' + dec(a * b) + ' = ' + dec(a * b / 10) + ' \\times 10 \\Rightarrow ' + dec(a * b / 10) + ' \\times 10^{' + (m + n + 1) + '}']], res: sci(ans), verif: 'La mantisa queda entre 1 y 10 ✓' } });
    }
    const b = pick(R, [4, 5, 6, 8]), a = pick(R, [1, 2, 3]), m = R.int(-2, 9), n = R.int(-4, 5);
    if (a >= b) return null;
    const ans = (a / b) * Math.pow(10, m - n);
    if (!limpio(a / b * 10, 3)) return null;
    return K.num(R, { q: 'Calcula $\\dfrac{' + sciM(a, m) + '}{' + sciM(b, n) + '}$ y escribe el resultado en notación científica.', kind: 'pasos', ans, u: '', d: 12, f: sci,
      dis: [D(ans / 10, 'n0-notacion-arrastre'), D(ans * 10, 'n0-notacion-arrastre'), D((a / b) * Math.pow(10, m + n), 'n0-exponentes-division'), D((b / a) * Math.pow(10, m - n), 'n0-fraccion-invertida')], key: key('sadj2', a, m, b, n),
      sol: { qsol: true, datos: ['\\dfrac{' + sciM(a, m) + '}{' + sciM(b, n) + '}'], piden: 'El cociente en notación científica.', idea: 'Se dividen las mantisas y se restan los exponentes; como la mantisa sale menor que 1, se ajusta el exponente.',
        pasos: [['\\dfrac{' + dec(a) + '}{' + dec(b) + '} \\times 10^{' + (m - n) + '} = ' + dec(a / b) + ' \\times 10^{' + (m - n) + '}'], ['' + dec(a / b) + ' = ' + dec(a / b * 10) + ' \\times 10^{-1} \\Rightarrow ' + dec(a / b * 10) + ' \\times 10^{' + (m - n - 1) + '}']], res: sci(ans), verif: 'La mantisa queda entre 1 y 10 ✓' } });
  }));

  Q01.push(P(3, 'pasos', 'Volumen total de dos líquidos', 'mc-despeje', R => {
    const V1 = pick(R, [20, 25, 40, 50]), V2 = pick(R, [10, 20, 30, 40]), [r1, r2_] = toma(R, [0.8, 1.2, 1.5, 2, 2.5], 2), m1 = r2(r1 * V1), m2 = r2(r2_ * V2), ans = V1 + V2;
    const mt = m1 + m2;
    return K.num(R, {
      q: 'Se mezclan dos líquidos que no reaccionan: ' + u$(m1, 'g') + ' del líquido A ($\\rho = ' + dec(r1) + '\\un{g/mL}$) y ' + u$(m2, 'g') + ' del líquido B ($\\rho = ' + dec(r2_) + '\\un{g/mL}$). Usa $\\rho = \\dfrac{m}{V}$ y suma los volúmenes. ¿Qué volumen total ocupan?',
      kind: 'pasos', ans, u: 'mL', d: 2, f: fu('mL'),
      dis: [D(r2(mt / r1), 'n0-despeje-invertido'), D(r2(mt / r2_), 'n0-despeje-invertido'), D(r2(mt / ((r1 + r2_) / 2)), 'n0-orden-operaciones'), D(r2(m1 * r1 + m2 * r2_), 'n0-despeje-invertido')],
      key: key('vmez', m1, r1, m2, r2_),
      sol: { qsol: true, datos: ['m_A = ' + dec(m1) + '\\un{g},\\ \\rho_A = ' + dec(r1) + '\\un{g/mL}', 'm_B = ' + dec(m2) + '\\un{g},\\ \\rho_B = ' + dec(r2_) + '\\un{g/mL}'], piden: 'El volumen total.', idea: 'Se halla el volumen de cada líquido con $V = m/\\rho$ y luego se suman.',
        pasos: [['V_A = \\dfrac{' + dec(m1) + '}{' + dec(r1) + '} = ' + dec(V1) + '\\un{mL}'], ['V_B = \\dfrac{' + dec(m2) + '}{' + dec(r2_) + '} = ' + dec(V2) + '\\un{mL}'], ['V = ' + dec(V1) + ' + ' + dec(V2)]], res: 'V = ' + dec(ans) + '\\un{mL}', verif: 'Las masas se suman a ' + u$(mt, 'g') + ', pero los volúmenes se hallan por separado porque las densidades son distintas ✓' }
    });
  }));

  Q01.push(P(3, 'pasos', 'Fracción y porcentaje de una cantidad', 'mc-fracciones', R => {
    const [a, b] = pick(R, [[3, 4], [3, 5], [2, 5], [5, 8], [7, 10], [1, 4], [4, 5]]), m = pick(R, [200, 240, 400, 480, 600, 800]), pc = pick(R, [10, 20, 25, 40, 50, 60]);
    const usada = m * a / b, ans = usada * pc / 100;
    if (!limpio(usada, 2) || !limpio(ans, 2)) return null;
    const sp = pick(R, ['CaCO3', 'NaCl', 'Mg', 'Zn']);
    return K.num(R, {
      q: 'De una muestra de ' + ce(sp) + ' de ' + u$(m, 'g') + ' se toman los $' + frac(a, b) + '$ para un ensayo, y de lo que se toma reacciona el ' + pct$(pc) + '. ¿Cuántos gramos reaccionan?',
      kind: 'pasos', ans, u: 'g', d: 2, f: fu('g'),
      dis: [D(usada, null), D(m * pc / 100, null), D(r2(m * b / a * pc / 100), 'n0-fraccion-invertida'), D(r2(m * (a / b) * pc), 'n0-porcentaje-sin-cien')],
      key: key('fyp', sp, m, a, b, pc), especies: [sp],
      sol: { qsol: true, datos: ['m = ' + dec(m) + '\\un{g}', '\\text{se toma } ' + frac(a, b), '\\text{reacciona } ' + dec(pc) + '\\,\\%'], piden: 'Los gramos que reaccionan.', idea: 'Dos pasos: la fracción de la muestra y después el porcentaje de esa parte.',
        pasos: [['m_{\\text{tomada}} = ' + frac(a, b) + ' \\times ' + dec(m) + ' = ' + dec(usada) + '\\un{g}'], ['m_{\\text{reacciona}} = ' + dec(pc / 100) + ' \\times ' + dec(usada) + ' = ' + dec(ans) + '\\un{g}']], res: 'm = ' + dec(ans) + '\\un{g}', verif: 'Menor que lo tomado y que la muestra completa ✓' }
    });
  }));

  Q01.push(P(3, 'pasos', 'Dividir y redondear', 'mc-fracciones', R => {
    const T = pick(R, [10, 20, 25, 50, 100, 5, 8]), n = pick(R, [3, 6, 7, 9, 11]), k = R.int(1, 2), x = T / n;
    if (limpio(x, 4)) return null;
    const p = Math.pow(10, k), rd = Math.round(x * p + 1e-9) / p, tr = Math.floor(x * p + 1e-9) / p, ar = Math.ceil(x * p - 1e-9) / p;
    const f = (v, d) => '$' + Q.n(v, d) + '\\un{g}$';
    const o = Q.optsTxt(f(rd, k), [{ t: f(tr, k), mis: 'n0-redondeo-trunca' }, { t: f(ar, k), mis: 'n0-redondeo-arriba' }, { t: f(Math.round(x * p * 10 + 1e-9) / (p * 10), k + 1), mis: 'n0-redondeo-lugar' }, { t: f(Math.round(x * p / 10 + 1e-9) / (p / 10), k - 1), mis: 'n0-redondeo-lugar' }, { t: f(x, 4), mis: 'n0-redondeo-lugar' }, { t: f(r2(T * n) / 1, 0), mis: 'n0-despeje-invertido' }], 5);
    if (!o) return null;
    return {
      q: 'Se reparten ' + u$(T, 'g') + ' de una sustancia en ' + n + ' tubos con la misma masa. Sin calculadora, divide y redondea la masa de cada tubo a ' + (k === 1 ? 'un decimal.' : 'dos decimales.'),
      o, kind: 'pasos', key: key('divred', T, n, k),
      sol: { qsol: true, datos: ['m_{\\text{total}} = ' + dec(T) + '\\un{g}', 'n = ' + n], piden: 'La masa de cada tubo, redondeada.', idea: 'Se divide la masa total entre el número de tubos y se redondea mirando la primera cifra que se descarta.',
        pasos: [['m = \\dfrac{' + dec(T) + '}{' + n + '} = ' + Q.n(x, 4) + '\\ldots\\un{g}'], ['\\text{se mira la cifra siguiente a las } ' + (k === 1 ? 'décimas' : 'centésimas') + ' \\Rightarrow ' + Q.n(rd, k)]], res: 'm \\approx ' + Q.n(rd, k) + '\\un{g}', verif: 'Si multiplicas $' + Q.n(rd, k) + ' \\times ' + n + '$ obtienes un valor muy cercano a ' + u$(T, 'g') + ' ✓' }
    };
  }));

  Q01.push(P(3, 'concepto', 'Sentido del resultado', 'mc-fracciones', R => {
    const el = pick(R, METALES), t = pick(R, [20, 40, 50, 80, 100, 200]), p = t + pick(R, [5, 10, 15, 20, 25]);
    return K.tt(R, {
      q: 'Un estudiante analiza una aleación de ' + u$(t, 'g') + ' y afirma que contiene ' + u$(p, 'g') + ' de ' + nombre(el) + ' ' + sym(el) + '. ¿Qué se puede concluir?',
      ok: 'Hay un error: una parte del material no puede pesar más que la aleación completa.',
      wr: [{ t: 'El resultado es posible si la aleación es muy pura.', mis: null }, { t: 'El resultado es correcto, pues el metal siempre pesa más que la aleación.', mis: null }, { t: 'Solo falta convertir los gramos a kilogramos.', mis: 'e-prefijo' }, { t: 'El porcentaje de ' + nombre(el) + ' sería exactamente $100\\,\\%$.', mis: 'n0-cociente-invertido' }],
      why: { ok: 'El porcentaje de una parte sobre su total nunca supera $100\\,\\%$; aquí daría más de $100\\,\\%$.',
        wr: [{ t: 'Al mezclar metales la masa total aumenta por la reacción entre ellos.', mis: null }, { t: 'Los metales pesan más cuando están en una aleación.', mis: null }, { t: 'Al dividir total entre parte siempre da más de $100\\,\\%$ y eso es normal.', mis: 'n0-cociente-invertido' }] },
      key: key('sent', el, t, p), especies: [el],
      sol: solC('Antes de calcular, se compara el sentido: la parte debe ser menor o igual que el total.', ['$\\dfrac{' + dec(p) + '}{' + dec(t) + '} \\times 100 = ' + dec(r2(p / t * 100)) + '\\,\\%$, que es mayor que $100\\,\\%$.'], txt('Error: parte mayor que el total'), 'Una parte puede ser a lo sumo todo el total ($100\\,\\%$) ✓')
    });
  }));

  Q01.push(P(3, 'grafica', 'Densidad leída en la balanza y la probeta', 'mc-despeje', R => {
    const rho = pick(R, [0.8, 1.2, 1.5, 2, 2.5, 0.9]), V = pick(R, [20, 24, 30, 36, 40, 44]), m = r2(rho * V);
    const unico = Math.round(m * 100) % 10 === 0;
    return K.num(R, {
      q: 'La balanza muestra la masa de una muestra líquida y la probeta, su volumen. Calcula la densidad con $\\rho = \\dfrac{m}{V}$, en $\\mathrm{g/mL}$.',
      kind: 'grafica', ans: rho, u: 'g/mL', d: 2, f: fu('g/mL'),
      dis: [D(r2(V / m), 'e-densidad-invertida'), D(r2(m * V)), D(r2(rho / 10), 'n0-coma-corrida'), D(r2(rho * 10), 'n0-coma-corrida')],
      fig: { kind: 'lab', items: [{ tipo: 'balanza', lectura: unico ? Q.n(m, 1).replace('{,}', ',') : Q.n(m, 2).replace('{,}', ','), unidad: 'g', rotulo: 'Balanza' }, { tipo: 'probeta', lectura: V, unidad: 'mL', rotulo: 'Probeta' }] },
      key: key('dens', m, V),
      sol: { qsol: true, datos: ['m = ' + dec(m) + '\\un{g}', 'V = ' + dec(V) + '\\un{mL}'], piden: 'La densidad $\\rho$.', idea: 'Se lee la masa en la balanza y el volumen en el nivel del líquido; se divide masa entre volumen.',
        pasos: [['\\rho = \\dfrac{m}{V} = \\dfrac{' + dec(m) + '\\un{g}}{' + dec(V) + '\\un{mL}}']], res: '\\rho = ' + dec(rho) + '\\un{g/mL}', verif: 'Al multiplicar $' + dec(rho) + ' \\times ' + dec(V) + ' = ' + dec(m) + '\\un{g}$ vuelve la masa ✓' }
    });
  }));

  C.qu01 = {
    objetivo: [
      'Operar con fracciones, decimales y porcentajes sin calculadora, con números que se resuelven a mano.',
      'Resolver proporciones con regla de tres y despejar una incógnita en fórmulas sencillas, cuidando las unidades.',
      'Escribir y operar cantidades con notación científica y potencias de 10, y redondear con criterio.'
    ],
    teoria: K.teo({
      intro: '<p>Antes de hablar de átomos y moles conviene afinar las herramientas de cálculo que se usan en todo el curso. En el examen no hay calculadora, así que los números están pensados para resolverse a mano: con fracciones, porcentajes, reglas de tres y potencias de 10. Cada herramienta se mira de tres maneras, como en toda la química: <b>lo que se ve</b> (una muestra, una balanza), <b>lo que pasa con las partículas</b> (cuántas hay de cada tipo) y <b>cómo se escribe</b> (la operación matemática).</p>',
      ideas: [
        { t: '1. Fracciones y decimales',
          macro: 'Una receta de laboratorio pide los $\\dfrac{3}{4}$ de un frasco de $20\\un{g}$ de $\\ce{NaCl}$: se usan $15\\un{g}$ y quedan $5\\un{g}$. Una fracción dice «cuántas partes de cuántas»: el denominador reparte el total en partes iguales y el numerador cuenta cuántas se toman.',
          submicro: 'En el recuadro hay 8 átomos: 6 son de $\\ce{He}$ y 2 de $\\ce{Ne}$. La fracción de átomos de $\\ce{He}$ es $\\dfrac{6}{8} = \\dfrac{3}{4}$. Para simplificar se divide arriba y abajo entre el mismo número. Para sumar fracciones se busca un denominador común: $\\dfrac{1}{2} + \\dfrac{1}{4} = \\dfrac{2}{4} + \\dfrac{1}{4} = \\dfrac{3}{4}$.',
          simbolico: 'Una fracción es una división: $\\dfrac{3}{4} = 3 \\div 4 = 0{,}75$. La parte de una cantidad es $\\dfrac{a}{b} \\times \\text{cantidad}$. La coma decimal separa la parte entera de la decimal: $0{,}75$ se lee «setenta y cinco centésimas».',
          fig: fig1 },
        { t: '2. Porcentajes',
          macro: 'Una aleación de $200\\un{g}$ contiene $25\\,\\%$ de cobre: de cada $100\\un{g}$ de aleación, $25\\un{g}$ son cobre. En la etiqueta de un reactivo, «pureza $80\\,\\%$» dice que $80$ de cada $100$ gramos son la sustancia buscada.',
          submicro: 'En un recuadro de 20 partículas, 5 son átomos de $\\ce{He}$: el porcentaje es $\\dfrac{5}{20} \\times 100 = 25\\,\\%$. Si el recuadro tuviera 40 partículas con 10 de $\\ce{He}$, el porcentaje sería el mismo aunque haya más átomos: el porcentaje compara la parte con SU total.',
          simbolico: 'Un porcentaje es una fracción sobre 100: $25\\,\\% = \\dfrac{25}{100} = 0{,}25$. Parte de un total: $x\\,\\%$ de $m$ es $\\dfrac{x}{100} \\times m$. Porcentaje de una parte: $\\dfrac{\\text{parte}}{\\text{total}} \\times 100$. Los porcentajes de todas las partes suman $100\\,\\%$.' },
        { t: '3. Proporciones y regla de tres',
          macro: 'Si $4\\un{g}$ de un mineral contienen $1\\un{g}$ de azufre, con $20\\un{g}$ del mismo mineral hay $5\\un{g}$ de azufre: hay $5$ veces más mineral y, por eso, $5$ veces más azufre. Dos cantidades son directamente proporcionales cuando su cociente es constante.',
          submicro: 'Si una muestra pura de $\\ce{Fe}$ tiene el doble de masa, tiene el doble de átomos: cada átomo pesa lo mismo, así que más átomos significa más masa en la misma proporción.',
          simbolico: 'Se ordena $\\dfrac{a}{b} = \\dfrac{c}{x}$ con la misma magnitud en la misma posición (masa de mineral arriba, masa de metal abajo) y se despeja: $x = \\dfrac{b \\times c}{a}$. Se comprueba con el sentido: si $c$ es mayor que $a$, $x$ debe ser mayor que $b$. Si las unidades son distintas (mg y g), primero se convierten.' },
        { t: '4. Despejar una incógnita',
          macro: 'Al medir una muestra se conocen dos datos y se busca el tercero. Con una balanza ($m$) y una probeta ($V$) se calcula la densidad; con la densidad y el volumen se calcula la masa que habría en la balanza.',
          submicro: 'La densidad $\\rho = \\dfrac{m}{V}$ dice cuánta masa hay en cada mililitro: depende de qué partículas hay y de qué tan juntas están. Con $\\rho$ y $V$ se obtiene $m = \\rho\\,V$, la masa de todas las partículas que caben en ese volumen.',
          simbolico: 'Se hace la misma operación en los dos lados de la igualdad: lo que multiplica pasa al otro lado dividiendo y lo que divide pasa multiplicando. $\\rho = \\dfrac{m}{V} \\Rightarrow m = \\rho\\,V \\Rightarrow V = \\dfrac{m}{\\rho}$. Con la cantidad de sustancia: $n = \\dfrac{m}{M} \\Rightarrow m = n\\,M$ y $M = \\dfrac{m}{n}$. Las unidades también se despejan: $\\mathrm{g/mL} \\times \\mathrm{mL} = \\mathrm{g}$.' },
        { t: '5. Notación científica y potencias de 10',
          macro: 'Un gramo de agua contiene unas $33\\,000\\,000\\,000\\,000\\,000\\,000\\,000$ moléculas. Escribirlas completas es incómodo y fácil de equivocar: se usa la notación científica, $3{,}3 \\times 10^{22}$. El exponente dice cuántos lugares se corre la coma.',
          submicro: 'Las partículas son tan pequeñas que sus cantidades y tamaños son enormes o diminutos: un átomo mide del orden de $10^{-10}\\un{m}$ y un mol de átomos son $6{,}02 \\times 10^{23}$ átomos. Cada unidad más de exponente es 10 veces más.',
          simbolico: 'Forma $a \\times 10^{n}$ con $1 \\le a < 10$. $45\\,000 = 4{,}5 \\times 10^{4}$ y $0{,}0045 = 4{,}5 \\times 10^{-3}$. Al multiplicar se SUMAN los exponentes: $10^{3} \\cdot 10^{4} = 10^{7}$. Al dividir se RESTAN: $\\dfrac{10^{8}}{10^{5}} = 10^{3}$. Si la mantisa queda fuera de 1–10 se ajusta: $20 \\times 10^{8} = 2 \\times 10^{9}$. Para comparar manda el exponente: $2 \\times 10^{5} > 9 \\times 10^{4}$.' },
        { t: '6. Redondeo',
          macro: 'La balanza de la figura marca $12{,}346\\un{g}$ y en el cuaderno solo se anotan dos decimales: $12{,}35\\un{g}$. Redondear es dar un valor más corto, pero cercano, al que se tiene.',
          submicro: 'Una balanza no mide «exactamente» la masa de todas las partículas: tiene una precisión limitada. Por eso conviene redondear al final del cálculo, no en los pasos intermedios, para no acumular errores.',
          simbolico: 'Se conserva la cifra pedida y se mira la primera que se descarta: si es $5$ o más, la cifra conservada sube una unidad; si es menos de $5$, se queda igual. $2{,}678 \\to 2{,}68$ y $3{,}412 \\to 3{,}4$ (un decimal). Cortar sin mirar (truncar) no es redondear.',
          fig: { kind: 'lab', items: [{ tipo: 'balanza', lectura: '12,346', unidad: 'g', rotulo: 'Balanza' }] } }
      ],
      regla: '<p><b>Resumen de fórmulas.</b> Parte de una cantidad: $\\dfrac{a}{b} \\times m$ o $\\dfrac{x}{100} \\times m$. Porcentaje: $\\dfrac{\\text{parte}}{\\text{total}} \\times 100$. Regla de tres directa: $x = \\dfrac{b \\times c}{a}$. Notación científica: multiplicar suma exponentes, dividir los resta. Redondeo: mira la primera cifra descartada ($\\ge 5$ sube).</p>',
      si: ['Fracciones: cuando hablan de «partes de». Porcentajes: purezas, composición. Regla de tres: cuando dos cantidades crecen juntas en la misma proporción.', 'Notación científica: cantidades de partículas, tamaños y masas muy grandes o muy pequeñas.'],
      no: ['No uses regla de tres directa si al aumentar una cantidad la otra disminuye (proporción inversa).', 'No sumes ni restes porcentajes de bases distintas: el $20\\,\\%$ de $50$ y el $20\\,\\%$ de $200$ no son comparables sin su total.'],
      porque: '<p>La regla de tres funciona porque, en una proporción directa, el cociente entre las dos cantidades es siempre el mismo (la «razón»): $\\dfrac{1\\un{g\\ de\\ azufre}}{4\\un{g\\ de\\ mineral}}$ no cambia aunque la muestra sea mayor. Igualar dos cocientes iguales y despejar es todo lo que hace la regla de tres.</p>',
      convenciones: ['Coma decimal: $0{,}25$. Los miles se separan con un espacio fino: $10\\,000$.', 'Unidades en letra recta y separadas del número: $15\\un{g}$, no $15g$.', 'Redondeo: si la cifra descartada es $5$ o más, la anterior sube.', 'El examen no da calculadora: los números son «bonitos» y se resuelven a mano.']
    }),
    ej: [[2, 4], [3, 6], [9, 2]],
    errores: [
      'Usar la fracción al revés: los $\\dfrac{3}{4}$ de $20\\un{g}$ son $15\\un{g}$ y no $\\dfrac{4}{3} \\times 20$.',
      'Sumar numeradores con numeradores y denominadores con denominadores: $\\dfrac{1}{2} + \\dfrac{1}{4} \\ne \\dfrac{2}{6}$.',
      'Olvidar dividir entre 100 al usar un porcentaje, o dividir entre el porcentaje en lugar de multiplicar.',
      'Calcular un porcentaje con el total y la parte intercambiados (da más de $100\\,\\%$).',
      'Plantear la regla de tres con las magnitudes cruzadas o razonar sumando la diferencia en vez de multiplicar.',
      'Mezclar unidades en la regla de tres (mg con g) sin convertir antes.',
      'Despejar con la operación equivocada: lo que multiplica pasa dividiendo; lo que divide pasa multiplicando.',
      'Al multiplicar potencias de 10, multiplicar los exponentes en vez de sumarlos; al dividir, sumarlos en vez de restarlos.',
      'Dejar la mantisa fuera de 1–10 ($20 \\times 10^{8}$) sin ajustar el exponente.',
      'Comparar números en notación científica por su mantisa y no por su exponente.',
      'Truncar en vez de redondear, o redondear en una posición decimal distinta de la pedida.'
    ],
    preguntas: Q01
  };

  // ======================================================================================
  // qu02 · Química desde cero
  // ======================================================================================
  const comp = id => Q.parse(id).comp;
  const totAt = id => Object.keys(comp(id)).reduce((s, el) => s + comp(id)[el], 0);
  const desglose = id => Object.keys(comp(id)).map(el => '\\ce{' + el + '}: ' + comp(id)[el]).join(',\\ ');
  const atomosTxt = n => (n === 1 ? 'un átomo' : n + ' átomos');
  const descMol = id => { const c = comp(id), els = Object.keys(c); return els.map((el, i) => atomosTxt(c[el]) + ' de ' + nombre(el)).join(els.length > 2 ? ', ' : ' y ').replace(/, ([^,]*)$/, ' y $1'); };
  const SIMPLES = ['H2O', 'CO2', 'NH3', 'CH4', 'H2SO4', 'HNO3', 'NaOH', 'C6H12O6', 'C2H5OH', 'H3PO4', 'Na2CO3', 'CaCO3', 'Fe2O3', 'Al2O3', 'C12H22O11', 'NaHCO3', 'KMnO4', 'SO3', 'N2O5', 'H2O2', 'CH3OH', 'C3H8'];
  const MOLECULAS = ['H2O', 'CO2', 'NH3', 'CH4', 'HNO3', 'H2SO4', 'H3PO4', 'C6H12O6', 'SO3', 'N2O5', 'H2O2', 'C2H5OH', 'CH3OH', 'C2H6', 'SO2', 'NO2', 'C3H8'];
  const PAREN = ['Ca(OH)2', 'Mg(OH)2', 'Al2(SO4)3', '(NH4)2SO4', 'Ca3(PO4)2', 'Ca(NO3)2', 'Fe2(SO4)3', 'Mg(NO3)2', '(NH4)2CO3', 'Al(OH)3', 'Fe(OH)3', 'Ba(NO3)2', 'Zn(NO3)2', 'Cu(NO3)2', 'Pb(NO3)2', 'Ba(OH)2', 'Fe(NO3)3'];
  const ELEMENTALES = ['O2', 'N2', 'H2', 'Cl2', 'F2', 'Br2', 'I2', 'Fe', 'Cu', 'Na', 'Mg', 'Al', 'Zn', 'Ag', 'Hg', 'Pb', 'Sn', 'K', 'Ca', 'S', 'C', 'He', 'Ne', 'Ar', 'O3', 'P4'];
  const DIATOMICAS = ['O2', 'N2', 'H2', 'Cl2', 'F2', 'Br2', 'I2'];
  // Subíndices «ingenuos»: ignora el subíndice que sigue al paréntesis.
  const naive = (id, el) => {
    const m = /\(([^)]*)\)(\d*)/.exec(id);
    if (!m) return comp(id)[el] || 0;
    const fuera = id.replace(m[0], ''), dentro = comp(m[1]);
    return (dentro[el] || 0) + (fuera ? (comp(fuera)[el] || 0) : 0);
  };
  const letra = i => 'ABCD'[i];

  const Q02 = [];

  // ---- d1 ----
  Q02.push(P(1, 'concepto', 'Qué es materia', 'mc-simbolos', R => {
    const mat = ['el aire de un globo', 'el agua de un vaso', 'un trozo de hierro', 'el helio de un globo', 'el vapor de agua de una olla', 'una gota de mercurio', 'la sal de mesa'];
    const nom = ['la luz del Sol', 'el calor de una estufa', 'el sonido de un trueno', 'la electricidad que circula por un cable', 'el movimiento de una pelota'];
    const invisibles = ['el aire de un globo', 'el helio de un globo', 'el vapor de agua de una olla'];
    const preguntaMateria = R.int(0, 1) === 0;
    const ok = preguntaMateria ? pick(R, mat) : pick(R, nom);
    const wr = (preguntaMateria ? toma(R, nom, 4) : toma(R, mat.filter(x => x !== ok), 4)).map(t => ({ t: cap(t), mis: (!preguntaMateria && invisibles.includes(t)) ? 'n0-materia-visible' : null }));
    if (preguntaMateria && invisibles.includes(ok)) wr.forEach(w => { w.mis = null; });
    return K.tt(R, {
      q: preguntaMateria ? 'Para la química, ¿cuál de las siguientes opciones es MATERIA?' : 'Para la química, ¿cuál de las siguientes opciones NO es materia?',
      ok: cap(ok), wr,
      why: { ok: 'La materia es todo lo que tiene masa y ocupa un lugar en el espacio, se pueda ver o no.',
        wr: [{ t: 'La materia es solo aquello que se puede ver o tocar.', mis: 'n0-materia-visible' }, { t: 'La materia es todo lo que produce un efecto, como calor, luz o movimiento.', mis: null }, { t: 'La materia es solo lo que es sólido.', mis: 'n0-materia-visible' }, { t: 'La materia es todo lo que existe, incluso la energía.', mis: null }] },
      key: key('materia', preguntaMateria, ok, wr.map(w => w.t).sort().join(',')),
      sol: solC('Materia es lo que tiene masa y ocupa espacio. El calor, la luz, el sonido y la electricidad son formas de energía.',
        [preguntaMateria ? 'Tienen masa y ocupan un lugar: ' + ok + '.' : 'No tiene masa ni ocupa un lugar: ' + ok + '.'], txt(cap(ok)), 'El aire no se ve y sin embargo es materia: un balón inflado pesa más que uno vacío ✓')
    });
  }));

  Q02.push(P(1, 'concepto', 'Elemento o compuesto por su fórmula', 'mc-simbolos', R => {
    const elemento = R.int(0, 1) === 0;
    const ok = elemento ? pick(R, ELEMENTALES) : pick(R, SIMPLES);
    const wr = (elemento ? toma(R, SIMPLES, 4) : toma(R, ELEMENTALES.filter(x => x !== 'P4'), 4)).map(id => ({ t: ce(id), mis: (!elemento && DIATOMICAS.includes(id)) ? 'n0-diatomica-compuesto' : null }));
    return K.tt(R, {
      q: elemento ? 'Según su fórmula, ¿cuál de estas sustancias es un ELEMENTO?' : 'Según su fórmula, ¿cuál de estas sustancias es un COMPUESTO?',
      ok: ce(ok), wr,
      why: { ok: elemento ? 'Su fórmula tiene un solo tipo de símbolo: todos sus átomos son del mismo elemento.' : 'Su fórmula tiene símbolos de dos o más elementos distintos, unidos en proporción fija.',
        wr: [{ t: 'Una sustancia con varios átomos siempre es un compuesto.', mis: 'n0-diatomica-compuesto' }, { t: 'Es una mezcla de sustancias que se pueden separar a mano.', mis: 'n0-mezcla-compuesto' }, { t: 'Los compuestos se reconocen por ser gases.', mis: null }, { t: 'Los elementos son siempre sólidos.', mis: null }] },
      key: key('elcomp', elemento, ok, wr.map(w => w.t).sort().join(',')), especies: [ok].concat(wr.map(w => w.t.replace(/^\$\\ce\{|\}\$$/g, ''))),
      sol: solC('Elemento: todos los átomos son del mismo elemento. Compuesto: átomos de elementos distintos unidos.',
        ['$' + Q.ce(ok) + '$ tiene ' + (elemento ? 'un solo tipo de símbolo' : Object.keys(comp(ok)).length + ' elementos distintos') + '.'], txt(elemento ? 'Elemento' : 'Compuesto'), 'Contar átomos no basta: $\\ce{O2}$ tiene dos átomos y es un elemento; $\\ce{CO}$ tiene dos átomos y es un compuesto ✓')
    });
  }));

  Q02.push(P(1, 'problema', 'Átomos de un elemento en una fórmula', 'mc-subindices', R => {
    const id = pick(R, SIMPLES), els = Object.keys(comp(id)), el = pick(R, els), ans = comp(id)[el];
    return K.num(R, {
      q: '¿Cuántos átomos de ' + nombre(el) + ' ' + sym(el) + ' hay en una ' + K.particula(id) + ' de ' + ce(id) + '?',
      ans, u: '', d: 0, f: dec,
      dis: [D(els.length, 'n0-contar-simbolos'), D(totAt(id), 'n0-contar-simbolos'), D(1, 'n0-subindice-omitido'), D(ans + 1), D(ans + 2), D(Math.max(1, ans - 1))],
      key: key('atel', id, el), especies: [id, el],
      verif: { f: 'parse', args: [id], res: { comp: { [el]: ans } } },
      sol: { qsol: true, datos: ['\\ce{' + id + '}'], piden: 'Los átomos de ' + nombre(el) + '.', idea: 'El subíndice está a la derecha y abajo del símbolo; si no hay subíndice, hay un átomo.',
        pasos: [[desglose(id)]], res: 'n(\\ce{' + el + '}) = ' + ans, verif: 'Total de átomos: $' + totAt(id) + '$.' }
    });
  }));

  Q02.push(P(1, 'problema', 'Total de átomos en una molécula', 'mc-subindices', R => {
    const id = pick(R, SIMPLES.concat(PAREN)), c = comp(id), els = Object.keys(c), ans = totAt(id);
    const sinUnos = els.reduce((s, el) => s + (c[el] > 1 ? c[el] : 0), 0);
    return K.num(R, {
      q: '¿Cuántos átomos hay en total en una ' + K.particula(id) + ' de ' + ce(id) + '?',
      ans, u: '', d: 0, f: dec,
      dis: [D(els.length, 'n0-contar-simbolos'), D(sinUnos, 'n0-subindice-omitido'), D(ans + 1), D(ans - 1), D(ans * 2, 'm-coef-igual-subindice'), D(ans + 2)],
      key: key('totat', id), especies: [id],
      sol: { qsol: true, datos: ['\\ce{' + id + '}'], piden: 'El total de átomos.', idea: 'Se suman todos los subíndices, contando 1 cuando un símbolo no lo tiene.',
        pasos: [[desglose(id)], ['n = ' + els.map(el => c[el]).join(' + ') + ' = ' + ans]], res: 'n = ' + ans, verif: 'La ' + K.particula(id) + ' tiene ' + els.length + ' elementos distintos y ' + ans + ' átomos en total ✓' }
    });
  }));

  const TIPOS = ['Un elemento', 'Un compuesto', 'Una mezcla de dos elementos', 'Una mezcla de un elemento y un compuesto', 'Una mezcla de dos compuestos'];
  const GASES_EL = ['He', 'Ne', 'Ar', 'O2', 'N2', 'H2', 'Cl2'], GASES_CO = ['CO2', 'H2O', 'NH3', 'CH4', 'HCl', 'CO', 'SO2'];
  Q02.push(P(1, 'grafica', 'Clasificar el contenido de un recuadro', 'mc-simbolos', R => {
    const t = R.int(0, 4);
    const [e1, e2] = toma(R, GASES_EL, 2), [c1, c2] = toma(R, GASES_CO, 2);
    const n1 = R.int(3, 8), n2 = R.int(3, 8);
    const esp = [[{ id: e1, n: n1 }], [{ id: c1, n: n1 }], [{ id: e1, n: n1 }, { id: e2, n: n2 }], [{ id: e1, n: n1 }, { id: c1, n: n2 }], [{ id: c1, n: n1 }, { id: c2, n: n2 }]][t];
    const mis = (w, dia) => (t === 0 && w === 1 && dia ? 'n0-diatomica-compuesto' : t === 1 && w >= 2 ? 'n0-compuesto-mezcla' : t >= 2 && w === 1 ? (t === 2 ? 'm-aire-compuesto' : 'n0-mezcla-compuesto') : null);
    const wr = TIPOS.map((x, w) => ({ t: x, mis: mis(w, DIATOMICAS.includes(e1)) })).filter((x, w) => w !== t);
    return K.rep(R, {
      q: '¿Qué representa el contenido del recuadro? (Cada esfera de color es un átomo; los átomos unidos forman una molécula.)',
      ok: TIPOS[t], wr,
      fig: { kind: 'particulas', cajas: [{ titulo: 'Recuadro', estado: 'g', especies: esp }] },
      key: key('clasif', t, esp.map(x => x.id + x.n).join(',')), especies: esp.map(x => x.id),
      sol: solC('Se mira cuántas clases de partículas hay y, en cada una, de cuántos elementos distintos están hechos sus átomos.',
        ['Clases de partículas: ' + esp.map(x => '$' + Q.ce(x.id) + '$').join(' y ') + '.'], txt(TIPOS[t]), 'Una sola clase de partícula es una sustancia pura (elemento o compuesto); dos clases forman una mezcla ✓')
    });
  }));

  Q02.push(P(1, 'problema', 'Símbolos de los elementos', 'mc-simbolos', R => {
    const els = Object.keys(CAT().elementos), el = pick(R, els), dir = R.int(0, 1);
    const similares = els.filter(x => x !== el && (x[0] === el[0] || nombre(x)[0] === nombre(el)[0]));
    const resto = els.filter(x => x !== el && !similares.includes(x));
    const orden = baraja(R, similares).concat(baraja(R, resto));
    if (dir === 0) {
      const wr = orden.slice(0, 6).map(x => ({ t: '$\\ce{' + x + '}$', mis: 'n0-simbolo-confusion' }));
      if (el === 'Co') wr.unshift({ t: ce('CO'), mis: 'n0-simbolo-mayuscula' });
      const o = Q.optsTxt('$\\ce{' + el + '}$', wr, 5);
      if (!o) return null;
      return { q: '¿Cuál es el símbolo químico del elemento ' + nombre(el) + '?', o, kind: 'problema', key: key('simb', 0, el), especies: [el].concat(wr.map(w => w.t.replace(/^\$\\ce\{|\}\$$/g, ''))),
        sol: { qsol: true, idea: 'Los símbolos se memorizan: primera letra mayúscula y, si hay segunda, minúscula.', piden: 'El símbolo de ' + nombre(el) + '.', pasos: [], res: '\\ce{' + el + '}', verif: 'Letra inicial del nombre: ' + nombre(el)[0].toUpperCase() + '; el símbolo no siempre coincide con el nombre en español (viene del latín en algunos casos).' } };
    }
    const wr = orden.slice(0, 6).map(x => ({ t: cap(nombre(x)), mis: 'n0-simbolo-confusion' }));
    const o = Q.optsTxt(cap(nombre(el)), wr, 5);
    if (!o) return null;
    return { q: '¿A qué elemento corresponde el símbolo $\\ce{' + el + '}$?', o, kind: 'problema', key: key('simb', 1, el), especies: [el],
      sol: { qsol: true, idea: 'Cada símbolo corresponde a un solo elemento; se memorizan los comunes.', piden: 'El nombre del elemento $\\ce{' + el + '}$.', pasos: [], res: txt(cap(nombre(el))), verif: 'Los símbolos de dos letras llevan la segunda en minúscula.' } };
  }));

  Q02.push(P(1, 'concepto', 'Qué dice una fórmula', 'mc-subindices', R => {
    const id = pick(R, MOLECULAS.filter(x => Object.keys(comp(x)).length >= 2)), c = comp(id), els = Object.keys(c), estilo = R.int(0, 2);
    const ok = 'Una molécula con ' + descMol(id);
    const cuenta = (arr) => els.map((el, i) => atomosTxt(arr[i]) + ' de ' + nombre(el)).join(', ').replace(/, ([^,]*)$/, ' y $1').replace(/ y (?=h?i(?!e))/g, ' e ');
    const cs = els.map(el => c[el]);
    const cand = [
      { t: 'Una molécula con ' + cuenta(els.map(() => 1)), mis: 'n0-subindice-omitido' },
      { t: 'Una molécula con ' + cuenta(cs.slice().reverse()), mis: null },
      { t: 'Una molécula con ' + cuenta(cs.map((v, i) => (i === 0 ? v + 1 : v))), mis: null },
      { t: 'Una mezcla de ' + els.map(nombre).join(' y ').replace(/ y (?=h?i(?!e))/g, ' e '), mis: 'n0-compuesto-mezcla' },
      { t: cs[0] + (cs[0] === 1 ? ' molécula de ' : ' moléculas de ') + nombre(els[0]) + (els.length > 1 ? ' y ' + cs[1] + (cs[1] === 1 ? ' molécula de ' : ' moléculas de ') + nombre(els[1]) : ''), mis: 'm-coef-igual-subindice' }
    ];
    const q = ['¿Qué indica la fórmula ' + ce(id) + '?', 'Una sustancia se escribe ' + ce(id) + '. ¿Qué se puede leer en su fórmula?', 'Sobre ' + ce(id) + ', ¿qué descripción de UNA molécula es correcta?'][estilo];
    return K.tt(R, {
      q, ok, wr: cand.filter(x => x.t !== ok),
      why: { ok: 'Cada símbolo es un elemento y su subíndice dice cuántos átomos de ese elemento hay en la molécula; sin subíndice es 1.',
        wr: [{ t: 'Los subíndices indican cuántas moléculas hay.', mis: 'm-coef-igual-subindice' }, { t: 'La fórmula solo dice qué elementos hay, no cuántos átomos.', mis: 'n0-subindice-omitido' }, { t: 'El número de símbolos distintos es el número de átomos.', mis: 'n0-contar-simbolos' }, { t: 'El primer símbolo es la sustancia y los demás son impurezas.', mis: null }] },
      key: key('quedice', id, estilo), especies: [id],
      sol: solC('Se lee símbolo por símbolo: el subíndice cuenta los átomos de ese elemento.', ['$' + desglose(id) + '$'], txt(ok), 'Total de átomos: $' + totAt(id) + '$ ✓')
    });
  }));

  // ---- d2 ----
  Q02.push(P(2, 'problema', 'Átomos con paréntesis', 'mc-subindices', R => {
    const id = pick(R, PAREN), el = pick(R, Object.keys(comp(id))), ans = comp(id)[el], nv = naive(id, el);
    return K.num(R, {
      q: '¿Cuántos átomos de ' + nombre(el) + ' ' + sym(el) + ' hay en una unidad de ' + ce(id) + '?',
      ans, u: '', d: 0, f: dec,
      dis: [D(nv, 'n0-parentesis-subindice'), D(Object.keys(comp(id)).length, 'n0-contar-simbolos'), D(totAt(id)), D(ans + 1), D(Math.max(1, ans - 1)), D(ans * 2)],
      key: key('paren', id, el), especies: [id, el],
      verif: { f: 'parse', args: [id], res: { comp: { [el]: ans } } },
      sol: { qsol: true, datos: ['\\ce{' + id + '}'], piden: 'Los átomos de ' + nombre(el) + '.', idea: 'El subíndice fuera del paréntesis multiplica TODOS los átomos de adentro.',
        pasos: [[desglose(id)]], res: 'n(\\ce{' + el + '}) = ' + ans, verif: 'Sin el paréntesis se obtendría $' + nv + '$, que ignora el subíndice de fuera.' }
    });
  }));

  Q02.push(P(2, 'problema', 'Coeficiente por subíndice', 'mc-subindices', R => {
    const id = pick(R, SIMPLES.concat(PAREN)), el = pick(R, Object.keys(comp(id))), k = R.int(2, 6), s = comp(id)[el], ans = k * s;
    return K.num(R, {
      q: '¿Cuántos átomos de ' + nombre(el) + ' ' + sym(el) + ' hay en ' + ce(id, { coef: k }) + '? (Es decir, en ' + k + ' unidades de esa sustancia.)',
      ans, u: '', d: 0, f: dec,
      dis: [D(s, 'n0-coeficiente-ignorado'), D(k + s, 'm-coef-igual-subindice'), D(k, 'n0-subindice-omitido'), D(k * totAt(id)), D(ans + 1)],
      key: key('coef', id, el, k), especies: [id, el],
      sol: { qsol: true, datos: ['\\ce{' + k + id + '}'], piden: 'Los átomos de ' + nombre(el) + '.', idea: 'El subíndice cuenta los átomos de UNA unidad; el coeficiente multiplica por el número de unidades.',
        pasos: [['n(\\ce{' + el + '}) = ' + k + ' \\times ' + s + ' = ' + ans]], res: 'n(\\ce{' + el + '}) = ' + ans, verif: 'Cada unidad tiene $' + s + '$ átomo' + (s > 1 ? 's' : '') + ' de ' + nombre(el) + ' y hay $' + k + '$ unidades ✓' }
    });
  }));

  Q02.push(P(2, 'concepto', 'Coeficiente y subíndice no significan lo mismo', 'mc-subindices', R => {
    const [a, b] = pick(R, [['CO', 'CO2'], ['NO', 'NO2'], ['SO2', 'SO3'], ['H2O', 'H2O2'], ['O2', 'O3']]), n = pick(R, [2, 3, 4]), orient = R.int(0, 1), estilo = R.int(0, 1);
    const A = ce(a, { coef: n }), B = ce(b);
    const par = orient ? B + ' y ' + A : A + ' y ' + B;
    return K.tt(R, {
      q: (estilo ? 'Un estudiante escribe ' : 'Se comparan las escrituras ') + par + '. ¿Qué afirmación es correcta?',
      ok: 'El coeficiente cuenta moléculas de ' + ce(a) + '; el subíndice de ' + B + ' define OTRA sustancia: son cosas distintas.',
      wr: [{ t: 'Son dos formas de escribir la misma sustancia.', mis: 'm-coef-igual-subindice' }, { t: 'El coeficiente ' + n$(n) + ' cambia la sustancia igual que un subíndice.', mis: 'm-coef-igual-subindice' }, { t: 'Las dos notaciones tienen exactamente los mismos átomos.', mis: null }, { t: 'Las dos notaciones tienen el mismo número de moléculas.', mis: null }, { t: 'No se puede escribir un coeficiente delante de una fórmula.', mis: null }],
      why: { ok: 'El coeficiente multiplica la fórmula completa (cuántas moléculas); el subíndice pertenece a la fórmula y define qué sustancia es.',
        wr: [{ t: 'El coeficiente y el subíndice cuentan átomos de la misma manera.', mis: 'm-coef-igual-subindice' }, { t: 'Los subíndices se pueden cambiar sin que cambie la sustancia.', mis: null }, { t: 'Solo cambia el estado físico de la sustancia.', mis: null }, { t: 'El coeficiente es el número de elementos distintos.', mis: 'n0-contar-simbolos' }] },
      key: key('cvs', a, b, n, orient, estilo), especies: [a, b],
      sol: solC('Un coeficiente delante de la fórmula dice cuántas moléculas hay; un subíndice dentro de la fórmula cuenta átomos y fija qué sustancia es.',
        ['$' + Q.ce(a, { coef: n }) + '$: ' + n + ' moléculas, con ' + n * totAt(a) + ' átomos en total.', '$' + Q.ce(b) + '$: una molécula de otra sustancia, con ' + totAt(b) + ' átomos.'], txt('Son cosas distintas'), 'Cambiar un subíndice cambia la sustancia; cambiar el coeficiente solo cambia la cantidad ✓')
    });
  }));

  Q02.push(P(2, 'grafica', 'Del dibujo a la notación química', 'mc-subindices', R => {
    const id = pick(R, ['CO2', 'H2O', 'NH3', 'CH4', 'HCl', 'CO', 'SO2', 'NO2', 'O2', 'N2', 'H2', 'Cl2', 'He', 'Ne', 'O3', 'NO', 'H2O2', 'SO3']), n = R.int(2, 6), a = totAt(id);
    const todos = ['CO2', 'H2O', 'NH3', 'CH4', 'HCl', 'CO', 'SO2', 'NO2', 'O2', 'N2', 'H2', 'NO', 'H2O2', 'SO3', 'O3'].filter(x => x !== id), comparte = x => Object.keys(comp(x)).some(el => comp(id)[el]);
    const otros = baraja(R, todos.filter(comparte)).concat(baraja(R, todos.filter(x => !comparte(x))));
    const wr = [{ t: ce(id, { coef: n * a }), mis: 'e-atomos-vs-moleculas' }, { t: ce(id, { coef: n + 1 }), mis: null }, { t: ce(id), mis: null }, { t: ce(id, { coef: n - 1 > 0 ? n - 1 : n + 2 }), mis: null }, { t: ce(id, { coef: n + 2 }), mis: null }, { t: ce(id, { coef: 2 * n }), mis: null }].concat(otros.slice(0, 2).map(x => ({ t: ce(x, { coef: n }), mis: null })));
    return K.rep(R, {
      q: 'El recuadro muestra moléculas de una sustancia. ¿Qué notación química lo describe? (Cuenta las moléculas completas, no los átomos sueltos.)',
      ok: ce(id, { coef: n }), wr,
      fig: { kind: 'particulas', cajas: [{ titulo: 'Recuadro', estado: 'g', especies: [{ id, n }] }] },
      key: key('dib', id, n), especies: [id].concat(otros.slice(0, 2)),
      sol: solC('Primero se identifica qué molécula se repite (qué átomos y cuántos tiene); después se cuentan las moléculas: ese número es el coeficiente.',
        ['Cada molécula es $' + Q.ce(id) + '$ (' + a + ' átomo' + (a > 1 ? 's' : '') + '). Hay ' + n + ' moléculas.'], Q.ce(id, { coef: n }), 'En el dibujo hay $' + n * a + '$ átomos en total, pero el coeficiente cuenta moléculas ($' + n + '$) ✓')
    });
  }));

  Q02.push(P(2, 'concepto', 'Elemento, compuesto o mezcla según los ensayos', 'mc-simbolos', R => {
    const casos = [
      { sp: 'H2O', t: 'c', obs: 'Al pasar corriente eléctrica por una muestra pura se obtienen dos gases distintos, $\\ce{H2}$ y $\\ce{O2}$.' },
      { sp: 'HgO', t: 'c', obs: 'Al calentar fuertemente una muestra pura se obtienen un metal líquido brillante, $\\ce{Hg}$, y un gas, $\\ce{O2}$.' },
      { sp: 'CaCO3', t: 'c', obs: 'Al calentar una muestra pura se obtienen un sólido blanco, $\\ce{CaO}$, y un gas, $\\ce{CO2}$.' },
      { sp: 'KClO3', t: 'c', obs: 'Al calentar una muestra pura se obtienen un sólido, $\\ce{KCl}$, y un gas, $\\ce{O2}$.' },
      { sp: 'H2O2', t: 'c', obs: 'Una muestra pura se descompone lentamente en $\\ce{H2O}$ y $\\ce{O2}$.' },
      { sp: 'Fe', t: 'e', obs: 'Una muestra pura se calienta y se le aplica electricidad, y nunca se obtiene una sustancia más simple.' },
      { sp: 'Cu', t: 'e', obs: 'Una muestra pura no se descompone con calor ni con electricidad en ninguna otra sustancia.' },
      { sp: 'S', t: 'e', obs: 'Una muestra pura amarilla se funde al calentarla, pero sigue siendo la misma sustancia y no se obtiene ninguna más simple.' },
      { sp: 'Zn', t: 'e', obs: 'Una muestra pura no se puede descomponer en otras sustancias por ningún método químico.' },
      { sp: 'Ag', t: 'e', obs: 'Una muestra pura se funde con calor intenso, y ningún método químico logra descomponerla en sustancias más simples.' },
      { sp: 'N2', t: 'm', aire: true, obs: 'Un gas incoloro, al enfriarlo mucho y destilarlo, se separa en $\\ce{N2}$, $\\ce{O2}$ y $\\ce{Ar}$, sin que ninguno cambie de fórmula.' },
      { sp: 'NaCl', t: 'm', obs: 'Al evaporar un líquido incoloro queda un sólido blanco, $\\ce{NaCl}$, y el vapor condensado es $\\ce{H2O}$; ninguna de las dos sustancias cambió.' },
      { sp: 'Hg', t: 'e', obs: 'Una muestra pura de un metal líquido solo se vaporiza al calentarla, y ningún método químico logra descomponerla.' }
    ];
    const cs = pick(R, casos), estilo = R.int(0, 2);
    const idx = { e: 0, c: 1, m: 2 }[cs.t], ok = TIPOS[idx];
    const T3 = ['Un elemento', 'Un compuesto', 'Una mezcla', 'Un elemento mezclado con un compuesto', 'Una partícula subatómica'];
    const mis = w => (cs.t === 'm' && w === 1 ? (cs.aire ? 'm-aire-compuesto' : 'n0-mezcla-compuesto') : cs.t === 'c' && w === 2 ? 'n0-compuesto-mezcla' : null);
    const wr = T3.map((x, w) => ({ t: x, mis: mis(w) })).filter((x, w) => w !== idx);
    return K.tt(R, {
      q: ['En el laboratorio se estudia una muestra. ' + cs.obs + ' ¿Qué es la muestra?', 'Observación: ' + cs.obs + ' ¿Cómo se clasifica lo que se estudió?', cs.obs + ' Con ese resultado, ¿qué tipo de materia es?'][estilo],
      ok: T3[idx], wr,
      why: { ok: { e: 'No se descompone en otras sustancias: sus átomos son todos del mismo elemento.', c: 'Se descompone en sustancias más simples y distintas: sus átomos son de varios elementos unidos en proporción fija.', m: 'Sus componentes se separan por métodos físicos y cada uno conserva su fórmula: no hubo unión química.' }[cs.t],
        wr: [{ t: 'Si una sustancia se calienta, siempre es un elemento.', mis: null }, { t: 'Toda sustancia que se descompone es una mezcla.', mis: 'n0-compuesto-mezcla' }, { t: 'Un gas incoloro siempre es un compuesto.', mis: 'm-aire-compuesto' }, { t: 'Una sustancia que no cambia de color es un elemento.', mis: null }].filter(x => true) },
      key: key('obs', cs.sp, cs.t, estilo), especies: [cs.sp],
      sol: solC('Se compara qué pasa con las sustancias: si se separan sin cambiar, es una mezcla; si se descompone en sustancias más simples, es un compuesto; si no se puede descomponer, es un elemento.', [cs.obs], txt(T3[idx]), 'La clasificación depende de lo que ocurre con las partículas, no de su apariencia ✓')
    });
  }));

  Q02.push(P(2, 'pasos', 'Porcentaje de átomos de un elemento', 'mc-fracciones', R => {
    const id = pick(R, ['CH4', 'NH3', 'CO', 'H2O2', 'C2H6', 'SO3', 'CH2Cl2', 'CCl4', 'Al2O3', 'Fe2O3', 'HNO3', 'CaCO3', 'KClO3', 'Mg(OH)2', 'Ca(OH)2', 'C6H12O6', 'C2H2']), el = pick(R, Object.keys(comp(id))), t = totAt(id), n = comp(id)[el], ans = n / t * 100;
    if (!limpio(ans, 1)) return null;
    return K.num(R, {
      q: 'En una molécula (o unidad) de ' + ce(id) + ', ¿qué porcentaje del total de átomos son átomos de ' + nombre(el) + ' ' + sym(el) + '?',
      kind: 'pasos', ans, u: '%', d: 1, f: v => dec(v) + '\\,\\%',
      dis: [D(r2(n / (t - n) * 100), 'e-porcentaje-base'), D(r2(n / Object.keys(comp(id)).length * 100), 'n0-contar-simbolos'), D(n, 'n0-porcentaje-sin-cien'), D(r2(100 - ans), 'n0-complemento'), D(r2(t / n * 100), 'n0-cociente-invertido')],
      key: key('pctat', id, el), especies: [id, el],
      sol: { qsol: true, datos: [desglose(id)], piden: 'El porcentaje de átomos de ' + nombre(el) + '.', idea: 'Porcentaje = parte entre total, por 100, contando átomos.',
        pasos: [['n_{\\text{total}} = ' + Object.keys(comp(id)).map(e => comp(id)[e]).join(' + ') + ' = ' + t], ['\\% = \\dfrac{' + n + '}{' + t + '} \\times 100']], res: dec(ans) + '\\,\\%', verif: 'Los porcentajes de todos los elementos suman $100\\,\\%$ ✓' }
    });
  }));

  // ---- d3 ----
  Q02.push(P(3, 'pasos', 'Coeficiente, paréntesis y subíndices', 'mc-subindices', R => {
    const id = pick(R, PAREN), el = pick(R, Object.keys(comp(id))), k = R.int(2, 4), s = comp(id)[el], ans = k * s, nv = naive(id, el);
    return K.num(R, {
      q: '¿Cuántos átomos de ' + nombre(el) + ' ' + sym(el) + ' hay en ' + ce(id, { coef: k }) + '?',
      kind: 'pasos', ans, u: '', d: 0, f: dec,
      dis: [D(k * nv, 'n0-parentesis-subindice'), D(s, 'n0-coeficiente-ignorado'), D(k + s, 'm-coef-igual-subindice'), D(k * totAt(id)), D(k + nv)],
      key: key('cparen', id, el, k), especies: [id, el],
      sol: { qsol: true, datos: ['\\ce{' + k + id + '}'], piden: 'Los átomos de ' + nombre(el) + '.', idea: 'Dos pasos: el subíndice del paréntesis multiplica lo de adentro; el coeficiente multiplica la fórmula completa.',
        pasos: [['\\text{en una unidad: } ' + desglose(id)], ['n = ' + k + ' \\times ' + s + ' = ' + ans]], res: 'n(\\ce{' + el + '}) = ' + ans, verif: 'En una unidad hay $' + s + '$ átomos de ' + nombre(el) + ' y hay $' + k + '$ unidades ✓' }
    });
  }));

  Q02.push(P(3, 'pasos', 'Átomos en dos sustancias', 'mc-subindices', R => {
    const el = pick(R, ['H', 'O']), pool = MOLECULAS.filter(x => comp(x)[el]), [A, B] = toma(R, pool, 2), a = R.int(2, 4), b = R.int(2, 4), cA = comp(A)[el], cB = comp(B)[el], ans = a * cA + b * cB;
    return K.num(R, {
      q: 'Un recipiente contiene ' + ce(A, { coef: a }) + ' y ' + ce(B, { coef: b }) + ' (' + a + ' y ' + b + ' moléculas). ¿Cuántos átomos de ' + nombre(el) + ' ' + sym(el) + ' hay en total?',
      kind: 'pasos', ans, u: '', d: 0, f: dec,
      dis: [D(cA + cB, 'n0-coeficiente-ignorado'), D(a * cA, null), D(b * cB, null), D(a + b + cA + cB, 'm-coef-igual-subindice'), D((a + b) * (cA + cB))],
      key: key('dos', A, B, a, b, el), especies: [A, B, el],
      sol: { qsol: true, datos: ['\\ce{' + a + A + '}', '\\ce{' + b + B + '}'], piden: 'Los átomos de ' + nombre(el) + ' en total.', idea: 'Se cuentan los átomos de cada sustancia (coeficiente por subíndice) y se suman.',
        pasos: [['\\ce{' + A + '}: ' + a + ' \\times ' + cA + ' = ' + a * cA], ['\\ce{' + B + '}: ' + b + ' \\times ' + cB + ' = ' + b * cB], ['n = ' + a * cA + ' + ' + b * cB + ' = ' + ans]], res: 'n(\\ce{' + el + '}) = ' + ans, verif: 'Cada sustancia aporta sus propios átomos y los resultados se suman ✓' }
    });
  }));

  Q02.push(P(3, 'grafica', 'Contar átomos en un recuadro', 'mc-subindices', R => {
    const el = pick(R, ['H', 'O', 'N', 'C']), pool = MOLECULAS.filter(x => comp(x)[el] && totAt(x) <= 9), [A, B] = toma(R, pool, 2), a = R.int(1, 4), b = R.int(1, 4), cA = comp(A)[el], cB = comp(B)[el], ans = a * cA + b * cB;
    return K.num(R, {
      q: 'El recuadro muestra moléculas de ' + ce(A) + ' y de ' + ce(B) + '. ¿Cuántos átomos de ' + nombre(el) + ' ' + sym(el) + ' hay en total en el recuadro?',
      kind: 'grafica', ans, u: '', d: 0, f: dec,
      dis: [D(a + b, 'e-atomos-vs-moleculas'), D(cA + cB, 'n0-coeficiente-ignorado'), D(a * cA, null), D(b * cB, null), D(ans + a)],
      fig: { kind: 'particulas', cajas: [{ titulo: 'Recuadro', estado: 'g', especies: [{ id: A, n: a }, { id: B, n: b }] }] },
      key: key('cont', A, B, a, b, el), especies: [A, B, el],
      sol: { qsol: true, datos: ['\\ce{' + A + '}: ' + a + ' \\text{ moléculas}', '\\ce{' + B + '}: ' + b + ' \\text{ moléculas}'], piden: 'Los átomos de ' + nombre(el) + ' en el recuadro.', idea: 'Se cuentan las moléculas de cada tipo y se multiplica por los átomos de ese elemento que tiene cada molécula.',
        pasos: [['n = ' + a + ' \\times ' + cA + ' + ' + b + ' \\times ' + cB + ' = ' + ans]], res: 'n(\\ce{' + el + '}) = ' + ans, verif: 'Hay $' + (a + b) + '$ moléculas, pero los átomos de ' + nombre(el) + ' se cuentan por separado ✓' }
    });
  }));

  Q02.push(P(3, 'grafica', 'Cuatro recuadros: elemento, compuesto o mezcla', 'mc-simbolos', R => {
    const els = toma(R, GASES_EL, 4), cos = toma(R, GASES_CO, 2);
    const E = els[0], M1 = [els[1], els[2]], M2 = [els[3], cos[1]], Kc = cos[0];
    const cajas0 = [
      { tipo: 'E', esp: [{ id: E, n: R.int(4, 9) }] },
      { tipo: 'K', esp: [{ id: Kc, n: R.int(4, 8) }] },
      { tipo: 'M1', esp: [{ id: M1[0], n: R.int(3, 6) }, { id: M1[1], n: R.int(3, 6) }] },
      { tipo: 'M2', esp: [{ id: M2[0], n: R.int(3, 6) }, { id: M2[1], n: R.int(3, 6) }] }
    ];
    const cajas = baraja(R, cajas0);
    const preg = pick(R, [['E', 'un ELEMENTO'], ['K', 'un COMPUESTO'], ['M1', 'una MEZCLA DE DOS ELEMENTOS'], ['M2', 'una MEZCLA DE UN ELEMENTO Y UN COMPUESTO']]);
    const iOk = cajas.findIndex(c => c.tipo === preg[0]);
    const wr = [0, 1, 2, 3].filter(i => i !== iOk).map(i => {
      const tp = cajas[i].tipo;
      return { t: 'Recuadro ' + letra(i), mis: preg[0] === 'K' && tp === 'E' && DIATOMICAS.includes(E) ? 'n0-diatomica-compuesto' : preg[0] === 'K' && tp.startsWith('M') ? 'n0-mezcla-compuesto' : (preg[0] === 'M1' || preg[0] === 'M2') && tp === 'K' ? 'n0-compuesto-mezcla' : null };
    }).concat([{ t: 'Ninguno de los cuatro', mis: null }]);
    return K.rep(R, {
      q: 'Cada esfera de color es un átomo de un elemento. ¿Qué recuadro representa ' + preg[1] + '?',
      ok: 'Recuadro ' + letra(iOk), wr,
      fig: { kind: 'particulas', cajas: cajas.map((c, i) => ({ titulo: 'Recuadro ' + letra(i), estado: 'g', especies: c.esp })) },
      key: key('cuatro', preg[0], cajas.map(c => c.esp.map(x => x.id + x.n).join('+')).join('/')), especies: [E, Kc, M1[0], M1[1], M2[0], M2[1]],
      sol: solC('Se cuentan las clases de partículas de cada recuadro y se mira de qué átomos está hecha cada una.',
        cajas.map((c, i) => 'Recuadro ' + letra(i) + ': ' + c.esp.map(x => '$' + Q.ce(x.id) + '$').join(' y ') + '.'), txt('Recuadro ' + letra(iOk)), 'Los otros tres recuadros no cumplen la descripción ✓')
    });
  }));

  Q02.push(P(3, 'concepto', 'Moléculas de un elemento', 'mc-simbolos', R => {
    const id = pick(R, ['H2', 'N2', 'O2', 'F2', 'Cl2', 'Br2', 'I2', 'P4']), el = Object.keys(comp(id))[0], n = comp(id)[el], estilo = R.int(0, 3);
    const q = ['La fórmula de la sustancia simple del ' + nombre(el) + ' en la naturaleza es ' + ce(id) + '. ¿Qué indica?', '¿Por qué la sustancia simple del ' + nombre(el) + ' se escribe ' + ce(id) + ' y no $\\ce{' + el + '}$?', 'Una muestra de ' + ce(id) + ' está formada por…', 'Sobre ' + ce(id) + ', ¿cuál afirmación es correcta?'][estilo];
    const ok = 'Es un elemento: cada molécula tiene ' + n + ' átomos del mismo elemento.';
    return K.tt(R, {
      q, ok,
      wr: [{ t: 'Es un compuesto, porque cada molécula tiene ' + n + ' átomos.', mis: 'n0-diatomica-compuesto' }, { t: 'Son ' + n + ' moléculas de un solo átomo cada una.', mis: 'm-coef-igual-subindice' }, { t: 'Es una mezcla de ' + n + ' elementos distintos.', mis: 'n0-compuesto-mezcla' }, { t: 'Es un átomo suelto de ' + nombre(el) + '.', mis: 'n0-atomo-molecula' }],
      why: { ok: 'Un elemento puede formar moléculas con átomos iguales; para ser un compuesto se necesitan átomos de elementos distintos.',
        wr: [{ t: 'Todo lo que se escribe con subíndice es un compuesto.', mis: 'n0-diatomica-compuesto' }, { t: 'Los átomos de un mismo elemento no pueden unirse entre sí.', mis: null }, { t: 'El subíndice indica el número de moléculas de la sustancia.', mis: 'm-coef-igual-subindice' }, { t: 'El ' + nombre(el) + ' solo existe como compuesto en el aire.', mis: null }] },
      key: key('diat', id, estilo), especies: [id],
      sol: solC('Elemento = una sola clase de átomo. Molécula = grupo de átomos unidos; pueden ser todos iguales.', ['$' + Q.ce(id) + '$ tiene ' + n + ' átomos de ' + nombre(el) + ' y ningún otro elemento.'], txt('Es un elemento'), 'Con átomos iguales no hay compuesto: $\\ce{O2}$ y $\\ce{O3}$ son dos formas del mismo elemento ✓')
    });
  }));

  Q02.push(P(3, 'concepto', 'Leer una fórmula con paréntesis', 'mc-subindices', R => {
    const id = pick(R, PAREN), els = Object.keys(comp(id)), [e1, e2] = toma(R, els, 2), a = comp(id)[e1], b = comp(id)[e2], a0 = naive(id, e1);
    const f = (x, y) => 'Tiene ' + atomosTxt(x) + ' de ' + nombre(e1) + ' y ' + atomosTxt(y) + ' de ' + nombre(e2) + '.';
    const wr = [{ t: f(a0, b), mis: 'n0-parentesis-subindice' }, { t: f(b, a), mis: null }, { t: 'Tiene ' + atomosTxt(els.length) + ' en total, uno por cada símbolo distinto.', mis: 'n0-contar-simbolos' }, { t: f(naive(id, e1) + 1, naive(id, e2)), mis: null }, { t: f(a, naive(id, e2)), mis: 'n0-parentesis-subindice' }, { t: f(a + 1, b), mis: null }, { t: f(a, b + 1), mis: null }, { t: f(a * 2, b), mis: null }, { t: f(a, b * 2), mis: null }].filter(w => w.t !== f(a, b));
    return K.tt(R, {
      q: '¿Qué afirmación sobre una unidad de ' + ce(id) + ' es correcta?',
      ok: f(a, b), wr,
      why: { ok: 'El subíndice fuera del paréntesis multiplica a todos los símbolos que están dentro.',
        wr: [{ t: 'El subíndice fuera del paréntesis solo afecta al último símbolo de adentro.', mis: 'n0-parentesis-subindice' }, { t: 'El paréntesis indica que esos átomos forman una mezcla.', mis: null }, { t: 'El subíndice fuera del paréntesis cuenta moléculas, no átomos.', mis: 'm-coef-igual-subindice' }, { t: 'Los paréntesis se ignoran al contar átomos.', mis: 'n0-parentesis-subindice' }] },
      key: key('lparen', id, e1, e2), especies: [id],
      verif: { f: 'parse', args: [id], res: { comp: { [e1]: a, [e2]: b } } },
      sol: solC('Primero se cuentan los átomos dentro del paréntesis y luego se multiplican por el subíndice de fuera.', ['$' + desglose(id) + '$'], txt(f(a, b)), 'Sin paréntesis habría $' + a0 + '$ átomos de ' + nombre(e1) + ': ese es el error típico ✓')
    });
  }));

  C.qu02 = {
    objetivo: [
      'Distinguir materia, átomo, molécula, elemento, compuesto y mezcla con sus tres niveles: lo que se ve, las partículas y la escritura.',
      'Reconocer y escribir los símbolos de los elementos más comunes (mayúscula y minúscula).',
      'Leer una fórmula: contar átomos con subíndices, paréntesis y coeficientes, y distinguir coeficiente de subíndice.'
    ],
    teoria: K.teo({
      intro: '<p>La química estudia la materia y sus transformaciones. Para entenderla se mira cada idea desde tres lugares: lo que se <b>ve</b> en el laboratorio (macroscópico), lo que ocurre con las <b>partículas</b> invisibles (submicroscópico) y cómo se <b>escribe</b> con símbolos y fórmulas (simbólico). Este tema construye el vocabulario básico: materia, átomo, elemento, molécula, compuesto y mezcla, y enseña a leer una fórmula sin errores.</p>',
      ideas: [
        { t: '1. Materia y átomos',
          macro: 'Materia es todo lo que tiene masa y ocupa un lugar en el espacio: un trozo de $\\ce{Fe}$, el agua de un vaso, el aire de un globo (aunque no se vea). La luz, el calor y el sonido no son materia: son formas de energía.',
          submicro: 'Toda la materia está formada por partículas diminutas. La más pequeña de un elemento que conserva sus propiedades químicas es el átomo. Los átomos se representan con esferas de colores: un color por elemento.',
          simbolico: 'Cada elemento tiene un símbolo de una o dos letras: $\\ce{H}$, $\\ce{O}$, $\\ce{Na}$, $\\ce{Cl}$. La primera letra siempre es mayúscula y la segunda, si existe, minúscula.' },
        { t: '2. Elemento',
          macro: 'Un elemento es una sustancia pura que no se puede descomponer en otras más simples por métodos químicos: hierro, cobre, azufre, oxígeno, helio.',
          submicro: 'Todos sus átomos son del mismo elemento. Un recuadro con solo átomos de $\\ce{He}$ es un elemento, igual que otro con solo moléculas de $\\ce{O2}$ (dos átomos iguales unidos).',
          simbolico: 'Se escribe con su símbolo ($\\ce{Fe}$, $\\ce{He}$) o, si forma moléculas, con un subíndice: $\\ce{O2}$, $\\ce{N2}$, $\\ce{H2}$, $\\ce{Cl2}$, $\\ce{O3}$. Los símbolos vienen del nombre en latín en varios casos: $\\ce{Na}$ (natrium), $\\ce{K}$ (kalium), $\\ce{Fe}$ (ferrum), $\\ce{Cu}$ (cuprum), $\\ce{Ag}$ (argentum), $\\ce{Au}$ (aurum), $\\ce{Hg}$ (hydrargyrum), $\\ce{Pb}$ (plumbum).' },
        { t: '3. Molécula',
          macro: 'El agua que bebes, el gas de la cocina o el oxígeno del aire son sustancias formadas por moléculas: grupos de átomos unidos.',
          submicro: 'Una molécula es un grupo de átomos enlazados que se comporta como una unidad. Puede tener átomos iguales ($\\ce{O2}$) o distintos ($\\ce{H2O}$). Un átomo suelto, como el de $\\ce{He}$, no es una molécula.',
          simbolico: 'La fórmula molecular muestra cuántos átomos de cada elemento forman una molécula: $\\ce{H2O}$ tiene 3 átomos (2 de $\\ce{H}$ y 1 de $\\ce{O}$); $\\ce{CO2}$ tiene 3 (1 de $\\ce{C}$ y 2 de $\\ce{O}$).' },
        { t: '4. Compuesto',
          macro: 'Un compuesto es una sustancia pura que se descompone en elementos u otras sustancias más simples: la electrólisis del agua da $\\ce{H2}$ y $\\ce{O2}$. Tiene propiedades distintas a las de sus elementos.',
          submicro: 'Está formado por átomos de DOS o más elementos distintos, unidos en proporción fija. Una sola clase de partícula (por ejemplo, solo moléculas de $\\ce{CO2}$) significa sustancia pura. (Algunos compuestos, como el $\\ce{NaCl}$, no forman moléculas sino redes de iones; se verá en la unidad de enlace.)',
          simbolico: '$\\ce{H2O}$, $\\ce{CO2}$, $\\ce{NH3}$, $\\ce{CH4}$, $\\ce{NaCl}$. Dos átomos no bastan para ser compuesto: $\\ce{O2}$ (dos átomos iguales) es un elemento; $\\ce{CO}$ (dos átomos distintos) es un compuesto.' },
        { t: '5. Mezcla',
          macro: 'El aire y el agua salada son mezclas: varias sustancias juntas que se pueden separar por métodos físicos (destilar, filtrar, evaporar) y que mantienen sus propiedades.',
          submicro: 'Hay dos o más clases de partículas, sin unirse químicamente: en el aire hay moléculas de $\\ce{N2}$ y de $\\ce{O2}$ (y un poco de $\\ce{Ar}$) mezcladas. La proporción puede variar.',
          simbolico: 'Una mezcla no tiene fórmula propia: se escriben sus componentes por separado. El aire NO es un compuesto. (La clasificación completa de mezclas se estudia en el tema 1.2.)',
          fig: { kind: 'particulas', cajas: [{ titulo: 'Un elemento', estado: 'g', especies: [{ id: 'O2', n: 6 }] }, { titulo: 'Un compuesto', estado: 'g', especies: [{ id: 'CO2', n: 6 }] }, { titulo: 'Una mezcla', estado: 'g', especies: [{ id: 'O2', n: 3 }, { id: 'CO2', n: 3 }] }] } },
        { t: '6. Símbolos de los elementos comunes',
          macro: 'Los símbolos se usan igual en todo el mundo: en un frasco de laboratorio se lee $\\ce{Cu}$ o $\\ce{S}$ sin importar el idioma.',
          submicro: 'Cada símbolo representa UN átomo del elemento (y, por extensión, el elemento en general): $\\ce{C}$ es carbono y $\\ce{Co}$ es cobalto, dos elementos distintos.',
          simbolico: 'Comunes: $\\ce{H}$ hidrógeno, $\\ce{C}$ carbono, $\\ce{N}$ nitrógeno, $\\ce{O}$ oxígeno, $\\ce{F}$ flúor, $\\ce{P}$ fósforo, $\\ce{S}$ azufre, $\\ce{Cl}$ cloro, $\\ce{Br}$ bromo, $\\ce{I}$ yodo, $\\ce{Li}$ litio, $\\ce{Na}$ sodio, $\\ce{K}$ potasio, $\\ce{Mg}$ magnesio, $\\ce{Ca}$ calcio, $\\ce{Ba}$ bario, $\\ce{Al}$ aluminio, $\\ce{Si}$ silicio, $\\ce{Fe}$ hierro, $\\ce{Cu}$ cobre, $\\ce{Zn}$ cinc, $\\ce{Ag}$ plata, $\\ce{Au}$ oro, $\\ce{Hg}$ mercurio, $\\ce{Pb}$ plomo, $\\ce{Sn}$ estaño, $\\ce{Ni}$ níquel, $\\ce{Cr}$ cromo, $\\ce{Mn}$ manganeso, $\\ce{He}$ helio, $\\ce{Ne}$ neón, $\\ce{Ar}$ argón.' },
        { t: '7. Leer una fórmula: subíndices, paréntesis y coeficientes',
          macro: 'Una etiqueta que dice $\\ce{H2SO4}$ identifica una sustancia concreta (ácido sulfúrico). Si se cambia un número de la fórmula, es otra sustancia.',
          submicro: 'La fórmula cuenta los átomos de UNA molécula (o unidad). En $\\ce{H2SO4}$: 2 de $\\ce{H}$, 1 de $\\ce{S}$ y 4 de $\\ce{O}$, en total 7 átomos. En $\\ce{Ca(OH)2}$ el 2 de fuera multiplica lo de adentro: 1 de $\\ce{Ca}$, 2 de $\\ce{O}$ y 2 de $\\ce{H}$. En $\\ce{3 H2O}$ hay 3 moléculas: $3 \\times 2 = 6$ átomos de $\\ce{H}$ y $3$ de $\\ce{O}$.',
          simbolico: 'Subíndice (pequeño, abajo, a la derecha): cuántos átomos de ese elemento; si no hay, es 1. Paréntesis con subíndice: multiplica todo lo de adentro. Coeficiente (grande, delante): cuántas moléculas. $\\ce{2 H2O}$ son 2 moléculas; $\\ce{H2O2}$ es una molécula de OTRA sustancia (agua oxigenada).' }
      ],
      regla: '<p><b>Reglas de lectura.</b> Elemento: un solo tipo de átomo. Compuesto: átomos de dos o más elementos unidos en proporción fija. Mezcla: varias sustancias sin unirse. El subíndice cuenta átomos en la fórmula; el coeficiente cuenta moléculas. Átomos de un elemento en $k\\,\\ce{X_aY_b}$: $k \\times a$.</p>',
      si: ['Cuando una pregunta pide «cuántos átomos» o «cuántas moléculas».', 'Cuando hay que decidir si un dibujo o una fórmula es elemento, compuesto o mezcla.'],
      no: ['No cambies nunca un subíndice para «arreglar» algo: cambia la sustancia.', 'No cuentes símbolos distintos como si fueran átomos: $\\ce{H2SO4}$ tiene 3 elementos pero 7 átomos.'],
      porque: '<p>Los átomos se unen en proporciones fijas porque cada tipo de enlace tiene una geometría y unas cantidades determinadas. Por eso $\\ce{H2O}$ siempre tiene 2 de $\\ce{H}$ por cada $\\ce{O}$ y $\\ce{H2O2}$ es otra sustancia, con otras propiedades. Los coeficientes, en cambio, solo cambian CUÁNTAS moléculas hay, no cómo es cada una.</p>',
      convenciones: ['Los símbolos se escriben con la primera letra mayúscula y la segunda minúscula: $\\ce{Co}$ (cobalto) y $\\ce{CO}$ (monóxido de carbono) son cosas distintas.', 'El subíndice 1 no se escribe.', 'Se usa el nombre «cinc» (también se acepta zinc).']
    }),
    ej: [[2, 3], [4, 2], [13, 5]],
    errores: [
      'Creer que átomo y molécula son lo mismo: una molécula es un grupo de átomos unidos.',
      'Decir que $\\ce{O2}$ es un compuesto porque tiene dos átomos: un compuesto necesita átomos de elementos DISTINTOS.',
      'Pensar que el aire es un compuesto: es una mezcla de $\\ce{N2}$, $\\ce{O2}$ y otros gases.',
      'Confundir el coeficiente con el subíndice: $\\ce{2 H2O}$ son 2 moléculas; $\\ce{H2O2}$ es otra sustancia.',
      'Olvidar que un símbolo sin subíndice significa 1 átomo.',
      'Ignorar el subíndice de fuera de un paréntesis: en $\\ce{Ca(OH)2}$ hay 2 átomos de $\\ce{O}$ y 2 de $\\ce{H}$.',
      'Contar el número de símbolos distintos en vez del número de átomos.',
      'Escribir mal la mayúscula o la minúscula de un símbolo: $\\ce{Co}$ no es $\\ce{CO}$.',
      'Pensar que solo es materia lo que se ve o se toca (el aire también es materia).'
    ],
    preguntas: Q02
  };

  // ======================================================================================
  // qu03 · Uso de la tabla periódica
  // ======================================================================================
  const catEls = () => Object.keys(CAT().elementos);
  const ubicables = () => catEls().filter(e => EL(e).ubicar);
  const clase = el => EL(el).clase;
  const elEn = (p, g) => Q.est.desdeUbicacion({ periodo: p, grupo: g });
  const etq = el => cap(nombre(el)) + ', ' + sym(el);                 // «Sodio, $\ce{Na}$»
  const vecinos = el => {
    const e = EL(el), out = [];
    [[0, 1], [0, -1], [1, 0], [-1, 0], [1, 1], [-1, -1], [1, -1], [-1, 1], [0, 2], [2, 0]].forEach(([dp, dg]) => { const x = elEn(e.periodo + dp, e.grupo + dg); if (x && x !== el && out.indexOf(x) < 0) out.push(x); });
    return out;
  };
  const familiaDe = el => { const e = EL(el); if (e.familia) return e.familia; if (e.clase === 'metaloide') return 'metaloide'; if (e.bloque === 'd' && e.clase === 'metal') return 'transicion'; return null; };
  const FAM_NOM = { alcalino: 'Alcalinos', alcalinoterreo: 'Alcalinotérreos', halogeno: 'Halógenos', 'gas-noble': 'Gases nobles', transicion: 'Metales de transición', metaloide: 'Metaloides' };
  const FAM_UNO = { alcalino: 'un metal alcalino', alcalinoterreo: 'un metal alcalinotérreo', halogeno: 'un halógeno', 'gas-noble': 'un gas noble', transicion: 'un metal de transición', metaloide: 'un metaloide' };
  const FAM_PARES = { alcalino: 'alcalinoterreo', alcalinoterreo: 'alcalino', halogeno: 'gas-noble', 'gas-noble': 'halogeno' };
  const enFamilia = f => catEls().filter(e => familiaDe(e) === f);
  const ION = { Li: 'Li^+', Na: 'Na^+', K: 'K^+', Ag: 'Ag^+', Mg: 'Mg^2+', Ca: 'Ca^2+', Ba: 'Ba^2+', Zn: 'Zn^2+', Al: 'Al^3+', F: 'F^-', Cl: 'Cl^-', Br: 'Br^-', I: 'I^-', O: 'O^2-', S: 'S^2-', N: 'N^3-', P: 'P^3-' };
  const OXT = { Li: 1, Na: 1, K: 1, Ag: 1, Mg: 2, Ca: 2, Ba: 2, Zn: 2, Al: 3, F: -1, Cl: -1, Br: -1, I: -1, O: -2, S: -2, N: -3, P: -3 };
  const cargaTxt = v => Math.abs(v) + (v > 0 ? '+' : '-');
  const posTxt = el => 'período ' + EL(el).periodo + ', grupo ' + EL(el).grupo;
  const verifPos = el => ({ f: 'ubicar', args: [el], res: { grupo: EL(el).grupo, periodo: EL(el).periodo } });
  const MISPOS = 'e-grupo-periodo';

  const Q03 = [];

  // ---- d1 ----
  Q03.push(P(1, 'grafica', 'Qué elemento está marcado en la tabla', 'mc-tabla', R => {
    const el = pick(R, ubicables()), dir = R.int(0, 1);
    const cand = vecinos(el).map(x => ({ x, mis: MISPOS })).concat(baraja(R, ubicables().filter(x => x !== el)).map(x => ({ x, mis: null })));
    const vistos = new Set([el]), wr = [];
    cand.forEach(c => { if (!vistos.has(c.x) && wr.length < 6) { vistos.add(c.x); wr.push({ t: dir ? sym(c.x) : etq(c.x), mis: c.mis }); } });
    return K.rep(R, {
      q: 'En la tabla periódica vacía, la casilla marcada con X corresponde a un elemento. ¿' + (dir ? 'Cuál es su símbolo?' : 'Cuál es el elemento?'),
      ok: dir ? sym(el) : etq(el), wr,
      fig: { kind: 'tablaPeriodica', vacia: true, marcas: { [el]: 'X' }, bloques: true },
      key: key('marca', el, dir), especies: [el], verif: verifPos(el),
      sol: { qsol: true, datos: ['\\text{casilla X: } ' + posTxt(el).replace(',', ',\\ ')], piden: 'El elemento de esa casilla.', idea: 'Se cuenta la columna (grupo) y la fila (período) de la casilla y se recuerda qué elemento común ocupa ese lugar.',
        pasos: [pt('La casilla está en el ' + posTxt(el) + '.')], res: '\\ce{' + el + '}\\ (\\text{' + nombre(el) + '})', verif: 'Es ' + ({ metal: 'un metal', 'no metal': 'un no metal', metaloide: 'un metaloide' }[clase(el)]) + ' del bloque ' + EL(el).bloque + ' ✓' }
    });
  }));

  Q03.push(P(1, 'problema', 'Período y grupo de un elemento', 'mc-tabla', R => {
    const el = pick(R, ubicables()), e = EL(el), orden = R.int(0, 1);
    const f = (p, g) => (orden ? 'grupo ' + g + ', período ' + p : 'período ' + p + ', grupo ' + g);
    const wr = [{ t: f(e.grupo <= 7 ? e.grupo : e.periodo + 1, e.periodo), mis: MISPOS }, { t: f(e.periodo, e.grupo + 1), mis: null }, { t: f(e.periodo, e.grupo - 1), mis: null }, { t: f(e.periodo + 1, e.grupo), mis: null }, { t: f(e.periodo - 1 || 7, e.grupo), mis: null }, { t: f(e.periodo + 1, e.grupo + 1), mis: null }].filter(w => w.t !== f(e.periodo, e.grupo));
    const o = Q.optsTxt(f(e.periodo, e.grupo), wr, 5);
    if (!o) return null;
    return { q: '¿En qué ' + (orden ? 'grupo y período' : 'período y grupo') + ' de la tabla periódica está el elemento ' + nombre(el) + ' ' + sym(el) + '? (Los grupos se numeran de 1 a 18.)',
      o, kind: 'problema', key: key('ubic', el, orden), especies: [el], verif: verifPos(el),
      sol: { qsol: true, datos: ['\\ce{' + el + '}'], piden: 'Su período (fila) y su grupo (columna).', idea: 'El período es la fila (1 a 7) y el grupo es la columna (1 a 18).',
        pasos: [pt('Ubicación: ' + posTxt(el) + '.')], res: '\\text{' + f(e.periodo, e.grupo) + '}', verif: 'No confundir la fila con la columna ✓' } };
  }));

  Q03.push(P(1, 'problema', 'Número de grupo o de período', 'mc-tabla', R => {
    const el = pick(R, ubicables()), e = EL(el), modo = R.int(0, 1), ans = modo === 0 ? e.grupo : e.periodo;
    const dis = modo === 0 ? [D(e.periodo, MISPOS), D(e.grupo + 1), D(e.grupo - 1), D(e.grupo > 12 ? e.grupo - 10 : e.grupo + 10), D(e.grupo + 2)] : [D(e.grupo, MISPOS), D(e.periodo + 1), D(e.periodo + 2), D(e.periodo - 1 || 8), D(e.periodo * 2)];
    return K.num(R, {
      q: modo === 0 ? '¿En qué grupo (columna, numerada de 1 a 18) de la tabla periódica está el elemento ' + nombre(el) + ' ' + sym(el) + '?' : '¿En qué período (fila) de la tabla periódica está el elemento ' + nombre(el) + ' ' + sym(el) + '?',
      ans, u: '', d: 0, f: dec, dis, key: key('gp', el, modo), especies: [el], verif: verifPos(el),
      sol: { qsol: true, datos: ['\\ce{' + el + '}'], piden: modo === 0 ? 'El número de grupo.' : 'El número de período.', idea: 'Grupo = columna (1 a 18); período = fila (1 a 7).',
        pasos: [pt('El ' + nombre(el) + ' está en el ' + posTxt(el) + '.')], res: (modo === 0 ? '\\text{grupo } ' : '\\text{período } ') + ans, verif: 'Los grupos no pasan de 18 y los períodos no pasan de 7 ✓' }
    });
  }));

  Q03.push(P(1, 'concepto', 'Metal, no metal o metaloide', 'mc-tabla', R => {
    const modo = pick(R, ['metal', 'no metal', 'metaloide']);
    const todos = catEls(), conocidos = ubicables();
    const delClase = (c, base) => base.filter(x => clase(x) === c);
    const ok = pick(R, modo === 'metaloide' ? todos.filter(x => clase(x) === 'metaloide') : delClase(modo, conocidos));
    const mala = x => {
      if (modo === 'metal') return x === 'H' ? 'n0-h-metal' : clase(x) === 'metaloide' ? 'n0-metaloide-metal' : 'n0-zona-invertida';
      if (modo === 'no metal') return clase(x) === 'metal' ? 'n0-zona-invertida' : 'n0-metaloide-metal';
      return clase(x) === 'metal' ? 'n0-metaloide-metal' : null;
    };
    let pool = (modo === 'metal' ? conocidos.filter(x => clase(x) !== 'metal') : modo === 'no metal' ? conocidos.filter(x => clase(x) !== 'no metal') : conocidos.filter(x => clase(x) !== 'metaloide').concat(['Ge']).filter(x => x !== ok));
    if (modo === 'metal' || modo === 'no metal') pool = pool.concat(todos.filter(x => clase(x) === 'metaloide'));
    pool = pool.filter((x, i) => pool.indexOf(x) === i);
    const wr = toma(R, pool.filter(x => x !== ok), 4).map(x => ({ t: etq(x), mis: mala(x) }));
    const nom = { metal: 'un METAL', 'no metal': 'un NO METAL', metaloide: 'un METALOIDE' }[modo];
    return K.tt(R, {
      q: '¿Cuál de los siguientes elementos es ' + nom + '?', ok: etq(ok), wr,
      why: { ok: { metal: 'Los metales ocupan la izquierda y el centro de la tabla; brillan, conducen la electricidad y se deforman sin romperse.', 'no metal': 'Los no metales están en la esquina superior derecha (más el hidrógeno); no brillan, no conducen y suelen ser gases o sólidos frágiles.', metaloide: 'Los metaloides forman la escalera entre metales y no metales y tienen propiedades intermedias.' }[modo],
        wr: [{ t: 'Los metales están en la parte derecha de la tabla y los no metales en la izquierda.', mis: 'n0-zona-invertida' }, { t: 'El hidrógeno está en el grupo 1, así que es un metal.', mis: 'n0-h-metal' }, { t: 'Los metaloides son metales con otro nombre.', mis: 'n0-metaloide-metal' }, { t: 'Todo elemento sólido es un metal.', mis: null }] },
      key: key('clase', modo, ok, wr.map(w => w.t).sort().join(',')), especies: [ok],
      sol: solC('Se ubica cada elemento en la tabla: metales a la izquierda y al centro, no metales arriba a la derecha y metaloides en la escalera.', ['$\\ce{' + ok + '}$ está en el ' + posTxt(ok) + ': ' + (clase(ok) === 'metal' ? 'es un metal.' : clase(ok) === 'no metal' ? 'es un no metal.' : 'es un metaloide.')], txt(cap(nombre(ok))), 'Los otros cuatro elementos pertenecen a otra clase ✓')
    });
  }));

  Q03.push(P(1, 'grafica', 'Familia resaltada en la tabla', 'mc-tabla', R => {
    const fam = pick(R, ['alcalino', 'alcalinoterreo', 'halogeno', 'gas-noble', 'transicion']);
    const lista = enFamilia(fam), tam = R.int(Math.min(3, lista.length), Math.min(lista.length, fam === 'transicion' ? 6 : 5)), sel = toma(R, lista, tam);
    const FAMS = ['alcalino', 'alcalinoterreo', 'halogeno', 'gas-noble', 'transicion'];
    const wr = FAMS.filter(f => f !== fam).map(f => ({ t: FAM_NOM[f], mis: FAM_PARES[fam] === f ? 'n0-familia-confusion' : null }));
    return K.rep(R, {
      q: 'En la tabla periódica se han resaltado algunos elementos de una misma familia. ¿Qué familia es?',
      ok: FAM_NOM[fam], wr,
      fig: { kind: 'tablaPeriodica', resaltar: sel, bloques: false },
      key: key('fam', fam, sel.slice().sort().join(',')), especies: sel,
      sol: solC('Se mira en qué columna están los elementos resaltados: grupo 1 alcalinos, grupo 2 alcalinotérreos, grupo 17 halógenos, grupo 18 gases nobles, grupos 3 a 12 metales de transición.', ['Los elementos resaltados ($' + sel.map(x => '\\ce{' + x + '}').join(',\\ ') + '$) están todos en ' + (fam === 'transicion' ? 'el bloque central (grupos 3 a 12)' : 'el grupo ' + EL(sel[0]).grupo) + '.'], txt(FAM_NOM[fam]), 'Cada familia ocupa una columna completa de la tabla ✓')
    });
  }));

  Q03.push(P(1, 'grafica', 'Zona de la tabla: metales, no metales o metaloides', 'mc-tabla', R => {
    const c = pick(R, ['metal', 'no metal', 'metaloide']);
    const base = catEls().filter(x => clase(x) === c);
    let sel;
    if (c === 'metaloide') sel = toma(R, base, R.int(2, 4));
    else { sel = toma(R, base, R.int(4, 6)); if (c === 'no metal' && (new Set(sel.map(x => EL(x).familia || 'otro')).size < 2)) return null; }
    const T3 = { metal: 'Metales', 'no metal': 'No metales', metaloide: 'Metaloides' };
    const wr = Object.keys(T3).filter(x => x !== c).map(x => ({ t: T3[x], mis: (c === 'metal' && x === 'no metal') || (c === 'no metal' && x === 'metal') ? 'n0-zona-invertida' : 'n0-metaloide-metal' })).concat([{ t: 'Gases nobles', mis: null }, { t: 'Halógenos', mis: null }]);
    return K.rep(R, {
      q: 'Los elementos resaltados en la tabla pertenecen todos a la misma clase. ¿Qué clase es?', ok: T3[c], wr,
      fig: { kind: 'tablaPeriodica', resaltar: sel, bloques: false },
      key: key('zona', c, sel.slice().sort().join(',')), especies: sel,
      sol: solC('Zonas de la tabla: metales (izquierda y centro), no metales (arriba a la derecha), metaloides (escalera entre ambas).', ['Elementos resaltados: $' + sel.map(x => '\\ce{' + x + '}').join(',\\ ') + '$.'], txt(T3[c]), 'Todos comparten la misma zona de la tabla ✓')
    });
  }));

  // ---- d2 ----
  Q03.push(P(2, 'grafica', 'Relación de ubicación entre dos elementos', 'mc-tabla', R => {
    const tipo = R.int(0, 2), us = ubicables();
    let a = pick(R, us), b;
    const mismoG = us.filter(x => x !== a && EL(x).grupo === EL(a).grupo), mismoP = us.filter(x => x !== a && EL(x).periodo === EL(a).periodo), dist = us.filter(x => x !== a && EL(x).grupo !== EL(a).grupo && EL(x).periodo !== EL(a).periodo);
    b = pick(R, [mismoG, mismoP, dist][tipo].length ? [mismoG, mismoP, dist][tipo] : dist);
    const g = EL(a).grupo === EL(b).grupo, p = EL(a).periodo === EL(b).periodo;
    const S = ['Están en el mismo grupo, pero en distinto período.', 'Están en el mismo período, pero en distinto grupo.', 'Están en distinto grupo y en distinto período.', 'Están en el mismo grupo y en el mismo período.', 'No se puede decidir sin conocer sus masas atómicas.'];
    const iOk = g ? 0 : p ? 1 : 2;
    const wr = S.map((t, i) => ({ t, mis: (iOk === 0 && i === 1) || (iOk === 1 && i === 0) ? MISPOS : null })).filter((x, i) => i !== iOk);
    return K.rep(R, {
      q: 'En la tabla periódica vacía están marcados dos elementos, X e Y. ¿Qué afirmación describe su ubicación?', ok: S[iOk], wr,
      fig: { kind: 'tablaPeriodica', vacia: true, marcas: { [a]: 'X', [b]: 'Y' }, bloques: true },
      key: key('rel', a, b), especies: [a, b],
      sol: { qsol: true, datos: ['\\text{X: ' + posTxt(a) + '}', '\\text{Y: ' + posTxt(b) + '}'], piden: 'Si coinciden en grupo (columna) o en período (fila).', idea: 'Mismo grupo = misma columna; mismo período = misma fila.',
        pasos: [pt('X está en el ' + posTxt(a) + ' e Y en el ' + posTxt(b) + '.')], res: '\\text{' + S[iOk].replace(/\.$/, '') + '}', verif: iOk === 0 ? 'Los elementos de un mismo grupo tienen propiedades químicas parecidas ✓' : 'Los elementos de un mismo período no se parecen entre sí como los de un grupo ✓' }
    });
  }));

  Q03.push(P(2, 'problema', 'Elemento a partir de su período y grupo', 'mc-tabla', R => {
    const el = pick(R, ubicables()), e = EL(el), rom = R.int(0, 1);
    const cand = vecinos(el).map(x => ({ t: etq(x), mis: MISPOS })).concat(baraja(R, ubicables().filter(x => x !== el)).map(x => ({ t: etq(x), mis: null })));
    const o = Q.optsTxt(etq(el), cand, 5);
    if (!o) return null;
    return { q: 'Un elemento está en el período ' + e.periodo + ' y en el ' + (rom ? 'grupo ' + e.grupoAB + ' (notación con letras)' : 'grupo ' + e.grupo + ' (numerado de 1 a 18)') + ' de la tabla periódica. ¿Cuál es?',
      o, kind: 'problema', key: key('desde', el, rom), especies: [el], verif: verifPos(el),
      sol: { qsol: true, datos: ['\\text{período } ' + e.periodo, '\\text{grupo } ' + (rom ? e.grupoAB : e.grupo)], piden: 'El elemento que ocupa esa casilla.', idea: 'Se busca la fila (período) y la columna (grupo) y se lee el elemento que está en el cruce.',
        pasos: [pt('La casilla de la fila ' + e.periodo + ' y la columna ' + e.grupo + ' es el ' + nombre(el) + '.')], res: '\\ce{' + el + '}\\ (\\text{' + nombre(el) + '})', verif: 'Es ' + ({ metal: 'un metal', 'no metal': 'un no metal', metaloide: 'un metaloide' }[clase(el)]) + ' ✓' } };
  }));

  Q03.push(P(2, 'concepto', 'Propiedades parecidas: mismo grupo', 'mc-tabla', R => {
    const us = catEls().filter(x => catEls().some(y => y !== x && EL(y).grupo === EL(x).grupo && EL(x).grupo !== 8 && familiaDe(x)));
    const x = pick(R, us.filter(a => EL(a).ubicar)), mates = catEls().filter(y => y !== x && EL(y).grupo === EL(x).grupo);
    const ok = pick(R, mates);
    const mismoP = vecinos(x).filter(v => EL(v).periodo === EL(x).periodo), zv = catEls().filter(v => Math.abs(EL(v).z - EL(x).z) === 1 && EL(v).grupo !== EL(x).grupo);
    const otros = catEls().filter(v => v !== x && EL(v).grupo !== EL(x).grupo && !mismoP.includes(v) && !zv.includes(v));
    const wr = [];
    if (mismoP.length) wr.push({ t: etq(pick(R, mismoP)), mis: 'n0-periodo-parecido' });
    if (zv.length) wr.push({ t: etq(pick(R, zv)), mis: 'n0-z-vecino' });
    toma(R, otros, 4).forEach(v => wr.push({ t: etq(v), mis: null }));
    return K.tt(R, {
      q: '¿Con cuál de estos elementos se parece MÁS, en sus propiedades químicas, el ' + nombre(x) + ' ' + sym(x) + '?', ok: etq(ok), wr,
      why: { ok: 'Los elementos de un mismo grupo (columna) tienen propiedades químicas parecidas.',
        wr: [{ t: 'Los elementos de un mismo período (fila) son los que más se parecen.', mis: 'n0-periodo-parecido' }, { t: 'Se parece el elemento que tiene el número atómico más cercano.', mis: 'n0-z-vecino' }, { t: 'Se parecen los elementos que están en estado sólido, sin importar su ubicación.', mis: null }, { t: 'Se parece el que tiene el símbolo con la misma inicial.', mis: null }] },
      key: key('parec', x, ok, wr.map(w => w.t).sort().join(',').length), especies: [x, ok],
      sol: solC('Los elementos de un mismo grupo se parecen porque tienen el mismo número de electrones de valencia; por eso comparten propiedades.', ['$\\ce{' + x + '}$ está en el grupo $' + EL(x).grupo + '$, igual que $\\ce{' + ok + '}$.'], txt(cap(nombre(ok))), 'En un período, en cambio, se pasa de metales a no metales ✓')
    });
  }));

  Q03.push(P(2, 'problema', 'Estado de oxidación y carga del ion más comunes', 'mc-tabla', R => {
    const el = pick(R, Object.keys(OXT)), v = OXT[el], modo = R.int(0, 1), g = EL(el).grupo, estilo = R.int(0, 2);
    if (modo === 0) {
      const q = ['¿Cuál es el estado de oxidación más común del elemento ' + nombre(el) + ' ' + sym(el) + ' en sus compuestos típicos? (Escribe el signo antes del número.)', 'En los compuestos típicos del ' + nombre(el) + ' ' + sym(el) + ', ¿qué estado de oxidación tiene este elemento?', 'Sin tabla, a partir de su grupo, ¿qué estado de oxidación se espera para el ' + nombre(el) + ' ' + sym(el) + '?'][estilo];
      return K.num(R, { q, ans: v, u: '', d: 0, f: x => sg(x), dis: [D(-v, 'n0-carga-signo'), D(g > 12 ? g - 10 : g, 'n0-ion-grupo'), D(v + 1), D(v - 1), D(v + 2), D(0)], key: key('ox', el, modo, estilo), especies: [el],
        sol: { qsol: true, datos: ['\\ce{' + el + '}: \\text{grupo } ' + g], piden: 'El estado de oxidación más común.', idea: 'Los metales de los grupos 1, 2 y 13 pierden 1, 2 y 3 electrones (positivo). Los no metales de los grupos 15, 16 y 17 ganan 3, 2 y 1 (negativo).',
          pasos: [pt('Grupo ' + g + ': ' + (v > 0 ? 'pierde ' + v + ' electrón(es), queda con estado de oxidación $' + sg(v) + '$.' : 'gana ' + (-v) + ' electrón(es), queda con estado de oxidación $' + sg(v) + '$.'))], res: '\\ce{' + el + '}: ' + sg(v), verif: 'En $\\ce{' + ION[el] + '}$ la carga del ion es $' + cargaTxt(v) + '$ y el número de oxidación se escribe $' + sg(v) + '$ ✓' } });
    }
    return K.num(R, { q: '¿Qué carga tiene el ion monoatómico más común del ' + nombre(el) + ' ' + sym(el) + '? (Escribe primero el número y después el signo: $2+$, $1-$…)', ans: v, u: '', d: 0, f: x => cargaTxt(x), dis: [D(-v, 'n0-carga-signo'), D(g > 12 ? g - 10 : g, 'n0-ion-grupo'), D(v + 1), D(v - 1), D(v + 2)], key: key('oxi', el, modo), especies: [ION[el]],
      sol: { qsol: true, datos: ['\\ce{' + el + '}: \\text{grupo } ' + g], piden: 'La carga del ion.', idea: 'Cada átomo gana o pierde los electrones que le permiten parecerse al gas noble más cercano.',
        pasos: [pt('Grupo ' + g + ': forma el ion $' + Q.ce(ION[el]) + '$.')], res: '\\ce{' + ION[el] + '}', verif: 'Los metales forman cationes (positivos) y los no metales, aniones (negativos) ✓' } });
  }));

  Q03.push(P(2, 'grafica', 'Familias en casillas marcadas', 'mc-tabla', R => {
    const fams = toma(R, ['alcalino', 'alcalinoterreo', 'halogeno', 'gas-noble', 'transicion', 'metaloide'], 4);
    const els = fams.map(f => pick(R, enFamilia(f))), objetivo = R.int(0, 3), L4 = ['A', 'B', 'C', 'D'];
    const marcas = {}; els.forEach((e, i) => { marcas[e] = L4[i]; });
    const wr = [0, 1, 2, 3].filter(i => i !== objetivo).map(i => ({ t: 'Casilla ' + L4[i], mis: FAM_PARES[fams[objetivo]] === fams[i] ? 'n0-familia-confusion' : null })).concat([{ t: 'Ninguna de las cuatro', mis: null }]);
    return K.rep(R, {
      q: 'En la tabla periódica vacía hay cuatro casillas marcadas con las letras A, B, C y D. ¿Cuál de ellas es ' + FAM_UNO[fams[objetivo]] + '?',
      ok: 'Casilla ' + L4[objetivo], wr,
      fig: { kind: 'tablaPeriodica', vacia: true, marcas, bloques: false },
      key: key('fam4', fams.join(','), els.join(','), objetivo), especies: els,
      sol: { qsol: true, datos: els.map((e, i) => L4[i] + ': ' + posTxt(e).replace(',', ',\\ ')).map(x => '\\text{' + x + '}'), piden: 'La casilla de ' + FAM_UNO[fams[objetivo]] + '.', idea: 'Se identifica la columna de cada casilla: grupo 1, 2, 17, 18, grupos 3 a 12 o la escalera de metaloides.',
        pasos: els.map((e, i) => pt(L4[i] + ' es ' + nombre(e) + ' (' + FAM_UNO[fams[i]] + ').')), res: '\\text{Casilla ' + L4[objetivo] + '}', verif: 'Las otras tres casillas son de familias distintas ✓' }
    });
  }));

  Q03.push(P(2, 'problema', 'Contar metales o no metales en una lista', 'mc-tabla', R => {
    const us = ubicables(), lista = toma(R, us, 5), modo = R.int(0, 1) ? 'no metal' : 'metal';
    const ans = lista.filter(x => clase(x) === modo).length;
    if (ans < 1 || ans > 4) return null;
    const hay = lista.includes('H'), tieneMtd = lista.some(x => clase(x) === 'metaloide');
    const alt = lista.filter(x => modo === 'metal' ? (clase(x) === 'metal' || x === 'H' || clase(x) === 'metaloide') : (clase(x) === 'no metal' || clase(x) === 'metaloide' || clase(x) === 'metal' && false)).length;
    const dis = [D(alt, hay && modo === 'metal' ? 'n0-h-metal' : tieneMtd ? 'n0-metaloide-metal' : null), D(5 - ans, 'n0-zona-invertida'), D(ans + 1), D(ans - 1), D(ans + 2)];
    return K.num(R, {
      q: 'De los elementos ' + lista.map(sym).join(', ') + ', ¿cuántos son ' + (modo === 'metal' ? 'metales' : 'no metales') + '? (Los metaloides no cuentan como ' + (modo === 'metal' ? 'metales' : 'no metales') + '.)',
      ans, u: '', d: 0, f: dec, dis, key: key('cuenta', modo, lista.slice().sort().join(',')), especies: lista,
      sol: { qsol: true, datos: lista.map(x => '\\ce{' + x + '}: ' + clase(x)).map(x => x.replace(/: (.*)$/, ': \\text{$1}')), piden: 'El número de ' + (modo === 'metal' ? 'metales' : 'no metales') + '.', idea: 'Se ubica cada elemento: metales a la izquierda y al centro; no metales arriba a la derecha.',
        pasos: [pt('Son ' + (modo === 'metal' ? 'metales' : 'no metales') + ': ' + lista.filter(x => clase(x) === modo).map(x => '$\\ce{' + x + '}$').join(', ') + '.')], res: 'n = ' + ans, verif: 'Revisa el hidrógeno: está en el grupo 1 pero es un no metal ✓' }
    });
  }));

  // ---- d3 ----
  Q03.push(P(3, 'pasos', 'Ion más común a partir de período y grupo', 'mc-tabla', R => {
    const el = pick(R, Object.keys(ION).filter(x => x !== 'Ag' && x !== 'Zn')), e = EL(el), estilo = R.int(0, 2), ion = ION[el];
    const mismoP = Object.keys(ION).filter(x => x !== el && EL(x).periodo === e.periodo && x !== 'Ag' && x !== 'Zn'), mismoG = Object.keys(ION).filter(x => x !== el && EL(x).grupo === e.grupo), otros = Object.keys(ION).filter(x => x !== el && !mismoP.includes(x) && !mismoG.includes(x));
    const wr = baraja(R, mismoG).slice(0, 2).map(x => ({ t: ce(ION[x]), mis: MISPOS })).concat(baraja(R, mismoP).slice(0, 2).map(x => ({ t: ce(ION[x]), mis: MISPOS }))).concat(baraja(R, otros).slice(0, 3).map(x => ({ t: ce(ION[x]), mis: null })));
    const o = Q.optsTxt(ce(ion), wr, 5);
    if (!o) return null;
    const cl = clase(el) === 'metal' ? 'metal' : 'no metal';
    const q = ['Un elemento está en el período ' + e.periodo + ' y en el grupo ' + e.grupo + '. ¿Qué ion monoatómico forma con más facilidad?', 'Un ' + cl + ' del período ' + e.periodo + ' y del grupo ' + e.grupo + ' forma un ion monoatómico. ¿Cuál?', 'Se ubica un elemento en el grupo ' + e.grupoAB + ' (notación con letras) y en el período ' + e.periodo + '. ¿Cuál es el ion monoatómico más común de ese elemento?'][estilo];
    return { q, o, kind: 'pasos', key: key('ionp', el, estilo), especies: [ion],
      sol: { qsol: true, datos: ['\\text{período } ' + e.periodo, '\\text{grupo } ' + e.grupo], piden: 'El ion monoatómico más común.', idea: 'Primero se ubica el elemento; después, su grupo dice si pierde electrones (grupos 1, 2, 13) o gana (15, 16, 17).',
        pasos: [pt('La casilla del período ' + e.periodo + ' y grupo ' + e.grupo + ' es el ' + nombre(el) + ' $' + Q.ce(el) + '$.'), pt('Como ' + (OXT[el] > 0 ? 'pierde ' + OXT[el] + ' electrón(es)' : 'gana ' + (-OXT[el]) + ' electrón(es)') + ', forma el ion $' + Q.ce(ion) + '$.')], res: Q.ce(ion), verif: 'Carga del ion: $' + cargaTxt(OXT[el]) + '$; estado de oxidación: $' + sg(OXT[el]) + '$ ✓' } };
  }));

  Q03.push(P(3, 'pasos', 'Contar elementos con dos criterios', 'mc-tabla', R => {
    const us = ubicables(), lista = toma(R, us, 6), per = pick(R, [2, 3, 4]), cl = R.int(0, 1) ? 'no metal' : 'metal';
    const cum = lista.filter(x => clase(x) === cl && EL(x).periodo === per), ans = cum.length;
    if (ans < 1 || ans > 4) return null;
    const soloClase = lista.filter(x => clase(x) === cl).length, soloPer = lista.filter(x => EL(x).periodo === per).length;
    return K.num(R, {
      q: 'De los elementos ' + lista.map(sym).join(', ') + ', ¿cuántos son ' + (cl === 'metal' ? 'metales' : 'no metales') + ' Y están en el período ' + per + '?',
      kind: 'pasos', ans, u: '', d: 0, f: dec, dis: [D(soloClase, null), D(soloPer, MISPOS), D(ans + 1), D(ans - 1 || 6), D(soloClase + soloPer)], key: key('cuenta2', cl, per, lista.slice().sort().join(',')), especies: lista,
      sol: { qsol: true, datos: lista.map(x => '\\ce{' + x + '}: ' + 'p=' + EL(x).periodo + ',\\ \\text{' + clase(x) + '}'), piden: 'Los que cumplen las dos condiciones.', idea: 'Se revisa cada elemento con las dos condiciones a la vez; solo cuentan los que cumplen ambas.',
        pasos: [pt('Cumplen las dos: ' + cum.map(x => '$\\ce{' + x + '}$').join(', ') + '.')], res: 'n = ' + ans, verif: 'Solo la clase: ' + soloClase + '; solo el período: ' + soloPer + '; ambas: ' + ans + ' ✓' }
    });
  }));

  const CATS = ['Li^+', 'Na^+', 'K^+', 'Mg^2+', 'Ca^2+', 'Ba^2+', 'Al^3+', 'Zn^2+'], ANS = ['F^-', 'Cl^-', 'Br^-', 'I^-', 'O^2-', 'S^2-', 'N^3-', 'P^3-'];
  const elDeIon = ion => Object.keys(ION).find(k => ION[k] === ion);
  let PARES = null;
  const pares = () => { if (PARES) return PARES; PARES = []; CATS.forEach(c => ANS.forEach(a => { try { PARES.push({ c, a, id: Q.nom.cruce(c, a).id }); } catch (e) { /* no está en el catálogo */ } })); return PARES; };
  Q03.push(P(3, 'grafica', 'Fórmula de un compuesto a partir de la tabla', 'mc-tabla', R => {
    const pr = pick(R, pares()), orden = R.int(0, 1), eC = elDeIon(pr.c), eA = elDeIon(pr.a);
    const marcas = orden ? { [eC]: 'Y', [eA]: 'X' } : { [eC]: 'X', [eA]: 'Y' };
    const otros = pares().filter(x => x.id !== pr.id);
    const cand = baraja(R, otros.filter(x => x.c === pr.c || x.a === pr.a)).slice(0, 4).concat(baraja(R, otros).slice(0, 3));
    const wr = cand.map(x => ({ t: ce(x.id), mis: 'e-carga-al-armar' }));
    const cr = Q.nom.cruce(pr.c, pr.a);
    return K.rep(R, {
      q: 'Los elementos marcados X e Y, un metal y un no metal, forman un compuesto iónico. ¿Cuál es la fórmula del compuesto?', ok: ce(pr.id), wr,
      fig: { kind: 'tablaPeriodica', vacia: true, marcas, bloques: true },
      key: key('xy', pr.id, orden), especies: [pr.id, eC, eA],
      sol: solC('Se identifica cada elemento en la tabla, se escribe su ion según su grupo y se igualan las cargas con el cruce.', ['El metal es $' + Q.ce(eC) + '$ (grupo ' + EL(eC).grupo + ') y forma $' + Q.ce(pr.c) + '$; el no metal es $' + Q.ce(eA) + '$ (grupo ' + EL(eA).grupo + ') y forma $' + Q.ce(pr.a) + '$.'].concat(cr.pasos.slice(1)), Q.ce(pr.id), 'Neutralidad: la suma de las cargas del compuesto es cero ✓')
    });
  }));

  Q03.push(P(3, 'concepto', 'Propiedades del elemento y zona de la tabla', 'mc-tabla', R => {
    const D3 = [
      ['Fe', 'metal', 'es gris, brilla, conduce la electricidad y es atraído por un imán'], ['Cu', 'metal', 'es rojizo, brilla, conduce muy bien la electricidad y se estira en hilos'],
      ['Al', 'metal', 'es ligero, brillante, conduce la electricidad y se puede laminar'], ['Ag', 'metal', 'brilla mucho y es el mejor conductor de la electricidad'],
      ['Pb', 'metal', 'es gris, muy denso, blando y maleable'], ['Hg', 'metal', 'es un líquido brillante que conduce la electricidad'],
      ['S', 'no metal', 'es un sólido amarillo, quebradizo, que no conduce la electricidad'], ['Br', 'no metal', 'es un líquido rojizo, volátil, que no conduce la electricidad'],
      ['I', 'no metal', 'es un sólido oscuro, quebradizo y que no conduce la electricidad'], ['Cl', 'no metal', 'es un gas verdoso que no conduce la electricidad'],
      ['N', 'no metal', 'es un gas incoloro que no conduce la electricidad'], ['P', 'no metal', 'es un sólido que no conduce la electricidad y se enciende con facilidad'],
      ['Si', 'metaloide', 'brilla como un metal, pero es quebradizo y conduce la electricidad solo un poco'], ['As', 'metaloide', 'es un sólido gris con brillo, quebradizo, que conduce poco la electricidad'],
      ['Ge', 'metaloide', 'es un sólido gris brillante, quebradizo y semiconductor'], ['B', 'metaloide', 'es un sólido oscuro, duro y quebradizo que conduce poco la electricidad']
    ];
    const [el, cl, desc] = pick(R, D3), estilo = R.int(0, 2);
    const Z = ['A la izquierda y en el centro de la tabla (metales)', 'Arriba a la derecha de la tabla (no metales)', 'En la «escalera» que separa a los metales de los no metales (metaloides)', 'En el grupo 18, el último de la derecha (gases nobles)', 'En las filas de los lantánidos, debajo de la tabla'];
    const iOk = { metal: 0, 'no metal': 1, metaloide: 2 }[cl];
    const wr = Z.map((t, i) => ({ t, mis: (iOk === 0 && i === 1) || (iOk === 1 && i === 0) ? 'n0-zona-invertida' : (iOk === 2 && i === 0) || (iOk === 0 && i === 2) ? 'n0-metaloide-metal' : null })).filter((x, i) => i !== iOk);
    const q = ['Se estudia ' + (el === 'Ag' ? 'la ' : 'el ') + nombre(el) + '. Una muestra ' + desc + '. ¿En qué zona de la tabla periódica se ubica este elemento?', 'Una muestra de ' + nombre(el) + ' ' + desc + '. ¿Qué zona de la tabla ocupa el elemento?', 'Un elemento que ' + desc.replace(/^es /, 'es ') + ' es ' + (el === 'Ag' ? 'la ' : 'el ') + nombre(el) + '. ¿En qué zona de la tabla periódica está?'][estilo];
    return K.tt(R, {
      q, ok: Z[iOk], wr,
      why: { ok: { metal: 'Brilla, conduce la electricidad y se deforma sin romperse: son propiedades de los metales.', 'no metal': 'No brilla como un metal ni conduce la electricidad: son propiedades de los no metales.', metaloide: 'Mezcla propiedades de metales y de no metales: es un metaloide, de la escalera.' }[cl],
        wr: [{ t: 'Todo elemento sólido es un metal.', mis: null }, { t: 'Los metales están a la derecha de la tabla.', mis: 'n0-zona-invertida' }, { t: 'Los metaloides se consideran metales sin excepción.', mis: 'n0-metaloide-metal' }, { t: 'Si un elemento brilla, es un no metal.', mis: null }] },
      key: key('zonaP', el, estilo), especies: [el],
      sol: solC('Las propiedades que se ven (brillo, conducción, fragilidad) indican la clase de elemento y, con ella, su zona en la tabla.', ['El ' + nombre(el) + ' $\\ce{' + el + '}$ ' + desc + ': es ' + ({ metal: 'un metal.', 'no metal': 'un no metal.', metaloide: 'un metaloide.' }[cl])], txt(Z[iOk].split(' (')[0]), 'El $\\ce{' + el + '}$ está en el ' + posTxt(el) + ' ✓')
    });
  }));

  Q03.push(P(3, 'pasos', 'Identificar un elemento con tres pistas', 'mc-tabla', R => {
    const els = catEls(), objetivo = pick(R, Object.keys(ION).concat(['Fe', 'Cu', 'Si', 'C', 'Cr', 'Mn', 'Ni', 'Co', 'Sn', 'Pb', 'Hg', 'Au'])), e = EL(objetivo);
    const pistas = [{ k: 'clase', t: 'es ' + { metal: 'un metal', 'no metal': 'un no metal', metaloide: 'un metaloide' }[e.clase], f: x => EL(x).clase === e.clase }, { k: 'per', t: 'está en el período ' + e.periodo, f: x => EL(x).periodo === e.periodo }, { k: 'grp', t: 'está en el grupo ' + e.grupo, f: x => EL(x).grupo === e.grupo }];
    if (ION[objetivo]) pistas.push({ k: 'ion', t: 'forma el ion monoatómico ' + ce(ION[objetivo]), f: x => ION[x] === ION[objetivo] });
    const sel = toma(R, pistas, 3);
    const cumple = x => sel.every(p => p.f(x));
    if (els.filter(cumple).length !== 1) return null;
    const cercanos = els.filter(x => x !== objetivo && sel.filter(p => p.f(x)).length === 2);
    const resto = baraja(R, els.filter(x => x !== objetivo && !cercanos.includes(x) && !EL(x).familia && EL(x).clase !== 'metaloide'));
    const wr = baraja(R, cercanos).slice(0, 3).map(x => ({ t: etq(x), mis: MISPOS })).concat(resto.slice(0, 3).map(x => ({ t: etq(x), mis: null })));
    const o = Q.optsTxt(etq(objetivo), wr, 5);
    if (!o) return null;
    return { q: 'Un elemento de la tabla periódica cumple estas tres pistas: ' + sel.map((p, i) => (i + 1) + ') ' + p.t).join('; ') + '. ¿De qué elemento se trata?',
      o, kind: 'pasos', key: key('pistas', objetivo, sel.map(p => p.k).sort().join('')), especies: [objetivo],
      sol: { qsol: true, datos: sel.map(p => '\\text{' + p.k + '}').map((x, i) => '\\text{pista ' + (i + 1) + '}'), piden: 'El elemento que cumple las tres pistas.', idea: 'Cada pista descarta elementos: se cruzan hasta que queda uno solo.',
        pasos: sel.map((p, i) => pt('Pista ' + (i + 1) + ': ' + p.t.replace(/\$/g, '$') + '.')).concat([pt('Solo cumple las tres el ' + nombre(objetivo) + ', que está en el ' + posTxt(objetivo) + '.')]), res: '\\ce{' + objetivo + '}\\ (\\text{' + nombre(objetivo) + '})', verif: 'Los elementos vecinos cumplen solo dos pistas ✓' } };
  }));

  Q03.push(P(3, 'concepto', 'Estado de oxidación y carga del ion', 'mc-tabla', R => {
    const casos = [['Na', 'NaCl'], ['K', 'KCl'], ['Mg', 'MgO'], ['Ca', 'CaCl2'], ['Al', 'Al2O3'], ['Li', 'Li2O'], ['Ba', 'BaCl2'], ['Zn', 'ZnCl2'], ['Cl', 'NaCl'], ['O', 'MgO'], ['Br', 'KBr'], ['S', 'Na2S'], ['F', 'CaF2'], ['N', 'Mg3N2'], ['P', 'Ca3P2'], ['I', 'KI']];
    const [el, cmp] = pick(R, casos), v = Q.ox(cmp)[el], estilo = R.int(0, 2);
    const wr = [{ t: '$' + sg(-v) + '$', mis: 'n0-carga-signo' }, { t: '$' + sg(v > 0 ? v + 1 : v - 1) + '$', mis: null }, { t: '$0$', mis: null }, { t: '$' + sg(v > 0 ? v - 1 || 4 : v + 1 || -4) + '$', mis: null }, { t: '$' + sg(v > 0 ? v + 2 : v - 2) + '$', mis: null }];
    const q = ['¿Cuál es el estado de oxidación del ' + nombre(el) + ' en ' + ce(cmp) + '?', 'En el compuesto ' + ce(cmp) + ', ¿qué estado de oxidación tiene el ' + nombre(el) + ' ' + sym(el) + '?', 'El elemento ' + nombre(el) + ' ' + sym(el) + ' forma parte de ' + ce(cmp) + '. ¿Qué número de oxidación tiene en él? (El signo va antes del número.)'][estilo];
    return K.tt(R, {
      q, ok: '$' + sg(v) + '$', wr,
      why: { ok: 'El número de oxidación se escribe con el signo antes ($' + sg(v) + '$) y coincide en valor con la carga del ion ($' + cargaTxt(v) + '$): los metales dan positivo y los no metales, negativo.',
        wr: [{ t: 'Es el número de átomos del elemento que hay en la fórmula.', mis: null }, { t: 'La carga del ion y el número de oxidación se escriben igual, sin ninguna diferencia.', mis: 'm-carga-vs-oxidacion' }, { t: 'Es siempre el número del grupo, para cualquier elemento.', mis: 'n0-ion-grupo' }, { t: 'Los metales siempre tienen número de oxidación negativo.', mis: 'n0-carga-signo' }] },
      key: key('oxc', el, cmp, estilo), especies: [cmp, el], verif: { f: 'ox', args: [cmp], res: { [el]: v } },
      sol: solC('En un compuesto neutro la suma de los números de oxidación es cero; el grupo del elemento indica su valor típico.', ['En $' + Q.ce(cmp) + '$, el $' + Q.ce(el) + '$ es del grupo ' + EL(el).grupo + ' y su estado de oxidación es $' + sg(v) + '$.'], sg(v), 'Se escribe $' + sg(v) + '$ (número de oxidación) y la carga del ion, $' + cargaTxt(v) + '$ (se escribe distinto) ✓')
    });
  }));

  C.qu03 = {
    objetivo: [
      'Ubicar los elementos comunes en la tabla periódica vacía: período (fila) y grupo (columna).',
      'Distinguir metales, no metales y metaloides, y reconocer las familias (alcalinos, alcalinotérreos, halógenos y gases nobles).',
      'Predecir sin tabla el estado de oxidación y el ion más comunes de los elementos de los grupos representativos.'
    ],
    teoria: K.teo({
      intro: '<p>La tabla periódica ordena los elementos de modo que la posición dice mucho: si es metal o no metal, con quién se parece y qué ion suele formar. Como la guía de estudio no menciona la tabla, aquí se entrena a <b>ubicar los elementos comunes sin tabla</b> y a deducir su estado de oxidación más común. Cada idea se mira como siempre: lo que se ve (propiedades), lo que pasa con los átomos (electrones) y cómo se escribe (símbolo, grupo, período, ion).</p>',
      ideas: [
        { t: '1. Períodos, grupos y cómo ubicar un elemento',
          macro: 'Los elementos se ordenan en 7 filas (períodos) y 18 columnas (grupos). Los elementos de una misma columna se comportan parecido: $\\ce{Li}$, $\\ce{Na}$ y $\\ce{K}$ son metales blandos que reaccionan con el agua.',
          submicro: 'Los átomos de un mismo grupo tienen el mismo número de electrones en su capa más externa (electrones de valencia), y por eso reaccionan de forma parecida. El período indica cuántas capas de electrones tiene el átomo. (Los detalles se estudian en 1.4 y 2.1.)',
          simbolico: 'Un elemento se ubica con dos números: período y grupo. $\\ce{Na}$: período 3, grupo 1. $\\ce{Cl}$: período 3, grupo 17. $\\ce{Fe}$: período 4, grupo 8. Los grupos también se escriben con letras: IA, IIA, … VIIA, VIIIA y IB … VIIIB.',
          fig: { kind: 'tablaPeriodica', vacia: true, marcas: { Na: 'X' }, bloques: true } },
        { t: '2. Metales, no metales y metaloides',
          macro: 'Los metales brillan, conducen la electricidad y el calor, y se deforman sin romperse ($\\ce{Fe}$, $\\ce{Cu}$, $\\ce{Al}$). Los no metales no brillan, no conducen y son gases o sólidos frágiles ($\\ce{S}$, $\\ce{Cl}$, $\\ce{N}$). Los metaloides están en medio: brillan pero son frágiles y conducen poco ($\\ce{Si}$).',
          submicro: 'Los átomos de los metales ceden electrones con facilidad y forman cationes. Los átomos de los no metales tienden a ganar o compartir electrones y forman aniones o moléculas.',
          simbolico: 'Zonas de la tabla: los METALES ocupan la izquierda y el centro; los NO METALES, la esquina superior derecha; los METALOIDES ($\\ce{B}$, $\\ce{Si}$, $\\ce{Ge}$, $\\ce{As}$) forman la escalera entre ambos. Excepción conocida: el $\\ce{H}$ está en el grupo 1, pero es un NO METAL (un gas formado por moléculas $\\ce{H2}$).' },
        { t: '3. Familias de elementos',
          macro: 'Los alcalinos ($\\ce{Li}$, $\\ce{Na}$, $\\ce{K}$) son metales blandos muy reactivos; los alcalinotérreos ($\\ce{Mg}$, $\\ce{Ca}$, $\\ce{Ba}$) son metales algo más duros; los halógenos ($\\ce{F}$, $\\ce{Cl}$, $\\ce{Br}$, $\\ce{I}$) son no metales muy reactivos; los gases nobles ($\\ce{He}$, $\\ce{Ne}$, $\\ce{Ar}$) casi no reaccionan.',
          submicro: 'Los gases nobles son gases formados por átomos sueltos, sin enlazarse: cada átomo ya tiene completa su capa externa. Los halógenos forman moléculas de dos átomos, como $\\ce{Cl2}$.',
          simbolico: 'Grupo 1 (sin $\\ce{H}$): alcalinos. Grupo 2: alcalinotérreos. Grupo 17: halógenos. Grupo 18: gases nobles. Grupos 3 a 12: metales de transición ($\\ce{Fe}$, $\\ce{Cu}$, $\\ce{Zn}$, $\\ce{Ag}$, $\\ce{Au}$, $\\ce{Hg}$…).',
          fig: { kind: 'tablaPeriodica', resaltar: ['Li', 'Na', 'K'], bloques: false } },
        { t: '4. Cómo recordar la tabla sin verla',
          macro: 'En el examen puede no haber tabla. Una estrategia práctica es memorizar los 18 primeros elementos por filas y unos pocos más de uso frecuente.',
          submicro: 'Cada fila empieza con un metal alcalino y termina con un gas noble: período 2, $\\ce{Li}$ a $\\ce{Ne}$ (8 elementos); período 3, $\\ce{Na}$ a $\\ce{Ar}$ (8 elementos).',
          simbolico: 'Período 1: $\\ce{H}$ (grupo 1), $\\ce{He}$ (18). Período 2: $\\ce{Li}$ 1, $\\ce{Be}$ 2, $\\ce{B}$ 13, $\\ce{C}$ 14, $\\ce{N}$ 15, $\\ce{O}$ 16, $\\ce{F}$ 17, $\\ce{Ne}$ 18. Período 3: $\\ce{Na}$ 1, $\\ce{Mg}$ 2, $\\ce{Al}$ 13, $\\ce{Si}$ 14, $\\ce{P}$ 15, $\\ce{S}$ 16, $\\ce{Cl}$ 17, $\\ce{Ar}$ 18. Período 4: $\\ce{K}$ 1, $\\ce{Ca}$ 2, luego los de transición $\\ce{Cr}$ 6, $\\ce{Mn}$ 7, $\\ce{Fe}$ 8, $\\ce{Co}$ 9, $\\ce{Ni}$ 10, $\\ce{Cu}$ 11, $\\ce{Zn}$ 12 y, al final, $\\ce{Br}$ 17. Más abajo: $\\ce{Ag}$ (5, grupo 11), $\\ce{Sn}$ (5, grupo 14), $\\ce{I}$ (5, grupo 17), $\\ce{Ba}$ (6, grupo 2), $\\ce{Au}$ (6, grupo 11), $\\ce{Hg}$ (6, grupo 12), $\\ce{Pb}$ (6, grupo 14).' },
        { t: '5. Estado de oxidación e ion más comunes según el grupo',
          macro: 'El sodio forma sales como $\\ce{NaCl}$ y el calcio, $\\ce{CaO}$: cada elemento participa en sus compuestos con una «capacidad de combinación» característica que depende de su grupo.',
          submicro: 'Para parecerse al gas noble más cercano, los metales pierden electrones (grupo 1: 1; grupo 2: 2; grupo 13: 3) y los no metales ganan (grupo 17: 1; grupo 16: 2; grupo 15: 3). Así se forman los iones $\\ce{Na^+}$, $\\ce{Mg^2+}$, $\\ce{Al^3+}$, $\\ce{Cl^-}$, $\\ce{O^2-}$, $\\ce{N^3-}$.',
          simbolico: 'Estado de oxidación (signo ANTES del número): grupo 1, $+1$; grupo 2, $+2$; $\\ce{Al}$, $+3$; grupo 17, $-1$; grupo 16, $-2$; grupo 15, $-3$. Carga del ion (número ANTES del signo): $1+$, $2+$, $3+$, $1-$, $2-$, $3-$. Los metales de transición pueden tener varios: $\\ce{Fe}$ ($+2$ y $+3$), $\\ce{Cu}$ ($+1$ y $+2$); $\\ce{Zn}$ ($+2$) y $\\ce{Ag}$ ($+1$) solo uno. Ejemplo: en $\\ce{MgO}$, el $\\ce{Mg}$ tiene estado de oxidación $+2$ y el $\\ce{O}$, $-2$.' }
      ],
      regla: '<p><b>Mapa de memoria.</b> Metales: izquierda y centro. No metales: arriba a la derecha (y el $\\ce{H}$). Metaloides: $\\ce{B}$, $\\ce{Si}$, $\\ce{Ge}$, $\\ce{As}$. Familias: grupo 1 alcalinos, 2 alcalinotérreos, 17 halógenos, 18 gases nobles. Iones: grupo 1 → $1+$; 2 → $2+$; $\\ce{Al}$ → $3+$; 17 → $1-$; 16 → $2-$; 15 → $3-$.</p>',
      si: ['Cuando se pide ubicar un elemento común o decidir si es metal o no metal.', 'Cuando hay que predecir el ion o el estado de oxidación de un elemento de los grupos 1, 2, 13, 15, 16 o 17.'],
      no: ['No uses el número de grupo como estado de oxidación para los no metales: el grupo 17 forma $-1$, no $+17$.', 'No esperes un único estado de oxidación en los metales de transición (el $\\ce{Fe}$ tiene $+2$ y $+3$).'],
      porque: '<p>Las columnas se parecen porque los átomos de un mismo grupo tienen igual número de electrones de valencia. Perder o ganar electrones hasta tener la capa externa completa (como un gas noble) explica por qué el grupo determina el ion: los del grupo 1 pierden 1, los del grupo 17 ganan 1.</p>',
      convenciones: ['Los grupos se numeran del 1 al 18 (también se muestran con letras IA a VIIIA y IB a VIIIB).', 'El estado de oxidación se escribe con el signo antes del número ($+2$); la carga de un ion con el número antes del signo ($2+$).', 'El hidrógeno se considera un no metal. El examen entrena SIN tabla periódica (el interruptor «tabla periódica disponible en el examen» está apagado por defecto).']
    }),
    ej: [[0, 2], [3, 5], [11, 5]],
    errores: [
      'Confundir fila con columna: el período es la fila y el grupo es la columna.',
      'Pensar que los elementos de una misma fila se parecen entre sí; los que se parecen son los de una misma columna (grupo).',
      'Creer que el hidrógeno es un metal alcalino solo porque está en el grupo 1: es un no metal.',
      'Ubicar los metales a la derecha y los no metales a la izquierda de la tabla.',
      'Confundir las familias: alcalinos (grupo 1), alcalinotérreos (grupo 2), halógenos (17) y gases nobles (18).',
      'Dar el signo contrario al estado de oxidación: los metales son positivos y los no metales (frente a metales) son negativos.',
      'Usar el número del grupo como carga del ion: el grupo 17 forma $1-$, no $17+$.',
      'Confundir el estado de oxidación ($+2$, signo antes) con la carga del ion ($2+$, número antes).',
      'Suponer que los metales de transición tienen un solo estado de oxidación.'
    ],
    preguntas: Q03
  };
})();
