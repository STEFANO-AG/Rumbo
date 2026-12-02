/* Rumbo · Química · Estructura (window.RQUI.est) — librería pura, sin DOM (diseño §4.3).
 *
 * Configuración electrónica, números cuánticos, diagramas de orbitales, magnetismo, ubicación en la tabla,
 * propiedades periódicas, tipo de enlace, Lewis, RPECV, polaridad y fuerzas intermoleculares.
 * Lee RQUI_CAT (elementos, moleculas) y RUMBO_TEMARIO_QUI.convenciones EN CADA LLAMADA.
 *
 * Convenciones (todas declaradas; ningún resultado depende de otra cosa):
 *  - Orden de llenado: regla de las diagonales (n + l creciente; a igual n + l, n creciente).
 *  - Excepciones del bloque d (un electrón ns pasa al subnivel (n-1)d; dos en Pd): Cr, Cu, Nb, Mo, Ru, Rh, Pd,
 *    Ag, Pt, Au. El temario solo ENSEÑA Cr y Cu: las demás tienen configPreguntable:false en el catálogo.
 *  - Iones: los cationes pierden primero los electrones del nivel n más alto (4s antes que 3d; en el mismo n,
 *    primero el de mayor l: 6p antes que 6s). Los aniones ganan electrones siguiendo las diagonales.
 *  - Configuración abreviada: [gas noble] con el gas noble de MENOS electrones que la especie más cercano
 *    (como el catálogo: Ne = [He] 2s² 2p⁶; Na⁺ = [He] 2s² 2p⁶). est.isoelectronico(id) da el gas noble igual.
 *  - Salida en orden de llenado (4s antes que 3d); configTex(id, {orden:'n'}) ordena por niveles.
 *  - Números cuánticos: T.convenciones.espinPrimerElectron ('+1/2' | '-1/2') y T.convenciones.ordenMl
 *    ('de -l a +l' | 'de +l a -l'). Electrón diferencial = último que entra según las diagonales; NO está
 *    definido para Cr/Cu y demás excepciones ni para iones (cuanticos lanza; usar est.preguntable(id,'cuanticos')).
 *  - Electronegatividad: escala del catálogo (Chang). Criterio iónico: T.convenciones.criterioIonico
 *    ({deltaEN, zonaGrisDesde, zonaGrisHasta}). Además es zona gris: 0 < ΔEN < 0,5 (algunos libros lo llaman
 *    "no polar") y metal + no metal (o metaloide) con ΔEN < deltaEN (la regla "metal + no metal = iónico" choca).
 *  - Carácter metálico (no tiene valor numérico): A es más metálico que B si tiene MENOR ei1 Y MENOR en.
 *  - Tendencias: solo elementos representativos (bloques s y p), sin H; gases nobles solo en ei1; afinidad
 *    electrónica solo dentro de un mismo período. coincide() además excluye elementos con `anomalias` de esa
 *    propiedad y valores null.
 *  - Polaridad (regla escolar): diatómica polar si ΔEN > 0; un centro: geometría simétrica con ligandos iguales
 *    → no polar; si no, polar si algún enlace tiene ΔEN > 0 (o EN desconocida); varios centros: polar si algún
 *    enlace tiene ΔEN ≥ 0,5 (válido para el catálogo: hidrocarburos no polares). Si el catálogo marca
 *    noPreguntar:'polar', polaridad() devuelve el dato real del catálogo.
 */
