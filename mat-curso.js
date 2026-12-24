/* Rumbo · Curso de Matemática para la EPN y la PAA (USFQ).
 * Usa el motor compartido (curso.js) y le agrega lo propio de Matemática:
 *  - el diagnóstico por niveles (bases, aritmética, álgebra elemental, álgebra intermedia y funciones, geometría,
 *    trigonometría y geometría analítica): empieza en álgebra elemental, sube o baja según tus respuestas,
 *    infiere con el mapa de prerrequisitos y mide la certeza (1 a 5) de cada respuesta;
 *  - la respuesta "como en papel" con el editor de mat-motor.js (fracción apilada, radical, π, conjuntos, intervalos);
 *  - la ruta según tu objetivo (EPN, USFQ o ambos) y los simulacros EPN (30 preguntas, 90 min, 4 opciones)
 *    y PAA (55 preguntas en 60 min: 45 con 4 opciones y 10 en cuadrícula de 4 columnas).
 * El diagnóstico se inspira en la forma de trabajar de evaluaciones de ubicación (ALEKS, ACCUPLACER, MDTP) y en el
 * índice de certeza (CRI). Esas pruebas están protegidas: aquí no se copia ninguna pregunta; todas son originales.
 * Requiere, antes en index.html: katex.min.js, fis-motor.js, temario-mat.js, mat-motor.js, data-mat.js, repaso.js y curso.js. Y después: app.js.
 */
