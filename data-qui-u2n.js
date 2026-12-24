/* Rumbo · Química · contenido del subtema qu23 (2.3 Nomenclatura inorgánica y estados de oxidación) · subtarea T17.
 *
 * Registra window.RQUI_C.qu23 = { objetivo, teoria, ej, errores, tarjetas, preguntas } (diseño §8.2).
 * Todos los nombres salen de RQUI.nom (reglas validadas contra la tabla del catálogo): aquí no se escribe a mano
 * ningún nombre de respuesta. Todas las fórmulas salen del catálogo con RQUI.ce (las opciones de fórmula son
 * siempre especies reales: los errores al armar una fórmula se representan con el compuesto real que resulta
 * de ese error, p. ej. el óxido de hierro(II) cuando se usa la carga equivocada del hierro).
 * Las especies sin distractores de nomenclatura (agua, agua oxigenada, fluoruro de hidrógeno, cloruro de amonio,
 * iones sin variantes) no se piden; los nombres de iones inexistentes (hiposulfito…) se usan como máximo uno por ítem.
 * La figura «cruce» (qui-fig-moleculas.js) se usa solo si está registrada en RFIS.K; si no, el cruce va en TeX.
 * Requiere, antes en index.html: fis-motor.js, temario-qui.js, qui-cat-*.js, qui-motor.js, qui-nomen.js,
 * qui-fig-particulas.js y data-qui-comun.js.
 */
