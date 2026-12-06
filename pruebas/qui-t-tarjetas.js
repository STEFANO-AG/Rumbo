/* Rumbo · pruebas de Química · tarjetas de memoria (qui-tarjetas.js, diseño §10.6).
 *
 * 1) Algoritmo de repetición espaciada (puro): intervalos 1-3-7-14, fallos que reinician, "difícil", sesiones sin
 *    duplicados, tope de nuevas y de total, simulación de varios días.
 * 2) Mazos generados del catálogo: ids únicos, cada tarjeta coincide con el catálogo y con RQUI.nom, ninguna fórmula
 *    en texto plano y todo \ce{...} renderiza con KaTeX + mhchem.
 *   node pruebas/qui-pruebas.js tarjetas
 */
'use strict';
const path = require('path');
const { ruta } = require('./rutas.js');
const TJ = require(ruta(path.join(__dirname, '..'), 'qui-tarjetas.js'));

const DD = [1, 3, 7, 14];
const dia = n => TJ.masDias(new Date(2026, 0, 5, 9, 30).getTime(), n);          // 5 de enero de 2026 + n días (inicio de día)
const ahoraDia = n => dia(n) + 10 * 3600000;                                       // 10 h del día n
const carta = (id, item, mazo) => ({ id, item: item || id, mazo: mazo || 'm' });
// Generador pseudoaleatorio determinista.
const lcg = s => () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };

