/* Rumbo · Verbal y Lenguaje · ensamblador de la materia (reemplaza el banco anterior de 49 preguntas fijas).
 * Este archivo NO tiene contenido propio. Arma la materia 'len' a partir de:
 *   - temario-len.js (window.RUMBO_TEMARIO_LEN): temas, orden, prerrequisitos, etiquetas [EPN] [PAA] [AMBOS],
 *     temas apagados (activo: false) y formato de los exámenes;
 *   - window.RLEN_C.lnXX: el contenido de cada subtema (objetivo, teoría, ejemplos, errores, tarjetas y plantillas
 *     de ejercicios con datos que cambian), que registran los archivos data-len-*.js;
 *   - window.RLEN (len-motor.js) con el banco de textos (len-textos-*.js): cada pregunta de un texto se vuelve una
 *     plantilla del subtema que indica (sub), con su clave «texto:pregunta» para no repetirla;
 *   - window.RLEN_K (data-len-comun.js): tipos de error (MIS) y microlecciones (MICRO).
 * Opciones: 4 (estilo EPN) por defecto y 5 (A–E) en los formatos propios de la PAA. Cada plantilla tiene además una
 * versión oculta con el otro número de opciones (id + 'p' con 5, id + 'e' con 4) para los simulacros.
 * Un tema activo sin contenido queda «en preparación». Si falta algo imprescindible, la materia no se registra
 * y la consola lo dice (no rompe el resto de la app).
 */
