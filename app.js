/* Rumbo · app local sin servidor.
 * Todo el progreso se guarda en el navegador (localStorage) y se puede exportar a un archivo JSON.
 * Estructura: datos/índices · almacenamiento · motor de dominio · repasos · exámenes · vistas · router.
 */
(function () {
  'use strict';

  // ---------- Configuración institucional (versionada, editable en Ajustes) ----------
  const VERIFIED = '23-12-2026';
  const DEFAULT_EPN = {
    id: 'epn-2027a', name: 'Simulacro EPN (formato 2027-A)', cycle: '2027-A', v: 2,
    // Lineamientos de admisión de la EPN (Resolución CD-043-2026): 30 preguntas en 90 min y 20 en 40 min por materia.
    // La guía 2027-A coincide: hasta 90 min para Matemática y hasta 120 para las otras tres JUNTAS.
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
    lectura: 'Leí mal el enunciado', tiempo: 'Me faltó tiempo', azar: 'Adiviné', examen: 'Fallada en un simulacro o test', diag: 'Fallada en el diagnóstico'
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
        const id = (!Array.isArray(p) && p.id) || t.id + '-' + (i + 1);
        if (!Array.isArray(p)) {
          // Pregunta con datos que cambian: { d, gen, src, tipo }. Ver inst().
          // Matemática: nopt = opciones que se muestran (4 estilo EPN, 5 estilo PAA); grid = versión de cuadrícula (PAA);
          // hidden = versión que solo usan los simulacros (no aparece en la práctica del tema).
          Q[id] = { id, subj: s.id, topic: t.id, d: p.d, gen: p.gen, q: p.tipo || 'Ejercicio con datos que cambian', o: [], s: '', h: '', c: 0, fixed: false, src: p.src || '', tipo: p.tipo || '', kind: p.kind || '', micro: p.micro || '', nopt: p.nopt || 0, grid: !!p.grid, of: p.of || null, lhtml: !!p.lhtml };
          if (p.hidden) return;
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
      // Física: el generador devuelve un objeto (enunciado, opciones con su error típico, solución, figura).
      if (out && !Array.isArray(out)) { const r = out.o ? instObj(base, out, seed) : null; if (r) return r; continue; }
      if (out && new Set(out[1]).size === out[1].length) {
        // Los negativos se muestran con el signo menos tipográfico (−5), igual que en las preguntas fijas.
        const m = t => String(t).replace(/(^|[\s(\[,=:;/])-(?=\d)/g, '$1−');
        return Object.assign({}, base, { q: m(out[0]), o: out[1].map(m), s: m(out[2]), h: m(out[3]), c: 0, seed });
      }
    }
    throw new Error('Generador sin opciones distintas: ' + qid);
  }
  // Pregunta de Física armada a partir del objeto del generador. Las opciones numéricas van de menor a
  // mayor (orden fijo); las de texto se barajan. Cada opción guarda su valor y el error típico que delata (mis).
  // key identifica la instancia (los mismos datos), para no repetirla al mismo estudiante.
  function instObj(base, out, seed) {
    let o = out.o.map(x => (typeof x === 'string' ? { t: x } : x));
    // Matemática: el generador da hasta 5 opciones (la correcta primero); se usan 4, como en la EPN y en la PAA vigente.
    if (base.nopt && o.length > base.nopt) o = o.slice(0, base.nopt);
    const texts = o.map(x => x.t);
    if (o.length < 2 || new Set(texts).size !== texts.length) return null;
    const idx = o.map((_, i) => i);
    if (out.sort) idx.sort((a, b) => o[a].v - o[b].v);
    const g = out.g ? 'Usa $g = ' + (out.g === 9.8 ? '9{,}8' : '10') + '\\un{m/s^2}$.' : '';
    // Ítem de tres niveles (Química): respuesta → razón ("¿Por qué?") → certeza. La razón correcta va primero
    // (c = 0); curso.js baraja su orden. Sin why, null: el ítem es de opción múltiple normal (y así en los simulacros).
    let why = null;
    if (out.why && Array.isArray(out.why.o)) {
      const wo = out.why.o.map(x => (typeof x === 'string' ? { t: x } : x)), wt = wo.map(x => x.t);
      if (wo.length < 2 || new Set(wt).size !== wt.length) return null;
      why = { q: out.why.q || '¿Por qué?', o: wt, mis: wo.map(x => x.mis || null), c: 0 };
    }
    return Object.assign({}, base, {
      q: out.q, qk: [g, out.conv].filter(Boolean).join(' '), o: idx.map(i => o[i].t), mis: idx.map(i => o[i].mis || null), err: idx.map(i => o[i].e || null), vals: idx.map(i => o[i].v),
      c: idx.indexOf(0), fixed: !!out.sort, s: out.sol, h: (out.h || [])[0] || '', hints: out.h || [], fig: out.fig || null, num: out.num || null,
      kind: out.kind || base.kind || 'problema', key: out.key != null ? String(out.key) : out.q.length + '|' + texts.join('|').slice(0, 120), tex: true, seed,
      ans: out.ans || null, sy: out.sy || null, grid: base.grid && out.grid ? out.grid : null, inst: out.inst || null, why,
      tipo: out.tipo || base.tipo
    });
  }
  // Respuesta correcta de una pregunta guardada en un examen (en Física cambia de lugar al ordenar las opciones).
  // Objetivo del estudiante en Matemática: 'EPN', 'USFQ' o 'AMBOS' (por defecto).
  const goal = () => (S && S.profile && ['EPN', 'USFQ', 'AMBOS'].includes(S.profile.goal) ? S.profile.goal : 'AMBOS');
  const cOf = (id, seed) => (Q[id].gen ? inst(id, seed).c : Q[id].c);
  // Cuadrícula de la PAA: hasta 4 columnas con cifras, punto decimal y barra de fracción ("3/4", ".75", "12").
  // Un decimal que no cabe se acepta si llena las 4 columnas con la mejor aproximación (2/3 → .666 o .667).
  const gridVal = a => { const t = String(a == null ? '' : a).trim(); if (!/^[0-9./]{1,4}$/.test(t) || /\/.*\/|\..*\.|\/.*\.|\..*\//.test(t) || /^\/|\/$|^\.$/.test(t)) return NaN; if (t.includes('/')) { const [x, y] = t.split('/'); return +y ? +x / +y : NaN; } return parseFloat(t); };
  const okAns = (q, a) => {
    if (q.grid) { if (typeof a !== 'string') return false; const g = gridVal(a), v = q.grid.v; if (!isFinite(g)) return false; return Math.abs(g - v) <= 1e-9 * Math.max(1, Math.abs(v)) || (a.length === 4 && a.includes('.') && !a.includes('/') && Math.abs(g - v) < 0.001); }
    return a != null && a === q.c;
  };
  const okId = (id, seed, a) => okAns(Q[id].gen ? inst(id, seed) : Q[id], a);

  // ---------- Almacenamiento ----------
  const KEY = 'rumbo.v1';
  function blank() {
    return {
      version: 1, created: Date.now(),
      profile: { name: '', theme: 'auto' },
      attempts: [], lessons: {}, errors: {}, exams: [], active: null,
      // placement: ubicación de cada tema según el último diagnóstico. diag: diagnóstico a medias.
      placement: {}, diag: null,
      // passed: temas aprobados con la prueba para saltarlos. tests: historial de esas pruebas.
      passed: {}, tests: {},
      // fis: progreso del curso de Física (pasos, instancias vistas, concepciones erróneas, repasos, exoneraciones).
      fis: {},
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
    // Formato 2027-A: Rumbo daba 120 min a cada una de Física, Química y Lenguaje, pero son 120 entre las tres (40 cada una).
    // Se corrige una sola vez (v: 2); un tiempo puesto a mano que no sea el viejo de Rumbo se respeta.
    if (S.settings.epn.v !== 2) {
      const e = S.settings.epn;
      e.sections.forEach(x => { if (['fis', 'qui', 'len'].includes(x.subj) && x.minutes === 120) x.minutes = 40; });
      if (e.cycle === '2026-B') { e.cycle = DEFAULT_EPN.cycle; e.name = DEFAULT_EPN.name; e.id = DEFAULT_EPN.id; }
      e.v = 2;
    }
    // Los temas viejos de Física (f1–f6) ya no existen: se quitan sus restos para que nada se rompa.
    for (const k in S.errors) if (!Q[k]) delete S.errors[k];
    for (const k in S.placement) if (!TOPIC[k]) delete S.placement[k];
    for (const k in S.passed) if (!TOPIC[k]) delete S.passed[k];
    S.exams.forEach(e => (e.sections || []).forEach(x => { x.qids = (x.qids || []).filter(id => Q[id]); }));
    if (S.active && (S.active.sections || []).some(x => (x.qids || []).some(id => !Q[id]))) S.active = null;
    if (S.diag && (!SUBJ[S.diag.subj] || (S.diag.items || []).some(x => !Q[x.q]) || (SUBJ[S.diag.subj].fisMode && S.diag.mode !== 'fis'))) S.diag = null;
    // Si una materia cambió algo al migrar (devuelve true), se guarda ya: así la migración no se repite con otra fecha.
    if (XALL().map(x => (x.migrate ? x.migrate(S) : false)).some(Boolean)) save();
  }
  // Fecha del examen (AAAA-MM-DD, o vacía para quitarla). Vive en un solo sitio, S.profile.examDate, y se cambia siempre
  // desde aquí (Ajustes y Repasos): cada materia reacomoda sus repasos con onExamDate.
  function setExamDate(v) {
    if (v && !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
    if (v) S.profile.examDate = v; else delete S.profile.examDate;
    XALL().forEach(x => { if (x.onExamDate) x.onExamDate(); });
    save(); return true;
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

  // ---------- Matemática escrita como en la pizarra ----------
  // Convierte el texto de un ejercicio en HTML: 3/4 → fracción con una raya horizontal,
  // x^(2) → exponente arriba, √(x + 1) → raíz con la raya encima. Solo en materias de números.
  const MATH_SUBJ = new Set(['mat', 'paa']);
  const UNITS = new Set(['km', 'h', 'm', 's', 'min', 'cm', 'mm', 'kg', 'g', 'L', 'ml', 'mL', 'mol', 'año', 'años', 'día', 'días', 'hora', 'horas', 'litro', 'litros']);
  const OPCH = /[0-9A-Za-zÁÉÍÓÚáéíóúñÑπθαβγΔ!²³⁴⁵⁶⁷⁸⁹⁰¹⁻ⁿ₀₁₂₃₄₅₆₇₈₉ₙ%°]/;
  const FUNCW = /^(sen|cos|tan|log|ln|cot|sec|csc)$/;
  function mxParse(str) {
    // Árbol simple: caracteres sueltos y grupos entre paréntesis o corchetes (balanceados).
    const root = [], stack = [root];
    for (const ch of str) {
      const top = stack[stack.length - 1];
      if (ch === '(' || ch === '[') { const g = { g: ch, items: [], close: ch === '(' ? ')' : ']' }; top.push(g); stack.push(g.items); }
      else if ((ch === ')' || ch === ']') && stack.length > 1) {
        const parentList = stack[stack.length - 2], g = parentList[parentList.length - 1];
        if (g.close === ch) { g.closed = true; stack.pop(); } else top.push(ch);
      } else top.push(ch);
    }
    // Grupos sin cerrar: se vuelven texto otra vez.
    const fix = list => { const out = []; list.forEach(n => { if (typeof n === 'string') out.push(n); else { n.items = fix(n.items); if (n.closed) out.push(n); else out.push(n.g, ...n.items); } }); return out; };
    return fix(root);
  }
  const mxText = n => (typeof n === 'string' ? n : n.t === 'sup' ? '^' : n.t === 'rad' ? '√' : n.t === 'fr' ? '/' : n.g + n.items.map(mxText).join('') + n.close);
  const isOp = n => n && (typeof n !== 'string' ? n.t !== 'fr' : OPCH.test(n));
  function mxRender(list, inSup) {
    // 1) exponentes con ^ y raíces
    const a = [];
    for (let i = 0; i < list.length; i++) {
      const n = list[i];
      if (n === '^' && list[i + 1] != null) {
        let j = i + 1, body;
        if (typeof list[j] !== 'string') body = list[j].items;
        else { body = []; if (list[j] === '−' || list[j] === '-') body.push(list[j++]); while (j < list.length && typeof list[j] === 'string' && /[0-9A-Za-zn]/.test(list[j])) body.push(list[j++]); j--; }
        if (body.length) { a.push({ t: 'sup', body }); i = j; continue; }
      }
      if ((n === '√' || n === '∛' || n === '∜') && list[i + 1] != null) {
        let j = i + 1, body;
        if (typeof list[j] !== 'string') body = list[j].items;
        else { body = []; while (j < list.length && typeof list[j] === 'string' && /[0-9A-Za-z,]/.test(list[j]) && !(list[j] === ',' && !/\d/.test(list[j + 1] || ''))) body.push(list[j++]); j--; }
        if (body.length) { a.push({ t: 'rad', sym: n, body }); i = j; continue; }
      }
      a.push(n);
    }
    // 2) fracciones: a/b sin espacios alrededor de la barra
    let b = a;
    if (!inSup) {
      b = [];
      for (let i = 0; i < a.length; i++) {
        const n = a[i];
        if (n === '/' && b.length && isOp(b[b.length - 1]) && isOp(a[i + 1])) {
          // operando izquierdo: hacia atrás mientras sean letras, números, grupos o · entre operandos
          let k = b.length - 1;
          while (k > 0 && (isOp(b[k - 1]) || (b[k - 1] === ',' && /\d/.test(b[k - 2] || '') ) || (b[k - 1] === '·' && isOp(b[k - 2])))) k--;
          let j = i + 1;
          while (j + 1 < a.length && (isOp(a[j + 1]) || (a[j + 1] === ',' && /\d/.test(a[j + 2] || '') && /\d/.test(a[j] || '')) || (a[j + 1] === '·' && isOp(a[j + 2])))) j++;
          const L = b.slice(k), Rt = a.slice(i + 1, j + 1);
          const lt = L.map(mxText).join(''), rt = Rt.map(mxText).join('');
          const words = (lt + ' ' + rt).match(/[A-Za-zÁÉÍÓÚáéíóúñ]{3,}/g) || [];
          const unit = /^[A-Za-zñ]+$/.test(lt) && /^[A-Za-zñ]+$/.test(rt) && (UNITS.has(lt) || UNITS.has(rt));
          if (!unit && !words.some(w => !FUNCW.test(w))) {
            const strip = x => (x.length === 1 && typeof x[0] !== 'string' && x[0].g === '(' ? x[0].items : x);
            b.length = k;
            b.push({ t: 'fr', nu: strip(L), de: strip(Rt) });
            i = j; continue;
          }
        }
        b.push(n);
      }
    }
    // 3) HTML
    let out = '';
    b.forEach((n, i) => {
      if (typeof n === 'string') { out += esc(n); return; }
      if (n.t === 'sup') { out += `<sup>${mxRender(n.body, true)}</sup>`; return; }
      if (n.t === 'rad') { out += `<span class="rad">${n.sym}<span class="rc">${mxRender(n.body, inSup)}</span></span>`; return; }
      if (n.t === 'fr') { out += `<span class="fr"><span class="nu">${mxRender(n.nu, inSup)}</span><span class="de">${mxRender(n.de, inSup)}</span></span>`; return; }
      // Grupo: si adentro solo hay una fracción y el grupo no multiplica ni está elevado, se quitan los paréntesis.
      const inner = mxRender(n.items, inSup), prev = b[i - 1], next = b[i + 1];
      const onlyFrac = n.g === '(' && /^<span class="fr">/.test(inner) && (inner.match(/<span class="fr">/g) || []).length === 1 && /<\/span><\/span>$/.test(inner);
      const free = !(typeof prev === 'string' && /[0-9A-Za-z₀-₉]/.test(prev)) && !(next && (next.t === 'sup' || (typeof next === 'string' && /[²³⁴⁵⁶⁷⁸⁹⁰¹⁻^]/.test(next))));
      out += onlyFrac && free ? inner : esc(n.g) + inner + esc(n.close);
    });
    return out;
  }
  const mx = s => mxRender(mxParse(String(s == null ? '' : s)));
  // Para lecciones escritas en HTML: se procesa solo el texto (no las etiquetas).
  const unesc = s => s.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
  function mxHTML(html) {
    html = html.replace(/<sup>([^<]*)<\/sup>/g, '^($1)').replace(/<sub>([^<]*)<\/sub>/g, (m, x) => /^[0-9]+$/.test(x) ? x.split('').map(c => '₀₁₂₃₄₅₆₇₈₉'[c]).join('') : m);
    return html.split(/(<[^>]+>)/).map(part => (part.startsWith('<') ? part : mx(unesc(part)))).join('');
  }
  // Texto de una pregunta: con formato de pizarra en Matemática y PAA; texto normal en las demás.
  // Lenguaje (q.lhtml): el enunciado, las opciones y la solución ya vienen como HTML armado por len-motor.js (subrayados,
  // espacios en blanco, recuadros, figuras). Todo ese HTML sale del banco y de los generadores, nunca del estudiante.
  const mq = (q, s) => (q.lhtml ? String(s == null ? '' : s) : q.tex && window.RFIS ? window.RFIS.tex(s) : MATH_SUBJ.has(q.subj) ? mx(s) : esc(s));
  // Física: solución paso a paso (datos, incógnita, principio, ecuación, despeje, sustitución, resultado) y figura.
  // Explicación. Formato 2 de Matemática (mat-expl.js): con la opción elegida (sel) muestra «Si elegiste…» y marca el paso.
  const msol = (q, sel, order) => (window.RMAT && window.RMAT.isExpl && window.RMAT.isExpl(q.s) ? window.RMAT.expl(q.s, { o: q.o, c: q.c, err: q.err, sel: typeof sel === 'number' ? sel : null, qid: q.id, order })
    : window.RMAT && window.RMAT.explCurso && ['fis', 'qui', 'len'].includes(q.subj) && q.s ? window.RMAT.explCurso(q, sel, order)
    : q.lhtml ? String(q.s || '') : q.tex && window.RFIS ? window.RFIS.sol(q.s) : mq(q, q.s));
  const qfig = q => (q.tex && q.fig && window.RFIS ? window.RFIS.fig(q.fig) : '');
  // Enunciado completo en el orden del examen: enunciado con datos → constante y convención → figura.
  // Al final, lo extra de la materia si lo declara (Química: botón "Tabla periódica" cuando el estudiante la activó).
  const qhExtra = q => {
    const sj = q && SUBJ[q.subj];
    if (!sj || typeof sj.qhExtra !== 'function') return '';
    try { return sj.qhExtra(q) || ''; } catch (e) { console.error('Rumbo: qhExtra de ' + q.subj, e); return ''; }
  };
  // Pantalla dividida (texto | pregunta) de una materia con lecturas (Lenguaje). ctx = { exam, diag, modo }.
  const passageWrap = (q, html, ctx) => {
    const sj = q && SUBJ[q.subj];
    if (!sj || typeof sj.passageWrap !== 'function') return html;
    try { return sj.passageWrap(q, html, ctx || {}); } catch (e) { console.error('Rumbo: passageWrap de ' + q.subj, e); return html; }
  };
  const qhead = q => `${lecturaBox(q)}<p class="q">${mq(q, q.q)}</p>${q.qk ? `<p class="qk">${mq(q, q.qk)}</p>` : ''}${qfig(q)}${qhExtra(q)}`;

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
    formulario: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 8h3M9 12h6M9 16h6"/>',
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
    // Si aprobaste la prueba para saltar el tema, cuenta desde esa prueba (la práctica posterior sigue mandando).
    const pass = S.passed && S.passed[topicId];
    // Una prueba para saltar que no aprobaste no sube el nivel (sus errores sí van al registro).
    const all = S.attempts.filter(a => a.topic === topicId && (pass ? a.ts >= pass.ts : a.mode !== 'test'));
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
    if (level >= 4) status = pass ? 'Aprobado con prueba' : 'Dominado';
    return { level, acc, n, total: all.length, provisional, stale, status, passed: !!pass && level >= 4 };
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
        S.errors[qid] = { qid, topic: q.topic, subj: q.subj, cat: opts.cat || (mode === 'diag' ? 'diag' : mode === 'exam' || mode === 'test' ? 'examen' : ''), box: 0, count: 1, created: Date.now(), last: Date.now(), due: startOfDay(Date.now()) + DAY, status: 'pendiente', reviews: 0, seed: opts.seed };
      }
    }
    // Avisar a quien escuche los intentos (la escalera de refuerzo de Matemática, mat-escalera.js).
    (window.RUMBO_ON_RECORD || []).forEach(f => { try { f(qid, ok, opts); } catch (e) { console.error('Rumbo: aviso de intento', e); } });
    save();
  }
  // Materias con su propio sistema de repaso (Matemática: la escalera de refuerzo). Sus fallos siguen en el
  // Registro de errores, pero no entran al repaso de problemas equivalentes, para no repasar dos veces lo mismo.
  const repasoPropio = sid => (window.RUMBO_REPASO_PROPIO || []).includes(sid);
  // Lo fallado en el diagnóstico de un tema que todavía no estudia no es un repaso: espera a que abra su clase.
  const sinEstudiar = e => e.cat === 'diag' && !S.lessons[e.topic];
  function dueErrors() {
    const now = Date.now();
    return Object.values(S.errors).filter(e => e.status !== 'resuelto' && e.due != null && e.due <= now && !repasoPropio(e.subj) && !sinEstudiar(e));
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
  // En Física solo cuenta el diagnóstico nuevo (2027-A), no el de la versión anterior.
  const isUnlocked = sid => S.exams.some(e => e.kind === 'diag' && e.subj === sid && e.finished && (!SUBJ[sid] || !SUBJ[sid].fisMode || e.fis));
  // Un diagnóstico cuenta como "a medias" solo después de tocar Empezar. Abrir su página para
  // ver cómo funciona no lo empieza.
  const diagGoing = sid => !!(S.diag && !S.diag.intro && SUBJ[S.diag.subj] && (sid == null || S.diag.subj === sid));
  // Aviso con botón para retomar algo que quedó a medias (examen o diagnóstico).
  // Lo mismo con los simulacros: cuentan como sin terminar solo después de tocar Empezar sección.
  const examGoing = () => !!(S.active && S.active.sections && S.active.sections.some(x => x.startedAt));
  const resumeNotice = (text, href) => `<div class="notice resume"><span>${text}</span><a class="resume-btn" href="${href}">Continuar${icon('right')}</a></div>`;
  // En Matemática (por etapas) el largo depende de cómo te vaya.
  const diagSize = sid => (XS(sid) && XS(sid).diagSize ? XS(sid).diagSize(sid) : hasEtapas(sid) ? '10 a 48' : diagTopics(sid).length * 2);
  const lockTip = s => `Primero haz el diagnóstico de ${s.name}`;

  // ---------- Tu ruta: el curso ordenado según tu nivel ----------
  // Un tema está listo si lo aprobaste con su prueba o llegaste al nivel de dominio
  // (nivel 4 en los temas normales y nivel 3 en los de base, que son de repaso).
  const hasEtapas = sid => !!(SUBJ[sid] && SUBJ[sid].etapas && SUBJ[sid].etapas.length);
  function topicDone(tid) {
    const xs = XS(TOPIC[tid].subj); if (xs && xs.topicDone) return xs.topicDone(tid);
    const m = mastery(tid); return m.passed || m.level >= (TOPIC[tid].base ? 3 : 4);
  }
  // Avance de una materia: subtemas listos y total (los listos más los que faltan en su ruta). Es lo que se ve en Hoy y Materias.
  function avance(sid) {
    const ok = SUBJ[sid].topics.filter(t => !t.pending && topicDone(t.id)).length, n = ok + courseRoute(sid).length;
    return { ok, n, pct: n ? Math.round(ok / n * 100) : 0 };
  }
  // ¿Esta base está en tu ruta? Sí, si el diagnóstico la evaluó y no la acertaste completa,
  // o si un tema que te costó la necesita (diagnósticos anteriores).
  function needBase(b) {
    if (topicDone(b)) return false;
    const pl = S.placement[b] && S.placement[b].p;
    if (pl === 'base' || pl === 'normal') return true;
    return SUBJ[TOPIC[b].subj].topics.some(t => !t.base && pendingBase(t.id) === b);
  }
  // La base y, antes, las bases que ella misma necesita (de lo más básico a lo menos).
  function baseChain(b, seen = new Set()) {
    if (seen.has(b)) return []; seen.add(b);
    return (TOPIC[b].prereq || []).filter(x => TOPIC[x] && TOPIC[x].base && needBase(x)).flatMap(x => baseChain(x, seen)).concat(b);
  }
  // Lista ordenada de lo que te falta: las bases que necesitas, justo antes del tema que las usa;
  // después los temas en el orden del curso; los de ruta rápida al final. Lo ya aprobado no aparece.
  function courseRoute(sid) {
    if (XS(sid) && XS(sid).courseRoute) return XS(sid).courseRoute(sid);
    const s = SUBJ[sid], main = s.topics.filter(t => !t.base), out = [], seen = new Set();
    const push = (tid, kind) => { if (!seen.has(tid)) { seen.add(tid); out.push({ tid, kind }); } };
    const pending = main.filter(t => !topicDone(t.id));
    s.topics.filter(t => t.base && needBase(t.id) && !pending.some(m => (m.bases || []).includes(t.id))).forEach(b => baseChain(b.id).forEach(x => push(x, 'base')));
    pending.filter(t => placement(t.id) !== 'rapida').concat(pending.filter(t => placement(t.id) === 'rapida')).forEach(t => {
      (t.bases || []).filter(needBase).forEach(b => baseChain(b).forEach(x => push(x, 'base')));
      push(t.id, placement(t.id) === 'rapida' ? 'rapida' : 'main');
    });
    return out;
  }

  // ---------- Recomendación ("siguiente misión") ----------
  function recommendations() {
    const today = startOfDay(Date.now());
    const todayBySubj = {};
    S.attempts.forEach(a => { if (a.ts >= today) todayBySubj[a.subj] = (todayBySubj[a.subj] || 0) + 1; });
    // Solo materias desbloqueadas: las bloqueadas aparecen en Hoy como misión de diagnóstico.
    const cands = SUBJECTS.filter(s => isUnlocked(s.id)).map(s => {
      const route = courseRoute(s.id);
      if (!route.length) return null;
      const r = route[0], target = TOPIC[r.tid], m = mastery(r.tid);
      // El tema que viene después de una base (para decir para qué sirve).
      const serves = target.base ? route.map(x => TOPIC[x.tid]).find(t => !t.base && (t.bases || []).includes(target.id)) : null;
      let score = s.weight * (1 - (target.base ? 0 : m.level) / 5);
      if (todayBySubj[s.id] >= 10) score *= 0.5;
      const why = [];
      if (s.why) why.push(s.why);
      else if (s.id === 'mat') why.push('Matemática vale 40% en la EPN, es habilitante y es la base de la PAA');
      else why.push(s.name + ' vale 20% en la EPN');
      if (target.base) why.push('es una base que el diagnóstico mostró que te hace falta' + (serves ? '; la vas a usar en ' + serves.title : ''));
      else if (r.kind === 'rapida') why.push('en el diagnóstico acertaste este tema: puedes ir directo a practicar o aprobar su prueba para saltarlo');
      else why.push(m.total ? 'vas en nivel ' + m.level + ' de 5 en este tema' : 'es el siguiente tema de tu ruta');
      const wp = target.base ? [] : weakPrereqs(target.id).filter(x => !topicDone(x));
      if (wp.length) why.push('ojo: conviene reforzar antes ' + wp.map(p => TOPIC[p].title).join(', '));
      const rec = { topic: target, m, score, why: why.join('; ') + '.', fast: r.kind === 'rapida', kind: r.kind };
      if (XS(s.id) && XS(s.id).recAdjust) XS(s.id).recAdjust(rec);
      return rec;
    }).filter(Boolean).sort((a, b) => b.score - a.score);
    return cands;
  }

  // ---------- Extensiones por materia ----------
  // Cada materia con curso adaptativo (curso.js + fis-curso.js, mat-curso.js) llena EXT.subj[materia] con sus
  // vistas y reglas. Si no está, la materia funciona como antes.
  const EXT = { subj: {} };
  const XS = sid => (SUBJ[sid] && SUBJ[sid].fisMode && EXT.subj[sid]) || null;
  // Matemática primero (es la prioritaria y habilitante), luego el resto en el orden de las materias.
  const XALL = () => SUBJECTS.map(s => XS(s.id)).filter(Boolean);
  // Semilla para una pregunta con datos que cambian: se elige una instancia que todavía no hayas visto.
  const seedFor = qid => { const x = Q[qid] && XS(Q[qid].subj); return x && x.freshSeed ? x.freshSeed(qid) : newSeed(); };

  // ---------- Router ----------
  const routes = {};
  let cleanup = null;
  function go(hash) { location.hash = hash; }
  function render(fromNav) {
    if (cleanup) { cleanup(); cleanup = null; }
    if (window.RFIS) window.RFIS.dot = false;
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
    const due = dueErrors().length + XALL().reduce((a, x) => a + (x.dueCount ? x.dueCount() : 0), 0);
    const items = [
      ['hoy', 'Hoy'], ['materias', 'Materias'], ['repasos', 'Repasos', due],
      ['simulacros', 'Simulacros'], ['errores', 'Registro de errores'], ['progreso', 'Progreso'],
      ['formulario', 'Formulario'], ['universidades', 'Universidades'], ['ajustes', 'Ajustes']
    ];
    const map = { materia: 'materias', tema: 'materias', practica: 'materias', prueba: 'materias', examen: 'simulacros', resultado: 'simulacros', repaso: 'repasos', escalera: 'repasos', diagnostico: 'simulacros', idea: 'hoy', frepaso: 'repasos', mezcla: 'repasos', unidad: 'materias', exo: 'materias' };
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
  // Al pasar a otra pregunta, la página vuelve arriba para que se vea el inicio de la nueva (tema y enunciado):
  // si no, se quedaba abajo, a la altura del botón que se tocó. Solo se llama al cambiar de pregunta, no al
  // redibujar la misma (elegir una opción, pedir una pista). Con «reducir movimiento», el salto es directo.
  function toQuestion() {
    if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' });
  }

  // ---------- Vistas ----------
  // ---------- Bienvenida ----------
  // Se muestra al abrir Rumbo por primera vez, en cuatro pasos animados: tu nombre, qué es Rumbo,
  // elegir el curso y la fecha del examen (se puede saltar). Hasta que eliges un curso no se entra a la app. Desde Ajustes se puede ver otra vez.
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
          ['hoy', 'Cada día te dice qué te toca ahora. Una sola cosa a la vez.'],
          ['repasos', 'Lo que aprendes vuelve como repaso, justo antes de que lo olvides.'],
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
        <div class="iacts"${at(3)}><button class="btn" id="iback">${icon('left')}Atrás</button><button class="btn primary" id="inext" ${course ? '' : 'disabled'}>Continuar${icon('right')}</button></div>`,
      () => `<h1 tabindex="-1"${at(0)}>¿Cuándo es tu examen?</h1>
        <p class="muted"${at(1)}>Con la fecha, Rumbo reparte tus repasos para que ninguno caiga después. Si todavía no la sabes, sáltalo: puedes ponerla en Ajustes.</p>
        <div${at(2)}><label class="vh" for="iexd">Fecha de tu examen</label><input type="date" id="iexd" value="${esc(S.profile.examDate || '')}"></div>
        <div class="iacts"${at(3)}><button class="btn" id="iback">${icon('left')}Atrás</button><button class="btn primary" id="istart">${S.profile.examDate ? 'Empezar' : 'Todavía no sé'}</button></div>`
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
        $('#inext').disabled = false;
      });
      const fx = $('#iexd');
      if (fx) fx.oninput = () => { $('#istart').textContent = fx.value ? 'Empezar' : 'Todavía no sé'; };
    }
    // Empezar: guarda el curso, la bienvenida se desvanece y entra la app.
    function finish() {
      if (!course || busy) return;
      const fx = $('#iexd'); if (fx && (fx.value || S.profile.examDate) && fx.value !== (S.profile.examDate || '')) setExamDate(fx.value);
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
    if (examGoing()) html += resumeNotice(`Tienes un ${esc(S.active.name)} sin terminar.`, '#/examen');
    if (diagGoing()) html += resumeNotice(`Tienes el diagnóstico de ${SUBJ[S.diag.subj].name} a medias.`, '#/diagnostico');
    // Sin ninguna materia abierta, lo primero es desbloquear una con su diagnóstico.
    if (!anyOpen) {
      const s1 = locked.find(s => s.id === 'mat') || locked[0], otras = locked.filter(s => s !== s1);
      html += `<div class="card hero"><h3>Empieza por aquí: ${s1.name}</h3>
        <p class="muted">Son ${diagSize(s1.id)} preguntas para saber desde dónde arrancas. <b>No es una nota.</b> Si no sabes una, marca «No lo sé». No hay tiempo límite: puedes parar y seguir otro día.</p>
        <div class="row"><button class="btn light" data-diag="${s1.id}">Empezar con ${s1.name}</button></div>
        <p class="small muted" style="margin:16px 0 0">Conviene ir de una en una. Si prefieres otra, abre ${otras.map((s, i) => `${i ? (i === otras.length - 1 ? ' o ' : ', ') : ''}<a href="#/materia/${s.id}">${s.name}</a>`).join('')}.</p></div>`;
    }
    // Misiones: temas de las materias abiertas y diagnósticos de las bloqueadas, ordenados por puntaje.
    // Un diagnóstico pendiente vale lo mismo que un tema sin empezar de esa materia.
    const missions = anyOpen ? recs.concat(locked.map(s => ({ diag: s, score: s.weight }))).sort((a, b) => b.score - a.score) : [];
    // Física agrega sus propias misiones: concepción errónea (prioridad), repasos espaciados y simulacro EPN.
    // Cada tarjeta dice su tipo en data-k; aquí se ordenan y solo la primera queda a la vista, con el único botón lleno.
    const extra = anyOpen ? XALL().flatMap(x => (x.hoyCards ? x.hoyCards(false) : [])) : [];
    const cards = [], pon = (k, h) => cards.push({ k, h });
    if (missions.length || due.length || extra.length) {
      if (due.length) pon('repaso', `<div class="card mission"><h3>Repaso de hoy: ${Math.min(10, due.length)} pregunta${due.length > 1 ? 's' : ''}</h3><p class="muted small">Son parecidas a las que fallaste. Repasar unos días después es lo que hace que no se te olvide.${due.length > 10 ? ' Hay más para otros días; hoy alcanza con estas.' : ''}</p><a class="btn" href="#/repaso">Repasar</a></div>`);
      extra.forEach(c => pon((/data-k="(\w+)"/.exec(c) || [])[1] || 'otro', c));
      missions.slice(0, 2).forEach((r, i) => {
        if (r.diag) {
          const s = r.diag, going = diagGoing(s.id);
          pon(i ? 'tema2' : 'tema', `<div class="card mission"><h3>Diagnóstico de ${s.name}</h3>
            <p class="meta">${sw(s)}${s.name} · ${diagSize(s.id)}&nbsp;preguntas</p>
            <p class="muted small">${going ? `Lo tienes a medias. Al terminarlo se desbloquea ${s.name}.` : `${s.name} está bloqueada. Al terminar su diagnóstico se abren sus lecciones y su práctica, empezando por tu nivel.`}</p>
            <button class="btn" data-diag="${s.id}">${icon('lock')}${going ? 'Continuar el diagnóstico' : 'Hacer el diagnóstico'}</button></div>`);
          return;
        }
        const t = r.topic, s = SUBJ[t.subj];
        // En ruta rápida (o con la lección ya vista) el botón lleva directo a practicar.
        const toPractice = !s.fisMode && (S.lessons[t.id] || r.fast), next = toPractice ? '#/practica/' + t.id : '#/tema/' + t.id;
        pon(i ? 'tema2' : 'tema', `<div class="card mission"><h3>${esc(t.title)}</h3>
          <p class="meta">${sw(s)}${s.name}${t.base ? ' · Tema de base' : r.fast ? ' · Ruta rápida' : ''} · ≈&nbsp;${t.minutes}&nbsp;min</p>
          <p class="muted small">${r.why}</p>
          <a class="btn" href="${next}">${toPractice ? 'Practicar' : S.lessons[t.id] ? 'Seguir donde te quedaste' : 'Empezar'}</a></div>`);
      });
      if (!missions.length) pon('tema', `<div class="card mission"><h3>¡Completaste todos los temas!</h3><p class="muted small">Haz un simulacro completo para comprobarlo con tiempo real.</p><a class="btn" href="#/simulacros">Ver los simulacros</a></div>`);
      // Orden del día: un repaso, un refuerzo, el tema nuevo y después lo demás. Con muchos repasos hechos hoy, el tema nuevo pasa adelante.
      const ORDEN = ['diag', 'repaso', 'refuerzo', 'tema', 'idea', 'unidad', 'mezcla', 'tarjetas', 'tema2', 'sim', 'otro'];
      const repHoy = todayAtt.filter(a => a.mode === 'review' || a.mode === 'escalera').length;
      const rk = c => (c.k === 'tema' && repHoy >= 20 ? 0.5 : ORDEN.indexOf(c.k));
      const [primera, ...resto] = cards.map((c, i) => [c, i]).sort((a, b) => rk(a[0]) - rk(b[0]) || a[1] - b[1]).map(x => x[0].h);
      html += `<h2>Ahora te toca</h2><div class="ahora">${primera.replace(/class="btn\s*"/, 'class="btn primary"')}</div>`;
      if (resto.length) html += `<details class="despues"><summary>Después, si te queda tiempo (${resto.length})</summary><div class="grid g2">${resto.join('')}</div></details>`;
    }
    html += `<h2>Cómo vas</h2><div class="card flush">` + SUBJECTS.map(s => {
      if (!isUnlocked(s.id)) return `<a class="srow locked" href="#/materia/${s.id}">${icon('lock')}<b>${s.name}</b><span class="num">Bloqueada · primero haz su diagnóstico</span>
        <div class="bar" aria-hidden="true"><i style="width:0"></i></div></a>`;
      const v = avance(s.id);
      return `<a class="srow" href="#/materia/${s.id}">${sw(s)}<b>${s.name}</b><span class="num">${v.ok} de ${v.n} subtemas listos</span>
        <div class="bar ${s.color}" aria-hidden="true"><i style="width:${v.pct}%"></i></div></a>`;
    }).join('') + `</div>`;
    if (missions.length) html += `<p class="small muted" style="margin-top:24px">Rumbo ordena tu día así: primero los repasos que vencen hoy, después el siguiente tema de tu ruta. Matemática va adelante porque en la EPN solo rinde las otras materias quien la aprueba.</p>`;
    setView(html);
    app().querySelectorAll('[data-diag]').forEach(b => b.onclick = () => startDiagnostic(b.dataset.diag));
    XALL().forEach(x => { if (x.hoyBind) x.hoyBind(); });
  };

  routes.materias = function () {
    const card = s => {
      if (!isUnlocked(s.id)) {
        const going = diagGoing(s.id);
        // Tarjeta gris con candado. El aviso sale al pasar el mouse (data-tip) y también está escrito,
        // porque en el celular no se puede "pasar el mouse".
        return `<a class="card link locked" href="#/materia/${s.id}" data-tip="${lockTip(s)}">
          <span class="lockmark">${icon('lock')}</span>
          <h3>${sw(s)}${s.name}</h3><p class="meta">${s.tags.join(' · ')}</p><p class="small muted">${s.desc}</p>
          <p class="small muted lockstate"><b>Bloqueada.</b> ${going ? 'Tienes el diagnóstico a medias: termínalo para abrirla.' : `Se desbloquea con su diagnóstico de ${diagSize(s.id)} preguntas.`}</p></a>`;
      }
      const v = avance(s.id);
      return `<a class="card link" href="#/materia/${s.id}"><h3>${sw(s)}${s.name}</h3><p class="meta">${s.tags.join(' · ')}</p><p class="small muted">${s.desc}</p>
          <div class="bar ${s.color}" aria-hidden="true"><i style="width:${v.pct}%"></i></div><p class="small muted">${v.ok} de ${v.n} subtemas listos</p></a>`;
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
    const s = SUBJ[sid], going = diagGoing(sid);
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
    if (XS(sid) && XS(sid).materia) return XS(sid).materia(sid);
    const PL = { rapida: ' · ruta rápida: puedes ir directo a practicar', base: ' · el diagnóstico sugiere empezar por las bases' };
    const route = courseRoute(sid), nextId = route.length ? route[0].tid : null, inRoute = new Set(route.map(r => r.tid));
    const row = (t, num) => {
      const m = mastery(t.id), wp = weakPrereqs(t.id), pl = placement(t.id) === 'base' ? (pendingBase(t.id) ? 'base' : null) : placement(t.id);
      let extra = '';
      if (m.passed) extra = '';
      else if (t.base && hasEtapas(sid)) extra = inRoute.has(t.id) ? ' · en tu ruta: te ayuda a nivelarte' : topicDone(t.id) ? '' : ' · opcional: según tu diagnóstico no lo necesitas';
      else if (pl) extra = PL[pl] || '';
      else if (wp.length) extra = ' · conviene reforzar prerrequisitos';
      return `<div class="topic${t.id === nextId ? ' next' : ''}" tabindex="0" role="link" data-t="${t.id}"><span class="num">${num}</span>
          <div class="t"><b>${esc(t.title)}</b><div class="status ${m.level >= 4 || m.passed ? 'dom' : ''}">${t.id === nextId ? '<b>Siguiente en tu ruta</b> · ' : ''}${m.status}${m.provisional ? ' · dominio provisional (mucha ayuda)' : ''}${m.stale ? ' · hace tiempo que no lo practicas' : ''}${extra}</div></div>
          ${t.base ? '' : t.tags.map(x => `<span class="tag">${x}</span>`).join(' ')} ${dots(m.level)}</div>`;
    };
    const main = s.topics.filter(t => !t.base), bases = s.topics.filter(t => t.base);
    const diagBtn = `<button class="btn" data-diag="${s.id}">${S.exams.some(e => e.kind === 'diag' && e.subj === s.id && e.finished) ? 'Repetir el diagnóstico' : 'Hacer el diagnóstico'}</button>`;
    let body;
    if (hasEtapas(sid)) {
      // Curso por etapas: tu ruta arriba y el temario completo abajo, etapa por etapa.
      const nT = nextId ? TOPIC[nextId] : null, nb = route.filter(r => r.kind === 'base').length;
      const hero = nT ? `<div class="card hero"><h3>Tu ruta: ${route.length} tema${route.length === 1 ? '' : 's'} por delante${nb ? ` (${nb} de base)` : ''}</h3>
          <p class="muted">Rumbo ordenó el curso según tu diagnóstico${nb ? ': primero las bases que te faltan, justo antes del tema que las usa' : ''}. Si un tema te parece fácil, apruébalo con su prueba y lo saltas.</p>
          <p style="margin:12px 0 4px"><b>Siguiente: ${esc(nT.title)}</b></p>
          <div class="row"><a class="btn light" href="#/tema/${nT.id}">Ir al tema</a><a class="btn ghost" href="#/prueba/${nT.id}">Saltarlo con una prueba</a></div>
          <ol class="route small">${route.slice(1, 6).map(r => `<li><a href="#/tema/${r.tid}">${esc(TOPIC[r.tid].title)}</a>${r.kind === 'base' ? ' · base' : r.kind === 'rapida' ? ' · ruta rápida' : ''}</li>`).join('')}${route.length > 6 ? `<li class="more">y ${route.length - 6} más</li>` : ''}</ol></div>`
        : `<div class="card hero"><h3>¡Completaste tu ruta de ${s.name}!</h3><p class="muted">Todos los temas están dominados o aprobados con prueba. Haz simulacros para comprobarlo con tiempo real.</p></div>`;
      body = hero + s.etapas.map((e, k) => {
        const ts = e.topics.map(id => TOPIC[id]).filter(Boolean), ok = ts.filter(t => topicDone(t.id)).length;
        return `<h2>${esc(e.name)} <span class="small muted">· ${ok} de ${ts.length} listos</span></h2><p class="small muted" style="margin-top:-4px">${esc(e.desc || '')}</p>
          <div class="card flush">${ts.map((t, i) => row(t, (k + 1) + '.' + (i + 1))).join('')}</div>`;
      }).join('');
    } else {
      body = `<div class="card flush">${main.map((t, i) => row(t, i + 1)).join('')}</div>
      ${bases.length ? `<h2>Bases (nivelación)</h2><p class="small muted" style="margin-top:-4px">Repaso de lo de colegio que más usan los temas de arriba. No cuentan para tu nivel de ${s.name}; Rumbo te los recomienda cuando el diagnóstico muestra que te van a ayudar.</p>
      <div class="card flush">${bases.map((t, i) => row(t, 'B' + (i + 1))).join('')}</div>` : ''}`;
    }
    setView(`${backLink('#/materias', 'Materias')}<h1>${sw(s)}${s.name}</h1><p class="sub">${s.desc}</p>
      <div class="row" style="margin-bottom:16px"><button class="btn" id="mini">Mini simulacro de ${s.name}</button>${diagBtn}</div>
      ${body}
      <p class="small muted" style="margin-top:16px">Nivel 0–5: se calcula con tus últimos 10 intentos sin ayuda. 2 = resuelves ejercicios rutinarios; 3 = variedad sin ayuda (70%+); 4 = dominado (85%+ en al menos 5 intentos); 5 = consistente incluso en los difíciles. Con la prueba para saltar un tema (7 de 8) llegas directo al nivel 4.</p>`);
    app().querySelectorAll('[data-t]').forEach(el => { el.onclick = () => go('#/tema/' + el.dataset.t); el.onkeydown = e => { if (e.key === 'Enter') go('#/tema/' + el.dataset.t); }; });
    $('#mini').onclick = () => startMini(sid);
    app().querySelectorAll('[data-diag]').forEach(b => b.onclick = () => startDiagnostic(b.dataset.diag));
  };

  routes.tema = function (tid) {
    const t = TOPIC[tid]; if (!t) return go('#/materias');
    if (!isUnlocked(t.subj)) return lockedSubject(t.subj, tid);
    if (XS(t.subj) && XS(t.subj).tema) return XS(t.subj).tema(tid);
    const s = SUBJ[t.subj], m = mastery(tid), wp = weakPrereqs(tid), pl = placement(tid), pb = pendingBase(tid);
    const M = MATH_SUBJ.has(t.subj), mt = x => (M ? mx(x) : esc(x)), mh = x => (M ? mxHTML(x) : x);
    // Avisos según el diagnóstico: ruta rápida, empezar por una base o tema de base.
    let note = '';
    const pass = S.passed[tid];
    if (m.passed) note = `<div class="notice info">Aprobaste la prueba de este tema el ${fmtDate(pass.ts)} (${pass.score}). Ya no está en tu ruta; puedes practicarlo cuando quieras para no olvidarlo.</div>`;
    else if (t.base) note = `<div class="notice info">Este es un tema de base: repasa lo de ${tid === 'mb0' ? 'escuela' : 'colegio'} que usan los demás temas. No cuenta para tu nivel de ${s.name}. Cuando llegues a nivel 3 (o apruebes su prueba), sigues con el tema que te tocaba.</div>`;
    else if (pb) note = `<div class="notice">En el diagnóstico te costó este tema. Te conviene empezar por <a href="#/tema/${pb}">${esc(TOPIC[pb].title)}</a> y después volver aquí.</div>`;
    else if (pl === 'rapida') note = `<div class="notice info">En el diagnóstico acertaste este tema, incluso la pregunta difícil. Puedes ir directo a practicar o aprobar su prueba para saltarlo; la lección queda aquí por si la necesitas.</div>`;
    else if (wp.length) note = `<div class="notice">Este tema usa ${wp.map(p => `<a href="#/tema/${p}">${esc(TOPIC[p].title)}</a>`).join(', ')}, donde todavía tienes nivel bajo. Puedes seguir, pero te conviene reforzarlo.</div>`;
    const canTest = t.qids.length >= TEST_N;
    const skip = canTest && !m.passed ? `<div class="card skipcard"><div><h3>¿Ya sabes este tema?</h3><p class="small muted">Haz la prueba para saltarlo: ${TEST_N} ejercicios nuevos, sin pistas. Necesitas ${TEST_PASS} de ${TEST_N} correctas, incluidas al menos 2 de las difíciles. Si la apruebas, el tema queda como dominado y tu ruta sigue con el siguiente.</p></div>
        <a class="btn" href="#/prueba/${tid}">Hacer la prueba para saltarlo</a></div>` : '';
    setView(`${backLink('#/materia/' + s.id, s.name)}
      <h1>${esc(t.title)}</h1><p class="meta" style="margin-bottom:24px">${sw(s)}${s.name} · ${t.base ? 'Tema de base' : t.tags.join(', ')} · ≈&nbsp;${t.minutes}&nbsp;min · ${m.status} · nivel ${m.level}/5</p>
      ${note}${skip}
      <div class="grid lgrid" style="grid-template-columns:minmax(0,1fr)">
        <div class="card lesson"><h3>Al terminar podrás</h3><ul>${t.objetivo.map(o => `<li>${mt(o)}</li>`).join('')}</ul></div>
        <div class="card lesson"><h3>Explicación</h3>${mh(t.teoria)}</div>
        <div class="card lesson"><h3>Ejemplo resuelto</h3><div class="box">${mh(t.ejemplo)}</div></div>
        <div class="card lesson"><h3>Errores frecuentes</h3><ul>${t.errores.map(o => `<li>${mt(o)}</li>`).join('')}</ul></div>
      </div>
      <div class="row" style="margin-top:24px"><button class="btn primary" id="prac">Practicar ${Math.min(5, t.qids.length)} ejercicios</button><span class="muted small">Con corrección inmediata y pistas. Los ejercicios cambian en cada ronda.</span></div>`);
    $('#prac').onclick = () => { S.lessons[tid] = S.lessons[tid] || Date.now(); save(); go('#/practica/' + tid); };
  };

  // ---------- Prueba para saltar un tema ----------
  // Como el "unit test" de Khan Academy o un examen de suficiencia: si ya sabes el tema, lo demuestras y lo saltas.
  // 8 ejercicios (2 fáciles, 3 medios, 3 difíciles), primero los que cambian sus números y los que no
  // salieron en tu prueba anterior. Sin pistas y sin corrección hasta el final. Apruebas con 7 de 8 (≈ 88 %,
  // por encima del 85 % que Rumbo pide para "dominado") y al menos 2 de las difíciles.
  const TEST_N = 8, TEST_PASS = 7, TEST_HARD = 2;
  let TEST = null;
  function pickTest(tid) {
    const t = TOPIC[tid], hist = S.tests[tid] || [], last = new Set(hist.length ? hist[hist.length - 1].qids : []);
    const out = [];
    [1, 1, 2, 2, 2, 3, 3, 3].forEach(d => {
      const order = d === 1 ? [1, 2, 3] : d === 2 ? [2, 1, 3] : [3, 2, 1];
      for (const dd of order) {
        const pool = shuffle(t.qids.filter(id => Q[id].d === dd && !out.includes(id)));
        if (!pool.length) continue;
        const rank = id => (Q[id].gen ? 0 : last.has(id) ? 2 : 1);
        pool.sort((a, b) => rank(a) - rank(b));
        out.push(pool[0]); return;
      }
    });
    return out;
  }
  routes.prueba = function (tid) {
    const t = TOPIC[tid]; if (!t) return go('#/materias');
    if (!isUnlocked(t.subj)) return lockedSubject(t.subj, tid);
    if (XS(t.subj) && XS(t.subj).prueba) return XS(t.subj).prueba(tid);
    const s = SUBJ[t.subj];
    if (t.qids.length < TEST_N) return go('#/tema/' + tid);
    if (!TEST || TEST.tid !== tid) TEST = null;
    let sel = null, finished = false;
    function intro() {
      const hist = S.tests[tid] || [], lastT = hist[hist.length - 1];
      setView(`${backLink('#/tema/' + tid, t.title)}<h1>Prueba para saltar el tema</h1><p class="sub">${esc(t.title)}</p>
        <div class="card"><h3>Cómo funciona</h3><ul>
          <li>${TEST_N} ejercicios: 2 fáciles, 3 medios y 3 difíciles. Casi todos cambian sus números cada vez.</li>
          <li>Sin pistas y sin ver si acertaste hasta el final, como en un examen.</li>
          <li><b>Para aprobar necesitas ${TEST_PASS} de ${TEST_N} correctas</b> y al menos ${TEST_HARD} de las difíciles.</li>
          <li>Si apruebas, el tema queda dominado y tu ruta sigue con el siguiente. Si no, no pasa nada: sabrás qué repasar y puedes volver a intentarlo con ejercicios nuevos.</li></ul>
          ${lastT ? `<p class="small muted">Tu último intento: ${lastT.ok} de ${lastT.n} (${lastT.pass ? 'aprobado' : 'no aprobado'}), ${fmtDateTime(lastT.ts)}.</p>` : ''}
          <div class="row"><button class="btn primary" id="go">Empezar la prueba</button><a class="btn" href="#/tema/${tid}">Mejor veo la lección</a></div></div>`);
      $('#go').onclick = () => {
        const qids = pickTest(tid);
        TEST = { tid, qids, seeds: qids.map(seedFor), answers: [], i: 0, started: Date.now() };
        TEST.orders = qids.map((id, k) => orderFor(inst(id, TEST.seeds[k])));
        draw();
      };
    }
    function draw() {
      if (TEST.i >= TEST.qids.length) return finish();
      const k = TEST.i, q = inst(TEST.qids[k], TEST.seeds[k]), order = TEST.orders[k];
      const opts = order.map((oi, i) => `<button class="opt ${sel === oi ? 'sel' : ''}" data-o="${oi}"${sel === oi ? ' aria-pressed="true"' : ''}><span class="l">${LETTERS[i]}</span><span>${mq(q, q.o[oi])}</span></button>`).join('');
      setView(`${backLink('#/tema/' + tid, 'Salir (no se guarda)')}
        <div class="row" style="gap:8px"><span class="tag ${s.color}">${s.name}</span><span class="muted small">Prueba para saltar · ${esc(t.title)} · ${k + 1} de ${TEST.qids.length}</span><span class="spacer"></span>${dots(q.d, 3, 'Dificultad')}</div>
        <div class="bar" style="margin:12px 0 24px" role="progressbar" aria-label="Avance de la prueba" aria-valuemin="0" aria-valuemax="${TEST.qids.length}" aria-valuenow="${k}"><i style="width:${k / TEST.qids.length * 100}%"></i></div>
        <div class="card">${qhead(q)}<div class="opts">${opts}</div>
          <div class="row" style="margin-top:16px"><button class="btn primary" id="resp" ${sel == null ? 'disabled' : ''}>Responder</button><button class="btn" id="idk">No lo sé</button></div></div>`);
      app().querySelectorAll('.opt').forEach(b => b.onclick = () => { sel = +b.dataset.o; draw(); });
      $('#resp').onclick = () => { if (sel != null) answer(sel); };
      $('#idk').onclick = () => answer(null);
    }
    function answer(a) { TEST.answers[TEST.i] = a; TEST.i++; sel = null; draw(); toQuestion(); }
    function finish() {
      finished = true;
      const T0 = TEST; TEST = null;
      const res = T0.qids.map((id, k) => { const q = inst(id, T0.seeds[k]); return { id, q, a: T0.answers[k], ok: T0.answers[k] != null && T0.answers[k] === q.c }; });
      const ok = res.filter(r => r.ok).length, hard = res.filter(r => r.q.d === 3), hardOk = hard.filter(r => r.ok).length;
      const pass = ok >= TEST_PASS && hardOk >= Math.min(TEST_HARD, hard.length);
      const before = mastery(tid).level;
      if (pass) S.passed[tid] = { ts: T0.started, score: ok + ' de ' + res.length };
      res.forEach((r, k) => record(r.id, r.ok, { mode: 'test', help: false, seed: T0.seeds[k] }));
      (S.tests[tid] = S.tests[tid] || []).push({ ts: Date.now(), ok, n: res.length, hardOk, pass, qids: T0.qids });
      save();
      const next = courseRoute(t.subj)[0];
      const review = res.map(r => {
        const st = r.ok ? ['ok', 'check', 'Correcta'] : r.a == null ? ['blank', 'minus', 'No lo sé'] : ['bad', 'x', 'Incorrecta'];
        return `<div class="topic static"><span class="mark ${st[0]}">${icon(st[1])}<span class="vh">${st[2]}</span></span>
          <div class="t"><div>${mq(r.q, r.q.q)}</div>${qfig(r.q)}<div class="small muted">${r.a != null && !r.ok ? 'Tu respuesta: ' + mq(r.q, r.q.o[r.a]) + ' · ' : ''}Correcta: <b>${mq(r.q, r.q.o[r.q.c])}</b></div>${r.ok ? '' : `<div class="small">${msol(r.q)}</div>`}</div></div>`;
      }).join('');
      setView(`${backLink('#/materia/' + s.id, s.name)}<h1>${pass ? '¡Aprobaste la prueba!' : 'Todavía no lo saltas'}</h1><p class="sub">${esc(t.title)} · ${ok} de ${res.length} correctas${hard.length ? ` · ${hardOk} de ${hard.length} difíciles` : ''}</p>
        <div class="card ${pass ? 'unlocked' : ''}">${pass
          ? `<div><h3>Saltaste este tema</h3><p class="small muted">Quedó como dominado (nivel ${mastery(tid).level} de 5${before !== mastery(tid).level ? ', antes ' + before : ''}). Volverá en repasos si fallas algo, para que no se olvide.</p></div>
            ${next ? `<a class="btn primary" href="#/tema/${next.tid}">Seguir con ${esc(TOPIC[next.tid].title)}</a>` : `<a class="btn primary" href="#/materia/${s.id}">Ver mi ruta</a>`}`
          : `<div><h3>Necesitabas ${TEST_PASS} de ${TEST_N}${hard.length ? ` y al menos ${Math.min(TEST_HARD, hard.length)} difíciles` : ''}</h3><p class="small muted">Revisa abajo qué fallaste: la lección y una ronda de práctica te van a ayudar. Los ejercicios fallados ya están en tu registro de errores. Puedes repetir la prueba cuando quieras: los ejercicios serán otros.</p></div>
            <div class="row"><a class="btn primary" href="#/tema/${tid}">Ver la lección</a><a class="btn" href="#/practica/${tid}">Practicar</a></div>`}</div>
        <h2>Revisión</h2><div class="card flush">${review}</div>`);
      enterView();
    }
    function key(e) {
      if (finished || !TEST || e.target.tagName === 'INPUT') return;
      const k = e.key.toUpperCase(), order = TEST.orders[TEST.i];
      if (!order) return;
      if (LETTERS.slice(0, order.length).includes(k)) { sel = order[LETTERS.indexOf(k)]; draw(); }
      else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A' && sel != null) answer(sel);
    }
    document.addEventListener('keydown', key);
    cleanup = () => { document.removeEventListener('keydown', key); };
    if (TEST) draw(); else intro();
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
      return `<button class="opt ${cls}" data-o="${oi}" ${state.checked ? 'disabled' : ''}${cls === 'sel' ? ' aria-pressed="true"' : ''}><span class="l">${LETTERS[i]}</span><span>${mq(q, q.o[oi])}</span>${res}</button>`;
    }).join('');
    return `${qhead(q)}<div class="opts">${opts}</div>`;
  }
  // Texto de lectura (comprensión lectora): se muestra encima de la pregunta.
  function lecturaBox(q) {
    const sj = q && SUBJ[q.subj];
    if (sj && typeof sj.lecturaBox === 'function') return sj.lecturaBox(q) || '';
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
    function setup() { st = { sel: null, checked: false, help: false, showHint: false, cat: '' }; cur = inst(qids[i], seedFor(qids[i])); order = orderFor(cur); t0 = Date.now(); }
    setup();
    function draw() {
      const q = cur, s = SUBJ[q.subj];
      let fb = '';
      if (st.checked) {
        const ok = st.sel === q.c;
        fb = `<div class="feedback ${ok ? 'ok' : 'bad'}" tabindex="-1"><b>${ok ? '¡Correcto!' : st.sel === -1 ? 'Está bien no saber: así aprendes.' : 'No es correcta.'}</b> ${msol(q, st.sel, order)}
          ${!ok ? `<div style="margin-top:12px" class="small"><b>¿Qué pasó?</b> (opcional, ayuda a tu registro de errores)</div><div class="chips">${['desconocimiento', 'conceptual', 'calculo', 'lectura', 'azar'].map(c => `<button class="chip ${st.cat === c ? 'on' : ''}" data-cat="${c}">${ERROR_CATS[c]}</button>`).join('')}</div>` : ''}</div>`;
      }
      setView(`${backLink(opts.back, 'Salir')}
        <div class="row" style="gap:8px"><span class="tag ${s.color}">${s.name}</span><span class="muted small">${esc(opts.title)} · ${i + 1} de ${qids.length}</span>
        ${opts.mode === 'review' ? '<span class="tag">Problema equivalente a uno que fallaste</span>' : ''}${q.src ? `<span class="tag">${esc(q.src)}</span>` : ''}${genTag(q)}<span class="spacer"></span>${dots(q.d, 3, 'Dificultad')}</div>
        <div class="bar" style="margin:12px 0 24px" role="progressbar" aria-label="Avance de la ronda" aria-valuemin="0" aria-valuemax="${qids.length}" aria-valuenow="${i}"><i style="width:${(i / qids.length) * 100}%"></i></div>
        <div class="card${st.anim ? ' just' : ''}">${questionCard(q, order, st)}
          ${st.showHint && !st.checked ? `<div class="notice info"><b>Pista:</b> ${mq(q, q.h)}</div>` : ''}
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
      toQuestion();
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

  routes.practica = function (tid, mode) {
    const t = TOPIC[tid]; if (!t) return go('#/materias');
    if (!isUnlocked(t.subj)) return lockedSubject(t.subj, tid);
    if (XS(t.subj) && XS(t.subj).practica) return XS(t.subj).practica(tid, mode);
    const before = mastery(tid).level;
    // Para que no se repitan: primero ejercicios que nunca viste y los que cambian sus números;
    // después los que fallaste; al final los que ya acertaste sin ayuda.
    const mine = S.attempts.filter(a => a.topic === tid);
    const solved = new Set(mine.filter(a => a.ok && !a.help).map(a => a.qid)), seen = new Set(mine.map(a => a.qid));
    const recent = new Set(mine.slice(-8).map(a => a.qid));
    const rank = id => (Q[id].gen ? (recent.has(id) ? 1 : 0) : !seen.has(id) ? 0 : solved.has(id) ? 3 : 2);
    const pool = shuffle(t.qids).sort((a, b) => rank(a) - rank(b));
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
    const upcoming = Object.values(S.errors).filter(e => e.status !== 'resuelto' && e.due > Date.now() && !repasoPropio(e.subj) && !sinEstudiar(e)).sort((a, b) => a.due - b.due);
    // El mismo número que el globo del menú, y el botón lleva al primero de la lista de Hoy.
    const total = due.length + XALL().reduce((a, x) => a + (x.dueCount ? x.dueCount() : 0), 0);
    const tarjetas = total ? XALL().flatMap(x => (x.hoyCards ? x.hoyCards(false) : [])) : [];
    const dir = due.length ? '#/repaso' : ['repaso', 'refuerzo', 'tarjetas'].map(k => tarjetas.find(c => c.includes(`data-k="${k}"`))).filter(Boolean).map(c => (/<a class="btn[^>]*href="([^"]+)"/.exec(c) || [])[1])[0];
    const estudio = SUBJECTS.some(s => isUnlocked(s.id) && avance(s.id).ok > 0);
    setView(`<h1>Repasos</h1><p class="sub">Lo que aprendes vuelve cada vez más espaciado: mañana, a los 3 días, a la semana… Así no se te olvida.</p>
      <div class="card hero"><h3>${total ? `Hoy tienes ${total} repaso${total > 1 ? 's' : ''}` : estudio ? 'Estás al día' : 'Todavía no tienes repasos'}</h3>
      <p class="muted">${total ? 'Las preguntas son nuevas, no las mismas que ya viste. Empieza por el primero; los demás están abajo.' : estudio ? (upcoming.length ? 'El próximo es ' + relDay(upcoming[0].due) + '.' : 'Abajo ves cuándo vuelve cada tema.') : 'Aparecen solos cuando termines tu primer subtema.'}</p>
      ${dir ? `<a class="btn light" href="${dir}">Empezar</a>` : total ? '' : '<a class="btn light" href="#/hoy">Ver lo que me toca ahora</a>'}</div>
      ${XALL().map(x => (x.repasosExtra ? x.repasosExtra() : '')).join('')}
      ${upcoming.length ? `<h2>Próximos</h2><div class="card"><div class="tw"><table><tr><th>Tema</th><th>Cuándo</th><th>Paso</th></tr>${upcoming.slice(0, 15).map(e => `<tr><td>${esc(TOPIC[e.topic].title)}</td><td>${relDay(e.due)}</td><td>${e.box + 1} de ${REVIEW_DAYS.length}</td></tr>`).join('')}</table></div></div>` : ''}`);
    XALL().forEach(x => { if (x.repasosBind) x.repasosBind(); });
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
          <div style="margin-top:4px">${mq(q, q.q)}</div>
          <div class="small muted">Respuesta correcta: <b>${mq(q, q.o[q.c])}</b> · ${e.cat ? ERROR_CATS[e.cat] : 'sin clasificar'} · fallada ${e.count} ${e.count > 1 ? 'veces' : 'vez'} · ${e.status}${e.due && !repasoPropio(e.subj) ? ' · repaso ' + relDay(e.due) : ''}</div></div>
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
    qids.forEach(id => { seeds[id] = seedFor(id); order[id] = orderFor(inst(id, seeds[id])); });
    return { subj: sid, qids, seeds, order, answers: {}, marked: {}, minutes, weight, requested: count, startedAt: null, endsAt: null, submitted: false };
  }
  function startExam(ex) {
    if (examGoing() && !confirm('Tienes otro examen sin terminar. ¿Descartarlo y empezar este?')) return go('#/examen');
    S.active = Object.assign({ id: 'ex' + Date.now(), started: Date.now(), cur: 0, idx: 0 }, ex);
    save(); go('#/examen');
  }
  // ---------- Diagnóstico que se adapta a tu nivel ----------
  // Por cada tema: primero una pregunta de dificultad media. Si la aciertas, sigue una difícil;
  // si no, una fácil. Con esas dos respuestas se ubica el tema (ver placement más arriba).
  // Se guarda en S.diag mientras está a medias, así que puedes seguir otro día.
  //
  // En Matemática el diagnóstico va además POR ETAPAS, con las ideas de los exámenes de ubicación
  // más usados por colegios y universidades:
  //  - ACCUPLACER (College Board): empieza en dificultad media, sube si aciertas y baja si fallas,
  //    y según el resultado pasa a la prueba del nivel siguiente o se queda en aritmética.
  //  - ALEKS PPL (McGraw Hill, teoría de espacios de conocimiento): botón "No lo sé", ejercicios que
  //    cambian sus números cada vez, y si fallas un tema baja a revisar lo que ese tema necesita.
  //  - Khan Academy (desafíos de dominio): 2 preguntas por habilidad para ubicarla.
  // Flujo: etapa 2 → si un tema sale mal, revisa sus bases (y las bases de esas bases) →
  // si la etapa salió bien (promedio ≥ 50%), sube a la etapa siguiente; si no, termina ahí.
  const diagTopics = sid => SUBJ[sid].topics.filter(t => !t.base && t.qids.length);
  const PSCORE = { rapida: 1, normal: 0.5, base: 0 };
  function diagPick(tid, d, used) {
    const t = TOPIC[tid], order = d === 2 ? [2, 1, 3] : d === 3 ? [3, 2, 1] : [1, 2, 3];
    // Primero ejercicios con datos que cambian o que nunca viste: así el diagnóstico mide lo que sabes,
    // no lo que recuerdas de la vez anterior.
    const seen = new Set(S.attempts.filter(a => a.topic === tid).map(a => a.qid));
    for (const dd of order) {
      const pool = t.qids.filter(id => Q[id].d === dd && !used.includes(id));
      const fresh = pool.filter(id => Q[id].gen || !seen.has(id));
      const from = fresh.length ? fresh : pool;
      if (from.length) return from[Math.floor(Math.random() * from.length)];
    }
    return null;
  }
  function startDiagnostic(sid) {
    if (XS(sid) && XS(sid).startDiag) return XS(sid).startDiag(sid);
    if (diagGoing() && S.diag.subj !== sid && !confirm(`Tienes el diagnóstico de ${SUBJ[S.diag.subj].name} a medias. ¿Descartarlo y empezar el de ${SUBJ[sid].name}?`)) return go('#/diagnostico');
    if (!S.diag || S.diag.subj !== sid) {
      if (hasEtapas(sid)) {
        const st = SUBJ[sid].diagStart || 0;
        S.diag = { id: 'dg' + Date.now(), subj: sid, mode: 'etapas', plan: SUBJ[sid].etapas[st].topics.filter(x => TOPIC[x] && TOPIC[x].qids.length), ti: 0, stage: st, stages: [st], items: [], started: Date.now(), intro: true };
      } else S.diag = { id: 'dg' + Date.now(), subj: sid, topics: diagTopics(sid).map(t => t.id), ti: 0, items: [], started: Date.now(), intro: true };
    }
    save(); go('#/diagnostico');
  }
  function diagAsk(dg, tid) {
    const its = dg.items.filter(x => x.t === tid);
    const d = its.length === 0 ? 2 : its.length === 1 ? (its[0].ok ? 3 : 1) : null;
    const qid = d == null ? null : diagPick(tid, d, dg.items.map(x => x.q));
    if (!qid) return null;
    const seed = seedFor(qid), it = { t: tid, q: qid, d: Q[qid].d, seed, order: orderFor(inst(qid, seed)), a: null, ok: false, done: false };
    dg.items.push(it); save(); return it;
  }
  // Devuelve la pregunta que toca (la crea si hace falta) o null si el diagnóstico terminó.
  function diagNext(dg) {
    const last = dg.items[dg.items.length - 1];
    if (last && !last.done) return last;
    const list = dg.mode === 'etapas' ? dg.plan : dg.topics;
    for (;;) {
      while (dg.ti < list.length) {
        const it = diagAsk(dg, list[dg.ti]);
        if (it) return it;
        dg.ti++;
      }
      if (dg.mode !== 'etapas' || !diagExpand(dg)) return null;
    }
  }
  function placeFrom(its) {
    if (its.length < 2) return its[0] && its[0].ok ? 'normal' : 'base';
    if (its[0].ok) return its[1].ok ? 'rapida' : 'normal';
    return its[1].ok ? 'normal' : 'base';
  }
  const diagPlace = (dg, tid) => { const its = dg.items.filter(x => x.t === tid && x.done); return its.length ? placeFrom(its) : null; };
  function stageScore(dg, e) {
    const v = e.topics.map(tid => diagPlace(dg, tid)).filter(Boolean).map(p => PSCORE[p]);
    return v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0;
  }
  // Se llama cuando se acaban los temas del plan: decide si bajar a las bases o subir de etapa.
  function diagExpand(dg) {
    const s = SUBJ[dg.subj], E = s.etapas, inPlan = new Set(dg.plan), add = [];
    const want = tid => { if (TOPIC[tid] && TOPIC[tid].qids.length && !inPlan.has(tid) && !add.includes(tid)) add.push(tid); };
    // 1) Bajar: por cada tema que salió mal, sus bases; por cada base que salió mal, la base anterior.
    dg.plan.forEach(tid => { if (diagPlace(dg, tid) === 'base') { const t = TOPIC[tid]; (t.base ? t.prereq : t.bases || []).forEach(want); } });
    // Si la primera etapa salió muy baja, se revisan todas las bases: el curso empieza desde donde estés.
    if (!dg.lowAll && dg.stages.length === 1 && stageScore(dg, E[dg.stages[0]]) < 0.35) { dg.lowAll = true; E.filter(e => e.base).forEach(e => e.topics.forEach(want)); }
    if (add.length) { const ord = s.topics.map(t => t.id); add.sort((a, b) => ord.indexOf(a) - ord.indexOf(b)); dg.plan.push(...add); save(); return true; }
    // 2) Subir: la etapa siguiente, solo si esta salió bien.
    const next = dg.stage + 1;
    if (next < E.length && !E[next].base && stageScore(dg, E[dg.stage]) >= 0.5) {
      dg.stage = next; dg.stages.push(next);
      E[next].topics.forEach(want); dg.plan.push(...add); save(); return true;
    }
    return false;
  }
  function finishDiag(dg) {
    const sid = dg.subj, qids = dg.items.map(x => x.q), answers = {}, seeds = {}, order = {};
    dg.items.forEach(x => { seeds[x.q] = x.seed; order[x.q] = x.order; if (x.a != null) answers[x.q] = x.a; });
    // Las preguntas con "No lo sé" no cuentan como intento (no hay evidencia), pero sí ubican el tema.
    dg.items.forEach(x => { if (x.a != null) record(x.q, x.ok, { mode: 'diag', help: false, seed: x.seed }); });
    const place = {}, list = dg.mode === 'etapas' ? dg.plan : dg.topics;
    // Un diagnóstico nuevo reemplaza la ubicación anterior de toda la materia.
    if (dg.mode === 'etapas') SUBJ[sid].topics.forEach(t => { delete S.placement[t.id]; });
    list.forEach(tid => {
      const its = dg.items.filter(x => x.t === tid);
      if (its.length) { place[tid] = placeFrom(its); S.placement[tid] = { p: place[tid], ts: Date.now() }; }
    });
    const raw = dg.items.filter(x => x.ok).length, cnt = k => Object.values(place).filter(v => v === k).length;
    const ex = {
      id: dg.id, kind: 'diag', adaptive: true, subj: sid, name: 'Diagnóstico de ' + SUBJ[sid].name, started: dg.started, finished: Date.now(), placement: place,
      sections: [{ subj: sid, qids, seeds, order, answers, marked: {}, minutes: null, weight: null, requested: qids.length, startedAt: dg.started, submittedAt: Date.now(), submitted: true, raw }]
    };
    if (dg.mode === 'etapas') {
      ex.etapas = true; ex.stages = dg.stages.slice();
      ex.notEval = SUBJ[sid].topics.filter(t => !t.base && !place[t.id]).map(t => t.id);
      ex.summary = `${raw}/${qids.length} · hasta la etapa ${Math.max(...dg.stages) + 1} · ${Object.keys(place).filter(t => TOPIC[t].base && place[t] !== 'rapida').length} bases en tu ruta`;
    } else ex.summary = `${raw}/${qids.length} · ${cnt('rapida')} en ruta rápida · ${cnt('base')} desde las bases`;
    S.exams.push(ex); S.diag = null; save();
    go('#/resultado/' + ex.id);
  }

  routes.diagnostico = function () {
    const dg = S.diag;
    if (!dg) return go('#/simulacros');
    const s = SUBJ[dg.subj];
    if (!s) { S.diag = null; save(); return go('#/hoy'); }
    if (dg.mode === 'fis' && XS(dg.subj) && XS(dg.subj).diagnostico) return XS(dg.subj).diagnostico();
    let sel = null, cur = null, finished = false;
    const hasBases = s.topics.some(t => t.base), E = dg.mode === 'etapas';
    function intro() {
      const how = E ? `<li>Empieza en la <b>${esc(s.etapas[s.diagStart || 0].name)}</b>, con preguntas de dificultad media.</li>
          <li><b>Se adapta a ti:</b> si aciertas, la siguiente es más difícil; si fallas, es más fácil.</li>
          <li>Si una etapa te sale bien, <b>sube a la siguiente</b>. Si un tema te cuesta, <b>baja a revisar las bases</b> que ese tema necesita, hasta encontrar dónde empezar, aunque sea desde lo más básico.</li>
          <li>Los ejercicios cambian sus números cada vez: si lo repites, no son los mismos.</li>
          <li>Si no sabes, toca <b>No lo sé</b> en vez de adivinar: así tu ruta es más real.</li>
          <li>Son de ${diagSize(s.id)} preguntas, según cómo te vaya. Puedes salir y seguir otro día.</li>`
        : `<li>Por cada tema verás 2 preguntas: ${dg.topics.length * 2} en total.</li>
          <li><b>Se adapta a ti:</b> si aciertas, la siguiente es más difícil; si fallas, es más fácil.</li>
          <li>Si no sabes, toca <b>No lo sé</b> en vez de adivinar: así la ubicación es más real.</li>
          <li>Puedes salir y seguir otro día; tus respuestas se guardan.</li>`;
      setView(`${backLink('#/hoy', 'Hoy')}<h1>Diagnóstico de ${s.name}</h1><p class="sub">Sin tiempo y sin ayuda. Sirve para saber desde dónde empezar; no es una nota.</p>
        ${isUnlocked(s.id) ? '' : `<div class="notice info lockline">${icon('lock')}<span>Al terminarlo se desbloquea ${s.name}: sus lecciones, la práctica y el mini simulacro.</span></div>`}
        <div class="card"><h3>Cómo funciona</h3><ul>${how}</ul>
          ${E ? `<p class="small muted">Está armado como los exámenes de ubicación que más usan colegios y universidades: ACCUPLACER (College Board) y ALEKS (McGraw Hill). Al final, Rumbo arma <b>tu ruta</b>: las bases que te faltan, los temas con lección normal, los de ruta rápida y los que verás más adelante.</p>`
            : `<p class="small muted">Al final, cada tema queda en <b>ruta rápida</b> (vas directo a practicar), <b>lección normal</b> o ${hasBases ? '<b>empezar por las bases</b> (repaso de lo de colegio que necesita ese tema)' : '<b>empezar con calma</b>'}. Tu plan de Hoy se ordena con eso.</p>`}
          <div class="row"><button class="btn primary" id="go">Empezar</button></div></div>`);
      $('#go').onclick = () => { dg.intro = false; dg.started = Date.now(); save(); draw(); };
    }
    function draw() {
      cur = diagNext(dg);
      if (!cur) { finished = true; return finishDiag(dg); }
      const q = inst(cur.q, cur.seed), t = TOPIC[cur.t], done = dg.items.filter(x => x.done).length;
      const list = E ? dg.plan : dg.topics, pos = list.indexOf(cur.t);
      // Total estimado: lo respondido más 2 preguntas por cada tema que falta en el plan actual.
      const left = list.slice(pos).reduce((a, tid) => a + Math.max(0, 2 - dg.items.filter(x => x.t === tid && x.done).length), 0);
      const total = E ? done + left : dg.topics.length * 2;
      const etapa = E ? s.etapas.find(e => e.topics.includes(cur.t)) : null;
      const where = E ? `${esc(etapa ? etapa.name : '')} · ${esc(t.title)}` : `Tema ${dg.ti + 1} de ${dg.topics.length}: ${esc(t.title)}`;
      const opts = cur.order.map((oi, i) => `<button class="opt ${sel === oi ? 'sel' : ''}" data-o="${oi}"${sel === oi ? ' aria-pressed="true"' : ''}><span class="l">${LETTERS[i]}</span><span>${mq(q, q.o[oi])}</span></button>`).join('');
      setView(`${backLink('#/hoy', 'Guardar y salir')}
        <div class="row" style="gap:8px"><span class="tag ${s.color}">${s.name}</span><span class="muted small">${where}</span><span class="spacer"></span>${dots(cur.d, 3, 'Dificultad')}</div>
        <div class="bar" style="margin:12px 0 24px" role="progressbar" aria-label="Avance del diagnóstico" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}"><i style="width:${done / total * 100}%"></i></div>
        <div class="card">${qhead(q)}<div class="opts">${opts}</div>
          <div class="row" style="margin-top:16px"><button class="btn primary" id="resp" ${sel == null ? 'disabled' : ''}>Responder</button><button class="btn" id="idk">No lo sé</button></div>
          <p class="small muted" style="margin:12px 0 0">Pregunta ${done + 1}${E ? '' : ' de ' + total}. Las respuestas correctas se ven al final, para que el diagnóstico no te distraiga.</p></div>`);
      app().querySelectorAll('.opt').forEach(b => b.onclick = () => { sel = +b.dataset.o; draw(); });
      $('#resp').onclick = () => { if (sel != null) answer(sel); };
      $('#idk').onclick = () => answer(null);
    }
    function answer(a) {
      const q = inst(cur.q, cur.seed);
      cur.a = a; cur.ok = a != null && a === q.c; cur.done = true; sel = null;
      save(); draw(); toQuestion();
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

  // Mini simulacro de 10 preguntas con el ritmo de la EPN: 3 min por pregunta en Matemática y 2 en las demás.
  const miniMin = sid => { const x = DEFAULT_EPN.sections.find(y => y.subj === sid); return x ? Math.round(10 * x.minutes / x.count) : 25; };
  function startMini(sid) {
    if (!isUnlocked(sid)) return go('#/materia/' + sid);
    startExam({ kind: 'mini', subj: sid, name: 'Mini simulacro de ' + SUBJ[sid].name, sections: [makeSection(sid, 10, miniMin(sid), null)] });
  }
  // Formato de la PAA vigente (College Board), leído de los temarios de Lenguaje y Matemática.
  function formatoPAA() {
    const L = (window.RUMBO_TEMARIO_LEN || {}).examenes || {}, M = ((window.RUMBO_TEMARIO_MAT || {}).examenes || {}).PAA || {};
    const lec = (L.PAA_LECTURA || {}).secciones || [{}], red = (L.PAA_REDACCION || {}).secciones || [{}], mat = (M.secciones || [{}])[0], g = (M.cuadricula || {}).porSeccion || 0;
    return { cuadricula: g, partes: [
      { k: 'lec', nombre: 'Lectura', preguntas: lec[0].preguntas, minutos: lec[0].minutos, respuesta: '4 opciones, una correcta' },
      { k: 'red', nombre: 'Redacción', preguntas: red[0].preguntas, minutos: red[0].minutos, respuesta: '4 opciones, una correcta' },
      { k: 'mat', nombre: 'Matemáticas', preguntas: mat.preguntas, minutos: mat.minutos, respuesta: `${mat.preguntas - g} con 4 opciones y ${g} para escribir el resultado` }
    ] };
  }
  // PAA completa: Lectura, Redacción y Matemáticas en ese orden, cada una con su tiempo.
  function startPAACompleta() {
    const l = XS('len') || {}, m = XS('mat') || {};
    const secs = [l.paaLectura, l.paaRedaccion, m.paaMatematica].map(f => (f ? f() : null)).filter(x => x && x.qids.length);
    if (secs.length) startExam({ kind: 'paa', paa: true, paaFull: true, name: 'Simulacro PAA completo', sections: secs });
  }
  // Matemáticas de la PAA (la arma mat-curso.js con el formato de su temario).
  function startPAA() {
    if (XS('mat') && XS('mat').startPAA) return XS('mat').startPAA();
    startExam({ kind: 'paa', subj: 'paa', name: 'Simulacro PAA · Razonamiento Matemático', sections: [makeSection('paa', 25, 30, null)] });
  }
  // Lectura de la PAA (la arma len-curso.js con el formato de su temario).
  function startPAAVerbal() {
    if (XS('len') && XS('len').startPAAVerbal) return XS('len').startPAAVerbal();
    startExam({ kind: 'paa', subj: 'len', name: 'Simulacro PAA · Razonamiento Verbal', sections: [makeSection('len', 30, 35, null, null, ['v1', 'v2', 'v3', 'v6'])] });
  }
  // En el simulacro EPN solo entran los temas del temario EPN (los de solo USFQ quedan fuera).
  const epnTopics = sid => { const ts = SUBJ[sid].topics.filter(t => !t.base); return ts.every(t => t.tags.includes('EPN')) ? null : ts.filter(t => t.tags.includes('EPN')).map(t => t.id); };
  function startEPN() {
    const bp = S.settings.epn;
    // Como en la EPN, el orden de las preguntas es al azar (Lenguaje lo arma aparte: las de un mismo texto van seguidas).
    startExam({ kind: 'epn', name: bp.name + (carreraEPN() === 'ADE' ? ' · Administración' : ''), cycle: bp.cycle, habilitanteMin: bp.habilitanteMin, sections: seccionesEPN().filter(x => x.count > 0).map(x => (XS(x.subj) && XS(x.subj).epnSection ? XS(x.subj).epnSection(x) : null) || makeSection(x.subj, x.count, x.minutes, x.weight, shuffle(pickQuestions(x.subj, x.count, null, epnTopics(x.subj))))) });
  }
  // Carrera de la EPN: 'ICT' (Ingeniería, Ciencias y Tecnología: cuatro materias) o 'ADE' (Administración de Empresas:
  // solo Matemática, 60 %, y Lenguaje, 40 %). Los pesos de ICT se pueden cambiar en Ajustes.
  const PESO_ADE = { mat: 600, len: 400 };
  const carreraEPN = () => (S.profile.carreraEPN === 'ADE' ? 'ADE' : 'ICT');
  const seccionesEPN = () => { const bp = S.settings.epn.sections.filter(x => SUBJ[x.subj]); return carreraEPN() === 'ADE' ? bp.filter(x => PESO_ADE[x.subj]).map(x => Object.assign({}, x, { weight: PESO_ADE[x.subj] })) : bp; };
  const botonesCarrera = () => `<div class="row" role="group" aria-label="Tu carrera en la EPN" style="gap:8px;margin:8px 0">${[['ICT', 'Ingeniería, Ciencias o Tecnología'], ['ADE', 'Administración de Empresas']].map(([v, l]) => `<button class="btn small ${carreraEPN() === v ? 'primary' : ''}" data-carr="${v}" aria-pressed="${carreraEPN() === v}">${l}</button>`).join('')}</div>`;
  const ligaCarrera = volver => app().querySelectorAll('[data-carr]').forEach(b => b.onclick = () => { S.profile.carreraEPN = b.dataset.carr; save(); volver(); });

  const ext2 = (u, t) => `<a class="flink" href="${u}">${t}</a>`;
  routes.simulacros = function () {
    const bp = S.settings.epn;
    const hist = S.exams.filter(e => e.finished).slice().reverse();
    setView(`<h1>Simulacros</h1><p class="sub">Modo examen: sin pistas ni respuestas hasta entregar. Tus respuestas se guardan solas aunque cierres el navegador.</p>
      <div class="grid g2">
        <div class="card"><h3>${esc(bp.name)}</h3><p class="meta">EPN · ciclo ${esc(bp.cycle)}</p>
          ${botonesCarrera()}
          <ul class="small">${seccionesEPN().map(x => `<li><b>${SUBJ[x.subj].name}:</b> ${x.count} preguntas en ${x.minutes} min · ${x.weight} puntos</li>`).join('')}</ul>
          <p class="small muted">4 opciones y sin descuento: responde todas. En la EPN, Matemática va un día y lo demás otro día. Aquí también puedes parar entre una materia y otra: el reloj solo corre cuando empiezas cada una. ${ext2('#/universidades', 'Cómo es el examen')}</p>
          <button class="btn primary" id="epn">Empezar simulacro EPN</button></div>
        <div class="card"><h3>Simulacro PAA (USFQ)</h3><p class="meta">Prueba de Aptitud Académica · College Board</p>
          <ul class="small">${formatoPAA().partes.map(p => `<li><b>${p.nombre}:</b> ${p.preguntas} preguntas en ${p.minutos} min</li>`).join('')}</ul>
          <p class="small muted">4 opciones, sin descuento y sin calculadora. En Matemáticas, ${formatoPAA().cuadricula} respuestas se escriben en una cuadrícula. Puedes hacer una parte sola o las tres seguidas. ${ext2('#/universidades', 'Cómo es el examen')}</p>
          <div class="row"><button class="btn primary" id="paac">PAA completa</button><button class="btn small" id="paav">Solo Lectura</button><button class="btn small" id="paar">Solo Redacción</button><button class="btn small" id="paa">Solo Matemáticas</button></div></div>
        <div class="card"><h3>Mini simulacros por materia</h3><p class="small muted">10 preguntas con el ritmo de la EPN: ${miniMin('mat')} minutos en Matemática y ${miniMin('fis')} en las demás.${SUBJECTS.some(s => !isUnlocked(s.id)) ? ' Las materias con candado se abren con su diagnóstico.' : ''}</p><div class="row">${SUBJECTS.map(s => isUnlocked(s.id)
          ? `<button class="btn small" data-mini="${s.id}">${s.name}</button>`
          : `<button class="btn small locked" data-mini="${s.id}" data-tip="${lockTip(s)}">${icon('lock')}${s.name}<span class="vh"> (bloqueada: ${lockTip(s).toLowerCase()})</span></button>`).join('')}</div></div>
        <div class="card"><h3>Diagnósticos</h3><p class="small muted">Sin tiempo. Cada uno desbloquea su materia y ordena tu plan: cada tema queda en ruta rápida, lección normal o empezar por las bases. Puedes repetirlos para medir tu avance.</p><div class="row">${SUBJECTS.map(s => `<button class="btn small" data-diag="${s.id}">${isUnlocked(s.id) ? '' : icon('lock')}${s.name}</button>`).join('')}</div></div>
      </div>
      <h2>Historial</h2>${hist.length ? `<div class="card"><div class="tw"><table><tr><th>Fecha</th><th>Prueba</th><th>Resultado</th><th></th></tr>${hist.map(e => `<tr><td>${fmtDateTime(e.finished)}</td><td>${esc(e.name)}</td><td>${e.summary}</td><td><a href="#/resultado/${e.id}">Ver</a></td></tr>`).join('')}</table></div></div>` : '<div class="card empty">Aún no has hecho ningún simulacro ni diagnóstico.</div>'}`);
    $('#epn').onclick = startEPN;
    if ($('#paa')) $('#paa').onclick = startPAA;
    if ($('#paav')) $('#paav').onclick = startPAAVerbal;
    if ($('#paar')) $('#paar').onclick = () => XS('len').startPAARedaccion();
    if ($('#paac')) $('#paac').onclick = startPAACompleta;
    ligaCarrera(routes.simulacros);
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
        <ul class="small">${ex.introLi ? ex.introLi : ex.paa ? `<li>${s.qids.filter(id => Q[id].grid).length ? `${s.qids.length - s.qids.filter(id => Q[id].grid).length} preguntas con 4 opciones (A a D) y ${s.qids.filter(id => Q[id].grid).length} de respuesta en cuadrícula (4 columnas: cifras, punto decimal y barra de fracción).` : 'Preguntas con 4 opciones (A a D).'} Una incorrecta no resta puntos: responde todas.</li>${s.subj === 'mat' ? '<li>Sin calculadora. En esta prueba se usa el punto decimal (2.5), como en la PAA.</li>' : ''}` : '<li>Cada pregunta tiene 4 opciones y una sola correcta. Una incorrecta no resta puntos: responde todas.</li>'}
        <li>Puedes marcar preguntas para revisarlas y moverte libremente dentro de la sección.</li>
        ${s.minutes ? '<li>Al acabarse el tiempo, la sección se entrega sola.</li>' : '<li>Si no sabes una, déjala en blanco: el diagnóstico la registra como "sin evidencia".</li>'}
        ${ex.kind === 'epn' || s.subj === 'fis' || ex.epnMat ? '<li>Sin calculadora, como en la EPN.</li>' : ''}
        ${ex.kind === 'epn' && ex.cur === 0 ? '<li>En la EPN, solo quien alcanza el mínimo de Matemática de su carrera rinde las otras materias.</li>' : ''}
        ${ex.kind === 'epn' && ex.cur === 1 ? '<li>En la EPN, esta parte es otro día. Si quieres, para aquí y sigue mañana: tu avance queda guardado.</li>' : ''}
        ${ex.sections.length > 1 && ex.cur ? '<li>El reloj de esta parte empieza cuando toques el botón.</li>' : ''}</ul>
        <div class="row"><button class="btn primary" id="begin">Empezar sección</button><button class="btn danger" id="quit">Abandonar examen</button></div></div>`);
      $('#begin').onclick = () => { ensureStarted(); ex.idx = 0; save(); draw(); };
      $('#quit').onclick = abandon;
    }
    function abandon() { if (confirm('¿Abandonar? Se perderán las respuestas de este examen.')) { S.active = null; save(); go('#/simulacros'); } }
    // Cuadrícula de respuesta de la PAA: 4 columnas; en cada una, barra de fracción, punto decimal o una cifra.
    function gridHTML(a) {
      const s = sec(), qid = s.qids[ex.idx], cols = ((s.gridCols && s.gridCols[qid]) || (typeof a === 'string' ? a : '')).padEnd(4, ' ').split('').slice(0, 4);
      const ch = ['/', '.', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
      return `<div class="gridin" role="group" aria-label="Cuadrícula de respuesta"><p class="small muted" style="margin:0 0 8px">Escribe tu respuesta en la cuadrícula: una cifra, el punto decimal o la barra de fracción por columna (por ejemplo 3/4, .75 o 12). No se aceptan números negativos ni números mixtos: 1½ se escribe 3/2 o 1.5.</p>
        <div class="gcols">${cols.map((c, k) => `<div class="gcol"><div class="gtop" aria-label="Columna ${k + 1}: ${c.trim() || 'vacía'}">${c.trim() ? esc(c) : '&nbsp;'}</div>${ch.map(v => `<button type="button" class="gb${c === v ? ' on' : ''}" data-gc="${k}" data-gv="${v}" aria-pressed="${c === v}" aria-label="Columna ${k + 1}: ${v === '/' ? 'barra de fracción' : v === '.' ? 'punto decimal' : v}">${v === '/' ? '⁄' : v === '.' ? '·' : v}</button>`).join('')}</div>`).join('')}</div>
        ${typeof a === 'string' ? `<p class="small" style="margin:8px 0 0">Tu respuesta: <b>${esc(a)}</b>${isFinite(gridVal(a)) ? '' : ' · <span class="bad">no es una respuesta válida en la cuadrícula</span>'}</p>` : ''}</div>`;
    }
    function draw() {
      const s = sec(), subj = SUBJ[s.subj], qid = s.qids[ex.idx], q = inst(qid, s.seeds && s.seeds[qid]);
      const order = s.order[qid];
      const answered = Object.keys(s.answers).length;
      if (window.RFIS) window.RFIS.dot = !!ex.paa;
      const opts = q.grid ? gridHTML(s.answers[qid]) : order.map((oi, i) => `<button class="opt ${s.answers[qid] === oi ? 'sel' : ''}" data-o="${oi}"${s.answers[qid] === oi ? ' aria-pressed="true"' : ''}><span class="l">${LETTERS[i]}</span><span>${mq(q, q.o[oi])}</span></button>`).join('');
      // Cada número dice su estado al lector de pantalla, no solo con color.
      const navLabel = (id, i) => `Pregunta ${i + 1}${s.answers[id] != null ? ', contestada' : ', sin contestar'}${s.marked[id] ? ', marcada para revisar' : ''}`;
      setView(`<div class="exam-top"><div class="row"><span class="tag ${subj.color}">${subj.name}</span><b>${esc(ex.name)}</b><span class="spacer"></span>
          <span class="muted small tnum">${answered}/${s.qids.length} contestadas</span>${s.endsAt ? `<span class="timer" id="tm" role="timer" aria-label="Tiempo restante">${fmt(remaining())}</span>` : ''}</div>
          <div class="qnav" id="qnav">${s.qids.map((id, i) => `<button data-i="${i}" class="${s.answers[id] != null ? 'ans' : ''} ${s.marked[id] ? 'mk' : ''} ${i === ex.idx ? 'cur' : ''}" aria-label="${navLabel(id, i)}"${i === ex.idx ? ' aria-current="step"' : ''}>${i + 1}</button>`).join('')}</div>
          <div class="legend" aria-hidden="true"><span class="l-ans">Contestada</span><span class="l-mk">Marcada</span></div></div>
        ${passageWrap(q, `<div class="card"><p class="muted small">Pregunta ${ex.idx + 1} de ${s.qids.length}</p>${qhead(q)}<div class="opts">${opts}</div>
          <div class="row" style="margin-top:16px"><button class="btn" id="prev" ${ex.idx === 0 ? 'disabled' : ''}>${icon('left')}Anterior</button>
          <button class="btn" id="mark">${s.marked[qid] ? 'Quitar marca' : 'Marcar para revisar'}</button>
          ${s.answers[qid] != null ? '<button class="btn" id="clr">Borrar respuesta</button>' : ''}
          <span class="spacer"></span>${ex.idx + 1 < s.qids.length ? `<button class="btn primary" id="nxt">Siguiente${icon('right')}</button>` : ''}</div></div>`, { exam: true, paa: !!ex.paa })}
        <div class="row" style="margin-top:16px"><button class="btn primary" id="sub">Entregar sección</button><button class="btn danger small" id="quit">Abandonar</button></div>`);
      // Alto de la barra fija del examen: así, al moverte con Tab, lo enfocado no queda tapado (ver scroll-padding).
      const et = app().querySelector('.exam-top'); if (et) document.documentElement.style.setProperty('--sticky', et.offsetHeight + 'px');
      // En el celular la barra de números se desliza: deja visible la pregunta actual.
      const qn = $('#qnav'), cq = qn && qn.querySelector('.cur');
      if (qn && cq && qn.scrollWidth > qn.clientWidth) qn.scrollLeft = (cq.offsetLeft - qn.offsetLeft) - qn.clientWidth / 2 + cq.offsetWidth / 2;
      app().querySelectorAll('.opt').forEach(b => b.onclick = () => { s.answers[qid] = +b.dataset.o; save(); draw(); });
      // Cuadrícula: cada columna guarda un carácter; la respuesta es lo escrito sin espacios.
      app().querySelectorAll('[data-gc]').forEach(b => b.onclick = () => {
        const cols = ((s.gridCols && s.gridCols[qid]) || '    ').padEnd(4, ' ').split('').slice(0, 4), c = +b.dataset.gc;
        cols[c] = cols[c] === b.dataset.gv ? ' ' : b.dataset.gv;
        s.gridCols = s.gridCols || {}; s.gridCols[qid] = cols.join('');
        const t = cols.join('').trim(); if (t) s.answers[qid] = t; else delete s.answers[qid];
        save(); draw();
      });
      app().querySelectorAll('[data-i]').forEach(b => b.onclick = () => { ex.idx = +b.dataset.i; save(); draw(); toQuestion(); });
      const on = (id, f) => { const el = $('#' + id); if (el) el.onclick = f; };
      on('prev', () => { ex.idx--; save(); draw(); toQuestion(); });
      on('nxt', () => { ex.idx++; save(); draw(); toQuestion(); });
      on('mark', () => { if (s.marked[qid]) delete s.marked[qid]; else s.marked[qid] = 1; save(); draw(); });
      on('clr', () => { delete s.answers[qid]; if (s.gridCols) delete s.gridCols[qid]; save(); draw(); });
      on('sub', () => {
        const left = s.qids.length - Object.keys(s.answers).length, mk = Object.keys(s.marked).length;
        if (confirm(`¿Entregar la sección?${left ? `\nTe faltan ${left} sin contestar.` : ''}${mk ? `\nTienes ${mk} marcadas para revisar.` : ''}`)) submitSection();
      });
      on('quit', abandon);
    }
    function submitSection() {
      const s = sec();
      s.submitted = true; s.submittedAt = Date.now();
      s.raw = s.qids.filter(id => okId(id, s.seeds && s.seeds[id], s.answers[id])).length;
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
          record(id, okId(id, s.seeds && s.seeds[id], a), { mode: ex.kind === 'diag' ? 'diag' : 'exam', help: false, seed: s.seeds && s.seeds[id], sel: typeof a === 'number' ? a : null });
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
      XALL().forEach(x => { if (x.afterExam) x.afterExam(ex); });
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
    // En Física solo cuenta el diagnóstico nuevo (los de la versión anterior no desbloquean).
    if (!s || (s.fisMode && !ex.fis) || S.exams.find(e => e.kind === 'diag' && e.subj === ex.subj && e.finished && (!s.fisMode || e.fis)) !== ex) return '';
    return `<div class="card unlocked"><span class="lockicon">${icon('unlock')}</span><div><h3>Desbloqueaste ${s.name}</h3>
      <p class="small muted">Ya puedes ver sus lecciones, practicar y hacer su mini simulacro.</p></div>
      <a class="btn" href="#/materia/${s.id}">Ir a ${s.name}</a></div>`;
  }
  routes.resultado = function (id) {
    const ex = S.exams.find(e => e.id === id); if (!ex) return go('#/simulacros');
    if (ex.fis && XS(ex.subj) && XS(ex.subj).resultado) return XS(ex.subj).resultado(ex);
    if (window.RFIS) window.RFIS.dot = !!ex.paa;
    const done = ex.sections.filter(s => s.submitted);
    const topicStats = {};
    done.forEach(s => s.qids.forEach(q => { const t = Q[q].topic; topicStats[t] = topicStats[t] || { ok: 0, n: 0, blank: 0 }; topicStats[t].n++; if (okId(q, s.seeds && s.seeds[q], s.answers[q])) topicStats[t].ok++; if (s.answers[q] == null) topicStats[t].blank++; }));
    const weakest = Object.entries(topicStats).filter(([, v]) => v.ok / v.n < 0.6).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n);
    let head = '';
    if (ex.kind === 'epn') {
      const max = ex.sections.reduce((a, s) => a + s.weight, 0);
      head = `<div class="card hero"><h3>Estimación de práctica: <span class="tnum">${ex.estimate} de ${max}</span></h3>
        <p class="muted small">No es un puntaje oficial. Se calcula como (aciertos / preguntas) × peso de cada área. La EPN define el mínimo habilitante de Matemática por carrera.</p></div>`;
      if (ex.stoppedByHabilitante) head += `<div class="notice">No alcanzaste el mínimo de Matemática que configuraste (${ex.habilitanteMin}), así que el simulacro terminó ahí, como en la EPN.</div>`;
    } else if (ex.kind === 'diag' && ex.etapas && SUBJ[ex.subj] && hasEtapas(ex.subj)) {
      // Diagnóstico por etapas: hasta dónde llegaste y cómo quedó tu ruta.
      const sj = SUBJ[ex.subj], E = sj.etapas, P = ex.placement;
      const ids = Object.keys(P).filter(t => TOPIC[t]);
      const needB = sj.topics.filter(t => t.base && P[t.id] && P[t.id] !== 'rapida').map(t => t.id);
      const lesson = ids.filter(t => !TOPIC[t].base && P[t] !== 'rapida'), fast = ids.filter(t => !TOPIC[t].base && P[t] === 'rapida');
      const later = (ex.notEval || []).filter(t => TOPIC[t]);
      const top = Math.max(...ex.stages);
      const startE = needB.length ? E[0] : E.find(e => e.topics.some(t => lesson.includes(t) || later.includes(t))) || E[top];
      const li = tid => `<li><a href="#/tema/${tid}">${esc(TOPIC[tid].title)}</a></li>`;
      const box = (arr, title, text) => arr.length ? `<div class="card"><h3>${title} (${arr.length})</h3><p class="small muted">${text}</p><ul class="small">${arr.map(li).join('')}</ul></div>` : '';
      head = `${unlockBanner(ex)}<div class="card hero"><h3>Empiezas en: ${esc(startE.name)}</h3>
        <p class="muted">Llegaste hasta la ${esc(E[top].name.split(' · ')[0].toLowerCase())}${top < E.length - 1 ? ' (la siguiente se abre cuando domines esta; también puedes saltar temas con su prueba)' : ', la última del curso'}. ${needB.length ? `El diagnóstico bajó a revisar las bases y encontró ${needB.length} que te conviene repasar: van primero en tu ruta.` : 'No necesitas temas de base.'} El número de aciertos no es una nota: las preguntas se adaptaron a ti.</p>
        <div class="row"><a class="btn light" href="#/materia/${sj.id}">Ver mi ruta</a><a class="btn ghost" href="#/hoy">Mi plan de hoy</a></div></div>
        <h2>Cómo quedó tu ruta</h2><div class="grid g2">
        ${box(needB, 'Bases que vas a repasar primero', 'Lo de escuela y colegio que estos temas necesitan. Si alguno te parece fácil, sáltalo con su prueba.')}
        ${box(lesson, 'Empiezas con la lección', 'Fallaste alguna de las preguntas: lee la lección y practica.')}
        ${box(fast, 'Ruta rápida', 'Acertaste la media y la difícil: van al final de tu ruta. Puedes aprobar su prueba para saltarlos.')}
        ${box(later, 'Lo verás más adelante', 'El diagnóstico no llegó a estas etapas porque la anterior todavía te cuesta. Se van abriendo en tu ruta.')}</div>`;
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
    // Encabezado propio de una materia (por ejemplo, la estimación orientativa de los simulacros de Matemática).
    head += XALL().map(x => (x.resultHead ? x.resultHead(ex) : '')).join('');
    setView(`${backLink('#/simulacros', 'Simulacros')}<h1>${esc(ex.name)}</h1><p class="sub">${fmtDateTime(ex.finished)}</p>${head}
      <h2>Por sección</h2><div class="grid g3">${done.map(s => `<div class="card"><h3>${sw(SUBJ[s.subj])}${SUBJ[s.subj].name}</h3><p class="score">${s.raw}<small> de ${s.qids.length} correctas</small></p>
        <p class="small muted">${s.qids.length - Object.keys(s.answers).length} en blanco${s.minutes ? ' · ' + Math.round((s.submittedAt - s.startedAt) / 60000) + ' de ' + s.minutes + ' min' : ''}</p></div>`).join('')}</div>
      <h2>Por tema</h2><div class="card"><div class="tw"><table><tr><th>Tema</th><th>Aciertos</th><th>En blanco</th><th></th></tr>${Object.entries(topicStats).map(([t, v]) => `<tr><td>${esc(TOPIC[t].title)}</td><td>${v.ok}/${v.n}</td><td>${v.blank}</td><td><a href="#/tema/${t}">Estudiar</a></td></tr>`).join('')}</table></div></div>
      ${weakest.length && !ex.placement ? `<h2>Plan de recuperación</h2><div class="card"><ol>${weakest.slice(0, 4).map(([t]) => `<li><a href="#/tema/${t}">${esc(TOPIC[t].title)}</a>: repasa la lección y haz una ronda de práctica.</li>`).join('')}</ol><p class="small muted">Las preguntas falladas ya están en tu registro de errores para repasarlas desde mañana.</p></div>` : ''}
      <h2>Revisión de respuestas</h2><div class="card flush">${done.map(s => s.qids.map((id, i) => {
        const q = inst(id, s.seeds && s.seeds[id]), a = s.answers[id], ok = okAns(q, a);
        const st = ok ? ['ok', 'check', 'Correcta'] : a == null ? ['blank', 'minus', 'En blanco'] : ['bad', 'x', 'Incorrecta'];
        return `<div class="topic static"><span class="mark ${st[0]}">${icon(st[1])}<span class="vh">${st[2]}</span></span>
          <div class="t"><div>${mq(q, q.q)}</div>${qfig(q)}<div class="small muted">${a != null && !ok ? 'Tu respuesta: ' + (q.grid ? esc(a) : mq(q, q.o[a])) + ' · ' : ''}Correcta: <b>${q.grid ? esc(q.grid.s) + (q.grid.alt ? ' (también ' + esc(q.grid.alt) + ')' : '') : mq(q, q.o[q.c])}</b></div><div class="small">${msol(q, q.grid ? null : a)}</div></div></div>`;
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
      <h2>Ruta USFQ (PAA)</h2><div class="card">${SUBJ.paa || XS('mat') ? (() => { const m = subjectMastery(SUBJ.paa ? 'paa' : 'mat'); return `<div style="margin:12px 0"><div class="row"><b>PAA Matemático</b><span class="spacer"></span><span class="small muted">nivel ${dec1(m.avg)}/5 · ${m.dominated}/${m.count} dominados</span></div><div class="bar paa"><i style="width:${m.avg / 5 * 100}%"></i></div></div>`; })() : ''}${SUBJ.len ? (() => { const m = subjectMastery('len'); return `<div style="margin:12px 0"><div class="row"><b>Verbal y Redacción</b><span class="spacer"></span><span class="small muted">nivel ${dec1(m.avg)}/5 · ${m.dominated}/${m.count} dominados</span></div><div class="bar len"><i style="width:${m.avg / 5 * 100}%"></i></div></div>`; })() : ''}<p class="small">La Aptitud Matemática de la PAA se apoya también en los temas de Matemática (nivel medio ${dec1(subjectMastery('mat').avg)}/5).${SUBJ.len ? '' : ' La Aptitud Verbal y la Redacción se agregarán en la próxima fase.'} Rumbo no convierte tus porcentajes a la escala de 2400 porque no hay un modelo de equivalencia validado.</p></div>
      <h2>Detalle por tema</h2><div class="card"><div class="tw"><table><tr><th>Tema</th><th>Estado</th><th>Nivel</th><th>Aciertos (sin ayuda)</th></tr>${SUBJECTS.map(s => s.topics.map(t => { const m = mastery(t.id); return `<tr><td><span class="tag ${s.color}">${s.short}</span> <a href="#/tema/${t.id}">${esc(t.title)}</a></td><td>${isUnlocked(s.id) ? m.status + (m.provisional ? ' (provisional)' : '') : 'Bloqueada'}</td><td>${dots(m.level)}</td><td>${m.n ? pct(m.acc) + ' en ' + m.n : '—'}</td></tr>`; }).join('')).join('')}</table></div>
      <p class="small muted">Cómo se calcula: se miran tus últimos 10 intentos sin pista. Nivel 2 = 50%+ en 3 intentos; 3 = 70%+ en 4; 4 (dominado) = 85%+ en 5; 5 = 95%+ en 8 incluyendo difíciles. "Provisional" significa que más del 40% de tus intentos recientes fueron con ayuda.</p></div>`);
  };

  // Tabla «cómo es el examen»: filas [parte, preguntas, minutos, respuesta].
  const tablaExamen = (filas, pie) => `<div class="tw"><table><tr><th>Parte</th><th>Preguntas</th><th>Minutos</th><th>Cómo se responde</th></tr>${filas.map(f => `<tr>${f.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}${pie ? `<tr>${pie.map(x => `<td><b>${x}</b></td>`).join('')}</tr>` : ''}</table></div>`;
  const ext = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
  routes.universidades = function () {
    const ep = DEFAULT_EPN.sections.filter(x => SUBJ[x.subj]), PA = formatoPAA();
    setView(`<h1>Universidades</h1><p class="sub">Cómo es cada examen, según sus documentos oficiales (revisados el ${VERIFIED}). Las reglas cambian cada ciclo: antes de postular, confírmalas en la página de la universidad.</p>
      <div class="card"><h2 style="margin-top:0">Escuela Politécnica Nacional (EPN)</h2><p class="meta">Quito · admisión ${DEFAULT_EPN.cycle}</p>
        <h3>El examen</h3>
        ${tablaExamen(ep.map(x => [SUBJ[x.subj].name, x.count, x.minutes, '4 opciones, una correcta']), ['Total', ep.reduce((a, x) => a + x.count, 0), ep.reduce((a, x) => a + x.minutes, 0), ''])}
        <ul class="small">
          <li><b>Son dos días.</b> Un día rindes Matemática. Solo quien alcanza el mínimo de su carrera rinde las otras materias, otro día. La EPN fija y comunica ese mínimo; Rumbo no lo inventa.</li>
          <li><b>Si fallas, no te restan puntos.</b> Una respuesta incorrecta vale cero, igual que una en blanco: responde todas.</li>
          <li><b>Es digital y presencial</b>, en los laboratorios de la EPN. Puedes ir y volver entre las preguntas. El orden de las preguntas y de las opciones es al azar; las de un mismo texto salen seguidas.</li>
          <li><b>Cuánto pesa cada materia</b> (sobre 1000). Ingenierías, Ciencias y Tecnologías: Matemática 400, y Física, Química y Lenguaje 200 cada una. Administración de Empresas: solo Matemática 600 y Lenguaje 400.</li>
          <li><b>Tu puntaje de postulación</b> es 75 % el examen y 25 % tus antecedentes académicos, más los puntos por acción afirmativa si te corresponden.</li>
          <li><b>Qué llevar:</b> tu documento de identidad, el comprobante impreso y un lápiz o esferográfico. No se permiten aparatos electrónicos no autorizados. Ningún documento nombra la calculadora: practica sin ella.</li>
          <li>Si tienes una discapacidad acreditada, tienes 50 % más de tiempo.</li></ul>
        <p class="small muted">El número de preguntas y los minutos por materia salen de los lineamientos de abril de 2026, los últimos publicados con esa tabla. La guía 2027-A coincide en los tiempos: hasta 90 minutos para Matemática y hasta 120 para las otras tres juntas.</p>
        <p class="small">Fuentes oficiales: ${ext('https://www.epn.edu.ec/wp-content/uploads/2026/12/4.-Guia_estudio_2027-A.pdf', 'Guía de estudio 2027-A')} · ${ext('https://www.epn.edu.ec/wp-content/uploads/2026/05/3.-Lineamientos-para-la-admision-a-las-carreras-de-Tercer-Nivel.pdf', 'Lineamientos de admisión')} · ${ext('https://www.epn.edu.ec/wp-content/uploads/2026/12/directrices_admision_2dic_cd-signed.pdf', 'Directrices de diciembre de 2026')} · ${ext('https://www.epn.edu.ec/admision-tercer-nivel/', 'Página de admisión, con el cronograma')}</p></div>
      <div class="card" style="margin-top:16px"><h2 style="margin-top:0">Universidad San Francisco de Quito (USFQ)</h2><p class="meta">Quito, Cumbayá · Prueba de Aptitud Académica (PAA) del College Board</p>
        <h3>El examen</h3>
        ${tablaExamen(PA.partes.map(p => [p.nombre, p.preguntas, p.minutos, p.respuesta]).concat([['Inglés', 50, 40, '4 opciones, una correcta']]))}
        <ul class="small">
          <li><b>Si fallas, no te restan puntos.</b> Responde todas.</li>
          <li><b>Lectura</b> trae cuentos, poemas, artículos con gráficos o tablas y dos textos sobre el mismo tema. Algunas preguntas piden la línea que prueba tu respuesta anterior.</li>
          <li><b>Redacción</b> no pide escribir. Te da textos con las oraciones numeradas y preguntas para quitar, agregar, resumir o unir ideas.</li>
          <li><b>Matemáticas</b> trae ${PA.cuadricula} preguntas sin opciones: escribes el número en una cuadrícula de 4 columnas. No admite negativos, radicales ni números mixtos. Los ejercicios se resuelven sin calculadora.</li>
          <li><b>Inglés</b> sirve para ubicarte en un nivel y no afecta tu admisión. Rumbo no lo prepara.</li>
          <li>El cuadernillo puede traer una parte más, de 30 minutos. Los sitios de preparación dicen que es de prueba y no cuenta; no encontramos la confirmación oficial.</li>
          <li><b>Tu puntaje de admisión</b> es 60 % notas del colegio y 40 % PAA. La USFQ muestra la PAA sobre 2400: verbal 1200 y matemática 1200. El mínimo de admisión es 1650; Odontología, 1750; Medicina, 1900.</li></ul>
        <p class="small muted">El formato sale de la prueba de práctica, la guía y el manual del College Board. La USFQ dice en su página que usa la PAA del College Board, pero no publica allí la tabla de preguntas. Compárala con la prueba de práctica de su Portal de Admisiones, que pide una cuenta. Si encuentras una guía con 5 opciones, «completar oraciones» y descuento por error, es la de la prueba anterior.</p>
        <p class="small">Fuentes: ${ext('https://www.usfq.edu.ec/es/admisiones/admisiones-pregrado/admisiones-pregrado-estudiantes-nacionales', 'Admisiones de la USFQ')} · ${ext('https://pucmm.edu.do/wp-content/uploads/2026/07/guia-estudio-paa.pdf', 'Guía de estudio de la PAA')} · ${ext('https://utp.ac.pa/documentos/2019/pdf/prueba-de-practica.pdf', 'Prueba de práctica de la PAA')} · ${ext('https://utp.ac.pa/sites/default/files/documentos/2024/pdf/paa_al_manual_examinador.pdf', 'Manual del examinador 2024')}</p></div>
      <div class="notice info" style="margin-top:16px">Estos enlaces necesitan internet; el resto de Rumbo funciona sin conexión.</div>`);
  };

  routes.ajustes = function () {
    const bp = S.settings.epn;
    setView(`<h1>Ajustes</h1><p class="sub">Tu perfil, el formato de los simulacros y las copias de seguridad.</p>
      <div class="grid g2">
        <div class="card"><h3>Perfil</h3><label for="nm">Nombre</label><div class="row" style="margin:8px 0 16px"><input type="text" id="nm" maxlength="40" value="${esc(S.profile.name)}"><button class="btn" id="svn">Guardar</button></div>
          <p id="thl" style="font-weight:600;margin:0">Tema visual</p><div class="row" role="group" aria-labelledby="thl" style="margin-top:8px">${[['light', 'Claro'], ['dark', 'Oscuro'], ['auto', 'Según el sistema']].map(([v, l]) => `<button class="btn small ${S.profile.theme === v ? 'primary' : ''}" data-th="${v}" aria-pressed="${S.profile.theme === v}">${l}</button>`).join('')}</div>
          <p class="small muted" style="margin:8px 0 0">"Según el sistema" cambia solo a oscuro cuando tu computadora o celular está en modo oscuro.</p>
          <p id="gol" style="font-weight:600;margin:24px 0 0">Mi objetivo (Matemática y Lenguaje)</p><div class="row" role="group" aria-labelledby="gol" style="margin-top:8px">${[['EPN', 'EPN'], ['USFQ', 'USFQ (PAA)'], ['AMBOS', 'Ambos']].map(([v, l]) => `<button class="btn small ${goal() === v ? 'primary' : ''}" data-goal="${v}" aria-pressed="${goal() === v}">${l}</button>`).join('')}</div>
          <p class="small muted" style="margin:8px 0 0">Ordena tu ruta de Matemática: primero los temas de tu objetivo.</p>
          <label for="exd" style="display:block;font-weight:600;margin:24px 0 0">Fecha de tu examen (opcional)</label><div class="row" style="margin:8px 0 0"><input type="date" id="exd" value="${esc(S.profile.examDate || '')}" style="width:auto"><button class="btn" id="svexd">Guardar</button>${S.profile.examDate ? '<button class="btn" id="rmexd">Quitar</button>' : ''}</div>
          <p class="small muted" style="margin:8px 0 0">Sirve para repartir los repasos de Matemática antes del examen: ninguno cae después. Es la misma fecha que ves en Repasos.</p>
          <p style="font-weight:600;margin:24px 0 0">Curso</p><p class="small" style="margin:4px 0 12px">${esc(courseName(S.profile.course))}</p>
          <a class="btn small" href="#/bienvenida">Ver la bienvenida otra vez</a></div>
        <div class="card"><h3>Copia de seguridad</h3><p class="small muted">Tu progreso vive en este navegador. Descarga una copia cada semana y guárdala en una memoria USB o en tu correo.</p>
          <div class="row"><button class="btn primary" id="exp">Descargar copia</button><button class="btn" id="impbtn">Restaurar copia</button><input type="file" id="imp" accept=".json,application/json" hidden></div>
          <p class="small muted" id="impmsg" role="status"></p></div>
      </div>
      <h2>Formato del simulacro EPN</h2><div class="card"><p class="small muted">Valores del ciclo ${esc(bp.cycle)}, según los documentos oficiales (${ext2('#/universidades', 'ver las fuentes')}). No necesitas cambiarlos, salvo que la EPN publique otros para tu ciclo.</p>
        <p id="carl" style="font-weight:600;margin:0">Mi carrera en la EPN</p>${botonesCarrera()}<p class="small muted" style="margin:0 0 16px">En Administración de Empresas solo se rinde Matemática (600 puntos) y Lenguaje (400).</p>
        <div class="row" style="margin-bottom:12px"><label for="cy">Ciclo</label><input type="text" id="cy" value="${esc(bp.cycle)}" style="width:120px"></div>
        <div class="tw"><table><tr><th>Área</th><th>Preguntas</th><th>Minutos</th><th>Peso (puntos)</th></tr>${bp.sections.map((x, i) => !SUBJ[x.subj] ? '' : `<tr><td>${SUBJ[x.subj].name}</td><td><input type="number" inputmode="numeric" min="0" max="60" data-f="count" data-i="${i}" value="${x.count}" aria-label="${SUBJ[x.subj].name}: preguntas"></td><td><input type="number" inputmode="numeric" min="1" max="300" data-f="minutes" data-i="${i}" value="${x.minutes}" aria-label="${SUBJ[x.subj].name}: minutos"></td><td><input type="number" inputmode="numeric" min="0" max="1000" data-f="weight" data-i="${i}" value="${x.weight}" aria-label="${SUBJ[x.subj].name}: peso en puntos"></td></tr>`).join('')}</table></div>
        <div class="row" style="margin-top:12px"><label for="hab">Mínimo habilitante de Matemática (aciertos)</label><input type="number" id="hab" min="0" max="60" value="${bp.habilitanteMin == null ? '' : bp.habilitanteMin}" placeholder="—"><span class="small muted">Déjalo vacío si aún no conoces el oficial de tu carrera.</span></div>
        <div class="row" style="margin-top:16px"><button class="btn primary" id="svbp">Guardar formato</button><button class="btn" id="rsbp">Restaurar ${DEFAULT_EPN.cycle}</button><span class="small muted" id="bpmsg" role="status"></span></div></div>
      <h2>Zona de peligro</h2><div class="card"><p class="small muted">Borra todo tu progreso de este navegador. Descarga una copia antes.</p><button class="btn danger" id="wipe">Borrar todo mi progreso</button></div>`);
    $('#svexd').onclick = () => { const v = $('#exd').value; if (v && setExamDate(v)) routes.ajustes(); };
    if ($('#rmexd')) $('#rmexd').onclick = () => { setExamDate(''); routes.ajustes(); };
    $('#svn').onclick = () => { const v = $('#nm').value.trim(); if (v) { S.profile.name = v; save(); routes.ajustes(); } };
    app().querySelectorAll('[data-th]').forEach(b => b.onclick = () => { S.profile.theme = b.dataset.th; applyTheme(); save(); routes.ajustes(); });
    app().querySelectorAll('[data-goal]').forEach(b => b.onclick = () => { S.profile.goal = b.dataset.goal; save(); routes.ajustes(); });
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
    ligaCarrera(routes.ajustes);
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
  // ---------- Extensiones (Física: fis-curso.js) ----------
  // Un archivo de extensión recibe las piezas de la app y puede reemplazar vistas de su materia.
  (window.RUMBO_PLUGINS || []).forEach(fn => {
    try {
      fn({
        EXT, routes, SUBJECTS, SUBJ, TOPIC, Q, get S() { return S; }, save, setExamDate, inst, okAns, okId, gridVal, goal, pickQuestions, newSeed, makeR, record, mastery, subjectMastery, weakPrereqs, topicDone, courseRoute,
        isUnlocked, diagGoing, examGoing, resumeNotice, setView, enterView, toQuestion, go, esc, icon, backLink, sw, dots, pct, dec1, fmtDate, fmtDateTime, relDay, startOfDay, DAY,
        shuffle, orderFor, LETTERS, qhead, msol, mq, qfig, passageWrap, lecturaBox, ERROR_CATS, lockedSubject, startExam, makeSection, startEPN, startMini, renderNav, setCleanup: f => { cleanup = f; }, app, $
      });
    } catch (e) { console.error('Rumbo: una extensión no se pudo cargar', e); }
  });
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
  // Sin esto, Safari de iPhone no aplica los estados :active (pulsación de enlaces y botones).
  document.addEventListener('touchstart', () => {}, { passive: true });
  window.addEventListener('hashchange', render);
  render();

  // Expuesto solo para pruebas automáticas.
  window.__rumbo = { mastery, Q, TOPIC, SUBJ, get S() { return S; }, recommendations, dueErrors, inst, placement, pendingBase, courseRoute, topicDone, mx, EXT, get TEST() { return TEST; } };
})();