module.exports = (ctx, t) => {
  // ======================================================================================
  // Algoritmo
  // ======================================================================================
  t('tarjetas: intervalos 1, 3, 7 y 14 días al acertar', () => {
    let e, hoy = ahoraDia(0);
    const esperados = [1, 3, 7, 14, 14, 14];
    esperados.forEach((n, k) => {
      e = TJ.calificar(e, 'bien', hoy, DD);
      t.igual(e.due, TJ.masDias(hoy, n), 'vencimiento tras el acierto ' + (k + 1));
      t.igual(e.box, Math.min(k, 3), 'caja tras el acierto ' + (k + 1));
      hoy = e.due + 3600000;              // se repasa el día que vence
    });
    t.igual(e.n, 6, 'veces vista');
    t.igual(e.f, 0, 'fallos');
    t.ok(e.due === TJ.inicioDia(e.due), 'el vencimiento es inicio de día');
  });

  t('tarjetas: un fallo reinicia a la caja 0 (mañana) desde cualquier caja', () => {
    for (let box = 0; box < 4; box++) {
      const hoy = ahoraDia(30), e = TJ.calificar({ box, due: dia(30), n: 5, f: 1 }, 'mal', hoy, DD);
      t.igual(e.box, 0, 'caja tras fallar desde ' + box);
      t.igual(e.due, TJ.masDias(hoy, 1), 'vence mañana');
      t.igual(e.f, 2, 'cuenta el fallo');
      t.igual(e.n, 6, 'cuenta la vista');
    }
    // Y después de fallar vuelve a escalar desde el principio: 1 → 3 → 7 → 14.
    let e = TJ.calificar({ box: 3, due: dia(0), n: 4, f: 0 }, 'mal', ahoraDia(0), DD), hoy = e.due;
    const caja = [];
    for (let k = 0; k < 4; k++) { e = TJ.calificar(e, 'bien', hoy, DD); caja.push(Math.round((e.due - hoy) / 86400000)); hoy = e.due; }
    t.igual(caja.join(','), '3,7,14,14', 'tras fallar: 3, 7, 14, 14 días');
  });

  t('tarjetas: "difícil" repite el intervalo y no sube; en una tarjeta nueva queda en la caja 0', () => {
    const hoy = ahoraDia(10);
    const n = TJ.calificar(undefined, 'dificil', hoy, DD);
    t.igual(n.box, 0); t.igual(n.due, TJ.masDias(hoy, 1));
    const e = TJ.calificar({ box: 2, due: dia(10), n: 3, f: 0 }, 'dificil', hoy, DD);
    t.igual(e.box, 2); t.igual(e.due, TJ.masDias(hoy, 7)); t.igual(e.f, 0, 'difícil no cuenta como fallo');
    // true/false se aceptan como bien/mal; una nota rara lanza.
    t.igual(TJ.calificar(undefined, true, hoy, DD).box, 0);
    t.igual(TJ.calificar({ box: 3, due: 0 }, false, hoy, DD).box, 0);
    let lanzo = false; try { TJ.calificar(undefined, 'quizá', hoy, DD); } catch (x) { lanzo = true; }
    t.ok(lanzo, 'nota desconocida debe lanzar');
  });

  t('tarjetas: calificar no modifica el estado anterior y respeta tarjetasDias personalizados', () => {
    const e0 = { box: 1, due: dia(0), n: 2, f: 0, ult: 1 }, copia = JSON.stringify(e0);
    TJ.calificar(e0, 'bien', ahoraDia(3), DD);
    t.igual(JSON.stringify(e0), copia, 'el estado de entrada no cambia');
    t.igual(TJ.dias({ tarjetasDias: [2, 5] }).join(','), '2,5');
    t.igual(TJ.dias({}).join(','), '1,3,7,14');
    t.igual(TJ.dias({ tarjetasDias: [] }).join(','), '1,3,7,14');
    let e = TJ.calificar(undefined, 'bien', ahoraDia(0), [2, 5]);
    t.igual(e.due, dia(2));
    e = TJ.calificar(e, 'bien', ahoraDia(2), [2, 5]); t.igual(e.due, dia(7));
    e = TJ.calificar(e, 'bien', ahoraDia(7), [2, 5]); t.igual(e.due, dia(12), 'tope en el último intervalo');
  });

  t('tarjetas: la sesión trae lo vencido primero, ordenado por atraso, y solo lo que ya venció', () => {
    const cs = ['a', 'b', 'c', 'd', 'e'].map(x => carta(x));
    const hoy = ahoraDia(10);
    const est = {
      a: { box: 1, due: dia(9) },          // vencida (ayer)
      b: { box: 0, due: dia(5) },          // vencida hace más tiempo
      c: { box: 2, due: dia(11) },         // aún no
      d: { box: 3, due: dia(10) }          // vence hoy (inicio de día <= ahora)
    };
    const s = TJ.armarSesion(cs, est, hoy, { max: 20, nuevas: 8 });
    t.igual(s.ids.slice(0, 3).join(','), 'b,a,d', 'orden por atraso');
    t.igual(s.ids.join(','), 'b,a,d,e', 'vencidas y luego la nueva; la que no vence no está');
    t.igual(s.vencidas, 3); t.igual(s.nuevas, 1);
  });

  t('tarjetas: la sesión respeta el tope total y el de nuevas, y no hay duplicados', () => {
    const cs = []; for (let i = 0; i < 100; i++) cs.push(carta('n' + i));
    const est = {}; for (let i = 0; i < 100; i += 2) est['n' + i] = { box: 0, due: dia(1) };   // 50 vencidas, 50 nuevas
    const hoy = ahoraDia(2);
    let s = TJ.armarSesion(cs, est, hoy, { max: 20, nuevas: 8 });
    t.igual(s.ids.length, 20, 'tope total'); t.igual(s.nuevas, 0, 'con 20 vencidas no entra ninguna nueva'); t.igual(s.pendientes, 30);
    s = TJ.armarSesion(cs, est, hoy, { max: 60, nuevas: 8 });
    t.igual(s.vencidas, 50); t.igual(s.nuevas, 8); t.igual(s.ids.length, 58);
    s = TJ.armarSesion(cs, {}, hoy, { max: 20, nuevas: 8 });
    t.igual(s.ids.length, 8, 'solo 8 nuevas'); t.igual(s.ids.join(','), 'n0,n1,n2,n3,n4,n5,n6,n7', 'nuevas en el orden del mazo');
    s = TJ.armarSesion(cs, {}, hoy, { max: 5, nuevas: 8 });
    t.igual(s.ids.length, 5, 'el tope total manda sobre el de nuevas');
    s = TJ.armarSesion(cs, {}, hoy, { max: 20, nuevas: 0 });
    t.igual(s.ids.length, 0, 'nuevas: 0');
    // Con barajado sigue sin duplicados y con las mismas tarjetas.
    const a = TJ.armarSesion(cs, est, hoy, { max: 60, nuevas: 8 }), b = TJ.armarSesion(cs, est, hoy, { max: 60, nuevas: 8, rng: lcg(7) });
    t.igual(new Set(b.ids).size, b.ids.length, 'sin duplicados');
    t.igual(b.ids.slice().sort().join(), a.ids.slice().sort().join(), 'mismas tarjetas');
    t.ok(b.ids.slice(0, 50).join() !== a.ids.slice(0, 50).join(), 'el barajado cambia el orden de las vencidas');
    t.igual(b.ids.slice(50).join(), a.ids.slice(50).join(), 'las nuevas siguen al final y en orden');
  });

  t('tarjetas: una sesión nunca trae dos tarjetas de la misma sustancia (una no delata a la otra)', () => {
    const cs = [carta('x:f2n', 'X'), carta('x:n2f', 'X'), carta('y:f2n', 'Y'), carta('y:n2f', 'Y'), carta('z:f2n', 'Z')];
    let s = TJ.armarSesion(cs, {}, ahoraDia(0), { max: 20, nuevas: 8 });
    t.igual(s.ids.join(','), 'x:f2n,y:f2n,z:f2n', 'una por sustancia');
    // Dos hermanas vencidas: sale una; la otra queda pendiente para la próxima tanda.
    const est = { 'x:f2n': { box: 0, due: dia(0) }, 'x:n2f': { box: 0, due: dia(0) } };
    s = TJ.armarSesion(cs, est, ahoraDia(1), { max: 20, nuevas: 8 });
    t.igual(s.ids.filter(i => i.startsWith('x:')).length, 1);
    t.igual(s.pendientes, 1);
    // Si la hermana ya estudiada hoy está programada para mañana, la otra sí puede salir como nueva.
    const est2 = { 'x:f2n': { box: 0, due: dia(2) } };
    s = TJ.armarSesion(cs, est2, ahoraDia(1), { max: 20, nuevas: 8 });
    t.ok(s.ids.includes('x:n2f'), 'la hermana nueva puede salir otro día');
  });

  t('tarjetas: intercalar mezcla los mazos al introducir nuevas', () => {
    const cs = [];
    ['a', 'b', 'c'].forEach(m => { for (let i = 0; i < 4; i++) cs.push(carta(m + i, m + i, m)); });
    const s = TJ.armarSesion(cs, {}, ahoraDia(0), { max: 20, nuevas: 6, intercalar: true });
    t.igual(s.ids.join(','), 'a0,b0,c0,a1,b1,c1');
    const s2 = TJ.armarSesion(cs, {}, ahoraDia(0), { max: 20, nuevas: 6 });
    t.igual(s2.ids.join(','), 'a0,a1,a2,a3,b0,b1');
  });

  t('tarjetas: simulación de 30 días (aciertos): cada tarjeta sale en los días 0, 1, 4, 11 y 25', () => {
    const cs = []; for (let i = 0; i < 12; i++) cs.push(carta('c' + i));
    const est = {}, vistas = {};
    for (let d = 0; d <= 30; d++) {
      const s = TJ.armarSesion(cs, est, ahoraDia(d), { max: 20, nuevas: 8 });
      t.igual(new Set(s.ids).size, s.ids.length, 'sin duplicados el día ' + d);
      s.ids.forEach(id => { (vistas[id] = vistas[id] || []).push(d); est[id] = TJ.calificar(est[id], 'bien', ahoraDia(d), DD); });
    }
    // 8 nuevas el día 0 y 4 el día 1; cada una se repite con su propio desfase.
    for (let i = 0; i < 12; i++) {
      const v = vistas['c' + i], d0 = i < 8 ? 0 : 1;
      t.igual(v.join(','), [d0, d0 + 1, d0 + 4, d0 + 11, d0 + 25].join(','), 'días de la tarjeta c' + i);
    }
  });

  t('tarjetas: simulación con fallos: la tarjeta fallada vuelve mañana y reinicia el ritmo', () => {
    const cs = [carta('k')], est = {}, dias = [];
    const nota = { 0: 'bien', 1: 'bien', 4: 'mal', 5: 'bien', 8: 'bien', 15: 'bien' };   // días en que sale y qué respondo
    for (let d = 0; d <= 40; d++) {
      const s = TJ.armarSesion(cs, est, ahoraDia(d), {});
      if (s.ids.length) { dias.push(d); est.k = TJ.calificar(est.k, nota[d] || 'bien', ahoraDia(d), DD); }
    }
    // 0 (nueva) → 1 → 4 (falla) → 5 → 8 → 15 → 29
    t.igual(dias.join(','), '0,1,4,5,8,15,29');
    t.igual(est.k.f, 1, 'un fallo registrado');
  });

  t('tarjetas: resumen cuenta nuevas, vencidas, dominadas y la próxima fecha', () => {
    const cs = ['a', 'b', 'c', 'd', 'e'].map(x => carta(x));
    const est = { a: { box: 3, due: dia(20) }, b: { box: 1, due: dia(12) }, c: { box: 0, due: dia(9) }, d: { box: 3, due: dia(8) } };
    const r = TJ.resumen(cs, est, ahoraDia(10), DD);
    t.igual(r.total, 5); t.igual(r.nuevas, 1, 'e es nueva'); t.igual(r.vencen, 2, 'c y d vencen');
    t.igual(r.dominadas, 2, 'a y d en la caja 14'); t.igual(r.aprendiendo, 2); t.igual(r.proxima, dia(12), 'la próxima que no vence');
  });

  // ======================================================================================
  // Mazos del catálogo
  // ======================================================================================
  const mazos = () => {
    t.necesita('RQUI', 'RQUI_CAT', 'RQUI.nom');
    return TJ.construirMazos({ CAT: ctx.W.RQUI_CAT, Q: ctx.W.RQUI });
  };
  const todas = M => M.orden.reduce((a, m) => a.concat(M.mazos[m].cartas), []);
  const sinMates = s => String(s).replace(/\$[^$]*\$/g, ' ');

  t('tarjetas: cuatro mazos con tarjetas, ids únicos y cada tarjeta es de su mazo', () => {
    const M = mazos();
    t.igual(M.orden.join(','), 'oxidacion,iones,nombres,ubicar');
    const ids = new Set();
    M.orden.forEach(m => {
      t.ok(M.mazos[m].cartas.length >= 20, 'el mazo ' + m + ' tiene muy pocas tarjetas (' + M.mazos[m].cartas.length + ')');
      M.mazos[m].cartas.forEach(c => {
        t.suave(!ids.has(c.id), 'id repetido: ' + c.id); ids.add(c.id);
        t.suave(c.mazo === m, c.id + ' en el mazo equivocado');
        t.suave(c.item && c.fr && Array.isArray(c.re) && c.re.length && c.etq, c.id + ' incompleta');
      });
    });
    t.info(M.orden.map(m => m + ' ' + M.mazos[m].cartas.length).join(' · ') + ' = ' + ids.size);
  });

  t('tarjetas: oxidación sale de RQUI_CAT.elementos.ox (todos los comunes con estado distinto de 0)', () => {
    const M = mazos(), EL = ctx.W.RQUI_CAT.elementos;
    const esperados = Object.keys(EL).filter(s => EL[s].comun && (EL[s].ox || []).some(v => v !== 0));
    t.igual(M.mazos.oxidacion.cartas.length, esperados.length, 'una tarjeta por elemento común');
    M.mazos.oxidacion.cartas.forEach(c => {
      const sym = c.item, ox = EL[sym].ox.filter(v => v !== 0);
      const nums = (c.re[0].match(/\$[+-]\d+\$/g) || []).map(x => parseInt(x.slice(1, -1), 10)).sort((a, b) => a - b);
      t.suave(nums.join() === ox.slice().sort((a, b) => a - b).join(), sym + ': estados ' + nums + ' ≠ catálogo ' + ox);
      t.suave(c.fr.includes('\\ce{' + sym + '}') && c.fr.includes(EL[sym].nombre), sym + ': el enunciado no trae símbolo y nombre');
    });
  });

  t('tarjetas: ubicar coincide con grupo y período del catálogo y solo usa elementos "ubicar"', () => {
    const M = mazos(), EL = ctx.W.RQUI_CAT.elementos;
    const ub = Object.keys(EL).filter(s => EL[s].ubicar);
    const directas = M.mazos.ubicar.cartas.filter(c => c.dir === 'el2lugar'), inversas = M.mazos.ubicar.cartas.filter(c => c.dir === 'lugar2el');
    t.igual(directas.length, ub.length, 'una directa por elemento ubicable');
    directas.forEach(c => {
      const e = EL[c.item];
      t.suave(e.ubicar === true, c.item + ' no es ubicable');
      t.suave(c.re[0].includes('rupo ' + e.grupo) && c.re[0].includes('período ' + e.periodo), c.item + ': respuesta ' + c.re[0]);
    });
    inversas.forEach(c => {
      const e = EL[c.item], m = c.fr.match(/grupo (\d+) y el período (\d+)/);
      t.suave(m && +m[1] === e.grupo && +m[2] === e.periodo, c.item + ': enunciado inverso ' + c.fr);
      const otros = ub.filter(s => EL[s].grupo === e.grupo && EL[s].periodo === e.periodo);
      t.suave(otros.length === 1, c.item + ': la pregunta inversa no tiene respuesta única');
    });
    t.ok(inversas.length >= ub.length - 2, 'faltan tarjetas inversas');
  });

  t('tarjetas: iones y nombres coinciden con RQUI.nom (ida y vuelta) y no hay preguntas ambiguas', () => {
    const M = mazos(), N = ctx.W.RQUI.nom, mal = [];
    const sistemaDe = id => id.split(':').slice(2, -1);
    let n2f = 0, f2n = 0;
    M.mazos.iones.cartas.forEach(c => {
      if (c.dir === 'f2n') {
        f2n++;
        const nom = N.nombres(c.item), todosLosNombres = Object.values(nom).filter(Boolean);
        c.re.forEach(r => { const nombre = r.split(' · ')[0]; if (!todosLosNombres.includes(nombre)) mal.push(c.id + ': "' + nombre + '" no es un nombre del catálogo'); });
      } else {
        n2f++;
        const nombre = (c.fr.match(/«(.+)»/) || [])[1], sis = c.id.split(':').pop();
        if (!nombre || N.nombres(c.item)[sis] !== nombre) mal.push(c.id + ': nombre ' + nombre + ' ≠ ' + sis);
        const quien = N.desdeNombre(nombre);
        if (quien !== c.item) mal.push(c.id + ': "' + nombre + '" lee como ' + quien);
      }
    });
    M.mazos.nombres.cartas.forEach(c => {
      const sis = c.id.split(':')[2], id = c.item;
      if (c.dir === 'f2n') {
        if (c.re[0] !== N.nombres(id)[sis]) mal.push(c.id + ': respuesta ' + c.re[0] + ' ≠ ' + N.nombres(id)[sis]);
        if (!N.coincide(id, c.re[0], sis)) mal.push(c.id + ': RQUI.nom.coincide rechaza su propia respuesta');
        if (c.fr.indexOf('\\ce{' + id + (sis === 'ac' ? '(ac)' : '') + '}') < 0) mal.push(c.id + ': enunciado sin la fórmula');
      } else {
        const nombre = (c.fr.match(/«(.+)»/) || [])[1];
        if (N.nombres(id)[sis] !== nombre) mal.push(c.id + ': nombre ' + nombre);
        if (N.desdeNombre(nombre, sis) !== id) mal.push(c.id + ': "' + nombre + '" (' + sis + ') lee como ' + N.desdeNombre(nombre, sis));
      }
    });
    t.suave(!mal.length, mal.slice(0, 6).join(' | ') + (mal.length > 6 ? ' … (' + mal.length + ')' : ''));
    t.ok(f2n > 40 && n2f > 40, 'iones: muy pocas tarjetas');
    // Los poliatómicos van primero.
    const IO = ctx.W.RQUI_CAT.iones, primeros = M.mazos.iones.cartas.slice(0, 10).map(c => c.item);
    t.suave(primeros.every(i => IO[i].poli), 'los poliatómicos deben ir primero: ' + primeros.join(' '));
    t.info('iones: ' + f2n + ' fórmula→nombre, ' + n2f + ' nombre→fórmula; nombres: ' + M.mazos.nombres.cartas.length);
  });

  t('tarjetas: cada especie del mazo existe en el catálogo (nada escrito a mano)', () => {
    const M = mazos(), CAT = ctx.W.RQUI_CAT;
    todas(M).forEach(c => {
      const ok = c.mazo === 'oxidacion' || c.mazo === 'ubicar' ? !!CAT.elementos[c.item] : c.mazo === 'iones' ? !!CAT.iones[c.item] : !!CAT.compuestos[c.item];
      t.suave(ok, c.id + ': ' + c.item + ' no está en el catálogo');
    });
    // Ningún compuesto orgánico o elemento suelto en nomenclatura.
    M.mazos.nombres.cartas.forEach(c => t.suave(CAT.compuestos[c.item].clase !== 'elemento' && CAT.compuestos[c.item].clase !== 'combustible', c.id + ' no es inorgánico'));
  });

  t('tarjetas: ninguna fórmula en texto plano y todo $...$ renderiza con KaTeX + mhchem', () => {
    const M = mazos();
    if (!ctx.mhchem) t.pendiente('falta KaTeX con mhchem');
    const plano = /[A-Z][a-z]?\d|->|\^[+-]|[₀-₉⁰-⁹⁺⁻]/;
    const mal = [];
    todas(M).forEach(c => {
      [c.fr].concat(c.re, [c.etq]).forEach(s => {
        if (String(s).split('$').length % 2 === 0) mal.push(c.id + ': $ sin cerrar en «' + s + '»');
        if (plano.test(sinMates(s))) mal.push(c.id + ': posible fórmula en texto plano en «' + s + '»');
        (String(s).match(/\$([^$]+)\$/g) || []).forEach(m => { try { ctx.katex(m.slice(1, -1)); } catch (e) { mal.push(c.id + ': no renderiza ' + m + ' (' + e.message.slice(0, 60) + ')'); } });
      });
    });
    t.suave(!mal.length, mal.slice(0, 6).join(' | ') + (mal.length > 6 ? ' … (' + mal.length + ')' : ''));
  });

  t('tarjetas: con el catálogo real, una tanda por mazo y la de hoy salen sin duplicados', () => {
    const M = mazos();
    M.orden.concat(['hoy']).forEach(m => {
      const cs = m === 'hoy' ? todas(M) : M.mazos[m].cartas;
      const s = TJ.armarSesion(cs, {}, ahoraDia(0), { max: 20, nuevas: 8, rng: lcg(3), intercalar: m === 'hoy' });
      t.igual(s.ids.length, 8, 'tanda de ' + m);
      t.igual(new Set(s.ids).size, 8);
      t.igual(new Set(s.ids.map(i => M.porId[i].mazo + '|' + M.porId[i].item)).size, 8, 'una por sustancia en ' + m);
    });
    // 'hoy' mezcla mazos al introducir nuevas.
    const s = TJ.armarSesion(todas(M), {}, ahoraDia(0), { max: 20, nuevas: 8, intercalar: true });
    t.ok(new Set(s.ids.map(i => M.porId[i].mazo)).size === 4, 'la tanda de hoy mezcla los 4 mazos');
  });

  t('tarjetas: estudiar todo el mazo de oxidación con aciertos lo deja dominado en 25 días, sin duplicados', () => {
    const M = mazos(), cs = M.mazos.oxidacion.cartas, est = {};
    for (let d = 0; d <= 60; d++) {
      const s = TJ.armarSesion(cs, est, ahoraDia(d), { max: 20, nuevas: 8 });
      t.igual(new Set(s.ids).size, s.ids.length, 'sin duplicados el día ' + d);
      s.ids.forEach(id => { est[id] = TJ.calificar(est[id], 'bien', ahoraDia(d), DD); });
    }
    const r = TJ.resumen(cs, est, ahoraDia(60), DD);
    t.igual(r.nuevas, 0); t.igual(r.dominadas, cs.length, 'todas llegaron a la caja de 14 días');
  });
};
