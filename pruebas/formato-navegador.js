#!/usr/bin/env node
/* Rumbo · prueba del formato de los exámenes: EPN 2027-A y PAA vigente.
 *
 *   node pruebas/formato-navegador.js [--capturas carpeta]
 *
 * Necesita Playwright. Comprueba que un progreso guardado con el formato anterior pasa a los tiempos nuevos sin perder nada
 * (y que un tiempo cambiado a mano se respeta), y arma varias veces cada simulacro para contar preguntas, minutos y opciones,
 * que no haya preguntas repetidas, que las de un mismo texto vayan seguidas y que «¿qué parte lo prueba?» siga a su pregunta.
 */
'use strict';
const path = require('path');
const { chromium } = require('playwright');
const URL = 'file://' + path.resolve(__dirname, '..', 'index.html'), DAY = 86400000;
const arg = process.argv.indexOf('--capturas'), CAP = arg > 0 ? path.resolve(process.argv[arg + 1]) : null;
let fallos = 0;
const ok = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) fallos++; };
const igual = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), m + (JSON.stringify(a) === JSON.stringify(b) ? '' : `: ${JSON.stringify(a)} (esperaba ${JSON.stringify(b)})`));

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const errores = [];
  page.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('pageerror', e => errores.push(String(e)));
  const st = () => page.evaluate(() => JSON.parse(localStorage.getItem('rumbo.v1')));
  const ir = async h => { await page.goto(URL + h); await page.waitForSelector('main h1, #chk'); };
  const guardar = async S => { await page.evaluate(s => localStorage.setItem('rumbo.v1', JSON.stringify(s)), S); await page.reload(); await page.waitForSelector('main h1, #chk'); };
  const foto = async n => { if (CAP) { await page.waitForTimeout(500); await page.screenshot({ path: path.join(CAP, n + '.png'), fullPage: true }); } };

  console.log('Progreso guardado con el formato anterior');
  await ir('#/inicio');
  const now = Date.now();
  const viejo = {
    version: 1, created: now - 60 * DAY, profile: { name: 'Prueba', theme: 'light', course: 'mat', goal: 'AMBOS' }, lessons: {}, active: null, placement: {}, diag: null, passed: {}, tests: {}, attempts: [], errors: {}, fis: {}, settings: {},
    exams: ['mat', 'fis', 'qui', 'len'].map(s => ({ id: 'd' + s, name: 'Diagnóstico', kind: 'diag', summary: '60 %', subj: s, fis: true, finished: now - 50 * DAY, started: now - 50 * DAY, sections: [] }))
  };
  viejo.settings.epn = { id: 'epn-2026b', name: 'Simulacro EPN (formato 2026-B)', cycle: '2026-B', habilitanteMin: 700, sections: [['mat', 30, 90, 400], ['fis', 20, 120, 200], ['qui', 20, 55, 200], ['len', 20, 120, 200]].map(([subj, count, minutes, weight]) => ({ subj, count, minutes, weight })) };
  await guardar(viejo);
  await ir('#/simulacros'); await page.click('[data-carr="ICT"]');
  const S1 = await st(), e1 = S1.settings.epn;
  igual(e1.sections.map(x => x.minutes), [90, 40, 55, 40], 'los 120 minutos pasan a 40 y el tiempo cambiado a mano (55) se respeta');
  igual([e1.cycle, S1.exams.length, S1.profile.name], ['2027-A', 4, 'Prueba'], 'el ciclo queda en 2027-A y no se pierde el progreso');

  // Arma un simulacro con su botón y devuelve cada sección ya resuelta (tema, texto, número de opciones…).
  const armar = async (boton, antes) => {
    const S = await st(); S.active = null; await guardar(S);
    await ir('#/simulacros'); if (antes) await page.click(antes);
    await page.click(boton); await page.waitForFunction(() => location.hash === '#/examen');
    const S2 = await st();
    return page.evaluate(a => a.sections.map(s => ({ subj: s.subj, min: s.minutes, n: s.qids.length, q: s.qids.map(id => {
      const p = window.RLEN_ENS.plantillas[id], m = /-t-(\w+)-(\d+)/.exec(id), t = m && window.RLEN.TX[m[1]], pr = t && t.preguntas[m[2] - 1];
      return { id, nopt: p ? p.nopt : null, tx: m ? m[1] : null, long: t ? (t.par ? 'par' : t.long) : null, tipoTx: t ? t.tipo : null, num: m ? +m[2] : null, tras: (pr && pr.tras) || null, tipo: pr ? pr.tipo : null, soloPAA: !!(p && p.soloPAA) };
    }) })), S2.active);
  };
  const seguidas = q => { const vistos = new Set(); let prev = null; for (const x of q) { if (x.tx && x.tx !== prev && vistos.has(x.tx)) return false; if (x.tx) vistos.add(x.tx); prev = x.tx; } return true; };
  const pruebaBien = q => q.every((x, i) => !x.tras || (q[i - 1] && q[i - 1].tx === x.tx && (q[i - 1].num === x.tras || q[i - 1].tras === x.tras)));
  const N = 6;

  console.log('Simulacro EPN 2027-A');
  let mal = [];
  for (let k = 0; k < N; k++) {
    const s = await armar('#epn', '[data-carr="ICT"]'), l = s[3].q;
    if (JSON.stringify(s.map(x => [x.subj, x.n, x.min])) !== JSON.stringify([['mat', 30, 90], ['fis', 20, 40], ['qui', 20, 55], ['len', 20, 40]])) mal.push(s.map(x => [x.subj, x.n, x.min]));
    if (s.some(x => new Set(x.q.map(y => y.id)).size !== x.n)) mal.push('repetidas');
    if (!seguidas(l) || l.some(x => x.nopt !== 4 || x.soloPAA || x.tipo === 'prueba' || ['poema', 'grafico', 'segmento', 'par'].includes(x.long))) mal.push(l.map(x => x.id));
  }
  igual(mal, [], `${N} veces: 30/20/20/20 preguntas, 4 opciones, las de un texto seguidas y nada que sea solo de la PAA`);
  await foto('examen-epn');
  const ade = await armar('#epn', '[data-carr="ADE"]');
  igual(ade.map(x => x.subj), ['mat', 'len'], 'Administración de Empresas: solo Matemática y Lenguaje');

  console.log('Simulacro PAA');
  mal = []; const txs = new Set();
  for (let k = 0; k < N; k++) {
    const s = await armar('#paac'), [lec, red, mat] = s;
    if (JSON.stringify(s.map(x => [x.n, x.min])) !== '[[45,50],[25,30],[55,60]]') mal.push(s.map(x => [x.n, x.min]));
    if (s.some(x => new Set(x.q.map(y => y.id)).size !== x.n)) mal.push('repetidas');
    if (lec.q.concat(red.q).some(x => x.nopt !== 4 || !x.tx) || !seguidas(lec.q) || !seguidas(red.q) || !pruebaBien(lec.q)) mal.push(lec.q.map(x => x.id));
    for (const l of ['poema', 'grafico', 'par', 'medio']) if (!lec.q.some(x => x.long === l)) mal.push('falta ' + l);
    if (!lec.q.some(x => x.tipoTx === 'narrativo') || !lec.q.some(x => x.tipo === 'prueba')) mal.push('sin relato o sin «prueba»');
    if (new Set(red.q.map(x => x.tx)).size !== 4 || ['omitir', 'general', 'integrar', 'adicion', 'indirecta'].some(t => !red.q.some(x => x.tipo === t))) mal.push('redacción incompleta');
    red.q.forEach(x => txs.add(x.tx));
  }
  igual(mal, [], `${N} veces: Lectura 45/50, Redacción 25/30 y Matemáticas 55/60, con 4 opciones y todos los tipos de texto`);
  ok(txs.size >= 6, `Redacción cambia de textos entre intentos (${txs.size} distintos)`);
  igual((await armar('#paav')).map(x => [x.n, x.min]), [[45, 50]], 'Solo Lectura');
  igual((await armar('#paar')).map(x => [x.n, x.min]), [[25, 30]], 'Solo Redacción');
  igual((await armar('#paa')).map(x => [x.n, x.min]), [[55, 60]], 'Solo Matemáticas');

  console.log('Pantallas');
  for (const h of ['#/simulacros', '#/universidades', '#/ajustes', '#/materia/len', '#/tema/ln28', '#/tema/ln29', '#/tema/ln37']) { await ir(h); await foto(h.slice(2).replace('/', '-')); }
  const txt = await page.evaluate(async () => { const o = []; for (const h of ['#/simulacros', '#/universidades', '#/ajustes', '#/materia/len']) { location.hash = h; await new Promise(r => setTimeout(r, 150)); o.push(document.querySelector('main').innerText); } return o.join('\n'); });
  ok(!/2026-B|undefined|NaN|0,25 de punto/.test(txt), 'ningún texto habla del formato anterior');
  igual(errores, [], 'sin errores en la consola');
  await browser.close();
  console.log(fallos ? `\n${fallos} fallos` : '\nTodo bien'); process.exit(fallos ? 1 : 0);
})();
