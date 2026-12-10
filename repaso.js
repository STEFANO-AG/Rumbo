/* Rumbo · Reglas de los repasos espaciados (versión 2).
 * Por ahora solo las usa Matemática: se activan con el bloque "repaso" de temario-mat.js. Las demás materias siguen
 * con los repasos de siempre (1, 3, 7 y 14 días) hasta que su temario traiga ese bloque.
 *
 * Aquí solo hay funciones puras: reciben fechas y resultados y devuelven fechas. No tocan la pantalla ni el progreso
 * guardado, así se pueden probar en node (node pruebas/mat-repasos.js). curso.js las usa para armar las sesiones.
 *
 * En qué se basa cada regla (más detalle en CAMBIOS.md):
 *  - Espaciado que no termina: lo aprendido se olvida aunque hayas pasado el repaso de 14 días. El intervalo ideal
 *    crece con el tiempo que falta para el examen (Cepeda y otros, 2008) y la guía del IES (Pashler y otros, 2007)
 *    pide volver al contenido después de varias semanas e idealmente varios meses. Por eso: 1, 3, 7, 14, 30 y 60 días,
 *    y luego mantenimiento cada 60 días.
 *  - Repaso final antes del examen: si guardas la fecha, ningún repaso cae después de ella; los que caerían después se
 *    adelantan a la última semana (entre 7 y 3 días antes), repartidos para que no lleguen todos el mismo día.
 *  - Recuperación sucesiva (Rawson y Dunlosky): en cada sesión, lo que fallas lo vuelves a intentar con otro ejercicio
 *    después de ver la solución, hasta acertarlo una vez. Volver a aprender es más rápido que aprender la primera vez.
 *  - Certeza: acertar dudando es conocimiento frágil. No sube de paso la primera vez; si vuelve a salir bien, sube.
 *  - Intercalado (Rohrer y otros, 2015 y 2020): mezclar tipos de problema obliga a elegir el método, no solo a
 *    aplicarlo. En un ensayo con 787 estudiantes, la práctica mezclada sacó 61 % frente a 38 % un mes después.
 */
