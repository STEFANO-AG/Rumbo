/* Rumbo · Lenguaje, Unidad 2, primera parte (ln21–ln24): comprensión literal, vocabulario, idea principal e
 * inferencias. Lecciones, fichas y explicaciones paso a paso. Formato: guia.js y GUIA-EXPLICACIONES.md. Va después de
 * guia.js. Las explicaciones de «tipos» sirven para todas las preguntas de texto de ese tipo, en cualquier subtema. */
(function (W) {
  'use strict';
  const G = W.RUMBO_GUIA;
  if (!G) { console.error('Rumbo: len-guia-u2.js necesita guia.js antes en index.html.'); return; }
  const p = (t, q, r) => ({ t, por: [q, r] });

  G.add('len', {
    // ---------- Fichas ----------
    fichas: {
      'localizar-dato': {
        t: 'Encontrar un dato en un texto', tema: 'ln21', exam: 'AMBOS',
        que: 'Es volver al texto por la línea exacta, sin releerlo todo.',
        cuando: 'El texto es largo y la pregunta pide un dato: cuándo, cuánto, por qué, según quién.',
        como: ['Toma la palabra clave de la pregunta.', 'Búscala, o busca otra que signifique lo mismo.', 'Lee también la oración de antes y la de después.', 'Responde con eso a la vista.'],
        porque: 'El dato puede estar en una línea y su aclaración, en la siguiente.',
        ejemplo: 'Pregunta: «¿cuánto cuesta la entrada para niños?». El texto dice: «La entrada vale 5 dólares. Los niños pagan la mitad». La respuesta está en la segunda oración: 2,50.',
        error: 'Quedarte con el primer número que aparece.',
        rel: ['pregunta-literal', 'linea-que-prueba', 'nota-al-margen']
      },
      'que-me-piden': {
        t: '¿Qué me piden?', tema: 'ln21', exam: 'AMBOS',
        que: 'Es separar la pregunta de los datos antes de resolver.',
        cuando: 'El enunciado trae varios números o más información de la que hace falta.',
        como: ['Lee primero la última oración: casi siempre está la pregunta.', 'Escribe con tus palabras qué hay que hallar.', 'Marca los datos que sirven para eso.', 'Al terminar, revisa si respondiste a esa pregunta.'],
        porque: 'Las opciones falsas suelen ser resultados correctos de otra pregunta.',
        ejemplo: 'Curso de 40, 60 % mujeres, ¿cuántos hombres hay? Calculas 24 mujeres, y la respuesta es 16. El 24 estará entre las opciones.',
        error: 'Marcar un resultado intermedio porque aparece entre las opciones.',
        truco: 'Encierra la pregunta en un círculo antes de tocar los números.',
        rel: ['pregunta-literal', 'localizar-dato']
      },
      'orden-de-hechos': {
        t: 'Orden de los hechos', tema: 'ln21', exam: 'AMBOS',
        que: 'El orden en que se cuenta algo puede ser distinto del orden en que pasó.',
        cuando: 'Preguntan qué ocurrió primero, después, en tercer lugar o justo antes.',
        como: ['Haz una lista corta de los hechos.', 'Marca «antes de», «después de», «mientras», «ya había».', 'Pon los hechos en una línea de tiempo.', 'Cuenta desde el principio.'],
        porque: 'Quien escribe puede empezar por lo importante o por el final. Los conectores guardan el orden real.',
        ejemplo: '«Rosa compró el boleto después de hablar con su hermana». Primero habló; después compró.',
        error: 'Numerar los hechos en el orden en que los lees.',
        truco: 'Lo que va pegado a «después de» pasó primero.',
        rel: ['pregunta-literal', 'cinco-estructuras']
      },
      'parafrasis-fiel': {
        t: 'Paráfrasis fiel', tema: 'ln21', exam: 'AMBOS',
        que: 'Es decir lo mismo con otras palabras, sin quitar, agregar ni exagerar.',
        cuando: 'Preguntan «¿qué opción dice lo mismo?» o «¿qué quiere decir la frase…?».',
        como: ['¿Quita algo importante? Descarta.', '¿Agrega algo que no estaba? Descarta.', '¿Cambia «algunos» por «todos», o «puede» por «siempre»? Descarta.', '¿Invierte quién hace qué, o qué causa qué? Descarta.'],
        porque: 'Las palabras pequeñas (no, solo, algunos, aunque) deciden el sentido más que las grandes.',
        ejemplo: '«Algunos jugadores llegaron tarde» es igual a «No todos los jugadores llegaron a tiempo». «Los jugadores llegaron tarde» no es igual.',
        error: 'Elegir la opción que repite más palabras. Suele ser la trampa.',
        truco: 'Tres filtros: quita, agrega, exagera.',
        rel: ['opcion-justa', 'integracion', 'particularizacion']
      },
      'cambiar-palabra': {
        t: 'Cambiar la palabra por cada opción', tema: 'ln22', exam: 'AMBOS',
        que: 'Es probar cada significado dentro de la oración y ver cuál deja el sentido igual.',
        cuando: 'Preguntan «en el texto, ¿qué significa…?».',
        como: ['Tapa la palabra.', 'Di con tus palabras qué iría ahí.', 'Prueba cada opción en ese lugar.', 'Elige la que mantiene el sentido de toda la oración.'],
        porque: 'Una palabra puede tener muchos significados. La oración escoge uno.',
        ejemplo: '«El informe arroja pérdidas». Con «lanza» no tiene sentido. Con «muestra», sí.',
        error: 'Elegir el significado más conocido. Por eso lo ponen de trampa.',
        rel: ['pistas-de-contexto', 'tu-palabra-primero', 'sentido-figurado']
      },
      'pistas-de-contexto': {
        t: 'Cuatro pistas del contexto', tema: 'ln22', exam: 'AMBOS',
        que: 'Son las señales que delatan el significado de una palabra que no conoces.',
        cuando: 'La palabra es desconocida, pero la oración da información.',
        como: ['Busca la señal en la misma oración.', 'Decide si la palabra va a favor o en contra de esa señal.', 'Di tu propia palabra y compara.'],
        tabla: { cab: ['Pista', 'Señales', 'Ejemplo'], filas: [['Definición', 'es decir, o sea, dos puntos', 'Es frugal: come poco y sin lujos.'], ['Contraste', 'pero, en cambio, aunque', 'Parecía arduo, pero fue fácil.'], ['Ejemplo', 'como, por ejemplo', 'Cítricos como el limón y la naranja.'], ['Consecuencia', 'por eso, tan… que', 'Era tan angosto que pasaba uno solo.']] },
        porque: 'Quien escribe quiere que lo entiendan. Cuando usa una palabra difícil, suele ayudar cerca.',
        ejemplo: '«Es muy locuaz: no para de hablar». Los dos puntos lo explican: habla mucho.',
        error: 'Mirar solo la palabra y adivinar por cómo suena.',
        rel: ['cambiar-palabra', 'partir-palabra']
      },
      'sentido-figurado': {
        t: 'Sentido figurado', tema: 'ln22', exam: 'AMBOS',
        que: 'Es cuando las palabras no se entienden al pie de la letra, sino por un parecido.',
        cuando: 'Leído literalmente es absurdo o imposible.',
        como: ['Di qué sería al pie de la letra.', 'Pregunta en qué se parecen las dos cosas.', 'Aplica ese parecido al tema del texto.'],
        porque: 'La imagen dice en tres palabras lo que explicado tomaría un párrafo.',
        ejemplo: '«Echar leña al fuego» en una pelea: la leña aviva el fuego. Alguien empeoró la pelea.',
        error: 'Escoger la opción literal, como «ayudaste a cocinar».',
        rel: ['simil-o-metafora', 'cambiar-palabra']
      },
      'palabras-parecidas': {
        t: 'Palabras que se confunden', tema: 'ln22', exam: 'AMBOS',
        que: 'Son pares que suenan casi igual y significan cosas distintas.',
        cuando: 'Dos opciones se parecen mucho, o corriges un texto.',
        como: ['Escribe las dos.', 'Busca en la tabla qué significa cada una.', 'Pon el significado en la oración.'],
        tabla: { cab: ['Palabra', 'Significa', 'No confundir con'], filas: [['inminente', 'está por ocurrir', 'eminente: que destaca'], ['infligir', 'causar un daño', 'infringir: romper una norma'], ['prever', 'ver antes', 'proveer: dar lo necesario'], ['absolver', 'declarar sin culpa', 'absorber: atraer hacia dentro'], ['adolecer de', 'tener un defecto', 'carecer de: no tener'], ['aptitud', 'capacidad', 'actitud: disposición'], ['haber', 'existir; auxiliar', 'a ver: mirar']] },
        porque: 'La memoria guarda el sonido antes que el significado.',
        ejemplo: '«La erupción es inminente»: está por ocurrir. «Una científica eminente»: destacada.',
        error: 'Elegir por el sonido.',
        rel: ['familia-de-palabras', 'cambiar-palabra']
      },
      'tema-e-idea': {
        t: 'Tema e idea principal', tema: 'ln23', exam: 'AMBOS',
        que: 'El tema dice de qué habla el texto. La idea principal dice qué afirma sobre eso.',
        cuando: 'Piden el tema, la idea principal o lo que el autor quiere comunicar.',
        como: ['Pregunta: ¿de qué habla? La respuesta corta es el tema.', 'Pregunta: ¿qué dice de eso? La respuesta es la idea.', 'Fíjate en cuál de las dos te piden.'],
        tabla: { cab: ['', 'Tema', 'Idea principal'], filas: [['Forma', 'etiqueta corta, sin verbo', 'oración completa, con verbo'], ['Ejemplo', 'el riego de las plantas', 'La mañana es la mejor hora para regar.']] },
        porque: 'Muchos textos hablan de lo mismo y afirman cosas distintas. La idea los diferencia.',
        ejemplo: 'Tema: el casco en bicicleta. Idea: usar casco reduce las lesiones graves en la cabeza.',
        error: 'Marcar la etiqueta cuando piden la idea, o al revés.',
        truco: 'El tema cabe en una etiqueta. La idea necesita un verbo.',
        rel: ['prueba-de-quitar', 'opcion-justa', 'tesis-y-evidencia']
      },
      'prueba-de-quitar': {
        t: 'La prueba de quitar', tema: 'ln23', exam: 'AMBOS',
        que: 'Sirve para encontrar la idea que sostiene a las demás.',
        cuando: 'Dudas entre dos oraciones para la idea principal.',
        como: ['Tapa una oración.', '¿Las demás siguen apuntando a lo mismo? Era secundaria.', '¿Quedaron datos sueltos, sin un para qué? Tapaste la principal.'],
        porque: 'Las ideas secundarias existen para apoyar a la principal. Sin ella pierden su razón de estar.',
        ejemplo: '«El sol seca el agua. De noche salen hongos. Por eso, lo mejor es regar en la mañana». Tapa la última: quedan dos datos sin relación.',
        error: 'Creer que siempre es la primera oración. Puede ir al final, en medio o no estar escrita.',
        rel: ['tema-e-idea', 'opcion-justa', 'parrafo-una-idea']
      },
      'opcion-justa': {
        t: 'Ni muy grande ni muy chica', tema: 'ln23', exam: 'AMBOS',
        que: 'La respuesta correcta cubre todo el texto y nada más que el texto.',
        cuando: 'Idea principal, título, tesis, propósito o resumen.',
        como: ['Descarta la chica: solo habla de un párrafo o de un detalle.', 'Descarta la grande: promete más de lo que el texto trata.', 'Descarta la que dice lo contrario.', 'La que queda es la justa.'],
        porque: 'Una opción chica es verdadera, pero incompleta. Una grande suena bien, pero el texto no la prueba.',
        ejemplo: 'Texto sobre el cacao ecuatoriano. «Los alimentos»: grande. «Cómo se seca el grano»: chica. «El cacao del Ecuador»: justa.',
        error: 'Elegir un detalle solo porque es verdadero.',
        rel: ['tema-e-idea', 'prueba-de-quitar', 'parafrasis-fiel']
      },
      'resumen-tres-pasos': {
        t: 'Resumir en tres pasos', tema: 'ln23', exam: 'AMBOS',
        que: 'Un resumen dice lo esencial en pocas palabras, sin opinar.',
        cuando: 'Piden el mejor resumen, o estudias un texto largo.',
        como: ['Borra lo repetido y los ejemplos.', 'Agrupa: «manzanas, peras y uvas» pasa a «frutas».', 'Une lo que queda en una o dos oraciones con un conector.'],
        porque: 'Son los mismos pasos que mide la Redacción de la PAA: quitar, generalizar y unir.',
        ejemplo: '«Desayuna pan y café. Almuerza arroz y pollo. Merienda sopa» pasa a «Come tres veces al día, siempre comida casera».',
        error: 'Copiar la primera y la última oración.',
        rel: ['elision', 'generalizacion-paa', 'integracion']
      },
      'inferencia-con-pista': {
        t: 'Inferir con una pista', tema: 'ln24', exam: 'AMBOS',
        que: 'Es concluir algo que el texto no dice, pero que sus palabras permiten saber.',
        cuando: 'Lees «se deduce», «sugiere», «se puede inferir», «probablemente».',
        como: ['Señala la palabra del texto que da la pista.', 'Agrega solo algo que todo el mundo sabe.', 'Descarta lo que te obliga a imaginar otro dato.', 'Entre dos opciones, gana la más prudente.'],
        porque: 'Una inferencia es un paso corto. Si necesitas dos o tres suposiciones, ya es un invento.',
        ejemplo: '«Entró con el paraguas goteando». Se infiere que llueve o llovió. No se infiere que odie la lluvia.',
        error: 'Elegir algo porque podría ser verdad. Podría serlo, pero el texto no lo apoya.',
        truco: '¿Qué palabra me lo dice? Si no la puedo señalar, no la marco.',
        rel: ['linea-que-prueba', 'supuesto-negar', 'causa-y-efecto', 'detectar-sesgo']
      },
      'proposito-del-autor': {
        t: 'Propósito del autor', tema: 'ln24', exam: 'AMBOS',
        que: 'Es lo que el autor quiere que tú sepas, creas, hagas o sientas.',
        cuando: 'Preguntan para qué se escribió el texto.',
        como: ['Completa: «el autor quiere que yo…».', 'Elige el verbo: sepa (informar), crea (convencer), haga (pedir), sienta (emocionar).', 'Comprueba que valga para todo el texto, no para un párrafo.'],
        porque: 'El mismo tema sirve para informar o para convencer. Lo que cambia es la intención.',
        ejemplo: 'Un texto que explica qué fue el camino inca y quiénes lo usaban quiere que yo sepa: informar.',
        error: 'Responder con el tema («los incas») en vez del propósito («informar sobre…»).',
        rel: ['tono-del-autor', 'tipos-de-texto', 'funciones-lenguaje']
      },
      'tono-del-autor': {
        t: 'Tono del autor', tema: 'ln24', exam: 'AMBOS',
        que: 'Es la actitud con que habla: neutra, crítica, entusiasta, irónica, preocupada, prudente.',
        cuando: 'Preguntan por la actitud, o qué muestra una expresión.',
        como: ['Subraya las palabras que valoran.', 'Decide si son buenas, malas o neutras.', 'Mira si dice lo contrario de lo que piensa: es ironía.', 'Busca palabras que suavizan: «quizás», «según las pruebas».'],
        porque: 'El tono no se anuncia. Se nota en las palabras que el autor pudo cambiar y no cambió.',
        ejemplo: '«Por fin arreglaron la calle» muestra alivio y queja. «Arreglaron la calle» es neutro.',
        error: 'Confundir el tono con el tema. Un hecho triste se puede contar con tono neutro.',
        rel: ['proposito-del-autor', 'detectar-sesgo']
      },
      'supuesto-negar': {
        t: 'Supuesto: niégalo y mira si se cae', tema: 'ln24', exam: 'AMBOS',
        que: 'Un supuesto es algo que el autor da por hecho y no dice.',
        cuando: 'Lees «da por supuesto», «asume», «el argumento depende de».',
        como: ['Toma una opción y niégala.', 'Vuelve a leer el argumento con esa negación.', '¿Se cae? Era un supuesto.', '¿Sigue en pie? No lo era.'],
        porque: 'El supuesto es una pata escondida. Si la quitas, el argumento no se sostiene.',
        ejemplo: '«Compra este casco: está certificado». Supone que la certificación mide la seguridad. Niégalo y ya no hay razón para comprarlo.',
        error: 'Elegir algo que el texto sí dice. Un supuesto nunca está escrito.',
        rel: ['puente-del-argumento', 'inferencia-con-pista']
      },
      'causa-y-efecto': {
        t: 'Causa y efecto', tema: 'ln24', exam: 'AMBOS',
        que: 'La causa hace que algo ocurra. El efecto es lo que ocurre.',
        cuando: 'Preguntan «¿por qué…?» o «¿qué provocó…?».',
        como: ['«Porque», «debido a», «ya que»: lo que sigue es la causa.', '«Por eso», «así que», «en consecuencia»: lo que sigue es el efecto.', 'Escribe causa → efecto.', 'Léelo al revés para ver si te confundiste.'],
        porque: 'Las opciones falsas suelen usar los dos hechos correctos en el orden equivocado.',
        ejemplo: '«El colibrí gasta mucha energía; por eso come muchas veces». Gasta energía → come seguido.',
        error: 'Invertirlos: «gasta energía porque come mucho».',
        truco: 'La causa siempre pasa antes.',
        rel: ['juntos-no-es-causa', 'cinco-estructuras']
      },
      'juntos-no-es-causa': {
        t: 'Que ocurran juntos no prueba la causa', tema: 'ln24', exam: 'AMBOS',
        que: 'Dos cosas pueden subir a la vez sin que una provoque a la otra.',
        cuando: 'Un texto, un gráfico o una opción dice «A y B aumentaron, entonces A causa B».',
        como: ['¿Pudo ser al revés?', '¿Pudo haber una tercera causa de las dos?', '¿Pudo ser coincidencia?', 'Si alguna es posible, no está probado.'],
        porque: 'Para hablar de causa hay que comparar dos grupos que solo se diferencien en eso.',
        ejemplo: 'Cuando se venden más helados hay más bañistas. El helado no lleva a nadar: el calor causa las dos cosas.',
        error: 'Tomar un «al mismo tiempo» como un «por eso».',
        rel: ['causa-y-efecto', 'falacia-causa-falsa', 'leer-tabla-o-grafica']
      }
    },

    // ---------- Lecciones ----------
    lecciones: {
      ln21: [
        {
          t: 'Primero, qué me piden',
          para: 'Muchos puntos se pierden por responder otra pregunta. Este hábito sirve también en Matemática y Física.',
          palabras: [['Enunciado', 'el texto de la pregunta, con sus datos.'], ['Dato que sobra', 'información verdadera que no hace falta para responder.']],
          concreto: {
            t: '«En un curso de 40 estudiantes, el 60 % son mujeres. Las clases empiezan a las 07:15. ¿Cuántos hombres hay?» ¿Qué te piden?',
            pasos: [
              p('Ve a la pregunta: cuántos hombres hay.', '¿Por qué al final primero?', 'Así ya sabes para qué sirve cada dato cuando lo lees.'),
              p('Sirven: 40 estudiantes y 60 % mujeres. Sobra: 07:15.', '¿Cómo sé que sobra?', 'Tápala. Todavía puedes responder.'),
              p('Mujeres: 24. Hombres: 16.', '¿Por qué no 24?', 'Es un resultado correcto de otra pregunta. Estará entre las opciones para el que no volvió a leer.')
            ],
            cierre: 'Piden los hombres: 16.'
          },
          metodo: {
            t: 'Lee la pregunta, dila con tus palabras y vuelve a ella antes de marcar.',
            pasos: [
              p('Encierra lo que piden.', '¿Qué palabras busco?', '«Cuántos», «cuál no», «excepto», «justo después». Una sola cambia la respuesta.'),
              p('Al terminar, pregunta: ¿esto es lo que pedían?', '¿No es repetir?', 'Son tres segundos. Evitan el error más tonto y más común.')
            ],
            conecta: 'Con el curso, volver a la pregunta te habría salvado de marcar 24.'
          },
          ejemplo2: {
            cambia: 'la pregunta trae un «no»',
            t: '«¿Cuál de estos lugares NO está en la Sierra: Loja, Manta, Ambato?»',
            pasos: [
              p('Encierra el «NO». Buscas el que queda fuera.', '¿Qué pasa si no lo veo?', 'Marcas Loja, que es la primera verdadera, y pierdes el punto.'),
              p('Loja y Ambato están en la Sierra. Manta, en la Costa.', '¿Marco dos que sí?', 'Tacha los que cumplen. El que queda sin tachar es la respuesta.')
            ],
            cierre: 'Manta.'
          },
          error: 'Marcar un resultado intermedio porque «está en las opciones». Lo pusieron ahí a propósito.',
          fichas: ['que-me-piden'],
          truco: 'Encierra la pregunta antes de tocar los datos.',
          ahora: { q: '«Un libro de 200 páginas cuesta 12 dólares. Ana leyó 50 páginas el lunes. ¿Cuántas le faltan?» ¿Qué dato sobra?', sol: ['Piden páginas que faltan: 200 menos 50.', 'El precio no se usa. Sobra «12 dólares».'] }
        },
        {
          t: 'El orden en que se cuenta y el orden en que pasó',
          para: 'Las preguntas de «¿qué ocurrió primero?» tienen una trampa fija. Aquí la desarmas.',
          palabras: [['Línea de tiempo', 'una raya donde pones los hechos de izquierda a derecha, según ocurrieron.']],
          concreto: {
            t: '«Rosa compró el boleto después de hablar con su hermana, pero antes de ir al banco». Ordena los tres hechos.',
            pasos: [
              p('«Después de hablar»: primero habló, luego compró.', '¿Cómo lo sé tan rápido?', 'Lo que va pegado a «después de» ocurrió antes.'),
              p('«Antes de ir al banco»: el banco va al final.', '¿Y lo pegado a «antes de»?', 'Ocurrió después. Las dos reglas son espejo.'),
              p('Orden: habló, compró, fue al banco.', '¿Qué leíste primero?', '«Compró», y fue lo segundo que pasó. Esa es la trampa.')
            ],
            cierre: 'Habló, compró, fue al banco.'
          },
          metodo: {
            t: 'Pon cada hecho en una línea de tiempo usando los conectores.',
            pasos: [
              p('Escribe cada hecho en dos palabras.', '¿Por qué tan corto?', 'Vas a moverlos. Con frases largas te pierdes.'),
              p('Marca antes, después, mientras, ya había, por último.', '¿Qué hace «ya había»?', 'Manda ese hecho hacia atrás: «Cuando llegó, ya había salido el bus». Primero salió el bus.')
            ],
            conecta: 'Con Rosa, dos conectores bastaron para ordenar todo.'
          },
          ejemplo2: {
            cambia: 'hay cinco hechos y piden el tercero',
            t: '«Andrea creó una cuenta. Pagó después de llenar el formulario. Una semana después recibió el correo. Por último, imprimió la confirmación». ¿Qué pasó en tercer lugar?',
            pasos: [
              p('Cuenta, formulario, pago, correo, imprimir.', '¿Por qué el formulario va antes que el pago?', '«Pagó después de llenar»: llenar ocurrió primero, aunque se lee después.'),
              p('El tercero es el pago.', '¿Y si cuento como lo leí?', 'Pones el pago en segundo lugar, y esa opción estará ahí.')
            ],
            cierre: 'Pagar la inscripción.'
          },
          error: 'Copiar el orden de la lectura. Con Rosa, «compró» quedaría primero, y la oración dice lo contrario.',
          fichas: ['orden-de-hechos'],
          truco: 'Pegado a «después de»: pasó primero.',
          ahora: { q: '«Cuando llegamos al estadio, el partido ya había empezado. Antes, buscamos parqueo media hora». ¿Cuál fue el orden?', sol: ['Buscaron parqueo antes de llegar.', '«Ya había empezado»: el partido empezó antes de que llegaran.', 'Llegar fue lo último. No se sabe si el partido empezó antes o después de que buscaran parqueo.'] }
        },
        {
          t: 'Decir lo mismo con otras palabras',
          para: 'Casi todas las respuestas correctas son paráfrasis del texto. Reconocerlas te sirve en toda la prueba.',
          palabras: [['Paráfrasis', 'decir lo mismo con otras palabras.']],
          concreto: {
            t: '«Algunos jugadores llegaron tarde». ¿Cuál dice lo mismo? A) «Los jugadores llegaron tarde». B) «No todos los jugadores llegaron a tiempo».',
            pasos: [
              p('A pasó de «algunos» a todos.', '¿Es tan grave?', 'Sí. Si diez llegaron a tiempo, la original es verdadera y la A es falsa.'),
              p('B usa otras palabras, y se cumple en los mismos casos.', '¿Cómo lo compruebo?', 'Imagina un equipo donde dos llegan tarde. Las dos oraciones son ciertas.')
            ],
            cierre: 'La B.'
          },
          metodo: {
            t: 'Pasa cada opción por los filtros: ¿quita?, ¿agrega?, ¿exagera?, ¿invierte?',
            pasos: [
              p('Compara las palabras pequeñas: no, solo, algunos, aunque, puede.', '¿Por qué esas?', 'Son cortas y cambian todo. «Puede llover» y «llueve» no son lo mismo.'),
              p('Mira quién hace qué, y qué causa qué.', '¿Se invierte seguido?', 'Sí. «Practicar reduce los errores» pasa a «quien tiene menos errores practica más».')
            ],
            conecta: 'La A de los jugadores cayó en el filtro «exagera».'
          },
          ejemplo2: {
            cambia: 'la opción correcta no repite casi ninguna palabra',
            t: '«Cuanto más se practica, menos errores se cometen». ¿Dice lo mismo «Los errores disminuyen a medida que aumenta la práctica»?',
            pasos: [
              p('¿Quita o agrega? No. ¿Exagera? No.', '¿Y el orden cambiado?', 'Cambió el orden de las palabras, no la relación: más práctica, menos errores.'),
              p('Pasa todos los filtros: dice lo mismo.', '¿No sospecho porque suena distinta?', 'Al contrario. La que copia palabras suele ser la trampa.')
            ],
            cierre: 'Sí, dice lo mismo.'
          },
          error: 'Elegir la opción con más palabras iguales. Copiar palabras no es conservar el sentido.',
          fichas: ['parafrasis-fiel', 'localizar-dato'],
          truco: 'Quita, agrega, exagera, invierte.',
          ahora: { q: '«Solo los socios pueden entrar los lunes». ¿Dice lo mismo «Los socios pueden entrar solo los lunes»?', sol: ['En la primera, «solo» limita quién entra: los lunes, nadie más que los socios.', 'En la segunda, limita cuándo: los socios no entran otros días.', 'No dicen lo mismo. Se movió una palabra pequeña.'] }
        }
      ],
      ln22: [
        {
          t: 'Cambia la palabra y escucha',
          para: 'Es la pregunta de vocabulario más frecuente: una palabra conocida con un significado poco usual.',
          palabras: [['Polisemia', 'cuando una palabra tiene varios significados.']],
          concreto: {
            t: '«El informe arroja pérdidas de 200 dólares». ¿Qué significa «arroja»?',
            pasos: [
              p('Prueba «lanza»: «El informe lanza pérdidas».', '¿Tiene sentido?', 'No. Un informe no lanza nada.'),
              p('Prueba «muestra»: «El informe muestra pérdidas».', '¿Y ahora?', 'Sí. La oración sigue diciendo lo mismo.')
            ],
            cierre: 'Aquí, «arroja» significa «muestra».'
          },
          metodo: {
            t: 'Tapa la palabra, di la tuya y prueba cada opción en su lugar.',
            pasos: [
              p('Di tu palabra antes de mirar las opciones.', '¿Para qué?', 'Las opciones traen el significado más conocido, y ese te atrae.'),
              p('Lee la oración completa con cada opción.', '¿Completa?', 'Sí. Puede sonar bien junto a la palabra vecina y fallar con el resto.')
            ],
            conecta: '«Lanza» es el significado más conocido de «arroja». Por eso es la trampa.'
          },
          ejemplo2: {
            cambia: 'es un sustantivo de todos los días',
            t: '«Sobre el escritorio había una pila de exámenes». ¿Qué es «pila»?',
            pasos: [
              p('Tu palabra: «montón».', '¿De dónde sale?', 'De «sobre el escritorio» y «de exámenes». Los exámenes se amontonan.'),
              p('«Batería» o «fuente de agua» no caben ahí.', '¿No son significados de «pila»?', 'Sí, en otras oraciones. En esta, no.')
            ],
            cierre: 'Un montón de exámenes.'
          },
          error: 'Marcar el significado que ya sabías sin probarlo. Si alcanzara con ese, no te darían la oración.',
          fichas: ['cambiar-palabra', 'tu-palabra-primero'],
          truco: 'Tapa, di, prueba.',
          ahora: { q: '«La reunión se prolongó hasta la medianoche y el tema quedó en el aire». ¿Qué significa «quedó en el aire»?', sol: ['Tu idea: no se resolvió.', '«Quedó sin resolver»: encaja con una reunión larga.', 'Volar por el aire no tiene sentido para un tema.'] }
        },
        {
          t: 'Cuatro pistas para una palabra desconocida',
          para: 'No necesitas conocerla. El texto casi siempre te ayuda si sabes dónde mirar.',
          palabras: [['Contraste', 'cuando una parte va en contra de la otra.']],
          concreto: {
            t: '«Llevaba una vida frugal: comía poco y sin lujos». ¿Qué es «frugal»?',
            pasos: [
              p('La señal son los dos puntos.', '¿Qué anuncian?', 'Una explicación. Lo que sigue dice lo mismo con palabras más fáciles.'),
              p('«Comía poco y sin lujos»: una vida sencilla.', '¿Tengo que dar la definición exacta?', 'No. Con la idea alcanza para reconocer la opción.')
            ],
            cierre: 'Frugal: sencillo y moderado, sobre todo al comer.'
          },
          metodo: {
            t: 'Busca una de cuatro señales: definición, contraste, ejemplo o consecuencia.',
            pasos: [
              p('Definición: dos puntos, «es decir». Ejemplo: «como», «por ejemplo».', '¿Estas van a favor?', 'Sí. La palabra significa lo mismo que lo que la acompaña.'),
              p('Contraste: «pero», «en cambio». Consecuencia: «por eso», «tan… que».', '¿Y estas?', 'Con contraste, significa lo contrario. Con consecuencia, es la causa de lo que pasó.')
            ],
            conecta: '«Frugal» venía con definición. Fue la más directa de las cuatro.'
          },
          ejemplo2: {
            cambia: 'la pista va en contra',
            t: '«Su hermano es locuaz; ella, en cambio, habla poco». ¿Qué es «locuaz»?',
            pasos: [
              p('La señal es «en cambio»: son contrarios.', '¿Qué dice la pista?', 'Ella habla poco.'),
              p('Entonces él habla mucho.', '¿Cuál sería el error?', 'Marcar «callado». Esa es la pista, no el significado.')
            ],
            cierre: 'Locuaz: que habla mucho.'
          },
          error: 'Mirar solo la palabra y adivinar por el sonido. «Locuaz» no tiene que ver con «loco».',
          fichas: ['pistas-de-contexto', 'cambiar-palabra'],
          truco: '¿La pista va a favor o en contra? Decídelo antes de elegir.',
          ahora: { q: '«El camino era sinuoso, con curvas como las de una culebra». ¿Qué es «sinuoso»?', sol: ['La señal es un ejemplo o comparación: «como las de una culebra».', 'Sinuoso: con muchas curvas.'] }
        },
        {
          t: 'Cuando no se dice al pie de la letra',
          para: 'En poemas, relatos y conversaciones, muchas frases son absurdas si las lees literalmente.',
          palabras: [['Literal', 'al pie de la letra.'], ['Figurado', 'que se entiende por un parecido.']],
          concreto: {
            t: '«Con ese comentario echaste leña al fuego». Nadie está cocinando. ¿Qué quiere decir?',
            pasos: [
              p('Al pie de la letra: pusiste madera en una fogata.', '¿Para qué decirlo?', 'Para ver que es absurdo aquí. Esa es la señal del sentido figurado.'),
              p('¿Qué le hace la leña al fuego? Lo agranda.', '¿Eso es el parecido?', 'Sí. Es lo que las dos cosas tienen en común.'),
              p('El comentario agrandó la pelea.', '¿De dónde salió «la pelea»?', 'De la situación: se habla de un comentario que cayó mal.')
            ],
            cierre: 'Empeoraste el conflicto.'
          },
          metodo: {
            t: 'Di lo literal, busca el parecido y llévalo al tema.',
            pasos: [
              p('Pregunta: ¿qué hace esa cosa en la vida real?', '¿Por qué lo que hace?', 'El parecido suele estar en una acción o en una cualidad: brilla, pesa, quema.'),
              p('Aplica eso a la persona o a la situación.', '¿Cómo sé que acerté?', 'La oración queda con sentido y no necesitas inventar otra historia.')
            ],
            conecta: 'La leña agranda; el comentario agrandó.'
          },
          ejemplo2: {
            cambia: 'es una imagen nueva, no un dicho conocido',
            t: '«Mi abuelo tiene un calendario de arrugas en la cara».',
            pasos: [
              p('Un calendario marca el paso de los días.', '¿Y las arrugas?', 'También: aparecen con los años.'),
              p('Se le notan los años en el rostro.', '¿No dice que recuerda fechas?', 'No. La frase habla de su cara, no de su memoria.')
            ],
            cierre: 'Se le notan los años.'
          },
          error: 'Escoger la opción literal: «tiene un calendario cerca». Repite una palabra del texto y pierde el sentido.',
          fichas: ['sentido-figurado'],
          truco: 'Si es absurdo, busca el parecido.',
          ahora: { q: '«Luis tiene la agenda hasta el techo». ¿Qué quiere decir?', sol: ['Literal: una agenda que toca el techo. Absurdo.', 'Parecido: algo tan lleno que ya no cabe más.', 'Tiene muchísimas cosas que hacer.'] }
        },
        {
          t: 'Palabras que suenan casi igual',
          para: 'En las opciones ponen pares que se confunden. Con unos pocos evitas la mayoría.',
          palabras: [['Inminente', 'que está por ocurrir.'], ['Eminente', 'que destaca mucho.']],
          concreto: {
            t: '¿Cuál va? «Los técnicos avisaron que la erupción era ___». Eminente o inminente.',
            pasos: [
              p('Tu palabra: «muy próxima».', '¿Por qué?', 'Avisaron. Se avisa de algo que está por pasar.'),
              p('Eso es «inminente». «Eminente» es una persona destacada.', '¿Cómo lo recuerdo?', 'Inminente empieza como «inmediato».')
            ],
            cierre: 'Inminente.'
          },
          metodo: {
            t: 'Ponle a cada una su significado y prueba el significado, no la palabra.',
            pasos: [
              p('Cambia la palabra por su significado.', '¿Qué gano?', 'El oído se confunde con los sonidos. Con el significado, no.'),
              p('Aprende el par en una oración tuya.', '¿Por qué en una oración?', 'La memoria guarda mejor una situación que una definición suelta.')
            ],
            conecta: '«La erupción era muy próxima» suena bien. «La erupción era destacada», no.'
          },
          ejemplo2: {
            cambia: 'el par son dos verbos',
            t: '«Lo multaron por ___ la ley de tránsito». Infligir o infringir.',
            pasos: [
              p('Infringir es romper una norma. Infligir es causar un daño.', '¿Cuál se hace con una ley?', 'Se rompe.'),
              p('Va «infringir».', '¿Y «infligir»?', '«Infligir un castigo», «infligir una derrota».')
            ],
            cierre: 'Infringir.'
          },
          error: 'Elegir la que te suena más. Las dos suenan: por eso las ponen juntas.',
          fichas: ['palabras-parecidas'],
          truco: 'Inminente: casi inmediato. Infringir: romper una regla, las dos con R.',
          ahora: { q: '«Tiene buena ___ para la música: aprende canciones enteras de oído». ¿Aptitud o actitud?', sol: ['Aptitud es capacidad. Actitud es disposición, las ganas.', 'Aprender de oído es una capacidad: «aptitud».'] }
        }
      ],
      ln23: [
        {
          t: 'Del tema a la idea principal',
          para: 'Es la pregunta más repetida en lectura. Muchos fallan porque responden de qué habla y no qué dice.',
          palabras: [['Tema', 'de qué habla. Una etiqueta corta.'], ['Idea principal', 'qué afirma sobre el tema. Una oración.']],
          concreto: {
            t: '«Don Luis riega antes de las siete. A mediodía, el sol seca el agua antes de que llegue a la raíz. De noche, la humedad favorece los hongos. Por eso, la mañana es la mejor hora para regar».',
            pasos: [
              p('¿De qué habla? De la hora de regar.', '¿Eso es el tema?', 'Sí. Cabe en una etiqueta y no afirma nada.'),
              p('¿Qué dice de eso? Que la mañana es la mejor hora.', '¿Cómo sé que es la principal?', 'Las otras oraciones son razones para creerla.')
            ],
            cierre: 'Tema: la hora de regar. Idea: la mañana es la mejor hora para regar.'
          },
          metodo: {
            t: 'Dos preguntas: ¿de qué habla?, ¿qué dice de eso?',
            pasos: [
              p('Responde la primera sin verbo.', '¿Y si me sale una oración?', 'Ya pasaste a la idea. Recorta hasta que quede una etiqueta.'),
              p('Responde la segunda con verbo.', '¿Para qué fijarme en eso?', 'Así descartas opciones de una mirada: si piden la idea y la opción no tiene verbo, es el tema.')
            ],
            conecta: '«La hora de regar» no tiene verbo conjugado. «La mañana es la mejor hora», sí.'
          },
          ejemplo2: {
            cambia: 'la idea está en la primera oración',
            t: '«Usar casco reduce las lesiones graves en la cabeza. En una caída, absorbe el golpe. Quienes lo usan sufren menos lesiones».',
            pasos: [
              p('Tema: el casco.', '¿No «los accidentes»?', 'Es más grande que el texto. Se habla solo del casco.'),
              p('Idea: usar casco reduce las lesiones graves.', '¿Por qué esta y no «absorbe el golpe»?', 'Absorber el golpe explica por qué las reduce. Está al servicio de la primera.')
            ],
            cierre: 'Aquí abre el párrafo; con don Luis, lo cerraba.'
          },
          error: 'Creer que la idea principal es siempre la primera oración. Con don Luis, la primera solo contaba a qué hora riega él.',
          fichas: ['tema-e-idea'],
          truco: 'El tema cabe en una etiqueta. La idea necesita un verbo.',
          ahora: { q: '«El páramo guarda agua» y «El páramo andino». ¿Cuál es tema y cuál es idea?', sol: ['«El páramo andino» es una etiqueta: tema.', '«El páramo guarda agua» afirma algo: idea.'] }
        },
        {
          t: 'La prueba de quitar y la opción justa',
          para: 'Cuando dudas entre dos opciones, estas dos pruebas deciden.',
          palabras: [['Idea secundaria', 'una razón, un dato o un ejemplo que apoya a la principal.']],
          concreto: {
            t: 'En el texto de don Luis, ¿«De noche, la humedad favorece los hongos» es principal o secundaria?',
            pasos: [
              p('Tápala y lee el resto.', '¿Sigue en pie?', 'Sí. Todavía se entiende por qué conviene la mañana.'),
              p('Es secundaria. Ahora tapa la última oración.', '¿Qué queda?', 'El riego de don Luis, el sol y los hongos: datos sueltos. Esa sí era la principal.')
            ],
            cierre: 'Es secundaria.'
          },
          metodo: {
            t: 'Con las opciones, busca la justa: ni un detalle, ni más de lo que el texto trata.',
            pasos: [
              p('¿Habla solo de una parte? Es chica.', '¿Aunque sea verdadera?', 'Sí. La chica casi siempre es verdadera. Por eso engaña.'),
              p('¿Promete más de lo que el texto trata? Es grande.', '¿Cómo la noto?', 'Con palabras como «cualquier», «todos» o un tema muy general.')
            ],
            conecta: 'Para don Luis: «Los hongos salen de noche» es chica; «Cómo cuidar un jardín», grande.'
          },
          ejemplo2: {
            cambia: 'ahora piden un título',
            t: 'Texto del casco. ¿Cuál es el mejor título? A) «Cuándo cambiar el casco». B) «El casco: una protección que sí funciona». C) «El casco evita cualquier lesión».',
            pasos: [
              p('A es chica: solo un detalle del final.', '¿Y la C?', 'Es grande: «cualquier» promete más de lo que el texto dice.'),
              p('B cubre todo y no exagera.', '¿Un título tiene que ser una idea?', 'No siempre. Tiene que cubrir el texto completo.')
            ],
            cierre: 'La B.'
          },
          error: 'Elegir el dato más llamativo. Lo llamativo suele ser un ejemplo.',
          fichas: ['prueba-de-quitar', 'opcion-justa'],
          truco: 'Chica, grande o justa.',
          ahora: { q: 'Texto: cómo Galápagos controla las especies que llegan de fuera. Título: «Los animales del Ecuador». ¿Chico, grande o justo?', sol: ['Habla de todos los animales de todo el país.', 'El texto trata solo de las especies que llegan a las islas.', 'Es grande.'] }
        },
        {
          t: 'Resumir: borrar, agrupar y unir',
          para: 'Son los pasos que mide la Redacción de la PAA. También es la mejor manera de estudiar.',
          palabras: [['Agrupar', 'cambiar varias cosas por la palabra que las contiene: manzanas y peras, frutas.'], ['Resumen', 'lo esencial, con tus palabras y sin opinar.']],
          concreto: {
            t: 'Resume: «Marta madruga todos los días. Se levanta muy temprano. Prepara pan, café y huevos. Después camina veinte cuadras al colegio».',
            pasos: [
              p('Borra lo repetido: madrugar y levantarse temprano son lo mismo.', '¿Cuál dejo?', 'Cualquiera de las dos. Elige la más corta.'),
              p('Agrupa: «pan, café y huevos» pasa a «el desayuno».', '¿Por qué no «comida»?', 'Es demasiado grande. «Desayuno» contiene los tres y nada más.'),
              p('Une: «Marta madruga, prepara el desayuno y camina al colegio».', '¿Y las veinte cuadras?', 'Es un detalle. Si importara que es lejos, dirías «camina lejos».')
            ],
            cierre: '«Marta madruga, prepara el desayuno y camina al colegio».'
          },
          metodo: {
            t: 'Borra lo repetido y los ejemplos; agrupa las listas; une con un conector.',
            pasos: [
              p('Tacha antes de escribir.', '¿Por qué tachar?', 'Si empiezas a escribir enseguida, copias. Tachar te obliga a elegir.'),
              p('Une con la relación correcta: «por eso», «pero», «y».', '¿Importa cuál?', 'Sí. Un resumen con «porque» donde iba «aunque» dice otra cosa.')
            ],
            conecta: 'Con Marta, las acciones van en orden: una coma y una «y» fueron suficientes.'
          },
          ejemplo2: {
            cambia: 'el texto tiene dos partes que se oponen',
            t: 'Texto: el placebo puede aliviar lo que se siente; no cura la enfermedad; por eso, los medicamentos se comparan con un placebo. ¿Cuál es el mejor resumen?',
            pasos: [
              p('Tiene que estar el alivio y también el límite.', '¿Y si solo pongo una parte?', 'Es una opción chica. «El placebo alivia» suena bien y esconde la mitad.'),
              p('«Alivia, pero no cura; por eso sirve para comparar medicamentos».', '¿Qué hace el «pero»?', 'Conserva la oposición que había en el texto.')
            ],
            cierre: 'Las tres partes, en una oración.'
          },
          error: 'Copiar la primera y la última oración. Puede dejar fuera lo principal.',
          fichas: ['resumen-tres-pasos', 'elision', 'generalizacion-paa'],
          truco: 'Tapa el texto y di la idea en doce palabras o menos.',
          ahora: { q: 'Resume: «Había claveles, rosas y girasoles. Los clientes compraban, preguntaban y volvían. El puesto cerró contento».', sol: ['Agrupa: claveles, rosas y girasoles son flores.', 'Une: «El puesto de flores tuvo un buen día de ventas».'] }
        }
      ],
      ln24: [
        {
          t: 'Inferir: pista más algo que todos saben',
          para: 'Las inferencias son de las preguntas que más se fallan. La causa es siempre la misma: ir más lejos que el texto.',
          palabras: [['Inferir', 'concluir algo que no está escrito, a partir de una pista.'], ['Pista', 'la palabra del texto que lo permite.']],
          concreto: {
            t: '«Mateo entró con el paraguas cerrado y goteando». ¿Qué se puede inferir? A) Llueve o acaba de llover. B) Mateo odia la lluvia. C) Está lloviendo en toda la ciudad.',
            pasos: [
              p('A: la pista es «goteando». Todos saben que un paraguas gotea si se mojó.', '¿Es seguro?', 'Es lo más razonable. Para una inferencia es suficiente.'),
              p('B: ¿qué palabra lo dice? Ninguna.', '¿No puede ser verdad?', 'Puede. También puede encantarle. El texto da el mismo apoyo a las dos: ninguno.'),
              p('C: la pista habla de un lugar, no de toda la ciudad.', '¿Qué hizo mal?', 'Partió de algo cierto y lo estiró.')
            ],
            cierre: 'La A está apoyada. La B es inventada. La C, exagerada.'
          },
          metodo: {
            t: 'Señala la palabra que da la pista. Da un solo paso. Elige la opción más prudente.',
            pasos: [
              p('A cada opción pregúntale: ¿qué palabra me lo dice?', '¿Y si no la encuentro?', 'Descártala, aunque te parezca verdadera.'),
              p('Entre dos posibles, prefiere «probablemente», «puede», «algunos».', '¿Las absolutas siempre son falsas?', 'No siempre. Pero necesitan una prueba igual de fuerte en el texto.')
            ],
            conecta: '«Goteando» sostiene la A. La B y la C se quedan sin palabra que las apoye.'
          },
          ejemplo2: {
            cambia: 'hay que unir dos partes del texto',
            t: '«El suelo del páramo suelta agua poco a poco, incluso en los meses secos. Si se quema, pierde esa capacidad». ¿Qué pasaría en la ciudad si se quemaran los páramos?',
            pasos: [
              p('Pista 1: da agua en los meses secos. Pista 2: quemado, ya no puede.', '¿Puedo usar dos pistas?', 'Sí, si las dos están escritas. Lo que no puedes es agregar una tuya.'),
              p('Llegaría menos agua en los meses secos.', '¿Y «no habría agua nunca más»?', 'Es la versión exagerada. El texto solo habla de los meses secos.')
            ],
            cierre: 'Probablemente llegaría menos agua en los meses secos.'
          },
          error: 'Elegir algo porque sabes que es cierto. La pregunta no es si es verdad: es si el texto lo apoya.',
          fichas: ['inferencia-con-pista', 'linea-que-prueba'],
          truco: '¿Qué palabra me lo dice?',
          ahora: { q: '«Ana miró el reloj por cuarta vez y volvió a asomarse a la ventana». ¿Qué se infiere?', sol: ['Pistas: mira el reloj muchas veces y se asoma.', 'Espera a alguien o algo que tarda.', 'No se sabe a quién. Decir «espera a su novio» sería inventar.'] }
        },
        {
          t: 'Para qué lo escribió y con qué actitud',
          para: 'Propósito y tono se preguntan juntos y se confunden con el tema.',
          palabras: [['Propósito', 'lo que el autor quiere que sepas, creas, hagas o sientas.'], ['Tono', 'la actitud con que lo dice.']],
          concreto: {
            t: '«Por fin arreglaron la calle, después de tres años de promesas». ¿Qué tono tiene?',
            pasos: [
              p('Quita lo que valora: «Arreglaron la calle».', '¿Qué se perdió?', 'El dato quedó igual. Se perdió la queja.'),
              p('«Por fin» y «promesas» muestran que está cansado de esperar.', '¿No está contento?', 'También hay alivio. Pero «tres años de promesas» es un reclamo.')
            ],
            cierre: 'Tono crítico, con algo de alivio.'
          },
          metodo: {
            t: 'Propósito: completa «quiere que yo…». Tono: subraya lo que valora.',
            pasos: [
              p('¿Sepa, crea, haga o sienta? Esos son informar, convencer, pedir y emocionar.', '¿Y si hay más de uno?', 'Elige el que vale para todo el texto. Un dato suelto no lo vuelve informativo.'),
              p('Sin palabras que valoran, el tono es neutro.', '¿Aunque el tema sea triste?', 'Sí. Una noticia de un accidente puede tener tono neutro.')
            ],
            conecta: 'En la calle, «por fin» y «promesas» eran las palabras que valoraban.'
          },
          ejemplo2: {
            cambia: 'el autor suaviza lo que afirma',
            t: '«Según las pruebas disponibles, el cultivo pudo empezar en la Amazonía». ¿Qué actitud muestra?',
            pasos: [
              p('«Según las pruebas disponibles» y «pudo» bajan la fuerza.', '¿Significa que no lo cree?', 'No. Lo cree con lo que se sabe hoy, y acepta que puede cambiar.'),
              p('La actitud es prudente.', '¿Qué opción sería trampa?', '«Desconfía de los científicos». Va mucho más lejos que las palabras.')
            ],
            cierre: 'Prudente.'
          },
          error: 'Responder con el tema. «Los incas» no es un propósito. «Informar sobre los caminos incas», sí.',
          fichas: ['proposito-del-autor', 'tono-del-autor'],
          truco: 'El autor quiere que yo… (sepa, crea, haga, sienta).',
          ahora: { q: '«Excelente idea: poner la única farmacia a diez kilómetros del hospital». ¿Qué tono tiene?', sol: ['Dice «excelente idea» de algo que es mala idea.', 'Dice lo contrario de lo que piensa: tono irónico.'] }
        },
        {
          t: 'Causa y efecto, sin invertirlos',
          para: 'Las opciones usan los dos hechos correctos y cambian la flecha. Hay que mirar la dirección.',
          palabras: [['Causa', 'lo que hace que algo ocurra.'], ['Efecto', 'lo que ocurre después, por esa causa.']],
          concreto: {
            t: '«El colibrí gasta mucha energía al volar. Por eso se alimenta muchas veces al día». ¿Por qué come tantas veces?',
            pasos: [
              p('«Por eso» separa: antes está la causa; después, el efecto.', '¿Y si dijera «porque»?', 'Al revés: después de «porque» va la causa.'),
              p('Gasta energía → come muchas veces.', '¿Cómo reviso la flecha?', 'Léela al revés: «gasta energía porque come mucho». El texto no dice eso.')
            ],
            cierre: 'Porque su vuelo gasta mucha energía.'
          },
          metodo: {
            t: 'Busca la señal, dibuja la flecha y léela al revés para comprobar.',
            pasos: [
              p('«Porque, debido a, ya que» llevan a la causa. «Por eso, así que» llevan al efecto.', '¿Y si no hay señal?', 'Pregunta qué pasó primero y si lo segundo habría pasado sin eso.'),
              p('Si solo dice que ocurrieron juntas, no hay flecha.', '¿Por qué?', 'Puede haber una tercera causa. Cuando hace calor suben los helados y los bañistas; ninguno causa al otro.')
            ],
            conecta: 'En el colibrí, el texto dice «por eso». La flecha está escrita.'
          },
          ejemplo2: {
            cambia: 'dos cosas suben a la vez',
            t: '«En marzo, la biblioteca abrió más horas y prestó el doble de libros. Marzo es mes de exámenes». ¿El horario causó el aumento?',
            pasos: [
              p('Hay otra explicación: los exámenes.', '¿Entonces el horario no influyó?', 'No se sabe. Pudieron influir los dos.'),
              p('Haría falta comparar con un mes sin exámenes.', '¿Para qué?', 'Para dejar una sola diferencia y ver qué hace.')
            ],
            cierre: 'El texto no lo prueba.'
          },
          error: 'Tomar «al mismo tiempo» como «por eso».',
          fichas: ['causa-y-efecto', 'juntos-no-es-causa'],
          truco: 'La causa pasa antes. Y antes no siempre es causa.',
          ahora: { q: '«Como llovió toda la noche, se inundó la calle y no pasó el bus». Dibuja las flechas.', sol: ['Llovió → se inundó la calle.', 'Se inundó la calle → no pasó el bus.', 'La inundación es efecto de la lluvia y causa de lo del bus.'] }
        },
        {
          t: 'Lo que el autor da por hecho',
          para: 'Un supuesto no está escrito, y aun así el argumento depende de él. Hay una prueba para encontrarlo.',
          palabras: [['Supuesto', 'algo que el autor da por cierto y no dice.']],
          concreto: {
            t: '«Compra este casco: tiene certificado». ¿Qué da por hecho?',
            pasos: [
              p('Prueba: «El certificado indica que protege bien».', '¿Cómo la pruebo?', 'Niégala: «El certificado no dice nada de la protección».'),
              p('Con la negación, el consejo se cae.', '¿Qué significa?', 'Que el argumento dependía de eso. Es un supuesto.'),
              p('Prueba otra: «El casco es barato». Niégala.', '¿Se cae?', 'No. Si es caro, el certificado sigue siendo una razón. No era un supuesto.')
            ],
            cierre: 'Supone que el certificado garantiza buena protección.'
          },
          metodo: {
            t: 'Niega cada opción. La que tumba el argumento es el supuesto.',
            pasos: [
              p('Encuentra la razón y la conclusión.', '¿Para qué?', 'El supuesto está en el hueco entre las dos. Es el puente.'),
              p('Niega y vuelve a leer.', '¿Cómo se niega «todos»?', 'Con «no todos», no con «ninguno».')
            ],
            conecta: 'El puente entre «tiene certificado» y «cómpralo» es que el certificado sirva.'
          },
          ejemplo2: {
            cambia: 'es un texto de opinión',
            t: '«Los jóvenes deben aprender a controlar el celular. Por eso, el colegio debe enseñarlo». ¿Qué supone?',
            pasos: [
              p('Opción: «Ese control se puede aprender». Niega: «no se puede aprender».', '¿Qué pasa?', 'Ya no tiene sentido pedir que lo enseñen. Se cae.'),
              p('Opción: «El celular es peor que los libros». Niega.', '¿Se cae?', 'No. El argumento no compara el celular con los libros.')
            ],
            cierre: 'Supone que ese control se puede aprender y enseñar.'
          },
          error: 'Elegir algo que el texto sí dice. Si está escrito, no es un supuesto: es una razón.',
          fichas: ['supuesto-negar', 'puente-del-argumento'],
          truco: 'Niega y mira si se cae.',
          ahora: { q: '«Hay que poner más buses: la gente llega tarde al trabajo». ¿Qué supone?', sol: ['Hueco: de llegar tarde a poner buses.', 'Supone que llegan tarde por falta de buses.', 'Niégalo: si llegan tarde por levantarse tarde, más buses no ayudan. Se cae.'] }
        }
      ]
    },

    // ---------- Explicaciones de plantillas propias ----------
    expl: {
      'ln21-1': { piden: 'Decir qué hay que hallar, no hallarlo.', f: 'que-me-piden', metodo: 'Ve a la pregunta del enunciado y dila con tus palabras.', truco: 'Las trampas son datos del enunciado o pasos intermedios.',
        pasos: [
          p('Busca la oración que pregunta. Suele ser la última.', '¿Y los números?', 'Todavía no. Primero la pregunta; después sabrás para qué sirve cada uno.'),
          p('Descarta lo que ya te dan: es un dato.', '¿Y lo que se calcula en el camino?', 'Es un paso. También se descarta: no es lo que piden.')
        ] },
      'ln21-2': { piden: 'El dato que se puede tapar sin que cambie la respuesta.', f: 'que-me-piden', metodo: 'Di qué piden y arma los pasos en tu cabeza. El dato que no entra en ninguno sobra.',
        pasos: [
          p('Di qué hay que hallar y con qué cuentas se llega.', '¿Tengo que resolver?', 'No hace falta. Alcanza con saber qué pasos harías.'),
          p('Tapa cada dato. Si todavía puedes responder, ese sobra.', '¿Por qué ponen datos así?', 'En la vida real también sobra información. Miden si sabes elegir.')
        ] },
      'ln22-1': { piden: 'El significado de la palabra en esa oración, no el más conocido.', f: 'cambiar-palabra', metodo: 'Tapa la palabra, di la tuya y prueba cada opción.', truco: 'El significado más conocido suele ser la trampa.',
        pasos: [
          p('Tapa la palabra y di qué pondrías tú.', '¿De dónde lo saco?', 'De las palabras vecinas: dicen de qué cosa o situación se habla.'),
          p('Prueba cada opción en la oración completa.', '¿Todas son significados reales?', 'Varias sí, en otras oraciones. Aquí vale la que no cambia el sentido.')
        ] },
      'ln22-2': { piden: 'Lo que la expresión quiere decir, no lo que dicen sus palabras.', f: 'sentido-figurado', metodo: 'Di lo literal, busca el parecido y aplícalo a la situación.',
        pasos: [
          p('Léela al pie de la letra. ¿Es absurda ahí?', '¿Para qué?', 'Si es absurda, está en sentido figurado. La opción literal queda fuera.'),
          p('Pregunta qué hace esa cosa en la vida real y llévalo a la situación.', '¿Y si no conozco el dicho?', 'La oración ayuda. Prueba cada opción y mira cuál tiene sentido.')
        ] },
      'ln22-3': { piden: 'El significado de la palabra según la pista de la oración.', f: 'pistas-de-contexto', metodo: 'Busca la señal: dos puntos, «pero», un ejemplo o «tan… que». Decide si va a favor o en contra.',
        pasos: [
          p('Subraya la parte que explica o contrasta.', '¿Dónde está?', 'Casi siempre después de los dos puntos, de «pero» o de «porque».'),
          p('¿Va a favor o en contra? Con eso, di tu palabra.', '¿Por qué importa?', 'Con «pero» la palabra significa lo contrario de la pista. Es la trampa más común.')
        ] }
    },

    // ---------- Explicaciones por tipo de pregunta ----------
    tipos: {
      literal: { piden: 'Un dato que está escrito en el texto.', f: 'localizar-dato', metodo: 'Busca la línea con la palabra clave y compárala con las opciones.', truco: 'La correcta suele decir lo mismo con otras palabras. La que copia palabras suele ser la trampa.',
        pasos: [
          p('Toma la palabra clave de la pregunta y busca su línea.', '¿Y si no está igual?', 'Busca otra que signifique lo mismo. El texto y la pregunta no siempre usan las mismas palabras.'),
          p('Lee esa oración entera, y también la anterior y la siguiente.', '¿Por qué las vecinas?', 'Ahí puede estar la razón o la excepción: «pero», «por eso», «excepto».'),
          p('Elige la opción que dice lo mismo que la línea.', '¿Cómo descarto las demás?', 'Una cambia un dato, otra exagera y otra habla de algo que no está.')
        ] },
      secuencia: { piden: 'El lugar de un hecho en el orden en que pasó.', f: 'orden-de-hechos', metodo: 'Haz una lista corta y ordénala con los conectores, no con el orden de lectura.', truco: 'Pegado a «después de»: pasó primero.',
        pasos: [
          p('Escribe cada hecho en dos palabras.', '¿Por qué escribirlos?', 'Con cuatro o cinco hechos, la memoria los mezcla.'),
          p('Muévelos según «antes de», «después de», «ya había» y «por último».', '¿Qué trampa hay?', 'Un hecho que se lee primero y pasó segundo.'),
          p('Cuenta hasta el lugar que piden.', '¿Y si piden «justo antes»?', 'Es el que está pegado, no cualquiera de los anteriores.')
        ] },
      parafrasis: { piden: 'La opción que dice lo mismo con otras palabras.', f: 'parafrasis-fiel', metodo: 'Di la frase con tus palabras. Después pasa cada opción por los filtros.', truco: 'Quita, agrega, exagera, invierte.',
        pasos: [
          p('Di con tus palabras qué quiere decir la frase.', '¿Por qué antes de las opciones?', 'Así las comparas con tu idea y no con cómo suenan.'),
          p('Pregúntale a cada una: ¿quita, agrega, exagera o invierte algo?', '¿En qué palabras me fijo?', 'En las pequeñas: no, solo, algunos, todos, puede, aunque.')
        ] },
      vocabulario: { piden: 'Lo que significa la palabra en ese lugar del texto.', f: 'cambiar-palabra', metodo: 'Vuelve a la línea, tapa la palabra, di la tuya y prueba cada opción.', truco: 'El significado más conocido suele ser la trampa.',
        pasos: [
          p('Lee la oración completa y la anterior.', '¿No alcanza con la palabra?', 'No. La misma palabra cambia de significado de un texto a otro.'),
          p('Tápala y di qué pondrías tú.', '¿Y si no se me ocurre nada?', 'Busca una pista: una explicación, un «pero», un ejemplo o una consecuencia.'),
          p('Pon cada opción en su lugar. Quédate con la que no cambia el sentido.', '¿Y si dos encajan?', 'Lee también la oración que sigue. Una de las dos deja de tener sentido.')
        ] },
      idea: { piden: 'Lo que el texto afirma en conjunto.', f: 'tema-e-idea', metodo: 'Pregunta de qué habla y qué dice de eso. Después busca la opción justa.', truco: 'Ni chica, ni grande: justa.',
        pasos: [
          p('Di en una oración qué afirma todo el texto.', '¿Dónde miro?', 'En la primera y la última oración de cada párrafo. Pero comprueba con el resto.'),
          p('Descarta las chicas: un ejemplo, un dato, un solo párrafo.', '¿Aunque sean verdaderas?', 'Sí. Son verdaderas, pero no son lo que el texto quiere decir.'),
          p('Descarta las grandes y las que solo nombran el tema.', '¿Cómo reconozco el tema?', 'No tiene verbo: dice de qué habla, no qué afirma.')
        ] },
      tema: { piden: 'De qué habla el texto, en pocas palabras.', f: 'tema-e-idea', metodo: 'Busca la etiqueta que cubre todas las partes y nada más.',
        pasos: [
          p('Pregunta de qué habla cada oración. ¿Qué tienen en común?', '¿Y si una habla de otra cosa?', 'Mira para qué está. Casi siempre es un ejemplo de lo mismo.'),
          p('Descarta la etiqueta que deja partes fuera y la que abarca de más.', '¿Y una opción que afirma algo?', 'Esa es la idea principal. Aquí piden solo de qué trata.')
        ] },
      titulo: { piden: 'El título que cubre todo el texto sin exagerar.', f: 'opcion-justa', metodo: 'Compara cada título con el texto completo: chico, grande o justo.',
        pasos: [
          p('Di la idea principal en una oración.', '¿Por qué antes de los títulos?', 'Un título bueno la resume. Sin ella, cualquiera suena bien.'),
          p('Descarta el chico, que habla de un detalle, y el grande, que promete más.', '¿Qué palabras delatan al grande?', '«Cualquier», «todos», «siempre», o un tema muy general.')
        ] },
      secundaria: { piden: 'Una idea que apoya a la principal.', f: 'prueba-de-quitar', metodo: 'Encuentra primero la principal. Las demás que la apoyan son secundarias.',
        pasos: [
          p('Encuentra la idea que las otras explican. Esa no es la respuesta.', '¿Por qué buscarla, entonces?', 'La ponen entre las opciones. Si ya la conoces, no caes.'),
          p('Busca una razón, un dato o un ejemplo que esté en el texto.', '¿Qué más descarto?', 'Lo que el texto no dice y lo que lo contradice.')
        ] },
      resumen: { piden: 'La opción que recoge todo lo esencial, sin exagerar.', f: 'resumen-tres-pasos', metodo: 'Cuenta las partes del texto. El buen resumen las tiene todas.',
        pasos: [
          p('Di qué aporta cada párrafo en pocas palabras.', '¿Para qué?', 'Es tu lista de control: lo que falte en una opción la descarta.'),
          p('Descarta las que toman una sola parte y las que dicen «siempre» o «cualquiera».', '¿Y si dos parecen completas?', 'Mira cómo unen las partes. Cambiar un «pero» por un «porque» cambia el resumen.')
        ] },
      inferencia: { piden: 'Algo que no está escrito, pero que el texto permite saber.', f: 'inferencia-con-pista', metodo: 'Señala la pista y da un solo paso.', truco: '¿Qué palabra me lo dice? Si no hay, no la marques.',
        pasos: [
          p('Busca la parte del texto de la que habla la pregunta.', '¿No era algo que no está escrito?', 'La conclusión no está. La pista de donde sale, sí.'),
          p('Une la pista con algo que todos saben. Nada más.', '¿Puedo usar lo que sé del tema?', 'Solo lo común. Si necesitas un dato que el texto no da, vas demasiado lejos.'),
          p('Descarta la inventada y la exagerada. Queda la prudente.', '¿Cómo suena la prudente?', 'Usa «probablemente», «puede» o «algunos», o dice justo lo que la pista permite.')
        ] },
      causa: { piden: 'La causa que da el texto.', f: 'causa-y-efecto', metodo: 'Encuentra el hecho de la pregunta y busca, cerca, qué lo provocó.', truco: 'Lee tu respuesta al revés: si también suena bien, revisa la flecha.',
        pasos: [
          p('Ubica en el texto el hecho por el que preguntan.', '¿Y después?', 'Mira la oración de antes y la de después. La causa suele estar pegada.'),
          p('Busca «porque», «debido a», «por eso» o «ya que».', '¿Hacia dónde apuntan?', 'Después de «porque» va la causa. Antes de «por eso», también.'),
          p('Descarta la que invierte la flecha y la que solo es verdadera.', '¿Verdadera y mal?', 'Puede ser un dato del texto que no explica este hecho.')
        ] },
      proposito: { piden: 'Para qué se escribió el texto.', f: 'proposito-del-autor', metodo: 'Completa «el autor quiere que yo…»: sepa, crea, haga o sienta.',
        pasos: [
          p('Mira qué hace el texto casi todo el tiempo: ¿explica, defiende, cuenta o pide?', '¿Por qué casi todo el tiempo?', 'Un texto que informa puede tener una anécdota. Manda lo que hace en conjunto.'),
          p('Descarta los propósitos que valen para un solo párrafo.', '¿Y los que exageran?', 'También. «Convencer de viajar» exige que el texto lo pida.')
        ] },
      tono: { piden: 'La actitud del autor, o lo que muestra una expresión.', f: 'tono-del-autor', metodo: 'Subraya las palabras que valoran o suavizan. Eso es el tono.',
        pasos: [
          p('Quita la expresión y lee la oración sin ella.', '¿Qué gano?', 'Ves qué agregaba: duda, burla, entusiasmo o nada.'),
          p('Elige la actitud que explica esas palabras, sin ir más lejos.', '¿Qué es ir más lejos?', 'Pasar de «es prudente» a «no cree en nada». Las opciones exageradas hacen eso.')
        ] },
      conclusion: { piden: 'Lo que se puede afirmar con seguridad a partir del texto.', f: 'conclusion-que-se-sigue', metodo: 'Para cada opción, pregunta si puede ser falsa aunque el texto sea cierto.', truco: 'Lee si piden la que SÍ o la que NO se puede sostener.',
        pasos: [
          p('Lee qué piden: ¿la que se sigue o la que no se sigue?', '¿Es tan distinto?', 'Es lo contrario. Encierra el «NO» si aparece.'),
          p('Pon el texto como cierto e imagina que la opción es falsa.', '¿Qué me dice?', 'Si puedes imaginarlo, no se sigue. Si es imposible, se sigue.'),
          p('Desconfía de «solo», «el mejor», «siempre» y «todos».', '¿Qué tienen de malo?', 'Piden mucho más apoyo del que el texto suele dar.')
        ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
