/* Claves de las plantillas de comparación de la Unidad 3 (enlace químico y fuerzas intermoleculares).
 * Para cada plantilla de «¿cuál es el mayor / menor?» u «ordena», recalcula la respuesta desde los datos del
 * enunciado (o de una tabla de referencia independiente del generador) en N semillas y exige que coincida
 * con la opción marcada como correcta (la primera, o[0]).
 *   qu32-12 longitud/energía de enlace · qu32-4 orden de enlace · qu32-10 ordenar polaridad ·
 *   qu32-13 enlace más/menos polar (Lewis) · qu31-10 carácter iónico · qu31-12 punto de fusión ·
 *   qu34-5 ángulos · qu35-5 punto de ebullición · qu35-11 asignar puntos de ebullición · qu35-14 volatilidad.
 */
'use strict';

const norm = s => String(s == null ? '' : s).replace(/\$/g, '').replace(/\s+/g, '').replace(/\{,\}/g, ',');
const num = s => parseFloat(String(s).replace('{,}', '.').replace(/[−–]/g, '-'));
// Contenidos de \ce{...} en un texto, en orden.
const ces = s => { const out = []; String(s).replace(/\\ce\{([^}]+)\}/g, (m, c) => { out.push(c); return m; }); return out; };

// Puntos de fusión y ebullición de referencia (°C, 1 atm; valores de tablas usuales).
const PF = { NaCl: 801, KCl: 770, NaF: 993, KF: 858, MgO: 2852, CaO: 2613, BaO: 1923, CaF2: 1418, Li2O: 1438, Na2O: 1132, BaCl2: 962 };
const PEB = { H2: -253, N2: -196, O2: -183, F2: -188, Cl2: -34, HF: 20, HCl: -85, HBr: -67, H2O: 100, H2S: -60, NH3: -33, CH4: -162, SiH4: -112,
  CCl4: 77, CHCl3: 61, CH2Cl2: 40, CS2: 46, CO: -191, HCN: 26, HCHO: -19, CH3OH: 65, C2H5OH: 78, H2O2: 150 };