(function () {
  'use strict';
  const DAY = 86400000;
  const sod = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  // Sumar días de calendario (no 24 h): así un cambio de horario no corre el repaso de día.
  const addDays = (t, n) => { const d = new Date(sod(t)); d.setDate(d.getDate() + n); return d.getTime(); };
  const diasEntre = (a, b) => Math.round((sod(b) - sod(a)) / DAY);
  // Número fijo por subtema (para repartir los repasos finales entre varios días sin azar).
  const hash = s => { let h = 7; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
  const entero = (x, def, min, max) => (Number.isInteger(x) && x >= min && x <= max ? x : def);

  // "AAAA-MM-DD" → medianoche local de ese día (o null si no es una fecha válida).
  function parseFecha(s) {
    if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
    const [y, m, d] = s.split('-').map(Number), t = new Date(y, m - 1, d);
    return t.getFullYear() === y && t.getMonth() === m - 1 && t.getDate() === d ? t.getTime() : null;
  }

  // Configuración con valores por defecto: cualquier dato raro del temario cae en el valor de siempre.
  function config(T) {
    const R = (T && T.repaso) || {}, dias = Array.isArray(T && T.repasoDias) && T.repasoDias.length && T.repasoDias.every(x => Number.isInteger(x) && x > 0) ? T.repasoDias.slice() : [1, 3, 7, 14, 30, 60];
    const v = Array.isArray(R.repasoFinal) && R.repasoFinal.length === 2 ? R.repasoFinal.map(Number) : [3, 7];
    const ventana = Number.isInteger(v[0]) && Number.isInteger(v[1]) && v[0] >= 1 && v[1] >= v[0] ? v : [3, 7];
    const M = R.mezcla || {};
    return {
      dias,
      mant: entero(R.mantenimientoDias, dias[dias.length - 1], 1, 365),
      consol: entero(R.consolidadoEnPaso, Math.min(4, dias.length), 1, dias.length),
      ventana,
      porSesion: entero(R.subtemasPorSesion, 6, 1, 20),
      porSubtema: entero(R.preguntasPorSubtema, 2, 1, 4),
      minMezcla: entero(R.minSubtemasMezclados, 3, 1, 10),
      reaprender: R.reaprenderEnSesion !== false,
      mezcla: {
        preguntas: entero(M.preguntas, 12, 4, 40),
        minSubtemas: entero(M.minSubtemas, 4, 2, 40),
        cadaDias: entero(M.cadaDias, 14, 1, 90),
        avisarDiasAntes: entero(M.avisarDiasAntes, 28, 0, 365)
      }
    };
  }

  // Cuándo toca el próximo repaso de un subtema que está en el paso `box` (0 = primer repaso).
  // box ≥ número de pasos = mantenimiento. Con fecha de examen: nada cae después del examen ni en sus últimos días.
  function proximo(c, tid, box, hoy, examen) {
    const gap = box < c.dias.length ? c.dias[box] : c.mant;
    let due = addDays(hoy, gap);
    if (examen != null) {
      const [lo, hi] = c.ventana, ini = addDays(examen, -hi), fin = addDays(examen, -lo);
      // Solo si todavía no estás en la última semana: en ella los repasos ya hechos cuentan como repaso final.
      if (sod(hoy) < ini && due > fin) due = addDays(examen, -(lo + hash(tid) % (hi - lo + 1)));
    }
    return due;
  }

  // Resultado de un subtema en una sesión de repaso.
  //  orig: respuestas a las preguntas del subtema en la primera vuelta [{ ok, conf }].
  //  retry: la segunda oportunidad (true/false) o null si no hubo.
  // Devuelve la ficha nueva (no cambia la que recibe), el resultado y si hay que reabrir el subtema
  // (curso.js decide si de verdad se reabre: solo si estaba aprobado con un test).
  function calificar(c, r0, orig, retry, hi, tid, hoy, examen) {
    const r = Object.assign({ box: 0 }, r0), n = orig.length, ok = orig.filter(x => x.ok).length, top = c.dias.length;
    r.box = Math.max(0, Math.min(r.box | 0, top));
    r.last = hoy; r.n = (r.n || 0) + 1;
    let res, reabrir = false;
    if (n && ok === n && orig.every(x => x.conf >= hi)) res = 'solido';
    else if (n && ok === n) res = r.frag ? 'solido2' : 'fragil';
    else if (ok > 0) res = 'tropiezo';
    else res = 'olvido';
    if (res === 'solido' || res === 'solido2') { r.box = Math.min(r.box + 1, top); delete r.frag; r.due = proximo(c, tid, r.box, hoy, examen); }
    else if (res === 'fragil') { r.frag = 1; r.due = proximo(c, tid, r.box, hoy, examen); }
    else if (res === 'tropiezo') { delete r.frag; r.box = Math.max(0, r.box - 1); r.due = addDays(hoy, 2); }
    else { delete r.frag; r.box = 0; r.due = addDays(hoy, 1); reabrir = retry !== true; }
    return { r, res, reabrir };
  }

  // Subtema que entró solo para mezclar (no le tocaba): si sale bien no cambia nada (repasar antes de tiempo no
  // debe alargar el intervalo); si sale mal, baja un paso y vuelve en 2 días como mucho.
  function calificarExtra(c, r0, orig, hoy) {
    const r = Object.assign({ box: 0 }, r0), bien = orig.length > 0 && orig.every(x => x.ok);
    if (!bien) { r.box = Math.max(0, Math.min(r.box | 0, c.dias.length) - 1); delete r.frag; r.due = Math.min(r.due != null ? r.due : Infinity, addDays(hoy, 2)); }
    return { r, res: bien ? 'bien' : 'tropiezo' };
  }

  // Un fallo fuera del repaso (simulacro, repaso mezclado): baja un paso y vuelve pronto.
  function porFallo(c, r0, hoy, dias) {
    if (!r0) return { box: 0, due: addDays(hoy, dias || 1) };
    const r = Object.assign({}, r0);
    r.box = Math.max(0, Math.min(r.box | 0, c.dias.length) - 1); delete r.frag;
    r.due = Math.min(r.due != null ? r.due : Infinity, addDays(hoy, dias || 1));
    return r;
  }

  // Progreso guardado con la versión anterior: "repasos completos" (due = null) pasa a mantenimiento. Lo que ya
  // aprobó el repaso de 14 días entra al paso de 30 días; para no amontonarlos, se reparten en la semana.
  function migrar(c, rev, hoy) {
    let n = 0;
    Object.keys(rev || {}).forEach(t => {
      const r = rev[t];
      if (!r || typeof r !== 'object') return;
      if (r.due == null) { r.box = Math.min(Math.max(r.box | 0, 0), c.dias.length); if (r.box >= 4 && c.dias.length > 4) r.box = 4; r.due = addDays(hoy, hash(t) % 7); n++; }
    });
    return n;
  }

  // Al guardar la fecha del examen: los repasos que caerían después se adelantan al repaso final.
  function alinear(c, rev, hoy, examen) {
    if (examen == null) return 0;
    const [lo, hi] = c.ventana, ini = addDays(examen, -hi), fin = addDays(examen, -lo);
    if (sod(hoy) >= ini) return 0;
    let n = 0;
    Object.keys(rev || {}).forEach(t => { const r = rev[t]; if (r && r.due != null && r.due > fin) { r.due = addDays(examen, -(lo + hash(t) % (hi - lo + 1))); n++; } });
    return n;
  }

  // ¿Toca un repaso mezclado? Antes del examen: cada semana desde 4 semanas antes y cada 3 días en la última.
  // Sin fecha: cada 2 semanas (si ya hay suficientes subtemas aprobados).
  function mezclaAviso(c, o) {
    const { hechos, ultima, hoy, examen } = o, M = c.mezcla;
    if (hechos < M.minSubtemas) return null;
    const desde = ultima ? diasEntre(ultima, hoy) : Infinity;
    if (examen != null) {
      const faltan = diasEntre(hoy, examen);
      if (faltan >= 0 && faltan <= M.avisarDiasAntes) {
        const cada = faltan <= 7 ? 3 : 7;
        return desde >= cada ? { faltan, motivo: 'examen' } : null;
      }
    }
    if (hechos < M.minSubtemas + 2) return null;
    return desde >= M.cadaDias ? { faltan: examen != null ? diasEntre(hoy, examen) : null, motivo: 'periodico' } : null;
  }

  // Subtemas del repaso mezclado: dos tercios de los más débiles (paso más bajo y repasados hace más tiempo) y el
  // resto al azar entre los demás, para que todo vuelva alguna vez. rnd: función de 0 a 1 (Math.random en la app).
  function elegirMezcla(cands, n, rnd) {
    const r = rnd || Math.random;
    const ord = cands.slice().sort((a, b) => (a.box - b.box) || ((a.last || 0) - (b.last || 0)) || (a.tid < b.tid ? -1 : 1));
    const k = Math.min(ord.length, Math.ceil(n * 2 / 3)), out = ord.slice(0, k), rest = ord.slice(k);
    while (out.length < n && rest.length) out.push(rest.splice(Math.floor(r() * rest.length), 1)[0]);
    return out.map(x => x.tid);
  }

  // Orden intercalado: varias vueltas por los subtemas (A B C, C A B…), barajadas, sin el mismo subtema dos veces seguidas.
  function intercalar(grupos, rnd) {
    const r = rnd || Math.random, sh = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const out = [], max = Math.max(0, ...grupos.map(g => g.items.length));
    for (let k = 0; k < max; k++) {
      let vuelta = sh(grupos.filter(g => g.items[k]));
      if (out.length && vuelta.length > 1 && vuelta[0].tid === out[out.length - 1].tid) vuelta.push(vuelta.shift());
      vuelta.forEach(g => out.push({ tid: g.tid, item: g.items[k] }));
    }
    return out;
  }

  window.RumboRepaso = { DAY, sod, addDays, diasEntre, hash, parseFecha, config, proximo, calificar, calificarExtra, porFallo, migrar, alinear, mezclaAviso, elegirMezcla, intercalar };
})();
