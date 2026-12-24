/* Rumbo · Verbal y Lenguaje · banco de textos: textos con un gráfico o una tabla (subtema 2.9).
 * En la parte de Lectura de la PAA hay textos con información cuantitativa: se pregunta por el dato y por cómo se relaciona
 * con lo que dice el texto. Cuando los datos son inventados, la nota del gráfico lo dice.
 */
(function (root) {
  'use strict';
  const RL = root.RLEN;
  if (!RL) { console.warn('Rumbo: len-textos-graficos.js necesita len-motor.js antes en index.html.'); return; }
  const T = RL.texto;

  T({ id: 'g01', titulo: 'La biblioteca que cerraba temprano', fuente: 'Texto original', tipo: 'expositivo', tema: 'educación', long: 'grafico', verif: [],
    grafico: { tipo: 'barras', titulo: 'Libros prestados por mes', unidad: 'Número de préstamos en el mes.', datos: [['Enero', 120], ['Febrero', 130], ['Marzo', 260], ['Abril', 210], ['Mayo', 220]], nota: 'Datos inventados para este ejercicio.' },
    cuerpo: `Hasta febrero, la biblioteca del barrio cerraba a las cinco de la tarde. Era una hora difícil para los estudiantes: muchos salían de clases a las cuatro y media y llegaban cuando el guardia ya estaba apagando las luces.

En marzo, la directora probó un cambio pequeño. Sin comprar un solo libro, amplió el horario hasta las ocho de la noche. Ese mes, los préstamos dieron un salto y la sala de lectura, que solía estar vacía por la tarde, empezó a llenarse.

El resultado animó a la directora, pero también la hizo dudar. Marzo es el mes de los exámenes en los colegios del barrio. ¿Los nuevos lectores llegaron por el horario o por los exámenes? Un solo mes no alcanzaba para saberlo. Por eso decidió mantener el horario y seguir anotando los préstamos.

Los datos de abril y mayo trajeron una respuesta parcial. Los préstamos bajaron un poco cuando terminaron los exámenes, pero no regresaron a los números de enero y febrero. La directora concluyó que los exámenes habían ayudado y que el horario también contaba. En su informe pidió mantener la biblioteca abierta hasta las ocho, y prometió comparar los datos con los del año siguiente.`,
    preguntas: [
      { sub: 'ln29', nivel: 'literal', tipo: 'grafico', d: 1, estilo: 'PAA', q: 'Según el gráfico, ¿en qué mes aumentaron más los préstamos respecto del mes anterior?',
        o: [['En marzo'], ['En febrero', 'grafico', 'En febrero subieron solo 10: de 120 a 130.'], ['En abril', 'grafico', 'En abril bajaron: de 260 a 210.'], ['En mayo', 'grafico', 'En mayo subieron solo 10: de 210 a 220.']],
        ev: ['Ese mes, los préstamos dieron un salto'], exp: 'De febrero a marzo pasaron de 130 a 260: subieron 130. Ningún otro mes tiene un aumento tan grande.' },
      { sub: 'ln29', nivel: 'literal', tipo: 'grafico', d: 2, estilo: 'PAA', q: 'Según el gráfico, ¿cuántos préstamos más hubo en mayo que en febrero?',
        o: [['90'], ['220', 'grafico', 'Es el total de mayo, no la diferencia.'], ['350', 'grafico', 'Es la suma de los dos meses. «Cuántos más» pide una resta.'], ['10', 'grafico', 'Es la diferencia entre mayo y abril.']],
        ev: ['Los datos de abril y mayo'], exp: '«Cuántos más» pide una resta. En mayo hubo 220 y en febrero, 130: 220 − 130 = 90.' },
      { sub: 'ln29', nivel: 'critico', tipo: 'grafico', d: 3, estilo: 'PAA', q: '¿Qué dato del gráfico apoya mejor la idea de que «el horario también contaba»?',
        o: [['Abril y mayo quedaron muy por encima de enero y febrero.'], ['Marzo fue el mes con más préstamos de todos.', 'irrelevante', 'Marzo también tuvo exámenes: con ese dato no se sabe cuál de las dos cosas influyó.'], ['Los préstamos bajaron de marzo a abril.', 'irrelevante', 'Esa baja muestra que los exámenes ayudaban, no que el horario contara.'], ['Febrero tuvo diez préstamos más que enero.', 'irrelevante', 'En febrero todavía no cambiaba el horario.']],
        ev: ['no regresaron a los números de enero y febrero', 'el horario también contaba'], exp: 'En abril y mayo ya no había exámenes, pero el horario seguía ampliado. Si los préstamos siguieron altos, algo más que los exámenes influía.' },
      { sub: ['ln24', 'ln29'], nivel: 'inferencial', tipo: 'causa', d: 2, estilo: 'PAA', q: '¿Por qué la directora dudó del resultado de marzo?',
        o: [['Porque en ese mes también hubo exámenes, que podían explicar el aumento.'], ['Porque el aumento fue demasiado pequeño para ser importante.', 'contradice', 'Fue el mayor aumento: el texto lo llama «salto».'], ['Porque habían comprado libros nuevos ese mismo mes.', 'contradice', 'El texto dice «sin comprar un solo libro».'], ['Porque el guardia seguía cerrando a las cinco de la tarde.', 'contradice', 'En marzo la biblioteca cerraba a las ocho.']],
        ev: ['Marzo es el mes de los exámenes en los colegios del barrio', '¿Los nuevos lectores llegaron por el horario o por los exámenes?'], exp: 'Dos cosas cambiaron en el mismo mes: el horario y la llegada de los exámenes. Con un solo mes no se podía saber cuál influyó.' },
      { sub: ['ln22', 'ln29'], nivel: 'inferencial', tipo: 'vocabulario', d: 2, estilo: 'PAA', q: 'En el texto, ¿qué significa {v:parcial}?',
        o: [['que resuelve solo una parte de la duda'], ['que favorece a una persona de forma injusta', 'sentido', 'Es otro significado de «parcial», pero aquí se habla de una respuesta, no de un juez.'], ['que llega después de lo esperado', 'sentido', 'La oración no habla de un retraso.'], ['que confirma la respuesta por completo', 'opuesto', 'Es lo contrario: la directora todavía quiere comparar con otro año.']],
        ev: ['trajeron una respuesta parcial', 'prometió comparar los datos con los del año siguiente'], exp: 'Los datos aclaran algo, pero no todo: por eso la directora quiere compararlos con los del año siguiente.' },
      { sub: ['ln25', 'ln29'], nivel: 'inferencial', tipo: 'funcion', d: 2, estilo: 'PAA', q: '¿Para qué sirve el gráfico en este texto?',
        o: [['Muestra los datos en que se basa la conclusión de la directora.'], ['Presenta datos que contradicen lo que cuenta el texto.', 'contradice', 'Los datos coinciden: suben en marzo y bajan un poco en abril.'], ['Compara la biblioteca con otras del mismo barrio.', 'nomenciona', 'Solo hay datos de una biblioteca.'], ['Enseña cuántas personas visitan la sala cada día.', 'grafico', 'El gráfico cuenta préstamos por mes, no visitas por día.']],
        ev: ['Los datos de abril y mayo trajeron una respuesta parcial', 'La directora concluyó'], exp: 'El texto cuenta qué concluyó la directora. El gráfico enseña los números para que podamos comprobarlo.' },
      { sub: 'ln29', nivel: 'critico', tipo: 'conclusion', d: 3, estilo: 'PAA', q: 'Con el texto y el gráfico, ¿qué afirmación NO se puede sostener?',
        o: [['El nuevo horario fue la única causa del aumento de marzo.'], ['En marzo se prestó el doble de libros que en febrero.', 'noresponde', 'Esto sí se sostiene: 260 es el doble de 130.'], ['Después de los exámenes se prestaron menos libros que en marzo.', 'noresponde', 'Esto sí se sostiene: abril y mayo están por debajo de marzo.'], ['La directora quiere seguir comparando los datos.', 'noresponde', 'Esto sí se sostiene: prometió compararlos con los del año siguiente.']],
        ev: ['los exámenes habían ayudado y que el horario también contaba'], exp: 'La pregunta pide lo que NO se puede sostener. El texto dice que influyeron dos cosas, así que el horario no fue la única causa.' }
    ] });

  T({ id: 'g02', titulo: 'Un ratito más en la ducha', fuente: 'Texto original', tipo: 'argumentativo', tema: 'ambiente', long: 'grafico', verif: [],
    grafico: { tipo: 'tabla', titulo: 'Litros de agua que gasta una ducha', cab: ['Tiempo', 'Ducha común', 'Ducha de bajo consumo'], filas: [['5 minutos', 50, 30], ['10 minutos', 100, 60], ['15 minutos', 150, 90]], nota: 'Ejemplo calculado con 10 litros por minuto (común) y 6 litros por minuto (bajo consumo).' },
    cuerpo: `«Solo me demoro un ratito más». Es la frase que se oye en muchas casas cuando alguien lleva demasiado tiempo en la ducha. ¿Cuánto cuesta ese ratito? La tabla compara dos duchas: una común, que deja salir diez litros por minuto, y una de bajo consumo, que deja salir seis.

La primera lección salta a la vista: el tiempo pesa tanto como el aparato. Quien instala una ducha de bajo consumo, pero se queda quince minutos, gasta casi lo mismo que su vecino, que tiene una ducha común y termina en diez.

La segunda lección es menos evidente: los mejores resultados llegan al juntar las dos medidas. Ninguna de ellas, por separado, consigue tanto.

Algunos dirán que el ahorro de una sola persona es una gota en el mar. No estoy de acuerdo. En una casa de cuatro personas que se duchan todos los días, un minuto menos por persona en una ducha común son cuarenta litros diarios, más de mil en un mes. Y no hace falta bañarse con frío ni a medias. Un buen comienzo es cerrar la llave mientras uno se enjabona.`,
    preguntas: [
      { sub: 'ln29', nivel: 'literal', tipo: 'grafico', d: 1, estilo: 'PAA', q: 'Según la tabla, ¿cuántos litros gasta una ducha de bajo consumo en 10 minutos?',
        o: [['60'], ['100', 'grafico', 'Es el gasto de la ducha común en 10 minutos: es la otra columna.'], ['90', 'grafico', 'Es el gasto en 15 minutos: es la otra fila.'], ['30', 'grafico', 'Es el gasto en 5 minutos: es la otra fila.']],
        ev: ['una de bajo consumo, que deja salir seis'], exp: 'Busca la fila «10 minutos» y la columna «Ducha de bajo consumo». Donde se cruzan está el 60.' },
      { sub: 'ln29', nivel: 'inferencial', tipo: 'grafico', d: 2, estilo: 'PAA', q: 'El segundo párrafo dice que dos personas gastan «casi lo mismo». ¿Qué números de la tabla compara?',
        o: [['90 y 100'], ['150 y 90', 'grafico', 'Son los dos gastos en 15 minutos, y son muy distintos.'], ['100 y 60', 'grafico', 'Son los dos gastos en 10 minutos. El vecino termina en 10, pero la otra persona se queda 15.'], ['50 y 60', 'grafico', 'El párrafo no habla de una ducha de 5 minutos.']],
        ev: ['se queda quince minutos, gasta casi lo mismo que su vecino, que tiene una ducha común y termina en diez'], exp: 'Una persona usa bajo consumo durante 15 minutos: 90 litros. El vecino usa una ducha común durante 10 minutos: 100 litros.' },
      { sub: 'ln29', nivel: 'inferencial', tipo: 'grafico', d: 2, estilo: 'PAA', q: 'Si se mantiene el mismo gasto por minuto, ¿cuántos litros gastaría una ducha común en 20 minutos?',
        o: [['200'], ['120', 'grafico', 'Ese sería el gasto de la ducha de bajo consumo: 6 por 20.'], ['155', 'grafico', 'Cada 5 minutos se suman 50 litros, no 5.'], ['300', 'grafico', 'Es el doble de 15 minutos, es decir, 30 minutos.']],
        ev: ['una común, que deja salir diez litros por minuto'], exp: 'La ducha común deja salir 10 litros por minuto. En 20 minutos son 10 × 20 = 200 litros.' },
      { sub: 'ln29', nivel: 'critico', tipo: 'grafico', d: 3, estilo: 'PAA', q: '¿Qué dato de la tabla apoya mejor la segunda lección del texto?',
        o: [['De 15 minutos en la común a 5 en la de bajo consumo se baja de 150 a 30 litros.'], ['En la ducha común, 5 minutos gastan 50 litros y 10 minutos gastan 100 litros.', 'irrelevante', 'Aquí solo cambia el tiempo. La segunda lección habla de juntar las dos medidas.'], ['En 15 minutos, la común gasta 150 litros y la de bajo consumo gasta 90 litros.', 'irrelevante', 'Aquí solo cambia el aparato. Falta la otra medida.'], ['En la ducha de bajo consumo, 10 minutos gastan 60 litros y 15 gastan 90 litros.', 'irrelevante', 'Aquí solo cambia el tiempo.']],
        ev: ['los mejores resultados llegan al juntar las dos medidas'], exp: 'La segunda lección pide cambiar dos cosas a la vez: el tiempo y el aparato. Solo una opción cambia las dos.' },
      { sub: ['ln22', 'ln29'], nivel: 'inferencial', tipo: 'vocabulario', d: 2, estilo: 'PAA', q: 'En el texto, ¿qué significa «una gota en el mar» ({l:una gota en el mar})?',
        o: [['algo demasiado pequeño para notarse'], ['algo que contamina el agua del mar', 'anzuelo', 'Se queda con las palabras «gota» y «mar», pero la expresión es figurada.'], ['algo que poco a poco llena un espacio', 'opuesto', 'Quienes usan la frase quieren decir que no sirve de nada.'], ['algo que se pierde por un descuido', 'sentido', 'La frase habla del tamaño del ahorro, no de un descuido.']],
        ev: ['el ahorro de una sola persona es una gota en el mar'], exp: 'Una gota no cambia el mar. Quienes dicen la frase creen que el ahorro de una persona es tan pequeño que no se nota.' },
      { sub: ['ln26', 'ln29'], nivel: 'critico', tipo: 'tesis', d: 2, estilo: 'PAA', q: '¿Quién piensa, según el texto, que el ahorro de una sola persona no sirve?',
        o: [['Las personas a las que el autor responde'], ['El autor del texto', 'tercero', 'El autor dice enseguida «No estoy de acuerdo».'], ['El vecino que termina en diez minutos', 'nomenciona', 'El vecino es un ejemplo. No se dice qué piensa.'], ['Quienes instalan una ducha de bajo consumo', 'nomenciona', 'El texto no les atribuye esa opinión.']],
        ev: ['Algunos dirán que', 'No estoy de acuerdo'], exp: '«Algunos dirán» anuncia la opinión de otros. Después, el autor la rechaza con «No estoy de acuerdo».' },
      { sub: ['ln23', 'ln29'], nivel: 'inferencial', tipo: 'idea', d: 2, estilo: 'PAA', q: '¿Cuál es la idea principal del texto?',
        o: [['El agua que gastamos en la ducha depende del tiempo y del aparato, y cada ahorro cuenta.'], ['Las duchas de bajo consumo resuelven por sí solas el problema del agua.', 'contradice', 'El texto dice que el tiempo pesa tanto como el aparato.'], ['Una ducha común deja salir diez litros por minuto y una de bajo consumo, seis.', 'detalle', 'Es un dato que ayuda a entender la tabla.'], ['La mejor forma de ahorrar agua en casa es bañarse con agua fría.', 'contradice', 'El texto dice que no hace falta bañarse con frío.']],
        ev: ['el tiempo pesa tanto como el aparato', 'más de mil en un mes'], exp: 'Los párrafos hablan del tiempo, del aparato y de cuánto suma el ahorro de cada persona. Solo una opción reúne las tres ideas.' }
    ] });

  T({ id: 'g03', titulo: 'La trampa de releer', fuente: 'Texto original', tipo: 'expositivo', tema: 'aprendizaje', long: 'grafico',
    verif: ['Roediger y Karpicke (2006), «Test-enhanced learning: Taking memory tests improves long-term retention», Psychological Science 17(3), experimento 1: 81 y 75 % a los 5 minutos; 54 y 68 % a los 2 días; 42 y 56 % a la semana'],
    grafico: { tipo: 'tabla', titulo: 'Parte del texto que recordaron (en %)', cab: ['Cuándo fue la prueba', 'Releyeron', 'Escribieron de memoria'], filas: [['A los 5 minutos', 81, 75], ['A los 2 días', 54, 68], ['A la semana', 42, 56]], nota: 'Datos: Roediger y Karpicke (2006), experimento 1.' },
    cuerpo: `Muchos estudiantes preparan un examen de la misma manera: leen el tema, lo vuelven a leer y, si queda tiempo, lo leen una vez más. Al final, el texto les resulta tan conocido que sienten que ya lo saben. ¿Lo saben de verdad?

En 2006, los psicólogos Henry Roediger y Jeffrey Karpicke lo pusieron a prueba con estudiantes universitarios. Todos leyeron un texto breve de ciencia. Después, unos lo leyeron otra vez. Los otros cerraron el texto y escribieron todo lo que recordaban. Más tarde, todos hicieron una prueba final: algunos, a los cinco minutos; otros, a los dos días, y otros, a la semana.

La tabla muestra la sorpresa. Si la prueba llega enseguida, releer funciona mejor. Pero, cuando pasan los días, los papeles se invierten. Quienes hicieron el esfuerzo de recordar conservan más.

Ahí está la trampa. Releer da una sensación de seguridad que dura poco, mientras que recordar sin mirar cuesta más y parece menos útil. Conviene, sin embargo, no exagerar el resultado: el experimento usó textos breves y estudiantes universitarios. Aun así, otros estudios han encontrado el mismo efecto con otros materiales y otras edades.`,
    preguntas: [
      { sub: 'ln29', nivel: 'literal', tipo: 'grafico', d: 1, estilo: 'PAA', q: 'Según la tabla, ¿qué parte del texto recordaron a la semana quienes escribieron de memoria?',
        o: [['El 56 %'], ['El 42 %', 'grafico', 'Es lo que recordaron a la semana quienes releyeron: es la otra columna.'], ['El 68 %', 'grafico', 'Es lo que recordaron a los 2 días: es la otra fila.'], ['El 75 %', 'grafico', 'Es lo que recordaron a los 5 minutos: es la otra fila.']],
        ev: ['Quienes hicieron el esfuerzo de recordar conservan más'], exp: 'Busca la fila «A la semana» y la columna «Escribieron de memoria». Donde se cruzan está el 56 %.' },
      { sub: 'ln29', nivel: 'inferencial', tipo: 'grafico', d: 2, estilo: 'PAA', q: 'Quienes releyeron, ¿cuántos puntos perdieron entre la prueba de los 5 minutos y la de la semana?',
        o: [['39'], ['27', 'grafico', 'Es lo que bajaron hasta los 2 días: 81 − 54.'], ['19', 'grafico', 'Es lo que bajó el otro grupo: 75 − 56.'], ['14', 'grafico', 'Es la diferencia entre los dos grupos a la semana: 56 − 42.']],
        ev: ['cuando pasan los días, los papeles se invierten'], exp: 'En la columna «Releyeron», a los 5 minutos hay 81 y a la semana, 42. Se resta: 81 − 42 = 39.' },
      { sub: 'ln29', nivel: 'inferencial', tipo: 'grafico', d: 2, estilo: 'PAA', q: 'El texto dice que «los papeles se invierten». ¿Qué se ve en la tabla?',
        o: [['Al inicio gana quien releyó; desde los 2 días, quien escribió de memoria.'], ['Al inicio gana quien escribió de memoria; después, quien releyó.', 'opuesto', 'Es al revés: a los 5 minutos, 81 es mayor que 75.'], ['Los dos grupos terminan con el mismo resultado a la semana.', 'grafico', 'A la semana hay 42 y 56: no son iguales.'], ['Los dos grupos recuerdan más a medida que pasa el tiempo.', 'grafico', 'En las dos columnas los números bajan.']],
        ev: ['Si la prueba llega enseguida, releer funciona mejor', 'los papeles se invierten'], exp: 'A los 5 minutos, 81 es mayor que 75. A los 2 días cambia: 54 es menor que 68. Ese cambio de lugar es lo que el texto llama «se invierten».' },
      { sub: ['ln24', 'ln29'], nivel: 'inferencial', tipo: 'inferencia', d: 2, estilo: 'PAA', q: '¿Por qué el autor llama «trampa» a releer?',
        o: [['Porque hace sentir que se sabe el tema, aunque se olvide pronto.'], ['Porque los estudiantes releen para copiar en el examen.', 'anzuelo', '«Trampa» no se usa aquí con el sentido de copiar.'], ['Porque releer nunca ayuda a recordar nada.', 'absoluto', 'La tabla muestra que ayuda si la prueba es enseguida.'], ['Porque releer toma más tiempo que escribir de memoria.', 'nomenciona', 'El texto no compara el tiempo de cada forma de estudiar.']],
        ev: ['Releer da una sensación de seguridad que dura poco'], exp: 'Releer da seguridad, pero «dura poco». Engaña a quien estudia: parece que sabe más de lo que recordará después.' },
      { sub: ['ln24', 'ln29'], nivel: 'critico', tipo: 'conclusion', d: 2, estilo: 'PAA', q: 'Una estudiante tiene el examen en una semana. Según el texto y la tabla, ¿qué le conviene hacer después de leer?',
        o: [['Cerrar el libro y escribir lo que recuerde.'], ['Volver a leer el tema varias veces seguidas.', 'contradice', 'A la semana, quienes releyeron recordaron menos: 42 % frente a 56 %.'], ['Leer una vez y no volver al tema hasta el examen.', 'nomenciona', 'El experimento no estudió a personas que no hicieran nada después de leer.'], ['Leer el tema solo cinco minutos antes del examen.', 'sobreinf', 'La fila de 5 minutos mide cuándo fue la prueba, no cuánto se estudió.']],
        ev: ['Quienes hicieron el esfuerzo de recordar conservan más'], exp: 'Falta una semana: se mira la fila «A la semana». Ahí recuerda más quien escribió de memoria: 56 % frente a 42 %.' },
      { sub: ['ln25', 'ln29'], nivel: 'critico', tipo: 'funcion', d: 3, estilo: 'PAA', q: '¿Para qué aclara el autor que «el experimento usó textos breves y estudiantes universitarios»?',
        o: [['Para reconocer hasta dónde llega lo que se probó.'], ['Para mostrar que los resultados del experimento son falsos.', 'sobreinf', 'Enseguida dice que otros estudios encontraron el mismo efecto.'], ['Para explicar por qué los estudiantes prefieren releer.', 'funcion', 'Eso se explica antes: releer da una sensación de seguridad.'], ['Para recomendar que solo se estudie con textos breves.', 'nomenciona', 'No recomienda un tipo de texto.']],
        ev: ['Conviene, sin embargo, no exagerar el resultado'], exp: 'La aclaración empieza con «no exagerar el resultado». El autor señala con quién y con qué se hizo el experimento.' },
      { sub: 'ln29', nivel: 'critico', tipo: 'grafico', d: 3, estilo: 'PAA', q: 'Alguien afirma: «Releer es siempre la mejor forma de estudiar». ¿Qué dato de la tabla lo desmiente?',
        o: [['A los 2 días: 54 % quienes releyeron y 68 % quienes escribieron.'], ['A los 5 minutos: 81 % quienes releyeron y 75 % quienes escribieron.', 'irrelevante', 'Este dato apoya la afirmación, porque aquí gana releer.'], ['Quienes releyeron pasaron del 81 % al 54 % en dos días.', 'irrelevante', 'Muestra que olvidaron, pero no lo compara con la otra forma de estudiar.'], ['Quienes escribieron de memoria pasaron del 75 % al 68 %.', 'irrelevante', 'Solo habla de un grupo. Falta compararlo con quienes releyeron.']],
        ev: ['cuando pasan los días, los papeles se invierten'], exp: 'Para desmentir «siempre la mejor» hace falta un caso en que otra forma dé más. A los 2 días, 68 es mayor que 54.' }
    ] });
})(typeof window !== 'undefined' ? window : globalThis);