(function () {
  'use strict';
  const W = window, T = W.RUMBO_TEMARIO_LEN, RL = W.RLEN, K = W.RLEN_K;
  const falta = [];
  if (!T) falta.push('temario-len.js');
  if (!RL) falta.push('len-motor.js');
  if (!K) falta.push('data-len-comun.js');
  if (falta.length) { console.warn('Rumbo: data-len.js necesita antes en index.html: ' + falta.join(', ') + '. La materia Lenguaje no se registra.'); return; }

  const avisos = [];
  const txDe = {};                       // plantilla → texto del banco (para elegir textos no leídos)
  const ENS = W.RLEN_ENS = { avisos, txDe, plantillas: {} };
  const aviso = m => { if (avisos.indexOf(m) < 0) { avisos.push(m); if (W.console && console.warn) console.warn('Rumbo · data-len.js: ' + m); } };
  const C = W.RLEN_C || {};
  const OE = (T.opcionesPorEstilo || {}).EPN || 4, OP = (T.opcionesPorEstilo || {}).PAA || 5, CLONES = 6;

  function wrap(p, id, nopt, extra) {
    const gen = p.gen;
    const w = Object.assign({}, p, {
      id, nopt, lhtml: true, d: p.d || 2, kind: p.kind || (p.nivel ? RL.KIND[p.nivel] : 'problema'), tipo: p.tipoTxt || '',
      gen: R => {
        let out;
        try { out = gen(R, { nopt }); } catch (e) { aviso(id + ': ' + e.message); return null; }
        if (!out) return null;
        if (out.key == null || out.key === '') aviso(id + ': la plantilla no devuelve key.');
        if (!out.h || out.h.length !== 3) aviso(id + ': la plantilla no devuelve 3 pistas.');
        return out;
      }
    }, extra || {});
    delete w.preguntas;
    ENS.plantillas[id] = w;
    return w;
  }
  // Las dos versiones de una plantilla: la que se practica y la oculta para el simulacro del otro examen.
  function pares(p, id, estilo) {
    const paa = estilo === 'PAA';
    const main = wrap(p, id, paa ? OP : OE);
    // Copias ocultas de los generadores de formato PAA (id + 'c1'…): un simulacro PAA pide hasta 12 preguntas de un mismo
    // formato y cada plantilla sale una sola vez por sección; las copias comparten la lista de datos vistos (of).
    const clones = [];
    if (paa && !String(id).includes('-t-')) for (let k = 1; k <= CLONES; k++) clones.push(wrap(p, id + 'c' + k, OP, { hidden: true, of: id, clon: true }));
    // Formatos que solo existen en la PAA (reconocer errores: siempre A–E con «No hay error») no tienen versión EPN.
    if (p.soloPAA) return [main].concat(clones);
    const hid = wrap(p, id + (paa ? 'e' : 'p'), paa ? OE : OP, { hidden: true, of: id });
    return [main, hid].concat(clones);
  }

  // ---------- Preguntas del banco de textos ----------
  // Dificultad del ítem: la de la pregunta pesa el doble que la del texto (legibilidad + longitud).
  const dItem = (p, tx) => Math.max(1, Math.min(3, Math.round((2 * (p.d || 2) + (tx.d || 2)) / 3)));
  const delBanco = {};                   // tema → [plantillas]
  RL.ORDEN.forEach(tid0 => {
    const tx = RL.TX[tid0];
    (tx.preguntas || []).forEach(p => {
      const subs = [].concat(p.sub || []);
      if (!subs.length) { aviso(`${tx.id} · pregunta ${p.n}: falta sub (subtema).`); return; }
      subs.forEach(sub => {
        const id = `${sub}-t-${tx.id}-${p.n}`;
        const estilo = tx.par || p.estilo === 'PAA' ? 'PAA' : 'EPN';
        const tpl = { d: dItem(p, tx), nivel: p.nivel, kind: RL.KIND[p.nivel] || 'problema', tipoTxt: '', gen: (R, o) => RL.deTexto(R, o.nopt, tx, p) };
        // Textos de ejemplo (len-textos-ejemplos.js): solo se ven resueltos en la clase; nunca en práctica ni pruebas.
        if (tx.ejemplo) { (delBanco[sub] = delBanco[sub] || []).push(wrap(tpl, id, estilo === 'PAA' ? OP : OE, { hidden: true, ejemplo: true })); return; }
        (delBanco[sub] = delBanco[sub] || []).push(...pares(tpl, id, estilo));
        txDe[id] = tx.id; txDe[id + (estilo === 'PAA' ? 'e' : 'p')] = tx.id;
      });
    });
  });

  // ---------- Temas y niveles ----------
  const TAGS = { EPN: ['EPN'], PAA: ['PAA'], AMBOS: ['EPN', 'PAA'] };
  const activos = new Set();
  T.niveles.forEach(nv => nv.temas.forEach(tm => { if (tm.activo !== false) activos.add(tm.id); }));
  // Clase: las lecciones de len-guia-*.js y, plegado, el resumen de siempre.
  const LEC = (id, teo) => (W.RMAT && W.RMAT.claseDe ? W.RMAT.claseDe(id, teo) : teo);
  const topics = [], niveles = [];
  T.niveles.forEach(nv => {
    const ids = [];
    nv.temas.forEach(tm => {
      if (tm.activo === false) return;
      const c = C[tm.id];
      const gens = [];
      if (c && Array.isArray(c.preguntas)) c.preguntas.forEach((p, i) => {
        if (!p || typeof p.gen !== 'function') return;
        if (p.act && !(T.activar || {})[p.act]) return;
        gens.push(...pares(p, tm.id + '-' + (i + 1), p.estilo || (tm.etiqueta === 'PAA' && !p.estiloEPN ? 'PAA' : 'EPN')));
      });
      const all = gens.concat(delBanco[tm.id] || []);
      const main = all.filter(x => !x.hidden);
      const tags = nv.base ? ['Nivel 0', 'EPN', 'PAA'] : (TAGS[tm.etiqueta] || ['EPN', 'PAA']).concat(tm.tambien && !(TAGS[tm.etiqueta] || []).includes(tm.tambien) ? [tm.tambien] : []);
      topics.push({
        id: tm.id, codigo: tm.codigo, title: tm.titulo, minutes: tm.minutos, prereq: (tm.prereq || []).filter(x => activos.has(x)),
        base: !!nv.base, nivel: nv.id, etiqueta: nv.base ? 'AMBOS' : tm.etiqueta, tambien: tm.tambien || null, notaEtiqueta: tm.nota || '', tags,
        escritura: tm.escritura || null,
        objetivo: c && c.objetivo ? c.objetivo : [], teoria: LEC(tm.id, c && c.teoria ? c.teoria : ''), idea: c && c.teoria ? c.teoria : '', leccion: (W.RUMBO_GUIA && W.RUMBO_GUIA.lecciones[tm.id]) || null, ejemplo: '', ej: c && c.ej ? c.ej : [], errores: c && c.errores ? c.errores : [],
        tarjetas: c && c.tarjetas ? c.tarjetas : [], micro: c && c.micro ? c.micro : null,
        preguntas: all, pending: !c || !main.length
      });
      ids.push(tm.id);
    });
    if (ids.length) niveles.push({ id: nv.id, name: nv.nombre, desc: nv.desc || '', topics: ids, base: !!nv.base });
  });
  Object.keys(C).forEach(id => { if (!activos.has(id)) aviso('RLEN_C.' + id + ' no corresponde a un tema activo de temario-len.js; se ignora.'); });
  Object.keys(delBanco).forEach(id => { if (!activos.has(id)) aviso('Hay preguntas del banco de textos para ' + id + ', que no es un tema activo; se ignoran.'); });

  W.RUMBO_SUBJECTS = W.RUMBO_SUBJECTS || [];
  W.RUMBO_SUBJECTS.push({
    id: 'len', name: 'Lenguaje', short: 'LEN', color: 'len', weight: 0.2, tags: ['EPN', 'USFQ'],
    desc: 'Comprensión lectora, pensamiento crítico, argumentación y redacción indirecta: Lenguaje de la EPN y la parte verbal de la PAA (USFQ).',
    why: 'Lenguaje vale 20 % en la EPN y la parte verbal es la mitad de la PAA',
    fisMode: true, niveles, topics, temario: T, MIS: K.MIS || {}, ERR: {}, MICRO: K.MICRO || {},
    // Texto plegable cuando la pregunta se ve sin pantalla dividida (revisión, ejemplos); en la pantalla dividida se oculta.
    lecturaBox: q => RL.plegable(q),
    passageWrap: (q, html, ctx) => RL.envolver(q, html, ctx)
  });
})();
