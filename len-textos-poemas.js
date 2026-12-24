/* Rumbo · Verbal y Lenguaje · banco de textos: poemas (subtema 2.8).
 * La parte de Lectura de la PAA incluye análisis literario (género, verso y estrofa, lenguaje figurado). Los poemas son
 * originales, escritos para Rumbo. «forma: 'verso'»: cada renglón es un verso y la línea en blanco separa estrofas.
 */
(function (root) {
  'use strict';
  const RL = root.RLEN;
  if (!RL) { console.warn('Rumbo: len-textos-poemas.js necesita len-motor.js antes en index.html.'); return; }
  const T = RL.texto;

  T({ id: 'v01', titulo: 'El maíz de mi abuela', fuente: 'Poema original', tipo: 'poema', tema: 'familia', long: 'poema', forma: 'verso', verif: [],
    cuerpo: `Mi abuela guarda el verano
en mazorcas amarillas;
lo desgrana con la mano
y le llueve en las rodillas.

Cada grano es una hora
que el sol dejó entre la tierra;
ella los cuenta y no llora,
aunque el invierno se cierra.

La cocina tiene frío
y el fogón tose ceniza;
pero su canto es un río
que entibia todo sin prisa.

Cuando ya no esté la abuela,
yo guardaré su costumbre:
un maíz, una cazuela
y un canto junto a la lumbre.`,
    preguntas: [
      { sub: 'ln28', nivel: 'literal', tipo: 'verso', d: 1, estilo: 'PAA', q: '¿Cómo está organizado el poema?',
        o: [['En cuatro estrofas de cuatro versos'], ['En cuatro versos de cuatro estrofas', 'orden', 'Están cambiados los nombres: el verso es un renglón y la estrofa es un grupo de versos.'], ['En una estrofa de dieciséis versos', 'contradice', 'Hay espacios en blanco que separan los versos en grupos.'], ['En dieciséis estrofas de un verso', 'contradice', 'Cada renglón es un verso, no una estrofa.']],
        ev: ['Mi abuela guarda el verano en mazorcas amarillas; lo desgrana con la mano y le llueve en las rodillas'], exp: 'Un verso es un renglón. Una estrofa es un grupo de versos separado por un espacio. Aquí hay cuatro grupos de cuatro renglones.' },
      { sub: 'ln28', nivel: 'literal', tipo: 'figura', d: 2, estilo: 'PAA', q: '¿Qué figura literaria hay en «su canto es un río» ({l:su canto es un río})?',
        o: [['Metáfora'], ['Símil', 'figura', 'El símil compara con una palabra como «como» o «parece». Aquí no hay ninguna.'], ['Hipérbole', 'figura', 'La hipérbole exagera una cantidad o un tamaño. Aquí se le da al canto el nombre de otra cosa.'], ['Personificación', 'figura', 'La personificación da acciones humanas a una cosa. Un río no es una persona.']],
        ev: ['su canto es un río'], exp: 'El poema no dice que el canto sea «como» un río: dice que «es» un río. Llamar a una cosa con el nombre de otra que se le parece es una metáfora.' },
      { sub: 'ln28', nivel: 'literal', tipo: 'figura', d: 2, estilo: 'PAA', q: 'En «el fogón tose ceniza» ({l:el fogón tose ceniza}), ¿qué hace el poema con el fogón?',
        o: [['Le da una acción propia de las personas.'], ['Lo compara con una persona usando «como».', 'figura', 'En el verso no aparece «como». Eso sería un símil.'], ['Exagera la cantidad de ceniza que produce.', 'figura', 'El verso no habla de una cantidad enorme de ceniza.'], ['Dice dos ideas contrarias sobre el fuego.', 'figura', 'Eso sería una antítesis o una paradoja. Aquí hay una sola idea.']],
        ev: ['el fogón tose ceniza'], exp: 'Toser es algo que hacen las personas y los animales, no un fogón. Dar acciones o sentimientos humanos a una cosa se llama personificación.' },
      { sub: ['ln22', 'ln28'], nivel: 'inferencial', tipo: 'parafrasis', d: 2, estilo: 'PAA', q: '¿Qué quieren decir los dos primeros versos (líneas 1–2)?',
        o: [['Que la abuela conserva el maíz que maduró con el sol del verano.'], ['Que la abuela prefiere el verano porque le gusta el color amarillo.', 'sobreinf', 'El poema no habla de sus gustos.'], ['Que la abuela pinta mazorcas para adornar la casa.', 'nomenciona', 'El poema no habla de pintar.'], ['Que la abuela espera el verano para poder sembrar el maíz.', 'orden', 'El maíz ya está cosechado: lo desgrana con la mano.']],
        ev: ['Mi abuela guarda el verano en mazorcas amarillas', 'que el sol dejó entre la tierra'], exp: 'Nadie puede guardar una estación. Lo que guarda es el maíz, que creció gracias al sol: por eso el poema dice que guarda «el verano».' },
      { sub: 'ln28', nivel: 'inferencial', tipo: 'hablante', d: 2, estilo: 'PAA', q: '¿Quién habla en el poema?',
        o: [['Un nieto o una nieta que mira a su abuela'], ['La abuela, que recuerda su juventud', 'contradice', 'La voz dice «mi abuela»: habla de ella, no como ella.'], ['El maíz, que cuenta cómo lo cosecharon', 'nomenciona', 'El maíz no habla en ningún verso.'], ['Un vecino que visita la cocina', 'sobreinf', '«Mi abuela» indica que quien habla es de la familia.']],
        ev: ['Mi abuela guarda el verano', 'yo guardaré su costumbre'], exp: 'Las palabras «mi abuela» y «yo guardaré» muestran que quien habla es de la familia: un nieto o una nieta.' },
      { sub: 'ln28', nivel: 'critico', tipo: 'inferencia', d: 3, estilo: 'PAA', q: 'En la tercera estrofa (líneas 9–12), ¿qué efecto produce la palabra «pero»?',
        o: [['Opone el frío de la cocina al calor que da el canto.'], ['Explica por qué la cocina se quedó sin fuego.', 'causainv', '«Pero» opone ideas; no presenta una causa.'], ['Muestra que la abuela canta porque tiene miedo.', 'sobreinf', 'Ningún verso habla de miedo.'], ['Agrega otro objeto a la lista de cosas de la cocina.', 'funcion', '«Pero» no sirve para agregar a una lista: marca un contraste.']],
        ev: ['La cocina tiene frío', 'pero su canto es un río que entibia todo sin prisa'], exp: 'Primero se habla de frío y ceniza. Después de «pero» llega lo contrario: un canto que «entibia todo». El contraste hace que el canto parezca más cálido.' },
      { sub: 'ln28', nivel: 'critico', tipo: 'tema', d: 2, estilo: 'PAA', q: '¿Qué idea expresa mejor la última estrofa (líneas 13–16)?',
        o: [['El deseo de mantener vivo lo que la abuela enseñó'], ['La alegría de heredar la casa de la abuela', 'nomenciona', 'No se habla de una herencia, y la ausencia de la abuela no se cuenta con alegría.'], ['La preocupación por aprender a cocinar', 'detalle', 'La cazuela es un detalle: lo importante es «guardar su costumbre».'], ['El enojo porque la abuela se irá de la casa', 'sobreinf', 'Ninguna palabra de la estrofa muestra enojo.']],
        ev: ['Cuando ya no esté la abuela, yo guardaré su costumbre'], exp: 'Quien habla piensa en el día en que la abuela falte y promete seguir haciendo lo que ella hacía.' }
    ] });

  T({ id: 'v02', titulo: 'Bus de las seis', fuente: 'Poema original', tipo: 'poema', tema: 'vida estudiantil', long: 'poema', forma: 'verso', verif: [],
    cuerpo: `A las seis el bus bosteza
y abre sus puertas cansadas.

Suben el pan, los uniformes,
una guitarra con fiebre,
una señora que lleva
todo el mercado en los brazos.

Yo subo con mis apuntes.
Afuera la ciudad pasa
como una película sin sonido:
las luces, la lluvia,
un perro que espera a nadie.

Repito una fórmula.
La repito mil años,
hasta que el vidrio se empaña
y escribo en él, con el dedo,
el nombre de la carrera.

Al bajar, el nombre se borra.
No importa:
lo llevo escrito por dentro.`,
    preguntas: [
      { sub: 'ln28', nivel: 'literal', tipo: 'figura', d: 1, estilo: 'PAA', q: '¿Qué figura literaria hay en «la ciudad pasa como una película sin sonido» (líneas 8–9)?',
        o: [['Símil'], ['Metáfora', 'figura', 'La metáfora no usa «como»: diría «la ciudad es una película sin sonido».'], ['Personificación', 'figura', 'La ciudad se compara con una película, no con una persona.'], ['Hipérbole', 'figura', 'No se exagera una cantidad ni un tamaño.']],
        ev: ['la ciudad pasa como una película sin sonido'], exp: 'Se comparan dos cosas con la palabra «como»: la ciudad y una película sin sonido. Eso es un símil.' },
      { sub: 'ln28', nivel: 'literal', tipo: 'figura', d: 2, estilo: 'PAA', q: '¿Qué figura literaria hay en «La repito mil años» ({l:La repito mil años})?',
        o: [['Hipérbole'], ['Símil', 'figura', 'No se comparan dos cosas con «como».'], ['Personificación', 'figura', 'Quien repite es una persona, así que no se le da una acción humana a una cosa.'], ['Paradoja', 'figura', 'No se unen dos ideas que parecen contrarias.']],
        ev: ['La repito mil años'], exp: 'Nadie puede repetir algo durante mil años en un viaje. Es una exageración para decir que la repite muchísimas veces: una hipérbole.' },
      { sub: 'ln28', nivel: 'literal', tipo: 'verso', d: 2, estilo: 'PAA', q: '¿Cómo son los versos de este poema?',
        o: [['Libres: no tienen una medida fija ni riman de forma regular.'], ['Todos riman en parejas, el primero con el segundo.', 'contradice', '«Bosteza» y «cansadas» no terminan igual.'], ['Todos tienen el mismo número de sílabas.', 'contradice', 'Compara «No importa» con «como una película sin sonido»: uno es mucho más corto.'], ['Están agrupados en estrofas de cuatro versos.', 'contradice', 'Las estrofas tienen 2, 4, 5, 5 y 3 versos.']],
        ev: ['A las seis el bus bosteza y abre sus puertas cansadas', 'No importa'], exp: 'Hay versos largos y muy cortos, y los finales no se repiten en un orden. A esos versos se les llama libres.' },
      { sub: ['ln24', 'ln28'], nivel: 'inferencial', tipo: 'inferencia', d: 2, estilo: 'PAA', q: '¿Qué se entiende de «Suben el pan, los uniformes» ({l:Suben el pan, los uniformes})?',
        o: [['Que suben personas que llevan pan y estudiantes con uniforme.'], ['Que el bus transporta solo carga, sin pasajeros.', 'contradice', 'También suben una señora y quien habla.'], ['Que el pan y los uniformes subieron de precio.', 'anzuelo', 'Aquí «suben» es entrar al bus, no costar más.'], ['Que alguien olvidó el pan y los uniformes en el bus.', 'nomenciona', 'El poema no habla de algo olvidado.']],
        ev: ['Suben el pan, los uniformes'], exp: 'El poema nombra a las personas por lo que llevan. Es como decir «ahí viene la guitarra» cuando llega quien la toca.' },
      { sub: 'ln28', nivel: 'inferencial', tipo: 'hablante', d: 2, estilo: 'PAA', q: '¿Quién habla en el poema?',
        o: [['Una persona que estudia para entrar a una carrera'], ['El conductor, que mira subir a la gente', 'contradice', 'Quien habla dice «Yo subo con mis apuntes».'], ['Un profesor que revisa las tareas en el camino', 'sobreinf', 'Los apuntes son suyos y repite una fórmula para aprenderla.'], ['Un pasajero que vuelve de trabajar en la noche', 'nomenciona', 'El poema no habla de un trabajo.']],
        ev: ['Yo subo con mis apuntes', 'el nombre de la carrera'], exp: 'Lleva apuntes, repite una fórmula y escribe el nombre de una carrera: estudia y tiene una meta.' },
      { sub: 'ln28', nivel: 'inferencial', tipo: 'inferencia', d: 3, estilo: 'PAA', q: '¿Qué muestra el primer verso, «A las seis el bus bosteza» (línea 1)?',
        o: [['Que es muy temprano y todos siguen con sueño.'], ['Que el bus está dañado y no puede arrancar.', 'sobreinf', 'El bus abre sus puertas y sigue su camino.'], ['Que el viaje es largo y aburre a los pasajeros.', 'sobreinf', 'El verso habla del momento de subir, no de todo el viaje.'], ['Que el conductor llegó tarde a la parada.', 'nomenciona', 'El poema no lo dice.']],
        ev: ['A las seis el bus bosteza y abre sus puertas cansadas'], exp: 'Bostezar y estar cansado son cosas de quien tiene sueño. El poema se las da al bus para mostrar la hora y el ánimo de la gente.' },
      { sub: 'ln28', nivel: 'critico', tipo: 'inferencia', d: 3, estilo: 'PAA', q: '¿Qué quiere decir el final: «No importa: lo llevo escrito por dentro» (líneas 18–19)?',
        o: [['Que la meta sigue firme aunque el nombre se borre del vidrio.'], ['Que ya olvidó el nombre de la carrera que quería.', 'opuesto', 'Dice lo contrario: lo lleva «por dentro».'], ['Que escribió el nombre en uno de sus cuadernos.', 'anzuelo', '«Por dentro» habla de lo que siente, no de un cuaderno.'], ['Que le da igual entrar o no a la universidad.', 'opuesto', '«No importa» se refiere a que el nombre se borró, no a la meta.']],
        ev: ['Al bajar, el nombre se borra', 'lo llevo escrito por dentro'], exp: 'Lo que se borra es la palabra del vidrio. Lo que queda es el deseo de estudiar esa carrera.' }
    ] });

  T({ id: 'v03', titulo: 'Carta al agua del páramo', fuente: 'Poema original', tipo: 'poema', tema: 'naturaleza', long: 'poema', forma: 'verso', verif: [],
    cuerpo: `Agua que bajas despacio
por la piel de la neblina,
¿quién te enseñó, tan callada,
a darle a todos la vida?

El pajonal es tu esponja,
te guarda de noche y día;
después te suelta en el valle
convertida en melodía.

En la ciudad nadie sabe
de dónde vienes, amiga:
abren la llave y no escuchan
la montaña que respira.

Si un día faltas, el vaso
contará lo que valías;
estará lleno de sed,
lleno de cosas vacías.`,
    preguntas: [
      { sub: 'ln28', nivel: 'literal', tipo: 'hablante', d: 1, estilo: 'PAA', q: '¿A quién le habla la voz del poema?',
        o: [['Al agua'], ['A la montaña', 'detalle', 'La montaña aparece en un verso, pero el poema no le habla a ella.'], ['A la gente de la ciudad', 'contradice', 'De la gente habla en tercera persona: «nadie sabe», «abren la llave».'], ['A una amiga que se fue', 'anzuelo', '«Amiga» es una forma cariñosa de llamar al agua.']],
        ev: ['Agua que bajas despacio', 'de dónde vienes, amiga'], exp: 'El primer verso la llama: «Agua que bajas despacio». Después le sigue hablando de «tú»: «te enseñó», «vienes», «faltas».' },
      { sub: 'ln28', nivel: 'literal', tipo: 'verso', d: 3, estilo: 'PAA', q: '¿Qué versos riman en cada estrofa? Fíjate en las vocales desde la última sílaba fuerte.',
        o: [['El segundo con el cuarto'], ['El primero con el segundo', 'contradice', '«Despacio» y «neblina» no tienen las mismas vocales al final.'], ['El primero con el tercero', 'contradice', '«Despacio» y «callada» no tienen las mismas vocales al final.'], ['Ninguno: son versos libres', 'contradice', 'Los versos pares repiten siempre las vocales í-a.']],
        ev: ['por la piel de la neblina', 'a darle a todos la vida'], exp: 'Neblina y vida, día y melodía, amiga y respira, valías y vacías: todas repiten las vocales í-a. Cuando solo se repiten las vocales, la rima se llama asonante.' },
      { sub: 'ln28', nivel: 'inferencial', tipo: 'figura', d: 2, estilo: 'PAA', q: '¿Qué quiere decir la metáfora «El pajonal es tu esponja» ({l:El pajonal es tu esponja})?',
        o: [['Que el páramo retiene el agua y la suelta poco a poco.'], ['Que el páramo limpia el agua como si la lavara.', 'propio', 'Una esponja sirve para lavar, pero los versos hablan de guardar y soltar.'], ['Que el páramo es blando y se hunde al caminar.', 'propio', 'El poema no habla de caminar por el páramo.'], ['Que el páramo se seca cuando llega el calor.', 'nomenciona', 'La estrofa no habla de calor ni de sequía.']],
        ev: ['El pajonal es tu esponja, te guarda de noche y día; después te suelta en el valle'], exp: 'Los versos que siguen la explican: primero «te guarda» y después «te suelta en el valle». Eso hace una esponja con el agua.' },
      { sub: 'ln28', nivel: 'literal', tipo: 'figura', d: 3, estilo: 'PAA', q: '¿Qué figura literaria hay en «estará lleno de sed, lleno de cosas vacías» (líneas 15–16)?',
        o: [['Paradoja'], ['Símil', 'figura', 'No hay una comparación con «como».'], ['Hipérbole', 'figura', 'No se exagera un tamaño ni una cantidad: se unen dos ideas contrarias.'], ['Personificación', 'figura', 'La fuerza de estos versos está en unir «lleno» y «vacías», no en dar vida al vaso.']],
        ev: ['estará lleno de sed, lleno de cosas vacías'], exp: '«Lleno» y «vacías» se contradicen. Unir dos ideas que parecen imposibles juntas, pero que tienen sentido, es una paradoja: al vaso le falta agua.' },
      { sub: ['ln24', 'ln28'], nivel: 'inferencial', tipo: 'inferencia', d: 2, estilo: 'PAA', q: '¿Qué critica la tercera estrofa (líneas 9–12)?',
        o: [['Que la gente usa el agua sin pensar de dónde viene.'], ['Que en la ciudad el agua sale sucia de la llave.', 'nomenciona', 'El poema no habla de la calidad del agua.'], ['Que en la ciudad hay demasiado ruido para dormir.', 'anzuelo', '«No escuchan» quiere decir que no prestan atención al origen del agua.'], ['Que la gente viaja poco a conocer las montañas.', 'sobreinf', 'No se habla de viajes: se habla de abrir la llave.']],
        ev: ['En la ciudad nadie sabe de dónde vienes', 'abren la llave y no escuchan la montaña que respira'], exp: 'Dice que «nadie sabe de dónde vienes» y que abren la llave sin escuchar la montaña: usan el agua, pero no piensan en su origen.' },
      { sub: 'ln28', nivel: 'critico', tipo: 'funcion', d: 3, estilo: 'PAA', q: '¿Qué función cumple la última estrofa (líneas 13–16)?',
        o: [['Advierte lo que perderíamos si el agua faltara.'], ['Resume el camino del agua desde el páramo hasta el mar.', 'nomenciona', 'El mar no aparece en el poema.'], ['Promete que el agua nunca va a faltar.', 'opuesto', 'Imagina justo lo contrario: «Si un día faltas».'], ['Explica cómo ahorrar agua dentro de la casa.', 'nomenciona', 'No da consejos: imagina una situación.']],
        ev: ['Si un día faltas, el vaso contará lo que valías'], exp: 'Empieza con «Si un día faltas». Imagina un vaso sin agua para mostrar cuánto vale. Es una advertencia.' },
      { sub: 'ln28', nivel: 'critico', tipo: 'proposito', d: 2, estilo: 'PAA', q: '¿Cuál es el propósito principal del poema?',
        o: [['Hacernos valorar el agua y el lugar de donde viene'], ['Enseñar los pasos del ciclo del agua', 'tipotexto', 'No explica un proceso con datos: habla con cariño y con imágenes.'], ['Contar la historia de un viaje al páramo', 'tipotexto', 'No hay personajes que viajen ni hechos ordenados en el tiempo.'], ['Convencer a la gente de mudarse al campo', 'nomenciona', 'Ningún verso propone mudarse.']],
        ev: ['a darle a todos la vida', 'En la ciudad nadie sabe de dónde vienes', 'el vaso contará lo que valías'], exp: 'El poema dice que el agua da vida, que la gente no piensa en su origen y que se notaría su falta. Todo apunta a valorarla.' }
    ] });
})(typeof window !== 'undefined' ? window : globalThis);
