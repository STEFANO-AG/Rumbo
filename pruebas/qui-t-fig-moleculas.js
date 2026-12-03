/* Pruebas de las figuras de moléculas (qui-fig-moleculas.js, T07): Lewis, geometría, dipolo, FIM, cruce y redox.
 * Usan el ctx del corredor (archivos reales cargados en un vm). */
'use strict';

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
  if (/NaN|undefined|Infinity|\[object/.test(svg)) return 'valor inválido en el SVG';
  return null;
}
// Electrones dibujados dentro de cada <g class="qm-forma"> (puntos qm-e = 1; líneas de enlace qm-b = 2).
function formas(svg) {
  const out = [], re = /<g class="qm-forma[^"]*" transform="[^"]*" data-e="(\d+)">/g;
  let m;
  while ((m = re.exec(svg))) {
    let i = re.lastIndex, prof = 1;
    const tag = /<(\/?)g\b[^>]*>/g; tag.lastIndex = i;
    let t;
    while (prof && (t = tag.exec(svg))) prof += t[1] ? -1 : 1;
    const cuerpo = svg.slice(i, t.index);
    const puntos = (cuerpo.match(/<circle class="qm-e[ "]/g) || []).length, lineas = (cuerpo.match(/<line class="qm-b"/g) || []).length;
    out.push({ declarado: +m[1], dibujado: puntos + 2 * lineas });
  }
  return out;
}

