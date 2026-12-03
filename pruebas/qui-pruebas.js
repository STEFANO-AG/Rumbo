#!/usr/bin/env node
/* Rumbo · pruebas de Química · corredor (node, sin dependencias).
 *
 *   node pruebas/qui-pruebas.js [filtro] [--semillas N]
 *
 * - filtro: texto que debe aparecer en el nombre del archivo (p. ej. "generadores") o en el nombre
 *   de una prueba (p. ej. "distractores"). Sin filtro corre todo.
 * - --semillas N (o --semillas=N): semillas por plantilla (por defecto 200).
 * - Ejecuta pruebas/qui-t-*.js. Código de salida 1 si algo falla (las pruebas "pendientes" no fallan).
 *
 * Cada módulo exporta:  module.exports = (ctx, t) => { t('nombre', () => { ... }); };
 * Ver el encabezado de las funciones de `t` más abajo.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { cargar } = require('./qui-cargar.js');

const MAX_MSG = 8;           // mensajes de fallo que se imprimen por prueba

class Pendiente extends Error { constructor(m) { super(m); this.pendiente = true; } }

function analizarArgs(argv) {
  const o = { filtro: '', semillas: 200 };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--semillas') o.semillas = parseInt(argv[++i], 10);
    else if (a.startsWith('--semillas=')) o.semillas = parseInt(a.slice(11), 10);
    else if (a.startsWith('--')) { console.error('Opción desconocida: ' + a); process.exit(2); }
    else o.filtro = a;
  }
  if (!(o.semillas >= 1)) { console.error('--semillas debe ser un entero >= 1'); process.exit(2); }
  return o;
}

async function main() {
  const op = analizarArgs(process.argv.slice(2));
  const ctx = cargar();
  ctx.semillas = op.semillas;
  ctx.filtro = op.filtro;
  const f = op.filtro.toLowerCase();

  console.log('Pruebas de Química · ' + op.semillas + ' semillas por plantilla' + (f ? ' · filtro "' + op.filtro + '"' : ''));
  ctx.avisos.forEach(a => console.log('  AVISO: ' + a));
  const total = { ok: 0, fallo: 0, pendiente: 0 };

  // Los archivos que existen pero lanzan al cargarse son un fallo real.
  if (ctx.errores.length) {
    console.log('\n[carga]');
    ctx.errores.forEach(e => { total.fallo++; console.log('  FALLO  carga de ' + e.archivo + '\n         ' + String((e.error && e.error.stack) || e.error).split('\n').slice(0, 3).join('\n         ')); });
  }
  const errLogs = ctx.logs.filter(l => l.nivel === 'error');
  if (errLogs.length) console.log('  (console.error durante la carga: ' + errLogs.map(l => l.texto).slice(0, 3).join(' | ') + ')');

  const archivos = fs.readdirSync(__dirname).filter(n => /^qui-t-.*\.js$/.test(n)).sort();
  if (!archivos.length) console.log('\n(no hay pruebas/qui-t-*.js todavía)');

  for (const arch of archivos) {
    const coincideArchivo = !f || arch.toLowerCase().includes(f);
    const pruebas = [];
    let actual = null;
    const t = (nombre, fn) => { pruebas.push({ nombre, fn }); };
    /* Ayudas para escribir pruebas (todas cuelgan de `t`):
     *   t(nombre, fn)            registra una prueba; fn puede ser async. Si lanza, la prueba falla.
     *   t.ok(cond, msg)          falla al instante si cond es falsa.
     *   t.igual(a, b, msg)       falla al instante si a !== b (números: usa t.cerca).
     *   t.cerca(a, b, tol, msg)  |a-b| <= tol * max(1,|b|) (tol relativa; por defecto 1e-9).
     *   t.suave(cond, msg)       registra un fallo pero SIGUE (para reportar muchos casos de una vez).
     *   t.pendiente(motivo)      marca la prueba como "pendiente" (lo que necesita aún no existe) y la termina.
     *   t.necesita(...nombres)   pendiente si falta window[nombre] (admite 'RQUI.nom'); ej. t.necesita('RQUI','RQUI_CAT').
     *   t.info(msg)              línea informativa bajo la prueba.
     */
    t.ok = (c, m) => { if (!c) throw new Error(m || 'condición falsa'); };
    t.igual = (a, b, m) => { if (a !== b) throw new Error((m ? m + ': ' : '') + 'esperado ' + JSON.stringify(b) + ' y salió ' + JSON.stringify(a)); };
    t.cerca = (a, b, tol, m) => { tol = tol == null ? 1e-9 : tol; if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)))) throw new Error((m ? m + ': ' : '') + 'esperado ' + b + ' y salió ' + a); };
    t.suave = (c, m) => { if (!c) { if (!actual) throw new Error('t.suave fuera de una prueba'); actual.fallos.push(m || 'condición falsa'); } return !!c; };
    t.pendiente = m => { throw new Pendiente(m || 'pendiente'); };
    t.necesita = (...ns) => { const f = ns.filter(n => !ctx.hay(n)); if (f.length) throw new Pendiente('falta ' + f.join(', ')); };
    t.info = m => { if (actual) actual.infos.push(m); };

    let modulo;
    try { modulo = require(path.join(__dirname, arch)); if (typeof modulo !== 'function') throw new Error('el módulo debe exportar (ctx, t) => { ... }'); modulo(ctx, t); }
    catch (e) { total.fallo++; console.log('\n[' + arch + ']\n  FALLO  el módulo no se pudo registrar: ' + (e && e.stack || e).toString().split('\n').slice(0, 3).join('\n         ')); continue; }

    const sel = pruebas.filter(p => coincideArchivo || p.nombre.toLowerCase().includes(f));
    if (!sel.length) continue;
    console.log('\n[' + arch + ']');
    for (const p of sel) {
      actual = { fallos: [], infos: [] };
      const t0 = Date.now();
      let estado = 'ok', motivo = '';
      try { await p.fn(); }
      catch (e) { if (e && e.pendiente) { estado = 'pendiente'; motivo = e.message; } else { actual.fallos.push((e && e.stack ? e.stack.split('\n').slice(0, 2).join(' ') : String(e))); } }
      if (estado !== 'pendiente' && actual.fallos.length) estado = 'fallo';
      const ms = Date.now() - t0;
      total[estado]++;
      if (estado === 'ok') console.log('  ok         ' + p.nombre + ' (' + ms + ' ms)');
      else if (estado === 'pendiente') console.log('  PENDIENTE  ' + p.nombre + ' — ' + motivo);
      else {
        console.log('  FALLO      ' + p.nombre + ' (' + actual.fallos.length + ' problema' + (actual.fallos.length === 1 ? '' : 's') + ')');
        actual.fallos.slice(0, MAX_MSG).forEach(m => console.log('               · ' + String(m).slice(0, 400)));
        if (actual.fallos.length > MAX_MSG) console.log('               · … y ' + (actual.fallos.length - MAX_MSG) + ' más');
      }
      actual.infos.forEach(m => console.log('               ' + m));
      actual = null;
    }
  }

  console.log('\nResumen: ' + total.ok + ' ok · ' + total.pendiente + ' pendientes · ' + total.fallo + ' fallos');
  process.exitCode = total.fallo ? 1 : 0;
}

main().catch(e => { console.error('Error interno del corredor:', e); process.exit(1); });
