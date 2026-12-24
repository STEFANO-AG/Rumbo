/* Rumbo · Química · Kit de autoría compartido (window.RQUI_K).
 * Lo usan todos los archivos data-qui-*.js y lo lee el ensamblador data-qui.js.
 *  - K.teo(): clase tipo pizarra con cada idea en los TRES niveles de Johnstone
 *    (macroscópico, submicroscópico, simbólico).
 *  - K.tt() / K.rep() / K.num(): plantillas de ítems (concepto de uno, dos o tres niveles, representación,
 *    numérico) con opciones barajadas, distractores con su error (mis) y la forma que espera app.js.
 *  - K.MIS: catálogo de concepciones erróneas (las 19 de la especificación, §3) y de errores de
 *    procedimiento (§6). Cada entrada: { tipo, t, exp, tema, micro, n? }.
 *      t     idea o error en lenguaje simple y SIN fórmulas (curso.js lo muestra como texto plano);
 *      exp   explicación correcta en TeX ($...$, con \ce{...}); curso.js la pasa por L.tex;
 *      tema  subtema donde se estudia (id de temario-qui.js); micro  microlección asociada (clave de K.MICRO).
 *  - K.MICRO: microlecciones del prerrequisito exacto: { t, tema, html } (html admite $...$ y \ce{...}).
 * Requiere, antes en index.html: katex(+mhchem), fis-motor.js, temario-qui.js y qui-motor.js.
 * Ninguna fórmula química va en texto plano: siempre \ce{...} dentro de $...$.
 */
