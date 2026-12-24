/* Rumbo · Verbal y Lenguaje · motor de presentación (window.RLEN).
 * No tiene contenido propio: lo usan los bancos de textos (len-textos-*.js), los generadores (data-len-*.js),
 * el ensamblador (data-len.js) y el curso (len-curso.js). Partes:
 *  1. Legibilidad: sílabas, Fernández-Huerta (1959) e INFLESZ (Barrio-Cantalejo y otros, 2008).
 *  2. Textos con líneas FIJAS: se cortan una sola vez por número de caracteres (≤ caracteresPorLinea del temario),
 *     no por el ancho de la pantalla. Así los números de línea coinciden en la computadora y en el celular
 *     (en pantallas chicas se reduce la letra o se desliza de lado; nunca se reacomoda el texto).
 *  3. Preguntas de opción múltiple con letras fijas: la solución puede citar letras, líneas y por qué falla
 *     cada distractor (con su etiqueta: anzuelo léxico, demasiado absoluta, no se menciona…). Pistas en 3 pasos.
 *  4. Formatos de ítem: espacio en blanco, partes subrayadas con letra, oración a mejorar, párrafo con oraciones
 *     numeradas, ordenar con números romanos, argumento en recuadro, forma estándar.
 *  5. Figuras: diagrama de argumento (convergente / enlazado), Venn de tres círculos, condicionales, tabla de
 *     falacia, hecho u opinión, corrección con «esfero rojo», concordancia con flecha, bandas del párrafo y
 *     organizador gráfico.
 *  6. En la página: pantalla dividida (texto | pregunta) o pestañas en el celular, tachar opciones, subrayar y
 *     resaltar en la práctica, tamaño de letra y posición del texto que se conservan al volver a dibujar.
 * Funciona en node (pruebas) sin DOM: la parte 6 solo se activa en el navegador.
 */
