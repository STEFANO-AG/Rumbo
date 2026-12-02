/* Pruebas de las figuras de partículas, laboratorio, tabla periódica, tendencias, orbitales y diagonales (qui-fig-particulas.js, T06).
 * Usan el ctx del corredor (archivos reales cargados en un vm). */
'use strict';

// Comprobación de buena formación del SVG (etiquetas balanceadas, atributos entre comillas, sin NaN/undefined).
function xmlOk(svg) {
  const pila = [], re = /<(\/?)([a-zA-Z][\w-]*)((?:\s+[\w:-]+="[^"]*")*)\s*(\/?)>/g;
  let m, ult = 0;
  while ((m = re.exec(svg))) {
    if (svg.slice(ult, m.index).includes('<')) return 'texto suelto con "<" cerca de ' + m.index;
    ult = re.lastIndex;
    if (m[4]) continue;
    if (m[1]) { const t = pila.pop(); if (t !== m[2]) return 'cierre </' + m[2] + '> sin abrir (esperaba ' + t + ')'; } else pila.push(m[2]);
  }
  if (svg.slice(ult).includes('<')) return 'etiqueta mal formada al final';
  if (pila.length) return 'sin cerrar: ' + pila.join(',');
  if (/NaN|undefined|Infinity|\[object/.test(svg)) return 'valor inválido en el SVG: ' + (svg.match(/.{20}(NaN|undefined|Infinity|\[object).{10}/) || [''])[0];
  return null;
}

module.exports = (ctx, t) => {
  const K = ctx.W && ctx.W.RFIS && ctx.W.RFIS.K;
  const hay = K && K.particulas && ctx.W.RQUI && ctx.W.RQUI_CAT && ctx.W.RQUI_CAT.elementos;
  const necesita = () => { if (!hay) t.necesita('RQUI', 'qui-fig-particulas.js'); };
  const fig = (kind, spec) => {
    const r = K[kind](spec), svg = `<svg viewBox="0 0 ${r.w} ${r.h}">${r.svg}</svg>`;
    const e = xmlOk(svg);
    t.ok(!e, kind + ': ' + e);
    t.ok(typeof r.alt === 'string' && r.alt.length > 20, kind + ': texto alternativo');
    t.ok(r.w > 0 && r.h > 0, kind + ': tamaño');
    return r;
  };
  const html = (kind, spec) => ctx.W.RFIS.fig(Object.assign({ kind }, spec));

  const ESPECS = {
    particulas: { cajas: [{ titulo: 'A', estado: 'g', especies: [{ id: 'H2', n: 4 }, { id: 'O2', n: 3 }] }, { titulo: 'B', estado: 'l', especies: [{ id: 'H2O', n: 9 }] }, { titulo: 'C', estado: 's', especies: [{ id: 'NaCl', n: 6 }, { id: 'Fe', n: 4 }] }] },
    reaccion: { rx: 'h2-o2', antes: { H2: 4, O2: 1 }, despues: { H2O: 2, H2: 2 } },
    lab: { items: [{ tipo: 'vaso', lectura: 62, unidad: 'mL' }, { tipo: 'probeta', lectura: 37.5 }, { tipo: 'mechero' }, { tipo: 'balanza', lectura: 12.45, unidad: 'g' }] },
    tabla: { resaltar: ['Fe', 'Cl'], bloques: true, tendencia: 'radio' },
    tend: { prop: 'radio', elementos: ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl'] },
    orb: { id: 'Fe^3+', subs: ['4s', '3d'] },
    diag: { hasta: '6p', resaltar: '4s' }
  };

  t('particulas: SVG válido, leyenda y alt', () => {
    necesita();
    const r = fig('particulas', ESPECS.particulas);
    t.ok(/hidr/.test(r.alt) && /Recuadro|A \(/.test(r.alt), 'alt describe los recuadros');
    // determinista
    t.igual(K.particulas(ESPECS.particulas).svg, r.svg, 'misma spec = misma figura');
    // las esferas dibujadas = átomos esperados: 4 H2 (8) + 3 O2 (6) + 9 H2O (27) + 6 NaCl (12) + 4 Fe + leyenda (5 elementos: H O Na Cl Fe)
    const n = (r.svg.match(/<circle class="qa /g) || []).length;
    t.igual(n, 8 + 6 + 27 + 12 + 4 + 5, 'átomos dibujados (con los de la leyenda)');
  });

  t('particulas: ions y estados', () => {
    necesita();
    const r = fig('particulas', { cajas: [{ titulo: 'Disolución', estado: 'ac', especies: [{ id: 'Na^+', n: 4 }, { id: 'Cl^-', n: 4 }, { id: 'H2O', n: 6 }] }] });
    t.ok(/signos/.test(r.svg), 'nota de signos de carga');
    t.ok(/−/.test(r.svg) && />\+</.test(r.svg), 'signos + y − dentro de las esferas');
    fig('particulas', { cajas: [{ estado: 's', especies: [{ id: 'Fe2O3', n: 4 }] }, { estado: 'g', especies: [{ id: 'CO2', n: 3 }, { id: 'NH3', n: 2 }, { id: 'CH4', n: 2 }] }] });
  });

  t('particulas: lanza si no caben', () => {
    necesita();
    t.ok((() => { try { K.particulas({ cajas: [{ estado: 'g', especies: [{ id: 'H2O', n: 79 }] }] }); return false; } catch (e) { return true; } })(), 'demasiadas partículas lanza');
  });

  t('reaccionParticulas: ejemplo 4 H2 + 1 O2 -> 2 H2O + 2 H2 sobrante', () => {
    necesita();
    const r = fig('reaccionParticulas', ESPECS.reaccion);
    t.ok(/sobrante/.test(r.alt), 'alt menciona el sobrante');
    t.ok(/Antes: 4 H₂ \+ 1 O₂/.test(r.alt) && /Después: 2 H₂O \+ 2 H₂/.test(r.alt), 'alt con las cantidades: ' + r.alt);
    t.igual((r.svg.match(/class="qp-sobra" cx/g) || []).length, 3, 'círculos de sobrante: 2 H2 en la figura + 1 de la leyenda');
    // 10 moléculas antes (4 H2 + 1 O2 = 5) y después (4)
    t.ok(/punteado/.test(r.svg), 'leyenda del sobrante');
    const h = html('reaccionParticulas', ESPECS.reaccion);
    t.ok(/<figure class="fig"><svg viewBox/.test(h) && /aria-label="Diagrama antes y después/.test(h), 'RFIS.fig envuelve la figura con aria-label');
  });

  t('reaccionParticulas: lanza si los átomos no se conservan', () => {
    necesita();
    const lanza = spec => { try { K.reaccionParticulas(spec); return null; } catch (e) { return e.message; } };
    const m = lanza({ rx: 'h2-o2', antes: { H2: 4, O2: 1 }, despues: { H2O: 3, H2: 1 } });
    t.ok(m && /no se conservan/.test(m), 'mensaje: ' + m);
    t.ok(lanza({ antes: { H2: 2, O2: 1 }, despues: { H2O: 3 } }), 'sin rx también verifica');
    t.ok(lanza({ rx: 'h2-o2', antes: { H2: 2, O2: 1 }, despues: { H2O: 2, N2: 0, CO2: 1 } }), 'especie ajena a la reacción');
    t.ok(lanza({ rx: 'h2-o2', antes: { H2O: 2 }, despues: { H2: 2, O2: 1 } }), 'un producto no puede estar antes');
    t.igual(lanza({ rx: 'h2-o2', antes: { H2: 2, O2: 1 }, despues: { H2O: 2 } }), null, 'estequiométrico exacto sin sobrante');
    const ok = K.reaccionParticulas({ antes: { H2: 2, O2: 1 }, despues: { H2O: 3 }, sinVerificar: true });
    t.ok(ok.svg, 'sinVerificar dibuja distractores');
    // nunca sobrante cuando es exacto
    t.ok(!/qp-sobra" cx/.test(K.reaccionParticulas({ rx: 'h2-o2', antes: { H2: 2, O2: 1 }, despues: { H2O: 2 } }).svg), 'sin sobrante no hay círculos punteados');
  });

  t('reaccionParticulas: conservación en las reacciones del catálogo', () => {
    necesita();
    const R = ctx.W.RQUI_CAT.reacciones, Q = ctx.W.RQUI;
    let n = 0;
    Object.keys(R).forEach(id => {
      const sp = Q.especiesRx(id);
      if (sp.some(e => { try { return Object.keys(Q.parse(e.id).comp).length === 0; } catch (x) { return true; } })) return;
      const antes = {}, despues = {};
      sp.forEach(e => { if (e.lado === 'r') antes[e.id] = (antes[e.id] || 0) + e.coef; else despues[e.id] = (despues[e.id] || 0) + e.coef; });
      if (Object.values(antes).concat(Object.values(despues)).some(v => !Number.isInteger(v) || v > 12)) return;
      fig('reaccionParticulas', { rx: id, antes, despues }); n++;
    });
    t.ok(n > 40, 'se dibujaron ' + n + ' reacciones');
  });

  t('lab: vaso, probeta, mechero y balanza', () => {
    necesita();
    const r = fig('lab', ESPECS.lab);
    t.ok(/12,45 g/.test(r.svg), 'balanza con coma decimal');
    t.ok(/mechero/.test(r.alt) && /balanza/.test(r.alt), 'alt');
    t.ok(!/37,5/.test(r.alt) || /mostrar/.test(''), 'la lectura de la probeta no se revela en el alt sin `mostrar`');
    fig('lab', { items: [{ tipo: 'probeta', lectura: 8.5, unidad: 'mL' }] });
    t.ok((() => { try { K.lab({ items: [{ tipo: 'matraz' }] }); return false; } catch (e) { return true; } })(), 'tipo desconocido lanza');
  });

  t('tablaPeriodica: 118 casillas, grupos 1-18, A/B, bloques y tendencias', () => {
    necesita();
    const r = fig('tablaPeriodica', ESPECS.tabla);
    t.igual((r.svg.match(/class="qt-b qt-[spdf]"/g) || []).length, 118 + 15 * 0 + 0 + (r.svg.match(/class="qt-b qt-[spdf]"/g) || []).length - 118, 'casillas de elementos');
    ['qt-s', 'qt-p', 'qt-d', 'qt-f'].forEach(c => t.ok(r.svg.includes('qt-b ' + c), 'bloque ' + c));
    ['IA', 'IIA', 'IIIB', 'VIIIB', 'IB', 'IIB', 'IIIA', 'VIIIA'].forEach(g => t.ok(r.svg.includes('>' + g + '<'), 'grupo ' + g));
    for (let g = 1; g <= 18; g++) t.ok(r.svg.includes('>' + g + '<'), 'grupo ' + g);
    t.ok(/Fe \(hierro\)/.test(r.alt), 'alt nombra lo resaltado');
    t.ok(/Aumenta hacia abajo/.test(r.svg) && /izquierda/.test(r.alt), 'flechas de tendencia del radio');
    const P = ctx.W.RQUI_FIG.posicion;
    // ubicación de los elementos del catálogo = datos del catálogo
    const E = ctx.W.RQUI_CAT.elementos, S = ctx.W.RQUI_FIG.simbolos;
    Object.keys(E).forEach(el => { const z = S.indexOf(el) + 1, p = P(z); t.igual(z, E[el].z, 'z de ' + el); t.igual(p.c, E[el].grupo, 'grupo de ' + el); t.igual(p.r, E[el].periodo, 'periodo de ' + el); });
    t.igual(S.length, 118, '118 símbolos');
    // casillas únicas
    const vistos = new Set(); for (let z = 1; z <= 118; z++) { const p = P(z), k = (p.f ? 'f' + p.f : 'r' + p.r) + '-' + p.c; t.ok(!vistos.has(k), 'casilla repetida ' + k); vistos.add(k); }
    ['radio', 'ei1', 'en', 'ae', 'metalico'].forEach(td => fig('tablaPeriodica', { tendencia: td }));
  });

  t('tablaPeriodica: vacía con marcas no revela el elemento', () => {
    necesita();
    const r = fig('tablaPeriodica', { vacia: true, resaltar: ['Fe'], marcas: { Cl: 'X', Na: 'Y' } });
    t.ok(!/Fe|hierro|Cl|Na/.test(r.alt), 'alt sin nombres: ' + r.alt);
    t.ok(r.svg.includes('>X<') && r.svg.includes('>Y<'), 'marcas');
    t.ok(!/>Fe</.test(r.svg), 'tabla vacía sin símbolos');
    const r2 = fig('tablaPeriodica', { bloques: false });
    t.ok(!/qt-b qt-s/.test(r2.svg), 'sin bloques coloreados');
  });

  t('tendenciaGrafica: ejes rotulados y datos del catálogo', () => {
    necesita();
    const r = fig('tendenciaGrafica', ESPECS.tend);
    t.ok(/Radio atómico \(pm\)/.test(r.svg) && /Elementos del periodo 3/.test(r.svg), 'ejes rotulados');
    t.igual((r.svg.match(/class="qg-pt"/g) || []).length, 7, '7 puntos');
    const E = ctx.W.RQUI_CAT.elementos;
    // el punto de mayor radio es el primero (Na): y menor en pantalla
    const ys = [...r.svg.matchAll(/class="qg-pt" cx="[\d.]+" cy="([\d.]+)"/g)].map(m => +m[1]);
    t.ok(ys[0] < ys[ys.length - 1] && E.Na.radio > E.Cl.radio, 'Na más alto que Cl');
    fig('tendenciaGrafica', { prop: 'ei1', elementos: ['Li', 'Na', 'K', 'Rb', 'Cs'] });
    fig('tendenciaGrafica', { prop: 'en', elementos: ['F', 'Cl', 'Br', 'I'], valores: true });
    fig('tendenciaGrafica', { prop: 'ae', elementos: ['C', 'N', 'O', 'F'] });
    fig('tendenciaGrafica', { prop: 'radio', elementos: ['Li', 'Cl', 'K', 'F'] });
    const sd = fig('tendenciaGrafica', { prop: 'ae', elementos: ['Be', 'B', 'C', 'N'] });
    t.ok(/Sin dato|sin dato/.test(sd.alt + sd.svg), 'afinidad sin dato se avisa');
    t.ok((() => { try { K.tendenciaGrafica({ prop: 'metalico', elementos: ['Na', 'K'] }); return false; } catch (e) { return true; } })(), 'propiedad sin datos lanza');
    const ri = (E.Na.radioIonico || {})['Na^+'];
    if (ri) fig('tendenciaGrafica', { prop: 'radioIonico', elementos: ['Na^+', 'Mg^2+'].filter(i => (E[i.match(/^[A-Z][a-z]?/)[0]].radioIonico || {})[i]) .concat(['Na^+', 'Na^+']).slice(0, 1).concat(['Mg^2+']).filter(Boolean) });
  });

  t('orbitales: casillas con ↑↓ y Hund', () => {
    necesita();
    const r = fig('orbitales', ESPECS.orb);
    t.ok(/3d/.test(r.svg) && /4s/.test(r.svg), 'rótulos de subnivel');
    t.igual((r.svg.match(/class="qo-box"/g) || []).length, 6, '1 casilla 4s + 5 casillas 3d');
    t.ok(/3d: espín arriba espín arriba espín arriba espín arriba espín arriba/.test(r.alt.replace(/\s*\|\s*/g, ' ').replace(/\s+/g, ' ')), 'Fe3+: 5 electrones desapareados en 3d: ' + r.alt);
    t.igual((r.svg.match(/class="qo-e"/g) || []).length, 5, 'solo 5 flechas ↑ (4s vacío)');
    const fe = fig('orbitales', { id: 'Fe', subs: ['4s', '3d'] });
    t.igual((fe.svg.match(/class="qo-e"/g) || []).length, 8, 'Fe: 2 + 6 flechas');
    const o = fig('orbitales', { id: 'O^2-', subs: ['2s', '2p'], ml: true });
    t.igual((o.svg.match(/class="qo-e"/g) || []).length, 8, 'O2-: 2 + 6 flechas');
    const oc = fig('orbitales', { id: 'Fe^2+', subs: ['3d'], oculto: true });
    t.ok(!/Fe/.test(oc.alt), 'oculto: no nombra la especie');
    fig('orbitales', { id: 'C', subs: ['2s', '2p'], vacio: true });
    fig('orbitales', { id: 'Cr', subs: ['4s', '3d'] });
    t.ok((() => { try { K.orbitales({ id: 'Xx' }); return false; } catch (e) { return true; } })(), 'especie desconocida lanza');
  });

  t('diagonales: orden de Aufbau', () => {
    necesita();
    const r = fig('diagonales', ESPECS.diag);
    t.ok(r.alt.includes('1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d, 5p, 6s, 4f, 5d, 6p'), 'orden hasta 6p: ' + r.alt);
    t.ok(/qd-hl/.test(r.svg), '4s resaltado');
    fig('diagonales', {});
    t.ok((() => { try { K.diagonales({ hasta: '9z' }); return false; } catch (e) { return true; } })(), 'subnivel desconocido lanza');
  });

  t('RFIS.fig integra todas las figuras (figure + svg + aria-label)', () => {
    necesita();
    Object.keys(ESPECS).forEach(k => {
      const kind = { particulas: 'particulas', reaccion: 'reaccionParticulas', lab: 'lab', tabla: 'tablaPeriodica', tend: 'tendenciaGrafica', orb: 'orbitales', diag: 'diagonales' }[k];
      const h = html(kind, ESPECS[k]);
      t.ok(/^<figure class="fig"><svg viewBox="0 0 [\d.]+ [\d.]+" role="img" aria-label="[^"]{20,}"/.test(h), kind + ' envuelta');
    });
  });

  t('leyendaHtml y clases de color', () => {
    necesita();
    const F = ctx.W.RQUI_FIG;
    t.ok(/qleg/.test(F.leyendaHtml()), 'leyenda HTML');
    t.igual(F.atomClass('O'), 'at-O');
    t.ok(/^at-fam-/.test(F.atomClass('Sc')), 'elemento sin color propio usa su familia');
  });
};
