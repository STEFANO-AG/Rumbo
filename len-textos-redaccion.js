/* Rumbo · Verbal y Lenguaje · segmentos de Redacción de la PAA (subtema 3.7).
 * La parte de Redacción de la PAA vigente da textos con las oraciones numeradas y pide cinco operaciones: quitar lo que sobra,
 * decirlo en general, unir ideas, agregar con estilo y decirlo de forma indirecta. Segmentos y preguntas originales de Rumbo.
 * «forma: 'oraciones'»: el cuerpo es una lista; cada elemento es una oración numerada desde 1.
 */
(function (root) {
  'use strict';
  const RL = root.RLEN;
  if (!RL) { console.warn('Rumbo: len-textos-redaccion.js necesita len-motor.js antes en index.html.'); return; }
  const SEG = (id, titulo, tema, cuerpo, preguntas, o) => RL.texto(Object.assign({ id, titulo, fuente: 'Segmento original', tipo: 'redaccion', tema, long: 'segmento', forma: 'oraciones', verif: [], cuerpo, preguntas }, o || {}));
  const NUM = l => (l.length === 1 ? 'la oración ' + l[0] : l.length === 2 ? `las oraciones ${l[0]} y ${l[1]}` : `las oraciones ${l.slice(0, -1).join(', ')} y ${l[l.length - 1]}`);
  const base = { sub: 'ln37', estilo: 'PAA' };
  // ops: [correcta, [distractor, etiqueta, por qué no]…]
  const op = ops => ops.map((x, i) => (i ? x : [x]));
  const G = (ns, d, ops, ev, exp) => Object.assign({}, base, { nivel: 'correccion', tipo: 'general', tipoTxt: 'Redacción · decirlo en general', d, q: `¿Qué opción recoge mejor el contenido general de ${NUM(ns)}?`, o: op(ops), ev, exp });
  const Q = (n, d, otras, ev, exp) => Object.assign({}, base, { nivel: 'identificacion', tipo: 'omitir', tipoTxt: 'Redacción · quitar lo que sobra', d, q: '¿Cuál de estas oraciones se puede quitar sin perder información necesaria?', o: [['La oración ' + n]].concat(otras.map(([m, por]) => ['La oración ' + m, 'haceFalta', por])), ev, exp });
  const A = (n, d, ops, ev, exp) => Object.assign({}, base, { nivel: 'correccion', tipo: 'adicion', tipoTxt: 'Redacción · agregar con estilo', d, q: `¿Qué oración, agregada después de la ${n}, enriquece mejor el estilo sin negar lo que dice el texto?`, o: op(ops), ev, exp });
  const I = (idea, d, ops, ev, exp) => Object.assign({}, base, { nivel: 'aplicacion', tipo: 'indirecta', tipoTxt: 'Redacción · decirlo de forma indirecta', d, q: `¿Qué opción expresa mejor, de forma indirecta, que ${idea}?`, o: op(ops), ev, exp });
  const U = (que, d, ops, ev, exp) => Object.assign({}, base, { nivel: 'aplicacion', tipo: 'integrar', tipoTxt: 'Redacción · unir ideas', d, q: `¿Qué opción une mejor las ideas de ${typeof que === 'string' ? que : NUM(que)}?`, o: op(ops), ev, exp });

  // Ejemplo para la clase 3.7 (solo se ve resuelto).
  SEG('xr1', 'El mercado del barrio', 'vida cotidiana', [
    'Los fines de semana, el mercado del barrio se llena de gente.',
    'Llegan familias, turistas y dueños de restaurantes.',
    'Todos buscan frutas frescas y buenos precios.',
    'Hay mucha gente en el mercado los sábados y los domingos.',
    'Al mediodía, casi no se puede caminar entre los puestos.'
  ], [
    Q(4, 1, [[2, 'Es la única que dice quiénes llegan.'], [3, 'Es la única que dice qué buscan.'], [5, 'Es la única que dice qué pasa al mediodía.']], ['Los fines de semana, el mercado del barrio se llena de gente', 'Hay mucha gente en el mercado los sábados y los domingos'], 'La oración 4 repite la 1 con otras palabras: «los fines de semana» son «los sábados y los domingos». Si la quitas, no se pierde ningún dato.'),
    G([2], 1, ['Acude gente muy diversa.', ['Acuden turistas.', 'falta', 'Deja fuera a las familias y a los dueños de restaurantes.'], ['Acude todo el barrio.', 'agrega', 'La oración no dice que vaya todo el barrio.'], ['Acude gente que quiere ahorrar.', 'agrega', 'Eso no está en la oración 2.']], ['Llegan familias, turistas y dueños de restaurantes'], 'Familias, turistas y dueños de restaurantes son personas muy distintas. «Gente muy diversa» las cubre a todas y no agrega nada.'),
    U('todo el segmento', 2, ['Cada fin de semana, gente muy diversa llena el mercado en busca de productos frescos y baratos.', ['Los fines de semana llegan al mercado familias, turistas y dueños de restaurantes.', 'falta', 'No dice qué buscan.'], ['Cada fin de semana, el mercado se llena porque baja sus precios.', 'agrega', 'El texto no dice que bajen los precios ese día.'], ['Al mediodía, la gente se va del mercado porque no puede caminar.', 'agrega', 'El texto no dice que se vayan.']], ['se llena de gente', 'Todos buscan frutas frescas y buenos precios'], 'Haz la lista: cuándo, quiénes, qué pasa y qué buscan. Solo una opción tiene las cuatro ideas y no inventa ninguna.'),
    A(5, 2, ['Los pasillos parecen un río lento de canastas.', ['Los pasillos miden dos metros de ancho.', 'sinestilo', 'Da una medida. No hace más vivo el texto.'], ['A esa hora es difícil caminar por el mercado.', 'repite', 'Dice lo mismo que la oración 5.'], ['A esa hora los pasillos ya están vacíos.', 'contradice', 'El texto dice que casi no se puede caminar.']], ['casi no se puede caminar entre los puestos'], 'Compara los pasillos con un río lento. Ayuda a imaginar a la gente que avanza despacio y no contradice nada.'),
    I('hay mucha gente en el mercado', 2, ['Para avanzar tres pasos, doña Carmen pide permiso cinco veces.', ['En el mercado hay muchísima gente.', 'directa', 'Lo dice con todas sus letras.'], ['Doña Carmen camina sola entre los puestos.', 'opuesto', 'Muestra un mercado casi vacío.'], ['Doña Carmen compra siempre en el mismo puesto.', 'noresponde', 'No dice nada sobre la cantidad de gente.']], ['casi no se puede caminar entre los puestos'], 'No nombra la cantidad de gente: la muestra. Si pide permiso cinco veces para dar tres pasos, hay muchas personas en el camino.')
  ], { ejemplo: true });

  SEG('r01', 'La banda del colegio', 'vida estudiantil', [
    'La banda del colegio ensaya todos los jueves en el patio de atrás.',
    'Vienen estudiantes de octavo, de décimo y de tercero de bachillerato.',
    'Algunos tocan la trompeta, otros el tambor, y dos primos se turnan un viejo saxofón.',
    'Los ensayos se hacen cada jueves detrás del colegio.',
    'El profesor Andrade dirige con una regla de madera, porque perdió la batuta hace años.',
    'Al principio, cada instrumento va por su lado.',
    'El tambor se adelanta, la trompeta entra tarde y el saxofón se queda callado en la parte difícil.',
    'Nadie se enoja: vuelven a empezar.',
    'Al cabo de una hora, la melodía aparece entera.',
    'En ese momento, los vecinos se asoman a las ventanas.',
    'Las personas que viven cerca salen a mirar por sus ventanas.',
    'El año pasado, la banda ganó el concurso de la ciudad.',
    'Con el premio compraron dos trompetas nuevas.',
    'El saxofón, en cambio, sigue siendo el mismo, y nadie quiere cambiarlo.'
  ], [
    G([2], 1, ['Participan estudiantes de distintas edades.', ['Participan los mejores músicos del colegio.', 'agrega', 'La oración no dice qué tan bien tocan.'], ['Participan estudiantes de bachillerato.', 'falta', 'Deja fuera a los de octavo y décimo.'], ['Participan todos los estudiantes del colegio.', 'agrega', 'La oración nombra tres grupos, no a todos.']], ['Vienen estudiantes de octavo, de décimo y de tercero de bachillerato'], 'Octavo, décimo y tercero son cursos muy distintos. Lo que tienen en común es que son estudiantes de varias edades.'),
    Q(4, 1, [[3, 'Es la única que dice qué instrumentos tocan.'], [5, 'Es la única que habla del profesor.'], [8, 'Es la única que dice cómo reaccionan cuando se equivocan.']], ['ensaya todos los jueves en el patio de atrás', 'Los ensayos se hacen cada jueves detrás del colegio'], 'La oración 4 repite la 1: el día (jueves) y el lugar (atrás del colegio). Si la quitas, no se pierde ningún dato.'),
    G([6, 7], 2, ['La banda empieza sin coordinarse.', ['La banda empieza a tocar demasiado tarde.', 'agrega', 'Quien entra tarde es la trompeta, no la banda.'], ['El tambor toca más rápido que los demás.', 'falta', 'Es solo una parte de la oración 7.'], ['Los instrumentos de la banda están dañados.', 'agrega', 'El problema no son los instrumentos: es que no van juntos.']], ['cada instrumento va por su lado', 'El tambor se adelanta, la trompeta entra tarde'], 'Uno se adelanta, otro entra tarde y otro se calla. Todo eso junto es no coordinarse.'),
    A(9, 2, ['Suena redonda, como un plato que por fin dejó de tambalearse.', ['La melodía completa dura cuatro minutos y medio.', 'sinestilo', 'Da un dato, pero no hace más vivo el texto.'], ['Después de una hora, la canción se oye completa.', 'repite', 'Dice lo mismo que la oración 9.'], ['Aun así, cada uno sigue tocando por su lado.', 'contradice', 'Si la melodía aparece entera, ya no va cada uno por su lado.']], ['la melodía aparece entera'], 'Usa un símil: compara la melodía con un plato que deja de tambalearse. Ayuda a sentir que por fin todo encaja.'),
    Q(11, 2, [[8, 'Es la única que dice cómo reaccionan cuando se equivocan.'], [13, 'Es la única que dice en qué usaron el premio.'], [14, 'Es la única que dice qué pasó con el saxofón.']], ['los vecinos se asoman a las ventanas', 'Las personas que viven cerca salen a mirar por sus ventanas'], '«Las personas que viven cerca» son «los vecinos», y «salen a mirar» es «se asoman». La oración 11 repite la 10.'),
    I('los primos le tienen cariño al viejo saxofón', 2, ['Antes de guardarlo, los primos lo limpian y lo envuelven en una manta.', ['Los primos quieren muchísimo a su viejo saxofón.', 'directa', 'Nombra el cariño con todas sus letras.'], ['Los primos esperan el día en que les den una trompeta.', 'opuesto', 'Muestra que preferirían otro instrumento.'], ['El saxofón es el instrumento más viejo de la banda.', 'noresponde', 'Habla de la edad del saxofón, no de lo que sienten.']], ['nadie quiere cambiarlo'], 'No dice la palabra «cariño». La deja ver en un gesto: lo limpian y lo abrigan como a algo valioso.'),
    U([12, 13, 14], 3, ['Con el premio del concurso, la banda compró trompetas, pero conservó su viejo saxofón.', ['El año pasado, la banda ganó el concurso de la ciudad y compró dos trompetas nuevas.', 'falta', 'No dice qué pasó con el saxofón.'], ['La banda ganó el concurso de la ciudad y cambió todos sus instrumentos viejos.', 'contradice', 'El saxofón sigue siendo el mismo.'], ['Gracias a sus dos trompetas nuevas, la banda ganó el concurso de la ciudad.', 'causainv', 'Fue al revés: primero ganó y después compró las trompetas.']], ['la banda ganó el concurso de la ciudad', 'Con el premio compraron dos trompetas nuevas', 'El saxofón, en cambio, sigue siendo el mismo'], 'Hay tres ideas: ganaron un premio, compraron trompetas y no cambiaron el saxofón. La opción correcta tiene las tres.')
  ]);

  SEG('r02', 'El oficio de una abeja', 'ciencia', [
    'En verano, una abeja obrera vive alrededor de un mes.',
    'En ese tiempo cambia varias veces de oficio.',
    'Primero limpia las celdas del panal.',
    'Después alimenta a las larvas, guarda el néctar y vigila la entrada.',
    'Solo al final de su vida sale a buscar flores.',
    'Las salidas en busca de flores ocurren en la última etapa de su vida.',
    'Cuando encuentra un buen lugar, vuelve a la colmena y baila.',
    'Con el ángulo del baile indica hacia dónde hay que volar.',
    'Cuanto más dura cada recorrido del baile, más lejos están las flores.',
    'Las demás la siguen en la oscuridad, tocándola con las antenas.',
    'Luego salen y encuentran el lugar.',
    'Una sola abeja produce en toda su vida menos de una cucharadita de miel.',
    'Un frasco necesita el trabajo de miles.',
    'Para llenar un frasco hacen falta miles de abejas.'
  ], [
    G([3, 4, 5], 2, ['La obrera cumple tareas distintas según su edad.', ['La obrera se ocupa de cuidar a las crías.', 'falta', 'Es solo una de las tareas.'], ['La obrera elige la tarea que mejor le sale.', 'agrega', 'El texto no dice que elija.'], ['La obrera trabaja sin descansar ni un día.', 'agrega', 'El texto no habla de descanso.']], ['Primero limpia las celdas del panal', 'Solo al final de su vida sale a buscar flores'], '«Primero», «después» y «al final de su vida» marcan etapas. En cada una hace un trabajo distinto.'),
    Q(6, 1, [[1, 'Es la única que dice cuánto vive.'], [4, 'Es la única que habla de las larvas y de la entrada.'], [7, 'Es la única que cuenta que vuelve y baila.']], ['Solo al final de su vida sale a buscar flores', 'Las salidas en busca de flores ocurren en la última etapa de su vida'], '«Al final de su vida» y «en la última etapa de su vida» dicen lo mismo. La oración 6 repite la 5.'),
    U([8, 9], 2, ['El baile comunica la dirección y la distancia de las flores.', ['El baile comunica hacia dónde hay que volar.', 'falta', 'Deja fuera la distancia.'], ['El baile dura más cuando hay más flores.', 'agrega', 'La duración indica la distancia, no la cantidad.'], ['La distancia se indica con el ángulo del baile.', 'contradice', 'El ángulo indica la dirección. La distancia se indica con la duración.']], ['Con el ángulo del baile indica hacia dónde hay que volar', 'más lejos están las flores'], 'La oración 8 habla de la dirección. La 9 habla de la distancia. La opción correcta nombra las dos.'),
    A(10, 2, ['El baile es un mapa dibujado en la oscuridad.', ['Cada antena está formada por varias partes.', 'sinestilo', 'Es un dato de anatomía. No hace más vivo el texto.'], ['Las otras abejas van detrás de la que baila.', 'repite', 'Ya lo dice la oración 10.'], ['Casi ninguna abeja le presta atención.', 'contradice', 'El texto dice que las demás la siguen.']], ['Las demás la siguen en la oscuridad'], 'Es una metáfora: llama «mapa» al baile. Es exacta, porque el baile dice adónde ir, y hace más vivo el texto.'),
    I('las flores estaban lejos', 3, ['La abeja alargó cada recorrido de su baile.', ['Las flores estaban a mucha distancia.', 'directa', 'Lo dice con todas sus letras.'], ['La abeja hizo recorridos muy cortos.', 'opuesto', 'Según la oración 9, eso indicaría que estaban cerca.'], ['La abeja cambió el ángulo de su baile.', 'noresponde', 'El ángulo indica la dirección, no la distancia.']], ['Cuanto más dura cada recorrido del baile, más lejos están las flores'], 'No dice «lejos». Lo muestra con el baile: la oración 9 explica que, cuanto más dura, más lejos están.'),
    Q(14, 1, [[10, 'Es la única que dice cómo reciben el mensaje las demás.'], [11, 'Es la única que cuenta el resultado del baile.'], [12, 'Es la única que dice cuánta miel hace una abeja.']], ['Un frasco necesita el trabajo de miles', 'Para llenar un frasco hacen falta miles de abejas'], 'La oración 14 repite la 13: un frasco y miles de abejas. Si la quitas, no se pierde nada.'),
    G([12, 13], 2, ['La miel es el resultado de un trabajo colectivo.', ['Una abeja hace muy poca miel en su vida.', 'falta', 'Solo recoge la oración 12.'], ['La miel es un alimento difícil de conseguir.', 'agrega', 'El texto no habla de conseguirla ni de su precio.'], ['Una abeja llena un frasco si vive lo suficiente.', 'contradice', 'Una sola produce menos de una cucharadita.']], ['menos de una cucharadita de miel', 'el trabajo de miles'], 'Una abeja hace muy poco y miles llenan un frasco. En general: la miel la hacen entre todas.')
  ]);

  SEG('r03', 'La primera semana de Mateo', 'vida estudiantil', [
    'Mateo llegó a la ciudad un domingo por la tarde, con dos maletas y una olla.',
    'El cuarto de la residencia tenía una cama, una mesa y una ventana que daba a un muro.',
    'La primera noche casi no durmió.',
    'Extrañaba el ruido del río, el olor del café de su madre y la voz de sus hermanos.',
    'El lunes se perdió dos veces antes de encontrar el aula.',
    'El martes entró a la clase equivocada y se quedó veinte minutos por vergüenza.',
    'El miércoles se subió a un bus que iba en la otra dirección.',
    'El jueves se animó a preguntar.',
    'Una compañera, Inés, le dibujó un mapa en una servilleta.',
    'Fue Inés quien le hizo ese dibujo para que se orientara.',
    'El viernes, Mateo llegó antes que todos y guardó un puesto para ella.',
    'El domingo siguiente estrenó la olla.',
    'Hizo arroz para cuatro.',
    'Cocinó una cantidad de arroz suficiente para cuatro personas.'
  ], [
    G([4], 1, ['Extrañaba su casa y a su familia.', ['Extrañaba el café de su madre.', 'falta', 'Es solo una de las tres cosas.'], ['Quería dejar la universidad.', 'agrega', 'Extrañar no es lo mismo que querer irse.'], ['Extrañaba a sus amigos del colegio.', 'agrega', 'La oración no habla de amigos.']], ['Extrañaba el ruido del río, el olor del café de su madre y la voz de sus hermanos'], 'El río, el café de su madre y la voz de sus hermanos son partes de lo mismo: su casa y su familia.'),
    A(2, 2, ['Parecía una caja de zapatos con luz eléctrica.', ['La mesa del cuarto medía un metro de largo.', 'sinestilo', 'Da una medida, pero no hace más vivo el texto.'], ['En ese cuarto había una cama y también una mesa.', 'repite', 'Ya lo dice la oración 2.'], ['Desde la cama se veían las montañas nevadas.', 'contradice', 'La ventana daba a un muro.']], ['una cama, una mesa y una ventana que daba a un muro'], 'Compara el cuarto con una caja de zapatos. Con pocas palabras muestra que era pequeño y cerrado.'),
    G([5, 6, 7], 2, ['Los primeros días le costó orientarse.', ['Los primeros días faltó a todas las clases.', 'agrega', 'El texto no dice que faltara a todas.'], ['El lunes tardó en encontrar el aula.', 'falta', 'Solo recoge la oración 5.'], ['En la ciudad, los buses no son puntuales.', 'agrega', 'Se subió al bus equivocado. No se habla de puntualidad.']], ['se perdió dos veces', 'entró a la clase equivocada', 'un bus que iba en la otra dirección'], 'Se pierde, entra a otra clase y toma el bus contrario. Las tres cosas muestran que todavía no se orienta.'),
    Q(10, 1, [[3, 'Es la única que dice cómo pasó la primera noche.'], [8, 'Es la única que cuenta que preguntó.'], [5, 'Es la única que cuenta qué pasó el lunes.']], ['Una compañera, Inés, le dibujó un mapa en una servilleta', 'Fue Inés quien le hizo ese dibujo'], 'La oración 9 ya dice que Inés le dibujó un mapa. La 10 lo repite.'),
    I('Mateo ya no se siente solo', 3, ['Esa noche tuvo que pedir prestadas dos sillas.', ['Mateo dejó por fin de sentirse solo.', 'directa', 'Lo dice con todas sus letras.'], ['Mateo comió frente a la ventana, mirando el muro.', 'opuesto', 'Muestra a alguien que come solo.'], ['El arroz tardó veinte minutos en estar listo.', 'noresponde', 'No dice nada sobre la compañía.']], ['Hizo arroz para cuatro'], 'Si hacen falta más sillas, hay invitados. La compañía se ve en la escena, sin nombrarla.'),
    Q(14, 1, [[1, 'Es la única que dice cuándo llegó y qué llevaba.'], [12, 'Es la única que cuenta cuándo usó la olla.'], [11, 'Es la única que cuenta qué hizo el viernes.']], ['Hizo arroz para cuatro', 'Cocinó una cantidad de arroz suficiente para cuatro personas'], 'La oración 13 dice lo mismo en cuatro palabras. La 14 no agrega ningún dato.'),
    U('todo el segmento', 3, ['Mateo empezó perdido y lejos de casa, pero se animó a preguntar y encontró amigos.', ['Mateo llegó con dos maletas y una olla, se perdió varias veces y entró a otra clase.', 'falta', 'Se queda en el comienzo. Falta el cambio desde el jueves.'], ['Mateo hizo amigos desde el primer día y nunca llegó a sentirse lejos de su casa.', 'contradice', 'La primera noche casi no durmió y extrañaba a su familia.'], ['Mateo aprendió a cocinar gracias a Inés, que le regaló una olla y le dio la receta.', 'agrega', 'La olla era suya y el texto no habla de una receta.']], ['casi no durmió', 'se animó a preguntar', 'Hizo arroz para cuatro'], 'El segmento tiene un antes (extraña su casa y se pierde), un cambio (pregunta) y un después (tiene compañía). La opción correcta tiene los tres.')
  ]);

  SEG('r04', 'Basura alrededor de la Tierra', 'ciencia', [
    'Alrededor de la Tierra giran miles de satélites.',
    'También giran tornillos, pedazos de cohetes, trozos de pintura y satélites que ya no funcionan.',
    'A todo eso se le llama basura espacial.',
    '«Basura espacial» es el nombre que recibe ese conjunto.',
    'En las órbitas bajas, los pedazos se mueven a más de siete kilómetros por segundo.',
    'A esa velocidad, un tornillo puede perforar una pared de metal.',
    'Cada choque produce pedazos nuevos.',
    'Esos pedazos pueden chocar con otros.',
    'Por eso la basura puede aumentar aunque no se lance nada más.',
    'Las agencias espaciales siguen con radares los objetos más grandes.',
    'Cuando hay peligro, mueven los satélites para esquivarlos.',
    'Con radares se vigilan los objetos de mayor tamaño.',
    'Algunos equipos prueban redes, brazos mecánicos e imanes para limpiar la órbita.',
    'Ninguna de esas soluciones se usa todavía a gran escala.'
  ], [
    G([2], 1, ['También giran objetos que ya no sirven.', ['También giran pedazos de cohetes.', 'falta', 'Es solo uno de los cuatro ejemplos.'], ['También giran rocas que vienen del espacio.', 'agrega', 'Todos los ejemplos son objetos hechos por personas.'], ['También giran objetos que caerán a la Tierra.', 'agrega', 'La oración no dice que vayan a caer.']], ['tornillos, pedazos de cohetes, trozos de pintura y satélites que ya no funcionan'], 'Pregúntate qué tienen en común un tornillo suelto, un pedazo de cohete y un satélite que no funciona: ya no sirven.'),
    Q(4, 1, [[5, 'Es la única que da la velocidad.'], [7, 'Es la única que dice qué pasa en un choque.'], [9, 'Es la única que dice por qué puede aumentar la basura.']], ['A todo eso se le llama basura espacial', '«Basura espacial» es el nombre que recibe ese conjunto'], 'La oración 3 ya da el nombre. La 4 lo vuelve a dar.'),
    A(6, 2, ['En órbita, hasta una tuerca se comporta como una bala.', ['Los tornillos suelen ser de acero o de titanio.', 'sinestilo', 'Es un dato sobre el material. No hace más vivo el texto.'], ['Un tornillo a esa velocidad puede romper metal.', 'repite', 'Ya lo dice la oración 6.'], ['Por eso los objetos pequeños no causan daños.', 'contradice', 'La oración 6 dice que hasta un tornillo puede perforar metal.']], ['un tornillo puede perforar una pared de metal'], 'Es un símil: compara una tuerca con una bala. Ayuda a imaginar la fuerza del golpe sin contradecir nada.'),
    U([7, 8, 9], 3, ['Los choques generan más basura, y esa basura puede provocar nuevos choques.', ['La basura puede aumentar aunque no se lance ningún satélite más.', 'falta', 'Da el resultado, pero no explica cómo ocurre.'], ['Cada lanzamiento deja basura nueva, que después choca con otros satélites.', 'agrega', 'Las oraciones hablan de choques, no de lanzamientos.'], ['Los pedazos nuevos son cada vez más pequeños, hasta que desaparecen.', 'agrega', 'El texto no dice que se achiquen ni que desaparezcan.']], ['Cada choque produce pedazos nuevos', 'Esos pedazos pueden chocar con otros'], 'Es una cadena: choque, pedazos nuevos, otro choque. La opción correcta muestra el ida y vuelta.'),
    Q(12, 2, [[11, 'Es la única que dice qué hacen cuando hay peligro.'], [13, 'Es la única que dice qué se prueba para limpiar.'], [14, 'Es la única que aclara que aún no se usan a gran escala.']], ['siguen con radares los objetos más grandes', 'Con radares se vigilan los objetos de mayor tamaño'], '«Más grandes» y «de mayor tamaño» son lo mismo. La oración 12 repite la 10.'),
    G([13], 2, ['Se ensayan distintas formas de retirar la basura.', ['Se usan redes para atrapar la basura.', 'falta', 'Es solo una de las tres formas.'], ['Ya se limpió una buena parte de la órbita.', 'contradice', 'Son pruebas, y ninguna se usa a gran escala.'], ['Se ensayan distintas formas de evitar los choques.', 'noresponde', 'De esquivar habla la oración 11. La 13 habla de limpiar.']], ['prueban redes, brazos mecánicos e imanes para limpiar la órbita'], 'Redes, brazos e imanes son «distintas formas». «Prueban» es «se ensayan» y «limpiar» es «retirar la basura».'),
    I('quienes manejan los satélites viven pendientes del peligro', 3, ['En la sala de control, nadie apaga el teléfono ni para dormir.', ['Quienes manejan los satélites viven preocupados por los choques.', 'directa', 'Lo dice con todas sus letras.'], ['En la sala de control, las noches pasan sin que suene un aviso.', 'opuesto', 'Muestra tranquilidad.'], ['En la sala de control hay seis pantallas y doce sillas.', 'noresponde', 'Describe la sala, no cómo vive la gente.']], ['Cuando hay peligro, mueven los satélites para esquivarlos'], 'Dejar el teléfono encendido hasta para dormir es lo que hace quien espera un aviso importante. La preocupación se ve sin nombrarla.')
  ]);

  SEG('r05', 'El taller de don Julio', 'oficios', [
    'Don Julio arregla zapatos en la misma esquina desde hace cuarenta años.',
    'Su taller mide lo que mide un ascensor.',
    'De las paredes cuelgan suelas, cordones, hormas y latas de betún.',
    'Don Julio trabaja con la radio encendida y los lentes en la punta de la nariz.',
    'Conoce a sus clientes por los pies.',
    'Sabe quién camina torcido, quién arrastra el talón y quién dejó de bailar.',
    'Lleva cuatro décadas reparando calzado en esa esquina.',
    'Cuando alguien trae unos zapatos muy gastados, los mira por debajo antes de hablar.',
    '«Estos han caminado mucho», dice, y sonríe.',
    'Nunca dice que no tienen arreglo.',
    'Hace poco abrieron enfrente una tienda de zapatos baratos.',
    'Muchos vecinos compran ahí y botan el par cuando se daña.',
    'Aun así, cada mañana hay alguien esperando a que don Julio levante la puerta.',
    'Todos los días, antes de que abra, ya hay gente que lo espera.'
  ], [
    A(2, 2, ['Cuando entra un cliente, tiene que salir una silla.', ['El piso del taller es de cemento gris.', 'sinestilo', 'Da un dato del piso. No aprovecha la imagen del ascensor.'], ['El taller de don Julio es un lugar pequeño.', 'repite', 'Ya se entiende por la oración 2.'], ['Adentro caben veinte personas sentadas.', 'contradice', 'En un ascensor no caben veinte personas sentadas.']], ['Su taller mide lo que mide un ascensor'], 'Exagera con humor lo pequeño que es el taller. Hace más vivo el texto y va en la misma línea de la oración 2.'),
    G([3], 1, ['El taller está lleno de materiales para reparar zapatos.', ['El taller tiene cordones y betún para vender.', 'falta', 'Nombra solo una parte, y el texto no dice que los venda.'], ['El taller está sucio y desordenado.', 'agrega', 'La oración no dice que haya desorden.'], ['En el taller se fabrican zapatos nuevos.', 'agrega', 'Don Julio arregla zapatos. No se dice que los fabrique.']], ['cuelgan suelas, cordones, hormas y latas de betún'], 'Suelas, cordones, hormas y betún sirven para lo mismo: reparar y cuidar zapatos.'),
    G([6], 2, ['Reconoce las costumbres de cada cliente.', ['Reconoce a los clientes que caminan torcido.', 'falta', 'Es solo uno de los tres ejemplos.'], ['Reconoce la marca y el precio de cada par.', 'agrega', 'La oración no habla de marcas ni de precios.'], ['Reconoce las enfermedades de cada cliente.', 'agrega', 'Dejar de bailar o arrastrar el talón no es una enfermedad según el texto.']], ['quién camina torcido, quién arrastra el talón y quién dejó de bailar'], 'Cómo camina alguien y si baila son costumbres. Don Julio las descubre en los zapatos.'),
    Q(7, 1, [[2, 'Es la única que dice cómo es de grande el taller.'], [4, 'Es la única que dice cómo trabaja.'], [10, 'Es la única que dice que siempre acepta el arreglo.']], ['en la misma esquina desde hace cuarenta años', 'Lleva cuatro décadas reparando calzado en esa esquina'], '«Cuatro décadas» son «cuarenta años» y «reparar calzado» es «arreglar zapatos». La oración 7 repite la 1.'),
    I('don Julio le tiene cariño a su oficio', 2, ['Antes de entregar un par, le pasa la mano como a un gato dormido.', ['Don Julio quiere muchísimo el trabajo que hace.', 'directa', 'Lo dice con todas sus letras.'], ['Don Julio entrega los zapatos sin mirarlos y cuenta las horas.', 'opuesto', 'Muestra a alguien que quiere irse.'], ['Don Julio tarda dos días en cambiar una suela.', 'noresponde', 'Dice cuánto tarda, no lo que siente.']], ['Estos han caminado mucho'], 'El gesto lo muestra: nadie acaricia algo que no le importa. No hace falta decir «cariño».'),
    Q(14, 1, [[8, 'Es la única que dice qué hace con los zapatos gastados.'], [11, 'Es la única que habla de la tienda nueva.'], [12, 'Es la única que dice qué hacen muchos vecinos.']], ['cada mañana hay alguien esperando a que don Julio levante la puerta', 'antes de que abra, ya hay gente que lo espera'], 'Las oraciones 13 y 14 dicen que cada día hay gente que espera a que abra. La 14 no agrega nada.'),
    U([11, 12, 13], 3, ['Aunque muchos prefieren la tienda barata de enfrente, don Julio conserva clientes.', ['Enfrente abrieron una tienda de zapatos baratos, donde compran muchos vecinos.', 'falta', 'No dice qué pasa con don Julio.'], ['La tienda barata de enfrente dejó sin clientes a don Julio en poco tiempo.', 'contradice', 'Cada mañana todavía hay alguien que lo espera.'], ['Los vecinos compran en la tienda porque don Julio ya no quiere atenderlos.', 'agrega', 'El texto no dice eso. Compran ahí y don Julio sigue atendiendo.']], ['una tienda de zapatos baratos', 'Muchos vecinos compran ahí', 'cada mañana hay alguien esperando'], '«Aun así» une dos ideas opuestas: la tienda atrae a muchos, pero don Julio sigue teniendo clientes. «Aunque» conserva ese contraste.')
  ]);

  SEG('r06', 'El camino de los incas', 'historia', [
    'El Qhapaq Ñan fue la red de caminos del Imperio inca.',
    'Pasaba por desiertos, valles, selvas y montañas de más de cinco mil metros.',
    'Según la Unesco, sumaba unos treinta mil kilómetros.',
    'Hoy sus tramos se reparten entre Colombia, Ecuador, Perú, Bolivia, Chile y Argentina.',
    'Los incas no usaban ruedas ni caballos para transportarse.',
    'Las cargas viajaban a pie o a lomo de llama.',
    'Los mensajes viajaban con corredores llamados chasquis.',
    'Cada chasqui corría un tramo corto y entregaba el recado al siguiente.',
    'El recado pasaba de un corredor a otro, y cada uno hacía solo una parte de la ruta.',
    'Así, una noticia llegaba mucho antes que un caminante.',
    'Junto al camino había tambos, posadas donde se guardaban comida y ropa.',
    'En 2014, la Unesco declaró el Qhapaq Ñan Patrimonio Mundial.',
    'La petición la hicieron juntos los seis países.',
    'Los seis países presentaron la solicitud en conjunto.'
  ], [
    G([2], 1, ['Atravesaba terrenos muy diferentes.', ['Atravesaba montañas muy altas.', 'falta', 'Deja fuera los desiertos, los valles y las selvas.'], ['Atravesaba lugares donde no vivía nadie.', 'agrega', 'La oración no habla de quién vivía ahí.'], ['Rodeaba las zonas frías y las secas.', 'contradice', 'Pasaba por montañas y desiertos: no los rodeaba.']], ['Pasaba por desiertos, valles, selvas y montañas'], 'Un desierto, una selva y una montaña se parecen poco. Lo que tienen en común es que son terrenos, y muy distintos.'),
    G([4], 1, ['Hoy sus restos están en varios países de Sudamérica.', ['Hoy sus restos están en el Ecuador y el Perú.', 'falta', 'Son solo dos de los seis países.'], ['Hoy sus restos están en toda América.', 'agrega', 'Son seis países, no todo el continente.'], ['Hoy sus restos están abandonados y nadie los visita.', 'agrega', 'La oración no dice en qué estado están.']], ['entre Colombia, Ecuador, Perú, Bolivia, Chile y Argentina'], 'Los seis países son sudamericanos. «Varios países de Sudamérica» los cubre a todos sin agregar otros.'),
    Q(9, 2, [[1, 'Es la única que dice qué era el Qhapaq Ñan.'], [7, 'Es la única que da el nombre de los corredores.'], [10, 'Es la única que dice qué se lograba.']], ['Cada chasqui corría un tramo corto y entregaba el recado al siguiente', 'El recado pasaba de un corredor a otro'], 'Las oraciones 8 y 9 dicen que cada corredor hace una parte y pasa el recado. La 9 no agrega nada.'),
    U([7, 8, 10], 3, ['Gracias a los relevos de los chasquis, una noticia llegaba mucho antes que un caminante.', ['Los chasquis eran corredores que llevaban los mensajes por los caminos del Imperio inca.', 'falta', 'No dice que se relevaban ni qué se lograba.'], ['Cada chasqui llevaba la noticia por todo el camino y llegaba antes que un caminante.', 'contradice', 'Cada uno corría solo un tramo corto.'], ['Los chasquis descansaban en los tambos y por eso las noticias llegaban muy rápido.', 'agrega', 'La rapidez se debía a los relevos. El texto no dice que descansaran ahí.']], ['corredores llamados chasquis', 'entregaba el recado al siguiente', 'una noticia llegaba mucho antes que un caminante'], 'Hay tres ideas: los corredores, el relevo y el resultado. La opción correcta tiene las tres.'),
    A(10, 2, ['El camino era una cuerda tensa por la que corría la voz del imperio.', ['Un caminante avanza unos cinco kilómetros en una hora.', 'sinestilo', 'Es un dato útil para calcular, pero no hace más vivo el texto.'], ['Las noticias viajaban más rápido que una persona a pie.', 'repite', 'Ya lo dice la oración 10.'], ['Por eso los mensajes solían llegar cuando ya no importaban.', 'contradice', 'El texto dice que llegaban pronto.']], ['una noticia llegaba mucho antes que un caminante'], 'Es una metáfora: el camino como una cuerda por la que corre una voz. Ayuda a imaginar la rapidez del mensaje.'),
    I('los caminos estaban bien construidos', 2, ['Siglos después, hay campesinos que todavía llevan sus animales por esas piedras.', ['Los incas construyeron caminos de muy buena calidad para todo su imperio.', 'directa', 'Lo dice con todas sus letras.'], ['Pocos años después, la lluvia ya se había llevado las piedras del camino.', 'opuesto', 'Muestra un camino que duró poco.'], ['Los caminos cruzaban ríos con puentes hechos de fibras vegetales.', 'noresponde', 'Dice de qué eran los puentes, no si el camino era bueno.']], ['Hoy sus tramos se reparten entre'], 'Si después de siglos todavía se usa, estaba bien hecho. La calidad se deduce, no se nombra.'),
    Q(14, 1, [[3, 'Es la única que dice cuánto medía la red.'], [11, 'Es la única que habla de los tambos.'], [12, 'Es la única que da el año y el reconocimiento.']], ['La petición la hicieron juntos los seis países', 'Los seis países presentaron la solicitud en conjunto'], '«Petición» es «solicitud» y «juntos» es «en conjunto». La oración 14 repite la 13.')
  ], { verif: ['UNESCO, Centro del Patrimonio Mundial, «Qhapaq Ñan, Sistema Vial Andino», ref. 1459 (inscrito en 2014 por seis países; unos 30 000 km)'] });

  SEG('r07', 'Aprender a flotar', 'superación', [
    'Rosa aprendió a nadar a los sesenta años.',
    'De niña vio cómo el río se llevaba un puente, y desde entonces le tuvo miedo al agua.',
    'Sus nietos le regalaron un gorro, unos lentes y diez clases.',
    'El primer día se quedó sentada en el borde, con los pies en el agua.',
    'El segundo bajó un escalón.',
    'El tercero metió la cara y salió tosiendo.',
    'Esa primera vez no entró a la piscina: permaneció sentada en el borde.',
    'En la quinta clase, la instructora la soltó sin avisarle.',
    'Rosa flotó.',
    'Duró tres segundos y se puso de pie, furiosa y feliz.',
    'En la décima clase cruzó la piscina.',
    'Tragó bastante agua en el camino.',
    'Nadie había tardado tanto en cruzarla, pero todos aplaudieron.',
    'Cuando llegó al otro lado, la gente la aplaudió.'
  ], [
    G([3], 1, ['Sus nietos le regalaron lo necesario para empezar.', ['Sus nietos le regalaron ropa para la piscina.', 'falta', 'Deja fuera las clases, que son lo más importante.'], ['Sus nietos la obligaron a aprender a nadar.', 'agrega', 'Le hicieron un regalo. No se dice que la obligaran.'], ['Sus nietos le enseñaron a nadar en diez días.', 'contradice', 'Las clases las da una instructora.']], ['un gorro, unos lentes y diez clases'], 'Gorro, lentes y clases sirven para lo mismo: empezar a nadar.'),
    G([4, 5, 6], 2, ['Rosa avanzó poco a poco.', ['Rosa aprendió a meter la cara.', 'falta', 'Solo recoge la oración 6.'], ['Rosa quiso abandonar las clases.', 'agrega', 'El texto no dice que quisiera irse.'], ['Rosa avanzó más que los demás.', 'agrega', 'No se la compara con otras personas en estas oraciones.']], ['El primer día se quedó sentada en el borde', 'El segundo bajó un escalón', 'El tercero metió la cara'], 'Un día se sienta, otro baja un escalón y otro mete la cara. Cada día llega un poco más lejos.'),
    Q(7, 1, [[2, 'Es la única que explica de dónde viene su miedo.'], [5, 'Es la única que cuenta el segundo día.'], [8, 'Es la única que cuenta que la soltaron.']], ['El primer día se quedó sentada en el borde', 'permaneció sentada en el borde'], '«El primer día» es «esa primera vez», y las dos dicen que se quedó sentada en el borde. La oración 7 repite la 4.'),
    A(9, 2, ['Por un momento fue una hoja sobre el agua.', ['La piscina tenía veinticinco metros de largo.', 'sinestilo', 'Da una medida, pero no hace más vivo el momento.'], ['Rosa se mantuvo un rato sobre el agua.', 'repite', 'Eso es flotar: ya lo dice la oración 9.'], ['Rosa se hundió enseguida hasta el fondo.', 'contradice', 'El texto dice que flotó.']], ['Rosa flotó'], 'Es una metáfora: llama «hoja» a Rosa. Muestra lo liviana que se sintió y no contradice nada.'),
    I('Rosa tenía miedo el primer día', 2, ['Se agarró del borde hasta que los dedos se le pusieron blancos.', ['Al ver la piscina, Rosa sintió muchísimo miedo.', 'directa', 'Nombra el miedo con todas sus letras.'], ['Al llegar, se lanzó al agua de un salto y se rio.', 'opuesto', 'Muestra a alguien sin miedo.'], ['Se puso el gorro azul que le regalaron sus nietos.', 'noresponde', 'Dice qué usó, no cómo se sentía.']], ['se quedó sentada en el borde', 'le tuvo miedo al agua'], 'Apretar el borde hasta que los dedos se ponen blancos es un gesto de miedo. Se ve sin nombrarlo.'),
    Q(14, 2, [[10, 'Es la única que dice cuánto flotó y cómo se sintió.'], [11, 'Es la única que cuenta que cruzó la piscina.'], [12, 'Es la única que dice que tragó agua.']], ['todos aplaudieron', 'la gente la aplaudió'], 'El aplauso ya está en la oración 13. La 14 lo repite.'),
    U('todo el segmento', 3, ['A los sesenta años, Rosa venció su miedo al agua y aprendió a nadar paso a paso.', ['De niña, Rosa vio cómo el río se llevaba un puente y le tuvo miedo al agua.', 'falta', 'Se queda en el origen del miedo. Falta lo que logró.'], ['A los sesenta años, Rosa aprendió a nadar en una sola clase con su instructora.', 'contradice', 'Fueron diez clases.'], ['Rosa aprendió a nadar a los sesenta años para enseñarles a sus nietos.', 'agrega', 'El texto no dice que fuera para enseñarles.']], ['Rosa aprendió a nadar a los sesenta años', 'le tuvo miedo al agua', 'En la décima clase cruzó la piscina'], 'Las ideas son: su edad, su miedo, el avance poco a poco y el logro. La opción correcta las tiene todas.')
  ]);

  SEG('r08', 'Papel que vuelve a ser papel', 'ambiente', [
    'El papel usado puede convertirse otra vez en papel.',
    'En la planta, primero separan los cuadernos, las cajas y los periódicos.',
    'Después los mezclan con agua en un tanque enorme, hasta formar una pasta.',
    'Unos filtros retiran las grapas, los plásticos y los restos de pegamento.',
    'La pasta se lava para quitarle la tinta.',
    'Luego se extiende en una capa delgada, se prensa y se seca.',
    'La tinta se elimina al lavar la pasta.',
    'Al final sale un rollo del tamaño de un automóvil.',
    'El proceso suele gastar menos agua y menos energía que fabricar papel nuevo.',
    'Pero no se puede repetir para siempre.',
    'En cada vuelta, las fibras se rompen y se acortan.',
    'Después de unas cinco a siete vueltas, ya no sirven para hacer papel.',
    'Las fibras se vuelven más cortas cada vez que se reciclan.',
    'Por eso siempre hace falta agregar fibra nueva.'
  ], [
    G([4], 1, ['Unos filtros quitan lo que no es papel.', ['Unos filtros quitan las grapas.', 'falta', 'Deja fuera los plásticos y el pegamento.'], ['Unos filtros quitan el papel de mala calidad.', 'agrega', 'Los filtros retiran otras cosas, no papel.'], ['Unos filtros quitan la tinta de la pasta.', 'noresponde', 'De la tinta habla la oración 5, y se quita al lavar.']], ['retiran las grapas, los plásticos y los restos de pegamento'], 'Grapas, plásticos y pegamento tienen algo en común: vienen con el papel, pero no son papel.'),
    Q(7, 1, [[3, 'Es la única que dice cómo se forma la pasta.'], [6, 'Es la única que dice cómo se hace la hoja.'], [8, 'Es la única que dice qué sale al final.']], ['La pasta se lava para quitarle la tinta', 'La tinta se elimina al lavar la pasta'], 'Las oraciones 5 y 7 dicen lo mismo en otro orden: se lava la pasta y sale la tinta.'),
    A(8, 2, ['Nadie diría que ayer fue una montaña de deberes viejos.', ['El rollo se guarda en una bodega hasta que se vende.', 'sinestilo', 'Agrega un paso, pero no hace más vivo el texto.'], ['El rollo que sale es tan grande como un automóvil.', 'repite', 'Ya lo dice la oración 8.'], ['El rollo cabe en el bolsillo de una camisa.', 'contradice', 'Tiene el tamaño de un automóvil.']], ['Al final sale un rollo del tamaño de un automóvil'], 'Recuerda con una imagen de dónde salió el rollo: «una montaña de deberes viejos». Sorprende y no contradice nada.'),
    U([3, 4, 5, 6], 3, ['El papel se deshace en agua, se limpia y se convierte en una hoja nueva.', ['El papel se mezcla con agua en un tanque enorme, hasta que forma una pasta.', 'falta', 'Solo recoge el primer paso.'], ['El papel se seca, se prensa y después se lava para quitarle toda la tinta.', 'orden', 'Primero se lava y al final se prensa y se seca.'], ['El papel se quema, y con la ceniza y el agua se forma una pasta nueva.', 'agrega', 'El texto no habla de quemar nada.']], ['hasta formar una pasta', 'La pasta se lava', 'se prensa y se seca'], 'Los pasos son: mezclar con agua, limpiar (filtros y lavado) y formar la hoja. La opción correcta los tiene en orden.'),
    G([9], 1, ['Reciclar papel suele ahorrar recursos.', ['Reciclar papel suele ahorrar agua.', 'falta', 'Deja fuera la energía.'], ['Reciclar papel no cuesta nada.', 'agrega', 'Gasta menos, pero algo gasta.'], ['Reciclar papel no contamina el aire.', 'agrega', 'La oración no habla del aire.']], ['suele gastar menos agua y menos energía que fabricar papel nuevo'], 'El agua y la energía son recursos. «Ahorrar recursos» abarca las dos cosas.'),
    Q(13, 2, [[10, 'Es la única que dice que hay un límite.'], [12, 'Es la única que dice cuántas vueltas aguantan.'], [14, 'Es la única que dice qué se hace por eso.']], ['En cada vuelta, las fibras se rompen y se acortan', 'Las fibras se vuelven más cortas cada vez que se reciclan'], '«En cada vuelta» es «cada vez que se reciclan», y «se acortan» es «se vuelven más cortas». La oración 13 repite la 11.'),
    I('una hoja se hizo con papel reciclado muchas veces', 3, ['La hoja salió áspera y se rompió al primer doblez.', ['La hoja venía de papel reciclado una y otra vez.', 'directa', 'Lo dice con todas sus letras.'], ['La hoja salió lisa y aguantó todos los dobleces.', 'opuesto', 'Con fibras largas la hoja es resistente: indicaría poco reciclaje.'], ['La hoja se usó para imprimir un examen.', 'noresponde', 'Dice para qué se usó, no de qué estaba hecha.']], ['las fibras se rompen y se acortan', 'ya no sirven para hacer papel'], 'El texto dice que las fibras se acortan en cada vuelta. Una hoja que se rompe enseguida deja ver ese desgaste.')
  ], { verif: ['Agencia de Protección Ambiental de los Estados Unidos (EPA): las fibras de papel se pueden reciclar unas cinco a siete veces'] });
})(typeof window !== 'undefined' ? window : globalThis);
