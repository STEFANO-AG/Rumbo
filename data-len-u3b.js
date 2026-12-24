/* Rumbo · Verbal y Lenguaje · Unidad 3 (parte B): construcción del párrafo (3.1) y argumentación con falacias
 * según Copi (3.2). Contenido original para Rumbo.
 * Falacias: clasificación de Copi, Cohen y McMahon, Introducción a la lógica (falacias de relevancia, de inducción
 * defectuosa, de presuposición y de ambigüedad). Los casos son originales; los datos de los párrafos expositivos se
 * verificaron (ver FUENTES al final).
 * Formato de cada plantilla: { d, nivel, kind, tipoTxt, estilo, gen(R, {nopt}) }.
 */
(function (root) {
  'use strict';
  const RL = root.RLEN, C = root.RLEN_C = root.RLEN_C || {};
  if (!RL) return;
  const esc = RL.esc, cap = s => String(s).charAt(0).toUpperCase() + String(s).slice(1);
  const ini = (t, n) => { const w = String(t).split(/\s+/); return w.length <= (n || 6) ? t.replace(/\.$/, '') : w.slice(0, n || 6).join(' ').replace(/[,;:]$/, '') + '…'; };

  // =====================================================================================
  // 3.1 El párrafo
  // =====================================================================================
  // Banco de párrafos. o: oraciones (la 1 es la temática); fin: 'cierre' si la última concluye, 'apoyo' si es un paso
  // o un dato más; intr: oración que NO pertenece (mismo tema general, otro asunto); orden: true si el orden de las
  // oraciones es único (pasos marcados por el contenido y los conectores); refs: [n.º de oración (1…), expresión,
  // a qué se refiere, [distractores]]; cx: [n.º de oración, conector con que empieza, relación, [conectores que no van]].
  const PB = [
    { id: 'foto', t: 'la fotosíntesis', fin: 'cierre', orden: true,
      o: ['Las plantas fabrican su propio alimento mediante la fotosíntesis.', 'En este proceso, las hojas captan la luz del sol gracias a la clorofila, el pigmento que les da su color verde.', 'Además, las raíces absorben agua del suelo y las hojas toman dióxido de carbono del aire.', 'Con esa energía y esas sustancias, la planta produce glucosa y libera oxígeno.', 'Por eso, la fotosíntesis no solo alimenta a las plantas: también renueva el oxígeno que respiran muchos otros seres vivos.'],
      intr: 'Las orquídeas son muy apreciadas como plantas ornamentales en todo el mundo.',
      refs: [[4, 'esa energía', 'la energía de la luz del sol', ['la energía del agua del suelo', 'la energía de la glucosa', 'la energía del oxígeno']]],
      cx: [[3, 'Además', 'adición', ['Sin embargo', 'Por lo tanto', 'En cambio', 'Es decir']], [5, 'Por eso', 'consecuencia', ['Sin embargo', 'En cambio', 'Por ejemplo', 'No obstante']]] },
    { id: 'minga', t: 'la minga', fin: 'cierre',
      o: ['La minga es una forma tradicional de trabajo comunitario en los Andes.', 'En ella, los vecinos se reúnen para realizar una obra que beneficia a todos, como limpiar una acequia o arreglar un camino.', 'Nadie recibe un salario por participar; a cambio, cada familia sabe que podrá contar con la ayuda de las demás cuando la necesite.', 'Al terminar la jornada, es común compartir una comida preparada entre todos.', 'Así, la minga no solo resuelve problemas prácticos, sino que también fortalece los lazos de la comunidad.'],
      intr: 'El Ecuador tiene cuatro regiones naturales: Costa, Sierra, Amazonía y Galápagos.',
      refs: [[2, 'ella', 'la minga', ['la comunidad', 'la acequia', 'la jornada']], [3, 'las demás', 'las otras familias', ['las otras acequias', 'las otras obras', 'las otras comidas']]],
      cx: [[5, 'Así', 'conclusión', ['Sin embargo', 'Por ejemplo', 'En cambio', 'No obstante']]] },
    { id: 'cacao', t: 'la elaboración del chocolate', fin: 'apoyo', orden: true,
      o: ['La elaboración del chocolate empieza con el fruto del cacao, que crece en zonas cálidas y húmedas como la Costa y la Amazonía ecuatorianas.', 'Primero, se abren las mazorcas y se extraen las semillas, cubiertas por una pulpa blanca.', 'Luego, esas semillas se fermentan durante varios días y después se secan al sol.', 'Una vez secas, se tuestan y se muelen hasta obtener una pasta espesa.', 'Finalmente, esa pasta se mezcla con azúcar y otros ingredientes para formar el chocolate.'],
      intr: 'El café también es un producto de exportación importante para varios países de América Latina.',
      refs: [[3, 'esas semillas', 'las semillas del cacao', ['las mazorcas', 'las zonas cálidas', 'las pulpas blancas']]],
      cx: [[5, 'Finalmente', 'orden (último paso)', ['Primero', 'Sin embargo', 'Por ejemplo', 'En cambio']]] },
    { id: 'agua', t: 'el ciclo del agua', fin: 'apoyo', orden: true,
      o: ['El agua de la Tierra se mueve sin parar en un recorrido llamado ciclo del agua.', 'Primero, el calor del sol evapora el agua de los océanos, los ríos y los lagos.', 'Después, ese vapor sube, se enfría y se condensa en pequeñas gotas que forman las nubes.', 'Cuando las gotas se vuelven demasiado pesadas, caen como lluvia, granizo o nieve.', 'Por último, el agua que cae corre por la superficie o se filtra en el suelo y vuelve a los ríos y al mar, donde el ciclo comienza otra vez.'],
      intr: 'El agua potable debe cuidarse, porque muchas personas en el mundo todavía no tienen acceso a ella.',
      refs: [[3, 'ese vapor', 'el vapor que produce la evaporación', ['el calor del sol', 'el agua de los lagos', 'las nubes']]],
      cx: [[5, 'Por último', 'orden (último paso)', ['Primero', 'Sin embargo', 'Por ejemplo', 'En cambio']]] },
    { id: 'repaso', t: 'el repaso espaciado', fin: 'cierre',
      o: ['Repasar un tema varias veces, con días de descanso entre un repaso y otro, ayuda a recordarlo por más tiempo.', 'Este método se llama repaso espaciado.', 'Cuando estudiamos todo en una sola noche, la información se olvida rápidamente después del examen.', 'En cambio, cada repaso espaciado obliga a recordar lo aprendido, y ese esfuerzo fortalece la memoria.', 'Por eso, conviene planificar los repasos desde el inicio y no dejarlos para el último día.'],
      intr: 'Muchas universidades ofrecen becas a los estudiantes con mejores calificaciones.',
      refs: [[2, 'Este método', 'repasar un tema varias veces con días de descanso entre repasos', ['estudiar todo en una sola noche', 'olvidar la información después del examen', 'planificar los repasos desde el inicio']]],
      cx: [[4, 'En cambio', 'contraste', ['Por eso', 'Es decir', 'Por ejemplo', 'Así que']], [5, 'Por eso', 'consecuencia', ['Sin embargo', 'En cambio', 'Por ejemplo', 'No obstante']]] },
    { id: 'galap', t: 'las islas Galápagos', fin: 'apoyo',
      o: ['Las islas Galápagos son famosas por su fauna única.', 'Muchas de sus especies, como la iguana marina y el cormorán no volador, no viven en ningún otro lugar del planeta.', 'En 1835, el naturalista británico Charles Darwin visitó el archipiélago y notó que algunas aves eran distintas de una isla a otra.', 'Esas observaciones contribuyeron a su teoría de la evolución por selección natural, que publicó en 1859.', 'Por esta riqueza natural, las Galápagos fueron uno de los primeros lugares declarados Patrimonio de la Humanidad por la Unesco, en 1978.'],
      intr: 'La ciudad de Guayaquil es el principal puerto del Ecuador.',
      refs: [[4, 'Esas observaciones', 'lo que notó Darwin sobre las aves de distintas islas', ['las especies que no viven en otro lugar', 'la declaratoria de la Unesco', 'la teoría que publicó en 1859']]],
      cx: [] },
    { id: 'recicla', t: 'la separación de residuos', fin: 'cierre',
      o: ['Separar los residuos en casa es el primer paso para reciclar.', 'Si el papel, el plástico y el vidrio se mezclan con restos de comida, se ensucian y muchas veces ya no pueden aprovecharse.', 'En cambio, cuando llegan limpios y separados, las recicladoras pueden convertirlos en materia prima para nuevos productos.', 'De esta manera, se reduce la cantidad de basura que termina en los rellenos sanitarios.', 'Por lo tanto, un hábito sencillo en cada hogar tiene un efecto importante en toda la ciudad.'],
      intr: 'La baquelita, uno de los primeros plásticos sintéticos, se inventó en 1907.',
      refs: [[3, 'convertirlos', 'el papel, el plástico y el vidrio', ['los restos de comida', 'los rellenos sanitarios', 'los nuevos productos']]],
      cx: [[3, 'En cambio', 'contraste', ['Por eso', 'Así que', 'Por ejemplo', 'Es decir']], [4, 'De esta manera', 'consecuencia', ['Sin embargo', 'En cambio', 'Por ejemplo', 'No obstante']]] },
    { id: 'volcan', t: 'los volcanes del Ecuador', fin: 'apoyo',
      o: ['El Ecuador tiene una gran cantidad de volcanes porque está ubicado en el Cinturón de Fuego del Pacífico.', 'Esta franja rodea el océano Pacífico y concentra gran parte de la actividad sísmica y volcánica del planeta.', 'Algunos volcanes ecuatorianos, como el Cotopaxi y el Tungurahua, han tenido erupciones en este siglo.', 'Por esa razón, el Instituto Geofísico de la Escuela Politécnica Nacional los vigila de forma permanente.', 'Gracias a ese monitoreo, las autoridades pueden alertar a tiempo a la población.'],
      intr: 'Según una leyenda andina, el Chimborazo y el Tungurahua fueron una pareja de enamorados.',
      refs: [[2, 'Esta franja', 'el Cinturón de Fuego del Pacífico', ['el territorio del Ecuador', 'la costa ecuatoriana', 'la actividad sísmica']], [4, 'los', 'los volcanes ecuatorianos', ['los siglos', 'los habitantes', 'los sismos']]],
      cx: [[4, 'Por esa razón', 'causa y consecuencia', ['Sin embargo', 'En cambio', 'Por ejemplo', 'No obstante']]] },
    { id: 'mariposa', t: 'el ciclo de vida de la mariposa', fin: 'apoyo', orden: true,
      o: ['Las mariposas pasan por cuatro etapas a lo largo de su vida.', 'Primero, la hembra pone sus huevos, generalmente sobre una hoja.', 'Luego, de cada huevo sale una oruga, que se dedica a comer y a crecer.', 'Después, la oruga se envuelve en una crisálida, dentro de la cual su cuerpo se transforma por completo.', 'Finalmente, de la crisálida sale una mariposa adulta, capaz de volar y de reproducirse.'],
      intr: 'Los colibríes también visitan las flores para alimentarse de su néctar.',
      refs: [[4, 'la cual', 'la crisálida', ['la oruga', 'la hoja', 'la hembra']]],
      cx: [[5, 'Finalmente', 'orden (último paso)', ['Primero', 'Por ejemplo', 'Sin embargo', 'En cambio']]] },
    { id: 'pan', t: 'cómo hacer pan', fin: 'apoyo', orden: true,
      o: ['Hacer pan en casa requiere tiempo, pero el proceso es sencillo.', 'Primero, se mezclan la harina, el agua, la levadura y una pizca de sal.', 'Luego, se amasa esa mezcla durante varios minutos, hasta que quede suave y elástica.', 'Después, se deja reposar la masa ya amasada en un lugar tibio para que la levadura la haga crecer.', 'Por último, se le da forma y se hornea hasta que la corteza esté dorada.'],
      intr: 'El trigo se cultiva desde hace miles de años.',
      refs: [[4, 'la» de «la haga crecer', 'la masa', ['la levadura', 'la harina', 'la corteza']]],
      cx: [[5, 'Por último', 'orden (último paso)', ['Primero', 'Sin embargo', 'Por ejemplo', 'En cambio']]] },
    { id: 'expo', t: 'cómo preparar una exposición oral', fin: 'apoyo', orden: true,
      o: ['Preparar una buena exposición oral lleva varios pasos.', 'Primero, conviene investigar el tema en fuentes confiables y tomar notas.', 'Luego, con esas notas, se arma un esquema con una introducción, un desarrollo y una conclusión.', 'Después, a partir de ese esquema, se preparan apoyos visuales sencillos, con poco texto y letra grande.', 'Finalmente, se ensaya en voz alta varias veces, de preferencia frente a otra persona.'],
      intr: 'Muchas personas sienten nervios cuando tienen que hablar en público.',
      refs: [[4, 'ese esquema', 'el esquema con introducción, desarrollo y conclusión', ['las notas de la investigación', 'los apoyos visuales', 'el ensayo en voz alta']]],
      cx: [[5, 'Finalmente', 'orden (último paso)', ['Primero', 'Sin embargo', 'Por ejemplo', 'En cambio']]] },
    { id: 'lectura', t: 'la lectura diaria', fin: 'cierre',
      o: ['Leer todos los días, aunque sea durante quince minutos, trae beneficios para cualquier estudiante.', 'Quien lee con frecuencia encuentra palabras nuevas en contexto y, poco a poco, las incorpora a su vocabulario.', 'Además, la práctica constante hace que la lectura sea más rápida y que se necesite menos esfuerzo para comprender.', 'Ese ahorro de esfuerzo permite concentrarse en lo importante: las ideas del autor y la forma en que las defiende.', 'Por eso, la lectura diaria es una de las mejores preparaciones para un examen de comprensión lectora.'],
      intr: 'Muchas bibliotecas públicas prestan libros sin costo.',
      refs: [[2, 'las', 'las palabras nuevas', ['las ideas del autor', 'las lecturas diarias', 'las bibliotecas']]],
      cx: [[3, 'Además', 'adición', ['Sin embargo', 'En cambio', 'Es decir', 'No obstante']], [5, 'Por eso', 'consecuencia', ['Sin embargo', 'En cambio', 'Por ejemplo', 'No obstante']]] },
    { id: 'sueno', t: 'el sueño y el aprendizaje', fin: 'cierre',
      o: ['Dormir bien es tan importante para aprender como estudiar.', 'Durante el sueño, el cerebro organiza y consolida lo que se aprendió en el día.', 'Por esta razón, quien se desvela la noche anterior a un examen suele recordar menos de lo que esperaba.', 'Además, el cansancio dificulta la concentración y hace que se cometan más errores por descuido.', 'En conclusión, una buena noche de sueño forma parte de una buena preparación.'],
      intr: 'Algunos animales, como los murciélagos, son activos principalmente de noche.',
      refs: [],
      cx: [[3, 'Por esta razón', 'causa y consecuencia', ['Sin embargo', 'Por ejemplo', 'En cambio', 'No obstante']], [5, 'En conclusión', 'conclusión', ['Por ejemplo', 'Sin embargo', 'En cambio', 'Primero']]] },
    { id: 'paramo', t: 'los páramos y el agua', fin: 'apoyo',
      o: ['Los páramos son ecosistemas de alta montaña que cumplen una función clave: regular el agua.', 'Su suelo, rico en materia orgánica, y su vegetación retienen el agua de la lluvia y de la neblina como una esponja.', 'Luego, la liberan poco a poco hacia los ríos, incluso en las épocas secas.', 'Por eso, muchas ciudades andinas dependen de los páramos para abastecerse de agua.', 'Cuando un páramo se quema o se convierte en potrero, esta capacidad se pierde.'],
      intr: 'El cóndor andino es el ave nacional del Ecuador.',
      refs: [[5, 'esta capacidad', 'la capacidad de retener el agua y liberarla poco a poco', ['la capacidad de producir lluvia', 'la capacidad de abastecer de comida', 'la capacidad de convertirse en potrero']]],
      cx: [[4, 'Por eso', 'consecuencia', ['Sin embargo', 'En cambio', 'Por ejemplo', 'No obstante']]] },
    { id: 'chimbo', t: 'el Chimborazo', fin: 'cierre',
      o: ['El Chimborazo tiene una particularidad que pocos conocen.', 'Aunque el Everest es la montaña más alta sobre el nivel del mar, la cima del Chimborazo es el punto de la superficie terrestre más alejado del centro de la Tierra.', 'Esto se debe a que la Tierra no es una esfera perfecta: es más ancha en la línea ecuatorial.', 'Como el Chimborazo está muy cerca de esa línea, su cumbre sobresale más que cualquier otra.', 'Por eso, medido desde el centro de la Tierra, el Chimborazo supera al Everest por unos dos kilómetros.'],
      intr: 'Quito fue fundada por los españoles en 1534.',
      refs: [[3, 'Esto', 'que la cima del Chimborazo sea el punto más alejado del centro de la Tierra', ['que el Everest sea la montaña más alta', 'que la Tierra sea una esfera perfecta', 'que pocas personas conozcan el Chimborazo']]],
      cx: [[5, 'Por eso', 'consecuencia', ['Sin embargo', 'En cambio', 'Por ejemplo', 'No obstante']]] }
  ];
  const REL = { 'Sin embargo': 'contraste', 'No obstante': 'contraste', 'En cambio': 'contraste', 'Por ejemplo': 'ejemplo', 'Es decir': 'reformulación', 'Por eso': 'consecuencia', 'Por lo tanto': 'consecuencia', 'Así que': 'consecuencia', 'Además': 'adición', 'Primero': 'orden (primer paso)', 'Finalmente': 'orden (último paso)', 'Por último': 'orden (último paso)', 'En conclusión': 'conclusión', 'Por esta razón': 'causa y consecuencia', 'Por esa razón': 'causa y consecuencia', 'De esta manera': 'consecuencia', 'Así': 'conclusión' };
  const parrafo = (ors, marca) => `<div class="lbox lpar">${ors.map((o, i) => `<span class="lpn">(${i + 1})</span>&nbsp;${marca && marca[i] != null ? marca[i] : esc(o)}`).join(' ')}</div>`;
  // Párrafo con la oración que no pertenece insertada en la posición k (1…n); devuelve las oraciones y su posición.
  const conIntrusa = (p, k) => { const o = p.o.slice(); o.splice(k - 1, 0, p.intr); return o; };
  const FUN = {
    tema: 'Presenta la idea principal del párrafo (oración temática).',
    apoyo: 'Desarrolla la idea principal con un dato, un paso, una causa, un efecto o un ejemplo.',
    cierre: 'Cierra el párrafo: saca una conclusión de todo lo anterior.',
    intr: 'No pertenece al párrafo: trata otro asunto.',
    contra: 'Contradice lo que dice la oración temática.'
  };

  C.ln31 = {
    objetivo: ['Reconocer la oración temática, las oraciones de apoyo y el cierre de un párrafo.', 'Detectar la oración que rompe la unidad del párrafo.', 'Elegir el conector que expresa la relación correcta (adición, contraste, causa, consecuencia, ejemplo, orden, conclusión).', 'Identificar a qué se refieren los pronombres y las expresiones como «esto» o «ese proceso».', 'Ordenar oraciones para formar un párrafo coherente y escribir párrafos propios.'],
    teoria: RL.clase({
      intro: 'Un párrafo es un conjunto de oraciones que desarrollan UNA idea. La guía de la EPN incluye la construcción de párrafos. La parte de Redacción de la PAA pide quitar, unir o agregar oraciones en un texto.',
      reglas: [
        { t: '1. Estructura', regla: '<b>Oración temática</b> (la idea) → <b>oraciones de apoyo</b> (datos, pasos, causas, ejemplos) → <b>cierre</b> (conclusión o consecuencia, opcional).', html: RL.bandas([{ rol: 'tema', t: 'Separar los residuos en casa es el primer paso para reciclar.' }, { rol: 'apoyo', t: 'Si el papel se mezcla con restos de comida, ya no puede aprovecharse.' }, { rol: 'apoyo', t: 'En cambio, limpio y separado, se convierte en materia prima.', cx: ['En cambio'] }, { rol: 'cierre', t: 'Por lo tanto, un hábito sencillo tiene un efecto grande.', cx: ['Por lo tanto'] }]) },
        { t: '2. Unidad', regla: 'Todas las oraciones hablan de la idea de la oración temática. Una oración puede tratar el mismo tema general y aun así no pertenecer: «El cóndor es el ave nacional» no va en un párrafo sobre cómo los páramos regulan el agua.', cuando: 'Pregúntate de cada oración: ¿ayuda a explicar la idea principal o solo menciona algo relacionado?' },
        { t: '3. Coherencia: el orden', regla: 'Las ideas siguen un orden lógico: cronológico (primero, luego, finalmente), de causa a efecto, de lo general a lo particular, de problema a solución.', cuando: 'Para ordenar oraciones, busca la que no depende de ninguna otra (suele ser la temática) y sigue las pistas: un «esto», un «además» o un «finalmente» necesitan algo antes.' },
        { t: '4. Cohesión: las referencias', regla: 'Los pronombres y expresiones como «esto», «ese proceso», «la cual» o «las demás» remiten a algo dicho antes. Para saber a qué, reemplázalos por el candidato y relee: si el sentido se mantiene, es ese.', si: ['Los páramos retienen el agua y luego la liberan poco a poco (la = el agua).'] },
        { t: '5. Conectores', regla: 'Cada conector expresa una relación. Si eliges uno de otra relación, el párrafo dice algo distinto o no tiene sentido.', html: `<div class="tw"><table class="lfal"><tr><th>Relación</th><th>Conectores</th></tr><tr><td>Adición</td><td>además, asimismo, también</td></tr><tr><td>Contraste</td><td>sin embargo, no obstante, en cambio, pero</td></tr><tr><td>Causa</td><td>porque, ya que, puesto que</td></tr><tr><td>Consecuencia</td><td>por eso, por lo tanto, en consecuencia, así que</td></tr><tr><td>Ejemplo y aclaración</td><td>por ejemplo, es decir, o sea</td></tr><tr><td>Orden</td><td>primero, luego, después, finalmente, por último</td></tr><tr><td>Conclusión</td><td>en conclusión, en resumen, así</td></tr></table></div>` }
      ],
      cierre: 'Estrategia para «mejorar párrafos»: 1) lee el borrador completo y di en una frase de qué trata; 2) busca la oración que no ayuda a esa idea; 3) revisa si cada conector expresa la relación real entre las oraciones; 4) prefiere la opción que deja el párrafo claro sin cambiar lo que quiere decir.'
    }),
    ej: [[0, 7], [1, 3], [3, 11]],
    errores: ['Creer que una oración pertenece al párrafo solo porque menciona el mismo tema general.', 'Elegir un conector por cómo suena y no por la relación que expresa («sin embargo» cuando no hay oposición).', 'Ordenar oraciones sin fijarse en las referencias: un «esto» o un «esas semillas» siempre necesita algo antes.', 'Confundir el cierre con una oración de apoyo: el cierre concluye, no agrega un dato más.', 'En «mejorar párrafos», elegir la opción más larga en vez de la más clara.'],
    tarjetas: [
      { id: 'cx-adic', fr: 'Conectores de adición', re: ['además, asimismo, también', 'Suman una idea del mismo sentido.'] },
      { id: 'cx-contr', fr: 'Conectores de contraste', re: ['sin embargo, no obstante, en cambio, pero', 'Introducen una idea que se opone o limita lo anterior.'] },
      { id: 'cx-causa', fr: 'Conectores de causa', re: ['porque, ya que, puesto que', 'Introducen la razón de lo que se dice.'] },
      { id: 'cx-cons', fr: 'Conectores de consecuencia', re: ['por eso, por lo tanto, en consecuencia, así que', 'Introducen el resultado de lo anterior.'] },
      { id: 'cx-ejem', fr: 'Conectores de ejemplo y aclaración', re: ['por ejemplo, es decir, o sea', 'Ilustran o dicen lo mismo con otras palabras.'] },
      { id: 'cx-orden', fr: 'Conectores de orden', re: ['primero, luego, después, finalmente, por último', 'Marcan la secuencia de pasos o hechos.'] },
      { id: 'cx-concl', fr: 'Conectores de conclusión', re: ['en conclusión, en resumen, así', 'Cierran el párrafo o el texto.'] }
    ],
    escritura: {
      consignas: ['Escribe un párrafo de 5 a 7 oraciones que explique por qué conviene reciclar en tu colegio. Empieza con una oración temática y termina con un cierre.', 'Escribe un párrafo de 5 a 7 oraciones que explique, paso a paso, cómo preparas tu mochila para un día de clases. Usa al menos tres conectores de orden.', 'Escribe un párrafo de 5 a 7 oraciones sobre una costumbre de tu ciudad o de tu familia: qué es, cómo se hace y por qué es importante para ti.', 'Escribe un párrafo de 5 a 7 oraciones que compare estudiar solo con estudiar en grupo. Usa al menos un conector de contraste.'],
      rubrica: [
        ['Oración temática', 'La primera oración dice con claridad la idea que desarrolla el párrafo.'],
        ['Unidad', 'Todas las oraciones ayudan a explicar esa idea; ninguna se va a otro asunto.'],
        ['Orden', 'Las ideas siguen un orden lógico (pasos, causa y efecto, de lo general a lo particular).'],
        ['Conectores y referencias', 'Usas al menos dos conectores distintos y cada uno expresa la relación correcta; los pronombres remiten a algo claro.'],
        ['Cierre', 'La última oración concluye o resume, sin agregar un dato nuevo.'],
        ['Norma', 'No hay comas entre sujeto y verbo, los incisos se cierran y los verbos concuerdan con su sujeto.']
      ]
    },
    preguntas: [
      // 1) Función de una oración (con 30 % de probabilidad, la que no pertenece).
      { d: 1, nivel: 'identificacion', kind: 'concepto', tipoTxt: 'Identificación · función de una oración', gen: (R, o) => {
        const pi = R.int(0, PB.length - 1), p = PB[pi];
        const conI = R.int(1, 100) <= 30, k = conI ? R.int(2, p.o.length) : 0;
        const ors = conI ? conIntrusa(p, k) : p.o;
        // Si el párrafo no tiene un cierre claro, no se pregunta por la última oración (podría leerse como cierre).
        const n = conI ? k : R.int(1, p.fin === 'cierre' ? ors.length : ors.length - 1);
        const rol = conI ? 'intr' : n === 1 ? 'tema' : n === ors.length && p.fin === 'cierre' ? 'cierre' : 'apoyo';
        const pool = ['tema', 'apoyo', 'cierre', 'intr', 'contra'].filter(x => x !== rol);
        const ops = [{ t: FUN[rol], ok: true }].concat(pool.map(x => ({ t: FUN[x], tag: 'funcion', por: x === 'contra' ? 'Ninguna oración del párrafo se opone a la temática.' : x === 'intr' ? 'La oración sí habla de la idea del párrafo.' : x === 'tema' ? 'La idea principal está en otra oración: esta depende de ella.' : x === 'cierre' ? 'No concluye: agrega un dato, un paso o un ejemplo.' : 'No desarrolla la idea: ' + (rol === 'tema' ? 'la presenta.' : rol === 'cierre' ? 'la cierra.' : 'trata otro asunto.') })));
        return RL.mc(R, o.nopt, {
          q: `<p>Lee el párrafo. ¿Qué función cumple la oración (${n})?</p>${parrafo(ors)}`, ops, nivel: 'identificacion', tipo: 'funcion', tipoTxt: 'Identificación · función de una oración',
          exp: rol === 'intr' ? `El párrafo trata sobre ${esc(p.t)}; la oración (${n}) habla de otra cosa.` : rol === 'tema' ? `La oración (1) dice de qué trata todo el párrafo: ${esc(p.t)}. Las demás la desarrollan.` : rol === 'cierre' ? `La oración (${n}) saca una conclusión de lo anterior${/^(Por eso|Por lo tanto|Así|En conclusión|Por esta|De esta)/.test(ors[n - 1]) ? ' y empieza con un conector de conclusión o consecuencia' : ''}.` : `La oración (${n}) agrega información sobre ${esc(p.t)}: no la presenta ni la concluye.`,
          extraSol: RL.bandas(ors.map((t, i) => ({ rol: conI && i === k - 1 ? 'irrelevante' : i === 0 ? 'tema' : i === ors.length - 1 && p.fin === 'cierre' ? 'cierre' : 'apoyo', t }))),
          pide: 'di para qué sirve esa oración dentro del párrafo.', donde: 'lee primero la oración (1): dice de qué trata el párrafo. Luego compara la oración que te preguntan con esa idea.', key: `p31f:${pi}:${n}:${k}`
        });
      } },
      // 2) Unidad: qué oración no pertenece.
      { d: 2, nivel: 'identificacion', kind: 'problema', tipoTxt: 'Identificación · unidad del párrafo', gen: (R, o) => {
        const pi = R.int(0, PB.length - 1), p = PB[pi], k = R.int(2, p.o.length + 1), ors = conIntrusa(p, k);
        const ops = ors.map((t, i) => ({ t: `La oración (${i + 1})`, ok: i === k - 1, tag: i === k - 1 ? null : 'parcial', por: i === 0 ? 'Es la oración temática.' : 'Desarrolla la idea del párrafo.' }));
        const sel = [ops[k - 1]].concat(RL.barajar(R, ops.filter((_, i) => i !== k - 1)).slice(0, o.nopt - 1)).sort((a, b) => ops.indexOf(a) - ops.indexOf(b));
        return RL.mc(R, o.nopt, {
          q: `<p>¿Qué oración rompe la unidad del párrafo?</p>${parrafo(ors)}`, ops: sel, fijo: true, nivel: 'identificacion', tipo: 'unidad', tipoTxt: 'Identificación · unidad del párrafo',
          exp: `El párrafo trata sobre ${esc(p.t)}. La oración (${k}) menciona algo relacionado, pero no ayuda a explicar esa idea.`, extraSol: RL.bandas(ors.map((t, i) => ({ rol: i === k - 1 ? 'irrelevante' : i === 0 ? 'tema' : i === ors.length - 1 && p.fin === 'cierre' ? 'cierre' : 'apoyo', t }))),
          pide: 'encuentra la oración que no ayuda a explicar la idea principal.', donde: 'resume en una frase la oración (1). Después pregunta de cada oración: ¿explica esa idea o solo menciona algo del mismo tema general?', key: `p31u:${pi}:${k}`
        });
      } },
      // 3) Conector que falta.
      { d: 2, nivel: 'aplicacion', kind: 'problema', tipoTxt: 'Aplicación · conector', gen: (R, o) => {
        const lista = []; PB.forEach((p, pi) => p.cx.forEach((c, ci) => lista.push([pi, ci])));
        const [pi, ci] = lista[R.int(0, lista.length - 1)], p = PB[pi], [n, con, rel, no] = p.cx[ci];
        const resto = p.o[n - 1].slice(con.length).replace(/^,\s*/, '');
        const marca = p.o.map((t, i) => (i === n - 1 ? `${RL.BL}, ${esc(resto)}` : null));
        const ops = [{ t: con, ok: true }].concat(no.map(x => ({ t: x, tag: 'conector', por: `«${x}» expresa ${REL[x] || 'otra relación'}; aquí la relación es de ${rel}.` })));
        return RL.mc(R, o.nopt, {
          q: `<p>¿Qué conector completa mejor el espacio de la oración (${n})?</p>${parrafo(p.o, marca)}`, ops, nivel: 'aplicacion', tipo: 'conector', tipoTxt: 'Aplicación · conector',
          exp: `La oración (${n}) expresa ${rel} respecto de lo anterior; por eso va «${esc(con)}».`, pide: 'elige el conector que expresa la relación entre la oración del espacio y lo que viene antes.', donde: `lee la oración (${n - 1}) y la (${n}) seguidas y pregúntate: ¿la segunda suma, se opone, explica una causa, da un ejemplo, es una consecuencia o es el paso siguiente?`, key: `p31c:${pi}:${ci}`
        });
      } },
      // 4) Referencia (cohesión).
      { d: 2, nivel: 'identificacion', kind: 'concepto', tipoTxt: 'Identificación · referencia', gen: (R, o) => {
        const lista = []; PB.forEach((p, pi) => p.refs.forEach((r, ri) => lista.push([pi, ri])));
        const [pi, ri] = lista[R.int(0, lista.length - 1)], p = PB[pi], [n, w, ref, no] = p.refs[ri];
        const ops = [{ t: cap(ref), ok: true }].concat(no.map(x => ({ t: cap(x), tag: 'cercano', por: 'Reemplaza la expresión por esto y relee: la oración cambia de sentido o no tiene lógica.' })));
        return RL.mc(R, o.nopt, {
          q: `<p>En la oración (${n}), ¿a qué se refiere «${esc(w)}»?</p>${parrafo(p.o)}`, ops, nivel: 'identificacion', tipo: 'referencia', tipoTxt: 'Identificación · referencia',
          exp: `«${esc(w)}» remite ${('a ' + esc(ref)).replace(/^a el /, 'al ')}: si haces el reemplazo, la oración (${n}) conserva su sentido.`, pide: 'di a qué parte del párrafo remite esa expresión.', donde: `busca en las oraciones anteriores a la (${n}) algo que concuerde en género y número con «${esc(w)}» y que tenga sentido en su lugar.`, key: `p31r:${pi}:${ri}`
        });
      } },
      // 5) Ordenar oraciones (números romanos).
      { d: 3, nivel: 'aplicacion', kind: 'pasos', tipoTxt: 'Aplicación · ordenar oraciones', gen: (R, o) => {
        const ords = PB.map((p, i) => i).filter(i => PB[i].orden);
        const pi = ords[R.int(0, ords.length - 1)], p = PB[pi], n = p.o.length;
        let perm = RL.barajar(R, p.o.map((_, i) => i));
        if (perm.every((x, i) => x === i)) perm = perm.slice(1).concat(perm[0]);
        // perm[j] = oración original que se muestra como número romano j. Orden correcto: los romanos de 0, 1, 2…
        const pos = i => perm.indexOf(i);
        const correcto = p.o.map((_, i) => pos(i));
        const cands = [];
        for (let a = 0; a < n - 1; a++) { const x = correcto.slice(); [x[a], x[a + 1]] = [x[a + 1], x[a]]; cands.push([x, a === 0 ? 'La oración temática va primero: las demás dependen de ella.' : 'Dos oraciones quedan en el orden inverso: revisa los conectores y las referencias.']); }
        cands.push([correcto.slice(1).concat(correcto[0]), 'La oración temática no puede ir al final: presenta el tema.']);
        cands.push([correcto.slice().reverse(), 'Es el orden inverso: los pasos quedan al revés.']);
        const vistos = new Set([correcto.join()]), dis = [];
        RL.barajar(R, cands).forEach(([x, por]) => { const k = x.join(); if (!vistos.has(k)) { vistos.add(k); dis.push({ t: RL.romanos(x), tag: 'orden', por }); } });
        const ops = [{ t: RL.romanos(correcto), ok: true }].concat(dis);
        return RL.mc(R, o.nopt, {
          q: `<p>¿En qué orden deben ir las oraciones para formar un párrafo coherente?</p>${RL.ordenar(perm.map(i => p.o[i]))}`, ops, nivel: 'aplicacion', tipo: 'orden', tipoTxt: 'Aplicación · ordenar oraciones',
          exp: `Primero va la oración que presenta el tema (${RL.ROM[pos(0)]}); después, los pasos en el orden que marcan los conectores y las referencias.`, extraSol: parrafo(p.o),
          pide: 'arma el párrafo: elige la secuencia de números romanos que da un orden lógico.', donde: 'busca la oración que no depende de ninguna (la temática). Después sigue las pistas: «Primero», «Luego», «Finalmente», y expresiones como «esas semillas» o «ese vapor», que necesitan algo antes.', key: `p31o:${pi}:${perm.join('')}`
        });
      } },
      // 6) Mejorar párrafos: qué cambio mejora el borrador.
      { d: 3, nivel: 'correccion', kind: 'problema', estilo: 'PAA', tipoTxt: 'Corrección · mejorar párrafos', gen: (R, o) => {
        const pi = R.int(0, PB.length - 1), p = PB[pi], k = R.int(2, p.o.length), ors = conIntrusa(p, k), n = ors.length;
        const cx = p.cx.find(c => c[0] !== 1) || null;
        const nCx = cx ? (cx[0] >= k ? cx[0] + 1 : cx[0]) : null;
        // Oración para el distractor «Comenzar con Sin embargo»: original, que no siga a la intrusa ni exprese ya contraste.
        const cand = []; p.o.forEach((t, j) => { const dj = j + 1 >= k ? j + 2 : j + 1; if (j > 0 && dj !== k + 1 && dj !== nCx && !/^(En cambio|Sin embargo|Aunque|Pero|No obstante)/.test(t)) cand.push(dj); });
        const otro = cand.length ? cand[R.int(0, cand.length - 1)] : null;
        const ops = [
          { t: `Eliminar la oración (${k}).`, ok: true },
          { t: 'Eliminar la oración (1).', tag: 'parcial', por: 'Es la oración temática: sin ella, el párrafo pierde su idea principal.' },
          { t: `Trasladar la oración (${k}) al inicio del párrafo.`, tag: 'orden', por: 'Sigue sin hablar de la idea del párrafo; además, desplaza a la oración temática.' },
          otro ? { t: `Comenzar la oración (${otro}) con «Sin embargo».`, tag: 'conector', por: 'Entre esa oración y la anterior no hay ninguna oposición.' } : null,
          nCx ? { t: `Eliminar el conector de la oración (${nCx}).`, tag: 'conector', por: `«${cx[1]}» marca la relación de ${cx[2]}; sin él, la conexión entre las ideas se pierde.` } : { t: `Eliminar la oración (${n}).`, tag: 'parcial', por: p.fin === 'cierre' ? 'Es el cierre del párrafo.' : 'Es un paso necesario del proceso.' }
        ].filter(Boolean);
        return RL.mc(R, o.nopt, {
          q: `<p>Este es el borrador de un estudiante. ¿Qué cambio mejora más el párrafo?</p>${parrafo(ors)}`, ops, nivel: 'correccion', tipo: 'mejorarp', tipoTxt: 'Corrección · mejorar párrafos',
          exp: `El borrador trata sobre ${esc(p.t)}. La oración (${k}) no ayuda a explicar esa idea; al eliminarla, el párrafo gana unidad.`, extraSol: RL.bandas(ors.map((t, i) => ({ rol: i === k - 1 ? 'irrelevante' : i === 0 ? 'tema' : i === n - 1 && p.fin === 'cierre' ? 'cierre' : 'apoyo', t }))),
          pide: 'elige el cambio que deja el párrafo más claro y unido, sin cambiar lo que quiere decir.', donde: 'di en una frase de qué trata el borrador. Después busca la oración que no ayuda a esa idea y revisa si los conectores expresan la relación correcta.', key: `p31m:${pi}:${k}`
        });
      } }
    ]
  };

  // =====================================================================================
  // 3.2 Argumentación y falacias (según Copi)
  // =====================================================================================
  // Argumentos: o = oraciones; c = índice (0…) de la conclusión; g = grupos de premisas (números 1… de las oraciones):
  // [[1, 2]] enlazadas, [[1], [2]] convergentes; tipo: deductivo | generalizacion | analogia | causal | autoridad | null.
  const ARG = [
    { o: ['Todos los mamíferos tienen pulmones.', 'Las ballenas son mamíferos.', 'Por lo tanto, las ballenas tienen pulmones.'], c: 2, g: [[1, 2]], tipo: 'deductivo' },
    { o: ['Deberías usar casco al andar en bicicleta.', 'En primer lugar, el casco reduce el riesgo de sufrir lesiones graves en la cabeza.', 'Además, das un buen ejemplo a tus hermanos menores.'], c: 0, g: [[2], [3]], tipo: null },
    { o: ['En las últimas diez salidas de campo, el bus del colegio llegó tarde.', 'Por eso, es probable que también llegue tarde en la próxima salida.'], c: 1, g: [[1]], tipo: 'generalizacion' },
    { o: ['Carla y Daniel estudiaron con el mismo método, en el mismo horario y con el mismo profesor.', 'Carla aprobó el examen de admisión.', 'Por lo tanto, es probable que Daniel también lo apruebe.'], c: 2, g: [[1, 2]], tipo: 'analogia' },
    { o: ['En un experimento, regamos dos grupos de plantas iguales con la misma cantidad de agua: uno por la mañana y otro por la noche.', 'Durante dos meses, las plantas regadas por la mañana crecieron más.', 'Por consiguiente, regar por la mañana favorece el crecimiento de estas plantas.'], c: 2, g: [[1, 2]], tipo: 'causal' },
    { o: ['Si el examen es el sábado, Ana no podrá viajar.', 'El examen es el sábado.', 'Entonces, Ana no podrá viajar.'], c: 2, g: [[1, 2]], tipo: 'deductivo' },
    { o: ['La biblioteca debería abrir los domingos.', 'Muchos estudiantes trabajan entre semana y solo pueden estudiar el fin de semana.', 'Además, los domingos las salas de estudio de la ciudad están llenas.'], c: 0, g: [[2], [3]], tipo: null },
    { o: ['Esta planta no ha recibido luz en dos semanas.', 'Las plantas necesitan luz para hacer la fotosíntesis.', 'Sin fotosíntesis, una planta no puede producir su alimento.', 'Por lo tanto, esta planta no ha podido producir su alimento.'], c: 3, g: [[1, 2, 3]], tipo: 'deductivo' },
    { o: ['Un bus lleva a decenas de personas que, de otro modo, quizá usarían su propio auto.', 'Por eso, la ciudad debería invertir más en transporte público.', 'Además, el transporte público es más barato para las familias.'], c: 1, g: [[1], [3]], tipo: null },
    { o: ['Si una sustancia es un ácido, cambia a rojo el papel tornasol azul.', 'Esta sustancia no cambió a rojo el papel tornasol azul.', 'Así que esta sustancia no es un ácido.'], c: 2, g: [[1, 2]], tipo: 'deductivo' },
    { o: ['Se encuestó a 1200 estudiantes elegidos al azar en colegios de todas las provincias.', 'Siete de cada diez dijeron que prefieren estudiar con música.', 'Por lo tanto, probablemente la mayoría de los estudiantes del país prefiere estudiar con música.'], c: 2, g: [[1, 2]], tipo: 'generalizacion' },
    { o: ['La Organización Mundial de la Salud recomienda que los adultos hagan al menos 150 minutos de actividad física moderada por semana.', 'La OMS es una autoridad reconocida en salud pública.', 'Por lo tanto, es razonable que los adultos hagan al menos 150 minutos de actividad física moderada por semana.'], c: 2, g: [[1, 2]], tipo: 'autoridad' },
    { o: ['El puerto de esta ciudad y el de la ciudad vecina tienen el mismo tamaño, el mismo tipo de barcos y el mismo clima.', 'En la ciudad vecina, un sistema de turnos redujo las filas de camiones a la mitad.', 'Por lo tanto, es probable que el mismo sistema funcione aquí.'], c: 2, g: [[1, 2]], tipo: 'analogia' },
    { o: ['Conviene que el colegio instale bebederos de agua.', 'Los estudiantes comprarían menos botellas de plástico.', 'Además, tomar agua durante el día ayuda a mantener la concentración.', 'Y, finalmente, el agua sería gratuita para todos.'], c: 0, g: [[2], [3], [4]], tipo: null },
    { o: ['Todo número divisible entre 4 es par.', '36 es divisible entre 4.', 'Por consiguiente, 36 es par.'], c: 2, g: [[1, 2]], tipo: 'deductivo' }
  ];
  const TIPO = {
    deductivo: 'Deductivo: si las premisas son verdaderas, la conclusión tiene que ser verdadera.',
    generalizacion: 'Inductivo por generalización: de algunos casos observados concluye algo probable sobre todos los casos o sobre el caso siguiente.',
    analogia: 'Inductivo por analogía: como dos casos se parecen en mucho, concluye que se parecerán en algo más.',
    causal: 'Inductivo causal: compara situaciones que solo difieren en un factor y concluye que ese factor causa el resultado.',
    autoridad: 'Inductivo por autoridad: se apoya en lo que afirma una fuente experta y confiable.'
  };
  // Notación de los diagramas en texto: «1 + 2 → 3» (enlazadas), «1 → 3 y 2 → 3» (convergentes).
  const diagTxt = (g, c) => g.map(x => x.join(' + ') + ' → ' + c).join(' y ');
  const nConc = a => a.c + 1;

  // Catálogo de falacias (Copi, Cohen y McMahon). x: falacias con las que se confunde (no se usan como distractor).
  const GR = { rel: 'Falacia de relevancia', ind: 'Falacia de inducción defectuosa', pres: 'Falacia de presuposición', amb: 'Falacia de ambigüedad' };
  const FAL = {
    populum: { n: 'Apelación al pueblo (ad populum)', g: 'rel', x: ['emocion', 'autoridad'], def: 'Pide aceptar algo porque «todos» lo creen o lo hacen, o apela al deseo de pertenecer, en vez de dar razones.',
      c: [['Este celular es el mejor del mercado: millones de jóvenes ya lo tienen. ¿Vas a quedarte atrás?', 'Que muchas personas lo compren no prueba que sea el mejor; el argumento apela al deseo de no quedarse fuera.', 'Este celular es el mejor de su precio porque, en pruebas independientes, tuvo la batería más duradera y la mejor cámara.'],
        ['Todos en el colegio dicen que el profesor nuevo es injusto, así que seguramente lo es.', 'Que muchos lo digan no prueba que sea verdad; faltan hechos que muestren la injusticia.', 'El profesor nuevo fue injusto: calificó con criterios distintos dos trabajos iguales, como muestran las dos rúbricas.'],
        ['Ningún buen ecuatoriano podría estar en contra de este proyecto de ley.', 'Apela al orgullo nacional en lugar de explicar por qué el proyecto es bueno.', 'Este proyecto de ley conviene porque reduciría el costo de los medicamentos, según el estudio técnico que lo acompaña.']] },
    emocion: { n: 'Apelación a la emoción (incluye la apelación a la piedad)', g: 'rel', x: ['populum', 'irrelevante', 'baculum'], def: 'Busca convencer despertando compasión, miedo, culpa u otra emoción, en lugar de dar razones sobre el asunto.',
      c: [['Profesor, tiene que subirme la nota: si repruebo, mis padres se van a decepcionar muchísimo.', 'La decepción de los padres no tiene relación con la calidad del examen; se apela a la compasión.', 'Profesor, ¿podría revisar la pregunta 4? Mi respuesta cumple los dos criterios de la rúbrica: explica la causa y da un ejemplo.'],
        ['Si de verdad quieres a tu familia, comprarás este seguro de vida.', 'Mezcla el cariño a la familia con la compra; no da razones sobre si el seguro es bueno.', 'Este seguro conviene porque cubre más que los otros por el mismo precio, según la comparación de pólizas.'],
        ['El acusado no puede ser culpable: miren a sus hijos pequeños llorando en la sala.', 'El llanto de los hijos despierta compasión, pero no dice nada sobre si el acusado cometió el delito.', 'El acusado no puede ser culpable: las cámaras muestran que estaba en otra ciudad a esa hora.']] },
    pista: { n: 'Pista falsa', g: 'rel', x: ['irrelevante', 'paja'], def: 'Desvía la atención hacia otro tema y saca una conclusión como si se hubiera resuelto el asunto original.',
      c: [['Dicen que el municipio gastó demasiado en la nueva plaza. Pero ¿no es más importante hablar de la inseguridad, que nos afecta a todos? Así que no hay nada que discutir sobre la plaza.', 'Cambia de tema (la inseguridad) para evitar discutir el gasto en la plaza.', 'El gasto en la plaza fue razonable: costó lo mismo que obras parecidas, según los contratos públicos.'],
        ['Mamá, ya sé que no ordené mi cuarto, pero ¿viste lo bien que jugué en el partido? Entonces, lo del cuarto no es problema.', 'Desvía la conversación al partido; el buen juego no tiene que ver con el cuarto desordenado.', 'No ordené mi cuarto porque llegué tarde del partido; lo ordenaré mañana a primera hora.'],
        ['Me preguntas si la fábrica contamina el río. Lo que deberías preguntarte es cuántos empleos da la fábrica a esta ciudad.', 'Lleva la discusión a los empleos, que es otro tema, para no responder si la fábrica contamina.', 'La fábrica no contamina el río: los análisis de agua tomados antes y después de la descarga no muestran diferencias.']] },
    paja: { n: 'Hombre de paja', g: 'rel', x: ['pista', 'irrelevante'], def: 'Deforma o exagera la posición del otro para refutar con facilidad esa versión falsa.',
      c: [['Andrea propone reducir el recreo en cinco minutos. ¡O sea que quiere que los estudiantes no descansen nunca! Esa idea es absurda.', 'Andrea pidió cinco minutos menos, no eliminar el descanso; se ataca una versión exagerada de su propuesta.', 'Reducir el recreo en cinco minutos no conviene, porque los estudiantes ya tienen poco tiempo para almorzar.'],
        ['El concejal dice que hay que regular el ruido de las discotecas. Es evidente que está en contra de que los jóvenes se diviertan.', 'Regular el ruido no es prohibir la diversión; se le atribuye una posición que no defendió.', 'No hace falta una regulación nueva del ruido, porque la ordenanza actual ya fija límites y basta con hacerla cumplir.'],
        ['Mi hermano dice que debería comer menos azúcar. Pero yo no voy a dejar de comer para siempre solo porque él lo dice.', 'Comer menos azúcar no es dejar de comer; se responde a una exageración del consejo.', 'No necesito comer menos azúcar: mi médica revisó mis análisis y dijo que están bien.']] },
    abusivo: { n: 'Ataque a la persona: abusivo (ad hominem)', g: 'rel', x: ['circunstancial', 'tuquoque'], def: 'Rechaza una idea atacando el carácter o los defectos de quien la propone, no sus razones.',
      c: [['No le hagas caso a la propuesta de Marcos sobre el reciclaje: siempre llega tarde y es desordenado.', 'Ataca la forma de ser de Marcos, que no tiene nada que ver con si su propuesta es buena.', 'La propuesta de Marcos no es viable: el reciclaje que plantea cuesta más de lo que el colegio puede pagar.'],
        ['¿Cómo vas a creer en el informe de esa economista, si ni siquiera sabe vestirse bien?', 'La forma de vestir de la economista no dice nada sobre si su informe es correcto.', 'El informe de la economista tiene un error: usa datos de un año que no corresponde.'],
        ['La teoría de ese científico no vale nada, porque es una persona arrogante y antipática.', 'Que el científico sea antipático no prueba que su teoría sea falsa.', 'La teoría de ese científico no se sostiene, porque otros laboratorios no lograron repetir sus resultados.']] },
    circunstancial: { n: 'Ataque a la persona: circunstancial (ad hominem)', g: 'rel', x: ['abusivo', 'tuquoque'], def: 'Rechaza una afirmación por las circunstancias o los intereses de quien la dice, sin examinar sus razones.',
      c: [['Claro que el dueño de la heladería dice que sus helados son saludables: él los vende.', 'Que tenga interés en vender no prueba que lo que dice sea falso; hay que revisar la evidencia.', 'La afirmación del heladero es dudosa porque contradice la información nutricional de la etiqueta.'],
        ['No le creas a la directora cuando dice que el uniforme es útil; a ella le conviene, porque su familia tiene una tienda de uniformes.', 'El posible interés de la directora no demuestra que su argumento esté equivocado; hay que evaluar sus razones.', 'El uniforme no es tan útil como dice la directora: en los colegios del distrito que no lo usan no hubo más problemas de disciplina, según el informe distrital.'],
        ['Obviamente el asambleísta apoya la ley de pesca: viene de una provincia de la Costa.', 'Su origen no hace que sus razones sean malas; habría que examinar lo que propone la ley.', 'La ley de pesca es mala porque permite capturar especies que están en peligro, según la lista oficial.']] },
    tuquoque: { n: 'Ataque a la persona: «tú también» (tu quoque)', g: 'rel', x: ['abusivo', 'circunstancial'], def: 'Rechaza una crítica o un consejo porque quien lo da también hace lo mismo (es una forma del ataque circunstancial).',
      c: [['Ana le dice a su padre que debería dejar de fumar porque le hace daño. Él responde: «No me des consejos, que tú también fumabas en el colegio».', 'Que Ana también haya fumado no hace falso que fumar sea dañino.', 'Para rechazar el consejo habría que mostrar que fumar no hace daño; como eso es falso, el consejo es correcto aunque venga de una exfumadora.'],
        ['El profesor nos pide entregar los trabajos a tiempo, pero él demoró un mes en devolvernos los exámenes. Así que no tenemos por qué hacerle caso.', 'El retraso del profesor no hace menos válida la regla de entregar a tiempo.', 'Podemos pedirle al profesor que también cumpla sus plazos, pero la regla de entregar a tiempo sigue siendo razonable.'],
        ['Un país acusa a otro de contaminar el océano, y este responde: «Ustedes contaminan todavía más», sin dar más explicaciones.', 'Que el acusador también contamine no prueba que el acusado no lo haga.', 'El país acusado debería responder con datos sobre sus propios desechos, no con lo que hace el otro.']] },
    baculum: { n: 'Apelación a la fuerza (ad baculum)', g: 'rel', x: ['emocion'], def: 'Busca que se acepte una conclusión mediante una amenaza o una presión, no mediante razones.',
      c: [['Más te vale estar de acuerdo con mi propuesta para el proyecto, si quieres seguir en el grupo.', 'Amenaza con sacarte del grupo en vez de dar razones a favor de la propuesta.', 'Mi propuesta conviene porque podemos terminarla en dos semanas con los materiales que ya tenemos.'],
        ['El jefe les dijo a sus empleados: «Este plan es excelente, y quien opine lo contrario puede ir buscando otro trabajo».', 'La amenaza de despido no demuestra que el plan sea bueno.', 'Este plan es excelente porque redujo los costos en la sucursal donde se probó, según el informe de resultados.'],
        ['Si no aceptas que mi equipo es el mejor, no te presto más mi balón.', 'Quitar el balón es una presión, no una razón sobre la calidad del equipo.', 'Mi equipo es el mejor porque ganó el campeonato del barrio tres años seguidos.']] },
    irrelevante: { n: 'Conclusión irrelevante (ignoratio elenchi)', g: 'rel', x: ['pista', 'paja', 'emocion'], def: 'Las premisas sirven para probar una conclusión distinta de la que se afirma.',
      c: [['La contaminación del aire causa enfermedades respiratorias. Por lo tanto, hay que aprobar el proyecto de ordenanza de la alcaldía tal como está.', 'Las premisas prueban que la contaminación es dañina, no que ese proyecto concreto sea el adecuado.', 'La contaminación del aire causa enfermedades, y el estudio técnico del proyecto muestra que reduciría las emisiones de los buses; por eso conviene aprobarlo.'],
        ['Todos queremos que los estudiantes aprendan más. Por eso, hay que alargar la jornada escolar dos horas.', 'Que todos queramos que aprendan más no prueba que alargar la jornada lo consiga.', 'Hay que alargar la jornada dos horas, porque en los colegios que lo hicieron los resultados mejoraron, según un estudio comparativo.'],
        ['El fiscal habló durante media hora sobre lo grave que es un robo y concluyó que, por eso, el acusado es culpable.', 'Que el robo sea grave no prueba que este acusado lo haya cometido.', 'El acusado es culpable: sus huellas estaban en la caja fuerte y un testigo lo vio salir con el dinero.']] },
    ignorancia: { n: 'Argumento por ignorancia (ad ignorantiam)', g: 'ind', x: [], def: 'Concluye que algo es verdadero porque no se ha probado que sea falso (o al revés).',
      c: [['Nadie ha demostrado que los fantasmas no existan; por lo tanto, existen.', 'Que algo no se haya probado falso no lo vuelve verdadero.', 'Para afirmar que los fantasmas existen habría que presentar evidencia, como observaciones que otros puedan comprobar.'],
        ['Nunca se ha probado que este suplemento cause daños, así que es completamente seguro.', 'La falta de pruebas de daño no demuestra que sea seguro; quizá nunca se estudió.', 'Este suplemento es seguro: varios ensayos clínicos con miles de personas no encontraron efectos dañinos.'],
        ['Como el profesor no ha dicho que el examen será difícil, seguro será fácil.', 'Que no se haya dicho que será difícil no prueba que será fácil.', 'El examen probablemente será fácil, porque el profesor dijo que solo incluirá los temas que repasamos en clase.']] },
    autoridad: { n: 'Apelación a una autoridad inapropiada (ad verecundiam)', g: 'ind', x: ['populum'], def: 'Acepta una afirmación porque la dice alguien famoso o experto en OTRO campo, que no es autoridad en el tema.',
      c: [['Un futbolista famoso dice en un anuncio que este jarabe cura la gripe en un día; entonces, debe ser cierto.', 'Un futbolista no es experto en medicina; su fama no le da autoridad sobre la eficacia de un jarabe.', 'Un estudio de médicos investigadores mostró que este jarabe alivia los síntomas de la gripe; por eso puede ser útil.'],
        ['Mi tío, que es ingeniero civil, dice que las vacunas son peligrosas, así que no me voy a vacunar.', 'Ser ingeniero no lo convierte en experto en vacunas; habría que consultar a especialistas en salud.', 'Las vacunas aprobadas son seguras según los organismos de salud que revisan los ensayos clínicos.'],
        ['Una actriz muy conocida afirmó que la vitamina C evita todos los resfriados. Si ella lo dice, debe ser así.', 'La actriz no es una autoridad en nutrición ni en medicina.', 'Para saber si la vitamina C evita los resfriados hay que revisar lo que concluyen los estudios médicos sobre el tema.']] },
    causafalsa: { n: 'Causa falsa', g: 'ind', x: ['pendiente', 'generalizacion'], def: 'Toma como causa algo que solo ocurrió antes o al mismo tiempo, sin pruebas de que lo provocara.',
      c: [['Desde que llegó el nuevo entrenador, el equipo perdió tres partidos. Es obvio que el entrenador es la causa de las derrotas.', 'Que las derrotas vinieran después de su llegada no prueba que él las causara; pudo haber lesiones u otros factores.', 'Para saber si el entrenador influyó habría que descartar otros factores, como lesiones o la calidad de los rivales.'],
        ['Ayer usé mis medias de la suerte y aprobé el examen; las voy a usar en todos los exámenes.', 'Que aprobara después de ponérselas no significa que las medias causaran el resultado.', 'Aprobé porque estudié con un plan; voy a repetir ese plan en los próximos exámenes.'],
        ['En los meses en que se venden más helados también hay más personas que se ahogan en las playas. Por lo tanto, comer helado aumenta el riesgo de ahogarse.', 'Las dos cosas aumentan por una tercera causa: el calor, que lleva a más gente a comprar helados y a bañarse en el mar.', 'El calor explica ambas cosas: con más calor, más gente compra helados y más gente va a la playa.']] },
    pendiente: { n: 'Pendiente resbaladiza (una forma de causa falsa)', g: 'ind', x: ['causafalsa'], def: 'Afirma que un paso llevará a una cadena de consecuencias cada vez peores, sin probar que cada paso cause el siguiente.',
      c: [['Si permitimos que los estudiantes usen el celular en el recreo, luego lo usarán en clase, después nadie pondrá atención y al final el colegio fracasará.', 'Encadena consecuencias cada vez peores sin mostrar que cada paso lleve al siguiente.', 'Usar el celular en el recreo podría distraer a algunos estudiantes; conviene probarlo un mes y medir si baja la atención en clase.'],
        ['Si hoy te dejo salir hasta las diez, mañana querrás llegar a medianoche y, después, ya no vendrás a dormir.', 'No hay razones para creer que un permiso lleve necesariamente a los otros.', 'Hoy puedes salir hasta las diez; si cumples la hora, conversaremos sobre otros permisos.'],
        ['Si sube un centavo el pasaje, pronto subirán todos los precios, la gente no podrá comprar comida y habrá una crisis.', 'Supone una cadena de consecuencias extremas sin pruebas de que vaya a ocurrir.', 'Si sube el pasaje, hay que estudiar cuánto afecta al presupuesto de las familias de menores ingresos.']] },
    generalizacion: { n: 'Generalización precipitada (accidente inverso)', g: 'ind', x: ['accidente', 'composicion', 'causafalsa'], def: 'Saca una conclusión sobre todos a partir de pocos casos o de casos que no representan al grupo.',
      c: [['Conocí a dos guayaquileños muy bromistas; todos los guayaquileños deben ser así.', 'Dos casos no bastan para concluir algo sobre todos los habitantes de una ciudad.', 'Para decir algo sobre los guayaquileños habría que estudiar una muestra grande y elegida al azar.'],
        ['Leí un libro de esa editorial y no me gustó, así que todos sus libros son malos.', 'Un solo libro no representa a todos los que publica una editorial.', 'Leí varios libros de esa editorial, de autores y temas distintos, y ninguno me gustó; es probable que su estilo no sea para mí.'],
        ['Mi vecino fumó toda su vida y vivió hasta los 95 años; fumar no hace daño.', 'Un caso excepcional no anula lo que muestran estudios con millones de personas.', 'Los estudios con grandes grupos de personas muestran que fumar reduce la esperanza de vida, aunque haya excepciones.']] },
    accidente: { n: 'Accidente', g: 'pres', x: ['generalizacion'], def: 'Aplica una regla general a un caso excepcional que la regla no contempla.',
      c: [['Las promesas deben cumplirse. Le prometí a mi amigo devolverle su cuchillo, así que debo devolvérselo, aunque ahora esté furioso y amenace con lastimar a alguien.', 'La regla de cumplir las promesas no contempla un caso excepcional en el que cumplirla causaría un daño grave.', 'Las promesas deben cumplirse, salvo que hacerlo cause un daño grave; en este caso, conviene esperar a que mi amigo se calme.'],
        ['Está prohibido correr dentro del hospital. Por eso, el médico que corre hacia una emergencia está cometiendo una falta.', 'La prohibición busca evitar accidentes; no se aplica a una emergencia, que es un caso excepcional.', 'Está prohibido correr dentro del hospital, salvo en emergencias como la que atendía el médico.'],
        ['Hacer ejercicio es bueno para la salud. Por lo tanto, Pedro debería salir a correr hoy, aunque tiene fiebre alta.', 'La regla general no vale para un caso especial: con fiebre, el ejercicio puede hacer daño.', 'Hacer ejercicio es bueno para una persona sana; Pedro debe esperar a recuperarse.']] },
    compleja: { n: 'Pregunta compleja', g: 'pres', x: [], def: 'Hace una pregunta que da por hecho algo no demostrado, de modo que cualquier respuesta lo acepta.',
      c: [['¿Ya dejaste de copiar en los exámenes?', 'Cualquier respuesta, «sí» o «no», admite que antes copiabas.', 'Primero habría que preguntar: «¿Alguna vez copiaste en un examen?».'],
        ['¿Por qué tu colegio es peor que el mío?', 'Da por hecho que su colegio es peor, sin haberlo demostrado.', '¿Cómo se comparan nuestros colegios en los resultados de las pruebas nacionales?'],
        ['¿Cuánto te pagaron por votar a favor de esa ley?', 'Supone, sin pruebas, que alguien le pagó por su voto.', '¿Recibiste algún pago relacionado con tu voto? ¿Por qué votaste a favor de esa ley?']] },
    peticion: { n: 'Petición de principio (petitio principii)', g: 'pres', x: [], def: 'Usa como premisa la misma conclusión que quiere probar, a veces dicha con otras palabras.',
      c: [['Este periódico siempre dice la verdad, porque en su portada afirma que es el periódico más confiable del país.', 'Para probar que el periódico es confiable usa lo que dice el mismo periódico: supone lo que quiere demostrar.', 'Este periódico es confiable: organizaciones independientes verificaron sus noticias durante años y casi no ha tenido que publicar rectificaciones.'],
        ['Fernanda es la mejor candidata para el consejo estudiantil, porque no hay nadie más adecuado que ella para el cargo.', 'La premisa repite la conclusión con otras palabras; no da ninguna razón nueva.', 'Fernanda es la mejor candidata, porque ya organizó dos ferias de ciencias y propone un plan concreto para la biblioteca.'],
        ['El chocolate es delicioso porque tiene un sabor muy rico.', '«Delicioso» y «de sabor muy rico» dicen lo mismo: la conclusión se usa como premisa.', 'Este chocolate me parece delicioso porque combina el dulzor y el amargor, los sabores que más me gustan.']] },
    equivoco: { n: 'Equívoco', g: 'amb', x: [], def: 'Usa una palabra con dos significados distintos dentro del mismo argumento.',
      c: [['Las estrellas brillan en el cielo. Mi tía es una estrella de la televisión. Por lo tanto, mi tía brilla en el cielo.', '«Estrella» significa primero un astro y luego una persona famosa: el argumento cambia de sentido a mitad de camino.', 'Las estrellas brillan en el cielo; el Sol es una estrella; por lo tanto, el Sol brilla en el cielo.'],
        ['Un banco es un lugar para sentarse. Juan trabaja en un banco. Entonces, Juan trabaja en un lugar para sentarse.', '«Banco» se usa primero como asiento y luego como entidad financiera.', 'Juan trabaja en un banco, que es una entidad financiera; por lo tanto, trabaja con operaciones de dinero.'],
        ['El fin de una cosa es su objetivo. El fin de la vida es la muerte. Por lo tanto, la muerte es el objetivo de la vida.', '«Fin» significa «objetivo» en la primera premisa y «final» en la segunda.', 'El final de la vida es la muerte; eso no dice nada sobre cuál es el objetivo de la vida.']] },
    anfibologia: { n: 'Anfibología', g: 'amb', x: [], def: 'Saca una conclusión de una frase ambigua por su construcción gramatical, eligiendo la interpretación equivocada.',
      c: [['El cartel decía: «Se venden medias para señoras de lana». Por lo tanto, en esa tienda solo atienden a señoras hechas de lana.', 'La frase es ambigua por el orden de las palabras: «de lana» se refiere a las medias, no a las señoras.', 'El cartel quería decir «Se venden medias de lana para señoras»: la tienda vende medias de lana.'],
        ['El oráculo le dijo al rey: «Si vas a la guerra, destruirás un gran imperio». El rey fue a la guerra seguro de que ganaría, y su propio imperio fue destruido.', 'La frase era ambigua: «un gran imperio» podía ser el del enemigo o el suyo; el rey concluyó a partir de una sola interpretación.', 'Antes de concluir nada, el rey debió preguntar qué imperio sería destruido.'],
        ['La nota decía: «Vi a tu hermano con el telescopio». Así que tu hermano tenía un telescopio.', 'La oración es ambigua: quien tenía el telescopio pudo ser el que miraba, no tu hermano.', 'Si la nota dijera «Vi a tu hermano, que llevaba un telescopio», se podría concluir que él lo tenía.']] },
    enfasis: { n: 'Énfasis (acento)', g: 'amb', x: [], def: 'Cambia el sentido de una frase al resaltar una parte o al citarla fuera de contexto.',
      c: [['Un crítico escribió: «Esta película es extraordinariamente aburrida». El cartel del cine citó solo la palabra «extraordinariamente» y la presentó como un elogio del crítico.', 'Sacar una palabra de su contexto cambia por completo el sentido de lo que dijo el crítico.', 'Si se cita al crítico, hay que copiar su opinión completa: dijo que la película es «extraordinariamente aburrida».'],
        ['La profesora dijo: «No debemos hablar mal de nuestros compañeros». Un estudiante concluyó que, entonces, sí se puede hablar mal de los estudiantes de otros cursos.', 'Pone el acento en «nuestros» para sacar una conclusión que la profesora no dijo.', 'La profesora quiso decir que no se debe hablar mal de los demás; su frase no permite concluir lo contrario para otros cursos.'],
        ['Un anuncio dice en letras enormes «VUELOS A GALÁPAGOS DESDE 50 DÓLARES» y, en letra diminuta, «más impuestos y tasas, solo ida, sujeto a disponibilidad». Andrés leyó solo lo grande y concluyó que el viaje le costaría 50 dólares.', 'El tamaño de la letra pone el acento en una parte del mensaje y lleva a una conclusión que el texto completo no permite.', 'Leído completo, el anuncio dice que el precio final será mayor que 50 dólares y que solo incluye la ida.']] },
    composicion: { n: 'Composición', g: 'amb', x: ['generalizacion'], def: 'Atribuye al todo lo que es verdadero de cada una de sus partes.',
      c: [['Cada jugador de este equipo es excelente. Por lo tanto, el equipo es excelente.', 'Que cada parte sea buena no garantiza que el conjunto lo sea: los jugadores pueden no saber jugar juntos.', 'El equipo es excelente porque, jugando juntos, ganó la mayoría de sus partidos de la temporada.'],
        ['Cada ingrediente de esta receta es delicioso por separado; entonces, el plato también será delicioso.', 'Lo que vale para cada ingrediente no tiene por qué valer para la mezcla.', 'Este plato será delicioso, porque ya lo preparamos con esta receta y a todos les gustó.'],
        ['Cada ladrillo de esta pared pesa menos de tres kilos. Por lo tanto, la pared pesa menos de tres kilos.', 'El peso de cada parte no es el peso del todo: la pared suma el peso de todos los ladrillos.', 'Cada ladrillo pesa menos de tres kilos y la pared tiene cien ladrillos; por lo tanto, los ladrillos de la pared pesan menos de trescientos kilos.']] },
    division: { n: 'División', g: 'amb', x: [], def: 'Atribuye a cada parte lo que es verdadero del todo.',
      c: [['Esta universidad es muy prestigiosa. Por lo tanto, cada uno de sus estudiantes es un estudiante destacado.', 'Lo que se dice de la institución en conjunto no tiene por qué valer para cada uno de sus miembros.', 'Para saber si un estudiante es destacado hay que revisar sus propias calificaciones y trabajos.'],
        ['El agua apaga el fuego. El agua está formada por hidrógeno y oxígeno. Por lo tanto, el hidrógeno y el oxígeno apagan el fuego.', 'Las propiedades del compuesto no son las de sus partes: el hidrógeno arde y el oxígeno aviva la combustión.', 'El agua apaga el fuego por sus propiedades como compuesto, que sus elementos no tienen por separado.'],
        ['Este colegio es el más grande de la ciudad; por lo tanto, sus aulas deben ser las más grandes de la ciudad.', 'Que el colegio sea grande en conjunto no significa que cada aula lo sea.', 'Para saber el tamaño de las aulas hay que medirlas; el tamaño del colegio no lo dice.']] }
  };
  const FIDS = Object.keys(FAL);
  // Falacias que se pueden usar como distractores de f (ni ella ni las que se confunden con ella).
  const distintas = f => FIDS.filter(x => x !== f && !(FAL[f].x || []).includes(x) && !(FAL[x].x || []).includes(f));
  const caso = R => { const f = FIDS[R.int(0, FIDS.length - 1)], ci = R.int(0, FAL[f].c.length - 1); return [f, ci]; };
  const tabla = (f, ci) => RL.tablaFalacia({ nombre: FAL[f].n, grupo: GR[FAL[f].g] + ' (Copi)', por: FAL[f].c[ci][1], bien: FAL[f].c[ci][2] });
  const argBox = t => RL.caja(`<p style="margin:0">${esc(t)}</p>`, 'larg');

  C.ln32 = {
    objetivo: ['Distinguir premisas y conclusión, y reconocer los indicadores («por lo tanto», «porque», «ya que»).', 'Representar la estructura de un argumento: premisas enlazadas o convergentes.', 'Diferenciar argumentos deductivos e inductivos (generalización, analogía, causal, autoridad).', 'Reconocer y explicar las falacias según Copi: de relevancia, de inducción defectuosa, de presuposición y de ambigüedad.', 'Escribir un argumento propio sin falacias.'],
    teoria: RL.clase({
      intro: 'Un <b>argumento</b> es un conjunto de afirmaciones en el que unas (las <b>premisas</b>) se dan como razones para aceptar otra (la <b>conclusión</b>). Una <b>falacia</b> es un argumento que parece correcto pero no lo es: sus premisas no apoyan de verdad la conclusión. Seguimos la clasificación de Copi, Cohen y McMahon.',
      reglas: [
        { t: '1. Premisas y conclusión', regla: 'Indicadores de conclusión: <i>por lo tanto, por eso, así que, en consecuencia, por consiguiente, entonces</i>. Indicadores de premisa: <i>porque, ya que, puesto que, dado que</i>. La conclusión puede ir al inicio, en medio o al final.', html: RL.estandar(['Todos los mamíferos tienen pulmones.', 'Las ballenas son mamíferos.'], 'Las ballenas tienen pulmones.') },
        { t: '2. Estructura: enlazadas o convergentes', regla: 'Premisas <b>enlazadas</b>: solo apoyan la conclusión juntas (si quitas una, la otra no sirve). Premisas <b>convergentes</b>: cada una da una razón independiente.', html: `<div class="lfig2">${RL.diagrama({ grupos: [[1, 2]], c: 3 })}${RL.diagrama({ grupos: [[1], [2]], c: 3 })}</div><p class="small muted">Izquierda: 1 + 2 → 3 (enlazadas). Derecha: 1 → 3 y 2 → 3 (convergentes).</p>` },
        { t: '3. Deducción e inducción', regla: 'En un argumento <b>deductivo</b> válido, si las premisas son verdaderas, la conclusión NO puede ser falsa. Un argumento <b>inductivo</b> solo hace probable su conclusión: generalización (de casos a una regla), analogía (dos casos parecidos), causal (de lo observado a una causa) y autoridad (lo dice una fuente experta en ESE tema).' },
        { t: '4. Falacias de relevancia', regla: 'Las premisas no tienen que ver con la conclusión: apelación al pueblo, apelación a la emoción, pista falsa, hombre de paja, ataque a la persona (abusivo, circunstancial y «tú también»), apelación a la fuerza y conclusión irrelevante.' },
        { t: '5. Falacias de inducción defectuosa', regla: 'Las premisas tienen que ver, pero son demasiado débiles: argumento por ignorancia, apelación a una autoridad inapropiada, causa falsa (incluida la pendiente resbaladiza) y generalización precipitada.' },
        { t: '6. Falacias de presuposición', regla: 'Dan por hecho algo que no se ha probado: accidente, pregunta compleja y petición de principio.' },
        { t: '7. Falacias de ambigüedad', regla: 'Juegan con el doble sentido de palabras o frases: equívoco, anfibología, énfasis, composición y división.' }
      ],
      cierre: 'Para reconocer una falacia: 1) encuentra la conclusión; 2) pregúntate qué razón se da; 3) si la razón no tiene que ver (relevancia), es muy débil (inducción), supone lo que no está probado (presuposición) o depende de un doble sentido (ambigüedad), es una falacia. Después de cada ejercicio verás la tabla «Nombre (según Copi) · Por qué es falacia · Cómo sería un argumento correcto».'
    }),
    ej: [[1, 4], [0, 2], [5, 9]],
    errores: ['Creer que un argumento es falaz solo porque su conclusión es falsa (o correcto solo porque es verdadera).', 'Confundir el ataque a la persona con cualquier crítica: criticar las RAZONES de alguien no es falacia.', 'Pensar que citar a un experto siempre es falacia: solo lo es si no es experto en ESE tema.', 'Confundir la generalización precipitada (de pocos casos a todos) con el accidente (de una regla general a un caso excepcional).', 'Confundir composición (de las partes al todo) con división (del todo a las partes).', 'Buscar la conclusión solo al final: puede estar al inicio, con «porque» o «ya que» después.'],
    tarjetas: FIDS.map(f => ({ id: 'fal-' + f, fr: FAL[f].n, re: [FAL[f].def, 'Ejemplo: ' + FAL[f].c[0][0]], grupo: GR[FAL[f].g] })),
    escritura: {
      consignas: ['Escribe un argumento de 4 a 6 oraciones a favor o en contra de que el colegio prohíba el celular durante toda la jornada. Indica tu conclusión y da al menos dos premisas.', 'Escribe un argumento de 4 a 6 oraciones sobre si la ciudad debería tener más ciclovías. Usa al menos un dato que se pueda comprobar.', 'Escribe un argumento de 4 a 6 oraciones sobre si conviene estudiar en grupo para el examen de admisión. Responde también a una objeción posible.'],
      rubrica: [
        ['Conclusión clara', 'Se entiende qué defiendes, y un indicador («por lo tanto», «por eso») o el orden lo marca.'],
        ['Premisas pertinentes', 'Cada razón tiene que ver con la conclusión (no hay apelaciones a la emoción, a la fuerza ni ataques a la persona).'],
        ['Premisas suficientes', 'Las razones no se basan en uno o dos casos, ni en una autoridad que no es experta en el tema.'],
        ['Sin presuposiciones', 'No das por probado lo que quieres demostrar.'],
        ['Objeción', 'Reconoces una objeción razonable y le respondes sin deformarla.'],
        ['Norma', 'Puntuación y concordancia correctas.']
      ]
    },
    preguntas: [
      // 1) Conclusión.
      { d: 1, nivel: 'identificacion', kind: 'concepto', tipoTxt: 'Identificación · conclusión', gen: (R, o) => {
        const ai = R.int(0, ARG.length - 1), a = ARG[ai];
        const ops = a.o.map((t, i) => ({ t: esc(t), ok: i === a.c, tag: i === a.c ? null : 'noconcluye', por: 'Es una premisa: se da como razón para aceptar otra afirmación.' }));
        if (ops.length < o.nopt) ops.push({ t: 'El texto no tiene conclusión: todas las oraciones son premisas.', tag: 'noconcluye', por: 'Sí hay una afirmación que se apoya en las demás.' });
        if (ops.length < o.nopt) ops.push({ t: 'Todas las oraciones son conclusiones: ninguna apoya a otra.', tag: 'noconcluye', por: 'Hay oraciones que funcionan como razones.' });
        return RL.mc(R, o.nopt, {
          q: `<p>¿Cuál es la conclusión del argumento?</p>${RL.caja(a.o.map((t, i) => `<span class="lpn">(${i + 1})</span>&nbsp;${esc(t)}`).join(' '), 'larg')}`, ops, nivel: 'identificacion', tipo: 'conclusion', tipoTxt: 'Identificación · conclusión',
          exp: `La conclusión es la oración (${nConc(a)}): las demás se dan como razones para aceptarla.`, extraSol: RL.estandar(a.o.filter((_, i) => i !== a.c).map(t => t.replace(/^(En primer lugar|Además|Y, finalmente),\s*/, '').replace(/^\w/, m => m.toUpperCase())), a.o[a.c].replace(/^(Por lo tanto|Por eso|Entonces|Así que|Por consiguiente),?\s*/, '').replace(/^\w/, m => m.toUpperCase())),
          pide: 'encuentra la afirmación que el autor quiere que aceptes.', donde: 'busca indicadores: «por lo tanto», «por eso», «así que» anuncian la conclusión; «porque», «además», «en primer lugar» anuncian premisas. Si no hay, pregúntate: ¿qué oración se apoya en las otras?', key: `a32c:${ai}`
        });
      } },
      // 2) Qué falacia (nombres).
      { d: 1, nivel: 'identificacion', kind: 'concepto', tipoTxt: 'Identificación · nombre de la falacia', gen: (R, o) => {
        const [f, ci] = caso(R), dis = RL.barajar(R, distintas(f)).slice(0, 4);
        const ops = [{ t: FAL[f].n, ok: true }].concat(dis.map(x => ({ t: FAL[x].n, tag: 'falacia', por: FAL[x].def })));
        return RL.mc(R, o.nopt, {
          q: `<p>¿Qué falacia se comete?</p>${argBox(FAL[f].c[ci][0])}`, ops, nivel: 'identificacion', tipo: 'falacia', tipoTxt: 'Identificación · nombre de la falacia',
          exp: `${esc(FAL[f].def)}`, extraSol: tabla(f, ci), pide: 'nombra el error de razonamiento.', donde: 'pregúntate qué razón se da para la conclusión: ¿no tiene que ver (relevancia), es muy débil (inducción), supone algo no probado (presuposición) o juega con un doble sentido (ambigüedad)?', key: `f32n:${f}:${ci}`
        });
      } },
      // 3) Qué error comete (descripciones).
      { d: 2, nivel: 'critico', kind: 'problema', tipoTxt: 'Crítica · por qué es falaz', gen: (R, o) => {
        const [f, ci] = caso(R), dis = RL.barajar(R, distintas(f)).slice(0, 4);
        const ops = [{ t: FAL[f].def, ok: true }].concat(dis.map(x => ({ t: FAL[x].def, tag: 'falacia', por: 'Describe otra falacia: ' + FAL[x].n.charAt(0).toLowerCase() + FAL[x].n.slice(1) + '.' })));
        return RL.mc(R, o.nopt, {
          q: `<p>¿Qué error de razonamiento comete el siguiente argumento?</p>${argBox(FAL[f].c[ci][0])}`, ops, nivel: 'critico', tipo: 'falacia', tipoTxt: 'Crítica · por qué es falaz',
          exp: `Es ${esc(FAL[f].n.charAt(0).toLowerCase() + FAL[f].n.slice(1))}. ${esc(FAL[f].c[ci][1])}`, extraSol: tabla(f, ci), pide: 'elige la descripción que explica por qué las premisas no apoyan de verdad la conclusión.', donde: 'separa la conclusión de la razón que se da y compara esa razón con cada descripción.', key: `f32d:${f}:${ci}`
        });
      } },
      // 4) Estructura (diagrama).
      { d: 2, nivel: 'identificacion', kind: 'pasos', tipoTxt: 'Identificación · estructura del argumento', gen: (R, o) => {
        const pool = ARG.map((a, i) => i).filter(i => ARG[i].g.flat().length >= 2), ai = pool[R.int(0, pool.length - 1)], a = ARG[ai], c = nConc(a);
        const ps = a.g.flat(), ok = diagTxt(a.g, c);
        const cands = [
          [diagTxt([ps], c), 'Las premisas apoyan la conclusión cada una por su lado: no hace falta unirlas.'],
          [diagTxt(ps.map(x => [x]), c), 'Las premisas solo apoyan la conclusión juntas: por separado no bastan.'],
          [ps.map(x => c + ' → ' + x).join(' y '), 'Invierte el apoyo: la conclusión no es la razón de las premisas.'],
          [ps.concat([c]).join(' → '), 'No es una cadena: ninguna premisa se apoya en otra.'],
          [diagTxt([ps.slice(0, -1).concat([c]).sort((x, y) => x - y)], ps[ps.length - 1]), 'Toma una premisa como si fuera la conclusión.']
        ].filter(x => x[0] !== ok);
        const vis = new Set([ok]), dis = [];
        cands.forEach(([t, por]) => { if (!vis.has(t)) { vis.add(t); dis.push({ t, tag: 'estructura', por }); } });
        const ops = [{ t: ok, ok: true }].concat(dis);
        return RL.mc(R, o.nopt, {
          q: `<p>¿Qué diagrama representa la estructura del argumento? («+» une premisas que solo apoyan juntas; «→» va de las razones a lo que apoyan).</p>${RL.caja(a.o.map((t, i) => `<span class="lpn">(${i + 1})</span>&nbsp;${esc(t)}`).join(' '), 'larg')}`,
          ops, nivel: 'identificacion', tipo: 'estructura', tipoTxt: 'Identificación · estructura del argumento',
          exp: `La conclusión es (${c}). ${a.g.length === 1 && a.g[0].length > 1 ? 'Las premisas están enlazadas: cada una necesita a las otras para apoyar la conclusión.' : 'Las premisas son convergentes: cada una da una razón independiente.'}`, extraSol: RL.diagrama({ grupos: a.g, c }),
          pide: 'decide cuál es la conclusión y si las premisas la apoyan juntas o cada una por separado.', donde: 'tapa una premisa: si la otra sigue dando una razón completa, son convergentes; si queda coja, están enlazadas.', key: `a32e:${ai}`
        });
      } },
      // 5) Tipo de argumento.
      { d: 2, nivel: 'identificacion', kind: 'problema', tipoTxt: 'Identificación · tipo de argumento', gen: (R, o) => {
        const pool = ARG.map((a, i) => i).filter(i => ARG[i].tipo), ai = pool[R.int(0, pool.length - 1)], a = ARG[ai];
        const ops = [{ t: TIPO[a.tipo], ok: true }].concat(Object.keys(TIPO).filter(x => x !== a.tipo && !(['generalizacion', 'analogia'].includes(x) && ['generalizacion', 'analogia'].includes(a.tipo))).map(x => ({ t: TIPO[x], tag: 'validez', por: x === 'deductivo' ? 'La conclusión es solo probable: podría ser falsa aunque las premisas sean verdaderas.' : a.tipo === 'deductivo' ? 'Aquí la conclusión se sigue necesariamente de las premisas.' : 'El argumento no razona de esa manera.' })));
        return RL.mc(R, o.nopt, {
          q: `<p>¿Qué tipo de argumento es?</p>${RL.caja(a.o.map((t, i) => `<span class="lpn">(${i + 1})</span>&nbsp;${esc(t)}`).join(' '), 'larg')}`, ops, nivel: 'identificacion', tipo: 'tipoarg', tipoTxt: 'Identificación · tipo de argumento',
          exp: esc(TIPO[a.tipo]), pide: 'decide si la conclusión se sigue con necesidad (deductivo) o solo con probabilidad (inductivo) y de qué manera.', donde: 'pregúntate: si las premisas fueran verdaderas, ¿podría ser falsa la conclusión? Palabras como «probablemente» o «es probable» suelen indicar un argumento inductivo.', key: `a32t:${ai}`
        });
      } },
      // 6) Misma falacia.
      { d: 3, nivel: 'critico', kind: 'pasos', tipoTxt: 'Crítica · misma falacia', gen: (R, o) => {
        const [f, ci] = caso(R), cj = (ci + 1 + R.int(0, FAL[f].c.length - 2)) % FAL[f].c.length;
        const dis = RL.barajar(R, distintas(f)).slice(0, 4).map(x => { const k = R.int(0, FAL[x].c.length - 1); return { t: esc(FAL[x].c[k][0]), tag: 'falacia', por: 'Comete otra falacia: ' + FAL[x].n.charAt(0).toLowerCase() + FAL[x].n.slice(1) + '.' }; });
        const ops = [{ t: esc(FAL[f].c[cj][0]), ok: true }].concat(dis);
        return RL.mc(R, o.nopt, {
          q: `<p>¿Cuál de los argumentos de las opciones comete el mismo error de razonamiento que este?</p>${argBox(FAL[f].c[ci][0])}`, ops, nivel: 'critico', tipo: 'paralelo', tipoTxt: 'Crítica · misma falacia',
          exp: `Los dos cometen ${esc(FAL[f].n.charAt(0).toLowerCase() + FAL[f].n.slice(1))}: ${esc(FAL[f].def.charAt(0).toLowerCase() + FAL[f].def.slice(1))}`, extraSol: tabla(f, cj), pide: 'encuentra el argumento con la misma FORMA de error, aunque hable de otro tema.', donde: 'primero nombra el error del argumento del enunciado; después busca la opción que tenga ese mismo error, sin fijarte en el tema.', key: `f32p:${f}:${ci}:${cj}`
        });
      } }
    ]
  };

  root.RLEN_FAL = { FAL, GR, ARG, TIPO, PB };
  // FUENTES de los datos de los párrafos (verificadas): fotosíntesis y ciclo del agua (contenidos escolares básicos);
  // minga (tradición andina de trabajo comunitario); cacao en la Costa y la Amazonía ecuatorianas; Darwin en Galápagos
  // (1835) y El origen de las especies (1859); Galápagos, Patrimonio de la Humanidad (Unesco, 1978, primera lista);
  // Cinturón de Fuego del Pacífico; erupciones del Tungurahua (1999-2016) y del Cotopaxi (2015, 2022-2023); vigilancia
  // del Instituto Geofísico de la EPN; baquelita (Baekeland, 1907); Quito fundada en 1534; cóndor andino, ave nacional;
  // Chimborazo: cima a unos 6384 km del centro de la Tierra frente a unos 6382 km del Everest (NOAA); OMS: 150 a 300
  // minutos semanales de actividad física moderada para adultos (Directrices de la OMS, 2020); papel tornasol.
})(typeof window !== 'undefined' ? window : globalThis);
