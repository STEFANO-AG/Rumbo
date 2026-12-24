/* Rumbo · Lenguaje, Unidad 2, segunda parte (ln25–ln29): estructura, lectura crítica, razonamiento, análisis literario y
 * gráficos. Lecciones, fichas y explicaciones paso a paso. Formato: guia.js y GUIA-EXPLICACIONES.md. Va después de guia.js. */
(function (W) {
  'use strict';
  const T = String.raw, G = W.RUMBO_GUIA;
  if (!G) { console.error('Rumbo: len-guia-u2b.js necesita guia.js antes en index.html.'); return; }
  const p = (t, q, r) => ({ t, por: [q, r] });

  G.add('len', {
    // ---------- Fichas ----------
    fichas: {
      'tipos-de-texto': {
        t: 'Tipos de texto', tema: 'ln25', exam: 'AMBOS',
        que: 'Se clasifican por lo que hacen, no por su tema.',
        cuando: 'Preguntan qué tipo de texto es, o buscas el propósito.',
        como: ['Pregunta: ¿qué hace el texto casi todo el tiempo?', 'Busca ese verbo en la tabla.', 'No decidas por un solo párrafo.'],
        tabla: { cab: ['Tipo', 'Qué hace', 'Señal'], filas: [['Narrativo', 'cuenta hechos', 'personajes, verbos en pasado'], ['Descriptivo', 'muestra cómo es algo', 'muchos adjetivos'], ['Expositivo', 'explica', 'datos, definiciones, «porque»'], ['Argumentativo', 'defiende una postura', '«debería», razones'], ['Instructivo', 'dice cómo hacer algo', 'pasos, órdenes']] },
        porque: 'Un mismo tema puede contarse, explicarse o discutirse. Lo que cambia es la tarea.',
        ejemplo: 'Sobre un volcán: «Subimos a las cinco» narra. «Es un cono cubierto de nieve» describe. «Se formó por capas de lava» explica.',
        error: 'Decidir por una anécdota. Un texto que argumenta puede empezar con una historia.',
        rel: ['proposito-del-autor', 'cinco-estructuras', 'genero-literario']
      },
      'cinco-estructuras': {
        t: 'Cinco maneras de organizar un texto', tema: 'ln25', exam: 'AMBOS',
        que: 'La estructura es la forma en que se unen las ideas.',
        cuando: 'Preguntan cómo está organizado un texto o un párrafo.',
        como: ['Di qué hace la primera parte y qué hace la segunda.', 'Busca la relación en la tabla.', 'Usa las palabras señal para confirmar, no para decidir.'],
        tabla: { cab: ['Estructura', 'Señales', 'Dibujo'], filas: [['Secuencia', 'primero, luego, al final', 'línea de tiempo'], ['Causa y efecto', 'porque, por eso', 'flecha'], ['Problema y solución', 'el problema, para resolverlo', 'candado y llave'], ['Comparación', 'en cambio, igual que', 'dos columnas'], ['Descripción o lista', 'además, por ejemplo', 'ramas de un árbol']] },
        porque: 'Conocer el dibujo te dice dónde buscar cada idea.',
        ejemplo: '«El bus pasaba lleno. El colegio pidió otro recorrido.» Hay una dificultad y lo que se hizo: problema y solución.',
        error: 'Decidir por el tema, o por un solo conector.',
        truco: 'Dibuja el texto en 20 segundos: línea, flecha, candado, columnas o ramas.',
        rel: ['causa-y-efecto', 'orden-de-hechos', 'funcion-de-parrafo']
      },
      'funcion-de-parrafo': {
        t: 'Para qué sirve una parte del texto', tema: 'ln25', exam: 'AMBOS',
        que: 'La función es el trabajo que hace una oración o un párrafo dentro del texto.',
        cuando: 'Preguntan «¿qué función cumple…?» o «¿para qué menciona el autor…?».',
        como: ['Lee la oración de antes.', 'Completa: «esta parte sirve para…», con un verbo.', 'Elige entre presentar, definir, dar un ejemplo, dar una razón, reconocer una objeción, responderla o concluir.'],
        porque: 'Una misma oración puede ser ejemplo en un texto y conclusión en otro. Depende de sus vecinas.',
        ejemplo: '«Algunos conductores se quejan.» En un texto a favor de las ciclovías, reconoce una objeción.',
        error: 'Responder qué dice, y no para qué está.',
        truco: 'La respuesta empieza con «para».',
        rel: ['cinco-estructuras', 'voz-ajena', 'tesis-y-evidencia']
      },
      'quien-narra': {
        t: 'Quién cuenta la historia', tema: 'ln25', exam: 'PAA',
        que: 'El narrador es la voz que cuenta. No es el autor: es parte de la historia que el autor inventó.',
        cuando: 'Preguntan por el narrador, el punto de vista o quién habla.',
        como: ['Mira los verbos fuera de los diálogos.', '¿Dice «yo»? Primera persona.', '¿Dice «él» o «ella»? Tercera persona.', 'En tercera, pregunta si sabe lo que piensan todos, uno solo o ninguno.'],
        porque: 'Solo sabemos lo que el narrador sabe o quiere contar.',
        ejemplo: '«Lucía sintió su mirada.» Tercera persona, y conoce lo que siente Lucía.',
        error: 'Creer que es primera persona porque un personaje dice «yo» en un diálogo.',
        rel: ['genero-literario', 'tipos-de-texto']
      },
      'tesis-y-evidencia': {
        t: 'Tesis, razones y evidencia', tema: 'ln26', exam: 'AMBOS',
        que: 'La tesis es lo que el autor quiere que aceptes. La razón dice por qué. La evidencia lo muestra.',
        cuando: 'Lees un texto que defiende una postura.',
        como: ['Busca «debería», «hay que», «creo», «por eso».', 'Pregunta «¿por qué?»: ahí están las razones.', 'Pregunta «¿cómo lo sabe?»: ahí está la evidencia.'],
        porque: 'Si las mezclas, puedes tomar un ejemplo como si fuera la postura.',
        ejemplo: 'Tesis: el colegio debe enseñar a usar el celular. Razón: prohibirlo no enseña a controlarse. Evidencia: un caso o una cifra.',
        error: 'Tomar como tesis la opinión contraria que el autor menciona para discutirla.',
        truco: 'La tesis suele venir después de un «pero».',
        rel: ['voz-ajena', 'premisa-conclusion', 'linea-que-prueba']
      },
      'linea-que-prueba': {
        t: 'La línea que prueba la respuesta', tema: 'ln26', exam: 'PAA',
        que: 'Es la parte del texto que, leída sola, hace creer la respuesta.',
        cuando: 'Preguntan qué parte del texto prueba mejor una respuesta.',
        como: ['Responde primero la pregunta con tus palabras.', 'Lee cada cita como si fuera lo único que tienes.', 'Pregunta: ¿con esto alcanza para creer mi respuesta?', 'Elige la que la prueba, no la que trata el mismo tema.'],
        porque: 'Muchas líneas hablan del asunto. Solo una lo demuestra.',
        ejemplo: 'Respuesta: «la pesca se detuvo». «El río bajó dos metros» da la causa. «Los pescadores guardaron las redes» lo prueba.',
        error: 'Marcar una línea verdadera, cercana y del mismo tema, que no prueba nada.',
        truco: 'Tapa todo el texto menos esa línea.',
        rel: ['localizar-dato', 'inferencia-con-pista', 'tesis-y-evidencia']
      },
      'credibilidad-preguntas': {
        t: '¿Le creo? Cinco preguntas', tema: 'ln26', exam: 'AMBOS',
        que: 'Sirven para decidir cuánta confianza merece una fuente o un dato.',
        cuando: 'Piden la fuente más confiable, o tú lees una noticia.',
        como: ['¿Quién lo dice, y sabe de este tema?', '¿Cómo lo sabe: midió, preguntó o supone?', '¿Qué gana con que le creas?', '¿De cuándo es, y qué dicen otros?'],
        porque: 'Un número correcto puede dejar una impresión falsa si no sabes de cuántos y de quiénes salió.',
        ejemplo: '«9 de cada 10 alumnos recomiendan el curso», dice el curso. Preguntaron solo a los 10 que terminaron, y habían empezado 100.',
        error: 'Confiar porque hay números, o porque la página se ve bien.',
        truco: 'Quién, cómo lo sabe, qué gana.',
        rel: ['detectar-sesgo', 'falacia-autoridad', 'juntos-no-es-causa']
      },
      'detectar-sesgo': {
        t: 'Detectar el sesgo', tema: 'ln26', exam: 'AMBOS',
        que: 'Hay sesgo cuando el texto te empuja hacia un lado sin decírtelo.',
        cuando: 'Piden la versión más neutral, o la palabra que muestra una postura.',
        como: ['Subraya las palabras que juzgan: heroico, por fin, abusivo.', 'Reescribe la oración sin ellas.', 'Pregunta qué lado no aparece.'],
        porque: 'Las palabras que juzgan parecen parte del dato, y no lo son.',
        ejemplo: 'Con sesgo: «Subieron el pasaje de manera abusiva». Neutral: «El pasaje subió de 35 a 45 centavos».',
        error: 'Creer que todo texto con opinión es falso. Tener postura no es mentir.',
        rel: ['hecho-u-opinion', 'tono-del-autor', 'credibilidad-preguntas']
      },
      'voz-ajena': {
        t: '¿Quién piensa esto?', tema: 'ln26', exam: 'AMBOS',
        que: 'En un texto hablan varias voces: la del autor y las de quienes él cita.',
        cuando: 'Preguntan qué opina el autor, o quién sostiene una idea.',
        como: ['Busca «según», «algunos dicen», «se suele creer».', 'Mira si después viene «pero» o «sin embargo».', 'Lo que va detrás del «pero» suele ser del autor.'],
        porque: 'Para discutir una idea, primero hay que contarla. Contarla no es aceptarla.',
        ejemplo: '«Algunos dirán que el ahorro de uno solo no sirve. No estoy de acuerdo.» La primera idea es de otros.',
        error: 'Atribuir al autor la opinión que él está discutiendo.',
        truco: '«Algunos dicen» casi siempre anuncia un «pero».',
        rel: ['tesis-y-evidencia', 'funcion-de-parrafo', 'textos-pareados']
      },
      'textos-pareados': {
        t: 'Comparar dos textos', tema: 'ln26', exam: 'AMBOS',
        que: 'Son dos textos, A y B, sobre el mismo asunto. Preguntan en qué coinciden, en qué difieren o qué respondería uno al otro.',
        cuando: 'Ves «Texto A» y «Texto B».',
        como: ['Escribe la tesis de A y la de B en una línea cada una.', 'Marca en qué están de acuerdo.', 'Busca el punto exacto en que se separan.', 'Para «¿qué respondería B?», usa solo lo que B dice.'],
        porque: 'Casi nunca se contradicen en todo. Suelen aceptar el mismo dato y sacar conclusiones distintas.',
        ejemplo: 'Los dos aceptan que hay hogares sin quién ayude con las tareas. A pide eliminarlas; B, mejorarlas.',
        error: 'Marcar como acuerdo algo que solo dice uno.',
        truco: 'En «¿en qué coinciden?», busca una línea en A y otra en B. Si falta una, descarta.',
        rel: ['tesis-y-evidencia', 'voz-ajena']
      },
      'puente-del-argumento': {
        t: 'El puente entre la razón y la conclusión', tema: 'ln27', exam: 'AMBOS',
        que: 'Es la idea, casi nunca escrita, que permite pasar de la razón a la conclusión.',
        cuando: 'Vas a fortalecer, debilitar o encontrar un supuesto.',
        como: ['Escribe la razón.', 'Escribe la conclusión.', 'Pregunta: ¿qué tiene que ser cierto para pasar de una a otra?'],
        porque: 'Los argumentos se rompen por ahí. La razón puede ser cierta y el puente, malo.',
        ejemplo: 'Razón: quienes desayunan sacan mejores notas. Conclusión: dar desayuno subirá las notas. Puente: mejoran por el desayuno.',
        error: 'Escribir como puente algo que el texto ya dice.',
        truco: 'Dos cajas y una flecha. La respuesta está en la flecha.',
        rel: ['fortalecer-debilitar', 'supuesto-negar', 'premisa-conclusion']
      },
      'fortalecer-debilitar': {
        t: 'Fortalecer o debilitar un argumento', tema: 'ln27', exam: 'AMBOS',
        que: 'Es encontrar el dato que hace más o menos creíble la conclusión.',
        cuando: 'Lees «si fuera cierto, ¿cuál apoyaría o debilitaría más…?».',
        como: ['Escribe la conclusión exacta.', 'Encuentra el puente.', 'Acepta cada opción como cierta y pregunta: ¿ahora creo más, menos o igual?', 'Descarta las de «igual».'],
        tabla: { cab: ['Dato', 'Efecto'], filas: [['da otra causa posible', 'debilita'], ['descarta otra causa', 'fortalece'], ['compara grupos iguales', 'fortalece o debilita mucho'], ['habla del costo o del gusto', 'casi siempre, ninguno']] },
        porque: 'La pregunta dice «si fuera cierto». No te piden decidir si lo es.',
        ejemplo: '«Quienes desayunan también duermen más» debilita: la mejora puede venir del sueño.',
        error: 'Elegir algo en contra del plan y no de la conclusión. Que sea caro no cambia si funciona.',
        rel: ['puente-del-argumento', 'juntos-no-es-causa', 'seguro-o-probable']
      },
      'conclusion-que-se-sigue': {
        t: '¿Qué se puede concluir?', tema: 'ln27', exam: 'AMBOS',
        que: 'Una conclusión se sigue si el texto te obliga a aceptarla.',
        cuando: 'Lees «se concluye», «se puede afirmar con seguridad» o «no se puede sostener».',
        como: ['No agregues nada tuyo.', 'Imagina que la opción es falsa: ¿choca con el texto?', 'Si choca, se sigue. Si no choca, no se sigue.', 'Entre dos, elige la más modesta.'],
        porque: 'Mientras más promete una opción, más pruebas necesita.',
        ejemplo: '«Todos los que aprobaron fueron al curso. Martina no fue.» Se sigue que Martina no aprobó.',
        error: 'Elegir la más interesante.',
        rel: ['premisa-conclusion', 'cuantos-son', 'inferencia-con-pista']
      },
      'cuantos-son': {
        t: 'Todos, la mayoría, algunos', tema: 'ln27', exam: 'AMBOS',
        que: 'Estas palabras deciden si puedes pasar del grupo a una persona.',
        cuando: 'El texto habla de un grupo y la opción, de uno de sus miembros.',
        como: ['Encuentra la palabra de cantidad.', 'De «todos» o «ninguno» sí puedes pasar a cada uno.', 'De «la mayoría» o «algunos», no.'],
        porque: 'Con «la mayoría» siempre queda alguien fuera, y puede ser justo esa persona.',
        ejemplo: '«La mayoría del curso aprobó. Ana es del curso.» No se sabe si Ana aprobó.',
        error: 'Leer «muchos» como si dijera «todos».',
        rel: ['silogismo-circulos', 'negar-todos', 'conclusion-que-se-sigue']
      },
      'simil-o-metafora': {
        t: 'Símil o metáfora', tema: 'ln28', exam: 'PAA',
        que: 'Las dos comparan. El símil lo dice con «como», «parece» o «igual que». La metáfora no: dice que una cosa es la otra.',
        cuando: 'Un texto compara dos cosas que no son iguales.',
        como: ['Busca «como», «parece», «igual que» o «cual».', '¿Está? Es símil.', '¿No está, y una cosa toma el nombre de otra? Es metáfora.'],
        porque: 'La metáfora es más fuerte: borra la palabra que comparaba.',
        ejemplo: '«Su risa era como una campana»: símil. «Su risa era una campana»: metáfora.',
        error: 'Llamar metáfora a todas las figuras.',
        truco: 'Con «como», símil.',
        rel: ['sentido-figurado', 'personificacion', 'hiperbole']
      },
      'personificacion': {
        t: 'Personificación', tema: 'ln28', exam: 'PAA',
        que: 'Da acciones o sentimientos de persona a una cosa, a un animal o a una idea.',
        cuando: 'Una cosa habla, se queja, ríe o decide.',
        como: ['Encuentra quién hace la acción.', '¿Es una cosa o un animal?', '¿La acción es solo de personas? Es personificación.'],
        porque: 'Acerca las cosas al lector: es más fácil sentir algo por quien se queja.',
        ejemplo: '«La ventana se quejaba del viento.» Las ventanas no se quejan.',
        error: 'Confundirla con metáfora. Aquí no se cambia el nombre de la cosa: se le da vida.',
        rel: ['simil-o-metafora', 'sentido-figurado']
      },
      'hiperbole': {
        t: 'Hipérbole', tema: 'ln28', exam: 'PAA',
        que: 'Exagera a propósito una cantidad, un tamaño o una emoción.',
        cuando: 'Lo que se dice es imposible de tan grande.',
        como: ['Pregunta si puede ser verdad.', '¿Es imposible porque exagera? Es hipérbole.'],
        porque: 'Exagerar muestra cómo se sintió, no cómo fue.',
        ejemplo: '«Te esperé mil años en la parada.»',
        error: 'Confundirla con paradoja. La paradoja une contrarios; la hipérbole solo agranda.',
        rel: ['paradoja', 'simil-o-metafora']
      },
      'paradoja': {
        t: 'Paradoja', tema: 'ln28', exam: 'PAA',
        que: 'Une dos ideas que parecen contrarias y que, pensadas juntas, tienen sentido.',
        cuando: 'Una frase parece contradecirse.',
        como: ['Encuentra las dos ideas contrarias.', 'Pregunta en qué situación serían ciertas las dos.'],
        porque: 'Obliga a detenerse. Lo que parecía un error resulta ser una verdad.',
        ejemplo: '«En esa casa llena de gente me sentí más solo que nunca.»',
        error: 'Pensar que está mal escrita.',
        rel: ['hiperbole', 'sentido-figurado']
      },
      'genero-literario': {
        t: 'Géneros literarios', tema: 'ln28', exam: 'PAA',
        que: 'Son las tres grandes formas de la literatura: lírico, narrativo y dramático.',
        cuando: 'Preguntan a qué género pertenece un fragmento.',
        como: ['¿Alguien cuenta hechos? Narrativo.', '¿Alguien expresa lo que siente, casi siempre en verso? Lírico.', '¿Solo hablan los personajes, con indicaciones de escena? Dramático.'],
        tabla: { cab: ['Género', 'Qué hace', 'Ejemplos'], filas: [['Lírico', 'expresa', 'poema, canción'], ['Narrativo', 'cuenta', 'cuento, novela, leyenda'], ['Dramático', 'representa', 'obra de teatro']] },
        porque: 'Lo que decide es quién habla y para qué, no si rima.',
        ejemplo: '«LUIS (cerrando la puerta): No voy a volver.» Está hecho para actuarse: dramático.',
        error: 'Llamar dramático a un texto triste. Aquí «dramático» quiere decir «de teatro».',
        rel: ['quien-narra', 'verso-estrofa-rima', 'tipos-de-texto']
      },
      'verso-estrofa-rima': {
        t: 'Verso, estrofa y rima', tema: 'ln28', exam: 'PAA',
        que: 'Son las partes de un poema.',
        cuando: 'Preguntan cómo está organizado un poema.',
        como: ['Cuenta los renglones: son los versos.', 'Cuenta los grupos separados por un espacio: son las estrofas.', 'Mira cómo terminan los versos: si suenan igual, riman.'],
        tabla: { cab: ['Parte', 'Es'], filas: [['Verso', 'un renglón'], ['Estrofa', 'un grupo de versos'], ['Rima', 'finales que suenan igual'], ['Hablante', 'la voz del poema; no es el autor']] },
        porque: 'Cada estrofa suele traer una idea, como un párrafo.',
        ejemplo: 'Dieciséis versos en grupos de cuatro: cuatro estrofas de cuatro versos.',
        error: 'Decirlo al revés: «cuatro versos de cuatro estrofas». La estrofa contiene versos.',
        truco: 'Verso es renglón. Estrofa es párrafo.',
        rel: ['genero-literario', 'simil-o-metafora']
      },
      'leer-tabla-o-grafica': {
        t: 'Leer una tabla o un gráfico', tema: 'ln29', exam: 'PAA',
        que: 'Es sacar datos de un dibujo o cuadro y compararlos con lo que dice el texto.',
        cuando: 'La lectura trae una tabla, barras, líneas o un pastel.',
        como: ['Lee el título: de qué son los datos.', 'Mira la unidad: ¿personas, dólares, por ciento?', 'Encuentra la fila, barra o punto que piden.', 'Pregunta si el texto dice lo mismo que los datos.'],
        porque: 'Los números dicen cuánto. No dicen por qué, ni qué pasará después.',
        ejemplo: 'Enero 40, febrero 60, marzo 30. «Subieron cada mes» es falso: en marzo bajaron.',
        error: 'Mirar solo los dos primeros datos, o sacar causas de un gráfico.',
        truco: 'Título, unidad, dato. En ese orden.',
        rel: ['juntos-no-es-causa', 'linea-que-prueba', 'localizar-dato']
      }
    },

    // ---------- Lecciones ----------
    lecciones: {
      ln25: [
        {
          t: 'Qué hace el texto: cuenta, muestra, explica, defiende o instruye',
          para: 'Saber el tipo de texto te dice qué buscar: hechos, rasgos, causas, razones o pasos.',
          palabras: [['Expositivo', 'que explica un tema, sin tomar partido.'], ['Argumentativo', 'que defiende una postura con razones.']],
          concreto: {
            t: '«Los eclipses de Sol ocurren cuando la Luna se pone entre el Sol y la Tierra. Por eso solo se ven desde una franja del planeta.» ¿Qué tipo es?',
            pasos: [
              p('¿Cuenta algo que le pasó a alguien? No.', '¿Y «ocurren»?', 'Habla de lo que pasa siempre, no de una historia.'),
              p('¿Quiere convencerme de algo? No. ¿Me hace entender algo? Sí.', '¿Cuál es la señal?', '«Cuando» y «por eso»: da razones de cómo funciona.')
            ],
            cierre: 'Es expositivo.'
          },
          metodo: {
            t: 'Pregunta qué hace casi todo el tiempo: contar, mostrar, explicar, defender o instruir.',
            pasos: [
              p('Ponle un verbo al texto completo.', '¿Por qué un verbo?', 'El tema no sirve para distinguirlos. La acción, sí.'),
              p('No decidas por la primera oración.', '¿Por qué?', 'Muchos textos que defienden una idea empiezan con una historia corta.')
            ],
            conecta: 'El verbo del texto de los eclipses es «explica».'
          },
          ejemplo2: {
            cambia: 'el mismo tema, con otra tarea',
            t: '«Los colegios deberían suspender clases el día del eclipse: es una oportunidad única para aprender.» ¿Y este?',
            pasos: [
              p('Dice «deberían» y da una razón.', '¿No explica el eclipse?', 'Lo menciona, pero no te enseña cómo funciona. Te quiere convencer.'),
              p('Es argumentativo.', '¿Qué cambió?', 'El tema es el mismo. Cambió lo que hace.')
            ],
            cierre: 'Es argumentativo.'
          },
          error: 'Decidir por el tema: «habla de ciencia, entonces es expositivo».',
          fichas: ['tipos-de-texto', 'proposito-del-autor'],
          truco: 'Ponle un verbo: cuenta, muestra, explica, defiende, instruye.',
          ahora: { q: '«Precaliente el horno. Mezcle la harina con los huevos. Hornee media hora.» ¿Qué tipo es?', sol: ['Da pasos, con verbos que ordenan.', 'Es instructivo.'] }
        },
        {
          t: 'Cinco dibujos para organizar un texto',
          para: 'La estructura es el mapa. Si la ves, sabes dónde está cada idea sin releer.',
          palabras: [['Estructura', 'cómo se unen las ideas de un texto.']],
          concreto: {
            t: 'El mismo tema, tres veces. A) «Hay muchos perros sin dueño. El municipio hará campañas de esterilización.» B) «Pocas mascotas están esterilizadas. Por eso nacen más crías.» C) «El perro con dueño recibe vacunas; el de la calle, en cambio, no.»',
            pasos: [
              p('A: una dificultad y lo que se hará. Problema y solución: candado y llave.', '¿Y si no dice «problema»?', 'No hace falta. Pregunta si la segunda parte intenta arreglar la primera.'),
              p('B: una cosa provoca la otra. Causa y efecto: flecha.', '¿No es también un problema?', 'Sí, pero no propone arreglarlo. Solo explica de dónde viene.'),
              p('C: mira a dos a la vez. Comparación: dos columnas.', '¿Qué lo delata?', '«En cambio», y que cada rasgo se repite para los dos.')
            ],
            cierre: 'El tema no cambió. La estructura cambió tres veces.'
          },
          metodo: {
            t: 'Di qué hace la primera parte y qué hace la segunda. La relación entre las dos es la estructura.',
            pasos: [
              p('Escríbelo en dos palabras: «dificultad, arreglo», «causa, efecto».', '¿Y si son varias partes?', 'Si van en orden de tiempo, es secuencia. Si son rasgos sueltos, es descripción o lista.'),
              p('Confirma con las palabras señal.', '¿No puedo empezar por ellas?', 'Un «porque» suelto aparece en cualquier texto. Manda la relación entre las partes grandes.')
            ],
            conecta: 'En los perros, cada par de palabras te dio un dibujo distinto.'
          },
          ejemplo2: {
            cambia: 'hay una señal que engaña',
            t: '«Primero, el bus es más barato que el taxi. Segundo, contamina menos. En cambio, el taxi es más rápido.»',
            pasos: [
              p('«Primero» y «segundo» parecen una secuencia.', '¿Por qué no lo es?', 'No son hechos en el tiempo. Numeran diferencias.'),
              p('Habla del bus y del taxi con los mismos criterios.', '¿Entonces?', 'Es comparación.')
            ],
            cierre: 'Comparación, aunque diga «primero».'
          },
          error: 'Decidir por un conector suelto. Mira qué relación hay entre las partes grandes.',
          fichas: ['cinco-estructuras'],
          truco: 'Línea, flecha, candado, columnas, ramas. Dibuja uno por cada texto que leas.',
          ahora: { q: '«El humedal se secaba. Los vecinos cerraron un canal y el agua volvió.» ¿Qué estructura es?', sol: ['Primera parte: una dificultad.', 'Segunda parte: lo que hicieron para resolverla.', 'Problema y solución.'] }
        },
        {
          t: '¿Para qué está ahí esta parte?',
          para: 'La PAA pregunta mucho por la función. La trampa es contestar qué dice.',
          palabras: [['Función', 'el trabajo que hace una parte dentro del texto.'], ['Objeción', 'una razón en contra.']],
          concreto: {
            t: 'Texto a favor de las ciclovías: «Hacen más segura la ciudad. Impiden que un carro invada el espacio de la bici. Algunos conductores se quejan de que quitan carriles. Sin embargo, una calle segura vale más». ¿Para qué está la tercera oración?',
            pasos: [
              p('Qué dice: que algunos se quejan.', '¿No es esa la respuesta?', 'No. Eso es el contenido. Piden el trabajo que hace.'),
              p('Mira las vecinas: antes hay una razón a favor; después, «sin embargo».', '¿Qué hace entonces?', 'Trae una razón en contra, para responderla enseguida.'),
              p('Sirve para reconocer una objeción.', '¿Por qué hablaría en contra de sí mismo?', 'Muestra que pensó en los dos lados. Eso convence más.')
            ],
            cierre: 'Reconoce una objeción.'
          },
          metodo: {
            t: 'Completa «esta parte sirve para…» con un verbo, mirando a sus vecinas.',
            pasos: [
              p('Prueba: presentar, definir, dar un ejemplo, dar una razón, objetar, responder o concluir.', '¿Cómo distingo razón de ejemplo?', 'La razón dice por qué. El ejemplo muestra un caso con nombre, lugar o número.'),
              p('Comprueba quitándola: ¿qué le faltaría al texto?', '¿Qué me dice eso?', 'Lo que falta es su trabajo.')
            ],
            conecta: 'Sin la tercera oración, el «sin embargo» no tendría a quién responder.'
          },
          ejemplo2: {
            cambia: 'ahora preguntan por la segunda oración',
            t: 'En el mismo texto, ¿para qué está «Impiden que un carro invada el espacio de la bici»?',
            pasos: [
              p('Antes dice que hacen más segura la ciudad.', '¿Qué pregunta surge?', '«¿Por qué?» Y esta oración la contesta.'),
              p('Sirve para dar una razón.', '¿No es un ejemplo?', 'No cuenta un caso concreto. Explica cómo protegen siempre.')
            ],
            cierre: 'Da una razón.'
          },
          error: 'Elegir la opción que repite el contenido. Es verdadera, pero no contesta «para qué».',
          fichas: ['funcion-de-parrafo', 'voz-ajena'],
          truco: 'La respuesta empieza con «para».',
          ahora: { q: 'Un texto sobre el sueño dice: «Por ejemplo, en un colegio de Cuenca…». ¿Para qué sirve?', sol: ['Trae un caso concreto, con lugar.', 'Sirve para dar un ejemplo de lo dicho antes.'] }
        },
        {
          t: 'Quién cuenta la historia',
          para: 'En los relatos de la PAA preguntan quién narra. Se resuelve mirando los verbos.',
          palabras: [['Narrador', 'la voz que cuenta la historia.'], ['Tercera persona', 'cuando cuenta lo que hacen «él» o «ella».']],
          concreto: {
            t: '«Lucía bajó las gradas. Sintió la mirada de su papá. —Yo no voy —dijo.» ¿Quién narra?',
            pasos: [
              p('Aparta el diálogo: «Yo no voy» lo dice Lucía.', '¿Por qué apartarlo?', 'Ese «yo» es del personaje, no de quien cuenta.'),
              p('Lo demás dice «bajó», «sintió»: ella. Tercera persona.', '¿Es la mamá la que cuenta?', 'No hay ninguna señal de eso. Nadie de la familia dice «yo vi a Lucía».'),
              p('Sabe lo que Lucía siente.', '¿Eso importa?', 'Sí. Dice hasta dónde ve ese narrador: dentro de Lucía.')
            ],
            cierre: 'Un narrador en tercera persona, que sabe lo que siente Lucía.'
          },
          metodo: {
            t: 'Quita los diálogos. Mira los verbos que quedan: ¿yo o ella?',
            pasos: [
              p('«Bajé» es primera persona. «Bajó» es tercera.', '¿Y si dice «nosotros»?', 'También es primera: quien cuenta está dentro de la historia.'),
              p('En tercera, pregunta de quién conoce los pensamientos.', '¿Qué opciones hay?', 'De todos, de uno solo o de ninguno, como una cámara.')
            ],
            conecta: 'Con Lucía: verbos en tercera, y pensamientos de una sola persona.'
          },
          ejemplo2: {
            cambia: 'quien narra es un personaje',
            t: '«Mi hermana bajó las gradas. Me miró y no dijo nada.» ¿Quién narra?',
            pasos: [
              p('«Mi» y «me»: hay un «yo» fuera de los diálogos.', '¿Pero la acción es de ella?', 'Sí. No importa de quién se habla, sino quién habla.'),
              p('Primera persona: un hermano o una hermana.', '¿Sabe lo que ella siente?', 'No. Solo ve que no dijo nada.')
            ],
            cierre: 'Primera persona, un personaje.'
          },
          error: 'Decir que el narrador es el autor. El autor puede inventar una voz de niña, de perro o de anciano.',
          fichas: ['quien-narra'],
          truco: 'Fuera de los diálogos, busca «yo», «me», «mi».',
          ahora: { q: '«El perro esperaba en la puerta. Sabía que ella no iba a volver.» ¿Quién narra y qué sabe?', sol: ['Verbos en tercera persona.', 'Conoce lo que sabe el perro. Es un narrador en tercera persona.'] }
        }
      ],
      ln26: [
        {
          t: 'Tesis, razones y evidencia',
          para: 'En los textos que defienden una postura, casi todas las preguntas salen de aquí.',
          palabras: [['Tesis', 'la postura que el autor quiere que aceptes.'], ['Evidencia', 'el dato, caso o prueba que la muestra.']],
          concreto: {
            t: '«Muchos piden prohibir el celular en clase. Pero esconderlo no enseña nada. El colegio debe enseñar a usarlo con reglas. En un colegio de Loja, con dos reglas claras, bajaron las distracciones.» ¿Cuál es la tesis?',
            pasos: [
              p('«Muchos piden prohibir» es de otros.', '¿Cómo lo sé?', 'Dice «muchos piden», y enseguida viene «pero».'),
              p('Lo que él quiere: «El colegio debe enseñar a usarlo con reglas».', '¿Qué señal hay?', '«Debe». Dice qué habría que hacer.'),
              p('Razón: esconderlo no enseña. Evidencia: el caso de Loja.', '¿Por qué separarlas?', 'La razón explica. La evidencia muestra que pasa en la realidad.')
            ],
            cierre: 'Tesis: enseñar a usarlo con reglas claras.'
          },
          metodo: {
            t: 'Busca qué quiere que aceptes. Luego pregunta «¿por qué?» y «¿cómo lo sabe?».',
            pasos: [
              p('Mira después de los «pero» y en el último párrafo.', '¿Por qué ahí?', 'Muchos autores empiezan con lo que otros dicen. Su postura viene cuando lo contradicen o al cerrar.'),
              p('Comprueba: ¿las demás partes trabajan para esta?', '¿Y si no?', 'Tomaste una razón o un ejemplo. Sube un nivel.')
            ],
            conecta: 'El caso de Loja trabaja para la tesis. Por eso no puede ser la tesis.'
          },
          ejemplo2: {
            cambia: 'preguntan qué dato apoya una afirmación',
            t: 'Afirmación: «Prevenir es más barato que corregir». ¿Qué dato la apoya? A) «Eliminar las cabras costó años y mucho dinero». B) «Las cabras vivían en Santiago».',
            pasos: [
              p('La afirmación compara costos.', '¿Para qué fijarme?', 'La evidencia tiene que hablar de costos. Lo demás es relleno verdadero.'),
              p('La A da el costo de corregir. La B da un lugar.', '¿B es falsa?', 'No. Es verdadera y no apoya nada.')
            ],
            cierre: 'La A.'
          },
          error: 'Tomar como tesis la idea que el autor menciona para discutirla.',
          fichas: ['tesis-y-evidencia', 'voz-ajena'],
          truco: 'Tesis, ¿por qué?, ¿cómo lo sabe?',
          ahora: { q: '«Hay que plantar árboles nativos. Resisten mejor la sequía. En Quito, tras el verano, sobrevivieron más que los eucaliptos.» Señala las tres partes. (Los datos son inventados.)', sol: ['Tesis: hay que plantar árboles nativos.', 'Razón: resisten mejor la sequía.', 'Evidencia: lo que pasó en Quito tras el verano.'] }
        },
        {
          t: 'La línea que prueba la respuesta',
          para: 'La PAA hace una pregunta y luego pide la parte del texto que la prueba. Son dos puntos en juego.',
          palabras: [['Probar', 'hacer que alguien lo crea leyendo solo eso.']],
          concreto: {
            t: 'Texto: «El río bajó dos metros. Los pescadores guardaron las redes». Respuesta: «La pesca se detuvo». ¿Qué parte la prueba?',
            pasos: [
              p('Lee sola la primera: «El río bajó dos metros».', '¿Prueba que se detuvo la pesca?', 'No. Con el río bajo quizás siguieron pescando. Da la causa, no el hecho.'),
              p('Lee sola la segunda: «guardaron las redes».', '¿Y esta?', 'Sí. Quien guarda las redes dejó de pescar.')
            ],
            cierre: 'La segunda.'
          },
          metodo: {
            t: 'Responde con tus palabras y pregúntale a cada cita: ¿con esto solo alcanza?',
            pasos: [
              p('No mires las citas antes de responder.', '¿Por qué?', 'Todas son del texto y todas suenan bien. Necesitas saber qué buscas.'),
              p('Descarta las que solo hablan del mismo tema.', '¿Cómo las noto?', 'Después de leerlas, tu respuesta sigue sin estar probada.')
            ],
            conecta: '«El río bajó» habla del tema. «Guardaron las redes» prueba la respuesta.'
          },
          ejemplo2: {
            cambia: 'una cita explica y otra solo repite palabras',
            t: 'Pregunta: ¿por qué a un adolescente le cuesta dormirse temprano? A) «La necesidad de dormir no disminuye». B) «La hormona del sueño empieza a liberarse más tarde en la noche».',
            pasos: [
              p('Mi respuesta: porque su cuerpo le da sueño más tarde.', '¿Qué busco?', 'Una línea que hable de la hora en que llega el sueño.'),
              p('La B dice justo eso. La A dice cuánto necesita dormir.', '¿A engaña?', 'Sí. Repite «dormir» y es verdadera, pero contesta otra pregunta.')
            ],
            cierre: 'La B.'
          },
          error: 'Elegir la línea más cercana o la que repite palabras de la pregunta.',
          fichas: ['linea-que-prueba', 'tesis-y-evidencia'],
          truco: 'Tapa el resto y pregunta: ¿con esto alcanza?',
          ahora: { q: 'Respuesta: «Ana estaba nerviosa». ¿Qué línea la prueba? A) «Ana llegó a las ocho». B) «Ana se comía las uñas y no leía la misma línea dos veces igual».', sol: ['La A solo da la hora.', 'La B muestra una conducta de alguien nervioso.', 'Es la B.'] }
        },
        {
          t: '¿Le creo? Fuentes y sesgo',
          para: 'Leer con criterio te sirve para el examen y para no caer en noticias falsas.',
          palabras: [['Fuente', 'de dónde sale la información.'], ['Sesgo', 'cuando un texto te empuja hacia un lado sin avisar.']],
          concreto: {
            t: '«9 de cada 10 alumnos recomiendan nuestro curso», dice la publicidad del curso. ¿Le crees?',
            pasos: [
              p('¿Quién lo dice? Quien lo vende. ¿Qué gana? Clientes.', '¿Entonces es mentira?', 'No necesariamente. Es una razón para preguntar más.'),
              p('¿A quién preguntaron? Solo a los que terminaron.', '¿Qué cambia?', 'Los que se fueron, quizás descontentos, no cuentan.'),
              p('Si empezaron 100, terminaron 10 y 9 lo recomiendan, son 9 de 100 de los que empezaron.', '¿El dato era falso?', 'Era correcto. Lo falso era la impresión que dejaba.')
            ],
            cierre: 'No alcanza para confiar.'
          },
          metodo: {
            t: 'Tres preguntas: ¿quién lo dice?, ¿cómo lo sabe?, ¿qué gana?',
            pasos: [
              p('Prefiere a quien mide o estudia ese tema.', '¿Un médico siempre es confiable?', 'Sobre salud, más que otros. Sobre economía, igual que cualquiera.'),
              p('Para el sesgo, borra las palabras que juzgan.', '¿Cuáles son?', 'Heroico, abusivo, por fin, merecido. Si al borrarlas queda un dato, ahí estaba el empujón.')
            ],
            conecta: 'En el curso falló la segunda pregunta: cómo lo sabían.'
          },
          ejemplo2: {
            cambia: 'hay que elegir la versión más neutral',
            t: 'A) «El heroico equipo local cayó con la frente en alto». B) «El equipo local perdió 2 a 1 en el último minuto».',
            pasos: [
              p('Borra lo que juzga en A: «heroico», «con la frente en alto».', '¿Qué queda?', '«El equipo local cayó.» Todo lo demás era valoración.'),
              p('En B no hay nada que borrar.', '¿Neutral es lo mismo que completo?', 'No. Puede faltar información. Pero no te empuja.')
            ],
            cierre: 'La B.'
          },
          error: 'Confiar porque «tiene números». Antes pregunta: ¿de cuántos y de quiénes?',
          fichas: ['credibilidad-preguntas', 'detectar-sesgo'],
          truco: 'Quién, cómo lo sabe, qué gana.',
          ahora: { q: 'Quieres saber cuánto subieron los precios el mes pasado. ¿A quién le crees más: a un vendedor, al INEC o a una publicidad?', sol: ['El vendedor conoce solo sus productos.', 'La publicidad quiere vender.', 'El INEC mide los precios de todo el país con un método.'] }
        },
        {
          t: 'Dos textos frente a frente',
          para: 'Los textos A y B asustan porque son largos. Con dos líneas de resumen se vuelven manejables.',
          palabras: [['Coincidir', 'estar de acuerdo en algo.'], ['Discrepar', 'no estar de acuerdo.']],
          concreto: {
            t: 'A: «Las tareas aumentan la desigualdad: no todos tienen quien los ayude. Hay que eliminarlas». B: «La desigualdad en los hogares es real. Por eso, las tareas deben ser cortas y poder hacerse sin ayuda». ¿En qué coinciden?',
            pasos: [
              p('A quiere eliminarlas. B quiere cambiarlas.', '¿Para qué escribirlo?', 'Ya tienes en qué discrepan. Ahora buscas lo común.'),
              p('Los dos aceptan que los hogares son desiguales.', '¿Cómo compruebo?', 'Hay una línea en cada texto que lo dice. Si falta en uno, no es acuerdo.')
            ],
            cierre: 'Coinciden en que las condiciones de los hogares son desiguales.'
          },
          metodo: {
            t: 'Una línea para la tesis de A, otra para la de B. Después, busca el punto en común y el punto en que se separan.',
            pasos: [
              p('Para «¿en qué coinciden?», exige una prueba en cada texto.', '¿Y si lo dice uno y el otro calla?', 'No es acuerdo. Callar no es aceptar.'),
              p('Para «¿qué respondería B a A?», usa solo ideas de B.', '¿Y si se me ocurre algo mejor?', 'No cuenta. Preguntan por B, no por ti.')
            ],
            conecta: 'Los dos partieron del mismo dato y llegaron a propuestas distintas.'
          },
          ejemplo2: {
            cambia: 'piden la respuesta de uno al otro',
            t: '¿Qué respondería B a la propuesta de A de eliminar las tareas?',
            pasos: [
              p('B acepta el problema y propone tareas cortas que se hagan sin ayuda.', '¿Diría que A miente?', 'No. Coincide con A en el problema.'),
              p('Respondería: «no hay que eliminarlas, sino hacerlas posibles para todos».', '¿Por qué esa?', 'Sale de lo que B escribió y contesta justo a la propuesta de A.')
            ],
            cierre: 'Cambiarlas, en vez de eliminarlas.'
          },
          error: 'Marcar como acuerdo algo que solo dice uno.',
          fichas: ['textos-pareados', 'tesis-y-evidencia'],
          truco: 'Coincidir pide dos pruebas: una en A y otra en B.',
          ahora: { q: 'A: «El turismo da trabajo, hay que promoverlo». B: «El turismo da trabajo, pero necesita límites». ¿En qué coinciden y en qué no?', sol: ['Coinciden: el turismo da trabajo. Lo dicen los dos.', 'Discrepan: A quiere más, B quiere límites.'] }
        }
      ],
      ln27: [
        {
          t: 'El puente que nadie dice',
          para: 'Entre la razón y la conclusión hay un paso. Ahí se ganan las preguntas de razonamiento.',
          palabras: [['Puente', 'la idea que permite pasar de la razón a la conclusión.']],
          concreto: {
            t: '«En mi curso, quienes desayunan sacan mejores notas. Entonces, dar desayuno subirá las notas.» ¿Cuál es el puente?',
            pasos: [
              p('Razón: quienes desayunan sacan mejores notas.', '¿Es cierta?', 'La aceptamos. La pregunta es si alcanza para la conclusión.'),
              p('Conclusión: dar desayuno las subirá.', '¿Qué saltó?', 'Pasó de «van juntos» a «uno causa el otro».'),
              p('Puente: las notas mejoran por el desayuno.', '¿Y si no fuera por eso?', 'Tal vez quienes desayunan también duermen más. Entonces el desayuno no cambiaría nada.')
            ],
            cierre: 'El puente es que el desayuno causa las buenas notas.'
          },
          metodo: {
            t: 'Escribe la razón, escribe la conclusión y pregunta qué tiene que ser cierto para pasar de una a otra.',
            pasos: [
              p('Dibuja dos cajas y una flecha.', '¿Para qué el dibujo?', 'Te obliga a mirar la flecha, que es lo que el texto no dice.'),
              p('Escribe el puente con «porque» o «si… entonces…».', '¿Cómo sé que acerté?', 'Niégalo. Si el argumento se cae, era el puente.')
            ],
            conecta: 'Con el desayuno, la flecha decía «por eso».'
          },
          ejemplo2: {
            cambia: 'la conclusión compara dos cosas',
            t: '«La calculadora no acabó con la matemática. Entonces, la inteligencia artificial no acabará con la escritura.»',
            pasos: [
              p('Razón: lo que pasó con la calculadora. Conclusión: lo que pasará con otra herramienta.', '¿Qué falta?', 'Que las dos se parezcan en lo que importa.'),
              p('Puente: las dos herramientas hacen un trabajo parecido.', '¿Es cierto?', 'Se puede discutir. La calculadora hace una cuenta; la otra puede hacer la tarea completa.')
            ],
            cierre: 'El puente es el parecido entre las dos.'
          },
          error: 'Escribir como puente algo que ya está en el texto. El puente falta: por eso hay que buscarlo.',
          fichas: ['puente-del-argumento', 'supuesto-negar'],
          truco: 'La respuesta está en la flecha.',
          ahora: { q: '«Este arroz es de Daule. Entonces, es bueno.» ¿Cuál es el puente?', sol: ['Razón: es de Daule. Conclusión: es bueno.', 'Puente: el arroz de Daule es bueno.'] }
        },
        {
          t: 'Fortalecer y debilitar: toca el puente',
          para: 'Es de las preguntas más difíciles del examen. Con el puente a la vista, dejan de serlo.',
          palabras: [['Debilitar', 'hacer que la conclusión sea menos creíble.'], ['Fortalecer', 'hacerla más creíble.']],
          concreto: {
            t: 'Sigue el argumento del desayuno. ¿Qué hace cada dato? A) «Quienes desayunan también duermen más». B) «Se dio desayuno a la mitad del curso, elegida por sorteo, y esa mitad mejoró más». C) «El desayuno cuesta un dólar».',
            pasos: [
              p('A ofrece otra causa: el sueño.', '¿Prueba que el desayuno no sirve?', 'No, pero ya no puedes estar tan seguro. Debilita.'),
              p('B compara dos grupos iguales, salvo por el desayuno.', '¿Por qué importa el sorteo?', 'Reparte a los que duermen bien entre los dos grupos. Fortalece.'),
              p('C habla del precio.', '¿No es algo en contra?', 'Es algo en contra de hacerlo. La conclusión era «subirá las notas», y el precio no cambia las notas.')
            ],
            cierre: 'A debilita, B fortalece y C no toca el puente.'
          },
          metodo: {
            t: 'Acepta cada opción como cierta y pregunta: ¿ahora creo más, menos o igual en la conclusión?',
            pasos: [
              p('Escribe la conclusión exacta, con sus palabras.', '¿Por qué exacta?', 'Las trampas atacan una conclusión parecida, que nadie dijo.'),
              p('Descarta las de «igual». Entre las que quedan, elige la que más mueve.', '¿Y si no creo que la opción sea cierta?', 'La pregunta dice «si fuera cierta». No la discutas.')
            ],
            conecta: 'El precio te deja igual: ni más ni menos seguro de que suban las notas.'
          },
          ejemplo2: {
            cambia: 'es una deducción de una planta',
            t: '«Con poca luz, las hojas se ponen amarillas. El helecho está amarillo. Entonces recibe poca luz.» Dos datos: A) está junto a una ventana y lo riegan en exceso; B) tiene tres años. ¿Cuál lo debilita?',
            pasos: [
              p('El puente: solo la falta de luz las pone amarillas.', '¿Es cierto?', 'No lo dice. Puede haber otras causas, como con la cancha mojada.'),
              p('La ventana y el exceso de riego dan otra causa. La edad no dice nada de la luz.', '¿Cuál elijo?', 'La que ofrece otra explicación.')
            ],
            cierre: 'Lo debilita estar junto a la ventana y con exceso de riego.'
          },
          error: 'Elegir una opción en contra del plan, y no de la conclusión.',
          fichas: ['fortalecer-debilitar', 'puente-del-argumento'],
          truco: '¿Más, menos o igual?',
          ahora: { q: '«Desde que pusieron la cámara, hay menos robos en la cuadra. La cámara funciona.» Da un dato que lo debilite.', sol: ['Hace falta otra causa posible.', 'Por ejemplo: «Ese mismo mes empezó a patrullar la policía».'] }
        },
        {
          t: 'Qué se puede concluir y qué no',
          para: 'Aquí se cae quien elige la opción más interesante. Gana la más modesta.',
          palabras: [['Seguirse', 'que el texto te obliga a aceptarlo.'], ['Modesta', 'la opción que promete poco.']],
          concreto: {
            t: '«Todos los que aprobaron fueron al curso de nivelación. Martina no fue.» ¿Qué se concluye?',
            pasos: [
              p('Imagina que Martina aprobó.', '¿Para qué imaginar eso?', 'Para ver si choca. Si aprobó, tuvo que ir al curso.'),
              p('Choca: no fue. Entonces no aprobó.', '¿Y «no se presentó al examen»?', 'No choca que se haya presentado. Pudo rendir y no aprobar.')
            ],
            cierre: 'Martina no aprobó. Nada más.'
          },
          metodo: {
            t: 'Imagina que la opción es falsa. Si choca con el texto, se sigue.',
            pasos: [
              p('Mira la palabra de cantidad: todos, la mayoría, algunos.', '¿Qué permite cada una?', 'De «todos» pasas a cada uno. De «la mayoría» o «algunos», no.'),
              p('Desconfía de «solo», «el mejor» y «siempre».', '¿Nunca son correctas?', 'Pueden serlo, si el texto dice algo igual de fuerte.')
            ],
            conecta: 'Con Martina había un «todos». Por eso se pudo pasar a una persona.'
          },
          ejemplo2: {
            cambia: 'ahora dice «la mayoría»',
            t: '«La mayoría de los que aprobaron fue al curso. Martina no fue.» ¿Se concluye que no aprobó?',
            pasos: [
              p('Imagina que aprobó. ¿Choca?', '¿Qué dice «la mayoría»?', 'Que hubo algunos que aprobaron sin ir.'),
              p('No choca: puede ser una de ellos.', '¿Entonces?', 'No se sabe. Cambió una palabra y cambió todo.')
            ],
            cierre: 'No se puede concluir.'
          },
          error: 'Leer «la mayoría» como «todos».',
          fichas: ['conclusion-que-se-sigue', 'cuantos-son'],
          truco: 'Encierra la palabra de cantidad antes de mirar las opciones.',
          ahora: { q: '«Ningún bus de la línea 5 pasa los domingos. Hoy es domingo y pasó un bus.» ¿Qué se concluye?', sol: ['Imagina que era de la línea 5: choca con «ningún».', 'Se concluye que no era de la línea 5.'] }
        }
      ],
      ln28: [
        {
          t: 'Cinco figuras y cómo distinguirlas',
          para: 'La PAA trae poemas y relatos. Con cinco figuras resuelves casi todas las preguntas de lenguaje figurado.',
          palabras: [['Figura literaria', 'una forma de decir algo que no se entiende al pie de la letra.'], ['Símil', 'comparación con «como» o «parece».'], ['Metáfora', 'comparación sin «como»: una cosa es la otra.']],
          concreto: {
            t: 'Mira el mismo bus: A) «El bus rugía como un león con tos». B) «El bus era un león con tos». C) «El bus se negó a subir la cuesta». ¿Qué figura domina en cada una?',
            pasos: [
              p('A dice «como»: símil.', '¿No es metáfora?', 'La comparación es la misma. La palabra «como» la vuelve símil.'),
              p('B dice que el bus era un león: metáfora.', '¿Qué cambió?', 'Desapareció «como». Es más fuerte.'),
              p('C dice que se negó, y negarse es de personas: personificación.', '¿No hay comparación?', 'No nombra otra cosa. Le da voluntad al bus.')
            ],
            cierre: 'Símil, metáfora y personificación.'
          },
          metodo: {
            t: 'Pregunta en orden: ¿hay «como»?, ¿una cosa es otra?, ¿actúa como persona?, ¿exagera?, ¿une contrarios?',
            pasos: [
              p('Detente en el primer «sí».', '¿Puede haber dos figuras?', 'A veces. Elige la que está entre las opciones y explica mejor la frase.'),
              p('Hipérbole agranda. Paradoja une contrarios.', '¿Cómo no confundirlas?', '«Te esperé mil años» solo exagera. «Me sentí solo entre tanta gente» junta dos ideas opuestas.')
            ],
            conecta: 'Con el bus, la primera pregunta resolvió A; la segunda, B; la tercera, C.'
          },
          ejemplo2: {
            cambia: 'la frase parece contradecirse',
            t: '«Cuanto más corro, más tarde llego.» ¿Qué figura es?',
            pasos: [
              p('No hay «como», ni una cosa es otra, ni actúa un objeto.', '¿Exagera?', 'No hay una cantidad enorme.'),
              p('Une correr y llegar tarde, que parecen contrarios: paradoja.', '¿Cómo puede ser cierto?', 'Con la prisa se olvidan cosas y hay que volver. Por eso tiene sentido.')
            ],
            cierre: 'Paradoja.'
          },
          error: 'Llamar metáfora a todo lo que suena poético.',
          fichas: ['simil-o-metafora', 'personificacion', 'hiperbole', 'paradoja'],
          truco: 'Como, es, vive, exagera, choca. Una pregunta por figura.',
          ahora: { q: '«La luna se peinaba en el lago.» ¿Qué figura es?', sol: ['No hay «como».', 'Peinarse es de personas, y lo hace la luna.', 'Personificación.'] }
        },
        {
          t: 'Leer un poema sin asustarse',
          para: 'Un poema se entiende igual que un párrafo: por partes. Solo hay que saber cuáles son.',
          palabras: [['Verso', 'cada renglón.'], ['Estrofa', 'cada grupo de versos.'], ['Hablante', 'la voz del poema. No es el autor.']],
          concreto: {
            t: '«Mi abuela guarda el verano / en mazorcas amarillas. / Lo desgrana con la mano / y le llueve en las rodillas.» ¿Qué quieren decir los dos primeros versos, y quién habla?',
            pasos: [
              p('Al pie de la letra: guardar el verano. Imposible.', '¿Entonces qué guarda?', 'El maíz, que creció con el sol del verano. La mazorca es el verano guardado.'),
              p('«Mi abuela»: habla un nieto o una nieta.', '¿No habla el poeta?', 'Habla una voz inventada. El poeta pudo no tener esa abuela.')
            ],
            cierre: 'La abuela conserva el maíz del verano. Lo cuenta un nieto o una nieta.'
          },
          metodo: {
            t: 'Lee una vez completo. Después, por estrofa: ¿qué pasa?, ¿qué siente?, ¿qué imagen usa?',
            pasos: [
              p('Lee hasta el punto, no hasta el fin del verso.', '¿Por qué?', 'La oración sigue en el renglón de abajo. Cortar en cada verso rompe la idea.'),
              p('Di cada estrofa en una frase tuya.', '¿Y si una imagen no la entiendo?', 'Busca el parecido: qué hace esa cosa en la vida real. Con las demás estrofas se aclara.')
            ],
            conecta: '«Le llueve en las rodillas»: los granos caen como gotas mientras desgrana.'
          },
          ejemplo2: {
            cambia: 'preguntan por la forma',
            t: 'Un poema tiene 16 renglones en grupos de 4. ¿Cómo está organizado?',
            pasos: [
              p('16 renglones: 16 versos.', '¿Y los grupos?', 'Cada grupo es una estrofa.'),
              p('Son 4 estrofas de 4 versos.', '¿Cuál es la trampa?', '«4 versos de 4 estrofas». La estrofa contiene a los versos, y no al revés.')
            ],
            cierre: 'Cuatro estrofas de cuatro versos.'
          },
          error: 'Leer verso por verso como si cada uno fuera una oración.',
          fichas: ['verso-estrofa-rima', 'sentido-figurado', 'genero-literario'],
          truco: 'Verso es renglón. Estrofa es párrafo.',
          ahora: { q: '«Si un día faltas, agua, / el vaso contará lo que valías.» ¿Qué quiere decir?', sol: ['Un vaso no cuenta nada: es una imagen.', 'Un vaso vacío muestra cuánta falta hace.', 'Solo al perder el agua sabremos cuánto vale.'] }
        },
        {
          t: 'Género: quién habla y para qué',
          para: 'Preguntan si un fragmento es lírico, narrativo o dramático. Se decide con una pregunta.',
          palabras: [['Lírico', 'expresa lo que alguien siente o imagina.'], ['Narrativo', 'cuenta lo que pasó.'], ['Dramático', 'está hecho para representarse en un escenario.']],
          concreto: {
            t: '«Andrés cerró la tienda. Caminó tres cuadras, tocó el timbre de su hermano y esperó a que le abrieran.» ¿Qué género es?',
            pasos: [
              p('¿Alguien cuenta hechos en orden? Sí.', '¿Quién?', 'Un narrador: dice lo que hizo Andrés.'),
              p('Es narrativo.', '¿Y si fuera muy triste?', 'Seguiría siendo narrativo. El sentimiento no decide.')
            ],
            cierre: 'Narrativo.'
          },
          metodo: {
            t: 'Pregunta: ¿alguien cuenta, alguien siente o solo hablan los personajes?',
            pasos: [
              p('Cuenta: narrativo. Siente: lírico. Hablan en escena: dramático.', '¿Los diálogos hacen que sea dramático?', 'No, si hay un narrador que los presenta con «dijo» o «respondió».'),
              p('En el dramático, el nombre va delante de cada parlamento.', '¿Qué más tiene?', 'Indicaciones entre paréntesis: «(cierra la puerta)».')
            ],
            conecta: 'Con Andrés había un narrador y hechos: narrativo.'
          },
          ejemplo2: {
            cambia: 'la misma escena, de otra manera',
            t: '«ANDRÉS (tocando la puerta): Soy yo. HERMANO (sin abrir): Ya era hora.»',
            pasos: [
              p('No hay narrador. Solo nombres, parlamentos e indicaciones.', '¿Cómo sé que tocó la puerta?', 'Lo dice el paréntesis: es una orden para el actor.'),
              p('Es dramático.', '¿Porque es una escena tensa?', 'No. Porque está escrita para actuarse.')
            ],
            cierre: 'Dramático.'
          },
          error: 'Creer que «dramático» es «triste». En literatura quiere decir «de teatro».',
          fichas: ['genero-literario', 'quien-narra'],
          truco: 'Cuenta, siente o actúa.',
          ahora: { q: '«Vuelve la lluvia a mi ventana, / y yo, que la esperaba, no sé qué decirle.» ¿Qué género es?', sol: ['Nadie cuenta una historia completa ni hay parlamentos.', 'Alguien expresa lo que siente, en verso.', 'Es lírico.'] }
        }
      ],
      ln29: [
        {
          t: 'Leer el gráfico antes que las opciones',
          para: 'Las preguntas de datos son puntos seguros si miras el título y la unidad.',
          palabras: [['Unidad', 'en qué se mide: personas, dólares, por ciento.'], ['Eje', 'la línea de abajo o del costado, con nombres o números.']],
          concreto: {
            t: 'Tabla «Botellas recicladas por barrio»: El Mirador 280, San Blas 201, La Loma 302, Los Pinos 439. ¿Cuál tiene menos?',
            pasos: [
              p('Título: botellas recicladas. Se cuentan botellas, no personas.', '¿Para qué mirarlo?', 'Una opción puede hablar de vecinos o de kilos. La unidad la descarta.'),
              p('Compara los cuatro: 201 es el menor.', '¿Y si leo rápido?', 'Puedes marcar 280, que está primero, o confundir «menos» con «más».')
            ],
            cierre: 'San Blas, con 201 botellas.'
          },
          metodo: {
            t: 'Título, unidad, dato. En ese orden.',
            pasos: [
              p('Di en voz baja: «cada número dice cuántas… de cada…».', '¿Por qué decirlo?', 'Si no puedes completar la frase, todavía no entendiste el gráfico.'),
              p('Marca en la pregunta: más, menos, cuántos más, juntos.', '¿Qué cambia?', '«Cuántos más» pide restar. «Juntos» pide sumar.')
            ],
            conecta: '«Cada número dice cuántas botellas recicló cada barrio.»'
          },
          ejemplo2: {
            cambia: 'ahora hay que restar',
            t: '¿Cuántas botellas más recicló Los Pinos que San Blas?',
            pasos: [
              p(T`Los Pinos: $439$. San Blas: $201$.`, '¿Por qué anotarlos?', 'Los dos números sueltos estarán entre las opciones.'),
              p(T`$439 - 201 = 238$.`, '¿Y 640?', 'Es la suma. «Cuántas más» pide la diferencia.')
            ],
            cierre: T`$238$ botellas más.`
          },
          error: 'Marcar uno de los datos leídos en vez de la diferencia.',
          fichas: ['leer-tabla-o-grafica'],
          truco: 'Título, unidad, dato.',
          ahora: { q: 'Con la misma tabla: ¿cuántas botellas reciclaron juntos San Blas y La Loma?', sol: [T`$201 + 302 = 503$ botellas.`] }
        },
        {
          t: '¿El texto dice lo mismo que los datos?',
          para: 'La pregunta más interesante une las dos cosas: una frase y un gráfico.',
          palabras: [['Apoyar', 'que los datos muestren que la frase es cierta.']],
          concreto: {
            t: 'Libros prestados: enero 40, febrero 60, marzo 30. El texto dice: «Los préstamos subieron cada mes». ¿La tabla lo apoya?',
            pasos: [
              p(T`De enero a febrero: de $40$ a $60$. Subió.`, '¿Ya puedo decir que sí?', 'No. Dice «cada mes»: hay que revisar todos.'),
              p(T`De febrero a marzo: de $60$ a $30$. Bajó.`, '¿Uno solo alcanza para negarlo?', 'Sí. Para «cada mes», un caso en contra es suficiente.')
            ],
            cierre: 'No lo apoya.'
          },
          metodo: {
            t: 'Encierra la palabra que exige más: cada, siempre, el doble, la mayoría. Después, revisa los datos que hagan falta.',
            pasos: [
              p('Traduce la frase a números.', '¿Cómo?', '«El doble» es multiplicar por dos. «La mayoría» es más de la mitad del total.'),
              p('Busca el dato que la podría hacer fallar.', '¿Por qué el que falla?', 'Los que la apoyan ya los viste. El que la tumba decide.')
            ],
            conecta: 'La palabra exigente era «cada». El dato que la tumbó, marzo.'
          },
          ejemplo2: {
            cambia: 'la frase dice «el doble»',
            t: 'Mismos datos. «En febrero se prestó el doble de libros que en marzo.» ¿Lo apoya?',
            pasos: [
              p(T`Marzo: $30$. El doble: $30\cdot 2 = 60$.`, '¿Y febrero?', T`También $60$.`),
              p('Coincide: la tabla lo apoya.', '¿Y si fueran 58?', 'Sería «casi el doble». La frase exacta ya no se cumpliría.')
            ],
            cierre: 'Sí lo apoya.'
          },
          error: 'Mirar solo el primer y el segundo dato.',
          fichas: ['leer-tabla-o-grafica', 'linea-que-prueba'],
          truco: 'Encierra la palabra exigente y busca el dato que la tumbe.',
          ahora: { q: 'Mismos datos. «Febrero fue el mes con más préstamos.» ¿Lo apoya?', sol: ['Exige que febrero sea mayor que todos.', T`$60$ es mayor que $40$ y que $30$. Sí lo apoya.`] }
        },
        {
          t: 'Lo que un gráfico no puede decir',
          para: 'Las opciones más tentadoras explican el porqué. Un gráfico casi nunca lo dice.',
          palabras: [['Causa', 'lo que provoca algo.'], ['Predicción', 'decir lo que pasará.']],
          concreto: {
            t: 'San Blas recicló 201 botellas, y Los Pinos, 439. ¿Se puede decir que a San Blas le falta interés?',
            pasos: [
              p('El dato dice cuántas, no por qué.', '¿Qué otras causas puede haber?', 'Tal vez viven menos personas, o no hay contenedor.'),
              p('No se puede afirmar.', '¿Y «Los Pinos volverá a ganar»?', 'Tampoco. Los datos cuentan lo que ya pasó.')
            ],
            cierre: 'Solo se puede decir que San Blas recicló menos.'
          },
          metodo: {
            t: 'Descarta las opciones que explican o predicen, salvo que el texto lo diga.',
            pasos: [
              p('Busca «por», «porque», «debido a» o «seguirá».', '¿Qué hago si aparecen?', 'Vuelve al texto. Si ahí no está la razón, la opción va más lejos que los datos.'),
              p('Quédate con la que se comprueba leyendo o calculando.', '¿Aunque sea aburrida?', 'Sobre todo si es aburrida.')
            ],
            conecta: '«San Blas recicló menos que Los Pinos» se comprueba con dos números.'
          },
          ejemplo2: {
            cambia: 'el texto sí da información sobre la causa',
            t: 'Un gráfico muestra que en marzo se prestó el doble de libros. El texto dice: «Marzo es mes de exámenes. También hubo un nuevo horario». ¿El horario fue la única causa?',
            pasos: [
              p('El texto nombra dos cosas que pasaron a la vez.', '¿Cuál fue?', 'Pudieron ser las dos.'),
              p('«La única causa» no se puede sostener.', '¿Qué sí se puede?', 'Que en marzo se prestó el doble. Eso está en el gráfico.')
            ],
            cierre: 'No se puede sostener.'
          },
          error: 'Leer un porqué donde solo hay un cuánto.',
          fichas: ['leer-tabla-o-grafica', 'juntos-no-es-causa'],
          truco: 'El gráfico dice cuánto. El porqué lo dice el texto, o nadie.',
          ahora: { q: 'Las ventas de paraguas y los choques subieron en abril. ¿Los paraguas causan choques?', sol: ['Subieron juntos, y eso no prueba una causa.', 'Hay una tercera causa posible: la lluvia.'] }
        }
      ]
    },

    // ---------- Explicaciones de plantillas propias ----------
    expl: {
      'ln25-3': { piden: 'El trabajo que hace esa oración en el párrafo.', f: 'funcion-de-parrafo', metodo: 'Mira la oración de antes y completa: «esta sirve para…».', truco: 'No repitas qué dice. Di para qué está.',
        pasos: [
          p('Lee la anterior y pregúntate qué duda deja.', '¿Qué dudas hay?', '«¿Por qué?» pide una razón. «¿Como cuál?» pide un ejemplo. «¿Y entonces?» pide una conclusión.'),
          p('Mira si la siguiente empieza con «sin embargo» o «pero».', '¿Qué significa?', 'Que esta era una objeción, y ahora la responden.')
        ] },
      'ln26-2': { piden: 'La fuente que mejor puede saber ese dato.', f: 'credibilidad-preguntas', metodo: 'A cada una pregúntale: ¿sabe de esto?, ¿cómo lo sabe?, ¿qué gana?', truco: 'Quién, cómo lo sabe, qué gana.',
        pasos: [
          p('Busca a quien mide o vigila ese tema como parte de su trabajo.', '¿Por qué esa?', 'Tiene los datos completos y un método, no un solo caso.'),
          p('Descarta impresiones, un solo caso y a quien vende algo.', '¿Y si me cae bien la persona?', 'No importa. Puede ser honesta y no tener cómo saberlo.')
        ] },
      'ln28-2': { piden: 'Lo que quiere decir la imagen, en palabras directas.', f: 'sentido-figurado', metodo: 'Di lo literal, busca el parecido y aplícalo.',
        pasos: [
          p('Di qué sería al pie de la letra. Esa opción queda fuera.', '¿Siempre la ponen?', 'Casi siempre: repite una palabra de la frase.'),
          p('¿Qué hace esa cosa en la vida real? Llévalo a la persona.', '¿Y si otra opción suena bonita?', 'Pregunta qué palabra de la frase la apoya. Si no hay, es inventada.')
        ] },
      'ln28-3': { piden: 'La frase que usa esa figura.', f: 'simil-o-metafora', metodo: 'Di en una palabra qué hace la figura y búscalo en cada frase.', truco: 'Como, es, vive, exagera, choca.',
        pasos: [
          p('Traduce el nombre. Símil: compara con «como». Metáfora: una cosa es otra.', '¿Y las otras tres?', 'Personificación: da vida de persona. Hipérbole: exagera. Paradoja: une contrarios.'),
          p('Pregúntale eso a cada frase.', '¿Y si dos cumplen?', 'Elige la más evidente. Las demás tendrán otra figura más fuerte.')
        ] },
      'ln28-4': { piden: 'El género del fragmento.', f: 'genero-literario', metodo: 'Pregunta si alguien cuenta, alguien siente o los personajes hablan en escena.', truco: '«Dramático» es de teatro, no triste.',
        pasos: [
          p('¿Hay un narrador que cuenta hechos? Narrativo.', '¿Aunque haya diálogos?', 'Sí. Si alguien los presenta con «dijo», hay narrador.'),
          p('¿Hay nombres delante de lo que se habla? Dramático. ¿Alguien expresa lo que siente? Lírico.', '¿Y si explica un tema con datos?', 'Entonces no es literario: es expositivo.')
        ] },
      'ln29-2': { piden: 'Un número que se calcula con dos datos.', f: 'leer-tabla-o-grafica', metodo: 'Anota los dos datos y decide la operación por las palabras de la pregunta.',
        pasos: [
          p('Lee los dos datos y escríbelos con su nombre.', '¿Por qué con su nombre?', 'Cada uno, solo, es una opción falsa. Así no lo marcas por error.'),
          p('«Diferencia» o «cuántos más» es restar. «Juntos» o «en total» es sumar.', '¿Cómo reviso?', 'La diferencia es menor que el dato más grande. La suma es mayor.')
        ] },
      'ln29-3': { piden: 'La afirmación que los datos permiten comprobar.', f: 'leer-tabla-o-grafica', metodo: 'Descarta las que explican por qué o dicen qué pasará. Comprueba las demás con cuentas.', truco: 'El gráfico dice cuánto. No dice por qué.',
        pasos: [
          p('Descarta las que dan una causa o predicen.', '¿Y si parecen razonables?', 'Pueden ser ciertas, pero estos datos no lo muestran.'),
          p('En las que quedan, haz la cuenta o la comparación.', '¿Todas?', 'Sí. Una suele estar mal leída a propósito.')
        ] }
    },

    // ---------- Explicaciones por tipo de pregunta ----------
    tipos: {
      tipotexto: { piden: 'Qué tipo de texto es, según lo que hace.', f: 'tipos-de-texto', metodo: 'Ponle un verbo al texto completo: cuenta, muestra, explica, defiende o instruye.', truco: 'No mires el tema. Mira la acción.',
        pasos: [
          p('Pregunta qué hace casi todo el tiempo.', '¿Por qué casi todo?', 'Un texto puede mezclar. Manda lo que ocupa más y para lo que sirve el resto.'),
          p('Busca la señal: personajes, adjetivos, datos, «debería» o pasos.', '¿Cómo no confundir explicar con defender?', 'Si toma partido y quiere que aceptes algo, defiende. Si solo te hace entender, explica.')
        ] },
      estructura: { piden: 'Cómo están unidas las partes del texto.', f: 'cinco-estructuras', metodo: 'Di qué hace la primera parte y qué hace la segunda. Esa relación es la estructura.', truco: 'Línea, flecha, candado, columnas o ramas.',
        pasos: [
          p('Resume cada parte en dos palabras: dificultad y arreglo, causa y efecto, antes y después.', '¿Por qué tan corto?', 'Así se ve la relación y no el tema.'),
          p('Confirma con las palabras señal.', '¿Y si una señal no coincide?', 'Manda la relación. Un «primero» puede numerar razones y no hechos.')
        ] },
      funcion: { piden: 'Para qué sirve esa parte dentro del texto.', f: 'funcion-de-parrafo', metodo: 'Mira qué hay antes y qué hay después. Completa: «sirve para…».', truco: 'Descarta la opción que solo repite qué dice.',
        pasos: [
          p('Lee lo que va justo antes y justo después.', '¿Por qué las vecinas?', 'Una misma oración puede ser ejemplo en un lugar y conclusión en otro.'),
          p('Pregunta qué le faltaría al texto si la quitas.', '¿Qué me dice?', 'Eso que falta es su función: una prueba, un ejemplo, una respuesta, un cierre.')
        ] },
      narrador: { piden: 'Quién cuenta la historia y qué sabe.', f: 'quien-narra', metodo: 'Quita los diálogos y mira los verbos: ¿yo o ella?',
        pasos: [
          p('Tapa lo que dicen los personajes. En lo que queda, busca «yo», «me», «mi».', '¿Por qué tapar los diálogos?', 'Ahí todos dicen «yo», y ninguno es el narrador.'),
          p('Si no aparece, es tercera persona. Mira de quién conoce los pensamientos.', '¿Dónde se nota?', 'En verbos como «sintió», «pensó», «temía».')
        ] },
      hecho: { piden: 'Separar lo que se comprueba de lo que se valora.', f: 'hecho-u-opinion', metodo: 'A cada opción pregúntale: ¿con qué lo compruebo?', truco: 'Mira bien si piden el hecho o la opinión.',
        pasos: [
          p('Busca la palabra que valora: mejor, pérdida de tiempo, injusto, debería.', '¿Y si la encuentro?', 'Es una opinión, aunque muchos la compartan.'),
          p('En las demás, di con qué se comprobaría: medir, contar, un documento.', '¿Y si no sé si es cierto?', 'No importa. Que se pueda averiguar es lo que decide.')
        ] },
      credibilidad: { piden: 'Por qué una prueba o una fuente merece más o menos confianza.', f: 'credibilidad-preguntas', metodo: 'Pregunta de dónde sale el dato y qué más podría explicarlo.',
        pasos: [
          p('Busca en el texto cómo se obtuvo el dato y de quién viene.', '¿Qué busco ahí?', 'Un motivo para dudar, como un interés, o un motivo para confiar, como varias pruebas distintas.'),
          p('Elige la opción que dice eso, sin exagerar.', '¿Qué opción exagera?', 'La que acusa de mentir o la que da una regla general que el texto no dice.')
        ] },
      'ln27/credibilidad': { piden: 'Qué falla en ese razonamiento.', f: 'juntos-no-es-causa', metodo: 'Mira si pasó de «ocurrieron juntos» a «uno causó al otro».', truco: '¿Con qué lo comparó?',
        pasos: [
          p('Escribe el salto: primero pasó esto, después aquello; entonces lo causó.', '¿Qué falta?', 'Saber qué habría pasado sin eso.'),
          p('Busca la opción que nombra esa falta: no comparó, o hubo otra causa.', '¿Y las que atacan a la persona?', 'No contestan. Quien habla puede no ser experto y tener razón.')
        ] },
      sesgo: { piden: 'La versión sin palabras que juzgan.', f: 'detectar-sesgo', metodo: 'Tacha en cada opción las palabras que valoran. La que no tiene ninguna es la neutral.',
        pasos: [
          p('Tacha adjetivos y expresiones que aplauden o critican.', '¿Cuáles son?', '«Heroico», «merecida», «robo», «por fin».'),
          p('Quédate con la que solo da el dato.', '¿Una opinión amable también es sesgo?', 'Sí. Empuja hacia el otro lado, pero empuja.')
        ] },
      tesis: { piden: 'La postura que defiende el autor, o de quién es una opinión.', f: 'tesis-y-evidencia', metodo: 'Separa lo que dice el autor de lo que dicen otros. Después busca qué quiere que aceptes.', truco: 'Suele venir después de un «pero» o en el cierre.',
        pasos: [
          p('Marca «algunos dicen», «muchos creen», «según».', '¿Para qué?', 'Esas ideas son de otros. El autor las cuenta para discutirlas.'),
          p('Busca «debería», «hay que», «lo que hace falta» o el último párrafo.', '¿Y si hay varias ideas?', 'La tesis es la que las demás ayudan a sostener.'),
          p('Descarta las que la exageran o la dejan a medias.', '¿Un ejemplo?', 'Si dice «con reglas claras», una opción «sin ninguna regla» ya no es su tesis.')
        ] },
      prueba: { piden: 'La parte del texto que demuestra la respuesta.', f: 'linea-que-prueba', metodo: 'Responde primero con tus palabras. Luego lee cada cita sola y pregunta si alcanza.', truco: 'Todas las citas son del texto. Solo una prueba esto.',
        pasos: [
          p('Contesta la pregunta sin mirar las citas.', '¿Por qué antes?', 'Si no sabes qué quieres probar, todas parecen buenas.'),
          p('Lee cada cita como si fuera lo único que tienes.', '¿Qué me pregunto?', '«¿Con esto solo, creería mi respuesta?»'),
          p('Descarta las que tratan del mismo tema y no la prueban.', '¿Dónde engañan más?', 'Cuando repiten palabras de la pregunta o están justo al lado de la correcta.')
        ] },
      evidencia: { piden: 'El dato que mejor apoya esa afirmación.', f: 'tesis-y-evidencia', metodo: 'Di qué tendría que mostrar un dato para apoyarla. Busca ese.',
        pasos: [
          p('Marca lo central de la afirmación: ¿habla de costo, de causa, de cantidad?', '¿Para qué?', 'La evidencia tiene que hablar de lo mismo.'),
          p('Descarta los datos verdaderos que hablan de otra cosa.', '¿Todos están en el texto?', 'Sí, y por eso engañan. Estar en el texto no los vuelve una prueba.')
        ] },
      pareado: { piden: 'Una relación entre los dos textos: acuerdo, diferencia o respuesta.', f: 'textos-pareados', metodo: 'Escribe la tesis de A y la de B en una línea cada una. Después mira qué te preguntan.', truco: 'Para un acuerdo, busca una línea en A y otra en B.',
        pasos: [
          p('Resume cada texto en una línea.', '¿No es tiempo perdido?', 'Las preguntas de los dos textos salen de ahí. Lo recuperas en la segunda.'),
          p('Lee qué piden: ¿coinciden, difieren o uno responde al otro?', '¿Cómo compruebo un acuerdo?', 'Con una prueba en cada texto. Si uno calla, no hay acuerdo.'),
          p('Descarta las opciones que cambian de dueño una idea.', '¿Pasa seguido?', 'Es la trampa principal: le ponen a A lo que dijo B.')
        ] },
      supuesto: { piden: 'Lo que el autor da por hecho sin decirlo.', f: 'supuesto-negar', metodo: 'Niega cada opción. La que tumba el argumento es el supuesto.', truco: 'Si el texto lo dice, no es un supuesto.',
        pasos: [
          p('Escribe la razón y la conclusión del autor.', '¿Para qué?', 'El supuesto está en el hueco entre las dos.'),
          p('Niega cada opción y vuelve a leer el argumento.', '¿Qué busco?', 'La negación que deja a la conclusión sin apoyo.')
        ] },
      debilita: { piden: 'El dato que hace menos creíble la conclusión.', f: 'fortalecer-debilitar', metodo: 'Escribe la conclusión exacta y busca el puente. Acepta cada opción como cierta.', truco: '¿Ahora creo más, menos o igual?',
        pasos: [
          p('Separa la razón de la conclusión.', '¿Para qué separarlas?', 'No vas a atacar la razón. Atacas el paso de una a otra.'),
          p('Con cada opción, pregunta si la conclusión queda más, menos o igual de creíble.', '¿Cuáles quedan igual?', 'Las que hablan del tema, pero no del paso: el tamaño, la edad, el precio.'),
          p('Entre las que la bajan, elige la que da otra explicación.', '¿Y la que la sube?', 'También la ponen. Revisa si pedían debilitar o apoyar.')
        ] },
      fortalece: { piden: 'El dato que hace más creíble la conclusión.', f: 'fortalecer-debilitar', metodo: 'Escribe la conclusión exacta y busca el puente. Acepta cada opción como cierta.', truco: '¿Ahora creo más, menos o igual?',
        pasos: [
          p('Separa la razón de la conclusión y busca el puente.', '¿Qué es el puente?', 'Lo que tiene que ser cierto para pasar de una a otra.'),
          p('Busca la opción que lo confirma o que descarta otra explicación.', '¿Y las que hablan del mismo tema?', 'Si no cambian cuánto crees en la conclusión, no sirven.')
        ] },
      analogia: { piden: 'La diferencia que rompe la comparación.', f: 'fortalecer-debilitar', metodo: 'Di en qué se tienen que parecer las dos cosas. Busca la diferencia justo en eso.',
        pasos: [
          p('Pregunta qué quiere probar el autor al compararlas.', '¿Por qué importa?', 'Solo cuentan los parecidos que sirven para eso.'),
          p('Descarta las diferencias que no cambian nada: precio, color, tamaño.', '¿Cuál es la que rompe?', 'La que dice que una hace algo muy distinto de la otra en lo que importa.')
        ] },
      figura: { piden: 'El nombre de la figura.', f: 'simil-o-metafora', metodo: 'Pregunta en orden: ¿hay «como»?, ¿una cosa es otra?, ¿actúa como persona?, ¿exagera?, ¿une contrarios?', truco: 'Como, es, vive, exagera, choca.',
        pasos: [
          p('Busca «como», «parece» o «igual que».', '¿Y si está?', 'Es símil. Ya terminaste.'),
          p('Si no está, sigue con las otras preguntas y detente en el primer «sí».', '¿Cómo separo metáfora de personificación?', 'La metáfora le cambia el nombre a la cosa. La personificación le da una acción de persona.')
        ] },
      verso: { piden: 'Un dato de la forma o del contenido de los versos.', f: 'verso-estrofa-rima', metodo: 'Verso es renglón; estrofa es grupo. Vuelve a esas líneas y léelas hasta el punto.',
        pasos: [
          p('Ve a las líneas de las que habla la pregunta.', '¿Leo solo ese verso?', 'Lee la oración completa, que puede empezar antes y seguir después.'),
          p('Si preguntan por la forma, cuenta. Si preguntan por una imagen, busca el parecido.', '¿Qué cuento?', 'Renglones para los versos y espacios en blanco para las estrofas.')
        ] },
      hablante: { piden: 'Quién habla en el poema, a quién o qué siente.', f: 'verso-estrofa-rima', metodo: 'Busca «yo», «mi», «tú» y las palabras que muestran un sentimiento.',
        pasos: [
          p('Busca las palabras que delatan a quien habla: «mi abuela», «yo guardaré».', '¿No es el autor?', 'No. Es una voz creada para el poema.'),
          p('Elige lo que esas palabras permiten decir y nada más.', '¿Qué opción se pasa?', 'La que inventa un dato: un vecino, un viaje, un enojo que nadie nombra.')
        ] },
      grafico: { piden: 'Un dato que se lee en la tabla o en el gráfico.', f: 'leer-tabla-o-grafica', metodo: 'Título, unidad, dato. Después, las opciones.', truco: 'Encierra «más», «menos», «cuántos más» o «juntos».',
        pasos: [
          p('Lee el título y la unidad. Completa: «cada número dice cuántos… de…».', '¿Para qué?', 'Una opción puede tener el número correcto y la unidad equivocada.'),
          p('Ubica el dato y comprueba que sea el que piden.', '¿Dónde se falla?', 'En leer la fila de al lado, o en confundir el mayor con el menor.')
        ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
