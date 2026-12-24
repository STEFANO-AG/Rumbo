/* Rumbo · Lenguaje, Nivel 0 (ln01–ln05): lecciones, fichas y explicaciones paso a paso. Formato: guia.js y
 * GUIA-EXPLICACIONES.md. Va después de guia.js. Las preguntas ya traen su solución escrita (data-len-n0.js):
 * aquí va el método, que es igual para todas las preguntas de una plantilla. */
(function (W) {
  'use strict';
  const G = W.RUMBO_GUIA;
  if (!G) { console.error('Rumbo: len-guia-n0.js necesita guia.js antes en index.html.'); return; }
  const p = (t, q, r) => ({ t, por: [q, r] });

  G.add('len', {
    // ---------- Fichas ----------
    fichas: {
      'leer-por-grupos': {
        t: 'Leer por grupos de palabras', tema: 'ln01', exam: 'AMBOS',
        que: 'Es leer en bloques que se entienden solos, y no palabra por palabra.',
        cuando: 'Lees lento, o llegas al final y no sabes qué leíste.',
        como: ['Separa la oración en grupos que se entiendan solos.', 'Haz una pausa corta en las comas y una más larga en los puntos.', 'Al llegar a un punto, di la idea con tus palabras.', 'Si no puedes decirla, vuelve una oración atrás.'],
        porque: 'La memoria guarda pocas piezas a la vez. Un grupo es una sola pieza; cuatro palabras sueltas son cuatro.',
        ejemplo: '«Desde el lunes / la línea 12 / saldrá a las seis.» Son tres grupos en lugar de diez palabras.',
        error: 'Seguir leyendo aunque ya te perdiste. Lo que sigue tampoco se entenderá.',
        truco: 'Punto: paro y digo la idea.',
        rel: ['pregunta-literal', 'nota-al-margen']
      },
      'pregunta-literal': {
        t: 'Pregunta literal', tema: 'ln01', exam: 'AMBOS',
        que: 'Es la pregunta cuya respuesta está escrita en el texto. No hay que adivinar nada.',
        cuando: 'Dice «según el texto», «qué dice», «cuándo», «quién», «cuántos» o «dónde».',
        como: ['Marca la palabra clave de la pregunta.', 'Búscala en el texto, o busca otra que signifique lo mismo.', 'Lee la oración entera, no solo la palabra.', 'Elige la opción que dice lo mismo que esa oración.'],
        porque: 'Quien hace la pregunta tiene que poder probar la respuesta. La prueba es una línea del texto.',
        ejemplo: 'Texto: «Los domingos no habrá servicio». Pregunta: ¿qué día no pasa el bus? Respuesta: el domingo.',
        error: 'Elegir una opción porque repite palabras del texto. Puede repetirlas y decir otra cosa.',
        truco: 'Si es literal, lo señalo con el dedo.',
        rel: ['localizar-dato', 'orden-de-hechos', 'leer-por-grupos']
      },
      'partir-palabra': {
        t: 'Partir una palabra desconocida', tema: 'ln02', exam: 'AMBOS',
        que: 'Una palabra larga suele tener tres partes: prefijo (delante), raíz (en medio) y sufijo (al final).',
        cuando: 'No conoces una palabra, pero reconoces un pedazo de ella.',
        como: ['Separa el principio y el final.', 'Busca la raíz en una palabra que ya conozcas.', 'Junta los significados.', 'Ponlo en la oración y mira si tiene sentido.'],
        porque: 'Las partes se repiten en cientos de palabras. Si aprendes una, entiendes muchas.',
        ejemplo: '«Impermeable»: im- (no) + permeable (que deja pasar). Es «que no deja pasar el agua».',
        error: 'Cortar donde no hay prefijo. «Importante» no quiere decir «no portante».',
        rel: ['prefijos-frecuentes', 'sufijos-frecuentes', 'familia-de-palabras']
      },
      'prefijos-frecuentes': {
        t: 'Prefijos frecuentes', tema: 'ln02', exam: 'AMBOS',
        que: 'Un prefijo va delante de la raíz y cambia su significado.',
        cuando: 'La palabra empieza con una de estas partes y el resto te suena.',
        como: ['Tapa el prefijo: ¿lo que queda tiene sentido?', 'Suma el significado del prefijo.', 'Comprueba en la oración.'],
        tabla: { cab: ['Prefijo', 'Significa', 'Ejemplo'], filas: [['in-, im-, i-', 'no', 'inútil, imposible, ilegal'], ['des-', 'lo contrario', 'desconectar'], ['re-', 'otra vez', 'releer'], ['pre-', 'antes', 'prehistoria'], ['sub-', 'debajo', 'subterráneo'], ['sobre-', 'encima o en exceso', 'sobrecarga'], ['anti-', 'contra', 'antivirus'], ['inter-', 'entre', 'internacional'], ['multi-', 'muchos', 'multicolor'], ['auto-', 'uno mismo', 'autoevaluación'], ['ex-', 'que fue y ya no es', 'exalumno']] },
        porque: 'Casi todos vienen del latín o del griego. Conservan su significado de una palabra a otra.',
        ejemplo: '«Prever» es ver antes. «Submarino» es debajo del mar.',
        error: 'Creer que in- siempre significa «no». «Inflamable» es lo que arde con facilidad.',
        rel: ['partir-palabra', 'sufijos-frecuentes']
      },
      'sufijos-frecuentes': {
        t: 'Sufijos frecuentes', tema: 'ln02', exam: 'AMBOS',
        que: 'Un sufijo va al final de la raíz. Suele decir también qué clase de palabra es.',
        cuando: 'Reconoces la raíz y el final de la palabra se repite en otras.',
        como: ['Separa el final.', 'Busca otras palabras con ese final.', 'Mira qué tienen en común.'],
        tabla: { cab: ['Sufijo', 'Aporta', 'Ejemplo'], filas: [['-ción, -miento', 'acción o efecto', 'votación, movimiento'], ['-dad, -ez', 'cualidad', 'honestidad, rapidez'], ['-ble', 'que se puede', 'lavable'], ['-oso', 'que tiene mucho', 'montañoso'], ['-dor', 'quien hace la acción', 'nadador'], ['-ero', 'oficio', 'panadero'], ['-ería', 'lugar donde se vende o se hace', 'zapatería'], ['-mente', 'de qué manera', 'lentamente'], ['-ito', 'tamaño pequeño o cariño', 'casita']] },
        porque: 'Con los sufijos se forman palabras nuevas a partir de una conocida.',
        ejemplo: '«Comestible» es lo que se puede comer. «Visible», lo que se puede ver.',
        error: 'Mirar solo el final. «Cable» no significa «que se puede»: ahí no hay raíz separada.',
        rel: ['partir-palabra', 'clase-de-palabra']
      },
      'familia-de-palabras': {
        t: 'Familia de palabras', tema: 'ln02', exam: 'AMBOS',
        que: 'Son las palabras que comparten la raíz y también el significado.',
        cuando: 'Preguntan qué palabra pertenece a una familia, o cuál no.',
        como: ['Di en voz baja qué significa cada palabra.', 'Pregunta si ese significado tiene que ver con la palabra base.', 'La que no tiene que ver queda fuera.'],
        porque: 'Compartir letras puede ser casualidad. Compartir letras y significado, casi nunca.',
        ejemplo: '«Pan, panadero, empanada» son familia. «Pantalón» empieza igual y no tiene pan.',
        error: 'Decidir por las primeras letras.',
        truco: 'Familia es sangre, no parecido: misma raíz y mismo significado.',
        rel: ['partir-palabra', 'palabras-parecidas']
      },
      'verbo-conjugado': {
        t: 'Encontrar el verbo conjugado', tema: 'ln03', exam: 'AMBOS',
        que: 'Es la palabra que dice qué pasa y, a la vez, quién y cuándo. «Corrí» ya dice yo y ayer.',
        cuando: 'Siempre es lo primero: antes del sujeto, de la concordancia y de las comas.',
        como: ['Lee la oración como si fuera ayer.', 'Léela como si fuera mañana.', 'La palabra que cambió es el verbo conjugado.'],
        tabla: { cab: ['', 'Termina en', '¿Es conjugado?'], filas: [['correr', '-ar, -er, -ir', 'no (infinitivo)'], ['corriendo', '-ando, -iendo', 'no (gerundio)'], ['corrido', '-ado, -ido', 'no (participio)'], ['corre, corrió, correrá', 'cambia', 'sí']] },
        porque: 'Solo el verbo conjugado lleva el tiempo dentro.',
        ejemplo: '«Mi abuela prepara colada.» Ayer: «preparó». Mañana: «preparará». El verbo es «prepara».',
        error: 'Tomar «correr», «corriendo» o «corrido» como verbo conjugado. Solos no dicen quién ni cuándo.',
        truco: 'Ayer, hoy, mañana: la que baila es el verbo.',
        rel: ['hallar-sujeto', 'oracion-sin-sujeto']
      },
      'hallar-sujeto': {
        t: 'Encontrar el sujeto', tema: 'ln03', exam: 'AMBOS',
        que: 'El sujeto es la parte de la oración que cambia junto con el verbo.',
        cuando: 'Piden el sujeto, revisas la concordancia o dudas de una coma.',
        como: ['Encuentra el verbo conjugado.', 'Pásalo de singular a plural, o al revés.', 'Lo que también tiene que cambiar es el sujeto.', 'Toma el grupo completo, no solo una palabra.'],
        porque: 'En español, el verbo y el sujeto tienen el mismo número: los dos en singular o los dos en plural.',
        ejemplo: '«Me gustan las empanadas» pasa a «Me gusta la empanada». El sujeto es «las empanadas».',
        error: 'Elegir la primera palabra, o la persona. En «A Pedro le duele la cabeza», el sujeto es «la cabeza».',
        truco: 'El sujeto y el verbo cambian juntos.',
        rel: ['verbo-conjugado', 'sujeto-tacito', 'nucleo-manda', 'coma-prohibida']
      },
      'sujeto-tacito': {
        t: 'El sujeto que no está escrito', tema: 'ln03', exam: 'AMBOS',
        que: 'Se llama sujeto tácito. No aparece, pero la terminación del verbo dice cuál es.',
        cuando: 'Buscas el sujeto y ninguna palabra escrita cambia con el verbo.',
        como: ['Mira cómo termina el verbo.', 'Pregunta qué persona usa esa forma.', 'Pon esa persona delante y lee.'],
        porque: 'El verbo en español ya lleva la persona dentro. Por eso se puede callar el «yo» o el «nosotros».',
        ejemplo: '«Llegamos tarde»: nosotros llegamos. «Escribiste un cuento»: tú escribiste.',
        error: 'Decir que la oración no tiene sujeto. Sí tiene; solo no está escrito.',
        rel: ['hallar-sujeto', 'oracion-sin-sujeto']
      },
      'oracion-sin-sujeto': {
        t: 'Oraciones sin sujeto', tema: 'ln03', exam: 'AMBOS',
        que: 'Hay pocas oraciones en las que nadie hace la acción. Su verbo va siempre en singular.',
        cuando: 'El verbo habla del clima, de que algo existe (haber) o del tiempo que pasó (hacer).',
        como: ['Pregunta quién hace la acción.', 'Si la respuesta es «nadie», revisa la tabla.', 'Escribe el verbo en singular.'],
        tabla: { cab: ['Caso', 'Correcto', 'Incorrecto'], filas: [['clima', 'Llueve.', '—'], ['haber: existir', 'Hubo tres exámenes.', 'Hubieron tres exámenes.'], ['hacer: tiempo', 'Hace dos años.', 'Hacen dos años.']] },
        porque: 'Sin sujeto, el verbo no tiene con quién ir en plural.',
        ejemplo: '«Hay clases», «Había muchas personas», «Hace frío».',
        error: 'Decir «habían muchas personas». Las personas no son el sujeto.',
        rel: ['haber-de-existir', 'hacer-de-tiempo', 'hallar-sujeto']
      },
      'clase-de-palabra': {
        t: 'Clases de palabras', tema: 'ln04', exam: 'AMBOS',
        que: 'La clase dice qué trabajo hace la palabra en esa oración.',
        cuando: 'Preguntan si una palabra es sustantivo, adjetivo, adverbio, preposición…',
        como: ['Lee la oración completa.', 'Pregunta: ¿qué hace aquí esta palabra?', 'Busca ese trabajo en la tabla.'],
        tabla: { cab: ['Clase', 'Qué hace', 'Ejemplo'], filas: [['Sustantivo', 'nombra', 'mesa, alegría, Quito'], ['Adjetivo', 'dice cómo es algo', 'dulce, alto'], ['Verbo', 'acción o estado; se conjuga', 'corre, está'], ['Adverbio', 'dice cómo, cuándo, dónde o cuánto', 'temprano, cerca, muy'], ['Pronombre', 'reemplaza a un nombre', 'ella, nosotros, me'], ['Artículo', 'presenta a un nombre', 'el, la, un, una'], ['Preposición', 'une y abre un complemento', 'a, de, en, con, para'], ['Conjunción', 'une palabras u oraciones', 'y, o, pero, porque']] },
        porque: 'La misma palabra puede hacer trabajos distintos. Por eso no sirve mirarla suelta.',
        ejemplo: '«Piso bajo» (adjetivo), «habla bajo» (adverbio), «bajo la mesa» (preposición), «yo bajo» (verbo).',
        error: 'Memorizar listas. «Rápido» es adjetivo en «auto rápido» y adverbio en «corre rápido».',
        truco: 'No preguntes qué es. Pregunta qué hace aquí.',
        rel: ['adjetivo-o-adverbio', 'tilde-diacritica']
      },
      'adjetivo-o-adverbio': {
        t: '¿Adjetivo o adverbio? La prueba del plural', tema: 'ln04', exam: 'AMBOS',
        que: 'El adjetivo cambia con el plural. El adverbio nunca cambia.',
        cuando: 'Dudas con «medio», «rápido», «mucho», «bastante» o «claro».',
        como: ['Pon la oración en plural.', '¿La palabra cambió? Es adjetivo.', '¿Quedó igual? Es adverbio.'],
        porque: 'El adjetivo acompaña a un nombre y lo imita. El adverbio acompaña a un verbo o a un adjetivo, y no imita a nadie.',
        ejemplo: '«Está medio cansada», «están medio cansadas»: «medio» no cambió. Es adverbio.',
        error: 'Decir «está media cansada». Lo correcto es «medio cansada».',
        rel: ['clase-de-palabra']
      },
      'tilde-diacritica': {
        t: 'Palabras que cambian con la tilde', tema: 'ln04', exam: 'AMBOS',
        que: 'Son pares que suenan igual. La tilde avisa cuál es cuál.',
        cuando: 'Escribes o corriges el, tu, mi, si, mas, te, se, que.',
        como: ['Cambia la palabra por otra que signifique lo mismo.', 'Mira en la tabla cuál lleva tilde.'],
        tabla: { cab: ['Sin tilde', 'Con tilde'], filas: [['el libro (artículo)', 'él llegó (persona)'], ['tu casa (de ti)', 'tú sabes (persona)'], ['mi casa (de mí)', 'para mí (persona)'], ['si llueve (condición)', 'sí quiero (afirmar)'], ['mas (pero)', 'más (cantidad)'], ['te llamo', 'el té (bebida)'], ['se fue', 'yo sé (saber)'], ['creo que viene', '¿qué quieres?']] },
        porque: 'Sin la tilde, el lector no sabría cuál de las dos es.',
        ejemplo: '«Él dijo que el libro era suyo.» El primero es una persona; el segundo acompaña a «libro».',
        error: 'Escribir «el dijo» sin tilde, o «tí» y «fué» con ella. «Ti» y «fue» nunca llevan.',
        rel: ['clase-de-palabra']
      },
      'punto-cierra-idea': {
        t: 'El punto cierra una idea', tema: 'ln05', exam: 'AMBOS',
        que: 'El punto separa ideas completas. Después va mayúscula.',
        cuando: 'Lo que escribiste ya se entiende solo.',
        como: ['Lee la oración como si fuera la única.', '¿Se entiende? Pon punto.', 'Empieza la siguiente con mayúscula.'],
        porque: 'El lector guarda una idea a la vez. El punto le avisa que ya puede guardarla.',
        ejemplo: '«Terminé la tarea. Ahora voy a descansar.»',
        error: 'Unir dos ideas completas solo con una coma: «Terminé la tarea, ahora voy a descansar».',
        rel: ['punto-y-coma', 'coma-de-lista', 'mayusculas-minusculas']
      },
      'coma-de-lista': {
        t: 'La coma de lista', tema: 'ln05', exam: 'AMBOS',
        que: 'Separa los elementos de una lista. El último va con «y», «o» o «ni», sin coma.',
        cuando: 'Nombras tres cosas o más, una detrás de otra.',
        como: ['Pon coma entre los elementos.', 'Antes de la «y» final, nada.', 'Entre el verbo y la lista, nada.'],
        porque: 'La «y» ya une el último elemento. La coma repetiría ese trabajo.',
        ejemplo: '«Compré pan, leche, huevos y frutas.»',
        error: '«Compré, pan, leche, y huevos.» Sobran la primera coma y la última.',
        truco: 'O coma, o «y». Las dos no.',
        rel: ['coma-prohibida', 'dos-puntos', 'punto-cierra-idea']
      },
      'signos-dobles': {
        t: 'Signos que se abren y se cierran', tema: 'ln05', exam: 'AMBOS',
        que: 'En español, estos signos van en pareja: ¿?, ¡!, « », ( ).',
        cuando: 'Escribes una pregunta, una exclamación, una cita o una aclaración.',
        como: ['Al llegar al signo que cierra, busca el que abre.', 'Mira que estén en el orden correcto.', 'Después de ? o ! no se escribe punto.'],
        porque: 'El signo que abre avisa desde el principio cómo hay que leer la oración.',
        ejemplo: '«¿Vienes?», «¡Qué alegría!»',
        error: 'Escribir «Vienes?» como en el chat o como en inglés.',
        rel: ['punto-cierra-idea', 'comillas-y-punto']
      },
      'mayusculas-minusculas': {
        t: 'Mayúsculas y minúsculas', tema: 'ln05', exam: 'AMBOS',
        que: 'La mayúscula marca un inicio o un nombre propio. No sirve para dar importancia.',
        cuando: 'Revisas el inicio de una oración, una fecha o un nombre.',
        como: ['¿Es la primera palabra o va después de punto? Mayúscula.', '¿Es el nombre de una persona, un lugar o una institución? Mayúscula.', '¿Es un día, un mes o un gentilicio? Minúscula.'],
        tabla: { cab: ['Con mayúscula', 'Con minúscula'], filas: [['Quito, Ana', 'ciudad, prima'], ['Universidad Nacional de Loja', 'una universidad de Loja'], ['Ecuador', 'ecuatoriano'], ['—', 'lunes, marzo']] },
        porque: 'En inglés, los días y los meses sí llevan mayúscula. De ahí viene la confusión.',
        ejemplo: '«El examen será el lunes 3 de marzo.»',
        error: '«Lunes 3 de Marzo», «los Ecuatorianos».',
        rel: ['punto-cierra-idea']
      }
    },

    // ---------- Lecciones ----------
    lecciones: {
      ln01: [
        {
          t: 'Leer por grupos, no palabra por palabra',
          para: 'Todas las preguntas de lectura empiezan igual: hay que entender lo leído. Aquí aprendes a leer sin perderte.',
          palabras: [['Grupo de palabras', 'un pedazo de oración que se entiende solo. Por ejemplo: «desde el lunes».'], ['Fluidez', 'leer a buen ritmo y entendiendo.']],
          concreto: {
            t: 'Lee esta oración: «La biblioteca del barrio abre de lunes a viernes, de nueve de la mañana a seis de la tarde».',
            pasos: [
              p('Sepárala: «La biblioteca del barrio / abre / de lunes a viernes / de nueve a seis».', '¿Cómo sé dónde cortar?', 'Corta donde el pedazo ya dice algo solo. «La biblioteca del» no dice nada; «la biblioteca del barrio», sí.'),
              p('Lee cada grupo de una sola mirada.', '¿No es más lento?', 'Al principio sí. Con una semana de práctica es más rápido, porque ya no vuelves atrás.')
            ],
            cierre: 'Son cuatro grupos: qué lugar, qué hace, qué días y a qué hora.'
          },
          metodo: {
            t: 'Lee por grupos. En cada punto, detente y di la idea con tus palabras.',
            pasos: [
              p('En la coma, pausa corta. En el punto, pausa larga.', '¿Para qué parar en el punto?', 'Ahí termina una idea. Es el momento de guardarla, antes de que llegue otra.'),
              p('Di la idea en pocas palabras. Si no te sale, vuelve una oración.', '¿Y si pierdo tiempo?', 'Releer una oración toma cinco segundos. Terminar el texto sin entenderlo te cuesta todas sus preguntas.')
            ],
            conecta: 'En el ejemplo, la idea dicha con tus palabras es: «Abre entre semana, casi todo el día».'
          },
          ejemplo2: {
            cambia: 'la oración es más larga y tiene un «pero»',
            t: '«Si los libros se devuelven tarde, no se cobra multa, pero no se puede pedir otro libro durante un mes.»',
            pasos: [
              p('Grupos: «Si se devuelven tarde / no se cobra multa / pero no se puede pedir otro / durante un mes».', '¿Qué hace el «pero»?', 'Avisa que lo que sigue va en contra de lo anterior. Suele traer lo más importante.'),
              p('Idea: «No pagas, pero esperas un mes».', '¿Puedo cambiar las palabras?', 'Sí. Si puedes decirlo de otra manera, lo entendiste.')
            ],
            cierre: 'Entregar tarde cuesta un mes sin libros, no dinero.'
          },
          error: 'Creer que leer bien es leer rápido. Si vas rápido y no puedes decir la idea, no leíste: solo pasaste los ojos.',
          fichas: ['leer-por-grupos'],
          truco: 'Punto: paro y digo la idea.',
          ahora: { q: 'Separa en grupos y di la idea: «Cada persona puede llevarse hasta tres libros por dos semanas».', sol: ['Cada persona / puede llevarse / hasta tres libros / por dos semanas.', 'Idea: máximo tres libros, dos semanas.'] }
        },
        {
          t: 'La respuesta literal se señala con el dedo',
          para: 'Muchas preguntas del examen tienen la respuesta escrita en el texto. Son puntos seguros si vuelves a la línea.',
          palabras: [['Pregunta literal', 'la que se responde con algo que el texto dice.'], ['Palabra clave', 'la palabra de la pregunta que te dice qué buscar.']],
          concreto: {
            t: 'Aviso: «Desde el lunes 5, la línea 12 saldrá a las 06:10 y ya no a las 06:30. Los domingos no habrá servicio». ¿A qué hora sale el martes 6?',
            pasos: [
              p('La pregunta pide una hora. En el aviso hay dos: 06:10 y 06:30.', '¿Por qué ponen dos horas?', 'Porque una es la vieja. El que lee de prisa toma cualquiera.'),
              p('El aviso dice «desde el lunes 5». El martes 6 viene después.', '¿Para qué mirar la fecha?', 'Para saber qué hora vale ese día. La nueva empieza el lunes 5.'),
              p('La nueva es 06:10. De 06:30 dice «ya no».', '¿Qué palabras deciden?', '«Ya no». Esas dos palabras descartan las 06:30.')
            ],
            cierre: 'Sale a las 06:10.'
          },
          metodo: {
            t: 'Marca la palabra clave, encuentra su línea y léela entera. Después, mira las opciones.',
            pasos: [
              p('Encuentra la palabra clave, o una que signifique lo mismo.', '¿Por qué otra palabra?', 'La pregunta puede decir «precio» y el texto, «cuesta». Hablan de lo mismo.'),
              p('Compara cada opción con la línea, palabra por palabra.', '¿En qué me fijo?', 'En los números, en «no», «solo», «hasta», «desde» y «ya no». Un cambio ahí cambia todo.')
            ],
            conecta: 'En el aviso, la palabra clave era «hora» y la línea decisiva, «saldrá a las 06:10 y ya no a las 06:30».'
          },
          ejemplo2: {
            cambia: 'una opción repite palabras del texto, pero dice otra cosa',
            t: 'Texto: «Para llevarse un libro hay que presentar la cédula y llenar una ficha». ¿Qué se necesita? A) Comprar una ficha. B) Mostrar la cédula y llenar una ficha.',
            pasos: [
              p('La A repite «ficha», pero dice «comprar».', '¿Por qué es una trampa?', 'Tu ojo reconoce «ficha» y se confía. El texto dice llenarla, no comprarla.'),
              p('La B dice «mostrar» en lugar de «presentar».', '¿No tendría que copiar el texto?', 'No. Lo correcto suele venir con otras palabras y el mismo significado.')
            ],
            cierre: 'Es la B.'
          },
          error: 'Responder de memoria para ganar tiempo. 06:10 y 06:30 están escritas las dos, y la memoria las mezcla. Volver a la línea toma 5 segundos.',
          fichas: ['pregunta-literal', 'leer-por-grupos'],
          truco: 'Si es literal, lo señalo con el dedo.',
          ahora: { q: 'Con el mismo aviso: ¿a qué hora sale la línea 12 el domingo 11?', sol: ['El aviso dice: «Los domingos no habrá servicio».', 'Ese día no sale a ninguna hora. La pregunta suponía algo falso.'] }
        },
        {
          t: 'Qué pasó antes y qué pasó después',
          para: 'A veces la pregunta es «¿qué se hace justo después de…?». El orden de los hechos puede no ser el orden en que están escritos.',
          palabras: [['Secuencia', 'el orden en que ocurren las cosas.'], ['Conector de tiempo', 'una palabra que marca ese orden: primero, luego, antes de, después de.']],
          concreto: {
            t: '«Primero lava los limones. Luego, exprímelos en una jarra. Después, agrega el agua y el azúcar.» ¿Qué se hace justo antes de agregar el agua?',
            pasos: [
              p('Escribe los pasos: 1) lavar, 2) exprimir, 3) agregar agua y azúcar.', '¿Para qué escribirlos?', 'Con los números a la vista, «justo antes» es restar uno.'),
              p('Agregar agua es el 3. Justo antes está el 2: exprimir.', '¿Lavar no va también antes?', 'Va antes, pero no justo antes. «Justo» pide el paso pegado.')
            ],
            cierre: 'Se exprimen los limones.'
          },
          metodo: {
            t: 'Haz una lista con números y ubica el paso de la pregunta. Después sube o baja uno.',
            pasos: [
              p('Subraya los conectores de tiempo.', '¿Cuáles son los más tramposos?', '«Antes de» y «después de». Pueden contar primero lo que pasó al final.'),
              p('Numera según lo que ocurrió, no según lo que leíste primero.', '¿Son distintos?', 'A veces. «Almorcé después de estudiar» nombra primero el almuerzo, pero estudiar ocurrió antes.')
            ],
            conecta: 'En la limonada los dos órdenes coincidían. Por eso fue directo.'
          },
          ejemplo2: {
            cambia: 'el texto no cuenta los hechos en orden',
            t: '«Ana entregó el informe después de corregirlo. Antes de escribirlo, había hecho tres entrevistas.» ¿Qué hizo primero?',
            pasos: [
              p('«Después de corregirlo»: corregir va antes que entregar.', '¿Cómo lo leo rápido?', 'Lo que va pegado a «después de» ocurrió primero.'),
              p('«Antes de escribirlo»: las entrevistas van antes que escribir.', '¿Y el orden completo?', 'Entrevistar, escribir, corregir y entregar.')
            ],
            cierre: 'Primero hizo las entrevistas, aunque aparezcan al final.'
          },
          error: 'Numerar en el orden en que se lee. Manda el conector, no el lugar de la oración.',
          fichas: ['orden-de-hechos', 'pregunta-literal'],
          truco: 'Lo que va pegado a «después de» pasó primero.',
          ahora: { q: '«Antes de salir, Luis cerró las ventanas. Apagó la luz después de cerrarlas.» ¿Cuál fue el orden?', sol: ['Cerrar las ventanas va antes que apagar la luz.', 'Las dos cosas van antes de salir.', 'Orden: ventanas, luz, salir.'] }
        }
      ],
      ln02: [
        {
          t: 'Partir la palabra: prefijo, raíz y sufijo',
          para: 'En el examen no hay diccionario. Muchas palabras largas se entienden si las partes.',
          palabras: [['Raíz', 'la parte que lleva el significado principal.'], ['Prefijo', 'lo que se agrega delante.'], ['Sufijo', 'lo que se agrega al final.']],
          concreto: {
            t: '«Esta chompa es impermeable.» No conoces la palabra. ¿Qué significa?',
            pasos: [
              p('Pártela: im- + permeable.', '¿Cómo sé que im- es un prefijo?', 'Porque se repite: imposible, impaciente, imperfecto. En todas significa «no».'),
              p('«Permeable» es lo que deja pasar. Junta: «que no deja pasar».', '¿Y si no conozco «permeable»?', 'Usa la oración. Es una chompa: lo que importa que no pase es el agua.'),
              p('Comprueba: «Esta chompa no deja pasar el agua».', '¿Es necesario comprobar?', 'Sí. Una parte puede engañar, y la oración te corrige.')
            ],
            cierre: 'Impermeable: que no deja pasar el agua.'
          },
          metodo: {
            t: 'Parte, junta y comprueba en la oración.',
            pasos: [
              p('Separa el principio y el final que reconozcas.', '¿Qué hago con lo que queda?', 'Busca otra palabra con ese pedazo. Esa es la raíz.'),
              p('Junta los significados y ponlos en la oración.', '¿Y si suena raro?', 'Cambia el orden o prueba otra forma. Buscas la idea, no una frase bonita.')
            ],
            conecta: 'Con la chompa hiciste justo eso: im-, permeable y la prueba del agua.'
          },
          ejemplo2: {
            cambia: 'las mismas letras no son el prefijo de «no»',
            t: '«El Ecuador importa trigo.» ¿Aquí im- significa «no»?',
            pasos: [
              p('Prueba: «El Ecuador no porta trigo». No tiene sentido.', '¿Qué hago entonces?', 'Descarta esa idea y mira la oración.'),
              p('Importar es traer algo de otro país. Aquí im- es «hacia dentro».', '¿Cómo lo confirmo?', 'Con su contrario: exportar, llevar hacia afuera.')
            ],
            cierre: 'La oración tiene la última palabra.'
          },
          error: 'Creer que in- siempre significa «no». Si fuera así, un camión que dice «INFLAMABLE» no ardería. Y arde con facilidad.',
          fichas: ['partir-palabra', 'prefijos-frecuentes', 'sufijos-frecuentes'],
          truco: 'Una raíz por semana: escribe tres palabras de su familia y una oración tuya con cada una.',
          ahora: { q: '¿Qué significa «irrepetible» en «Fue una noche irrepetible»?', sol: ['i- (no) + repetir + -ble (que se puede).', 'Que no se puede repetir.', 'La oración lo confirma: una noche única.'] }
        },
        {
          t: 'La oración te da la pista',
          para: 'Cuando partir la palabra no sirve, el significado está cerca. Quien escribe suele explicarlo sin avisar.',
          palabras: [['Contexto', 'lo que rodea a la palabra: la oración y las vecinas.'], ['Pista', 'la parte del contexto que delata el significado.']],
          concreto: {
            t: '«El camino era tan angosto que solo cabía una persona.» ¿Qué es «angosto»?',
            pasos: [
              p('Busca qué pasó por ser angosto: solo cabía una persona.', '¿Por qué ahí?', '«Tan… que» une una cualidad con lo que esa cualidad provoca.'),
              p('¿Qué camino deja pasar a una sola persona? Uno estrecho.', '¿No podría ser «largo»?', 'Un camino largo deja pasar a muchos. Esa opción no explica lo que pasó.')
            ],
            cierre: 'Angosto: estrecho.'
          },
          metodo: {
            t: 'Tapa la palabra y busca la pista. Di tu propia palabra antes de mirar las opciones.',
            pasos: [
              p('Busca dos puntos, «es decir», «tan… que», «pero» o un ejemplo.', '¿Qué dice cada uno?', 'Los dos puntos y «es decir» explican. «Pero» presenta lo contrario. «Tan… que» da el efecto.'),
              p('Di tu palabra. Después elige la opción más parecida.', '¿Por qué antes de mirar?', 'Las opciones están hechas para sonar bien. Con tu palabra lista, no te arrastran.')
            ],
            conecta: 'En el camino, la pista fue «solo cabía una persona». Tu palabra podía ser «estrecho» o «delgado».'
          },
          ejemplo2: {
            cambia: 'la pista es un contraste con «pero»',
            t: '«Pensé que el examen sería arduo, pero lo terminé en diez minutos.» ¿Qué es «arduo»?',
            pasos: [
              p('«Pero» avisa que lo que pasó fue lo contrario de lo que pensaba.', '¿Qué pasó en realidad?', 'Lo terminó en diez minutos: fue fácil.'),
              p('Lo contrario de fácil es difícil.', '¿Qué error es común aquí?', 'Responder «corto». Esa es la pista, no el significado. El «pero» le da la vuelta.')
            ],
            cierre: 'Arduo: muy difícil.'
          },
          error: 'Elegir lo contrario por no ver el «pero» o el «en cambio». Antes de elegir, pregunta si la pista va a favor o en contra.',
          fichas: ['pistas-de-contexto', 'tu-palabra-primero'],
          truco: 'Tapa, piensa tu palabra y recién ahí mira.',
          ahora: { q: '«La comida estaba insípida: le faltaba sal y no sabía a nada.» ¿Qué es «insípida»?', sol: ['Los dos puntos anuncian la explicación.', '«No sabía a nada»: sin sabor.'] }
        },
        {
          t: 'Familias de palabras',
          para: 'Si conoces una palabra de la familia, ya entiendes a las demás. También es una pregunta directa: «¿cuál no pertenece?».',
          palabras: [['Familia de palabras', 'grupo que comparte la raíz y el significado.']],
          concreto: {
            t: '¿Cuál no es de la familia de «pan»: panadero, empanada, pantalón, panadería?',
            pasos: [
              p('Di qué es cada una: quien hace pan, masa rellena, ropa, lugar donde venden pan.', '¿Para qué decirlo?', 'Las letras engañan. El significado, no.'),
              p('Tres tienen que ver con el pan. El pantalón, no.', '¿Pero empieza con «pan»?', 'Sí, y es casualidad. Viene de otra palabra.')
            ],
            cierre: 'Pantalón no es de la familia.'
          },
          metodo: {
            t: 'Pide dos cosas a la vez: que compartan un pedazo y que compartan el significado.',
            pasos: [
              p('Encuentra el pedazo común.', '¿Tiene que ser idéntico?', 'No. Puede cambiar un poco: tierra y terreno, pez y pescado, noche y nocturno.'),
              p('Completa: «tiene que ver con… porque…».', '¿Y si no puedo completar la frase?', 'Entonces esa palabra no es de la familia.')
            ],
            conecta: '«La empanada tiene que ver con el pan porque es una masa horneada o frita.» Con «pantalón» no puedes completar la frase.'
          },
          ejemplo2: {
            cambia: 'la raíz cambia de forma',
            t: '¿«Nocturno» es de la familia de «noche»?',
            pasos: [
              p('El pedazo común es no-c: noche, nocturno.', '¿Por qué cambia la «ch»?', 'La palabra latina tenía «ct». En «noche» se volvió «ch» y en «nocturno» se quedó.'),
              p('Nocturno es «de la noche». Comparten el significado.', '¿Y «nogal»?', 'Empieza con «no», pero es un árbol. No es familia.')
            ],
            cierre: 'Sí es de la familia.'
          },
          error: 'Decidir por las primeras letras. «Libre» no viene de «libro», ni «soldado» de «sol».',
          fichas: ['familia-de-palabras', 'partir-palabra'],
          truco: 'Misma raíz y mismo significado. Si falta uno, no es familia.',
          ahora: { q: '¿Cuál no es de la familia de «agua»: desaguar, paraguas, aguacate?', sol: ['Desaguar: sacar el agua. Paraguas: para el agua de la lluvia.', 'Aguacate es una fruta. Su nombre viene del náhuatl.', 'No pertenece «aguacate».'] }
        }
      ],
      ln03: [
        {
          t: 'Encontrar el verbo conjugado',
          para: 'Es la llave de toda la gramática del examen: sin el verbo no puedes revisar ni comas ni concordancia.',
          palabras: [['Verbo conjugado', 'la palabra que dice qué pasa, quién y cuándo.'], ['Oración', 'grupo de palabras con un verbo conjugado.']],
          concreto: {
            t: '¿Cuál es el verbo de «El perro de mis vecinos ladra toda la noche»?',
            pasos: [
              p('Dila como si fuera ayer: «El perro de mis vecinos ladró toda la noche».', '¿Qué cambió?', 'Solo una palabra: «ladra» pasó a «ladró».'),
              p('Dila como si fuera mañana: «ladrará». Cambia la misma.', '¿Para qué probar dos veces?', 'Para estar seguro. El verbo es lo único que lleva el tiempo dentro.')
            ],
            cierre: 'El verbo es «ladra».'
          },
          metodo: {
            t: 'Di la oración con ayer y con mañana. La palabra que cambia es el verbo conjugado.',
            pasos: [
              p('Cambia solo el tiempo y escucha.', '¿Y si cambian dos palabras?', 'Hay dos verbos: por ejemplo, «Ana canta y Luis toca».'),
              p('Si nada cambia, no hay verbo conjugado y no es una oración completa.', '¿«Corriendo por el parque» no tiene verbo?', '«Corriendo» viene de correr, pero no dice quién ni cuándo. Le falta «estaba» o «está».')
            ],
            conecta: 'En el ejemplo, ladra, ladró y ladrará son la misma palabra en tres tiempos.'
          },
          ejemplo2: {
            cambia: 'hay una palabra que parece verbo y no lo es',
            t: '«Me gusta caminar por la playa.» ¿Cuál es el verbo conjugado?',
            pasos: [
              p('Ayer: «Me gustó caminar». Mañana: «Me gustará caminar».', '¿Qué pasó con «caminar»?', 'No cambió. Es un infinitivo: nombra la acción, sin decir quién ni cuándo.'),
              p('La que cambió es «gusta».', '¿Siempre es así con -ar, -er, -ir?', 'Sí. Solas, esas formas no están conjugadas.')
            ],
            cierre: 'El verbo conjugado es «gusta».'
          },
          error: 'Elegir la palabra que suena a acción: caminar, corriendo, terminada. Pasa la prueba de ayer y mañana.',
          fichas: ['verbo-conjugado'],
          truco: 'Ayer, hoy, mañana: la que cambia es el verbo.',
          ahora: { q: '¿Es una oración completa: «Las hojas secas del parque en otoño»?', sol: ['Prueba con ayer y con mañana: nada cambia.', 'No hay verbo conjugado. No es una oración completa.'] }
        },
        {
          t: 'Encontrar el sujeto: lo que cambia con el verbo',
          para: 'El sujeto decide si va «gusta» o «gustan», y dónde está prohibida la coma. Es de lo más preguntado.',
          palabras: [['Sujeto', 'la parte que cambia de número junto con el verbo.'], ['Predicado', 'todo lo demás, con el verbo incluido.'], ['Número', 'singular (uno) o plural (varios).']],
          concreto: {
            t: '«Me gustan las empanadas.» ¿Cuál es el sujeto?',
            pasos: [
              p('El verbo es «gustan».', '¿Cómo lo sé?', 'Ayer: gustaron. Mañana: gustarán. Es la que cambia.'),
              p('Pásalo a singular: «Me gusta…».', '¿Para qué?', 'Para ver quién se mueve con él.'),
              p('Tuviste que decir «la empanada». Eso cambió con el verbo.', '¿Y «me»?', 'Se quedó igual. Por eso no es el sujeto, aunque seas tú quien disfruta.')
            ],
            cierre: 'El sujeto es «las empanadas».'
          },
          metodo: {
            t: 'Encuentra el verbo, cámbiale el número y mira qué más tiene que cambiar.',
            pasos: [
              p('Lo que cambia es el sujeto. Toma el grupo entero.', '¿Por qué entero?', 'En «El perro de mis vecinos ladra», el sujeto es todo eso, no solo «el perro».'),
              p('Si empieza con a, en, de, por, para o con, casi nunca es el sujeto.', '¿Y «A Pedro le duele la cabeza»?', '«A Pedro» lleva «a». El sujeto es «la cabeza»: si duelen los pies, dices «le duelen».')
            ],
            conecta: 'Con las empanadas: gustan, gusta; las empanadas, la empanada. Cambian juntas.'
          },
          ejemplo2: {
            cambia: 'el sujeto va después del verbo y lejos del inicio',
            t: '«Ayer llegaron los libros nuevos a la biblioteca.» ¿Cuál es el sujeto?',
            pasos: [
              p('Verbo: «llegaron». En singular: «llegó».', '¿Qué cambia?', '«Ayer llegó el libro nuevo.» Cambió «los libros nuevos».'),
              p('«Ayer» es la primera palabra y no cambió.', '¿Entonces el sujeto puede ir en cualquier lugar?', 'Sí. Por eso no sirve mirar solo el comienzo.')
            ],
            cierre: 'El sujeto es «los libros nuevos».'
          },
          error: 'Pensar que el sujeto es la persona, o la primera palabra. Cambia a Pedro por varios: «A los niños les duele la cabeza». El verbo no se movió: Pedro no manda.',
          fichas: ['hallar-sujeto', 'verbo-conjugado'],
          truco: 'El sujeto y el verbo cambian juntos.',
          ahora: { q: '¿Cuál es el sujeto de «En el parque juegan varios niños»?', sol: ['Verbo: «juegan». En singular: «juega un niño».', 'Cambió «varios niños». Ese es el sujeto.'] }
        },
        {
          t: 'Sujeto que no se escribe y oraciones sin sujeto',
          para: 'De aquí sale uno de los errores más comunes: «hubieron clases». Con esta lección ya no lo cometes.',
          palabras: [['Sujeto tácito', 'el que no está escrito, pero se sabe por el verbo.'], ['Oración impersonal', 'la que no tiene sujeto. Nadie hace la acción.']],
          concreto: {
            t: 'Compara: «Llegamos tarde» y «Ayer llovió». ¿Quién hace la acción en cada una?',
            pasos: [
              p('«Llegamos»: la terminación -mos dice nosotros.', '¿Entonces sí tiene sujeto?', 'Sí. Es tácito: no hace falta escribirlo porque el verbo ya lo dice.'),
              p('«Llovió»: nadie llueve.', '¿No será la lluvia?', 'Nadie dice «la lluvia llovió». El verbo solo cuenta qué tiempo hizo.')
            ],
            cierre: 'La primera tiene sujeto tácito. La segunda no tiene sujeto.'
          },
          metodo: {
            t: 'Pregunta «¿quién?». Si el verbo responde, es tácito. Si la respuesta es «nadie», va en singular.',
            pasos: [
              p('Sin sujeto hay tres casos: clima, haber (existir) y hacer (tiempo).', '¿Por qué importa saberlos?', 'Porque su verbo no va nunca en plural. No hay con quién concordar.'),
              p('Se escribe «hubo exámenes», «hace dos años», «había personas».', '¿Los exámenes no son el sujeto?', 'No. En presente nadie dice «hayn exámenes»: dice «hay». El verbo no se mueve.')
            ],
            conecta: 'Con «llovió» pasa igual: aunque llueva tres días, se dice «llovió tres días».'
          },
          ejemplo2: {
            cambia: 'un verbo parecido que sí tiene sujeto',
            t: '¿Es «Hubo tres problemas» o «Hubieron tres problemas»? ¿Y con «existir»?',
            pasos: [
              p('«Haber» de existir no tiene sujeto: «Hubo tres problemas».', '¿Y si suena raro?', 'Es la costumbre. Pásalo a presente: «hay tres problemas», uno solo para singular y plural.'),
              p('«Existir» sí tiene sujeto: «Existieron tres problemas».', '¿Cómo lo sé?', 'Cambia el número: «existió un problema». Ahí el verbo sí se movió.')
            ],
            cierre: 'Hubo tres problemas; existieron tres problemas.'
          },
          error: 'Decir que «Llegamos tarde» no tiene sujeto. El verbo dice «nosotros».',
          fichas: ['sujeto-tacito', 'oracion-sin-sujeto'],
          truco: 'Si en presente es «hay», en pasado es «hubo» o «había». Siempre singular.',
          ahora: { q: 'Corrige: «Habían muchas personas en la fila».', sol: ['Pásalo a presente: «Hay muchas personas».', 'Es «haber» de existir: no tiene sujeto.', 'Correcto: «Había muchas personas en la fila».'] }
        }
      ],
      ln04: [
        {
          t: 'La clase depende del trabajo que hace',
          para: 'Con esta lección dejas de memorizar listas. Aprendes a preguntar qué hace la palabra en la oración.',
          palabras: [['Sustantivo', 'nombra: mesa, alegría, Loja.'], ['Adjetivo', 'dice cómo es algo: dulce, alto.'], ['Adverbio', 'dice cómo, cuándo, dónde o cuánto: cerca, ayer, muy.']],
          concreto: {
            t: '¿Qué clase de palabra es «bajo»?',
            pasos: [
              p('«Vivo en un piso bajo.» Dice cómo es el piso: adjetivo.', '¿A qué palabra acompaña?', 'A «piso», que es un nombre. Eso hacen los adjetivos.'),
              p('«Habla bajo.» Dice cómo habla: adverbio.', '¿Qué cambió?', 'Ahora acompaña al verbo, no a un nombre.'),
              p('«El gato está bajo la mesa.» Une y abre un lugar: preposición. «Yo bajo las gradas.» Es la acción: verbo.', '¿Y cuál es la respuesta?', 'Ninguna, hasta que te den la oración.')
            ],
            cierre: 'La misma palabra hizo cuatro trabajos.'
          },
          metodo: {
            t: 'No preguntes qué es la palabra. Pregunta qué hace aquí.',
            pasos: [
              p('Mira a qué palabra acompaña.', '¿Qué me dice eso?', 'Si acompaña a un nombre, es artículo o adjetivo. Si acompaña a un verbo, es adverbio.'),
              p('Si no acompaña a nadie: ¿nombra, reemplaza, une o es la acción?', '¿Cuál es cada una?', 'Nombra: sustantivo. Reemplaza: pronombre. Une: preposición o conjunción. Acción: verbo.')
            ],
            conecta: '«Bajo» acompañó a un nombre, a un verbo, abrió un lugar y fue la acción.'
          },
          ejemplo2: {
            cambia: 'el nombre es de algo que no se puede tocar',
            t: '«La alegría de los niños se contagió.» ¿Qué es «alegría»?',
            pasos: [
              p('Lleva «la» delante: se comporta como un nombre.', '¿No es una cualidad?', 'Nombra un sentimiento. El que dice cómo es alguien es «alegre».'),
              p('Nombra, entonces es sustantivo.', '¿Los nombres no son de cosas?', 'También de ideas y sentimientos: miedo, justicia, amistad.')
            ],
            cierre: 'Es sustantivo.'
          },
          error: 'Aprender «rápido es adjetivo» como regla. En «corre rápido» acompaña al verbo: es adverbio.',
          fichas: ['clase-de-palabra'],
          truco: 'Practica con pares: la misma palabra en dos oraciones distintas.',
          ahora: { q: '¿Qué es «tarde» en «Llegó tarde» y en «Fue una tarde fría»?', sol: ['«Llegó tarde»: dice cuándo llegó. Adverbio.', '«Una tarde fría»: nombra y lleva «una». Sustantivo.'] }
        },
        {
          t: '¿Adjetivo o adverbio? La prueba del plural',
          para: 'Resuelve la duda más común en segundos, y evita decir «media cansada».',
          palabras: [['Plural', 'la forma para varios: cansados, cansadas.'], ['Invariable', 'que no cambia nunca.']],
          concreto: {
            t: '«Ana corre rápido.» ¿«Rápido» es adjetivo o adverbio?',
            pasos: [
              p('Ponla en plural: «Ellas corren rápido».', '¿No sería «rápidas»?', 'Nadie dice «corren rápidas» para hablar de la velocidad. La palabra se quedó igual.'),
              p('No cambió: es adverbio.', '¿Por qué no cambia?', 'Habla de correr, no de Ana. Los verbos no le contagian el plural.')
            ],
            cierre: 'Es adverbio.'
          },
          metodo: {
            t: 'Pasa todo a plural. Si la palabra cambia, es adjetivo. Si no, es adverbio.',
            pasos: [
              p('Cambia el nombre y el verbo a la vez.', '¿Puedo usar el femenino?', 'También. «Está medio cansado», «está medio cansada»: «medio» sigue igual.'),
              p('Mira solo la palabra de la pregunta.', '¿Y las demás?', 'Cambiarán. No importan para esta prueba.')
            ],
            conecta: 'Con «corre rápido», cambiaron Ana y el verbo. «Rápido» no.'
          },
          ejemplo2: {
            cambia: 'la misma palabra acompaña ahora a un nombre',
            t: '«Es un tren rápido.» ¿Y aquí?',
            pasos: [
              p('Plural: «Son unos trenes rápidos».', '¿Qué pasó?', 'Cambió. Imita a «trenes».'),
              p('Cambió: es adjetivo.', '¿No era adverbio?', 'Eso fue en la otra oración. Cambió de trabajo.')
            ],
            cierre: 'Aquí es adjetivo.'
          },
          error: 'Decir «está media cansada». En plural es «están medio cansadas»: «medio» no cambia.',
          fichas: ['adjetivo-o-adverbio', 'clase-de-palabra'],
          truco: 'Cambia: adjetivo. No cambia: adverbio.',
          ahora: { q: '¿«Medio» es adjetivo o adverbio en «Compré medio pan»?', sol: ['Prueba con otro nombre: «Compré media sandía».', 'Cambió con el nombre: es adjetivo.'] }
        },
        {
          t: 'Palabras pequeñas que unen o reemplazan',
          para: 'Son cortas y muy frecuentes. Preposiciones, conjunciones, artículos y pronombres suelen confundirse entre sí.',
          palabras: [['Preposición', 'une y abre un complemento: a, de, en, con, por, para.'], ['Conjunción', 'une dos partes: y, o, pero, porque.'], ['Pronombre', 'ocupa el lugar de un nombre: ella, lo, nosotros.']],
          concreto: {
            t: '«Él puso el libro en la mesa, pero lo olvidó.» Clasifica «Él», «el», «en», «pero» y «lo».',
            pasos: [
              p('«Él» es una persona: pronombre. «El» presenta a «libro»: artículo.', '¿En qué se distinguen?', 'Cambia por «ella» o por «la». «Ella puso» va bien: es pronombre. «La libro» muestra que ahí hay un nombre detrás.'),
              p('«En» abre un lugar: preposición. «Pero» une dos oraciones: conjunción.', '¿Las dos no unen?', 'La preposición trae un complemento, casi siempre un nombre. La conjunción junta dos partes completas.'),
              p('«Lo» está en vez de «el libro»: pronombre.', '¿Cómo compruebo?', 'Pon el nombre: «olvidó el libro». Dice lo mismo.')
            ],
            cierre: 'Pronombre, artículo, preposición, conjunción y pronombre.'
          },
          metodo: {
            t: 'Pregunta si reemplaza a un nombre, si lo presenta o si une.',
            pasos: [
              p('¿Puedo poner un nombre en su lugar? Es pronombre.', '¿Y si detrás ya hay un nombre?', 'Entonces lo presenta: es artículo.'),
              p('Si une, mira qué sigue. ¿Una oración completa? Conjunción.', '¿Y «porque»?', 'Le sigue una oración con verbo: «porque quiere ingresar». Es conjunción.')
            ],
            conecta: 'Después de «pero» venía «lo olvidó», una oración con verbo. Por eso es conjunción.'
          },
          ejemplo2: {
            cambia: 'la palabra es larga y la confunden con preposición',
            t: '«Estudia porque quiere ingresar.» ¿Qué es «porque»?',
            pasos: [
              p('Une «estudia» con «quiere ingresar».', '¿No es «por» más «que»?', 'Aquí es una sola palabra y da la causa.'),
              p('Lo que sigue tiene verbo conjugado: conjunción.', '¿Y «para» en «trabaja para su familia»?', 'Le sigue un nombre, «su familia». Es preposición.')
            ],
            cierre: 'Es conjunción.'
          },
          error: 'Confundir «el» con «él». «El dijo» está mal: es una persona, y lleva tilde.',
          fichas: ['clase-de-palabra', 'tilde-diacritica'],
          truco: 'Para «él»: si puedes decir «ella», lleva tilde.',
          ahora: { q: 'Pon las tildes que faltan: «El sabe que tu casa es para mi».', sol: ['«Ella sabe» va bien: «Él sabe».', '«Tu casa» es «de ti»: sin tilde.', '«Para mí» es una persona: con tilde.', '«Él sabe que tu casa es para mí.»'] }
        }
      ],
      ln05: [
        {
          t: 'Una idea completa, un punto',
          para: 'El punto es el signo que más ordena un texto. En el examen, unir ideas solo con comas es un error frecuente.',
          palabras: [['Idea completa', 'la que se entiende sola, sin leer lo que sigue.']],
          concreto: {
            t: 'Llega este mensaje: «No quiero más tarde hablamos». ¿Qué dice?',
            pasos: [
              p('Con el punto aquí: «No quiero más. Tarde hablamos».', '¿Qué significa?', 'Que ya no quiere más de algo, y que hablarán tarde.'),
              p('Con el punto allá: «No quiero. Más tarde hablamos».', '¿Es otra idea?', 'Sí. Ahora se niega y promete hablar después.')
            ],
            cierre: 'Las palabras son las mismas. El punto decide el mensaje.'
          },
          metodo: {
            t: 'Lee hasta donde se entienda solo. Ahí va el punto, y después, mayúscula.',
            pasos: [
              p('Tapa lo que sigue y pregunta si ya está completo.', '¿Qué lo hace completo?', 'Que tenga un verbo conjugado y no quede nada colgando.'),
              p('Si lo que sigue también está completo, no los unas solo con coma.', '¿Entonces qué pongo?', 'Punto. También sirve un punto y coma, o una palabra que una: «y», «porque».')
            ],
            conecta: '«No quiero» está completo. «Más tarde hablamos», también. Por eso van separados.'
          },
          ejemplo2: {
            cambia: 'lo que sigue no está completo',
            t: '¿Va punto en «Como llovía. Nos quedamos en casa»?',
            pasos: [
              p('Tapa la segunda parte: «Como llovía».', '¿Está completo?', 'No. Esperas que te digan qué pasó.'),
              p('Se une con coma: «Como llovía, nos quedamos en casa».', '¿Aquí sí va la coma?', 'Sí. La primera parte depende de la segunda; no son dos ideas sueltas.')
            ],
            cierre: 'No va punto, va coma.'
          },
          error: 'Escribir todo con comas: «Terminé la tarea, ahora voy a descansar, mañana sigo». Son tres ideas completas: tres puntos.',
          fichas: ['punto-cierra-idea'],
          truco: 'Si se entiende sola, ciérrala.',
          ahora: { q: 'Pon los puntos: «El bus no llegó caminamos dos horas al fin vimos el pueblo».', sol: ['«El bus no llegó» ya está completo. Punto.', '«Caminamos dos horas.» Punto.', '«Al fin vimos el pueblo.»'] }
        },
        {
          t: 'La coma de lista',
          para: 'Es la coma más usada y la más fácil de asegurar: una regla y dos lugares prohibidos.',
          palabras: [['Enumeración', 'una lista de cosas dentro de la oración.']],
          concreto: {
            t: 'Pon las comas: «En la mochila llevo cuadernos lápices una regla y una calculadora».',
            pasos: [
              p('Cuenta los elementos: cuadernos, lápices, una regla, una calculadora.', '¿Para qué contarlos?', 'Con cuatro elementos hay tres separaciones: dos comas y una «y».'),
              p('«Cuadernos, lápices, una regla y una calculadora».', '¿Por qué no hay coma antes de la «y»?', 'La «y» ya separa el último. No hacen falta los dos.')
            ],
            cierre: '«En la mochila llevo cuadernos, lápices, una regla y una calculadora.»'
          },
          metodo: {
            t: 'Coma entre los elementos; nada antes de la «y» final ni después del verbo.',
            pasos: [
              p('Pon comas entre todos, menos el último.', '¿Vale también con «o» y «ni»?', 'Sí: «café, té o chocolate», «ni frío, ni hambre, ni sueño». Con «ni» repetido, la coma sí se usa.'),
              p('Mira el verbo: después de «llevo» no va coma.', '¿Y si hago pausa al hablar?', 'La pausa no decide. La coma separaría al verbo de lo que lleva.')
            ],
            conecta: 'En la mochila: «llevo cuadernos», sin nada en medio.'
          },
          ejemplo2: {
            cambia: 'un elemento ya tiene una «y» adentro',
            t: '¿Dónde van las comas? «Vendían arroz y menestra jugos y ensaladas.»',
            pasos: [
              p('Los elementos son «arroz y menestra», «jugos» y «ensaladas».', '¿Cómo lo sé?', 'El arroz con menestra es un solo plato.'),
              p('«Vendían arroz y menestra, jugos y ensaladas.»', '¿Y la primera «y»?', 'Está dentro de un elemento. No es la «y» final de la lista.')
            ],
            cierre: 'Una sola coma.'
          },
          error: 'Poner coma donde uno respira. En «Los estudiantes que llegaron tarde no entraron» casi todos respiran antes de «no», y ahí la coma está prohibida.',
          fichas: ['coma-de-lista', 'coma-prohibida'],
          truco: 'O coma, o «y». Las dos no.',
          ahora: { q: '¿Qué sobra en «Visitamos, Otavalo, Ibarra, y Cotacachi»?', sol: ['La coma después del verbo.', 'La coma antes de la «y».', '«Visitamos Otavalo, Ibarra y Cotacachi.»'] }
        },
        {
          t: 'Signos en pareja y mayúsculas que no van',
          para: 'El chat y el inglés nos acostumbran a dos errores. En un examen cuestan puntos.',
          palabras: [['Signo de apertura', 'el que va al comienzo: ¿ y ¡.'], ['Gentilicio', 'la palabra que dice de dónde es alguien: ecuatoriano, lojano.']],
          concreto: {
            t: 'Corrige: «Cuándo es el examen? El Lunes 3 de Marzo».',
            pasos: [
              p('La pregunta se cierra con «?», pero no se abre. Falta «¿».', '¿Para qué abrirla?', 'En español la pregunta se parece mucho a la afirmación. El signo avisa desde el principio.'),
              p('«Lunes» y «Marzo» van con minúscula.', '¿No son nombres propios?', 'En español, no. Se escriben como «mañana» o «semana».')
            ],
            cierre: '«¿Cuándo es el examen? El lunes 3 de marzo.»'
          },
          metodo: {
            t: 'Revisa en orden: inicio, signos en pareja, nombres propios, fechas y final.',
            pasos: [
              p('Por cada signo que cierra, busca el que abre.', '¿Va punto después de «?»?', 'No. El signo ya cierra la oración.'),
              p('En cada mayúscula pregunta: ¿inicio o nombre propio?', '¿Y si no es ninguno?', 'Va con minúscula. La mayúscula no sirve para dar importancia.')
            ],
            conecta: 'En la corrección, «El» quedó con mayúscula porque empieza oración. «Lunes» no.'
          },
          ejemplo2: {
            cambia: 'el nombre de una institución',
            t: '¿Cuál está bien: «la universidad nacional de Loja» o «la Universidad Nacional de Loja»?',
            pasos: [
              p('Es el nombre de una institución: mayúscula en sus palabras importantes.', '¿Y «de»?', 'Las palabras de enlace quedan con minúscula.'),
              p('«Estudio en una universidad de Loja» va con minúscula.', '¿Por qué ahora no?', 'Ahí no es su nombre. Dice qué clase de lugar es.')
            ],
            cierre: '«La Universidad Nacional de Loja.»'
          },
          error: 'Escribir «los Ecuatorianos». El país lleva mayúscula; su gente, no: «los ecuatorianos del Ecuador».',
          fichas: ['signos-dobles', 'mayusculas-minusculas'],
          truco: 'Días, meses y gentilicios: pequeñitos.',
          ahora: { q: 'Corrige: «qué frío hace en Julio en quito!».', sol: ['Falta abrir: «¡». Y empieza con mayúscula: «¡Qué».', '«Julio» es un mes: minúscula.', '«Quito» es una ciudad: mayúscula.', '«¡Qué frío hace en julio en Quito!»'] }
        }
      ]
    },

    // ---------- Explicaciones ----------
    // Una por plantilla (ln01-1…). Los textos largos usan las de «tipos», más abajo y en los otros archivos.
    expl: {
      'ln01-1': { piden: 'Un dato que el texto dice con todas sus letras.', f: 'pregunta-literal', metodo: 'Busca la línea del dato y compárala con cada opción.', truco: 'Si no puedes señalar la línea, no elijas esa opción.',
        pasos: [
          p('Marca la palabra clave de la pregunta y búscala en el texto.', '¿Y si no aparece?', 'Busca una que signifique lo mismo. «Precio» puede estar como «cuesta».'),
          p('Lee la oración entera.', '¿Por qué entera?', 'Un «no», un «pero» o un «hasta» pueden cambiar el dato.'),
          p('Elige la opción que dice lo mismo que esa oración.', '¿Cómo descarto las otras?', 'Una dice algo que el texto no dice. Otra cambia un número o exagera con «nunca» o «todos».')
        ] },
      'ln01-2': { piden: 'Qué paso va en ese lugar del orden.', f: 'orden-de-hechos', metodo: 'Numera los pasos y sube o baja uno desde el que nombra la pregunta.', truco: '«Justo después» es el número siguiente, no uno cualquiera.',
        pasos: [
          p('Numera los pasos según los conectores: primero, luego, después.', '¿Para qué números?', 'Con ellos ves de una vez cuál va pegado a cuál.'),
          p('Ubica el paso de la pregunta y mira el de al lado.', '¿Qué trampa hay?', 'Opciones con pasos verdaderos, pero de otro momento.')
        ] },
      'ln01-3': { piden: 'La opción donde la respuesta coincide con el texto.', f: 'pregunta-literal', metodo: 'Revisa cada opción contra su línea. Un solo dato cambiado la vuelve falsa.',
        pasos: [
          p('Toma una opción y busca su línea en el texto.', '¿Una por una?', 'Sí. Cada opción habla de un dato distinto, así que cada una tiene su línea.'),
          p('Compara números, lugares y palabras como «no» o «solo».', '¿Por qué esas?', 'Ahí se esconde el cambio. El resto suele estar copiado.')
        ] },
      'ln02-1': { piden: 'El significado de la palabra en esa oración.', f: 'pistas-de-contexto', metodo: 'Tapa la palabra, busca la pista y di tu propia palabra.', truco: 'Primero tu palabra, después las opciones.',
        pasos: [
          p('Busca la pista: dos puntos, «tan… que», un ejemplo o una consecuencia.', '¿Dónde suele estar?', 'En la misma oración, muchas veces justo después de la palabra.'),
          p('Pon tu palabra en el hueco y compárala con las opciones.', '¿Y si dos parecen buenas?', 'Reemplaza con cada una. Solo una explica lo que la oración cuenta.')
        ] },
      'ln02-2': { piden: 'Qué significa el prefijo.', f: 'prefijos-frecuentes', metodo: 'Separa el principio de la palabra y piensa en otras que empiecen igual.',
        pasos: [
          p('Tapa el prefijo y mira la palabra que queda.', '¿Qué gano?', 'Ves qué cambió al agregarlo. Con «releer» queda «leer»: el cambio es «otra vez».'),
          p('Piensa en dos palabras más con ese prefijo. ¿Qué tienen en común?', '¿Por qué dos más?', 'Una sola puede engañar. Si las tres coinciden, ese es su significado.')
        ] },
      'ln02-3': { piden: 'Qué aporta el sufijo.', f: 'sufijos-frecuentes', metodo: 'Separa el final de la palabra y piensa en otras que terminen igual.',
        pasos: [
          p('Separa la raíz del final.', '¿Cómo la encuentro?', 'Es la parte que comparte con su palabra base: «montaña» en «montañoso».'),
          p('Busca otras con el mismo final y mira qué comparten.', '¿Por ejemplo?', 'Panadero, zapatero y carpintero: todos son oficios.')
        ] },
      'ln02-4': { piden: 'La palabra que no es de la familia.', f: 'familia-de-palabras', metodo: 'Di qué significa cada una y pregunta si tiene que ver con la palabra base.', truco: 'La intrusa suele ser la que más se parece por fuera.',
        pasos: [
          p('Di qué significa cada opción.', '¿Por qué no miro las letras?', 'Todas empiezan parecido a propósito. Las letras no las distinguen.'),
          p('La que no tenga que ver con la palabra base es la respuesta.', '¿Y si la raíz cambió un poco?', 'Puede seguir siendo familia, como «pez» y «pescado». Manda el significado.')
        ] },
      'ln03-1': { piden: 'El sujeto de la oración.', f: 'hallar-sujeto', metodo: 'Encuentra el verbo, cámbiale el número y mira qué más cambia.', truco: 'El sujeto y el verbo cambian juntos.',
        pasos: [
          p('Encuentra el verbo: di la oración con «ayer» y con «mañana».', '¿Por qué empezar por el verbo?', 'El sujeto se reconoce por él. Sin verbo solo queda adivinar.'),
          p('Pasa el verbo de singular a plural, o al revés.', '¿Qué miro?', 'La parte que tuviste que cambiar para que suene bien.'),
          p('Toma ese grupo completo.', '¿Y si nada escrito cambia?', 'El sujeto es tácito. La terminación del verbo dice cuál: -mos es nosotros.')
        ] },
      'ln03-2': { piden: 'El verbo conjugado.', f: 'verbo-conjugado', metodo: 'Di la oración con «ayer» y con «mañana». La palabra que cambia es el verbo.',
        pasos: [
          p('Lee la oración como si hubiera pasado ayer y como si fuera a pasar mañana.', '¿Qué escucho?', 'Una sola palabra cambia de forma. Las demás quedan igual.'),
          p('Marca la que cambió.', '¿Y si parece acción, pero no cambia?', 'Termina en -r, -ndo, -ado o -ido. Esas formas no están conjugadas.')
        ] },
      'ln03-3': { piden: 'La opción que tiene verbo conjugado.', f: 'verbo-conjugado', metodo: 'Pasa cada opción por «ayer» y «mañana». Solo una cambia.',
        pasos: [
          p('Prueba cada opción con «ayer» y con «mañana».', '¿Y si es larga?', 'Lo largo no la completa. Puede tener muchas palabras y ningún verbo conjugado.'),
          p('Desconfía de -r, -ndo, -ado y -ido.', '¿No son verbos?', 'Vienen de verbos, pero solos no dicen quién ni cuándo.')
        ] },
      'ln04-1': { piden: 'La clase de esa palabra en esa oración.', f: 'clase-de-palabra', metodo: 'Pregunta qué hace ahí: ¿nombra, describe, reemplaza, une o es la acción?', truco: 'No preguntes qué es. Pregunta qué hace aquí.',
        pasos: [
          p('Mira a qué palabra acompaña.', '¿Qué me dice?', 'Si acompaña a un nombre, es artículo o adjetivo. Si acompaña a un verbo, es adverbio.'),
          p('Si no acompaña a ninguna, decide: ¿nombra, reemplaza, une o es la acción?', '¿Cómo distingo las que unen?', 'Si sigue un nombre, suele ser preposición. Si une dos oraciones, conjunción.')
        ] },
      'ln04-2': { piden: 'La palabra que hace ese trabajo.', f: 'clase-de-palabra', metodo: 'Recuerda qué hace esa clase y busca quién hace eso en la oración.',
        pasos: [
          p('Di en pocas palabras qué hace la clase que piden.', '¿Para qué?', 'Así buscas un trabajo, no una palabra que suene conocida.'),
          p('Pasa por cada palabra y pregunta si hace ese trabajo.', '¿Y si dudo entre adjetivo y adverbio?', 'Pon la oración en plural. El adjetivo cambia; el adverbio, no.')
        ] },
      'ln05-1': { piden: 'La única oración sin errores de signos ni de mayúsculas.', f: 'mayusculas-minusculas', metodo: 'Las opciones son casi iguales. Encuentra en qué se distinguen y aplica la regla de esa diferencia.', truco: 'No leas las cuatro enteras. Busca dónde cambian.',
        pasos: [
          p('Compara las opciones y marca el lugar donde cambian.', '¿Por qué así?', 'Todo lo demás es igual. La regla que decide está en ese lugar.'),
          p('Si cambia una mayúscula: solo va al inicio y en nombres propios.', '¿Y los días y los meses?', 'Con minúscula. También los gentilicios, como «ecuatoriano».'),
          p('Si cambia un signo: mira que abra y cierre, y que no haya coma antes de la «y».', '¿Dónde más se esconde el error?', 'En el punto final. Si falta, casi nadie lo nota.')
        ] },
      'ln05-2': { piden: 'El nombre del error que tiene la oración.', f: 'punto-cierra-idea', metodo: 'Revisa siempre en el mismo orden, para no saltarte nada.',
        pasos: [
          p('Inicio y nombres propios: ¿están con mayúscula? ¿Sobra alguna?', '¿Cuáles sobran más?', 'Las de días, meses y gentilicios.'),
          p('Signos en pareja: por cada «?» o «!», busca el que abre.', '¿Puede estar mal el que cierra?', 'Sí. Fíjate si pusieron otra vez el de apertura.'),
          p('Comas de la lista y punto final.', '¿Qué reviso en la lista?', 'Que haya coma entre los elementos, y ninguna antes de la «y» ni después del verbo.')
        ] }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
