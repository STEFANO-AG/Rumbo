/* Rumbo · Editores de respuesta abierta de Química (window.RQUI_ED) — diseño §7 · subtarea T08.
 *
 * Cada editor es un objeto  RQUI_ED[tipo] = { html, bind, ready, check, yours, answer, correcto }  que encaja con el
 * cfg.open de RumboCurso (curso.js):
 *   html(st, q)                  → HTML del editor (st = estado de la sesión; el editor guarda lo suyo en st.ed)
 *   bind(root, st, q, upd, redraw) → conecta los eventos (upd() = "cambió algo", redraw() = volver a dibujar la pantalla)
 *   ready(st, q)                 → bool: ya hay algo que comprobar
 *   check(q, st)                 → { ok, msg, mis }   (PURA: no toca el DOM; se prueba en node)
 *   yours(st, q)                 → "$TeX$" con lo que escribió el estudiante (revisión del examen)
 *   answer(q)                    → HTML de la respuesta correcta (se muestra al fallar)
 *   correcto(q)                  → st con la respuesta correcta (para pruebas y para generadores)
 * `q.ans = { t: tipo, … }` (ver §7). Tipos: num · formula · nombre · config · orbitales · coef · lewis.
 * RQUI_ED.dispatch = { can, html, bind, ready, check, yours, answer }  ← lo que qui-curso.js pone en cfg.open.
 *
 * Forma de st.ed por tipo (lo que usan las pruebas):
 *   num { v:'2,5', u:'mol' } · formula { f:'SO4^2-' } · nombre { n:'ácido sulfúrico' } · config { c:'1s2 2s2 2p6' }
 *   orbitales { orb:{ '2p':[['↑'],['↑'],[]] } } · coef { cf:['2','','2'] } · lewis { lw:{ b:{'0-1':2}, l:[2,2], p:[0,0] } }
 * Requiere (en este orden en index.html): katex(+mhchem), fis-motor.js, temario-qui.js, qui-cat-*.js, qui-motor.js,
 * qui-nomen.js, qui-estructura.js. Los check funcionan sin DOM ni KaTeX.
 */
