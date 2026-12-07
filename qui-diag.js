/* Rumbo · Diagnóstico de Química: algoritmo puro (sin DOM) y serializable.
 *
 * Lo usa qui-curso.js (que elige la pregunta concreta y la muestra con runSession) y lo prueba
 * pruebas/qui-t-diag.js. El estado `dg` es JSON puro: se guarda en S.diag después de cada respuesta y se
 * puede reanudar otro día (pausable). Ninguna función guarda referencias a ctx dentro de dg.
 *
 * Partes A → B → C → D (temario-qui.js, diagnostico.partes). Reglas (diseño §9 y especificación §3):
 *  1. Parte A (qu01) se salta si ctx.hecho('qu01') (aprobada en Matemática o Física). En general, todo tema
 *     con ctx.hecho(tid) verdadero no se evalúa y queda "equivalente".
 *  2. En cada parte se evalúan primero sus anclas (prueba) y luego el resto, en orden de prerrequisitos.
 *  3. Cada subtema evaluado lleva itemsPorSubtema (3) ítems: el 1.º del primer estilo de la parte, el 2.º del
 *     segundo y el 3.º libre. Dificultad: empieza en dificultadInicial (2); acierto → +1, fallo → −1 (1..3).
 *  4. Nivel del subtema: < 60 % teoría; 60–84 % o alguna incorrecta con certeza ≥ 4 → guiada; si no, domina.
 *     Domina exige además que ≥ 85 % de sus ítems sean "domina" en el CRI (correcta, razón correcta y segura):
 *     correcta pero insegura es conocimiento frágil (especificación §3) → guiada con la marca fragil.
 *  5. Si domina: su cierre de prerrequisitos no evaluado pasa a "probable": no se pregunta en su turno, sino al
 *     final (después de las cuatro partes) si queda presupuesto. Un probable que no alcanzó sus 3 ítems queda
 *     "sin evaluar" (p: null, how: 'sinEvaluar'): no dominado, sigue en la ruta y se sugiere su test para saltarlo.
 *  6. Si sale guiada o teoría: sus prerrequisitos directos no evaluados (incluido el Nivel 0) van al frente.
 *  7. Si sale teoría: los temas que dependen de él (cierre) quedan "bloqueado" (teoría, sin preguntas).
 *  8. Si 2 o más subtemas del Nivel 1 salen en teoría y ninguno domina: se encola TODO el Nivel 0 no resuelto
 *     (usuario de nivel muy bajo → Nivel 0 completo).
 *  9. Topes itemsMaximos y minutosMax (tiempo activo; máximo 5 min por ítem). No se empieza un subtema que
 *     no cabe; lo que no alcanzó queda "derivado" de sus prerrequisitos. El Nivel 2 siempre es derivado.
 * 10. pre[unidad] = % de aciertos de la unidad (para la ganancia normalizada del examen de unidad).
 * 11. Sondeo de concepciones: si al cerrar el diagnóstico hay menos de 2 ítems conceptuales de la Parte C (p. ej.
 *     todo quedó bloqueado), se piden hasta completar 3, de tres niveles y de subtemas distintos de la Parte C.
 *     Esos ítems (sondeo: true) solo sirven para detectar concepciones erróneas y para pre[unidad]: no deciden ni
 *     cambian el nivel de ningún subtema. Su lugar se reserva en los topes de ítems y de tiempo.
 *
 * API (window.RQUI_DIAG):
 *   temas(T)                 → ctx.temas desde el temario (solo temas activos; prereqs a inactivos fuera)
 *   nuevo(T, ctx)            → dg
 *   valido(dg, subj?)        → bool (dg de esta versión y de esa materia; por defecto qui)
 *   siguiente(dg, ctx)       → pedido | null (null = terminó; dg.fin dice por qué)
 *        pedido = { n, t, parte, por, base, kinds, d, why, avoid, ts } (es dg.pend: el mismo objeto)
 *   asignar(dg, {q, seed, key, kind, d, order})  → bool (fija la pregunta elegida en el pedido pendiente)
 *   usada(dg, key)           → bool (esa instancia ya salió en este diagnóstico)
 *   omitir(dg)               → bool (no hay pregunta para el pedido: el tema queda sin evaluar)
 *   registrar(dg, item, res) → bool; res = { ok, ansOk, whyOk, conf, cri, mis, idk, ms }
 *   ubicar(dg, ctx)          → { place, misc, pre, cri, erroneas, partes, n, ok, minutos, horas, fin, saltados, n0, sinEvaluar }
 *        place[tid] = { p: 'teoria'|'guiada'|'domina'|null, how: 'evaluado'|'sinEvaluar'|'bloqueado'|'derivado'|'equivalente', … }
 *   horas(place, ctx)        → horas estimadas de estudio (múltiplo de 0,5)
 *   ganancia(pre, post)      → g = (post − pre)/(100 − pre) o null
 *   progreso(dg, ctx)        → { k, est, max, texto }
 *   clasificar(ansOk, whyOk, conf, hi) → 'domina' | 'fragil' | 'falta' | 'erronea'
 * ctx = { temas: { tid: { prereq, base, nivel, minutos, pending? } }, hecho(tid)?, ahora()? }
 */