(function () {
  'use strict';
  if (!window.RumboCurso) { console.error('Rumbo: mat-curso.js necesita curso.js antes en index.html.'); return; }
  const T = window.RUMBO_TEMARIO_MAT, M = window.RMAT;
  if (!T || !M) { console.error('Rumbo: mat-curso.js necesita temario-mat.js y mat-motor.js antes en index.html.'); return; }
  if (T.repaso && !window.RumboRepaso) console.error('Rumbo: mat-curso.js necesita repaso.js antes de curso.js en index.html (sin él, Matemática usa los repasos de la versión 1, que terminan).');
  const DGC = T.diagnostico, EXN = T.examenes.EPN, EXP = T.examenes.PAA;
  let A0 = null;
  // Objetivo del estudiante: EPN, USFQ (PAA) o ambos (por defecto).
  const goal = () => (A0 && A0.goal ? A0.goal() : T.objetivoPorDefecto || 'AMBOS');
  const GTAG = { EPN: 'EPN', USFQ: 'PAA' };
  const GNAME = { EPN: 'EPN', USFQ: 'USFQ (PAA)', AMBOS: 'EPN y USFQ' };
  const inGoal = t => goal() === 'AMBOS' || t.base || t.nivel === 'n2' || (t.tags || []).includes(GTAG[goal()]);
  const tagTxt = t => (t.base ? 'Nivel 0 · EPN y PAA' : t.notaEtiqueta || (t.etiqueta === 'AMBOS' ? 'EPN y PAA' : t.etiqueta));
  // Etiqueta efectiva de una plantilla: la suya o la del subtema (las versiones PAA ocultas apuntan a su plantilla con "of").
  function tagOf(qid) {
    const A = A0, q = A.Q[qid]; if (!q) return 'AMBOS';
    const base = q.of || qid, t = A.TOPIC[q.topic], i = +String(base).split('-').pop() - 1, p = t.preguntas[i];
    return (p && p.tag) || t.etiqueta || 'AMBOS';
  }
  // Tipos de respuesta que el editor sabe leer.
  const OPENT = ['num', 'deg', 'pair', 'triple', 'set', 'int'];
  const HELP = {
    num: 'Escribe el número como en el papel: entero, decimal con coma, o usa los botones para fracción apilada, radical o π.',
    deg: 'Escribe la medida en grados.',
    pair: 'Escribe cada valor en su casillero.', triple: 'Escribe cada valor en su casillero.',
    set: 'Escribe cada solución en su casillero. Si hay más de una, toca «+ otra solución»; si no tiene solución, márcalo.',
    int: 'Arma el intervalo: escribe los extremos, toca los corchetes para abrirlos o cerrarlos y usa ∞ si no hay límite.'
  };
  const PQ = EXP.secciones.reduce((a, s) => a + s.preguntas, 0), PM = EXP.secciones.reduce((a, s) => a + s.minutos, 0), PG = ((EXP.cuadricula && EXP.cuadricula.porSeccion) || 0) * EXP.secciones.length;
  let simEPN = () => {}, simPAA = () => {};
  const nextSim = C => { const g = goal(); return g === 'EPN' ? 'epn' : g === 'USFQ' ? 'paa' : (C.F().lastKind === 'epn' ? 'paa' : 'epn'); };
  const SIMDEF = {
    epn: { label: `Simulacro EPN de Matemática (${EXN.preguntas} preguntas, ${EXN.minutos} min)`, title: 'Simulacro EPN de Matemática', meta: `${EXN.preguntas} preguntas · ${EXN.minutos} min · ${EXN.opciones} opciones`, text: 'Sin calculadora, como en la EPN. Lo que falles vuelve a tus repasos.' },
    paa: { label: `Simulacro PAA de Matemática (${PQ} preguntas, ${PM} min)`, title: 'Simulacro PAA de Matemática', meta: `${PQ} preguntas · ${PM} min · ${EXP.opciones} opciones`, text: `${PG} respuestas van en una cuadrícula. Sin calculadora. Lo que falles vuelve a tus repasos.` }
  };

  window.RumboCurso({
    sid: 'mat', key: 'matc', temario: T,
    hintNames: ['Idea', 'Planteamiento', 'Paso clave'],
    // mt15 ↔ f02 y mt62 ↔ f05: aprobar uno aprueba el otro (z.js arma t.equiv desde el temario).
    equiv: t => t.equiv || [],
    open: {
      can: q => !!(q.ans && OPENT.includes(q.ans.t)),
      html: (st, q) => {
        let h = M.editor(q.ans, st.ed);
        if (st.checked) h = h.replace(/<input /g, '<input disabled ').replace(/<button type="button"/g, '<button type="button" disabled');
        return `<div class="mopen">${st.checked ? '' : `<p class="small muted mhelp">${HELP[q.ans.t] || ''}${q.ans.forma ? ' <b>Se pide la forma ' + (q.ans.forma === 'fraccion' ? 'de fracción' : q.ans.forma === 'racionalizada' ? 'simplificada (radical simplificado)' : 'simplificada') + '.</b>' : ''}</p>`}${h}</div>`;
      },
      bind: (root, st, q, upd, redraw) => M.bindEditor(root, q.ans, st.ed, (s, id) => {
        redraw();
        const el = id ? root.querySelector(`[data-box="${id}"] input`) : null; if (el) el.focus();
      }, () => upd()),
      ready: (st, q) => M.ready(q.ans, st.ed),
      check: (q, st) => { const r = M.check(q.ans, st.ed, q); return { ok: r.ok, msg: r.msg || '', mis: r.mis || null }; },
      yours: (st, q) => '$' + M.userTex(q.ans, st.ed) + '$',
      answer: q => window.RFIS.tex('$' + M.ansTex(q.ans) + '$')
    },
    // Mezcla mínima de cada test: comprensión, procedimiento y aplicación (problema de varios pasos).
    // Escalera de refuerzo (mat-escalera.js): reemplaza la microlección vieja y pone su aviso en la corrección.
    micro: (res, prev) => (window.RESC && window.RESC.activa && window.RESC.activa('mat') ? null : !res.ok && prev && !prev.ok && prev.qid === res.qid && window.__rumbo && window.__rumbo.Q[res.qid].micro || null),
    fbExtra: (r, q, scfg) => (window.RESC && window.RESC.fb ? window.RESC.fb(r, q, scfg) : ''),
    mix: [['concepto', 2], ['problema', 2], ['pasos', 3]],
    mixText: 'al menos una de comprensión, una de procedimiento y una de aplicación con varios pasos',
    // Tu ruta: primero los subtemas de tu objetivo (y lo que ellos necesitan), siempre respetando los prerrequisitos.
    order: (list, C) => {
      const g = goal(), rank = {}, ORD = C.ORD;
      const r0 = t => (t.base || t.nivel === 'n2' ? 0 : g === 'AMBOS' ? (t.etiqueta === 'AMBOS' ? 0 : 1) : inGoal(t) ? 0 : 2);
      C.FS.topics.forEach(t => { rank[t.id] = r0(t); });
      // Un prerrequisito hereda la prioridad de los subtemas que lo necesitan.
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
    recAdjust: (rec, C) => {
      const t = rec.topic, p = C.placeP(t.id), why = ['Matemática es la prioridad: es habilitante en la EPN y la mitad de la PAA'];
      if (t.base) { const user = C.route().map(r => C.A.TOPIC[r.tid]).find(x => !x.base && C.prereqClosure(x.id).has(t.id)); why.push('es una base del Nivel 0 que el diagnóstico pidió' + (user ? '; la vas a usar en ' + user.title : '')); }
      else if (p === 'domina') why.push('el diagnóstico indica que probablemente ya lo dominas: haz el test para saltarlo');
      else if (p === 'teoria') why.push('el diagnóstico sugiere empezar por la clase');
      else if (p === 'guiada') why.push('el diagnóstico sugiere ir directo a la práctica guiada');
      else why.push('es el siguiente subtema de tu ruta');
      if (goal() !== 'AMBOS') why.push('entra en tu objetivo: ' + GNAME[goal()]);
      rec.why = why.join('; ') + '.';
    },
    sims: () => (goal() === 'USFQ' ? ['paa', 'epn'] : ['epn', 'paa']).map(k => ({ label: SIMDEF[k].label, start: k === 'epn' ? () => simEPN() : () => simPAA() })),
    simCard: C => { const k = nextSim(C), d = SIMDEF[k]; return { title: d.title, meta: d.meta, text: d.text, start: k === 'epn' ? () => simEPN() : () => simPAA() }; },
    materiaTop: () => `<div class="card goalcard"><div class="row" role="group" aria-labelledby="mgl" style="gap:8px"><b id="mgl">Tu objetivo:</b>${[['EPN', 'EPN'], ['USFQ', 'USFQ (PAA)'], ['AMBOS', 'Ambos']].map(([v, l]) => `<button class="btn small ${goal() === v ? 'primary' : ''}" data-mgoal="${v}" aria-pressed="${goal() === v}">${l}</button>`).join('')}</div>
      <p class="small muted" style="margin:8px 0 0">${goal() === 'EPN' ? 'Tu ruta tiene los subtemas del examen de la EPN y los que ellos necesitan. Los de solo PAA quedan fuera (puedes abrirlos igual).' : goal() === 'USFQ' ? 'Tu ruta tiene los subtemas de la PAA de la USFQ y los que ellos necesitan. Los de solo EPN quedan fuera (puedes abrirlos igual).' : 'Tu ruta tiene todo el temario: primero lo que entra en los dos exámenes, después lo propio de cada uno.'}
      EPN: ${EXN.preguntas} preguntas en ${EXN.minutos} min, ${EXN.opciones} opciones, sobre ${EXN.puntajeTotal} puntos. PAA: ${PQ} preguntas en ${PM} min, ${EXP.opciones} opciones y ${PG} respuestas en cuadrícula. Todo sin calculadora.</p></div>`,
    materiaBind: C => C.A.app().querySelectorAll('[data-mgoal]').forEach(b => b.onclick = () => { C.A.S.profile.goal = b.dataset.mgoal; C.save(); C.EXT.materia('mat'); }),
    footer: () => ` Temario: ${T.version}. Ejercicios originales en el estilo de Stewart, Moise y Downs, y Lehmann.`,
    rowTag: t => ` <span class="etq${inGoal(t) ? '' : ' off'}">${tagTxt(t)}${inGoal(t) ? '' : ' · fuera de tu objetivo'}</span>`,
    temaMeta: t => ` · ${tagTxt(t)}`,
    text: {
      s1: 'La idea en la pizarra: definiciones, propiedades, cuándo usarlas y cuándo no.',
      s2: 'qué piden, estrategia, desarrollo paso a paso con la operación anotada, resultado y comprobación.',
      s3t: 'Preguntas de comprensión', s3: '¿Qué paso está mal? ¿Qué propiedad se usó? Indicas qué tan seguro estás.',
      abierta: 'escrita como en el papel (fracción apilada, radical, conjunto o intervalo)', idea: 'Lo correcto', conc: 'Preguntas de comprensión'
    },
    afterExam: (ex, C) => { if (ex.matSim) C.F().lastKind = ex.matSim; },
    extend: C => {
      const { A, L, FS, EXT, UM, HI, MIS, NIV, F, nivelOf, tname, plural, save, now, freshSeed, placeP, PILL, prereqClosure, route, pickQ, CRI, CRIT, criPill, runSession, review, exhausted, done } = C;
      const { TOPIC, Q, SUBJ, esc, icon, backLink, go, setView, inst, record, fmtDateTime, shuffle, $ } = A;
      A0 = A;

      // =====================================================================================
      // Simulacros
      // =====================================================================================
      const seedsOf = (qids, want) => {
        const seeds = {}, order = {};
        qids.forEach(id => { seeds[id] = want && want[id] != null ? want[id] : freshSeed(id); order[id] = A.orderFor(inst(id, seeds[id])); });
        return { seeds, order };
      };
      const section = (qids, minutes, weight, want) => Object.assign({ subj: 'mat', qids, answers: {}, marked: {}, minutes, weight, requested: qids.length, startedAt: null, endsAt: null, submitted: false }, seedsOf(qids, want));
      const pickFrom = (ids, d, avoid) => {
        let pool = ids.filter(id => !avoid.has(Q[id].of || id));
        const fr = pool.filter(id => !exhausted(id)); if (fr.length) pool = fr;
        for (const dd of [d, d - 1, d + 1, d - 2, d + 2]) { const x = pool.filter(id => Q[id].d === dd); if (x.length) return shuffle(x)[0]; }
        return pool.length ? shuffle(pool)[0] : null;
      };
      // EPN: subtemas del temario EPN (sin el Nivel 0); dentro de un subtema, solo plantillas que no sean "solo PAA".
      const epnPool = () => FS.topics.filter(t => !t.base && !t.pending).map(t => ({ t, ids: t.qids.filter(id => tagOf(id) !== 'PAA') })).filter(x => x.ids.length);
      function startEPNm() {
        const pool = shuffle(epnPool()), used = new Set(), out = [], DS = [2, 2, 3, 1, 2, 3];
        let k = 0, guard = 0;
        while (out.length < EXN.preguntas && guard++ < 400) {
          const x = pool[k % pool.length], id = pickFrom(x.ids, DS[out.length % DS.length], used); k++;
          if (id) { used.add(id); out.push(id); }
        }
        const qids = shuffle(out);   // en la EPN el orden de las preguntas es al azar
        A.startExam({ kind: 'mini', matSim: 'epn', epnMat: true, subj: 'mat', name: EXN.nombre, sections: [section(qids, EXN.minutos, EXN.puntajeTotal)] });
      }
      // PAA: versiones ocultas de opción múltiple (id + "p") y de cuadrícula (id + "g"). Primero 45 de opción múltiple y
      // al final 10 de cuadrícula, como en la prueba de práctica del College Board; dentro de cada grupo, de fácil a difícil.
      const paaPool = suf => FS.topics.filter(t => !t.base && !t.pending).map(t => ({ t, ids: t.preguntas.filter(p => p.hidden && p.id.endsWith(suf) && Q[p.id]).map(p => p.id) })).filter(x => x.ids.length);
      function seccionesPAA() {
        const used = new Set(), want = {}, nG = (EXP.cuadricula && EXP.cuadricula.porSeccion) || 5;
        const P = shuffle(paaPool('p')), G = shuffle(paaPool('g'));
        let kp = 0, kg = 0;
        return EXP.secciones.map(sx => {
          const mc = [], gr = [];
          let guard = 0;
          while (gr.length < nG && guard++ < 300) {
            const x = G[kg++ % G.length], id = pickFrom(x.ids, 1 + (gr.length % 3), used);
            if (!id) continue;
            // Solo instancias que caben en la cuadrícula (positivas y de hasta 4 caracteres).
            let sd = null; for (let i = 0; i < 8 && sd == null; i++) { const s = freshSeed(id); if (inst(id, s).grid) sd = s; }
            if (sd == null) continue;
            used.add(Q[id].of || id); gr.push(id); want[id] = sd;
          }
          guard = 0;
          while (mc.length < sx.preguntas - gr.length && guard++ < 400) {
            const x = P[kp++ % P.length], id = pickFrom(x.ids, [1, 2, 2, 3][mc.length % 4], used);
            if (id) { used.add(Q[id].of || id); mc.push(id); }
          }
          const byD = (a, b) => Q[a].d - Q[b].d;
          return section(mc.sort(byD).concat(gr.sort(byD)), sx.minutos, null, want);
        });
      }
      function startPAA() { A.startExam({ kind: 'paa', paa: true, matSim: 'paa', subj: 'mat', name: EXP.nombre, sections: seccionesPAA() }); }
      EXT.paaMatematica = () => seccionesPAA()[0];
      simEPN = startEPNm; simPAA = startPAA;
      EXT.startPAA = startPAA;
      // Encabezado del resultado de un simulacro de Matemática (estimación orientativa).
      EXT.resultHead = ex => {
        if (!ex.matSim) return '';
        const done_ = (ex.sections || []).filter(s => s.submitted), n = done_.reduce((a, s) => a + s.qids.length, 0), ok = done_.reduce((a, s) => a + (s.raw || 0), 0);
        if (!n) return '';
        if (ex.matSim === 'epn') return `<div class="card hero"><h3>Estimación orientativa: <span class="tnum">${Math.round(ok / n * EXN.puntajeTotal)} de ${EXN.puntajeTotal}</span></h3><p class="muted small">No es un puntaje oficial: es (aciertos / preguntas) × ${EXN.puntajeTotal}. La EPN publica sus propios puntajes y define el mínimo habilitante por carrera.</p></div>`;
        return `<div class="card hero"><h3>${ok} de ${n} correctas</h3><p class="muted small">${done_.map((s, i) => `Sección ${i + 1}: ${s.raw} de ${s.qids.length}`).join(' · ')}. Estimación orientativa, no oficial: Rumbo no convierte tus aciertos a la escala de la PAA porque no hay un modelo de equivalencia validado.</p></div>`;
      };

      // =====================================================================================
      // Diagnóstico por niveles
      // =====================================================================================
      // Niveles: B bases → A aritmética → E álgebra elemental → I álgebra intermedia y funciones → G geometría → T
      // trigonometría y analítica. Empieza en E. Cada subtema evaluado lleva 3 preguntas (una de comprensión y dos de
      // procedimiento, casi siempre con respuesta escrita), con dificultad que sube si aciertas y baja si fallas.
      // Reglas de inferencia (como en un espacio de conocimiento):
      //  - si dominas un subtema avanzado, sus prerrequisitos quedan como probables y se confirman con 1 pregunta por nivel;
      //    si la confirmación falla, ese subtema se evalúa completo;
      //  - si fallas un subtema, no se evalúan los que dependen de él;
      //  - en los niveles superiores, si los dos primeros subtemas salen dominados, el tercero se confirma con 1 pregunta.
      const LV = DGC.niveles, LID = LV.map(l => l.id), START = DGC.nivelInicial || 'E';
      const MAXI = DGC.itemsMaximos || 35, PER = DGC.itemsPorSubtema || 3, MAXMS = (DGC.minutosMax || 75) * 60000;
      const lvOf = tid => LV.find(l => l.temas.includes(tid)) || null;
      const ansC = {};
      const hasAns = id => (ansC[id] != null ? ansC[id] : (ansC[id] = [1, 2, 3].some(k => { try { const q = inst(id, k * 7919); return !!(q.ans && OPENT.includes(q.ans.t)); } catch (e) { return false; } })));
      const diagSize = () => `entre 15 y ${MAXI}`;
      function newDiag() {
        const dg = { id: 'dg' + now(), subj: 'mat', mode: 'fis', v: 2, intro: true, started: now(), active: 0, items: [], tests: {}, cur: null, batch: [], dir: 'start', level: null, lvl: {}, confd: {}, path: [], skipped: [] };
        startLevel(dg, START);
        return dg;
      }
      const startDiag = () => {
        const S = A.S;
        if (A.diagGoing() && S.diag.subj !== 'mat' && !confirm(`Tienes el diagnóstico de ${SUBJ[S.diag.subj].name} a medias. ¿Descartarlo y empezar el de Matemática?`)) return go('#/diagnostico');
        if (!S.diag || S.diag.subj !== 'mat' || S.diag.mode !== 'fis' || S.diag.v !== 2) S.diag = newDiag();
        save(); go('#/diagnostico');
      };
      const itemsOf = (dg, t) => dg.items.filter(x => x.t === t && x.done);
      function statOf(dg, t) {
        const xs = itemsOf(dg, t), ok = xs.filter(x => x.ok).length;
        return { n: xs.length, ok, pct: xs.length ? Math.round(ok / xs.length * 100) : null, hi: xs.some(x => !x.ok && x.a != null && x.conf >= HI) };
      }
      const placeOf = s => (s.pct < UM.teoria ? 'teoria' : s.pct < UM.dominio || s.hi ? 'guiada' : 'domina');
      const testDone = (dg, t) => dg.tests[t] && itemsOf(dg, t).length >= dg.tests[t].need && t !== dg.cur;
      const failedSet = dg => new Set(Object.keys(dg.tests).filter(t => testDone(dg, t) && dg.tests[t].kind === 'full' && placeOf(statOf(dg, t)) === 'teoria'));
      const domSet = dg => new Set(Object.keys(dg.tests).filter(t => testDone(dg, t) && (dg.tests[t].kind === 'conf' ? statOf(dg, t).ok === statOf(dg, t).n : placeOf(statOf(dg, t)) === 'domina')));
      // Prerrequisitos fallados que bloquean un subtema. No bloquea un fallo "cubierto": si dominaste un subtema
      // intermedio que ya lo usa, esa evidencia pesa más.
      function blockers(t, fl, dm) {
        const cl = prereqClosure(t), cover = new Set();
        [...cl].filter(m => dm.has(m)).forEach(m => prereqClosure(m).forEach(x => cover.add(x)));
        return [...cl].filter(p => fl.has(p) && !cover.has(p));
      }
      const blockedBy = (dg, t) => blockers(t, failedSet(dg), domSet(dg));
      function startLevel(dg, L) {
        dg.level = L; dg.path.push(L);
        LV.find(l => l.id === L).prueba.forEach(t => { if (!dg.tests[t] && TOPIC[t] && !TOPIC[t].pending) dg.batch.push({ t, kind: 'full', lv: L }); });
      }
      function levelStat(dg, L) {
        const lv = LV.find(l => l.id === L), xs = dg.items.filter(x => x.done && lv.temas.includes(x.t));
        if (!xs.length) return null;
        const pct = Math.round(xs.filter(x => x.ok).length / xs.length * 100);
        return { pct, n: xs.length, pass: pct >= UM.teoria };
      }
      // Termina un nivel y decide el siguiente: desde E, si apruebas subes (I, G, T); si no, bajas (A, B) hasta
      // encontrar tu base y luego se prueban los niveles superiores que no dependan de lo que fallaste.
      function advance(dg) {
        const L = dg.level, si = LID.indexOf(START);
        if (L) dg.lvl[L] = levelStat(dg, L) || dg.lvl[L] || null;
        const li = LID.indexOf(L), st = dg.lvl[L];
        let next;
        if (dg.dir === 'start') { if (st && st.pass) { dg.dir = 'up'; next = li + 1; } else { dg.dir = 'down'; next = li - 1; } }
        else if (dg.dir === 'down') { if ((st && st.pass) || li <= 0) { dg.dir = 'up'; next = si + 1; } else next = li - 1; }
        else next = li + 1;
        while (next >= 0 && next < LV.length) {
          const lv = LV[next];
          if (!dg.path.includes(lv.id) && lv.prueba.some(t => TOPIC[t] && !dg.tests[t] && !blockedBy(dg, t).length)) { startLevel(dg, lv.id); return true; }
          if (dg.dir === 'down') { if (next === 0) { dg.dir = 'up'; next = si + 1; } else next--; } else next++;
        }
        dg.level = null;
        return false;
      }
      // Al dominar un subtema: sus prerrequisitos de niveles inferiores pasan a "probables" y se confirma uno (1 pregunta).
      function queueConf(dg, t) {
        const li = LID.indexOf((lvOf(t) || {}).id);
        if (li < 0) return;
        const cl = prereqClosure(t);
        for (let j = li - 1; j >= 0; j--) {
          const L = LV[j];
          if (dg.confd[L.id] || dg.path.includes(L.id)) continue;
          const cand = [...cl].filter(p => L.temas.includes(p) && !dg.tests[p] && TOPIC[p] && !TOPIC[p].pending);
          if (!cand.length) continue;
          const pk = cand.find(p => L.prueba.includes(p)) || cand[cand.length - 1];
          dg.confd[L.id] = pk;
          dg.batch.unshift({ t: pk, kind: 'conf', lv: L.id });
          return;
        }
      }
      function afterTopic(dg, t) {
        const tst = dg.tests[t], s = statOf(dg, t), p = tst.kind === 'conf' ? (s.ok === s.n ? 'domina' : 'teoria') : placeOf(s);
        if (p === 'domina') queueConf(dg, t);
        // Ahorro en niveles superiores: dos subtemas dominados → el tercero del nivel se confirma con 1 pregunta.
        const L = tst.lv;
        if (dg.dir === 'up' && L === dg.level && L !== START) {
          const fulls = Object.keys(dg.tests).filter(x => dg.tests[x].lv === L && dg.tests[x].kind === 'full' && testDone(dg, x));
          if (fulls.length >= 2 && fulls.every(x => placeOf(statOf(dg, x)) === 'domina')) dg.batch = dg.batch.map(b => (b.lv === L && b.kind === 'full' ? Object.assign({}, b, { kind: 'conf' }) : b));
        }
      }
      // Elige la pregunta: en una evaluación completa, la 1.ª y la 3.ª son de procedimiento con respuesta escrita
      // y la 2.ª es de comprensión (opción múltiple, para detectar ideas erróneas). Dificultad adaptativa.
      function pickDiag(tid, o) {
        const all = TOPIC[tid].qids.filter(id => !o.avoid.includes(id));
        let pool = all.filter(id => o.kinds.includes(Q[id].kind));
        if (!pool.length) pool = all.length ? all : TOPIC[tid].qids.slice();
        if (o.ans) { const k = pool.filter(hasAns); if (k.length) pool = k; }
        const fr = pool.filter(id => !exhausted(id)); if (fr.length) pool = fr;
        for (const dd of [o.d, o.d - 1, o.d + 1, o.d - 2, o.d + 2]) { const x = pool.filter(id => Q[id].d === dd); if (x.length) return shuffle(x)[0]; }
        return pool.length ? shuffle(pool)[0] : null;
      }
      function makeItem(dg, t) {
        const xs = dg.items.filter(x => x.t === t), k = xs.length, tst = dg.tests[t];
        const d = k ? (xs[k - 1].ok ? Math.min(3, xs[k - 1].d + 1) : Math.max(1, xs[k - 1].d - 1)) : 2;
        const comp = tst.kind === 'full' && k === 1;
        const qid = pickDiag(t, { kinds: comp ? ['concepto', 'grafica'] : ['problema', 'pasos'], d, avoid: xs.map(x => x.q), ans: !comp });
        if (!qid) return null;
        const seed = freshSeed(qid), q = inst(qid, seed);
        const it = { t, q: qid, seed, d: Q[qid].d, kind: tst.kind, lv: tst.lv, order: A.orderFor(q), a: null, conf: null, ok: false, done: false };
        dg.items.push(it); save(); return it;
      }
      function diagNext(dg) {
        const last = dg.items[dg.items.length - 1];
        if (last && !last.done) return last;
        for (let guard = 0; guard < 300; guard++) {
          const nd = dg.items.filter(x => x.done).length;
          if (nd >= MAXI || (dg.active || 0) >= MAXMS) { dg.batch.forEach(b => { if (!dg.skipped.includes(b.t)) dg.skipped.push(b.t); }); dg.batch = []; return null; }
          if (dg.cur) {
            const t = dg.cur, tst = dg.tests[t], xs = itemsOf(dg, t);
            if (tst.kind === 'conf' && xs.length === 1 && !xs[0].ok) { tst.kind = 'full'; tst.need = PER; tst.esc = true; }
            if (xs.length < tst.need) { const it = makeItem(dg, t); if (it) return it; }
            dg.cur = null; afterTopic(dg, t); save(); continue;
          }
          if (dg.batch.length) {
            const b = dg.batch.shift();
            if (dg.tests[b.t] || !TOPIC[b.t] || TOPIC[b.t].pending) continue;
            if (blockedBy(dg, b.t).length) continue;
            const need = b.kind === 'conf' ? 1 : PER;
            if (need > MAXI - nd) { if (!dg.skipped.includes(b.t)) dg.skipped.push(b.t); continue; }
            dg.tests[b.t] = { kind: b.kind, need, lv: b.lv }; dg.cur = b.t; continue;
          }
          if (!advance(dg)) return null;
        }
        return null;
      }
      const LVN = id => (LV.find(l => l.id === id) || {}).nombre || '';
      const diagnostico = () => {
        const dg = A.S.diag;
        if (dg.intro) {
          setView(`${backLink('#/hoy', 'Hoy')}<h1>Diagnóstico de Matemática</h1><p class="sub">Unos ${DGC.minutosMax} minutos como máximo y sin calculadora. Puedes pausarlo y seguir otro día. No es una nota: sirve para armar tu ruta.</p>
            ${A.isUnlocked('mat') ? '' : `<div class="notice info lockline">${icon('lock')}<span>Al terminarlo se desbloquea Matemática: sus subtemas, la práctica y los simulacros EPN y PAA.</span></div>`}
            <div class="card"><h3>Cómo funciona</h3><ul>
              <li><b>Empieza en álgebra elemental.</b> Si te va bien, sube a álgebra intermedia y funciones, geometría, y trigonometría y geometría analítica. Si te cuesta, baja a aritmética y a las bases hasta encontrar tu punto de partida.</li>
              <li>Cada subtema que se evalúa lleva <b>3 preguntas</b>: una de comprensión y dos de procedimiento. En total, como máximo ${MAXI}.</li>
              <li><b>Se adapta:</b> si aciertas, la siguiente es más difícil; si fallas, más fácil. Si dominas un tema avanzado, lo que él necesita se da por probable y se confirma con 1 pregunta. Si fallas un tema, no se evalúan los que dependen de él.</li>
              <li>La mayoría de respuestas se escriben <b>como en el papel</b>: fracción apilada, radical, π, conjuntos de soluciones e intervalos. Valen las formas equivalentes, salvo que se pida una forma.</li>
              <li>En cada pregunta dices <b>qué tan seguro estás</b> (1 a 5). Acertar sin seguridad es conocimiento frágil; fallar con mucha seguridad es un error conceptual, que va primero en tu plan.</li>
              <li>Si no sabes, toca <b>No lo sé</b> en vez de adivinar.</li></ul>
              <p class="small muted">Se inspira en la forma de trabajar de evaluaciones de ubicación como ALEKS, ACCUPLACER y MDTP, y en el índice de certeza (CRI). Esas pruebas están protegidas: aquí ninguna pregunta es copiada; todas son originales.</p>
              <div class="row"><button class="btn primary" id="go">Empezar</button></div></div>`);
          $('#go').onclick = () => { dg.intro = false; dg.started = now(); save(); EXT.diagnostico(); };
          return;
        }
        runSession({
          title: 'Diagnóstico de Matemática', back: '#/hoy', backLabel: 'Guardar y salir', immediate: false, conf: true, idk: true, open: true, record: false, recMode: 'diag',
          next: () => { const it = diagNext(dg); save(); return it ? { qid: it.q, seed: it.seed, order: it.order, tag: it } : null; },
          tagLine: it => `<span class="tag">${esc(LVN(it.tag.lv))}</span>${it.tag.kind === 'conf' ? '<span class="tag">Confirmación</span>' : ''}`,
          progress: () => { const d = dg.items.filter(x => x.done).length, cur = dg.cur ? Math.max(0, dg.tests[dg.cur].need - itemsOf(dg, dg.cur).length - 1) : 0, est = d + 1 + cur + dg.batch.reduce((a, b) => a + (b.kind === 'conf' ? 1 : PER), 0); return [d + 1, Math.max(d + 1, Math.min(MAXI, est)), `pregunta ${d + 1} (máximo ${MAXI})`]; },
          onAnswer: r => {
            const it = dg.items[dg.items.length - 1];
            Object.assign(it, { done: true, ok: r.ok, conf: r.conf, a: r.idk ? null : r.sel, mis: r.mis || null, cri: r.cri, open: !!r.open, yours: r.yours || null, ms: Math.min(r.ms, 300000) });
            dg.active = (dg.active || 0) + it.ms;
            save();
          },
          onDone: () => finishDiag(dg)
        });
      };

      // ---------- Ubicación final, mapa, errores y estimaciones ----------
      const ERRT = { conceptual: 'Conceptual', procedimiento: 'Procedimiento', signo: 'Signo', lectura: 'Lectura', 'cálculo': 'Cálculo', otro: 'Sin identificar' };
      const errType = x => (x.ok || x.a == null ? null : x.conf >= HI ? 'conceptual' : x.mis && MIS[x.mis] && MIS[x.mis].tipo ? MIS[x.mis].tipo : 'otro');
      // Probabilidad de saber un subtema (para la estimación orientativa).
      function knowP(v) {
        if (!v) return 0.15;
        if (v.how === 'evaluado' && v.n) return (v.ok + 0.5) / (v.n + 1);
        if (v.how === 'confirmado' || v.how === 'probable') return 0.8;
        if (v.how === 'bloqueado') return 0.05;
        return v.p === 'domina' ? 0.8 : v.p === 'guiada' ? 0.5 : 0.15;
      }
      function estimates(place) {
        const r10 = x => Math.round(x / 10) * 10;
        const ep = epnPool().map(x => knowP(place[x.t.id])).map(k => k + (1 - k) / EXN.opciones);
        const mE = ep.reduce((a, p) => a + p, 0) / ep.length, vE = ep.reduce((a, p) => a + p * (1 - p), 0) / ep.length * EXN.preguntas;
        const sdE = Math.sqrt(vE) / EXN.preguntas * EXN.puntajeTotal, midE = mE * EXN.puntajeTotal;
        const ts = paaPool('p').map(x => x.t.id), ks = ts.map(t => knowP(place[t]));
        const nQ = EXP.secciones.reduce((a, s) => a + s.preguntas, 0), nG = ((EXP.cuadricula && EXP.cuadricula.porSeccion) || 5) * EXP.secciones.length, nM = nQ - nG;
        const pM = ks.reduce((a, k) => a + k + (1 - k) / EXP.opciones, 0) / ks.length, pG = ks.reduce((a, k) => a + k, 0) / ks.length;
        const midP = nM * pM + nG * pG, sdP = Math.sqrt(nM * pM * (1 - pM) + nG * pG * (1 - pG));
        return {
          epn: { mid: Math.round(midE), lo: Math.max(0, r10(midE - sdE)), hi: Math.min(EXN.puntajeTotal, r10(midE + sdE)) },
          paa: { mid: Math.round(midP), lo: Math.max(0, Math.round(midP - sdP)), hi: Math.min(nQ, Math.round(midP + sdP)), n: nQ }
        };
      }
      function placeAll(dg) {
        const place = {};
        Object.keys(dg.tests).forEach(t => {
          const s = statOf(dg, t); if (!s.n) return;
          const k = dg.tests[t].kind;
          place[t] = k === 'conf' && s.n === 1 ? (s.ok ? { p: 'domina', how: 'confirmado' } : { p: 'teoria', how: 'evaluado' }) : { p: placeOf(s), how: 'evaluado' };
          Object.assign(place[t], { pct: s.pct, n: s.n, ok: s.ok, hi: s.hi, esc: !!dg.tests[t].esc });
        });
        const DM = Object.keys(place).filter(t => place[t].p === 'domina'), FL = new Set(Object.keys(place).filter(t => place[t].p === 'teoria'));
        const known = new Set(), gap = new Set();
        DM.forEach(t => prereqClosure(t).forEach(p => known.add(p)));
        FL.forEach(t => prereqClosure(t).forEach(p => gap.add(p)));
        // Nivel dominado: evaluado con 85 % o más, o confirmado con su pregunta.
        const lvDom = L => { const s = dg.lvl[L]; if (s && s.pct >= UM.dominio) return true; const c = dg.confd[L]; return !!(c && place[c] && place[c].p === 'domina' && !(s && !s.pass)); };
        const anyAbove = LV.slice(1).some(l => dg.lvl[l.id] && dg.lvl[l.id].pass) || LV.slice(1).some(l => lvDom(l.id));
        FS.topics.forEach(t => {
          const id = t.id; if (place[id] || t.pending) return;
          if (known.has(id)) { place[id] = { p: 'domina', how: 'probable' }; return; }
          const bl = blockers(id, FL, new Set(DM));
          if (bl.length) { place[id] = { p: 'teoria', how: 'bloqueado', by: bl }; return; }
          if (gap.has(id)) { place[id] = { p: 'teoria', how: 'brecha' }; return; }
          if (t.nivel === 'n2') {
            const pr = (t.prereq || []).filter(p => place[p]);
            place[id] = { p: pr.some(p => place[p].p === 'teoria') ? 'teoria' : pr.length && pr.every(p => place[p].p === 'domina') ? 'domina' : 'guiada', how: 'derivado' };
            return;
          }
          const pre = (t.prereq || []).filter(p => TOPIC[p]), preOk = pre.every(p => (place[p] && place[p].p === 'domina') || done(p));
          if (t.base) { place[id] = anyAbove && preOk ? { p: 'domina', how: 'probable' } : { p: 'teoria', how: preOk ? 'listo' : 'sin-evidencia' }; return; }
          const lv = lvOf(id);
          place[id] = preOk && lv && lvDom(lv.id) ? { p: 'domina', how: 'probable' } : { p: 'teoria', how: preOk ? 'listo' : 'sin-evidencia' };
        });
        return place;
      }
      function finishDiag(dg) {
        const f = F(), ts = now(), its = dg.items.filter(x => x.done);
        const place = placeAll(dg);
        // Un diagnóstico nuevo reemplaza la ubicación anterior y quita las reaperturas viejas.
        f.place = {}; Object.entries(place).forEach(([t, v]) => { f.place[t] = { p: v.p, pct: v.pct == null ? null : v.pct, ts, how: v.how }; });
        its.forEach(x => { if (x.a != null) record(x.q, x.ok, { mode: 'diag', help: false, seed: x.seed, sel: x.a }); });
        NIV.forEach(nv => { const xs = its.filter(x => nv.topics.includes(x.t)); if (xs.length) f.pre[nv.id] = { pct: Math.round(xs.filter(x => x.ok).length / xs.length * 100), ts }; });
        const misc = {}; its.forEach(x => { if (!x.ok && x.mis && MIS[x.mis]) { const m = misc[x.mis] || (misc[x.mis] = { n: 0, hi: 0, t: x.t }); m.n++; if (x.conf >= HI) m.hi++; } });
        const errT = {}; its.forEach(x => { const k = errType(x); if (k) errT[k] = (errT[k] || 0) + 1; });
        const r = route(), mins = r.reduce((a, x) => { const t = TOPIC[x.tid], p = placeP(x.tid); return a + (x.kind === 'rapida' ? 15 : t.base ? t.minutes * 1.5 : p === 'teoria' ? t.minutes * 2 : t.minutes * 1.3); }, 0);
        const hours = Math.max(0.5, Math.round(mins / 30) / 2);
        const qids = [...new Set(its.map(x => x.q))], seeds = {}, order = {}, answers = {};
        its.forEach(x => { if (seeds[x.q] == null) { seeds[x.q] = x.seed; order[x.q] = x.order; if (typeof x.a === 'number') answers[x.q] = x.a; } });
        const raw = its.filter(x => x.ok).length, cri = { domina: 0, fragil: 0, falta: 0, erronea: 0 };
        its.forEach(x => { cri[x.cri || CRI(x.ok, x.conf || 1)]++; });
        const nDom = Object.entries(place).filter(([t, v]) => v.p === 'domina' && !TOPIC[t].base).length;
        const ex = {
          id: dg.id, kind: 'diag', fis: true, adaptive: true, mat: true, subj: 'mat', name: 'Diagnóstico de Matemática', started: dg.started, finished: ts,
          placement: Object.fromEntries(Object.entries(place).map(([t, v]) => [t, v.p])), place,
          items: its.map(x => ({ t: x.t, q: x.q, seed: x.seed, d: x.d, kind: x.kind, lv: x.lv, a: x.a, ok: x.ok, conf: x.conf, cri: x.cri, mis: x.mis, open: x.open, yours: x.yours })),
          path: dg.path.slice(), lvl: dg.lvl, skipped: dg.skipped.slice(), hours, minutes: Math.round((dg.active || 0) / 60000), misc, errT, cri, est: estimates(place), goal: goal(),
          sections: [{ subj: 'mat', qids, seeds, order, answers, marked: {}, minutes: null, weight: null, requested: qids.length, startedAt: dg.started, submittedAt: ts, submitted: true, raw }],
          summary: `${raw}/${its.length} · ${nDom} subtemas dominados · ≈ ${L.t(hours)} h de estudio`
        };
        A.S.exams.push(ex); A.S.diag = null; save();
        go('#/resultado/' + ex.id);
      }

      // ---------- Informe del diagnóstico ----------
      const HOW = { evaluado: 'evaluado', confirmado: 'confirmado con 1 pregunta', probable: 'probable (lo dominas en un tema que lo usa)', bloqueado: 'bloqueado', brecha: 'posible causa de un fallo', listo: 'listo para aprender', 'sin-evidencia': 'sin evaluar', derivado: 'según sus prerrequisitos' };
      const resultado = ex => {
        const first = A.S.exams.find(e => e.kind === 'diag' && e.mat && e.finished) === ex;
        const P = ex.place || {}, its = ex.items || [], r = route(), nT = r.length ? TOPIC[r[0].tid] : null, E = ex.est || {};
        const mapSt = t => { const v = P[t]; if (!v) return 'none'; if (v.p === 'domina') return 'dom'; return (TOPIC[t].prereq || []).filter(p => TOPIC[p]).every(p => P[p] && P[p].p === 'domina') ? 'listo' : 'bloq'; };
        const MST = { dom: 'Dominado', listo: 'Listo para aprender', bloq: 'Bloqueado', none: 'Sin datos' };
        const chip = t => {
          const s = mapSt(t), v = P[t] || {}, miss = s === 'bloq' ? (TOPIC[t].prereq || []).filter(p => TOPIC[p] && !(P[p] && P[p].p === 'domina')) : [];
          const how = v.how ? HOW[v.how] : '';
          return `<a class="mchip s-${s}${v.how === 'probable' || v.how === 'confirmado' ? ' prob' : ''}" href="#/tema/${t}" title="${esc(MST[s] + (how ? ' · ' + how : '') + (miss.length ? ' · primero: ' + miss.map(p => TOPIC[p].codigo).join(', ') : ''))}"><span class="cd">${TOPIC[t].codigo}</span> ${esc(TOPIC[t].title)}<span class="vh"> · ${MST[s]}${how ? ', ' + how : ''}</span>${v.how === 'evaluado' && v.n ? `<small>${v.ok}/${v.n}</small>` : v.how === 'confirmado' ? '<small>✓1</small>' : ''}</a>`;
        };
        const groups = LV.map(l => ({ name: l.nombre, id: l.id, ts: l.temas.filter(t => TOPIC[t] && !TOPIC[t].pending) }));
        const n2 = FS.topics.filter(t => t.nivel === 'n2' && !t.pending).map(t => t.id); if (n2.length) groups.push({ name: 'Nivel 2 · Integración', id: 'N2', ts: n2 });
        const cnt = s => Object.keys(P).filter(t => TOPIC[t] && mapSt(t) === s).length;
        const mapH = groups.map(g => { const st = ex.lvl && ex.lvl[g.id]; return `<div class="mlevel"><div class="mlh"><b>${esc(g.name)}</b>${st ? `<span class="small muted"> · evaluado: ${st.pct} %</span>` : ex.path && ex.path.includes(g.id) ? '' : '<span class="small muted"> · inferido</span>'}</div><div class="mchips">${g.ts.map(chip).join('')}</div></div>`; }).join('');
        const lvlPill = t => { const v = P[t]; if (!v) return '<span class="pill">No evaluado</span>'; return `<span class="pill ${PILL[v.p][0]}">${v.p === 'domina' ? 'Dominado' : v.p === 'guiada' ? 'Práctica guiada' : 'Teoría'}</span>`; };
        const criCell = t => its.filter(x => x.t === t).map(x => { const c = x.cri || CRI(x.ok, x.conf || 1); return `<span title="${CRIT[c][1]}" class="pill ${CRIT[c][0]}" style="padding:2px 7px">${x.ok ? '✓' : '✗'}${x.conf || ''}</span>`; }).join(' ');
        const tested = [...new Set(its.map(x => x.t))].sort((a, b) => C.ORD.indexOf(a) - C.ORD.indexOf(b));
        const rows = tested.map(t => { const v = P[t] || {}, xs = its.filter(x => x.t === t); return `<tr><td><a href="#/tema/${t}">${esc(tname(t))}</a></td><td class="tnum">${xs.filter(x => x.ok).length}/${xs.length}${v.how === 'confirmado' ? ' <span class="small muted">(confirmación)</span>' : ''}</td><td>${lvlPill(t)}${v.hi ? ' <span class="pill teo">error conceptual</span>' : ''}</td><td>${criCell(t)}</td></tr>`; }).join('');
        const misc = Object.entries(ex.misc || {}).sort((a, b) => b[1].hi - a[1].hi || b[1].n - a[1].n);
        const errT = ex.errT || {}, nErr = Object.values(errT).reduce((a, b) => a + b, 0), c = ex.cri || {};
        const errBars = Object.keys(ERRT).filter(k => errT[k]).map(k => `<div class="ebar"><span>${ERRT[k]}</span><span class="bar"><i style="width:${Math.round(errT[k] / nErr * 100)}%"></i></span><b class="tnum">${errT[k]}</b></div>`).join('');
        const base = r.filter(x => x.kind === 'base').length, wk = Math.max(1, Math.round((ex.hours || 0) / 7));
        const allFast = r.length > 0 && r.every(x => x.kind === 'rapida'), first0 = r.find(x => x.kind !== 'rapida'), fT = first0 ? TOPIC[first0.tid] : null;
        const startL = fT ? (fT.base ? 'Nivel 0 · Bases' : (lvOf(fT.id) || {}).nombre || nivelOf(fT.id).name) : '';
        setView(`${backLink('#/simulacros', 'Simulacros')}<h1>Diagnóstico de Matemática</h1><p class="sub">${fmtDateTime(ex.finished)} · ${its.length} preguntas · ${ex.minutes || 0} min · objetivo: ${GNAME[ex.goal] || GNAME.AMBOS}</p>
          ${first ? `<div class="card unlocked"><span class="lockicon">${icon('unlock')}</span><div><h3>Desbloqueaste Matemática</h3><p class="small muted">Ya puedes estudiar sus subtemas, practicar y hacer los simulacros EPN y PAA.</p></div><a class="btn" href="#/materia/mat">Ir a Matemática</a></div>` : ''}
          <div class="card hero"><h3>${!nT ? 'Tu ruta de Matemática está completa' : allFast ? 'Dominas lo que se evaluó: confirma con los tests para saltar' : 'Empiezas en: ' + esc(tname(nT.id))}</h3>
            <p class="muted">${allFast ? 'Todos los subtemas salieron dominados o probables. Para que queden aprobados, haz el test para saltar cada uno o exonera unidades completas desde la página de Matemática. ' : startL ? `Tu punto de partida está en ${esc(startL.toLowerCase())}. ` : ''}Tu ruta tiene ${plural(r.length, 'subtema', 'subtemas')}${base ? `, ${base === 1 ? 'incluida 1 base' : `incluidas ${base} bases`} del Nivel 0` : ''}: unas <b>${L.t(ex.hours)} horas</b> de estudio (con 1 hora al día, unas ${plural(wk, 'semana', 'semanas')}). El número de aciertos no es una nota: las preguntas se adaptaron a ti.</p>
            <div class="row"><a class="btn light" href="#/materia/mat">Ver mi ruta</a><a class="btn ghost" href="#/hoy">Mi plan de hoy</a></div></div>
          <div class="grid g3" style="margin-top:16px">
            <div class="card"><h3>EPN · estimación</h3><p class="score">${E.epn ? `${E.epn.lo}–${E.epn.hi}<small> de ${EXN.puntajeTotal}</small>` : '—'}</p><p class="small muted"><b>Orientativa, no oficial.</b> Sale de tu ubicación en los subtemas del examen EPN (${EXN.preguntas} preguntas, ${EXN.opciones} opciones). La EPN publica sus propios puntajes.</p></div>
            <div class="card"><h3>PAA · estimación</h3><p class="score">${E.paa ? `${E.paa.lo}–${E.paa.hi}<small> de ${E.paa.n} correctas</small>` : '—'}</p><p class="small muted"><b>Orientativa, no oficial.</b> Matemáticas (${PQ} preguntas en ${PM} min). No se convierte a la escala de la PAA porque no hay un modelo de equivalencia validado.</p></div>
            <div class="card"><h3>Tu certeza</h3><p class="small" style="margin:4px 0">${criPill('domina')} ${c.domina || 0} · ${criPill('fragil')} ${c.fragil || 0}</p><p class="small" style="margin:4px 0">${criPill('falta')} ${c.falta || 0} · ${criPill('erronea')} ${c.erronea || 0}</p><p class="small muted">Acertar con seguridad: domina. Sin seguridad: frágil. Fallar sin seguridad: falta. Fallar con seguridad: error conceptual (prioridad).</p></div></div>
          <h2>Mapa de prerrequisitos</h2><div class="card"><p class="small muted" style="margin-top:0"><span class="mchip s-dom key">Dominado</span> <span class="mchip s-dom prob key">Dominado probable</span> <span class="mchip s-listo key">Listo para aprender</span> <span class="mchip s-bloq key">Bloqueado: primero sus prerrequisitos</span></p>
            <p class="small">${cnt('dom')} dominados · ${cnt('listo')} listos · ${cnt('bloq')} bloqueados.${ex.skipped && ex.skipped.length ? ` Sin evaluar por tiempo: ${ex.skipped.map(t => TOPIC[t] ? TOPIC[t].codigo : t).join(', ')}.` : ''}</p>${mapH}</div>
          ${nErr ? `<h2>Tus errores típicos</h2><div class="card"><div class="ebars">${errBars}</div><p class="small muted">Conceptual: fallaste con certeza 4 o 5, o la opción elegida delata una idea equivocada. Procedimiento: un paso mal hecho. Signo, lectura y cálculo: lo que dice su nombre.</p></div>` : ''}
          ${misc.length ? `<div class="card">${misc.map(([k, m]) => `<div class="misc"><b>${esc(MIS[k].t)}</b>${m.hi ? ' <span class="pill teo">con certeza alta · prioridad</span>' : ''} <span class="small muted">· ${esc((MIS[k].tipo || '').toString())}</span><br>${L.tex(MIS[k].exp)}${m.hi ? `<div style="margin-top:8px"><a class="btn small" href="#/idea/mat/${k}">Corregir esta idea</a></div>` : ''}</div>`).join('')}</div>` : ''}
          <h2>Nivel por subtema evaluado</h2><div class="card"><div class="tw"><table class="report"><tr><th>Subtema</th><th>Aciertos</th><th>Ubicación</th><th>Respuestas (✓/✗ y certeza)</th></tr>${rows}</table></div>
            <p class="small muted">Menos de ${UM.teoria} %: empiezas por la teoría. ${UM.teoria}–${UM.dominio - 1} %: práctica guiada. ${UM.dominio} % o más y sin errores conceptuales: dominado (puedes saltarlo con su test).</p></div>
          <h2>Tu plan</h2><div class="card"><ol class="small">${r.slice(0, 12).map(x => `<li><a href="#/tema/${x.tid}">${esc(tname(x.tid))}</a> · ${x.kind === 'base' ? 'base del Nivel 0' : x.kind === 'rapida' ? 'hacer el test para saltarlo' : placeP(x.tid) === 'guiada' ? 'desde la práctica guiada' : 'desde la clase'}</li>`).join('')}${r.length > 12 ? `<li class="more">y ${r.length - 12} más</li>` : ''}</ol>
            <p class="small muted">Al terminar cada unidad harás un examen de unidad que vuelve a medirla y calcula tu ganancia normalizada g = (después − antes) / (100 − antes). Cada dos semanas, o al terminar una unidad, un simulacro ${goal() === 'USFQ' ? 'PAA' : goal() === 'EPN' ? 'EPN' : 'EPN o PAA (se alternan)'}.</p></div>
          <details class="card"><summary><h3 style="display:inline">Revisión de respuestas</h3></summary>${review(its.map(x => ({ qid: x.q, seed: x.seed, t: x.t, ok: x.ok, conf: x.conf || 1, cri: x.cri || CRI(x.ok, x.conf || 1), idk: x.a == null, sel: x.a, open: !!x.open, yours: x.yours, val: '', unit: '', mis: x.mis })))}</details>`);
      };

      // ---------- Datos guardados de versiones anteriores ----------
      const migrate = S => {
        if (!S.matc) S.matc = {};
        // Los diagnósticos de la Matemática anterior no cuentan: Matemática queda bloqueada hasta hacer el nuevo.
        if (S.diag && S.diag.subj === 'mat' && (S.diag.mode !== 'fis' || S.diag.v !== 2)) S.diag = null;
        (S.exams || []).forEach(e => { if (e.subj === 'mat' && e.kind === 'diag' && !e.fis && !/versión anterior/.test(e.name || '')) e.name = 'Diagnóstico de Matemática (versión anterior)'; });
        if (S.profile && S.profile.goal && !['EPN', 'USFQ', 'AMBOS'].includes(S.profile.goal)) delete S.profile.goal;
        // Repasos versión 2: los subtemas con «repasos completos» (versión 1, sin próxima fecha) pasan a mantenimiento.
        // Devuelve true si cambió algo, para que app.js lo guarde.
        let cambio = false;
        if (window.RumboRepaso && T.repaso && S.matc.rev) cambio = window.RumboRepaso.migrar(window.RumboRepaso.config(T), S.matc.rev, Date.now()) > 0;
        // La fecha del examen vive en S.profile.examDate. Una versión de prueba la guardó en settings.examenFecha: se pasa.
        if (S.settings && 'examenFecha' in S.settings) {
          const v = S.settings.examenFecha;
          if (v && S.profile && !S.profile.examDate && window.RumboRepaso && window.RumboRepaso.parseFecha(v) != null) S.profile.examDate = v;
          delete S.settings.examenFecha; cambio = true;
        }
        return cambio;
      };

      return { diagSize, startDiag, diagnostico, resultado, migrate, test: { newDiag, diagNext, placeAll, finishDiag, estimates, epnPool, paaPool, tagOf, startPAA, startEPNm, hasAns, LV } };
    }
  });
})();
