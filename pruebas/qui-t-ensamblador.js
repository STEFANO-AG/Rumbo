/* Pruebas del ensamblador data-qui.js (T12, diseño §8.4) con un RQUI_C de juguete.
 * El RQUI_C de juguete se inyecta con el gancho alCargar justo antes de data-qui.js, así no depende de que existan
 * los archivos data-qui-*.js reales. Se usa el motor y el kit reales (qui-motor.js, data-qui-comun.js). */
'use strict';
const fs = require('fs');
const path = require('path');
const { ruta } = require('./rutas.js');
const { cargar } = require('./qui-cargar.js');

module.exports = (ctx, t) => {
  const juguete = () => {
    const C = {};
    const gen = (key, extra) => R => Object.assign({ q: 'Pregunta de juguete $\\ce{H2O}$ ' + R.int(1, 9), o: [{ t: '$1$' }, { t: '$2$' }, { t: '$3$' }, { t: '$4$' }, { t: '$5$' }], key: key + R.int(1, 9) }, extra || {});
    C.qu13 = {
      objetivo: ['Objetivo'], teoria: '<div>teoría</div>', ej: [[0, 5], [3, 7]], errores: ['Error'],
      preguntas: [
        { d: 1, kind: 'problema', tipo: 'A', gen: gen('a', { masas: ['H', 'O'], conv: 'Convención X.', sol: { qsol: true, idea: 'Idea de A.', pasos: [['x = 1 & = 2'], ['y = 3']], res: '1' } }) },
        { d: 2, kind: 'concepto', tipo: 'B (apagada)', act: 'hibridacion', gen: gen('b') },
        { d: 2, tipo: 'C', gen: gen('c', { ans: { t: 'num', v: 1 } }) },
        { d: 3, tipo: 'D', gen: gen('d', { h: ['uno', 'dos', 'tres'] }) },
        { d: 3, tipo: 'E (analisis)', act: 'analisisCombustion', gen: gen('e') }
      ]
    };
    C.qx01 = { objetivo: ['Gases'], teoria: '<div>g</div>', ej: [], errores: [], preguntas: [{ d: 1, tipo: 'G', gen: gen('g') }] };
    C.qu99 = { preguntas: [] };                                         // id que no existe en el temario
    C.qu44 = { objetivo: ['x'], teoria: '', ej: [], errores: [], preguntas: [] };   // existe pero sin plantillas
    return C;
  };
  // Se inyecta el RQUI_C de juguete (reemplazando al real, si ya existen data-qui-*.js) tras el último archivo
  // que exista antes de data-qui.js.
  const antesDelEnsamblador = (f, c) => {
    const sig = c.orden.slice(c.orden.indexOf(f) + 1).filter(x => fs.existsSync(ruta(c.raiz, x)));
    return sig[0] === 'data-qui.js';
  };
  const con = modT => cargar({ alCargar: (f, W, c) => {
    if (f === 'temario-qui.js' && modT) modT(W.RUMBO_TEMARIO_QUI);
    if (antesDelEnsamblador(f, c)) W.RQUI_C = juguete();
  } });
  // Con vm, `delete sandbox.x` desde fuera no quita la global del contexto: hay que borrarla desde dentro.
  const borrar = (W, n) => new (require('vm').Script)('delete globalThis.' + n).runInContext(W);
  const nec = c => { if (!c.qui) t.pendiente('el ensamblador no registró la materia (faltan archivos)'); };
  const buscar = (T0, id) => T0.niveles.reduce((r, n) => r || n.temas.find(x => x.id === id), null);

  t('ensamblador: registra la materia con el formato que esperan app.js y curso.js', () => {
    const c = con(); nec(c);
    const q = c.qui;
    t.igual(q.id, 'qui'); t.igual(q.fisMode, true); t.igual(q.color, 'qui'); t.igual(q.weight, 0.2);
    t.ok(q.temario === c.T, 'temario debe ser RUMBO_TEMARIO_QUI');
    t.ok(q.MIS && Object.keys(q.MIS).length >= 50, 'MIS vacío');
    t.ok(q.MICRO && Object.keys(q.MICRO).length >= 20, 'MICRO vacío');
    t.ok(q.ERR && typeof q.ERR === 'object', 'ERR');
    t.ok(typeof q.qhExtra === 'function' && q.qhExtra({}) === '', 'qhExtra sin RQUI_CURSO debe devolver cadena vacía');
    q.niveles.forEach(n => { t.ok(n.id && n.name && Array.isArray(n.topics) && n.topics.length, 'nivel mal formado ' + n.id); t.igual(typeof !!n.base, 'boolean'); });
    q.topics.forEach(x => {
      ['id', 'codigo', 'title', 'minutes', 'prereq', 'base', 'nivel', 'tags', 'objetivo', 'teoria', 'ej', 'errores', 'preguntas', 'pending'].forEach(k => t.suave(x[k] !== undefined, x.id + ' sin ' + k));
      t.suave(x.nivel && q.niveles.some(n => n.id === x.nivel && n.topics.includes(x.id)), x.id + ' no está en su nivel');
    });
    t.ok(!q.topics.some(x => /^q[1-6]$/.test(x.id)), 'quedan temas viejos q1-q6');
    t.igual(c.TOPIC.qu01.base, true); t.ok(c.TOPIC.qu01.tags.includes('Nivel 0'), 'qu01 sin etiqueta Nivel 0');
    t.ok(!c.TOPIC.qu11.base && c.TOPIC.qu11.tags.join() === 'EPN', 'tags de un tema normal');
  });

  t('ensamblador: temas sin contenido quedan pending; con contenido no', () => {
    const c = con(); nec(c);
    t.igual(c.TOPIC.qu01.pending, true, 'qu01 sin contenido');
    t.igual(c.TOPIC.qu01.preguntas.length, 0);
    t.igual(c.TOPIC.qu13.pending, false);
    t.igual(c.TOPIC.qu44.pending, true, 'qu44 con contenido pero sin plantillas');
    t.ok(c.qui.topics.length === 20, 'temas activos esperados 20 y hay ' + c.qui.topics.length);
    t.ok(c.W.RQUI_ENS.avisos.some(a => a.includes('qu99')), 'debe avisar del contenido qu99 sin tema');
    t.ok(c.W.RQUI_ENS.avisos.some(a => a.includes('qx01')), 'debe avisar del contenido de un tema desactivado');
  });

  t('ensamblador: sin ningún RQUI_C (ni un data-qui-*.js) todo queda en preparación y no falla', () => {
    const c = cargar({ alCargar: (f, W, k) => { if (antesDelEnsamblador(f, k)) borrar(W, 'RQUI_C'); } }); nec(c);
    t.ok(c.qui.topics.every(x => x.pending && x.preguntas.length === 0), 'todos deben ser pending');
    t.igual(c.errores.length, 0, 'errores de carga');
  });

  t('ensamblador: ids de pregunta estables (posición original) y act filtra plantillas', () => {
    const c = con(); nec(c);
    // act: hibridacion=false y analisisCombustion=true en el temario por defecto.
    t.igual(c.T.activar.hibridacion, false); t.igual(c.T.activar.analisisCombustion, true);
    const ids = c.TOPIC.qu13.qids;
    t.igual(ids.join(), 'qu13-1,qu13-3,qu13-4,qu13-5', 'ids');
    t.ok(!c.Q['qu13-2'], 'la plantilla apagada no debe existir');
    // ej [3,7] apunta a la plantilla de índice 3 (qu13-4): sigue existiendo.
    t.ok(c.Q['qu13-1'] && c.Q['qu13-4'], 'ej referencian plantillas inexistentes');
    // Encender hibridacion y apagar analisisCombustion.
    const c2 = con(T0 => { T0.activar.hibridacion = true; T0.activar.analisisCombustion = false; });
    t.igual(c2.TOPIC.qu13.qids.join(), 'qu13-1,qu13-2,qu13-3,qu13-4', 'ids con otras banderas');
    t.ok(c2.TOPIC.qu13.qids.includes('qu13-4') && c2.Q['qu13-4'].tipo === 'D', 'qu13-4 debe seguir siendo la misma plantilla');
    // Todo encendido.
    const c3 = con(T0 => Object.keys(T0.activar).forEach(k => { T0.activar[k] = true; }));
    t.igual(c3.TOPIC.qu13.preguntas.length, 5);
  });

  t('ensamblador: gen completa conv (masas + convención), pistas y kind', () => {
    const c = con(); nec(c);
    const a = c.inst('qu13-1', 11);
    t.ok(/^Masas atómicas: .*\\mathrm\{H\} = 1.*\\mathrm\{O\} = 16.*Convención X\.$/.test(a.qk), 'qk: ' + a.qk);
    t.igual(a.hints.length, 3); t.ok(a.hints[0].startsWith('Idea: Idea de A.'), a.hints[0]);
    t.ok(/^Planteamiento: \$x = 1 *= 2\$$/.test(a.hints[1]), a.hints[1]);
    t.ok(/^Paso clave: \$y = 3\$$/.test(a.hints[2]), a.hints[2]);
    t.igual(a.kind, 'problema');
    const k = c.inst('qu13-3', 4);
    t.igual(k.kind, 'problema', 'kind por defecto con ans');
    t.igual(k.hints.length, 3);
    t.ok(k.hints[0].startsWith('Idea:') && k.hints[1].startsWith('Planteamiento:') && k.hints[2].startsWith('Paso clave:'), 'pistas derivadas por defecto');
    const d = c.inst('qu13-4', 4);
    t.igual(d.hints.join('|'), 'uno|dos|tres', 'respeta h propio de 3 pistas');
    t.igual(d.o.length, 4, 'nopt = examen.opciones');
    t.igual(d.qk, '', 'sin masas ni conv, qk vacío');
    // Todas las pistas se renderizan con KaTeX estricto.
    ['qu13-1', 'qu13-3'].forEach(id => { const x = c.inst(id, 3); x.hints.forEach(h => String(h).split('$').forEach((s, i) => { if (i % 2) c.katex(s); })); });
  });

  t('ensamblador: desactivar y activar temas con el cargador (alCargar)', () => {
    const c = con(T0 => { buscar(T0, 'qu44').activo = false; T0.niveles.find(n => n.id === 'n2').temas.forEach(x => { x.activo = false; }); }); nec(c);
    t.ok(!c.TOPIC.qu44 && !Object.keys(c.Q).some(k => k.startsWith('qu44-')), 'qu44 desactivado sigue');
    t.ok(!c.qui.niveles.some(n => n.id === 'n2'), 'nivel n2 vacío debe omitirse');
    c.qui.topics.forEach(x => t.suave(!x.prereq.includes('qu44') && !x.prereq.includes('qu50'), x.id + ' conserva un prerrequisito inactivo'));
    t.ok(!c.qui.niveles.some(n => n.id === 'ext'), 'ext sin temas activos no debe mostrarse');
    const e = con(T0 => { buscar(T0, 'qx01').activo = true; }); nec(e);
    t.ok(e.TOPIC.qx01 && e.TOPIC.qx01.pending === false && e.TOPIC.qx01.qids.join() === 'qx01-1', 'qx01 activado con contenido');
    t.ok(e.qui.niveles.some(n => n.id === 'ext'), 'ext debe aparecer');
    const e2 = con(T0 => { buscar(T0, 'qx02').activo = true; }); nec(e2);
    t.igual(e2.TOPIC.qx02.pending, true, 'qx02 activado sin contenido: pending');
    t.ok(!e2.TOPIC.qx01, 'qx01 sigue desactivado');
  });

  t('ensamblador: sin motor o sin kit no registra la materia y no lanza', () => {
    const a = cargar({ alCargar: (f, W, c) => { if (antesDelEnsamblador(f, c)) { borrar(W, 'RQUI_K'); } } });
    t.ok(!a.W.RUMBO_SUBJECTS.some(s => s.id === 'qui'), 'sin RQUI_K no debe registrarse');
    t.ok(a.logs.some(l => l.nivel === 'warn' && l.texto.includes('data-qui.js')), 'debe avisar por consola');
    t.igual(a.errores.filter(e => e.archivo === 'data-qui.js').length, 0, 'no debe lanzar');
    const b = cargar({ alCargar: (f, W) => { if (f === 'qui-motor.js') borrar(W, 'RQUI'); } });
    t.ok(!b.W.RUMBO_SUBJECTS.some(s => s.id === 'qui'), 'sin RQUI no debe registrarse');
  });

  t('ensamblador: no toca los bancos de otras materias (solo agrega la suya)', () => {
    const c = con(); nec(c);
    t.igual(c.W.RUMBO_SUBJECTS.filter(s => s.id === 'qui').length, 1, 'una sola materia qui');
  });
};