(function () {
  'use strict';
  const W = window;
  const ED = W.RQUI_ED = W.RQUI_ED || {};
  const RQ = () => W.RQUI, EST = () => W.RQUI.est, NOM = () => W.RQUI.nom;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const km = (t, d) => (W.RFIS && W.RFIS.km ? W.RFIS.km(t, d) : '<code class="tex-raw">' + esc(t) + '</code>');
  const mtex = s => (W.RFIS && W.RFIS.tex ? W.RFIS.tex(s) : esc(s));
  const TOL = () => { const T = W.RUMBO_TEMARIO_QUI; return T && T.tolerancia > 0 ? T.tolerancia : 0.02; };
  const S = st => (st && st.ed ? st.ed : st || {});          // estado del editor (st.ed; también se acepta un objeto plano)
  const W_ED = st => (st.ed || (st.ed = {}));                // para escribir
  const off = st => (st && st.checked ? ' disabled' : '');
  const norm = s => String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
  const R = (ok, msg, mis) => ({ ok: !!ok, msg: msg || '', mis: mis || null });
  const ce = s => '\\ce{' + s + '}';
  const NOMBRE_SIST = { sis: 'sistemática', stock: 'Stock', trad: 'tradicional' };
  const ident = x => (Array.isArray(x) ? x[0] : x && typeof x === 'object' ? x.id : x);
  const prev = (inner, extra) => `<div class="qe-prev${extra ? ' ' + extra : ''}" role="img" aria-label="Vista previa de lo que escribes">${inner}</div>`;
  const placeholder = '<span class="qe-ph">Aquí verás lo que escribes</span>';

  // ======================================================================================
  //  Unidades (para el editor numérico): dimensión + factor, con prefijos y exponentes
  // ======================================================================================
  const PREF = { k: 1e3, d: 1e-1, c: 1e-2, m: 1e-3, 'µ': 1e-6, u: 1e-6, n: 1e-9, p: 1e-12 };
  const atm = [{ Pa: 1 }, 101325];
  const BASE = {
    g: [{ g: 1 }, 1], mol: [{ mol: 1 }, 1], L: [{ m: 3 }, 1e-3], l: [{ m: 3 }, 1e-3], J: [{ J: 1 }, 1], cal: [{ J: 1 }, 4.184],
    K: [{ K: 1 }, 1], s: [{ s: 1 }, 1], min: [{ s: 1 }, 60], h: [{ s: 1 }, 3600], m: [{ m: 1 }, 1], Pa: [{ Pa: 1 }, 1],
    atm, mmHg: [{ Pa: 1 }, 101325 / 760], torr: [{ Pa: 1 }, 101325 / 760], '%': [{ '%': 1 }, 1], M: [{ mol: 1, m: -3 }, 1000],
    'Å': [{ m: 1 }, 1e-10], '°C': [{ '°C': 1 }, 1], 'ºC': [{ '°C': 1 }, 1]
  };
  const PALABRAS = { gramo: 'g', gramos: 'g', litro: 'L', litros: 'L', mol: 'mol', moles: 'mol', mililitro: 'mL', mililitros: 'mL', kilogramo: 'kg', kilogramos: 'kg',
    miligramo: 'mg', miligramos: 'mg', julio: 'J', julios: 'J', kilojulio: 'kJ', kilojulios: 'kJ', kelvin: 'K', 'g/mol': 'g/mol' };
  function limpiaU(u) {
    return String(u == null ? '' : u).replace(/\\(?:mathrm|text|textrm|rm)\s*\{([^}]*)\}/g, '$1').replace(/\\cdot|\\,|\\;|\\ |~|·|\*/g, ' ')
      .replace(/\\%/g, '%').replace(/\\mu\s*/g, 'µ').replace(/μ/g, 'µ').replace(/[{}()]/g, '').replace(/\^/g, '').replace(/⁻¹/g, '-1').replace(/⁻²/g, '-2')
      .replace(/²/g, '2').replace(/³/g, '3').replace(/\s*\/\s*/g, '/').replace(/\s+/g, ' ').trim();
  }
  // "g/mol" → { dims:{g:1,mol:-1}, f:1 } · "mL" → { dims:{m:3}, f:1e-6 } · palabras (átomos, moléculas) → dimensión propia · null si no se entiende
  function parseU(raw) {
    let s = limpiaU(raw);
    if (!s) return null;
    const p0 = PALABRAS[norm(s)]; if (p0) s = p0;
    const dims = {}; let f = 1;
    const parts = s.split('/');
    for (let pi = 0; pi < parts.length; pi++) {
      const sign = pi === 0 ? 1 : -1;
      for (const tok of parts[pi].split(' ').filter(Boolean)) {
        const m = /^(.+?)(-?\d+)?$/.exec(tok);
        if (!m) return palabra(s);
        const body = m[1], ex = m[2] ? parseInt(m[2], 10) : 1;
        let b = BASE[body], pf = 1;
        if (!b && body.length > 1 && PREF[body[0]] && BASE[body.slice(1)] && !(body[0] === 'u' && body.slice(1).length === 0)) { b = BASE[body.slice(1)]; pf = PREF[body[0]]; }
        if (!b) return palabra(s);
        for (const k in b[0]) { dims[k] = (dims[k] || 0) + b[0][k] * ex * sign; }
        f *= Math.pow(b[1] * pf, ex * sign);
      }
    }
    for (const k in dims) if (!dims[k]) delete dims[k];
    return { dims, f };
  }
  // Unidades "de conteo": átomos, moléculas, iones, partículas… (se comparan como palabra, sin plural ni tildes)
  function palabra(s) {
    const n = norm(s).replace(/\b(\w+?)ones\b/g, '$1on').replace(/\b(\w+?)dades\b/g, '$1dad').replace(/\b(\w{3,}?)s\b/g, '$1');
    return /^[a-z ]{3,}$/.test(n) ? { dims: { ['w:' + n]: 1 }, f: 1 } : null;
  }
  const mismaDim = (a, b) => { const ka = Object.keys(a), kb = Object.keys(b); return ka.length === kb.length && ka.every(k => a[k] === b[k]); };
  // TeX de la unidad tal como la escribió el estudiante (vista previa)
  function unitTex(u) {
    let s = String(u == null ? '' : u).trim();
    if (!s) return '';
    s = s.replace(/[^A-Za-zµμÅ°º%/\s\d\-^·*.,áéíóúüñÁÉÍÓÚÜÑ⁻¹²³]/g, '').replace(/⁻¹/g, '^-1').replace(/²/g, '^2').replace(/³/g, '^3').replace(/μ/g, 'µ');
    if (/[áéíóúüñÁÉÍÓÚÜÑ]/.test(s)) return '\\text{' + s + '}';
    s = s.replace(/%/g, '\\%').replace(/[·*]/g, '\\cdot ').replace(/\^\{?(-?\d+)\}?/g, '^{$1}').replace(/([A-Za-zµÅ°º])(-?\d+)/g, '$1^{$2}');
    return '\\mathrm{' + s.replace(/\s+/g, '\\,') + '}';
  }
  function numTex(v) {
    let s = String(v == null ? '' : v).trim().replace(/[−–]/g, '-');
    if (!s) return '';
    const m = s.match(/^(.*?)\s*(?:[eE]|[x×·*]\s*10\^?)\s*\{?\(?([+-]?\d+)\)?\}?$/);
    let man = s, ex = null;
    if (m) { man = m[1]; ex = m[2]; }
    if (!/^[+-]?[\d.,\s]*$/.test(man) || (man === '' && ex == null)) return null;
    man = man.replace(/\s/g, '').replace(/[.,]/g, '{,}');
    return (man === '' ? '1' : man) + (ex != null ? '\\times 10^{' + ex.replace(/^\+/, '') + '}' : '');
  }
  const numPlain = x => String(x).replace('.', ',');

  // ======================================================================================
  //  num · número con unidad (±2 %)
  // ======================================================================================
  ED.num = {
    html(st, q) {
      const e = S(st), v = e.v != null ? e.v : st.val || '', u = e.u != null ? e.u : st.unit || '', needU = !!(q.ans && q.ans.u);
      return `<div class="qe qe-num" data-qe="num">${st.checked ? '' : `<p class="qe-help">Escribe el número (con coma o punto; también sirve <b>6,02e23</b>)${needU ? ' y la unidad (por ejemplo <b>g/mol</b>, <b>mol</b>, <b>mL</b>)' : ''}.</p>`}
        <div class="qe-row"><label class="vh" for="qe-v">Tu resultado</label><input class="qe-in qe-v" id="qe-v" inputmode="decimal" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Número" value="${esc(v)}"${off(st)}>
        ${needU ? `<label class="vh" for="qe-u">Unidad</label><input class="qe-in qe-u" id="qe-u" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Unidad" value="${esc(u)}"${off(st)}>` : ''}</div>
        ${prev(numPrev(v, u), 'qe-prev-s')}</div>`;
    },
    bind(root, st, q, upd) {
      const box = root.querySelector('.qe-num'); if (!box) return;
      const iv = box.querySelector('.qe-v'), iu = box.querySelector('.qe-u'), pv = box.querySelector('.qe-prev');
      const go = () => { const e = W_ED(st); e.v = iv.value; e.u = iu ? iu.value : ''; st.val = e.v; st.unit = e.u; pv.innerHTML = numPrev(e.v, e.u); upd(); };
      if (iv) iv.oninput = go; if (iu) iu.oninput = go;
      noKeys(box);
    },
    ready(st, q) { const e = S(st), v = e.v != null ? e.v : st.val, u = e.u != null ? e.u : st.unit; return !!String(v || '').trim() && (!(q && q.ans && q.ans.u) || !!String(u || '').trim()); },
    check(q, st) {
      const e = S(st), a = q.ans, vs = e.v != null ? e.v : st.val, us = e.u != null ? e.u : st.unit;
      const v = RQ().numUsuario(vs);
      if (!isFinite(v)) return R(false, 'No entendí el número. Escríbelo con coma o punto decimal, por ejemplo 6,0 (o 6,02e23).');
      const near = (x, y) => Math.abs(x - y) <= TOL() * Math.abs(y) + 1e-12;
      const want = a.u ? '$' + unitTex(limpiaU(a.u) || a.u) + '$' : '';
      let val = v, conv = false;
      if (a.u) {
        if (!String(us || '').trim()) return R(false, 'Falta la unidad.');
        const ua = parseU(a.u), uu = parseU(us);
        if (!uu) return R(false, 'No reconozco la unidad «' + String(us).trim() + '». Usa símbolos como g, mol, L, mL, g/mol, mol/L.');
        if (!ua || !mismaDim(ua.dims, uu.dims)) return R(false, (ua && near(v, a.v) ? 'El número está bien, pero la unidad no. ' : '') + 'La respuesta va en ' + want + '.');
        val = v * uu.f / ua.f; conv = Math.abs(uu.f / ua.f - 1) > 1e-9;
      }
      if (near(val, a.v)) return R(true, conv ? 'Correcto (con el cambio de unidad).' : '');
      // ¿coincide con un distractor? Así se detecta el error típico también en la respuesta abierta.
      const vals = q.vals || [], i = vals.findIndex((x, k) => k !== q.c && x != null && near(val, x));
      if (i >= 0) return R(false, '', (q.mis || [])[i] || null);
      const r = val / a.v;
      if (isFinite(r) && (near(r, 1000) || near(r, 0.001)) && !conv) return R(false, 'Revisa el prefijo de la unidad: el valor difiere en un factor de mil.', 'e-prefijo');
      return R(false, '');
    },
    yours(st, q) { const e = S(st), v = e.v != null ? e.v : st.val, u = e.u != null ? e.u : st.unit, nt = numTex(v); return '$' + (nt == null ? '\\text{?}' : nt) + (u ? '\\ ' + unitTex(u) : '') + '$'; },
    answer(q) { return mtex('$' + ansTex(q.ans) + '$'); },
    correcto(q) { return { ed: { v: numPlain(q.ans.v), u: q.ans.u ? limpiaU(q.ans.u) : '' } }; }
  };
  function ansTex(a) {
    const R_ = RQ(), x = a.v, abs = Math.abs(x);
    const n = abs !== 0 && (abs >= 1e6 || abs < 1e-3) ? R_.sci(x, a.sig || 3) : a.sig ? R_.ns(x, a.sig) : R_.n(x);
    return n + (a.u ? '\\ ' + unitTex(limpiaU(a.u) || a.u) : '');
  }
  function numPrev(v, u) {
    if (!String(v || '').trim() && !String(u || '').trim()) return placeholder;
    const nt = numTex(v);
    if (nt == null) return '<span class="qe-warn">Todavía no entiendo ese número.</span>';
    return km((nt || '\\ ') + (u ? '\\ ' + unitTex(u) : ''));
  }

  // ======================================================================================
  //  formula · fórmula química con vista previa mhchem
  // ======================================================================================
  const SUBS = '₀₁₂₃₄₅₆₇₈₉', SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  // Lee lo escrito: "H2SO4", "SO4^2-", "Fe+3", "Fe3+", "NH4+", "Ca(OH)2", "CuSO4*5H2O", "SO₄²⁻".
  // → { src: forma canónica para RQUI.parse y \ce, alt: otra lectura posible ("SO42-" como SO4^2-) }
  function leerF(raw) {
    let s = String(raw == null ? '' : raw).replace(/\$/g, '');
    s = s.replace(/[₀-₉]/g, c => SUBS.indexOf(c));
    s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/g, m => '^' + m.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => SUPS.indexOf(c)).replace(/⁺/g, '+').replace(/⁻/g, '-'));
    s = s.replace(/[−–—‐]/g, '-').replace(/[·•∙.]/g, '*').replace(/\s+/g, '');
    let src = s, alt = null, m;
    if (s.includes('^')) src = s.replace(/\^$/, '');
    else if ((m = s.match(/^(.*[A-Za-z)\]])([+-])(\d)$/))) src = m[1] + '^' + m[3] + m[2];                 // Fe+3
    else if ((m = s.match(/^(.*[A-Za-z0-9)\]])([+-])$/))) {
      const body = m[1], sign = m[2], d = body.match(/^([A-Z][a-z]?)(\d)$/);
      if (d) src = d[1] + '^' + d[2] + sign;                                                                // Fe3+, O2-
      else {
        src = body + '^' + sign;                                                                          // NH4+, Cl-, H2PO4-
        const e = body.match(/^(.*[A-Za-z)\]\d])(\d)$/);
        if (e) alt = e[1] + '^' + e[2] + sign;                                                            // SO42- ≈ SO4^2-
      }
    }
    return { src, alt };
  }
  function msgFormula(err) {
    const t = String(err && err.message || err);
    let m;
    if ((m = /Símbolo desconocido "([^"]+)"/.exec(t))) return 'No reconozco el símbolo «' + m[1] + '». Cada símbolo empieza con mayúscula: H, Na, Cl.';
    if ((m = /Carácter inesperado "([^"]+)"/.exec(t))) return /^\d$/.test(m[1]) ? 'Aquí va solo la fórmula, sin coeficiente delante.' : /^[a-z]$/.test(m[1]) ? 'Cada símbolo empieza con mayúscula (H, Na, Cl) y la segunda letra va en minúscula.' : 'Hay un carácter que no entiendo: «' + m[1] + '».';
    if (/paréntesis/i.test(t)) return 'Revisa los paréntesis: cada ( necesita su ).';
    if (/Carga mal/.test(t)) return 'La carga se escribe con ^, por ejemplo SO4^2- o Fe^3+.';
    return 'Todavía no se entiende esta fórmula.';
  }
  const compIgual = (a, b) => { const ka = Object.keys(a), kb = Object.keys(b); return ka.length === kb.length && ka.every(k => a[k] === b[k]); };
  function formPrev(raw) {
    if (!String(raw || '').trim()) return placeholder;
    const { src } = leerF(raw);
    let warn = '';
    try { RQ().parse(src); } catch (e) { warn = `<div class="qe-warn">${esc(msgFormula(e))}</div>`; }
    return km(ce(src)) + warn;
  }
  ED.formula = {
    html(st, q) {
      const f = S(st).f || '';
      return `<div class="qe qe-form" data-qe="formula">${st.checked ? '' : `<p class="qe-help">Escribe la fórmula con números normales: <code>H2SO4</code>, <code>Ca(OH)2</code>. Las cargas van con ^: <code>SO4^2-</code>, <code>Fe^3+</code>. Abajo ves cómo queda.</p>`}
        <label class="vh" for="qe-f">Fórmula</label><input class="qe-in qe-f" id="qe-f" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Fórmula" value="${esc(f)}"${off(st)}>
        ${st.checked ? '' : `<div class="qe-chips" role="group" aria-label="Símbolos útiles">${['(', ')', '^', '+', '-', '*'].map(c => `<button type="button" class="qe-chip" data-ins="${c}" aria-label="${{ '(': 'abrir paréntesis', ')': 'cerrar paréntesis', '^': 'superíndice (carga)', '+': 'más', '-': 'menos', '*': 'punto de hidratación' }[c]}">${c === '*' ? '·' : c === '-' ? '−' : c}</button>`).join('')}</div>`}
        ${prev(formPrev(f))}</div>`;
    },
    bind(root, st, q, upd) {
      const box = root.querySelector('.qe-form'); if (!box) return;
      const inp = box.querySelector('.qe-f'), pv = box.querySelector('.qe-prev');
      const go = () => { W_ED(st).f = inp.value; st.val = inp.value; pv.innerHTML = formPrev(inp.value); upd(); };
      inp.oninput = go;
      box.querySelectorAll('[data-ins]').forEach(b => {
        b.onmousedown = e => e.preventDefault();      // no quitar el foco del campo
        b.onclick = () => {
          const a = inp.selectionStart == null ? inp.value.length : inp.selectionStart, z = inp.selectionEnd == null ? a : inp.selectionEnd;
          inp.value = inp.value.slice(0, a) + b.dataset.ins + inp.value.slice(z);
          inp.focus(); inp.setSelectionRange(a + 1, a + 1); go();
        };
      });
      noKeys(box);
    },
    ready(st) { return !!String(S(st).f || '').trim(); },
    check(q, st) {
      const Q = RQ(), id = q.ans.id, raw = S(st).f;
      let u;
      const L = leerF(raw);
      try { u = Q.parse(L.src); } catch (e) { return R(false, msgFormula(e)); }
      const t = Q.parse(id);
      const ok = compIgual(u.comp, t.comp) && (u.carga || 0) === (t.carga || 0);
      if (ok) {
        const usual = id.replace(/\*/g, '*');
        return R(true, norm(L.src) === norm(usual) ? '' : 'Correcto. La forma usual de escribirla es $' + ce(id) + '$.');
      }
      // La lectura alternativa ("SO42-" → SO4^2-) acierta: se avisa de cómo escribir la carga, pero no cuenta.
      if (L.alt) { try { const a = Q.parse(L.alt); if (compIgual(a.comp, t.comp) && (a.carga || 0) === (t.carga || 0)) return R(false, 'Casi: en «' + String(raw).trim() + '» el último número se lee como subíndice. La carga se escribe con ^, por ejemplo SO4^2-.'); } catch (e) { /* sin alternativa */ } }
      if (compIgual(u.comp, t.comp)) {
        if ((t.carga || 0) !== 0 && !u.carga) return R(false, 'Los átomos están bien, pero falta la carga del ion.', 'e-carga-al-armar');
        if ((t.carga || 0) === 0 && u.carga) return R(false, 'Los átomos están bien, pero esta sustancia es neutra: no lleva carga.', 'e-carga-al-armar');
        return R(false, 'Los átomos están bien, pero la carga no es la correcta.', 'e-carga-al-armar');
      }
      const els = Object.keys(t.comp);
      if (els.length === 1 && Object.keys(u.comp).length === 1 && u.comp[els[0]] != null && t.comp[els[0]] > 1 && u.comp[els[0]] < t.comp[els[0]]) return R(false, 'Recuerda cómo existe este elemento en la naturaleza.', 'e-o-vs-o2');
      const eu = Object.keys(u.comp).sort().join(), et = Object.keys(t.comp).sort().join();
      if (eu === et) {
        const iones = NOM() && NOM().iones ? (() => { try { return NOM().iones(id); } catch (e) { return null; } })() : null;
        const hid = t.hidrato && !u.hidrato ? ' ¿Falta el agua de hidratación?' : '';
        return R(false, 'Tienes los elementos correctos, pero revisa los subíndices.' + hid, iones && iones.length > 1 ? 'e-carga-al-armar' : null);
      }
      return R(false, 'Revisa los elementos de la fórmula.');
    },
    yours(st) { const raw = S(st).f; if (!String(raw || '').trim()) return ''; return '$' + ce(leerF(raw).src) + '$'; },
    answer(q) { return mtex('$' + RQ().ce(q.ans.id) + '$'); },
    correcto(q) { return { ed: { f: q.ans.id } }; }
  };

  // ======================================================================================
  //  nombre · nombre de la sustancia (cualquier sistema salvo que se pida uno)
  // ======================================================================================
  ED.nombre = {
    html(st, q) {
      const n = S(st).n || '', sis = q.ans && q.ans.sistema;
      return `<div class="qe qe-nom" data-qe="nombre">${st.checked ? '' : `<p class="qe-help">Escribe el nombre completo${sis ? ' en el sistema <b>' + (NOMBRE_SIST[sis] || sis) + '</b>' : ' (vale cualquier sistema de nomenclatura)'}. Las mayúsculas, las tildes y los espacios de más no importan.</p>`}
        <label class="vh" for="qe-n">Nombre</label><input class="qe-in qe-n" id="qe-n" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Nombre" value="${esc(n)}"${off(st)}></div>`;
    },
    bind(root, st, q, upd) {
      const box = root.querySelector('.qe-nom'); if (!box) return;
      const inp = box.querySelector('.qe-n');
      inp.oninput = () => { W_ED(st).n = inp.value; st.val = inp.value; upd(); };
      noKeys(box);
    },
    ready(st) { return !!String(S(st).n || '').trim(); },
    check(q, st) {
      const N = NOM(), id = q.ans.id, sis = q.ans.sistema || null, txt = S(st).n;
      if (N.coincide(id, txt, sis)) return R(true, '');
      const lbl = s => NOMBRE_SIST[s] || (N.ETIQUETAS && N.ETIQUETAS[s]) || s;
      if (sis && N.coincide(id, txt)) return R(false, 'Ese nombre es correcto, pero se pide el nombre en el sistema ' + lbl(sis) + '.');
      let mis = null;
      const dis = (() => { try { return N.distractores(id, sis || undefined); } catch (e) { return []; } })();
      const d = dis.find(x => norm(x.t) === N.norm(txt));
      if (d) mis = d.mis || null;
      const otro = N.leer(txt);
      if (otro && otro.id !== id) return R(false, 'Ese es el nombre de otra sustancia: $' + RQ().ce(otro.id) + '$.', mis);
      return R(false, '', mis);
    },
    yours(st) { return String(S(st).n || '').trim(); },
    answer(q) {
      const N = NOM(), id = q.ans.id, sis = q.ans.sistema;
      if (sis) return esc(N.nombre(id, sis) || N.nombre(id));
      const r = N.nombres(id), out = [];
      ['sis', 'stock', 'trad'].forEach(k => { if (r[k] && !out.some(x => x[1] === r[k])) out.push([k, r[k]]); });
      return out.length ? out.map(x => esc(x[1])).join(' · ') : esc(N.nombre(id));
    },
    correcto(q) { return { ed: { n: NOM().nombre(q.ans.id, q.ans.sistema || undefined) } }; }
  };

  // ======================================================================================
  //  config · configuración electrónica escrita
  // ======================================================================================
  // Vista previa tolerante: "[Ar] 4s2 3d6", "1s2 2s2", "2p63s2", "4s^2", "1s²".
  function cfgTexto(raw) {
    let s = String(raw == null ? '' : raw).replace(/\$/g, '').replace(/\\mathrm\{([A-Za-z]+)\}/g, '$1').replace(/\\[,;: ]/g, ' ');
    s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => '^' + m.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => SUPS.indexOf(c)));
    const out = []; let i = 0;
    while (i < s.length) {
      let m;
      if ((m = /^\[\s*([A-Za-z]{1,2})\s*\]/.exec(s.slice(i)))) { out.push('[\\mathrm{' + m[1][0].toUpperCase() + (m[1][1] || '').toLowerCase() + '}]'); i += m[0].length; continue; }
      if (/[1-7]/.test(s[i]) && /[spdfSPDF]/.test(s[i + 1] || '')) {
        const sub = s[i] + s[i + 1].toLowerCase(); i += 2;
        while (s[i] === ' ') i++;
        let hat = false; if (s[i] === '^') { hat = true; i++; } if (s[i] === '{') i++;
        let d = ''; while (/\d/.test(s[i] || '')) { d += s[i]; i++; }
        if (s[i] === '}') i++;
        if (!hat && d.length > 1 && /[spdfSPDF]/.test(s[i] || '')) { i -= 1; d = d.slice(0, -1); }   // "2p63s2": el 3 es del siguiente subnivel
        out.push(sub + (d ? '^{' + d + '}' : ''));
        continue;
      }
      i++;
    }
    return out.join('\\,');
  }
  const cfgPrev = raw => (String(raw || '').trim() ? km(cfgTexto(raw) || '\\ ') : placeholder);
  const TIPO_MSG = {
    'quita-3d': 'Cuando un átomo se vuelve catión, los electrones salen primero del nivel más externo (el de mayor n), no del subnivel 3d.',
    'sin-carga': 'Revisa cuántos electrones tiene la especie con su carga: no es la configuración del átomo neutro.',
    'carga-invertida': 'Revisa el sentido de la carga: un catión pierde electrones y un anión los gana.',
    '3d-antes-4s': 'Sigue el orden de las diagonales (principio de Aufbau): 4s se llena antes que 3d.',
    'sin-excepcion': 'Esta especie es una excepción: un electrón pasa de s a d para tener un subnivel d semilleno o lleno.',
    'z-menos-1': 'Cuenta bien los electrones: no coincide con el número de electrones de la especie.',
    'z-mas-1': 'Cuenta bien los electrones: no coincide con el número de electrones de la especie.'
  };
  ED.config = {
    html(st, q) {
      const c = S(st).c || '';
      return `<div class="qe qe-cfg" data-qe="config">${st.checked ? '' : `<p class="qe-help">Escribe cada subnivel con su exponente: <code>1s2 2s2 2p6</code>${q.ans && q.ans.abreviada ? ', o abreviada con el gas noble: <code>[Ar] 4s2 3d6</code>' : ''}. Abajo ves los exponentes.</p>`}
        <label class="vh" for="qe-c">Configuración electrónica</label><input class="qe-in qe-c" id="qe-c" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Configuración" value="${esc(c)}"${off(st)}>
        ${prev(cfgPrev(c))}</div>`;
    },
    bind(root, st, q, upd) {
      const box = root.querySelector('.qe-cfg'); if (!box) return;
      const inp = box.querySelector('.qe-c'), pv = box.querySelector('.qe-prev');
      inp.oninput = () => { W_ED(st).c = inp.value; st.val = inp.value; pv.innerHTML = cfgPrev(inp.value); upd(); };
      noKeys(box);
    },
    ready(st) { return !!String(S(st).c || '').trim(); },
    check(q, st) {
      const E = EST(), id = q.ans.id, txt = S(st).c;
      const u = E.leerConfig(txt);
      if (!u) return R(false, 'No entendí la configuración. Cada subnivel se escribe con su exponente, por ejemplo 2p6, y no cabe más de 2 electrones en s, 6 en p, 10 en d ni 14 en f.');
      if (E.mismaConfig(u, id)) return R(true, '');
      const tot = c => c.reduce((s, o) => s + o.e, 0), bien = E.config(id);
      let d = null;
      try { d = E.distractoresConfig(id, { abreviada: !!q.ans.abreviada }).find(x => E.mismaConfig(u, x.cfg)); } catch (e) { d = null; }
      if (d) return R(false, TIPO_MSG[d.tipo] || '', d.mis || null);
      if (tot(u) !== tot(bien)) {
        let carga = 0; try { carga = RQ().parse(id).carga || 0; } catch (e) { carga = 0; }
        return R(false, 'Tienes ' + tot(u) + ' electrones y la especie tiene ' + tot(bien) + '.', carga ? 'e-electrones-ion' : null);
      }
      return R(false, 'Tiene el número correcto de electrones, pero repartidos de otra forma: sigue el orden de las diagonales.');
    },
    yours(st) { const c = S(st).c; return String(c || '').trim() ? '$' + cfgTexto(c) + '$' : ''; },
    answer(q) { return mtex('$' + EST().configTex(q.ans.id, { abreviada: !!q.ans.abreviada }) + '$'); },
    correcto(q) { return { ed: { c: EST().configTex(q.ans.id, { abreviada: !!q.ans.abreviada }).replace(/\\mathrm\{([A-Za-z]+)\}/g, '$1').replace(/\\,/g, ' ').replace(/\^\{(\d+)\}/g, '$1') } }; }
  };

  // ======================================================================================
  //  orbitales · diagrama de cajas con flechas
  // ======================================================================================
  // Ciclo al tocar una casilla: vacía → ↑ → ↑↓ → ↓ → ↑↑ → ↓↓ → vacía (las dos últimas permiten equivocarse contra Pauli).
  const CICLO = [[], ['↑'], ['↑', '↓'], ['↓'], ['↑', '↑'], ['↓', '↓']];
  const llaveCaja = b => b.join('');
  const sigCaja = b => { const i = CICLO.findIndex(x => llaveCaja(x) === llaveCaja(b)); return CICLO[(i + 1) % CICLO.length].slice(); };
  const subsDe = q => { const a = q.ans; return (a.subs && a.subs.length) ? a.subs : EST().orbitales(a.id).map(o => o.sub); };
  function orbEstructura(q) { return EST().orbitales(q.ans.id, subsDe(q)); }            // [{sub, n, l, e, ml, cajas}]
  function orbEstado(st, q) {
    const e = W_ED(st), hecho = e.orb || (e.orb = {});
    orbEstructura(q).forEach(o => { if (!hecho[o.sub]) hecho[o.sub] = o.ml.map(() => []); });
    return hecho;
  }
  const arrowsHtml = b => (b.length ? b.map(a => `<span class="qe-ar ${a === '↑' ? 'qe-up' : 'qe-dn'}">${a}</span>`).join('') : '<span class="qe-ar qe-none">&nbsp;</span>');
  const arrowsAria = b => (!b.length ? 'vacía' : b.length === 2 && b[0] !== b[1] ? 'flecha arriba y flecha abajo' : b.map(a => (a === '↑' ? 'flecha arriba' : 'flecha abajo')).join(' y '));
  const mlTxt = m => (m > 0 ? '+' + m : m < 0 ? '−' + Math.abs(m) : '0');
  function orbHtml(st, q, estado) {
    const dis = st.checked;
    return orbEstructura(q).map(o => `<div class="qe-orbrow" data-sub="${o.sub}"><span class="qe-sub">${km(o.n + 'spdf'[o.l])}</span><span class="qe-cajas">${o.ml.map((m, i) => {
      const b = estado[o.sub][i];
      return `<span class="qe-cw"><button type="button" class="qe-box" data-sub="${o.sub}" data-i="${i}" aria-label="Subnivel ${o.sub}, orbital con m sub l igual a ${m}: ${arrowsAria(b)}"${dis ? ' disabled' : ''}>${arrowsHtml(b)}</button><span class="qe-ml" aria-hidden="true">${mlTxt(m)}</span></span>`;
    }).join('')}</span></div>`).join('');
  }
  const totalOrb = (estado) => Object.keys(estado).reduce((s, k) => s + estado[k].reduce((t, b) => t + b.length, 0), 0);
  function normCaja(b, cv) {
    if (b.length === 2 && b[0] !== b[1]) { const p = cv.espin > 0 ? '↑' : '↓'; return [p, p === '↑' ? '↓' : '↑']; }
    return b.slice();
  }
  function orbTex(id, subs, orb) {
    const E = EST(), est = E.orbitales(id, subs);
    const fila = o => {
      const cajas = (orb[o.sub] || o.ml.map(() => [])).map(b => '\\boxed{' + (b.length === 0 ? '\\ \\ \\ ' : b.length === 1 ? (b[0] === '↑' ? '\\uparrow' : '\\downarrow') + '\\ ' : b.map(a => (a === '↑' ? '\\uparrow' : '\\downarrow')).join('')) + '}');
      return '\\mathrm{' + o.sub + '}\\ ' + cajas.join('\\,');
    };
    return est.length === 1 ? fila(est[0]) : '\\begin{array}{l}' + est.map(fila).join('\\\\') + '\\end{array}';
  }
  ED.orbitales = {
    html(st, q) {
      const estado = orbEstado(st, q);
      let conv = ''; try { conv = EST().convTex(); } catch (e) { conv = ''; }
      return `<div class="qe qe-orb" data-qe="orbitales">${st.checked ? '' : `<p class="qe-help">Toca una casilla para cambiarla: vacía → ↑ → ↑↓ → ↓ → ↑↑ → ↓↓ → vacía. Con el teclado: Enter o espacio cambia, Retroceso la vacía y las flechas ← → te mueven. Debajo de cada casilla está su ${km('m_l')}.</p>`}
        ${orbHtml(st, q, estado)}
        <p class="qe-count" aria-live="polite">Electrones colocados: <b>${totalOrb(estado)}</b></p>
        ${!st.checked && conv ? `<p class="qe-help qe-conv">${mtex(conv)}</p>` : ''}</div>`;
    },
    bind(root, st, q, upd) {
      const box = root.querySelector('.qe-orb'); if (!box) return;
      const estado = orbEstado(st, q), btns = () => Array.from(box.querySelectorAll('.qe-box'));
      const pinta = b => {
        const arr = estado[b.dataset.sub][+b.dataset.i], o = orbEstructura(q).find(x => x.sub === b.dataset.sub);
        b.innerHTML = arrowsHtml(arr);
        b.setAttribute('aria-label', 'Subnivel ' + b.dataset.sub + ', orbital con m sub l igual a ' + o.ml[+b.dataset.i] + ': ' + arrowsAria(arr));
        box.querySelector('.qe-count b').textContent = totalOrb(estado);
      };
      const fija = (b, arr) => { estado[b.dataset.sub][+b.dataset.i] = arr; pinta(b); upd(); };
      box.addEventListener('click', e => { const b = e.target.closest('.qe-box'); if (b && !b.disabled) fija(b, sigCaja(estado[b.dataset.sub][+b.dataset.i])); });
      box.addEventListener('keydown', e => {
        const b = e.target.closest && e.target.closest('.qe-box'); if (!b) return;
        e.stopPropagation();
        const l = btns(), k = l.indexOf(b);
        if (e.key === 'Backspace' || e.key === 'Delete') { e.preventDefault(); fija(b, []); }
        else if (e.key === 'ArrowRight' && l[k + 1]) { e.preventDefault(); l[k + 1].focus(); }
        else if (e.key === 'ArrowLeft' && l[k - 1]) { e.preventDefault(); l[k - 1].focus(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); fija(b, ['↑']); }
        else if (e.key === 'ArrowDown') { e.preventDefault(); fija(b, ['↓']); }
      });
    },
    ready(st, q) { try { return totalOrb(orbEstado(st, q)) > 0; } catch (e) { return false; } },
    check(q, st) {
      const E = EST(), cv = E.convencion(), estado = orbEstado(st, q);
      const entrada = subsDe(q).map(sub => ({ sub, cajas: estado[sub].map(b => normCaja(b, cv)) }));
      const r = E.revisarOrbitales(q.ans.id, entrada);
      return R(r.ok, r.ok ? '' : r.msg, r.ok ? null : r.mis);
    },
    yours(st, q) { try { return '$' + orbTex(q.ans.id, subsDe(q), orbEstado(st, q)) + '$'; } catch (e) { return ''; } },
    answer(q) { const o = {}; orbEstructura(q).forEach(x => { o[x.sub] = x.cajas; }); return mtex('$' + orbTex(q.ans.id, subsDe(q), o) + '$'); },
    correcto(q) { const o = {}; orbEstructura(q).forEach(x => { o[x.sub] = x.cajas.map(b => b.slice()); }); return { ed: { orb: o } }; }
  };

  // ======================================================================================
  //  coef · coeficientes delante de cada fórmula
  // ======================================================================================
  function infoCoef(ans) {
    let r = ans, rev = !!ans.rev, cond = ans.cond || null, min = ans.coef || null;
    if (ans.rx) { r = RQ().rx(ans.rx); rev = !!r.rev; cond = r.cond || null; min = r.coef || null; }
    const norm_ = (e, lado) => { const a = typeof e === 'string' ? [e] : e; return { id: a[0], estado: a[1] || null, marca: a[2] || null, lado }; };
    const sps = r.r.map(e => norm_(e, 'r')).concat(r.p.map(e => norm_(e, 'p')));
    const R_ = r.r.map(ident), P_ = r.p.map(ident);
    if (!min) min = RQ().balancear(R_, P_);
    return { sps, R: R_, P: P_, nR: R_.length, rev, cond, min };
  }
  const spCe = s => s.id + (s.estado ? '(' + s.estado + ')' : '') + (s.marca === '^' ? ' ^' : s.marca === 'v' ? ' v' : '');
  function eqCe(info, coefs) {
    const f = (s, i) => (coefs && coefs[i] != null && coefs[i] !== 1 ? coefs[i] + ' ' : '') + spCe(s);
    const l = info.sps.slice(0, info.nR).map((s, i) => f(s, i)).join(' + '), r = info.sps.slice(info.nR).map((s, i) => f(s, info.nR + i)).join(' + ');
    return ce(l + ' ' + (info.rev ? '<=>' : '->') + (info.cond ? '[' + info.cond + ']' : '') + ' ' + r);
  }
  const arrowTex = info => (info.rev ? (info.cond ? '\\xrightleftharpoons{' + info.cond + '}' : '\\rightleftharpoons') : (info.cond ? '\\xrightarrow{' + info.cond + '}' : '\\longrightarrow'));
  function coefsDe(st, info) {
    const cf = S(st).cf || [];
    return info.sps.map((_, i) => String(cf[i] == null ? '' : cf[i]).trim());
  }
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  ED.coef = {
    html(st, q) {
      const info = infoCoef(q.ans), cf = S(st).cf || [];
      const piezas = info.sps.map((s, i) => {
        const sep = i === 0 ? '' : i === info.nR ? `<span class="qe-arrow" aria-label="${info.rev ? 'reacción reversible' : 'produce'}">${km(arrowTex(info))}</span>` : '<span class="qe-op">+</span>';
        return `${sep}<span class="qe-sp"><input class="qe-coef" data-i="${i}" inputmode="numeric" pattern="[0-9]*" maxlength="3" autocomplete="off" placeholder="1" aria-label="Coeficiente de ${esc(s.id.replace(/\^/g, ' carga '))}" value="${esc(cf[i] == null ? '' : cf[i])}"${off(st)}>${km(ce(spCe(s)))}</span>`;
      }).join('');
      return `<div class="qe qe-coefs" data-qe="coef">${st.checked ? '' : '<p class="qe-help">Escribe el coeficiente (número entero) delante de cada fórmula. Si queda vacía se toma como 1. Usa los números enteros más pequeños posibles.</p>'}<div class="qe-eq">${piezas}</div></div>`;
    },
    bind(root, st, q, upd) {
      const box = root.querySelector('.qe-coefs'); if (!box) return;
      const info = infoCoef(q.ans);
      box.querySelectorAll('.qe-coef').forEach(inp => {
        inp.oninput = () => {
          const v = inp.value.replace(/\D/g, '').slice(0, 3); if (v !== inp.value) inp.value = v;
          const e = W_ED(st); if (!e.cf) e.cf = info.sps.map(() => ''); e.cf[+inp.dataset.i] = v; upd();
        };
      });
      noKeys(box);
    },
    ready(st, q) { try { return coefsDe(st, infoCoef(q.ans)).some(x => x !== ''); } catch (e) { return false; } },
    check(q, st) {
      const Q = RQ(), info = infoCoef(q.ans), raw = coefsDe(st, info);
      if (raw.some(x => x !== '' && !/^\d+$/.test(x))) return R(false, 'Los coeficientes son números enteros positivos.');
      const c = raw.map(x => (x === '' ? 1 : parseInt(x, 10)));
      if (c.some(x => !(x > 0))) return R(false, 'Los coeficientes son enteros positivos (no puede haber un 0).');
      if (!Q.balanceada(info.R, info.P, c)) {
        // ¿qué elemento no cuadra?
        const ps = info.sps.map(s => Q.parse(s.id)), bad = [];
        const els = []; ps.forEach(p => Object.keys(p.comp).forEach(el => { if (!els.includes(el)) els.push(el); }));
        els.forEach(el => {
          let a = 0, b = 0; ps.forEach((p, i) => { const n = (p.comp[el] || 0) * c[i]; if (i < info.nR) a += n; else b += n; });
          if (a !== b) bad.push({ el, a, b });
        });
        if (bad.length) { const x = bad[0]; return R(false, 'No se conserva el $' + ce(x.el) + '$: hay ' + x.a + ' en los reactivos y ' + x.b + ' en los productos.'); }
        return R(false, 'Los átomos cuadran, pero la carga total no es la misma en los reactivos y en los productos.');
      }
      const g = c.reduce((a, b) => gcd(a, b), 0);
      if (g > 1) return R(false, 'Está balanceada, pero no con los coeficientes más pequeños: divide todos entre ' + g + '.');
      if (info.min && info.min.length === c.length && info.min.some((x, i) => x !== c[i])) return R(false, 'Esos coeficientes no son los mínimos.');
      return R(true, '');
    },
    yours(st, q) { try { const info = infoCoef(q.ans); return '$' + eqCe(info, coefsDe(st, info).map(x => (x === '' ? 1 : parseInt(x, 10)))) + '$'; } catch (e) { return ''; } },
    answer(q) { const info = infoCoef(q.ans); return mtex('$' + eqCe(info, info.min) + '$'); },
    correcto(q) { const info = infoCoef(q.ans); return { ed: { cf: info.min.map(String) } }; }
  };

  // ======================================================================================
  //  lewis · editor sencillo para práctica (enlaces y pares libres)
  // ======================================================================================
  const bk = (i, j) => i + '-' + j;
  function lwBase(q) {
    const rec = EST().lewis(q.ans.id);
    const skel = rec.enlaces.map(e => [e[0], e[1]]);
    const formas = rec.formas && rec.formas.length ? rec.formas : [{ enlaces: rec.enlaces, libres: rec.atomos.map(a => a.libres) }];
    return { rec, skel, formas, hayImpar: rec.atomos.some(a => a.impar) };
  }
  function lwEstado(st, base) {
    const e = W_ED(st);
    if (!e.lw) e.lw = { b: {}, l: base.rec.atomos.map(() => 0), p: base.rec.atomos.map(() => 0) };
    return e.lw;
  }
  const ANG_ORDEN = [-90, 90, 0, 180, -45, 45, 135, -135];
  const angDist = (a, b) => { let d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; };
  // Posiciones (ángulos) de los pares libres de un átomo: lejos de sus enlaces y de los pares ya puestos.
  function posiciones(angEnl, n) {
    const out = [];
    for (let k = 0; k < n; k++) {
      let mejor = null, mv = -1;
      ANG_ORDEN.forEach(a => {
        if (out.includes(a)) return;
        const d = Math.min(...angEnl.concat(out).map(x => angDist(a, x)).concat([360]));
        if (d > mv + 1e-9) { mv = d; mejor = a; }
      });
      out.push(mejor);
    }
    return out;
  }
  const ANG_LIG = { 1: [0], 2: [180, 0], 3: [-90, 30, 150], 4: [180, -90, 0, 90], 5: [-90, -18, 54, 126, 198], 6: [-90, -30, 30, 90, 150, 210] };
  function lwPuntos(rec) {
    const N = rec.atomos.length;
    if (rec.xy && rec.xy.length === N) return rec.xy.map(p => [p[0], p[1]]);
    const centro = rec.enlaces.every(e => e[0] === 0 || e[1] === 0);
    if (centro && ANG_LIG[N - 1]) return [[0, 0]].concat(ANG_LIG[N - 1].map(a => [Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180)]));
    return rec.atomos.map((_, i) => [1.2 * Math.cos((i / N) * 2 * Math.PI - Math.PI / 2), 1.2 * Math.sin((i / N) * 2 * Math.PI - Math.PI / 2)]);
  }
  // SVG del Lewis (interactivo si activo = true). lw = { b:{'i-j':orden}, l:[…], p:[…] }
  function lwSvg(base, lw, activo, maxW) {
    const rec = base.rec, at = rec.atomos, pts = lwPuntos(rec), PAD = 34, Rr = 17;
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const w0 = Math.max(1, Math.max(...xs) - Math.min(...xs)), h0 = Math.max(0.6, Math.max(...ys) - Math.min(...ys));
    const sc = Math.min(66, ((maxW || 330) - 2 * PAD) / w0);
    const X = i => PAD + (pts[i][0] - Math.min(...xs)) * sc, Y = i => PAD + (pts[i][1] - Math.min(...ys)) * sc;
    const Wd = Math.round(2 * PAD + w0 * sc), Ht = Math.round(2 * PAD + h0 * sc);
    const angs = at.map(() => []);
    base.skel.forEach(([i, j]) => { const a = Math.atan2(Y(j) - Y(i), X(j) - X(i)) * 180 / Math.PI; angs[i].push(a); angs[j].push(a + 180 > 180 ? a - 180 : a + 180); });
    let g = '';
    base.skel.forEach(([i, j]) => {
      const o = lw.b[bk(i, j)] || 0, dx = X(j) - X(i), dy = Y(j) - Y(i), L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
      const x1 = X(i) + ux * Rr, y1 = Y(i) + uy * Rr, x2 = X(j) - ux * Rr, y2 = Y(j) - uy * Rr;
      const nombre = at[i].el + ' y ' + at[j].el, ord = ['sin enlace', 'enlace simple', 'enlace doble', 'enlace triple'][o];
      let lines = '';
      if (o === 0) lines = `<line class="qe-lw-none" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
      else for (let k = 0; k < o; k++) { const off_ = (k - (o - 1) / 2) * 5.5; lines += `<line class="qe-lw-bond" x1="${(x1 + nx * off_).toFixed(1)}" y1="${(y1 + ny * off_).toFixed(1)}" x2="${(x2 + nx * off_).toFixed(1)}" y2="${(y2 + ny * off_).toFixed(1)}"/>`; }
      const hw = 17, f1 = v => v.toFixed(1);
      const hit = activo ? `<polygon class="qe-lw-hit" points="${f1(x1 + nx * hw)},${f1(y1 + ny * hw)} ${f1(x2 + nx * hw)},${f1(y2 + ny * hw)} ${f1(x2 - nx * hw)},${f1(y2 - ny * hw)} ${f1(x1 - nx * hw)},${f1(y1 - ny * hw)}"/>` : '';
      g += activo ? `<g class="qe-lw-b" role="button" tabindex="0" data-b="${bk(i, j)}" aria-label="Enlace entre ${nombre}: ${ord}. Toca para cambiarlo.">${hit}${lines}</g>` : `<g>${lines}</g>`;
    });
    at.forEach((a, i) => {
      const n = lw.l[i] || 0, imp = lw.p[i] || 0, pos = posiciones(angs[i], Math.min(n + imp, 8));
      let pares = '';
      for (let k = 0; k < n; k++) {
        const th = pos[k] * Math.PI / 180, cx = X(i) + Math.cos(th) * (Rr + 7), cy = Y(i) + Math.sin(th) * (Rr + 7), px = -Math.sin(th) * 3.4, py = Math.cos(th) * 3.4;
        pares += `<circle class="qe-lw-dot" cx="${(cx + px).toFixed(1)}" cy="${(cy + py).toFixed(1)}" r="2.3"/><circle class="qe-lw-dot" cx="${(cx - px).toFixed(1)}" cy="${(cy - py).toFixed(1)}" r="2.3"/>`;
      }
      if (imp) { const th = pos[n] * Math.PI / 180; pares += `<circle class="qe-lw-dot qe-lw-imp" cx="${(X(i) + Math.cos(th) * (Rr + 7)).toFixed(1)}" cy="${(Y(i) + Math.sin(th) * (Rr + 7)).toFixed(1)}" r="2.8"/>`; }
      const fill = `style="fill:var(--at-${a.el},var(--at-gn,#bdeeff))"`;
      const lab = `Átomo de ${a.el}: ${n} ${n === 1 ? 'par libre' : 'pares libres'}${imp ? ' y un electrón desapareado' : ''}.`;
      g += activo
        ? `<g class="qe-lw-a" role="button" tabindex="0" data-a="${i}" aria-label="${lab} Toca para cambiar."><circle class="qe-lw-atom" cx="${X(i).toFixed(1)}" cy="${Y(i).toFixed(1)}" r="${Rr}" ${fill}/><text class="qe-lw-t" x="${X(i).toFixed(1)}" y="${(Y(i) + 5).toFixed(1)}" text-anchor="middle">${a.el}</text>${pares}</g>`
        : `<g><circle class="qe-lw-atom" cx="${X(i).toFixed(1)}" cy="${Y(i).toFixed(1)}" r="${Rr}" ${fill}/><text class="qe-lw-t" x="${X(i).toFixed(1)}" y="${(Y(i) + 5).toFixed(1)}" text-anchor="middle">${a.el}</text>${pares}</g>`;
    });
    return `<svg class="qe-lw-svg" viewBox="0 0 ${Wd} ${Ht}" width="${Wd}" height="${Ht}" role="group" aria-label="Estructura de Lewis de ${esc(rec.id)}">${g}</svg>`;
  }
  const lwElectrones = lw => 2 * Object.keys(lw.b).reduce((s, k) => s + (lw.b[k] || 0), 0) + 2 * lw.l.reduce((s, x) => s + (x || 0), 0) + lw.p.reduce((s, x) => s + (x || 0), 0);
  // Firma canónica de una estructura (refinamiento tipo Weisfeiler-Lehman): ignora cómo se numeran átomos equivalentes.
  function firma(at, enl, libres, impar) {
    const h = s => { let x = 5381; for (let i = 0; i < s.length; i++) x = ((x << 5) + x + s.charCodeAt(i)) | 0; return (x >>> 0).toString(36); };
    const adj = at.map(() => []);
    enl.forEach(([i, j, o]) => { if (o > 0) { adj[i].push([j, o]); adj[j].push([i, o]); } });
    let col = at.map((a, i) => h(a.el + '|' + (libres[i] || 0) + '|' + (impar[i] || 0)));
    for (let r = 0; r < at.length + 1; r++) col = col.map((c, i) => h(c + '(' + adj[i].map(([j, o]) => o + col[j]).sort().join(',') + ')'));
    return col.slice().sort().join('.') + '#' + enl.filter(e => e[2] > 0).length;
  }
  const lwUser = (base, lw) => base.skel.map(([i, j]) => [i, j, lw.b[bk(i, j)] || 0]);
  ED.lewis = {
    html(st, q) {
      const base = lwBase(q), lw = lwEstado(st, base), act = !st.checked;
      return `<div class="qe qe-lw" data-qe="lewis" data-modo="pares">${act ? `<p class="qe-help">Toca una <b>línea</b> para poner un enlace (simple, doble, triple o ninguno) y toca un <b>átomo</b> para añadirle pares de electrones libres. Los enlaces dibujados son solo el esqueleto: no muestran la forma real de la molécula.</p>` : ''}
        <p class="qe-lw-title">Estructura de Lewis de ${km(ce(q.ans.id))}</p>
        ${base.hayImpar && act ? `<div class="qe-modo" role="group" aria-label="Qué pones al tocar un átomo"><button type="button" class="qe-modobtn" data-modo="pares" aria-pressed="true">Pares libres</button><button type="button" class="qe-modobtn" data-modo="impar" aria-pressed="false">Electrón desapareado</button></div>` : ''}
        <div class="qe-lw-fig">${lwSvg(base, lw, act)}</div>
        <p class="qe-count" aria-live="polite">Electrones dibujados: <b>${lwElectrones(lw)}</b></p></div>`;
    },
    bind(root, st, q, upd) {
      const box = root.querySelector('.qe-lw'); if (!box) return;
      const base = lwBase(q), lw = lwEstado(st, base), fig = box.querySelector('.qe-lw-fig');
      const dibuja = foco => {
        fig.innerHTML = lwSvg(base, lw, true);
        box.querySelector('.qe-count b').textContent = lwElectrones(lw);
        if (foco) { const el = fig.querySelector(foco); if (el) el.focus(); }
      };
      const actua = el => {
        if (el.dataset.b != null) lw.b[el.dataset.b] = ((lw.b[el.dataset.b] || 0) + 1) % 4;
        else if (el.dataset.a != null) {
          const i = +el.dataset.a;
          if (box.dataset.modo === 'impar') lw.p[i] = lw.p[i] ? 0 : 1; else lw.l[i] = ((lw.l[i] || 0) + 1) % 5;
        } else return;
        dibuja(el.dataset.b != null ? `[data-b="${el.dataset.b}"]` : `[data-a="${el.dataset.a}"]`); upd();
      };
      fig.addEventListener('click', e => { const el = e.target.closest('[data-a],[data-b]'); if (el) actua(el); });
      fig.addEventListener('keydown', e => {
        const el = e.target.closest && e.target.closest('[data-a],[data-b]'); if (!el) return;
        e.stopPropagation();
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); actua(el); }
        else if (e.key === 'Backspace' || e.key === 'Delete') { e.preventDefault(); if (el.dataset.b != null) lw.b[el.dataset.b] = 0; else { lw.l[+el.dataset.a] = 0; lw.p[+el.dataset.a] = 0; } dibuja(el.dataset.b != null ? `[data-b="${el.dataset.b}"]` : `[data-a="${el.dataset.a}"]`); upd(); }
      });
      box.querySelectorAll('.qe-modobtn').forEach(b => { b.onclick = () => { box.dataset.modo = b.dataset.modo; box.querySelectorAll('.qe-modobtn').forEach(x => x.setAttribute('aria-pressed', String(x === b))); }; });
    },
    ready(st, q) { try { const lw = lwEstado(st, lwBase(q)); return lwElectrones(lw) > 0; } catch (e) { return false; } },
    check(q, st) {
      const E = EST(), base = lwBase(q), rec = base.rec, lw = lwEstado(st, base);
      const at = rec.atomos, impar = at.map((a, i) => (lw.p[i] ? 1 : 0)), libres = at.map((a, i) => lw.l[i] || 0), enl = lwUser(base, lw);
      const mia = firma(at, enl, libres, impar);
      const target = base.formas.some(f => firma(at, f.enlaces, f.libres, at.map(a => a.impar || 0)) === mia);
      if (target) return R(true, '');
      // Diagnóstico: primero el conteo de electrones, luego octetos y cargas formales.
      const tot = at.reduce((s, a) => s + E.valencia(a.el), 0) - (rec.carga || 0), mios = lwElectrones(lw);
      if (mios !== tot) return R(false, 'Tu estructura tiene ' + mios + ' electrones y debería tener ' + tot + ': suma los electrones de valencia de todos los átomos y ajusta por la carga.', 'e-lewis-conteo');
      const ord = at.map(() => 0); enl.forEach(([i, j, o]) => { ord[i] += o; ord[j] += o; });
      const alrededor = at.map((a, i) => 2 * libres[i] + impar[i] + 2 * ord[i]);
      const f0 = base.formas[0], ordT = at.map(() => 0); f0.enlaces.forEach(([i, j, o]) => { ordT[i] += o; ordT[j] += o; });
      const aroT = at.map((a, i) => 2 * f0.libres[i] + (a.impar || 0) + 2 * ordT[i]);
      const mal = at.findIndex((a, i) => (a.el === 'H' ? alrededor[i] !== 2 : alrededor[i] < aroT[i] && aroT[i] >= 8));
      if (mal >= 0 && !impar.some(Boolean)) return R(false, at[mal].el === 'H'
        ? 'Tiene el número correcto de electrones, pero el hidrógeno solo puede tener 2 electrones a su alrededor (un enlace simple).'
        : 'Tiene el número correcto de electrones, pero el átomo de $' + ce(at[mal].el) + '$ no queda con su octeto. Revisa dónde van los pares libres y los enlaces.');
      return R(false, 'Tiene el número correcto de electrones, pero no es la mejor estructura: busca la distribución que deja las cargas formales más cercanas a cero.', 'e-carga-formal');
    },
    yours(st, q) {
      try {
        const base = lwBase(q), lw = lwEstado(st, base), at = base.rec.atomos, cuenta = {}, nom = at.map(a => { cuenta[a.el] = (cuenta[a.el] || 0) + 1; return a.el; });
        const rep = {}; const nm = nom.map(el => { rep[el] = (rep[el] || 0) + 1; return cuenta[el] > 1 ? '\\mathrm{' + el + '}_{' + rep[el] + '}' : '\\mathrm{' + el + '}'; });
        const enl = base.skel.filter(([i, j]) => lw.b[bk(i, j)]).map(([i, j]) => nm[i] + ['-', '=', '\\equiv'][lw.b[bk(i, j)] - 1] + nm[j]);
        const par = at.map((a, i) => (lw.l[i] ? nm[i] + ':\\ ' + lw.l[i] : null)).filter(Boolean);
        return '$\\text{enlaces: }' + (enl.join(',\\ ') || '\\text{ninguno}') + ';\\ \\text{pares libres: }' + (par.join(',\\ ') || '\\text{ninguno}') + '$';
      } catch (e) { return ''; }
    },
    answer(q) {
      const base = lwBase(q), f = base.formas[0], lw = { b: {}, l: f.libres.slice(), p: base.rec.atomos.map(a => a.impar || 0) };
      f.enlaces.forEach(([i, j, o]) => { lw.b[bk(i, j)] = o; });
      return `<span class="qe-lw-ans">${lwSvg(base, lw, false, 240)}</span>`;
    },
    correcto(q) {
      const base = lwBase(q), f = base.formas[0], lw = { b: {}, l: f.libres.slice(), p: base.rec.atomos.map(a => a.impar || 0) };
      base.skel.forEach(([i, j]) => { lw.b[bk(i, j)] = 0; });
      f.enlaces.forEach(([i, j, o]) => { lw.b[bk(i, j)] = o; });
      return { ed: { lw } };
    }
  };

  // Las teclas del editor no deben activar los atajos de la sesión (A-E elegir opción, 1-5 certeza).
  function noKeys(box) { box.addEventListener('keydown', e => { if (e.key !== 'Enter') e.stopPropagation(); }); }

  // ======================================================================================
  //  Despacho por q.ans.t (lo que qui-curso.js pone en cfg.open)
  // ======================================================================================
  const TIPOS = ['num', 'formula', 'nombre', 'config', 'orbitales', 'coef', 'lewis'];
  const de = q => (q && q.ans && TIPOS.includes(q.ans.t) ? ED[q.ans.t] : null);
  const dispatch = {
    can: q => !!de(q),
    html: (st, q) => de(q).html(st, q),
    bind: (root, st, q, upd, redraw) => de(q).bind(root, st, q, upd, redraw),
    ready: (st, q) => de(q).ready(st, q),
    check: (q, st) => de(q).check(q, st),
    yours: (st, q) => de(q).yours(st, q),
    answer: q => de(q).answer(q)
  };
  Object.defineProperty(ED, 'dispatch', { value: dispatch, enumerable: false, configurable: true });
  Object.defineProperty(ED, 'tipos', { value: TIPOS, enumerable: false, configurable: true });
  Object.defineProperty(ED, 'util', { value: { parseU, limpiaU, unitTex, numTex, leerF, cfgTexto, orbTex, eqCe }, enumerable: false, configurable: true });
})();
