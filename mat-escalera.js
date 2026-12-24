/* Rumbo · Escalera de refuerzo de todas las materias (nació en Matemática, Fase 4 de las explicaciones v3).
 * Si un estudiante falla una y otra vez el mismo subtema, la escalera cambia el TIPO de ayuda en cada nivel:
 *   1 corrección → 2 lección completa → 3 tema base (máx. 2 temas previos) → 4 repaso días después → dominado.
 * Diseño aprobado: /mnt/project-files/rumbo-explicaciones/FASE-3-escalera.md (copia del resumen en CAMBIOS.md).
 *
 * Dos partes:
 *  - window.RESC.motor(C, dep): motor PURO. No toca el DOM, ni localStorage, ni Date.now(): recibe la hora (t)
 *    en cada llamada. Así se prueba con un reloj simulado (pruebas/mat-escalera-pruebas.js).
 *  - Un plugin (window.RUMBO_PLUGINS) con la interfaz: pantalla #/escalera/<subtema>, aviso en la práctica,
 *    "Refuerzo de hoy" en Hoy y en Repasos. Se carga después de mat-curso.js.
 * Los números (umbrales, días) viven SOLO en temario-*.js → "escalera". El estado vive en S.<materia>.esc[subtema]
 * (S.matc.esc, S.fis.esc, S.quic.esc, S.lenc.esc),
 * dentro del progreso del navegador (entra en la copia de seguridad de Ajustes). No guarda datos personales.
 */
