/* Rumbo · Curso de Física para el examen de admisión de la EPN (guía 2026-B).
 * Se conecta a app.js como extensión (window.RUMBO_PLUGINS) y reemplaza, solo para Física:
 *  - el diagnóstico (partes A herramientas, B conceptual con figuras, C problemas; adaptativo; certeza 1–5);
 *  - la página de la materia (tu ruta por el mapa de prerrequisitos) y la de cada subtema (8 pasos);
 *  - la práctica (conceptual, guiada con pistas y respuesta abierta, independiente en 3 niveles con
 *    microlecciones y aceleración), el test del subtema, la exoneración (subtema y unidad), el examen de
 *    unidad con ganancia normalizada, los repasos espaciados con intercalado y las misiones de concepciones erróneas.
 * Las ideas del diagnóstico vienen de instrumentos de investigación en enseñanza de la física
 * (FCI, FMCE, TUG-K, TUV, EMCS, MBT y el índice de certeza CRI). Las preguntas son originales.
 * Requiere, antes en index.html: katex.min.js, temario-fis.js, fis-motor.js y data-fis.js. Y después: app.js.
 */
(function () {
  'use strict';
  (window.RUMBO_PLUGINS = window.RUMBO_PLUGINS || []).push(function (A) {
    const T = window.RUMBO_TEMARIO_FIS, L = window.RFIS, SUBJ = A.SUBJ, TOPIC = A.TOPIC, Q = A.Q, FS = SUBJ.fis;
    if (!FS || !FS.fisMode || !T || !L) return;
    const { esc, icon, backLink, sw, dots, go, setView, enterView, inst, record, mastery, qhead, msol, mq, qfig, LETTERS, shuffle, DAY, startOfDay, fmtDate, fmtDateTime, relDay, $, EXT, routes } = A;
    const UM = T.umbrales, REV = T.repasoDias, HI = UM.certezaAlta, MIS = FS.MIS || {}, ERR = FS.ERR || {}, MICRO = FS.MICRO || {};
    const NIV = FS.niveles, ORD = FS.topics.map(t => t.id), H24 = (UM.reintentoHoras || 24) * 3600000;
    const save = () => A.save();
    const now = () => Date.now();
    // Estado de Física dentro del progreso guardado (S.fis).
    const F = () => {
      const S = A.S; if (!S.fis) S.fis = {};
      ['steps', 'seen', 'misc', 'rev', 'exo', 'place', 'pre', 'unit', 'cool', 'reopen', 'prac', 'why'].forEach(k => { if (!S.fis[k]) S.fis[k] = {}; });
      return S.fis;
    };
    const ST = tid => { const f = F(); return f.steps[tid] || (f.steps[tid] = {}); };
    const nivelOf = tid => NIV.find(n => n.topics.includes(tid));
    // Los niveles (0 y 2) no son unidades: no tienen examen de unidad (el Nivel 2 se mide con simulacros).
    const isUnit = nv => nv.id[0] === 'u';
    const tname = tid => `${TOPIC[tid].codigo} ${TOPIC[tid].title}`;
    const plural = (n, a, b) => n + ' ' + (n === 1 ? a : b);

    // ---------- Instancias que no se repiten ----------
    // Cada estudiante guarda las instancias (key) que ya vio de cada plantilla. Se elige una semilla cuya
    // instancia no esté en esa lista; si ya las vio todas, la que vio hace más tiempo.
    function freshSeed(qid) {
      const q = Q[qid];
      if (!q || !q.gen || q.subj !== 'fis') return A.newSeed();
      const f = F(), seen = f.seen[qid] || (f.seen[qid] = []);
      let best = null, bi = Infinity;
      for (let k = 0; k < 40; k++) {
        const sd = A.newSeed(), key = inst(qid, sd).key, i = seen.indexOf(key);
        if (i < 0) { seen.push(key); if (seen.length > 300) seen.shift(); save(); return sd; }
        if (i < bi) { bi = i; best = sd; }
      }
      const key = inst(qid, best).key; seen.splice(seen.indexOf(key), 1); seen.push(key); save();
      return best;
    }
    EXT.freshSeed = freshSeed;

    // ---------- Estado de cada subtema ----------
    const mathDone = t => (t.equivMat || []).length > 0 && t.equivMat.every(m => TOPIC[m] && A.topicDone(m));
    const placeP = tid => { const p = F().place[tid]; return p && !((F().reopen[tid] || 0) > p.ts) ? p.p : null; };
    function done(tid) {
      const t = TOPIC[tid], f = F(), ro = f.reopen[tid] || 0, P = A.S.passed[tid], st = f.steps[tid] || {};
      if (P && P.ts > ro) return true;
      if (st.test && st.test.pass && st.test.ts > ro) return true;
      if (t.base) { if (!ro && mathDone(t)) return true; const p = f.place[tid]; if (p && p.p === 'domina' && p.ts > ro) return true; }
      return false;
    }
    EXT.topicDone = done;
    function howDone(tid) {
      const t = TOPIC[tid], P = A.S.passed[tid], st = ST(tid), ro = F().reopen[tid] || 0;
      if (P && P.ts > ro) return `Exonerado con el test para saltarlo (${P.score}) el ${fmtDate(P.ts)}`;
      if (st.test && st.test.pass && st.test.ts > ro) return `Test del subtema aprobado (${st.test.pct} %) el ${fmtDate(st.test.ts)}`;
      if (t.base && mathDone(t)) return 'Aprobado por el tema equivalente de Matemática';
      if (t.base) return 'El diagnóstico mostró que ya dominas esta herramienta';
      return '';
    }
    const PILL = { teoria: ['teo', 'Empieza por la teoría'], guiada: ['gui', 'Empieza por la práctica guiada'], domina: ['dom', 'Dominado en el diagnóstico'] };
    const pill = tid => { const p = placeP(tid); return p ? `<span class="pill ${PILL[p][0]}">${PILL[p][1]}</span>` : ''; };
    const prereqClosure = (tid, acc = new Set()) => { (TOPIC[tid].prereq || []).forEach(p => { if (TOPIC[p] && !acc.has(p)) { acc.add(p); prereqClosure(p, acc); } }); return acc; };
    const needTool = tid => TOPIC[tid].base && !done(tid) && ['teoria', 'guiada'].includes(placeP(tid));

    // ---------- Tu ruta (mapa de prerrequisitos) ----------
    // Las herramientas del Nivel 0 aparecen solo si el diagnóstico las pidió, justo antes del primer subtema
    // que las necesita. Después los subtemas en orden de prerrequisitos; los dominados en el diagnóstico al final
    // (para saltarlos con su test).
    function route() {
      const out = [], seen = new Set(), push = (tid, kind) => { if (!seen.has(tid)) { seen.add(tid); out.push({ tid, kind }); } };
      const pend = FS.topics.filter(t => !t.base && !t.pending && !done(t.id));
      const tools = FS.topics.filter(t => needTool(t.id)).map(t => t.id);
      const linked = new Set(); pend.forEach(t => prereqClosure(t.id).forEach(p => linked.add(p)));
      tools.filter(b => !linked.has(b)).forEach(b => push(b, 'base'));
      // Primero lo que hay que estudiar, luego los tests para saltar lo dominado; el Nivel 2 (integración) va siempre al final.
      const cap = t => !!(nivelOf(t.id) && nivelOf(t.id).id === 'n2'), main = pend.filter(t => !cap(t));
      const normal = main.filter(t => placeP(t.id) !== 'domina'), fast = main.filter(t => placeP(t.id) === 'domina');
      normal.concat(fast, pend.filter(cap)).forEach(t => {
        [...prereqClosure(t.id)].filter(p => tools.includes(p)).sort((a, b) => ORD.indexOf(a) - ORD.indexOf(b)).forEach(b => push(b, 'base'));
        push(t.id, placeP(t.id) === 'domina' ? 'rapida' : 'main');
      });
      return out;
    }
    EXT.courseRoute = route;

    // Matemática tiene prioridad hasta que sea "competente" (nivel medio 3 de 5): 70 % Matemática, 30 % Física.
    const matFirst = () => !!(SUBJ.mat && A.isUnlocked('mat') && A.subjectMastery('mat').avg < 3);
    EXT.recAdjust = rec => {
      const t = rec.topic, p = placeP(t.id), why = ['Física vale 20 % en la EPN'];
      if (t.base) { const user = route().map(r => TOPIC[r.tid]).find(x => !x.base && prereqClosure(x.id).has(t.id)); why.push('es una herramienta que el diagnóstico mostró que te falta' + (user ? '; la vas a usar en ' + user.title : '')); }
      else if (p === 'domina') why.push('en el diagnóstico lo dominaste: haz el test para saltarlo');
      else if (p === 'teoria') why.push('el diagnóstico sugiere empezar por la clase');
      else if (p === 'guiada') why.push('el diagnóstico sugiere ir directo a la práctica guiada');
      else why.push('es el siguiente subtema de tu ruta');
      if (matFirst()) { rec.score *= 0.5; why.push('Matemática va primero hasta que llegues a nivel 3 (competente): dale cerca del 70 % de tu tiempo y a Física el 30 %'); }
      rec.why = why.join('; ') + '.';
    };

    // ---------- Concepciones erróneas y repasos ----------
    function noteMis(k, conf, tid) {
      if (!k || !MIS[k]) return;
      const f = F(), m = f.misc[k] || (f.misc[k] = { n: 0, hi: 0 });
      m.n++; m.last = now(); m.topic = tid;
      if (conf >= HI) { m.hi++; m.lastHi = now(); }
    }
    const openMis = () => Object.entries(F().misc).filter(([k, m]) => MIS[k] && m.hi > 0 && !(m.resolved > (m.lastHi || 0))).sort((a, b) => b[1].hi - a[1].hi || b[1].lastHi - a[1].lastHi);
    const schedule = tid => { F().rev[tid] = { box: 0, due: startOfDay(now()) + REV[0] * DAY }; };
    const dueRev = () => Object.entries(F().rev).filter(([t, r]) => TOPIC[t] && r.due != null && r.due <= now()).map(([t]) => t);
    EXT.dueCount = () => (A.isUnlocked('fis') ? dueRev().length : 0);
    function reopen(tid, why) {
      const f = F(); f.reopen[tid] = now(); f.why[tid] = why;
      f.rev[tid] = { box: 0, due: startOfDay(now()) + DAY };
    }
    const markPrac = tid => { F().prac[tid] = now(); };
    // Se puede volver a intentar una exoneración después de 24 h o después de practicar.
    function exoWait(key, tids) {
      const last = F().cool[key]; if (!last) return 0;
      if (now() - last >= H24) return 0;
      if (tids.some(t => (F().prac[t] || 0) > last)) return 0;
      return last + H24 - now();
    }
    const hrs = ms => { const h = Math.ceil(ms / 3600000); return h <= 1 ? '1 hora' : h + ' horas'; };

    // ---------- Elegir preguntas ----------
    const figCache = {};
    const hasFig = qid => (figCache[qid] != null ? figCache[qid] : (figCache[qid] = Q[qid].kind === 'grafica' || [1, 2, 3].some(sd => !!inst(qid, sd).fig)));
    // Cuántas instancias distintas da cada plantilla (se mide una vez). Una plantilla está "agotada" para ti
    // cuando ya viste casi todas sus versiones: entonces se prefieren otras, para no repetir ejercicios.
    const capC = {};
    const capacity = id => { if (capC[id] == null) { const ks = new Set(); for (let k = 1; k <= 60; k++) ks.add(inst(id, k * 7919).key); capC[id] = ks.size; } return capC[id]; };
    const exhausted = id => { const sn = (F().seen[id] || []).length; return sn > 0 && sn >= capacity(id) * 0.9; };
    function pickQ(tid, o) {
      o = o || {};
      const all = TOPIC[tid].qids, avoid = o.avoid || [];
      // Primero, ejercicios que todavía no viste; mejor repetir plantilla (con otros datos) que repetir un ejercicio.
      const fr = id => !exhausted(id);
      let pool = all.filter(id => !avoid.includes(id) && fr(id));
      if (!pool.length) pool = all.filter(fr);
      if (!pool.length) pool = all.filter(id => !avoid.includes(id));
      if (!pool.length) pool = all.slice();
      if (o.kinds) { const k = pool.filter(id => o.kinds.includes(Q[id].kind)); if (k.length) pool = k; else if (o.strict) { const ok = id => o.kinds.includes(Q[id].kind), k2 = all.filter(id => ok(id) && !avoid.includes(id)); if (k2.length) pool = k2; else if (all.some(ok)) pool = all.filter(ok); } }
      if (o.fig) { const k = pool.filter(hasFig); if (k.length) pool = k; else if (o.strict) { const k2 = all.filter(id => hasFig(id) && !avoid.includes(id)); if (k2.length) pool = k2; } }
      if (o.open) { const k = pool.filter(id => ['problema', 'pasos'].includes(Q[id].kind)); if (k.length) pool = k; }
      if (o.d != null) for (const dd of [o.d, o.d - 1, o.d + 1, o.d - 2, o.d + 2]) { const x = pool.filter(id => Q[id].d === dd); if (x.length) return shuffle(x)[0]; }
      return pool.length ? shuffle(pool)[0] : null;
    }
    const mk = (qid, extra) => Object.assign({ qid, seed: freshSeed(qid) }, extra || {});
    // Juego de preguntas con al menos una conceptual, una de gráfica o diagrama y un problema de varios pasos.
    function mixedSet(tid, n, ds) {
      const used = [], out = [], add = (id, tag) => { if (id) { used.push(id); out.push(mk(id, { tag })); } };
      add(pickQ(tid, { kinds: ['concepto'], d: 2, avoid: used, strict: true }), 'concepto');
      add(pickQ(tid, { fig: true, d: 2, avoid: used, strict: true }), 'grafica');
      add(pickQ(tid, { kinds: ['pasos'], d: 3, avoid: used, strict: true }) || pickQ(tid, { d: 3, avoid: used }), 'pasos');
      let k = 0;
      while (out.length < n) add(pickQ(tid, { d: ds[k++ % ds.length], avoid: used }));
      return shuffle(out);
    }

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
    //        recMode, record (true), onAnswer(res, item), onDone(results), tagLine(item), progress(results) → [k, n] }
    const CRI = (ok, conf) => (ok ? (conf >= HI ? 'domina' : 'fragil') : conf >= HI ? 'erronea' : 'falta');
    const CRIT = { domina: ['dom', 'Domina'], fragil: ['gui', 'Conocimiento frágil'], falta: ['', 'Falta conocimiento'], erronea: ['teo', 'Concepción errónea'] };
    const criPill = c => `<span class="pill ${CRIT[c][0]}">${CRIT[c][1]}</span>`;
    const misBox = k => (MIS[k] ? `<div class="misc"><b>Idea a corregir: ${esc(MIS[k].t)}.</b> ${L.tex(MIS[k].exp)}</div>` : ERR[k] ? `<div class="misc"><b>Error típico: ${esc(ERR[k].t)}.</b></div>` : '');
    const microBox = key => (MICRO[key] ? `<div class="micro"><b>Microlección: ${esc(MICRO[key].t)}</b><p style="margin:6px 0 0">${L.tex(MICRO[key].html, true)}</p>${TOPIC[MICRO[key].tema] ? `<p class="small" style="margin:6px 0 0">Más en <a href="#/tema/${MICRO[key].tema}">${esc(tname(MICRO[key].tema))}</a>.</p>` : ''}</div>` : '');
    const HN = ['Principio', 'Planteamiento', 'Despeje'];

    function runSession(cfg) {
      const results = []; let cur = null, st = null, finished = false, shown = 0;
      function load() {
        const it = cfg.next(results);
        if (!it) { finished = true; A.setCleanup(null); document.removeEventListener('keydown', key); return cfg.onDone(results); }
        const q = inst(it.qid, it.seed);
        cur = { it, q, order: it.order || A.orderFor(q), open: !!(cfg.open && q.num && q.num.open && ['problema', 'pasos'].includes(q.kind)) };
        st = { sel: null, conf: null, val: '', unit: '', checked: false, hintN: 0, help: false, res: null };
        if (window.__rumboFis) window.__rumboFis.cur = cur; // para pruebas automáticas
        shown = now(); draw();
      }
      function ready() { return (cur.open ? st.val.trim() && st.unit.trim() : st.sel != null) && (!cfg.conf || st.conf != null); }
      function draw() {
        const q = cur.q, t = TOPIC[q.topic], pr = cfg.progress ? cfg.progress(results) : null;
        let body = qhead(q);
        if (cur.open) {
          body += `<div class="openans"><label class="vh" for="fv">Tu resultado</label><input id="fv" inputmode="decimal" autocomplete="off" placeholder="Número, p. ej. 6,0" value="${esc(st.val)}" ${st.checked ? 'disabled' : ''}>
            <label class="vh" for="fu">Unidad</label><input id="fu" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Unidad, p. ej. m/s" value="${esc(st.unit)}" style="width:min(150px,100%)" ${st.checked ? 'disabled' : ''}>
            <span class="unitwant">Escribe el número y la unidad.</span></div>`;
          if (!st.checked) body += `<p class="small" style="margin:8px 0 0"><button class="linkbtn" id="tomc">Prefiero ver opciones</button></p>`;
        } else {
          body += `<div class="opts">${cur.order.map((oi, i) => {
            let cls = '';
            if (st.checked && cfg.immediate) { if (oi === q.c) cls = 'ok'; else if (st.sel === oi) cls = 'bad'; } else if (st.sel === oi) cls = 'sel';
            const res = cls === 'ok' ? `<span class="res">${icon('check')}Correcta</span>` : cls === 'bad' ? `<span class="res">${icon('x')}Tu respuesta</span>` : '';
            return `<button class="opt ${cls}" data-o="${oi}" ${st.checked ? 'disabled' : ''}${cls === 'sel' ? ' aria-pressed="true"' : ''}><span class="l">${LETTERS[i]}</span><span>${mq(q, q.o[oi])}</span>${res}</button>`;
          }).join('')}</div>`;
        }
        if (cfg.conf && !st.checked) body += `<div class="cri" role="group" aria-labelledby="crl"><p id="crl"><b>¿Qué tan seguro estás de tu respuesta?</b></p><div class="seg">${[1, 2, 3, 4, 5].map(k => `<button id="cf${k}" data-cf="${k}" aria-pressed="${st.conf === k}">${k}</button>`).join('')}</div><div class="lbls"><span>1 · adiviné</span><span>5 · totalmente seguro</span></div></div>`;
        if (cfg.hints && st.hintN) body += `<div class="hints">${(q.hints || []).slice(0, st.hintN).map((h, i) => `<div class="notice info"><b>Pista ${i + 1} · ${HN[i] || ''}:</b> ${mq(q, String(h).replace(/^\s*(Principio|Planteamiento|Despeje)\s*:\s*/i, ''))}</div>`).join('')}</div>`;
        if (st.checked && cfg.immediate) {
          const r = st.res;
          body += `<div class="feedback ${r.ok ? 'ok' : 'bad'}" tabindex="-1"><b>${r.ok ? '¡Correcto!' : r.idk ? 'Está bien no saber: así aprendes.' : 'No es correcta.'}</b>${r.msg ? ' ' + mq(q, r.msg) : ''}
            ${!r.ok && cur.open ? `<p class="small" style="margin:6px 0 0">Respuesta: <b>${mq(q, q.o[q.c])}</b></p>` : ''}
            ${!r.ok && r.conf >= HI && !r.idk ? '<p class="small" style="margin:6px 0 0">Respondiste con mucha seguridad: eso indica una <b>concepción errónea</b>, la prioridad número uno para corregir.</p>' : ''}
            ${!r.ok && r.mis ? misBox(r.mis) : ''}${r.micro ? microBox(r.micro) : ''}${msol(q)}</div>`;
        }
        const nxtLabel = cfg.nextLabel ? cfg.nextLabel(results) : 'Siguiente';
        const btns = !st.checked
          ? `<button class="btn primary" id="chk" ${ready() ? '' : 'disabled'}>${cfg.immediate ? 'Comprobar' : 'Responder'}</button>
             ${cfg.hints && st.hintN < (q.hints || []).length ? `<button class="btn" id="hint">Pista ${st.hintN + 1} de ${(q.hints || []).length}</button>` : ''}
             ${cfg.idk ? '<button class="btn" id="idk">No lo sé</button>' : ''}`
          : `<button class="btn primary" id="next">${nxtLabel}</button>`;
        setView(`${backLink(cfg.back, cfg.backLabel || 'Salir')}
          <div class="row" style="gap:8px"><span class="tag fis">Física</span><span class="muted small">${esc(cfg.title)}${pr ? ` · ${pr[0]} de ${pr[1]}` : ''}</span>${cfg.tagLine ? cfg.tagLine(cur.it, q) : ''}<span class="spacer"></span>${dots(q.d, 3, 'Dificultad')}</div>
          ${pr ? `<div class="bar fis" style="margin:12px 0 24px" role="progressbar" aria-label="Avance" aria-valuemin="0" aria-valuemax="${pr[1]}" aria-valuenow="${pr[0] - 1}"><i style="width:${(pr[0] - 1) / pr[1] * 100}%"></i></div>` : '<div style="height:16px"></div>'}
          <div class="card${st.anim ? ' just' : ''}"><p class="small muted" style="margin:0 0 8px">${esc(tname(t.id))}${q.tipo ? ' · ' + esc(q.tipo) : ''}</p>${body}
            <div class="row" style="margin-top:16px">${btns}</div>
            ${!st.checked && cfg.hints ? '<p class="small muted" style="margin:12px 0 0">Las pistas van en orden: principio, planteamiento y despeje. Usarlas está bien; ese ejercicio cuenta como práctica guiada.</p>' : ''}
            ${!st.checked && !cfg.immediate ? '<p class="small muted" style="margin:12px 0 0">Las respuestas correctas se ven al final.</p>' : ''}</div>`);
        bind();
      }
      function bind() {
        app().querySelectorAll('.opt').forEach(b => b.onclick = () => { st.sel = +b.dataset.o; draw(); });
        app().querySelectorAll('[data-cf]').forEach(b => b.onclick = () => { st.conf = +b.dataset.cf; draw(); });
        const fv = $('#fv'), fu = $('#fu'), upd = () => { st.val = fv.value; st.unit = fu.value; const c = $('#chk'); if (c) c.disabled = !ready(); };
        if (fv && !st.checked) { fv.oninput = upd; fu.oninput = upd; }
        const on = (id, fn) => { const el = $('#' + id); if (el) el.onclick = fn; };
        on('chk', () => { if (ready()) check(false); });
        on('idk', () => { st.conf = st.conf || 1; check(true); });
        on('hint', () => { st.hintN++; st.help = true; st.anim = true; draw(); st.anim = false; });
        on('tomc', () => { cur.open = false; draw(); });
        on('next', load);
      }
      function check(idk) {
        const q = cur.q, it = cur.it, f = F();
        let ok, msg = '', mis = null;
        if (idk) ok = false;
        else if (cur.open) { const r = checkOpen(q, st.val, st.unit); ok = r.ok; msg = r.msg; mis = r.mis || (r.bad === 'unidad' ? 'unidad' : null); }
        else { ok = st.sel === q.c; mis = !ok && st.sel != null ? q.mis[st.sel] : null; }
        const conf = idk ? 1 : st.conf || 3;
        const res = { qid: it.qid, seed: it.seed, key: q.key, t: q.topic, d: q.d, kind: q.kind, ok, conf, cri: CRI(ok, conf), mis, idk, help: st.help, sel: idk ? null : cur.open ? 'open' : st.sel, open: cur.open, val: st.val, unit: st.unit, tag: it.tag, ms: now() - shown, msg };
        if (!idk && mis) noteMis(mis, conf, q.topic);
        if (cfg.record !== false && !(idk && cfg.recMode === 'diag')) record(it.qid, ok, { mode: cfg.recMode || 'practice', help: st.help, ms: res.ms, seed: it.seed, cat: idk ? 'desconocimiento' : '' });
        // Microlección: dos fallos seguidos del mismo tipo de ejercicio.
        const prev = results.length ? results[results.length - 1] : null;
        if (!ok && prev && !prev.ok && prev.qid === it.qid && Q[it.qid].micro) res.micro = Q[it.qid].micro;
        results.push(res);
        if (cfg.onAnswer) cfg.onAnswer(res, it, results);
        void f;
        if (!cfg.immediate) return load();
        st.checked = true; st.res = res; st.anim = true; draw(); st.anim = false;
        const fb = app().querySelector('.feedback'); if (fb) { fb.focus({ preventScroll: true }); fb.scrollIntoView({ block: 'nearest' }); }
      }
      function key(e) {
        if (finished || !cur || e.target.tagName === 'INPUT') return;
        const k = e.key.toUpperCase();
        if (!st.checked && !cur.open && LETTERS.slice(0, cur.order.length).includes(k)) { st.sel = cur.order[LETTERS.indexOf(k)]; draw(); }
        else if (!st.checked && cfg.conf && /^[1-5]$/.test(e.key)) { st.conf = +e.key; draw(); }
        else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A') { if (!st.checked && ready()) check(false); else if (st.checked) load(); }
      }
      const app = A.app;
      document.addEventListener('keydown', key);
      A.setCleanup(() => document.removeEventListener('keydown', key));
      load();
    }
    const listNext = items => { let k = 0; return () => items[k++] || null; };

    // Revisión al final de un test (sin corrección inmediata).
    function review(results) {
      return `<div class="card flush">${results.map(r => {
        const q = inst(r.qid, r.seed), st = r.ok ? ['ok', 'check', 'Correcta'] : r.idk ? ['blank', 'minus', 'No lo sé'] : ['bad', 'x', 'Incorrecta'];
        const yours = r.idk ? '' : r.open ? `Tu respuesta: ${esc(r.val)} ${esc(r.unit)} · ` : r.sel != null && !r.ok ? 'Tu respuesta: ' + mq(q, q.o[r.sel]) + ' · ' : '';
        return `<div class="topic static"><span class="mark ${st[0]}">${icon(st[1])}<span class="vh">${st[2]}</span></span>
          <div class="t"><div class="small muted">${esc(tname(r.t))} · ${criPill(r.cri)} <span class="small">certeza ${r.conf}</span></div><div>${mq(q, q.q)}</div>${q.qk ? `<div class="small muted">${mq(q, q.qk)}</div>` : ''}${qfig(q)}
          <div class="small muted">${yours}Correcta: <b>${mq(q, q.o[q.c])}</b></div>
          ${!r.ok && r.mis ? misBox(r.mis) : ''}${r.ok ? '' : `<details class="small"><summary>Ver la solución</summary>${msol(q)}</details>`}</div></div>`;
      }).join('')}</div>`;
    }
    const scoreOf = rs => { const n = rs.length, ok = rs.filter(r => r.ok).length; return { n, ok, pct: n ? Math.round(ok / n * 100) : 0, hiWrong: rs.filter(r => !r.ok && !r.idk && r.conf >= HI) }; };

    // ---------- Página de la materia ----------
    EXT.materia = sid => {
      const r = route(), next = r.length ? r[0] : null, inR = new Set(r.map(x => x.tid)), nb = r.filter(x => x.kind === 'base').length;
      const status = t => {
        if (t.pending) return 'Contenido en preparación';
        if (done(t.id)) return howDone(t.id);
        if (F().reopen[t.id] && A.S.passed[t.id]) return 'Reabierto: ' + (F().why[t.id] || 'conviene repasarlo');
        if (t.base && !inR.has(t.id)) return placeP(t.id) ? '' : 'Opcional: el diagnóstico no la pidió';
        const s = ST(t.id), k = [1, 2, 3, 4, 5, 6, 7].filter(i => stepDone(t.id, i)).length;
        return k ? `${k} de 7 pasos hechos` : inR.has(t.id) ? 'En tu ruta' : '';
      };
      const row = (t) => {
        const m = mastery(t.id), d = done(t.id);
        return `<div class="topic${next && t.id === next.tid ? ' next' : ''}" tabindex="0" role="link" data-t="${t.id}"><span class="num">${t.codigo}</span>
          <div class="t"><b>${esc(t.title)}</b><div class="status ${d ? 'dom' : ''}">${next && t.id === next.tid ? '<b>Siguiente en tu ruta</b> · ' : ''}${esc(status(t))} ${d ? '' : pill(t.id)}</div></div>${dots(m.level)}</div>`;
      };
      const unitBox = nv => {
        const ts = nv.topics.map(id => TOPIC[id]).filter(t => !t.pending), ok = ts.filter(t => done(t.id)).length, all = ok === ts.length;
        const ue = (F().unit[nv.id] || []).slice(-1)[0];
        const btns = [];
        if (!all) btns.push(`<a class="btn small" href="#/exo/${nv.id}">Exonerar ${isUnit(nv) ? 'la unidad' : 'el nivel'}</a>`);
        if (isUnit(nv)) btns.push(all ? `<a class="btn small ${ue ? '' : 'primary'}" href="#/unidad/${nv.id}">${ue ? 'Repetir el examen de la unidad' : 'Examen de la unidad'}</a>` : `<span class="small muted">Examen de la unidad: al completar sus subtemas</span>`);
        return `<h2>${esc(nv.name)} <span class="small muted">· ${ok} de ${ts.length} listos</span></h2><p class="small muted" style="margin-top:-4px">${esc(nv.desc || '')}</p>
          ${ue ? `<p class="small">Último examen de la unidad: <b>${ue.post} %</b>${ue.g != null ? ` · ganancia normalizada g = <b class="gain">${L.t(Math.round(ue.g * 100) / 100)}</b>` : ''} (${fmtDate(ue.ts)}).</p>` : ''}
          <div class="card flush">${ts.map(row).join('')}</div><div class="row" style="margin-top:8px">${btns.join('')}</div>`;
      };
      const nT = next ? TOPIC[next.tid] : null;
      const hero = nT ? `<div class="card hero"><h3>Tu ruta: ${plural(r.length, 'subtema', 'subtemas')} por delante${nb ? ` (${nb === 1 ? "1 es una herramienta" : nb + " son herramientas"})` : ''}</h3>
          <p class="muted">Rumbo ordenó Física con el mapa de prerrequisitos y tu diagnóstico. Si un subtema te parece fácil, haz su test para saltarlo.</p>
          <p style="margin:12px 0 4px"><b>Siguiente: ${esc(tname(nT.id))}</b></p>
          <div class="row"><a class="btn light" href="#/tema/${nT.id}">Ir al subtema</a><a class="btn ghost" href="#/prueba/${nT.id}">Hacer test para saltar este tema</a></div>
          <ol class="route small">${r.slice(1, 6).map(x => `<li><a href="#/tema/${x.tid}">${esc(tname(x.tid))}</a>${x.kind === 'base' ? ' · herramienta' : x.kind === 'rapida' ? ' · dominado en el diagnóstico' : ''}</li>`).join('')}${r.length > 6 ? `<li class="more">y ${r.length - 6} más</li>` : ''}</ol></div>`
        : `<div class="card hero"><h3>¡Completaste tu ruta de Física!</h3><p class="muted">Todos los subtemas están aprobados. Sigue con los repasos y haz simulacros EPN para comprobarlo con tiempo real.</p></div>`;
      setView(`${backLink('#/materias', 'Materias')}<h1>${sw(FS)}Física</h1><p class="sub">${esc(FS.desc)}</p>
        ${matFirst() ? `<div class="notice info">Matemática va primero: es habilitante y todavía no llegas a nivel 3. Rumbo te propone cerca de 70 % del tiempo para Matemática y 30 % para Física.</div>` : ''}
        <div class="row" style="margin-bottom:16px"><button class="btn" id="fsim">Simulacro EPN de Física (${T.examen.preguntas} preguntas, ${T.examen.minutos} min)</button><button class="btn" id="mini">Mini simulacro</button><button class="btn" data-diag="fis">Repetir el diagnóstico</button></div>
        ${hero}${NIV.map(unitBox).join('')}
        <p class="small muted" style="margin-top:16px">Cada subtema tiene 8 pasos: clase, ejemplos, preguntas conceptuales, práctica guiada, práctica independiente en 3 niveles, errores frecuentes, test (apruebas con ${UM.pruebaSubtema} %) y repasos a los ${REV.join(', ')} días. El test para saltar un tema pide ${UM.exoneracion} % y ninguna respuesta incorrecta dada con certeza alta. Temario: guía EPN ${esc(T.version)}.</p>`);
      A.app().querySelectorAll('[data-t]').forEach(el => { el.onclick = () => go('#/tema/' + el.dataset.t); el.onkeydown = e => { if (e.key === 'Enter') go('#/tema/' + el.dataset.t); }; });
      $('#fsim').onclick = startFisSim; $('#mini').onclick = () => A.startMini('fis');
      A.app().querySelectorAll('[data-diag]').forEach(b => b.onclick = () => EXT.startDiag('fis'));
    };
    function startFisSim() {
      A.startExam({ kind: 'mini', fsim: true, subj: 'fis', name: 'Simulacro EPN de Física', sections: [A.makeSection('fis', T.examen.preguntas, T.examen.minutos, 200)] });
    }

    // ---------- Página de un subtema: los 8 pasos ----------
    function stepDone(tid, k) {
      const s = ST(tid), ro = F().reopen[tid] || 0, ok = x => x && x > ro;
      if (k === 5) return !!(s.lv && ok(s.lv[1]) && ok(s.lv[2]) && ok(s.lv[3]));
      if (k === 7) return !!(s.test && s.test.pass && s.test.ts > ro);
      if (k === 8) { const r = F().rev[tid]; return !!(r && r.box >= REV.length); }
      return ok(s['d' + k]);
    }
    function curStep(tid) {
      if (done(tid)) return 8;
      const p = placeP(tid), from = p === 'guiada' ? 3 : 1;
      for (let k = from; k <= 7; k++) if (!stepDone(tid, k)) return k;
      for (let k = 1; k <= 7; k++) if (!stepDone(tid, k)) return k;
      return 7;
    }
    function exampleHTML(t, e, i) {
      let q;
      if (e && e.static) { const x = e.static; q = { tex: true, q: x.q, qk: [x.g ? `Usa $g = ${x.g === 9.8 ? '9{,}8' : '10'}\\un{m/s^2}$.` : '', x.conv].filter(Boolean).join(' '), fig: x.fig, s: x.sol }; }
      else { const qid = t.id + '-' + (e[0] + 1); if (!Q[qid]) return ''; q = inst(qid, e[1]); }
      return `<div class="card lesson"><h3>Ejemplo ${i + 1}</h3>${qhead(q)}${q.o && q.o.length && !q.num ? `<p class="small">Respuesta: <b>${mq(q, q.o[q.c])}</b></p>` : ''}${msol(q)}</div>`;
    }
    EXT.tema = tid => {
      const t = TOPIC[tid], m = mastery(tid), nv = nivelOf(tid), d = done(tid), cs = curStep(tid), s = ST(tid);
      if (t.pending) { setView(`${backLink('#/materia/fis', 'Física')}<h1>${esc(tname(tid))}</h1><div class="card empty">Este subtema está en el temario pero su contenido todavía está en preparación.</div>`); return; }
      const wp = (t.prereq || []).filter(p => TOPIC[p] && !done(p) && (TOPIC[p].base ? needTool(p) : true));
      const ro = F().reopen[tid] && A.S.passed[tid] && F().reopen[tid] > A.S.passed[tid].ts;
      let note = '';
      if (d) note = `<div class="notice info">${esc(howDone(tid))}. Ya no está en tu ruta; volverá en tus repasos para que no se olvide.</div>`;
      else if (ro) note = `<div class="notice">Este subtema se reabrió: ${esc(F().why[tid] || 'fallaste en un repaso o simulacro')}. Repasa la clase y vuelve a aprobar el test.</div>`;
      else if (placeP(tid) === 'domina') note = `<div class="notice info">En el diagnóstico dominaste este subtema. Haz el test para saltarlo; la clase queda aquí por si la necesitas.</div>`;
      if (!d && wp.length) note += `<div class="notice">Este subtema usa ${wp.map(p => `<a href="#/tema/${p}">${esc(tname(p))}</a>`).join(', ')}, que todavía no completas. Puedes seguir, pero te conviene hacerlo antes.</div>`;
      if (t.base && !d && !needTool(tid) && !placeP(tid)) note += `<div class="notice info">Herramienta opcional: el diagnóstico no la pidió. Está aquí por si la quieres repasar.</div>`;
      const wait = exoWait(tid, [tid]);
      const skip = `<div class="card skipcard"><div><h3>¿Ya dominas este subtema?</h3><p class="small muted">Test para saltarlo: 8 preguntas nuevas (una conceptual, una de gráfica o diagrama y un problema de varios pasos, como mínimo), sin pistas y con tu nivel de certeza. Apruebas con ${UM.exoneracion} % y ninguna respuesta incorrecta dada con certeza alta.</p>${wait ? `<p class="small">Podrás intentarlo otra vez en ${hrs(wait)} o después de practicar este subtema.</p>` : ''}</div>
        ${wait ? `<button class="btn" disabled>Hacer test para saltar este tema</button>` : `<a class="btn" href="#/prueba/${tid}">Hacer test para saltar este tema</a>`}</div>`;
      const rv = F().rev[tid];
      const STEPS = [
        [1, 'Clase tipo pizarra', 'La idea, la ley, cuándo usarla y cuándo no, y las unidades.', `<button class="btn small" data-open="s1">Ver la clase</button>`],
        [2, 'Ejemplos resueltos', `${t.ej.length} ejemplos paso a paso: datos, principio, despeje, sustitución y verificación.`, `<button class="btn small" data-open="s2">Ver ejemplos</button>`],
        [3, 'Preguntas conceptuales', 'Para descubrir ideas erróneas. Indicas qué tan seguro estás.', `<a class="btn small" href="#/practica/${tid}/concepto">Responder</a>`],
        [4, 'Práctica guiada', 'Con pistas en orden (principio → planteamiento → despeje) y respuesta abierta.', `<a class="btn small" href="#/practica/${tid}/guiada">Practicar con pistas</a>`],
        [5, 'Práctica independiente', '3 niveles de 5 ejercicios (15 en total). Si vas perfecto, aceleras.', `<span class="row" style="gap:6px">${[1, 2, 3].map(k => `<a class="btn small ${s.lv && s.lv[k] > (F().reopen[tid] || 0) ? '' : ''}" href="#/practica/${tid}/n${k}">${s.lv && s.lv[k] > (F().reopen[tid] || 0) ? icon('check') : ''}Nivel ${k}</a>`).join('')}</span>`],
        [6, 'Errores frecuentes', 'Los errores que más se cometen en este subtema.', `<button class="btn small" data-open="s6">Ver errores</button>`],
        [7, 'Test del subtema', `10 preguntas, sin pistas. Apruebas con ${UM.pruebaSubtema} %.`, `<a class="btn small ${cs === 7 ? 'primary' : ''}" href="#/practica/${tid}/test">${s.test ? 'Repetir el test' : 'Hacer el test'}</a>`],
        [8, 'Repaso espaciado', `A los ${REV.join(', ')} días, mezclado con otros subtemas.`, rv ? `<span class="small muted">${rv.box >= REV.length ? 'Repasos completos' : rv.due <= now() ? '<a class="btn small" href="#/frepaso">Repasar hoy</a>' : 'Próximo: ' + relDay(rv.due)}</span>` : `<span class="small muted">Se activa al aprobar</span>`]
      ];
      const stepsHTML = `<ol class="steps card flush" aria-label="Pasos del subtema">${STEPS.map(([k, ti, de, btn]) => `<li class="${stepDone(tid, k) ? 'done' : ''}${k === cs && !d ? ' cur' : ''}"><span class="sn">${stepDone(tid, k) ? icon('check') : k}</span><div class="st"><b>${ti}</b><span class="small muted">${de}</span></div>${btn}</li>`).join('')}</ol>`;
      const sec = (id, title, html, k, nextTxt) => `<details class="card lesson" id="${id}" ${k === cs && !d ? 'open' : ''}><summary><h3 style="display:inline">${title}</h3></summary>${html}
        <div class="row" style="margin-top:16px"><button class="btn ${stepDone(tid, k) ? '' : 'primary'}" data-mark="${k}">${stepDone(tid, k) ? 'Listo ✓' : nextTxt}</button></div></details>`;
      setView(`${backLink('#/materia/fis', 'Física')}
        <h1>${esc(t.title)}</h1><p class="meta" style="margin-bottom:16px">${sw(FS)}Física · ${esc(nv.name)} · subtema ${t.codigo} · ≈&nbsp;${t.minutes}&nbsp;min · nivel ${m.level}/5 ${pill(tid)}</p>
        ${note}${skip}
        <h2>Tus 8 pasos</h2>${stepsHTML}
        <div class="card lesson"><h3>Al terminar podrás</h3><ul>${t.objetivo.map(o => `<li>${L.tex(o)}</li>`).join('')}</ul></div>
        ${sec('s1', '1 · Clase', L.tex(t.teoria, true), 1, 'Entendí la clase: ver los ejemplos')}
        ${sec('s2', '2 · Ejemplos resueltos', t.ej.map((e, i) => exampleHTML(t, e, i)).join(''), 2, 'Listo: preguntas conceptuales')}
        ${sec('s6', '6 · Errores frecuentes', `<ul>${t.errores.map(o => `<li>${L.tex(o)}</li>`).join('')}</ul>`, 6, 'Entendido')}`);
      A.app().querySelectorAll('[data-open]').forEach(b => b.onclick = () => { const el = $('#' + b.dataset.open); el.open = true; el.scrollIntoView({ block: 'start' }); });
      A.app().querySelectorAll('[data-mark]').forEach(b => b.onclick = () => {
        const k = +b.dataset.mark; ST(tid)['d' + k] = now(); A.S.lessons[tid] = A.S.lessons[tid] || now(); save();
        if (k === 1) { EXT.tema(tid); const el = $('#s2'); if (el) { el.open = true; el.scrollIntoView({ block: 'start' }); } }
        else if (k === 2) go('#/practica/' + tid + '/concepto');
        else { EXT.tema(tid); }
      });
    };

    // ---------- Práctica: conceptual, guiada, independiente (3 niveles) y test del subtema ----------
    const after = (tid, title, sub, html, primary) => {
      const r = route(), nx = r.find(x => x.tid !== tid);
      setView(`<h1>${title}</h1><p class="sub">${sub}</p>${html}
        <div class="row" style="margin-top:16px">${primary || `<a class="btn primary" href="#/tema/${tid}">Volver al subtema</a>`}${nx && done(tid) ? `<a class="btn" href="#/tema/${nx.tid}">Seguir con ${esc(TOPIC[nx.tid].title)}</a>` : ''}<a class="btn" href="#/hoy">Hoy</a></div>`);
      enterView();
    };
    EXT.practica = (tid, mode) => {
      const t = TOPIC[tid];
      if (t.pending) return go('#/tema/' + tid);
      if (!mode) mode = curStep(tid) === 3 ? 'concepto' : curStep(tid) <= 4 ? 'guiada' : 'n' + ([1, 2, 3].find(k => !(ST(tid).lv || {})[k]) || 3);
      const back = '#/tema/' + tid, s = ST(tid);
      if (mode === 'concepto') {
        const used = [], items = [1, 2, 2, 3].map(d => { const id = pickQ(tid, { kinds: ['concepto', 'grafica'], d, avoid: used }); used.push(id); return mk(id); });
        return runSession({ title: 'Preguntas conceptuales · ' + t.title, back, next: listNext(items), immediate: true, conf: true, idk: true, progress: r => [r.length + 1, items.length], nextLabel: r => (r.length < items.length ? 'Siguiente' : 'Ver resumen'),
          onDone: rs => { s.d3 = now(); markPrac(tid); save(); const sc = scoreOf(rs); after(tid, 'Preguntas conceptuales', `${sc.ok} de ${sc.n} correctas`, sc.hiWrong.length ? `<div class="notice">Respondiste ${plural(sc.hiWrong.length, 'pregunta', 'preguntas')} con mucha seguridad y sin acertar: son ideas a corregir. Las verás como misión en Hoy.</div>` : `<div class="card"><p class="muted">Siguiente paso: la práctica guiada, con pistas y respuesta abierta.</p></div>`, `<a class="btn primary" href="#/practica/${tid}/guiada">Práctica guiada</a>`); } });
      }
      if (mode === 'guiada') {
        const used = [], items = [1, 2, 2, 3].map(d => { const id = pickQ(tid, { open: true, d, avoid: used }); used.push(id); return mk(id); });
        return runSession({ title: 'Práctica guiada · ' + t.title, back, next: listNext(items), immediate: true, hints: true, open: true, idk: true, progress: r => [r.length + 1, items.length], nextLabel: r => (r.length < items.length ? 'Siguiente' : 'Ver resumen'),
          onDone: rs => { s.d4 = now(); markPrac(tid); save(); const sc = scoreOf(rs); after(tid, 'Práctica guiada', `${sc.ok} de ${sc.n} correctas${rs.some(r => r.help) ? ' (con pistas)' : ''}`, `<div class="card"><p class="muted">Siguiente paso: la práctica independiente, en 3 niveles y sin pistas.</p></div>`, `<a class="btn primary" href="#/practica/${tid}/n1">Nivel 1</a>`); } });
      }
      const lv = { n1: 1, n2: 2, n3: 3 }[mode];
      if (lv) {
        // 5 ejercicios del nivel. Tras un fallo, el siguiente es otra instancia del mismo tipo; si vuelve a fallar,
        // aparece una microlección. Tres aciertos seguidos con certeza alta → aceleras (el nivel queda aprobado).
        // En el nivel 3 uno de los ejercicios es intercalado: de un subtema anterior que ya completaste.
        const inter = lv === 3 ? shuffle([...prereqClosure(tid)].filter(p => done(p) && !TOPIC[p].base))[0] : null;
        const used = []; let accel = false;
        const next = rs => {
          const scored = rs.length, last = rs[rs.length - 1];
          if (scored >= 3 && rs.slice(0, 3).every(r => r.ok && r.conf >= HI) && rs.length === 3) { accel = true; return null; }
          if (scored >= 8 || (scored >= 5 && !(last && !last.ok && rs.filter(r => r.qid === last.qid).length < 3))) return null;
          if (last && !last.ok && rs.filter(r => r.qid === last.qid).length < 3 && last.t === tid) return mk(last.qid);
          if (inter && scored === 3) return mk(pickQ(inter, { d: 2 }), { tag: 'inter' });
          const id = pickQ(tid, { d: lv, avoid: used }); used.push(id); return mk(id);
        };
        return runSession({ title: `Práctica independiente · nivel ${lv} · ${t.title}`, back, next, immediate: true, conf: true, open: true, idk: true, progress: r => [Math.min(r.length + 1, 5), 5],
          tagLine: it => (it.tag === 'inter' ? `<span class="tag">Intercalado: ${esc(TOPIC[Q[it.qid].topic].title)}</span>` : ''),
          onDone: rs => {
            markPrac(tid);
            const own = rs.filter(r => r.t === tid), sc = scoreOf(rs), pass = accel || sc.pct >= 80;
            if (pass) { s.lv = s.lv || {}; s.lv[lv] = now(); if ([1, 2, 3].every(k => s.lv[k])) s.d5 = now(); }
            save();
            const nextBtn = pass ? (lv < 3 ? `<a class="btn primary" href="#/practica/${tid}/n${lv + 1}">Nivel ${lv + 1}</a>` : `<a class="btn primary" href="#/tema/${tid}">Errores frecuentes y test</a>`) : `<a class="btn primary" href="#/practica/${tid}/n${lv}">Otra ronda del nivel ${lv}</a>`;
            after(tid, accel ? '¡Aceleras!' : pass ? `Nivel ${lv} aprobado` : `Nivel ${lv}: todavía no`, `${sc.ok} de ${sc.n} correctas${own.length !== rs.length ? ' (incluye un ejercicio intercalado)' : ''}`,
              `<div class="card">${accel ? '<p>Acertaste los tres primeros con certeza alta: el nivel queda aprobado y pasas al siguiente.</p>' : pass ? '<p class="muted">Necesitabas 80 % (4 de 5).</p>' : '<p class="muted">Necesitas 80 % (4 de 5). Los fallos ya están en tu registro de errores y en repasos.</p>'}
              ${rs.some(r => r.micro) ? '<p class="small">Viste una microlección: repásala en el subtema que indica si el error se repite.</p>' : ''}</div>`, nextBtn);
          } });
      }
      if (mode === 'test') {
        const items = mixedSet(tid, 10, [1, 2, 2, 3, 2, 3, 2]);
        return runSession({ title: 'Test del subtema · ' + t.title, back, backLabel: 'Salir (no se guarda)', next: listNext(items), immediate: false, conf: true, idk: true, progress: r => [r.length + 1, items.length],
          onDone: rs => {
            const sc = scoreOf(rs), pass = sc.pct >= UM.pruebaSubtema;
            s.test = { pass, pct: sc.pct, ts: now() }; markPrac(tid);
            if (pass) { if (!F().rev[tid] || (F().reopen[tid] || 0) > 0) schedule(tid); delete F().why[tid]; }
            save();
            after(tid, pass ? '¡Aprobaste el test del subtema!' : 'Todavía no apruebas el test', `${t.title} · ${sc.ok} de ${sc.n} correctas (${sc.pct} %, necesitas ${UM.pruebaSubtema} %)`,
              `<div class="card ${pass ? 'unlocked' : ''}"><p class="small muted">${pass ? `El subtema queda completo. Volverá en repasos a los ${REV.join(', ')} días.` : 'Revisa abajo qué fallaste; la práctica independiente te va a ayudar. Puedes repetir el test cuando quieras: las preguntas serán otras.'}</p></div>
              <h2>Revisión</h2>${review(rs)}`);
          } });
      }
      go('#/tema/' + tid);
    };

    // ---------- Test para saltar un subtema (exoneración) ----------
    function exoIntro(title, sub, list, key, tids, back, start) {
      const wait = exoWait(key, tids), hist = (F().exo[key] || []).slice(-1)[0];
      setView(`${backLink(back, 'Volver')}<h1>${title}</h1><p class="sub">${sub}</p>
        <div class="card"><h3>Cómo funciona</h3><ul>${list}
          <li>Sin pistas y sin ver si acertaste hasta el final. En cada pregunta dices qué tan seguro estás (1 a 5).</li>
          <li><b>Apruebas con ${UM.exoneracion} % o más y ninguna respuesta incorrecta dada con certeza 4 o 5</b> (eso sería una concepción errónea).</li>
          <li>Si no apruebas, verás qué falló y podrás volver a intentarlo en ${UM.reintentoHoras} horas o después de practicar.</li>
          <li>Lo que saltes igual aparece en tus repasos y simulacros; si fallas allí, se reabre.</li></ul>
          ${hist ? `<p class="small muted">Último intento: ${hist.pct} % (${hist.pass ? 'aprobado' : 'no aprobado'}), ${fmtDateTime(hist.ts)}.</p>` : ''}
          ${wait ? `<p class="notice">Podrás intentarlo otra vez en ${hrs(wait)} o después de practicar.</p>` : `<div class="row"><button class="btn primary" id="go">Empezar</button><a class="btn" href="${back}">Mejor estudio primero</a></div>`}</div>`);
      const g = $('#go'); if (g) g.onclick = start;
    }
    EXT.prueba = tid => {
      const t = TOPIC[tid];
      if (t.pending) return go('#/tema/' + tid);
      exoIntro('Test para saltar el subtema', tname(tid), `<li>8 preguntas nuevas: al menos una conceptual, una de gráfica o diagrama y un problema de varios pasos.</li>`, tid, [tid], '#/tema/' + tid, () => {
        const items = mixedSet(tid, 8, [2, 3, 2, 3, 2]);
        runSession({ title: 'Test para saltar · ' + t.title, back: '#/tema/' + tid, backLabel: 'Salir (no se guarda)', next: listNext(items), immediate: false, conf: true, idk: true, recMode: 'test', progress: r => [r.length + 1, items.length],
          onDone: rs => {
            const sc = scoreOf(rs), pass = sc.pct >= UM.exoneracion && !sc.hiWrong.length, f = F();
            (f.exo[tid] = f.exo[tid] || []).push({ ts: now(), pct: sc.pct, pass });
            if (pass) { A.S.passed[tid] = { ts: now(), score: sc.ok + ' de ' + sc.n, exo: true }; schedule(tid); delete f.why[tid]; } else f.cool[tid] = now();
            save();
            const why = [];
            if (sc.pct < UM.exoneracion) why.push(`acertaste ${sc.pct} % y se necesita ${UM.exoneracion} %`);
            if (sc.hiWrong.length) why.push(`respondiste ${plural(sc.hiWrong.length, 'pregunta', 'preguntas')} con certeza alta y sin acertar`);
            after(tid, pass ? '¡Saltaste este subtema!' : 'Todavía no lo saltas', `${t.title} · ${sc.ok} de ${sc.n} correctas (${sc.pct} %)`,
              `<div class="card ${pass ? 'unlocked' : ''}"><p class="small muted">${pass ? `Quedó aprobado y sale de tu ruta. Volverá en repasos a los ${REV.join(', ')} días; si fallas allí o en un simulacro, se reabre.` : `No apruebas porque ${why.join(' y ')}. Puedes volver a intentarlo en ${UM.reintentoHoras} horas o después de practicar este subtema.`}</p></div>
              <h2>Revisión</h2>${review(rs)}`);
          } });
      });
    };
    // Exoneración de una unidad completa: 3 preguntas por subtema pendiente. Los subtemas que salen perfectos
    // (sin concepciones erróneas) se aprueban aunque la unidad no; si no apruebas, quedan habilitados solo los que fallaste.
    routes.exo = uid => {
      const nv = NIV.find(n => n.id === uid); if (!nv || !A.isUnlocked('fis')) return go('#/materia/fis');
      const pend = nv.topics.filter(id => TOPIC[id] && !TOPIC[id].pending && !done(id));
      if (!pend.length) { setView(`${backLink('#/materia/fis', 'Física')}<h1>${esc(nv.name)}</h1><div class="card empty">Ya completaste todos los subtemas de esta parte.</div>`); return; }
      // 3 preguntas por subtema; si quedan pocos subtemas, más por cada uno para que sean al menos 8.
      const per = Math.max(3, Math.ceil(8 / pend.length)), unidad = isUnit(nv) ? 'la unidad' : 'el nivel';
      exoIntro(`Exonerar ${unidad}`, nv.name, `<li>${pend.length * per} preguntas: ${per} por cada subtema pendiente (${pend.map(id => TOPIC[id].codigo).join(', ')}), con preguntas conceptuales, de gráficas o diagramas y problemas de varios pasos.</li>
          ${pend.length > 1 ? `<li>Los subtemas que respondas perfecto quedan aprobados aunque ${unidad === 'la unidad' ? 'la unidad' : 'el nivel'} no.</li>` : ''}`, uid, pend, '#/materia/fis', () => {
        const items = [];
        pend.forEach(tid => {
          if (per > 3) return items.push(...mixedSet(tid, per, [2, 3, 2, 3, 2]));
          const used = []; [['concepto', 2], ['fig', 2], ['pasos', 3]].forEach(([k, d]) => { const id = k === 'fig' ? pickQ(tid, { fig: true, d, avoid: used, strict: true }) : pickQ(tid, { kinds: [k], d, avoid: used, strict: true }); used.push(id); items.push(mk(id)); });
        });
        const its = shuffle(items);
        runSession({ title: 'Exonerar ' + nv.name, back: '#/materia/fis', backLabel: 'Salir (no se guarda)', next: listNext(its), immediate: false, conf: true, idk: true, recMode: 'test', progress: r => [r.length + 1, its.length],
          onDone: rs => {
            const sc = scoreOf(rs), all = sc.pct >= UM.exoneracion && !sc.hiWrong.length, f = F(), ok = [], bad = [];
            pend.forEach(tid => { const x = rs.filter(r => r.t === tid); (all || (x.length && x.every(r => r.ok)) ? ok : bad).push(tid); });
            ok.forEach(tid => { A.S.passed[tid] = { ts: now(), score: 'unidad ' + sc.pct + ' %', exo: true, unit: uid }; schedule(tid); });
            (f.exo[uid] = f.exo[uid] || []).push({ ts: now(), pct: sc.pct, pass: all, ok, bad });
            if (!all) f.cool[uid] = now();
            save();
            setView(`<h1>${all ? `¡Exoneraste ${unidad}!` : 'Exoneración parcial'}</h1><p class="sub">${esc(nv.name)} · ${sc.ok} de ${sc.n} correctas (${sc.pct} %)</p>
              <div class="grid g2"><div class="card ${ok.length ? 'unlocked' : ''}"><h3>Aprobados (${ok.length})</h3><ul class="small">${ok.map(id => `<li>${esc(tname(id))}</li>`).join('') || '<li>Ninguno</li>'}</ul></div>
              <div class="card"><h3>Habilitados para estudiar (${bad.length})</h3><p class="small muted">${bad.length ? 'Solo estos quedan en tu ruta.' : ''}${sc.hiWrong.length ? ' Hubo respuestas incorrectas con certeza alta: revisa las ideas a corregir.' : ''}</p><ul class="small">${bad.map(id => `<li><a href="#/tema/${id}">${esc(tname(id))}</a></li>`).join('') || '<li>Ninguno</li>'}</ul></div></div>
              <h2>Revisión</h2>${review(rs)}<div class="row" style="margin-top:16px"><a class="btn primary" href="#/materia/fis">Ver mi ruta</a><a class="btn" href="#/hoy">Hoy</a></div>`);
            enterView();
          } });
      });
    };

    // ---------- Examen de unidad: re-diagnóstico y ganancia normalizada ----------
    routes.unidad = uid => {
      const nv = NIV.find(n => n.id === uid); if (!nv || !isUnit(nv) || !A.isUnlocked('fis')) return go('#/materia/fis');
      const ts = nv.topics.filter(id => TOPIC[id] && !TOPIC[id].pending), left = ts.filter(id => !done(id));
      if (left.length) { setView(`${backLink('#/materia/fis', 'Física')}<h1>Examen de ${esc(nv.name)}</h1><div class="card"><p>Se habilita al completar todos los subtemas de la unidad. Te faltan:</p><ul>${left.map(id => `<li><a href="#/tema/${id}">${esc(tname(id))}</a></li>`).join('')}</ul></div>`); return; }
      const pre = F().pre[uid];
      setView(`${backLink('#/materia/fis', 'Física')}<h1>Examen de ${esc(nv.name)}</h1><p class="sub">Vuelve a medir la unidad con preguntas nuevas, como un segundo diagnóstico.</p>
        <div class="card"><ul><li>${ts.length * 2} preguntas: 2 por subtema (una conceptual o de gráfica y un problema).</li><li>Sin pistas; con tu nivel de certeza.</li>
        <li>Al final se calcula tu <b>ganancia normalizada</b> $g = \\dfrac{\\text{después} - \\text{antes}}{100 - \\text{antes}}$, comparando con tu diagnóstico${pre ? ` (${pre.pct} % en esta unidad)` : ''}.</li></ul>
        <div class="row"><button class="btn primary" id="go">Empezar</button></div></div>`.replace(/\$g = [^$]+\$/, m => L.tex(m)));
      $('#go').onclick = () => {
        const items = [];
        ts.forEach(tid => { const a = pickQ(tid, { kinds: ['concepto', 'grafica'], d: 2 }); items.push(mk(a)); items.push(mk(pickQ(tid, { kinds: ['problema', 'pasos'], d: 3, avoid: [a] }))); });
        runSession({ title: 'Examen de ' + nv.name, back: '#/materia/fis', backLabel: 'Salir (no se guarda)', next: listNext(items), immediate: false, conf: true, idk: true, progress: r => [r.length + 1, items.length],
          onDone: rs => {
            const sc = scoreOf(rs), p0 = pre ? pre.pct : null, g = p0 != null && p0 < 100 ? (sc.pct - p0) / (100 - p0) : null, f = F();
            (f.unit[uid] = f.unit[uid] || []).push({ ts: now(), post: sc.pct, pre: p0, g });
            ts.forEach(tid => { const x = rs.filter(r => r.t === tid); if (x.length && x.every(r => !r.ok)) f.rev[tid] = { box: 0, due: startOfDay(now()) }; });
            save();
            const lvl = g == null ? '' : g >= 0.7 ? 'alta' : g >= 0.3 ? 'media' : 'baja';
            setView(`<h1>Examen de ${esc(nv.name)}</h1><p class="sub">${sc.ok} de ${sc.n} correctas · ${sc.pct} %</p>
              <div class="card hero"><h3>${p0 != null ? `Antes ${p0} % → ahora ${sc.pct} %` : `Resultado: ${sc.pct} %`}</h3>
              <p class="muted">${g != null ? `Ganancia normalizada g = <b class="gain">${L.t(Math.round(g * 100) / 100)}</b> (${lvl}). Es la fracción de lo que te faltaba que ya aprendiste: 0,3 a 0,7 es una ganancia media y más de 0,7, alta.` : 'No hay un diagnóstico previo de esta unidad para comparar.'}</p></div>
              ${rs.some(r => !r.ok) ? '<p class="small">Los subtemas con las dos preguntas falladas vuelven hoy a tus repasos.</p>' : ''}
              <h2>Revisión</h2>${review(rs)}<div class="row" style="margin-top:16px"><a class="btn primary" href="#/materia/fis">Ver mi ruta</a><button class="btn" id="fsim2">Simulacro EPN de Física</button></div>`);
            enterView(); $('#fsim2').onclick = startFisSim;
          } });
      };
    };

    // ---------- Repasos espaciados (1, 3, 7 y 14 días) con intercalado ----------
    routes.frepaso = () => {
      const due = dueRev().sort((a, b) => F().rev[a].due - F().rev[b].due).slice(0, 5);
      if (!due.length) return go('#/repasos');
      const per = due.map(tid => { const a = pickQ(tid, { d: 2 }); return [mk(a, { tag: tid }), mk(pickQ(tid, { d: 3, avoid: [a] }), { tag: tid })]; });
      // Intercalado: se alternan los subtemas (A, B, C, A, B, C) en vez de hacer uno por uno.
      const items = []; [0, 1].forEach(k => per.forEach(p => items.push(p[k])));
      runSession({ title: 'Repaso de Física', back: '#/repasos', next: listNext(items), immediate: true, conf: true, idk: true, recMode: 'review', record: true, progress: r => [r.length + 1, items.length], nextLabel: r => (r.length < items.length ? 'Siguiente' : 'Ver resumen'),
        onDone: rs => {
          const f = F(), lines = [];
          due.forEach(tid => {
            const x = rs.filter(r => r.tag === tid || r.t === tid), r = f.rev[tid], ok = x.every(y => y.ok);
            if (ok) { r.box++; r.due = r.box >= REV.length ? null : startOfDay(now()) + REV[r.box] * DAY; lines.push(`<li>${esc(tname(tid))}: ${r.due ? 'próximo repaso ' + relDay(r.due) : 'repasos completos'}</li>`); }
            else {
              r.box = 0; r.due = startOfDay(now()) + DAY;
              const bad = x.filter(y => !y.ok).length;
              if (done(tid) && bad * 2 >= x.length && (A.S.passed[tid] || ST(tid).test)) { reopen(tid, 'fallaste su repaso espaciado'); lines.push(`<li><b>${esc(tname(tid))}: se reabrió</b> y vuelve a tu ruta.</li>`); }
              else lines.push(`<li>${esc(tname(tid))}: vuelve mañana.</li>`);
            }
          });
          save();
          const sc = scoreOf(rs);
          setView(`<h1>Repaso terminado</h1><p class="sub">${sc.ok} de ${sc.n} correctas.</p><div class="card"><ul>${lines.join('')}</ul></div>
            <div class="row" style="margin-top:16px"><a class="btn primary" href="#/hoy">Volver a Hoy</a><a class="btn" href="#/materia/fis">Física</a></div>`);
          enterView();
        } });
    };
    EXT.repasosExtra = () => {
      if (!A.isUnlocked('fis')) return '';
      const all = Object.entries(F().rev).filter(([t, r]) => TOPIC[t] && r.due != null).sort((a, b) => a[1].due - b[1].due), due = all.filter(([, r]) => r.due <= now());
      if (!all.length) return '';
      return `<h2>Física: repasos espaciados</h2><div class="card"><p class="small muted">Cada subtema que completas vuelve a los ${REV.join(', ')} días, mezclado con otros. Si lo fallas, vuelve mañana; si lo saltaste con un test y lo fallas, se reabre.</p>
        ${due.length ? `<p><b>${plural(due.length, 'subtema', 'subtemas')} para hoy.</b></p><a class="btn primary" href="#/frepaso">Repasar Física</a>` : ''}
        <div class="tw"><table><tr><th>Subtema</th><th>Cuándo</th><th>Paso</th></tr>${all.slice(0, 12).map(([t, r]) => `<tr><td>${esc(tname(t))}</td><td>${relDay(r.due)}</td><td>${Math.min(r.box + 1, REV.length)} de ${REV.length}</td></tr>`).join('')}</table></div></div>`;
    };

    // ---------- Misión: corregir una concepción errónea ----------
    let misMap = null;
    function misQids(k) {
      if (!misMap) {
        misMap = {};
        FS.topics.forEach(t => t.qids.forEach(qid => { for (let sd = 1; sd <= 6; sd++) { let q; try { q = inst(qid, sd * 101); } catch (e) { continue; } (q.mis || []).forEach(m => { if (m) (misMap[m] = misMap[m] || new Set()).add(qid); }); } }));
      }
      return [...(misMap[k] || [])];
    }
    routes.idea = k => {
      if (!MIS[k] || !A.isUnlocked('fis')) return go('#/hoy');
      const m = F().misc[k] || {}, pool = misQids(k), tp = m.topic && TOPIC[m.topic] ? m.topic : null;
      setView(`${backLink('#/hoy', 'Hoy')}<h1>Misión: corrige una idea</h1><p class="sub">Respondiste con mucha seguridad algo que se basa en esta idea. Es lo primero que conviene corregir: una idea equivocada y segura bloquea todo lo que viene después.</p>
        <div class="card board"><h4>La idea equivocada</h4><p><b>«${esc(MIS[k].t)}»</b></p><h4>Lo que dice la física</h4><p>${L.tex(MIS[k].exp)}</p>${tp ? `<p class="small">Más en <a href="#/tema/${tp}">${esc(tname(tp))}</a>.</p>` : ''}</div>
        <div class="card"><h3>Comprueba que ya la corregiste</h3><p class="small muted">4 preguntas que suelen engañar con esta idea. Superas la misión con 3 de 4 y sin respuestas incorrectas dadas con certeza alta.</p>
        ${pool.length ? '<button class="btn primary" id="go">Empezar</button>' : '<p class="small">No hay preguntas cargadas para esta idea.</p>'}</div>`);
      const g = $('#go'); if (!g) return;
      g.onclick = () => {
        const items = shuffle(pool).slice(0, 4); while (items.length < 4 && pool.length) items.push(shuffle(pool)[0]);
        const its = items.map(id => mk(id));
        runSession({ title: 'Misión: ' + MIS[k].t, back: '#/hoy', next: listNext(its), immediate: true, conf: true, idk: true, progress: r => [r.length + 1, its.length], nextLabel: r => (r.length < its.length ? 'Siguiente' : 'Ver resultado'),
          onDone: rs => {
            const sc = scoreOf(rs), pass = sc.ok >= 3 && !sc.hiWrong.length, mm = F().misc[k] || (F().misc[k] = { n: 0, hi: 0 });
            if (pass) mm.resolved = now();
            save();
            setView(`<h1>${pass ? '¡Idea corregida!' : 'Todavía no'}</h1><p class="sub">${sc.ok} de ${sc.n} correctas</p><div class="card ${pass ? 'unlocked' : ''}"><p class="muted">${pass ? 'La misión sale de tu plan. Si la idea vuelve a aparecer con certeza alta, regresará.' : 'Relee la explicación y vuelve a intentarlo: las preguntas serán otras.'}</p></div>
              <div class="row" style="margin-top:16px"><a class="btn primary" href="#/hoy">Volver a Hoy</a>${pass ? '' : `<a class="btn" href="#/idea/${k}">Intentar otra vez</a>`}</div>`);
            enterView();
          } });
      };
    };

    // ---------- Hoy: misiones de Física ----------
    function simDue() {
      if (!A.isUnlocked('fis')) return null;
      const f = F(), last = f.lastSim || 0, doneAny = FS.topics.some(t => !t.base && done(t.id));
      if (!doneAny) return null;
      const unitDone = NIV.filter(n => !n.base && n.topics.every(id => done(id) || TOPIC[id].pending)).find(n => (f.unit[n.id] || []).some(u => u.ts > last));
      if (unitDone) return 'Terminaste ' + unitDone.name.split(' · ')[0] + ': toca comprobarlo con tiempo real.';
      if (now() - last >= 14 * DAY) return last ? 'Pasaron dos semanas desde tu último simulacro.' : 'Haz tu primer simulacro: muestra cómo te va con tiempo real.';
      return null;
    }
    EXT.hoyCards = canPrimary => {
      if (!A.isUnlocked('fis')) return [];
      const out = [], om = openMis(), dr = dueRev();
      let prim = canPrimary;
      const p = () => { const r = prim; prim = false; return r ? 'primary' : ''; };
      if (om.length) { const [k] = om[0]; out.push(`<div class="card mission"><h3>Corrige una idea: «${esc(MIS[k].t)}»</h3><p class="meta">${sw(FS)}Física · Misión prioritaria</p><p class="muted small">Respondiste con mucha seguridad algo que se basa en esta idea. Las concepciones erróneas van primero porque bloquean lo demás.</p><a class="btn ${p()}" href="#/idea/${k}">Corregir la idea</a></div>`); }
      if (dr.length) out.push(`<div class="card mission"><h3>Repaso de Física: ${plural(dr.length, 'subtema', 'subtemas')}</h3><p class="meta">${sw(FS)}Física · Repaso espaciado</p><p class="muted small">${dr.slice(0, 3).map(t => esc(TOPIC[t].title)).join(', ')}${dr.length > 3 ? '…' : ''}. Mezclados, para que el examen no te sorprenda.</p><a class="btn ${p()}" href="#/frepaso">Repasar</a></div>`);
      const ue = NIV.find(n => !n.base && n.topics.every(id => done(id) || TOPIC[id].pending) && !(F().unit[n.id] || []).length);
      if (ue) out.push(`<div class="card mission"><h3>Examen de ${esc(ue.name.split(' · ')[0])}</h3><p class="meta">${sw(FS)}Física · Re-diagnóstico</p><p class="muted small">Completaste la unidad. El examen mide cuánto mejoraste desde el diagnóstico (ganancia normalizada).</p><a class="btn ${p()}" href="#/unidad/${ue.id}">Hacer el examen</a></div>`);
      const sd = simDue();
      if (sd) out.push(`<div class="card mission"><h3>Simulacro EPN de Física</h3><p class="meta">${sw(FS)}Física · ${T.examen.preguntas} preguntas · ${T.examen.minutos} min</p><p class="muted small">${sd} Sin calculadora, como en la EPN. Lo que falles se reabre para repasarlo.</p><button class="btn ${p()}" data-fsim="1">Empezar el simulacro</button></div>`);
      return out;
    };
    EXT.hoyBind = () => { A.app().querySelectorAll('[data-fsim]').forEach(b => b.onclick = startFisSim); };

    // Después de un simulacro: se registra la fecha y se reabren los subtemas aprobados con menos de 50 %.
    EXT.afterExam = ex => {
      const secs = (ex.sections || []).filter(s => s.subj === 'fis' && s.submitted);
      if (!secs.length) return;
      const f = F(); f.lastSim = ex.finished || now();
      const st = {};
      secs.forEach(s => s.qids.forEach(id => { const q = inst(id, s.seeds && s.seeds[id]), t = q.topic; st[t] = st[t] || { ok: 0, n: 0 }; st[t].n++; if (s.answers[id] === q.c) st[t].ok++; }));
      const re = [];
      Object.entries(st).forEach(([t, v]) => {
        if (v.ok < v.n && f.rev[t]) { f.rev[t].box = 0; f.rev[t].due = startOfDay(now()) + DAY; }
        if (done(t) && v.n >= 2 && v.ok / v.n < 0.5 && !TOPIC[t].base) { reopen(t, 'en un simulacro acertaste menos de la mitad'); re.push(t); }
      });
      ex.reopened = re; save();
    };

    // ---------- Diagnóstico ----------
    // Parte A: herramientas (2 por herramienta; se saltan las aprobadas en Matemática). Parte B: una pregunta
    // conceptual o de gráfica por subtema. Parte C: dos problemas por subtema. Mínimo 3 preguntas por subtema.
    // Adaptativo: empieza en dificultad media; si aciertas sube, si fallas baja y revisa el prerrequisito.
    const MAIN = () => FS.topics.filter(t => !t.base && t.id !== 'f40' && !t.pending && t.qids.length).map(t => t.id);
    const TOOLS = () => FS.topics.filter(t => t.base && t.qids.length).map(t => t.id);
    EXT.diagSize = () => { const sk = TOOLS().filter(id => mathDone(TOPIC[id])).length, n = MAIN().length * T.diagnostico.itemsMinimosPorSubtema; return `${n + (TOOLS().length - sk) * T.diagnostico.itemsHerramientas}`; };
    function newDiag() {
      const tools = TOOLS(), main = MAIN(), skipped = tools.filter(id => mathDone(TOPIC[id])), plan = [];
      tools.filter(id => !skipped.includes(id)).forEach(t => { for (let i = 0; i < T.diagnostico.itemsHerramientas; i++) plan.push({ p: 'A', t }); });
      main.forEach(t => plan.push({ p: 'B', t }));
      main.forEach(t => { for (let i = 1; i < T.diagnostico.itemsMinimosPorSubtema; i++) plan.push({ p: 'C', t }); });
      return { id: 'dg' + now(), subj: 'fis', mode: 'fis', plan, pos: 0, items: [], skipped, checked: [], started: now(), active: 0, intro: true };
    }
    EXT.startDiag = () => {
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
    EXT.diagnostico = () => {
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
    EXT.resultado = ex => {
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
        ${misc.length ? `<h2>Concepciones erróneas detectadas</h2><div class="card">${misc.map(([k, m]) => `<div class="misc"><b>${esc(MIS[k].t)}</b>${m.hi ? ' <span class="pill teo">con certeza alta</span>' : ''}<br>${L.tex(MIS[k].exp)}${m.hi ? `<div style="margin-top:8px"><a class="btn small" href="#/idea/${k}">Corregir esta idea</a></div>` : ''}</div>`).join('')}</div>` : ''}
        <h2>Nivel por subtema</h2><div class="card"><div class="tw"><table class="report"><tr><th>Subtema</th><th>Aciertos</th><th>Ubicación</th><th>Respuestas (✓/✗ y certeza)</th></tr>${rows}</table></div></div>
        <h2>Tu plan</h2><div class="card"><ol class="small">${r.slice(0, 10).map(x => `<li><a href="#/tema/${x.tid}">${esc(tname(x.tid))}</a> · ${x.kind === 'base' ? 'herramienta' : x.kind === 'rapida' ? 'hacer el test para saltarlo' : placeP(x.tid) === 'teoria' ? 'desde la clase' : 'desde la práctica guiada'}</li>`).join('')}${r.length > 10 ? `<li class="more">y ${r.length - 10} más</li>` : ''}</ol>
          <p class="small muted">Al terminar cada unidad harás un examen de unidad que vuelve a medirla y calcula tu ganancia normalizada g = (después − antes) / (100 − antes). Cada dos semanas, o al terminar una unidad, un simulacro EPN de Física.</p></div>
        <details class="card"><summary><h3 style="display:inline">Revisión de respuestas</h3></summary>${review(its.map(x => ({ qid: x.q, seed: x.seed, t: x.t, ok: x.ok, conf: x.conf || 1, cri: x.cri || CRI(x.ok, x.conf || 1), idk: x.a == null, sel: x.a, mis: x.mis })))}</details>`);
    };

    // ---------- Datos guardados de versiones anteriores ----------
    EXT.migrate = S => {
      if (!S.fis) S.fis = {};
      // Los diagnósticos de la Física anterior no cuentan: Física queda bloqueada hasta hacer el nuevo.
      if (S.diag && S.diag.subj === 'fis' && S.diag.mode !== 'fis') S.diag = null;
      (S.exams || []).forEach(e => { if (e.subj === 'fis' && e.kind === 'diag' && !e.fis && !/versión anterior/.test(e.name || '')) e.name = 'Diagnóstico de Física (versión anterior)'; });
    };
    // Para pruebas automáticas.
    window.__rumboFis = { route, done, placeP, freshSeed, checkOpen, parseNum, normU, uFactor, F, misQids, stepDone, curStep, dueRev, openMis };
  });
})();
