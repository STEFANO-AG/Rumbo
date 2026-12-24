#!/usr/bin/env node
/* Rumbo · prueba de que la escalera de refuerzo, los repasos espaciados y las explicaciones de Matemática conviven.
 *
 *   node pruebas/mat-integracion-navegador.js [--capturas carpeta]
 *
 * Necesita Playwright. Abre index.html con un progreso guardado de la versión anterior y comprueba: que no se pierde
 * nada, la fecha del examen única, que un subtema no está en los dos sistemas a la vez, que un fallo en un repaso no
 * abre la escalera (y en la práctica sí), que lo dominado vuelve a los repasos, que la página sube al cambiar de
 * pregunta y que todas las pantallas de todas las materias abren sin errores.
 */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const URL = 'file://' + path.resolve(__dirname, '..', 'index.html'), DAY = 86400000;
const arg = process.argv.indexOf('--capturas'), CAP = arg > 0 ? path.resolve(process.argv[arg + 1]) : null;
let fallos = 0;
const ok = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) fallos++; };

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 390, height: 700 } });
  const errores = [];
  page.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('pageerror', e => errores.push(String(e)));
  const foto = async n => { if (CAP) { await page.waitForTimeout(900); await page.screenshot({ path: path.join(CAP, n + '.png'), fullPage: true }); } };
  const st = () => page.evaluate(() => JSON.parse(localStorage.getItem('rumbo.v1')));
  const ir = async h => { await page.goto(URL + h); await page.waitForSelector('main h1, #chk'); };
  const guardar = async S => { await page.evaluate(s => localStorage.setItem('rumbo.v1', JSON.stringify(s)), S); await page.reload(); await page.waitForSelector('main h1, #chk'); };
  const sod = t => new Date(t).setHours(0, 0, 0, 0), dd = t => Math.round((sod(t) - sod(Date.now())) / DAY);
  const iso = t => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  let letras = 0, letraMal = 0;
  const revisarLetra = async () => {   // la letra de «Respuesta: X)» es la de la opción correcta que se ve
    const [a, b] = await page.evaluate(() => { const r = document.querySelector('.xp-res'), c = window.__rumboFis.cur, o = !c.open && document.querySelector(`.opt[data-o="${c.q.c}"] .l`); return [r && (r.textContent.match(/^Respuesta:\s*([A-E])\)/) || [])[1], o && o.textContent.trim()]; });
    if (b) { letras++; if (a !== b) letraMal++; } else if (a) letraMal++;
  };
  const responder = async bien => {
    const c = await page.evaluate(() => { const c = window.__rumboFis.cur; return { open: c.open, hasO: !!(c.q.o && c.q.o.length > 1), c: c.q.c, why: c.why ? c.q.why.c : null, t: c.q.topic, rol: c.it.rol }; });
    if (!bien) await page.click('#idk');
    else {
      if (c.open && c.hasO) await page.click('#tomc');
      await page.click(`.opt[data-o="${c.c}"]`);
      if (c.why != null) await page.click(`.opt[data-w="${c.why}"]`);
      if (await page.$('#cf5')) await page.click('#cf5');
      await page.click('#chk');
    }
    await page.waitForSelector('.feedback'); await revisarLetra();
    return c;
  };

  const now = Date.now(), test = { pass: true, ts: now - 40 * DAY, pct: 90 };
  const viejo = {
    version: 1, created: now - 60 * DAY, profile: { name: 'Prueba', theme: 'light', course: 'mat' }, lessons: {}, active: null, placement: {}, diag: null, passed: {}, tests: {},
    attempts: [{ qid: 'mt31-1', topic: 'mt31', subj: 'mat', ok: true, ts: now - 9 * DAY, mode: 'practice', help: false, ms: 1000 }, { qid: 'mt32-1', topic: 'mt32', subj: 'mat', ok: false, ts: now - 8 * DAY, mode: 'practice', help: false, ms: 1000 }],
    errors: { 'mt32-1': { qid: 'mt32-1', topic: 'mt32', subj: 'mat', cat: '', box: 1, count: 1, created: now - 8 * DAY, last: now - 8 * DAY, due: sod(now) - DAY, status: 'pendiente', reviews: 0, seed: 5 } },
    exams: ['mat', 'fis', 'qui', 'len'].map(s => ({ id: 'd' + s, name: 'Diagnóstico', kind: 'diag', summary: '60 %', subj: s, fis: true, finished: now - 50 * DAY, started: now - 50 * DAY, sections: [] })),
    fis: {}, settings: { examenFecha: iso(now + 40 * DAY) },
    matc: { steps: { mt31: { test }, mt32: { test }, mt33: { test }, mt23: { test } },
      rev: { mt31: { box: 4, due: null }, mt32: { box: 1, due: sod(now) - DAY }, mt33: { box: 0, due: sod(now) }, mt23: { box: 2, due: sod(now) + 5 * DAY } } }
  };

  console.log('Progreso guardado de la versión anterior');
  await page.goto(URL); await guardar(viejo);
  let S = await st();
  ok(S.attempts.length === 2 && S.exams.length === 4 && !!S.errors['mt32-1'] && Object.keys(S.matc.steps).length === 4, 'no se pierden intentos, diagnósticos, errores ni subtemas aprobados');
  ok(S.matc.rev.mt31.due != null, '«repasos completos» pasa a mantenimiento');
  ok(S.profile.examDate === iso(now + 40 * DAY) && !('examenFecha' in S.settings), 'la fecha de la versión de prueba pasa al campo único');

  console.log('Fecha del examen única');
  await ir('#/repasos'); ok(await page.inputValue('#exf-mat') === iso(now + 40 * DAY), 'Repasos muestra la fecha guardada');
  await ir('#/ajustes'); await page.fill('#exd', iso(now + 12 * DAY)); await page.click('#svexd');
  S = await st();
  ok(S.profile.examDate === iso(now + 12 * DAY) && Object.values(S.matc.rev).every(r => dd(r.due) <= 9), 'cambiarla en Ajustes también reacomoda los repasos espaciados');
  await ir('#/repasos'); ok(await page.inputValue('#exf-mat') === iso(now + 12 * DAY), 'y se ve igual en Repasos');

  console.log('Un fallo en el repaso espaciado no abre la escalera');
  await ir('#/frepaso/mat');
  let idea = false, aviso = false, n = 0, fallado = false, expl = false, subio = true;
  while (n++ < 30 && !(await page.$('h1:text("Repaso terminado")'))) {
    const t = await page.evaluate(() => window.__rumboFis.cur.q.topic), falla = !fallado && t === 'mt33';
    await responder(!falla);
    if (falla) { fallado = true; idea = (await page.textContent('.relearn .board').catch(() => '')).length > 40; expl = !!(await page.$('.feedback .xp-cuerpo')); await foto('repaso-fallo'); }
    aviso = aviso || !!(await page.$('.esc-aviso'));
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.click('#next'); await page.waitForTimeout(700);
    if (await page.evaluate(() => window.scrollY) > 4 && await page.$('#chk')) subio = false;
  }
  S = await st();
  ok(fallado && idea, 'muestra la idea clave del subtema'); ok(expl, 'y la explicación en el formato nuevo');
  ok(!aviso && !(S.matc.esc || {}).mt33, 'sin aviso ni entrada en la escalera');
  ok(subio, 'la página sube al pasar de pregunta');
  ok(dd(S.matc.rev.mt33.due) >= 1 && dd(S.matc.rev.mt33.due) <= 2, 'el subtema fallado vuelve en 1 o 2 días');

  console.log('Un fallo en la práctica abre la escalera y pausa el repaso espaciado');
  S.matc.rev.mt32.due = sod(now) - DAY; S.matc.rev.mt23.due = sod(now) - DAY; await guardar(S);
  await ir('#/practica/mt32/n1'); await responder(false);
  ok(!!(await page.$('.esc-aviso')), 'la práctica avisa del paso de refuerzo'); await foto('practica-fallo');
  S = await st(); ok(S.matc.esc.mt32.fase === 'n1', 'mt32 entra en la escalera');
  await ir('#/repasos');
  const r = await page.evaluate(() => ({ t: document.querySelector('main').textContent, h: [...document.querySelectorAll('main a')].map(a => a.getAttribute('href')) }));
  ok(/1 subtema para hoy/.test(r.t) && /1 subtema está en refuerzo/.test(r.t) && r.h.includes('#/escalera/mt32'), 'Repasos lo muestra solo en refuerzo'); await foto('repasos');
  await ir('#/tema/mt32'); ok(!!(await page.$('a:text("En refuerzo: seguir")')), 'el paso 8 lleva al refuerzo');
  await ir('#/hoy'); await foto('hoy');
  ok(/Refuerzo de hoy/.test(await page.textContent('main')) && /Repaso de Matemática: 1 subtema/.test(await page.textContent('main')), 'Hoy distingue refuerzo y repaso');

  console.log('Lo dominado en la escalera vuelve a los repasos espaciados');
  S = await st(); S.matc.rev.mt32.box = 0;
  Object.assign(S.matc.esc.mt32, { fase: 'n4', ses: { n: 0, racha: 0, q: [] }, rep: [sod(now) - 5 * DAY], due: sod(now), pend: null, hasta: null, seg: 0 }); delete S.profile.examDate;
  await guardar(S); await ir('#/escalera/mt32'); await page.click('#esc-go'); await page.waitForSelector('#chk');
  await responder(true); await page.click('#next'); await responder(true); await page.click('#next'); await page.waitForSelector('main h1');
  S = await st();
  ok(S.matc.esc.mt32.fase === 'dominado' && S.matc.rev.mt32.box === 2 && dd(S.matc.rev.mt32.due) === 7, `queda dominado y su repaso vuelve en ${dd(S.matc.rev.mt32.due)} días`);

  ok(letras >= 5 && !letraMal, `la letra de la respuesta coincide con la pantalla (${letras} ejercicios)`);

  ok((await page.evaluate(() => Object.keys(window.RESC.apps).join())) === 'mat,fis,qui,len', 'la escalera está activa en las cuatro materias');

  console.log('Todas las pantallas');
  const temas = await page.evaluate(() => window.RUMBO_SUBJECTS.flatMap(s => s.topics.map(t => t.id)));
  const rutas = ['hoy', 'materias', 'repasos', 'simulacros', 'errores', 'progreso', 'formulario', 'universidades', 'ajustes', 'mezcla/mat', 'materia/mat', 'materia/fis', 'materia/qui', 'materia/len', 'escalera/mt32'].concat(temas.map(t => 'tema/' + t));
  const malas = [];
  for (const x of rutas) {
    const antes = errores.length;
    await page.evaluate(h => { location.hash = h; }, '#/' + x); await page.waitForTimeout(40);
    const m = await page.evaluate(() => { const t = document.querySelector('main'); return { len: t.textContent.length, mal: /undefined|NaN(?!O)|\[object/.test(t.textContent), rojo: !!t.querySelector('.katex-error'), ancho: document.documentElement.scrollWidth }; });
    if (errores.length > antes || m.len < 60 || m.mal || m.rojo || m.ancho > 391) malas.push(x + ' ' + JSON.stringify(m));
  }
  ok(!malas.length, `${rutas.length} pantallas abren bien en celular` + (malas.length ? ': ' + malas.slice(0, 6).join(' | ') : ''));
  ok(!errores.length, 'sin errores en la consola' + (errores.length ? ': ' + errores.slice(0, 3).join(' | ') : ''));
  await browser.close();
  console.log(fallos ? `\n${fallos} comprobaciones fallaron` : '\nTodo bien');
  process.exit(fallos ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
