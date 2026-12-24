/* Rumbo · Lenguaje para la PAA y los textos largos (ln36, ln37, ln91): completar oraciones, las cinco operaciones de la
 * prueba de Redacción y la estrategia de examen. Lecciones, fichas y explicaciones paso a paso.
 * Formato: guia.js y GUIA-EXPLICACIONES.md. Va después de guia.js. */
(function (W) {
  'use strict';
  const G = W.RUMBO_GUIA;
  if (!G) { console.error('Rumbo: len-guia-paa.js necesita guia.js antes en index.html.'); return; }
  const p = (t, q, r) => ({ t, por: [q, r] });

  // La explicación de cada operación sirve para la plantilla (ln37-1…4) y para las preguntas de los textos (tipos).
  const omitir = { piden: 'La oración que se puede quitar sin perder información.', f: 'elision', metodo: 'Por cada oración pregunta: ¿qué dato trae que no esté en otra?', truco: 'No es la más corta ni la menos bonita. Es la que repite.',
    pasos: [
      p('Junto a cada oración, anota el dato que trae.', '¿Con cuántas palabras?', 'Dos o tres: «cuándo ensayan», «qué tocan».'),
      p('Busca dos oraciones con el mismo dato dicho de otra manera.', '¿Cómo las reconozco?', 'Cambian las palabras y no la información: «cada jueves» y «todos los jueves».'),
      p('Quita la candidata y lee el resto.', '¿Qué compruebo?', 'Que no falte ningún dato y que nadie quede señalando al vacío: «ese», «ella», «allí».')
    ] };
  const general = { piden: 'Una frase que cubra todo lo que nombra la oración, sin agregar.', f: 'generalizacion-paa', metodo: 'Escribe la lista de lo que nombra. Busca qué tienen en común todos.', truco: 'Ni una parte, ni de más.',
    pasos: [
      p('Haz la lista de lo que nombra la oración.', '¿Para qué?', 'Con ella mides cada opción: tiene que cubrir todos los elementos.'),
      p('Pregunta qué son todos ellos juntos.', '¿Un ejemplo?', 'Fútbol, conversar, terminar un deber: cosas distintas que hace cada uno.'),
      p('Descarta la que deja a alguien fuera y la que mete a otros.', '¿Cómo noto que agrega?', 'Aparece «todos», «los mejores» o un juicio que la oración no dice.')
    ] };
  const integrar = { piden: 'Una sola oración con todas las ideas y ninguna nueva.', f: 'integracion', metodo: 'Escribe la lista de ideas y márcalas en cada opción.', truco: 'La mejor no es la más larga. Es la completa.',
    pasos: [
      p('Escribe una idea por cada oración.', '¿Palabras exactas?', 'No. Dos o tres palabras que la recuerden.'),
      p('Marca en cada opción las ideas que tiene. Descarta la que olvida una.', '¿Es la falla más común?', 'Sí. Suena muy bien y por eso no se nota que falta algo.'),
      p('Entre las que quedan, revisa cómo se unen.', '¿Qué puede fallar?', 'Un «porque» o «gracias a» que invierte la causa, o un consejo que el texto no da.')
    ] };
  const indirecta = { piden: 'Una escena que deje ver la idea sin nombrarla.', f: 'particularizacion', metodo: 'Descarta la que nombra el rasgo. Entre las otras, pregunta qué se entiende al verla.', truco: 'Muestra, no lo digas.',
    pasos: [
      p('Descarta las opciones que usan la palabra pedida o un sinónimo.', '¿Aunque sean verdad?', 'Sí. Piden decirlo de forma indirecta.'),
      p('Imagina cada escena que queda. ¿Qué pensarías de esas personas?', '¿Qué busco?', 'Que cualquiera llegue a la misma idea sin que se la digan.'),
      p('Descarta la escena que muestra lo contrario y la que no muestra nada.', '¿Cuál no muestra nada?', 'La que da un dato, como una hora o una medida.')
    ] };

  G.add('len', {
    // ---------- Fichas ----------
    fichas: {
      'tu-palabra-primero': {
        t: 'Tu palabra primero', tema: 'ln36', exam: 'AMBOS',
        que: 'Consiste en pensar la palabra que falta antes de leer las opciones.',
        cuando: 'Hay un espacio en blanco en la oración.',
        como: ['Tapa las opciones.', 'Busca el conector: pero, aunque, porque, tan… que.', 'Decide si pide algo esperado o lo contrario.', 'Di tu palabra y busca la más parecida.'],
        porque: 'Las opciones están hechas para sonar bien. Con tu palabra ya elegida, no te arrastran.',
        ejemplo: '«Aunque la película es ___, no me aburrí»: tu palabra es «larga», porque eso sí podría aburrir.',
        error: 'Elegir la que combina con la palabra de al lado. «Película divertida» suena bien y aquí falla.',
        truco: 'El conector manda.',
        rel: ['conectores-por-relacion', 'pistas-de-contexto', 'dos-espacios']
      },
      'dos-espacios': {
        t: 'Dos espacios', tema: 'ln36', exam: 'AMBOS',
        que: 'Cuando faltan dos palabras, se descarta con un espacio a la vez.',
        cuando: 'Cada opción trae un par de palabras.',
        como: ['Empieza por el espacio más fácil.', 'Descarta todos los pares que fallan ahí.', 'Con los que quedan, prueba el otro.', 'Lee la oración entera con el par elegido.'],
        porque: 'Una sola palabra equivocada ya elimina el par.',
        ejemplo: 'Si el segundo espacio pide algo negativo, caen todos los pares que terminan en algo positivo.',
        error: 'Aceptar un par porque la primera palabra encaja muy bien.',
        rel: ['tu-palabra-primero']
      },
      'elision': {
        t: 'Quitar lo que sobra (elisión)', tema: 'ln37', exam: 'PAA',
        que: 'Es omitir la oración que no aporta información nueva.',
        cuando: 'Preguntan qué enunciado se puede omitir o quitar.',
        como: ['Anota el dato de cada oración.', 'Busca dos con el mismo dato.', 'Quita la repetida y comprueba que no falte nada.'],
        porque: 'Una oración se gana su lugar cuando trae algo que las otras no.',
        ejemplo: '«El mercado se llena los fines de semana» y «hay mucha gente los sábados y los domingos»: sobra una.',
        error: 'Quitar la más corta. A veces la corta es la única que da un dato.',
        truco: 'Quita, agrupa, une, adorna, muestra: las cinco operaciones de Redacción.',
        rel: ['oracion-intrusa', 'redundancia', 'integracion']
      },
      'generalizacion-paa': {
        t: 'Agrupar en una frase (generalización)', tema: 'ln37', exam: 'PAA',
        que: 'Es decir con una frase general lo que la oración cuenta con ejemplos.',
        cuando: 'Preguntan qué opción recoge el contenido general.',
        como: ['Haz la lista de lo que nombra.', 'Pregunta qué son todos juntos.', 'Descarta la que deja fuera a uno y la que incluye de más.'],
        porque: 'Una buena frase general cubre todo y solo eso.',
        ejemplo: '«Llegan familias, turistas y dueños de restaurantes» se resume en «acude gente muy diversa».',
        error: 'Elegir «acude todo el país»: agrega gente que la oración no nombra.',
        rel: ['resumen-tres-pasos', 'cuantos-son', 'falacia-generalizacion']
      },
      'integracion': {
        t: 'Unir en una oración (integración)', tema: 'ln37', exam: 'PAA',
        que: 'Es juntar varias oraciones en una que conserve todas las ideas.',
        cuando: 'Preguntan qué opción une mejor las oraciones.',
        como: ['Escribe una idea por oración.', 'Marca cuáles tiene cada opción.', 'Descarta la que olvida una o inventa otra.', 'Revisa que el conector diga la relación correcta.'],
        porque: 'Unir no es resumir: aquí no se puede perder nada.',
        ejemplo: '«Dura noventa minutos», «tiene treinta preguntas» y «los errores no restan»: la opción debe tener las tres.',
        error: 'Elegir la que mejor suena, aunque le falte una idea.',
        rel: ['combinar-oraciones', 'resumen-tres-pasos', 'causa-y-efecto']
      },
      'adicion': {
        t: 'Agregar para enriquecer (adición)', tema: 'ln37', exam: 'PAA',
        que: 'Es sumar una oración que haga el texto más vivo sin cambiar lo que dice.',
        cuando: 'Preguntan qué oración, agregada después de otra, enriquece el estilo.',
        como: ['Lee la oración anterior: ¿qué imagen o idea deja?', 'Descarta la que la contradice.', 'Descarta la que la repite.', 'Descarta el dato seco. Queda la que hace ver o sentir.'],
        porque: 'Piden estilo: una comparación, una metáfora, un detalle que se ve.',
        ejemplo: '«Casi no se puede caminar entre los puestos». Se agrega: «Los pasillos parecen un río lento de canastas».',
        error: 'Elegir un dato interesante, como «los pasillos miden dos metros». Informa, pero no enriquece el estilo.',
        rel: ['simil-o-metafora', 'personificacion', 'particularizacion']
      },
      'particularizacion': {
        t: 'Mostrar sin decir (particularización)', tema: 'ln37', exam: 'PAA',
        que: 'Es expresar una idea con un gesto o una escena, sin nombrarla.',
        cuando: 'Preguntan qué opción lo expresa de forma indirecta.',
        como: ['Descarta la que nombra el rasgo.', 'Imagina la escena de cada una de las otras.', 'Quédate con la que hace pensar en esa idea.'],
        porque: 'El lector lo descubre solo, y por eso lo cree más.',
        ejemplo: 'Hay mucha gente: «Para avanzar tres pasos, doña Carmen pide permiso cinco veces».',
        error: 'Elegir «Hay muchísima gente». Es verdad y está bien escrita, pero lo dice directo.',
        rel: ['inferencia-con-pista', 'adicion']
      },
      'plan-texto-largo': {
        t: 'Plan para un texto largo', tema: 'ln91', exam: 'AMBOS',
        que: 'Un orden fijo para leer y responder sin volver a empezar.',
        cuando: 'El texto ocupa una página o más.',
        como: ['Antes: título y preguntas, sin opciones. Un minuto.', 'Durante: lee completo y anota cinco palabras por párrafo.', 'Después: responde primero las que señalan un lugar del texto.', 'Al final: idea principal, tono y propósito.'],
        porque: 'Las preguntas te dicen qué buscar. Las notas te dicen dónde está.',
        ejemplo: 'Si preguntan por «el riesgo» y tu nota del párrafo 4 dice «riesgo: se ahorra pensar», vas directo.',
        error: 'Buscar respuestas sin haber leído. Se pierde más tiempo del que se ahorra.',
        rel: ['nota-al-margen', 'reloj-de-examen', 'pregunta-literal']
      },
      'nota-al-margen': {
        t: 'Nota de cinco palabras', tema: 'ln91', exam: 'AMBOS',
        que: 'Una nota muy corta que dice qué hace cada párrafo.',
        cuando: 'Lees un texto de tres párrafos o más.',
        como: ['Termina el párrafo.', 'Pregunta qué hizo: opinó, dio un dato, respondió una objeción.', 'Escríbelo en cinco palabras o menos.'],
        porque: 'Obliga a entender antes de seguir. Subrayar no obliga a nada.',
        ejemplo: '«Objeción: es caro». «Dato: 3 de 10». «Propone tres medidas».',
        error: 'Copiar una frase del texto. Eso no comprueba que entendiste.',
        truco: 'Al terminar, tus notas en fila son la estructura del texto.',
        rel: ['plan-texto-largo', 'funcion-de-parrafo', 'resumen-tres-pasos']
      },
      'reloj-de-examen': {
        t: 'El reloj del examen', tema: 'ln91', exam: 'AMBOS',
        que: 'Saber en qué pregunta deberías ir en cada momento.',
        cuando: 'Practicas con tiempo o estás en el examen.',
        como: ['Divide los minutos para las preguntas.', 'Marca en qué pregunta debes ir a la mitad del tiempo.', 'Si una te toma el doble, márcala, sáltala y vuelve al final.'],
        tabla: { cab: ['Prueba', 'Preguntas y tiempo', 'Por pregunta'], filas: [['EPN, Lenguaje', '20 en 40 min', '2 min'], ['PAA, Lectura', '45 en 50 min', 'poco más de 1 min'], ['PAA, Redacción', '25 en 30 min', '1 min 12 s']] },
        porque: 'Una difícil vale lo mismo que una fácil.',
        ejemplo: 'Con 20 preguntas en 40 minutos, a los 20 minutos deberías ir por la 10.',
        error: 'Pelear cinco minutos con una sola pregunta.',
        rel: ['sin-blancos', 'plan-texto-largo']
      },
      'sin-blancos': {
        t: 'Ninguna en blanco', tema: 'ln91', exam: 'AMBOS',
        que: 'Si los errores no restan, marcar siempre conviene.',
        cuando: 'Queda poco tiempo o no sabes una respuesta.',
        como: ['Descarta lo que seguro no es.', 'Elige entre lo que queda.', 'Un minuto antes del final, marca las que falten.'],
        tabla: { cab: ['Con 4 opciones', 'Aciertas, en promedio'], filas: [['en blanco', '0'], ['al azar', '1 de cada 4'], ['descartas una', '1 de cada 3'], ['descartas dos', '1 de cada 2']] },
        porque: 'Una mala y una en blanco valen lo mismo: cero.',
        ejemplo: 'Si descartas dos opciones en 6 preguntas, aciertas unas 3, en promedio.',
        error: 'No leer las instrucciones del día. Confirma ahí que los errores no restan.',
        rel: ['reloj-de-examen']
      }
    },

    // ---------- Lecciones ----------
    lecciones: {
      ln36: [
        {
          t: 'Di tu palabra antes de mirar las opciones',
          para: 'Es un ejercicio de vocabulario y conectores. La PAA actual ya no trae este formato, pero la EPN sí pregunta vocabulario y conectores.',
          palabras: [['Conector', 'palabra que dice cómo se unen dos ideas.']],
          concreto: {
            t: '«Aunque la película es ___, no me aburrí ni un minuto». Opciones: corta, larga, divertida, nueva.',
            pasos: [
              p('Tapa las opciones. Conector: «aunque».', '¿Qué promete?', 'Que la segunda parte va contra lo esperado.'),
              p('No me aburrí. Entonces la película tiene algo que podría aburrir.', '¿Cuál es tu palabra?', '«Larga», «lenta» o algo así.'),
              p('Destapa: está «larga».', '¿Y «divertida»?', 'Si es divertida, no aburrirse es lo esperado. «Aunque» no tendría sentido.')
            ],
            cierre: 'Larga.'
          },
          metodo: {
            t: 'Tapa, busca el conector, di tu palabra y elige la más parecida.',
            pasos: [
              p('«Pero», «aunque», «sin embargo» piden lo contrario. «Porque», «por eso», «tan… que» piden lo esperado.', '¿Y si no hay conector?', 'Busca dos puntos o una explicación al lado: suele decir lo mismo con otras palabras.'),
              p('Lee la oración completa con tu elección.', '¿No es perder tiempo?', 'Son cinco segundos, y ahí se descubre la palabra que solo «sonaba bien».')
            ],
            conecta: 'En la película mandó «aunque».'
          },
          ejemplo2: {
            cambia: 'ahora la pista es una consecuencia',
            t: '«Su explicación fue tan ___ que cupo en una sola oración». Opciones: extensa, concisa, confusa, repetitiva.',
            pasos: [
              p('«Tan… que» pide una causa de lo que sigue.', '¿Qué hace que algo quepa en una oración?', 'Que sea breve. Tu palabra: «breve».'),
              p('La más parecida es «concisa».', '¿Y si no conozco «concisa»?', 'Descarta: «extensa» es lo contrario, y las otras dos no explican que cupiera.')
            ],
            cierre: 'Concisa.'
          },
          error: 'Elegir la palabra que combina con la de al lado, sin mirar el conector.',
          fichas: ['tu-palabra-primero', 'conectores-por-relacion'],
          truco: 'El conector manda.',
          ahora: { q: '«El volcán estuvo ___ durante siglos, pero el año pasado volvió a emitir ceniza». Di tu palabra.', sol: ['«Pero volvió a emitir» pide lo contrario: antes no emitía.', 'Tu palabra: «dormido», «inactivo».'] }
        },
        {
          t: 'Dos espacios: descarta de uno en uno',
          para: 'Parece el doble de difícil. En realidad tienes el doble de pistas para descartar.',
          palabras: [['Descartar', 'eliminar lo que seguro no es.']],
          concreto: {
            t: '«El camino era ___; por eso, llegamos ___». Opciones: corto / tarde · largo / tarde · largo / rápido · corto / cansados.',
            pasos: [
              p('«Por eso»: lo segundo resulta de lo primero.', '¿Qué pares son lógicos?', 'Largo con tarde. Corto con temprano.'),
              p('Corto / tarde falla. Largo / rápido falla. Corto / cansados falla.', '¿Por qué revisar todos?', 'Son pares: con una palabra mala cae el par entero. Es rápido.')
            ],
            cierre: 'Largo / tarde.'
          },
          metodo: {
            t: 'Empieza por el espacio más fácil y tacha. Prueba el otro solo con lo que quedó.',
            pasos: [
              p('¿Cuál es más fácil? El que tiene la pista más cerca.', '¿No conviene empezar por el primero?', 'No hace falta. Muchas veces la pista del segundo es más clara.'),
              p('Lee la oración entera con el par final.', '¿Qué compruebo?', 'Que las dos palabras cumplan juntas lo que pide el conector.')
            ],
            conecta: '«Por eso» descartó tres pares.'
          },
          ejemplo2: {
            cambia: 'el conector pide lo contrario',
            t: '«Aunque el jugador era ___, su equipo ___». Opciones: excelente / ganó · excelente / perdió · lento / perdió.',
            pasos: [
              p('«Aunque»: lo segundo no es lo que uno espera.', '¿Qué se espera de un excelente jugador?', 'Que gane su equipo. Entonces aquí tiene que perder.'),
              p('Excelente / ganó y lento / perdió son lo esperado: fuera.', '¿Son oraciones malas?', 'Serían buenas con «como». Con «aunque», no.')
            ],
            cierre: 'Excelente / perdió.'
          },
          error: 'Aceptar un par porque la primera palabra encaja perfecto.',
          fichas: ['dos-espacios', 'tu-palabra-primero'],
          truco: 'Una mala elimina a las dos.',
          ahora: { q: '«Como estudió con ___, el examen le pareció ___». ¿«Constancia / sencillo» o «constancia / imposible»?', sol: ['«Como» pide lo esperado.', 'Quien estudia con constancia lo encuentra sencillo.'] }
        }
      ],
      ln37: [
        {
          t: 'Quitar lo que sobra y agrupar',
          para: 'La prueba de Redacción de la PAA trabaja con cinco operaciones. Empezamos por las dos que acortan.',
          palabras: [['Elisión', 'quitar lo que no aporta.'], ['Generalización', 'decir en una frase lo que tienen en común varios ejemplos.']],
          concreto: {
            t: '(1) Los fines de semana, el mercado del barrio se llena de gente. (2) Llegan familias, turistas y dueños de restaurantes. (3) Todos buscan frutas frescas y buenos precios. (4) Hay mucha gente en el mercado los sábados y los domingos. (5) Al mediodía, casi no se puede caminar entre los puestos. ¿Cuál se puede quitar?',
            pasos: [
              p('Anota el dato: 1 se llena, 2 quiénes, 3 qué buscan, 4 se llena, 5 cuánto.', '¿Para qué anotar?', 'Los datos repetidos se ven. En el texto se esconden con otras palabras.'),
              p('La 4 repite la 1.', '¿No es distinto «fines de semana» y «sábados y domingos»?', 'Son los mismos días dichos de otra manera.')
            ],
            cierre: 'Se quita la oración 4.'
          },
          metodo: {
            t: 'Para quitar: ¿qué dato trae que no esté en otra? Para agrupar: ¿qué son todos juntos?',
            pasos: [
              p('Quita y vuelve a leer: no puede faltar ningún dato.', '¿Y si quito la 1 en vez de la 4?', 'La 1 abre el texto y nombra el mercado del barrio. Conviene conservarla.'),
              p('Al agrupar, la frase cubre a todos y a nadie más.', '¿Cuál es la trampa?', 'La que nombra solo una parte y la que dice «todos».')
            ],
            conecta: 'La 4 no traía nada nuevo.'
          },
          ejemplo2: {
            cambia: 'ahora hay que agrupar',
            t: '¿Qué opción recoge la oración 2? A) Acuden turistas. B) Acude gente muy diversa. C) Acude todo el país.',
            pasos: [
              p('Lista: familias, turistas, dueños de restaurantes.', '¿Qué son juntos?', 'Gente distinta entre sí.'),
              p('A deja fuera a dos grupos. C agrega a millones.', '¿Entonces?', 'B cubre a los tres y no inventa.')
            ],
            cierre: 'B.'
          },
          error: 'Quitar la oración más corta. La 4 es más larga que la 2, y es la que sobra.',
          fichas: ['elision', 'generalizacion-paa'],
          truco: '¿Qué dato trae que no esté en otra?',
          ahora: { q: 'Agrupa: «En la feria vendían pan, queso y mermelada».', sol: ['Los tres son alimentos.', '«En la feria vendían alimentos». «Vendían de todo» agregaría.'] }
        },
        {
          t: 'Unir sin perder nada',
          para: 'Es la operación donde más se falla, porque la opción incompleta suena mejor.',
          palabras: [['Integración', 'unir varias oraciones en una con todas sus ideas.']],
          concreto: {
            t: 'Une: (1) El examen dura noventa minutos. (2) Tiene treinta preguntas. (3) Las respuestas incorrectas no restan. ¿Sirve «El examen tiene treinta preguntas y dura una hora y media»?',
            pasos: [
              p('Ideas: duración, número de preguntas, los errores no restan.', '¿Cuántas debo encontrar?', 'Tres. Una por oración.'),
              p('La opción tiene dos. Falta la de los errores.', '¿«Una hora y media» está mal?', 'No. Es lo mismo que noventa minutos. Lo que falla es lo que olvida.')
            ],
            cierre: 'No sirve: le falta una idea.'
          },
          metodo: {
            t: 'Escribe la lista y márcala en cada opción, como una lista de compras.',
            pasos: [
              p('Descarta la que olvida una o agrega otra.', '¿Qué suele agregar?', 'Un consejo o una causa que el texto no dice.'),
              p('Revisa cómo une: el conector debe decir la relación del texto.', '¿Qué pasa si no?', 'Puede tener las tres ideas y poner el efecto como causa.')
            ],
            conecta: 'A la opción del examen le faltaba el tercer visto.'
          },
          ejemplo2: {
            cambia: 'están las ideas, pero al revés',
            t: '«La banda ganó un concurso. Con el premio compró trompetas». ¿Sirve «Gracias a sus trompetas nuevas, la banda ganó un concurso»?',
            pasos: [
              p('Están las dos ideas.', '¿Entonces sirve?', 'Mira el orden de los hechos: primero ganó, después compró.'),
              p('La opción invierte la causa. No sirve.', '¿Cuál serviría?', '«Con el premio de un concurso, la banda compró trompetas».')
            ],
            cierre: 'No sirve: invierte la causa.'
          },
          error: 'Elegir la más larga o la más elegante sin contar las ideas.',
          fichas: ['integracion', 'combinar-oraciones', 'causa-y-efecto'],
          truco: 'Una idea, un visto. Todas con visto y ninguna extra.',
          ahora: { q: 'Une: «Luis vive lejos. Luis nunca llega tarde».', sol: ['Dos ideas opuestas.', '«Aunque vive lejos, Luis nunca llega tarde».'] }
        },
        {
          t: 'Agregar y mostrar',
          para: 'Las otras dos operaciones hacen el texto más vivo. No buscan un dato: buscan un efecto.',
          palabras: [['Adición', 'agregar una oración que enriquece.'], ['Particularización', 'mostrar una idea con una escena, sin nombrarla.']],
          concreto: {
            t: 'Después de «Casi no se puede caminar entre los puestos», ¿cuál enriquece? A) Los pasillos miden dos metros. B) Los pasillos parecen un río lento de canastas. C) Los pasillos quedan vacíos.',
            pasos: [
              p('C contradice. Fuera.', '¿Por qué empezar por ahí?', 'Es la más fácil de descartar.'),
              p('A es un dato.', '¿No ayuda saber la medida?', 'Informa. Pero piden enriquecer el estilo, y una medida no hace ver nada.'),
              p('B compara el pasillo con un río lento.', '¿Qué logra?', 'Que veas a la gente avanzar despacio, todos juntos. Y no contradice.')
            ],
            cierre: 'B.'
          },
          metodo: {
            t: 'Agregar: ni contradice, ni repite, ni es dato seco. Mostrar: no nombra, y se entiende.',
            pasos: [
              p('Si piden «de forma indirecta», descarta la que nombra el rasgo.', '¿Aunque sea la más clara?', 'Justo por eso. Decirlo claro es decirlo directo.'),
              p('Imagina la escena y pregunta qué pensarías.', '¿Y si hay dos escenas?', 'Una suele mostrar lo contrario o no mostrar nada.')
            ],
            conecta: 'El río de canastas dejaba ver el mercado lleno.'
          },
          ejemplo2: {
            cambia: 'piden decirlo sin decirlo',
            t: '¿Cuál expresa de forma indirecta que hay mucha gente? A) Hay muchísima gente. B) Para avanzar tres pasos, doña Carmen pide permiso cinco veces. C) Doña Carmen llegó a las diez.',
            pasos: [
              p('A lo nombra. Fuera.', '¿Y es verdad?', 'Sí, pero es directa.'),
              p('C es una hora: no muestra nada. B hace pensar en un lugar lleno.', '¿Cómo?', 'Solo se pide permiso tantas veces si no hay por dónde pasar.')
            ],
            cierre: 'B.'
          },
          error: 'En la forma indirecta, elegir la que nombra el rasgo porque «es la que más lo dice».',
          fichas: ['adicion', 'particularizacion', 'simil-o-metafora'],
          truco: 'Las cinco: quita, agrupa, une, adorna, muestra.',
          ahora: { q: 'Escribe una oración que muestre que alguien está nervioso, sin usar «nervioso» ni «nervios».', sol: ['Piensa en un gesto que se vea.', 'Por ejemplo: «Antes de entrar, leyó tres veces el número del aula».'] }
        }
      ],
      ln91: [
        {
          t: 'Un plan: antes, durante y después',
          para: 'Un texto largo no se lee igual que un mensaje. Con un plan fijo no tienes que decidir nada bajo presión.',
          palabras: [['Propósito', 'para qué escribió el autor: convencer, explicar, contar.']],
          concreto: {
            t: 'Tienes un texto de una página y ocho preguntas. ¿Por dónde empiezas?',
            pasos: [
              p('Antes: lee el título y las preguntas, sin las opciones. Un minuto.', '¿Por qué sin opciones?', 'Tres de cada cuatro son falsas. Leerlas antes te mete ideas equivocadas.'),
              p('Durante: lee todo, con una nota corta por párrafo.', '¿Y si no entiendo una palabra?', 'Sigue. Muchas veces se aclara en la oración siguiente.'),
              p('Después: primero las preguntas que señalan una línea o un párrafo.', '¿Y la idea principal?', 'Al final. Cuando respondas las otras, ya la sabrás.')
            ],
            cierre: 'Preguntas, lectura con notas, respuestas de lo puntual a lo general.'
          },
          metodo: {
            t: 'Pregunta por pregunta: ubica el párrafo, relee ese pedazo, di tu respuesta y entonces mira las opciones.',
            pasos: [
              p('Usa tus notas para ubicar.', '¿Y si la pregunta no dice dónde?', 'Busca en las notas la palabra que se parezca a la pregunta.'),
              p('Relee dos líneas antes y dos después.', '¿Por qué no solo la línea?', 'La respuesta suele depender de un «pero» que está al lado.')
            ],
            conecta: 'Con las notas, las ocho preguntas se responden sin releer la página.'
          },
          ejemplo2: {
            cambia: 'queda poco tiempo',
            t: 'Quedan cinco minutos y un texto sin leer. ¿Qué haces?',
            pasos: [
              p('Lee el primer párrafo, la primera oración de los otros y el último.', '¿Por qué esas partes?', 'Ahí suelen estar el tema, el giro y la conclusión.'),
              p('Responde las que señalan una línea y las de vocabulario.', '¿Y las demás?', 'Descarta lo imposible y marca. No dejes ninguna vacía.')
            ],
            cierre: 'Es un plan de emergencia. Con tiempo, se lee completo.'
          },
          error: 'Ir a buscar respuestas sin haber leído. Terminas leyendo el texto cinco veces, en pedazos.',
          fichas: ['plan-texto-largo', 'pregunta-literal', 'tesis-y-evidencia'],
          truco: 'De lo puntual a lo general.',
          ahora: { q: 'Preguntan: 1) el tema, 2) qué significa una palabra de la línea 12, 3) el tono. ¿En qué orden respondes?', sol: ['Primero la 2: señala una línea.', 'Después el tema y el tono, que dependen de todo el texto.'] }
        },
        {
          t: 'La nota de cinco palabras',
          para: 'Reemplaza al subrayado. Sirve para entender y para volver rápido.',
          palabras: [['Objeción', 'una razón en contra.']],
          concreto: {
            t: '«Algunos dicen que la jornada extendida cuesta mucho. Es cierto que hay que pagar más horas. Pero el gasto por alumno baja cuando menos estudiantes repiten el año». Escribe la nota.',
            pasos: [
              p('¿Qué hizo el autor? Contó una crítica y la respondió.', '¿Por qué «qué hizo» y no «qué dijo»?', 'Lo que hizo es corto y te da la estructura. Lo que dijo ya está en el texto.'),
              p('Nota: «objeción: es caro; responde».', '¿Alcanza?', 'Sí. Si preguntan por la función del párrafo, ya la tienes.')
            ],
            cierre: '«Objeción: es caro; responde».'
          },
          metodo: {
            t: 'Al terminar el párrafo: verbo más tema. Opina, da un dato, compara, responde, propone.',
            pasos: [
              p('No escribas mientras lees: termina y escribe.', '¿Por qué?', 'Si escribes a la vez, copias. Si esperas, tienes que entender.'),
              p('Si no puedes escribirla, relee ese párrafo.', '¿Y si se va el tiempo?', 'Relee una vez y sigue. Enterarse ahí es más barato que en las preguntas.')
            ],
            conecta: '«Objeción» era lo que hizo; «es caro», el tema.'
          },
          ejemplo2: {
            cambia: 'el párrafo solo trae datos',
            t: '«En 2020 había tres bibliotecas en la ciudad. Hoy hay once, y la mitad abre los fines de semana». Escribe la nota.',
            pasos: [
              p('¿Qué hizo? Dio datos de un aumento.', '¿Copio los números?', 'No hace falta. Si los preguntan, sabes dónde están.'),
              p('Nota: «dato: más bibliotecas».', '¿Y para qué sirve ese dato?', 'Mira la nota anterior. El dato apoya algo que se dijo antes.')
            ],
            cierre: '«Dato: más bibliotecas».'
          },
          error: 'Subrayar casi todo. Si todo está subrayado, nada se encuentra.',
          fichas: ['nota-al-margen', 'funcion-de-parrafo'],
          truco: 'Lee tus notas en fila: ahí está el resumen.',
          ahora: { q: 'Toma cualquier noticia corta. Escribe una nota por párrafo y, sin mirar el texto, cuenta de qué trata.', sol: ['Si pudiste contarla con tus notas, sirven.', 'Si no, faltó decir qué hacía algún párrafo.'] }
        },
        {
          t: 'El reloj y ninguna en blanco',
          para: 'Muchos puntos se pierden por tiempo y no por no saber.',
          palabras: [['Descuento', 'puntos que se quitan por responder mal.']],
          concreto: {
            t: 'EPN: 20 preguntas de Lenguaje en 40 minutos. ¿Cuánto tienes por pregunta?',
            pasos: [
              p('$40 \\div 20 = 2$ minutos por pregunta, contando la lectura.', '¿De dónde salen esos números?', 'De los lineamientos de la EPN para el examen 2027-A. Lo que la EPN no publica es cuántas son de lectura y cuántas de gramática.'),
              p('Guarda 4 minutos para revisar: $36 \\div 20 = 1{,}8$ minutos.', '¿Cuánto es 1,8 minutos?', 'Un minuto y 48 segundos. Casi dos.'),
              p('A la mitad del tiempo deberías ir por la 10.', '¿Y si voy por la 6?', 'Salta las difíciles y sigue. Vuelves al final.')
            ],
            cierre: 'Unos 2 minutos por pregunta, con una marca a la mitad.'
          },
          metodo: {
            t: 'Minutos divididos para preguntas. Marca la mitad. Salta la que tome el doble.',
            pasos: [
              p('Al saltar, deja una marca y pon una respuesta provisional.', '¿Por qué provisional?', 'Si no alcanzas a volver, ya tienes una oportunidad de acertar.'),
              p('Ninguna en blanco: en la EPN y en la PAA actual los errores no restan.', '¿Y si cambia?', 'Lee las instrucciones del día. Si algún examen restara, la regla sería otra.')
            ],
            conecta: 'Con 2 minutos por pregunta, a los 4 en una sola ya estás pagando con otra.'
          },
          ejemplo2: {
            cambia: 'la PAA va más rápido',
            t: 'PAA: Redacción tiene 25 preguntas en 30 minutos. ¿Cuánto por pregunta?',
            pasos: [
              p('$30 \\div 25 = 1{,}2$ minutos.', '¿Y en segundos?', 'Dos décimas de minuto son 12 segundos: un minuto y 12.'),
              p('En Lectura son 45 preguntas en 50 minutos: poco más de un minuto.', '¿Cómo se llega a esa velocidad?', 'Practicando con reloj una vez por semana, no todos los días.')
            ],
            cierre: '1 minuto y 12 segundos por pregunta.'
          },
          error: 'Dejar en blanco «por si acaso». En blanco aciertas cero; al azar entre dos, una de cada dos.',
          fichas: ['reloj-de-examen', 'sin-blancos'],
          truco: 'Una difícil vale lo mismo que una fácil.',
          ahora: { q: 'Un examen tiene 30 preguntas en 60 minutos. ¿Por cuál deberías ir a los 30 minutos?', sol: ['$60 \\div 30 = 2$ minutos por pregunta.', 'A los 30 minutos: por la 15.'] }
        }
      ]
    },

    // ---------- Explicaciones ----------
    expl: {
      'ln36-1': { piden: 'La palabra que cumple lo que pide el resto de la oración.', f: 'tu-palabra-primero', metodo: 'Tapa las opciones, busca el conector y di tu palabra.', truco: 'El conector manda.',
        pasos: [
          p('Busca «pero», «aunque», «porque», «por eso», «tan… que» o dos puntos.', '¿Qué me dicen?', 'Si el espacio pide lo esperado o lo contrario.'),
          p('Di tu palabra y busca la más parecida.', '¿Y si no conozco una de las opciones?', 'No la descartes por eso. Descarta primero las que sí conoces.'),
          p('Lee la oración completa con tu elección.', '¿Qué compruebo?', 'Que tenga sentido entera, no solo junto a la palabra de al lado.')
        ] },
      'ln36-2': { piden: 'La palabra que cumple lo que pide el resto de la oración.', f: 'tu-palabra-primero', metodo: 'Tapa las opciones, busca la pista y di tu palabra.', truco: 'Una opción siempre es lo contrario: decide primero si la pista suma o se opone.',
        pasos: [
          p('Busca la pista: un conector o una explicación al lado.', '¿Siempre hay una?', 'Sí. Sin pista, cabrían varias palabras y no habría una sola respuesta.'),
          p('Di tu palabra, aunque sea simple, y busca la más parecida.', '¿Y si no conozco la que queda?', 'Parte la palabra o piensa en una de su familia.'),
          p('Lee la oración completa con tu elección.', '¿Qué compruebo?', 'Que cumpla la pista y no solo que suene bien.')
        ] },
      'ln36-3': { piden: 'El par de palabras que cumple los dos espacios.', f: 'dos-espacios', metodo: 'Empieza por el espacio más fácil y descarta los pares que fallan ahí.', truco: 'Una mala elimina el par.',
        pasos: [
          p('Busca el conector: ¿las dos palabras van en la misma dirección o en contra?', '¿Para qué?', 'Muchos pares caen solo por eso.'),
          p('Elige el espacio con la pista más cerca y tacha.', '¿Cuántos quedan?', 'Casi siempre uno o dos.'),
          p('Prueba el otro espacio con lo que queda y lee todo.', '¿Y si los dos encajan?', 'Vuelve al conector: solo uno cumple la relación.')
        ] },
      'ln37-1': omitir,
      'ln37-2': general,
      'ln37-3': integrar,
      'ln37-4': indirecta
    },
    tipos: {
      omitir, general, integrar, indirecta,
      adicion: { piden: 'La oración que hace el texto más vivo sin contradecirlo.', f: 'adicion', metodo: 'Descarta la que contradice, la que repite y el dato seco.', truco: 'Busca una comparación o un detalle que se pueda ver.',
        pasos: [
          p('Lee la oración después de la cual irá la nueva.', '¿Qué me llevo?', 'Su idea y su imagen. La nueva tiene que seguirla.'),
          p('Descarta la que dice lo contrario y la que dice lo mismo.', '¿Repetir con otras palabras no enriquece?', 'No. Alarga, y eso es justo lo que se quita con la elisión.'),
          p('Entre las que quedan, descarta el dato y elige la imagen.', '¿Cómo la reconozco?', 'Compara, da vida a una cosa o muestra algo que se ve, se oye o se siente.')
        ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