(function () {
  'use strict';
  const W = window, Q = W.RQUI, K = W.RQUI_K, L = W.RFIS;
  if (!Q || !K || !L || !Q.nom) { console.error('Rumbo: data-qui-u2n.js necesita qui-motor.js, qui-nomen.js y data-qui-comun.js antes.'); return; }
  const N = Q.nom, tx = String.raw;
  const C = W.RQUI_C = W.RQUI_C || {};
  const CAT = () => W.RQUI_CAT || {};
  const CMP = () => CAT().compuestos || {}, ION = () => CAT().iones || {}, ELS = () => CAT().elementos || {};

  // =====================================================================================================
  // Concepciones y errores propios de la nomenclatura
  // =====================================================================================================
  K.mis({
    'u2n-familia': { tipo: 'conceptual', tema: 'qu23', micro: 'mc-oxidacion',
      t: 'Confundir la familia del compuesto: óxido, peróxido, hidróxido o hidruro.',
      exp: tx`Cada familia tiene su anión: óxido $\ce{O^2-}$ (el oxígeno con $-2$), peróxido $\ce{O2^2-}$ (cada oxígeno con $-1$), hidróxido $\ce{OH-}$ e hidruro $\ce{H-}$ (el hidrógeno con $-1$). Por ejemplo, $\ce{Na2O}$ es óxido de sodio, $\ce{Na2O2}$ es peróxido de sodio, $\ce{NaOH}$ es hidróxido de sodio y $\ce{NaH}$ es hidruro de sodio: cuatro sustancias distintas con el mismo metal.` },
    'u2n-uro-ato': { tipo: 'procedimiento', tema: 'qu23', micro: 'mc-cruce',
      t: 'Confundir la terminación -uro (sal binaria, sin oxígeno) con -ito o -ato (oxisal, con oxígeno).',
      exp: tx`La terminación -uro es de los aniones sin oxígeno: $\ce{Cl-}$ cloruro, $\ce{S^2-}$ sulfuro. Las terminaciones -ito y -ato son de los oxoaniones: $\ce{ClO3-}$ clorato, $\ce{SO3^2-}$ sulfito, $\ce{SO4^2-}$ sulfato. Por ejemplo, $\ce{Na2S}$ es sulfuro de sodio y $\ce{Na2SO4}$ es sulfato de sodio.` },
    'u2n-hidracido-oxacido': { tipo: 'conceptual', tema: 'qu23', micro: null,
      t: 'Confundir un hidrácido (sin oxígeno, ácido terminado en -hídrico) con un oxácido (con oxígeno).',
      exp: tx`Los hidrácidos son hidrógeno con un no metal de los grupos 16 o 17, sin oxígeno. Por ejemplo, en agua, $\ce{HCl(ac)}$ es el ácido clorhídrico. Los oxácidos llevan oxígeno y se nombran con hipo-…-oso, -oso, -ico o per-…-ico según el número de oxidación del no metal: $\ce{HClO3}$ es el ácido clórico. «Clorhídrico» y «clórico» son sustancias distintas.` },
    'u2n-tipo-sal': { tipo: 'conceptual', tema: 'qu23', micro: 'mc-cruce',
      t: 'Confundir los tipos de sal: neutra, ácida (con hidrógeno), básica (con hidróxido), doble (dos cationes) o hidratada.',
      exp: tx`Una sal ácida conserva hidrógeno en el anión. Por ejemplo, $\ce{NaHCO3}$, hidrogenocarbonato (bicarbonato) de sodio. Una sal básica tiene además iones hidróxido: $\ce{Mg(OH)Cl}$, hidroxicloruro de magnesio. Una sal doble tiene dos cationes: $\ce{KNaSO4}$, sulfato de potasio y sodio. Una sal hidratada lleva agua en el cristal: $\ce{CuSO4*5H2O}$. La sal neutra no tiene nada de eso: $\ce{Na2CO3}$.` },
    'u2n-anhidrido': { tipo: 'conceptual', tema: 'qu23', micro: null,
      t: 'Creer que un anhídrido es una sustancia distinta del óxido ácido, o que los óxidos de metal son anhídridos.',
      exp: tx`«Anhídrido» es solo el nombre tradicional de un óxido ácido: un no metal unido al oxígeno, que con agua forma un oxácido. Por ejemplo, $\ce{SO3}$ se llama trióxido de azufre, óxido de azufre(VI) o anhídrido sulfúrico: es la misma sustancia, y $\ce{SO3 + H2O -> H2SO4}$. Los óxidos de metal, como $\ce{CaO}$, son óxidos básicos y nunca se llaman anhídridos.` },
    'u2n-ion-poliatomico': { tipo: 'procedimiento', tema: 'qu23', micro: 'mc-cruce',
      t: 'Equivocar la fórmula o la carga de un ion poliatómico.',
      exp: tx`Los iones poliatómicos se memorizan con su carga: $\ce{NO3-}$ nitrato, $\ce{SO4^2-}$ sulfato, $\ce{CO3^2-}$ carbonato, $\ce{PO4^3-}$ fosfato, $\ce{OH-}$ hidróxido, $\ce{NH4+}$ amonio. Al armar la fórmula el ion se mantiene entero y, si hace falta más de uno, va entre paréntesis. Por ejemplo, $\ce{Ca(NO3)2}$ y $\ce{Al2(SO4)3}$.` }
  });

  // =====================================================================================================
  // Ayudantes
  // =====================================================================================================
  const memo = f => { let v, hecho = false; return () => { if (!hecho) { v = f(); hecho = true; } return v; }; };
  const ce = (id, o) => Q.ce(id, o);
  const F = (id, o) => '$' + Q.ce(id, o) + '$';
  const sg = n => (n > 0 ? '+' : n < 0 ? '-' : '') + Math.abs(n);
  const T = s => '\\text{' + s + '}';
  const pk = (R, a) => a[R.int(0, a.length - 1)];
  const nom = (id, s) => { try { return N.nombre(id, s); } catch (e) { return null; } };
  const nomS = (id, s) => (s === 'ac' ? nom(id, 'ac') || nom(id, 'trad') : nom(id, s));
  const elNom = el => (ELS()[el] || {}).nombre || el;
  const deEl = el => { const n = elNom(el); return /^[aeiouáéíóú]/i.test(n) ? 'del ' + n : 'del ' + n; };
  const SIS = { sis: 'sistemática', stock: 'Stock', trad: 'tradicional', ac: 'tradicional' };
  const SIS_ADJ = { sis: 'sistemático', stock: 'Stock', trad: 'tradicional', ac: 'tradicional' };   // concuerda con «nombre»
  const SIS_Q = s => (s === 'ac' ? 'como ácido (en disolución acuosa)' : 'en la nomenclatura ' + SIS[s]);
  const posit = el => ((ELS()[el] || {}).ox || []).filter(v => v > 0);
  const romano = n => '(' + N.romano(n) + ')';
  const carga = i => (ION()[i] ? ION()[i].carga : Q.parse(i).carga);
  const mono = i => { const c = Q.parse(i).comp; const k = Object.keys(c); return k.length === 1 && c[k[0]] === 1; };
  const elIon = i => { const c = Q.parse(i).comp, ks = Object.keys(c).filter(e => e !== 'O' && e !== 'H'); return ks.length === 1 ? ks[0] : (ks.length ? null : (c.O ? 'O' : 'H')); };
  const nomIon = i => (carga(i) > 0 ? nom(i, 'stock') || nom(i, 'comun') : nom(i, 'comun'));
  const conDis = id => { try { return N.distractores(id).length > 0; } catch (e) { return false; } };

  const CLX = {
    'oxido-basico': ['óxido básico', 'metal + oxígeno'],
    'oxido-acido': ['óxido ácido (anhídrido)', 'no metal + oxígeno'],
    'oxido-neutro': ['óxido no metálico (neutro)', 'no metal + oxígeno, no forma ácido'],
    'peroxido': ['peróxido', 'metal o hidrógeno + ion peróxido'],
    'hidruro-metalico': ['hidruro metálico', 'metal + hidrógeno con número de oxidación -1'],
    'hidruro-no-metalico': ['hidruro no metálico', 'no metal + hidrógeno'],
    'hidracido': ['hidrácido', 'hidrógeno + no metal de los grupos 16 o 17, sin oxígeno'],
    'sal-binaria': ['sal binaria', 'metal + no metal, sin oxígeno'],
    'hidroxido': ['hidróxido', 'metal + ion hidróxido'],
    'oxacido': ['oxácido', 'hidrógeno + no metal + oxígeno'],
    'oxisal': ['oxisal', 'metal + oxoanión'],
    'sal-acida': ['sal ácida', 'metal + anión que conserva hidrógeno'],
    'sal-basica': ['sal básica', 'metal + ion hidróxido + otro anión'],
    'sal-doble': ['sal doble', 'dos cationes + un anión']
  };
  const IDEA = {
    'oxido-basico': 'Es un óxido básico (metal + oxígeno, con el oxígeno en $-2$). Sistemática: prefijos según los subíndices. Stock: «óxido de» + metal, con romanos solo si el metal tiene varios estados. Tradicional: -oso (estado menor) o -ico (mayor); si el metal tiene un solo estado, «óxido de» + metal.',
    'oxido-acido': 'Es un óxido ácido (no metal + oxígeno). Sistemática: prefijos. Stock: «óxido de» + no metal con su número de oxidación en romanos. Tradicional: «anhídrido» + hipo-…-oso, -oso, -ico o per-…-ico.',
    'oxido-neutro': 'Es un óxido de no metal que no forma ácido con agua: se nombra por la sistemática o por Stock; no tiene nombre de anhídrido.',
    'peroxido': 'Es un peróxido: contiene el ion $\\ce{O2^2-}$, con cada oxígeno en $-1$. Sistemática por composición; en Stock y tradicional, «peróxido de» + metal.',
    'hidruro-metalico': 'Es un hidruro metálico: el hidrógeno actúa con $-1$ (ion $\\ce{H-}$). Se nombra «hidruro de» + metal (con prefijo de hidrógeno en la sistemática).',
    'hidruro-no-metalico': 'Es un hidruro no metálico: se nombra por la sistemática (prefijo + «hidruro de» + no metal) o por su nombre común.',
    'hidracido': 'Es un hidrácido: como gas se nombra «-uro de hidrógeno»; en disolución acuosa, «ácido» + raíz + «-hídrico».',
    'sal-binaria': 'Es una sal binaria: el no metal termina en -uro. Stock: romanos solo si el metal tiene varios estados; tradicional: -oso/-ico.',
    'hidroxido': 'Es un hidróxido: metal + ion $\\ce{OH-}$. Se nombra «hidróxido de» + metal (Stock o -oso/-ico).',
    'oxacido': 'Es un oxácido: hidrógeno + no metal + oxígeno. Tradicional: «ácido» + hipo-…-oso, -oso, -ico o per-…-ico según el número de oxidación del no metal. Sistemática: oxoanión («tetraoxosulfato(VI)») + «de hidrógeno».',
    'oxisal': 'Es una oxisal: el anión viene de un oxácido cambiando -oso por -ito e -ico por -ato. Se nombra anión + «de» + catión.',
    'sal-acida': 'Es una sal ácida: el anión conserva hidrógeno del ácido. Se nombra con «hidrogeno-» (Stock) o con «bi-» / «ácido» (tradicional).',
    'sal-basica': 'Es una sal básica: además del anión tiene iones hidróxido. Se nombra «hidroxi» + anión (Stock y sistemática) o anión + «básico» (tradicional).',
    'sal-doble': 'Es una sal doble: dos cationes con un mismo anión. Se nombra anión + «de» + los dos cationes unidos por «y» (tradicional: «doble de»).'
  };

  // ---------- Información de cada compuesto (iones, elementos) ----------
  const INFO = memo(() => {
    const out = {}, I = ION();
    Object.keys(CMP()).forEach(id => {
      let cl; try { cl = N.clase(id); } catch (e) { return; }
      if (!CLX[cl]) return;
      let u = null; try { u = N.unidades(id); } catch (e) { u = null; }
      const p = Q.parse(id);
      const cats = u ? u.filter(([i]) => I[i] && I[i].carga > 0).map(x => x[0]) : [];
      const ans = u ? u.filter(([i]) => !(I[i] && I[i].carga > 0)).map(x => x[0]) : [];
      out[id] = { id, cl, u, cats, ans, els: Object.keys(p.comp).sort(), hid: !!p.hidrato };
    });
    return out;
  });
  const info = id => INFO()[id] || null;

  // Relación entre dos compuestos (para distractores que vienen de un error real).
  const FAM = ['O^2-', 'O2^2-', 'OH^-', 'H^-'];
  const mismo = (x, y) => x.length === y.length && x.every(i => y.includes(i));
  function tipoRel(A, B) {
    if (!A || !B || A.id === B.id) return null;
    if (A.u && B.u) {
      if (A.hid !== B.hid) return mismo(A.cats, B.cats) && mismo(A.ans, B.ans) ? 'tiposal' : null;
      const nA = A.cats.length + A.ans.length, nB = B.cats.length + B.ans.length;
      if (nA === 2 && nB === 2) {
        if (mismo(A.ans, B.ans)) {
          if (A.cats[0] === 'H^+' || B.cats[0] === 'H^+') return 'otro';
          return elIon(A.cats[0]) === elIon(B.cats[0]) ? 'carga' : 'cation';
        }
        if (mismo(A.cats, B.cats)) {
          const a = A.ans[0], b = B.ans[0];
          if (FAM.includes(a) && FAM.includes(b)) return 'familia';
          const ea = elIon(a), eb = elIon(b);
          if (ea && ea === eb && !FAM.includes(a) && !FAM.includes(b)) {
            const pa = Q.parse(a).comp, pb = Q.parse(b).comp;
            if (A.cats[0] === 'H^+') return (pa.O && pb.O) ? 'suf' : 'hidra';
            if ((pa.H || 0) !== (pb.H || 0)) return 'tiposal';
            if (pa.O && pb.O) return 'suf';
            return 'uro';
          }
          return 'anion';
        }
        return null;
      }
      // Sales de más de dos iones: solo se relacionan si comparten un anión Y un catión (sal doble/básica/ácida frente a la neutra).
      const cat = A.cats.some(i => B.cats.includes(i)), an = A.ans.some(i => B.ans.includes(i));
      return cat && an ? 'tiposal' : null;
    }
    if (!A.u && !B.u && A.els.join() === B.els.join()) return 'cov';
    return null;
  }
  const MIS_REL = (t, s) => ({
    carga: s === 'trad' ? 'm-oso-ico-stock' : s === 'sis' ? 'e-prefijos-nomen' : 'e-carga-al-armar',
    cov: s === 'trad' ? 'm-oso-ico-stock' : s === 'stock' ? 'e-numero-oxidacion' : 'e-prefijos-nomen',
    familia: 'u2n-familia', suf: 'm-oso-ico-stock', uro: 'u2n-uro-ato', hidra: 'u2n-hidracido-oxacido', tiposal: 'u2n-tipo-sal'
  })[t] || null;
  const RELC = new Map();
  function relacionados(id, s) {
    const k = id + '|' + s;
    if (RELC.has(k)) return RELC.get(k);
    const I = INFO(), A = I[id], out = [];
    if (A) Object.keys(I).forEach(b => { const t = tipoRel(A, I[b]); if (t) out.push({ id: b, tipo: t, mis: MIS_REL(t, s) }); });
    RELC.set(k, out);
    return out;
  }
  // Compuestos de relleno: comparten un elemento (no O ni H) o la misma clase.
  const RELL = new Map();
  function relleno(id) {
    if (RELL.has(id)) return RELL.get(id);
    const I = INFO(), A = I[id]; if (!A) return [];
    const els = A.els.filter(e => e !== 'O' && e !== 'H');
    const a = [], b = [];
    Object.keys(I).forEach(x => { if (x === id || I[x].hid) return; if (I[x].els.some(e => els.includes(e))) a.push(x); else if (I[x].cl === A.cl) b.push(x); });
    const r = { comparte: a, clase: b };
    RELL.set(id, r);
    return r;
  }

  // ---------- Nombres inventados (iones que no existen): como máximo uno por ítem ----------
  const palabras = n => N.norm(n).replace(/\([^)]*\)/g, ' ').split(/[\s-]+/).filter(Boolean);
  const VOC = memo(() => {
    const s = new Set();
    Object.keys(CMP()).concat(Object.keys(ION())).forEach(id => { let v = []; try { v = N.validos(id); } catch (e) { v = []; } v.forEach(n => palabras(n).forEach(w => s.add(w))); });
    return s;
  });
  const inventado = t => palabras(t).some(w => !VOC().has(w));
  const DISC = new Map();
  function disNom(id, s) {
    const k = id + '|' + s;
    if (!DISC.has(k)) {
      let d = []; try { d = N.distractores(id, s || undefined); } catch (e) { d = []; }
      DISC.set(k, d.filter(x => x.t).map(x => ({ t: x.t, mis: x.mis || null, fake: inventado(x.t) })));
    }
    return DISC.get(k);
  }

  // ---------- Elección de distractores ----------
  // plan: [[lista, máximo], …] en orden de prioridad; luego se completa con las listas marcadas `resto`.
  const kNom = t => N.norm(String(t).replace(/\$/g, ''));
  const kRaw = t => String(t);
  function escoger(R, ok, plan, n, kf) {
    n = n || 4; kf = kf || kNom;
    const vis = new Set([kf(ok)]), out = [], cop = new Map();
    const lista = a => { if (!cop.has(a)) cop.set(a, K.shuf(R, a)); return cop.get(a); };
    const toma = (a, k) => {
      const l = lista(a); let c = 0;
      while (l.length && c < k && out.length < n) {
        const x = l.shift();
        if (!x || !x.t) continue;
        const key = kf(x.t);
        if (vis.has(key)) continue;
        vis.add(key); out.push({ t: x.t, mis: x.mis || null }); c++;
      }
    };
    plan.forEach(([a, k]) => toma(a, k));
    return out.length >= n ? out : null;
  }
  // Distractores de NOMBRE para el compuesto `id` en el sistema `s` (null: cualquier sistema).
  function disNombres(R, id, s, ok) {
    const sist = s ? [s] : ['sis', 'stock', 'trad'];
    const d = s ? disNom(id, s) : disNom(id, null);
    const A = d.filter(x => !x.fake), Fk = d.filter(x => x.fake);
    const rel = relacionados(id, s || 'stock');
    const nm = x => { if (s) return nomS(x, s); const ss = sist.filter(k => nom(x, k)); return ss.length ? nom(x, pk(R, ss)) : null; };
    const B = rel.filter(r => r.mis).map(r => ({ t: nm(r.id), mis: r.mis }));
    const Cf = rel.filter(r => !r.mis).map(r => ({ t: nm(r.id), mis: null }));
    const rr = relleno(id);
    const D1 = rr.comparte.map(x => ({ t: nm(x), mis: null })), D2 = rr.clase.map(x => ({ t: nm(x), mis: null }));
    return escoger(R, ok, [[A, 1], [B, 1], [A, 1], [B, 1], [Fk, 1], [A, 9], [B, 9], [Cf, 9], [D1, 9], [D2, 9]]);
  }
  // Distractores de FÓRMULA (siempre especies reales del catálogo) para `id`, con el sistema del nombre dado.
  function disFormulas(R, id, s, o) {
    o = o || {};
    const rel = relacionados(id, s || 'stock').filter(r => !info(r.id).hid || o.hid);
    const B = rel.filter(r => r.mis).map(r => ({ t: F(r.id, o.ce), mis: r.mis }));
    const Cf = rel.filter(r => !r.mis).map(r => ({ t: F(r.id, o.ce), mis: null }));
    const rr = relleno(id);
    const D1 = rr.comparte.map(x => ({ t: F(x, o.ce), mis: null })), D2 = rr.clase.map(x => ({ t: F(x, o.ce), mis: null }));
    return escoger(R, F(id, o.ce), [[o.extra || [], 9], [B, 9], [Cf, 9], [D1, 9], [D2, 9]], 4, kRaw);
  }

  // ---------- Número de oxidación ----------
  // Ecuación de la suma de números de oxidación para hallar el del elemento E.
  function ecOx(id, E) {
    const p = Q.parse(id), ox = Q.ox(id), q = p.carga || 0, I = ION();
    let u = null; try { u = N.unidades(id); } catch (e) { u = null; }
    const cat = u && u.find(([i]) => I[i] && I[i].carga > 0 && mono(i) && Q.parse(i).comp[E]);
    const term = (n, v) => (n > 1 ? n : '') + '(' + sg(v) + ')';
    let terms;
    if (cat) terms = u.map(([i, n]) => (i === cat[0] ? (n > 1 ? n : '') + 'x' : term(n, I[i].carga)));
    else terms = Object.keys(p.comp).map(el => (el === E ? (p.comp[el] > 1 ? p.comp[el] : '') + 'x' : term(p.comp[el], ox[el])));
    return terms.join(' + ') + ' = ' + q + ' \\;\\Rightarrow\\; x = ' + sg(ox[E]);
  }
  const oxDe = (id, E) => { try { const v = Q.ox(id)[E]; return Number.isInteger(v) ? v : null; } catch (e) { return null; } };
  const oxTex = (el, v) => '\\overset{' + sg(v) + '}{\\ce{' + el + '}}';
  // Elemento clave de un compuesto: metal de varios estados, átomo central del oxoanión o no metal del covalente.
  function clave(id) {
    const A = info(id); if (!A) return null;
    if (A.cats.length === 1 && A.cats[0] !== 'H^+' && mono(A.cats[0])) { const m = elIon(A.cats[0]); if (posit(m).length > 1) return m; }
    const oxo = A.ans.find(i => !mono(i) && !FAM.includes(i) && elIon(i));
    if (oxo) return elIon(oxo);
    if (A.cats.length === 1 && mono(A.cats[0])) return elIon(A.cats[0]);
    const x = A.els.filter(e => e !== 'O' && e !== 'H');
    return x.length === 1 ? x[0] : null;
  }

  // ---------- Cruce ----------
  const mcd = (a, b) => (b ? mcd(b, a % b) : Math.abs(a));
  function filasCruce(cat, an) {
    const qc = carga(cat), qa = -carga(an), g = mcd(qc, qa), r = N.cruce(cat, an);
    const filas = [
      T('Iones: ') + '\\ ' + ce(cat) + '\\ \\text{(carga } ' + qc + '{+}\\text{)}\\quad ' + ce(an) + '\\ \\text{(carga } ' + qa + '{-}\\text{)}',
      T('Cruce: ') + '\\ ' + qa + '\\ ' + T('para el catión y') + '\\ ' + qc + '\\ ' + T('para el anión')
    ];
    if (g > 1) filas.push(qa + ' : ' + qc + ' = ' + (qa / g) + ' : ' + (qc / g) + '\\quad ' + T('(se simplifica entre ' + g + ')'));
    filas.push(r.nCat + '(' + sg(qc) + ') + ' + r.nAn + '(' + sg(-qa) + ') = 0\\quad ' + T('(neutro)'));
    return { filas, id: r.id };
  }
  // Esquema del cruce en TeX (flechas cruzadas) para la teoría y los ejemplos.
  function cruceTex(cat, an) {
    const qc = carga(cat), qa = -carga(an), r = N.cruce(cat, an), g = mcd(qc, qa);
    return '\\begin{array}{ccc}' + ce(cat) + ' & & ' + ce(an) + '\\cr & \\searrow\\!\\!\\!\\!\\!\\!\\swarrow & \\cr \\times\\,' + qa + ' & & \\times\\,' + qc + '\\end{array}' +
      (g > 1 ? '\\;\\xrightarrow{\\ \\div ' + g + '\\ }\\;' : '\\;\\Longrightarrow\\;') + ce(r.id);
  }
  const figCruce = (cat, an) => (L.K && L.K.cruce ? { kind: 'cruce', cat, an } : null);

  // ---------- Tabla de 4 columnas ----------
  const celda = t => (t ? T(t) : T('---'));
  const nomCelda = (id, s) => (s === 'trad' ? nom(id, 'trad') || nom(id, 'ac') : nom(id, s));
  function tabla4Tex(ids, sust) {
    // Un solo compuesto: la tabla va parada, para que los nombres largos quepan en el celular.
    if (ids.length === 1 && !sust) return '\\begin{array}{r|l}' + [['Fórmula', ce(ids[0])], ['Sistemática', celda(nomCelda(ids[0], 'sis'))], ['Stock', celda(nomCelda(ids[0], 'stock'))], ['Tradicional', celda(nomCelda(ids[0], 'trad'))]].map(([t, v]) => '\\textbf{' + t + '} & ' + v).join('\\cr ') + '\\end{array}';
    const cab = '\\begin{array}{c|c|c|c}\\textbf{Fórmula} & \\textbf{Sistemática} & \\textbf{Stock} & \\textbf{Tradicional}\\cr\\hline ';
    return cab + ids.map((id, r) => ce(id) + ' & ' + ['sis', 'stock', 'trad'].map(s => celda(sust && sust.r === r && sust.s === s ? sust.t : nomCelda(id, s))).join(' & ')).join('\\cr ') + '\\end{array}';
  }
  function tabla4Html(ids) {
    const td = t => '<td>' + (t || '—') + '</td>';
    return '<table class="demo"><tr><th>Fórmula</th><th>Sistemática</th><th>Stock</th><th>Tradicional</th></tr>' +
      ids.map(id => '<tr><td>' + F(id) + '</td>' + td(nom(id, 'sis')) + td(nom(id, 'stock')) + td(nomCelda(id, 'trad')) + '</tr>').join('') + '</table>';
  }

  // ---------- Renglones de explicación de un compuesto ----------
  function filasComp(id) {
    const A = info(id), f = [];
    if (!A) return [T('Compuesto: ') + ce(id)];
    f.push(T('Tipo: ' + CLX[A.cl][0] + ' (' + CLX[A.cl][1] + ')'));
    if (A.u) {
      const lado = A.u.map(([i, n]) => (n > 1 ? n + '\\,' : '') + ce(i)).join('\\ +\\ ');
      f.push(T(A.cats[0] === 'H^+' ? 'En agua aporta: ' : 'Unidad fórmula: ') + '\\ ' + lado);
    }
    const E = clave(id);
    if (E && oxDe(id, E) != null) f.push(T('Número de oxidación ' + deEl(E) + ': ') + '\\ ' + ecOx(id, E));
    f.push(tabla4Tex([id]));
    return f;
  }
  function solNombre(id, ok, s, dato) {
    const A = info(id);
    return {
      qsol: true, datos: [dato || ce(id)],
      piden: s ? 'El nombre ' + SIS_ADJ[s] + (s === 'ac' ? ' en disolución acuosa' : '') + ' del compuesto.' : 'Un nombre correcto del compuesto, en cualquier sistema.',
      idea: A ? IDEA[A.cl] : '',
      pasos: [filasComp(id)], res: T(ok),
      verif: 'Lectura de vuelta: «' + ok + '» corresponde a ' + F(id) + ' y a ninguna otra fórmula ✓'
    };
  }
  function solFormula(id, nombre, s) {
    const A = info(id), f = filasComp(id).slice();
    if (A && A.u && A.u.length === 2 && A.cats[0] !== 'H^+') { try { const c = filasCruce(A.cats[0], A.ans[0]); f.splice(1, 0, ...c.filas); } catch (e) { /* sin cruce */ } }
    const sol = {
      qsol: true, datos: [T(nombre)], piden: 'La fórmula del compuesto.', idea: A ? IDEA[A.cl] : '',
      pasos: [f], res: ce(id), verif: 'La suma de cargas (o de números de oxidación) de ' + F(id) + ' es cero ✓'
    };
    if (A && A.u && A.u.length === 2 && A.cats[0] !== 'H^+') { const fg = figCruce(A.cats[0], A.ans[0]); if (fg) { try { N.cruce(A.cats[0], A.ans[0]); sol.fig = fg; } catch (e) { /* nada */ } } }
    return sol;
  }
  const sistemas = id => ['sis', 'stock', 'trad', 'ac'].filter(s => nom(id, s));

  // ---------- Grupos de especies (solo las que tienen distractores de nomenclatura) ----------
  const POOL = memo(() => {
    const by = {}; Object.keys(INFO()).forEach(id => { if (!conDis(id)) return; (by[INFO()[id].cl] = by[INFO()[id].cl] || []).push(id); });
    return by;
  });
  const pool = (...cls) => [].concat(...cls.map(c => POOL()[c] || []));
  const BIN_ION = memo(() => pool('oxido-basico', 'peroxido', 'hidruro-metalico', 'sal-binaria').filter(id => !info(id).hid));
  const BIN_COV = memo(() => pool('oxido-acido', 'oxido-neutro', 'hidruro-no-metalico', 'hidracido'));
  const TER = memo(() => pool('hidroxido', 'oxacido', 'oxisal').filter(id => !info(id).hid));
  const CUAT = memo(() => pool('sal-acida', 'sal-basica', 'sal-doble').concat(pool('oxisal').filter(id => info(id).hid)));
  const multiMetal = id => { const A = info(id); return !!(A && A.cats.length === 1 && A.cats[0] !== 'H^+' && mono(A.cats[0]) && posit(elIon(A.cats[0])).length > 1); };

  // ---------- Plantillas genéricas fórmula → nombre y nombre → fórmula ----------
  function genF2N(R, tag, lista, o) {
    o = o || {};
    const id = pk(R, lista);
    const ss = sistemas(id);
    if (!ss.length) return null;
    const s = o.cualquiera && R.int(0, 3) === 0 ? null : pk(R, ss);
    const ok = s ? nomS(id, s) : nom(id, pk(R, ss.filter(x => x !== 'ac')) || ss[0]);
    if (!ok) return null;
    const wr = disNombres(R, id, s, ok);
    if (!wr) return null;
    const est = s === 'ac' ? { estado: 'ac' } : (info(id).cl === 'hidracido' ? { estado: 'g' } : undefined);
    const q = s ? '¿Cuál es el nombre de ' + F(id, est) + ' ' + SIS_Q(s) + '?' : '¿Cuál de estos es un nombre correcto de ' + F(id, est) + ' (en cualquier sistema)?';
    return {
      kind: 'problema', q, o: [{ t: ok }].concat(wr), key: tag + '|' + id + '|' + (s || 'cualquiera') + (s ? '' : '|' + ok),
      especies: [id], sol: solNombre(id, ok, s, ce(id, est)),
      ans: s ? { t: 'nombre', id, sistema: s } : { t: 'nombre', id },
      verif: s ? { f: 'nombre', args: [id, s], res: s === 'ac' ? nom(id, 'ac') : ok } : { f: 'coincide', args: [id, ok], res: true }
    };
  }
  function genN2F(R, tag, lista) {
    const id = pk(R, lista);
    const ss = sistemas(id);
    if (!ss.length) return null;
    const s = pk(R, ss), nombre = nomS(id, s);
    const wr = disFormulas(R, id, s);
    if (!wr) return null;
    return {
      kind: 'problema', q: '¿Cuál es la fórmula del compuesto llamado «' + nombre + '» (nomenclatura ' + SIS[s] + ')?',
      o: [{ t: F(id) }].concat(wr), key: tag + '|' + id + '|' + s, especies: [id],
      sol: solFormula(id, nombre, s), ans: { t: 'formula', id }, verif: { f: 'desdeNombre', args: [nombre], res: id }
    };
  }
  // Opciones de valor (número de oxidación) con v y orden de menor a mayor.
  function opcOx(R, x, cands) {
    const vis = new Set([x]), wr = [];
    K.shuf(R, cands.filter(c => Number.isInteger(c.v))).forEach(c => { if (!vis.has(c.v) && wr.length < 4) { vis.add(c.v); wr.push(c); } });
    for (const d of [1, -1, 2, -2, 3, -3, 4]) { if (wr.length >= 4) break; const v = x + d; if (!vis.has(v) && v >= -4 && v <= 8) { vis.add(v); wr.push({ v, mis: null }); } }
    if (wr.length < 4) return null;
    return [{ t: '$' + sg(x) + '$', v: x }].concat(wr.map(c => ({ t: '$' + sg(c.v) + '$', v: c.v, mis: c.mis || null })));
  }
  // K.tt baraja los distractores; aquí se devuelven al orden de prioridad de `wr` (los primeros son los que se muestran).
  const ttOrd = (R, o) => {
    const out = K.tt(R, o); if (!out) return out;
    const pos = t => o.wr.findIndex(w => (typeof w === 'string' ? w : w.t) === t);
    out.o = [out.o[0]].concat(out.o.slice(1).sort((a, b) => pos(a.t) - pos(b.t)));
    return out;
  };
  // Ítem de concepto con opciones numéricas ordenadas (K.tt + v + sort).
  const ordenarOx = out => { if (out && out.o.every(x => /^\$[+-]?\d+\$$/.test(x.t))) { out.o.forEach(x => { x.v = +x.t.replace(/\$/g, ''); }); out.sort = true; } return out; };

  // =====================================================================================================
  // Plantillas
  // =====================================================================================================
  const P = [];

  // ---- 1 · d1 · Número de oxidación en un compuesto binario o hidróxido ----
  const P1 = memo(() => {
    const out = [];
    pool('oxido-basico', 'oxido-acido', 'oxido-neutro', 'peroxido', 'hidruro-metalico', 'hidruro-no-metalico', 'hidracido', 'sal-binaria', 'hidroxido').forEach(id => {
      if (info(id).hid) return;
      const cl = info(id).cl;
      Object.keys(Q.parse(id).comp).forEach(E => {
        const v = oxDe(id, E); if (v == null) return;
        if (E === 'O' && cl !== 'peroxido') return;
        if (E === 'H' && cl !== 'hidruro-metalico') return;
        out.push([id, E]);
      });
    });
    return out;
  });
  P.push({ d: 1, kind: 'problema', tipo: 'Número de oxidación en un compuesto binario', micro: 'mc-oxidacion', gen: R => {
    const [id, E] = pk(R, P1().filter(y => y[0] !== 'SiH4')), x = oxDe(id, E), p = Q.parse(id).comp, otros = Object.keys(p).filter(e => e !== E);
    const cands = [{ v: -x, mis: 'e-numero-oxidacion' }, { v: p[E], mis: 'm-carga-vs-oxidacion' }];
    otros.forEach(e => cands.push({ v: p[e], mis: 'e-numero-oxidacion' }));
    posit(E).filter(v => v !== x).forEach(v => cands.push({ v, mis: 'e-numero-oxidacion' }));
    if (E === 'O') cands.push({ v: -2, mis: 'u2n-familia' });
    if (E === 'H') cands.push({ v: 1, mis: 'u2n-familia' });
    const o = opcOx(R, x, cands); if (!o) return null;
    return {
      kind: 'problema', q: '¿Cuál es el número de oxidación ' + deEl(E) + ' en ' + F(id) + '?', o, sort: true,
      key: 'ox1|' + id + '|' + E, especies: [id], ans: { t: 'num', v: x, u: '' }, verif: { f: 'ox', args: [id], res: { [E]: x } },
      sol: { qsol: true, datos: [ce(id)], piden: 'El número de oxidación ' + deEl(E) + '.',
        idea: 'Reglas: el oxígeno es $-2$ (en peróxidos, $-1$); el hidrógeno, $+1$ ($-1$ con metales y con elementos menos electronegativos que él, como Si o B); los iones monoatómicos tienen su carga; la suma en un compuesto neutro es $0$.',
        pasos: [[T('Datos conocidos: ') + otros.map(e => oxTex(e, oxDe(id, e))).join(',\\ '), ecOx(id, E)]], res: oxTex(E, x),
        verif: 'La suma de todos los números de oxidación da $0$ ✓' }
    };
  } });

  // ---- 2 · d1 · Carga de un ion frente a número de oxidación (concepción 19) ----
  const IONES_MONO = memo(() => Object.keys(ION()).filter(i => mono(i) && i !== 'H^+' && nomIon(i)));
  P.push({ d: 1, kind: 'concepto', tipo: 'Carga de un ion y número de oxidación (dos niveles)', micro: 'mc-oxidacion', gen: R => {
    const i = pk(R, IONES_MONO()), q = carga(i), el = elIon(i), a = Math.abs(q), s = q > 0 ? '+' : '-', v = R.int(0, 1) ? 'ox' : 'carga';
    const ovr = (t) => '$\\overset{' + t + '}{\\ce{' + el + '}}$', sup = t => '${\\ce{' + el + '}}^{' + t + '}$';
    const nm = nomIon(i), ionTxt = carga(i) > 0 ? nm : 'ion ' + nm;
    const base = { why: { ok: 'La carga del ion va arriba a la derecha con el número antes del signo; el número de oxidación va sobre el símbolo con el signo antes del número.',
      wr: [{ t: 'La carga y el número de oxidación son lo mismo y se escriben igual.', mis: 'm-carga-vs-oxidacion' },
        { t: 'Un ion tiene número de oxidación cero porque es una sola partícula.', mis: 'e-numero-oxidacion' },
        { t: 'El número va como subíndice porque cuenta los electrones ganados o perdidos.', mis: 'm-coef-igual-subindice' }] } };
    const sol = { qsol: true, datos: [ce(i)], piden: v === 'ox' ? 'La notación del número de oxidación.' : 'La notación de la carga del ion.',
      idea: 'En un ion monoatómico la carga y el número de oxidación tienen el mismo valor, pero se escriben distinto: carga $' + a + s + '$ como superíndice ($' + ce(i) + '$), número de oxidación $' + sg(q) + '$ sobre el símbolo.',
      pasos: [[T('Carga: ') + '\\ ' + ce(i), T('Número de oxidación: ') + '\\ ' + oxTex(el, q)]], res: v === 'ox' ? oxTex(el, q) : ce(i) };
    const wrOx = [{ t: ovr(a + s), mis: 'm-carga-vs-oxidacion' }, { t: F(i), mis: 'm-carga-vs-oxidacion' }, { t: ovr(sg(-q)), mis: 'e-redox-signo' },
      { t: '$\\ce{' + el + '}_{' + a + '}$', mis: 'm-coef-igual-subindice' }, { t: ovr('0'), mis: 'e-numero-oxidacion' }];
    const wrCa = [{ t: sup(sg(q)), mis: 'm-carga-vs-oxidacion' }, { t: ovr(sg(q)), mis: 'm-carga-vs-oxidacion' }, { t: sup(a + (q > 0 ? '-' : '+')), mis: 'e-redox-signo' },
      { t: '$\\ce{' + el + '}_{' + a + '}$', mis: 'm-coef-igual-subindice' }, { t: ovr(a + s), mis: 'm-carga-vs-oxidacion' }];
    return K.tt(R, Object.assign(base, v === 'ox'
      ? { q: 'El ' + ionTxt + ' se representa ' + F(i) + '. ¿Cómo se escribe el número de oxidación ' + deEl(el) + ' en ese ion?', ok: ovr(sg(q)), wr: wrOx }
      : { q: 'En cierto ion monoatómico el ' + elNom(el) + ' tiene número de oxidación ' + ovr(sg(q)) + '. ¿Cómo se escribe la carga de ese ion?', ok: F(i), wr: wrCa },
    { key: 'carga|' + i + '|' + v, especies: [i], sol }));
  } });

  // ---- 3 · d1 · Fórmula → nombre: binarios iónicos ----
  P.push({ d: 1, kind: 'problema', tipo: 'De fórmula a nombre: óxidos, peróxidos, hidruros y sales binarias', micro: 'mc-oxidacion', gen: R => genF2N(R, 'f2n-bin', BIN_ION(), { cualquiera: true }) });

  // ---- 4 · d1 · Nombre → fórmula: binarios iónicos ----
  P.push({ d: 1, kind: 'problema', tipo: 'De nombre a fórmula: óxidos, peróxidos, hidruros y sales binarias', micro: 'mc-cruce', gen: R => genN2F(R, 'n2f-bin', BIN_ION()) });

  // ---- 5 · d1 · Clasificar por familia ----
  const CONF = {
    'oxido-basico': ['oxido-acido', 'peroxido', 'hidroxido', 'sal-binaria'],
    'oxido-acido': ['oxido-basico', 'oxacido', 'peroxido', 'hidruro-no-metalico'],
    'peroxido': ['oxido-basico', 'hidroxido', 'oxido-acido', 'hidruro-metalico'],
    'hidruro-metalico': ['hidruro-no-metalico', 'hidracido', 'hidroxido', 'sal-binaria'],
    'hidruro-no-metalico': ['hidracido', 'hidruro-metalico', 'oxido-acido', 'oxacido'],
    'hidracido': ['oxacido', 'hidruro-no-metalico', 'sal-binaria', 'hidruro-metalico'],
    'sal-binaria': ['oxisal', 'hidracido', 'oxido-basico', 'hidruro-metalico'],
    'hidroxido': ['oxido-basico', 'peroxido', 'oxisal', 'oxacido'],
    'oxacido': ['hidracido', 'oxisal', 'oxido-acido', 'hidroxido'],
    'oxisal': ['sal-binaria', 'oxacido', 'hidroxido', 'oxido-basico']
  };
  const misClase = (a, b) => {
    const par = [a, b].sort().join(' ');
    if (par === 'hidracido oxacido') return 'u2n-hidracido-oxacido';
    if (par === 'oxisal sal-binaria') return 'u2n-uro-ato';
    if (par === 'oxido-acido oxido-basico') return 'u2n-anhidrido';
    return 'u2n-familia';
  };
  // Sin los óxidos anfóteros: reaccionan con ácidos y con bases, así que «óxido básico» sería una respuesta discutible.
  const ANFOT = new Set(['Al2O3', 'ZnO', 'SnO', 'SnO2', 'PbO', 'PbO2', 'Cr2O3', 'MnO2', 'BeO', 'CrO3', 'MnO3', 'Mn2O7']);
  const P5 = memo(() => Object.keys(INFO()).filter(id => CONF[INFO()[id].cl] && !INFO()[id].hid && !ANFOT.has(id)));
  P.push({ d: 1, kind: 'problema', tipo: 'Clasificar un compuesto por su familia', gen: R => {
    const id = pk(R, P5()), cl = info(id).cl, v = R.int(0, 1) && sistemas(id).length ? 'nombre' : 'formula';
    const nombre = v === 'nombre' ? nom(id, pk(R, sistemas(id))) : null;
    const o = [{ t: CLX[cl][0] }].concat(CONF[cl].map(c => ({ t: CLX[c][0], mis: misClase(cl, c) })));
    return {
      kind: 'problema', q: '¿A qué familia pertenece ' + (nombre ? 'el compuesto llamado «' + nombre + '»' : F(id)) + '?', o,
      key: 'clase|' + id + '|' + v + '|' + (nombre || ''), especies: [id],
      sol: { qsol: true, datos: [nombre ? T(nombre) : ce(id)], piden: 'La familia (función química) del compuesto.', idea: IDEA[cl],
        pasos: [[T('Composición: ' + CLX[cl][1]), T('Fórmula: ') + '\\ ' + ce(id)]], res: T(CLX[cl][0]),
        verif: 'Los elementos de ' + F(id) + ' coinciden con la composición de la familia ✓' }
    };
  } });

  // ---- 6 · d1 · Óxido básico u óxido ácido (anhídrido) ----
  const OXIDOS = memo(() => pool('oxido-basico', 'oxido-acido').filter(id => sistemas(id).length));
  P.push({ d: 1, kind: 'concepto', tipo: 'Óxido básico u óxido ácido (anhídrido) (dos niveles)', gen: R => {
    const id = pk(R, OXIDOS()), ac = info(id).cl === 'oxido-acido', v = R.int(0, 1) ? 'nombre' : 'formula';
    const s = pk(R, sistemas(id)), nombre = nom(id, s);
    const okT = ac ? 'Un óxido ácido; en la nomenclatura tradicional, un anhídrido' : 'Un óxido básico';
    const otro = ac ? 'Un óxido básico' : 'Un óxido ácido; en la nomenclatura tradicional, un anhídrido';
    return K.tt(R, {
      q: '¿Qué tipo de compuesto es ' + (v === 'nombre' ? 'el «' + nombre + '»' : F(id)) + '?', ok: okT,
      wr: [{ t: otro, mis: 'u2n-anhidrido' }, { t: 'Un peróxido', mis: 'u2n-familia' }, { t: 'Un hidróxido', mis: 'u2n-familia' },
        { t: 'Una sal binaria', mis: 'u2n-familia' }, { t: 'Un oxácido', mis: 'u2n-hidracido-oxacido' }],
      why: ac
        ? { ok: 'Está formado por un no metal y oxígeno; con agua forma un oxácido. «Anhídrido» es solo su nombre tradicional.',
          wr: [{ t: 'Un anhídrido es una sustancia distinta del óxido: es el óxido al que se le quitó el oxígeno.', mis: 'u2n-anhidrido' },
            { t: 'Todo compuesto con oxígeno es un óxido básico.', mis: 'u2n-anhidrido' },
            { t: 'Lo que decide el tipo de óxido es cuántos átomos de oxígeno tiene.', mis: 'e-prefijos-nomen' }] }
        : { ok: 'Está formado por un metal y oxígeno; con agua forma un hidróxido (una base).',
          wr: [{ t: 'Todo óxido es un anhídrido, sea de metal o de no metal.', mis: 'u2n-anhidrido' },
            { t: 'Lo que decide el tipo de óxido es cuántos átomos de oxígeno tiene.', mis: 'e-prefijos-nomen' },
            { t: 'Si el metal tiene número de oxidación mayor que 2, el óxido es un peróxido.', mis: 'u2n-familia' }] },
      key: 'oxtipo|' + id + '|' + v + '|' + (v === 'nombre' ? s : ''), especies: [id],
      sol: solNombre(id, nombre, s)
    });
  } });

  // ---- 7 · d1 · Prefijos de la nomenclatura sistemática ----
  const PRE = { 1: 'mon', 2: 'di', 3: 'tri', 4: 'tetr', 5: 'pent', 6: 'hex', 7: 'hept' };
  const PREW = { 1: 'mono', 2: 'di', 3: 'tri', 4: 'tetra', 5: 'penta', 6: 'hexa', 7: 'hepta' };
  const P7 = memo(() => {
    const out = [];
    pool('oxido-basico', 'oxido-acido', 'oxido-neutro', 'sal-binaria', 'hidruro-metalico', 'hidruro-no-metalico').forEach(id => {
      const sis = nom(id, 'sis'); if (!sis) return;
      const c = Q.parse(id).comp, els = Object.keys(c); if (els.length !== 2) return;
      const ns = N.norm(sis);
      els.forEach(Z => {
        const n = c[Z], w = Z === 'O' ? 'oxido' : null;
        if (n === 1 && !(Z === 'O' && ns.startsWith('monoxido'))) return;
        if (n > 1 && !ns.includes(PRE[n])) return;
        if (els.every(e => c[e] === n)) return;   // el mismo prefijo en las dos partes sería ambiguo
        out.push([id, Z, w]);
      });
    });
    return out;
  });
  P.push({ d: 1, kind: 'concepto', tipo: 'Prefijos de la nomenclatura sistemática (dos niveles)', micro: null, gen: R => {
    const [id, Z] = pk(R, P7()), c = Q.parse(id).comp, n = c[Z], Y = Object.keys(c).find(e => e !== Z), sis = nom(id, 'sis');
    const oxZ = oxDe(id, Z);
    const wr = [{ t: 'Que hay ' + n + ' moléculas del compuesto', mis: 'm-coef-igual-subindice' },
      { t: 'Que el compuesto tiene ' + n + ' elementos distintos', mis: 'e-prefijos-nomen' }];
    if (oxZ !== n) wr.push({ t: 'Que el ' + elNom(Z) + ' tiene número de oxidación $+' + n + '$', mis: 'm-carga-vs-oxidacion' });
    if (c[Y] !== n) wr.push({ t: 'Que hay ' + n + ' átomos de ' + elNom(Y) + ' en cada unidad de la fórmula', mis: 'e-prefijos-nomen' });
    if (oxZ !== n) wr.push({ t: 'Que el ion de ' + elNom(Z) + ' tiene carga $' + n + '+$', mis: 'm-carga-vs-oxidacion' });
    return K.tt(R, {
      q: 'El nombre sistemático de un compuesto es «' + sis + '». ¿Qué indica el prefijo «' + PREW[n] + '» que acompaña al ' + (Z === 'O' ? 'óxido' : elNom(Z)) + '?',
      ok: 'Que hay ' + n + ' átomo' + (n > 1 ? 's' : '') + ' de ' + elNom(Z) + ' en cada unidad de la fórmula', wr,
      why: { ok: 'En la nomenclatura sistemática los prefijos numéricos (mono, di, tri, tetra…) cuentan los átomos de cada elemento: son los subíndices de la fórmula.',
        wr: [{ t: 'Los prefijos son otra forma de escribir el número de oxidación, como los romanos de Stock.', mis: 'm-carga-vs-oxidacion' },
          { t: 'Los prefijos funcionan como coeficientes: cuentan moléculas.', mis: 'm-coef-igual-subindice' },
          { t: 'Un prefijo se refiere siempre al elemento que se escribe primero en la fórmula.', mis: 'e-prefijos-nomen' }] },
      key: 'prefijo|' + id + '|' + Z, especies: [id], sol: solNombre(id, sis, 'sis', T(sis))
    });
  } });

  // ---- 8 · d1 · Diagrama de partículas → nombre (metal de varios estados) ----
  const P8 = memo(() => pool('oxido-basico', 'sal-binaria').filter(id => multiMetal(id) && info(id).u.length === 2 && info(id).u.reduce((s, x) => s + x[1], 0) <= 5));
  P.push({ d: 1, kind: 'grafica', tipo: 'Diagrama de partículas de un sólido iónico → nombre', micro: 'mc-cruce', gen: R => {
    const id = pk(R, P8()), A = info(id), tot = A.u.reduce((s, x) => s + x[1], 0);
    const kmax = Math.max(1, Math.floor(15 / tot)), k = R.int(Math.min(2, kmax), Math.min(3, kmax));
    const ss = ['stock', 'trad', 'sis'].filter(s => nom(id, s)), s = pk(R, ss), ok = nom(id, s);
    const wr = disNombres(R, id, s, ok); if (!wr) return null;
    const [[cat, nc], [an, na]] = A.u, m = elIon(cat), x = carga(cat);
    const fig = { kind: 'particulas', cajas: [{ titulo: 'Sólido iónico', estado: 's', especies: [{ id: cat, n: nc * k }, { id: an, n: na * k }] }] };
    return {
      kind: 'grafica', fig,
      q: 'El diagrama representa una porción de un sólido iónico formado por iones de ' + elNom(m) + ' y iones ' + nom(an, 'comun') + ' (cada esfera es un ion). Cuenta la proporción entre ellos. ¿Cuál es el nombre ' + SIS_ADJ[s] + ' del compuesto?',
      o: [{ t: ok }].concat(wr), key: 'part1|' + id + '|' + s + '|' + k, especies: [id, cat, an], ans: { t: 'nombre', id, sistema: s },
      sol: { qsol: true, datos: ['n(' + ce(cat) + ') = ' + nc * k, 'n(' + ce(an) + ') = ' + na * k], piden: 'El nombre ' + SIS_ADJ[s] + ' del compuesto.',
        idea: 'La proporción de iones da la fórmula y la neutralidad da la carga del metal; con ella se elige el romano (Stock) o el sufijo (tradicional).',
        pasos: [[(nc * k) + ' : ' + (na * k) + ' = ' + nc + ' : ' + na + '\\;\\Rightarrow\\; ' + ce(id), nc + 'x + ' + na + '(' + sg(carga(an)) + ') = 0 \\;\\Rightarrow\\; x = ' + sg(x)], [tabla4Tex([id])]],
        res: T(ok), verif: 'Con ' + elNom(m) + ' en $' + sg(x) + '$ las cargas suman cero ✓' }
    };
  } });

  // ---- 9 · d2 · Número de oxidación del átomo central de un ion poliatómico ----
  const P9 = memo(() => Object.keys(ION()).filter(i => !mono(i) && !FAM.includes(i) && elIon(i) && i !== 'CH3COO^-' && i !== 'H3O^+' && oxDe(i, elIon(i)) != null));
  P.push({ d: 2, kind: 'problema', tipo: 'Número de oxidación en un ion poliatómico', micro: 'mc-oxidacion', gen: R => {
    const i = pk(R, P9()), X = elIon(i), x = oxDe(i, X), c = Q.parse(i).comp, q = carga(i), h = c.H || 0, no = c.O || 0, nx = c[X], v = R.int(0, 1);
    const sumO = -2 * no, sumH = i === 'NH4^+' ? 4 : h;
    const cands = [{ v: (0 - sumH - sumO) / nx, mis: 'm-carga-vs-oxidacion' }, { v: q, mis: 'm-carga-vs-oxidacion' }, { v: (-q - sumH - sumO) / nx, mis: 'e-numero-oxidacion' },
      { v: -x, mis: 'e-numero-oxidacion' }, { v: x * nx, mis: 'e-numero-oxidacion' }];
    posit(X).filter(w => w !== x).forEach(w => cands.push({ v: w, mis: 'e-numero-oxidacion' }));
    const o = opcOx(R, x, cands); if (!o) return null;
    const nm = nomIon(i);
    return {
      kind: 'problema', q: '¿Cuál es el número de oxidación ' + deEl(X) + ' en el ' + (v ? (q > 0 ? nm : 'ion ' + nm) + ', ' : 'ion ') + F(i) + '?', o, sort: true,
      key: 'oxion|' + i + '|' + v, especies: [i], ans: { t: 'num', v: x, u: '' }, verif: { f: 'ox', args: [i], res: { [X]: x } },
      sol: { qsol: true, datos: [ce(i)], piden: 'El número de oxidación ' + deEl(X) + '.',
        idea: 'En un ion, la suma de los números de oxidación es igual a la CARGA del ion (no a cero). La carga $' + Math.abs(q) + (q > 0 ? '+' : '-') + '$ se escribe distinto del número de oxidación $' + sg(x) + '$.',
        pasos: [[ecOx(i, X)]], res: oxTex(X, x), verif: 'La suma da la carga del ion, $' + q + '$ ✓' }
    };
  } });

  // ---- 10 · d2 · Binarios covalentes: óxidos de no metal, hidruros no metálicos e hidrácidos ----
  P.push({ d: 2, kind: 'problema', tipo: 'Óxidos de no metal, hidruros no metálicos e hidrácidos', gen: R => (R.int(0, 1) ? genF2N(R, 'f2n-cov', BIN_COV()) : genN2F(R, 'n2f-cov', BIN_COV())) });

  // ---- 11 · d2 · Fórmula → nombre: hidróxidos, oxácidos y oxisales ----
  P.push({ d: 2, kind: 'problema', tipo: 'De fórmula a nombre: hidróxidos, oxácidos y oxisales', micro: 'mc-oxidacion', gen: R => genF2N(R, 'f2n-ter', TER(), { cualquiera: true }) });

  // ---- 12 · d2 · Nombre → fórmula: hidróxidos, oxácidos y oxisales ----
  P.push({ d: 2, kind: 'problema', tipo: 'De nombre a fórmula: hidróxidos, oxácidos y oxisales', micro: 'mc-cruce', gen: R => genN2F(R, 'n2f-ter', TER()) });

  // ---- 13 · d2 · Iones poliatómicos comunes ----
  const P13 = memo(() => Object.keys(ION()).filter(i => !mono(i) && conDis(i) && nomIon(i)));
  function relIon(a, b) {
    const ea = elIon(a), eb = elIon(b);
    if (!ea || ea !== eb) return null;
    const pa = Q.parse(a).comp, pb = Q.parse(b).comp;
    if ((pa.H || 0) !== (pb.H || 0)) return 'u2n-tipo-sal';
    if (pa.O && pb.O) return 'm-oso-ico-stock';
    return 'u2n-uro-ato';
  }
  P.push({ d: 2, kind: 'problema', tipo: 'Iones poliatómicos: fórmula y nombre', micro: 'mc-cruce', gen: R => {
    const i = pk(R, P13()), dir = R.int(0, 1) ? 'f2n' : 'n2f', nm = nomIon(i), q = carga(i);
    const otros = Object.keys(ION()).filter(j => j !== i && j !== 'H^+' && j !== 'H3O^+');
    const rel = otros.map(j => ({ j, mis: relIon(i, j) })).filter(x => x.mis);
    const misma = otros.filter(j => !rel.some(x => x.j === j) && carga(j) === q && !mono(j));
    const dist = otros.filter(j => !rel.some(x => x.j === j) && !misma.includes(j) && !mono(j));
    let o, sol;
    if (dir === 'f2n') {
      const d = disNom(i, null), A = d.filter(x => !x.fake), Fk = d.filter(x => x.fake);
      const wr = escoger(R, nm, [[A, 1], [rel.map(x => ({ t: nomIon(x.j), mis: x.mis })), 2], [Fk, 1], [A, 9], [rel.map(x => ({ t: nomIon(x.j), mis: x.mis })), 9], [misma.map(j => ({ t: nomIon(j), mis: 'u2n-ion-poliatomico' })), 9], [dist.map(j => ({ t: nomIon(j), mis: null })), 9]]);
      if (!wr) return null;
      o = [{ t: nm }].concat(wr);
    } else {
      const wr = escoger(R, F(i), [[rel.map(x => ({ t: F(x.j), mis: x.mis })), 3], [misma.map(j => ({ t: F(j), mis: 'u2n-ion-poliatomico' })), 9], [dist.map(j => ({ t: F(j), mis: 'u2n-ion-poliatomico' })), 9]], 4, kRaw);
      if (!wr) return null;
      o = [{ t: F(i) }].concat(wr);
    }
    const X = elIon(i), x = X ? oxDe(i, X) : null;
    sol = { qsol: true, datos: [dir === 'f2n' ? ce(i) : T(nm)], piden: dir === 'f2n' ? 'El nombre del ion.' : 'La fórmula del ion, con su carga.',
      idea: 'Los iones poliatómicos se memorizan con su carga. En los oxoaniones, -ato e -ito vienen de los ácidos -ico y -oso; hidrogeno- (o bi-) indica que conserva hidrógeno.',
      pasos: [[T('Ion: ') + '\\ ' + ce(i) + '\\quad ' + T('carga ') + Math.abs(q) + (q > 0 ? '{+}' : '{-}')].concat(x != null ? [ecOx(i, X)] : [])],
      res: dir === 'f2n' ? T(nm) : ce(i), verif: 'La suma de números de oxidación es igual a la carga del ion, $' + q + '$ ✓' };
    return {
      kind: 'problema', q: dir === 'f2n' ? '¿Cómo se llama el ion ' + F(i) + '?' : '¿Cuál es la fórmula del ion ' + nm.replace(/^ion /, '') + '?',
      o, key: 'ion|' + i + '|' + dir, especies: [i], sol, ans: dir === 'f2n' ? { t: 'nombre', id: i } : { t: 'formula', id: i }
    };
  } });

  // ---- 14 · d2 · Sufijos -oso / -ico frente a Stock (concepción 18) ----
  const P14 = memo(() => pool('oxido-basico', 'sal-binaria', 'hidroxido', 'oxisal').filter(id => multiMetal(id) && !info(id).hid && nom(id, 'trad') && nom(id, 'stock') && posit(elIon(info(id).cats[0])).length === 2));
  P.push({ d: 2, kind: 'concepto', tipo: 'Sufijos -oso / -ico y números de Stock (dos niveles)', micro: 'mc-oxidacion', gen: R => {
    const id = pk(R, P14()), A = info(id), cat = A.cats[0], m = elIon(cat), x = carga(cat), est = posit(m), otro = est.find(v => v !== x), v = R.int(0, 1) ? 'num' : 'stock';
    const trad = nom(id, 'trad'), stock = nom(id, 'stock');
    const why = { ok: '-oso indica el menor y -ico el mayor de los dos estados de oxidación ' + deEl(m) + ' ($' + sg(est[0]) + '$ y $' + sg(est[1]) + '$); Stock escribe el número exacto en romanos.',
      wr: [{ t: '-oso siempre corresponde a +2 y -ico a +3, en cualquier metal.', mis: 'm-oso-ico-stock' },
        { t: 'El número de oxidación del metal es igual a su subíndice en la fórmula.', mis: 'm-carga-vs-oxidacion' },
        { t: 'Los sufijos -oso e -ico indican cuántos átomos de oxígeno hay.', mis: 'm-oso-ico-stock' }] };
    const sol = solNombre(id, v === 'num' ? stock : stock, 'stock', T(trad));
    if (v === 'num') {
      const sub = A.u.find(([i]) => i === cat)[1], subA = A.u.find(([i]) => i !== cat)[1];
      const cands = [{ t: '$' + sg(otro) + '$', mis: 'm-oso-ico-stock' }];
      [2, 3].forEach(w => { if (w !== x && w !== otro) cands.push({ t: '$+' + w + '$', mis: 'm-oso-ico-stock' }); });
      [sub, subA].forEach(w => { if (w !== x) cands.push({ t: '$+' + w + '$', mis: 'm-carga-vs-oxidacion' }); });
      cands.push({ t: '$' + sg(-x) + '$', mis: 'e-numero-oxidacion' });
      [1, 2, 3, 4, 5].forEach(w => cands.push({ t: '$+' + w + '$', mis: null }));
      return ordenarOx(K.tt(R, { q: 'El nombre tradicional de un compuesto es «' + trad + '». ¿Qué número de oxidación tiene el ' + elNom(m) + '?', ok: '$' + sg(x) + '$', wr: cands, why,
        key: 'osoico|' + id + '|num', especies: [id], sol }));
    }
    const wr = disNombres(R, id, 'stock', stock);
    if (!wr) return null;
    return ttOrd(R, { q: '¿Cuál es el nombre Stock del «' + trad + '»?', ok: stock, wr, why,
      key: 'osoico|' + id + '|stock', especies: [id], sol });
  } });

  // ---- 15 · d2 · Hidrácido (gas o disolución) frente a oxácido ----
  const P15 = memo(() => {
    const out = [];
    pool('hidracido').forEach(id => { out.push([id, 'g']); out.push([id, 'ac']); });
    pool('oxacido').forEach(id => out.push([id, 'ac']));
    return out;
  });
  P.push({ d: 2, kind: 'concepto', tipo: 'Hidrácidos y oxácidos: nombre según el estado (dos niveles)', gen: R => {
    const [id, st] = pk(R, P15()), A = info(id), hidra = A.cl === 'hidracido', dir = R.int(0, 1) ? 'f2n' : 'n2f';
    const X = A.els.find(e => e !== 'O' && e !== 'H');
    const nmDe = (j, e) => (info(j).cl === 'hidracido' ? (e === 'g' ? nom(j, 'sis') : nom(j, 'ac')) : nom(j, 'trad'));
    const ok = nmDe(id, st);
    const fam = Object.keys(INFO()).filter(j => j !== id && ['hidracido', 'oxacido'].includes(info(j).cl) && info(j).els.includes(X));
    const otrosAc = Object.keys(INFO()).filter(j => j !== id && ['hidracido', 'oxacido'].includes(info(j).cl) && !info(j).els.includes(X));
    const why = hidra
      ? { ok: 'El hidrácido no tiene oxígeno: como gas se nombra «-uro de hidrógeno» y disuelto en agua, «ácido …hídrico».',
        wr: [{ t: 'Todos los ácidos terminan en -ico, tengan o no oxígeno.', mis: 'u2n-hidracido-oxacido' }, { t: 'El estado (g) o (ac) no cambia el nombre.', mis: 'e-hidracido-estado' },
          { t: '-hídrico indica que el ácido tiene más oxígeno que el -ico.', mis: 'u2n-hidracido-oxacido' }] }
      : { ok: 'El oxácido tiene oxígeno: «ácido» + raíz del no metal con hipo-…-oso, -oso, -ico o per-…-ico según su número de oxidación.',
        wr: [{ t: 'Todos los ácidos del mismo no metal tienen el mismo nombre.', mis: 'm-oso-ico-stock' }, { t: 'La terminación -hídrico indica que el ácido tiene oxígeno.', mis: 'u2n-hidracido-oxacido' },
          { t: '-oso indica más oxígeno que -ico.', mis: 'm-oso-ico-stock' }] };
    const misDe = j => (info(j).cl === A.cl ? 'm-oso-ico-stock' : 'u2n-hidracido-oxacido');
    let o;
    if (dir === 'f2n') {
      const wr = [];
      if (hidra) wr.push({ t: nmDe(id, st === 'g' ? 'ac' : 'g'), mis: 'e-hidracido-estado' });
      const d = disNom(id, hidra ? 'ac' : 'trad').filter(z => !z.fake);
      const w2 = escoger(R, ok, [[wr, 1], [fam.map(j => ({ t: nmDe(j, 'ac'), mis: misDe(j) })), 9], [d, 9], [otrosAc.map(j => ({ t: nmDe(j, 'ac'), mis: null })), 9]]);
      if (!w2) return null;
      o = { q: '¿Cómo se llama ' + F(id, { estado: st }) + '?', ok, wr: w2 };
    } else {
      const okF = F(id, { estado: st }), wr = [];
      if (hidra) wr.push({ t: F(id, { estado: st === 'g' ? 'ac' : 'g' }), mis: 'e-hidracido-estado' });
      const w2 = escoger(R, okF, [[wr, 1], [fam.map(j => ({ t: F(j, { estado: 'ac' }), mis: misDe(j) })), 9], [otrosAc.map(j => ({ t: F(j, { estado: 'ac' }), mis: null })), 9]], 4, kRaw);
      if (!w2) return null;
      o = { q: '¿Qué fórmula corresponde al «' + ok + '»?', ok: okF, wr: w2 };
    }
    return ttOrd(R, Object.assign(o, { why, key: 'acido|' + id + '|' + st + '|' + dir, especies: [id],
      sol: solNombre(id, ok, hidra ? (st === 'g' ? 'sis' : 'ac') : 'trad', ce(id, { estado: st })) }));
  } });

  // ---- 16 · d2 · Serie del cloro: hipo-…-ito, -ito, -ato, per-…-ato ----
  const SERIE = { acido: [['HClO', 'HClO2', 'HClO3', 'HClO4'], ['HCl']], ion: [['ClO^-', 'ClO2^-', 'ClO3^-', 'ClO4^-'], ['Cl^-']], sal: [['NaClO', 'NaClO2', 'KClO3', 'KClO4'], ['NaCl', 'KCl']] };
  const nomSerie = id => (ION()[id] ? 'ion ' + nom(id, 'comun') : nom(id, 'trad'));
  P.push({ d: 2, kind: 'concepto', tipo: 'Prefijos hipo- y per- y sufijos -ito / -ato (dos niveles)', gen: R => {
    const tipo = pk(R, Object.keys(SERIE)), [ser, ext] = SERIE[tipo];
    const gi = R.int(0, 3); let ai = R.int(0, 2); if (ai >= gi) ai++;
    const g = ser[gi], a = ser[ai];
    if (!ser.concat(ext).every(x => Q.existe(x))) return null;
    const wr = ser.filter(x => x !== a).map(x => ({ t: F(x), mis: 'm-oso-ico-stock' })).concat(ext.map(x => ({ t: F(x), mis: tipo === 'acido' ? 'u2n-hidracido-oxacido' : 'u2n-uro-ato' })));
    return K.tt(R, {
      q: 'El ' + nomSerie(g) + ' es ' + F(g) + '. ¿Cuál es la fórmula del ' + nomSerie(a) + '?', ok: F(a), wr,
      why: { ok: 'Con el mismo elemento central y la misma carga: per-…-ato (o per-…-ico) tiene un oxígeno más que -ato; -ito, uno menos que -ato; hipo-…-ito, uno menos que -ito.',
        wr: [{ t: '-ito indica más oxígenos que -ato.', mis: 'm-oso-ico-stock' }, { t: 'Los prefijos hipo- y per- indican cuántos hidrógenos tiene la fórmula.', mis: 'm-oso-ico-stock' },
          { t: 'La terminación -uro también lleva oxígeno, uno menos que -ito.', mis: 'u2n-uro-ato' }] },
      key: 'serie|' + tipo + '|' + g + '|' + a, especies: ser.concat(ext),
      sol: { qsol: true, datos: [ce(g)], piden: 'La fórmula del ' + nomSerie(a) + '.',
        idea: 'El número de oxidación del cloro sube de 2 en 2 ($+1, +3, +5, +7$) y con él el número de oxígenos: hipo-…-ito, -ito, -ato, per-…-ato.',
        pasos: [ser.map(x => ce(x) + ':\\ ' + oxTex('Cl', oxDe(x, 'Cl')) + '\\ \\ ' + T(nomSerie(x)))], res: ce(a), verif: 'Mismo cloro, misma carga; solo cambian los oxígenos ✓' }
    });
  } });

  // ---- 17 · d2 · Tabla periódica: ubicar el elemento y armar la fórmula ----
  const METALES_G = ['Li', 'Na', 'K', 'Mg', 'Ca', 'Ba', 'Al'];
  const NOMETALES_G = ['F', 'Cl', 'Br', 'I', 'O', 'S', 'N', 'P'];
  const ionDeEl = el => Object.keys(ION()).find(i => mono(i) && elIon(i) === el && (METALES_G.includes(el) ? carga(i) > 0 : carga(i) < 0));
  const compDe = (c, a) => { try { return N.cruce(c, a).id; } catch (e) { return null; } };
  const P17 = memo(() => {
    const out = [], I = ION();
    METALES_G.forEach(m => { const c = ionDeEl(m); if (!c) return; Object.keys(I).filter(a => I[a].carga < 0 && a !== 'H^-').forEach(a => { const id = compDe(c, a); if (id && INFO()[id]) out.push(['metal', m, c, a, id]); }); });
    NOMETALES_G.forEach(x => { const a = ionDeEl(x); if (!a) return; Object.keys(I).filter(c => I[c].carga > 0 && c !== 'H^+' && c !== 'H3O^+').forEach(c => { const id = compDe(c, a); if (id && INFO()[id]) out.push(['nometal', x, c, a, id]); }); });
    return out.filter(x => otrosP17.apply(null, x).length >= 4);
  });
  // Distractores del ítem de la tabla: el mismo ion con otro elemento (otro grupo: carga distinta; mismo grupo: otro período).
  function otrosP17(v, el, c, a) {
    const grupo = e => (ELS()[e] || {}).grupo;
    const lst = v === 'metal'
      ? METALES_G.filter(m => m !== el).map(m => ({ m, id: compDe(ionDeEl(m), a) }))
      : NOMETALES_G.filter(m => m !== el).map(m => ({ m, id: ionDeEl(m) && compDe(c, ionDeEl(m)) }));
    const vis = new Set();
    return lst.filter(x => x.id && !vis.has(x.id) && vis.add(x.id)).map(x => ({ t: F(x.id), mis: grupo(x.m) === grupo(el) ? 'e-grupo-periodo' : 'e-carga-al-armar' }));
  }
  P.push({ d: 2, kind: 'grafica', tipo: 'Ubicar el elemento en la tabla y armar la fórmula', micro: 'mc-cruce', gen: R => {
    const [v, el, c, a, id] = pk(R, P17());
    const grupo = e => (ELS()[e] || {}).grupo, otros = otrosP17(v, el, c, a);
    const fuertes = otros.filter(x => x.mis === 'e-carga-al-armar'), grp = otros.filter(x => x.mis === 'e-grupo-periodo');
    const wr = escoger(R, F(id), [[fuertes, 2], [grp, 1], [fuertes, 9], [grp, 9]], 4, kRaw);
    if (!wr) return null;
    const ionTxt = i => (carga(i) > 0 ? nomIon(i) : 'ion ' + nomIon(i)) + ' (' + F(i) + ')';
    const q = v === 'metal'
      ? 'En la tabla periódica, la casilla marcada con X es un metal de un grupo principal que forma un solo catión, con la carga típica de su grupo. ¿Cuál es la fórmula del compuesto que forma con el ' + ionTxt(a) + '?'
      : 'En la tabla periódica, la casilla marcada con X es un no metal que forma un anión monoatómico con la carga típica de su grupo. ¿Cuál es la fórmula del compuesto que forma con el ' + ionTxt(c) + '?';
    const cr = filasCruce(c, a);
    return {
      kind: 'grafica', fig: { kind: 'tablaPeriodica', marcas: { [el]: 'X' } }, q, o: [{ t: F(id) }].concat(wr),
      key: 'tabla|' + v + '|' + id, especies: [id, c, a],
      sol: { qsol: true, datos: [T('X: grupo ' + grupo(el) + ', período ' + (ELS()[el] || {}).periodo)], piden: 'La fórmula del compuesto.',
        idea: 'Grupo 1: carga $1+$; grupo 2: $2+$; aluminio: $3+$; grupo 17: $1-$; grupo 16: $2-$; grupo 15: $3-$. Después se cruzan las cargas.',
        pasos: [[T('X es ' + elNom(el) + ': ') + '\\ ' + ce(v === 'metal' ? c : a)].concat(cr.filas)], res: ce(id), verif: 'Las cargas del compuesto suman cero ✓' }
    };
  } });

  // ---- 18 · d2 · Diagrama de partículas de una sal o hidróxido → fórmula o nombre ----
  const P18 = memo(() => pool('hidroxido', 'oxisal').filter(id => { const A = info(id); return !A.hid && A.u && A.u.length === 2 && A.u.reduce((s, x) => s + x[1], 0) <= 5; }));
  P.push({ d: 2, kind: 'grafica', tipo: 'Diagrama de partículas de una sal o hidróxido', micro: 'mc-cruce', gen: R => {
    const id = pk(R, P18()), A = info(id), tot = A.u.reduce((s, x) => s + x[1], 0), k = tot <= 2 ? R.int(2, 4) : tot <= 3 ? R.int(2, 3) : 2;
    const [[cat, nc], [an, na]] = A.u, v = R.int(0, 1) ? 'formula' : 'nombre';
    const fig = { kind: 'particulas', cajas: [{ titulo: 'Sólido iónico', estado: 's', especies: [{ id: cat, n: nc * k }, { id: an, n: na * k }] }] };
    let ok, wr;
    if (v === 'formula') { ok = F(id); wr = disFormulas(R, id, 'stock'); } else { ok = nom(id, 'stock'); wr = disNombres(R, id, 'stock', ok); }
    if (!wr || !ok) return null;
    return {
      kind: 'grafica', fig,
      q: 'El diagrama representa una porción de un sólido iónico (cada grupo de esferas con signo es un ion). Cuenta los átomos de cada ion y la proporción entre iones. ¿' + (v === 'formula' ? 'Cuál es su fórmula' : 'Cuál es su nombre Stock') + '?',
      o: [{ t: ok }].concat(wr), key: 'part2|' + id + '|' + v + '|' + k, especies: [id, cat, an], ans: v === 'formula' ? { t: 'formula', id } : { t: 'nombre', id, sistema: 'stock' },
      sol: { qsol: true, datos: ['n(' + ce(cat) + ') = ' + nc * k, 'n(' + ce(an) + ') = ' + na * k], piden: v === 'formula' ? 'La fórmula del compuesto.' : 'Su nombre Stock.',
        idea: 'Primero se reconoce cada ion por sus átomos (por ejemplo, un azufre con cuatro oxígenos es el sulfato); luego la proporción entre iones da los subíndices.',
        pasos: [[(nc * k) + ' : ' + (na * k) + ' = ' + nc + ' : ' + na + '\\;\\Rightarrow\\; ' + ce(id), nc + '(' + sg(carga(cat)) + ') + ' + na + '(' + sg(carga(an)) + ') = 0'], [tabla4Tex([id])]],
        res: v === 'formula' ? ce(id) : T(ok), verif: 'Las cargas suman cero: $' + nc + '(' + sg(carga(cat)) + ') + ' + na + '(' + sg(carga(an)) + ') = 0$ ✓' }
    };
  } });

  // ---- 19 · d2 · Del nombre a la fórmula por el método del cruce (pasos) ----
  const P19 = memo(() => pool('oxido-basico', 'sal-binaria', 'hidroxido', 'oxisal').filter(id => { const A = info(id); if (A.hid || !A.u || A.u.length !== 2) return false; try { return N.cruce(A.cats[0], A.ans[0]).id === id; } catch (e) { return false; } }));
  P.push({ d: 2, kind: 'pasos', tipo: 'Método del cruce: del nombre a la fórmula', micro: 'mc-cruce', gen: R => {
    const id = pk(R, P19()), A = info(id), ss = ['stock', 'trad'].filter(s => nom(id, s)), s = pk(R, ss), nombre = nom(id, s);
    const wr = disFormulas(R, id, s); if (!wr) return null;
    const cr = filasCruce(A.cats[0], A.ans[0]);
    const sol = { qsol: true, datos: [T(nombre)], piden: 'La fórmula por el método del cruce.',
      idea: 'Del nombre salen los dos iones con sus cargas (' + nomIon(A.cats[0]) + ' y ' + nom(A.ans[0], 'comun') + '); se cruzan los valores de las cargas como subíndices y se simplifica.',
      pasos: [cr.filas], res: ce(id), verif: 'Suma de cargas igual a cero ✓' };
    const fg = figCruce(A.cats[0], A.ans[0]); if (fg) sol.fig = fg;
    return {
      kind: 'pasos', q: 'Escribe la fórmula del «' + nombre + '» con el método del cruce: identifica los iones, cruza las cargas y simplifica. ¿Qué fórmula obtienes?',
      o: [{ t: F(id) }].concat(wr), key: 'cruce|' + id + '|' + s, especies: [id, A.cats[0], A.ans[0]], ans: { t: 'formula', id },
      verif: { f: 'cruce', args: [A.cats[0], A.ans[0]], res: { id } }, sol
    };
  } });

  // ---- 20 · d3 · Fórmula → nombre: sales ácidas, básicas, dobles e hidratadas ----
  P.push({ d: 3, kind: 'problema', tipo: 'De fórmula a nombre: sales ácidas, básicas, dobles e hidratadas', gen: R => genF2N(R, 'f2n-cuat', CUAT(), { cualquiera: true }) });

  // ---- 21 · d3 · Nombre → fórmula: sales ácidas, básicas, dobles e hidratadas ----
  P.push({ d: 3, kind: 'problema', tipo: 'De nombre a fórmula: sales ácidas, básicas, dobles e hidratadas', gen: R => {
    const id = pk(R, CUAT()), ss = sistemas(id), s = pk(R, ss), nombre = nom(id, s);
    const wr = disFormulas(R, id, s, { hid: true }); if (!wr) return null;
    return { kind: 'problema', q: '¿Cuál es la fórmula del compuesto llamado «' + nombre + '» (nomenclatura ' + SIS[s] + ')?', o: [{ t: F(id) }].concat(wr),
      key: 'n2f-cuat|' + id + '|' + s, especies: [id], sol: solFormula(id, nombre, s), ans: { t: 'formula', id }, verif: { f: 'desdeNombre', args: [nombre], res: id } };
  } });

  // ---- 22 · d3 · Dos compuestos del mismo metal (concepciones 18 y 19) ----
  const P22 = memo(() => {
    const out = [], ids = P14();
    ids.forEach(a => ids.forEach(b => { if (a < b && tipoRel(info(a), info(b)) === 'carga') out.push(carga(info(a).cats[0]) < carga(info(b).cats[0]) ? [a, b] : [b, a]); }));
    return out;
  });
  P.push({ d: 3, kind: 'concepto', tipo: 'Dos compuestos del mismo metal (dos niveles)', micro: 'mc-oxidacion', gen: R => {
    const [lo, hi] = pk(R, P22()), tg = R.int(0, 1) ? hi : lo, ot = tg === hi ? lo : hi, orden = R.int(0, 1);
    const m = elIon(info(tg).cats[0]), qT = carga(info(tg).cats[0]), qO = carga(info(ot).cats[0]);
    const anEl = elIon(info(tg).ans[0]), sub = info(tg).u.find(([i]) => i === info(tg).cats[0])[1], subA = info(tg).u.find(([i]) => i !== info(tg).cats[0])[1];
    const Ft = F(tg), par = orden ? [lo, hi] : [hi, lo];
    const wr = [
      { t: 'En ' + Ft + ' el ' + elNom(m) + ' tiene número de oxidación $' + sg(qO) + '$, por eso se llama «' + nom(ot, 'trad') + '».', mis: 'm-oso-ico-stock' },
      { t: 'El nombre Stock de ' + Ft + ' es «' + nom(ot, 'stock') + '».', mis: 'e-numero-oxidacion' },
      { t: 'Los dos compuestos tienen el mismo nombre tradicional, «' + nom(tg, 'trad') + '», porque tienen los mismos elementos.', mis: 'm-oso-ico-stock' },
      { t: 'El sufijo de «' + nom(tg, 'trad') + '» indica cuántos átomos de ' + elNom(anEl) + ' tiene la fórmula, no el estado ' + deEl(m) + '.', mis: 'm-oso-ico-stock' }
    ];
    const w = [sub, subA].find(z => z !== qT && z !== qO);
    if (w) wr.push({ t: 'En ' + Ft + ' el ' + elNom(m) + ' tiene número de oxidación $+' + w + '$, igual a un subíndice de la fórmula.', mis: 'm-carga-vs-oxidacion' });
    return K.tt(R, {
      q: 'Los compuestos ' + F(par[0]) + ' y ' + F(par[1]) + ' contienen el mismo metal. ¿Qué afirmación sobre ' + Ft + ' es correcta?',
      ok: 'En ' + Ft + ' el ' + elNom(m) + ' tiene número de oxidación $' + sg(qT) + '$, el ' + (tg === hi ? 'mayor' : 'menor') + ' de sus dos estados: se llama «' + nom(tg, 'trad') + '» o «' + nom(tg, 'stock') + '».',
      wr,
      why: { ok: 'En la tradicional -oso es el menor y -ico el mayor de los dos estados del metal; Stock escribe el número exacto en romanos. El estado sale de la neutralidad de la fórmula.',
        wr: [{ t: '-oso siempre es +2 y -ico siempre es +3.', mis: 'm-oso-ico-stock' }, { t: 'El número de oxidación del metal es igual a su subíndice en la fórmula.', mis: 'm-carga-vs-oxidacion' },
          { t: 'La carga del ion (3+) y el número de oxidación (+3) se escriben igual, así que da lo mismo cómo se lea.', mis: 'm-carga-vs-oxidacion' }] },
      key: 'par|' + lo + '|' + hi + '|' + tg + '|' + orden, especies: [lo, hi],
      sol: { qsol: true, datos: [ce(lo), ce(hi)], piden: 'La afirmación correcta sobre ' + Ft + '.', idea: 'Se calcula el número de oxidación del metal en cada compuesto con la neutralidad y se comparan.',
        pasos: [[ecOx(lo, m), ecOx(hi, m)], [tabla4Tex([lo, hi])]], res: oxTex(m, qT) + '\\ ' + T('en ') + ce(tg), verif: 'Cada nombre corresponde a un estado distinto del metal ✓' }
    });
  } });

  // ---- 23 · d3 · Tipos de sal ----
  const SALES = ['sal-binaria', 'oxisal', 'sal-acida', 'sal-basica', 'sal-doble'];
  const P23 = memo(() => Object.keys(INFO()).filter(id => SALES.includes(INFO()[id].cl) && !INFO()[id].hid && sistemas(id).length));
  const WHY_SAL = {
    'sal-binaria': 'Un metal (o amonio) y un no metal sin oxígeno: el anión termina en -uro.',
    'oxisal': 'Un catión y un oxoanión, sin hidrógenos ni hidróxidos sobrantes: es una sal neutra.',
    'sal-acida': 'El anión conserva hidrógeno del ácido (hidrogeno- o bi-): el ácido se neutralizó solo en parte.',
    'sal-basica': 'Además del anión tiene iones hidróxido: la base se neutralizó solo en parte.',
    'sal-doble': 'Tiene dos cationes distintos con un mismo anión.'
  };
  const SAL_TXT = { 'sal-binaria': 'Sal binaria (neutra, sin oxígeno)', 'oxisal': 'Oxisal neutra', 'sal-acida': 'Sal ácida', 'sal-basica': 'Sal básica', 'sal-doble': 'Sal doble' };
  P.push({ d: 3, kind: 'concepto', tipo: 'Tipos de sal: neutra, ácida, básica o doble (dos niveles)', gen: R => {
    const id = pk(R, P23()), cl = info(id).cl, v = R.int(0, 1) ? 'nombre' : 'formula', s = pk(R, sistemas(id)), nombre = nom(id, s);
    return K.tt(R, {
      q: '¿Qué tipo de sal es ' + (v === 'nombre' ? 'el «' + nombre + '»' : F(id)) + '?', ok: SAL_TXT[cl],
      wr: SALES.filter(c => c !== cl).map(c => ({ t: SAL_TXT[c], mis: [c, cl].sort().join(' ') === 'oxisal sal-binaria' ? 'u2n-uro-ato' : 'u2n-tipo-sal' })),
      why: { ok: WHY_SAL[cl], wr: SALES.filter(c => c !== cl).map(c => ({ t: WHY_SAL[c], mis: 'u2n-tipo-sal' })) },
      key: 'sal|' + id + '|' + v + '|' + (v === 'nombre' ? s : ''), especies: [id], sol: solNombre(id, nombre, s)
    });
  } });

  // ---- 24 · d3 · Tabla de 4 columnas: encontrar la casilla con error ----
  const P24 = memo(() => BIN_ION().concat(BIN_COV().filter(id => info(id).cl !== 'hidracido'), TER(), CUAT()).filter(id => ['sis', 'stock', 'trad'].filter(s => nom(id, s)).length >= 2));
  const COL = { sis: 'Sistemática', stock: 'Stock', trad: 'Tradicional' };
  P.push({ d: 3, kind: 'grafica', tipo: 'Tabla de cuatro columnas: la casilla con error', gen: R => {
    const ids = K.pickN(R, P24(), 3), r = R.int(0, 2), id = ids[r];
    const ss = ['sis', 'stock', 'trad'].filter(s => nom(id, s) && disNom(id, s).some(x => !x.fake));
    if (!ss.length) return null;
    const s = pk(R, ss), mal = pk(R, disNom(id, s).filter(x => !x.fake));
    const celdas = [];
    ids.forEach((x, i) => ['sis', 'stock', 'trad'].forEach(k => { if (nomCelda(x, k) && !(i === r && k === s)) celdas.push('Fila ' + (i + 1) + ', columna ' + COL[k]); }));
    if (celdas.length < 4) return null;
    const ok = 'Fila ' + (r + 1) + ', columna ' + COL[s];
    const wr = K.pickN(R, celdas, 4).map(t => ({ t, mis: null }));
    const misT = (K.MIS[mal.mis] || {}).t;
    return {
      kind: 'grafica', q: 'En la tabla hay exactamente UNA casilla con un nombre incorrecto. ¿Cuál es? $$' + tabla4Tex(ids, { r, s, t: mal.t }) + '$$',
      o: [{ t: ok }].concat(wr), key: 'tabla4|' + ids.join(',') + '|' + r + '|' + s + '|' + mal.t, especies: ids,
      sol: { qsol: true, datos: ids.map(x => ce(x)), piden: 'La casilla con el nombre incorrecto.',
        idea: 'En la fila ' + (r + 1) + ' dice «' + mal.t + '», pero el nombre ' + SIS_ADJ[s] + ' correcto es «' + nom(id, s) + '».' + (misT ? ' Error típico: ' + misT.charAt(0).toLowerCase() + misT.slice(1) : ''),
        pasos: [filasComp(id).slice(0, -1), [tabla4Tex(ids)]], res: T(ok), verif: 'Con la casilla corregida, los tres nombres de cada fila llevan a la misma fórmula ✓' }
    };
  } });

  // ---- 25 · d3 · De tradicional a Stock y de Stock a tradicional (pasos) ----
  const P25 = memo(() => pool('oxido-basico', 'oxido-acido', 'sal-binaria', 'hidroxido', 'oxisal').filter(id => !info(id).hid && nom(id, 'trad') && nom(id, 'stock') && (multiMetal(id) || info(id).cl === 'oxido-acido')));
  const SUFTXT = { 'hipo-oso': 'hipo-…-oso', oso: '-oso', ico: '-ico', 'per-ico': 'per-…-ico' };
  P.push({ d: 3, kind: 'pasos', tipo: 'Cambiar de sistema: tradicional ↔ Stock', micro: 'mc-oxidacion', gen: R => {
    const id = pk(R, P25()), dir = R.int(0, 1) ? 'trad' : 'stock', desde = dir === 'trad' ? 'stock' : 'trad';
    const ok = nom(id, dir), dado = nom(id, desde), E = clave(id), x = oxDe(id, E);
    if (!ok || !dado || x == null) return null;
    const wr = disNombres(R, id, dir, ok); if (!wr) return null;
    const est = info(id).cl === 'oxido-acido' ? Object.keys({ 1: 0 }) && posit(E) : posit(E);
    const suf = N.sufijo(E, x);
    return {
      kind: 'pasos', q: 'Un compuesto se llama «' + dado + '» (nomenclatura ' + SIS[desde] + '). ¿Cuál es su nombre en la nomenclatura ' + SIS[dir] + '?',
      o: [{ t: ok }].concat(wr), key: 'cambio|' + id + '|' + dir, especies: [id], ans: { t: 'nombre', id, sistema: dir },
      verif: { f: 'nombre', args: [id, dir], res: ok },
      sol: { qsol: true, datos: [T(dado)], piden: 'El nombre ' + SIS_ADJ[dir] + '.',
        idea: 'Los dos nombres comparten el número de oxidación ' + deEl(E) + ': Stock lo escribe en romanos y la tradicional lo indica con el sufijo según la lista de estados del elemento.',
        pasos: [[T('Estados positivos ' + deEl(E) + ': ') + '\\ ' + est.map(sg).join(',\\ '), T(dado) + '\\;\\Rightarrow\\; ' + oxTex(E, x) + (suf ? '\\;\\Rightarrow\\; ' + T(SUFTXT[suf] || suf) + '\\ \\text{y}\\ ' + T(romano(x)) : ''), T('Fórmula: ') + '\\ ' + ce(id)], [tabla4Tex([id])]],
        res: T(ok), verif: 'Los dos nombres llevan a ' + F(id) + ' ✓' }
    };
  } });

  // ---- 26 · d3 · Número de oxidación en sales y ácidos de varios elementos (pasos) ----
  const FIJOS = ['Li', 'Na', 'K', 'Mg', 'Ca', 'Ba', 'Al', 'Zn', 'Ag', 'H', 'O'];
  const P26 = memo(() => {
    const out = [];
    pool('oxacido', 'oxisal', 'sal-acida', 'sal-basica', 'sal-doble').forEach(id => {
      if (info(id).hid) return;
      const c = Q.parse(id).comp, els = Object.keys(c), libres = els.filter(e => !FIJOS.includes(e));
      if (libres.length !== 1 || els.length < 3) return;
      if (oxDe(id, libres[0]) == null) return;
      out.push([id, libres[0]]);
    });
    return out;
  });
  P.push({ d: 3, kind: 'pasos', tipo: 'Número de oxidación en sales y ácidos de tres o más elementos', micro: 'mc-oxidacion', gen: R => {
    const [id, E] = pk(R, P26()), p = Q.parse(id).comp, ox = Q.ox(id), x = ox[E], n = p[E];
    const suma = filtro => Object.keys(p).filter(e => e !== E && filtro(e)).reduce((s, e) => s + p[e] * ox[e], 0);
    const metal = e => !['H', 'O'].includes(e);
    const cands = [{ v: -suma(e => !metal(e)) / n, mis: 'm-carga-vs-oxidacion' }, { v: -suma(e => e !== 'H') / n, mis: 'e-numero-oxidacion' },
      { v: x * n, mis: 'e-numero-oxidacion' }, { v: -x, mis: 'e-numero-oxidacion' },
      { v: -(suma(e => e !== 'O') - p.O) / n, mis: 'u2n-familia' },
      { v: -(Object.keys(p).filter(e => e !== E).reduce((s, e) => s + (metal(e) ? 1 : p[e]) * ox[e], 0)) / n, mis: 'e-numero-oxidacion' }];
    posit(E).filter(w => w !== x).forEach(w => cands.push({ v: w, mis: 'e-numero-oxidacion' }));
    const o = opcOx(R, x, cands); if (!o) return null;
    const otros = Object.keys(p).filter(e => e !== E);
    return {
      kind: 'pasos', q: '¿Cuál es el número de oxidación ' + deEl(E) + ' en ' + F(id) + (nom(id, 'trad') ? ' (' + nom(id, 'trad') + ')' : '') + '?', o, sort: true,
      key: 'ox3|' + id + '|' + E, especies: [id], ans: { t: 'num', v: x, u: '' }, verif: { f: 'ox', args: [id], res: { [E]: x } },
      sol: { qsol: true, datos: [ce(id)], piden: 'El número de oxidación ' + deEl(E) + '.',
        idea: 'Se fijan primero los números conocidos (metales de los grupos 1 y 2, aluminio, cinc y plata con su carga; hidrógeno $+1$; oxígeno $-2$) y se plantea que la suma de toda la fórmula, multiplicando cada uno por su subíndice, es cero.',
        pasos: [[T('Conocidos: ') + '\\ ' + otros.map(e => oxTex(e, ox[e])).join(',\\ '), ecOx(id, E)]], res: oxTex(E, x),
        verif: 'Suma: ' + '$' + Object.keys(p).map(e => (p[e] > 1 ? p[e] : '') + '(' + sg(ox[e]) + ')').join(' + ') + ' = 0$ ✓' }
    };
  } });

  // ---- 27 · d3 · Del ácido a la sal (pasos) ----
  const P27 = memo(() => {
    const out = [], I = INFO();
    pool('oxacido', 'hidracido').forEach(ac => {
      const a = I[ac].ans[0]; if (!a) return;
      Object.keys(I).forEach(sal => { const S = I[sal]; if (S.hid || !S.u || S.u.length !== 2 || S.ans[0] !== a || S.cats[0] === 'H^+' || !conDis(sal)) return; out.push([ac, sal]); });
    });
    return out;
  });
  P.push({ d: 3, kind: 'pasos', tipo: 'Del ácido a la sal: -hídrico → -uro, -oso → -ito, -ico → -ato', micro: 'mc-cruce', gen: R => {
    const [ac, sal] = pk(R, P27()), S = info(sal), cat = S.cats[0], an = S.ans[0], v = R.int(0, 1) ? 'formula' : 'nombre';
    const acNom = info(ac).cl === 'hidracido' ? nom(ac, 'ac') : nom(ac, 'trad');
    let ok, wr;
    if (v === 'formula') { ok = F(sal); wr = disFormulas(R, sal, 'trad'); } else { ok = nom(sal, 'trad'); wr = disNombres(R, sal, 'trad', ok); }
    if (!ok || !wr || !acNom) return null;
    let cr; try { cr = filasCruce(cat, an); } catch (e) { return null; }
    return {
      kind: 'pasos', q: 'El «' + acNom + '» se neutraliza con una base que aporta el ' + nomIon(cat) + ' (' + F(cat) + ') y se forma una sal (además de agua). ¿Cuál es ' + (v === 'formula' ? 'la fórmula' : 'el nombre tradicional') + ' de la sal?',
      o: [{ t: ok }].concat(wr), key: 'acsal|' + ac + '|' + sal + '|' + v, especies: [ac, sal, cat, an],
      ans: v === 'formula' ? { t: 'formula', id: sal } : { t: 'nombre', id: sal, sistema: 'trad' },
      sol: { qsol: true, datos: [T(acNom) + '\\ =\\ ' + ce(ac), ce(cat)], piden: v === 'formula' ? 'La fórmula de la sal.' : 'El nombre tradicional de la sal.',
        idea: 'El ácido pierde sus hidrógenos y deja el anión: -hídrico pasa a -uro, -oso a -ito e -ico a -ato. Luego se cruza el anión con el catión.',
        pasos: [[ce(ac) + '\\;\\longrightarrow\\; ' + T('anión ') + ce(an) + '\\ \\ ' + T('(' + nom(an, 'comun') + ')')].concat(cr.filas)], res: v === 'formula' ? ce(sal) : T(ok),
        verif: 'La sal ' + F(sal) + ' es neutra y conserva el anión del ácido ✓' }
    };
  } });

  // ---- 28 · d3 · El mismo estado de oxidación en otro compuesto (pasos) ----
  const P28 = memo(() => {
    const out = [], I = INFO(), ids = Object.keys(I).filter(id => multiMetal(id) && !I[id].hid && I[id].u.length === 2 && conDis(id));
    ids.forEach(a => ids.forEach(b => { if (a !== b && I[a].cats[0] === I[b].cats[0] && I[a].ans[0] !== I[b].ans[0]) out.push([a, b]); }));
    return out;
  });
  P.push({ d: 3, kind: 'pasos', tipo: 'Mismo número de oxidación del metal en otro compuesto', micro: 'mc-cruce', gen: R => {
    const [a, b] = pk(R, P28()), A = info(a), B = info(b), cat = A.cats[0], m = elIon(cat), x = carga(cat), an = B.ans[0];
    const extra = [{ t: F(a), mis: 'u2n-familia' }];
    const wr = disFormulas(R, b, 'stock', { extra }); if (!wr) return null;
    const cr = filasCruce(cat, an);
    return {
      kind: 'pasos', q: 'En ' + F(a) + ' el ' + elNom(m) + ' tiene cierto número de oxidación. ¿Cuál es la fórmula del compuesto del ' + elNom(m) + ', con ese mismo número de oxidación, y el ion ' + nom(an, 'comun') + ' (' + F(an) + ')?',
      o: [{ t: F(b) }].concat(wr), key: 'mismo|' + a + '|' + b, especies: [a, b, cat, an], ans: { t: 'formula', id: b },
      verif: { f: 'cruce', args: [cat, an], res: { id: b } },
      sol: { qsol: true, datos: [ce(a), ce(an)], piden: 'La fórmula del nuevo compuesto.',
        idea: 'Primero se halla el número de oxidación del metal con la neutralidad de la primera fórmula; ese valor es la carga del catión que se cruza con el nuevo anión.',
        pasos: [[ecOx(a, m)].concat(cr.filas), [tabla4Tex([a, b])]], res: ce(b), verif: 'En los dos compuestos el ' + elNom(m) + ' tiene $' + sg(x) + '$ ✓' }
    };
  } });

  // =====================================================================================================
  // Teoría (clase tipo pizarra en tres niveles)
  // =====================================================================================================
  const n = (id, s) => nom(id, s) || '—';
  const cruceTeo = (c, a) => { try { return '$$' + cruceTex(c, a) + '$$'; } catch (e) { return ''; } };
  const EL_OX = ['H', 'Li', 'Na', 'K', 'Ag', 'Mg', 'Ca', 'Ba', 'Zn', 'Al', 'Cu', 'Hg', 'Fe', 'Co', 'Ni', 'Sn', 'Pb', 'Cr', 'Mn', 'C', 'Si', 'N', 'P', 'S', 'F', 'Cl', 'Br', 'I', 'O'];
  const tablaOx = () => '<table class="demo"><tr><th>Elemento</th><th>Números de oxidación</th></tr>' +
    EL_OX.filter(e => ELS()[e]).map(e => '<tr><td>' + elNom(e) + ' ($\\ce{' + e + '}$)</td><td>' + (ELS()[e].ox || []).map(v => '$' + sg(v) + '$').join(', ') + '</td></tr>').join('') + '</table>';
  const IONES_T = ['NH4^+', 'H3O^+', 'OH^-', 'CN^-', 'O2^2-', 'NO3^-', 'NO2^-', 'SO4^2-', 'SO3^2-', 'HSO4^-', 'CO3^2-', 'HCO3^-', 'PO4^3-', 'HPO4^2-', 'H2PO4^-', 'ClO^-', 'ClO2^-', 'ClO3^-', 'ClO4^-', 'MnO4^-', 'CrO4^2-', 'Cr2O7^2-', 'CH3COO^-'];
  const tablaIones = () => '<table class="demo"><tr><th>Ion</th><th>Nombre</th><th>Nombre sistemático</th></tr>' +
    IONES_T.filter(i => ION()[i]).map(i => '<tr><td>' + F(i) + '</td><td>' + (nomIon(i) || '—') + '</td><td>' + (nom(i, 'sis') || '—') + '</td></tr>').join('') + '</table>';
  const ex = ids => tabla4Html(ids.filter(id => CMP()[id]));

  function teoria() {
    const fc = figCruce('Fe^3+', 'O^2-');
    return K.teo({
      intro: tx`<p>Una fórmula dice qué átomos hay y en qué proporción; un nombre dice lo mismo con palabras. En esta clase aprenderás a pasar de una a otro en los <b>tres sistemas</b> que pide el examen: <b>sistemático</b> (prefijos), <b>Stock</b> (números romanos) y <b>tradicional</b> (sufijos -oso / -ico, hipo-, per-, -ito / -ato). La herramienta que une todo es el <b>número de oxidación</b>: con él sabes qué ion forma cada elemento y cómo se combinan. Los estados de oxidación y los iones se repasan también con las tarjetas de memoria de este tema.</p>`,
      ideas: [
        { t: '1. El número de oxidación',
          macro: 'El hierro forma dos óxidos distintos: uno negro y la herrumbre rojiza. Tienen los mismos elementos pero propiedades diferentes, porque cada átomo de hierro cedió distinto número de electrones.',
          submicro: 'En un compuesto iónico cada átomo de hierro perdió 2 o 3 electrones. En uno covalente no hay transferencia completa, pero se cuentan los electrones como si el átomo más electronegativo se los quedara todos: esa cuenta formal es el número de oxidación.',
          simbolico: tx`Reglas: (1) elemento libre: $0$; (2) ion monoatómico: su carga; (3) oxígeno: $-2$ (en peróxidos, $-1$); (4) hidrógeno: $+1$ ($-1$ con metales y con elementos menos electronegativos que él, como Si o B); (5) grupo 1: $+1$, grupo 2: $+2$, aluminio $+3$, flúor $-1$; (6) la suma es $0$ en un compuesto y es la carga en un ion. Ejemplo: en $\ce{H2SO4}$, $2(+1) + x + 4(-2) = 0$, así que $x = +6$ y se escribe $\overset{+6}{\ce{S}}$.` },
        { t: '2. Carga de un ion y número de oxidación no son lo mismo',
          macro: 'Una disolución de sulfato de cobre(II) conduce la electricidad porque contiene iones con carga real. El número de oxidación, en cambio, no se mide: se calcula con reglas.',
          submicro: tx`La carga es el exceso o la falta real de electrones de TODA la partícula: el ion $\ce{Fe^3+}$ tiene 3 electrones menos que protones; el ion sulfato tiene 2 electrones de más repartidos entre 5 átomos. El número de oxidación se asigna a CADA átomo.`,
          simbolico: tx`Carga: número ANTES del signo, arriba a la derecha: $\ce{Fe^3+}$, $\ce{SO4^2-}$. Número de oxidación: signo ANTES del número, sobre el símbolo: $\overset{+3}{\ce{Fe}}$. En $\ce{SO4^2-}$ la carga es $2-$, el azufre es $\overset{+6}{\ce{S}}$ y cada oxígeno es $\overset{-2}{\ce{O}}$. Solo en un ion monoatómico coinciden en valor.` },
        { t: '3. Tres sistemas para un mismo compuesto',
          macro: 'La misma sustancia aparece con nombres distintos en un libro, en una etiqueta y en el examen. Los tres son correctos si siguen su regla.',
          submicro: tx`Los tres nombres describen la misma unidad fórmula, con 2 iones $\ce{Fe^3+}$ y 3 iones $\ce{O^2-}$, desde puntos de vista distintos: cuántos átomos hay (sistemática), qué número de oxidación tiene el metal (Stock) o cuál de sus estados usa (tradicional).`,
          simbolico: 'Sistemática: prefijos (mono, di, tri, tetra, penta, hexa, hepta) que copian los subíndices. Stock: número de oxidación en romanos entre paréntesis, solo si el elemento tiene más de un estado. Tradicional: sufijos -oso (estado menor) e -ico (mayor), con hipo- y per- cuando hay cuatro estados.' + ex(['Fe2O3', 'FeO', 'SO3', 'NaCl']) },
        { t: '4. -oso e -ico no son números',
          macro: 'El «cloruro cuproso» y el «cloruro ferroso» terminan igual, pero el cobre y el hierro no tienen el mismo número de oxidación en ellos.',
          submicro: tx`-oso solo dice «el menor de los dos estados» y -ico «el mayor». El cobre usa $+1$ y $+2$; el hierro, $+2$ y $+3$; el estaño y el plomo, $+2$ y $+4$. Por eso -oso no siempre es (II) ni -ico siempre (III).`,
          simbolico: ex(['CuCl', 'CuCl2', 'FeCl2', 'FeCl3', 'SnCl2', 'SnCl4']) },
        { t: '5. Método del cruce',
          macro: 'Un compuesto iónico es eléctricamente neutro: la sal de mesa no da descargas. Por eso las cargas positivas y negativas deben compensarse.',
          submicro: tx`Se toman tantos cationes y aniones como haga falta para que la carga total sea cero: con $\ce{Fe^3+}$ y $\ce{O^2-}$ se necesitan 2 iones de hierro ($+6$) y 3 de óxido ($-6$).`,
          simbolico: tx`Se escribe cada ion con su carga, el VALOR de la carga de cada uno pasa como subíndice del otro y se simplifica si se puede. Un ion poliatómico que se repite va entre paréntesis.` + cruceTeo('Fe^3+', 'O^2-') + cruceTeo('Ca^2+', 'O^2-') + cruceTeo('Al^3+', 'SO4^2-'),
          fig: fc },
        { t: '6. Óxidos básicos (metal + oxígeno)',
          macro: 'La cal viva es un óxido de metal: un sólido blanco que con agua forma una base, la cal apagada ($\\ce{CaO + H2O -> Ca(OH)2}$). La herrumbre también es un óxido de metal, pero no reacciona con el agua.',
          submicro: tx`Red de cationes metálicos e iones $\ce{O^2-}$; el oxígeno tiene $-2$.`,
          simbolico: '«Óxido de» + metal. Sistemática: «trióxido de dihierro». Stock: «óxido de hierro(III)». Tradicional: «óxido férrico»; si el metal tiene un solo estado, «óxido de sodio».' + ex(['CaO', 'Fe2O3', 'Cu2O', 'PbO2']),
          fig: { kind: 'particulas', cajas: [{ titulo: 'Óxido de hierro(III)', estado: 's', especies: [{ id: 'Fe^3+', n: 4 }, { id: 'O^2-', n: 6 }] }] } },
        { t: '7. Óxidos ácidos («anhídridos»)',
          macro: 'El dióxido de carbono que exhalamos y el trióxido de azufre de la lluvia ácida son óxidos de no metal; con agua forman ácidos.',
          submicro: tx`Moléculas covalentes de no metal y oxígeno: $\ce{SO3 + H2O -> H2SO4}$.`,
          simbolico: 'Se nombran por sistemática y Stock como cualquier óxido. En la tradicional se llaman <b>anhídridos</b>: «anhídrido» es SOLO el nombre tradicional del óxido ácido, no otra sustancia. El sufijo sigue la serie del no metal (hipo-…-oso, -oso, -ico, per-…-ico).' + ex(['CO2', 'SO2', 'SO3', 'N2O5', 'Cl2O7']) },
        { t: '8. Peróxidos',
          macro: 'El agua oxigenada desinfecta y el peróxido de sodio libera oxígeno: son más oxidantes que los óxidos.',
          submicro: tx`Contienen el ion peróxido, $\ce{O2^2-}$: dos oxígenos unidos entre sí, cada uno con $-1$.`,
          simbolico: '«Peróxido de» + metal. No se simplifica el subíndice del oxígeno: el peróxido de sodio no es un óxido.' + ex(['Na2O', 'Na2O2', 'BaO', 'BaO2']) },
        { t: '9. Hidruros',
          macro: 'Los hidruros de metal son sólidos que reaccionan con agua liberando hidrógeno; los de no metal son gases, como el amoníaco.',
          submicro: tx`En los hidruros metálicos el hidrógeno gana un electrón (ion $\ce{H-}$, con $-1$). En los no metálicos se comparte en enlaces covalentes y el hidrógeno tiene $+1$.`,
          simbolico: 'Metálicos: «hidruro de» + metal (sistemática con prefijo: «dihidruro de calcio»). No metálicos: sistemática («trihidruro de nitrógeno») o nombre común (amoníaco, metano).' + ex(['NaH', 'CaH2', 'AlH3', 'NH3', 'CH4']) },
        { t: '10. Hidrácidos',
          macro: 'El cloruro de hidrógeno es un gas; disuelto en agua es el ácido clorhídrico del estómago y de la limpieza.',
          submicro: tx`Moléculas de hidrógeno y un no metal de los grupos 16 o 17, sin oxígeno. En agua liberan iones $\ce{H+}$.`,
          simbolico: tx`Como gas: «-uro de hidrógeno», $\ce{HCl(g)}$. En disolución acuosa: «ácido» + raíz + «-hídrico», $\ce{HCl(ac)}$.` + ex(['HCl', 'HBr', 'HI', 'H2S']) },
        { t: '11. Sales binarias',
          macro: 'La sal de mesa y la galena (mineral de plomo) son sales binarias: sólidos cristalinos de metal y no metal.',
          submicro: 'Red de cationes metálicos y aniones monoatómicos sin oxígeno.',
          simbolico: 'Anión terminado en -uro + «de» + metal (Stock o -oso/-ico). Sistemática con prefijos: «tricloruro de hierro».' + ex(['NaCl', 'FeCl3', 'CuS', 'Al2S3', 'Mg3N2']) },
        { t: '12. Hidróxidos',
          macro: 'La soda cáustica y la cal apagada son bases: jabonosas al tacto y corrosivas.',
          submicro: tx`Cationes metálicos e iones hidróxido, $\ce{OH-}$ (carga $1-$).`,
          simbolico: tx`«Hidróxido de» + metal. Si hay más de un $\ce{OH-}$, va entre paréntesis: $\ce{Ca(OH)2}$.` + ex(['NaOH', 'Ca(OH)2', 'Fe(OH)3', 'CuOH']) },
        { t: '13. Oxácidos',
          macro: 'El ácido sulfúrico de las baterías y el nítrico son ácidos que contienen oxígeno.',
          submicro: tx`Moléculas de hidrógeno, un no metal y oxígeno. En agua ceden iones $\ce{H+}$ y dejan un oxoanión.`,
          simbolico: tx`Tradicional: «ácido» + raíz con hipo-…-oso, -oso, -ico o per-…-ico según el número de oxidación del no metal (cloro: $+1$, $+3$, $+5$, $+7$). Sistemática: oxoanión + «de hidrógeno», «tetraoxosulfato(VI) de hidrógeno».` + ex(['HClO', 'HClO2', 'HClO3', 'HClO4', 'H2SO4', 'HNO3']) },
        { t: '14. Iones poliatómicos comunes',
          macro: 'Muchas etiquetas nombran iones: nitratos en fertilizantes, carbonatos en antiácidos, fosfatos en detergentes.',
          submicro: 'Grupos de átomos unidos covalentemente que, como conjunto, tienen carga. Se mantienen enteros dentro de la sal.',
          simbolico: 'El anión de un oxácido cambia -oso por -ito e -ico por -ato (hipo- y per- se conservan); hidrogeno- (o bi-) indica que conserva hidrógeno.' + tablaIones() },
        { t: '15. Oxisales',
          macro: 'El yeso, el mármol y el salitre son oxisales: sólidos que vienen de un oxácido cuyo hidrógeno se cambió por un metal.',
          submicro: 'Red de cationes metálicos (o amonio) y oxoaniones.',
          simbolico: 'Oxoanión + «de» + catión: «sulfato de hierro(III)», «nitrato de plata». Sistemática: «tetraoxosulfato(VI) de hierro(III)».' + ex(['CaCO3', 'KNO3', 'Fe2(SO4)3', 'NaClO', 'KMnO4']) },
        { t: '16. Sales ácidas',
          macro: 'El bicarbonato de sodio de la cocina es una sal ácida.',
          submicro: tx`El ácido perdió solo parte de sus hidrógenos: el anión conserva uno o dos, como $\ce{HCO3-}$ o $\ce{H2PO4-}$.`,
          simbolico: 'Stock: «hidrogeno» + anión («hidrogenocarbonato de sodio»). Tradicional: «bi-» cuando el ácido tenía 2 hidrógenos (bicarbonato) o «ácido / diácido» (fosfato ácido).' + ex(['NaHCO3', 'NaHSO4', 'Na2HPO4', 'NaH2PO4']) },
        { t: '17. Sales básicas, dobles e hidratadas',
          macro: 'El alumbre usado para clarificar agua es una sal doble; el sulfato de cobre azul es una sal hidratada.',
          submicro: tx`Sal básica: además del anión tiene iones $\ce{OH-}$. Sal doble: dos cationes distintos. Sal hidratada: moléculas de agua dentro del cristal.`,
          simbolico: '«Hidroxi» + anión (básicas), los dos cationes unidos por «y» (dobles), «pentahidratado» al final (hidratos).' + ex(['Mg(OH)Cl', 'Al(OH)SO4', 'KNaSO4', 'KAl(SO4)2', 'CuSO4*5H2O']) },
        { t: '18. De fórmula a nombre y de nombre a fórmula',
          macro: 'En el examen te darán una fórmula y te pedirán un nombre, o al revés, en un sistema concreto o en cualquiera.',
          submicro: 'Toda fórmula iónica es un catión y un anión en la proporción que hace cero la carga total; toda fórmula covalente se nombra contando átomos.',
          simbolico: 'Fórmula → nombre: (1) identifica la familia; (2) calcula el número de oxidación del elemento clave; (3) aplica la regla del sistema pedido. Nombre → fórmula: (1) identifica los iones y sus cargas; (2) cruza; (3) simplifica; (4) comprueba que la suma sea cero.' }
      ],
      regla: tx`<b>Regla de oro:</b> la suma de los números de oxidación es $0$ en un compuesto y es igual a la carga en un ion. Con ella se elige el romano de Stock, el sufijo tradicional y los subíndices del cruce.`,
      si: ['Para nombrar óxidos, peróxidos, hidruros, hidrácidos, sales binarias, hidróxidos, oxácidos, oxisales y sales ácidas, básicas, dobles e hidratadas.', 'Para armar la fórmula de un compuesto iónico a partir de su nombre.'],
      no: ['Los compuestos orgánicos (metano, etanol, glucosa) siguen otra nomenclatura.', 'No cambies un subíndice para «arreglar» una fórmula: sale otra sustancia.'],
      porque: 'Los nombres no son etiquetas sueltas: cada sistema codifica la misma información (qué iones hay y en qué proporción) de una forma distinta. Si sabes el número de oxidación y la carga de los iones, puedes reconstruir cualquiera de los tres nombres y la fórmula.',
      convenciones: [
        'Sistemática en la variante «oxo»: «tetraoxosulfato(VI) de hidrógeno». El prefijo mono- solo se escribe en «monóxido».',
        'Stock: el número romano va solo si el elemento tiene más de un estado de oxidación positivo (sodio, calcio, aluminio, cinc y plata no lo llevan).',
        'Tradicional: con un solo estado se usa «de» + metal (óxido de sodio; también se acepta «óxido sódico»). Cromo y manganeso como metales: $+2$ -oso y $+3$ -ico; el manganeso(IV) no tiene nombre tradicional.',
        'Óxidos de no metal: «anhídrido» en la tradicional. El monóxido de carbono, el monóxido de nitrógeno y el monóxido de dinitrógeno son óxidos neutros (sin nombre de anhídrido).',
        'Al responder por escrito se acepta cualquier sistema válido salvo que se pida uno; no importan mayúsculas ni tildes. Se escribe «cinc» (se acepta «zinc»).'
      ],
      extra: '<h4>Tabla de estados de oxidación de los elementos comunes</h4>' + tablaOx()
    });
  }

  // =====================================================================================================
  // Registro
  // =====================================================================================================
  let teo = '';
  try { teo = teoria(); } catch (e) { console.error('Rumbo · data-qui-u2n.js: no se pudo armar la teoría de qu23: ' + e.message); }
  let ejEst = null;
  try {
    ejEst = { static: {
      q: tx`Escribe la fórmula del compuesto que forman los iones $\ce{Fe^3+}$ y $\ce{O^2-}$ y sus tres nombres.`,
      sol: { qsol: true, datos: [ce('Fe^3+'), ce('O^2-')], piden: 'La fórmula por el método del cruce y la tabla de cuatro columnas.',
        idea: 'Se cruzan los valores de las cargas y se comprueba la neutralidad; el hierro tiene dos estados ($+2$ y $+3$), así que en Stock lleva (III) y en la tradicional el sufijo -ico.',
        pasos: [filasCruce('Fe^3+', 'O^2-').filas, [cruceTex('Fe^3+', 'O^2-')], [tabla4Tex(['Fe2O3'])]], res: ce('Fe2O3'),
        verif: 'Neutralidad: $2(+3) + 3(-2) = 0$ ✓' },
      fig: figCruce('Fe^3+', 'O^2-') || undefined
    } };
  } catch (e) { ejEst = null; }

  C.qu23 = {
    objetivo: [
      'Asignar números de oxidación con reglas y distinguirlos de la carga de un ion.',
      'Nombrar óxidos, peróxidos, hidruros, hidrácidos, sales binarias, hidróxidos, oxácidos, oxisales y sales ácidas, básicas y dobles en los sistemas sistemático, Stock y tradicional.',
      'Escribir la fórmula a partir del nombre con el método del cruce, usando los iones poliatómicos comunes.'
    ],
    teoria: teo,
    ej: [[18, 3], [10, 5]].concat(ejEst ? [ejEst] : []),
    errores: [
      tx`Confundir carga y número de oxidación: la carga se escribe $\ce{Fe^3+}$ (número antes del signo) y el número de oxidación $\overset{+3}{\ce{Fe}}$ (signo antes del número).`,
      tx`Creer que -oso es siempre (II) y -ico siempre (III): el cobre usa $+1$ (cuproso) y $+2$ (cúprico); el estaño, $+2$ y $+4$.`,
      tx`Cruzar sin simplificar o con la carga equivocada: $\ce{Ca^2+}$ y $\ce{O^2-}$ dan $\ce{CaO}$; con $\ce{Fe^2+}$ en lugar de $\ce{Fe^3+}$ sale $\ce{FeO}$, otra sustancia.`,
      tx`Olvidar el paréntesis de un ion poliatómico repetido: $\ce{Al2(SO4)3}$, no «Al2SO43».`.replace('«Al2SO43»', 'tres sulfatos sin paréntesis'),
      tx`Confundir -uro con -ato: $\ce{Na2S}$ es sulfuro de sodio y $\ce{Na2SO4}$ es sulfato de sodio.`,
      tx`Llamar igual al gas y a la disolución: $\ce{HCl(g)}$ es cloruro de hidrógeno y $\ce{HCl(ac)}$ es ácido clorhídrico.`,
      tx`Pensar que «anhídrido» es una sustancia distinta del óxido ácido: $\ce{SO3}$ es trióxido de azufre, óxido de azufre(VI) o anhídrido sulfúrico.`,
      tx`Poner número romano a un metal de un solo estado («cloruro de sodio(I)») o quitárselo a uno de varios («óxido de hierro»).`,
      tx`Igualar a cero la suma de números de oxidación en un ion: en $\ce{SO4^2-}$ la suma es $-2$, por eso el azufre es $+6$.`
    ],
    tarjetas: [
      { mazo: 'oxidacion', t: 'Estados de oxidación de los elementos comunes' },
      { mazo: 'iones', t: 'Iones: fórmula y nombre' },
      { mazo: 'nombres', t: 'Compuestos: fórmula y nombre en los tres sistemas' }
    ],
    preguntas: P
  };
})();
