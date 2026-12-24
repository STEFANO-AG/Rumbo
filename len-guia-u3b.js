/* Rumbo · Lenguaje, Unidad 3, segunda parte (ln33–ln35): puntuación, concordancia y claridad de la oración.
 * Normas según el Diccionario panhispánico de dudas y la Ortografía (2010) de la RAE y la ASALE.
 * Lecciones, fichas y explicaciones paso a paso. Formato: guia.js y GUIA-EXPLICACIONES.md. Va después de guia.js. */
(function (W) {
  'use strict';
  const G = W.RUMBO_GUIA;
  if (!G) { console.error('Rumbo: len-guia-u3b.js necesita guia.js antes en index.html.'); return; }
  const p = (t, q, r) => ({ t, por: [q, r] });

  // Los dos ejercicios de partes subrayadas (A)–(E) de cada tema se resuelven igual: solo cambia qué se busca.
  const partes = (f, busca, porBusca, revisa, porRevisa) => ({
    piden: 'La letra de la parte mal escrita, o (E) si no hay error.', f,
    metodo: 'Revisa parte por parte con una regla en la mano. Marca un error solo si puedes corregirlo.',
    truco: 'Si no puedes decir la regla, no es un error. La (E) también es una respuesta normal.',
    pasos: [
      p('Lee la oración entera una vez, sin mirar las letras.', '¿Para qué?', 'Para saber qué quiere decir. Un error se ve cuando se conoce el sentido.'),
      p(busca, porBusca[0], porBusca[1]),
      p(revisa, porRevisa[0], porRevisa[1])
    ]
  });

  G.add('len', {
    // ---------- Fichas ----------
    fichas: {
      // Puntuación
      'coma-prohibida': {
        t: 'La coma prohibida', tema: 'ln33', exam: 'AMBOS',
        que: 'Entre el sujeto y su verbo no se escribe una coma sola.',
        cuando: 'El sujeto es largo y dan ganas de hacer una pausa.',
        como: ['Busca el verbo.', 'Pregunta quién lo hace: ese es el sujeto completo.', 'Entre los dos no puede haber una sola coma.'],
        porque: 'El sujeto y el verbo dicen algo juntos. Una coma los parte.',
        ejemplo: 'Mal: «Los jóvenes que participaron en la feria, recibieron un premio». Bien: sin esa coma.',
        error: 'Poner coma donde se respira. Se puede pausar al hablar y no escribir nada.',
        truco: '¿Una sola coma en medio? Mal. ¿Dos, que encierran una aclaración? Bien.',
        rel: ['hallar-sujeto', 'coma-inciso']
      },
      'coma-vocativo': {
        t: 'Coma al llamar a alguien', tema: 'ln33', exam: 'AMBOS',
        que: 'El nombre de la persona a quien le hablas va separado con coma.',
        cuando: 'La oración nombra a quien escucha: Ana, profe, niños, amigos.',
        como: ['Pregunta: ¿esa palabra nombra a quien le hablo?', 'Al inicio o al final, una coma. En medio, dos.'],
        porque: 'Sin la coma cambia quién hace qué. «Ana come» no es «Ana, come».',
        ejemplo: '«Vamos a comer, niños» invita a los niños. Sin la coma, los niños son la comida.',
        error: 'Escribir «Hola Ana». Va «Hola, Ana».',
        rel: ['coma-inciso', 'coma-prohibida']
      },
      'coma-inciso': {
        t: 'Aclaraciones: dos comas o ninguna', tema: 'ln33', exam: 'AMBOS',
        que: 'Una aclaración que se puede quitar va entre dos comas. También se llama inciso.',
        cuando: 'En medio de la oración hay un dato extra.',
        como: ['Tapa la parte dudosa.', '¿Lo demás sigue hablando de los mismos? Va entre dos comas.', '¿Ya no se sabe de cuáles se habla? Va sin comas.'],
        porque: 'Las comas dicen «esto es extra». Sin comas, esa parte sirve para elegir a cuáles te refieres.',
        ejemplo: '«Los alumnos, que estudiaron, aprobaron»: todos. «Los alumnos que estudiaron aprobaron»: solo esos.',
        error: 'Abrir con una coma y no cerrar.',
        truco: 'Tapa con dos dedos lo que está entre comas y lee.',
        rel: ['coma-prohibida', 'coma-conector']
      },
      'coma-conector': {
        t: 'Coma con conectores', tema: 'ln33', exam: 'AMBOS',
        que: '«Sin embargo», «por lo tanto», «es decir» y «por ejemplo» se separan con coma.',
        cuando: 'La oración empieza con un conector o lo lleva en medio.',
        como: ['Al inicio: conector y coma.', 'En medio: una coma antes y otra después.'],
        porque: 'Une ideas, pero no forma parte de lo que se dice.',
        ejemplo: '«Sin embargo, el equipo no se rindió». «El equipo, sin embargo, no se rindió».',
        error: 'Escribir «Pero, llegó tarde». Después de «pero» no va coma.',
        rel: ['conectores-por-relacion', 'coma-adversativa']
      },
      'coma-adversativa': {
        t: 'Coma antes de «pero» y «sino»', tema: 'ln33', exam: 'AMBOS',
        que: 'Se escribe coma antes de «pero», «sino» y «aunque» cuando unen dos partes opuestas.',
        cuando: 'La segunda parte corrige o se opone a la primera.',
        como: ['Busca «pero», «sino» o «aunque» en medio.', 'La coma va antes, no después.'],
        porque: 'Marca dónde gira la idea.',
        ejemplo: '«Es caro, pero dura mucho». «No es lunes, sino martes».',
        error: 'Confundir «sino» con «si no». «Si no vienes, me voy» se puede partir: si + no vienes.',
        rel: ['coma-conector', 'conectores-por-relacion']
      },
      'coma-antepuesta': {
        t: 'Coma si la condición va primero', tema: 'ln33', exam: 'AMBOS',
        que: 'Si la parte que empieza con «si», «cuando» o «aunque» va primero, se cierra con coma.',
        cuando: 'La oración empieza con una de esas palabras.',
        como: ['Busca dónde termina esa primera parte.', 'Pon la coma ahí, antes de la idea principal.'],
        porque: 'Avisa que terminó la condición y empieza lo importante.',
        ejemplo: '«Cuando termine la clase, te llamo». Al revés no hace falta: «Te llamo cuando termine la clase».',
        error: 'Olvidarla en oraciones largas. Si la primera parte es muy corta, puede faltar.',
        rel: ['coma-prohibida', 'verbo-conjugado']
      },
      'coma-verbo-omitido': {
        t: 'Coma en lugar del verbo', tema: 'ln33', exam: 'AMBOS',
        que: 'Una coma ocupa el lugar de un verbo que ya se dijo y no se repite.',
        cuando: 'La segunda parte parece no tener verbo.',
        como: ['Intenta poner el verbo de la primera parte.', 'Si encaja, ahí va la coma.'],
        porque: 'Avisa al lector que ahí falta algo que ya conoce.',
        ejemplo: '«Ana estudia Física; Luis, Química». Luis estudia Química.',
        error: 'Confundirla con la coma prohibida. Aquí no separa el verbo: lo reemplaza.',
        rel: ['coma-prohibida', 'punto-y-coma']
      },
      'punto-y-coma': {
        t: 'Punto y coma', tema: 'ln33', exam: 'AMBOS',
        que: 'Separa más que la coma y menos que el punto.',
        cuando: 'Hay dos oraciones completas muy unidas, o una lista que ya tiene comas.',
        como: ['¿Las dos partes podrían ir solas, con punto? Puede ir punto y coma.', '¿Los elementos de la lista llevan comas adentro? Sepáralos con punto y coma.'],
        porque: 'Si todo va con coma, no se ve dónde termina cada elemento.',
        ejemplo: '«Vinieron Eva, de Loja; Iván, de Manta; y Sol, de Ibarra».',
        error: 'Usarlo en vez de los dos puntos para anunciar una lista.',
        rel: ['dos-puntos', 'coma-verbo-omitido']
      },
      'dos-puntos': {
        t: 'Dos puntos', tema: 'ln33', exam: 'AMBOS',
        que: 'Anuncian que viene una lista, una cita o una explicación.',
        cuando: 'La primera parte promete algo: «tres cosas», «dijo», «la razón es esta».',
        como: ['Lee solo lo que está antes.', '¿Está completo y promete algo? Van dos puntos.', '¿Se quedó a medias? No van.'],
        porque: 'Dicen «aquí está lo que prometí».',
        ejemplo: '«Necesitas tres cosas: pasaporte, boleto y dinero».',
        error: 'Escribir «Compré: pan y leche». «Compré» está a medias: va sin dos puntos.',
        rel: ['punto-y-coma', 'comillas-y-punto']
      },
      'comillas-y-punto': {
        t: 'Comillas y punto', tema: 'ln33', exam: 'AMBOS',
        que: 'Las comillas encierran palabras de otra persona. El punto va después de cerrarlas.',
        cuando: 'Citas a alguien con sus mismas palabras.',
        como: ['Escribe dos puntos y abre comillas.', 'Copia las palabras exactas, con mayúscula inicial.', 'Cierra comillas y pon el punto.'],
        porque: 'El punto termina tu oración, no solo la cita.',
        ejemplo: 'Mi abuela dijo: «Ya voy».',
        error: 'Poner comillas con «que»: «Dijo que ya iba» no las lleva, porque no son sus palabras exactas.',
        rel: ['dos-puntos', 'voz-ajena']
      },
      // Concordancia
      'nucleo-manda': {
        t: 'El núcleo manda', tema: 'ln34', exam: 'AMBOS',
        que: 'El verbo concuerda con el nombre principal del sujeto, no con el más cercano.',
        cuando: 'El sujeto es largo o hay un nombre en plural justo antes del verbo.',
        como: ['Busca el verbo y pregunta quién.', 'Tacha lo que empieza con «de», «con», «para» o «que».', 'El verbo concuerda con lo que queda.'],
        porque: 'Lo tachado solo describe. No hace la acción.',
        ejemplo: '«La caja de manzanas pesa mucho». Pesa la caja.',
        error: 'Escribir «pesan» porque «manzanas» está al lado.',
        truco: 'Tacha con el dedo y lee.',
        rel: ['hallar-sujeto', 'mayoria-de', 'coma-prohibida']
      },
      'haber-de-existir': {
        t: '«Hubo muchos problemas»', tema: 'ln34', exam: 'AMBOS',
        que: 'Cuando «haber» significa que algo existe, va siempre en singular.',
        cuando: 'Aparece hubo, había, habrá o puede haber con algo en plural.',
        como: ['Di la oración en presente.', '¿Dices «hay»? Entonces va en singular en todos los tiempos.', 'Con «puede haber» o «debe haber», también el primer verbo.'],
        porque: 'No tiene sujeto. «Problemas» es lo que hay, no quien hace algo.',
        ejemplo: '«Hay muchos problemas», «hubo muchos problemas», «puede haber problemas».',
        error: 'Decir «hubieron problemas» o «habían personas».',
        truco: 'Hay, hubo, habrá: una sola forma. Pero «ellos habían llegado» sí cambia: ahí ayuda a otro verbo.',
        rel: ['hacer-de-tiempo', 'nucleo-manda']
      },
      'hacer-de-tiempo': {
        t: '«Hace tres años»', tema: 'ln34', exam: 'AMBOS',
        que: 'Cuando «hacer» habla de tiempo o de clima, va siempre en singular.',
        cuando: 'Aparecen años, días, horas, frío o calor.',
        como: ['Pregunta: ¿alguien hace algo?', 'Si nadie hace nada, va en singular.'],
        porque: 'Los años no hacen nada. No hay sujeto.',
        ejemplo: '«Hace tres años que no lo veo». «Hacía mucho frío».',
        error: 'Decir «hacen tres años».',
        rel: ['haber-de-existir']
      },
      'se-venden': {
        t: '«Se venden casas»', tema: 'ln34', exam: 'AMBOS',
        que: 'Con «se», el verbo concuerda con la cosa que se vende, se busca o se necesita.',
        cuando: 'Ves «se» con un verbo y después un nombre en plural.',
        como: ['¿Sigue una cosa sin «a»? El verbo va como ella: «se venden casas».', '¿Sigue una persona con «a»? Singular: «se busca a los culpables».'],
        porque: 'Las casas son vendidas: son el sujeto. Con «a», ya no lo son.',
        ejemplo: '«Se necesitan dos cocineros». «Se atiende a los clientes por orden de llegada».',
        error: 'Poner plural con «a»: «se buscan a los culpables».',
        truco: '¿Hay «a»? Singular.',
        rel: ['nucleo-manda', 'haber-de-existir']
      },
      'a-tonica': {
        t: '«El agua fría»', tema: 'ln34', exam: 'AMBOS',
        que: 'Agua, águila, alma o hambre son femeninas, aunque lleven «el».',
        cuando: 'Un nombre femenino empieza con «a» o «ha» fuerte.',
        como: ['Pegado al nombre, en singular: «el» o «un».', 'Todo lo demás, en femenino: «esta agua», «mucha hambre», «el agua fría».', 'En plural: «las aguas».'],
        porque: '«La agua» suena mal al juntar las dos aes. Solo por eso cambia el artículo.',
        ejemplo: '«El agua está fría». «Tengo mucha hambre».',
        error: 'Decir «este agua» o «mucho hambre».',
        truco: 'Mira el plural: «las aguas». Es femenina.',
        rel: ['nucleo-manda']
      },
      'si-tuviera': {
        t: '«Si tuviera», no «si tendría»', tema: 'ln34', exam: 'AMBOS',
        que: 'En una condición imaginaria, junto a «si» va la forma en -ra o -se.',
        cuando: 'La oración empieza con «si» y habla de algo que no ocurre o no ocurrió.',
        como: ['Junto a «si»: tuviera, fuera, hubiera tenido.', 'En la otra parte: iría, compraría, habría ido.'],
        tabla: { cab: ['Condición', 'Junto a «si»', 'La otra parte'], filas: [['posible', 'tengo', 'voy, iré'], ['imaginaria', 'tuviera', 'iría'], ['ya no se puede', 'hubiera tenido', 'habría ido']] },
        porque: 'Cada parte tiene su forma. La de -ría dice el resultado, no la condición.',
        ejemplo: '«Si tuviera tiempo, iría». «Si hubieras avisado, te habría esperado».',
        error: 'Decir «si tendría tiempo».',
        truco: 'Después de «si», nada en -ría.',
        rel: ['condicional-cuatro-casos', 'coma-antepuesta']
      },
      'mayoria-de': {
        t: '«La mayoría de los estudiantes»', tema: 'ln34', exam: 'AMBOS',
        que: 'Con «la mayoría de», «la mitad de» o «un grupo de» más un plural, valen singular y plural.',
        cuando: 'Dudas entre «llegó» y «llegaron» con una de esas expresiones.',
        como: ['Mira si después de «de» hay un plural.', 'Si lo hay, las dos formas son correctas.', 'Busca el error en otra parte.'],
        porque: 'Se puede pensar en el grupo o en las personas.',
        ejemplo: '«La mayoría de los estudiantes llegó» y «llegaron» son correctas. La segunda es la más usada.',
        error: 'Marcar una de las dos como error.',
        rel: ['nucleo-manda']
      },
      'le-o-les': {
        t: '¿«Le» o «les»?', tema: 'ln34', exam: 'AMBOS',
        que: '«Le» es para uno y «les» para varios.',
        cuando: 'Hay un «le» y más adelante se dice a quién.',
        como: ['Busca a quién.', 'Cuenta: ¿uno o varios?', 'Uno, «le». Varios, «les».'],
        porque: 'El pronombre y la persona nombran a los mismos.',
        ejemplo: '«Les dije a mis padres la verdad».',
        error: 'Decir «le dije a mis padres».',
        rel: ['nucleo-manda', 'clase-de-palabra']
      },
      // Claridad
      'prueba-de-eso': {
        t: '¿«Que» o «de que»?', tema: 'ln35', exam: 'AMBOS',
        que: 'Una prueba de tres letras: cambia lo que sigue por «eso».',
        cuando: 'Dudas entre «que» y «de que».',
        como: ['Cambia todo lo que sigue por «eso».', '¿Dices «de eso»? Va «de que».', '¿Dices «eso»? Va «que».'],
        tabla: { cab: ['Con «eso»', 'Entonces'], filas: [['Me di cuenta de eso', 'me di cuenta de que…'], ['Estoy seguro de eso', 'estoy seguro de que…'], ['Me alegro de eso', 'me alegro de que…'], ['Pienso eso', 'pienso que…'], ['Es posible eso', 'es posible que…']] },
        porque: 'El verbo pide lo mismo con una palabra que con una oración entera.',
        ejemplo: '«Me di cuenta de que perdí el bus». «Pienso que perdí el bus».',
        error: 'Creer que «de que» siempre está mal y borrar el «de».',
        truco: 'Una sola palabra: ESO.',
        rel: ['paralelismo', 'combinar-oraciones']
      },
      'paralelismo': {
        t: 'Misma forma en la lista', tema: 'ln35', exam: 'AMBOS',
        que: 'Los elementos de una lista tienen que empezar con el mismo tipo de palabra.',
        cuando: 'Hay una lista, o parejas como «no solo… sino también».',
        como: ['Escribe los elementos uno debajo de otro.', 'Mira cómo empieza cada uno.', 'Iguala: todos verbos o todos nombres.'],
        porque: 'La forma igual le avisa al lector que las ideas pesan lo mismo.',
        ejemplo: '«Me gusta nadar, correr y el baile» pasa a «nadar, correr y bailar».',
        error: 'Mirar solo el primero y el segundo. El distinto suele ser el último.',
        rel: ['clase-de-palabra', 'combinar-oraciones']
      },
      'modificador-cerca': {
        t: 'Cada cosa junto a lo suyo', tema: 'ln35', exam: 'AMBOS',
        que: 'Las palabras que describen algo van al lado de ese algo.',
        cuando: 'La oración dice algo raro o gracioso sin querer.',
        como: ['Pregunta de quién habla la descripción.', 'Muévela al lado de esa palabra.'],
        porque: 'El lector une lo que está junto.',
        ejemplo: '«Cama para niño de madera» pasa a «cama de madera para niño».',
        error: 'Pensar que se entiende igual. En el examen gana la que solo se lee de una manera.',
        truco: '¿Qué es de madera? Ponlo a su lado.',
        rel: ['falacia-anfibologia', 'gerundio']
      },
      'redundancia': {
        t: 'No decirlo dos veces', tema: 'ln35', exam: 'AMBOS',
        que: 'Una redundancia repite con otra palabra lo que ya se dijo.',
        cuando: 'Ves pares como «subir arriba» o «volver a repetir».',
        como: ['Quita la palabra dudosa.', '¿Se perdió información? Si no se perdió, sobraba.'],
        porque: 'Cada palabra que no aporta cansa al lector.',
        ejemplo: '«Volver a repetir otra vez» se queda en «repetir».',
        error: 'Quitar una palabra que sí aporta. En «casa blanca», «blanca» distingue.',
        rel: ['combinar-oraciones', 'cambiar-palabra']
      },
      'gerundio': {
        t: 'Cuándo usar -ando y -iendo', tema: 'ln35', exam: 'AMBOS',
        que: 'El gerundio dice cómo o mientras qué ocurre algo.',
        cuando: 'Hay una palabra en -ando o -iendo en una de las opciones.',
        como: ['¿Ocurre a la vez o dice cómo? Está bien.', '¿Ocurre después? Cámbialo por «y» más otro verbo.', '¿Describe un objeto? Cámbialo por «que».'],
        porque: 'El gerundio no sirve para contar lo que viene después.',
        ejemplo: 'Bien: «Salió corriendo». Mal: «una caja conteniendo libros»; mejor «que contiene libros».',
        error: 'Escribir «Llegó el lunes, visitando a su abuela el viernes». Mejor: «y visitó».',
        truco: '¿Responde «cómo»? Bien. ¿Responde «y después»? Mal.',
        rel: ['modificador-cerca', 'combinar-oraciones']
      },
      'combinar-oraciones': {
        t: 'De tres oraciones, una', tema: 'ln35', exam: 'AMBOS',
        que: 'Es juntar oraciones cortas en una sola que diga qué idea manda.',
        cuando: 'Tu párrafo suena cortado o repite el mismo nombre.',
        como: ['Busca lo que se repite.', 'Escoge la idea más importante: será la principal.', 'Une las otras con «que», «porque», «aunque» o «cuando».', 'Lee en voz alta.'],
        porque: 'Tres oraciones iguales de cortas no dicen cuál importa. Unidas, sí.',
        ejemplo: '«El volcán es alto. Está activo. Mucha gente lo sube». pasa a «Aunque el volcán es alto y está activo, mucha gente lo sube».',
        error: 'Unir todo con «y».',
        rel: ['conectores-por-relacion', 'paralelismo', 'integracion']
      }
    },

    // ---------- Lecciones ----------
    lecciones: {
      ln33: [
        {
          t: 'La coma prohibida: entre el sujeto y el verbo',
          para: 'Es el error de puntuación más común y uno de los favoritos de los exámenes.',
          palabras: [['Sujeto', 'quien hace lo que dice el verbo, con todo lo que lo describe.']],
          concreto: {
            t: '«Los jóvenes que participaron en la feria, recibieron un premio». ¿Está bien esa coma?',
            pasos: [
              p('Verbo principal: recibieron.', '¿Por qué no «participaron»?', '«Que participaron en la feria» describe a los jóvenes. Lo que se cuenta de ellos es que recibieron.'),
              p('¿Quiénes? «Los jóvenes que participaron en la feria».', '¿Todo eso es el sujeto?', 'Sí, completo. Aunque tenga siete palabras.'),
              p('La coma quedó entre el sujeto y el verbo: sobra.', '¿Pero ahí se hace una pausa?', 'Al hablar, sí. La coma no marca la respiración: marca cómo está armada la oración.')
            ],
            cierre: '«Los jóvenes que participaron en la feria recibieron un premio».'
          },
          metodo: {
            t: 'Verbo, sujeto, y mira qué hay entre los dos.',
            pasos: [
              p('Una sola coma en medio: error.', '¿Y dos comas?', 'Pueden encerrar una aclaración: «Los jóvenes, cansados, recibieron un premio». Está bien.'),
              p('Tampoco va entre el verbo y lo que sigue: «Compré, pan».', '¿Por qué?', 'También es una parte que el verbo necesita al lado.')
            ],
            conecta: 'En la feria había una sola coma. Por eso sobraba.'
          },
          ejemplo2: {
            cambia: 'aparecen dos comas',
            t: '«Mi hermana, que vive en Loja, llega mañana». ¿Está bien?',
            pasos: [
              p('Sujeto: mi hermana. Verbo: llega.', '¿Y las comas entre los dos?', 'Son dos y encierran un dato extra.'),
              p('Tápalo: «Mi hermana llega mañana». Funciona.', '¿Qué confirma?', 'Que la aclaración se puede quitar. Las dos comas están bien.')
            ],
            cierre: 'Está bien puntuada.'
          },
          error: 'Poner coma donde se hace una pausa. En «No, Luis» casi nadie se detiene, y ahí la coma es obligatoria.',
          fichas: ['coma-prohibida', 'hallar-sujeto'],
          truco: 'Una coma sola entre quien hace y lo que hace: prohibida.',
          ahora: { q: '«El perro de mi vecina, ladra toda la noche». ¿Qué corriges?', sol: ['Verbo: ladra. Sujeto: el perro de mi vecina.', 'Hay una sola coma en medio: se quita.'] }
        },
        {
          t: 'Las comas que sí van',
          para: 'Con tres casos resuelves la mayor parte de las preguntas de comas.',
          palabras: [['Vocativo', 'el nombre de la persona a quien le hablas.'], ['Inciso', 'una aclaración que se puede quitar.'], ['Conector', 'palabra que une ideas: sin embargo, es decir.']],
          concreto: {
            t: '¿Qué cambia entre «Los alumnos que estudiaron aprobaron» y «Los alumnos, que estudiaron, aprobaron»?',
            pasos: [
              p('Tapa «que estudiaron» en la segunda: «Los alumnos aprobaron».', '¿Sigue diciendo lo mismo?', 'Sí. Todos aprobaron, y además todos estudiaron.'),
              p('En la primera no puedes taparlo.', '¿Qué se pierde?', 'Que solo aprobaron los que estudiaron. Quizá otros no.')
            ],
            cierre: 'Dos comas cambian quién aprobó.'
          },
          metodo: {
            t: 'Pregunta qué hace esa parte: ¿llama a alguien, aclara o une?',
            pasos: [
              p('Llama a quien escucha: coma. «Ana, ven».', '¿Y si va en medio?', 'Lleva dos: «Ven, Ana, por favor».'),
              p('Aclara: dos comas o ninguna. Une: coma después del conector.', '¿Por qué «dos o ninguna»?', 'Una aclaración se abre y se cierra, como un paréntesis.')
            ],
            conecta: 'En los alumnos, las comas decían «esto es un dato extra».'
          },
          ejemplo2: {
            cambia: 'el nombre propio',
            t: '«El Chimborazo que es el volcán más alto del Ecuador atrae a muchos andinistas». ¿Faltan comas?',
            pasos: [
              p('Tapa «que es el volcán más alto del Ecuador».', '¿Queda claro de qué volcán se habla?', 'Sí. Chimborazo hay uno solo.'),
              p('Es un dato extra: va entre dos comas.', '¿Una regla rápida?', 'Lo que aclara un nombre propio casi siempre va entre comas.')
            ],
            cierre: '«El Chimborazo, que es el volcán más alto del Ecuador, atrae a muchos andinistas».'
          },
          error: 'Abrir y no cerrar: «El Chimborazo, que es el volcán más alto del Ecuador atrae…». Queda una sola coma entre sujeto y verbo.',
          fichas: ['coma-vocativo', 'coma-inciso', 'coma-conector'],
          truco: 'Tapa con dos dedos lo que está entre comas y lee.',
          ahora: { q: 'Pon las comas: «Quito la capital del Ecuador está en la Sierra».', sol: ['«La capital del Ecuador» aclara y se puede quitar.', '«Quito, la capital del Ecuador, está en la Sierra».'] }
        },
        {
          t: 'Comas entre dos ideas',
          para: 'Cuando la oración tiene dos partes, la coma muestra dónde está la bisagra.',
          palabras: [['Verbo omitido', 'el que no se repite porque ya se dijo.']],
          concreto: {
            t: 'Pon la coma: «Cuando termine la clase te llamo».',
            pasos: [
              p('Empieza con «cuando»: es la primera parte, no la principal.', '¿Cuál es la principal?', '«Te llamo». Eso es lo que promete.'),
              p('La coma va donde termina la primera: después de «clase».', '¿Y al revés?', '«Te llamo cuando termine la clase» no la necesita.')
            ],
            cierre: '«Cuando termine la clase, te llamo».'
          },
          metodo: {
            t: 'Busca los dos verbos y mira qué palabra une las partes.',
            pasos: [
              p('«Pero», «sino», «aunque» en medio: coma antes.', '¿Nunca después?', 'Después de «pero» no, salvo que ahí empiece una aclaración entre dos comas.'),
              p('«Si», «cuando», «aunque» al inicio: coma al terminar esa parte.', '¿Es obligatoria?', 'En oraciones largas, sí se recomienda. En las muy cortas se puede omitir.')
            ],
            conecta: '«Cuando…» iba primero. Por eso llevaba coma.'
          },
          ejemplo2: {
            cambia: 'la segunda parte no tiene verbo',
            t: 'Pon la coma: «Ana estudia Física; Luis Química».',
            pasos: [
              p('«Luis Química» no tiene verbo.', '¿Cuál falta?', '«Estudia», que ya se dijo.'),
              p('La coma ocupa su lugar: «Luis, Química».', '¿No es la coma prohibida?', 'No. La prohibida separa al sujeto de un verbo que está ahí. Aquí el verbo no está.')
            ],
            cierre: '«Ana estudia Física; Luis, Química».'
          },
          error: 'Poner la coma después de «pero»: «Es caro pero, dura».',
          fichas: ['coma-adversativa', 'coma-antepuesta', 'coma-verbo-omitido'],
          truco: 'La coma va antes de «pero», nunca pegada detrás.',
          ahora: { q: 'Pon las comas: «Aunque llovía salimos pero volvimos pronto».', sol: ['Tras la primera parte: «Aunque llovía,».', 'Antes de «pero»: «salimos, pero volvimos pronto».', '«Aunque llovía, salimos, pero volvimos pronto».'] }
        },
        {
          t: 'Punto y coma, dos puntos y comillas',
          para: 'Se usan menos y por eso se dudan más. Cada uno tiene una pregunta que lo decide.',
          palabras: [['Cita', 'las palabras exactas de otra persona.']],
          concreto: {
            t: '¿Llevan dos puntos? A) «Compré pan y leche». B) «Compré dos cosas pan y leche».',
            pasos: [
              p('A: lee «Compré». Está a medias.', '¿Entonces?', 'Lo que sigue completa al verbo. No se separa.'),
              p('B: lee «Compré dos cosas». Está completa y promete algo.', '¿Qué promete?', 'Decir cuáles. Los dos puntos cumplen la promesa.')
            ],
            cierre: 'A) no. B) «Compré dos cosas: pan y leche».'
          },
          metodo: {
            t: 'Lee solo lo que está antes del signo.',
            pasos: [
              p('Completo y promete: dos puntos. Completo y cerrado: punto o punto y coma.', '¿Cómo elijo entre los dos últimos?', 'Si las ideas están muy unidas, vale el punto y coma. En el examen, busca la opción que no rompa otra regla.'),
              p('Palabras exactas de alguien: dos puntos, comillas, mayúscula. El punto, al final de todo.', '¿Y con «que»?', '«Dijo que venía» no lleva comillas ni dos puntos.')
            ],
            conecta: '«Dos cosas» era la promesa.'
          },
          ejemplo2: {
            cambia: 'la lista ya tiene comas',
            t: 'Separa: «Vinieron Eva, de Loja, Iván, de Manta, y Sol, de Ibarra».',
            pasos: [
              p('Con tantas comas no se ve quién es quién.', '¿Cuántas personas hay?', 'Tres. Cada una trae su ciudad.'),
              p('Punto y coma entre persona y persona.', '¿Y las comas?', 'Se quedan dentro: «Eva, de Loja; Iván, de Manta; y Sol, de Ibarra».')
            ],
            cierre: '«Vinieron Eva, de Loja; Iván, de Manta; y Sol, de Ibarra».'
          },
          error: 'Escribir dos puntos después de cualquier verbo antes de una lista.',
          fichas: ['punto-y-coma', 'dos-puntos', 'comillas-y-punto'],
          truco: '¿Lo de antes está completo y promete algo? Dos puntos.',
          ahora: { q: 'Escribe bien: Mi mamá dijo ya vuelvo.', sol: ['Son sus palabras exactas: dos puntos, comillas y mayúscula.', 'Mi mamá dijo: «Ya vuelvo».'] }
        }
      ],
      ln34: [
        {
          t: 'El núcleo manda',
          para: 'Con esta idea resuelves la mayoría de las preguntas de concordancia.',
          palabras: [['Concordar', 'ir los dos en singular o los dos en plural.'], ['Núcleo', 'el nombre principal del sujeto.']],
          concreto: {
            t: '«La caja de manzanas (pesa / pesan) mucho».',
            pasos: [
              p('¿Qué pesa? La caja.', '¿Las manzanas no pesan también?', 'Sí, en la vida real. Pero la oración habla de la caja; «de manzanas» dice cuál.'),
              p('Tacha «de manzanas»: «La caja pesa mucho».', '¿Por qué tachar?', 'Quita el plural que confunde. El oído decide solo.')
            ],
            cierre: '«La caja de manzanas pesa mucho».'
          },
          metodo: {
            t: 'Verbo, ¿quién?, tacha lo que empieza con «de», «con», «para» o «que», y concuerda con lo que queda.',
            pasos: [
              p('Si el sujeto está después del verbo, igual manda.', '¿Un ejemplo?', '«Llegaron las cartas»: llegaron ellas.'),
              p('Si dos nombres se unen con «y», plural.', '¿Y con «junto con» o «además de»?', 'Al hablar se usa de las dos maneras. En el examen, mira si hay comas: entre comas es una aclaración y no cuenta.')
            ],
            conecta: 'Se tachó «de manzanas» y quedó «la caja».'
          },
          ejemplo2: {
            cambia: 'el núcleo ahora es plural',
            t: '«Las manzanas de la caja (pesa / pesan) mucho».',
            pasos: [
              p('¿Qué pesa? Las manzanas. Tacha «de la caja».', '¿Son las mismas palabras?', 'Sí, en otro orden. Y cambió quién manda.'),
              p('Plural: «pesan».', '¿Y «caja» no está más cerca?', 'La cercanía no cuenta.')
            ],
            cierre: '«Las manzanas de la caja pesan mucho».'
          },
          error: 'Concordar con el nombre que está pegado al verbo.',
          fichas: ['nucleo-manda', 'hallar-sujeto'],
          truco: 'Tacha con el dedo y lee.',
          ahora: { q: '«El precio de los pasajes (subió / subieron)».', sol: ['Tacha «de los pasajes»: queda «el precio».', '«El precio de los pasajes subió».'] }
        },
        {
          t: '«Hubo problemas» y «hace tres años»',
          para: 'Son dos errores muy comunes al hablar. En el examen aparecen casi siempre.',
          palabras: [['Impersonal', 'verbo sin sujeto: nadie hace la acción.']],
          concreto: {
            t: '¿«Hubo muchos problemas» o «hubieron muchos problemas»?',
            pasos: [
              p('Dilo en presente: «Hay muchos problemas».', '¿Para qué?', 'En presente nadie se equivoca. «Hay» es igual con uno que con cien.'),
              p('En pasado tampoco cambia: «hubo un problema», «hubo muchos problemas».', '¿No son muchos?', 'Sí, pero no hacen nada. Son lo que hay, no el sujeto.')
            ],
            cierre: '«Hubo muchos problemas».'
          },
          metodo: {
            t: 'Pasa a presente. Si dices «hay» o «hace», va en singular en todos los tiempos.',
            pasos: [
              p('Con dos verbos, los dos en singular: «puede haber retrasos».', '¿Por qué «puede» también?', '«Haber» le contagia que no tiene sujeto.'),
              p('Si «haber» ayuda a otro verbo, sí cambia: «ellos habían llegado».', '¿Cómo lo distingo?', 'En presente dirías «han llegado», no «hay». La prueba sirve.')
            ],
            conecta: '«Hay muchos problemas» dio «hubo muchos problemas».'
          },
          ejemplo2: {
            cambia: 'el verbo es «hacer»',
            t: '«(Hace / Hacen) tres años que no visitamos a mis abuelos».',
            pasos: [
              p('¿Los años hacen algo? No.', '¿Quién es el sujeto?', 'No hay. Solo se mide el tiempo.'),
              p('Singular: «Hace tres años».', '¿Y en pasado?', 'Igual: «Hacía tres años que no los visitábamos».')
            ],
            cierre: '«Hace tres años que no visitamos a mis abuelos».'
          },
          error: 'Corregir también «habían llegado». Ese está bien.',
          fichas: ['haber-de-existir', 'hacer-de-tiempo'],
          truco: 'Hay, hubo, habrá: una sola forma.',
          ahora: { q: 'Corrige: «Habían muchas personas y pueden haber más mañana».', sol: ['En presente: «hay muchas personas».', '«Había muchas personas y puede haber más mañana».'] }
        },
        {
          t: 'Tres formas que se corrigen con una prueba',
          para: '«Se vende casas», «mucho hambre» y «si tendría» se oyen a diario. Cada una tiene su prueba.',
          palabras: [['Condicional', 'la forma en -ría: iría, compraría.']],
          concreto: {
            t: '«Si (tendría / tuviera) tiempo, iría al cine».',
            pasos: [
              p('Junto a «si» va la forma en -ra: tuviera.', '¿Y la de -ría?', 'Va en la otra parte: «iría». Dice el resultado.'),
              p('Lee completa: «Si tuviera tiempo, iría al cine».', '¿Y si ya pasó?', '«Si hubiera tenido tiempo, habría ido al cine». El mismo reparto.')
            ],
            cierre: '«Si tuviera tiempo, iría al cine».'
          },
          metodo: {
            t: 'Tres pruebas: nada en -ría junto a «si»; busca la «a» después de «se»; di el nombre en plural.',
            pasos: [
              p('«Se»: sin «a», el verbo concuerda. Con «a» y persona, singular.', '¿Ejemplos?', '«Se venden casas». «Se busca a los culpables».'),
              p('«Agua», «hambre»: el plural es «las aguas», así que son femeninas.', '¿Qué cambia?', 'Todo va en femenino: «mucha hambre», «esta agua». Solo «el» y «un» pegados son la excepción.')
            ],
            conecta: '«Tendría» estaba junto a «si». Por eso caía.'
          },
          ejemplo2: {
            cambia: 'ahora es «se» con personas',
            t: '«(Se necesita / Se necesitan) dos cocineros».',
            pasos: [
              p('Después no hay «a»: «dos cocineros» es el sujeto.', '¿Cómo lo compruebo?', 'Dilo al revés: «dos cocineros son necesitados». Es plural.'),
              p('«Se necesitan dos cocineros».', '¿Y con «a»?', '«Se necesita a los dos cocineros en la cocina»: singular.')
            ],
            cierre: '«Se necesitan dos cocineros».'
          },
          error: 'Decir «este agua» porque se dice «el agua». «El» cambia solo por el sonido.',
          fichas: ['si-tuviera', 'se-venden', 'a-tonica'],
          truco: 'Después de «si», nada en -ría.',
          ahora: { q: 'Corrige: «Si tendría mucho hambre, compraría algo».', sol: ['Junto a «si»: «tuviera».', '«Hambre» es femenina: «mucha hambre».', '«Si tuviera mucha hambre, compraría algo».'] }
        },
        {
          t: 'Cuando las dos valen, y cuándo no hay error',
          para: 'La opción (E) «No hay error» existe porque a veces es la correcta. Hay que saber cuándo confiar.',
          palabras: [['Colectivo', 'nombre en singular que nombra a muchos: mayoría, grupo, equipo.']],
          concreto: {
            t: '«La mayoría de los estudiantes llegaron temprano». ¿Hay error?',
            pasos: [
              p('Después de «mayoría de» hay un plural: «los estudiantes».', '¿Qué permite eso?', 'Pensar en el grupo o en las personas. Valen «llegó» y «llegaron».'),
              p('No hay error.', '¿Y qué hago con mi duda?', 'Busca otra regla en el resto de la oración. Si ninguna falla, marca (E).')
            ],
            cierre: 'Las dos formas son correctas.'
          },
          metodo: {
            t: 'Marca un error solo si puedes decir la regla y la corrección.',
            pasos: [
              p('Sin plural después, va en singular: «La gente llegó».', '¿No son muchas personas?', 'Sí, pero la palabra es singular y no hay un «de los…» que permita elegir.'),
              p('Revisa también «le» y «les»: cuenta a cuántos.', '¿Por qué ese?', 'Es un error que casi nadie oye: «Le dije a mis padres».')
            ],
            conecta: '«La mayoría de los estudiantes» tenía ese «de los».'
          },
          ejemplo2: {
            cambia: 'aquí sí hay una sola correcta',
            t: '«(Le / Les) dije a mis padres la verdad».',
            pasos: [
              p('¿A quién? A mis padres: varios.', '¿Por qué suena bien «le»?', 'Porque se oye mucho. El oído no siempre conoce la regla.'),
              p('«Les dije a mis padres».', '¿Y a uno?', '«Le dije a mi padre».')
            ],
            cierre: '«Les dije a mis padres la verdad».'
          },
          error: 'Marcar algo «porque suena raro». Sin regla no hay error.',
          fichas: ['mayoria-de', 'le-o-les'],
          truco: '¿Puedes corregirlo y decir la regla? Entonces márcalo.',
          ahora: { q: '«La gente del barrio salieron a ayudar». ¿Hay error?', sol: ['«Gente» es singular y «del barrio» también.', 'Sí: «La gente del barrio salió a ayudar».'] }
        }
      ],
      ln35: [
        {
          t: '¿«Que» o «de que»? La prueba de «eso»',
          para: 'Una prueba de un segundo resuelve una duda que muchos adultos siguen teniendo.',
          palabras: [['Dequeísmo', 'poner un «de» que sobra: «pienso de que».'], ['Queísmo', 'quitar un «de» que hace falta: «me di cuenta que».']],
          concreto: {
            t: '«Me di cuenta (que / de que) perdí el bus».',
            pasos: [
              p('Cambia lo que sigue por «eso»: «me di cuenta de eso».', '¿Y si digo «me di cuenta eso»?', 'Nadie habla así. El oído rechaza la que está mal.'),
              p('Dijiste «de eso»: va «de que».', '¿Siempre funciona?', 'Sí, mientras «eso» reemplace a todo lo que sigue.')
            ],
            cierre: '«Me di cuenta de que perdí el bus».'
          },
          metodo: {
            t: 'Cambia por «eso». «De eso» pide «de que». «Eso» pide «que».',
            pasos: [
              p('«Pienso eso», entonces «pienso que».', '¿Y «es posible»?', '«Es posible eso»: «es posible que». Sin «de».'),
              p('Sirve igual con otras palabras: «confío en eso», «confío en que».', '¿Por qué?', 'El verbo pide la misma palabrita con «eso» y con «que».')
            ],
            conecta: '«Me di cuenta de eso» dio «de que».'
          },
          ejemplo2: {
            cambia: 'el verbo no pide «de»',
            t: '«Pienso (que / de que) perdí el bus».',
            pasos: [
              p('«Pienso eso». No dices «pienso de eso».', '¿Y «pienso en eso»?', 'Significa otra cosa: darle vueltas a algo. Aquí es una opinión.'),
              p('Va «que».', '¿Qué error sería el otro?', 'Dequeísmo: un «de» que sobra.')
            ],
            cierre: '«Pienso que perdí el bus».'
          },
          error: 'Creer que «de que» siempre está mal. «Me alegro que vengas» también es un error: me alegro de eso.',
          fichas: ['prueba-de-eso'],
          truco: 'Una sola palabra: ESO.',
          ahora: { q: '«Estoy seguro (que / de que) aprobaré».', sol: ['«Estoy seguro de eso».', '«Estoy seguro de que aprobaré».'] }
        },
        {
          t: 'Paralelismo: misma forma en la lista',
          para: 'La PAA pide la mejor versión de una oración. En las listas, el paralelismo suele decidir.',
          palabras: [['Paralelismo', 'que las partes de una lista tengan la misma forma.']],
          concreto: {
            t: '«Me gusta nadar, correr y el baile». ¿Qué falla?',
            pasos: [
              p('Uno debajo de otro: nadar / correr / el baile.', '¿Por qué así?', 'En columna, el distinto salta a la vista.'),
              p('Dos verbos y un nombre. Iguala: «bailar».', '¿Puedo cambiar los otros?', 'También: «la natación, la carrera y el baile». Pero es más corto cambiar uno.')
            ],
            cierre: '«Me gusta nadar, correr y bailar».'
          },
          metodo: {
            t: 'Pon la lista en columna y mira la primera palabra de cada elemento.',
            pasos: [
              p('Todas deben ser del mismo tipo.', '¿También en parejas?', 'Sí: «no solo canta, sino que también baila».'),
              p('Lee cada elemento pegado a lo que está antes de la lista.', '¿Qué descubro?', 'Si con uno suena imposible, ese rompe la lista.')
            ],
            conecta: '«Me gusta… el baile» se entiende, pero la lista era de verbos.'
          },
          ejemplo2: {
            cambia: 'dos cosas y una acción',
            t: '«Deben traer su cédula, una foto y llenar el formulario».',
            pasos: [
              p('Pega cada uno a «traer»: traer su cédula, traer una foto, traer llenar…', '¿Cuál falla?', '«Traer llenar» no existe. Llenar es otra acción.'),
              p('Separa las dos acciones: «traer su cédula y una foto, y llenar el formulario».', '¿Por qué dos «y»?', 'Una une las cosas que se traen. La otra une las dos acciones.')
            ],
            cierre: '«Deben traer su cédula y una foto, y llenar el formulario».'
          },
          error: 'Revisar solo los dos primeros. El distinto suele ir al final.',
          fichas: ['paralelismo', 'clase-de-palabra'],
          truco: 'En columna.',
          ahora: { q: 'Corrige: «El curso enseña a leer mejor, a resumir y la escritura».', sol: ['En columna: a leer / a resumir / la escritura.', '«…a leer mejor, a resumir y a escribir».'] }
        },
        {
          t: 'Cada cosa en su lugar y dicha una sola vez',
          para: 'Aquí la oración es correcta por partes, pero dice algo que no querías o sobra algo.',
          palabras: [['Gerundio', 'la forma en -ando o -iendo: corriendo, cantando.'], ['Redundancia', 'repetir lo mismo con otra palabra.']],
          concreto: {
            t: '«Vendo cama para niño de madera».',
            pasos: [
              p('¿Qué es de madera? La cama.', '¿Y qué dice la oración?', 'Que el niño. «De madera» quedó pegado a «niño».'),
              p('Muévelo: «cama de madera para niño».', '¿Alcanza con moverlo?', 'Sí. No hay que agregar ni quitar nada.')
            ],
            cierre: '«Vendo cama de madera para niño».'
          },
          metodo: {
            t: 'Tres preguntas: ¿está junto a lo suyo?, ¿se dijo dos veces?, ¿el gerundio dice cómo?',
            pasos: [
              p('Quita la palabra dudosa. Si no se pierde nada, sobraba.', '¿Un ejemplo?', '«Subir arriba»: subir ya dice hacia dónde.'),
              p('Gerundio: si dice cómo o mientras, bien. Si cuenta lo que vino después, cámbialo por «y» más un verbo.', '¿Y si describe un objeto?', 'Usa «que»: «una caja que contiene libros».')
            ],
            conecta: 'En la cama, la primera pregunta encontró el problema.'
          },
          ejemplo2: {
            cambia: 'el problema es el gerundio',
            t: '«Llegó a Loja el lunes, visitando a su abuela el viernes».',
            pasos: [
              p('¿Visitó mientras llegaba? No: cuatro días después.', '¿Cuál es la regla?', 'El gerundio es para lo que ocurre a la vez o dice cómo.'),
              p('«Llegó a Loja el lunes y visitó a su abuela el viernes».', '¿Y «salió corriendo»?', 'Está bien: dice cómo salió.')
            ],
            cierre: '«…y visitó a su abuela el viernes».'
          },
          error: 'Pensar que todo gerundio está mal. «Aprendió escuchando» es correcto.',
          fichas: ['modificador-cerca', 'redundancia', 'gerundio'],
          truco: '¿Cómo? Bien. ¿Y después? Mal.',
          ahora: { q: 'Mejora: «Volvió a repetir otra vez la misma pregunta».', sol: ['«Repetir» ya dice «otra vez» y «volver a».', '«Repitió la pregunta».'] }
        },
        {
          t: 'De tres oraciones, una',
          para: 'Es la práctica que más mejora tu forma de escribir. La PAA la pregunta como «mejor manera de escribir».',
          palabras: [['Idea principal de la oración', 'la que quieres que el lector recuerde.']],
          concreto: {
            t: 'Une: «El volcán es alto. El volcán está activo. Mucha gente lo sube».',
            pasos: [
              p('Se repite «el volcán»: se nombra una sola vez.', '¿Qué más se une?', '«Es alto y está activo»: dos datos del mismo volcán.'),
              p('La idea que sorprende es que mucha gente lo sube.', '¿Por qué sorprende?', 'Porque alto y activo suena peligroso. Esa es la relación: lo contrario de lo esperado.'),
              p('«Aunque el volcán es alto y está activo, mucha gente lo sube».', '¿Y si uso «y» en todo?', 'Se entiende, pero el lector no sabe qué importa ni cómo se une.')
            ],
            cierre: 'Una oración, con una idea que manda.'
          },
          metodo: {
            t: 'Lo repetido, una vez. La idea importante, sola. Las otras, con «que», «porque», «aunque» o «cuando».',
            pasos: [
              p('Pregunta qué relación hay antes de elegir la palabra.', '¿Por qué antes?', 'Es la misma regla de los conectores: primero la relación.'),
              p('Lee en voz alta.', '¿Qué busco?', 'Si te quedas sin aire, son dos oraciones. Unir no es alargar sin fin.')
            ],
            conecta: 'Alto y activo se oponían a «mucha gente lo sube». Por eso, «aunque».'
          },
          ejemplo2: {
            cambia: 'la relación es de causa',
            t: 'Une: «Ana perdió el bus. Ana llegó tarde. Ana tenía examen».',
            pasos: [
              p('Se repite «Ana». Lo importante: llegó tarde al examen.', '¿Cómo entra «tenía examen»?', 'Se vuelve el lugar: «al examen». Una oración entera se convirtió en dos palabras.'),
              p('«Ana llegó tarde al examen porque perdió el bus».', '¿Se perdió algo?', 'Nada. Y se lee de una vez.')
            ],
            cierre: '«Ana llegó tarde al examen porque perdió el bus».'
          },
          error: 'Unir todo con «y», o hacer una oración de cuatro líneas.',
          fichas: ['combinar-oraciones', 'conectores-por-relacion'],
          truco: '¿Qué idea manda? Las demás la acompañan.',
          ahora: { q: 'Une: «La biblioteca es pequeña. La biblioteca tiene buenos libros. Yo voy cada sábado».', sol: ['Lo repetido: la biblioteca. Pequeña se opone a buenos libros.', '«Aunque la biblioteca es pequeña, tiene buenos libros y voy cada sábado».'] }
        }
      ]
    },

    // ---------- Explicaciones ----------
    expl: {
      'ln33-1': { piden: 'La razón de esa coma.', f: 'coma-inciso', metodo: 'Pregunta qué hace la parte que separa: ¿llama a alguien, aclara, une ideas o enumera?', truco: 'Nunca hay una coma correcta que «separa el sujeto de su verbo».',
        pasos: [
          p('Mira qué hay a cada lado de la marca.', '¿Qué busco?', 'Un nombre a quien se le habla, una aclaración, un conector, una lista o dos partes de la oración.'),
          p('Haz la prueba: tapa esa parte y lee el resto.', '¿Qué me dice?', 'Si la oración sigue completa y habla de lo mismo, era una aclaración, un conector o un nombre a quien se llama.')
        ] },
      'ln33-2': { piden: 'La única oración con todas las comas y mayúsculas en su sitio.', f: 'coma-inciso', metodo: 'Compara las opciones: casi siempre difieren solo en una coma. Decide esa coma con una regla.', truco: 'Dos comas o ninguna.',
        pasos: [
          p('Busca en qué lugar cambian las opciones.', '¿Por qué no leerlas enteras?', 'Dicen lo mismo. La pregunta está en los signos que cambian.'),
          p('Encuentra el sujeto y el verbo. Descarta las que tienen una sola coma entre los dos.', '¿Y si hay dos comas?', 'Tapa lo de en medio. Si el resto se entiende, están bien.'),
          p('Revisa que no haya coma entre el verbo y lo que sigue.', '¿Ahí tampoco va?', 'El verbo tampoco se separa de lo que lo completa.')
        ] },
      'ln33-3': partes('dos-puntos', 'Mira cada signo, y también dónde debería haber uno.', ['¿Dónde faltan más?', 'Tras un conector al inicio, junto al nombre de quien escucha y antes de una lista anunciada.'], 'Busca el sujeto y el verbo: entre los dos no va una sola coma.', ['¿Y si todo está bien?', 'Marca (E). No inventes un error.']),
      'ln33-4': partes('coma-conector', 'Mira cada signo, y también dónde debería haber uno.', ['¿Dónde faltan más?', 'Tras un conector al inicio, junto al nombre de quien escucha y antes de una lista anunciada.'], 'Busca el sujeto y el verbo: entre los dos no va una sola coma.', ['¿Y si todo está bien?', 'Marca (E). No inventes un error.']),
      'ln34-1': { piden: 'El nombre principal del sujeto.', f: 'nucleo-manda', metodo: 'Busca el verbo, pregunta quién y tacha lo que empieza con «de», «con» o «que».', truco: 'El núcleo nunca va justo después de «de».',
        pasos: [
          p('Encuentra el verbo y pregunta quién o qué.', '¿Qué obtengo?', 'El sujeto completo, que puede ser largo.'),
          p('Tacha las partes que empiezan con «de», «con», «para» o «que».', '¿Por qué esas?', 'Solo describen. El nombre que queda es el que concuerda con el verbo.')
        ] },
      'ln34-2': { piden: 'La forma que concuerda con el resto.', f: 'nucleo-manda', metodo: 'Mira qué palabra decide la forma: el sujeto, «si», «se», «haber» o «hacer».', truco: 'Hay, hubo, habrá: una sola forma. Y después de «si», nada en -ría.',
        pasos: [
          p('Mira qué cambia entre las opciones: ¿singular y plural, o el tiempo?', '¿Para qué?', 'Te dice qué regla se pregunta.'),
          p('Si cambia el número, busca el núcleo y tacha lo demás.', '¿Y con «haber» o «hacer»?', 'Pasa a presente. Si dices «hay» o «hace», va en singular.'),
          p('Si cambia el tiempo, busca «si»: junto a él va -ra; en la otra parte, -ría.', '¿Y si no hay «si»?', 'Mira las palabras de tiempo: ayer, mañana, cuando.')
        ] },
      'ln34-3': partes('haber-de-existir', 'En cada parte con verbo, pregunta quién lo hace y tacha lo que describe.', ['¿Y si nadie lo hace?', 'Es «haber» de existir o «hacer» de tiempo: va en singular.'], 'Revisa también «si» con -ría, «se» con plural, y «le» o «les».', ['¿Y si todo está bien?', 'Marca (E). «La mayoría de los estudiantes llegaron», por ejemplo, es correcta.']),
      'ln34-4': partes('nucleo-manda', 'En cada parte con verbo, pregunta quién lo hace y tacha lo que describe.', ['¿Y si nadie lo hace?', 'Es «haber» de existir o «hacer» de tiempo: va en singular.'], 'Revisa también «si» con -ría, «se» con plural, y «le» o «les».', ['¿Y si todo está bien?', 'Marca (E). «La mayoría de los estudiantes llegaron», por ejemplo, es correcta.']),
      'ln35-1': { piden: 'El nombre del problema de la parte subrayada.', f: 'prueba-de-eso', metodo: 'Corrige la oración primero. Lo que cambiaste te dice el nombre.', truco: 'Si sobra «de», dequeísmo. Si falta «de», queísmo.',
        pasos: [
          p('Di la oración como la dirías bien.', '¿Y si no la sé corregir?', 'Haz las pruebas: «eso», la lista en columna, a qué está pegada la descripción, qué se repite.'),
          p('Mira qué cambiaste: ¿un «de», una forma, un lugar, una palabra que sobraba?', '¿Por qué así?', 'Cada nombre es el de una corrección. Con la corrección hecha, eliges sin memorizar.')
        ] },
      'ln35-2': { piden: 'La mejor versión de la parte subrayada; la (A) la deja igual.', f: 'prueba-de-eso', metodo: 'Busca un error con regla. Si no lo hay, la (A) puede ser la mejor.', truco: 'La más larga no es la mejor.',
        pasos: [
          p('Haz las pruebas: «eso», lista en columna, descripción junto a lo suyo, nada repetido.', '¿Las cuatro?', 'Mira qué cambia entre las opciones y haz solo la que corresponde.'),
          p('Descarta toda opción que arregle una cosa y rompa otra.', '¿Eso pasa?', 'Mucho. Por eso hay que leer la oración completa con cada opción.'),
          p('Comprueba que siga diciendo lo mismo.', '¿Y si suena mejor?', 'Una versión bonita que cambia el sentido no es una mejora.')
        ] },
      'ln35-3': { piden: 'La mejor versión de la parte subrayada; la (A) la deja igual.', f: 'paralelismo', metodo: 'Busca un error con regla. Si no lo hay, la (A) puede ser la mejor.', truco: 'Lee la oración completa con cada opción.',
        pasos: [
          p('Mira qué cambia entre las opciones y haz la prueba que toca.', '¿Cuáles son?', 'Lista en columna, «eso», descripción junto a lo suyo, nada repetido y gerundio que diga cómo.'),
          p('Descarta toda opción que arregle una cosa y rompa otra.', '¿Cómo la descubro?', 'Leyendo la oración entera, no solo el pedazo.'),
          p('Entre dos correctas, elige la más clara y corta que diga lo mismo.', '¿Y si pierde un dato?', 'Entonces no es la mejor: cambió el contenido.')
        ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
