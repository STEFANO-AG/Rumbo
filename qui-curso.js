/* Rumbo · Curso de Química para el examen de admisión de la EPN (guía 2026-B) · diseño §10 · subtarea T21.
 * Usa el motor compartido (curso.js) con sid 'qui' y estado en S.quic, y le agrega lo propio de Química:
 *  - el diagnóstico A–D (algoritmo puro en qui-diag.js): ítems de tres niveles (respuesta → razón → certeza),
 *    adaptativo con el mapa de prerrequisitos, pausable y con un máximo de 60 minutos;
 *  - el informe en lenguaje simple: nivel por subtema, concepciones erróneas, plan y horas estimadas;
 *  - el examen de cada unidad (curso.js) usa el % de la unidad en el diagnóstico para la ganancia normalizada g;
 *  - los simulacros EPN de Química (opción múltiple, hasta 120 min, sin Nivel 0, instancias que no se repiten);
 *  - los editores de respuesta (qui-editor.js: RQUI_ED.dispatch);
 *  - la prioridad de Matemática en el plan diario mientras Matemática no sea "competente" (nivel 3 de 5);
 *  - el interruptor "Tabla periódica disponible en el examen" (apagado por defecto; S.quic.tabla);
 *  - las equivalencias del Nivel 0 con Matemática y Física, en ambos sentidos (window.RUMBO_EQUIV);
 *  - la migración del diagnóstico de la Química anterior (queda como "versión anterior" y hay que repetirlo).
 * El diagnóstico se inspira en instrumentos de investigación (ACS California Chemistry Diagnostic Test, ACS Toledo
 * Placement Exam, CCI, BRI, tests de dos niveles de Treagust con CRI y el triángulo de Johnstone). Ninguna
 * pregunta está copiada: todas son plantillas originales.
 * Requiere, antes en index.html: temario-qui.js, data-qui.js (y lo que este necesita), curso.js y qui-diag.js.
 * Después: qui-tarjetas.js y app.js.
 *
 * window.RQUI_CURSO = { tablaBtn(q), tablaOn(), puro: { reglasEquiv, tablaOn, tablaAqui, SIN_TABLA, migrar, hayViejo,
 *   preDesde, cuotas, dificultades, planSim, elegir } }. Las funciones de `puro` no usan el DOM (pruebas/qui-t-curso.js).
 */
