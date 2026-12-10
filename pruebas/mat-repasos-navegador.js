#!/usr/bin/env node
/* Rumbo · prueba de los repasos de Matemática en el navegador real (Playwright + Chromium).
 *
 *   node pruebas/mat-repasos-navegador.js [--capturas carpeta]
 *
 * Necesita Playwright (npm i -D playwright o el que ya traiga tu equipo). Abre index.html como archivo, carga un
 * progreso de prueba (con un subtema en «repasos completos» de la versión anterior) y recorre: la migración, la
 * fecha del examen, un repaso con un fallo (idea clave + segunda oportunidad), el resumen, el repaso mezclado,
 * el paso 8 del subtema y la tarjeta de Hoy. Falla si algo no cuadra o si hay errores en la consola.
 */
'use strict';
const path = require('path');
const { chromium } = require('playwright');

const URL = 'file://' + path.resolve(__dirname, '..', 'index.html');
const arg = process.argv.indexOf('--capturas'), CAP = arg > 0 ? path.resolve(process.argv[arg + 1]) : null;
const DAY = 86400000;
let fallos = 0;
const ok = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) fallos++; };

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errores = [];
  page.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('pageerror', e => errores.push(String(e)));
  const foto = async n => { if (CAP) { await page.waitForTimeout(1200); await page.screenshot({ path: path.join(CAP, n + '.png'), fullPage: true }); } };

  // Progreso de prueba: Matemática desbloqueada, 4 subtemas aprobados con su test.
  await page.goto(URL);
  await page.evaluate(DAY => {
    const now = Date.now(), sod = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
    const test = { pass: true, ts: now - 40 * DAY, pct: 90 };
    const S = JSON.parse(localStorage.getItem('rumbo.v1') || 'null') || {};
    Object.assign(S, {
      version: 1, created: now - 60 * DAY, profile: { name: 'Prueba', theme: 'light', course: 'mat' }, attempts: [], lessons: {}, errors: {}, active: null, placement: {}, diag: null, passed: {}, tests: {},
      exams: [{ id: 'd1', kind: 'diag', subj: 'mat', fis: true, finished: now - 50 * DAY, started: now - 50 * DAY, sections: [] }],
      matc: { steps: { mt31: { test }, mt32: { test }, mt33: { test }, mt23: { test } },
        rev: { mt31: { box: 4, due: null }, mt32: { box: 1, due: sod(now) - DAY }, mt33: { box: 0, due: sod(now) }, mt23: { box: 2, due: sod(now) + 5 * DAY } } }
    });
    localStorage.setItem('rumbo.v1', JSON.stringify(S));
  }, DAY);
  await page.reload();
  const st = () => page.evaluate(() => JSON.parse(localStorage.getItem('rumbo.v1')));

  console.log('Migración');
  await page.goto(URL + '#/repasos'); await page.waitForSelector('#exf-mat');
  let S = await st();
  ok(S.matc.rev.mt31.due != null && S.matc.rev.mt31.box === 4, 'el subtema con «repasos completos» pasó a mantenimiento (paso de 30 días)');

  console.log('Fecha del examen');
  const E = new Date(Date.now() + 40 * DAY), iso = `${E.getFullYear()}-${String(E.getMonth() + 1).padStart(2, '0')}-${String(E.getDate()).padStart(2, '0')}`;
  await page.fill('#exf-mat', iso); await page.click('#exs-mat'); await page.waitForSelector('#exc-mat');
  S = await st();
  ok(S.settings.examenFecha === iso, 'se guarda la fecha');
  ok(/Faltan 40 días/.test(await page.textContent('main')), 'muestra los días que faltan');
  await foto('repasos-matematica');

  console.log('Repaso del día');
  await page.goto(URL + '#/frepaso/mat'); await page.waitForSelector('#chk');
  let vistos = new Set(), fallado = false, sawIdea = false, sawRetry = false, sawMix = false, n = 0;
  while (n++ < 30) {
    const done = await page.$('h1:text("Repaso terminado")'); if (done) break;
    const info = await page.evaluate(() => { const c = window.__rumboFis.cur; return { t: c.q.topic, open: c.open, hasO: !!(c.q.o && c.q.o.length > 1), c: c.q.c, why: c.why ? c.q.why.c : null, rol: c.it.rol }; });
    if (info.rol === 'retry') sawRetry = true; if (info.rol === 'extra') sawMix = true;
    vistos.add(info.t);
    if (!fallado && info.t === 'mt33' && info.rol === 'due') {
      fallado = true; await page.click('#idk');
      await page.waitForSelector('.feedback');
      sawIdea = !!(await page.$('.relearn .board'));
      await foto('repaso-fallo-idea-clave');
    } else {
      if (info.open && info.hasO) { await page.click('#tomc'); }
      const c2 = await page.evaluate(() => { const c = window.__rumboFis.cur; return { open: c.open }; });
      if (c2.open) { await page.click('#idk'); }
      else {
        await page.click(`.opt[data-o="${info.c}"]`);
        if (info.why != null) await page.click(`.opt[data-w="${info.why}"]`);
        await page.click('#cf5'); await page.click('#chk');
      }
      await page.waitForSelector('.feedback');
    }
    await page.click('#next');
  }
  ok(vistos.has('mt32') && vistos.has('mt33'), 'entran los subtemas que tocan hoy');
  ok(sawMix, 'con solo 2 subtemas para hoy se suma uno aprobado para mezclar');
  ok(sawIdea, 'al fallar se muestra la idea clave del subtema');
  ok(sawRetry, 'al final llega la segunda oportunidad del subtema fallado');
  await foto('repaso-resumen');
  S = await st();
  const r32 = S.matc.rev.mt32, r33 = S.matc.rev.mt33, dd = t => Math.round((new Date(t).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / DAY);
  ok(r33.box === 0 && dd(r33.due) <= 2 && dd(r33.due) >= 1, `mt33 (fallado) vuelve pronto: en ${dd(r33.due)} días`);
  ok(r32.box === 2 || r32.box === 1, `mt32 quedó en el paso ${r32.box + 1}`);
  ok(Object.values(S.matc.rev).every(r => r.due == null || dd(r.due) <= 37), 'ningún repaso después del límite del examen');
  ok(!S.matc.reopen || !S.matc.reopen.mt33, 'un tropiezo no reabre el subtema');

  console.log('Repaso mezclado');
  await page.goto(URL + '#/mezcla/mat'); await page.waitForSelector('#go'); await foto('mezcla-intro');
  await page.click('#go'); await page.waitForSelector('#chk');
  n = 0;
  while (n++ < 40) {
    if (await page.$('h1:text("Repaso mezclado terminado")')) break;
    const info = await page.evaluate(() => { const c = window.__rumboFis.cur; return { open: c.open, hasO: !!(c.q.o && c.q.o.length > 1), c: c.q.c, why: c.why ? c.q.why.c : null }; });
    if (info.open && info.hasO) await page.click('#tomc');
    if (await page.evaluate(() => window.__rumboFis.cur.open)) await page.click('#idk');
    else { await page.click(`.opt[data-o="${info.c}"]`); if (info.why != null) await page.click(`.opt[data-w="${info.why}"]`); await page.click('#cf4'); await page.click('#chk'); }
    await page.waitForSelector('.feedback'); await page.click('#next');
  }
  S = await st();
  ok(S.matc.mezcla && S.matc.mezcla.last > 0 && S.matc.mezcla.hist.length === 1, 'se guarda el repaso mezclado');
  await foto('mezcla-resultado');

  console.log('Subtema y Hoy');
  await page.goto(URL + '#/tema/mt33'); await page.waitForSelector('.steps');
  const txt = await page.textContent('.steps');
  ok(/30 y 60 días, y después cada 60 días/.test(txt), 'el paso 8 explica los nuevos intervalos');
  const href = await page.$$eval('a[href^="#/frepaso/"]', as => as.map(a => a.getAttribute('href')));
  ok(href.every(h => h === '#/frepaso/mat'), 'el botón «Repasar hoy» del subtema lleva al repaso de Matemática');
  await page.goto(URL + '#/hoy'); await page.waitForSelector('main h1');
  await foto('hoy');

  console.log('Celular (390 px)');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(URL + '#/repasos'); await page.waitForSelector('#exf-mat');
  const ancho = await page.evaluate(() => document.documentElement.scrollWidth);
  ok(ancho <= 390, `nada se sale de la pantalla (ancho ${ancho})`);
  await foto('repasos-celular');

  ok(errores.length === 0, 'sin errores en la consola' + (errores.length ? ': ' + errores.slice(0, 3).join(' | ') : ''));
  await browser.close();
  console.log(fallos ? `\n${fallos} comprobaciones fallaron` : '\nTodo bien');
  process.exit(fallos ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
