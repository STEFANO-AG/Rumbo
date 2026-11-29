/* Rumbo · app local sin servidor.
 * Todo el progreso se guarda en el navegador (localStorage) y se puede exportar a un archivo JSON.
 * Estructura: datos/índices · almacenamiento · motor de dominio · repasos · exámenes · vistas · router.
 */
(function () {
  'use strict';

  // ---------- Configuración institucional (versionada, editable en Ajustes) ----------
  const VERIFIED = '27-11-2026';
  const DEFAULT_EPN = {
    id: 'epn-2026b', name: 'Simulacro EPN (formato 2026-B)', cycle: '2026-B',
    sections: [
      { subj: 'mat', count: 30, minutes: 90, weight: 400 },
      { subj: 'fis', count: 20, minutes: 40, weight: 200 },
      { subj: 'qui', count: 20, minutes: 40, weight: 200 },
      { subj: 'len', count: 20, minutes: 40, weight: 200 }
    ],
    habilitanteMin: null // la EPN define el mínimo por carrera; no lo inventamos
  };
  const REVIEW_DAYS = [1, 3, 7, 14, 30];
  const ERROR_CATS = {
    desconocimiento: 'No sabía el tema', conceptual: 'Error de concepto', calculo: 'Error de cálculo',
    lectura: 'Leí mal el enunciado', tiempo: 'Me faltó tiempo', azar: 'Adiviné', examen: 'Fallada en simulacro'
  };
  const DAY = 86400000;

  // ---------- Índices del contenido ----------
  const SUBJECTS = window.RUMBO_SUBJECTS || [];
  const SUBJ = {}, TOPIC = {}, Q = {};
  SUBJECTS.forEach(s => {
    SUBJ[s.id] = s;
    s.topics.forEach(t => {
      t.subj = s.id; TOPIC[t.id] = t; t.qids = [];
      t.preguntas.forEach((p, i) => {
        const id = t.id + '-' + (i + 1);
        if (!Array.isArray(p)) {
          // Pregunta con datos que cambian: { d, gen, src, tipo }. Ver inst().
          Q[id] = { id, subj: s.id, topic: t.id, d: p.d, gen: p.gen, q: p.tipo || 'Ejercicio con datos que cambian', o: [], s: '', h: '', c: 0, fixed: false, src: p.src || '', tipo: p.tipo || '' };
        } else {
          const meta = p[5] || {};
          // c = índice de la opción correcta. Por convención es la primera (0), salvo en
          // preguntas de orden fijo (comparación cuantitativa), donde lo indica meta.ans.
          const lect = meta.lectura && t.lecturas ? t.lecturas[meta.lectura] : null;
          Q[id] = { id, subj: s.id, topic: t.id, d: p[0], q: p[1], o: p[2], s: p[3], h: p[4], c: meta.fixed ? meta.ans : 0, fixed: !!meta.fixed, src: meta.src || '', lectura: lect };
        }
        t.qids.push(id);
      });
    });
  });

  // ---------- Preguntas con datos que cambian ----------
  // Un generador recibe R (números al azar reproducibles a partir de una semilla) y devuelve
  // [enunciado, [correcta, distractores...], solución, pista]. Con la misma semilla salen
  // los mismos números: así un examen guardado se ve igual al recargar la página.
  function rng(seed) {
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function makeR(seed) {
    const r = rng(seed);
    const R = {
      int: (a, b) => a + Math.floor(r() * (b - a + 1)),
      pick: arr => arr[Math.floor(r() * arr.length)],
      sign: () => (r() < 0.5 ? -1 : 1),
      // Número con coma decimal, como se escribe en Ecuador.
      num: (x, dec) => (dec == null ? String(Math.round(x * 1000) / 1000) : (Number.isInteger(x) && dec <= 1 ? String(x) : x.toFixed(dec))).replace('.', ',')
    };
    return R;
  }
  const newSeed = () => Math.floor(Math.random() * 2147483647);
  function inst(qid, seed) {
    const base = Q[qid];
    if (!base.gen) return base;
    let sd = seed == null ? 1 : seed;
    for (let k = 0; k < 30; k++, sd = (sd * 31 + 7) % 2147483647) {
      const out = base.gen(makeR(sd));
      if (out && new Set(out[1]).size === out[1].length) {
        // Los negativos se muestran con el signo menos tipográfico (−5), igual que en las preguntas fijas.
        const m = t => String(t).replace(/(^|[\s(\[,=:;/])-(?=\d)/g, '$1−');
        return Object.assign({}, base, { q: m(out[0]), o: out[1].map(m), s: m(out[2]), h: m(out[3]), c: 0, seed });
      }
    }
    throw new Error('Generador sin opciones distintas: ' + qid);
  }

  // ---------- Almacenamiento ----------
  const KEY = 'rumbo.v1';
  function blank() {
    return {
      version: 1, created: Date.now(),
      profile: { name: '', theme: 'auto' },
      attempts: [], lessons: {}, errors: {}, exams: [], active: null,
      // placement: ubicación de cada tema según el último diagnóstico. diag: diagnóstico a medias.
      placement: {}, diag: null,
      settings: { epn: JSON.parse(JSON.stringify(DEFAULT_EPN)) }
    };
  }
  let S;
  function load() {
    try { S = JSON.parse(localStorage.getItem(KEY)) || blank(); } catch (e) { S = blank(); }
    const b = blank();
    for (const k in b) if (S[k] === undefined) S[k] = b[k];
    if (!S.settings.epn) S.settings.epn = b.settings.epn;
    // Entrega 1: quien ya tenía guardado el formato sin Lenguaje recibe esa sección.
    if (!S.settings.epn.sections.some(x => x.subj === 'len')) S.settings.epn.sections.push({ subj: 'len', count: 20, minutes: 40, weight: 200 });
  }
  let storageOk = true;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); storageOk = true; }
    catch (e) { storageOk = false; console.error(e); }
  }

  // ---------- Utilidades ----------
  const $ = sel => document.querySelector(sel);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pct = x => Math.round(x * 100) + '%';
  const startOfDay = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const fmtDate = t => new Date(t).toLocaleDateString('es-EC', { day: 'numeric', month: 'short' });
  const fmtDateTime = t => new Date(t).toLocaleString('es-EC', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  const LETTERS = 'ABCDE';
  // Nivel medio con coma decimal (0,8 en vez de 0.8), igual que en los ejercicios.
  const dec1 = x => x.toFixed(1).replace('.', ',');

  // ---------- Íconos ----------
  // Dibujados con líneas (SVG) para que se vean iguales en Windows, Mac, Linux y celular.
  // Los emojis cambian de aspecto según el sistema y no se pueden pintar del color del tema.
  const ICON_PATHS = {
    hoy: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>',
    materias: '<path d="M3 5h6a3 3 0 0 1 3 3v12a2.5 2.5 0 0 0-2.5-2.5H3z"/><path d="M21 5h-6a3 3 0 0 0-3 3v12a2.5 2.5 0 0 1 2.5-2.5H21z"/>',
    repasos: '<path d="M20 11.5A8 8 0 0 0 5.6 7"/><path d="M4.5 3.5V8H9"/><path d="M4 12.5A8 8 0 0 0 18.4 17"/><path d="M19.5 20.5V16H15"/>',
    simulacros: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 2"/><path d="M9.5 2.5h5"/>',
    errores: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    progreso: '<path d="M3.5 3.5v17h17"/><path d="m7.5 15 4-4 3 3 5.5-5.5"/>',
    universidades: '<path d="M2.5 9 12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v5c3 2.5 8 2.5 11 0v-5"/><path d="M21.5 9v5.5"/>',
    ajustes: '<path d="M4 6.5h9M17 6.5h3M4 12h3M11 12h9M4 17.5h11M19 17.5h1"/><circle cx="15" cy="6.5" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="17.5" r="2"/>',
    menu: '<path d="M4 6.5h16M4 12h16M4 17.5h16"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    minus: '<path d="M6.5 12h11"/>',
    left: '<path d="m14.5 6-6 6 6 6"/>',
    right: '<path d="m9.5 6 6 6-6 6"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5v-3a4 4 0 0 1 8 0v3"/><path d="M12 14.5v2"/>',
    unlock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5v-3a4 4 0 0 1 7.6-1.7"/><path d="M12 14.5v2"/>'
  };
  const icon = name => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICON_PATHS[name]}</svg>`;
  // true si el sistema pide menos movimiento (las animaciones se acortan o se quitan).
  const reduceMotion = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  // Enlace para volver a la pantalla anterior.
  const backLink = (href, label) => `<a class="back" href="${href}">${icon('left')}${label}</a>`;
  // Marca de color de una materia (va junto a su nombre).
  const sw = s => `<span class="sw ${s.color}" aria-hidden="true"></span>`;
  // Orden de las opciones en pantalla: barajado, salvo en preguntas de orden fijo.
  const orderFor = q => q.fixed ? q.o.map((_, i) => i) : shuffle(q.o.map((_, i) => i));
  function relDay(t) {
    const d = Math.round((startOfDay(t) - startOfDay(Date.now())) / DAY);
    if (d <= 0) return 'hoy'; if (d === 1) return 'mañana'; return 'en ' + d + ' días';
  }

  // ---------- Motor de dominio ----------
  // Nivel 0–5 según intentos independientes (sin pista ni solución vista) más recientes.
  function mastery(topicId) {
    const all = S.attempts.filter(a => a.topic === topicId);
    const indep = all.filter(a => !a.help);
    const last = indep.slice(-10);
    const n = last.length, ok = last.filter(a => a.ok).length;
    const acc = n ? ok / n : 0;
    let level = 0;
    if (all.length) level = 1;
    if (n >= 3 && acc >= 0.5) level = 2;
    if (n >= 4 && acc >= 0.7) level = 3;
    if (n >= 5 && acc >= 0.85) level = 4;
    if (n >= 8 && acc >= 0.95 && last.some(a => a.ok && Q[a.qid] && Q[a.qid].d === 3)) level = 5;
    const recent = all.slice(-10);
    const provisional = level >= 3 && recent.filter(a => a.help).length / recent.length > 0.4;
    const lastT = indep.length ? indep[indep.length - 1].ts : 0;
    const stale = level >= 3 && lastT && Date.now() - lastT > 21 * DAY;
    let status = 'No iniciado';
    if (S.lessons[topicId]) status = 'Aprendido';
    if (all.length) status = 'Practicado';
    if (level >= 4) status = 'Dominado';
    return { level, acc, n, total: all.length, provisional, stale, status };
  }
  function subjectMastery(sid) {
    // Los temas de base (nivelación) no cuentan para el nivel de la materia.
    const ts = SUBJ[sid].topics.filter(t => !t.base).map(t => mastery(t.id));
    const avg = ts.reduce((a, m) => a + m.level, 0) / ts.length;
    return { avg, dominated: ts.filter(m => m.level >= 4).length, started: ts.filter(m => m.total).length, count: ts.length };
  }
  function weakPrereqs(topicId) {
    return (TOPIC[topicId].prereq || []).filter(p => TOPIC[p] && mastery(p).level < 2);
  }

  // ---------- Registro de intentos y Error Log ----------
  function record(qid, ok, opts) {
    const q = Q[qid];
    S.attempts.push({ qid, topic: q.topic, subj: q.subj, ok, ts: Date.now(), mode: opts.mode, help: !!opts.help, ms: opts.ms || 0 });
    const mode = opts.mode;
    const origin = opts.origin || qid; // en repasos, la entrada de error original
    if (mode === 'review') {
      const e = S.errors[origin];
      if (e) {
        e.reviews = (e.reviews || 0) + 1; e.last = Date.now();
        if (ok && !opts.help) {
          e.box = Math.min(e.box + 1, REVIEW_DAYS.length);
          if (e.box >= REVIEW_DAYS.length) { e.status = 'resuelto'; e.due = null; }
          else { e.status = 'repasado'; e.due = startOfDay(Date.now()) + REVIEW_DAYS[e.box] * DAY; }
        } else {
          e.box = 0; e.status = 'pendiente'; e.due = startOfDay(Date.now()) + DAY;
        }
      }
    } else if (!ok) {
      const e = S.errors[qid];
      if (e) {
        e.count++; e.box = 0; e.last = Date.now(); e.due = startOfDay(Date.now()) + DAY;
        e.status = e.status === 'resuelto' ? 'reabierto' : 'pendiente';
        if (opts.cat) e.cat = opts.cat;
        if (opts.seed != null) e.seed = opts.seed;
      } else {
        S.errors[qid] = { qid, topic: q.topic, subj: q.subj, cat: opts.cat || (mode === 'exam' || mode === 'diag' ? 'examen' : ''), box: 0, count: 1, created: Date.now(), last: Date.now(), due: startOfDay(Date.now()) + DAY, status: 'pendiente', reviews: 0, seed: opts.seed };
      }
    }
    save();
  }
  function dueErrors() {
    const now = Date.now();
    return Object.values(S.errors).filter(e => e.status !== 'resuelto' && e.due != null && e.due <= now);
  }
  // Problema equivalente: otra pregunta del mismo tema y dificultad; si no hay, la original.
  function equivalentOf(qid) {
    const q = Q[qid], t = TOPIC[q.topic];
    if (q.gen) return qid; // con otros números ya es un problema equivalente
    const same = t.qids.filter(id => id !== qid && Q[id].d === q.d);
    const any = t.qids.filter(id => id !== qid);
    const e = S.errors[qid];
    if ((e && e.reviews % 2 === 1) || !any.length) return qid; // alterna con el original
    const pool = same.length ? same : any;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  // ---------- Ubicación según el diagnóstico ----------
  // Por cada tema, el diagnóstico deja una de tres ubicaciones:
  //   'rapida' = acertó la pregunta media y la difícil: puede ir directo a practicar.
  //   'normal' = lección normal.
  //   'base'   = falló la media y la fácil: conviene empezar por un tema de base.
  // La práctica manda sobre el diagnóstico: con nivel 3 o más en el tema, la ubicación ya no se usa.
  function placement(tid) {
    const p = S.placement && S.placement[tid];
    return p && mastery(tid).level < 3 ? p.p : null;
  }
  // Tema de base que conviene hacer antes de tid (o null si no hace falta).
  function pendingBase(tid) {
    if (placement(tid) !== 'base') return null;
    return (TOPIC[tid].bases || []).find(b => TOPIC[b] && mastery(b).level < 3) || null;
  }

  // ---------- Materias bloqueadas ----------
  // Cada materia empieza bloqueada, como un nivel de videojuego, y se abre al terminar su diagnóstico.
  // Cuentan también los diagnósticos hechos antes de esta versión. Los simulacros completos siguen libres.
  const isUnlocked = sid => S.exams.some(e => e.kind === 'diag' && e.subj === sid && e.finished);
  const diagSize = sid => diagTopics(sid).length * 2;
  const lockTip = s => `Primero haz el diagnóstico de ${s.name}`;

  // ---------- Recomendación ("siguiente misión") ----------
  function recommendations() {
    const today = startOfDay(Date.now());
    const todayBySubj = {};
    S.attempts.forEach(a => { if (a.ts >= today) todayBySubj[a.subj] = (todayBySubj[a.subj] || 0) + 1; });
    // Solo materias desbloqueadas: las bloqueadas aparecen en Hoy como misión de diagnóstico.
    const cands = SUBJECTS.filter(s => isUnlocked(s.id)).map(s => {
      const main = s.topics.filter(t => !t.base);
      // Primero los temas pendientes que no están en ruta rápida; los de ruta rápida quedan para el final.
      const t = main.find(t => mastery(t.id).level < 4 && placement(t.id) !== 'rapida') || main.find(t => mastery(t.id).level < 4) || null;
      if (!t) return null;
      const b = pendingBase(t.id), target = b ? TOPIC[b] : t;
      const m = mastery(t.id);
      let score = s.weight * (1 - m.level / 5);
      if (todayBySubj[s.id] >= 10) score *= 0.5;
      const why = [];
      if (s.why) why.push(s.why);
      else if (s.id === 'mat') why.push('Matemática vale 40% en la EPN, es habilitante y es la base de la PAA');
      else why.push(s.name + ' vale 20% en la EPN');
      if (b) why.push('en el diagnóstico te costó ' + t.title + ', así que empiezas por esta base y después sigues con ese tema');
      else if (placement(t.id) === 'rapida') why.push('en el diagnóstico acertaste este tema: puedes ir directo a practicar');
      else why.push(m.total ? 'vas en nivel ' + m.level + ' de 5 en este tema' : 'es el siguiente tema que no has empezado');
      const wp = b ? [] : weakPrereqs(t.id);
      if (wp.length) why.push('ojo: conviene reforzar antes ' + wp.map(p => TOPIC[p].title).join(', '));
      return { topic: target, m: mastery(target.id), score, why: why.join('; ') + '.', fast: !b && placement(t.id) === 'rapida' };
    }).filter(Boolean).sort((a, b) => b.score - a.score);
    return cands;
  }

  // ---------- Router ----------
  const routes = {};
  let cleanup = null;
  function go(hash) { location.hash = hash; }
  function render(fromNav) {
    if (cleanup) { cleanup(); cleanup = null; }
    const parts = (location.hash.replace(/^#\/?/, '') || 'hoy').split('/');
    const view = routes[parts[0]] || routes.hoy;
    // Hasta elegir un curso en la bienvenida no se entra a la app.
    if (!S.profile.course && parts[0] !== 'bienvenida') { routes.bienvenida(); renderNav('bienvenida'); return; }
    if (S.active && parts[0] !== 'examen' && parts[0] !== 'bienvenida') { /* examen pendiente: se avisa en Hoy */ }
    view.apply(null, parts.slice(1));
    // Entrada suave de la pantalla nueva al cambiar de sección (la bienvenida tiene la suya).
    if (parts[0] !== 'bienvenida') enterView();
    renderNav(parts[0]);
    setMenu(false, false);
    window.scrollTo(0, 0);
    // Al cambiar de sección, el foco pasa a la pantalla nueva: el siguiente Tab sigue en el contenido
    // (y un lector de pantalla no se queda en un botón que ya no existe).
    if (fromNav && !app().contains(document.activeElement)) app().focus({ preventScroll: true });
  }
  function renderNav(cur) {
    const due = dueErrors().length;
    const items = [
      ['hoy', 'Hoy'], ['materias', 'Materias'], ['repasos', 'Repasos', due],
      ['simulacros', 'Simulacros'], ['errores', 'Registro de errores'], ['progreso', 'Progreso'],
      ['universidades', 'Universidades'], ['ajustes', 'Ajustes']
    ];
    const map = { materia: 'materias', tema: 'materias', practica: 'materias', examen: 'simulacros', resultado: 'simulacros', repaso: 'repasos', diagnostico: 'simulacros' };
    const active = map[cur] || cur;
    $('#nav').innerHTML = items.map(([id, label, n]) =>
      `<li><a href="#/${id}" class="${active === id ? 'active' : ''}"${active === id ? ' aria-current="page"' : ''}>${icon(id)}${label}${n ? `<span class="badge"><span class="vh">, pendientes: </span>${n}</span>` : ''}</a></li>`).join('');
  }

  // ---------- Menú del celular ----------
  // En pantallas angostas el menú se abre encima de la página, con un fondo oscuro detrás.
  // Se cierra al tocar fuera, con la tecla Esc o al elegir una sección.
  function setMenu(open, moveFocus = true) {
    const sb = $('#sidebar'), btn = $('#menuBtn'), scrim = $('#scrim');
    if (!sb || !btn) return;
    const wasOpen = sb.classList.contains('open');
    sb.classList.toggle('open', open);
    if (scrim) scrim.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    if (!moveFocus) return;
    if (open) { const a = sb.querySelector('a.active') || sb.querySelector('a'); if (a) a.focus(); }
    else if (wasOpen) btn.focus();
  }

  const app = () => $('#app');
  // Al redibujar una pantalla, el foco del teclado vuelve al mismo botón (por ejemplo, a la opción
  // que acabas de elegir) en vez de perderse al inicio de la página.
  function focusKey(el) {
    if (!el || el === document.body || !app().contains(el)) return null;
    if (el.id) return '#' + el.id;
    for (const k of ['o', 'i', 'cat', 'th', 'diag', 'mini', 'r']) if (el.dataset && el.dataset[k] != null) return `[data-${k}="${el.dataset[k]}"]`;
    return null;
  }
  // Entrada suave de una pantalla nueva: sus bloques aparecen de arriba abajo (ver .page-in en style.css).
  // Cada bloque recibe su retraso (--d) en orden de lectura; en una cuadrícula de tarjetas, cada tarjeta.
  function enterView() {
    const a = app(); let k = 0;
    a.classList.remove('page-in');
    const delay = el => el.style.setProperty('--d', Math.min(k++, 6) * 30 + 'ms');
    for (const el of a.children) { if (el.classList.contains('grid')) [...el.children].forEach(delay); else delay(el); }
    void a.offsetWidth; a.classList.add('page-in');
  }
  function setView(html) {
    const key = focusKey(document.activeElement);
    // Redibujar la misma pantalla (por ejemplo, al elegir una opción) no repite la entrada animada.
    app().classList.remove('page-in');
    app().innerHTML = (storageOk ? '' : '<div class="notice">No se pudo guardar el progreso en este navegador. Exporta una copia en Ajustes.</div>') + html;
    if (key) { const el = app().querySelector(key); if (el && !el.disabled) el.focus({ preventScroll: true }); }
  }

  // ---------- Vistas ----------
  // ---------- Bienvenida ----------
  // Se muestra al abrir Rumbo por primera vez, en tres pasos animados: tu nombre, qué es Rumbo y
  // elegir el curso. Hasta que eliges un curso no se entra a la app. Desde Ajustes se puede ver otra vez.
  const COURSES = [
    { id: 'mixto', name: 'Curso mixto USFQ + EPN', desc: 'Prepara a la vez la PAA de la USFQ y el examen de admisión de la Escuela Politécnica Nacional.' }
  ];
  const courseName = id => (COURSES.find(c => c.id === id) || {}).name || '';
  routes.bienvenida = function () {
    let step = 0, dir = 0, busy = false, name = S.profile.name || '', course = S.profile.course || null;
    document.body.classList.add('onboarding');
    cleanup = () => document.body.classList.remove('onboarding');
    // --i ordena la entrada escalonada de cada bloque del paso.
    const at = i => ` style="--i:${i}"`;
    const steps = [
      () => `<h1 tabindex="-1"${at(0)}>Hola. ¿Cómo te llamas?</h1>
        <p class="muted"${at(1)}>Así te saludo cada día. Puedes cambiarlo después en Ajustes.</p>
        <div${at(2)}><label class="vh" for="inm">Tu nombre</label><input type="text" id="inm" maxlength="40" placeholder="Tu nombre" autocomplete="given-name" value="${esc(name)}">
        <p class="ihello" aria-hidden="true">${name ? 'Mucho gusto, ' + esc(name) + '.' : '&nbsp;'}</p><p class="ierr" id="ierr" role="alert"></p></div>
        <div class="iacts"${at(3)}><span></span><button class="btn primary" id="inext">Continuar${icon('right')}</button></div>`,
      () => `<h1 tabindex="-1"${at(0)}>Mucho gusto, ${esc(name)}. Esto es Rumbo.</h1>
        <p class="muted"${at(1)}>Un programa gratis para prepararte para la universidad. Cada día te dice qué estudiar, a tu ritmo y desde tu nivel.</p>
        <ul class="ifeat">${[
          ['lock', 'Empiezas con un diagnóstico por materia. Cada materia se desbloquea al hacerlo y arranca en tu nivel.'],
          ['hoy', 'Cada día te propone una misión y te explica por qué es la que más te conviene.'],
          ['repasos', 'Lo que fallas vuelve como repaso justo antes de que lo olvides.'],
          ['simulacros', 'Simulacros con el formato y los tiempos de los exámenes de admisión.']
        ].map(([ic, t], i) => `<li${at(2 + i)}><span class="ific">${icon(ic)}</span><span>${t}</span></li>`).join('')}</ul>
        <p class="small muted"${at(6)}>Tu avance se guarda en este navegador: no necesitas crear una cuenta.</p>
        <div class="iacts"${at(7)}><button class="btn" id="iback">${icon('left')}Atrás</button><button class="btn primary" id="inext">Continuar${icon('right')}</button></div>`,
      () => `<h1 tabindex="-1"${at(0)}>Elige tu curso</h1>
        <p class="muted"${at(1)}>Por ahora hay un solo curso. Más adelante habrá otros.</p>
        <div class="courses" role="radiogroup" aria-label="Cursos"${at(2)}>${COURSES.map(c => `
          <button class="course" role="radio" aria-checked="${course === c.id}" data-course="${c.id}">
            <span class="ccheck" aria-hidden="true">${icon('check')}</span>
            <span class="cbody"><b>${c.name}</b><span class="small muted">${c.desc}</span>
            <span class="csubj">${SUBJECTS.map(s => `<span>${sw(s)}${s.name}</span>`).join('')}</span></span>
          </button>`).join('')}</div>
        <div class="iacts"${at(3)}><button class="btn" id="iback">${icon('left')}Atrás</button><button class="btn primary" id="istart" ${course ? '' : 'disabled'}>Empezar</button></div>`
    ];
    // El fondo, el logo y la tarjeta se dibujan una sola vez; al cambiar de paso solo cambia el
    // contenido de la tarjeta, y la tarjeta ajusta su alto con una transición.
    function draw() {
      let card = app().querySelector('.intro-card');
      if (!card) {
        setView(`<div class="intro"><div class="intro-brand"><b>Rumbo</b><span>Tu preparación para la universidad</span></div>
          <div class="intro-card"><div class="isteps" role="img">${steps.map(() => '<i></i>').join('')}</div><div class="istep"></div></div></div>`);
        card = app().querySelector('.intro-card');
      }
      const bar = card.querySelector('.isteps');
      bar.setAttribute('aria-label', `Paso ${step + 1} de ${steps.length}`);
      bar.querySelectorAll('i').forEach((el, i) => el.classList.toggle('on', i <= step));
      const h0 = card.offsetHeight, old = card.querySelector('.istep'), fresh = document.createElement('div');
      fresh.className = 'istep'; fresh.style.setProperty('--dx', dir * 16 + 'px'); fresh.innerHTML = steps[step]();
      old.replaceWith(fresh);
      if (dir && !reduceMotion()) {
        const h1 = card.offsetHeight;
        card.style.height = h0 + 'px'; card.offsetHeight; // fija el alto anterior antes de animar
        card.classList.add('resizing'); card.style.height = h1 + 'px';
        setTimeout(() => { card.classList.remove('resizing'); card.style.height = ''; }, 260);
      }
      bind();
    }
    // Cambio de paso: el contenido sale hacia un lado y el nuevo entra desde el otro.
    function goStep(n) {
      if (busy || n === step) return;
      busy = true; dir = n > step ? 1 : -1;
      const el = app().querySelector('.istep');
      el.style.setProperty('--dx-out', (-dir * 16) + 'px'); el.classList.add('leaving');
      setTimeout(() => { busy = false; step = n; draw(); focusStep(); }, reduceMotion() ? 0 : 140);
    }
    function focusStep() {
      const el = step === 0 ? $('#inm') : step === 2 ? app().querySelector('.course') : app().querySelector('.istep h1');
      if (el) el.focus({ preventScroll: true });
    }
    function saveName() {
      const v = $('#inm').value.trim();
      if (!v) { $('#ierr').textContent = 'Escribe tu nombre para seguir.'; $('#inm').focus(); return false; }
      name = v; S.profile.name = v; save(); return true;
    }
    function bind() {
      const on = (id, f) => { const el = $('#' + id); if (el) el.onclick = f; };
      on('inext', () => { if (step === 0 && !saveName()) return; goStep(step + 1); });
      on('iback', () => goStep(step - 1));
      on('istart', finish);
      const inm = $('#inm');
      if (inm) {
        inm.oninput = () => { const v = inm.value.trim(); app().querySelector('.ihello').innerHTML = v ? 'Mucho gusto, ' + esc(v) + '.' : '&nbsp;'; $('#ierr').textContent = ''; };
        inm.onkeydown = e => { if (e.key === 'Enter') $('#inext').click(); };
      }
      app().querySelectorAll('[data-course]').forEach(b => b.onclick = () => {
        course = b.dataset.course;
        app().querySelectorAll('[data-course]').forEach(x => x.setAttribute('aria-checked', String(x === b)));
        $('#istart').disabled = false;
      });
    }
    // Empezar: guarda el curso, la bienvenida se desvanece y entra la app.
    function finish() {
      if (!course || busy) return;
      busy = true;
      S.profile.name = name; S.profile.course = course; save();
      app().querySelector('.intro').classList.add('done');
      setTimeout(() => {
        document.body.classList.remove('onboarding');
        if (location.hash === '#/hoy') render(true); else go('#/hoy');
      }, reduceMotion() ? 0 : 220);
    }
    draw(); focusStep();
  };

  routes.hoy = function () {
    const due = dueErrors();
    const recs = recommendations();
    const today = startOfDay(Date.now());
    const todayAtt = S.attempts.filter(a => a.ts >= today);
    const locked = SUBJECTS.filter(s => !isUnlocked(s.id));
    const anyOpen = locked.length < SUBJECTS.length;
    const hour = new Date().getHours();
    const hi = hour < 12 ? 'Buenos días' : hour < 19 ? 'Buenas tardes' : 'Buenas noches';
    let html = `<h1>${hi}, ${esc(S.profile.name)}</h1>
      <p class="sub">${new Date().toLocaleDateString('es-EC', { weekday: 'long', day: 'numeric', month: 'long' })} · Hoy llevas ${todayAtt.length} ejercicio${todayAtt.length === 1 ? '' : 's'}${todayAtt.length ? ' con ' + pct(todayAtt.filter(a => a.ok).length / todayAtt.length) + ' de aciertos' : ''}.</p>`;
    if (S.active) html += `<div class="notice">Tienes un ${esc(S.active.name)} sin terminar. <a href="#/examen">Continuar</a></div>`;
    if (S.diag && SUBJ[S.diag.subj]) html += `<div class="notice">Tienes el diagnóstico de ${SUBJ[S.diag.subj].name} a medias. <a href="#/diagnostico">Continuar</a></div>`;
    // Sin ninguna materia abierta, lo primero es desbloquear una con su diagnóstico.
    if (!anyOpen) {
      html += `<div class="card hero"><h3>Desbloquea tu primera materia</h3>
        <p class="muted">Cada materia empieza con candado y se abre cuando haces su diagnóstico. Es sin tiempo y sin ayuda: sirve para saber desde dónde empiezas, no es una nota. Puedes hacerlos en días distintos; Matemática es la que más pesa.</p>
        <div class="row">${locked.map(s => `<button class="btn light" data-diag="${s.id}">${icon('lock')}${s.name} · ${diagSize(s.id)} preguntas</button>`).join('')}</div></div>`;
    }
    // Misiones: temas de las materias abiertas y diagnósticos de las bloqueadas, ordenados por puntaje.
    // Un diagnóstico pendiente vale lo mismo que un tema sin empezar de esa materia.
    const missions = anyOpen ? recs.concat(locked.map(s => ({ diag: s, score: s.weight }))).sort((a, b) => b.score - a.score) : [];
    if (missions.length || due.length) {
      html += `<h2>Tu plan de hoy</h2><div class="grid g2">`;
      if (due.length) html += `<div class="card mission"><h3>Tienes ${due.length} repaso${due.length > 1 ? 's' : ''} pendiente${due.length > 1 ? 's' : ''}</h3><p class="muted small">Problemas equivalentes a los que fallaste. Repasar a tiempo es lo que evita olvidar.</p><a class="btn primary" href="#/repaso">Repasar ahora</a></div>`;
      missions.slice(0, 2).forEach((r, i) => {
        const label = i === 0 ? 'Misión principal' : 'Misión secundaria';
        // Solo la primera misión lleva el botón principal (si no hay repasos, que van antes).
        const primary = i === 0 && !due.length;
        if (r.diag) {
          const s = r.diag, going = S.diag && S.diag.subj === s.id;
          html += `<div class="card mission"><h3>Diagnóstico de ${s.name}</h3>
            <p class="meta">${sw(s)}${s.name} · ${label} · ${diagSize(s.id)}&nbsp;preguntas</p>
            <p class="muted small">${going ? `Lo tienes a medias. Al terminarlo se desbloquea ${s.name}.` : `${s.name} está bloqueada. Al terminar su diagnóstico se abren sus lecciones y su práctica, empezando por tu nivel.`}</p>
            <button class="btn ${primary ? 'primary' : ''}" data-diag="${s.id}">${icon('lock')}${going ? 'Continuar el diagnóstico' : 'Hacer el diagnóstico'}</button></div>`;
          return;
        }
        const t = r.topic, s = SUBJ[t.subj];
        // En ruta rápida (o con la lección ya vista) el botón lleva directo a practicar.
        const toPractice = S.lessons[t.id] || r.fast, next = toPractice ? '#/practica/' + t.id : '#/tema/' + t.id;
        html += `<div class="card mission"><h3>${esc(t.title)}</h3>
          <p class="meta">${sw(s)}${s.name} · ${label}${t.base ? ' · Tema de base' : r.fast ? ' · Ruta rápida' : ''} · ≈&nbsp;${t.minutes}&nbsp;min</p>
          <p class="muted small">${r.why}</p>
          <a class="btn ${primary ? 'primary' : ''}" href="${next}">${toPractice ? 'Practicar' : 'Ver la lección'}</a></div>`;
      });
      if (!missions.length) html += `<div class="card"><h3>¡Dominaste todos los temas cargados!</h3><p class="muted">Haz un simulacro completo para comprobarlo bajo tiempo real.</p></div>`;
      html += `</div>`;
    }
    html += `<h2>Cómo vas</h2><div class="card flush">` + SUBJECTS.map(s => {
      if (!isUnlocked(s.id)) return `<a class="srow locked" href="#/materia/${s.id}">${icon('lock')}<b>${s.name}</b><span class="num">Bloqueada · primero haz su diagnóstico</span>
        <div class="bar" aria-hidden="true"><i style="width:0"></i></div></a>`;
      const m = subjectMastery(s.id);
      return `<a class="srow" href="#/materia/${s.id}">${sw(s)}<b>${s.name}</b><span class="num">${m.dominated} de ${m.count} temas dominados · nivel ${dec1(m.avg)}/5</span>
        <div class="bar ${s.color}" aria-hidden="true"><i style="width:${(m.avg / 5) * 100}%"></i></div></a>`;
    }).join('') + `</div>`;
    if (missions.length) html += `<p class="small muted" style="margin-top:24px">La misión se elige por el peso de la materia en el examen, tu nivel actual y lo que mostró tu diagnóstico. Matemática va primero porque en la EPN es habilitante.</p>`;
    setView(html);
    app().querySelectorAll('[data-diag]').forEach(b => b.onclick = () => startDiagnostic(b.dataset.diag));
  };

  routes.materias = function () {
    const card = s => {
      if (!isUnlocked(s.id)) {
        const going = S.diag && S.diag.subj === s.id;
        // Tarjeta gris con candado. El aviso sale al pasar el mouse (data-tip) y también está escrito,
        // porque en el celular no se puede "pasar el mouse".
        return `<a class="card link locked" href="#/materia/${s.id}" data-tip="${lockTip(s)}">
          <span class="lockmark">${icon('lock')}</span>
          <h3>${sw(s)}${s.name}</h3><p class="meta">${s.tags.join(' · ')}</p><p class="small muted">${s.desc}</p>
          <p class="small muted lockstate"><b>Bloqueada.</b> ${going ? 'Tienes el diagnóstico a medias: termínalo para abrirla.' : `Se desbloquea con su diagnóstico de ${diagSize(s.id)} preguntas.`}</p></a>`;
      }
      const m = subjectMastery(s.id);
      return `<a class="card link" href="#/materia/${s.id}"><h3>${sw(s)}${s.name}</h3><p class="meta">${s.tags.join(' · ')}</p><p class="small muted">${s.desc}</p>
          <div class="bar ${s.color}" aria-hidden="true"><i style="width:${(m.avg / 5) * 100}%"></i></div><p class="small muted">${m.started} de ${m.count} temas empezados · ${m.dominated} dominados</p></a>`;
    };
    const nLocked = SUBJECTS.filter(s => !isUnlocked(s.id)).length;
    setView(`<h1>Materias</h1><p class="sub">${nLocked ? 'Cada materia se desbloquea cuando haces su diagnóstico. Después verás sus temas, lecciones y tu nivel en cada uno.' : 'Elige una materia para ver sus temas, lecciones y tu nivel en cada uno.'}</p>
      <div class="grid g3">${SUBJECTS.map(card).join('')}
      ${SUBJ.len ? '' : '<div class="card"><h3>Lenguaje y Aptitud Verbal</h3><p class="meta">Próximamente</p><p class="small muted">Lenguaje (20% en la EPN) y la parte verbal de la PAA de la USFQ. Se agregarán en la siguiente fase.</p></div>'}
      </div>`);
  };

  // Pantalla de una materia bloqueada: qué hay dentro y el botón para hacer el diagnóstico.
  // fromTid: si se llegó desde un tema o una práctica de esa materia.
  function lockedSubject(sid, fromTid) {
    const s = SUBJ[sid], going = S.diag && S.diag.subj === sid;
    const main = s.topics.filter(t => !t.base), bases = s.topics.filter(t => t.base);
    const had = S.attempts.some(a => a.subj === sid);
    setView(`${backLink('#/materias', 'Materias')}<h1>${sw(s)}${s.name}</h1><p class="sub">${s.desc}</p>
      <div class="card lockcard"><span class="lockicon">${icon('lock')}</span><div>
        <h3>${fromTid && TOPIC[fromTid] ? `«${esc(TOPIC[fromTid].title)}» está bloqueado` : `${s.name} está bloqueada`}</h3>
        <p class="muted">${lockTip(s)}: ${diagSize(sid)} preguntas, sin tiempo y sin ayuda. Al terminarlo se desbloquean sus lecciones, la práctica y el mini simulacro, y cada tema empieza según tu nivel.</p>
        ${had ? '<p class="small muted">Tu avance guardado en esta materia no se pierde: vuelve a aparecer al desbloquearla.</p>' : ''}
        <button class="btn primary" data-diag="${sid}">${going ? 'Continuar el diagnóstico' : 'Hacer el diagnóstico de ' + s.name}</button></div></div>
      <h2>Lo que vas a desbloquear</h2>
      <div class="card flush">${main.map((t, i) => `<div class="topic static locked"><span class="num">${i + 1}</span><div class="t"><b>${esc(t.title)}</b></div>${icon('lock')}</div>`).join('')}</div>
      ${bases.length ? `<p class="small muted" style="margin-top:12px">Además, ${bases.length} temas de base para nivelar lo de colegio, que Rumbo te recomienda si el diagnóstico muestra que te ayudan.</p>` : ''}`);
    app().querySelectorAll('[data-diag]').forEach(b => b.onclick = () => startDiagnostic(b.dataset.diag));
  }

  // Cuadritos de nivel (0–5) o de dificultad (1–3).
  // from: nivel anterior; los cuadritos recién ganados se marcan para animarlos (subir de nivel).
  function dots(level, max = 5, label = 'Nivel', from = level) { let h = `<span class="dots" role="img" aria-label="${label} ${level} de ${max}">`; for (let i = 1; i <= max; i++) h += `<b class="${i <= level ? 'on' : ''}${i > from && i <= level ? ' new' : ''}"${i > from && i <= level ? ` style="--k:${i - from - 1}"` : ''}></b>`; return h + '</span>'; }

  routes.materia = function (sid) {
    const s = SUBJ[sid]; if (!s) return go('#/materias');
    if (!isUnlocked(sid)) return lockedSubject(sid);
    const PL = { rapida: ' · ruta rápida: puedes ir directo a practicar', base: ' · el diagnóstico sugiere empezar por las bases' };
    const row = (t, num) => {
      const m = mastery(t.id), wp = weakPrereqs(t.id), pl = placement(t.id) === 'base' ? (pendingBase(t.id) ? 'base' : null) : placement(t.id);
      return `<div class="topic" tabindex="0" role="link" data-t="${t.id}"><span class="num">${num}</span>
          <div class="t"><b>${esc(t.title)}</b><div class="status ${m.level >= 4 ? 'dom' : ''}">${m.status}${m.provisional ? ' · dominio provisional (mucha ayuda)' : ''}${m.stale ? ' · hace tiempo que no lo practicas' : ''}${pl ? PL[pl] || '' : ''}${!pl && wp.length ? ' · conviene reforzar prerrequisitos' : ''}</div></div>
          ${t.base ? '' : t.tags.map(x => `<span class="tag">${x}</span>`).join(' ')} ${dots(m.level)}</div>`;
    };
    const main = s.topics.filter(t => !t.base), bases = s.topics.filter(t => t.base);
    setView(`${backLink('#/materias', 'Materias')}<h1>${sw(s)}${s.name}</h1><p class="sub">${s.desc}</p>
      <div class="row" style="margin-bottom:16px"><button class="btn" id="mini">Mini simulacro de ${s.name}</button><button class="btn" data-diag="${s.id}">${S.exams.some(e => e.kind === 'diag' && e.subj === s.id && e.finished) ? 'Repetir el diagnóstico' : 'Hacer el diagnóstico'}</button></div>
      <div class="card flush">${main.map((t, i) => row(t, i + 1)).join('')}</div>
      ${bases.length ? `<h2>Bases (nivelación)</h2><p class="small muted" style="margin-top:-4px">Repaso de lo de colegio que más usan los temas de arriba. No cuentan para tu nivel de ${s.name}; Rumbo te los recomienda cuando el diagnóstico muestra que te van a ayudar.</p>
      <div class="card flush">${bases.map((t, i) => row(t, 'B' + (i + 1))).join('')}</div>` : ''}
      <p class="small muted" style="margin-top:16px">Nivel 0–5: se calcula con tus últimos 10 intentos sin ayuda. 2 = resuelves ejercicios rutinarios; 3 = variedad sin ayuda (70%+); 4 = dominado (85%+ en al menos 5 intentos); 5 = consistente incluso en los difíciles.</p>`);
    app().querySelectorAll('[data-t]').forEach(el => { el.onclick = () => go('#/tema/' + el.dataset.t); el.onkeydown = e => { if (e.key === 'Enter') go('#/tema/' + el.dataset.t); }; });
    $('#mini').onclick = () => startMini(sid);
    app().querySelectorAll('[data-diag]').forEach(b => b.onclick = () => startDiagnostic(b.dataset.diag));
  };

  routes.tema = function (tid) {
    const t = TOPIC[tid]; if (!t) return go('#/materias');
    if (!isUnlocked(t.subj)) return lockedSubject(t.subj, tid);
    const s = SUBJ[t.subj], m = mastery(tid), wp = weakPrereqs(tid), pl = placement(tid), pb = pendingBase(tid);
    // Avisos según el diagnóstico: ruta rápida, empezar por una base o tema de base.
    let note = '';
    if (t.base) note = `<div class="notice info">Este es un tema de base: repasa lo de colegio que usan los demás temas. No cuenta para tu nivel de ${s.name}. Cuando llegues a nivel 3, Rumbo te devuelve al tema que te tocaba.</div>`;
    else if (pb) note = `<div class="notice">En el diagnóstico te costó este tema. Te conviene empezar por <a href="#/tema/${pb}">${esc(TOPIC[pb].title)}</a> y después volver aquí.</div>`;
    else if (pl === 'rapida') note = `<div class="notice info">En el diagnóstico acertaste este tema, incluso la pregunta difícil. Puedes ir directo a practicar; la lección queda aquí por si la necesitas.</div>`;
    else if (wp.length) note = `<div class="notice">Este tema usa ${wp.map(p => `<a href="#/tema/${p}">${esc(TOPIC[p].title)}</a>`).join(', ')}, donde todavía tienes nivel bajo. Puedes seguir, pero te conviene reforzarlo.</div>`;
    setView(`${backLink('#/materia/' + s.id, s.name)}
      <h1>${esc(t.title)}</h1><p class="meta" style="margin-bottom:24px">${sw(s)}${s.name} · ${t.base ? 'Tema de base' : t.tags.join(', ')} · ≈&nbsp;${t.minutes}&nbsp;min · ${m.status} · nivel ${m.level}/5</p>
      ${note}
      <div class="grid lgrid" style="grid-template-columns:minmax(0,1fr)">
        <div class="card lesson"><h3>Al terminar podrás</h3><ul>${t.objetivo.map(o => `<li>${esc(o)}</li>`).join('')}</ul></div>
        <div class="card lesson"><h3>Explicación</h3>${t.teoria}</div>
        <div class="card lesson"><h3>Ejemplo resuelto</h3><div class="box">${t.ejemplo}</div></div>
        <div class="card lesson"><h3>Errores frecuentes</h3><ul>${t.errores.map(o => `<li>${esc(o)}</li>`).join('')}</ul></div>
      </div>
      <div class="row" style="margin-top:24px"><button class="btn primary" id="prac">Practicar ${Math.min(5, t.qids.length)} ejercicios</button><span class="muted small">Con corrección inmediata y pistas.</span></div>`);
    $('#prac').onclick = () => { S.lessons[tid] = S.lessons[tid] || Date.now(); save(); go('#/practica/' + tid); };
  };

  // ---------- Práctica con feedback inmediato ----------
  function questionCard(q, order, state) {
    // state: {sel, checked, help, showHint}
    const opts = order.map((oi, i) => {
      let cls = '';
      if (state.checked) { if (oi === q.c) cls = 'ok'; else if (state.sel === oi) cls = 'bad'; }
      else if (state.sel === oi) cls = 'sel';
      // Además del color, la respuesta correcta y la elegida llevan ícono y texto.
      const res = cls === 'ok' ? `<span class="res">${icon('check')}Correcta</span>` : cls === 'bad' ? `<span class="res">${icon('x')}Tu respuesta</span>` : '';
      return `<button class="opt ${cls}" data-o="${oi}" ${state.checked ? 'disabled' : ''}${cls === 'sel' ? ' aria-pressed="true"' : ''}><span class="l">${LETTERS[i]}</span><span>${esc(q.o[oi])}</span>${res}</button>`;
    }).join('');
    return `${lecturaBox(q)}<p class="q">${esc(q.q)}</p><div class="opts">${opts}</div>`;
  }
  // Texto de lectura (comprensión lectora): se muestra encima de la pregunta.
  function lecturaBox(q) {
    if (!q.lectura) return '';
    return `<div class="lectura" tabindex="0" aria-label="Lectura: ${esc(q.lectura.titulo)}"><div class="small muted"><b>Lectura:</b> ${esc(q.lectura.titulo)}</div>${q.lectura.texto.split(/\n\s*\n/).map(p => `<p>${esc(p.trim())}</p>`).join('')}</div>`;
  }
  const genTag = q => q.gen ? '<span class="tag">Datos que cambian</span>' : '';

  function runPractice(qids, opts) {
    // opts: {title, back, mode, origins, onDone}
    if (cleanup) { cleanup(); cleanup = null; }
    let i = 0, results = [], finished = false;
    let st, order, t0, cur;
    // Si la pregunta tiene datos que cambian, se crea con una semilla nueva cada vez.
    function setup() { st = { sel: null, checked: false, help: false, showHint: false, cat: '' }; cur = inst(qids[i], newSeed()); order = orderFor(cur); t0 = Date.now(); }
    setup();
    function draw() {
      const q = cur, s = SUBJ[q.subj];
      let fb = '';
      if (st.checked) {
        const ok = st.sel === q.c;
        fb = `<div class="feedback ${ok ? 'ok' : 'bad'}" tabindex="-1"><b>${ok ? '¡Correcto!' : st.sel === -1 ? 'Está bien no saber: así aprendes.' : 'No es correcta.'}</b> ${esc(q.s)}
          ${!ok ? `<div style="margin-top:12px" class="small"><b>¿Qué pasó?</b> (opcional, ayuda a tu registro de errores)</div><div class="chips">${['desconocimiento', 'conceptual', 'calculo', 'lectura', 'azar'].map(c => `<button class="chip ${st.cat === c ? 'on' : ''}" data-cat="${c}">${ERROR_CATS[c]}</button>`).join('')}</div>` : ''}</div>`;
      }
      setView(`${backLink(opts.back, 'Salir')}
        <div class="row" style="gap:8px"><span class="tag ${s.color}">${s.name}</span><span class="muted small">${esc(opts.title)} · ${i + 1} de ${qids.length}</span>
        ${opts.mode === 'review' ? '<span class="tag">Problema equivalente a uno que fallaste</span>' : ''}${q.src ? `<span class="tag">${esc(q.src)}</span>` : ''}${genTag(q)}<span class="spacer"></span>${dots(q.d, 3, 'Dificultad')}</div>
        <div class="bar" style="margin:12px 0 24px" role="progressbar" aria-label="Avance de la ronda" aria-valuemin="0" aria-valuemax="${qids.length}" aria-valuenow="${i}"><i style="width:${(i / qids.length) * 100}%"></i></div>
        <div class="card${st.anim ? ' just' : ''}">${questionCard(q, order, st)}
          ${st.showHint && !st.checked ? `<div class="notice info"><b>Pista:</b> ${esc(q.h)}</div>` : ''}
          ${fb}
          <div class="row" style="margin-top:16px">
            ${!st.checked ? `<button class="btn primary" id="chk" ${st.sel == null ? 'disabled' : ''}>Comprobar</button>
              <button class="btn" id="hint" ${st.showHint ? 'disabled' : ''}>Pista</button><button class="btn" id="idk">No sé</button>`
          : `<button class="btn primary" id="next">${i + 1 < qids.length ? 'Siguiente' : 'Ver resumen'}</button>`}
          </div>
          ${!st.checked ? '<p class="small muted" style="margin:12px 0 0">Usar la pista está bien, pero ese ejercicio no cuenta para tu nivel de dominio.</p>' : ''}
        </div>`);
      app().querySelectorAll('.opt').forEach(b => b.onclick = () => { st.sel = +b.dataset.o; draw(); });
      const on = (id, f) => { const el = $('#' + id); if (el) el.onclick = f; };
      on('chk', () => check(st.sel));
      on('idk', () => { st.sel = -1; st.cat = 'desconocimiento'; check(-1); });
      on('hint', () => { st.showHint = true; st.help = true; st.anim = true; draw(); st.anim = false; });
      on('next', next);
      app().querySelectorAll('[data-cat]').forEach(b => b.onclick = () => {
        st.cat = b.dataset.cat;
        const key = opts.mode === 'review' ? opts.origins[i] : qids[i];
        if (S.errors[key]) { S.errors[key].cat = st.cat; save(); }
        draw();
      });
    }
    function check(sel) {
      st.checked = true;
      const ok = sel === cur.c;
      results.push({ qid: qids[i], ok, help: st.help });
      record(qids[i], ok, { mode: opts.mode, help: st.help, ms: Date.now() - t0, cat: st.cat, origin: opts.origins ? opts.origins[i] : null, seed: cur.seed });
      // La corrección aparece con una entrada corta solo ahora, no en cada redibujo posterior.
      st.anim = true; draw(); st.anim = false;
      // Lleva la vista (y el lector de pantalla) a la corrección, que en el celular puede quedar abajo.
      const fbEl = app().querySelector('.feedback');
      if (fbEl) { fbEl.focus({ preventScroll: true }); fbEl.scrollIntoView({ block: 'nearest' }); }
    }
    function next() {
      i++;
      if (i < qids.length) { setup(); draw(); }
      else { finished = true; document.removeEventListener('keydown', key); opts.onDone(results); }
    }
    draw();
    function key(e) {
      if (finished || e.target.tagName === 'INPUT') return;
      const k = e.key.toUpperCase();
      if (!st.checked && LETTERS.slice(0, order.length).includes(k)) { st.sel = order[LETTERS.indexOf(k)]; draw(); }
      else if (e.key === 'Enter') { if (e.target.tagName === 'BUTTON') return; if (!st.checked && st.sel != null) check(st.sel); else if (st.checked) next(); }
    }
    document.addEventListener('keydown', key);
    cleanup = () => document.removeEventListener('keydown', key);
  }

  routes.practica = function (tid) {
    const t = TOPIC[tid]; if (!t) return go('#/materias');
    if (!isUnlocked(t.subj)) return lockedSubject(t.subj, tid);
    const before = mastery(tid).level;
    // Prioriza preguntas no acertadas sin ayuda; luego por dificultad.
    const solved = new Set(S.attempts.filter(a => a.topic === tid && a.ok && !a.help).map(a => a.qid));
    const pool = shuffle(t.qids).sort((a, b) => (solved.has(a) - solved.has(b)) || (Q[a].d - Q[b].d));
    const qids = pool.slice(0, Math.min(5, pool.length)).sort((a, b) => Q[a].d - Q[b].d);
    runPractice(qids, {
      title: t.title, back: '#/tema/' + tid, mode: 'practice',
      onDone: res => {
        const after = mastery(tid);
        const ok = res.filter(r => r.ok).length;
        setView(`<h1>Resumen: ${esc(t.title)}</h1><p class="sub">${ok} de ${res.length} correctas${res.some(r => r.help) ? ' (algunas con pista)' : ''}.</p>
          <div class="card"><div class="row"><h3 style="margin:0">Nivel del tema: <span class="tnum">${before === after.level ? after.level : before + ' → ' + after.level}</span> de 5</h3><span class="spacer"></span>${dots(after.level, 5, 'Nivel', Math.min(before, after.level))}</div>
          ${after.level > before ? `<p class="levelup">${icon('check')}¡Subiste al nivel ${after.level}!</p>` : ''}
          <p class="muted small">${after.level >= 4 ? 'Tema dominado. Lo volverás a ver en repasos para comprobar que no se olvide.' : after.n < 5 ? 'Aún hay pocos intentos sin ayuda para medir bien tu dominio; practica otra ronda.' : 'Sigue practicando: el dominio se alcanza con 85% sin ayuda.'}</p>
          ${res.some(r => !r.ok) ? '<p class="small">Los ejercicios que fallaste se guardaron en tu registro de errores y aparecerán como repaso mañana.</p>' : ''}</div>
          <div class="row" style="margin-top:16px"><a class="btn primary" href="#/hoy">Volver a Hoy</a><button class="btn" id="again">Otra ronda</button><a class="btn" href="#/tema/${tid}">Repasar la lección</a></div>`);
        enterView();
        $('#again').onclick = () => routes.practica(tid);
      }
    });
  };

  routes.repasos = function () {
    const due = dueErrors();
    const upcoming = Object.values(S.errors).filter(e => e.status !== 'resuelto' && e.due > Date.now()).sort((a, b) => a.due - b.due);
    setView(`<h1>Repasos</h1><p class="sub">Repetición espaciada: cada error vuelve a los 1, 3, 7, 14 y 30 días si lo vas acertando. Si fallas, vuelve a empezar.</p>
      <div class="card hero"><h3>${due.length ? `${due.length} repaso${due.length > 1 ? 's' : ''} para hoy` : 'No tienes repasos pendientes hoy'}</h3>
      <p class="muted">${due.length ? 'Cada repaso es un problema equivalente al que fallaste, no el mismo enunciado.' : upcoming.length ? 'El próximo es ' + relDay(upcoming[0].due) + '.' : 'Cuando falles un ejercicio, aparecerá aquí al día siguiente.'}</p>
      ${due.length ? '<a class="btn light" href="#/repaso">Empezar</a>' : ''}</div>
      ${upcoming.length ? `<h2>Próximos</h2><div class="card"><div class="tw"><table><tr><th>Tema</th><th>Cuándo</th><th>Paso</th></tr>${upcoming.slice(0, 15).map(e => `<tr><td>${esc(TOPIC[e.topic].title)}</td><td>${relDay(e.due)}</td><td>${e.box + 1} de ${REVIEW_DAYS.length}</td></tr>`).join('')}</table></div></div>` : ''}`);
  };

  routes.repaso = function (only) {
    let items = only ? [S.errors[only]].filter(Boolean) : dueErrors().sort((a, b) => a.due - b.due).slice(0, 10);
    if (!items.length) return go('#/repasos');
    const origins = items.map(e => e.qid);
    const qids = origins.map(equivalentOf);
    runPractice(qids, {
      title: 'Repaso', back: '#/repasos', mode: 'review', origins,
      onDone: res => {
        const ok = res.filter(r => r.ok).length;
        setView(`<h1>Repaso terminado</h1><p class="sub">${ok} de ${res.length} correctas. Los aciertos se programan más lejos; los fallos vuelven mañana.</p>
          <div class="row"><a class="btn primary" href="#/hoy">Volver a Hoy</a><a class="btn" href="#/errores">Ver registro de errores</a></div>`);
        enterView();
      }
    });
  };

  routes.errores = function (filter) {
    filter = filter || 'abiertos';
    const all = Object.values(S.errors).sort((a, b) => b.last - a.last);
    const list = all.filter(e => filter === 'todos' ? true : filter === 'resueltos' ? e.status === 'resuelto' : e.status !== 'resuelto');
    const byCat = {};
    all.filter(e => e.status !== 'resuelto').forEach(e => { const c = e.cat || 'sin'; byCat[c] = (byCat[c] || 0) + 1; });
    const byTopic = {};
    all.filter(e => e.status !== 'resuelto').forEach(e => { byTopic[e.topic] = (byTopic[e.topic] || 0) + e.count; });
    const topT = Object.entries(byTopic).sort((a, b) => b[1] - a[1]).slice(0, 3);
    setView(`<h1>Registro de errores</h1><p class="sub">Cada error es una pista de qué reforzar. No es una lista de fracasos: cuando lo repasas bien varias veces, se marca como resuelto.</p>
      ${all.length ? `<div class="grid g2" style="margin-bottom:16px">
        <div class="card"><h3>Dónde más fallas</h3>${topT.length ? topT.map(([t, n]) => `<p style="margin:8px 0"><a href="#/tema/${t}">${esc(TOPIC[t].title)}</a> <span class="muted small">· ${n} fallo${n > 1 ? 's' : ''}</span></p>`).join('') : '<p class="muted">Nada abierto.</p>'}</div>
        <div class="card"><h3>Por qué fallas</h3>${Object.keys(byCat).length ? Object.entries(byCat).map(([c, n]) => `<p style="margin:8px 0">${c === 'sin' ? 'Sin clasificar' : ERROR_CATS[c]} <span class="muted small">· ${n}</span></p>`).join('') : '<p class="muted">Nada abierto.</p>'}</div></div>` : ''}
      <div class="row" style="margin-bottom:12px">${['abiertos', 'resueltos', 'todos'].map(f => `<a class="btn small ${filter === f ? 'primary' : ''}" href="#/errores/${f}">${f[0].toUpperCase() + f.slice(1)}</a>`).join('')}</div>
      ${list.length ? `<div class="card flush">${list.map(e => {
        const q = inst(e.qid, e.seed), s = SUBJ[e.subj];
        return `<div class="topic static"><div class="t"><span class="tag ${s.color}">${s.name}</span> <span class="small muted">${esc(TOPIC[e.topic].title)}</span>
          <div style="margin-top:4px">${esc(q.q)}</div>
          <div class="small muted">Respuesta correcta: <b>${esc(q.o[q.c])}</b> · ${e.cat ? ERROR_CATS[e.cat] : 'sin clasificar'} · fallada ${e.count} ${e.count > 1 ? 'veces' : 'vez'} · ${e.status}${e.due ? ' · repaso ' + relDay(e.due) : ''}</div></div>
          <button class="btn small" data-r="${e.qid}">Practicar</button></div>`;
      }).join('')}</div>` : `<div class="card empty">${all.length ? 'No hay errores en este filtro.' : 'Todavía no hay errores registrados. Aparecerán cuando practiques.'}</div>`}`);
    app().querySelectorAll('[data-r]').forEach(b => b.onclick = () => go('#/repaso/' + b.dataset.r));
  };

  // ---------- Exámenes: diagnóstico, mini simulacro y simulacro EPN ----------
  function pickQuestions(sid, count, exclude, topicIds) {
    const s = SUBJ[sid];
    const byTopic = s.topics.filter(t => (topicIds ? topicIds.includes(t.id) : !t.base)).map(t => shuffle(t.qids.filter(id => !exclude || !exclude.has(id))));
    const out = [];
    let k = 0;
    while (out.length < count && byTopic.some(a => a.length)) {
      const a = byTopic[k % byTopic.length];
      if (a.length) out.push(a.pop());
      k++;
    }
    return out;
  }
  function makeSection(sid, count, minutes, weight, qids, topicIds) {
    qids = qids || pickQuestions(sid, count, null, topicIds);
    // La semilla de cada pregunta se guarda para que, al recargar, los datos sean los mismos.
    const seeds = {}, order = {};
    qids.forEach(id => { seeds[id] = newSeed(); order[id] = orderFor(inst(id, seeds[id])); });
    return { subj: sid, qids, seeds, order, answers: {}, marked: {}, minutes, weight, requested: count, startedAt: null, endsAt: null, submitted: false };
  }
  function startExam(ex) {
    if (S.active && !confirm('Tienes otro examen sin terminar. ¿Descartarlo y empezar este?')) return go('#/examen');
    S.active = Object.assign({ id: 'ex' + Date.now(), started: Date.now(), cur: 0, idx: 0 }, ex);
    save(); go('#/examen');
  }
  // ---------- Diagnóstico que se adapta a tu nivel ----------
  // Por cada tema: primero una pregunta de dificultad media. Si la aciertas, sigue una difícil;
  // si no, una fácil. Con esas dos respuestas se ubica el tema (ver placement más arriba).
  // Se guarda en S.diag mientras está a medias, así que puedes seguir otro día.
  const diagTopics = sid => SUBJ[sid].topics.filter(t => !t.base && t.qids.length);
  function diagPick(tid, d, used) {
    const t = TOPIC[tid], order = d === 2 ? [2, 1, 3] : d === 3 ? [3, 2, 1] : [1, 2, 3];
    for (const dd of order) {
      const pool = t.qids.filter(id => Q[id].d === dd && !used.includes(id));
      if (pool.length) return pool[Math.floor(Math.random() * pool.length)];
    }
    return null;
  }
  function startDiagnostic(sid) {
    if (S.diag && S.diag.subj !== sid && !confirm(`Tienes el diagnóstico de ${SUBJ[S.diag.subj].name} a medias. ¿Descartarlo y empezar el de ${SUBJ[sid].name}?`)) return go('#/diagnostico');
    if (!S.diag || S.diag.subj !== sid) S.diag = { id: 'dg' + Date.now(), subj: sid, topics: diagTopics(sid).map(t => t.id), ti: 0, items: [], started: Date.now(), intro: true };
    save(); go('#/diagnostico');
  }
  // Devuelve la pregunta que toca (la crea si hace falta) o null si el diagnóstico terminó.
  function diagNext(dg) {
    const last = dg.items[dg.items.length - 1];
    if (last && !last.done) return last;
    while (dg.ti < dg.topics.length) {
      const tid = dg.topics[dg.ti], its = dg.items.filter(x => x.t === tid);
      const d = its.length === 0 ? 2 : its.length === 1 ? (its[0].ok ? 3 : 1) : null;
      const qid = d == null ? null : diagPick(tid, d, dg.items.map(x => x.q));
      if (qid) {
        const seed = newSeed(), it = { t: tid, q: qid, d: Q[qid].d, seed, order: orderFor(inst(qid, seed)), a: null, ok: false, done: false };
        dg.items.push(it); save(); return it;
      }
      dg.ti++;
    }
    return null;
  }
  function placeFrom(its) {
    if (its.length < 2) return its[0] && its[0].ok ? 'normal' : 'base';
    if (its[0].ok) return its[1].ok ? 'rapida' : 'normal';
    return its[1].ok ? 'normal' : 'base';
  }
  function finishDiag(dg) {
    const sid = dg.subj, qids = dg.items.map(x => x.q), answers = {}, seeds = {}, order = {};
    dg.items.forEach(x => { seeds[x.q] = x.seed; order[x.q] = x.order; if (x.a != null) answers[x.q] = x.a; });
    // Las preguntas con "No lo sé" no cuentan como intento (no hay evidencia), pero sí ubican el tema.
    dg.items.forEach(x => { if (x.a != null) record(x.q, x.ok, { mode: 'diag', help: false, seed: x.seed }); });
    const place = {};
    dg.topics.forEach(tid => {
      const its = dg.items.filter(x => x.t === tid);
      if (its.length) { place[tid] = placeFrom(its); S.placement[tid] = { p: place[tid], ts: Date.now() }; }
    });
    const raw = dg.items.filter(x => x.ok).length, cnt = k => Object.values(place).filter(v => v === k).length;
    const ex = {
      id: dg.id, kind: 'diag', adaptive: true, subj: sid, name: 'Diagnóstico de ' + SUBJ[sid].name, started: dg.started, finished: Date.now(), placement: place,
      sections: [{ subj: sid, qids, seeds, order, answers, marked: {}, minutes: null, weight: null, requested: qids.length, startedAt: dg.started, submittedAt: Date.now(), submitted: true, raw }]
    };
    ex.summary = `${raw}/${qids.length} · ${cnt('rapida')} en ruta rápida · ${cnt('base')} desde las bases`;
    S.exams.push(ex); S.diag = null; save();
    go('#/resultado/' + ex.id);
  }

  routes.diagnostico = function () {
    const dg = S.diag;
    if (!dg) return go('#/simulacros');
    const s = SUBJ[dg.subj];
    if (!s) { S.diag = null; save(); return go('#/hoy'); }
    let sel = null, cur = null, finished = false;
    const hasBases = s.topics.some(t => t.base);
    function intro() {
      setView(`${backLink('#/hoy', 'Hoy')}<h1>Diagnóstico de ${s.name}</h1><p class="sub">Sin tiempo y sin ayuda. Sirve para saber desde dónde empezar; no es una nota.</p>
        ${isUnlocked(s.id) ? '' : `<div class="notice info lockline">${icon('lock')}<span>Al terminarlo se desbloquea ${s.name}: sus lecciones, la práctica y el mini simulacro.</span></div>`}
        <div class="card"><h3>Cómo funciona</h3><ul>
          <li>Por cada tema verás 2 preguntas: ${dg.topics.length * 2} en total.</li>
          <li><b>Se adapta a ti:</b> si aciertas, la siguiente es más difícil; si fallas, es más fácil.</li>
          <li>Si no sabes, toca <b>No lo sé</b> en vez de adivinar: así la ubicación es más real.</li>
          <li>Puedes salir y seguir otro día; tus respuestas se guardan.</li></ul>
          <p class="small muted">Al final, cada tema queda en <b>ruta rápida</b> (vas directo a practicar), <b>lección normal</b> o ${hasBases ? '<b>empezar por las bases</b> (repaso de lo de colegio que necesita ese tema)' : '<b>empezar con calma</b>'}. Tu plan de Hoy se ordena con eso.</p>
          <div class="row"><button class="btn primary" id="go">Empezar</button></div></div>`);
      $('#go').onclick = () => { dg.intro = false; save(); draw(); };
    }
    function draw() {
      cur = diagNext(dg);
      if (!cur) { finished = true; return finishDiag(dg); }
      const q = inst(cur.q, cur.seed), t = TOPIC[cur.t], done = dg.items.filter(x => x.done).length, total = dg.topics.length * 2;
      const opts = cur.order.map((oi, i) => `<button class="opt ${sel === oi ? 'sel' : ''}" data-o="${oi}"${sel === oi ? ' aria-pressed="true"' : ''}><span class="l">${LETTERS[i]}</span><span>${esc(q.o[oi])}</span></button>`).join('');
      setView(`${backLink('#/hoy', 'Guardar y salir')}
        <div class="row" style="gap:8px"><span class="tag ${s.color}">${s.name}</span><span class="muted small">Tema ${dg.ti + 1} de ${dg.topics.length}: ${esc(t.title)}</span><span class="spacer"></span>${dots(cur.d, 3, 'Dificultad')}</div>
        <div class="bar" style="margin:12px 0 24px" role="progressbar" aria-label="Avance del diagnóstico" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}"><i style="width:${done / total * 100}%"></i></div>
        <div class="card">${lecturaBox(q)}<p class="q">${esc(q.q)}</p><div class="opts">${opts}</div>
          <div class="row" style="margin-top:16px"><button class="btn primary" id="resp" ${sel == null ? 'disabled' : ''}>Responder</button><button class="btn" id="idk">No lo sé</button></div>
          <p class="small muted" style="margin:12px 0 0">Las respuestas correctas se ven al final, para que el diagnóstico no te distraiga.</p></div>`);
      app().querySelectorAll('.opt').forEach(b => b.onclick = () => { sel = +b.dataset.o; draw(); });
      $('#resp').onclick = () => { if (sel != null) answer(sel); };
      $('#idk').onclick = () => answer(null);
    }
    function answer(a) {
      const q = inst(cur.q, cur.seed);
      cur.a = a; cur.ok = a != null && a === q.c; cur.done = true; sel = null;
      save(); draw();
    }
    function key(e) {
      if (finished || dg.intro || !cur || e.target.tagName === 'INPUT') return;
      const k = e.key.toUpperCase();
      if (LETTERS.slice(0, cur.order.length).includes(k)) { sel = cur.order[LETTERS.indexOf(k)]; draw(); }
      else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A' && sel != null) answer(sel);
    }
    document.addEventListener('keydown', key);
    cleanup = () => document.removeEventListener('keydown', key);
    if (dg.intro) intro(); else draw();
  };
  function startMini(sid) {
    if (!isUnlocked(sid)) return go('#/materia/' + sid);
    startExam({ kind: 'mini', subj: sid, name: 'Mini simulacro de ' + SUBJ[sid].name, sections: [makeSection(sid, 10, 25, null)] });
  }
  // Parte de Razonamiento Matemático de la PAA según la guía publicada por la USFQ.
  function startPAA() {
    startExam({ kind: 'paa', subj: 'paa', name: 'Simulacro PAA · Razonamiento Matemático', sections: [makeSection('paa', 25, 30, null)] });
  }
  // Razonamiento Verbal de la PAA: una parte de 30 preguntas en 35 minutos (guía USFQ).
  function startPAAVerbal() {
    startExam({ kind: 'paa', subj: 'len', name: 'Simulacro PAA · Razonamiento Verbal', sections: [makeSection('len', 30, 35, null, null, ['v1', 'v2', 'v3', 'v6'])] });
  }
  function startEPN() {
    const bp = S.settings.epn;
    startExam({ kind: 'epn', name: bp.name, cycle: bp.cycle, habilitanteMin: bp.habilitanteMin, sections: bp.sections.filter(x => SUBJ[x.subj] && x.count > 0).map(x => makeSection(x.subj, x.count, x.minutes, x.weight)) });
  }

  routes.simulacros = function () {
    const bp = S.settings.epn;
    const hist = S.exams.filter(e => e.finished).slice().reverse();
    setView(`<h1>Simulacros</h1><p class="sub">Modo examen: sin pistas ni respuestas hasta entregar. Tus respuestas se guardan solas aunque cierres el navegador.</p>
      <div class="grid g2">
        <div class="card"><h3>${esc(bp.name)}</h3><p class="meta">EPN · ciclo ${esc(bp.cycle)}</p>
          <p class="small muted">${bp.sections.filter(x => SUBJ[x.subj]).map(x => `${SUBJ[x.subj].name}: ${x.count} preguntas en ${x.minutes} min`).join(' · ')}. Matemática va primero y es habilitante.${SUBJ.len ? '' : ' Lenguaje se agregará en la próxima fase.'}</p>
          <p class="small muted">Los tiempos vienen de los lineamientos 2026-B y puedes cambiarlos en Ajustes. Con el banco actual algunas secciones pueden tener menos preguntas que las pedidas.</p>
          <button class="btn primary" id="epn">Empezar simulacro EPN</button></div>
        <div class="card"><h3>Simulacro PAA</h3><p class="meta">USFQ · Prueba de Aptitud Académica</p>
          ${SUBJ.paa ? `<p class="small muted">Partes con el formato de la guía de la USFQ. Matemático: 25 preguntas en 30 minutos, con cinco opciones y comparaciones. Verbal: 30 preguntas en 35 minutos, con lecturas, oraciones, analogías y redacción. Para el formato oficial, usa también el simulador del Portal de Admisiones.</p>
          <div class="row"><button class="btn primary" id="paa">Empezar simulacro PAA matemático</button>${SUBJ.len ? '<button class="btn" id="paav">Empezar simulacro PAA verbal</button>' : ''}</div>`
          : `<p class="small muted">Falta el archivo js/data-paa.js en index.html.</p><button class="btn" disabled>No disponible</button>`}</div>
        <div class="card"><h3>Mini simulacros por materia</h3><p class="small muted">10 preguntas en 25 minutos.${SUBJECTS.some(s => !isUnlocked(s.id)) ? ' Las materias con candado se abren con su diagnóstico.' : ''}</p><div class="row">${SUBJECTS.map(s => isUnlocked(s.id)
          ? `<button class="btn small" data-mini="${s.id}">${s.name}</button>`
          : `<button class="btn small locked" data-mini="${s.id}" data-tip="${lockTip(s)}">${icon('lock')}${s.name}<span class="vh"> (bloqueada: ${lockTip(s).toLowerCase()})</span></button>`).join('')}</div></div>
        <div class="card"><h3>Diagnósticos</h3><p class="small muted">Sin tiempo. Cada uno desbloquea su materia y ordena tu plan: cada tema queda en ruta rápida, lección normal o empezar por las bases. Puedes repetirlos para medir tu avance.</p><div class="row">${SUBJECTS.map(s => `<button class="btn small" data-diag="${s.id}">${isUnlocked(s.id) ? '' : icon('lock')}${s.name}</button>`).join('')}</div></div>
      </div>
      <h2>Historial</h2>${hist.length ? `<div class="card"><div class="tw"><table><tr><th>Fecha</th><th>Prueba</th><th>Resultado</th><th></th></tr>${hist.map(e => `<tr><td>${fmtDateTime(e.finished)}</td><td>${esc(e.name)}</td><td>${e.summary}</td><td><a href="#/resultado/${e.id}">Ver</a></td></tr>`).join('')}</table></div></div>` : '<div class="card empty">Aún no has hecho ningún simulacro ni diagnóstico.</div>'}`);
    $('#epn').onclick = startEPN;
    if ($('#paa')) $('#paa').onclick = startPAA;
    if ($('#paav')) $('#paav').onclick = startPAAVerbal;
    app().querySelectorAll('[data-mini]').forEach(b => b.onclick = () => startMini(b.dataset.mini));
    app().querySelectorAll('[data-diag]').forEach(b => b.onclick = () => startDiagnostic(b.dataset.diag));
  };

  routes.examen = function () {
    const ex = S.active;
    if (!ex) return go('#/simulacros');
    let timer = null;
    function sec() { return ex.sections[ex.cur]; }
    function ensureStarted() {
      const s = sec();
      if (!s.startedAt) { s.startedAt = Date.now(); if (s.minutes) s.endsAt = s.startedAt + s.minutes * 60000; save(); }
    }
    function remaining() { const s = sec(); return s.endsAt ? Math.max(0, s.endsAt - Date.now()) : null; }
    function fmt(ms) { const t = Math.ceil(ms / 1000); const h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), s2 = t % 60; return (h ? h + ':' : '') + String(m).padStart(2, '0') + ':' + String(s2).padStart(2, '0'); }
    function intro() {
      const s = sec(), subj = SUBJ[s.subj];
      setView(`<h1>${esc(ex.name)}</h1><p class="sub">Sección ${ex.cur + 1} de ${ex.sections.length}</p>
        <div class="card"><h3>${sw(subj)}${subj.name}</h3><p class="meta">${s.qids.length} preguntas${s.minutes ? ' · ' + s.minutes + ' minutos' : ' · sin límite de tiempo'}</p>
        ${s.qids.length < s.requested ? `<p class="small muted">El formato pide ${s.requested}; el banco actual tiene ${s.qids.length} disponibles para esta sección.</p>` : ''}
        <ul class="small">${ex.kind === 'paa' ? '<li>La mayoría de preguntas tienen 5 opciones; las de comparación tienen 4 opciones fijas. Solo una es correcta.</li>' : '<li>Cada pregunta tiene 4 opciones y una sola correcta. Una incorrecta no resta puntos.</li>'}
        <li>Puedes marcar preguntas para revisarlas y moverte libremente dentro de la sección.</li>
        ${s.minutes ? '<li>Al acabarse el tiempo, la sección se entrega sola.</li>' : '<li>Si no sabes una, déjala en blanco: el diagnóstico la registra como "sin evidencia".</li>'}
        ${ex.kind === 'epn' && ex.cur === 0 ? '<li>Matemática es habilitante: en la EPN real, solo quien alcanza el mínimo de su carrera rinde las demás áreas.</li>' : ''}</ul>
        <div class="row"><button class="btn primary" id="begin">Empezar sección</button><button class="btn danger" id="quit">Abandonar examen</button></div></div>`);
      $('#begin').onclick = () => { ensureStarted(); ex.idx = 0; save(); draw(); };
      $('#quit').onclick = abandon;
    }
    function abandon() { if (confirm('¿Abandonar? Se perderán las respuestas de este examen.')) { S.active = null; save(); go('#/simulacros'); } }
    function draw() {
      const s = sec(), subj = SUBJ[s.subj], qid = s.qids[ex.idx], q = inst(qid, s.seeds && s.seeds[qid]);
      const order = s.order[qid];
      const answered = Object.keys(s.answers).length;
      const opts = order.map((oi, i) => `<button class="opt ${s.answers[qid] === oi ? 'sel' : ''}" data-o="${oi}"${s.answers[qid] === oi ? ' aria-pressed="true"' : ''}><span class="l">${LETTERS[i]}</span><span>${esc(q.o[oi])}</span></button>`).join('');
      // Cada número dice su estado al lector de pantalla, no solo con color.
      const navLabel = (id, i) => `Pregunta ${i + 1}${s.answers[id] != null ? ', contestada' : ', sin contestar'}${s.marked[id] ? ', marcada para revisar' : ''}`;
      setView(`<div class="exam-top"><div class="row"><span class="tag ${subj.color}">${subj.name}</span><b>${esc(ex.name)}</b><span class="spacer"></span>
          <span class="muted small tnum">${answered}/${s.qids.length} contestadas</span>${s.endsAt ? `<span class="timer" id="tm" role="timer" aria-label="Tiempo restante">${fmt(remaining())}</span>` : ''}</div>
          <div class="qnav" id="qnav">${s.qids.map((id, i) => `<button data-i="${i}" class="${s.answers[id] != null ? 'ans' : ''} ${s.marked[id] ? 'mk' : ''} ${i === ex.idx ? 'cur' : ''}" aria-label="${navLabel(id, i)}"${i === ex.idx ? ' aria-current="step"' : ''}>${i + 1}</button>`).join('')}</div>
          <div class="legend" aria-hidden="true"><span class="l-ans">Contestada</span><span class="l-mk">Marcada</span></div></div>
        <div class="card"><p class="muted small">Pregunta ${ex.idx + 1} de ${s.qids.length}</p>${lecturaBox(q)}<p class="q">${esc(q.q)}</p><div class="opts">${opts}</div>
          <div class="row" style="margin-top:16px"><button class="btn" id="prev" ${ex.idx === 0 ? 'disabled' : ''}>${icon('left')}Anterior</button>
          <button class="btn" id="mark">${s.marked[qid] ? 'Quitar marca' : 'Marcar para revisar'}</button>
          ${s.answers[qid] != null ? '<button class="btn" id="clr">Borrar respuesta</button>' : ''}
          <span class="spacer"></span>${ex.idx + 1 < s.qids.length ? `<button class="btn primary" id="nxt">Siguiente${icon('right')}</button>` : ''}</div></div>
        <div class="row" style="margin-top:16px"><button class="btn primary" id="sub">Entregar sección</button><button class="btn danger small" id="quit">Abandonar</button></div>`);
      // Alto de la barra fija del examen: así, al moverte con Tab, lo enfocado no queda tapado (ver scroll-padding).
      const et = app().querySelector('.exam-top'); if (et) document.documentElement.style.setProperty('--sticky', et.offsetHeight + 'px');
      // En el celular la barra de números se desliza: deja visible la pregunta actual.
      const qn = $('#qnav'), cq = qn && qn.querySelector('.cur');
      if (qn && cq && qn.scrollWidth > qn.clientWidth) qn.scrollLeft = (cq.offsetLeft - qn.offsetLeft) - qn.clientWidth / 2 + cq.offsetWidth / 2;
      app().querySelectorAll('.opt').forEach(b => b.onclick = () => { s.answers[qid] = +b.dataset.o; save(); draw(); });
      app().querySelectorAll('[data-i]').forEach(b => b.onclick = () => { ex.idx = +b.dataset.i; save(); draw(); });
      const on = (id, f) => { const el = $('#' + id); if (el) el.onclick = f; };
      on('prev', () => { ex.idx--; save(); draw(); });
      on('nxt', () => { ex.idx++; save(); draw(); });
      on('mark', () => { if (s.marked[qid]) delete s.marked[qid]; else s.marked[qid] = 1; save(); draw(); });
      on('clr', () => { delete s.answers[qid]; save(); draw(); });
      on('sub', () => {
        const left = s.qids.length - Object.keys(s.answers).length, mk = Object.keys(s.marked).length;
        if (confirm(`¿Entregar la sección?${left ? `\nTe faltan ${left} sin contestar.` : ''}${mk ? `\nTienes ${mk} marcadas para revisar.` : ''}`)) submitSection();
      });
      on('quit', abandon);
    }
    function submitSection() {
      const s = sec();
      s.submitted = true; s.submittedAt = Date.now();
      s.raw = s.qids.filter(id => s.answers[id] === Q[id].c).length;
      save();
      if (ex.kind === 'epn' && ex.cur === 0 && ex.habilitanteMin != null && s.raw < ex.habilitanteMin) return finish(true);
      if (ex.cur + 1 < ex.sections.length) { ex.cur++; ex.idx = 0; save(); intro(); }
      else finish(false);
    }
    function finish(stopped) {
      if (timer) clearInterval(timer);
      // Registrar intentos (sin ayuda) y errores. Las preguntas en blanco del diagnóstico no cuentan como intento.
      ex.sections.forEach(s => {
        if (!s.submitted) return;
        s.qids.forEach(id => {
          const a = s.answers[id];
          if (a == null && ex.kind === 'diag') return;
          record(id, a === Q[id].c, { mode: ex.kind === 'diag' ? 'diag' : 'exam', help: false, seed: s.seeds && s.seeds[id] });
        });
      });
      const done = ex.sections.filter(s => s.submitted);
      let summary;
      if (ex.kind === 'epn') {
        const est = done.reduce((a, s) => a + (s.qids.length ? s.raw / s.qids.length * s.weight : 0), 0);
        summary = done.map(s => `${SUBJ[s.subj].short} ${s.raw}/${s.qids.length}`).join(' · ') + ` · estimación ${Math.round(est)}/${ex.sections.reduce((a, s) => a + s.weight, 0)}`;
        ex.estimate = Math.round(est);
      } else summary = done.map(s => `${s.raw}/${s.qids.length}`).join(' · ');
      ex.summary = summary; ex.finished = Date.now(); ex.stoppedByHabilitante = stopped;
      S.exams.push(ex); S.active = null; save();
      go('#/resultado/' + ex.id);
    }
    function tick() {
      const el = $('#tm'); const r = remaining();
      if (r == null) return;
      if (el) { el.textContent = fmt(r); el.classList.toggle('low', r < 5 * 60000); }
      if (r <= 0) { alertTimeUp(); }
    }
    function alertTimeUp() { clearInterval(timer); timer = null; submitSection(); if (S.active) timer = setInterval(tick, 1000); }
    if (sec().startedAt) {
      if (remaining() === 0) { submitSection(); } else draw();
    } else intro();
    timer = setInterval(tick, 1000);
    cleanup = () => { if (timer) clearInterval(timer); document.documentElement.style.removeProperty('--sticky'); };
  };

  // Aviso de materia desbloqueada: solo en el primer diagnóstico terminado de esa materia.
  function unlockBanner(ex) {
    const s = SUBJ[ex.subj];
    if (!s || S.exams.find(e => e.kind === 'diag' && e.subj === ex.subj && e.finished) !== ex) return '';
    return `<div class="card unlocked"><span class="lockicon">${icon('unlock')}</span><div><h3>Desbloqueaste ${s.name}</h3>
      <p class="small muted">Ya puedes ver sus lecciones, practicar y hacer su mini simulacro.</p></div>
      <a class="btn" href="#/materia/${s.id}">Ir a ${s.name}</a></div>`;
  }
  routes.resultado = function (id) {
    const ex = S.exams.find(e => e.id === id); if (!ex) return go('#/simulacros');
    const done = ex.sections.filter(s => s.submitted);
    const topicStats = {};
    done.forEach(s => s.qids.forEach(q => { const t = Q[q].topic; topicStats[t] = topicStats[t] || { ok: 0, n: 0, blank: 0 }; topicStats[t].n++; if (s.answers[q] === Q[q].c) topicStats[t].ok++; if (s.answers[q] == null) topicStats[t].blank++; }));
    const weakest = Object.entries(topicStats).filter(([, v]) => v.ok / v.n < 0.6).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n);
    let head = '';
    if (ex.kind === 'epn') {
      const max = ex.sections.reduce((a, s) => a + s.weight, 0);
      head = `<div class="card hero"><h3>Estimación de práctica: <span class="tnum">${ex.estimate} de ${max}</span></h3>
        <p class="muted small">No es un puntaje oficial. Se calcula como (aciertos / preguntas) × peso de cada área. La EPN define el mínimo habilitante de Matemática por carrera.</p></div>`;
      if (ex.stoppedByHabilitante) head += `<div class="notice">No alcanzaste el mínimo de Matemática que configuraste (${ex.habilitanteMin}), así que el simulacro terminó ahí, como en la EPN.</div>`;
    } else if (ex.kind === 'diag' && ex.placement) {
      // Diagnóstico adaptativo: lo importante es dónde empieza cada tema, no el número de aciertos.
      const groups = { rapida: [], normal: [], base: [] };
      Object.entries(ex.placement).forEach(([tid, p]) => { if (TOPIC[tid]) groups[p].push(tid); });
      const li = tid => `<li><a href="#/tema/${tid}">${esc(TOPIC[tid].title)}</a></li>`;
      // Temas de base que hacen falta (sin repetir), para nombrarlos una sola vez.
      const need = [...new Set(groups.base.flatMap(tid => TOPIC[tid].bases || []))].filter(b => TOPIC[b]);
      const baseText = 'Fallaste la pregunta media y la fácil.' + (need.length ? ` Primero repasarás ${need.map(b => `<a href="#/tema/${b}">${esc(TOPIC[b].title)}</a>`).join(' y ')}; después estos temas:` : ' Lee la lección con calma y practica:');
      const box = (k, title, text) => groups[k].length ? `<div class="card"><h3>${title} (${groups[k].length})</h3><p class="small muted">${text}</p><ul class="small">${groups[k].map(li).join('')}</ul></div>` : '';
      head = `${unlockBanner(ex)}<div class="card hero"><h3>Tu punto de partida en ${SUBJ[ex.subj].name}</h3><p class="muted">Las preguntas se adaptaron a tus respuestas, así que el número de aciertos no es una nota. Lo importante es dónde empieza cada tema; tu plan de Hoy ya está ordenado con esto.</p>
        <div class="row"><a class="btn light" href="#/hoy">Ver mi plan de hoy</a></div></div>
        <h2>Dónde empieza cada tema</h2><div class="grid g3">
        ${box('base', need.length ? 'Empezar por las bases' : 'Empezar con calma', baseText)}
        ${box('normal', 'Lección normal', 'Sabes algo del tema: lee la lección y practica.')}
        ${box('rapida', 'Ruta rápida', 'Acertaste la media y la difícil: puedes ir directo a practicar.')}</div>`;
    } else if (ex.kind === 'diag') {
      head = `${unlockBanner(ex)}<div class="card hero"><h3>Tu punto de partida en ${SUBJ[ex.subj].name}</h3><p class="muted">Esto no es una nota. Con pocas preguntas por tema, es una primera señal; tu nivel se irá precisando con la práctica.</p></div>`;
    }
    setView(`${backLink('#/simulacros', 'Simulacros')}<h1>${esc(ex.name)}</h1><p class="sub">${fmtDateTime(ex.finished)}</p>${head}
      <h2>Por sección</h2><div class="grid g3">${done.map(s => `<div class="card"><h3>${sw(SUBJ[s.subj])}${SUBJ[s.subj].name}</h3><p class="score">${s.raw}<small> de ${s.qids.length} correctas</small></p>
        <p class="small muted">${s.qids.length - Object.keys(s.answers).length} en blanco${s.minutes ? ' · ' + Math.round((s.submittedAt - s.startedAt) / 60000) + ' de ' + s.minutes + ' min' : ''}</p></div>`).join('')}</div>
      <h2>Por tema</h2><div class="card"><div class="tw"><table><tr><th>Tema</th><th>Aciertos</th><th>En blanco</th><th></th></tr>${Object.entries(topicStats).map(([t, v]) => `<tr><td>${esc(TOPIC[t].title)}</td><td>${v.ok}/${v.n}</td><td>${v.blank}</td><td><a href="#/tema/${t}">Estudiar</a></td></tr>`).join('')}</table></div></div>
      ${weakest.length && !ex.placement ? `<h2>Plan de recuperación</h2><div class="card"><ol>${weakest.slice(0, 4).map(([t]) => `<li><a href="#/tema/${t}">${esc(TOPIC[t].title)}</a>: repasa la lección y haz una ronda de práctica.</li>`).join('')}</ol><p class="small muted">Las preguntas falladas ya están en tu registro de errores para repasarlas desde mañana.</p></div>` : ''}
      <h2>Revisión de respuestas</h2><div class="card flush">${done.map(s => s.qids.map((id, i) => {
        const q = inst(id, s.seeds && s.seeds[id]), a = s.answers[id], ok = a === q.c;
        const st = ok ? ['ok', 'check', 'Correcta'] : a == null ? ['blank', 'minus', 'En blanco'] : ['bad', 'x', 'Incorrecta'];
        return `<div class="topic static"><span class="mark ${st[0]}">${icon(st[1])}<span class="vh">${st[2]}</span></span>
          <div class="t"><div>${esc(q.q)}</div><div class="small muted">${a != null && !ok ? 'Tu respuesta: ' + esc(q.o[a]) + ' · ' : ''}Correcta: <b>${esc(q.o[q.c])}</b></div><div class="small">${esc(q.s)}</div></div></div>`;
      }).join('')).join('')}</div>`);
  };

  routes.progreso = function () {
    const total = S.attempts.length, ok = S.attempts.filter(a => a.ok).length;
    const days = new Set(S.attempts.map(a => startOfDay(a.ts))).size;
    const week = S.attempts.filter(a => a.ts >= Date.now() - 7 * DAY);
    const epn = S.exams.filter(e => e.kind === 'epn' && e.finished);
    setView(`<h1>Progreso</h1><p class="sub">Tu avance medido con evidencia: intentos, aciertos sin ayuda y retención. Ninguna cifra aquí es una probabilidad de admisión.</p>
      <div class="card"><dl class="stats">
        <div><dt>Ejercicios resueltos</dt><dd class="n">${total}</dd><dd class="small muted">${total ? pct(ok / total) + ' de aciertos' : 'Aún sin datos'}</dd></div>
        <div><dt>Últimos 7 días</dt><dd class="n">${week.length}</dd><dd class="small muted">${week.length ? pct(week.filter(a => a.ok).length / week.length) + ' de aciertos' : 'Sin práctica esta semana'}</dd></div>
        <div><dt>Días que estudiaste</dt><dd class="n">${days}</dd><dd class="small muted">${Object.values(S.errors).filter(e => e.status === 'resuelto').length} errores resueltos</dd></div>
      </dl></div>
      <h2>Ruta EPN</h2><div class="card">${SUBJECTS.filter(s => s.tags.includes('EPN')).map(s => { const m = subjectMastery(s.id); return `<div style="margin:12px 0"><div class="row"><b>${s.name}</b><span class="spacer"></span><span class="small muted">nivel ${dec1(m.avg)}/5 · ${m.dominated}/${m.count} dominados</span></div><div class="bar ${s.color}"><i style="width:${m.avg / 5 * 100}%"></i></div></div>`; }).join('')}
        ${SUBJ.len ? '' : '<div style="margin:12px 0;opacity:.6"><div class="row"><b>Lenguaje</b><span class="spacer"></span><span class="small muted">próximamente</span></div><div class="bar"><i style="width:0"></i></div></div>'}
        ${epn.length ? `<p class="small">Último simulacro EPN: <b>${epn[epn.length - 1].estimate}</b> (estimación de práctica, ${fmtDate(epn[epn.length - 1].finished)}).${epn.length > 1 ? ' Anterior: ' + epn[epn.length - 2].estimate + '.' : ''}</p>` : '<p class="small muted">Haz un simulacro EPN para ver tu estimación de práctica.</p>'}</div>
      <h2>Ruta USFQ (PAA)</h2><div class="card">${SUBJ.paa ? (() => { const m = subjectMastery('paa'); return `<div style="margin:12px 0"><div class="row"><b>PAA Matemático</b><span class="spacer"></span><span class="small muted">nivel ${dec1(m.avg)}/5 · ${m.dominated}/${m.count} dominados</span></div><div class="bar paa"><i style="width:${m.avg / 5 * 100}%"></i></div></div>`; })() : ''}${SUBJ.len ? (() => { const m = subjectMastery('len'); return `<div style="margin:12px 0"><div class="row"><b>Verbal y Redacción</b><span class="spacer"></span><span class="small muted">nivel ${dec1(m.avg)}/5 · ${m.dominated}/${m.count} dominados</span></div><div class="bar len"><i style="width:${m.avg / 5 * 100}%"></i></div></div>`; })() : ''}<p class="small">La Aptitud Matemática de la PAA se apoya también en los temas de Matemática (nivel medio ${dec1(subjectMastery('mat').avg)}/5).${SUBJ.len ? '' : ' La Aptitud Verbal y la Redacción se agregarán en la próxima fase.'} Rumbo no convierte tus porcentajes a la escala de 2400 porque no hay un modelo de equivalencia validado.</p></div>
      <h2>Detalle por tema</h2><div class="card"><div class="tw"><table><tr><th>Tema</th><th>Estado</th><th>Nivel</th><th>Aciertos (sin ayuda)</th></tr>${SUBJECTS.map(s => s.topics.map(t => { const m = mastery(t.id); return `<tr><td><span class="tag ${s.color}">${s.short}</span> <a href="#/tema/${t.id}">${esc(t.title)}</a></td><td>${isUnlocked(s.id) ? m.status + (m.provisional ? ' (provisional)' : '') : 'Bloqueada'}</td><td>${dots(m.level)}</td><td>${m.n ? pct(m.acc) + ' en ' + m.n : '—'}</td></tr>`; }).join('')).join('')}</table></div>
      <p class="small muted">Cómo se calcula: se miran tus últimos 10 intentos sin pista. Nivel 2 = 50%+ en 3 intentos; 3 = 70%+ en 4; 4 (dominado) = 85%+ en 5; 5 = 95%+ en 8 incluyendo difíciles. "Provisional" significa que más del 40% de tus intentos recientes fueron con ayuda.</p></div>`);
  };

  routes.universidades = function () {
    setView(`<h1>Universidades</h1><p class="sub">Datos oficiales consultados el ${VERIFIED}. Las reglas cambian cada ciclo: confírmalas en las páginas oficiales antes de postular.</p>
      <div class="grid g2">
        <div class="card"><h3>Universidad San Francisco de Quito</h3><p class="meta">USFQ · Quito, Cumbayá</p><ul class="small">
          <li>Puntaje de admisión: 60% promedio de 1.º y 2.º de bachillerato (o nota de grado) + 40% PAA de College Board.</li>
          <li>PAA: Aptitud Verbal (máx. 1200) + Aptitud Matemática (máx. 1200) = 2400. Incluye un examen de ubicación de inglés que no afecta la admisión.</li>
          <li>Mínimo publicado para ingresar: 1650. Para solicitar asistencia financiera se publica un mínimo de 1900.</li>
          <li>Según la <a href="https://www.usfq.edu.ec/sites/default/files/inline-files/Guia_de_Estudio_de_la_Pueba_de_Aptitud.pdf" target="_blank" rel="noopener">Guía de Estudio de la PAA publicada por la USFQ</a>: Razonamiento Verbal (2 partes de 30 preguntas, 35 min cada una), Razonamiento Matemático (2 partes de 25 preguntas, 30 y 35 min) y Redacción Indirecta (30 preguntas, 30 min). Preguntas de 5 opciones, comparaciones y algunas de respuesta abierta. Esa guía usa la escala 200–800 por sección, mientras la página de admisiones habla de 1200 por componente: confirma la versión vigente en el Portal.</li>
          <li>El Portal de Admisiones ofrece guía de estudios, prueba de práctica y simulador oficiales. Úsalos, son la mejor referencia del formato.</li></ul>
          <a href="https://www.usfq.edu.ec/es/admisiones/admisiones-pregrado/admisiones-pregrado-estudiantes-nacionales" target="_blank" rel="noopener">Página oficial de admisiones USFQ</a></div>
        <div class="card"><h3>Escuela Politécnica Nacional</h3><p class="meta">EPN · Quito</p><ul class="small">
          <li>Áreas para Ingeniería, Ciencias y Tecnología: Matemática, Física, Química y Lenguaje, con preguntas de opción múltiple (4 opciones, una correcta; la incorrecta no resta).</li>
          <li>Puntaje sobre 1000. Según los lineamientos 2026-B: Matemática 30 preguntas (40%), Física, Química y Lenguaje 20 cada una (20% cada una).</li>
          <li>Matemática se rinde primero y es habilitante: solo quien alcanza el mínimo de su carrera continúa. La EPN publica ese mínimo; Rumbo no lo inventa.</li>
          <li>Ojo: los lineamientos indican 90 min para Matemática y 40 min para las demás, pero la guía de estudio 2026 dice "hasta 60 minutos" por examen. Ajusta los tiempos en Ajustes cuando salga la guía de tu ciclo.</li></ul>
          <a href="https://www.epn.edu.ec/wp-content/uploads/2026/05/guia_estudio_2026.pdf" target="_blank" rel="noopener">Guía de estudio EPN 2026 (PDF)</a></div>
      </div>
      <div class="notice info" style="margin-top:16px">Estos enlaces necesitan internet; el resto de Rumbo funciona sin conexión.</div>`);
  };

  routes.ajustes = function () {
    const bp = S.settings.epn;
    setView(`<h1>Ajustes</h1><p class="sub">Tu perfil, el formato de los simulacros y las copias de seguridad.</p>
      <div class="grid g2">
        <div class="card"><h3>Perfil</h3><label for="nm">Nombre</label><div class="row" style="margin:8px 0 16px"><input type="text" id="nm" maxlength="40" value="${esc(S.profile.name)}"><button class="btn" id="svn">Guardar</button></div>
          <p id="thl" style="font-weight:600;margin:0">Tema visual</p><div class="row" role="group" aria-labelledby="thl" style="margin-top:8px">${[['light', 'Claro'], ['dark', 'Oscuro'], ['auto', 'Según el sistema']].map(([v, l]) => `<button class="btn small ${S.profile.theme === v ? 'primary' : ''}" data-th="${v}" aria-pressed="${S.profile.theme === v}">${l}</button>`).join('')}</div>
          <p class="small muted" style="margin:8px 0 0">"Según el sistema" cambia solo a oscuro cuando tu computadora o celular está en modo oscuro.</p>
          <p style="font-weight:600;margin:24px 0 0">Curso</p><p class="small" style="margin:4px 0 12px">${esc(courseName(S.profile.course))}</p>
          <a class="btn small" href="#/bienvenida">Ver la bienvenida otra vez</a></div>
        <div class="card"><h3>Copia de seguridad</h3><p class="small muted">Tu progreso vive en este navegador. Descarga una copia cada semana y guárdala en una memoria USB o en tu correo.</p>
          <div class="row"><button class="btn primary" id="exp">Descargar copia</button><button class="btn" id="impbtn">Restaurar copia</button><input type="file" id="imp" accept=".json,application/json" hidden></div>
          <p class="small muted" id="impmsg" role="status"></p></div>
      </div>
      <h2>Formato del simulacro EPN</h2><div class="card"><p class="small muted">Valores del ciclo ${esc(bp.cycle)}. Cámbialos cuando la EPN publique los lineamientos de tu ciclo.</p>
        <div class="row" style="margin-bottom:12px"><label for="cy">Ciclo</label><input type="text" id="cy" value="${esc(bp.cycle)}" style="width:120px"></div>
        <div class="tw"><table><tr><th>Área</th><th>Preguntas</th><th>Minutos</th><th>Peso (puntos)</th></tr>${bp.sections.map((x, i) => !SUBJ[x.subj] ? '' : `<tr><td>${SUBJ[x.subj].name}</td><td><input type="number" inputmode="numeric" min="0" max="60" data-f="count" data-i="${i}" value="${x.count}" aria-label="${SUBJ[x.subj].name}: preguntas"></td><td><input type="number" inputmode="numeric" min="1" max="300" data-f="minutes" data-i="${i}" value="${x.minutes}" aria-label="${SUBJ[x.subj].name}: minutos"></td><td><input type="number" inputmode="numeric" min="0" max="1000" data-f="weight" data-i="${i}" value="${x.weight}" aria-label="${SUBJ[x.subj].name}: peso en puntos"></td></tr>`).join('')}</table></div>
        <div class="row" style="margin-top:12px"><label for="hab">Mínimo habilitante de Matemática (aciertos)</label><input type="number" id="hab" min="0" max="60" value="${bp.habilitanteMin == null ? '' : bp.habilitanteMin}" placeholder="—"><span class="small muted">Déjalo vacío si aún no conoces el oficial de tu carrera.</span></div>
        <div class="row" style="margin-top:16px"><button class="btn primary" id="svbp">Guardar formato</button><button class="btn" id="rsbp">Restaurar 2026-B</button><span class="small muted" id="bpmsg" role="status"></span></div></div>
      <h2>Zona de peligro</h2><div class="card"><p class="small muted">Borra todo tu progreso de este navegador. Descarga una copia antes.</p><button class="btn danger" id="wipe">Borrar todo mi progreso</button></div>`);
    $('#svn').onclick = () => { const v = $('#nm').value.trim(); if (v) { S.profile.name = v; save(); routes.ajustes(); } };
    app().querySelectorAll('[data-th]').forEach(b => b.onclick = () => { S.profile.theme = b.dataset.th; applyTheme(); save(); routes.ajustes(); });
    $('#exp').onclick = () => {
      const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
      a.download = 'rumbo-copia-' + new Date().toISOString().slice(0, 10) + '.json'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };
    $('#impbtn').onclick = () => $('#imp').click();
    $('#imp').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const d = JSON.parse(r.result);
          if (!d || d.version !== 1 || !Array.isArray(d.attempts)) throw new Error('formato');
          if (!confirm('Esto reemplaza tu progreso actual por el de la copia. ¿Continuar?')) return;
          localStorage.setItem(KEY, JSON.stringify(d)); load(); applyTheme(); render();
        } catch (err) { $('#impmsg').textContent = 'Ese archivo no es una copia válida de Rumbo.'; }
      };
      r.readAsText(f);
    };
    $('#svbp').onclick = () => {
      app().querySelectorAll('[data-f]').forEach(inp => { const v = parseInt(inp.value, 10); if (!isNaN(v) && v >= 0) bp.sections[+inp.dataset.i][inp.dataset.f] = v; });
      bp.cycle = $('#cy').value.trim() || bp.cycle;
      bp.name = 'Simulacro EPN (formato ' + bp.cycle + ')';
      const h = $('#hab').value.trim(); bp.habilitanteMin = h === '' ? null : Math.max(0, parseInt(h, 10) || 0);
      save(); $('#bpmsg').textContent = 'Guardado.';
    };
    $('#rsbp').onclick = () => { S.settings.epn = JSON.parse(JSON.stringify(DEFAULT_EPN)); save(); routes.ajustes(); };
    $('#wipe').onclick = () => { if (confirm('¿Seguro? Se borrará todo tu progreso de este navegador.') && confirm('Última confirmación: ¿borrar todo?')) { localStorage.removeItem(KEY); load(); applyTheme(); go('#/hoy'); render(); } };
  };

  // ---------- Arranque ----------
  // Tema: claro, oscuro o "sistema" (sigue la configuración de la computadora o del celular).
  const darkQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function applyTheme() {
    const t = S.profile.theme;
    const dark = t === 'dark' || (t === 'auto' && darkQuery && darkQuery.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = 'theme-color'; document.head.appendChild(meta); }
    // El color de la barra del navegador en el celular sale del mismo color del menú (--chrome).
    meta.content = getComputedStyle(document.documentElement).getPropertyValue('--chrome').trim() || (dark ? '#070d18' : '#0f2744');
  }
  if (darkQuery) { const f = () => { if (S.profile.theme === 'auto') applyTheme(); }; darkQuery.addEventListener ? darkQuery.addEventListener('change', f) : darkQuery.addListener(f); }
  load(); applyTheme();
  try { localStorage.setItem('rumbo.test', '1'); localStorage.removeItem('rumbo.test'); } catch (e) { storageOk = false; }
  // Enlace "Saltar al contenido": el primer Tab de cada pantalla lo muestra y lleva directo
  // a la pantalla, sin pasar por los 8 botones del menú. No usa el # para no cambiar de sección.
  document.body.insertAdjacentHTML('afterbegin', '<a class="skip" href="#app">Saltar al contenido</a>');
  $('.skip').onclick = e => { e.preventDefault(); app().focus(); };
  // Menú del celular: ícono, fondo oscuro y tecla Esc.
  const menuBtn = $('#menuBtn');
  menuBtn.innerHTML = icon('menu');
  menuBtn.setAttribute('aria-controls', 'sidebar');
  menuBtn.setAttribute('aria-expanded', 'false');
  document.body.insertAdjacentHTML('beforeend', '<div class="scrim" id="scrim"></div>');
  menuBtn.onclick = () => setMenu(!$('#sidebar').classList.contains('open'));
  $('#scrim').onclick = () => setMenu(false);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#sidebar').classList.contains('open')) setMenu(false); });
  window.addEventListener('hashchange', render);
  render();

  // Expuesto solo para pruebas automáticas.
  window.__rumbo = { mastery, Q, TOPIC, get S() { return S; }, recommendations, dueErrors, inst, placement, pendingBase };
})();