(function (root) {
  'use strict';
  const KINDS = ['concepto', 'grafica', 'problema', 'pasos'];
  const MS_ITEM = 5 * 60000;           // tiempo activo máximo que cuenta un ítem
  const SONDEO = 3, SONDEO_MIN = 2;      // ítems conceptuales de la Parte C que se garantizan (regla 11)
  const V = 1;

  // ---------- Utilidades sobre ctx ----------
  const tms = ctx => (ctx && ctx.temas) || {};
  const ahora = ctx => (ctx && typeof ctx.ahora === 'function' ? ctx.ahora() : Date.now());
  const hecho = (ctx, t) => !!(ctx && typeof ctx.hecho === 'function' && ctx.hecho(t));
  const nivel1 = x => !!x && !x.base && x.nivel !== 'n2';
  const prereqs = (ctx, t) => ((tms(ctx)[t] || {}).prereq || []).filter(p => tms(ctx)[p]);
  function cierre(ctx, t, acc) {
    acc = acc || new Set();
    prereqs(ctx, t).forEach(p => { if (!acc.has(p)) { acc.add(p); cierre(ctx, p, acc); } });
    return acc;
  }
  // Orden topológico estable (respeta el orden del temario cuando no hay dependencia).
  function ordenTopo(ctx) {
    const out = [], vis = new Set(), T = tms(ctx);
    const visita = t => { if (vis.has(t)) return; vis.add(t); prereqs(ctx, t).forEach(visita); out.push(t); };
    Object.keys(T).forEach(visita);
    return out;
  }

  // ctx.temas a partir de RUMBO_TEMARIO_QUI (temas activos).
  function temas(T) {
    const out = {};
    ((T && T.niveles) || []).forEach(nv => (nv.temas || []).forEach(t => {
      if (t.activo === false) return;
      out[t.id] = { prereq: (t.prereq || []).slice(), base: !!nv.base, nivel: nv.id, minutos: t.minutos || 45 };
    }));
    Object.keys(out).forEach(id => { out[id].prereq = out[id].prereq.filter(p => out[p]); });
    return out;
  }

  // ---------- Clasificación de un ítem (CRI de tres niveles) ----------
  function clasificar(ansOk, whyOk, conf, hi) {
    const seguro = conf != null && conf >= (hi || 4);
    if (ansOk && whyOk !== false && seguro) return 'domina';
    if (ansOk) return 'fragil';
    return seguro ? 'erronea' : 'falta';
  }

  // ---------- Estado ----------
  // subj: materia dueña del diagnóstico ('qui' por defecto; Lenguaje usa el mismo algoritmo con 'len').
  function nuevo(T, ctx, subj) {
    const D = (T && T.diagnostico) || {}, U = (T && T.umbrales) || {}, tm = tms(ctx), topo = ordenTopo(ctx);
    const partes = (D.partes || []).map(p => {
      const ts = (p.temas || []).filter(id => tm[id]);
      const pr = (p.prueba || []).filter(id => ts.includes(id));
      const est = (Array.isArray(p.estilo) && p.estilo.length ? p.estilo : Array.isArray(p.tipos) && p.tipos.length ? p.tipos : ['problema', 'concepto']).filter(k => KINDS.includes(k));
      return { id: p.id, nombre: p.nombre || 'Parte ' + p.id, temas: ts, prueba: pr, estilo: est.length ? est.slice(0, 2) : ['problema'] };
    });
    const cola = [];
    // Una parte con soloSiHaceFalta (Lenguaje: las bases) no entra en la cola: sus temas solo se preguntan si un
    // fallo baja a ellos (regla 6) o si hace falta todo el Nivel 0 (regla 8).
    const solo = new Set((D.partes || []).filter(p => p.soloSiHaceFalta).map(p => p.id));
    partes.forEach(p => {
      if (solo.has(p.id)) return;
      const resto = p.temas.filter(id => !p.prueba.includes(id)).sort((a, b) => topo.indexOf(a) - topo.indexOf(b));
      p.prueba.concat(resto).forEach(t => cola.push({ t, parte: p.id }));
    });
    const t0 = ahora(ctx);
    return {
      v: V, subj: subj || 'qui', mode: 'fis', id: 'dg' + t0, intro: true, started: t0, active: 0,
      cfg: {
        per: D.itemsPorSubtema || 3, maxI: D.itemsMaximos || 54, maxMs: (D.minutosMax || 60) * 60000,
        dIni: D.dificultadInicial || 2, hi: U.certezaAlta || 4, teoria: U.teoria != null ? U.teoria : 60, dominio: U.dominio != null ? U.dominio : 85
      },
      partes, cola, frente: [], cur: null, curParte: null, curPor: null, pend: null, seq: 0,
      items: [], res: {}, keys: [], omitidos: [], saltados: [], diferidos: [], cerrando: null, n0: false, fin: null
    };
  }
  const validoInt = dg => !!(dg && dg.mode === 'fis' && dg.v === V && dg.cfg && Array.isArray(dg.items));
  const valido = (dg, subj) => validoInt(dg) && dg.subj === (subj || 'qui');

  // Ítems que deciden el nivel del subtema (los del sondeo de concepciones no cuentan).
  const itemsDe = (dg, t) => dg.items.filter(x => x.t === t && !x.sondeo);
  const parteDe = (dg, id) => dg.partes.find(p => p.id === id) || null;
  const parteDelTema = (dg, t) => { const p = dg.partes.find(x => x.temas.includes(t)); return p ? p.id : null; };
  function probables(dg, ctx) {
    const s = new Set();
    Object.keys(dg.res).forEach(t => { if (dg.res[t].p === 'domina') cierre(ctx, t).forEach(p => s.add(p)); });
    return s;
  }
  const bloqueadoPor = (dg, ctx, t) => [...cierre(ctx, t)].filter(p => dg.res[p] && dg.res[p].p === 'teoria');

  function elegible(dg, ctx, t, desdeFrente, prob) {
    const x = tms(ctx)[t];
    if (!x || x.pending || x.nivel === 'n2' || dg.res[t] || dg.omitidos.includes(t) || hecho(ctx, t)) return false;
    if (bloqueadoPor(dg, ctx, t).length) return false;
    return desdeFrente || !prob.has(t);       // un "probable" solo se pregunta si un fallo baja a él (regla 6)
  }
  function tomar(dg, ctx) {
    const prob = probables(dg, ctx), dif = dg.diferidos || (dg.diferidos = []);
    while (dg.frente.length) { const x = dg.frente.shift(); if (elegible(dg, ctx, x.t, true, prob)) return x; }
    while (dg.cola.length) {
      const x = dg.cola.shift();
      if (elegible(dg, ctx, x.t, false, prob)) return x;
      // Probable: se pregunta al final si queda presupuesto (regla 5).
      if (elegible(dg, ctx, x.t, true, prob) && !dif.some(y => y.t === x.t)) dif.push(x);
    }
    while (dif.length) { const x = dif.shift(); if (elegible(dg, ctx, x.t, true, prob)) return x; }
    return null;
  }
  function alFrente(dg, lista) {
    const ids = new Set(lista.map(x => x.t));
    dg.frente = lista.concat(dg.frente.filter(x => !ids.has(x.t)));
  }

  // Saltados: lo que no alcanzó y se ubica según sus prerrequisitos (los probables quedan "sin evaluar").
  function anotarSaltados(dg, ctx) {
    const prob = probables(dg, ctx);
    dg.frente.concat(dg.cola).forEach(x => { if (elegible(dg, ctx, x.t, true, prob) && !prob.has(x.t) && !dg.saltados.includes(x.t)) dg.saltados.push(x.t); });
    if (dg.cur && !dg.res[dg.cur] && !dg.saltados.includes(dg.cur)) dg.saltados.push(dg.cur);
  }
  function terminar(dg, ctx, motivo) {
    dg.fin = motivo;
    anotarSaltados(dg, ctx);
    dg.frente = []; dg.cola = []; dg.diferidos = []; dg.pend = null; dg.cur = null;
    return null;
  }

  // ---------- Sondeo de concepciones en la Parte C (regla 11) ----------
  const parteConceptos = dg => dg.partes.find(p => p.estilo[0] === 'concepto') || parteDe(dg, 'C');
  const conceptosC = (dg, PC) => dg.items.filter(x => x.parte === PC.id && (x.kind || (x.kinds || [])[0]) === 'concepto').length;
  function candidatosSondeo(dg, ctx, PC) {
    const tm = tms(ctx), topo = ordenTopo(ctx);
    const ts = PC.prueba.concat(PC.temas.filter(t => !PC.prueba.includes(t)).sort((a, b) => topo.indexOf(a) - topo.indexOf(b)));
    const ok = ts.filter(t => tm[t] && !tm[t].pending && tm[t].nivel !== 'n2' && !hecho(ctx, t) && !dg.omitidos.includes(t)
      && !dg.items.some(x => x.t === t && x.sondeo));
    // Primero los subtemas de los que no hay ningún ítem.
    return ok.filter(t => !dg.items.some(x => x.t === t)).concat(ok.filter(t => dg.items.some(x => x.t === t)));
  }
  // Cuántos ítems del sondeo faltan (0 si ya hay al menos SONDEO_MIN conceptuales de la Parte C).
  function faltaSondeo(dg, ctx) {
    const PC = parteConceptos(dg); if (!PC) return 0;
    // Una vez empezado el sondeo se completa hasta SONDEO.
    const n = conceptosC(dg, PC); if (n >= SONDEO || (n >= SONDEO_MIN && !dg.items.some(x => x.sondeo))) return 0;
    return Math.min(SONDEO - n, candidatosSondeo(dg, ctx, PC).length);
  }
  // Fin del recorrido principal: antes de terminar, el sondeo (si hace falta y hay presupuesto).
  function cerrar(dg, ctx, motivo) {
    if (!dg.cerrando) {
      dg.cerrando = motivo;
      anotarSaltados(dg, ctx);
      dg.cur = null;
    }
    return sondear(dg, ctx);
  }
  function sondear(dg, ctx) {
    const C = dg.cfg, PC = parteConceptos(dg);
    if (!PC || faltaSondeo(dg, ctx) <= 0 || dg.items.length >= C.maxI || dg.active >= C.maxMs) return terminar(dg, ctx, dg.cerrando);
    const t = candidatosSondeo(dg, ctx, PC)[0], its = dg.items, ok = its.filter(x => x.ok).length;
    // Dificultad: baja si hasta ahora le fue mal (el sondeo busca ideas, no dificultad).
    const d = its.length && ok / its.length * 100 < C.teoria ? 1 : C.dIni;
    dg.pend = {
      n: ++dg.seq, t, parte: PC.id, por: null, base: false, kinds: ['concepto'], d, why: true, sondeo: true,
      avoid: its.filter(x => x.t === t).map(x => x.q).filter(q => q != null), ts: ahora(ctx)
    };
    return dg.pend;
  }

  function pedir(dg, ctx) {
    const t = dg.cur, C = dg.cfg, xs = itemsDe(dg, t), k = xs.length, last = xs[k - 1];
    const d = k ? Math.max(1, Math.min(3, (last.d || C.dIni) + (last.ok ? 1 : -1))) : C.dIni;
    const P = parteDe(dg, dg.curParte), est = P ? P.estilo : ['problema', 'grafica'];
    const kinds = k === 0 ? [est[0]] : k === 1 ? [est[1] || est[0]] : KINDS.slice();
    dg.pend = {
      n: ++dg.seq, t, parte: dg.curParte, por: dg.curPor || null, base: !!(tms(ctx)[t] || {}).base,
      kinds, d, why: kinds.length === 1 && kinds[0] === 'concepto', avoid: xs.map(x => x.q).filter(q => q != null), ts: ahora(ctx)
    };
    return dg.pend;
  }

  function siguiente(dg, ctx) {
    if (!validoInt(dg) || dg.fin) return null;
    if (dg.pend) return dg.pend;                       // reanudar: la misma pregunta pendiente
    if (dg.cerrando) return sondear(dg, ctx);          // recorrido principal terminado: solo el sondeo
    const C = dg.cfg;
    for (let guard = 0; guard < 1000; guard++) {
      const nd = dg.items.length, res = faltaSondeo(dg, ctx);   // lugar reservado para el sondeo (regla 11)
      if (dg.cur) {
        if (itemsDe(dg, dg.cur).length < C.per && !dg.res[dg.cur]) {
          if (nd >= C.maxI - res) return cerrar(dg, ctx, 'items');
          if (dg.active >= C.maxMs) return cerrar(dg, ctx, 'tiempo');
          return pedir(dg, ctx);
        }
        if (!dg.res[dg.cur]) decidir(dg, ctx, dg.cur);
        dg.cur = null; continue;
      }
      if (dg.active >= C.maxMs) return cerrar(dg, ctx, 'tiempo');
      if (C.maxI - res - nd < C.per) return cerrar(dg, ctx, 'items');
      // No empezar un subtema que no alcanza a terminarse en el tiempo que queda (según el ritmo hasta ahora).
      if (nd >= C.per && dg.active + (C.per + res) * (dg.active / nd) > C.maxMs) return cerrar(dg, ctx, 'tiempo');
      const nx = tomar(dg, ctx);
      if (!nx) return cerrar(dg, ctx, 'completo');
      dg.cur = nx.t; dg.curParte = nx.parte || parteDelTema(dg, nx.t); dg.curPor = nx.por || null;
    }
    return cerrar(dg, ctx, 'completo');
  }

  function asignar(dg, o) {
    const p = dg && dg.pend; if (!p || !o) return false;
    ['q', 'seed', 'key', 'kind', 'order'].forEach(k => { if (o[k] !== undefined) p[k] = o[k]; });
    if (typeof o.d === 'number') { if (p.dPedida == null) p.dPedida = p.d; p.d = o.d; }
    return true;
  }
  const usada = (dg, key) => !!(dg && key != null && (dg.keys.includes(key) || (dg.pend && dg.pend.key === key)));
  function omitir(dg) {
    const p = dg && dg.pend; if (!p) return false;
    if (!dg.omitidos.includes(p.t)) dg.omitidos.push(p.t);
    dg.pend = null; dg.cur = null;
    return true;
  }

  function registrar(dg, item, res) {
    const p = dg && dg.pend; if (!p || dg.fin || !res) return false;
    if (item && item.n != null && item.n !== p.n) return false;
    if (item && item !== p) asignar(dg, item);
    const C = dg.cfg, idk = !!res.idk;
    const conf = idk || res.conf == null ? null : Number(res.conf);
    const ansOk = !idk && (res.ansOk != null ? !!res.ansOk : !!res.ok);
    const whyOk = res.whyOk != null ? !!res.whyOk : true;
    const ok = !idk && (res.ok != null ? !!res.ok : ansOk && whyOk);
    const cri = res.cri || (idk ? 'falta' : clasificar(ansOk, whyOk, conf, C.hi));
    const raw = res.ms != null ? Number(res.ms) : ahora(null) - (p.ts || 0);
    const ms = Math.max(0, Math.min(MS_ITEM, isFinite(raw) ? raw : MS_ITEM));
    const it = Object.assign({}, p, { ok, ansOk, whyOk, conf, cri, mis: ok ? null : res.mis || null, idk, ms, done: true });
    delete it.avoid;
    dg.items.push(it);
    if (it.key != null && !dg.keys.includes(it.key)) dg.keys.push(it.key);
    dg.active = (dg.active || 0) + ms;
    dg.pend = null;
    if (!it.sondeo && dg.cur === it.t && itemsDe(dg, it.t).length >= C.per) { decidir(dg, null, it.t); dg.cur = null; }
    return true;
  }

  // Estadística de un subtema con sus ítems. dom = % de ítems "domina" en el CRI (correcta, razón y seguridad).
  function stat(dg, xs) {
    const C = dg.cfg, n = xs.length, ok = xs.filter(x => x.ok).length, pct = n ? Math.round(ok / n * 100) : null;
    const hiMis = xs.some(x => !x.ok && !x.idk && x.conf != null && x.conf >= C.hi);
    const dom = n ? Math.round(xs.filter(x => x.cri === 'domina').length / n * 100) : null;
    // Frágil: acierta lo suficiente para dominar, pero sin seguridad (o con la razón equivocada).
    const fragil = pct != null && pct >= C.dominio && !hiMis && dom < C.dominio;
    return { n, ok, pct, hiMis, dom, fragil };
  }
  const nivelDe = (dg, s) => (s.pct < dg.cfg.teoria ? 'teoria' : s.pct < dg.cfg.dominio || s.hiMis || s.fragil ? 'guiada' : 'domina');

  // Decide el nivel del subtema. Las reglas 6 y 8 necesitan el mapa de prerrequisitos: si se decide desde
  // registrar (sin ctx), se aplican en el siguiente `siguiente` (dg.porAplicar).
  function decidir(dg, ctx, t) {
    const s = stat(dg, itemsDe(dg, t)), p = nivelDe(dg, s);
    dg.res[t] = { p, pct: s.pct, n: s.n, ok: s.ok, hiMis: s.hiMis, fragil: s.fragil, parte: dg.curParte || parteDelTema(dg, t) };
    (dg.porAplicar = dg.porAplicar || []).push(t);
    if (ctx) aplicar(dg, ctx);
  }
  function aplicar(dg, ctx) {
    const lista = dg.porAplicar || []; dg.porAplicar = [];
    const tm = tms(ctx);
    lista.forEach(t => {
      const r = dg.res[t]; if (!r) return;
      // Regla 6: falla → baja a sus prerrequisitos directos (incluido el Nivel 0).
      if (r.p !== 'domina') {
        const pre = prereqs(ctx, t).filter(q => !dg.res[q] && !hecho(ctx, q) && !(tm[q] || {}).pending)
          .map(q => ({ t: q, parte: parteDelTema(dg, q) || r.parte, por: t }));
        if (pre.length) alFrente(dg, pre);
      }
      // Regla 8: nivel muy bajo → todo el Nivel 0.
      if (!dg.n0) {
        const ev = Object.keys(dg.res).filter(x => nivel1(tm[x]));
        if (ev.filter(x => dg.res[x].p === 'teoria').length >= 2 && !ev.some(x => dg.res[x].p === 'domina')) {
          dg.n0 = true;
          const bs = ordenTopo(ctx).filter(x => tm[x].base && !dg.res[x] && !hecho(ctx, x) && !tm[x].pending)
            .map(x => ({ t: x, parte: parteDelTema(dg, x) || r.parte, por: t }));
          if (bs.length) alFrente(dg, bs);
        }
      }
    });
  }
  // `siguiente` aplica lo pendiente antes de decidir nada.
  const siguiente0 = siguiente;
  function siguienteCtx(dg, ctx) {
    if (validoInt(dg) && dg.porAplicar && dg.porAplicar.length) aplicar(dg, ctx);
    return siguiente0(dg, ctx);
  }

  // ---------- Ubicación final e informe ----------
  function ubicar(dg, ctx) {
    if (dg.porAplicar && dg.porAplicar.length) aplicar(dg, ctx);
    const tm = tms(ctx), topo = ordenTopo(ctx), place = {};
    const parcial = t => { const s = stat(dg, itemsDe(dg, t)); return s.n ? { pct: s.pct, n: s.n } : { pct: null, n: 0 }; };
    const ubicado = q => place[q] && place[q].p != null;   // "sin evaluar" no cuenta para derivar
    Object.keys(dg.res).forEach(t => {
      if (!tm[t]) return;
      const r = dg.res[t];
      place[t] = { p: r.p, how: 'evaluado', pct: r.pct, n: r.n, ok: r.ok, hiMis: r.hiMis };
      if (r.fragil) place[t].fragil = true;
    });
    // Derivado desde los prerrequisitos ya ubicados (como Física): teoría si alguno salió en teoría; domina si todos dominan.
    const derivar = t => {
      const pr = [...cierre(ctx, t)].filter(p => ubicado(p) && !tm[p].base);
      return pr.some(q => place[q].p === 'teoria') ? 'teoria' : pr.length && pr.every(q => place[q].p === 'domina') ? 'domina' : 'guiada';
    };
    const prob = probables(dg, ctx);
    const teo = new Set(Object.keys(dg.res).filter(t => dg.res[t].p === 'teoria'));
    topo.forEach(t => {
      if (place[t]) return;
      const x = tm[t], pa = parcial(t);
      if (hecho(ctx, t)) { place[t] = { p: 'domina', how: 'equivalente', pct: null, n: 0, hiMis: false }; return; }
      if (x.nivel === 'n2') { place[t] = Object.assign({ p: derivar(t), how: 'derivado', hiMis: false }, pa); return; }   // regla 9: siempre derivado
      // Probable que no alcanzó sus 3 ítems: sin evaluar (no dominado; sigue en la ruta con su test para saltarlo).
      if (prob.has(t) && !x.base) { place[t] = Object.assign({ p: null, how: 'sinEvaluar', hiMis: false }, pa); return; }
      const by = [...cierre(ctx, t)].filter(p => teo.has(p));
      if (by.length) { place[t] = Object.assign({ p: 'teoria', how: 'bloqueado', by, hiMis: false }, pa); return; }
      if (x.base) {
        if (dg.n0) { place[t] = Object.assign({ p: 'teoria', how: 'derivado', hiMis: false }, pa); return; }
        // Base que un fallo quería revisar y no alcanzó: según el subtema que la necesitaba.
        const deps = Object.keys(dg.res).filter(d => prereqs(ctx, d).includes(t) && dg.res[d].p !== 'domina');
        if (deps.length) place[t] = Object.assign({ p: deps.some(d => dg.res[d].p === 'teoria') ? 'teoria' : 'guiada', how: 'derivado', hiMis: false }, pa);
        return;                                            // sin evidencia: la base queda opcional
      }
      place[t] = Object.assign({ p: derivar(t), how: 'derivado', hiMis: false }, pa);
    });

    const its = dg.items, hi = dg.cfg.hi;
    const misc = {};
    its.forEach(x => {
      if (x.ok || !x.mis) return;
      const m = misc[x.mis] || (misc[x.mis] = { n: 0, hi: 0, t: [] });
      m.n++; if (!x.idk && x.conf != null && x.conf >= hi) m.hi++;
      if (!m.t.includes(x.t)) m.t.push(x.t);
    });
    const erroneas = Object.keys(misc).filter(k => misc[k].hi > 0).sort((a, b) => misc[b].hi - misc[a].hi || misc[b].n - misc[a].n)
      .map(k => Object.assign({ mis: k }, misc[k]));
    const pre = {};
    its.forEach(x => { const u = (tm[x.t] || {}).nivel; if (!u) return; (pre[u] = pre[u] || [0, 0])[1]++; if (x.ok) pre[u][0]++; });
    Object.keys(pre).forEach(u => { pre[u] = Math.round(pre[u][0] / pre[u][1] * 100); });
    const cri = { domina: 0, fragil: 0, falta: 0, erronea: 0 };
    its.forEach(x => { if (cri[x.cri] != null) cri[x.cri]++; });
    const partes = {};
    dg.partes.forEach(P => { partes[P.id] = { nombre: P.nombre, n: 0, ok: 0, pct: null }; });
    its.forEach(x => { const P = partes[x.parte]; if (P) { P.n++; if (x.ok) P.ok++; } });
    Object.values(partes).forEach(P => { P.pct = P.n ? Math.round(P.ok / P.n * 100) : null; });
    return {
      place, misc, pre, cri, erroneas, partes, n: its.length, ok: its.filter(x => x.ok).length,
      minutos: Math.round((dg.active || 0) / 60000), horas: horas(place, ctx), fin: dg.fin, saltados: dg.saltados.slice(), n0: !!dg.n0,
      sinEvaluar: Object.keys(place).filter(t => place[t].how === 'sinEvaluar'), sondeo: its.filter(x => x.sondeo).length
    };
  }

  // Horas de estudio estimadas (mismo criterio que Física y Matemática): base que falta ×1,5; teoría ×2;
  // guiada (y sin evaluar) ×1,3; dominado: 15 min para el test de saltarlo. No cuenta lo ya aprobado (ctx.hecho).
  function horas(place, ctx) {
    const tm = tms(ctx);
    let min = 0;
    Object.keys(place || {}).forEach(t => {
      const x = tm[t]; if (!x || hecho(ctx, t)) return;
      const m = x.minutos || x.minutes || 45, p = place[t].p;
      if (x.base) { if (p !== 'domina') min += m * 1.5; return; }
      min += p === 'domina' ? 15 : p === 'teoria' ? m * 2 : m * 1.3;
    });
    return Math.max(0.5, Math.round(min / 30) / 2);
  }

  // Ganancia normalizada de Hake: fracción de lo que faltaba que ya se aprendió.
  function ganancia(pre, post) {
    if (pre == null || post == null || !isFinite(pre) || !isFinite(post) || pre >= 100) return null;
    return (post - pre) / (100 - pre);
  }

  function progreso(dg, ctx) {
    const C = dg.cfg, d = dg.items.length, k = d + 1;
    const cur = dg.cur && !dg.res[dg.cur] ? Math.max(0, C.per - itemsDe(dg, dg.cur).length - (dg.pend ? 1 : 0)) : 0;
    let resto = 0;
    let son = 0;
    if (ctx) {
      const prob = probables(dg, ctx), vis = new Set();
      if (!dg.cerrando) dg.frente.concat(dg.cola, dg.diferidos || []).forEach(x => { if (!vis.has(x.t) && x.t !== dg.cur && elegible(dg, ctx, x.t, true, prob)) { vis.add(x.t); resto++; } });
      son = Math.max(0, faltaSondeo(dg, ctx) - (dg.pend && dg.pend.sondeo ? 1 : 0));
    }
    const est = Math.max(k, Math.min(C.maxI, k + cur + resto * C.per + son));
    return { k, est, max: C.maxI, texto: `pregunta ${k} (máximo ${C.maxI})` };
  }

  const API = { v: V, temas, nuevo, valido, siguiente: siguienteCtx, asignar, usada, omitir, registrar, ubicar, horas, ganancia, progreso, clasificar, _int: { cierre, ordenTopo, stat } };
  root.RQUI_DIAG = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
