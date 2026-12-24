/* Rumbo · Física para el examen de admisión de la EPN.
 * El temario (subtemas, prerrequisitos, umbrales, formato del examen) está en temario-fis.js.
 * Aquí va el contenido: clase tipo pizarra, ejemplos resueltos, errores comunes y PLANTILLAS de
 * ejercicios. Cada plantilla genera ejercicios nuevos con valores, contexto, incógnita y representación
 * distintos; la respuesta y las opciones se calculan con código. Los distractores salen de errores
 * reales (no convertir km/h, seno por coseno, signo de g, sumar vectores como números, masa por peso,
 * olvidar el cuadrado) y de las concepciones erróneas del catálogo MIS.
 * Estilo: preguntas conceptuales al modo de Hewitt (Física conceptual, 12.ª ed.) y problemas numéricos
 * al modo de Serway y Vuille (Fundamentos de física, 10.ª ed.). Todos los enunciados son ORIGINALES.
 * Sin calculadora: números manejables, sen 37° = 0,6 y cos 37° = 0,8. Sin derivadas ni integrales.
 * Requiere, antes en index.html: katex.min.js, temario-fis.js y fis-motor.js.
 */
(function () {
  'use strict';
  const L = window.RFIS, T = window.RUMBO_TEMARIO_FIS;
  if (!L || !T) { console.error('Rumbo: data-fis.js necesita fis-motor.js y temario-fis.js antes en index.html.'); return; }
  const NOPT = (T.examen && T.examen.opciones) || 4;
  const n = L.n;

  // ---------- Ayudas para escribir ejercicios ----------
  // Decimales para mostrar al menos 2 cifras significativas (6 → 6,0; 38,4 → 38,4; 0,45 → 0,45).
  function dd(v) {
    const a = Math.abs(v); if (!a) return 0;
    let ex = 0; while (ex < 3 && Math.abs(Math.round(a * Math.pow(10, ex)) - a * Math.pow(10, ex)) > 1e-7) ex++;
    return Math.max(ex, Math.min(3, Math.max(0, 1 - Math.floor(Math.log10(a)))));
  }
  // Unidades apiladas para el desarrollo (m/s → fracción m sobre s). En el enunciado van en línea con exponentes.
  const UF = { 'm/s': ['m', 's'], 'm/s^2': ['m', 's^2'], 'km/h': ['km', 'h'], 'N/m': ['N', 'm'], 'rad/s': ['rad', 's'], 'kg\\cdot m/s': ['kg\\cdot m', 's'], 'kg/s': ['kg', 's'], 'N/kg': ['N', 'kg'], 'J/s': ['J', 's'] };
  const su = un => (UF[un] ? `\\uf{${UF[un][0]}}{${UF[un][1]}}` : un ? `\\un{${un}}` : '');
  const D = (v, un, d) => n(v, d == null ? dd(v) : d) + su(un);                                  // desarrollo
  const Ui = (v, un, d) => n(v, d == null ? dd(v) : d) + (un ? `\\un{${un}}` : '');                // enunciado (sin $)
  const U = (v, un, d) => '$' + Ui(v, un, d) + '$';                                               // enunciado
  const G = g => (g === 9.8 ? '9{,}8' : '10');
  const shuf = (R, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R.int(0, i); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  // Opciones numéricas: la correcta + distractores con su error (se ordenan de menor a mayor en la app).
  function NUM(ans, un, dis, o) {
    o = o || {};
    const d = o.d != null ? o.d : dd(ans);
    const extra = o.noExtra ? [] : [{ v: ans * 2 }, { v: ans / 2 }, { v: ans * 10, mis: 'prefijo' }, { v: ans / 10, mis: 'prefijo' }];
    const opts = L.opts(ans, dis.concat(extra), un, d, o.f, NOPT);
    return opts ? { o: opts, sort: true, num: { v: ans, u: un || '', d, open: !o.f } } : null;
  }
  // Opciones de texto: la correcta + NOPT−1 distractores elegidos al azar de la lista.
  function CON(R, ok, wr) {
    const w = shuf(R, wr).slice(0, NOPT - 1).map(x => (typeof x === 'string' ? { t: x } : x));
    return w.length === NOPT - 1 ? { o: [{ t: ok }].concat(w) } : null;
  }
  const X = (base, extra) => (base ? Object.assign(extra, base) : null);
  // Pregunta conceptual a partir de variantes (cada una con su enunciado, figura y explicación).
  const CV = variants => R => { const v0 = R.pick(variants); const v = typeof v0 === 'function' ? v0(R) : v0; return v && X(CON(R, v.ok, v.wr), { q: v.q, fig: v.fig, sol: v.s, h: v.h, kind: v.kind, key: v.k }); };
  // Clase tipo pizarra: idea, ley, cuándo usarla y cuándo NO, unidades.
  const BOARD = o => `<div class="board"><h4>La idea</h4>${o.idea}<div class="law">${o.ley}</div>
    <div class="when"><div><b>Cuándo usarla</b>${o.si}</div><div><b>Cuándo NO</b>${o.no}</div></div>
    <h4>Unidades</h4>${o.unid}${o.extra || ''}</div>`;

  // ---------- Concepciones erróneas (se detectan por la opción elegida y la certeza) ----------
  const MIS = {
    'fuerza-mov': { t: 'Hace falta una fuerza para mantener el movimiento', exp: 'Primera ley: si la fuerza neta es cero, un cuerpo que se mueve sigue en línea recta con velocidad constante. Una fuerza no mantiene la velocidad: la cambia (acelera, frena o desvía). Si en la vida diaria hay que seguir empujando, es para compensar el rozamiento.' },
    'impetu': { t: 'El objeto lleva una fuerza guardada que se gasta', exp: 'Cuando la mano suelta un objeto, deja de empujarlo. El objeto conserva su velocidad (inercia), no una fuerza. Sobre él solo actúan el peso y lo que lo toca en ese momento.' },
    'pesado-cae': { t: 'Lo más pesado cae más rápido', exp: 'Sin aire, todo cae con la misma aceleración g: el más pesado recibe más fuerza, pero también tiene más masa, y a = mg/m = g. En el aire, la diferencia la produce la resistencia del aire, que depende de la forma y del área.' },
    'a0-cima': { t: 'En el punto más alto la aceleración es cero', exp: 'En el punto más alto la velocidad vertical es cero por un instante, pero el peso sigue actuando: la aceleración es g hacia abajo en todo momento. Si fuera cero, el objeto se quedaría flotando allí.' },
    'v0-a0': { t: 'Si la velocidad es cero, la aceleración también', exp: 'La aceleración mide cómo cambia la velocidad, no cuánto vale. Un cuerpo puede estar quieto un instante y cambiar su velocidad justo en ese momento, como una pelota en el punto más alto o un auto que da la vuelta.' },
    'choque-grande': { t: 'En un choque, el cuerpo más grande hace más fuerza', exp: 'Tercera ley: las fuerzas entre dos cuerpos que chocan son iguales en magnitud y opuestas, sin importar su tamaño. Lo que cambia es el efecto: el de menor masa recibe la mayor aceleración (a = F/m).' },
    'centrifuga': { t: 'Existe una fuerza centrífuga que empuja hacia afuera', exp: 'Visto desde el suelo, nada empuja hacia afuera. El cuerpo tiende a seguir en línea recta (inercia) y hace falta una fuerza hacia el centro (centrípeta) para curvar su camino. Si esa fuerza desaparece, sale por la tangente, no hacia afuera.' },
    'normal-mg': { t: 'La normal siempre es igual al peso', exp: 'La normal es la fuerza que hace una superficie para no ser atravesada, y vale lo que haga falta. Solo es igual a mg en un piso horizontal, sin otras fuerzas verticales y sin aceleración vertical. En un plano inclinado vale mg cos θ; si alguien empuja hacia abajo o el ascensor acelera, cambia.' },
    'masa-peso': { t: 'Masa y peso son lo mismo', exp: 'La masa (kg) mide la inercia y no cambia de un lugar a otro. El peso es una fuerza (N): W = mg, y depende de la gravedad del lugar. En la Luna tu masa es la misma y tu peso es unas seis veces menor.' },
    'orbita-sin-g': { t: 'En órbita no hay gravedad', exp: 'A 400 km de altura la gravedad todavía es cerca del 90 % de la de la superficie. Los astronautas flotan porque ellos y la nave caen juntos alrededor de la Tierra: la gravedad es justamente la fuerza centrípeta que los mantiene en órbita.' },
    'graf-altura': { t: 'Leer la altura de la gráfica en vez de la pendiente', exp: 'En una gráfica x–t la velocidad es la pendiente (cuánto cambia x por cada segundo), no la altura del punto. En una v–t, la aceleración es la pendiente y el desplazamiento es el área bajo la curva.' },
    'graf-trayect': { t: 'Creer que la gráfica es el dibujo del camino', exp: 'Una gráfica x–t o v–t no es una foto de la trayectoria: el eje horizontal es el tiempo. Una línea que sube en una x–t significa que la posición aumenta con el tiempo, no que el móvil suba una cuesta.' },
    'vec-suma': { t: 'Sumar vectores como si fueran números', exp: 'Los vectores se suman con su dirección. Solo si apuntan en el mismo sentido sus magnitudes se suman directo. Si son perpendiculares, la resultante sale con Pitágoras; en general, se suman componentes. La resultante de A y B siempre está entre |A − B| y A + B.' },
    'accion-mismo-cuerpo': { t: 'Acción y reacción se anulan entre sí', exp: 'La acción y la reacción actúan sobre cuerpos distintos, así que nunca se anulan entre sí. Para saber si un cuerpo acelera, suma solo las fuerzas que actúan sobre ese cuerpo.' },
    'indep-mov': { t: 'El movimiento horizontal cambia la caída', exp: 'El movimiento horizontal y el vertical son independientes: la gravedad solo actúa en vertical. Un objeto lanzado horizontalmente tarda lo mismo en caer que uno soltado desde la misma altura.' },
    'fuerza-prop-v': { t: 'Más rapidez exige más fuerza', exp: 'La fuerza neta no fija la rapidez: fija cuánto cambia. Con la misma fuerza neta, la rapidez sigue creciendo segundo a segundo.' },
    'obstaculo-no-fuerza': { t: 'Una mesa o una pared no hacen fuerza', exp: 'La mesa se hunde un poquito, como un resorte duro, y empuja hacia arriba. Si no empujara, el libro caería.' },
    'rapidez-cte-sin-a': { t: 'Con rapidez constante no hay aceleración', exp: 'La velocidad tiene dirección. Si gira, cambia, aunque la rapidez sea la misma. Ese cambio es la aceleración centrípeta, que apunta al centro.' },
    'cima-v0': { t: 'En la cima de un tiro parabólico la velocidad es cero', exp: 'En la cima solo es cero la parte vertical de la velocidad. La horizontal no cambia en todo el vuelo. Si toda la velocidad fuera cero, el balón caería recto desde la cima.' },
    'dist-despl': { t: 'Distancia y desplazamiento son lo mismo', exp: 'La distancia suma todo el camino. El desplazamiento solo mira dónde empezaste y dónde terminaste. Si das una vuelta completa, el desplazamiento es cero.' },
    'roz-contra-mov': { t: 'El rozamiento siempre apunta hacia atrás', exp: 'El rozamiento se opone a que las superficies resbalen entre sí. Al caminar, tu pie quiere resbalar hacia atrás, y el piso te empuja hacia adelante.' },
    'terminal-quieto': { t: 'En velocidad terminal el cuerpo ya no baja', exp: 'Lo que vale cero es la aceleración, no la velocidad. El cuerpo sigue bajando, siempre con la misma rapidez.' },
    'trabajo-esfuerzo': { t: 'Si me canso, hago trabajo', exp: 'En física hay trabajo si la fuerza tiene una parte en la dirección en que se mueve el cuerpo. Sostener una mochila cansa, pero el trabajo sobre ella es cero.' },
    'camino-importa': { t: 'El trabajo del peso depende del camino', exp: 'Solo cuenta cuánto sube o baja. Por la rampa haces menos fuerza, pero avanzas más metros: sin rozamiento, el producto es el mismo.' },
    'rebote-igual': { t: 'Rebotar y quedarse pegado dan el mismo impulso', exp: 'Al rebotar hay que frenar la pelota y además devolverla. Por eso el cambio de momento es mayor que si se queda pegada.' },
    'ec-en-choque': { t: 'En todo choque se conserva la energía cinética', exp: 'En un choque se conserva el momento total si no hay fuerza externa neta. La energía cinética solo se conserva si el choque es elástico.' },
    'energia-gasta': { t: 'La energía se gasta y desaparece', exp: 'La energía no desaparece: cambia de forma. Lo que se agota es la forma que podemos aprovechar, y casi siempre termina en calor.' }
  };
  // Errores de procedimiento (no son concepciones erróneas, pero también se explican y llevan a una microlección).
  const ERR = {
    'kmh': { t: 'No convertir km/h a m/s', micro: 'kmh' }, 'unidad': { t: 'No convertir unidades (cm, g, min)', micro: 'kmh' },
    'cos-sen': { t: 'Cambiar seno por coseno', micro: 'trig' }, 'componentes': { t: 'Usar la fuerza completa en lugar de su componente', micro: 'componentes' },
    'signo-g': { t: 'Signo de g o de la aceleración', micro: 'signos' }, 'signo-v': { t: 'Olvidar que la velocidad cambió de sentido', micro: 'signos' }, 'signo': { t: 'Error de signo', micro: 'signos' },
    'cuadrado': { t: 'Olvidar el cuadrado o la raíz', micro: 'cuadrado' }, 'mitad': { t: 'Olvidar el factor ½ o el 2', micro: 'despeje' }, 'despeje': { t: 'Despeje al revés', micro: 'despeje' },
    'prefijo': { t: 'Error con prefijos o potencias de 10', micro: 'sci' }, 'cifras': { t: 'Cifras significativas', micro: 'sci' },
    'area-pend': { t: 'Confundir pendiente con área', micro: 'pendiente-area' }, 'tension-peso': { t: 'Creer que la tensión siempre es igual al peso colgado', micro: 'dcl' },
    'h-r': { t: 'Usar la altura en lugar de la distancia al centro', micro: 'radio-orbita' }, 'fs-max': { t: 'Creer que el rozamiento estático siempre vale μs·N', micro: 'dcl' },
    'masa-total': { t: 'Usar una sola masa cuando se mueve todo el conjunto', micro: 'dcl' }, 'impulso': { t: 'Creer que el airbag reduce el cambio de momento', micro: 'pendiente-area' },
    'energia': { t: 'Ecuación de energía incompleta', micro: 'energia' }, 'trig-angulo': { t: 'Confundir el ángulo con su complemento', micro: 'trig' },
    'dcl': { t: 'Olvidar una fuerza o no usar la fuerza neta', micro: 'dcl' }
  };
  // Microlecciones: lo justo del prerrequisito exacto cuando fallas dos veces seguidas el mismo tipo de ejercicio.
  const MICRO = {
    kmh: { t: 'Convertir unidades: km/h a m/s y otras', tema: 'f04', html: 'Para pasar de km/h a m/s divide entre 3,6, porque $1\\uf{km}{h} = \\dfrac{1000\\un{m}}{3600\\un{s}} = \\dfrac{1}{3{,}6}\\uf{m}{s}$. Ejemplo: $72\\uf{km}{h} \\div 3{,}6 = 20\\uf{m}{s}$. De m/s a km/h se multiplica por 3,6. Otras: $1\\un{min} = 60\\un{s}$, $1\\un{g} = 0{,}001\\un{kg}$, $1\\un{cm} = 0{,}01\\un{m}$. Convierte TODO al SI antes de reemplazar.' },
    trig: { t: 'Seno o coseno', tema: 'f05', html: 'En un triángulo rectángulo: cateto opuesto $=$ hipotenusa $\\cdot \\sen\\theta$ y cateto adyacente $=$ hipotenusa $\\cdot \\cos\\theta$. Si el ángulo se mide desde la horizontal, la componente horizontal usa coseno. Valores sin calculadora: $\\sen 37^{\\circ} = \\cos 53^{\\circ} = 0{,}6$; $\\cos 37^{\\circ} = \\sen 53^{\\circ} = 0{,}8$; $\\sen 30^{\\circ} = \\cos 60^{\\circ} = 0{,}5$.' },
    despeje: { t: 'Despejar sin equivocarse', tema: 'f01', html: 'Haz la misma operación en los dos lados, empezando por lo que está más afuera. $v = v_0 + a\\,t \;\\Rightarrow\; v - v_0 = a\\,t \;\\Rightarrow\; t = \\dfrac{v - v_0}{a}$. Lo que multiplica pasa a dividir; lo que suma pasa a restar. Si hay un $\\tfrac12$, multiplica los dos lados por 2.' },
    cuadrado: { t: 'Cuadrados y raíces', tema: 'f01', html: 'Si la incógnita está al cuadrado, despeja primero el cuadrado y al final saca la raíz: $\\tfrac12 m v^2 = E \\Rightarrow v^2 = \\dfrac{2E}{m} \\Rightarrow v = \\sqrt{\\dfrac{2E}{m}}$. Comprueba: si v se duplica, v² se cuadruplica.' },
    signos: { t: 'Convención de signos', tema: 'f14', html: 'Elige un sentido positivo y escríbelo. Todo lo que apunta al otro lado lleva signo menos. Con «hacia arriba positivo», $g$ entra como $-10\\uf{m}{s^2}$ aunque el objeto suba. Si un auto frena, su aceleración es negativa respecto al movimiento. Si algo rebota, su velocidad cambia de signo.' },
    componentes: { t: 'Componentes de una fuerza inclinada', tema: 'f12', html: 'Reemplaza la fuerza inclinada por sus componentes: $F_x = F\\cos\\theta$ y $F_y = F\\sen\\theta$ (ángulo medido desde la horizontal). Solo la componente en la dirección del movimiento acelera al cuerpo; la otra cambia la normal.' },
    'pendiente-area': { t: 'Pendiente y área de una gráfica', tema: 'f06', html: 'Pendiente $= \\dfrac{\\Delta y}{\\Delta t}$: cuánto cambia y por cada segundo. Área: la superficie entre la curva y el eje del tiempo (rectángulos y triángulos). En x–t, pendiente = velocidad. En v–t, pendiente = aceleración y área = desplazamiento. En F–t, área = impulso.' },
    dcl: { t: 'Diagrama de cuerpo libre', tema: 'f21', html: 'Dibuja solo el cuerpo y solo las fuerzas que actúan SOBRE él: el peso (siempre) y una fuerza por cada cosa que lo toca (normal, rozamiento, tensión, empuje). Nunca dibujes una «fuerza del movimiento» ni una «fuerza centrífuga». Después suma por ejes: $\\sum F_x = m\\,a_x$ y $\\sum F_y = m\\,a_y$.' },
    sci: { t: 'Potencias de 10 y prefijos', tema: 'f03', html: 'Al multiplicar se multiplican los números y se SUMAN los exponentes; al dividir se RESTAN. Prefijos: G $= 10^{9}$, M $= 10^{6}$, k $= 10^{3}$, c $= 10^{-2}$, m $= 10^{-3}$, $\\mu = 10^{-6}$, n $= 10^{-9}$. Ejemplo: $25\\un{\\mu s} = 25 \\times 10^{-6}\\un{s} = 2{,}5 \\times 10^{-5}\\un{s}$.' },
    'radio-orbita': { t: 'Distancia al centro en gravitación', tema: 'f22', html: 'En la ley de gravitación, $r$ es la distancia entre los CENTROS. Para un satélite a una altura $h$: $r = R_T + h$. Si $h = R_T$, entonces $r = 2R_T$ y la gravedad allí es $\\tfrac14$ de la de la superficie.' },
    energia: { t: 'Plantear la conservación de la energía', tema: 'f34', html: 'Elige un nivel de referencia (h = 0). Escribe la energía mecánica al inicio y al final: $E_c + E_p$ (y $E_e$ si hay resorte). Sin rozamiento: $E_{m,i} = E_{m,f}$. Con rozamiento: $W_{nc} = E_{m,f} - E_{m,i}$, y el trabajo del rozamiento es negativo.' },
    vectores: { t: 'Sumar vectores', tema: 'f12', html: 'Los vectores se suman con su dirección. Con fuerzas de 3 N y 4 N: en la misma dirección suman 7 N; en direcciones contrarias dan 1 N; si son perpendiculares, Pitágoras da 5 N. En otro ángulo, separa cada uno en x e y, suma las x, suma las y, y al final usa Pitágoras. La resultante siempre queda entre la resta y la suma.' },
    'peso-masa': { t: 'Masa y peso no son lo mismo', tema: 'f22', html: 'La masa se mide en kg y es la misma en todas partes. El peso es la fuerza con que el planeta te atrae: $W = m\\,g$, en newtons. Con 60 kg: en la Tierra pesas $60\\cdot 10 = 600\\un{N}$; en la Luna ($g = 1{,}6\\uf{m}{s^2}$), $60\\cdot 1{,}6 = 96\\un{N}$. Si te piden la masa en otro lugar, no calcules nada: no cambia.' },
    momento: { t: 'Conservar el momento en un choque', tema: 'f26', html: 'Elige un sentido positivo. Escribe el momento de cada cuerpo, $p = m\\,v$, con su signo. El total antes es igual al total después. Si quedan pegados, se mueven juntos: divide el momento total entre la suma de las masas. Ejemplo: 2 kg a 6 m/s contra 1 kg quieto. El momento es $2\\cdot 6 = 12$, y $12 \\div 3 = 4\\uf{m}{s}$.' }
  };
  const C = {};   // contenido por subtema

  // =====================================================================================
  // NIVEL 0 · Herramientas
  // =====================================================================================
  // ---------- 0.1 Despeje ----------
  const DESP1 = [
    { f: 'v = \\dfrac{d}{t}', x: 't', ok: 't = \\dfrac{d}{v}', wr: [{ t: '$t = d\\,v$', mis: 'despeje' }, { t: '$t = \\dfrac{v}{d}$', mis: 'despeje' }, { t: '$t = d - v$', mis: 'despeje' }], p: ['v\\,t = d', 't = \\dfrac{d}{v}'] },
    { f: 'F = m\\,a', x: 'm', ok: 'm = \\dfrac{F}{a}', wr: [{ t: '$m = F\\,a$', mis: 'despeje' }, { t: '$m = \\dfrac{a}{F}$', mis: 'despeje' }, { t: '$m = F - a$', mis: 'despeje' }], p: ['\\dfrac{F}{a} = m'] },
    { f: 'v = v_0 + a\\,t', x: 'a', ok: 'a = \\dfrac{v - v_0}{t}', wr: [{ t: '$a = \\dfrac{v + v_0}{t}$', mis: 'despeje' }, { t: '$a = \\dfrac{v}{t} - v_0$', mis: 'despeje' }, { t: '$a = (v - v_0)\\,t$', mis: 'despeje' }], p: ['v - v_0 = a\\,t', 'a = \\dfrac{v - v_0}{t}'] },
    { f: 'p = m\\,v', x: 'v', ok: 'v = \\dfrac{p}{m}', wr: [{ t: '$v = p\\,m$', mis: 'despeje' }, { t: '$v = \\dfrac{m}{p}$', mis: 'despeje' }, { t: '$v = p - m$', mis: 'despeje' }], p: ['\\dfrac{p}{m} = v'] },
    { f: 'P = \\dfrac{W}{t}', x: 't', ok: 't = \\dfrac{W}{P}', wr: [{ t: '$t = W\\,P$', mis: 'despeje' }, { t: '$t = \\dfrac{P}{W}$', mis: 'despeje' }, { t: '$t = W - P$', mis: 'despeje' }], p: ['P\\,t = W', 't = \\dfrac{W}{P}'] },
    { f: 'E_p = m\\,g\\,h', x: 'h', ok: 'h = \\dfrac{E_p}{m\\,g}', wr: [{ t: '$h = E_p\\,m\\,g$', mis: 'despeje' }, { t: '$h = \\dfrac{m\\,g}{E_p}$', mis: 'despeje' }, { t: '$h = \\dfrac{E_p}{m} - g$', mis: 'despeje' }], p: ['\\dfrac{E_p}{m\\,g} = h'] },
    { f: 'x = x_0 + v\\,t', x: 't', ok: 't = \\dfrac{x - x_0}{v}', wr: [{ t: '$t = \\dfrac{x + x_0}{v}$', mis: 'despeje' }, { t: '$t = \\dfrac{x}{v} - x_0$', mis: 'despeje' }, { t: '$t = (x - x_0)\\,v$', mis: 'despeje' }], p: ['x - x_0 = v\\,t', 't = \\dfrac{x - x_0}{v}'] },
    { f: 'W = F\\,d\\cos\\theta', x: 'd', ok: 'd = \\dfrac{W}{F\\cos\\theta}', wr: [{ t: '$d = W\\,F\\cos\\theta$', mis: 'despeje' }, { t: '$d = \\dfrac{F\\cos\\theta}{W}$', mis: 'despeje' }, { t: '$d = \\dfrac{W\\cos\\theta}{F}$', mis: 'despeje' }], p: ['\\dfrac{W}{F\\cos\\theta} = d'] },
    { f: 'F\\,\\Delta t = m\\,\\Delta v', x: '\\Delta t', ok: '\\Delta t = \\dfrac{m\\,\\Delta v}{F}', wr: [{ t: '$\\Delta t = F\\,m\\,\\Delta v$', mis: 'despeje' }, { t: '$\\Delta t = \\dfrac{F}{m\\,\\Delta v}$', mis: 'despeje' }, { t: '$\\Delta t = m\\,\\Delta v - F$', mis: 'despeje' }], p: ['\\Delta t = \\dfrac{m\\,\\Delta v}{F}'] }
  ];
  const DESP2 = [
    { f: 'E_c = \\tfrac{1}{2}m\\,v^2', x: 'v', ok: 'v = \\sqrt{\\dfrac{2E_c}{m}}', wr: [{ t: '$v = \\dfrac{2E_c}{m}$', mis: 'cuadrado' }, { t: '$v = \\sqrt{\\dfrac{E_c}{2m}}$', mis: 'mitad' }, { t: '$v = \\sqrt{\\dfrac{E_c}{m}}$', mis: 'mitad' }, { t: '$v = \\dfrac{\\sqrt{2E_c}}{m}$', mis: 'cuadrado' }], p: ['2E_c = m\\,v^2', 'v^2 = \\dfrac{2E_c}{m}', 'v = \\sqrt{\\dfrac{2E_c}{m}}'] },
    { f: 'a_c = \\dfrac{v^2}{r}', x: 'v', ok: 'v = \\sqrt{a_c\\,r}', wr: [{ t: '$v = a_c\\,r$', mis: 'cuadrado' }, { t: '$v = \\sqrt{\\dfrac{a_c}{r}}$', mis: 'despeje' }, { t: '$v = \\dfrac{\\sqrt{a_c}}{r}$', mis: 'despeje' }, { t: '$v = \\sqrt{a_c} + r$', mis: 'despeje' }], p: ['a_c\\,r = v^2', 'v = \\sqrt{a_c\\,r}'] },
    { f: 'a_c = \\dfrac{v^2}{r}', x: 'r', ok: 'r = \\dfrac{v^2}{a_c}', wr: [{ t: '$r = a_c\\,v^2$', mis: 'despeje' }, { t: '$r = \\dfrac{a_c}{v^2}$', mis: 'despeje' }, { t: '$r = \\dfrac{v}{a_c}$', mis: 'cuadrado' }, { t: '$r = \\sqrt{\\dfrac{v}{a_c}}$', mis: 'cuadrado' }], p: ['a_c\\,r = v^2', 'r = \\dfrac{v^2}{a_c}'] },
    { f: 'v^2 = v_0^2 + 2a\\,d', x: 'd', ok: 'd = \\dfrac{v^2 - v_0^2}{2a}', wr: [{ t: '$d = \\dfrac{v^2 + v_0^2}{2a}$', mis: 'signo' }, { t: '$d = \\dfrac{v^2 - v_0^2}{a}$', mis: 'mitad' }, { t: '$d = \\dfrac{(v - v_0)^2}{2a}$', mis: 'cuadrado' }, { t: '$d = \\dfrac{v - v_0}{2a}$', mis: 'cuadrado' }], p: ['v^2 - v_0^2 = 2a\\,d', 'd = \\dfrac{v^2 - v_0^2}{2a}'] },
    { f: 'h = \\tfrac{1}{2}g\\,t^2', x: 't', ok: 't = \\sqrt{\\dfrac{2h}{g}}', wr: [{ t: '$t = \\dfrac{2h}{g}$', mis: 'cuadrado' }, { t: '$t = \\sqrt{\\dfrac{h}{2g}}$', mis: 'mitad' }, { t: '$t = \\sqrt{2h\\,g}$', mis: 'despeje' }, { t: '$t = \\sqrt{\\dfrac{g}{2h}}$', mis: 'despeje' }], p: ['2h = g\\,t^2', 't^2 = \\dfrac{2h}{g}', 't = \\sqrt{\\dfrac{2h}{g}}'] },
    { f: 'F = G\\,\\dfrac{m_1 m_2}{r^2}', x: 'r', ok: 'r = \\sqrt{\\dfrac{G\\,m_1 m_2}{F}}', wr: [{ t: '$r = \\dfrac{G\\,m_1 m_2}{F}$', mis: 'cuadrado' }, { t: '$r = \\sqrt{\\dfrac{F}{G\\,m_1 m_2}}$', mis: 'despeje' }, { t: '$r = \\dfrac{\\sqrt{G\\,m_1 m_2}}{F}$', mis: 'cuadrado' }, { t: '$r = \\sqrt{G\\,m_1 m_2\\,F}$', mis: 'despeje' }], p: ['F\\,r^2 = G\\,m_1 m_2', 'r^2 = \\dfrac{G\\,m_1 m_2}{F}', 'r = \\sqrt{\\dfrac{G\\,m_1 m_2}{F}}'] },
    { f: 'E_e = \\tfrac{1}{2}k\\,x^2', x: 'x', ok: 'x = \\sqrt{\\dfrac{2E_e}{k}}', wr: [{ t: '$x = \\dfrac{2E_e}{k}$', mis: 'cuadrado' }, { t: '$x = \\sqrt{\\dfrac{E_e}{2k}}$', mis: 'mitad' }, { t: '$x = \\sqrt{2E_e\\,k}$', mis: 'despeje' }, { t: '$x = \\sqrt{\\dfrac{k}{2E_e}}$', mis: 'despeje' }], p: ['2E_e = k\\,x^2', 'x^2 = \\dfrac{2E_e}{k}', 'x = \\sqrt{\\dfrac{2E_e}{k}}'] },
    { f: 'v = \\sqrt{2g\\,h}', x: 'h', ok: 'h = \\dfrac{v^2}{2g}', wr: [{ t: '$h = \\dfrac{v}{2g}$', mis: 'cuadrado' }, { t: '$h = \\dfrac{v^2}{g}$', mis: 'mitad' }, { t: '$h = 2g\\,v^2$', mis: 'despeje' }, { t: '$h = \\dfrac{2g}{v^2}$', mis: 'despeje' }], p: ['v^2 = 2g\\,h', 'h = \\dfrac{v^2}{2g}'] }
  ];
  const despSym = (R, F, d) => X(CON(R, '$' + F.ok + '$', F.wr.map(w => (typeof w === 'string' ? '$' + w + '$' : w))), {
    q: `Despeja $${F.x}$ de la fórmula $${F.f}$.`,
    sol: { principio: 'Haz la misma operación en los dos lados hasta dejar sola la incógnita' + (d > 1 ? '; el cuadrado se quita al final con una raíz.' : '.'), pasos: [[F.f], F.p], res: F.ok, verif: 'Reemplaza tu despeje en la fórmula original: debe quedar una identidad.' },
    h: ['Mira qué operaciones «rodean» a la incógnita.', d > 1 ? 'Despeja primero el cuadrado y saca raíz al final.' : 'Lo que multiplica pasa a dividir y lo que suma pasa a restar.', 'Primer paso: $' + F.p[0] + '$'], key: F.f + F.x
  });
  C.f01 = {
    objetivo: ['Despejar cualquier variable de una fórmula de física', 'Despejar cuando la incógnita está al cuadrado o dentro de una raíz', 'Reemplazar datos con sus unidades después de despejar'],
    teoria: BOARD({
      idea: '<p>En física casi todo problema termina en «despeja y reemplaza». Una fórmula es una balanza: si haces algo a un lado, haz lo mismo al otro. Despeja SIEMPRE con letras y reemplaza los números al final: así se ven los errores y se pueden revisar las unidades.</p>',
      ley: 'Lo que multiplica pasa a dividir. Lo que suma pasa a restar. Un cuadrado se quita con raíz (al final).$$v = v_0 + a\\,t \;\\Rightarrow\; v - v_0 = a\\,t \;\\Rightarrow\; t = \\dfrac{v - v_0}{a}$$',
      si: '<p>Siempre que la incógnita no esté sola. Primero lo que está más «afuera» (sumas), después lo que está más «adentro» (productos, potencias).</p>',
      no: '<p>No reemplaces números a la mitad del despeje si la fórmula es larga: es más fácil equivocarse. No «pases» un término sumando como si multiplicara.</p>',
      unid: '<p>Al reemplazar, escribe cada número con su unidad. Si la unidad final no es la de la incógnita, hay un error en el despeje.</p>'
    }),
    ej: [[1, 7], [3, 11], [2, 5]],
    errores: ['Pasar a dividir algo que estaba sumando: de $v = v_0 + at$ no sale $t = v/(v_0 a)$.', 'Olvidar sacar la raíz al final cuando la incógnita estaba al cuadrado.', 'Perder el $\\tfrac12$: si hay $\\tfrac12$, multiplica los dos lados por 2.', 'Despejar al revés: $t = v/d$ en vez de $t = d/v$. Revisa con las unidades.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Despeje lineal', micro: 'despeje', gen: R => despSym(R, R.pick(DESP1), 1) },
      { d: 2, kind: 'problema', tipo: 'Despeje con cuadrados y raíces', micro: 'cuadrado', gen: R => despSym(R, R.pick(DESP2), 2) },
      { d: 2, kind: 'problema', tipo: 'Despejar y reemplazar', micro: 'cuadrado', gen: R => {
        const k = R.int(0, 2);
        if (k === 0) {
          const m = R.pick([2, 4, 8]), v = R.int(2, 10), E = m * v * v / 2;
          return X(NUM(v, 'm/s', [{ v: v * v, mis: 'cuadrado' }, { v: Math.sqrt(E / m), mis: 'mitad' }, { v: E / m, mis: 'cuadrado' }, { v: 2 * E / m * 2, mis: 'despeje' }]), {
            q: `Con $E_c = \\tfrac{1}{2}m\\,v^2$: un objeto de ${U(m, 'kg')} tiene una energía cinética de ${U(E, 'J')}. ¿Cuál es su rapidez?`,
            sol: { datos: ['m = ' + D(m, 'kg'), 'E_c = ' + D(E, 'J')], incog: 'v', principio: 'Despeja v y reemplaza al final.', pasos: [['E_c = \\tfrac{1}{2}m\\,v^2'], ['v = \\sqrt{\\dfrac{2E_c}{m}}'], ['v &= \\sqrt{\\dfrac{2\\cdot ' + D(E, 'J') + '}{' + D(m, 'kg') + '}} = \\sqrt{' + n(v * v) + '\\uf{m^2}{s^2}}']], res: 'v = ' + D(v, 'm/s'), verif: `$\\tfrac12\\cdot ${n(m)}\\cdot ${n(v)}^2 = ${n(E)}$ ✓; J/kg = m²/s², y su raíz da m/s.` } });
        }
        if (k === 1) {
          const t = R.int(1, 5), h = 5 * t * t;
          return X(NUM(t, 's', [{ v: 2 * h / 10, mis: 'cuadrado' }, { v: Math.sqrt(h / 20), mis: 'mitad' }, { v: Math.sqrt(2 * h * 10), mis: 'despeje' }]), {
            q: `Con $h = \\tfrac{1}{2}g\\,t^2$: una piedra cae ${U(h, 'm')} desde el reposo. ¿Cuánto tarda?`, g: 10,
            sol: { datos: ['h = ' + D(h, 'm'), 'g = ' + D(10, 'm/s^2')], incog: 't', principio: 'Despeja t (está al cuadrado) y reemplaza al final.', pasos: [['h = \\tfrac{1}{2}g\\,t^2'], ['t = \\sqrt{\\dfrac{2h}{g}}'], ['t = \\sqrt{\\dfrac{2\\cdot ' + D(h, 'm') + '}{' + D(10, 'm/s^2') + '}} = \\sqrt{' + n(t * t) + '\\un{s^2}}']], res: 't = ' + D(t, 's'), verif: `$\\tfrac12 \\cdot 10 \\cdot ${t}^2 = ${h}$ ✓` } });
        }
        const r = R.pick([2, 4, 5, 8, 10]), v = R.pick([2, 4, 6, 10]), ac = v * v / r;
        if (!Number.isInteger(ac * 4)) return null;
        return X(NUM(v, 'm/s', [{ v: ac * r * 1, mis: 'cuadrado' }, { v: Math.sqrt(ac / r), mis: 'despeje' }, { v: ac / r, mis: 'despeje' }]), {
          q: `Con $a_c = \\dfrac{v^2}{r}$: en una curva de radio ${U(r, 'm')} la aceleración centrípeta es ${U(ac, 'm/s^2')}. ¿Cuál es la rapidez?`,
          sol: { datos: ['r = ' + D(r, 'm'), 'a_c = ' + D(ac, 'm/s^2')], incog: 'v', principio: 'Despeja v y reemplaza al final.', pasos: [['a_c = \\dfrac{v^2}{r}'], ['v = \\sqrt{a_c\\,r}'], ['v = \\sqrt{' + D(ac, 'm/s^2') + '\\cdot ' + D(r, 'm') + '} = \\sqrt{' + n(v * v) + '\\uf{m^2}{s^2}}']], res: 'v = ' + D(v, 'm/s'), verif: `$${n(v)}^2 / ${n(r)} = ${n(ac)}$ ✓` } });
      } },
      { d: 3, kind: 'pasos', tipo: 'Despeje en dos pasos', micro: 'cuadrado', gen: R => {
        const v0 = R.pick([0, 2, 4, 6, 10]), v = v0 + R.pick([2, 4, 6, 10]), d = R.pick([5, 8, 10, 16, 20, 25, 40, 50]), a = (v * v - v0 * v0) / (2 * d);
        if (!Number.isInteger(a * 4) || a > 8) return null;
        const who = a <= 1.5 ? 'Un tren del Metro de Quito' : a <= 2.5 && v <= 12 ? 'Un ciclista' : R.pick(['Un auto', 'Una moto']);
        return X(NUM(a, 'm/s^2', [{ v: (v - v0) * (v - v0) / (2 * d), mis: 'cuadrado' }, { v: (v * v - v0 * v0) / d, mis: 'mitad' }, { v: (v * v + v0 * v0) / (2 * d), mis: 'signo' }, { v: (v - v0) / (2 * d), mis: 'cuadrado' }]), {
          q: `${who} pasa de ${U(v0, 'm/s')} a ${U(v, 'm/s')} en ${U(d, 'm')} con aceleración constante. Usa $v^2 = v_0^2 + 2a\\,d$ para hallar la aceleración.`,
          sol: { datos: ['v_0 = ' + D(v0, 'm/s'), 'v = ' + D(v, 'm/s'), 'd = ' + D(d, 'm')], incog: 'a', principio: 'Despeja a: primero pasa $v_0^2$ restando y después divide para $2d$.', pasos: [['v^2 = v_0^2 + 2a\\,d'], ['v^2 - v_0^2 = 2a\\,d', 'a = \\dfrac{v^2 - v_0^2}{2d}'], ['a = \\dfrac{(' + D(v, 'm/s') + ')^2 - (' + D(v0, 'm/s') + ')^2}{2\\cdot ' + D(d, 'm') + '} = \\dfrac{' + n(v * v - v0 * v0) + '}{' + n(2 * d) + '}\\uf{m}{s^2}']], res: 'a = ' + D(a, 'm/s^2'), verif: `$${n(v0)}^2 + 2\\cdot ${n(a)}\\cdot ${n(d)} = ${n(v * v)} = ${n(v)}^2$ ✓` } });
      } },
      { d: 1, kind: 'problema', tipo: 'Despejar y reemplazar (lineal)', micro: 'despeje', gen: R => {
        const k = R.int(0, 2);
        if (k === 0) { const a = R.int(2, 6), m = R.int(2, 9), F = m * a; return X(NUM(a, 'm/s^2', [{ v: F * m, mis: 'despeje' }, { v: m / F, mis: 'despeje' }, { v: F - m, mis: 'despeje' }]), { q: `Con $F = m\\,a$: una fuerza neta de ${U(F, 'N')} actúa sobre ${U(m, 'kg')}. ¿Cuál es la aceleración?`, sol: { datos: ['F = ' + D(F, 'N'), 'm = ' + D(m, 'kg')], incog: 'a', principio: 'Despeja a dividiendo para m.', pasos: [['F = m\\,a'], ['a = \\dfrac{F}{m}'], ['a = \\dfrac{' + D(F, 'N') + '}{' + D(m, 'kg') + '}']], res: 'a = ' + D(a, 'm/s^2'), verif: 'N/kg = (kg·m/s²)/kg = m/s² ✓' } }); }
        if (k === 1) { const v = R.pick([5, 10, 15, 20, 25]), t = R.int(2, 12), d = v * t; return X(NUM(t, 's', [{ v: d * v, mis: 'despeje' }, { v: v / d, mis: 'despeje' }, { v: d - v, mis: 'despeje' }]), { q: `Con $v = \\dfrac{d}{t}$: un bus recorre ${U(d, 'm')} a ${U(v, 'm/s')} constantes. ¿Cuánto tarda?`, sol: { datos: ['d = ' + D(d, 'm'), 'v = ' + D(v, 'm/s')], incog: 't', principio: 'Despeja t: pasa t a multiplicar y v a dividir.', pasos: [['v = \\dfrac{d}{t}'], ['t = \\dfrac{d}{v}'], ['t = \\dfrac{' + D(d, 'm') + '}{' + D(v, 'm/s') + '}']], res: 't = ' + D(t, 's'), verif: `$${n(v)}\\cdot ${n(t)} = ${n(d)}$ ✓` } }); }
        const P = R.pick([50, 100, 200, 250, 500]), t = R.int(2, 10), W = P * t;
        return X(NUM(t, 's', [{ v: W * P, mis: 'despeje' }, { v: P / W, mis: 'despeje' }, { v: W - P, mis: 'despeje' }]), { q: `Con $P = \\dfrac{W}{t}$: un motor de ${U(P, 'W')} realiza un trabajo de ${U(W, 'J')}. ¿Cuánto tiempo le toma?`, sol: { datos: ['P = ' + D(P, 'W'), 'W = ' + D(W, 'J')], incog: 't', principio: 'Despeja t.', pasos: [['P = \\dfrac{W}{t}'], ['t = \\dfrac{W}{P}'], ['t = \\dfrac{' + D(W, 'J') + '}{' + D(P, 'W') + '}']], res: 't = ' + D(t, 's'), verif: 'J/W = J/(J/s) = s ✓' } });
      } }
    ]
  };

  // ---------- 0.2 Proporcionalidad ----------
  const KTXT = { 2: 'se duplica', 3: 'se triplica', 4: 'se cuadruplica', 0.5: 'se reduce a la mitad' };
  const factTxt = f => (f === 1 ? 'No cambia.' : f > 1 ? `Se multiplica por ${L.t(f)}.` : `Se divide entre ${L.t(1 / f)}.`);
  const PROP = {
    dir: [['la aceleración', 'la fuerza neta', 'Con la misma masa, $F = m\\,a$'], ['el tiempo', 'la distancia recorrida', 'A velocidad constante, $d = v\\,t$'], ['la masa', 'el peso', 'En el mismo lugar, $W = m\\,g$'], ['la velocidad', 'el momento lineal', 'Con la misma masa, $p = m\\,v$']],
    inv: [['la masa', 'la aceleración', 'Con la misma fuerza neta, $a = \\dfrac{F}{m}$'], ['la rapidez', 'el tiempo de viaje', 'Para la misma distancia, $t = \\dfrac{d}{v}$'], ['el tiempo', 'la potencia', 'Para el mismo trabajo, $P = \\dfrac{W}{t}$'], ['el tiempo del choque', 'la fuerza promedio', 'Para el mismo cambio de momento, $F = \\dfrac{\\Delta p}{\\Delta t}$']],
    cua: [['la rapidez', 'la energía cinética', '$E_c = \\tfrac12 m\\,v^2$', 2], ['la rapidez inicial', 'la altura máxima', '$h_{máx} = \\dfrac{v_0^2}{2g}$', 2], ['la rapidez', 'la distancia de frenado', '$d = \\dfrac{v^2}{2\\mu g}$', 2], ['la compresión del resorte', 'la energía elástica', '$E_e = \\tfrac12 k\\,x^2$', 2], ['la distancia entre los centros', 'la fuerza de gravedad', '$F = G\\dfrac{m_1 m_2}{r^2}$', -2]]
  };
  function propItem(R, type) {
    const c = R.pick(PROP[type]), k = R.pick([2, 3, 4, 0.5]), p = type === 'dir' ? 1 : type === 'inv' ? -1 : c[3];
    const f = Math.pow(k, p), cand = [Math.pow(k, 1), Math.pow(k, -1), Math.pow(k, 2), Math.pow(k, -2), 1].filter(x => Math.abs(x - f) > 1e-9);
    const mk = x => ({ t: factTxt(x), mis: Math.abs(Math.abs(Math.log(x)) - Math.abs(Math.log(f))) < 1e-9 ? 'despeje' : 'cuadrado' });
    return X(CON(R, factTxt(f), cand.map(mk)), {
      q: `${c[2]}. Si ${c[0]} ${KTXT[k]} y lo demás no cambia, ¿qué pasa con ${c[1]}?`,
      sol: `Es una relación ${type === 'dir' ? 'directa' : type === 'inv' ? 'inversa' : p === 2 ? 'cuadrática' : 'de cuadrado inverso'}: ${c[1]} ∝ ${p === 1 ? '' : p === -1 ? '1/' : p === 2 ? '(…)² de ' : '1/(…)² de '}${c[0]}. Factor: $${p === 1 ? L.n(k) : p === -1 ? '\\dfrac{1}{' + L.n(k) + '}' : p === 2 ? L.n(k) + '^2' : '\\dfrac{1}{' + L.n(k) + '^2}'} = ${f < 1 ? '\\dfrac{1}{' + L.n(1 / f) + '}' : L.n(f)}$.`,
      h: ['Mira si la variable está arriba o abajo en la fórmula, y si está al cuadrado.', 'Reemplaza la variable por (k · variable) y simplifica.', 'El factor es $k$, $1/k$, $k^2$ o $1/k^2$.'], key: type + c[1] + k
    });
  }
  C.f02 = {
    objetivo: ['Reconocer relaciones directas, inversas y cuadráticas en una fórmula', 'Predecir cuánto cambia una magnitud sin calcular todo de nuevo', 'Reconocer la relación en una gráfica o una tabla'],
    teoria: BOARD({
      idea: '<p>Muchas preguntas de la EPN no piden un número, sino «¿qué pasa si…?». Para responder rápido, mira cómo aparece la variable en la fórmula.</p>',
      ley: 'Directa: $y = k\\,x$ (x se duplica → y se duplica). Inversa: $y = \\dfrac{k}{x}$ (x se duplica → y se reduce a la mitad). Cuadrática: $y = k\\,x^2$ (x se duplica → y se cuadruplica). Cuadrado inverso: $y = \\dfrac{k}{x^2}$ (x se duplica → y se divide entre 4).',
      si: '<p>Cuando cambia una sola variable y las demás quedan fijas. Si cambian dos, multiplica los dos factores.</p>',
      no: '<p>«Lineal» no siempre es «directa»: $y = 2x + 3$ es una recta, pero si x se duplica, y no se duplica (no pasa por el origen).</p>',
      unid: '<p>Los factores no tienen unidades: comparas una magnitud consigo misma.</p>',
      extra: '<h4>Cómo se ven</h4><p>Directa: recta por el origen. Inversa: curva que baja y nunca toca los ejes. Cuadrática: parábola que sube cada vez más rápido.</p>'
    }),
    ej: [[2, 3], [3, 8], [4, 2]],
    errores: ['Creer que si v se duplica la energía cinética se duplica (se cuadruplica).', 'Confundir «lineal» con «directamente proporcional».', 'En el cuadrado inverso, olvidar elevar al cuadrado: si r se triplica, F se divide entre 9.'],
    preguntas: [
      { d: 1, kind: 'concepto', tipo: 'Proporcionalidad directa', micro: 'despeje', gen: R => propItem(R, 'dir') },
      { d: 2, kind: 'concepto', tipo: 'Proporcionalidad inversa', micro: 'despeje', gen: R => propItem(R, 'inv') },
      { d: 2, kind: 'concepto', tipo: 'Proporcionalidad cuadrática', micro: 'cuadrado', gen: R => propItem(R, 'cua') },
      { d: 3, kind: 'pasos', tipo: 'Dos cambios a la vez', micro: 'cuadrado', gen: R => {
        const g = R.int(0, 1), a = R.pick([2, 3]), b = R.pick([2, 3]);
        const fr = (p, q) => { const gg = (x, y) => (y ? gg(y, x % y) : x), k = gg(p, q); p /= k; q /= k; return q === 1 ? `$${p}\\,${g ? 'F' : 'a_c'}$` : `$\\tfrac{${p}}{${q}}\\,${g ? 'F' : 'a_c'}$`; };
        const ok = g ? fr(a, b * b) : fr(a * a, b), wr = g ? [fr(a, b), fr(a * b * b, 1), fr(a * a, b * b), fr(b * b, a)] : [fr(a, b), fr(a * a * b, 1), fr(a * a, b * b), fr(b, a * a)];
        return X(CON(R, ok, wr.filter(w => w !== ok).map(t => ({ t, mis: 'cuadrado' }))), {
          q: g ? `Dos cuerpos se atraen con una fuerza $F$ ($F = G\\,\\dfrac{m_1 m_2}{r^2}$). Si $m_1$ se multiplica por ${a} y la distancia entre sus centros se multiplica por ${b}, ¿cuál es la nueva fuerza?`
            : `Un auto toma una curva con aceleración centrípeta $a_c$ ($a_c = \\dfrac{v^2}{r}$). Si su rapidez se multiplica por ${a} y el radio de la curva se multiplica por ${b}, ¿cuál es la nueva aceleración centrípeta?`,
          sol: g ? `$F' = G\\,\\dfrac{(${a}m_1)\\,m_2}{(${b}r)^2} = \\dfrac{${a}}{${b * b}}\\,F$. La masa entra directa y la distancia entra al cuadrado, abajo.` : `$a_c' = \\dfrac{(${a}v)^2}{${b}r} = \\dfrac{${a * a}}{${b}}\\,a_c$. La rapidez entra al cuadrado y el radio entra abajo.`,
          h: ['Escribe la fórmula con los valores nuevos: cada variable multiplicada por su factor.', 'Saca los factores numéricos fuera de la fracción.', 'Recuerda elevar al cuadrado el factor de la variable que está al cuadrado.'], key: 'c' + g + a + b
        });
      } },
      { d: 2, kind: 'grafica', tipo: 'Reconocer la relación en una gráfica o tabla', micro: 'pendiente-area', gen: R => {
        const type = R.pick(['dir', 'inv', 'cua', 'lin']), k = R.pick([2, 3]);
        const xs = type === 'inv' ? [1, 2, 3, 4, 6] : [0, 1, 2, 3, 4];
        const f = x => (type === 'dir' ? k * x : type === 'inv' ? 12 * k / x : type === 'cua' ? k * x * x / 2 : k * x + 4);
        const pts = xs.map(x => [x, f(x)]), name = { dir: 'Directamente proporcional', inv: 'Inversamente proporcional', cua: 'Proporcional al cuadrado de x', lin: 'Lineal, pero no proporcional' };
        const table = R.int(0, 1) === 1;
        const tab = '$$\\begin{array}{c|ccccc} x & ' + xs.map(x => n(x)).join(' & ') + ' \\\\ \\hline y & ' + pts.map(p => n(p[1])).join(' & ') + '\\end{array}$$';
        return X(CON(R, name[type] + '.', Object.keys(name).filter(t => t !== type).map(t => ({ t: name[t] + '.', mis: type === 'lin' || t === 'lin' ? 'graf-altura' : undefined }))), {
          q: (table ? 'La tabla muestra cómo cambia y con x. ' + tab : 'La gráfica muestra cómo cambia y con x.') + ' ¿Qué relación hay entre y y x?',
          fig: table ? null : { kind: 'graf', pts, xl: 'x', yl: 'y', tmax: xs[xs.length - 1] },
          sol: { dir: 'Recta que pasa por el origen: si x se duplica, y se duplica. $y = ' + k + 'x$.', inv: 'Si x se duplica, y se reduce a la mitad: el producto $x\\,y = ' + 12 * k + '$ es constante. $y = \\dfrac{' + 12 * k + '}{x}$.', cua: 'Si x se duplica, y se cuadruplica: $y = ' + (k === 2 ? '' : '\\tfrac{' + k + '}{2}') + 'x^2$.', lin: 'Es una recta, pero no pasa por el origen (en x = 0, y = 4): si x se duplica, y no se duplica. $y = ' + k + 'x + 4$.' }[type],
          h: ['¿Pasa por el origen? ¿Es recta o curva?', 'Compara: cuando x se duplica, ¿qué hace y?', 'Directa: y/x constante. Inversa: x·y constante. Cuadrática: y/x² constante.'], key: type + k + table
        });
      } },
      { d: 1, kind: 'problema', tipo: 'Calcular con una proporción', micro: 'despeje', gen: R => {
        const type = R.pick(['dir', 'inv', 'cua']), x1 = R.pick([2, 3, 4]), x2 = x1 * R.pick([2, 3]), y1 = R.pick([6, 12, 18, 24, 36]);
        const y2 = type === 'dir' ? y1 * x2 / x1 : type === 'inv' ? y1 * x1 / x2 : y1 * (x2 / x1) * (x2 / x1);
        if (!Number.isInteger(y2 * 4)) return null;
        const tt = { dir: 'directamente proporcional a', inv: 'inversamente proporcional a', cua: 'proporcional al cuadrado de' }[type];
        return X(NUM(y2, '', [{ v: y1 * x2 / x1, mis: 'despeje' }, { v: y1 * x1 / x2, mis: 'despeje' }, { v: y1 * (x2 / x1) * (x2 / x1), mis: 'cuadrado' }, { v: y1 + (x2 - x1), mis: 'despeje' }], { d: dd(y2) > 1 ? dd(y2) : 0 }), {
          q: `La magnitud y es ${tt} x. Cuando $x = ${x1}$, $y = ${y1}$. ¿Cuánto vale y cuando $x = ${x2}$?`,
          sol: { principio: type === 'dir' ? '$\\dfrac{y}{x}$ es constante.' : type === 'inv' ? '$x\\,y$ es constante.' : '$\\dfrac{y}{x^2}$ es constante.', pasos: [[type === 'dir' ? '\\dfrac{y_2}{x_2} = \\dfrac{y_1}{x_1}' : type === 'inv' ? 'x_2\\,y_2 = x_1\\,y_1' : '\\dfrac{y_2}{x_2^2} = \\dfrac{y_1}{x_1^2}'], [type === 'dir' ? 'y_2 = y_1\\,\\dfrac{x_2}{x_1}' : type === 'inv' ? 'y_2 = y_1\\,\\dfrac{x_1}{x_2}' : 'y_2 = y_1\\left(\\dfrac{x_2}{x_1}\\right)^2'], ['y_2 = ' + y1 + '\\cdot ' + (type === 'dir' ? '\\dfrac{' + x2 + '}{' + x1 + '}' : type === 'inv' ? '\\dfrac{' + x1 + '}{' + x2 + '}' : '\\left(\\dfrac{' + x2 + '}{' + x1 + '}\\right)^2')]], res: 'y_2 = ' + n(y2), verif: 'x se multiplicó por ' + x2 / x1 + '; y se ' + (y2 > y1 ? 'multiplicó por ' + L.t(y2 / y1) : 'dividió entre ' + L.t(y1 / y2)) + ', como pide la relación.' },
          key: type + x1 + x2 + y1
        });
      } }
    ]
  };

  // ---------- 0.3 Notación científica, prefijos y cifras significativas ----------
  const PREF = [[3.2, 'km', 'm', 1e3], [450, 'mg', 'g', 1e-3], [25, '\\mu s', 's', 1e-6], [8, 'nm', 'm', 1e-9], [6, 'cm', 'm', 1e-2], [3, 'MW', 'W', 1e6], [2.4, 'GHz', 'Hz', 1e9], [500, 'g', 'kg', 1e-3], [72, 'ms', 's', 1e-3], [1.5, 'GJ', 'J', 1e9], [350, 'nm', 'm', 1e-9], [40, 'kN', 'N', 1e3], [12, '\\mu m', 'm', 1e-6], [0.8, 'Mm', 'm', 1e6]];
  const sigFig = x => { const s = String(x).replace('.', ''); return s.replace(/^0+/, '').length; };
  C.f03 = {
    objetivo: ['Escribir y leer números en notación científica', 'Usar los prefijos G, M, k, c, m, µ y n', 'Operar potencias de 10 sin calculadora', 'Contar cifras significativas y redondear'],
    teoria: BOARD({
      idea: '<p>La física usa números muy grandes (la masa de la Tierra) y muy pequeños (la constante G). La notación científica los escribe como un número entre 1 y 10 por una potencia de 10: $6{,}67 \\times 10^{-11}$.</p>',
      ley: '$a \\times 10^{n}$ con $1 \\le a < 10$. Multiplicar: $(a\\times 10^m)(b\\times 10^n) = ab\\times 10^{m+n}$. Dividir: $\\dfrac{a\\times 10^m}{b\\times 10^n} = \\dfrac{a}{b}\\times 10^{m-n}$.<br>Prefijos: G $=10^{9}$, M $=10^{6}$, k $=10^{3}$, c $=10^{-2}$, m $=10^{-3}$, $\\mu = 10^{-6}$, n $=10^{-9}$.',
      si: '<p>Con números de más de 4 cifras o con muchos ceros después de la coma. Para cambiar de prefijo (por ejemplo km a m) reemplaza el prefijo por su potencia de 10.</p>',
      no: '<p>No escribas «6.67e-11» ni «45 × 10⁻⁶» como respuesta final: el número de adelante debe estar entre 1 y 10.</p>',
      unid: '<p>El prefijo es parte de la unidad: 3 km = 3 × 10³ m. Antes de usar una fórmula, pasa todo a la unidad del SI sin prefijo (salvo el kg).</p>',
      extra: '<h4>Cifras significativas</h4><p>Cuentan todas las cifras desde la primera distinta de cero. Los ceros a la izquierda no cuentan (0,0025 tiene 2); los de la derecha después de la coma sí (2,50 tiene 3). Al multiplicar o dividir, el resultado lleva tantas cifras como el dato con menos cifras.</p>'
    }),
    ej: [[0, 4], [2, 6], [4, 3]],
    errores: ['Cambiar el signo del exponente al pasar de 0,00045 a notación científica (es $10^{-4}$, no $10^{4}$).', 'Multiplicar los exponentes en lugar de sumarlos.', 'Confundir m (mili, $10^{-3}$) con M (mega, $10^{6}$).', 'Contar los ceros a la izquierda como cifras significativas.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Escribir en notación científica', micro: 'sci', gen: R => {
        const a = R.pick([1.2, 2.5, 3.6, 4.5, 6.4, 7.2, 8.1, 9.3]), e = R.pick([-9, -7, -6, -5, -4, -3, 4, 5, 6, 7, 8]), x = a * Math.pow(10, e);
        const shown = e < 0 ? L.n(x, 1 - e) : L.n(Math.round(x)), un = R.pick(['m', 's', 'kg', 'J']);
        const s = (m, k) => `$${L.n(m)} \\times 10^{${k}}\\un{${un}}$`;
        return X(CON(R, s(a, e), [{ t: s(a, -e), mis: 'prefijo' }, { t: s(a, e + 1), mis: 'prefijo' }, { t: s(a, e - 1), mis: 'prefijo' }, { t: s(a * 10, e - 1), mis: 'cifras' }]), {
          q: `¿Cómo se escribe $${shown}\\un{${un}}$ en notación científica?`,
          sol: `Mueve la coma hasta que quede un número entre 1 y 10: $${L.n(a)}$. La moviste ${Math.abs(e)} lugares hacia la ${e < 0 ? 'derecha, así que el exponente es negativo' : 'izquierda, así que el exponente es positivo'}: $${shown}\\un{${un}} = ${L.n(a)} \\times 10^{${e}}\\un{${un}}$. La opción con $${L.n(a * 10)}$ adelante vale lo mismo, pero no es notación científica: el número de adelante debe estar entre 1 y 10.`,
          h: ['El número de adelante debe quedar entre 1 y 10.', 'Cuenta cuántos lugares mueves la coma.', 'Si el número original es menor que 1, el exponente es negativo.'], key: 'sci' + a + e + un
        });
      } },
      { d: 1, kind: 'problema', tipo: 'Prefijos del SI', micro: 'sci', gen: R => {
        const [v, pu, bu, f] = R.pick(PREF), ans = v * f, sg = Math.max(2, sigFig(v));
        const fmt = x => L.sci(x, sg) + '\\un{' + bu + '}';
        return X(NUM(ans, bu, [{ v: v / f, mis: 'prefijo' }, { v: ans * 1000, mis: 'prefijo' }, { v: ans / 1000, mis: 'prefijo' }, { v: ans * 10, mis: 'prefijo' }, { v: ans / 100, mis: 'prefijo' }], { f: fmt, noExtra: true }), {
          q: `Expresa $${Ui(v, pu)}$ en ${bu === 'kg' ? 'kilogramos' : 'la unidad del SI sin prefijo'} ($\\mathrm{${bu}}$), en notación científica.`,
          sol: { principio: 'Reemplaza el prefijo por su potencia de 10 y deja el número entre 1 y 10.', pasos: [[Ui(v, pu) + ' = ' + n(v) + '\\times 10^{' + Math.round(Math.log10(f)) + '}\\un{' + bu + '}']], res: Ui(v, pu) + ' = ' + fmt(ans), verif: 'Un ' + bu + ' es ' + (f > 1 ? 'más pequeño' : 'más grande') + ' que un ' + pu.replace('\\mu ', 'µ') + ', así que el número debe ' + (f > 1 ? 'crecer' : 'achicarse') + '.' },
          h: ['¿Cuánto vale el prefijo como potencia de 10?', 'Multiplica el número por esa potencia.', 'Ajusta para que el número quede entre 1 y 10.'], key: pu + v
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Operar con potencias de 10', micro: 'sci', gen: R => {
        const div = R.int(0, 1), a = R.pick([2, 3, 4]), b = R.pick([2, 3]), m = R.int(-8, 8), k = R.int(-6, 6);
        if (m === 0 || k === 0) return null;
        const va = div ? a * b : a, vb = b, e = div ? m - k : m + k, ans = div ? (a) * Math.pow(10, e) : a * b * Math.pow(10, e);
        const fmt = x => { const m = x / Math.pow(10, Math.floor(Math.log10(x) + 1e-9)); return L.sci(x, Math.abs(m - Math.round(m)) < 1e-6 ? 1 : 2); };
        return X(NUM(ans, '', [{ v: div ? a * Math.pow(10, m + k) : a * b * Math.pow(10, m - k), mis: 'prefijo' }, { v: (div ? a : a * b) * Math.pow(10, m * k), mis: 'prefijo' }, { v: (div ? a : a * b) * Math.pow(10, -e), mis: 'prefijo' }, { v: ans * 10, mis: 'prefijo' }], { f: fmt, noExtra: true }), {
          q: div ? `Calcula sin calculadora: $\\dfrac{${va} \\times 10^{${m}}}{${vb} \\times 10^{${k}}}$` : `Calcula sin calculadora: $(${va} \\times 10^{${m}})(${vb} \\times 10^{${k}})$`,
          sol: { principio: div ? 'Divide los números y RESTA los exponentes.' : 'Multiplica los números y SUMA los exponentes.', pasos: [[div ? '\\dfrac{' + va + '}{' + vb + '}\\times 10^{' + m + ' - ' + (k < 0 ? '(' + k + ')' : k) + '} = ' + a + '\\times 10^{' + e + '}' : va + '\\cdot ' + vb + '\\times 10^{' + m + ' + ' + (k < 0 ? '(' + k + ')' : k) + '} = ' + a * b + '\\times 10^{' + e + '}'].concat(!div && a * b >= 10 ? [fmt(ans)] : [])], res: fmt(ans), verif: 'Revisa el signo del exponente: ' + (div ? 'al dividir para $10^{' + k + '}$ el exponente ' + (k > 0 ? 'baja' : 'sube') + '.' : 'al multiplicar por $10^{' + k + '}$ el exponente ' + (k > 0 ? 'sube' : 'baja') + '.') },
          key: [div, a, b, m, k].join()
        });
      } },
      { d: 2, kind: 'problema', tipo: 'Cifras significativas', micro: 'sci', gen: R => {
        const L1 = [['0{,}00250', 3], ['1{,}030', 4], ['0{,}0048', 2], ['4{,}0 \\times 10^{3}', 2], ['12{,}60', 4], ['0{,}305', 3], ['7{,}00', 3], ['6{,}02 \\times 10^{23}', 3], ['0{,}10', 2], ['3{,}1416', 5]];
        const [s, c] = R.pick(L1);
        const opts = [1, 2, 3, 4, 5, 6].filter(x => x !== c);
        return X(CON(R, `${c}`, shuf(R, opts).slice(0, 4).map(x => ({ t: `${x}`, mis: 'cifras' }))), {
          q: `¿Cuántas cifras significativas tiene la medida $${s}\\un{m}$?`,
          sol: `Se cuentan desde la primera cifra distinta de cero. Los ceros a la izquierda solo ubican la coma y no cuentan; los ceros al final, después de la coma, sí cuentan porque dicen qué tan precisa fue la medida. En notación científica, solo cuenta el número de adelante. Respuesta: ${c}.`,
          h: ['Ignora los ceros de la izquierda.', 'Los ceros al final después de la coma sí cuentan.', 'En notación científica mira solo el número de adelante.'], key: s
        });
      } },
      { d: 3, kind: 'pasos', tipo: 'Operar y redondear con cifras significativas', micro: 'sci', gen: R => {
        const a = R.pick([2.5, 1.5, 3.5, 4.5]), b = R.pick([3.42, 2.16, 1.24, 4.18]), p = Math.round(a * b * 1000) / 1000, ans = L.sig(p, 2);
        if (Math.abs(ans - L.round(p, 3)) < 1e-9) return null;
        const ctx = R.pick([['Una lámina rectangular mide', 'm', 'm^2', 'área'], ['Un auto va a', 'm/s', 'm', 'distancia recorrida en']]);
        const isA = ctx[3] === 'área';
        return X(NUM(ans, ctx[2], [{ v: p, mis: 'cifras' }, { v: L.sig(p, 3), mis: 'cifras' }, { v: L.sig(p, 1), mis: 'cifras' }, { v: Math.round(p * 10000) / 1000, mis: 'prefijo' }, { v: L.round(a + b, 2), mis: 'despeje' }], { f: x => L.n(x) + '\\un{' + ctx[2] + '}', noExtra: true }), {
          q: isA ? `${ctx[0]} $${n(a)}\\un{m}$ por $${n(b)}\\un{m}$. ¿Cuál es su área, escrita con las cifras significativas correctas?` : `${ctx[0]} $${n(a)}\\un{m/s}$ durante $${n(b)}\\un{s}$. ¿Cuál es la distancia recorrida, escrita con las cifras significativas correctas?`,
          sol: { principio: 'Al multiplicar, el resultado lleva tantas cifras significativas como el dato con menos cifras (aquí, 2).', pasos: [[n(a) + '\\cdot ' + n(b) + ' = ' + n(p, 3)], ['\\text{redondeo a 2 cifras: } ' + n(ans)]], res: (isA ? 'A' : 'd') + ' = ' + D(ans, ctx[2]), verif: 'El dato $' + n(a) + '$ tiene 2 cifras; dar más cifras aparentaría una precisión que la medida no tiene.' },
          key: 'cs' + a + b + isA
        });
      } }
    ]
  };

  // ---------- 0.4 Magnitudes, unidades del SI y conversiones ----------
  C.f04 = {
    objetivo: ['Pasar de km/h a m/s y al revés', 'Convertir gramos, minutos, horas y centímetros al SI', 'Revisar si una fórmula es posible con el análisis dimensional'],
    teoria: BOARD({
      idea: '<p>Las fórmulas de física funcionan si todas las unidades son del mismo sistema. Usa siempre el Sistema Internacional (SI): metro, kilogramo y segundo. Un dato en km/h o en gramos sin convertir es el error más común del examen.</p>',
      ley: '$1\\uf{km}{h} = \\dfrac{1000\\un{m}}{3600\\un{s}} = \\dfrac{1}{3{,}6}\\uf{m}{s}$: de km/h a m/s se divide entre 3,6; de m/s a km/h se multiplica por 3,6.<br>$1\\un{g} = 10^{-3}\\un{kg}$, $1\\un{min} = 60\\un{s}$, $1\\un{h} = 3600\\un{s}$, $1\\un{cm} = 10^{-2}\\un{m}$, $1\\un{cm^2} = 10^{-4}\\un{m^2}$.',
      si: '<p>Antes de reemplazar en cualquier fórmula. Para revisar un resultado: si una fórmula da m/s cuando pediste metros, hay un error.</p>',
      no: '<p>No hace falta convertir cuando solo comparas dos datos en la misma unidad (por ejemplo, «¿cuántas veces más rápido?»).</p>',
      unid: '<p>Fundamentales: m, kg, s. Derivadas: $\\mathrm{N} = \\mathrm{kg\\cdot m/s^2}$, $\\mathrm{J} = \\mathrm{N\\cdot m}$, $\\mathrm{W} = \\mathrm{J/s}$. Se escriben así: «kg», nunca «Kg» ni «kgs»; «s», nunca «seg»; «m», nunca «mts».</p>'
    }),
    ej: [[0, 9], [4, 2], [2, 4]],
    errores: ['Multiplicar por 3,6 al pasar de km/h a m/s (es dividir).', 'Olvidar convertir los minutos a segundos.', 'Convertir cm² como si fueran cm: $1\\un{cm^2} = 10^{-4}\\un{m^2}$, no $10^{-2}$.', 'Escribir unidades mal: «Kg», «seg», «mts».'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'km/h ↔ m/s', micro: 'kmh', gen: R => {
        const ms = R.pick([5, 10, 15, 20, 25, 30, 35]), kmh = ms * 3.6, inv = R.int(0, 1) === 1;
        const who = ms <= 10 ? R.pick(['Un ciclista', 'Un tren del Metro de Quito', 'Un bus']) : R.pick(['Un auto en la Simón Bolívar', 'Un tren', 'Una moto']);
        if (!inv) return X(NUM(ms, 'm/s', [{ v: kmh * 3.6, mis: 'kmh' }, { v: kmh / 36, mis: 'kmh' }, { v: kmh, mis: 'kmh' }, { v: kmh / 60, mis: 'kmh' }]), {
          q: `${who} va a ${U(kmh, 'km/h')}. ¿Cuál es su rapidez en m/s?`,
          sol: { datos: ['v = ' + D(kmh, 'km/h')], incog: 'v\\ (\\mathrm{m/s})', principio: '$1\\uf{km}{h} = \\dfrac{1000\\un{m}}{3600\\un{s}}$: se divide entre 3,6.', pasos: [['v = ' + D(kmh, 'km/h') + '\\cdot \\dfrac{1000\\un{m}}{1\\un{km}}\\cdot \\dfrac{1\\un{h}}{3600\\un{s}} = \\dfrac{' + n(kmh) + '}{3{,}6}\\uf{m}{s}']], res: 'v = ' + D(ms, 'm/s'), verif: 'El número en m/s siempre es menor que en km/h (el segundo es mucho más corto que la hora).' } });
        return X(NUM(kmh, 'km/h', [{ v: ms / 3.6, mis: 'kmh' }, { v: ms * 36, mis: 'kmh' }, { v: ms, mis: 'kmh' }, { v: ms * 60, mis: 'kmh' }]), {
          q: `${who} va a ${U(ms, 'm/s')}. ¿Cuál es su rapidez en km/h?`,
          sol: { datos: ['v = ' + D(ms, 'm/s')], incog: 'v\\ (\\mathrm{km/h})', principio: 'De m/s a km/h se multiplica por 3,6.', pasos: [['v = ' + D(ms, 'm/s') + '\\cdot \\dfrac{1\\un{km}}{1000\\un{m}}\\cdot \\dfrac{3600\\un{s}}{1\\un{h}} = ' + n(ms) + '\\cdot 3{,}6\\uf{km}{h}']], res: 'v = ' + D(kmh, 'km/h'), verif: 'En km/h el número debe ser mayor.' } });
      } },
      { d: 1, kind: 'problema', tipo: 'Masa, tiempo y longitud al SI', micro: 'kmh', gen: R => {
        const k = R.int(0, 3);
        const L4 = [
          () => { const g = R.pick([250, 400, 750, 1200, 85, 45]); return [g / 1000, 'kg', `$${Ui(g, 'g')}$`, 'kilogramos', [{ v: g * 1000, mis: 'unidad' }, { v: g / 100, mis: 'unidad' }, { v: g / 10, mis: 'unidad' }], '1\\un{kg} = 1000\\un{g}', Ui(g, 'g') + '\\cdot \\dfrac{1\\un{kg}}{1000\\un{g}}']; },
          () => { const m = R.pick([2, 3, 4, 5, 12, 15, 1.5, 2.5]); return [m * 60, 's', `$${Ui(m, 'min')}$`, 'segundos', [{ v: m * 100, mis: 'unidad' }, { v: m * 3600, mis: 'unidad' }, { v: m / 60, mis: 'unidad' }], '1\\un{min} = 60\\un{s}', Ui(m, 'min') + '\\cdot \\dfrac{60\\un{s}}{1\\un{min}}']; },
          () => { const c = R.pick([5, 12, 25, 40, 75, 150, 8]); return [c / 100, 'm', `$${Ui(c, 'cm')}$`, 'metros', [{ v: c / 1000, mis: 'unidad' }, { v: c * 100, mis: 'unidad' }, { v: c / 10, mis: 'unidad' }], '1\\un{m} = 100\\un{cm}', Ui(c, 'cm') + '\\cdot \\dfrac{1\\un{m}}{100\\un{cm}}']; },
          () => { const h = R.pick([0.5, 1.5, 2, 0.25]); return [h * 3600, 's', `$${Ui(h, 'h')}$`, 'segundos', [{ v: h * 60, mis: 'unidad' }, { v: h * 100, mis: 'unidad' }, { v: h * 360, mis: 'unidad' }], '1\\un{h} = 3600\\un{s}', Ui(h, 'h') + '\\cdot \\dfrac{3600\\un{s}}{1\\un{h}}']; }
        ];
        const [ans, u, txt, name, dis, eq, step] = L4[k]();
        return X(NUM(ans, u, dis), { q: `Expresa ${txt} en ${name}.`, sol: { principio: 'Multiplica por un factor de conversión igual a 1, con la unidad que quieres eliminar abajo: $' + eq + '$.', pasos: [[step]], res: D(ans, u), verif: 'La unidad vieja se simplifica y queda la nueva.' }, key: txt });
      } },
      { d: 2, kind: 'concepto', tipo: 'Análisis dimensional', micro: 'kmh', gen: CV([
        { q: 'Una persona recuerda mal una fórmula para la rapidez de un objeto que cae desde una altura h. Con el análisis dimensional, ¿cuál puede ser correcta? (g en m/s², h en m)', ok: '$v = \\sqrt{2g\\,h}$', wr: [{ t: '$v = 2g\\,h$', mis: 'cuadrado' }, { t: '$v = \\dfrac{g}{h}$', mis: 'despeje' }, { t: '$v = \\sqrt{\\dfrac{2g}{h}}$', mis: 'despeje' }, { t: '$v = g\\,h^2$', mis: 'cuadrado' }], s: '$\\sqrt{\\mathrm{\\tfrac{m}{s^2}\\cdot m}} = \\sqrt{\\mathrm{\\tfrac{m^2}{s^2}}} = \\mathrm{\\tfrac{m}{s}}$. Solo esa opción da unidades de velocidad; $2gh$ da m²/s² y $g/h$ da 1/s².', k: 'dim-v' },
        { q: '¿A qué combinación de unidades del SI equivale el newton (N)?', ok: '$\\mathrm{kg\\cdot m/s^2}$', wr: [{ t: '$\\mathrm{kg\\cdot m/s}$', mis: 'cuadrado' }, { t: '$\\mathrm{kg\\cdot m^2/s^2}$', mis: 'cuadrado' }, { t: '$\\mathrm{kg/s^2}$', mis: 'despeje' }, { t: '$\\mathrm{kg\\cdot s^2/m}$', mis: 'despeje' }], s: 'De $F = m\\,a$: $\\mathrm{kg}\\cdot\\mathrm{\\tfrac{m}{s^2}}$. La opción $\\mathrm{kg\\cdot m/s}$ es la unidad del momento lineal y $\\mathrm{kg\\cdot m^2/s^2}$ es el joule.', k: 'dim-N' },
        { q: '¿A qué combinación de unidades del SI equivale el joule (J)?', ok: '$\\mathrm{kg\\cdot m^2/s^2}$', wr: [{ t: '$\\mathrm{kg\\cdot m/s^2}$', mis: 'cuadrado' }, { t: '$\\mathrm{kg\\cdot m^2/s^3}$', mis: 'cuadrado' }, { t: '$\\mathrm{kg\\cdot m/s}$', mis: 'despeje' }, { t: '$\\mathrm{N/m}$', mis: 'despeje' }], s: 'De $W = F\\,d$: $\\mathrm{N\\cdot m} = \\mathrm{kg\\cdot\\tfrac{m}{s^2}\\cdot m} = \\mathrm{kg\\cdot m^2/s^2}$. Con $\\mathrm{s^3}$ abajo sería el watt.', k: 'dim-J' },
        { q: '¿Cuál de estas magnitudes es fundamental en el SI (no se define a partir de otras)?', ok: 'La masa, en kilogramos.', wr: ['La fuerza, en newtons.', 'La energía, en joules.', 'La velocidad, en metros por segundo.', 'La potencia, en watts.'], s: 'Las magnitudes fundamentales de la mecánica son longitud (m), masa (kg) y tiempo (s). La fuerza, la energía, la velocidad y la potencia se definen a partir de ellas.', k: 'dim-fund' },
        { q: 'Para el período de un péndulo alguien propone $T = 2\\pi\\sqrt{\\dfrac{L}{g}}$ y otra persona $T = 2\\pi\\sqrt{\\dfrac{g}{L}}$. Con el análisis dimensional, ¿cuál puede ser correcta?', ok: 'La primera: $\\sqrt{\\mathrm{m}/(\\mathrm{m/s^2})} = \\mathrm{s}$.', wr: [{ t: 'La segunda: da segundos.', mis: 'despeje' }, { t: 'Las dos: π no tiene unidades.', mis: 'despeje' }, { t: 'Ninguna: un período no puede tener raíz.', mis: 'cuadrado' }], s: '$\\sqrt{\\dfrac{\\mathrm{m}}{\\mathrm{m/s^2}}} = \\sqrt{\\mathrm{s^2}} = \\mathrm{s}$. La segunda daría $\\mathrm{1/s}$. (El péndulo no es tema del examen; aquí solo se usa para practicar unidades.)', k: 'dim-T' }
      ]) },
      { d: 2, kind: 'problema', tipo: 'Áreas y unidades al cuadrado', micro: 'kmh', gen: R => {
        const c = R.pick([20, 50, 80, 150, 250, 400, 600]);
        return X(NUM(c * 1e-4, 'm^2', [{ v: c * 1e-2, mis: 'unidad' }, { v: c * 1e-3, mis: 'unidad' }, { v: c * 1e2, mis: 'unidad' }, { v: c * 1e-6, mis: 'unidad' }], { f: x => L.sci(x, 2) + '\\un{m^2}', noExtra: true }), {
          q: `La suela de un zapato tiene un área de ${U(c, 'cm^2')}. ¿Cuánto es en $\\mathrm{m^2}$?`,
          sol: { principio: 'El factor de conversión se eleva al cuadrado: $1\\un{cm^2} = (10^{-2}\\un{m})^2 = 10^{-4}\\un{m^2}$.', pasos: [[Ui(c, 'cm^2') + '\\cdot \\left(\\dfrac{1\\un{m}}{100\\un{cm}}\\right)^2 = ' + n(c) + '\\times 10^{-4}\\un{m^2}']], res: L.sci(c * 1e-4, 2) + '\\un{m^2}', verif: 'Un metro cuadrado tiene 10 000 cm² (100 × 100).' }, key: 'cm2' + c });
      } },
      { d: 3, kind: 'pasos', tipo: 'Conversión dentro de un problema', micro: 'kmh', gen: R => {
        const kmh = R.pick([36, 54, 72, 90, 108]), ms = kmh / 3.6, min = R.pick([2, 3, 5, 10]), t = min * 60, d = ms * t;
        const who = R.pick(['Un auto', 'Un bus', 'Una moto', 'Un tren del Metro']);
        return X(NUM(d, 'm', [{ v: kmh * min, mis: 'kmh' }, { v: ms * min, mis: 'unidad' }, { v: kmh * t, mis: 'kmh' }, { v: d / 60, mis: 'unidad' }]), {
          q: `${who} viaja a ${U(kmh, 'km/h')} constantes durante ${U(min, 'min')}. ¿Qué distancia recorre, en metros?`,
          sol: { datos: ['v = ' + D(kmh, 'km/h') + ' = ' + D(ms, 'm/s'), 't = ' + D(min, 'min') + ' = ' + D(t, 's')], incog: 'd', principio: 'Primero todo al SI; después $d = v\\,t$ (velocidad constante).', pasos: [['d = v\\,t'], ['d = ' + D(ms, 'm/s') + '\\cdot ' + D(t, 's')]], res: 'd = ' + D(d, 'm'), verif: `En km: $${n(kmh)}\\uf{km}{h}\\cdot \\dfrac{${min}}{60}\\un{h} = ${n(d / 1000)}\\un{km}$ ✓` }, key: 'cv' + kmh + min });
      } }
    ]
  };

  // ---------- 0.5 Trigonometría para física ----------
  const TRIG = { 30: [0.5, null], 37: [0.6, 0.8], 53: [0.8, 0.6], 60: [null, 0.5] };   // [sen, cos] sin calculadora
  C.f05 = {
    objetivo: ['Usar seno, coseno y tangente en un triángulo rectángulo', 'Recordar sen y cos de 30°, 37°, 45°, 53° y 60°', 'Hallar un lado o un ángulo sin calculadora'],
    teoria: BOARD({
      idea: '<p>Casi todos los problemas con planos inclinados, proyectiles o fuerzas inclinadas terminan en un triángulo rectángulo. El examen no permite calculadora, así que se usan ángulos con valores conocidos, sobre todo el triángulo 3-4-5.</p>',
      ley: '$\\sen\\theta = \\dfrac{\\text{opuesto}}{\\text{hipotenusa}}$, $\\cos\\theta = \\dfrac{\\text{adyacente}}{\\text{hipotenusa}}$, $\\tan\\theta = \\dfrac{\\text{opuesto}}{\\text{adyacente}}$, y Pitágoras: $c^2 = a^2 + b^2$.$$\\begin{array}{c|ccccc} \\theta & 30^{\\circ} & 37^{\\circ} & 45^{\\circ} & 53^{\\circ} & 60^{\\circ} \\\\ \\hline \\sen\\theta & 0{,}5 & 0{,}6 & \\tfrac{\\sqrt2}{2} & 0{,}8 & \\tfrac{\\sqrt3}{2} \\\\ \\cos\\theta & \\tfrac{\\sqrt3}{2} & 0{,}8 & \\tfrac{\\sqrt2}{2} & 0{,}6 & 0{,}5 \\end{array}$$',
      si: '<p>Para descomponer una fuerza o una velocidad, y para hallar alturas en planos inclinados ($h = d\\,\\sen\\theta$).</p>',
      no: '<p>Seno y coseno solo funcionan así en triángulos RECTÁNGULOS. Los valores 0,6 y 0,8 de 37° y 53° son aproximados (muy buenos), como los usa el examen.</p>',
      unid: '<p>Seno, coseno y tangente no tienen unidades: son cocientes de dos longitudes.</p>',
      extra: '<h4>El truco 3-4-5</h4><p>En un triángulo de lados 3, 4 y 5 (o 6-8-10, 15-20-25…), el ángulo opuesto al lado 3 es 37° y el opuesto al lado 4 es 53°.</p>'
    }),
    ej: [[0, 3], [2, 5], [4, 8]],
    errores: ['Usar coseno para el lado opuesto al ángulo.', 'Confundir 37° con 53°: el ángulo de 37° está frente al lado más corto (3).', 'Aplicar seno y coseno en un triángulo que no es rectángulo.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Hallar un cateto', micro: 'trig', gen: R => {
        const th = R.pick([37, 53, 30]), hip = R.pick([5, 10, 15, 20, 25, 50]), op = R.int(0, 1) === 1 || th === 30;
        const [s, c] = TRIG[th]; if (!op && c == null) return null;
        const ans = hip * (op ? s : c), oth = hip * (op ? (c || 0.87) : s);
        return X(NUM(ans, 'm', [{ v: oth, mis: 'cos-sen' }, { v: hip / (op ? s : c), mis: 'despeje' }, { v: hip, mis: 'cos-sen' }]), {
          q: `En el triángulo rectángulo de la figura, la hipotenusa mide ${U(hip, 'm')} y el ángulo marcado es de ${th}°. ¿Cuánto mide el cateto ${op ? 'opuesto' : 'adyacente'} a ese ángulo?`,
          fig: { kind: 'tri', ang: th, hip: L.t(hip) + ' m', op: op ? '?' : '', ady: op ? '' : '?' },
          sol: { datos: ['hip = ' + D(hip, 'm'), '\\theta = ' + th + '^{\\circ}'], incog: op ? '\\text{opuesto}' : '\\text{adyacente}', principio: op ? 'El cateto opuesto usa seno.' : 'El cateto adyacente usa coseno.', pasos: [[op ? '\\sen\\theta = \\dfrac{\\text{op}}{\\text{hip}}' : '\\cos\\theta = \\dfrac{\\text{ady}}{\\text{hip}}'], [op ? '\\text{op} = \\text{hip}\\cdot\\sen\\theta' : '\\text{ady} = \\text{hip}\\cdot\\cos\\theta'], [(op ? '\\text{op}' : '\\text{ady}') + ' = ' + D(hip, 'm') + '\\cdot ' + n(op ? s : c)]], res: D(ans, 'm'), verif: 'Un cateto siempre es menor que la hipotenusa ✓' + (th !== 30 ? ' y el otro cateto mide ' + L.t(oth) + ' m: con Pitágoras, ' + L.t(ans) + '² + ' + L.t(oth) + '² = ' + L.t(hip) + '².' : '') }, key: 'cat' + th + hip + op });
      } },
      { d: 1, kind: 'concepto', tipo: 'Valores de seno y coseno', micro: 'trig', gen: R => {
        const f = R.pick(['sen', 'cos']), th = R.pick([30, 37, 53, 60, 45]);
        const v = { sen: { 30: '0{,}5', 37: '0{,}6', 45: '\\tfrac{\\sqrt2}{2}', 53: '0{,}8', 60: '\\tfrac{\\sqrt3}{2}' }, cos: { 30: '\\tfrac{\\sqrt3}{2}', 37: '0{,}8', 45: '\\tfrac{\\sqrt2}{2}', 53: '0{,}6', 60: '0{,}5' } };
        const ok = v[f][th], all = ['0{,}5', '0{,}6', '0{,}8', '\\tfrac{\\sqrt2}{2}', '\\tfrac{\\sqrt3}{2}', '1'].filter(x => x !== ok);
        const other = f === 'sen' ? v.cos[th] : v.sen[th];
        return X(CON(R, `$${ok}$`, all.map(x => ({ t: `$${x}$`, mis: x === other ? 'cos-sen' : undefined }))), { q: `Sin calculadora, ¿cuánto vale $\\${f === 'sen' ? 'sen' : 'cos'} ${th}^{\\circ}$?`, sol: `$\\${f === 'sen' ? 'sen' : 'cos'} ${th}^{\\circ} = ${ok}$. ${th === 37 || th === 53 ? 'Sale del triángulo 3-4-5: el ángulo de 37° está frente al lado 3 y el de 53° frente al lado 4.' : th === 45 ? 'En el triángulo isósceles rectángulo los dos catetos son iguales.' : 'Sale de la mitad de un triángulo equilátero.'} Recuerda: $\\sen\\theta = \\cos(90^{\\circ} - \\theta)$.`, key: f + th });
      } },
      { d: 2, kind: 'problema', tipo: 'Hallar la hipotenusa', micro: 'trig', gen: R => {
        const th = R.pick([37, 53]), [s, c] = TRIG[th], k = R.pick([1, 2, 3, 4, 5]), op = 3 * k * (th === 37 ? 1 : 4 / 3), hip = 5 * k;
        if (!Number.isInteger(op * 10)) return null;
        return X(NUM(hip, 'm', [{ v: op * s, mis: 'despeje' }, { v: op / c, mis: 'cos-sen' }, { v: op * c, mis: 'cos-sen' }, { v: op + op, mis: 'despeje' }]), {
          q: `Una rampa forma ${th}° con el suelo y su extremo más alto está a ${U(op, 'm')} de altura. ¿Cuánto mide la rampa (la hipotenusa)?`,
          fig: { kind: 'tri', ang: th, hip: 'd = ?', op: L.t(op) + ' m' },
          sol: { datos: ['h = ' + D(op, 'm'), '\\theta = ' + th + '^{\\circ}'], incog: 'd', principio: 'La altura es el cateto opuesto: $h = d\\,\\sen\\theta$.', pasos: [['h = d\\,\\sen\\theta'], ['d = \\dfrac{h}{\\sen\\theta}'], ['d = \\dfrac{' + D(op, 'm') + '}{' + n(s) + '}']], res: 'd = ' + D(hip, 'm'), verif: 'La hipotenusa es el lado más largo ✓' }, key: 'hip' + th + k });
      } },
      { d: 2, kind: 'problema', tipo: 'Pitágoras', micro: 'trig', gen: R => {
        const [a, b, c] = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [15, 20, 25]]), askC = R.int(0, 2) > 0;
        const ans = askC ? c : b;
        return X(NUM(ans, 'm', askC ? [{ v: a + b, mis: 'vec-suma' }, { v: a * a + b * b, mis: 'cuadrado' }, { v: Math.sqrt(b * b - a * a), mis: 'signo' }] : [{ v: c - a, mis: 'vec-suma' }, { v: Math.sqrt(c * c + a * a), mis: 'signo' }, { v: c * c - a * a, mis: 'cuadrado' }]), {
          q: askC ? `Un dron se desplaza ${U(a, 'm')} hacia el este y luego ${U(b, 'm')} hacia el norte. ¿A qué distancia en línea recta quedó del punto de partida?` : `Una escalera de ${U(c, 'm')} apoyada en una pared tiene su base a ${U(a, 'm')} de la pared. ¿A qué altura toca la pared?`,
          fig: { kind: 'tri', ang: Math.round(Math.atan2(b, a) * 180 / Math.PI), hip: askC ? '?' : c + ' m', op: askC ? b + ' m' : '?', ady: a + ' m', angLabel: ' ', alt: askC ? 'Triángulo rectángulo con catetos ' + a + ' m y ' + b + ' m' : 'Escalera: hipotenusa ' + c + ' m y base ' + a + ' m' },
          sol: { principio: 'Teorema de Pitágoras: $c^2 = a^2 + b^2$.', pasos: [askC ? ['c = \\sqrt{a^2 + b^2}'] : ['b = \\sqrt{c^2 - a^2}'], [askC ? 'c = \\sqrt{(' + D(a, 'm') + ')^2 + (' + D(b, 'm') + ')^2} = \\sqrt{' + (a * a + b * b) + '\\un{m^2}}' : 'b = \\sqrt{(' + D(c, 'm') + ')^2 - (' + D(a, 'm') + ')^2} = \\sqrt{' + (c * c - a * a) + '\\un{m^2}}']], res: (askC ? 'c' : 'b') + ' = ' + D(ans, 'm'), verif: askC ? 'La distancia es menor que ' + (a + b) + ' m (el camino) y mayor que cada tramo ✓' : 'La altura es menor que el largo de la escalera ✓' }, key: 'pit' + a + b + askC });
      } },
      { d: 3, kind: 'pasos', tipo: 'Hallar el ángulo con 3-4-5', micro: 'trig', gen: R => {
        const k = R.pick([1, 2, 3, 5, 10]), w = R.int(0, 1), a = 3 * k, b = 4 * k, opp = w ? a : b, ady = w ? b : a, th = w ? 37 : 53;
        return X(CON(R, `$${th}^{\\circ}$`, [{ t: `$${90 - th}^{\\circ}$`, mis: 'trig-angulo' }, { t: '$30^{\\circ}$' }, { t: '$60^{\\circ}$' }, { t: '$45^{\\circ}$' }]), {
          q: `Un plano inclinado sube ${U(opp, 'm')} en una distancia horizontal de ${U(ady, 'm')}. Sin calculadora, ¿qué ángulo forma con la horizontal?`,
          fig: { kind: 'tri', ang: th, op: opp + ' m', ady: ady + ' m', angLabel: 'θ = ?' },
          sol: { principio: '$\\tan\\theta = \\dfrac{\\text{opuesto}}{\\text{adyacente}}$; reconoce el triángulo 3-4-5.', pasos: [['\\tan\\theta = \\dfrac{' + opp + '}{' + ady + '} = \\dfrac{' + (w ? 3 : 4) + '}{' + (w ? 4 : 3) + '}'], ['\\text{hipotenusa} = \\sqrt{' + opp + '^2 + ' + ady + '^2} = ' + 5 * k, '\\sen\\theta = \\dfrac{' + opp + '}{' + 5 * k + '} = ' + (w ? '0{,}6' : '0{,}8')]], res: '\\theta = ' + th + '^{\\circ}', verif: 'El ángulo de 37° está frente al lado más corto (3); el de 53°, frente al 4.' }, key: 'ang' + k + w });
      } },
      { d: 2, kind: 'problema', tipo: 'Componentes de un vector', micro: 'componentes', gen: R => {
        const th = R.pick([37, 53, 30, 60]), F = R.pick([10, 20, 50, 100]), askX = th === 30 ? false : th === 60 ? true : R.int(0, 1) === 1;
        const [s, c] = TRIG[th], ans = askX ? F * c : F * s, wrong = askX ? F * (s || 0.87) : F * (c || 0.87);
        return X(NUM(ans, 'N', [{ v: wrong, mis: 'cos-sen' }, { v: F, mis: 'componentes' }, { v: F - ans, mis: 'vec-suma' }]), {
          q: `Una fuerza de ${U(F, 'N')} forma ${th}° con la horizontal. ¿Cuánto vale su componente ${askX ? 'horizontal' : 'vertical'}?`,
          fig: { kind: 'dcl', cuerpo: 'punto', fuerzas: [{ a: th, l: 'F', m: 0.8 }, askX ? { a: 0, l: 'F_x', m: 0.8 * Math.cos(th * Math.PI / 180), dash: true, novec: false } : { a: 90, l: 'F_y', m: 0.8 * Math.sin(th * Math.PI / 180), dash: true }], arcos: [{ a1: 0, a2: th, l: th + '°' }], ejes: { rot: 0 } },
          sol: { datos: ['F = ' + D(F, 'N'), '\\theta = ' + th + '^{\\circ}'], incog: askX ? 'F_x' : 'F_y', principio: 'Con el ángulo medido desde la horizontal: la componente horizontal usa coseno y la vertical usa seno.', pasos: [[askX ? 'F_x = F\\cos\\theta' : 'F_y = F\\sen\\theta'], [(askX ? 'F_x' : 'F_y') + ' = ' + D(F, 'N') + '\\cdot ' + n(askX ? c : s)]], res: (askX ? 'F_x' : 'F_y') + ' = ' + D(ans, 'N'), verif: 'Cada componente es menor que la fuerza completa ✓' }, key: 'comp' + th + F + askX });
      } }
    ]
  };

  // ---------- 0.6 Lectura de gráficas ----------
  C.f06 = {
    objetivo: ['Calcular la pendiente de una recta en una gráfica', 'Calcular el área bajo una gráfica (rectángulos y triángulos)', 'Leer valores en una gráfica y saber qué significa cada eje'],
    teoria: BOARD({
      idea: '<p>Una gráfica cuenta cómo cambia una magnitud con el tiempo. De ella se sacan dos cosas: la <b>pendiente</b> (qué tan rápido cambia) y el <b>área</b> (cuánto se acumula).</p>',
      ley: 'Pendiente $= \\dfrac{\\Delta y}{\\Delta t} = \\dfrac{y_2 - y_1}{t_2 - t_1}$. Área de un rectángulo $= b\\cdot h$; de un triángulo $= \\tfrac12\\,b\\cdot h$.<br>x–t: pendiente = velocidad. v–t: pendiente = aceleración, área = desplazamiento. F–t: área = impulso. F–x: área = trabajo.',
      si: '<p>Pendiente: cuando te preguntan «qué tan rápido cambia». Área: cuando te preguntan «cuánto en total» durante un intervalo.</p>',
      no: '<p>La altura de un punto NO es la pendiente. Una gráfica x–t no es el dibujo del camino: el eje horizontal es el tiempo.</p>',
      unid: '<p>La pendiente tiene unidades de (eje y)/(eje x); el área, de (eje y)·(eje x). En v–t: pendiente en $\\mathrm{m/s^2}$ y área en m.</p>'
    }),
    ej: [[0, 4], [1, 7]],
    errores: ['Leer la altura de la gráfica en lugar de calcular la pendiente.', 'Dividir $t/y$ en vez de $y/t$.', 'Olvidar el $\\tfrac12$ del triángulo al calcular el área.', 'Leer una x–t como si fuera la trayectoria.'],
    preguntas: [
      { d: 1, kind: 'grafica', tipo: 'Pendiente en x–t', micro: 'pendiente-area', gen: R => {
        const x0 = R.pick([0, 10, 20]), v = R.pick([2, 4, 5, 10]), t1 = R.pick([4, 5, 8, 10]), x1 = x0 + v * t1;
        return X(NUM(v, 'm/s', [{ v: x1 / t1 === v ? x1 : x1 / t1, mis: 'graf-altura' }, { v: x1, mis: 'graf-altura' }, { v: t1 / (x1 - x0), mis: 'despeje' }, { v: (x1 - x0), mis: 'area-pend' }]), {
          q: `La gráfica muestra la posición de un ciclista en función del tiempo. ¿Cuál es su velocidad?`,
          fig: { kind: 'graf', pts: [[0, x0], [t1, x1]], yl: 'x (m)', pend: [0, t1], dy: 'Δx' },
          sol: { datos: ['(0\\un{s},\\ ' + D(x0, 'm') + ')', '(' + D(t1, 's') + ',\\ ' + D(x1, 'm') + ')'], incog: 'v', principio: 'En una gráfica x–t, la velocidad es la pendiente.', pasos: [['v = \\dfrac{\\Delta x}{\\Delta t} = \\dfrac{x_2 - x_1}{t_2 - t_1}'], ['v = \\dfrac{' + D(x1, 'm') + ' - ' + D(x0, 'm') + '}{' + D(t1, 's') + ' - 0\\un{s}}']], res: 'v = ' + D(v, 'm/s'), verif: x0 ? `Si leyeras solo la altura final (${x1} m) o dividieras ${x1}/${t1}, olvidarías que no partió de 0.` : 'Recta: la velocidad es constante.' }, key: 'p' + x0 + v + t1 });
      } },
      { d: 2, kind: 'grafica', tipo: 'Área bajo v–t', micro: 'pendiente-area', gen: R => {
        const v1 = R.pick([4, 6, 8, 10, 12]), t1 = R.pick([2, 4, 5]), t2 = t1 + R.pick([2, 3, 4, 5]), tri = v1 * t1 / 2, rect = v1 * (t2 - t1), A = tri + rect;
        return X(NUM(A, 'm', [{ v: v1 * t2, mis: 'mitad' }, { v: rect, mis: 'area-pend' }, { v: v1 / t1, mis: 'area-pend' }, { v: v1, mis: 'graf-altura' }]), {
          q: `Un auto parte del reposo. Su velocidad cambia como muestra la gráfica. ¿Qué distancia recorre en los primeros ${t2} s?`,
          fig: { kind: 'graf', pts: [[0, 0], [t1, v1], [t2, v1]], yl: 'v (m/s)', area: [0, t2] },
          sol: { principio: 'En una gráfica v–t, el desplazamiento es el área bajo la curva: un triángulo y un rectángulo.', pasos: [['d = A_{\\triangle} + A_{\\square} = \\tfrac12\\,t_1\\,v_1 + (t_2 - t_1)\\,v_1'], ['d = \\tfrac12\\cdot ' + D(t1, 's') + '\\cdot ' + D(v1, 'm/s') + ' + ' + D(t2 - t1, 's') + '\\cdot ' + D(v1, 'm/s'), 'd = ' + D(tri, 'm') + ' + ' + D(rect, 'm')]], res: 'd = ' + D(A, 'm'), verif: 'Las unidades del área: (m/s)·s = m ✓. Si hubiera ido siempre a ' + v1 + ' m/s, habría recorrido ' + v1 * t2 + ' m; recorrió menos porque empezó desde 0.' }, key: 'a' + v1 + t1 + t2 });
      } },
      { d: 2, kind: 'grafica', tipo: 'Leer un valor', micro: 'pendiente-area', gen: R => {
        const a = R.pick([1, 2, 3, 4]), v0 = R.pick([0, 2, 4, 6]), tm = R.pick([4, 5, 6, 8]), tq = R.int(1, tm - 1), vq = v0 + a * tq;
        return X(NUM(tq, 's', [{ v: vq, mis: 'graf-altura' }, { v: tm, mis: 'graf-altura' }, { v: (vq) / a, mis: 'despeje' }]), {
          q: `Según la gráfica v–t, ¿en qué instante la velocidad vale ${U(vq, 'm/s')}?`,
          fig: { kind: 'graf', pts: [[0, v0], [tm, v0 + a * tm]], yl: 'v (m/s)' },
          sol: { principio: 'Busca $v = ' + vq + '$ en el eje vertical, ve horizontalmente hasta la recta y baja al eje del tiempo. Con números: la recta es $v = v_0 + a\\,t$.', pasos: [['a = \\dfrac{' + (v0 + a * tm) + ' - ' + v0 + '}{' + tm + '} = ' + a + '\\uf{m}{s^2}'], ['t = \\dfrac{v - v_0}{a} = \\dfrac{' + vq + ' - ' + v0 + '}{' + a + '}']], res: 't = ' + D(tq, 's'), verif: 'En t = ' + tq + ' s: $' + v0 + ' + ' + a + '\\cdot ' + tq + ' = ' + vq + '$ ✓' }, key: 'l' + a + v0 + tm + tq });
      } },
      { d: 1, kind: 'concepto', tipo: 'Qué significa la gráfica', micro: 'pendiente-area', gen: CV([
        R => { const x = R.pick([10, 20, 30]); return { q: 'En la gráfica x–t de la figura, ¿qué hace el objeto entre 2 s y 6 s?', fig: { kind: 'graf', pts: [[0, 0], [2, x], [6, x], [8, x + 10]], yl: 'x (m)' }, ok: 'Está en reposo: su posición no cambia.', wr: [{ t: 'Se mueve con velocidad constante distinta de cero.', mis: 'graf-altura' }, { t: 'Se mueve sobre un camino plano y horizontal.', mis: 'graf-trayect' }, { t: 'Tiene aceleración constante.', mis: 'graf-altura' }, { t: `Va a ${x} m/s.`, mis: 'graf-altura' }], s: 'Una recta horizontal en x–t tiene pendiente cero: la velocidad es cero. La altura (' + x + ' m) es la posición, no la velocidad. Tampoco es un camino plano: el eje horizontal es el tiempo.', k: 'rep' + x }; },
        R => { const v = R.pick([4, 6, 8]); return { q: 'En la gráfica v–t de la figura, ¿qué hace el objeto entre 2 s y 6 s?', fig: { kind: 'graf', pts: [[0, 0], [2, v], [6, v], [8, 0]], yl: 'v (m/s)' }, ok: `Se mueve con velocidad constante de ${v} m/s.`, wr: [{ t: 'Está detenido, porque la línea es horizontal.', mis: 'graf-altura' }, { t: 'Se mueve por una carretera horizontal.', mis: 'graf-trayect' }, { t: `Acelera a ${v} m/s².`, mis: 'graf-altura' }, { t: 'Va frenando poco a poco.' }], s: 'En v–t una recta horizontal significa velocidad constante (aceleración cero), no reposo: el reposo sería una recta horizontal sobre v = 0.', k: 'vc' + v }; },
        { q: 'Una gráfica x–t de un auto es una recta que sube. ¿Qué describe?', ok: 'El auto se aleja del origen con velocidad constante.', wr: [{ t: 'El auto sube una cuesta recta.', mis: 'graf-trayect' }, { t: 'El auto acelera uniformemente.', mis: 'graf-altura' }, { t: 'El auto está quieto en una posición alta.', mis: 'graf-altura' }], s: 'En x–t una recta inclinada tiene pendiente constante: velocidad constante. No es una cuesta: la gráfica no es el camino.', fig: { kind: 'graf', pts: [[0, 0], [8, 40]], yl: 'x (m)' }, k: 'sube' }
      ]) },
      { d: 3, kind: 'grafica', tipo: 'Comparar pendientes', micro: 'pendiente-area', gen: R => {
        const [a, b, c] = R.pick([[30, 10, 5], [40, 10, 20], [40, 20, 10], [30, 5, 10], [10, 30, 5], [10, 40, 20], [20, 40, 10], [5, 30, 10]]);   // el tramo más empinado nunca es el último: así no coincide con la parte más alta
        const pts = [[0, 0], [2, a], [4, a + b], [6, a + b + c]];
        const sl = [a / 2, b / 2, c / 2], names = ['entre 0 s y 2 s', 'entre 2 s y 4 s', 'entre 4 s y 6 s'];
        const best = sl.indexOf(Math.max(...sl));
        if (best === 2) return null;
        return X(CON(R, `Es mayor ${names[best]}.`, names.filter((_, i) => i !== best).map((t, i) => ({ t: `Es mayor ${t}.`, mis: 'graf-altura' })).concat([{ t: 'Es la misma en todo el recorrido.' }])), {
          q: 'La gráfica muestra la posición de un auto. ¿En qué intervalo su rapidez es mayor?',
          fig: { kind: 'graf', pts, yl: 'x (m)' },
          sol: `La rapidez es la pendiente de cada tramo: ${sl.map((v, i) => names[i] + ', $' + n(v) + '\\uf{m}{s}$').join('; ')}. La parte más alta de la gráfica no es la más rápida: ahí solo está más lejos del origen.`,
          key: 'cmp' + a + b + c
        });
      } }
    ]
  };

  // =====================================================================================
  // UNIDAD 1 · Inercia y movimiento
  // =====================================================================================
  // ---------- 1.1 Primera ley e inercia ----------
  C.f11 = {
    pista: 'Primera ley: sin fuerza neta, la velocidad no cambia (ni su rapidez ni su dirección).',
    objetivo: ['Explicar con la primera ley por qué un cuerpo sigue moviéndose sin que lo empujen', 'Reconocer la inercia en situaciones diarias (frenar, arrancar, tomar una curva)', 'Distinguir masa (inercia) de peso'],
    teoria: BOARD({
      idea: '<p>Galileo y Newton cambiaron una idea de siglos: no hace falta una fuerza para que algo SIGA moviéndose; hace falta una fuerza para que CAMBIE su movimiento. Un disco de hockey sobre hielo perfecto se movería para siempre en línea recta. Esa resistencia a cambiar de velocidad es la <b>inercia</b>, y se mide con la <b>masa</b>.</p>',
      ley: '<b>Primera ley de Newton:</b> si la fuerza neta sobre un cuerpo es cero, el cuerpo sigue en reposo o en movimiento rectilíneo con velocidad constante. $$\\sum \\vec{F} = 0 \\iff \\vec{v} = \\text{constante}$$',
      si: '<p>Cuando la velocidad no cambia (reposo o velocidad constante en línea recta): ahí la fuerza neta es cero. También para explicar por qué te vas hacia adelante cuando el bus frena.</p>',
      no: '<p>No sirve para calcular aceleraciones (eso es la segunda ley). En una curva, aunque la rapidez sea constante, la velocidad cambia de dirección: la fuerza neta NO es cero.</p>',
      unid: '<p>La masa (inercia) se mide en kg. La fuerza, en newtons: $1\\un{N} = 1\\un{kg\\cdot m/s^2}$.</p>',
      extra: '<h4>Lo que NO dice</h4><p>No dice que los objetos en movimiento «se cansan» y se detienen: se detienen por el rozamiento y el aire. Tampoco existe una «fuerza del movimiento» guardada en el objeto.</p>'
    }),
    ej: [[4, 3], [5, 6]],
    errores: ['Pensar que un objeto en movimiento necesita una fuerza para seguir moviéndose.', 'Creer que un objeto lanzado «lleva» la fuerza de la mano.', 'Decir que en una curva a rapidez constante la fuerza neta es cero.', 'Confundir masa (inercia, kg) con peso (fuerza, N).'],
    preguntas: [
      { d: 1, kind: 'concepto', tipo: 'Movimiento sin fuerza neta', gen: CV([
        R => { const v = R.pick([5, 8, 12]); return { q: `Un disco de hockey se desliza a ${U(v, 'm/s')} sobre un hielo sin rozamiento. ¿Qué fuerza horizontal hace falta para que siga moviéndose a esa velocidad?`, ok: 'Ninguna: sin fuerza neta mantiene su velocidad.', wr: [{ t: 'Una fuerza constante hacia adelante.', mis: 'fuerza-mov' }, { t: 'Una fuerza que disminuye a medida que avanza.', mis: 'impetu' }, { t: 'Una fuerza igual a su peso, hacia adelante.', mis: 'fuerza-mov' }, { t: 'Una fuerza hacia adelante mayor que la fricción del aire del estadio.', mis: 'fuerza-mov' }], s: 'Primera ley: si nada lo frena, el disco sigue en línea recta con la misma velocidad. Una fuerza hacia adelante lo aceleraría (iría cada vez más rápido).', k: 'disco' + v }; },
        R => { const v = R.pick([3, 7, 10]); return { q: `Una sonda espacial muy lejos de cualquier planeta o estrella viaja a ${U(v, 'km/s')} con los motores apagados. ¿Qué pasa con su movimiento?`, ok: 'Sigue en línea recta a la misma rapidez.', wr: [{ t: 'Se va frenando hasta detenerse, porque nada la empuja.', mis: 'fuerza-mov' }, { t: 'Se detiene de golpe al apagar los motores.', mis: 'fuerza-mov' }, { t: 'Sigue un tiempo y se frena cuando se le acaba el impulso.', mis: 'impetu' }, { t: 'Empieza a moverse en círculos.' }], s: 'Sin fuerzas, la velocidad no cambia. Los motores solo hacen falta para acelerar, frenar o cambiar de dirección.', k: 'sonda' + v }; },
        R => { const m = R.pick([2, 5, 10]); return { q: `Un bloque de ${U(m, 'kg')} se mueve en línea recta con velocidad constante sobre una mesa de aire (sin rozamiento). ¿Cuál es la fuerza neta sobre él?`, ok: 'Cero.', wr: [{ t: `Un poco más de ${m * 10} N hacia adelante, para mantenerlo en movimiento.`, mis: 'fuerza-mov' }, { t: 'Una fuerza pequeña hacia adelante.', mis: 'fuerza-mov' }, { t: `${m * 10} N hacia abajo, su peso.`, mis: 'normal-mg' }, { t: 'Una fuerza que se va gastando.', mis: 'impetu' }], s: 'Velocidad constante significa aceleración cero, así que la fuerza neta es cero. El peso existe, pero la mesa lo equilibra con la normal.', k: 'mesa' + m }; }
      ]) },
      { d: 2, kind: 'concepto', tipo: 'Inercia en el bus y en la curva', gen: CV([
        { q: 'Vas de pie en un tren del Metro de Quito que frena de golpe. Tu cuerpo se va hacia adelante. ¿Por qué?', ok: 'Tu cuerpo tiende a seguir con la velocidad que tenía; el tren frena y tú no.', wr: [{ t: 'Una fuerza te empuja hacia adelante al frenar.', mis: 'fuerza-mov' }, { t: 'El tren te transmite su fuerza hacia adelante.', mis: 'impetu' }, { t: 'La gravedad te jala hacia adelante.' }, { t: 'Al frenar aparece la fuerza de inercia, que es una fuerza real que te empuja.', mis: 'fuerza-mov' }], s: 'Nada te empuja hacia adelante: es tu inercia. El tren (y tus pies con él) frena por el rozamiento; tu tronco sigue moviéndose hasta que algo lo detiene.', k: 'frena' },
        { q: 'Un bus toma una curva hacia la izquierda y los pasajeros se inclinan hacia la derecha. Visto desde la calle, ¿qué explica mejor lo que pasa?', ok: 'Los pasajeros tienden a seguir en línea recta mientras el bus gira hacia la izquierda.', wr: [{ t: 'Una fuerza centrífuga los empuja hacia la derecha.', mis: 'centrifuga' }, { t: 'El bus los empuja hacia la derecha.', mis: 'accion-mismo-cuerpo' }, { t: 'Su peso se inclina hacia la derecha en la curva.', mis: 'masa-peso' }], s: 'Desde la calle no hay ninguna fuerza hacia afuera: cada pasajero tiende a seguir recto (inercia) y el bus gira debajo de él. El asiento o la baranda es lo que lo empuja hacia el centro de la curva.', k: 'curva' },
        { q: 'Un bus arranca de repente y una pasajera que iba de pie se va hacia atrás. ¿Por qué?', ok: 'Su cuerpo tiende a quedarse en reposo mientras el bus acelera hacia adelante.', wr: [{ t: 'El arranque crea una fuerza que la empuja hacia atrás.', mis: 'fuerza-mov' }, { t: 'El aire dentro del bus la empuja hacia atrás.' }, { t: 'Su peso aumenta al arrancar.', mis: 'masa-peso' }], s: 'Por inercia, su cuerpo tiende a seguir en reposo. El piso mueve sus pies hacia adelante y el tronco se queda atrás.', k: 'arranca' },
        { q: 'Una persona sacude una alfombra y el polvo sale despedido. ¿Qué principio lo explica?', ok: 'La inercia: la alfombra se detiene o cambia de sentido y el polvo sigue moviéndose.', wr: [{ t: 'La alfombra le da una fuerza al polvo que lo hace volar después.', mis: 'impetu' }, { t: 'El polvo pesa menos que la alfombra.', mis: 'pesado-cae' }, { t: 'La tercera ley: el polvo empuja a la alfombra.', mis: 'accion-mismo-cuerpo' }], s: 'Cuando la alfombra frena de golpe, el polvo (que ya no está bien sujeto) mantiene su velocidad por inercia y se separa.', k: 'alfombra' }
      ]) },
      { d: 2, kind: 'concepto', tipo: 'Masa e inercia', gen: CV([
        R => { const m = R.pick([2, 5, 20]); return { q: `Un astronauta empuja una caja de ${U(m, 'kg')} en la Luna y otra igual en la Tierra, sobre superficies sin rozamiento. ¿En cuál le cuesta más cambiar su velocidad horizontal?`, ok: 'Le cuesta lo mismo: la inercia depende de la masa, que es igual.', wr: [{ t: 'En la Tierra, porque la caja pesa más.', mis: 'masa-peso' }, { t: 'En la Luna, porque hay menos gravedad.', mis: 'masa-peso' }, { t: 'En la Luna no hay inercia.', mis: 'orbita-sin-g' }], s: 'La inercia es la masa, y la masa no cambia de un lugar a otro. El peso sí cambia, pero el peso es vertical y no se opone al empuje horizontal (sin rozamiento).', k: 'luna' + m }; },
        R => { const a = R.pick([2, 3, 4]); return { q: `Un camión vacío y el mismo camión cargado (con ${a} veces más masa) van a la misma velocidad. ¿Cuál es más difícil de detener?`, ok: 'El cargado, porque tiene más masa (más inercia).', wr: [{ t: 'Los dos igual: van a la misma velocidad.', mis: 'fuerza-mov' }, { t: 'El vacío, porque es más liviano y rebota.' }, { t: 'Depende solo del motor.' }], s: 'A igual velocidad, el de más masa tiene más inercia y necesita más fuerza (o más tiempo) para detenerse.', k: 'camion' + a }; },
        { q: '¿En qué unidad se mide la inercia de un cuerpo?', ok: 'En kilogramos (kg): la inercia es la masa.', wr: [{ t: 'En newtons (N): la inercia es una fuerza.', mis: 'masa-peso' }, { t: 'En m/s: depende de la velocidad.', mis: 'impetu' }, { t: 'En kg·m/s: es el momento lineal.', mis: 'impetu' }], s: 'La inercia es la resistencia a cambiar de velocidad y se mide con la masa, en kg. No es una fuerza ni depende de la velocidad.', k: 'unidad' }
      ]) },
      { d: 2, kind: 'concepto', tipo: 'Trayectoria al soltar', gen: CV([
        { q: 'Una bola rueda dentro de un tubo curvo (en forma de media circunferencia) sobre una mesa horizontal sin rozamiento. Al salir del tubo, ¿qué camino sigue sobre la mesa?', ok: 'Una línea recta, tangente a la curva en el punto de salida.', wr: [{ t: 'Sigue curvándose un rato y después se endereza.', mis: 'impetu' }, { t: 'Sale hacia afuera, alejándose del centro de la curva en dirección radial.', mis: 'centrifuga' }, { t: 'Una espiral que se abre.', mis: 'centrifuga' }], s: 'Fuera del tubo ya nada la desvía: sigue en línea recta con la velocidad que tenía, que era tangente a la curva. No «guarda» la curva ni sale disparada hacia afuera.', k: 'tubo' },
        { q: 'Una atleta de lanzamiento de martillo gira con el martillo y lo suelta. Visto desde arriba, justo después de soltarlo, ¿en qué dirección se mueve el martillo?', ok: 'Tangente a la circunferencia que describía, en línea recta (vista desde arriba).', wr: [{ t: 'Radialmente hacia afuera, alejándose de la atleta.', mis: 'centrifuga' }, { t: 'Sigue girando alrededor de la atleta un momento.', mis: 'impetu' }, { t: 'Hacia la atleta, porque la cadena lo jalaba hacia ella.' }], s: 'Al soltarlo desaparece la fuerza de la cadena (que apuntaba al centro). El martillo conserva la velocidad que tenía, tangente al círculo, y sigue en esa dirección (además cae por la gravedad).', k: 'martillo' },
        { q: 'Un auto toma una curva sobre una placa de hielo donde no hay rozamiento. ¿Qué hace?', ok: 'Sigue en línea recta con la velocidad que traía, aunque gire el volante.', wr: [{ t: 'Toma la curva normalmente, solo que más despacio.', mis: 'impetu' }, { t: 'Sale disparado hacia afuera de la curva, en dirección radial.', mis: 'centrifuga' }, { t: 'Se detiene en seco.', mis: 'fuerza-mov' }], s: 'Para curvar el camino hace falta una fuerza hacia el centro, que normalmente da el rozamiento de las llantas. Sin rozamiento no hay esa fuerza: el auto sigue recto por inercia.', k: 'hielo' },
        { q: 'Haces girar una piedra atada a una cuerda en un círculo horizontal y la cuerda se rompe. Visto desde arriba, ¿hacia dónde sale la piedra?', ok: 'En línea recta, tangente al círculo donde se rompió la cuerda.', wr: [{ t: 'Hacia afuera, alejándose del centro.', mis: 'centrifuga' }, { t: 'Sigue un tramo en círculo y luego en recta.', mis: 'impetu' }, { t: 'Hacia el centro del círculo.' }], s: 'Sin la tensión de la cuerda no hay fuerza horizontal: la piedra sigue con la velocidad que tenía, que era tangente al círculo.', k: 'piedra' }
      ]) },
      { d: 3, kind: 'concepto', tipo: 'Velocidad constante con rozamiento', gen: CV([
        R => { const F = R.pick([20, 30, 45, 60]), m = R.pick([10, 15, 20]); return { q: `Empujas una caja de ${U(m, 'kg')} con una fuerza horizontal de ${U(F, 'N')} y la caja avanza con velocidad constante. ¿Cuánto vale el rozamiento?`, fig: { kind: 'dcl', suelo: 1, m: 'm', fuerzas: [{ a: 0, l: 'F', m: 0.6 }, { a: 180, l: 'f_k', m: 0.6 }, { a: 90, l: 'N', m: 0.7 }, { a: 270, l: 'mg', m: 0.7 }] }, ok: `$${Ui(F, 'N')}$, opuesto al movimiento.`, wr: [{ t: `Menos de ${F} N; si no, la caja no avanzaría.`, mis: 'fuerza-mov' }, { t: `Más de ${F} N.` }, { t: '0 N, porque la caja se mueve.', mis: 'fuerza-mov' }, { t: `$${Ui(m * 10, 'N')}$, igual al peso.`, mis: 'normal-mg' }], s: `Velocidad constante ⇒ aceleración cero ⇒ fuerza neta cero (primera ley). En horizontal: $F - f_k = 0$, así que $f_k = ${Ui(F, 'N')}$. Si el empuje fuera mayor que el rozamiento, la caja aceleraría.`, k: 'caja' + F + m }; },
        R => { const F = R.pick([800, 1200, 1500]); return { q: `Un auto va por una carretera recta a ${U(90, 'km/h')} constantes. El motor y las llantas producen una fuerza hacia adelante de ${U(F, 'N')}. ¿Cuánto vale la suma de las fuerzas de resistencia (aire y suelo)?`, ok: `$${Ui(F, 'N')}$, hacia atrás.`, wr: [{ t: `Menos de ${F} N; por eso el auto avanza.`, mis: 'fuerza-mov' }, { t: '0 N, porque va a velocidad constante.', mis: 'fuerza-mov' }, { t: `Más de ${F} N.` }], s: 'Con velocidad constante la fuerza neta es cero: la fuerza hacia adelante y las resistencias se equilibran. El auto no necesita una fuerza neta para mantener su velocidad.', fig: { kind: 'dcl', suelo: 1, m: 'auto', fuerzas: [{ a: 0, l: 'F', m: 0.6 }, { a: 180, l: 'f', m: 0.6 }, { a: 90, l: 'N', m: 0.6 }, { a: 270, l: 'mg', m: 0.6 }] }, k: 'auto' + F }; }
      ]) },
      { d: 1, kind: 'problema', tipo: 'Velocidad sin fuerza neta', gen: R => {
        const v = R.pick([4, 6, 8, 10, 12, 15]), t = R.pick([3, 5, 10, 20]), m = R.pick([0.2, 0.5, 2, 5]);
        const ctx = R.pick([['un disco de hockey', 'sobre hielo sin rozamiento'], ['un bloque', 'sobre una mesa de aire sin rozamiento'], ['una nave espacial', 'lejos de todo planeta, con los motores apagados']]);
        return X(NUM(v, 'm/s', [{ v: 0, mis: 'fuerza-mov' }, { v: v / 2, mis: 'impetu' }, { v: v * t, mis: 'impetu' }, { v: v / t, mis: 'impetu' }]), {
          q: `${ctx[0][0].toUpperCase() + ctx[0].slice(1)} de ${U(m, 'kg')} se mueve a ${U(v, 'm/s')} ${ctx[1]}. Ninguna fuerza horizontal actúa sobre él. ¿Cuál es su rapidez ${U(t, 's')} después?`,
          sol: { datos: ['v_0 = ' + D(v, 'm/s'), '\\textstyle\\sum F_x = 0'], incog: 'v', principio: 'Primera ley: sin fuerza neta no hay aceleración, así que la velocidad no cambia.', pasos: [['\\textstyle\\sum F_x = m\\,a_x = 0 \\Rightarrow a_x = 0'], ['v = v_0 + a\\,t = v_0']], res: 'v = ' + D(v, 'm/s'), verif: 'La masa y el tiempo no influyen: sin fuerza neta, la velocidad se mantiene.' }, key: 'nf' + v + t + m + ctx[0] });
      } }
    ]
  };

  // ---------- 1.2 Vectores ----------
  const TRIPLE = [[3, 4, 5], [6, 8, 10], [9, 12, 15], [12, 16, 20], [15, 20, 25], [30, 40, 50], [5, 12, 13], [8, 15, 17]];
  C.f12 = {
    pista: 'Los vectores se suman con dirección: mismo sentido se suman, opuestos se restan, perpendiculares con Pitágoras; en general, por componentes.',
    objetivo: ['Distinguir escalares de vectores', 'Sumar vectores en la misma línea, perpendiculares y por componentes', 'Hallar la fuerza neta y escribir direcciones como rumbos (N 37° E)'],
    teoria: BOARD({
      idea: '<p>Un <b>escalar</b> tiene solo tamaño (masa, tiempo, energía). Un <b>vector</b> tiene tamaño y dirección (desplazamiento, velocidad, aceleración, fuerza); se escribe con flecha: $\\vec{F}$. La <b>fuerza neta</b> es la suma vectorial de todas las fuerzas sobre un cuerpo.</p>',
      ley: 'Componentes: $A_x = A\\cos\\theta$, $A_y = A\\sen\\theta$ (θ desde el eje x). Suma: $R_x = A_x + B_x$, $R_y = A_y + B_y$; $|\\vec{R}| = \\sqrt{R_x^2 + R_y^2}$. Con vectores unitarios: $\\vec{A} = A_x\\,\\hat{\\imath} + A_y\\,\\hat{\\jmath}$.',
      si: '<p>Gráfico: punta con cola (uno detrás de otro) o paralelogramo (los dos desde el mismo punto). Analítico: por componentes, que es lo que se usa en el examen.</p>',
      no: '<p>No sumes las magnitudes como números si los vectores no apuntan en la misma dirección: 3 N + 4 N perpendiculares dan 5 N, no 7 N.</p>',
      unid: '<p>La resultante tiene la misma unidad que los vectores que sumas. Los rumbos se escriben desde el norte o el sur hacia el este o el oeste: N 37° E es «37° al este del norte».</p>',
      extra: '<h4>Rango de la resultante</h4><p>Para dos vectores de tamaños A y B: $|A - B| \\le R \\le A + B$. El máximo es cuando van en el mismo sentido y el mínimo, en sentidos opuestos.</p>'
    }),
    ej: [[1, 4], [3, 9], [5, 2]],
    errores: ['Sumar magnitudes como números cuando los vectores tienen direcciones distintas.', 'Usar seno para la componente x cuando el ángulo se mide desde el eje x.', 'Olvidar el signo de una componente que apunta hacia el oeste o hacia el sur.', 'Confundir N 37° E con E 37° N.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Fuerzas en la misma línea', micro: 'vectores', gen: R => {
        const a = R.pick([20, 30, 40, 50, 60, 80]), b = R.pick([10, 15, 25, 35]), same = R.int(0, 1) === 1;
        if (!same && b >= a) return null;   // si gana el otro equipo, la respuesta no es «hacia el este»
        const ans = same ? a + b : a - b;
        const who = R.pick([['Dos personas empujan un carro', 'empuja'], ['Dos perros jalan un trineo', 'jala'], ['Dos remolcadores mueven un bote', 'jala']]);
        return X(NUM(ans, 'N', [{ v: same ? a - b : a + b, mis: 'vec-suma' }, { v: Math.sqrt(a * a + b * b), mis: 'vec-suma' }, { v: (a + b) / 2, mis: 'vec-suma' }]), {
          q: same ? `${who[0]}: uno ${who[1]} con ${U(a, 'N')} y el otro con ${U(b, 'N')}, los dos hacia el este. ¿Cuánto vale la fuerza neta que ejercen?` : `En un juego de tira y afloja, un equipo jala hacia el este con ${U(a, 'N')} y el otro hacia el oeste con ${U(b, 'N')}. ¿Cuánto vale la fuerza neta sobre la cuerda?`,
          fig: same ? { kind: 'vec', vs: [{ x: a / 10, y: 0, l: 'F_1' }, { x: b / 10, y: 0, l: 'F_2' }], modo: 'cola', grid: false, alt: 'Dos fuerzas hacia el este dibujadas punta con cola' } : { kind: 'dcl', cuerpo: 'punto', fuerzas: [{ a: 0, l: 'F_1', m: a / 100 }, { a: 180, l: 'F_2', m: b / 100 }], alt: 'Una fuerza hacia el este y otra hacia el oeste' },
          sol: { datos: ['F_1 = ' + D(a, 'N') + '\\ (\\text{este})', 'F_2 = ' + D(b, 'N') + '\\ (\\text{' + (same ? 'este' : 'oeste') + '})'], incog: 'F_{neta}', principio: 'En la misma línea, los vectores se suman con signo: positivo hacia el este.', pasos: [['F_{neta} = F_1 ' + (same ? '+' : '-') + ' F_2'], ['F_{neta} = ' + D(a, 'N') + (same ? ' + ' : ' - ') + D(b, 'N')]], res: 'F_{neta} = ' + D(ans, 'N') + '\\ \\text{hacia el este}', verif: 'La resultante está entre ' + Math.abs(a - b) + ' N y ' + (a + b) + ' N ✓' }, conv: 'Convención: positivo hacia el este.', key: 'lin' + a + b + same });
      } },
      { d: 2, kind: 'problema', tipo: 'Vectores perpendiculares', micro: 'vectores', gen: R => {
        const ctx = R.pick([['N', 'Dos fuerzas perpendiculares actúan sobre un mismo punto', 'F'], ['m', 'Un excursionista camina hacia el este y luego hacia el norte', 'd'], ['m/s', 'Una lancha avanza respecto al agua mientras el río la arrastra en dirección perpendicular', 'v']]);
        const [a, b, c] = R.pick(TRIPLE.slice(0, 6)), k = ctx[2] === 'v' || c > 20 ? 1 : R.pick([1, 10]), A = a * k, B = b * k, Cc = c * k;
        if (ctx[2] === 'v' && c > 10) return null;   // ríos y lanchas con rapideces reales
        return X(NUM(Cc, ctx[0], [{ v: A + B, mis: 'vec-suma' }, { v: B - A, mis: 'vec-suma' }, { v: A * A + B * B, mis: 'cuadrado' }]), {
          q: ctx[2] === 'F' ? `${ctx[1]}: ${U(A, 'N')} hacia el este y ${U(B, 'N')} hacia el norte. ¿Cuál es la magnitud de la fuerza neta?` : ctx[2] === 'd' ? `${ctx[1]}: ${U(A, 'm')} al este y ${U(B, 'm')} al norte. ¿Cuál es la magnitud de su desplazamiento total?` : `${ctx[1]}: la lancha va a ${U(A, 'm/s')} hacia el norte respecto al agua y la corriente la lleva a ${U(B, 'm/s')} hacia el este. ¿Cuál es la magnitud de su velocidad respecto a la orilla?`,
          fig: { kind: 'vec', vs: ctx[2] === 'v' ? [{ x: 0, y: a, l: 'v_l' }, { x: b, y: 0, l: 'v_r' }] : [{ x: a, y: 0, l: ctx[2] === 'F' ? 'F_1' : 'd_1' }, { x: 0, y: b, l: ctx[2] === 'F' ? 'F_2' : 'd_2' }], modo: ctx[2] === 'F' ? 'paralelogramo' : 'cola', res: 'R', c: ctx[2] === 'v' ? 'V' : ctx[2] === 'F' ? 'F' : 'I', escala: k === 1 ? undefined : false },
          sol: { principio: 'Vectores perpendiculares: la resultante es la hipotenusa del triángulo (Pitágoras).', pasos: [['R = \\sqrt{A^2 + B^2}'], ['R = \\sqrt{(' + D(A, ctx[0]) + ')^2 + (' + D(B, ctx[0]) + ')^2}']], res: 'R = ' + D(Cc, ctx[0]), verif: 'Está entre ' + (B - A) + ' y ' + (A + B) + ' ✓. Sumar ' + A + ' + ' + B + ' = ' + (A + B) + ' sería tratarlos como números.' }, key: 'perp' + A + B + ctx[2] });
      } },
      { d: 2, kind: 'problema', tipo: 'Componentes de una fuerza', micro: 'componentes', gen: R => {
        const th = R.pick([37, 53, 30, 60]), F = R.pick([10, 20, 40, 50, 100, 200]), [s, c] = TRIG[th];
        const askX = th === 30 ? false : th === 60 ? true : R.int(0, 1) === 1, ans = F * (askX ? c : s), oth = F * (askX ? s || 0.87 : c || 0.87);
        const ctx = R.pick(['Una persona jala una maleta con una correa', 'Un niño jala un carrito con una cuerda', 'Un tractor jala un tronco con un cable']);
        return X(NUM(ans, 'N', [{ v: oth, mis: 'cos-sen' }, { v: F, mis: 'componentes' }, { v: F - ans, mis: 'vec-suma' }]), {
          q: `${ctx} que forma ${th}° con la horizontal. La tensión es de ${U(F, 'N')}. ¿Cuánto vale la componente ${askX ? 'horizontal (la que hace avanzar)' : 'vertical (la que jala hacia arriba)'}?`,
          fig: { kind: 'dcl', m: '', suelo: 1, fuerzas: [{ a: th, l: 'T', m: 0.85 }, askX ? { a: 0, l: 'T_x', m: 0.85 * Math.cos(th * Math.PI / 180), dash: true } : { a: 90, l: 'T_y', m: 0.85 * Math.sin(th * Math.PI / 180), dash: true }], arcos: [{ a1: 0, a2: th, l: th + '°' }] },
          sol: { datos: ['T = ' + D(F, 'N'), '\\theta = ' + th + '^{\\circ}'], incog: askX ? 'T_x' : 'T_y', principio: 'Ángulo medido desde la horizontal: $T_x = T\\cos\\theta$, $T_y = T\\sen\\theta$.', pasos: [[askX ? 'T_x = T\\cos\\theta' : 'T_y = T\\sen\\theta'], [(askX ? 'T_x' : 'T_y') + ' = ' + D(F, 'N') + '\\cdot ' + n(askX ? c : s)]], res: (askX ? 'T_x' : 'T_y') + ' = ' + D(ans, 'N'), verif: th === 37 || th === 53 ? `$\\sqrt{${n(F * 0.6)}^2 + ${n(F * 0.8)}^2} = ${n(F)}$ ✓` : 'Cada componente es menor que T ✓' }, key: 'tc' + th + F + askX + ctx });
      } },
      { d: 3, kind: 'pasos', tipo: 'Suma analítica de tres vectores', micro: 'componentes', gen: R => {
        const [rx, ry, r] = R.pick([[30, 40, 50], [40, 30, 50], [60, 80, 100], [80, 60, 100], [24, 7, 25], [12, 16, 20], [16, 12, 20]]), c = R.pick([10, 20, 50]), cx = 0.8 * c, cy = 0.6 * c;
        const ax = rx - cx, by = ry - cy;
        if (ax === 0 || by === 0 || Math.abs(ax) > 120 || Math.abs(by) > 120) return null;
        const dir = (v, p, m) => (v > 0 ? p : m);
        return X(NUM(r, 'N', [{ v: Math.abs(ax) + Math.abs(by) + c, mis: 'vec-suma' }, { v: rx + ry, mis: 'vec-suma' }, { v: r * r, mis: 'cuadrado' }, { v: Math.sqrt((ax + c) * (ax + c) + by * by), mis: 'componentes' }]), {
          q: `Sobre una argolla actúan tres fuerzas: $\\vec{A}$ de ${U(Math.abs(ax), 'N')} hacia el ${dir(ax, 'este', 'oeste')}, $\\vec{B}$ de ${U(Math.abs(by), 'N')} hacia el ${dir(by, 'norte', 'sur')} y $\\vec{C}$ de ${U(c, 'N')} en dirección E 37° N (37° al norte del este). ¿Cuál es la magnitud de la fuerza neta?`,
          fig: { kind: 'dcl', cuerpo: 'punto', ejes: { rot: 0 }, fuerzas: [{ a: ax > 0 ? 0 : 180, l: 'A', m: Math.min(0.9, Math.abs(ax) / 80) }, { a: by > 0 ? 90 : 270, l: 'B', m: Math.min(0.9, Math.abs(by) / 80) }, { a: 37, l: 'C', m: Math.min(0.9, c / 60) }], arcos: [{ a1: 0, a2: 37, l: '37°' }], escala: false },
          sol: { datos: ['\\vec{A} = ' + n(ax) + '\\,\\hat{\\imath}\\un{N}', '\\vec{B} = ' + n(by) + '\\,\\hat{\\jmath}\\un{N}', 'C = ' + D(c, 'N') + ',\\ 37^{\\circ}'], incog: '|\\vec{R}|', principio: 'Suma por componentes: primero todas las x, después todas las y; al final, Pitágoras.', pasos: [['C_x = C\\cos 37^{\\circ} = ' + D(c, 'N') + '\\cdot 0{,}8 = ' + D(cx, 'N'), 'C_y = C\\sen 37^{\\circ} = ' + D(c, 'N') + '\\cdot 0{,}6 = ' + D(cy, 'N')], ['R_x = ' + n(ax) + ' + ' + n(cx) + ' = ' + n(rx) + '\\un{N}', 'R_y = ' + n(by) + ' + ' + n(cy) + ' = ' + n(ry) + '\\un{N}'], ['|\\vec{R}| = \\sqrt{R_x^2 + R_y^2} = \\sqrt{' + n(rx) + '^2 + ' + n(ry) + '^2}\\un{N}']], res: '|\\vec{R}| = ' + D(r, 'N'), verif: 'En forma vectorial: $\\vec{R} = ' + n(rx) + '\\,\\hat{\\imath} + ' + n(ry) + '\\,\\hat{\\jmath}\\un{N}$; su tamaño es menor que la suma de los tamaños (' + (Math.abs(ax) + Math.abs(by) + c) + ' N) ✓' }, conv: 'Convención: x positivo hacia el este, y positivo hacia el norte.', key: 'tres' + rx + ry + c });
      } },
      { d: 2, kind: 'concepto', tipo: 'Rango de la resultante', micro: 'vectores', gen: R => {
        const a = R.pick([3, 4, 5, 6, 8]), b = a + R.pick([2, 3, 4, 5]), lo = b - a, hi = a + b, ins = R.int(lo + 1, hi - 1), out = hi + R.int(1, 4);
        return X(CON(R, `Puede valer $${ins}\\un{N}$, si forman el ángulo adecuado.`, [{ t: `Puede valer $${out}\\un{N}$, si apuntan en el mismo sentido.`, mis: 'vec-suma' }, { t: `Solo puede valer $${hi}\\un{N}$: las fuerzas siempre se suman.`, mis: 'vec-suma' }, { t: `Puede valer $${Math.max(0, lo - 1) || 0.5}\\un{N}$, si apuntan en sentidos opuestos.`.replace('0.5', '0{,}5'), mis: 'vec-suma' }, { t: `Solo puede valer $${lo}\\un{N}$: siempre se restan.`, mis: 'vec-suma' }]), {
          q: `Sobre un cuerpo actúan solo dos fuerzas, de ${U(a, 'N')} y ${U(b, 'N')}. ¿Cuál de estas afirmaciones sobre la fuerza neta es correcta?`,
          sol: `La resultante de dos vectores está entre $|${b} - ${a}| = ${lo}\\un{N}$ (sentidos opuestos) y $${a} + ${b} = ${hi}\\un{N}$ (mismo sentido). Cualquier valor intermedio se logra con algún ángulo; ${out} N es imposible.`, key: 'rango' + a + b + ins
        });
      } },
      { d: 2, kind: 'grafica', tipo: 'Suma en la cuadrícula', micro: 'vectores', gen: R => {
        const [p, q2, r] = R.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10]]), a1 = R.int(1, p - 1), sgn = R.pick([1, -1]);
        const A = { x: a1, y: q2 - 1 }, B = { x: p - a1, y: 1 };
        if (A.y <= 0) return null;
        return X(NUM(r, 'N', [{ v: Math.hypot(A.x, A.y) + Math.hypot(B.x, B.y), mis: 'vec-suma' }, { v: p + q2, mis: 'vec-suma' }, { v: Math.abs(Math.hypot(A.x, A.y) - Math.hypot(B.x, B.y)) || 1.5, mis: 'vec-suma' }], { d: 1 }), {
          q: 'En la cuadrícula, cada cuadro mide $1\\un{N}$. Las fuerzas $\\vec{A}$ y $\\vec{B}$ están dibujadas punta con cola. ¿Cuál es la magnitud de la resultante $\\vec{R}$?',
          fig: { kind: 'vec', vs: [{ x: A.x, y: A.y, l: 'A' }, { x: B.x, y: B.y, l: 'B' }], modo: 'cola', res: 'R' },
          sol: { principio: 'Cuenta las componentes en la cuadrícula y súmalas: la resultante va de la cola de A a la punta de B.', pasos: [['\\vec{A} = ' + A.x + '\\,\\hat{\\imath} + ' + A.y + '\\,\\hat{\\jmath}', '\\vec{B} = ' + B.x + '\\,\\hat{\\imath} + ' + B.y + '\\,\\hat{\\jmath}'], ['\\vec{R} = ' + p + '\\,\\hat{\\imath} + ' + q2 + '\\,\\hat{\\jmath}', '|\\vec{R}| = \\sqrt{' + p + '^2 + ' + q2 + '^2}\\un{N}']], res: '|\\vec{R}| = ' + D(r, 'N'), verif: 'En el dibujo, la flecha de R mide ' + r + ' cuadros ✓' }, key: 'cuad' + p + q2 + a1 });
      } },
      { d: 1, kind: 'problema', tipo: 'Desplazamiento y rumbo', micro: 'vectores', gen: R => {
        const [a, b, c] = R.pick([[3, 4, 5], [6, 8, 10], [30, 40, 50], [60, 80, 100], [15, 20, 25]]), north = R.int(0, 1) === 1;
        const N1 = north ? a : b, E1 = north ? b : a, ang = north ? 53 : 37;   // ángulo desde el norte hacia el este
        const fmt = (d, an) => `$${d}\\un{m}$, rumbo N ${an}° E`;
        return X(CON(R, fmt(c, ang), [{ t: fmt(a + b, ang), mis: 'vec-suma' }, { t: fmt(c, 90 - ang), mis: 'trig-angulo' }, { t: fmt(a + b, 90 - ang), mis: 'vec-suma' }, { t: `$${c}\\un{m}$, rumbo S ${ang}° O` }]), {
          q: `Un dron vuela ${U(N1, 'm')} hacia el norte y luego ${U(E1, 'm')} hacia el este. ¿Cuál es su desplazamiento (magnitud y rumbo)?`,
          fig: { kind: 'vec', vs: [{ x: 0, y: N1 / (c / 5), l: 'd_1' }, { x: E1 / (c / 5), y: 0, l: 'd_2' }], modo: 'cola', res: 'd', c: 'I', escala: false, grid: false },
          sol: { principio: 'Magnitud con Pitágoras; el rumbo se mide desde el norte hacia el este.', pasos: [['d = \\sqrt{' + N1 + '^2 + ' + E1 + '^2} = ' + c + '\\un{m}'], ['\\tan\\alpha = \\dfrac{\\text{este}}{\\text{norte}} = \\dfrac{' + E1 + '}{' + N1 + '} \\Rightarrow \\alpha = ' + ang + '^{\\circ}']], res: 'd = ' + D(c, 'm') + ',\\ \\text{N } ' + ang + '^{\\circ}\\text{ E}', verif: 'El tramo más largo fue hacia el ' + (E1 > N1 ? 'este, así que el ángulo desde el norte es mayor que 45°' : 'norte, así que el ángulo desde el norte es menor que 45°') + ' ✓' }, key: 'rumbo' + a + north });
      } }
    ]
  };

  // ---------- 1.3 Equilibrio ----------
  C.f13 = {
    pista: 'En equilibrio (reposo o velocidad constante) la suma de fuerzas es cero en cada eje: ΣFx = 0 y ΣFy = 0.',
    objetivo: ['Reconocer el equilibrio estático (reposo) y el dinámico (velocidad constante)', 'Plantear ΣFx = 0 y ΣFy = 0 con un diagrama de cuerpo libre', 'Calcular tensiones de cuerdas y fuerzas en planos inclinados'],
    teoria: BOARD({
      idea: '<p>Un cuerpo está en <b>equilibrio</b> si su aceleración es cero: puede estar quieto (estático) o moverse con velocidad constante en línea recta (dinámico). En los dos casos, las fuerzas se compensan.</p>',
      ley: '$$\\textstyle\\sum F_x = 0 \\qquad \\sum F_y = 0$$ En un plano inclinado conviene girar los ejes: x a lo largo del plano, y perpendicular. Entonces el peso se descompone en $mg\\sen\\theta$ (a lo largo) y $mg\\cos\\theta$ (perpendicular).',
      si: '<p>Objetos colgados de cuerdas, cuerpos quietos en planos, ascensores o autos a velocidad constante, paracaidistas a velocidad terminal.</p>',
      no: '<p>Si la velocidad cambia (arranca, frena o gira), no hay equilibrio: usa la segunda ley. No supongas que la normal es mg: sale de $\\sum F_y = 0$.</p>',
      unid: '<p>Todas las fuerzas en newtons (N). Si te dan la masa en kg, el peso es $mg$ en N.</p>',
      extra: '<h4>Método</h4><p>1) Dibuja el diagrama de cuerpo libre. 2) Elige ejes. 3) Descompón las fuerzas inclinadas. 4) Escribe $\\sum F_x = 0$ y $\\sum F_y = 0$. 5) Despeja.</p>'
    }),
    ej: [[1, 7], [3, 4], [2, 9]],
    errores: ['Suponer que la normal siempre es mg.', 'Creer que para subir a velocidad constante la tensión debe ser mayor que el peso.', 'Repartir el peso entre dos cuerdas sin tener en cuenta el ángulo.', 'Cambiar seno por coseno al descomponer el peso en el plano inclinado.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Tensión de un cable vertical', micro: 'dcl', gen: R => {
        const g = R.pick([10, 9.8]), m = R.pick([2, 3, 5, 8, 10, 12, 25]), W = m * g, ctx = R.pick(['Una lámpara', 'Un letrero', 'Una maceta', 'Un saco de arena']);
        return X(NUM(W, 'N', [{ v: m, mis: 'masa-peso' }, { v: W / 2, mis: 'vec-suma' }, { v: 2 * W, mis: 'vec-suma' }, { v: m * (g === 10 ? 9.8 : 10) }]), {
          q: `${ctx} de ${U(m, 'kg')} cuelga quieta de un solo cable vertical. ¿Cuál es la tensión del cable?`, g,
          fig: { kind: 'dcl', m: 'm', fuerzas: [{ a: 90, l: 'T', m: 0.6 }, { a: 270, l: 'mg', m: 0.6 }] },
          sol: { datos: ['m = ' + D(m, 'kg'), 'g = ' + D(g, 'm/s^2')], incog: 'T', principio: 'Equilibrio estático: $\\sum F_y = 0$.', pasos: [['T - m\\,g = 0'], ['T = m\\,g'], ['T = ' + D(m, 'kg') + '\\cdot ' + D(g, 'm/s^2')]], res: 'T = ' + D(W, 'N'), verif: 'kg·m/s² = N ✓. La masa (' + m + ' kg) no es una fuerza.' }, conv: 'Convención: hacia arriba es positivo.', key: 'tv' + m + g });
      } },
      { d: 2, kind: 'problema', tipo: 'Normal con fuerza inclinada', micro: 'componentes', gen: R => {
        const m = R.pick([5, 8, 10, 12]), F = R.pick([20, 30, 50]), th = R.pick([37, 53, 30]), up = R.int(0, 1) === 1, [s, c] = TRIG[th];
        const Fy = F * s, N = up ? m * 10 - Fy : m * 10 + Fy;
        if (N <= 0) return null;
        return X(NUM(N, 'N', [{ v: m * 10, mis: 'normal-mg' }, { v: up ? m * 10 + Fy : m * 10 - Fy, mis: 'signo' }, { v: up ? m * 10 - F * (c || 0.87) : m * 10 + F * (c || 0.87), mis: 'cos-sen' }]), {
          q: up ? `Una persona jala una caja de ${U(m, 'kg')} con una cuerda que forma ${th}° sobre la horizontal, con una fuerza de ${U(F, 'N')}. La caja no se levanta del piso. ¿Cuánto vale la fuerza normal?` : `Una persona empuja una caja de ${U(m, 'kg')} con una fuerza de ${U(F, 'N')} dirigida ${th}° por debajo de la horizontal. ¿Cuánto vale la fuerza normal del piso?`, g: 10,
          fig: { kind: 'dcl', suelo: 1, m: 'm', fuerzas: [{ a: up ? th : 180 + th, l: 'F', m: 0.7 }, { a: 90, l: 'N', m: N / (m * 10) * 0.6 }, { a: 270, l: 'mg', m: 0.6 }], arcos: up ? [{ a1: 0, a2: th, l: th + '°' }] : [] },
          sol: { datos: ['m = ' + D(m, 'kg'), 'F = ' + D(F, 'N'), '\\theta = ' + th + '^{\\circ}'], incog: 'N', principio: 'En vertical no hay aceleración: $\\sum F_y = 0$. La componente vertical de F ' + (up ? 'ayuda a sostener la caja' : 'la aprieta contra el piso') + '.', pasos: [[up ? 'N + F\\sen\\theta - m\\,g = 0' : 'N - F\\sen\\theta - m\\,g = 0'], [up ? 'N = m\\,g - F\\sen\\theta' : 'N = m\\,g + F\\sen\\theta'], ['N = ' + D(m * 10, 'N') + (up ? ' - ' : ' + ') + D(F, 'N') + '\\cdot ' + n(s)]], res: 'N = ' + D(N, 'N'), verif: 'La normal ' + (up ? 'disminuye' : 'aumenta') + ' respecto a mg = ' + m * 10 + ' N, como se espera ✓' }, conv: 'Convención: hacia arriba es positivo.', key: 'nf' + m + F + th + up });
      } },
      { d: 2, kind: 'problema', tipo: 'Bloque quieto en un plano inclinado', micro: 'trig', gen: R => {
        const th = R.pick([37, 37, 30]), m = R.pick([2, 4, 5, 10, 20]), [s, c] = TRIG[th], askN = th === 30 ? false : R.int(0, 1) === 1, mg = m * 10;
        const ans = askN ? mg * c : mg * s;
        return X(NUM(ans, 'N', [{ v: mg, mis: 'normal-mg' }, { v: askN ? mg * s : mg * (c || 0.87), mis: 'cos-sen' }, { v: askN ? m * c : m * s, mis: 'masa-peso' }]), {
          q: `Un bloque de ${U(m, 'kg')} está quieto sobre un plano inclinado ${th}°. ¿Cuánto vale ${askN ? 'la fuerza normal' : 'la fuerza de rozamiento estático que lo sostiene'}?`, g: 10,
          fig: { kind: 'plano', ang: th, m: 'm', ejes: 1, fuerzas: [{ l: 'N', dir: 'N' }, { l: 'mg', dir: 'mg', m: 0.7 }, { l: 'f_s', dir: 'arriba', m: 0.45 }] },
          sol: { datos: ['m = ' + D(m, 'kg'), '\\theta = ' + th + '^{\\circ}'], incog: askN ? 'N' : 'f_s', principio: 'Equilibrio con ejes girados: x a lo largo del plano, y perpendicular.', pasos: [[askN ? 'N - m\\,g\\cos\\theta = 0' : 'f_s - m\\,g\\sen\\theta = 0'], [askN ? 'N = m\\,g\\cos\\theta' : 'f_s = m\\,g\\sen\\theta'], [(askN ? 'N' : 'f_s') + ' = ' + D(mg, 'N') + '\\cdot ' + n(askN ? c : s)]], res: (askN ? 'N' : 'f_s') + ' = ' + D(ans, 'N'), verif: 'Las dos componentes del peso cumplen ' + (th !== 30 ? `$${n(mg * s)}^2 + ${n(mg * c)}^2 = ${n(mg)}^2$ ✓` : 'que cada una es menor que mg ✓') }, conv: 'Convención: x positivo hacia arriba del plano.', key: 'pq' + th + m + askN });
      } },
      { d: 3, kind: 'pasos', tipo: 'Cuerpo colgado de dos cuerdas', micro: 'componentes', gen: R => {
        const kind = R.pick(['sim', 'sim', 'asim']);
        if (kind === 'sim') {
          const th = R.pick([37, 53]), s = { 37: 0.6, 53: 0.8 }[th], m = R.pick([2, 3, 4, 6, 8, 12, 24]), W = m * 10, T = W / (2 * s);
          if (!Number.isInteger(T * 2)) return null;
          return X(NUM(T, 'N', [{ v: W / 2, mis: 'vec-suma' }, { v: W / (2 * ({ 37: 0.8, 53: 0.6 }[th])), mis: 'cos-sen' }, { v: W, mis: 'tension-peso' }]), {
            q: `Un adorno de ${U(m, 'kg')} cuelga quieto de dos cuerdas iguales; cada una forma ${th}° con el techo horizontal. ¿Cuál es la tensión de cada cuerda?`, g: 10,
            fig: { kind: 'cuerdas', a1: th, a2: th, m: 'm' },
            sol: { datos: ['m = ' + D(m, 'kg'), '\\theta = ' + th + '^{\\circ}'], incog: 'T', fig: { kind: 'dcl', cuerpo: 'punto', fuerzas: [{ a: 180 - th, l: 'T_1' }, { a: th, l: 'T_2' }, { a: 270, l: 'mg', m: 0.6 }] }, principio: 'Equilibrio en el nudo. Por simetría $T_1 = T_2 = T$; las componentes horizontales se anulan.', pasos: [['\\textstyle\\sum F_y = 0:\\quad 2T\\sen\\theta - m\\,g = 0'], ['T = \\dfrac{m\\,g}{2\\sen\\theta}'], ['T = \\dfrac{' + D(W, 'N') + '}{2\\cdot ' + n(s) + '}']], res: 'T = ' + D(T, 'N'), verif: 'La tensión es mayor que mg/2 = ' + W / 2 + ' N porque las cuerdas están inclinadas ✓' }, conv: 'Convención: hacia arriba y hacia la derecha son positivos.', key: 'sim' + th + m });
        }
        const m = R.pick([5, 10, 15, 20, 25, 50]), W = m * 10, ask1 = R.int(0, 1) === 1, T1 = 0.6 * W, T2 = 0.8 * W, ans = ask1 ? T1 : T2;
        return X(NUM(ans, 'N', [{ v: ask1 ? T2 : T1, mis: 'cos-sen' }, { v: W / 2, mis: 'vec-suma' }, { v: W, mis: 'tension-peso' }]), {
          q: `Un semáforo de ${U(m, 'kg')} cuelga de dos cables: el de la izquierda forma 37° con la horizontal y el de la derecha forma 53°. ¿Cuál es la tensión del cable de la ${ask1 ? 'izquierda' : 'derecha'}?`, g: 10,
          fig: { kind: 'cuerdas', a1: 37, a2: 53, m: 'm' },
          sol: { datos: ['m = ' + D(m, 'kg'), '\\theta_1 = 37^{\\circ}', '\\theta_2 = 53^{\\circ}'], incog: ask1 ? 'T_1' : 'T_2', principio: 'Equilibrio del nudo en x y en y.', pasos: [['\\textstyle\\sum F_x = 0:\\quad T_2\\cos 53^{\\circ} - T_1\\cos 37^{\\circ} = 0 \\Rightarrow 0{,}6\\,T_2 = 0{,}8\\,T_1', '\\textstyle\\sum F_y = 0:\\quad T_1\\sen 37^{\\circ} + T_2\\sen 53^{\\circ} = m\\,g'], ['T_2 = \\tfrac{4}{3}\\,T_1', '0{,}6\\,T_1 + 0{,}8\\cdot\\tfrac{4}{3}\\,T_1 = m\\,g \\Rightarrow \\tfrac{5}{3}\\,T_1 = m\\,g'], ['T_1 = 0{,}6\\cdot ' + D(W, 'N') + ' = ' + D(T1, 'N'), 'T_2 = 0{,}8\\cdot ' + D(W, 'N') + ' = ' + D(T2, 'N')]], res: (ask1 ? 'T_1' : 'T_2') + ' = ' + D(ans, 'N'), verif: `Vertical: $${n(T1)}\\cdot 0{,}6 + ${n(T2)}\\cdot 0{,}8 = ${n(W)}$ ✓. El cable más vertical (53°) carga más.` }, conv: 'Convención: hacia arriba y hacia la derecha son positivos.', key: 'asim' + m + ask1, chk: { eq: [T1 * 0.6 + T2 * 0.8, W] } });
      } },
      { d: 2, kind: 'concepto', tipo: 'Equilibrio dinámico', gen: CV([
        R => { const m = R.pick([400, 600, 800]); return { q: `Un ascensor de ${U(m, 'kg')} sube con velocidad constante. Comparada con su peso, ¿cómo es la tensión del cable?`, fig: { kind: 'asc', v: 'arriba', m: 'm' }, ok: 'Igual al peso.', wr: [{ t: 'Mayor que el peso; si no, no podría subir.', mis: 'fuerza-mov' }, { t: 'Menor que el peso.' }, { t: 'Cero, porque va a velocidad constante.', mis: 'fuerza-mov' }], s: 'Velocidad constante ⇒ a = 0 ⇒ $T - mg = 0$. La tensión solo es mayor que el peso mientras el ascensor ACELERA hacia arriba (al arrancar).', k: 'asc' + m }; },
        R => { const m = R.pick([60, 75, 90]); return { q: `Un paracaidista de ${U(m, 'kg')} (con su equipo) ya cae a velocidad constante. ¿Cuánto vale la fuerza de resistencia del aire sobre él?`, g: 10, ok: `$${Ui(m * 10, 'N')}$, igual a su peso.`, wr: [{ t: `Menos de ${m * 10} N; por eso sigue cayendo.`, mis: 'fuerza-mov' }, { t: '0 N, porque ya no acelera.', mis: 'fuerza-mov' }, { t: `$${Ui(m, 'N')}$, igual a su masa.`, mis: 'masa-peso' }], s: 'A velocidad constante (velocidad terminal) la fuerza neta es cero: el aire lo frena con una fuerza igual a su peso, $mg$. Sigue cayendo por inercia, no porque el peso gane.', k: 'paraca' + m }; },
        { q: 'Un libro está quieto sobre una mesa horizontal y alguien lo presiona hacia abajo con la mano. Comparada con el peso del libro, ¿cómo es la fuerza normal de la mesa?', ok: 'Mayor que el peso: equilibra el peso y el empuje de la mano.', wr: [{ t: 'Igual al peso: la normal siempre es mg.', mis: 'normal-mg' }, { t: 'Menor que el peso.' }, { t: 'Igual al empuje de la mano.', mis: 'accion-mismo-cuerpo' }], s: '$\\sum F_y = 0$: $N - mg - F_{mano} = 0 \\Rightarrow N = mg + F_{mano}$. La normal se ajusta a lo que haga falta.', k: 'libro' }
      ]) },
      { d: 3, kind: 'problema', tipo: 'Plano inclinado con cuerda', micro: 'componentes', gen: R => {
        const th = R.pick([37, 53, 30]), m = R.pick([2, 5, 10, 15, 20]), s = TRIG[th][0], T = m * 10 * s;
        return X(NUM(T, 'N', [{ v: m * 10, mis: 'tension-peso' }, { v: m * 10 * (TRIG[th][1] || 0.87), mis: 'cos-sen' }, { v: m * s, mis: 'masa-peso' }]), {
          q: `Un carrito de ${U(m, 'kg')} se mantiene quieto en una rampa sin rozamiento inclinada ${th}°, sujeto por una cuerda paralela a la rampa. ¿Cuál es la tensión de la cuerda?`, g: 10,
          fig: { kind: 'plano', ang: th, m: 'm', fuerzas: [{ l: 'N', dir: 'N' }, { l: 'mg', dir: 'mg', m: 0.7 }, { l: 'T', dir: 'arriba', m: 0.5 }] },
          sol: { datos: ['m = ' + D(m, 'kg'), '\\theta = ' + th + '^{\\circ}'], incog: 'T', principio: 'Equilibrio a lo largo del plano: la tensión equilibra la componente del peso paralela a la rampa.', pasos: [['T - m\\,g\\sen\\theta = 0'], ['T = m\\,g\\sen\\theta'], ['T = ' + D(m, 'kg') + '\\cdot ' + D(10, 'm/s^2') + '\\cdot ' + n(s)]], res: 'T = ' + D(T, 'N'), verif: 'Con la rampa horizontal (θ = 0) no haría falta cuerda, y con la rampa vertical (θ = 90°) la cuerda cargaría todo el peso: el resultado está entre 0 y ' + m * 10 + ' N ✓' }, conv: 'Convención: positivo hacia arriba de la rampa.', key: 'rc' + th + m });
      } }
    ]
  };

  // ---------- 1.4 Movimiento rectilíneo: MRU, MRUV y gráficas ----------
  C.f14 = {
    pista: 'MRU: d = v·t. MRUV: v = v₀ + a·t, d = v₀·t + ½·a·t², v² = v₀² + 2·a·d. Elige la que tenga los datos que conoces.',
    objetivo: ['Resolver problemas de velocidad constante (MRU) y aceleración constante (MRUV)', 'Elegir la ecuación correcta según los datos', 'Leer gráficas x–t, v–t y a–t: pendiente y área'],
    teoria: BOARD({
      idea: '<p>Cinemática: describe CÓMO se mueve algo, sin preguntar por qué. En línea recta hay dos casos del examen: velocidad constante (MRU) y aceleración constante (MRUV). La aceleración mide cuánto cambia la velocidad cada segundo.</p>',
      ley: 'MRU: $x = x_0 + v\\,t$.<br>MRUV: $$v = v_0 + a\\,t \\qquad x = x_0 + v_0\\,t + \\tfrac{1}{2}a\\,t^2 \\qquad v^2 = v_0^2 + 2a\\,\\Delta x$$',
      si: '<p>Cuando la aceleración es constante. Si no te dan el tiempo, usa $v^2 = v_0^2 + 2a\\,\\Delta x$. Si te dan una gráfica v–t: pendiente = a, área = desplazamiento.</p>',
      no: '<p>No uses estas ecuaciones si la aceleración cambia en el tramo (divídelo en tramos). No mezcles km/h con segundos.</p>',
      unid: '<p>$x$ en m, $t$ en s, $v$ en m/s, $a$ en $\\mathrm{m/s^2}$. Un auto que frena tiene $a$ negativa (con el sentido del movimiento como positivo).</p>',
      extra: '<h4>Gráficas</h4><p>x–t: pendiente = velocidad (recta = MRU; parábola = MRUV). v–t: pendiente = aceleración; área = desplazamiento. a–t: área = cambio de velocidad. Cuando v = 0 un instante, la aceleración puede no ser cero.</p>'
    }),
    ej: [[1, 5], [3, 2], [5, 8]],
    errores: ['Usar 72 km/h como si fueran 72 m/s.', 'Olvidar el ½ o el cuadrado del tiempo en $\\tfrac12 a t^2$.', 'Poner la aceleración de frenado como positiva.', 'Pensar que si v = 0 en un instante, la aceleración también es 0.', 'Leer la gráfica como si fuera el camino.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'MRU con conversión', micro: 'kmh', gen: R => {
        const kmh = R.pick([18, 36, 54, 72, 90, 108]), v = kmh / 3.6, t = R.pick([10, 20, 30, 40, 60, 120]), d = v * t, ask = R.pick(['d', 't']);
        const who = kmh <= 36 ? R.pick(['Un ciclista', 'Un tren del Metro de Quito', 'Un bus']) : R.pick(['Un auto', 'Una moto', 'Un tren']);
        if (ask === 'd') return X(NUM(d, 'm', [{ v: kmh * t, mis: 'kmh' }, { v: kmh * 3.6 * t, mis: 'kmh' }, { v: v / t, mis: 'despeje' }, { v: d / 2, mis: 'mitad' }]), {
          q: `${who} va a ${U(kmh, 'km/h')} constantes durante ${U(t, 's')}. ¿Qué distancia recorre?`,
          sol: { datos: ['v = ' + D(kmh, 'km/h') + ' = ' + D(v, 'm/s'), 't = ' + D(t, 's')], incog: 'd', principio: 'MRU (velocidad constante): $d = v\\,t$, con todo en el SI.', pasos: [['d = v\\,t'], ['d = ' + D(v, 'm/s') + '\\cdot ' + D(t, 's')]], res: 'd = ' + D(d, 'm'), verif: `En km: $${n(kmh)}\\cdot \\dfrac{${t}}{3600} = ${n(d / 1000)}\\un{km}$ ✓` }, key: 'mrud' + kmh + t });
        return X(NUM(t, 's', [{ v: d / kmh, mis: 'kmh' }, { v: d * v, mis: 'despeje' }, { v: v / d * 100, mis: 'despeje' }, { v: d / kmh * 3.6 * 3.6, mis: 'kmh' }]), {
          q: `${who} recorre ${U(d, 'm')} a ${U(kmh, 'km/h')} constantes. ¿Cuánto tiempo tarda?`,
          sol: { datos: ['d = ' + D(d, 'm'), 'v = ' + D(kmh, 'km/h') + ' = ' + D(v, 'm/s')], incog: 't', principio: 'MRU: $d = v\\,t$, con la velocidad en m/s.', pasos: [['d = v\\,t'], ['t = \\dfrac{d}{v}'], ['t = \\dfrac{' + D(d, 'm') + '}{' + D(v, 'm/s') + '}']], res: 't = ' + D(t, 's'), verif: `$${n(v)}\\cdot ${t} = ${n(d)}$ ✓` }, key: 'mrut' + kmh + t });
      } },
      { d: 2, kind: 'problema', tipo: 'MRUV: velocidad o distancia', micro: 'despeje', gen: R => {
        const v0k = R.pick([0, 18, 36, 54, 72]), v0 = v0k / 3.6, a = R.pick([1, 2, 3, 4, 5]), t = R.pick([2, 4, 5, 6, 10]), v = v0 + a * t, d = v0 * t + a * t * t / 2, ask = R.pick(['v', 'd']);
        if (v > 45) return null;
        const who = R.pick(['Un auto', 'Una moto', 'Un tren del Metro']);
        const st = `${who} que va a ${v0k ? U(v0k, 'km/h') : 'partir del reposo'} acelera a ${U(a, 'm/s^2')} durante ${U(t, 's')}.`.replace('va a partir del reposo', 'parte del reposo y');
        if (ask === 'v') return X(NUM(v, 'm/s', [{ v: v0k + a * t, mis: 'kmh' }, { v: a * t, mis: 'signo' }, { v: v0 + a * t * t, mis: 'cuadrado' }, { v: v0 - a * t, mis: 'signo' }]), {
          q: st + ' ¿Qué rapidez tiene al final?',
          sol: { datos: ['v_0 = ' + D(v0, 'm/s'), 'a = ' + D(a, 'm/s^2'), 't = ' + D(t, 's')], incog: 'v', principio: 'MRUV: $v = v_0 + a\\,t$.', pasos: [['v = v_0 + a\\,t'], ['v = ' + D(v0, 'm/s') + ' + ' + D(a, 'm/s^2') + '\\cdot ' + D(t, 's')]], res: 'v = ' + D(v, 'm/s'), verif: `Cada segundo la rapidez sube $${n(a)}\\uf{m}{s}$. En ${t} s sube $${n(a * t)}\\uf{m}{s}$ ✓` }, key: 'mruvv' + v0k + a + t });
        return X(NUM(d, 'm', [{ v: v0k * t + a * t * t / 2, mis: 'kmh' }, { v: v0 * t + a * t * t, mis: 'mitad' }, { v: v0 * t + a * t / 2, mis: 'cuadrado' }, { v: v * t, mis: 'area-pend' }]), {
          q: st + ' ¿Qué distancia recorre en ese tiempo?',
          sol: { datos: ['v_0 = ' + D(v0, 'm/s'), 'a = ' + D(a, 'm/s^2'), 't = ' + D(t, 's')], incog: 'd', principio: 'MRUV: $d = v_0\\,t + \\tfrac12 a\\,t^2$.', pasos: [['d = v_0\\,t + \\tfrac{1}{2}a\\,t^2'], ['d = ' + D(v0, 'm/s') + '\\cdot ' + D(t, 's') + ' + \\tfrac{1}{2}\\cdot ' + D(a, 'm/s^2') + '\\cdot (' + D(t, 's') + ')^2']], res: 'd = ' + D(d, 'm'), verif: `Con la velocidad media: $\\dfrac{${n(v0)} + ${n(v)}}{2}\\cdot ${t} = ${n(d)}$ ✓`, chk: 1 }, key: 'mruvd' + v0k + a + t, chk: { eq: [(v0 + v) / 2 * t, d] } });
      } },
      { d: 2, kind: 'problema', tipo: 'Distancia de frenado', micro: 'cuadrado', gen: R => {
        const kmh = R.pick([36, 54, 72, 90, 108]), v0 = kmh / 3.6, a = R.pick([2, 4, 5, 8, 10]), d = v0 * v0 / (2 * a);
        if (!Number.isInteger(d * 8)) return null;
        return X(NUM(d, 'm', [{ v: v0 / (2 * a), mis: 'cuadrado' }, { v: v0 * v0 / a, mis: 'mitad' }, { v: kmh * kmh / (2 * a), mis: 'kmh' }, { v: v0 * v0 * 2 * a / 100 }]), {
          q: `Un auto va a ${U(kmh, 'km/h')} y frena con una aceleración constante de magnitud ${U(a, 'm/s^2')} hasta detenerse. ¿Qué distancia recorre mientras frena?`,
          sol: { datos: ['v_0 = ' + D(kmh, 'km/h') + ' = ' + D(v0, 'm/s'), 'v = 0', 'a = -' + D(a, 'm/s^2')], incog: 'd', principio: 'No hay tiempo: usa $v^2 = v_0^2 + 2a\\,d$. La aceleración es negativa porque frena.', pasos: [['0 = v_0^2 + 2a\\,d'], ['d = -\\dfrac{v_0^2}{2a} = \\dfrac{v_0^2}{2\\,|a|}'], ['d = \\dfrac{(' + D(v0, 'm/s') + ')^2}{2\\cdot ' + D(a, 'm/s^2') + '}']], res: 'd = ' + D(d, 'm'), verif: `Tarda $t = v_0/|a| = ${L.t(v0 / a)}$ s y $d = \\tfrac{v_0}{2}\\,t = ${n(v0 / 2 * v0 / a)}\\un{m}$ ✓` }, conv: 'Convención: positivo en el sentido del movimiento inicial.', key: 'fren' + kmh + a, chk: { eq: [v0 / 2 * v0 / a, d] } });
      } },
      { d: 2, kind: 'grafica', tipo: 'Gráfica v–t: aceleración o desplazamiento', micro: 'pendiente-area', gen: R => {
        const v1 = R.pick([4, 6, 8, 10, 12]), t1 = R.pick([2, 3, 4]), t2 = t1 + R.pick([2, 3, 4]), t3 = t2 + R.pick([2, 4]), ask = R.pick(['a1', 'a3', 'd']);
        const pts = [[0, 0], [t1, v1], [t2, v1], [t3, 0]], A = v1 * t1 / 2 + v1 * (t2 - t1) + v1 * (t3 - t2) / 2;
        if (ask === 'd') return X(NUM(A, 'm', [{ v: v1 * t3, mis: 'mitad' }, { v: v1 * (t2 - t1), mis: 'area-pend' }, { v: v1, mis: 'graf-altura' }, { v: v1 / t1, mis: 'area-pend' }]), {
          q: `La gráfica muestra la velocidad de un ascensor que sube entre dos pisos. ¿Qué distancia recorre en total?`,
          fig: { kind: 'graf', pts, yl: 'v (m/s)', area: [0, t3] },
          sol: { principio: 'El desplazamiento es el área bajo la gráfica v–t: un trapecio (triángulo + rectángulo + triángulo).', pasos: [['d = \\tfrac{1}{2}\\,t_1 v_1 + (t_2 - t_1)\\,v_1 + \\tfrac{1}{2}(t_3 - t_2)\\,v_1'], ['d = ' + n(v1 * t1 / 2) + ' + ' + n(v1 * (t2 - t1)) + ' + ' + n(v1 * (t3 - t2) / 2) + '\\ \\mathrm{m}']], res: 'd = ' + D(A, 'm'), verif: 'Trapecio: $\\dfrac{(' + t3 + ' + ' + (t2 - t1) + ')}{2}\\cdot ' + v1 + ' = ' + n(A) + '$ ✓' }, key: 'vtd' + v1 + t1 + t2 + t3, chk: { eq: [(t3 + t2 - t1) / 2 * v1, A] } });
        const a = ask === 'a1' ? v1 / t1 : -v1 / (t3 - t2), seg = ask === 'a1' ? `entre 0 s y ${t1} s` : `entre ${t2} s y ${t3} s`;
        if (!Number.isInteger(a * 4)) return null;
        return X(NUM(a, 'm/s^2', [{ v: ask === 'a1' ? v1 : 0, mis: 'graf-altura' }, { v: -a, mis: 'signo' }, { v: ask === 'a1' ? v1 * t1 / 2 : v1 * (t3 - t2) / 2, mis: 'area-pend' }, { v: 0, mis: 'v0-a0' }]), {
          q: `La gráfica muestra la velocidad de un ascensor que sube entre dos pisos. ¿Cuál es su aceleración ${seg}?`,
          fig: { kind: 'graf', pts, yl: 'v (m/s)', pend: ask === 'a1' ? [0, t1] : [t2, t3] },
          sol: { principio: 'En una gráfica v–t, la aceleración es la pendiente del tramo.', pasos: [['a = \\dfrac{\\Delta v}{\\Delta t}'], ['a = \\dfrac{' + (ask === 'a1' ? v1 + ' - 0' : '0 - ' + v1) + '}{' + (ask === 'a1' ? t1 + ' - 0' : t3 + ' - ' + t2) + '}\\uf{m}{s^2}']], res: 'a = ' + D(a, 'm/s^2'), verif: ask === 'a1' ? 'Sube y aumenta su rapidez: a positiva ✓' : 'Sigue subiendo, pero frena: a negativa aunque la velocidad sea positiva ✓' }, conv: 'Convención: hacia arriba es positivo.', key: 'vta' + ask + v1 + t1 + t2 + t3 });
      } },
      { d: 2, kind: 'concepto', tipo: 'Interpretar gráficas de movimiento', micro: 'pendiente-area', gen: CV([
        R => { const t1 = R.pick([2, 3, 4]); return { q: 'La gráfica v–t de la figura es de una pelota lanzada hacia arriba. En el instante en que su velocidad es cero, ¿cuánto vale su aceleración?', fig: { kind: 'graf', pts: [[0, 10 * t1 / 2], [t1 / 2, 0], [t1, -10 * t1 / 2]], yl: 'v (m/s)', ymin: -10 * t1 / 2 }, ok: 'Es igual a la pendiente: $-10\\un{m/s^2}$ (hacia abajo).', wr: [{ t: 'Cero, porque la velocidad es cero.', mis: 'v0-a0' }, { t: 'No se puede saber con la gráfica.', mis: 'graf-altura' }, { t: '$+10\\un{m/s^2}$, porque cambia de sentido.', mis: 'signo-g' }], s: 'La aceleración es la pendiente de la gráfica v–t, y la recta tiene la misma pendiente en todos sus puntos, incluido donde corta el eje. Que v sea cero un instante no hace cero a la aceleración: justo ahí la velocidad está cambiando de positiva a negativa.', k: 'cero' + t1 }; },
        { q: 'Una gráfica x–t de un auto es una curva que se hace cada vez más empinada (como una parábola que sube). ¿Qué describe?', fig: { kind: 'graf', pts: [[0, 0], [1, 1], [2, 4], [3, 9], [4, 16]], yl: 'x (m)' }, ok: 'El auto va cada vez más rápido (acelera).', wr: [{ t: 'El auto sube por una cuesta cada vez más empinada.', mis: 'graf-trayect' }, { t: 'El auto va con velocidad constante.', mis: 'graf-altura' }, { t: 'El auto va cada vez más lento.', mis: 'graf-altura' }], s: 'La pendiente de x–t es la velocidad: si la curva se empina, la velocidad aumenta. No es una cuesta: el eje horizontal es el tiempo.', k: 'parab' },
        { q: 'Dos autos A y B: en la gráfica x–t, la recta de A es más empinada que la de B y ambas empiezan en el mismo punto. ¿Qué se puede afirmar?', ok: 'A va más rápido que B.', wr: [{ t: 'A tiene más aceleración que B.', mis: 'graf-altura' }, { t: 'A va cuesta arriba y B por terreno plano.', mis: 'graf-trayect' }, { t: 'A está más lejos al inicio.', mis: 'graf-altura' }], s: 'Las dos son rectas: velocidad constante, sin aceleración. La pendiente mayor de A significa mayor velocidad.', k: 'dosautos' }
      ]) },
      { d: 3, kind: 'pasos', tipo: 'Encuentro de dos móviles', micro: 'despeje', gen: R => {
        const same = R.int(0, 1) === 1, vA = R.pick([10, 15, 20, 25]), vB = same ? vA - R.pick([5, 10]) : R.pick([5, 10, 15]), t = R.pick([4, 5, 8, 10, 20]);
        if (vB <= 0) return null;
        const Dd = same ? (vA - vB) * t : (vA + vB) * t, ask = R.pick(['t', 'x']), xA = vA * t;
        const ans = ask === 't' ? t : xA;
        const st = same ? `Un auto A va a ${U(vA, 'm/s')} y persigue a un camión B que va en el mismo sentido a ${U(vB, 'm/s')}. Al principio, B está ${U(Dd, 'm')} delante de A.` : `Dos motos parten al mismo tiempo desde dos puntos separados ${U(Dd, 'm')} y van uno hacia el otro: A a ${U(vA, 'm/s')} y B a ${U(vB, 'm/s')}.`;
        const wrongT = same ? Dd / (vA + vB) : Dd / Math.abs(vA - vB || 1);
        return X(NUM(ans, ask === 't' ? 's' : 'm', ask === 't' ? [{ v: wrongT, mis: 'signo' }, { v: Dd / vA, mis: 'despeje' }, { v: Dd / vB }] : [{ v: vA * wrongT, mis: 'signo' }, { v: Dd, mis: 'despeje' }, { v: vB * t }, { v: Dd / 2 }]), {
          q: st + (ask === 't' ? ' ¿Cuánto tardan en encontrarse?' : ' ¿Qué distancia recorre A hasta el encuentro?'),
          sol: { datos: ['v_A = ' + D(vA, 'm/s'), 'v_B = ' + D(vB, 'm/s'), 'D = ' + D(Dd, 'm')], incog: ask === 't' ? 't' : 'x_A', principio: 'MRU para cada uno, con el origen en A. Se encuentran cuando tienen la misma posición.', pasos: [['x_A = v_A\\,t', same ? 'x_B = D + v_B\\,t' : 'x_B = D - v_B\\,t'], ['x_A = x_B \\Rightarrow t = \\dfrac{D}{' + (same ? 'v_A - v_B' : 'v_A + v_B') + '}'], ['t = \\dfrac{' + D(Dd, 'm') + '}{' + (same ? D(vA, 'm/s') + ' - ' + D(vB, 'm/s') : D(vA, 'm/s') + ' + ' + D(vB, 'm/s')) + '} = ' + D(t, 's')].concat(ask === 'x' ? ['x_A = ' + D(vA, 'm/s') + '\\cdot ' + D(t, 's')] : [])], res: (ask === 't' ? 't = ' + D(t, 's') : 'x_A = ' + D(xA, 'm')), verif: `B está en $${same ? Dd + ' + ' + vB + '\\cdot ' + t : Dd + ' - ' + vB + '\\cdot ' + t} = ${xA}\\un{m}$, igual que A ✓` }, conv: 'Convención: positivo en el sentido en que va A; origen en la posición inicial de A.', key: 'enc' + same + vA + vB + t + ask, chk: { t, eq: [same ? Dd + vB * t : Dd - vB * t, xA] } });
      } },
      { d: 3, kind: 'grafica', tipo: 'De la gráfica a la ecuación', micro: 'pendiente-area', gen: R => {
        const v0 = R.pick([2, 4, 6]), a = R.pick([1, 2, 3]), tm = 4, tq = R.pick([6, 8, 10]), x = v0 * tq + a * tq * tq / 2;
        return X(NUM(x, 'm', [{ v: (v0 + a * tq) * tq, mis: 'mitad' }, { v: v0 * tq, mis: 'graf-altura' }, { v: v0 * tq + a * tq * tq, mis: 'mitad' }, { v: (v0 + a * tm) * tq }]), {
          q: `La gráfica v–t muestra los primeros ${tm} s del movimiento de un carro que parte de x = 0. Si mantiene la misma aceleración, ¿qué distancia habrá recorrido a los ${U(tq, 's')}?`,
          fig: { kind: 'graf', pts: [[0, v0], [tm, v0 + a * tm]], yl: 'v (m/s)', pend: [0, tm] },
          sol: { principio: 'De la gráfica: $v_0$ es el corte con el eje y la pendiente es $a$. Luego, MRUV.', pasos: [['v_0 = ' + D(v0, 'm/s'), 'a = \\dfrac{' + (v0 + a * tm) + ' - ' + v0 + '}{' + tm + '} = ' + D(a, 'm/s^2')], ['x = v_0\\,t + \\tfrac{1}{2}a\\,t^2'], ['x = ' + D(v0, 'm/s') + '\\cdot ' + D(tq, 's') + ' + \\tfrac{1}{2}\\cdot ' + D(a, 'm/s^2') + '\\cdot (' + D(tq, 's') + ')^2']], res: 'x = ' + D(x, 'm'), verif: `Área del trapecio hasta ${tq} s: $\\dfrac{${v0} + ${v0 + a * tq}}{2}\\cdot ${tq} = ${n(x)}$ ✓` }, key: 'g2e' + v0 + a + tq, chk: { eq: [(2 * v0 + a * tq) / 2 * tq, x] } });
      } },
      { d: 1, kind: 'concepto', tipo: 'Distancia y desplazamiento', gen: CV([
        R => {
          const a = R.pick([30, 40, 50, 60, 80]), b = R.pick([10, 20]), [s, s2] = R.pick([['este', 'oeste'], ['norte', 'sur']]), qu = R.pick(['Una estudiante camina', 'Un perro corre', 'Un ciclista avanza']);
          const o = (d, x, t) => `Distancia ${U(d, 'm')}; desplazamiento ${U(x, 'm')} hacia el ${t}.`;
          return { q: `${qu} ${U(a, 'm')} hacia el ${s} y luego ${U(b, 'm')} hacia el ${s2}. ¿Cuáles son la distancia recorrida y el desplazamiento?`, ok: o(a + b, a - b, s),
            wr: [{ t: o(a + b, a + b, s), mis: 'dist-despl' }, { t: o(a - b, a + b, s), mis: 'dist-despl' }, { t: o(a - b, a - b, s), mis: 'dist-despl' }],
            s: `Distancia: todo el camino, $${a} + ${b} = ${a + b}\\un{m}$. Desplazamiento: del inicio al final, $${a} - ${b} = ${a - b}\\un{m}$ hacia el ${s}. El regreso suma en la distancia y resta en el desplazamiento.` };
        }
      ]) },
      { d: 2, kind: 'concepto', tipo: 'Velocidad media y rapidez media', gen: CV([
        R => {
          const [L0, t] = R.pick([[400, 80], [400, 100], [200, 40], [300, 60], [240, 60], [800, 200]]), v = L0 / t, [qu, don] = R.pick([['Una atleta da', 'a una pista'], ['Un ciclista da', 'a un parque'], ['Un caballo da', 'a un corral']]);
          const o = (r, x) => `Rapidez media ${U(r, 'm/s')}; velocidad media ${U(x, 'm/s')}.`;
          return { q: `${qu} una vuelta completa ${don} de ${U(L0, 'm')} y termina donde empezó. Tarda ${U(t, 's')}. ¿Cuáles son su rapidez media y su velocidad media?`, ok: o(v, 0),
            wr: [{ t: o(v, v), mis: 'dist-despl' }, { t: o(0, v), mis: 'dist-despl' }, { t: o(t / L0, 0), mis: 'despeje' }],
            s: `Rapidez media: distancia para tiempo, $\\dfrac{${L0}}{${t}} = ${v}\\un{m/s}$. Velocidad media: desplazamiento para tiempo. Terminó donde empezó: el desplazamiento es cero y la velocidad media también.` };
        }
      ]) },
      { d: 2, kind: 'concepto', tipo: '¿Gana o pierde rapidez?', micro: 'signos', gen: CV([
        R => {
          const sv = R.pick([1, -1]), sa = R.pick([1, -1]), v = R.pick([6, 8, 10, 12]), a = R.pick([2, 3]), gana = sv === sa, z = sv > 0 ? 'derecha' : 'izquierda', n1 = x => (x < 0 ? '-' : '') + Math.abs(x), v2 = sv * v + sa * a;
          const o = (l, g) => `Va hacia la ${l} y ${g ? 'gana' : 'pierde'} rapidez.`;
          return { q: `Hacia la derecha es positivo. Un carrito tiene velocidad $${n1(sv * v)}\\un{m/s}$ y aceleración $${n1(sa * a)}\\un{m/s^2}$. ¿Qué hace en ese instante?`, ok: o(z, gana),
            wr: [{ t: o(z, !gana), mis: 'signo' }, { t: o(sv > 0 ? 'izquierda' : 'derecha', gana), mis: 'signo' }, { t: o(sv > 0 ? 'izquierda' : 'derecha', !gana), mis: 'signo' }],
            s: `El signo de la velocidad dice hacia dónde va: hacia la ${z}. Un segundo después, la velocidad es $${n1(sv * v)} ${sa > 0 ? '+' : '-'} ${a} = ${n1(v2)}\\un{m/s}$. El número sin signo pasó de ${v} a ${Math.abs(v2)}: ${gana ? 'gana' : 'pierde'} rapidez.` };
        }
      ]) }
    ]
  };

  // ---------- 1.5 Caída libre y lanzamiento vertical ----------
  C.f15 = {
    pista: 'En caída libre la única fuerza es el peso: a = g hacia abajo en todo momento, también en el punto más alto.',
    objetivo: ['Aplicar MRUV con a = −g a la caída libre y al lanzamiento vertical', 'Calcular tiempos, alturas y velocidades sin calculadora', 'Explicar por qué todos los cuerpos caen igual en el vacío'],
    teoria: BOARD({
      idea: '<p>Si solo actúa el peso (sin aire), todo objeto cae con la misma aceleración: $g \\approx 9{,}8\\uf{m}{s^2}$, y en muchos problemas $10\\uf{m}{s^2}$. No importa si sube, baja o está en el punto más alto: la aceleración siempre es g hacia abajo.</p>',
      ley: 'Con «hacia arriba positivo»: $$v = v_0 - g\\,t \\qquad y = y_0 + v_0\\,t - \\tfrac{1}{2}g\\,t^2 \\qquad v^2 = v_0^2 - 2g\\,(y - y_0)$$ Lanzamiento hacia arriba: $t_{subida} = \\dfrac{v_0}{g}$ y $h_{máx} = \\dfrac{v_0^2}{2g}$.',
      si: '<p>Objetos que caen o se lanzan en vertical cuando el aire se puede despreciar (objetos densos, alturas pequeñas).</p>',
      no: '<p>Una pluma o una hoja de papel en el aire no están en caída libre: el aire importa. En el punto más alto la velocidad es cero, pero la aceleración NO.</p>',
      unid: '<p>Escribe siempre la convención de signos. Con «arriba positivo», $g$ entra como $-10\\uf{m}{s^2}$ aunque el objeto suba.</p>',
      extra: '<h4>Simetría</h4><p>Sin aire, el tiempo de subida es igual al de bajada hasta la misma altura, y la rapidez al volver al punto de partida es la misma con la que se lanzó.</p>'
    }),
    ej: [[1, 3], [4, 6]],
    errores: ['Decir que en el punto más alto la aceleración es cero.', 'Creer que el objeto más pesado cae primero (en el vacío).', 'Olvidar el ½ en $\\tfrac12 g t^2$.', 'Mezclar signos: usar +g subiendo y −g bajando en el mismo problema.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Caída desde el reposo', micro: 'despeje', gen: R => {
        const g = R.pick([10, 10, 9.8]), t = R.pick([1, 2, 3, 4]), ask = R.pick(['v', 'h']), v = g * t, h = g * t * t / 2;
        const ctx = t >= 3 ? R.pick(['Una piedra se suelta desde un puente muy alto', 'Una tuerca se cae desde lo alto de una torre']) : R.pick(['Una piedra se suelta desde un puente', 'Una llave se cae desde un edificio', 'Una pelota se suelta desde un balcón']);
        if (ask === 'v') return X(NUM(v, 'm/s', [{ v: g * t * t, mis: 'cuadrado' }, { v: g * t / 2, mis: 'mitad' }, { v: g, mis: 'v0-a0' }, { v: h, mis: 'despeje' }]), {
          q: `${ctx} y tarda ${U(t, 's')} en llegar abajo. ¿Con qué rapidez llega? (Sin aire.)`, g,
          fig: { kind: 'vert', h0: 1, edificio: 1, hl: 'h' },
          sol: { datos: ['v_0 = 0', 't = ' + D(t, 's'), 'g = ' + D(g, 'm/s^2')], incog: 'v', principio: 'Caída libre: MRUV con aceleración g hacia abajo (aquí usamos abajo positivo).', pasos: [['v = v_0 + g\\,t'], ['v = 0 + ' + D(g, 'm/s^2') + '\\cdot ' + D(t, 's')]], res: 'v = ' + D(v, 'm/s'), verif: 'Cada segundo gana ' + L.t(g) + ' m/s ✓' }, conv: 'Convención: hacia abajo es positivo.', key: 'cl' + g + t + ask });
        return X(NUM(h, 'm', [{ v: g * t * t, mis: 'mitad' }, { v: g * t / 2, mis: 'cuadrado' }, { v: g * t, mis: 'cuadrado' }]), {
          q: `${ctx} y tarda ${U(t, 's')} en llegar abajo. ¿Desde qué altura cayó? (Sin aire.)`, g,
          fig: { kind: 'vert', h0: 1, edificio: 1, hl: 'h = ?' },
          sol: { datos: ['v_0 = 0', 't = ' + D(t, 's'), 'g = ' + D(g, 'm/s^2')], incog: 'h', principio: 'Caída libre desde el reposo: $h = \\tfrac12 g\\,t^2$.', pasos: [['h = v_0\\,t + \\tfrac{1}{2}g\\,t^2'], ['h = \\tfrac{1}{2}\\cdot ' + D(g, 'm/s^2') + '\\cdot (' + D(t, 's') + ')^2']], res: 'h = ' + D(h, 'm'), verif: `Velocidad media: $\\tfrac{0 + ${n(g * t)}}{2}\\cdot ${t} = ${n(h)}$ ✓` }, conv: 'Convención: hacia abajo es positivo.', key: 'cl' + g + t + ask, chk: { eq: [g * t / 2 * t, h] } });
      } },
      { d: 2, kind: 'problema', tipo: 'Altura máxima y tiempo de subida', micro: 'cuadrado', gen: R => {
        const v0 = R.pick([10, 15, 20, 25, 30, 40]), ask = R.pick(['h', 't', 'T']), h = v0 * v0 / 20, t = v0 / 10;
        const ctx = R.pick(['Una pelota se lanza verticalmente hacia arriba', 'Un malabarista lanza una bola hacia arriba', 'Desde el suelo se dispara una bengala verticalmente']);
        const ans = ask === 'h' ? h : ask === 't' ? t : 2 * t, u = ask === 'h' ? 'm' : 's';
        return X(NUM(ans, u, ask === 'h' ? [{ v: v0 * v0 / 10, mis: 'mitad' }, { v: v0 / 20, mis: 'cuadrado' }, { v: v0 * t, mis: 'mitad' }] : [{ v: ask === 't' ? 2 * t : t, mis: 'mitad' }, { v: v0 * 10, mis: 'despeje' }, { v: v0 / 5 * 2, mis: 'mitad' }]), {
          q: `${ctx} con ${U(v0, 'm/s')}. ${ask === 'h' ? '¿Qué altura máxima alcanza sobre el punto de lanzamiento?' : ask === 't' ? '¿Cuánto tarda en llegar al punto más alto?' : '¿Cuánto tiempo pasa hasta que vuelve al punto de lanzamiento?'} (Sin aire.)`, g: 10,
          fig: { kind: 'vert', v0: 1, dir: 'arriba', ghost: 1 },
          sol: { datos: ['v_0 = ' + D(v0, 'm/s'), 'g = ' + D(10, 'm/s^2')], incog: ask === 'h' ? 'h_{máx}' : ask === 't' ? 't_s' : 't_{total}', principio: 'En el punto más alto $v = 0$ (pero $a = -g$).', pasos: ask === 'h' ? [['v^2 = v_0^2 - 2g\\,h'], ['0 = v_0^2 - 2g\\,h_{máx} \\Rightarrow h_{máx} = \\dfrac{v_0^2}{2g}'], ['h_{máx} = \\dfrac{(' + D(v0, 'm/s') + ')^2}{2\\cdot ' + D(10, 'm/s^2') + '}']] : [['v = v_0 - g\\,t'], ['0 = v_0 - g\\,t_s \\Rightarrow t_s = \\dfrac{v_0}{g}'], ['t_s = \\dfrac{' + D(v0, 'm/s') + '}{' + D(10, 'm/s^2') + '} = ' + D(t, 's')].concat(ask === 'T' ? ['t_{total} = 2\\,t_s'] : [])], res: (ask === 'h' ? 'h_{máx} = ' : ask === 't' ? 't_s = ' : 't_{total} = ') + D(ans, u), verif: ask === 'h' ? `Con el tiempo de subida (${L.t(t)} s): $\\tfrac{${v0}}{2}\\cdot ${n(t)} = ${n(h)}\\un{m}$ ✓` : 'Por simetría, sube y baja en el mismo tiempo ✓' }, conv: 'Convención: hacia arriba es positivo.', key: 'vert' + v0 + ask, chk: { eq: [v0 / 2 * t, h] } });
      } },
      { d: 2, kind: 'concepto', tipo: 'El punto más alto', gen: CV([
        R => { const v0 = R.pick([10, 15, 20]); return { q: `Una pelota se lanza hacia arriba con ${U(v0, 'm/s')}. En el punto más alto de su recorrido, ¿cuánto valen su velocidad y su aceleración? (Sin aire.)`, g: 10, fig: { kind: 'vert', v0: 1, dir: 'arriba', ghost: 1 }, ok: 'Velocidad cero; aceleración $10\\un{m/s^2}$ hacia abajo.', wr: [{ t: 'Velocidad cero y aceleración cero.', mis: 'a0-cima' }, { t: `Velocidad $${v0}\\un{m/s}$ y aceleración cero.`, mis: 'a0-cima' }, { t: 'Velocidad cero; aceleración hacia arriba.', mis: 'signo-g' }], s: 'En el punto más alto la velocidad cambia de hacia arriba a hacia abajo: es cero solo un instante. El peso sigue actuando, así que la aceleración es g hacia abajo todo el tiempo. Si fuera cero, la pelota se quedaría flotando allí.', k: 'cima' + v0 }; },
        { q: 'Una pelota lanzada hacia arriba va subiendo (ya salió de la mano). Sin aire, ¿qué fuerzas actúan sobre ella?', ok: 'Solo su peso, hacia abajo.', wr: [{ t: 'Su peso hacia abajo y la fuerza del lanzamiento hacia arriba.', mis: 'impetu' }, { t: 'Una fuerza hacia arriba que va disminuyendo.', mis: 'impetu' }, { t: 'Ninguna: por eso sube.', mis: 'fuerza-mov' }], s: 'La mano solo empuja mientras la toca. Después, la pelota sube por su velocidad (inercia) y el peso la va frenando.', k: 'subiendo' }
      ]) },
      { d: 2, kind: 'concepto', tipo: 'Pesados y livianos', gen: CV([
        R => { const m1 = R.pick([1, 2, 5]), m2 = m1 * R.pick([5, 10]); return { q: `En una cámara de vacío se sueltan a la vez, desde la misma altura, una esfera de ${U(m1, 'kg')} y otra de ${U(m2, 'kg')}. ¿Cuál llega primero al piso?`, ok: 'Llegan al mismo tiempo.', wr: [{ t: `La de ${m2} kg, porque pesa más.`, mis: 'pesado-cae' }, { t: `La de ${m1} kg, porque tiene menos inercia.`, mis: 'pesado-cae' }, { t: 'Ninguna cae: en el vacío no hay gravedad.', mis: 'orbita-sin-g' }], s: `La de ${m2} kg recibe más fuerza, pero también tiene más masa: $a = \\dfrac{mg}{m} = g$ para las dos. En el vacío no hay aire que las distinga.`, k: 'vacio' + m1 + m2 }; },
        { q: 'En la Luna (sin atmósfera), un astronauta suelta a la vez un martillo y una pluma desde la misma altura. ¿Qué pasa?', ok: 'Caen juntos y llegan al mismo tiempo.', wr: [{ t: 'El martillo llega primero, porque es más pesado.', mis: 'pesado-cae' }, { t: 'La pluma flota, porque en la Luna no hay gravedad.', mis: 'orbita-sin-g' }, { t: 'La pluma cae más despacio por su forma.', mis: 'pesado-cae' }], s: 'Sin aire, todos los objetos caen con la misma aceleración (en la Luna, unos 1,6 m/s²). En la Tierra la pluma cae lento por la resistencia del aire, no por su masa.', k: 'luna' },
        { q: 'En el aire, una hoja de papel extendida cae más despacio que la misma hoja hecha una bola. ¿Por qué?', ok: 'Extendida tiene más área y el aire la frena más.', wr: [{ t: 'Hecha bola pesa más.', mis: 'pesado-cae' }, { t: 'Extendida tiene menos masa.', mis: 'masa-peso' }, { t: 'La gravedad atrae más a la bola.', mis: 'pesado-cae' }], s: 'Es la misma hoja: misma masa y mismo peso. La diferencia es la resistencia del aire, que depende del área expuesta. En el vacío caerían igual.', k: 'hoja' }
      ]) },
      { d: 3, kind: 'pasos', tipo: 'Lanzamiento hacia arriba desde un edificio', micro: 'signos', gen: R => {
        const v0 = R.pick([5, 10, 15, 20]), t = R.pick([3, 4, 5, 6]), h0 = 5 * t * t - v0 * t, ask = R.pick(['t', 'v']);
        if (h0 <= 0 || h0 > 120) return null;
        const vf = v0 - 10 * t;
        return X(NUM(ask === 't' ? t : Math.abs(vf), ask === 't' ? 's' : 'm/s', ask === 't' ? [{ v: v0 / 10, mis: 'a0-cima' }, { v: 2 * v0 / 10, mis: 'signo' }, { v: Math.sqrt(2 * h0 / 10), mis: 'signo-g' }, { v: t + v0 / 10 }] : [{ v: v0 + 10 * t, mis: 'signo-g' }, { v: v0, mis: 'signo' }, { v: Math.sqrt(2 * 10 * h0), mis: 'signo' }, { v: 10 * t }]), {
          q: `Desde la azotea de un edificio de ${U(h0, 'm')} se lanza una piedra verticalmente hacia arriba con ${U(v0, 'm/s')}. ${ask === 't' ? '¿Cuánto tarda en llegar al suelo?' : '¿Con qué rapidez llega al suelo?'} (Sin aire.)`, g: 10,
          fig: { kind: 'vert', h0: 1, v0: 1, dir: 'arriba', edificio: 1, hl: L.t(h0) + ' m' },
          sol: { datos: ['y_0 = ' + D(h0, 'm'), 'v_0 = +' + D(v0, 'm/s'), 'a = -' + D(10, 'm/s^2'), 'y = 0'], incog: ask === 't' ? 't' : '|v|', principio: 'Un solo MRUV desde que sale hasta el suelo, con $a = -g$ todo el tiempo (sube, se detiene y baja).', pasos: [['y = y_0 + v_0\\,t - \\tfrac{1}{2}g\\,t^2'], ['0 = ' + n(h0) + ' + ' + n(v0) + '\\,t - 5\\,t^2 \\Rightarrow 5t^2 - ' + n(v0) + 't - ' + n(h0) + ' = 0', 't = ' + D(t, 's') + '\\ (\\text{la raíz positiva})'].concat(ask === 'v' ? [] : []), ask === 'v' ? ['v = v_0 - g\\,t = ' + n(v0) + ' - 10\\cdot ' + t + ' = ' + n(vf) + '\\uf{m}{s}'] : ['\\text{Comprobación: } 5\\cdot ' + t + '^2 - ' + v0 + '\\cdot ' + t + ' - ' + h0 + ' = 0']], res: ask === 't' ? 't = ' + D(t, 's') : '|v| = ' + D(-vf, 'm/s'), verif: `Con energía: $v^2 = v_0^2 + 2g\\,h_0 = ${v0 * v0} + ${20 * h0} = ${vf * vf}$, así que $|v| = ${-vf}\\uf{m}{s}$ ✓` }, conv: 'Convención: hacia arriba es positivo; origen en el suelo.', key: 'edif' + v0 + t + ask, chk: { t, eq: [vf * vf, v0 * v0 + 20 * h0] } });
      } },
      { d: 2, kind: 'problema', tipo: 'Lanzamiento hacia abajo', micro: 'cuadrado', gen: R => {
        const [v0, vf] = R.pick([[10, 20], [5, 15], [10, 30], [20, 30], [5, 25], [15, 25]]), h = (vf * vf - v0 * v0) / 20, ask = R.pick(['v', 'h']);
        return X(NUM(ask === 'v' ? vf : h, ask === 'v' ? 'm/s' : 'm', ask === 'v' ? [{ v: Math.sqrt(Math.abs(v0 * v0 - 20 * h)) || v0 / 2, mis: 'signo-g' }, { v: v0 + Math.sqrt(20 * h), mis: 'cuadrado' }, { v: v0 * v0 + 20 * h, mis: 'cuadrado' }] : [{ v: (vf * vf - v0 * v0) / 10, mis: 'mitad' }, { v: (vf - v0) * (vf - v0) / 20, mis: 'cuadrado' }, { v: (vf * vf + v0 * v0) / 20, mis: 'signo-g' }]), {
          q: ask === 'v' ? `Desde una ventana a ${U(h, 'm')} del suelo se lanza una pelota verticalmente hacia abajo con ${U(v0, 'm/s')}. ¿Con qué rapidez llega al suelo? (Sin aire.)` : `Se lanza una pelota verticalmente hacia abajo con ${U(v0, 'm/s')} y llega al suelo con ${U(vf, 'm/s')}. ¿Desde qué altura se lanzó? (Sin aire.)`, g: 10,
          fig: { kind: 'vert', h0: 1, v0: v0 ? 1 : 0, dir: 'abajo', edificio: 1, hl: ask === 'v' ? L.t(h) + ' m' : 'h = ?' },
          sol: { datos: ['v_0 = ' + D(v0, 'm/s'), ask === 'v' ? 'h = ' + D(h, 'm') : 'v = ' + D(vf, 'm/s'), 'g = ' + D(10, 'm/s^2')], incog: ask === 'v' ? 'v' : 'h', principio: 'No hay tiempo: $v^2 = v_0^2 + 2g\\,h$ (abajo positivo).', pasos: [['v^2 = v_0^2 + 2g\\,h'], [ask === 'v' ? 'v = \\sqrt{v_0^2 + 2g\\,h}' : 'h = \\dfrac{v^2 - v_0^2}{2g}'], [ask === 'v' ? 'v = \\sqrt{(' + D(v0, 'm/s') + ')^2 + 2\\cdot ' + D(10, 'm/s^2') + '\\cdot ' + D(h, 'm') + '} = \\sqrt{' + vf * vf + '}\\uf{m}{s}' : 'h = \\dfrac{(' + D(vf, 'm/s') + ')^2 - (' + D(v0, 'm/s') + ')^2}{2\\cdot ' + D(10, 'm/s^2') + '}']], res: ask === 'v' ? 'v = ' + D(vf, 'm/s') : 'h = ' + D(h, 'm'), verif: `Tiempo: $t = \\dfrac{${vf} - ${v0}}{10} = ${L.n((vf - v0) / 10)}\\un{s}$; $h = \\dfrac{${v0} + ${vf}}{2}\\cdot ${L.n((vf - v0) / 10)} = ${n(h)}\\un{m}$ ✓` }, conv: 'Convención: hacia abajo es positivo.', key: 'abajo' + v0 + vf + ask, chk: { eq: [(v0 + vf) / 2 * (vf - v0) / 10, h] } });
      } }
    ]
  };

  // ---------- 1.6 Proyectiles y satélites ----------
  const ALT = [[5, 1], [20, 2], [45, 3], [80, 4], [1.25, 0.5], [1.8, 0.6], [0.8, 0.4], [3.2, 0.8]];
  C.f16 = {
    pista: 'El movimiento horizontal (velocidad constante) y el vertical (caída libre) son independientes; los une el tiempo.',
    objetivo: ['Resolver lanzamientos horizontales y oblicuos separando x e y', 'Calcular tiempo de vuelo, altura máxima y alcance sin calculadora', 'Explicar por qué un satélite está en caída libre y usar r = R_T + h'],
    teoria: BOARD({
      idea: '<p>Un proyectil hace dos movimientos a la vez: en horizontal va con velocidad constante (nada lo empuja ni lo frena, sin aire) y en vertical cae como en caída libre. Lo que los une es el tiempo. Un satélite es un proyectil tan rápido que, mientras cae, la Tierra se curva debajo de él.</p>',
      ley: '$$v_{0x} = v_0\\cos\\theta \\qquad v_{0y} = v_0\\sen\\theta$$ $$x = v_{0x}\\,t \\qquad y = y_0 + v_{0y}\\,t - \\tfrac{1}{2}g\\,t^2 \\qquad v_y = v_{0y} - g\\,t$$ Desde el suelo: $t_{vuelo} = \\dfrac{2v_{0y}}{g}$, $h_{máx} = \\dfrac{v_{0y}^2}{2g}$, $R = v_{0x}\\,t_{vuelo}$. Satélite: $r = R_T + h$, $v = \\dfrac{2\\pi r}{T}$.',
      si: '<p>Objetos lanzados con alguna velocidad horizontal cuando el aire se puede despreciar: pelotas, chorros de agua, objetos que caen de una mesa o de un avión.</p>',
      no: '<p>No uses $v_0$ completo en la ecuación de x ni en la de y: usa sus componentes. En el punto más alto la velocidad NO es cero (queda $v_{0x}$) y la aceleración sigue siendo g.</p>',
      unid: '<p>Distancias en m, tiempos en s. Para el satélite, la distancia al centro de la Tierra: $R_T \\approx 6400\\un{km}$ más la altura.</p>'
    }),
    ej: [[0, 2], [1, 7], [5, 4]],
    errores: ['Creer que en el punto más alto la velocidad y la aceleración son cero.', 'Pensar que un objeto lanzado horizontalmente tarda más en caer que uno soltado.', 'Usar seno para la componente horizontal.', 'Usar la altura del satélite en lugar de $r = R_T + h$.', 'Creer que en órbita no hay gravedad.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Lanzamiento horizontal', micro: 'cuadrado', gen: R => {
        const [h, t] = R.pick(ALT.slice(0, 4)), v = R.pick([5, 10, 15, 20, 25]), x = v * t, ask = R.pick(['t', 'x']);
        const ctx = R.pick(['Desde lo alto de un acantilado se lanza horizontalmente una piedra', 'Un chorro de agua sale horizontal desde una terraza', 'Una pelota rueda y sale horizontal desde el borde de un techo']);
        return X(NUM(ask === 't' ? t : x, ask === 't' ? 's' : 'm', ask === 't' ? [{ v: 2 * h / 10, mis: 'cuadrado' }, { v: x / 10, mis: 'indep-mov' }, { v: Math.sqrt(h / 10), mis: 'mitad' }, { v: t + v / 10, mis: 'indep-mov' }] : [{ v: v * 2 * h / 10, mis: 'cuadrado' }, { v: v * Math.sqrt(h / 10), mis: 'mitad' }, { v: h, mis: 'indep-mov' }, { v: v * t / 2 }]), {
          q: `${ctx} con ${U(v, 'm/s')}, desde ${U(h, 'm')} de altura. ${ask === 't' ? '¿Cuánto tarda en llegar al suelo?' : '¿A qué distancia horizontal del borde cae?'} (Sin aire.)`, g: 10,
          fig: { kind: 'proy', v0: v, ang: 0, h0: h, g: 10 },
          sol: { datos: ['v_{0x} = ' + D(v, 'm/s'), 'v_{0y} = 0', 'h = ' + D(h, 'm')], incog: ask === 't' ? 't' : 'x', principio: 'Lo vertical es una caída libre desde el reposo (no depende de $v_{0x}$); lo horizontal es MRU.', pasos: [['h = \\tfrac{1}{2}g\\,t^2'], ['t = \\sqrt{\\dfrac{2h}{g}} = \\sqrt{\\dfrac{2\\cdot ' + D(h, 'm') + '}{' + D(10, 'm/s^2') + '}} = ' + D(t, 's')].concat(ask === 'x' ? ['x = v_{0x}\\,t = ' + D(v, 'm/s') + '\\cdot ' + D(t, 's')] : [])], res: ask === 't' ? 't = ' + D(t, 's') : 'x = ' + D(x, 'm'), verif: 'El tiempo de caída sería el mismo si la soltaras sin velocidad horizontal ✓' }, conv: 'Convención: x positivo hacia adelante, y positivo hacia arriba.', key: 'hor' + h + v + ask });
      } },
      { d: 2, kind: 'problema', tipo: 'Lanzamiento oblicuo', micro: 'componentes', gen: R => {
        const th = R.pick([37, 53]), v0 = R.pick([10, 15, 20, 25]), [s, c] = TRIG[th], vy = v0 * s, vx = v0 * c, T = 2 * vy / 10, H = vy * vy / 20, Rr = vx * T, ask = R.pick(['H', 'T', 'R']);
        const ans = { H, T, R: Rr }[ask], u = ask === 'T' ? 's' : 'm';
        const dis = ask === 'H' ? [{ v: v0 * v0 / 20, mis: 'componentes' }, { v: vx * vx / 20, mis: 'cos-sen' }, { v: vy * vy / 10, mis: 'mitad' }] : ask === 'T' ? [{ v: vy / 10, mis: 'mitad' }, { v: 2 * vx / 10, mis: 'cos-sen' }, { v: 2 * v0 / 10, mis: 'componentes' }] : [{ v: v0 * T, mis: 'componentes' }, { v: vy * T, mis: 'cos-sen' }, { v: vx * T / 2, mis: 'mitad' }];
        return X(NUM(ans, u, dis), {
          q: `Un jugador patea un balón desde el suelo con ${U(v0, 'm/s')} formando ${th}° con la horizontal. ${ask === 'H' ? '¿Qué altura máxima alcanza?' : ask === 'T' ? '¿Cuánto tiempo está en el aire?' : '¿A qué distancia horizontal cae (alcance)?'} (Sin aire.)`, g: 10,
          fig: { kind: 'proy', v0, ang: th, h0: 0, g: 10 },
          sol: { datos: ['v_0 = ' + D(v0, 'm/s'), '\\theta = ' + th + '^{\\circ}'], incog: ask === 'H' ? 'h_{máx}' : ask === 'T' ? 't_v' : 'R', principio: 'Separa la velocidad en componentes; en vertical, caída libre; en horizontal, MRU.', pasos: [['v_{0x} = v_0\\cos\\theta = ' + D(v0, 'm/s') + '\\cdot ' + n(c) + ' = ' + D(vx, 'm/s'), 'v_{0y} = v_0\\sen\\theta = ' + D(v0, 'm/s') + '\\cdot ' + n(s) + ' = ' + D(vy, 'm/s')], ask === 'H' ? ['h_{máx} = \\dfrac{v_{0y}^2}{2g} = \\dfrac{(' + D(vy, 'm/s') + ')^2}{2\\cdot ' + D(10, 'm/s^2') + '}'] : ask === 'T' ? ['t_v = \\dfrac{2v_{0y}}{g} = \\dfrac{2\\cdot ' + D(vy, 'm/s') + '}{' + D(10, 'm/s^2') + '}'] : ['t_v = \\dfrac{2v_{0y}}{g} = ' + D(T, 's'), 'R = v_{0x}\\,t_v = ' + D(vx, 'm/s') + '\\cdot ' + D(T, 's')]], res: (ask === 'H' ? 'h_{máx} = ' : ask === 'T' ? 't_v = ' : 'R = ') + D(ans, u), verif: ask === 'R' ? `Con 90° − ${th}° = ${90 - th}° el alcance sería el mismo (ángulos complementarios) ✓` : `En la cima $v = v_{0x} = ${n(vx)}\\uf{m}{s}$, no cero ✓` }, conv: 'Convención: x positivo hacia adelante, y positivo hacia arriba.', key: 'obl' + th + v0 + ask, chk: { v: v0 } });
      } },
      { d: 2, kind: 'concepto', tipo: 'La cima de la trayectoria', gen: CV([
        R => { const th = R.pick([37, 53]), v0 = R.pick([20, 25]); return { q: `Un balón se patea con ${U(v0, 'm/s')} a ${th}° sobre la horizontal. En el punto más alto, ¿cómo son su velocidad y su aceleración? (Sin aire.)`, g: 10, fig: { kind: 'proy', v0, ang: th, h0: 0, g: 10 }, ok: `Velocidad horizontal de $${Ui(v0 * TRIG[th][1], 'm/s')}$; aceleración g hacia abajo.`, wr: [{ t: 'Velocidad cero y aceleración cero.', mis: 'a0-cima' }, { t: 'Velocidad cero y aceleración g hacia abajo.', mis: 'cima-v0' }, { t: `Velocidad horizontal de $${Ui(v0 * TRIG[th][1], 'm/s')}$ y aceleración cero.`, mis: 'a0-cima' }], s: 'En la cima solo se anula la componente vertical de la velocidad; la horizontal ($v_0\\cos\\theta$) se mantiene todo el vuelo. La aceleración es g hacia abajo en todo momento.', k: 'cimaP' + th + v0 }; }
      ]) },
      { d: 2, kind: 'concepto', tipo: 'Independencia de movimientos', gen: CV([
        R => { const h = R.pick([1, 5, 20]); return { q: `Desde una plataforma a ${U(h, 'm')} del piso, una bola se lanza horizontalmente y, al mismo tiempo, otra igual se deja caer desde la misma altura. ¿Cuál llega primero al piso? (Sin aire.)`, fig: { kind: 'mesaProy' }, ok: 'Llegan al mismo tiempo.', wr: [{ t: 'La que se deja caer, porque recorre menos distancia.', mis: 'indep-mov' }, { t: 'La lanzada, porque va más rápido.', mis: 'indep-mov' }, { t: 'Depende de la masa de cada bola.', mis: 'pesado-cae' }], s: 'En vertical las dos empiezan con velocidad cero y caen con la misma aceleración g: tardan $t = \\sqrt{2h/g}$. La velocidad horizontal no cambia la caída; solo hace que la lanzada llegue más lejos.', k: 'indep' + h }; },
        { q: 'Un avión que vuela horizontalmente a velocidad constante suelta una caja. Sin aire, visto desde el avión, ¿dónde está la caja mientras cae?', ok: 'Justo debajo del avión todo el tiempo.', wr: [{ t: 'Cada vez más atrás del avión.', mis: 'impetu' }, { t: 'Cae en vertical desde donde la soltaron, sin avanzar.', mis: 'fuerza-mov' }, { t: 'Adelante del avión.', mis: 'impetu' }], s: 'La caja conserva la velocidad horizontal del avión (inercia) y nada la frena en horizontal: avanza igual que el avión mientras cae.', k: 'avion' }
      ]) },
      { d: 3, kind: 'pasos', tipo: 'Período de un satélite', micro: 'radio-orbita', gen: R => {
        const [h, v] = R.pick([[800, 7.5], [3600, 6.25], [9600, 5], [35600, 3]]), r = 6400 + h, T = 2 * r / v;   // T en s, en múltiplos de π
        if (!Number.isInteger(T)) return null;
        const ask = R.pick(['T', 'r']);
        if (ask === 'r') return X(NUM(r, 'km', [{ v: h, mis: 'h-r' }, { v: 6400, mis: 'h-r' }, { v: 6400 - h > 0 ? 6400 - h : 6400 + 2 * h, mis: 'h-r' }], { d: 0 }), {
          q: `Un satélite gira en órbita circular a ${U(h, 'km')} sobre la superficie de la Tierra (radio terrestre $R_T = 6400\\un{km}$). ¿Cuál es el radio de su órbita, que se usa en la ley de gravitación?`,
          fig: { kind: 'sat' },
          sol: { datos: ['h = ' + D(h, 'km'), 'R_T = ' + D(6400, 'km')], incog: 'r', principio: 'En gravitación, r se mide desde el CENTRO de la Tierra.', pasos: [['r = R_T + h'], ['r = ' + D(6400, 'km') + ' + ' + D(h, 'km')]], res: 'r = ' + D(r, 'km', 0), verif: 'r es mayor que el radio de la Tierra ✓' }, key: 'satr' + h });
        return X(NUM(T, 's', [{ v: 2 * h / v, mis: 'h-r' }, { v: r / v, mis: 'mitad' }, { v: 2 * 6400 / v, mis: 'h-r' }], { f: x => L.n(x) + '\\pi\\un{s}', noExtra: true }), {
          q: `Un satélite gira en órbita circular a ${U(h, 'km')} sobre la superficie terrestre con una rapidez de ${U(v, 'km/s')}. Con $R_T = 6400\\un{km}$, ¿cuál es su período? Deja el resultado en función de π.`,
          fig: { kind: 'sat' },
          sol: { datos: ['h = ' + D(h, 'km'), 'v = ' + D(v, 'km/s'), 'R_T = ' + D(6400, 'km')], incog: 'T', principio: 'En una vuelta recorre la circunferencia $2\\pi r$, con $r = R_T + h$.', pasos: [['r = R_T + h = ' + D(r, 'km', 0)], ['T = \\dfrac{2\\pi r}{v}'], ['T = \\dfrac{2\\pi\\cdot ' + D(r, 'km', 0) + '}{' + D(v, 'km/s') + '}']], res: 'T = ' + n(T) + '\\pi\\un{s}', verif: h < 2000 ? `Son unos $${n(Math.round(T * Math.PI / 60))}\\un{min}$: un satélite bajo da una vuelta en hora y media o algo más ✓` : h > 30000 ? 'Son unas 24 horas, lo mismo que tarda la Tierra en girar: es un satélite geoestacionario ✓' : `Son unas ${L.t(L.round(T * Math.PI / 3600, 1))} horas: cuanto más alta es la órbita, más lento va el satélite y más camino recorre ✓` }, key: 'satT' + h });
      } },
      { d: 2, kind: 'concepto', tipo: 'Satélites en caída libre', gen: CV([
        { q: 'Los astronautas de la Estación Espacial Internacional (a unos 400 km de altura) flotan dentro de ella. ¿Por qué?', fig: { kind: 'sat' }, ok: 'Ellos y la estación caen juntos alrededor de la Tierra (caída libre).', wr: [{ t: 'A esa altura no hay gravedad.', mis: 'orbita-sin-g' }, { t: 'La fuerza centrífuga equilibra su peso.', mis: 'centrifuga' }, { t: 'Están fuera de la atmósfera y el aire ya no los empuja hacia abajo.', mis: 'orbita-sin-g' }], s: 'A 400 km la gravedad es cerca del 90 % de la de la superficie. La estación y los astronautas tienen la misma aceleración (g en ese punto), así que no se empujan entre sí: por eso flotan. La gravedad es la fuerza centrípeta de la órbita.', k: 'iss' },
        { q: '¿Qué mantiene a la Luna en órbita alrededor de la Tierra?', ok: 'La atracción gravitatoria de la Tierra, que apunta hacia el centro de la órbita.', wr: [{ t: 'Su inercia la empuja hacia afuera y la gravedad hacia adentro, y se anulan.', mis: 'centrifuga' }, { t: 'Nada: en el espacio no hay gravedad.', mis: 'orbita-sin-g' }, { t: 'El empuje que recibió al formarse, que todavía conserva.', mis: 'impetu' }], s: 'La Luna se mueve tangente a su órbita (inercia) y la gravedad de la Tierra curva su camino continuamente hacia el centro. La fuerza neta no es cero: si lo fuera, la Luna seguiría en línea recta.', k: 'luna' },
        { q: 'Si se pudiera lanzar horizontalmente una bala desde una montaña muy alta, cada vez más rápido, ¿qué pasaría con una rapidez suficiente (sin aire)?', ok: 'Caería continuamente, pero la Tierra se curvaría debajo de ella al mismo ritmo: quedaría en órbita.', wr: [{ t: 'Saldría de la gravedad de la Tierra al alejarse.', mis: 'orbita-sin-g' }, { t: 'Dejaría de caer porque su velocidad vence a la gravedad.', mis: 'fuerza-mov' }, { t: 'Caería al pie de la montaña igual que siempre.', mis: 'indep-mov' }], s: 'Es el «cañón de Newton»: un satélite es un proyectil que nunca alcanza el suelo porque, mientras cae, la superficie de la Tierra también «cae» por su curvatura.', k: 'newton' }
      ]) },
      { d: 3, kind: 'pasos', tipo: 'Rapidez al llegar al suelo', micro: 'vectores', gen: R => {
        const [vx, vy, v] = R.pick([[15, 20, 25], [30, 40, 50], [20, 15, 25], [40, 30, 50], [6, 8, 10], [8, 6, 10]]), t = vy / 10, h = vy * vy / 20;
        return X(NUM(v, 'm/s', [{ v: vx + vy, mis: 'vec-suma' }, { v: vx, mis: 'indep-mov' }, { v: vy, mis: 'indep-mov' }, { v: v * v, mis: 'cuadrado' }]), {
          q: `Se lanza horizontalmente una pelota con ${U(vx, 'm/s')} desde ${U(h, 'm')} de altura. ¿Con qué rapidez llega al suelo? (Sin aire.)`, g: 10,
          fig: { kind: 'proy', v0: vx, ang: 0, h0: h, g: 10 },
          sol: { datos: ['v_{0x} = ' + D(vx, 'm/s'), 'h = ' + D(h, 'm')], incog: '|\\vec{v}|', principio: 'Al llegar, la velocidad tiene dos componentes: la horizontal (igual que al inicio) y la vertical (caída libre). Se combinan con Pitágoras.', pasos: [['v_y^2 = 2g\\,h = 2\\cdot ' + D(10, 'm/s^2') + '\\cdot ' + D(h, 'm') + ' \\Rightarrow v_y = ' + D(vy, 'm/s')], ['|\\vec{v}| = \\sqrt{v_x^2 + v_y^2}'], ['|\\vec{v}| = \\sqrt{(' + D(vx, 'm/s') + ')^2 + (' + D(vy, 'm/s') + ')^2}']], res: '|\\vec{v}| = ' + D(v, 'm/s'), verif: `Con energía: $v^2 = v_0^2 + 2gh = ${vx * vx} + ${vy * vy} = ${v * v}$ ✓` }, conv: 'Convención: x positivo hacia adelante, y positivo hacia arriba.', key: 'vf' + vx + vy, chk: { t } });
      } }
    ]
  };

  // =====================================================================================
  // UNIDAD 2 · Segunda y tercera leyes de Newton
  // =====================================================================================
  // ---------- 2.1 Segunda ley y diagramas de cuerpo libre ----------
  const EJ_PLANO = {
    q: 'Un bloque de $5{,}0\\un{kg}$ se suelta desde el reposo en lo alto de un plano inclinado sin rozamiento de $37°$ y $3{,}0\\un{m}$ de largo. Halla su aceleración y su rapidez al llegar abajo.', g: 10, conv: 'Convención: x positivo hacia abajo a lo largo del plano.',
    fig: { kind: 'plano', ang: 37, m: 'm', pos: 0.75, d: 'd = 3,0 m', fuerzas: [{ l: 'N', dir: 'N' }, { l: 'mg', dir: 'mg', m: 0.7 }] },
    sol: { datos: ['m = 5{,}0\\un{kg}', '\\theta = 37^{\\circ}', 'd = 3{,}0\\un{m}', 'v_0 = 0', 'g = 10\\uf{m}{s^2}'], incog: 'a,\\ v_f', fig: { kind: 'plano', ang: 37, m: 'm', ejes: 1, fuerzas: [{ l: 'N', dir: 'N' }, { l: 'mg', dir: 'mg', m: 0.7 }] }, principio: 'Segunda ley a lo largo del plano: sin rozamiento, solo la componente del peso $mg\\sen\\theta$ acelera al bloque. Después, MRUV.', pasos: [['\\textstyle\\sum F_x = m\\,a:\\quad m\\,g\\sen\\theta = m\\,a', 'v_f^2 = v_0^2 + 2a\\,d'], ['a = g\\sen\\theta', 'v_f = \\sqrt{2a\\,d}'], ['a = 10\\uf{m}{s^2}\\cdot 0{,}6 = 6{,}0\\uf{m}{s^2}', 'v_f = \\sqrt{2\\cdot 6{,}0\\uf{m}{s^2}\\cdot 3{,}0\\un{m}} = \\sqrt{36\\uf{m^2}{s^2}}']], res: 'a = 6{,}0\\uf{m}{s^2},\\quad v_f = 6{,}0\\uf{m}{s}', verif: 'Con energía: $h = d\\sen 37^{\\circ} = 3{,}0 \\cdot 0{,}6 = 1{,}8\\un{m}$ y $v_f = \\sqrt{2g\\,h} = \\sqrt{2\\cdot 10\\cdot 1{,}8} = \\sqrt{36} = 6{,}0\\uf{m}{s}$ ✓. La masa no influye en el resultado.' }
  };
  const ASC = { 'sube-acel': ['sube y está acelerando (cada vez más rápido)', 'arriba', 'arriba', 1], 'sube-fren': ['sube y está frenando para detenerse', 'arriba', 'abajo', -1], 'baja-acel': ['baja y está acelerando (cada vez más rápido)', 'abajo', 'abajo', -1], 'baja-fren': ['baja y está frenando para detenerse', 'abajo', 'arriba', 1] };
  C.f21 = {
    pista: 'Segunda ley: la fuerza neta (suma vectorial de TODAS las fuerzas sobre el cuerpo) es igual a m·a, y apunta hacia donde acelera.',
    objetivo: ['Dibujar el diagrama de cuerpo libre correcto', 'Aplicar ΣF = m·a por ejes, incluso con cuerdas, poleas ideales, planos y ascensores', 'Distinguir la dirección de la aceleración de la dirección de la velocidad'],
    teoria: BOARD({
      idea: '<p>La primera ley dice qué pasa sin fuerza neta; la segunda dice qué pasa con ella: el cuerpo acelera en la dirección de la fuerza neta, más cuanto mayor es la fuerza y menos cuanto mayor es la masa.</p>',
      ley: '<b>Segunda ley de Newton:</b> $$\\textstyle\\sum \\vec{F} = m\\,\\vec{a} \\qquad \\sum F_x = m\\,a_x \\qquad \\sum F_y = m\\,a_y$$ Cuerdas ideales: la tensión es la misma en toda la cuerda. Poleas ideales: solo cambian la dirección de la tensión. Ascensor: la báscula marca la normal, $N = m(g + a)$ si acelera hacia arriba.',
      si: '<p>Siempre que la velocidad cambie (arranca, frena, curva). Método: 1) diagrama de cuerpo libre; 2) ejes (uno en la dirección de la aceleración); 3) $\\sum F = m\\,a$ en cada eje; 4) despeja.</p>',
      no: '<p>No dibujes la «fuerza del movimiento»: la velocidad no es una fuerza. La aceleración no tiene por qué apuntar hacia donde va el cuerpo (al frenar, apunta al revés).</p>',
      unid: '<p>$1\\un{N} = 1\\un{kg\\cdot m/s^2}$. Masa en kg (no en g), aceleración en $\\mathrm{m/s^2}$.</p>'
    }),
    ej: [{ static: EJ_PLANO }, [4, 5], [3, 8]],
    errores: ['Sumar las fuerzas como números sin tener en cuenta su dirección.', 'Poner la «fuerza del movimiento» en el diagrama.', 'Suponer que la tensión de la cuerda es igual al peso colgado cuando el sistema acelera.', 'Usar mg en vez de m(g + a) en un ascensor que acelera.', 'Usar g cos θ en vez de g sen θ en el plano inclinado.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Fuerza neta y aceleración', micro: 'dcl', gen: R => {
        const m = R.pick([2, 4, 5, 10, 20, 50]), a = R.pick([1, 2, 3, 4, 5]), Fn = m * a, F2 = R.pick([5, 10, 20, 40]) * (m >= 10 ? 2 : 1), F1 = Fn + F2;
        return X(NUM(a, 'm/s^2', [{ v: (F1 + F2) / m, mis: 'vec-suma' }, { v: F1 / m, mis: 'dcl' }, { v: m / Fn, mis: 'despeje' }, { v: Fn * m, mis: 'despeje' }]), {
          q: `Sobre una caja de ${U(m, 'kg')} que está en un piso sin rozamiento actúan dos fuerzas horizontales: ${U(F1, 'N')} hacia la derecha y ${U(F2, 'N')} hacia la izquierda. ¿Cuál es su aceleración?`,
          fig: { kind: 'dcl', m: 'm', suelo: 1, fuerzas: [{ a: 0, l: 'F_1', m: 0.75 }, { a: 180, l: 'F_2', m: 0.75 * F2 / F1 }, { a: 90, l: 'N', m: 0.5 }, { a: 270, l: 'mg', m: 0.5 }] },
          sol: { datos: ['m = ' + D(m, 'kg'), 'F_1 = ' + D(F1, 'N'), 'F_2 = ' + D(F2, 'N')], incog: 'a', principio: 'Segunda ley en x; en y, la normal equilibra al peso.', pasos: [['\\textstyle\\sum F_x = F_1 - F_2 = m\\,a'], ['a = \\dfrac{F_1 - F_2}{m}'], ['a = \\dfrac{' + D(F1, 'N') + ' - ' + D(F2, 'N') + '}{' + D(m, 'kg') + '}']], res: 'a = ' + D(a, 'm/s^2') + '\\ \\text{hacia la derecha}', verif: 'N/kg = m/s² ✓. Apunta hacia donde gana la fuerza mayor.' }, conv: 'Convención: positivo hacia la derecha.', key: 'fn' + m + a + F2 });
      } },
      { d: 2, kind: 'problema', tipo: 'Fuerza inclinada en piso liso', micro: 'componentes', gen: R => {
        const th = R.pick([37, 53, 60]), F = R.pick([10, 20, 25, 50, 100]), m = R.pick([2, 4, 5, 10]), c = TRIG[th][1], s = TRIG[th][0] || 0.87, a = F * c / m;
        if (!Number.isInteger(a * 4) || F * s >= m * 10) return null;   // con más fuerza vertical que peso, el trineo se despegaría
        return X(NUM(a, 'm/s^2', [{ v: F / m, mis: 'componentes' }, { v: F * s / m, mis: 'cos-sen' }, { v: F * c * m, mis: 'despeje' }]), {
          q: `Un niño jala un trineo de ${U(m, 'kg')} sobre hielo (sin rozamiento) con una cuerda que forma ${th}° con la horizontal y una fuerza de ${U(F, 'N')}. ¿Cuál es la aceleración del trineo?`,
          fig: { kind: 'dcl', m: 'm', suelo: 1, fuerzas: [{ a: th, l: 'F', m: 0.8 }, { a: 0, l: 'F_x', m: 0.8 * c, dash: true }, { a: 90, l: 'N', m: 0.4 }, { a: 270, l: 'mg', m: 0.6 }], arcos: [{ a1: 0, a2: th, l: th + '°' }] },
          sol: { datos: ['m = ' + D(m, 'kg'), 'F = ' + D(F, 'N'), '\\theta = ' + th + '^{\\circ}'], incog: 'a', principio: 'Solo la componente horizontal de F acelera al trineo (sin rozamiento).', pasos: [['\\textstyle\\sum F_x = F\\cos\\theta = m\\,a'], ['a = \\dfrac{F\\cos\\theta}{m}'], ['a = \\dfrac{' + D(F, 'N') + '\\cdot ' + n(c) + '}{' + D(m, 'kg') + '}']], res: 'a = ' + D(a, 'm/s^2'), verif: 'Es menor que F/m = ' + L.t(F / m) + ' m/s², porque parte de la fuerza apunta hacia arriba ✓' }, conv: 'Convención: positivo hacia donde jala el niño.', key: 'inc' + th + F + m });
      } },
      { d: 2, kind: 'problema', tipo: 'Plano inclinado sin rozamiento', micro: 'trig', gen: R => {
        const th = R.pick([30, 37, 53]), m = R.pick([2, 5, 8, 10]), s = TRIG[th][0], a = 10 * s, cc = TRIG[th][1] || 0.87;
        return X(NUM(a, 'm/s^2', [{ v: 10 * cc, mis: 'cos-sen' }, { v: 10, mis: 'componentes' }, { v: m * 10 * s, mis: 'masa-peso' }, { v: 10 * s / cc }]), {
          q: `Un bloque de ${U(m, 'kg')} se desliza por un plano inclinado ${th}° sin rozamiento. ¿Cuál es su aceleración?`, g: 10,
          fig: { kind: 'plano', ang: th, m: 'm', fuerzas: [{ l: 'N', dir: 'N' }, { l: 'mg', dir: 'mg', m: 0.7 }] },
          sol: { datos: ['m = ' + D(m, 'kg'), '\\theta = ' + th + '^{\\circ}'], incog: 'a', principio: 'Segunda ley a lo largo del plano. La normal es perpendicular al plano y no acelera al bloque.', pasos: [['\\textstyle\\sum F_x = m\\,g\\sen\\theta = m\\,a'], ['a = g\\sen\\theta'], ['a = ' + D(10, 'm/s^2') + '\\cdot ' + n(s)]], res: 'a = ' + D(a, 'm/s^2'), verif: 'La masa se simplifica: cualquier bloque bajaría igual. Con θ = 90° daría g (caída libre) ✓' }, conv: 'Convención: x positivo hacia abajo a lo largo del plano.', key: 'pl' + th + m });
      } },
      { d: 2, kind: 'problema', tipo: 'Peso aparente en el ascensor', micro: 'dcl', gen: R => {
        const k = R.pick(Object.keys(ASC)), [txt, v, ad, sg] = ASC[k], m = R.pick([50, 60, 70, 80]), a = R.pick([1, 2, 2.5]), N = m * (10 + sg * a);
        return X(NUM(N, 'N', [{ v: m * 10, mis: 'normal-mg' }, { v: m * (10 - sg * a), mis: 'signo' }, { v: m * a, mis: 'dcl' }, { v: m + m * a }]), {
          q: `Una persona de ${U(m, 'kg')} está parada sobre una báscula dentro de un ascensor que ${txt}, con una aceleración de magnitud ${U(a, 'm/s^2')}. ¿Cuánto marca la báscula (la fuerza normal)?`, g: 10,
          fig: { kind: 'asc', a: ad, v, m: 'm' },
          sol: { datos: ['m = ' + D(m, 'kg'), 'a = ' + D(a, 'm/s^2') + '\\ (\\text{hacia ' + ad + '})'], incog: 'N', fig: { kind: 'dcl', m: 'm', fuerzas: [{ a: 90, l: 'N', m: 0.5 + 0.1 * sg }, { a: 270, l: 'mg', m: 0.5 }] }, principio: 'Segunda ley en vertical. Lo que importa es hacia dónde apunta la ACELERACIÓN, no hacia dónde se mueve: aquí apunta hacia ' + ad + '.', pasos: [['N - m\\,g = m\\,a_y,\\quad a_y = ' + (sg > 0 ? '+' : '-') + D(a, 'm/s^2')], ['N = m\\,(g ' + (sg > 0 ? '+' : '-') + ' a)'], ['N = ' + D(m, 'kg') + '\\cdot (' + D(10, 'm/s^2') + (sg > 0 ? ' + ' : ' - ') + D(a, 'm/s^2') + ')']], res: 'N = ' + D(N, 'N'), verif: 'Si la aceleración apunta hacia ' + ad + ', la persona se siente más ' + (sg > 0 ? 'pesada' : 'liviana') + ': ' + N + ' N ' + (sg > 0 ? '>' : '<') + ' ' + m * 10 + ' N ✓' }, conv: 'Convención: hacia arriba es positivo.', key: 'asc' + k + m + a });
      } },
      { d: 3, kind: 'pasos', tipo: 'Poleas ideales', micro: 'dcl', gen: R => {
        const tipo = R.pick(['atwood', 'mesa']), ask = R.pick(['a', 'T']);
        const [m1, m2] = tipo === 'atwood' ? R.pick([[2, 3], [3, 5], [1, 4], [4, 6], [2, 8], [3, 7]]) : R.pick([[3, 2], [6, 4], [1, 4], [8, 2], [4, 1], [2, 3]]);
        const a = tipo === 'atwood' ? (m2 - m1) * 10 / (m1 + m2) : m2 * 10 / (m1 + m2), T = tipo === 'atwood' ? m1 * (10 + a) : m1 * a;
        if (!Number.isInteger(a * 4) || !Number.isInteger(T * 4)) return null;
        const dis = ask === 'a' ? [{ v: tipo === 'atwood' ? (m2 - m1) * 10 / m2 : 10, mis: 'masa-total' }, { v: tipo === 'atwood' ? (m1 + m2) * 10 / (m2 - m1) : m2 * 10 / m1, mis: 'despeje' }, { v: tipo === 'atwood' ? (m2 - m1) * 10 : m2 * 10 / m1 / 2, mis: 'masa-total' }] : [{ v: m2 * 10, mis: 'tension-peso' }, { v: m1 * 10, mis: 'tension-peso' }, { v: tipo === 'atwood' ? m1 * (10 - a) : m2 * a, mis: 'signo' }];
        return X(NUM(ask === 'a' ? a : T, ask === 'a' ? 'm/s^2' : 'N', dis), {
          q: (tipo === 'atwood' ? `Dos bloques de ${U(m1, 'kg')} y ${U(m2, 'kg')} cuelgan de los extremos de una cuerda ideal que pasa por una polea ideal (máquina de Atwood). Se sueltan desde el reposo.` : `Un bloque de ${U(m1, 'kg')} está sobre una mesa sin rozamiento, unido por una cuerda ideal que pasa por una polea ideal a otro bloque de ${U(m2, 'kg')} que cuelga.`) + (ask === 'a' ? ' ¿Cuál es la aceleración de los bloques?' : ' ¿Cuál es la tensión de la cuerda?'), g: 10,
          fig: { kind: 'polea', tipo, m1: Ui(m1, 'kg').replace(/\\un\{kg\}/, ' kg').replace('{,}', ','), m2: Ui(m2, 'kg').replace(/\\un\{kg\}/, ' kg').replace('{,}', ',') },
          sol: { datos: ['m_1 = ' + D(m1, 'kg'), 'm_2 = ' + D(m2, 'kg')], incog: ask === 'a' ? 'a' : 'T', principio: 'Segunda ley para CADA bloque (misma cuerda: misma tensión y misma aceleración en magnitud).', pasos: tipo === 'atwood' ? [['m_2\\,g - T = m_2\\,a', 'T - m_1\\,g = m_1\\,a'], ['\\text{sumando: } a = \\dfrac{(m_2 - m_1)\\,g}{m_1 + m_2}', 'T = m_1\\,(g + a)'], ['a = \\dfrac{(' + m2 + ' - ' + m1 + ')\\cdot 10}{' + m1 + ' + ' + m2 + '}\\uf{m}{s^2} = ' + D(a, 'm/s^2'), 'T = ' + D(m1, 'kg') + '\\cdot (10 + ' + n(a) + ')\\uf{m}{s^2} = ' + D(T, 'N')]] : [['T = m_1\\,a', 'm_2\\,g - T = m_2\\,a'], ['\\text{sumando: } a = \\dfrac{m_2\\,g}{m_1 + m_2}', 'T = m_1\\,a'], ['a = \\dfrac{' + m2 + '\\cdot 10}{' + m1 + ' + ' + m2 + '}\\uf{m}{s^2} = ' + D(a, 'm/s^2'), 'T = ' + D(m1, 'kg') + '\\cdot ' + D(a, 'm/s^2') + ' = ' + D(T, 'N')]], res: ask === 'a' ? 'a = ' + D(a, 'm/s^2') : 'T = ' + D(T, 'N'), verif: 'La tensión (' + n(T) + ' N) es menor que el peso colgado (' + m2 * 10 + ' N): si fuera igual, el bloque no aceleraría ✓' }, conv: 'Convención: positivo en el sentido en que se mueve cada bloque.', key: 'pol' + tipo + m1 + m2 + ask, chk: { eq: [tipo === 'atwood' ? m2 * 10 - T : m2 * 10 - T, m2 * a] } });
      } },
      { d: 2, kind: 'concepto', tipo: 'Fuerza y aceleración', micro: 'dcl', gen: CV([
        R => { const F = R.pick([10, 20, 30]); return { q: `Sobre un carrito en una pista sin rozamiento actúa una fuerza neta constante de ${U(F, 'N')}. ¿Cómo es su movimiento?`, ok: 'Su velocidad aumenta de manera uniforme (aceleración constante).', wr: [{ t: 'Se mueve con velocidad constante.', mis: 'fuerza-mov' }, { t: 'Acelera un tiempo y después sigue a velocidad constante.', mis: 'impetu' }, { t: 'Se mueve cada vez más lento.', mis: 'impetu' }], s: 'Fuerza neta constante ⇒ aceleración constante (a = F/m): la velocidad sube lo mismo cada segundo. Una fuerza constante NO produce velocidad constante.', k: 'fconst' + F }; },
        { q: 'Un auto frena y se va deteniendo mientras sigue avanzando hacia el norte. ¿Hacia dónde apunta la fuerza neta sobre el auto?', ok: 'Hacia el sur.', wr: [{ t: 'Hacia el norte, porque se mueve hacia el norte.', mis: 'fuerza-mov' }, { t: 'No hay fuerza neta, porque todavía se mueve.', mis: 'fuerza-mov' }, { t: 'Hacia abajo.', mis: 'normal-mg' }], s: 'La fuerza neta apunta como la ACELERACIÓN, no como la velocidad. Si el auto frena, su aceleración apunta contra el movimiento: hacia el sur.', k: 'frena' },
        { q: 'Una caja va en la parte de atrás de una camioneta que acelera hacia adelante; la caja no resbala. ¿Qué fuerza acelera a la caja hacia adelante?', ok: 'El rozamiento estático del piso de la camioneta, hacia adelante.', wr: [{ t: 'Ninguna: la caja solo se deja llevar.', mis: 'fuerza-mov' }, { t: 'La fuerza del motor, que se transmite por el aire.', mis: 'impetu' }, { t: 'El rozamiento, pero apuntando hacia atrás.', mis: 'roz-contra-mov' }], s: 'Si la caja acelera con la camioneta, algo la empuja hacia adelante: lo único que la toca en horizontal es el piso, con rozamiento estático hacia adelante. Si la aceleración fuera muy grande, el rozamiento no alcanzaría y la caja resbalaría hacia atrás.', k: 'camioneta' },
        { q: 'Un vagón sube con velocidad constante por un riel inclinado. ¿Cuál es la fuerza neta sobre él?', ok: 'Cero.', wr: [{ t: 'Hacia arriba del riel: si no, no subiría.', mis: 'fuerza-mov' }, { t: 'Igual a su peso, hacia abajo.', mis: 'normal-mg' }, { t: 'Hacia abajo del riel, porque la gravedad gana.' }], s: 'Velocidad constante en línea recta ⇒ aceleración cero ⇒ fuerza neta cero, aunque suba. La fuerza que lo jala equilibra la componente del peso a lo largo del riel.', k: 'riel' }
      ]) },
      { d: 3, kind: 'pasos', tipo: 'Plano inclinado: rapidez al final', micro: 'trig', gen: R => {
        const [th, dd2, vf] = R.pick([[37, 3, 6], [37, 12, 12], [37, 0.75, 3], [30, 2.5, 5], [30, 10, 10], [30, 40, 20], [53, 1, 4], [53, 4, 8], [53, 9, 12]]), a = 10 * TRIG[th][0], m = R.pick([2, 4, 5, 10]);
        return X(NUM(vf, 'm/s', [{ v: Math.sqrt(20 * dd2), mis: 'componentes' }, { v: Math.sqrt(2 * 10 * (TRIG[th][1] || 0.87) * dd2), mis: 'cos-sen' }, { v: 2 * a * dd2, mis: 'cuadrado' }, { v: a * dd2 }]), {
          q: `Un bloque de ${U(m, 'kg')} se suelta desde el reposo en lo alto de una rampa sin rozamiento de ${U(dd2, 'm')} de largo, inclinada ${th}°. ¿Con qué rapidez llega abajo?`, g: 10,
          fig: { kind: 'plano', ang: th, m: 'm', pos: 0.75, d: 'd', fuerzas: [{ l: 'N', dir: 'N' }, { l: 'mg', dir: 'mg', m: 0.7 }] },
          sol: { datos: ['m = ' + D(m, 'kg'), '\\theta = ' + th + '^{\\circ}', 'd = ' + D(dd2, 'm'), 'v_0 = 0'], incog: 'v_f', principio: 'Segunda ley a lo largo del plano para hallar a; después MRUV sin tiempo.', pasos: [['m\\,g\\sen\\theta = m\\,a', 'v_f^2 = v_0^2 + 2a\\,d'], ['a = g\\sen\\theta = ' + D(a, 'm/s^2'), 'v_f = \\sqrt{2a\\,d}'], ['v_f = \\sqrt{2\\cdot ' + D(a, 'm/s^2') + '\\cdot ' + D(dd2, 'm') + '} = \\sqrt{' + n(vf * vf) + '\\uf{m^2}{s^2}}']], res: 'v_f = ' + D(vf, 'm/s'), verif: `Con energía: $h = d\\sen\\theta = ${n(dd2 * TRIG[th][0])}\\un{m}$ y $\\sqrt{2gh} = \\sqrt{${n(20 * dd2 * TRIG[th][0])}} = ${n(vf)}\\uf{m}{s}$ ✓` }, conv: 'Convención: x positivo hacia abajo a lo largo del plano.', key: 'plv' + th + dd2 + m, chk: { eq: [vf * vf, 20 * dd2 * TRIG[th][0]] } });
      } },
      { d: 1, kind: 'problema', tipo: 'Fuerza para acelerar', micro: 'kmh', gen: R => {
        const kmh = R.pick([36, 54, 72, 90, 108]), v = kmh / 3.6, t = R.pick([5, 10, 15, 20]), a = v / t, m = R.pick([800, 1000, 1200, 1500]), F = m * a;
        if (!Number.isInteger(a * 4)) return null;
        return X(NUM(F, 'N', [{ v: m * kmh / t, mis: 'kmh' }, { v: m * v, mis: 'dcl' }, { v: m * 10, mis: 'normal-mg' }, { v: m * a * t }]), {
          q: `Un auto de ${U(m, 'kg')} pasa del reposo a ${U(kmh, 'km/h')} en ${U(t, 's')} con aceleración constante. ¿Qué fuerza neta actúa sobre él?`,
          sol: { datos: ['m = ' + D(m, 'kg'), 'v = ' + D(kmh, 'km/h') + ' = ' + D(v, 'm/s'), 't = ' + D(t, 's')], incog: 'F_{neta}', principio: 'Primero la aceleración con MRUV; después, segunda ley.', pasos: [['a = \\dfrac{v - v_0}{t}', 'F_{neta} = m\\,a'], ['a = \\dfrac{' + D(v, 'm/s') + '}{' + D(t, 's') + '} = ' + D(a, 'm/s^2')], ['F_{neta} = ' + D(m, 'kg') + '\\cdot ' + D(a, 'm/s^2')]], res: 'F_{neta} = ' + D(F, 'N'), verif: 'kg·m/s² = N ✓. Es menor que su peso, como en un auto real ✓' }, key: 'facel' + kmh + t + m });
      } }
    ]
  };

  // ---------- 2.2 Gravitación, peso y masa ----------
  const PLAN = { Luna: 1.6, Marte: 3.7 };
  C.f22 = {
    pista: 'Peso = m·g, y g depende del lugar; la masa no cambia. La gravedad disminuye con el cuadrado de la distancia al CENTRO.',
    objetivo: ['Distinguir masa (kg) de peso (N) y calcular el peso en otros lugares', 'Usar la ley de gravitación universal como proporción (cuadrado inverso)', 'Calcular g a cierta altura y en otros planetas'],
    teoria: BOARD({
      idea: '<p>Newton se dio cuenta de que la fuerza que hace caer una manzana es la misma que mantiene a la Luna en órbita. Toda masa atrae a toda otra masa, con una fuerza que crece con las masas y disminuye con el cuadrado de la distancia entre sus centros.</p>',
      ley: '$$F = G\\,\\dfrac{m_1\\,m_2}{r^2}, \\qquad G = 6{,}67 \\times 10^{-11}\\uf{N\\cdot m^2}{kg^2}$$ Peso: $W = m\\,g$. En la superficie de un planeta: $g = \\dfrac{G\\,M}{R^2}$. A una altura h: $g_h = g_0\\left(\\dfrac{R}{R + h}\\right)^2$.',
      si: '<p>Para comparar pesos en distintos lugares, para satélites y para saber cómo cambia la fuerza si cambian las masas o la distancia.</p>',
      no: '<p>No uses la altura h en lugar de r: r se mide desde el centro. No digas que en órbita no hay gravedad.</p>',
      unid: '<p>Masa en kg (no cambia con el lugar). Peso en N. $g_{Tierra} \\approx 9{,}8\\uf{m}{s^2}$, $g_{Luna} \\approx 1{,}6\\uf{m}{s^2}$.</p>',
      extra: '<h4>Sin calculadora</h4><p>Casi nunca hace falta usar G: compara con proporciones. Si r se duplica, F se divide entre 4.</p>'
    }),
    ej: [[0, 2], [2, 5], [4, 3]],
    errores: ['Decir «peso 60 kg»: eso es la masa; el peso es 600 N (con g = 10).', 'Creer que la masa cambia en la Luna.', 'Usar h en vez de $r = R + h$.', 'Olvidar elevar al cuadrado la distancia.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Peso en otro lugar', micro: 'peso-masa', gen: R => {
        const where = R.pick(['Luna', 'Marte', 'Tierra']), m = R.pick([10, 20, 50, 60, 80, 100]), g = where === 'Tierra' ? R.pick([9.8, 10]) : PLAN[where], askM = R.int(0, 2) === 0, W = m * g;
        if (askM) return X(NUM(m, 'kg', [{ v: W, mis: 'masa-peso' }, { v: m * g / 10, mis: 'masa-peso' }, { v: W / 10, mis: 'masa-peso' }, { v: m * 6 }]), {
          q: `En la Tierra, un equipo tiene una masa de ${U(m, 'kg')}. ¿Cuál es su masa en ${where === 'Tierra' ? 'la cima del Chimborazo' : 'la ' + (where === 'Luna' ? 'Luna' : 'superficie de Marte')}?`,
          sol: { principio: 'La masa no depende del lugar; el peso sí.', pasos: [['m_{' + where + '} = m_{Tierra}']], res: 'm = ' + D(m, 'kg'), verif: 'Lo que cambia es el peso: allí sería $' + n(m) + '\\cdot ' + n(g) + ' = ' + n(W) + '\\un{N}$.' }, key: 'masa' + where + m });
        return X(NUM(W, 'N', [{ v: m, mis: 'masa-peso' }, { v: m * 10, mis: 'masa-peso' }, { v: m / g, mis: 'despeje' }]), {
          q: `¿Cuánto pesa un astronauta de ${U(m, 'kg')} (con su traje) en ${where === 'Tierra' ? 'la Tierra' : where === 'Luna' ? 'la Luna' : 'Marte'}? Usa $g = ${n(g)}\\un{m/s^2}$.`,
          sol: { datos: ['m = ' + D(m, 'kg'), 'g = ' + D(g, 'm/s^2')], incog: 'W', principio: 'El peso es la fuerza de gravedad: $W = m\\,g$.', pasos: [['W = m\\,g'], ['W = ' + D(m, 'kg') + '\\cdot ' + D(g, 'm/s^2')]], res: 'W = ' + D(W, 'N'), verif: 'kg·m/s² = N ✓. Su masa sigue siendo ' + m + ' kg.' }, key: 'peso' + where + m + g });
      } },
      { d: 2, kind: 'concepto', tipo: 'Masa y peso', micro: 'peso-masa', gen: CV([
        R => { const m = R.pick([60, 70, 80]); return { q: `Una astronauta tiene una masa de ${U(m, 'kg')} en la Tierra. En la Luna, ¿qué pasa con su masa y con su peso?`, ok: 'Su masa sigue igual y su peso es cerca de la sexta parte.', wr: [{ t: 'Su masa y su peso son cerca de la sexta parte.', mis: 'masa-peso' }, { t: 'Su masa es cerca de la sexta parte y su peso sigue igual.', mis: 'masa-peso' }, { t: 'No tiene peso, porque en la Luna no hay gravedad.', mis: 'orbita-sin-g' }], s: 'La masa (cantidad de materia, inercia) no cambia. El peso es $mg$ y $g_{Luna} \\approx 1{,}6\\uf{m}{s^2}$, cerca de la sexta parte que en la Tierra.', k: 'astro' + m }; },
        { q: '¿Dónde pesa un poco menos una misma persona: en Quito (unos 2850 m sobre el nivel del mar) o en Guayaquil (al nivel del mar)?', ok: 'En Quito, porque está un poco más lejos del centro de la Tierra.', wr: [{ t: 'En Guayaquil, porque el aire es más denso.', mis: 'masa-peso' }, { t: 'Pesa igual: el peso es la masa.', mis: 'masa-peso' }, { t: 'En Quito, porque su masa es menor allí.', mis: 'masa-peso' }], s: 'La gravedad disminuye al alejarse del centro de la Tierra. La diferencia es muy pequeña (menos del 0,1 %), pero existe. La masa es la misma en las dos ciudades.', k: 'quito' },
        { q: 'Una balanza de dos platillos (que compara masas) y una báscula de resorte (que mide la fuerza) se llevan a la Luna. ¿Qué pasa con sus lecturas para el mismo objeto?', ok: 'La balanza marca lo mismo; la báscula de resorte marca menos.', wr: [{ t: 'Las dos marcan menos.', mis: 'masa-peso' }, { t: 'Las dos marcan lo mismo.', mis: 'masa-peso' }, { t: 'La balanza marca menos y la báscula lo mismo.', mis: 'masa-peso' }], s: 'La balanza compara masas: los dos platillos se aligeran igual, así que se equilibra igual. La báscula de resorte mide la fuerza (el peso), que en la Luna es menor.', k: 'balanza' }
      ]) },
      { d: 2, kind: 'problema', tipo: 'Gravedad a cierta altura', micro: 'radio-orbita', gen: R => {
        const [kh, f] = R.pick([[1, 4], [3, 16], [0.5, 2.25], [2, 9]]), g0 = 10, gh = g0 / f, m = R.pick([60, 80, 90, 100, 120]), askW = R.int(0, 1) === 1;
        if (!Number.isInteger(gh * 1000)) return null;
        const hT = kh === 1 ? 'igual al radio de la Tierra' : kh === 0.5 ? 'igual a la mitad del radio de la Tierra' : `igual a ${kh} veces el radio de la Tierra`;
        const ans = askW ? m * gh : gh, u = askW ? 'N' : 'm/s^2', mul = askW ? m : 1;
        return X(NUM(ans, u, [{ v: mul * g0 / (kh + 1), mis: 'cuadrado' }, { v: mul * g0 / (kh * kh), mis: 'h-r' }, { v: mul * g0 / (kh * kh + 1) }, { v: mul * g0 }], { d: dd(ans) }), {
          q: `Un satélite está a una altura ${hT} sobre la superficie. En la superficie, $g = 10\\un{m/s^2}$. ${askW ? `¿Cuál es el peso (fuerza de gravedad) de un instrumento de ${U(m, 'kg')} a esa altura?` : '¿Cuánto vale g a esa altura?'}`,
          fig: { kind: 'sat' },
          sol: { datos: ['h = ' + (kh === 1 ? '' : n(kh)) + 'R_T', 'g_0 = ' + D(g0, 'm/s^2')], incog: askW ? 'W' : 'g_h', principio: 'La gravedad cae con el cuadrado de la distancia al CENTRO: $r = R_T + h$.', pasos: [['r = R_T + h = ' + n(kh + 1) + 'R_T'], ['g_h = g_0\\left(\\dfrac{R_T}{r}\\right)^2 = \\dfrac{g_0}{' + n(f) + '}'], ['g_h = \\dfrac{' + D(g0, 'm/s^2') + '}{' + n(f) + '} = ' + D(gh, 'm/s^2')].concat(askW ? ['W = m\\,g_h = ' + D(m, 'kg') + '\\cdot ' + D(gh, 'm/s^2')] : [])], res: askW ? 'W = ' + D(m * gh, 'N') : 'g_h = ' + D(gh, 'm/s^2'), verif: 'Allá arriba la gravedad es menor, pero no cero ✓' }, key: 'gh' + kh + m + askW });
      } },
      { d: 2, kind: 'concepto', tipo: 'Cambios en la fuerza de gravedad', micro: 'cuadrado', gen: R => {
        const fm = R.pick([2, 3]), fr = R.pick([2, 3]), both = R.int(0, 1) === 1;
        const num = both ? fm * fm : fm, den = fr * fr;
        const gg = (x, y) => (y ? gg(y, x % y) : x), k = gg(num, den), fmt = (p, q) => (q === 1 ? `$${p}\\,F$` : `$\\tfrac{${p}}{${q}}\\,F$`);
        const ok = fmt(num / k, den / k), cands = [[num, fr], [num * den, 1], [fr, num], [num, 1], [1, den]].map(([p, q]) => { const kk = gg(p, q); return fmt(p / kk, q / kk); }).filter(x => x !== ok);
        return X(CON(R, ok, [...new Set(cands)].map(t => ({ t, mis: 'cuadrado' }))), {
          q: `Dos asteroides se atraen con una fuerza F. Si ${both ? `la masa de CADA uno se multiplica por ${fm}` : `la masa de uno de ellos se multiplica por ${fm}`} y la distancia entre sus centros se multiplica por ${fr}, ¿cuál es la nueva fuerza?`,
          sol: `$F' = G\\,\\dfrac{${both ? `(${fm}m_1)(${fm}m_2)` : `(${fm}m_1)\\,m_2`}}{(${fr}r)^2} = \\dfrac{${num}}{${den}}\\,F$. Las masas entran directas (arriba) y la distancia al cuadrado (abajo).`, key: 'gF' + fm + fr + both
        });
      } },
      { d: 3, kind: 'pasos', tipo: 'Gravedad en otro planeta', micro: 'cuadrado', gen: R => {
        const [kM, kR] = R.pick([[2, 2], [4, 2], [8, 2], [1, 2], [9, 3], [16, 2], [0.5, 0.5], [3, 3]]), gP = 10 * kM / (kR * kR), m = R.pick([50, 60, 70, 80]), W = m * gP;
        if (!Number.isInteger(gP * 4)) return null;
        return X(NUM(W, 'N', [{ v: m * 10 * kM / kR, mis: 'cuadrado' }, { v: m * gP / 10, mis: 'masa-peso' }, { v: m * 10 * kR * kR / kM, mis: 'despeje' }, { v: m * 10 }]), {
          q: `Un planeta tiene ${kM === 1 ? 'la misma masa que' : kM < 1 ? 'la mitad de la masa de' : kM + ' veces la masa de'} la Tierra y ${kR < 1 ? 'la mitad del radio' : kR + ' veces el radio'} de la Tierra. ¿Cuánto pesaría allí una persona de ${U(m, 'kg')}? (En la Tierra, $g = 10\\un{m/s^2}$.)`,
          sol: { datos: ['M_P = ' + n(kM) + 'M_T', 'R_P = ' + n(kR) + 'R_T', 'm = ' + D(m, 'kg')], incog: 'W_P', principio: 'En la superficie: $g = \\dfrac{G\\,M}{R^2}$. Compara con la Tierra (G se simplifica).', pasos: [['\\dfrac{g_P}{g_T} = \\dfrac{M_P}{M_T}\\cdot\\left(\\dfrac{R_T}{R_P}\\right)^2'], ['g_P = ' + D(10, 'm/s^2') + '\\cdot \\dfrac{' + n(kM) + '}{' + n(kR * kR) + '} = ' + D(gP, 'm/s^2')], ['W_P = m\\,g_P = ' + D(m, 'kg') + '\\cdot ' + D(gP, 'm/s^2')]], res: 'W_P = ' + D(W, 'N'), verif: 'Su masa sigue siendo ' + m + ' kg; solo cambia el peso ✓' }, key: 'plan' + kM + kR + m });
      } },
      { d: 2, kind: 'grafica', tipo: 'Gráfica peso–masa', micro: 'pendiente-area', gen: R => {
        const g = R.pick([1.6, 3.7, 10, 25, 4, 8]), mm = R.pick([4, 5, 10]), pts = [0, mm / 2, mm].map(x => [x, L.round(g * x, 2)]);
        return X(NUM(g, 'm/s^2', [{ v: g * mm, mis: 'graf-altura' }, { v: g === 10 ? 5 : 10 }, { v: g * mm / 2, mis: 'graf-altura' }]), {
          q: 'Una sonda mide el peso de varias pesas en la superficie de un planeta y hace la gráfica de la figura. ¿Cuánto vale g en ese planeta?',
          fig: { kind: 'graf', pts, xl: 'm (kg)', yl: 'W (N)', pend: [0, mm], dy: 'ΔW' },
          sol: { principio: '$W = m\\,g$ es una recta por el origen: g es la pendiente.', pasos: [['g = \\dfrac{\\Delta W}{\\Delta m}'], ['g = \\dfrac{' + n(pts[2][1]) + '\\un{N}}{' + n(mm) + '\\un{kg}}']], res: 'g = ' + D(g, 'm/s^2'), verif: 'N/kg = m/s² ✓' + (g === 1.6 ? ' Es la gravedad de la Luna.' : g === 3.7 ? ' Es la gravedad de Marte.' : '') }, key: 'Wm' + g + mm });
      } }
    ]
  };

  // ---------- 2.3 Rozamiento y resistencia del aire ----------
  C.f23 = {
    pista: 'Rozamiento cinético: f = μk·N, opuesto al deslizamiento. Rozamiento estático: vale lo que haga falta, hasta un máximo μs·N.',
    objetivo: ['Calcular el rozamiento cinético con f = μk·N', 'Saber cuándo el rozamiento estático es menor que su máximo', 'Explicar cualitativamente la resistencia del aire y la velocidad terminal'],
    teoria: BOARD({
      idea: '<p>El rozamiento aparece entre superficies en contacto y se opone al deslizamiento (o al intento de deslizar). Depende de la normal (qué tan fuerte se aprietan) y del tipo de superficies (μ), no del área de contacto.</p>',
      ley: 'Cinético (hay deslizamiento): $f_k = \\mu_k\\,N$. Estático (no hay deslizamiento): $f_s \\le \\mu_s\\,N$; vale lo justo para impedir el movimiento. Normalmente $\\mu_s > \\mu_k$, y suelen ser menores que 1, aunque pueden llegar a 1 o más (hule sobre concreto seco).',
      si: '<p>Cuerpos que se deslizan o que están a punto de deslizarse. Primero halla la normal con $\\sum F_y = 0$; después el rozamiento.</p>',
      no: '<p>No uses $\\mu_s N$ si el cuerpo está quieto y nadie lo empuja hasta el límite: el rozamiento estático solo vale lo necesario. No uses $\\mu mg$ si hay fuerzas inclinadas o un plano inclinado: usa $\\mu N$.</p>',
      unid: '<p>μ no tiene unidades. f y N en newtons.</p>',
      extra: '<h4>Resistencia del aire (solo cualitativo)</h4><p>Crece con la rapidez y con el área. Un paracaidista acelera hasta que el aire lo frena con una fuerza igual a su peso: desde ahí cae con <b>velocidad terminal</b> constante.</p>'
    }),
    ej: [[4, 3], [6, 9], [2, 5]],
    errores: ['Usar μ·m en vez de μ·m·g (masa en lugar de peso).', 'Calcular siempre el rozamiento estático como μs·N aunque el empuje sea menor.', 'Poner el rozamiento a favor del movimiento.', 'Usar μ·mg en un plano inclinado (la normal es mg cos θ).'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Rozamiento cinético', micro: 'dcl', gen: R => {
        const mu = R.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6]), m = R.pick([2, 4, 5, 10, 20, 40]), f = mu * m * 10;
        return X(NUM(f, 'N', [{ v: mu * m, mis: 'masa-peso' }, { v: m * 10, mis: 'normal-mg' }, { v: m * 10 / mu, mis: 'despeje' }]), {
          q: `Una caja de ${U(m, 'kg')} se desliza sobre un piso horizontal. El coeficiente de rozamiento cinético es $\\mu_k = ${n(mu)}$. ¿Cuánto vale la fuerza de rozamiento?`, g: 10,
          fig: { kind: 'dcl', m: 'm', suelo: 1, fuerzas: [{ a: 180, l: 'f_k', m: 0.3 + mu * 0.5 }, { a: 90, l: 'N', m: 0.6 }, { a: 270, l: 'mg', m: 0.6 }] },
          sol: { datos: ['m = ' + D(m, 'kg'), '\\mu_k = ' + n(mu)], incog: 'f_k', principio: 'En un piso horizontal, sin otras fuerzas verticales: $N = mg$; luego $f_k = \\mu_k N$.', pasos: [['N = m\\,g = ' + D(m * 10, 'N'), 'f_k = \\mu_k\\,N'], ['f_k = ' + n(mu) + '\\cdot ' + D(m * 10, 'N')]], res: 'f_k = ' + D(f, 'N'), verif: 'Con μ menor que 1, el rozamiento es menor que el peso ✓' }, key: 'fk' + mu + m, chk: { mu } });
      } },
      { d: 2, kind: 'problema', tipo: 'Hallar el coeficiente', micro: 'dcl', gen: R => {
        const mu = R.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75]), m = R.pick([4, 8, 10, 20, 40]), F = mu * m * 10;
        if (!Number.isInteger(F)) return null;
        return X(NUM(mu, '', [{ v: F / m, mis: 'masa-peso' }, { v: m * 10 / F, mis: 'despeje' }, { v: F / 100 }, { v: 0 }], { d: 2, noExtra: true }), {
          q: `Para arrastrar un mueble de ${U(m, 'kg')} con velocidad constante sobre el piso hay que empujarlo horizontalmente con ${U(F, 'N')}. ¿Cuál es el coeficiente de rozamiento cinético?`, g: 10,
          fig: { kind: 'dcl', m: 'm', suelo: 1, fuerzas: [{ a: 0, l: 'F', m: 0.6 }, { a: 180, l: 'f_k', m: 0.6 }, { a: 90, l: 'N', m: 0.6 }, { a: 270, l: 'mg', m: 0.6 }] },
          sol: { datos: ['m = ' + D(m, 'kg'), 'F = ' + D(F, 'N'), 'v = \\text{constante}'], incog: '\\mu_k', principio: 'Velocidad constante ⇒ equilibrio: el empuje es igual al rozamiento.', pasos: [['F - \\mu_k\\,m\\,g = 0'], ['\\mu_k = \\dfrac{F}{m\\,g}'], ['\\mu_k = \\dfrac{' + D(F, 'N') + '}{' + D(m * 10, 'N') + '}']], res: '\\mu_k = ' + n(mu), verif: 'μ no tiene unidades (N/N) y aquí el empuje es menor que el peso, así que μ es menor que 1 ✓' }, key: 'mu' + mu + m, chk: { mu } });
      } },
      { d: 2, kind: 'problema', tipo: 'Distancia hasta detenerse por rozamiento', micro: 'cuadrado', gen: R => {
        const [v0, mu] = R.pick([[10, 0.5], [4, 0.2], [6, 0.3], [8, 0.4], [10, 0.25], [12, 0.6], [6, 0.6], [20, 0.5], [5, 0.25]]), a = mu * 10, d = v0 * v0 / (2 * a);
        return X(NUM(d, 'm', [{ v: v0 / (2 * a), mis: 'cuadrado' }, { v: v0 * v0 / a, mis: 'mitad' }, { v: v0 * v0 / (2 * mu), mis: 'masa-peso' }]), {
          q: `Una caja se desliza por un piso horizontal con $\\mu_k = ${n(mu)}$. Al inicio va a ${U(v0, 'm/s')} y nadie la empuja. ¿Qué distancia recorre hasta detenerse?`, g: 10,
          sol: { datos: ['v_0 = ' + D(v0, 'm/s'), '\\mu_k = ' + n(mu)], incog: 'd', principio: 'El rozamiento es la fuerza neta: $-\\mu_k m g = m a$, así que $a = -\\mu_k g$ (la masa se simplifica). Después, MRUV sin tiempo.', pasos: [['a = -\\mu_k\\,g = -' + D(a, 'm/s^2'), '0 = v_0^2 + 2a\\,d'], ['d = \\dfrac{v_0^2}{2\\mu_k\\,g}'], ['d = \\dfrac{(' + D(v0, 'm/s') + ')^2}{2\\cdot ' + n(mu) + '\\cdot ' + D(10, 'm/s^2') + '}']], res: 'd = ' + D(d, 'm'), verif: `Tarda $t = v_0/|a| = ${L.t(v0 / a)}$ s; $d = \\tfrac{v_0}{2}\\,t = ${n(d)}\\un{m}$ ✓` }, conv: 'Convención: positivo en el sentido del movimiento.', key: 'stop' + v0 + mu, chk: { mu, eq: [v0 / 2 * v0 / a, d] } });
      } },
      { d: 2, kind: 'concepto', tipo: 'Rozamiento estático', micro: 'dcl', gen: CV([
        R => { const m = R.pick([20, 25, 40]), mus = 0.5, P = R.pick([30, 40, 60]), max = mus * m * 10; if (P >= max) return null; return { q: `Un baúl de ${U(m, 'kg')} está en reposo en el piso ($\\mu_s = 0{,}5$). Lo empujas horizontalmente con ${U(P, 'N')} y no se mueve. ¿Cuánto vale el rozamiento estático?`, g: 10, fig: { kind: 'dcl', m: 'm', suelo: 1, fuerzas: [{ a: 0, l: 'F', m: 0.5 }, { a: 180, l: 'f_s', m: 0.5 }, { a: 90, l: 'N', m: 0.6 }, { a: 270, l: 'mg', m: 0.6 }] }, ok: `$${Ui(P, 'N')}$`, wr: [{ t: `$${Ui(max, 'N')}$ (= μs·N)`, mis: 'fs-max' }, { t: '$0\\un{N}$, porque no se mueve', mis: 'fuerza-mov' }, { t: `$${Ui(m * 10, 'N')}$`, mis: 'normal-mg' }], s: `El baúl está en equilibrio: el rozamiento estático vale lo mismo que el empuje, ${P} N. El valor $\\mu_s N = ${max}\\un{N}$ es el MÁXIMO que podría llegar a valer; solo con un empuje mayor que ${max} N empezaría a moverse.`, k: 'fs' + m + P }; },
        { q: 'Una persona camina sobre una vereda seca. ¿Qué fuerza la impulsa hacia adelante?', ok: 'El rozamiento estático del piso sobre su zapato, hacia adelante.', wr: [{ t: 'Su propia fuerza interna, sin intervención del piso.', mis: 'fuerza-mov' }, { t: 'El rozamiento, pero apuntando hacia atrás.', mis: 'roz-contra-mov' }, { t: 'La normal del piso.', mis: 'normal-mg' }], s: 'El pie empuja el piso hacia atrás; el piso responde con rozamiento estático hacia adelante (el pie no resbala). Por eso es difícil caminar sobre hielo.', k: 'caminar' },
        R => { const m = R.pick([10, 20]); return { q: `Un bloque de ${U(m, 'kg')} está quieto sobre una rampa inclinada 37°. ¿Hacia dónde apunta el rozamiento estático y cuánto vale?`, g: 10, fig: { kind: 'plano', ang: 37, m: 'm', fuerzas: [{ l: 'N', dir: 'N' }, { l: 'mg', dir: 'mg', m: 0.7 }, { l: 'f_s', dir: 'arriba', m: 0.45 }] }, ok: `Hacia arriba de la rampa, $${Ui(m * 6, 'N')}$.`, wr: [{ t: `Hacia abajo de la rampa, $${Ui(m * 6, 'N')}$.`, mis: 'signo' }, { t: `Hacia arriba de la rampa, $${Ui(m * 8, 'N')}$.`, mis: 'cos-sen' }, { t: `Hacia arriba de la rampa, $${Ui(m * 10, 'N')}$.`, mis: 'normal-mg' }], s: 'Sin rozamiento, el bloque resbalaría hacia abajo; el rozamiento estático apunta hacia arriba y equilibra a $mg\\sen 37^{\\circ} = ' + n(m * 6) + '\\un{N}$.', k: 'rampa' + m }; }
      ]) },
      { d: 3, kind: 'pasos', tipo: 'Aceleración con rozamiento', micro: 'dcl', gen: R => {
        const m = R.pick([2, 4, 5, 10]), mu = R.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), a = R.pick([1, 2, 3, 4]), F = m * a + mu * m * 10;
        if (!Number.isInteger(F * 2)) return null;
        return X(NUM(a, 'm/s^2', [{ v: F / m, mis: 'dcl' }, { v: (F + mu * m * 10) / m, mis: 'signo' }, { v: (F - mu * m) / m, mis: 'masa-peso' }, { v: mu * 10 }]), {
          q: `Se jala una caja de ${U(m, 'kg')} con una fuerza horizontal de ${U(F, 'N')} sobre un piso con $\\mu_k = ${n(mu)}$. ¿Cuál es su aceleración?`, g: 10,
          fig: { kind: 'dcl', m: 'm', suelo: 1, fuerzas: [{ a: 0, l: 'F', m: 0.8 }, { a: 180, l: 'f_k', m: 0.8 * mu * m * 10 / F }, { a: 90, l: 'N', m: 0.6 }, { a: 270, l: 'mg', m: 0.6 }] },
          sol: { datos: ['m = ' + D(m, 'kg'), 'F = ' + D(F, 'N'), '\\mu_k = ' + n(mu)], incog: 'a', principio: 'Segunda ley en x; la normal sale de $\\sum F_y = 0$.', pasos: [['N = m\\,g = ' + D(m * 10, 'N'), 'F - \\mu_k\\,N = m\\,a'], ['a = \\dfrac{F - \\mu_k\\,m\\,g}{m}'], ['a = \\dfrac{' + D(F, 'N') + ' - ' + n(mu) + '\\cdot ' + D(m * 10, 'N') + '}{' + D(m, 'kg') + '} = \\dfrac{' + n(m * a) + '\\un{N}}{' + D(m, 'kg') + '}']], res: 'a = ' + D(a, 'm/s^2'), verif: 'Sin rozamiento sería ' + L.t(F / m) + ' m/s²; con rozamiento es menor ✓' }, conv: 'Convención: positivo hacia donde se jala.', key: 'arz' + m + mu + a, chk: { mu } });
      } },
      { d: 2, kind: 'grafica', tipo: 'Velocidad terminal', gen: CV([
        R => { const vt = R.pick([50, 60]); return { q: 'La gráfica muestra la rapidez de un paracaidista desde que salta (todavía sin abrir el paracaídas). ¿Qué pasa en la parte donde la curva se vuelve horizontal?', fig: { kind: 'graf', pts: [[0, 0], [2, 0.36 * vt], [4, 0.62 * vt], [6, 0.8 * vt], [8, 0.9 * vt], [10, 0.96 * vt], [12, 0.99 * vt], [14, vt], [16, vt]], yl: 'v (m/s)' }, ok: 'La resistencia del aire iguala al peso: fuerza neta cero, velocidad terminal.', wr: [{ t: 'El paracaidista se detiene en el aire.', mis: 'graf-altura' }, { t: 'El peso disminuye hasta hacerse cero.', mis: 'masa-peso' }, { t: 'La aceleración es máxima.', mis: 'graf-altura' }], s: 'La pendiente (aceleración) se va haciendo cero porque el aire frena más a mayor rapidez. Cuando la resistencia iguala al peso, la fuerza neta es cero y la rapidez se mantiene (' + vt + ' m/s aprox.). No se detiene: sigue cayendo rápido.', k: 'vt' + vt }; },
        { q: 'Un paracaidista que cae a velocidad terminal abre el paracaídas. ¿Qué pasa justo después?', ok: 'La resistencia del aire supera al peso y frena hasta una nueva velocidad terminal, más baja.', wr: [{ t: 'Sube durante un rato.', mis: 'fuerza-mov' }, { t: 'Su peso disminuye.', mis: 'masa-peso' }, { t: 'Sigue a la misma rapidez porque ya era constante.', mis: 'fuerza-mov' }], s: 'Con más área, el aire lo frena con una fuerza mayor que su peso: la fuerza neta apunta hacia arriba y la rapidez disminuye (sigue bajando). Al frenar, la resistencia baja hasta igualar otra vez al peso, con una velocidad terminal menor.', fig: { kind: 'graf', pts: [[0, 50], [1, 50], [2, 20], [3, 10], [4, 6], [5, 5], [6, 5]], yl: 'v (m/s)' }, k: 'abre' }
      ]) },
      { d: 3, kind: 'pasos', tipo: 'Plano inclinado con rozamiento', micro: 'componentes', gen: R => {
        const [th, mu, a] = R.pick([[37, 0.25, 4], [37, 0.5, 2], [37, 0.125, 5], [53, 0.5, 5], [53, 0.25, 6.5], [53, 0.2, 6.8]]), m = R.pick([2, 4, 5, 10]), [s, c] = TRIG[th];
        return X(NUM(a, 'm/s^2', [{ v: 10 * s, mis: 'dcl' }, { v: 10 * (s + mu * c), mis: 'signo' }, { v: 10 * (c - mu * s), mis: 'cos-sen' }, { v: 10 * (s - mu), mis: 'normal-mg' }]), {
          q: `Un bloque de ${U(m, 'kg')} baja deslizándose por un plano inclinado ${th}° con $\\mu_k = ${n(mu)}$. ¿Cuál es su aceleración?`, g: 10,
          fig: { kind: 'plano', ang: th, m: 'm', fuerzas: [{ l: 'N', dir: 'N' }, { l: 'mg', dir: 'mg', m: 0.7 }, { l: 'f_k', dir: 'arriba', m: 0.35 }] },
          sol: { datos: ['m = ' + D(m, 'kg'), '\\theta = ' + th + '^{\\circ}', '\\mu_k = ' + n(mu)], incog: 'a', principio: 'Ejes a lo largo del plano. La normal es $mg\\cos\\theta$ (no mg); el rozamiento apunta hacia arriba del plano porque el bloque baja.', pasos: [['N = m\\,g\\cos\\theta', 'm\\,g\\sen\\theta - \\mu_k\\,m\\,g\\cos\\theta = m\\,a'], ['a = g\\,(\\sen\\theta - \\mu_k\\cos\\theta)'], ['a = ' + D(10, 'm/s^2') + '\\cdot (' + n(s) + ' - ' + n(mu) + '\\cdot ' + n(c) + ')']], res: 'a = ' + D(a, 'm/s^2'), verif: 'Es menor que $g\\sen\\theta = ' + n(10 * s) + '\\uf{m}{s^2}$ (sin rozamiento) ✓. La masa no influye.' }, conv: 'Convención: x positivo hacia abajo a lo largo del plano.', key: 'plr' + th + mu + m, chk: { mu, eq: [10 * (s - mu * c), a] } });
      } },
      { d: 2, kind: 'problema', tipo: 'Caída con resistencia del aire', micro: 'dcl', gen: R => {
        const m = R.pick([2, 4, 5, 50, 60, 80]), a = R.pick([2, 3, 4, 6, 7, 8]), F = m * (10 - a);
        return X(NUM(a, 'm/s^2', [{ v: 10, mis: 'pesado-cae' }, { v: F / m, mis: 'dcl' }, { v: 10 + F / m, mis: 'signo' }]), {
          q: `Un objeto de ${U(m, 'kg')} cae. En cierto instante, el aire lo frena con una fuerza de ${U(F, 'N')} hacia arriba. ¿Cuál es su aceleración en ese instante?`, g: 10,
          fig: { kind: 'dcl', m: 'm', fuerzas: [{ a: 90, l: 'F_aire', m: 0.3 + 0.5 * F / (m * 10) }, { a: 270, l: 'mg', m: 0.8 }] },
          sol: { datos: ['m = ' + D(m, 'kg'), 'F_{aire} = ' + D(F, 'N')], incog: 'a', principio: 'Segunda ley en vertical: el peso jala hacia abajo y el aire empuja hacia arriba.', pasos: [['m\\,g - F_{aire} = m\\,a', 'a = \\dfrac{m\\,g - F_{aire}}{m}'], ['a = \\dfrac{' + D(m * 10, 'N') + ' - ' + D(F, 'N') + '}{' + D(m, 'kg') + '}']], res: 'a = ' + D(a, 'm/s^2') + '\\ \\text{hacia abajo}', verif: 'Es menor que g, porque el aire le quita una parte del peso ✓' }, conv: 'Convención: positivo hacia abajo.', key: 'aire' + m + a });
      } },
      { d: 2, kind: 'concepto', tipo: 'Tres momentos de la caída', gen: CV([
        { q: 'Una persona salta de un avión y todavía no abre el paracaídas. Desde que salta hasta que llega a la velocidad terminal, ¿cómo cambian su aceleración y su rapidez?', ok: 'La aceleración disminuye y la rapidez aumenta.', wr: [{ t: 'La aceleración y la rapidez aumentan.', mis: 'fuerza-prop-v' }, { t: 'La aceleración y la rapidez disminuyen.', mis: 'fuerza-prop-v' }, { t: 'La aceleración aumenta y la rapidez disminuye.', mis: 'terminal-quieto' }], s: 'Al ganar rapidez, el aire empuja más y la fuerza neta baja: la aceleración disminuye. Pero mientras no llegue a cero, la rapidez sigue aumentando.' },
        R => { const m = R.pick([60, 70, 80]), W1 = m * 10; return { q: `Una paracaidista de ${U(m, 'kg')} pesa ${U(W1, 'N')}. Durante la caída, el aire la frena con $0$, después con ${U(W1 / 2, 'N')} y al final con ${U(W1, 'N')}. ¿En cuál de los tres momentos va más rápido?`, ok: 'En el último: el aire empuja más porque ella va más rápido.', wr: [{ t: 'En el primero: ahí la aceleración es mayor.', mis: 'fuerza-prop-v' }, { t: 'En el segundo: la fuerza neta todavía la impulsa y el aire aún es poco.', mis: 'fuerza-prop-v' }, { t: 'En los dos primeros va igual y en el último ya se detuvo.', mis: 'terminal-quieto' }], s: 'La fuerza del aire crece con la rapidez: donde el aire empuja más, va más rápido. En el último momento la aceleración es cero, pero la rapidez es la mayor de las tres.' }; }
      ]) },
      { d: 2, kind: 'concepto', tipo: 'Dos esferas que caen', gen: CV([
        R => { const [a, b] = R.pick([[1, 4], [2, 10], [1, 5], [2, 8]]); return { q: `Dos esferas del mismo tamaño y la misma superficie, de ${U(a, 'kg')} y ${U(b, 'kg')}, se sueltan a la vez desde muy alto, en el aire. ¿Cuál alcanza mayor velocidad terminal?`, ok: `La de ${U(b, 'kg')}: necesita más rapidez para que el aire iguale su peso.`, wr: [{ t: `La de ${U(a, 'kg')}: al ser más liviana, el aire casi no la frena.`, mis: 'dcl' }, { t: 'Las dos la misma: todos los cuerpos caen igual, también en el aire.', mis: 'dcl' }, { t: 'Ninguna: en el aire los cuerpos ganan rapidez siempre.', mis: 'fuerza-mov' }], s: `La velocidad terminal llega cuando el aire iguala al peso: ${U(a * 10, 'N')} para una y ${U(b * 10, 'N')} para la otra. Con el mismo tamaño, la más pesada necesita ir más rápido para que el aire la equilibre.` }; },
        R => { const [a, b] = R.pick([[1, 4], [2, 10], [1, 5], [2, 8]]); return { q: `Dos esferas del mismo tamaño, de ${U(a, 'kg')} y ${U(b, 'kg')}, se sueltan a la vez desde la misma altura dentro de un tubo sin aire. ¿Cuál llega primero al fondo?`, ok: 'Llegan juntas.', wr: [{ t: `La de ${U(b, 'kg')}, porque pesa más.`, mis: 'pesado-cae' }, { t: `La de ${U(a, 'kg')}, porque cuesta menos moverla.`, mis: 'pesado-cae' }, { t: 'Ninguna: sin aire no caen, flotan.', mis: 'orbita-sin-g' }], s: 'Sin aire, la única fuerza es el peso. La más pesada recibe más fuerza, pero también cuesta más acelerarla: la masa se cancela y las dos caen con aceleración g.' }; }
      ]) }
    ]
  };

  // ---------- 2.4 Tercera ley ----------
  C.f24 = {
    pista: 'Tercera ley: si A empuja a B, B empuja a A con una fuerza igual y opuesta. Actúan sobre cuerpos DISTINTOS.',
    objetivo: ['Identificar pares de acción y reacción', 'Explicar por qué acción y reacción no se anulan', 'Comparar fuerzas y aceleraciones en choques y empujones'],
    teoria: BOARD({
      idea: '<p>Las fuerzas siempre vienen en pares: no puedes empujar sin ser empujado. Cuando un mosquito choca con el parabrisas de un bus, las dos fuerzas son iguales; lo distinto es el efecto, porque el mosquito tiene muchísima menos masa.</p>',
      ley: '<b>Tercera ley de Newton:</b> $$\\vec{F}_{A\\to B} = -\\vec{F}_{B\\to A}$$ Mismo tamaño, misma línea, sentidos opuestos, mismo tipo de fuerza y actúan sobre cuerpos distintos.',
      si: '<p>Para encontrar la fuerza que un cuerpo hace sobre otro (choques, empujones, cohetes, caminar, nadar). Para hallar la reacción del peso: es la atracción del objeto sobre la Tierra.</p>',
      no: '<p>No sumes acción y reacción en el mismo diagrama de cuerpo libre: cada una va en el diagrama de un cuerpo distinto. La normal NO es la reacción del peso.</p>',
      unid: '<p>Las dos fuerzas del par tienen la misma magnitud en N. Las aceleraciones pueden ser muy distintas: $a = F/m$.</p>'
    }),
    ej: [[3, 4], [4, 7]],
    errores: ['Creer que el cuerpo más grande o más rápido hace más fuerza en un choque.', 'Decir que la normal es la reacción del peso.', 'Pensar que acción y reacción se anulan y por eso nada podría moverse.', 'Creer que un cohete necesita aire para empujar.'],
    preguntas: [
      { d: 1, kind: 'concepto', tipo: 'Fuerzas en un choque', gen: CV([
        R => { const m1 = R.pick([1000, 1200]), m2 = R.pick([8000, 12000]); return { q: `Un auto de ${U(m1, 'kg')} choca de frente con un camión de ${U(m2, 'kg')}. Durante el choque, ¿cómo es la fuerza que el camión ejerce sobre el auto comparada con la que el auto ejerce sobre el camión?`, ok: 'Son iguales en magnitud.', wr: [{ t: 'La del camión sobre el auto es mayor.', mis: 'choque-grande' }, { t: 'La del auto sobre el camión es mayor, porque el auto se deforma más.', mis: 'choque-grande' }, { t: 'Depende de cuál iba más rápido.', mis: 'choque-grande' }], s: `Tercera ley: las dos fuerzas son iguales y opuestas, siempre. El auto sufre más porque, con la misma fuerza, su aceleración es unas ${L.t(L.round(m2 / m1, 1))} veces la del camión ($a = F/m$).`, k: 'choq' + m1 + m2 }; },
        { q: 'Un mosquito choca contra el parabrisas de un bus en movimiento. ¿Qué es cierto durante el impacto?', ok: 'La fuerza sobre el mosquito y la fuerza sobre el parabrisas son iguales en magnitud.', wr: [{ t: 'El bus ejerce más fuerza porque es más grande.', mis: 'choque-grande' }, { t: 'El mosquito no ejerce ninguna fuerza sobre el bus.', mis: 'choque-grande' }, { t: 'El bus ejerce más fuerza porque se mueve más rápido.', mis: 'choque-grande' }], s: 'Las fuerzas son iguales (tercera ley). Las aceleraciones no: la del mosquito es enorme y la del bus, casi nula, porque sus masas son muy distintas.', k: 'mosquito' },
        { q: 'Una persona golpea una pared con el puño. ¿Por qué le duele la mano?', ok: 'Porque la pared le devuelve una fuerza igual a la del golpe.', wr: [{ t: 'Porque la pared es más grande y ejerce más fuerza.', mis: 'choque-grande' }, { t: 'Porque la pared no ejerce fuerza y la mano se frena sola.', mis: 'fuerza-mov' }, { t: 'Porque la fuerza del golpe se devuelve duplicada.', mis: 'choque-grande' }], s: 'La pared empuja la mano con la misma fuerza con la que la mano empuja la pared. Cuanto más fuerte golpeas, más fuerte te empuja de vuelta.', k: 'pared' }
      ]) },
      { d: 2, kind: 'concepto', tipo: 'Identificar el par', gen: CV([
        { q: 'Un libro descansa sobre una mesa. Según la tercera ley, ¿cuál es la reacción al peso del libro (la Tierra atrae al libro)?', ok: 'El libro atrae a la Tierra hacia arriba con una fuerza igual.', wr: [{ t: 'La fuerza normal de la mesa sobre el libro.', mis: 'accion-mismo-cuerpo' }, { t: 'La fuerza del libro sobre la mesa.', mis: 'accion-mismo-cuerpo' }, { t: 'No tiene reacción porque el libro está quieto.', mis: 'accion-mismo-cuerpo' }], s: 'El par de «Tierra atrae libro» es «libro atrae Tierra»: mismo tipo de fuerza (gravedad) y sobre el otro cuerpo. La normal también actúa sobre el libro, así que no puede ser su par: es igual al peso solo porque el libro está en equilibrio.', k: 'libro' },
        { q: 'Un caballo jala una carreta. Si la carreta jala al caballo con una fuerza igual y opuesta, ¿cómo es posible que avancen?', ok: 'Las dos fuerzas actúan sobre cuerpos distintos; el conjunto avanza porque el suelo empuja los cascos hacia adelante con más fuerza que el rozamiento que frena a la carreta.', wr: [{ t: 'No es posible: las fuerzas se anulan y no deberían moverse.', mis: 'accion-mismo-cuerpo' }, { t: 'El caballo jala un poco más fuerte de lo que la carreta lo jala.', mis: 'choque-grande' }, { t: 'La carreta reacciona con retraso.', mis: 'accion-mismo-cuerpo' }], s: 'Acción y reacción nunca se anulan porque actúan sobre cuerpos distintos. Para saber si la carreta acelera, suma solo las fuerzas SOBRE la carreta: el jalón del caballo y el rozamiento.', k: 'caballo' },
        { q: 'Un nadador empuja el agua hacia atrás con los brazos. ¿Qué lo hace avanzar?', ok: 'El agua lo empuja hacia adelante (reacción).', wr: [{ t: 'Su propio impulso, sin que el agua haga nada.', mis: 'impetu' }, { t: 'El agua se aparta y deja de frenarlo.', mis: 'fuerza-mov' }, { t: 'La flotación.', mis: 'normal-mg' }], s: 'El nadador empuja el agua hacia atrás; el agua empuja al nadador hacia adelante con la misma fuerza.', k: 'nadador' }
      ]) },
      { d: 2, kind: 'concepto', tipo: 'Cohetes y retroceso', gen: CV([
        { q: 'En el espacio no hay aire. ¿Cómo acelera un cohete?', ok: 'Expulsa gases hacia atrás y los gases empujan al cohete hacia adelante.', wr: [{ t: 'Los gases empujan contra el aire que hay detrás.', mis: 'accion-mismo-cuerpo' }, { t: 'No puede acelerar en el espacio; solo sigue por inercia.', mis: 'fuerza-mov' }, { t: 'La gravedad del Sol lo empuja.', mis: 'orbita-sin-g' }], s: 'El cohete empuja los gases hacia atrás y los gases empujan al cohete hacia adelante (tercera ley). No necesita nada contra qué apoyarse.', k: 'cohete' },
        { q: 'Al disparar, un rifle «patea» hacia atrás. Comparada con la fuerza sobre la bala, ¿cómo es la fuerza sobre el rifle?', ok: 'Igual en magnitud y de sentido opuesto.', wr: [{ t: 'Mucho menor, porque el rifle casi no se mueve.', mis: 'choque-grande' }, { t: 'Mucho mayor, porque el rifle es más pesado.', mis: 'choque-grande' }, { t: 'Cero: la bala es la única que recibe fuerza.', mis: 'accion-mismo-cuerpo' }], s: 'Las fuerzas son iguales; el rifle acelera mucho menos porque tiene mucha más masa.', k: 'rifle' },
        { q: 'Inflas un globo y lo sueltas sin amarrar. El aire sale hacia atrás y el globo sale disparado hacia adelante. ¿Qué empuja al globo?', ok: 'El aire que sale: el globo empuja al aire hacia atrás y el aire empuja al globo hacia adelante.', wr: [{ t: 'El aire de la habitación, contra el que se apoya el chorro.', mis: 'accion-mismo-cuerpo' }, { t: 'Nada: el globo se mueve solo porque ya tenía impulso guardado.', mis: 'impetu' }, { t: 'La presión del aire de afuera, que es mayor delante del globo.', mis: 'fuerza-mov' }], s: 'Es un cohete casero: el par acción–reacción es globo↔aire expulsado. Las dos fuerzas actúan sobre cuerpos distintos (una sobre el aire, otra sobre el globo).', k: 'globo' },
        { q: 'Un bombero sostiene una manguera que lanza un chorro fuerte de agua hacia adelante. ¿Por qué debe sujetarla con firmeza?', ok: 'Porque la manguera empuja el agua hacia adelante y el agua empuja la manguera hacia atrás.', wr: [{ t: 'Porque el agua pesa mucho dentro de la manguera.', mis: 'masa-peso' }, { t: 'Porque el chorro choca con el aire y rebota hacia la manguera.', mis: 'accion-mismo-cuerpo' }, { t: 'No hace falta: el agua sale y no ejerce fuerza sobre la manguera.', mis: 'accion-mismo-cuerpo' }], s: 'Tercera ley: si la boquilla ejerce una fuerza sobre el agua hacia adelante, el agua ejerce sobre la boquilla una fuerza igual hacia atrás (retroceso).', k: 'manguera' }
      ]) },
      { d: 2, kind: 'problema', tipo: 'Empujón entre patinadores', micro: 'despeje', gen: R => {
        const m1 = R.pick([40, 50, 60]), m2 = R.pick([60, 75, 80, 100]), a1 = R.pick([1.5, 2, 3, 4]), F = m1 * a1, a2 = F / m2;
        if (!Number.isInteger(a2 * 100) || m1 === m2) return null;
        return X(NUM(a2, 'm/s^2', [{ v: a1, mis: 'choque-grande' }, { v: a1 * m2 / m1, mis: 'despeje' }, { v: F, mis: 'dcl' }]), {
          q: `Dos patinadores en hielo (sin rozamiento) se empujan con las manos. Durante el empujón, el de ${U(m1, 'kg')} acelera a ${U(a1, 'm/s^2')}. ¿Cuál es la aceleración del de ${U(m2, 'kg')}?`,
          sol: { datos: ['m_1 = ' + D(m1, 'kg'), 'a_1 = ' + D(a1, 'm/s^2'), 'm_2 = ' + D(m2, 'kg')], incog: 'a_2', principio: 'Tercera ley: las fuerzas son iguales. Segunda ley para cada uno.', pasos: [['F = m_1\\,a_1 = m_2\\,a_2'], ['a_2 = \\dfrac{m_1\\,a_1}{m_2}'], ['a_2 = \\dfrac{' + D(m1, 'kg') + '\\cdot ' + D(a1, 'm/s^2') + '}{' + D(m2, 'kg') + '} = \\dfrac{' + D(F, 'N') + '}{' + D(m2, 'kg') + '}']], res: 'a_2 = ' + D(a2, 'm/s^2'), verif: 'El de ' + (m2 > m1 ? 'mayor' : 'menor') + ' masa acelera ' + (m2 > m1 ? 'menos' : 'más') + ' ✓' }, conv: 'Convención: cada aceleración positiva hacia donde se aleja cada patinador.', key: 'pat' + m1 + m2 + a1 });
      } },
      { d: 3, kind: 'pasos', tipo: 'Bloques en contacto', micro: 'dcl', gen: R => {
        const m1 = R.pick([2, 3, 4, 6]), m2 = R.pick([1, 2, 4, 6]), a = R.pick([1, 2, 3, 4]), F = (m1 + m2) * a, ask = R.pick(['a', 'P']), P = m2 * a;
        return X(NUM(ask === 'a' ? a : P, ask === 'a' ? 'm/s^2' : 'N', ask === 'a' ? [{ v: F / m1, mis: 'masa-total' }, { v: F / m2, mis: 'masa-total' }, { v: F * (m1 + m2) }] : [{ v: F, mis: 'accion-mismo-cuerpo' }, { v: m1 * a, mis: 'accion-mismo-cuerpo' }, { v: F - m2 * a / 2 }]), {
          q: `Dos bloques de ${U(m1, 'kg')} y ${U(m2, 'kg')} están juntos sobre un piso sin rozamiento. Una fuerza horizontal de ${U(F, 'N')} empuja al primero, que a su vez empuja al segundo. ${ask === 'a' ? '¿Cuál es la aceleración de los bloques?' : '¿Con qué fuerza empuja el primer bloque al segundo?'}`,
          fig: { kind: 'contacto', m1: L.t(m1) + ' kg', m2: L.t(m2) + ' kg', a: 1 },
          sol: { datos: ['m_1 = ' + D(m1, 'kg'), 'm_2 = ' + D(m2, 'kg'), 'F = ' + D(F, 'N')], incog: ask === 'a' ? 'a' : 'P', principio: 'Los dos bloques se mueven juntos: primero la segunda ley para el CONJUNTO; después para el bloque 2, sobre el que solo actúa P.', pasos: [['F = (m_1 + m_2)\\,a', 'P = m_2\\,a'], ['a = \\dfrac{F}{m_1 + m_2} = \\dfrac{' + D(F, 'N') + '}{' + D(m1 + m2, 'kg') + '} = ' + D(a, 'm/s^2')].concat(ask === 'P' ? ['P = ' + D(m2, 'kg') + '\\cdot ' + D(a, 'm/s^2')] : [])], res: ask === 'a' ? 'a = ' + D(a, 'm/s^2') : 'P = ' + D(P, 'N'), verif: `Bloque 1: $F - P = ${n(F)} - ${n(P)} = ${n(m1 * a)}\\un{N} = m_1\\,a$ ✓. Por la tercera ley, el bloque 2 empuja al 1 con ${n(P)} N hacia atrás.` }, conv: 'Convención: positivo en el sentido de F.', key: 'cont' + m1 + m2 + a + ask, chk: { eq: [F - P, m1 * a] } });
      } }
    ]
  };

  // ---------- 2.5 Movimiento circular uniforme ----------
  C.f25 = {
    pista: 'En un MCU la rapidez es constante, pero la velocidad cambia de dirección: hay aceleración centrípeta v²/r hacia el centro, y una fuerza neta hacia el centro que la produce.',
    objetivo: ['Calcular período, frecuencia, velocidad angular y rapidez', 'Calcular la aceleración y la fuerza centrípetas', 'Identificar qué fuerza real hace de fuerza centrípeta (sin «fuerza centrífuga»)'],
    teoria: BOARD({
      idea: '<p>En un movimiento circular uniforme (MCU) el cuerpo da vueltas con rapidez constante. Aunque la rapidez no cambie, la DIRECCIÓN de la velocidad cambia todo el tiempo, así que hay aceleración: apunta al centro (centrípeta).</p>',
      ley: '$$T = \\dfrac{1}{f} \\qquad \\omega = \\dfrac{2\\pi}{T} = 2\\pi f \\qquad v = \\omega\\,r = \\dfrac{2\\pi r}{T}$$ $$a_c = \\dfrac{v^2}{r} = \\omega^2 r \\qquad F_c = m\\,\\dfrac{v^2}{r}$$',
      si: '<p>Autos en curvas, piedras en una cuerda, satélites, ruedas, centrifugadoras. Pregúntate: ¿qué fuerza real (tensión, rozamiento, gravedad, normal) apunta al centro?</p>',
      no: '<p>La fuerza centrípeta no es una fuerza nueva: es el NOMBRE de la fuerza neta hacia el centro. No dibujes «fuerza centrífuga» en el diagrama de cuerpo libre (visto desde el suelo, no existe).</p>',
      unid: '<p>T en s, f en Hz (1/s), ω en rad/s, v en m/s, $a_c$ en $\\mathrm{m/s^2}$. Una revolución = $2\\pi$ rad.</p>'
    }),
    ej: [[1, 3], [2, 6], [5, 2]],
    errores: ['Decir que en MCU no hay aceleración porque la rapidez es constante.', 'Dibujar una fuerza centrífuga hacia afuera.', 'Olvidar elevar v al cuadrado en $v^2/r$.', 'Confundir período con frecuencia.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Período y frecuencia', micro: 'despeje', gen: R => {
        const N = R.pick([10, 20, 30, 40, 60]), t = R.pick([5, 10, 20, 30]), askT = R.int(0, 1) === 1, T = t / N, f = N / t;
        if (!Number.isInteger((askT ? T : f) * 100)) return null;
        const ctx = R.pick(['Una rueda de bicicleta', 'El ventilador de una computadora', 'Una lavadora en centrifugado', 'Un taladro a baja velocidad']);
        return X(NUM(askT ? T : f, askT ? 's' : 'Hz', [{ v: askT ? f : T, mis: 'despeje' }, { v: askT ? t * N : N * t, mis: 'despeje' }, { v: askT ? 2 * Math.PI * T : f / (2 * Math.PI), mis: 'despeje' }]), {
          q: `${ctx} da ${N} vueltas completas en ${U(t, 's')}, con rapidez constante. ¿Cuál es su ${askT ? 'período' : 'frecuencia'}?`,
          sol: { datos: ['N = ' + N + '\\ \\text{vueltas}', 't = ' + D(t, 's')], incog: askT ? 'T' : 'f', principio: 'Período: tiempo de UNA vuelta. Frecuencia: vueltas por segundo. $T = 1/f$.', pasos: [[askT ? 'T = \\dfrac{t}{N}' : 'f = \\dfrac{N}{t}'], [askT ? 'T = \\dfrac{' + D(t, 's') + '}{' + N + '}' : 'f = \\dfrac{' + N + '}{' + D(t, 's') + '}']], res: askT ? 'T = ' + D(T, 's') : 'f = ' + D(f, 'Hz'), verif: '$T\\cdot f = ' + n(T) + '\\cdot ' + n(f) + ' = 1$ ✓' }, key: 'Tf' + N + t + askT });
      } },
      { d: 2, kind: 'problema', tipo: 'Aceleración centrípeta', micro: 'cuadrado', gen: R => {
        const [v, r, w] = R.pick([[10, 20, 0], [10, 25, 0], [20, 50, 0], [20, 100, 0], [30, 180, 0], [8, 16, 1], [6, 12, 1], [10, 40, 1], [20, 400, 2], [10, 200, 2], [20, 250, 2]]), ac = v * v / r;
        const ctx = ['Un auto toma una curva', 'Una ciclista recorre una pista circular', 'Un tren del Metro toma una curva'][w];
        return X(NUM(ac, 'm/s^2', [{ v: v / r, mis: 'cuadrado' }, { v: v * v * r, mis: 'despeje' }, { v: 2 * v / r, mis: 'cuadrado' }, { v: 0, mis: 'rapidez-cte-sin-a' }]), {
          q: `${ctx} de ${U(r, 'm')} de radio con una rapidez constante de ${U(v, 'm/s')}. ¿Cuál es su aceleración centrípeta?`,
          fig: { kind: 'mcu', r: 'r' },
          sol: { datos: ['v = ' + D(v, 'm/s'), 'r = ' + D(r, 'm')], incog: 'a_c', principio: 'Aunque la rapidez sea constante, la dirección cambia: $a_c = v^2/r$, hacia el centro.', pasos: [['a_c = \\dfrac{v^2}{r}'], ['a_c = \\dfrac{(' + D(v, 'm/s') + ')^2}{' + D(r, 'm') + '}']], res: 'a_c = ' + D(ac, 'm/s^2') + '\\ \\text{hacia el centro}', verif: '(m/s)²/m = m/s² ✓' }, key: 'ac' + v + r });
      } },
      { d: 2, kind: 'problema', tipo: 'Fuerza centrípeta en una curva', micro: 'dcl', gen: R => {
        const [v, r] = R.pick([[10, 50], [20, 80], [10, 25], [15, 45], [20, 100], [12, 72]]), m = R.pick([800, 1000, 1200, 1500]), F = m * v * v / r, ask = R.pick(['F', 'mu']), mu = F / (m * 10);
        if (ask === 'mu' && (mu < 0.1 || mu > 0.8)) return null;
        if (ask === 'F') return X(NUM(F, 'N', [{ v: m * v / r, mis: 'cuadrado' }, { v: m * 10, mis: 'normal-mg' }, { v: m * v * v, mis: 'despeje' }, { v: m * v * v / r / 10, mis: 'masa-peso' }]), {
            q: `Un auto de ${U(m, 'kg')} toma una curva plana de ${U(r, 'm')} de radio a ${U(v, 'm/s')} constantes. ¿Qué fuerza de rozamiento (hacia el centro) necesita para no salirse?`,
            fig: { kind: 'mcu', F: 'f_s', r: 'r' },
            sol: { datos: ['m = ' + D(m, 'kg'), 'v = ' + D(v, 'm/s'), 'r = ' + D(r, 'm')], incog: 'f_s', principio: 'La única fuerza horizontal es el rozamiento estático de las llantas: hace de fuerza centrípeta.', pasos: [['f_s = m\\,\\dfrac{v^2}{r}'], ['f_s = ' + D(m, 'kg') + '\\cdot \\dfrac{(' + D(v, 'm/s') + ')^2}{' + D(r, 'm') + '}']], res: 'f_s = ' + D(F, 'N'), verif: 'Apunta hacia el centro de la curva; no hay ninguna fuerza hacia afuera ✓' }, key: 'Fc' + v + r + m });
        return X(NUM(mu, '', [{ v: v / (r * 10), mis: 'cuadrado' }, { v: v * v / r, mis: 'masa-peso' }, { v: r * 10 / (v * v), mis: 'despeje' }], { d: 2, noExtra: true }), {
          q: `Un auto toma una curva plana de ${U(r, 'm')} de radio a ${U(v, 'm/s')}. ¿Cuál es el coeficiente de rozamiento estático mínimo para que no derrape?`, g: 10,
          fig: { kind: 'mcu', F: 'f_s', r: 'r' },
          sol: { datos: ['v = ' + D(v, 'm/s'), 'r = ' + D(r, 'm')], incog: '\\mu_s', principio: 'En el límite, el rozamiento máximo $\\mu_s m g$ es justo la fuerza centrípeta necesaria.', pasos: [['\\mu_s\\,m\\,g = m\\,\\dfrac{v^2}{r}'], ['\\mu_s = \\dfrac{v^2}{g\\,r}'], ['\\mu_s = \\dfrac{(' + D(v, 'm/s') + ')^2}{' + D(10, 'm/s^2') + '\\cdot ' + D(r, 'm') + '}']], res: '\\mu_s = ' + n(mu, 2), verif: 'No depende de la masa del auto; es un valor razonable para asfalto ✓' }, key: 'muc' + v + r, chk: { mu } });
      } },
      { d: 2, kind: 'concepto', tipo: 'Qué fuerza es la centrípeta', gen: CV([
        { q: 'Un auto toma una curva plana con rapidez constante. Visto desde la calle y sin tener en cuenta el aire, ¿qué fuerzas horizontales actúan sobre él?', fig: { kind: 'mcu', F: 'f_s' }, ok: 'Solo el rozamiento de las llantas, hacia el centro de la curva.', wr: [{ t: 'El rozamiento hacia el centro y la fuerza centrífuga hacia afuera, que se equilibran.', mis: 'centrifuga' }, { t: 'Ninguna, porque la rapidez es constante.', mis: 'fuerza-mov' }, { t: 'Una fuerza hacia adelante que lo mantiene en movimiento.', mis: 'fuerza-mov' }], s: 'Si las fuerzas se equilibraran, el auto seguiría en línea recta. Para curvar hace falta una fuerza neta hacia el centro: la da el rozamiento. La «fuerza centrífuga» no es una fuerza real desde la calle.', k: 'curva' },
        { q: 'En un juego mecánico, un cilindro gira rápido y las personas quedan «pegadas» a la pared mientras el piso baja. ¿Qué fuerza las empuja hacia el centro?', ok: 'La normal de la pared, que apunta hacia el centro.', wr: [{ t: 'La fuerza centrífuga, que las aplasta contra la pared.', mis: 'centrifuga' }, 'El rozamiento con la pared.', { t: 'Su peso.', mis: 'normal-mg' }], s: 'La pared empuja a cada persona hacia el centro (normal): esa es la fuerza centrípeta. El rozamiento con la pared es vertical y equilibra su peso. Lo de «aplastarse» es la inercia: cada una tiende a seguir recto y la pared se lo impide.', k: 'rotor' },
        R => { const v = R.pick([2, 3, 4]); return { q: `Una piedra gira en un círculo horizontal atada a una cuerda, con rapidez constante de ${U(v, 'm/s')}. ¿Cuál de estas afirmaciones es correcta?`, fig: { kind: 'mcu', cuerda: 1, F: 'T' }, ok: 'Su aceleración apunta al centro, aunque la rapidez no cambie.', wr: [{ t: 'Su aceleración es cero porque la rapidez es constante.', mis: 'rapidez-cte-sin-a' }, { t: 'La tensión apunta hacia afuera.', mis: 'centrifuga' }, { t: 'Si se corta la cuerda, sale hacia afuera en línea radial.', mis: 'centrifuga' }], s: 'La velocidad cambia de dirección todo el tiempo, así que hay aceleración ($v^2/r$) hacia el centro, producida por la tensión de la cuerda. Si la cuerda se corta, sale por la tangente.', k: 'piedra' + v }; }
      ]) },
      { d: 3, kind: 'pasos', tipo: 'Velocidad angular y rapidez', micro: 'despeje', gen: R => {
        const f = R.pick([0.5, 1, 2, 4, 5]), r = R.pick([0.1, 0.2, 0.25, 0.5, 2]), w = 2 * f, v = w * r, ask = R.pick(['w', 'v', 'T']);
        const fmtPi = (x, u) => (x === 1 ? '' : L.n(x)) + '\\pi\\un{' + u + '}';
        const ans = ask === 'w' ? w : ask === 'v' ? v : 1 / f;
        if (ask === 'v' && !Number.isInteger(v * 100)) return null;
        const ctx = r >= 2 ? 'Un juego giratorio de feria' : R.pick(['Una rueda de bicicleta', 'Una polea', 'El tambor de una lavadora']);
        return X(NUM(ans, ask === 'T' ? 's' : ask === 'w' ? 'rad/s' : 'm/s', ask === 'w' ? [{ v: f, mis: 'despeje' }, { v: 1 / f, mis: 'despeje' }, { v: 4 * f }] : ask === 'v' ? [{ v: w, mis: 'despeje' }, { v: 2 * f / r, mis: 'despeje' }, { v: f * r }] : [{ v: f, mis: 'despeje' }, { v: 2 / f }, { v: 1 / (2 * f) }], { f: ask === 'T' ? null : x => fmtPi(x, ask === 'w' ? 'rad/s' : 'm/s'), noExtra: ask !== 'T' }), {
          q: `${ctx} de ${U(r, 'm')} de radio gira con una frecuencia de ${U(f, 'Hz')}. ${ask === 'w' ? '¿Cuál es su velocidad angular? (Deja π indicado.)' : ask === 'v' ? '¿Con qué rapidez se mueve un punto del borde? (Deja π indicado.)' : '¿Cuál es su período?'}`,
          fig: { kind: 'mcu', r: 'r' },
          sol: { datos: ['f = ' + D(f, 'Hz'), 'r = ' + D(r, 'm')], incog: ask === 'w' ? '\\omega' : ask === 'v' ? 'v' : 'T', principio: 'Una vuelta son $2\\pi$ radianes: $\\omega = 2\\pi f$, $v = \\omega r$, $T = 1/f$.', pasos: [['\\omega = 2\\pi f = 2\\pi\\cdot ' + D(f, 'Hz') + ' = ' + fmtPi(w, 'rad/s')], ask === 'v' ? ['v = \\omega\\,r = ' + fmtPi(w, 'rad/s').replace('\\un{rad/s}', '') + '\\uf{rad}{s}\\cdot ' + D(r, 'm')] : ask === 'T' ? ['T = \\dfrac{1}{f} = \\dfrac{1}{' + D(f, 'Hz') + '}'] : ['\\omega = ' + fmtPi(w, 'rad/s')]], res: ask === 'w' ? '\\omega = ' + fmtPi(w, 'rad/s') : ask === 'v' ? 'v = ' + fmtPi(v, 'm/s') : 'T = ' + D(1 / f, 's'), verif: 'El radián no tiene dimensión: (rad/s)·m = m/s ✓' }, key: 'w' + f + r + ask });
      } },
      { d: 3, kind: 'pasos', tipo: 'Rapidez mínima en un rizo', micro: 'dcl', gen: R => {
        const [r, v] = R.pick([[0.4, 2], [0.9, 3], [1.6, 4], [2.5, 5], [3.6, 6], [10, 10], [6.4, 8]]);
        return X(NUM(v, 'm/s', [{ v: Math.sqrt(2 * 10 * r), mis: 'energia' }, { v: 10 * r, mis: 'cuadrado' }, { v: 0, mis: 'v0-a0' }, { v: Math.sqrt(r / 10), mis: 'despeje' }]), {
          q: `Un carrito de montaña rusa recorre un rizo vertical de ${U(r, 'm')} de radio. ¿Cuál es la rapidez mínima que debe tener en el punto más alto para no perder contacto con el riel?`, g: 10,
          fig: { kind: 'rizo' },
          sol: { datos: ['r = ' + D(r, 'm')], incog: 'v_{mín}', fig: { kind: 'dcl', cuerpo: 'punto', fuerzas: [{ a: 270, l: 'mg', m: 0.6 }, { a: 270, l: '', m: 0 }] }, principio: 'Arriba, el peso y la normal apuntan al centro (hacia abajo). En el límite, la normal es cero y el peso solo hace de fuerza centrípeta.', pasos: [['N + m\\,g = m\\,\\dfrac{v^2}{r}', 'N = 0'], ['v_{mín} = \\sqrt{g\\,r}'], ['v_{mín} = \\sqrt{' + D(10, 'm/s^2') + '\\cdot ' + D(r, 'm') + '}']], res: 'v_{mín} = ' + D(v, 'm/s'), verif: 'Con menos rapidez, el peso «sobra» y el carrito caería del riel. No depende de la masa ✓' }, key: 'rizo' + r });
      } }
    ]
  };

  // ---------- 2.6 Momento lineal, impulso y choques en una dimensión ----------
  C.f26 = {
    pista: 'Impulso = F·Δt = Δp. En un choque o explosión aislado, el momento total (suma de m·v con signo) se conserva.',
    objetivo: ['Calcular el momento lineal p = m·v (con su signo)', 'Relacionar impulso, fuerza, tiempo de contacto y cambio de momento', 'Resolver choques en una dimensión, explosiones y retrocesos con la conservación del momento'],
    teoria: BOARD({
      idea: '<p>El momento lineal mide «cuánto movimiento» tiene un cuerpo: depende de su masa y de su velocidad. Para cambiarlo hace falta un impulso: una fuerza durante un tiempo. En un choque, las fuerzas entre los cuerpos son iguales y opuestas (tercera ley), así que el momento que gana uno lo pierde el otro.</p>',
      ley: '$$\\vec{p} = m\\,\\vec{v} \\qquad \\vec{J} = \\vec{F}\\,\\Delta t = \\Delta\\vec{p}$$ Conservación (sistema aislado): $$m_1 v_1 + m_2 v_2 = m_1 v_1\' + m_2 v_2\'$$ Choque totalmente inelástico (quedan juntos): $m_1 v_1 + m_2 v_2 = (m_1 + m_2)\\,v\'$.',
      si: '<p>Choques, explosiones, retrocesos y empujones en una dimensión. En una gráfica F–t, el impulso es el área.</p>',
      no: '<p>No olvides los signos: en una dimensión, la velocidad hacia la izquierda es negativa. No se usa para choques en dos dimensiones (fuera del temario).</p>',
      unid: '<p>p en $\\mathrm{kg\\cdot m/s}$; J en $\\mathrm{N\\cdot s}$ (son la misma unidad).</p>'
    }),
    ej: [[3, 4], [4, 6], [2, 3]],
    errores: ['Olvidar el signo de la velocidad al rebotar: si va y vuelve, Δp = 2mv, no 0.', 'Creer que el cuerpo más grande hace más fuerza en el choque.', 'Pensar que el airbag reduce el cambio de momento (lo que hace es alargar el tiempo).', 'En un retroceso, poner las dos velocidades con el mismo signo.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Momento lineal', micro: 'kmh', gen: R => {
        const kmh = R.pick([18, 36, 54, 72, 90]), v = kmh / 3.6, m = R.pick([0.5, 2, 60, 80, 1000, 1200]), p = m * v;
        const who = m < 1 ? 'Una pelota' : m < 100 ? 'Un ciclista con su bicicleta' : 'Un auto';
        return X(NUM(p, 'kg\\cdot m/s', [{ v: m * kmh, mis: 'kmh' }, { v: m / v, mis: 'despeje' }, { v: m * v * v / 2, mis: 'cuadrado' }]), {
          q: `${who} de ${U(m, 'kg')} se mueve a ${U(kmh, 'km/h')}. ¿Cuál es la magnitud de su momento lineal?`,
          sol: { datos: ['m = ' + D(m, 'kg'), 'v = ' + D(kmh, 'km/h') + ' = ' + D(v, 'm/s')], incog: 'p', principio: '$p = m\\,v$ con v en m/s.', pasos: [['p = m\\,v'], ['p = ' + D(m, 'kg') + '\\cdot ' + D(v, 'm/s')]], res: 'p = ' + D(p, 'kg\\cdot m/s'), verif: 'Unidad kg·m/s = N·s ✓' }, key: 'p' + kmh + m });
      } },
      { d: 2, kind: 'problema', tipo: 'Impulso en un rebote', micro: 'signos', gen: R => {
        const m = R.pick([0.1, 0.2, 0.4, 0.5]), v1 = R.pick([5, 10, 15, 20]), v2 = R.pick([v1, v1 / 2, 5]), dt = R.pick([0.01, 0.02, 0.05]), J = m * (v1 + v2), askF = R.int(0, 1) === 1, F = J / dt;
        const ans = askF ? F : J, u = askF ? 'N' : 'N\\cdot s';
        return X(NUM(ans, u, [{ v: m * Math.abs(v1 - v2) / (askF ? dt : 1) || m * v1 / 10, mis: 'signo-v' }, { v: m * v1 / (askF ? dt : 1), mis: 'signo-v' }, { v: askF ? J * dt : J / dt, mis: 'despeje' }]), {
          q: `Una pelota de ${U(m, 'kg')} llega a una pared a ${U(v1, 'm/s')} y rebota en sentido contrario a ${U(v2, 'm/s')}. ${askF ? `El contacto dura ${U(dt, 's')}. ¿Cuál es la fuerza promedio de la pared sobre la pelota?` : '¿Cuál es la magnitud del impulso que la pared le da a la pelota?'}`,
          fig: { kind: 'choque', antes: [{ m: L.t(m) + ' kg', v: v1 }], despues: [{ m: L.t(m) + ' kg', v: -v2 }] },
          sol: { datos: ['m = ' + D(m, 'kg'), 'v_1 = +' + D(v1, 'm/s'), 'v_2 = -' + D(v2, 'm/s')].concat(askF ? ['\\Delta t = ' + D(dt, 's')] : []), incog: askF ? 'F' : 'J', principio: 'Impulso = cambio de momento. Al rebotar, la velocidad cambia de signo: el cambio es la SUMA de las rapideces.', pasos: [['J = \\Delta p = m\\,(v_2 - v_1)'], ['J = ' + D(m, 'kg') + '\\cdot (-' + D(v2, 'm/s') + ' - ' + D(v1, 'm/s') + ') = -' + D(J, 'N\\cdot s')].concat(askF ? ['|F| = \\dfrac{|J|}{\\Delta t} = \\dfrac{' + D(J, 'N\\cdot s') + '}{' + D(dt, 's') + '}'] : [])], res: askF ? '|F| = ' + D(F, 'N') : '|J| = ' + D(J, 'N\\cdot s'), verif: 'El signo negativo dice que el impulso apunta hacia afuera de la pared ✓. Si la pelota se quedara pegada, el impulso sería menor (' + n(m * v1) + ' N·s).' }, conv: 'Convención: positivo hacia la pared.', key: 'reb' + m + v1 + v2 + dt + askF });
      } },
      { d: 2, kind: 'grafica', tipo: 'Impulso en la gráfica F–t', micro: 'pendiente-area', gen: R => {
        const Fm = R.pick([100, 200, 400, 500, 1000]), t1 = R.pick([0.02, 0.04, 0.1]), m = R.pick([0.5, 1, 2, 5]), J = Fm * t1 / 2, dv = J / m, ask = R.pick(['J', 'v']);
        if (!Number.isInteger(dv * 10)) return null;
        return X(NUM(ask === 'J' ? J : dv, ask === 'J' ? 'N\\cdot s' : 'm/s', ask === 'J' ? [{ v: Fm * t1, mis: 'mitad' }, { v: Fm / t1, mis: 'area-pend' }, { v: Fm, mis: 'graf-altura' }] : [{ v: Fm * t1 / m, mis: 'mitad' }, { v: J * m, mis: 'despeje' }, { v: Fm / m, mis: 'graf-altura' }]), {
          q: `La gráfica muestra la fuerza que un bate ejerce sobre una pelota${ask === 'v' ? ` de ${U(m, 'kg')} que estaba en reposo` : ''}. ${ask === 'J' ? '¿Cuál es el impulso que recibe la pelota?' : '¿Con qué rapidez sale la pelota?'}`,
          fig: { kind: 'graf', pts: [[0, 0], [t1 / 2, Fm], [t1, 0]], xl: 't (s)', yl: 'F (N)', area: [0, t1], tmax: t1 },
          sol: { principio: 'El impulso es el área bajo la gráfica F–t (aquí, un triángulo).', pasos: [['J = \\tfrac{1}{2}\\,\\Delta t\\,F_{máx}'], ['J = \\tfrac{1}{2}\\cdot ' + D(t1, 's') + '\\cdot ' + D(Fm, 'N') + ' = ' + D(J, 'N\\cdot s')].concat(ask === 'v' ? ['v = \\dfrac{J}{m} = \\dfrac{' + D(J, 'N\\cdot s') + '}{' + D(m, 'kg') + '}'] : [])], res: ask === 'J' ? 'J = ' + D(J, 'N\\cdot s') : 'v = ' + D(dv, 'm/s'), verif: 'N·s = kg·m/s ✓' }, key: 'Ft' + Fm + t1 + m + ask });
      } },
      { d: 2, kind: 'problema', tipo: 'Choque totalmente inelástico', micro: 'momento', gen: R => {
        const m1 = R.pick([1, 2, 3, 1000, 1500]), m2 = m1 >= 1000 ? R.pick([500, 1000, 1500]) : R.pick([1, 2, 3]), v1 = R.pick([4, 6, 8, 10, 12, 15]), vf = m1 * v1 / (m1 + m2);
        if (!Number.isInteger(vf * 10)) return null;
        const big = m1 >= 1000;
        return X(NUM(vf, 'm/s', [{ v: v1, mis: 'masa-total' }, { v: v1 / 2, mis: 'masa-total' }, { v: m1 * v1 / m2, mis: 'masa-total' }, { v: m2 * v1 / (m1 + m2) }]), {
          q: big ? `Un auto de ${U(m1, 'kg')} que va a ${U(v1, 'm/s')} choca por detrás con otro de ${U(m2, 'kg')} que está detenido, y quedan enganchados. ¿Con qué rapidez se mueven justo después del choque?` : `Un carrito de ${U(m1, 'kg')} que va a ${U(v1, 'm/s')} choca con otro de ${U(m2, 'kg')} en reposo y quedan pegados. ¿Con qué rapidez se mueven juntos?`,
          fig: { kind: 'choque', antes: [{ m: L.t(m1) + ' kg', v: v1, w: 2 }, { m: L.t(m2) + ' kg', v: 0, w: 2 * m2 / m1 }], despues: [{ m: L.t(m1 + m2) + ' kg', v: '?', w: 3 }] },
          sol: { datos: ['m_1 = ' + D(m1, 'kg'), 'v_1 = ' + D(v1, 'm/s'), 'm_2 = ' + D(m2, 'kg'), 'v_2 = 0'], incog: "v'", principio: 'Durante el choque, el momento total se conserva. Quedan juntos: una sola velocidad final.', pasos: [["m_1 v_1 + m_2 v_2 = (m_1 + m_2)\\,v'"], ["v' = \\dfrac{m_1 v_1}{m_1 + m_2}"], ["v' = \\dfrac{" + D(m1, 'kg') + '\\cdot ' + D(v1, 'm/s') + '}{' + D(m1 + m2, 'kg') + '}']], res: "v' = " + D(vf, 'm/s'), verif: `Momento antes: $${n(m1 * v1)}$; después: $${n(m1 + m2)}\\cdot ${n(vf)} = ${n((m1 + m2) * vf)}\\un{kg\\cdot m/s}$ ✓` }, conv: 'Convención: positivo en el sentido de v₁.', key: 'inel' + m1 + m2 + v1, chk: { eq: [m1 * v1, (m1 + m2) * vf] } });
      } },
      { d: 3, kind: 'pasos', tipo: 'Explosiones y retroceso', micro: 'signos', gen: R => {
        const k = R.pick(['rifle', 'patin', 'canon']);
        const [mA, mB, vB] = k === 'rifle' ? R.pick([[4, 0.01, 400], [5, 0.02, 500], [3, 0.015, 600], [4, 0.02, 300]]) : k === 'patin' ? R.pick([[60, 40, 3], [50, 75, 2], [80, 40, 4], [45, 90, 1]]) : R.pick([[1000, 10, 200], [500, 5, 300], [800, 4, 400]]);
        const vA = mB * vB / mA;
        if (!Number.isInteger(vA * 100)) return null;
        const st = k === 'rifle' ? `Un rifle de ${U(mA, 'kg')} dispara una bala de ${U(mB, 'kg')} que sale a ${U(vB, 'm/s')}. ¿Con qué rapidez retrocede el rifle (si está libre)?` : k === 'patin' ? `Dos patinadores, de ${U(mA, 'kg')} y ${U(mB, 'kg')}, están quietos en el hielo y se empujan. El de ${U(mB, 'kg')} sale a ${U(vB, 'm/s')}. ¿Con qué rapidez sale el otro?` : `Un cañón de ${U(mA, 'kg')} montado sobre ruedas sin rozamiento dispara una bala de ${U(mB, 'kg')} a ${U(vB, 'm/s')}. ¿Con qué rapidez retrocede el cañón?`;
        return X(NUM(vA, 'm/s', [{ v: vB, mis: 'choque-grande' }, { v: mA * vB / mB, mis: 'despeje' }, { v: 0, mis: 'signo-v' }, { v: vB - vA }]), {
          q: st, fig: { kind: 'choque', antes: [{ m: L.t(mA) + ' kg', v: 0, w: 3 }, { m: L.t(mB) + ' kg', v: 0, w: 1 }], despues: [{ m: L.t(mA) + ' kg', v: '?', dir: -1, l: "v_A", w: 3 }, { m: L.t(mB) + ' kg', v: vB, w: 1, l: 'v_B' }] },
          sol: { datos: ['m_A = ' + D(mA, 'kg'), 'm_B = ' + D(mB, 'kg'), "v_B' = +" + D(vB, 'm/s')], incog: "v_A'", principio: 'Todo estaba en reposo: el momento total es cero antes y después. Las fuerzas del disparo o del empujón son internas.', pasos: [["0 = m_A\\,v_A' + m_B\\,v_B'"], ["v_A' = -\\dfrac{m_B\\,v_B'}{m_A}"], ["v_A' = -\\dfrac{" + D(mB, 'kg') + '\\cdot ' + D(vB, 'm/s') + '}{' + D(mA, 'kg') + '}']], res: "v_A' = -" + D(vA, 'm/s') + '\\ (\\text{retrocede})', verif: 'El de más masa sale más lento; los dos momentos son iguales en tamaño (' + n(mB * vB) + ' kg·m/s) y opuestos ✓' }, conv: 'Convención: positivo en el sentido en que sale ' + (k === 'patin' ? 'el segundo patinador' : 'la bala') + '.', key: 'exp' + k + mA + mB + vB, chk: { eq: [mA * vA, mB * vB] } });
      } },
      { d: 2, kind: 'concepto', tipo: 'Impulso y tiempo de contacto', gen: CV([
        { q: 'En un choque, una bolsa de aire (airbag) protege al conductor. ¿Por qué?', ok: 'Alarga el tiempo en que el conductor se detiene, así que la fuerza promedio es menor.', wr: [{ t: 'Reduce el cambio de momento del conductor.', mis: 'impulso' }, { t: 'Reduce la masa efectiva del conductor.', mis: 'masa-peso' }, { t: 'Hace que el impulso sea cero.', mis: 'impulso' }], s: 'El conductor pasa de su velocidad a cero de todos modos: el cambio de momento (impulso) es el mismo. Como $F = \\Delta p/\\Delta t$, si el tiempo aumenta, la fuerza promedio disminuye.', k: 'airbag' },
        { q: 'Al saltar desde un muro, ¿por qué conviene doblar las rodillas al caer?', ok: 'Porque aumenta el tiempo de frenado y la fuerza sobre las piernas es menor.', wr: [{ t: 'Porque así el impulso es menor.', mis: 'impulso' }, { t: 'Porque así se pesa menos.', mis: 'masa-peso' }, { t: 'Porque así se cae más lento.', mis: 'pesado-cae' }], s: 'El cambio de momento al detenerte es el mismo; al doblar las rodillas, lo repartes en más tiempo y la fuerza promedio baja.', k: 'rodillas' },
        R => { const m = R.pick([0.15, 0.2]); return { q: `Dos pelotas iguales de ${U(m, 'kg')} golpean una pared con la misma rapidez. Una rebota y la otra (de plastilina) se queda pegada. ¿Cuál recibe mayor impulso?`, ok: 'La que rebota.', wr: [{ t: 'La que se queda pegada, porque se deforma.', mis: 'impulso' }, { t: 'Las dos reciben el mismo impulso.', mis: 'signo-v' }, { t: 'Ninguna recibe impulso, porque la pared no se mueve.', mis: 'accion-mismo-cuerpo' }], s: 'La pegada pasa de v a 0: $\\Delta p = mv$. La que rebota pasa de v a −v: $\\Delta p = 2mv$. Hace falta más impulso para invertir el movimiento que para detenerlo.', k: 'pega' + m }; }
      ]) },
      { d: 3, kind: 'pasos', tipo: 'Choque en una dimensión con signos', micro: 'signos', gen: R => {
        const m1 = R.pick([1, 2, 3, 4]), m2 = R.pick([1, 2, 3, 4]), v1 = R.pick([4, 6, 8]), v2 = -R.pick([2, 4]), v1p = R.pick([-2, -1, 0, 1, 2]);
        const v2p = (m1 * v1 + m2 * v2 - m1 * v1p) / m2;
        if (!Number.isInteger(v2p * 2) || v2p <= v1p) return null;
        const Ki = m1 * v1 * v1 + m2 * v2 * v2, Kf = m1 * v1p * v1p + m2 * v2p * v2p;
        if (Kf > Ki + 1e-9) return null;   // un choque no puede crear energía
        return X(NUM(v2p, 'm/s', [{ v: (m1 * v1 - m2 * v2 - m1 * v1p) / m2, mis: 'signo-v' }, { v: (m1 * v1 + m2 * v2 + m1 * v1p) / m2, mis: 'signo-v' }, { v: -v2p, mis: 'signo' }, { v: v1 + v2 - v1p }]), {
          q: `Un carrito A de ${U(m1, 'kg')} va hacia la derecha a ${U(v1, 'm/s')} y choca de frente con un carrito B de ${U(m2, 'kg')} que va hacia la izquierda a ${U(-v2, 'm/s')}. Después del choque, A ${v1p === 0 ? 'queda detenido' : v1p < 0 ? `se mueve hacia la izquierda a ${U(-v1p, 'm/s')}` : `sigue hacia la derecha a ${U(v1p, 'm/s')}`}. ¿Cuál es la velocidad de B después del choque (con signo)?`,
          fig: { kind: 'choque', antes: [{ m: 'A', v: v1, l: 'v_A' }, { m: 'B', v: v2, l: 'v_B' }], despues: [{ m: 'A', v: v1p, l: "v_A'" }, { m: 'B', v: '?', dir: 0, l: "v_B'" }] },
          sol: { datos: ['m_A = ' + D(m1, 'kg'), 'v_A = +' + D(v1, 'm/s'), 'm_B = ' + D(m2, 'kg'), 'v_B = ' + n(v2) + '\\uf{m}{s}', "v_A' = " + n(v1p) + '\\uf{m}{s}'], incog: "v_B'", principio: 'Conservación del momento con signos (derecha positiva).', pasos: [["m_A v_A + m_B v_B = m_A v_A' + m_B v_B'"], ["v_B' = \\dfrac{m_A v_A + m_B v_B - m_A v_A'}{m_B}"], ["v_B' = \\dfrac{" + m1 + '\\cdot ' + v1 + ' + ' + m2 + '\\cdot (' + v2 + ') - ' + m1 + '\\cdot (' + v1p + ')}{' + m2 + '}\\uf{m}{s}']], res: "v_B' = " + (v2p > 0 ? '+' : '') + D(v2p, 'm/s'), verif: `Momento antes: $${m1 * v1 + m2 * v2}$; después: $${m1 * v1p + m2 * v2p}\\un{kg\\cdot m/s}$ ✓. B ${v2p > 0 ? 'rebota hacia la derecha' : v2p < 0 ? 'sigue hacia la izquierda' : 'queda detenido'}.` }, conv: 'Convención: positivo hacia la derecha.', key: 'ch' + m1 + m2 + v1 + v2 + v1p, chk: { eq: [m1 * v1 + m2 * v2, m1 * v1p + m2 * v2p] } });
      } }
    ]
  };
  // =====================================================================================
  // UNIDAD 3 · Energía
  // =====================================================================================
  const SEN = { 30: 0.5, 37: 0.6, 53: 0.8 }, COS = { 37: 0.8, 53: 0.6, 60: 0.5 };
  const sq = Math.sqrt;

  // ---------- 3.1 Trabajo, potencia y eficiencia ----------
  C.f31 = {
    pista: 'Trabajo = fuerza × desplazamiento × cos θ. Solo la parte de la fuerza que va en la dirección del desplazamiento hace trabajo; si la fuerza es perpendicular al desplazamiento o no hay desplazamiento, el trabajo es cero.',
    objetivo: ['Calcular el trabajo de una fuerza constante, también si está inclinada', 'Reconocer cuándo el trabajo es positivo, negativo o cero', 'Calcular el trabajo como área bajo una gráfica F–x', 'Calcular la potencia ($P = W/t = F\\,v$) y la eficiencia'],
    teoria: BOARD({
      idea: '<p>En física, una fuerza «trabaja» cuando mueve algo en la dirección en que empuja. Si empujas una pared y no se mueve, te cansas, pero no haces trabajo sobre la pared. El trabajo es la energía que una fuerza le da (o le quita) a un cuerpo.</p>',
      ley: '$$W = F\\,d\\cos\\theta \\qquad P = \\dfrac{W}{t} = F\\,v \\qquad \\eta = \\dfrac{P_{\\text{útil}}}{P_{\\text{entrada}}}\\cdot 100\\,\\%$$ θ es el ángulo entre la fuerza y el desplazamiento. Si $\\theta = 0^{\\circ}$, $W = F\\,d$ (positivo). Si $\\theta = 90^{\\circ}$, $W = 0$. Si $\\theta = 180^{\\circ}$, $W = -F\\,d$: el rozamiento que frena siempre hace trabajo negativo. En una gráfica F–x, el trabajo es el área bajo la curva.',
      si: '<p>Cuando conoces la fuerza y la distancia recorrida. El trabajo neto es la suma de los trabajos de todas las fuerzas (o la fuerza neta por la distancia). La potencia dice qué tan RÁPIDO se hace ese trabajo.</p>',
      no: '<p>No uses $F\\,d$ si la fuerza está inclinada: usa solo su componente paralela al desplazamiento. No confundas trabajo (cuánta energía) con potencia (cuánta energía por segundo). Esfuerzo y cansancio no son trabajo en sentido físico.</p>',
      unid: '<p>Trabajo y energía en joules: $1\\un{J} = 1\\un{N\\cdot m}$. Potencia en watts: $1\\un{W} = 1\\uf{J}{s}$ y $1\\un{kW} = 1000\\un{W}$. La eficiencia no tiene unidades: se da en %.</p>'
    }),
    ej: [[1, 4], [3, 3], [6, 6]],
    errores: ['Multiplicar la fuerza completa por la distancia cuando la fuerza está inclinada.', 'Usar seno en lugar de coseno (θ se mide entre la fuerza y el desplazamiento).', 'Olvidar que el trabajo del rozamiento es negativo.', 'Creer que sostener algo quieto es hacer trabajo.', 'Usar la velocidad en km/h en $P = F\\,v$.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Trabajo de una fuerza paralela', micro: 'signos', gen: R => {
        const F = R.pick([20, 25, 40, 50, 80, 100, 150, 200]), d = R.pick([2, 3, 4, 5, 8, 10, 12]), op = R.int(0, 3) === 0, W = op ? -F * d : F * d;
        const ctx = op ? R.pick(['Una caja pesada se desliza', 'Un baúl se arrastra', 'Un saco de papas se desliza']) : R.pick(['Empujas un carrito de supermercado', 'Un remolcador jala una lancha con una cuerda horizontal', 'Un caballo jala una carreta', 'Empujas un mueble']);
        const q = op ? `${ctx} ${U(d, 'm')} por el piso, y la fuerza de rozamiento sobre ese objeto vale ${U(F, 'N')}, opuesta al movimiento. ¿Cuánto trabajo hace el rozamiento?` : `${ctx} con una fuerza horizontal constante de ${U(F, 'N')}, y avanza ${U(d, 'm')} en la misma dirección de la fuerza. ¿Cuánto trabajo hace esa fuerza?`;
        return X(NUM(W, 'J', [{ v: -W, mis: 'signo' }, { v: F / d, mis: 'despeje' }, { v: (op ? -1 : 1) * (F + d) }, { v: W / 2, mis: 'mitad' }]), {
          q, fig: { kind: 'dcl', m: 'm', suelo: 1, fuerzas: [{ a: op ? 180 : 0, l: op ? 'f' : 'F', m: 0.7 }, { a: 90, l: 'N', m: 0.45 }, { a: 270, l: 'mg', m: 0.45 }] },
          sol: { datos: ['F = ' + D(F, 'N'), 'd = ' + D(d, 'm'), '\\theta = ' + (op ? 180 : 0) + '^{\\circ}'], incog: 'W', principio: 'Trabajo de una fuerza constante: $W = F\\,d\\cos\\theta$, con θ el ángulo entre la fuerza y el desplazamiento.', pasos: [['W = F\\,d\\cos\\theta'], ['\\cos ' + (op ? 180 : 0) + '^{\\circ} = ' + (op ? '-1' : '1')], ['W = ' + D(F, 'N') + '\\cdot ' + D(d, 'm') + '\\cdot (' + (op ? '-1' : '1') + ')']], res: 'W = ' + D(W, 'J'), verif: op ? 'Negativo: el rozamiento le quita energía al cuerpo ✓' : 'Positivo: la fuerza va a favor del movimiento y le da energía ✓. N·m = J ✓' },
          conv: 'Convención: θ es el ángulo entre la fuerza y el desplazamiento.', key: 'w1' + F + d + op + ctx.length });
      } },
      { d: 2, kind: 'problema', tipo: 'Trabajo de una fuerza inclinada', micro: 'componentes', gen: R => {
        const th = R.pick([37, 53, 60]), F = R.pick([10, 20, 25, 50, 100]), d = R.pick([2, 3, 4, 5, 10]), c = COS[th], s = SEN[th] || 0.87, W = F * d * c;
        if (!Number.isInteger(W)) return null;
        const ctx = R.pick(['Un niño jala su carrito de juguete', 'Una viajera arrastra su maleta con ruedas', 'Un turista jala un trineo sobre la nieve', 'Un obrero jala una carretilla']);
        return X(NUM(W, 'J', [{ v: F * d, mis: 'componentes' }, { v: F * d * s, mis: 'cos-sen' }, { v: F * c, mis: 'despeje' }, { v: F * d * c / 2, mis: 'mitad' }]), {
          q: `${ctx} con una cuerda que forma ${th}° con la horizontal. La tensión de la cuerda es ${U(F, 'N')} y el objeto avanza ${U(d, 'm')} en línea recta por el piso horizontal. ¿Cuánto trabajo hace la tensión?`,
          fig: { kind: 'dcl', m: 'm', suelo: 1, fuerzas: [{ a: th, l: 'F', m: 0.8 }, { a: 0, l: 'F_x', m: 0.8 * c, dash: true, c: 'C' }, { a: 90, l: 'N', m: 0.35 }, { a: 270, l: 'mg', m: 0.55 }], arcos: [{ a1: 0, a2: th, l: th + '°' }] },
          sol: { datos: ['F = ' + D(F, 'N'), 'd = ' + D(d, 'm'), '\\theta = ' + th + '^{\\circ}'], incog: 'W', principio: 'Solo la componente de la fuerza paralela al desplazamiento, $F\\cos\\theta$, hace trabajo. La componente vertical no, porque no hay desplazamiento vertical.', pasos: [['W = F\\,d\\cos\\theta'], ['\\cos ' + th + '^{\\circ} = ' + n(c)], ['W = ' + D(F, 'N') + '\\cdot ' + D(d, 'm') + '\\cdot ' + n(c)]], res: 'W = ' + D(W, 'J'), verif: 'Es menor que $F\\,d = ' + Ui(F * d, 'J') + '$, porque parte de la fuerza apunta hacia arriba y no trabaja ✓' },
          conv: 'Convención: θ se mide entre la fuerza y el desplazamiento (horizontal).', key: 'wi' + th + F + d });
      } },
      { d: 1, kind: 'concepto', tipo: 'Trabajo positivo, negativo o cero', gen: CV([
        { q: 'Caminas por un pasillo horizontal, con velocidad constante, llevando una mochila en la mano. ¿Qué trabajo hace tu mano (que empuja hacia arriba) sobre la mochila?', ok: 'Cero: la fuerza es vertical y el desplazamiento es horizontal.', wr: ['Positivo, porque te cansas al cargarla.', 'Negativo, porque la mochila pesa hacia abajo.', { t: 'Positivo, igual al peso por la distancia caminada.', mis: 'componentes' }], s: 'El trabajo es $F\\,d\\cos\\theta$ con $\\theta = 90^{\\circ}$: $\\cos 90^{\\circ} = 0$. Cansarse no es hacer trabajo en sentido físico.', k: 'mochila' },
        { q: 'Un satélite gira en órbita circular alrededor de la Tierra con rapidez constante. ¿Qué trabajo hace la gravedad sobre él durante una vuelta?', ok: 'Cero: la gravedad apunta al centro y es perpendicular a la velocidad en todo momento.', wr: [{ t: 'Cero, porque en órbita no hay gravedad.', mis: 'orbita-sin-g' }, 'Positivo, porque la gravedad lo atrae todo el tiempo.', 'Negativo, porque lo va frenando poco a poco.'], s: 'En una órbita circular la fuerza es siempre perpendicular al desplazamiento, así que no hace trabajo y la rapidez no cambia. La gravedad sí existe: es la fuerza centrípeta.', k: 'satelite' },
        { q: 'Sostienes una pesa de 20 kg quieta sobre tu cabeza durante un minuto. ¿Cuánto trabajo haces sobre la pesa en ese minuto?', ok: 'Cero, porque la pesa no se desplaza.', wr: ['Mucho, porque los brazos se cansan.', 'Negativo, porque la pesa empuja hacia abajo.', { t: 'El peso de la pesa por el tiempo.', mis: 'despeje' }], s: 'Sin desplazamiento no hay trabajo: $W = F\\cdot 0 = 0$. Los músculos gastan energía química que se vuelve calor, pero no le dan energía a la pesa.', k: 'pesa' },
        { q: 'Una caja se desliza por el piso hasta detenerse. ¿Qué signo tiene el trabajo del rozamiento sobre la caja?', ok: 'Negativo: el rozamiento apunta al revés del desplazamiento y le quita energía.', wr: [{ t: 'Positivo: el rozamiento es lo que la mueve.', mis: 'fuerza-mov' }, 'Cero: el rozamiento es horizontal y no hace trabajo.', 'Depende de la masa de la caja.'], s: 'El rozamiento cinético forma 180° con el desplazamiento: $W_f = -f\\,d$. Por eso la caja pierde energía cinética y se detiene.', k: 'rozam' },
        { q: 'Bajas una caja lentamente desde una repisa hasta el piso, con velocidad constante. ¿Qué signo tiene el trabajo que hacen tus manos sobre la caja?', ok: 'Negativo: tus manos empujan hacia arriba mientras la caja baja.', wr: ['Positivo: haces fuerza, así que haces trabajo positivo.', 'Cero: la velocidad es constante.', 'Positivo e igual al trabajo del peso.'], s: 'La fuerza de tus manos (hacia arriba) forma 180° con el desplazamiento (hacia abajo): trabajo negativo. El peso hace trabajo positivo del mismo tamaño, por eso el trabajo neto es cero y la velocidad no cambia.', k: 'bajar' },
        { q: 'Un bloque baja deslizándose por un plano inclinado. ¿Qué trabajo hace la fuerza normal sobre el bloque?', ok: 'Cero: la normal es perpendicular al plano y el bloque se mueve a lo largo del plano.', wr: ['Positivo, porque la normal empuja al bloque.', 'Negativo, porque se opone al peso.', { t: 'Igual a $m\\,g\\,d$, porque la normal vale lo mismo que el peso.', mis: 'normal-mg' }], fig: { kind: 'plano', ang: 37, m: 'm', fuerzas: [{ l: 'N', dir: 'N' }, { l: 'mg', dir: 'mg', m: 0.7 }] }, s: 'La normal forma 90° con el desplazamiento: no trabaja. En el plano, el que trabaja es el peso (con su componente a lo largo del plano).', k: 'normal' }
      ]) },
      { d: 2, kind: 'problema', tipo: 'Potencia', micro: 'kmh', gen: R => {
        if (R.int(0, 1)) {
          const m = R.pick([20, 40, 50, 60, 75, 80]), h = R.pick([3, 4, 5, 6, 10, 12, 15]), t = R.pick([2, 4, 5, 6, 8, 10, 12, 15, 20, 30, 60]), W = m * 10 * h, P = W / t;
          if (!Number.isInteger(P) || P < 20 || P > 3000) return null;
          const persona = m >= 50 && R.int(0, 1);
          if (persona && P > 800) return null;   // más de eso no lo da un estudiante
          return X(NUM(P, 'W', [{ v: m * h / t, mis: 'masa-peso' }, { v: W, mis: 'despeje' }, { v: W * t, mis: 'despeje' }]), {
            q: persona ? `Un estudiante de ${U(m, 'kg')} sube corriendo una escalera de ${U(h, 'm')} de altura en ${U(t, 's')}, con rapidez constante. ¿Qué potencia desarrolla para subir su cuerpo?` : `Un pequeño montacargas sube un saco de ${U(m, 'kg')} a velocidad constante hasta una altura de ${U(h, 'm')} en ${U(t, 's')}. ¿Qué potencia desarrolla?`, g: 10,
            sol: { datos: ['m = ' + D(m, 'kg'), 'h = ' + D(h, 'm'), 't = ' + D(t, 's')], incog: 'P', principio: 'Con velocidad constante, la fuerza que sube el cuerpo es igual a su peso, y el trabajo es $m\\,g\\,h$. Potencia = trabajo / tiempo.', pasos: [['W = m\\,g\\,h', 'P = \\dfrac{W}{t}'], ['P = \\dfrac{m\\,g\\,h}{t}'], ['P = \\dfrac{' + D(m, 'kg') + '\\cdot ' + D(10, 'm/s^2') + '\\cdot ' + D(h, 'm') + '}{' + D(t, 's') + '} = \\dfrac{' + D(W, 'J') + '}{' + D(t, 's') + '}']], res: 'P = ' + D(P, 'W'), verif: 'J/s = W ✓. ' + (persona ? 'Una persona entrenada puede dar unos cientos de watts en un esfuerzo corto ✓' : 'Si lo hiciera en la mitad del tiempo, la potencia se duplicaría ✓') },
            conv: 'Convención: h positiva hacia arriba.', key: 'pot' + m + h + t + persona });
        }
        const F = R.pick([400, 500, 800, 1000, 1500, 2000]), vk = R.pick([36, 54, 72, 90, 108]), v = L.round(vk / 3.6, 3), P = F * v / 1000;
        if (!Number.isInteger(P * 10)) return null;
        return X(NUM(P, 'kW', [{ v: F * vk / 1000, mis: 'kmh' }, { v: F / v, mis: 'despeje' }, { v: F * v, mis: 'prefijo' }]), {
          q: `Un auto va por una carretera horizontal a ${U(vk, 'km/h')} constantes. Las fuerzas de resistencia (aire y rozamiento de rodadura) suman ${U(F, 'N')}. ¿Qué potencia entrega el motor a las ruedas?`,
          sol: { datos: ['F = ' + D(F, 'N'), 'v = ' + D(vk, 'km/h')], incog: 'P', principio: 'Con velocidad constante, la fuerza de empuje es igual a la resistencia. La potencia de una fuerza que empuja a velocidad $v$ es $P = F\\,v$, con $v$ en m/s.', pasos: [['P = F\\,v'], ['v = ' + D(vk, 'km/h') + '\\div 3{,}6 = ' + D(v, 'm/s')], ['P = ' + D(F, 'N') + '\\cdot ' + D(v, 'm/s') + ' = ' + D(F * v, 'W')]], res: 'P = ' + D(P, 'kW'), verif: 'N·m/s = J/s = W, y $1000\\un{W} = 1\\un{kW}$ ✓' },
          conv: 'Convención: positivo en el sentido del movimiento.', key: 'potv' + F + vk });
      } },
      { d: 2, kind: 'problema', tipo: 'Eficiencia', micro: 'despeje', gen: R => {
        const [dev, verb, util, etas] = R.pick([['Un motor eléctrico', 'consume', 'entrega como trabajo mecánico', [50, 60, 75, 80, 90]], ['Una bomba de agua', 'consume', 'le entrega al agua', [40, 50, 60, 75, 80]], ['Un panel solar', 'recibe de la luz del Sol', 'entrega como potencia eléctrica', [15, 20, 25]]]);
        const Pin = R.pick([200, 250, 400, 500, 800, 1000, 1200, 2000]), eta = R.pick(etas), Pout = Pin * eta / 100, ask = R.pick(['eta', 'util', 'perdida']);
        if (!Number.isInteger(Pout)) return null;
        const pr = 'P_{\\text{entrada}}', pu = 'P_{\\text{útil}}';
        let ans, un, dis, q, res, pasos;
        if (ask === 'eta') { ans = eta; un = '\\%'; dis = [{ v: Pin / Pout * 100, mis: 'despeje' }, { v: 100 - eta, mis: 'energia' }, { v: eta / 2 }];
          q = `${dev} ${verb} ${U(Pin, 'W')} y ${util} ${U(Pout, 'W')}. ¿Cuál es su eficiencia?`; pasos = [['\\eta = \\dfrac{' + pu + '}{' + pr + '}\\cdot 100\\,\\%'], ['\\eta = \\dfrac{' + D(Pout, 'W') + '}{' + D(Pin, 'W') + '}\\cdot 100\\,\\%'], ['\\eta = ' + n(Pout / Pin) + '\\cdot 100\\,\\%']]; res = '\\eta = ' + n(eta) + '\\,\\%'; }
        else if (ask === 'util') { ans = Pout; un = 'W'; dis = [{ v: Pin * 100 / eta, mis: 'despeje' }, { v: Pin - Pout, mis: 'energia' }, { v: Pin * eta, mis: 'prefijo' }];
          q = `${dev} tiene una eficiencia del ${eta} % y ${verb} ${U(Pin, 'W')}. ¿Qué potencia ${util}?`; pasos = [['\\eta = \\dfrac{' + pu + '}{' + pr + '}'], [pu + ' = \\eta\\cdot ' + pr], [pu + ' = ' + n(eta / 100) + '\\cdot ' + D(Pin, 'W')]]; res = pu + ' = ' + D(Pout, 'W'); }
        else { ans = Pin - Pout; un = 'W'; dis = [{ v: Pout, mis: 'energia' }, { v: Pin, mis: 'energia' }, { v: Pin + Pout }];
          q = `${dev} tiene una eficiencia del ${eta} % y ${verb} ${U(Pin, 'W')}. ¿Cuánta potencia se pierde (sobre todo como calor)?`; pasos = [['P_{\\text{perdida}} = ' + pr + ' - ' + pu], [pu + ' = \\eta\\cdot ' + pr + ' = ' + n(eta / 100) + '\\cdot ' + D(Pin, 'W') + ' = ' + D(Pout, 'W')], ['P_{\\text{perdida}} = ' + D(Pin, 'W') + ' - ' + D(Pout, 'W')]]; res = 'P_{\\text{perdida}} = ' + D(Pin - Pout, 'W'); }
        return X(NUM(ans, un, dis), {
          q, sol: { datos: [pr + ' = ' + D(Pin, 'W'), ask === 'eta' ? pu + ' = ' + D(Pout, 'W') : '\\eta = ' + eta + '\\,\\%'], incog: ask === 'eta' ? '\\eta' : ask === 'util' ? pu : 'P_{\\text{perdida}}', principio: 'La eficiencia es la fracción de la potencia (o energía) que entra y se aprovecha. Lo demás no desaparece: se transforma en calor, sonido, etc.', pasos, res, verif: 'Lo útil más lo perdido da lo que entra: $' + Ui(Pout, 'W') + ' + ' + Ui(Pin - Pout, 'W') + ' = ' + Ui(Pin, 'W') + '$ ✓' },
          conv: 'Convención: potencias en watts; la eficiencia en %.', key: 'eta' + dev.length + Pin + eta + ask });
      } },
      { d: 2, kind: 'grafica', tipo: 'Trabajo en una gráfica F–x', micro: 'pendiente-area', gen: R => {
        const F = R.pick([10, 20, 30, 40, 50, 60]), a = R.pick([1, 2, 3]), b = R.pick([2, 3, 4, 5]), c = R.pick([0, 1, 2, 3]), xm = a + b + c, W = F * (a / 2 + b + c / 2);
        if (xm > 10) return null;
        const pts = [[0, 0], [a, F], [a + b, F]].concat(c ? [[xm, 0]] : []);
        return X(NUM(W, 'J', [{ v: F * xm, mis: 'area-pend' }, { v: F * b, mis: 'area-pend' }, { v: F / a, mis: 'area-pend' }, { v: W / 2, mis: 'mitad' }]), {
          q: `La gráfica muestra la fuerza horizontal que actúa sobre una caja mientras se mueve en línea recta, en función de su posición. ¿Cuánto trabajo hace esa fuerza entre $x = 0$ y $x = ${xm}\\un{m}$?`,
          fig: { kind: 'graf', pts, xl: 'x (m)', yl: 'F (N)', area: [0, xm], tmax: xm, tstep: 1 },
          sol: { datos: ['F_{\\text{máx}} = ' + D(F, 'N'), '\\text{tramos de } ' + a + ', ' + b + (c ? ', ' + c : '') + '\\un{m}'], incog: 'W', principio: 'En una gráfica F–x, el trabajo es el ÁREA bajo la curva (no la altura ni la pendiente). Divide el área en triángulos y rectángulos.', pasos: [['W = A_{\\triangle} + A_{\\square}' + (c ? ' + A_{\\triangle}' : '')], ['A_{\\triangle} = \\tfrac12\\,\\text{base}\\cdot\\text{altura}, \\quad A_{\\square} = \\text{base}\\cdot\\text{altura}'], ['W = \\tfrac12\\cdot ' + D(a, 'm') + '\\cdot ' + D(F, 'N') + ' + ' + D(b, 'm') + '\\cdot ' + D(F, 'N') + (c ? ' + \\tfrac12\\cdot ' + D(c, 'm') + '\\cdot ' + D(F, 'N') : '')]], res: 'W = ' + D(W, 'J'), verif: 'Es menor que el rectángulo completo $' + Ui(F * xm, 'J') + '$, porque la fuerza no siempre vale el máximo ✓' },
          conv: 'Convención: x positivo en el sentido del movimiento.', key: 'fx' + F + a + b + c });
      } },
      { d: 3, kind: 'pasos', tipo: 'Trabajo neto con fuerza inclinada y rozamiento', micro: 'dcl', gen: R => {
        const m = R.pick([10, 20, 25]), F = R.pick([50, 100, 150, 200]), th = R.pick([37, 53]), mu = R.pick([0.1, 0.2, 0.25, 0.4, 0.5]), d = R.pick([2, 4, 5, 10]);
        const s = SEN[th], c = COS[th], N = m * 10 - F * s, f = mu * N, Wf = -f * d, WF = F * c * d, Wn = WF + Wf, ask = R.pick(['neto', 'roz']);
        if (N < m * 2 || F * c <= f || !Number.isInteger(Wn) || !Number.isInteger(Wf)) return null;
        const ans = ask === 'neto' ? Wn : Wf;
        const dis = ask === 'neto' ? [{ v: (F * c - mu * m * 10) * d, mis: 'normal-mg' }, { v: WF, mis: 'energia' }, { v: (F - f) * d, mis: 'componentes' }, { v: WF - Wf, mis: 'signo' }] : [{ v: -mu * m * 10 * d, mis: 'normal-mg' }, { v: -Wf, mis: 'signo' }, { v: -mu * (m * 10 + F * s) * d, mis: 'signo' }, { v: -mu * F * c * d, mis: 'componentes' }];
        return X(NUM(ans, 'J', dis), {
          q: `Una caja de ${U(m, 'kg')} se arrastra ${U(d, 'm')} por un piso horizontal jalando de una cuerda que forma ${th}° con la horizontal, con una fuerza de ${U(F, 'N')}. El coeficiente de rozamiento cinético es $\\mu_k = ${n(mu)}$. ¿Cuál es ${ask === 'neto' ? 'el trabajo neto sobre la caja' : 'el trabajo de la fuerza de rozamiento'}?`, g: 10,
          fig: { kind: 'dcl', m: 'm', suelo: 1, fuerzas: [{ a: th, l: 'F', m: 0.8 }, { a: 180, l: 'f', m: 0.4 }, { a: 90, l: 'N', m: 0.4 }, { a: 270, l: 'mg', m: 0.65 }], arcos: [{ a1: 0, a2: th, l: th + '°' }] },
          sol: { datos: ['m = ' + D(m, 'kg'), 'F = ' + D(F, 'N'), '\\theta = ' + th + '^{\\circ}', '\\mu_k = ' + n(mu), 'd = ' + D(d, 'm')], incog: ask === 'neto' ? 'W_{\\text{neto}}' : 'W_f', principio: 'Primero la normal (la cuerda levanta un poco la caja, así que $N < m\\,g$); con ella, el rozamiento. Después el trabajo de cada fuerza. El peso y la normal no trabajan porque son perpendiculares al desplazamiento.', pasos: [['N + F\\sen\\theta - m\\,g = 0', 'f = \\mu_k\\,N', 'W_{\\text{neto}} = F\\,d\\cos\\theta - f\\,d'], ['N = m\\,g - F\\sen\\theta = ' + D(m * 10, 'N') + ' - ' + D(F * s, 'N') + ' = ' + D(N, 'N'), 'f = ' + n(mu) + '\\cdot ' + D(N, 'N') + ' = ' + D(f, 'N')], ['W_F = ' + D(F, 'N') + '\\cdot ' + D(d, 'm') + '\\cdot ' + n(c) + ' = ' + D(WF, 'J'), 'W_f = -' + D(f, 'N') + '\\cdot ' + D(d, 'm') + ' = ' + D(Wf, 'J')].concat(ask === 'neto' ? ['W_{\\text{neto}} = ' + D(WF, 'J') + ' - ' + D(-Wf, 'J')] : [])], res: ask === 'neto' ? 'W_{\\text{neto}} = ' + D(Wn, 'J') : 'W_f = ' + D(Wf, 'J'), verif: 'El trabajo del rozamiento es negativo y el neto es positivo: la caja gana energía cinética ✓' },
          conv: 'Convención: x positivo en el sentido del movimiento; y positivo hacia arriba.', key: 'wn' + m + F + th + mu + d + ask, chk: { mu, eq: [Wn, (F * c - f) * d] } });
      } }
    ]
  };

  // ---------- 3.2 Teorema trabajo–energía cinética ----------
  C.f32 = {
    pista: 'El trabajo neto sobre un cuerpo es igual al cambio de su energía cinética: W_neto = ½mv_f² − ½mv_i². La energía cinética depende del CUADRADO de la rapidez.',
    objetivo: ['Calcular la energía cinética', 'Usar $W_{\\text{neto}} = \\Delta E_c$ para hallar rapideces, fuerzas o distancias', 'Razonar con proporciones: doble rapidez, cuádruple energía y cuádruple distancia de frenado'],
    teoria: BOARD({
      idea: '<p>Todo cuerpo que se mueve tiene energía cinética. Para cambiarla hace falta trabajo: si el trabajo neto es positivo, el cuerpo se acelera; si es negativo, se frena. Es la segunda ley de Newton escrita con energía, y sirve cuando conoces distancias, no tiempos.</p>',
      ley: '$$E_c = \\tfrac12\\,m\\,v^2 \\qquad W_{\\text{neto}} = \\Delta E_c = \\tfrac12\\,m\\,v_f^2 - \\tfrac12\\,m\\,v_i^2$$ Como $v$ está al cuadrado: si la rapidez se duplica, la energía cinética se cuadruplica (y también la distancia para frenar con la misma fuerza).',
      si: '<p>Cuando el problema da fuerzas y distancias y pregunta por rapideces (o al revés). Ejemplos: distancia de frenado, rapidez después de un empujón, fuerza promedio para detener algo.</p>',
      no: '<p>No sirve para hallar TIEMPOS: para eso usa la segunda ley y MRUV, o el impulso. No olvides el ½ ni el cuadrado. El trabajo NETO incluye el del rozamiento (negativo).</p>',
      unid: '<p>$E_c$ en joules: $1\\un{J} = 1\\un{kg}\\cdot\\mathrm{m^2/s^2}$. Masa en kg y rapidez en m/s (convierte km/h dividiendo entre 3,6).</p>'
    }),
    ej: [[0, 5], [3, 2], [6, 3]],
    errores: ['Olvidar el ½ o el cuadrado en $\\tfrac12 m v^2$.', 'Usar la rapidez en km/h.', 'Restar las rapideces antes de elevar al cuadrado: $\\tfrac12 m (v_f - v_i)^2$ está mal.', 'Olvidar el trabajo del rozamiento en el trabajo neto.', 'Creer que el doble de rapidez da el doble de distancia de frenado.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Energía cinética', micro: 'cuadrado', gen: R => {
        const [obj, ms, vs, kmh] = R.pick([['una pelota de fútbol', [0.4, 0.45], [5, 10, 15, 20], 0], ['un ciclista con su bicicleta, que juntos tienen', [70, 80, 90], [4, 5, 6, 8, 10], 0], ['un auto', [800, 1000, 1200, 1500], [36, 54, 72, 90, 108], 1], ['una bala', [0.01, 0.02], [200, 300, 400], 0], ['un corredor', [50, 60, 70], [4, 5, 6, 8], 0]]);
        const m = R.pick(ms), vv = R.pick(vs), v = kmh ? vv / 3.6 : vv, Ec = m * v * v / 2, big = Ec >= 10000, ans = big ? Ec / 1000 : Ec, un = big ? 'kJ' : 'J', k = big ? 1000 : 1;
        if (!Number.isInteger(ans * 10)) return null;
        const mtxt = obj.includes('tienen') ? `${obj} una masa de ${U(m, 'kg')}` : `${obj} de ${U(m, 'kg')}`;
        return X(NUM(ans, un, [{ v: m * v * v / k, mis: 'mitad' }, { v: m * v / 2 / k, mis: 'cuadrado' }, { v: m * v / k, mis: 'cuadrado' }].concat(kmh ? [{ v: m * vv * vv / 2 / k, mis: 'kmh' }] : [])), {
          q: `¿Cuál es la energía cinética de ${mtxt} que se mueve a ${U(vv, kmh ? 'km/h' : 'm/s')}?`,
          sol: { datos: ['m = ' + D(m, 'kg'), 'v = ' + D(vv, kmh ? 'km/h' : 'm/s') + (kmh ? ' = ' + D(v, 'm/s') : '')], incog: 'E_c', principio: 'Energía cinética: $E_c = \\tfrac12\\,m\\,v^2$, con v en m/s.', pasos: [['E_c = \\tfrac12\\,m\\,v^2'], ['v^2 = (' + D(v, 'm/s') + ')^2 = ' + n(v * v) + '\\,\\mathrm{m^2/s^2}'], ['E_c = \\tfrac12\\cdot ' + D(m, 'kg') + '\\cdot ' + n(v * v) + '\\,\\mathrm{m^2/s^2} = ' + D(Ec, 'J')]], res: 'E_c = ' + D(ans, un), verif: 'kg·m²/s² = J ✓. Siempre es positiva ✓' },
          conv: 'Convención: v es la rapidez (sin signo).', key: 'ec' + obj.length + m + vv });
      } },
      { d: 1, kind: 'concepto', tipo: 'Proporciones de la energía cinética', gen: CV([
        R => { const k = R.pick([2, 3]); return { q: `Un ciclista ${k === 2 ? 'duplica' : 'triplica'} su rapidez. ¿Qué pasa con su energía cinética?`, ok: `Se multiplica por ${k * k}.`, wr: [{ t: `Se multiplica por ${k}.`, mis: 'cuadrado' }, `Se multiplica por ${k * k * k}.`, 'No cambia, porque su masa es la misma.'], s: `$E_c = \\tfrac12 m v^2$: si $v$ se multiplica por ${k}, $v^2$ se multiplica por ${k * k}.`, k: 'v' + k }; },
        R => { const k = R.pick([2, 3]); return { q: `Un camión vacío y el mismo camión cargado, con ${k === 2 ? 'el doble' : 'el triple'} de masa total, van a la misma rapidez. ¿Cómo es la energía cinética del cargado comparada con la del vacío?`, ok: `Es ${k} veces la del vacío.`, wr: [{ t: `Es ${k * k} veces la del vacío.`, mis: 'cuadrado' }, 'Igual, porque van a la misma rapidez.', `Es la ${k === 2 ? 'mitad' : 'tercera parte'} de la del vacío.`], s: `$E_c$ es proporcional a la masa: con la misma rapidez, ${k} veces la masa da ${k} veces la energía.`, k: 'm' + k }; },
        { q: 'Un auto reduce su rapidez a la mitad. ¿Qué pasa con su energía cinética?', ok: 'Queda en la cuarta parte.', wr: [{ t: 'Queda en la mitad.', mis: 'cuadrado' }, 'Queda en la octava parte.', 'No cambia, porque la masa es la misma.'], s: '$(\\tfrac12)^2 = \\tfrac14$: la energía cinética queda en la cuarta parte. El resto lo convirtieron los frenos en calor.', k: 'vmedio' },
        { q: 'Dos pelotas tienen la misma energía cinética; una tiene el cuádruple de masa que la otra. ¿Cómo es la rapidez de la pelota más pesada?', ok: 'La mitad de la rapidez de la liviana.', wr: [{ t: 'La cuarta parte de la rapidez de la liviana.', mis: 'cuadrado' }, 'Igual a la de la liviana.', 'El doble de la rapidez de la liviana.'], s: 'Si $m$ es 4 veces mayor, $v^2$ debe ser 4 veces menor para que $\\tfrac12 m v^2$ sea igual: $v$ es la mitad.', k: 'misma' }
      ]) },
      { d: 2, kind: 'problema', tipo: 'Rapidez a partir del trabajo', micro: 'cuadrado', gen: R => {
        const m = R.pick([2, 4, 5, 8, 10, 20]), v = R.pick([2, 3, 4, 5, 6, 8, 10]), d = R.pick([2, 4, 5, 8, 10]), F = m * v * v / (2 * d);
        if (!Number.isInteger(F * 2) || F > 400) return null;
        const ctx = R.pick(['un carrito', 'un bloque de hielo', 'un disco de hockey grande', 'una caja sobre ruedas']);
        return X(NUM(v, 'm/s', [{ v: v * v, mis: 'cuadrado' }, { v: sq(F * d / m), mis: 'mitad' }, { v: F * d / m, mis: 'cuadrado' }, { v: 2 * v }]), {
          q: `Sobre ${ctx} de ${U(m, 'kg')}, en reposo sobre una superficie horizontal sin rozamiento, actúa una fuerza horizontal constante de ${U(F, 'N')} durante un recorrido de ${U(d, 'm')}. ¿Qué rapidez alcanza?`,
          sol: { datos: ['m = ' + D(m, 'kg'), 'F = ' + D(F, 'N'), 'd = ' + D(d, 'm'), 'v_i = 0'], incog: 'v_f', principio: 'Teorema trabajo–energía: el trabajo neto (aquí solo el de F) se convierte en energía cinética.', pasos: [['F\\,d = \\tfrac12\\,m\\,v_f^2 - 0'], ['v_f = \\sqrt{\\dfrac{2\\,F\\,d}{m}}'], ['v_f = \\sqrt{\\dfrac{2\\cdot ' + D(F, 'N') + '\\cdot ' + D(d, 'm') + '}{' + D(m, 'kg') + '}} = \\sqrt{' + n(v * v) + '\\,\\mathrm{m^2/s^2}}']], res: 'v_f = ' + D(v, 'm/s'), verif: 'Con segunda ley: $a = F/m = ' + Ui(F / m, 'm/s^2') + '$ y $v^2 = 2a\\,d = ' + n(2 * F / m * d) + '$ ✓' },
          conv: 'Convención: positivo en el sentido de la fuerza.', key: 'vw' + m + v + d + ctx.length, chk: { eq: [F * d, m * v * v / 2] } });
      } },
      { d: 2, kind: 'problema', tipo: 'Distancia de frenado', micro: 'kmh', gen: R => {
        const vk = R.pick([36, 54, 72, 90, 108]), [piso, mu] = R.pick([['asfalto seco', 0.8], ['asfalto seco', 0.75], ['asfalto mojado', 0.5], ['asfalto mojado', 0.4]]), v = L.round(vk / 3.6, 3), d = v * v / (2 * mu * 10);
        if (!Number.isInteger(d * 10)) return null;
        return X(NUM(d, 'm', [{ v: v / (2 * mu * 10), mis: 'cuadrado' }, { v: v * v / (mu * 10), mis: 'mitad' }, { v: v * v / 20, mis: 'energia' }, { v: vk * vk / (2 * mu * 10), mis: 'kmh' }]), {
          q: `Un auto va a ${U(vk, 'km/h')} por una vía horizontal y frena de golpe: las ruedas se bloquean y patina sobre ${piso} ($\\mu_k = ${n(mu)}$). ¿Qué distancia recorre hasta detenerse?`, g: 10,
          sol: { datos: ['v_i = ' + D(vk, 'km/h') + ' = ' + D(v, 'm/s'), 'v_f = 0', '\\mu_k = ' + n(mu)], incog: 'd', principio: 'Teorema trabajo–energía: el trabajo del rozamiento ($-\\mu_k\\,m\\,g\\,d$) quita toda la energía cinética. La masa se cancela.', pasos: [['-\\mu_k\\,m\\,g\\,d = 0 - \\tfrac12\\,m\\,v_i^2'], ['d = \\dfrac{v_i^2}{2\\,\\mu_k\\,g}'], ['d = \\dfrac{(' + D(v, 'm/s') + ')^2}{2\\cdot ' + n(mu) + '\\cdot ' + D(10, 'm/s^2') + '}']], res: 'd = ' + D(d, 'm'), verif: 'Con MRUV: $a = \\mu_k\\,g = ' + Ui(mu * 10, 'm/s^2') + '$ y $d = v^2/(2a)$ da lo mismo ✓. Mojado, la distancia es mayor ✓' },
          conv: 'Convención: positivo en el sentido del movimiento.', key: 'fren' + vk + mu, chk: { mu, eq: [mu * 10 * d, v * v / 2] } });
      } },
      { d: 2, kind: 'concepto', tipo: 'Distancia de frenado y rapidez', gen: CV([
        R => { const k = R.pick([2, 3]), d0 = R.pick([5, 8, 10, 12, 15]); return { q: `Con cierta rapidez, un auto necesita ${U(d0, 'm')} para frenar. Si fuera ${k === 2 ? 'al doble' : 'al triple'} de esa rapidez, con los mismos frenos (la misma fuerza de frenado), ¿qué distancia necesitaría?`, ok: U(d0 * k * k, 'm'), wr: [{ t: U(d0 * k, 'm'), mis: 'cuadrado' }, U(d0 * k * k * k, 'm'), U(d0, 'm')], s: `$F\\,d = \\tfrac12 m v^2$: la distancia es proporcional a $v^2$. Con ${k} veces la rapidez, ${k * k} veces la distancia.`, k: 'dv' + k + d0 }; },
        R => { const d0 = R.pick([6, 8, 10, 12, 15]); return { q: `Un camión vacío frena en ${U(d0, 'm')}. Cargado, tiene el doble de masa; va a la misma rapidez y sus frenos hacen la misma fuerza. ¿En qué distancia frena?`, ok: U(2 * d0, 'm'), wr: [{ t: U(4 * d0, 'm'), mis: 'cuadrado' }, U(d0, 'm'), U(d0 / 2, 'm')], s: '$F\\,d = \\tfrac12 m v^2$: con la misma F y la misma v, la distancia es proporcional a la masa.', k: 'dm' + d0 }; },
        R => { const d0 = R.pick([10, 12, 20, 25]); return { q: `Un auto que patina con las ruedas bloqueadas sobre asfalto seco se detiene en ${U(d0, 'm')}. Con la misma rapidez, sobre una vía mojada con la mitad del coeficiente de rozamiento, ¿en qué distancia se detiene?`, ok: U(2 * d0, 'm'), wr: [U(d0, 'm'), { t: U(4 * d0, 'm'), mis: 'cuadrado' }, U(d0 / 2, 'm')], s: '$d = \\dfrac{v^2}{2\\mu_k g}$: con la mitad de μ, el doble de distancia. Por eso se baja la velocidad cuando llueve.', k: 'dmu' + d0 }; }
      ]) },
      { d: 2, kind: 'grafica', tipo: 'Gráfica F–x y rapidez final', micro: 'pendiente-area', gen: R => {
        const m = R.pick([1, 2, 4, 5, 8, 10]), v = R.pick([2, 3, 4, 5, 6, 8, 10]), W = m * v * v / 2, cand = [];
        [5, 8, 10, 12, 15, 16, 20, 25, 30, 40, 50].forEach(F => [1, 2, 3, 4].forEach(a => [2, 4].forEach(b => { if (Math.abs(F * (a + b / 2) - W) < 1e-9) cand.push([F, a, b]); })));
        if (!cand.length) return null;
        const [F, a, b] = R.pick(cand);
        return X(NUM(v, 'm/s', [{ v: v * v, mis: 'cuadrado' }, { v: sq(W / m), mis: 'mitad' }, { v: sq(2 * F * (a + b) / m), mis: 'area-pend' }, { v: sq(2 * F * a / m), mis: 'area-pend' }]), {
          q: `Un carrito de ${U(m, 'kg')} parte del reposo sobre una pista horizontal sin rozamiento. La gráfica muestra la fuerza horizontal neta que actúa sobre él según su posición. ¿Qué rapidez tiene en $x = ${a + b}\\un{m}$?`,
          fig: { kind: 'graf', pts: [[0, F], [a, F], [a + b, 0]], xl: 'x (m)', yl: 'F (N)', area: [0, a + b], tmax: a + b, tstep: 1, ymin: 0 },
          sol: { datos: ['m = ' + D(m, 'kg'), 'v_i = 0'], incog: 'v_f', principio: 'El trabajo neto es el área bajo la gráfica F–x, y es igual al cambio de energía cinética.', pasos: [['W = A_{\\square} + A_{\\triangle} = \\tfrac12\\,m\\,v_f^2'], ['v_f = \\sqrt{\\dfrac{2W}{m}}'], ['W = ' + D(a, 'm') + '\\cdot ' + D(F, 'N') + ' + \\tfrac12\\cdot ' + D(b, 'm') + '\\cdot ' + D(F, 'N') + ' = ' + D(W, 'J'), 'v_f = \\sqrt{\\dfrac{2\\cdot ' + D(W, 'J') + '}{' + D(m, 'kg') + '}}']], res: 'v_f = ' + D(v, 'm/s'), verif: 'Comprobación: $\\tfrac12\\cdot ' + n(m) + '\\cdot ' + n(v) + '^2 = ' + n(W) + '\\un{J}$ ✓' },
          conv: 'Convención: x y F positivos en el sentido del movimiento.', key: 'fxv' + m + v + F + a + b });
      } },
      { d: 3, kind: 'pasos', tipo: 'Trabajo neto con rozamiento y rapidez final', micro: 'energia', gen: R => {
        const m = R.pick([2, 4, 5, 10]), mu = R.pick([0.1, 0.2, 0.25, 0.5]), d = R.pick([2, 4, 5, 8, 10]), v0 = R.pick([0, 0, 2, 4]), vf = R.pick([4, 6, 8, 10]);
        if (vf <= v0) return null;
        const f = mu * m * 10, F = m * (vf * vf - v0 * v0) / (2 * d) + f;
        if (!Number.isInteger(F * 2) || F > 300) return null;
        return X(NUM(vf, 'm/s', [{ v: sq(2 * F * d / m + v0 * v0), mis: 'energia' }, { v: v0 ? sq(2 * (F - f) * d / m) : vf * vf, mis: v0 ? 'energia' : 'cuadrado' }, { v: sq(Math.max(0, 2 * (F - mu * m) * d / m + v0 * v0)), mis: 'masa-peso' }, { v: v0 + sq(2 * (F - f) * d / m), mis: 'cuadrado' }]), {
          q: `Una caja de ${U(m, 'kg')} ${v0 ? `se mueve a ${U(v0, 'm/s')}` : 'está en reposo'} sobre un piso horizontal con $\\mu_k = ${n(mu)}$. Se la empuja con una fuerza horizontal de ${U(F, 'N')} a lo largo de ${U(d, 'm')}. ¿Qué rapidez tiene al final de ese tramo?`, g: 10,
          fig: { kind: 'dcl', m: 'm', suelo: 1, fuerzas: [{ a: 0, l: 'F', m: 0.75 }, { a: 180, l: 'f', m: 0.75 * f / F }, { a: 90, l: 'N', m: 0.5 }, { a: 270, l: 'mg', m: 0.5 }] },
          sol: { datos: ['m = ' + D(m, 'kg'), 'v_i = ' + D(v0, 'm/s'), 'F = ' + D(F, 'N'), '\\mu_k = ' + n(mu), 'd = ' + D(d, 'm')], incog: 'v_f', principio: 'Teorema trabajo–energía con el trabajo NETO: el de F (positivo) más el del rozamiento (negativo). En un piso horizontal, $N = m\\,g$.', pasos: [['(F - \\mu_k\\,m\\,g)\\,d = \\tfrac12\\,m\\,v_f^2 - \\tfrac12\\,m\\,v_i^2'], ['f = \\mu_k\\,m\\,g = ' + D(f, 'N'), 'v_f = \\sqrt{v_i^2 + \\dfrac{2\\,(F - f)\\,d}{m}}'], ['v_f = \\sqrt{' + n(v0 * v0) + ' + \\dfrac{2\\cdot ' + D(F - f, 'N') + '\\cdot ' + D(d, 'm') + '}{' + D(m, 'kg') + '}} = \\sqrt{' + n(vf * vf) + '\\,\\mathrm{m^2/s^2}}']], res: 'v_f = ' + D(vf, 'm/s'), verif: 'Sin rozamiento daría más: $' + Ui(Math.round(sq(2 * F * d / m + v0 * v0) * 10) / 10, 'm/s') + '$ ✓' },
          conv: 'Convención: positivo en el sentido del movimiento.', key: 'wnv' + m + mu + d + v0 + vf, chk: { mu, eq: [(F - f) * d, m * (vf * vf - v0 * v0) / 2] } });
      } }
    ]
  };

  // ---------- 3.3 Fuerzas conservativas y energía potencial ----------
  C.f33 = {
    pista: 'La energía potencial es energía guardada por la posición: mgh (altura sobre un nivel de referencia) o ½kx² (resorte deformado). El peso y los resortes son conservativos: su trabajo no depende del camino. El rozamiento no lo es.',
    objetivo: ['Calcular la energía potencial gravitatoria y la elástica', 'Entender que el nivel de referencia es una elección (solo importan las diferencias)', 'Distinguir fuerzas conservativas (peso, resorte) de no conservativas (rozamiento)'],
    teoria: BOARD({
      idea: '<p>Subir un libro a una repisa cuesta trabajo; esa energía no se pierde: queda guardada como energía potencial y se recupera cuando el libro cae. Lo mismo pasa al comprimir un resorte. Las fuerzas que «devuelven» la energía (peso, resorte) se llaman conservativas.</p>',
      ley: '$$E_p = m\\,g\\,h \\qquad E_e = \\tfrac12\\,k\\,x^2 \\qquad W_{\\text{conservativa}} = -\\Delta E_p$$ $h$ se mide desde un nivel de referencia que tú eliges ($h$ negativa si está por debajo). $x$ es cuánto se estira o comprime el resorte desde su largo natural. El trabajo del peso entre dos puntos solo depende de la diferencia de altura, no del camino.',
      si: '<p>Peso cerca de la superficie de la Tierra (g constante) y resortes ideales. Elige como referencia el punto más bajo del problema para evitar signos.</p>',
      no: '<p>El rozamiento NO tiene energía potencial: su trabajo depende del camino y la energía que quita se vuelve calor. No midas $h$ desde puntos distintos en el mismo problema. En el resorte, $x$ va en metros, no en centímetros.</p>',
      unid: '<p>$E_p$ y $E_e$ en joules. $k$ en N/m. Convierte cm a m antes de elevar al cuadrado: $5\\un{cm} = 0{,}05\\un{m}$ y $(0{,}05)^2 = 0{,}0025$.</p>'
    }),
    ej: [[0, 2], [5, 6], [6, 4]],
    errores: ['Usar el peso en kg en lugar de mg en N.', 'Dejar x en centímetros en $\\tfrac12 k x^2$.', 'Olvidar el ½ de la energía elástica.', 'Medir la altura desde puntos distintos.', 'Usar el largo de la rampa en lugar de la altura en $m\\,g\\,h$.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Energía potencial gravitatoria', micro: 'kmh', gen: R => {
        const g = R.pick([10, 10, 9.8]), v = R.pick([
          () => { const m = R.pick([2, 3, 5]), h = R.pick([6, 9, 12, 15]); return [m, h, 0, `Una maceta de ${U(m, 'kg')} está en un balcón a ${U(h, 'm')} sobre la calle. ¿Cuál es su energía potencial gravitatoria respecto a la calle?`]; },
          () => { const m = R.pick([1.5, 2, 2.5]), h = R.pick([1.6, 1.8, 2]); return [m, h, 0, `Un libro de ${U(m, 'kg')} está en una repisa a ${U(h, 'm')} del piso. ¿Cuál es su energía potencial gravitatoria respecto al piso?`]; },
          () => { const m = R.pick([2, 4, 5, 8]), hc = R.pick([50, 80, 120, 150]); return [m, hc / 100, hc, `Levantas una mancuerna de ${U(m, 'kg')} desde el piso hasta ${U(hc, 'cm')} de altura. ¿Cuánto aumenta su energía potencial gravitatoria?`]; },
          () => { const m = R.pick([50, 60, 70]), h = R.pick([100, 200, 300]); return [m, h, 0, `Una excursionista de ${U(m, 'kg')} sube ${U(h, 'm')} de desnivel en una caminata por el Pichincha. ¿Cuánto aumenta su energía potencial gravitatoria?`]; }
        ])();
        const [m, h, hc, q] = v, Ep = m * g * h, big = Ep >= 10000, k = big ? 1000 : 1, ans = Ep / k;
        if (!Number.isInteger(Math.round(ans * 1000) / 100)) return null;
        return X(NUM(ans, big ? 'kJ' : 'J', [{ v: m * h / k, mis: 'masa-peso' }, { v: m * g / k, mis: 'energia' }, { v: Ep / 2 / k, mis: 'mitad' }].concat(hc ? [{ v: m * g * hc, mis: 'unidad' }] : [])), {
          q, g,
          sol: { datos: ['m = ' + D(m, 'kg'), 'h = ' + (hc ? D(hc, 'cm') + ' = ' : '') + D(h, 'm'), 'g = ' + D(g, 'm/s^2')], incog: hc || m >= 50 ? '\\Delta E_p' : 'E_p', principio: 'Energía potencial gravitatoria: $E_p = m\\,g\\,h$, con $h$ medida desde el nivel de referencia.', pasos: [['E_p = m\\,g\\,h'], [hc ? 'h = ' + D(hc, 'cm') + ' = ' + D(h, 'm') : 'h = ' + D(h, 'm')], ['E_p = ' + D(m, 'kg') + '\\cdot ' + D(g, 'm/s^2') + '\\cdot ' + D(h, 'm')]], res: (hc || m >= 50 ? '\\Delta E_p = ' : 'E_p = ') + D(ans, big ? 'kJ' : 'J'), verif: 'kg·m/s²·m = N·m = J ✓' },
          conv: 'Convención: h positiva hacia arriba desde el nivel de referencia.', key: 'ep' + m + h + g });
      } },
      { d: 1, kind: 'problema', tipo: 'Energía potencial elástica', micro: 'kmh', gen: R => {
        const [ctx, ks, xs] = R.pick([['el resorte de un juguete', [100, 200, 400, 500], [2, 4, 5, 10]], ['la liga de una resortera, que se comporta como un resorte', [100, 200, 250], [10, 20]], ['un resorte de la suspensión de un auto', [20000, 40000, 50000], [2, 4, 5]], ['el resorte de una engrapadora', [500, 800, 1000], [1, 2]]]);
        const k = R.pick(ks), x = R.pick(xs), xm = x / 100, E = k * xm * xm / 2;
        if (!Number.isInteger(Math.round(E * 10000) / 100) || E < 0.04) return null;
        return X(NUM(E, 'J', [{ v: k * x * x / 2, mis: 'unidad' }, { v: k * xm * xm, mis: 'mitad' }, { v: k * xm / 2, mis: 'cuadrado' }, { v: k * xm, mis: 'cuadrado' }]), {
          q: `${ctx.startsWith('la liga') ? 'Se estira' : 'Se comprime'} ${ctx}, de constante $k = ${Ui(k, 'N/m')}$, una distancia de ${U(x, 'cm')}. ¿Cuánta energía potencial elástica almacena?`,
          sol: { datos: ['k = ' + D(k, 'N/m'), 'x = ' + D(x, 'cm') + ' = ' + D(xm, 'm')], incog: 'E_e', principio: 'Energía potencial elástica: $E_e = \\tfrac12\\,k\\,x^2$, con x en metros.', pasos: [['E_e = \\tfrac12\\,k\\,x^2'], ['x^2 = (' + D(xm, 'm') + ')^2 = ' + n(xm * xm) + '\\,\\mathrm{m^2}'], ['E_e = \\tfrac12\\cdot ' + D(k, 'N/m') + '\\cdot ' + n(xm * xm) + '\\,\\mathrm{m^2}']], res: 'E_e = ' + D(E, 'J'), verif: 'N/m·m² = N·m = J ✓. Si x se duplicara, la energía se cuadruplicaría ✓' },
          conv: 'Convención: x es la deformación medida desde el largo natural.', key: 'ee' + k + x });
      } },
      { d: 2, kind: 'problema', tipo: 'Nivel de referencia', micro: 'signos', gen: R => {
        const m = R.pick([1, 2, 4, 5]), hm = R.pick([0.8, 1]), hs = R.pick([1.8, 2, 2.5]), H = { piso: 0, mesa: hm, repisa: hs }, NAME = { piso: 'el piso', mesa: 'la superficie de la mesa', repisa: 'la repisa' };
        const pos = R.pick(['piso', 'repisa', 'repisa', 'mesa']), ref = R.pick(Object.keys(H).filter(k => k !== pos)), Ep = m * 10 * (H[pos] - H[ref]);
        const where = { piso: 'sobre el piso', mesa: 'sobre la mesa', repisa: 'en la repisa' }[pos];
        return X(NUM(Ep, 'J', [{ v: m * 10 * H[pos] || m * 10 * (H[pos] + H[ref]) }, { v: -Ep, mis: 'signo' }, { v: m * 10 * H[ref] }, { v: m * 10 * (H[pos] + H[ref]) }]), {
          q: `En una habitación hay una mesa de ${U(hm, 'm')} de alto y una repisa a ${U(hs, 'm')} del piso. Un objeto de ${U(m, 'kg')} está ${where}. Si tomas como nivel de referencia ($h = 0$) ${NAME[ref]}, ¿cuál es su energía potencial gravitatoria?`, g: 10,
          sol: { datos: ['m = ' + D(m, 'kg'), 'h_{\\text{objeto}} = ' + D(H[pos], 'm') + '\\ (\\text{desde el piso})', 'h_{\\text{ref}} = ' + D(H[ref], 'm')], incog: 'E_p', principio: 'La altura se mide desde el nivel de referencia elegido. Si el objeto está por debajo, $h$ es negativa y $E_p$ también.', pasos: [['E_p = m\\,g\\,h,\\quad h = h_{\\text{objeto}} - h_{\\text{ref}}'], ['h = ' + D(H[pos], 'm') + ' - ' + D(H[ref], 'm') + ' = ' + D(H[pos] - H[ref], 'm')], ['E_p = ' + D(m, 'kg') + '\\cdot ' + D(10, 'm/s^2') + '\\cdot (' + D(H[pos] - H[ref], 'm') + ')']], res: 'E_p = ' + D(Ep, 'J'), verif: 'El valor depende de la referencia, pero las DIFERENCIAS de energía potencial no: eso es lo que importa en los problemas ✓' },
          conv: 'Convención: h positiva hacia arriba desde el nivel de referencia.', key: 'ref' + m + hm + hs + pos + ref });
      } },
      { d: 2, kind: 'concepto', tipo: 'Fuerzas conservativas y no conservativas', gen: CV([
        { q: 'Subes una caja de la planta baja al segundo piso: una vez por la escalera y otra vez en el ascensor. ¿En qué caso el trabajo del peso sobre la caja es mayor (en magnitud)?', ok: 'Es igual en los dos casos: solo depende de la diferencia de altura.', wr: ['Por la escalera, porque el camino es más largo.', 'En el ascensor, porque sube más rápido.', { t: 'En el ascensor, porque la caja pesa más mientras acelera.', mis: 'masa-peso' }], s: 'El peso es una fuerza conservativa: su trabajo es $-m\\,g\\,\\Delta h$ por cualquier camino.', k: 'escalera' },
        { q: 'Arrastras una caja por el piso del punto A al punto B: una vez en línea recta y otra por un camino curvo más largo. ¿Qué pasa con el trabajo del rozamiento?', ok: 'Es más negativo por el camino largo: depende del camino.', wr: ['Es igual por los dos caminos, porque A y B son los mismos.', 'Es cero en los dos casos, porque el piso es horizontal.', 'Es positivo por el camino largo.'], s: 'El rozamiento no es conservativo: actúa en contra en cada tramo, así que su trabajo ($-f\\,d$) crece con la longitud del camino.', k: 'camino' },
        { q: 'Lanzas una pelota hacia arriba y la atrapas a la misma altura (sin aire). ¿Cuánto trabajo total hizo el peso en el viaje de ida y vuelta?', ok: 'Cero: en la subida es negativo y en la bajada es positivo, del mismo tamaño.', wr: ['Negativo, porque el peso frenó la pelota.', 'Positivo, porque el peso siempre apunta hacia abajo.', { t: 'Cero, porque en el punto más alto no hay gravedad.', mis: 'a0-cima' }], s: 'En un camino cerrado, el trabajo de una fuerza conservativa es cero. Por eso la pelota vuelve con la misma rapidez.', k: 'cerrado' },
        { q: '¿Cuál de estas fuerzas NO es conservativa?', ok: 'El rozamiento entre una caja y el piso.', wr: ['El peso de un cuerpo.', 'La fuerza de un resorte ideal.', 'La atracción gravitatoria del Sol sobre la Tierra.'], s: 'El peso, la gravitación y el resorte ideal devuelven la energía (tienen energía potencial). El rozamiento la convierte en calor y no la devuelve.', k: 'cual' },
        { q: 'Una caja baja por una rampa y llega abajo. Luego otra caja igual baja la misma altura por una rampa más larga y menos inclinada. Comparado con la primera, el trabajo del PESO en la segunda es:', ok: 'Igual, porque bajó la misma altura.', wr: ['Mayor, porque la rampa es más larga.', 'Menor, porque la rampa es menos inclinada.', { t: 'Cero, porque el peso es vertical y la rampa no.', mis: 'componentes' }], s: 'En la rampa larga actúa una componente menor del peso, pero a lo largo de más distancia: el producto da siempre $m\\,g\\,h$.', k: 'rampas' }
      ]) },
      { d: 2, kind: 'grafica', tipo: 'Gráfica Ep–h', micro: 'pendiente-area', gen: R => {
        const m = R.pick([0.5, 1, 2, 4, 5, 8]), hm = R.pick([2, 4, 5, 8, 10]), Em = m * 10 * hm, ask = R.pick(['m', 'Ep']), h1 = R.pick([1.5, 2, 3]) * hm, Ep1 = m * 10 * h1;
        if (Em > 1000 || !Number.isInteger(Ep1)) return null;
        const pts = [[0, 0], [hm / 2, Em / 2], [hm, Em]];
        const base = ask === 'm' ? NUM(m, 'kg', [{ v: m * 10, mis: 'masa-peso' }, { v: Em, mis: 'graf-altura' }, { v: hm / Em, mis: 'despeje' }]) : NUM(Ep1, 'J', [{ v: Em, mis: 'graf-altura' }, { v: m * h1, mis: 'masa-peso' }, { v: Em * h1, mis: 'despeje' }]);
        return X(base, {
          q: ask === 'm' ? 'La gráfica muestra la energía potencial gravitatoria de un objeto según su altura sobre el piso. ¿Cuál es la masa del objeto?' : `La gráfica muestra la energía potencial gravitatoria de un objeto según su altura sobre el piso. ¿Cuál sería su energía potencial a ${U(h1, 'm')} de altura?`, g: 10,
          fig: { kind: 'graf', pts, xl: 'h (m)', yl: 'E_p (J)', pend: [0, hm], dx: 'Δh', dy: 'ΔE_p', tmax: hm },
          sol: { datos: ['\\text{de la gráfica: } E_p = ' + D(Em, 'J') + '\\text{ en } h = ' + D(hm, 'm')].concat(ask === 'Ep' ? ['h_1 = ' + D(h1, 'm')] : []), incog: ask === 'm' ? 'm' : 'E_p', principio: '$E_p = m\\,g\\,h$ es una recta que pasa por el origen: su PENDIENTE es $m\\,g$.', pasos: [['\\text{pendiente} = \\dfrac{\\Delta E_p}{\\Delta h} = m\\,g'], ['\\text{pendiente} = \\dfrac{' + D(Em, 'J') + '}{' + D(hm, 'm') + '} = ' + D(m * 10, 'N')], [ask === 'm' ? 'm = \\dfrac{' + D(m * 10, 'N') + '}{' + D(10, 'm/s^2') + '}' : 'E_p = ' + D(m * 10, 'N') + '\\cdot ' + D(h1, 'm')]], res: ask === 'm' ? 'm = ' + D(m, 'kg') : 'E_p = ' + D(Ep1, 'J'), verif: 'La pendiente de la recta es el peso (en N), no la masa ✓' },
          conv: 'Convención: h = 0 en el piso.', key: 'gep' + m + hm + ask + h1 });
      } },
      { d: 2, kind: 'problema', tipo: 'Trabajo del peso en una rampa', micro: 'trig', gen: R => {
        const th = R.pick([30, 37, 53]), Lr = R.pick([2, 4, 5, 10, 12]), m = R.pick([2, 5, 10, 20, 40]), s = SEN[th], c = COS[th] || 0.87, h = Lr * s, ask = R.pick(['sube', 'baja', 'dEp']);
        const ans = ask === 'baja' ? m * 10 * h : ask === 'sube' ? -m * 10 * h : m * 10 * h, sg = ask === 'sube' ? -1 : 1;
        if (!Number.isInteger(ans)) return null;
        return X(NUM(ans, 'J', [{ v: sg * m * 10 * Lr, mis: 'componentes' }, { v: sg * m * 10 * Lr * c, mis: 'cos-sen' }, { v: -ans, mis: 'signo' }, { v: sg * m * h, mis: 'masa-peso' }]), {
          q: ask === 'baja' ? `Una caja de ${U(m, 'kg')} baja deslizándose a lo largo de toda una rampa de ${U(Lr, 'm')} de largo, inclinada ${th}°. ¿Cuánto trabajo hace el peso sobre la caja?` : ask === 'sube' ? `Subes una caja de ${U(m, 'kg')} a lo largo de toda una rampa de ${U(Lr, 'm')} de largo, inclinada ${th}°. ¿Cuánto trabajo hace el PESO de la caja?` : `Subes una caja de ${U(m, 'kg')} a lo largo de toda una rampa de ${U(Lr, 'm')} de largo, inclinada ${th}°. ¿Cuánto aumenta su energía potencial gravitatoria?`, g: 10,
          fig: { kind: 'plano', ang: th, m: 'm', pos: 0.5, d: 'L = ' + L.t(Lr) + ' m', h: 'h' },
          sol: { datos: ['m = ' + D(m, 'kg'), 'L = ' + D(Lr, 'm'), '\\theta = ' + th + '^{\\circ}'], incog: ask === 'dEp' ? '\\Delta E_p' : 'W_{\\text{peso}}', principio: 'El peso es conservativo: su trabajo solo depende de la altura que se sube o se baja, $h = L\\sen\\theta$. ' + (ask === 'dEp' ? '$\\Delta E_p = m\\,g\\,h$.' : '$W_{\\text{peso}} = -\\Delta E_p$: positivo si baja, negativo si sube.'), pasos: [[ask === 'dEp' ? '\\Delta E_p = m\\,g\\,h' : 'W_{\\text{peso}} = ' + (sg < 0 ? '-' : '') + 'm\\,g\\,h', 'h = L\\sen\\theta'], ['h = ' + D(Lr, 'm') + '\\cdot ' + n(s) + ' = ' + D(h, 'm')], [(ask === 'dEp' ? '\\Delta E_p = ' : 'W = ') + (sg < 0 ? '-' : '') + D(m, 'kg') + '\\cdot ' + D(10, 'm/s^2') + '\\cdot ' + D(h, 'm')]], res: (ask === 'dEp' ? '\\Delta E_p = ' : 'W_{\\text{peso}} = ') + D(ans, 'J'), verif: 'Por una escalera o en vertical hasta la misma altura daría lo mismo: solo importa $h$ ✓' },
          conv: 'Convención: h positiva hacia arriba; el trabajo del peso es negativo cuando el cuerpo sube.', key: 'wr' + th + Lr + m + ask });
      } },
      { d: 3, kind: 'pasos', tipo: 'Resorte en equilibrio: energía almacenada', micro: 'kmh', gen: R => {
        const m = R.pick([0.5, 1, 2, 4, 5, 10]), k = R.pick([50, 100, 200, 250, 400, 500, 1000]), x = m * 10 / k, E = k * x * x / 2;
        if (x < 0.01 || x > 0.4 || !Number.isInteger(Math.round(x * 1e6) / 1e3) || !Number.isInteger(Math.round(E * 1e5) / 1e3)) return null;
        return X(NUM(E, 'J', [{ v: m * 10 * x, mis: 'mitad' }, { v: k * Math.pow(x * 100, 2) / 2, mis: 'unidad' }, { v: k * x / 2, mis: 'cuadrado' }, { v: m * 10 * x / 4 }]), {
          q: `Un bloque de ${U(m, 'kg')} se coloca con cuidado sobre un resorte vertical de constante $k = ${Ui(k, 'N/m')}$, y queda en reposo (en equilibrio). ¿Cuánta energía potencial elástica almacena el resorte en esa posición?`, g: 10,
          fig: { kind: 'dcl', m: 'm', fuerzas: [{ a: 90, l: 'F_e', m: 0.55 }, { a: 270, l: 'mg', m: 0.55 }] },
          sol: { datos: ['m = ' + D(m, 'kg'), 'k = ' + D(k, 'N/m')], incog: 'E_e', fig: { kind: 'dcl', m: 'm', fuerzas: [{ a: 90, l: 'F_e', m: 0.55 }, { a: 270, l: 'mg', m: 0.55 }] }, principio: 'Dos pasos: 1) equilibrio (primera ley) para hallar cuánto se comprime: $k\\,x = m\\,g$; 2) energía elástica con esa $x$.', pasos: [['k\\,x - m\\,g = 0', 'E_e = \\tfrac12\\,k\\,x^2'], ['x = \\dfrac{m\\,g}{k} = \\dfrac{' + D(m * 10, 'N') + '}{' + D(k, 'N/m') + '} = ' + D(x, 'm')], ['E_e = \\tfrac12\\cdot ' + D(k, 'N/m') + '\\cdot (' + D(x, 'm') + ')^2']], res: 'E_e = ' + D(E, 'J'), verif: 'Ojo: $m\\,g\\,x = ' + Ui(m * 10 * x, 'J') + '$ es el DOBLE. Al bajar el bloque lentamente, la mano se lleva la otra mitad ✓' },
          conv: 'Convención: x es la compresión medida desde el largo natural del resorte.', key: 'reseq' + m + k, chk: { eq: [k * x, m * 10] } });
      } }
    ]
  };
  // ---------- 3.4 Conservación de la energía mecánica ----------
  const BAR_CAIDA = { kind: 'barras', ini: { Ec: 0, Ep: 1 }, fin: { Ec: 1, Ep: 0 }, txt: { iniEc: '0', iniEp: 'mgh', finEc: '½mv²', finEp: '0' } };
  C.f34 = {
    pista: 'Sin rozamiento, la energía mecánica (cinética + potencial) es la misma en todos los puntos: Ec₁ + Ep₁ = Ec₂ + Ep₂. Con rozamiento, la energía mecánica disminuye en |W_f|.',
    objetivo: ['Plantear $E_{m,i} = E_{m,f}$ con un nivel de referencia', 'Hallar rapideces y alturas sin usar tiempos ni la forma del camino', 'Incluir el trabajo del rozamiento: $W_{nc} = \\Delta E_m$', 'Leer diagramas de barras de energía'],
    teoria: BOARD({
      idea: '<p>La energía no aparece ni desaparece: cambia de forma. Cuando una pelota cae, pierde energía potencial y gana la misma cantidad de energía cinética. Si no hay rozamiento, la suma se conserva, y eso permite hallar rapideces y alturas sin saber la forma del camino ni el tiempo.</p>',
      ley: '$$E_m = E_c + E_p + E_e \\qquad \\text{sin rozamiento: } E_{m,i} = E_{m,f}$$ $$\\tfrac12 m v_i^2 + m g h_i = \\tfrac12 m v_f^2 + m g h_f \\qquad \\text{con rozamiento: } W_{nc} = E_{m,f} - E_{m,i}$$ Caída desde el reposo: $v = \\sqrt{2gh}$, sin importar la masa ni la forma del tobogán.',
      si: '<p>Cuando preguntan rapideces o alturas y solo actúan el peso, resortes y fuerzas que no trabajan (normal, tensión de un péndulo). Método: 1) nivel de referencia; 2) energía en el punto inicial; 3) en el final; 4) iguala (y suma $W_{nc}$ si hay rozamiento).</p>',
      no: '<p>No sirve en los choques donde los cuerpos quedan pegados (allí se pierde energía: usa el momento lineal). Tampoco da tiempos. Si hay rozamiento, no iguales las energías sin el término $W_{nc}$ (que es negativo).</p>',
      unid: '<p>Todo en joules. La masa suele cancelarse: si no te la dan, probablemente no la necesitas. Rapidez en m/s y alturas en m.</p>'
    }),
    ej: [[0, 4], [3, 2], [6, 5]],
    errores: ['Sumar rapideces en lugar de energías: $v_f \\neq v_i + \\sqrt{2gh}$.', 'Usar el largo del péndulo o de la rampa como si fuera la altura.', 'Creer que el objeto más pesado llega más rápido.', 'Olvidar la energía cinética inicial cuando el cuerpo ya se movía.', 'Escribir el trabajo del rozamiento con signo positivo.', 'Usar la altura del rizo (2r) como altura mínima de partida.'],
    preguntas: [
      { d: 1, kind: 'problema', tipo: 'Caída y altura máxima con energía', micro: 'cuadrado', gen: R => {
        const [h, v] = R.pick([[0.2, 2], [0.45, 3], [0.8, 4], [1.25, 5], [1.8, 6], [3.2, 8], [5, 10], [7.2, 12], [20, 20], [45, 30]]), ask = R.pick(['v', 'v', 'h']);
        if (ask === 'v') {
          const agua = R.int(0, 1) === 1 && h > 1.8 && h <= 7.2, ctx = h <= 1.8 ? R.pick(['Una manzana se desprende de una rama', 'Un celular se resbala de una mesa alta', 'Una pelota se suelta desde una ventana']) : h <= 7.2 ? (agua ? 'Un clavadista se deja caer desde una plataforma' : 'Una maceta cae desde un balcón') : R.pick(['Una piedra se suelta desde lo alto de un edificio', 'Una tuerca cae desde lo alto de una grúa']);
          return X(NUM(v, 'm/s', [{ v: 20 * h, mis: 'cuadrado' }, { v: sq(10 * h), mis: 'mitad' }, { v: 10 * h, mis: 'cuadrado' }, { v: sq(2 * h / 10), mis: 'despeje' }]), {
            q: `${ctx} a ${U(h, 'm')} ${agua ? 'del agua' : 'del suelo'}, partiendo del reposo. Sin tener en cuenta el aire, ¿con qué rapidez llega ${agua ? 'al agua' : 'al suelo'}?`, g: 10, fig: BAR_CAIDA,
            sol: { datos: ['h = ' + D(h, 'm'), 'v_i = 0'], incog: 'v_f', principio: 'Conservación de la energía mecánica (sin aire): toda la energía potencial inicial se vuelve cinética. Nivel de referencia: el suelo.', pasos: [['m\\,g\\,h = \\tfrac12\\,m\\,v_f^2'], ['v_f = \\sqrt{2\\,g\\,h}'], ['v_f = \\sqrt{2\\cdot ' + D(10, 'm/s^2') + '\\cdot ' + D(h, 'm') + '} = \\sqrt{' + n(v * v) + '\\,\\mathrm{m^2/s^2}}']], res: 'v_f = ' + D(v, 'm/s'), verif: 'La masa se canceló: cualquier objeto llega igual (sin aire) ✓. Con cinemática, $v^2 = 2gh$ da lo mismo ✓' },
            conv: 'Convención: h = 0 en el suelo.', key: 'cae' + h + ctx.length, chk: { eq: [v * v, 20 * h] } });
        }
        const ctx = v <= 12 ? R.pick(['Lanzas una pelota verticalmente hacia arriba', 'Un malabarista lanza una bola hacia arriba']) : R.pick(['Un cohete de agua sale disparado verticalmente hacia arriba', 'Una flecha se dispara verticalmente hacia arriba']);
        return X(NUM(h, 'm', [{ v: v / 20, mis: 'cuadrado' }, { v: v * v / 10, mis: 'mitad' }, { v: v * v / 2, mis: 'energia' }]), {
          q: `${ctx} con una rapidez de ${U(v, 'm/s')}. Ignorando el aire, ¿qué altura máxima alcanza sobre el punto de lanzamiento?`, g: 10,
          fig: { kind: 'barras', ini: { Ec: 1, Ep: 0 }, fin: { Ec: 0, Ep: 1 }, txt: { iniEc: '½mv²', iniEp: '0', finEc: '0', finEp: 'mgh' } },
          sol: { datos: ['v_i = ' + D(v, 'm/s'), 'v_f = 0\\ (\\text{punto más alto})'], incog: 'h', principio: 'Conservación de la energía: toda la energía cinética del lanzamiento se vuelve potencial en el punto más alto, donde la rapidez es cero.', pasos: [['\\tfrac12\\,m\\,v_i^2 = m\\,g\\,h'], ['h = \\dfrac{v_i^2}{2\\,g}'], ['h = \\dfrac{(' + D(v, 'm/s') + ')^2}{2\\cdot ' + D(10, 'm/s^2') + '}']], res: 'h = ' + D(h, 'm'), verif: 'Con cinemática: $0 = v_i^2 - 2gh$ da lo mismo ✓' },
          conv: 'Convención: h = 0 en el punto de lanzamiento, positiva hacia arriba.', key: 'hmax' + v + ctx.length });
      } },
      { d: 2, kind: 'problema', tipo: 'Montaña rusa y toboganes', micro: 'energia', gen: R => {
        const v1 = R.pick([0, 0, 2, 4, 6]), v2 = R.pick([4, 6, 8, 10, 12, 14]);
        if (v2 <= v1) return null;
        const dh = (v2 * v2 - v1 * v1) / 20, down = v1 === 0 || R.int(0, 2) > 0, hLow = R.pick([1, 2, 3, 4, 5]);
        const vA = down ? v1 : v2, vB = down ? v2 : v1, hA = down ? hLow + dh : hLow, hB = down ? hLow : hLow + dh;
        if (!Number.isInteger(dh * 10) || (!down && v1 === 0)) return null;
        const ctx = R.pick(['Un carrito de montaña rusa', 'Un niño en un tobogán acuático', 'Una patinadora en una pista de skate']);
        const dis = down ? [{ v: sq(vA * vA + 20 * hA), mis: 'energia' }, { v: vA + sq(20 * dh), mis: 'cuadrado' }, { v: vA ? sq(20 * dh) : 20 * dh, mis: vA ? 'energia' : 'cuadrado' }, { v: sq(10 * dh + vA * vA), mis: 'mitad' }] : [{ v: sq(vA * vA + 20 * dh), mis: 'signo' }, { v: vA - sq(20 * dh), mis: 'cuadrado' }, { v: sq(Math.max(0, vA * vA - 20 * hB)), mis: 'energia' }, { v: sq(vA * vA - 10 * dh), mis: 'mitad' }];
        return X(NUM(vB, 'm/s', dis), {
          q: `${ctx} pasa por el punto A, a ${U(hA, 'm')} del suelo, ${vA ? `con una rapidez de ${U(vA, 'm/s')}` : 'partiendo del reposo'}. Sin rozamiento, ¿qué rapidez tiene en el punto B, a ${U(hB, 'm')} del suelo?`, g: 10,
          fig: { kind: 'barras', ini: { Ec: vA * vA / 2, Ep: 10 * hA }, fin: { Ec: vB * vB / 2, Ep: 10 * hB }, txt: { iniEc: vA ? '½mv_A²' : '0', iniEp: 'mgh_A', finEc: '?', finEp: 'mgh_B' } },
          sol: { datos: ['h_A = ' + D(hA, 'm'), 'v_A = ' + D(vA, 'm/s'), 'h_B = ' + D(hB, 'm')], incog: 'v_B', principio: 'Conservación de la energía mecánica entre A y B. La masa aparece en todos los términos y se cancela.', pasos: [['\\tfrac12\\,m\\,v_A^2 + m\\,g\\,h_A = \\tfrac12\\,m\\,v_B^2 + m\\,g\\,h_B'], ['v_B = \\sqrt{v_A^2 + 2\\,g\\,(h_A - h_B)}'], ['v_B = \\sqrt{' + n(vA * vA) + ' + 2\\cdot ' + n(10) + '\\cdot (' + n(hA) + ' - ' + n(hB) + ')}\\,\\mathrm{m/s} = \\sqrt{' + n(vB * vB) + '}\\,\\mathrm{m/s}']], res: 'v_B = ' + D(vB, 'm/s'), verif: (down ? 'B está más abajo que A: va más rápido ✓' : 'B está más arriba que A: va más lento ✓') + ' La forma de la pista no importa, solo las alturas ✓' },
          conv: 'Convención: alturas medidas desde el suelo.', key: 'mr' + hA + hB + vA + ctx.length, chk: { eq: [vA * vA + 20 * hA, vB * vB + 20 * hB] } });
      } },
      { d: 2, kind: 'problema', tipo: 'Resorte que lanza un bloque', micro: 'kmh', gen: R => {
        const m = R.pick([0.1, 0.25, 0.5, 1, 2]), w = R.pick([10, 20, 30, 40]), k = m * w * w, x = R.pick([5, 10, 15, 20]), xm = x / 100, v = w * xm;
        if (!Number.isInteger(k) || k < 20) return null;
        return X(NUM(v, 'm/s', [{ v: w * x, mis: 'unidad' }, { v: w * w * xm, mis: 'cuadrado' }, { v: k * xm / m, mis: 'cuadrado' }, { v: v / sq(2), mis: 'mitad' }]), {
          q: `Un bloque de ${U(m, 'kg')} se apoya contra un resorte horizontal de constante $k = ${Ui(k, 'N/m')}$, comprimido ${U(x, 'cm')}. Al soltarlo, el resorte empuja al bloque sobre una superficie sin rozamiento. ¿Con qué rapidez sale el bloque?`,
          fig: { kind: 'resorte', m: 'm', x: 'x = ' + L.t(x) + ' cm' },
          sol: { datos: ['m = ' + D(m, 'kg'), 'k = ' + D(k, 'N/m'), 'x = ' + D(x, 'cm') + ' = ' + D(xm, 'm')], incog: 'v', principio: 'Conservación de la energía: la energía elástica del resorte se convierte en energía cinética del bloque.', pasos: [['\\tfrac12\\,k\\,x^2 = \\tfrac12\\,m\\,v^2'], ['v = x\\,\\sqrt{\\dfrac{k}{m}}'], ['v = ' + D(xm, 'm') + '\\cdot \\sqrt{\\dfrac{' + D(k, 'N/m') + '}{' + D(m, 'kg') + '}} = ' + D(xm, 'm') + '\\cdot ' + n(w) + '\\,\\mathrm{s^{-1}}']], res: 'v = ' + D(v, 'm/s'), verif: 'Energía: $\\tfrac12\\cdot ' + n(k) + '\\cdot ' + n(xm) + '^2 = ' + n(k * xm * xm / 2) + '\\un{J}$ y $\\tfrac12\\cdot ' + n(m) + '\\cdot ' + n(v) + '^2 = ' + n(m * v * v / 2) + '\\un{J}$ ✓' },
          conv: 'Convención: x es la compresión inicial del resorte.', key: 'resv' + m + w + x, chk: { eq: [k * xm * xm, m * v * v] } });
      } },
      { d: 2, kind: 'problema', tipo: 'Péndulo', micro: 'trig', gen: R => {
        const th = R.pick([60, 37]), [Lp, v] = R.pick(th === 60 ? [[0.4, 2], [0.9, 3], [1.6, 4], [2.5, 5], [3.6, 6]] : [[1, 2], [2.25, 3], [4, 4], [6.25, 5]]), c = COS[th], h = Lp * (1 - c);
        const ctx = Lp < 1.6 ? 'Un péndulo' : Lp <= 3 ? R.pick(['Un péndulo', 'Un columpio con un niño']) : 'Una bola de demolición colgada de un cable';
        return X(NUM(v, 'm/s', [{ v: sq(20 * Lp), mis: 'h-r' }, { v: sq(20 * Lp * c), mis: 'trig-angulo' }, { v: 20 * h, mis: 'cuadrado' }, { v: sq(10 * h), mis: 'mitad' }]), {
          q: `${ctx}, de ${U(Lp, 'm')} de largo, se suelta desde el reposo cuando la cuerda forma ${th}° con la vertical. Ignorando el aire, ¿qué rapidez tiene al pasar por el punto más bajo?`, g: 10,
          fig: { kind: 'pendulo', ang: th },
          sol: { datos: ['L = ' + D(Lp, 'm'), '\\theta = ' + th + '^{\\circ}', 'v_i = 0'], incog: 'v', principio: 'Conservación de la energía. La tensión no trabaja (es perpendicular al movimiento). Primero la altura que baja: $h = L - L\\cos\\theta$.', pasos: [['h = L\\,(1 - \\cos\\theta)', 'm\\,g\\,h = \\tfrac12\\,m\\,v^2'], ['h = ' + D(Lp, 'm') + '\\cdot (1 - ' + n(c) + ') = ' + D(h, 'm'), 'v = \\sqrt{2\\,g\\,h}'], ['v = \\sqrt{2\\cdot ' + D(10, 'm/s^2') + '\\cdot ' + D(h, 'm') + '} = \\sqrt{' + n(v * v) + '\\,\\mathrm{m^2/s^2}}']], res: 'v = ' + D(v, 'm/s'), verif: 'La altura h es menor que el largo L: no uses L como altura ✓' },
          conv: 'Convención: h = 0 en el punto más bajo.', key: 'pend' + th + Lp + ctx.length, chk: { eq: [v * v, 20 * h] } });
      } },
      { d: 1, kind: 'concepto', tipo: 'Masa, forma del camino y energía', gen: CV([
        { q: 'Dos niños se lanzan desde la misma altura por dos toboganes sin rozamiento: uno recto y empinado, y otro curvo y más largo. ¿Quién llega abajo con más rapidez?', ok: 'Llegan con la misma rapidez, porque bajan la misma altura.', wr: ['El del tobogán recto, porque es más empinado.', 'El del tobogán curvo, porque recorre más camino.', { t: 'El más pesado, porque el peso lo empuja más.', mis: 'pesado-cae' }], s: 'Sin rozamiento, $v = \\sqrt{2gh}$ solo depende de la altura bajada. (El del tobogán recto puede llegar ANTES, pero con la misma rapidez.)', k: 'tobog' },
        { q: 'Desde lo alto de un edificio lanzas dos piedras iguales con la misma rapidez: una hacia arriba y otra hacia abajo. Ignorando el aire, ¿cuál llega al suelo con más rapidez?', ok: 'Llegan con la misma rapidez.', wr: ['La lanzada hacia abajo.', 'La lanzada hacia arriba, porque cae desde más alto.', { t: 'La lanzada hacia abajo, porque lleva la fuerza del lanzamiento.', mis: 'impetu' }], s: 'Las dos empiezan con la misma energía cinética y la misma potencial, así que llegan con la misma energía cinética. La dirección inicial no importa.', k: 'piedras' },
        { q: 'Una pelota se suelta desde una altura H (sin aire). Con h = 0 en el suelo, ¿qué pasa cuando está a la mitad de la altura?', ok: 'La mitad de su energía es cinética y la otra mitad es potencial.', wr: ['Toda su energía ya es cinética.', 'Su energía mecánica es la mitad de la inicial.', { t: 'Su rapidez es la mitad de la que tendrá al llegar al suelo.', mis: 'cuadrado' }], s: 'Perdió la mitad de su energía potencial, que se volvió cinética. Su rapidez es $1/\\sqrt{2} \\approx 0{,}71$ de la final (no la mitad), porque la energía depende de $v^2$.', k: 'mitad' },
        { q: 'Un trineo vacío y otro cargado (con el doble de masa) parten del reposo y bajan por la misma colina helada (sin rozamiento). ¿Cuál llega abajo con más rapidez?', ok: 'Llegan con la misma rapidez: la masa se cancela.', wr: [{ t: 'El cargado, porque pesa más.', mis: 'pesado-cae' }, 'El vacío, porque es más liviano.', 'El cargado, con el doble de rapidez.'], s: '$m\\,g\\,h = \\tfrac12\\,m\\,v^2$: la masa está en los dos lados y se cancela.', k: 'trineos' },
        { q: 'Un péndulo oscila sin rozamiento. ¿En qué punto es mayor su energía mecánica total?', ok: 'Es la misma en todos los puntos.', wr: ['En el punto más bajo, donde va más rápido.', 'En los extremos, donde está más alto.', 'A mitad de camino entre el extremo y el punto más bajo.'], s: 'Sin rozamiento la energía mecánica se conserva: en los extremos es toda potencial y abajo es toda cinética, pero la suma no cambia.', k: 'pendulo' }
      ]) },
      { d: 2, kind: 'grafica', tipo: 'Diagrama de barras de energía', micro: 'energia', gen: R => {
        const Eci = R.pick([0, 10, 20, 30, 40]), Epi = R.pick([40, 60, 80, 100]), Epf = R.pick([0, 20, 40]), W = R.pick([0, 0, 10, 20]), Ecf = Eci + Epi - Epf - W;
        if (Ecf <= 0 || Epf >= Epi + Eci) return null;
        const ctx = W ? 'una caja que se desliza por una rampa CON rozamiento' : 'una pelota que se mueve por una pista sin rozamiento';
        return X(NUM(Ecf, 'J', [{ v: Eci + Epi - Epf + W, mis: 'signo' }, { v: Eci + Epi, mis: 'energia' }, { v: Epi - Epf, mis: 'energia' }, { v: Eci + Epi - W, mis: 'energia' }]), {
          q: `El diagrama de barras muestra la energía de ${ctx}, en el estado inicial y en el final (en joules)${W ? '. La barra $W_f$ es la energía que el rozamiento convirtió en calor' : ''}. ¿Cuánta energía cinética tiene en el estado final?`,
          fig: { kind: 'barras', ini: W ? { Ec: Eci, Ep: Epi, W: 0 } : { Ec: Eci, Ep: Epi }, fin: W ? { Ec: 0, Ep: Epf, W } : { Ec: 0, Ep: Epf }, txt: { finEc: '?' } },
          sol: { datos: ['E_{c,i} = ' + D(Eci, 'J'), 'E_{p,i} = ' + D(Epi, 'J'), 'E_{p,f} = ' + D(Epf, 'J')].concat(W ? ['|W_f| = ' + D(W, 'J')] : []), incog: 'E_{c,f}', principio: W ? 'La energía total se conserva: lo que había al inicio es igual a lo que hay al final más lo que el rozamiento convirtió en calor.' : 'Sin rozamiento, la energía mecánica se conserva: la suma de las barras es igual al inicio y al final.', pasos: [['E_{c,i} + E_{p,i} = E_{c,f} + E_{p,f}' + (W ? ' + |W_f|' : '')], ['E_{c,f} = E_{c,i} + E_{p,i} - E_{p,f}' + (W ? ' - |W_f|' : '')], ['E_{c,f} = ' + n(Eci) + ' + ' + n(Epi) + ' - ' + n(Epf) + (W ? ' - ' + n(W) : '') + '\\ \\mathrm{J}']], res: 'E_{c,f} = ' + D(Ecf, 'J'), verif: 'Suma final: $' + n(Ecf) + ' + ' + n(Epf) + (W ? ' + ' + n(W) : '') + ' = ' + n(Eci + Epi) + '\\un{J}$, igual a la inicial ✓' },
          conv: 'Convención: energías en joules, $E_p = 0$ en el punto más bajo.', key: 'bar' + Eci + Epi + Epf + W });
      } },
      { d: 3, kind: 'pasos', tipo: 'Rozamiento y energía mecánica', micro: 'energia', gen: R => {
        const th = R.pick([30, 37]), Lr = R.pick([10, 20, 25]), m = R.pick([2, 5, 10, 20, 40]), h = Lr * SEN[th], v = R.pick([4, 6, 8, 10, 12]), ask = R.pick(['W', 'W', 'f']);
        if (v * v / 2 > 10 * h * 0.85) return null;
        const Wf = m * (v * v / 2 - 10 * h), f = -Wf / Lr;
        if (!Number.isInteger(Wf) || !Number.isInteger(f * 10)) return null;
        const ans = ask === 'W' ? Wf : f, un = ask === 'W' ? 'J' : 'N';
        const dis = ask === 'W' ? [{ v: -Wf, mis: 'signo' }, { v: m * v * v / 2, mis: 'energia' }, { v: -m * 10 * h, mis: 'energia' }, { v: -m * (v * v / 2 + 10 * h), mis: 'signo' }] : [{ v: -Wf / h, mis: 'h-r' }, { v: -Wf, mis: 'despeje' }, { v: m * 10 * SEN[th], mis: 'energia' }, { v: m * v * v / 2 / Lr, mis: 'energia' }];
        return X(NUM(ans, un, dis), {
          q: `Un trineo de ${U(m, 'kg')} parte del reposo en lo alto de una pendiente de nieve de ${U(Lr, 'm')} de largo, inclinada ${th}°, y llega abajo con una rapidez de ${U(v, 'm/s')}. ${ask === 'W' ? '¿Cuánto trabajo hizo el rozamiento sobre el trineo?' : '¿Cuánto vale la fuerza de rozamiento promedio que actuó sobre el trineo?'}`, g: 10,
          fig: { kind: 'plano', ang: th, m: 'm', pos: 0.75, d: 'L = ' + L.t(Lr) + ' m', h: 'h', fuerzas: [{ l: 'N', dir: 'N', m: 0.45 }, { l: 'mg', dir: 'mg', m: 0.6 }, { l: 'f', dir: 'arriba', m: 0.35 }] },
          sol: { datos: ['m = ' + D(m, 'kg'), 'L = ' + D(Lr, 'm'), '\\theta = ' + th + '^{\\circ}', 'v_i = 0', 'v_f = ' + D(v, 'm/s')], incog: ask === 'W' ? 'W_f' : 'f', principio: 'Con rozamiento, la energía mecánica NO se conserva: el trabajo del rozamiento (no conservativo) es igual al cambio de energía mecánica, y es negativo.', pasos: [['h = L\\sen\\theta', 'W_f = E_{m,f} - E_{m,i} = \\tfrac12\\,m\\,v_f^2 - m\\,g\\,h'].concat(ask === 'f' ? ['W_f = -f\\,L'] : []), ['h = ' + D(Lr, 'm') + '\\cdot ' + n(SEN[th]) + ' = ' + D(h, 'm')].concat(ask === 'f' ? ['f = -\\dfrac{W_f}{L}'] : []), ['W_f = \\tfrac12\\cdot ' + D(m, 'kg') + '\\cdot (' + D(v, 'm/s') + ')^2 - ' + D(m, 'kg') + '\\cdot ' + D(10, 'm/s^2') + '\\cdot ' + D(h, 'm') + ' = ' + D(m * v * v / 2, 'J') + ' - ' + D(m * 10 * h, 'J')].concat(ask === 'f' ? ['f = \\dfrac{' + D(-Wf, 'J') + '}{' + D(Lr, 'm') + '}'] : [])], res: ask === 'W' ? 'W_f = ' + D(Wf, 'J') : 'f = ' + D(f, 'N'), verif: 'Sin rozamiento llegaría con $\\sqrt{2gh} = ' + Ui(Math.round(sq(20 * h) * 10) / 10, 'm/s') + '$; llega más lento, así que el rozamiento quitó energía ✓' },
          conv: 'Convención: h = 0 al pie de la pendiente.', key: 'roz' + th + Lr + m + v + ask, chk: { eq: [m * 10 * h + Wf, m * v * v / 2] } });
      } },
      { d: 3, kind: 'pasos', tipo: 'Rizo', micro: 'energia', gen: R => {
        const r = R.pick([0.4, 0.5, 0.8, 1, 2, 2.5, 4, 5]), ask = R.pick(['hmin', 'vtop', 'vtop']);
        if (ask === 'hmin') {
          const h = 2.5 * r;
          return X(NUM(h, 'm', [{ v: 2 * r, mis: 'energia' }, { v: 3 * r, mis: 'energia' }, { v: r, mis: 'h-r' }, { v: 5 * r, mis: 'mitad' }], { noExtra: true }), {
            q: `Un carrito parte del reposo en una rampa sin rozamiento que termina en un rizo (un círculo vertical) de radio ${U(r, 'm')}. ¿Desde qué altura mínima debe partir para dar la vuelta completa sin despegarse de la pista?`, g: 10,
            fig: { kind: 'rizo' },
            sol: { datos: ['r = ' + D(r, 'm'), 'v_i = 0'], incog: 'h_{\\text{mín}}', principio: 'Dos ideas: 1) en lo alto del rizo, para no despegarse, el peso debe alcanzar como fuerza centrípeta: $v^2 \\geq g\\,r$; 2) conservación de la energía entre la partida y lo alto del rizo (altura $2r$).', pasos: [['m\\,g = m\\,\\dfrac{v_{\\text{arriba}}^2}{r}', 'm\\,g\\,h = m\\,g\\,(2r) + \\tfrac12\\,m\\,v_{\\text{arriba}}^2'], ['v_{\\text{arriba}}^2 = g\\,r \\;\\Rightarrow\\; g\\,h = 2g\\,r + \\tfrac12\\,g\\,r', 'h_{\\text{mín}} = 2{,}5\\,r'], ['h_{\\text{mín}} = 2{,}5\\cdot ' + D(r, 'm')]], res: 'h_{\\text{mín}} = ' + D(h, 'm'), verif: 'Es mayor que $2r$ (lo alto del rizo): el carrito necesita llegar arriba con algo de rapidez ✓' },
            conv: 'Convención: h = 0 en la parte más baja del rizo.', key: 'rizoh' + r });
        }
        const v = R.pick([2, 3, 4, 5, 6, 8, 10]), h = 2 * r + v * v / 20;
        if (v * v < 10 * r || h > 15 || !Number.isInteger(h * 100)) return null;
        return X(NUM(v, 'm/s', [{ v: sq(20 * h), mis: 'energia' }, { v: sq(20 * (h - r)), mis: 'h-r' }, { v: sq(10 * r), mis: 'energia' }, { v: sq(10 * (h - 2 * r)), mis: 'mitad' }]), {
          q: `Un carrito parte del reposo a ${U(h, 'm')} de altura en una rampa sin rozamiento que termina en un rizo de radio ${U(r, 'm')}. ¿Qué rapidez tiene en el punto más alto del rizo?`, g: 10,
          fig: { kind: 'rizo' },
          sol: { datos: ['h = ' + D(h, 'm'), 'r = ' + D(r, 'm'), 'v_i = 0'], incog: 'v_{\\text{arriba}}', principio: 'Conservación de la energía entre la partida y lo alto del rizo, que está a una altura $2r$ (el diámetro), no $r$.', pasos: [['m\\,g\\,h = m\\,g\\,(2r) + \\tfrac12\\,m\\,v^2'], ['v = \\sqrt{2\\,g\\,(h - 2r)}'], ['v = \\sqrt{2\\cdot ' + D(10, 'm/s^2') + '\\cdot (' + D(h, 'm') + ' - ' + D(2 * r, 'm') + ')} = \\sqrt{' + n(v * v) + '\\,\\mathrm{m^2/s^2}}']], res: 'v = ' + D(v, 'm/s'), verif: '$v^2 = ' + n(v * v) + ' \\geq g\\,r = ' + n(10 * r) + '$: el carrito no se despega ✓' },
          conv: 'Convención: h = 0 en la parte más baja del rizo.', key: 'rizov' + r + v, chk: { eq: [20 * h, 40 * r + v * v] } });
      } }
    ]
  };

  // ---------- 3.5 Fuentes de energía y transformaciones ----------
  C.f35 = {
    pista: 'La energía no se crea ni se destruye: se transforma. «Gastar» energía significa convertirla en formas menos aprovechables (sobre todo calor). Renovable = se repone naturalmente al ritmo en que la usamos.',
    objetivo: ['Distinguir fuentes renovables y no renovables (con ejemplos del Ecuador)', 'Describir cadenas de transformación de energía', 'Calcular eficiencias, pérdidas y la potencia de una central hidroeléctrica'],
    teoria: BOARD({
      idea: '<p>Toda la energía que usamos viene de alguna fuente: el Sol, el agua de los ríos, el viento, el calor de la Tierra, los combustibles fósiles. En cada máquina la energía cambia de forma, y siempre una parte termina como calor que ya no se aprovecha. Por eso ninguna máquina tiene eficiencia del 100 %.</p>',
      ley: '<b>Conservación:</b> energía que entra = energía útil + energía no aprovechada. $$\\eta = \\dfrac{E_{\\text{útil}}}{E_{\\text{entrada}}}\\cdot 100\\,\\% \\qquad P_{\\text{hidro}} = \\eta\\,\\dfrac{m}{t}\\,g\\,h$$ <b>Renovables:</b> hidráulica (Coca Codo Sinclair, Paute), solar, eólica (Villonaco, en Loja), geotérmica, biomasa. <b>No renovables:</b> petróleo y sus derivados (gasolina, diésel), gas natural, carbón, uranio.',
      si: '<p>Para analizar cualquier aparato: ¿qué energía entra?, ¿en qué se convierte?, ¿cuánta se aprovecha? En una central hidroeléctrica, la energía potencial del agua represada se convierte en cinética, luego en rotación de la turbina y al final en electricidad.</p>',
      no: '<p>No digas que la energía «se pierde» o «se gasta» como si desapareciera: se transforma en calor, sonido, etc. Que una fuente sea renovable no significa que no tenga impacto ambiental.</p>',
      unid: '<p>Energía en J (también kW·h en las planillas de luz: $1\\un{kW\\cdot h} = 3{,}6 \\times 10^{6}\\un{J}$). Potencia en W, kW o MW ($1\\un{MW} = 10^{6}\\un{W}$). 1 m³ de agua tiene una masa de 1000 kg.</p>'
    }),
    ej: [[2, 2], [3, 5], [6, 3]],
    errores: ['Decir que la energía desaparece al frenar.', 'Confundir eficiencia con potencia.', 'Olvidar que 1 m³ de agua son 1000 kg.', 'Creer que una máquina puede tener eficiencia del 100 % o más.', 'Clasificar el gas natural o el diésel como renovables.'],
    preguntas: [
      { d: 1, kind: 'concepto', tipo: 'Renovable o no renovable', gen: CV([
        { q: '¿Cuál de estas fuentes de energía es renovable?', ok: 'El agua del río Coca que mueve las turbinas de la central Coca Codo Sinclair.', wr: ['El diésel que queman las centrales térmicas.', 'El gas natural que se extrae del golfo de Guayaquil.', 'El petróleo que se extrae en la Amazonía.', 'El carbón mineral.'], s: 'El agua de los ríos se repone con el ciclo del agua (lluvia), que mueve la energía del Sol. Los combustibles fósiles tardaron millones de años en formarse.', k: 'renov' },
        { q: '¿Cuál de estas fuentes de energía NO es renovable?', ok: 'La gasolina, que se obtiene del petróleo.', wr: ['El viento que mueve los aerogeneradores del parque eólico Villonaco, en Loja.', 'La luz del Sol que captan los paneles solares en Galápagos.', 'El calor del interior de la Tierra (geotermia).', 'El bagazo de la caña de azúcar que se quema en los ingenios (biomasa).'], s: 'El petróleo y sus derivados se consumen mucho más rápido de lo que se forman: no son renovables.', k: 'norenov' },
        { q: 'Una fuente de energía se llama renovable cuando...', ok: 'se repone de forma natural al ritmo en que la usamos.', wr: ['no contamina nada.', 'es barata.', 'produce mucha energía en poco tiempo.'], s: 'Renovable se refiere a que la fuente no se agota. Incluso una fuente renovable puede tener impactos (por ejemplo, una represa cambia el río).', k: 'defin' },
        { q: 'En el Ecuador, la mayor parte de la electricidad se genera con...', ok: 'centrales hidroeléctricas (energía del agua de los ríos).', wr: ['paneles solares.', 'centrales nucleares.', 'aerogeneradores.'], s: 'El país genera la mayor parte de su electricidad en centrales hidroeléctricas como Coca Codo Sinclair, Paute y Sopladora. Por eso las sequías afectan al servicio eléctrico.', k: 'ecuador' }
      ]) },
      { d: 1, kind: 'concepto', tipo: 'Cadenas de transformación', gen: CV([
        { q: 'En una central hidroeléctrica, ¿cuál es la cadena de transformaciones correcta?', ok: 'Potencial del agua represada → cinética del agua → rotación de la turbina → eléctrica.', wr: ['Química del agua → térmica → eléctrica.', 'Eléctrica → cinética del agua → potencial del agua.', 'Térmica del agua → potencial → eléctrica.'], s: 'El agua baja (pierde energía potencial), gana rapidez, empuja la turbina y el generador convierte la rotación en electricidad.', k: 'hidro' },
        { q: 'En un auto a gasolina, ¿cuál es la cadena de transformaciones principal?', ok: 'Química del combustible → térmica (combustión) → cinética del auto.', wr: ['Térmica → química → cinética.', 'Cinética → química → térmica.', 'Eléctrica → química → potencial.'], s: 'La combustión libera energía química como calor; el motor convierte parte en movimiento. La mayor parte termina como calor (eficiencia baja, cerca del 25 %).', k: 'auto' },
        { q: 'Una casa en Galápagos tiene paneles solares y una batería para la noche. ¿Qué cadena ocurre hasta que se enciende un foco de noche?', ok: 'Luz del Sol → eléctrica → química (batería) → eléctrica → luz.', wr: ['Luz del Sol → química → térmica → luz.', 'Eléctrica → luz del Sol → química → luz.', 'Luz del Sol → luz, sin transformaciones.'], s: 'El panel convierte la luz en electricidad, la batería la guarda como energía química y de noche la devuelve como electricidad.', k: 'solar' },
        { q: 'Una ciclista sube una cuesta pedaleando. ¿Qué cadena describe mejor lo que pasa?', ok: 'Química (de los alimentos) → cinética → potencial gravitatoria, y parte en calor.', wr: ['Potencial → química → cinética.', 'Cinética → química, y nada de calor.', 'Térmica → potencial → química.'], s: 'Los músculos usan la energía química de los alimentos; una parte sube a la ciclista (potencial) y otra se va como calor (por eso suda).', k: 'bici' },
        { q: 'En una central térmica que quema diésel, ¿cuál es la cadena de transformaciones?', ok: 'Química (diésel) → térmica (vapor o gases calientes) → rotación de la turbina → eléctrica.', wr: ['Potencial del diésel → cinética → eléctrica.', 'Eléctrica → térmica → química.', 'Química → eléctrica, directamente y sin pérdidas.'], s: 'Quemar el combustible libera calor, que mueve la turbina. Una gran parte del calor no se aprovecha.', k: 'termica' }
      ]) },
      { d: 2, kind: 'problema', tipo: 'Energía que entra y energía útil', micro: 'despeje', gen: R => {
        const [dev, etas, util, un] = R.pick([['Un motor eléctrico', [60, 75, 80, 90], 'como trabajo mecánico', 'J'], ['Un foco LED', [25, 40, 50], 'como luz', 'J'], ['El motor de un auto a gasolina', [20, 25], 'como trabajo para mover el auto', 'kJ']]);
        const Eo = R.pick([120, 200, 240, 300, 400, 600, 900, 1200]), eta = R.pick(etas), Ei = Eo * 100 / eta, ask = R.pick(['Ei', 'perd']);
        if (!Number.isInteger(Ei)) return null;
        const ans = ask === 'Ei' ? Ei : Ei - Eo;
        const dis = ask === 'Ei' ? [{ v: Eo * eta / 100, mis: 'despeje' }, { v: Ei - Eo, mis: 'energia' }, { v: Eo + eta }] : [{ v: Eo, mis: 'energia' }, { v: Ei, mis: 'energia' }, { v: Eo * (100 - eta) / 100, mis: 'despeje' }];
        return X(NUM(ans, un, dis), {
          q: `${dev} tiene una eficiencia del ${eta} % y entrega ${U(Eo, un)} ${util}. ${ask === 'Ei' ? '¿Cuánta energía recibió?' : '¿Cuánta energía se transformó en formas no aprovechadas (sobre todo calor)?'}`,
          sol: { datos: ['E_{\\text{útil}} = ' + D(Eo, un), '\\eta = ' + eta + '\\,\\%'], incog: ask === 'Ei' ? 'E_{\\text{entrada}}' : 'E_{\\text{perdida}}', principio: 'Eficiencia = energía útil / energía que entra. Lo que no se aprovecha no desaparece: se transforma en calor.', pasos: [['\\eta = \\dfrac{E_{\\text{útil}}}{E_{\\text{entrada}}}'].concat(ask === 'perd' ? ['E_{\\text{perdida}} = E_{\\text{entrada}} - E_{\\text{útil}}'] : []), ['E_{\\text{entrada}} = \\dfrac{E_{\\text{útil}}}{\\eta} = \\dfrac{' + D(Eo, un) + '}{' + n(eta / 100) + '} = ' + D(Ei, un)], ask === 'perd' ? ['E_{\\text{perdida}} = ' + D(Ei, un) + ' - ' + D(Eo, un)] : ['E_{\\text{entrada}} = ' + D(Ei, un)]], res: (ask === 'Ei' ? 'E_{\\text{entrada}} = ' : 'E_{\\text{perdida}} = ') + D(ans, un), verif: 'La energía que entra es mayor que la útil, como debe ser ✓' },
          conv: 'Convención: energías positivas; la eficiencia en %.', key: 'eio' + dev.length + Eo + eta + ask });
      } },
      { d: 2, kind: 'problema', tipo: 'Potencia de una central hidroeléctrica', micro: 'sci', gen: R => {
        const Q = R.pick([2, 4, 5, 10, 20, 40]), h = R.pick([20, 40, 50, 80, 100, 200]), eta = R.pick([0.75, 0.8, 0.9]), P = Q * h * eta / 100;
        if (P < 1 || !Number.isInteger(P * 10)) return null;
        return X(NUM(P, 'MW', [{ v: Q * h / 100, mis: 'energia' }, { v: P * 1000, mis: 'prefijo' }, { v: Q * h * eta / 1000, mis: 'masa-peso' }, { v: P / eta / eta }]), {
          q: `Por las turbinas de una pequeña central hidroeléctrica pasan ${U(Q, 'm^3')} de agua cada segundo, que caen desde una altura de ${U(h, 'm')}. La central convierte en electricidad el ${n(eta * 100)} % de la energía potencial del agua. ¿Qué potencia eléctrica genera? (1 m³ de agua tiene una masa de 1000 kg.)`, g: 10,
          sol: { datos: ['\\dfrac{m}{t} = ' + n(Q) + '\\uf{m^3}{s}\\cdot 1000\\uf{kg}{m^3} = ' + n(Q * 1000, 0) + '\\uf{kg}{s}', 'h = ' + D(h, 'm'), '\\eta = ' + n(eta)], incog: 'P', principio: 'Cada segundo, el agua que cae pierde $\\frac{m}{t}\\,g\\,h$ joules de energía potencial; la central aprovecha la fracción η.', pasos: [['P = \\eta\\,\\dfrac{m}{t}\\,g\\,h'], ['P = ' + n(eta) + '\\cdot ' + n(Q * 1000, 0) + '\\uf{kg}{s}\\cdot ' + D(10, 'm/s^2') + '\\cdot ' + D(h, 'm')], ['P = ' + L.sci(P * 1e6, 2) + '\\un{W}']], res: 'P = ' + D(P, 'MW'), verif: 'Para comparar: Coca Codo Sinclair, la central más grande del país, tiene 1500 MW de potencia instalada ✓' },
          conv: 'Convención: h es la altura de caída del agua.', key: 'hidro' + Q + h + eta });
      } },
      { d: 2, kind: 'concepto', tipo: '¿Se gasta la energía?', gen: CV([
        { q: 'Un auto común frena hasta detenerse. ¿Qué pasó con su energía cinética?', ok: 'Se transformó, sobre todo en calor en los frenos y las llantas; la energía total se conserva.', wr: ['Desapareció.', 'Se convirtió en energía potencial del auto.', 'Se guardó en el motor para el siguiente arranque.'], s: 'El rozamiento de los frenos convierte la energía cinética en energía térmica: los discos se calientan.', k: 'freno' },
        { q: 'Una pelota rebota y cada vez sube menos. ¿Qué pasó con la energía que «perdió»?', ok: 'Se transformó en calor y sonido en cada choque; la energía total se conserva.', wr: ['Se destruyó en los choques con el piso.', 'Se convirtió en masa de la pelota.', { t: 'Se acabó la fuerza que le dio la mano al soltarla.', mis: 'impetu' }], s: 'En cada choque la pelota se deforma y se calienta un poco, y suena: esa energía ya no vuelve a ser mecánica.', k: 'rebote' },
        { q: 'Cuando alguien dice «ahorra energía, apaga la luz», en física quiere decir...', ok: 'evitar transformar energía eléctrica útil en formas menos aprovechables, como el calor.', wr: ['evitar que la energía se destruya.', 'guardar la energía en los cables para después.', 'impedir que se cree energía nueva.'], s: 'La energía no se destruye; lo que se pierde es su utilidad: después de usarla queda como calor disperso que ya no podemos aprovechar.', k: 'ahorro' },
        R => { const Ei = R.pick([400, 500, 800, 1000]), Eu = Ei * R.pick([0.6, 0.7, 0.75]); return { q: `Una licuadora recibe ${U(Ei, 'J')} de energía eléctrica y entrega ${U(Eu, 'J')} como trabajo sobre la mezcla. ¿Qué pasó con los otros ${U(Ei - Eu, 'J')}?`, ok: 'Se transformaron en calor y sonido del motor.', wr: ['Dejaron de existir.', 'Se quedaron guardados en el enchufe.', 'Se convirtieron en masa de la mezcla.'], s: 'Energía que entra = útil + pérdidas. Las pérdidas se reconocen porque el motor se calienta y hace ruido.', k: 'licu' + Ei + Eu }; }
      ]) },
      { d: 2, kind: 'grafica', tipo: 'Rebotes y energía disipada', micro: 'energia', gen: R => {
        const f = R.pick([0.5, 0.8]), h0 = R.pick(f === 0.5 ? [2, 4, 1.6, 3.2] : [1.25, 2.5, 5]), hs = [0, 1, 2, 3].map(i => Math.round(h0 * Math.pow(f, i) * 1000) / 1000), ask = R.pick(['pct', 'E', 'E']), m = R.pick([0.1, 0.2, 0.5]);
        const E1 = m * 10 * (hs[0] - hs[1]);
        if (!Number.isInteger(Math.round(E1 * 1000) / 10)) return null;
        const base = ask === 'pct' ? NUM((1 - f) * 100, '\\%', [{ v: f * 100, mis: 'energia' }, { v: (1 - f * f) * 100 }, { v: (hs[0] - hs[1]) * 100 }]) : NUM(E1, 'J', [{ v: m * 10 * hs[0], mis: 'energia' }, { v: m * 10 * hs[1], mis: 'energia' }, { v: m * (hs[0] - hs[1]), mis: 'masa-peso' }, { v: m * 10 * (hs[0] - hs[3]) }]);
        return X(base, {
          q: `Una pelota${ask === 'E' ? ` de ${U(m, 'kg')}` : ''} se suelta desde ${U(h0, 'm')} y rebota varias veces. La gráfica muestra la altura máxima que alcanza después de cada rebote (el rebote 0 es la altura inicial). ${ask === 'pct' ? '¿Qué porcentaje de su energía mecánica pierde en cada rebote?' : '¿Cuánta energía mecánica se transformó en calor y sonido en el primer rebote?'}`, g: ask === 'E' ? 10 : 0,
          fig: { kind: 'graf', pts: hs.map((h, i) => [i, h]), xl: 'rebote', yl: 'h (m)', tmax: 3, tstep: 1, puntos: 1 },
          sol: { datos: ['h_0 = ' + D(hs[0], 'm'), 'h_1 = ' + D(hs[1], 'm')].concat(ask === 'E' ? ['m = ' + D(m, 'kg')] : []), incog: ask === 'pct' ? '\\%\\ \\text{perdido}' : 'E_{\\text{perdida}}', principio: 'En lo más alto de cada rebote la rapidez es cero: toda la energía mecánica es potencial, $m\\,g\\,h$. Así, la energía es proporcional a la altura máxima.', pasos: ask === 'pct' ? [['\\dfrac{E_1}{E_0} = \\dfrac{m\\,g\\,h_1}{m\\,g\\,h_0} = \\dfrac{h_1}{h_0}'], ['\\dfrac{h_1}{h_0} = \\dfrac{' + D(hs[1], 'm') + '}{' + D(hs[0], 'm') + '} = ' + n(f)], ['\\text{pierde } 1 - ' + n(f) + ' = ' + n(1 - f)]] : [['E_{\\text{perdida}} = m\\,g\\,h_0 - m\\,g\\,h_1'], ['E_{\\text{perdida}} = m\\,g\\,(h_0 - h_1)'], ['E_{\\text{perdida}} = ' + D(m, 'kg') + '\\cdot ' + D(10, 'm/s^2') + '\\cdot (' + D(hs[0], 'm') + ' - ' + D(hs[1], 'm') + ')']], res: ask === 'pct' ? n((1 - f) * 100) + '\\,\\%' : 'E_{\\text{perdida}} = ' + D(E1, 'J'), verif: 'En cada rebote la altura se multiplica por ' + L.t(f) + ': ' + hs.map(h => L.t(h)).join(' → ') + ' m ✓' },
          conv: 'Convención: h = 0 en el piso; se ignora el aire.', key: 'reb' + f + h0 + ask + (ask === 'E' ? m : '') });
      } },
      { d: 3, kind: 'pasos', tipo: 'Bomba de agua: tiempo de llenado', micro: 'despeje', gen: R => {
        const V = R.pick([0.5, 1, 2]), m = V * 1000, h = R.pick([10, 15, 20, 30]), P = R.pick([500, 1000, 2000, 2500]), eta = R.pick([0.5, 0.8]), t = m * 10 * h / (eta * P);
        if (!Number.isInteger(t) || t > 1800 || t < 20) return null;
        return X(NUM(t, 's', [{ v: m * 10 * h / P, mis: 'energia' }, { v: eta * m * 10 * h / P, mis: 'despeje' }, { v: m * h / (eta * P), mis: 'masa-peso' }, { v: t * 60 }]), {
          q: `Una bomba eléctrica de ${U(P, 'W')} y eficiencia del ${n(eta * 100)} % sube agua desde una cisterna hasta un tanque en la terraza, ${U(h, 'm')} más arriba. ¿Cuánto tarda en subir ${U(V, 'm^3')} de agua? (1 m³ de agua tiene una masa de 1000 kg.)`, g: 10,
          sol: { datos: ['P_{\\text{entrada}} = ' + D(P, 'W'), '\\eta = ' + n(eta), 'h = ' + D(h, 'm'), 'm = ' + n(V) + '\\un{m^3}\\cdot 1000\\uf{kg}{m^3} = ' + D(m, 'kg')], incog: 't', principio: 'La energía útil es la potencial que gana el agua, $m\\,g\\,h$. La potencia útil es $\\eta\\,P$. Tiempo = energía útil / potencia útil.', pasos: [['E_{\\text{útil}} = m\\,g\\,h', 'P_{\\text{útil}} = \\eta\\,P', 't = \\dfrac{E_{\\text{útil}}}{P_{\\text{útil}}}'], ['E_{\\text{útil}} = ' + D(m, 'kg') + '\\cdot ' + D(10, 'm/s^2') + '\\cdot ' + D(h, 'm') + ' = ' + D(m * 10 * h, 'J'), 'P_{\\text{útil}} = ' + n(eta) + '\\cdot ' + D(P, 'W') + ' = ' + D(eta * P, 'W')], ['t = \\dfrac{' + D(m * 10 * h, 'J') + '}{' + D(eta * P, 'W') + '}']], res: 't = ' + D(t, 's') + (t >= 120 ? '\\approx ' + n(Math.round(t / 6) / 10) + '\\un{min}' : ''), verif: 'Con una bomba perfecta (η = 1) tardaría menos: ' + L.t(m * 10 * h / P) + ' s ✓' },
          conv: 'Convención: h positiva hacia arriba.', key: 'bomba' + V + h + P + eta, chk: { t, eq: [eta * P * t, m * 10 * h] } });
      } }
    ]
  };
  // =====================================================================================
  // NIVEL 2 · Problemas combinados tipo examen
  // =====================================================================================
  const EJ_BALISTICO = {
    q: 'Una bala de $0{,}020\\un{kg}$ que va a $300\\un{m/s}$ se incrusta en un bloque de madera de $1{,}98\\un{kg}$ que cuelga en reposo de unas cuerdas (péndulo balístico). ¿Qué altura sube el bloque con la bala?', g: 10, conv: 'Convención: positivo en el sentido de la bala; h = 0 en la posición inicial del bloque.',
    fig: { kind: 'choque', antes: [{ m: '0,02 kg', v: 6, l: 'v_1', w: 0.2 }, { m: '1,98 kg', v: 0, w: 3, cuelga: true }], despues: [{ m: '2,00 kg', v: '?', l: 'V', w: 3, cuelga: true }] },
    sol: { datos: ['m_1 = 0{,}020\\un{kg}', 'v_1 = 300\\uf{m}{s}', 'm_2 = 1{,}98\\un{kg}', 'g = 10\\uf{m}{s^2}'], incog: 'h', principio: 'Dos etapas con principios distintos. 1) El choque (instantáneo, los cuerpos quedan unidos): se conserva el momento lineal, NO la energía cinética. 2) La subida: se conserva la energía mecánica.', pasos: [['m_1\\,v_1 = (m_1 + m_2)\\,V', '\\tfrac12\\,(m_1 + m_2)\\,V^2 = (m_1 + m_2)\\,g\\,h'], ['V = \\dfrac{m_1\\,v_1}{m_1 + m_2}', 'h = \\dfrac{V^2}{2\\,g}'], ['V = \\dfrac{0{,}020\\un{kg}\\cdot 300\\uf{m}{s}}{2{,}00\\un{kg}} = 3{,}0\\uf{m}{s}', 'h = \\dfrac{(3{,}0\\uf{m}{s})^2}{2\\cdot 10\\uf{m}{s^2}}']], res: 'h = 0{,}45\\un{m}', verif: 'Energía cinética de la bala: 900 J; después del choque: 9 J. Casi toda se volvió calor y deformación: por eso NO se puede usar energía en el choque ✓' }
  };
  const PLR = [[37, 0.25], [37, 0.5], [53, 0.5]];
  C.f40 = {
    pista: 'Divide el problema en etapas y elige el principio de cada una: choques → momento lineal; subir o bajar sin rozamiento → energía; con rozamiento → W_nc = ΔEm o segunda ley; tiempos → cinemática; fuerzas en un instante (lo alto de un rizo) → segunda ley.',
    objetivo: ['Dividir un problema largo en etapas', 'Elegir el principio correcto en cada etapa', 'Resolver en el tiempo del examen (unos 2 minutos por pregunta) sin calculadora'],
    teoria: BOARD({
      idea: '<p>Las preguntas difíciles del examen mezclan dos o tres temas. El truco no es una fórmula nueva: es separar el problema en etapas y usar en cada una el principio que corresponde. La respuesta de una etapa es el dato de la siguiente.</p>',
      ley: '<b>Qué usar en cada etapa:</b> <ul><li>Choque o explosión (instante corto): $\\sum \\vec{p}_i = \\sum \\vec{p}_f$.</li><li>Cambio de altura o resorte, sin rozamiento: $E_{m,i} = E_{m,f}$.</li><li>Con rozamiento: $W_{nc} = \\Delta E_m$, o $\\sum F = m\\,a$ y MRUV.</li><li>Pregunta por un TIEMPO: cinemática (MRUV o caída libre).</li><li>Fuerza en un punto de una curva: $\\sum F_c = m\\,v^2/r$.</li></ul>',
      si: '<p>Método para el examen: 1) dibuja y marca las etapas (A → B → C); 2) escribe qué se conserva en cada una; 3) resuelve con letras; 4) reemplaza al final; 5) revisa unidades y que el resultado sea razonable. Si la respuesta de una etapa sale rara, revisa antes de seguir.</p>',
      no: '<p>No uses conservación de la energía DENTRO de un choque inelástico. No uses el momento lineal cuando actúan fuerzas externas grandes durante mucho tiempo (rozamiento a lo largo de metros). No mezcles alturas medidas desde puntos distintos.</p>',
      unid: '<p>Sin calculadora: busca números que se simplifiquen (sen 37° = 0,6; cos 37° = 0,8; g = 10 m/s²). Convierte km/h, g y cm al SI antes de empezar.</p>'
    }),
    ej: [{ static: EJ_BALISTICO }, [0, 4], [1, 7]],
    errores: ['Usar conservación de la energía en un choque donde los cuerpos quedan unidos.', 'Usar la rapidez de antes del choque en la etapa siguiente.', 'Olvidar el peso en lo alto del rizo ($N + mg = mv^2/r$).', 'Cambiar el signo del rozamiento cuando el cuerpo sube por un plano.', 'Usar una sola fórmula para todo el problema.'],
    preguntas: [
      { d: 3, kind: 'pasos', tipo: 'Plano inclinado con rozamiento', micro: 'dcl', gen: R => {
        const [th, mu] = R.pick(PLR), s = SEN[th], c = COS[th], a = L.round(10 * (s - mu * c), 3), v = R.pick([2, 4, 5, 6, 8]), Lr = v * v / (2 * a), m = R.pick([2, 4, 5, 10]), h = Lr * s;
        if (!Number.isInteger(Lr * 10) || Lr > 10 || Lr < 1) return null;
        return X(NUM(v, 'm/s', [{ v: sq(2 * 10 * s * Lr), mis: 'energia' }, { v: sq(2 * 10 * Lr), mis: 'h-r' }, { v: sq(Math.max(0, 2 * 10 * (s - mu) * Lr)), mis: 'normal-mg' }, { v: v * v, mis: 'cuadrado' }]), {
          q: `Un bloque de ${U(m, 'kg')} se suelta desde el reposo en lo alto de un plano inclinado ${th}°, de ${U(Lr, 'm')} de largo. El coeficiente de rozamiento cinético es $\\mu_k = ${n(mu)}$. ¿Con qué rapidez llega abajo?`, g: 10,
          fig: { kind: 'plano', ang: th, m: 'm', pos: 0.75, d: 'L = ' + L.t(Lr) + ' m', fuerzas: [{ l: 'N', dir: 'N', m: 0.45 }, { l: 'mg', dir: 'mg', m: 0.65 }, { l: 'f', dir: 'arriba', m: 0.35 }] },
          sol: { datos: ['m = ' + D(m, 'kg'), '\\theta = ' + th + '^{\\circ}', 'L = ' + D(Lr, 'm'), '\\mu_k = ' + n(mu), 'v_i = 0'], incog: 'v_f', fig: { kind: 'plano', ang: th, m: 'm', ejes: 1, fuerzas: [{ l: 'N', dir: 'N', m: 0.45 }, { l: 'mg', dir: 'mg', m: 0.65 }, { l: 'f', dir: 'arriba', m: 0.35 }] }, principio: 'Etapa única con dos caminos: segunda ley a lo largo del plano (con $N = m\\,g\\cos\\theta$) y luego MRUV. Se verifica con energía.', pasos: [['\\textstyle\\sum F_y = N - m\\,g\\cos\\theta = 0', '\\textstyle\\sum F_x = m\\,g\\sen\\theta - \\mu_k\\,N = m\\,a', 'v_f^2 = 2\\,a\\,L'], ['a = g\\,(\\sen\\theta - \\mu_k\\cos\\theta)', 'v_f = \\sqrt{2\\,a\\,L}'], ['a = ' + D(10, 'm/s^2') + '\\cdot (' + n(s) + ' - ' + n(mu) + '\\cdot ' + n(c) + ') = ' + D(a, 'm/s^2'), 'v_f = \\sqrt{2\\cdot ' + D(a, 'm/s^2') + '\\cdot ' + D(Lr, 'm') + '}']], res: 'v_f = ' + D(v, 'm/s'), verif: 'Con energía: $m\\,g\\,h - \\mu_k\\,m\\,g\\cos\\theta\\,L = \\tfrac12\\,m\\,v^2$, con $h = ' + Ui(h, 'm') + '$: $' + n(10 * h) + ' - ' + n(mu * 10 * c * Lr) + ' = ' + n(v * v / 2) + '$ (por kg) ✓' },
          conv: 'Convención: x positivo hacia abajo a lo largo del plano.', key: 'plr' + th + mu + v + m, chk: { mu, eq: [v * v, 2 * 10 * h - 2 * mu * 10 * c * Lr] } });
      } },
      { d: 3, kind: 'pasos', tipo: 'Rampa y caída desde una mesa', micro: 'energia', gen: R => {
        const [h1, v] = R.pick([[0.2, 2], [0.45, 3], [0.8, 4], [1.25, 5], [1.8, 6]]), [H, t] = R.pick([[0.2, 0.2], [0.45, 0.3], [0.8, 0.4], [1.25, 0.5], [1.8, 0.6]]), x = v * t;
        return X(NUM(x, 'm', [{ v: 20 * h1 * t, mis: 'cuadrado' }, { v: v * 2 * H / 10, mis: 'cuadrado' }, { v: v * sq(H / 10), mis: 'mitad' }, { v: v * sq(2 * (H + h1) / 10), mis: 'indep-mov' }]), {
          q: `Una canica parte del reposo y baja por una rampa sin rozamiento desde una altura de ${U(h1, 'm')} sobre la mesa. Al final de la rampa sale horizontalmente por el borde de la mesa, que tiene ${U(H, 'm')} de alto. Ignorando el aire, ¿a qué distancia horizontal del borde cae al suelo?`, g: 10,
          fig: { kind: 'mesaProy', vl: 'v' },
          sol: { datos: ['h_1 = ' + D(h1, 'm'), 'H = ' + D(H, 'm'), 'v_i = 0'], incog: 'x', principio: 'Etapa 1 (rampa): conservación de la energía para la rapidez de salida. Etapa 2 (vuelo): lanzamiento horizontal; el tiempo de caída solo depende de la altura de la mesa.', pasos: [['m\\,g\\,h_1 = \\tfrac12\\,m\\,v^2', 'H = \\tfrac12\\,g\\,t^2', 'x = v\\,t'], ['v = \\sqrt{2\\,g\\,h_1} = \\sqrt{2\\cdot ' + n(10) + '\\cdot ' + n(h1) + '} = ' + D(v, 'm/s'), 't = \\sqrt{\\dfrac{2H}{g}} = \\sqrt{\\dfrac{2\\cdot ' + n(H) + '}{' + n(10) + '}} = ' + D(t, 's')], ['x = ' + D(v, 'm/s') + '\\cdot ' + D(t, 's')]], res: 'x = ' + D(x, 'm'), verif: 'Con letras: $x = 2\\sqrt{h_1\\,H} = 2\\sqrt{' + n(h1) + '\\cdot ' + n(H) + '} = ' + n(x) + '$ ✓ (no depende de g ni de la masa)' },
          conv: 'Convención: x positivo hacia adelante; y positivo hacia arriba.', key: 'mesa' + h1 + H, chk: { t, eq: [x * x, 4 * h1 * H] } });
      } },
      { d: 3, kind: 'pasos', tipo: 'Péndulo balístico', micro: 'energia', gen: R => {
        const m1 = R.pick([0.01, 0.02, 0.05]), v1 = R.pick([200, 250, 300, 400, 500]), M = R.pick([1, 2, 2.5, 4, 5]), m2 = Math.round((M - m1) * 1000) / 1000, V = m1 * v1 / M, h = V * V / 20, ask = R.pick(['h', 'h', 'V']);
        if (!Number.isInteger(Math.round(V * 1000) / 100) || V > 8 || V < 1 || !Number.isInteger(Math.round(h * 1e5) / 100)) return null;
        const dis = ask === 'h' ? [{ v: m1 * v1 * v1 / (2 * M * 10), mis: 'energia' }, { v: V / 20, mis: 'cuadrado' }, { v: V * V / 10, mis: 'mitad' }, { v: Math.pow(m1 * v1, 2) / 20, mis: 'masa-total' }] : [{ v: v1 * sq(m1 / M), mis: 'energia' }, { v: m1 * v1, mis: 'masa-total' }, { v: v1 / M, mis: 'despeje' }, { v: V * V, mis: 'cuadrado' }];
        return X(ask === 'h' ? NUM(h, 'm', dis) : NUM(V, 'm/s', dis), {
          q: `Una bala de ${U(m1 * 1000, 'g')} que va a ${U(v1, 'm/s')} se incrusta en un bloque de madera de ${U(m2, 'kg')} que cuelga en reposo de unas cuerdas (péndulo balístico). ${ask === 'h' ? '¿Qué altura sube el bloque con la bala?' : '¿Con qué rapidez empieza a moverse el bloque con la bala justo después del choque?'}`, g: 10,
          fig: { kind: 'choque', antes: [{ m: L.t(m1 * 1000) + ' g', v: 6, l: 'v_1', w: 0.2 }, { m: L.t(m2) + ' kg', v: 0, w: 3, cuelga: true }], despues: [{ m: L.t(M) + ' kg', v: '?', l: 'V', w: 3, cuelga: true }] },
          sol: { datos: ['m_1 = ' + D(m1 * 1000, 'g') + ' = ' + D(m1, 'kg'), 'v_1 = ' + D(v1, 'm/s'), 'm_2 = ' + D(m2, 'kg')], incog: ask === 'h' ? 'h' : 'V', principio: 'Etapa 1 (choque, quedan unidos): se conserva el momento lineal, NO la energía cinética.' + (ask === 'h' ? ' Etapa 2 (subida): se conserva la energía mecánica.' : ''), pasos: [['m_1\\,v_1 = (m_1 + m_2)\\,V'].concat(ask === 'h' ? ['\\tfrac12\\,(m_1 + m_2)\\,V^2 = (m_1 + m_2)\\,g\\,h'] : []), ['V = \\dfrac{m_1\\,v_1}{m_1 + m_2}'].concat(ask === 'h' ? ['h = \\dfrac{V^2}{2\\,g}'] : []), ['V = \\dfrac{' + D(m1, 'kg') + '\\cdot ' + D(v1, 'm/s') + '}{' + D(M, 'kg') + '} = ' + D(V, 'm/s')].concat(ask === 'h' ? ['h = \\dfrac{(' + D(V, 'm/s') + ')^2}{2\\cdot ' + D(10, 'm/s^2') + '}'] : [])], res: ask === 'h' ? 'h = ' + D(h, 'm') : 'V = ' + D(V, 'm/s'), verif: 'Energía cinética antes: ' + L.t(m1 * v1 * v1 / 2) + ' J; después: ' + L.t(Math.round(M * V * V / 2 * 100) / 100) + ' J. Casi toda se vuelve calor y deformación ✓' },
          conv: 'Convención: positivo en el sentido de la bala.', key: 'bal' + m1 + v1 + M + ask, chk: { eq: [m1 * v1, M * V] } });
      } },
      { d: 3, kind: 'pasos', tipo: 'Rizo y fuerza normal en lo alto', micro: 'dcl', gen: R => {
        const k = R.pick([2.75, 3.5, 4, 5]), r = R.pick([0.5, 1, 2, 4]), m = R.pick([0.2, 0.5, 1, 2, 5]), h = k * r, v2 = 20 * r * (k - 2), N = m * 10 * (2 * k - 5);
        if (!Number.isInteger(N * 10)) return null;
        return X(NUM(N, 'N', [{ v: m * v2 / r, mis: 'dcl' }, { v: m * v2 / r + m * 10, mis: 'signo' }, { v: m * 10, mis: 'normal-mg' }, { v: m * 10 * (k - 2) }]), {
          q: `Un carrito de ${U(m, 'kg')} parte del reposo a ${U(h, 'm')} de altura en una pista sin rozamiento que termina en un rizo de radio ${U(r, 'm')}. ¿Con qué fuerza empuja la pista al carrito en el punto más alto del rizo?`, g: 10,
          fig: { kind: 'rizo' },
          sol: { datos: ['m = ' + D(m, 'kg'), 'h = ' + D(h, 'm'), 'r = ' + D(r, 'm')], incog: 'N', principio: 'Etapa 1: energía entre la partida y lo alto del rizo (altura 2r) para hallar $v^2$. Etapa 2: segunda ley en lo alto: el peso y la normal apuntan los DOS hacia abajo (hacia el centro).', pasos: [['m\\,g\\,h = m\\,g\\,(2r) + \\tfrac12\\,m\\,v^2', 'N + m\\,g = m\\,\\dfrac{v^2}{r}'], ['v^2 = 2\\,g\\,(h - 2r) = 2\\cdot ' + n(10) + '\\cdot (' + n(h) + ' - ' + n(2 * r) + ') = ' + n(v2) + '\\,\\mathrm{m^2/s^2}', 'N = m\\,\\dfrac{v^2}{r} - m\\,g'], ['N = ' + D(m, 'kg') + '\\cdot \\dfrac{' + n(v2) + '\\,\\mathrm{m^2/s^2}}{' + D(r, 'm') + '} - ' + D(m * 10, 'N') + ' = ' + D(m * v2 / r, 'N') + ' - ' + D(m * 10, 'N')]], res: 'N = ' + D(N, 'N') + '\\ \\text{hacia abajo}', verif: 'N sale positiva: el carrito sigue apoyado en la pista ✓. (Con $h = 2{,}5\\,r$ daría N = 0.)' },
          conv: 'Convención: en lo alto del rizo, positivo hacia el centro (hacia abajo).', key: 'rizon' + k + r + m, chk: { eq: [N + m * 10, m * v2 / r] } });
      } },
      { d: 3, kind: 'pasos', tipo: 'Choque y luego rozamiento', micro: 'kmh', gen: R => {
        const [m1, m2] = R.pick([[1000, 1000], [800, 1200], [1200, 800], [600, 1200], [1200, 600], [1500, 500], [500, 1500], [1000, 1500], [1500, 1000], [800, 800], [2000, 1000], [1000, 2000], [900, 600], [1200, 1200]]), vk = R.pick([36, 54, 72, 90, 108]), v1 = L.round(vk / 3.6, 3), mu = R.pick([0.4, 0.5, 0.8]), V = m1 * v1 / (m1 + m2), d = V * V / (20 * mu);
        if (!Number.isInteger(V * 2) || !Number.isInteger(Math.round(d * 1000) / 10) || d < 1) return null;
        return X(NUM(d, 'm', [{ v: v1 * v1 / (20 * mu), mis: 'energia' }, { v: V / (20 * mu), mis: 'cuadrado' }, { v: V * V / (10 * mu), mis: 'mitad' }, { v: Math.pow(m1 * vk / (m1 + m2), 2) / (20 * mu), mis: 'kmh' }]), {
          q: `Un auto de ${U(m1, 'kg')} que va a ${U(vk, 'km/h')} choca por detrás con otro de ${U(m2, 'kg')} que está detenido en un semáforo, y quedan enganchados. Si las llantas de los dos patinan sobre el asfalto con $\\mu_k = ${n(mu)}$, ¿qué distancia se deslizan juntos hasta detenerse?`, g: 10,
          fig: { kind: 'choque', antes: [{ m: L.t(m1) + ' kg', v: 5, l: 'v_1', w: m1 / 500 }, { m: L.t(m2) + ' kg', v: 0, w: m2 / 500 }], despues: [{ m: L.t(m1 + m2) + ' kg', v: '?', l: 'V', w: (m1 + m2) / 700 }] },
          sol: { datos: ['m_1 = ' + D(m1, 'kg'), 'v_1 = ' + D(vk, 'km/h') + ' = ' + D(v1, 'm/s'), 'm_2 = ' + D(m2, 'kg'), '\\mu_k = ' + n(mu)], incog: 'd', principio: 'Etapa 1 (choque instantáneo, quedan unidos): conservación del momento lineal. Etapa 2 (deslizamiento): el rozamiento quita toda la energía cinética (teorema trabajo–energía).', pasos: [['m_1\\,v_1 = (m_1 + m_2)\\,V', '-\\mu_k\\,(m_1 + m_2)\\,g\\,d = 0 - \\tfrac12\\,(m_1 + m_2)\\,V^2'], ['V = \\dfrac{m_1\\,v_1}{m_1 + m_2} = \\dfrac{' + D(m1, 'kg') + '\\cdot ' + D(v1, 'm/s') + '}{' + D(m1 + m2, 'kg') + '} = ' + D(V, 'm/s'), 'd = \\dfrac{V^2}{2\\,\\mu_k\\,g}'], ['d = \\dfrac{(' + D(V, 'm/s') + ')^2}{2\\cdot ' + n(mu) + '\\cdot ' + D(10, 'm/s^2') + '}']], res: 'd = ' + D(d, 'm'), verif: 'Usar la rapidez de ANTES del choque daría ' + L.t(Math.round(v1 * v1 / (20 * mu) * 10) / 10) + ' m: demasiado ✓' },
          conv: 'Convención: positivo en el sentido del auto que choca.', key: 'chr' + m1 + m2 + vk + mu, chk: { mu, eq: [(m1 + m2) * V, m1 * v1] } });
      } },
      { d: 3, kind: 'pasos', tipo: 'Resorte y altura en una rampa', micro: 'kmh', gen: R => {
        const k = R.pick([200, 400, 500, 800, 1000, 2000]), x = R.pick([5, 10, 20]), xm = x / 100, m = R.pick([0.1, 0.2, 0.25, 0.5, 1]), h = k * xm * xm / (2 * m * 10), ask = R.pick(['h', 'h', 'x']);
        if (h > 8 || h < 0.1 || !Number.isInteger(Math.round(h * 1000) / 10)) return null;
        const base = ask === 'h' ? NUM(h, 'm', [{ v: k * x * x / (20 * m), mis: 'unidad' }, { v: k * xm / (20 * m), mis: 'cuadrado' }, { v: k * xm * xm / (10 * m), mis: 'mitad' }, { v: k * xm * xm / (2 * m), mis: 'energia' }]) : NUM(x, 'cm', [{ v: sq(20 * m * h / k) * 1000, mis: 'prefijo' }, { v: 2 * m * 10 * h / k * 100, mis: 'cuadrado' }, { v: sq(10 * m * h / k) * 100, mis: 'mitad' }, { v: x * x }]);
        return X(base, {
          q: ask === 'h' ? `Un resorte de constante $k = ${Ui(k, 'N/m')}$, comprimido ${U(x, 'cm')}, lanza un bloque de ${U(m, 'kg')} por una superficie horizontal que luego sube por una rampa. Todo es sin rozamiento. ¿Qué altura máxima alcanza el bloque en la rampa?` : `Se quiere que un resorte de constante $k = ${Ui(k, 'N/m')}$ lance un bloque de ${U(m, 'kg')} de modo que suba por una rampa sin rozamiento hasta ${U(h, 'm')} de altura. ¿Cuánto hay que comprimir el resorte?`, g: 10,
          fig: { kind: 'resorte', m: 'm', x: ask === 'h' ? 'x = ' + L.t(x) + ' cm' : 'x = ?' },
          sol: { datos: ['k = ' + D(k, 'N/m'), 'm = ' + D(m, 'kg'), ask === 'h' ? 'x = ' + D(x, 'cm') + ' = ' + D(xm, 'm') : 'h = ' + D(h, 'm')], incog: ask === 'h' ? 'h' : 'x', principio: 'Sin rozamiento, la energía elástica inicial se convierte en cinética y después en potencial gravitatoria. No hace falta la rapidez intermedia: iguala el estado inicial con el final.', pasos: [['\\tfrac12\\,k\\,x^2 = m\\,g\\,h'], [ask === 'h' ? 'h = \\dfrac{k\\,x^2}{2\\,m\\,g}' : 'x = \\sqrt{\\dfrac{2\\,m\\,g\\,h}{k}}'], [ask === 'h' ? 'h = \\dfrac{' + D(k, 'N/m') + '\\cdot (' + D(xm, 'm') + ')^2}{2\\cdot ' + D(m, 'kg') + '\\cdot ' + D(10, 'm/s^2') + '}' : 'x = \\sqrt{\\dfrac{2\\cdot ' + D(m, 'kg') + '\\cdot ' + D(10, 'm/s^2') + '\\cdot ' + D(h, 'm') + '}{' + D(k, 'N/m') + '}} = ' + D(xm, 'm')]], res: ask === 'h' ? 'h = ' + D(h, 'm') : 'x = ' + D(x, 'cm'), verif: 'Energía: $\\tfrac12\\cdot ' + n(k) + '\\cdot ' + n(xm) + '^2 = ' + n(k * xm * xm / 2) + '\\un{J} = ' + n(m) + '\\cdot 10\\cdot ' + n(h) + '$ ✓' },
          conv: 'Convención: h = 0 en la superficie horizontal.', key: 'resh' + k + x + m + ask, chk: { eq: [k * xm * xm, 2 * m * 10 * h] } });
      } },
      { d: 3, kind: 'pasos', tipo: 'Subida por un plano con rozamiento', micro: 'signos', gen: R => {
        const [th, mu] = R.pick(PLR), s = SEN[th], c = COS[th], a = L.round(10 * (s + mu * c), 3), v0 = R.pick([4, 6, 8, 10, 12]), d = v0 * v0 / (2 * a);
        if (!Number.isInteger(Math.round(d * 1000) / 10)) return null;
        return X(NUM(d, 'm', [{ v: v0 * v0 / (20 * s), mis: 'energia' }, { v: v0 * v0 / (20 * (s - mu * c)), mis: 'signo' }, { v: v0 * v0 / (2 * (10 * s + mu * 10)), mis: 'normal-mg' }, { v: v0 / (2 * a), mis: 'cuadrado' }]), {
          q: `Se lanza un bloque hacia arriba por un plano inclinado ${th}° con una rapidez inicial de ${U(v0, 'm/s')}. El coeficiente de rozamiento cinético es $\\mu_k = ${n(mu)}$. ¿Qué distancia recorre a lo largo del plano hasta detenerse?`, g: 10,
          fig: { kind: 'plano', ang: th, m: 'm', pos: 0.35, fuerzas: [{ l: 'N', dir: 'N', m: 0.45 }, { l: 'mg', dir: 'mg', m: 0.65 }, { l: 'f', dir: 'abajo', m: 0.35 }, { l: 'v_0', dir: 'arriba', m: 0.5, c: 'V' }] },
          sol: { datos: ['\\theta = ' + th + '^{\\circ}', 'v_0 = ' + D(v0, 'm/s'), '\\mu_k = ' + n(mu), 'v_f = 0'], incog: 'd', principio: 'Mientras sube, la componente del peso y el rozamiento apuntan los DOS hacia abajo del plano (el rozamiento se opone al movimiento). Segunda ley y luego MRUV.', pasos: [['m\\,g\\sen\\theta + \\mu_k\\,m\\,g\\cos\\theta = m\\,a', '0 = v_0^2 - 2\\,a\\,d'], ['a = g\\,(\\sen\\theta + \\mu_k\\cos\\theta)', 'd = \\dfrac{v_0^2}{2\\,a}'], ['a = ' + D(10, 'm/s^2') + '\\cdot (' + n(s) + ' + ' + n(mu) + '\\cdot ' + n(c) + ') = ' + D(a, 'm/s^2'), 'd = \\dfrac{(' + D(v0, 'm/s') + ')^2}{2\\cdot ' + D(a, 'm/s^2') + '}']], res: 'd = ' + D(d, 'm'), verif: 'Sin rozamiento subiría más: ' + L.t(Math.round(v0 * v0 / (20 * s) * 100) / 100) + ' m ✓. La masa se cancela ✓' },
          conv: 'Convención: x positivo hacia arriba a lo largo del plano; la aceleración es negativa.', key: 'sub' + th + mu + v0, chk: { mu, eq: [v0 * v0, 2 * d * 10 * (s + mu * c)] } });
      } },
      { d: 3, kind: 'grafica', tipo: 'Gráfica v–t, trabajo y potencia', micro: 'pendiente-area', gen: R => {
        const auto = R.int(0, 2) === 0, m = auto ? R.pick([800, 1000, 1200]) : R.pick([2, 4, 5, 10]), v0 = R.pick([0, 0, 2, 4, 10]), v1 = R.pick(auto ? [10, 20, 30] : [4, 6, 8, 10]), t1 = R.pick([2, 4, 5, 10]), tc = R.pick([2, 4]), ask = R.pick(['W', 'P']);
        if (v1 <= v0) return null;
        const k = auto ? 1000 : 1, W = m * (v1 * v1 - v0 * v0) / 2, P = W / t1, ans = (ask === 'W' ? W : P) / k, un = (auto ? 'k' : '') + (ask === 'W' ? 'J' : 'W');
        if (!Number.isInteger(Math.round(ans * 100)) || ans < 1) return null;
        const disW = [{ v: m * Math.pow(v1 - v0, 2) / 2 / k, mis: 'cuadrado' }, { v: m * v1 * v1 / 2 / k, mis: 'energia' }, { v: m * (v1 - v0) / k, mis: 'impulso' }, { v: m * (v0 + v1) / 2 * t1 / k, mis: 'area-pend' }];
        return X(NUM(ans, un, ask === 'W' ? disW : [{ v: W / k, mis: 'despeje' }, { v: W * t1 / k, mis: 'despeje' }, { v: m * Math.pow(v1 - v0, 2) / 2 / t1 / k, mis: 'cuadrado' }, { v: m * (v1 - v0) / t1 * v0 / k }]), {
          q: `La gráfica muestra la velocidad de ${auto ? `un auto de ${U(m, 'kg')}` : `un carrito de ${U(m, 'kg')}`} que se mueve en línea recta. ${ask === 'W' ? `¿Cuánto trabajo neto se hizo sobre él entre $t = 0$ y $t = ${t1}\\un{s}$?` : `¿Qué potencia media le entregó la fuerza neta entre $t = 0$ y $t = ${t1}\\un{s}$?`}`,
          fig: { kind: 'graf', pts: [[0, v0], [t1, v1], [t1 + tc, v1]], yl: 'v (m/s)', ymin: 0 },
          sol: { datos: ['m = ' + D(m, 'kg'), 'v(0) = ' + D(v0, 'm/s'), 'v(' + t1 + '\\un{s}) = ' + D(v1, 'm/s')], incog: ask === 'W' ? 'W_{\\text{neto}}' : 'P_{\\text{media}}', principio: 'De la gráfica se leen las velocidades. El trabajo neto es el cambio de energía cinética' + (ask === 'P' ? ', y la potencia media es ese trabajo dividido entre el tiempo.' : '.') + ' El área bajo la gráfica es el desplazamiento, no el trabajo.', pasos: [['W_{\\text{neto}} = \\tfrac12\\,m\\,v_f^2 - \\tfrac12\\,m\\,v_i^2'].concat(ask === 'P' ? ['P = \\dfrac{W_{\\text{neto}}}{\\Delta t}'] : []), ['W_{\\text{neto}} = \\tfrac12\\cdot ' + D(m, 'kg') + '\\cdot (' + n(v1 * v1) + ' - ' + n(v0 * v0) + ')\\,\\mathrm{m^2/s^2} = ' + D(W, 'J')], ask === 'P' ? ['P = \\dfrac{' + D(W, 'J') + '}{' + D(t1, 's') + '} = ' + D(P, 'W')] : ['W_{\\text{neto}} = ' + D(W, 'J')]], res: (ask === 'W' ? 'W_{\\text{neto}} = ' : 'P_{\\text{media}} = ') + D(ans, un), verif: 'Después de $t = ' + t1 + '\\un{s}$ la velocidad es constante: el trabajo neto en ese tramo es cero ✓' },
          conv: 'Convención: positivo en el sentido del movimiento.', key: 'vtw' + m + v0 + v1 + t1 + tc + ask });
      } },
      { d: 2, kind: 'concepto', tipo: 'Qué principio usar en cada etapa', gen: CV([
        { q: 'Dos patinadores en reposo se empujan y se separan. Quieres saber con qué rapidez retrocede uno, conociendo la del otro y las masas. ¿Qué conviene usar?', ok: 'Conservación del momento lineal.', wr: ['Conservación de la energía mecánica.', 'MRU, porque no hay aceleración.', 'La ley de gravitación universal.'], s: 'Durante el empujón las fuerzas son internas: el momento total (cero) se conserva. La energía cinética NO se conserva: sale de los músculos.', k: 'patin' },
        { q: 'Una piedra se suelta desde un puente y quieres saber con qué rapidez llega al agua (sin aire). ¿Qué es lo más directo?', ok: 'Conservación de la energía: $m\\,g\\,h = \\tfrac12\\,m\\,v^2$.', wr: ['Conservación del momento lineal.', 'Segunda ley con la fuerza centrípeta.', 'Tercera ley de Newton.'], s: 'No hay tiempo en los datos ni en la pregunta: energía es lo más rápido (MRUV con $v^2 = 2gh$ también sirve).', k: 'puente' },
        { q: 'Quieres saber cuánto TIEMPO tarda una caja en bajar por un plano inclinado con rozamiento. ¿Qué conviene usar?', ok: 'Segunda ley para hallar la aceleración, y luego MRUV.', wr: ['Solo conservación de la energía.', 'Conservación del momento lineal.', 'El teorema trabajo–energía, que da el tiempo directamente.'], s: 'La energía no tiene al tiempo como variable. Para tiempos: $\\sum F = m\\,a$ y después $d = \\tfrac12\\,a\\,t^2$.', k: 'tiempo' },
        { q: 'Dos carritos chocan y quedan unidos. Quieres saber cuánta energía cinética se perdió en el choque. ¿Qué haces primero?', ok: 'Hallar la rapidez final con conservación del momento y luego comparar las energías cinéticas.', wr: ['Igualar las energías cinéticas de antes y después.', 'Usar la segunda ley con la fuerza del choque.', 'Suponer que la rapidez final es el promedio de las dos rapideces.'], s: 'En un choque inelástico la energía cinética NO se conserva (eso es lo que se pregunta). El momento sí.', k: 'choque' },
        { q: 'Un auto toma una curva plana. Quieres la rapidez máxima a la que puede tomarla sin derrapar. ¿Qué principio usas?', ok: 'Segunda ley con aceleración centrípeta: el rozamiento estático hace de fuerza centrípeta.', wr: [{ t: 'El equilibrio entre la fuerza centrífuga y el rozamiento.', mis: 'centrifuga' }, 'Conservación de la energía mecánica.', 'Conservación del momento lineal.'], s: '$\\mu_s\\,m\\,g = m\\,v^2/r$. Visto desde el suelo no hay fuerza centrífuga: el rozamiento es la única fuerza horizontal y apunta al centro.', k: 'curva' }
      ]) }
    ]
  };

  // =====================================================================================
  // Armar la materia a partir del temario (temario-fis.js manda: qué subtemas hay y en qué orden)
  // =====================================================================================
  // Cada plantilla se envuelve para completar lo que falte: pistas progresivas (principio →
  // planteamiento → despeje) a partir de la solución, y la convención de signos en los problemas.
  const MOV = new Set(['f11', 'f14', 'f21', 'f23', 'f40']);   // donde el signo de la velocidad o de la aceleración importa
  function wrap(base, p, pista, id) {
    const gen = p.gen;
    return Object.assign({}, p, { gen: R => {
      const out = gen(R); if (!out) return null;
      const so = out.sol;
      if (!out.h && so && typeof so === 'object') {
        const P = so.pasos || [], j = a => a.map(x => x.replace(/&/g, '')).join(',\\quad ');
        out.h = [so.principio || 'Identifica el principio físico que conecta los datos con la incógnita.', P[0] ? 'Planteamiento: $' + j(P[0]) + '$' : 'Escribe la ecuación con letras antes de usar números.', P[1] ? 'Despeje: $' + j(P[1]) + '$' : 'Reemplaza los datos con sus unidades.'];
      }
      if (!out.h) out.h = [pista || 'Vuelve a la idea principal de la clase de este subtema.', 'Descarta las opciones que contradicen esa idea.', 'Si dudas entre dos, prueba cada una con un caso extremo o con un ejemplo de la vida diaria.'];
      if (!out.conv && !base && out.num && MOV.has(id)) out.conv = 'Convención: positivo en el sentido del movimiento.';
      return out;
    } });
  }
  // Clase: las lecciones de fis-guia-*.js (de lo concreto a lo general) y, plegado, el resumen de la pizarra.
  const LEC = (id, teo) => (window.RMAT && window.RMAT.claseDe ? window.RMAT.claseDe(id, teo) : teo);
  const topics = [], niveles = [];
  T.niveles.forEach(nv => {
    const ids = [];
    nv.temas.forEach(tm => {
      const c = C[tm.id];
      topics.push({
        id: tm.id, codigo: tm.codigo, title: tm.titulo, minutes: tm.minutos, prereq: (tm.prereq || []).slice(), equivMat: tm.equivMat || [],
        base: !!nv.base, nivel: nv.id, tags: nv.base ? ['Nivel 0'] : ['EPN'],
        objetivo: c ? c.objetivo : [], teoria: c ? LEC(tm.id, c.teoria) : '', idea: c ? c.teoria || '' : '', leccion: (window.RUMBO_GUIA && window.RUMBO_GUIA.lecciones[tm.id]) || null, ejemplo: '', ej: c ? c.ej || [] : [], errores: c ? c.errores : [],
        preguntas: c ? c.preguntas.map(p => wrap(!!nv.base, p, c.pista, tm.id)) : [], pending: !c
      });
      ids.push(tm.id);
    });
    niveles.push({ id: nv.id, name: nv.nombre, desc: nv.desc || '', topics: ids, base: !!nv.base });
  });
  window.RUMBO_SUBJECTS = window.RUMBO_SUBJECTS || [];
  window.RUMBO_SUBJECTS.push({
    id: 'fis', name: 'Física', short: 'FÍS', color: 'fis', weight: 0.2, tags: ['EPN'],
    desc: 'Mecánica para el examen de admisión de la EPN (guía ' + T.version + '): herramientas, inercia y movimiento, leyes de Newton y energía.',
    why: 'Física vale 20% en la EPN y solo se rinde si apruebas Matemática',
    fisMode: true, niveles, topics, temario: T, MIS, ERR, MICRO
  });
})();
