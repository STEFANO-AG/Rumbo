#!/usr/bin/env node
/* Rumbo · pruebas de las reglas de los repasos espaciados (repaso.js), node sin dependencias.
 *
 *   node pruebas/mat-repasos.js
 *
 * Carga repaso.js y temario-mat.js en un vm (como en el navegador) y comprueba cada regla: pasos, mantenimiento,
 * fecha de examen, certeza, segunda oportunidad, migración del progreso viejo, repaso mezclado e intercalado.
 * Al final simula miles de estudiantes al azar y verifica que nunca se rompan las garantías.
 * Código de salida 1 si algo falla.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
const W = {};
const ctx = vm.createContext({ window: W, console, Date, Math });
for (const f of ['temario-mat.js', 'repaso.js']) vm.runInContext(fs.readFileSync(path.join(RAIZ, f), 'utf8'), ctx, { filename: f });
const R = W.RumboRepaso, T = W.RUMBO_TEMARIO_MAT;

let ok = 0, mal = 0;
function t(nombre, fn) {
  try { fn(); ok++; console.log('  ✓ ' + nombre); }
  catch (e) { mal++; console.log('  ✗ ' + nombre + '\n      ' + e.message); }
}
function igual(a, b, m) { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error((m || '') + ` esperaba ${JSON.stringify(b)}, salió ${JSON.stringify(a)}`); }
function cierto(x, m) { if (!x) throw new Error(m || 'falso'); }

const D = (s, h) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, h == null ? 10 : h).getTime(); };  // un día a las 10:00
const dia = t => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const C = R.config(T), HI = T.umbrales.certezaAlta;
const BIEN = [{ ok: true, conf: 5 }, { ok: true, conf: 4 }], DUDA = [{ ok: true, conf: 5 }, { ok: true, conf: 2 }];
const UNA = [{ ok: true, conf: 5 }, { ok: false, conf: 3 }], NADA = [{ ok: false, conf: 3 }, { ok: false, conf: 1 }];

console.log('Configuración');
t('el temario de Matemática trae el bloque "repaso" y los pasos 1, 3, 7, 14, 30 y 60', () => {
  cierto(T.repaso, 'falta T.repaso'); igual(C.dias, [1, 3, 7, 14, 30, 60]); igual(C.mant, 60); igual(C.consol, 4); igual(C.ventana, [3, 7]);
});
t('valores raros del temario caen en los de siempre', () => {
  const c = R.config({ repasoDias: [1, 'x'], repaso: { mantenimientoDias: -4, repasoFinal: [9, 2], subtemasPorSesion: 1.5, mezcla: { preguntas: 1000 } } });
  igual(c.dias, [1, 3, 7, 14, 30, 60]); igual(c.mant, 60); igual(c.ventana, [3, 7]); igual(c.porSesion, 6); igual(c.mezcla.preguntas, 12);
});
t('Física, Química y Lenguaje usan los mismos repasos que Matemática', () => {
  for (const f of ['temario-fis.js', 'temario-qui.js', 'temario-len.js']) {
    const w = {}; vm.runInContext(fs.readFileSync(path.join(RAIZ, f), 'utf8'), vm.createContext({ window: w }), { filename: f });
    const tem = Object.values(w)[0]; cierto(tem && tem.repaso, f + ' no trae "repaso"'); igual(R.config(tem).dias, C.dias, f); igual(R.config(tem).mant, C.mant, f);
  }
});
t('parseFecha acepta AAAA-MM-DD reales y rechaza lo demás', () => {
  igual(dia(R.parseFecha('2027-02-28')), '2027-02-28');
  for (const x of ['2027-02-30', '2027-13-01', '27-02-01', '', null, 20270201, '2027-2-1']) igual(R.parseFecha(x), null, String(x));
});

console.log('Calendario');
t('sin examen: 1, 3, 7, 14, 30, 60 días y después cada 60', () => {
  const hoy = D('2027-01-10');
  igual([0, 1, 2, 3, 4, 5, 6, 9].map(b => R.diasEntre(hoy, R.proximo(C, 'mt31', b, hoy, null))), [1, 3, 7, 14, 30, 60, 60, 60]);
});
t('los días son de calendario: estudiar a las 23:59 no corre el repaso', () => {
  igual(dia(R.proximo(C, 'mt31', 0, D('2027-01-10', 23), null)), '2027-01-11');
  igual(dia(R.proximo(C, 'mt31', 0, D('2027-01-10', 0), null)), '2027-01-11');
});
t('con examen: lo que caería después se adelanta a la semana final (entre 7 y 3 días antes)', () => {
  const E = R.parseFecha('2027-03-01'), hoy = D('2027-01-20');
  const d = R.diasEntre(R.proximo(C, 'mt31', 5, hoy, E), E);   // 60 días caería en marzo
  cierto(d >= 3 && d <= 7, 'quedó ' + d + ' días antes');
  igual(R.diasEntre(hoy, R.proximo(C, 'mt31', 2, hoy, E)), 7, 'un intervalo corto no se toca');
});
t('los repasos finales se reparten en varios días', () => {
  const E = R.parseFecha('2027-03-01'), hoy = D('2027-01-20'), ids = T.niveles.flatMap(n => n.temas.map(x => x.id));
  const dias = new Set(ids.map(id => dia(R.proximo(C, id, 5, hoy, E))));
  cierto(dias.size >= 4, 'solo ' + dias.size + ' días distintos');
});
t('en la semana final ya no se adelanta nada (lo repasado ahí es el repaso final)', () => {
  const E = R.parseFecha('2027-03-01'), hoy = D('2027-02-24');
  igual(R.diasEntre(hoy, R.proximo(C, 'mt31', 3, hoy, E)), 14);
});
t('con el examen ya pasado, ritmo normal', () => {
  const E = R.parseFecha('2027-03-01'), hoy = D('2027-03-05');
  igual(R.diasEntre(hoy, R.proximo(C, 'mt31', 4, hoy, E)), 30);
});

console.log('Calificación de una sesión');
const r0 = (box, extra) => Object.assign({ box, due: D('2027-01-10') }, extra || {});
const hoy = D('2027-01-10');
t('todo bien y seguro: sube un paso', () => {
  const x = R.calificar(C, r0(2), BIEN, null, HI, 'mt31', hoy, null);
  igual([x.res, x.r.box, R.diasEntre(hoy, x.r.due), x.reabrir], ['solido', 3, 14, false]);
});
t('bien pero dudando: repite el intervalo; la segunda vez sube', () => {
  const a = R.calificar(C, r0(2), DUDA, null, HI, 'mt31', hoy, null);
  igual([a.res, a.r.box, R.diasEntre(hoy, a.r.due), a.r.frag], ['fragil', 2, 7, 1]);
  const b = R.calificar(C, a.r, DUDA, null, HI, 'mt31', hoy, null);
  igual([b.res, b.r.box, R.diasEntre(hoy, b.r.due), b.r.frag], ['solido2', 3, 14, undefined]);
});
t('una mal: baja un paso y vuelve en 2 días', () => {
  const x = R.calificar(C, r0(3, { frag: 1 }), UNA, true, HI, 'mt31', hoy, null);
  igual([x.res, x.r.box, R.diasEntre(hoy, x.r.due), x.reabrir, x.r.frag], ['tropiezo', 2, 2, false, undefined]);
});
t('todo mal: paso 1 y mañana; se reabre solo si la segunda oportunidad también falla', () => {
  const a = R.calificar(C, r0(4), NADA, false, HI, 'mt31', hoy, null), b = R.calificar(C, r0(4), NADA, true, HI, 'mt31', hoy, null), c = R.calificar(C, r0(4), NADA, null, HI, 'mt31', hoy, null);
  igual([a.res, a.r.box, R.diasEntre(hoy, a.r.due), a.reabrir], ['olvido', 0, 1, true]);
  igual(b.reabrir, false); igual(c.reabrir, true);
});
t('"No lo sé" cuenta como fallo', () => {
  igual(R.calificar(C, r0(1), [{ ok: false, conf: 1 }, { ok: true, conf: 5 }], null, HI, 'mt31', hoy, null).res, 'tropiezo');
});
t('en mantenimiento no pasa del último paso', () => {
  const x = R.calificar(C, r0(6), BIEN, null, HI, 'mt31', hoy, null);
  igual([x.r.box, R.diasEntre(hoy, x.r.due)], [6, 60]);
});
t('no cambia la ficha que recibe y guarda cuándo y cuántas veces', () => {
  const f = r0(1); const x = R.calificar(C, f, BIEN, null, HI, 'mt31', hoy, null);
  igual(f.box, 1); igual([x.r.last, x.r.n], [hoy, 1]);
});
t('subtema que entró para mezclar: si sale bien no cambia; si sale mal baja y vuelve en ≤ 2 días', () => {
  const f = r0(4, { due: D('2027-02-01') });
  const a = R.calificarExtra(C, f, [{ ok: true, conf: 2 }], hoy); igual([a.res, a.r.box, a.r.due], ['bien', 4, f.due]);
  const b = R.calificarExtra(C, f, [{ ok: false, conf: 5 }], hoy); igual([b.res, b.r.box, R.diasEntre(hoy, b.r.due)], ['tropiezo', 3, 2]);
});
t('fallo en simulacro o repaso mezclado: baja un paso y nunca aleja la fecha', () => {
  const a = R.porFallo(C, r0(5, { due: D('2027-03-01') }), hoy, 1); igual([a.box, R.diasEntre(hoy, a.due)], [4, 1]);
  const b = R.porFallo(C, r0(2, { due: hoy }), hoy, 2); igual(b.due, hoy, 'ya tocaba hoy');
  const c = R.porFallo(C, null, hoy, 2); igual([c.box, R.diasEntre(hoy, c.due)], [0, 2]);
});

console.log('Progreso guardado de la versión anterior');
t('"repasos completos" pasa a mantenimiento (paso de 30 días) repartido en la semana; lo demás no cambia', () => {
  const rev = { mt31: { box: 4, due: null }, mt32: { box: 2, due: D('2027-01-12') }, mt33: { box: 4, due: null } };
  igual(R.migrar(C, rev, hoy), 2);
  igual([rev.mt31.box, rev.mt33.box], [4, 4]); igual(rev.mt32, { box: 2, due: D('2027-01-12') });
  [rev.mt31, rev.mt33].forEach(r => { const d = R.diasEntre(hoy, r.due); cierto(d >= 0 && d <= 6, 'quedó en ' + d); });
  igual(R.migrar(C, rev, hoy), 0, 'segunda vez');
});
t('al guardar la fecha del examen, lo que caería después se adelanta', () => {
  const E = R.parseFecha('2027-03-01'), rev = { a: { box: 5, due: D('2027-04-01') }, b: { box: 1, due: D('2027-01-12') } };
  igual(R.alinear(C, rev, hoy, E), 1); const d = R.diasEntre(rev.a.due, E); cierto(d >= 3 && d <= 7); igual(rev.b.due, D('2027-01-12'));
});

console.log('Repaso mezclado e intercalado');
t('aviso: sin fecha cada 14 días y con 6 subtemas o más; con fecha, cada semana y cada 3 días en la última', () => {
  const E = R.parseFecha('2027-03-01');
  igual(R.mezclaAviso(C, { hechos: 3, ultima: 0, hoy, examen: null }), null, 'pocos subtemas');
  igual(R.mezclaAviso(C, { hechos: 5, ultima: 0, hoy, examen: null }), null, 'sin fecha pide 6');
  igual(R.mezclaAviso(C, { hechos: 6, ultima: 0, hoy, examen: null }).motivo, 'periodico');
  igual(R.mezclaAviso(C, { hechos: 6, ultima: D('2027-01-01'), hoy, examen: null }), null, '9 días');
  igual(R.mezclaAviso(C, { hechos: 4, ultima: D('2027-02-05'), hoy: D('2027-02-12'), examen: E }).faltan, 17);
  igual(R.mezclaAviso(C, { hechos: 4, ultima: D('2027-02-08'), hoy: D('2027-02-12'), examen: E }), null, '4 días: falta 1 semana');
  igual(R.mezclaAviso(C, { hechos: 4, ultima: D('2027-02-23'), hoy: D('2027-02-26'), examen: E }).motivo, 'examen');
});
t('elige primero lo más débil y lo repasado hace más tiempo, sin repetir', () => {
  const cands = [{ tid: 'a', box: 5, last: 1 }, { tid: 'b', box: 0, last: 9 }, { tid: 'c', box: 0, last: 2 }, { tid: 'd', box: 3, last: 0 }, { tid: 'e', box: 6, last: 0 }];
  const r = R.elegirMezcla(cands, 3, () => 0); igual(r.slice(0, 2), ['c', 'b']); igual(new Set(r).size, 3);
  igual(R.elegirMezcla(cands, 50, Math.random).length, 5);
});
t('intercalado: incluye todo y nunca el mismo subtema dos veces seguidas', () => {
  for (let k = 0; k < 2000; k++) {
    const n = 1 + Math.floor(Math.random() * 6), gs = Array.from({ length: n }, (_, i) => ({ tid: 't' + i, items: Array.from({ length: 1 + Math.floor(Math.random() * 3) }, (_, j) => i + '.' + j) }));
    const out = R.intercalar(gs); igual(out.length, gs.reduce((a, g) => a + g.items.length, 0));
    for (let i = 1; i < out.length; i++) if (out[i].tid === out[i - 1].tid && gs.filter(g => g.items.length > Math.min(i, 1)).length > 1) {
      // Solo se permite seguido si en esa vuelta ya no queda otro subtema.
      const quedan = new Set(out.slice(i).map(x => x.tid)); if (quedan.size > 1) throw new Error('seguidos: ' + out.map(x => x.tid).join(' '));
    }
  }
});

console.log('Simulación: 5000 estudiantes al azar durante 8 meses');
t('nunca un repaso en el pasado, nunca después del examen si se repasa antes de la semana final, y la ficha siempre válida', () => {
  let rnd = 12345; const r01 = () => ((rnd = (rnd * 1103515245 + 12345) % 2147483648) / 2147483648);
  for (let s = 0; s < 5000; s++) {
    const ini = D('2027-01-01') + Math.floor(r01() * 30) * R.DAY, E = r01() < 0.7 ? R.addDays(ini, 20 + Math.floor(r01() * 200)) : null;
    let rv = { box: 0, due: R.proximo(C, 'mt' + s, 0, ini, E) }, d = rv.due;
    for (let k = 0; k < 60 && d < R.addDays(ini, 240); k++) {
      const h = d + Math.floor(r01() * 3) * R.DAY + 8 * 3600000 * r01();   // a veces se repasa con unos días de atraso
      const p = r01(), orig = p < 0.55 ? BIEN : p < 0.75 ? DUDA : p < 0.92 ? UNA : NADA;
      const x = R.calificar(C, rv, orig, r01() < 0.5, HI, 'mt' + s, h, E); rv = x.r;
      if (!(rv.due > R.sod(h))) throw new Error('repaso en el pasado');
      if (!(rv.box >= 0 && rv.box <= C.dias.length && Number.isInteger(rv.box))) throw new Error('paso inválido ' + rv.box);
      if (E != null && R.sod(h) < R.addDays(E, -C.ventana[1]) && rv.due > R.addDays(E, -C.ventana[0])) throw new Error(`repaso después del límite: ${dia(rv.due)} con examen ${dia(E)}`);
      d = rv.due;
    }
  }
});
t('quien siempre acierta seguro repasa 1, 3, 7, 14, 30, 60, 60… días después', () => {
  let rv = { box: 0, due: R.proximo(C, 'mt31', 0, hoy, null) }, prev = hoy; const gaps = [];
  for (let k = 0; k < 8; k++) { gaps.push(R.diasEntre(prev, rv.due)); prev = rv.due; rv = R.calificar(C, rv, BIEN, null, HI, 'mt31', rv.due, null).r; }
  igual(gaps, [1, 3, 7, 14, 30, 60, 60, 60]);
});

console.log(`\n${ok} correctas, ${mal} fallidas`);
process.exit(mal ? 1 : 0);