(function () {
  'use strict';
  const DAY = 864e5;
  const sod = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const addDays = (t, n) => { const d = new Date(sod(t)); d.setDate(d.getDate() + n); return d.getTime(); };
  const DEF = {
    fallosParaLeccion: [2, 4], ejerciciosTrasLeccion: 3, aciertosMinimosTrasLeccion: 2,
    temasPreviosMax: 2, preguntasPorTemaPrevio: 3, aciertosMinimosTemaPrevio: 2,
    repasoSeguidosParaLograr: 2, repasoMaxEjercicios: 4, repasosParaDominar: 2,
    conFechaExamen: { fraccion: 0.15, minDias: 1, maxDias: 7, ultimoDiaAntesDelExamen: 1 },
    sinFechaExamen: [2, 5], maxSeguidosMismoSubtema: 8
  };
  // Modos sin escalera (diagnóstico, simulacros, tests): solo dejan una corrección pendiente.
  const APAGADA = new Set(['diag', 'exam', 'test']);
  // Fases en las que el subtema no está en la escalera (un fallo en práctica lo hace entrar al nivel 1).
  const QUIETA = new Set(['fuera', 'dominado', 'n4-espera']);
  // Fases que esperan una lección: los ejercicios que se hagan mientras tanto no cambian de nivel.
  const ESPERA = new Set(['n2-leccion', 'n3-chequeo', 'n3-leccion-previo']);
  const PASO = { n1: 1, 'n2-leccion': 2, 'n2-ej': 2, 'n3-chequeo': 3, 'n3-leccion-previo': 3, 'n3-vuelta': 3, 'n4-espera': 4, n4: 4 };
  const NOMBRE = ['', 'corrección', 'lección completa', 'tema base', 'repaso'];

  function motor(C0, dep) {
    const C = Object.assign({}, DEF, C0 || {});
    C.conFechaExamen = Object.assign({}, DEF.conFechaExamen, (C0 || {}).conFechaExamen || {});
    dep = dep || {};
    const nuevo = () => ({ fase: 'fuera', desde: 0, hist: [], ses: null, prev: null, ip: 0, rep: [], due: null, hasta: null, pausaDe: null, seg: 0, saltos: 0, pend: null, err: null, nRep: 0 });

    function cambiar(st, fase, t) {
      st.fase = fase; st.desde = t; st.seg = 0;
      st.ses = fase === 'n2-ej' || fase === 'n3-vuelta' ? { n: 0, ok: 0, q: [] } : fase === 'n4' ? { n: 0, racha: 0, q: [] } : null;
      if (fase === 'n1' || fase === 'fuera' || fase === 'dominado' || fase === 'n4-espera') { st.prev = null; st.ip = 0; }
    }
    // Fecha del próximo repaso (inicio del día). k = repasos ya logrados.
    function fechaRepaso(k, t) {
      const hoy = sod(t), ex = dep.examen ? dep.examen() : null, X = C.conFechaExamen;
      if (ex != null && sod(ex) >= hoy) {
        const faltan = Math.round((sod(ex) - hoy) / DAY), limite = addDays(ex, -X.ultimoDiaAntesDelExamen);
        if (limite <= hoy) return hoy;   // ya no cabe ningún repaso antes del examen: queda para hoy
        const dias = Math.min(X.maxDias, Math.max(X.minDias, Math.round(X.fraccion * faltan)));
        return Math.min(addDays(hoy, dias), limite);
      }
      const L = C.sinFechaExamen;   // sin fecha (o el examen ya pasó)
      return addDays(hoy, L[Math.min(k, L.length - 1)]);
    }
    // Al guardar la fecha del examen: un repaso ya programado para después del límite se adelanta.
    function alinear(E, t) {
      const ex = dep.examen ? dep.examen() : null, hoy = sod(t); if (ex == null || sod(ex) < hoy) return;
      const lim = Math.max(hoy, addDays(ex, -C.conFechaExamen.ultimoDiaAntesDelExamen));
      Object.keys(E).forEach(k => { const st = E[k]; if (st.fase === 'n4-espera' && st.due != null && st.due > lim) st.due = lim; });
    }
    function programar(st, t) {
      cambiar(st, 'n4-espera', t);
      st.due = fechaRepaso(st.rep.length, t);
      return { tipo: 'espera', fecha: st.due };
    }
    function pausa(st, t, de) { cambiar(st, 'pausa', t); st.pausaDe = de; st.hasta = addDays(t, 1); return { tipo: 'pausa', fecha: st.hasta }; }
    function entrarN1(st, t, err) { cambiar(st, 'n1', t); st.rep = []; st.due = null; st.err = err || null; return { tipo: 'n1' }; }
    // Temas previos para el chequeo: los de menor dominio primero; si empatan, el orden del temario.
    function candidatos(tid) {
      if (dep.sinNivel3 && dep.sinNivel3(tid)) return [];
      const ps = (dep.previos ? dep.previos(tid) : []).slice();
      const dom = p => (dep.dominio ? dep.dominio(p) : 0), ord = p => (dep.orden ? dep.orden(p) : 0);
      return ps.sort((a, b) => dom(a) - dom(b) || ord(a) - ord(b)).slice(0, C.temasPreviosMax);
    }
    function avanzarPrevio(st, t) {
      st.ip++;
      const prev = st.prev, ip = st.ip;
      if (ip < prev.length) { cambiar(st, 'n3-chequeo', t); st.prev = prev; st.ip = ip; return { tipo: 'n3', previo: prev[ip].tid }; }
      cambiar(st, 'n3-vuelta', t); st.prev = prev; st.ip = ip;
      return { tipo: 'vuelta' };
    }

    // Estado de un subtema a la hora t (aplica lo que el tiempo cambia: fin de la pausa o del corte, día del repaso).
    function actual(E, tid, t) {
      const st = E[tid] || (E[tid] = nuevo());
      if (st.hasta != null && t >= st.hasta) {
        st.hasta = null;
        if (st.fase === 'pausa') { entrarN1(st, t, null); st.desdePausa = true; }
      }
      if (st.fase === 'n4-espera' && st.due != null && t >= st.due) cambiar(st, 'n4', t);
      return st;
    }
    const fallosRecientes = st => st.hist.filter(h => !h.neutral).slice(-C.fallosParaLeccion[1]).filter(h => !h.ok).length;

    // Una respuesta de un ejercicio DEL SUBTEMA. info: { modo, qid, seed, sel, help, libre }.
    function responder(E, tid, ok, t, info) {
      info = info || {}; ok = !!ok;
      const st = actual(E, tid, t), modo = info.modo || 'practice';
      const h = { ts: t, ok, qid: info.qid || null, modo, fase: st.fase };
      if (ok && info.help) h.neutral = true;   // acertar con pistas no cuenta ni a favor ni en contra
      st.hist.push(h); if (st.hist.length > 30) st.hist.shift();
      const err = ok ? null : { qid: info.qid || null, seed: info.seed == null ? null : info.seed, sel: info.sel == null ? null : info.sel, visto: !APAGADA.has(modo) };
      if (APAGADA.has(modo)) {
        if (ok) return { tipo: 'nada' };
        st.pend = { n: (st.pend ? st.pend.n : 0) + 1, modo, ts: t };
        if (QUIETA.has(st.fase) || st.fase === 'pausa') { st.hasta = null; entrarN1(st, t, err); }
        return { tipo: 'pendiente' };
      }
      if (st.hasta != null) return { tipo: 'en-pausa', fecha: st.hasta };
      if (h.neutral) return { tipo: 'nada' };
      const antes = st.fase; let ev;
      if (info.libre || ESPERA.has(st.fase)) ev = { tipo: 'libre' };
      else if (QUIETA.has(st.fase)) ev = ok ? { tipo: 'nada' } : entrarN1(st, t, err);
      else if (st.fase === 'n1') {
        if (ok) { st.pend = null; ev = programar(st, t); }
        else if (fallosRecientes(st) >= C.fallosParaLeccion[0]) { cambiar(st, 'n2-leccion', t); st.err = err; ev = { tipo: 'n2' }; }
        else { st.err = err; ev = { tipo: 'n1' }; }
      } else if (st.fase === 'n2-ej' || st.fase === 'n3-vuelta') {
        const s = st.ses; s.n++; if (ok) s.ok++; s.q.push(info.qid);
        if (s.n < C.ejerciciosTrasLeccion) ev = { tipo: 'sigue', n: s.n, de: C.ejerciciosTrasLeccion };
        else if (s.ok >= C.aciertosMinimosTrasLeccion) ev = programar(st, t);
        else if (st.fase === 'n2-ej') {
          const ps = candidatos(tid);
          if (ps.length) { cambiar(st, 'n3-chequeo', t); st.prev = ps.map(p => ({ tid: p, n: 0, ok: 0, est: 'pend' })); st.ip = 0; ev = { tipo: 'n3', previo: ps[0] }; }
          else ev = pausa(st, t, 'n2-ej');
        } else ev = pausa(st, t, 'n3-vuelta');
      } else if (st.fase === 'n4') {
        const s = st.ses; s.n++; s.racha = ok ? s.racha + 1 : 0; s.q.push(info.qid);
        const need = C.repasoSeguidosParaLograr;
        if (s.racha >= need) {
          const dia = sod(t);
          if (!st.rep.includes(dia)) st.rep.push(dia);   // dos repasos el mismo día cuentan como uno
          st.nRep++; st.ultimas = s.q.slice();
          if (st.rep.length >= C.repasosParaDominar) { cambiar(st, 'dominado', t); st.due = null; ev = { tipo: 'dominado' }; }
          else { ev = programar(st, t); ev.tipo = 'repaso-logrado'; }
        } else if (need - s.racha > C.repasoMaxEjercicios - s.n) {
          st.ultimas = s.q.slice(); entrarN1(st, t, Object.assign({}, err || {}, { visto: true })); ev = { tipo: 'repaso-fallado' };
        } else ev = { tipo: 'sigue', n: s.n, de: C.repasoMaxEjercicios };
      } else ev = { tipo: 'nada' };
      // Girar en falso: demasiados ejercicios seguidos del mismo subtema sin cambiar de nivel.
      if (st.fase === antes && ev.tipo !== 'nada') {
        st.seg++;
        if (st.seg >= C.maxSeguidosMismoSubtema) { st.hasta = addDays(t, 1); ev = { tipo: 'corte', fecha: st.hasta }; }
      }
      return ev;
    }
    // Una respuesta del chequeo de un tema previo (nivel 3). El tema previo no abre su propia escalera.
    function responderPrevio(E, tid, ok, t) {
      const st = actual(E, tid, t);
      if (st.fase !== 'n3-chequeo' || !st.prev || !st.prev[st.ip]) return { tipo: 'nada' };
      const p = st.prev[st.ip]; p.n++; if (ok) p.ok++;
      if (p.n < C.preguntasPorTemaPrevio) return { tipo: 'sigue', n: p.n, de: C.preguntasPorTemaPrevio };
      if (p.ok >= C.aciertosMinimosTemaPrevio) { p.est = 'bien'; const ev = avanzarPrevio(st, t); return Object.assign(ev, { tipo: ev.tipo === 'n3' ? 'previo-bien-n3' : 'previo-bien', bien: p.tid }); }
      p.est = 'flojo'; const prev = st.prev, ip = st.ip;
      cambiar(st, 'n3-leccion-previo', t); st.prev = prev; st.ip = ip;
      return { tipo: 'previo-flojo', previo: p.tid };
    }
    // El estudiante terminó de ver la lección (la del subtema en el nivel 2 o la del tema previo en el 3).
    function leccionVista(E, tid, t) {
      const st = actual(E, tid, t);
      if (st.fase === 'n2-leccion') { cambiar(st, 'n2-ej', t); return { tipo: 'n2-ej' }; }
      if (st.fase === 'n3-leccion-previo') { st.prev[st.ip].est = 'leccion'; return avanzarPrevio(st, t); }
      return { tipo: 'nada' };
    }
    // "Prefiero intentar otro ejercicio ahora": queda registrado; el ejercicio que sigue no cambia de nivel.
    function saltar(E, tid, t) { const st = actual(E, tid, t); st.saltos++; return st.saltos; }
    function paso(st) {
      const f = st.fase === 'pausa' ? st.pausaDe : st.fase, n = PASO[f];
      return n ? { n, de: 4, nombre: NOMBRE[n] } : null;
    }
    // Lo que toca hoy: subtemas con un paso pendiente (sin pausa ni corte) o con su repaso del día.
    function hoy(E, t) {
      const pri = st => (st.pend ? 0 : st.fase === 'n4' ? 2 : 1);
      return Object.keys(E).map(tid => ({ tid, st: actual(E, tid, t) }))
        .filter(x => x.st.hasta == null && !QUIETA.has(x.st.fase) && x.st.fase !== 'pausa')
        .sort((a, b) => pri(a.st) - pri(b.st) || a.st.desde - b.st.desde);
    }
    const proximos = (E, t) => Object.keys(E).map(tid => ({ tid, st: actual(E, tid, t) })).filter(x => x.st.fase === 'n4-espera' || x.st.hasta != null)
      .sort((a, b) => (a.st.due || a.st.hasta) - (b.st.due || b.st.hasta));
    return { C, nuevo, actual, responder, responderPrevio, leccionVista, saltar, paso, hoy, proximos, fechaRepaso, alinear, candidatos };
  }

  // Elegir la plantilla del próximo ejercicio. Primero las que no están agotadas ni se acaban de usar; dentro de
  // ellas, las de cálculo si se piden. Si todas están agotadas, se repite la de uso menos reciente y se avisa.
  // o: { qids, avoid, agotada(id), calc(id), preferCalc, reciente(id) → índice de uso (menor = hace más) }
  function elegir(o) {
    const all = o.qids || [], avoid = o.avoid || [], ag = o.agotada || (() => false), calc = o.calc || (() => true), rnd = o.azar || Math.random;
    const libre = all.filter(id => !avoid.includes(id) && !ag(id)), fresca = all.filter(id => !ag(id));
    let pool = libre.length ? libre : fresca, repetida = false;
    if (!pool.length) {
      repetida = true;
      const rec = o.reciente || (() => 0);
      pool = all.filter(id => !avoid.includes(id)); if (!pool.length) pool = all.slice();
      const m = Math.min(...pool.map(rec)); pool = pool.filter(id => rec(id) === m);
    }
    if (o.preferCalc) { const c = pool.filter(calc); if (c.length) pool = c; }
    if (!pool.length) return null;
    return { qid: pool[Math.floor(rnd() * pool.length)], repetida };
  }

  const RESC = window.RESC = { motor, elegir, sod, addDays, DAY, DEF, PASO, NOMBRE };

  // ====================================================================================================
  // Interfaz (plugin de la app)
  // ====================================================================================================
  // Una materia entra a la escalera si su temario trae el bloque "escalera". Todas usan el mismo motor y las mismas
  // pantallas; cada una guarda su estado en su propio progreso.
  const VISTAS = {}, FB = {}, ACTIVAS = new Set();
  RESC.activa = sid => ACTIVAS.has(sid || 'mat');
  RESC.fb = (r, q, scfg) => (q && FB[q.subj] ? FB[q.subj](r, q, scfg) : '');
  (window.RUMBO_PLUGINS = window.RUMBO_PLUGINS || []).push(function (A) {
    [['mat', 'matc', 'MAT'], ['fis', 'fis', 'FIS'], ['qui', 'quic', 'QUI'], ['len', 'lenc', 'LEN']].forEach(([sid, clave, t]) => montar(A, sid, clave, window['RUMBO_TEMARIO_' + t]));
    A.routes.escalera = tid => { const v = A.TOPIC[tid] && VISTAS[A.TOPIC[tid].subj]; return v ? v(tid) : A.go('#/repasos'); };
  });
  function montar(A, SID, CLAVE, T) {
    const X = A.EXT.subj[SID], SUBJ = A.SUBJ[SID];
    if (!T || !T.escalera || !X || !X.esc || !SUBJ) return;
    const { TOPIC, Q, esc, go, setView, enterView, backLink, inst, msol, qhead, fmtDate, icon } = A;
    const K = X.esc, CE = T.escalera || {}, now = () => Date.now();
    const MICRO = SUBJ.MICRO || {};
    const ORD = SUBJ.topics.map(t => t.id);
    const previosDe = tid => ((CE.temasPrevios && CE.temasPrevios[tid]) || (TOPIC[tid] && TOPIC[tid].prereq) || []).filter(p => TOPIC[p] && !TOPIC[p].pending);
    const examen = () => { const v = A.S.profile && A.S.profile.examDate; if (!v || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return null; const [y, m, d] = v.split('-').map(Number); return new Date(y, m - 1, d).getTime(); };
    const M = motor(CE, { previos: previosDe, dominio: p => A.mastery(p).level, orden: p => ORD.indexOf(p), sinNivel3: tid => (CE.sinNivel3 || []).includes(tid), examen });
    const E = () => { const S = A.S, m = S[CLAVE] || (S[CLAVE] = {}); return m.esc || (m.esc = {}); };
    const save = () => A.save();
    const tname = tid => `${TOPIC[tid].codigo} ${TOPIC[tid].title}`;
    const esMia = tid => !!(TOPIC[tid] && TOPIC[tid].subj === SID);
    const fecha = ts => { const d = Math.round((sod(ts) - sod(now())) / DAY); return d <= 0 ? 'hoy' : d === 1 ? 'mañana' : fmtDate(ts); };
    // Reparto con los repasos espaciados de curso.js: mientras un subtema está en la escalera, su repaso espera; cuando
    // queda dominado, vuelve a los repasos espaciados.
    X.enEscalera = tid => { const e = E(); if (!e[tid]) return false; const f = M.actual(e, tid, now()).fase; return f !== 'fuera' && f !== 'dominado'; };
    const dominio = (tid, ev) => { if (ev && ev.tipo === 'dominado' && X.escDominado) X.escDominado(tid); return ev; };
    const exam0 = X.onExamDate;
    X.onExamDate = () => { if (exam0) exam0(); M.alinear(E(), now()); };
    const ULT = {};   // último cambio de cada subtema (para el mensaje de la pantalla)

    // ---------- Escuchar las respuestas de toda la app ----------
    // app.js avisa cada intento (record). La escalera ignora sus propios ejercicios (modo "escalera"): esos los
    // registra la pantalla de la escalera directamente, porque sabe si son del subtema o de un tema previo.
    // Tampoco cuenta los repasos espaciados v2 (sinEscalera): ahí un fallo ya tiene su segunda oportunidad y su fecha.
    (window.RUMBO_ON_RECORD = window.RUMBO_ON_RECORD || []).push((qid, ok, opts) => {
      const q = Q[qid]; if (!q || q.subj !== SID || !esMia(q.topic) || !opts || opts.mode === 'escalera' || opts.sinEscalera) return;
      const modo = opts.prueba ? 'test' : opts.mode === 'etapas' ? 'practice' : opts.mode;
      ULT[q.topic] = dominio(q.topic, M.responder(E(), q.topic, ok, now(), { modo, qid, seed: opts.seed, sel: typeof opts.sel === 'number' ? opts.sel : null, help: opts.help }));
    });
    // La microlección vieja (2 fallos seguidos del mismo tipo) la reemplaza la escalera, y el repaso de
    // problemas equivalentes del Registro de errores no se usa en estas materias (lo hace la escalera).
    ACTIVAS.add(SID);
    (window.RUMBO_REPASO_PROPIO = window.RUMBO_REPASO_PROPIO || []).push(SID);

    // ---------- Aviso dentro de la práctica normal (curso.js → fbExtra) ----------
    const TX = {
      n1: 'Mira la explicación y luego prueba uno parecido.',
      n2: 'Este tema todavía no encaja. Mira la lección completa y luego prueba 3 ejercicios nuevos.',
      n3: p => `Puede que lo que falta esté un paso antes: ${esc(tname(p))}. Hagamos un chequeo rápido de 3 preguntas.`,
      bien: (p, tid) => `${esc(tname(p))} está bien. Volvamos a ${esc(tname(tid))} con 3 ejercicios nuevos.`,
      flojo: (p, tid) => `Repasemos ${esc(tname(p))}: una explicación corta y su lección. Después volvemos a ${esc(tname(tid))}.`,
      espera: (tid, f) => `Listo por hoy con ${esc(tname(tid))}. Volvemos a él ${f === 'hoy' ? 'hoy mismo' : f === 'mañana' ? 'mañana' : 'el ' + f}, con ejercicios nuevos, para que se quede.`,
      logrado: f => `Lo recordaste días después. Un repaso más, ${f === 'mañana' || f === 'hoy' ? f : 'el ' + f}, y queda dominado.`,
      dominado: tid => `${esc(tname(tid))} queda dominado. Volverá de vez en cuando en tus repasos para que no se olvide.`,
      fallado: tid => `Se te escapó un poco con los días; es normal. Volvamos a ${esc(tname(tid))} desde la corrección, con ejercicios nuevos.`,
      corte: tid => `Ya hiciste bastantes de ${esc(tname(tid))} seguidos. Descansa este tema: mañana vuelve con otra mirada.`,
      pausa: 'Hoy no salió. Mañana lo retomamos con ejercicios nuevos.',
      pend: (tid, modo) => `De tu ${modo === 'diag' ? 'diagnóstico' : modo === 'test' ? 'test' : 'simulacro'}: ${esc(tname(tid))} tiene una corrección pendiente.`,
      n4: 'Repaso con ejercicios nuevos. Termina cuando aciertes 2 seguidos.',
      prim: 'Seguir con el paso recomendado', sec: 'Prefiero intentar otro ejercicio ahora'
    };
    const barra = st => { const p = M.paso(st); if (!p) return ''; return `<div class="esc-paso" role="group" aria-label="Paso ${p.n} de ${p.de}: ${p.nombre}"><span class="small"><b>Paso ${p.n} de ${p.de}:</b> ${p.nombre}</span><span class="esc-seg" aria-hidden="true">${[1, 2, 3, 4].map(k => `<i class="${k < p.n ? 'ok' : k === p.n ? 'cur' : ''}"></i>`).join('')}</span></div>`; };
    function mensaje(ev, tid) {
      if (!ev) return '';
      switch (ev.tipo) {
        case 'espera': return TX.espera(tid, fecha(ev.fecha));
        case 'repaso-logrado': return TX.logrado(fecha(ev.fecha));
        case 'dominado': return TX.dominado(tid);
        case 'repaso-fallado': return TX.fallado(tid);
        case 'corte': return TX.corte(tid);
        case 'pausa': return TX.pausa;
        case 'n2': return TX.n2;
        case 'n3': return TX.n3(ev.previo);
        case 'previo-bien': return TX.bien(ev.bien, tid);
        case 'previo-bien-n3': return `${esc(tname(ev.bien))} está bien. ` + TX.n3(ev.previo);
        case 'previo-flojo': return TX.flojo(ev.previo, tid);
        default: return '';
      }
    }
    // En la práctica normal del subtema: tras un fallo, una línea con el paso; si sube de nivel, el botón principal
    // lleva a la escalera y el secundario deja seguir con otro ejercicio (queda registrado).
    FB[SID] = (r, q, scfg) => {
      if (!q || !esMia(q.topic) || (scfg && scfg.recMode === 'escalera')) return '';
      const tid = q.topic, ev = ULT[tid]; delete ULT[tid];
      if (!ev || ev.tipo === 'nada' || ev.tipo === 'libre' || ev.tipo === 'sigue' || ev.tipo === 'en-pausa') return '';
      const st = M.actual(E(), tid, now());
      if (ev.tipo === 'n1') return `<div class="esc-aviso">${barra(st)}<p class="small" style="margin:4px 0 0">${TX.n1} El siguiente ejercicio es uno parecido.</p></div>`;
      const txt = mensaje(ev, tid); if (!txt) return '';
      const fuerte = ['n2', 'n3', 'corte', 'pausa', 'repaso-fallado'].includes(ev.tipo);
      return `<div class="esc-aviso">${barra(st)}<p style="margin:4px 0 0">${txt}</p>${fuerte && ev.tipo !== 'corte' ? `<div class="row" style="margin-top:8px"><a class="btn small primary" href="#/escalera/${tid}">${TX.prim}</a><button class="btn small" data-esc-otro="${tid}">${TX.sec}</button></div>` : ''}</div>`;
    };
    // "Prefiero intentar otro ejercicio ahora" dentro de la práctica: se registra y sigue la sesión.
    if (typeof document !== 'undefined') document.addEventListener('click', e => {
      const b = e.target.closest && e.target.closest('[data-esc-otro]'); if (!b || !esMia(b.dataset.escOtro)) return;
      M.saltar(E(), b.dataset.escOtro, now()); save();
      const nx = document.getElementById('next'); if (nx) nx.click();
    });

    // ---------- Pantalla de la escalera: #/escalera/<subtema> ----------
    const cuerpo = html => `<div class="card esc">${html}</div>`;
    const botones = (prim, sec) => `<div class="row" style="margin-top:16px">${prim}${sec ? `<button class="btn" id="esc-otro">${TX.sec}</button>` : ''}</div>`;
    const aviso = () => (A.S.settings && A.S.settings.escAviso ? '' : '<p class="small muted esc-nota">Tu progreso se guarda en este navegador. Si cambias de dispositivo, usa Ajustes → Descargar copia.</p>');
    function vista(tid) {
      if (!esMia(tid)) return go('#/repasos');
      const t = now(), st = M.actual(E(), tid, t), ev = ULT[tid]; delete ULT[tid];
      const msg = mensaje(ev, tid), head = `${backLink('#/repasos', 'Repasos')}<h1>${esc(TOPIC[tid].title)}</h1><p class="sub">Subtema ${esc(TOPIC[tid].codigo)} · escalera de refuerzo</p>${barra(st)}${msg && !['n2', 'n3', 'previo-flojo', 'previo-bien-n3'].includes(ev.tipo) ? `<div class="notice info">${msg}</div>` : ''}`;
      let html = '';
      const lanzar = (tipo, label) => `<button class="btn primary" id="esc-go" data-tipo="${tipo}">${label || TX.prim}</button>`;
      if (st.hasta != null) {
        html = cuerpo(`<p>${st.fase === 'pausa' ? TX.pausa : TX.corte(tid)}</p><p class="small muted">Vuelve a estar disponible ${fecha(st.hasta)}.</p>${botones('<a class="btn primary" href="#/hoy">Volver a Hoy</a>')}`);
      } else if (st.fase === 'fuera') {
        html = cuerpo(`<p>Este subtema no tiene pasos pendientes de refuerzo.</p>${botones(`<a class="btn primary" href="#/tema/${tid}">Ir al subtema</a>`)}`);
      } else if (st.fase === 'dominado') {
        html = cuerpo(`<p>${TX.dominado(tid)}</p>${botones(`<a class="btn primary" href="#/hoy">Volver a Hoy</a>`)}`);
      } else if (st.fase === 'n4-espera') {
        html = cuerpo(`${msg ? '' : `<p>${TX.espera(tid, fecha(st.due))}</p>`}<p class="small muted">Mientras tanto puedes seguir con otros temas.</p>${botones('<a class="btn primary" href="#/hoy">Volver a Hoy</a>', true)}`);
      } else if (st.fase === 'n1') {
        const e = st.err, q = e && e.qid && Q[e.qid] && !e.visto ? inst(e.qid, e.seed) : null;
        html = cuerpo(`${st.pend ? `<p class="small"><b>${TX.pend(tid, st.pend.modo)}</b></p>` : ''}<p>${TX.n1}</p>${q ? `<div class="esc-fallado"><p class="small muted" style="margin:0 0 8px">El ejercicio que fallaste:</p>${qhead(q)}${msol(q, typeof e.sel === 'number' ? e.sel : null)}</div>` : ''}${botones(lanzar('n1'), true)}`);
      } else if (st.fase === 'n2-leccion') {
        html = cuerpo(`<p>${TX.n2}</p>${botones(`<a class="btn primary" href="#esc-leccion">${TX.prim}</a>`, true)}`) + `<div class="card lesson" id="esc-leccion"><h2 style="margin-top:0">Lección completa: ${esc(TOPIC[tid].title)}</h2>${K.lesson(tid)}<div class="row" style="margin-top:16px"><button class="btn primary" id="esc-visto">Ya la vi: 3 ejercicios nuevos</button></div></div>`;
      } else if (st.fase === 'n2-ej' || st.fase === 'n3-vuelta') {
        const s = st.ses, n = M.C.ejerciciosTrasLeccion;
        html = cuerpo(`<p>${st.fase === 'n3-vuelta' ? `Volvamos a ${esc(tname(tid))} con ${n} ejercicios nuevos.` : `Ahora ${n} ejercicios nuevos de ${esc(tname(tid))}.`}${s.n ? ` Llevas ${s.n} de ${n}.` : ''}</p>${botones(lanzar('ej'), true)}`);
      } else if (st.fase === 'n3-chequeo') {
        const p = st.prev[st.ip];
        html = cuerpo(`<p>${ev && ev.tipo === 'previo-bien-n3' ? msg : TX.n3(p.tid)}${p.n ? ` Llevas ${p.n} de ${M.C.preguntasPorTemaPrevio}.` : ''}</p>${botones(lanzar('previo'), true)}`);
      } else if (st.fase === 'n3-leccion-previo') {
        const p = st.prev[st.ip].tid, pe = st.prevErr, mc = Object.keys(MICRO).filter(k => MICRO[k].tema === p).slice(0, 1);
        html = cuerpo(`<p>${TX.flojo(p, tid)}</p>${botones(`<a class="btn primary" href="#esc-leccion">${TX.prim}</a>`, true)}`)
          + (mc.length ? `<div class="micro"><b>Explicación corta: ${esc(MICRO[mc[0]].t)}</b><p style="margin:6px 0 0">${window.RFIS.tex(MICRO[mc[0]].html, true)}</p></div>` : '')
          + (pe && pe.qid && Q[pe.qid] && Q[pe.qid].topic === p ? `<div class="card esc-fallado"><p class="small muted" style="margin:0 0 8px">Una pregunta del chequeo que no salió, con su explicación:</p>${qhead(inst(pe.qid, pe.seed))}${msol(inst(pe.qid, pe.seed), pe.sel)}</div>` : '')
          + `<div class="card lesson" id="esc-leccion"><h2 style="margin-top:0">Lección: ${esc(TOPIC[p].title)}</h2>${K.lesson(p)}<div class="row" style="margin-top:16px"><button class="btn primary" id="esc-visto">Ya la vi: volver a ${esc(TOPIC[tid].title)}</button></div></div>`;
      } else if (st.fase === 'n4') {
        html = cuerpo(`<p>${TX.n4}</p>${botones(lanzar('repaso'), true)}`);
      }
      setView(head + html + aviso());
      if (A.S.settings && !A.S.settings.escAviso) { A.S.settings.escAviso = t; save(); }
      const $ = s => A.app().querySelector(s);
      const g = $('#esc-go'); if (g) g.onclick = () => sesion(tid, g.dataset.tipo);
      const o = $('#esc-otro'); if (o) o.onclick = () => { M.saltar(E(), tid, now()); save(); sesion(tid, 'libre'); };
      const v = $('#esc-visto'); if (v) v.onclick = () => { ULT[tid] = M.leccionVista(E(), tid, now()); save(); vista(tid); };
      A.app().querySelectorAll('a[href="#esc-leccion"]').forEach(a => a.onclick = e => { e.preventDefault(); const l = $('#esc-leccion'); if (l) l.scrollIntoView({ block: 'start' }); });
    }

    // Una tanda de ejercicios de la escalera, con el motor de sesiones del curso (corrección inmediata, explicación
    // con "Si elegiste…", respuestas escritas con formas equivalentes). Termina cuando el paso cambia.
    const reciente = tid => { const h = E()[tid] ? E()[tid].hist : []; return h.slice(-3).map(x => x.qid).filter(Boolean); };
    function plantilla(tid, avoid, preferCalc) {
      const h = E()[tid] ? E()[tid].hist.map(x => x.qid) : [];
      const r = elegir({ qids: TOPIC[tid].qids, avoid, agotada: K.exhausted, calc: id => Q[id].kind !== 'concepto', preferCalc, reciente: id => h.lastIndexOf(id) });
      if (r && r.repetida) { const st = E()[tid]; if (st) { st.agotados = (st.agotados || 0) + 1; } }
      return r ? r.qid : TOPIC[tid].qids[0];
    }
    function sesion(tid, tipo) {
      const st0 = M.actual(E(), tid, now()), fase0 = st0.fase, ip0 = st0.ip, used = [];
      if (st0.ses && st0.ses.q) used.push(...st0.ses.q.filter(Boolean));
      if (st0.fase === 'n4' && st0.ultimas) used.push(...st0.ultimas);
      if (st0.fase === 'n1' && st0.err) st0.err.visto = true;
      let fin = false;
      const termino = () => { const st = M.actual(E(), tid, now()); return st.fase !== fase0 || st.ip !== ip0 || st.hasta != null; };
      const next = rs => {
        if (rs.length && (fin || tipo === 'libre' || termino())) return null;
        let qid;
        if (tipo === 'previo') { const st = E()[tid]; const p = st.prev[st.ip].tid; qid = plantilla(p, used, false); used.push(qid); return K.mk(qid, { tag: 'previo' }); }
        if (tipo === 'n1') { const e = E()[tid].err; qid = e && e.qid && Q[e.qid] && Q[e.qid].topic === tid ? e.qid : plantilla(tid, reciente(tid), false); }
        else qid = plantilla(tid, tipo === 'libre' ? reciente(tid) : used.concat(reciente(tid)), tipo === 'ej');
        used.push(qid);
        return K.mk(qid);
      };
      const titulo = { n1: 'Corrección', ej: 'Ejercicios nuevos', previo: 'Chequeo rápido', repaso: 'Repaso', libre: 'Otro ejercicio' }[tipo] || 'Escalera';
      K.runSession({
        title: `${titulo} · ${TOPIC[tid].title}`, back: '#/escalera/' + tid, backLabel: 'Salir', immediate: true, idk: true, open: true, recMode: 'escalera', next,
        onAnswer: (res, it) => {
          const t = now();
          if (it.tag === 'previo' && !res.ok) E()[tid].prevErr = { qid: it.qid, seed: it.seed, sel: typeof res.sel === 'number' ? res.sel : null };
          ULT[tid] = it.tag === 'previo' ? M.responderPrevio(E(), tid, res.ok, t) : dominio(tid, M.responder(E(), tid, res.ok, t, { modo: 'escalera', qid: it.qid, seed: it.seed, sel: typeof res.sel === 'number' ? res.sel : null, help: res.help, libre: tipo === 'libre' }));
          fin = termino(); save();
        },
        nextLabel: () => (fin || tipo === 'libre' ? TX.prim : 'Siguiente'),
        onDone: () => { go('#/escalera/' + tid); vista(tid); enterView(); }
      });
    }
    VISTAS[SID] = vista;

    // ---------- Refuerzo de hoy (Hoy y Repasos) y contador del menú ----------
    const etiqueta = x => { const p = M.paso(x.st); return x.st.pend ? 'Corrección pendiente' : p ? `Paso ${p.n} de 4: ${p.nombre}` : ''; };
    // Lo que falló en el diagnóstico (o en un simulacro) y nunca estudió no es refuerzo: es un tema nuevo. Espera a que abra
    // su clase; mientras tanto, la ruta lo trae cuando toca.
    const estudiado = tid => !!A.S.lessons[tid] || K.empezado(tid);
    const deHoy = () => M.hoy(E(), now()).filter(x => !x.st.pend || estudiado(x.tid));
    function tarjetaHoy(prim) {
      const L = deHoy(); if (!L.length) return '';
      return `<div class="card mission" data-k="refuerzo"><h3>Refuerzo de hoy</h3><p class="meta">${A.sw(SUBJ)}${esc(SUBJ.name)} · Lo que fallaste, paso a paso</p>
        <ul class="esc-lista">${L.slice(0, 4).map(x => `<li><a href="#/escalera/${x.tid}">${esc(tname(x.tid))}</a> <span class="small muted">· ${esc(etiqueta(x))}</span></li>`).join('')}</ul>
        ${L.length > 4 ? `<p class="small muted">Y ${L.length - 4} más en Repasos.</p>` : ''}<a class="btn ${prim ? 'primary' : ''}" href="#/escalera/${L[0].tid}">${TX.prim}</a></div>`;
    }
    const hoyCards0 = X.hoyCards, repasos0 = X.repasosExtra, due0 = X.dueCount;
    X.hoyCards = canPrimary => { if (!A.isUnlocked(SID)) return hoyCards0 ? hoyCards0(canPrimary) : []; const c = tarjetaHoy(canPrimary); return (c ? [c] : []).concat(hoyCards0 ? hoyCards0(canPrimary && !c) : []); };
    X.dueCount = () => (due0 ? due0() : 0) + (A.isUnlocked(SID) ? deHoy().length : 0);
    X.repasosExtra = () => {
      const L = A.isUnlocked(SID) ? deHoy() : [], P = A.isUnlocked(SID) ? M.proximos(E(), now()) : [];
      const own = !L.length && !P.length ? '' : `<h2>${esc(SUBJ.name)}: refuerzo</h2><div class="card"><p class="small muted">Cuando un subtema no sale, la escalera cambia el tipo de ayuda: corrección, lección completa, tema base y repaso días después.</p>
        ${L.length ? `<div class="tw"><table><tr><th>Subtema</th><th>Paso</th><th></th></tr>${L.map(x => `<tr><td>${esc(tname(x.tid))}</td><td>${esc(etiqueta(x))}</td><td><a class="btn small" href="#/escalera/${x.tid}">Seguir</a></td></tr>`).join('')}</table></div>` : '<p class="small">Hoy no tienes pasos de refuerzo pendientes.</p>'}
        ${P.length ? `<h3>Próximos</h3><div class="tw"><table><tr><th>Subtema</th><th>Cuándo</th></tr>${P.map(x => `<tr><td>${esc(tname(x.tid))}</td><td>${x.st.hasta != null ? 'Se retoma ' + fecha(x.st.hasta) : 'Repaso ' + fecha(x.st.due)}</td></tr>`).join('')}</table></div>` : ''}</div>`;
      return own + (repasos0 ? repasos0() : '');
    };
    (RESC.apps = RESC.apps || {})[SID] = { M, E, vista, plantilla };   // para pruebas automáticas
    if (SID === 'mat') RESC.app = RESC.apps.mat;
    void icon;
  }
})();