(function () {
  'use strict';
  const W = window, L = W.RFIS;
  if (!L) console.error('Rumbo: data-qui-comun.js necesita fis-motor.js antes en index.html.');
  const tx = String.raw;
  const K = W.RQUI_K = {};

  // ---------- Avisos de autoría (las pruebas de T10 los leen; no rompen la app) ----------
  const avisos = K.avisos = [];
  const aviso = m => { if (avisos.indexOf(m) < 0) { avisos.push(m); if (W.console && console.warn) console.warn('Rumbo · RQUI_K: ' + m); } };

  // ---------- Temario y banderas ----------
  Object.defineProperty(K, 'T', { get: () => W.RUMBO_TEMARIO_QUI, enumerable: true });
  K.act = flag => { const T = W.RUMBO_TEMARIO_QUI; return !!(T && T.activar && T.activar[flag]); };

  // ---------- Ayudantes ----------
  K.$ = s => '$' + s + '$';
  K.tx = tx;
  K.shuf = (R, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R.int(0, i); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  K.pickN = (R, a, k) => K.shuf(R, a).slice(0, k);
  // Decimales para mostrar al menos 2 cifras significativas.
  function dd(v) {
    const a = Math.abs(v); if (!a) return 0;
    let ex = 0; while (ex < 3 && Math.abs(Math.round(a * Math.pow(10, ex)) - a * Math.pow(10, ex)) > 1e-7) ex++;
    return Math.max(ex, Math.min(3, Math.max(0, 1 - Math.floor(Math.log10(a)))));
  }
  K.dd = dd;
  // Nombre de la partícula que representa la fórmula de una especie del catálogo (según su enlace):
  // 'átomo' (gases nobles, metales y redes covalentes de un solo elemento como el carbono), 'unidad fórmula'
  // (compuestos iónicos y redes covalentes como el SiO₂) o 'molécula' (sustancias moleculares).
  K.particula = id => {
    const Q = W.RQUI; let sp = null;
    try { sp = Q && Q.sp ? Q.sp(id) : null; } catch (e) { sp = null; }
    if (!sp) { aviso('K.particula: especie fuera del catálogo: ' + id); return 'molécula'; }
    const red = /red covalente|no forma mol[ée]culas/i.test(sp.nota || '');
    if (sp.enlace === 'ionico') return 'unidad fórmula';
    if (sp.enlace === 'metalico' || sp.enlace == null) return 'átomo';
    if (red) return sp.clase === 'elemento' ? 'átomo' : 'unidad fórmula';
    return 'molécula';
  };

  // ======================================================================================
  // K.teo · clase tipo pizarra en los tres niveles
  // ======================================================================================
  // Texto → HTML: una cadena que ya empieza con una etiqueta se deja; si no, va en <p>. Un arreglo es una lista.
  const para = s => {
    if (s == null || s === '' || s === false) return '';
    if (Array.isArray(s)) return '<ul>' + s.map(x => '<li>' + x + '</li>').join('') + '</ul>';
    s = String(s);
    return /^\s*</.test(s) ? s : '<p>' + s + '</p>';
  };
  const figHtml = f => {
    if (!f) return '';
    if (typeof f === 'string') return f;
    if (L && typeof L.fig === 'function') return L.fig(f);
    return '';
  };
  const NIV = [['macro', 'Lo que se ve'], ['submicro', 'Las partículas'], ['simbolico', 'Cómo se escribe']];
  // o = { intro, ideas: [{ t, macro, submicro, simbolico, fig? }], regla, si, no, porque, convenciones, extra }
  K.teo = o => {
    o = o || {};
    let h = '<div class="board q3">';
    h += para(o.intro);
    (o.ideas || []).forEach((id, i) => {
      h += '<div class="idea3">' + (id.t ? '<h4>' + id.t + '</h4>' : '') + '<div class="niv3">';
      NIV.forEach(([k, rot]) => {
        if (id[k] == null || id[k] === '') { aviso('K.teo: la idea ' + (i + 1) + (id.t ? ' («' + id.t + '»)' : '') + ' no trae el nivel «' + k + '».'); return; }
        h += '<div data-nivel="' + k + '"><b>' + rot + '</b>' + para(id[k]) + '</div>';
      });
      h += '</div>' + figHtml(id.fig) + '</div>';
    });
    if (o.regla) h += '<div class="law">' + o.regla + '</div>';
    if (o.si || o.no) {
      h += '<div class="when">' + (o.si ? '<div><b>Cuándo usarla</b>' + para(o.si) + '</div>' : '') + (o.no ? '<div><b>Cuándo NO</b>' + para(o.no) + '</div>' : '') + '</div>';
    }
    if (o.porque) h += '<div class="porque"><h4>¿Por qué funciona así?</h4>' + para(o.porque) + '</div>';
    if (o.convenciones) h += '<div class="conv"><b>Convenciones de este tema</b>' + para(o.convenciones) + '</div>';
    if (o.extra) h += o.extra;
    return h + '</div>';
  };

  // ======================================================================================
  // Plantillas de ítems
  // ======================================================================================
  const norm = x => (typeof x === 'string' ? { t: x, mis: null } : { t: x.t, mis: x.mis || null });
  const KEYS_PROPIOS = ['ok', 'wr', 'why', 'dis', 'u', 'd', 'f', 'noExtra', 'nopt'];
  // Copia lo que app.js sabe leer (q, fig, sol, key, especies, rx, masas, conv, h, ans, verif…).
  function base(o, kind) {
    const out = {};
    Object.keys(o).forEach(k => { if (KEYS_PROPIOS.indexOf(k) < 0) out[k] = o[k]; });
    out.kind = o.kind || kind;
    if (out.key == null) { out.key = String(o.q || '') + '|' + String(o.ok != null ? o.ok : o.ans); aviso('Falta key en una plantilla: «' + String(o.q || '').slice(0, 50) + '…».'); }
    out.key = String(out.key);
    return out;
  }
  // Distractores únicos (distintos de la correcta), barajados con R, con sus errores (mis) comprobados.
  function elegir(R, ok, wr, max, min, donde, avisarMax) {
    const seen = new Set([ok]), c = [];
    (wr || []).forEach(w => {
      const x = norm(w);
      if (!x.t || seen.has(x.t)) return;
      seen.add(x.t); c.push(x);
      if (x.mis && K.MIS && !K.MIS[x.mis]) aviso(donde + ': el error «' + x.mis + '» no existe en K.MIS.');
    });
    if (c.length < min) { aviso(donde + ': hacen falta al menos ' + min + ' distractores distintos y hay ' + c.length + '.'); return null; }
    if (avisarMax !== false && c.length < max) aviso(donde + ': el diseño pide ≥ 5 opciones; hay ' + (c.length + 1) + '.');
    return K.shuf(R, c).slice(0, max);
  }
  // Ítem de concepto. Con why → ítem de dos niveles (respuesta + razón); app/curso agregan la certeza → tres niveles.
  // o = { q, ok, wr: [{t, mis}], why: { q?, ok, wr: [{t, mis}] }, fig, sol, key, especies, rx, h, ans, … }
  K.tt = (R, o) => {
    if (!o || o.q == null || o.ok == null) { aviso('K.tt necesita q y ok.'); return null; }
    const wr = elegir(R, o.ok, o.wr, 4, 3, 'K.tt');
    if (!wr) return null;
    const out = base(o, 'concepto');
    out.o = [{ t: o.ok }].concat(wr);
    if (o.why) {
      if (o.why.ok == null) { aviso('K.tt: why sin respuesta correcta (ok).'); return null; }
      const ww = elegir(R, o.why.ok, o.why.wr, 4, 2, 'K.tt why', false);
      if (!ww) return null;
      out.why = { q: o.why.q || '¿Por qué?', o: [{ t: o.why.ok }].concat(ww) };
    }
    return out;
  };
  // Ítem de representación (partículas, Lewis, configuración, orbitales, tabla): kind 'grafica'. Sin why.
  K.rep = (R, o) => {
    if (!o || o.q == null || o.ok == null) { aviso('K.rep necesita q y ok.'); return null; }
    if (!o.fig) aviso('K.rep sin fig: «' + String(o.q).slice(0, 50) + '…».');
    const wr = elegir(R, o.ok, o.wr, 4, 3, 'K.rep');
    if (!wr) return null;
    const out = base(o, 'grafica');
    out.o = [{ t: o.ok }].concat(wr);
    return out;
  };
  // Ítem numérico. Las opciones salen ordenadas de menor a mayor (sort: true); la correcta lleva v = ans.
  // o = { q, ans, u, dis: [{v, mis}], d, sol, masas, key, especies, verif, f?, noExtra?, kind? }
  K.num = (R, o) => {
    if (!L || !o || o.q == null || typeof o.ans !== 'number' || !isFinite(o.ans)) { aviso('K.num necesita q y ans numérico.'); return null; }
    const ans = o.ans, u = o.u || '', d = o.d != null ? o.d : dd(ans);
    let dis = (o.dis || []).map(x => (typeof x === 'object' ? x : { v: x }));
    dis.forEach(x => { if (x.mis && K.MIS && !K.MIS[x.mis]) aviso('K.num: el error «' + x.mis + '» no existe en K.MIS.'); });
    // Relleno sin error asociado, solo si faltan opciones.
    const exacto = x => Math.abs(Math.round(x.v * Math.pow(10, d)) / Math.pow(10, d) - x.v) < 1e-9;   // el relleno solo usa valores que se muestran sin redondear
    // Con formato propio (o.f) el número se escribe tal cual: un distractor como 66,6666666667 (o 2,666666667×10⁷) no debe
    // mostrarse. Se considera limpio el valor que no tiene más de 1 cifra significativa más que la respuesta (mínimo 3).
    // Los no limpios solo se usan como último recurso (si no, la plantilla se quedaría con menos de 5 opciones).
    // o.conservar = true: el formato propio ya lo muestra limpio (p. ej. fracciones) y no se filtra nada.
    const propio = !!(o.f && !o.conservar);
    const cifras = v => { const t = Math.abs(v).toPrecision(12).replace(/e.*$/, '').replace('.', '').replace(/^0+/, '').replace(/0+$/, ''); return v === 0 ? 0 : t.length; };
    const limite = Math.max(cifras(ans), 2) + 1;
    const sucios = propio ? dis.filter(x => isFinite(x.v) && cifras(x.v) > limite) : [];
    if (sucios.length) dis = dis.filter(x => sucios.indexOf(x) < 0);
    const extra = o.noExtra ? [] : [{ v: ans * 2 }, { v: ans / 2 }, { v: ans * 4 }, { v: ans / 4 }, { v: ans * 10 }, { v: ans / 10 }, { v: ans * 3 }].filter(x => (propio ? cifras(x.v) <= limite && (d >= 4 || exacto(x)) : exacto(x)));   // con d >= 4 (notación científica) no vale el criterio de decimales
    const todos = dis.concat(extra);
    const nOpt = o.nopt || 5;
    let opts = L.opts(ans, todos, u, d, o.f, nOpt);
    if (!opts && sucios.length) opts = L.opts(ans, todos.concat(sucios), u, d, o.f, nOpt);
    if (!opts && nOpt > 4) opts = L.opts(ans, todos.concat(sucios), u, d, o.f, 4);
    if (!opts) return null;
    if (opts.length < 5) aviso('K.num: el diseño pide ≥ 5 opciones; hay ' + opts.length + '.');
    const out = base(o, 'problema');
    delete out.ans;
    out.o = opts; out.sort = true;
    out.ans = { t: 'num', v: ans, u: u };
    if (o.sig != null) out.ans.sig = o.sig;
    return out;
  };

  // ======================================================================================
  // MIS · concepciones erróneas (§3 de la especificación) y errores de procedimiento (§6)
  // ======================================================================================
  const MIS = K.MIS = {};
  const C = (id, n, tema, micro, t, exp) => { MIS[id] = { tipo: 'conceptual', n, t, exp, tema, micro: micro || null }; };
  const E = (id, tipo, tema, micro, t, exp) => { MIS[id] = { tipo, t, exp, tema, micro: micro || null }; };

  // ---- Las 19 concepciones erróneas ----
  C('m-hervir-rompe-enlaces', 1, 'qu12', 'mc-cambio-fisico',
    'Cuando el agua hierve, las moléculas se rompen y se separan el hidrógeno y el oxígeno.',
    tx`Hervir es un cambio físico: el agua líquida pasa a vapor y cada molécula $\ce{H2O}$ sigue entera. Lo que se vence son las fuerzas ENTRE moléculas (puentes de hidrógeno), no los enlaces $\ce{O-H}$ DENTRO de cada molécula. Romper esos enlaces exige mucha más energía y sería un cambio químico, $\ce{2H2O(l) -> 2H2(g) + O2(g)}$. Las burbujas del hervor son vapor de agua, no hidrógeno ni oxígeno.`);
  C('m-particulas-crecen', 2, 'qu12', 'mc-cambio-fisico',
    'Al calentar una sustancia, sus partículas se hacen más grandes.',
    tx`Las partículas no cambian de tamaño al calentarse: se mueven más rápido y chocan con más fuerza, así que se separan más. Aumenta la distancia media entre ellas (la sustancia se dilata), no el tamaño de cada una. Los átomos de $\ce{Hg}$ del termómetro miden lo mismo fríos que calientes; lo que sube es el espacio entre ellos.`);
  C('m-masa-desaparece', 3, 'qu43', 'mc-balanceo',
    'Cuando algo se quema, parte de la masa desaparece.',
    tx`La masa se conserva: en una reacción los átomos se reordenan, no se destruyen. Al quemar metano, $\ce{CH4 + 2O2 -> CO2 + 2H2O}$, los átomos pasan a $\ce{CO2}$ y $\ce{H2O}$, que son gases y se van al aire; por eso la vela o el papel parecen perder masa. Si se pesa todo, antes y después hay lo mismo: $16\un{g} + 64\un{g} = 44\un{g} + 36\un{g} = 80\un{g}$.`);
  C('m-cambiar-subindices', 4, 'qu43', 'mc-balanceo',
    'Para balancear una ecuación se pueden cambiar los subíndices de las fórmulas.',
    tx`Los subíndices definen QUÉ sustancia es: $\ce{H2O}$ es agua y $\ce{H2O2}$ es agua oxigenada, otra sustancia. Para balancear solo se cambian los coeficientes (los números delante de la fórmula), que dicen cuántas unidades de cada sustancia participan: $\ce{2H2 + O2 -> 2H2O}$. Cambiar un subíndice para que cuadren los átomos describe otra reacción.`);
  C('m-coef-igual-subindice', 5, 'qu43', 'mc-subindices',
    'El coeficiente y el subíndice significan lo mismo.',
    tx`El subíndice cuenta átomos DENTRO de una molécula o unidad fórmula: $\ce{H2O}$ tiene 2 átomos de $\ce{H}$ y 1 de $\ce{O}$. El coeficiente cuenta cuántas moléculas hay: $\ce{3H2O}$ son 3 moléculas, con $3 \times 2 = 6$ átomos de $\ce{H}$ y $3 \times 1 = 3$ de $\ce{O}$. El subíndice no se toca; el coeficiente multiplica toda la fórmula.`);
  C('m-mol-misma-masa', 6, 'qu41', 'mc-mol',
    'Un mol de cualquier sustancia tiene la misma masa.',
    tx`Un mol es siempre la misma CANTIDAD de partículas, $6{,}02 \times 10^{23}$, pero cada partícula tiene su propia masa; por eso la masa de un mol (la masa molar) depende de la sustancia. Un mol de $\ce{H2O}$ pesa $18\un{g}$, uno de $\ce{CO2}$ pesa $44\un{g}$ y uno de $\ce{Fe}$ pesa $56\un{g}$. Es como una docena: siempre son 12, pero una docena de huevos y una de sandías no pesan igual.`);
  C('m-limitante-menor-masa', 7, 'qu44', 'mc-relacion-molar',
    'El reactivo limitante es el que hay en menor masa.',
    tx`El limitante es el que se acaba primero, y eso depende de los MOLES y de la proporción de la ecuación, no de los gramos. En $\ce{2H2 + O2 -> 2H2O}$ con $4\un{g}$ de $\ce{H2}$ ($2\un{mol}$) y $16\un{g}$ de $\ce{O2}$ ($0{,}5\un{mol}$), hay menos gramos de $\ce{H2}$, pero el limitante es $\ce{O2}$: sus $0{,}5\un{mol}$ solo consumen $1{,}0\un{mol}$ de $\ce{H2}$ y sobra $1{,}0\un{mol}$.`);
  C('m-nacl-moleculas', 8, 'qu31', 'mc-red-ionica',
    'La sal de mesa (cloruro de sodio) está formada por moléculas.',
    tx`Un compuesto iónico no forma moléculas: es una red cristalina en la que cada ion $\ce{Na+}$ está rodeado de iones $\ce{Cl-}$, y al revés, atraídos en todas direcciones. $\ce{NaCl}$ solo indica la proporción más sencilla de iones, $1:1$ (se llama unidad fórmula). Las moléculas existen en sustancias covalentes, como $\ce{H2O}$ o $\ce{CO2}$.`);
  C('m-octeto-proposito', 9, 'qu33', 'mc-lewis',
    'Los átomos se enlazan para completar su octeto, y siempre lo cumplen.',
    tx`Los átomos no «quieren» nada: se enlazan porque el conjunto enlazado tiene menos energía que los átomos separados. La regla del octeto describe lo que suele resultar, no la causa del enlace, y tiene excepciones: $\ce{BF3}$ (el boro queda con 6 electrones), $\ce{BeCl2}$ (el berilio con 4), $\ce{PCl5}$ y $\ce{SF6}$ (más de 8, octeto expandido) y moléculas con número impar de electrones, como $\ce{NO}$.`);
  C('m-geometria-sin-pares', 10, 'qu34', 'mc-rpecv',
    'La forma de una molécula solo depende de los átomos enlazados; los pares de electrones sin compartir no cuentan (el agua sería lineal).',
    tx`Los pares libres también ocupan espacio y repelen a los pares de enlace (RPECV). En $\ce{H2O}$ el oxígeno tiene 2 pares enlazantes y 2 libres: 4 regiones de electrones (geometría electrónica tetraédrica) y forma molecular angular, con $104{,}5^{\circ}$. Si los pares libres no contaran, sería lineal ($180^{\circ}$), como $\ce{CO2}$, cuyo carbono no tiene pares libres. Con 1 par libre, $\ce{NH3}$ es piramidal.`);
  C('m-enlace-polar-molecula-polar', 11, 'qu34', 'mc-rpecv',
    'Si una molécula tiene enlaces polares, la molécula es siempre polar.',
    tx`La polaridad de la molécula depende de si los dipolos de los enlaces se anulan según la geometría. En $\ce{CO2}$ cada enlace $\ce{C=O}$ es polar, pero la molécula es lineal y los dos dipolos, iguales y opuestos, se cancelan: momento dipolar neto cero, molécula no polar. Pasa igual con $\ce{CCl4}$ (tetraédrica) y $\ce{BF3}$ (trigonal plana). En $\ce{H2O}$, que es angular, los dipolos no se cancelan y la molécula es polar.`);
  C('m-puente-h-cualquier-h', 12, 'qu35', 'mc-puente-h',
    'Cualquier molécula que tenga hidrógeno forma puentes de hidrógeno.',
    tx`El puente de hidrógeno exige que el $\ce{H}$ esté enlazado a $\ce{N}$, $\ce{O}$ o $\ce{F}$ (muy electronegativos y pequeños) y que en la molécula vecina haya un átomo de $\ce{N}$, $\ce{O}$ o $\ce{F}$ con par libre. $\ce{H2O}$, $\ce{NH3}$ y $\ce{HF}$ los forman. $\ce{CH4}$ tiene cuatro $\ce{H}$, pero el enlace $\ce{C-H}$ casi no es polar y el carbono no tiene par libre: solo hay fuerzas de London. Por eso $\ce{CH4}$ hierve a $-162\ ^{\circ}\mathrm{C}$ y $\ce{H2O}$ a $100\ ^{\circ}\mathrm{C}$.`);
  C('m-cation-mas-grande', 13, 'qu22', 'mc-tamano-ion',
    'Un catión es más grande que su átomo neutro.',
    tx`Al perder electrones, el catión conserva la misma carga nuclear con menos electrones: cada electrón es atraído con más fuerza y, además, suele desaparecer la capa más externa. Por eso su radio DISMINUYE: $\ce{Na+}$ es menor que $\ce{Na}$. Con los aniones ocurre lo contrario: al ganar electrones se repelen más y el ion es mayor que su átomo, $\ce{Cl-}$ mayor que $\ce{Cl}$.`);
  C('m-fe2-quita-3d', 14, 'qu14', 'mc-config',
    'Para formar el ion hierro(II) se quitan primero los electrones del subnivel 3d.',
    tx`En los metales de transición salen primero los electrones del nivel más externo, el $4s$, aunque en el átomo neutro el $4s$ se llene antes que el $3d$. $\ce{Fe}$: $[\mathrm{Ar}]\,4s^{2}\,3d^{6}$. $\ce{Fe^2+}$: $[\mathrm{Ar}]\,3d^{6}$ (salen los dos $4s$). $\ce{Fe^3+}$: $[\mathrm{Ar}]\,3d^{5}$ (después sale un $3d$), con 5 electrones desapareados: paramagnético.`);
  C('m-empirica-igual-molecular', 15, 'qu42', 'mc-masa-molar',
    'La fórmula empírica y la fórmula molecular de una sustancia siempre son iguales.',
    tx`La empírica da la proporción más sencilla entre átomos; la molecular da los átomos reales de una molécula y es un múltiplo entero de la empírica: $n = \dfrac{M_{\text{molecular}}}{M_{\text{empírica}}}$. La glucosa, $\ce{C6H12O6}$, tiene fórmula empírica $\ce{CH2O}$ ($M = 30\un{g/mol}$) y $n = \dfrac{180}{30} = 6$; el benceno, $\ce{C6H6}$, tiene empírica $\ce{CH}$. Solo coinciden cuando $n = 1$, como en $\ce{H2O}$ o $\ce{CO2}$.`);
  C('m-aire-compuesto', 16, 'qu12', null,
    'El aire es un compuesto.',
    tx`El aire es una mezcla homogénea de gases: cerca de $78\,\%$ de $\ce{N2}$, $21\,\%$ de $\ce{O2}$ y $1\,\%$ de otros gases, sobre todo $\ce{Ar}$. Sus componentes conservan sus propiedades, no están enlazados entre sí y su proporción puede variar. Un compuesto, como $\ce{CO2}$, tiene composición fija y sus átomos están unidos por enlaces. El aire se separa por destilación fraccionada, un proceso físico.`);
  C('m-disolver-quimico', 17, 'qu12', 'mc-cambio-fisico',
    'Disolver una sustancia en agua es un cambio químico.',
    tx`Al disolver sal o azúcar en agua no se forma ninguna sustancia nueva: se obtiene una mezcla homogénea y el soluto se recupera evaporando el agua. Es un cambio físico: $\ce{NaCl(s) -> Na+(ac) + Cl-(ac)}$ solo separa los iones, que el agua rodea. Sería químico únicamente si el soluto reaccionara con el agua, como el sodio metálico: $\ce{2Na(s) + 2H2O(l) -> 2NaOH(ac) + H2(g)}$.`);
  C('m-oso-ico-stock', 18, 'qu23', 'mc-oxidacion',
    'Los sufijos -oso e -ico y los números romanos del sistema Stock significan siempre lo mismo (-oso es II, -ico es III).',
    tx`-oso e -ico solo indican cuál es el MENOR y cuál el MAYOR de los dos estados de oxidación del elemento; el número depende del elemento. Hierro: $+2$ ferroso y $+3$ férrico. Cobre: $+1$ cuproso y $+2$ cúprico. Estaño: $+2$ estannoso y $+4$ estánnico. El sistema Stock da el número exacto con romanos: óxido de hierro(II), óxido de cobre(I), óxido de estaño(IV). Por eso -oso no siempre es (II) ni -ico siempre es (III).`);
  C('m-carga-vs-oxidacion', 19, 'qu23', 'mc-oxidacion',
    'La carga de un ion y el número de oxidación son lo mismo y se escriben igual.',
    tx`Se parecen, pero no son lo mismo. La carga de un ion es real y se escribe con el número ANTES del signo, en superíndice: $\ce{Fe^3+}$, $\ce{SO4^2-}$. El número de oxidación es una cuenta formal y se escribe con el signo ANTES del número, sobre el símbolo: $\overset{+3}{\ce{Fe}}$. En un ion monoatómico coinciden en valor, pero en uno poliatómico no: en $\ce{SO4^2-}$ la carga es $2-$ y el azufre tiene número de oxidación $+6$. Y en $\ce{H2O}$, que es neutra, el $\ce{O}$ es $-2$ y cada $\ce{H}$ es $+1$.`);

  // ---- Errores de procedimiento (distractores con su error) ----
  E('e-relacion-invertida', 'cálculo', 'qu44', 'mc-relacion-molar',
    'Invertir la relación molar al pasar de una sustancia a otra.',
    tx`En el factor de relación molar, la sustancia que BUSCAS va arriba y la que TIENES va abajo (así se tacha). En $\ce{N2 + 3H2 -> 2NH3}$, para pasar de $\ce{H2}$ a $\ce{NH3}$ el factor es $\dfrac{2\un{mol}\,\ce{NH3}}{3\un{mol}\,\ce{H2}}$, no al revés. Comprueba: $3\un{mol}$ de $\ce{H2}$ deben dar menos moles de $\ce{NH3}$, solo $2\un{mol}$.`);
  E('e-relacion-masas', 'procedimiento', 'qu44', 'mc-relacion-molar',
    'Usar los coeficientes como si fueran gramos (relación de masas en lugar de relación de moles).',
    tx`Los coeficientes de una ecuación son proporciones de MOLES (o de partículas), no de gramos. En $\ce{2H2 + O2 -> 2H2O}$ reaccionan $2\un{mol}$ de $\ce{H2}$ con $1\un{mol}$ de $\ce{O2}$, es decir $4\un{g}$ con $32\un{g}$, no «2 g con 1 g». Para trabajar con masas hay que pasar por moles usando la masa molar.`);
  E('e-olvida-coef', 'procedimiento', 'qu44', 'mc-relacion-molar',
    'Olvidar el coeficiente de la ecuación al calcular.',
    tx`El coeficiente dice cuántos moles de cada sustancia intervienen. En $\ce{2H2 + O2 -> 2H2O}$, de $1\un{mol}$ de $\ce{O2}$ se forman $2\un{mol}$ de $\ce{H2O}$, no $1\un{mol}$. Si ignoras los coeficientes, supones una proporción $1:1$ que la ecuación no tiene.`);
  E('e-o-vs-o2', 'procedimiento', 'qu43', 'mc-subindices',
    'Escribir un átomo de oxígeno suelto en lugar de la molécula de oxígeno.',
    tx`El oxígeno elemental existe como molécula diatómica, $\ce{O2}$, igual que $\ce{H2}$, $\ce{N2}$, $\ce{F2}$, $\ce{Cl2}$, $\ce{Br2}$ y $\ce{I2}$. Se escribe $\ce{2H2 + O2 -> 2H2O}$ y no $\ce{H2 + O -> H2O}$. Su masa molar es $32\un{g/mol}$ ($2 \times 16$), no $16\un{g/mol}$.`);
  E('e-carga-al-armar', 'procedimiento', 'qu23', 'mc-cruce',
    'Equivocar la carga de un ion o no igualar las cargas al armar una fórmula.',
    tx`Un compuesto iónico es neutro: la suma de cargas positivas debe ser igual a la de cargas negativas. Con $\ce{Al^3+}$ y $\ce{O^2-}$ se necesita $2 \times (+3) = 3 \times (-2)$ en valor absoluto: $\ce{Al2O3}$. Errores típicos: usar una carga equivocada ($\ce{Al^2+}$) o cruzar sin simplificar: $\ce{Ca^2+}$ y $\ce{O^2-}$ dan $\ce{CaO}$, no $\ce{Ca2O2}$.`);
  E('e-masa-molar-subindice', 'cálculo', 'qu41', 'mc-masa-molar',
    'Sumar la masa de cada elemento sin multiplicar por su subíndice.',
    tx`Cada masa atómica se multiplica por el número de átomos que indica el subíndice. $M(\ce{H2SO4}) = 2(1) + 32 + 4(16) = 98\un{g/mol}$. Si olvidas los subíndices queda $1 + 32 + 16 = 49$, que no es la masa de esa fórmula. Con paréntesis, el subíndice multiplica todo lo de dentro: $M(\ce{Ca(OH)2}) = 40 + 2(16 + 1) = 74\un{g/mol}$.`);
  E('e-avogadro-invertido', 'cálculo', 'qu41', 'mc-mol',
    'Multiplicar donde hay que dividir (o al revés) con el número de Avogadro.',
    tx`Para pasar de moles a partículas se MULTIPLICA por $N_A = 6{,}02 \times 10^{23}\un{mol^{-1}}$; para pasar de partículas a moles se DIVIDE. Comprobación de sentido: $0{,}5\un{mol}$ deben ser un número enorme de partículas (cerca de $3 \times 10^{23}$) y $10^{23}$ partículas deben ser una fracción de mol (cerca de $0{,}17\un{mol}$).`);
  E('e-atomos-vs-moleculas', 'cálculo', 'qu41', 'mc-mol',
    'Contar moléculas cuando piden átomos (o al revés).',
    tx`Una molécula tiene varios átomos; para obtener átomos hay que multiplicar por el subíndice. $1\un{mol}$ de $\ce{H2O}$ contiene $6{,}02 \times 10^{23}$ moléculas, pero $2 \times 6{,}02 \times 10^{23}$ átomos de $\ce{H}$ y $6{,}02 \times 10^{23}$ átomos de $\ce{O}$: en total, 3 veces más átomos que moléculas.`);
  E('e-porcentaje-base', 'cálculo', 'qu41', 'mc-regla3',
    'Calcular un porcentaje sobre la base equivocada (dividir entre la parte en lugar de entre el total).',
    tx`Porcentaje $= \dfrac{\text{parte}}{\text{total}} \times 100$. En la composición porcentual el total es la masa molar del compuesto. El porcentaje de $\ce{H}$ en $\ce{H2O}$ es $\dfrac{2}{18} \times 100 \approx 11{,}1\,\%$, no $\dfrac{2}{16}$. Los porcentajes de todos los elementos deben sumar $100\,\%$.`);
  E('e-empirica-redondeo', 'cálculo', 'qu42', 'mc-mol',
    'Redondear mal la proporción de moles al buscar la fórmula empírica.',
    tx`Se divide entre el menor número de moles. Si salen decimales como $1{,}5$ o $1{,}33$, NO se redondea al entero más cercano: se multiplica todo por 2 o por 3 hasta obtener enteros. $1 : 1{,}5 \to 2 : 3$ (por 2); $1 : 1{,}33 \to 3 : 4$ (por 3). Solo se redondea cuando el valor está muy cerca de un entero, como $2{,}05$ o $1{,}96$.`);
  E('e-rendimiento-invertido', 'cálculo', 'qu44', 'mc-regla3',
    'Invertir el cociente del rendimiento (teórico entre real).',
    tx`Rendimiento porcentual $= \dfrac{\text{real}}{\text{teórico}} \times 100$. Lo real nunca supera lo teórico, así que el resultado debe ser menor o igual que $100\,\%$; si te da más, invertiste el cociente. Con $9\un{g}$ reales y $12\un{g}$ teóricos: $\dfrac{9}{12} \times 100 = 75\,\%$.`);
  E('e-pureza', 'procedimiento', 'qu44', 'mc-regla3',
    'Usar toda la masa de la muestra como si fuera sustancia pura.',
    tx`Si una muestra es $80\,\%$ pura, solo el $80\,\%$ de su masa es reactivo: $50\un{g}$ de muestra contienen $0{,}80 \times 50\un{g} = 40\un{g}$ de sustancia pura, y solo esa masa se pasa a moles. Las impurezas no reaccionan.`);
  E('e-factor-invertido', 'procedimiento', 'qu11', 'mc-factor-unitario',
    'Escribir el factor de conversión al revés.',
    tx`El factor se coloca de modo que la unidad que quieres eliminar quede al lado opuesto y se tache. Para pasar $2{,}5\un{km}$ a metros: $2{,}5\,\cancel{\un{km}} \times \dfrac{1000\un{m}}{1\,\cancel{\un{km}}} = 2500\un{m}$. Si la unidad final sale rara, como $\un{km^2/m}$, el factor está invertido.`);
  E('e-prefijo', 'cálculo', 'qu11', 'mc-factor-unitario',
    'Equivocar el valor de un prefijo del SI (kilo, centi, mili, micro, nano).',
    tx`kilo $= 10^{3}$, centi $= 10^{-2}$, mili $= 10^{-3}$, micro $= 10^{-6}$, nano $= 10^{-9}$. Así, $1\un{mg} = 10^{-3}\un{g}$ (no $10^{-6}$) y $1\un{kg} = 1000\un{g}$. Además, $1\un{mL} = 1\un{cm^3}$ y $1\un{L} = 1000\un{mL}$.`);
  E('e-kelvin', 'cálculo', 'qu11', null,
    'Sumar o restar mal el 273 al pasar entre grados Celsius y kelvin.',
    tx`$T_{K} = T_{C} + 273$ y $T_{C} = T_{K} - 273$ (más exactamente, $273{,}15$). Con $25\ ^{\circ}\mathrm{C}$ son $298\un{K}$. La escala kelvin no tiene negativos: $0\un{K}$ es el cero absoluto, $-273\ ^{\circ}\mathrm{C}$. Una DIFERENCIA de temperatura vale lo mismo en $^{\circ}\mathrm{C}$ que en $\un{K}$.`);
  E('e-fahrenheit', 'cálculo', 'qu11', null,
    'Aplicar mal la fórmula entre grados Fahrenheit y Celsius.',
    tx`$T_{F} = \tfrac{9}{5}\,T_{C} + 32$ y $T_{C} = \tfrac{5}{9}\,(T_{F} - 32)$. Para pasar de $^{\circ}\mathrm{F}$ a $^{\circ}\mathrm{C}$ primero se resta 32 y después se multiplica por $\tfrac{5}{9}$. Puntos de control: el agua se congela a $0\ ^{\circ}\mathrm{C} = 32\ ^{\circ}\mathrm{F}$ y hierve a $100\ ^{\circ}\mathrm{C} = 212\ ^{\circ}\mathrm{F}$.`);
  E('e-cifras-sig', 'lectura', 'qu11', null,
    'Contar mal las cifras significativas (sobre todo los ceros).',
    tx`Cuentan los dígitos distintos de cero, los ceros entre cifras ($1002$ tiene 4) y los ceros finales a la derecha de la coma ($2{,}50$ tiene 3). No cuentan los ceros a la izquierda ($0{,}0042$ tiene 2). En $1500$ los ceros finales son ambiguos; en notación científica se aclara: $1{,}5 \times 10^{3}$ tiene 2. En una suma o resta manda el menor número de decimales; en un producto o cociente, el menor número de cifras significativas.`);
  E('e-densidad-invertida', 'cálculo', 'qu11', 'mc-despeje',
    'Dividir al revés la masa y el volumen al calcular la densidad.',
    tx`$\rho = \dfrac{m}{V}$: masa entre volumen, en $\un{g/cm^3}$ o $\un{g/mL}$. Si $50\un{g}$ ocupan $25\un{cm^3}$, $\rho = 2\un{g/cm^3}$. Despejando, $m = \rho\,V$ y $V = \dfrac{m}{\rho}$. Un sólido con densidad mayor que la del agua ($1\un{g/cm^3}$) se hunde en ella.`);
  E('e-isotopo-promedio-simple', 'cálculo', 'qu13', null,
    'Calcular la masa atómica promedio con un promedio simple de las masas de los isótopos.',
    tx`Es un promedio PONDERADO: cada masa se multiplica por su abundancia (como fracción) y se suma. Con abundancias de $75\,\%$ y $25\,\%$ para masas $35$ y $37$: $0{,}75 \times 35 + 0{,}25 \times 37 = 35{,}5$. El promedio simple, $\dfrac{35 + 37}{2} = 36$, ignora que el isótopo de masa $35$ es mucho más abundante. El resultado queda más cerca del isótopo más abundante.`);
  E('e-neutrones-z', 'cálculo', 'qu13', 'mc-z-a',
    'Calcular mal el número de neutrones (usar Z, o sumar en lugar de restar).',
    tx`Neutrones $= A - Z$ (número másico menos número atómico). $\ce{^{35}_{17}Cl}$ tiene $35 - 17 = 18$ neutrones y 17 protones. $A$ es la suma de protones y neutrones; $Z$ cuenta solo protones. Los isótopos tienen el mismo $Z$ y distinto $A$ (distinto número de neutrones).`);
  E('e-electrones-ion', 'cálculo', 'qu13', 'mc-z-a',
    'Contar mal los electrones de un ion.',
    tx`En un átomo neutro, electrones $= Z$. En un ion, electrones $= Z - q$, con $q$ la carga: un catión pierde electrones y un anión los gana. $\ce{Mg^2+}$ ($Z = 12$) tiene $12 - 2 = 10$ electrones; $\ce{Cl-}$ ($Z = 17$) tiene $17 + 1 = 18$. Formar un ion cambia solo los electrones: los protones y los neutrones no cambian.`);
  E('e-config-3d-antes-4s', 'procedimiento', 'qu14', 'mc-config',
    'Llenar el subnivel 3d antes que el 4s al escribir la configuración electrónica.',
    tx`El orden de llenado (regla de las diagonales) es $1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d, \ldots$: el $4s$ se llena ANTES que el $3d$. $\ce{Sc}$ es $[\mathrm{Ar}]\,4s^{2}\,3d^{1}$. Al escribir el resultado se puede ordenar por energía o por nivel, pero el llenado va primero al $4s$, y al formar iones también salen primero los electrones del $4s$.`);
  E('e-hund', 'procedimiento', 'qu14', 'mc-config',
    'Aparear electrones en una casilla cuando aún hay casillas vacías en el mismo subnivel.',
    tx`Regla de Hund: dentro de un subnivel, los electrones ocupan primero cada casilla con el mismo espín y solo después se aparean. $\ce{N}$ ($2p^{3}$): $\uparrow\ \uparrow\ \uparrow$, con 3 electrones desapareados. $\ce{O}$ ($2p^{4}$): $\uparrow\downarrow\ \uparrow\ \uparrow$, con 2 desapareados. Los electrones desapareados explican el paramagnetismo.`);
  E('e-pauli', 'procedimiento', 'qu14', 'mc-config',
    'Poner dos electrones con el mismo espín en una casilla, o más de dos.',
    tx`Principio de exclusión de Pauli: en un orbital caben como máximo 2 electrones y con espines opuestos, $\uparrow\downarrow$; dos electrones de un átomo no pueden tener los cuatro números cuánticos iguales. Por eso el subnivel $s$ admite 2 electrones, el $p$ admite 6, el $d$ admite 10 y el $f$ admite 14.`);
  E('e-valencia', 'procedimiento', 'qu14', 'mc-valencia',
    'Contar mal los electrones de valencia.',
    tx`Los electrones de valencia son los del nivel más externo (el $n$ mayor). En los grupos principales, grupos 1 y 2 tienen 1 y 2, y los grupos 13 a 18 tienen el número del grupo menos 10 (de 3 a 8). $\ce{S}$: $[\mathrm{Ne}]\,3s^{2}\,3p^{4}$, 6 electrones de valencia. No se cuentan los de capas internas, como los $3d$ completos del $\ce{Ga}$, que tiene 3.`);
  E('e-grupo-periodo', 'lectura', 'qu21', 'mc-tabla',
    'Confundir el grupo (columna) con el período (fila).',
    tx`Los PERÍODOS son las filas (de 1 a 7) y coinciden con el mayor nivel de energía ocupado. Los GRUPOS son las columnas (de 1 a 18); los elementos de un mismo grupo tienen igual número de electrones de valencia y propiedades parecidas. $\ce{Cl}$, $[\mathrm{Ne}]\,3s^{2}\,3p^{5}$: período 3 y grupo 17.`);
  E('e-tendencia-invertida', 'procedimiento', 'qu22', 'mc-en',
    'Invertir la tendencia de una propiedad periódica.',
    tx`En un período, de izquierda a derecha, el radio atómico disminuye (la carga nuclear efectiva aumenta) y aumentan la energía de ionización y la electronegatividad. En un grupo, de arriba abajo, el radio aumenta (hay más capas) y disminuyen la energía de ionización y la electronegatividad. El elemento más electronegativo es el $\ce{F}$, arriba a la derecha (sin contar los gases nobles). Son tendencias generales: tienen excepciones.`);
  E('e-prefijos-nomen', 'procedimiento', 'qu23', null,
    'Mezclar los prefijos del sistema sistemático (mono, di, tri, tetra, penta…).',
    tx`Los prefijos cuentan átomos: mono (1), di (2), tri (3), tetra (4), penta (5), hexa (6), hepta (7). $\ce{Fe2O3}$: trióxido de dihierro. $\ce{N2O5}$: pentóxido de dinitrógeno. $\ce{CO}$: monóxido de carbono. El prefijo mono se omite en el primer elemento: $\ce{CO2}$ es dióxido de carbono.`);
  E('e-numero-oxidacion', 'cálculo', 'qu23', 'mc-oxidacion',
    'Asignar mal el número de oxidación de un elemento.',
    tx`Reglas: elemento libre $= 0$; $\ce{H} = +1$ ($-1$ con metales y con elementos menos electronegativos que él, como Si o B); $\ce{O} = -2$ (en peróxidos, $-1$). La suma en un compuesto neutro es $0$ y en un ion es igual a su carga. $\ce{H2SO4}$: $2(+1) + x + 4(-2) = 0 \Rightarrow x = +6$. $\ce{KMnO4}$: $+1 + x + 4(-2) = 0 \Rightarrow x = +7$.`);
  E('e-hidracido-estado', 'lectura', 'qu23', null,
    'Confundir el hidrácido (disuelto en agua) con el compuesto gaseoso.',
    tx`El mismo compuesto tiene dos nombres según su estado. $\ce{HCl(g)}$ es cloruro de hidrógeno; disuelto en agua, $\ce{HCl(ac)}$, es el ácido clorhídrico. Igual con $\ce{H2S(g)}$, sulfuro de hidrógeno, y $\ce{H2S(ac)}$, ácido sulfhídrico. Con (g) el nombre termina en «-uro de hidrógeno»; con (ac) es «ácido … -hídrico».`);
  E('e-lewis-conteo', 'cálculo', 'qu33', 'mc-lewis',
    'Contar mal el total de electrones de valencia en una estructura de Lewis.',
    tx`Se suman los electrones de valencia de todos los átomos; si es un anión se SUMA su carga y si es un catión se RESTA. $\ce{NH4+}$: $5 + 4(1) - 1 = 8$. $\ce{SO4^2-}$: $6 + 4(6) + 2 = 32$. $\ce{CO2}$: $4 + 2(6) = 16$. La estructura dibujada debe tener exactamente ese total (cada enlace cuenta 2).`);
  E('e-carga-formal', 'cálculo', 'qu33', 'mc-lewis',
    'Calcular mal la carga formal de un átomo.',
    tx`Carga formal $=$ (electrones de valencia) $-$ (electrones en pares libres) $-$ (la mitad de los electrones de enlace). El $\ce{N}$ de $\ce{NH4+}$: $5 - 0 - 4 = +1$. El $\ce{O}$ de $\ce{OH-}$: $6 - 6 - 1 = -1$. La suma de las cargas formales debe ser igual a la carga de la molécula o del ion.`);
  E('e-fim-intramolecular', 'procedimiento', 'qu35', 'mc-puente-h',
    'Confundir los enlaces dentro de una molécula con las fuerzas entre moléculas.',
    tx`Al fundir o hervir una sustancia molecular se vencen las fuerzas ENTRE moléculas (London, dipolo-dipolo, puentes de hidrógeno), mucho más débiles que los enlaces covalentes DENTRO de cada molécula, que quedan intactos: el $\ce{O-H}$ del agua sigue entero al hervir. Por eso el punto de ebullición de una sustancia molecular depende de sus fuerzas intermoleculares.`);
  E('e-agente-invertido', 'procedimiento', 'qu43', 'mc-oxidacion',
    'Confundir el agente oxidante con la especie que se oxida.',
    tx`La especie que SE OXIDA pierde electrones (su número de oxidación aumenta) y es el agente REDUCTOR. La que SE REDUCE gana electrones (su número de oxidación disminuye) y es el agente OXIDANTE. En $\ce{Zn(s) + Cu^2+(ac) -> Zn^2+(ac) + Cu(s)}$: el $\ce{Zn}$ se oxida ($0 \to +2$) y es el agente reductor; el $\ce{Cu^2+}$ se reduce ($+2 \to 0$) y es el agente oxidante.`);
  E('e-redox-signo', 'cálculo', 'qu43', 'mc-oxidacion',
    'Confundir ganar o perder electrones con subir o bajar el número de oxidación.',
    tx`Perder electrones SUBE el número de oxidación (oxidación); ganar electrones lo BAJA (reducción). $\ce{Fe^2+ -> Fe^3+ + e-}$: pasa de $+2$ a $+3$, pierde un electrón y se oxida. $\ce{Cl2 + 2e- -> 2Cl-}$: pasa de $0$ a $-1$, gana electrones y se reduce.`);

  // Concepciones y errores propios de una unidad (prefijo de unidad obligatorio: u1-, u2-, u2n-, u3-, u4-, n0-, n2-).
  K.mis = obj => {
    Object.keys(obj || {}).forEach(k => {
      const v = obj[k];
      if (!/^(n0|u1|u2|u2n|u3|u4|n2)-[a-z0-9-]+$/.test(k)) { console.error('Rumbo · RQUI_K.mis: la clave «' + k + '» debe llevar el prefijo de su unidad (u3-xxx).'); return; }
      if (MIS[k]) { console.error('Rumbo · RQUI_K.mis: la clave «' + k + '» ya existe.'); return; }
      if (!v || !v.t || !v.exp) { console.error('Rumbo · RQUI_K.mis: «' + k + '» necesita t y exp.'); return; }
      MIS[k] = { tipo: v.tipo || 'conceptual', t: v.t, exp: v.exp, tema: v.tema || null, micro: v.micro || null };
    });
    return MIS;
  };

  // ======================================================================================
  // MICRO · microlecciones del prerrequisito exacto (se muestran tras fallar 2 veces seguidas la misma plantilla)
  // ======================================================================================
  const MICRO = K.MICRO = {};
  const M = (id, tema, t, html) => { MICRO[id] = { t, tema, html }; };

  M('mc-fracciones', 'qu01', 'Fracciones, decimales y porcentajes',
    tx`Para simplificar una fracción divide arriba y abajo entre el mismo número: $\dfrac{18}{12} = \dfrac{3}{2}$. Para pasarla a decimal, divide: $\dfrac{3}{2} = 1{,}5$. Para sumar, usa un denominador común: $\dfrac{1}{2} + \dfrac{1}{4} = \dfrac{2}{4} + \dfrac{1}{4} = \dfrac{3}{4}$. Un porcentaje es una fracción sobre 100: $25\,\% = \dfrac{25}{100} = 0{,}25$, y el $25\,\%$ de $80\un{g}$ es $0{,}25 \times 80\un{g} = 20\un{g}$.`);
  M('mc-regla3', 'qu01', 'Regla de tres y proporciones',
    tx`Si $2\un{mol}$ de una sustancia pesan $36\un{g}$, ¿cuánto pesan $5\un{mol}$? Ordena la proporción: $\dfrac{2\un{mol}}{36\un{g}} = \dfrac{5\un{mol}}{x}$, y entonces $x = \dfrac{36\un{g} \times 5}{2} = 90\un{g}$. Es proporción directa: si una cantidad sube, la otra sube en la misma proporción. Comprueba que el resultado tenga sentido (más moles, más masa).`);
  M('mc-notacion', 'qu01', 'Notación científica y potencias de 10',
    tx`$602\,000 = 6{,}02 \times 10^{5}$ y $0{,}00045 = 4{,}5 \times 10^{-4}$. Mover la coma a la izquierda sube el exponente; a la derecha, lo baja. Al multiplicar se SUMAN los exponentes, $10^{3} \cdot 10^{2} = 10^{5}$; al dividir se RESTAN, $\dfrac{10^{5}}{10^{2}} = 10^{3}$. Ejemplo: $\dfrac{3{,}01 \times 10^{23}}{6{,}02 \times 10^{23}} = 0{,}5$.`);
  M('mc-despeje', 'qu01', 'Despejar una incógnita',
    tx`Haz la misma operación en los dos lados de la igualdad: lo que multiplica pasa a dividir y lo que suma pasa a restar. $\rho = \dfrac{m}{V} \Rightarrow m = \rho\,V \Rightarrow V = \dfrac{m}{\rho}$. Con moles: $n = \dfrac{m}{M} \Rightarrow m = n\,M$ y $M = \dfrac{m}{n}$. Reemplaza los números al final, con sus unidades.`);
  M('mc-subindices', 'qu02', 'Subíndices y coeficientes',
    tx`El subíndice (pequeño, abajo a la derecha) cuenta los átomos del elemento que está antes; si no hay, es 1. $\ce{H2SO4}$ tiene 2 de $\ce{H}$, 1 de $\ce{S}$ y 4 de $\ce{O}$ (7 átomos en total). Con paréntesis, el subíndice multiplica todo lo de dentro: $\ce{Ca(OH)2}$ tiene 1 de $\ce{Ca}$, 2 de $\ce{O}$ y 2 de $\ce{H}$. El coeficiente (grande, delante) multiplica toda la fórmula: $\ce{3H2O}$ tiene $3 \times 2 = 6$ átomos de $\ce{H}$.`);
  M('mc-simbolos', 'qu02', 'Símbolos de los elementos comunes',
    tx`La primera letra va en mayúscula y la segunda, si la hay, en minúscula: $\ce{Co}$ es cobalto y $\ce{CO}$ es monóxido de carbono. Comunes: $\ce{H}$ hidrógeno, $\ce{C}$ carbono, $\ce{N}$ nitrógeno, $\ce{O}$ oxígeno, $\ce{F}$ flúor, $\ce{Cl}$ cloro, $\ce{S}$ azufre, $\ce{P}$ fósforo, $\ce{Ca}$ calcio, $\ce{Mg}$ magnesio, $\ce{Al}$ aluminio. Algunos vienen del latín: sodio $\ce{Na}$ (natrium), potasio $\ce{K}$ (kalium), hierro $\ce{Fe}$ (ferrum), cobre $\ce{Cu}$ (cuprum), plata $\ce{Ag}$ (argentum), oro $\ce{Au}$ (aurum), plomo $\ce{Pb}$ (plumbum), mercurio $\ce{Hg}$ (hydrargyrum).`);
  M('mc-tabla', 'qu03', 'Ubicar elementos en la tabla periódica',
    tx`Las filas son los períodos (1 a 7) y las columnas son los grupos (1 a 18). Los metales están a la izquierda y al centro; los no metales, arriba a la derecha; entre ellos hay una escalera de metaloides ($\ce{B}$, $\ce{Si}$, $\ce{Ge}$, $\ce{As}$, $\ce{Sb}$, $\ce{Te}$). Grupo 1: alcalinos ($\ce{Li}$, $\ce{Na}$, $\ce{K}$). Grupo 2: alcalinotérreos ($\ce{Mg}$, $\ce{Ca}$). Grupo 17: halógenos ($\ce{F}$, $\ce{Cl}$, $\ce{Br}$, $\ce{I}$). Grupo 18: gases nobles ($\ce{He}$, $\ce{Ne}$, $\ce{Ar}$). El hidrógeno está arriba a la izquierda, pero es un no metal.`);
  M('mc-factor-unitario', 'qu11', 'Factores de conversión (factor unitario)',
    tx`Un factor de conversión es una fracción igual a 1, como $\dfrac{1000\un{g}}{1\un{kg}} = 1$. Se coloca de modo que la unidad que quieres eliminar quede al lado opuesto y se tache: $2{,}5\,\cancel{\un{kg}} \times \dfrac{1000\un{g}}{1\,\cancel{\un{kg}}} = 2500\un{g}$. Se pueden encadenar varios factores, siempre tachando. Si al final la unidad no es la que buscas, algún factor está al revés.`);
  M('mc-z-a', 'qu13', 'Número atómico Z y número másico A',
    tx`$Z$ es el número de protones: identifica al elemento y, en un átomo neutro, es también el número de electrones. $A$ es protones más neutrones, así que neutrones $= A - Z$. En $\ce{^{23}_{11}Na}$: 11 protones, 11 electrones y $23 - 11 = 12$ neutrones. Un ion cambia solo los electrones: $\ce{Na+}$ tiene $11 - 1 = 10$. Los isótopos son átomos del mismo elemento (igual $Z$) con distinto $A$.`);
  M('mc-config', 'qu14', 'Configuración electrónica paso a paso',
    tx`Orden de llenado (diagonales): $1s,\ 2s,\ 2p,\ 3s,\ 3p,\ 4s,\ 3d,\ 4p,\ 5s,\ \ldots$ Capacidades: $s$ 2, $p$ 6, $d$ 10, $f$ 14. Se llena en ese orden hasta acomodar los $Z$ electrones. $\ce{Cl}$ ($Z = 17$): $1s^{2}\,2s^{2}\,2p^{6}\,3s^{2}\,3p^{5}$, porque $2 + 2 + 6 + 2 + 5 = 17$. Abreviada: $[\mathrm{Ne}]\,3s^{2}\,3p^{5}$. En un ion, ajusta el número de electrones según la carga y quítalos del nivel más externo.`);
  M('mc-valencia', 'qu14', 'Electrones de valencia',
    tx`Son los electrones del nivel más externo (el $n$ mayor), los que participan en los enlaces. $\ce{Na}$: $[\mathrm{Ne}]\,3s^{1}$, 1 electrón de valencia. $\ce{Cl}$: $3s^{2}\,3p^{5}$, 7. En los grupos principales: los grupos 1 y 2 tienen 1 y 2, y los grupos 13 a 18 tienen el número del grupo menos 10 (de 3 a 8).`);
  M('mc-en', 'qu22', 'Electronegatividad y tendencias',
    tx`La electronegatividad mide la fuerza con que un átomo atrae los electrones de un enlace. Crece hacia la derecha en un período y hacia arriba en un grupo. Valores de la escala de Pauling: $\ce{F}$ $4{,}0$; $\ce{O}$ $3{,}5$; $\ce{C}$ $2{,}5$; $\ce{H}$ $2{,}1$; $\ce{Na}$ $0{,}9$. Al comparar los dos átomos de un enlace sabes cuál atrae más: en $\ce{O-H}$, el $\ce{O}$ ($3{,}5$) frente al $\ce{H}$ ($2{,}1$), así que los electrones se desplazan hacia el oxígeno.`);
  M('mc-oxidacion', 'qu23', 'Número de oxidación',
    tx`Reglas: elemento libre $= 0$; $\ce{H} = +1$ ($-1$ con metales y con elementos menos electronegativos que él, como Si o B); $\ce{O} = -2$ (en peróxidos, $-1$); grupo 1 $= +1$; grupo 2 $= +2$; $\ce{Al} = +3$. La suma en un compuesto es $0$ y en un ion es su carga. $\ce{HNO3}$: $+1 + x + 3(-2) = 0 \Rightarrow x = +5$. Se escribe con el signo ANTES del número, sobre el símbolo: $\overset{+5}{\ce{N}}$. No lo confundas con la carga de un ion, que lleva el número antes del signo: $\ce{Fe^3+}$.`);
  M('mc-cruce', 'qu23', 'Armar fórmulas por el método del cruce',
    tx`Escribe el catión y el anión con sus cargas, cruza los números (sin el signo) como subíndices y simplifica si se puede. $\ce{Fe^3+}$ y $\ce{O^2-}$: el 3 pasa al oxígeno y el 2 al hierro, $\ce{Fe2O3}$. $\ce{Ca^2+}$ y $\ce{O^2-}$ dan $\ce{Ca2O2}$, que se simplifica a $\ce{CaO}$. Con un ion poliatómico se usa paréntesis: $\ce{Al^3+}$ y $\ce{SO4^2-}$ dan $\ce{Al2(SO4)3}$. Comprueba que las cargas sumen cero: $2(+3) + 3(-2) = 0$.`);
  M('mc-lewis', 'qu33', 'Cómo dibujar una estructura de Lewis',
    tx`1) Suma los electrones de valencia (suma la carga si es un anión, réstala si es un catión). 2) Pon en el centro el átomo menos electronegativo (nunca el $\ce{H}$) y únelo con enlaces simples. 3) Completa los octetos de los átomos de afuera con pares libres. 4) Si sobran electrones, van al átomo central; si faltan, forma enlaces dobles o triples. 5) Revisa las cargas formales. Ejemplo, $\ce{CO2}$: $4 + 2(6) = 16$ electrones, y queda $\ce{O=C=O}$ con 2 pares libres en cada $\ce{O}$.`);
  M('mc-rpecv', 'qu34', 'Geometría con RPECV',
    tx`Cuenta las regiones de electrones alrededor del átomo central: cada enlace (simple, doble o triple) cuenta UNA región y cada par libre, otra. Se repelen y se alejan lo más posible: 2 regiones, lineal ($180^{\circ}$); 3, trigonal plana ($120^{\circ}$); 4, tetraédrica ($109{,}5^{\circ}$). Los pares libres cambian la forma de la molécula: $\ce{CH4}$ (4 enlaces) es tetraédrica; $\ce{NH3}$ (3 enlaces y 1 par libre) es piramidal; $\ce{H2O}$ (2 enlaces y 2 pares libres) es angular, con $104{,}5^{\circ}$.`);
  M('mc-cambio-fisico', 'qu12', '¿Cambio físico o químico?',
    tx`Hazte una sola pregunta: ¿aparece una sustancia nueva? Si no, es físico. Al hervir agua, cada molécula $\ce{H2O}$ sigue entera: solo se aleja de las demás. Al disolver sal, los iones se separan, y si el agua se evapora, la sal vuelve. Al calentar, las partículas no crecen: se mueven más y se separan. En cambio, al quemar papel salen $\ce{CO2}$ y $\ce{H2O}$, que antes no estaban: es químico.`);
  M('mc-tamano-ion', 'qu22', '¿El ion es más grande o más pequeño que su átomo?',
    tx`Los protones no cambian; cambian los electrones. $\ce{Na}$ tiene 11 protones y 11 electrones. $\ce{Na+}$ tiene 11 protones para 10 electrones: los atrae con más fuerza y pierde su capa de afuera. Es más pequeño. $\ce{Cl-}$ tiene 17 protones para 18 electrones, que se repelen más: es más grande que $\ce{Cl}$. Regla corta: positivo, pequeño; negativo, grande.`);
  M('mc-red-ionica', 'qu31', 'Los compuestos iónicos no tienen moléculas',
    tx`¿Hay un metal con un no metal? Es iónico. En la sal, cada $\ce{Na+}$ toca a seis $\ce{Cl-}$ y cada $\ce{Cl-}$ a seis $\ce{Na+}$: no hay parejas, hay una red. Por eso $\ce{NaCl}$ no es una molécula: solo dice que hay un ion de cada uno. En cambio, en $\ce{H2O}$ sí hay un grupo de tres átomos que viaja junto: eso es una molécula.`);
  M('mc-puente-h', 'qu35', '¿Hay puente de hidrógeno?',
    tx`Mira a qué átomo está unido el $\ce{H}$. ¿A $\ce{F}$, $\ce{O}$ o $\ce{N}$? Entre esas moléculas hay puentes de hidrógeno: $\ce{HF}$, $\ce{H2O}$, $\ce{NH3}$. ¿A otro átomo? No los hay: $\ce{CH4}$, $\ce{HCl}$ y $\ce{H2S}$ no los forman entre sí. El puente está ENTRE dos moléculas. Es mucho más débil que el enlace $\ce{O-H}$ de adentro, y al hervir se rompe el puente, no el enlace.`);
  M('mc-masa-molar', 'qu41', 'Masa molar de un compuesto',
    tx`La masa molar, en $\un{g/mol}$, es la suma de las masas atómicas de todos los átomos de la fórmula, multiplicadas por sus subíndices. $\ce{CaCO3}$: $40 + 12 + 3(16) = 100\un{g/mol}$. Con paréntesis se multiplica todo lo de dentro: $\ce{Ca(OH)2}$: $40 + 2(16 + 1) = 74\un{g/mol}$. Las masas atómicas te las da el problema.`);
  M('mc-mol', 'qu41', 'El mol y sus conversiones',
    tx`Un mol son $6{,}02 \times 10^{23}$ partículas. Con la masa molar $M$: $n = \dfrac{m}{M}$ (moles $=$ gramos entre g/mol). De moles a partículas se multiplica por $6{,}02 \times 10^{23}$. Ejemplo: $36\un{g}$ de $\ce{H2O}$ ($M = 18\un{g/mol}$) son $n = \dfrac{36}{18} = 2\un{mol}$, es decir $12{,}04 \times 10^{23}$ moléculas.`);
  M('mc-balanceo', 'qu43', 'Balancear por tanteo',
    tx`Solo se cambian los COEFICIENTES, nunca los subíndices. 1) Cuenta los átomos de cada elemento a cada lado. 2) Balancea primero los elementos que aparecen en una sola sustancia por lado y deja para el final el $\ce{O}$ y el $\ce{H}$ cuando se pueda. 3) Revisa que todos coincidan. Ejemplo: $\ce{CH4 + O2 -> CO2 + H2O}$ queda $\ce{CH4 + 2O2 -> CO2 + 2H2O}$ ($\ce{C}$: 1 y 1; $\ce{H}$: 4 y 4; $\ce{O}$: 4 y 4).`);
  M('mc-relacion-molar', 'qu44', 'Relación molar: el puente entre sustancias',
    tx`En una ecuación balanceada, los coeficientes dan la relación en MOLES: $\ce{N2 + 3H2 -> 2NH3}$ significa $1\un{mol}\,\ce{N2} : 3\un{mol}\,\ce{H2} : 2\un{mol}\,\ce{NH3}$. El factor para pasar de $\ce{H2}$ a $\ce{NH3}$ es $\dfrac{2\un{mol}\,\ce{NH3}}{3\un{mol}\,\ce{H2}}$ (lo que buscas arriba, lo que tienes abajo). Camino completo: masa, moles (con $M$), relación molar, moles, masa (con $M$). No uses los coeficientes como gramos.`);
})();
