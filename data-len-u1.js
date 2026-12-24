/* Rumbo · Verbal y Lenguaje · Unidad 1: la comunicación (1.1), la razón y el pensamiento lógico (1.2) y el análisis,
 * la interpretación y los juicios de valor (1.3). Contenido original para Rumbo.
 * Lógica: Copi, Cohen y McMahon, Introducción a la lógica (silogismo categórico, diagramas de Venn, condicionales).
 * La validez de cada silogismo NO está escrita a mano: se calcula con el diagrama de Venn (función venn), así la clave
 * no puede contradecir a la figura.
 */
(function (root) {
  'use strict';
  const RL = root.RLEN, C = root.RLEN_C = root.RLEN_C || {};
  if (!RL) return;
  const esc = RL.esc, cap = s => String(s).charAt(0).toUpperCase() + String(s).slice(1);
  const caja = t => RL.caja(`<p style="margin:0">${t}</p>`, 'lmini');
  function simple(R, nopt, q, ok, no, o) {
    const ops = [{ t: esc(ok), ok: true }].concat(no.map(x => ({ t: esc(x[0]), tag: x[1], por: x[2] || '' })));
    return RL.mc(R, nopt, Object.assign({ q, ops }, o));
  }

  // =====================================================================================
  // 1.1 La comunicación
  // =====================================================================================
  const EL = { emisor: 'Emisor', receptor: 'Receptor', mensaje: 'Mensaje', canal: 'Canal', codigo: 'Código' };
  const ELDEF = { emisor: 'quien produce y envía el mensaje', receptor: 'quien recibe e interpreta el mensaje', mensaje: 'la información que se transmite', canal: 'el medio físico por el que viaja el mensaje', codigo: 'el sistema de signos que comparten emisor y receptor (una lengua, un sistema de señales)' };
  const ESC = [
    { t: 'Lucía le escribe a Pedro un mensaje de texto en español: «La clase empieza a las ocho».', emisor: 'Lucía', receptor: 'Pedro', mensaje: 'Que la clase empieza a las ocho', canal: 'El teléfono celular y la red de mensajes', codigo: 'El español escrito' },
    { t: 'Por los parlantes del colegio, la rectora anuncia en español que mañana no habrá clases.', emisor: 'La rectora', receptor: 'Los estudiantes y profesores que la escuchan', mensaje: 'Que mañana no habrá clases', canal: 'Los parlantes y el aire por el que viaja el sonido', codigo: 'El español oral' },
    { t: 'Un locutor de una radio de Imbabura informa en kichwa sobre el estado de las carreteras.', emisor: 'El locutor', receptor: 'Los oyentes de la radio', mensaje: 'El estado de las carreteras', canal: 'Las ondas de radio', codigo: 'El kichwa' },
    { t: 'María le envía a su abuela una carta escrita a mano para contarle que ingresó a la universidad.', emisor: 'María', receptor: 'Su abuela', mensaje: 'Que ingresó a la universidad', canal: 'El papel de la carta', codigo: 'El español escrito' },
    { t: 'En una conferencia, una intérprete traduce a la lengua de señas ecuatoriana el discurso de una científica para el público sordo.', emisor: 'La intérprete', receptor: 'El público sordo', mensaje: 'El contenido del discurso de la científica', canal: 'La luz que permite ver las señas', codigo: 'La lengua de señas ecuatoriana' },
    { t: 'En el chat del curso, Jorge escribe: «Mañana traigan la calculadora».', emisor: 'Jorge', receptor: 'Sus compañeros del curso', mensaje: 'Que mañana traigan la calculadora', canal: 'El chat en internet', codigo: 'El español escrito' }
  ];
  const FUNC = {
    referencial: ['Referencial (representativa)', 'informa de manera objetiva sobre la realidad', ['Quito es la capital del Ecuador.', 'La clase de Física empieza a las ocho.', 'El agua está formada por hidrógeno y oxígeno.', 'El examen tiene veinte preguntas.']],
    expresiva: ['Expresiva (emotiva)', 'manifiesta los sentimientos o el estado de ánimo de quien habla', ['¡Qué miedo me dio esa película!', '¡Estoy feliz de verte!', '¡Ay, qué nervios tengo por el examen!', 'Me siento orgulloso de mi hermana.']],
    apelativa: ['Apelativa (conativa)', 'busca que el receptor haga algo o cambie de actitud', ['Por favor, apaguen los celulares.', 'Entrega la tarea antes del viernes.', '¿Me pasas la sal?', 'No dejes para mañana lo que puedes estudiar hoy.']],
    fatica: ['Fática', 'abre, mantiene o comprueba el canal de comunicación', ['¿Aló? ¿Me escuchas?', '¿Se oye bien al fondo del salón?', 'Uno, dos, tres… probando el micrófono.', '¿Sigues ahí? Creo que se cortó la llamada.']],
    metalinguistica: ['Metalingüística', 'usa la lengua para hablar de la propia lengua', ['«Esdrújula» es una palabra esdrújula.', 'La palabra «sol» tiene tres letras.', '«Haber» se escribe con hache.', '«Efímero» significa «que dura poco».']],
    poetica: ['Poética (estética)', 'cuida la forma del mensaje: ritmo, rima, imágenes', ['Corre el río, canta el viento, y en la orilla duerme el tiempo.', 'Con hilos de lluvia la tarde se teje.', 'El mar, azul espejo, guarda el sol de lejos.', 'La luna, moneda de plata, rueda sobre la montaña.']]
  };
  const FK = Object.keys(FUNC);
  C.ln11 = {
    objetivo: ['Identificar los elementos de la comunicación: emisor, receptor, mensaje, canal, código y contexto.', 'Reconocer la función del lenguaje que predomina en un enunciado.'],
    teoria: RL.clase({
      intro: 'Comunicar es transmitir un mensaje. En todo acto de comunicación participan seis elementos, y cada enunciado cumple sobre todo una función (modelo de Roman Jakobson).',
      reglas: [
        { t: '1. Elementos de la comunicación', regla: Object.keys(EL).map(k => `<b>${EL[k]}</b>: ${ELDEF[k]}`).join('. ') + '. <b>Contexto o referente</b>: la situación y aquello de lo que se habla.', si: ['Lucía (emisor) escribe a Pedro (receptor) «La clase empieza a las ocho» (mensaje) por el celular (canal) en español escrito (código).'] },
        { t: '2. Funciones del lenguaje', regla: FK.map(k => `<b>${FUNC[k][0]}</b>: ${FUNC[k][1]}`).join('. ') + '.', cuando: 'Pregúntate en qué se centra el enunciado: en la realidad (referencial), en quien habla (expresiva), en quien escucha (apelativa), en el canal (fática), en la lengua (metalingüística) o en la forma del mensaje (poética).' }
      ],
      cierre: 'Un enunciado puede tener varias funciones, pero siempre hay una que predomina: esa es la que se pregunta.'
    }),
    ej: [[0, 2], [1, 4]],
    errores: ['Confundir el canal (medio físico) con el código (sistema de signos).', 'Confundir el mensaje con el emisor o con el tema.', 'Creer que toda pregunta es apelativa: «¿Aló? ¿Me escuchas?» comprueba el canal (fática).', 'Confundir la función expresiva (sentimientos de quien habla) con la poética (forma cuidada).'],
    tarjetas: FK.map(k => ({ id: 'fun-' + k, fr: 'Función ' + FUNC[k][0].toLowerCase(), re: [cap(FUNC[k][1]) + '.', 'Ejemplo: ' + FUNC[k][2][0]] })),
    preguntas: [
      { d: 1, nivel: 'identificacion', kind: 'concepto', tipoTxt: 'Identificación · elementos de la comunicación', gen: (R, o) => {
        const i = R.int(0, ESC.length - 1), e = ESC[i], k = Object.keys(EL)[R.int(0, 4)];
        const no = Object.keys(EL).filter(x => x !== k).map(x => [e[x], 'elemento', `Es el ${EL[x].toLowerCase()}: ${ELDEF[x]}.`]);
        return simple(R, o.nopt, `<p>¿Cuál es el <b>${EL[k].toLowerCase()}</b> en esta situación?</p>${caja(esc(e.t))}`, e[k], no, { nivel: 'identificacion', tipo: 'elemento', tipoTxt: 'Identificación · elementos de la comunicación', exp: `El ${EL[k].toLowerCase()} es ${ELDEF[k]}: ${esc(e[k].charAt(0).toLowerCase() + e[k].slice(1))}.`, pide: `encuentra el ${EL[k].toLowerCase()} (${ELDEF[k]}).`, donde: 'recuerda la diferencia: el canal es el medio físico; el código, el sistema de signos; el mensaje, lo que se dice.', key: `c11e:${i}:${k}` });
      } },
      { d: 2, nivel: 'identificacion', kind: 'problema', tipoTxt: 'Identificación · función del lenguaje', gen: (R, o) => {
        const k = FK[R.int(0, FK.length - 1)], j = R.int(0, 3), t = FUNC[k][2][j];
        const no = RL.barajar(R, FK.filter(x => x !== k)).slice(0, 4).map(x => [`${FUNC[x][0]}: ${FUNC[x][1]}.`, 'funcion', `El enunciado no se centra en eso.`]);
        return simple(R, o.nopt, `<p>¿Qué función del lenguaje predomina en este enunciado?</p>${caja(esc(t))}`, `${FUNC[k][0]}: ${FUNC[k][1]}.`, no, { nivel: 'identificacion', tipo: 'funcion', tipoTxt: 'Identificación · función del lenguaje', exp: `Predomina la función ${esc(FUNC[k][0].toLowerCase())}: ${esc(FUNC[k][1])}.`, pide: 'di en qué se centra el enunciado.', donde: 'pregúntate: ¿informa?, ¿expresa lo que siente quien habla?, ¿pide algo al que escucha?, ¿comprueba que la comunicación funciona?, ¿habla de palabras?, ¿juega con la forma?', key: `c11f:${k}:${j}` });
      } },
      { d: 2, nivel: 'aplicacion', kind: 'pasos', tipoTxt: 'Aplicación · ejemplo de una función', gen: (R, o) => {
        const k = FK[R.int(0, FK.length - 1)], j = R.int(0, 3);
        const no = RL.barajar(R, FK.filter(x => x !== k)).slice(0, 4).map(x => [FUNC[x][2][R.int(0, 3)], 'funcion', `Predomina la función ${FUNC[x][0].toLowerCase()}.`]);
        return simple(R, o.nopt, `<p>¿En cuál de estos enunciados predomina la función <b>${esc(FUNC[k][0].toLowerCase())}</b>?</p>`, FUNC[k][2][j], no, { nivel: 'aplicacion', tipo: 'funcion', tipoTxt: 'Aplicación · ejemplo de una función', exp: `La función ${esc(FUNC[k][0].toLowerCase())} ${esc(FUNC[k][1])}.`, pide: `encuentra el enunciado que ${FUNC[k][1]}.`, donde: 'clasifica cada opción por su función y quédate con la que pide la pregunta.', key: `c11a:${k}:${j}:${no.map(x => x[0].length).join('.')}` });
      } }
    ]
  };

  // =====================================================================================
  // 1.2 La razón y el pensamiento lógico
  // =====================================================================================
  // ---------- Silogismo categórico con validez calculada por el diagrama de Venn ----------
  // Términos con forma singular y plural; g: 'f' si es femenino.
  const TRI = [
    [{ sg: 'ballena', pl: 'ballenas', g: 'f' }, { sg: 'mamífero', pl: 'mamíferos' }, { sg: 'animal con pulmones', pl: 'animales con pulmones' }],
    [{ sg: 'rosa', pl: 'rosas', g: 'f' }, { sg: 'planta', pl: 'plantas', g: 'f' }, { sg: 'ser vivo', pl: 'seres vivos' }],
    [{ sg: 'cuadrado', pl: 'cuadrados' }, { sg: 'rectángulo', pl: 'rectángulos' }, { sg: 'polígono', pl: 'polígonos' }],
    [{ sg: 'gato', pl: 'gatos' }, { sg: 'pez', pl: 'peces' }, { sg: 'animal que vuela', pl: 'animales que vuelan' }],
    [{ sg: 'estudiante del curso', pl: 'estudiantes del curso' }, { sg: 'deportista', pl: 'deportistas' }, { sg: 'madrugador', pl: 'madrugadores' }],
    [{ sg: 'metal', pl: 'metales' }, { sg: 'conductor de electricidad', pl: 'conductores de electricidad' }, { sg: 'material útil para cables', pl: 'materiales útiles para cables' }],
    [{ sg: 'número par', pl: 'números pares' }, { sg: 'número entero', pl: 'números enteros' }, { sg: 'número negativo', pl: 'números negativos' }],
    [{ sg: 'libro de la biblioteca', pl: 'libros de la biblioteca' }, { sg: 'objeto de papel', pl: 'objetos de papel' }, { sg: 'cosa que se moja', pl: 'cosas que se mojan' }]
  ];
  // Formas: [tipo, X, Y] con X, Y ∈ {S, M, P}. Tipos: A (Todos los X son Y), E (Ningún X es Y), I (Algunos X son Y), O (Algunos X no son Y).
  const FORMAS = [
    [['A', 'M', 'P'], ['A', 'S', 'M'], ['A', 'S', 'P']],
    [['E', 'M', 'P'], ['A', 'S', 'M'], ['E', 'S', 'P']],
    [['A', 'M', 'P'], ['I', 'S', 'M'], ['I', 'S', 'P']],
    [['E', 'M', 'P'], ['I', 'S', 'M'], ['O', 'S', 'P']],
    [['A', 'P', 'M'], ['E', 'S', 'M'], ['E', 'S', 'P']],
    [['A', 'P', 'M'], ['O', 'S', 'M'], ['O', 'S', 'P']],
    [['A', 'P', 'M'], ['A', 'S', 'M'], ['A', 'S', 'P']],
    [['A', 'M', 'P'], ['E', 'S', 'M'], ['E', 'S', 'P']],
    [['I', 'S', 'M'], ['I', 'M', 'P'], ['I', 'S', 'P']],
    [['A', 'M', 'P'], ['A', 'M', 'S'], ['A', 'S', 'P']],
    [['I', 'M', 'P'], ['A', 'M', 'S'], ['I', 'S', 'P']],
    [['A', 'M', 'P'], ['O', 'S', 'M'], ['O', 'S', 'P']]
  ];
  const REG = ['S', 'P', 'M', 'SP', 'SM', 'PM', 'SPM'];
  // Diagrama de Venn de las premisas: primero las universales (sombra), después las particulares (x).
  function venn(prem) {
    const sombra = new Set(), xs = [];
    prem.filter(p => p[0] === 'A' || p[0] === 'E').forEach(([t, X, Y]) => REG.forEach(r => { if (r.includes(X) && (t === 'A' ? !r.includes(Y) : r.includes(Y))) sombra.add(r); }));
    prem.filter(p => p[0] === 'I' || p[0] === 'O').forEach(([t, X, Y]) => { const c = REG.filter(r => r.includes(X) && (t === 'I' ? r.includes(Y) : !r.includes(Y)) && !sombra.has(r)); xs.push(c); });
    return { sombra, xs };
  }
  // ¿La conclusión queda garantizada por el diagrama?
  function valida(prem, con) {
    const { sombra, xs } = venn(prem), [t, X, Y] = con;
    if (t === 'A') return REG.filter(r => r.includes(X) && !r.includes(Y)).every(r => sombra.has(r));
    if (t === 'E') return REG.filter(r => r.includes(X) && r.includes(Y)).every(r => sombra.has(r));
    const ok = r => r.includes(X) && (t === 'I' ? r.includes(Y) : !r.includes(Y));
    return xs.some(c => c.length > 0 && c.every(ok));
  }
  const DET = { A: ['Todos los', 'Todas las'], E: ['Ningún', 'Ninguna'], I: ['Algunos', 'Algunas'], O: ['Algunos', 'Algunas'] };
  function prop([t, X, Y], T) {
    const a = T[X], b = T[Y], f = a.g === 'f' ? 1 : 0;
    if (t === 'A') return `${DET.A[f]} ${a.pl} son ${b.pl}.`;
    if (t === 'E') return `${DET.E[f]} ${a.sg} es ${b.sg}.`;
    if (t === 'I') return `${DET.I[f]} ${a.pl} son ${b.pl}.`;
    return `${DET.O[f]} ${a.pl} no son ${b.pl}.`;
  }
  const terminos = tri => ({ S: tri[0], M: tri[1], P: tri[2] });
  const figVenn = (prem, T) => { const { sombra, xs } = venn(prem); return RL.venn3({ S: cap(T.S.pl), P: cap(T.P.pl), M: cap(T.M.pl), sombra: [...sombra], x: xs.map(c => c.join('/')).filter(Boolean) }); };
  const VAL = { si: 'Es válido: si las premisas fueran verdaderas, la conclusión tendría que serlo.', no: 'Es inválido: las premisas podrían ser verdaderas y la conclusión, falsa.' };

  // ---------- Condicionales ----------
  const COND = [
    { p: 'llueve', np: 'no llueve', q: 'la cancha se moja', nq: 'la cancha no se moja' },
    { p: 'Marta aprueba el examen', np: 'Marta no aprueba el examen', q: 'Marta irá a la fiesta', nq: 'Marta no irá a la fiesta' },
    { p: 'la bombilla está encendida', np: 'la bombilla no está encendida', q: 'hay corriente en el circuito', nq: 'no hay corriente en el circuito' },
    { p: 'Diego vive en Cuenca', np: 'Diego no vive en Cuenca', q: 'Diego vive en el Ecuador', nq: 'Diego no vive en el Ecuador' },
    { p: 'el número termina en 0', np: 'el número no termina en 0', q: 'el número es divisible entre 5', nq: 'el número no es divisible entre 5' },
    { p: 'esta sustancia es un ácido', np: 'esta sustancia no es un ácido', q: 'esta sustancia cambia a rojo el papel tornasol azul', nq: 'esta sustancia no cambia a rojo el papel tornasol azul' },
    { p: 'Pablo estudia Medicina', np: 'Pablo no estudia Medicina', q: 'Pablo sabe anatomía', nq: 'Pablo no sabe anatomía' },
    { p: 'el semáforo está en rojo', np: 'el semáforo no está en rojo', q: 'los autos se detienen', nq: 'los autos no se detienen' }
  ];
  const FORMA = {
    mp: { nombre: 'Modus ponens (afirmar el antecedente)', valido: true, f: 'Si P, entonces Q. P. Por lo tanto, Q.' },
    mt: { nombre: 'Modus tollens (negar el consecuente)', valido: true, f: 'Si P, entonces Q. No Q. Por lo tanto, no P.' },
    ac: { nombre: 'Falacia de afirmar el consecuente', valido: false, f: 'Si P, entonces Q. Q. Por lo tanto, P.' },
    da: { nombre: 'Falacia de negar el antecedente', valido: false, f: 'Si P, entonces Q. No P. Por lo tanto, no Q.' }
  };
  const condTxt = c => `Si ${c.p}, ${c.q}.`;
  const segunda = (c, f) => cap({ mp: c.p, mt: c.nq, ac: c.q, da: c.np }[f]) + '.';
  const nada = s => `No se puede saber con certeza si ${s}.`;

  C.ln12 = {
    objetivo: ['Distinguir la verdad de las premisas de la validez del razonamiento.', 'Reconocer argumentos deductivos válidos e inválidos con condicionales: modus ponens, modus tollens, afirmar el consecuente y negar el antecedente.', 'Evaluar silogismos categóricos con diagramas de Venn.', 'Sacar la conclusión que se sigue necesariamente de unas premisas.'],
    teoria: RL.clase({
      intro: 'Razonar es sacar conclusiones a partir de premisas. En un razonamiento <b>deductivo válido</b>, es imposible que las premisas sean verdaderas y la conclusión falsa. La validez depende de la FORMA, no de que lo dicho sea cierto.',
      reglas: [
        { t: '1. Validez no es verdad', regla: 'Un argumento puede ser válido con premisas falsas («Todos los gatos son peces; todos los peces vuelan; por lo tanto, todos los gatos vuelan» es válido) e inválido con todo verdadero. Un argumento <b>sólido</b> es válido y con premisas verdaderas.' },
        { t: '2. Condicionales: «Si P, entonces Q»', regla: 'P es el antecedente y Q, el consecuente. Dos formas válidas y dos falacias:', html: Object.keys(FORMA).map(k => RL.condicional({ forma: FORMA[k].f, valido: FORMA[k].valido, nombre: FORMA[k].nombre, ej: k === 'mp' ? 'Si llueve, la cancha se moja. Llueve. Entonces, la cancha se moja.' : k === 'mt' ? 'Si llueve, la cancha se moja. La cancha no se moja. Entonces, no llueve.' : k === 'ac' ? 'Si llueve, la cancha se moja. La cancha se moja. Entonces, llueve. (Pudieron regarla.)' : 'Si llueve, la cancha se moja. No llueve. Entonces, la cancha no se moja. (Pudieron regarla.)' })).join('') },
        { t: '3. Silogismo categórico', regla: 'Dos premisas y una conclusión con tres términos: S (sujeto de la conclusión), P (predicado de la conclusión) y M (término medio, que aparece en las dos premisas y no en la conclusión). Proposiciones: <b>A</b> «Todos los S son P», <b>E</b> «Ningún S es P», <b>I</b> «Algunos S son P», <b>O</b> «Algunos S no son P».' },
        { t: '4. Diagrama de Venn', regla: 'Dibuja tres círculos. Sombrea lo que una premisa universal declara vacío (A y E) y después marca con una x lo que una particular declara que existe (I y O); si la x puede ir en dos zonas, va sobre la línea. El silogismo es válido si, sin dibujar nada más, el diagrama ya muestra la conclusión.', html: figVenn([['A', 'M', 'P'], ['A', 'S', 'M']], terminos(TRI[0])) + '<p class="small muted">Todos los mamíferos tienen pulmones; todas las ballenas son mamíferos: la zona de las ballenas fuera de «animales con pulmones» queda sombreada, así que la conclusión «Todas las ballenas son animales con pulmones» se sigue.</p>' }
      ],
      cierre: 'Truco para condicionales: si se afirma el consecuente o se niega el antecedente, pregúntate si Q pudo ocurrir por OTRA causa. Si pudo, no se puede concluir nada con certeza.'
    }),
    ej: [[0, 3], [2, 5], [3, 8]],
    errores: ['Decidir si un argumento es válido según si la conclusión es verdadera.', 'Afirmar el consecuente: «Si llueve, se moja; se mojó; entonces llovió».', 'Negar el antecedente: «Si llueve, se moja; no llovió; entonces no se mojó».', 'Creer que de dos premisas con «algunos» se sigue una conclusión.', 'Invertir una universal: de «Todos los A son B» no se sigue «Todos los B son A».'],
    tarjetas: Object.keys(FORMA).map(k => ({ id: 'cond-' + k, fr: FORMA[k].nombre, re: [FORMA[k].f, FORMA[k].valido ? 'Válido.' : 'Inválido (falacia formal).'] })),
    preguntas: [
      // 1) Condicional: ¿qué se concluye con certeza?
      { d: 1, nivel: 'identificacion', kind: 'concepto', tipoTxt: 'Lógica · condicionales', gen: (R, o) => {
        const ci = R.int(0, COND.length - 1), c = COND[ci], f = ['mp', 'mt', 'ac', 'da'][R.int(0, 3)];
        const conv = `Si ${c.q}, ${c.p}.`;
        const P = { mp: [cap(c.q) + '.', [[cap(c.nq) + '.', 'contradice', 'Contradice lo que se sigue de las premisas.'], [nada(c.q), 'validez', 'Sí se puede: es modus ponens.'], [cap(c.np) + '.', 'contradice', 'Contradice la segunda premisa.'], [cap(conv), 'consecuente', 'Es el condicional al revés: no se sigue.']]],
          mt: [cap(c.np) + '.', [[cap(c.p) + '.', 'antecedente', 'Si P fuera verdadero, Q también lo sería; pero Q es falso.'], [nada(c.p), 'validez', 'Sí se puede: es modus tollens.'], [cap(c.q) + '.', 'contradice', 'Contradice la segunda premisa.'], [cap(conv), 'consecuente', 'Es el condicional al revés: no se sigue.']]],
          ac: [nada(c.p), [[cap(c.p) + '.', 'consecuente', 'Es afirmar el consecuente: Q pudo ocurrir por otra causa.'], [cap(c.np) + '.', 'validez', 'Tampoco se sigue: P pudo ocurrir o no.'], [cap(c.nq) + '.', 'contradice', 'Contradice la segunda premisa.'], [cap(conv), 'consecuente', 'Es el condicional al revés: no se sigue.']]],
          da: [nada(c.q), [[cap(c.nq) + '.', 'antecedente', 'Es negar el antecedente: Q pudo ocurrir por otra causa.'], [cap(c.q) + '.', 'validez', 'Tampoco se sigue: Q pudo ocurrir o no.'], [cap(c.p) + '.', 'contradice', 'Contradice la segunda premisa.'], [cap(conv), 'consecuente', 'Es el condicional al revés: no se sigue.']]] }[f];
        return simple(R, o.nopt, `<p>Si las dos premisas son verdaderas, ¿qué se puede concluir con certeza?</p>${RL.estandar([cap(condTxt(c)), segunda(c, f)], '¿?')}`, P[0], P[1], { nivel: 'identificacion', tipo: 'condicional', tipoTxt: 'Lógica · condicionales', exp: `Es ${esc(FORMA[f].nombre.charAt(0).toLowerCase() + FORMA[f].nombre.slice(1))}: ${esc(FORMA[f].f)} ${FORMA[f].valido ? 'Es válido.' : 'Es inválido: no permite concluir nada con certeza.'}`, extraSol: RL.condicional({ forma: FORMA[f].f, valido: FORMA[f].valido, nombre: FORMA[f].nombre }), pide: 'decide qué se sigue NECESARIAMENTE de las dos premisas.', donde: 'identifica P (lo que va después de «si») y Q. ¿La segunda premisa afirma P, niega Q, afirma Q o niega P? Solo las dos primeras permiten concluir.', key: `l12c:${ci}:${f}` });
      } },
      // 2) Forma del razonamiento condicional.
      { d: 2, nivel: 'identificacion', kind: 'problema', tipoTxt: 'Lógica · forma del razonamiento', gen: (R, o) => {
        const ci = R.int(0, COND.length - 1), c = COND[ci], f = ['mp', 'mt', 'ac', 'da'][R.int(0, 3)];
        const concl = { mp: c.q, mt: c.np, ac: c.p, da: c.nq }[f];
        const extra = { t: 'Silogismo disyuntivo (válido)', tag: 'validez', por: 'No hay una disyunción («o… o…») en el argumento.' };
        const ops = [{ t: FORMA[f].nombre + (FORMA[f].valido ? ' (válido)' : ' (inválido)'), ok: true }].concat(Object.keys(FORMA).filter(k => k !== f).map(k => ({ t: FORMA[k].nombre + (FORMA[k].valido ? ' (válido)' : ' (inválido)'), tag: FORMA[k].valido === FORMA[f].valido ? 'validez' : f === 'ac' || k === 'ac' ? 'consecuente' : 'antecedente', por: `Esa forma es: ${FORMA[k].f}` }))).concat([extra]);
        return RL.mc(R, o.nopt, { q: `<p>¿Qué forma tiene este razonamiento?</p>${RL.estandar([cap(condTxt(c)), segunda(c, f)], cap(concl) + '.')}`, ops, nivel: 'identificacion', tipo: 'condicional', tipoTxt: 'Lógica · forma del razonamiento', exp: `${esc(FORMA[f].f)}`, extraSol: RL.condicional({ forma: FORMA[f].f, valido: FORMA[f].valido, nombre: FORMA[f].nombre }), pide: 'nombra la forma del razonamiento y di si es válida.', donde: 'reemplaza las oraciones por P y Q: ¿la segunda premisa es P, no Q, Q o no P?', key: `l12f:${ci}:${f}` });
      } },
      // 3) ¿Es válido el silogismo?
      { d: 2, nivel: 'critico', kind: 'problema', tipoTxt: 'Lógica · validez del silogismo', gen: (R, o) => {
        const ti = R.int(0, TRI.length - 1), fi = R.int(0, FORMAS.length - 1), T = terminos(TRI[ti]), [p1, p2, c] = FORMAS[fi], v = valida([p1, p2], c);
        const neg = [p1, p2].some(p => p[0] === 'E' || p[0] === 'O');
        const ops = v ? [{ t: VAL.si, ok: true }, { t: VAL.no, tag: 'validez', por: 'El diagrama de Venn de las premisas ya muestra la conclusión.' }, { t: 'No se puede saber si es válido sin saber si las premisas son verdaderas.', tag: 'validez', por: 'La validez depende de la forma, no de la verdad de las premisas.' }, { t: 'Es inválido, porque el término medio no aparece en la conclusión.', tag: 'validez', por: 'El término medio nunca aparece en la conclusión de un silogismo.' }, neg ? { t: 'Es inválido, porque tiene una premisa negativa.', tag: 'validez', por: 'Una premisa negativa no impide la validez.' } : { t: 'Es inválido, porque las dos premisas son afirmativas.', tag: 'validez', por: 'Dos premisas afirmativas pueden dar un silogismo válido.' }]
          : [{ t: VAL.no, ok: true }, { t: VAL.si, tag: 'validez', por: 'El diagrama de las premisas no basta para mostrar la conclusión.' }, { t: 'No se puede saber si es válido sin saber si las premisas son verdaderas.', tag: 'validez', por: 'La validez depende de la forma, no de la verdad de las premisas.' }, { t: 'Es válido, porque su conclusión tiene los mismos términos que las premisas.', tag: 'validez', por: 'Compartir términos no garantiza que la conclusión se siga.' }, { t: 'Es válido, porque las dos premisas tienen la misma forma.', tag: 'validez', por: 'La forma de cada premisa no decide la validez del conjunto.' }];
        return RL.mc(R, o.nopt, { q: `<p>Evalúa el silogismo (sin importar si lo que dice es cierto).</p>${RL.estandar([prop(p1, T), prop(p2, T)], prop(c, T))}`, ops, nivel: 'critico', tipo: 'validez', tipoTxt: 'Lógica · validez del silogismo', exp: v ? 'Al dibujar las premisas en el diagrama de Venn, la conclusión ya queda representada: es válido.' : 'Al dibujar las premisas, el diagrama NO muestra la conclusión: queda una zona sin sombrear o una x que podría estar fuera. Es inválido.', extraSol: figVenn([p1, p2], T), pide: 'decide si la conclusión se sigue necesariamente de las premisas, aunque las premisas sean falsas.', donde: 'dibuja tres círculos (S, P, M). Sombrea lo que niegan las premisas universales y marca la x de las particulares. ¿Se ve ya la conclusión?', key: `l12v:${ti}:${fi}` });
      } },
      // 4) ¿Qué conclusión se sigue?
      { d: 3, nivel: 'critico', kind: 'pasos', tipoTxt: 'Lógica · conclusión necesaria', gen: (R, o) => {
        // Sin las dos formas en que la lógica tradicional sí saca una conclusión que la moderna no acepta.
        const FC = FORMAS.filter(f => !['AMP-AMS', 'AMP-ESM'].includes(f[0].join('') + '-' + f[1].join('')));
        const ti = R.int(0, TRI.length - 1), fi = R.int(0, FC.length - 1), T = terminos(TRI[ti]), [p1, p2, c] = FC[fi], v = valida([p1, p2], c);
        const ningunaT = `Ninguna: de estas premisas no se sigue nada necesario sobre ${T.S.pl} y ${T.P.pl}.`;
        const cands = { A: [['A', 'P', 'S'], ['E', 'S', 'P'], ['O', 'S', 'P']], E: [['A', 'S', 'P'], ['I', 'S', 'P'], ['A', 'P', 'S']], I: [['A', 'S', 'P'], ['E', 'S', 'P'], ['O', 'S', 'P']], O: [['E', 'S', 'P'], ['A', 'S', 'P'], ['I', 'S', 'P']] }[c[0]];
        // Solo distractores que NO se siguen de las premisas (por si acaso, se comprueba con el diagrama).
        const dis = cands.filter(x => !valida([p1, p2], x)).map(x => ({ t: esc(prop(x, T)), tag: 'noconcluye', por: 'El diagrama de las premisas no garantiza esta afirmación.' }));
        const ops = v ? [{ t: esc(prop(c, T)), ok: true }].concat(dis).concat([{ t: esc(ningunaT), tag: 'validez', por: 'Sí se sigue una conclusión: el diagrama la muestra.' }])
          : [{ t: esc(ningunaT), ok: true }, { t: esc(prop(c, T)), tag: 'noconcluye', por: 'Parece seguirse, pero el diagrama no la garantiza.' }].concat(dis);
        return RL.mc(R, o.nopt, { q: `<p>Si las dos premisas fueran verdaderas, ¿qué conclusión se seguiría necesariamente?</p>${RL.estandar([prop(p1, T), prop(p2, T)], '¿?')}`, ops, nivel: 'critico', tipo: 'conclusion', tipoTxt: 'Lógica · conclusión necesaria', exp: v ? `Se sigue ${RL.cita(prop(c, T))}: el diagrama de las premisas ya la muestra.` : 'Ninguna de las afirmaciones queda garantizada por el diagrama de las premisas.', extraSol: figVenn([p1, p2], T), pide: 'busca la única afirmación que tiene que ser verdadera si las premisas lo son.', donde: 'dibuja las premisas en un diagrama de Venn y lee lo que queda representado sobre S y P.', key: `l12n:${ti}:${fi}` });
      } },
      // 5) Validez y verdad (conceptual).
      { d: 1, nivel: 'identificacion', kind: 'concepto', tipoTxt: 'Lógica · validez y verdad', gen: (R, o) => {
        const B = [
          ['Un argumento válido puede tener una conclusión falsa si alguna de sus premisas es falsa.', ['Un argumento válido siempre tiene una conclusión verdadera.', 'Si la conclusión es verdadera, el argumento es válido.', 'Un argumento con premisas falsas no puede ser válido.', 'Si las premisas son verdaderas, el argumento es válido.']],
          ['Si un argumento es válido y sus premisas son verdaderas, su conclusión tiene que ser verdadera.', ['Si un argumento es válido, sus premisas son verdaderas.', 'Si la conclusión es falsa, el argumento es inválido.', 'Si la conclusión es verdadera, las premisas también lo son.', 'Un argumento inválido siempre tiene la conclusión falsa.']],
          ['Un argumento puede ser inválido aunque sus premisas y su conclusión sean verdaderas.', ['Si las premisas y la conclusión son verdaderas, el argumento es válido.', 'Un argumento inválido siempre tiene alguna premisa falsa.', 'La validez depende de que la conclusión sea verdadera.', 'Un argumento inválido nunca tiene la conclusión verdadera.']]
        ];
        const i = R.int(0, B.length - 1);
        return simple(R, o.nopt, '<p>¿Cuál de estas afirmaciones sobre los argumentos es correcta?</p>', B[i][0], B[i][1].map(x => [x, 'validez', 'Confunde la validez (la forma) con la verdad (el contenido).']), { nivel: 'identificacion', tipo: 'validez', tipoTxt: 'Lógica · validez y verdad', exp: 'La validez es una propiedad de la forma: garantiza que, SI las premisas son verdaderas, la conclusión también lo será. No dice nada de si las premisas lo son.', pide: 'elige la afirmación que respeta la diferencia entre validez y verdad.', donde: 'recuerda: válido = imposible que las premisas sean verdaderas y la conclusión falsa. Prueba cada opción con un ejemplo de premisas falsas.', key: `l12t:${i}` });
      } }
    ]
  };

  // =====================================================================================
  // 1.3 Análisis, interpretación y juicios de valor
  // =====================================================================================
  // [oración, 'h' (hecho comprobable) | 'o' (opinión o juicio de valor), palabra valorativa si es opinión]
  const HO = [
    ['El Ecuador adoptó el dólar como moneda oficial en el año 2000.', 'h'], ['El dólar es la mejor moneda que pudo elegir el Ecuador.', 'o', 'la mejor'],
    ['El Cotopaxi es un volcán activo.', 'h'], ['El Cotopaxi es el volcán más hermoso del mundo.', 'o', 'más hermoso'],
    ['La EPN tiene su campus principal en Quito.', 'h'], ['Estudiar en la EPN es una experiencia maravillosa.', 'o', 'maravillosa'],
    ['El agua hierve a 100 °C a nivel del mar.', 'h'], ['Tomar agua caliente en la mañana es una costumbre deliciosa.', 'o', 'deliciosa'],
    ['Las islas Galápagos pertenecen al Ecuador.', 'h'], ['Todos los ecuatorianos deberían visitar Galápagos al menos una vez.', 'o', 'deberían'],
    ['El examen de admisión tiene preguntas de opción múltiple.', 'h'], ['Las preguntas de opción múltiple son injustas.', 'o', 'injustas'],
    ['La fanesca se prepara tradicionalmente en Semana Santa.', 'h'], ['La fanesca es el plato más rico de la cocina ecuatoriana.', 'o', 'más rico'],
    ['El reciclaje reduce la cantidad de basura que llega a los rellenos sanitarios.', 'h'], ['Es vergonzoso que alguien no recicle en su casa.', 'o', 'vergonzoso'],
    ['En Guayaquil el clima es más cálido que en Quito.', 'h'], ['Guayaquil es una ciudad más agradable que Quito.', 'o', 'más agradable'],
    ['El fútbol se juega con once jugadores por equipo.', 'h'], ['El fútbol es un deporte aburrido.', 'o', 'aburrido']
  ];
  const HECHOS = HO.filter(x => x[1] === 'h'), OPIN = HO.filter(x => x[1] === 'o');
  C.ln13 = {
    objetivo: ['Distinguir hechos (comprobables) de opiniones y juicios de valor.', 'Reconocer las palabras que expresan una valoración.', 'Formular un juicio propio y defenderlo con razones.'],
    teoria: RL.clase({
      intro: 'Analizar un texto es separar lo que se informa de lo que se valora. Interpretarlo es explicar qué quiere decir. Y juzgarlo es tomar una posición propia con razones.',
      reglas: [
        { t: '1. Hecho', regla: 'Una <b>afirmación de hecho</b> se puede comprobar con datos, documentos u observación. Al comprobarla, puede resultar verdadera o falsa.', si: ['El Ecuador adoptó el dólar en el año 2000.'] },
        { t: '2. Opinión y juicio de valor', regla: 'Expresa una valoración, un gusto o una recomendación de alguien. No se comprueba: se argumenta. Suele llevar adjetivos valorativos (hermoso, injusto, mejor), verbos de opinión (creo, pienso) o de deber (debería, hay que).', si: ['El Cotopaxi es el volcán <b>más hermoso</b> del mundo.', 'Todos <b>deberían</b> visitar Galápagos.'] },
        { t: '3. Juicio propio', regla: 'Un buen juicio de valor dice qué piensas y da razones comprobables: «La biblioteca debería abrir los domingos, porque muchos estudiantes trabajan entre semana».' }
      ],
      cierre: 'Cuidado: «El Ecuador tiene 30 provincias» es una afirmación de hecho, y es falsa: tiene 24. Lo que decide es si se puede comprobar, no si es verdadera ni si estás de acuerdo.'
    }),
    ej: [[0, 2], [2, 4]],
    errores: ['Creer que una opinión con la que estás de acuerdo es un hecho.', 'Creer que un dato que no conoces es una opinión.', 'No ver la palabra valorativa («mejor», «debería», «injusto») que convierte la oración en opinión.'],
    tarjetas: [],
    escritura: {
      consignas: ['Escribe un párrafo de 5 a 7 oraciones con tu juicio sobre esta afirmación: «Los colegios deberían empezar las clases a las ocho y no a las siete». Distingue los hechos que usas de tu opinión.', 'Escribe un párrafo de 5 a 7 oraciones con tu juicio sobre si las redes sociales ayudan o perjudican al estudio. Da al menos dos razones.', 'Escribe un párrafo de 5 a 7 oraciones sobre si la ciudad debería prohibir los autos en el centro histórico los domingos. Presenta tu postura y una razón contraria.'],
      rubrica: [['Postura clara', 'Se entiende qué piensas desde la primera oración.'], ['Razones', 'Das al menos dos razones, y al menos una se puede comprobar.'], ['Hechos y opiniones', 'Separas lo que es dato de lo que es tu valoración.'], ['Respeto a la otra postura', 'Mencionas una opinión distinta sin deformarla.'], ['Norma', 'Puntuación y concordancia correctas.']]
    },
    preguntas: [
      { d: 1, nivel: 'critico', kind: 'concepto', tipoTxt: 'Crítica · hecho u opinión', gen: (R, o) => {
        const quiere = R.int(0, 1) ? 'h' : 'o', base = quiere === 'h' ? HECHOS : OPIN, otros = quiere === 'h' ? OPIN : HECHOS;
        const i = R.int(0, base.length - 1), dis = RL.barajar(R, otros).slice(0, 4);
        return simple(R, o.nopt, `<p>¿Cuál de estas oraciones expresa ${quiere === 'h' ? 'un <b>hecho</b> (algo que se puede comprobar)' : 'una <b>opinión</b> o un juicio de valor'}?</p>`, base[i][0], dis.map(x => [x[0], quiere === 'h' ? 'esopinion' : 'eshecho', quiere === 'h' ? `Es una opinión: «${x[2]}» expresa una valoración.` : 'Es un hecho: se puede comprobar.']), { nivel: 'critico', tipo: 'hecho', tipoTxt: 'Crítica · hecho u opinión', exp: quiere === 'h' ? 'Se puede comprobar con datos o documentos: es un hecho.' : `«${esc(base[i][2])}» expresa una valoración: es una opinión.`, extraSol: RL.etiquetas([base[i]].concat(dis).map(x => ({ e: x[1] === 'h' ? 'Hecho' : 'Opinión', t: x[0] }))), pide: quiere === 'h' ? 'busca la oración que se puede verificar.' : 'busca la oración que valora, recomienda o expresa un gusto.', donde: 'busca palabras valorativas (mejor, hermoso, injusto, debería). Si no hay y la oración se puede comprobar, es un hecho.', key: `j13h:${quiere}:${i}:${dis.map(x => HO.indexOf(x)).join('.')}` });
      } },
      { d: 2, nivel: 'critico', kind: 'problema', tipoTxt: 'Crítica · palabra valorativa', gen: (R, o) => {
        const i = R.int(0, OPIN.length - 1), [t, , w] = OPIN[i];
        const todas = t.replace(/[.,]/g, '').split(' ').filter(x => !w.split(' ').includes(x));
        const pal = todas.filter(x => x.length > 3).concat(todas.filter(x => x.length <= 3 && x.length > 1));
        const no = RL.barajar(R, pal.slice(0, Math.max(4, todas.filter(x => x.length > 3).length))).slice(0, 4).map(x => [x, 'eshecho', 'No expresa una valoración.']);
        return simple(R, o.nopt, `<p>¿Qué expresión convierte esta oración en una opinión?</p>${caja(esc(t))}`, w, no, { nivel: 'critico', tipo: 'hecho', tipoTxt: 'Crítica · palabra valorativa', exp: `«${esc(w)}» es una valoración: depende del punto de vista de quien habla.`, pide: 'encuentra la palabra o expresión que valora.', donde: 'busca un adjetivo de valoración, un superlativo («el más…») o un verbo de deber («debería»).', key: `j13w:${i}` });
      } },
      { d: 3, nivel: 'critico', kind: 'pasos', tipoTxt: 'Crítica · cuántos hechos', gen: (R, o) => {
        const k = R.int(1, 3), hs = RL.barajar(R, HECHOS).slice(0, k), os = RL.barajar(R, OPIN).slice(0, 4 - k), ors = RL.barajar(R, hs.concat(os));
        const ops = [0, 1, 2, 3, 4].map(n => ({ t: n === 1 ? 'Una' : ['Ninguna', 'Una', 'Dos', 'Tres', 'Cuatro'][n], ok: n === k, tag: n === k ? null : n > k ? 'esopinion' : 'eshecho', por: n > k ? 'Cuentas como hecho alguna opinión.' : 'Cuentas como opinión algún hecho.' }));
        return RL.mc(R, o.nopt, { q: `<p>¿Cuántas de estas oraciones expresan hechos comprobables?</p>${RL.caja(ors.map((x, i) => `<span class="lpn">(${i + 1})</span>&nbsp;${esc(x[0])}`).join('<br>'), 'lmini')}`, ops, fijo: true, nivel: 'critico', tipo: 'hecho', tipoTxt: 'Crítica · cuántos hechos', exp: `${k === 1 ? 'Solo una' : 'Son ' + ['', '', 'dos', 'tres'][k]}: ${ors.map((x, i) => (x[1] === 'h' ? `(${i + 1})` : '')).filter(Boolean).join(', ')}.`, extraSol: RL.etiquetas(ors.map(x => ({ e: x[1] === 'h' ? 'Hecho' : 'Opinión', t: x[0] }))), pide: 'cuenta las oraciones que se pueden comprobar.', donde: 'marca en cada oración si hay una palabra valorativa. Las que no la tienen y se pueden verificar son hechos.', key: `j13c:${ors.map(x => HO.indexOf(x)).join('.')}` });
      } }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
