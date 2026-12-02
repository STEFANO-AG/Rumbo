/* Rumbo · pruebas de Química · nomenclatura (qui-nomen.js, diseño §4.2 y §11).
 *
 * Verifica contra la tabla de nombres validados de qui-cat-especies.js (pendiente si aún no está):
 *  - nombre por reglas = nombre validado en cada sistema (sis, Stock, tradicional, ácido en disolución), compuestos e iones;
 *  - clase por reglas = clase del catálogo (equivalencias documentadas abajo);
 *  - descomposición en iones = fórmula por intercambio de cargas; cruce de cada compuesto binario de iones;
 *  - ida y vuelta nombre → fórmula → nombre en los tres sistemas; ningún nombre aceptado para dos especies;
 *  - normalización (mayúsculas, tildes, espacios, cinc/zinc) y aceptación de cualquier sistema salvo que se pida uno;
 *  - distractores (-oso/-ico, Stock equivocado, prefijos) nunca coinciden con un nombre válido.
 *   node pruebas/qui-pruebas.js nomen
 */
'use strict';

// Clases que las reglas no pueden distinguir solo con la fórmula (decisión del catálogo).
const CLASE_EQUIV = { combustible: 'molecular' };
const CLASE_EXCEPCION = { HCN: ['molecular', 'hidracido'] };   // el catálogo lo clasifica como molecular; las reglas lo nombran como hidrácido

