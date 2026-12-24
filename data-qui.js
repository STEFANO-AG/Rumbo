/* Rumbo · Química · ensamblador de la materia (diseño §8.4).
 * Este archivo NO tiene contenido propio. Arma la materia 'qui' a partir de:
 *   - temario-qui.js (window.RUMBO_TEMARIO_QUI): qué temas hay, su orden, prerrequisitos y banderas
 *     `activo` (por tema) y `activar.*` (por parte de un subtema);
 *   - window.RQUI_C.quXX: el contenido de cada subtema, que registran los archivos data-qui-*.js
 *     (objetivo, teoria, ej, errores, tarjetas, preguntas);
 *   - window.RQUI_K (data-qui-comun.js): catálogo de concepciones erróneas (MIS) y microlecciones (MICRO);
 *   - window.RQUI (qui-motor.js): masas atómicas para el renglón "Masas atómicas: …" de cada enunciado.
 * Un tema con activo:false no existe para la app. Un tema activo sin contenido queda con pending:true
 * («contenido en preparación»), igual que en Matemática. El contenido viejo (q1–q6) se retiró.
 * Requiere, antes en index.html: katex(+mhchem), fis-motor.js, temario-qui.js, qui-motor.js (con sus catálogos),
 * data-qui-comun.js y los data-qui-*.js que existan. Si falta lo imprescindible, la materia no se registra
 * y la consola lo dice (no rompe el resto de la app).
 */
