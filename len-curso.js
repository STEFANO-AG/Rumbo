/* Rumbo · Curso de Verbal y Lenguaje para la EPN y la PAA (USFQ).
 * Usa el motor compartido (curso.js) con sid 'len' y estado en S.lenc, y le agrega lo propio de Lenguaje:
 *  - el diagnóstico A–D con el mismo algoritmo adaptativo que Química (qui-diag.js, subj 'len'): bases solo si hacen
 *    falta, comprensión lectora con puerta de lectura (mide palabras por minuto), razonamiento y escritura indirecta;
 *    pausable y con un máximo de minutos del temario;
 *  - el índice de certeza (CRI): respuesta incorrecta dicha con mucha seguridad = «error de razonamiento arraigado»;
 *  - los pasos de cada subtema según la especificación: clase, ejemplos citando líneas, práctica guiada con 3 pistas,
 *    práctica independiente en 3 niveles, errores frecuentes, práctica de escritura con rúbrica (1.3, 3.1 y 3.2),
 *    test (80 %) y repasos a los 1, 3, 7 y 14 días;
 *  - textos que no se repiten: los tests, exámenes y simulacros prefieren textos que el estudiante no ha leído;
 *  - los simulacros EPN (20 preguntas en 40 min), PAA Lectura (45 en 50 min) y PAA Redacción (25 en 30 min), todos con
 *    4 opciones y sin descuento por error: el formato está en temario-len.js;
 *  - las tarjetas de memoria de Lenguaje (#/tarjetas/len) con las cajas de qui-tarjetas.js;
 *  - la prioridad de Matemática en el plan diario mientras Matemática no sea "competente" (nivel 3 de 5).
 * Ningún texto ni pregunta está copiado de pruebas protegidas (PROLEC-SE-R, PISA, CompLEC, Watson-Glaser, PAA):
 * todos son originales o de dominio público.
 * Requiere, antes en index.html: temario-len.js, len-motor.js, los data-len-*.js, data-len.js, curso.js y qui-diag.js
 * (y, si existe, qui-tarjetas.js). Después: app.js.
 *
 * window.RLEN_CURSO = { puro: { puntajePAA, elegirTextos, partes, migrar } } (sin DOM: se prueban en node).
 */
