/* Rumbo · Química · figuras de partículas, laboratorio, tabla periódica, tendencias, orbitales y diagonales (T06).
 *
 * Registra en RFIS.K (contrato de fis-motor.js: spec => ({ svg, w, h, alt })):
 *   particulas, reaccionParticulas, lab, tablaPeriodica, tendenciaGrafica, orbitales, diagonales.
 * Requiere fis-motor.js (RFIS) y, para los datos, qui-cat-elementos.js (RQUI_CAT) y qui-motor.js (RQUI).
 * Estilos en qui.css (clases, no colores fijos: modo oscuro por variables CSS). Las posiciones salen de una semilla
 * derivada del spec: el mismo spec dibuja SIEMPRE la misma figura. Sin DOM: se ejecuta en node.
 * Expone también window.RQUI_FIG = { uni, atomClass, leyendaHtml, aufbau, configFallback }.
 */
(function () {
  'use strict';
  const W = typeof window !== 'undefined' ? window : globalThis;
  const L = W.RFIS;
  if (!L || !L.K) { console.error('Rumbo: qui-fig-particulas.js necesita fis-motor.js antes en index.html.'); return; }
  const K = L.K, P = L.prim, f1 = P.f1, esc = P.esc;
  const RQ = () => W.RQUI;
  const CAT = () => W.RQUI_CAT || {};
  const ELS = () => CAT().elementos || {};

  // ---------- Utilidades ----------
  const SIMB = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' ');
  const SUBS = '₀₁₂₃₄₅₆₇₈₉', SUPS = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  // Fórmula en texto Unicode (solo para alt y aria-label; en el dibujo se usa RQUI.svgF con subíndices reales).
  function uni(id) {
    let s = String(id).replace(/\s+/g, ''), ch = '';
    const m = s.match(/\^\{?(\d*)([+-])(\d*)\}?$/);
    if (m) { const d = m[1] || m[3]; ch = (d ? [...d].map(c => SUPS[c]).join('') : '') + (m[2] === '-' ? '⁻' : '⁺'); s = s.slice(0, m.index); }
    s = s.replace(/([A-Za-z)\]])(\d+)/g, (a, b, d) => b + [...d].map(c => SUBS[c]).join('')).replace(/\*/g, '·');
    return s + ch;
  }
  const fx = id => (RQ() && RQ().svgF ? RQ().svgF(id) : esc(uni(id)));
  const num = x => String(x).replace('.', ',');
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const prng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const T = (x, y, s, o) => {
    o = o || {};
    const cls = 'qf-t ' + (o.sz || 'qf-sm') + (o.b ? ' qf-b' : '') + (o.soft ? ' qf-soft' : '') + (o.i ? ' qf-i' : '') + (o.cls ? ' ' + o.cls : '');
    return `<text class="${cls}" x="${f1(x)}" y="${f1(y)}" text-anchor="${o.anchor || 'middle'}"${o.tl ? ` textLength="${o.tl}" lengthAdjust="spacingAndGlyphs"` : ''}${o.rot ? ` transform="rotate(${o.rot} ${f1(x)} ${f1(y)})"` : ''}>${o.raw ? s : esc(s)}</text>`;
  };
  const line = (x1, y1, x2, y2, cls) => `<line class="${cls}" x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}"/>`;
  const rect = (x, y, w, h, cls, rx) => `<rect class="${cls}" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}"${rx ? ` rx="${rx}"` : ''}/>`;
  // Flecha propia (no usa P.arrow: depende de un estado interno de L.fig y debe funcionar en node).
  function arr(x1, y1, x2, y2, cls, hcls, hl) {
    hl = hl || 8; const hw = hl * 0.5, a = Math.atan2(y2 - y1, x2 - x1), bx = x2 - hl * Math.cos(a), by = y2 - hl * Math.sin(a);
    const p = [[x2, y2], [bx + hw * Math.sin(a), by - hw * Math.cos(a)], [bx - hw * Math.sin(a), by + hw * Math.cos(a)]].map(q => f1(q[0]) + ',' + f1(q[1])).join(' ');
    return line(x1, y1, bx, by, cls) + `<polygon class="${hcls}" points="${p}"/>`;
  }
  const svgFin = (inner, w, h, alt) => ({ svg: `<g class="qf">${inner}</g>`, w, h, alt });

  // ---------- Átomos y clases de color ----------
  const COLOR_PROPIO = new Set('H C N O F Cl Br I S P Li Na K Mg Ca Al Fe Cu Zn Ag Au He Ne Ar'.split(' '));
  function atomClass(el) {
    if (COLOR_PROPIO.has(el)) return 'at-' + el;
    const e = ELS()[el] || {};
    const fam = { 'gas-noble': 'gn', alcalino: 'alc', alcalinoterreo: 'alt', halogeno: 'hal' }[e.familia];
    if (fam) return 'at-fam-' + fam;
    return 'at-fam-' + ({ metal: 'met', 'no metal': 'nm', metaloide: 'mtd' }[e.clase] || 'met');
  }
  function atomR(el) {
    const e = ELS()[el]; const rad = e && e.radio;
    return Math.max(5, Math.min(11, 4.2 + (rad || 75) * 0.045));
  }
  const nombreEl = el => (ELS()[el] && ELS()[el].nombre) || '';

  // ---------- Geometría de las partículas (esferas que se tocan, vista plana) ----------
  const LAY = new Map();
  function dirs(g, n, ang) {
    if (n === 1) return [0];
    if (n === 2) { if (g === 'angular') { const h = (ang || 104.5) / 2; return [270 - h, 270 + h]; } return [180, 0]; }
    if (n === 3) return [90, 210, 330];
    if (n === 4) return [45, 135, 225, 315];
    return Array.from({ length: n }, (_, i) => 90 + 360 * i / n);
  }
  const bounds = atoms => { let R = 0; atoms.forEach(a => { R = Math.max(R, Math.hypot(a.x, a.y) + a.r); }); return R; };
  function centrar(atoms) {
    const cx = atoms.reduce((s, a) => s + a.x, 0) / atoms.length, cy = atoms.reduce((s, a) => s + a.y, 0) / atoms.length;
    atoms.forEach(a => { a.x -= cx; a.y -= cy; });
    return atoms;
  }
  function enLinea(items) {
    // items: [{atoms, R}] o átomos sueltos → fila horizontal tocándose
    let x = 0, prev = null; const out = [];
    items.forEach(it => {
      const R = it.R, step = prev == null ? 0 : (prev + R) * 0.82;
      x += step; prev = R;
      it.atoms.forEach(a => out.push({ el: a.el, r: a.r, x: a.x + x, y: a.y, q: a.q }));
    });
    return centrar(out);
  }
  function cargaTxt(q) { const a = Math.abs(q); return (a > 1 ? a : '') + (q > 0 ? '+' : '−'); }
  function layout(id) {
    if (LAY.has(id)) return LAY.get(id);
    const q = RQ();
    if (!q) throw new Error('qui-fig-particulas.js necesita qui-motor.js (RQUI)');
    const pr = q.parse(id), comp = pr.comp, els = Object.keys(comp), total = els.reduce((s, e) => s + comp[e], 0);
    let atoms;
    if (total === 1) {
      const el = els[0];
      atoms = [{ el, r: atomR(el), x: 0, y: 0, q: pr.carga ? cargaTxt(pr.carga) : null }];
    } else {
      const M = (CAT().moleculas || {})[id], CM = (CAT().compuestos || {})[id];
      if (M && M.atomos && M.atomos.length === total) {
        const at = M.atomos.map(a => ({ el: a.el, r: atomR(a.el), x: 0, y: 0 }));
        if (M.xy) {
          const d0 = 12;
          at.forEach((a, i) => { a.x = M.xy[i][0] * d0; a.y = -M.xy[i][1] * d0; });
        } else {
          const ci = M.central ? at.findIndex(a => a.el === M.central) : -1;
          if (ci < 0 || at.length <= 2) {
            let x = 0; at.forEach((a, i) => { if (i) x += (at[i - 1].r + a.r) * 0.82; a.x = x; });
          } else {
            const per = at.map((a, i) => i).filter(i => i !== ci), ds = dirs(M.gMol, per.length, M.anguloNum && M.anguloNum[0]);
            per.forEach((i, k) => { const d = (at[ci].r + at[i].r) * 0.8, an = ds[k] * Math.PI / 180; at[i].x = d * Math.cos(an); at[i].y = -d * Math.sin(an); });
          }
        }
        atoms = centrar(at);
      } else if (CM && CM.iones && CM.iones.length === 2 && CM.iones.every(i => (CAT().iones || {})[i])) {
        const [ic, ia] = CM.iones, qc = CAT().iones[ic].carga, qa = CAT().iones[ia].carga;
        const g = (a, b) => (b ? g(b, a % b) : a), gg = g(Math.abs(qc), Math.abs(qa));
        const nC = Math.abs(qa) / gg, nA = Math.abs(qc) / gg;
        if (nC * qc + nA * qa === 0 && nC + nA <= 8) {
          const seq = []; let c = nC, a = nA, turnoA = nA >= nC;
          while (c + a > 0) { if ((turnoA && a > 0) || c === 0) { seq.push(ia); a--; } else { seq.push(ic); c--; } turnoA = !turnoA; }
          atoms = enLinea(seq.map(i => layout(i)));
        }
      }
      if (!atoms) {
        const list = []; els.forEach(el => { for (let i = 0; i < comp[el]; i++) list.push(el); });
        if (list.length > 40) throw new Error('Partícula demasiado grande para dibujarla: ' + id);
        const uno = els.filter(e => comp[e] === 1).sort((a, b) => atomR(b) - atomR(a))[0];
        if (els.length > 1 && uno) {
          const cen = { el: uno, r: atomR(uno), x: 0, y: 0 }, rest = list.filter((e, i) => !(e === uno && i === list.indexOf(uno)));
          const ds = dirs(null, rest.length);
          atoms = [cen].concat(rest.map((e, k) => { const r = atomR(e), d = (cen.r + r) * 0.8, an = ds[k] * Math.PI / 180; return { el: e, r, x: d * Math.cos(an), y: -d * Math.sin(an) }; }));
        } else if (list.length === 2) {
          atoms = centrar(list.map((e, i) => ({ el: e, r: atomR(e), x: i * (atomR(list[0]) + atomR(list[1])) * 0.82, y: 0 })));
        } else if (list.length > 6) {
          const ga = Math.PI * (3 - Math.sqrt(5));
          atoms = centrar(list.map((e, i) => { const r = atomR(e), d = Math.sqrt(i + 0.5) * 7.2; return { el: e, r, x: d * Math.cos(i * ga), y: d * Math.sin(i * ga) }; }));
        } else {
          const r = atomR(list[0]), d = r / Math.sin(Math.PI / list.length) * 0.88;
          atoms = list.map((e, i) => { const an = 2 * Math.PI * i / list.length - Math.PI / 2; return { el: e, r: atomR(e), x: d * Math.cos(an), y: d * Math.sin(an) }; });
        }
      }
    }
    const res = { atoms, R: bounds(atoms), id };
    LAY.set(id, res);
    return res;
  }

  function dibujaPart(lay, cx, cy, rot, sc, letras) {
    const c = Math.cos(rot), s = Math.sin(rot);
    return lay.atoms.slice().sort((a, b) => b.r - a.r).map(a => {
      const x = cx + (a.x * c - a.y * s) * sc, y = cy + (a.x * s + a.y * c) * sc, r = a.r * sc;
      let h = `<circle class="qa ${atomClass(a.el)}" cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}"/>`;
      if (a.q) h += `<text class="qa-t" x="${f1(x)}" y="${f1(y + Math.min(4, r * 0.38))}" text-anchor="middle" style="font-size:${f1(Math.min(11, Math.max(8, r * 1.1)))}px">${a.q}</text>`;
      else if (letras && r >= 6.6) h += `<text class="qa-t" x="${f1(x)}" y="${f1(y + r * 0.36)}" text-anchor="middle" style="font-size:${f1(Math.min(10, r * 1.05))}px">${esc(a.el)}</text>`;
      return h;
    }).join('');
  }

  // ---------- Colocación en un recuadro ----------
  // items: [{id, lay}] ; region {x,y,w,h} ; estado 's'|'l'|'g'|'ac' ; devuelve [{item, x, y, rot, sc}]
  function colocar(items, region, estado, rnd) {
    if (!items.length) return [];
    const orden = items.map((it, i) => i).sort((a, b) => items[b].lay.R - items[a].lay.R);
    for (let sc = 1; sc >= 0.42; sc *= 0.9) {
      const out = new Array(items.length);
      if (estado === 's') {
        const Rm = Math.max(...items.map(it => it.lay.R)) * sc, cell = Rm * 1.9, cols = Math.floor(region.w / cell);
        const rows = cols ? Math.ceil(items.length / cols) : 99;
        if (cols < 1 || rows * cell > region.h + 0.5) continue;
        // se reparten por especie alternando, para que se vea una mezcla homogénea
        const grupos = {}; items.forEach((it, i) => { (grupos[it.id] = grupos[it.id] || []).push(i); });
        const ks = Object.keys(grupos), seq = []; let quedan = true;
        for (let k = 0; quedan; k++) { quedan = false; ks.forEach(id => { if (grupos[id][k] != null) { seq.push(grupos[id][k]); quedan = true; } }); }
        seq.forEach((idx, n) => {
          const fila = Math.floor(n / cols), col = n % cols, enFila = Math.min(cols, items.length - fila * cols);
          out[idx] = { item: items[idx], x: region.x + region.w / 2 + (col - (enFila - 1) / 2) * cell, y: region.y + region.h - cell / 2 - fila * cell, rot: 0, sc };
        });
        return out;
      }
      const gap = estado === 'g' ? 6 : 1.2;
      let ok = true;
      for (const idx of orden) {
        const it = items[idx], R = it.lay.R * sc;
        let puesto = null;
        for (let t = 0; t < 700 && !puesto; t++) {
          const x = region.x + R + rnd() * Math.max(0, region.w - 2 * R), y = region.y + R + rnd() * Math.max(0, region.h - 2 * R);
          if (region.w < 2 * R || region.h < 2 * R) break;
          if (out.every(o => !o || Math.hypot(o.x - x, o.y - y) >= (o.item.lay.R * sc + R + gap))) puesto = { item: it, x, y, rot: rnd() * Math.PI * 2, sc };
        }
        if (!puesto) { ok = false; break; }
        out[idx] = puesto;
      }
      if (ok) return out;
    }
    throw new Error('Demasiadas partículas para el recuadro (' + items.length + ')');
  }

  const ESTADO_N = { s: 'sólido', l: 'líquido', g: 'gas', ac: 'disolución acuosa' };
  const ESTADO_T = { s: 'Sólido', l: 'Líquido', g: 'Gas', ac: 'Disolución acuosa' };
  function cajaSvg(x, y, w, h, estado) {
    let h2 = rect(x, y, w, h, 'qb', 3);
    if (estado === 'l' || estado === 'ac') h2 += rect(x + 1, y + h * 0.28, w - 2, h * 0.72 - 1, 'qb-liq');
    return h2;
  }
  const regionDe = (x, y, w, h, estado) => (estado === 'l' || estado === 'ac'
    ? { x: x + 5, y: y + h * 0.28 + 4, w: w - 10, h: h * 0.72 - 9 } : { x: x + 5, y: y + 5, w: w - 10, h: h - 10 });

  function expandir(especies) {
    const items = [];
    (especies || []).forEach(e => {
      const n = e.n == null ? 1 : e.n;
      if (!Number.isInteger(n) || n < 0) throw new Error('Cantidad de partículas no válida para ' + e.id);
      const lay = layout(e.id); for (let i = 0; i < n; i++) items.push({ id: e.id, lay });
    });
    if (items.length > 80) throw new Error('Demasiadas partículas en un recuadro');
    return items;
  }

  // Leyenda: colores por elemento (símbolo y nombre) y avisos extra. Devuelve { svg, h }.
  function leyenda(ids, y, Wd, extras) {
    const q = RQ(), seen = [], ion = ids.some(id => q.parse(id).carga !== 0);
    ids.forEach(id => Object.keys(q.parse(id).comp).forEach(el => { if (!seen.includes(el)) seen.push(el); }));
    let x = 8, yy = y + 8, h = '';
    const itemW = el => 28 + (el.length + nombreEl(el).length + 1) * 6;
    seen.forEach(el => {
      const w = itemW(el);
      if (x + w > Wd - 6) { x = 8; yy += 17; }
      h += `<circle class="qa ${atomClass(el)}" cx="${f1(x + 6)}" cy="${f1(yy - 3.5)}" r="6"/>` + T(x + 16, yy, el + (nombreEl(el) ? ' ' + nombreEl(el) : ''), { anchor: 'start', sz: 'qf-sm' });
      x += w;
    });
    (extras || []).forEach(t => {
      const w = 28 + t.length * 5.2;
      if (x + w > Wd - 6) { x = 8; yy += 17; }
      h += (t.svg || '').replace(/__X__/g, f1(x)).replace(/__Y__/g, f1(yy)) + T(x + 22, yy, t.txt || t, { anchor: 'start', sz: 'qf-sm' });
      x += 28 + (t.txt || t).length * 5.2;
    });
    if (ion) { yy += 17; h += T(8, yy, 'Los signos + y − dentro de la esfera indican la carga del ion.', { anchor: 'start', sz: 'qf-xs', soft: true }); }
    return { svg: h, h: yy - y + 6, elementos: seen };
  }
  const atomosTxt = ids => { const q = RQ(); const m = {}; ids.forEach(id => { const c = q.parse(id).comp; for (const el in c) m[el] = true; }); return Object.keys(m); };

  // ---------- particulas ----------
  K.particulas = s => {
    const cajas = s.cajas || [];
    if (!cajas.length) throw new Error('particulas: falta `cajas`');
    const n = cajas.length, cols = n <= 3 ? n : 2, rows = Math.ceil(n / cols);
    const Wd = 372, pad = 6, gap = 8, bw = (Wd - 2 * pad - (cols - 1) * gap) / cols, bh = cols === 3 ? 112 : 124, th = 17;
    const rnd0 = JSON.stringify(s);
    let h = '', ids = [];
    cajas.forEach((c, i) => {
      const col = i % cols, fila = Math.floor(i / cols), x = pad + col * (bw + gap), y = 4 + fila * (bh + th + 8) + th;
      const est = c.estado || 'g', items = expandir(c.especies);
      h += T(x + bw / 2, y - 5, c.titulo || ESTADO_T[est] || '', { sz: 'qf-md', b: true });
      h += cajaSvg(x, y, bw, bh, est);
      colocar(items, regionDe(x, y, bw, bh, est), est, prng(hash(rnd0 + '#' + i))).forEach(p => { h += dibujaPart(p.item.lay, p.x, p.y, p.rot, p.sc, true); });
      (c.especies || []).forEach(e => { if (!ids.includes(e.id)) ids.push(e.id); });
    });
    let H = 4 + rows * (bh + th + 8);
    let alt = `Diagrama de partículas con ${n} recuadro${n > 1 ? 's' : ''}. ` + cajas.map((c, i) => `${c.titulo || 'Recuadro ' + (i + 1)} (${ESTADO_N[c.estado || 'g']}): ` + ((c.especies || []).map(e => `${e.n == null ? 1 : e.n} de ${uni(e.id)}`).join(', ') || 'vacío') + '.').join(' ');
    if (s.leyenda !== false) {
      const lg = leyenda(ids, H, Wd);
      h += lg.svg; H += lg.h;
      alt += ' Cada esfera de color es un átomo: ' + lg.elementos.map(el => el + (nombreEl(el) ? ' (' + nombreEl(el) + ')' : '')).join(', ') + '.';
    }
    return svgFin(h, Wd, H, alt);
  };

  // ---------- reaccionParticulas ----------
  function conteoAt(m) {
    const q = RQ(), t = {};
    Object.keys(m).forEach(id => { const c = q.parse(id).comp; for (const el in c) t[el] = (t[el] || 0) + c[el] * m[id]; });
    return t;
  }
  function norm(o, nom) {
    const out = {};
    Object.keys(o || {}).forEach(id => {
      const n = o[id];
      if (!Number.isInteger(n) || n < 0) throw new Error('reaccionParticulas: cantidad no válida de ' + id + ' en ' + nom);
      if (n > 0) out[id] = n;
    });
    return out;
  }
  K.reaccionParticulas = s => {
    const q = RQ();
    const antes = norm(s.antes, 'antes'), despues = norm(s.despues, 'después');
    if (!Object.keys(antes).length) throw new Error('reaccionParticulas: no hay partículas antes de reaccionar');
    const cA = conteoAt(antes), cD = conteoAt(despues);
    if (!s.sinVerificar) {
      const els = Array.from(new Set(Object.keys(cA).concat(Object.keys(cD))));
      const mal = els.filter(el => (cA[el] || 0) !== (cD[el] || 0));
      if (mal.length) throw new Error('reaccionParticulas: los átomos no se conservan (' + mal.map(el => `${el}: ${cA[el] || 0} antes y ${cD[el] || 0} después`).join('; ') + ')');
    }
    let reactivos = null, productos = null;
    if (s.rx) {
      const sp = q.especiesRx(s.rx);
      reactivos = sp.filter(e => e.lado === 'r').map(e => e.id); productos = sp.filter(e => e.lado === 'p').map(e => e.id);
      Object.keys(antes).forEach(id => { if (!reactivos.includes(id)) throw new Error('reaccionParticulas: ' + id + ' no es reactivo de ' + s.rx); });
      Object.keys(despues).forEach(id => { if (!reactivos.includes(id) && !productos.includes(id)) throw new Error('reaccionParticulas: ' + id + ' no pertenece a ' + s.rx); });
    }
    const sobra = Object.keys(despues).filter(id => antes[id] != null && (reactivos ? reactivos.includes(id) : true));
    const est = s.estado || 'g', Wd = 372, bw = 150, bh = 128, y0 = 22, xa = 6, xd = Wd - 6 - bw;
    const rnd0 = JSON.stringify({ a: antes, d: despues, e: est });
    let h = '';
    const lados = [['Antes de reaccionar', antes, xa, 'A'], ['Después de reaccionar', despues, xd, 'D']];
    lados.forEach(([tit, m, x, k]) => {
      h += T(x + bw / 2, y0 - 7, tit, { sz: 'qf-md', b: true });
      h += cajaSvg(x, y0, bw, bh, est);
      const items = expandir(Object.keys(m).map(id => ({ id, n: m[id] })));
      colocar(items, regionDe(x, y0, bw, bh, est), est, prng(hash(rnd0 + k))).forEach(p => {
        h += dibujaPart(p.item.lay, p.x, p.y, p.rot, p.sc, true);
        if (k === 'D' && sobra.includes(p.item.id)) h += `<circle class="qp-sobra" cx="${f1(p.x)}" cy="${f1(p.y)}" r="${f1(p.item.lay.R * p.sc + 2.5)}"/>`;
      });
    });
    const mx = (xa + bw + xd) / 2, my = y0 + bh / 2;
    h += arr(mx - 18, my, mx + 18, my, 'qp-flecha', 'qp-flechah', 10) + T(mx, my - 8, 'reacción', { sz: 'qf-xs', soft: true });
    let H = y0 + bh + 6;
    if (s.etiquetas) {
      [[antes, xa], [despues, xd]].forEach(([m, x]) => { h += T(x + bw / 2, H + 8, '', { sz: 'qf-sm' }).replace('></text>', '>' + Object.keys(m).map((id, i) => (i ? ' + ' : '') + m[id] + ' ' + fx(id)).join('') + '</text>'); });
      H += 14;
    }
    const todos = Array.from(new Set(Object.keys(antes).concat(Object.keys(despues))));
    // Leyenda de colores + marcador del sobrante
    const lg = leyenda(todos, H, Wd);
    h += lg.svg; H += lg.h;
    if (sobra.length) {
      h += `<circle class="qp-sobra" cx="14" cy="${f1(H + 6)}" r="7"/>` + T(26, H + 10, 'Círculo punteado: sobrante (reactivo en exceso que no reaccionó)', { anchor: 'start', sz: 'qf-sm' });
      H += 20;
    }
    const txtM = m => Object.keys(m).map(id => `${m[id]} ${uni(id)}`).join(' + ') || 'nada';
    const conserva = Object.keys(cA).map(el => `${el}: ${cA[el]}`).join(', ');
    const alt = `Diagrama antes y después de la reacción. Antes: ${txtM(antes)}. Después: ${txtM(despues)}` + (sobra.length ? ` (sobrante: ${sobra.map(id => `${despues[id]} ${uni(id)}`).join(' y ')}, reactivo en exceso)` : '') + `. Los átomos se conservan (átomos de cada elemento: ${conserva}). Cada esfera de color es un átomo: ${lg.elementos.map(el => el + (nombreEl(el) ? ' (' + nombreEl(el) + ')' : '')).join(', ')}.`;
    return svgFin(h, Wd, H, alt);
  };

  // ---------- lab ----------
  const NICE_MAX = [10, 25, 50, 100, 250, 500, 1000];
  const ESC_PROBETA = { 10: [2, 0.5], 25: [5, 1], 50: [10, 2], 100: [20, 5], 250: [50, 10], 500: [100, 20], 1000: [200, 50] };
  const NOMBRE_LAB = { vaso: 'Vaso', probeta: 'Probeta', mechero: 'Mechero', balanza: 'Balanza' };
  K.lab = s => {
    const items = s.items || [];
    if (!items.length) throw new Error('lab: falta `items`');
    const cw = 96, Wd = Math.max(200, cw * items.length + 8), Hh = 178, base = 138;
    let h = '', alts = [];
    items.forEach((it, i) => {
      const cx = 4 + cw * i + cw / 2, u = it.unidad || (it.tipo === 'balanza' ? 'g' : 'mL'), lec = it.lectura;
      if (!NOMBRE_LAB[it.tipo]) throw new Error('lab: tipo desconocido ' + it.tipo);
      if (it.tipo === 'vaso') {
        const mx = it.max || [50, 100, 150, 250, 400, 600, 1000].find(v => lec == null || v >= lec / 0.92) || 1000, w = 56, ih = 84, top = base - ih;
        const fr = lec == null ? 0.55 : Math.min(1, lec / mx);
        h += rect(cx - w / 2, base - fr * ih, w, fr * ih, 'ql-liq');
        h += `<path class="ql-vidrio" style="fill:none" d="M${f1(cx - w / 2 - 4)},${f1(top - 3)} L${f1(cx - w / 2)},${f1(top)} L${f1(cx - w / 2)},${base - 4} Q${f1(cx - w / 2)},${base} ${f1(cx - w / 2 + 4)},${base} L${f1(cx + w / 2 - 4)},${base} Q${f1(cx + w / 2)},${base} ${f1(cx + w / 2)},${base - 4} L${f1(cx + w / 2)},${f1(top)} L${f1(cx + w / 2 + 4)},${f1(top - 3)}"/>`;
        for (let k = 1; k <= 4; k++) { const yy = base - ih * k / 4 * 0.98; h += line(cx + w / 2 - (k % 2 ? 9 : 14), yy, cx + w / 2, yy, 'ql-marca') + T(cx + w / 2 - 17, yy + 3, num(mx * k / 4), { anchor: 'end', sz: 'qf-xs' }); }
        alts.push(`vaso de precipitados graduado hasta ${num(mx)} ${u}` + (lec != null ? (it.mostrar ? ` con ${num(lec)} ${u} de líquido` : ' con líquido') : ''));
      } else if (it.tipo === 'probeta') {
        const mx = it.max || NICE_MAX.find(v => lec == null || v >= lec / 0.96) || 1000, [mj, mn] = it.marca ? [it.marca, it.paso || it.marca / 5] : ESC_PROBETA[mx] || [mx / 5, mx / 25];
        const w = 26, ih = 112, top = base - ih - 4, y0 = base - 8, escala = ih - 8;
        const fr = lec == null ? 0.5 : Math.min(1, lec / mx);
        h += rect(cx - w / 2, y0 - fr * escala, w, fr * escala + 4, 'ql-liq');
        h += `<path class="ql-vidrio" style="fill:none" d="M${f1(cx - w / 2 - 3)},${f1(top - 2)} L${f1(cx - w / 2)},${f1(top)} L${f1(cx - w / 2)},${base - 6} L${f1(cx + w / 2)},${base - 6} L${f1(cx + w / 2)},${f1(top)} L${f1(cx + w / 2 + 3)},${f1(top - 2)}"/>`;
        h += rect(cx - 19, base - 6, 38, 6, 'ql-vidrio', 2);
        for (let v = 0; v <= mx + 1e-9; v += mn) {
          const yy = y0 - v / mx * escala, mayor = Math.abs(v / mj - Math.round(v / mj)) < 1e-6;
          h += line(cx + w / 2 - (mayor ? 11 : 6), yy, cx + w / 2, yy, 'ql-marca');
          if (mayor) h += T(cx + w / 2 + 3, yy + 3, num(v), { anchor: 'start', sz: 'qf-xs' });
        }
        alts.push(`probeta de ${num(mx)} ${u} con marcas numeradas cada ${num(mj)} ${u} y divisiones de ${num(mn)} ${u}` + (lec != null ? (it.mostrar ? `; el nivel del líquido marca ${num(lec)} ${u}` : '; con líquido') : ''));
      } else if (it.tipo === 'mechero') {
        h += rect(cx - 20, base - 8, 40, 8, 'ql-metal', 3) + rect(cx - 5, base - 62, 10, 54, 'ql-metal', 2) + rect(cx - 9, base - 74, 18, 14, 'ql-metal', 3);
        h += `<path class="ql-llama" d="M${cx},${base - 120} C${cx + 15},${base - 100} ${cx + 12},${base - 82} ${cx},${base - 76} C${cx - 12},${base - 82} ${cx - 15},${base - 100} ${cx},${base - 120} Z"/>`;
        h += `<path class="ql-llama2" d="M${cx},${base - 96} C${cx + 7},${base - 88} ${cx + 6},${base - 80} ${cx},${base - 77} C${cx - 6},${base - 80} ${cx - 7},${base - 88} ${cx},${base - 96} Z"/>`;
        alts.push('mechero encendido con su llama');
      } else {
        const txt = lec == null ? '0,0' : (typeof lec === 'string' ? lec : num(lec));
        h += rect(cx - 40, base - 34, 80, 34, 'ql-metal', 4) + rect(cx - 34, base - 28, 68, 18, 'ql-pant', 2);
        h += `<text class="ql-num" x="${f1(cx)}" y="${base - 15}" text-anchor="middle" style="font-size:12px">${esc(txt)} ${esc(u)}</text>`;
        h += rect(cx - 30, base - 44, 60, 8, 'ql-metal', 3) + line(cx, base - 36, cx, base - 34, 'ql-marca');
        alts.push(`balanza digital que marca ${txt} ${u}`);
      }
      h += T(cx, base + 20, it.rotulo || NOMBRE_LAB[it.tipo], { sz: 'qf-sm', b: true });
    });
    return svgFin(h, Wd, Hh, 'Material de laboratorio: ' + alts.join('; ') + '.');
  };

  // ---------- tabla periódica ----------
  const ROM = ['IA', 'IIA', 'IIIB', 'IVB', 'VB', 'VIB', 'VIIB', 'VIIIB', 'VIIIB', 'VIIIB', 'IB', 'IIB', 'IIIA', 'IVA', 'VA', 'VIA', 'VIIA', 'VIIIA'];
  const PER = [[3, 2], [11, 3], [19, 4], [37, 5], [55, 6], [87, 7]];
  function pos(z) {
    if (z === 1) return { r: 1, c: 1 };
    if (z === 2) return { r: 1, c: 18 };
    if ((z >= 57 && z <= 71) || (z >= 89 && z <= 103)) return { f: z <= 71 ? 1 : 2, c: 3 + (z - (z <= 71 ? 57 : 89)) };
    let z0 = 3, p = 2; PER.forEach(([a, pp]) => { if (z >= a) { z0 = a; p = pp; } });
    const i = z - z0;
    if (p <= 3) return { r: p, c: i < 2 ? i + 1 : i + 11 };
    if (p <= 5) return { r: p, c: i < 2 ? i + 1 : i < 12 ? i + 1 : i + 1 };
    // periodos 6 y 7: s (2), f (15, aparte), d (9), p (6)
    if (i < 2) return { r: p, c: i + 1 };
    const j = z - (p === 6 ? 72 : 104);   // 0..8 d, 9..14 p
    return { r: p, c: j < 9 ? 4 + j : 13 + (j - 9) };
  }
  function bloqueDe(z) {
    const e = ELS()[SIMB[z - 1]]; if (e && e.bloque) return e.bloque;
    const p = pos(z); if (p.f) return 'f';
    if (z <= 2 || p.c <= 2) return 's'; return p.c <= 12 ? 'd' : 'p';
  }
  const TEND = {
    radio: { n: 'Radio atómico', v: 'abajo', h: 'izquierda' },
    ei1: { n: 'Energía de ionización', v: 'arriba', h: 'derecha' },
    en: { n: 'Electronegatividad', v: 'arriba', h: 'derecha', nota: ' (sin gases nobles)' },
    ae: { n: 'Afinidad electrónica', v: 'arriba', h: 'derecha', nota: ' (tendencia general)' },
    metalico: { n: 'Carácter metálico', v: 'abajo', h: 'izquierda' }
  };
  K.tablaPeriodica = s => {
    const C = 20, ML = 16, MR = 14, X0 = ML, grupos = s.grupos !== false, Y0 = grupos ? 38 : 4, Wd = ML + 18 * C + MR;
    const bloques = s.bloques !== false, vacia = !!s.vacia, marcas = s.marcas || {}, res = s.resaltar || [];
    const yF = Y0 + 7 * C + 10;
    const cx = c => X0 + (c - 0.5) * C;
    let h = '', hl = '';
    if (grupos) {
      for (let g = 1; g <= 18; g++) h += T(cx(g), Y0 - 25, String(g), { sz: 'qf-xs', b: true });
      ROM.forEach((r, i) => { if (i === 7 || i === 9) return; h += T(i === 8 ? cx(9) : cx(i + 1), Y0 - 6, r, { sz: 'qf-xs', soft: true, tl: /^V.{3,}/.test(r) ? C - 3 : null }); });
      h += `<path class="qt-grp" d="M${f1(X0 + 7 * C + 2)},${Y0 - 21} L${f1(X0 + 7 * C + 2)},${Y0 - 17} L${f1(X0 + 10 * C - 2)},${Y0 - 17} L${f1(X0 + 10 * C - 2)},${Y0 - 21}"/>`;
    }
    for (let p = 1; p <= 7; p++) h += T(ML - 8, Y0 + (p - 0.5) * C + 3, String(p), { sz: 'qf-xs', b: true });
    const hay = [];
    for (let z = 1; z <= 118; z++) {
      const sym = SIMB[z - 1], p = pos(z), b = bloqueDe(z);
      const x = X0 + (p.c - 1) * C, y = p.f ? yF + (p.f - 1) * C : Y0 + (p.r - 1) * C;
      const marca = marcas[sym], esRes = res.includes(sym), cat = !!ELS()[sym];
      const mostrar = marca != null ? String(marca) : (vacia ? '' : sym);
      let r = rect(x, y, C, C, 'qt-b ' + (bloques ? 'qt-' + b : 'qt-n'));
      if (mostrar) r += T(x + C / 2, y + C / 2 + 3.4, mostrar, { sz: 'qf-xs', b: cat || marca != null, cls: marca != null ? 'qt-marca' : (cat ? '' : 'qt-dim') });
      h += r;
      if (esRes || marca != null) hl += rect(x + 1, y + 1, C - 2, C - 2, 'qt-hl');
      if (esRes && !vacia && marca == null) hay.push(sym + (nombreEl(sym) ? ' (' + nombreEl(sym) + ')' : ''));
    }
    // casillas de los lantánidos y actínidos (marcadores)
    [[6, '*'], [7, '**']].forEach(([p, t]) => {
      const x = X0 + 2 * C, y = Y0 + (p - 1) * C;
      h += rect(x, y, C, C, 'qt-b ' + (bloques ? 'qt-ph' : 'qt-n')) + T(x + C / 2, y + C / 2 + 4, t, { sz: 'qf-sm', b: true });
    });
    h += T(X0 + 1.5 * C, yF + C / 2 + 4, '*', { sz: 'qf-sm', b: true }) + T(X0 + 1.5 * C, yF + 1.5 * C + 4, '**', { sz: 'qf-sm', b: true });
    h += hl;
    let alt = 'Tabla periódica de los elementos' + (grupos ? ', con los grupos numerados del 1 al 18 y su notación con letras A y B (IA a VIIIA y IB a VIIIB)' : '') + ' y los periodos 1 a 7' + (bloques ? '. Los bloques tienen colores distintos: s (grupos 1 y 2 y el helio), p (grupos 13 a 18), d (grupos 3 a 12) y f (lantánidos y actínidos, en las dos filas inferiores)' : '') + '.';
    // tendencia
    if (s.tendencia) {
      const td = TEND[s.tendencia];
      if (!td) throw new Error('tablaPeriodica: tendencia desconocida ' + s.tendencia);
      const xv = Wd - 7, yt = Y0 + 2, yb = Y0 + 7 * C - 2, yh = Y0 + C / 2, xl = X0 + 2 * C + 6, xr = X0 + 16 * C - 6;
      h += td.v === 'arriba' ? arr(xv, yb, xv, yt, 'qt-tend', 'qt-tendh', 9) : arr(xv, yt, xv, yb, 'qt-tend', 'qt-tendh', 9);
      h += td.h === 'derecha' ? arr(xl, yh, xr, yh, 'qt-tend', 'qt-tendh', 9) : arr(xr, yh, xl, yh, 'qt-tend', 'qt-tendh', 9);
      const tx = X0 + 2 * C + 4, ty = Y0 + C + 13;
      h += T(tx, ty, td.n + (td.nota || ''), { anchor: 'start', sz: 'qf-sm', b: true, cls: 'qt-tendt' });
      const vtxt = td.v === 'arriba' ? 'Aumenta hacia arriba, en un grupo' : 'Aumenta hacia abajo, en un grupo';
      const htxt = td.h === 'derecha' ? 'Aumenta hacia la derecha, en un periodo' : 'Aumenta hacia la izquierda, en un periodo';
      h += T(tx, ty + 13, vtxt, { anchor: 'start', sz: 'qf-xs', cls: 'qt-tendt' }) + T(tx, ty + 25, htxt, { anchor: 'start', sz: 'qf-xs', cls: 'qt-tendt' });
      alt += ` Flechas de tendencia de ${td.n.toLowerCase()}: aumenta ${td.v === 'arriba' ? 'hacia arriba' : 'hacia abajo'} en un grupo y ${td.h === 'derecha' ? 'hacia la derecha' : 'hacia la izquierda'} en un periodo` + (td.nota ? td.nota + '.' : '.');
    }
    // leyenda
    let H = yF + 2 * C + 10, lx = 8;
    if (bloques) {
      [['s', 'bloque s'], ['p', 'bloque p'], ['d', 'bloque d'], ['f', 'bloque f']].forEach(([k, t]) => { h += rect(lx, H - 8, 12, 12, 'qt-b qt-' + k) + T(lx + 17, H + 2, t, { anchor: 'start', sz: 'qf-sm' }); lx += 70; });
    }
    if (res.length || Object.keys(marcas).length) { h += rect(lx + 2, H - 8, 12, 12, 'qt-hl') + T(lx + 19, H + 2, Object.keys(marcas).length ? 'casilla marcada' : 'resaltado', { anchor: 'start', sz: 'qf-sm' }); }
    H += 12;
    if (hay.length) alt += ' Elementos resaltados: ' + hay.join(', ') + '.';
    else if (res.length || Object.keys(marcas).length) alt += ` Hay ${res.length + Object.keys(marcas).length} casilla(s) marcada(s) sin nombre del elemento` + (Object.keys(marcas).length ? ' (letras ' + Object.keys(marcas).map(k => marcas[k]).join(', ') + ')' : '') + '.';
    return svgFin(h, Wd, H, alt);
  };

  // ---------- tendenciaGrafica ----------
  const PROP = {
    radio: { t: 'Radio atómico (pm)', min: 0 }, ei1: { t: 'Energía de ionización (kJ/mol)', min: 0 }, en: { t: 'Electronegatividad', min: 0 },
    ae: { t: 'Afinidad electrónica (kJ/mol)', min: 0 }, radioIonico: { t: 'Radio iónico (pm)', min: 0 }
  };
  function pasoBonito(max) {
    for (const base of [1, 2, 2.5, 5, 10]) for (const e of [-1, 0, 1, 2, 3]) { const st = base * Math.pow(10, e); if (max / st <= 6) return st; }
    return max / 5;
  }
  K.tendenciaGrafica = s => {
    const pp = PROP[s.prop];
    if (!pp) throw new Error('tendenciaGrafica: propiedad no admitida ' + s.prop);
    const E = ELS(), ids = s.elementos || [];
    if (ids.length < 2) throw new Error('tendenciaGrafica: se necesitan al menos 2 elementos');
    const pts = ids.map((id, k) => {
      const el = String(id).match(/^[A-Z][a-z]?/)[0], e = E[el];
      if (!e) throw new Error('tendenciaGrafica: elemento fuera del catálogo ' + el);
      const v = s.prop === 'radioIonico' ? (e.radioIonico || {})[id] : e[s.prop];
      return { id, el, e, v, k };
    }).sort((a, b) => a.e.z - b.e.z || a.k - b.k);
    const con = pts.filter(p => p.v != null), sin = pts.filter(p => p.v == null);
    if (con.length < 2) throw new Error('tendenciaGrafica: faltan datos de ' + s.prop);
    const Wd = 360, Hh = 262, ml = 52, mr = 14, mt = 16, mb = 62, pw = Wd - ml - mr, ph = Hh - mt - mb;
    const vmax = Math.max(...con.map(p => p.v)) * 1.1, st = pasoBonito(vmax), top = Math.ceil(vmax / st - 1e-9) * st;
    const yv = v => mt + ph - (v - pp.min) / (top - pp.min) * ph;
    let h = '';
    for (let v = pp.min; v <= top + 1e-9; v += st) {
      h += line(ml, yv(v), ml + pw, yv(v), 'qg-grid') + T(ml - 5, yv(v) + 3.5, num(Math.round(v * 100) / 100), { anchor: 'end', sz: 'qf-xs' });
    }
    h += `<path class="qg-eje" d="M${ml},${mt - 4} L${ml},${mt + ph} L${ml + pw + 4},${mt + ph}"/>`;
    const n = pts.length, slot = pw / n, px = i => ml + (i + 0.5) * slot;
    const mismoPer = pts.every(p => p.e.periodo === pts[0].e.periodo), mismoGr = pts.every(p => p.e.grupo === pts[0].e.grupo);
    const seg = con.map(p => [px(pts.indexOf(p)), yv(p.v)]);
    h += `<polyline class="qg-line" points="${seg.map(q => f1(q[0]) + ',' + f1(q[1])).join(' ')}"/>`;
    pts.forEach((p, i) => {
      const x = px(i);
      h += T(x, mt + ph + 14, '', { sz: 'qf-sm', b: true }).replace('></text>', '>' + fx(p.id) + '</text>');
      if (mismoPer && !mismoGr) h += T(x, mt + ph + 26, 'grupo ' + p.e.grupo, { sz: 'qf-xs', soft: true });
      else if (mismoGr && !mismoPer) h += T(x, mt + ph + 26, 'periodo ' + p.e.periodo, { sz: 'qf-xs', soft: true });
      if (p.v != null) {
        h += `<circle class="qg-pt" cx="${f1(x)}" cy="${f1(yv(p.v))}" r="4.6"/>`;
        if (s.valores) h += T(x, yv(p.v) - 9, num(p.v), { sz: 'qf-xs', b: true });
      } else h += T(x, mt + ph - 6, 'sin dato', { sz: 'qf-xs', soft: true, i: true });
    });
    const xt = mismoPer ? `Elementos del periodo ${pts[0].e.periodo}, de izquierda a derecha en la tabla` : mismoGr ? `Elementos del grupo ${pts[0].e.grupo}, de arriba hacia abajo en la tabla` : 'Elementos (de menor a mayor número atómico)';
    h += T(ml + pw / 2, Hh - 8, xt, { sz: 'qf-sm' }) + T(13, mt + ph / 2, pp.t, { sz: 'qf-sm', rot: -90 });
    const alt = `Gráfica de ${pp.t.replace(/ \(.*\)/, '').toLowerCase()} (eje vertical, de 0 a ${num(top)}) contra los elementos ${pts.map(p => uni(p.id)).join(', ')} (eje horizontal). ` + (s.valores ? 'Valores: ' + con.map(p => `${uni(p.id)} ${num(p.v)}`).join(', ') + '. ' : 'Los puntos están unidos por una línea punteada. ') + (sin.length ? 'Sin dato: ' + sin.map(p => uni(p.id)).join(', ') + '.' : '');
    return svgFin(h, Wd, Hh, alt.trim());
  };

  // ---------- Aufbau y configuración (para orbitales y diagonales) ----------
  const AUF = '1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p'.split(' ').map(sub => ({ sub, n: +sub[0], l: 'spdf'.indexOf(sub[1]), k: +sub[0] + 'spdf'.indexOf(sub[1]) }));
  function aufbau(hasta) {
    const i = hasta ? AUF.findIndex(o => o.sub === hasta) : AUF.length - 1;
    if (hasta && i < 0) throw new Error('Subnivel desconocido: ' + hasta);
    return AUF.slice(0, i + 1).map(o => Object.assign({}, o));
  }
  const LN = { s: 0, p: 1, d: 2, f: 3 };
  function parseCfg(str) { const out = []; String(str).replace(/(\d)([spdf])\^\{(\d+)\}/g, (m, n, l, e) => { out.push({ sub: n + l, e: +e }); return m; }); return out; }
  // Reserva si RQUI.est no existe todavía: átomos (campo configCompleta del catálogo) e iones (se quita de n más alto, luego l más alto; aniones por Aufbau).
  function configFallback(id) {
    const m = String(id).match(/^([A-Z][a-z]?)(?:\^(\d*)([+-]))?$/);
    if (!m) throw new Error('orbitales: especie no válida ' + id);
    const el = ELS()[m[1]];
    if (!el || !el.configCompleta) throw new Error('orbitales: elemento sin configuración en el catálogo: ' + m[1]);
    const q = m[3] ? (m[3] === '+' ? 1 : -1) * (m[2] ? +m[2] : 1) : 0;
    let c = parseCfg(el.configCompleta);
    if (q > 0) for (let i = 0; i < q; i++) { const cand = c.filter(x => x.e > 0).sort((a, b) => (+b.sub[0] - +a.sub[0]) || (LN[b.sub[1]] - LN[a.sub[1]])); cand[0].e--; }
    else if (q < 0) {
      let tot = el.z - q; c = [];
      aufbau().forEach(o => { const cap = 2 * (2 * o.l + 1), e = Math.min(cap, tot); if (e > 0) c.push({ sub: o.sub, e }); tot -= e; });
    }
    return c;
  }
  function cajasHund(e, l) {
    const nb = 2 * l + 1, cajas = Array.from({ length: nb }, () => []);
    for (let i = 0; i < Math.min(e, nb); i++) cajas[i].push('↑');
    for (let i = 0; i < e - nb; i++) cajas[i].push('↓');
    return cajas;
  }
  function orbitalesDe(id, subs) {
    const q = RQ();
    if (q && q.est && typeof q.est.orbitales === 'function') return q.est.orbitales(id, subs);
    const c = configFallback(id);
    return subs.map(sub => { const x = c.find(y => y.sub === sub); return { sub, cajas: cajasHund(x ? x.e : 0, LN[sub[1]]) }; });
  }

  // ---------- orbitales ----------
  K.orbitales = s => {
    if (!s.id) throw new Error('orbitales: falta `id`');
    let subs = s.subs;
    if (!subs || !subs.length) {
      const c = configFallback(s.id).filter(x => x.e > 0), ord = aufbau().map(o => o.sub);
      subs = c.sort((a, b) => ord.indexOf(a.sub) - ord.indexOf(b.sub)).slice(-2).map(x => x.sub);
    }
    const ord = aufbau().map(o => o.sub);
    subs = subs.slice().sort((a, b) => ord.indexOf(a) - ord.indexOf(b));
    const datos = orbitalesDe(s.id, subs);
    const B = 26, Wd = 360, x0 = 62, rowH = 46, top = s.oculto ? 12 : 30, vacio = !!s.vacio;
    let h = '';
    if (!s.oculto) h += T(Wd / 2, 17, '', { sz: 'qf-lg', b: true }).replace('></text>', '>' + fx(s.id) + '</text>');
    const nR = datos.length, Hr = top + nR * rowH + 44;
    const yRow = i => top + (nR - 1 - i) * rowH;   // energía creciente hacia arriba
    datos.forEach((d, i) => {
      const y = yRow(i);
      h += T(x0 - 8, y + B / 2 + 5, d.sub, { anchor: 'end', sz: 'qf-md', b: true });
      d.cajas.forEach((cj, k) => {
        const x = x0 + k * B;
        h += rect(x, y, B, B, 'qo-box');
        if (!vacio) {
          const arriba = cj.includes('↑'), abajo = cj.includes('↓'), cx = x + B / 2;
          const up = xx => arr(xx, y + B - 5, xx, y + 5, 'qo-e', 'qo-eh', 7), dn = xx => arr(xx, y + 5, xx, y + B - 5, 'qo-e', 'qo-eh', 7);
          if (arriba && abajo) h += up(cx - 4.5) + dn(cx + 4.5); else if (arriba) h += up(cx); else if (abajo) h += dn(cx);
        }
        if (s.ml) { const ml = k - Math.floor(d.cajas.length / 2); h += T(x + B / 2, y + B + 11, (ml > 0 ? '+' : ml < 0 ? '−' : '') + Math.abs(ml), { sz: 'qf-xs', soft: true }); }
      });
      if (s.orden !== false && nR > 1) h += T(x0 + d.cajas.length * B + 10, y + B / 2 + 4, (i + 1) + '.º', { anchor: 'start', sz: 'qf-xs', soft: true });
    });
    h += arr(14, top + nR * rowH - 16, 14, top + 2, 'qo-en', 'qo-enh', 8) + T(3, top + nR * rowH - 5, 'Energía', { sz: 'qf-xs', cls: 'qt-tendt', anchor: 'start' });
    const yl = Hr - 22;
    h += T(8, yl, 'Cada casilla es un orbital. ↑ y ↓ son electrones con espines opuestos.', { anchor: 'start', sz: 'qf-xs', soft: true });
    h += T(8, yl + 13, nR > 1 ? '1.º, 2.º…: orden de llenado (de abajo hacia arriba).' : '', { anchor: 'start', sz: 'qf-xs', soft: true });
    const desc = datos.map(d => `${d.sub}: ` + d.cajas.map(cj => (cj.length ? cj.join('') : 'vacía')).join(' | ')).join('; ');
    const alt = (s.oculto ? 'Diagrama de orbitales' : `Diagrama de orbitales de ${uni(s.id)}`) + ' con casillas por subnivel, de menor a mayor energía: ' + (vacio ? datos.map(d => `${d.sub} (${d.cajas.length} casillas vacías)`).join(', ') : desc.replace(/↑/g, 'espín arriba ').replace(/↓/g, 'espín abajo ').replace(/\s+\|/g, ' |')) + '.';
    return svgFin(h, Wd, Hr, alt);
  };

  // ---------- diagonales ----------
  K.diagonales = s => {
    const lista = aufbau(s.hasta || '7p'), res = [].concat(s.resaltar || []);
    const nmax = Math.max(...lista.map(o => o.n)), cw = 72, ch = 34, xl = 78, yt = 40, Wd = 350;
    const px = l => xl + l * cw, py = n => yt + (n - 1) * ch;
    let h = '';
    ['s', 'p', 'd', 'f'].forEach((t, l) => { if (lista.some(o => o.l === l)) h += T(px(l), 14, t, { sz: 'qf-md', b: true }) + T(px(l), 26, 'máx. ' + 2 * (2 * l + 1) + ' e⁻', { sz: 'qf-xs', soft: true }); });
    for (let n = 1; n <= nmax; n++) h += T(14, py(n) + 4, 'n = ' + n, { anchor: 'start', sz: 'qf-xs', soft: true });
    // flechas diagonales: una por cada suma n + l
    const ks = Array.from(new Set(lista.map(o => o.k)));
    let hd = '';
    ks.forEach(k => {
      const mem = lista.filter(o => o.k === k); if (!mem.length) return;
      const a = mem[0], b = mem[mem.length - 1];
      const x1 = px(a.l) + 28, y1 = py(a.n) - 14, x2 = px(b.l) - 28, y2 = py(b.n) + 14;
      hd += arr(x1, y1, x2, y2, 'qd-arr', 'qd-arrh', 9);
    });
    h += hd;
    lista.forEach(o => {
      h += rect(px(o.l) - 22, py(o.n) - 10, 44, 20, res.includes(o.sub) ? 'qd-hl' : 'qd-cel', 10) + T(px(o.l), py(o.n) + 4, o.sub, { sz: 'qf-md', b: true });
    });
    let H = yt + (nmax - 1) * ch + 28;
    h += T(8, H, 'Orden de llenado (siguiendo las flechas):', { anchor: 'start', sz: 'qf-sm', b: true });
    const por = 8; for (let i = 0; i < lista.length; i += por) { H += 14; h += T(8, H, lista.slice(i, i + por).map(o => o.sub).join(' → ') + (i + por < lista.length ? ' →' : ''), { anchor: 'start', sz: 'qf-sm' }); }
    H += 8;
    const alt = `Diagrama de las diagonales (regla de Aufbau): subniveles s, p, d y f en columnas y niveles n = 1 a ${nmax} en filas; las flechas diagonales dan el orden de llenado: ${lista.map(o => o.sub).join(', ')}.` + (res.length ? ' Resaltado: ' + res.join(', ') + '.' : '');
    return svgFin(h, Wd, H, alt);
  };

  // ---------- Leyenda HTML de la paleta ----------
  function leyendaHtml() {
    const at = el => `<span class="qleg-i"><span class="qleg-d ${atomClass(el)}" style="background:var(--at-${COLOR_PROPIO.has(el) ? el : 'gn'})"></span>${el} ${nombreEl(el) || ''}</span>`;
    const bl = (k, t) => `<span class="qleg-i"><span class="qleg-d qleg-q" style="background:var(--q-${k})"></span>${t}</span>`;
    const ln = (v, t) => `<span class="qleg-i" style="color:var(--${v})"><span class="qleg-l"></span>${t}</span>`;
    return '<div class="qleg" role="group" aria-label="Colores de la química">' + ['H', 'C', 'N', 'O', 'Cl', 'S', 'Na', 'Fe'].map(at).join('')
      + bl('s', 'bloque s') + bl('p', 'bloque p') + bl('d', 'bloque d') + bl('f', 'bloque f')
      + ln('q-reac', 'reactivo') + ln('q-prod', 'producto') + ln('q-sobra', 'sobrante') + ln('q-ox', 'se oxida') + ln('q-red', 'se reduce') + '</div>';
  }
  W.RQUI_FIG = { uni, atomClass, leyendaHtml, aufbau, configFallback, posicion: pos, simbolos: SIMB };
  L.FIGS = Object.keys(K);
})();
