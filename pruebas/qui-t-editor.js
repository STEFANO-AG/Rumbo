/* Rumbo · pruebas de Química · editores de respuesta (qui-editor.js, diseño §7 y §11).
 *   node pruebas/qui-pruebas.js editor
 * Los check son puros: se prueban con un `st` simulado ({ ed: {...} }), sin DOM.
 */
'use strict';
module.exports = (ctx, t) => {
  const W = ctx.W;
  const ED = () => W.RQUI_ED;
  const nec = () => t.necesita('RQUI_ED', 'RQUI.nom', 'RQUI.est', 'RUMBO_TEMARIO_QUI');
  const ok = (tipo, q, ed, msg) => { const r = ED()[tipo].check(q, { ed }); t.suave(r.ok === true, (msg || tipo) + ': debía aceptarse ' + JSON.stringify(ed) + ' → ' + r.msg); return r; };
  const no = (tipo, q, ed, msg, mis) => {
    const r = ED()[tipo].check(q, { ed });
    t.suave(r.ok === false, (msg || tipo) + ': debía rechazarse ' + JSON.stringify(ed));
    if (mis !== undefined) t.suave(r.mis === mis, (msg || tipo) + ': mis esperado ' + mis + ' y salió ' + r.mis);
    return r;
  };

  t('interfaz: cada editor tiene html/bind/ready/check/yours/answer/correcto y el despacho funciona', () => {
    nec();
    for (const k of ['num', 'formula', 'nombre', 'config', 'orbitales', 'coef', 'lewis']) {
      for (const f of ['html', 'bind', 'ready', 'check', 'yours', 'answer', 'correcto']) t.suave(typeof ED()[k][f] === 'function', k + '.' + f + ' falta');
    }
    const d = ED().dispatch;
    t.ok(d.can({ ans: { t: 'num', v: 1, u: 'g' } }) && d.can({ ans: { t: 'lewis', id: 'H2O' } }), 'can debe aceptar tipos conocidos');
    t.ok(!d.can({ ans: { t: 'otro' } }) && !d.can({}) && !d.can({ ans: null }), 'can debe rechazar lo demás');
  });

  t('num: coma o punto, notación científica, unidad obligatoria, conversión y ±2 %', () => {
    nec();
    const q = { ans: { t: 'num', v: 18, u: 'g/mol' }, vals: [18, 36, 9], mis: [null, 'e-masa-molar-subindice', 'm-x'], c: 0 };
    ok('num', q, { v: '18', u: 'g/mol' }); ok('num', q, { v: '18,0', u: 'g/mol' }); ok('num', q, { v: '18.0', u: 'g mol-1' });
    ok('num', q, { v: '18,3', u: 'g/mol' }, '+1,7 %'); ok('num', q, { v: '17,7', u: 'g/mol' }, '-1,7 %');
    ok('num', q, { v: '0,018', u: 'kg/mol' }, 'kg/mol');
    no('num', q, { v: '18,5', u: 'g/mol' }, '+2,8 %');
    no('num', q, { v: '18', u: '' }, 'unidad faltante');
    no('num', q, { v: '18', u: 'g' }, 'unidad de otra magnitud'); no('num', q, { v: '18', u: 'mol' }, 'unidad equivocada');
    no('num', q, { v: '18', u: 'gg' }, 'unidad ilegible');
    no('num', q, { v: 'abc', u: 'g/mol' }, 'número ilegible'); no('num', q, { v: '', u: 'g/mol' }, 'vacío');
    t.igual(ED().num.check(q, { ed: { v: '18', u: '' } }).msg, 'Falta la unidad.');
    no('num', q, { v: '36', u: 'g/mol' }, 'distractor', 'e-masa-molar-subindice');
    no('num', q, { v: '9', u: 'g/mol' }, 'distractor 2', 'm-x');
    no('num', q, { v: '18000', u: 'g/mol' }, 'factor 1000', 'e-prefijo');
    // científica y cuentas
    const na = { ans: { t: 'num', v: 6.02e23, u: 'átomos' } };
    for (const v of ['6,02e23', '6.02e23', '6,02x10^23', '6,02 × 10^{23}', '6,02*10^23', '602e21']) ok('num', na, { v, u: 'átomos' }, 'científica ' + v);
    ok('num', na, { v: '6,02e23', u: 'atomos' }, 'sin tilde'); no('num', na, { v: '6,02e23', u: 'moléculas' }, 'otra partícula'); no('num', na, { v: '6,02e23', u: 'mol' }, 'mol');
    no('num', na, { v: '6,02e22', u: 'átomos' }, 'exponente');
    // prefijos y volúmenes
    const mm = { ans: { t: 'num', v: 0.25, u: 'mol' } };
    ok('num', mm, { v: '250', u: 'mmol' }); ok('num', mm, { v: '0,25', u: 'moles' }); no('num', mm, { v: '250', u: 'mol' }); no('num', mm, { v: '0,25', u: 'mL' });
    const vol = { ans: { t: 'num', v: 250, u: 'mL' } };
    ok('num', vol, { v: '0,25', u: 'L' }); ok('num', vol, { v: '250', u: 'cm3' }); ok('num', vol, { v: '250', u: 'cm^3' }); ok('num', vol, { v: '0,25', u: 'dm3' }); no('num', vol, { v: '250', u: 'L' });
    const M = { ans: { t: 'num', v: 0.5, u: 'mol/L' } };
    ok('num', M, { v: '0,5', u: 'M' }); ok('num', M, { v: '500', u: 'mmol/L' }); ok('num', M, { v: '0,5', u: 'mol L-1' }); no('num', M, { v: '0,5', u: 'mol/mL' });
    ok('num', { ans: { t: 'num', v: 40, u: '%' } }, { v: '40', u: '%' }, 'porcentaje');
    ok('num', { ans: { t: 'num', v: 3, u: '' } }, { v: '3', u: '' }, 'sin unidad pedida');
    t.ok(ED().num.ready({ ed: { v: '1', u: 'g' } }, q) && !ED().num.ready({ ed: { v: '1', u: '' } }, q) && !ED().num.ready({ ed: { v: '', u: 'g' } }, q), 'ready de num');
    ok('num', q, ED().num.correcto(q).ed, 'correcto()');
    t.ok(/^\$.*\$$/.test(ED().num.yours({ ed: { v: '6,02e23', u: 'g mol-1' } })), 'yours devuelve $TeX$');
  });

  t('formula: composición y carga, variantes de escritura y errores típicos', () => {
    nec();
    const f = (id, ed, esperado, mis) => { const r = ED().formula.check({ ans: { id } }, { ed: { f: ed } }); t.suave(r.ok === esperado, 'fórmula ' + id + ' ← «' + ed + '»: ' + (esperado ? 'debía aceptarse' : 'debía rechazarse') + ' (' + r.msg + ')'); if (mis !== undefined) t.suave(r.mis === mis, id + ' ← «' + ed + '»: mis esperado ' + mis + ' y salió ' + r.mis); return r; };
    f('H2SO4', 'H2SO4', true); f('H2SO4', ' H2 SO4 ', true); f('H2SO4', 'H₂SO₄', true); f('H2SO4', 'SO4H2', true);
    f('Ca(OH)2', 'Ca(OH)2', true); f('SO4^2-', 'SO4^2-', true); f('SO4^2-', 'SO4^{2-}', true); f('SO4^2-', 'SO4^-2', true); f('SO4^2-', 'SO₄²⁻', true);
    f('Fe^3+', 'Fe^3+', true); f('Fe^3+', 'Fe3+', true); f('Fe^3+', 'Fe+3', true); f('Na^+', 'Na+', true); f('Cl^-', 'Cl-', true); f('NH4^+', 'NH4+', true); f('O^2-', 'O2-', true); f('H2PO4^-', 'H2PO4-', true);
    f('CuSO4*5H2O', 'CuSO4*5H2O', true);
    // errores típicos
    f('H2SO4', 'H2SO3', false); f('H2SO4', 'H2S04', false); f('H2SO4', 'HSO4', false);
    f('Ca(OH)2', 'CaOH2', false, 'e-carga-al-armar'); f('Ca(OH)2', 'Ca(OH)', false, 'e-carga-al-armar'); f('Fe2O3', 'Fe3O2', false, 'e-carga-al-armar');
    f('H2O', 'H2O2', false); f('H2O', 'H2O', true);
    f('SO4^2-', 'SO4', false, 'e-carga-al-armar'); f('SO4^2-', 'SO4^-', false, 'e-carga-al-armar'); f('SO4^2-', 'SO4^2+', false, 'e-carga-al-armar'); f('Fe^3+', 'Fe^2+', false, 'e-carga-al-armar');
    f('NaCl', 'NaCl^-', false, 'e-carga-al-armar');
    f('O2', 'O', false, 'e-o-vs-o2'); f('N2', 'N', false, 'e-o-vs-o2'); f('O2', 'O2', true);
    f('H2SO4', 'h2so4', false); f('H2SO4', 'H2So4', false); f('CO', 'Co', false);
    f('H2SO4', '2H2SO4', false); f('H2SO4', '', false); f('H2SO4', 'H2SO4)', false);
    const r = f('SO4^2-', 'SO42-', false); t.suave(/\^/.test(r.msg), 'SO42- debe explicar cómo escribir la carga');
    t.ok(ED().formula.ready({ ed: { f: 'H' } }) && !ED().formula.ready({ ed: { f: '  ' } }), 'ready de formula');
    // La vista previa usa \ce y se genera sin DOM
    t.ok(/qe-prev/.test(ED().formula.html({ ed: { f: 'H2SO4' } }, { ans: { id: 'H2SO4' } })), 'el HTML trae la vista previa');
    const L = ED().util.leerF;
    t.igual(L('SO₄²⁻').src, 'SO4^2-'); t.igual(L('Fe3+').src, 'Fe^3+'); t.igual(L('Fe+3').src, 'Fe^3+'); t.igual(L('NH4+').src, 'NH4^+'); t.igual(L('H2PO4-').src, 'H2PO4^-'); t.igual(L('SO4^').src, 'SO4');
  });

  t('formula: la vista previa renderiza con KaTeX+mhchem para las fórmulas del catálogo', () => {
    nec();
    if (!ctx.mhchem) t.pendiente('KaTeX sin mhchem');
    for (const id of ['H2SO4', 'Ca(OH)2', 'SO4^2-', 'Fe^3+', 'CuSO4*5H2O', 'NH4^+']) {
      const src = ED().util.leerF(id.replace(/\^/g, '^')).src;
      try { ctx.katex('\\ce{' + src + '}'); } catch (e) { t.suave(false, id + ' no renderiza: ' + e.message); }
    }
  });

  t('nombre: cualquier sistema salvo que se pida uno; tildes, mayúsculas y espacios', () => {
    nec();
    const n = (id, ed, sis, esperado, mis) => { const r = ED().nombre.check({ ans: { id, sistema: sis } }, { ed: { n: ed } }); t.suave(r.ok === esperado, 'nombre ' + id + (sis ? ' (' + sis + ')' : '') + ' ← «' + ed + '»: ' + (esperado ? 'debía aceptarse' : 'debía rechazarse') + ' (' + r.msg + ')'); if (mis !== undefined) t.suave(r.mis === mis, id + ' ← «' + ed + '»: mis esperado ' + mis + ' y salió ' + r.mis); return r; };
    n('H2SO4', 'ácido sulfúrico', null, true); n('H2SO4', 'Acido   SULFURICO ', null, true); n('H2SO4', 'tetraoxosulfato(VI) de hidrógeno', null, true);
    n('Fe2O3', 'óxido de hierro(III)', null, true); n('Fe2O3', 'oxido de hierro ( III )', null, true); n('Fe2O3', 'trióxido de dihierro', null, true); n('Fe2O3', 'óxido férrico', null, true);
    n('Fe2O3', 'óxido de hierro(III)', 'stock', true); n('Fe2O3', 'trióxido de dihierro', 'sis', true); n('Fe2O3', 'óxido férrico', 'trad', true);
    // sistema pedido distinto
    const r = n('Fe2O3', 'trióxido de dihierro', 'stock', false); t.suave(/Stock/.test(r.msg), 'debe avisar que se pide Stock');
    n('Fe2O3', 'óxido de hierro(III)', 'trad', false); n('Fe2O3', 'óxido férrico', 'sis', false);
    // errores típicos
    n('Fe2O3', 'óxido de hierro(II)', null, false); n('Fe2O3', 'óxido ferroso', null, false); n('Fe2O3', 'dióxido de dihierro', null, false);
    n('NaCl', 'cloruro de sodio', null, true); n('NaCl', 'cloruro sódico', null, true); n('NaCl', 'sal', null, false); n('NaCl', '', null, false);
    const o = n('Fe2O3', 'óxido de hierro(II)', null, false); t.suave(/FeO/.test(o.msg), 'debe señalar que ese es el nombre de otra sustancia');
    n('SO4^2-', 'sulfato', null, true); n('Na^+', 'ion sodio', null, true);
    t.ok(ED().nombre.ready({ ed: { n: 'x' } }) && !ED().nombre.ready({ ed: { n: ' ' } }), 'ready de nombre');
    ok('nombre', { ans: { id: 'H2SO4' } }, ED().nombre.correcto({ ans: { id: 'H2SO4' } }).ed, 'correcto()');
    ok('nombre', { ans: { id: 'Fe2O3', sistema: 'sis' } }, ED().nombre.correcto({ ans: { id: 'Fe2O3', sistema: 'sis' } }).ed, 'correcto() con sistema');
  });

  t('config: orden por energía o por n, abreviada, exponentes, excepciones e iones', () => {
    nec();
    const c = (id, ed, esperado, mis, abr) => { const r = ED().config.check({ ans: { id, abreviada: !!abr } }, { ed: { c: ed } }); t.suave(r.ok === esperado, 'config ' + id + ' ← «' + ed + '»: ' + (esperado ? 'debía aceptarse' : 'debía rechazarse') + ' (' + r.msg + ')'); if (mis !== undefined) t.suave(r.mis === mis, id + ' ← «' + ed + '»: mis esperado ' + mis + ' y salió ' + r.mis); return r; };
    c('Fe', '1s2 2s2 2p6 3s2 3p6 4s2 3d6', true); c('Fe', '1s2 2s2 2p6 3s2 3p6 3d6 4s2', true); c('Fe', '[Ar] 4s2 3d6', true, undefined, true); c('Fe', '[Ar]3d6 4s2', true);
    c('Fe', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶ 4s²', true); c('Fe', '1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^6', true); c('Fe', '1s22s22p63s23p64s23d6', true);
    c('Fe^3+', '[Ar] 3d5', true, undefined, true); c('Fe^3+', '1s2 2s2 2p6 3s2 3p6 3d5', true);
    c('Fe^3+', '[Ar] 4s2 3d3', false, 'm-fe2-quita-3d'); c('Fe^3+', '[Ar] 4s2 3d6', false, 'e-electrones-ion'); c('Fe^2+', '[Ar] 3d6', true); c('Fe^2+', '[Ar] 4s2 3d4', false, 'm-fe2-quita-3d');
    c('Fe', '[Ar] 3d8', false, 'e-config-3d-antes-4s'); c('Fe', '1s2 2s2 2p6 3s2 3p6 3d8', false, 'e-config-3d-antes-4s');
    c('Cr', '[Ar] 4s1 3d5', true); c('Cr', '[Ar] 4s2 3d4', false); c('Cu', '[Ar] 4s1 3d10', true); c('Cu', '[Ar] 4s2 3d9', false);
    c('O', '1s2 2s2 2p4', true); c('O', '[He] 2s2 2p4', true); c('O', '1s2 2s2 2p6', false); c('O', '1s2 2s2 2p3', false);
    c('Cl^-', '1s2 2s2 2p6 3s2 3p6', true); c('Cl^-', '1s2 2s2 2p6 3s2 3p5', false, 'e-electrones-ion');
    // ilegibles
    for (const x of ['1s3', '2p7', 'abc', '3d11', '1s2 1s2', '[Zz] 3d1']) { const r = ED().config.check({ ans: { id: 'Fe' } }, { ed: { c: x } }); t.suave(r.ok === false && /entend/.test(r.msg), 'config «' + x + '» debía dar "no entendí"'); }
    t.ok(ED().config.ready({ ed: { c: '1s2' } }) && !ED().config.ready({ ed: { c: ' ' } }), 'ready de config');
    ok('config', { ans: { id: 'Fe^3+', abreviada: true } }, ED().config.correcto({ ans: { id: 'Fe^3+', abreviada: true } }).ed, 'correcto()');
    const T = ED().util.cfgTexto;
    t.igual(T('[ar] 4s2 3d6'), '[\\mathrm{Ar}]\\,4s^{2}\\,3d^{6}'); t.igual(T('2p63s2'), '2p^{6}\\,3s^{2}'); t.igual(T('1s²'), '1s^{2}'); t.igual(T('4s^2'), '4s^{2}');
  });

  t('orbitales: Pauli, Hund, número de electrones, convención y ciclo de casillas', () => {
    nec();
    const o = (id, subs, orb, esperado, mis, msg) => { const r = ED().orbitales.check({ ans: { id, subs } }, { ed: { orb } }); t.suave(r.ok === esperado, 'orbitales ' + id + ' ' + JSON.stringify(orb) + ': ' + (esperado ? 'debía aceptarse' : 'debía rechazarse') + ' (' + r.msg + ')'); if (mis !== undefined) t.suave(r.mis === mis, id + ': mis esperado ' + mis + ' y salió ' + r.mis); return r; };
    const N = ['2s', '2p'];
    o('N', N, { '2s': [['↑', '↓']], '2p': [['↑'], ['↑'], ['↑']] }, true);
    o('N', N, { '2s': [['↓', '↑']], '2p': [['↑'], ['↑'], ['↑']] }, true);                      // el orden dentro de una casilla llena no importa
    o('N', N, { '2s': [['↑', '↓']], '2p': [['↑', '↓'], ['↑'], []] }, false, 'e-hund');            // Hund: aparea con casillas vacías
    o('N', N, { '2s': [['↑', '↓']], '2p': [['↑'], ['↓'], ['↑']] }, false, 'e-hund');             // espines distintos
    o('N', N, { '2s': [['↑', '↑']], '2p': [['↑'], ['↑'], ['↑']] }, false, 'e-pauli');            // Pauli
    o('N', N, { '2s': [['↑', '↓']], '2p': [['↑'], ['↑'], []] }, false);                          // faltan electrones
    o('N', N, { '2s': [['↑', '↓']], '2p': [['↓'], ['↓'], ['↓']] }, false, null);                // cumple Hund pero no la convención (espín ↑ primero)
    o('N', N, { '2s': [['↑', '↓']], '2p': [['↑'], [], ['↑', '↓']] }, false, 'e-hund');
    o('O', N, { '2s': [['↑', '↓']], '2p': [['↑', '↓'], ['↑'], ['↑']] }, true);
    o('O', N, { '2s': [['↑', '↓']], '2p': [['↑'], ['↑'], ['↑', '↓']] }, false);                  // otro orden de ml: contra la convención
    o('O', N, { '2s': [['↑', '↓']], '2p': [['↑'], ['↑', '↓'], ['↑']] }, false);
    o('C', N, { '2s': [['↑', '↓']], '2p': [['↑', '↓'], [], []] }, false, 'e-hund');
    o('Fe^2+', ['4s', '3d'], { '4s': [[]], '3d': [['↑', '↓'], ['↑'], ['↑'], ['↑'], ['↑']] }, true);
    o('Fe^2+', ['4s', '3d'], { '4s': [['↑', '↓']], '3d': [['↑'], ['↑'], ['↑'], ['↑'], []] }, false, 'm-fe2-quita-3d');   // quitó de 3d
    o('Cr', ['4s', '3d'], { '4s': [['↑']], '3d': [['↑'], ['↑'], ['↑'], ['↑'], ['↑']] }, true);
    o('Cr', ['4s', '3d'], { '4s': [['↑', '↓']], '3d': [['↑'], ['↑'], ['↑'], ['↑'], []] }, false);
    // el ciclo del toque
    t.ok(!ED().orbitales.ready({ ed: {} }, { ans: { id: 'N', subs: N } }), 'vacío no está listo');
    t.ok(ED().orbitales.ready({ ed: { orb: { '2s': [['↑']], '2p': [[], [], []] } } }, { ans: { id: 'N', subs: N } }), 'con algo está listo');
    const q = { ans: { id: 'O' } };                                                              // sin subs: usa los de valencia
    ok('orbitales', q, ED().orbitales.correcto(q).ed, 'correcto() sin subs');
    // todos los elementos neutros Z=1..36 (sin excepciones del temario ambiguas) se aceptan con su diagrama
    for (const el of Object.keys(W.RQUI_CAT.elementos)) {
      const e = W.RQUI_CAT.elementos[el]; if (e.z > 36 || e.configPreguntable === false) continue;
      const qq = { ans: { id: el } };
      try { const r = ED().orbitales.check(qq, ED().orbitales.correcto(qq)); t.suave(r.ok, 'diagrama correcto de ' + el + ' rechazado: ' + r.msg); } catch (err) { t.suave(false, el + ': ' + err.message); }
    }
    t.ok(/array|boxed/.test(ED().orbitales.yours(ED().orbitales.correcto({ ans: { id: 'N', subs: N } }), { ans: { id: 'N', subs: N } })), 'yours dibuja casillas');
  });

  t('coef: coeficientes enteros mínimos; proporcionales, desbalanceados y cargas', () => {
    nec();
    const c = (ans, cf, esperado, patron) => { const r = ED().coef.check({ ans }, { ed: { cf } }); t.suave(r.ok === esperado, 'coef ' + JSON.stringify(ans.rx || ans.r) + ' ← ' + JSON.stringify(cf) + ': ' + (esperado ? 'debía aceptarse' : 'debía rechazarse') + ' (' + r.msg + ')'); if (patron) t.suave(patron.test(r.msg), 'mensaje esperado ' + patron + ' y salió «' + r.msg + '»'); return r; };
    const h = { rx: 'h2-o2' };
    c(h, ['2', '1', '2'], true); c(h, ['2', '', '2'], true); c(h, ['2', '', '2'], true);
    c(h, ['4', '2', '4'], false, /más pequeños.*entre 2/); c(h, ['6', '3', '6'], false, /entre 3/);
    c(h, ['1', '1', '1'], false, /No se conserva/); c(h, ['2', '1', '1'], false, /No se conserva/); c(h, ['2', '2', '2'], false, /No se conserva/);
    c(h, ['0', '1', '1'], false); c(h, ['a', '1', '1'], false); c(h, ['2', '1.5', '2'], false); c(h, ['-2', '1', '2'], false);
    c({ rx: 'fe-o2' }, ['4', '3', '2'], true); c({ rx: 'fe-o2' }, ['2', '3', '2'], false); c({ rx: 'fe-o2' }, ['8', '6', '4'], false, /más pequeños/);
    // todas las reacciones del catálogo: su balanceo se acepta y el doble se rechaza por no ser mínimo
    let n = 0;
    for (const id of Object.keys(W.RQUI_CAT.reacciones)) {
      const q = { ans: { rx: id } }, st = ED().coef.correcto(q), r = ED().coef.check(q, st);
      t.suave(r.ok, 'reacción ' + id + ' no se acepta: ' + r.msg);
      const doble = { ed: { cf: st.ed.cf.map(x => String(2 * +x)) } };
      t.suave(ED().coef.check(q, doble).ok === false, 'reacción ' + id + ': el doble no debía aceptarse');
      n++;
    }
    t.info(n + ' reacciones del catálogo comprobadas');
    // con carga (el balanceo incluye la carga)
    const ion = { r: [['Fe^3+', 'ac'], ['OH^-', 'ac']], p: [['Fe(OH)3', 's', 'v']] };
    c(ion, ['1', '3', '1'], true); c(ion, ['1', '2', '1'], false);
    const ion2 = { r: [['Cu', 's'], ['Ag^+', 'ac']], p: [['Cu^2+', 'ac'], ['Ag', 's']] };
    c(ion2, ['1', '2', '1', '2'], true); c(ion2, ['1', '1', '1', '1'], false, /carga/);
    t.ok(!ED().coef.ready({ ed: { cf: ['', '', ''] } }, { ans: h }) && ED().coef.ready({ ed: { cf: ['', '', '2'] } }, { ans: h }), 'ready de coef');
    t.igual(ED().coef.yours({ ed: { cf: ['2', '', '2'] } }, { ans: h }), '$\\ce{2 H2(g) + O2(g) -> 2 H2O(l)}$');
  });

  t('lewis: acepta la estructura correcta (y sus resonantes) y señala conteo, octeto y carga formal', () => {
    nec();
    const mols = Object.keys(W.RQUI_CAT.moleculas);
    const base = id => { const rec = W.RQUI.est.lewis(id); return rec; };
    const lwDe = (rec, f) => { const lw = { b: {}, l: f.libres.slice(), p: rec.atomos.map(a => a.impar || 0) }; rec.enlaces.forEach(e => { lw.b[e[0] + '-' + e[1]] = 0; }); f.enlaces.forEach(e => { lw.b[e[0] + '-' + e[1]] = e[2]; }); return lw; };
    for (const id of mols) {
      const q = { ans: { t: 'lewis', id } }, rec = base(id);
      const r = ED().lewis.check(q, ED().lewis.correcto(q)); t.suave(r.ok, id + ': su Lewis correcto se rechaza (' + r.msg + ')');
      (rec.formas || []).forEach((f, k) => { const r2 = ED().lewis.check(q, { ed: { lw: lwDe(rec, f) } }); t.suave(r2.ok, id + ' forma resonante ' + k + ' se rechaza (' + r2.msg + ')'); });
      try { ED().lewis.html({ ed: {} }, q); ED().lewis.answer(q); ED().lewis.yours(ED().lewis.correcto(q), q); } catch (e) { t.suave(false, id + ': ' + e.message); }
    }
    const L = (id, lw) => ED().lewis.check({ ans: { t: 'lewis', id } }, { ed: { lw } });
    // H2O
    t.ok(L('H2O', { b: { '0-1': 1, '0-2': 1 }, l: [2, 0, 0], p: [0, 0, 0] }).ok, 'H2O correcta');
    let r = L('H2O', { b: { '0-1': 1, '0-2': 1 }, l: [1, 0, 0], p: [0, 0, 0] }); t.ok(!r.ok && r.mis === 'e-lewis-conteo', 'H2O con un par libre de menos: conteo');
    r = L('H2O', { b: { '0-1': 1, '0-2': 1 }, l: [0, 0, 0], p: [0, 0, 0] }); t.ok(!r.ok && r.mis === 'e-lewis-conteo', 'H2O sin pares libres: conteo');
    r = L('H2O', { b: { '0-1': 2, '0-2': 1 }, l: [1, 0, 0], p: [0, 0, 0] }); t.ok(!r.ok && /hidrógeno/.test(r.msg), 'H2O con enlace doble a H: hidrógeno solo 2 e-');
    r = L('H2O', { b: { '0-1': 1, '0-2': 0 }, l: [3, 0, 0], p: [0, 0, 0] }); t.ok(!r.ok, 'H2O con un enlace menos');
    // CO2
    t.ok(L('CO2', { b: { '0-1': 2, '0-2': 2 }, l: [0, 2, 2], p: [0, 0, 0] }).ok, 'CO2 correcta');
    r = L('CO2', { b: { '0-1': 1, '0-2': 1 }, l: [0, 3, 3], p: [0, 0, 0] }); t.ok(!r.ok && /octeto/.test(r.msg), 'CO2 con enlaces simples: carbono sin octeto');
    r = L('CO2', { b: { '0-1': 3, '0-2': 1 }, l: [0, 1, 3], p: [0, 0, 0] }); t.ok(!r.ok && r.mis === 'e-carga-formal', 'CO2 asimétrica: cargas formales');
    r = L('CO2', { b: { '0-1': 2, '0-2': 2 }, l: [0, 2, 3], p: [0, 0, 0] }); t.ok(!r.ok && r.mis === 'e-lewis-conteo', 'CO2 con un par de más: conteo');
    // ion: el conteo usa la carga
    t.ok(L('NH4^+', { b: { '0-1': 1, '0-2': 1, '0-3': 1, '0-4': 1 }, l: [0, 0, 0, 0, 0], p: [0, 0, 0, 0, 0] }).ok, 'NH4+ correcta');
    r = L('NH4^+', { b: { '0-1': 1, '0-2': 1, '0-3': 1, '0-4': 1 }, l: [1, 0, 0, 0, 0], p: [0, 0, 0, 0, 0] }); t.ok(!r.ok && r.mis === 'e-lewis-conteo', 'NH4+ con un par de más: olvidó restar la carga');
    // resonancia: cualquiera de las tres posiciones del doble enlace
    const dobles = [1, 2, 3].map(k => { const b = { '0-1': 1, '0-2': 1, '0-3': 1 }; b['0-' + k] = 2; const l = [0, 3, 3, 3]; l[k] = 2; return { b, l, p: [0, 0, 0, 0] }; });
    dobles.forEach((d, i) => t.suave(L('CO3^2-', d).ok, 'CO3 2-: resonante ' + (i + 1) + ' rechazada'));
    r = L('CO3^2-', { b: { '0-1': 1, '0-2': 1, '0-3': 1 }, l: [0, 3, 3, 3], p: [0, 0, 0, 0] }); t.ok(!r.ok, 'CO3 2- con tres simples y 24 e-: cuenta mal');
    // radical NO2 (electrón impar)
    t.ok(L('NO2', { b: { '0-1': 2, '0-2': 1 }, l: [0, 2, 3], p: [1, 0, 0] }).ok, 'NO2 con el electrón impar en N');
    r = L('NO2', { b: { '0-1': 2, '0-2': 1 }, l: [0, 2, 3], p: [0, 0, 0] }); t.ok(!r.ok && r.mis === 'e-lewis-conteo', 'NO2 sin electrón impar: conteo');
    // diatómica con triple
    t.ok(L('N2', { b: { '0-1': 3 }, l: [1, 1], p: [0, 0] }).ok, 'N2'); t.ok(!L('N2', { b: { '0-1': 2 }, l: [2, 2], p: [0, 0] }).ok, 'N2 con doble: no');
    t.ok(!ED().lewis.ready({ ed: {} }, { ans: { id: 'H2O' } }) && ED().lewis.ready({ ed: { lw: { b: { '0-1': 1 }, l: [0, 0, 0], p: [0, 0, 0] } } }, { ans: { id: 'H2O' } }), 'ready de lewis');
  });

  t('answer/yours/html se generan sin errores con KaTeX (todas las clases)', () => {
    nec();
    if (!ctx.mhchem) t.pendiente('KaTeX sin mhchem');
    const casos = [
      [{ ans: { t: 'num', v: 6.02e23, u: 'átomos' } }, { v: '6,02e23', u: 'átomos' }], [{ ans: { t: 'num', v: 18, u: 'g/mol' } }, { v: '18', u: 'g/mol' }],
      [{ ans: { t: 'formula', id: 'SO4^2-' } }, { f: 'SO4^2-' }], [{ ans: { t: 'nombre', id: 'H2SO4' } }, { n: 'ácido sulfúrico' }],
      [{ ans: { t: 'config', id: 'Fe^3+', abreviada: true } }, { c: '[Ar] 3d5' }], [{ ans: { t: 'orbitales', id: 'N', subs: ['2s', '2p'] } }, null],
      [{ ans: { t: 'coef', rx: 'h2-o2' } }, { cf: ['2', '', '2'] }], [{ ans: { t: 'lewis', id: 'H2O' } }, null]
    ];
    for (const [q, ed] of casos) {
      const E = ED()[q.ans.t], st = { ed: ed || E.correcto(q).ed };
      for (const [nombre, s] of [['html', E.html(st, q)], ['answer', E.answer(q)], ['yours', E.yours(st, q)]]) {
        t.suave(typeof s === 'string', q.ans.t + '.' + nombre + ' no devuelve texto');
        t.suave(!/katex-error|tex-raw/.test(s), q.ans.t + '.' + nombre + ' tiene error de KaTeX');
      }
      const y = E.yours(st, q); const m = y.match(/^\$(.*)\$$/);
      if (m && !/^\$/.test(m[1])) { try { ctx.katex(m[1]); } catch (e) { t.suave(false, q.ans.t + '.yours no renderiza: ' + e.message); } }
      const html = E.html({ ed: st.ed, checked: true }, q); t.suave(/disabled|qe-lw-svg/.test(html), q.ans.t + ': el HTML tras comprobar debe quedar bloqueado');
    }
  });
};
