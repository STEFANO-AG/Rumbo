/* Rumbo · pruebas de Química · diagnóstico (qui-diag.js, diseño §9).
 *
 * Simula estudiantes contra el algoritmo puro (sin DOM) con un banco de preguntas falso y verifica:
 * nivel por subtema, Nivel 0 completo para el usuario muy bajo, concepciones erróneas marcadas, nunca menos de
 * 3 ítems por subtema evaluado, topes de ítems y de tiempo, estado serializable y reanudable (pausa),
 * correcta pero insegura = frágil → guiada (no domina), probables sin 3 ítems = "sin evaluar" (no domina) y
 * sondeo de 2–3 ítems conceptuales de la Parte C aunque todo quede bloqueado.
 *
 * Usa un temario mínimo con la forma de §2 (así no depende de que temario-qui.js esté listo) y, si el cargador
 * trae el temario real (ctx.T), repite las invariantes con él.
 *   node pruebas/qui-pruebas.js diag      (o directamente: node pruebas/qui-t-diag.js)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { ruta } = require('./rutas.js');
const vm = require('vm');

// ---------- Temario mínimo (forma de §2) ----------
const tema = (id, prereq, minutos) => ({ id, codigo: id, titulo: id, prereq, minutos: minutos || 50, activo: true });
const TMIN = {
  umbrales: { teoria: 60, dominio: 85, pruebaSubtema: 80, exoneracion: 85, certezaAlta: 4, reintentoHoras: 24 },
  diagnostico: {
    minutosMax: 60, itemsMaximos: 54, itemsPorSubtema: 3, dificultadInicial: 2,
    partes: [
      { id: 'A', nombre: 'Parte A · Matemática para química', temas: ['qu01'], estilo: ['problema', 'pasos'] },
      { id: 'B', nombre: 'Parte B · Química básica', temas: ['qu11', 'qu12', 'qu13', 'qu14', 'qu21', 'qu23'], prueba: ['qu14', 'qu23'], estilo: ['problema', 'grafica'] },
      { id: 'C', nombre: 'Parte C · Conceptos y representaciones', temas: ['qu22', 'qu31', 'qu32', 'qu33', 'qu34', 'qu35'], prueba: ['qu34', 'qu35'], estilo: ['concepto', 'grafica'] },
      { id: 'D', nombre: 'Parte D · Problemas tipo EPN', temas: ['qu41', 'qu42', 'qu43', 'qu44'], prueba: ['qu44', 'qu42'], estilo: ['pasos', 'problema'] }
    ],
    bases: ['qu02', 'qu03']
  },
  niveles: [
    { id: 'n0', base: true, temas: [tema('qu01', [], 45), tema('qu02', [], 40), tema('qu03', ['qu02'], 35)] },
    { id: 'u1', temas: [tema('qu11', ['qu01'], 60), tema('qu12', ['qu02'], 45), tema('qu13', ['qu02'], 55), tema('qu14', ['qu13'], 80)] },
    { id: 'u2', temas: [tema('qu21', ['qu14', 'qu03'], 45), tema('qu22', ['qu21'], 55), tema('qu23', ['qu21', 'qu13'], 150)] },
    { id: 'u3', temas: [tema('qu31', ['qu22', 'qu13'], 45), tema('qu32', ['qu22'], 45), tema('qu33', ['qu14', 'qu22', 'qu32'], 75), tema('qu34', ['qu33'], 65), tema('qu35', ['qu34'], 50)] },
    { id: 'u4', temas: [tema('qu41', ['qu11', 'qu23'], 60), tema('qu42', ['qu41'], 55), tema('qu43', ['qu23', 'qu12'], 90), tema('qu44', ['qu41', 'qu43'], 90)] },
    { id: 'n2', temas: [tema('qu50', ['qu42', 'qu44', 'qu35', 'qu23'], 90)] },
    { id: 'ext', temas: [Object.assign(tema('qx01', ['qu44'], 60), { activo: false })] }
  ]
};
const copia = o => JSON.parse(JSON.stringify(o));
const N0 = ['qu01', 'qu02', 'qu03'];
const N1 = ['qu11', 'qu12', 'qu13', 'qu14', 'qu21', 'qu22', 'qu23', 'qu31', 'qu32', 'qu33', 'qu34', 'qu35', 'qu41', 'qu42', 'qu43', 'qu44'];
const PARTE_C = ['qu22', 'qu31', 'qu32', 'qu33', 'qu34', 'qu35'];

function cargarDiag(ctx) {
  if (ctx && ctx.W && ctx.W.RQUI_DIAG) return ctx.W.RQUI_DIAG;
  const W = { console }; W.window = W; vm.createContext(W);
  new vm.Script(fs.readFileSync(ruta(path.join(__dirname, '..'), 'qui-diag.js'), 'utf8'), { filename: 'qui-diag.js' }).runInContext(W);
  return W.RQUI_DIAG;
}

// ---------- Banco falso: 8 plantillas por tema, 2 de cada tipo y dificultades 1–3 ----------
const KINDS = ['concepto', 'concepto', 'grafica', 'grafica', 'problema', 'problema', 'pasos', 'pasos'];
const DS = [1, 2, 3, 2, 1, 3, 2, 3];
function plantillas(tid, sin) {
  if (sin && sin.includes(tid)) return [];
  return KINDS.map((k, i) => ({ q: tid + '-' + (i + 1), kind: k, d: DS[i] }));
}
// Elige la pregunta como lo haría qui-curso (pickQ): tipo pedido, sin repetir plantilla, dificultad más cercana.
// La semilla sale de lo ya usado en dg, así la simulación es determinista aunque se pause y se reanude.
function elegir(D, dg, req, sin) {
  let pool = plantillas(req.t, sin).filter(p => !(req.avoid || []).includes(p.q));
  if (!pool.length) return null;
  const k = pool.filter(p => req.kinds.includes(p.kind)); if (k.length) pool = k;
  for (const dd of [req.d, req.d - 1, req.d + 1, req.d - 2, req.d + 2]) {
    const x = pool.filter(p => p.d === dd);
    if (x.length) {
      const p = x[0];
      let seed = 1; while (D.usada(dg, p.q + '#' + seed)) seed++;
      return { q: p.q, seed, key: p.q + '#' + seed, kind: p.kind, d: p.d, order: [0, 1, 2, 3] };
    }
  }
  return null;
}

// ---------- Simulación ----------
function hacerCtx(D, T, hechos) {
  let reloj = 1700000000000;
  return { temas: D.temas(T), hecho: tid => !!(hechos && hechos.includes(tid)), ahora: () => (reloj += 1000) };
}
// perfil(it, ctx) → { ansOk, whyOk, conf, mis, idk }. opts: { ms(it,i), pausa, sin, cortar(dg) }
function simular(D, T, perfil, opts) {
  opts = opts || {};
  const ctx = hacerCtx(D, T, opts.hechos);
  let dg = D.nuevo(T, ctx);
  dg.intro = false;
  const log = [];
  for (let i = 0; i < 500; i++) {
    if (opts.pausa) dg = copia(dg);
    const req = D.siguiente(dg, ctx);
    if (!req) break;
    log.push({ act: dg.active, req: copia(req) });
    const pick = elegir(D, dg, req, opts.sin);
    if (!pick) { D.omitir(dg); continue; }
    D.asignar(dg, pick);
    let it = dg.pend;
    if (opts.pausa) {
      // Pausa con la pregunta en pantalla: al volver debe salir la misma (mismo qid y semilla).
      dg = copia(dg);
      const otra = D.siguiente(dg, ctx);
      if (!otra || otra.n !== it.n || otra.q !== it.q || otra.seed !== it.seed) throw new Error('al reanudar no salió la misma pregunta pendiente');
      it = otra;
    }
    const r = perfil(it, ctx);
    const conf = r.idk ? null : r.conf;
    const ansOk = !r.idk && !!r.ansOk, whyOk = it.why ? r.whyOk !== false : true;
    const res = { ok: ansOk && whyOk && !r.idk, ansOk, whyOk, conf, mis: r.mis || null, idk: !!r.idk, ms: opts.ms ? opts.ms(it, i) : 60000 };
    if (!D.registrar(dg, it, res)) throw new Error('registrar rechazó la respuesta del ítem ' + it.n);
    if (opts.cortar) opts.cortar(dg);
  }
  const rep = D.ubicar(dg, ctx);
  return { dg, rep, ctx, log };
}

const NIV = {}; TMIN.niveles.forEach(n => n.temas.forEach(t => { NIV[t.id] = n.id; }));
const bien = (conf) => () => ({ ansOk: true, whyOk: true, conf });
const mal = (conf) => it => ({ ansOk: false, whyOk: false, conf, mis: 'mis-' + it.t });

// Objeto JSON puro: sin funciones, undefined, NaN, Set/Map ni ciclos.
function jsonPuro(o, ruta, vis) {
  vis = vis || new Set(); ruta = ruta || 'dg';
  if (o === null || typeof o === 'string' || typeof o === 'boolean') return null;
  if (typeof o === 'number') return isFinite(o) ? null : ruta + ' no es finito';
  if (typeof o !== 'object') return ruta + ' es ' + typeof o;
  if (vis.has(o)) return ruta + ' tiene un ciclo';
  vis.add(o);
  const proto = Object.getPrototypeOf(o);
  if (!Array.isArray(o) && proto !== Object.prototype && proto !== null && proto.constructor && proto.constructor.name !== 'Object') return ruta + ' no es un objeto plano';
  for (const k of Object.keys(o)) { const e = jsonPuro(o[k], ruta + '.' + k, vis); if (e) return e; }
  vis.delete(o);
  return null;
}

// Invariantes que valen para cualquier estudiante.
function invariantes(t, D, s, T, nombre) {
  const { dg, rep, ctx, log } = s, C = dg.cfg, tm = ctx.temas;
  const pre = nombre + ': ';
  t.suave(dg.items.length <= C.maxI, pre + 'pasó el tope de ítems (' + dg.items.length + ')');
  t.suave(log.every(x => x.act < C.maxMs), pre + 'se pidió un ítem con el tiempo agotado');
  t.suave((dg.active || 0) <= C.maxMs + 5 * 60000, pre + 'el tiempo activo pasó el tope en más de un ítem');
  t.suave(!!dg.fin, pre + 'el diagnóstico no quedó terminado');
  const err = jsonPuro(dg); t.suave(!err, pre + 'estado no serializable: ' + err);
  t.suave(JSON.stringify(copia(dg)) === JSON.stringify(dg), pre + 'el estado cambia al pasar por JSON');
  const keys = dg.items.map(x => x.key);
  t.suave(new Set(keys).size === keys.length && keys.every(k => k != null), pre + 'hay dos ítems con el mismo key');
  // Ningún subtema evaluado con menos de 3 ítems; los parciales no se presentan como evaluados.
  // (Los ítems del sondeo de concepciones no deciden el nivel de ningún subtema.)
  const decisivos = tid => dg.items.filter(x => x.t === tid && !x.sondeo);
  Object.entries(rep.place).forEach(([tid, v]) => {
    const n = decisivos(tid).length;
    if (v.how === 'evaluado') t.suave(n >= C.per && v.n >= C.per, pre + tid + ' evaluado con ' + n + ' ítems');
    else t.suave(n < C.per, pre + tid + ' tiene ' + n + ' ítems pero quedó como ' + v.how);
    if (v.how === 'sinEvaluar') t.suave(v.p === null && !tm[tid].base, pre + tid + ' sin evaluar con nivel ' + v.p);
    else t.suave(['teoria', 'guiada', 'domina'].includes(v.p), pre + tid + ' con nivel inválido ' + v.p);
    t.suave(['evaluado', 'sinEvaluar', 'bloqueado', 'derivado', 'equivalente'].includes(v.how), pre + tid + ' con how inválido ' + v.how);
  });
  // Clasificación de cada evaluado según los umbrales (<60 / 60–84, error seguro o frágil / ≥85 con seguridad).
  Object.entries(rep.place).filter(([, v]) => v.how === 'evaluado').forEach(([tid, v]) => {
    const xs = decisivos(tid), pct = Math.round(xs.filter(x => x.ok).length / xs.length * 100);
    const hiMis = xs.some(x => !x.ok && !x.idk && x.conf >= C.hi);
    const dom = Math.round(xs.filter(x => x.cri === 'domina').length / xs.length * 100);
    const want = pct < 60 ? 'teoria' : pct < 85 || hiMis || dom < 85 ? 'guiada' : 'domina';
    t.suave(v.p === want && v.pct === pct, pre + tid + ' debía ser ' + want + ' (' + pct + ' %) y salió ' + v.p);
    t.suave(!!v.fragil === (pct >= 85 && !hiMis && dom < 85), pre + tid + ' marca frágil incorrecta');
  });
  // Sondeo (regla 11): solo conceptuales de tres niveles de la Parte C, subtemas distintos, como máximo 3.
  const PC = dg.partes.find(p => p.estilo[0] === 'concepto'), son = dg.items.filter(x => x.sondeo);
  t.suave(son.length <= 3, pre + son.length + ' ítems de sondeo');
  t.suave(son.every(x => PC && x.parte === PC.id && PC.temas.includes(x.t) && x.why === true && JSON.stringify(x.kinds) === '["concepto"]'), pre + 'ítem de sondeo fuera de la Parte C o sin tres niveles');
  t.suave(new Set(son.map(x => x.t)).size === son.length, pre + 'sondeo repite subtema');
  t.suave(rep.sondeo === son.length, pre + 'rep.sondeo');
  // Todo tema activo que no es base queda ubicado; el Nivel 2 siempre derivado; inactivos ausentes.
  Object.keys(tm).filter(id => !tm[id].base).forEach(id => t.suave(!!rep.place[id], pre + id + ' sin ubicar'));
  Object.keys(tm).filter(id => tm[id].nivel === 'n2').forEach(id => t.suave(rep.place[id] && rep.place[id].how === 'derivado', pre + id + ' (Nivel 2) no es derivado'));
  t.suave(!rep.place.qx01, pre + 'un tema inactivo apareció en la ubicación');
  t.suave(dg.items.every(x => tm[x.t] && tm[x.t].nivel !== 'n2'), pre + 'se preguntó un tema del Nivel 2 o inexistente');
  // Estilos y dificultad adaptativa dentro de cada subtema.
  const porT = {};
  dg.items.filter(x => !x.sondeo).forEach(x => (porT[x.t] = porT[x.t] || []).push(x));
  Object.entries(porT).forEach(([tid, xs]) => {
    const P = dg.partes.find(p => p.id === xs[0].parte);
    t.suave(xs[0].dPedida === C.dIni || xs[0].d === C.dIni, pre + tid + ' no empezó en dificultad ' + C.dIni);
    if (P) {
      t.suave(JSON.stringify(xs[0].kinds) === JSON.stringify([P.estilo[0]]), pre + tid + ' 1.er ítem no pidió ' + P.estilo[0]);
      if (xs[1]) t.suave(JSON.stringify(xs[1].kinds) === JSON.stringify([P.estilo[1]]), pre + tid + ' 2.º ítem no pidió ' + P.estilo[1]);
      if (xs[2]) t.suave(xs[2].kinds.length === 4, pre + tid + ' 3.er ítem no es libre');
    }
    for (let i = 1; i < xs.length; i++) {
      const want = Math.max(1, Math.min(3, xs[i - 1].d + (xs[i - 1].ok ? 1 : -1)));
      t.suave((xs[i].dPedida != null ? xs[i].dPedida : xs[i].d) === want, pre + tid + ' ítem ' + (i + 1) + ': dificultad pedida no sigue acierto→+1 / fallo→−1');
    }
  });
  // pre por unidad = % de aciertos de la unidad.
  Object.entries(rep.pre).forEach(([u, pct]) => {
    const xs = dg.items.filter(x => tm[x.t].nivel === u);
    t.suave(pct === Math.round(xs.filter(x => x.ok).length / xs.length * 100), pre + 'pre[' + u + '] mal calculado');
  });
  t.suave(rep.horas >= 0.5 && Math.abs(rep.horas * 2 - Math.round(rep.horas * 2)) < 1e-9, pre + 'horas no es múltiplo de 0,5');
}

// PRNG determinista para estudiantes aleatorios.
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let z = s; z = Math.imul(z ^ (z >>> 15), z | 1); z ^= z + Math.imul(z ^ (z >>> 7), z | 61); return ((z ^ (z >>> 14)) >>> 0) / 4294967296; }; }
function aleatorio(seed) {
  const r = rng(seed), sabe = {};
  return it => {
    if (sabe[it.t] == null) sabe[it.t] = r();
    if (r() < 0.08) return { idk: true };
    const ok = r() < sabe[it.t], conf = 1 + Math.floor(r() * 5);
    return { ansOk: ok, whyOk: ok || r() < 0.3, conf, mis: ok ? null : 'mis-' + it.t };
  };
}

module.exports = (ctx, t) => {
  const D = cargarDiag(ctx);
  const T = TMIN;

  t('diag · API presente', () => {
    ['temas', 'nuevo', 'valido', 'siguiente', 'asignar', 'usada', 'omitir', 'registrar', 'ubicar', 'horas', 'ganancia', 'progreso', 'clasificar']
      .forEach(f => t.ok(typeof D[f] === 'function', 'falta RQUI_DIAG.' + f));
    const c = hacerCtx(D, T), dg = D.nuevo(T, c);
    t.ok(D.valido(dg) && dg.subj === 'qui' && dg.mode === 'fis' && dg.v === 1, 'dg sin subj/mode/v');
    t.ok(!c.temas.qx01, 'temas() incluyó un tema inactivo');
    t.igual(dg.cfg.maxI, 54, 'itemsMaximos'); t.igual(dg.cfg.maxMs, 3600000, 'minutosMax'); t.igual(dg.cfg.per, 3, 'itemsPorSubtema');
  });

  t('diag · clasificación de tres niveles (CRI)', () => {
    t.igual(D.clasificar(true, true, 5, 4), 'domina');
    t.igual(D.clasificar(true, true, 2, 4), 'fragil', 'correcta e insegura');
    t.igual(D.clasificar(true, false, 5, 4), 'fragil', 'correcta con razón incorrecta');
    t.igual(D.clasificar(false, true, 2, 4), 'falta', 'incorrecta e insegura');
    t.igual(D.clasificar(false, false, 4, 4), 'erronea', 'incorrecta y segura');
  });

  t('diag · experto (todo bien, certeza 5): nada en teoría; los probables se evalúan al final', () => {
    const s = simular(D, T, bien(5)); invariantes(t, D, s, T, 'experto');
    const { rep, dg } = s;
    N1.forEach(id => t.suave(rep.place[id].p === 'domina', 'experto: ' + id + ' salió ' + rep.place[id].p));
    t.suave(!Object.values(rep.place).some(v => v.p === 'teoria'), 'experto: algo quedó en teoría');
    t.suave(rep.place.qu01.how === 'evaluado' && rep.place.qu01.p === 'domina', 'experto: qu01 no evaluado/dominado');
    t.suave(rep.place.qu50.p === 'domina', 'experto: Nivel 2 no derivó domina');
    t.suave(!dg.n0 && Object.keys(rep.misc).length === 0, 'experto: Nivel 0 o concepciones marcadas');
    t.suave(dg.fin === 'completo', 'experto: terminó por ' + dg.fin);
    // Los prerrequisitos probables no se saltan: se preguntan después de las cuatro partes (alcanza el tope).
    t.suave(N1.every(id => rep.place[id].how === 'evaluado'), 'experto: quedaron subtemas sin evaluar: ' + N1.filter(id => rep.place[id].how !== 'evaluado').join(', '));
    const orden = [...new Set(dg.items.map(x => x.t))];
    t.suave(orden.indexOf('qu13') > orden.indexOf('qu44'), 'experto: el probable qu13 no se dejó para el final');
    t.suave(rep.sinEvaluar.length === 0 && rep.sondeo === 0, 'experto: sin evaluar o sondeo');
    t.suave(dg.items.length <= 54 && dg.items.length % 3 === 0, 'experto: ' + dg.items.length + ' ítems');
    t.suave(rep.cri.domina === dg.items.length, 'experto: CRI no es todo "domina"');
    t.info('experto: ' + dg.items.length + ' ítems, ' + rep.horas + ' h');
  });

  t('diag · cero (todo mal, certeza 1): Nivel 0 completo y Nivel 1 en teoría', () => {
    const s = simular(D, T, mal(1)); invariantes(t, D, s, T, 'cero');
    const { rep, dg } = s;
    N0.forEach(id => t.suave(rep.place[id] && rep.place[id].p === 'teoria' && ['evaluado', 'bloqueado'].includes(rep.place[id].how), 'cero: ' + id + ' no quedó en teoría'));
    t.suave(['qu01', 'qu02'].every(id => rep.place[id].how === 'evaluado'), 'cero: qu01 y qu02 no se evaluaron');
    N1.forEach(id => t.suave(rep.place[id].p === 'teoria' && ['evaluado', 'bloqueado'].includes(rep.place[id].how), 'cero: ' + id + ' salió ' + rep.place[id].p + '/' + rep.place[id].how));
    t.suave(dg.n0, 'cero: no se activó el Nivel 0 completo');
    t.suave(rep.cri.falta === dg.items.length && rep.erroneas.length === 0, 'cero: inseguro no debe marcar concepciones erróneas');
    t.suave(rep.pre.n0 === 0 && rep.pre.u1 === 0, 'cero: pre por unidad');
    t.suave(dg.items.length <= 18, 'cero: demasiados ítems (' + dg.items.length + ')');
    t.suave(rep.sondeo === 3, 'cero: sondeo de la Parte C con ' + rep.sondeo + ' ítems');
    const exp = simular(D, T, bien(5)).rep;
    t.suave(rep.horas > exp.horas, 'cero: las horas estimadas no superan a las del experto');
    t.info('cero: ' + dg.items.length + ' ítems, ' + rep.horas + ' h');
  });

  t('diag · cero con qu01 aprobado en Matemática: salta la Parte A y pide qu02 y qu03', () => {
    const s = simular(D, T, mal(1), { hechos: ['qu01'] }); invariantes(t, D, s, T, 'cero+mat');
    const { rep, dg } = s;
    t.suave(!dg.items.some(x => x.t === 'qu01' || x.parte === 'A'), 'cero+mat: se preguntó la Parte A');
    t.suave(rep.place.qu01.how === 'equivalente' && rep.place.qu01.p === 'domina', 'cero+mat: qu01 no quedó equivalente');
    t.suave(rep.place.qu02.p === 'teoria' && rep.place.qu02.how === 'evaluado', 'cero+mat: qu02');
    t.suave(rep.place.qu03.p === 'teoria' && rep.place.qu03.how === 'bloqueado', 'cero+mat: qu03');
    t.suave(rep.place.qu11.how === 'evaluado' || rep.place.qu11.how === 'bloqueado', 'cero+mat: qu11');
  });

  t('diag · experto con todo saltado por "No lo sé" no cuenta como concepción', () => {
    const s = simular(D, T, () => ({ idk: true })); invariantes(t, D, s, T, 'nolose');
    t.suave(s.rep.erroneas.length === 0 && Object.keys(s.rep.misc).length === 0, 'nolose: marcó concepciones');
    N0.forEach(id => t.suave(s.rep.place[id].p === 'teoria', 'nolose: ' + id));
  });

  t('diag · mal solo en la Unidad 3', () => {
    const s = simular(D, T, it => (NIV[it.t] === 'u3' ? mal(2)(it) : bien(5)(it))); invariantes(t, D, s, T, 'u3');
    const { rep, dg } = s;
    ['qu31', 'qu32', 'qu33', 'qu34'].forEach(id => t.suave(rep.place[id].p === 'teoria' && rep.place[id].how === 'evaluado', 'u3: ' + id + ' salió ' + rep.place[id].p + '/' + rep.place[id].how));
    t.suave(rep.place.qu35.p === 'teoria' && rep.place.qu35.how === 'bloqueado' && rep.place.qu35.by.includes('qu34'), 'u3: qu35 no quedó bloqueado por qu34');
    N1.filter(id => NIV[id] !== 'u3').forEach(id => t.suave(rep.place[id].p === 'domina', 'u3: ' + id + ' salió ' + rep.place[id].p));
    t.suave(rep.place.qu50.p === 'teoria' && rep.place.qu50.how === 'derivado', 'u3: Nivel 2 no derivó teoría');
    t.suave(!dg.n0 && !['qu02', 'qu03'].some(id => rep.place[id] && rep.place[id].p !== 'domina'), 'u3: pidió Nivel 0 sin motivo');
    // Regla 6: al fallar qu34 se baja a qu33 (que no es ancla) antes de seguir con la cola.
    const orden = [...new Set(dg.items.map(x => x.t))];
    t.suave(orden.indexOf('qu33') === orden.indexOf('qu34') + 1, 'u3: después de fallar qu34 no bajó a qu33');
    t.suave(rep.pre.u3 === 0 && rep.pre.u1 === 100, 'u3: pre por unidad');
  });

  t('diag · correcto pero inseguro: frágil → práctica guiada, nunca domina (I4)', () => {
    const s = simular(D, T, bien(2)); invariantes(t, D, s, T, 'inseguro');
    const { rep, dg } = s;
    t.suave(rep.cri.fragil === dg.items.length && rep.cri.domina === 0, 'inseguro: CRI no es "frágil"');
    const ev = Object.entries(rep.place).filter(([, v]) => v.how === 'evaluado');
    t.suave(ev.length >= 3, 'inseguro: pocos evaluados');
    ev.forEach(([id, v]) => t.suave(v.p === 'guiada' && v.fragil === true && v.pct === 100, 'inseguro: ' + id + ' salió ' + v.p + (v.fragil ? ' frágil' : '')));
    t.suave(!Object.values(rep.place).some(v => v.p === 'domina' && v.how !== 'equivalente'), 'inseguro: algo quedó dominado');
    t.suave(rep.erroneas.length === 0, 'inseguro: marcó concepciones');
    // Un solo ítem inseguro en un subtema con todo correcto basta para no dominarlo (3 ítems: 67 % "domina").
    const s2 = simular(D, T, it => (it.t === 'qu14' && it.kinds.length === 4 ? bien(3)(it) : bien(5)(it))); invariantes(t, D, s2, T, 'inseguro1');
    t.suave(s2.rep.place.qu14.p === 'guiada' && s2.rep.place.qu14.fragil === true, 'inseguro1: qu14 salió ' + s2.rep.place.qu14.p);
    t.suave(s2.rep.place.qu13.how === 'evaluado', 'inseguro1: guiada no bajó a qu13');
    t.suave(s2.rep.place.qu23.p === 'domina' && !s2.rep.place.qu23.fragil, 'inseguro1: qu23');
    // Correcta con razón equivocada: tampoco domina (y no cuenta como acierto).
    const s3 = simular(D, T, it => (it.t === 'qu34' && it.why ? { ansOk: true, whyOk: false, conf: 5 } : bien(5)(it))); invariantes(t, D, s3, T, 'razon');
    t.suave(s3.rep.place.qu34.p !== 'domina', 'razon: qu34 dominado con la razón equivocada');
  });

  t('diag · probables sin 3 ítems quedan "sin evaluar", no dominados (I5)', () => {
    const T2 = copia(T); T2.diagnostico.itemsMaximos = 33;
    const s = simular(D, T2, bien(5)); invariantes(t, D, s, T2, 'sinEval');
    const { rep, dg } = s;
    t.suave(rep.sinEvaluar.length > 0, 'sinEval: con el tope bajo debía quedar algún probable sin evaluar');
    rep.sinEvaluar.forEach(id => {
      const v = rep.place[id];
      t.suave(v.p === null && v.how === 'sinEvaluar' && v.n < 3, 'sinEval: ' + id + ' ' + v.p + '/' + v.how);
      t.suave(N1.includes(id), 'sinEval: ' + id + ' no es del Nivel 1');
    });
    t.suave(!Object.values(rep.place).some(v => v.how === 'probable'), 'sinEval: quedó un "probable" dominado sin ítems');
    t.suave(Object.entries(rep.place).every(([id, v]) => v.p !== 'domina' || v.how === 'evaluado' || v.how === 'derivado' || v.how === 'equivalente'), 'sinEval: domina sin evidencia');
    t.suave(!rep.sinEvaluar.some(id => dg.saltados.includes(id)), 'sinEval: un sin evaluar figura también como saltado');
    // Horas: cuentan como práctica guiada (×1,3), no como el test de 15 min de un dominado.
    const c = hacerCtx(D, T);
    t.igual(D.horas({ qu11: { p: null, how: 'sinEvaluar' } }, c), D.horas({ qu11: { p: 'guiada' } }, c), 'horas de un sin evaluar');
    // Un derivado no usa a los sin evaluar: con todos sus prerrequisitos evaluados dominados sigue domina.
    t.suave(rep.place.qu50.p !== 'teoria', 'sinEval: Nivel 2');
  });

  t('diag · sondeo de concepciones en la Parte C aunque todo quede bloqueado (I6)', () => {
    const MIS = 'mis-parte-c';
    const s = simular(D, T, it => (it.sondeo ? { ansOk: false, whyOk: false, conf: 5, mis: MIS + '-' + it.t } : mal(1)(it))); invariantes(t, D, s, T, 'sondeo');
    const { rep, dg } = s, son = dg.items.filter(x => x.sondeo);
    t.suave(son.length === 3 && son.every(x => PARTE_C.includes(x.t) && x.why && x.kind === 'concepto'), 'sondeo: ' + son.map(x => x.t + ':' + x.kind).join(' '));
    t.suave(son.every(x => rep.place[x.t].how === 'bloqueado' && rep.place[x.t].p === 'teoria' && rep.place[x.t].n === 0), 'sondeo: cambió la ubicación de un subtema bloqueado');
    t.suave(rep.erroneas.length === 3 && rep.erroneas.every(e => e.hi === 1 && e.mis.startsWith(MIS)), 'sondeo: concepciones de la Parte C no detectadas');
    t.suave(dg.items.indexOf(son[0]) === dg.items.length - 3, 'sondeo: no va al final');
    t.suave(rep.partes.C.n === 3, 'sondeo: la Parte C no cuenta sus ítems');
    // Con solo 1 conceptual de la Parte C se completa hasta 3; con 2 o más no hace falta.
    const s2 = simular(D, T, it => (it.t === 'qu34' && !it.sondeo ? mal(1)(it) : it.t === 'qu33' || it.t === 'qu14' ? mal(1)(it) : bien(5)(it))); invariantes(t, D, s2, T, 'sondeo2');
    const nC = s2.dg.items.filter(x => x.parte === 'C' && x.kind === 'concepto').length;
    t.suave(nC >= 2, 'sondeo2: solo ' + nC + ' conceptuales de la Parte C');
    t.suave(simular(D, T, bien(5)).rep.sondeo === 0, 'experto: sondeo innecesario');
    // El sondeo tiene su lugar reservado en el tope de ítems y en el de tiempo.
    const T3 = copia(T); T3.diagnostico.itemsMaximos = 10;
    const s3 = simular(D, T3, bien(5)); invariantes(t, D, s3, T3, 'sondeo-tope');
    t.suave(s3.dg.items.length === 9 && s3.rep.sondeo === 3 && s3.dg.fin === 'items', 'sondeo-tope: ' + s3.dg.items.length + ' ítems, sondeo ' + s3.rep.sondeo + ', fin ' + s3.dg.fin);
    const s4 = simular(D, T, mal(1), { ms: () => 4 * 60000 }); invariantes(t, D, s4, T, 'sondeo-tiempo');
    t.suave(s4.rep.sondeo === 3, 'sondeo-tiempo: ' + s4.rep.sondeo + ' ítems de sondeo con 4 min por ítem');
    // Si una plantilla no existe se prueba otro subtema de la Parte C.
    const s5 = simular(D, T, mal(1), { sin: ['qu34'] }); invariantes(t, D, s5, T, 'sondeo-sin');
    t.suave(s5.rep.sondeo === 3 && !s5.dg.items.some(x => x.t === 'qu34'), 'sondeo-sin: ' + s5.rep.sondeo);
  });

  t('diag · incorrecto y seguro en un ítem de concepción (Parte C)', () => {
    const MIS = 'geometria-sin-pares-libres';
    let hecho = false;
    const s = simular(D, T, it => {
      if (!hecho && it.t === 'qu34' && it.why) { hecho = true; return { ansOk: false, whyOk: false, conf: 5, mis: MIS }; }
      return bien(5)(it);
    });
    invariantes(t, D, s, T, 'concepción');
    const { rep, dg } = s;
    t.ok(hecho, 'no se pidió un ítem conceptual de tres niveles (why) en qu34');
    const it = dg.items.find(x => x.mis === MIS);
    t.suave(it && it.cri === 'erronea' && it.kinds[0] === 'concepto' && it.why === true, 'concepción: el ítem no quedó como erróneo de tres niveles');
    t.suave(rep.misc[MIS] && rep.misc[MIS].hi === 1 && rep.misc[MIS].t.includes('qu34'), 'concepción: misc no la marcó con hi');
    t.suave(rep.erroneas.length === 1 && rep.erroneas[0].mis === MIS, 'concepción: no aparece en erroneas');
    t.suave(rep.place.qu34.p === 'guiada' && rep.place.qu34.hiMis, 'concepción: qu34 debía quedar en guiada (' + rep.place.qu34.p + ')');
    t.suave(rep.place.qu33.how === 'evaluado', 'concepción: no bajó a revisar qu33');
    N1.filter(id => id !== 'qu34').forEach(id => t.suave(rep.place[id].p === 'domina', 'concepción: ' + id + ' salió ' + rep.place[id].p));
  });

  t('diag · concepciones en toda la Parte C (mal con certeza 5): ningún subtema de C domina', () => {
    const s = simular(D, T, it => (PARTE_C.includes(it.t) ? mal(5)(it) : bien(5)(it))); invariantes(t, D, s, T, 'concepciónC');
    const { rep } = s;
    t.suave(Object.values(rep.misc).some(m => m.hi > 0), 'concepciónC: misc sin hi');
    PARTE_C.forEach(id => t.suave(rep.place[id].p !== 'domina', 'concepciónC: ' + id + ' quedó domina'));
    t.suave(rep.cri.erronea > 0, 'concepciónC: CRI sin "erronea"');
  });

  t('diag · tope de tiempo (60 min, 4 min por ítem)', () => {
    const s = simular(D, T, bien(5), { ms: () => 4 * 60000 }); invariantes(t, D, s, T, 'tiempo');
    t.suave(s.dg.fin === 'tiempo', 'tiempo: terminó por ' + s.dg.fin);
    t.suave(s.dg.items.length <= 15, 'tiempo: ' + s.dg.items.length + ' ítems en 60 min');
    t.suave(Object.values(s.rep.place).some(v => v.how === 'derivado' && v.n === 0 && s.ctx.temas), 'tiempo: nada quedó derivado');
  });

  t('diag · tiempo agotado a mitad de un subtema: queda derivado, no evaluado', () => {
    const s = simular(D, T, bien(5), { cortar: dg => { if (dg.items.length === 4) dg.active = dg.cfg.maxMs; } });
    invariantes(t, D, s, T, 'corte');
    const tid = s.dg.items[3].t;
    t.suave(s.dg.fin === 'tiempo' && s.dg.items.length === 4, 'corte: siguió después del tope');
    t.suave(s.rep.place[tid].how !== 'evaluado' && s.rep.place[tid].n === 1, 'corte: ' + tid + ' con 1 ítem quedó ' + s.rep.place[tid].how);
    t.suave(s.dg.saltados.includes(tid), 'corte: el tema parcial no figura en saltados');
  });

  t('diag · tope de ítems (itemsMaximos 10)', () => {
    const T2 = copia(T); T2.diagnostico.itemsMaximos = 10;
    [bien(5), mal(1), it => (NIV[it.t] === 'u3' ? mal(2)(it) : bien(5)(it))].forEach((pf, i) => {
      const s = simular(D, T2, pf); invariantes(t, D, s, T2, 'items' + i);
      t.suave(s.dg.items.length <= 10 && s.dg.items.length === 9, 'items' + i + ': ' + s.dg.items.length + ' ítems');
      t.suave(s.dg.fin === 'items', 'items' + i + ': terminó por ' + s.dg.fin);
    });
  });

  t('diag · pausable: estado JSON tras cada paso y reanudación idéntica', () => {
    const perfiles = { u3: it => (NIV[it.t] === 'u3' ? mal(2)(it) : bien(5)(it)), cero: mal(1), mix: aleatorio(7) };
    Object.entries(perfiles).forEach(([n, pf]) => {
      const a = simular(D, T, pf);
      const pf2 = n === 'mix' ? aleatorio(7) : pf;
      const b = simular(D, T, pf2, { pausa: true });
      invariantes(t, D, b, T, 'pausa-' + n);
      t.suave(JSON.stringify(a.rep) === JSON.stringify(b.rep), 'pausa-' + n + ': la ubicación cambió al pausar y reanudar');
      t.suave(JSON.stringify(a.dg.items.map(x => x.key)) === JSON.stringify(b.dg.items.map(x => x.key)), 'pausa-' + n + ': otra secuencia de ítems');
    });
    // registrar no acepta una respuesta de otro pedido ni sin pedido pendiente.
    const c = hacerCtx(D, T), dg = D.nuevo(T, c), r = D.siguiente(dg, c);
    t.ok(D.siguiente(dg, c) === r, 'siguiente no devolvió el mismo pedido pendiente');
    t.ok(!D.registrar(dg, { n: r.n + 1 }, { ok: true, conf: 5 }), 'aceptó una respuesta de otro pedido');
    D.asignar(dg, { q: 'qu01-5', seed: 3, key: 'qu01-5#3', kind: 'problema', d: 2 });
    t.ok(D.usada(dg, 'qu01-5#3'), 'usada() no ve el key pendiente');
    t.ok(D.registrar(dg, r, { ok: true, ansOk: true, conf: 5, ms: 1000 }), 'no registró');
    t.ok(!D.registrar(dg, r, { ok: true, conf: 5 }), 'registró dos veces la misma respuesta');
    t.ok(D.usada(dg, 'qu01-5#3') && dg.active === 1000, 'no guardó key o tiempo');
    t.ok(D.progreso(dg, c).texto === 'pregunta 2 (máximo 54)', 'progreso');
  });

  t('diag · sin preguntas para un subtema: se omite y queda derivado', () => {
    const s = simular(D, T, bien(5), { sin: ['qu12'] }); invariantes(t, D, s, T, 'omitir');
    t.suave(s.dg.omitidos.includes('qu12') && ['derivado', 'sinEvaluar'].includes(s.rep.place.qu12.how) && s.rep.place.qu12.p !== 'domina', 'omitir: qu12 ' + (s.rep.place.qu12 || {}).how);
    t.suave(s.dg.fin === 'completo', 'omitir: no terminó normalmente');
  });

  t('diag · tiempo activo: máximo 5 min por ítem', () => {
    const s = simular(D, T, bien(5), { ms: () => 3600000 });
    t.suave(s.dg.items.every(x => x.ms === 300000), 'un ítem contó más de 5 min');
    t.suave(s.dg.items.length <= 12, 'pausa larga: ' + s.dg.items.length + ' ítems');
  });

  t('diag · ganancia normalizada y horas', () => {
    t.cerca(D.ganancia(40, 70), 0.5, 1e-12, 'g(40,70)');
    t.cerca(D.ganancia(0, 30), 0.3, 1e-12, 'g(0,30)');
    t.cerca(D.ganancia(50, 40), -0.2, 1e-12, 'g negativa');
    t.ok(D.ganancia(100, 100) === null && D.ganancia(null, 80) === null, 'g sin pre o con pre 100');
    const c = hacerCtx(D, T);
    t.igual(D.horas({ qu11: { p: 'teoria' } }, c), 2, 'qu11 en teoría: 60 min × 2');
    t.igual(D.horas({ qu02: { p: 'teoria' }, qu11: { p: 'domina' } }, c), 1.5, '40 × 1,5 + 15 = 75 min');
    t.igual(D.horas({}, c), 0.5, 'mínimo 0,5 h');
  });

  t('diag · 300 estudiantes aleatorios: invariantes', () => {
    for (let k = 1; k <= 300; k++) {
      const s = simular(D, T, aleatorio(k), { ms: (it, i) => 20000 + ((k * 7919 + i * 104729) % 280000) });
      invariantes(t, D, s, T, 'azar' + k);
    }
  });

  t('diag · temario real (temario-qui.js): invariantes, cero y experto', () => {
    const TR = ctx && ctx.T;
    if (!TR || !TR.diagnostico) t.pendiente('falta temario-qui.js');
    const cero = simular(D, TR, mal(1)); invariantes(t, D, cero, TR, 'real-cero');
    ['qu01', 'qu02', 'qu03'].filter(id => cero.ctx.temas[id]).forEach(id => t.suave(cero.rep.place[id].p === 'teoria', 'real-cero: ' + id));
    t.suave(cero.dg.n0, 'real-cero: sin Nivel 0 completo');
    const exp = simular(D, TR, bien(5)); invariantes(t, D, exp, TR, 'real-experto');
    t.suave(!Object.values(exp.rep.place).some(v => v.p === 'teoria'), 'real-experto: algo en teoría');
    t.suave(exp.dg.items.length <= TR.diagnostico.itemsMaximos, 'real-experto: pasó el tope');
    for (let k = 1; k <= 50; k++) invariantes(t, D, simular(D, TR, aleatorio(1000 + k)), TR, 'real-azar' + k);
  });
};

// Ejecución directa: node pruebas/qui-t-diag.js
if (require.main === module) {
  const pruebas = [];
  let fallos = [];
  const t = (n, fn) => pruebas.push({ n, fn });
  t.ok = (c, m) => { if (!c) throw new Error(m || 'condición falsa'); };
  t.igual = (a, b, m) => { if (a !== b) throw new Error((m ? m + ': ' : '') + 'esperado ' + JSON.stringify(b) + ' y salió ' + JSON.stringify(a)); };
  t.cerca = (a, b, tol, m) => { if (!(Math.abs(a - b) <= (tol == null ? 1e-9 : tol) * Math.max(1, Math.abs(b)))) throw new Error((m ? m + ': ' : '') + 'esperado ' + b + ' y salió ' + a); };
  t.suave = (c, m) => { if (!c) fallos.push(m); return !!c; };
  t.pendiente = m => { const e = new Error(m); e.pendiente = true; throw e; };
  t.info = m => console.log('             ' + m);
  let T0 = null;
  try { const W = { console }; W.window = W; vm.createContext(W); new vm.Script(fs.readFileSync(ruta(path.join(__dirname, '..'), 'temario-qui.js'), 'utf8')).runInContext(W); T0 = W.RUMBO_TEMARIO_QUI; } catch (e) { /* sin temario real */ }
  module.exports({ T: T0 }, t);
  let malos = 0;
  pruebas.forEach(p => {
    fallos = [];
    let est = 'ok';
    try { p.fn(); } catch (e) { if (e.pendiente) est = 'PENDIENTE ' + e.message; else fallos.push(e.message); }
    if (fallos.length) { est = 'FALLO'; malos++; }
    console.log((est + '          ').slice(0, 10) + ' ' + p.n);
    fallos.slice(0, 8).forEach(m => console.log('             · ' + m));
  });
  process.exitCode = malos ? 1 : 0;
}
