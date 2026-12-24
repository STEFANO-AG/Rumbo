/* Rumbo · Química · Tarjetas de memoria con repetición espaciada (diseño §10.6 · subtarea T22).
 *
 * Plugin propio: se carga DESPUÉS de qui-curso.js y antes de app.js (index.html §12). Ruta
 *     #/tarjetas/qui              resumen de los mazos
 *     #/tarjetas/qui/<mazo>       sesión de un mazo (oxidacion | iones | nombres | ubicar)
 *     #/tarjetas/qui/hoy          sesión con lo que vence hoy de todos los mazos (+ pocas nuevas)
 * Las tarjetas NO están escritas a mano: salen del catálogo (RQUI_CAT) y de las reglas de nomenclatura
 * (RQUI.nom). Toda fórmula va en \ce{...} dentro de $...$ (KaTeX + mhchem).
 *
 * Mazos
 *   oxidacion  elemento común → sus estados de oxidación (RQUI_CAT.elementos[el].ox)
 *   iones      fórmula ↔ nombre de cada ion (monoatómicos y poliatómicos, estos primero)
 *   nombres    fórmula ↔ nombre de cada compuesto, en cada sistema (sistemática, Stock, tradicional, acuosa, común)
 *   ubicar     elemento común → grupo y período (sin tabla), y grupo + período → elemento
 *
 * Repetición espaciada (cajas de T.tarjetasDias = [1, 3, 7, 14])
 *   Estado en S.quic.cards[id] = { box, due, n, f, ult }  (box = posición en tarjetasDias, due = inicio de día)
 *   Una tarjeta nueva no tiene estado. Notas: 'bien' sube de caja (nueva: caja 0 → mañana; luego 3, 7, 14 días y
 *   se queda en 14), 'dificil' repite el mismo intervalo, 'mal' REINICIA a la caja 0 (mañana). En la sesión una
 *   tarjeta fallada vuelve a salir al final (solo para fijarla; no cuenta otra vez en el estado).
 *   Una sesión nunca repite una tarjeta ni dos tarjetas de la misma sustancia (para que una no delate a la otra).
 *
 * API (window.RQUI_TARJETAS; también module.exports en node):
 *   dias(T)                                      → [1,3,7,14]
 *   inicioDia(ts), masDias(ts,n)                 → inicio del día local y n días después (robusto al cambio de hora)
 *   calificar(est, nota, ahora, dias)            → estado nuevo (no modifica `est`); nota 'mal'|'dificil'|'bien'
 *   vence(est, ahora)                            → bool
 *   armarSesion(cartas, estado, ahora, {max=20, nuevas=8, rng, intercalar}) → {ids, vencidas, nuevas, pendientes}
 *   resumen(cartas, estado, ahora, dias)         → {total, nuevas, vencen, aprendiendo, dominadas, proxima}
 *   construirMazos({CAT, Q})                     → {orden, mazos:{id:{id,titulo,desc,cartas:[carta]}}, porId:{}}
 *        carta = { id, mazo, item, dir, etq, fr, re[] }  (fr y re[]: texto con $...$ para L.tex)
 *   mazos()                                      → mazos del catálogo cargado (en el navegador)
 *   pendientes()                                 → tarjetas vencidas hoy (todos los mazos)
 *   enlaceHtml()                                 → tarjeta HTML con el enlace (para materiaTop de qui-curso.js)
 *   ruta(mazo?)                                  → '#/tarjetas/qui[/mazo]'
 */