module.exports = (ctx, t) => {
  // Genera N instancias de una plantilla y llama a comprobar(out, seed) → mensaje de error o null.
  const recorrer = (qid, comprobar) => {
    t.necesita('RQUI');
    if (!ctx.Q || !ctx.Q[qid]) t.pendiente('no existe la plantilla ' + qid);
    let validas = 0, fallos = 0;
    for (let seed = 1; seed <= ctx.semillas; seed++) {
      let out;
      try { out = ctx.Q[qid].gen(ctx.makeR(seed)); } catch (e) { t.suave(false, qid + ' [semilla ' + seed + ']: gen lanzó ' + e.message); continue; }
      if (!out || !Array.isArray(out.o)) continue;
      validas++;
      let msg;
      try { msg = comprobar(out, seed); } catch (e) { msg = 'la prueba no pudo analizar la instancia: ' + e.message; }
      if (msg && ++fallos <= 5) t.suave(false, qid + ' [semilla ' + seed + ']: ' + msg + ' · q: ' + String(out.q).slice(0, 160) + ' · marcada: ' + (out.o[0] && out.o[0].t));
      else if (msg && fallos === 6) t.suave(false, qid + ': … más fallos del mismo tipo (se omiten)');
    }
    t.ok(validas > 0, qid + ': ninguna instancia válida');
  };
  const elementos = () => ctx.W.RQUI_CAT.moleculas;

  // Electronegatividades del texto «$\ce{O}$ $3{,}5$; ...» → { O: 3.5, ... }
  const enDeConv = conv => {
    const en = {};
    String(conv).replace(/\\ce\{([A-Za-z]+)\}\$\s*\$([\d{},.]+)\$/g, (m, el, v) => { en[el] = num(v); return m; });
    return en;
  };
  const dEN = (en, a, b) => { if (en[a] == null || en[b] == null) throw new Error('falta la electronegatividad de ' + a + ' o ' + b); return Math.round(Math.abs(en[a] - en[b]) * 100) / 100; };

  t('qu32-12 · longitud y energía de enlace: la clave coincide con los datos', () => {
    recorrer('qu32-12', out => {
      const datos = []; const re = /\$\\ce\{([^}]+)\}\$: \$(\d+)\\ \\mathrm\{(pm|kJ\/mol)\}\$/g; let m;
      while ((m = re.exec(out.q))) datos.push({ id: m[1], v: +m[2], u: m[3] });
      if (datos.length < 2) return 'no se pudieron leer los datos del enunciado';
      const sinLongitud = datos[0].u === 'pm';             // se dan longitudes y se pide energía
      let mayor, extremoMax;
      if (sinLongitud) {
        if (!/la (MAYOR|MENOR) energía de enlace/.test(out.q)) return 'no se reconoce lo que se pide (energía)';
        mayor = /la MAYOR energía/.test(out.q);
        // mayor energía = enlace más corto; menor energía = enlace más largo
        extremoMax = !mayor;
      } else {
        if (!/el enlace MÁS (LARGO|CORTO)/.test(out.q)) return 'no se reconoce lo que se pide (longitud)';
        const largo = /MÁS LARGO/.test(out.q);
        // más largo = menor energía; más corto = mayor energía
        extremoMax = !largo;
      }
      // Con longitudes: se busca el de longitud extrema (max si extremoMax). Con energías: el de energía extrema.
      const buscado = datos.reduce((b, x) => (extremoMax ? (x.v > b.v ? x : b) : (x.v < b.v ? x : b)), datos[0]);
      if (datos.filter(x => x.v === buscado.v).length > 1) return 'empate en los datos';
      const esperado = 'El de $\\ce{' + buscado.id + '}$';
      return norm(out.o[0].t) === norm(esperado) ? null : 'se esperaba «' + esperado + '»';
    });
  });

  t('qu32-4 · enlace simple, doble y triple: más corto/fuerte = mayor orden', () => {
    recorrer('qu32-4', out => {
      const w = /(más corto|más largo|más fuerte|más débil)/.exec(out.q);
      if (!w) return 'no se reconoce lo que se pide';
      const ordenDe = txt => (/\{\\equiv\}/.test(txt) ? 3 : /\{=\}/.test(txt) ? 2 : 1);
      const ops = out.o.filter(x => /^El de .*\{(-|=|\\equiv)\}/.test(x.t)).map(x => ({ t: x.t, o: ordenDe(x.t) }));
      const alto = /corto|fuerte/.test(w[1]);
      const ext = ops.reduce((b, x) => (alto ? (x.o > b.o ? x : b) : (x.o < b.o ? x : b)), ops[0]);
      if (ops.filter(x => x.o === ext.o).length > 1) return 'empate en el orden de enlace';
      return out.o[0].t === ext.t ? null : 'se esperaba «' + ext.t + '»';
    });
  });

  t('qu32-10 · ordenar enlaces por polaridad: de menor a mayor ΔEN', () => {
    recorrer('qu32-10', out => {
      const en = enDeConv(out.conv);
      const cuerpo = out.q.slice(out.q.indexOf(':') + 1);
      const toks = (cuerpo.match(/\$[^$]+\$/g) || []).map(x => x.slice(1, -1));
      if (toks.length !== 3) return 'se esperaban 3 enlaces en el enunciado';
      const d = toks.map(tk => { const e = ces(tk); return { tk, d: dEN(en, e[0], e[1]) }; });
      if (new Set(d.map(x => x.d)).size !== 3) return 'ΔEN repetidas';
      const esperado = d.slice().sort((a, b) => a.d - b.d).map(x => x.tk).join(' < ');
      return norm(out.o[0].t) === norm(esperado) ? null : 'se esperaba ' + esperado;
    });
  });

  t('qu32-13 · enlace más / menos polar en una estructura de Lewis', () => {
    recorrer('qu32-13', out => {
      const id = ces(out.q)[0], m = elementos()[id];
      if (!m) return 'molécula fuera del catálogo: ' + id;
      const en = enDeConv(out.conv);
      const tipos = new Map();
      m.enlaces.forEach(e => { const a = m.atomos[e[0]].el, b = m.atomos[e[1]].el; tipos.set([a, b].sort().join('-'), dEN(en, a, b)); });
      const mas = /MÁS polar/.test(out.q) && !/MENOS polar/.test(out.q);
      const vals = [...tipos.values()], ext = mas ? Math.max(...vals) : Math.min(...vals);
      if (vals.filter(v => v === ext).length > 1) return 'empate';
      const p = ces(out.o[0].t);
      if (p.length !== 2) return 'la marcada no es un enlace';
      const got = tipos.get(p.slice().sort().join('-'));
      return got === ext ? null : 'el enlace marcado tiene ΔEN ' + got + ' y el ' + (mas ? 'máximo' : 'mínimo') + ' es ' + ext;
    });
  });

  t('qu31-10 · mayor carácter iónico: la marcada tiene la mayor ΔEN', () => {
    recorrer('qu31-10', out => {
      const en = enDeConv(out.conv);
      const par = txt => { const e = ces(txt); return dEN(en, e[0], e[1]); };
      const d = out.o.map(x => par(x.t));
      const max = Math.max(...d);
      return d[0] === max && d.filter(v => v === max).length === 1 ? null : 'ΔEN de las opciones ' + d.join(', ') + ' (la marcada es la primera)';
    });
  });

  t('qu31-12 · punto de fusión de compuestos iónicos', () => {
    recorrer('qu31-12', out => {
      const alto = /MÁS ALTO/.test(out.q);
      const ids = ces(out.q.slice(out.q.indexOf(':') + 1));
      if (ids.some(i => PF[i] == null)) return 'sin dato de referencia para ' + ids.join(', ');
      const ext = ids.reduce((b, i) => (alto ? (PF[i] > PF[b] ? i : b) : (PF[i] < PF[b] ? i : b)), ids[0]);
      return ces(out.o[0].t)[0] === ext ? null : 'se esperaba ' + ext;
    });
  });

  t('qu34-5 · comparar ángulos de enlace', () => {
    recorrer('qu34-5', out => {
      const mayor = /ángulo de enlace MAYOR/.test(out.q);
      const ids = ces(out.q.slice(out.q.indexOf(':') + 1));
      const ang = ids.map(i => { const m = elementos()[i]; if (!m || !m.anguloNum) throw new Error('sin ángulo para ' + i); return m.anguloNum[0]; });
      const ext = mayor ? Math.max(...ang) : Math.min(...ang);
      if (ang.filter(a => a === ext).length > 1) return 'empate';
      return ces(out.o[0].t)[0] === ids[ang.indexOf(ext)] ? null : 'se esperaba ' + ids[ang.indexOf(ext)];
    });
  });

  t('qu35-5 · comparar puntos de ebullición', () => {
    recorrer('qu35-5', out => {
      const alto = /MÁS ALTO/.test(out.q);
      const ids = ces(out.q.slice(out.q.indexOf(':') + 1));
      if (ids.some(i => PEB[i] == null)) return 'sin dato de referencia para ' + ids.join(', ');
      const ext = ids.reduce((b, i) => (alto ? (PEB[i] > PEB[b] ? i : b) : (PEB[i] < PEB[b] ? i : b)), ids[0]);
      return ces(out.o[0].t)[0] === ext ? null : 'se esperaba ' + ext;
    });
  });

  t('qu35-11 · asignar puntos de ebullición', () => {
    recorrer('qu35-11', out => {
      const [antes, despues] = out.q.split('puntos de ebullición:');
      const [valsTxt, pregunta] = despues.split('¿');
      const sust = ces(antes), id = ces(pregunta)[0];
      const vals = (valsTxt.match(/\$[^$]+\$/g) || []).map(x => num(/(-?[\d{},.−–]+)/.exec(x.slice(1, -1))[1]));
      if (!sust.includes(id)) return 'no se identificó la sustancia pedida';
      if (sust.some(i => PEB[i] == null)) return 'sin dato de referencia';
      const orden = sust.slice().sort((a, b) => PEB[b] - PEB[a]);
      const esperado = vals.slice().sort((a, b) => b - a)[orden.indexOf(id)];
      const got = num(/(-?[\d{},.−–]+)/.exec(norm(out.o[0].t).replace(/\\/g, ' '))[1]);
      return got === esperado ? null : 'se esperaba ' + esperado + ' °C para ' + id;
    });
  });

  t('qu35-14 · volatilidad: se evapora antes el de menor punto de ebullición', () => {
    recorrer('qu35-14', out => {
      const ids = ces(out.q).slice(0, 2);
      if (ids.some(i => PEB[i] == null)) return 'sin dato de referencia';
      const vol = PEB[ids[0]] < PEB[ids[1]] ? ids[0] : ids[1];
      return ces(out.o[0].t)[0] === vol ? null : 'se esperaba ' + vol;
    });
  });
};
