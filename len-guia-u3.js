/* Rumbo · Lenguaje, Unidad 3, primera parte (ln31–ln32): el párrafo, la argumentación y las falacias (según Copi).
 * Lecciones, fichas y explicaciones paso a paso. Formato: guia.js y GUIA-EXPLICACIONES.md. Va después de guia.js. */
(function (W) {
  'use strict';
  const G = W.RUMBO_GUIA;
  if (!G) { console.error('Rumbo: len-guia-u3.js necesita guia.js antes en index.html.'); return; }
  const p = (t, q, r) => ({ t, por: [q, r] });

  // Fichas de falacias: todas con el mismo molde. preg es la pregunta que la delata; par, con cuál se confunde y en qué
  // se distingue; bien, cómo sería un buen argumento parecido.
  const fal = (t, que, preg, porque, mal, bien, par, rel) => ({
    t: 'Falacia: ' + t, tema: 'ln32', exam: 'EPN', que, cuando: 'Un argumento convence al principio, pero la razón no apoya la conclusión.',
    como: [`Pregunta: ${preg}`, 'Si la respuesta es sí, di por qué eso no prueba la conclusión.', 'Comprueba que no sea la falacia parecida.'],
    porque, ejemplo: `${mal} Un buen argumento: ${bien}`, error: par, rel: ['detectar-falacia'].concat(rel)
  });

  G.add('len', {
    // ---------- Fichas ----------
    fichas: {
      'parrafo-una-idea': {
        t: 'Un párrafo, una idea', tema: 'ln31', exam: 'AMBOS',
        que: 'Un párrafo es un grupo de oraciones que trabajan para la misma idea.',
        cuando: 'Escribes un párrafo o te piden mejorar uno.',
        como: ['Escribe la idea en una oración.', 'Agrega dos o tres apoyos: razón, dato, ejemplo.', 'Cierra con una consecuencia.'],
        porque: 'El lector espera que todo lo que está junto tenga que ver. Si no, se pierde.',
        ejemplo: '«Ir en bici tiene ventajas. No se paga pasaje. Además, se hace ejercicio. Por eso, más compañeros la usan».',
        error: 'Meter dos ideas en el mismo párrafo.',
        truco: 'Idea, apoyo, apoyo, cierre.',
        rel: ['oracion-intrusa', 'tema-e-idea', 'orden-del-parrafo']
      },
      'oracion-intrusa': {
        t: 'La oración intrusa', tema: 'ln31', exam: 'AMBOS',
        que: 'Es la oración que habla del mismo tema, pero no ayuda a la idea del párrafo.',
        cuando: 'Preguntan qué oración no pertenece o cuál conviene eliminar.',
        como: ['Di la idea del párrafo en una frase.', 'A cada oración pregúntale: ¿apoya esa idea?', 'La que contesta «no» es la intrusa.'],
        porque: 'La intrusa bien hecha comparte palabras con el resto. Por el tema no se la descubre; por la idea, sí.',
        ejemplo: 'Idea: ir en bici tiene ventajas. «Mi bici es roja» habla de bicis y no es una ventaja.',
        error: 'Buscar una oración de un tema muy distinto.',
        rel: ['parrafo-una-idea', 'elision']
      },
      'conectores-por-relacion': {
        t: 'Conectores según la relación', tema: 'ln31', exam: 'AMBOS',
        que: 'Un conector dice cómo se une una idea con la anterior.',
        cuando: 'Hay un espacio entre dos ideas, o revisas un texto tuyo.',
        como: ['Tapa el conector.', 'Di qué relación hay entre las dos ideas.', 'Elige uno del grupo correcto.'],
        tabla: { cab: ['Relación', 'Principal', 'Parecidos'], filas: [['sumar', 'además', 'también, asimismo'], ['oponer', 'pero', 'sin embargo, en cambio'], ['causa', 'porque', 'ya que, puesto que'], ['consecuencia', 'por eso', 'así que, por lo tanto'], ['ejemplo', 'por ejemplo', 'como, tal es el caso de'], ['explicar', 'es decir', 'o sea, en otras palabras'], ['ordenar', 'primero', 'luego, finalmente'], ['cerrar', 'en resumen', 'en conclusión']] },
        porque: 'El conector equivocado no suena feo: dice algo falso.',
        ejemplo: '«Estudié mucho; sin embargo, aprobé» está mal. Aprobar era lo esperado: va «por eso».',
        error: 'Elegir el más elegante.',
        truco: 'Aprende uno por relación: además, pero, porque, por eso, por ejemplo, es decir.',
        rel: ['coma-conector', 'orden-del-parrafo', 'causa-y-efecto']
      },
      'orden-del-parrafo': {
        t: 'Ordenar oraciones', tema: 'ln31', exam: 'AMBOS',
        que: 'Es encontrar el orden en que cada oración se apoya en la anterior.',
        cuando: 'Dan oraciones con números romanos para ordenar.',
        como: ['La primera presenta el tema y no necesita nada antes.', 'Une cada «este», «ella», «allí» con lo que nombra.', 'Sigue los conectores: primero, luego, finalmente.', 'Descarta las opciones que rompen una de esas uniones.'],
        porque: 'Una oración con «esa agua» no puede ir antes de que se hable del agua.',
        ejemplo: '«II. Ese vapor sube». «I. El agua se calienta y se vuelve vapor». La I va antes que la II.',
        error: 'Ordenar por lo que uno sabe del tema y no por las pistas.',
        truco: 'No ordenes todo: encuentra la primera y una pareja segura. Con eso caen casi todas las opciones.',
        rel: ['a-que-se-refiere', 'conectores-por-relacion', 'orden-de-hechos']
      },
      'a-que-se-refiere': {
        t: '¿A qué se refiere?', tema: 'ln31', exam: 'AMBOS',
        que: 'Palabras como «este», «ella», «lo», «allí» o «cuyo» reemplazan algo que ya se dijo.',
        cuando: 'Preguntan a qué o a quién se refiere una expresión.',
        como: ['Mira hacia atrás en el texto.', 'Comprueba el género y el número.', 'Pon el nombre en su lugar y lee.'],
        porque: 'Sirven para no repetir. Si el lector no encuentra a quién reemplazan, la oración se rompe.',
        ejemplo: '«El Ecuador está en el Cinturón de Fuego. Esta franja rodea el Pacífico». «Esta franja» es el Cinturón de Fuego.',
        error: 'Tomar siempre el nombre más cercano.',
        rel: ['orden-del-parrafo', 'clase-de-palabra']
      },
      'detectar-falacia': {
        t: 'Detectar una falacia', tema: 'ln32', exam: 'EPN',
        que: 'Una falacia es una razón que parece buena y no lo es.',
        cuando: 'Preguntan qué error de razonamiento hay o qué falacia se comete.',
        como: ['Escribe la conclusión.', 'Escribe la razón que se da.', 'Pregunta: si la razón es cierta, ¿apoya la conclusión?', 'Si no, di por qué falla. El nombre viene al final.'],
        porque: 'El nombre no resuelve nada si no ves el fallo. Con el fallo a la vista, el nombre sale solo.',
        ejemplo: '«No le creas a Carla sobre el horario del bus: perdió Matemática». Perder Matemática no cambia el horario.',
        error: 'Creer que, si hay falacia, la conclusión es falsa. Puede ser cierta por otras razones.',
        rel: ['familias-de-falacias', 'premisa-conclusion', 'argumento-completo']
      },
      'familias-de-falacias': {
        t: 'Cuatro preguntas, cuatro familias', tema: 'ln32', exam: 'EPN',
        que: 'Copi agrupa las falacias según por dónde se rompen.',
        cuando: 'Dudas entre varias falacias.',
        como: ['Haz las cuatro preguntas en orden.', 'Detente en la primera que tenga un sí.', 'Dentro de esa familia, busca la falacia exacta.'],
        tabla: { cab: ['Pregunta', 'Familia', 'Algunas'], filas: [['¿Habla de otra cosa?', 'relevancia', 'ataque a la persona, pueblo, emoción'], ['¿Prueba muy poco?', 'inducción defectuosa', 'autoridad, causa falsa, generalización'], ['¿Da por hecho lo que debía probar?', 'presuposición', 'petición de principio, pregunta compleja'], ['¿Juega con las palabras?', 'ambigüedad', 'equívoco, composición, división']] },
        porque: 'Es más fácil elegir entre cuatro que entre veinte.',
        ejemplo: '«Millones lo compran, es el mejor»: habla de cuántos lo compran y no de su calidad. Relevancia.',
        error: 'Memorizar la lista sin las preguntas.',
        rel: ['detectar-falacia', 'falacia-pueblo', 'falacia-causa-falsa', 'falacia-peticion-de-principio', 'falacia-equivoco']
      },
      'dibujo-del-argumento': {
        t: 'Dibujar un argumento', tema: 'ln32', exam: 'EPN',
        que: 'Se numeran las oraciones y se ponen flechas de las razones a la conclusión.',
        cuando: 'Las opciones traen números con «+» y «→».',
        como: ['Encuentra la conclusión: ahí llegan las flechas.', 'Tapa una razón. ¿La otra sirve sola? Van separadas.', '¿Ninguna sirve sin la otra? Van unidas con «+».'],
        tabla: { cab: ['Dibujo', 'Se lee', 'Cuándo'], filas: [['1 + 2 → 3', '1 y 2 juntas apoyan a 3', 'una sola no alcanza'], ['1 → 3 y 2 → 3', 'cada una apoya por su lado', 'cada una es una razón completa'], ['1 → 2 → 3', '1 apoya a 2, y 2 apoya a 3', 'es una cadena']] },
        porque: 'Muestra qué pasa si una razón resulta falsa. Si van unidas, cae todo; si van separadas, queda la otra.',
        ejemplo: '«Los mamíferos tienen pulmones» y «la ballena es mamífero» van unidas: una sola no prueba nada.',
        error: 'Poner las flechas en el orden en que se leen.',
        truco: 'Tapa una: si la otra se queda coja, van con «+».',
        rel: ['premisa-conclusion', 'seguro-o-probable']
      },
      'argumento-completo': {
        t: 'Construir un argumento', tema: 'ln32', exam: 'EPN',
        que: 'Es una postura con razones, un dato y la respuesta a quien piensa distinto.',
        cuando: 'Escribes un párrafo de opinión o comparas dos argumentos.',
        como: ['Postura: qué piensas, en una oración.', 'Razón: por qué.', 'Dato o ejemplo que se pueda comprobar.', 'Una objeción y tu respuesta.'],
        porque: 'Responder a la objeción muestra que no la escondes.',
        ejemplo: '«La biblioteca debería abrir los domingos. Muchos trabajan entre semana. Costaría más, pero bastaría con medio día».',
        error: 'Dar tres razones que son la misma con otras palabras.',
        rel: ['juicio-con-razones', 'premisa-conclusion', 'tesis-y-evidencia']
      },
      'falacia-ataque-persona': fal('ataque a la persona', 'Rechaza una idea atacando a quien la dice: su carácter (abusivo) o sus intereses (circunstancial).', '¿critica a quien habla y no lo que dice?', 'Una persona antipática puede tener razón. La idea se juzga por sus razones.', '«No le hagas caso a Marcos sobre el reciclaje: siempre llega tarde».', '«La propuesta de Marcos cuesta más de lo que el colegio puede pagar».', 'Confundirla con criticar la fuente del dato. «Lo leyó en un papel de hace tres años» sí es una buena crítica.', ['falacia-tu-tambien', 'credibilidad-preguntas']),
      'falacia-tu-tambien': fal('«tú también»', 'Rechaza un consejo o una crítica porque quien la dice también lo hace.', '¿responde «y tú también»?', 'Que el otro falle no vuelve falso su consejo.', '«No me digas que deje de fumar, que tú también fumabas».', '«Ya lo estoy dejando: bajé de diez a dos por día».', 'Llamarla solo ataque a la persona. Es una clase de ese ataque: aquí lo que se echa en cara es la incoherencia.', ['falacia-ataque-persona']),
      'falacia-hombre-de-paja': fal('hombre de paja', 'Cambia o exagera lo que dijo el otro para atacarlo más fácil.', '¿cambió lo que dijo el otro?', 'Se vence a un muñeco, no a la idea real.', '«Andrea quiere cinco minutos menos de recreo. ¡Quiere que no descansemos nunca!»', '«Cinco minutos menos no conviene: apenas alcanza para almorzar».', 'Confundirla con pista falsa. Aquí se sigue en el mismo tema, pero deformado.', ['falacia-pista-falsa']),
      'falacia-pista-falsa': fal('pista falsa', 'Cambia de tema para que se olvide el asunto original.', '¿cambió de tema?', 'El tema nuevo puede ser importante, y el primero sigue sin respuesta.', '«¿Que no ordené el cuarto? ¿Viste qué bien jugué hoy?»', '«No lo ordené porque llegué tarde; lo hago mañana».', 'Confundirla con hombre de paja. La pista falsa deja el tema; el hombre de paja lo deforma.', ['falacia-hombre-de-paja', 'falacia-conclusion-irrelevante']),
      'falacia-pueblo': fal('apelación al pueblo', 'Pide aceptar algo porque muchos lo creen, lo hacen o lo compran.', '¿la razón es que todos lo hacen?', 'Muchas personas pueden equivocarse a la vez.', '«Es el mejor celular: millones ya lo tienen».', '«Es el mejor de su precio: en las pruebas, su batería duró más».', 'Confundirla con una encuesta. Si la conclusión es «a la mayoría le gusta», contar personas sí es una buena razón.', ['falacia-emocion', 'falacia-autoridad']),
      'falacia-emocion': fal('apelación a la emoción', 'Busca convencer con pena, miedo u orgullo, en vez de dar razones.', '¿solo me hace sentir algo?', 'Sentir pena no cambia si algo es cierto.', '«Súbame la nota: mis padres se van a decepcionar».', '«¿Puede revisar la pregunta 4? Mi respuesta cumple los dos criterios».', 'Creer que toda emoción es falacia. Lo es cuando reemplaza a la razón, no cuando la acompaña.', ['falacia-fuerza', 'falacia-pueblo']),
      'falacia-fuerza': fal('apelación a la fuerza', 'Busca que aceptes algo con una amenaza.', '¿hay una amenaza?', 'La amenaza da un motivo para callar, no para creer.', '«Más te vale estar de acuerdo si quieres seguir en el grupo».', '«Mi propuesta conviene porque termina el trabajo dos días antes».', 'Confundirla con una advertencia. «Si no estudias, puedes perder el año» informa una consecuencia real.', ['falacia-emocion']),
      'falacia-conclusion-irrelevante': fal('conclusión irrelevante', 'Las razones prueban algo, pero no lo que se concluye.', '¿probó otra cosa?', 'Las razones son buenas para otra conclusión. Hay un salto.', '«La contaminación enferma. Por lo tanto, hay que aprobar esta ordenanza tal como está».', '«Esta ordenanza conviene: donde se aplicó, bajaron las enfermedades».', 'Confundirla con pista falsa. Aquí se sigue en el tema; lo que falla es la conclusión.', ['falacia-pista-falsa']),
      'falacia-ignorancia': fal('argumento por ignorancia', 'Dice que algo es verdadero porque nadie probó que sea falso, o al revés.', '¿la razón es que nadie probó lo contrario?', 'No saber es no saber. No prueba ninguna de las dos cosas.', '«Nadie demostró que los fantasmas no existan; entonces, existen».', '«No hay pruebas de fantasmas; por eso, no tengo razón para creer en ellos».', 'Confundirla con la presunción de inocencia. En un juicio, quien acusa es quien debe probar: es una regla, no una falacia.', ['falacia-autoridad']),
      'falacia-autoridad': fal('autoridad inapropiada', 'Acepta algo porque lo dice alguien famoso o experto en otra cosa.', '¿es experto en este tema?', 'Saber mucho de fútbol no enseña medicina.', '«Un futbolista dice que este jarabe cura la gripe; debe ser cierto».', '«Los ensayos con miles de pacientes muestran que este jarabe alivia la tos».', 'Marcarla cada vez que citan a un experto. «Según el Instituto Geofísico, el volcán está activo» es una buena razón.', ['falacia-pueblo', 'credibilidad-preguntas']),
      'falacia-causa-falsa': fal('causa falsa', 'Toma como causa algo que solo ocurrió antes o al mismo tiempo.', '¿la única prueba es que pasó antes o a la vez?', 'Antes de cada cosa pasaron miles. Casi ninguna la causó.', '«Desde que llegó el entrenador perdimos tres partidos. Es su culpa».', '«Con el nuevo sistema de juego recibimos el doble de goles que antes, contra los mismos rivales».', 'Confundirla con pendiente resbaladiza. Esta mira hacia atrás; la pendiente anuncia desastres futuros.', ['juntos-no-es-causa', 'falacia-pendiente']),
      'falacia-pendiente': fal('pendiente resbaladiza', 'Dice que un paso pequeño llevará a un desastre, sin probar los pasos de en medio.', '¿encadena desastres sin probar cada uno?', 'Cada paso puede no ocurrir. Mientras más larga la cadena, menos segura.', '«Si usan el celular en el recreo, lo usarán en clase y el colegio fracasará».', '«En dos colegios que lo permitieron en el recreo, aumentó su uso en clase».', 'Creer que toda cadena es falacia. Si cada paso tiene datos, es un buen argumento.', ['falacia-causa-falsa']),
      'falacia-generalizacion': fal('generalización precipitada', 'Concluye algo sobre todos a partir de muy pocos casos.', '¿pasa de pocos casos a todos?', 'Dos personas no representan a una ciudad.', '«Conocí a dos guayaquileños bromistas; todos son así».', '«Una encuesta a mil personas elegidas al azar muestra que la mayoría prefiere…»', 'Confundirla con accidente. Esta va de casos a regla; accidente va de la regla a un caso raro.', ['falacia-accidente', 'cuantos-son']),
      'falacia-accidente': fal('accidente', 'Aplica una regla general a un caso especial donde no corresponde.', '¿usa la regla en una excepción clara?', 'Las reglas se hacen para los casos normales.', '«Hay que devolver lo prestado; entonces, le devuelvo el cuchillo aunque esté furioso».', '«Hay que devolver lo prestado; le devuelvo su libro».', 'Confundirla con generalización. Accidente baja de la regla al caso; generalización sube del caso a la regla.', ['falacia-generalizacion']),
      'falacia-pregunta-compleja': fal('pregunta compleja', 'Hace una pregunta que ya da algo por hecho.', '¿cualquier respuesta acepta algo que no se probó?', 'Si dices sí o no, ya aceptaste lo escondido.', '«¿Ya dejaste de copiar en los exámenes?»', '«¿Copiaste alguna vez en un examen?»', 'Contestarla. La salida es separar: «Nunca copié».', ['falacia-peticion-de-principio']),
      'falacia-peticion-de-principio': fal('petición de principio', 'Usa como razón la misma conclusión, dicha de otra manera.', '¿la razón repite la conclusión?', 'Es un círculo: solo convence a quien ya estaba convencido.', '«Este periódico dice la verdad, porque él mismo dice que es confiable».', '«Este periódico es confiable: publica sus fuentes y corrige sus errores».', 'No verla porque cambian las palabras. Di la razón y la conclusión en voz alta: ¿dicen lo mismo?', ['falacia-pregunta-compleja']),
      'falacia-equivoco': fal('equívoco', 'Una palabra cambia de significado en medio del argumento.', '¿una palabra se usa con dos sentidos?', 'Parece la misma cosa y son dos.', '«Las estrellas brillan en el cielo. Mi tía es una estrella de la televisión. Entonces, brilla en el cielo».', '«Mi tía es una estrella de la televisión: ganó tres premios».', 'Confundirla con anfibología. En el equívoco falla una palabra; en la anfibología, cómo está armada la oración.', ['falacia-anfibologia', 'cambiar-palabra']),
      'falacia-anfibologia': fal('anfibología', 'Concluye algo de una oración que se puede leer de dos maneras.', '¿la oración está mal armada y se entiende de dos formas?', 'Se eligió la lectura equivocada.', '«Se venden medias para señoras de lana. Entonces, atienden a señoras hechas de lana».', '«Se venden medias de lana para señoras. Entonces, tienen ropa de abrigo».', 'Confundirla con equívoco. Aquí no hay una palabra con dos sentidos, sino palabras en mal lugar.', ['falacia-equivoco', 'modificador-cerca']),
      'falacia-enfasis': fal('énfasis', 'Cambia el sentido al resaltar una parte o al citar fuera de contexto.', '¿recortó o resaltó una parte?', 'Lo que se dejó fuera decía lo contrario.', '«El crítico dijo “extraordinariamente”». La frase completa era «extraordinariamente aburrida».', '«El crítico la llamó “extraordinariamente aburrida”».', 'Creer que una cita textual siempre es honesta. Mira qué cortaron.', ['voz-ajena', 'falacia-equivoco']),
      'falacia-composicion': fal('composición', 'Dice que el todo es como cada una de sus partes.', '¿pasa de las partes al todo?', 'Al juntarse, las partes pueden funcionar mal.', '«Cada jugador es excelente; el equipo es excelente».', '«El equipo es excelente: ganó diez de sus doce partidos».', 'Confundirla con división, que va al revés: del todo a las partes.', ['falacia-division', 'falacia-generalizacion']),
      'falacia-division': fal('división', 'Dice que cada parte es como el todo.', '¿pasa del todo a cada parte?', 'Un grupo puede tener una fama que no todos comparten.', '«La universidad es prestigiosa; cada estudiante es destacado».', '«Este estudiante es destacado: publicó dos artículos».', 'Confundirla con composición, que va de las partes al todo.', ['falacia-composicion'])
    },

    // ---------- Lecciones ----------
    lecciones: {
      ln31: [
        {
          t: 'Un párrafo, una idea',
          para: 'Es la regla que más mejora lo que escribes, y se pregunta de varias maneras.',
          palabras: [['Unidad', 'que todas las oraciones trabajen para la misma idea.'], ['Oración temática', 'la que dice esa idea.']],
          concreto: {
            t: '«Ir en bici al colegio tiene ventajas. No se paga pasaje. Además, se hace ejercicio. Mi bici es roja. Por eso, cada vez más compañeros la usan». ¿Qué oración sobra?',
            pasos: [
              p('Idea: ir en bici tiene ventajas.', '¿Por qué empezar por la idea?', 'Es la regla con que vas a medir las demás.'),
              p('«No se paga pasaje» y «se hace ejercicio» son ventajas.', '¿Y la última?', 'Es la consecuencia: por esas ventajas, más compañeros la usan.'),
              p('«Mi bici es roja» no es ventaja ni consecuencia.', '¿Pero habla de bicis?', 'Sí. Comparte el tema y no la idea. Por eso engaña.')
            ],
            cierre: 'Sobra «Mi bici es roja».'
          },
          metodo: {
            t: 'Di la idea y pregúntale a cada oración: ¿la apoyas?',
            pasos: [
              p('Ponle a cada una su trabajo: idea, apoyo o cierre.', '¿Y si no encuentro su trabajo?', 'Encontraste a la intrusa.'),
              p('Comprueba quitándola.', '¿Qué debe pasar?', 'El párrafo queda mejor unido y no se pierde ninguna razón.')
            ],
            conecta: 'Quita la bici roja: «se hace ejercicio. Por eso, cada vez más compañeros la usan». Quedó mejor.'
          },
          ejemplo2: {
            cambia: 'la intrusa es un dato interesante',
            t: 'Párrafo sobre las etapas de la mariposa: huevo, oruga, crisálida, adulta. En medio: «Los colibríes también visitan las flores». ¿Sobra?',
            pasos: [
              p('Idea: las etapas de la vida de la mariposa.', '¿El colibrí es una etapa?', 'No. Es otro animal que comparte las flores.'),
              p('Sobra, aunque sea verdad.', '¿Un dato verdadero puede sobrar?', 'Sí. No se pregunta si es cierto, sino si sirve aquí.')
            ],
            cierre: 'Se elimina la del colibrí.'
          },
          error: 'Buscar una oración de un tema muy distinto. La intrusa casi siempre habla de lo mismo.',
          fichas: ['parrafo-una-idea', 'oracion-intrusa'],
          truco: 'Idea, apoyo, apoyo, cierre. La que no tiene trabajo, sale.',
          ahora: { q: '«Dormir bien ayuda a estudiar. El cerebro ordena lo aprendido. Mi almohada es nueva. Quien duerme recuerda más». ¿Cuál sobra?', sol: ['Idea: dormir ayuda a estudiar.', 'La almohada nueva no la apoya: sobra.'] }
        },
        {
          t: 'El hilo: cada oración se agarra de la anterior',
          para: 'Con esta lección ordenas oraciones y encuentras a qué se refiere «esto», «ella» o «allí».',
          palabras: [['Referencia', 'una palabra que apunta a algo ya dicho: este, ella, allí, lo.'], ['Coherencia', 'que las ideas sigan un orden que se entiende.']],
          concreto: {
            t: 'Ordena: I) «Ese vapor sube y forma nubes». II) «El sol calienta el agua del mar». III) «El agua se convierte en vapor».',
            pasos: [
              p('¿Cuál no necesita nada antes? La II.', '¿Cómo lo sé?', 'No tiene «ese», ni «ella», ni un conector. Puede abrir.'),
              p('«Ese vapor» necesita que ya se haya nombrado el vapor: va después de III.', '¿Y si pongo la I primero?', 'El lector preguntaría «¿cuál vapor?».')
            ],
            cierre: 'II, III, I.'
          },
          metodo: {
            t: 'Encuentra la que abre. Después busca parejas: «este», «ella», «luego», «finalmente».',
            pasos: [
              p('Une cada palabra que señala con lo que nombra.', '¿Cómo compruebo?', 'Pon el nombre en su lugar. Si la oración conserva el sentido, acertaste.'),
              p('Con una pareja segura, descarta opciones.', '¿Tengo que ordenar las cinco?', 'Casi nunca. Con la primera y una pareja suelen quedar una o dos.')
            ],
            conecta: 'La pareja segura era III con I: «vapor» y «ese vapor».'
          },
          ejemplo2: {
            cambia: 'ahora preguntan a qué se refiere',
            t: '«El Ecuador está en el Cinturón de Fuego del Pacífico. Esta franja concentra muchos volcanes». ¿Qué es «esta franja»?',
            pasos: [
              p('Femenino por «franja», y nombra algo alargado: un cinturón.', '¿El Ecuador no está más al inicio?', 'El lugar no decide. Decide el sentido.'),
              p('Reemplaza: «El Cinturón de Fuego concentra muchos volcanes».', '¿Y con «el Ecuador»?', 'Un país no es una franja del océano, y la oración diría otra cosa.')
            ],
            cierre: 'El Cinturón de Fuego del Pacífico.'
          },
          error: 'Tomar siempre el nombre más cercano. Prueba el reemplazo.',
          fichas: ['orden-del-parrafo', 'a-que-se-refiere'],
          truco: 'La primera oración no señala a nadie.',
          ahora: { q: 'Ordena: I) «Allí pasó la noche». II) «Ana perdió el último bus». III) «Entonces caminó hasta la casa de su tía».', sol: ['Abre la II: no señala nada.', '«Allí» es la casa de su tía: la III va antes que la I.', 'II, III, I.'] }
        },
        {
          t: 'Conectores: primero la relación, después la palabra',
          para: 'Un conector mal puesto dice lo contrario de lo que quieres. Se pregunta en los dos exámenes.',
          palabras: [['Conector', 'palabra que dice cómo se unen dos ideas.'], ['Contraste', 'cuando la segunda idea va contra lo esperado.']],
          concreto: {
            t: '«Estudié mucho; ___, aprobé». ¿«Sin embargo» o «por eso»?',
            pasos: [
              p('Tapa el conector y mira las ideas: estudiar, aprobar.', '¿Qué relación tienen?', 'La segunda es lo que uno espera de la primera.'),
              p('Lo esperado se une con «por eso».', '¿Y «sin embargo»?', 'Promete algo contrario a lo esperado. Aprobar no lo es.')
            ],
            cierre: '«Estudié mucho; por eso, aprobé».'
          },
          metodo: {
            t: 'Tapa, di la relación en una palabra y elige del grupo.',
            pasos: [
              p('Pregunta: ¿suma, se opone, causa, resulta, ejemplifica, explica u ordena?', '¿Y si no sé cuál?', 'Prueba con «además», «pero», «porque», «por eso», «por ejemplo». Uno sonará bien.'),
              p('Elige la opción de ese grupo.', '¿Y si hay dos del mismo grupo?', 'Mira la forma: «porque» une sin punto; «por eso» puede empezar una oración.')
            ],
            conecta: 'Con «aprobé», la relación era de resultado.'
          },
          ejemplo2: {
            cambia: 'la segunda idea sorprende',
            t: '«Estudié mucho; ___, no aprobé».',
            pasos: [
              p('Ahora la segunda va contra lo esperado.', '¿Qué cambió?', 'Una sola palabra: «no». Y cambió la relación.'),
              p('Va «sin embargo».', '¿Sirve «aunque»?', 'Tendría que ir al inicio: «Aunque estudié mucho, no aprobé».')
            ],
            cierre: '«Estudié mucho; sin embargo, no aprobé».'
          },
          error: 'Poner conectores para que suene elegante. Si la relación no existe, el conector miente.',
          fichas: ['conectores-por-relacion'],
          truco: 'Seis anclas: además, pero, porque, por eso, por ejemplo, es decir.',
          ahora: { q: '«El volcán está activo. ___, el Instituto Geofísico lo vigila todo el tiempo».', sol: ['La vigilancia es resultado de que esté activo.', '«Por eso» o «por esa razón».'] }
        },
        {
          t: 'Mejorar un párrafo',
          para: 'Junta todo lo anterior: te dan un borrador y eliges el cambio que más ayuda.',
          palabras: [['Borrador', 'una primera versión que todavía se corrige.']],
          concreto: {
            t: 'Borrador: «(1) El reciclaje empieza en casa. (2) Se separa el papel del plástico. (3) El plástico se inventó hace más de cien años. (4) Después se llevan las fundas al centro de acopio». ¿Qué cambio lo mejora?',
            pasos: [
              p('Idea: cómo se recicla desde la casa.', '¿Y los conectores?', '«Después» une bien la 2 con la 4: son dos pasos seguidos.'),
              p('La 3 no es un paso. Es una intrusa.', '¿No puedo moverla al inicio?', 'Seguiría sin apoyar la idea. Moverla no la arregla.')
            ],
            cierre: 'Eliminar la oración 3.'
          },
          metodo: {
            t: 'Revisa en orden: ¿hay intrusa?, ¿los conectores dicen la verdad?, ¿el orden se sigue?',
            pasos: [
              p('Empieza por la intrusa.', '¿Por qué primero?', 'Es el problema más grave y el que tapa a los demás.'),
              p('Aplica el cambio en tu cabeza y vuelve a leer todo.', '¿Todo?', 'Sí. Un cambio puede arreglar una oración y romper la siguiente.')
            ],
            conecta: 'Sin la 3, «se separa… Después se llevan…» se lee de corrido.'
          },
          ejemplo2: {
            cambia: 'el problema es el conector',
            t: '«La lluvia dañó el camino. En cambio, el bus no pudo pasar». ¿Qué se corrige?',
            pasos: [
              p('No hay intrusa: las dos hablan de lo mismo.', '¿Qué relación hay?', 'El camino dañado hizo que el bus no pasara.'),
              p('Es consecuencia: «Por eso, el bus no pudo pasar».', '¿Y quitar el conector?', 'Se entendería, pero perdería la causa. Es mejor cambiarlo.')
            ],
            cierre: 'Cambiar «En cambio» por «Por eso».'
          },
          error: 'Elegir el cambio que suena más importante, como borrar la primera oración. Esa sostiene a las demás.',
          fichas: ['oracion-intrusa', 'conectores-por-relacion', 'parrafo-una-idea'],
          truco: 'Intrusa, conector, orden.',
          ahora: { q: 'Escribe un párrafo de cuatro oraciones sobre una ventaja de vivir en tu barrio. Después revísalo.', sol: ['Primera: la idea. Segunda y tercera: apoyos.', 'Cuarta: una consecuencia con «por eso».', 'Revisa: intrusa, conector, orden.'] }
        }
      ],
      ln32: [
        {
          t: 'Dibujar el argumento',
          para: 'La EPN pide argumentación lógica. Con flechas ves de una vez qué apoya a qué.',
          palabras: [['Premisas unidas', 'las que solo sirven juntas.'], ['Premisas separadas', 'las que apoyan cada una por su lado.']],
          concreto: {
            t: '«(1) Un bus lleva a decenas de personas. (2) Por eso, la ciudad debería invertir en transporte público. (3) Además, es más barato para las familias». ¿Cuál es el dibujo?',
            pasos: [
              p('La conclusión es la 2: dice qué debería hacerse.', '¿Y no va al final?', 'No tiene por qué. «Por eso» la delata aunque esté en medio.'),
              p('Tapa la 3. ¿La 1 apoya sola a la 2? Sí.', '¿Y al revés?', 'También: que sea barato es una razón completa.'),
              p('Van separadas: 1 → 2 y 3 → 2.', '¿Qué dice el «además»?', 'Que llega otra razón, distinta de la primera.')
            ],
            cierre: '1 → 2 y 3 → 2.'
          },
          metodo: {
            t: 'Encuentra la conclusión. Después tapa una razón y mira si la otra se sostiene sola.',
            pasos: [
              p('Se sostiene: flechas separadas. No se sostiene: van con «+».', '¿Y la cadena?', 'Es cuando una razón apoya a otra, y esa otra a la conclusión.'),
              p('Numera según el texto, no según la importancia.', '¿Por qué lo aclaran?', 'Las opciones usan esos números. Si los cambias, eliges mal aunque hayas entendido.')
            ],
            conecta: 'En el bus, cada razón seguía de pie sin la otra.'
          },
          ejemplo2: {
            cambia: 'una razón sola no sirve',
            t: '«(1) Los mamíferos tienen pulmones. (2) La ballena es un mamífero. (3) Por lo tanto, la ballena tiene pulmones».',
            pasos: [
              p('Tapa la 2: «Los mamíferos tienen pulmones».', '¿Prueba algo de la ballena?', 'Nada, si no sabes que es mamífero.'),
              p('Se necesitan juntas: 1 + 2 → 3.', '¿Qué pasa si una es falsa?', 'Cae el argumento completo.')
            ],
            cierre: '1 + 2 → 3.'
          },
          error: 'Dibujar 1 → 2 → 3 porque ese es el orden de lectura.',
          fichas: ['dibujo-del-argumento', 'premisa-conclusion', 'seguro-o-probable'],
          truco: 'Tapa una. ¿La otra se queda coja? Van con «+».',
          ahora: { q: '«(1) Conviene poner bebederos. (2) Se comprarían menos botellas. (3) Además, el agua sería gratis». Dibújalo.', sol: ['Conclusión: la 1.', 'La 2 y la 3 se sostienen solas.', '2 → 1 y 3 → 1.'] }
        },
        {
          t: 'Qué es una falacia y cómo se descubre',
          para: 'Hay más de veinte nombres. Antes de aprenderlos, aprende a ver el fallo: es lo que de verdad preguntan.',
          palabras: [['Falacia', 'razón que parece buena y no lo es.']],
          concreto: {
            t: '«No le creas a Carla sobre el horario del bus: el año pasado perdió Matemática».',
            pasos: [
              p('Conclusión: no creerle sobre el horario. Razón: perdió Matemática.', '¿Para qué separarlas?', 'Puestas una al lado de la otra, se ve que no se tocan.'),
              p('¿Perder Matemática cambia el horario del bus? No.', '¿Qué hizo?', 'Atacó a Carla y no a lo que dijo.'),
              p('Es un ataque a la persona.', '¿Y si dijera «lo leyó en un papel de hace tres años»?', 'Eso sí critica de dónde sacó el dato. No es falacia.')
            ],
            cierre: 'Ataque a la persona.'
          },
          metodo: {
            t: 'Conclusión, razón y una pregunta: si la razón es cierta, ¿apoya la conclusión?',
            pasos: [
              p('Si no la apoya, di por qué con tus palabras.', '¿Antes del nombre?', 'Sí. Muchas preguntas piden el fallo, no el nombre.'),
              p('Después busca la familia: ¿habla de otra cosa, prueba poco, da algo por hecho o juega con palabras?', '¿Y si caben dos?', 'Elige la que describe mejor el fallo que dijiste.')
            ],
            conecta: 'Con Carla: habla de otra cosa. Es de la familia de relevancia.'
          },
          ejemplo2: {
            cambia: 'cita a un experto',
            t: '«Según el Instituto Geofísico, el volcán está activo; hay que tener cuidado». ¿Es falacia de autoridad?',
            pasos: [
              p('Razón: lo dice el Instituto Geofísico.', '¿Es experto en este tema?', 'Sí. Vigila los volcanes todos los días.'),
              p('La razón apoya la conclusión. No es falacia.', '¿Entonces cuándo lo es?', 'Cuando quien habla sabe de otra cosa: un futbolista recomendando un jarabe.')
            ],
            cierre: 'No es falacia.'
          },
          error: 'Pensar que, si hay falacia, la conclusión es falsa. «La Tierra es redonda porque lo dijo un cantante»: mal argumento, conclusión verdadera.',
          fichas: ['detectar-falacia', 'familias-de-falacias'],
          truco: 'Primero el fallo, después el nombre.',
          ahora: { q: '«Este libro es bueno: es el más vendido». ¿Cuál es el fallo?', sol: ['Razón: muchos lo compran. Conclusión: es bueno.', 'Vender mucho no prueba la calidad.', 'Es apelación al pueblo.'] }
        },
        {
          t: 'Hablan de otra cosa: falacias de relevancia',
          para: 'Es la familia más numerosa y la que más aparece en redes, debates y publicidad.',
          palabras: [['Relevante', 'que tiene que ver con lo que se discute.']],
          concreto: {
            t: 'Andrea propone reducir el recreo cinco minutos. Responden: A) «¡Quiere que no descansemos nunca!». B) «¿Y por qué no hablamos mejor del bar?». C) «Andrea siempre fue una exagerada».',
            pasos: [
              p('A cambió lo que dijo: hombre de paja.', '¿Cómo se nota?', 'Cinco minutos no es «nunca». Compara lo que dijo con lo que le atribuyen.'),
              p('B cambió de tema: pista falsa.', '¿El bar no importa?', 'Puede importar. Pero la propuesta quedó sin respuesta.'),
              p('C habla de Andrea: ataque a la persona.', '¿Y si Andrea de verdad es exagerada?', 'Aun así, los cinco minutos pueden ser buena idea.')
            ],
            cierre: 'Tres maneras de no contestar.'
          },
          metodo: {
            t: 'Pregunta con qué reemplazó la razón: una persona, la gente, una emoción, una amenaza, otro tema o una versión falsa.',
            pasos: [
              p('Persona: ataque. «Todos lo hacen»: pueblo. Pena o miedo: emoción. Amenaza: fuerza.', '¿Emoción y fuerza no se parecen?', 'La fuerza dice qué te pasará si no aceptas. La emoción solo te hace sentir.'),
              p('Otro tema: pista falsa. Versión exagerada: hombre de paja. Prueba otra cosa: conclusión irrelevante.', '¿Cómo separo las dos primeras?', 'En la pista falsa se va el tema. En el hombre de paja se queda, deformado.')
            ],
            conecta: 'A Andrea le tocaron tres: versión falsa, otro tema y ataque.'
          },
          ejemplo2: {
            cambia: 'el error es devolver la crítica',
            t: '«Deberías dejar de fumar». «No me des consejos, que tú también fumabas».',
            pasos: [
              p('¿Que el otro fumara vuelve falso el consejo?', '¿Lo vuelve falso?', 'No. Fumar hace daño, lo diga quien lo diga.'),
              p('Es «tú también».', '¿No es ataque a la persona?', 'Es una clase de ese ataque: echa en cara la incoherencia. Si las dos están, elige la más precisa.')
            ],
            cierre: 'Tú también.'
          },
          error: 'Llamar ataque a la persona a toda crítica. Decir «usó datos viejos» critica el argumento, y está bien.',
          fichas: ['falacia-ataque-persona', 'falacia-tu-tambien', 'falacia-hombre-de-paja', 'falacia-pista-falsa', 'falacia-pueblo', 'falacia-emocion', 'falacia-fuerza', 'falacia-conclusion-irrelevante'],
          truco: 'Inventa una escena para cada una con alguien que conozcas.',
          ahora: { q: '«Compra este seguro si de verdad quieres a tu familia». ¿Qué falacia es?', sol: ['No dice nada sobre si el seguro es bueno.', 'Usa el cariño y la culpa: apelación a la emoción.'] }
        },
        {
          t: 'Prueban muy poco: autoridad, causa y generalización',
          para: 'Aquí la razón sí tiene que ver con el tema, pero no alcanza.',
          palabras: [['Muestra', 'los casos que se miraron para hablar del grupo.']],
          concreto: {
            t: '«Desde que llegó el nuevo entrenador, el equipo perdió tres partidos. Él es la causa».',
            pasos: [
              p('Razón: ocurrió después de que llegó.', '¿Y eso no prueba nada?', 'Es una pista, no una prueba. Quizás tocaron los rivales más fuertes o hubo lesionados.'),
              p('Es causa falsa.', '¿Qué la arreglaría?', 'Comparar: mismos rivales, con y sin él.')
            ],
            cierre: 'Causa falsa.'
          },
          metodo: {
            t: 'Pregunta qué tipo de prueba dio y por qué no alcanza.',
            pasos: [
              p('«Pasó antes»: causa falsa. «Pasará un desastre»: pendiente. «Dos casos»: generalización.', '¿Cómo separo causa falsa de pendiente?', 'La causa falsa explica algo que ya pasó. La pendiente anuncia una cadena futura.'),
              p('«Lo dijo un famoso»: autoridad. «Nadie probó lo contrario»: ignorancia.', '¿Autoridad siempre es falacia?', 'Solo si esa persona no es experta en este tema.')
            ],
            conecta: 'En el equipo, la prueba era solo «pasó después».'
          },
          ejemplo2: {
            cambia: 'pasa de dos personas a toda una ciudad',
            t: '«Conocí a dos guayaquileños muy bromistas; todos deben ser así».',
            pasos: [
              p('De dos casos pasó a todos.', '¿Cuántos harían falta?', 'Muchos y elegidos al azar. Aun así, diría «la mayoría» y no «todos».'),
              p('Es generalización precipitada.', '¿Y si dijera «algunos guayaquileños son bromistas»?', 'Con dos casos ya estaría probado. No habría falacia.')
            ],
            cierre: 'Generalización precipitada.'
          },
          error: 'Marcar autoridad cada vez que aparece la palabra «experto». Mira en qué es experto.',
          fichas: ['falacia-autoridad', 'falacia-causa-falsa', 'falacia-pendiente', 'falacia-generalizacion', 'falacia-ignorancia'],
          truco: '¿Esa prueba alcanza? Di qué faltaría.',
          ahora: { q: '«Si te dejo salir hasta las diez, luego querrás a medianoche y al final no volverás a dormir». ¿Qué falacia es?', sol: ['Encadena hechos futuros cada vez peores.', 'No prueba que uno lleve al otro.', 'Pendiente resbaladiza.'] }
        },
        {
          t: 'Trampas escondidas: presuposición y ambigüedad',
          para: 'Son las más difíciles de ver, porque el argumento suena perfecto.',
          palabras: [['Presuponer', 'dar algo por hecho sin decirlo.'], ['Ambiguo', 'que se entiende de dos maneras.']],
          concreto: {
            t: '«Este periódico siempre dice la verdad, porque en su portada afirma que es el más confiable».',
            pasos: [
              p('Razón: el periódico dice que es confiable.', '¿Por qué le creerías eso?', 'Solo si ya creyeras que dice la verdad. Y eso era lo que había que probar.'),
              p('La razón necesita la conclusión: es un círculo.', '¿Cómo se llama?', 'Petición de principio.')
            ],
            cierre: 'Petición de principio.'
          },
          metodo: {
            t: 'Di la razón y la conclusión con palabras cortas. ¿Repite, da algo por hecho o una palabra cambió de sentido?',
            pasos: [
              p('Repite: petición de principio. Pregunta con trampa: pregunta compleja. Regla en una excepción: accidente.', '¿Cómo reconozco la pregunta compleja?', 'Prueba a contestar sí y no. Si las dos te hacen confesar algo, lo es.'),
              p('Palabra con dos sentidos: equívoco. Partes a todo: composición. Todo a partes: división.', '¿Y las otras dos?', 'Oración mal armada: anfibología. Cita recortada: énfasis.')
            ],
            conecta: 'En el periódico, la razón y la conclusión dicen lo mismo: «es confiable».'
          },
          ejemplo2: {
            cambia: 'cada parte es buena y el todo no se sabe',
            t: '«Cada jugador de este equipo es excelente. Por lo tanto, el equipo es excelente».',
            pasos: [
              p('Va de las partes al todo.', '¿No es lógico?', 'Pueden jugar cada uno por su lado. Un buen equipo necesita algo más: coordinarse.'),
              p('Es composición.', '¿Y al revés?', '«El equipo es excelente, entonces cada jugador lo es»: división.')
            ],
            cierre: 'Composición.'
          },
          error: 'Confundir composición con generalización. Composición mira todas las partes de un objeto; generalización mira unos pocos casos de un grupo.',
          fichas: ['falacia-peticion-de-principio', 'falacia-pregunta-compleja', 'falacia-accidente', 'falacia-equivoco', 'falacia-anfibologia', 'falacia-enfasis', 'falacia-composicion', 'falacia-division'],
          truco: 'Si suena perfecto, pregunta qué te hicieron aceptar sin decirlo.',
          ahora: { q: '«¿Ya dejaste de llegar tarde?» ¿Qué falacia es y cómo se responde?', sol: ['Da por hecho que llegabas tarde: pregunta compleja.', 'Respuesta: «No llegaba tarde». Se rechaza lo escondido.'] }
        }
      ]
    },

    // ---------- Explicaciones ----------
    expl: {
      'ln31-1': { piden: 'El trabajo que hace esa oración en el párrafo.', f: 'parrafo-una-idea', metodo: 'Di la idea del párrafo. ¿Esa oración la presenta, la apoya o la cierra?',
        pasos: [
          p('Di en una frase de qué trata todo el párrafo.', '¿Para qué, si preguntan por una oración?', 'Su trabajo se mide contra esa idea.'),
          p('¿Todas las demás la explican? La presenta. ¿Da un paso, dato o causa? La desarrolla.', '¿Y la de cierre?', 'Recoge lo anterior y saca una consecuencia: «por eso», «gracias a eso».')
        ] },
      'ln31-2': { piden: 'La oración que no ayuda a la idea del párrafo.', f: 'oracion-intrusa', metodo: 'Di la idea y pregúntale a cada oración: ¿la apoyas?', truco: 'La intrusa habla del mismo tema. No la busques por el tema.',
        pasos: [
          p('Di la idea del párrafo en una frase con verbo.', '¿Por qué con verbo?', '«Las mariposas» es tan amplio que nada sobra. «Las mariposas pasan por cuatro etapas» ya permite medir.'),
          p('Pasa por cada oración. La que no la apoya sobra.', '¿Cómo compruebo?', 'Quítala y lee la anterior con la siguiente. Se unen mejor que antes.')
        ] },
      'ln31-3': { piden: 'El conector que dice la verdadera relación.', f: 'conectores-por-relacion', metodo: 'Tapa el espacio, di la relación en una palabra y elige del grupo.', truco: 'No elijas el más elegante.',
        pasos: [
          p('Lee la oración anterior y la que tiene el espacio.', '¿No alcanza con una?', 'No. El conector une dos ideas; hacen falta las dos.'),
          p('Di la relación: ¿suma, se opone, causa, resulta u ordena?', '¿Cómo distingo oponer de sumar?', 'Si la segunda sorprende después de la primera, se opone.')
        ] },
      'ln31-4': { piden: 'A qué nombra esa expresión.', f: 'a-que-se-refiere', metodo: 'Mira hacia atrás y reemplaza la expresión por cada opción.', truco: 'El más cercano no siempre es.',
        pasos: [
          p('Busca antes de la expresión algo del mismo género y número.', '¿Siempre antes?', 'Casi siempre. Estas palabras recuerdan algo ya dicho.'),
          p('Pon cada opción en su lugar y lee la oración entera.', '¿Cuál me quedo?', 'La que conserva el sentido del párrafo, no solo de esa oración.')
        ] },
      'ln31-5': { piden: 'El orden en que cada oración se apoya en la anterior.', f: 'orden-del-parrafo', metodo: 'Encuentra la que abre y una pareja segura. Descarta con eso.', truco: 'No ordenes las cinco desde cero. Usa las opciones.',
        pasos: [
          p('Busca la que presenta el tema: sin conector, sin «ese» ni «ella».', '¿Qué gano?', 'Descartas de una vez las opciones que empiezan con otra.'),
          p('Busca una pareja: «vapor» y «ese vapor», «primero» y «luego».', '¿Con una alcanza?', 'Muchas veces sí. Si quedan dos opciones, mira dónde cambian y busca otra pista ahí.')
        ] },
      'ln31-6': { piden: 'El cambio que deja el párrafo más unido y claro.', f: 'oracion-intrusa', metodo: 'Revisa en orden: intrusa, conectores, orden.',
        pasos: [
          p('Di la idea del borrador y busca la oración que no la apoya.', '¿Y si la muevo en vez de quitarla?', 'Sigue sin apoyar la idea. Cambiarla de lugar no le da un trabajo.'),
          p('Aplica cada opción en tu cabeza. ¿El párrafo queda mejor o pierde algo?', '¿Qué opciones lo empeoran?', 'Quitar la primera oración o un conector que sí decía la relación.')
        ] },
      'ln32-1': { piden: 'La oración que las demás quieren probar.', f: 'premisa-conclusion', metodo: 'Pregunta qué quiere que creas. Comprueba con «porque».', truco: 'Conclusión porque premisa.',
        pasos: [
          p('Busca «por lo tanto», «por eso», «debería», «conviene».', '¿Y si no hay señal?', 'Pregunta qué quiere el autor que aceptes o hagas.'),
          p('Prueba: «[esa oración] porque [las otras]».', '¿Qué me dice?', 'Si suena bien, es la conclusión. Si suena al revés, tomaste una razón.')
        ] },
      'ln32-2': { piden: 'El nombre de la falacia.', f: 'detectar-falacia', metodo: 'Separa conclusión y razón, di el fallo con tus palabras y busca el nombre.', truco: 'No te guíes por una palabra suelta, como «experto» o «todos».',
        pasos: [
          p('Escribe: quiere que crea… porque….', '¿Para qué?', 'Puestas juntas, se ve que la razón no llega a la conclusión.'),
          p('Di el fallo: habla de otra cosa, prueba poco, da algo por hecho o juega con palabras.', '¿Por qué esas cuatro?', 'Son las cuatro familias. Con la familia, quedan pocas opciones.'),
          p('Elige el nombre que describe ese fallo.', '¿Y si dudo entre dos?', 'Di en qué se diferencian. Una de las dos necesita algo que aquí no está.')
        ] },
      'ln32-3': { piden: 'Por qué falla el argumento, no su nombre.', f: 'detectar-falacia', metodo: 'Di el fallo con tus palabras antes de leer las opciones.',
        pasos: [
          p('Separa la conclusión de la razón.', '¿Y después?', 'Pregunta: si la razón es cierta, ¿ya tengo que creer la conclusión?'),
          p('Busca la opción que describe tu respuesta.', '¿Cómo descarto las otras?', 'Cada una describe un fallo real de otro argumento. Pregunta si aquí hay una amenaza, un famoso, un cambio de tema…')
        ] },
      'ln32-4': { piden: 'El dibujo de cómo se apoyan las oraciones.', f: 'dibujo-del-argumento', metodo: 'Encuentra la conclusión. Tapa una razón y mira si la otra se sostiene.', truco: '¿Se queda coja? Van con «+».',
        pasos: [
          p('Encuentra la conclusión. Ahí tienen que llegar las flechas.', '¿Qué descarto?', 'Las opciones que terminan en otro número.'),
          p('Tapa una razón. Si la otra sirve sola, van separadas. Si no, van con «+».', '¿Qué pista da el texto?', '«Además» suele anunciar una razón separada. Una regla y su caso van unidos.')
        ] },
      'ln32-5': { piden: 'Si promete una conclusión segura o probable, y con qué tipo de prueba.', f: 'seguro-o-probable', metodo: 'Pregunta si las premisas obligan. Si no obligan, mira de dónde parte.',
        pasos: [
          p('Supón ciertas las premisas. ¿Puede fallar la conclusión?', '¿Si no puede?', 'Es deductivo.'),
          p('Si puede fallar, mira la prueba: casos, un parecido, un experimento o un experto.', '¿Cómo se llama cada uno?', 'Generalización, analogía, causal y autoridad.')
        ] },
      'ln32-6': { piden: 'Otro argumento con el mismo fallo, aunque el tema sea distinto.', f: 'detectar-falacia', metodo: 'Di el fallo sin nombrar el tema. Después búscalo en las opciones.', truco: 'La opción con el mismo tema suele ser la trampa.',
        pasos: [
          p('Describe el fallo sin el tema: «encadena desastres sin probar los pasos».', '¿Por qué sin el tema?', 'Las opciones cambian el tema a propósito. Lo que se repite es la forma.'),
          p('Pasa por cada opción y di su fallo de la misma manera.', '¿Tengo que saber los nombres?', 'No. Alcanza con reconocer que fallan igual.')
        ] }
    },
    tipos: {
      logica: { piden: 'Si la conclusión se sigue de las premisas.', f: 'condicional-cuatro-casos', metodo: 'Llama A a lo que va tras «si» y B al resto. Mira qué dice la otra premisa.', truco: 'Sí al primero o no al segundo: vale.',
        pasos: [
          p('Escribe A y B. ¿La segunda premisa afirma A, niega A, afirma B o niega B?', '¿Para qué?', 'La validez depende de eso, no del tema.'),
          p('Si afirma B, busca otra causa para B.', '¿Qué prueba?', 'Si existe otra causa, la conclusión puede fallar: no es válido.')
        ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