(function (root) {
  'use strict';
  const W = root;
  const T = W.RUMBO_TEMARIO_QUI;

  // =====================================================================================
  // Partes puras (sin DOM): se prueban en node
  // =====================================================================================
  const pt = s => (typeof s === 'string' ? { sid: s.split(':')[0], tid: s.split(':')[1] } : { sid: s.sid, tid: s.tid });
  // Equivalencias del temario ("compartido") → reglas globales de curso.js. Química las declara en ambos
  // sentidos: Matemática y Física las ven sin cambiar su configuración.
  function reglasEquiv(TT) {
    return ((TT && TT.compartido) || []).filter(r => r && Array.isArray(r.si) && r.si.length && r.entonces)
      .map(r => ({ si: r.si.map(pt), entonces: pt(r.entonces) }));
  }
  // Interruptor de la tabla periódica: lo que eligió el estudiante o, si nunca lo tocó, lo que dice el temario.
  const tablaOn = (S, TT) => (S && S.quic && typeof S.quic.tabla === 'boolean' ? S.quic.tabla : !!(TT && TT.activar && TT.activar.tablaPeriodicaEnExamen));
  // Subtemas que justamente enseñan a usar o a deducir la tabla (uso de la tabla, su estructura y la nomenclatura con
  // estados de oxidación): con la tabla a la vista sus preguntas se responderían solas.
  const SIN_TABLA = ['qu03', 'qu21', 'qu23'];
  // ¿Va el botón de la tabla con esta pregunta en esta pantalla? Nunca en el diagnóstico (ni en su informe) ni en los
  // tests para saltar (subtema: #/prueba/…, unidad o nivel: #/exo/…), que miden sin ayudas.
  //   o: { hash, examen(id) → examen guardado o null }
  function tablaAqui(q, o) {
    o = o || {};
    if (!q || SIN_TABLA.includes(q.topic)) return false;
    const h = String(o.hash || '');
    if (/^#\/(diagnostico|prueba|exo)(\/|$)/.test(h)) return false;
    const r = /^#\/resultado\/(.+)$/.exec(h);
    if (r && o.examen) { const ex = o.examen(decodeURIComponent(r[1])); if (ex && ex.kind === 'diag') return false; }
    return true;
  }
  const VIEJO = 'Diagnóstico de Química (versión anterior)';
  const esViejo = e => !!(e && e.subj === 'qui' && e.kind === 'diag' && !e.fis);
  const hayViejo = S => !!(S && (S.exams || []).some(esViejo));
  // Datos guardados de la Química anterior: el diagnóstico viejo no abre la materia nueva.
  function migrar(S, valido) {
    if (!S) return 0;
    if (!S.quic || typeof S.quic !== 'object') S.quic = {};
    if (S.diag && S.diag.subj === 'qui' && !(valido && valido(S.diag))) S.diag = null;
    let n = 0;
    (S.exams || []).forEach(e => { if (esViejo(e) && !/versión anterior/.test(e.name || '')) { e.name = VIEJO; e.viejo = true; n++; } });
    return n;
  }
  // pre del diagnóstico ({ u1: 70 }) → F().pre ({ u1: { pct: 70, ts } }) para la ganancia normalizada.
  function preDesde(pre, ts) {
    const out = {};
    Object.keys(pre || {}).forEach(u => { const v = pre[u]; if (v != null && isFinite(v)) out[u] = { pct: Math.round(v), ts }; });
    return out;
  }
  // Reparto entero proporcional (método del mayor resto) de n entre las claves de `pesos`.
  function reparto(pesos, n) {
    const ks = Object.keys(pesos).filter(k => pesos[k] > 0), tot = ks.reduce((a, k) => a + pesos[k], 0), out = {};
    if (!ks.length || !(n > 0)) return out;
    const raw = ks.map(k => pesos[k] * n / tot);
    ks.forEach((k, i) => { out[k] = Math.floor(raw[i]); });
    let resto = n - ks.reduce((a, k) => a + out[k], 0);
    ks.map((k, i) => [k, raw[i] - Math.floor(raw[i]), i]).sort((a, b) => b[1] - a[1] || a[2] - b[2]).forEach(([k]) => { if (resto > 0) { out[k]++; resto--; } });
    return out;
  }
  // Preguntas por unidad en el simulacro: la distribución del temario; si una unidad todavía no tiene preguntas,
  // su cuota se reparte entre las demás en proporción.
  function cuotas(TT, conPreguntas) {
    const E = (TT && TT.examen) || {}, N = E.preguntas || 20, dist = E.distribucion || {}, pesos = {};
    Object.keys(dist).forEach(u => { if ((conPreguntas || []).includes(u)) pesos[u] = dist[u]; });
    return reparto(pesos, N);
  }
  const barajar = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Dificultades del simulacro (1, 2, 3) según el temario, escaladas a n y barajadas.
  function dificultades(TT, n, rnd) {
    const D = (TT && TT.examen && TT.examen.dificultad) || { 1: 1, 2: 2, 3: 1 }, r = reparto(D, n), out = [];
    Object.keys(r).forEach(d => { for (let i = 0; i < r[d]; i++) out.push(+d); });
    return barajar(out, rnd || Math.random);
  }
  // Arma la lista de plantillas de un simulacro.
  //   pool: [{ u: 'u1', t: 'qu11', ids: [{ id, d }] }] en el orden del temario (sin Nivel 0).
  //   o: { rnd, fresco(id) → bool (instancias que todavía no viste) }
  // Sin plantillas repetidas (en un examen cada plantilla sale una vez; la instancia la elige freshSeed).
  // Si una unidad no alcanza su cuota, se completa con otras unidades y con el Nivel 2 (integración).
  function planSim(TT, pool, o) {
    o = o || {};
    const rnd = o.rnd || Math.random, fresco = o.fresco || (() => true);
    const P = (pool || []).filter(x => x && x.ids && x.ids.length);
    const ordU = [], ordT = P.map(x => x.t);
    P.forEach(x => { if (!ordU.includes(x.u)) ordU.push(x.u); });
    const cu = cuotas(TT, ordU), N = Object.keys(cu).reduce((a, u) => a + cu[u], 0), ds = dificultades(TT, N, rnd);
    const used = new Set(), out = [];
    const elegirDe = (temas, d) => {
      for (const x of temas) {
        let ids = x.ids.filter(y => !used.has(y.id));
        if (!ids.length) continue;
        const fr = ids.filter(y => fresco(y.id)); if (fr.length) ids = fr;
        for (const dd of [d, d - 1, d + 1, d - 2, d + 2]) { const c = ids.filter(y => y.d === dd); if (c.length) return { id: barajar(c, rnd)[0].id, u: x.u, t: x.t }; }
        return { id: barajar(ids, rnd)[0].id, u: x.u, t: x.t };
      }
      return null;
    };
    let k = 0, falta = [];
    ordU.filter(u => cu[u]).forEach(u => {
      const ts = barajar(P.filter(x => x.u === u), rnd);
      for (let i = 0; i < cu[u]; i++) {
        const d = ds[k++] || 2, rot = ts.slice(i % ts.length).concat(ts.slice(0, i % ts.length));
        const r = elegirDe(rot, d);
        if (r) { used.add(r.id); out.push(r); } else falta.push(d);
      }
    });
    // Lo que faltó: de cualquier unidad (y del Nivel 2), primero de las que dan menos preguntas.
    falta.forEach(d => {
      const cnt = u => out.filter(x => x.u === u).length;
      const r = elegirDe(barajar(P, rnd).sort((a, b) => cnt(a.u) - cnt(b.u)), d);
      if (r) { used.add(r.id); out.push(r); }
    });
    const dOf = id => { for (const x of P) { const y = x.ids.find(z => z.id === id); if (y) return y.d; } return 2; };
    return out.sort((a, b) => ordU.indexOf(a.u) - ordU.indexOf(b.u) || ordT.indexOf(a.t) - ordT.indexOf(b.t) || dOf(a.id) - dOf(b.id)).map(x => x.id);
  }
  // Plantilla para un pedido del diagnóstico ({ kinds, d, why, avoid }).
  //   o: { qids, kind(id), d(id), why(id) → bool (la instancia trae razón), fresco(id), rnd }
  // Prioridad: no repetir plantilla en el subtema → estilo pedido → con razón (si se pide tres niveles) →
  // instancias sin ver → dificultad más cercana.
  function elegir(p, o) {
    const rnd = o.rnd || Math.random, all = (o.qids || []).slice(), avoid = p.avoid || [];
    if (!all.length) return null;
    let pool = all.filter(id => !avoid.includes(id));
    if (!pool.length) pool = all;
    const k = pool.filter(id => (p.kinds || []).includes(o.kind(id))); if (k.length) pool = k;
    if (p.why && o.why) { const w = pool.filter(id => o.why(id)); if (w.length) pool = w; }
    if (o.fresco) { const fr = pool.filter(id => o.fresco(id)); if (fr.length) pool = fr; }
    const d0 = p.d || 2;
    for (const dd of [d0, d0 - 1, d0 + 1, d0 - 2, d0 + 2]) { const x = pool.filter(id => o.d(id) === dd); if (x.length) return barajar(x, rnd)[0]; }
    return barajar(pool, rnd)[0];
  }
  const PURO = { reglasEquiv, tablaOn, tablaAqui, SIN_TABLA, migrar, hayViejo, preDesde, reparto, cuotas, dificultades, planSim, elegir, VIEJO };

  let A0 = null, tablaFig = null;
  const API = W.RQUI_CURSO = Object.assign(W.RQUI_CURSO || {}, {
    puro: PURO,
    tablaOn: () => tablaOn(A0 && A0.S, T),
    // Botón "Tabla periódica" bajo el enunciado (app.js qhead → SUBJ.qui.qhExtra). Solo si el estudiante dijo que su
    // examen trae tabla, y no en SIN_TABLA, el diagnóstico ni los tests para saltar (tablaAqui). No cambia la instancia:
    // solo muestra la tabla (la figura tablaPeriodica de qui-fig-particulas.js).
    tablaBtn: q => {
      if (!A0 || !q || !tablaOn(A0.S, T)) return '';
      if (!tablaAqui(q, { hash: W.location && W.location.hash, examen: id => (A0.S.exams || []).find(e => e.id === id) || null })) return '';
      if (q.fig && q.fig.kind === 'tablaPeriodica') return '';
      if (tablaFig == null) { tablaFig = W.RFIS && W.RFIS.K && W.RFIS.K.tablaPeriodica ? W.RFIS.fig({ kind: 'tablaPeriodica', alt: 'Tabla periódica de los elementos con los grupos 1 a 18 y los periodos 1 a 7' }) : ''; }
      return tablaFig ? `<details class="qtabla"><summary>Tabla periódica</summary>${tablaFig}</details>` : '';
    }
  });
  if (typeof module !== 'undefined' && module.exports) module.exports = API;

  // ---------- Equivalencias globales (antes de que corran los plugins) ----------
  if (T) {
    const ya = new Set((W.RUMBO_EQUIV || []).map(r => JSON.stringify(r)));
    W.RUMBO_EQUIV = (W.RUMBO_EQUIV || []).concat(reglasEquiv(T).filter(r => !ya.has(JSON.stringify(r))));
  }

  if (!W.document) return;                       // en node solo las partes puras
  if (!W.RumboCurso) { console.error('Rumbo: qui-curso.js necesita curso.js antes en index.html.'); return; }
  if (!T) { console.error('Rumbo: qui-curso.js necesita temario-qui.js antes en index.html.'); return; }
  const DG = W.RQUI_DIAG;
  if (!DG) console.error('Rumbo: qui-curso.js necesita qui-diag.js antes en index.html; sin él no hay diagnóstico de Química.');
  const ED = () => (W.RQUI_ED && W.RQUI_ED.dispatch) || null;
  const EX = T.examen || {}, DGC = T.diagnostico || {};

  // Estilos propios mínimos (botón de la tabla y el interruptor). T23 puede pasarlos a qui.css.
  if (!W.document.getElementById('qui-curso-css')) {
    const st = W.document.createElement('style'); st.id = 'qui-curso-css';
    st.textContent = '.qtabla{margin:10px 0 0}.qtabla>summary{cursor:pointer;font-weight:600;color:var(--accent)}.qtabla .fig{margin-top:8px;overflow-x:auto}.qtabla svg{min-width:420px}'
      + '.qswitch{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.qswitch .btn[aria-checked="true"]{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}';
    (W.document.head || W.document.documentElement).appendChild(st);
  }

  // Matemática va primero: es habilitante (solo rinde Química quien la aprueba). Mientras no sea "competente"
  // (nivel medio 3 de 5), el plan diario le da más tiempo.
  const matLocked = () => !!(A0 && A0.SUBJ.mat && !A0.isUnlocked('mat'));
  const matFirst = () => !!(A0 && A0.SUBJ.mat && (!A0.isUnlocked('mat') || A0.subjectMastery('mat').avg < 3));
  const matTxt = () => (matLocked()
    ? 'Matemática va primero: es habilitante (solo rinde Química quien la aprueba). Haz su diagnóstico; mientras no llegues a nivel 3 (competente) en Matemática, tu plan diario le da más tiempo.'
    : 'Matemática va primero: es habilitante (solo rinde Química quien la aprueba) y todavía no llegas a nivel 3 (competente). Tu plan diario le da más tiempo a Matemática: cerca del 70 %, y a Química el 30 %.');
  let startQuiSim = () => {};

  W.RumboCurso({
    sid: 'qui', key: 'quic', temario: T,
    hintNames: ['Idea química', 'Planteamiento', 'Paso clave'],
    equiv: () => [],                                         // todo va por window.RUMBO_EQUIV
    open: {
      can: q => { const d = ED(); return !!(d && q && q.ans && d.can(q)); },
      html: (st, q) => ED().html(st, q),
      bind: (root, st, q, upd, redraw) => ED().bind(root, st, q, upd, redraw),
      ready: (st, q) => ED().ready(st, q),
      check: (q, st) => ED().check(q, st),
      yours: (st, q) => ED().yours(st, q),
      answer: q => ED().answer(q)
    },
    mix: [['concepto', 2], ['grafica', 2], ['pasos', 3]],
    mixText: 'al menos una conceptual de dos niveles, una de representación (diagrama de partículas, Lewis o configuración) y un problema de varios pasos',
    sims: () => [{ label: `Simulacro EPN de Química (${EX.preguntas} preguntas, ${EX.minutos} min)`, start: () => startQuiSim() }],
    simCard: () => ({ title: 'Simulacro EPN de Química', meta: `${EX.preguntas} preguntas · ${EX.minutos} min · ${EX.opciones} opciones`, text: 'Opción múltiple y sin calculadora, como en la EPN; cada problema da las masas atómicas. Lo que falles se reabre para repasarlo.', start: () => startQuiSim() }),
    materiaTop: () => {
      const on = API.tablaOn();
      return `${matFirst() ? `<div class="notice info">${matTxt()}</div>` : ''}
        <div class="card"><div class="qswitch"><b id="qtbl">Tabla periódica disponible en el examen</b><button class="btn small" id="quiTabla" role="switch" aria-checked="${on}" aria-labelledby="qtbl">${on ? 'Encendido' : 'Apagado'}</button></div>
        <p class="small muted" style="margin:8px 0 0">${on
          ? 'Encendido: en la práctica, las pruebas de cada subtema, los exámenes de unidad y los simulacros verás el botón «Tabla periódica» bajo cada enunciado. Los ejercicios no cambian. No aparece en el diagnóstico, en los tests para saltar ni en los subtemas que enseñan a usar la tabla (0.3, 2.1 y 2.3).'
          : 'Apagado: la guía de la EPN no dice que haya tabla periódica ni calculadora, así que entrenas sin ellas. Cada problema da las masas atómicas que necesita, y las tarjetas de memoria te ayudan a ubicar los elementos comunes y sus estados de oxidación. Enciéndelo si tu examen sí trae tabla.'}</p></div>`;
    },
    materiaBind: C => {
      const b = C.A.app().querySelector('#quiTabla'); if (!b) return;
      b.onclick = () => { const S = C.A.S; S.quic = S.quic || {}; S.quic.tabla = !API.tablaOn(); C.save(); C.EXT.materia('qui'); const nb = C.A.app().querySelector('#quiTabla'); if (nb) nb.focus(); };
    },
    footer: () => ` Temario: guía EPN ${T.version}. Ejercicios originales en el estilo de Chang y Goldsby, y de Hein, Willard y Arena.`,
    recAdjust: (rec, C) => {
      const t = rec.topic, p = C.placeP(t.id), why = ['Química vale 20 % en la EPN'];
      if (t.base) { const user = C.route().map(r => C.A.TOPIC[r.tid]).find(x => !x.base && C.prereqClosure(x.id).has(t.id)); why.push('es una base del Nivel 0 que el diagnóstico pidió' + (user ? '; la vas a usar en ' + user.title : '')); }
      else if (p === 'domina') why.push('en el diagnóstico lo dominaste: haz el test para saltarlo');
      else if (p === 'teoria') why.push('el diagnóstico sugiere empezar por la clase');
      else if (p === 'guiada') why.push('el diagnóstico sugiere ir directo a la práctica guiada');
      else if ((C.F().place[t.id] || {}).how === 'sinEvaluar') why.push('el diagnóstico no alcanzó a evaluarlo: si crees que lo dominas, haz el test para saltarlo');
      else why.push('es el siguiente subtema de tu ruta');
      if (matFirst()) { rec.score *= 0.5; why.push('Matemática va primero hasta que llegues a nivel 3 (competente): es habilitante, solo rinde Química quien la aprueba'); }
      rec.why = why.join('; ') + '.';
    },
    afterExam: (ex, C) => { if (ex.quiSim) C.F().lastQuiSim = ex.finished || C.now(); },
    text: {
      s1: 'Cada idea en tres niveles: lo que se ve, lo que pasa con las partículas y cómo se escribe.',
      s2: 'datos, qué piden, ecuación balanceada, masas molares, factores en cadena, resultado y verificación.',
      s3t: 'Preguntas conceptuales', s3: 'Sin cálculos, con diagramas de partículas. Respondes, eliges por qué y dices qué tan seguro estás.',
      abierta: 'escrita: fórmula, nombre, número con unidad, coeficientes o casillas de orbitales', idea: 'Lo que dice la química', conc: 'Preguntas conceptuales'
    },
    extend: C => {
      const { A, L, FS, EXT, UM, HI, MIS, NIV, F, nivelOf, tname, plural, save, now, freshSeed, placeP, PILL, route, CRIT, criPill, runSession, review, mathDone, done, exhausted, hasWhy } = C;
      const { TOPIC, Q, SUBJ, esc, icon, backLink, go, setView, inst, record, fmtDateTime, shuffle, sw, $ } = A;
      A0 = A;

      // =====================================================================================
      // Simulacro EPN de Química
      // =====================================================================================
      // Opción múltiple (EX.opciones), EX.preguntas preguntas en EX.minutos min, por unidad y dificultad del temario,
      // sin Nivel 0. En el modo examen de app.js no se pide la razón (why) y las figuras son 2D.
      // exhausted() genera instancias (capacity): si una plantilla lanza, se trata como no fresca en vez de romper.
      const freshOk = id => { try { return !exhausted(id); } catch (e) { return false; } };
      const simPool = () => FS.topics.filter(t => !t.base && !t.pending && t.qids.length).map(t => ({ u: (nivelOf(t.id) || {}).id, t: t.id, ids: t.qids.map(id => ({ id, d: Q[id].d })) }));
      function startQuiSim0() {
        const qids = PURO.planSim(T, simPool(), { rnd: Math.random, fresco: freshOk });
        const seeds = {}, order = {};
        const malas = [];
        qids.forEach(id => { try { const sd = freshSeed(id); order[id] = A.orderFor(inst(id, sd)); seeds[id] = sd; } catch (e) { malas.push(id); console.warn('Rumbo · Química: la plantilla ' + id + ' falló al generar una instancia; queda fuera del simulacro.', e); } });
        // Una plantilla que falla se cambia por otra del mismo subtema (si hay) para no perder la pregunta.
        malas.forEach(id => {
          const i = qids.indexOf(id); qids.splice(i, 1); delete order[id];
          const otra = shuffle(TOPIC[Q[id].topic].qids.filter(x => !qids.includes(x) && !malas.includes(x) && freshOk(x)))[0];
          if (otra) { try { const sd = freshSeed(otra); order[otra] = A.orderFor(inst(otra, sd)); seeds[otra] = sd; qids.splice(i, 0, otra); } catch (e) { /* sin reemplazo */ } }
        });
        if (!qids.length) { setView(`${backLink('#/materia/qui', 'Química')}<h1>Simulacro EPN de Química</h1><div class="card empty">Todavía no hay preguntas de Química listas para un simulacro.</div>`); return; }
        A.startExam({ kind: 'mini', quiSim: true, subj: 'qui', name: EX.nombre || 'Simulacro EPN · Química', sections: [{ subj: 'qui', qids, seeds, order, answers: {}, marked: {}, minutes: EX.minutos, weight: EX.puntajeTotal || 1000, requested: EX.preguntas, startedAt: null, endsAt: null, submitted: false }] });
      }
      startQuiSim = startQuiSim0;
      EXT.resultHead = ex => {
        if (!ex.quiSim) return '';
        const s = (ex.sections || []).filter(x => x.submitted), n = s.reduce((a, x) => a + x.qids.length, 0), ok = s.reduce((a, x) => a + (x.raw || 0), 0), tot = EX.puntajeTotal || 1000;
        if (!n) return '';
        return `<div class="card hero"><h3>Estimación orientativa: <span class="tnum">${Math.round(ok / n * tot)} de ${tot}</span></h3><p class="muted small">No es un puntaje oficial: es (aciertos / preguntas) × ${tot}. La EPN publica sus propios puntajes. Recuerda que solo rinde Química quien aprueba Matemática.</p></div>`;
      };

      // =====================================================================================
      // Diagnóstico A–D (qui-diag.js decide qué pedir; aquí se elige la pregunta y se muestra)
      // =====================================================================================
      const ctxD = () => {
        const tm = DG.temas(T);
        Object.keys(tm).forEach(id => { const t = TOPIC[id]; if (!t || t.pending || !t.qids.length) tm[id].pending = true; });
        return { temas: tm, hecho: id => !!TOPIC[id] && mathDone(TOPIC[id]), ahora: now };
      };
      const whyC = {};
      const whyOf = id => { if (whyC[id] == null) { try { whyC[id] = hasWhy(inst(id, 7919)); } catch (e) { whyC[id] = false; } } return whyC[id]; };
      const diagSize = () => `hasta ${DGC.itemsMaximos || 54}`;
      const startDiag = () => {
        const S = A.S;
        if (!DG) { setView(`${backLink('#/hoy', 'Hoy')}<h1>Diagnóstico de Química</h1><div class="card empty">Falta qui-diag.js en index.html.</div>`); return; }
        if (A.diagGoing() && S.diag.subj !== 'qui' && !confirm(`Tienes el diagnóstico de ${SUBJ[S.diag.subj].name} a medias. ¿Descartarlo y empezar el de Química?`)) return go('#/diagnostico');
        if (!S.diag || S.diag.subj !== 'qui' || !DG.valido(S.diag)) S.diag = DG.nuevo(T, ctxD());
        save(); go('#/diagnostico');
      };
      // Elige la pregunta del pedido pendiente (plantilla + semilla nueva) y la fija en dg.pend.
      // Una plantilla que falla al generar (error de contenido) no detiene el diagnóstico: se prueba otra del subtema.
      function asignarPregunta(dg, p) {
        const malas = [];
        for (let intento = 0; intento < 4; intento++) {
          const qid = PURO.elegir(Object.assign({}, p, { avoid: (p.avoid || []).concat(malas) }), { qids: TOPIC[p.t].qids.filter(id => !malas.includes(id)), kind: id => Q[id].kind, d: id => Q[id].d, why: whyOf, fresco: freshOk });
          if (!qid) return false;
          let seed = null, q = null;
          try { for (let i = 0; i < 8; i++) { const sd = freshSeed(qid), x = inst(qid, sd); if (!x) continue; seed = sd; q = x; if (!DG.usada(dg, x.key)) break; } }
          catch (e) { console.warn('Rumbo · Química: la plantilla ' + qid + ' falló al generar una instancia; el diagnóstico usa otra.', e); q = null; }
          if (!q) { malas.push(qid); continue; }
          DG.asignar(dg, { q: qid, seed, key: q.key, kind: q.kind, d: Q[qid].d, order: A.orderFor(q) });
          dg.pend.wOrder = hasWhy(q) ? shuffle(q.why.o.map((_, i) => i)) : null;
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
      const partName = (dg, id) => ((dg.partes || []).find(x => x.id === id) || {}).nombre || ('Parte ' + id);
      const diagnostico = () => {
        const dg = A.S.diag;
        if (!DG) { setView(`${backLink('#/hoy', 'Hoy')}<h1>Diagnóstico de Química</h1><div class="card empty">Falta qui-diag.js en index.html.</div>`); return; }
        if (!DG.valido(dg)) { A.S.diag = DG.nuevo(T, ctxD()); save(); return EXT.diagnostico(); }
        if (dg.intro) {
          const S = A.S, maxI = dg.cfg.maxI, mins = Math.round(dg.cfg.maxMs / 60000), sk = ctxD().hecho('qu01');
          setView(`${backLink('#/hoy', 'Hoy')}<h1>Diagnóstico de Química</h1><p class="sub">Unos ${mins} minutos como máximo, sin calculadora y sin ayuda. Puedes pausarlo y seguir otro día. No es una nota: sirve para armar tu ruta.</p>
            ${A.isUnlocked('qui') ? '' : `<div class="notice info lockline">${icon('lock')}<span>Al terminarlo se desbloquea Química: sus subtemas, la práctica, las tarjetas de memoria y los simulacros.</span></div>`}
            ${hayViejo(S) && !A.isUnlocked('qui') ? '<div class="notice">Química cambió por completo (temario EPN 2026-B). Tu diagnóstico anterior quedó como «versión anterior» y no cuenta: tienes que repetirlo.</div>' : ''}
            <div class="card"><h3>Cómo funciona</h3><ul>
              <li><b>Parte A · Matemática para química:</b> fracciones, porcentajes, regla de tres, despeje y notación científica.${sk ? ' <b>Se salta:</b> ya la aprobaste en Matemática o Física.' : ' Se salta si ya la aprobaste en Matemática o Física.'}</li>
              <li><b>Parte B · Química básica:</b> unidades, materia, partículas, configuración electrónica, tabla periódica y nomenclatura.</li>
              <li><b>Parte C · Conceptos y representaciones:</b> diagramas de partículas, estructuras de Lewis y ecuaciones.</li>
              <li><b>Parte D · Problemas tipo EPN</b> de cada unidad, sin calculadora: cada problema da las masas atómicas que necesitas.</li>
              <li><b>Tres niveles:</b> en muchas preguntas eliges la respuesta, después <b>por qué</b> (la razón) y al final <b>qué tan seguro estás</b> (1 a 5). Respuesta y razón correctas con seguridad: dominas. Correcta pero sin seguridad, o con la razón equivocada: conocimiento frágil. Incorrecta y sin seguridad: te falta conocerlo. <b>Incorrecta y muy seguro: una concepción errónea</b>, lo primero que vas a corregir.</li>
              <li><b>Se adapta:</b> empieza en dificultad media; si aciertas, sube; si fallas, baja y revisa el tema previo que ese subtema necesita. Cada subtema que se evalúa lleva al menos 3 preguntas. En total, como máximo ${maxI}. Siempre hay algunas preguntas de ideas (Parte C) para descubrir concepciones erróneas.</li>
              <li>Algunas respuestas se escriben (fórmula, nombre, número con unidad): si prefieres, toca «Prefiero ver opciones».</li>
              <li>Si no sabes, toca <b>No lo sé</b> en vez de adivinar. Para pausar, toca «Guardar y salir».</li>
              <li>Sin tabla periódica ni calculadora: el diagnóstico mide lo que sabes sin ayudas.${API.tablaOn() ? ' La tabla que activaste aparece en la práctica, no aquí.' : ' Si tu examen trae tabla, puedes activarla después en la página de Química para practicar con ella.'}</li></ul>
              <p class="small muted">Se inspira en instrumentos de investigación en enseñanza de la química: ACS California Chemistry Diagnostic Test, ACS Toledo Placement Exam (aritmética y álgebra, química básica y química avanzada), Chemical Concepts Inventory (CCI), Bonding Representations Inventory (BRI), los tests de dos niveles de Treagust con el índice de certeza (CRI) y el triángulo de Johnstone (lo macroscópico, lo submicroscópico y lo simbólico). Todas las preguntas son originales: ninguna está copiada de esas pruebas.</p>
              <div class="row"><button class="btn primary" id="go">Empezar</button></div></div>`);
          $('#go').onclick = () => { dg.intro = false; dg.started = now(); save(); EXT.diagnostico(); };
          return;
        }
        const ctx = ctxD();
        runSession({
          title: 'Diagnóstico de Química', back: '#/hoy', backLabel: 'Guardar y salir', immediate: false, conf: true, idk: true, open: true, record: false, recMode: 'diag',
          next: () => { const p = diagNext(dg, ctx); save(); return p ? { qid: p.q, seed: p.seed, order: p.order, wOrder: p.wOrder || null, tag: { parte: p.parte, por: p.por, sondeo: !!p.sondeo } } : null; },
          tagLine: it => `<span class="tag">${esc(partName(dg, it.tag.parte))}</span>${it.tag.por && TOPIC[it.tag.por] ? `<span class="tag">Revisa lo que necesita ${esc(TOPIC[it.tag.por].codigo)}</span>` : ''}${it.tag.sondeo ? '<span class="tag">Pregunta de ideas</span>' : ''}`,
          progress: () => { const pr = DG.progreso(dg, ctx); return [pr.k, pr.est, `${pr.texto} · ${Math.min(Math.round(dg.cfg.maxMs / 60000), Math.round((dg.active || 0) / 60000))} de ${Math.round(dg.cfg.maxMs / 60000)} min`]; },
          onAnswer: r => {
            const p = dg.pend; if (!p) return;
            Object.assign(p, { a: r.idk ? null : r.sel, wsel: r.wsel != null ? r.wsel : null, open: !!r.open, yours: r.yours || null });
            DG.registrar(dg, p, { ok: r.ok, ansOk: r.ansOk, whyOk: r.whyOk, conf: r.conf, cri: r.cri, mis: r.mis, idk: r.idk, ms: r.ms });
            save();
          },
          onDone: () => finishDiag(dg)
        });
      };
      function finishDiag(dg) {
        const ctx = ctxD(), f = F(), ts = now(), U = DG.ubicar(dg, ctx), its = dg.items.filter(x => x.done !== false);
        // Un diagnóstico nuevo reemplaza la ubicación anterior.
        f.place = {}; Object.entries(U.place).forEach(([t, v]) => { if (TOPIC[t]) f.place[t] = { p: v.p, pct: v.pct == null ? null : v.pct, ts, how: v.how, fragil: !!v.fragil }; });
        Object.assign(f.pre, PURO.preDesde(U.pre, ts));
        its.forEach(x => { if (!x.idk && Q[x.q]) record(x.q, x.ok, { mode: 'diag', help: false, seed: x.seed, ms: x.ms }); });
        // Horas: lo que falta de tu ruta (no cuenta lo ya aprobado, también por equivalencia).
        const hours = DG.horas(U.place, Object.assign({}, ctx, { hecho: t => !!TOPIC[t] && (TOPIC[t].pending || done(t)) }));
        const qids = [...new Set(its.map(x => x.q))], seeds = {}, order = {}, answers = {};
        its.forEach(x => { if (seeds[x.q] == null) { seeds[x.q] = x.seed; order[x.q] = x.order; if (typeof x.a === 'number') answers[x.q] = x.a; } });
        const nDom = Object.entries(U.place).filter(([t, v]) => v.p === 'domina' && TOPIC[t] && !TOPIC[t].base && !TOPIC[t].pending).length;
        const ex = {
          id: dg.id, kind: 'diag', fis: true, adaptive: true, qui: true, subj: 'qui', name: 'Diagnóstico de Química', started: dg.started, finished: ts,
          placement: Object.fromEntries(Object.entries(U.place).map(([t, v]) => [t, v.p])), place: U.place,
          items: its.map(x => ({ p: x.parte, t: x.t, q: x.q, seed: x.seed, d: x.d, kind: x.kind, por: x.por || null, sondeo: !!x.sondeo, a: x.a == null ? null : x.a, ok: x.ok, ansOk: x.ansOk, whyOk: x.whyOk, wsel: x.wsel == null ? null : x.wsel, wOrder: x.wOrder || null, conf: x.conf, cri: x.cri, mis: x.mis, idk: !!x.idk, open: !!x.open, yours: x.yours || null })),
          misc: U.misc, erroneas: U.erroneas, cri: U.cri, partes: U.partes, pre: U.pre, fin: U.fin, saltados: U.saltados, n0: U.n0, sinEvaluar: U.sinEvaluar || [],
          hours, minutes: U.minutos,
          sections: [{ subj: 'qui', qids, seeds, order, answers, marked: {}, minutes: null, weight: null, requested: qids.length, startedAt: dg.started, submittedAt: ts, submitted: true, raw: qids.filter(id => answers[id] != null && answers[id] === inst(id, seeds[id]).c).length }],
          summary: `${U.ok}/${U.n} · ${nDom} subtemas dominados · ≈ ${L.t(hours)} h de estudio`
        };
        A.S.exams.push(ex); A.S.diag = null; save();
        go('#/resultado/' + ex.id);
      }

      // =====================================================================================
      // Informe del diagnóstico (lenguaje simple)
      // =====================================================================================
      const HOW = {
        evaluado: '', probable: 'probable: lo dominas en un subtema que lo usa', sinEvaluar: 'sin evaluar: puedes hacer el test para saltarlo', bloqueado: 'sin preguntas: primero lo que necesita',
        derivado: 'según sus prerrequisitos', equivalente: 'aprobado en Matemática o Física'
      };
      const resultado = ex => {
        const first = A.S.exams.find(e => e.kind === 'diag' && e.subj === 'qui' && e.fis && e.finished) === ex;
        const P = ex.place || {}, its = ex.items || [], r = route(), nT = r.length ? TOPIC[r[0].tid] : null;
        const allFast = r.length > 0 && r.every(x => x.kind === 'rapida'), nBase = r.filter(x => x.kind === 'base').length;
        const criOf = x => x.cri || (x.ok ? 'fragil' : 'falta');
        const lvlPill = t => { const v = P[t]; if (!v) return '<span class="pill">No evaluado</span>'; if (v.how === 'equivalente') return '<span class="pill dom">Aprobado en otra materia</span>'; if (!PILL[v.p]) return '<span class="pill">Sin evaluar</span>'; return `<span class="pill ${PILL[v.p][0]}">${v.p === 'domina' ? (v.how === 'probable' ? 'Dominado (probable)' : 'Dominado') : v.p === 'guiada' ? 'Práctica guiada' : 'Desde la teoría'}</span>`; };
        const criCell = t => its.filter(x => x.t === t).map(x => { const c = criOf(x); return `<span title="${CRIT[c][1]}" class="pill ${CRIT[c][0]}" style="padding:2px 7px">${x.idk ? '?' : x.ok ? '✓' : '✗'}${x.conf || ''}</span>`; }).join(' ');
        const rows = NIV.map(nv => {
          const ts = nv.topics.filter(t => TOPIC[t] && !TOPIC[t].pending); if (!ts.length) return '';
          return `<tr><th colspan="4" style="text-align:left">${esc(nv.name)}</th></tr>` + ts.map(t => {
            const v = P[t] || {}, xs = its.filter(x => x.t === t && !x.sondeo), nS = its.filter(x => x.t === t && x.sondeo).length, how = v.how && HOW[v.how] ? HOW[v.how] + (v.how === 'bloqueado' && v.by && v.by.length ? ' (' + v.by.map(b => TOPIC[b] ? TOPIC[b].codigo : b).join(', ') + ')' : '') : '';
            return `<tr><td><a href="#/tema/${t}">${esc(tname(t))}</a></td><td class="tnum">${xs.length ? `${xs.filter(x => x.ok).length}/${xs.length}${how ? `<br><span class="small muted">${esc(how)}</span>` : ''}` : `<span class="small muted">${esc(how || 'sin evaluar')}</span>`}${nS ? `<br><span class="small muted">${plural(nS, 'pregunta', 'preguntas')} de ideas (no cuenta para el nivel)</span>` : ''}</td><td>${lvlPill(t)}${v.hiMis ? ' <span class="pill teo">idea errónea</span>' : ''}${v.fragil ? ' <span class="pill gui">frágil</span>' : ''}</td><td>${criCell(t)}</td></tr>`;
          }).join('');
        }).join('');
        const misAll = Object.entries(ex.misc || {}).filter(([k]) => MIS[k]).sort((a, b) => b[1].hi - a[1].hi || b[1].n - a[1].n);
        const conc = misAll.filter(([k]) => MIS[k].tipo === 'conceptual'), proc = misAll.filter(([k]) => MIS[k].tipo !== 'conceptual');
        const misCard = ([k, m]) => `<div class="misc"><b>${esc(MIS[k].t)}</b>${m.hi ? ' <span class="pill teo">con certeza alta · prioridad</span>' : ''}<br>${L.tex(MIS[k].exp)}<div style="margin-top:8px"><a class="btn small" href="#/idea/qui/${k}">Corregir esta idea</a></div></div>`;
        const c = ex.cri || {}, pts = Object.entries(ex.partes || {}).filter(([, v]) => v.n);
        const fin = ex.fin === 'tiempo' ? `Se acabó el tiempo del diagnóstico (${DGC.minutosMax || 60} min).` : ex.fin === 'items' ? `Llegaste al máximo de ${DGC.itemsMaximos || 54} preguntas.` : '';
        const sinEv = (ex.saltados || []).filter(t => TOPIC[t] && !TOPIC[t].pending);
        const sinEvP = Object.keys(P).filter(t => P[t].how === 'sinEvaluar' && TOPIC[t] && !TOPIC[t].pending);
        setView(`${backLink('#/simulacros', 'Simulacros')}<h1>Diagnóstico de Química</h1><p class="sub">${fmtDateTime(ex.finished)} · ${its.length} preguntas · ${ex.minutes || 0} min</p>
          ${first ? `<div class="card unlocked"><span class="lockicon">${icon('unlock')}</span><div><h3>Desbloqueaste Química</h3><p class="small muted">Ya puedes estudiar sus subtemas, practicar, usar las tarjetas de memoria y hacer simulacros.</p></div><a class="btn" href="#/materia/qui">Ir a Química</a></div>` : ''}
          <div class="card hero"><h3>${!nT ? 'Tu ruta de Química está completa' : allFast ? 'Dominas lo que se evaluó: confírmalo con los tests para saltar' : 'Empiezas en: ' + esc(tname(nT.id))}</h3>
            <p class="muted">${allFast ? 'Todos los subtemas salieron dominados. Para que queden aprobados, haz el test para saltar cada uno o exonera unidades completas desde la página de Química. ' : ''}Tu ruta tiene ${plural(r.length, 'subtema', 'subtemas')}${nBase ? `, ${nBase === 1 ? 'incluida 1 base' : `incluidas ${nBase} bases`} del Nivel 0` : ''}: unas <b>${L.t(ex.hours)} horas</b> de estudio. ${ex.n0 ? 'Varias respuestas mostraron que conviene empezar desde las bases: <b>tu ruta incluye todo el Nivel 0</b>. ' : ''}${matFirst() ? 'Como Matemática todavía no es competente (y es habilitante), tu plan diario le da más tiempo a Matemática. ' : ''}El número de aciertos no es una nota: las preguntas se adaptaron a ti.</p>
            <div class="row"><a class="btn light" href="#/materia/qui">Ver mi ruta</a><a class="btn ghost" href="#/hoy">Mi plan de hoy</a></div></div>
          ${fin || sinEv.length ? `<p class="small muted">${fin}${sinEv.length ? ` ${plural(sinEv.length, 'subtema quedó', 'subtemas quedaron')} sin evaluar (${sinEv.map(t => TOPIC[t].codigo).join(', ')}) y se ubicaron según lo que ellos necesitan.` : ''}</p>` : ''}
          ${sinEvP.length ? `<div class="notice info">${plural(sinEvP.length, 'subtema', 'subtemas')} sin evaluar (${sinEvP.map(t => TOPIC[t].codigo).join(', ')}): ${sinEvP.length === 1 ? 'lo usas' : 'los usas'} en subtemas que dominaste, pero no alcanzaron las 3 preguntas que hacen falta para decidir. ${sinEvP.length === 1 ? 'Sigue' : 'Siguen'} en tu ruta; si crees que ${sinEvP.length === 1 ? 'lo dominas, haz su test para saltarlo' : 'los dominas, haz el test para saltar cada uno'}.</div>` : ''}
          <div class="grid g3" style="margin-top:16px">
            <div class="card"><h3>Por partes</h3>${pts.length ? pts.map(([, v]) => `<p class="small" style="margin:4px 0">${esc(v.nombre)}: <b>${v.ok}/${v.n}</b></p>`).join('') : '<p class="small muted">Sin preguntas.</p>'}<p class="small muted">Las preguntas cambian de dificultad según tus respuestas.</p></div>
            <div class="card"><h3>Tu certeza</h3><p class="small" style="margin:4px 0">${criPill('domina')} ${c.domina || 0} · ${criPill('fragil')} ${c.fragil || 0}</p><p class="small" style="margin:4px 0">${criPill('falta')} ${c.falta || 0} · ${criPill('erronea')} ${c.erronea || 0}</p><p class="small muted">Respuesta y razón correctas con seguridad: dominas. Correcta sin seguridad o con la razón equivocada: frágil. Incorrecta sin seguridad: falta conocimiento. Incorrecta con seguridad: concepción errónea (va primero).</p></div>
            <div class="card"><h3>Cómo se ubica cada subtema</h3><p class="small muted">Menos de ${UM.teoria} %: empiezas por la teoría (y se revisa lo que necesita). ${UM.teoria}–${UM.dominio - 1} %: práctica guiada y refuerzo de errores. ${UM.dominio} % o más, con seguridad y sin ideas erróneas dichas con seguridad: dominado (lo saltas con su test). Si aciertas pero dudas (conocimiento frágil), práctica guiada. Cada subtema necesita al menos 3 preguntas para decidir.</p></div></div>
          <h2>Concepciones erróneas detectadas</h2><div class="card">${conc.length ? conc.map(misCard).join('') : '<p class="small muted" style="margin:0">No apareció ninguna de las ideas erróneas que busca el diagnóstico. ¡Bien! Igual las verás en las preguntas conceptuales de cada subtema.</p>'}</div>
          ${proc.length ? `<h2>Errores de procedimiento</h2><div class="card">${proc.map(misCard).join('')}</div>` : ''}
          <h2>Nivel por subtema</h2><div class="card"><div class="tw"><table class="report"><tr><th>Subtema</th><th>Aciertos</th><th>Ubicación</th><th>Respuestas (✓/✗ y certeza)</th></tr>${rows}</table></div></div>
          <h2>Tu plan</h2><div class="card"><ol class="small">${r.slice(0, 10).map(x => `<li><a href="#/tema/${x.tid}">${esc(tname(x.tid))}</a> · ${x.kind === 'base' ? 'base del Nivel 0' : x.kind === 'rapida' ? 'hacer el test para saltarlo' : placeP(x.tid) === 'guiada' ? 'desde la práctica guiada' : !placeP(x.tid) && (P[x.tid] || {}).how === 'sinEvaluar' ? 'sin evaluar: puedes hacer el test para saltarlo' : 'desde la clase'}</li>`).join('')}${r.length > 10 ? `<li class="more">y ${r.length - 10} más</li>` : ''}</ol>
            <p class="small muted">Al terminar cada unidad harás un examen de la unidad con preguntas nuevas, como un segundo diagnóstico. Se compara con este y se calcula tu <b>ganancia normalizada</b> g = (después − antes) / (100 − antes): la parte de lo que te faltaba que ya aprendiste (0,3 a 0,7 es una ganancia media; más de 0,7, alta). Cada dos semanas, o al terminar una unidad, un simulacro EPN de Química (${EX.preguntas} preguntas, ${EX.minutos} min).</p></div>
          <details class="card"><summary><h3 style="display:inline">Revisión de respuestas</h3></summary>${review(its.filter(x => Q[x.q]).map(x => ({ qid: x.q, seed: x.seed, t: x.t, ok: x.ok, ansOk: x.ansOk, whyOk: x.whyOk, wsel: x.wsel, wOrder: x.wOrder, conf: x.conf || 1, cri: criOf(x), idk: !!x.idk, sel: x.a, open: !!x.open, yours: x.yours, val: '', unit: '', mis: x.mis })))}</details>`);
      };

      // ---------- Datos guardados de versiones anteriores ----------
      const migrate = S => { PURO.migrar(S, DG ? DG.valido : null); };

      // Hoy: si solo hay un diagnóstico de la Química anterior, se pide repetirlo.
      const hoyOrig = EXT.hoyCards;
      EXT.hoyCards = canPrimary => {
        const S = A.S;
        if (!A.isUnlocked('qui') && hayViejo(S) && !A.diagGoing('qui')) return [`<div class="card mission"><h3>Repite el diagnóstico de Química</h3><p class="meta">${sw(FS)}Química · Temario EPN 2026-B</p><p class="muted small">Química cambió por completo: tu diagnóstico anterior quedó como «versión anterior» y no abre la materia nueva. El nuevo dura unos ${DGC.minutosMax || 60} minutos y se puede pausar.</p><a class="btn ${canPrimary ? 'primary' : ''}" href="#/materia/qui">Ir al diagnóstico</a></div>`];
        return hoyOrig ? hoyOrig(canPrimary) : [];
      };

      return { diagSize, startDiag, diagnostico, resultado, migrate, test: { ctxD, diagNext, asignarPregunta, finishDiag, startQuiSim: startQuiSim0, simPool, matFirst, whyOf } };
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