module.exports = (ctx, t) => {
  const W = ctx.W;
  const N = () => W.RQUI.nom;
  const CAT = () => W.RQUI_CAT || {};
  const necesitaCat = () => { t.necesita('RQUI.nom', 'RQUI.parse', 'RQUI_CAT.elementos'); if (!CAT().compuestos || !CAT().iones) t.pendiente('falta qui-cat-especies.js (RQUI_CAT.compuestos / RQUI_CAT.iones)'); };
  const todos = () => Object.keys(CAT().compuestos).concat(Object.keys(CAT().iones));
  const reg = id => CAT().compuestos[id] || CAT().iones[id];

  t('nomen · API presente', () => {
    t.necesita('RQUI.nom');
    for (const f of ['nombres', 'nombre', 'validos', 'desdeNombre', 'leer', 'coincide', 'cruce', 'sufijo', 'adjetivo', 'romano', 'clase', 'claseReglas', 'iones', 'unidades', 'formula', 'distractores', 'norm'])
      t.suave(typeof N()[f] === 'function', 'falta RQUI.nom.' + f);
  });

  t('nomen · romano, sufijo y adjetivo', () => {
    t.necesita('RQUI.nom', 'RQUI_CAT.elementos');
    const n = N();
    t.igual(n.romano(1), 'I'); t.igual(n.romano(4), 'IV'); t.igual(n.romano(6), 'VI'); t.igual(n.romano(7), 'VII'); t.igual(n.romano(9), 'IX');
    t.igual(n.sufijo('Fe', 2), 'oso'); t.igual(n.sufijo('Fe', 3), 'ico');
    t.igual(n.sufijo('Cl', 1), 'hipo-oso'); t.igual(n.sufijo('Cl', 3), 'oso'); t.igual(n.sufijo('Cl', 5), 'ico'); t.igual(n.sufijo('Cl', 7), 'per-ico');
    t.igual(n.sufijo('S', 4), 'oso'); t.igual(n.sufijo('S', 6), 'ico'); t.igual(n.sufijo('N', 4), null); t.igual(n.sufijo('Mn', 4), null);
    t.igual(n.adjetivo('Fe', 3), 'férrico'); t.igual(n.adjetivo('Cu', 1), 'cuproso'); t.igual(n.adjetivo('Mn', 2), 'manganoso');
    t.igual(n.adjetivo('S', 6), 'sulfúrico'); t.igual(n.adjetivo('P', 3), 'fosforoso'); t.igual(n.adjetivo('Si', 4), 'silícico'); t.igual(n.adjetivo('Cl', 7), 'perclórico');
  });

  t('nomen · nombre por reglas = nombre validado del catálogo (todos los sistemas)', () => {
    necesitaCat();
    let n = 0;
    for (const id of todos()) {
      const e = reg(id);
      let r;
      try { r = N().nombres(id); } catch (err) { t.suave(false, id + ': nombres() lanza ' + err.message); continue; }
      for (const k of ['sis', 'stock', 'trad', 'ac']) {
        if (!(k in (e.nombres || {})) && r[k] == null) continue;
        const esp = e.nombres && e.nombres[k] != null ? e.nombres[k] : null, got = r[k] != null ? r[k] : null;
        t.suave(esp === got, id + ' [' + k + ']: validado ' + JSON.stringify(esp) + ', reglas ' + JSON.stringify(got));
        if (esp != null) { n++; t.suave(N().nombre(id, k) === esp, id + ': nombre(id, "' + k + '") distinto de nombres()'); }
      }
    }
    t.info(n + ' nombres comparados');
  });

  t('nomen · clase por reglas = clase del catálogo', () => {
    necesitaCat();
    for (const id in CAT().compuestos) {
      const c = CAT().compuestos[id].clase, r = N().claseReglas(id);
      const ok = r === c || CLASE_EQUIV[c] === r || (CLASE_EXCEPCION[id] && CLASE_EXCEPCION[id][0] === c && CLASE_EXCEPCION[id][1] === r);
      t.suave(ok, id + ': catálogo "' + c + '", reglas "' + r + '"');
      t.suave(N().clase(id) === c, id + ': clase() debe devolver la del catálogo');
    }
  });

  t('nomen · iones del compuesto = fórmula por intercambio de cargas (neutra)', () => {
    necesitaCat();
    const I = CAT().iones;
    for (const id in CAT().compuestos) {
      const c = CAT().compuestos[id];
      if (!c.iones) continue;
      const u = N().unidades(id);
      if (!t.suave(!!u, id + ': no se encontraron cantidades de iones que reproduzcan la fórmula')) continue;
      t.suave(u.reduce((s, [i, k]) => s + I[i].carga * k, 0) === 0, id + ': no es neutro');
      t.suave(N().formula(u) === id.split('*')[0], id + ': formula(unidades) = ' + N().formula(u));
      if (c.iones.length === 2) {
        let r = null;
        try { r = N().cruce(c.iones[0], c.iones[1]); } catch (e) { t.suave(false, id + ': cruce lanza ' + e.message); continue; }
        t.suave(r.id === id.split('*')[0], id + ': cruce da ' + r.id);
      }
    }
  });

  t('nomen · cruce: ejemplos, simplificación, pasos y error fuera del catálogo', () => {
    necesitaCat();
    const n = N();
    const casos = [['Fe^3+', 'O^2-', 'Fe2O3'], ['Pb^4+', 'O^2-', 'PbO2'], ['Ca^2+', 'PO4^3-', 'Ca3(PO4)2'], ['NH4^+', 'SO4^2-', '(NH4)2SO4'],
      ['Na^+', 'Cl^-', 'NaCl'], ['Al^3+', 'SO4^2-', 'Al2(SO4)3'], ['Mg^2+', 'N^3-', 'Mg3N2'], ['H^+', 'SO4^2-', 'H2SO4'], ['Na^+', 'CH3COO^-', 'CH3COONa'], ['Ba^2+', 'O2^2-', 'BaO2']];
    for (const [a, b, f] of casos) {
      if (!CAT().compuestos[f]) { t.info(f + ' no está en el catálogo: se omite'); continue; }
      const r = n.cruce(a, b);
      t.suave(r.id === f, a + ' + ' + b + ' → ' + r.id + ' (esperado ' + f + ')');
      t.suave(Array.isArray(r.pasos) && r.pasos.length >= 3, f + ': faltan pasos');
      for (const p of r.pasos) {
        t.suave(!/(^|[^\\{a-z])[A-Z][a-z]?\d/.test(p.replace(/\$[^$]*\$/g, '')), f + ': fórmula en texto plano en "' + p + '"');
        if (ctx.mhchem) for (const m of p.match(/\$[^$]*\$/g) || []) { try { ctx.katex(m.slice(1, -1)); } catch (e) { t.suave(false, f + ': KaTeX no renderiza ' + m + ' (' + e.message + ')'); } }
      }
    }
    const pb = n.cruce('Pb^4+', 'O^2-');
    t.suave(pb.sinSimplificar.nCat === 2 && pb.sinSimplificar.nAn === 4 && pb.nCat === 1 && pb.nAn === 2, 'PbO2: debe simplificar 2:4 → 1:2');
    let lanzo = false;
    try { n.cruce('Fe^3+', 'NO2^-'); } catch (e) { lanzo = true; }
    t.suave(lanzo, 'cruce debe lanzar si el compuesto no está en el catálogo');
  });

  t('nomen · ida y vuelta nombre → fórmula → nombre (3 sistemas + ácido + común)', () => {
    necesitaCat();
    let n = 0;
    for (const id of todos()) {
      const r = N().nombres(id);
      for (const k of ['sis', 'stock', 'trad', 'ac', 'comun']) {
        if (!r[k]) continue;
        n++;
        const f = N().desdeNombre(r[k]);
        t.suave(f === id, '"' + r[k] + '" → ' + f + ' (esperado ' + id + ')');
        if (f) t.suave(N().nombres(f)[k] === r[k], id + ' [' + k + ']: la vuelta no reproduce el nombre');
        t.suave(N().desdeNombre(r[k], k === 'ac' ? 'trad' : k) === id, '"' + r[k] + '" no se acepta cuando se pide el sistema ' + k);
      }
      for (const a of reg(id).alias || []) t.suave(N().desdeNombre(a) === id, id + ': alias "' + a + '" no se reconoce');
    }
    t.info(n + ' nombres de ida y vuelta');
  });

  t('nomen · ningún nombre aceptado corresponde a dos especies', () => {
    necesitaCat();
    const amb = N().ambiguos();
    for (const a of amb) t.suave(false, '"' + a.nombre + '" vale para ' + a.ids.join(', '));
  });

  t('nomen · normalización: mayúsculas, tildes, espacios, cinc/zinc', () => {
    necesitaCat();
    const n = N(), C = CAT().compuestos;
    const caso = (id, s, sis, esp) => { if (!C[id] && !CAT().iones[id]) return; t.suave(n.coincide(id, s, sis) === esp, id + ': "' + s + '"' + (sis ? ' (' + sis + ')' : '') + ' debería ' + (esp ? '' : 'NO ') + 'aceptarse'); };
    caso('Fe2O3', 'ÓXIDO FÉRRICO', null, true);
    caso('Fe2O3', 'oxido ferrico', null, true);
    caso('Fe2O3', '  Óxido   de hierro ( III ) ', null, true);
    caso('Fe2O3', 'oxido de hierro (iii)', 'stock', true);
    caso('Fe2O3', 'Trióxido de Dihierro', 'sis', true);
    caso('Fe2O3', 'trioxido de dihierro.', null, true);
    caso('H2SO4', 'Acido Sulfurico', null, true);
    caso('H2SO4', 'dihidrógeno(tetraoxidosulfato)', 'sis', true);
    caso('ZnO', 'óxido de zinc', 'stock', true);
    caso('ZnO', 'ÓXIDO DE CINC', null, true);
    caso('Na2O', 'óxido sódico', 'trad', true);
    caso('Na2O', 'óxido sódico', null, true);
    caso('NaHCO3', 'BICARBONATO DE SODIO', null, true);
    caso('Fe^3+', 'Ion Férrico', null, true);
    caso('SO4^2-', 'ión sulfato', null, true);
    // Cualquier sistema válido se acepta salvo que se pida uno.
    caso('Fe2O3', 'óxido de hierro(III)', null, true);
    caso('Fe2O3', 'óxido de hierro(III)', 'trad', false);
    caso('Fe2O3', 'óxido férrico', 'stock', false);
    caso('Fe2O3', 'óxido férrico', 'sis', false);
    caso('SO3', 'anhídrido sulfúrico', 'sis', false);
    caso('HCl', 'ácido clorhídrico', 'trad', true);
    caso('HCl', 'ácido clorhídrico', 'sis', false);
    // Variantes equivocadas que la normalización NO debe aceptar.
    caso('Fe2O3', 'oxido de hierro(ii)', null, false);
    caso('Fe2O3', 'oxido de hierro', null, false);
    caso('Fe2O3', 'oxido ferroso', null, false);
    caso('Fe2O3', 'oxido de hierro(3)', null, false);
    caso('CuO', 'oxido cuproso', null, false);
    t.suave(n.desdeNombre('ÓXIDO FERROSO') === (C.FeO ? 'FeO' : null), 'desdeNombre("ÓXIDO FERROSO") debe dar FeO');
    t.suave(n.desdeNombre('nombre que no existe') === null, 'desdeNombre de un nombre inventado debe dar null');
    t.suave(n.desdeNombre('óxido de hierro(III)', 'trad') === null, 'desdeNombre con sistema pedido debe rechazar otro sistema');
  });

  t('nomen · distractores (-oso/-ico, Stock equivocado, prefijos) nunca coinciden con la respuesta', () => {
    necesitaCat();
    const n = N(), MIS = ctx.qui && ctx.qui.MIS;
    let total = 0;
    for (const id of todos()) {
      for (const sis of [null, 'sis', 'stock', 'trad']) {
        const d = n.distractores(id, sis);
        const val = n.validos(id);
        for (const x of d) {
          total++;
          t.suave(!val.includes(n.norm(x.t)), id + ': el distractor "' + x.t + '" es un nombre válido');
          t.suave(!n.coincide(id, x.t), id + ': coincide() acepta el distractor "' + x.t + '"');
          if (MIS) t.suave(!!MIS[x.mis], id + ': mis "' + x.mis + '" no existe en SUBJ.qui.MIS');
        }
      }
    }
    const C = CAT().compuestos;
    const tiene = (id, s, txt) => !C[id] || n.distractores(id, s).some(x => x.t === txt);
    t.suave(tiene('Fe2O3', 'trad', 'óxido ferroso'), 'Fe2O3: falta el distractor -oso/-ico "óxido ferroso"');
    t.suave(tiene('Fe2O3', 'stock', 'óxido de hierro(II)'), 'Fe2O3: falta el distractor de Stock "óxido de hierro(II)"');
    t.suave(tiene('Fe2O3', 'sis', 'dióxido de trihierro'), 'Fe2O3: falta el distractor de prefijos "dióxido de trihierro"');
    t.suave(tiene('H2SO4', 'trad', 'ácido sulfuroso'), 'H2SO4: falta el distractor "ácido sulfuroso"');
    t.suave(tiene('CuSO4', 'trad', 'sulfato cuproso'), 'CuSO4: falta el distractor "sulfato cuproso"');
    t.suave(tiene('KClO3', 'stock', 'clorito de potasio'), 'KClO3: falta el distractor -ito/-ato "clorito de potasio"');
    t.info(total + ' distractores revisados');
  });
};
