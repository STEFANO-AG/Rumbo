/* Rumbo · Verbal y Lenguaje · subtemas propios de la PAA vigente (College Board):
 *   ln28 (2.8) análisis literario: poemas y relatos · ln29 (2.9) textos con gráficos y tablas ·
 *   ln37 (3.7) Redacción de la PAA: quitar, decir en general, unir, agregar y decir de forma indirecta.
 * Las preguntas con texto están en len-textos-poemas.js, len-textos-graficos.js y len-textos-redaccion.js; aquí están la
 * clase, los errores, las tarjetas y los generadores. Frases y datos originales de Rumbo.
 */
(function (root) {
  'use strict';
  const RL = root.RLEN;
  if (!RL) { console.error('Rumbo: data-len-paa.js necesita len-motor.js antes en index.html.'); return; }
  const C = root.RLEN_C = root.RLEN_C || {};
  const { esc, mc, caja, cita } = RL;
  const S = (R, nopt, q, ok, no, x) => mc(R, nopt, Object.assign({ q, ops: [{ t: ok, ok: true }].concat(no.map(n => ({ t: n[0], tag: n[1], por: n[2] }))) }, x));
  const de = (R, a) => a[R.int(0, a.length - 1)];

  // =====================================================================================
  // 2.8 Análisis literario
  // =====================================================================================
  const FIG = {
    simil: ['Símil', 'compara dos cosas con una palabra como «como», «igual que» o «parece»', ['El bus rugía como un león con tos.', 'Sus manos estaban frías como la madrugada.', 'La noticia corrió igual que el fuego en la paja.', 'El patio vacío parecía un mar sin barcos.']],
    metafora: ['Metáfora', 'llama a una cosa con el nombre de otra, sin usar «como»', ['Su risa era una campana.', 'Los libros son ventanas abiertas.', 'El tiempo es un río sin orillas.', 'Tus consejos fueron mi brújula.']],
    persona: ['Personificación', 'da acciones o sentimientos humanos a una cosa o a un animal', ['La ventana se quejaba del viento.', 'El despertador me regañó tres veces.', 'La luna se asomó, curiosa, a la terraza.', 'La vieja puerta protestó al abrirse.']],
    hiperbole: ['Hipérbole', 'exagera una cantidad, un tamaño o una emoción', ['Te esperé mil años en la parada.', 'Tengo tanta hambre que me comería una vaca entera.', 'Lloró un océano la noche de la despedida.', 'Esa maleta pesa más que el mundo.']],
    paradoja: ['Paradoja', 'une dos ideas que parecen contrarias, pero que juntas tienen sentido', ['Cuanto más corro, más tarde llego.', 'En esa casa llena de gente me sentí más solo que nunca.', 'El silencio de la sala hacía un ruido enorme.', 'Perdió todo lo que tenía y se sintió, por fin, rico.']]
  };
  const FG = Object.keys(FIG);
  // Frase figurada → qué quiere decir.
  const SENT = [
    ['Tenía un nudo en la garganta.', 'Estaba a punto de llorar.', [['Se había tragado algo muy grande.', 'anzuelo', 'Toma «nudo» en su sentido común. Aquí es una imagen de la emoción.'], ['Llevaba una bufanda muy apretada.', 'anzuelo', 'El nudo no es real: es una sensación.'], ['Hablaba demasiado y sin parar.', 'opuesto', 'Con un nudo en la garganta cuesta hablar.']]],
    ['La ciudad despertó con hambre de lluvia.', 'Hacía mucho tiempo que no llovía.', [['La gente se quedó sin desayunar.', 'anzuelo', 'El «hambre» es de lluvia, no de comida.'], ['Había llovido durante toda la noche.', 'opuesto', 'Si tiene hambre de lluvia, es porque falta.'], ['En la ciudad se vendía poca comida.', 'anzuelo', 'La frase no habla de alimentos.']]],
    ['Sus palabras eran puñales envueltos en seda.', 'Decía cosas hirientes con un tono amable.', [['Hablaba de cuchillos y de telas finas.', 'anzuelo', 'Son imágenes: no son el tema de lo que decía.'], ['Gritaba e insultaba a todo el mundo.', 'parcial', 'Deja fuera la «seda»: el tono es suave.'], ['Decía siempre cosas agradables y sinceras.', 'opuesto', 'Los puñales indican que sus palabras hacían daño.']]],
    ['El examen era una montaña, y yo no llevaba zapatos.', 'El examen era difícil y yo no estaba preparado.', [['El examen se rindió en una zona de montaña.', 'anzuelo', 'La montaña es una imagen de la dificultad.'], ['Olvidé los zapatos el día del examen.', 'anzuelo', 'Los zapatos representan la preparación.'], ['El examen fue largo, pero muy sencillo.', 'opuesto', 'Subir una montaña sin zapatos no es sencillo.']]],
    ['Mi abuelo tiene un calendario de arrugas en la cara.', 'Se le notan los años en el rostro.', [['Tiene un calendario colgado cerca de su cama.', 'anzuelo', 'El calendario es una imagen del paso del tiempo.'], ['Recuerda todas las fechas importantes.', 'sobreinf', 'La frase habla de su cara, no de su memoria.'], ['Se enoja con facilidad con sus nietos.', 'nomenciona', 'La frase no habla de su carácter.']]],
    ['Esa noche el sueño no quiso venir a verme.', 'Esa noche no pude dormir.', [['Esa noche nadie fue a visitarme.', 'anzuelo', 'Quien no llegó fue el sueño, no una persona.'], ['Esa noche soñé con una visita.', 'opuesto', 'Si el sueño no vino, no soñó.'], ['Esa noche me dormí muy temprano.', 'opuesto', 'Dice lo contrario.']]],
    ['Las cuentas del mes le mordían los talones.', 'Le preocupaba no poder pagar sus deudas.', [['Le dolían los pies de tanto caminar.', 'anzuelo', 'Los talones son parte de la imagen.'], ['Un perro lo persiguió por la calle.', 'anzuelo', 'No hay un perro: lo que «muerde» son las cuentas.'], ['Le gustaba hacer cálculos cada mes.', 'nomenciona', 'La frase muestra apuro, no gusto.']]],
    ['Con esa noticia se le apagó la cara.', 'Se puso triste al oír la noticia.', [['Se quedó dormido al oír la noticia.', 'sobreinf', '«Apagarse» habla de la expresión, no de dormirse.'], ['Alguien apagó la luz de la sala.', 'anzuelo', 'Lo que se apaga es la cara, no una lámpara.'], ['Se alegró mucho al oír la noticia.', 'opuesto', 'Cuando alguien se alegra decimos que «se le ilumina» la cara.']]]
  ];
  const GEN = {
    lirico: ['Lírico', 'expresa emociones o imágenes, casi siempre en verso', ['Vuelve la tarde a mi ventana, / trae en los hombros la neblina, / y yo le guardo, como hermana, / un sitio tibio en la cocina.', 'Mar, si te cuento mi pena, / no se la digas al viento: / déjala escrita en la arena / y bórrala en un momento.']],
    narrativo: ['Narrativo', 'cuenta hechos que les pasan a unos personajes, con un narrador', ['Andrés cerró la tienda más temprano que de costumbre. Caminó tres cuadras, tocó el timbre de su hermano y, por primera vez en diez años, esperó a que le abrieran.', 'La carta llegó un martes. Marina la puso sobre la mesa, le dio la espalda y se dedicó a lavar los platos, como si el papel pudiera cansarse de esperar.']],
    dramatico: ['Dramático', 'está escrito para representarse: los personajes hablan y hay indicaciones de escena', ['ELENA. (Sin mirarlo). Ya guardé tus cosas. / TOMÁS. ¿Todas? / ELENA. Todas las que caben en una maleta. (Apaga la lámpara).', '(Una sala de espera. ROSA lee un periódico al revés). / GUARDIA. ¿A quién busca? / ROSA. A quien me encuentre primero.']]
  };
  const GK = Object.keys(GEN);

  C.ln28 = {
    objetivo: ['Distinguir verso, estrofa y rima, y reconocer si un texto es lírico, narrativo o dramático.', 'Reconocer símil, metáfora, personificación, hipérbole y paradoja, y explicar qué quieren decir.', 'Decir quién habla en un poema, qué siente y qué efecto busca.'],
    teoria: RL.clase({
      intro: 'En la parte de Lectura de la PAA hay poemas y relatos. No necesitas saber de autores ni de épocas. Necesitas tres cosas: ver cómo está hecho el texto, entender sus imágenes y decir qué transmite.',
      reglas: [
        { t: '1. Cómo está hecho', regla: 'Un <b>verso</b> es un renglón de un poema. Una <b>estrofa</b> es un grupo de versos separado de los demás por un espacio. Hay <b>rima</b> cuando los finales de dos versos suenan parecido.', si: ['«verano» y «mano» riman: terminan igual desde la vocal fuerte (-ano).', '«neblina» y «vida» riman solo en las vocales (i-a). Esa rima se llama asonante.'], nota: 'Si los versos no riman ni tienen una medida fija, se llaman versos libres.' },
        { t: '2. Qué género es', regla: GK.map(k => `<b>${GEN[k][0]}</b>: ${GEN[k][1]}`).join('. ') + '.' },
        { t: '3. Las cinco figuras que más sirven', regla: FG.map(k => `<b>${FIG[k][0]}</b>: ${FIG[k][1]}`).join('. ') + '.', si: ['Símil: «El bus rugía <b>como</b> un león con tos».', 'Metáfora: «Su risa <b>era</b> una campana».', 'Personificación: «La ventana <b>se quejaba</b> del viento».', 'Hipérbole: «Te esperé <b>mil años</b>».', 'Paradoja: «Cuanto <b>más corro</b>, <b>más tarde</b> llego».'] },
        { t: '4. Quién habla', regla: 'La voz que habla en un poema no siempre es el autor. Búscala en las palabras «yo», «mi» y «tú»: dicen quién habla y a quién.', si: ['«Mi abuela guarda el verano» → habla un nieto o una nieta.'] },
        { t: '5. Qué quiere decir', regla: 'Primero di qué dice la imagen. Después pregúntate qué tienen en común las dos cosas. Lo que tienen en común es lo que el poema quiere decir.', si: ['«El pajonal es tu esponja»: una esponja guarda agua y la suelta. El pajonal también.'] }
      ],
      cierre: 'Un poema no es un acertijo con respuesta secreta: la prueba siempre está en sus palabras.'
    }),
    ej: [[0, 3], ['ln28-t-v01-2', 1], ['ln28-t-v03-3', 1]],
    errores: ['Llamar metáfora a todo. Si aparece «como» o «parece», es un símil.', 'Confundir verso con estrofa: el verso es un renglón; la estrofa, un grupo de versos.', 'Tomar una imagen al pie de la letra.', 'Creer que quien habla en el poema es siempre el autor.', 'Elegir una interpretación bonita que ninguna palabra del poema apoya.'],
    tarjetas: FG.map(k => ({ id: 'l28-' + k, fr: '¿Qué es un' + (k === 'simil' ? ' símil' : 'a ' + FIG[k][0].toLowerCase()) + '?', re: [FIG[k][1].charAt(0).toUpperCase() + FIG[k][1].slice(1) + '.', 'Ejemplo: ' + FIG[k][2][0]] })).concat([
      { id: 'l28-verso', fr: 'Verso y estrofa', re: ['Verso: un renglón del poema.', 'Estrofa: un grupo de versos separado por un espacio.'] },
      { id: 'l28-asonante', fr: 'Rima consonante y asonante', re: ['Consonante: se repiten vocales y consonantes (verano, mano).', 'Asonante: solo se repiten las vocales (neblina, vida).'] }
    ]),
    preguntas: [
      { d: 1, nivel: 'literal', kind: 'concepto', estilo: 'PAA', tipoTxt: 'Literal · figura literaria', gen: (R, o) => {
        const k = de(R, FG), j = R.int(0, FIG[k][2].length - 1), no = FG.filter(x => x !== k).map(x => [FIG[x][0], 'figura', `Esa figura ${FIG[x][1]}. Aquí no ocurre eso.`]);
        return S(R, o.nopt, `<p>¿Qué figura literaria hay en esta frase?</p>${caja(esc(FIG[k][2][j]))}`, FIG[k][0], no, { nivel: 'literal', tipo: 'figura', exp: `Es ${k === 'simil' ? 'un símil' : 'una ' + FIG[k][0].toLowerCase()}: ${FIG[k][1]}.`, donde: 'busca primero si hay «como» o «parece»; si no, mira si exagera, si une ideas contrarias o si le da vida a una cosa.', key: `f28:${k}:${j}` });
      } },
      { d: 2, nivel: 'inferencial', kind: 'problema', estilo: 'PAA', tipoTxt: 'Inferencial · sentido de una imagen', gen: (R, o) => {
        const i = R.int(0, SENT.length - 1), [f, ok, no] = SENT[i];
        return S(R, o.nopt, `<p>¿Qué quiere decir esta frase?</p>${caja(esc(f))}`, ok, no, { nivel: 'inferencial', tipo: 'inferencia', exp: `La frase usa una imagen. En palabras directas: ${ok.charAt(0).toLowerCase() + ok.slice(1)}`, pide: 'di con palabras directas lo que la imagen quiere mostrar.', donde: 'en la palabra que no puede ser cierta al pie de la letra: ahí está la imagen.', key: `s28:${i}` });
      } },
      { d: 3, nivel: 'critico', kind: 'pasos', estilo: 'PAA', tipoTxt: 'Crítica · reconocer una figura', gen: (R, o) => {
        const k = de(R, FG), j = R.int(0, FIG[k][2].length - 1), otras = FG.filter(x => x !== k), js = otras.map(x => R.int(0, FIG[x][2].length - 1));
        return S(R, o.nopt, `<p>¿En cuál de estas frases hay ${k === 'simil' ? 'un símil' : 'una ' + FIG[k][0].toLowerCase()}?</p>`, esc(FIG[k][2][j]), otras.map((x, i) => [esc(FIG[x][2][js[i]]), 'figura', `Aquí hay ${x === 'simil' ? 'un símil' : 'una ' + FIG[x][0].toLowerCase()}: ${FIG[x][1]}.`]), { nivel: 'critico', tipo: 'figura', exp: `${k === 'simil' ? 'El símil' : 'La ' + FIG[k][0].toLowerCase()} ${FIG[k][1]}. Eso hace la frase ${cita(FIG[k][2][j])}.`, pide: `busca la frase que ${FIG[k][1]}.`, donde: 'lee cada frase y di qué hace: compara, exagera, da vida, une contrarios.', key: `r28:${k}:${j}:${js.join('')}` });
      } },
      { d: 1, nivel: 'literal', kind: 'concepto', estilo: 'PAA', tipoTxt: 'Literal · género literario', gen: (R, o) => {
        const k = de(R, GK), j = R.int(0, GEN[k][2].length - 1), no = GK.filter(x => x !== k).map(x => [GEN[x][0], 'tipotexto', `El género ${GEN[x][0].toLowerCase()} ${GEN[x][1]}. Este fragmento no.`]).concat([['Expositivo', 'tipotexto', 'Un texto expositivo explica un tema con datos. Este fragmento no.']]);
        return S(R, o.nopt, `<p>¿A qué género pertenece este fragmento?</p>${caja(GEN[k][2][j].split(' / ').map(esc).join('<br>'))}`, GEN[k][0], no, { nivel: 'literal', tipo: 'tipotexto', exp: `Es ${GEN[k][0].toLowerCase()}: ${GEN[k][1]}.`, pide: 'di qué hace el fragmento: expresar una emoción, contar unos hechos o presentar una escena para actuar.', donde: 'mira la forma: ¿versos?, ¿un narrador?, ¿nombres antes de cada diálogo?', key: `g28:${k}:${j}` });
      } }
    ]
  };

  // =====================================================================================
  // 2.9 Textos con gráficos y tablas
  // =====================================================================================
  const TAB = [
    { t: 'Asistentes al taller de ciencias', u: 'personas', f: ['Lunes', 'Miércoles', 'Viernes', 'Sábado'], el: 'el día', a: 12, b: 60 },
    { t: 'Árboles sembrados por cada curso', u: 'árboles', f: ['Octavo', 'Noveno', 'Décimo', 'Primero'], el: 'el curso', a: 20, b: 95 },
    { t: 'Botellas recicladas por barrio', u: 'botellas', f: ['El Mirador', 'San Blas', 'La Loma', 'Los Pinos'], el: 'el barrio', a: 110, b: 480 },
    { t: 'Horas de estudio de Valeria', u: 'horas', f: ['Enero', 'Febrero', 'Marzo', 'Abril'], el: 'el mes', a: 18, b: 64 }
  ];
  function tabla(R) {
    const i = R.int(0, TAB.length - 1), T = TAB[i], v = [];
    let guard = 0;
    while (v.length < 4 && guard++ < 200) { const x = R.int(T.a, T.b); if (v.every(y => Math.abs(x - y) >= 4)) v.push(x); }
    if (v.length < 4) return null;
    const html = RL.grafico({ tipo: R.int(0, 1) ? 'tabla' : 'barras', titulo: T.t, unidad: 'Cantidad de ' + T.u + '.', cab: ['', T.u.charAt(0).toUpperCase() + T.u.slice(1)], filas: T.f.map((f, k) => [f, v[k]]), datos: T.f.map((f, k) => [f, v[k]]), nota: 'Datos inventados para este ejercicio.' });
    return { i, T, v, html };
  }
  C.ln29 = {
    objetivo: ['Leer un dato en una tabla o en un gráfico de barras: título, unidad, fila y columna.', 'Comparar datos: cuánto más, cuánto menos, cuándo sube y cuándo baja.', 'Decidir si un gráfico apoya, contradice o no alcanza para probar lo que dice un texto.'],
    teoria: RL.clase({
      intro: 'Algunos textos de la PAA traen una tabla o un gráfico. Las preguntas piden un dato, una comparación o ver si el texto y el gráfico dicen lo mismo. No hacen falta cálculos largos: hace falta mirar con orden.',
      reglas: [
        { t: '1. Lee el título y la unidad', regla: 'El título dice de qué son los datos. La unidad dice qué se cuenta: personas, litros, porcentajes.', no: ['Mirar primero la barra más alta sin saber qué mide.'] },
        { t: '2. Ubica la fila y la columna', regla: 'En una tabla, el dato está donde se cruzan la fila y la columna que pide la pregunta. Sigue la fila con el dedo.', si: ['«¿Cuánto gasta la ducha común en 10 minutos?» → fila «10 minutos», columna «Ducha común».'] },
        { t: '3. «Cuánto más» es una resta', regla: '«¿Cuántos hubo?» pide un dato. «¿Cuántos <b>más</b>?» pide la diferencia entre dos datos.', si: ['Febrero 130 y mayo 220: en mayo hubo 220 − 130 = 90 más.'] },
        { t: '4. Compara con lo que dice el texto', regla: 'Convierte la frase del texto en una pregunta para el gráfico. Revisa <b>todos</b> los datos que la frase menciona.', si: ['«Los préstamos subieron cada mes»: enero 40, febrero 60, marzo 30. En marzo bajaron, así que la tabla no apoya la frase.'] },
        { t: '5. El gráfico no dice por qué', regla: 'Un gráfico muestra <b>qué</b> pasó. La causa la explica el texto. Si el texto tampoco la da, no la puedes afirmar.' }
      ],
      cierre: 'Antes de marcar, vuelve al gráfico y pon el dedo sobre el número que prueba tu respuesta.'
    }),
    ej: [[0, 2], [1, 4], ['ln29-t-g01-3', 1]],
    errores: ['Leer la fila o la columna de al lado.', 'Dar el total cuando piden «cuántos más».', 'Mirar solo el primer y el último dato cuando el texto dice «cada mes».', 'Inventar la causa de un cambio que el gráfico solo muestra.', 'No fijarse en la unidad: no es lo mismo 60 personas que 60 %.'],
    tarjetas: [
      { id: 'l29-orden', fr: 'Cómo leer una tabla o un gráfico', re: ['1) Título y unidad. 2) Fila y columna. 3) El dato que piden. 4) ¿Dice lo mismo que el texto?'] },
      { id: 'l29-mas', fr: '«¿Cuántos hubo?» y «¿cuántos más hubo?»', re: ['El primero pide un dato.', 'El segundo pide una resta.'] },
      { id: 'l29-causa', fr: '¿Un gráfico explica la causa?', re: ['No. Muestra qué pasó. La causa la da el texto, si la da.'] }
    ],
    preguntas: [
      { d: 1, nivel: 'literal', kind: 'concepto', estilo: 'PAA', tipoTxt: 'Literal · leer un dato', gen: (R, o) => {
        const x = tabla(R); if (!x) return null;
        const { T, v } = x, max = R.int(0, 1), ord = [0, 1, 2, 3].sort((a, b) => (max ? v[b] - v[a] : v[a] - v[b])), k = ord[0];
        return S(R, o.nopt, `${x.html}<p>¿Cuál es ${T.el} con ${max ? 'más' : 'menos'} ${T.u}?</p>`, T.f[k], ord.slice(1).map(j => [T.f[j], 'grafico', `Tiene ${v[j]}, y ${T.f[k]} tiene ${v[k]}.`]), { nivel: 'literal', tipo: 'grafico', exp: `El número ${max ? 'mayor' : 'menor'} es ${v[k]}, y corresponde a ${T.f[k]}.`, donde: 'en los números de la tabla o al final de cada barra.', key: `t29a:${x.i}:${max}:${v.join('.')}` });
      } },
      { d: 2, nivel: 'inferencial', kind: 'problema', estilo: 'PAA', tipoTxt: 'Inferencial · comparar datos', gen: (R, o) => {
        const x = tabla(R); if (!x) return null;
        const { T, v } = x; let a = R.int(0, 3), b = (a + R.int(1, 3)) % 4; if (v[a] < v[b]) [a, b] = [b, a];
        const ok = v[a] - v[b], c = [[v[a], `Es el dato de ${T.f[a]}, no la diferencia.`], [v[a] + v[b], 'Es la suma. «Cuántos más» pide una resta.'], [v[b], `Es el dato de ${T.f[b]}, no la diferencia.`]];
        if (new Set([ok].concat(c.map(z => z[0]))).size < 4) return null;
        return S(R, o.nopt, `${x.html}<p>¿Cuál es la diferencia entre ${T.f[a]} y ${T.f[b]}?</p>`, String(ok), c.map(z => [String(z[0]), 'grafico', z[1]]), { nivel: 'inferencial', tipo: 'grafico', exp: `${T.f[a]} tiene ${v[a]} y ${T.f[b]} tiene ${v[b]}. La diferencia es ${v[a]} − ${v[b]} = ${ok}.`, pide: 'resta el dato menor del mayor.', donde: `en los datos de ${T.f[a]} y ${T.f[b]}.`, key: `t29b:${x.i}:${a}${b}:${v.join('.')}` });
      } },
      { d: 3, nivel: 'critico', kind: 'pasos', estilo: 'PAA', tipoTxt: 'Crítica · ¿el gráfico lo apoya?', gen: (R, o) => {
        const x = tabla(R); if (!x) return null;
        const { T, v } = x, ord = [0, 1, 2, 3].sort((a, b) => v[b] - v[a]), f = T.f, [p, q, r, s] = ord;
        const suma = v[r] + v[s];
        const ok = suma > v[p] ? `${f[r]} y ${f[s]} juntos superan a ${f[p]}.` : suma < v[p] ? `${f[p]} supera a ${f[r]} y ${f[s]} juntos.` : null;
        if (!ok) return null;
        return S(R, o.nopt, `${x.html}<p>¿Qué afirmación se puede comprobar con estos datos?</p>`, ok, [
          [`${f[q]} tiene más ${T.u} que ${f[p]}.`, 'grafico', `${f[q]} tiene ${v[q]} y ${f[p]} tiene ${v[p]}.`],
          [`${f[s]} tiene menos ${T.u} por falta de interés.`, 'sobreinf', 'Los datos muestran que tiene menos, pero no dicen por qué.'],
          [`La próxima vez, ${f[p]} volverá a tener la cifra más alta.`, 'sobreinf', 'Los datos muestran lo que pasó, no lo que pasará.']
        ], { nivel: 'critico', tipo: 'grafico', exp: `${f[r]} y ${f[s]} suman ${v[r]} + ${v[s]} = ${suma}. ${f[p]} tiene ${v[p]}. Con eso se comprueba la afirmación.`, pide: 'busca la única afirmación que sale de los números, sin inventar causas ni adivinar el futuro.', donde: 'en los cuatro datos: comprueba cada opción con ellos.', key: `t29c:${x.i}:${v.join('.')}` });
      } }
    ]
  };

  // =====================================================================================
  // 3.7 Redacción de la PAA
  // =====================================================================================
  // Mini segmentos: [oraciones, índice de la que sobra, índice de la que repite, distractores imposibles por ambiguos se evitan solos]
  const SOBRA = [
    [['La panadería abre a las cinco de la mañana.', 'A esa hora ya huele a pan en toda la cuadra.', 'El local empieza a atender al público a las cinco.', 'Los primeros clientes son los choferes de los buses.'], 2, 0],
    [['Las ballenas jorobadas llegan a la costa del Ecuador a mediados de año.', 'Vienen desde aguas muy frías, cerca de la Antártida.', 'En la costa ecuatoriana nacen muchas de sus crías.', 'Su viaje empieza en las aguas heladas cercanas a la Antártida.'], 3, 1],
    [['Lucía guarda cada moneda que recibe de vuelto.', 'Mete en un frasco todas las monedas del vuelto.', 'Con ese dinero quiere comprar una bicicleta.', 'Ya reunió casi la mitad de lo que cuesta.'], 1, 0],
    [['El puente se cerró por reparaciones.', 'Los buses deben dar una vuelta de seis kilómetros.', 'El arreglo durará tres semanas.', 'No se puede pasar por el puente, porque lo están reparando.'], 3, 0],
    [['El colibrí mueve las alas decenas de veces por segundo.', 'Ese movimiento le permite quedarse quieto en el aire.', 'Así puede tomar el néctar sin posarse en la flor.', 'Gracias a ese aleteo se mantiene inmóvil mientras vuela.'], 3, 1],
    [['La biblioteca del colegio estrenó una sala de lectura.', 'Tiene mesas grandes y mucha luz.', 'Es un espacio iluminado, con mesas amplias.', 'Los sábados hay un club de cuentos.'], 2, 1],
    [['Diego practica guitarra cada noche.', 'Sus vecinos ya se saben las canciones.', 'El viernes tocará por primera vez en público.', 'Todas las noches, Diego ensaya con su guitarra.'], 3, 0],
    [['El reciclaje empieza en casa.', 'Hay que separar el papel, el vidrio y el plástico.', 'Los envases deben ir limpios.', 'El papel, el plástico y el vidrio se ponen por separado.'], 3, 1]
  ];
  const GENE = [
    ['En la feria venden mangos, papayas, piñas y guineos.', 'En la feria venden frutas.', [['En la feria venden mangos.', 'falta', 'Es solo una de las frutas.'], ['En la feria venden alimentos sanos y baratos.', 'agrega', 'No se habla de precio ni de salud.'], ['En la feria venden verduras.', 'contradice', 'Mangos, papayas, piñas y guineos son frutas.']]],
    ['Mi abuela sabe coser, tejer y bordar.', 'Mi abuela sabe hacer labores con hilo.', [['Mi abuela sabe tejer.', 'falta', 'Deja fuera coser y bordar.'], ['Mi abuela vende la ropa que hace.', 'agrega', 'No se dice que la venda.'], ['Mi abuela sabe hacer de todo.', 'amplia', 'Es demasiado amplio: solo se nombran labores con hilo.']]],
    ['El lunes llovió, el martes granizó y el miércoles hubo neblina.', 'Los primeros días de la semana tuvieron mal tiempo.', [['El lunes estuvo lluvioso.', 'falta', 'Solo recoge un día.'], ['Toda la semana tuvo mal tiempo.', 'agrega', 'Solo se habla de tres días.'], ['La lluvia causó daños en la ciudad.', 'agrega', 'No se habla de daños.']]],
    ['Sofía lee novelas en el bus, en la fila del banco y hasta en el ascensor.', 'Sofía aprovecha cualquier momento para leer.', [['Sofía lee en el bus.', 'falta', 'Es solo uno de los lugares.'], ['Sofía lee más que sus amigas.', 'agrega', 'No se la compara con nadie.'], ['Sofía lee para sacar buenas notas.', 'agrega', 'No se dice para qué lee.']]],
    ['En el recreo unos juegan fútbol, otros conversan y otros terminan un deber.', 'En el recreo cada uno hace algo distinto.', [['En el recreo se juega fútbol.', 'falta', 'Deja fuera a los otros grupos.'], ['En el recreo todos descansan.', 'contradice', 'Algunos terminan un deber.'], ['El recreo dura muy poco.', 'agrega', 'No se habla de cuánto dura.']]],
    ['Para el viaje empacó un abrigo, guantes, un gorro de lana y botas.', 'Se preparó para un lugar frío.', [['Empacó un abrigo para el viaje.', 'falta', 'Nombra solo una cosa.'], ['Se preparó para un viaje muy largo.', 'agrega', 'La ropa indica el clima, no la duración.'], ['Se preparó para ir a la playa.', 'contradice', 'Nadie lleva guantes y gorro de lana a la playa.']]],
    ['El doctor le pidió dormir ocho horas, comer verduras y caminar cada día.', 'El doctor le pidió cuidar sus hábitos.', [['El doctor le pidió dormir más.', 'falta', 'Deja fuera la comida y las caminatas.'], ['El doctor le recetó un medicamento.', 'agrega', 'Ninguna indicación es un medicamento.'], ['El doctor le dijo que está grave.', 'agrega', 'No se habla de una enfermedad.']]],
    ['El vuelo se retrasó, perdieron una maleta y el hotel no tenía su reserva.', 'El viaje empezó con varios problemas.', [['El vuelo salió tarde.', 'falta', 'Es solo uno de los problemas.'], ['Cancelaron el viaje a última hora.', 'agrega', 'No se dice que lo cancelaran.'], ['El hotel era caro y malo.', 'agrega', 'No se habla del precio ni de la calidad.']]]
  ];
  const UNE = [
    [['El volcán Cotopaxi tiene un glaciar en la cima.', 'El glaciar pierde hielo cada año.', 'De ese hielo depende parte del agua de la zona.'], 'El glaciar del Cotopaxi, que da parte del agua de la zona, pierde hielo cada año.', [['El Cotopaxi es un volcán con un glaciar en la cima que pierde hielo.', 'falta', 'Falta la idea del agua.'], ['El glaciar del Cotopaxi desaparecerá y la zona se quedará sin agua.', 'agrega', 'Las oraciones no dicen que vaya a desaparecer.'], ['El Cotopaxi pierde hielo cada año porque la zona usa demasiada agua.', 'causainv', 'No se dice que el uso del agua sea la causa.']]],
    [['Karla trabaja por las mañanas.', 'Por las tardes estudia Enfermería.', 'Duerme poco, pero no piensa rendirse.'], 'Aunque trabaja, estudia Enfermería y duerme poco, Karla no piensa rendirse.', [['Karla trabaja por las mañanas y estudia Enfermería por las tardes.', 'falta', 'Falta que duerme poco y que no se rinde.'], ['Karla duerme poco porque no le gusta su trabajo ni su carrera.', 'agrega', 'No se dice que no le gusten.'], ['Karla dejó su trabajo para poder estudiar Enfermería y dormir más.', 'contradice', 'Sigue trabajando y duerme poco.']]],
    [['La bicicleta no gasta combustible.', 'Ocupa poco espacio en la calle.', 'Además, mantiene en forma a quien la usa.'], 'La bicicleta ahorra combustible y espacio, y además hace bien a la salud.', [['La bicicleta no gasta combustible y ocupa poco espacio en la calle.', 'falta', 'Falta el beneficio para quien la usa.'], ['La bicicleta es el transporte más rápido, barato y sano de la ciudad.', 'agrega', 'No se habla de rapidez ni se la compara con todos.'], ['La bicicleta ocupa poco espacio, pero cansa mucho a quien la usa.', 'agrega', 'No se dice que canse: se dice que mantiene en forma.']]],
    [['El examen dura noventa minutos.', 'Tiene treinta preguntas.', 'Las respuestas incorrectas no restan.'], 'El examen tiene treinta preguntas para noventa minutos, y los errores no restan.', [['El examen tiene treinta preguntas y dura una hora y media.', 'falta', 'Falta que los errores no restan.'], ['El examen da tres minutos por pregunta y castiga cada error.', 'contradice', 'Los errores no restan.'], ['El examen es largo, así que conviene dejar preguntas en blanco.', 'agrega', 'No se da ese consejo.']]],
    [['En el siglo XIX, muchos viajeros dibujaban los paisajes que visitaban.', 'La fotografía era cara y difícil de transportar.', 'Hoy esos dibujos ayudan a estudiar cómo ha cambiado la naturaleza.'], 'Como la fotografía era cara y difícil de llevar, los viajeros del siglo XIX dibujaban paisajes que hoy sirven para estudiar los cambios de la naturaleza.', [['En el siglo XIX, los viajeros dibujaban los paisajes que visitaban, porque la fotografía era cara y difícil de transportar en los viajes.', 'falta', 'Falta para qué sirven hoy.'], ['En el siglo XIX no existía la fotografía, y por eso los viajeros dibujaban paisajes que ahora ayudan a estudiar la naturaleza.', 'contradice', 'Existía, pero era cara y difícil de transportar.'], ['Los viajeros del siglo XIX dibujaban los paisajes para que los científicos de hoy estudiaran los cambios de la naturaleza.', 'causainv', 'Ese es el uso actual, no la razón por la que los hacían.']]],
    [['El café llegó tarde al Ecuador.', 'Se adaptó bien a la Costa y a la Sierra.', 'Hoy lo cultivan miles de familias.'], 'El café llegó tarde al Ecuador, pero se adaptó bien y hoy lo cultivan miles de familias.', [['El café llegó tarde al Ecuador y se adaptó bien a la Costa y a la Sierra.', 'falta', 'Falta lo que pasa hoy.'], ['El café es el cultivo más importante del Ecuador desde hace siglos.', 'agrega', 'No se dice que sea el más importante.'], ['El café llegó tarde al Ecuador porque no se adaptaba bien a la Sierra.', 'causainv', 'Las oraciones dicen que se adaptó bien.']]]
  ];
  const INDI = [
    ['Tomás está nervioso', 'Tomás dobló y desdobló el papel hasta romperlo.', [['Tomás está muy nervioso esta mañana.', 'directa', 'Nombra el nerviosismo.'], ['Tomás se recostó en la silla y bostezó.', 'opuesto', 'Muestra a alguien tranquilo.'], ['Tomás guardó el papel en el bolsillo.', 'noresponde', 'El gesto no deja ver cómo se siente.']]],
    ['hace mucho calor', 'Los perros dormían pegados a la única pared con sombra.', [['Esa tarde hacía un calor terrible.', 'directa', 'Nombra el calor.'], ['La gente caminaba rápido, frotándose las manos.', 'opuesto', 'Muestra frío.'], ['Los perros del barrio ladraban a los autos.', 'noresponde', 'No dice nada del clima.']]],
    ['la casa lleva años vacía', 'Las arañas habían cosido la puerta con el marco.', [['Hace años que nadie vive en la casa.', 'directa', 'Lo dice con todas sus letras.'], ['En la cocina todavía humeaba una taza de café.', 'opuesto', 'Muestra que hay alguien.'], ['La casa tenía dos pisos y un balcón verde.', 'noresponde', 'Describe la casa, no el tiempo que lleva vacía.']]],
    ['Elisa es muy puntual', 'Cuando Elisa llega, el portero ajusta su reloj.', [['Elisa llega siempre a la hora exacta.', 'directa', 'Lo dice sin rodeos.'], ['Cuando Elisa llega, los demás ya van por el postre.', 'opuesto', 'Muestra a alguien que llega tarde.'], ['Elisa saluda al portero por su nombre.', 'noresponde', 'Habla de su trato, no de la hora.']]],
    ['el equipo estaba triste por la derrota', 'En el bus de regreso nadie pidió música.', [['El equipo volvió triste por haber perdido.', 'directa', 'Nombra la tristeza.'], ['En el bus de regreso cantaron hasta quedarse sin voz.', 'opuesto', 'Muestra alegría.'], ['El bus de regreso salió a las nueve.', 'noresponde', 'Es un dato de la hora.']]],
    ['don Pedro es tacaño', 'Don Pedro seca las bolsitas de té para usarlas otra vez.', [['Don Pedro es la persona más tacaña del edificio.', 'directa', 'Nombra el defecto.'], ['Don Pedro invita el almuerzo cada domingo.', 'opuesto', 'Muestra generosidad.'], ['Don Pedro toma té todas las tardes.', 'noresponde', 'Es una costumbre que no dice nada del dinero.']]],
    ['Ana estudió toda la noche', 'Al amanecer, Ana tenía tinta en los dedos y tres tazas vacías en la mesa.', [['Ana pasó toda la noche estudiando.', 'directa', 'Lo dice con todas sus letras.'], ['Al amanecer, Ana abrió los ojos y encontró el libro cerrado.', 'opuesto', 'Muestra que durmió.'], ['Ana estudia en una mesa junto a la ventana.', 'noresponde', 'Dice dónde estudia, no cuánto estudió.']]],
    ['el restaurante tiene mucho éxito', 'Los clientes esperan su turno sentados en la vereda.', [['El restaurante tiene muchísimo éxito.', 'directa', 'Lo dice sin rodeos.'], ['El mesero se sabe de memoria el vuelo de una mosca.', 'opuesto', 'Muestra un lugar sin clientes.'], ['El restaurante sirve sopa los lunes.', 'noresponde', 'Es un dato del menú.']]]
  ];
  C.ln37 = {
    objetivo: ['Encontrar la oración que repite algo y quitarla sin perder información.', 'Decir en general lo que dicen una o varias oraciones, y unir varias ideas en una sola frase.', 'Elegir una oración que enriquezca el texto y otra que diga algo de forma indirecta.'],
    teoria: RL.clase({
      intro: 'En la parte de Redacción de la PAA no escribes. Lees un texto con las oraciones numeradas y decides cómo mejorarlo. Las preguntas repiten cinco operaciones. Si sabes cuál te piden, ya sabes qué buscar.',
      reglas: [
        { t: '1. Quitar lo que sobra', regla: 'Sobra la oración que <b>repite</b> con otras palabras lo que otra ya dijo. Quítala y pregúntate: ¿se perdió algún dato?', si: ['«Se llena los fines de semana» y «Hay mucha gente los sábados y los domingos» dicen lo mismo: una sobra.'], no: ['Quitar la más corta. Una oración corta puede ser la única que da un dato.'] },
        { t: '2. Decirlo en general', regla: 'Busca una frase que <b>cubra todo</b> lo que se nombra y <b>nada más</b>.', si: ['«Mangos, papayas y piñas» → «frutas».'], no: ['«Mangos» deja cosas fuera.', '«Frutas baratas» agrega algo que no se dijo.'] },
        { t: '3. Unir ideas', regla: 'Haz una lista de las ideas. La opción correcta las tiene <b>todas</b>, con la relación correcta entre ellas, y no inventa ninguna.', no: ['Elegir la opción más larga porque parece más completa.'] },
        { t: '4. Agregar con estilo', regla: 'La oración nueva debe hacer <b>más vivo</b> el texto. Suele traer una comparación, una metáfora o una imagen. No repite ni contradice.', si: ['«Los pasillos parecen un río lento de canastas».'], no: ['«Los pasillos miden dos metros»: es un dato, no una imagen.'] },
        { t: '5. Decirlo de forma indirecta', regla: 'La idea se <b>muestra</b> con un gesto, una escena o un detalle. No se nombra.', si: ['Nervioso → «Dobló y desdobló el papel hasta romperlo».'], no: ['«Estaba nervioso»: lo dice directamente.'] }
      ],
      cierre: 'Antes de mirar las opciones, pregúntate cuál de las cinco operaciones te piden: quitar, generalizar, unir, agregar o mostrar.'
    }),
    ej: [['ln37-t-xr1-1', 1], ['ln37-t-xr1-2', 1], ['ln37-t-xr1-3', 1], ['ln37-t-xr1-4', 1], ['ln37-t-xr1-5', 1]],
    errores: ['Quitar la oración más corta o la menos interesante, en vez de la que repite.', 'Al generalizar, quedarse con un ejemplo o agregar algo que no se dijo.', 'Al unir, elegir la opción más larga sin revisar que tenga todas las ideas.', 'Al agregar, elegir un dato cuando piden enriquecer el estilo.', 'Al decirlo de forma indirecta, elegir la opción que nombra la idea.'],
    tarjetas: [
      { id: 'l37-quitar', fr: 'PAA: ¿qué oración se puede quitar?', re: ['La que repite lo que otra ya dijo. Prueba: quítala y mira si se pierde un dato.'] },
      { id: 'l37-general', fr: 'PAA: «recoge mejor el contenido general»', re: ['Una frase que cubra todo lo que se nombra y nada más.'] },
      { id: 'l37-unir', fr: 'PAA: «une o integra mejor las ideas»', re: ['Haz la lista de ideas. La correcta las tiene todas y no agrega ninguna.'] },
      { id: 'l37-estilo', fr: 'PAA: «enriquece el estilo»', re: ['Busca una imagen o una comparación que no repita ni contradiga.'] },
      { id: 'l37-indirecta', fr: 'PAA: «expresa de forma indirecta»', re: ['Muestra la idea con un gesto o una escena. Si la nombra, ya no es indirecta.'] }
    ],
    preguntas: [
      { d: 1, nivel: 'identificacion', kind: 'concepto', estilo: 'PAA', tipoTxt: 'Redacción · quitar lo que sobra', gen: (R, o) => {
        const i = R.int(0, SOBRA.length - 1), [ors, sobra, rep] = SOBRA[i];
        return S(R, o.nopt, `${RL.parrafoNum(ors)}<p>¿Qué cambio quita lo que sobra sin perder información?</p>`, `Quitar la oración ${sobra + 1}`, ors.map((x, j) => j).filter(j => j !== sobra && j !== rep).map(j => [`Quitar la oración ${j + 1}`, 'haceFalta', 'Es la única que da ese dato.']).concat([['No quitar ninguna oración', 'repite', `Las oraciones ${Math.min(rep, sobra) + 1} y ${Math.max(rep, sobra) + 1} dicen lo mismo.`]]), { nivel: 'identificacion', tipo: 'omitir', exp: `Las oraciones ${Math.min(rep, sobra) + 1} y ${Math.max(rep, sobra) + 1} dicen lo mismo: ${cita(ors[Math.min(rep, sobra)])} y ${cita(ors[Math.max(rep, sobra)])}. Con una es suficiente.`, donde: 'compara las oraciones de dos en dos y busca dos que digan lo mismo.', key: `o37:${i}` });
      } },
      { d: 2, nivel: 'correccion', kind: 'problema', estilo: 'PAA', tipoTxt: 'Redacción · decirlo en general', gen: (R, o) => {
        const i = R.int(0, GENE.length - 1), [f, ok, no] = GENE[i];
        return S(R, o.nopt, `<p>¿Qué opción recoge mejor el contenido general de esta oración?</p>${caja(esc(f))}`, ok, no, { nivel: 'correccion', tipo: 'general', exp: `La oración nombra varias cosas. ${cita(ok)} las cubre a todas y no agrega nada.`, donde: 'en lo que tienen en común las cosas que se nombran.', key: `g37:${i}` });
      } },
      { d: 3, nivel: 'aplicacion', kind: 'pasos', estilo: 'PAA', tipoTxt: 'Redacción · unir ideas', gen: (R, o) => {
        const i = R.int(0, UNE.length - 1), [ors, ok, no] = UNE[i];
        return S(R, o.nopt, `${RL.parrafoNum(ors)}<p>¿Qué opción une mejor las tres oraciones?</p>`, ok, no, { nivel: 'aplicacion', tipo: 'integrar', exp: 'Haz la lista: cada oración da una idea. Esta opción tiene las tres y no inventa otra.', donde: 'marca cada idea del segmento cuando la encuentres en la opción.', key: `u37:${i}` });
      } },
      { d: 2, nivel: 'aplicacion', kind: 'pasos', estilo: 'PAA', tipoTxt: 'Redacción · decirlo de forma indirecta', gen: (R, o) => {
        const i = R.int(0, INDI.length - 1), [idea, ok, no] = INDI[i];
        return S(R, o.nopt, `<p>¿Qué opción expresa mejor, de forma indirecta, que ${esc(idea)}?</p>`, ok, no, { nivel: 'aplicacion', tipo: 'indirecta', exp: `${cita(ok)} deja ver la idea sin nombrarla.`, donde: 'descarta primero la opción que nombra la idea; después, busca el gesto o la escena que la muestra.', key: `i37:${i}` });
      } }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