(function (root) {
  'use strict';
  const DIAS_DEF = [1, 3, 7, 14];
  const MAX_DEF = 20, NUEVAS_DEF = 8;

  // ============================================================================================
  // Algoritmo puro (sin DOM, sin catálogo)
  // ============================================================================================
  const inicioDia = ts => { const d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const masDias = (ts, n) => { const d = new Date(inicioDia(ts)); d.setDate(d.getDate() + n); return d.getTime(); };
  const dias = T => {
    const d = T && Array.isArray(T.tarjetasDias) ? T.tarjetasDias.filter(x => x > 0) : [];
    return d.length ? d.slice() : DIAS_DEF.slice();
  };
  const NOTAS = { mal: 'mal', dificil: 'dificil', bien: 'bien', true: 'bien', false: 'mal' };

  function calificar(est, nota, ahora, dd) {
    dd = dd && dd.length ? dd : DIAS_DEF;
    const n = NOTAS[nota];
    if (!n) throw new Error('Nota de tarjeta desconocida: ' + nota);
    const ult = dd.length - 1, vista = est && typeof est.box === 'number';
    let box;
    if (n === 'mal') box = 0;                                   // fallar reinicia
    else if (n === 'dificil') box = vista ? Math.min(est.box, ult) : 0;   // repite el mismo intervalo
    else box = vista ? Math.min(est.box + 1, ult) : 0;          // acertar sube (la primera vez: caja 0 = mañana)
    return {
      box, due: masDias(ahora, dd[box]),
      n: ((est && est.n) || 0) + 1, f: ((est && est.f) || 0) + (n === 'mal' ? 1 : 0), ult: ahora
    };
  }
  const vence = (est, ahora) => !!est && typeof est.due === 'number' && est.due <= ahora;

  function mezclar(a, rng) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); const t = r[i]; r[i] = r[j]; r[j] = t; }
    return r;
  }

  // Sesión: primero lo vencido (lo más atrasado y más frágil antes), luego tarjetas nuevas en el orden del mazo.
  // Sin tarjetas repetidas y con una sola tarjeta por sustancia y mazo (`mazo|item`).
  function armarSesion(cartas, estado, ahora, op) {
    op = op || {};
    const max = op.max > 0 ? op.max : MAX_DEF, maxN = op.nuevas >= 0 ? op.nuevas : NUEVAS_DEF, rng = typeof op.rng === 'function' ? op.rng : null;
    const venc = [], nue = [];
    cartas.forEach((c, i) => {
      const e = estado && estado[c.id];
      if (e) { if (vence(e, ahora)) venc.push({ c, e, i }); } else nue.push({ c, i });
    });
    venc.sort((a, b) => a.e.due - b.e.due || a.e.box - b.e.box || a.i - b.i);
    const idsUsados = new Set(), items = new Set(), clave = c => c.mazo + '|' + c.item;
    let vs = [];
    for (const x of venc) {
      if (vs.length >= max) break;
      if (idsUsados.has(x.c.id) || items.has(clave(x.c))) continue;
      idsUsados.add(x.c.id); items.add(clave(x.c)); vs.push(x.c.id);
    }
    let ns = nue.slice();
    if (op.intercalar) {             // una de cada mazo por vuelta
      const por = {}, orden = [];
      ns.forEach(x => { if (!por[x.c.mazo]) { por[x.c.mazo] = []; orden.push(x.c.mazo); } por[x.c.mazo].push(x); });
      ns = [];
      for (let k = 0; orden.some(m => k < por[m].length); k++) orden.forEach(m => { if (k < por[m].length) ns.push(por[m][k]); });
    }
    const nuevas = [];
    for (const x of ns) {
      if (vs.length + nuevas.length >= max || nuevas.length >= maxN) break;
      if (idsUsados.has(x.c.id) || items.has(clave(x.c))) continue;
      idsUsados.add(x.c.id); items.add(clave(x.c)); nuevas.push(x.c.id);
    }
    if (rng) vs = mezclar(vs, rng);
    return { ids: vs.concat(nuevas), vencidas: vs.length, nuevas: nuevas.length, pendientes: Math.max(0, venc.length - vs.length) };
  }

  function resumen(cartas, estado, ahora, dd) {
    dd = dd && dd.length ? dd : DIAS_DEF;
    const r = { total: cartas.length, nuevas: 0, vencen: 0, aprendiendo: 0, dominadas: 0, proxima: null };
    cartas.forEach(c => {
      const e = estado && estado[c.id];
      if (!e) { r.nuevas++; return; }
      if (vence(e, ahora)) r.vencen++;
      else if (r.proxima == null || e.due < r.proxima) r.proxima = e.due;
      if (e.box >= dd.length - 1) r.dominadas++; else r.aprendiendo++;
    });
    return r;
  }

  // ============================================================================================
  // Mazos generados del catálogo
  // ============================================================================================
  const MAZOS = [
    { id: 'oxidacion', titulo: 'Estados de oxidación', desc: 'De cada elemento común, sus estados de oxidación. Es la base para armar fórmulas y nombrar compuestos.' },
    { id: 'iones', titulo: 'Iones: fórmula y nombre', desc: 'Cationes y aniones, con los poliatómicos primero (sulfato, nitrato, fosfato…). Fórmula → nombre y nombre → fórmula.' },
    { id: 'nombres', titulo: 'Nomenclatura de compuestos', desc: 'Fórmula ↔ nombre en el sistema que se pide: sistemática, Stock, tradicional, en disolución acuosa o nombre común.' },
    { id: 'ubicar', titulo: 'Ubicar elementos sin tabla', desc: 'Grupo y período de los elementos comunes, y qué elemento está en cada lugar. Entrena la ubicación sin mirar la tabla.' }
  ];
  const cap = s => String(s).charAt(0).toUpperCase() + String(s).slice(1);
  const ETQ_SIS = { sis: 'sistemática', stock: 'Stock', trad: 'tradicional', ac: 'en disolución acuosa', comun: 'nombre común' };
  const FRASE_SIS = { sis: 'en nomenclatura sistemática', stock: 'en nomenclatura Stock', trad: 'en nomenclatura tradicional', ac: 'en disolución acuosa', comun: '(nombre común)' };
  const FAMILIA = { alcalino: 'metal alcalino', alcalinoterreo: 'metal alcalinotérreo', halogeno: 'halógeno', 'gas-noble': 'gas noble' };
  const ORD_ION = ['comun', 'stock', 'trad', 'sis'];
  const ORD_COMP = ['sis', 'stock', 'trad', 'ac', 'comun'];

  function construirMazos(env) {
    const CAT = (env && env.CAT) || {}, Q = (env && env.Q) || {};
    const N = Q.nom, EL = CAT.elementos || {}, IO = CAT.iones || {}, CO = CAT.compuestos || {};
    const norm = s => (N && N.norm ? N.norm(s) : String(s).toLowerCase());
    const ce = id => '$' + Q.ce(id) + '$';
    const tex = id => '$' + (Q.ce ? Q.ce(id) : '\\ce{' + id + '}') + '$';
    const mazos = {}, porId = {};
    MAZOS.forEach(m => { mazos[m.id] = { id: m.id, titulo: m.titulo, desc: m.desc, cartas: [] }; });
    const add = c => {
      if (porId[c.id]) return;       // nunca dos tarjetas con el mismo id
      porId[c.id] = c; mazos[c.mazo].cartas.push(c);
    };
    const signo = v => '$' + (v > 0 ? '+' : '-') + Math.abs(v) + '$';
    const lista = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1];
    const porZ = Object.keys(EL).sort((a, b) => EL[a].z - EL[b].z);

    // ---- oxidación ----
    porZ.forEach(sym => {
      const e = EL[sym], ox = (e.ox || []).filter(v => v !== 0);
      if (!e.comun || !ox.length) return;
      const o = ox.slice().sort((a, b) => a - b);
      add({
        id: 'oxi:' + sym, mazo: 'oxidacion', item: sym, dir: 'el2ox', etq: 'Estados de oxidación',
        fr: '¿Cuáles son los estados de oxidación de ' + tex(sym) + ' (' + e.nombre + ')?',
        re: [lista(o.map(signo)) + (o.length === 1 ? ' (único estado)' : '')]
      });
    });

    // ---- ubicar ----
    const lugar = {};
    porZ.forEach(sym => { const e = EL[sym]; if (e.ubicar) { const k = e.grupo + '/' + e.periodo; (lugar[k] = lugar[k] || []).push(sym); } });
    porZ.forEach(sym => {
      const e = EL[sym];
      if (!e.ubicar) return;
      const det = 'grupo ' + e.grupo + (e.grupoAB ? ' (' + e.grupoAB + ')' : '') + ', período ' + e.periodo;
      const extra = [e.bloque ? 'bloque ' + e.bloque : '', e.familia && FAMILIA[e.familia] ? FAMILIA[e.familia] : ''].filter(Boolean).join(' · ');
      add({
        id: 'ubi:' + sym + ':el2lugar', mazo: 'ubicar', item: sym, dir: 'el2lugar', etq: 'Sin tabla',
        fr: '¿En qué grupo y período está ' + tex(sym) + ' (' + e.nombre + ')?',
        re: [det.charAt(0).toUpperCase() + det.slice(1)].concat(extra ? [extra] : [])
      });
      if (lugar[e.grupo + '/' + e.periodo].length === 1) {
        add({
          id: 'ubi:' + sym + ':lugar2el', mazo: 'ubicar', item: sym, dir: 'lugar2el', etq: 'Sin tabla',
          fr: '¿Qué elemento común está en el grupo ' + e.grupo + ' y el período ' + e.periodo + '?',
          re: [tex(sym) + ' (' + e.nombre + ')']
        });
      }
    });

    // ---- iones ----
    const nombresIon = id => {
      const n = N.nombres(id), g = [];   // g: [{ t, sis:[claves] }] con los nombres distintos
      ORD_ION.forEach(s => {
        if (!n[s]) return;
        const k = norm(n[s]), x = g.find(y => norm(y.t) === k);
        if (x) x.sis.push(s); else g.push({ t: n[s], sis: [s] });
      });
      return g;
    };
    const ionesIds = Object.keys(IO);
    const infoIon = {};
    ionesIds.forEach(id => { try { infoIon[id] = nombresIon(id); } catch (e) { infoIon[id] = []; } });
    const duenos = {};
    ionesIds.forEach(id => infoIon[id].forEach(g => { (duenos[norm(g.t)] = duenos[norm(g.t)] || new Set()).add(id); }));
    const ordIon = ionesIds.slice().sort((a, b) => (IO[b].poli ? 1 : 0) - (IO[a].poli ? 1 : 0) || ionesIds.indexOf(a) - ionesIds.indexOf(b));
    const tipoIon = id => {
      const c = IO[id].carga != null ? IO[id].carga : 0;
      return (c > 0 ? 'Catión' : 'Anión') + (IO[id].poli ? ' poliatómico' : ' monoatómico');
    };
    ordIon.forEach(id => {
      const g = infoIon[id];
      if (!g.length) return;
      add({
        id: 'ion:' + id + ':f2n', mazo: 'iones', item: id, dir: 'f2n', etq: tipoIon(id),
        fr: '¿Cómo se llama ' + tex(id) + '?',
        re: g.map(x => x.t + (g.length > 1 || x.sis[0] !== 'comun' ? ' · ' + x.sis.map(s => ETQ_SIS[s]).join(' y ') : ''))
      });
      g.forEach(x => {
        if (duenos[norm(x.t)].size !== 1) return;     // un nombre que sirve para dos iones no se pregunta al revés
        add({
          id: 'ion:' + id + ':n2f:' + x.sis[0], mazo: 'iones', item: id, dir: 'n2f', etq: tipoIon(id),
          fr: '¿Cuál es la fórmula de «' + x.t + '»?',
          re: [tex(id)]
        });
      });
    });

    // ---- nombres de compuestos ----
    const ORGANICA = new Set(['molecular', 'combustible', 'hidruro-no-metalico']);
    const gruposComp = {};
    Object.keys(CO).forEach(id => {
      const c = CO[id];
      if (c.clase === 'elemento' || c.clase === 'combustible') return;
      let n;
      try { n = N.nombres(id); } catch (e) { return; }
      let comp = {};
      try { comp = Q.parse(id).comp || {}; } catch (e) { /* sin composición */ }
      const g = [];
      ORD_COMP.forEach(s => {
        if (!n[s]) return;
        if (s === 'comun' && comp.C && ORGANICA.has(c.clase)) return;   // orgánicos: fuera de la nomenclatura inorgánica
        const k = norm(n[s]), x = g.find(y => norm(y.t) === k);
        if (x) x.sis.push(s); else g.push({ t: n[s], sis: [s] });
      });
      if (g.length) gruposComp[id] = g;
    });
    const duenosC = {};
    Object.keys(gruposComp).forEach(id => gruposComp[id].forEach(g => { (duenosC[norm(g.t)] = duenosC[norm(g.t)] || new Set()).add(id); }));
    Object.keys(gruposComp).forEach(id => {
      gruposComp[id].forEach(x => {
        const s0 = x.sis[0], acuoso = x.sis.length === 1 && s0 === 'ac';
        const sistema = x.sis.map(s => FRASE_SIS[s].replace(/^en nomenclatura /, '')).join(' y ');
        const frase = x.sis.length > 1 ? 'en nomenclatura ' + sistema : FRASE_SIS[s0];
        const formula = acuoso ? '$' + Q.ce(id, { estado: 'ac' }) + '$' : tex(id);
        add({
          id: 'nom:' + id + ':' + s0 + ':f2n', mazo: 'nombres', item: id, dir: 'f2n', etq: cap(x.sis.map(s => ETQ_SIS[s]).join(' y ')),
          fr: '¿Cómo se llama ' + formula + ' ' + frase + '?',
          re: [x.t]
        });
        if (duenosC[norm(x.t)].size === 1) {
          add({
            id: 'nom:' + id + ':' + s0 + ':n2f', mazo: 'nombres', item: id, dir: 'n2f', etq: cap(x.sis.map(s => ETQ_SIS[s]).join(' y ')),
            fr: '¿Cuál es la fórmula de «' + x.t + '» ' + frase + '?',
            re: [formula]
          });
        }
      });
    });
    return { orden: MAZOS.map(m => m.id), mazos, porId };
  }

  const API = {
    DIAS_DEF, MAX_DEF, NUEVAS_DEF, dias, inicioDia, masDias, calificar, vence, armarSesion, resumen, construirMazos,
    ruta: m => '#/tarjetas/qui' + (m ? '/' + m : '')
  };
  root.RQUI_TARJETAS = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;

  // ============================================================================================
  // Plugin de la aplicación (solo en el navegador)
  // ============================================================================================
  if (typeof window === 'undefined' || root !== window) return;
  const W = window;

  (W.RUMBO_PLUGINS = W.RUMBO_PLUGINS || []).push(function (A) {
    const SID = 'qui', S0 = A.SUBJ && A.SUBJ[SID], L = W.RFIS;
    if (!S0 || !S0.fisMode || !A.EXT.subj[SID]) {
      console.warn('Rumbo: qui-tarjetas.js necesita data-qui.js y qui-curso.js antes (la materia Química no está registrada); no hay tarjetas.');
      return;
    }
    const EXT = A.EXT.subj[SID], T = W.RUMBO_TEMARIO_QUI || {}, DD = dias(T);
    const MAXS = T.tarjetasPorSesion > 0 ? T.tarjetasPorSesion : MAX_DEF, NUEVAS = T.tarjetasNuevas >= 0 && T.tarjetasNuevas != null ? T.tarjetasNuevas : NUEVAS_DEF;
    const { esc, setView, enterView, backLink, sw, go } = A;
    const now = () => Date.now();
    const tx = s => (L && L.tex ? L.tex(s) : esc(s));
    const plural = (n, a, b) => n + ' ' + (n === 1 ? a : b);

    // ---------- Estado ----------
    const F = () => { const S = A.S; if (!S.quic) S.quic = {}; if (!S.quic.cards) S.quic.cards = {}; return S.quic; };
    let cache = null;
    const DECKS = () => (cache = cache || construirMazos({ CAT: W.RQUI_CAT, Q: W.RQUI }));
    const todas = () => { const d = DECKS(); return d.orden.reduce((a, m) => a.concat(d.mazos[m].cartas), []); };
    const resumenDe = cartas => resumen(cartas, F().cards, now(), DD);
    const pendientes = () => (A.isUnlocked(SID) && W.RQUI && W.RQUI.nom ? resumenDe(todas()).vencen : 0);
    const nuevasDe = () => (W.RQUI && W.RQUI.nom ? resumenDe(todas()).nuevas : 0);
    const relDia = ts => A.relDay(ts);

    // ---------- CSS propio (usa las variables de la app: claro y oscuro) ----------
    function css() {
      if (document.getElementById('qtj-css')) return;
      const st = document.createElement('style'); st.id = 'qtj-css';
      st.textContent = `
.qtj-card{min-height:200px;display:flex;flex-direction:column;justify-content:center;gap:16px;text-align:center;padding:28px 24px;margin:16px 0;overflow-wrap:anywhere}
.qtj-q{font-size:1.25rem;line-height:1.6;font-weight:600}
.qtj-q .katex{font-size:1.15em}
.qtj-a{border-top:1px dashed var(--line-strong);padding-top:16px;font-size:1.2rem;line-height:1.6;color:var(--text)}
.qtj-a p{margin:4px 0}
.qtj-a:focus{outline:none}
.qtj-tag{align-self:center;background:var(--qui-soft);color:var(--qui)}
.qtj-notas{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.qtj-notas .btn{flex-direction:column;gap:0;padding:8px 6px;line-height:1.25}
.qtj-notas .btn small{font-weight:400;font-size:.75rem;color:var(--muted)}
.qtj-notas .mal{border-color:var(--bad);color:var(--bad)}
.qtj-notas .bien{border-color:var(--ok);color:var(--ok)}
.qtj-stats{display:flex;gap:6px 14px;flex-wrap:wrap;font-size:.875rem;color:var(--muted);margin:6px 0 10px}
.qtj-stats b{color:var(--text)}
.hero .qtj-stats,.hero .qtj-stats b{color:inherit}
.qtj-enl{margin:16px 0 0;padding:10px 14px;border-left:4px solid var(--qui);background:var(--qui-soft);border-radius:var(--r-sm)}
@media (prefers-reduced-motion:no-preference){.qtj-a{animation:qtjIn var(--dur-panel) var(--ease-out)}@keyframes qtjIn{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}}`;
      document.head.appendChild(st);
    }

    // ---------- Resumen de mazos: #/tarjetas/qui ----------
    function vistaIndice() {
      css();
      const D = DECKS(), all = todas(), rs = resumenDe(all), cfgS = F();
      const ses = armarSesion(all, cfgS.cards, now(), { max: MAXS, nuevas: NUEVAS, intercalar: true });
      const txtProx = r => (r.vencen ? '' : r.proxima ? ' Próxima: ' + relDia(r.proxima) + '.' : '');
      const mazoHtml = id => {
        const m = D.mazos[id], r = resumenDe(m.cartas), s = armarSesion(m.cartas, cfgS.cards, now(), { max: MAXS, nuevas: NUEVAS });
        const vistas = r.total - r.nuevas, pct = r.total ? Math.round(r.dominadas / r.total * 100) : 0;
        return `<div class="card"><h3>${esc(m.titulo)}</h3><p class="muted small">${esc(m.desc)}</p>
          <div class="qtj-stats"><span><b>${r.total}</b> tarjetas</span><span><b>${r.nuevas}</b> nuevas</span><span><b>${r.vencen}</b> para hoy</span><span><b>${r.dominadas}</b> dominadas</span></div>
          <div class="bar" role="img" aria-label="${r.dominadas} de ${r.total} tarjetas dominadas"><i style="width:${pct}%"></i></div>
          <div class="row" style="margin-top:14px">${s.ids.length
            ? `<a class="btn ${s.vencidas ? 'primary' : ''}" href="${API.ruta(id)}">${s.vencidas ? 'Repasar ' + plural(s.vencidas, 'tarjeta', 'tarjetas') : 'Aprender ' + plural(s.nuevas, 'tarjeta nueva', 'tarjetas nuevas')}</a>${s.vencidas && s.nuevas ? `<span class="small muted">y ${plural(s.nuevas, 'nueva', 'nuevas')}</span>` : ''}`
            : `<span class="small muted">${vistas ? 'Nada para hoy.' + txtProx(r) : 'Mazo vacío.'}</span>`}</div></div>`;
      };
      setView(`${backLink('#/materia/' + SID, esc(S0.name))}<h1>${sw(S0)}Tarjetas de memoria</h1>
        <p class="sub">Lo que hay que saber de memoria, sin tabla ni apuntes: estados de oxidación, iones, nombres y ubicación de los elementos comunes. Las tarjetas vuelven a los ${DD.join(', ')} días si las sabes, y mañana si las fallas.</p>
        <div class="card hero" style="margin-bottom:16px"><h3>Tarjetas de hoy</h3>
          <div class="qtj-stats" style="color:inherit"><span><b>${rs.vencen}</b> para repasar</span><span><b>${rs.nuevas}</b> nuevas por aprender</span><span><b>${rs.dominadas}</b> dominadas de ${rs.total}</span></div>
          ${ses.ids.length ? `<a class="btn light" href="${API.ruta('hoy')}">Empezar la tanda de hoy (${plural(ses.ids.length, 'tarjeta', 'tarjetas')})</a>` : `<p>No hay nada pendiente.${txtProx(rs)}</p>`}</div>
        <h2>Mazos</h2><div class="grid g2">${D.orden.map(mazoHtml).join('')}</div>
        <p class="small muted" style="margin-top:16px">Tú calificas cada tarjeta: «La sabía» la manda más lejos (1, 3, 7 y 14 días), «Difícil» repite el mismo intervalo y «Otra vez» la reinicia. Las tarjetas salen del catálogo de Rumbo: no hay nada escrito a mano.</p>`);
      enterView();
    }

    // ---------- Sesión de estudio ----------
    function vistaSesion(mazoId) {
      css();
      const D = DECKS(), hoy = mazoId === 'hoy';
      if (!hoy && !D.mazos[mazoId]) return go(API.ruta());
      const cartas = hoy ? todas() : D.mazos[mazoId].cartas, titulo = hoy ? 'Tarjetas de hoy' : D.mazos[mazoId].titulo;
      const plan = armarSesion(cartas, F().cards, now(), { max: MAXS, nuevas: NUEVAS, rng: Math.random, intercalar: hoy });
      const sesion = { cola: plan.ids.slice(), i: 0, visto: new Set(), notas: { bien: 0, dificil: 0, mal: 0 }, total: plan.ids.length, mostrada: false };
      if (!sesion.total) { setView(`${backLink(API.ruta(), 'Tarjetas')}<h1>${esc(titulo)}</h1><div class="card empty">No hay tarjetas para hoy en este mazo. Vuelve mañana o prueba otro mazo.</div>`); enterView(); return; }

      const onKey = e => {
        if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || '')) return;
        if (!A.app().querySelector('.qtj-card')) return;
        if (!sesion.mostrada && (e.key === ' ' || e.key === 'Enter') && !(e.target && e.target.closest && e.target.closest('a,button'))) { e.preventDefault(); mostrar(); }
        else if (sesion.mostrada && (e.key === '1' || e.key === '2' || e.key === '3')) { e.preventDefault(); calificarActual(['mal', 'dificil', 'bien'][+e.key - 1]); }
      };
      document.addEventListener('keydown', onKey);
      A.setCleanup(() => document.removeEventListener('keydown', onKey));

      const actual = () => D.porId[sesion.cola[sesion.i]];
      function dibujar(foco) {
        if (sesion.i >= sesion.cola.length) return fin();
        const c = actual(), k = Math.min(sesion.i + 1, sesion.cola.length), n = sesion.cola.length, rep = sesion.visto.has(c.id);
        const hecho = Math.round(sesion.i / n * 100);
        setView(`${backLink(API.ruta(), 'Tarjetas')}<h1>${esc(titulo)}</h1>
          <p class="sub" style="margin-bottom:8px">Tarjeta ${k} de ${n}${rep ? ' · otra vez, para fijarla' : ''}</p>
          <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${hecho}" aria-label="Avance de la tanda"><i style="width:${hecho}%"></i></div>
          <div class="card qtj-card"><span class="tag qtj-tag">${esc(c.etq)}</span><div class="qtj-q">${tx(c.fr)}</div>
            ${sesion.mostrada ? `<div class="qtj-a" id="qtjAns" tabindex="-1" role="status">${c.re.map(r => `<p>${tx(r)}</p>`).join('')}</div>` : ''}</div>
          ${sesion.mostrada
            ? `<div class="qtj-notas"><button class="btn mal" id="qtjMal" data-n="mal">Otra vez<small>mañana · tecla 1</small></button><button class="btn" id="qtjDif" data-n="dificil">Difícil<small>mismo intervalo · tecla 2</small></button><button class="btn bien" id="qtjBien" data-n="bien">La sabía<small>más adelante · tecla 3</small></button></div>`
            : `<div class="row"><button class="btn primary" id="qtjShow">Mostrar respuesta</button><span class="small muted">o pulsa Espacio</span></div>`}
          <p class="small muted" style="margin-top:14px">Piensa tu respuesta antes de mostrarla. Si dudaste, califícala «Difícil» o «Otra vez»: ahí está la ganancia.</p>`);
        const s = document.getElementById('qtjShow'); if (s) { s.onclick = mostrar; if (foco !== false) s.focus({ preventScroll: true }); }
        A.app().querySelectorAll('[data-n]').forEach(b => b.onclick = () => calificarActual(b.dataset.n));
        const ans = document.getElementById('qtjAns'); if (ans && foco !== false) ans.focus({ preventScroll: true });
      }
      function mostrar() { if (sesion.mostrada) return; sesion.mostrada = true; dibujar(); }
      function calificarActual(nota) {
        if (!sesion.mostrada) return;
        const c = actual(); if (!c) return;
        if (!sesion.visto.has(c.id)) {       // el estado se actualiza solo la primera vez que sale en la sesión
          const f = F(); f.cards[c.id] = calificar(f.cards[c.id], nota, now(), DD);
          sesion.notas[nota]++; A.save();
        }
        const primera = !sesion.visto.has(c.id);
        sesion.visto.add(c.id);
        if (nota === 'mal' && primera) sesion.cola.push(c.id);     // una vez más al final, solo para fijarla
        sesion.i++; sesion.mostrada = false; dibujar(); A.toQuestion();
      }
      function fin() {
        const r = resumenDe(cartas), n = sesion.notas, ses2 = armarSesion(cartas, F().cards, now(), { max: MAXS, nuevas: NUEVAS, intercalar: hoy });
        const prox = r.proxima ? `<p class="muted">Lo que vence después: ${relDia(r.proxima)}.</p>` : '';
        setView(`<h1>Tanda terminada</h1><p class="sub">${esc(titulo)} · ${plural(sesion.total, 'tarjeta', 'tarjetas')}</p>
          <div class="card unlocked"><div class="qtj-stats" style="font-size:1rem"><span><b>${n.bien}</b> la sabías</span><span><b>${n.dificil}</b> difíciles</span><span><b>${n.mal}</b> otra vez</span></div>
            <p class="muted">${n.mal ? 'Las que fallaste vuelven mañana; las difíciles, a su mismo intervalo.' : 'Cada tarjeta que sabías vuelve en más días: 1, 3, 7 y luego 14.'}</p>${prox}</div>
          <div class="row" style="margin-top:16px">${ses2.ids.length ? `<a class="btn primary" href="${API.ruta(mazoId)}">Otra tanda (${plural(ses2.ids.length, 'tarjeta', 'tarjetas')})</a>` : ''}<a class="btn" href="${API.ruta()}">Mazos</a><a class="btn" href="#/materia/${SID}">${esc(S0.name)}</a></div>`);
        enterView();
      }
      dibujar(false);
      enterView();
    }

    // ---------- Ruta ----------
    const rutaPropia = mazo => {
      if (!W.RQUI || !W.RQUI.nom || !W.RQUI_CAT || !W.RQUI_CAT.elementos) {
        setView(`${backLink('#/materia/' + SID, esc(S0.name))}<h1>Tarjetas de memoria</h1><div class="card empty">Falta el catálogo de Química (qui-cat-*.js, qui-motor.js y qui-nomen.js) para generar las tarjetas.</div>`); return;
      }
      if (!A.isUnlocked(SID)) return A.lockedSubject(SID);
      return mazo ? vistaSesion(mazo) : vistaIndice();
    };
    // Otras materias podrían tener sus tarjetas: routes.tarjetas.mat[sid](mazo)
    const prev = A.routes.tarjetas && A.routes.tarjetas.mat;
    const mat = prev || {};
    mat[SID] = rutaPropia;
    if (!prev) {
      A.routes.tarjetas = function (sid, mazo) {
        const f = A.routes.tarjetas.mat[sid || SID];
        return f ? f(mazo) : go('#/hoy');
      };
      A.routes.tarjetas.mat = mat;
    }

    // ---------- Integración con curso.js: Hoy, Repasos, página de la materia y teoría ----------
    const enlaceHtml = () => {
      const v = pendientes(), nv = nuevasDe();
      return `<div class="card" id="qtjEnlace" style="margin-bottom:16px"><h3>Tarjetas de memoria</h3><p class="muted small">Estados de oxidación, iones, nombres y ubicación de elementos, con repetición espaciada (${DD.join(', ')} días). ${v ? `<b>${plural(v, 'tarjeta', 'tarjetas')} para hoy.</b>` : nv ? 'Nada vencido; hay tarjetas nuevas por aprender.' : 'Nada pendiente.'}</p><a class="btn ${v ? 'primary' : ''}" href="${API.ruta()}">Ir a las tarjetas</a></div>`;
    };
    API.enlaceHtml = enlaceHtml;
    API.pendientes = pendientes;
    API.mazos = () => DECKS();
    API.estado = () => F().cards;

    const hoyOrig = EXT.hoyCards;
    EXT.hoyCards = canPrimary => {
      const base = hoyOrig ? hoyOrig(canPrimary) : [];
      if (!A.isUnlocked(SID) || !W.RQUI || !W.RQUI.nom) return base;
      const r = resumenDe(todas());
      if (!r.vencen && r.nuevas !== r.total) return base;      // nada que repasar (y ya empezó): no ocupa lugar en Hoy
      const prim = canPrimary && !base.some(h => /btn primary/.test(h));
      const [titulo, texto, btn] = r.vencen
        ? [`Tarjetas de memoria: ${plural(r.vencen, 'para repasar', 'para repasar')}`, 'Estados de oxidación, iones, nombres y ubicación. Cinco minutos hoy evitan olvidar mañana.', 'Repasar tarjetas']
        : ['Empieza tus tarjetas de memoria', 'Lo que se memoriza (estados de oxidación, iones, nombres, ubicación de elementos) se aprende mejor en tandas cortas y repetidas.', 'Empezar'];
      return base.concat([`<div class="card mission" data-k="tarjetas"><h3>${titulo}</h3><p class="meta">${sw(S0)}${esc(S0.name)} · Repetición espaciada</p><p class="muted small">${texto}</p><a class="btn ${prim ? 'primary' : ''}" href="${API.ruta(r.vencen ? 'hoy' : '')}">${btn}</a></div>`]);
    };

    const dueOrig = EXT.dueCount;
    EXT.dueCount = () => (dueOrig ? dueOrig() : 0) + pendientes();

    const repOrig = EXT.repasosExtra;
    EXT.repasosExtra = () => {
      const base = repOrig ? repOrig() : '';
      if (!A.isUnlocked(SID) || !W.RQUI || !W.RQUI.nom) return base;
      const r = resumenDe(todas());
      return base + `<h2>${esc(S0.name)}: tarjetas de memoria</h2><div class="card"><p class="small muted">Oxidación, iones, nomenclatura y ubicación de elementos. Vuelven a los ${DD.join(', ')} días si las sabes.</p>
        <p>${r.vencen ? `<b>${plural(r.vencen, 'tarjeta', 'tarjetas')} para hoy.</b>` : r.proxima ? `Nada para hoy. Próxima: ${relDia(r.proxima)}.` : 'Todavía no empiezas.'} <span class="small muted">${r.dominadas} de ${r.total} dominadas.</span></p>
        <a class="btn ${r.vencen ? 'primary' : ''}" href="${API.ruta(r.vencen ? 'hoy' : '')}">${r.vencen ? 'Repasar tarjetas' : 'Ver tarjetas'}</a></div>`;
    };

    // La página de la materia: se agrega el enlace si qui-curso.js no puso uno propio.
    const matOrig = EXT.materia;
    EXT.materia = sid => {
      const r = matOrig ? matOrig(sid) : undefined;
      try {
        const app = A.app();
        if (A.isUnlocked(SID) && W.RQUI && W.RQUI.nom && app && !app.querySelector('a[href^="#/tarjetas/qui"]')) {
          const h1 = app.querySelector('h1'), sub = h1 && h1.nextElementSibling;
          const ref = sub && sub.classList.contains('sub') ? sub : h1;
          if (ref) ref.insertAdjacentHTML('afterend', enlaceHtml());
          else app.insertAdjacentHTML('afterbegin', enlaceHtml());
        }
      } catch (e) { console.warn('Rumbo: no se pudo agregar el enlace de tarjetas', e); }
      return r;
    };

    // Teoría de qu03 (ubicación) y qu23 (oxidación, iones, nombres): enlace a su mazo, una sola vez.
    const ENL = {
      qu03: [['ubicar', 'la ubicación de los elementos comunes sin tabla']],
      qu23: [['oxidacion', 'los estados de oxidación'], ['iones', 'los iones y sus nombres'], ['nombres', 'los nombres de los compuestos']]
    };
    Object.keys(ENL).forEach(tid => {
      const t = A.TOPIC[tid];
      if (!t || t.pending || typeof t.teoria !== 'string' || t.teoria.indexOf('qtj-enl') >= 0) return;
      t.teoria += `<p class="qtj-enl"><b>Tarjetas de memoria.</b> Esto se memoriza mejor con repetición espaciada: practica ${ENL[tid].map(([m, d]) => `<a href="${API.ruta(m)}">${d}</a>`).join(', ')}.</p>`;
    });
    css();
  });
})(typeof window !== 'undefined' ? window : globalThis);
