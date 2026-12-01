/* Rumbo · Curso de Física para el examen de admisión de la EPN (guía 2026-B).
 * Usa el motor compartido (curso.js) y le agrega lo propio de Física:
 *  - el diagnóstico (partes A herramientas, B conceptual con figuras, C problemas; adaptativo; certeza 1–5);
 *  - la respuesta abierta con número y unidad (se acepta ±2 % y se revisa la unidad);
 *  - el simulacro EPN de Física y la prioridad de Matemática (70 % / 30 %) hasta que sea competente.
 * Las ideas del diagnóstico vienen de instrumentos de investigación en enseñanza de la física
 * (FCI, FMCE, TUG-K, TUV, EMCS, MBT y el índice de certeza CRI). Las preguntas son originales.
 * Requiere, antes en index.html: katex.min.js, temario-fis.js, fis-motor.js, data-fis.js y curso.js. Y después: app.js.
 */
(function () {
  'use strict';
  if (!window.RumboCurso) { console.error('Rumbo: fis-curso.js necesita curso.js antes en index.html.'); return; }
  const T = window.RUMBO_TEMARIO_FIS;
  // Matemática tiene prioridad hasta que sea "competente" (nivel medio 3 de 5): 70 % Matemática, 30 % Física.
  let A0 = null;
  const matFirst = () => !!(A0 && A0.SUBJ.mat && A0.isUnlocked('mat') && A0.subjectMastery('mat').avg < 3);
  let OPENF = null, startFisSim = () => {};
  window.RumboCurso({
    sid: 'fis', key: 'fis', temario: T,
    hintNames: ['Principio', 'Planteamiento', 'Despeje'],
    equiv: t => (t.equivMat || []).map(tid => ({ sid: 'mat', tid })),
    open: { can: q => !!(q.num && q.num.open && ['problema', 'pasos'].includes(q.kind)), html: (st, q) => OPENF.html(st, q), bind: (root, st, q, upd) => OPENF.bind(root, st, q, upd), ready: st => st.val.trim() && st.unit.trim(), check: (q, st) => OPENF.check(q, st) },
    sims: C => [{ label: `Simulacro EPN de Física (${T.examen.preguntas} preguntas, ${T.examen.minutos} min)`, start: () => startFisSim(C) }],
    simCard: C => ({ title: 'Simulacro EPN de Física', meta: `${T.examen.preguntas} preguntas · ${T.examen.minutos} min`, text: 'Sin calculadora, como en la EPN. Lo que falles se reabre para repasarlo.', start: () => startFisSim(C) }),
    materiaTop: () => (matFirst() ? '<div class="notice info">Matemática va primero: es habilitante y todavía no llegas a nivel 3. Rumbo te propone cerca de 70 % del tiempo para Matemática y 30 % para Física.</div>' : ''),
    footer: () => ` Temario: guía EPN ${T.version}.`,
    recAdjust: (rec, C) => {
      const t = rec.topic, p = C.placeP(t.id), why = ['Física vale 20 % en la EPN'];
      if (t.base) { const user = C.route().map(r => C.A.TOPIC[r.tid]).find(x => !x.base && C.prereqClosure(x.id).has(t.id)); why.push('es una herramienta que el diagnóstico mostró que te falta' + (user ? '; la vas a usar en ' + user.title : '')); }
      else if (p === 'domina') why.push('en el diagnóstico lo dominaste: haz el test para saltarlo');
      else if (p === 'teoria') why.push('el diagnóstico sugiere empezar por la clase');
      else if (p === 'guiada') why.push('el diagnóstico sugiere ir directo a la práctica guiada');
      else why.push('es el siguiente subtema de tu ruta');
      if (matFirst()) { rec.score *= 0.5; why.push('Matemática va primero hasta que llegues a nivel 3 (competente): dale cerca del 70 % de tu tiempo y a Física el 30 %'); }
      rec.why = why.join('; ') + '.';
    },
    extend: C => {
      const { A, L, FS, EXT, UM, HI, MIS, NIV, F, nivelOf, tname, plural, save, now, freshSeed, placeP, PILL, prereqClosure, route, pickQ, CRI, CRIT, criPill, runSession, review, mathDone } = C;
      const { TOPIC, Q, SUBJ, esc, icon, backLink, go, setView, inst, record, fmtDateTime, $ } = A;
      A0 = A;
      // ---------- Respuesta abierta: número (coma o punto, notación científica) y unidad obligatoria. Se acepta ±2 %. ----------
      // ---------- Respuesta abierta ----------
      // Número con coma o punto (y notación científica), unidad obligatoria. Se acepta ±2 %.
      const PRE = { G: 1e9, M: 1e6, k: 1e3, h: 1e2, c: 1e-2, m: 1e-3, 'µ': 1e-6, n: 1e-9 };
      const BASES = ['m', 's', 'g', 'N', 'J', 'W', 'Hz', 'Pa', '%', 'rad', 'm/s', 'm/s2', 'N/m', 'rad/s', 'kgm/s', 'Ns', 'm3'];
      const normU = u => String(u || '').replace(/\\cdot|\\,|\\ |\\mathrm/g, '').replace(/\\mu\s*/g, 'µ').replace(/\\%/g, '%').replace(/μ/g, 'µ').replace(/[{}\\\s·*.]/g, '').replace(/\^/g, '').replace(/²/g, '2').replace(/³/g, '3').replace(/⁻¹/g, '-1').replace(/^u(?=[gms])/, 'µ');
      function uFactor(u) {
        if (u === 'km/h') return ['m/s', 1 / 3.6];
        if (u === 'min') return ['s', 60];
        if (u === 'h') return ['s', 3600];
        if (u === 'kg') return ['g', 1000];
        if (BASES.includes(u)) return [u, 1];
        const p = u[0], b = u.slice(1);
        if (PRE[p] && BASES.includes(b)) return [b, PRE[p]];
        return [u, 1];
      }
      const BADU = { seg: 'El segundo se escribe s (no «seg»).', segs: 'El segundo se escribe s.', mts: 'El metro se escribe m (no «mts»).', mt: 'El metro se escribe m.', Kg: 'El kilogramo se escribe kg, con minúscula.', kgs: 'El kilogramo se escribe kg, sin s.', Km: 'El kilómetro se escribe km, con minúscula.' };
      function parseNum(s) {
        s = String(s || '').trim().replace(/−/g, '-').replace(/\s+/g, '').replace(/,/g, '.');
        const m = s.match(/^([-+]?\d*\.?\d+)(?:(?:e|x10\^?|×10\^?|\*10\^?)([-+]?\d+))?$/i);
        return m ? parseFloat(m[1]) * (m[2] ? Math.pow(10, +m[2]) : 1) : NaN;
      }
      function checkOpen(q, vs, us) {
        const v = parseNum(vs), raw = String(us || '').trim(), nu = normU(raw);
        if (!isFinite(v)) return { ok: false, msg: 'No entendí el número. Escríbelo con coma o punto decimal, por ejemplo 6,0.' };
        for (const b in BADU) if (raw.replace(/\s/g, '').split('/')[0] === b || raw === b) return { ok: false, msg: BADU[b], bad: 'unidad' };
        const [be, fe] = uFactor(normU(q.num.u)), [bs, fs] = uFactor(nu);
        const want = `$\\mathrm{${q.num.u}}$`;
        if (!nu) return { ok: false, msg: 'Falta la unidad.', bad: 'unidad' };
        const val = v * fs / fe, near = x => Math.abs(x - q.num.v) <= 0.02 * Math.abs(q.num.v) + 1e-9;
        if (be !== bs) return { ok: false, msg: (near(v) ? 'El número está bien, pero la unidad no. ' : '') + 'La respuesta va en ' + want + '.', bad: 'unidad' };
        if (near(val)) return { ok: true, msg: fs !== fe ? 'Correcto (con el cambio de unidad).' : '' };
        // ¿Coincide con un distractor? Así también se detecta el error típico en la respuesta abierta.
        const i = (q.vals || []).findIndex((x, k) => k !== q.c && x != null && Math.abs(val - x) <= 0.02 * Math.abs(x) + 1e-9);
        return { ok: false, msg: '', mis: i >= 0 ? q.mis[i] : null };
      }

      // ---------- Motor de una sesión (práctica, test, exoneración, diagnóstico, repaso) ----------
      // cfg: { title, back, backLabel, next(results) → {qid, seed, tag?} | null, immediate, conf, open, hints, idk,
      OPENF = {
        html: (st) => `<div class="openans"><label class="vh" for="fv">Tu resultado</label><input id="fv" inputmode="decimal" autocomplete="off" placeholder="Número, p. ej. 6,0" value="${esc(st.val)}" ${st.checked ? 'disabled' : ''}>
            <label class="vh" for="fu">Unidad</label><input id="fu" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Unidad, p. ej. m/s" value="${esc(st.unit)}" style="width:min(150px,100%)" ${st.checked ? 'disabled' : ''}>
            <span class="unitwant">Escribe el número y la unidad.</span></div>`,
        bind: (root, st, q, upd) => { const fv = root.querySelector('#fv'), fu = root.querySelector('#fu'); if (!fv) return; const u = () => { st.val = fv.value; st.unit = fu.value; upd(); }; fv.oninput = u; fu.oninput = u; },
        check: (q, st) => { const r = checkOpen(q, st.val, st.unit); return { ok: r.ok, msg: r.msg, mis: r.mis || (r.bad === 'unidad' ? 'unidad' : null) }; }
      };
      function startFisSim0() { A.startExam({ kind: 'mini', fsim: true, subj: 'fis', name: 'Simulacro EPN de Física', sections: [A.makeSection('fis', T.examen.preguntas, T.examen.minutos, 200)] }); }
      startFisSim = startFisSim0;
      // ---------- Diagnóstico ----------
      // Parte A: herramientas (2 por herramienta; se saltan las aprobadas en Matemática). Parte B: una pregunta
      // conceptual o de gráfica por subtema. Parte C: dos problemas por subtema. Mínimo 3 preguntas por subtema.
      // Adaptativo: empieza en dificultad media; si aciertas sube, si fallas baja y revisa el prerrequisito.
      const MAIN = () => FS.topics.filter(t => !t.base && t.id !== 'f40' && !t.pending && t.qids.length).map(t => t.id);
      const TOOLS = () => FS.topics.filter(t => t.base && t.qids.length).map(t => t.id);
      const diagSize = () => { const sk = TOOLS().filter(id => mathDone(TOPIC[id])).length, n = MAIN().length * T.diagnostico.itemsMinimosPorSubtema; return `${n + (TOOLS().length - sk) * T.diagnostico.itemsHerramientas}`; };
      function newDiag() {
        const tools = TOOLS(), main = MAIN(), skipped = tools.filter(id => mathDone(TOPIC[id])), plan = [];
        tools.filter(id => !skipped.includes(id)).forEach(t => { for (let i = 0; i < T.diagnostico.itemsHerramientas; i++) plan.push({ p: 'A', t }); });
        main.forEach(t => plan.push({ p: 'B', t }));
        main.forEach(t => { for (let i = 1; i < T.diagnostico.itemsMinimosPorSubtema; i++) plan.push({ p: 'C', t }); });
        return { id: 'dg' + now(), subj: 'fis', mode: 'fis', plan, pos: 0, items: [], skipped, checked: [], started: now(), active: 0, intro: true };
      }
      const startDiag = () => {
        const S = A.S;
        if (A.diagGoing() && S.diag.subj !== 'fis' && !confirm(`Tienes el diagnóstico de ${SUBJ[S.diag.subj].name} a medias. ¿Descartarlo y empezar el de Física?`)) return go('#/diagnostico');
        if (!S.diag || S.diag.subj !== 'fis' || S.diag.mode !== 'fis') S.diag = newDiag();
        save(); go('#/diagnostico');
      };
      const PART = { A: 'Parte A · Herramientas matemáticas', B: 'Parte B · Preguntas conceptuales', C: 'Parte C · Problemas' };
      function nextD(dg, t) {
        const its = dg.items.filter(x => x.t === t && x.done); if (!its.length) return 2;
        const l = its[its.length - 1]; return l.ok ? Math.min(3, l.d + 1) : Math.max(1, l.d - 1);
      }
      function diagNext(dg) {
        const last = dg.items[dg.items.length - 1];
        if (last && !last.done) return last;
        while (dg.pos < dg.plan.length) {
          const sl = dg.plan[dg.pos++], used = dg.items.filter(x => x.t === sl.t).map(x => x.q);
          const kinds = sl.p === 'B' ? ['concepto', 'grafica'] : sl.p === 'C' ? ['problema', 'pasos'] : null;
          const qid = pickQ(sl.t, { kinds, d: nextD(dg, sl.t), avoid: used, strict: true });
          if (!qid) continue;
          const seed = freshSeed(qid), q = inst(qid, seed);
          const it = { p: sl.p, t: sl.t, q: qid, seed, d: Q[qid].d, order: A.orderFor(q), a: null, conf: null, ok: false, done: false };
          dg.items.push(it); save(); return it;
        }
        return null;
      }
      const diagnostico = () => {
        const dg = A.S.diag;
        if (dg.intro) {
          setView(`${backLink('#/hoy', 'Hoy')}<h1>Diagnóstico de Física</h1><p class="sub">Sin tiempo límite estricto (unos ${T.diagnostico.minutosMax} minutos) y sin ayuda. Puedes pausarlo y seguir otro día. No es una nota: sirve para armar tu ruta.</p>
            ${A.isUnlocked('fis') ? '' : `<div class="notice info lockline">${icon('lock')}<span>Al terminarlo se desbloquea Física: sus subtemas, la práctica y los simulacros.</span></div>`}
            <div class="card"><h3>Cómo funciona</h3><ul>
              <li><b>Parte A · Herramientas:</b> despejes, proporciones, notación científica, unidades, trigonometría y gráficas, 2 preguntas por herramienta.${dg.skipped.length ? ` Se saltan ${plural(dg.skipped.length, 'herramienta', 'herramientas')} que ya aprobaste en Matemática.` : ''}</li>
              <li><b>Parte B · Conceptual:</b> una pregunta por subtema, muchas con figuras, para detectar ideas erróneas.</li>
              <li><b>Parte C · Problemas:</b> dos por subtema. En total, al menos 3 preguntas por subtema.</li>
              <li><b>Se adapta:</b> empieza en dificultad media; si aciertas, la siguiente del subtema es más difícil; si fallas, más fácil, y revisa la herramienta que ese subtema necesita.</li>
              <li>En cada pregunta dices <b>qué tan seguro estás</b> (1 a 5). Acertar sin seguridad es conocimiento frágil; fallar con mucha seguridad es una concepción errónea, que va primero en tu plan.</li>
              <li>Si no sabes, toca <b>No lo sé</b> en vez de adivinar.</li></ul>
              <p class="small muted">Está inspirado en instrumentos de investigación en enseñanza de la física (FCI, FMCE, TUG-K, TUV, EMCS, MBT y el índice de certeza CRI). Las preguntas son originales.</p>
              <div class="row"><button class="btn primary" id="go">Empezar</button></div></div>`);
          $('#go').onclick = () => { dg.intro = false; dg.started = now(); save(); EXT.diagnostico(); };
          return;
        }
        let shown = now();
        runSession({
          title: 'Diagnóstico de Física', back: '#/hoy', backLabel: 'Guardar y salir', immediate: false, conf: true, idk: true, record: false, recMode: 'diag',
          next: () => { const it = diagNext(dg); shown = now(); return it ? { qid: it.q, seed: it.seed, order: it.order, tag: it.p } : null; },
          tagLine: it => `<span class="tag">${PART[it.tag]}</span>`,
          progress: () => { const d = dg.items.filter(x => x.done).length; return [d + 1, Math.max(d + 1, dg.plan.length)]; },
          onAnswer: r => {
            const it = dg.items[dg.items.length - 1];
            it.done = true; it.ok = r.ok; it.conf = r.conf; it.a = r.idk ? null : r.sel; it.mis = r.mis || null; it.cri = r.cri;
            dg.active = (dg.active || 0) + Math.min(r.ms, 300000);
            // Si falla un subtema, se revisa la herramienta que necesita (si se había saltado por Matemática).
            if (!r.ok && it.p !== 'A') {
              const need = [...prereqClosure(it.t)].filter(p => TOPIC[p].base && dg.skipped.includes(p) && !dg.checked.includes(p));
              need.forEach(p => { dg.checked.push(p); for (let i = 0; i < T.diagnostico.itemsHerramientas; i++) dg.plan.splice(dg.pos, 0, { p: 'A', t: p }); });
            }
            save();
          },
          onDone: () => finishDiag(dg)
        });
        void shown;
      };
      function finishDiag(dg) {
        const f = F(), ts = now(), its = dg.items.filter(x => x.done), byT = {};
        its.forEach(x => (byT[x.t] = byT[x.t] || []).push(x));
        const place = {};
        dg.skipped.forEach(t => { if (!byT[t]) place[t] = { p: 'domina', pct: null, n: 0, mat: true }; });
        Object.entries(byT).forEach(([t, xs]) => {
          const ok = xs.filter(x => x.ok).length, pc = Math.round(ok / xs.length * 100), hiMis = xs.some(x => !x.ok && x.a != null && x.conf >= HI);
          place[t] = { p: pc < UM.teoria ? 'teoria' : pc < UM.dominio || hiMis ? 'guiada' : 'domina', pct: pc, n: xs.length, hiMis };
        });
        // N2 (integración): no se diagnostica aparte. Teoría si algún prerrequisito salió en teoría; dominado si todos salieron dominados.
        FS.topics.forEach(t => {
          if (t.base || place[t.id]) return;
          const pr = [...prereqClosure(t.id)].filter(p => !TOPIC[p].base && place[p]);
          place[t.id] = { p: pr.some(p => place[p].p === 'teoria') ? 'teoria' : pr.length && pr.every(p => place[p].p === 'domina') ? 'domina' : 'guiada', pct: null, n: 0, derived: true };
        });
        // Un diagnóstico nuevo reemplaza la ubicación anterior y quita las reaperturas viejas.
        f.place = {}; Object.entries(place).forEach(([t, v]) => { f.place[t] = { p: v.p, pct: v.pct, ts }; });
        its.forEach(x => { if (x.a != null) record(x.q, x.ok, { mode: 'diag', help: false, seed: x.seed }); });
        NIV.forEach(nv => { const xs = its.filter(x => nv.topics.includes(x.t)); if (xs.length) f.pre[nv.id] = { pct: Math.round(xs.filter(x => x.ok).length / xs.length * 100), ts }; });
        const nb = its.filter(x => x.p === 'B' && nivelOf(x.t) && ['u1', 'u2'].includes(nivelOf(x.t).id)), newton = nb.length ? Math.round(nb.filter(x => x.ok).length / nb.length * 100) : null;
        const misc = {}; its.forEach(x => { if (x.mis && MIS[x.mis]) { const m = misc[x.mis] || (misc[x.mis] = { n: 0, hi: 0 }); m.n++; if (x.conf >= HI) m.hi++; } });
        const r = route(), mins = r.reduce((a, x) => { const t = TOPIC[x.tid], p = placeP(x.tid); return a + (x.kind === 'rapida' ? 15 : t.base ? t.minutes * 1.5 : p === 'teoria' ? t.minutes * 2 : t.minutes * 1.3); }, 0);
        const hours = Math.max(0.5, Math.round(mins / 30) / 2);
        const qids = [...new Set(its.map(x => x.q))], seeds = {}, order = {}, answers = {};
        its.forEach(x => { if (seeds[x.q] == null) { seeds[x.q] = x.seed; order[x.q] = x.order; if (x.a != null) answers[x.q] = x.a; } });
        const raw = its.filter(x => x.ok).length, cri = { domina: 0, fragil: 0, falta: 0, erronea: 0 };
        its.forEach(x => { cri[x.cri || CRI(x.ok, x.conf || 1)]++; });
        const ex = {
          id: dg.id, kind: 'diag', fis: true, adaptive: true, subj: 'fis', name: 'Diagnóstico de Física', started: dg.started, finished: ts,
          placement: Object.fromEntries(Object.entries(place).map(([t, v]) => [t, v.p])), place, items: its.map(x => ({ p: x.p, t: x.t, q: x.q, seed: x.seed, d: x.d, a: x.a, ok: x.ok, conf: x.conf, cri: x.cri, mis: x.mis })),
          newton, hours, minutes: Math.round((dg.active || 0) / 60000), misc, cri,
          sections: [{ subj: 'fis', qids, seeds, order, answers, marked: {}, minutes: null, weight: null, requested: qids.length, startedAt: dg.started, submittedAt: ts, submitted: true, raw: qids.filter(id => answers[id] === inst(id, seeds[id]).c).length }],
          summary: `${raw}/${its.length} · ${Object.values(place).filter(v => v.p === 'domina' && !TOPIC[Object.keys(place).find(k => place[k] === v)].base).length} dominados · ≈ ${L.t(hours)} h de estudio`
        };
        A.S.exams.push(ex); A.S.diag = null; save();
        go('#/resultado/' + ex.id);
      }

      // ---------- Informe del diagnóstico ----------
      const resultado = ex => {
        const first = A.S.exams.find(e => e.kind === 'diag' && e.fis && e.finished) === ex;
        const P = ex.place || {}, its = ex.items || [];
        const r = route(), nT = r.length ? TOPIC[r[0].tid] : null;
        const nw = ex.newton, nwTxt = nw == null ? '' : nw >= UM.dominio ? 'dominio newtoniano' : nw >= UM.fcNewtoniano ? 'umbral newtoniano alcanzado' : 'todavía por debajo del umbral newtoniano';
        const lvlPill = t => { const v = P[t]; if (!v) return '<span class="pill">No evaluado</span>'; if (v.mat) return '<span class="pill dom">Aprobada por Matemática</span>'; return `<span class="pill ${PILL[v.p][0]}">${v.p === 'domina' ? 'Dominado' : v.p === 'guiada' ? 'Práctica guiada' : 'Teoría'}</span>`; };
        const criCell = t => { const xs = its.filter(x => x.t === t); return xs.map(x => `<span title="${CRIT[x.cri || CRI(x.ok, x.conf || 1)][1]}" class="pill ${CRIT[x.cri || CRI(x.ok, x.conf || 1)][0]}" style="padding:2px 7px">${x.ok ? '✓' : '✗'}${x.conf || ''}</span>`).join(' '); };
        const rows = NIV.map(nv => `<tr><th colspan="4" style="text-align:left">${esc(nv.name)}</th></tr>` + nv.topics.filter(t => TOPIC[t] && !TOPIC[t].pending).map(t => {
          const v = P[t] || {}, xs = its.filter(x => x.t === t);
          return `<tr><td><a href="#/tema/${t}">${esc(tname(t))}</a></td><td class="tnum">${xs.length ? `${xs.filter(x => x.ok).length}/${xs.length}` : v.derived ? 'según sus prerrequisitos' : '—'}</td><td>${lvlPill(t)}${v.hiMis ? ' <span class="pill teo">idea errónea</span>' : ''}</td><td>${criCell(t)}</td></tr>`;
        }).join('')).join('');
        const misc = Object.entries(ex.misc || {}).sort((a, b) => b[1].hi - a[1].hi || b[1].n - a[1].n);
        const c = ex.cri || {};
        setView(`${backLink('#/simulacros', 'Simulacros')}<h1>Diagnóstico de Física</h1><p class="sub">${fmtDateTime(ex.finished)} · ${its.length} preguntas · ${ex.minutes || 0} min</p>
          ${first ? `<div class="card unlocked"><span class="lockicon">${icon('unlock')}</span><div><h3>Desbloqueaste Física</h3><p class="small muted">Ya puedes estudiar sus subtemas, practicar y hacer simulacros.</p></div><a class="btn" href="#/materia/fis">Ir a Física</a></div>` : ''}
          <div class="card hero"><h3>${nT ? 'Empiezas en: ' + esc(tname(nT.id)) : 'Tu ruta de Física está completa'}</h3>
            <p class="muted">Tu ruta tiene ${plural(r.length, 'subtema', 'subtemas')}${r.filter(x => x.kind === 'base').length ? `, ${r.filter(x => x.kind === 'base').length === 1 ? 'incluida 1 herramienta' : `incluidas ${r.filter(x => x.kind === 'base').length} herramientas`} del Nivel 0` : ''}: unas <b>${L.t(ex.hours)} horas</b> de estudio. ${matFirst() ? 'Como Matemática todavía no es competente, Rumbo le da cerca del 70 % del tiempo y a Física el 30 %.' : ''} El número de aciertos no es una nota: las preguntas se adaptaron a ti.</p>
            <div class="row"><a class="btn light" href="#/materia/fis">Ver mi ruta</a><a class="btn ghost" href="#/hoy">Mi plan de hoy</a></div></div>
          <div class="grid g3" style="margin-top:16px">
            <div class="card"><h3>Comprensión newtoniana</h3><p class="score">${nw == null ? '—' : nw + '<small> %</small>'}</p><p class="small muted">Preguntas conceptuales de las unidades 1 y 2, al estilo del FCI: 60 % es el umbral newtoniano y 85 %, el dominio. Tú: ${nwTxt}.</p></div>
            <div class="card"><h3>Tu certeza</h3><p class="small" style="margin:4px 0">${criPill('domina')} ${c.domina || 0} · ${criPill('fragil')} ${c.fragil || 0}</p><p class="small" style="margin:4px 0">${criPill('falta')} ${c.falta || 0} · ${criPill('erronea')} ${c.erronea || 0}</p><p class="small muted">Acertar sin seguridad es conocimiento frágil; fallar con seguridad, una concepción errónea.</p></div>
            <div class="card"><h3>Ubicación</h3><p class="small muted">Menos de ${UM.teoria} %: empiezas por la teoría. ${UM.teoria}–${UM.dominio - 1} %: práctica guiada. ${UM.dominio} % o más y sin ideas erróneas: dominado (puedes saltarlo con su test).</p></div></div>
          ${misc.length ? `<h2>Concepciones erróneas detectadas</h2><div class="card">${misc.map(([k, m]) => `<div class="misc"><b>${esc(MIS[k].t)}</b>${m.hi ? ' <span class="pill teo">con certeza alta</span>' : ''}<br>${L.tex(MIS[k].exp)}${m.hi ? `<div style="margin-top:8px"><a class="btn small" href="#/idea/fis/${k}">Corregir esta idea</a></div>` : ''}</div>`).join('')}</div>` : ''}
          <h2>Nivel por subtema</h2><div class="card"><div class="tw"><table class="report"><tr><th>Subtema</th><th>Aciertos</th><th>Ubicación</th><th>Respuestas (✓/✗ y certeza)</th></tr>${rows}</table></div></div>
          <h2>Tu plan</h2><div class="card"><ol class="small">${r.slice(0, 10).map(x => `<li><a href="#/tema/${x.tid}">${esc(tname(x.tid))}</a> · ${x.kind === 'base' ? 'herramienta' : x.kind === 'rapida' ? 'hacer el test para saltarlo' : placeP(x.tid) === 'teoria' ? 'desde la clase' : 'desde la práctica guiada'}</li>`).join('')}${r.length > 10 ? `<li class="more">y ${r.length - 10} más</li>` : ''}</ol>
            <p class="small muted">Al terminar cada unidad harás un examen de unidad que vuelve a medirla y calcula tu ganancia normalizada g = (después − antes) / (100 − antes). Cada dos semanas, o al terminar una unidad, un simulacro EPN de Física.</p></div>
          <details class="card"><summary><h3 style="display:inline">Revisión de respuestas</h3></summary>${review(its.map(x => ({ qid: x.q, seed: x.seed, t: x.t, ok: x.ok, conf: x.conf || 1, cri: x.cri || CRI(x.ok, x.conf || 1), idk: x.a == null, sel: x.a, mis: x.mis })))}</details>`);
      };

      // ---------- Datos guardados de versiones anteriores ----------
      const migrate = S => {
        if (!S.fis) S.fis = {};
        // Los diagnósticos de la Física anterior no cuentan: Física queda bloqueada hasta hacer el nuevo.
        if (S.diag && S.diag.subj === 'fis' && S.diag.mode !== 'fis') S.diag = null;
        (S.exams || []).forEach(e => { if (e.subj === 'fis' && e.kind === 'diag' && !e.fis && !/versión anterior/.test(e.name || '')) e.name = 'Diagnóstico de Física (versión anterior)'; });
      };

      return { diagSize, startDiag, diagnostico, resultado, migrate, test: { checkOpen, parseNum, normU, uFactor } };
    }
  });
})();