module.exports = (ctx, t) => {
  const W = ctx.W, K = W && W.RFIS && W.RFIS.K;
  const hay = () => K && K.lewis && W.RQUI && W.RQUI.est && W.RQUI_CAT && W.RQUI_CAT.moleculas;
  const necesita = () => { if (!hay()) t.necesita('RQUI', 'RQUI.est', 'RQUI_MOL'); };
  const fig = (kind, spec, nombre) => {
    const r = K[kind](spec), e = xmlOk(r.svg);
    t.suave(!e, nombre + ': ' + e);
    t.suave(typeof r.alt === 'string' && r.alt.length > 30, nombre + ': texto alternativo');
    t.suave(r.w >= 300 && r.h > 0 && r.w < 700, nombre + ': tamaño ' + r.w + '×' + r.h);
    t.suave(!/fill="#|stroke="#|style="/.test(r.svg), nombre + ': colores fijos en el SVG (usar clases)');
    return r;
  };
  const ids = () => Object.keys(W.RQUI_CAT.moleculas);

  t('lewis: todas las especies del catálogo, electrones dibujados = catálogo', () => {
    necesita();
    ids().forEach(id => {
      const rec = W.RQUI_CAT.moleculas[id], E = W.RQUI.est.lewis(id).electrones;
      [false, true].forEach(puntos => {
        const r = fig('lewis', { id, resonancia: true, puntos }, 'lewis ' + id);
        const fs = formas(r.svg);
        t.suave(fs.length === (rec.formas ? rec.formas.length : 1), id + ': número de formas resonantes ' + fs.length);
        fs.forEach((f, k) => t.suave(f.dibujado === E && f.declarado === E, id + ' forma ' + (k + 1) + (puntos ? ' (puntos)' : '') + ': ' + f.dibujado + ' electrones dibujados, catálogo ' + E));
        if (rec.carga) t.suave(/class="qm-br"/.test(r.svg), id + ': ion entre corchetes');
        if (rec.formas && rec.formas.length > 1) t.suave((r.svg.match(/class="qm-res"/g) || []).length === rec.formas.length - 1, id + ': formas unidas por ↔');
      });
      const r1 = K.lewis({ id });
      t.suave(formas(r1.svg).length === 1, id + ': sin resonancia se dibuja una sola forma');
      const ncf = W.RQUI_CAT.moleculas[id].cf.filter(Boolean).length;
      t.suave((r1.svg.match(/qm-cf /g) || []).length === ncf, id + ': cargas formales dibujadas');
      t.suave(!/qm-cf /.test(K.lewis({ id, cf: false }).svg), id + ': cf:false oculta las cargas formales');
    });
    t.igual(K.lewis({ id: 'H2O' }).svg, K.lewis({ id: 'H2O' }).svg, 'determinista');
  });

  t('lewis: átomos e iones monoatómicos', () => {
    necesita();
    [['N', 5], ['Cl^-', 8], ['O^2-', 8], ['Na^+', 0], ['C', 4]].forEach(([id, e]) => {
      const f = formas(fig('lewis', { id }, 'lewis ' + id).svg)[0];
      t.suave(f && f.dibujado === e, id + ': ' + (f && f.dibujado) + ' electrones, esperado ' + e);
    });
    let lanza = false; try { K.lewis({ id: 'Fe' }); } catch (e) { lanza = true; }
    t.ok(lanza, 'Fe (transición) no tiene símbolo de Lewis: debe lanzar');
  });

  t('lewis iónico: transferencia con flechas curvas, electrones conservados', () => {
    necesita();
    const E = W.RQUI.est;
    ['NaCl', 'KBr', 'MgO', 'MgCl2', 'Na2O', 'CaF2', 'K2S', 'Al2O3', 'AlCl3', 'Mg3N2'].forEach(f => {
      const c = W.RQUI_CAT.compuestos[f]; if (!c || !c.iones) { t.suave(false, f + ' no está en el catálogo con iones'); return; }
      const r = fig('lewis', { ionico: f }, 'iónico ' + f), fs = formas(r.svg);
      const comp = W.RQUI.parse(f).comp, val = Object.keys(comp).reduce((s, el) => s + comp[el] * E.valencia(el), 0);
      t.suave(fs.length === 2 && fs[0].dibujado === val && fs[1].dibujado === val, f + ': electrones antes/después ' + fs.map(x => x.dibujado).join('/') + ' (esperado ' + val + ')');
      const pc = W.RQUI.parse(c.iones[0]).carga, nC = comp[Object.keys(W.RQUI.parse(c.iones[0]).comp)[0]];
      t.suave((r.svg.match(/class="qm-tr"/g) || []).length === pc * nC, f + ': una flecha curva por electrón transferido');
      t.suave(r.alt.includes(W.RQUI_MOL.uni(f)), f + ': alt con la fórmula');
    });
    t.ok(/Mg/.test(K.lewis({ ionico: { cat: 'Mg', an: 'Cl' } }).alt), 'acepta elementos sueltos');
  });

  t('geometria: todas las especies (2D, con dipolos y 3D)', () => {
    necesita();
    ids().forEach(id => {
      const rec = W.RQUI_CAT.moleculas[id];
      const r = fig('geometria', { id }, 'geometría ' + id);
      if (rec.gMol && rec.atomos.length > 2 && !rec.centros) {
        t.suave(r.svg.includes('Geometría molecular: ' + rec.gMol) && r.svg.includes('Geometría electrónica: ' + rec.gElec), id + ': nombres de geometría');
        t.suave((r.svg.match(/class="qm-lobe"/g) || []).length === rec.atomos[0].libres + (rec.atomos[0].impar || 0), id + ': un lóbulo por par libre del átomo central');
        if (rec.angulo && rec.axe !== 'AX2E3') t.suave(/class="qm-arc"/.test(r.svg), id + ': arco de ángulo');
        if (rec.angulo) t.suave(r.svg.includes('Ángulo de enlace'), id + ': ángulo rotulado');
        if (/X4|X5|X6/.test(rec.axe)) t.suave(/qm-wedge/.test(r.svg) && /qm-hash/.test(r.svg), id + ': cuñas sólida y rayada');
      }
      if (rec.centros) t.suave(rec.centros.every(c => r.svg.includes(c.gMol)), id + ': geometría de cada centro');
      const sin = K.geometria({ id, nombres: false, angulos: false });
      t.suave(!/Geometría (molecular|electrónica)|Ángulo de enlace|qm-arc/.test(sin.svg), id + ': nombres:false/angulos:false ocultan los datos');
      fig('geometria', { id, dipolos: !rec.carga }, 'geometría+dipolos ' + id);
      const r3 = fig('geometria', { id, vista3d: true }, 'geometría 3D ' + id);
      if (!rec.centros) {
        t.suave(/class="qm-3d"/.test(r3.svg), id + ': vista 3D');
        const m = r3.svg.match(/data-m3d="([^"]*)"/), json = m && m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&');
        const D = JSON.parse(json), giro = W.RQUI_MOL.render3d(D, 120, -30);
        t.suave((giro.match(/<circle/g) || []).length === rec.atomos.length && !/NaN/.test(giro), id + ': render3d girado');
      }
    });
  });

  t('geometria: ángulos de las plantillas coinciden con la geometría 3D (ligandos)', () => {
    necesita();
    ids().filter(id => { const r = W.RQUI_CAT.moleculas[id]; return r.axe && r.anguloTipo === 'ideal' && !Array.isArray(r.anguloIdeal); }).forEach(id => {
      const rec = W.RQUI_CAT.moleculas[id], D = W.RQUI_MOL.datos3D(id), c = D.a[D.c], ang = [];
      D.b.forEach(([i, j], k) => D.b.slice(k + 1).forEach(([i2, j2]) => {
        const u = D.a[j].slice(1, 4).map((v, q) => v - c[q + 1]), v = D.a[j2].slice(1, 4).map((x, q) => x - c[q + 1]);
        const cos = (u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / Math.hypot(...u) / Math.hypot(...v); ang.push(Math.acos(Math.max(-1, Math.min(1, cos))) * 180 / Math.PI);
      }));
      t.suave(ang.some(a => Math.abs(a - rec.anguloNum[0]) < 1), id + ': 3D sin el ángulo ' + rec.anguloNum[0] + ' (' + ang.map(Math.round).join(',') + ')');
    });
  });

  t('dipolo: moléculas neutras; δ+/δ−, flechas y dipolo neto según la polaridad', () => {
    necesita();
    ids().forEach(id => {
      const rec = W.RQUI_CAT.moleculas[id];
      if (rec.carga) { let l = false; try { K.dipolo({ id }); } catch (e) { l = true; } t.suave(l, id + ': un ion debe lanzar'); return; }
      const r = fig('dipolo', { id }, 'dipolo ' + id), np = rec.noPreguntar || [];
      const neto = /class="qm-net"/.test(r.svg), pol = W.RQUI.est.polaridadInfo(id).polar;
      if (!pol) t.suave(!neto, id + ': no polar sin dipolo neto');
      if (pol && !rec.centros && !np.includes('polar') && !np.includes('dipolo')) t.suave(neto, id + ': polar con dipolo neto');
      if (np.includes('dipolo')) t.suave(!/qm-dip/.test(r.svg), id + ': noPreguntar dipolo → sin sentido dibujado');
    });
    const h2o = K.dipolo({ id: 'H2O' }).svg;
    t.ok((h2o.match(/δ\+/g) || []).length === 2 && (h2o.match(/δ−/g) || []).length === 1, 'H2O: dos δ+ (H) y un δ− (O)');
  });

  t('fim: puentes de H punteados solo ENTRE moléculas y solo si hay puente de H', () => {
    necesita();
    ids().filter(id => !W.RQUI_CAT.moleculas[id].carga).forEach(id => {
      const r = fig('fim', { id, n: 3 }, 'fim ' + id), hb = [...r.svg.matchAll(/class="qm-hb" [^>]*data-a="(\d+)" data-b="(\d+)"/g)];
      const ph = W.RQUI.est.fim(id).includes('puente-h');
      t.suave(ph ? hb.length >= 1 : hb.length === 0, id + ': ' + hb.length + ' puentes de H dibujados (fim: ' + W.RQUI.est.fim(id).join(',') + ')');
      hb.forEach(m => t.suave(m[1] !== m[2], id + ': puente de H dentro de una misma molécula'));
      t.suave((r.svg.match(/class="qm-cov"/g) || []).length >= 3 * W.RQUI_CAT.moleculas[id].enlaces.length, id + ': enlaces covalentes continuos');
    });
    const w = K.fim({ id: 'H2O', n: 3 }).svg;
    t.ok((w.match(/class="qm-hb"[^>]*data-a/g) || []).length === 2, 'agua ×3: dos puentes de H');
    t.ok(/class="qm-hb"[^>]*data-a/.test(K.fim({ id: 'CH3OH', otro: 'H2O', n: 4 }).svg), 'metanol con agua: puentes de H');
    t.ok(!/class="qm-hb"[^>]*data-a/.test(K.fim({ id: 'CH4', otro: 'HCl' }).svg), 'CH4 con HCl: sin puentes de H');
    ['Na^+', 'Cl^-', 'NH4^+', 'NO3^-'].forEach(id => { const r = fig('fim', { id }, 'ion-dipolo ' + id); t.suave((r.svg.match(/class="qm-idl"[^>]*data-i/g) || []).length === 4, id + ': 4 atracciones ion-dipolo'); });
  });

  t('cruce: intercambio de cargas y fórmula final', () => {
    necesita();
    [['Fe^3+', 'O^2-', 'Fe₂O₃'], ['Ca^2+', 'O^2-', 'CaO'], ['Na^+', 'Cl^-', 'NaCl'], ['Al^3+', 'SO4^2-', 'Al₂(SO₄)₃'], ['NH4^+', 'SO4^2-', '(NH₄)₂SO₄'], ['Ca^2+', 'NO3^-', 'Ca(NO₃)₂'], ['Pb^4+', 'O^2-', 'PbO₂']].forEach(([c, a, f]) => {
      if (!W.RQUI_CAT.iones[c] || !W.RQUI_CAT.iones[a]) return;
      const r = fig('cruce', { cat: c, an: a }, 'cruce ' + c + ' ' + a);
      t.suave(r.alt.endsWith('Fórmula: ' + f + '.'), c + ' + ' + a + ': ' + r.alt);
      t.suave(/qm-crp/.test(r.svg) && /qm-crn/.test(r.svg), c + ' + ' + a + ': flechas cruzadas');
    });
    let l = false; try { K.cruce({ cat: 'O^2-', an: 'Fe^3+' }); } catch (e) { l = true; }
    t.ok(l, 'cargas invertidas: lanza');
  });

  t('redox: todas las reacciones con datos redox', () => {
    necesita();
    const rxs = W.RQUI_CAT.reacciones;
    let n = 0;
    Object.keys(rxs).forEach(k => {
      const rx = rxs[k];
      if (!rx.redox) { let l = false; try { K.redox({ rx: k }); } catch (e) { l = true; } t.suave(l, k + ': sin datos redox debe lanzar'); return; }
      n++;
      const r = fig('redox', { rx: k }, 'redox ' + k), R = W.RQUI.redox(k);
      // el cálculo del motor coincide con el catálogo
      t.suave(R.oxidaciones.some(o => o.el === rx.redox.oxida.el && o.de === rx.redox.oxida.de && o.a === rx.redox.oxida.a && o.sp === rx.redox.oxida.sp), k + ': oxidación distinta del catálogo');
      t.suave(R.reducciones.some(o => o.el === rx.redox.reduce.el && o.de === rx.redox.reduce.de && o.a === rx.redox.reduce.a && o.sp === rx.redox.reduce.sp), k + ': reducción distinta del catálogo');
      t.suave(R.e === rx.redox.e, k + ': electrones ' + R.e + ' vs catálogo ' + rx.redox.e);
      ['se oxida', 'se reduce', 'agente', 'reductor', 'oxidante', 'e⁻'].forEach(p => t.suave(r.svg.includes(p), k + ': falta "' + p + '"'));
      // un número de oxidación sobre cada aparición de cada elemento
      const ap = W.RQUI.especiesRx(k).reduce((s, sp) => s + (sp.id.replace(/\^.*$/, '').match(/[A-Z]/g) || []).length, 0);
      t.suave(r.nOx === ap && (r.svg.match(/qm-oxn/g) || []).length === ap, k + ': ' + r.nOx + ' números de oxidación para ' + ap + ' elementos escritos');
      t.suave((r.svg.match(/qm-brk qm-ox/g) || []).length >= 1 && (r.svg.match(/qm-brk qm-red/g) || []).length >= 1, k + ': flechas de pérdida y ganancia');
    });
    t.ok(n >= 30, 'reacciones redox dibujadas: ' + n);
    t.igual(W.RQUI_MOL.oxPorAparicion('NH4NO3').join(','), '-3,1,5,-2', 'NH4NO3: N −3 y N +5 separados');
  });

  t('RFIS.fig integra las figuras de moléculas (figure + svg + aria-label)', () => {
    necesita();
    [{ kind: 'lewis', id: 'H2O' }, { kind: 'geometria', id: 'CH4' }, { kind: 'dipolo', id: 'NH3' }, { kind: 'fim', id: 'H2O' }, { kind: 'cruce', cat: 'Fe^3+', an: 'O^2-' }, { kind: 'redox', rx: 'zn-cuso4' }, { kind: 'lewis', ionico: 'NaCl' }].forEach(s => {
      const h = W.RFIS.fig(s);
      t.suave(/^<figure class="fig"><svg viewBox="0 0 \d+ \d+" role="img" aria-label="[^"]{30,}"/.test(h), s.kind + ': ' + h.slice(0, 120));
    });
  });
};
