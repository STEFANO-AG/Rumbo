/* Rumbo · Verbal y Lenguaje · Nivel 0 (bases): fluidez y preguntas literales (0.1), vocabulario básico (0.2),
 * la oración (0.3), categorías gramaticales (0.4) y signos básicos (0.5). Contenido original para Rumbo.
 * El diagnóstico solo asigna estos temas si hacen falta (parte A, «soloSiHaceFalta»); un estudiante de nivel bajo
 * recibe el Nivel 0 completo antes de la Unidad 1.
 */
(function (root) {
  'use strict';
  const RL = root.RLEN, C = root.RLEN_C = root.RLEN_C || {};
  if (!RL) return;
  const esc = RL.esc, cap = s => String(s).charAt(0).toUpperCase() + String(s).slice(1);
  const caja = t => RL.caja(`<p style="margin:0">${t}</p>`, 'lmini');
  // Pregunta de opción múltiple a partir de [enunciado, correcta, [[distractor, etiqueta, por qué]]].
  function simple(R, nopt, q, ok, no, o) {
    const ops = [{ t: esc(ok), ok: true }].concat(no.map(x => (Array.isArray(x) ? { t: esc(x[0]), tag: x[1], por: x[2] || '' } : { t: esc(x), tag: o.tag || 'contradice', por: o.por || '' })));
    return RL.mc(R, nopt, Object.assign({ q, ops }, o));
  }

  // =====================================================================================
  // 0.1 Fluidez y preguntas literales
  // =====================================================================================
  // Microtextos narrativos e instructivos (sin datos que verificar). qs: [pregunta, correcta, [[distractor, etiqueta, por qué]]]
  const MT = [
    { t: 'Sofía salió de su casa a las siete de la mañana. Como llovía, llevó un paraguas azul y su chompa más gruesa. En la parada esperó el bus durante diez minutos. Cuando llegó al colegio, se dio cuenta de que había olvidado el cuaderno de Matemática sobre la mesa de la cocina. Su amiga Valeria le prestó hojas para tomar apuntes.',
      qs: [['¿A qué hora salió Sofía de su casa?', 'A las siete de la mañana.', [['A las siete y diez.', 'contradice', 'Diez minutos es lo que esperó el bus, no la hora de salida.'], ['A las ocho de la mañana.', 'nomenciona', 'El texto no dice esa hora.'], ['A las seis de la mañana.', 'nomenciona', 'El texto no dice esa hora.'], ['Al mediodía.', 'contradice', 'Salió en la mañana.']]],
        ['¿Qué olvidó Sofía?', 'El cuaderno de Matemática.', [['El paraguas azul.', 'contradice', 'El paraguas lo llevó.'], ['La chompa gruesa.', 'contradice', 'La chompa la llevó.'], ['Las hojas para tomar apuntes.', 'anzuelo', 'Las hojas se las prestó Valeria.'], ['El pasaje del bus.', 'nomenciona', 'El texto no lo menciona.']]],
        ['¿Dónde había dejado Sofía lo que olvidó?', 'Sobre la mesa de la cocina.', [['En la parada del bus.', 'contradice', 'En la parada esperó el bus.'], ['En la casa de Valeria.', 'nomenciona', 'El texto no lo dice.'], ['Dentro de su mochila.', 'contradice', 'Si estuviera en la mochila, no lo habría olvidado.'], ['En el aula.', 'nomenciona', 'El texto no lo dice.']]],
        ['¿Qué ocurrió primero?', 'Sofía esperó el bus en la parada.', [['Valeria le prestó hojas.', 'orden', 'Eso ocurrió en el colegio, después.'], ['Sofía se dio cuenta de su olvido.', 'orden', 'Eso pasó al llegar al colegio.'], ['Sofía tomó apuntes en hojas prestadas.', 'orden', 'Es lo último del texto.'], ['Sofía llegó al colegio.', 'orden', 'Primero esperó el bus.']]]] },
    { t: 'Para preparar una limonada para cuatro personas necesitas cuatro limones, un litro de agua fría y cuatro cucharadas de azúcar. Primero, lava los limones y córtalos por la mitad. Luego, exprímelos en una jarra. Después, agrega el agua y el azúcar, y mezcla hasta que el azúcar se disuelva. Sírvela con hielo.',
      qs: [['¿Cuántos limones se necesitan?', 'Cuatro.', [['Dos.', 'nomenciona', 'El texto dice cuatro.'], ['Ocho.', 'anzuelo', 'Ocho serían las mitades.'], ['Uno.', 'nomenciona', 'El texto dice cuatro.'], ['Seis.', 'nomenciona', 'El texto dice cuatro.']]],
        ['¿Qué se hace justo después de exprimir los limones?', 'Se agregan el agua y el azúcar.', [['Se lavan los limones.', 'orden', 'Eso se hace primero.'], ['Se cortan los limones.', 'orden', 'Eso se hace antes de exprimirlos.'], ['Se sirve con hielo.', 'orden', 'Es el último paso.'], ['Se calienta el agua.', 'contradice', 'El agua es fría.']]],
        ['¿Para cuántas personas es la receta?', 'Para cuatro personas.', [['Para dos personas.', 'nomenciona', 'El texto dice cuatro.'], ['Para una persona.', 'nomenciona', 'El texto dice cuatro.'], ['Para ocho personas.', 'nomenciona', 'El texto dice cuatro.'], ['Para seis personas.', 'nomenciona', 'El texto dice cuatro.']]]] },
    { t: 'El sábado, el club de ciencias del colegio visitó un vivero en Tumbaco. La guía, una ingeniera agrónoma llamada Rosa, les mostró cómo se injertan los árboles de aguacate. Explicó que el injerto permite que el árbol dé frutos en menos tiempo. Al final de la visita, cada estudiante plantó una semilla en una maceta y se la llevó a casa.',
      qs: [['¿Quién guio la visita?', 'Rosa, una ingeniera agrónoma.', [['El profesor del club de ciencias.', 'nomenciona', 'El texto no dice que el profesor guiara.'], ['Un estudiante del club.', 'nomenciona', 'El texto no lo dice.'], ['El dueño del vivero.', 'nomenciona', 'El texto no menciona al dueño.'], ['Una profesora de Biología.', 'nomenciona', 'Rosa es ingeniera agrónoma.']]],
        ['Según la guía, ¿para qué sirve el injerto?', 'Para que el árbol dé frutos en menos tiempo.', [['Para que el árbol crezca más alto.', 'nomenciona', 'El texto no lo dice.'], ['Para que los aguacates sean más grandes.', 'nomenciona', 'El texto no lo dice.'], ['Para que la semilla germine en una maceta.', 'anzuelo', 'La maceta aparece en otra parte del texto.'], ['Para que el árbol necesite menos agua.', 'nomenciona', 'El texto no lo dice.']]],
        ['¿Qué hizo cada estudiante al final?', 'Plantó una semilla en una maceta.', [['Injertó un árbol de aguacate.', 'contradice', 'La guía mostró cómo se injerta; los estudiantes plantaron semillas.'], ['Compró un árbol de aguacate.', 'nomenciona', 'El texto no lo dice.'], ['Escribió un informe de la visita.', 'nomenciona', 'El texto no lo dice.'], ['Regó los árboles del vivero.', 'nomenciona', 'El texto no lo dice.']]]] },
    { t: 'Martín quería comprar una bicicleta que costaba 180 dólares. Durante cinco meses guardó 30 dólares cada mes de lo que ganaba ayudando en la tienda de su tío. Al sexto mes, su abuela le regaló el dinero que le faltaba. Martín usa la bicicleta para ir al colegio y ahora llega en quince minutos.',
      qs: [['¿Cuánto dinero ahorró Martín en cinco meses?', '150 dólares.', [['180 dólares.', 'anzuelo', 'Es el precio de la bicicleta, no lo que ahorró.'], ['30 dólares.', 'parcial', 'Es lo que guardaba cada mes.'], ['120 dólares.', 'nomenciona', '5 × 30 = 150.'], ['60 dólares.', 'nomenciona', '5 × 30 = 150.']]],
        ['¿Quién le dio el dinero que faltaba?', 'Su abuela.', [['Su tío.', 'anzuelo', 'El tío es el dueño de la tienda donde ayudaba.'], ['Sus padres.', 'nomenciona', 'El texto no los menciona.'], ['Su hermano.', 'nomenciona', 'El texto no lo menciona.'], ['Nadie: ahorró todo él solo.', 'contradice', 'La abuela le regaló lo que faltaba.']]],
        ['¿Dónde trabajaba Martín?', 'En la tienda de su tío.', [['En el colegio.', 'nomenciona', 'Al colegio va en bicicleta.'], ['En una tienda de bicicletas.', 'nomenciona', 'El texto no dice qué vende la tienda.'], ['En la casa de su abuela.', 'nomenciona', 'El texto no lo dice.'], ['En una panadería.', 'nomenciona', 'El texto no lo dice.']]]] },
    { t: 'La biblioteca del barrio abre de lunes a viernes, de nueve de la mañana a seis de la tarde, y los sábados solo en la mañana. Para llevarse un libro a casa hay que presentar la cédula y llenar una ficha. Cada persona puede llevarse hasta tres libros por dos semanas. Si se devuelven tarde, no se cobra multa, pero no se puede pedir otro libro durante un mes.',
      qs: [['¿Cuántos libros puede llevarse cada persona?', 'Hasta tres.', [['Hasta dos.', 'anzuelo', 'Dos son las semanas del préstamo.'], ['Solo uno.', 'nomenciona', 'El texto dice hasta tres.'], ['Hasta cinco.', 'nomenciona', 'El texto dice hasta tres.'], ['Todos los que quiera.', 'contradice', 'Hay un límite de tres.']]],
        ['¿Qué pasa si una persona devuelve tarde un libro?', 'No puede pedir otro libro durante un mes.', [['Debe pagar una multa.', 'contradice', 'El texto dice que no se cobra multa.'], ['Pierde su cédula.', 'nomenciona', 'El texto no lo dice.'], ['Debe llenar otra ficha.', 'anzuelo', 'La ficha se llena para llevarse el libro.'], ['No puede volver a la biblioteca.', 'absoluto', 'Solo no puede pedir libros durante un mes.']]],
        ['¿Cuándo atiende la biblioteca los sábados?', 'Solo en la mañana.', [['De nueve a seis.', 'anzuelo', 'Ese es el horario de lunes a viernes.'], ['Solo en la tarde.', 'contradice', 'El texto dice que solo en la mañana.'], ['No atiende los sábados.', 'contradice', 'Sí atiende, en la mañana.'], ['Todo el día.', 'contradice', 'Solo en la mañana.']]]] },
    { t: 'En la final del campeonato intercolegial, el equipo de Daniela perdía 1 a 0 hasta el minuto 80. Entonces, Daniela recibió un pase de Camila y empató el partido con un remate de cabeza. Como el partido terminó empatado, hubo penales. El equipo ganó 4 a 3, y la arquera, Paula, atajó el último penal.',
      qs: [['¿Quién marcó el gol del empate?', 'Daniela.', [['Camila.', 'anzuelo', 'Camila dio el pase.'], ['Paula.', 'anzuelo', 'Paula es la arquera que atajó el último penal.'], ['Una jugadora del otro equipo.', 'contradice', 'El gol fue de Daniela.'], ['Nadie: el partido terminó 1 a 0.', 'contradice', 'Terminó empatado.']]],
        ['¿Cómo se definió el campeonato?', 'Por penales.', [['Con el gol de cabeza de Daniela.', 'parcial', 'Ese gol solo empató el partido.'], ['Con un gol en el minuto 80.', 'parcial', 'Ese gol empató el partido.'], ['Por sorteo.', 'nomenciona', 'El texto no lo dice.'], ['En un tiempo extra.', 'nomenciona', 'El texto no menciona tiempo extra.']]],
        ['¿Qué hizo Paula?', 'Atajó el último penal.', [['Marcó el gol del empate.', 'anzuelo', 'El gol fue de Daniela.'], ['Dio el pase del gol.', 'anzuelo', 'El pase fue de Camila.'], ['Pateó el último penal.', 'contradice', 'Lo atajó.'], ['Fue la árbitra del partido.', 'nomenciona', 'El texto dice que es la arquera.']]]] },
    { t: 'Para el examen de admisión, Andrés hizo un horario. De lunes a jueves estudia Matemática una hora y media después del almuerzo. Los viernes repasa Lenguaje con su hermana mayor, que ya está en la universidad. Los sábados hace un simulacro completo y los domingos descansa. Andrés dice que descansar le ayuda a rendir mejor durante la semana.',
      qs: [['¿Qué hace Andrés los sábados?', 'Un simulacro completo.', [['Repasa Lenguaje con su hermana.', 'anzuelo', 'Eso lo hace los viernes.'], ['Descansa.', 'anzuelo', 'Descansa los domingos.'], ['Estudia Matemática una hora y media.', 'anzuelo', 'Eso es de lunes a jueves.'], ['Va a la universidad.', 'nomenciona', 'La que está en la universidad es su hermana.']]],
        ['¿Con quién repasa Lenguaje?', 'Con su hermana mayor.', [['Con un profesor particular.', 'nomenciona', 'El texto no lo dice.'], ['Solo, sin ayuda.', 'contradice', 'Repasa con su hermana.'], ['Con sus compañeros del colegio.', 'nomenciona', 'El texto no lo dice.'], ['Con su hermano menor.', 'contradice', 'Es su hermana mayor.']]],
        ['Según Andrés, ¿para qué le sirve descansar?', 'Para rendir mejor durante la semana.', [['Para tener tiempo de hacer simulacros.', 'nomenciona', 'El texto no lo dice.'], ['Para estudiar más horas el domingo.', 'contradice', 'Los domingos descansa.'], ['Para visitar a su hermana.', 'nomenciona', 'El texto no lo dice.'], ['Para olvidar lo que estudió.', 'contradice', 'Dice que le ayuda a rendir mejor.']]]] },
    { t: 'Para sembrar frejol en una maceta, llena la maceta con tierra hasta dos dedos antes del borde. Haz un hoyo de unos tres centímetros de profundidad y coloca dos semillas. Cúbrelas con tierra y riégalas sin encharcar. Deja la maceta en un lugar con luz, pero no bajo el sol directo del mediodía. En unos ocho días deberían aparecer los primeros brotes.',
      qs: [['¿Cuántas semillas se colocan en el hoyo?', 'Dos.', [['Tres.', 'anzuelo', 'Tres son los centímetros de profundidad.'], ['Ocho.', 'anzuelo', 'Ocho son los días hasta los brotes.'], ['Una.', 'nomenciona', 'El texto dice dos.'], ['Cinco.', 'nomenciona', 'El texto dice dos.']]],
        ['¿Dónde se debe dejar la maceta?', 'En un lugar con luz, sin sol directo al mediodía.', [['Bajo el sol directo del mediodía.', 'contradice', 'El texto dice que no.'], ['En un lugar oscuro.', 'contradice', 'Debe tener luz.'], ['Dentro de un balde con agua.', 'contradice', 'El texto dice que se riegue sin encharcar.'], ['En el refrigerador.', 'nomenciona', 'El texto no lo dice.']]],
        ['¿Cuándo deberían aparecer los brotes?', 'En unos ocho días.', [['En tres días.', 'anzuelo', 'Tres son los centímetros del hoyo.'], ['En dos semanas.', 'nomenciona', 'El texto dice unos ocho días.'], ['Al día siguiente.', 'nomenciona', 'El texto dice unos ocho días.'], ['En un mes.', 'nomenciona', 'El texto dice unos ocho días.']]]] }
  ];
  C.ln01 = {
    objetivo: ['Leer un texto breve con atención y sin perder el hilo.', 'Localizar datos explícitos: quién, qué, cuándo, dónde, cuánto.', 'Reconocer el orden en que ocurren los hechos o los pasos.'],
    teoria: RL.clase({
      intro: 'Las preguntas literales piden algo que el texto dice con todas sus letras. No hace falta adivinar: la respuesta está escrita. El reto es leer con atención y no dejarse llevar por las opciones que repiten palabras del texto pero cambian el dato.',
      reglas: [
        { t: '1. Lee la pregunta antes de releer', regla: 'Identifica qué te piden: ¿una persona, un lugar, un número, un momento, un orden?', si: ['«¿Quién guio la visita?» → busca un nombre o una persona.', '«¿Cuántos…?» → busca un número.'] },
        { t: '2. Vuelve al texto', regla: 'Ubica la parte que habla de eso y compara con cuidado cada opción. Una opción puede tener un número o un nombre que SÍ aparece en el texto, pero referido a otra cosa (anzuelo).', no: ['Elegir «A las siete y diez» porque el texto dice «siete» y «diez minutos».'] },
        { t: '3. El orden de los hechos', regla: 'Fíjate en los conectores de tiempo (primero, luego, después, cuando, al final) y en el orden en que aparecen las acciones.' }
      ],
      cierre: 'Practica la lectura diaria de 15 minutos: leer seguido te da fluidez y libera atención para comprender.'
    }),
    ej: [[0, 3], [1, 8], [0, 12]],
    errores: ['Elegir una opción porque tiene una palabra o un número del texto, sin comprobar a qué se refiere.', 'Responder con lo que uno sabe o supone, y no con lo que dice el texto.', 'Confundir el orden de los hechos.'],
    tarjetas: [],
    preguntas: [
      { d: 1, nivel: 'literal', kind: 'concepto', tipoTxt: 'Literal · dato explícito', gen: (R, o) => {
        const lista = []; MT.forEach((m, mi) => m.qs.forEach((x, qi) => { if (!/primero|después|justo/.test(x[0])) lista.push([mi, qi]); }));
        const [mi, qi] = lista[R.int(0, lista.length - 1)], m = MT[mi], [q, ok, no] = m.qs[qi];
        return simple(R, o.nopt, `<p>Lee el texto y responde.</p>${caja(esc(m.t))}<p><b>${esc(q)}</b></p>`, ok, no, { nivel: 'literal', tipo: 'detalle', tipoTxt: 'Literal · dato explícito', exp: `El texto lo dice directamente. Respuesta: ${esc(ok.replace(/\.$/, ''))}.`, pide: 'encuentra el dato que el texto dice con todas sus letras.', donde: 'busca en el texto la oración que habla de lo que pregunta y compara palabra por palabra.', key: `n01d:${mi}:${qi}` });
      } },
      { d: 2, nivel: 'literal', kind: 'problema', tipoTxt: 'Literal · secuencia', gen: (R, o) => {
        const lista = []; MT.forEach((m, mi) => m.qs.forEach((x, qi) => { if (/primero|después|justo/.test(x[0])) lista.push([mi, qi]); }));
        const [mi, qi] = lista[R.int(0, lista.length - 1)], m = MT[mi], [q, ok, no] = m.qs[qi];
        return simple(R, o.nopt, `<p>Lee el texto y responde.</p>${caja(esc(m.t))}<p><b>${esc(q)}</b></p>`, ok, no, { nivel: 'literal', tipo: 'secuencia', tipoTxt: 'Literal · secuencia', exp: `Respuesta: ${esc(ok.replace(/\.$/, ''))}. Sigue el orden de las acciones en el texto y los conectores de tiempo.`, pide: 'ubica el orden de los hechos o de los pasos.', donde: 'numera las acciones en el orden en que aparecen y fíjate en «primero», «luego», «después», «cuando», «al final».', key: `n01s:${mi}:${qi}` });
      } },
      { d: 2, nivel: 'literal', kind: 'pasos', tipoTxt: 'Literal · leer con atención', gen: (R, o) => {
        // Verdadero según el texto: una afirmación correcta y las demás con un dato cambiado.
        const mi = R.int(0, MT.length - 1), m = MT[mi];
        const qs = m.qs.filter(x => !/primero|después|justo/.test(x[0]));
        const x = qs[R.int(0, qs.length - 1)];
        // Cada opción es una pregunta con su respuesta; solo en una la respuesta es la del texto.
        // Fuentes de los distractores: primero una respuesta falsa de cada pregunta (incluida la de la clave), y luego
        // una pregunta al azar, para que ninguna se repita de forma que delate la clave.
        const fuentes = RL.barajar(R, qs.slice());
        while (fuentes.length < 4) fuentes.push(qs[R.int(0, qs.length - 1)]);
        const usados = new Map();
        const no = fuentes.slice(0, 4).map(y => { const n = usados.get(y) || 0; usados.set(y, n + 1); const d = y[2][n % y[2].length]; return [`${y[0]} ${d[0]}`, d[1], d[2]]; });
        const okT = `${x[0]} ${x[1]}`;
        return simple(R, o.nopt, `<p>Lee el texto. ¿En cuál de estas opciones la respuesta a la pregunta es correcta según el texto?</p>${caja(esc(m.t))}`, okT, no, { nivel: 'literal', tipo: 'detalle', tipoTxt: 'Literal · leer con atención', exp: `Solo esa respuesta coincide con lo que dice el texto: ${esc(x[1].replace(/\.$/, ''))}.`, pide: 'elige la opción cuya respuesta coincide exactamente con el texto.', donde: 'comprueba cada respuesta contra el texto: basta un dato cambiado para que sea falsa.', key: `n01v:${mi}:${m.qs.indexOf(x)}` });
      } }
    ]
  };

  // =====================================================================================
  // 0.2 Vocabulario básico
  // =====================================================================================
  const PREF = [['des-', 'negación o acción contraria', ['deshacer', 'desconectar', 'desordenar']], ['in-', 'negación', ['inútil', 'incómodo', 'invisible']], ['re-', 'repetición', ['releer', 'rehacer', 'reescribir']], ['pre-', 'anterioridad (antes)', ['prever', 'prehistoria', 'preescolar']], ['sub-', 'debajo', ['subterráneo', 'submarino', 'subrayar']], ['sobre-', 'encima o exceso', ['sobrevolar', 'sobrecarga', 'sobrepeso']], ['anti-', 'oposición (contra)', ['antivirus', 'antideslizante', 'antiinflamatorio']], ['bi-', 'dos', ['bicicleta', 'bilingüe', 'bimestre']], ['inter-', 'entre', ['internacional', 'intercambio', 'interurbano']], ['multi-', 'muchos', ['multicolor', 'multinacional', 'multiuso']], ['auto-', 'uno mismo', ['autorretrato', 'autoevaluación', 'autocontrol']], ['ex-', 'que fue y ya no es', ['expresidente', 'exalumno', 'exnovio']]];
  const SUF = [['-dor', 'persona o cosa que hace la acción', ['trabajador', 'nadador', 'jugador']], ['-ero', 'oficio', ['panadero', 'zapatero', 'carpintero']], ['-oso', 'que tiene o abunda en algo', ['montañoso', 'lluvioso', 'peligroso']], ['-ble', 'que se puede', ['lavable', 'comestible', 'visible']], ['-ción', 'acción o efecto', ['construcción', 'votación', 'explicación']], ['-mente', 'de manera', ['rápidamente', 'claramente', 'tranquilamente']], ['-ito', 'tamaño pequeño o cariño (diminutivo)', ['casita', 'perrito', 'arbolito']], ['-ería', 'lugar donde se hace o se vende', ['panadería', 'zapatería', 'librería']]];
  const FAM = [['pan', ['panadero', 'panadería', 'empanada', 'panecillo'], 'pantalón'], ['tierra', ['terreno', 'terrestre', 'enterrar', 'aterrizar'], 'terminar'], ['flor', ['florero', 'florecer', 'floristería', 'florido'], 'flotar'], ['mar', ['marino', 'marea', 'marítimo', 'submarino'], 'martillo'], ['libro', ['librería', 'librero', 'libreta', 'librito'], 'libre'], ['agua', ['aguacero', 'desaguar', 'paraguas', 'aguado'], 'aguacate'], ['sol', ['solar', 'soleado', 'asolear', 'girasol'], 'soldado'], ['casa', ['casero', 'caserío', 'casita', 'casona'], 'castillo'], ['pez', ['pescador', 'pecera', 'pesquero', 'pescado'], 'pesado'], ['noche', ['anochecer', 'nocturno', 'trasnochar', 'nochecita'], 'nogal']];
  const CTX = [
    ['El camino era tan angosto que solo cabía una persona.', 'angosto', 'estrecho', [['ancho', 'opuesto'], ['largo', 'sentido'], ['oscuro', 'sentido'], ['empinado', 'sentido']]],
    ['Después de la carrera, Juan estaba exhausto y se sentó a descansar.', 'exhausto', 'muy cansado', [['muy contento', 'sentido'], ['muy nervioso', 'sentido'], ['muy descansado', 'opuesto'], ['muy enojado', 'sentido']]],
    ['El agua del río era tan cristalina que se veían las piedras del fondo.', 'cristalina', 'transparente', [['turbia', 'opuesto'], ['fría', 'sentido'], ['profunda', 'sentido'], ['abundante', 'sentido']]],
    ['La comida estaba insípida: le faltaba sal y no sabía a nada.', 'insípida', 'sin sabor', [['muy salada', 'opuesto'], ['muy caliente', 'sentido'], ['abundante', 'sentido'], ['muy dulce', 'sentido']]],
    ['El perro, temeroso, se escondió debajo de la cama durante la tormenta.', 'temeroso', 'con miedo', [['con hambre', 'sentido'], ['valiente', 'opuesto'], ['con sueño', 'sentido'], ['con frío', 'sentido']]],
    ['Ese árbol es centenario: lo plantaron hace más de cien años.', 'centenario', 'que tiene cien años o más', [['que mide cien metros', 'anzuelo'], ['que da cien frutos', 'anzuelo'], ['recién plantado', 'opuesto'], ['que está en el centro', 'anzuelo']]],
    ['Tras meses sin lluvia, el campo quedó árido y sin vegetación.', 'árido', 'seco', [['fértil', 'opuesto'], ['verde', 'opuesto'], ['inundado', 'opuesto'], ['lejano', 'sentido']]],
    ['Ana es muy perspicaz: se da cuenta enseguida de lo que los demás no notan.', 'perspicaz', 'que percibe con rapidez lo que otros no ven', [['distraída', 'opuesto'], ['tímida', 'sentido'], ['que habla mucho', 'sentido'], ['muy alegre', 'sentido']]],
    ['La feria ofrecía una gran variedad de frutas, de todos los colores y tamaños.', 'variedad', 'diversidad', [['escasez', 'opuesto'], ['uniformidad', 'opuesto'], ['precio', 'sentido'], ['frescura', 'sentido']]],
    ['El ruido del tráfico era incesante: no paraba ni de noche.', 'incesante', 'que no se detiene', [['que ocurre a veces', 'opuesto'], ['muy lejano', 'sentido'], ['muy suave', 'sentido'], ['agradable', 'sentido']]],
    ['La profesora fue clara: el plazo es improrrogable y no habrá más días para entregar.', 'improrrogable', 'que no se puede extender', [['que se puede ampliar', 'opuesto'], ['muy largo', 'sentido'], ['que ya terminó', 'sentido'], ['que se paga con multa', 'sentido']]],
    ['Con la neblina, la visibilidad en la carretera era escasa: apenas se veían los autos de adelante.', 'escasa', 'poca', [['abundante', 'opuesto'], ['peligrosa', 'sentido'], ['normal', 'sentido'], ['nocturna', 'sentido']]]
  ];
  C.ln02 = {
    objetivo: ['Deducir el significado de una palabra por el contexto.', 'Reconocer prefijos y sufijos frecuentes y lo que aportan.', 'Identificar las palabras de una misma familia léxica.'],
    teoria: RL.clase({
      intro: 'No necesitas saber todas las palabras: puedes deducir su significado con tres herramientas.',
      reglas: [
        { t: '1. El contexto', regla: 'Las palabras de alrededor dan pistas: una explicación después de los dos puntos, un ejemplo, un contraste («pero», «en cambio») o una consecuencia.', si: ['«El camino era tan angosto que solo cabía una persona» → angosto = estrecho.'] },
        { t: '2. Prefijos', regla: 'Van antes de la raíz y cambian su significado.', html: `<div class="tw"><table class="lfal"><tr><th>Prefijo</th><th>Significa</th><th>Ejemplos</th></tr>${PREF.map(p => `<tr><td><b>${p[0]}</b></td><td>${esc(p[1])}</td><td>${p[2].join(', ')}</td></tr>`).join('')}</table></div>` },
        { t: '3. Sufijos', regla: 'Van después de la raíz y suelen cambiar la clase de palabra.', html: `<div class="tw"><table class="lfal"><tr><th>Sufijo</th><th>Significa</th><th>Ejemplos</th></tr>${SUF.map(p => `<tr><td><b>${p[0]}</b></td><td>${esc(p[1])}</td><td>${p[2].join(', ')}</td></tr>`).join('')}</table></div>` },
        { t: '4. Familias de palabras', regla: 'Comparten la misma raíz y un significado relacionado: <i>pan, panadero, panadería, empanada</i>. Cuidado: que dos palabras empiecen igual no las hace familia (<i>pantalón</i> no viene de <i>pan</i>; <i>libre</i> no viene de <i>libro</i>).' }
      ]
    }),
    ej: [[0, 2], [1, 5], [3, 1]],
    errores: ['Elegir el significado contrario por no leer el contraste («pero», «en cambio»).', 'Creer que dos palabras son de la misma familia solo porque empiezan con las mismas letras.', 'Confundir un prefijo con letras que solo coinciden (en «reloj», «re» no es prefijo).'],
    tarjetas: PREF.map(p => ({ id: 'pref-' + p[0], fr: 'Prefijo ' + p[0], re: [p[1], 'Ejemplos: ' + p[2].join(', ')] })).concat(SUF.map(p => ({ id: 'suf-' + p[0], fr: 'Sufijo ' + p[0], re: [p[1], 'Ejemplos: ' + p[2].join(', ')] }))),
    preguntas: [
      { d: 1, nivel: 'literal', kind: 'concepto', tipoTxt: 'Vocabulario · por el contexto', gen: (R, o) => {
        const i = R.int(0, CTX.length - 1), [t, w, ok, no] = CTX[i];
        return simple(R, o.nopt, `<p>En la oración, ¿qué significa «${esc(w)}»?</p>${caja(esc(t).replace(esc(w), `<b>${esc(w)}</b>`))}`, ok, no.map(x => [x[0], x[1], x[1] === 'opuesto' ? 'Es lo contrario de lo que indica el contexto.' : 'No encaja con las pistas de la oración.']).slice(0, 4), { nivel: 'literal', tipo: 'vocab', tipoTxt: 'Vocabulario · por el contexto', exp: `Las pistas de la oración indican que «${esc(w)}» significa «${esc(ok)}».`, pide: 'deduce el significado con las pistas de la oración.', donde: 'busca la explicación o el ejemplo que acompaña a la palabra (después de los dos puntos, del «que» o de la coma).', key: `n02c:${i}` });
      } },
      { d: 1, nivel: 'literal', kind: 'concepto', tipoTxt: 'Vocabulario · prefijos', gen: (R, o) => {
        const i = R.int(0, PREF.length - 1), [p, sig, ej] = PREF[i], w = ej[R.int(0, ej.length - 1)];
        const no = RL.barajar(R, PREF.filter((_, j) => j !== i)).slice(0, 4).map(x => [x[1], 'sentido', `Ese es el significado de «${x[0]}».`]);
        return simple(R, o.nopt, `<p>En la palabra «${esc(w)}», ¿qué significa el prefijo «${esc(p)}»?</p>`, sig, no, { nivel: 'literal', tipo: 'vocab', tipoTxt: 'Vocabulario · prefijos', exp: `«${esc(p)}» significa ${esc(sig)}: ${ej.map(x => '«' + x + '»').join(', ')}.`, pide: 'di qué agrega el prefijo al significado de la palabra.', donde: 'separa el prefijo de la raíz y piensa en otras palabras con el mismo prefijo.', key: `n02p:${i}:${ej.indexOf(w)}` });
      } },
      { d: 2, nivel: 'literal', kind: 'problema', tipoTxt: 'Vocabulario · sufijos', gen: (R, o) => {
        const i = R.int(0, SUF.length - 1), [s, sig, ej] = SUF[i], w = ej[R.int(0, ej.length - 1)];
        const no = RL.barajar(R, SUF.filter((_, j) => j !== i)).slice(0, 4).map(x => [x[1], 'sentido', `Ese es el significado de «${x[0]}».`]);
        return simple(R, o.nopt, `<p>En la palabra «${esc(w)}», ¿qué aporta el sufijo «${esc(s)}»?</p>`, sig, no, { nivel: 'literal', tipo: 'vocab', tipoTxt: 'Vocabulario · sufijos', exp: `«${esc(s)}» indica ${esc(sig)}: ${ej.map(x => '«' + x + '»').join(', ')}.`, pide: 'di qué agrega el sufijo al significado de la palabra.', donde: 'separa la raíz del final de la palabra y piensa en otras palabras con el mismo final.', key: `n02s:${i}:${ej.indexOf(w)}` });
      } },
      { d: 2, nivel: 'literal', kind: 'pasos', tipoTxt: 'Vocabulario · familias de palabras', gen: (R, o) => {
        const i = R.int(0, FAM.length - 1), [b, mi, intr] = FAM[i];
        const ops = [{ t: intr, ok: true }].concat(RL.barajar(R, mi).map(x => ({ t: x, tag: 'anzuelo', por: `Sí pertenece: comparte la raíz y el significado de «${b}».` })));
        return RL.mc(R, o.nopt, { q: `<p>¿Qué palabra NO pertenece a la familia de «${esc(b)}»?</p>`, ops, nivel: 'literal', tipo: 'vocab', tipoTxt: 'Vocabulario · familias de palabras', exp: `«${esc(intr)}» empieza parecido, pero su significado no tiene relación con «${esc(b)}».`, pide: 'encuentra la palabra que no comparte raíz y significado con las demás.', donde: 'pregúntate, para cada palabra, si su significado tiene que ver con la palabra base. Que empiecen igual no basta.', key: `n02f:${i}` });
      } }
    ]
  };

  // =====================================================================================
  // 0.3 La oración: sujeto, predicado y verbo conjugado
  // =====================================================================================
  // [oración, sujeto, verbo conjugado, [distractores para el sujeto]]
  const SUJ = [
    ['Los estudiantes de tercero organizaron una feria de ciencias.', 'Los estudiantes de tercero', 'organizaron', ['una feria de ciencias', 'de tercero', 'organizaron una feria']],
    ['Mi abuela prepara colada morada en noviembre.', 'Mi abuela', 'prepara', ['colada morada', 'en noviembre', 'prepara colada morada']],
    ['Ayer llegaron los libros nuevos a la biblioteca.', 'los libros nuevos', 'llegaron', ['Ayer', 'la biblioteca', 'a la biblioteca']],
    ['En el parque juegan varios niños.', 'varios niños', 'juegan', ['el parque', 'En el parque', 'juegan en el parque']],
    ['Me gustan las películas de misterio.', 'las películas de misterio', 'gustan', ['Me', 'yo', 'de misterio']],
    ['Llegamos tarde a la reunión.', 'nosotros (sujeto tácito)', 'Llegamos', ['la reunión', 'tarde', 'a la reunión']],
    ['El perro de mis vecinos ladra toda la noche.', 'El perro de mis vecinos', 'ladra', ['mis vecinos', 'toda la noche', 'de mis vecinos']],
    ['Cada mañana, el sol ilumina las montañas.', 'el sol', 'ilumina', ['Cada mañana', 'las montañas', 'ilumina las montañas']],
    ['A Pedro le duele la cabeza.', 'la cabeza', 'duele', ['Pedro', 'A Pedro', 'le']],
    ['Escribiste un cuento excelente.', 'tú (sujeto tácito)', 'Escribiste', ['un cuento excelente', 'excelente', 'el cuento']],
    ['Las hojas de los árboles caen en otoño.', 'Las hojas de los árboles', 'caen', ['los árboles', 'en otoño', 'de los árboles']],
    ['Por la ventana entraba un aire frío.', 'un aire frío', 'entraba', ['la ventana', 'Por la ventana', 'frío']]
  ];
  const NOORAC = [['El perro del vecino durante toda la noche.', 'No tiene verbo conjugado.'], ['Las hojas secas del parque en otoño.', 'No tiene verbo conjugado.'], ['Después de la clase de Matemática.', 'No tiene verbo conjugado.'], ['Para estudiar mejor en las tardes.', '«Estudiar» es un infinitivo: no es un verbo conjugado.'], ['Corriendo por la orilla del río.', '«Corriendo» es un gerundio: no es un verbo conjugado.'], ['Muy cansados después del partido.', 'No tiene verbo conjugado.'], ['Terminada la tarea de Física.', '«Terminada» es un participio: no es un verbo conjugado.']];
  C.ln03 = {
    objetivo: ['Reconocer el verbo conjugado de una oración.', 'Encontrar el sujeto: el que concuerda en número y persona con el verbo, aunque vaya después o no esté escrito.', 'Distinguir una oración de un grupo de palabras sin verbo conjugado.'],
    teoria: RL.clase({
      intro: 'La oración tiene un verbo conjugado (que indica persona, número y tiempo). El <b>sujeto</b> es quien concuerda con ese verbo; el resto es el <b>predicado</b>.',
      reglas: [
        { t: '1. Primero, el verbo conjugado', regla: 'Busca la palabra que cambia si cambias el tiempo («hoy», «ayer», «mañana»). Los infinitivos (cantar), gerundios (cantando) y participios (cantado) NO son verbos conjugados.', si: ['Los estudiantes <b>organizaron</b> una feria.'] },
        { t: '2. Luego, el sujeto: la prueba del número', regla: 'Cambia el verbo a singular o plural: lo que también tiene que cambiar es el sujeto.', si: ['Ayer <b>llegaron</b> los libros → Ayer llegó el libro: el sujeto es «los libros».', 'Me <b>gustan</b> las películas → Me gusta la película: el sujeto es «las películas».'], no: ['Creer que «Me» o «A Pedro» son el sujeto de «gustar» o «doler».'] },
        { t: '3. El sujeto puede ir después o no estar escrito', regla: 'Si no aparece, es tácito y se deduce del verbo: «Llegamos tarde» → nosotros.' },
        { t: '4. El sujeto casi nunca lleva preposición', regla: '«En el parque», «a la biblioteca», «de tercero» llevan preposición: no son sujeto. Hay muy pocas excepciones, como «Entre tú y yo lo hicimos».' }
      ]
    }),
    ej: [[0, 3], [1, 2], [2, 5]],
    errores: ['Tomar como sujeto la primera palabra de la oración.', 'Creer que en «Me gustan las películas» el sujeto es «yo».', 'Confundir un infinitivo o un gerundio con un verbo conjugado.', 'Elegir un grupo con preposición («en el parque») como sujeto.'],
    tarjetas: [],
    preguntas: [
      { d: 1, nivel: 'identificacion', kind: 'concepto', tipoTxt: 'Gramática · sujeto', gen: (R, o) => {
        const i = R.int(0, SUJ.length - 1), [t, s, v, no] = SUJ[i];
        return simple(R, o.nopt, `<p>¿Cuál es el sujeto de la oración?</p>${caja(esc(t))}`, s, no.map(x => [x, 'cercano', /^(a|en|de|por|para|con)\s/i.test(x) ? 'Lleva preposición: aquí no puede ser el sujeto.' : 'No concuerda con el verbo «' + v + '».']).concat([['La oración no tiene sujeto.', 'elemento', 'Aquí sí hay sujeto: es lo que concuerda con «' + v + '». Solo oraciones como «Llueve» o «Hay clases» no tienen sujeto.']]), { nivel: 'identificacion', tipo: 'sujeto', tipoTxt: 'Gramática · sujeto', exp: `El verbo conjugado es «${esc(v)}». Lo que concuerda con él es «${esc(s)}».`, extraSol: /tácito/.test(s) ? '' : RL.concordancia(t.split(s).length > 1 ? [t.split(s)[0], { n: s }, t.split(s)[1]] : [t]), pide: 'encuentra quién concuerda con el verbo conjugado.', donde: `ubica el verbo conjugado y cambia su número (singular ↔ plural): lo que también tendría que cambiar es el sujeto.`, key: `n03s:${i}` });
      } },
      { d: 1, nivel: 'identificacion', kind: 'concepto', tipoTxt: 'Gramática · verbo conjugado', gen: (R, o) => {
        const i = R.int(0, SUJ.length - 1), [t, s, v] = SUJ[i];
        const pal = t.replace(/[.,]/g, '').split(' ').filter(w => w.toLowerCase() !== v.toLowerCase() && !/^(el|la|los|las|un|una|de|a|en|por|me|le|mi|mis)$/i.test(w));
        const chicas = t.replace(/[.,]/g, '').split(' ').filter(w => w.toLowerCase() !== v.toLowerCase() && pal.indexOf(w) < 0);
        const no = RL.barajar(R, pal).concat(RL.barajar(R, chicas)).slice(0, 4).map(w => [w, 'elemento', 'No indica persona ni tiempo: no es el verbo conjugado.']);
        return simple(R, o.nopt, `<p>¿Cuál es el verbo conjugado de la oración?</p>${caja(esc(t))}`, v, no, { nivel: 'identificacion', tipo: 'verbo', tipoTxt: 'Gramática · verbo conjugado', exp: `«${esc(v)}» cambia si cambias el tiempo o la persona: es el verbo conjugado.`, pide: 'encuentra la palabra que indica la acción con persona y tiempo.', donde: 'di la oración en otro tiempo (ayer, hoy, mañana): la palabra que cambia es el verbo conjugado.', key: `n03v:${i}` });
      } },
      { d: 2, nivel: 'identificacion', kind: 'problema', tipoTxt: 'Gramática · ¿es oración?', gen: (R, o) => {
        const i = R.int(0, SUJ.length - 1), dis = RL.barajar(R, NOORAC).slice(0, 4);
        return simple(R, o.nopt, '<p>¿Cuál de estas expresiones es una oración completa (tiene un verbo conjugado)?</p>', SUJ[i][0], dis.map(x => [x[0], 'elemento', x[1]]), { nivel: 'identificacion', tipo: 'oracion', tipoTxt: 'Gramática · ¿es oración?', exp: `Solo «${esc(SUJ[i][0].replace(/\.$/, ''))}» tiene un verbo conjugado («${esc(SUJ[i][2])}»).`, pide: 'encuentra la expresión con un verbo conjugado.', donde: 'en cada opción, busca una palabra que indique persona y tiempo. Los infinitivos, gerundios y participios no cuentan.', key: `n03o:${i}:${dis.map(x => NOORAC.indexOf(x)).join('')}` });
      } }
    ]
  };

  // =====================================================================================
  // 0.4 Categorías gramaticales
  // =====================================================================================
  const CATS = { sus: 'Sustantivo', adj: 'Adjetivo', ver: 'Verbo', adv: 'Adverbio', pro: 'Pronombre', pre: 'Preposición', con: 'Conjunción', art: 'Artículo' };
  const CATDEF = { sus: 'nombra personas, animales, cosas, lugares o ideas', adj: 'dice cómo es el sustantivo', ver: 'expresa una acción, un estado o un proceso, y se conjuga', adv: 'modifica al verbo, al adjetivo o a otro adverbio (cómo, cuándo, dónde, cuánto)', pro: 'reemplaza al sustantivo', pre: 'une palabras e introduce un complemento (a, de, en, con, por, para…)', con: 'une palabras u oraciones (y, o, pero, porque…)', art: 'acompaña al sustantivo y lo presenta (el, la, los, las, un, una…)' };
  const CATB = [
    ['La montaña estaba cubierta de nieve.', 'montaña', 'sus', ['nieve', 'cubierta']], ['Compramos unas naranjas muy dulces.', 'dulces', 'adj', ['unas']], ['Los niños corren en el patio.', 'corren', 'ver'], ['Llegó temprano a la clase.', 'temprano', 'adv'],
    ['Ella resolvió el problema sola.', 'Ella', 'pro'], ['Viajamos a Cuenca en bus.', 'a', 'pre', ['en']], ['Quería ir, pero estaba cansado.', 'pero', 'con'], ['El libro está sobre la mesa.', 'El', 'art', ['la']],
    ['La alegría de los niños se contagió.', 'alegría', 'sus', ['niños']], ['Tiene una voz muy suave.', 'suave', 'adj', ['una']], ['Mañana escribiremos el informe.', 'escribiremos', 'ver'], ['Habla demasiado rápido.', 'rápido', 'adv', ['demasiado']],
    ['Nosotros preparamos la exposición.', 'Nosotros', 'pro'], ['Salimos con mis primos.', 'con', 'pre'], ['Estudia porque quiere ingresar a la universidad.', 'porque', 'con'], ['Una tortuga cruzaba el camino.', 'Una', 'art', ['el']],
    ['El cóndor vuela sobre los Andes.', 'cóndor', 'sus', ['Andes']], ['Es un río caudaloso.', 'caudaloso', 'adj', ['un']], ['Siempre llega puntual.', 'Siempre', 'adv', ['puntual']], ['Te llamo esta noche.', 'llamo', 'ver'],
    ['Dame ese cuaderno, por favor.', 'Dame', 'ver'], ['Vivo cerca de la escuela.', 'cerca', 'adv'], ['Compré pan y leche.', 'y', 'con'], ['Trabaja para su familia.', 'para', 'pre']
  ];
  C.ln04 = {
    objetivo: ['Reconocer sustantivos, adjetivos, verbos, adverbios, pronombres, preposiciones, conjunciones y artículos.', 'Usar la función de la palabra en la oración para decidir su clase.'],
    teoria: RL.clase({
      intro: 'Cada palabra cumple un papel en la oración. Saber reconocerlo te ayuda a puntuar, a concordar y a mejorar oraciones.',
      reglas: Object.keys(CATS).map(k => ({ t: CATS[k], regla: cap(CATDEF[k]) + '.' })),
      cierre: 'Truco: una misma palabra puede cambiar de clase según la oración («rápido» es adjetivo en «un auto rápido» y adverbio en «habla rápido»). Decide por lo que hace en ESA oración.'
    }),
    ej: [[0, 2], [0, 9]],
    errores: ['Decidir la clase de palabra sin mirar la oración («rápido» puede ser adjetivo o adverbio).', 'Confundir el artículo «el» con el pronombre «él» (con tilde).', 'Creer que «porque» es preposición: es conjunción.'],
    tarjetas: Object.keys(CATS).map(k => ({ id: 'cat-' + k, fr: CATS[k], re: [cap(CATDEF[k]) + '.'] })),
    preguntas: [
      { d: 1, nivel: 'identificacion', kind: 'concepto', tipoTxt: 'Gramática · clase de palabra', gen: (R, o) => {
        const i = R.int(0, CATB.length - 1), [t, w, k] = CATB[i];
        const no = RL.barajar(R, Object.keys(CATS).filter(x => x !== k)).slice(0, 4).map(x => [CATS[x], 'elemento', `${/^(pre|con)$/.test(x) ? 'Una' : 'Un'} ${CATS[x].toLowerCase()} ${CATDEF[x]}.`]);
        return simple(R, o.nopt, `<p>En la oración, ¿qué clase de palabra es «${esc(w)}»?</p>${caja(esc(t).replace(new RegExp('\\b' + w + '\\b'), `<b>${esc(w)}</b>`))}`, CATS[k], no, { nivel: 'identificacion', tipo: 'categoria', tipoTxt: 'Gramática · clase de palabra', exp: `«${esc(w)}» es ${CATS[k].toLowerCase()}: ${esc(CATDEF[k])}.`, pide: 'di qué clase de palabra es, según lo que hace en esta oración.', donde: 'pregúntate qué hace la palabra: ¿nombra?, ¿dice cómo es algo?, ¿expresa una acción conjugada?, ¿dice cómo, cuándo o dónde?, ¿une?', key: `n04c:${i}` });
      } },
      { d: 2, nivel: 'identificacion', kind: 'problema', tipoTxt: 'Gramática · buscar la clase de palabra', gen: (R, o) => {
        // Sin distractores de la misma clase ni de clase discutible (CATB[i][3]).
        const i = R.int(0, CATB.length - 1), [t, w, k, ex] = CATB[i];
        const pal = t.replace(/[.,]/g, '').split(' ').filter(x => x !== w && !(ex || []).includes(x));
        const no = RL.barajar(R, pal).slice(0, 4).map(x => [x, 'elemento', 'Cumple otra función en la oración.']);
        if (no.length < o.nopt - 1) return null;
        return simple(R, o.nopt, `<p>¿Qué palabra de la oración es ${k === 'pre' || k === 'con' ? 'una' : 'un'} ${CATS[k].toLowerCase()}?</p>${caja(esc(t))}`, w, no, { nivel: 'identificacion', tipo: 'categoria', tipoTxt: 'Gramática · buscar la clase de palabra', exp: `«${esc(w)}» es ${CATS[k].toLowerCase()}: ${esc(CATDEF[k])}.`, pide: `encuentra la palabra que funciona como ${CATS[k].toLowerCase()}.`, donde: `recuerda: ${/^(pre|con)$/.test(k) ? 'una' : 'un'} ${CATS[k].toLowerCase()} ${esc(CATDEF[k])}. Prueba cada palabra con esa definición.`, key: `n04b:${i}` });
      } }
    ]
  };

  // =====================================================================================
  // 0.5 Signos básicos
  // =====================================================================================
  const SB = [
    { ok: '¿Dónde dejaste las llaves?', no: [['Dónde dejaste las llaves?', 'apertura', 'Falta el signo de apertura «¿».'], ['¿Dónde dejaste las llaves.', 'punto', 'La pregunta debe cerrarse con «?».'], ['¿Dónde dejaste las llaves¿', 'punto', 'El signo de cierre es «?».'], ['¿dónde dejaste las llaves?', 'mayus', 'La primera palabra va con mayúscula.']] },
    { ok: '¡Qué lindo día!', no: [['Qué lindo día!', 'apertura', 'Falta el signo de apertura «¡».'], ['¡Qué lindo día.', 'punto', 'La exclamación debe cerrarse con «!».'], ['¡qué lindo día!', 'mayus', 'La primera palabra va con mayúscula.'], ['¡Qué lindo día¡', 'punto', 'El signo de cierre es «!».']] },
    { ok: 'En la mochila llevo cuadernos, lápices, una regla y una calculadora.', no: [['En la mochila llevo cuadernos lápices, una regla y una calculadora.', 'comaenum', 'Falta la coma entre «cuadernos» y «lápices».'], ['En la mochila llevo cuadernos, lápices, una regla, y una calculadora.', 'comay', 'En una enumeración simple no va coma antes de la «y».'], ['En la mochila llevo, cuadernos, lápices, una regla y una calculadora.', 'punto', 'Sobra la coma entre el verbo y lo que lleva.', 'Sobra la coma entre el verbo y su complemento.'], ['En la mochila llevo cuadernos, lápices, una regla y una calculadora', 'punto', 'Falta el punto final.']] },
    { ok: 'Mi prima vive en Loja y estudia en la Universidad Nacional de Loja.', no: [['Mi prima vive en loja y estudia en la Universidad Nacional de Loja.', 'mayus', '«Loja» es nombre propio: va con mayúscula.'], ['mi prima vive en Loja y estudia en la Universidad Nacional de Loja.', 'mayus', 'La primera palabra va con mayúscula.'], ['Mi prima vive en Loja y estudia en la universidad nacional de Loja.', 'mayus', 'El nombre de una institución va con mayúscula inicial en sus palabras significativas.'], ['Mi Prima vive en Loja y estudia en la Universidad Nacional de Loja.', 'mayus', '«prima» es un sustantivo común: va con minúscula.']] },
    { ok: 'El examen será el lunes 3 de marzo.', no: [['El examen será el Lunes 3 de Marzo.', 'mayus', 'Los días y los meses van con minúscula.'], ['El examen será el lunes 3 de Marzo.', 'mayus', 'Los meses van con minúscula.'], ['El examen será el Lunes 3 de marzo.', 'mayus', 'Los días van con minúscula.'], ['el examen será el lunes 3 de marzo.', 'mayus', 'La primera palabra va con mayúscula.']] },
    { ok: 'Terminé la tarea. Ahora voy a descansar.', no: [['Terminé la tarea, ahora voy a descansar.', 'punto', 'Son dos oraciones completas: se separan con punto (o con punto y coma), no con coma.'], ['Terminé la tarea. ahora voy a descansar.', 'mayus', 'Después de punto, mayúscula.'], ['Terminé la tarea ahora voy a descansar.', 'punto', 'Falta el punto entre las dos oraciones.'], ['Terminé la tarea. Ahora voy a descansar', 'punto', 'Falta el punto final.']] },
    { ok: 'Los ecuatorianos celebran el carnaval en febrero o en marzo.', no: [['Los Ecuatorianos celebran el carnaval en febrero o en marzo.', 'mayus', 'Los gentilicios van con minúscula.'], ['Los ecuatorianos celebran el carnaval en Febrero o en Marzo.', 'mayus', 'Los meses van con minúscula.'], ['Los ecuatorianos celebran el carnaval en febrero o en marzo', 'punto', 'Falta el punto final.'], ['los ecuatorianos celebran el carnaval en febrero o en marzo.', 'mayus', 'La primera palabra va con mayúscula.']] },
    { ok: 'Visitamos Otavalo, Ibarra y Cotacachi.', no: [['Visitamos Otavalo, Ibarra, y Cotacachi.', 'comay', 'Sobra la coma antes de la «y».'], ['Visitamos Otavalo Ibarra y Cotacachi.', 'comaenum', 'Falta la coma entre «Otavalo» e «Ibarra».'], ['Visitamos otavalo, ibarra y cotacachi.', 'mayus', 'Los nombres de ciudades van con mayúscula.'], ['Visitamos: Otavalo, Ibarra y Cotacachi.', 'dospuntos', 'Los dos puntos no van entre el verbo y su complemento.']] }
  ];
  C.ln05 = {
    objetivo: ['Usar el punto para cerrar oraciones y la mayúscula después de punto y en nombres propios.', 'Escribir los signos de apertura y de cierre ¿? y ¡!.', 'Separar con comas los elementos de una enumeración, sin coma antes de la «y».', 'Escribir con minúscula los días, los meses y los gentilicios.'],
    teoria: RL.clase({
      intro: 'Estos son los signos que más se usan. Dominarlos es la base de la Unidad 3.',
      reglas: [
        { t: '1. El punto y la mayúscula', regla: 'El punto cierra una oración completa. Después de punto se escribe mayúscula. Por lo general, dos oraciones completas no se unen solo con una coma.', si: ['Terminé la tarea. Ahora voy a descansar.'], no: ['Terminé la tarea, ahora voy a descansar.'] },
        { t: '2. ¿? y ¡!', regla: 'En español, las preguntas y las exclamaciones llevan signo de apertura y de cierre.', si: ['¿Dónde estás?', '¡Qué alegría!'], no: ['Dónde estás?', 'Qué alegría!'] },
        { t: '3. Coma en enumeraciones', regla: 'Separa los elementos de una lista. Antes de la «y» o la «o» final no va coma.', si: ['Compré pan, leche, huevos y frutas.'], no: ['Compré pan, leche, huevos, y frutas.'] },
        { t: '4. Mayúsculas y minúsculas', regla: 'Mayúscula: al inicio, después de punto y en nombres propios (personas, ciudades, instituciones). Minúscula: días, meses, gentilicios y sustantivos comunes.', si: ['el lunes 3 de marzo', 'los ecuatorianos', 'Universidad Nacional de Loja'], no: ['el Lunes 3 de Marzo', 'los Ecuatorianos'] }
      ]
    }),
    ej: [[0, 1], [0, 6]],
    errores: ['Omitir los signos de apertura ¿ y ¡.', 'Escribir coma antes de la «y» final de una enumeración simple.', 'Escribir con mayúscula los días, los meses y los gentilicios.', 'Unir con coma dos oraciones completas.'],
    tarjetas: [],
    preguntas: [
      { d: 1, nivel: 'aplicacion', kind: 'concepto', tipoTxt: 'Aplicación · oración bien escrita', gen: (R, o) => {
        const i = R.int(0, SB.length - 1), e = SB[i];
        const ops = [{ t: esc(e.ok), ok: true }].concat(e.no.map(x => ({ t: RL.mal(x[0]), tag: x[1], por: x[2] })));
        return RL.mc(R, o.nopt, { q: '<p>¿Cuál de estas oraciones está bien escrita?</p>', ops, nivel: 'aplicacion', tipo: 'regla', tipoTxt: 'Aplicación · oración bien escrita', exp: `Correcta: ${RL.cita(e.ok)}.`, pide: 'elige la única oración sin errores de signos ni de mayúsculas.', donde: 'compara las opciones: se diferencian solo en un signo o en una mayúscula. Pregúntate qué regla decide cada diferencia.', key: `n05e:${i}` });
      } },
      { d: 2, nivel: 'identificacion', kind: 'problema', tipoTxt: 'Identificación · qué falla', gen: (R, o) => {
        const i = R.int(0, SB.length - 1), e = SB[i], j = R.int(0, e.no.length - 1), [t, tag, por, nom] = e.no[j];
        const N = { apertura: 'Falta un signo de apertura (¿ o ¡).', punto: 'Hay un problema con el punto o con un signo de cierre.', comaenum: 'Falta una coma en la enumeración.', comay: 'Sobra la coma antes de la «y».', mayus: 'Hay un error de mayúscula o minúscula.', dospuntos: 'Los dos puntos están mal usados.' };
        const no = Object.keys(N).filter(x => x !== tag).map(x => [N[x], 'punto', 'Revisa: esa regla se cumple en la oración.']);
        return simple(R, o.nopt, `<p>¿Qué error tiene la oración?</p>${caja(RL.mal(t))}`, nom || N[tag], RL.barajar(R, no).slice(0, 4), { nivel: 'identificacion', tipo: 'regla', tipoTxt: 'Identificación · qué falla', exp: `${esc(por)} Correcta: ${RL.cita(e.ok)}.`, pide: 'nombra el error de la oración.', donde: 'revisa en orden: mayúscula inicial y de nombres propios, signos de apertura, comas de la enumeración y punto final.', key: `n05q:${i}:${j}` });
      } }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
