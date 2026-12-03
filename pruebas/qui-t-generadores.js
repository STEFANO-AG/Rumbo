/* Pruebas de los generadores (diseño §8.3 y §11): para cada plantilla de Química y N semillas.
 * Sin excepción · opciones suficientes y distintas · ningún distractor igual a la correcta (texto ni valor a <= 2 %) ·
 * numéricas ordenadas · key presente y >= 30 instancias distintas · especies y reacciones en el catálogo ·
 * verif recalculado con RQUI · why en 'concepto' · ans coherente · figuras con alt y átomos conservados ·
 * misma semilla = misma instancia. */
'use strict';

const KINDS = ['concepto', 'grafica', 'problema', 'pasos'];
const TOL_DIS = 0.02;
const MAX_POR_CAT = 3;

const norm = s => String(s == null ? '' : s).replace(/\$/g, '').replace(/\s+/g, '').replace(/\{,\}/g, ',');
const esNum = x => typeof x === 'number' && isFinite(x);

// Extrae el contenido de cada \ce{...} (llaves balanceadas).
function contenidosCe(s) {
  const out = []; const re = /\\ce\s*\{/g; let m;
  while ((m = re.exec(s))) {
    let d = 1, j = re.lastIndex;
    while (j < s.length && d > 0) { if (s[j] === '{') d++; else if (s[j] === '}') d--; j++; }
    out.push(s.slice(re.lastIndex, j - 1)); re.lastIndex = j;
  }
  return out;
}
// Especies (ids candidatos) de un \ce{...}: [{token, candidatos[]}]
function especiesDeCe(c) {
  c = c.replace(/(?:<=>|<->|->|<-|=>|<=)\s*\[[^\]]*\]/g, ' -> ');
  return c.split(/\s*(?:<=>|<->|->|<-|<=|=>|=)\s*/).flatMap(lado => lado.split(/\s+\+\s+|\s*\+(?=\s*\d*[A-Z(])/)).map(tok => {
    let s = tok.trim();
    if (!s) return null;
    s = s.replace(/^\d+(?:[.,/]\d+)?\s*/, '');
    s = s.replace(/\((?:s|l|g|aq|ac)\)/g, '');
    s = s.replace(/[{}]/g, '').replace(/\s+/g, '');
    if (!s || /^[^A-Z]/.test(s) || /[\\\[\]]/.test(s)) return null;      // e-, nuclear, grupos raros: no se validan aquí
    const c1 = [s, s.replace(/[v^]$/, ''), s.replace(/(\d*[+-])$/, '^$1'), s.replace(/[v^]$/, '').replace(/(\d*[+-])$/, '^$1')];
    return { token: s, cand: c1 };
  }).filter(Boolean);
}
function igualesRes(a, b) {
  if (esNum(a) && esNum(b)) return Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b));
  if (Array.isArray(b)) return Array.isArray(a) && a.length === b.length && b.every((x, i) => igualesRes(a[i], x));
  if (b && typeof b === 'object') return a && typeof a === 'object' && Object.keys(b).every(k => igualesRes(a[k], b[k]));
  return typeof a === 'string' && typeof b === 'string' ? norm(a).toLowerCase() === norm(b).toLowerCase() : a === b;
}

// Mayor número de cifras significativas que se escribe en el texto de una opción (TeX con coma decimal {,}).
// Plantillas conocidas con distractores de muchas cifras (fuera del alcance de T24-cifras; se reportan al coordinador).
const CIFRAS_CONOCIDAS = new Set([]);
function cifrasSig(txt) {
  let mx = 0;
  (String(txt).replace(/\\[a-zA-Z]+/g, ' ').replace(/\{,\}/g, '.').replace(/\\,/g, '').match(/\d[\d.]*/g) || []).forEach(m => {
    const d = m.replace('.', '').replace(/^0+/, '').replace(/0+$/, ''); if (d.length > mx) mx = d.length;
  });
  return mx;
}