(function () {
  'use strict';
  const W = window;
  const Q = W.RQUI = W.RQUI || {};
  const E = Q.est = Q.est || {};
  const tab = k => (W.RQUI_CAT && W.RQUI_CAT[k]) || {};
  const CONV = () => (W.RUMBO_TEMARIO_QUI && W.RUMBO_TEMARIO_QUI.convenciones) || {};

  const LET = ['s', 'p', 'd', 'f'];
  const CAP = [2, 6, 10, 14];
  const GN = [['He', 2], ['Ne', 10], ['Ar', 18], ['Kr', 36], ['Xe', 54], ['Rn', 86]];
  const SUP = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9 };

  // ---------- Diagonales ----------
  const AUF = (() => {
    const a = [];
    for (let n = 1; n <= 7; n++) for (let l = 0; l < Math.min(n, 4); l++) a.push({ n, l });
    a.sort((x, y) => (x.n + x.l) - (y.n + y.l) || x.n - y.n);
    return a.map(o => ({ n: o.n, l: o.l, sub: o.n + LET[o.l] }));
  })();
  const IDX = {}; AUF.forEach((o, i) => { IDX[o.sub] = i; });
  E.aufbau = () => AUF.map(o => o.sub);

  const mk = (sub, e) => { const n = +sub[0], l = LET.indexOf(sub[1]); return { n, l, sub, e }; };
  const ordenar = cfg => cfg.slice().sort((a, b) => IDX[a.sub] - IDX[b.sub]);
  const clon = cfg => cfg.map(o => ({ n: o.n, l: o.l, sub: o.sub, e: o.e }));
  const total = cfg => cfg.reduce((s, o) => s + o.e, 0);
  const mapa = cfg => { const m = {}; cfg.forEach(o => { if (o.e) m[o.sub] = (m[o.sub] || 0) + o.e; }); return m; };

  // Excepciones: Z → [desde, hacia, electrones que pasan]
  const EXC = { 24: ['4s', '3d', 1], 29: ['4s', '3d', 1], 41: ['5s', '4d', 1], 42: ['5s', '4d', 1], 44: ['5s', '4d', 1],
    45: ['5s', '4d', 1], 46: ['5s', '4d', 2], 47: ['5s', '4d', 1], 78: ['6s', '5d', 1], 79: ['6s', '5d', 1] };
  E.EXCEPCIONES = Object.keys(EXC).map(Number);

  const checaZ = z => {
    if (!(Number.isInteger(z) && z >= 1 && z <= 86) || (z >= 57 && z <= 71)) throw new Error('Z fuera del alcance de la configuración (1–56 y 72–86): ' + z);
  };
  // Llenado según las diagonales, sin excepciones.
  const aufbauZ = z => {
    const out = []; let r = z;
    for (const o of AUF) { if (r <= 0) break; const e = Math.min(r, CAP[o.l]); out.push(mk(o.sub, e)); r -= e; }
    return out;
  };
  const configZ = z => {
    checaZ(z);
    const c = aufbauZ(z), x = EXC[z];
    if (x) {
      const de = c.find(o => o.sub === x[0]), a = c.find(o => o.sub === x[1]);
      de.e -= x[2]; a.e += x[2];
      return c.filter(o => o.e > 0);
    }
    return c;
  };
  E.configZ = z => clon(configZ(z));

  // ---------- Especies ----------
  const elem = s => {
    const t = tab('elementos');
    if (!Object.prototype.hasOwnProperty.call(t, s)) throw new Error('Elemento fuera del catálogo: ' + s);
    return t[s];
  };
  const RE_MONO = /^([A-Z][a-z]?)(?:\^\{?(\d*)([+-])\}?)?$/;
  const especie = id => {
    const m = RE_MONO.exec(String(id).trim());
    if (!m) throw new Error('No es un átomo ni un ion monoatómico: ' + id);
    const r = elem(m[1]);
    const carga = m[3] ? (m[2] ? +m[2] : 1) * (m[3] === '-' ? -1 : 1) : 0;
    const ne = r.z - carga;
    if (ne < 0) throw new Error('Carga imposible: ' + id);
    return { id: String(id).trim(), el: m[1], z: r.z, carga, electrones: ne, rec: r };
  };
  E.especie = id => { const s = especie(id); return { id: s.id, el: s.el, z: s.z, carga: s.carga, electrones: s.electrones }; };
  E.electrones = id => especie(id).electrones;

  // ---------- Configuración ----------
  const quitar = (cfg, k) => {
    cfg = clon(cfg);
    for (let i = 0; i < k; i++) {
      let best = null;
      cfg.forEach(o => { if (o.e > 0 && (!best || o.n > best.n || (o.n === best.n && o.l > best.l))) best = o; });
      if (!best) throw new Error('No quedan electrones que quitar');
      best.e--;
    }
    return cfg.filter(o => o.e > 0);
  };
  const agregar = (cfg, k) => {
    const m = mapa(cfg);
    for (let i = 0; i < k; i++) {
      const o = AUF.find(x => (m[x.sub] || 0) < CAP[x.l]);
      m[o.sub] = (m[o.sub] || 0) + 1;
    }
    return ordenar(Object.keys(m).map(s => mk(s, m[s])));
  };
  const configDe = id => {
    const s = especie(id);
    const base = configZ(s.z);
    if (s.carga > 0) return quitar(base, s.carga);
    if (s.carga < 0) return agregar(base, -s.carga);
    return clon(base);
  };
  E.config = id => clon(configDe(id));

  // Núcleo de gas noble para la abreviada (estrictamente menos electrones que la especie).
  const nucleo = cfg => {
    const t = total(cfg), m = mapa(cfg);
    for (let i = GN.length - 1; i >= 0; i--) {
      const [sym, gz] = GN[i];
      if (gz >= t) continue;
      if (configZ(gz).every(o => m[o.sub] === o.e)) return { sym, z: gz, subs: configZ(gz).map(o => o.sub) };
    }
    return null;
  };
  const aLista = x => (Array.isArray(x) ? clon(x) : typeof x === 'string' && RE_MONO.test(x.trim()) ? configDe(x) : (() => {
    const c = E.leerConfig(x); if (!c) throw new Error('Configuración ilegible: ' + x); return c;
  })());
  const subTex = o => o.sub + '^{' + o.e + '}';
  E.configTex = (x, o) => {
    o = o || {};
    let cfg = ordenar(aLista(x).filter(s => s.e > 0));
    if (!cfg.length) throw new Error('La especie no tiene electrones: ' + x);
    let pre = '';
    if (o.abreviada) {
      const nu = nucleo(cfg);
      if (nu) { pre = '[\\mathrm{' + nu.sym + '}]'; cfg = cfg.filter(s => !nu.subs.includes(s.sub)); }
    }
    if (o.orden === 'n') cfg.sort((a, b) => a.n - b.n || a.l - b.l);
    return [pre].concat(cfg.map(subTex)).filter(Boolean).join('\\,');
  };
  E.nucleo = x => { const nu = nucleo(aLista(x)); return nu ? nu.sym : null; };
  E.isoelectronico = id => {
    const c = aLista(id), t = total(c);
    const g = GN.find(x => x[1] === t);
    if (!g) return null;
    const m = mapa(c);
    return configZ(g[1]).every(o => m[o.sub] === o.e) ? g[0] : null;
  };

  // Lee '[Ar] 4s^{2}\,3d^{6}', '[\mathrm{Ar}]\,4s^{2}', '1s2 2s2 2p6', '1s² 2s¹'. null si no es válida.
  E.leerConfig = str => {
    if (str == null) return null;
    let s = String(str).replace(/\\mathrm\{([A-Za-z]+)\}/g, '$1').replace(/\\[,;: !]/g, ' ').replace(/\\ /g, ' ')
      .replace(/[{}]/g, m => m).trim();
    const m = {};
    const suma = (sub, e) => {
      if (!(sub in IDX)) return false;
      if (m[sub] != null) return false;
      const l = LET.indexOf(sub[1]);
      if (!(e >= 0 && e <= CAP[l])) return false;
      m[sub] = e; return true;
    };
    const mc = /^\[\s*([A-Z][a-z]?)\s*\]/.exec(s);
    if (mc) {
      const g = GN.find(x => x[0] === mc[1]);
      if (!g) return null;
      configZ(g[1]).forEach(o => { m[o.sub] = o.e; });
      s = s.slice(mc[0].length);
    }
    let i = 0;
    const sp = () => { while (i < s.length && /[\s,·.]/.test(s[i])) i++; };
    sp();
    if (i >= s.length && !mc) return null;
    while (i < s.length) {
      const n = s[i];
      if (!/[1-7]/.test(n) || !/[spdf]/.test(s[i + 1] || '')) return null;
      const sub = n + s[i + 1]; i += 2;
      while (s[i] === ' ') i++;
      let e = null;
      if (s[i] === '^') {
        i++; while (s[i] === ' ') i++;
        if (s[i] === '{') { const j = s.indexOf('}', i); if (j < 0) return null; const t = s.slice(i + 1, j).trim(); if (!/^\d+$/.test(t)) return null; e = +t; i = j + 1; }
        else { const r = /^\d+/.exec(s.slice(i)); if (!r) return null; let d = r[0]; if (d.length > 1 && /[spdf]/.test(s[i + d.length] || '')) d = d.slice(0, -1); e = +d; i += d.length; }
      } else if (s[i] in SUP) {
        let d = ''; while (s[i] in SUP) { d += SUP[s[i]]; i++; } e = +d;
      } else {
        const r = /^\d+/.exec(s.slice(i)); if (!r) return null;
        let d = r[0];
        if (d.length > 1 && /[spdf]/.test(s[i + d.length] || '')) d = d.slice(0, -1);
        e = +d; i += d.length;
      }
      if (!suma(sub, e)) return null;
      sp();
    }
    return ordenar(Object.keys(m).filter(k => m[k] > 0).map(k => mk(k, m[k])));
  };
  E.mismaConfig = (a, b) => {
    let A, B;
    try { A = mapa(aLista(a)); B = mapa(aLista(b)); } catch (e) { return false; }
    const ka = Object.keys(A), kb = Object.keys(B);
    return ka.length === kb.length && ka.every(k => A[k] === B[k]);
  };

  // ---------- Valencia, magnetismo ----------
  const bloqueZ = z => LET[aufbauZ(z).slice(-1)[0].l];
  E.valencia = el => {
    const r = elem(el);
    const b = bloqueZ(r.z);
    if (b !== 's' && b !== 'p') return null;   // transición: el concepto no es único en el temario
    const c = configZ(r.z), nmax = Math.max(...c.map(o => o.n));
    return c.filter(o => o.n === nmax).reduce((s, o) => s + o.e, 0);
  };
  const desap = o => { const m = 2 * o.l + 1; return o.e <= m ? o.e : 2 * m - o.e; };
  E.desapareados = id => aLista(id).reduce((s, o) => s + desap(o), 0);
  E.magnetismo = id => (E.desapareados(id) > 0 ? 'paramagnético' : 'diamagnético');

  // ---------- Convención de números cuánticos ----------
  E.convencion = c => {
    c = c || CONV();
    const es = String(c.espinPrimerElectron == null ? '' : c.espinPrimerElectron).replace(/\s/g, '');
    const om = String(c.ordenMl == null ? '' : c.ordenMl).replace(/\s/g, '');
    let espin, orden;
    if (es === '+1/2' || es === '1/2') espin = 0.5; else if (es === '-1/2') espin = -0.5;
    if (om === 'de-la+l') orden = 'asc'; else if (om === 'de+la-l') orden = 'desc';
    if (!espin || !orden) throw new Error('Convención de números cuánticos no declarada en T.convenciones (espinPrimerElectron, ordenMl)');
    const texto = 'Convención: en cada subnivel los electrones ocupan los orbitales de $m_l = ' + (orden === 'asc' ? '-l' : '+l') +
      '$ a $m_l = ' + (orden === 'asc' ? '+l' : '-l') + '$, y el primer electrón de cada orbital tiene $m_s = ' + (espin > 0 ? '+' : '-') + '\\tfrac{1}{2}$ (flecha ' + (espin > 0 ? 'hacia arriba' : 'hacia abajo') + ').';
    return { espin, orden, texto };
  };
  E.convTex = c => E.convencion(c).texto;
  const ordenMl = (l, cv) => { const a = []; for (let m = -l; m <= l; m++) a.push(m); return cv.orden === 'asc' ? a : a.reverse(); };
  const esExcepcion = s => !!EXC[s.z] || !!(s.rec && s.rec.configExcepcion);

  E.cuanticos = (id, c) => {
    const s = especie(id);
    if (s.carga !== 0) throw new Error('El electrón diferencial solo se define para átomos neutros: ' + id);
    if (esExcepcion(s)) throw new Error('El electrón diferencial de ' + s.el + ' no está definido sin ambigüedad (excepción de configuración)');
    const cv = E.convencion(c);
    const o = configZ(s.z).slice(-1)[0], m = 2 * o.l + 1, ml = ordenMl(o.l, cv);
    const k = o.e;
    return k <= m ? { n: o.n, l: o.l, ml: ml[k - 1], ms: cv.espin } : { n: o.n, l: o.l, ml: ml[k - m - 1], ms: -cv.espin };
  };
  const msTex = ms => (ms > 0 ? '+' : '-') + '\\tfrac{1}{2}';
  E.cuanticosTex = q => '(n,\\ l,\\ m_l,\\ m_s)=(' + [q.n, q.l, (q.ml > 0 ? '+' : '') + q.ml, msTex(q.ms)].join(',\\ ') + ')';
  E.desdeCuanticos = (q, c) => {
    const els = tab('elementos');
    for (const k of Object.keys(els)) {
      let r; try { r = E.cuanticos(k, c); } catch (e) { continue; }
      if (r.n === q.n && r.l === q.l && r.ml === q.ml && r.ms === q.ms) return k;
    }
    return null;
  };

  // ---------- Diagramas de orbitales ----------
  E.orbitales = (id, subs, c) => {
    const cv = E.convencion(c);
    const cfg = aLista(id), m = mapa(cfg);
    if (!subs || !subs.length) {
      const nu = nucleo(cfg);
      subs = ordenar(cfg).filter(o => o.e > 0 && !(nu && nu.subs.includes(o.sub))).map(o => o.sub);
    }
    const up = cv.espin > 0 ? '↑' : '↓', dn = cv.espin > 0 ? '↓' : '↑';
    return subs.map(sub => {
      if (!(sub in IDX)) throw new Error('Subnivel desconocido: ' + sub);
      const o = mk(sub, m[sub] || 0), nb = 2 * o.l + 1;
      const cajas = []; for (let i = 0; i < nb; i++) cajas.push([]);
      for (let i = 0; i < Math.min(o.e, nb); i++) cajas[i].push(up);
      for (let i = 0; i < o.e - nb; i++) cajas[i].push(dn);
      return { sub, n: o.n, l: o.l, e: o.e, ml: ordenMl(o.l, cv), cajas };
    });
  };
  // Revisa un diagrama del usuario: entrada = [{sub, cajas:[['↑','↓'], ...]}] (cajas en el orden de ml de la convención).
  E.revisarOrbitales = (id, entrada, c) => {
    const cv = E.convencion(c);
    const bien = E.orbitales(id, entrada.map(x => x.sub), c);
    const R = (falla, mis, msg) => ({ ok: !falla, falla, mis: mis || null, msg });
    // Pauli
    for (const x of entrada) for (const b of x.cajas) {
      if (b.length > 2 || (b.length === 2 && b[0] === b[1])) return R('pauli', 'e-pauli', 'En el subnivel ' + x.sub + ' hay un orbital con dos electrones del mismo espín o con más de dos electrones (principio de exclusión de Pauli).');
    }
    // Número de electrones
    const s = (() => { try { return especie(id); } catch (e) { return null; } })();
    for (let i = 0; i < entrada.length; i++) {
      const e = entrada[i].cajas.reduce((t, b) => t + b.length, 0);
      if (e !== bien[i].e) {
        let mis = s && s.carga ? 'e-electrones-ion' : null;
        if (s && s.carga > 0) {
          const malo = distQuita3d(s);
          if (malo) { const mm = mapa(malo); if (entrada.every(x => x.cajas.reduce((t, b) => t + b.length, 0) === (mm[x.sub] || 0))) mis = 'm-fe2-quita-3d'; }
        }
        return R('electrones', mis, 'El subnivel ' + entrada[i].sub + ' debe tener ' + bien[i].e + ' electrones.');
      }
    }
    // Hund
    for (const x of entrada) {
      const llenas = x.cajas.filter(b => b.length === 2).length, vacias = x.cajas.filter(b => b.length === 0).length;
      const solos = x.cajas.filter(b => b.length === 1).map(b => b[0]);
      if (llenas && vacias) return R('hund', 'e-hund', 'En el subnivel ' + x.sub + ' se apareó un electrón cuando aún había orbitales vacíos (regla de Hund).');
      if (new Set(solos).size > 1) return R('hund', 'e-hund', 'En el subnivel ' + x.sub + ' los electrones desapareados deben tener el mismo espín (regla de Hund).');
    }
    // Convención
    for (let i = 0; i < entrada.length; i++) {
      const a = JSON.stringify(entrada[i].cajas.map(b => b.slice().sort())), b = JSON.stringify(bien[i].cajas.map(b => b.slice().sort()));
      const a2 = JSON.stringify(entrada[i].cajas), b2 = JSON.stringify(bien[i].cajas);
      if (a !== b || a2 !== b2) return R('convencion', null, 'Cumple Pauli y Hund, pero no la convención declarada. ' + cv.texto);
    }
    return R(null, null, 'Correcto.');
  };

  // ---------- Distractores de configuración ----------
  const distQuita3d = s => {   // catión de transición que pierde primero los (n-1)d
    if (s.carga <= 0) return null;
    const base = configZ(s.z);
    if (!base.some(o => o.l === 2) || !base.some(o => o.l === 0 && o.n === Math.max(...base.map(x => x.n)))) return null;
    let c = clon(base);
    for (let i = 0; i < s.carga; i++) {
      const o = c.slice().reverse().find(x => x.e > 0);   // el último que entró (por las diagonales)
      o.e--;
    }
    c = c.filter(o => o.e > 0);
    return E.mismaConfig(c, configDe(s.id)) ? null : c;
  };
  const llenarPorN = z => {   // error: llenar por niveles (3d antes que 4s)
    const ordenN = AUF.slice().sort((a, b) => a.n - b.n || a.l - b.l);
    const out = []; let r = z;
    for (const o of ordenN) { if (r <= 0) break; const e = Math.min(r, CAP[o.l]); out.push(mk(o.sub, e)); r -= e; }
    return out;
  };
  E.distractoresConfig = (id, o) => {
    o = o || {};
    const s = especie(id), ok = configDe(id);
    const tx = c => E.configTex(c, { abreviada: !!o.abreviada });
    const out = [], vistos = new Set([tx(ok)]);
    const add = (c, mis, tipo) => { if (!c || !c.length) return; const t = tx(c); if (vistos.has(t)) return; vistos.add(t); out.push({ t, mis, tipo, cfg: clon(c) }); };
    if (s.carga > 0) add(distQuita3d(s), 'm-fe2-quita-3d', 'quita-3d');
    if (s.carga !== 0) {
      add(configZ(s.z), 'e-electrones-ion', 'sin-carga');
      const inv = s.carga > 0 ? agregar(configZ(s.z), s.carga) : (s.z + s.carga > 0 ? quitar(configZ(s.z), -s.carga) : null);
      add(inv, 'e-electrones-ion', 'carga-invertida');
    }
    if (EXC[s.z] && s.carga === 0) add(aufbauZ(s.z), null, 'sin-excepcion');
    if (s.carga === 0) add(llenarPorN(s.z), 'e-config-3d-antes-4s', '3d-antes-4s');
    if (s.carga === 0) {
      if (s.z > 1) { try { add(configZ(s.z - 1), null, 'z-menos-1'); } catch (e) { /* fuera de alcance */ } }
      try { add(configZ(s.z + 1), null, 'z-mas-1'); } catch (e) { /* fuera de alcance */ }
    }
    return out;
  };

  // ---------- Ubicación en la tabla ----------
  const ROM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
  const posZ = z => {
    checaZ(z);
    const periodo = z <= 2 ? 1 : z <= 10 ? 2 : z <= 18 ? 3 : z <= 36 ? 4 : z <= 54 ? 5 : z <= 86 ? 6 : 7;
    const a = aufbauZ(z), u = a[a.length - 1], bloque = LET[u.l];
    let grupo;
    if (z === 2) grupo = 18;
    else if (bloque === 's') grupo = u.e;
    else if (bloque === 'p') grupo = 12 + u.e;
    else if (bloque === 'd') grupo = u.e + (a.find(o => o.l === 0 && o.n === u.n + 1) || { e: 0 }).e;
    else throw new Error('Bloque f fuera del alcance');
    let grupoAB;
    if (grupo <= 2) grupoAB = ROM[grupo] + 'A';
    else if (grupo >= 13) grupoAB = ROM[grupo - 10] + 'A';
    else if (grupo <= 7) grupoAB = ROM[grupo] + 'B';
    else if (grupo <= 10) grupoAB = 'VIIIB';
    else grupoAB = ROM[grupo - 10] + 'B';
    return { grupo, grupoAB, periodo, bloque };
  };
  // ubicar('Fe') o ubicar('[Ar] 4s2 3d6') / ubicar([{sub,e}]) (configuración de un átomo neutro).
  E.ubicar = x => {
    if (typeof x === 'string' && /^[A-Z][a-z]?$/.test(x.trim())) return posZ(elem(x.trim()).z);
    const c = Array.isArray(x) ? clon(x) : E.leerConfig(x);
    if (!c) throw new Error('Configuración ilegible: ' + x);
    const z = total(c), p = posZ(z);
    return Object.assign(p, { z, fundamental: E.mismaConfig(c, configZ(z)) });
  };
  E.desdeUbicacion = o => {
    const els = tab('elementos');
    return Object.keys(els).find(k => els[k].periodo === o.periodo && els[k].grupo === o.grupo) || null;
  };

  // ---------- Propiedades periódicas ----------
  const PROPS = ['radio', 'radioIonico', 'ei1', 'ae', 'en', 'metalico'];
  const valor = (prop, id) => {
    if (prop === 'radioIonico') {
      const s = especie(id);
      if (s.carga === 0) return s.rec.radio == null ? null : s.rec.radio;
      const v = (s.rec.radioIonico || {})[s.id];
      return v == null ? null : v;
    }
    const r = elem(id);
    return r[prop] == null ? null : r[prop];
  };
  E.valor = (prop, id) => { if (!PROPS.includes(prop) || prop === 'metalico') throw new Error('Propiedad sin valor numérico: ' + prop); return valor(prop, id); };
  E.comparar = (prop, a, b) => {
    if (!PROPS.includes(prop)) throw new Error('Propiedad desconocida: ' + prop);
    if (a === b) return null;
    if (prop === 'metalico') {
      const ia = valor('ei1', a), ib = valor('ei1', b), ea = valor('en', a), eb = valor('en', b);
      if ([ia, ib, ea, eb].some(v => v == null)) return null;
      if (ia < ib && ea < eb) return a;
      if (ib < ia && eb < ea) return b;
      return null;
    }
    const va = valor(prop, a), vb = valor(prop, b);
    if (va == null || vb == null || va === vb) return null;
    return va > vb ? a : b;
  };
  const caso = (a, b) => {   // relación entre dos especies para radioIonico
    const A = especie(a), B = especie(b);
    if (!A.carga && !B.carga) return null;   // dos átomos neutros: eso es la propiedad 'radio'
    if (A.el === B.el) return { tipo: 'mismo', A, B };
    if (A.electrones === B.electrones) return { tipo: 'iso', A, B };
    const pa = posZ(A.z), pb = posZ(B.z);
    if (A.carga === B.carga && pa.grupo === pb.grupo && /[sp]/.test(pa.bloque) && A.el !== 'H' && B.el !== 'H') return { tipo: 'grupo', A, B, pa, pb };
    return null;
  };
  E.tendencia = (prop, a, b) => {
    if (!PROPS.includes(prop)) throw new Error('Propiedad desconocida: ' + prop);
    if (a === b) return null;
    if (prop === 'radioIonico') {
      const k = caso(a, b);
      if (!k) return null;
      if (k.tipo === 'mismo') return k.A.electrones === k.B.electrones ? null : (k.A.electrones > k.B.electrones ? a : b);
      if (k.tipo === 'iso') return k.A.z < k.B.z ? a : b;
      return k.pa.periodo > k.pb.periodo ? a : b;
    }
    const A = especie(a), B = especie(b);
    if (A.carga || B.carga || A.el === 'H' || B.el === 'H') return null;
    const pa = posZ(A.z), pb = posZ(B.z);
    if (!/[sp]/.test(pa.bloque) || !/[sp]/.test(pb.bloque)) return null;
    if (prop !== 'ei1' && (pa.grupo === 18 || pb.grupo === 18)) return null;
    const dp = pa.periodo - pb.periodo, dg = pa.grupo - pb.grupo;
    if (prop === 'ae' && dp !== 0) return null;
    let arribaDer;
    if (dp <= 0 && dg >= 0) arribaDer = a; else if (dp >= 0 && dg <= 0) arribaDer = b; else return null;
    const otro = arribaDer === a ? b : a;
    return (prop === 'ei1' || prop === 'en' || prop === 'ae') ? arribaDer : otro;
  };
  const anom = (el, pref) => (elem(el).anomalias || []).some(x => pref.some(p => x.indexOf(p + '-') === 0));
  E.coincide = (prop, a, b) => {
    const c = E.comparar(prop, a, b), t = E.tendencia(prop, a, b);
    if (!c || !t || c !== t) return false;
    const ea = especie(a).el, eb = especie(b).el;
    let pref;
    if (prop === 'metalico') pref = ['radio', 'ei1', 'en'];
    else if (prop === 'radioIonico') { const k = caso(a, b); pref = k && k.tipo === 'grupo' ? ['radio'] : []; }
    else pref = [prop];
    return !(pref.length && (anom(ea, pref) || anom(eb, pref)));
  };
  // Especies candidatas para comparar una propiedad (elementos del catálogo; para radioIonico, además los
  // iones monoatómicos del catálogo con radio iónico).
  E.candidatos = prop => {
    const els = Object.keys(tab('elementos'));
    if (prop !== 'radioIonico') return els;
    const out = els.slice();
    els.forEach(k => Object.keys(elem(k).radioIonico || {}).forEach(i => { if (!out.includes(i)) out.push(i); }));
    return out;
  };
  // Pares donde la tendencia y los datos coinciden: [{a, b, mayor}] (cada par una vez).
  E.paresComparables = (prop, ids) => {
    ids = ids || E.candidatos(prop);
    const out = [];
    for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) {
      if (E.coincide(prop, ids[i], ids[j])) out.push({ a: ids[i], b: ids[j], mayor: E.comparar(prop, ids[i], ids[j]) });
    }
    return out;
  };

  // ---------- Tipo de enlace (un único criterio de EN) ----------
  E.criterio = () => {
    const c = CONV().criterioIonico || {};
    const deltaEN = c.deltaEN == null ? 2.0 : c.deltaEN;
    return { fuente: c.fuente || 'Chang', deltaEN, zonaGrisDesde: c.zonaGrisDesde == null ? 1.5 : c.zonaGrisDesde,
      zonaGrisHasta: c.zonaGrisHasta == null ? 2.2 : c.zonaGrisHasta, noPolarBajo: 0.5 };
  };
  const coma = x => String(x).replace('.', '{,}');
  E.criterioTex = () => {
    const c = E.criterio(), d = coma(c.deltaEN.toFixed(1));
    return 'Criterio de esta app (' + c.fuente + '): $\\Delta EN = 0$, enlace covalente no polar; $0 < \\Delta EN < ' + d +
      '$, covalente polar; $\\Delta EN \\geq ' + d + '$, iónico.';
  };
  E.dEN = (a, b) => {
    const ea = elem(a).en, eb = elem(b).en;
    if (ea == null || eb == null) throw new Error('Sin electronegatividad en el catálogo: ' + (ea == null ? a : b));
    return Math.round(Math.abs(ea - eb) * 10) / 10;
  };
  E.tipoEnlace = (a, b) => {
    const ca = elem(a).clase, cb = elem(b).clase, d = E.dEN(a, b), c = E.criterio();
    if (ca === 'metal' && cb === 'metal') return { tipo: 'metalico', dEN: d, zonaGris: true, motivo: 'Dos metales: enlace metálico (fuera del temario).' };
    const tipo = d >= c.deltaEN ? 'ionico' : d === 0 ? 'covalente-no-polar' : 'covalente-polar';
    let motivo = null;
    if (d >= c.zonaGrisDesde && d <= c.zonaGrisHasta) motivo = 'El tipo depende del umbral de ΔEN que use el libro.';
    else if (d > 0 && d < c.noPolarBajo) motivo = 'Algunos libros llaman no polar a un enlace con ΔEN menor que 0,5.';
    else if ((ca === 'metal') !== (cb === 'metal') && tipo !== 'ionico') motivo = 'La regla "metal con no metal = iónico" contradice el criterio de ΔEN.';
    return { tipo, dEN: d, zonaGris: !!motivo, motivo };
  };

  // ---------- Lewis ----------
  const mol = id => {
    const t = tab('moleculas');
    if (!Object.prototype.hasOwnProperty.call(t, id)) throw new Error('Molécula fuera del catálogo: ' + id);
    return t[id];
  };
  const valAt = el => { const v = E.valencia(el); if (v == null) throw new Error('Sin electrones de valencia definidos: ' + el); return v; };
  const revisaForma = (id, rec, enlaces, libres, cf) => {
    const at = rec.atomos, N = at.length;
    const ord = new Array(N).fill(0);
    enlaces.forEach(([i, j, o]) => { ord[i] += o; ord[j] += o; });
    const imp = at.map(x => x.impar || 0);
    const V = at.map(x => valAt(x.el));
    const tot = V.reduce((s, v) => s + v, 0) - (rec.carga || 0);
    const cuenta = 2 * enlaces.reduce((s, e) => s + e[2], 0) + 2 * libres.reduce((s, x) => s + x, 0) + imp.reduce((s, x) => s + x, 0);
    if (tot !== cuenta) throw new Error('Lewis de ' + id + ': ' + cuenta + ' electrones dibujados y deberían ser ' + tot);
    const cfc = at.map((x, i) => V[i] - 2 * libres[i] - imp[i] - ord[i]);
    if (cf && cfc.some((v, i) => v !== cf[i])) throw new Error('Lewis de ' + id + ': cargas formales ' + JSON.stringify(cf) + ' y salen ' + JSON.stringify(cfc));
    const alrededor = at.map((x, i) => 2 * libres[i] + imp[i] + 2 * ord[i]);
    at.forEach((x, i) => { if (x.el === 'H' && alrededor[i] !== 2) throw new Error('Lewis de ' + id + ': un H con ' + alrededor[i] + ' electrones'); });
    let octeto = 'cumple';
    if (imp.some(Boolean)) octeto = 'impar';
    else if (at.some((x, i) => x.el !== 'H' && alrededor[i] > 8)) octeto = 'expandido';
    else if (at.some((x, i) => x.el !== 'H' && alrededor[i] < 8)) octeto = 'incompleto';
    return { electrones: tot, cf: cfc, octeto };
  };
  E.lewis = id => {
    const rec = mol(id);
    const r = revisaForma(id, rec, rec.enlaces, rec.atomos.map(x => x.libres), rec.cf);
    (rec.formas || []).forEach(f => revisaForma(id, rec, f.enlaces, f.libres, f.cf));
    if (rec.formas && rec.formas.length !== rec.resonancia) throw new Error('Lewis de ' + id + ': resonancia ' + rec.resonancia + ' y ' + rec.formas.length + ' formas');
    if (Q.parse) {
      const comp = Q.parse(id).comp, cuenta = {};
      rec.atomos.forEach(x => { cuenta[x.el] = (cuenta[x.el] || 0) + 1; });
      const ks = new Set(Object.keys(comp).concat(Object.keys(cuenta)));
      ks.forEach(k => { if (comp[k] !== cuenta[k]) throw new Error('Lewis de ' + id + ': los átomos no coinciden con la fórmula (' + k + ')'); });
      if ((Q.parse(id).carga || 0) !== (rec.carga || 0)) throw new Error('Lewis de ' + id + ': carga distinta de la fórmula');
    }
    return Object.assign({ id }, JSON.parse(JSON.stringify(rec)), { electrones: r.electrones, octetoCalc: r.octeto });
  };

  // ---------- RPECV ----------
  const GELEC = { 2: 'lineal', 3: 'trigonal plana', 4: 'tetraédrica', 5: 'bipiramidal trigonal', 6: 'octaédrica' };
  const GMOL = { AX2: 'lineal', AX3: 'trigonal plana', AX2E: 'angular', AX4: 'tetraédrica', AX3E: 'piramidal trigonal', AX2E2: 'angular',
    AX5: 'bipiramidal trigonal', AX4E: 'balancín', AX3E2: 'forma de T', AX2E3: 'lineal', AX6: 'octaédrica', AX5E: 'piramidal cuadrada', AX4E2: 'plana cuadrada' };
  const T109 = '109{,}5^{\\circ}';
  // [ángulo ideal de la geometría electrónica, TeX de la predicción RPECV, los pares libres cierran el ángulo]
  const ANG = { AX2: [180, '180^{\\circ}', false], AX3: [120, '120^{\\circ}', false], AX2E: [120, '< 120^{\\circ}', true],
    AX4: [109.5, T109, false], AX3E: [109.5, '< ' + T109, true], AX2E2: [109.5, '< ' + T109, true],
    AX5: [[90, 120], '90^{\\circ}\\text{ y }120^{\\circ}', false], AX4E: [[90, 120], null, true], AX3E2: [[90, 120], null, true],
    AX2E3: [[90, 120], '180^{\\circ}', false], AX6: [90, '90^{\\circ}', false], AX5E: [90, '< 90^{\\circ}', true], AX4E2: [90, '90^{\\circ}', false] };
  const SIMETRICA = ['lineal', 'trigonal plana', 'tetraédrica', 'bipiramidal trigonal', 'octaédrica', 'plana cuadrada'];
  const vecinos = rec => { const v = rec.atomos.map(() => []); rec.enlaces.forEach(([i, j]) => { v[i].push(j); v[j].push(i); }); return v; };
  const centro = (rec, at, vec) => {
    const a = rec.atomos[at], X = vec[at].length, imp = a.impar || 0, Ee = a.libres + imp;
    const axe = 'AX' + X + (Ee ? 'E' + (Ee > 1 ? Ee : '') : '');
    if (!GMOL[axe]) throw new Error('Notación RPECV fuera de la tabla: ' + axe);
    const lig = vec[at].map(j => rec.atomos[j].el), distintos = new Set(lig).size > 1;
    const g = ANG[axe];
    let angulo = imp ? null : g[1];
    if (angulo && distintos && !Ee && X >= 3) angulo = '\\approx ' + angulo;
    return { at, el: a.el, axe, gElec: GELEC[X + Ee], gMol: GMOL[axe], angulo, anguloIdeal: g[0], menor: imp ? null : g[2], ligandos: lig, impar: !!imp };
  };
  E.rpecv = id => {
    const rec = E.lewis(id), vec = vecinos(rec);
    if (rec.atomos.length === 2) return { axe: null, gElec: null, gMol: 'lineal', angulo: null, anguloIdeal: null, central: null, centros: null };
    const cs = rec.atomos.map((x, i) => i).filter(i => vec[i].length >= 2);
    if (cs.length === 1) {
      const c = centro(rec, cs[0], vec);
      return { axe: c.axe, gElec: c.gElec, gMol: c.gMol, angulo: c.angulo, anguloIdeal: c.anguloIdeal, menor: c.menor, central: c.el, centros: null };
    }
    return { axe: null, gElec: null, gMol: null, angulo: null, anguloIdeal: null, central: null,
      centros: cs.map(i => { const c = centro(rec, i, vec); return { at: i, el: c.el, axe: c.axe, gElec: c.gElec, gMol: c.gMol, angulo: c.angulo, anguloIdeal: c.anguloIdeal, menor: c.menor }; }) };
  };

  // ---------- Polaridad y FIM ----------
  const dENo = (a, b) => { const x = elem(a).en, y = elem(b).en; return x == null || y == null ? null : Math.round(Math.abs(x - y) * 10) / 10; };
  E.polaridadInfo = id => {
    const rec = mol(id), vec = vecinos(rec), at = rec.atomos;
    const np = rec.noPreguntar || [];
    if (rec.carga) return { polar: null, porRegla: null, catalogo: rec.polar, preguntable: false, motivo: 'Es un ion: la polaridad de una molécula no se aplica.' };
    const d = rec.enlaces.map(([i, j]) => dENo(at[i].el, at[j].el));
    const polarEnl = x => x == null || x > 0;
    let porRegla, motivo;
    if (at.length === 2) { porRegla = polarEnl(d[0]); motivo = porRegla ? 'Molécula diatómica con un enlace polar.' : 'Molécula diatómica con átomos de igual electronegatividad.'; }
    else {
      const cs = at.map((x, i) => i).filter(i => vec[i].length >= 2);
      if (cs.length === 1) {
        const c = centro(rec, cs[0], vec);
        const iguales = new Set(c.ligandos).size === 1;
        if (SIMETRICA.includes(c.gMol) && iguales) { porRegla = false; motivo = 'Geometría ' + c.gMol + ' con ligandos iguales: los dipolos de enlace se cancelan.'; }
        else { porRegla = d.some(polarEnl); motivo = porRegla ? (SIMETRICA.includes(c.gMol) ? 'Los ligandos son distintos: los dipolos de enlace no se cancelan.' : 'Geometría ' + c.gMol + ' (asimétrica) con enlaces polares.') : 'Ningún enlace es polar.'; }
      } else {
        porRegla = d.some(x => x == null || x >= 0.5);
        motivo = porRegla ? 'Tiene enlaces claramente polares en una estructura asimétrica.' : 'Solo tiene enlaces de muy baja polaridad en una estructura simétrica.';
      }
    }
    const preguntable = !np.includes('polar');
    return { polar: preguntable ? porRegla : rec.polar, porRegla, catalogo: rec.polar, preguntable, motivo: preguntable ? motivo : (rec.nota || motivo) };
  };
  E.polaridad = id => E.polaridadInfo(id).polar;
  const NOF = ['N', 'O', 'F'];
  const donador = rec => { const v = vecinos(rec); return rec.atomos.some((x, i) => x.el === 'H' && v[i].some(j => NOF.includes(rec.atomos[j].el))); };
  const aceptor = rec => rec.atomos.some(x => NOF.includes(x.el) && x.libres > 0);
  E.fim = id => {
    const rec = mol(id);
    if (rec.carga) return ['ion-dipolo'];
    const out = ['london'];
    if (E.polaridad(id)) out.push('dipolo');
    if (donador(rec)) out.push('puente-h');
    return out;
  };
  // Fuerzas entre una partícula de `a` y una de `b` (orden fijo):
  // 'london', 'dipolo-inducido', 'dipolo', 'puente-h', 'ion-dipolo', 'ion-dipolo-inducido'.
  E.fimEntre = (a, b) => {
    const A = mol(a), B = mol(b);
    if (A.carga && B.carga) throw new Error('Entre dos iones hay atracción electrostática, no fuerzas intermoleculares');
    if (A.carga || B.carga) { const m = A.carga ? b : a; return [E.polaridad(m) ? 'ion-dipolo' : 'ion-dipolo-inducido']; }
    const pa = E.polaridad(a), pb = E.polaridad(b), out = ['london'];
    if (pa && pb) out.push('dipolo'); else if (pa || pb) out.push('dipolo-inducido');
    if ((donador(A) && aceptor(B)) || (donador(B) && aceptor(A))) out.push('puente-h');
    return out;
  };

  // ---------- ¿Se puede preguntar? ----------
  // aspecto: 'config' | 'orbitales' | 'cuanticos' | 'lewis' | 'cf' | 'resonancia' | 'octeto' | 'polar' | 'angulo' | 'fim' | 'dipolo' | 'rpecv'
  E.preguntable = (id, aspecto) => {
    const mols = tab('moleculas');
    if (Object.prototype.hasOwnProperty.call(mols, id)) {
      const r = mols[id], np = r.noPreguntar || [];
      if (['lewis', 'cf', 'resonancia', 'octeto'].includes(aspecto)) return !r.ambiguo;
      if (aspecto === 'polar' || aspecto === 'dipolo') return !r.carga && !np.includes(aspecto);
      if (aspecto === 'angulo') return !np.includes('angulo') && r.angulo != null;
      if (aspecto === 'fim') return !np.includes('fim');
      return true;
    }
    let s; try { s = especie(id); } catch (e) { return false; }
    if (['config', 'orbitales'].includes(aspecto)) return s.rec.configPreguntable !== false && s.electrones > 0;
    if (aspecto === 'cuanticos') return s.carga === 0 && !esExcepcion(s) && s.rec.configPreguntable !== false;
    return true;
  };
})();
