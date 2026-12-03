/* Rumbo · pruebas de Química · estructura (qui-estructura.js, diseño §4.3 y §11).
 *   node pruebas/qui-pruebas.js estructura
 * Usa el catálogo real (qui-cat-elementos.js, qui-cat-moleculas.js) y el temario real (convenciones).
 */
'use strict';
module.exports = (ctx, t) => {
  const W = ctx.W;
  const E = () => W.RQUI.est;
  const CAT = () => W.RQUI_CAT;
  const els = () => Object.keys(CAT().elementos);
  const mols = () => Object.keys(CAT().moleculas);
  // Normaliza la notación del catálogo ('[Ar] 4s^{1}\\,3d^{5}') a la de configTex ('[\\mathrm{Ar}]\\,4s^{1}\\,3d^{5}').
  const normCat = s => s.replace(/^\[([A-Za-z]+)\]\s*/, '[\\mathrm{$1}]\\,');
  const conConv = (conv, fn) => {
    const T = W.RUMBO_TEMARIO_QUI, prev = T.convenciones;
    T.convenciones = Object.assign({}, prev, conv);
    try { return fn(); } finally { T.convenciones = prev; }
  };
  const nec = () => t.necesita('RQUI.est', 'RQUI_CAT.elementos', 'RUMBO_TEMARIO_QUI');

  t('aufbau: orden de las diagonales', () => {
    nec();
    t.igual(E().aufbau().slice(0, 19).join(' '), '1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p');
  });

  t('configuración calculada = catálogo (completa y abreviada) para todos los elementos', () => {
    nec();
    for (const el of els()) {
      const r = CAT().elementos[el];
      t.suave(E().configTex(el) === r.configCompleta, el + ': completa ' + E().configTex(el) + ' ≠ ' + r.configCompleta);
      t.suave(E().configTex(el, { abreviada: true }) === normCat(r.config), el + ': abreviada ' + E().configTex(el, { abreviada: true }) + ' ≠ ' + r.config);
      t.suave(E().mismaConfig(el, r.config) && E().mismaConfig(el, r.configCompleta), el + ': leerConfig del catálogo no coincide');
      const exc = E().EXCEPCIONES.includes(r.z);
      t.suave(exc === (r.configExcepcion != null), el + ': configExcepcion ' + r.configExcepcion + ' y la tabla de excepciones dice ' + exc);
      if (r.configExcepcion) t.suave(E().configTex(el, { abreviada: true }) === normCat(r.configExcepcion), el + ': excepción distinta');
      t.suave(E().electrones(el) === r.z, el + ': electrones');
    }
  });

  t('configuración por Z (1–36) = catálogo; Cr y Cu con su excepción', () => {
    nec();
    const porZ = {}; els().forEach(k => { porZ[CAT().elementos[k].z] = k; });
    for (let z = 1; z <= 36; z++) {
      t.ok(porZ[z], 'falta en el catálogo el elemento Z = ' + z);
      t.suave(E().configTex(E().configZ(z)) === CAT().elementos[porZ[z]].configCompleta, 'Z = ' + z);
    }
    t.igual(E().configTex('Cr', { abreviada: true }), '[\\mathrm{Ar}]\\,4s^{1}\\,3d^{5}');
    t.igual(E().configTex('Cu', { abreviada: true }), '[\\mathrm{Ar}]\\,4s^{1}\\,3d^{10}');
    t.igual(E().configTex('Fe', { abreviada: true, orden: 'n' }), '[\\mathrm{Ar}]\\,3d^{6}\\,4s^{2}');
  });

  t('iones: 4s antes que 3d, aniones y representativos', () => {
    nec();
    const casos = {
      'Fe^2+': '[Ar] 3d6', 'Fe^3+': '[Ar] 3d5', 'Cu^+': '[Ar] 3d10', 'Cu^2+': '[Ar] 3d9', 'Zn^2+': '[Ar] 3d10',
      'Cr^3+': '[Ar] 3d3', 'Mn^2+': '[Ar] 3d5', 'Mn^4+': '[Ar] 3d3', 'Co^2+': '[Ar] 3d7', 'Co^3+': '[Ar] 3d6', 'Ni^2+': '[Ar] 3d8',
      'Ni^3+': '[Ar] 3d7', 'Ag^+': '[Kr] 4d10', 'Sn^2+': '[Kr] 5s2 4d10', 'Sn^4+': '[Kr] 4d10', 'Pb^2+': '[Xe] 6s2 4f14 5d10',
      'Pb^4+': '[Xe] 4f14 5d10', 'Hg^2+': '[Xe] 4f14 5d10', 'Na^+': '1s2 2s2 2p6', 'Al^3+': '[He] 2s2 2p6', 'Cl^-': '[Ar]',
      'O^2-': '[Ne]', 'N^3-': '[Ne]', 'S^2-': '[Ar]', 'H^-': '1s2', 'Ca^2+': '[Ar]', 'K^+': '[Ar]', 'Br^-': '[Kr]', 'I^-': '[Xe]'
    };
    for (const id in casos) t.suave(E().mismaConfig(id, casos[id]), id + ': salió ' + E().configTex(id, { abreviada: true }) + ' y debe ser ' + casos[id]);
    t.igual(E().configTex('Fe^3+', { abreviada: true }), '[\\mathrm{Ar}]\\,3d^{5}');
    t.igual(E().configTex('Na^+', { abreviada: true }), '[\\mathrm{He}]\\,2s^{2}\\,2p^{6}');
    t.igual(E().isoelectronico('Na^+'), 'Ne');
    t.igual(E().isoelectronico('Fe^3+'), null);
    // Todos los iones monoatómicos del catálogo
    for (const id of Object.keys(CAT().iones || {})) {
      if (!/^[A-Z][a-z]?\^\d*[+-]$/.test(id)) continue;
      const s = E().especie(id);
      t.suave(E().config(id).reduce((x, o) => x + o.e, 0) === s.electrones, id + ': número de electrones');
    }
    t.ok(E().config('H^+').length === 0, 'H+ sin electrones');
  });

  t('magnetismo y electrones desapareados', () => {
    nec();
    const casos = { 'Fe^3+': 5, 'Fe^2+': 4, 'Zn^2+': 0, 'Cu^+': 0, 'Cu^2+': 1, O: 2, N: 3, Cr: 6, Cu: 1, 'Mn^2+': 5, Ne: 0, Ca: 0, C: 2, 'Cr^3+': 3 };
    for (const id in casos) {
      t.suave(E().desapareados(id) === casos[id], id + ': desapareados ' + E().desapareados(id));
      t.suave(E().magnetismo(id) === (casos[id] ? 'paramagnético' : 'diamagnético'), id + ': magnetismo');
    }
  });

  t('electrones de valencia = eValencia del catálogo', () => {
    nec();
    for (const el of els()) t.suave(E().valencia(el) === CAT().elementos[el].eValencia, el + ': ' + E().valencia(el) + ' ≠ ' + CAT().elementos[el].eValencia);
  });

  t('ubicación desde la configuración y viceversa = catálogo', () => {
    nec();
    for (const el of els()) {
      const r = CAT().elementos[el], u = E().ubicar(el);
      ['grupo', 'grupoAB', 'periodo', 'bloque'].forEach(k => t.suave(u[k] === r[k], el + ': ' + k + ' ' + u[k] + ' ≠ ' + r[k]));
      const uc = E().ubicar(r.config);
      t.suave(uc.grupo === r.grupo && uc.periodo === r.periodo && uc.fundamental, el + ': ubicar desde su configuración');
      t.suave(E().desdeUbicacion({ periodo: r.periodo, grupo: r.grupo }) === el, el + ': desdeUbicacion');
    }
    const u = E().ubicar('[Ar] 4s2 3d6');
    t.ok(u.grupo === 8 && u.periodo === 4 && u.bloque === 'd' && u.z === 26, 'ubicar texto escrito por el usuario');
    t.ok(E().leerConfig('1s²2s²2p⁶3s¹').length === 4, 'superíndices Unicode');
    t.ok(E().leerConfig('4s23d6') && E().mismaConfig('4s23d6', '4s2 3d6'), 'dígitos pegados');
    t.ok(E().leerConfig('1s3') === null && E().leerConfig('hola') === null && E().leerConfig('2s2 2s2') === null, 'configuraciones inválidas');
  });

  t('números cuánticos: dependen solo de la convención declarada', () => {
    nec();
    const c = W.RUMBO_TEMARIO_QUI.convenciones;
    t.ok(c && c.espinPrimerElectron && c.ordenMl, 'el temario declara espinPrimerElectron y ordenMl');
    const q = id => { const r = E().cuanticos(id); return [r.n, r.l, r.ml, r.ms].join(','); };
    const decl = { espinPrimerElectron: '+1/2', ordenMl: 'de -l a +l' };
    conConv(decl, () => {
      t.igual(q('O'), '2,1,-1,-0.5', 'O'); t.igual(q('N'), '2,1,1,0.5', 'N'); t.igual(q('Fe'), '3,2,-2,-0.5', 'Fe');
      t.igual(q('Cl'), '3,1,0,-0.5', 'Cl'); t.igual(q('Na'), '3,0,0,0.5', 'Na'); t.igual(q('Zn'), '3,2,2,-0.5', 'Zn');
      t.igual(E().cuanticosTex(E().cuanticos('Ga')), '(n,\\ l,\\ m_l,\\ m_s)=(4,\\ 1,\\ -1,\\ +\\tfrac{1}{2})');
      t.igual(E().desdeCuanticos({ n: 3, l: 2, ml: -2, ms: -0.5 }), 'Fe');
      t.ok(/m_l = -l/.test(E().convTex()), 'el texto de la convención la declara');
    });
    conConv({ espinPrimerElectron: '-1/2', ordenMl: 'de +l a -l' }, () => {
      t.igual(q('O'), '2,1,1,0.5', 'O con la convención opuesta'); t.igual(q('N'), '2,1,-1,-0.5', 'N con la convención opuesta');
      t.igual(JSON.stringify(E().orbitales('N', ['2p'])[0].cajas), '[["↓"],["↓"],["↓"]]');
    });
    conConv({ espinPrimerElectron: undefined }, () => {
      let lanzo = false; try { E().cuanticos('O'); } catch (e) { lanzo = true; }
      t.ok(lanzo, 'sin convención declarada debe lanzar');
    });
    ['Cr', 'Cu', 'Ag', 'Au', 'Fe^2+'].forEach(id => {
      let lanzo = false; try { E().cuanticos(id); } catch (e) { lanzo = true; }
      t.suave(lanzo && !E().preguntable(id, 'cuanticos'), id + ': el electrón diferencial no debe definirse');
    });
    // invariancia: con la misma convención, n y l no cambian y cada elemento sin excepción tiene números distintos
    const vistos = new Set();
    els().filter(k => E().preguntable(k, 'cuanticos')).forEach(k => conConv(decl, () => { const s = q(k); t.suave(!vistos.has(s), 'repetido ' + k); vistos.add(s); }));
  });

  t('diagramas de orbitales: Hund, Pauli y revisión', () => {
    nec();
    conConv({ espinPrimerElectron: '+1/2', ordenMl: 'de -l a +l' }, () => {
      t.igual(JSON.stringify(E().orbitales('Fe^3+').map(x => x.cajas)), '[[["↑"],["↑"],["↑"],["↑"],["↑"]]]');
      t.igual(JSON.stringify(E().orbitales('O', ['2p'])[0].cajas), '[["↑","↓"],["↑"],["↑"]]');
      t.igual(E().orbitales('Fe^3+', ['4s', '3d'])[0].e, 0);
      const ok = E().orbitales('C', ['2p']);
      t.ok(E().revisarOrbitales('C', ok).ok, 'acepta el correcto');
      t.igual(E().revisarOrbitales('C', [{ sub: '2p', cajas: [['↑', '↓'], [], []] }]).falla, 'hund');
      t.igual(E().revisarOrbitales('C', [{ sub: '2p', cajas: [['↑'], ['↓'], []] }]).falla, 'hund');
      t.igual(E().revisarOrbitales('C', [{ sub: '2p', cajas: [['↑', '↑'], [], []] }]).mis, 'e-pauli');
      t.igual(E().revisarOrbitales('C', [{ sub: '2p', cajas: [[], ['↑'], ['↑']] }]).falla, 'convencion');
      const r = E().revisarOrbitales('Fe^2+', [{ sub: '4s', cajas: [['↑', '↓']] }, { sub: '3d', cajas: [['↑'], ['↑'], ['↑'], ['↑'], []] }]);
      t.igual(r.mis, 'm-fe2-quita-3d');
    });
  });

  t('distractores de configuración: distintos de la correcta y con mis válidos', () => {
    nec();
    const MIS = ctx.qui && ctx.qui.MIS;
    const ids = els().filter(k => E().preguntable(k, 'config')).concat(Object.keys(CAT().iones || {}).filter(id => /^[A-Z][a-z]?\^\d*[+-]$/.test(id) && E().preguntable(id, 'config')));
    for (const id of ids) for (const ab of [true, false]) {
      const ok = E().configTex(id, { abreviada: ab });
      E().distractoresConfig(id, { abreviada: ab }).forEach(d => {
        t.suave(d.t !== ok && !E().mismaConfig(d.cfg, id), id + ': distractor igual a la correcta');
        if (d.mis && MIS) t.suave(!!MIS[d.mis], 'mis inexistente ' + d.mis);
      });
    }
    t.ok(E().distractoresConfig('Fe^2+', { abreviada: true }).some(d => d.mis === 'm-fe2-quita-3d' && d.t === '[\\mathrm{Ar}]\\,4s^{2}\\,3d^{4}'), 'Fe2+ con 3d quitado');
    t.ok(E().distractoresConfig('Cr').some(d => d.tipo === 'sin-excepcion'), 'Cr sin excepción');
  });

  t('comparaciones: nunca con null ni anomalías; coincide = datos y tendencia', () => {
    nec();
    const P = ['radio', 'radioIonico', 'ei1', 'ae', 'en', 'metalico'];
    const anom = (id, pref) => (CAT().elementos[E().especie(id).el].anomalias || []).some(x => pref.some(p => x.indexOf(p + '-') === 0));
    for (const p of P) {
      const ids = E().candidatos(p);
      let n = 0;
      for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) {
        const a = ids[i], b = ids[j];
        const c = E().comparar(p, a, b);
        if (p !== 'metalico' && c) t.suave(E().valor(p, a) != null && E().valor(p, b) != null, p + ' ' + a + '/' + b + ': comparar con null');
        if (!E().coincide(p, a, b)) continue;
        n++;
        t.suave(c && c === E().tendencia(p, a, b), p + ' ' + a + '/' + b);
        const pref = p === 'metalico' ? ['radio', 'ei1', 'en'] : p === 'radioIonico' ? ['radio'] : [p];
        if (p !== 'radioIonico') t.suave(!anom(a, pref) && !anom(b, pref), p + ' ' + a + '/' + b + ': usa un elemento con anomalía');
        const vals = p === 'metalico' ? ['ei1', 'en'] : [p];
        vals.forEach(v => t.suave(E().valor(v, a) != null && E().valor(v, b) != null, p + ' ' + a + '/' + b + ': valor null'));
      }
      t.ok(n >= 10, p + ': solo ' + n + ' pares comparables');
      t.info(p + ': ' + n + ' pares comparables');
    }
    t.igual(E().comparar('radio', 'K', 'Na'), 'K'); t.igual(E().comparar('ei1', 'F', 'Li'), 'F');
    t.ok(E().coincide('en', 'F', 'Cl'), 'F > Cl en EN');
    t.ok(!E().coincide('ei1', 'N', 'O'), 'N/O tiene anomalía');
    t.ok(!E().coincide('ae', 'F', 'Cl'), 'F/Cl afinidad no sigue la tendencia');
    t.ok(!E().coincide('en', 'Ne', 'F'), 'gas noble sin EN');
    t.igual(E().comparar('en', 'Ne', 'F'), null);
    t.igual(E().comparar('radioIonico', 'Na', 'Na^+'), 'Na');
    t.igual(E().comparar('radioIonico', 'Cl', 'Cl^-'), 'Cl^-');
    t.ok(E().coincide('radioIonico', 'O^2-', 'F^-') && E().coincide('radioIonico', 'Na^+', 'Mg^2+'), 'serie isoelectrónica');
    t.ok(E().coincide('metalico', 'Cs', 'Li') && E().comparar('metalico', 'Cs', 'Li') === 'Cs', 'carácter metálico');
  });

  t('tipo de enlace: un solo criterio y zona gris = lo que depende del umbral', () => {
    nec();
    t.igual(E().tipoEnlace('Na', 'F').tipo, 'ionico');
    t.igual(E().tipoEnlace('Cl', 'Cl').tipo, 'covalente-no-polar');
    t.igual(E().tipoEnlace('H', 'Cl').tipo, 'covalente-polar');
    t.ok(E().tipoEnlace('C', 'H').zonaGris, 'C-H (0,4) depende del libro');
    t.ok(/Delta EN/.test(E().criterioTex()), 'criterio en TeX');
    // Ningún par fuera de la zona gris cambia de tipo con otro umbral (1,7) ni con "ΔEN < 0,5 = no polar".
    const conEN = els().filter(k => CAT().elementos[k].en != null);
    let n = 0;
    for (let i = 0; i < conEN.length; i++) for (let j = i; j < conEN.length; j++) {
      const a = conEN[i], b = conEN[j], r = E().tipoEnlace(a, b);
      if (r.zonaGris) continue;
      n++;
      const r17 = conConv({ criterioIonico: Object.assign({}, W.RUMBO_TEMARIO_QUI.convenciones.criterioIonico, { deltaEN: 1.7 }) }, () => E().tipoEnlace(a, b));
      t.suave(r17.tipo === r.tipo, a + '-' + b + ': cambia con el umbral 1,7');
      t.suave(r.dEN >= 0.5 || r.dEN === 0, a + '-' + b + ': ΔEN entre 0 y 0,5 fuera de la zona gris');
      const met = c => CAT().elementos[c].clase === 'metal';
      if (met(a) !== met(b)) t.suave(r.tipo === 'ionico', a + '-' + b + ': metal con no metal y no iónico fuera de la zona gris');
    }
    t.info(n + ' pares de elementos con tipo de enlace inequívoco');
  });

  t('Lewis del catálogo: electrones, cargas formales y octeto', () => {
    nec(); t.necesita('RQUI_CAT.moleculas');
    for (const id of mols()) {
      try {
        const l = E().lewis(id), r = CAT().moleculas[id];
        t.suave(l.octetoCalc === r.octeto, id + ': octeto ' + l.octetoCalc + ' ≠ ' + r.octeto);
      } catch (e) { t.suave(false, e.message); }
    }
    t.igual(E().lewis('NO').electrones, 11); t.igual(E().lewis('NO2').electrones, 17); t.igual(E().lewis('SO4^2-').electrones, 32);
  });

  t('RPECV calculado = catálogo (respetando noPreguntar)', () => {
    nec(); t.necesita('RQUI_CAT.moleculas');
    for (const id of mols()) {
      const r = CAT().moleculas[id], np = r.noPreguntar || [];
      let c; try { c = E().rpecv(id); } catch (e) { t.suave(false, id + ': ' + e.message); continue; }
      ['axe', 'gElec', 'gMol'].forEach(k => t.suave(c[k] === r[k], id + ': ' + k + ' ' + c[k] + ' ≠ ' + r[k]));
      if (r.central) t.suave(c.central === r.central, id + ': central');
      if (r.centros) {
        t.suave(c.centros && c.centros.length === r.centros.length, id + ': número de centros');
        r.centros.forEach(rc => {
          const cc = (c.centros || []).find(x => x.at === rc.at);
          if (!t.suave(cc, id + ': falta el centro ' + rc.at)) return;
          ['axe', 'gElec', 'gMol'].forEach(k => t.suave(cc[k] === rc[k], id + ' centro ' + rc.at + ': ' + k));
          if (!np.includes('angulo') && rc.anguloTipo !== 'real') t.suave(cc.angulo === rc.angulo, id + ' centro ' + rc.at + ': ángulo ' + cc.angulo + ' ≠ ' + rc.angulo);
        });
      }
      if (np.includes('angulo') || r.angulo == null) continue;
      if (r.anguloTipo === 'real') {
        t.suave(c.menor === true && /^</.test(c.angulo || ''), id + ': la RPECV debe predecir "menor que"');
        t.suave(r.anguloNum[0] < c.anguloIdeal, id + ': el ángulo real no es menor que el ideal');
      } else t.suave(c.angulo === r.angulo, id + ': ángulo ' + c.angulo + ' ≠ ' + r.angulo);
    }
  });

  t('polaridad y fuerzas intermoleculares = catálogo (respetando noPreguntar)', () => {
    nec(); t.necesita('RQUI_CAT.moleculas');
    for (const id of mols()) {
      const r = CAT().moleculas[id], np = r.noPreguntar || [];
      const p = E().polaridadInfo(id);
      if (r.carga) { t.suave(p.polar === null && !E().preguntable(id, 'polar'), id + ': ion con polaridad'); }
      else {
        t.suave(E().polaridad(id) === r.polar, id + ': polaridad devuelta ' + E().polaridad(id) + ' ≠ dato ' + r.polar);
        if (!np.includes('polar')) t.suave(p.porRegla === r.polar, id + ': la regla da ' + p.porRegla + ' y el catálogo ' + r.polar);
        else t.suave(!E().preguntable(id, 'polar'), id + ': noPreguntar polar no respetado');
      }
      const f = E().fim(id);
      if (!np.includes('fim')) t.suave(JSON.stringify(f) === JSON.stringify(r.fim), id + ': fim ' + f + ' ≠ ' + r.fim);
      else t.suave(!E().preguntable(id, 'fim'), id + ': noPreguntar fim no respetado');
      if (!r.carga) t.suave(JSON.stringify(E().fimEntre(id, id)) === JSON.stringify(f), id + ': fimEntre(a, a) ≠ fim(a)');
    }
    t.ok(E().fimEntre('CH3OH', 'H2O').includes('puente-h'), 'metanol-agua');
    t.ok(E().fimEntre('HCHO', 'H2O').includes('puente-h'), 'metanal-agua (el agua dona)');
    t.ok(!E().fimEntre('CH4', 'H2O').includes('puente-h') && E().fimEntre('CH4', 'H2O').includes('dipolo-inducido'), 'metano-agua');
    t.igual(E().fimEntre('NH4^+', 'H2O').join(), 'ion-dipolo');
    t.ok(!E().preguntable('SO4^2-', 'lewis') && E().preguntable('SO4^2-', 'rpecv'), 'ambiguo: Lewis no, geometría sí');
    t.ok(!E().preguntable('Ag', 'config') && !E().preguntable('Au^+', 'config'), 'configPreguntable:false');
  });

  t('todo el TeX generado renderiza con KaTeX', () => {
    nec();
    if (!W.katex) t.pendiente('sin katex');
    const tex = [];
    els().forEach(k => { tex.push(E().configTex(k), E().configTex(k, { abreviada: true })); if (E().preguntable(k, 'cuanticos')) tex.push(E().cuanticosTex(E().cuanticos(k))); });
    mols().forEach(id => { const c = E().rpecv(id); if (c.angulo) tex.push(c.angulo); (c.centros || []).forEach(x => x.angulo && tex.push(x.angulo)); });
    tex.forEach(s => { try { ctx.katex(s); } catch (e) { t.suave(false, s + ': ' + e.message); } });
    [E().convTex(), E().criterioTex()].forEach(s => (s.match(/\$[^$]+\$/g) || []).forEach(m => { try { ctx.katex(m.slice(1, -1)); } catch (e) { t.suave(false, m); } }));
  });
};