module.exports = (ctx, t) => {
  const necesitaPlantillas = () => {
    if (!ctx.qui) t.pendiente('el ensamblador data-qui.js nuevo aún no existe (T12)');
    if (!ctx.qids.length) t.pendiente('no hay plantillas todavía (data-qui-*.js)');
  };

  // ---------- Análisis único (memoizado): todas las categorías de una vez ----------
  let memo = null;
  function analisis() {
    if (memo) return memo;
    const W = ctx.W, Q = W.RQUI, ED = W.RQUI_ED, L = W.RFIS, CAT = W.RQUI_CAT || {};
    const MIS = (ctx.qui && ctx.qui.MIS) || null;
    const N = ctx.semillas;
    const res = { excepciones: [], opciones: [], distractores: [], orden: [], cifras: [], instancias: [], catalogo: [], verif: [], why: [], ans: [], figuras: [] };
    const cuenta = {};
    const falla = (cat, qid, seed, msg) => {
      const k = cat + '|' + qid; cuenta[k] = (cuenta[k] || 0) + 1;
      if (cuenta[k] <= MAX_POR_CAT) res[cat].push(qid + (seed != null ? ' [semilla ' + seed + ']' : '') + ': ' + msg);
      else if (cuenta[k] === MAX_POR_CAT + 1) res[cat].push(qid + ': … más casos del mismo tipo (se omiten)');
    };
    const existe = id => { try { return !!Q.existe(id); } catch (e) { return false; } };
    const resolverVerif = f => {
      const sitios = [Q, Q && Q.verif, Q && Q.mol, Q && Q.nom, Q && Q.est];
      for (const s of sitios) if (s && typeof s[f] === 'function') return { fn: s[f], self: s };
      const ruta = String(f).split('.'); let o = Q, padre = Q;
      for (const k of ruta) { padre = o; o = o && o[k]; }
      return typeof o === 'function' ? { fn: o, self: padre } : null;
    };
    const infoRechazo = {};
    const tienen = { ans: {} };           // por subtema y nivel: ¿hay plantilla con ans?
    const claves = {};
    const t0 = Date.now();

    ctx.qids.forEach(qid => {
      const base = ctx.Q[qid];
      const nopt = base.nopt || 4;
      const llaves = new Set();
      let rechazos = 0, validas = 0;
      const topicKey = base.topic + '|' + base.d;
      for (let i = 0; i < N; i++) {
        const seed = i + 1;
        let out;
        try { out = base.gen(ctx.makeR(seed)); }
        catch (e) { falla('excepciones', qid, seed, 'gen lanzó: ' + String(e && e.message).slice(0, 140)); continue; }
        if (!out || typeof out !== 'object' || Array.isArray(out) || !Array.isArray(out.o)) { rechazos++; continue; }
        validas++;
        const o = out.o.map(x => (typeof x === 'string' ? { t: x } : x || {}));
        const textos = o.map(x => norm(x.t));

        // ----- opciones -----
        if (typeof out.q !== 'string' || !out.q.trim()) falla('opciones', qid, seed, 'falta el enunciado q');
        if (o.length < 5) falla('opciones', qid, seed, 'tiene ' + o.length + ' opciones y el contrato pide >= 5 (la correcta primero)');
        if (o.length < nopt) falla('opciones', qid, seed, 'menos opciones (' + o.length + ') que las que se muestran (' + nopt + ')');
        if (o.some(x => typeof x.t !== 'string' || !x.t.trim())) falla('opciones', qid, seed, 'hay una opción sin texto t');
        if (new Set(textos).size !== textos.length) falla('opciones', qid, seed, 'opciones con el mismo texto');
        const kind = out.kind || base.kind || 'problema';
        if (!KINDS.includes(kind)) falla('opciones', qid, seed, 'kind inválido: ' + kind);
        if (!(base.d >= 1 && base.d <= 3)) falla('opciones', qid, seed, 'd inválida: ' + base.d);
        if (out.sol == null || out.sol === '') falla('opciones', qid, seed, 'falta la solución sol');
        else if (typeof out.sol === 'object' && out.sol.qsol && !out.sol.res) falla('opciones', qid, seed, 'la solución qsol no tiene res');
        if (out.h != null && (!Array.isArray(out.h) || out.h.length !== 3 || out.h.some(x => !x || !String(x).trim()))) falla('opciones', qid, seed, 'h debe tener exactamente 3 pistas no vacías (o faltar)');
        if (MIS) o.slice(1).forEach(x => { if (x.mis && !MIS[x.mis]) falla('opciones', qid, seed, 'el distractor usa una concepción/error que no existe en MIS: ' + x.mis); });
        if (Array.isArray(out.masas) && CAT.masas) out.masas.forEach(el => { if (CAT.masas[el] == null) falla('catalogo', qid, seed, 'masas: el elemento ' + el + ' no tiene masa atómica en el catálogo'); });

        // ----- distractores distintos de la respuesta -----
        for (let k = 1; k < o.length; k++) {
          if (textos[k] === textos[0]) falla('distractores', qid, seed, 'el distractor ' + k + ' es igual a la correcta: ' + o[0].t);
          else if (esNum(o[k].v) && esNum(o[0].v) && Math.abs(o[k].v - o[0].v) <= TOL_DIS * Math.abs(o[0].v) + 1e-12)
            falla('distractores', qid, seed, 'el distractor «' + o[k].t + '» está a <= 2 % de la correcta «' + o[0].t + '»');
        }

        // ----- cifras significativas de las opciones numéricas (nada como 66,6666666667) -----
        if (o.length && o.every(x => esNum(x.v)) && !CIFRAS_CONOCIDAS.has(qid)) {
          const ca = cifrasSig(o[0].t);
          for (let k = 1; k < o.length; k++) if (cifrasSig(o[k].t) > Math.max(ca, 1) + 4) falla('cifras', qid, seed, 'la opción «' + o[k].t + '» muestra más de 4 cifras significativas que la respuesta «' + o[0].t + '»');
        }

        // ----- orden de las numéricas -----
        const todasNum = o.length && o.every(x => esNum(x.v));
        if (todasNum && !out.sort) falla('orden', qid, seed, 'todas las opciones tienen valor v pero falta sort: true');
        if (out.sort && !todasNum) falla('orden', qid, seed, 'sort: true pero hay opciones sin valor numérico v');

        // ----- instancias -----
        if (out.key == null || String(out.key).trim() === '') falla('instancias', qid, seed, 'falta key (identifica la instancia)');
        else llaves.add(String(out.key));

        // ----- catálogo -----
        if (Q && Q.existe) {
          (out.especies || []).forEach(id => { if (!existe(id)) falla('catalogo', qid, seed, 'especie fuera del catálogo: ' + id); });
          if (out.rx != null && !(CAT.reacciones && CAT.reacciones[out.rx])) falla('catalogo', qid, seed, 'reacción fuera del catálogo: ' + out.rx);
          const textosCe = [out.q, out.conv].concat(o.map(x => x.t));
          if (typeof out.sol === 'string') textosCe.push(out.sol);
          const vistos = new Set();
          textosCe.filter(x => typeof x === 'string').forEach(s => contenidosCe(s).forEach(c => especiesDeCe(c).forEach(e => {
            if (vistos.has(e.token)) return; vistos.add(e.token);
            if (!e.cand.some(existe)) falla('catalogo', qid, seed, 'en \\ce aparece «' + e.token + '», que no está en el catálogo');
          })));
        }

        // ----- verif -----
        if (out.verif != null) {
          const v = out.verif;
          if (!Q) { /* sin motor: se reporta como pendiente en la prueba */ }
          else if (!v || typeof v.f !== 'string' || !('res' in v)) falla('verif', qid, seed, 'verif debe ser { f, args, res }');
          else {
            const r = resolverVerif(v.f);
            if (!r) falla('verif', qid, seed, 'verif.f «' + v.f + '» no existe en RQUI (se busca en RQUI, RQUI.verif, RQUI.mol, RQUI.nom, RQUI.est)');
            else {
              let got; try { got = r.fn.apply(r.self, v.args || []); } catch (e) { got = { __error: e.message }; }
              if (got && got.__error) falla('verif', qid, seed, 'RQUI.' + v.f + ' lanzó: ' + got.__error);
              else if (!igualesRes(got, v.res)) falla('verif', qid, seed, 'RQUI.' + v.f + '(' + JSON.stringify(v.args || []).slice(0, 80) + ') = ' + JSON.stringify(got).slice(0, 80) + ' y la plantilla dice ' + JSON.stringify(v.res).slice(0, 80));
            }
          }
        }

        // ----- why (concepto) -----
        if (kind === 'concepto') {
          const w = out.why;
          if (!w || !Array.isArray(w.o)) falla('why', qid, seed, "kind 'concepto' sin why.o");
          else {
            const wt = w.o.map(x => norm(typeof x === 'string' ? x : x && x.t));
            if (w.o.length < 3) falla('why', qid, seed, 'why tiene ' + w.o.length + ' razones y se piden >= 3');
            if (new Set(wt).size !== wt.length || wt.some(x => !x)) falla('why', qid, seed, 'razones repetidas o vacías en why');
            if (MIS) w.o.slice(1).forEach(x => { if (x && x.mis && !MIS[x.mis]) falla('why', qid, seed, 'razón con mis inexistente en MIS: ' + x.mis); });
          }
        } else if (out.why) falla('why', qid, seed, "solo las plantillas 'concepto' llevan why (kind = " + kind + ')');

        // ----- ans abierta -----
        if (out.ans) {
          tienen.ans[topicKey] = true;
          const a = out.ans;
          if (!a.t) falla('ans', qid, seed, 'ans sin tipo t');
          else {
            if (ED && !ED[a.t]) falla('ans', qid, seed, 'no existe el editor RQUI_ED.' + a.t);
            else if (ED && typeof ED[a.t].check !== 'function') falla('ans', qid, seed, 'RQUI_ED.' + a.t + ' no tiene check');
            if (a.t === 'num') {
              if (!esNum(a.v)) falla('ans', qid, seed, 'ans num sin v numérico');
              else if (esNum(o[0].v) && Math.abs(a.v - o[0].v) > TOL_DIS * Math.abs(o[0].v) + 1e-12) falla('ans', qid, seed, 'ans.v (' + a.v + ') no coincide con la opción correcta (' + o[0].v + ')');
              if (!a.u && a.u !== '') falla('ans', qid, seed, 'ans num sin unidad u (usa "" si es adimensional)');
            }
            if (['formula', 'config', 'orbitales'].includes(a.t) && Q && Q.existe && !existe(a.id)) falla('ans', qid, seed, 'ans.id fuera del catálogo: ' + a.id);
            if (a.t === 'nombre' && Q && Q.existe && !existe(a.id)) falla('ans', qid, seed, 'ans.id fuera del catálogo: ' + a.id);
            if (a.t === 'coef' && !(CAT.reacciones && CAT.reacciones[a.rx])) falla('ans', qid, seed, 'ans.rx fuera del catálogo: ' + a.rx);
          }
        }

        // ----- figuras -----
        [['fig', out.fig], ['sol.fig', out.sol && typeof out.sol === 'object' ? out.sol.fig : null]].forEach(([donde, spec]) => {
          if (!spec) return;
          if (!L || !L.K) { falla('figuras', qid, seed, 'RFIS no está cargado'); return; }
          if (!L.K[spec.kind]) { falla('figuras', qid, seed, donde + ': el tipo de figura «' + spec.kind + '» no está registrado en RFIS.K'); return; }
          const antes = ctx.logs.length;
          let html = ''; try { html = L.fig(spec); } catch (e) { html = ''; }
          const errs = ctx.logs.slice(antes).filter(l => l.nivel === 'error');
          if (!html || !/<svg/.test(html) || errs.length) falla('figuras', qid, seed, donde + ' (' + spec.kind + ') no se generó' + (errs.length ? ': ' + errs[0].texto.slice(0, 120) : ''));
          else if (!/aria-label="[^"]{3,}"/.test(html)) falla('figuras', qid, seed, donde + ' (' + spec.kind + ') sin texto alternativo (alt)');
          if (spec.kind === 'reaccionParticulas' && Q && Q.parse) {
            const atomos = lado => { const tot = {}; Object.keys(lado || {}).forEach(id => { const c = Q.parse(id).comp; Object.keys(c).forEach(el => { tot[el] = (tot[el] || 0) + c[el] * lado[id]; }); }); return tot; };
            const A = atomos(spec.antes), D = atomos(spec.despues);
            const els = new Set(Object.keys(A).concat(Object.keys(D)));
            els.forEach(el => { if ((A[el] || 0) !== (D[el] || 0)) falla('figuras', qid, seed, 'partículas antes/después no conservan ' + el + ': ' + (A[el] || 0) + ' → ' + (D[el] || 0)); });
          }
        });

        // ----- instancia final de la app -----
        let q;
        try { q = ctx.inst(qid, seed); } catch (e) { falla('excepciones', qid, seed, 'inst lanzó: ' + String(e && e.message).slice(0, 120)); continue; }
        if (q.o.length < Math.min(nopt, o.length)) falla('opciones', qid, seed, 'la instancia muestra ' + q.o.length + ' opciones y se esperaban ' + nopt);
        if (new Set(q.o.map(norm)).size !== q.o.length) falla('opciones', qid, seed, 'la instancia tiene opciones repetidas');
        if (q.seed === seed && norm(q.o[q.c]) !== textos[0]) falla('opciones', qid, seed, 'la opción correcta de la instancia no corresponde a la primera del generador');
        if (q.fixed && q.vals) for (let k = 1; k < q.vals.length; k++) if (!(q.vals[k] >= q.vals[k - 1])) { falla('orden', qid, seed, 'las opciones numéricas no quedaron de menor a mayor'); break; }
        if (i < 4) {      // misma semilla = misma instancia
          const q2 = ctx.inst(qid, seed);
          if (q2.q !== q.q || String(q2.key) !== String(q.key) || JSON.stringify(q2.o) !== JSON.stringify(q.o)) falla('instancias', qid, seed, 'la misma semilla no da la misma instancia');
        }
      }
      if (N > 0 && rechazos / N > 0.5) falla('excepciones', qid, null, 'el generador se rechaza en ' + rechazos + ' de ' + N + ' semillas (reintentos excesivos): ajusta rangos');
      else if (rechazos) infoRechazo[qid] = rechazos;
      const minimo = Math.min(30, Math.floor(N * 0.8));
      if (validas && llaves.size < minimo) falla('instancias', qid, null, 'solo ' + llaves.size + ' instancias distintas (key) en ' + N + ' semillas; se piden >= ' + minimo + (N >= 30 ? ' (>= 30)' : ''));
      claves[qid] = llaves.size;
    });

    // Cobertura de ans abierta: >= 1 plantilla con ans por nivel de dificultad en cada subtema.
    res.cobertura = [];
    ctx.qui.topics.forEach(x => {
      if (x.pending || !(x.qids || []).length) return;
      const ds = new Set(x.qids.map(id => ctx.Q[id].d));
      ds.forEach(d => { if (!tienen.ans[x.id + '|' + d]) res.cobertura.push(x.id + ': ninguna plantilla de dificultad ' + d + ' trae respuesta abierta (ans)'); });
    });
    res.rechazos = infoRechazo; res.claves = claves; res.ms = Date.now() - t0;
    memo = res;
    return res;
  }

  const reportar = (cat, extra) => {
    necesitaPlantillas();
    const r = analisis();
    r[cat].forEach(m => t.suave(false, m));
    t.info(ctx.qids.length + ' plantillas × ' + ctx.semillas + ' semillas' + (extra ? ' · ' + extra : ''));
  };

  t('generadores: ninguna plantilla lanza excepción ni se rechaza de más', () => {
    necesitaPlantillas();
    const r = analisis();
    reportar('excepciones');
    const ret = Object.keys(r.rechazos);
    if (ret.length) t.info('con reintentos (normal si son pocos): ' + ret.slice(0, 8).map(k => k + '=' + r.rechazos[k]).join(', '));
    t.info('análisis completo en ' + r.ms + ' ms');
  });
  t('generadores: opciones suficientes, distintas, correcta conservada, kind, solución y pistas', () => reportar('opciones'));
  t('generadores: ningún distractor igual a la respuesta (texto ni valor a <= 2 %)', () => reportar('distractores'));
  t('generadores: ninguna opción numérica muestra más de 4 cifras significativas que la respuesta (sin 66,6666666667)', () => reportar('cifras'));
  t('generadores: opciones numéricas ordenadas de menor a mayor (sort)', () => reportar('orden'));
  t('generadores: key presente, >= 30 instancias distintas y misma semilla = misma instancia', () => {
    reportar('instancias');
    const c = Object.values(analisis().claves); if (c.length) t.info('instancias distintas por plantilla: mín ' + Math.min(...c) + ', máx ' + Math.max(...c));
  });
  t('generadores: especies, reacciones, masas y \\ce existen en el catálogo', () => { t.necesita('RQUI.existe'); reportar('catalogo'); });
  t('generadores: verif recalculado con RQUI coincide con la plantilla', () => {
    necesitaPlantillas(); t.necesita('RQUI');
    reportar('verif');
  });
  t('generadores: los ítems de concepto tienen why (>= 3 razones distintas)', () => reportar('why'));
  t('generadores: ans abierta coherente con la opción correcta y con el editor', () => {
    necesitaPlantillas();
    if (!ctx.hay('RQUI_ED')) t.info('(RQUI_ED aún no existe: solo se revisó la coherencia de los datos de ans)');
    reportar('ans');
  });
  t('generadores: cada subtema tiene al menos una plantilla con ans abierta por nivel de dificultad', () => {
    necesitaPlantillas();
    analisis().cobertura.forEach(m => t.suave(false, m));
  });
  t('generadores: figuras se generan, tienen alt y las de partículas conservan átomos', () => {
    necesitaPlantillas();
    if (!ctx.hay('RFIS.K')) t.pendiente('falta fis-motor.js');
    reportar('figuras');
  });
};