(function (root) {
  'use strict';
  const W = root;
  const TL = () => W.RUMBO_TEMARIO_LEN || {};
  const CPL = () => (TL().lectura && TL().lectura.caracteresPorLinea) || 64;
  const CADA = () => (TL().lectura && TL().lectura.numerarCada) || 5;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const LET = 'ABCDE';
  const avisos = [];
  const aviso = m => { if (avisos.indexOf(m) < 0) { avisos.push(m); if (W.console && console.warn && !W.__rlenSilencio) console.warn('Rumbo · Lenguaje: ' + m); } };

  // =====================================================================================
  // 1. Legibilidad
  // =====================================================================================
  // Sílabas de una palabra (aproximación por núcleos vocálicos con diptongos e hiatos):
  // dos vocales fuertes seguidas (a, e, o y las débiles con tilde) forman hiato; débil + fuerte o débil + débil, diptongo.
  function silabas(w) {
    w = String(w).toLowerCase().replace(/[^a-záéíóúüñ0-9]/g, '');
    if (!w) return 0;
    if (/^[0-9]+$/.test(w)) return Math.max(1, Math.min(6, w.length));
    let n = 0, prev = null;
    for (const ch of w) {
      const fuerte = 'aeoáéóíú'.includes(ch), debil = 'iuü'.includes(ch);
      if (fuerte || debil) {
        if (prev === null) n++;
        else if (fuerte && prev === 'f') n++;
        prev = fuerte ? 'f' : 'd';
      } else prev = null;
    }
    return Math.max(1, n);
  }
  const palabrasDe = s => (String(s).match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+(?:[-'’][A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)*/g) || []);
  const oracionesDe = s => Math.max(1, (String(s).replace(/\s+/g, ' ').trim().match(/[^.!?…]+(?:[.!?…]+[»”’)]*|$)/g) || []).filter(x => palabrasDe(x).length).length);
  function legibilidad(texto) {
    const ps = palabrasDe(texto), n = ps.length || 1, sil = ps.reduce((a, w) => a + silabas(w), 0), f = oracionesDe(texto);
    // Fernández-Huerta: 206,84 − 0,60·P − 1,02·F (P: sílabas por 100 palabras; F: oraciones por 100 palabras).
    const fh = 206.84 - 0.60 * (sil / n * 100) - 1.02 * (f / n * 100);
    // INFLESZ (Szigriszt-Pazos): 206,835 − 62,3·(sílabas / palabras) − (palabras / frases).
    const inf = 206.835 - 62.3 * (sil / n) - n / f;
    const r1 = x => Math.round(x * 10) / 10;
    const escala = inf < 40 ? 'muy difícil' : inf < 55 ? 'algo difícil' : inf < 65 ? 'normal' : inf <= 80 ? 'bastante fácil' : 'muy fácil';
    return { palabras: ps.length, silabas: sil, oraciones: f, fh: r1(fh), inflesz: r1(inf), escala, palabrasPorOracion: r1(n / f) };
  }

  // =====================================================================================
  // 2. Textos con líneas fijas
  // =====================================================================================
  const norm = s => String(s).replace(/\s+/g, ' ').trim();
  // Corta un cuerpo (párrafos separados por una línea en blanco) en renglones de hasta cpl caracteres.
  // La primera línea de cada párrafo lleva sangría (se dibuja con CSS; aquí cuenta 3 caracteres).
  // forma 'verso': cada renglón escrito es un verso y la línea en blanco separa estrofas. forma 'oraciones': el cuerpo es una
  // lista de oraciones numeradas (segmentos de Redacción de la PAA) y cada «línea» es una oración.
  function cortar(cuerpo, cpl, forma) {
    if (forma === 'oraciones') return cuerpo.map(o => ({ t: norm(o), par: 0, ind: false }));
    if (forma === 'verso') { const v = []; String(cuerpo).trim().split(/\n\s*\n/).forEach((e, k) => e.split('\n').map(norm).filter(Boolean).forEach((t, i) => v.push({ t, par: k, ind: false, sep: k > 0 && i === 0 }))); return v; }
    cpl = cpl || CPL();
    const pars = String(cuerpo).trim().split(/\n\s*\n/).map(norm).filter(Boolean);
    const out = [];
    pars.forEach((p, pi) => {
      const ws = p.split(' ');
      let cur = '', first = true;
      const lim = () => cpl - (first ? 3 : 0);
      ws.forEach(w => {
        const cand = cur ? cur + ' ' + w : w;
        if (cand.length > lim() && cur) { out.push({ t: cur, par: pi, ind: first }); first = false; cur = w; }
        else cur = cand;
      });
      if (cur) out.push({ t: cur, par: pi, ind: first });
    });
    return out;
  }
  // Rellena {l:cita} → «línea 3» / «líneas 3–5», {n:cita} → «3» / «3–5», {v:palabra} → «palabra» (línea 3).
  function rangoTxt(r, conPalabra) {
    if (!r) return '';
    const n = r.a === r.b ? String(r.a) : r.a + '–' + r.b;
    if (r.o) return conPalabra ? (r.a === r.b ? 'oración ' + n : 'oraciones ' + n) : n;
    return conPalabra ? (r.a === r.b ? 'línea ' + n : 'líneas ' + n) : n;
  }
  function buscar(tx, cita) {
    const c = norm(cita); if (!c) return null;
    let i = tx.plano.indexOf(c);
    if (i < 0) return null;
    // Una cita que aparece dos veces es ambigua: se toma la primera y se avisa (el autor del banco debe alargarla).
    if (tx.plano.indexOf(c, i + 1) >= 0) aviso(`${tx.id}: la cita «${c}» aparece más de una vez; se toma la primera.`);
    const j = i + c.length - 1;
    const la = tx.L.find(x => x.ini <= i && i <= x.fin), lb = tx.L.find(x => x.ini <= j && j <= x.fin);
    if (!la || !lb) return null;
    return { a: la.n, b: lb.n, ini: i, fin: j, o: tx.forma === 'oraciones' };
  }
  // Palabra suelta para «vocabulario en contexto»: busca la palabra completa (no dentro de otra).
  function buscarPalabra(tx, w) {
    const re = new RegExp('(^|[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?=$|[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ])');
    const m = re.exec(tx.plano); if (!m) return null;
    const i = m.index + m[1].length;
    const la = tx.L.find(x => x.ini <= i && i <= x.fin);
    return la ? { a: la.n, b: la.n, ini: i, fin: i + w.length - 1, w } : null;
  }
  function rellenar(tx, s, marcas) {
    return String(s == null ? '' : s).replace(/\{([lnvL]):([^}]+)\}/g, (m, k, cita) => {
      if (k === 'v') {
        const r = buscarPalabra(tx, cita);
        if (!r) { aviso(`${tx.id}: no encuentro la palabra «${cita}» en el texto.`); return '«' + cita + '»'; }
        if (marcas) marcas.push({ l: r.a, w: cita });
        return `«${cita}» (línea ${r.a})`;
      }
      const r = buscar(tx, cita);
      if (!r) { aviso(`${tx.id}: no encuentro la cita «${norm(cita)}» en el texto.`); return k === 'n' ? '?' : 'el texto'; }
      return k === 'L' ? `${cap(rangoTxt(r, true))}: «${esc(norm(cita))}»` : rangoTxt(r, k === 'l');
    });
  }

  const TX = {};          // textos compilados por id
  const ORDEN = [];       // ids en el orden en que se registraron
  // Registra y compila un texto del banco. Formato:
  //   { id, titulo, fuente ('Texto original' o 'Autor, obra (año)'), tipo, tema, long ('corto'|'medio'|'largo'|'par'),
  //     cuerpo, verif: [fuentes de los datos], preguntas: [...] }
  //   Pareado: { id, par: true, intro: 'Los textos A y B tratan sobre…', A: { titulo, fuente, cuerpo }, B: {…}, … }
  function compilar(tx) {
    const partes = tx.par ? [['A', tx.A], ['B', tx.B]] : [[null, tx]];
    const L = []; let plano = '', n = 0;
    partes.forEach(([k, p]) => {
      cortar(p.cuerpo, null, tx.forma).forEach(x => {
        n++;
        const ini = plano ? plano.length + 1 : 0;
        plano = plano ? plano + ' ' + x.t : x.t;
        L.push({ n, t: x.t, ind: x.ind, sep: !!x.sep, par: x.par, parte: k, ini, fin: plano.length - 1 });
      });
    });
    const texto = partes.map(([, p]) => (Array.isArray(p.cuerpo) ? p.cuerpo.join(' ') : p.cuerpo)).join('\n\n');
    const leg = legibilidad(texto);
    const base = leg.inflesz >= 65 ? 1 : leg.inflesz >= 55 ? 2 : 3;
    const largo = leg.palabras >= 600 || tx.par, corto = leg.palabras < 200 && !tx.par;
    const d = Math.max(1, Math.min(3, base + (largo ? 1 : 0) - (corto ? 1 : 0) + (leg.palabrasPorOracion > 28 ? 1 : 0)));
    return Object.assign(tx, { L, plano, leg, d, palabras: leg.palabras, nLineas: n });
  }
  function texto(tx) {
    if (!tx || !tx.id) throw new Error('RLEN.texto: falta id');
    if (TX[tx.id]) { aviso('texto repetido: ' + tx.id); return TX[tx.id]; }
    compilar(tx);
    TX[tx.id] = tx; ORDEN.push(tx.id);
    preparar(tx);
    return tx;
  }
  // Agrega preguntas a un texto ya registrado (van después de las suyas, para no cambiar los números guardados).
  function agregar(id, ps) {
    const tx = TX[id]; if (!tx) { aviso('RLEN.agregar: no existe el texto ' + id); return; }
    tx.preguntas = (tx.preguntas || []).concat(ps); preparar(tx);
  }
  // Pregunta «¿qué línea prueba la respuesta?» (tipo prueba): repite la pregunta n del mismo texto y ofrece citas con su
  // línea. citas: [la que prueba, [otra, por qué no]…]. Así se entiende sola y, en el simulacro, va justo después de la n.
  // Si n es un texto, es la pregunta completa (sola, sin otra antes).
  const prueba = (n, sub, citas, exp) => ({ sub, nivel: 'critico', tipo: 'prueba', d: 2, estilo: 'PAA', [typeof n === 'number' ? 'tras' : 'q']: n, o: citas.map((c, i) => (i ? ['{L:' + c[0] + '}', 'linea', c[1]] : ['{L:' + c + '}'])), ev: [citas[0]], exp });
  // Preguntas: se resuelven las referencias a líneas.
  function preparar(tx) {
    (tx.preguntas || []).forEach((p, i) => {
      if (p.qR) return;
      p.n = i + 1; p.tx = tx.id;
      if (p.tras) p.q = `Piensa en esta pregunta sobre el texto: «${String(tx.preguntas[p.tras - 1].q).replace(/«/g, '“').replace(/»/g, '”')}». ¿Qué parte del texto prueba mejor su respuesta?`;
      const marcas = [];
      p.qR = rellenar(tx, p.q, marcas);
      p.marcas = marcas;
      p.oR = (p.o || []).map(o => { const a = Array.isArray(o) ? o : [o]; return { t: rellenar(tx, a[0]), tag: a[1] || null, por: rellenar(tx, a[2] || '') }; });
      p.expR = rellenar(tx, p.exp || '');
      p.evR = (p.ev ? [].concat(p.ev) : []).map(c => { const r = buscar(tx, c); if (!r) aviso(`${tx.id} · pregunta ${i + 1}: la evidencia «${norm(c)}» no está en el texto.`); return { cita: norm(c), r }; });
    });
  }
  const lineasDe = (tx, a, b) => tx.L.filter(x => x.n >= a && x.n <= b).map(x => x.t).join(' ');

  // ---------- Dibujo del texto ----------
  // o: { herr: herramientas de subrayar y resaltar (práctica), marcas: [{l, w}] palabras a resaltar (vocabulario),
  //      compacto: sin barra (ejemplos y revisión) }
  function lineaHTML(x, o, k0) {
    const marcas = (o.marcas || []).filter(m => m.l === x.n);
    let k = k0;
    const words = x.t.split(' ').map(w => {
      const i = k++;
      const voc = marcas.some(m => w.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/g, '') === m.w);
      return o.herr || voc ? `<span class="w${voc ? ' voc' : ''}" data-w="${i}">${esc(w)}</span>` : esc(w);
    });
    const num = x.n % CADA() === 0 ? String(x.n) : x.n === 1 ? '<span class="lno-l">Línea</span>' : '';
    return { h: `<div class="ll${x.ind ? ' ind' : ''}${x.sep ? ' sep' : ''}" data-l="${x.n}"><span class="lno" aria-hidden="true">${num}</span><span class="lt">${words.join(' ')}</span></div>`, k };
  }
  function cab(p, etq) {
    return `<div class="ltx-h">${etq ? `<b class="ltx-etq">${esc(etq)}</b>` : ''}<span class="ltx-tit">${esc(p.titulo)}</span><span class="ltx-src">${p.fuenteHTML || esc(p.fuente || 'Texto original')}</span></div>`;
  }
  // Gráfico que acompaña a un texto: { tipo: 'barras', titulo, unidad, datos: [[etiqueta, valor]…], nota } o
  // { tipo: 'tabla', titulo, cab: […], filas: [[…]…], nota }. Las barras llevan su valor escrito (se leen sin el color).
  function grafico(g) {
    const nota = g.nota ? `<p class="small muted lgr-n">${esc(g.nota)}</p>` : '';
    if (g.tipo === 'tabla') return `<figure class="lgr"><figcaption>${esc(g.titulo)}</figcaption><div class="tw"><table><tr>${g.cab.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr>${g.filas.map(f => `<tr>${f.map((c, i) => (i ? `<td>${esc(String(c))}</td>` : `<th scope="row">${esc(String(c))}</th>`)).join('')}</tr>`).join('')}</table></div>${nota}</figure>`;
    const mx = Math.max(...g.datos.map(d => d[1]));
    return `<figure class="lgr"><figcaption>${esc(g.titulo)}</figcaption><div class="lgr-b" role="list">${g.datos.map(([e, v]) => `<div class="lgr-f" role="listitem"><span class="lgr-e">${esc(e)}</span><span class="lgr-z"><span class="lgr-v" style="width:${Math.round(v / mx * 100)}%"></span></span><b class="lgr-x">${esc(String(v).replace('.', ','))}</b></div>`).join('')}</div>${g.unidad ? `<p class="small muted lgr-n">${esc(g.unidad)}</p>` : ''}${nota}</figure>`;
  }
  function html(tx, o) {
    o = o || {};
    if (typeof tx === 'string') tx = TX[tx];
    if (!tx) return '';
    let k = 0, body = '';
    const partes = tx.par ? ['A', 'B'] : [null];
    partes.forEach(pk => {
      const p = pk ? tx[pk] : tx;
      let ls = '';
      if (tx.forma === 'oraciones') { body += `${cab(p, '')}<div class="ltx-or" role="document">${tx.L.map(x => `<span class="lpn">(${x.n})</span>&nbsp;${esc(x.t)}`).join(' ')}</div>`; return; }
      tx.L.filter(x => x.parte === pk).forEach(x => { const r = lineaHTML(x, o, k); ls += r.h; k = r.k; });
      body += `${cab(p, pk ? 'Texto ' + pk : '')}<div class="ltx-lines" role="document">${ls}</div>${p.grafico ? grafico(p.grafico) : ''}`;
    });
    const bar = o.compacto ? '' : `<div class="ltx-bar" role="toolbar" aria-label="Herramientas del texto"><button type="button" class="lb" data-lfs="-1" aria-label="Letra más pequeña">A−</button><button type="button" class="lb" data-lfs="1" aria-label="Letra más grande">A+</button>${o.herr && tx.forma !== 'oraciones' ? `<span class="lsep"></span><button type="button" class="lb" data-lmode="u" aria-pressed="false">Subrayar</button><button type="button" class="lb" data-lmode="h" aria-pressed="false">Resaltar</button><button type="button" class="lb" data-lclear="1">Borrar marcas</button>` : ''}</div>`;
    return `<div class="ltx${o.herr ? ' herr' : ''}" data-tx="${esc(tx.id)}" aria-label="Texto: ${esc(tx.par ? tx.intro : tx.titulo)}">${bar}${tx.par ? `<p class="ltx-intro">${esc(tx.intro)}</p>` : ''}<div class="ltx-scroll">${body}</div><p class="ltx-meta small muted">${tx.palabras} palabras · ${tx.nLineas} ${tx.forma === 'oraciones' ? 'oraciones' : tx.forma === 'verso' ? 'versos' : 'líneas'}</p></div>`;
  }

  // =====================================================================================
  // 3. Opción múltiple con letras fijas, solución y pistas
  // =====================================================================================
  // Etiquetas de los distractores (también son códigos MIS: ver data-len.js).
  const TAGS = {
    anzuelo: 'anzuelo léxico', absoluto: 'demasiado absoluta', noresponde: 'verdadera, pero no responde', contradice: 'contradice el texto',
    nomenciona: 'no se menciona', detalle: 'detalle en vez de idea principal', temaidea: 'tema en vez de idea principal', amplia: 'demasiado amplia',
    sobreinf: 'va más allá del texto', propio: 'conocimiento propio, no del texto', causainv: 'causa y efecto invertidos', correlacion: 'correlación tomada como causa',
    tercero: 'opinión de un tercero atribuida al autor', opuesto: 'lo contrario', parcial: 'solo una parte',
    validez: 'confunde validez con verdad', consecuente: 'afirma el consecuente', antecedente: 'niega el antecedente', falpalabra: 'falacia por palabras sueltas',
    noconcluye: 'no se sigue de las premisas', irrelevante: 'no afecta el argumento',
    comasuj: 'coma entre sujeto y verbo', comainc: 'falta la coma del inciso', comavoc: 'falta la coma del vocativo', cercano: 'concuerda con lo más cercano',
    haber: '«haber» impersonal en plural', pospuesto: 'sujeto pospuesto', dequeismo: 'dequeísmo', queismo: 'queísmo', pasivarefl: 'pasiva refleja sin concordancia',
    leles: '«le» por «les»', tiempos: 'tiempos verbales incoherentes', genero: 'concordancia de género o número', gerundio: 'gerundio mal usado',
    paralelismo: 'falta de paralelismo', modificador: 'modificador mal ubicado', redundancia: 'redundancia', impropiedad: 'impropiedad léxica',
    conector: 'conector que no corresponde', hacer: '«hacer» impersonal en plural', comaenum: 'falta la coma de la enumeración', comay: 'coma antes de «y»', comacon: 'falta la coma del conector', dospuntos: 'dos puntos mal usados', comillas: 'punto mal ubicado con comillas', apertura: 'falta el signo de apertura', mayus: 'mayúscula mal usada', punto: 'signo de puntuación mal usado',
    sinerror: 'había un error', inventa: 'error inventado', estructura: 'estructura equivocada', orden: 'orden sin lógica', cambia: 'cambia el sentido', ambigua: 'sigue siendo ambigua',
    sentido: 'no encaja con el sentido', necesario: 'es un dato necesario', tipotexto: 'tipo de texto equivocado', principal: 'es la idea principal, no una secundaria', eshecho: 'es un hecho comprobable', esopinion: 'es una opinión', credib: 'fuente poco confiable para esto', sesgo: 'muestra una postura', premisa: 'es una premisa, no la conclusión', registro: 'registro inadecuado', funcion: 'función equivocada', elemento: 'elemento equivocado', falacia: 'otra falacia',
    figura: 'otra figura literaria', directa: 'lo dice de forma directa', sinestilo: 'da un dato, pero no enriquece el estilo', repite: 'repite lo que ya está', falta: 'deja fuera una idea', agrega: 'agrega algo que el texto no dice', haceFalta: 'esa oración hace falta', grafico: 'dato mal leído en el gráfico', linea: 'esa parte no lo prueba'
  };
  const TIPOS = {
    literal: ['concepto', 'Literal', 'Te piden un dato que el texto dice de forma explícita. No hace falta deducir: hay que encontrarlo.'],
    secuencia: ['concepto', 'Literal · secuencia', 'Te piden el orden en que ocurren las cosas según el texto.'],
    parafrasis: ['problema', 'Literal · paráfrasis', 'Te piden la opción que dice lo mismo que el texto, con otras palabras.'],
    vocabulario: ['problema', 'Vocabulario en contexto', 'Te piden el significado que la palabra tiene en ESTE texto, no su significado más común. Prueba a cambiarla por cada opción.'],
    tema: ['concepto', 'Tema', 'Te piden de qué trata el texto en general, en pocas palabras.'],
    idea: ['problema', 'Idea principal', 'Te piden lo que el autor afirma sobre el tema en TODO el texto, no un detalle de un párrafo.'],
    titulo: ['problema', 'Título', 'Te piden el título que abarca todo el texto sin decir más de lo que dice.'],
    resumen: ['problema', 'Resumen', 'Te piden la opción que recoge las ideas importantes, sin detalles ni datos inventados.'],
    secundaria: ['concepto', 'Idea secundaria', 'Te piden una idea que apoya o desarrolla la principal.'],
    proposito: ['problema', 'Propósito del autor', 'Te piden para qué escribió el autor el texto (informar, convencer, narrar, criticar…).'],
    tono: ['problema', 'Tono', 'Te piden la actitud del autor hacia el tema. Fíjate en los adjetivos y en cómo califica lo que cuenta.'],
    supuesto: ['pasos', 'Supuesto', 'Te piden algo que el autor da por cierto sin decirlo y sin lo cual su razonamiento no funciona.'],
    conclusion: ['pasos', 'Conclusión', 'Te piden lo que se puede concluir con lo que dice el texto, sin agregar nada.'],
    inferencia: ['problema', 'Inferencia', 'Te piden algo que el texto no dice directamente, pero que se deduce de lo que sí dice.'],
    causa: ['problema', 'Causa y efecto', 'Te piden qué provoca qué según el texto. Cuidado con invertir la causa y el efecto.'],
    comparacion: ['problema', 'Comparación', 'Te piden en qué se parecen o se diferencian dos cosas según el texto.'],
    estructura: ['problema', 'Estructura', 'Te piden cómo está organizado el texto (problema y solución, causa y efecto, comparación, cronología…).'],
    funcion: ['problema', 'Función de una parte', 'Te piden para qué sirve esa oración o ese párrafo dentro del texto.'],
    enunciado: ['concepto', 'Leer un enunciado', 'Te piden reconocer qué pregunta el problema y qué datos sirven. Subraya la pregunta y encierra cada dato con su unidad.'],
    narrador: ['concepto', 'Narrador', 'Te piden quién cuenta la historia y cuánto sabe de los personajes. Fíjate en la persona de los verbos (yo, él, ella) y en si el narrador cuenta lo que piensan.'],
    tipotexto: ['concepto', 'Tipo de texto', 'Te piden si el texto informa, argumenta, narra o describe.'],
    tesis: ['pasos', 'Tesis', 'Te piden la postura que el autor defiende.'],
    evidencia: ['pasos', 'Evidencia', 'Te piden qué dato o razón del texto apoya una afirmación.'],
    fortalece: ['pasos', 'Fortalecer', 'Te piden el dato que, si fuera cierto, haría MÁS creíble la conclusión.'],
    debilita: ['pasos', 'Debilitar', 'Te piden el dato que, si fuera cierto, haría MENOS creíble la conclusión.'],
    credibilidad: ['pasos', 'Credibilidad', 'Te piden juzgar qué tan confiable es una fuente o un dato.'],
    sesgo: ['pasos', 'Sesgo', 'Te piden detectar una inclinación del autor que deja fuera información o la presenta de un solo lado.'],
    analogia: ['pasos', 'Analogía', 'Te piden evaluar una comparación que el autor usa para argumentar.'],
    pareado: ['pasos', 'Textos pareados', 'Te piden relacionar los dos textos: en qué coinciden, en qué discrepan o cómo respondería un autor al otro.'],
    falacia: ['pasos', 'Falacia', 'Te piden el defecto del razonamiento. Mira la estructura del argumento, no palabras sueltas.'],
    logica: ['problema', 'Razonamiento', 'Te piden qué se sigue de las premisas. Solo vale lo que las premisas obligan a aceptar.'],
    prueba: ['pasos', 'La parte que prueba', 'Te piden la parte del texto que basta para saber que la respuesta es correcta. Primero responde la pregunta citada; después busca dónde lo dice.'],
    figura: ['concepto', 'Figura literaria', 'Te piden el recurso que usa el autor: comparar, exagerar, dar vida a una cosa… Pregúntate qué se dice y qué se quiere decir.'],
    verso: ['concepto', 'Forma del poema', 'Te piden cómo está hecho el poema: versos (renglones), estrofas (grupos de versos) y rima (sonidos iguales al final).'],
    hablante: ['problema', 'Quién habla en el poema', 'Te piden quién dice el poema, a quién le habla o qué siente. No siempre es el autor: es una voz creada por él.'],
    grafico: ['problema', 'Texto con gráfico', 'Te piden un dato del gráfico o compararlo con lo que dice el texto. Lee primero el título y la unidad.'],
    omitir: ['problema', 'Quitar lo que sobra', 'Te piden la oración que repite algo ya dicho. Quítala mentalmente: si no se pierde ningún dato, esa sobra.'],
    general: ['problema', 'Decirlo en general', 'Te piden una oración que abarque todo lo que dicen varias, sin quedarse en una parte ni agregar nada.'],
    integrar: ['pasos', 'Unir ideas', 'Te piden una sola frase que junte todas las ideas importantes. Haz una lista y revisa que no falte ninguna.'],
    adicion: ['problema', 'Agregar con estilo', 'Te piden una oración que haga más vivo el texto, casi siempre con una comparación o una metáfora, sin contradecirlo.'],
    indirecta: ['pasos', 'Decirlo de forma indirecta', 'Te piden una oración que deje ver la idea sin nombrarla: con un gesto, una escena o un detalle.'],
    hecho: ['concepto', 'Hecho u opinión', 'Te piden distinguir lo que se puede comprobar de lo que es una valoración.']
  };
  const tipoDe = t => TIPOS[t] || ['problema', t ? t.charAt(0).toUpperCase() + t.slice(1) : 'Pregunta', 'Lee con cuidado qué te pide la pregunta.'];
  // Nivel de comprensión → tipo de ejercicio del motor común (mezcla de los tests: una de cada nivel).
  const KIND = { literal: 'concepto', inferencial: 'problema', critico: 'pasos', identificacion: 'concepto', correccion: 'problema', aplicacion: 'pasos' };
  const NIVEL_TXT = { literal: 'literal', inferencial: 'inferencial', critico: 'crítica', identificacion: 'de identificación', correccion: 'de corrección', aplicacion: 'de aplicación' };

  // Baraja reproducible con R (de app.js).
  function barajar(R, a) { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = R.int(0, i); const t = r[i]; r[i] = r[j]; r[j] = t; } return r; }

  // Arma la salida para instObj (app.js).
  //  sp = { q (HTML), qk?, ops: [{t, ok?, tag?, por?}] (la correcta marcada con ok; o la primera si ninguna),
  //         fijo: true para respetar el orden dado (formatos con letras: reconocer errores, mejorar oraciones…),
  //         ev: [{cita, r}] | [[a, b]], exp (HTML), pistas: [p1, p2, p3]? (si faltan se arman), tipo, nivel, d,
  //         key, inst: {…}, extraSol (HTML), titulo (para el renglón de la solución) }
  //  nopt: número de opciones (4 en los dos exámenes). Si hay más distractores de los que caben, se eligen con R.
  function mc(R, nopt, sp) {
    let ops = sp.ops.map(x => (typeof x === 'string' ? { t: x } : Object.assign({}, x)));
    let ci = ops.findIndex(x => x.ok); if (ci < 0) ci = 0;
    const cor = ops[ci];
    let dis = ops.filter((_, i) => i !== ci);
    let sel;
    if (sp.fijo) {
      // Orden fijo: se respetan las posiciones. Si sobran opciones, se quitan distractores del final (no la última
      // si es «No hay error»: esa siempre queda en la E).
      sel = ops.slice();
      while (sel.length > nopt) {
        let k = -1;
        for (let i = sel.length - 1; i >= 0; i--) if (!sel[i].ok && i !== ci && !sel[i].fija) { k = i; break; }
        if (k < 0) break;
        sel.splice(k, 1);
      }
    } else {
      if (dis.length > nopt - 1) dis = barajar(R, dis).slice(0, nopt - 1);
      sel = barajar(R, [cor].concat(dis));
    }
    const pos = sel.map((x, i) => i);
    const corPos = sel.indexOf(cor);
    // Para instObj: la correcta va primero en `o`; v = su posición en pantalla (orden fijo con sort).
    const o = [cor].concat(sel.filter(x => x !== cor)).map(x => ({ t: x.t, v: sel.indexOf(x), mis: x.ok ? null : (x.tag || null) }));
    void pos;
    const letra = i => '(' + LET[i] + ')';
    const ev = (sp.ev || []).map(e => (Array.isArray(e) ? { r: { a: e[0], b: e[1] } } : e)).filter(e => e && e.r);
    const evTxt = ev.map(e => `${rangoTxt(e.r, true)}${e.cita ? ': «' + esc(e.cita) + '»' : ''}`).join('; ');
    const tp = tipoDe(sp.tipo);
    // Pistas progresivas: 1) qué te piden; 2) dónde está la evidencia; 3) qué opciones descartar y por qué.
    let h = sp.pistas && sp.pistas.length === 3 ? sp.pistas.slice() : null;
    if (!h) {
      const p1 = 'Qué te piden: ' + (sp.pide || tp[2]);
      const p2 = 'Dónde está la evidencia: ' + (sp.donde || (ev.length ? 'relee ' + ev.map(e => (e.r.a === e.r.b ? 'la línea ' + e.r.a : 'las líneas ' + e.r.a + '–' + e.r.b)).join(' y ') + '.' : 'vuelve a leer la parte que menciona la pregunta.'));
      const ds = sel.map((x, i) => ({ x, i })).filter(z => !z.x.ok && z.x !== cor && (z.x.tag || z.x.por)).slice(0, 2);
      const fin = s => String(s).trim().replace(/[.\s]+$/, '') + '.';
      const p3 = 'Qué descartar: ' + (sp.p3 || (ds.length ? ds.map(z => `${letra(z.i)} ${z.x.por ? fin(z.x.por) : fin(cap(TAGS[z.x.tag] || ''))}`).join(' ') : 'compara cada opción con el texto y quédate con la que tiene apoyo.'));
      h = [p1, p2, p3].map(s => s.replace(/\.\.$/, '.').replace(/\s+\./g, '.'));
    }
    const sol = `<div class="lsol"><p class="lsol-r"><b>Respuesta: ${letra(corPos)}</b> ${cor.t}</p>
      ${evTxt ? `<p class="lsol-ev"><b>Evidencia:</b> ${evTxt}.</p>` : ''}
      ${sp.exp ? `<p>${sp.exp}</p>` : ''}${sp.extraSol || ''}
      ${sel.some(x => x !== cor) ? `<ul class="lsol-d">${sel.map((x, i) => (x === cor ? '' : `<li><b>${letra(i)}</b> ${x.t}${x.tag && TAGS[x.tag] ? ` <span class="ltag">${esc(TAGS[x.tag])}</span>` : ''}${x.por ? `<span class="lpor">${x.por}</span>` : ''}</li>`)).join('')}</ul>` : ''}</div>`;
    return {
      q: sp.q, conv: sp.qk || '', o, sort: true, sol, h, kind: sp.kind || KIND[sp.nivel] || tp[0], tipo: sp.tipoTxt || tipoTxt(sp.nivel, tp[1]),
      key: sp.key, inst: Object.assign({ nivel: sp.nivel || null, tipo: sp.tipo || null, tags: sel.filter(x => !x.ok && x !== cor).map(x => x.tag || null) }, sp.inst || {})
    };
  }
  const cap = s => String(s).charAt(0).toUpperCase() + String(s).slice(1);
  // Renglón «Literal · Vocabulario en contexto» (nivel de comprensión o de escritura · tipo de pregunta).
  const NIV_ETQ = { literal: 'Literal', inferencial: 'Inferencial', critico: 'Crítica', identificacion: 'Identificación', correccion: 'Corrección', aplicacion: 'Aplicación' };
  function tipoTxt(nivel, t) {
    const n = NIV_ETQ[nivel];
    if (!n) return t;
    const tt = t.replace(/^Literal · /, '');
    return tt.toLowerCase() === n.toLowerCase() ? n : n + ' · ' + tt;
  }

  // Pregunta de un texto del banco → salida para instObj.
  function deTexto(R, nopt, tx, p, extra) {
    if (typeof tx === 'string') tx = TX[tx];
    let ops = p.oR.map((x, i) => ({ t: x.t, ok: i === 0, tag: x.tag, por: x.por }));
    // p.c: posición fija de la correcta (0 = A); los distractores quedan en el orden escrito.
    const fijo = p.c != null;
    if (fijo) { const d = ops.slice(1); d.splice(Math.min(p.c, d.length), 0, ops[0]); ops = d; }
    return mc(R, nopt, Object.assign({ fijo,
      q: p.qR, ops, ev: p.evR.filter(e => e.r), exp: p.expR, tipo: p.tipo, tipoTxt: p.tipoTxt, nivel: p.nivel, pistas: p.pistas,
      key: tx.id + ':' + p.n, inst: { tx: tx.id, p: p.n, marcas: p.marcas, nivel: p.nivel, tipo: p.tipo }
    }, extra || {}));
  }

  // =====================================================================================
  // 4. Formatos de ítem
  // =====================================================================================
  const BL = '<span class="lblank" aria-label="espacio en blanco">__________</span>';
  const blanco = () => BL;
  // Oración con partes subrayadas y su letra debajo: partes = [texto | {u: 'A', t}]
  function subrayadas(partes) {
    // x.mal: la parte lleva el error a propósito (clase lmal: el revisor tipográfico no la toma como errata).
    return `<p class="lsub">${partes.map(x => (typeof x === 'string' ? esc(x) : `<span class="lu"><span class="lu-t">${x.mal ? `<span class="lmal">${esc(x.t)}</span>` : esc(x.t)}</span><span class="lu-l">(${x.u})</span></span>`)).join('')}</p>`;
  }
  // Oración con UNA parte subrayada (mejorar oraciones).
  const subrayada = (antes, parte, despues, conError) => `<p class="lsub1">${esc(antes)}<u class="lu1">${conError ? mal(parte) : esc(parte)}</u>${esc(despues)}</p>`;
  // Texto con un error a propósito (opción incorrecta, original por corregir): clase lmal, sin estilo visible;
  // sirve para que la revisión tipográfica automática no lo cuente como errata de la app.
  function mal(t) { return `<span class="lmal">${esc(t)}</span>`; }
  // Oración completa citada: «…» sin el punto final (el punto va después de las comillas de cierre).
  // Si la oración ya trae comillas angulares, por dentro pasan a ser inglesas: «Dijo: “Mañana hay examen”».
  const cita = t => '«' + esc(String(t).trim().replace(/\.$/, '').replace(/«/g, '“').replace(/»/g, '”')) + '»';
  // Párrafo borrador con oraciones numeradas dentro del párrafo.
  const parrafoNum = ors => `<div class="lbox lpar">${ors.map((o, i) => `<span class="lpn">(${i + 1})</span>&nbsp;${esc(o)}`).join(' ')}</div>`;
  const ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
  const ordenar = items => `<ol class="lrom">${items.map((x, i) => `<li><b>${ROM[i]}.</b> ${esc(x)}</li>`).join('')}</ol>`;
  const romanos = perm => perm.map(i => ROM[i]).join(' – ');
  const caja = (h, cls) => `<div class="lbox${cls ? ' ' + cls : ''}">${h}</div>`;
  // Forma estándar: premisas numeradas, raya y «∴ conclusión».
  const estandar = (pr, concl, o) => `<div class="lstd${o && o.caja === false ? '' : ' lbox'}">${pr.map((p, i) => `<div class="lstd-p"><span class="lstd-n">P${i + 1}</span>${esc(p)}</div>`).join('')}<div class="lstd-line" aria-hidden="true"></div><div class="lstd-c"><span class="lstd-n">∴</span>${esc(concl)}</div></div>`;
  // Hecho u opinión: etiqueta por oración.
  const etiquetas = ors => `<ol class="lhech">${ors.map(o => `<li><span class="pill ${o.e === 'Hecho' ? 'dom' : 'gui'}">${esc(o.e)}</span> ${esc(o.t)}</li>`).join('')}</ol>`;
  // Tabla de la falacia (después de responder).
  const tablaFalacia = f => `<div class="tw"><table class="lfal"><tr><th>Nombre (según Copi)</th><th>Por qué es falacia</th><th>Cómo sería un argumento correcto</th></tr><tr><td><b>${esc(f.nombre)}</b>${f.grupo ? `<br><span class="small muted">${esc(f.grupo)}</span>` : ''}</td><td>${esc(f.por)}</td><td>${esc(f.bien)}</td></tr></table></div>`;
  // Condicional: forma con letras, ejemplo cotidiano y etiqueta válido / inválido.
  const condicional = c => `<div class="lcond"><div class="lcond-f"><span>${esc(c.forma)}</span><span class="pill ${c.valido ? 'dom' : 'teo'}">${c.valido ? 'Válido' : 'Inválido'}${c.nombre ? ': ' + esc(c.nombre) : ''}</span></div>${c.ej ? `<p class="small muted" style="margin:6px 0 0">Ejemplo: ${esc(c.ej)}</p>` : ''}</div>`;
  // «Esfero rojo»: tokens [texto | {mas: ',', regla} | {menos: ',', regla} | {cambia: [de, a], regla}]
  function esfero(tokens) {
    const reglas = [];
    const nota = r => { if (!r) return ''; let i = reglas.indexOf(r); if (i < 0) { reglas.push(r); i = reglas.length - 1; } return `<sup class="lpen-n">${i + 1}</sup>`; };
    const h = tokens.map(t => {
      if (typeof t === 'string') return esc(t);
      if (t.mas != null) return `<ins class="lpen-add">${esc(t.mas)}</ins>${nota(t.regla)}`;
      if (t.menos != null) return `<del class="lpen-del">${esc(t.menos)}</del>${nota(t.regla)}`;
      if (t.cambia) return `<del class="lpen-del">${esc(t.cambia[0])}</del><ins class="lpen-add">${esc(t.cambia[1])}</ins>${nota(t.regla)}`;
      return '';
    }).join('');
    return `<div class="lpen"><p class="lpen-t">${h}</p>${reglas.length ? `<ol class="lpen-r small">${reglas.map(r => `<li>${esc(r)}</li>`).join('')}</ol>` : ''}<p class="lpen-k small muted"><ins class="lpen-add">verde</ins>: se agrega · <del class="lpen-del">rojo</del>: se quita</p></div>`;
  }
  // Concordancia: núcleo del sujeto con doble subrayado, verbo marcado y una flecha que los une (se dibuja en la página).
  //   partes = [texto | {n: 'núcleo'} | {v: 'verbo'}]
  const concordancia = (partes, nota) => `<div class="lconc"><p class="lconc-t">${partes.map(x => (typeof x === 'string' ? esc(x) : x.n != null ? `<span class="cc-n">${esc(x.n)}</span>` : `<span class="cc-v">${esc(x.v)}</span>`)).join('')}</p>${nota ? `<p class="small muted lconc-k">${esc(nota)}</p>` : '<p class="small muted lconc-k"><span class="cc-n">núcleo del sujeto</span> → <span class="cc-v">verbo</span>: deben concordar en número y persona.</p>'}</div>`;
  // Bandas del párrafo: [{rol: 'tema'|'apoyo'|'cierre'|'irrelevante', t, cx: ['conector', …]}]
  const ROL = { tema: 'Oración temática', apoyo: 'Apoyo', cierre: 'Cierre', irrelevante: 'No pertenece' };
  function bandas(ors) {
    const marca = (t, cx) => { let h = esc(t); (cx || []).forEach(c => { h = h.replace(esc(c), `<b class="lcx">${esc(c)}</b>`); }); return h; };
    return `<div class="lband">${ors.map(o => `<span class="lb-${o.rol}" title="${ROL[o.rol] || ''}">${marca(o.t, o.cx)}</span>`).join(' ')}</div><p class="small lband-k">${['tema', 'apoyo', 'cierre'].filter(r => ors.some(o => o.rol === r)).concat(ors.some(o => o.rol === 'irrelevante') ? ['irrelevante'] : []).map(r => `<span class="lb-${r}">${ROL[r]}</span>`).join(' ')}${ors.some(o => o.cx && o.cx.length) ? ' <b class="lcx">conector</b>' : ''}</p>`;
  }
  // Organizador gráfico: {tipo: 'causa'|'problema'|'comparacion'|'secuencia'|'idea', titulo, nodos: [...]} (nodos: textos;
  // en comparación: {a: titulo, b: titulo, filas: [[aspecto, a, b]]}).
  function organizador(g) {
    if (g.tipo === 'comparacion') return `<div class="lorg"><p class="lorg-t">${esc(g.titulo || 'Comparación')}</p><div class="tw"><table><tr><th></th><th>${esc(g.a)}</th><th>${esc(g.b)}</th></tr>${g.filas.map(f => `<tr><th>${esc(f[0])}</th><td>${esc(f[1])}</td><td>${esc(f[2])}</td></tr>`).join('')}</table></div></div>`;
    if (g.tipo === 'idea') return `<div class="lorg"><div class="lorg-main">${esc(g.nodos[0])}</div><div class="lorg-kids">${g.nodos.slice(1).map(n => `<div class="lorg-n">${esc(n)}</div>`).join('')}</div></div>`;
    const sep = '<span class="lorg-arr" aria-hidden="true">→</span>';
    const lab = { causa: ['Causa', 'Efecto'], problema: ['Problema', 'Solución'], secuencia: null }[g.tipo];
    return `<div class="lorg"><p class="lorg-t">${esc(g.titulo || '')}</p><div class="lorg-row">${g.nodos.map((n, i) => `<div class="lorg-n">${lab && i < 2 ? `<small>${lab[i]}</small>` : g.tipo === 'secuencia' ? `<small>${i + 1}</small>` : ''}${esc(n)}</div>`).join(sep)}</div></div>`;
  }

  // Clase tipo pizarra: { intro, reglas: [{ t, regla, si: [ejemplos correctos], no: [incorrectos], cuando, nota }], cierre }
  // (HTML; sin «$», que curso.js lee como fórmula).
  function clase(c) {
    const li = xs => `<ul>${xs.map(x => `<li>${x}</li>`).join('')}</ul>`;
    return `${c.intro ? `<p>${c.intro}</p>` : ''}${(c.reglas || []).map(r => `<div class="board"><h4>${r.t}</h4>${r.regla ? `<div class="law">${r.regla}</div>` : ''}${r.html || ''}
      ${(r.si && r.si.length) || (r.no && r.no.length) ? `<div class="when">${r.si && r.si.length ? `<div><b>✓ Así sí</b>${li(r.si)}</div>` : ''}${r.no && r.no.length ? `<div><b>✗ Así no</b>${li(r.no)}</div>` : ''}</div>` : ''}
      ${r.cuando ? `<p class="small"><b>Cuándo se aplica:</b> ${r.cuando}</p>` : ''}${r.nota ? `<p class="small muted">${r.nota}</p>` : ''}</div>`).join('')}${c.cierre ? `<p>${c.cierre}</p>` : ''}`;
  }

  // ---------- «Reconocer errores» (formato PAA) ----------
  // Marco: 'texto [parte] texto [correcta|con error:etiqueta] …' con exactamente 4 partes entre corchetes (A–D).
  // Una parte puede tener una o más variantes con error: 'correcta|error1:etq1|error2:etq2'.
  function marco(m) {
    const segs = [], re = /\[([^\]]+)\]/g; let i = 0, x;
    while ((x = re.exec(m))) {
      if (x.index > i) segs.push(m.slice(i, x.index));
      const [ok, ...vs] = x[1].split('|');
      segs.push({ ok, vs: vs.map(v => { const k = v.lastIndexOf(':'); return { t: v.slice(0, k), tag: v.slice(k + 1) }; }) });
      i = re.lastIndex;
    }
    if (i < m.length) segs.push(m.slice(i));
    return segs;
  }
  const unir = (segs, pick) => segs.map(x => (typeof x === 'string' ? x : pick(x))).join('');
  // frames: [marco | {m, regla?}]; o: { id (prefijo de la clave), pSinError (0,2), pide, donde(tag) }
  // reglas: { etiqueta: 'texto de la regla' } para la solución (si falta, la explicación del tipo de error).
  function errores(R, nopt, frames, o) {
    o = o || {};
    const fi = R.int(0, frames.length - 1), fr = frames[fi], m = typeof fr === 'string' ? fr : fr.m, segs = marco(m);
    const us = segs.filter(x => typeof x !== 'string');
    if (us.length !== 4) throw new Error('marco sin 4 partes: ' + m);
    const cand = [];
    us.forEach((u, ui) => u.vs.forEach((v, vi) => cand.push([ui, vi])));
    const sinError = !cand.length || R.int(1, 100) <= Math.round((o.pSinError == null ? 0.2 : o.pSinError) * 100);
    const e = sinError ? null : cand[R.int(0, cand.length - 1)];
    const shown = us.map((u, ui) => (e && e[0] === ui ? u.vs[e[1]].t : u.ok));
    let k = 0;
    const partes = segs.map(x => (typeof x === 'string' ? x : { u: LET[k], mal: !!e && e[0] === k, t: shown[k++] }));
    const tag = e ? us[e[0]].vs[e[1]].tag : null;
    const regla = tag ? ((o.reglas || {})[tag] || (W.RLEN_K && W.RLEN_K.MIS[tag] ? W.RLEN_K.MIS[tag].exp : '')) : '';
    const correcta = unir(segs, x => x.ok);
    const ops = shown.map((t, i) => ({ t: e && e[0] === i ? mal(t) : esc(t), ok: !!e && e[0] === i, tag: e && e[0] === i ? null : 'inventa', por: e && e[0] === i ? '' : 'Esta parte es correcta.' }));
    ops.push({ t: 'No hay error', ok: !e, tag: e ? 'sinerror' : null, por: e ? 'Sí hay un error: ' + LET[e[0]] + '.' : '', fija: true });
    let k2 = 0;
    const pen = e ? esfero(segs.map(x => (typeof x === 'string' ? x : (k2++ === e[0] ? { cambia: [us[e[0]].vs[e[1]].t, x.ok], regla: TAGS[tag] ? cap(TAGS[tag]) + '. ' + regla : regla } : x.ok)))) : '';
    return mc(R, Math.max(5, nopt), {
      q: `<p>${o.enun || 'Una de las partes subrayadas tiene un error según la norma. Marca su letra. Si no hay error, marca (E).'}</p>${subrayadas(partes)}`,
      ops, fijo: true, nivel: 'correccion', tipo: 'errores', tipoTxt: 'Corrección · reconocer errores',
      exp: e ? `El error está en (${LET[e[0]]}): «${mal(shown[e[0]])}» debe ser «${esc(us[e[0]].ok)}». ${esc(regla)}` : `Todas las partes subrayadas son correctas: ${cita(correcta)}.`,
      extraSol: pen,
      pide: 'busca la única parte subrayada con un error de norma; si las cuatro están bien, la respuesta es (E). Lee la oración completa antes de decidir.',
      donde: o.donde ? o.donde(tag) : 'revisa primero el verbo y con qué concuerda; después, las comas y las preposiciones.',
      p3: (() => { const bien = barajar(R, [0, 1, 2, 3].filter(i => !e || i !== e[0])).slice(0, 2).sort(); return `(${LET[bien[0]]}) «${esc(shown[bien[0]])}» y (${LET[bien[1]]}) «${esc(shown[bien[1]])}» están bien escritas: no las marques.`; })(),
      key: (o.id || 'err') + ':' + fi + ':' + (e ? e.join('.') : 'E')
    });
  }

  // =====================================================================================
  // 5. Figuras SVG: diagrama de argumento y Venn de tres círculos
  // =====================================================================================
  // Diagrama de argumento (Copi): círculos numerados con flechas hacia la conclusión. Premisas convergentes: una flecha
  // cada una. Premisas enlazadas: unidas con «+» y una llave, y una sola flecha.
  //   d = { grupos: [[1], [2, 3]], c: 4, textos?: {1: '…'} }  (cada grupo: una premisa sola o varias enlazadas)
  function diagrama(d) {
    const R = 17, gx = 30, top = 30, y2 = 150;
    const items = []; d.grupos.forEach((g, gi) => g.forEach((n, k) => items.push({ n, gi, k, last: k === g.length - 1 })));
    let x = 24; const pos = {};
    d.grupos.forEach((g, gi) => { g.forEach((n, k) => { pos[n] = x + R; x += 2 * R + (k < g.length - 1 ? 28 : gx); }); });
    const Wd = Math.max(x - gx + 24, 140), cx = Wd / 2;
    let s = `<svg class="ldiag" viewBox="0 0 ${Wd} ${y2 + R + 12}" width="${Wd}" height="${y2 + R + 12}" role="img" aria-label="Diagrama del argumento: ${d.grupos.map(g => g.length > 1 ? g.join(' + ') + ' (enlazadas)' : g[0]).join(', ')} apoyan la conclusión ${d.c}">`;
    s += '<defs><marker id="lar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>';
    d.grupos.forEach(g => {
      if (g.length > 1) {
        const a = pos[g[0]] - R, b = pos[g[g.length - 1]] + R, yb = top + R + 10, m = (a + b) / 2;
        for (let k = 0; k < g.length - 1; k++) s += `<text x="${(pos[g[k]] + pos[g[k + 1]]) / 2}" y="${top + 5}" text-anchor="middle" class="ldg-plus">+</text>`;
        s += `<path d="M${a} ${yb} q0 8 8 8 H${m - 8} q8 0 8 8 q0 -8 8 -8 H${b - 8} q8 0 8 -8" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
        s += `<line x1="${m}" y1="${yb + 16}" x2="${cx + (m - cx) * 0.25}" y2="${y2 - R - 3}" stroke="currentColor" stroke-width="1.8" marker-end="url(#lar)"/>`;
      } else s += `<line x1="${pos[g[0]]}" y1="${top + R}" x2="${cx + (pos[g[0]] - cx) * 0.25}" y2="${y2 - R - 3}" stroke="currentColor" stroke-width="1.8" marker-end="url(#lar)"/>`;
    });
    items.forEach(it => { s += `<circle cx="${pos[it.n]}" cy="${top}" r="${R}" class="ldg-p"/><text x="${pos[it.n]}" y="${top + 5}" text-anchor="middle" class="ldg-t">${it.n}</text>`; });
    s += `<circle cx="${cx}" cy="${y2}" r="${R}" class="ldg-c"/><text x="${cx}" y="${y2 + 5}" text-anchor="middle" class="ldg-t">${d.c}</text></svg>`;
    const leyenda = d.textos ? `<ol class="ldg-ley small">${Object.keys(d.textos).map(k => `<li value="${k}">${esc(d.textos[k])}</li>`).join('')}</ol>` : '';
    return `<div class="lfig">${s}${leyenda}<p class="small muted" style="margin:4px 0 0">${d.grupos.some(g => g.length > 1) ? 'Premisas unidas con «+»: enlazadas (solo apoyan juntas). ' : ''}${d.grupos.filter(g => g.length === 1).length > 1 ? 'Flechas separadas: premisas convergentes (cada una apoya por sí sola).' : ''}</p></div>`;
  }
  // Venn de tres círculos para silogismos categóricos: S (sujeto), P (predicado), M (término medio).
  //   v = { S: 'nombre', P: 'nombre', M: 'nombre', sombra: ['SM', 'SPM', ...], x: ['SPM' | 'SM/SPM' (sobre la línea)] }
  // Regiones: letras de los círculos a los que pertenece la región (S, P, M, SP, SM, PM, SPM).
  const VC = { S: [110, 92], P: [190, 92], M: [150, 160] }, VR = 62;
  const VPT = { S: [82, 70], P: [218, 70], M: [150, 196], SP: [150, 62], SM: [112, 136], PM: [188, 136], SPM: [150, 112] };
  function venn3(v) {
    const id = 'v' + Math.random().toString(36).slice(2, 8);
    const circ = (k, extra) => `<circle cx="${VC[k][0]}" cy="${VC[k][1]}" r="${VR}"${extra || ''}/>`;
    let defs = '';
    ['S', 'P', 'M'].forEach(k => { defs += `<clipPath id="${id}c${k}">${circ(k)}</clipPath>`; });
    const shade = (reg) => {
      const inn = reg.split(''), out = ['S', 'P', 'M'].filter(k => !inn.includes(k));
      // Intersección de los círculos de la región, menos los otros (máscara).
      const mk = `${id}m${reg}`;
      defs += `<mask id="${mk}"><rect x="0" y="0" width="300" height="260" fill="#fff"/>${out.map(k => circ(k, ' fill="#000"')).join('')}</mask>`;
      let el = `<rect x="0" y="0" width="300" height="260" class="lv-sh" mask="url(#${mk})"/>`;
      inn.forEach(k => { el = `<g clip-path="url(#${id}c${k})">${el}</g>`; });
      return el;
    };
    const sh = (v.sombra || []).map(shade).join('');
    const xs = (v.x || []).map(r => {
      const rr = r.split('/'), ps = rr.map(k => VPT[k]);
      let p = ps[0];
      if (ps.length === 2) {
        // Sobre la línea: el punto del círculo que separa las dos regiones más cercano a su punto medio.
        const m = [(ps[0][0] + ps[1][0]) / 2, (ps[0][1] + ps[1][1]) / 2];
        const k = ['S', 'P', 'M'].find(c => rr[0].includes(c) !== rr[1].includes(c));
        const c = VC[k], dx = m[0] - c[0], dy = m[1] - c[1], d = Math.hypot(dx, dy) || 1;
        p = [c[0] + VR * dx / d, c[1] + VR * dy / d];
      }
      return `<text x="${p[0]}" y="${p[1] + 7}" text-anchor="middle" class="lv-x">x</text>`;
    }).join('');
    // En la figura solo va la letra de cada círculo; los nombres van en la leyenda (caben aunque sean largos).
    const lab = (k, nm, dx, dy, a) => `<text x="${VC[k][0] + dx}" y="${VC[k][1] + dy}" text-anchor="${a}" class="lv-l"><tspan class="lv-k">${k}</tspan></text>`;
    return `<div class="lfig lvenn"><svg viewBox="0 0 300 260" width="300" height="260" role="img" aria-label="Diagrama de Venn con S: ${esc(v.S)}, P: ${esc(v.P)} y M: ${esc(v.M)}. Sombreado: ${(v.sombra || []).join(', ') || 'ninguna región'}. Con x: ${(v.x || []).join(', ') || 'ninguna'}."><defs>${defs}</defs>${sh}
      ${['S', 'P', 'M'].map(k => circ(k, ' class="lv-c"')).join('')}${xs}
      ${lab('S', v.S, -VR + 4, -VR - 6, 'start')}${lab('P', v.P, VR - 4, -VR - 6, 'end')}${lab('M', v.M, 0, VR + 22, 'middle')}</svg>
      <p class="small" style="margin:4px 0 0"><b>S</b>: ${esc(v.S)} · <b>P</b>: ${esc(v.P)} · <b>M</b>: ${esc(v.M)}</p><p class="small muted" style="margin:2px 0 0">Sombreado: región vacía. x: allí hay al menos un elemento${(v.x || []).some(r => r.includes('/')) ? ' (sobre la línea: no se sabe en cuál de las dos regiones)' : ''}.</p></div>`;
  }

  // =====================================================================================
  // 6. En la página (navegador)
  // =====================================================================================
  const ST = { scroll: {}, marks: {}, strike: {}, mode: null, tab: {}, lastTx: null, gate: null };
  const lfsKey = 'rumbo.len.lfs';
  const getLfs = () => { try { const v = +localStorage.getItem(lfsKey); return v >= 12 && v <= 24 ? v : 0; } catch (e) { return 0; } };
  const setLfs = v => { try { localStorage.setItem(lfsKey, String(v)); } catch (e) { /* sin almacenamiento */ } };
  // Envuelve la tarjeta de la pregunta con su texto: pantalla dividida o pestañas (celular).
  //   ctx = { exam: bool, diag: bool, modo }
  function envolver(q, cardHTML, ctx) {
    ctx = ctx || {};
    const id = q && q.inst && q.inst.tx, tx = id && TX[id];
    const lq = esc((q && q.key) || '') + '|' + esc((q && q.seed) || '');
    if (!tx) return `<div class="lenq" data-lq="${lq}">${cardHTML}</div>`;
    const herr = !ctx.exam && !ctx.diag || !!(ctx.exam && TL().activar && TL().activar.subrayarEnSimulacros);
    const resaltar = !ctx.exam && !ctx.diag || !!(ctx.exam && TL().activar && TL().activar.resaltarVocabularioEnSimulacros);
    const gate = ST.gate && ST.gate.tx === id;
    // En el celular: la primera vez que aparece un texto se muestra la pestaña «Texto»; después, «Pregunta».
    const nuevo = ST.lastTx !== id;
    if (nuevo) { ST.tab[id] = 'texto'; ST.lastTx = id; }
    const tab = gate ? 'texto' : ST.tab[id] || 'pregunta';
    return `<div class="lsplit${gate ? ' gate' : ''}" data-tab="${tab}" data-tx="${esc(id)}">
      <div class="ltabs" role="tablist"><button type="button" role="tab" data-ltab="texto" aria-selected="${tab === 'texto'}">Texto</button><button type="button" role="tab" data-ltab="pregunta" aria-selected="${tab === 'pregunta'}"${gate ? ' disabled' : ''}>Pregunta</button></div>
      <section class="lpane lpt" aria-label="Texto">${html(tx, { herr, marcas: resaltar ? (q.inst.marcas || []) : [] })}${gate ? `<div class="lgate"><p class="small muted">Lee el texto con atención, como en el examen. Cuando termines, toca el botón: así se mide tu velocidad de lectura (no hay apuro; lo importante es entender).</p><button type="button" class="btn primary" data-lgate="1">Terminé de leer</button></div>` : ''}</section>
      <section class="lpane lpq lenq" data-lq="${lq}" aria-label="Pregunta">${cardHTML}</section>
      ${gate ? '' : `<button type="button" class="ltoggle" data-ltoggle="1">${tab === 'texto' ? 'Ver la pregunta' : 'Ver el texto'}</button>`}</div>`;
  }
  // Texto plegable (revisión, ejemplos): cuando la pregunta se ve sin la pantalla dividida.
  function plegable(q) {
    const id = q && q.inst && q.inst.tx, tx = id && TX[id];
    if (!tx) return '';
    return `<details class="lpas"><summary>Ver el texto: ${esc(tx.par ? tx.intro : tx.titulo)}</summary>${html(tx, { compacto: true, marcas: q.inst.marcas || [] })}</details>`;
  }
  function ajustarLetra(box) {
    const sc = box.querySelector('.ltx-scroll'); if (!sc) return;
    const pref = getLfs();
    let fs = pref || 17;
    sc.style.fontSize = fs + 'px';
    if (!pref) {
      // Sin preferencia: se reduce hasta que la línea más larga quepa (mínimo 12 px); después, deslizar de lado.
      for (let k = 0; k < 6 && sc.scrollWidth > sc.clientWidth + 1 && fs > 12; k++) { fs = Math.max(12, fs - 1); sc.style.fontSize = fs + 'px'; }
    }
  }
  function aplicarMarcas(box) {
    const id = box.dataset.tx, m = ST.marks[id] || {};
    box.querySelectorAll('.w[data-w]').forEach(w => { const v = m[w.dataset.w]; w.classList.toggle('mu', v === 'u'); w.classList.toggle('mh', v === 'h'); });
  }
  function mejorar(rootEl) {
    if (!rootEl || !rootEl.querySelectorAll) return;
    rootEl.querySelectorAll('.ltx[data-tx]').forEach(box => {
      const id = box.dataset.tx, sc = box.querySelector('.ltx-scroll');
      if (!box.dataset.lb) {
        box.dataset.lb = '1';
        ajustarLetra(box); aplicarMarcas(box);
        const pane = box.closest('.lpane') || sc;
        if (pane && ST.scroll[id] != null) pane.scrollTop = ST.scroll[id];
        if (pane) pane.addEventListener('scroll', () => { ST.scroll[id] = pane.scrollTop; }, { passive: true });
        box.querySelectorAll('[data-lfs]').forEach(b => b.onclick = () => { const cur = parseFloat(sc.style.fontSize) || 17, nv = Math.max(12, Math.min(24, cur + +b.dataset.lfs)); setLfs(nv); sc.style.fontSize = nv + 'px'; });
        box.querySelectorAll('[data-lmode]').forEach(b => { b.setAttribute('aria-pressed', String(ST.mode === b.dataset.lmode)); b.onclick = () => { ST.mode = ST.mode === b.dataset.lmode ? null : b.dataset.lmode; box.querySelectorAll('[data-lmode]').forEach(x => x.setAttribute('aria-pressed', String(ST.mode === x.dataset.lmode))); box.classList.toggle('marking', !!ST.mode); }; });
        box.classList.toggle('marking', !!ST.mode && box.classList.contains('herr'));
        const cl = box.querySelector('[data-lclear]'); if (cl) cl.onclick = () => { ST.marks[id] = {}; aplicarMarcas(box); };
        if (box.classList.contains('herr')) box.addEventListener('click', e => {
          const w = e.target.closest && e.target.closest('.w[data-w]'); if (!w || !ST.mode) return;
          const m = ST.marks[id] || (ST.marks[id] = {}), k = w.dataset.w;
          m[k] = m[k] === ST.mode ? null : ST.mode; aplicarMarcas(box);
        });
      }
    });
    rootEl.querySelectorAll('.lsplit').forEach(sp => {
      if (sp.dataset.lb) return; sp.dataset.lb = '1';
      const id = sp.dataset.tx;
      // En el celular se ve un panel a la vez: al cambiar de Texto a Pregunta (o al revés) desde abajo de un texto
      // largo, la página sube al inicio del panel nuevo en vez de quedarse abajo. En la computadora no se mueve.
      const subir = () => {
        const tb = sp.querySelector('.ltabs'); if (!tb || !tb.offsetParent) return;   // pestañas ocultas: pantalla dividida
        const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        if (sp.getBoundingClientRect().top < pad) sp.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      };
      const set = t => { ST.tab[id] = t; sp.dataset.tab = t; sp.querySelectorAll('[data-ltab]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.ltab === t))); const tg = sp.querySelector('[data-ltoggle]'); if (tg) tg.textContent = t === 'texto' ? 'Ver la pregunta' : 'Ver el texto'; subir(); };
      sp.querySelectorAll('[data-ltab]').forEach(b => b.onclick = () => { if (!b.disabled) set(b.dataset.ltab); });
      const tg = sp.querySelector('[data-ltoggle]'); if (tg) tg.onclick = () => set(sp.dataset.tab === 'texto' ? 'pregunta' : 'texto');
      const g = sp.querySelector('[data-lgate]');
      if (g) g.onclick = () => { const gt = ST.gate; ST.gate = null; sp.classList.remove('gate'); g.closest('.lgate').remove(); set('pregunta'); const b = sp.querySelector('[data-ltab="pregunta"]'); if (b) b.disabled = false; if (gt && gt.listo) gt.listo(Date.now() - gt.t0); };
      if (sp.classList.contains('gate') && ST.gate && !ST.gate.t0) ST.gate.t0 = Date.now();
    });
    // Tachar opciones: botón al lado de cada opción (no dentro: no se anidan botones).
    rootEl.querySelectorAll('.lenq .opts').forEach(box => {
      const hold = box.closest('[data-lq]'), key = hold ? hold.dataset.lq : 'x';
      const set = ST.strike[key] || (ST.strike[key] = {});
      box.classList.add('lst');
      box.querySelectorAll('.opt[data-o]').forEach(o => {
        const oi = o.dataset.o;
        o.classList.toggle('struck', !!set[oi]);
        if (o.nextElementSibling && o.nextElementSibling.classList.contains('lstrike')) return;
        if (o.disabled) { const sp = document.createElement('span'); sp.className = 'lstrike off'; o.after(sp); return; }
        const b = document.createElement('button'); b.type = 'button'; b.className = 'lstrike';
        const L = (o.querySelector('.l') || {}).textContent || '';
        b.setAttribute('aria-label', (set[oi] ? 'Quitar la tachadura de la opción ' : 'Tachar la opción ') + L); b.setAttribute('aria-pressed', String(!!set[oi])); b.title = 'Tachar o destachar esta opción';
        b.innerHTML = '<span aria-hidden="true">✕</span>';
        b.onclick = e => { e.stopPropagation(); set[oi] = !set[oi]; o.classList.toggle('struck', !!set[oi]); b.setAttribute('aria-pressed', String(!!set[oi])); b.setAttribute('aria-label', (set[oi] ? 'Quitar la tachadura de la opción ' : 'Tachar la opción ') + L); };
        o.after(b);
      });
    });
    // Flechas de concordancia.
    rootEl.querySelectorAll('.lconc').forEach(c => {
      if (c.dataset.lb) return; c.dataset.lb = '1';
      const t = c.querySelector('.lconc-t'), n = t && t.querySelector('.cc-n'), v = t && t.querySelector('.cc-v');
      if (!n || !v) return;
      const r0 = t.getBoundingClientRect(), a = n.getBoundingClientRect(), b = v.getBoundingClientRect();
      if (!r0.width) return;
      const x1 = a.left + a.width / 2 - r0.left, x2 = b.left + b.width / 2 - r0.left, y1 = a.top - r0.top, y2 = b.top - r0.top;
      if (Math.abs(y1 - y2) > 4) return;                 // la oración se partió en dos renglones: sin flecha
      const h = 18, svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'lconc-svg'); svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('width', String(r0.width)); svg.setAttribute('height', String(h + 4));
      svg.style.top = (y1 - h - 2) + 'px';
      svg.innerHTML = `<defs><marker id="lca" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs><path d="M${x1} ${h + 2} C ${x1} 2, ${x2} 2, ${x2} ${h}" fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#lca)"/>`;
      t.style.position = 'relative'; t.style.paddingTop = (h + 2) + 'px'; svg.style.top = '0px';
      t.appendChild(svg);
    });
  }
  let obs = null;
  function observar(el) {
    if (typeof MutationObserver === 'undefined' || !el || obs) return;
    let raf = 0;
    obs = new MutationObserver(() => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; mejorar(el); }); });
    obs.observe(el, { childList: true, subtree: true });
    mejorar(el);
  }
  // Puerta de lectura del diagnóstico: el texto se muestra solo hasta «Terminé de leer» (mide palabras por minuto).
  const puerta = (tx, listo) => { ST.gate = { tx, listo, t0: 0 }; };
  const sinPuerta = () => { ST.gate = null; };
  const ppm = (tx, ms) => { const t = TX[tx]; return t && ms > 0 ? Math.round(t.palabras / (ms / 60000)) : null; };
  const bandaPPM = v => { const b = ((TL().lectura || {}).velocidad || {}).bandas || []; const x = b.find(z => v >= z[0] && v < z[1]); return x ? x[2] : ''; };

  const API = {
    esc, mal, cita, LET, avisos, TAGS, TIPOS, KIND, NIVEL_TXT, tipoDe,
    silabas, legibilidad, palabrasDe, oracionesDe, cortar, rangoTxt,
    texto, agregar, prueba, grafico, TX, ORDEN, buscar, buscarPalabra, rellenar, lineasDe, html, plegable, envolver,
    barajar, mc, deTexto,
    clase, marco, errores, blanco, BL, subrayadas, subrayada, parrafoNum, ordenar, romanos, ROM, caja, estandar, etiquetas, tablaFalacia, condicional, esfero, concordancia, bandas, organizador,
    diagrama, venn3, ST, mejorar, observar, puerta, sinPuerta, ppm, bandaPPM
  };
  root.RLEN = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