(function (root) {
  'use strict';
  const W = root;
  const T = W.RUMBO_TEMARIO_LEN, RL = W.RLEN;

  // =====================================================================================
  // Partes puras (sin DOM)
  // =====================================================================================
  // Puntaje de los simulacros guardados de la PAA anterior, que tenían descuento: aciertos − d × errores. Las preguntas en blanco no restan.
  function puntajePAA(ok, mal, d) {
    const v = ok - (d || 0) * mal;
    return Math.round(v * 100) / 100;
  }
  // Textos para un simulacro: del tipo pedido, sin repetir en el mismo simulacro y primero los nunca leídos (luego,
  // los leídos hace más tiempo). leido: { tx: ts }. Devuelve los ids elegidos (o menos, si no alcanzan).
  function elegirTextos(lista, pedidos, leido, usados, rnd) {
    rnd = rnd || Math.random; leido = leido || {};
    const usa = new Set(usados || []), out = [];
    pedidos.forEach(tipo => {
      const c = lista.filter(t => t.long === tipo && !usa.has(t.id));
      if (!c.length) { out.push(null); return; }
      const r = c.map(t => [t, leido[t.id] || 0, rnd()]).sort((a, b) => a[1] - b[1] || a[2] - b[2])[0][0];
      usa.add(r.id); out.push(r.id);
    });
    return out;
  }
  // Reparto de n preguntas según pesos ({ lectura: 10, razonamiento: 5, escritura: 5 }), método del mayor resto.
  function partes(pesos, n) {
    const ks = Object.keys(pesos || {}).filter(k => pesos[k] > 0), tot = ks.reduce((a, k) => a + pesos[k], 0), out = {};
    if (!ks.length || !(n > 0)) return out;
    const raw = ks.map(k => pesos[k] * n / tot);
    ks.forEach((k, i) => { out[k] = Math.floor(raw[i]); });
    let resto = n - ks.reduce((a, k) => a + out[k], 0);
    ks.map((k, i) => [k, raw[i] - Math.floor(raw[i]), i]).sort((a, b) => b[1] - a[1] || a[2] - b[2]).forEach(([k]) => { if (resto > 0) { out[k]++; resto--; } });
    return out;
  }
  // Datos guardados del Lenguaje anterior (banco fijo v1–v6): su diagnóstico no abre la materia nueva.
  const VIEJO = 'Diagnóstico de Lenguaje (versión anterior)';
  const esViejo = e => !!(e && e.subj === 'len' && e.kind === 'diag' && !e.fis);
  function migrar(S, valido) {
    if (!S) return 0;
    if (!S.lenc || typeof S.lenc !== 'object') S.lenc = {};
    if (!S.lenc.txt) S.lenc.txt = {};
    if (S.diag && S.diag.subj === 'len' && !(valido && valido(S.diag))) S.diag = null;
    let n = 0;
    (S.exams || []).forEach(e => { if (esViejo(e) && !/versión anterior/.test(e.name || '')) { e.name = VIEJO; e.viejo = true; n++; } });
    return n;
  }
  const PURO = { puntajePAA, elegirTextos, partes, migrar, VIEJO };
  const API = W.RLEN_CURSO = { puro: PURO };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;

  if (!W.document) return;
  if (!W.RumboCurso) { console.error('Rumbo: len-curso.js necesita curso.js antes en index.html.'); return; }
  if (!T || !RL) { console.error('Rumbo: len-curso.js necesita temario-len.js y len-motor.js antes en index.html.'); return; }
  const DG = W.RQUI_DIAG;
  if (!DG) console.error('Rumbo: len-curso.js necesita qui-diag.js antes en index.html; sin él no hay diagnóstico de Lenguaje.');
  const ENS = W.RLEN_ENS || { txDe: {}, plantillas: {} }, K = W.RLEN_K || {}, CC = W.RLEN_C || {};
  const EXE = T.examenes.EPN, EXV = T.examenes.PAA_LECTURA, EXR = T.examenes.PAA_REDACCION;
  const DGC = T.diagnostico || {};

  let A0 = null;
  const goal = () => (A0 && A0.goal ? A0.goal() : T.objetivoPorDefecto || 'AMBOS');
  const GTAG = { EPN: 'EPN', USFQ: 'PAA' };
  const GNAME = { EPN: 'EPN', USFQ: 'USFQ (PAA)', AMBOS: 'EPN y USFQ' };
  const inGoal = t => goal() === 'AMBOS' || t.base || t.nivel === 'n2' || (t.tags || []).includes(GTAG[goal()]);
  const tagTxt = t => (t.base ? 'Nivel 0 · EPN y PAA' : t.notaEtiqueta || (t.etiqueta === 'AMBOS' ? 'EPN y PAA' : t.etiqueta + (t.tambien ? ' (también ' + t.tambien + ')' : '')));
  const fmtD = d => String(d).replace('.', ',');

  // Matemática va primero: es habilitante en la EPN. Mientras no sea "competente" (nivel 3 de 5), el plan le da más tiempo.
  const matFirst = () => !!(A0 && A0.SUBJ.mat && (!A0.isUnlocked('mat') || A0.subjectMastery('mat').avg < 3));

  // Texto del banco de una plantilla (o null si es un generador).
  const txOf = id => ENS.txDe[id] || (A0 && A0.Q[id] && A0.Q[id].of && ENS.txDe[A0.Q[id].of]) || null;
  const leidos = () => { const S = A0 && A0.S; if (!S) return {}; S.lenc = S.lenc || {}; return S.lenc.txt || (S.lenc.txt = {}); };
  const marcarLeido = tx => { if (tx && RL.TX[tx]) leidos()[tx] = Date.now(); };

  let sims = { epn: () => {}, verbal: () => {}, redaccion: () => {} };
  const PQ = x => x.secciones[0].preguntas, PM = x => x.secciones[0].minutos;
  const nombreSim = { epn: `Simulacro EPN de Lenguaje (${EXE.preguntas} preguntas, ${EXE.minutos} min)`, verbal: `Simulacro PAA de Lectura (${PQ(EXV)} preguntas, ${PM(EXV)} min)`, redaccion: `Simulacro PAA de Redacción (${PQ(EXR)} preguntas, ${PM(EXR)} min)` };
  const ordenSims = () => (goal() === 'EPN' ? ['epn', 'verbal', 'redaccion'] : goal() === 'USFQ' ? ['verbal', 'redaccion', 'epn'] : ['epn', 'verbal', 'redaccion']);

  W.RumboCurso({
    sid: 'len', key: 'lenc', temario: T,
    hintNames: ['Qué te piden', 'Dónde está la evidencia', 'Qué descartar'],
    equiv: () => [],
    open: { can: () => false },
    why: false,
    mix: [['concepto', 2], ['problema', 2], ['pasos', 3]],
    mixText: 'al menos una literal o de identificación, una inferencial o de corrección y una crítica o de aplicación',
    crit: { erronea: ['teo', 'Error de razonamiento arraigado'] },
    // Pasos (especificación §4–5): sin el paso de preguntas conceptuales de las ciencias (3); con la escritura (9).
    stepOrder: [1, 2, 4, 5, 6, 9, 7, 8],
    stepSkip: (tid, k) => k === 3 || (k === 9 && !(CC[tid] && CC[tid].escritura)),
    guidedStep: 4,
    afterMark: (k, tid) => { if (k === 2) { location.hash = '#/practica/' + tid + '/guiada'; return true; } return false; },
    steps: (S0, o) => {
      const by = {}; S0.forEach(x => { by[x[0]] = x; });
      const esc = o.C.A.esc, e = CC[o.tid] && CC[o.tid].escritura;
      const out = [by[1], by[2], by[4], by[5], by[6]];
      if (e) out.push([9, 'Práctica de escritura', 'Escribes un texto breve y lo revisas con una rúbrica, criterio por criterio.', '<button class="btn small" data-open="s9">Escribir</button>']);
      out.push(by[7], by[8]);
      void esc;
      return out;
    },
    pasosTxt: () => `Cada subtema tiene sus pasos: clase, ejemplos resueltos que citan las líneas del texto, práctica guiada (3 pistas: qué te piden, dónde está la evidencia y qué descartar), práctica independiente en 3 niveles, errores frecuentes, práctica de escritura con rúbrica (en 1.3, 3.1 y 3.2), test (apruebas con ${T.umbrales.pruebaSubtema} %) y repasos a los ${T.repasoDias.join(', ')} días.`,
    temaExtra: (t, o) => {
      const e = CC[t.id] && CC[t.id].escritura;
      let h = '';
      if (e) h += escrituraHTML(t, e, o);
      if ((t.tarjetas || []).length) h += `<div class="card"><h3>Tarjetas de memoria</h3><p class="small muted">Este subtema tiene ${t.tarjetas.length} tarjetas (conceptos, conectores, falacias o reglas). Se repasan con repetición espaciada junto con las de los demás subtemas.</p><a class="btn small" href="#/tarjetas/len">Repasar tarjetas</a></div>`;
      return h;
    },
    // Microlección: cuando fallas dos veces seguidas en el mismo subtema con el mismo tipo de error.
    micro: (res, prev, q) => {
      if (q && q.inst && q.inst.tx) marcarLeido(q.inst.tx);
      if (!res.ok && !res.idk && prev && !prev.ok && prev.t === res.t && res.mis && prev.mis === res.mis && K.MICRO && K.MICRO[res.mis]) return res.mis;
      return null;
    },
    // Tests, exoneraciones y exámenes de unidad: primero textos que no has leído (si alcanzan).
    prefer: (pool, ctx) => {
      if (ctx !== 'prueba') return pool;
      const L = leidos(), p2 = pool.filter(id => { const tx = txOf(id); return !tx || !L[tx]; });
      return p2.length >= 4 ? p2 : pool;
    },
    order: (list, C) => {
      const g = goal(), rank = {}, ORD = C.ORD;
      const r0 = t => (t.base || t.nivel === 'n2' ? 0 : g === 'AMBOS' ? (t.etiqueta === 'AMBOS' ? 0 : 1) : inGoal(t) ? 0 : 2);
      C.FS.topics.forEach(t => { rank[t.id] = r0(t); });
      C.FS.topics.slice().reverse().forEach(t => (t.prereq || []).forEach(p => { if (rank[p] != null) rank[p] = Math.min(rank[p], rank[t.id]); }));
      const L2 = list.filter(t => rank[t.id] < 2), inL = new Set(L2.map(t => t.id)), placed = new Set(), out = [];
      let rest = L2.slice();
      while (rest.length) {
        const cand = rest.filter(t => (t.prereq || []).every(p => !inL.has(p) || placed.has(p)));
        const pick = (cand.length ? cand : rest).slice().sort((a, b) => rank[a.id] - rank[b.id] || ORD.indexOf(a.id) - ORD.indexOf(b.id))[0];
        out.push(pick); placed.add(pick.id); rest = rest.filter(t => t !== pick);
      }
      return out;
    },
    orderText: () => `, tu objetivo (${GNAME[goal()]}${goal() === 'AMBOS' ? ': primero lo que entra en los dos exámenes' : ''})`,
    rowTag: t => ` <span class="etq${inGoal(t) ? '' : ' off'}">${tagTxt(t)}${inGoal(t) ? '' : ' · fuera de tu objetivo'}</span>`,
    temaMeta: t => ` · ${tagTxt(t)}`,
    sims: () => ordenSims().map(k => ({ label: nombreSim[k], start: () => sims[k]() })),
    simCard: C => {
      const k = ordenSims().find(x => x !== (C.F().lastSim || '')) || 'epn';
      const d = {
        epn: ['Simulacro EPN de Lenguaje', `${EXE.preguntas} preguntas · ${EXE.minutos} min · ${EXE.opciones} opciones`, 'Lectura, razonamiento y escritura, con textos que todavía no has leído.'],
        verbal: ['Simulacro PAA de Lectura', `${PQ(EXV)} preguntas · ${PM(EXV)} min · ${EXV.opciones} opciones`, 'Un relato, un texto de ciencias, uno con gráfico, un poema y dos textos relacionados.'],
        redaccion: ['Simulacro PAA de Redacción', `${PQ(EXR)} preguntas · ${PM(EXR)} min · ${EXR.opciones} opciones`, `${EXR.segmentos} textos con oraciones numeradas: quitar, generalizar, unir, agregar y decir de forma indirecta.`]
      }[k];
      return { title: d[0], meta: d[1], text: d[2], start: () => sims[k]() };
    },
    materiaTop: () => {
      const g = goal();
      return `${matFirst() ? '<div class="notice info">Matemática va primero: es habilitante en la EPN (solo rinde las otras materias quien la aprueba). Mientras no llegues a nivel 3 (competente) en Matemática, tu plan diario le da más tiempo.</div>' : ''}
        <div class="card goalcard"><div class="row" role="group" aria-labelledby="lgl" style="gap:8px"><b id="lgl">Tu objetivo:</b>${[['EPN', 'EPN'], ['USFQ', 'USFQ (PAA)'], ['AMBOS', 'Ambos']].map(([v, l]) => `<button class="btn small ${g === v ? 'primary' : ''}" data-lgoal="${v}" aria-pressed="${g === v}">${l}</button>`).join('')}</div>
        <p class="small muted" style="margin:8px 0 0">${g === 'EPN' ? 'Tu ruta tiene los subtemas del examen de la EPN y lo que ellos necesitan. Los de solo PAA quedan fuera (puedes abrirlos igual).' : g === 'USFQ' ? 'Tu ruta tiene los subtemas de la PAA de la USFQ y lo que ellos necesitan. Los de solo EPN quedan fuera (puedes abrirlos igual).' : 'Tu ruta tiene los subtemas de los dos exámenes: primero los comunes.'} El objetivo es el mismo en todas las materias.</p></div>
        <div class="card"><h3>Tarjetas de memoria</h3><p class="small muted">Funciones del lenguaje, conectores, falacias, reglas de puntuación y concordancia, con repetición espaciada (${(T.tarjetasDias || []).join(', ')} días).</p><a class="btn small" href="#/tarjetas/len">Repasar tarjetas</a></div>`;
    },
    materiaBind: C => {
      C.A.app().querySelectorAll('[data-lgoal]').forEach(b => b.onclick = () => { C.A.S.profile.goal = b.dataset.lgoal; C.save(); C.EXT.materia('len'); });
    },
    footer: () => ` Temario: ${T.version}. Textos y preguntas originales (o de dominio público). Referencias: Rubio y otros; Copi, Cohen y McMahon; RAE y ASALE.`,
    recAdjust: (rec, C) => {
      const t = rec.topic, p = C.placeP(t.id), why = ['Lenguaje vale 20 % en la EPN (40 % en Administración de Empresas), y Lectura y Redacción son la mitad de tu PAA en la USFQ'];
      if (t.base) { const user = C.route().map(r => C.A.TOPIC[r.tid]).find(x => !x.base && C.prereqClosure(x.id).has(t.id)); why.push('es una base del Nivel 0 que el diagnóstico pidió' + (user ? '; la vas a usar en ' + user.title : '')); }
      else if (p === 'domina') why.push('en el diagnóstico lo dominaste: haz el test para saltarlo');
      else if (p === 'teoria') why.push('el diagnóstico sugiere empezar por la clase');
      else if (p === 'guiada') why.push('el diagnóstico sugiere ir directo a la práctica guiada');
      else why.push('es el siguiente subtema de tu ruta');
      if (goal() !== 'AMBOS') why.push('entra en tu objetivo: ' + GNAME[goal()]);
      if (matFirst()) { rec.score *= 0.5; why.push('Matemática va primero hasta que llegues a nivel 3 (competente)'); }
      rec.why = why.join('; ') + '.';
    },
    afterExam: (ex, C) => {
      if (ex.lenSim) C.F().lastSim = ex.lenSim;
      (ex.sections || []).forEach(s => (s.qids || []).forEach(id => { const tx = txOf(id); if (tx) marcarLeido(tx); }));
    },
    text: {
      s1: 'La idea explicada con ejemplos, las reglas y cuándo se aplican (y cuándo no).',
      s2: 'qué te piden, dónde está la evidencia (con el número de línea), por qué la correcta lo es y por qué cada distractor falla.',
      s2next: 'práctica guiada',
      s3t: 'Preguntas de comprensión', s3: 'Indicas qué tan seguro estás de cada respuesta.',
      abierta: 'de opción múltiple', s6n: '5', idea: 'Lo que dice el texto', conc: 'Preguntas de comprensión', erronea: 'error de razonamiento arraigado'
    },
    extend: C => {
      const { A, L, FS, EXT, UM, MIS, NIV, F, ST, nivelOf, tname, plural, save, now, freshSeed, placeP, PILL, route, CRIT, criPill, runSession, review, mathDone, done, exhausted } = C;
      const { TOPIC, Q, SUBJ, esc, icon, backLink, go, setView, inst, record, fmtDateTime, shuffle, $ } = A;
      A0 = A;
      if (RL.observar) RL.observar(A.app());

      // =====================================================================================
      // Simulacros
      // =====================================================================================
      const freshOk = id => { try { return !exhausted(id); } catch (e) { return false; } };
      const seedFor = id => { try { const sd = freshSeed(id); return { sd, order: A.orderFor(inst(id, sd)) }; } catch (e) { console.warn('Rumbo · Lenguaje: la plantilla ' + id + ' falló; queda fuera del simulacro.', e); return null; } };
      const section = (qids, minutes, weight) => {
        const seeds = {}, order = {}, ok = [];
        qids.forEach(id => { const r = seedFor(id); if (r) { seeds[id] = r.sd; order[id] = r.order; ok.push(id); } });
        return { subj: 'len', qids: ok, seeds, order, answers: {}, marked: {}, minutes, weight, requested: qids.length, startedAt: null, endsAt: null, submitted: false };
      };
      // Plantilla de la pregunta n del texto tx con nopt opciones (versión principal u oculta), o null.
      const P = ENS.plantillas || {};
      const qidTexto = (tx, n, nopt) => {
        const re = new RegExp('^ln\\d+-t-' + tx + '-' + n + '[pe]?$');
        const c = Object.keys(P).filter(id => re.test(id) && P[id].nopt === nopt && !P[id].ejemplo && Q[id]);
        return c.length ? c.sort((a, b) => a.length - b.length)[0] : null;
      };
      // Bloque de lectura: k preguntas de un texto (todas si k es mayor), en el orden del texto. Cada «¿qué parte lo prueba?»
      // (p.tras) va justo después de la pregunta que prueba y nunca sola. sinPrueba: sin esas preguntas (EPN).
      const bloque = (tx, k, nopt, sinPrueba) => {
        const ps = RL.TX[tx].preguntas || [], grupos = [];
        ps.forEach((p, i) => { if (!p.tras && !(sinPrueba && p.tipo === 'prueba')) grupos.push([i + 1].concat(sinPrueba ? [] : ps.map((x, j) => (x.tras === i + 1 ? j + 1 : 0)).filter(Boolean))); });
        const tot = gs => gs.reduce((a, g) => a + g.length, 0);
        let el = grupos;
        while (tot(el) > k) {
          // Sobra una: mejor una pregunta suelta; si no quedan, se quita la prueba de un par.
          const sueltas = el.filter(g => g.length === 1);
          if (sueltas.length) { const x = shuffle(sueltas)[0]; el = el.filter(g => g !== x); } else { const x = el[el.length - 1]; el = el.slice(0, -1).concat(x.length > 1 ? [x.slice(0, -1)] : []); }
        }
        return el.flat().map(n => qidTexto(tx, n, nopt)).filter(Boolean);
      };
      const textos = () => RL.ORDEN.map(id => RL.TX[id]).filter(t => t && !t.ejemplo);
      // Generadores (no textos del banco) de unos subtemas, con nopt opciones; sin repetir plantilla.
      const gens = (tids, nopt, filtro) => {
        const out = [];
        tids.forEach(tid => { const t = TOPIC[tid]; if (!t || t.pending) return; (t.preguntas || []).forEach(p => { if (Q[p.id] && !/-t-/.test(p.id) && p.nopt === nopt && !p.ejemplo && !p.clon && (!filtro || filtro(p))) out.push(p.id); }); });
        return out;
      };
      const pick = (pool, n, used, ds) => {
        const out = [];
        for (let i = 0; i < n; i++) {
          const uk = id => (/c\d+$/.test(id) ? id : Q[id].of || id);
          let c = pool.filter(id => !used.has(uk(id)));
          if (!c.length) break;
          const fr = c.filter(freshOk); if (fr.length) c = fr;
          const d = (ds || [2, 1, 2, 3])[i % (ds || [2, 1, 2, 3]).length];
          let id = null;
          for (const dd of [d, d - 1, d + 1, d - 2, d + 2]) { const x = c.filter(y => Q[y].d === dd); if (x.length) { id = shuffle(x)[0]; break; } }
          if (!id) id = shuffle(c)[0];
          used.add(uk(id)); out.push(id);
        }
        return out;
      };
      const temasDe = (nv, tag) => FS.topics.filter(t => t.nivel === nv && !t.base && !t.pending && (!tag || (t.tags || []).includes(tag))).map(t => t.id);
      const sinTextos = () => { setView(`${backLink('#/simulacros', 'Simulacros')}<h1>Simulacro de Lenguaje</h1><div class="card empty">Todavía no hay preguntas suficientes para este simulacro.</div>`); };
      // EPN: lectura (textos completos, primero los no leídos), razonamiento (Unidad 1) y escritura (Unidad 3). El orden es al
      // azar, con las preguntas de un mismo texto seguidas (Lineamientos, Res. CD-043-2026).
      function armarEPN(n) {
        const pz = partes(EXE.distribucion || { lectura: 10, razonamiento: 5, escritura: 5 }, n), used = new Set(), usT = [];
        let faltan = pz.lectura || 0;
        const LS = textos().filter(t => !t.par), bloques = [];
        let guard = 0;
        while (faltan > 0 && guard++ < 10) {
          const tipo = faltan >= 6 ? 'medio' : 'corto';
          const [tx] = elegirTextos(LS, [tipo], leidos(), usT) ; if (!tx) break;
          usT.push(tx);
          const b = bloque(tx, faltan, EXE.opciones, true); if (!b.length) continue;
          b.forEach(id => used.add(Q[id].of || id)); bloques.push(b); faltan -= b.length;
        }
        const raz = pick(gens(temasDe('u1', 'EPN').concat(['ln27']), 4), pz.razonamiento || 0, used);
        const esc_ = pick(gens(temasDe('u3', 'EPN').filter(t => t !== 'ln36'), 4, p => !p.soloPAA), pz.escritura || 0, used);
        return shuffle(bloques.concat(raz.concat(esc_).map(id => [id]))).flat();
      }
      function startEPN() {
        const qids = armarEPN(EXE.preguntas);
        if (!qids.length) return sinTextos();
        A.startExam({ kind: 'mini', lenSim: 'epn', subj: 'len', name: EXE.nombre, introLi: `<li>${qids.length} preguntas de opción múltiple (${EXE.opciones} opciones) en ${EXE.minutos} minutos: lectura, razonamiento y escritura.</li><li>Una respuesta incorrecta no resta puntos: responde todas.</li><li>Los textos se ven a la izquierda (o en la pestaña «Texto» en el celular), con los renglones numerados.</li>`, sections: [section(qids, EXE.minutos, 1000)] });
      }
      // PAA Lectura: los textos que pide el temario (relato, ciencias, con gráfico, poema y par) y otro texto para completar.
      function armarLectura() {
        const usT = [], qs = [], n = PQ(EXV);
        const TIPO = { narrativo: t => t.tipo === 'narrativo' && /^(medio|largo)$/.test(t.long), medio: t => t.tipo !== 'narrativo' && t.long === 'medio', corto: t => t.long === 'corto', grafico: t => t.long === 'grafico', poema: t => t.long === 'poema', par: t => t.par };
        const agrega = (tipo, k) => {
          const [tx] = elegirTextos(textos().filter(TIPO[tipo]).map(t => ({ id: t.id, long: 'x' })), ['x'], leidos(), usT);
          if (!tx) return 0;
          usT.push(tx); const b = bloque(tx, Math.min(k, n - qs.length), EXV.opciones); qs.push(...b); return b.length;
        };
        EXV.lecturas.forEach(l => agrega(l.tipo, l.preguntas));
        let guard = 0;
        while (qs.length < n && guard++ < 10) if (!agrega(n - qs.length >= 5 ? EXV.relleno[0] : EXV.relleno[1], n)) agrega(EXV.relleno[1], n);
        return qs;
      }
      // PAA Redacción: 4 segmentos con sus preguntas. Si sobran, se quitan primero de las que más se repiten (generalizar).
      function armarRedaccion() {
        const usT = [], n = PQ(EXR), bl = [];
        for (let i = 0; i < EXR.segmentos; i++) {
          const [tx] = elegirTextos(textos().filter(t => t.long === 'segmento'), ['segmento'], leidos(), usT);
          if (tx) { usT.push(tx); bl.push(RL.TX[tx].preguntas.map(p => ({ tx, n: p.n, tipo: p.tipo }))); }
        }
        const tot = () => bl.reduce((a, b) => a + b.length, 0), gen = b => b.filter(x => x.tipo === 'general');
        while (tot() > n) {
          const b = shuffle(bl).sort((x, y) => gen(y).length - gen(x).length)[0], q = shuffle(gen(b).length ? gen(b) : b)[0];
          b.splice(b.indexOf(q), 1);
        }
        return bl.flat().map(x => qidTexto(x.tx, x.n, EXR.opciones)).filter(Boolean);
      }
      function startLectura() {
        const qs = armarLectura(); if (!qs.length) return sinTextos();
        A.startExam({ kind: 'paa', paa: true, lenSim: 'verbal', lenPAA: true, descuento: 0, subj: 'len', name: EXV.nombre,
          introLi: `<li>${qs.length} preguntas en ${PM(EXV)} minutos, con ${EXV.opciones} opciones (A a D).</li><li>Cada pregunta se responde con su texto, que se ve a la izquierda (o en la pestaña «Texto» en el celular).</li><li>Una respuesta incorrecta no resta puntos: responde todas.</li>`, sections: [section(qs, PM(EXV), null)] });
      }
      function startRedaccion() {
        const qs = armarRedaccion(); if (!qs.length) return sinTextos();
        A.startExam({ kind: 'paa', paa: true, lenSim: 'redaccion', lenPAA: true, descuento: 0, subj: 'len', name: EXR.nombre,
          introLi: `<li>${qs.length} preguntas en ${PM(EXR)} minutos, con ${EXR.opciones} opciones (A a D).</li><li>Hay ${EXR.segmentos} textos con las oraciones numeradas. No escribes: eliges cómo mejorar cada texto.</li><li>Una respuesta incorrecta no resta puntos: responde todas.</li>`, sections: [section(qs, PM(EXR), null)] });
      }
      sims = { epn: startEPN, verbal: startLectura, redaccion: startRedaccion };
      EXT.startPAAVerbal = startLectura;
      EXT.startPAARedaccion = startRedaccion;
      // Partes de la PAA completa (app.js), con el tiempo oficial de cada una.
      EXT.paaLectura = () => section(armarLectura(), PM(EXV), null);
      EXT.paaRedaccion = () => section(armarRedaccion(), PM(EXR), null);
      // Sección de Lenguaje en el simulacro EPN completo (app.js): misma mezcla, con lo que pida Ajustes.
      EXT.epnSection = x => { const qids = armarEPN(x.count); return qids.length ? section(qids, x.minutes, x.weight) : null; };
      EXT.resultHead = ex => {
        if (!ex.lenSim) return '';
        const s = (ex.sections || []).filter(x => x.submitted);
        const n = s.reduce((a, x) => a + x.qids.length, 0), ok = s.reduce((a, x) => a + (x.raw || 0), 0);
        if (!n) return '';
        if (!ex.lenPAA) return `<div class="card hero"><h3>Estimación orientativa: <span class="tnum">${Math.round(ok / n * 1000)} de 1000</span></h3><p class="muted small">No es un puntaje oficial: es (aciertos / preguntas) × 1000. Recuerda que la EPN exige aprobar Matemática.</p></div>`;
        const blancos = s.reduce((a, x) => a + x.qids.filter(id => x.answers[id] == null).length, 0), mal = n - ok - blancos, d = ex.descuento || 0;
        return `<div class="card hero"><h3>${ok} correctas · ${mal} incorrectas · ${blancos} en blanco</h3><p class="muted small">${d ? `Puntaje bruto con descuento: ${ok} − ${fmtD(d)} × ${mal} = <b>${fmtD(puntajePAA(ok, mal, d))}</b>. ` : ''}${s.length > 1 ? s.map((x, i) => `Sección ${i + 1}: ${x.raw} de ${x.qids.length}`).join(' · ') + '. ' : ''}No es un puntaje oficial: Rumbo no convierte tus aciertos a la escala de la PAA.</p></div>`;
      };

      // =====================================================================================
      // Práctica de escritura con rúbrica (1.3, 3.1 y 3.2)
      // =====================================================================================
      escrituraHTML = (t, e, o) => {
        const s = ST(t.id), w = s.esc || {}, i = (w.i || 0) % e.consignas.length, txt = w.t || '', marc = w.r || {};
        const pal = (txt.match(/\S+/g) || []).length, hecho = C.stepDone(t.id, 9);
        return `<details class="card lesson" id="s9" ${o && o.cs === 9 && !o.d ? 'open' : ''}><summary><h3 style="display:inline">6 · Práctica de escritura</h3></summary>
          <p><b>Consigna:</b> ${esc(e.consignas[i])}</p>
          <label class="small muted" for="lesc">Tu texto (se guarda en este dispositivo)</label>
          <textarea id="lesc" class="lesc" rows="8" style="width:100%;font:inherit;font-family:var(--serif,Georgia,serif);font-size:17px;line-height:1.6">${esc(txt)}</textarea>
          <p class="small muted" id="lpal">${plural(pal, 'palabra', 'palabras')}</p>
          <h4>Rúbrica: revisa tu texto criterio por criterio</h4>
          <ul class="lrub" style="list-style:none;padding:0">${e.rubrica.map(([c, d], k) => `<li style="margin:6px 0"><label><input type="checkbox" data-rub="${k}" ${marc[k] ? 'checked' : ''}> <b>${esc(c)}:</b> ${esc(d)}</label></li>`).join('')}</ul>
          <p class="small muted">Marca solo lo que de verdad cumple tu texto. Si un criterio falla, corrige y vuelve a leer. Si puedes, pide a un profesor o a un compañero que lo revise con la misma rúbrica.</p>
          <div class="row" style="margin-top:12px"><button class="btn ${hecho ? '' : 'primary'}" id="lescok">${hecho ? 'Listo ✓' : 'Terminé: lo revisé con la rúbrica'}</button><button class="btn" id="lescnew">Otra consigna</button></div></details>`;
      };
      // Enlaza la sección de escritura cada vez que se muestra un subtema (curso.js no sabe de ella).
      const temaOrig = EXT.tema;
      EXT.tema = tid => {
        temaOrig(tid);
        const e = CC[tid] && CC[tid].escritura, ta = $('#lesc'); if (!e || !ta) return;
        const s = ST(tid); s.esc = s.esc || {};
        const cnt = () => { const n = (ta.value.match(/\S+/g) || []).length; $('#lpal').textContent = plural(n, 'palabra', 'palabras'); return n; };
        ta.oninput = () => { s.esc.t = ta.value; cnt(); save(); };
        A.app().querySelectorAll('[data-rub]').forEach(c => c.onchange = () => { s.esc.r = s.esc.r || {}; s.esc.r[c.dataset.rub] = c.checked; save(); });
        $('#lescnew').onclick = () => { s.esc = { i: ((s.esc.i || 0) + 1) % e.consignas.length }; save(); EXT.tema(tid); const el = $('#s9'); if (el) { el.open = true; el.scrollIntoView({ block: 'start' }); } };
        $('#lescok').onclick = () => {
          const n = cnt(), r = Object.values(s.esc.r || {}).filter(Boolean).length;
          if (n < 40) { alertBox('Escribe al menos 40 palabras antes de revisar con la rúbrica.'); return; }
          if (r < Math.ceil(e.rubrica.length / 2)) { alertBox('Revisa tu texto con la rúbrica: marca los criterios que cumple y corrige los que no. Hace falta cumplir al menos la mitad.'); return; }
          s.d9 = now(); A.S.lessons[tid] = A.S.lessons[tid] || now(); save(); EXT.tema(tid);
        };
      };
      const alertBox = m => { const el = $('#s9'); if (!el) return; let n = el.querySelector('.lescmsg'); if (!n) { n = W.document.createElement('div'); n.className = 'notice lescmsg'; n.setAttribute('role', 'alert'); el.querySelector('.row').before(n); } n.textContent = m; };

      // =====================================================================================
      // Tarjetas de memoria (#/tarjetas/len): las de cada subtema, con las cajas de qui-tarjetas.js
      // =====================================================================================
      const TJ = W.RQUI_TARJETAS;
      const cartas = () => FS.topics.filter(t => !t.pending).flatMap(t => (t.tarjetas || []).map(c => Object.assign({ tema: t.id, mazo: t.id, item: c.id }, c)));
      const FC = () => { const S = A.S; S.lenc = S.lenc || {}; return S.lenc.cards || (S.lenc.cards = {}); };
      const DIAS = T.tarjetasDias || [1, 3, 7, 14];
      function tarjetas(m) {
        if (!A.isUnlocked('len')) return A.lockedSubject('len');
        const all = cartas();
        if (!TJ) { setView(`${backLink('#/materia/len', 'Lenguaje')}<h1>Tarjetas de Lenguaje</h1><div class="card empty">Falta qui-tarjetas.js en index.html.</div>`); return; }
        if (m !== 'sesion') {
          const r = TJ.resumen(all, FC(), now(), DIAS);
          setView(`${backLink('#/materia/len', 'Lenguaje')}<h1>Tarjetas de Lenguaje</h1><p class="sub">${all.length} tarjetas de ${FS.topics.filter(t => (t.tarjetas || []).length).length} subtemas. Repetición espaciada a los ${DIAS.join(', ')} días.</p>
            <div class="card"><p>${r.vencen} para hoy · ${r.nuevas} nuevas · ${r.aprendiendo} aprendiendo · ${r.dominadas} dominadas</p><a class="btn primary" href="#/tarjetas/len/sesion">Empezar</a></div>`);
          return;
        }
        const ses = TJ.armarSesion(all, FC(), now(), { max: 20, nuevas: 8, intercalar: true }), byId = {}; all.forEach(c => { byId[c.id] = c; });
        const cola = ses.ids.slice(); let i = 0, ver = false, n = 0;
        const draw = () => {
          if (i >= cola.length) { setView(`${backLink('#/tarjetas/len', 'Tarjetas')}<h1>Listo</h1><div class="card"><p>Repasaste ${plural(n, 'tarjeta', 'tarjetas')}. Las que marcaste «Otra vez» vuelven mañana.</p><a class="btn primary" href="#/hoy">Hoy</a></div>`); return; }
          const c = byId[cola[i]];
          setView(`${backLink('#/tarjetas/len', 'Tarjetas')}<h1>Tarjetas de Lenguaje</h1><p class="sub">${i + 1} de ${cola.length} · ${esc(tname(c.tema))}</p>
            <div class="card lesson"><p style="font-size:1.15em"><b>${L.tex(c.fr)}</b></p>${ver ? `<hr><ul>${(c.re || []).map(x => `<li>${L.tex(x)}</li>`).join('')}</ul>` : ''}
            <div class="row" style="margin-top:12px">${ver ? [['mal', 'Otra vez'], ['dificil', 'Difícil'], ['bien', 'Bien']].map(([k, l]) => `<button class="btn ${k === 'bien' ? 'primary' : ''}" data-nota="${k}">${l}</button>`).join('') : '<button class="btn primary" id="lver">Mostrar la respuesta</button>'}</div></div>`);
          if (!ver) $('#lver').onclick = () => { ver = true; draw(); };
          A.app().querySelectorAll('[data-nota]').forEach(b => b.onclick = () => {
            const f = FC(); if (cola.indexOf(c.id) === i) { f[c.id] = TJ.calificar(f[c.id], b.dataset.nota, now(), DIAS); n++; }
            if (b.dataset.nota === 'mal' && cola.indexOf(c.id, i + 1) < 0) cola.push(c.id);
            save(); i++; ver = false; draw(); A.toQuestion();
          });
        };
        draw();
      }
      const prevT = A.routes.tarjetas && A.routes.tarjetas.mat;
      const matT = prevT || {};
      matT.len = tarjetas;
      if (!prevT) { A.routes.tarjetas = function (sid, m) { const f = A.routes.tarjetas.mat[sid]; return f ? f(m) : go('#/hoy'); }; A.routes.tarjetas.mat = matT; }

      // =====================================================================================
      // Diagnóstico A–D (qui-diag.js decide qué pedir; aquí se elige la pregunta y se muestra)
      // =====================================================================================
      const ctxD = () => {
        const tm = DG.temas(T);
        Object.keys(tm).forEach(id => { const t = TOPIC[id]; if (!t || t.pending || !t.qids.length) tm[id].pending = true; });
        return { temas: tm, hecho: id => !!TOPIC[id] && mathDone(TOPIC[id]), ahora: now };
      };
      const diagSize = () => `hasta ${DGC.itemsMaximos || 54}`;
      const startDiag = () => {
        const S = A.S;
        if (!DG) { setView(`${backLink('#/hoy', 'Hoy')}<h1>Diagnóstico de Lenguaje</h1><div class="card empty">Falta qui-diag.js en index.html.</div>`); return; }
        if (A.diagGoing() && S.diag.subj !== 'len' && !confirm(`Tienes el diagnóstico de ${SUBJ[S.diag.subj].name} a medias. ¿Descartarlo y empezar el de Lenguaje?`)) return go('#/diagnostico');
        if (!S.diag || !DG.valido(S.diag, 'len')) S.diag = DG.nuevo(T, ctxD(), 'len');
        save(); go('#/diagnostico');
      };
      const elegir = (p, o) => W.RQUI_CURSO && W.RQUI_CURSO.puro ? W.RQUI_CURSO.puro.elegir(p, o) : shuffle(o.qids)[0];
      function asignarPregunta(dg, p) {
        const malas = [], L0 = leidos(), vistos = new Set((dg.leidos || []));
        for (let intento = 0; intento < 4; intento++) {
          // Textos: primero los que no has leído (ni antes ni en este diagnóstico).
          let qs = TOPIC[p.t].qids.filter(id => !malas.includes(id));
          const nuevos = qs.filter(id => { const tx = txOf(id); return !tx || (!L0[tx] && !vistos.has(tx)) || vistos.has(tx); });
          if (nuevos.length) qs = nuevos;
          const qid = elegir(Object.assign({}, p, { why: false, avoid: (p.avoid || []).concat(malas) }), { qids: qs, kind: id => Q[id].kind, d: id => Q[id].d, fresco: freshOk });
          if (!qid) return false;
          let seed = null, q = null;
          try { for (let i = 0; i < 8; i++) { const sd = freshSeed(qid), x = inst(qid, sd); if (!x) continue; seed = sd; q = x; if (!DG.usada(dg, x.key)) break; } }
          catch (e) { console.warn('Rumbo · Lenguaje: la plantilla ' + qid + ' falló; el diagnóstico usa otra.', e); q = null; }
          if (!q) { malas.push(qid); continue; }
          DG.asignar(dg, { q: qid, seed, key: q.key, kind: q.kind, d: Q[qid].d, order: A.orderFor(q) });
          return true;
        }
        return false;
      }
      function diagNext(dg, ctx) {
        for (let guard = 0; guard < 200; guard++) {
          const p = DG.siguiente(dg, ctx);
          if (!p) return null;
          if (p.q == null && !asignarPregunta(dg, p)) { DG.omitir(dg); continue; }
          return p;
        }
        return null;
      }
      // Puerta de lectura: la primera vez que aparece un texto en el diagnóstico, se lee completo antes de ver la pregunta.
      function puerta(dg, p) {
        let tx = null; try { const q = inst(p.q, p.seed); tx = q && q.inst && q.inst.tx; } catch (e) { tx = null; }
        dg.leidos = dg.leidos || [];
        if (!tx || dg.leidos.includes(tx)) { RL.sinPuerta(); return; }
        RL.puerta(tx, ms => { dg.leidos.push(tx); dg.ppm = dg.ppm || []; const v = RL.ppm(tx, ms); if (v) dg.ppm.push({ tx, ms, ppm: v }); marcarLeido(tx); save(); });
      }
      const partName = (dg, id) => ((dg.partes || []).find(x => x.id === id) || {}).nombre || ('Parte ' + id);
      const diagnostico = () => {
        const dg = A.S.diag;
        if (!DG) { setView(`${backLink('#/hoy', 'Hoy')}<h1>Diagnóstico de Lenguaje</h1><div class="card empty">Falta qui-diag.js en index.html.</div>`); return; }
        if (!DG.valido(dg, 'len')) { A.S.diag = DG.nuevo(T, ctxD(), 'len'); save(); return EXT.diagnostico(); }
        if (dg.intro) {
          const maxI = dg.cfg.maxI, mins = Math.round(dg.cfg.maxMs / 60000), PT = DGC.partes;
          setView(`${backLink('#/hoy', 'Hoy')}<h1>Diagnóstico de Lenguaje</h1><p class="sub">Unos ${mins} minutos como máximo, sin ayuda. Puedes pausarlo y seguir otro día. No es una nota: sirve para armar tu ruta.</p>
            ${A.isUnlocked('len') ? '' : `<div class="notice info lockline">${icon('lock')}<span>Al terminarlo se desbloquea Lenguaje: sus subtemas, la práctica, las tarjetas y los simulacros.</span></div>`}
            ${(A.S.exams || []).some(esViejo) && !A.isUnlocked('len') ? '<div class="notice">Lenguaje cambió por completo. Tu diagnóstico anterior quedó como «versión anterior» y no cuenta: tienes que repetirlo.</div>' : ''}
            <div class="card"><h3>Cómo funciona</h3><ul>
              ${PT.map(x => `<li><b>${esc(x.nombre)}</b>${x.id === 'A' ? ': lectura literal, vocabulario, la oración y los signos básicos. Solo aparece si otra parte muestra que hace falta.' : x.id === 'B' ? ': textos de distinto tipo y longitud con preguntas literales, inferenciales y críticas. Cada texto se lee completo antes de ver las preguntas, y se mide tu velocidad de lectura.' : x.id === 'C' ? ': premisas y conclusiones, deducción, supuestos, argumentos y falacias.' : ': párrafos, puntuación, concordancia, mejorar oraciones y completar oraciones.'}</li>`).join('')}
              <li><b>Tu certeza:</b> después de cada respuesta dices qué tan seguro estás (1 a 5). Correcta y segura: dominas. Correcta pero insegura: conocimiento frágil. Incorrecta e insegura: te falta conocerlo. <b>Incorrecta y muy segura: un error de razonamiento arraigado</b>, lo primero que vas a corregir.</li>
              <li><b>Se adapta:</b> empieza en dificultad media; si aciertas, sube; si fallas, baja y revisa lo que ese subtema necesita. Cada subtema que se evalúa lleva al menos ${DGC.itemsPorSubtema || 3} preguntas. En total, como máximo ${maxI}.</li>
              <li>Si no sabes, toca <b>No lo sé</b> en vez de adivinar. Para pausar, toca «Guardar y salir».</li></ul>
              <p class="small muted">Se inspira en la forma de evaluar de ${PT.map(x => x.inspiracion).filter(Boolean).join('; ')}. Esas pruebas están protegidas: ningún texto ni pregunta está copiado; todos son originales.</p>
              <div class="row"><button class="btn primary" id="go">Empezar</button></div></div>`);
          $('#go').onclick = () => { dg.intro = false; dg.started = now(); save(); EXT.diagnostico(); };
          return;
        }
        const ctx = ctxD();
        runSession({
          title: 'Diagnóstico de Lenguaje', back: '#/hoy', backLabel: 'Guardar y salir', immediate: false, conf: true, idk: true, open: false, record: false, recMode: 'diag',
          next: () => { const p = diagNext(dg, ctx); save(); if (p) puerta(dg, p); else RL.sinPuerta(); return p ? { qid: p.q, seed: p.seed, order: p.order, tag: { parte: p.parte, por: p.por, sondeo: !!p.sondeo } } : null; },
          tagLine: it => `<span class="tag">${esc(partName(dg, it.tag.parte))}</span>${it.tag.por && TOPIC[it.tag.por] ? `<span class="tag">Revisa lo que necesita ${esc(TOPIC[it.tag.por].codigo)}</span>` : ''}`,
          progress: () => { const pr = DG.progreso(dg, ctx); return [pr.k, pr.est, `${pr.texto} · ${Math.min(Math.round(dg.cfg.maxMs / 60000), Math.round((dg.active || 0) / 60000))} de ${Math.round(dg.cfg.maxMs / 60000)} min`]; },
          onAnswer: r => {
            const p = dg.pend; if (!p) return;
            Object.assign(p, { a: r.idk ? null : r.sel, open: false });
            DG.registrar(dg, p, { ok: r.ok, ansOk: r.ok, whyOk: null, conf: r.conf, cri: r.cri, mis: r.mis, idk: r.idk, ms: r.ms });
            save();
          },
          onDone: () => { RL.sinPuerta(); finishDiag(dg); }
        });
      };
      function finishDiag(dg) {
        const ctx = ctxD(), f = F(), ts = now(), U = DG.ubicar(dg, ctx), its = dg.items.filter(x => x.done !== false);
        f.place = {}; Object.entries(U.place).forEach(([t, v]) => { if (TOPIC[t]) f.place[t] = { p: v.p, pct: v.pct == null ? null : v.pct, ts, how: v.how, fragil: !!v.fragil }; });
        const pre = {}; Object.keys(U.pre || {}).forEach(u => { const v = U.pre[u]; if (v != null && isFinite(v)) pre[u] = { pct: Math.round(v), ts }; });
        Object.assign(f.pre, pre);
        its.forEach(x => { if (!x.idk && Q[x.q]) record(x.q, x.ok, { mode: 'diag', help: false, seed: x.seed, ms: x.ms }); });
        const hours = DG.horas(U.place, Object.assign({}, ctx, { hecho: t => !!TOPIC[t] && (TOPIC[t].pending || done(t)) }));
        const qids = [...new Set(its.map(x => x.q))], seeds = {}, order = {}, answers = {};
        its.forEach(x => { if (seeds[x.q] == null) { seeds[x.q] = x.seed; order[x.q] = x.order; if (typeof x.a === 'number') answers[x.q] = x.a; } });
        const nDom = Object.entries(U.place).filter(([t, v]) => v.p === 'domina' && TOPIC[t] && !TOPIC[t].base && !TOPIC[t].pending).length;
        const ppm = (dg.ppm || []).map(x => x.ppm).filter(Boolean), ppmMed = ppm.length ? Math.round(ppm.slice().sort((a, b) => a - b)[Math.floor(ppm.length / 2)]) : null;
        const ex = {
          id: dg.id, kind: 'diag', fis: true, adaptive: true, subj: 'len', name: 'Diagnóstico de Lenguaje', started: dg.started, finished: ts,
          placement: Object.fromEntries(Object.entries(U.place).map(([t, v]) => [t, v.p])), place: U.place,
          items: its.map(x => ({ p: x.parte, t: x.t, q: x.q, seed: x.seed, d: x.d, kind: x.kind, por: x.por || null, sondeo: !!x.sondeo, a: x.a == null ? null : x.a, ok: x.ok, conf: x.conf, cri: x.cri, mis: x.mis, idk: !!x.idk })),
          misc: U.misc, erroneas: U.erroneas, cri: U.cri, partes: U.partes, pre: U.pre, fin: U.fin, saltados: U.saltados, n0: U.n0, sinEvaluar: U.sinEvaluar || [],
          hours, minutes: U.minutos, ppm: ppmMed, lecturas: dg.ppm || [],
          sections: [{ subj: 'len', qids, seeds, order, answers, marked: {}, minutes: null, weight: null, requested: qids.length, startedAt: dg.started, submittedAt: ts, submitted: true, raw: qids.filter(id => answers[id] != null && answers[id] === inst(id, seeds[id]).c).length }],
          summary: `${U.ok}/${U.n} · ${nDom} subtemas dominados · ≈ ${L.t(hours)} h de estudio`
        };
        A.S.exams.push(ex); A.S.diag = null; save();
        go('#/resultado/' + ex.id);
      }

      // =====================================================================================
      // Informe del diagnóstico (lenguaje simple)
      // =====================================================================================
      const HOW = { evaluado: '', probable: 'probable: lo dominas en un subtema que lo usa', sinEvaluar: 'sin evaluar: puedes hacer el test para saltarlo', bloqueado: 'sin preguntas: primero lo que necesita', derivado: 'según sus prerrequisitos', equivalente: 'aprobado en otra materia' };
      const resultado = ex => {
        const first = A.S.exams.find(e => e.kind === 'diag' && e.subj === 'len' && e.fis && e.finished) === ex;
        const P = ex.place || {}, its = ex.items || [], r = route(), nT = r.length ? TOPIC[r[0].tid] : null;
        const allFast = r.length > 0 && r.every(x => x.kind === 'rapida'), nBase = r.filter(x => x.kind === 'base').length;
        const criOf = x => x.cri || (x.ok ? 'fragil' : 'falta');
        const lvlPill = t => { const v = P[t]; if (!v) return '<span class="pill">No evaluado</span>'; if (!PILL[v.p]) return '<span class="pill">Sin evaluar</span>'; return `<span class="pill ${PILL[v.p][0]}">${v.p === 'domina' ? (v.how === 'probable' ? 'Dominado (probable)' : 'Dominado') : v.p === 'guiada' ? 'Práctica guiada' : 'Desde la teoría'}</span>`; };
        const criCell = t => its.filter(x => x.t === t).map(x => { const c = criOf(x); return `<span title="${CRIT[c][1]}" class="pill ${CRIT[c][0]}" style="padding:2px 7px">${x.idk ? '?' : x.ok ? '✓' : '✗'}${x.conf || ''}</span>`; }).join(' ');
        const rows = NIV.map(nv => {
          const ts = nv.topics.filter(t => TOPIC[t] && !TOPIC[t].pending); if (!ts.length) return '';
          return `<tr><th colspan="4" style="text-align:left">${esc(nv.name)}</th></tr>` + ts.map(t => {
            const v = P[t] || {}, xs = its.filter(x => x.t === t && !x.sondeo), how = v.how && HOW[v.how] ? HOW[v.how] : '';
            return `<tr><td><a href="#/tema/${t}">${esc(tname(t))}</a></td><td class="tnum">${xs.length ? `${xs.filter(x => x.ok).length}/${xs.length}${how ? `<br><span class="small muted">${esc(how)}</span>` : ''}` : `<span class="small muted">${esc(how || 'sin evaluar')}</span>`}</td><td>${lvlPill(t)}${v.hiMis ? ' <span class="pill teo">error arraigado</span>' : ''}${v.fragil ? ' <span class="pill gui">frágil</span>' : ''}</td><td>${criCell(t)}</td></tr>`;
          }).join('');
        }).join('');
        const misAll = Object.entries(ex.misc || {}).filter(([k]) => MIS[k]).sort((a, b) => b[1].hi - a[1].hi || b[1].n - a[1].n);
        const misCard = ([k, m]) => `<div class="misc"><b>${esc(MIS[k].t)}</b>${m.hi ? ' <span class="pill teo">con certeza alta · prioridad</span>' : ''}<br>${esc(MIS[k].exp)}<div style="margin-top:8px"><a class="btn small" href="#/idea/len/${k}">Corregir este error</a></div></div>`;
        const c = ex.cri || {}, pts = Object.entries(ex.partes || {}).filter(([, v]) => v.n);
        const VEL = (T.lectura || {}).velocidad || {}, banda = ex.ppm ? RL.bandaPPM(ex.ppm) : '';
        const fin = ex.fin === 'tiempo' ? `Se acabó el tiempo del diagnóstico (${DGC.minutosMax || 70} min).` : ex.fin === 'items' ? `Llegaste al máximo de ${DGC.itemsMaximos || 54} preguntas.` : '';
        setView(`${backLink('#/simulacros', 'Simulacros')}<h1>Diagnóstico de Lenguaje</h1><p class="sub">${fmtDateTime(ex.finished)} · ${its.length} preguntas · ${ex.minutes || 0} min</p>
          ${first ? `<div class="card unlocked"><span class="lockicon">${icon('unlock')}</span><div><h3>Desbloqueaste Lenguaje</h3><p class="small muted">Ya puedes estudiar sus subtemas, practicar, usar las tarjetas y hacer simulacros.</p></div><a class="btn" href="#/materia/len">Ir a Lenguaje</a></div>` : ''}
          <div class="card hero"><h3>${!nT ? 'Tu ruta de Lenguaje está completa' : allFast ? 'Dominas lo que se evaluó: confírmalo con los tests para saltar' : 'Empiezas en: ' + esc(tname(nT.id))}</h3>
            <p class="muted">${allFast ? 'Todos los subtemas salieron dominados. Para que queden aprobados, haz el test para saltar cada uno o exonera unidades completas desde la página de Lenguaje. ' : ''}Tu ruta tiene ${plural(r.length, 'subtema', 'subtemas')}${nBase ? `, ${nBase === 1 ? 'incluida 1 base' : `incluidas ${nBase} bases`} del Nivel 0` : ''}: unas <b>${L.t(ex.hours)} horas</b> de estudio. ${ex.n0 ? 'Varias respuestas mostraron que conviene empezar desde las bases: <b>tu ruta incluye todo el Nivel 0</b>. ' : ''}${matFirst() ? 'Como Matemática todavía no es competente (y es habilitante), tu plan diario le da más tiempo a Matemática. ' : ''}El número de aciertos no es una nota: las preguntas se adaptaron a ti.</p>
            <div class="row"><a class="btn light" href="#/materia/len">Ver mi ruta</a><a class="btn ghost" href="#/hoy">Mi plan de hoy</a></div></div>
          ${fin ? `<p class="small muted">${fin}</p>` : ''}
          <div class="grid g3" style="margin-top:16px">
            <div class="card"><h3>Por partes</h3>${pts.length ? pts.map(([, v]) => `<p class="small" style="margin:4px 0">${esc(v.nombre)}: <b>${v.ok}/${v.n}</b></p>`).join('') : '<p class="small muted">Sin preguntas.</p>'}</div>
            <div class="card"><h3>Tu certeza</h3><p class="small" style="margin:4px 0">${criPill('domina')} ${c.domina || 0} · ${criPill('fragil')} ${c.fragil || 0}</p><p class="small" style="margin:4px 0">${criPill('falta')} ${c.falta || 0} · ${criPill('erronea')} ${c.erronea || 0}</p><p class="small muted">Incorrecta y dicha con mucha seguridad: error de razonamiento arraigado (va primero).</p></div>
            <div class="card"><h3>Velocidad de lectura</h3>${ex.ppm ? `<p class="score">${ex.ppm}<small> palabras por minuto</small></p><p class="small">${esc(banda)}</p>` : '<p class="small muted">No se midió (no leíste textos completos).</p>'}<p class="small muted">${esc(VEL.referencia || '')}</p></div></div>
          <h2>Errores de razonamiento detectados</h2><div class="card">${misAll.length ? misAll.map(misCard).join('') : '<p class="small muted" style="margin:0">No apareció ningún tipo de error repetido. Igual los verás explicados en cada subtema.</p>'}</div>
          <h2>Nivel por subtema</h2><div class="card"><div class="tw"><table class="report"><tr><th>Subtema</th><th>Aciertos</th><th>Ubicación</th><th>Respuestas (✓/✗ y certeza)</th></tr>${rows}</table></div>
            <p class="small muted">Menos de ${UM.teoria} %: empiezas por la clase. ${UM.teoria}–${UM.dominio - 1} %: práctica guiada. ${UM.dominio} % o más, con seguridad y sin errores arraigados: dominado (lo saltas con su test).</p></div>
          <h2>Tu plan</h2><div class="card"><ol class="small">${r.slice(0, 10).map(x => `<li><a href="#/tema/${x.tid}">${esc(tname(x.tid))}</a> · ${x.kind === 'base' ? 'base del Nivel 0' : x.kind === 'rapida' ? 'hacer el test para saltarlo' : placeP(x.tid) === 'guiada' ? 'desde la práctica guiada' : 'desde la clase'}</li>`).join('')}${r.length > 10 ? `<li class="more">y ${r.length - 10} más</li>` : ''}</ol>
            <p class="small muted">Al terminar cada unidad harás un examen de la unidad con textos nuevos y se calcula tu ganancia normalizada g = (después − antes) / (100 − antes).</p></div>
          <details class="card"><summary><h3 style="display:inline">Revisión de respuestas</h3></summary>${review(its.filter(x => Q[x.q]).map(x => ({ qid: x.q, seed: x.seed, t: x.t, ok: x.ok, conf: x.conf || 1, cri: criOf(x), idk: !!x.idk, sel: x.a, val: '', unit: '', mis: x.mis })))}</details>`);
      };

      const migrate = S => { migrar(S, DG ? dg => DG.valido(dg, 'len') : null); };

      return { diagSize, startDiag, diagnostico, resultado, migrate, test: { ctxD, diagNext, finishDiag, armarEPN, startEPN, startLectura, startRedaccion, tarjetas, txOf } };
    }
  });
  let escrituraHTML = () => '';
  function esc0(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
})(typeof window !== 'undefined' ? window : globalThis);
