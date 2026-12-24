/* Rumbo · Lenguaje, Unidad 1 (ln11–ln13): comunicación, lógica, hechos y juicios. Lecciones, fichas y explicaciones
 * paso a paso. Formato: guia.js y GUIA-EXPLICACIONES.md. Va después de guia.js. */
(function (W) {
  'use strict';
  const G = W.RUMBO_GUIA;
  if (!G) { console.error('Rumbo: len-guia-u1.js necesita guia.js antes en index.html.'); return; }
  const p = (t, q, r) => ({ t, por: [q, r] });

  G.add('len', {
    // ---------- Fichas ----------
    fichas: {
      'elementos-comunicacion': {
        t: 'Los seis elementos de la comunicación', tema: 'ln11', exam: 'EPN',
        que: 'Son las seis piezas de cualquier mensaje. Si falta una, no hay comunicación.',
        cuando: 'Describen una situación y preguntan cuál es el emisor, el canal, el código…',
        como: ['Haz las seis preguntas de la tabla, siempre en el mismo orden.', 'Escribe la respuesta de cada una.', 'Elige la que corresponde a lo que piden.'],
        tabla: { cab: ['Pregunta', 'Elemento', '«Mami, llego a las 7»'], filas: [['¿Quién lo dice?', 'emisor', 'el hijo'], ['¿A quién?', 'receptor', 'la mamá'], ['¿Qué dice?', 'mensaje', 'que llega a las 7'], ['¿Por dónde?', 'canal', 'el chat'], ['¿En qué idioma o signos?', 'código', 'español escrito'], ['¿De qué habla o en qué situación?', 'contexto o referente', 'su regreso a casa']] },
        porque: 'Cada pieza responde una pregunta distinta. Con las preguntas no tienes que memorizar definiciones.',
        ejemplo: 'Un semáforo en rojo: el código son los colores y el mensaje es «detente».',
        error: 'Llamar «código» al teléfono. El teléfono es el camino: el canal.',
        truco: 'Quién, a quién, qué, por dónde, en qué, sobre qué.',
        rel: ['falla-de-comunicacion', 'funciones-lenguaje']
      },
      'falla-de-comunicacion': {
        t: '¿Qué elemento falló?', tema: 'ln11', exam: 'EPN',
        que: 'Cuando un mensaje no se entiende, casi siempre se puede señalar una pieza rota.',
        cuando: 'El enunciado cuenta que alguien no entendió o no recibió algo.',
        como: ['Pregunta si el mensaje llegó.', 'Si no llegó, falló el canal.', 'Si llegó y no se entendió la palabra o el idioma, falló el código.', 'Si se entendieron las palabras, pero no de qué hablaba, falló el contexto.'],
        porque: 'Saber qué pieza falló dice cómo arreglarlo: repetir, traducir o explicar.',
        ejemplo: 'Se corta la señal: canal. Te escriben en inglés y no lo hablas: código. «Ya lo hice», y no sabes qué: contexto.',
        error: 'Culpar siempre al que escucha.',
        rel: ['elementos-comunicacion']
      },
      'funciones-lenguaje': {
        t: 'Funciones del lenguaje', tema: 'ln11', exam: 'EPN',
        que: 'La función es para qué se dice algo. Un mensaje puede tener varias, pero una domina.',
        cuando: 'Preguntan qué función predomina en un enunciado.',
        como: ['Pregunta qué busca quien habla.', 'Busca esa intención en la tabla.', 'No decidas por los signos ¿? o ¡!.'],
        tabla: { cab: ['Función', 'Qué busca', 'Ejemplo'], filas: [['Referencial', 'informar', 'La sesión es a las diez.'], ['Emotiva', 'mostrar lo que siento', '¡Qué susto me diste!'], ['Apelativa', 'que el otro haga algo', 'Cierra la puerta.'], ['Fática', 'abrir o cuidar el contacto', '¿Aló? ¿Me escuchas?'], ['Metalingüística', 'hablar de la lengua', '«Haber» lleva hache.'], ['Poética', 'que suene bello o distinto', 'El viento peina el trigo.']] },
        porque: 'La misma oración cambia de función según la intención. Por eso no se decide por su forma.',
        ejemplo: '«¿Me pasas la sal?» tiene forma de pregunta, pero pide una acción: apelativa.',
        error: 'Creer que toda pregunta pide información, o que toda exclamación es emotiva.',
        rel: ['elementos-comunicacion', 'proposito-del-autor']
      },
      'premisa-conclusion': {
        t: 'Premisas y conclusión', tema: 'ln12', exam: 'AMBOS',
        que: 'La conclusión es lo que quieren que creas. Las premisas son las razones que te dan.',
        cuando: 'Tienes que analizar, reforzar, debilitar o completar un argumento.',
        como: ['Busca «porque», «ya que», «pues»: lo que sigue es una premisa.', 'Busca «entonces», «por lo tanto», «así que»: lo que sigue es la conclusión.', 'Si no hay señal, pregunta: ¿qué quiere que yo crea?'],
        porque: 'Todo argumento va de unas razones a una idea. Si las separas, puedes revisar si el paso es bueno.',
        ejemplo: '«Lleva paraguas, porque va a llover.» Conclusión: lleva paraguas. Premisa: va a llover.',
        error: 'Creer que la conclusión siempre va al final. En el ejemplo va primero.',
        truco: 'Pon «porque» en medio: conclusión porque premisa. Si suena bien, acertaste el orden.',
        rel: ['valido-y-verdadero', 'conclusion-que-se-sigue', 'argumento-completo', 'tesis-y-evidencia']
      },
      'valido-y-verdadero': {
        t: 'Válido no es lo mismo que verdadero', tema: 'ln12', exam: 'EPN',
        que: 'Verdadera o falsa es una oración. Válido o inválido es el paso de las premisas a la conclusión.',
        cuando: 'Preguntan si un argumento es válido, «sin importar si lo que dice es cierto».',
        como: ['Supón que las premisas son ciertas, aunque no lo creas.', 'Intenta imaginar que la conclusión sea falsa.', '¿Se puede imaginar? Es inválido.', '¿Es imposible? Es válido.'],
        tabla: { cab: ['', 'Paso bueno', 'Paso malo'], filas: [['Premisas ciertas', 'conclusión cierta, siempre', 'puede salir cierta o falsa'], ['Alguna premisa falsa', 'puede salir cierta o falsa', 'puede salir cierta o falsa']] },
        porque: 'El argumento es como una receta. La receta puede estar bien y los ingredientes, dañados.',
        ejemplo: '«Todos los peces vuelan. La trucha es un pez. Entonces la trucha vuela.» Es válido, y su primera premisa es falsa.',
        error: 'Decidir según estés de acuerdo con la conclusión.',
        rel: ['premisa-conclusion', 'condicional-cuatro-casos', 'silogismo-circulos']
      },
      'condicional-cuatro-casos': {
        t: 'Los cuatro casos de «si A, entonces B»', tema: 'ln12', exam: 'EPN',
        que: 'Con una regla «si A, entonces B» y un dato más, solo dos de cuatro caminos llevan a una conclusión segura.',
        cuando: 'Hay una premisa con «si…» y otra que confirma o niega una de las partes.',
        como: ['Escribe A (lo que va tras «si») y B.', 'Mira qué dice la segunda premisa: A, no A, B o no B.', 'Busca ese caso en la tabla.'],
        tabla: { cab: ['Sabes que…', '¿Qué se sigue?', 'Nombre'], filas: [['pasa A', 'pasa B', 'modus ponens (válido)'], ['no pasa B', 'no pasa A', 'modus tollens (válido)'], ['pasa B', 'nada seguro', 'afirmar el consecuente (falacia)'], ['no pasa A', 'nada seguro', 'negar el antecedente (falacia)']] },
        porque: 'B puede ocurrir por otra causa. La cancha se moja con la lluvia, y también con una manguera.',
        ejemplo: '«Si llueve, la cancha se moja.» Está seca: no llovió. Está mojada: no se sabe.',
        error: 'Leer la regla al revés: «si se mojó, llovió».',
        truco: 'Sí al primero o no al segundo: vale. Al revés, no.',
        rel: ['valido-y-verdadero', 'necesario-suficiente']
      },
      'silogismo-circulos': {
        t: 'Todos, ningún y algunos con círculos', tema: 'ln12', exam: 'EPN',
        que: 'Cada grupo se dibuja como un círculo. El dibujo muestra qué se sigue y qué no.',
        cuando: 'Las premisas empiezan con «todos», «ningún», «algunos» o «algunos… no».',
        como: ['«Todos los A son B»: dibuja A dentro de B.', '«Ningún A es B»: dibújalos separados.', '«Algunos A son B»: crúzalos y pon una x en el cruce.', 'Intenta dibujar las premisas sin que se cumpla la conclusión. Si no puedes, es válida.'],
        porque: 'Una conclusión válida ya está dentro de las premisas. Al dibujarlas, aparece sola.',
        ejemplo: 'Todos los lojanos son ecuatorianos. Ana es lojana. Su punto cae dentro de los dos círculos: es ecuatoriana.',
        error: 'De «todos los A son B» pasar a «todos los B son A». Todo lojano es ecuatoriano, pero no al revés.',
        rel: ['negar-todos', 'valido-y-verdadero']
      },
      'negar-todos': {
        t: 'Cómo se niega «todos»', tema: 'ln12', exam: 'EPN',
        que: 'Negar una oración es decir justo lo necesario para que sea falsa, y nada más.',
        cuando: 'Piden la negación, o un dato que pruebe que una afirmación general es falsa.',
        como: ['Pregunta: ¿qué es lo mínimo que la vuelve falsa?', 'De «todos» se pasa a «al menos uno no».', 'De «alguno» se pasa a «ninguno».'],
        tabla: { cab: ['Dice', 'Su negación', 'No es su negación'], filas: [['Todos vinieron', 'Al menos uno no vino', 'Nadie vino'], ['Alguno vino', 'Nadie vino', 'Alguno no vino'], ['Ninguno vino', 'Al menos uno vino', 'Todos vinieron']] },
        porque: 'Con una sola persona que faltó, «todos vinieron» ya es falso.',
        ejemplo: '«Todos los cisnes son blancos» se cae con un solo cisne negro.',
        error: 'Negar «todos» con «ninguno». Entre los dos extremos hay muchos casos.',
        rel: ['silogismo-circulos']
      },
      'necesario-suficiente': {
        t: 'Necesario y suficiente', tema: 'ln12', exam: 'EPN',
        que: 'Necesario: sin eso, no pasa. Suficiente: con eso, ya pasa.',
        cuando: 'Lees «es necesario», «hace falta», «solo si» o «con eso alcanza».',
        como: ['Quita la condición: ¿ya no puede pasar? Es necesaria.', 'Deja solo la condición: ¿pasa seguro? Es suficiente.'],
        porque: 'Una cosa puede ser imprescindible y, aun así, no alcanzar.',
        ejemplo: 'Para encender una vela hace falta oxígeno: es necesario. No es suficiente, porque también se necesita una llama.',
        error: 'Pensar: «estudié, entonces apruebo». Estudiar es necesario casi siempre, pero no asegura el resultado.',
        rel: ['condicional-cuatro-casos']
      },
      'seguro-o-probable': {
        t: 'Conclusión segura o probable', tema: 'ln12', exam: 'EPN',
        que: 'Un argumento deductivo promete una conclusión segura. Uno inductivo promete una conclusión probable.',
        cuando: 'Preguntan qué tipo de argumento es o qué tan fuerte es.',
        como: ['Pregunta si las premisas ciertas obligan a la conclusión.', 'Si obligan, es deductivo.', 'Si parten de casos, comparaciones o muestras, es inductivo.'],
        tabla: { cab: ['', 'Deductivo', 'Inductivo'], filas: [['Parte de', 'una regla', 'casos observados'], ['La conclusión es', 'segura', 'probable'], ['Se califica como', 'válido o inválido', 'fuerte o débil']] },
        porque: 'Ver cien casos iguales no asegura el siguiente. Solo lo hace probable.',
        ejemplo: '«He probado diez mangos de esta caja y son dulces. El próximo será dulce»: inductivo, y bastante fuerte.',
        error: 'Llamar inválido a un argumento que solo prometía algo probable.',
        rel: ['valido-y-verdadero', 'fortalecer-debilitar']
      },
      'hecho-u-opinion': {
        t: '¿Hecho u opinión?', tema: 'ln13', exam: 'AMBOS',
        que: 'Una afirmación de hecho se puede comprobar. Una opinión valora, recomienda o expresa un gusto.',
        cuando: 'Piden separar datos de valoraciones o encontrar la palabra que opina.',
        como: ['Pregunta: ¿con qué lo compruebo?', 'Si sirve una medida, un documento o contar, es de hecho.', 'Si la respuesta es «depende de quién», es opinión.', 'Busca palabras que valoran: mejor, hermoso, injusto, debería.'],
        tabla: { cab: ['De hecho', 'Opinión'], filas: [['El Cotopaxi mide 5897 metros.', 'El Cotopaxi es el más hermoso.'], ['El pasaje subió diez centavos.', 'El pasaje es carísimo.']] },
        porque: 'Con un hecho se investiga. Con una opinión se piden razones. Son conversaciones distintas.',
        ejemplo: '«El Ecuador tiene 30 provincias» es falso: tiene 24. Pero es una afirmación de hecho, porque se comprueba contando.',
        error: 'Decidir por verdadero o falso, o según estés de acuerdo.',
        truco: '¿Con qué lo compruebo?',
        rel: ['juicio-con-razones', 'analizar-interpretar-juzgar', 'detectar-sesgo']
      },
      'analizar-interpretar-juzgar': {
        t: 'Analizar, interpretar y juzgar', tema: 'ln13', exam: 'EPN',
        que: 'Son tres tareas en orden: ver qué dice, explicar qué significa y decir qué te parece.',
        cuando: 'Lees un texto y tienes que responder más de lo que está escrito.',
        como: ['Analiza: separa las partes y di qué afirma cada una.', 'Interpreta: explica qué quiere decir en conjunto.', 'Juzga: toma una posición y da razones.'],
        porque: 'No se puede juzgar bien algo que no se entendió.',
        ejemplo: 'Letrero «Abierto de 8 a 18». Analizar: da un horario. Interpretar: no esperan gente de noche. Juzgar: debería abrir más, porque muchos salen a las 19.',
        error: 'Saltar directo al «me gusta» o «no me gusta».',
        rel: ['hecho-u-opinion', 'juicio-con-razones']
      },
      'juicio-con-razones': {
        t: 'Un juicio bien hecho', tema: 'ln13', exam: 'AMBOS',
        que: 'Es una opinión que se defiende. Tiene postura, criterio, razón y límite.',
        cuando: 'Escribes tu posición, o comparas qué opinión está mejor sustentada.',
        como: ['Di tu postura en una oración.', 'Di con qué criterio juzgas: justicia, costo, seguridad, utilidad.', 'Da una razón que se pueda comprobar.', 'Reconoce un límite: «excepto cuando…».'],
        porque: 'Una razón que se puede comprobar permite que otros te crean sin conocerte.',
        ejemplo: '«La cancha debería cerrar a las 21, porque muchos jóvenes salen del colegio a las 19.»',
        error: '«Porque sí», «porque es lo mejor». Repiten la opinión con otras palabras.',
        rel: ['hecho-u-opinion', 'argumento-completo']
      }
    },

    // ---------- Lecciones ----------
    lecciones: {
      ln11: [
        {
          t: 'Los seis elementos en un mensaje de chat',
          para: 'La guía de la EPN pide conocer los elementos de la comunicación. Con seis preguntas los encuentras siempre.',
          palabras: [['Emisor y receptor', 'quien da el mensaje y quien lo recibe.'], ['Canal', 'el camino por donde viaja: el aire, el papel, el teléfono.'], ['Código', 'el idioma o los signos que los dos conocen.']],
          concreto: {
            t: 'Un hijo escribe por chat: «Mami, llego a las 7. Se dañó el bus». Encuentra los seis elementos.',
            pasos: [
              p('¿Quién lo dice? El hijo: emisor. ¿A quién? A la mamá: receptora.', '¿Y si ella contesta?', 'Cambian los papeles. Quien escribe es el emisor de ese mensaje.'),
              p('¿Qué dice? Que llega a las 7: mensaje. ¿Por dónde? Por el chat: canal.', '¿El mensaje no es el papelito o la pantalla?', 'No. El mensaje es la información. La pantalla es por donde llega.'),
              p('¿En qué? Español escrito: código. ¿Sobre qué? Su regreso a casa: contexto.', '¿Por qué importa el contexto?', 'Sin él, «llego a las 7» no se entiende: ¿a dónde?, ¿de qué día?')
            ],
            cierre: 'Seis preguntas, seis elementos.'
          },
          metodo: {
            t: 'Pregunta siempre en el mismo orden: quién, a quién, qué, por dónde, en qué, sobre qué.',
            pasos: [
              p('Responde las seis, aunque te pidan una sola.', '¿No pierdo tiempo?', 'Son diez segundos. Las opciones falsas son justo los otros elementos, y así las reconoces.'),
              p('Para no mezclar canal y código, cambia uno y deja el otro.', '¿Cómo?', 'El mismo español puede ir en papel, por voz o por chat. Cambió el camino, no el idioma.')
            ],
            conecta: 'En el mensaje del bus, el canal era el chat y el código, el español escrito.'
          },
          ejemplo2: {
            cambia: 'no hay palabras, solo una señal',
            t: 'Un árbitro muestra tarjeta roja a un jugador. ¿Cuáles son el código y el mensaje?',
            pasos: [
              p('El código son las reglas de las tarjetas. Los dos las conocen.', '¿Un color puede ser código?', 'Sí. Es un signo con un significado acordado, como el semáforo.'),
              p('El mensaje es «estás expulsado».', '¿Y el canal?', 'La vista: el jugador ve la tarjeta.')
            ],
            cierre: 'Código: las tarjetas. Mensaje: la expulsión.'
          },
          error: 'Llamar «código» al teléfono. El teléfono es el camino, el canal. El código es el idioma en que hablan.',
          fichas: ['elementos-comunicacion'],
          truco: 'Practica con el último mensaje de tu celular: las seis preguntas en diez segundos.',
          ahora: { q: 'Una profesora explica el tema en el pizarrón a su curso. ¿Cuáles son el emisor, el receptor y el canal?', sol: ['Emisora: la profesora. Receptor: el curso.', 'Canal: el pizarrón, por donde se ve, y el aire, por donde se oye.'] }
        },
        {
          t: '¿Por qué no se entendió? Qué pieza falló',
          para: 'Muchas preguntas cuentan un malentendido. Tu trabajo es señalar la pieza rota.',
          palabras: [['Ruido', 'lo que estorba al mensaje en el camino: bulla, mala señal, letra borrosa.']],
          concreto: {
            t: 'Luis llama a su abuela desde un concierto. Ella no oye nada. ¿Qué elemento falló?',
            pasos: [
              p('¿Llegó el mensaje? No. La bulla lo tapó.', '¿Por qué empezar por ahí?', 'Separa los casos en dos: lo que no llegó y lo que llegó sin entenderse.'),
              p('Si no llegó, falló el camino: el canal.', '¿No es culpa de la abuela?', 'Ella oye bien. Con el mismo mensaje desde la casa, lo habría entendido.')
            ],
            cierre: 'Falló el canal: hubo ruido.'
          },
          metodo: {
            t: 'Primero: ¿llegó? Después: ¿conocía las palabras? Al final: ¿sabía de qué se hablaba?',
            pasos: [
              p('No llegó: canal. No conocía las palabras: código.', '¿Y las siglas del chat?', 'Son código. Si el otro no las conoce, no le dicen nada.'),
              p('Conocía las palabras, pero no el tema: contexto.', '¿Un ejemplo?', '«Ya le dije que sí.» Entiendes todo, menos a quién y a qué.')
            ],
            conecta: 'Con la abuela, la primera pregunta ya dio la respuesta.'
          },
          ejemplo2: {
            cambia: 'el mensaje sí llega',
            t: 'Un turista lee «Prohibido botar basura» y no entiende español. ¿Qué falló?',
            pasos: [
              p('¿Llegó? Sí, lo ve con claridad.', '¿Entonces descarto el canal?', 'Sí. El letrero está bien puesto y se lee.'),
              p('¿Conoce las palabras? No. Falló el código.', '¿Cómo se arregla?', 'Con un dibujo que cualquiera reconozca. Eso es cambiar de código.')
            ],
            cierre: 'Falló el código.'
          },
          error: 'Decir siempre que falló el receptor porque «no entendió». Pregunta antes qué le faltó para entender.',
          fichas: ['falla-de-comunicacion', 'elementos-comunicacion'],
          truco: '¿Llegó? ¿Entendió las palabras? ¿Supo de qué hablaba? En ese orden.',
          ahora: { q: 'Tu amiga te escribe: «Ya la compré». Conoces todas las palabras y no sabes de qué habla. ¿Qué falló?', sol: ['El mensaje llegó y las palabras son conocidas.', 'Falta saber qué es «la»: falló el contexto.'] }
        },
        {
          t: 'Para qué se dice: las funciones',
          para: 'La misma oración puede informar, pedir o emocionar. Aquí aprendes a ver la intención.',
          palabras: [['Función', 'para qué se usa el lenguaje en ese momento.'], ['Predominar', 'mandar sobre las demás. Un mensaje puede tener varias funciones.']],
          concreto: {
            t: 'Alguien dice en la mesa: «¿Me pasas la sal?». ¿Qué función predomina?',
            pasos: [
              p('Tiene forma de pregunta.', '¿Entonces pide información?', 'Prueba: contesta «sí, puedo» y no te muevas. Todos se quedarían mirándote.'),
              p('Lo que busca es que le pases la sal.', '¿Cómo se llama eso?', 'Función apelativa: quiere que el otro haga algo.')
            ],
            cierre: 'Apelativa. Decidió la intención, no el signo de pregunta.'
          },
          metodo: {
            t: 'Pregunta qué busca quien habla. Puede informar, mostrar lo que siente o pedir una acción. También cuidar el contacto, explicar la lengua o jugar con la forma.',
            pasos: [
              p('Imagina qué respuesta espera.', '¿Qué me dice eso?', 'Si espera una acción, es apelativa. Si espera un «sí, te oigo», es fática.'),
              p('Si habla de una palabra o de una regla, es metalingüística.', '¿Y si suena bonito?', 'Si lo que importa es cómo está dicho, es poética. Pasa en poemas, refranes y publicidad.')
            ],
            conecta: 'La respuesta que esperaba era una acción: pasarle la sal.'
          },
          ejemplo2: {
            cambia: 'ahora la pregunta busca otra cosa',
            t: '«¿Aló? ¿Me escuchas?» ¿Qué función predomina?',
            pasos: [
              p('No quiere saber nada de ti ni pedirte nada.', '¿Qué quiere?', 'Saber si el canal funciona. Después vendrá el mensaje de verdad.'),
              p('Eso es la función fática.', '¿«Hola, ¿qué tal?» también lo es?', 'Casi siempre. Abre el contacto, y pocas veces espera una respuesta larga.')
            ],
            cierre: 'Fática: cuida el contacto.'
          },
          error: 'Marcar emotiva por ver «¡!». «¡Cierra la puerta!» pide una acción: apelativa.',
          fichas: ['funciones-lenguaje'],
          truco: 'No mires el signo. Mira qué respuesta espera.',
          ahora: { q: '¿Qué función predomina en «La palabra “examen” no lleva tilde»?', sol: ['Habla de una palabra, no del mundo.', 'Usa la lengua para explicar la lengua: metalingüística.'] }
        }
      ],
      ln12: [
        {
          t: 'Razones y conclusión',
          para: 'Antes de decir si un argumento es bueno, hay que ver sus partes. Esto te sirve en lógica, en lectura y al escribir.',
          palabras: [['Argumento', 'una idea con sus razones. No es una pelea.'], ['Premisa', 'una razón que se da.'], ['Conclusión', 'la idea que se quiere probar.']],
          concreto: {
            t: '«Deberíamos salir temprano, porque a las siete hay mucho tráfico.» ¿Cuál es la conclusión?',
            pasos: [
              p('¿Qué quiere que yo crea o haga? Salir temprano.', '¿Por qué esa pregunta?', 'La conclusión es lo que el otro intenta que aceptes.'),
              p('¿Qué razón me da? El tráfico de las siete.', '¿Qué palabra lo delata?', '«Porque». Lo que va detrás es una premisa.')
            ],
            cierre: 'Conclusión: salir temprano. Premisa: hay tráfico a las siete.'
          },
          metodo: {
            t: 'Busca las palabras señal. Si no hay, prueba poner «porque» entre las dos partes.',
            pasos: [
              p('«Porque, ya que, pues» anuncian premisa. «Entonces, por lo tanto, así que» anuncian conclusión.', '¿Y si no hay ninguna?', 'Di «A porque B» y «B porque A». Solo una suena razonable: lo que va antes de «porque» es la conclusión.'),
              p('Escribe las premisas arriba y la conclusión abajo.', '¿Para qué?', 'Así ves el paso y puedes preguntar si es bueno.')
            ],
            conecta: '«Hay tráfico porque deberíamos salir temprano» no tiene sentido. Al revés, sí.'
          },
          ejemplo2: {
            cambia: 'la conclusión está en medio',
            t: '«El río creció. No se debe cruzar el puente. Además, está viejo.» ¿Cuál es la conclusión?',
            pasos: [
              p('No hay «porque». Pregunta qué quiere que creas: que no cruces.', '¿Y las otras dos?', 'Son razones para no cruzar: creció el río y el puente está viejo.'),
              p('Prueba: «No se debe cruzar porque el río creció y el puente está viejo».', '¿Suena bien?', 'Sí. Ese es el orden de la idea, aunque no el del texto.')
            ],
            cierre: 'La conclusión es la segunda oración.'
          },
          error: 'Buscar la conclusión siempre al final. Puede ir al inicio, en medio o al final.',
          fichas: ['premisa-conclusion'],
          truco: 'Conclusión porque premisa.',
          ahora: { q: '«Ese celular debe de ser de Ana: tiene su foto en la pantalla.» ¿Cuál es la premisa?', sol: ['Quiere que creas que es de Ana: conclusión.', 'Razón: tiene su foto. Esa es la premisa.'] }
        },
        {
          t: '«Si…, entonces…»: dos caminos sirven y dos no',
          para: 'Es la pregunta de lógica más clásica. Con una sola imagen, la cancha mojada, resuelves las cuatro formas.',
          palabras: [['Condicional', 'oración con «si»: «si llueve, la cancha se moja».'], ['Antecedente (A)', 'lo que va después de «si».'], ['Consecuente (B)', 'lo que pasa entonces.']],
          concreto: {
            t: 'Regla: «Si llueve, la cancha se moja». Hoy la cancha está mojada. ¿Llovió?',
            pasos: [
              p('Pudo llover.', '¿Por qué no digo que sí?', 'Porque todavía no miraste otras causas.'),
              p('También pudieron regarla con una manguera.', '¿Y eso rompe la regla?', 'No. La regla dice qué pasa si llueve. No dice que solo la lluvia moja.'),
              p('No se sabe si llovió.', '¿«No se sabe» puede ser la respuesta?', 'Sí. En lógica es una respuesta completa cuando el dato no obliga a nada.')
            ],
            cierre: 'De la cancha mojada no se sigue que llovió.'
          },
          metodo: {
            t: 'Llama A a lo que va tras «si» y B al resto. Sí al primero o no al segundo: se concluye. Los otros dos, no.',
            pasos: [
              p('Pasa A, entonces pasa B. No pasa B, entonces no pasa A.', '¿Por qué sirve el segundo?', 'Si hubiera llovido, estaría mojada. Está seca: no llovió.'),
              p('Pasa B, o no pasa A: no se concluye nada seguro.', '¿Por qué?', 'B puede venir de otra causa. Busca una y verás que la conclusión puede fallar.')
            ],
            conecta: '«Está mojada» es B. Pasa B: no se concluye nada.'
          },
          ejemplo2: {
            cambia: 'ahora niegan la segunda parte',
            t: '«Si el número termina en 0, es divisible para 5. El número no es divisible para 5.» ¿Qué se concluye?',
            pasos: [
              p('A: termina en 0. B: divisible para 5. El dato dice «no B».', '¿En qué caso estoy?', 'No al segundo. Es uno de los que sirven.'),
              p('Entonces no A: no termina en 0.', '¿Cómo lo compruebo?', 'Si terminara en 0, sería divisible para 5, y no lo es.')
            ],
            cierre: 'El número no termina en 0.'
          },
          error: 'Leer la regla al revés. «Si es perro, tiene cuatro patas. Mi gata tiene cuatro patas.» Con el mismo error, tu gata sería un perro.',
          fichas: ['condicional-cuatro-casos', 'necesario-suficiente'],
          truco: 'Guarda la cancha: seca, no llovió; mojada, no sé.',
          ahora: { q: '«Si estudio, apruebo. No estudié.» ¿Se sigue que no aprobé?', sol: ['Es «no A»: uno de los caminos que no sirven.', 'Pudo aprobar por otra causa: ya sabía el tema.', 'No se sigue nada seguro.'] }
        },
        {
          t: 'Todos, ningún y algunos, con círculos',
          para: 'Los silogismos parecen un trabalenguas. Con tres círculos se ven.',
          palabras: [['Silogismo', 'dos premisas y una conclusión, con tres grupos.'], ['Válido', 'si las premisas fueran ciertas, la conclusión tendría que serlo.']],
          concreto: {
            t: '«Todos los madrugadores son deportistas. Ningún estudiante del curso es deportista.» ¿Qué se sigue?',
            pasos: [
              p('Dibuja a los madrugadores dentro de los deportistas.', '¿Por qué dentro?', '«Todos» dice que ninguno queda afuera.'),
              p('Dibuja a los del curso separados de los deportistas.', '¿Y con los madrugadores?', 'Están dentro del círculo de los deportistas, así que también quedan separados del curso.'),
              p('Ningún estudiante del curso es madrugador.', '¿Se puede dibujar de otra manera?', 'No. Por eso la conclusión es segura.')
            ],
            cierre: 'La conclusión apareció sola al dibujar.'
          },
          metodo: {
            t: 'Dibuja solo lo que dicen las premisas. Luego intenta que la conclusión falle. Si no puedes, es válida.',
            pasos: [
              p('«Todos»: dentro. «Ningún»: separados. «Algunos»: cruzados, con una x.', '¿Para qué la x?', 'Marca que ahí hay al menos uno. «Todos» y «ningún» no lo aseguran.'),
              p('No mires si es verdad en la vida real.', '¿Por qué no?', 'Preguntan por el paso, no por el contenido. Un argumento con premisas falsas puede ser válido.')
            ],
            conecta: 'Con el curso y los madrugadores no había otra manera de dibujar.'
          },
          ejemplo2: {
            cambia: 'el dibujo se puede hacer de dos maneras',
            t: '«Todos los médicos estudian mucho. Ana estudia mucho.» ¿Ana es médica?',
            pasos: [
              p('Los médicos van dentro de los que estudian mucho. Ana también va dentro de ese círculo grande.', '¿Dónde exactamente?', 'No lo dicen. Puede ir dentro del círculo de los médicos o fuera.'),
              p('Hay un dibujo en que Ana no es médica.', '¿Qué significa?', 'Que la conclusión puede fallar con premisas ciertas. Es inválido.')
            ],
            cierre: 'No se sigue que Ana sea médica.'
          },
          error: 'Dar la vuelta al «todos». Todos los lojanos son ecuatorianos, pero no todos los ecuatorianos son lojanos.',
          fichas: ['silogismo-circulos', 'negar-todos', 'valido-y-verdadero'],
          truco: 'Busca el dibujo que la haga fallar. Si existe, es inválido.',
          ahora: { q: '«Algunos músicos son ingenieros. Algunos ingenieros son altos.» ¿Algunos músicos son altos?', sol: ['Dibuja una x en músicos e ingenieros, y otra en ingenieros y altos.', 'Pueden ser personas distintas.', 'No se sigue. Con dos «algunos» nunca se sigue nada seguro.'] }
        },
        {
          t: 'Seguro o probable',
          para: 'No todos los argumentos prometen lo mismo. Si los mides con la misma regla, te equivocas.',
          palabras: [['Deductivo', 'el que promete una conclusión segura.'], ['Inductivo', 'el que promete una conclusión probable.']],
          concreto: {
            t: 'Compara. A: «Todos los números pares son divisibles para 2. El 14 es par. Entonces es divisible para 2». B: «Probé diez mangos de la caja y eran dulces. El siguiente será dulce».',
            pasos: [
              p('En A, si las premisas son ciertas, no hay escape: la conclusión es segura.', '¿De dónde sale la seguridad?', 'De una regla que vale para todos. El 14 está incluido.'),
              p('En B, el siguiente mango puede salir agrio.', '¿Entonces es un mal argumento?', 'No. Diez de diez es una buena señal. Solo que da algo probable, no seguro.')
            ],
            cierre: 'A es deductivo. B es inductivo.'
          },
          metodo: {
            t: 'Pregunta si las premisas obligan. Si obligan, es deductivo. Si solo inclinan la balanza, es inductivo.',
            pasos: [
              p('Mira de dónde parte: ¿de una regla o de casos?', '¿Qué más es inductivo?', 'Una encuesta, una comparación o confiar en un experto.'),
              p('Al deductivo pídele que sea válido. Al inductivo, que sea fuerte.', '¿Qué lo hace fuerte?', 'Muchos casos, variados y sin una explicación mejor.')
            ],
            conecta: 'Con cien mangos de varias cajas, B sería más fuerte. Seguro, nunca.'
          },
          ejemplo2: {
            cambia: 'son muy pocos casos',
            t: '«Dos buses llegaron tarde esta semana. Entonces, los buses de esta ciudad siempre llegan tarde.»',
            pasos: [
              p('Parte de casos: es inductivo.', '¿Es fuerte?', 'No. Son dos buses en una semana.'),
              p('Además, concluye «siempre».', '¿Qué estaría mejor?', '«Quizás haya problemas de puntualidad; habría que registrar un mes.»')
            ],
            cierre: 'Es inductivo y débil.'
          },
          error: 'Llamar inválido a un inductivo porque «podría fallar». Todos podrían: solo prometen algo probable.',
          fichas: ['seguro-o-probable', 'valido-y-verdadero'],
          truco: '¿Puede fallar con premisas ciertas? Si no puede, es deductivo válido.',
          ahora: { q: '«En las últimas veinte Navidades hubo colada en casa. Este año también habrá.» ¿Es deductivo o inductivo? ¿Es fuerte?', sol: ['Parte de casos: inductivo.', 'Son veinte de veinte: bastante fuerte, pero no seguro.'] }
        }
      ],
      ln13: [
        {
          t: '¿Con qué lo compruebo? Hecho u opinión',
          para: 'Separar datos de valoraciones es la base de toda lectura crítica. Y se pregunta en los dos exámenes.',
          palabras: [['Afirmación de hecho', 'la que se puede comprobar. Puede resultar verdadera o falsa.'], ['Juicio de valor', 'la que dice si algo es bueno, malo, mejor o justo.']],
          concreto: {
            t: 'Sobre la cancha del barrio: A) «Abre de 8 a 18». B) «El horario es malo». ¿Cuál es de hecho?',
            pasos: [
              p('A: ¿con qué la compruebo? Con el letrero.', '¿Y si el letrero está mal?', 'Sería falsa, pero sigue siendo de hecho. Se puede revisar.'),
              p('B: ¿con qué la compruebo? Depende de a quién le preguntes.', '¿Entonces no vale?', 'Vale como opinión. Hay que pedirle razones, no comprobarla.')
            ],
            cierre: 'A es de hecho. B es una opinión.'
          },
          metodo: {
            t: 'Pregunta «¿con qué lo compruebo?» y busca la palabra que valora.',
            pasos: [
              p('Si sirve medir, contar o ver un documento, es de hecho.', '¿Y si no sé la respuesta?', 'No importa. Lo que cuenta es que alguien pueda averiguarla.'),
              p('Busca: mejor, peor, hermoso, injusto, aburrido, debería.', '¿Para qué buscarlas?', 'Una sola de esas palabras convierte un dato en opinión: «el partido duró 90 minutos», «el partido fue aburrido».')
            ],
            conecta: 'En B, la palabra que valora es «malo».'
          },
          ejemplo2: {
            cambia: 'la afirmación es falsa',
            t: '«El Ecuador tiene 30 provincias.» ¿Hecho u opinión?',
            pasos: [
              p('¿Con qué la compruebo? Contando. Son 24.', '¿No es opinión, si está mal?', 'No. Estar equivocado no es opinar.'),
              p('Es una afirmación de hecho, y es falsa.', '¿Qué decide entonces?', 'Que se pueda comprobar. Ser verdadera es otra pregunta.')
            ],
            cierre: 'De hecho, y falsa.'
          },
          error: 'Creer que lo que te parece cierto es un hecho. «El Cotopaxi es el volcán más hermoso» lo dicen muchos, y sigue siendo opinión.',
          fichas: ['hecho-u-opinion'],
          truco: 'Pregunta-llave: ¿con qué lo compruebo?',
          ahora: { q: '¿Qué palabra convierte en opinión a «Las preguntas de opción múltiple son injustas»?', sol: ['«Injustas» valora. Depende de quién lo diga.', 'Sin ella quedaría un dato: «Hay preguntas de opción múltiple».'] }
        },
        {
          t: 'Analizar, interpretar, juzgar',
          para: 'Son tres tareas distintas y van en orden. La guía de la EPN las nombra juntas.',
          palabras: [['Analizar', 'separar las partes y ver qué dice cada una.'], ['Interpretar', 'explicar qué significa.'], ['Juzgar', 'decir qué te parece, con razones.']],
          concreto: {
            t: 'Un letrero en la biblioteca dice: «Cerrado los domingos». Analiza, interpreta y juzga.',
            pasos: [
              p('Analizar: informa un día en que no se atiende.', '¿Tan simple?', 'Sí. Primero se dice lo que está, sin agregar nada.'),
              p('Interpretar: quizás creen que los domingos nadie va, o falta personal.', '¿Por qué «quizás»?', 'El letrero no da el motivo. Es una explicación posible, y puede haber otra.'),
              p('Juzgar: debería abrir, porque muchos estudiantes trabajan entre semana.', '¿Qué la hace un buen juicio?', 'Trae una razón que otros pueden comprobar.')
            ],
            cierre: 'Qué dice, qué significa y qué me parece.'
          },
          metodo: {
            t: 'Responde en orden: ¿qué dice?, ¿qué quiere decir?, ¿qué me parece y por qué?',
            pasos: [
              p('No pases al segundo paso sin poder contar el primero.', '¿Por qué tan estricto?', 'Si cuentas mal lo que dice el otro, juzgas algo que nadie dijo.'),
              p('Marca tus interpretaciones con «quizás» o «parece».', '¿No suena inseguro?', 'Suena honesto. Un dato y una suposición no pesan lo mismo.')
            ],
            conecta: 'El letrero solo daba un día. Todo lo demás lo pusiste tú.'
          },
          ejemplo2: {
            cambia: 'hay que reconocer qué tarea hizo otra persona',
            t: 'Sobre una noticia, alguien escribe: «El autor da tres cifras y ninguna fuente». ¿Analiza, interpreta o juzga?',
            pasos: [
              p('Cuenta lo que hay en el texto: tres cifras, cero fuentes.', '¿No es una crítica?', 'Todavía no. Lo dice sin calificar.'),
              p('Es análisis.', '¿Cómo sería el juicio?', '«Por eso no es confiable.» Ahí ya valora.')
            ],
            cierre: 'Es análisis.'
          },
          error: 'Empezar por «me gusta» o «no estoy de acuerdo» sin decir antes qué afirma el texto.',
          fichas: ['analizar-interpretar-juzgar', 'hecho-u-opinion'],
          truco: 'Dice, significa, me parece.',
          ahora: { q: '«La cancha cierra a las 18.» Escribe una interpretación y un juicio.', sol: ['Interpretación: quizás no hay luces para la noche.', 'Juicio: debería cerrar a las 21, porque muchos salen del colegio a las 19.'] }
        },
        {
          t: 'Un juicio que se defiende',
          para: 'Opinar lo hace cualquiera. En la universidad te piden una postura con razones.',
          palabras: [['Postura', 'lo que piensas, dicho en una oración.'], ['Criterio', 'con qué vara mides: justicia, costo, seguridad, utilidad.']],
          concreto: {
            t: 'Mejora esta opinión: «El horario de la cancha es malo».',
            pasos: [
              p('Postura completa: «La cancha debería cerrar a las 21».', '¿Qué ganó?', 'Ahora dice qué propones. «Es malo» no propone nada.'),
              p('Criterio: que la usen más jóvenes.', '¿Para qué decirlo?', 'Otro puede medir con otra vara, por ejemplo el costo de la luz. Así se sabe en qué difieren.'),
              p('Razón con dato: «muchos salen del colegio a las 19».', '¿Y si no es cierto?', 'Se puede averiguar. Por eso vale más que «porque es lo mejor».')
            ],
            cierre: '«La cancha debería cerrar a las 21, porque muchos jóvenes salen del colegio a las 19.»'
          },
          metodo: {
            t: 'Postura, criterio, razón con dato y un límite.',
            pasos: [
              p('Escribe primero la postura. Una sola oración.', '¿Por qué primero?', 'Quien lee sabe hacia dónde vas y entiende para qué sirve cada razón.'),
              p('Termina con un límite: «excepto los días de lluvia».', '¿No debilita mi postura?', 'Al contrario. Muestra que pensaste en los casos difíciles.')
            ],
            conecta: 'A la cancha le puedes agregar: «al menos, de lunes a viernes».'
          },
          ejemplo2: {
            cambia: 'hay que elegir la opinión mejor sustentada',
            t: '¿Cuál se defiende mejor? A) «El uniforme es horrible, a nadie le gusta». B) «El uniforme cuesta 60 dólares y se cambia cada año; una camiseta con logo costaría menos».',
            pasos: [
              p('A valora y exagera: «horrible», «a nadie».', '¿No puede ser cierto?', 'Puede, pero no da cómo comprobarlo.'),
              p('B da un criterio, el costo, y datos que se pueden revisar.', '¿Tengo que estar de acuerdo con B?', 'No. Que esté mejor sustentada no te obliga a compartirla.')
            ],
            cierre: 'B está mejor sustentada.'
          },
          error: 'Dar como razón la misma opinión: «Es malo porque no es bueno».',
          fichas: ['juicio-con-razones'],
          truco: 'Después de «porque», pon algo que se pueda contar o ver.',
          ahora: { q: 'Agrega una razón comprobable: «Las clases deberían empezar a las ocho, porque…».', sol: ['Una posible: «…muchos estudiantes viajan más de una hora y se levantan antes de las cinco».', 'Se puede comprobar con una encuesta del colegio.'] }
        }
      ]
    },

    // ---------- Explicaciones ----------
    expl: {
      'ln11-1': { piden: 'El elemento de la comunicación que nombra la pregunta.', f: 'elementos-comunicacion', metodo: 'Haz las seis preguntas: quién, a quién, qué, por dónde, en qué, sobre qué.', truco: 'Las opciones falsas son los otros elementos de la misma situación.',
        pasos: [
          p('Responde: ¿quién lo dice, a quién y qué dice?', '¿Para qué los tres, si piden uno?', 'Así reconoces las opciones que son otro elemento.'),
          p('Ahora: ¿por dónde llega y en qué idioma o signos?', '¿Cómo no confundirlos?', 'El canal es el camino: papel, aire, teléfono. El código es el idioma o los signos.')
        ] },
      'ln11-2': { piden: 'La función que domina en el enunciado.', f: 'funciones-lenguaje', metodo: 'Pregunta qué busca quien habla, no qué signos usa.', truco: '¿Qué respuesta espera? Una acción: apelativa. Un «te oigo»: fática.',
        pasos: [
          p('Imagina a la persona diciéndolo. ¿Qué espera que pase?', '¿Por qué imaginarlo?', 'La intención se ve en la situación. La misma frase puede informar o pedir.'),
          p('Busca esa intención entre las opciones.', '¿Y si hay dos posibles?', 'Quédate con la principal: la que, si falta, deja al mensaje sin sentido.')
        ] },
      'ln11-3': { piden: 'El enunciado donde domina esa función.', f: 'funciones-lenguaje', metodo: 'Di en palabras simples qué busca esa función. Luego pregúntale a cada opción si busca eso.',
        pasos: [
          p('Traduce el nombre: fática es cuidar el contacto; apelativa, que el otro actúe.', '¿Y las demás?', 'Referencial: informar. Emotiva: mostrar lo que siento. Metalingüística: hablar de la lengua. Poética: cuidar la forma.'),
          p('Pasa por las opciones y di qué busca cada una.', '¿Sirve mirar los signos?', 'No alcanza. Una pregunta puede pedir una acción y una exclamación puede dar una orden.')
        ] },
      'ln12-1': { piden: 'Lo que es seguro, si las dos premisas son ciertas.', f: 'condicional-cuatro-casos', metodo: 'Llama A a lo que va tras «si» y B al resto. Mira qué dice la segunda premisa.', truco: 'Sí al primero o no al segundo: se concluye. En los otros dos casos, no se sabe.',
        pasos: [
          p('Escribe A y B. ¿La segunda premisa dice A, no A, B o no B?', '¿Por qué con letras?', 'Quitan el tema de en medio y dejan ver la forma.'),
          p('Con A, se sigue B. Con «no B», se sigue «no A».', '¿Por qué son seguros?', 'La regla promete B cada vez que hay A. Sin B, no pudo haber A.'),
          p('Con B o con «no A», la respuesta es «no se puede saber».', '¿Cómo me convenzo?', 'Busca otra causa para B. La cancha también se moja con una manguera.')
        ] },
      'ln12-2': { piden: 'El nombre de la forma y si es válida.', f: 'condicional-cuatro-casos', metodo: 'Mira solo la segunda premisa: ¿A, no A, B o no B?',
        pasos: [
          p('Marca A y B en la primera premisa.', '¿Cuál es A?', 'La que va pegada a «si».'),
          p('A es modus ponens. No B es modus tollens. Las dos son válidas.', '¿Cómo recuerdo los nombres?', '«Ponens» pone, afirma. «Tollens» quita, niega.'),
          p('B es afirmar el consecuente. No A es negar el antecedente. Las dos son falacias.', '¿Por qué fallan?', 'B puede ocurrir por otra causa distinta de A.')
        ] },
      'ln12-3': { piden: 'Si la conclusión se sigue de las premisas, sin importar si son ciertas.', f: 'silogismo-circulos', metodo: 'Dibuja las premisas e intenta que la conclusión falle. Si no puedes, es válido.', truco: 'No opines sobre el tema. Mira el dibujo.',
        pasos: [
          p('Dibuja solo las premisas: «todos» dentro, «ningún» separados, «algunos» con una x.', '¿Y la conclusión?', 'No la dibujes. Tiene que aparecer sola.'),
          p('Busca un dibujo en que las premisas se cumplan y la conclusión no.', '¿Qué significa si lo encuentro?', 'Que es inválido. Si no existe ese dibujo, es válido.'),
          p('Descarta las opciones que dan razones sueltas.', '¿Cuáles?', 'Las que dicen que hay que saber si es verdad, o que una negación la vuelve inválida. Nada de eso decide.')
        ] },
      'ln12-4': { piden: 'La conclusión que tiene que ser cierta.', f: 'silogismo-circulos', metodo: 'Dibuja las premisas y lee qué quedó entre los dos grupos de la conclusión.',
        pasos: [
          p('Encuentra el grupo que aparece en las dos premisas.', '¿Para qué?', 'Es el puente entre los otros dos. No sale en la conclusión.'),
          p('Dibuja las premisas y mira los otros dos grupos.', '¿Qué busco?', 'Que haya una sola manera de ponerlos. Eso es lo que se sigue.'),
          p('Si se pueden dibujar de varias maneras, no se sigue nada.', '¿Cuándo pasa seguido?', 'Con dos «algunos», o cuando los dos grupos caben dentro de uno más grande.')
        ] },
      'ln12-5': { piden: 'La afirmación correcta sobre validez y verdad.', f: 'valido-y-verdadero', metodo: 'Válido habla del paso. Verdadero habla de cada oración. Descarta las opciones que los mezclan.',
        pasos: [
          p('Recuerda la única garantía: válido más premisas ciertas da conclusión cierta.', '¿Por qué solo esa?', 'Si alguna premisa es falsa, el paso puede ser bueno y el resultado, falso.'),
          p('Prueba cada opción con un ejemplo: «Todos los peces vuelan. La trucha es un pez. La trucha vuela».', '¿Qué me muestra?', 'Es válido y tiene una premisa y una conclusión falsas. Así caen varias opciones.')
        ] },
      'ln13-1': { piden: 'Una oración: la que se comprueba o la que valora. Lee bien cuál.', f: 'hecho-u-opinion', metodo: 'A cada opción pregúntale: ¿con qué lo compruebo?', truco: 'Subraya en la pregunta «hecho» u «opinión». Muchos fallan por leer de prisa.',
        pasos: [
          p('Busca en cada opción una palabra que valore: mejor, hermoso, injusto, debería.', '¿Y si la encuentro?', 'Es opinión, aunque estés de acuerdo.'),
          p('En las que no la tienen, di con qué se comprobaría.', '¿Y si no sé si es verdad?', 'No importa. Que se pueda comprobar es lo que decide.')
        ] },
      'ln13-2': { piden: 'La palabra que valora.', f: 'hecho-u-opinion', metodo: 'Tapa una palabra a la vez. Cuando tapas la que valora, desaparece la opinión.',
        pasos: [
          p('Busca palabras que digan si algo es bueno, malo, mejor o debido.', '¿Qué forma tienen?', 'Adjetivos como «injusto», superlativos como «el más rico» o verbos como «debería».'),
          p('Compruébalo: sin esa palabra, ¿queda solo un dato?', '¿Y las demás palabras?', 'Dicen de qué se habla. No valoran.')
        ] },
      'ln13-3': { piden: 'Cuántas oraciones se pueden comprobar.', f: 'hecho-u-opinion', metodo: 'Marca H u O al lado de cada una y cuenta al final.',
        pasos: [
          p('Oración por oración, pregunta con qué se comprueba. Escribe H u O.', '¿Por qué escribirlo?', 'Si cuentas de memoria, se te mezclan. Con las letras a la vista, no.'),
          p('Cuenta las H.', '¿Dónde se falla más?', 'En las opiniones que casi todos comparten. Siguen siendo opiniones.')
        ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
