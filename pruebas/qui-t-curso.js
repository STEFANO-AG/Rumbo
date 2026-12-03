/* Rumbo · pruebas de Química · partes puras de qui-curso.js (diseño §10).
 *
 * Verifica sin DOM: equivalencias del Nivel 0 en ambos sentidos (window.RUMBO_EQUIV), interruptor de la tabla
 * periódica, migración del diagnóstico viejo, pre → F().pre, reparto del simulacro EPN (unidades, dificultades,
 * sin Nivel 0, sin plantillas repetidas) y un diagnóstico completo con el contenido real (qui-diag.js +
 * la elección de preguntas de qui-curso.js): perfil "todo mal" → Nivel 0 completo; "todo bien y seguro" →
 * nada en teoría; nunca dos veces la misma instancia.
 *   node pruebas/qui-pruebas.js curso
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const RAIZ = process.env.QUI_RAIZ ? path.resolve(process.env.QUI_RAIZ) : path.resolve(__dirname, '..');

function cargarCurso(ctx) {
  const W = ctx.W;
  if (!W.RQUI_CURSO || !W.RQUI_CURSO.puro) new vm.Script(fs.readFileSync(path.join(RAIZ, 'qui-curso.js'), 'utf8'), { filename: 'qui-curso.js' }).runInContext(W);
  return W.RQUI_CURSO;
}
function temario(archivo, nombre) {
  const W = {}; W.window = W; vm.createContext(W);
  new vm.Script(fs.readFileSync(path.join(RAIZ, archivo), 'utf8'), { filename: archivo }).runInContext(W);
  return W[nombre];
}
const idsDe = TT => { const s = new Set(); (TT.niveles || []).forEach(nv => (nv.temas || []).forEach(t => s.add(t.id))); return s; };
function rng(sd) { let s = sd >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

module.exports = (ctx, t) => {
  const P = () => { t.necesita('RUMBO_TEMARIO_QUI'); const C = cargarCurso(ctx); t.ok(C && C.puro, 'qui-curso.js no expone RQUI_CURSO.puro'); return C.puro; };

  t('curso: equivalencias del Nivel 0 en ambos sentidos con Matemática y Física', () => {
    const p = P(), T = ctx.T, R = p.reglasEquiv(T);
    t.ok(R.length === (T.compartido || []).length, 'una regla por cada entrada de compartido');
    R.forEach(r => { t.ok(r.si.every(x => x.sid && x.tid), 'si sin sid/tid'); t.ok(r.entonces.sid && r.entonces.tid, 'entonces sin sid/tid'); });
    const de = (a, b) => R.some(r => r.entonces.sid === b && r.si.some(x => x.sid === a));
    ['fis', 'mat'].forEach(s => { t.ok(de(s, 'qui'), s + ' → qui'); t.ok(de('qui', s), 'qui → ' + s); });
    const ids = { qui: idsDe(T), fis: idsDe(temario('temario-fis.js', 'RUMBO_TEMARIO_FIS')), mat: idsDe(temario('temario-mat.js', 'RUMBO_TEMARIO_MAT')) };
    R.forEach(r => r.si.concat([r.entonces]).forEach(x => t.ok(ids[x.sid] && ids[x.sid].has(x.tid), 'tema inexistente: ' + x.sid + ':' + x.tid)));
    const G = ctx.W.RUMBO_EQUIV || [];
    t.ok(R.every(r => G.some(g => JSON.stringify(g) === JSON.stringify(r))), 'window.RUMBO_EQUIV no tiene las reglas de Química');
    // Cargar el archivo dos veces no duplica reglas.
    const n = G.length; new vm.Script(fs.readFileSync(path.join(RAIZ, 'qui-curso.js'), 'utf8')).runInContext(ctx.W);
    t.igual(ctx.W.RUMBO_EQUIV.length, n, 'reglas duplicadas al recargar');
  });

  t('curso: tabla periódica apagada por defecto e interruptor por estudiante', () => {
    const p = P(), T = ctx.T;
    t.igual(p.tablaOn({}, T), !!T.activar.tablaPeriodicaEnExamen, 'sin elección manda el temario');
    t.igual(p.tablaOn({ quic: {} }, { activar: { tablaPeriodicaEnExamen: false } }), false);
    t.igual(p.tablaOn({ quic: {} }, { activar: { tablaPeriodicaEnExamen: true } }), true);
    t.igual(p.tablaOn({ quic: { tabla: true } }, T), true);
    t.igual(p.tablaOn({ quic: { tabla: false } }, { activar: { tablaPeriodicaEnExamen: true } }), false);
    t.igual(ctx.W.RQUI_CURSO.tablaBtn({ subj: 'qui' }), '', 'sin app no hay botón');
  });

  t('curso: migración del diagnóstico de la Química anterior', () => {
    const p = P();
    const S = { exams: [{ subj: 'qui', kind: 'diag', name: 'Diagnóstico', finished: 1 }, { subj: 'qui', kind: 'diag', fis: true, name: 'Diagnóstico de Química', finished: 2 }, { subj: 'fis', kind: 'diag', name: 'X' }], diag: { subj: 'qui', topics: ['q1'], items: [] } };
    t.igual(p.hayViejo(S), true);
    t.igual(p.migrar(S, dg => dg.v === 1 && dg.mode === 'fis'), 1);
    t.igual(S.diag, null, 'el diagnóstico viejo a medias se descarta');
    t.ok(S.quic && typeof S.quic === 'object', 'S.quic inicial');
    t.igual(S.exams[0].name, p.VIEJO); t.igual(S.exams[1].name, 'Diagnóstico de Química'); t.igual(S.exams[2].name, 'X');
    t.igual(p.migrar(S, () => true), 0, 'idempotente');
    const S2 = { exams: [], diag: { subj: 'qui', v: 1, mode: 'fis', items: [] }, quic: { tabla: true } };
    p.migrar(S2, dg => dg.v === 1); t.ok(S2.diag, 'un diagnóstico nuevo válido se conserva'); t.igual(S2.quic.tabla, true);
    if (ctx.W.RQUI_DIAG) { const S3 = { exams: [], diag: ctx.W.RQUI_DIAG.nuevo(ctx.T, { temas: ctx.W.RQUI_DIAG.temas(ctx.T) }) }; p.migrar(S3, ctx.W.RQUI_DIAG.valido); t.ok(S3.diag, 'RQUI_DIAG.valido acepta el nuevo'); }
  });

  t('curso: pre del diagnóstico → F().pre {pct, ts}', () => {
    const p = P(), r = p.preDesde({ u1: 66.6, u2: 100, n0: 0, x: null }, 5);
    t.igual(JSON.stringify(r), JSON.stringify({ u1: { pct: 67, ts: 5 }, u2: { pct: 100, ts: 5 }, n0: { pct: 0, ts: 5 } }));
  });

  t('curso: reparto del simulacro EPN por unidad y dificultad', () => {
    const p = P(), T = ctx.T, E = T.examen;
    const cu = p.cuotas(T, ['u1', 'u2', 'u3', 'u4']);
    t.igual(JSON.stringify(cu), JSON.stringify(E.distribucion), 'con todas las unidades se respeta la distribución');
    const c2 = p.cuotas(T, ['u1', 'u2', 'u4']);
    t.igual(Object.values(c2).reduce((a, b) => a + b, 0), E.preguntas, 'sin una unidad se reparte su cuota');
    t.ok(!c2.u3, 'unidad sin preguntas no recibe cuota');
    const ds = p.dificultades(T, E.preguntas, rng(3)), cnt = {}; ds.forEach(d => { cnt[d] = (cnt[d] || 0) + 1; });
    Object.keys(E.dificultad).forEach(d => t.igual(cnt[d] || 0, E.dificultad[d], 'dificultad ' + d));
    // Banco falso completo: 4 temas por unidad, 6 plantillas por tema.
    const pool = [];
    ['n2', 'u1', 'u2', 'u3', 'u4'].forEach(u => [1, 2, 3, 4].forEach(k => { const tid = u + 't' + k; pool.push({ u, t: tid, ids: [1, 2, 3, 1, 2, 3].map((d, i) => ({ id: tid + '-' + (i + 1), d })) }); }));
    for (let s = 1; s <= 20; s++) {
      const qs = p.planSim(T, pool, { rnd: rng(s) });
      t.igual(qs.length, E.preguntas, 'preguntas del simulacro');
      t.igual(new Set(qs).size, qs.length, 'plantilla repetida');
      t.ok(!qs.some(id => id.startsWith('n2')), 'con unidades completas no hace falta el Nivel 2');
      Object.keys(E.distribucion).forEach(u => t.igual(qs.filter(id => id.startsWith(u)).length, E.distribucion[u], 'cuota ' + u));
      const us = qs.map(id => id.slice(0, 2)); t.igual(us.join(), us.slice().sort().join(), 'ordenadas por unidad');
      const dd = {}; qs.forEach(id => { const d = [1, 2, 3, 1, 2, 3][+id.split('-')[1] - 1]; dd[d] = (dd[d] || 0) + 1; });
      Object.keys(E.dificultad).forEach(d => t.igual(dd[d] || 0, E.dificultad[d], 'dificultad ' + d));
    }
    // Banco escaso: completa con otras unidades y el Nivel 2, sin repetir.
    const poco = [{ u: 'u1', t: 'a', ids: [{ id: 'a-1', d: 1 }, { id: 'a-2', d: 2 }] }, { u: 'u2', t: 'b', ids: [{ id: 'b-1', d: 2 }] }, { u: 'n2', t: 'c', ids: [{ id: 'c-1', d: 3 }, { id: 'c-2', d: 3 }] }];
    const q2 = p.planSim(T, poco, { rnd: rng(9) });
    t.igual(q2.length, 5, 'usa todo lo disponible'); t.igual(new Set(q2).size, 5);
    t.igual(p.planSim(T, [], {}).length, 0);
  });

  t('curso: simulacro con el contenido real (sin Nivel 0, sin repetir)', () => {
    const p = P(); t.ok(ctx.qui, 'falta la materia qui');
    const tops = ctx.qui.topics, niv = id => ctx.qui.niveles.find(n => n.topics.includes(id)).id;
    const pool = tops.filter(x => !x.base && !x.pending && x.qids.length).map(x => ({ u: niv(x.id), t: x.id, ids: x.qids.map(id => ({ id, d: ctx.Q[id].d })) }));
    if (!pool.length) t.pendiente('todavía no hay contenido de Nivel 1');
    const qs = p.planSim(ctx.T, pool, { rnd: rng(7) });
    t.ok(qs.length > 0 && qs.length <= ctx.T.examen.preguntas, 'cantidad');
    t.igual(new Set(qs).size, qs.length, 'plantilla repetida');
    t.ok(qs.every(id => !ctx.TOPIC[ctx.Q[id].topic].base), 'pregunta del Nivel 0 en el simulacro');
    qs.forEach(id => { const q = ctx.inst(id, 11); t.ok(q.o.length === ctx.T.examen.opciones || q.o.length >= 2, id + ': opciones'); });
    t.info(qs.length + ' preguntas con ' + pool.length + ' subtemas con contenido');
  });

  // ---------- Diagnóstico completo con el contenido real ----------
  function diag(perfil) {
    const p = P(); t.necesita('RQUI_DIAG'); if (!ctx.qui) t.pendiente('falta la materia qui');
    const D = ctx.W.RQUI_DIAG, T = ctx.T, Q = ctx.Q, TOPIC = ctx.TOPIC;
    const tm = D.temas(T); Object.keys(tm).forEach(id => { if (!TOPIC[id] || TOPIC[id].pending || !TOPIC[id].qids.length) tm[id].pending = true; });
    let reloj = 1.7e12; const c = { temas: tm, hecho: () => false, ahora: () => (reloj += 1000) };
    const dg = D.nuevo(T, c), R = rng(perfil.length * 7 + 1), keys = [];
    const whyC = {}, whyOf = id => (whyC[id] != null ? whyC[id] : (whyC[id] = !!ctx.inst(id, 7919).why));
    let seedN = 100, guard = 0, pedidosWhy = 0, conWhy = 0;
    for (;;) {
      if (guard++ > 500) throw new Error('el diagnóstico no termina');
      const pd = D.siguiente(dg, c); if (!pd) break;
      const qid = p.elegir(pd, { qids: TOPIC[pd.t].qids, kind: id => Q[id].kind, d: id => Q[id].d, why: whyOf, rnd: R });
      if (!qid) { D.omitir(dg); continue; }
      let q, sd; do { sd = ++seedN; q = ctx.inst(qid, sd); } while (D.usada(dg, q.key) && seedN < 1e6);
      D.asignar(dg, { q: qid, seed: sd, key: q.key, kind: q.kind, d: Q[qid].d, order: [0] });
      if (pd.why) { pedidosWhy++; if (q.why) conWhy++; }
      keys.push(qid + '|' + q.key);
      const bien = perfil === 'bien';
      D.registrar(dg, dg.pend, { ok: bien, ansOk: bien, whyOk: q.why ? bien : null, conf: bien ? 5 : (q.kind === 'concepto' ? 5 : 1), mis: bien ? null : (q.mis.find(m => m) || null), idk: false, ms: 40000 });
    }
    t.igual(new Set(keys).size, keys.length, 'instancia repetida en el diagnóstico');
    const U = D.ubicar(dg, c);
    return { dg, U, tm, pedidosWhy, conWhy };
  }
  t('curso: diagnóstico real, perfil "todo mal" → Nivel 0 completo', () => {
    const { U, tm, dg } = diag('mal');
    const bases = Object.keys(tm).filter(id => tm[id].base && !tm[id].pending);
    t.ok(bases.length, 'sin bases con contenido');
    bases.forEach(b => t.ok(U.place[b] && U.place[b].p !== 'domina', b + ' debería estar en la ruta'));
    t.ok(!Object.keys(U.place).some(id => !tm[id].pending && U.place[id].p === 'domina'), 'nada dominado');
    t.ok(U.n >= 3 && U.n <= dg.cfg.maxI, 'ítems');
    const evaluados = Object.keys(dg.res); evaluados.forEach(id => t.ok(dg.items.filter(x => x.t === id).length >= 3, id + ': menos de 3 ítems'));
    t.info(U.n + ' ítems · evaluados: ' + evaluados.join(', ') + ' · n0 ' + U.n0);
  });
  t('curso: diagnóstico real, perfil "todo bien y seguro" → nada en teoría', () => {
    const { U, tm, pedidosWhy, conWhy } = diag('bien');
    Object.keys(U.place).filter(id => !tm[id].pending && !tm[id].base).forEach(id => t.ok(U.place[id].p === 'domina', id + ' salió ' + U.place[id].p));
    t.igual(U.cri.erronea, 0); t.ok(U.erroneas.length === 0, 'sin concepciones erróneas');
    t.suave(!pedidosWhy || conWhy === pedidosWhy, 'pedidos de tres niveles sin razón: ' + (pedidosWhy - conWhy) + ' de ' + pedidosWhy);
    t.info(U.n + ' ítems · ' + pedidosWhy + ' pedidos de tres niveles');
  });
};
