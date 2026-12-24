/* Rumbo · Motor del curso adaptativo (compartido por Física y Matemática).
 * Cada materia lo usa con window.RumboCurso(cfg) desde su archivo (fis-curso.js, mat-curso.js) y le pasa
 * lo propio: el diagnóstico, la respuesta abierta, los simulacros y los textos. El motor pone lo común:
 *  - tu ruta por el mapa de prerrequisitos (Nivel 0 solo si el diagnóstico lo pide);
 *  - la página de cada subtema con sus 8 pasos (clase, ejemplos, comprensión, práctica guiada con pistas,
 *    práctica independiente en 3 niveles con microlecciones y aceleración, errores frecuentes, test y repasos);
 *  - el test para saltar un subtema o una unidad (exoneración), el examen de unidad con ganancia normalizada,
 *    los repasos espaciados (1, 3, 7 y 14 días) con intercalado y las misiones de concepciones erróneas;
 *  - instancias que no se repiten para cada estudiante.
 * Requiere fis-motor.js (window.RFIS) antes en index.html. Cada materia: su temario, su data y su archivo de curso.
 */
(function () {
  'use strict';
  const REG = window.__rumboCursos = window.__rumboCursos || {};   // materia → funciones (para equivalencias y rutas)
  // Rutas con la materia: #/exo/<materia>/<unidad>. Las rutas viejas sin materia (#/exo/u1) son de Física.
  const disp = name => function (a, b) { const sid = REG[a] ? a : 'fis', arg = REG[a] ? b : a; return REG[sid] && REG[sid].routes[name] ? REG[sid].routes[name](arg) : (location.hash = '#/hoy'); };
  window.RumboCurso = function (cfg) {
  (window.RUMBO_PLUGINS = window.RUMBO_PLUGINS || []).push(function (A) {
    const SID = cfg.sid, L = window.RFIS, SUBJ = A.SUBJ, TOPIC = A.TOPIC, Q = A.Q, FS = SUBJ[SID], T = cfg.temario;
    if (!FS || !FS.fisMode || !T || !L) return;
    const NAME = FS.name, MAT_URL = '#/materia/' + SID, KEY = cfg.key || SID;
    const { esc, icon, backLink, sw, dots, go, setView, enterView, inst, record, mastery, qhead, msol, mq, qfig, LETTERS, shuffle, DAY, startOfDay, fmtDate, fmtDateTime, relDay, $, routes } = A;
    const EXT = A.EXT.subj[SID] = {};
    const OWN = REG[SID] = { routes: {} }, RT = OWN.routes;
    ['exo', 'unidad', 'frepaso', 'idea', 'mezcla'].forEach(n => { if (!routes[n] || !routes[n].rumboDisp) { routes[n] = disp(n); routes[n].rumboDisp = true; } });
    const UM = T.umbrales, REV = T.repasoDias, HI = UM.certezaAlta, MIS = FS.MIS || {}, ERR = FS.ERR || {}, MICRO = FS.MICRO || {};
    // Repasos versión 2 (repaso.js): solo si el temario trae el bloque "repaso" (por ahora, Matemática).
    const RR = window.RumboRepaso, RV = T.repaso && typeof T.repaso === 'object' && RR ? RR.config(T) : null;
    const examDate = () => (RV ? RR.parseFecha(A.S.profile && A.S.profile.examDate) : null);
    const lista = a => (a.length > 1 ? a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1] : String(a[0]));
    // Texto de los días de repaso (va seguido de « días»). En la versión 1 queda como siempre: «1, 3, 7, 14».
    const REVD = RV ? `${lista(REV)} días, y después cada ${RV.mant}` : REV.join(', ');
    const NIV = FS.niveles, ORD = FS.topics.map(t => t.id), H24 = (UM.reintentoHoras || 24) * 3600000;
    const save = () => A.save();
    const now = () => Date.now();
    // Estado de la materia dentro del progreso guardado (S.fis para Física, S.matc para Matemática).
    const F = () => {
      const S = A.S; if (!S[KEY]) S[KEY] = {};
      ['steps', 'seen', 'misc', 'rev', 'exo', 'place', 'pre', 'unit', 'cool', 'reopen', 'prac', 'why'].forEach(k => { if (!S[KEY][k]) S[KEY][k] = {}; });
      return S[KEY];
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
      if (!q || !q.gen || q.subj !== SID) return A.newSeed();
      // Las versiones ocultas de los simulacros PAA (id + p / g) comparten la lista de su plantilla: así tampoco repiten datos.
      const f = F(), sk = q.of || qid, seen = f.seen[sk] || (f.seen[sk] = []);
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
    // Equivalencias entre materias (p. ej. proporciones de Física ↔ razones y proporciones de Matemática):
    // aprobado en un lado cuenta en el otro. Se mira solo el estado propio del otro lado (sin volver aquí).
    const equiv = t => (cfg.equiv ? cfg.equiv(t) : []).filter(e => TOPIC[e.tid] && REG[e.sid] && REG[e.sid].doneOwn);
    const ownEquivOk = t => { const e = equiv(t); return e.length > 0 && e.every(x => REG[x.sid].doneOwn(x.tid)); };
    // Equivalencias globales entre materias (las declara una materia para todas, en ambos sentidos):
    //   window.RUMBO_EQUIV = [{ si: [{ sid, tid }, …], entonces: { sid, tid } }, …]
    // "entonces" queda aprobado si TODOS los "si" están aprobados por su propio camino en su materia (doneOwn:
    // sin volver a mirar equivalencias, así no hay recursión). Varias reglas con el mismo "entonces" valen como O.
    // Se leen al momento (no al cargar), así no importa el orden en que se registren las materias.
    // Cada tema puede venir como { sid, tid } o como texto 'sid:tid' (así está en el temario).
    const gPt = x => (typeof x === 'string' ? { sid: x.split(':')[0], tid: x.split(':')[1] } : x || {});
    const gRules = t => (Array.isArray(window.RUMBO_EQUIV) ? window.RUMBO_EQUIV : []).filter(r => r && r.entonces && gPt(r.entonces).sid === SID && gPt(r.entonces).tid === t.id && Array.isArray(r.si) && r.si.length > 0)
      .map(r => ({ si: r.si.map(gPt), entonces: gPt(r.entonces) }));
    const gRuleOk = r => r.si.every(x => TOPIC[x.tid] && TOPIC[x.tid].subj === x.sid && REG[x.sid] && REG[x.sid].doneOwn && REG[x.sid].doneOwn(x.tid));
    const gEquivOk = t => gRules(t).filter(gRuleOk);
    const mathDone = t => !!t && (ownEquivOk(t) || gEquivOk(t).length > 0);
    // Materias que aprobaron el tema por equivalencia (para decirlo en la ruta).
    const equivBy = t => {
      const sids = [];
      if (ownEquivOk(t)) equiv(t).forEach(e => sids.push(e.sid));
      gEquivOk(t).forEach(r => r.si.forEach(x => sids.push(x.sid)));
      return sids.filter((x, i, a) => a.indexOf(x) === i);
    };
    const placeP = tid => { const p = F().place[tid]; return p && !((F().reopen[tid] || 0) > p.ts) ? p.p : null; };
    function done(tid, own) {
      const t = TOPIC[tid], f = F(), ro = f.reopen[tid] || 0, P = A.S.passed[tid], st = f.steps[tid] || {};
      if (P && P.ts > ro) return true;
      if (st.test && st.test.pass && st.test.ts > ro) return true;
      if (t.base) { const p = f.place[tid]; if (p && p.p === 'domina' && p.ts > ro) return true; }
      if (!own && !ro && mathDone(t)) return true;
      return false;
    }
    OWN.doneOwn = tid => done(tid, true);
    EXT.topicDone = done;
    function howDone(tid) {
      const t = TOPIC[tid], P = A.S.passed[tid], st = ST(tid), ro = F().reopen[tid] || 0;
      if (P && P.ts > ro) return `Saltado con su prueba (${P.score}) el ${fmtDate(P.ts)}`;
      if (st.test && st.test.pass && st.test.ts > ro) return `Test del subtema aprobado (${st.test.pct} %) el ${fmtDate(st.test.ts)}`;
      if (mathDone(t)) return 'Aprobado por el tema equivalente de ' + equivBy(t).map(sid => (SUBJ[sid] ? SUBJ[sid].name : sid)).filter((x, i, a) => a.indexOf(x) === i).join(' y ');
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
      let normal = main.filter(t => placeP(t.id) !== 'domina'), fast = main.filter(t => placeP(t.id) === 'domina');
      if (cfg.order) { normal = cfg.order(normal, C); fast = cfg.order(fast, C); }
      normal.concat(fast, pend.filter(cap)).forEach(t => {
        [...prereqClosure(t.id)].filter(p => tools.includes(p)).sort((a, b) => ORD.indexOf(a) - ORD.indexOf(b)).forEach(b => push(b, 'base'));
        push(t.id, placeP(t.id) === 'domina' ? 'rapida' : 'main');
      });
      return out;
    }
    EXT.courseRoute = route;

    EXT.recAdjust = rec => { if (cfg.recAdjust) cfg.recAdjust(rec, C); };

    // ---------- Concepciones erróneas y repasos ----------
    function noteMis(k, conf, tid) {
      if (!k || !MIS[k]) return;
      const f = F(), m = f.misc[k] || (f.misc[k] = { n: 0, hi: 0 });
      m.n++; m.last = now(); m.topic = tid;
      if (conf >= HI) { m.hi++; m.lastHi = now(); }
    }
    const openMis = () => Object.entries(F().misc).filter(([k, m]) => MIS[k] && m.hi > 0 && !(m.resolved > (m.lastHi || 0))).sort((a, b) => b[1].hi - a[1].hi || b[1].lastHi - a[1].lastHi);
    const schedule = tid => { F().rev[tid] = RV ? { box: 0, due: RR.proximo(RV, tid, 0, now(), examDate()) } : { box: 0, due: startOfDay(now()) + REV[0] * DAY }; };
    // Un subtema que está en la escalera de refuerzo (mat-escalera.js) pausa su repaso espaciado: la escalera ya lo trae
    // de vuelta. Así no se repasa dos veces lo mismo. Las materias sin escalera no tienen enEscalera.
    const enEsc = tid => !!(EXT.enEscalera && EXT.enEscalera(tid));
    const dueRev = () => Object.entries(F().rev).filter(([t, r]) => TOPIC[t] && r.due != null && r.due <= now() && !enEsc(t)).map(([t]) => t);
    EXT.dueCount = () => (A.isUnlocked(SID) ? dueRev().length : 0);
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
    const exhausted = id => { const sn = (F().seen[(Q[id] && Q[id].of) || id] || []).length; return sn > 0 && sn >= capacity(id) * 0.9; };
    // Contexto de elección: 'practica' o 'prueba' (tests, exoneraciones y exámenes de unidad). Una materia puede
    // preferir otras plantillas según el contexto con cfg.prefer(pool, ctx, tid) (Lenguaje: en las pruebas, solo
    // textos que el estudiante no ha leído; en la práctica, primero los textos ya leídos, para no gastar los nuevos).
    let PICK = 'practica';
    const enPrueba = f => { const p = PICK; PICK = 'prueba'; try { return f(); } finally { PICK = p; } };
    function pickQ(tid, o) {
      o = o || {};
      const all = cfg.prefer ? cfg.prefer(TOPIC[tid].qids.slice(), PICK, tid) : TOPIC[tid].qids, avoid = o.avoid || [];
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
    // Mezcla mínima de cada test (Física: conceptual, gráfica y varios pasos; Matemática: comprensión, procedimiento y aplicación).
    const MIX = cfg.mix || [['concepto', 2], ['fig', 2], ['pasos', 3]], MIXT = cfg.mixText || 'al menos una conceptual, una de gráfica o diagrama y un problema de varios pasos';
    const mk = (qid, extra) => Object.assign({ qid, seed: freshSeed(qid) }, extra || {});
    // Piezas para la escalera de refuerzo (mat-escalera.js): el motor de sesiones, la lección del subtema y la
    // elección de ejercicios no vistos. Una materia sin escalera no las usa.
    EXT.esc = { empezado: tid => Object.keys(ST(tid)).length > 0 || !!F().prac[tid] || done(tid), runSession: c => runSession(c), mk, exhausted: id => exhausted(id), lesson: tid => lessonHTML(tid) };
    // Juego de preguntas con al menos una conceptual, una de gráfica o diagrama y un problema de varios pasos.
    function mixedSet(tid, n, ds) { return enPrueba(() => mixedSet0(tid, n, ds)); }
    function mixedSet0(tid, n, ds) {
      const used = [], out = [], add = (id, tag) => { if (id) { used.push(id); out.push(mk(id, { tag })); } };
      MIX.forEach(([k, d]) => add((k === 'fig' ? pickQ(tid, { fig: true, d, avoid: used, strict: true }) : pickQ(tid, { kinds: [k], d, avoid: used, strict: true })) || pickQ(tid, { d, avoid: used }), k));
      let k = 0;
      while (out.length < n) add(pickQ(tid, { d: ds[k++ % ds.length], avoid: used }));
      return shuffle(out);
    }

    // ---------- Motor de una sesión (práctica, test, exoneración, diagnóstico, repaso) ----------
    // cfg: { title, back, backLabel, next(results) → {qid, seed, tag?} | null, immediate, conf, open, hints, idk,
    //        recMode, record (true), onAnswer(res, item), onDone(results), tagLine(item), progress(results) → [k, n, texto opcional],
    //        why (true: si la instancia trae q.why se pide también la razón; false la ignora),
    //        sinEscalera (true: los fallos no entran a la escalera de refuerzo; el repaso v2 ya da su segunda oportunidad),
    //        extraFb(res, q) → HTML que se agrega al final de la corrección (repasos: la idea clave del subtema) }
    // El ítem de next() puede traer order (orden de las opciones) y wOrder (orden de las razones) para reproducirlo.
    const CRI = (ok, conf) => (ok ? (conf >= HI ? 'domina' : 'fragil') : conf >= HI ? 'erronea' : 'falta');
    // Ítems de tres niveles (respuesta → razón → certeza; Treagust + CRI): domina solo con respuesta y razón correctas
    // y certeza alta; respuesta correcta con razón incorrecta o con poca certeza → frágil; respuesta incorrecta con
    // certeza alta → concepción errónea; si no, falta de conocimiento.
    const CRI3 = (ansOk, whyOk, conf) => (ansOk && whyOk && conf >= HI ? 'domina' : ansOk ? 'fragil' : conf >= HI ? 'erronea' : 'falta');
    // Una instancia es de tres niveles si trae why = { q, o: [textos], mis: [códigos], c } (ver instObj en app.js).
    const hasWhy = q => !!(q && q.why && Array.isArray(q.why.o) && q.why.o.length > 1);
    // Nombres de las cuatro clases del CRI (una materia puede cambiarlos con cfg.crit).
    const CRIT = Object.assign({ domina: ['dom', 'Domina'], fragil: ['gui', 'Lo sabes, pero dudaste'], falta: ['', 'Todavía no lo sabes'], erronea: ['teo', 'Idea equivocada'] }, cfg.crit || {});
    const ERRN = (cfg.text && cfg.text.erronea) || 'idea equivocada';
    const criPill = c => `<span class="pill ${CRIT[c][0]}">${CRIT[c][1]}</span>`;
    const misBox = k => (MIS[k] ? `<div class="misc"><b>Idea a corregir: ${esc(MIS[k].t)}.</b> ${L.tex(MIS[k].exp)}</div>` : ERR[k] ? `<div class="misc"><b>Error típico: ${esc(ERR[k].t)}.</b></div>` : '');
    const microBox = key => (MICRO[key] ? `<div class="micro"><b>Microlección: ${esc(MICRO[key].t)}</b><p style="margin:6px 0 0">${L.tex(MICRO[key].html, true)}</p>${TOPIC[MICRO[key].tema] ? `<p class="small" style="margin:6px 0 0">Más en <a href="#/tema/${MICRO[key].tema}">${esc(tname(MICRO[key].tema))}</a>.</p>` : ''}</div>` : '');
    const HN = cfg.hintNames || ['Idea', 'Planteamiento', 'Paso clave'], HNre = new RegExp('^\\s*(' + HN.join('|') + ')\\s*:\\s*', 'i');
    const OPEN = cfg.open || { can: () => false };
    const cfg0 = cfg;   // configuración de la materia (dentro de runSession, «cfg» es la de la sesión)

    function runSession(cfg) {
      const results = []; let cur = null, st = null, finished = false, shown = 0;
      function load() {
        const it = cfg.next(results);
        if (!it) { finished = true; A.setCleanup(null); document.removeEventListener('keydown', key); cfg.onDone(results); A.toQuestion(); return; }
        const q = inst(it.qid, it.seed);
        const w = cfg.why !== false && hasWhy(q);
        cur = { it, q, order: it.order || A.orderFor(q), open: !!(cfg.open && OPEN.can(q)), why: w, wOrder: w ? (it.wOrder || shuffle(q.why.o.map((_, i) => i))) : null };
        st = { sel: null, wsel: null, conf: null, val: '', unit: '', ed: {}, checked: false, hintN: 0, help: false, res: null };
        (window.__rumboFis = window.__rumboFis || {}).cur = cur; window.__rumboFis.sid = SID; // para pruebas automáticas
        shown = now(); draw(); A.toQuestion();
      }
      function ready() { return (cur.open ? OPEN.ready(st, cur.q) : st.sel != null) && (!cur.why || st.wsel != null) && (!cfg.conf || st.conf != null); }
      function draw() {
        const q = cur.q, t = TOPIC[q.topic], pr = cfg.progress ? cfg.progress(results) : null;
        let body = qhead(q);
        if (cur.open) {
          body += OPEN.html(st, q);
          if (!st.checked && q.o && q.o.length > 1) body += `<p class="small" style="margin:8px 0 0"><button class="linkbtn" id="tomc">Prefiero ver opciones</button></p>`;
        } else {
          body += `<div class="opts">${cur.order.map((oi, i) => {
            let cls = '';
            if (st.checked && cfg.immediate) { if (oi === q.c) cls = 'ok'; else if (st.sel === oi) cls = 'bad'; } else if (st.sel === oi) cls = 'sel';
            const res = cls === 'ok' ? `<span class="res">${icon('check')}Correcta</span>` : cls === 'bad' ? `<span class="res">${icon('x')}Tu respuesta</span>` : '';
            return `<button class="opt ${cls}" data-o="${oi}" ${st.checked ? 'disabled' : ''}${cls === 'sel' ? ' aria-pressed="true"' : ''}><span class="l">${LETTERS[i]}</span><span>${mq(q, q.o[oi])}</span>${res}</button>`;
          }).join('')}</div>`;
        }
        if (cur.why) {
          // Segundo nivel: la razón. Letras minúsculas para no confundirlas con las opciones (A, B, C…).
          body += `<div class="why" role="group" aria-labelledby="wyl" style="margin-top:16px"><p id="wyl"><b>${mq(q, q.why.q)}</b></p><div class="opts">${cur.wOrder.map((wi, i) => {
            let cls = '';
            if (st.checked && cfg.immediate) { if (wi === q.why.c) cls = 'ok'; else if (st.wsel === wi) cls = 'bad'; } else if (st.wsel === wi) cls = 'sel';
            const res = cls === 'ok' ? `<span class="res">${icon('check')}Razón correcta</span>` : cls === 'bad' ? `<span class="res">${icon('x')}Tu razón</span>` : '';
            return `<button class="opt ${cls}" data-w="${wi}" ${st.checked ? 'disabled' : ''}${cls === 'sel' ? ' aria-pressed="true"' : ''}><span class="l">${LETTERS[i].toLowerCase()}</span><span>${mq(q, q.why.o[wi])}</span>${res}</button>`;
          }).join('')}</div></div>`;
        }
        if (cfg.conf && !st.checked) body += `<div class="cri" role="group" aria-labelledby="crl"><p id="crl"><b>¿Qué tan seguro estás de tu respuesta${cur.why ? ' y de tu razón' : ''}?</b></p><div class="seg">${[1, 2, 3, 4, 5].map(k => `<button id="cf${k}" data-cf="${k}" aria-pressed="${st.conf === k}">${k}</button>`).join('')}</div><div class="lbls"><span>1 · adiviné</span><span>5 · totalmente seguro</span></div></div>`;
        if (cfg.hints && st.hintN) body += `<div class="hints">${(q.hints || []).slice(0, st.hintN).map((h, i) => `<div class="notice info"><b>Pista ${i + 1} · ${HN[i] || ''}:</b> ${mq(q, String(h).replace(HNre, ''))}</div>`).join('')}</div>`;
        if (st.checked && cfg.immediate) {
          const r = st.res;
          const w3 = r.whyOk != null, ansOk = w3 ? r.ansOk : r.ok;
          body += `<div class="feedback ${r.ok ? 'ok' : 'bad'}" tabindex="-1"><b>${r.ok ? '¡Correcto!' : r.idk ? 'Está bien no saber: así aprendes.' : w3 && ansOk ? 'La respuesta es correcta, pero la razón no.' : w3 && r.whyOk ? 'La respuesta no es correcta (la razón sí).' : 'No es correcta.'}</b>${r.msg ? ' ' + mq(q, r.msg) : ''}
            ${!ansOk && cur.open ? `<p class="small" style="margin:6px 0 0">Respuesta: <b>${OPEN.answer ? OPEN.answer(q) : mq(q, q.o[q.c])}</b></p>` : ''}
            ${w3 && !r.idk ? `<p class="small" style="margin:6px 0 0">${criPill(r.cri)}${r.whyOk ? '' : ` Razón correcta: <b>${mq(q, q.why.o[q.why.c])}</b>`}</p>` : ''}
            ${r.cri === 'erronea' && !r.idk ? `<p class="small" style="margin:6px 0 0">Respondiste con mucha seguridad: eso indica ${/^[aeiouáéíóú]/i.test(ERRN) ? 'un' : 'una'} <b>${ERRN}</b>, la prioridad número uno para corregir.</p>` : ''}
            ${w3 && ansOk && !r.whyOk && !r.idk ? '<p class="small" style="margin:6px 0 0">Acertar sin la razón correcta no es seguro: revisa por qué.</p>' : ''}
            ${!r.ok && r.mis && !(window.RMAT && window.RMAT.conExpl && window.RMAT.conExpl(q)) ? misBox(r.mis) : ''}${r.micro ? microBox(r.micro) : ''}${cfg0.fbExtra ? cfg0.fbExtra(r, q, cfg) : window.RESC && window.RESC.fb ? window.RESC.fb(r, q, cfg) : ''}${msol(q, r.sel, cur.open ? null : cur.order)}${cfg.extraFb ? cfg.extraFb(r, q) : ''}</div>`;
        }
        const nxtLabel = cfg.nextLabel ? cfg.nextLabel(results) : 'Siguiente';
        const btns = !st.checked
          ? `<button class="btn primary" id="chk" ${ready() ? '' : 'disabled'}>${cfg.immediate ? 'Comprobar' : 'Responder'}</button>
             ${cfg.hints && st.hintN < (q.hints || []).length ? `<button class="btn" id="hint">Pista ${st.hintN + 1} de ${(q.hints || []).length}</button>` : ''}
             ${cfg.idk ? '<button class="btn" id="idk">No lo sé</button>' : ''}`
          : `<button class="btn primary" id="next">${nxtLabel}</button>`;
        setView(`${backLink(cfg.back, cfg.backLabel || 'Salir')}
          <div class="row" style="gap:8px"><span class="tag ${FS.color}">${esc(NAME)}</span><span class="muted small">${esc(cfg.title)}${pr ? ` · ${pr[2] || pr[0] + ' de ' + pr[1]}` : ''}</span>${cfg.tagLine ? cfg.tagLine(cur.it, q) : ''}<span class="spacer"></span>${dots(q.d, 3, 'Dificultad')}</div>
          ${pr ? `<div class="bar ${FS.color}" style="margin:12px 0 24px" role="progressbar" aria-label="Avance" aria-valuemin="0" aria-valuemax="${pr[1]}" aria-valuenow="${pr[0] - 1}"><i style="width:${(pr[0] - 1) / pr[1] * 100}%"></i></div>` : '<div style="height:16px"></div>'}
          ${(A.passageWrap || ((x, h) => h))(q, `<div class="card${st.anim ? ' just' : ''}"><p class="small muted" style="margin:0 0 8px">${esc(tname(t.id))}${q.tipo ? ' · ' + esc(q.tipo) : ''}</p>${body}
            <div class="row" style="margin-top:16px">${btns}</div>
            ${!st.checked && cfg.hints ? `<p class="small muted" style="margin:12px 0 0">Las pistas van en orden: ${HN.map(x => x.toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' y $1')}. Usarlas está bien; ese ejercicio cuenta como práctica guiada.</p>` : ''}
            ${!st.checked && !cfg.immediate ? '<p class="small muted" style="margin:12px 0 0">Las respuestas correctas se ven al final.</p>' : ''}</div>`, { exam: false, diag: cfg.recMode === 'diag', modo: cfg.recMode || 'practice', checked: st.checked })}`);
        bind();
      }
      function bind() {
        app().querySelectorAll('.opt[data-o]').forEach(b => b.onclick = () => { st.sel = +b.dataset.o; draw(); });
        app().querySelectorAll('.opt[data-w]').forEach(b => b.onclick = () => { st.wsel = +b.dataset.w; draw(); });
        app().querySelectorAll('[data-cf]').forEach(b => b.onclick = () => { st.conf = +b.dataset.cf; draw(); });
        const upd = () => { const c = $('#chk'); if (c) c.disabled = !ready(); };
        if (cur.open && !st.checked && OPEN.bind) OPEN.bind(app(), st, cur.q, upd, () => draw());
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
        else if (cur.open) { const r = OPEN.check(q, st); ok = r.ok; msg = r.msg || ''; mis = r.mis || null; }
        else { ok = st.sel === q.c; mis = !ok && st.sel != null ? q.mis[st.sel] : null; }
        const conf = idk ? 1 : st.conf || 3;
        // Tres niveles: cuenta como correcta solo con respuesta y razón correctas. La idea a corregir sale de la
        // opción elegida y, si esa no delata ninguna (o la respuesta estuvo bien), de la razón elegida.
        let ansOk = ok, whyOk = null, cri;
        if (cur.why) {
          whyOk = !idk && st.wsel === q.why.c;
          ok = ansOk && whyOk;
          if (!idk && !whyOk && !mis && st.wsel != null) mis = q.why.mis[st.wsel] || null;
          cri = CRI3(ansOk, whyOk, conf);
        } else cri = CRI(ok, conf);
        const res = { qid: it.qid, seed: it.seed, key: q.key, t: q.topic, d: q.d, kind: q.kind, ok, conf, cri, mis, idk, help: st.help, sel: idk ? null : cur.open ? 'open' : st.sel, open: cur.open, val: st.val, unit: st.unit, yours: cur.open && OPEN.yours ? OPEN.yours(st, q) : null, tag: it.tag, ms: now() - shown, msg, tipo: q.tipo || null };
        if (cur.why) Object.assign(res, { ansOk, whyOk, wsel: idk ? null : st.wsel, wOrder: cur.wOrder });
        if (!idk && mis) noteMis(mis, conf, q.topic);
        if (cfg.record !== false && !(idk && cfg.recMode === 'diag')) record(it.qid, ok, { mode: cfg.recMode || 'practice', help: st.help, ms: res.ms, seed: it.seed, cat: idk ? 'desconocimiento' : '', sel: res.sel, prueba: !cfg.immediate, sinEscalera: !!cfg.sinEscalera });
        // Microlección: dos fallos seguidos del mismo tipo de ejercicio.
        const prev = results.length ? results[results.length - 1] : null;
        // Con la escalera activa, la ayuda tras dos fallos la da ella: no se muestran dos ayudas a la vez.
        if (cfg0.micro && !(SID !== 'mat' && window.RESC && window.RESC.activa && window.RESC.activa(SID) && !(cfg0.microSiempre))) { const mc = cfg0.micro(res, prev, q, results); if (mc) res.micro = mc; }
        else if (!ok && prev && !prev.ok && prev.qid === it.qid && Q[it.qid].micro) res.micro = Q[it.qid].micro;
        results.push(res);
        if (cfg.onAnswer) cfg.onAnswer(res, it, results);
        void f;
        if (!cfg.immediate) return load();
        st.checked = true; st.res = res; st.anim = true; draw(); st.anim = false;
        const fb = app().querySelector('.feedback'); if (fb) { fb.focus({ preventScroll: true }); fb.scrollIntoView({ block: 'nearest' }); }
      }
      function key(e) {
        if (finished || !cur || e.target.tagName === 'INPUT' || e.target.closest && e.target.closest('.meditor')) return;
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
        const ansOk = r.ansOk != null ? r.ansOk : r.ok, w3 = !!(q.why && r.whyOk != null);
        const yours = r.idk ? '' : r.open ? `Tu respuesta: ${r.yours ? mq(q, r.yours) : esc(r.val + ' ' + r.unit)} · ` : r.sel != null && !ansOk ? 'Tu respuesta: ' + mq(q, q.o[r.sel]) + ' · ' : '';
        const why = !w3 ? '' : `<div class="small muted">${mq(q, q.why.q)} ${!r.idk && r.wsel != null && !r.whyOk ? 'Tu razón: ' + mq(q, q.why.o[r.wsel]) + ' · ' : ''}Razón correcta: <b>${mq(q, q.why.o[q.why.c])}</b></div>`;
        return `<div class="topic static"><span class="mark ${st[0]}">${icon(st[1])}<span class="vh">${st[2]}</span></span>
          <div class="t"><div class="small muted">${esc(tname(r.t))} · ${criPill(r.cri)} <span class="small">certeza ${r.conf}</span></div>${A.lecturaBox ? A.lecturaBox(q) : ''}<div>${mq(q, q.q)}</div>${q.qk ? `<div class="small muted">${mq(q, q.qk)}</div>` : ''}${qfig(q)}
          <div class="small muted">${yours}Correcta: <b>${mq(q, q.o[q.c])}</b></div>${why}
          ${!r.ok && r.mis && !(window.RMAT && window.RMAT.conExpl && window.RMAT.conExpl(q)) ? misBox(r.mis) : ''}${r.ok ? '' : `<details class="small"><summary>Ver la solución</summary>${msol(q, r.sel)}</details>`}</div></div>`;
      }).join('')}</div>`;
    }
    // hiWrong: concepciones erróneas (respuesta incorrecta con certeza alta). En ítems de tres niveles se usa la
    // clasificación (cri): acertar con la razón equivocada es frágil y no cuenta aquí (sí queda como idea a corregir).
    const scoreOf = rs => { const n = rs.length, ok = rs.filter(r => r.ok).length; return { n, ok, pct: n ? Math.round(ok / n * 100) : 0, hiWrong: rs.filter(r => !r.idk && (r.whyOk != null ? r.cri === 'erronea' : !r.ok && r.conf >= HI)) }; };

    // ---------- Página de la materia ----------
    EXT.materia = sid => {
      const r = route(), next = r.length ? r[0] : null, inR = new Set(r.map(x => x.tid)), nb = r.filter(x => x.kind === 'base').length;
      const status = t => {
        if (t.pending) return 'Contenido en preparación';
        if (done(t.id)) return howDone(t.id);
        if (F().reopen[t.id] && A.S.passed[t.id]) return 'Reabierto: ' + (F().why[t.id] || 'conviene repasarlo');
        if (t.base && !inR.has(t.id)) return placeP(t.id) ? '' : 'Opcional: el diagnóstico no la pidió';
        const s = ST(t.id), ks = SORD.filter(i => i !== 8 && !(cfg.stepSkip && cfg.stepSkip(t.id, i))), k = ks.filter(i => stepDone(t.id, i)).length;
        return k ? `${k} de ${ks.length} pasos hechos` : inR.has(t.id) ? 'En tu ruta' : '';
      };
      const row = (t) => {
        const m = mastery(t.id), d = done(t.id);
        return `<div class="topic${next && t.id === next.tid ? ' next' : ''}" tabindex="0" role="link" data-t="${t.id}"><span class="num">${t.codigo}</span>
          <div class="t"><b>${esc(t.title)}</b>${cfg.rowTag ? cfg.rowTag(t) : ''}<div class="status ${d ? 'dom' : ''}">${next && t.id === next.tid ? '<b>Siguiente en tu ruta</b> · ' : ''}${esc(status(t))} ${d ? '' : pill(t.id)}</div></div>${dots(m.level)}</div>`;
      };
      const unitBox = nv => {
        const ts = nv.topics.map(id => TOPIC[id]).filter(t => !t.pending), ok = ts.filter(t => done(t.id)).length, all = ok === ts.length;
        const ue = (F().unit[nv.id] || []).slice(-1)[0];
        const btns = [];
        if (!all) btns.push(`<a class="btn small" href="#/exo/${SID}/${nv.id}">Saltar ${isUnit(nv) ? 'la unidad' : 'el nivel'} con una prueba</a>`);
        if (isUnit(nv)) btns.push(all ? `<a class="btn small ${ue ? '' : 'primary'}" href="#/unidad/${SID}/${nv.id}">${ue ? 'Repetir el examen de la unidad' : 'Examen de la unidad'}</a>` : `<span class="small muted">Examen de la unidad: al completar sus subtemas</span>`);
        return `<h2>${esc(nv.name)} <span class="small muted">· ${ok} de ${ts.length} listos</span></h2><p class="small muted" style="margin-top:-4px">${esc(nv.desc || '')}</p>
          ${ue ? `<p class="small">Último examen de la unidad: <b>${ue.post} %</b>${ue.g != null ? ` · recuperaste el <b class="gain">${Math.max(0, Math.round(ue.g * 100))} %</b> de lo que te faltaba` : ''} (${fmtDate(ue.ts)}).</p>` : ''}
          <div class="card flush">${ts.map(row).join('')}</div><div class="row" style="margin-top:8px">${btns.join('')}</div>`;
      };
      const nT = next ? TOPIC[next.tid] : null;
      const hero = nT ? `<div class="card hero"><h3>Tu ruta: ${plural(r.length, 'subtema', 'subtemas')} por delante${nb ? ` (${nb === 1 ? "1 es una herramienta" : nb + " son herramientas"})` : ''}</h3>
          <p class="muted">Rumbo ordenó ${esc(NAME)} con el mapa de prerrequisitos${cfg.orderText ? cfg.orderText(C) : ''} y tu diagnóstico. Si un subtema te parece fácil, haz su test para saltarlo.</p>
          <p style="margin:12px 0 4px"><b>Siguiente: ${esc(tname(nT.id))}</b></p>
          <div class="row"><a class="btn light" href="#/tema/${nT.id}">Ir al subtema</a><a class="btn ghost" href="#/prueba/${nT.id}">Hacer test para saltar este tema</a></div>
          <ol class="route small">${r.slice(1, 6).map(x => `<li><a href="#/tema/${x.tid}">${esc(tname(x.tid))}</a>${x.kind === 'base' ? ' · herramienta' : x.kind === 'rapida' ? ' · dominado en el diagnóstico' : ''}</li>`).join('')}${r.length > 6 ? `<li class="more">y ${r.length - 6} más</li>` : ''}</ol></div>`
        : `<div class="card hero"><h3>¡Completaste tu ruta de ${esc(NAME)}!</h3><p class="muted">Todos los subtemas están aprobados. Sigue con los repasos y haz simulacros para comprobarlo con tiempo real.</p></div>`;
      setView(`${backLink('#/materias', 'Materias')}<h1>${sw(FS)}${esc(NAME)}</h1><p class="sub">${esc(FS.desc)}</p>
        ${hero}${cfg.materiaTop ? cfg.materiaTop(C) : ''}
        <div class="row" style="margin:16px 0">${SIMS().map((s, k) => `<button class="btn" data-sim="${k}">${esc(s.label)}</button>`).join('')}<button class="btn" id="mini">Mini simulacro</button><button class="btn" data-diag="${SID}">Repetir el diagnóstico</button></div>
        ${NIV.map(unitBox).join('')}
        <p class="small muted" style="margin-top:16px">${cfg.pasosTxt ? cfg.pasosTxt(C) : `Cada subtema tiene 8 pasos: clase, ejemplos, preguntas conceptuales, práctica guiada, práctica independiente en 3 niveles, errores frecuentes, test (apruebas con ${UM.pruebaSubtema} %) y repasos a los ${REVD} días.`} El test para saltar un tema pide ${UM.exoneracion} % y ninguna respuesta incorrecta dada con certeza alta. ${cfg.footer ? cfg.footer(C) : ''}</p>`);
      A.app().querySelectorAll('[data-t]').forEach(el => { el.onclick = () => go('#/tema/' + el.dataset.t); el.onkeydown = e => { if (e.key === 'Enter') go('#/tema/' + el.dataset.t); }; });
      A.app().querySelectorAll('[data-sim]').forEach(b => b.onclick = () => SIMS()[+b.dataset.sim].start());
      $('#mini').onclick = () => A.startMini(SID);
      A.app().querySelectorAll('[data-diag]').forEach(b => b.onclick = () => EXT.startDiag(SID));
      if (cfg.materiaBind) cfg.materiaBind(C);
    };
    const SIMS = () => (cfg.sims ? cfg.sims(C) : []);

    // ---------- Página de un subtema: los 8 pasos ----------
    // Orden de los pasos (cfg.stepOrder) y pasos que no aplican a un subtema (cfg.stepSkip: cuentan como hechos).
    const SORD = cfg.stepOrder || [1, 2, 3, 4, 5, 6, 7, 8];
    const nSteps = tid => SORD.filter(k => !(cfg.stepSkip && cfg.stepSkip(tid, k))).length;
    function stepDone(tid, k) {
      if (cfg.stepSkip && cfg.stepSkip(tid, k)) return true;
      const s = ST(tid), ro = F().reopen[tid] || 0, ok = x => x && x > ro;
      if (k === 5) return !!(s.lv && ok(s.lv[1]) && ok(s.lv[2]) && ok(s.lv[3]));
      if (k === 7) return !!(s.test && s.test.pass && s.test.ts > ro);
      if (k === 8) { const r = F().rev[tid]; return !!(r && r.box >= (RV ? RV.consol : REV.length)); }
      return ok(s['d' + k]);
    }
    function curStep(tid) {
      if (done(tid)) return 8;
      const p = placeP(tid), ks = SORD.filter(k => k !== 8), from = p === 'guiada' ? Math.max(0, ks.indexOf(cfg.guidedStep || 3)) : 0;
      for (let i = from; i < ks.length; i++) if (!stepDone(tid, ks[i])) return ks[i];
      for (let i = 0; i < ks.length; i++) if (!stepDone(tid, ks[i])) return ks[i];
      return 7;
    }
    // Lección completa de un subtema (clase y ejemplos resueltos), para mostrarla fuera de su página.
    const lessonHTML = tid => { const t = TOPIC[tid]; return `<h3>Clase</h3>${L.tex(t.teoria, true)}<h3>Ejemplos resueltos</h3>${t.ej.map((e, i) => exampleHTML(t, e, i)).join('')}`; };
    function exampleHTML(t, e, i) {
      let q;
      if (e && e.static) { const x = e.static; q = { tex: true, q: x.q, qk: [x.g ? `Usa $g = ${x.g === 9.8 ? '9{,}8' : '10'}\\un{m/s^2}$.` : '', x.conv].filter(Boolean).join(' '), fig: x.fig, s: x.sol }; }
      else { const qid = typeof e[0] === 'string' ? e[0] : t.id + '-' + (e[0] + 1); if (!Q[qid]) return ''; q = inst(qid, e[1]); }
      return `<div class="card lesson"><h3>Ejemplo ${i + 1}</h3>${qhead(q)}${q.o && q.o.length && !q.num ? `<p class="small">Respuesta: <b>${mq(q, q.o[q.c])}</b></p>` : ''}${msol(q)}</div>`;
    }
    const TX = Object.assign({ s1: 'La idea, la ley, cuándo usarla y cuándo no, y las unidades.', s2: 'datos, principio, despeje, sustitución y verificación.', s3t: 'Preguntas conceptuales', s3: 'Para descubrir ideas erróneas. Indicas qué tan seguro estás.', abierta: 'abierta', idea: 'Lo que dice la física', conc: 'Preguntas conceptuales' }, cfg.text || {});
    EXT.tema = tid => {
      const t = TOPIC[tid], m = mastery(tid), nv = nivelOf(tid), d = done(tid), cs = curStep(tid), s = ST(tid);
      if (t.pending) { setView(`${backLink(MAT_URL, NAME)}<h1>${esc(tname(tid))}</h1><div class="card empty">Este subtema está en el temario pero su contenido todavía está en preparación.</div>`); return; }
      const wp = (t.prereq || []).filter(p => TOPIC[p] && !done(p) && (TOPIC[p].base ? needTool(p) : true));
      const ro = F().reopen[tid] && A.S.passed[tid] && F().reopen[tid] > A.S.passed[tid].ts;
      let note = '';
      if (d) note = `<div class="notice info">${esc(howDone(tid))}. Ya no está en tu ruta; volverá en tus repasos para que no se olvide.</div>`;
      else if (ro) note = `<div class="notice">Este subtema se reabrió: ${esc(F().why[tid] || 'fallaste en un repaso o simulacro')}. Repasa la clase y vuelve a aprobar el test.</div>`;
      else if (placeP(tid) === 'domina') note = `<div class="notice info">En el diagnóstico dominaste este subtema. Haz el test para saltarlo; la clase queda aquí por si la necesitas.</div>`;
      if (!d && wp.length) note += `<div class="notice">Este subtema usa ${wp.map(p => `<a href="#/tema/${p}">${esc(tname(p))}</a>`).join(', ')}, que todavía no completas. Puedes seguir, pero te conviene hacerlo antes.</div>`;
      if (t.base && !d && !needTool(tid) && !placeP(tid)) note += `<div class="notice info">Tema de apoyo: ábrelo solo si lo necesitas. En el diagnóstico no te hizo falta.</div>`;
      const wait = exoWait(tid, [tid]);
      const skip = `<div class="card skipcard"><div><h3>¿Ya sabes este tema?</h3><p class="small muted">Haz una prueba y sáltalo: 8 preguntas nuevas (${MIXT}), sin pistas y con tu nivel de certeza. Apruebas con ${UM.exoneracion} % y ninguna respuesta incorrecta dada con certeza alta.</p>${wait ? `<p class="small">Podrás intentarlo otra vez en ${hrs(wait)} o después de practicar este subtema.</p>` : ''}</div>
        ${wait ? `<button class="btn" disabled>Hacer test para saltar este tema</button>` : `<a class="btn" href="#/prueba/${tid}">Hacer test para saltar este tema</a>`}</div>`;
      const rv = F().rev[tid];
      const STEPS0 = [
        [1, 'Clase', TX.s1, `<button class="btn small" data-open="s1">Ver la clase</button>`],
        [2, 'Ejemplos resueltos', `${t.ej.length} ejemplos paso a paso: ${TX.s2}`, `<button class="btn small" data-open="s2">Ver ejemplos</button>`],
        [3, TX.s3t, TX.s3, `<a class="btn small" href="#/practica/${tid}/concepto">Responder</a>`],
        [4, 'Práctica guiada', `Con pistas en orden (${HN.map(x => x.toLowerCase()).join(' → ')}) y respuesta ${TX.abierta}.`, `<a class="btn small" href="#/practica/${tid}/guiada">Practicar con pistas</a>`],
        [5, 'Práctica independiente', '3 niveles de 5 ejercicios (15 en total). Si vas perfecto, aceleras.', `<span class="row" style="gap:6px">${[1, 2, 3].map(k => `<a class="btn small ${s.lv && s.lv[k] > (F().reopen[tid] || 0) ? '' : ''}" href="#/practica/${tid}/n${k}">${s.lv && s.lv[k] > (F().reopen[tid] || 0) ? icon('check') : ''}Nivel ${k}</a>`).join('')}</span>`],
        [6, 'Errores frecuentes', 'Los errores que más se cometen en este subtema.', `<button class="btn small" data-open="s6">Ver errores</button>`],
        [7, 'Test del subtema', `10 preguntas, sin pistas. Apruebas con ${UM.pruebaSubtema} %.`, `<a class="btn small ${cs === 7 ? 'primary' : ''}" href="#/practica/${tid}/test">${s.test ? 'Repetir el test' : 'Hacer el test'}</a>`],
        [8, 'Repaso espaciado', `A los ${REVD} días, mezclado con otros subtemas.`, rv && enEsc(tid) ? `<a class="btn small" href="#/escalera/${tid}">En refuerzo: seguir</a>` : rv ? `<span class="small muted">${!RV && rv.box >= REV.length ? 'Repasos completos' : rv.due != null && rv.due <= now() ? `<a class="btn small" href="#/frepaso/${SID}">Repasar hoy</a>` : (RV && rv.box >= RV.consol ? 'Consolidado · próximo: ' : 'Próximo: ') + relDay(rv.due)}</span>` : `<span class="small muted">Se activa al aprobar</span>`]
      ];
      // Una materia puede cambiar los pasos (cfg.steps): recibe los de siempre y devuelve [k, título, texto, botón] en el
      // orden en que se muestran; el número que se ve es la posición en la lista (k sigue siendo el paso interno).
      const STEPS = cfg.steps ? cfg.steps(STEPS0, { tid, t, s, cs, d, C }) : STEPS0;
      const stepsHTML = `<ol class="steps card flush" aria-label="Pasos del subtema">${STEPS.map(([k, ti, de, btn], i) => `<li class="${stepDone(tid, k) ? 'done' : ''}${k === cs && !d ? ' cur' : ''}"><span class="sn">${stepDone(tid, k) ? icon('check') : cfg.steps ? i + 1 : k}</span><div class="st"><b>${ti}</b><span class="small muted">${de}</span></div>${btn}</li>`).join('')}</ol>`;
      // Lo que toca ahora, con un solo botón lleno. El botón sale de la lista de pasos (los tres niveles se vuelven uno).
      const domina = placeP(tid) === 'domina' && !d, iC = STEPS.findIndex(x => x[0] === cs), pc = STEPS[iC];
      const nv5 = [1, 2, 3].find(k => !(s.lv && s.lv[k] > (F().reopen[tid] || 0))) || 3;
      const pcBtn = !pc ? '' : cs === 5 ? `<a class="btn primary" href="#/practica/${tid}/n${nv5}">Empezar el nivel ${nv5}</a>` : pc[3].replace(/class="btn small[^"]*"/, 'class="btn primary"').replace('>Ver la clase<', '>Empezar la clase<');
      const ahora = d || !pc ? '' : `<div class="card paso-ahora"><p class="small muted">Ahora te toca · paso ${iC + 1} de ${STEPS.length}</p><h2>${pc[1]}</h2><p class="muted">${cs === 1 ? 'Léela sin apuro. Después vienen los ejemplos.' : pc[2]}</p><div class="row">${pcBtn}</div></div>`;
      const sec = (id, title, html, k, nextTxt) => `<details class="card lesson" id="${id}" ${k === cs && !d ? 'open' : ''}><summary><h3 style="display:inline">${title}</h3></summary>${html}
        <div class="row" style="margin-top:16px"><button class="btn ${stepDone(tid, k) ? '' : 'primary'}" data-mark="${k}">${stepDone(tid, k) ? 'Listo ✓' : nextTxt}</button></div></details>`;
      setView(`${backLink(MAT_URL, NAME)}
        <h1>${esc(t.title)}</h1><p class="meta" style="margin-bottom:16px">${sw(FS)}${esc(NAME)} · ${esc(nv.name)} · subtema ${t.codigo}${cfg.temaMeta ? cfg.temaMeta(t) : ''} · ≈&nbsp;${t.minutes}&nbsp;min · nivel ${m.level}/5 ${pill(tid)}</p>
        ${note}${domina ? skip : ''}${ahora}
        <details class="card pasos"${d ? ' open' : ''}><summary><h3>Los ${STEPS.length} pasos de este subtema</h3></summary>${stepsHTML}</details>
        <div class="card lesson"><h3>Al terminar podrás</h3><ul>${t.objetivo.map(o => `<li>${L.tex(o)}</li>`).join('')}</ul></div>
        ${sec('s1', '1 · Clase', L.tex(t.teoria, true), 1, 'Entendí la clase: ver los ejemplos')}
        ${sec('s2', '2 · Ejemplos resueltos', t.ej.map((e, i) => exampleHTML(t, e, i)).join(''), 2, 'Listo: ' + (TX.s2next || TX.s3t.toLowerCase()))}
        ${sec('s6', (TX.s6n || '6') + ' · Errores frecuentes', `<ul>${t.errores.map(o => `<li>${L.tex(o)}</li>`).join('')}</ul>`, 6, 'Entendido')}
        ${cfg.temaExtra ? cfg.temaExtra(t, { cs, d, sec, C }) : ''}${domina ? '' : skip}`);
      A.app().querySelectorAll('[data-open]').forEach(b => b.onclick = () => { const el = $('#' + b.dataset.open); el.open = true; el.scrollIntoView({ block: 'start' }); });
      A.app().querySelectorAll('[data-mark]').forEach(b => b.onclick = () => {
        const k = +b.dataset.mark; ST(tid)['d' + k] = now(); A.S.lessons[tid] = A.S.lessons[tid] || now(); save();
        if (k === 1) { EXT.tema(tid); const el = $('#s2'); if (el) { el.open = true; el.scrollIntoView({ block: 'start' }); } }
        else if (cfg.afterMark && cfg.afterMark(k, tid, C)) { /* la materia decide a dónde ir */ }
        else if (k === 2) go('#/practica/' + tid + '/concepto');
        else { EXT.tema(tid); }
      });
    };

    // ---------- Práctica: conceptual, guiada, independiente (3 niveles) y test del subtema ----------
    // post: lo que va después de los botones (la revisión, que es larga).
    const after = (tid, title, sub, html, primary, post) => {
      const r = route(), nx = r.find(x => x.tid !== tid);
      setView(`<h1>${title}</h1><p class="sub">${sub}</p>${html}
        <div class="row" style="margin-top:16px">${primary || `<a class="btn primary" href="#/tema/${tid}">Volver al subtema</a>`}${nx && done(tid) && !post ? `<a class="btn" href="#/tema/${nx.tid}">Seguir con ${esc(TOPIC[nx.tid].title)}</a>` : ''}<a class="btn" href="#/hoy">${post ? 'Terminar por hoy' : 'Hoy'}</a></div>${post || ''}`);
      enterView();
    };
    // Botón principal al terminar un test: lo siguiente de la ruta si aprobó; lo que falló, si no.
    const sigue = tid => { const nx = route().find(x => x.tid !== tid); return nx ? `<a class="btn primary" href="#/tema/${nx.tid}">Seguir con: ${esc(TOPIC[nx.tid].title)}</a>` : `<a class="btn primary" href="${MAT_URL}">Ver mi ruta</a>`; };
    const refuerza = tid => (enEsc(tid) ? `<a class="btn primary" href="#/escalera/${tid}">Practicar lo que fallé</a>` : `<a class="btn primary" href="#/practica/${tid}/n2">Volver a practicar</a>`);
    EXT.practica = (tid, mode) => {
      const t = TOPIC[tid];
      if (t.pending) return go('#/tema/' + tid);
      if (!mode) mode = cfg.defaultMode ? cfg.defaultMode(tid, curStep(tid), C) : curStep(tid) === 3 ? 'concepto' : curStep(tid) <= 4 ? 'guiada' : 'n' + ([1, 2, 3].find(k => !(ST(tid).lv || {})[k]) || 3);
      const back = '#/tema/' + tid, s = ST(tid);
      if (mode === 'concepto') {
        const used = [], items = [1, 2, 2, 3].map(d => { const id = pickQ(tid, { kinds: ['concepto', 'grafica'], d, avoid: used }); used.push(id); return mk(id); });
        return runSession({ title: TX.s3t + ' · ' + t.title, back, next: listNext(items), immediate: true, conf: true, idk: true, progress: r => [r.length + 1, items.length], nextLabel: r => (r.length < items.length ? 'Siguiente' : 'Ver resumen'),
          onDone: rs => { s.d3 = now(); markPrac(tid); save(); const sc = scoreOf(rs); after(tid, TX.s3t, `${sc.ok} de ${sc.n} correctas`, sc.hiWrong.length ? `<div class="notice">Respondiste ${plural(sc.hiWrong.length, 'pregunta', 'preguntas')} con mucha seguridad y sin acertar: son ideas a corregir. Las verás en Hoy.</div>` : `<div class="card"><p class="muted">Siguiente paso: la práctica guiada, con pistas y respuesta ${TX.abierta}.</p></div>`, `<a class="btn primary" href="#/practica/${tid}/guiada">Práctica guiada</a>`); } });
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
              `<div class="card ${pass ? 'unlocked' : ''}"><p class="small muted">${pass ? `El subtema queda completo. Mañana te toca un repaso corto para que no se te olvide; después vuelve cada vez más espaciado.` : 'Es normal necesitar varios intentos. Practica lo que fallaste y repite el test cuando quieras: las preguntas serán otras. Abajo está la revisión.'}</p></div>`,
              pass ? sigue(tid) : refuerza(tid), `<h2>Revisión</h2>${review(rs)}`);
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
          <li><b>Apruebas con ${UM.exoneracion} % o más y ninguna respuesta incorrecta dada con certeza 4 o 5</b> (eso sería ${/^err/i.test(ERRN) ? 'un' : 'una'} ${ERRN}).</li>
          <li>Si no apruebas, verás qué falló y podrás volver a intentarlo en ${UM.reintentoHoras} horas o después de practicar.</li>
          <li>Lo que saltes igual aparece en tus repasos y simulacros; si fallas allí, se reabre.</li></ul>
          ${hist ? `<p class="small muted">Último intento: ${hist.pct} % (${hist.pass ? 'aprobado' : 'no aprobado'}), ${fmtDateTime(hist.ts)}.</p>` : ''}
          ${wait ? `<p class="notice">Podrás intentarlo otra vez en ${hrs(wait)} o después de practicar.</p>` : `<div class="row"><button class="btn primary" id="go">Empezar</button><a class="btn" href="${back}">Mejor estudio primero</a></div>`}</div>`);
      const g = $('#go'); if (g) g.onclick = start;
    }
    EXT.prueba = tid => {
      const t = TOPIC[tid];
      if (t.pending) return go('#/tema/' + tid);
      exoIntro('Test para saltar el subtema', tname(tid), `<li>8 preguntas nuevas: ${MIXT}.</li>`, tid, [tid], '#/tema/' + tid, () => {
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
              `<div class="card ${pass ? 'unlocked' : ''}"><p class="small muted">${pass ? 'Quedó aprobado y sale de tu ruta. Mañana te toca un repaso corto; si fallas allí o en un simulacro, se reabre.' : `No apruebas porque ${why.join(' y ')}. Puedes volver a intentarlo en ${UM.reintentoHoras} horas o después de practicar este subtema.`}</p></div>`,
              pass ? sigue(tid) : `<a class="btn primary" href="#/tema/${tid}">Empezar el subtema</a>`, `<h2>Revisión</h2>${review(rs)}`);
          } });
      });
    };
    // Exoneración de una unidad completa: 3 preguntas por subtema pendiente. Los subtemas que salen perfectos
    // (sin concepciones erróneas) se aprueban aunque la unidad no; si no apruebas, quedan habilitados solo los que fallaste.
    RT.exo = uid => {
      const nv = NIV.find(n => n.id === uid); if (!nv || !A.isUnlocked(SID)) return go(MAT_URL);
      const pend = nv.topics.filter(id => TOPIC[id] && !TOPIC[id].pending && !done(id));
      if (!pend.length) { setView(`${backLink(MAT_URL, NAME)}<h1>${esc(nv.name)}</h1><div class="card empty">Ya completaste todos los subtemas de esta parte.</div>`); return; }
      // 3 preguntas por subtema; si quedan pocos subtemas, más por cada uno para que sean al menos 8.
      const per = Math.max(3, Math.ceil(8 / pend.length)), unidad = isUnit(nv) ? 'la unidad' : 'el nivel';
      exoIntro(`Saltar ${unidad} con una prueba`, nv.name, `<li>${pend.length * per} preguntas: ${per} por cada subtema pendiente (${pend.map(id => TOPIC[id].codigo).join(', ')}), con ${MIXT}.</li>
          ${pend.length > 1 ? `<li>Los subtemas que respondas perfecto quedan aprobados aunque ${unidad === 'la unidad' ? 'la unidad' : 'el nivel'} no.</li>` : ''}`, uid, pend, MAT_URL, () => {
        const items = [];
        enPrueba(() => pend.forEach(tid => {
          if (per > 3) return items.push(...mixedSet(tid, per, [2, 3, 2, 3, 2]));
          const used = []; MIX.slice(0, 3).forEach(([k, d]) => { const id = (k === 'fig' ? pickQ(tid, { fig: true, d, avoid: used, strict: true }) : pickQ(tid, { kinds: [k], d, avoid: used, strict: true })) || pickQ(tid, { d, avoid: used }); used.push(id); items.push(mk(id)); });
        }));
        const its = shuffle(items);
        runSession({ title: 'Prueba para saltar · ' + nv.name, back: MAT_URL, backLabel: 'Salir (no se guarda)', next: listNext(its), immediate: false, conf: true, idk: true, recMode: 'test', progress: r => [r.length + 1, its.length],
          onDone: rs => {
            const sc = scoreOf(rs), all = sc.pct >= UM.exoneracion && !sc.hiWrong.length, f = F(), ok = [], bad = [];
            pend.forEach(tid => { const x = rs.filter(r => r.t === tid); (all || (x.length && x.every(r => r.ok)) ? ok : bad).push(tid); });
            ok.forEach(tid => { A.S.passed[tid] = { ts: now(), score: 'unidad ' + sc.pct + ' %', exo: true, unit: uid }; schedule(tid); });
            (f.exo[uid] = f.exo[uid] || []).push({ ts: now(), pct: sc.pct, pass: all, ok, bad });
            if (!all) f.cool[uid] = now();
            save();
            setView(`<h1>${all ? `¡Saltaste ${unidad}!` : 'Saltaste una parte'}</h1><p class="sub">${esc(nv.name)} · ${sc.ok} de ${sc.n} correctas (${sc.pct} %)</p>
              <div class="grid g2"><div class="card ${ok.length ? 'unlocked' : ''}"><h3>Aprobados (${ok.length})</h3><ul class="small">${ok.map(id => `<li>${esc(tname(id))}</li>`).join('') || '<li>Ninguno</li>'}</ul></div>
              <div class="card"><h3>Habilitados para estudiar (${bad.length})</h3><p class="small muted">${bad.length ? 'Solo estos quedan en tu ruta.' : ''}${sc.hiWrong.length ? ' Hubo respuestas incorrectas con certeza alta: revisa las ideas a corregir.' : ''}</p><ul class="small">${bad.map(id => `<li><a href="#/tema/${id}">${esc(tname(id))}</a></li>`).join('') || '<li>Ninguno</li>'}</ul></div></div>
              <h2>Revisión</h2>${review(rs)}<div class="row" style="margin-top:16px"><a class="btn primary" href="${MAT_URL}">Ver mi ruta</a><a class="btn" href="#/hoy">Hoy</a></div>`);
            enterView();
          } });
      });
    };

    // ---------- Examen de unidad: re-diagnóstico y ganancia normalizada ----------
    RT.unidad = uid => {
      const nv = NIV.find(n => n.id === uid); if (!nv || !isUnit(nv) || !A.isUnlocked(SID)) return go(MAT_URL);
      const ts = nv.topics.filter(id => TOPIC[id] && !TOPIC[id].pending), left = ts.filter(id => !done(id));
      if (left.length) { setView(`${backLink(MAT_URL, NAME)}<h1>Examen de ${esc(nv.name)}</h1><div class="card"><p>Se habilita al completar todos los subtemas de la unidad. Te faltan:</p><ul>${left.map(id => `<li><a href="#/tema/${id}">${esc(tname(id))}</a></li>`).join('')}</ul></div>`); return; }
      const pre = F().pre[uid];
      setView(`${backLink(MAT_URL, NAME)}<h1>Examen de ${esc(nv.name)}</h1><p class="sub">Vuelve a medir la unidad con preguntas nuevas, como un segundo diagnóstico.</p>
        <div class="card"><ul><li>${ts.length * 2} preguntas: 2 por subtema (una conceptual o de gráfica y un problema).</li><li>Sin pistas; con tu nivel de certeza.</li>
        <li>Al final verás <b>cuánto mejoraste</b> desde tu diagnóstico${pre ? ` (${pre.pct} % en esta unidad)` : ''}.</li></ul>
        <div class="row"><button class="btn primary" id="go">Empezar</button></div></div>`);
      $('#go').onclick = () => {
        const items = [];
        enPrueba(() => ts.forEach(tid => { const a = pickQ(tid, { kinds: ['concepto', 'grafica'], d: 2 }); items.push(mk(a)); items.push(mk(pickQ(tid, { kinds: ['problema', 'pasos'], d: 3, avoid: [a] }))); }));
        runSession({ title: 'Examen de ' + nv.name, back: MAT_URL, backLabel: 'Salir (no se guarda)', next: listNext(items), immediate: false, conf: true, idk: true, progress: r => [r.length + 1, items.length],
          onDone: rs => {
            const sc = scoreOf(rs), p0 = pre ? pre.pct : null, g = p0 != null && p0 < 100 ? (sc.pct - p0) / (100 - p0) : null, f = F();
            (f.unit[uid] = f.unit[uid] || []).push({ ts: now(), post: sc.pct, pre: p0, g });
            ts.forEach(tid => { const x = rs.filter(r => r.t === tid); if (x.length && x.every(r => !r.ok)) f.rev[tid] = { box: 0, due: startOfDay(now()) }; });
            save();
            const lvl = g == null ? '' : g >= 0.7 ? 'alta' : g >= 0.3 ? 'media' : 'baja';
            setView(`<h1>Examen de ${esc(nv.name)}</h1><p class="sub">${sc.ok} de ${sc.n} correctas · ${sc.pct} %</p>
              <div class="card hero"><h3>${p0 != null ? `Antes ${p0} % → ahora ${sc.pct} %` : `Resultado: ${sc.pct} %`}</h3>
              <p class="muted">${g != null ? (g < 0 ? 'Esta vez salió más bajo que en el diagnóstico. Repasa abajo lo que falló.' : `Recuperaste el <b class="gain">${Math.round(g * 100)} %</b> de lo que te faltaba (mejora ${lvl}). De 30 % a 70 % es una mejora media; más de 70 %, alta.`) : 'No hay un diagnóstico previo de esta unidad para comparar.'}</p></div>
              ${rs.some(r => !r.ok) ? '<p class="small">Los subtemas con las dos preguntas falladas vuelven hoy a tus repasos.</p>' : ''}
              <h2>Revisión</h2>${review(rs)}<div class="row" style="margin-top:16px"><a class="btn primary" href="${MAT_URL}">Ver mi ruta</a>${SIMS().map((s, k) => `<button class="btn" data-sim="${k}">${esc(s.label)}</button>`).join('')}</div>`);
            enterView(); A.app().querySelectorAll('[data-sim]').forEach(b => b.onclick = () => SIMS()[+b.dataset.sim].start());
          } });
      };
    };

    // ---------- Repasos espaciados (1, 3, 7 y 14 días) con intercalado ----------
    RT.frepaso = () => {
      const due = dueRev().sort((a, b) => F().rev[a].due - F().rev[b].due).slice(0, 5);
      if (!due.length) return go('#/repasos');
      const per = due.map(tid => { const a = pickQ(tid, { d: 2 }); return [mk(a, { tag: tid }), mk(pickQ(tid, { d: 3, avoid: [a] }), { tag: tid })]; });
      // Intercalado: se alternan los subtemas (A, B, C, A, B, C) en vez de hacer uno por uno.
      const items = []; [0, 1].forEach(k => per.forEach(p => items.push(p[k])));
      runSession({ title: 'Repaso de ' + NAME, back: '#/repasos', next: listNext(items), immediate: true, conf: true, idk: true, recMode: 'review', record: true, progress: r => [r.length + 1, items.length], nextLabel: r => (r.length < items.length ? 'Siguiente' : 'Ver resumen'),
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
            <div class="row" style="margin-top:16px"><a class="btn primary" href="#/hoy">Volver a Hoy</a><a class="btn" href="${MAT_URL}">${esc(NAME)}</a></div>`);
          enterView();
        } });
    };
    EXT.repasosExtra = () => {
      if (!A.isUnlocked(SID)) return '';
      const all = Object.entries(F().rev).filter(([t, r]) => TOPIC[t] && r.due != null).sort((a, b) => a[1].due - b[1].due), due = all.filter(([, r]) => r.due <= now());
      if (!all.length) return '';
      return `<h2>${esc(NAME)}: repasos espaciados</h2><div class="card"><p class="small muted">Cada subtema que completas vuelve a los ${REV.join(', ')} días, mezclado con otros. Si lo fallas, vuelve mañana; si lo saltaste con un test y lo fallas, se reabre.</p>
        ${due.length ? `<p><b>${plural(due.length, 'subtema', 'subtemas')} para hoy.</b></p><a class="btn primary" href="#/frepaso/${SID}">Repasar ${esc(NAME)}</a>` : ''}
        <div class="tw"><table><tr><th>Subtema</th><th>Cuándo</th><th>Paso</th></tr>${all.slice(0, 12).map(([t, r]) => `<tr><td>${esc(tname(t))}</td><td>${relDay(r.due)}</td><td>${Math.min(r.box + 1, REV.length)} de ${REV.length}</td></tr>`).join('')}</table></div></div>`;
    };

    // ---------- Repasos versión 2 (repaso.js; por ahora solo Matemática) ----------
    // Lo nuevo frente a la versión 1: los repasos no terminan (30 y 60 días y después mantenimiento), se ajustan a la
    // fecha del examen, lo fallado se vuelve a intentar en la misma sesión con otro ejercicio después de ver la idea
    // clave (recuperación sucesiva), acertar dudando no sube de paso a la primera, siempre se mezclan al menos 3
    // subtemas y hay un repaso mezclado de todo lo aprobado para antes del examen.
    if (RV) {
      const isoDia = t => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
      const PASO = r => (r.box >= REV.length ? 'Mantenimiento' : `${r.box + 1} de ${REV.length}`);
      // La idea clave del subtema (en Matemática, la idea y la regla de la pizarra; en las demás, el método de cada lección), para volver a estudiarla tras un error.
      const ideaOf = tid => {
        const t = TOPIC[tid];
        if (t && t.leccion && SID !== 'mat' && window.RMAT && window.RMAT.ideaDe) return L.tex(window.RMAT.ideaDe(t.leccion), true);
        const h = String((t && (t.idea || t.teoria)) || ''), i = h.indexOf('<div class="when">');
        return i > 0 && h.indexOf('<div class="board">') === 0 ? L.tex(h.slice(0, i) + '</div>', true) : '';
      };
      const relearnBox = (res, retry) => {
        if (res.ok) return '';
        const idea = ideaOf(res.t);
        return `<div class="relearn">${idea ? `<details class="small" open><summary><b>Vuelve a mirar la idea clave de ${esc(tname(res.t))}</b></summary>${idea}</details>` : ''}
          <p class="small muted" style="margin:8px 0 0">${retry ? `Esta era tu segunda oportunidad. El subtema vuelve pronto a tus repasos; si quieres, repasa <a href="#/tema/${res.t}">la clase completa</a>.` : RV.reaprender ? 'Lee la solución y la idea clave sin apuro: al final de este repaso te toca otro ejercicio de este subtema, con otros datos.' : ''}</p></div>`;
      };
      // Sesión con segunda oportunidad: items de la primera vuelta y, al terminarla, un ejercicio nuevo de cada
      // subtema que fallaste (después de haber visto la solución y la idea clave).
      function relearnSession(o) {
        const used = {}; o.items.forEach(it => (used[it.tag] = used[it.tag] || []).push(it.qid));
        let k = 0, retries = null;
        const missed = rs => [...new Set(rs.filter(r => r.rol !== 'retry' && !r.ok).map(r => r.tag))];
        const total = rs => o.items.length + (retries ? retries.length : RV.reaprender ? missed(rs).length : 0);
        runSession({ title: o.title, back: o.back, immediate: true, conf: true, idk: true, recMode: 'review', record: true, sinEscalera: true,
          next: rs => {
            if (k < o.items.length) return o.items[k++];
            if (!RV.reaprender) return null;
            if (!retries) retries = missed(rs).map(tid => { const id = pickQ(tid, { d: 2, avoid: used[tid] || [] }); return id ? mk(id, { tag: tid, rol: 'retry' }) : null; }).filter(Boolean);
            return retries[k++ - o.items.length] || null;
          },
          onAnswer: (res, it) => { res.rol = it.rol || 'due'; res.tag = it.tag; },
          tagLine: it => (it.rol === 'retry' ? '<span class="pill gui">Segunda oportunidad</span>' : it.rol === 'extra' ? '<span class="pill">Para mezclar</span>' : ''),
          extraFb: res => relearnBox(res, res.rol === 'retry'),
          progress: rs => [rs.length + 1, total(rs)], nextLabel: rs => (rs.length < total(rs) ? 'Siguiente' : 'Ver resumen'),
          onDone: o.onDone });
      }
      const resTxt = { solido: 'lo dominas', solido2: 'otra vez bien', fragil: 'bien, pero dudaste', tropiezo: 'fallaste una', olvido: 'se te olvidó', bien: 'bien', };
      RT.frepaso = () => {
        const f = F(), due = dueRev().filter(t => TOPIC[t].qids.length).sort((a, b) => f.rev[a].due - f.rev[b].due).slice(0, RV.porSesion);
        if (!due.length) return go('#/repasos');
        // Intercalado mínimo: con pocos subtemas para hoy se suma alguno aprobado que todavía no toca, primero de la
        // misma unidad (los problemas parecidos son los que más cuesta distinguir) y el repasado hace más tiempo.
        const extra = [];
        if (due.length < RV.minMezcla) {
          const nv = new Set(due.map(t => (nivelOf(t) || {}).id));
          Object.entries(f.rev).filter(([t, r]) => TOPIC[t] && !TOPIC[t].pending && TOPIC[t].qids.length && !due.includes(t) && r.due != null && done(t) && !enEsc(t))
            .map(([t, r]) => ({ t, same: nv.has((nivelOf(t) || {}).id) ? 0 : 1, last: r.last || 0 }))
            .sort((a, b) => a.same - b.same || a.last - b.last).slice(0, RV.minMezcla - due.length).forEach(c => extra.push(c.t));
        }
        const DS = [2, 3, 2, 3];
        const grupos = due.map(tid => { const ids = []; for (let i = 0; i < RV.porSubtema; i++) { const id = pickQ(tid, { d: DS[i], avoid: ids }); if (id) ids.push(id); } return { tid, items: ids.map(id => mk(id, { tag: tid, rol: 'due' })) }; })
          .concat(extra.map(tid => { const id = pickQ(tid, { d: 2 }); return { tid, items: id ? [mk(id, { tag: tid, rol: 'extra' })] : [] }; }));
        const items = RR.intercalar(grupos.filter(g => g.items.length)).map(x => x.item);
        relearnSession({ title: 'Repaso de ' + NAME, back: '#/repasos', items, onDone: rs => {
          const f = F(), hoy = now(), E = examDate(), rows = [];
          due.concat(extra).forEach(tid => {
            const orig = rs.filter(r => r.tag === tid && r.rol !== 'retry'), rt = rs.find(r => r.tag === tid && r.rol === 'retry');
            if (!orig.length || !f.rev[tid]) return;
            let res, nota = '';
            if (extra.includes(tid)) { const x = RR.calificarExtra(RV, f.rev[tid], orig, hoy); f.rev[tid] = x.r; res = x.res; }
            else {
              const x = RR.calificar(RV, f.rev[tid], orig, rt ? rt.ok : null, HI, tid, hoy, E); f.rev[tid] = x.r; res = x.res;
              if (x.reabrir && done(tid) && (A.S.passed[tid] || ST(tid).test)) { reopen(tid, 'fallaste su repaso espaciado y también la segunda oportunidad'); nota = 'Se reabrió: vuelve a tu ruta para que repases la clase.'; }
            }
            if (rt) nota = nota || (rt.ok ? 'En la segunda oportunidad acertaste.' : 'La segunda oportunidad tampoco salió.');
            rows.push({ tid, res, nota, r: f.rev[tid] });
          });
          save();
          const o = rs.filter(r => r.rol !== 'retry'), sc = scoreOf(o), rtn = rs.filter(r => r.rol === 'retry');
          setView(`<h1>Repaso terminado</h1><p class="sub">${sc.ok} de ${sc.n} correctas en la primera vuelta${rtn.length ? ` · segunda oportunidad: ${rtn.filter(r => r.ok).length} de ${rtn.length}` : ''}.</p>
            <div class="card flush"><div class="tw"><table><tr><th>Subtema</th><th>Hoy</th><th>Paso</th><th>Próximo repaso</th></tr>${rows.map(x => `<tr><td><a href="#/tema/${x.tid}">${esc(tname(x.tid))}</a>${x.nota ? `<br><span class="small muted">${esc(x.nota)}</span>` : ''}</td><td>${esc(resTxt[x.res] || '')}</td><td>${PASO(x.r)}</td><td>${relDay(x.r.due)}</td></tr>`).join('')}</table></div></div>
            <div class="card"><p class="small muted" style="margin:0">Todo bien y con seguridad: subes un paso y el próximo repaso se aleja. Bien pero dudando: repites el intervalo; la próxima vez que salga bien, subes. Una mal: bajas un paso y vuelve en 2 días. Todo mal: vuelve mañana${E ? '. Ningún repaso cae después de tu examen' : ''}.</p></div>
            <div class="row" style="margin-top:16px"><a class="btn primary" href="#/hoy">Volver a Hoy</a><a class="btn" href="#/repasos">Repasos</a></div>`);
          enterView();
        } });
      };

      // ---------- Repaso mezclado (acumulativo, para antes del examen) ----------
      const mezclaPool = () => FS.topics.filter(t => !t.pending && t.qids.length && done(t.id) && (!t.base || F().rev[t.id])).map(t => t.id);
      const mezclaDue = () => {
        if (!A.isUnlocked(SID)) return null;
        const m = F().mezcla || {};
        return RR.mezclaAviso(RV, { hechos: mezclaPool().length, ultima: m.last || 0, hoy: now(), examen: examDate() });
      };
      RT.mezcla = () => {
        if (!A.isUnlocked(SID)) return go('#/hoy');
        const pool = mezclaPool(), N = RV.mezcla.preguntas, E = examDate(), m = F().mezcla || {};
        const faltan = E != null ? RR.diasEntre(now(), E) : null;
        setView(`${backLink('#/repasos', 'Repasos')}<h1>Repaso mezclado de ${esc(NAME)}</h1><p class="sub">Un ejercicio de cada subtema que ya aprobaste, todo mezclado, como en el examen.</p>
          <div class="card"><ul><li><b>Por qué mezclado:</b> cuando los ejercicios vienen por tema ya sabes qué método usar. En el examen no: primero tienes que reconocer qué te piden. Practicar mezclado entrena justo eso.</li>
          <li>${Math.min(N, Math.max(pool.length, 0))} ejercicios con corrección inmediata; primero entran los subtemas más débiles y los que repasaste hace más tiempo.</li>
          <li>Lo que falles lo vuelves a intentar al final con otro ejercicio, y vuelve pronto a tus repasos.</li>
          ${faltan != null && faltan >= 0 ? `<li>Faltan <b>${plural(faltan, 'día', 'días')}</b> para tu examen.</li>` : ''}${m.last ? `<li class="muted">Último repaso mezclado: ${fmtDate(m.last)}${m.hist && m.hist.length ? ` (${m.hist[m.hist.length - 1].ok} de ${m.hist[m.hist.length - 1].n})` : ''}.</li>` : ''}</ul>
          ${pool.length >= 3 ? '<button class="btn primary" id="go">Empezar</button>' : `<p class="small">Se habilita cuando apruebes al menos 3 subtemas (llevas ${pool.length}).</p>`}</div>`);
        const g = $('#go'); if (!g) return;
        g.onclick = () => {
          const f = F(), cands = pool.map(tid => ({ tid, box: f.rev[tid] ? Math.min(f.rev[tid].box, REV.length) : 2, last: f.rev[tid] ? f.rev[tid].last || 0 : 0 }));
          const tids = RR.elegirMezcla(cands, N);
          // Con pocos subtemas aprobados, una segunda vuelta por los más débiles (sin repetir el ejercicio).
          const grupos = tids.map(tid => ({ tid, items: [] }));
          let left = N;
          for (let k = 0; left > 0 && k < 3; k++) grupos.forEach(gr => { if (left <= 0) return; const id = pickQ(gr.tid, { d: k ? 3 : 2, avoid: gr.items.map(x => x.qid) }); if (id) { gr.items.push(mk(id, { tag: gr.tid, rol: 'due' })); left--; } });
          const items = RR.intercalar(grupos.filter(x => x.items.length)).map(x => x.item);
          relearnSession({ title: 'Repaso mezclado de ' + NAME, back: '#/repasos', items, onDone: rs => {
            const f = F(), hoy = now(), o = rs.filter(r => r.rol !== 'retry'), sc = scoreOf(o), bad = [...new Set(o.filter(r => !r.ok).map(r => r.tag))];
            bad.forEach(tid => { f.rev[tid] = RR.porFallo(RV, f.rev[tid], hoy, 2); });
            const mm = f.mezcla || (f.mezcla = {}); mm.last = hoy; (mm.hist = mm.hist || []).push({ ts: hoy, ok: sc.ok, n: sc.n }); if (mm.hist.length > 20) mm.hist.shift();
            save();
            setView(`<h1>Repaso mezclado terminado</h1><p class="sub">${sc.ok} de ${sc.n} correctas · ${sc.pct} %</p>
              ${bad.length ? `<div class="card"><h3>Para reforzar</h3><p class="small muted">Vuelven a tus repasos en 2 días como mucho.</p><ul>${bad.map(t => `<li><a href="#/tema/${t}">${esc(tname(t))}</a></li>`).join('')}</ul></div>` : '<div class="card unlocked"><p>¡Todo bien! Lo aprobado sigue firme.</p></div>'}
              <h2>Revisión</h2>${review(o)}<div class="row" style="margin-top:16px"><a class="btn primary" href="#/hoy">Volver a Hoy</a><a class="btn" href="#/repasos">Repasos</a></div>`);
            enterView();
          } });
        };
      };

      EXT.repasosExtra = () => {
        if (!A.isUnlocked(SID)) return '';
        const f = F(), conFecha = Object.entries(f.rev).filter(([t, r]) => TOPIC[t] && r.due != null), all = conFecha.filter(([t]) => !enEsc(t)).sort((a, b) => a[1].due - b[1].due), due = all.filter(([, r]) => r.due <= now()), nEsc = conFecha.length - all.length;
        const E = examDate(), faltan = E != null ? RR.diasEntre(now(), E) : null, pool = mezclaPool(), md = mezclaDue();
        return `<h2>${esc(NAME)}: repasos espaciados</h2><div class="card"><p class="small muted">Cada subtema que apruebas vuelve a los ${REVD} días, mezclado con otros. Si fallas, lo vuelves a intentar en el mismo repaso con otro ejercicio, y vuelve antes.</p>
          ${due.length ? `<p><b>${plural(due.length, 'subtema', 'subtemas')} para hoy.</b></p><a class="btn primary" href="#/frepaso/${SID}">Repasar ${esc(NAME)}</a>` : conFecha.length ? '<p class="small">Hoy no te toca ningún subtema.</p>' : '<p class="small">Cuando apruebes el test de un subtema, sus repasos aparecen aquí.</p>'}
          <div class="row" style="margin-top:16px;align-items:center"><label for="exf-${SID}"><b>Fecha de tu examen</b></label><input type="date" id="exf-${SID}" value="${esc(A.S.profile.examDate || '')}" min="${isoDia(now())}"><button class="btn small" id="exs-${SID}">Guardar</button>${E != null ? `<button class="btn small" id="exc-${SID}">Quitar</button>` : ''}</div>
          <p class="small muted" style="margin:8px 0 0">${E != null ? (faltan >= 0 ? `Faltan ${plural(faltan, 'día', 'días')}. Ningún repaso cae después del examen: los que caerían después se adelantan a su última semana.` : 'La fecha ya pasó: los repasos siguen su ritmo normal.') : 'Con la fecha, los repasos se ordenan para llegar frescos al examen.'}</p>
          ${pool.length >= 3 ? `<div class="row" style="margin-top:16px;align-items:center"><a class="btn ${md && !due.length ? 'primary' : ''}" href="#/mezcla/${SID}">Repaso mezclado</a><span class="small muted">${md ? 'Te toca uno.' : 'Un ejercicio de cada subtema aprobado, todo mezclado.'}</span></div>` : ''}
          ${all.length ? `<div class="tw" style="margin-top:16px"><table><tr><th>Subtema</th><th>Cuándo</th><th>Paso</th></tr>${all.slice(0, 15).map(([t, r]) => `<tr><td>${esc(tname(t))}</td><td>${relDay(r.due)}</td><td>${PASO(r)}</td></tr>`).join('')}</table></div>${all.length > 15 ? `<p class="small muted">y ${all.length - 15} más.</p>` : ''}` : ''}${nEsc ? `<p class="small muted">${plural(nEsc, 'subtema está', 'subtemas están')} en refuerzo (arriba): ${nEsc === 1 ? 'vuelve' : 'vuelven'} a esta lista cuando ${nEsc === 1 ? 'quede dominado' : 'queden dominados'}.</p>` : ''}</div>`;
      };
      EXT.repasosBind = () => {
        const inp = $('#exf-' + SID), sv = $('#exs-' + SID), cl = $('#exc-' + SID);
        if (sv && inp) sv.onclick = () => {
          const v = inp.value, E = RR.parseFecha(v);
          if (v && E == null) return;
          if (A.setExamDate(v)) routes.repasos();
        };
        if (cl) cl.onclick = () => { A.setExamDate(''); routes.repasos(); };
      };
      EXT.onExamDate = () => { const E = examDate(); if (E != null) RR.alinear(RV, F().rev, now(), E); };
      // La escalera dejó dominado un subtema: sus dos repasos en días distintos valen por los dos primeros pasos, y el
      // siguiente se cuenta desde hoy.
      EXT.escDominado = tid => { const r = F().rev[tid]; if (!r) return; r.box = Math.max(r.box | 0, Math.min(2, REV.length)); delete r.frag; r.last = now(); r.due = RR.proximo(RV, tid, r.box, now(), examDate()); };
      EXT.mezclaDue = mezclaDue;
      EXT.mezclaCard = p => {
        const md = mezclaDue(); if (!md) return '';
        const txt = md.motivo === 'examen' ? `Faltan ${plural(md.faltan, 'día', 'días')} para tu examen. Un ejercicio de cada subtema aprobado, mezclados como en el examen.` : 'Un ejercicio de cada subtema aprobado, mezclados: así practicas reconocer qué método usar.';
        return `<div class="card mission" data-k="mezcla"><h3>Repaso mezclado de ${esc(NAME)}</h3><p class="meta">${sw(FS)}${esc(NAME)} · Repaso acumulativo</p><p class="muted small">${txt}</p><a class="btn ${p}" href="#/mezcla/${SID}">Empezar</a></div>`;
      };
    }

    // ---------- Misión: corregir una concepción errónea ----------
    let misMap = null;
    function misQids(k) {
      if (!misMap) {
        misMap = {};
        FS.topics.forEach(t => t.qids.forEach(qid => { for (let sd = 1; sd <= 6; sd++) { let q; try { q = inst(qid, sd * 101); } catch (e) { continue; } (q.mis || []).concat(q.why && q.why.mis ? q.why.mis : []).forEach(m => { if (m) (misMap[m] = misMap[m] || new Set()).add(qid); }); } }));
      }
      return [...(misMap[k] || [])];
    }
    RT.idea = k => {
      if (!MIS[k] || !A.isUnlocked(SID)) return go('#/hoy');
      const m = F().misc[k] || {}, pool = misQids(k), tp = m.topic && TOPIC[m.topic] ? m.topic : null;
      setView(`${backLink('#/hoy', 'Hoy')}<h1>Corrige una idea</h1><p class="sub">Respondiste con mucha seguridad algo que se basa en esta idea. Es lo primero que conviene corregir: una idea equivocada y segura bloquea todo lo que viene después.</p>
        <div class="card board"><h4>La idea equivocada</h4><p><b>«${esc(MIS[k].t)}»</b></p><h4>${TX.idea}</h4><p>${L.tex(MIS[k].exp)}</p>${tp ? `<p class="small">Más en <a href="#/tema/${tp}">${esc(tname(tp))}</a>.</p>` : ''}</div>
        <div class="card"><h3>Comprueba que ya la corregiste</h3><p class="small muted">4 preguntas que suelen engañar con esta idea. La superas con 3 de 4 y sin respuestas incorrectas dadas con certeza alta.</p>
        ${pool.length ? '<button class="btn primary" id="go">Empezar</button>' : '<p class="small">No hay preguntas cargadas para esta idea.</p>'}</div>`);
      const g = $('#go'); if (!g) return;
      g.onclick = () => {
        const items = shuffle(pool).slice(0, 4); while (items.length < 4 && pool.length) items.push(shuffle(pool)[0]);
        const its = items.map(id => mk(id));
        runSession({ title: 'Corrige una idea · ' + MIS[k].t, back: '#/hoy', next: listNext(its), immediate: true, conf: true, idk: true, progress: r => [r.length + 1, its.length], nextLabel: r => (r.length < its.length ? 'Siguiente' : 'Ver resultado'),
          onDone: rs => {
            const sc = scoreOf(rs), pass = sc.ok >= 3 && !sc.hiWrong.length, mm = F().misc[k] || (F().misc[k] = { n: 0, hi: 0 });
            if (pass) mm.resolved = now();
            save();
            setView(`<h1>${pass ? '¡Idea corregida!' : 'Todavía no'}</h1><p class="sub">${sc.ok} de ${sc.n} correctas</p><div class="card ${pass ? 'unlocked' : ''}"><p class="muted">${pass ? 'Sale de tu plan. Si la idea vuelve a aparecer con certeza alta, regresará.' : 'Relee la explicación y vuelve a intentarlo: las preguntas serán otras.'}</p></div>
              <div class="row" style="margin-top:16px"><a class="btn primary" href="#/hoy">Volver a Hoy</a>${pass ? '' : `<a class="btn" href="#/idea/${SID}/${k}">Intentar otra vez</a>`}</div>`);
            enterView();
          } });
      };
    };

    // ---------- Hoy: misiones de la materia ----------
    function simDue() {
      if (!A.isUnlocked(SID)) return null;
      const f = F(), last = f.lastSim || 0, doneAny = FS.topics.some(t => !t.base && done(t.id));
      if (!doneAny) return null;
      const unitDone = NIV.filter(n => !n.base && n.topics.every(id => done(id) || TOPIC[id].pending)).find(n => (f.unit[n.id] || []).some(u => u.ts > last));
      if (unitDone) return 'Terminaste ' + unitDone.name.split(' · ')[0] + ': toca comprobarlo con tiempo real.';
      if (now() - last >= 14 * DAY) return last ? 'Pasaron dos semanas desde tu último simulacro.' : 'Haz tu primer simulacro: muestra cómo te va con tiempo real.';
      return null;
    }
    EXT.hoyCards = canPrimary => {
      if (!A.isUnlocked(SID)) return [];
      const out = [], om = openMis(), dr = dueRev();
      let prim = canPrimary;
      const p = () => { const r = prim; prim = false; return r ? 'primary' : ''; };
      if (om.length) { const [k] = om[0]; out.push(`<div class="card mission" data-k="idea"><h3>Corrige una idea: «${esc(MIS[k].t)}»</h3><p class="meta">${sw(FS)}${esc(NAME)} · Idea equivocada</p><p class="muted small">Respondiste con mucha seguridad algo que se basa en esta idea. Corregirla pronto ayuda a entender lo que sigue.</p><a class="btn ${p()}" href="#/idea/${SID}/${k}">Corregir la idea</a></div>`); }
      if (dr.length) out.push(`<div class="card mission" data-k="repaso"><h3>Repaso de ${esc(NAME)}: ${plural(dr.length, 'subtema', 'subtemas')}</h3><p class="meta">${sw(FS)}${esc(NAME)} · Repaso espaciado</p><p class="muted small">${dr.slice(0, 3).map(t => esc(TOPIC[t].title)).join(', ')}${dr.length > 3 ? '…' : ''}. Mezclados, para que el examen no te sorprenda.</p><a class="btn ${p()}" href="#/frepaso/${SID}">Repasar</a></div>`);
      if (EXT.mezclaCard) { const mc = EXT.mezclaCard('__P__'); if (mc) out.push(mc.replace('__P__', p())); }
      const ue = NIV.find(n => !n.base && n.topics.every(id => done(id) || TOPIC[id].pending) && !(F().unit[n.id] || []).length);
      if (ue) out.push(`<div class="card mission" data-k="unidad"><h3>Examen de ${esc(ue.name.split(' · ')[0])}</h3><p class="meta">${sw(FS)}${esc(NAME)} · Examen de la unidad</p><p class="muted small">Completaste la unidad. Este examen mide cuánto mejoraste desde el diagnóstico.</p><a class="btn ${p()}" href="#/unidad/${SID}/${ue.id}">Hacer el examen</a></div>`);
      const sd = simDue();
      if (sd) { const sm = cfg.simCard ? cfg.simCard(C) : null; if (sm) out.push(`<div class="card mission" data-k="sim"><h3>${esc(sm.title)}</h3><p class="meta">${sw(FS)}${esc(NAME)} · ${esc(sm.meta)}</p><p class="muted small">${sd} ${sm.text}</p><button class="btn ${p()}" data-fsim="${SID}">Empezar el simulacro</button></div>`); }
      return out;
    };
    EXT.hoyBind = () => { A.app().querySelectorAll(`[data-fsim="${SID}"]`).forEach(b => b.onclick = () => { const sm = cfg.simCard && cfg.simCard(C); if (sm) sm.start(); }); };

    // Después de un simulacro: se registra la fecha y se reabren los subtemas aprobados con menos de 50 %.
    EXT.afterExam = ex => {
      const secs = (ex.sections || []).filter(s => s.subj === SID && s.submitted);
      if (!secs.length) return;
      const f = F(); f.lastSim = ex.finished || now();
      const st = {};
      secs.forEach(s => s.qids.forEach(id => { const q = inst(id, s.seeds && s.seeds[id]), t = q.topic; st[t] = st[t] || { ok: 0, n: 0 }; st[t].n++; if (A.okAns(q, s.answers[id])) st[t].ok++; }));
      const re = [];
      Object.entries(st).forEach(([t, v]) => {
        if (v.ok < v.n && f.rev[t]) { if (RV) f.rev[t] = RR.porFallo(RV, f.rev[t], now(), 1); else { f.rev[t].box = 0; f.rev[t].due = startOfDay(now()) + DAY; } }
        if (done(t) && v.n >= 2 && v.ok / v.n < 0.5 && !TOPIC[t].base) { reopen(t, 'en un simulacro acertaste menos de la mitad'); re.push(t); }
      });
      ex.reopened = re; if (cfg.afterExam) cfg.afterExam(ex, C); save();
    };

    // ---------- Diagnóstico ----------
    // Parte A: herramientas (2 por herramienta; se saltan las aprobadas en Matemática). Parte B: una pregunta
    // conceptual o de gráfica por subtema. Parte C: dos problemas por subtema. Mínimo 3 preguntas por subtema.
    // Adaptativo: empieza en dificultad media; si aciertas sube, si fallas baja y revisa el prerrequisito.

    // ---------- Lo propio de cada materia ----------
    const C = { A, T, L, FS, SID, NAME, MAT_URL, EXT, RT, REG, mathDone, equiv, equivBy, UM, REV, HI, MIS, ERR, MICRO, NIV, ORD, H24, F, ST, nivelOf, isUnit, tname, plural, save, now,
      freshSeed, done, howDone, placeP, pill, PILL, prereqClosure, needTool, route, noteMis, openMis, schedule, dueRev, reopen, markPrac, exoWait, hrs,
      hasFig, capacity, exhausted, pickQ, mk, mixedSet, CRI, CRI3, hasWhy, CRIT, criPill, misBox, microBox, runSession, listNext, review, scoreOf, stepDone, curStep, after, exoIntro, misQids, simDue, SIMS, TX };
    const X = cfg.extend ? cfg.extend(C) || {} : {};
    ['diagSize', 'startDiag', 'diagnostico', 'resultado', 'migrate'].forEach(k => { if (X[k]) EXT[k] = X[k]; });
    // Repasos versión 2: los «repasos completos» de la versión 1 (sin próxima fecha) pasan a mantenimiento. Matemática
    // lo hace en su propio migrate. Devuelve true si cambió algo, para que app.js lo guarde.
    if (RV && SID !== 'mat') { const mg = EXT.migrate; EXT.migrate = S => { const a = mg ? mg(S) : false; const rev = S[KEY] && S[KEY].rev; return (rev ? RR.migrar(RV, rev, Date.now()) > 0 : false) || a === true; }; }
    Object.assign(OWN, { route, done, placeP, F, C });
    if (SID === 'fis') Object.assign(window.__rumboFis = window.__rumboFis || {}, { route, done, placeP, freshSeed, F, misQids, stepDone, curStep, dueRev, openMis }, X.test || {});
    else window['__rumbo_' + SID] = Object.assign({ route, done, placeP, freshSeed, F, misQids, stepDone, curStep, dueRev, openMis, C }, X.test || {});
  });
  };
})();
