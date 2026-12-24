/* Rumbo · Verbal y Lenguaje · Unidad 3 (parte A): puntuación (3.3), concordancia (3.4), mejorar oraciones (3.5)
 * y completar oraciones (3.6). Contenido original para Rumbo.
 * Norma: Ortografía de la lengua española (2010), Nueva gramática (2009) y Diccionario panhispánico de dudas (2005).
 * Solo se usan errores CLAROS según la norma. Se evitan a propósito los casos con variación admitida: sustantivos
 * colectivos o cuantificadores con complemento («la mayoría de los…», «un grupo de…»), sujetos coordinados pospuestos,
 * comas optativas (después de un complemento breve al inicio, antes de «pero» en oraciones cortas, enumeraciones
 * complejas con punto y coma), «le» por «les» (solo se enseña como forma recomendada) y relativos que pueden ser
 * especificativos o explicativos (solo se usan con nombres propios, donde el inciso es obligatorio).
 * Formato de cada plantilla: { d, nivel, kind, tipoTxt, estilo, soloPAA (reconocer errores: 5 opciones), gen(R, {nopt}) }.
 */
(function (root) {
  'use strict';
  const RL = root.RLEN, C = root.RLEN_C = root.RLEN_C || {};
  if (!RL) return;
  const esc = RL.esc;
  const pick = (R, a) => a[R.int(0, a.length - 1)];
  // «Elige la oración correcta»: e = { ok: 'oración', no: [[oración, etiqueta, por qué], …] }
  function elegir(R, nopt, id, lista, o) {
    const i = R.int(0, lista.length - 1), e = lista[i];
    const ops = [{ t: esc(e.ok), ok: true }].concat(e.no.map(x => ({ t: RL.mal(x[0]), tag: x[1], por: x[2] || '' })));
    return RL.mc(R, nopt, Object.assign({
      q: `<p>${o.enun}</p>`, ops, nivel: o.nivel || 'aplicacion', tipo: o.tipo || 'regla', tipoTxt: o.tipoTxt,
      exp: (o.exp ? o.exp(e) : '') + (e.pen ? '' : ''), extraSol: e.pen ? RL.esfero(e.pen) : '', pide: o.pide, donde: o.donde, key: id + ':' + i
    }, o.extra || {}));
  }

  // =====================================================================================
  // 3.3 Signos de puntuación
  // =====================================================================================
  const P_ELIGE = [
    { ok: 'Quito, la capital del Ecuador, está a más de 2800 metros de altura.', no: [
      ['Quito, la capital del Ecuador está a más de 2800 metros de altura.', 'comainc', 'Falta la coma que cierra el inciso «la capital del Ecuador».'],
      ['Quito la capital del Ecuador, está a más de 2800 metros de altura.', 'comainc', 'Falta la coma que abre el inciso y queda una coma entre el sujeto y el verbo.'],
      ['Quito, la capital del Ecuador, está, a más de 2800 metros de altura.', 'punto', 'Sobra la coma entre «está» y su complemento.'],
      ['Quito la capital del Ecuador está a más de 2800 metros, de altura.', 'punto', 'Faltan las comas del inciso y sobra la coma dentro de «2800 metros de altura».']] },
    { ok: 'Los estudiantes que terminaron el proyecto recibieron un certificado.', no: [
      ['Los estudiantes que terminaron el proyecto, recibieron un certificado.', 'comasuj', 'La coma separa el sujeto («Los estudiantes que terminaron el proyecto») de su verbo.'],
      ['Los estudiantes, que terminaron el proyecto recibieron un certificado.', 'comainc', 'Abre un inciso que nunca se cierra.'],
      ['Los estudiantes que terminaron, el proyecto recibieron un certificado.', 'punto', 'Separa «terminaron» de su complemento «el proyecto».'],
      ['Los estudiantes que terminaron el proyecto recibieron, un certificado.', 'punto', 'Separa el verbo de su complemento directo.']] },
    { ok: '¿Vienes con nosotros al museo, Pedro?', no: [
      ['¿Vienes con nosotros al museo Pedro?', 'comavoc', 'Falta la coma que separa el vocativo «Pedro».'],
      ['Vienes con nosotros al museo, Pedro?', 'apertura', 'Falta el signo de apertura «¿».'],
      ['¿Vienes con nosotros al museo, Pedro.', 'punto', 'Se abrió una pregunta y falta el signo de cierre «?».'],
      ['¿Vienes, con nosotros al museo Pedro?', 'comavoc', 'La coma está mal ubicada y falta la del vocativo.']] },
    { ok: 'En el mercado compramos papas, cebollas, tomates y aguacates.', no: [
      ['En el mercado compramos papas, cebollas, tomates, y aguacates.', 'comay', 'En una enumeración simple no va coma antes de la «y».'],
      ['En el mercado compramos: papas, cebollas, tomates y aguacates.', 'dospuntos', 'Los dos puntos quedan entre el verbo y su complemento.'],
      ['En el mercado compramos papas cebollas, tomates y aguacates.', 'comaenum', 'Falta la coma entre «papas» y «cebollas».'],
      ['En el mercado compramos papas, cebollas tomates y aguacates.', 'comaenum', 'Falta la coma entre «cebollas» y «tomates».']] },
    { ok: 'Sin embargo, el equipo no se rindió hasta el último minuto.', no: [
      ['Sin embargo el equipo no se rindió hasta el último minuto.', 'comacon', 'Falta la coma después del conector «sin embargo».'],
      ['Sin embargo, el equipo, no se rindió hasta el último minuto.', 'comasuj', 'Sobra la coma entre el sujeto «el equipo» y el verbo.'],
      ['Sin, embargo el equipo no se rindió hasta el último minuto.', 'punto', 'La coma parte el conector «sin embargo».'],
      ['Sin embargo; el equipo no se rindió hasta el último minuto.', 'punto', 'Después de un conector al inicio va coma, no punto y coma.']] },
    { ok: 'Para el viaje necesitas tres cosas: pasaporte, boleto y dinero.', no: [
      ['Para el viaje necesitas tres cosas pasaporte, boleto y dinero.', 'dospuntos', 'Faltan los dos puntos que anuncian la enumeración.'],
      ['Para el viaje necesitas: tres cosas, pasaporte, boleto y dinero.', 'dospuntos', 'Los dos puntos quedan entre el verbo y su complemento.'],
      ['Para el viaje necesitas tres cosas: pasaporte, boleto, y dinero.', 'comay', 'Sobra la coma antes de la «y».'],
      ['Para el viaje necesitas tres cosas: pasaporte boleto y dinero.', 'comaenum', 'Falta la coma entre «pasaporte» y «boleto».']] },
    { ok: 'El profesor dijo: «Mañana hay examen».', no: [
      ['El profesor dijo: «Mañana hay examen.»', 'comillas', 'El punto va después de las comillas de cierre.'],
      ['El profesor dijo «Mañana hay examen».', 'dospuntos', 'Faltan los dos puntos que anuncian la cita textual.'],
      ['El profesor, dijo: «Mañana hay examen».', 'comasuj', 'Sobra la coma entre el sujeto y el verbo.'],
      ['El profesor dijo: Mañana hay examen.', 'comillas', 'Las palabras citadas textualmente van entre comillas.']] },
    { ok: 'El Chimborazo, que es el volcán más alto del Ecuador, atrae a muchos andinistas.', no: [
      ['El Chimborazo que es el volcán más alto del Ecuador, atrae a muchos andinistas.', 'comainc', 'Falta la coma que abre el inciso.'],
      ['El Chimborazo, que es el volcán más alto del Ecuador atrae a muchos andinistas.', 'comainc', 'Falta la coma que cierra el inciso.'],
      ['El Chimborazo que es el volcán más alto del Ecuador atrae a muchos andinistas.', 'comainc', 'Una aclaración sobre un nombre propio va entre comas.'],
      ['El Chimborazo, que es el volcán más alto del Ecuador, atrae, a muchos andinistas.', 'punto', 'Sobra la coma entre el verbo y su complemento.']] },
    { ok: '¡Qué alegría verte de nuevo!', no: [
      ['Qué alegría verte de nuevo!', 'apertura', 'Falta el signo de apertura «¡».'],
      ['¡Qué alegría verte de nuevo.', 'punto', 'Se abrió una exclamación y falta el signo de cierre «!».'],
      ['¡Qué alegría, verte de nuevo!', 'punto', 'La coma separa «qué alegría» de lo que la causa.'],
      ['¡Qué alegría verte de nuevo¡', 'punto', 'El signo de cierre es «!», no «¡».']] },
    { ok: 'Cuenca, conocida por sus cuatro ríos, recibe a miles de turistas cada año.', no: [
      ['Cuenca, conocida por sus cuatro ríos recibe a miles de turistas cada año.', 'comainc', 'Falta la coma que cierra el inciso.'],
      ['Cuenca conocida por sus cuatro ríos, recibe a miles de turistas cada año.', 'comainc', 'Falta la coma que abre el inciso.'],
      ['Cuenca, conocida por sus cuatro ríos, recibe, a miles de turistas cada año.', 'punto', 'Sobra la coma entre el verbo y su complemento.'],
      ['Cuenca conocida, por sus cuatro ríos recibe a miles de turistas cada año.', 'punto', 'Las comas están en lugares que no corresponden.']] },
    { ok: 'El examen será el martes 14 de enero en el coliseo.', no: [
      ['El examen será el Martes 14 de enero en el coliseo.', 'mayus', 'Los días de la semana se escriben con minúscula.'],
      ['El examen será el martes 14 de Enero en el coliseo.', 'mayus', 'Los meses se escriben con minúscula.'],
      ['el examen será el martes 14 de enero en el coliseo.', 'mayus', 'Toda oración empieza con mayúscula.'],
      ['El examen, será el martes 14 de enero en el coliseo.', 'comasuj', 'Sobra la coma entre el sujeto y el verbo.']] },
    { ok: 'Los ecuatorianos que viven en el exterior pueden votar en los consulados.', no: [
      ['Los ecuatorianos que viven en el exterior, pueden votar en los consulados.', 'comasuj', 'La coma separa el sujeto de su verbo.'],
      ['Los Ecuatorianos que viven en el exterior pueden votar en los consulados.', 'mayus', 'Los gentilicios se escriben con minúscula.'],
      ['Los ecuatorianos que viven en el exterior pueden votar, en los consulados.', 'punto', 'Sobra la coma entre el verbo y su complemento.'],
      ['Los ecuatorianos que viven en el Exterior pueden votar en los consulados.', 'mayus', '«Exterior» no es un nombre propio.']] },
    { ok: 'Es decir, la reunión se suspende hasta nuevo aviso.', no: [
      ['Es decir la reunión se suspende hasta nuevo aviso.', 'comacon', 'Falta la coma después del conector «es decir».'],
      ['Es decir, la reunión, se suspende hasta nuevo aviso.', 'comasuj', 'Sobra la coma entre el sujeto y el verbo.'],
      ['Es, decir la reunión se suspende hasta nuevo aviso.', 'punto', 'La coma parte el conector.'],
      ['Es decir la reunión, se suspende hasta nuevo aviso.', 'comasuj', 'Falta la coma del conector y sobra la del sujeto.']] }
  ];
  // ¿Por qué lleva coma? (la coma marcada con ▲)
  const P_REGLA = { enum: 'Separa los elementos de una enumeración.', voc: 'Separa el vocativo: la persona a quien se habla.', inc: 'Encierra un inciso: una aclaración que se puede quitar.', con: 'Separa un conector del resto de la oración.', suj: 'Separa el sujeto de su verbo.' };
  const P_POR = [
    ['Necesito harina', 'azúcar, huevos y mantequilla.', 'enum'], ['Visitamos Quito', 'Riobamba, Cuenca y Loja.', 'enum'], ['Compré cuadernos, lápices', 'borradores y reglas.', 'enum'],
    ['Profesora', '¿puedo entregar el trabajo mañana?', 'voc'], ['Gracias por venir', 'Sofía.', 'voc'], ['Hijo', 'no olvides tu chaqueta.', 'voc'],
    ['Galápagos', 'que forma parte del Ecuador, es patrimonio natural de la humanidad.', 'inc'], ['El Cotopaxi, uno de los volcanes más activos del país', 'está cerca de Latacunga.', 'inc'], ['La biblioteca', 'según el horario publicado, abre a las ocho.', 'inc'],
    ['Por ejemplo', 'el reciclaje reduce la basura que llega a los rellenos sanitarios.', 'con'], ['Llovió toda la noche; no obstante', 'el partido se jugó.', 'con'], ['Es decir', 'nadie quedó fuera.', 'con']
  ];
  const P_ERR = [
    '[Los estudiantes] que llegaron [tarde|tarde,:comasuj] [no pudieron] [entrar al examen].',
    '[Quito, la capital del Ecuador,|Quito, la capital del Ecuador:comainc] [está] [a más de] [2800 metros de altura].',
    '[Ana,|Ana:comavoc] [revisa] [la tarea] [antes de entregarla].',
    '[En la tienda compré] [pan, leche|pan leche:comaenum] [y huevos|, y huevos:comay] [para el desayuno].',
    '[¿Cuándo|Cuándo:apertura] [empieza] [el campeonato] [de fútbol]?',
    '[¡Qué|Qué:apertura] [sorpresa] [tan agradable] [nos dieron]!',
    '[El Chimborazo,|El Chimborazo:comainc] que es el volcán más alto del Ecuador, [atrae] [a muchos] [andinistas].',
    '[Sin embargo,|Sin embargo:comacon] [el equipo] [no se rindió] [hasta el final].',
    '[Para el viaje necesitas] [tres cosas:|tres cosas:dospuntos] [pasaporte, boleto] [y dinero].',
    '[En el mercado] [compramos|compramos::dospuntos] [papas, cebollas] [y tomates].',
    '[El lunes|El Lunes:mayus] [empiezan] [las clases] [en la Sierra].',
    '[Los ecuatorianos|Los Ecuatorianos:mayus] [viajaron] [a Lima] [en marzo|en Marzo:mayus].',
    '[El director|El director,:comasuj] [anunció] [que el colegio] [tendrá una nueva biblioteca].',
    '[Profesora,|Profesora:comavoc] [¿puedo] [entregar el trabajo] [mañana]?',
    '[Por ejemplo,|Por ejemplo:comacon] [el reciclaje] [reduce] [la basura].'
  ];
  C.ln33 = {
    objetivo: ['Usar la coma en enumeraciones, vocativos, incisos y conectores, y nunca entre el sujeto y el verbo.', 'Usar bien el punto, el punto y coma, los dos puntos, los puntos suspensivos, las comillas, el paréntesis, la raya y los signos ¿? ¡!.', 'Reconocer y corregir errores de puntuación en el formato de la PAA.'],
    teoria: RL.clase({
      intro: 'La puntuación organiza el sentido. Una coma de más o de menos puede cambiar lo que dice una oración o volverla incorrecta. Estas son las reglas que más se evalúan; todas siguen la <i>Ortografía de la lengua española</i> (RAE y ASALE, 2010).',
      reglas: [
        { t: '1. La coma: cuatro usos obligatorios', regla: 'Va coma en: <b>enumeraciones</b> (menos antes de la última «y»), <b>vocativos</b>, <b>incisos</b> (las dos comas) y después de <b>conectores</b> como «sin embargo», «es decir», «por ejemplo», «no obstante».',
          si: ['Compré pan, leche y huevos.', 'Ana, ven un momento.', 'Quito, la capital, está en los Andes.', 'Sin embargo, nadie se quejó.'], no: ['Compré pan, leche, y huevos.', 'Ana ven un momento.', 'Quito, la capital está en los Andes.', 'Sin embargo nadie se quejó.'],
          cuando: 'Un inciso se reconoce porque se puede quitar sin que la oración pierda sentido. Una aclaración sobre un nombre propio casi siempre va entre comas.' },
        { t: '2. Nunca coma entre el sujeto y el verbo', regla: 'Aunque el sujeto sea largo, <b>no</b> se separa de su verbo con una coma. Busca el verbo y pregunta «¿quién?»: todo lo que responde es el sujeto.',
          si: ['Los estudiantes que llegaron tarde no pudieron entrar.'], no: ['Los estudiantes que llegaron tarde, no pudieron entrar.'],
          cuando: 'Hay dos excepciones: un inciso completo («Los estudiantes, según el director, no pudieron entrar») y una lista que termina en «etc.» («Los primos, los tíos, etc., llegaron tarde»).' },
        { t: '3. Punto, punto y coma, y dos puntos', regla: 'El <b>punto</b> cierra una oración. El <b>punto y coma</b> separa oraciones muy relacionadas o elementos que ya llevan comas. Los <b>dos puntos</b> anuncian una enumeración, una cita textual o una explicación. No van entre el verbo y la lista que lo completa («Compramos papas y tomates»); sí van antes de una cita («Dijo: “Ya voy”»).',
          si: ['Llovió toda la noche; no obstante, el partido se jugó.', 'Necesitas tres cosas: pasaporte, boleto y dinero.', 'El profesor dijo: «Mañana hay examen».'], no: ['Compramos: papas, cebollas y tomates.', 'El profesor dijo: «Mañana hay examen.»'],
          cuando: 'Con comillas, el punto va después de las comillas de cierre.' },
        { t: '4. Otros signos', regla: 'Los <b>puntos suspensivos</b> son siempre tres (…). Las <b>comillas</b>: primero las angulares « », luego las inglesas “ ” y después las simples ‘ ’. La <b>raya</b> (—) y el <b>paréntesis</b> encierran aclaraciones más independientes que un inciso con comas. Las preguntas y exclamaciones llevan signo de <b>apertura y cierre</b>: ¿…? ¡…!',
          si: ['Me dijo: «Lee “Cien años de soledad”».', 'El volcán —según los técnicos— sigue activo.', '¿Vienes?'], no: ['Vienes?', 'Esperé, esperé.....'] },
        { t: '5. Mayúsculas', regla: 'Mayúscula al inicio de un texto y después de punto, y en los nombres propios. Con <b>minúscula</b>: los días, los meses y los gentilicios.', si: ['El lunes 3 de marzo llegaron los ecuatorianos.'], no: ['El Lunes 3 de Marzo llegaron los Ecuatorianos.'] }
      ],
      cierre: 'En los ejercicios de reconocer errores revisa siempre en este orden: ¿hay una coma entre el sujeto y el verbo? ¿Un inciso abierto y no cerrado? ¿Falta la coma de un vocativo o de un conector? ¿Faltan los signos de apertura?'
    }),
    ej: [[0, 11], [2, 5], [1, 3]],
    errores: ['Poner coma entre un sujeto largo y su verbo: «El informe que presentaron los técnicos, señala…».', 'Abrir un inciso y olvidar la segunda coma: «Quito, la capital está…».', 'Escribir coma antes de la «y» final de una enumeración simple.', 'Omitir los signos de apertura ¿ y ¡.', 'Escribir los días, los meses y los gentilicios con mayúscula.', 'Poner dos puntos entre el verbo y su complemento: «Compré: pan y leche».'],
    tarjetas: [],
    preguntas: [
      { d: 1, nivel: 'identificacion', kind: 'concepto', tipoTxt: 'Identificación · regla de la coma', gen: (R, o) => {
        const i = R.int(0, P_POR.length - 1), [a, b, k] = P_POR[i];
        const ops = Object.keys(P_REGLA).map(x => ({ t: P_REGLA[x], ok: x === k, tag: x === 'suj' ? 'comasuj' : x === k ? null : 'punto', por: x === 'suj' ? 'Nunca se separa el sujeto de su verbo con una coma.' : '' }));
        return RL.mc(R, o.nopt, { q: `<p>¿Por qué lleva coma la oración en el lugar marcado con ▲?</p><p class="lsub1">${esc(a)}<b class="lcx">,▲</b> ${esc(b)}</p>`, ops, nivel: 'identificacion', tipo: 'regla', tipoTxt: 'Identificación · regla de la coma',
          exp: `La coma ${P_REGLA[k].charAt(0).toLowerCase() + P_REGLA[k].slice(1)}`, pide: 'di qué regla de la coma se aplica en ese lugar.', donde: 'mira qué hay justo antes y justo después de la coma: ¿una lista?, ¿un nombre al que se habla?, ¿una aclaración?, ¿un conector?', key: 'p33r:' + i });
      } },
      { d: 2, nivel: 'aplicacion', kind: 'pasos', tipoTxt: 'Aplicación · oración bien puntuada', gen: (R, o) => elegir(R, o.nopt, 'p33e', P_ELIGE, { enun: '¿Cuál de estas oraciones está escrita correctamente, con la puntuación y las mayúsculas que pide la norma?', tipoTxt: 'Aplicación · oración bien puntuada', exp: e => `Correcta: ${RL.cita(e.ok)}.`, pide: 'elige la única oración sin errores de puntuación ni de mayúsculas.', donde: 'compara las opciones entre sí: se diferencian solo en los signos. Mira cada diferencia y pregúntate qué regla la justifica.' }) },
      { d: 2, nivel: 'correccion', kind: 'problema', estilo: 'PAA', soloPAA: true, tipoTxt: 'Corrección · reconocer errores', gen: (R, o) => RL.errores(R, o.nopt, P_ERR.filter((_, i) => i % 2 === 0), { id: 'p33x', donde: () => 'revisa las comas (¿separan el sujeto del verbo?, ¿cierran el inciso?, ¿falta la del vocativo o la del conector?), los signos ¿¡ y las mayúsculas.' }) },
      { d: 3, nivel: 'correccion', kind: 'problema', estilo: 'PAA', soloPAA: true, tipoTxt: 'Corrección · reconocer errores', gen: (R, o) => RL.errores(R, o.nopt, P_ERR.filter((_, i) => i % 2 === 1), { id: 'p33y', pSinError: 0.3, donde: () => 'lee la oración en voz baja y fíjate en las pausas: una coma que corta el sujeto de su verbo o un inciso que se abre y no se cierra son los errores más frecuentes. Después revisa los signos ¿¡ y las mayúsculas.' }) }
    ]
  };

  // =====================================================================================
  // 3.4 Concordancia
  // =====================================================================================
  const K_ERR = [
    '[El precio] de los útiles escolares [subió|subieron:cercano] [bastante] [este año].',
    '[La venta] de bebidas azucaradas [disminuyó|disminuyeron:cercano] [en los colegios] [del cantón].',
    '[El consumo] de plásticos de un solo uso [preocupa|preocupan:cercano] [a quienes] [estudian el océano].',
    '[La calidad] de las carreteras [mejoró|mejoraron:cercano] [notablemente] [después de la obra].',
    '[La lista] de los ganadores [fue publicada|fueron publicadas:cercano] [ayer] [en la página web].',
    '[El informe] de los técnicos [señala|señalan:cercano] [varias fallas] [en el puente].',
    '[La contaminación] de los ríos [afecta|afectan:cercano] [a las comunidades] [cercanas].',
    '[Los resultados] [de la encuesta] [fueron|fue:cercano] [sorprendentes].',
    '[Las causas] [del incendio] [todavía] [no se conocen|no se conoce:cercano].',
    '[Ayer] [hubo|hubieron:haber] [dos apagones] [en el barrio].',
    '[En la feria] [había|habían:haber] [muchas personas] [interesadas] en los robots.',
    '[El próximo año] [habrá|habrán:haber] [elecciones] [en todo el país].',
    '[Durante la noche] [hubo|hubieron:haber] [fuertes lluvias] [en la Costa].',
    '[Mañana] [puede haber|pueden haber:haber] [retrasos] [en los vuelos].',
    '[Hace|Hacen:hacer] [tres años] [que no visitamos] [a mis abuelos].',
    '[A la reunión] [faltaron|faltó:pospuesto] [dos representantes] [del curso].',
    '[Me] [gustan|gusta:pospuesto] [mucho] [las novelas de misterio].',
    '[Ayer] [llegaron|llegó:pospuesto] [las cartas] [que esperábamos].',
    '[En esta tienda] se [reparan|repara:pasivarefl] [computadoras] [en un solo día].',
    '[Desde el lunes] [se venden|se vende:pasivarefl] [las entradas] [para el concierto].',
    '[Ana y Luis] [viajaron|viajó:cercano] [a Cuenca] [el fin de semana].',
    '[El agua] [del río] [estaba] [muy fría|muy frío:genero].',
    '[Después del partido], los jugadores [tenían] [mucha hambre|mucho hambre:genero] [y sed].',
    '[Si] [tuviera|tendría:tiempos] [más tiempo], [aprendería] a tocar la guitarra.',
    '[Esta área|Este área:genero] [del parque] [está cerrada] [por mantenimiento].'
  ];
  // Completar con la forma correcta: [antes, después, correcta, [[forma, etiqueta, por qué], …]]
  const K_AP = [
    ['En la reunión ', ' varios problemas con el presupuesto.', 'hubo', [['hubieron', 'haber'], ['habían', 'haber'], ['habrán', 'haber'], ['hubiesen', 'haber']]],
    ['Para mañana ', ' cambios en el horario de clases.', 'habrá', [['habrán', 'haber'], ['hubieron', 'haber'], ['habían', 'haber'], ['habrían', 'haber']]],
    ['El costo de los materiales ', ' mucho este semestre.', 'subió', [['subieron', 'cercano'], ['han subido', 'cercano'], ['subían', 'cercano'], ['suben', 'cercano']]],
    ['En la ceremonia ', ' tres premios a la mejor investigación.', 'se entregaron', [['se entregó', 'pasivarefl'], ['se entregaba', 'pasivarefl'], ['se entrega', 'pasivarefl'], ['se ha entregado', 'pasivarefl']]],
    ['Esta semana ', ' dos estudiantes nuevos al curso.', 'llegaron', [['llegó', 'pospuesto'], ['ha llegado', 'pospuesto'], ['llegaba', 'pospuesto'], ['llega', 'pospuesto']]],
    ['', ' cinco años que se inauguró el museo.', 'Hace', [['Hacen', 'hacer'], ['Hicieron', 'hacer'], ['Harán', 'hacer'], ['Hacían', 'hacer']]],
    ['Si ', ' más cuidado, no habrías perdido las llaves.', 'hubieras tenido', [['habrías tenido', 'tiempos'], ['tendrías', 'tiempos'], ['tendrás', 'tiempos'], ['has tenido', 'tiempos']]],
    ['Después de la caminata, todos tenían ', ' hambre.', 'mucha', [['mucho', 'genero'], ['muchos', 'genero'], ['muchas', 'genero'], ['un mucho', 'genero']]],
    ['Desde el puente se veía ', ' agua turbia del río.', 'el', [['la', 'genero'], ['lo', 'genero'], ['las', 'genero'], ['los', 'genero']]],
    ['Ana y su hermano ', ' a las ocho en punto.', 'llegaron', [['llegó', 'cercano'], ['llega', 'cercano'], ['ha llegado', 'cercano'], ['llegaba', 'cercano']]],
    ['La calidad de los productos importados ', ' mucho entre una marca y otra.', 'varía', [['varían', 'cercano'], ['variaron', 'cercano'], ['han variado', 'cercano'], ['variaban', 'cercano']]],
    ['A mis compañeros ', ' expliqué la tarea por teléfono.', 'les', [['los', 'leles', '¿A quiénes les expliqué? A ellos: complemento indirecto, «les». «Los» respondería a «¿qué expliqué?».'], ['las', 'leles', '«Las» no concuerda: «compañeros» es masculino y es complemento indirecto.'], ['lo', 'leles', '«Lo» es de complemento directo singular.'], ['la', 'leles', '«La» es de complemento directo femenino singular.']]]
  ];
  // Núcleo del sujeto: [antes del núcleo, núcleo, resto del sujeto, verbo, resto, [palabras distractoras]]
  const K_NUC = [
    ['El ', 'precio', ' de los útiles escolares', 'subió', ' este año.', ['útiles', 'escolares', 'año']],
    ['La ', 'venta', ' de bebidas azucaradas', 'disminuyó', ' en los colegios.', ['bebidas', 'colegios', 'azucaradas']],
    ['El ', 'informe', ' de los técnicos', 'señala', ' varias fallas.', ['técnicos', 'fallas', 'varias']],
    ['La ', 'contaminación', ' de los ríos', 'afecta', ' a las comunidades.', ['ríos', 'comunidades', 'afecta']],
    ['Los ', 'resultados', ' de la encuesta', 'fueron', ' sorprendentes.', ['encuesta', 'sorprendentes', 'fueron']],
    ['La ', 'lista', ' de los ganadores', 'fue publicada', ' ayer.', ['ganadores', 'ayer', 'publicada']],
    ['Las ', 'causas', ' del incendio', 'no se conocen', ' todavía.', ['incendio', 'todavía', 'conocen']],
    ['El ', 'cuidado', ' de los páramos', 'protege', ' el agua de las ciudades.', ['páramos', 'agua', 'ciudades']],
    ['Los ', 'jugadores', ' del equipo de Loja', 'entrenan', ' cada mañana.', ['equipo', 'Loja', 'mañana']]
  ];
  C.ln34 = {
    objetivo: ['Hacer concordar el verbo con el núcleo del sujeto, aunque haya otras palabras en medio o el sujeto vaya después.', 'Usar en singular «haber» de existencia y «hacer» de tiempo.', 'Concordar la pasiva refleja, los artículos y adjetivos («el agua fría», «mucha hambre») y los tiempos verbales de las condicionales.'],
    teoria: RL.clase({
      intro: 'Concordar es hacer coincidir: el verbo con su sujeto (número y persona), el artículo y el adjetivo con su sustantivo (género y número), los pronombres con aquello a lo que se refieren. Los errores aparecen cuando hay palabras en medio o el orden no es el habitual.',
      reglas: [
        { t: '1. El verbo concuerda con el NÚCLEO del sujeto', regla: 'Tacha los complementos del sujeto («de los libros», «del barrio»): lo que queda es el núcleo, y con él concuerda el verbo.',
          html: RL.concordancia(['El ', { n: 'precio' }, ' de los útiles escolares ', { v: 'subió' }, ' este año.']),
          si: ['La lista de los ganadores fue publicada.', 'Los resultados de la encuesta fueron sorprendentes.'], no: ['La lista de los ganadores fueron publicadas.', 'Los resultados de la encuesta fue sorprendente.'],
          cuando: 'Siempre que el sujeto tenga complementos. Si el sujeto va DESPUÉS del verbo, igual: «Faltaron dos alumnos» (¿quiénes faltaron?).', nota: 'Rumbo no evalúa los casos en que la norma admite las dos concordancias (por ejemplo, «la mayoría de los estudiantes llegó / llegaron»).' },
        { t: '2. «Haber» de existencia y «hacer» de tiempo: siempre en singular', regla: 'Cuando «haber» significa «existir» u «ocurrir», la oración no tiene sujeto: el verbo va en singular en todos los tiempos. Lo mismo «hacer» con el tiempo transcurrido o el clima.',
          si: ['Hubo accidentes.', 'Había muchas personas.', 'Habrá elecciones.', 'Puede haber retrasos.', 'Hace tres años.'], no: ['Hubieron accidentes.', 'Habían muchas personas.', 'Habrán elecciones.', 'Pueden haber retrasos.', 'Hacen tres años.'],
          cuando: 'Ojo: como auxiliar, «haber» sí se conjuga: «Ellos habían llegado».' },
        { t: '3. La pasiva refleja concuerda', regla: 'En «se venden casas», «casas» es el sujeto: el verbo va en plural.', si: ['Se venden departamentos.', 'Se reparan computadoras.'], no: ['Se vende departamentos.', 'Se repara computadoras.'] },
        { t: '4. Artículos, adjetivos y pronombres', regla: 'Los sustantivos femeninos que empiezan con «a» tónica llevan «el» en singular, pero siguen siendo femeninos: «el agua fría», «mucha hambre», «esta área». El artículo es «el» solo si va pegado al sustantivo: «la poca agua». Los pronombres concuerdan con su referente: la norma recomienda «les» si el referente es plural.',
          si: ['El agua estaba fría.', 'Tenía mucha hambre.', 'Esta área está cerrada.', 'A mis compañeros les expliqué la tarea.'], no: ['El agua estaba frío.', 'Tenía mucho hambre.', 'Este área está cerrada.'] },
        { t: '5. Tiempos coherentes en las condicionales', regla: 'Con «si» condicional no se usa el condicional (-ría): «Si tuviera tiempo, iría»; «Si hubieras tenido cuidado, no habrías perdido las llaves».', si: ['Si tuviera dinero, compraría una computadora.'], no: ['Si tendría dinero, compraría una computadora.'] }
      ]
    }),
    ej: [[0, 4], [1, 7], [2, 2]],
    errores: ['Concordar el verbo con el sustantivo más cercano y no con el núcleo: «El precio de los útiles subieron».', 'Pluralizar «haber» de existencia: «hubieron», «habían muchas», «pueden haber».', 'Pluralizar «hacer» de tiempo: «hacen tres años».', 'Dejar en singular la pasiva refleja: «se vende departamentos».', 'Olvidar que «agua», «hambre» y «área» son femeninos: «el agua frío», «mucho hambre», «este área».', 'Usar el condicional después de «si»: «si tendría tiempo».'],
    tarjetas: [],
    preguntas: [
      { d: 1, nivel: 'identificacion', kind: 'concepto', tipoTxt: 'Identificación · núcleo del sujeto', gen: (R, o) => {
        const i = R.int(0, K_NUC.length - 1), [a, n, rs, v, re, ds] = K_NUC[i];
        const ops = [{ t: '«' + n + '»', ok: true }].concat(ds.map(w => ({ t: '«' + w + '»', tag: w === v.split(' ').pop() || w === v ? 'elemento' : 'cercano', por: w === v.split(' ').pop() ? 'Es parte del verbo, no del sujeto.' : 'Está en un complemento o en el predicado; no es el núcleo.' })));
        return RL.mc(R, o.nopt, { q: `<p>¿Cuál es el núcleo del sujeto en esta oración?</p><p class="lsub1">${esc(a + n + rs + ' ' + v + re)}</p>`, ops, nivel: 'identificacion', tipo: 'nucleo', tipoTxt: 'Identificación · núcleo del sujeto',
          exp: `El sujeto es «${esc(a + n + rs)}» y su núcleo es «${esc(n)}»: con él concuerda el verbo «${esc(v)}».`, extraSol: RL.concordancia([a, { n }, rs + ' ', { v }, re]),
          pide: 'el núcleo es la palabra principal del sujeto: la que manda la concordancia con el verbo.', donde: 'busca el verbo y pregunta «¿qué o quién ' + v + '?». Después quita los complementos que empiezan con «de».', key: 'k34n:' + i });
      } },
      { d: 2, nivel: 'aplicacion', kind: 'pasos', tipoTxt: 'Aplicación · forma correcta', gen: (R, o) => {
        const i = R.int(0, K_AP.length - 1), [a, b, ok, no] = K_AP[i];
        const ops = [{ t: esc(ok), ok: true }].concat(no.map(x => ({ t: esc(x[0]), tag: x[1], por: x[2] || '' })));
        return RL.mc(R, o.nopt, { q: `<p>¿Qué forma completa correctamente la oración?</p><p class="lsub1">${esc(a)}${RL.BL}${esc(b)}</p>`, ops, nivel: 'aplicacion', tipo: 'forma', tipoTxt: 'Aplicación · forma correcta',
          exp: `Queda: ${RL.cita(a + ok + b)}. ${esc(((root.RLEN_K || {}).MIS || {})[no[0][1]] ? root.RLEN_K.MIS[no[0][1]].exp : '')}`, pide: 'elige la única forma que concuerda según la norma.', donde: 'pregunta qué es el sujeto (si lo hay) y con qué palabra tiene que concordar la que falta.', key: 'k34a:' + i });
      } },
      { d: 2, nivel: 'correccion', kind: 'problema', estilo: 'PAA', soloPAA: true, tipoTxt: 'Corrección · reconocer errores', gen: (R, o) => RL.errores(R, o.nopt, K_ERR.filter((_, i) => i % 2 === 0), { id: 'k34x', donde: () => 'busca el verbo conjugado y su sujeto (también si va después); revisa si hay «haber» o «hacer» en plural y si un artículo o adjetivo no concuerda con su sustantivo.' }) },
      { d: 3, nivel: 'correccion', kind: 'problema', estilo: 'PAA', soloPAA: true, tipoTxt: 'Corrección · reconocer errores', gen: (R, o) => RL.errores(R, o.nopt, K_ERR.filter((_, i) => i % 2 === 1), { id: 'k34y', pSinError: 0.3, donde: () => 'tacha mentalmente los complementos del sujeto y vuelve a leer: ¿el verbo concuerda con lo que queda?' }) }
    ]
  };

  // =====================================================================================
  // 3.5 Mejorar oraciones (la parte subrayada; A repite el original)
  // =====================================================================================
  // [marco con [parte], índice de la correcta, [[texto, etiqueta, por qué]] (el 0 es el original)]
  const M = [
    ['Pienso [de que la biblioteca debería abrir] los sábados.', 1, [['de que la biblioteca debería abrir', 'dequeismo', '«Pienso de que» es dequeísmo: se dice «pienso eso», no «pienso de eso».'], ['que la biblioteca debería abrir'], ['de que la biblioteca debe de abrir', 'dequeismo', 'Conserva el dequeísmo.'], ['en que la biblioteca debería abrir', 'cambia', '«Pensar en» significa otra cosa (tener en la mente).'], ['que la biblioteca deberían abrir', 'genero', '«La biblioteca» es singular: «debería».']]],
    ['Me acuerdo [que mi abuela cocinaba] fanesca en Semana Santa.', 1, [['que mi abuela cocinaba', 'queismo', '«Acordarse» pide «de»: «me acuerdo de eso».'], ['de que mi abuela cocinaba'], ['de que mi abuela cocinaban', 'genero', '«Mi abuela» es singular: «cocinaba».'], ['a que mi abuela cocinaba', 'impropiedad', '«Acordarse» no se construye con «a».'], ['lo que mi abuela cocinaba', 'queismo', 'Sigue faltando «de» y cambia la construcción.']]],
    ['El club ofrece cursos de [natación, de baile y aprender a tocar guitarra].', 1, [['natación, de baile y aprender a tocar guitarra', 'paralelismo', 'Mezcla sustantivos («natación», «baile») con un verbo («aprender»).'], ['natación, de baile y de guitarra'], ['natación, baile y aprender guitarra', 'paralelismo', 'Sigue mezclando sustantivos con un verbo.'], ['natación, de bailar y de guitarra', 'paralelismo', 'Mezcla un verbo («bailar») con sustantivos.'], ['natación, de baile, y de guitarra', 'comay', 'Sobra la coma antes de la «y».']]],
    ['Los estudiantes [volvieron a repetir otra vez] el ensayo antes del desfile.', 1, [['volvieron a repetir otra vez', 'redundancia', '«Repetir» ya significa hacer otra vez: la idea está dicha tres veces.'], ['repitieron'], ['volvieron a repetir', 'redundancia', 'Todavía sobra: «volver a» y «repetir» dicen lo mismo.'], ['repitió otra vez', 'redundancia', 'Redundante y, además, sin concordancia con «los estudiantes».'], ['suspendieron', 'cambia', 'Cambia el sentido de la oración.']]],
    ['El ladrón huyó por la [ventana, siendo detenido] horas después.', 1, [['ventana, siendo detenido', 'gerundio', 'El gerundio no expresa una acción posterior: primero huyó, después lo detuvieron.'], ['ventana y fue detenido'], ['ventana, siendo detenida', 'gerundio', 'Sigue el gerundio de posterioridad y no concuerda con «el ladrón».'], ['ventana, habiendo sido detenido', 'gerundio', 'El gerundio compuesto indica algo anterior: contradice «horas después».'], ['ventana, detenido', 'ambigua', 'Queda incompleta y confusa.']]],
    ['Vendo [bicicleta para niño de aluminio].', 1, [['bicicleta para niño de aluminio', 'modificador', 'Parece que el niño es de aluminio: el complemento está lejos de «bicicleta».'], ['bicicleta de aluminio para niño'], ['bicicleta para niños de aluminio', 'modificador', 'Sigue pareciendo que los niños son de aluminio.'], ['bicicleta para un niño de aluminio', 'modificador', 'Sigue mal ubicado el complemento.'], ['bicicleta aluminio para niño', 'impropiedad', 'Falta la preposición «de».']]],
    ['Para el informe, debemos [prever con antelación] los gastos del viaje.', 1, [['prever con antelación', 'redundancia', '«Prever» ya significa ver o preparar con anticipación.'], ['prever'], ['preveer', 'impropiedad', '«Preveer» no existe: el verbo es «prever».'], ['prever con antelación previa', 'redundancia', 'Aún más redundante.'], ['proveer con antelación', 'impropiedad', '«Proveer» significa abastecer, no anticipar.']]],
    ['El médico atendió [la hemorragia de sangre] del paciente.', 1, [['la hemorragia de sangre', 'redundancia', 'Una hemorragia siempre es de sangre.'], ['la hemorragia'], ['el sangrado de sangre', 'redundancia', 'Sigue siendo redundante.'], ['la hemorragia sanguínea de sangre', 'redundancia', 'Repite la idea dos veces.'], ['la sangre', 'cambia', 'Cambia el sentido: no se atiende «la sangre».']]],
    ['Es posible [de que mañana llueva] en la Sierra.', 1, [['de que mañana llueva', 'dequeismo', '«Es posible de que» es dequeísmo.'], ['que mañana llueva'], ['que mañana llueve', 'tiempos', 'Después de «es posible que» va subjuntivo: «llueva».'], ['de que mañana llueve', 'dequeismo', 'Dequeísmo y modo verbal equivocado.'], ['que mañana lloverá', 'tiempos', 'Después de «es posible que» va subjuntivo.']]],
    ['Estoy seguro [que aprobaré] el examen de admisión.', 1, [['que aprobaré', 'queismo', '«Estar seguro» pide «de»: «estoy seguro de eso».'], ['de que aprobaré'], ['en que aprobaré', 'impropiedad', '«Estar seguro» no se construye con «en».'], ['de qué aprobaré', 'impropiedad', '«Qué» con tilde es interrogativo; aquí «que» es conjunción.'], ['que aprobaría', 'queismo', 'Sigue faltando «de».']]],
    ['Ayer [hubieron muchas] quejas por el ruido.', 1, [['hubieron muchas', 'haber', '«Haber» de existencia va en singular.'], ['hubo muchas'], ['habían muchas', 'haber', 'Sigue en plural.'], ['hubo muchos', 'genero', '«Quejas» es femenino: «muchas».'], ['hubieran muchas', 'haber', 'Sigue en plural y cambia el modo.']]],
    ['El equipo ganó el campeonato [debido a que entrenó mucho y a la disciplina].', 1, [['debido a que entrenó mucho y a la disciplina', 'paralelismo', 'Une una oración («que entrenó mucho») con un sustantivo («la disciplina»).'], ['gracias a su entrenamiento y a su disciplina'], ['debido a que entrenó mucho y disciplina', 'paralelismo', 'Sigue sin paralelismo.'], ['gracias a que entrenó mucho y a la disciplina', 'paralelismo', 'Sigue mezclando una oración con un sustantivo.'], ['a pesar de su entrenamiento y su disciplina', 'conector', '«A pesar de» indica oposición: cambia el sentido.']]],
    ['Aunque estaba cansada, [Lucía terminó el informe a tiempo].', 0, [['Lucía terminó el informe a tiempo'], ['Lucía terminando el informe a tiempo', 'gerundio', 'La oración queda sin verbo conjugado.'], ['Lucía, terminó el informe a tiempo', 'comasuj', 'Coma entre el sujeto y el verbo.'], ['Lucía terminaron el informe a tiempo', 'genero', 'El verbo no concuerda con «Lucía».'], ['por lo tanto Lucía terminó el informe a tiempo', 'conector', '«Aunque» y «por lo tanto» no pueden ir juntos así.']]],
    ['Los participantes deben [traer su cédula, una foto y llenar el formulario].', 1, [['traer su cédula, una foto y llenar el formulario', 'paralelismo', 'Une «una foto» con «llenar»: parece que se trae «llenar el formulario».'], ['traer su cédula y una foto, y llenar el formulario'], ['traer su cédula, una foto y llenen el formulario', 'paralelismo', 'Cambia de forma verbal: «deben traer… y llenen» no es paralelo.'], ['traer su cédula, una foto y llenando el formulario', 'gerundio', 'Mezcla el infinitivo con un gerundio.'], ['traer su cédula, una foto y el llenar el formulario', 'paralelismo', 'Sigue sin paralelismo.']]],
    ['El agua [estaba tan fría que nadie] quiso bañarse.', 0, [['estaba tan fría que nadie'], ['estaba tan frío que nadie', 'genero', '«Agua» es femenino: «fría».'], ['estaba tan fría de que nadie', 'dequeismo', 'Sobra «de».'], ['estaba tan fría que nadie no', 'redundancia', 'Con «nadie» antes del verbo no se agrega «no».'], ['estaba tan fría, que nadie', 'punto', 'En «tan… que» no se escribe coma antes de «que».']]],
    ['Se [vende departamentos] amoblados cerca de la universidad.', 1, [['vende departamentos', 'pasivarefl', 'En la pasiva refleja el verbo concuerda con «departamentos».'], ['venden departamentos'], ['vende los departamentos', 'pasivarefl', 'Sigue sin concordancia.'], ['venden departamento', 'genero', '«Amoblados» exige el plural «departamentos».'], ['vendió departamentos', 'pasivarefl', 'Sigue sin concordancia.']]],
    ['Si [tendría dinero, compraría] una computadora nueva.', 1, [['tendría dinero, compraría', 'tiempos', 'Después de «si» condicional no va «tendría».'], ['tuviera dinero, compraría'], ['tendría dinero, comprará', 'tiempos', 'Sigue «tendría» y mezcla tiempos.'], ['tendrá dinero, compraría', 'tiempos', 'Mezcla futuro y condicional.'], ['tuviera dinero, compraré', 'tiempos', 'Mezcla subjuntivo y futuro.']]],
    ['En la reunión [se discutieron los temas que más preocupaban] a los vecinos.', 0, [['se discutieron los temas que más preocupaban'], ['se discutió los temas que más preocupaban', 'pasivarefl', 'El verbo debe concordar con «los temas».'], ['se discutieron los temas que más preocupaba', 'cercano', '«Que» se refiere a «los temas»: «preocupaban».'], ['se discutieron de los temas que más preocupaban', 'impropiedad', 'Sobra «de».'], ['se discutieron los temas, que más preocupaban', 'punto', 'La coma separa sin motivo.']]],
    ['Durante la exposición, el estudiante [habló sobre la historia, la economía y cómo vive la gente] de Esmeraldas.', 1, [['habló sobre la historia, la economía y cómo vive la gente', 'paralelismo', 'Mezcla dos sustantivos con una oración («cómo vive la gente»).'], ['habló sobre la historia, la economía y la vida de la gente'], ['habló sobre la historia, de la economía y la vida de la gente', 'paralelismo', 'Introduce un «de» que rompe el paralelismo.'], ['habló sobre la historia, la economía, y la vida de la gente', 'comay', 'Sobra la coma antes de la «y».'], ['hablando sobre la historia, la economía y la vida de la gente', 'gerundio', 'La oración queda sin verbo conjugado.']]]
  ];
  const mejorar = (R, nopt, id, sel) => {
    const pool = sel ? M.map((x, i) => i).filter(i => sel(M[i])) : M.map((x, i) => i);
    const i = pool[R.int(0, pool.length - 1)], [m, c, ops] = M[i];
    const k = m.indexOf('['), k2 = m.indexOf(']');
    const antes = m.slice(0, k), parte = m.slice(k + 1, k2), despues = m.slice(k2 + 1);
    const full = t => antes + t + despues;
    const op = ops.map((x, j) => ({ t: j === c ? esc(x[0]) : RL.mal(x[0]), ok: j === c, tag: j === c ? null : x[1], por: j === c ? '' : x[2] || '', fija: j === 0 }));
    return RL.mc(R, nopt, {
      q: `<p>Elige la mejor manera de escribir la parte subrayada. La opción (A) repite el original; elígela si el original es la mejor.</p>${RL.subrayada(antes, parte, despues, c !== 0)}`,
      ops: op, fijo: true, nivel: 'correccion', tipo: 'mejorar', tipoTxt: 'Corrección · mejorar oraciones',
      exp: c === 0 ? `El original ya es correcto y claro: ${RL.cita(full(parte))}.` : `La mejor versión es ${RL.cita(full(ops[c][0]))}. ${esc(ops[0][2] || '')}`,
      extraSol: c === 0 ? '' : RL.esfero([antes, { cambia: [ops[0][0], ops[c][0]], regla: RL.TAGS[ops[0][1]] ? RL.TAGS[ops[0][1]].charAt(0).toUpperCase() + RL.TAGS[ops[0][1]].slice(1) : '' }, despues]),
      pide: 'elige la versión correcta, clara y sin palabras de más, que conserve el sentido. Si el original ya lo es, marca (A).',
      donde: 'lee la oración completa con cada opción. Revisa la preposición antes de «que», la concordancia, el paralelismo de las enumeraciones y las palabras que repiten una idea.',
      key: id + ':' + i
    });
  };
  const PROBS = ['dequeismo', 'queismo', 'redundancia', 'paralelismo', 'gerundio', 'modificador', 'haber', 'pasivarefl', 'tiempos'];
  C.ln35 = {
    objetivo: ['Corregir el dequeísmo y el queísmo con la prueba de «eso».', 'Escribir enumeraciones con paralelismo y ubicar los modificadores junto a lo que modifican.', 'Eliminar redundancias y usar el gerundio solo para acciones simultáneas o anteriores.', 'Resolver ejercicios de «mejorar oraciones».'],
    teoria: RL.clase({
      intro: 'En «mejorar oraciones» hay una parte subrayada y varias versiones: la (A) repite el original. Buscas la versión correcta según la norma, clara y sin palabras de más, que diga lo mismo. Estos son los problemas que más aparecen.',
      reglas: [
        { t: '1. Dequeísmo y queísmo: la prueba de «eso»', regla: 'Cambia «que…» por «eso». Si dirías «pienso eso», no lleva «de»; si dirías «me acuerdo de eso», sí lleva «de».', si: ['Pienso que llegará.', 'Me acuerdo de que llovía.', 'Estoy seguro de que aprobaré.', 'Es posible que llueva.'], no: ['Pienso de que llegará.', 'Me acuerdo que llovía.', 'Estoy seguro que aprobaré.', 'Es posible de que llueva.'] },
        { t: '2. Paralelismo', regla: 'Los elementos que se coordinan (con «y», «o», comas) deben tener la misma forma: todos sustantivos, todos infinitivos, todos oraciones.', si: ['Cursos de natación, de baile y de guitarra.'], no: ['Cursos de natación, de baile y aprender guitarra.'] },
        { t: '3. Modificadores en su lugar', regla: 'Un complemento va junto a la palabra que modifica; si queda lejos, la oración dice otra cosa.', si: ['Vendo bicicleta de aluminio para niño.'], no: ['Vendo bicicleta para niño de aluminio.'] },
        { t: '4. Sin redundancias', regla: 'No repitas una idea que ya está en otra palabra.', si: ['Repitieron el ensayo.', 'Debemos prever los gastos.'], no: ['Volvieron a repetir otra vez el ensayo.', 'Debemos prever con antelación los gastos.'] },
        { t: '5. El gerundio', regla: 'El gerundio expresa una acción simultánea o anterior a la del verbo principal, no una que pasa después y no es consecuencia directa. Tampoco se usa para describir una cosa.', si: ['Salió corriendo.', 'Llegó a Loja el lunes y visitó a su abuela el viernes.', 'Una caja que contiene libros.'], no: ['Llegó a Loja el lunes, visitando a su abuela el viernes.', 'Una caja conteniendo libros.'] }
      ],
      cierre: 'Estrategia: 1) identifica qué está mal en el original (si nada, la respuesta es A); 2) descarta las opciones que conservan ese error; 3) descarta las que introducen otro error o cambian el sentido; 4) entre las que quedan, elige la más breve y clara.'
    }),
    ej: [[1, 3], [1, 8], [0, 5]],
    errores: ['Elegir una opción que corrige el error pero cambia el sentido de la oración.', 'Descartar la opción (A) sin comprobar si el original ya era correcto.', 'Aceptar «pienso de que», «es posible de que» (dequeísmo) o «me acuerdo que», «estoy seguro que» (queísmo).', 'Mezclar en una enumeración sustantivos con verbos u oraciones.', 'Usar el gerundio para algo que ocurrió después.', 'Elegir la opción más larga porque «suena más formal».'],
    tarjetas: [],
    preguntas: [
      { d: 1, nivel: 'identificacion', kind: 'concepto', tipoTxt: 'Identificación · qué problema tiene', gen: (R, o) => {
        const pool = M.map((x, i) => i).filter(i => M[i][1] !== 0 && PROBS.includes(M[i][2][0][1]));
        const i = pool[R.int(0, pool.length - 1)], [m, , ops] = M[i], tag = ops[0][1];
        const otros = RL.barajar(R, PROBS.filter(x => x !== tag)).slice(0, 4);
        const k = m.indexOf('['), k2 = m.indexOf(']');
        const op = [{ t: RL.TAGS[tag].charAt(0).toUpperCase() + RL.TAGS[tag].slice(1), ok: true }].concat(otros.map(x => ({ t: RL.TAGS[x].charAt(0).toUpperCase() + RL.TAGS[x].slice(1), tag: x, por: '' })));
        return RL.mc(R, o.nopt, { q: `<p>¿Qué problema tiene la parte subrayada?</p>${RL.subrayada(m.slice(0, k), m.slice(k + 1, k2), m.slice(k2 + 1), true)}`, ops: op, nivel: 'identificacion', tipo: 'problema', tipoTxt: 'Identificación · qué problema tiene',
          exp: esc(ops[0][2] || ''), extraSol: RL.esfero([m.slice(0, k), { cambia: [ops[0][0], ops[M[i][1]][0]], regla: 'Versión corregida' }, m.slice(k2 + 1)]), pide: 'nombra el problema de la parte subrayada.', donde: 'lee solo la parte subrayada y pregúntate: ¿sobra o falta «de»?, ¿se repite una idea?, ¿la enumeración mezcla formas?, ¿hay un gerundio?', key: 'm35i:' + i });
      } },
      { d: 2, nivel: 'correccion', kind: 'problema', estilo: 'PAA', tipoTxt: 'Corrección · mejorar oraciones', gen: (R, o) => mejorar(R, Math.max(o.nopt, 4), 'm35a', x => ['dequeismo', 'queismo', 'haber', 'pasivarefl', 'redundancia'].includes(x[2][0][1]) || (x[1] === 0 && M.indexOf(x) % 2 === 0)) },
      { d: 3, nivel: 'aplicacion', kind: 'pasos', estilo: 'PAA', tipoTxt: 'Aplicación · mejorar oraciones', gen: (R, o) => mejorar(R, Math.max(o.nopt, 4), 'm35b', x => ['paralelismo', 'gerundio', 'modificador', 'tiempos'].includes(x[2][0][1]) || (x[1] === 0 && M.indexOf(x) % 2 === 1)) }
    ]
  };

  // =====================================================================================
  // 3.6 Completar oraciones (uno o dos espacios)
  // =====================================================================================
  // [oración con «__» por espacio, correcta (texto o [a, b]), [[distractor, etiqueta]], pista del contexto, d]
  const CO = [
    ['Aunque el examen parecía fácil, muchos estudiantes lo encontraron sorprendentemente __.', 'difícil', [['sencillo', 'opuesto'], ['breve', 'sentido'], ['útil', 'sentido'], ['conocido', 'sentido']], 'contraste («aunque»): lo que parecía fácil resultó lo contrario', 2],
    ['Los páramos funcionan como esponjas: __ el agua de la lluvia y la liberan poco a poco.', 'retienen', [['evaporan', 'opuesto'], ['contaminan', 'sentido'], ['desvían', 'sentido'], ['ignoran', 'sentido']], 'explicación (dos puntos): una esponja guarda el agua y la suelta despacio', 1],
    ['El nuevo puente redujo el tiempo de viaje a la mitad; por eso, los conductores lo consideran muy __.', 'útil', [['peligroso', 'sentido'], ['costoso', 'sentido'], ['antiguo', 'sentido'], ['lento', 'opuesto']], 'causa («por eso»): ahorrar tiempo hace que algo se valore', 1],
    ['La investigadora fue muy __: revisó cada dato tres veces antes de publicar sus resultados.', 'meticulosa', [['descuidada', 'opuesto'], ['impaciente', 'sentido'], ['generosa', 'sentido'], ['optimista', 'sentido']], 'definición después de los dos puntos: revisar cada dato tres veces', 2],
    ['A diferencia de su hermano, que hablaba sin parar, Daniel era más bien __.', 'callado', [['conversador', 'opuesto'], ['alto', 'sentido'], ['estudioso', 'sentido'], ['alegre', 'sentido']], 'contraste («a diferencia de»): lo opuesto de hablar sin parar', 1],
    ['Las tortugas gigantes de Galápagos son __: solo existen en esas islas.', 'endémicas', [['migratorias', 'sentido'], ['carnívoras', 'sentido'], ['invasoras', 'opuesto'], ['domésticas', 'sentido']], 'definición después de los dos puntos: «solo existen en esas islas»', 2],
    ['El orador fue tan __ que convenció incluso a quienes llegaron en contra de su propuesta.', 'persuasivo', [['aburrido', 'opuesto'], ['tímido', 'sentido'], ['confuso', 'opuesto'], ['breve', 'sentido']], 'consecuencia («tan… que»): convenció a quienes estaban en contra', 1],
    ['Después de varias semanas de sequía, la lluvia fue recibida con __ por los agricultores.', 'alivio', [['tristeza', 'opuesto'], ['indiferencia', 'sentido'], ['miedo', 'sentido'], ['enojo', 'sentido']], 'situación: la lluvia termina con un problema (la sequía)', 1],
    ['El documento era tan __ que nadie lograba entender qué pedía exactamente.', 'ambiguo', [['claro', 'opuesto'], ['preciso', 'opuesto'], ['reciente', 'sentido'], ['oficial', 'sentido']], 'consecuencia («tan… que»): nadie entendía qué pedía', 2],
    ['Mientras que el primer informe era optimista, el segundo era francamente __.', 'pesimista', [['alentador', 'opuesto'], ['extenso', 'sentido'], ['positivo', 'opuesto'], ['técnico', 'sentido']], 'contraste («mientras que»): lo opuesto de optimista', 1],
    ['La medida fue __: se aplicó por igual a todos los estudiantes, sin excepciones.', 'universal', [['selectiva', 'opuesto'], ['secreta', 'sentido'], ['temporal', 'sentido'], ['voluntaria', 'sentido']], 'definición después de los dos puntos: «a todos, sin excepciones»', 2],
    ['El volcán estuvo __ durante siglos, pero el año pasado volvió a emitir ceniza.', 'inactivo', [['activo', 'opuesto'], ['alto', 'sentido'], ['visible', 'sentido'], ['famoso', 'sentido']], 'contraste («pero… volvió a»): antes no emitía nada', 1],
    ['Como el agua del río estaba __, las autoridades prohibieron beberla sin tratamiento.', 'contaminada', [['potable', 'opuesto'], ['tibia', 'sentido'], ['cristalina', 'opuesto'], ['escasa', 'sentido']], 'causa («como»): por eso se prohibió beberla', 1],
    ['Su explicación fue tan __ que la resumió en una sola oración.', 'concisa', [['extensa', 'opuesto'], ['detallada', 'opuesto'], ['repetitiva', 'sentido'], ['confusa', 'sentido']], 'consecuencia («tan… que»): cupo en una sola oración', 2],
    ['El bus llegó con dos horas de retraso; sin embargo, los pasajeros se mostraron __.', 'pacientes', [['molestos', 'sentido'], ['furiosos', 'sentido'], ['impuntuales', 'sentido'], ['apurados', 'sentido']], 'contraste («sin embargo»): lo inesperado después de un retraso', 2],
    ['Un texto __ busca convencer al lector de que adopte una postura.', 'argumentativo', [['narrativo', 'sentido'], ['descriptivo', 'sentido'], ['instructivo', 'sentido'], ['expositivo', 'sentido']], 'definición: «busca convencer»', 1],
    ['El río se volvió __ después de las lluvias: el agua bajaba con tanta fuerza que arrastraba piedras.', 'caudaloso', [['seco', 'opuesto'], ['tranquilo', 'opuesto'], ['estrecho', 'sentido'], ['cristalino', 'sentido']], 'explicación después de los dos puntos: mucha agua con fuerza', 2],
    ['Su respuesta fue __: no dijo ni sí ni no.', 'evasiva', [['tajante', 'opuesto'], ['afirmativa', 'opuesto'], ['inmediata', 'sentido'], ['sincera', 'sentido']], 'definición después de los dos puntos: «ni sí ni no»', 2],
    ['La cooperativa decidió __ sus servicios a tres provincias más, porque la demanda había crecido.', 'ampliar', [['reducir', 'opuesto'], ['suspender', 'opuesto'], ['limitar', 'opuesto'], ['cobrar', 'sentido']], 'causa («porque»): la demanda creció', 1],
    ['El testigo dio una versión __ de los hechos: lo que dijo el lunes no coincidía con lo que dijo el martes.', 'contradictoria', [['coherente', 'opuesto'], ['detallada', 'sentido'], ['breve', 'sentido'], ['oficial', 'sentido']], 'explicación después de los dos puntos: lo dicho no coincidía', 2],
    ['Ni el frío ni la lluvia lograron __ a los corredores, que terminaron la maratón.', 'detener', [['animar', 'sentido'], ['ayudar', 'sentido'], ['esperar', 'sentido'], ['acompañar', 'sentido']], 'resultado: «terminaron la maratón» a pesar del frío y la lluvia', 1],
    ['Antes el agua de la quebrada era __, pero desde que se construyeron las fábricas es cada vez más __.', ['limpia', 'turbia'], [[['turbia', 'limpia'], 'opuesto'], [['limpia', 'pura'], 'sentido'], [['fría', 'fresca'], 'sentido'], [['clara', 'transparente'], 'sentido']], 'contraste («pero») y causa (las fábricas): el agua empeoró', 2],
    ['El proyecto empezó con un presupuesto __ y, por eso, tuvo que __ varias actividades.', ['reducido', 'suspender'], [[['enorme', 'cancelar'], 'sentido'], [['reducido', 'multiplicar'], 'sentido'], [['amplio', 'eliminar'], 'sentido'], [['limitado', 'financiar'], 'sentido']], 'causa («por eso»): poco dinero obliga a dejar de hacer cosas', 2],
    ['Lejos de __ el conflicto, las declaraciones del ministro lo __ todavía más.', ['calmar', 'agravaron'], [[['agravar', 'calmaron'], 'opuesto'], [['calmar', 'resolvieron'], 'sentido'], [['resolver', 'suavizaron'], 'sentido'], [['iniciar', 'evitaron'], 'sentido']], '«lejos de… todavía más»: lo contrario de lo esperado, y en aumento', 3],
    ['La autora no se limita a __ el problema: también __ soluciones concretas.', ['describir', 'propone'], [[['ignorar', 'propone'], 'sentido'], [['describir', 'rechaza'], 'sentido'], [['resolver', 'ignora'], 'sentido'], [['negar', 'evita'], 'sentido']], '«no se limita a… también»: suma una segunda acción a la primera', 2],
    ['Aunque la novela es __, se lee con tanta __ que muchos la terminan en un día.', ['extensa', 'facilidad'], [[['breve', 'facilidad'], 'sentido'], [['extensa', 'dificultad'], 'sentido'], [['breve', 'lentitud'], 'sentido'], [['aburrida', 'dificultad'], 'sentido']], 'contraste («aunque») y consecuencia («tanta… que»)', 3],
    ['Los científicos fueron __ con sus conclusiones, porque los datos todavía eran __.', ['cautelosos', 'insuficientes'], [[['cautelosos', 'abundantes'], 'sentido'], [['audaces', 'insuficientes'], 'sentido'], [['tajantes', 'escasos'], 'sentido'], [['prudentes', 'definitivos'], 'sentido']], 'causa («porque»): con pocos datos se concluye con cuidado', 3],
    ['Lo que al principio parecía un detalle __ terminó siendo la causa __ del accidente.', ['insignificante', 'principal'], [[['importante', 'principal'], 'sentido'], [['insignificante', 'menor'], 'sentido'], [['grave', 'secundaria'], 'sentido'], [['curioso', 'falsa'], 'sentido']], 'contraste temporal («al principio parecía… terminó siendo»)', 3],
    ['Gracias a la __ de los voluntarios, la limpieza de la playa terminó __ de lo previsto.', ['colaboración', 'antes'], [[['ausencia', 'antes'], 'sentido'], [['colaboración', 'después'], 'sentido'], [['desorganización', 'antes'], 'sentido'], [['indiferencia', 'antes'], 'sentido']], 'causa positiva («gracias a»): ayuda que acelera el trabajo', 2],
    ['Para algunos, la tecnología nos __; para otros, en cambio, nos __ cada vez más.', ['acerca', 'aísla'], [[['acerca', 'une'], 'sentido'], [['aísla', 'separa'], 'sentido'], [['une', 'acerca'], 'sentido'], [['informa', 'educa'], 'sentido']], 'contraste («en cambio»): dos opiniones opuestas', 3]
  ];
  const fmtC = x => (Array.isArray(x) ? x.join(' .. ') : x);
  const comp = (R, nopt, id, sel) => {
    const pool = CO.map((x, i) => i).filter(i => sel(CO[i]));
    const i = pool[R.int(0, pool.length - 1)], [s, ok, no, pista] = CO[i];
    const dos = Array.isArray(ok);
    let k = 0;
    const lleno = s.replace(/__/g, () => (dos ? ok[k++] : ok));
    const ops = [{ t: esc(fmtC(ok)), ok: true }].concat(no.map(x => ({ t: esc(fmtC(x[0])), tag: x[1], por: x[1] === 'opuesto' ? 'Dice lo contrario de lo que pide la pista.' : 'No encaja con la relación que marca la oración.' })));
    return RL.mc(R, nopt, {
      q: `<p>Elige ${dos ? 'las palabras que completan' : 'la palabra que completa'} mejor la oración.</p><p class="lsub1">${esc(s).replace(/__/g, RL.BL)}</p>`, ops, nivel: null, tipo: 'completar',
      tipoTxt: dos ? 'Completar · dos espacios' : 'Completar · un espacio', exp: `Queda: ${RL.cita(lleno)}. Pista del contexto: ${esc(pista)}.`,
      pide: 'busca la pista de la oración (un conector de contraste o de causa, una definición después de los dos puntos) y piensa tú la palabra antes de mirar las opciones.',
      donde: 'la pista: ' + pista + '.' + (dos ? ' Con dos espacios, descarta primero las opciones en las que falla una de las dos palabras.' : ''),
      key: id + ':' + i
    });
  };
  C.ln36 = {
    objetivo: ['Usar las pistas del contexto (contraste, causa, definición, ejemplo) para completar oraciones.', 'Resolver oraciones con uno o dos espacios descartando por partes.'],
    teoria: RL.clase({
      intro: 'En «completar oraciones» la respuesta no se adivina: la oración trae una pista. La estrategia es leer la oración, encontrar la pista, pensar tú una palabra para el espacio y después buscar la opción que más se le parece.',
      reglas: [
        { t: '1. Pistas de contraste', regla: '«aunque», «pero», «sin embargo», «a diferencia de», «mientras que», «en cambio», «lejos de»: la palabra del espacio va en sentido OPUESTO a otra de la oración.', si: ['Aunque el examen parecía fácil, lo encontraron difícil.'] },
        { t: '2. Pistas de causa y consecuencia', regla: '«porque», «como», «por eso», «así que», «tan… que»: la palabra del espacio es coherente con la causa o el efecto.', si: ['El documento era tan ambiguo que nadie entendía qué pedía.'] },
        { t: '3. Definiciones y ejemplos', regla: 'Los dos puntos, «es decir» o un ejemplo explican la palabra que falta.', si: ['Las tortugas de Galápagos son endémicas: solo existen en esas islas.'] },
        { t: '4. Dos espacios', regla: 'Resuelve primero el espacio más fácil y descarta todas las opciones en que esa palabra no encaja. Luego decide entre las que quedan. Las dos palabras deben funcionar juntas.', si: ['Antes el agua era limpia, pero desde que llegaron las fábricas es cada vez más turbia.'] }
      ],
      cierre: 'Las opciones se escriben así: «limpia .. turbia» significa «limpia» para el primer espacio y «turbia» para el segundo.'
    }),
    ej: [[0, 2], [2, 7], [1, 5]],
    errores: ['Elegir una palabra que «suena bien» sin buscar la pista de la oración.', 'Pasar por alto un conector de contraste y elegir una palabra en el mismo sentido.', 'En las de dos espacios, quedarse con una opción en la que solo funciona una palabra.', 'Elegir la palabra más rara o más larga creyendo que es la más culta.'],
    tarjetas: [],
    preguntas: [
      { d: 1, kind: 'concepto', estilo: 'PAA', tipoTxt: 'Completar · un espacio', gen: (R, o) => comp(R, o.nopt, 'c36a', x => !Array.isArray(x[1]) && x[4] === 1) },
      { d: 2, kind: 'problema', estilo: 'PAA', tipoTxt: 'Completar · un espacio', gen: (R, o) => comp(R, o.nopt, 'c36b', x => !Array.isArray(x[1]) && x[4] >= 2) },
      { d: 3, kind: 'pasos', estilo: 'PAA', tipoTxt: 'Completar · dos espacios', gen: (R, o) => comp(R, o.nopt, 'c36c', x => Array.isArray(x[1])) }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