(function () {
  'use strict';
  const W = window, T = W.RUMBO_TEMARIO_QUI, Q = W.RQUI, K = W.RQUI_K;
  const falta = [];
  if (!T) falta.push('temario-qui.js');
  if (!Q || !Q.masasTxt) falta.push('qui-motor.js (con qui-cat-*.js)');
  if (!K) falta.push('data-qui-comun.js');
  if (falta.length) { console.warn('Rumbo: data-qui.js necesita antes en index.html: ' + falta.join(', ') + '. La materia Química no se registra.'); return; }

  // Avisos de ensamblado (los lee quien quiera, p. ej. las pruebas; no rompen la app).
  const avisos = [];
  const ENS = W.RQUI_ENS = { avisos };
  const aviso = m => { if (avisos.indexOf(m) < 0) { avisos.push(m); if (W.console && console.warn) console.warn('Rumbo · data-qui.js: ' + m); } };

  const C = W.RQUI_C || {};
  const NOPT = (T.examen && T.examen.opciones) || 4;
  const ACT = T.activar || {};

  // ---------- Pistas progresivas derivadas de la solución (Idea química → Planteamiento → Paso clave) ----------
  // `pasos`: cada bloque es un arreglo de renglones TeX (se alinean con & y \\\\) o una cadena de texto con su $…$.
  const filas = so => {
    const out = [];
    ((so && so.pasos) || []).forEach(b => {
      if (typeof b === 'string') { out.push({ txt: b }); return; }
      [].concat(b).forEach(x => String(x).split('\\\\').forEach(r => { r = r.replace(/&/g, '').trim(); if (r) out.push({ tex: r }); }));
    });
    return out;
  };
  const fila = f => (f.txt != null ? f.txt : '$' + f.tex + '$');
  function pistas(so) {
    if (!so || typeof so !== 'object') so = {};
    const P = filas(so);
    const idea = so.idea ? 'Idea: ' + so.idea
      : so.estrategia ? 'Idea: ' + so.estrategia
      : so.piden ? 'Idea: identifica qué te piden. ' + so.piden
      : 'Idea: vuelve a la regla de la clase de este subtema.';
    let plan;
    if (P[0]) plan = 'Planteamiento: ' + fila(P[0]);
    else if (so.cadenas && so.cadenas.length) plan = 'Planteamiento: arma la cadena de factores de conversión desde la cantidad que te dan hasta la que te piden.';
    else if (so.icf) plan = 'Planteamiento: ordena los moles iniciales de cada reactivo en la tabla inicial / cambio / final.';
    else if (so.ecuacion) plan = 'Planteamiento: parte de la ecuación balanceada; sus coeficientes son proporciones de moles.';
    else if (so.datos && so.datos.length) plan = 'Planteamiento: escribe los datos con sus unidades antes de calcular.';
    else plan = 'Planteamiento: escribe con símbolos lo que dice el enunciado.';
    let clave;
    if (P[1]) clave = 'Paso clave: ' + fila(P[1]);
    else if (so.cadenas && so.cadenas.length) clave = 'Paso clave: cancela unidades; la que queda debe ser la que te piden.';
    else if (so.icf) clave = 'Paso clave: el reactivo limitante es el que se acaba primero; compara moles entre coeficiente.';
    else clave = 'Paso clave: comprueba tu resultado contra el enunciado y las unidades.';
    return [idea, plan, clave];
  }

  // ---------- Envoltura de una plantilla ----------
  // Completa h, kind y conv (masas + convención), valida key. `id` explícito = tema + posición ORIGINAL
  // (base 1) en RQUI_C: así apagar o encender plantillas con `act` no cambia los ids de las demás
  // (el progreso guardado y los `ej: [índice, semilla]` siguen apuntando a lo mismo).
  function wrap(p, id) {
    const gen = p.gen;
    return Object.assign({}, p, { id, nopt: NOPT, gen: R => {
      const out = gen(R); if (!out) return null;
      if (out.masas && out.masas.length) {
        let mt = '';
        try { mt = Q.masasTxt(out.masas); } catch (e) { aviso(id + ': ' + e.message); }
        out.conv = [mt, out.conv].filter(Boolean).join(' ');
      }
      if (!out.h || out.h.length !== 3) out.h = pistas(out.sol);
      if (!out.kind) out.kind = p.kind || (out.ans ? 'problema' : 'concepto');
      if (out.key == null || out.key === '') aviso(id + ': la plantilla no devuelve key (identificador de la instancia).');
      return out;
    } });
  }

  // ---------- Temas y niveles ----------
  // Un tema existe solo si activo !== false. Sus prerrequisitos a temas inactivos se ignoran.
  const activos = new Set();
  T.niveles.forEach(nv => nv.temas.forEach(tm => { if (tm.activo !== false) activos.add(tm.id); }));
  // Clase: las lecciones de qui-guia-*.js y, plegado, el resumen de la pizarra.
  const LEC = (id, teo) => (W.RMAT && W.RMAT.claseDe ? W.RMAT.claseDe(id, teo) : teo);
  const topics = [], niveles = [];
  T.niveles.forEach(nv => {
    const ids = [];
    nv.temas.forEach(tm => {
      if (tm.activo === false) return;
      const c = C[tm.id];
      const main = c && Array.isArray(c.preguntas)
        ? c.preguntas.map((p, i) => ({ p, i })).filter(x => x.p && typeof x.p.gen === 'function' && (!x.p.act || ACT[x.p.act])).map(x => wrap(x.p, tm.id + '-' + (x.i + 1)))
        : [];
      topics.push({
        id: tm.id, codigo: tm.codigo, title: tm.titulo, minutes: tm.minutos, prereq: (tm.prereq || []).filter(x => activos.has(x)),
        base: !!nv.base, nivel: nv.id, tags: nv.base ? ['Nivel 0', 'EPN'] : ['EPN'],
        objetivo: c && c.objetivo ? c.objetivo : [], teoria: LEC(tm.id, c && c.teoria ? c.teoria : ''), idea: c && c.teoria ? c.teoria : '', leccion: (W.RUMBO_GUIA && W.RUMBO_GUIA.lecciones[tm.id]) || null, ejemplo: '', ej: c && c.ej ? c.ej : [], errores: c && c.errores ? c.errores : [],
        tarjetas: c && c.tarjetas ? c.tarjetas : [],
        preguntas: main, pending: !c || !main.length
      });
      ids.push(tm.id);
    });
    if (ids.length) niveles.push({ id: nv.id, name: nv.nombre, desc: nv.desc || '', topics: ids, base: !!nv.base });
  });
  // Contenido que no corresponde a ningún tema activo (id mal escrito o tema desactivado): se avisa, no se usa.
  Object.keys(C).forEach(id => { if (!activos.has(id)) aviso('RQUI_C.' + id + ' no corresponde a un tema activo de temario-qui.js; se ignora.'); });

  W.RUMBO_SUBJECTS = W.RUMBO_SUBJECTS || [];
  W.RUMBO_SUBJECTS.push({
    id: 'qui', name: 'Química', short: 'QUÍ', color: 'qui', weight: 0.2, tags: ['EPN'],
    desc: 'Estructura de la materia y reacciones químicas, según la guía EPN 2027-A. Sin calculadora: cada problema da las masas atómicas.',
    why: 'Química vale 20 % en la EPN',
    fisMode: true, niveles, topics, temario: T, MIS: K.MIS || {}, ERR: {}, MICRO: K.MICRO || {},
    qhExtra: q => (W.RQUI_CURSO && W.RQUI_CURSO.tablaBtn ? W.RQUI_CURSO.tablaBtn(q) : '')
  });
})();
