/* Pruebas del temario y de la estructura de la materia (diseño §2, §8, §11). */
'use strict';
const { cargar } = require('./qui-cargar.js');

module.exports = (ctx, t) => {
  const T = () => ctx.T;
  const necesitaT = () => { if (!ctx.T) t.pendiente('falta temario-qui.js'); };
  const temas = (T0 = ctx.T) => [].concat(...T0.niveles.map(n => n.temas.map(x => Object.assign({ nivel: n.id }, x))));
  const necesitaMateria = () => { necesitaT(); if (!ctx.qui) t.pendiente('el ensamblador data-qui.js nuevo aún no existe (T12)'); };

  t('temario: campos generales y examen coherentes', () => {
    necesitaT();
    const T0 = T();
    for (const k of ['version', 'fuente', 'examen', 'umbrales', 'tolerancia', 'convenciones', 'activar', 'diagnostico', 'compartido', 'fueraDeAlcance', 'niveles'])
      t.suave(T0[k] != null, 'falta la clave "' + k + '"');
    const ex = T0.examen || {};
    const dist = Object.values(ex.distribucion || {}).reduce((a, b) => a + b, 0);
    const dif = Object.values(ex.dificultad || {}).reduce((a, b) => a + b, 0);
    t.suave(dist === ex.preguntas, 'examen.distribucion suma ' + dist + ' y examen.preguntas = ' + ex.preguntas);
    t.suave(dif === ex.preguntas, 'examen.dificultad suma ' + dif + ' y examen.preguntas = ' + ex.preguntas);
    t.suave(ex.opciones >= 4, 'examen.opciones debe ser >= 4');
    const ids = new Set(T0.niveles.map(n => n.id));
    Object.keys(ex.distribucion || {}).forEach(u => t.suave(ids.has(u), 'examen.distribucion usa el nivel inexistente ' + u));
    t.suave(Array.isArray(T0.repasoDias) && T0.repasoDias.length > 0, 'repasoDias vacío');
    t.suave(T0.umbrales && T0.umbrales.pruebaSubtema > 0 && T0.umbrales.dominio > 0, 'umbrales incompletos');
  });

  t('temario: ids de niveles y de temas únicos', () => {
    necesitaT();
    const vistos = new Map();
    T().niveles.forEach(n => { t.suave(!vistos.has('n:' + n.id), 'nivel repetido: ' + n.id); vistos.set('n:' + n.id, 1); });
    temas().forEach(x => {
      t.suave(!vistos.has('t:' + x.id), 'tema repetido: ' + x.id); vistos.set('t:' + x.id, 1);
      t.suave(/^q[ux]\d\d$/.test(x.id), 'id de tema con formato inesperado: ' + x.id);
      t.suave(x.titulo && x.codigo, 'el tema ' + x.id + ' necesita codigo y titulo');
      t.suave(Array.isArray(x.prereq), 'el tema ' + x.id + ' necesita prereq (arreglo)');
    });
  });

  t('temario: prerrequisitos existen y no hay ciclos', () => {
    necesitaT();
    const mapa = new Map(temas().map(x => [x.id, x]));
    mapa.forEach(x => x.prereq.forEach(p => t.suave(mapa.has(p), x.id + ' tiene un prerrequisito que no existe: ' + p)));
    const estado = new Map();
    const visitar = (id, ruta) => {
      if (estado.get(id) === 2) return;
      if (estado.get(id) === 1) { t.suave(false, 'ciclo de prerrequisitos: ' + ruta.concat(id).join(' → ')); return; }
      estado.set(id, 1);
      ((mapa.get(id) || {}).prereq || []).forEach(p => mapa.has(p) && visitar(p, ruta.concat(id)));
      estado.set(id, 2);
    };
    mapa.forEach((_, id) => visitar(id, []));
    // Un tema activo no debe depender (por encadenamiento) de uno desactivado sin que el ensamblador lo ignore: se prueba en "inactivos".
  });

  t('temario: diagnóstico y equivalencias apuntan a temas que existen', () => {
    necesitaT();
    const T0 = T(), mapa = new Map(temas().map(x => [x.id, x]));
    const d = T0.diagnostico || {};
    const usados = [];
    (d.partes || []).forEach(p => { (p.temas || []).forEach(x => usados.push(['parte ' + p.id, x])); (p.prueba || []).forEach(x => { usados.push(['prueba ' + p.id, x]); t.suave((p.temas || []).includes(x), 'la prueba ancla ' + x + ' no está en los temas de la parte ' + p.id); }); });
    (d.bases || []).forEach(x => usados.push(['bases', x]));
    usados.forEach(([donde, id]) => {
      t.suave(mapa.has(id), 'diagnóstico (' + donde + '): el tema ' + id + ' no existe');
      if (mapa.has(id)) t.suave(mapa.get(id).activo !== false, 'diagnóstico (' + donde + '): el tema ' + id + ' está desactivado');
    });
    (T0.compartido || []).forEach(r => {
      [].concat(r.si || [], [r.entonces]).forEach(ref => {
        const m = /^([a-z]+):([a-z0-9]+)$/.exec(ref || '');
        if (!t.suave(m, 'equivalencia con formato inválido: ' + ref)) return;
        if (m[1] === 'qui') t.suave(mapa.has(m[2]), 'equivalencia: el tema de Química ' + m[2] + ' no existe');
      });
    });
  });

  t('temario: temas desactivados no aparecen en la materia', () => {
    necesitaMateria();
    const inactivos = temas().filter(x => x.activo === false).map(x => x.id);
    const activos = temas().filter(x => x.activo !== false).map(x => x.id);
    t.suave(inactivos.length > 0, 'se esperaba al menos un tema desactivado (nivel "ext")');
    const topicsIds = ctx.qui.topics.map(x => x.id);
    inactivos.forEach(id => {
      t.suave(!topicsIds.includes(id), 'el tema desactivado ' + id + ' aparece en la materia');
      t.suave(!ctx.TOPIC[id], 'el tema desactivado ' + id + ' está en TOPIC');
      t.suave(!Object.keys(ctx.Q).some(q => q.startsWith(id + '-')), 'hay preguntas del tema desactivado ' + id);
      ctx.qui.topics.forEach(x => t.suave(!(x.prereq || []).includes(id), x.id + ' conserva el prerrequisito desactivado ' + id));
      (ctx.qui.niveles || []).forEach(n => t.suave(!(n.topics || []).includes(id), 'el nivel ' + n.id + ' lista el tema desactivado ' + id));
    });
    activos.forEach(id => t.suave(topicsIds.includes(id), 'el tema activo ' + id + ' no está en la materia'));
    (ctx.qui.niveles || []).forEach(n => t.suave((n.topics || []).length > 0, 'el nivel ' + n.id + ' está vacío y debería omitirse'));
    // Un nivel con todos sus temas desactivados no se muestra.
    T().niveles.filter(n => n.temas.every(x => x.activo === false)).forEach(n =>
      t.suave(!(ctx.qui.niveles || []).some(x => x.id === n.id), 'el nivel sin temas activos ' + n.id + ' se muestra'));
  });

  t('temario: desactivar y activar temas cambia la materia (se recarga con el temario modificado)', () => {
    necesitaMateria();
    const con = mod => cargar({ alCargar: (f, W) => { if (f === 'temario-qui.js') mod(W.RUMBO_TEMARIO_QUI); } });
    const buscar = (T0, id) => T0.niveles.reduce((r, n) => r || n.temas.find(x => x.id === id), null);
    // 1) Desactivar qu44: desaparece, y qu50 deja de tenerlo como prerrequisito.
    const A = con(T0 => { buscar(T0, 'qu44').activo = false; });
    t.suave(!A.TOPIC.qu44, 'qu44 desactivado sigue en TOPIC');
    t.suave(!Object.keys(A.Q).some(q => q.startsWith('qu44-')), 'qu44 desactivado conserva preguntas');
    t.suave(!A.TOPIC.qu50 || !A.TOPIC.qu50.prereq.includes('qu44'), 'qu50 conserva el prerrequisito desactivado qu44');
    t.suave(!(A.qui.niveles || []).some(n => (n.topics || []).includes('qu44')), 'un nivel lista qu44 desactivado');
    // 2) Desactivar todo n2: el nivel desaparece.
    const B = con(T0 => { T0.niveles.find(n => n.id === 'n2').temas.forEach(x => { x.activo = false; }); });
    t.suave(!(B.qui.niveles || []).some(n => n.id === 'n2'), 'el nivel n2 sin temas activos se sigue mostrando');
    // 3) Activar gases (qx01): aparece (con contenido o como "en preparación").
    const C = con(T0 => { buscar(T0, 'qx01').activo = true; });
    t.suave(!!C.TOPIC.qx01, 'qx01 activado no aparece');
    t.suave((C.qui.niveles || []).some(n => n.id === 'ext'), 'el nivel "ext" no aparece al activar uno de sus temas');
    if (C.TOPIC.qx01 && !(C.W.RQUI_C && C.W.RQUI_C.qx01)) t.suave(C.TOPIC.qx01.pending === true, 'qx01 sin contenido debe quedar con pending = true');
  });

  // ---- contenido de los subtemas ----
  const tieneNiv = h => ['macro', 'submicro', 'simbolico'].filter(n => !String(h).includes('data-nivel="' + n + '"'));
  t('temario: cada subtema tiene objetivo, teoría en 3 niveles, ejemplos y errores', () => {
    necesitaMateria();
    const pend = [];
    let revisados = 0;
    ctx.qui.topics.forEach(x => {
      if (x.pending || !(x.preguntas || []).length) { pend.push(x.id); return; }
      revisados++;
      t.suave(Array.isArray(x.objetivo) && x.objetivo.length > 0 && x.objetivo.every(s => String(s).trim()), x.id + ': falta objetivo');
      const falta = tieneNiv(x.teoria);
      t.suave(!falta.length, x.id + ': la teoría no tiene los 3 niveles (faltan data-nivel: ' + falta.join(', ') + ')');
      t.suave(Array.isArray(x.ej) && x.ej.length >= 2 && x.ej.length <= 3, x.id + ': debe tener 2 o 3 ejemplos y tiene ' + (x.ej || []).length);
      t.suave(Array.isArray(x.errores) && x.errores.length > 0, x.id + ': faltan errores frecuentes');
      t.suave(typeof x.minutes === 'number' && x.minutes > 0, x.id + ': faltan minutos');
    });
    if (pend.length) t.info('sin contenido todavía: ' + pend.join(', '));
    if (!revisados) t.pendiente('ningún subtema tiene contenido todavía');
  });

  t('temario: cada subtema tiene >= 8 plantillas con la mezcla de dificultad y tipos', () => {
    necesitaMateria();
    let revisados = 0;
    ctx.qui.topics.forEach(x => {
      if (x.pending || !(x.preguntas || []).length) return;
      revisados++;
      const qs = x.qids.map(id => ctx.Q[id]);
      t.suave(qs.length >= 8, x.id + ': tiene ' + qs.length + ' plantillas y se piden >= 8');
      const porD = { 1: 0, 2: 0, 3: 0 }, porK = {};
      qs.forEach(q => { porD[q.d] = (porD[q.d] || 0) + 1; const k = q.kind || 'problema'; porK[k] = (porK[k] || 0) + 1; });
      if (x.id === 'qu50') {   // integración: siempre "pasos", dificultad 2-3
        t.suave(qs.every(q => q.kind === 'pasos'), 'qu50: todas las plantillas deben ser de tipo "pasos"');
        t.suave(qs.every(q => q.d >= 2), 'qu50: todas las plantillas deben ser de dificultad 2-3');
        return;
      }
      [1, 2, 3].forEach(d => t.suave(porD[d] >= 2, x.id + ': dificultad ' + d + ' tiene ' + porD[d] + ' plantillas (mínimo 2)'));
      [['concepto', 2], ['grafica', 2], ['pasos', 2]].forEach(([k, n]) => t.suave((porK[k] || 0) >= n, x.id + ': tipo "' + k + '" tiene ' + (porK[k] || 0) + ' plantillas (mínimo ' + n + ')'));
      qs.forEach(q => t.suave(q.tipo, x.id + ': plantilla ' + q.id + ' sin "tipo" (rótulo)'));
    });
    if (!revisados) t.pendiente('ningún subtema tiene plantillas todavía');
  });

  t('temario: activar.* enciende y apaga plantillas (act)', () => {
    necesitaMateria();
    if (!ctx.W.RQUI_C) t.pendiente('RQUI_C aún no existe (data-qui-*.js)');
    const banderas = Object.keys(ctx.T.activar);
    const verificar = (c, etiqueta) => {
      const Tc = c.T, C = c.W.RQUI_C || {};
      Object.keys(C).forEach(id => {
        const raw = C[id].preguntas || [];
        raw.forEach((p, i) => { if (p.act) t.suave(banderas.includes(p.act), etiqueta + ' ' + id + '[' + i + ']: act "' + p.act + '" no es una bandera de activar'); });
        const top = c.TOPIC[id];
        if (!top) return;
        const esp = raw.filter(p => !p.act || Tc.activar[p.act]).length;
        t.suave(top.preguntas.length === esp, etiqueta + ' ' + id + ': con esas banderas debe haber ' + esp + ' plantillas y hay ' + top.preguntas.length);
      });
    };
    verificar(ctx, 'valores del temario');
    verificar(cargar({ alCargar: (f, W) => { if (f === 'temario-qui.js') Object.keys(W.RUMBO_TEMARIO_QUI.activar).forEach(k => { W.RUMBO_TEMARIO_QUI.activar[k] = true; }); } }), 'todo activado');
    verificar(cargar({ alCargar: (f, W) => { if (f === 'temario-qui.js') Object.keys(W.RUMBO_TEMARIO_QUI.activar).forEach(k => { W.RUMBO_TEMARIO_QUI.activar[k] = false; }); } }), 'todo apagado');
    const apagadas = [];
    Object.keys(ctx.W.RQUI_C).forEach(id => (ctx.W.RQUI_C[id].preguntas || []).forEach(p => { if (p.act && !ctx.T.activar[p.act]) apagadas.push(id + ':' + p.act); }));
    t.info('plantillas apagadas por activar.*: ' + (apagadas.length ? apagadas.length : 'ninguna todavía'));
  });
};
