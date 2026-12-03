/* Rumbo · Química · Unidad 2 (parte 1): 2.1 Estructura de la tabla periódica y 2.2 Propiedades periódicas.
 * La nomenclatura (2.3) vive en data-qui-u2n.js.
 * Registra window.RQUI_C.qu21 y window.RQUI_C.qu22 (formato de diseño §8.2).
 * Todo dato sale del catálogo (RQUI_CAT.elementos) y de RQUI.est: las comparaciones usan SOLO pares donde la
 * tendencia y los datos coinciden (RQUI.est.coincide) y nunca elementos con anomalías ni valores nulos.
 * Figuras: tablaPeriodica y tendenciaGrafica (qui-fig-particulas.js).
 */
(function () {
  'use strict';
  const W = window, Q = W.RQUI, K = W.RQUI_K, L = W.RFIS;
  if (!Q || !K || !L || !Q.est) { console.error('Rumbo: data-qui-u2.js necesita qui-motor.js, qui-estructura.js y data-qui-comun.js antes.'); return; }
  const E = Q.est, tx = String.raw;
  const C = W.RQUI_C = W.RQUI_C || {};
  const ELS = () => W.RQUI_CAT.elementos;

  // ---------- Ayudantes ----------
  const D = s => '$' + s + '$';
  const ce = id => D(Q.ce(id));                       // símbolo o ion en \ce dentro de $…$
  const nombre = s => ELS()[s].nombre;
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const nomce = s => nombre(s) + ' (' + ce(s) + ')';
  const posi = s => E.ubicar(s);                       // {grupo, grupoAB, periodo, bloque}
  const cfgAb = s => E.configTex(s, { abreviada: true });
  const SIMB = () => Object.keys(ELS());
  const sol = o => Object.assign({ qsol: true }, o);
  const txt = s => '\\text{' + s + '}';
  const num = (x, d) => Q.n(x, d);
  const ids = a => a.slice();
  const uniq = a => a.filter((x, i) => a.indexOf(x) === i);
  const esSP = s => ['s', 'p'].indexOf(ELS()[s].bloque) >= 0;
  const POOL_CFG = () => SIMB().filter(s => ELS()[s].z <= 56 && E.preguntable(s, 'config'));
  const pick = (R, a) => a[R.int(0, a.length - 1)];
  const sinRep = (a) => uniq(a);
  const letras = ['A', 'B', 'C', 'D', 'E'];
  // Nombre ordinal de la propiedad para el texto
  const PROPN = { radio: 'radio atómico', ei1: 'primera energía de ionización', en: 'electronegatividad', metalico: 'carácter metálico', ae: 'afinidad electrónica', radioIonico: 'radio' };
  const ENCONV = 'Escala de electronegatividad de Pauling (valores de Chang).';

  // Últimas posiciones: grupo y período de un elemento, y subnivel que se llena al final
  const ultimoSub = s => { const u = posi(s); return (u.bloque === 'd' ? u.periodo - 1 : u.periodo) + u.bloque; };

  // ---------- Concepciones y errores propios de la unidad 2 ----------
  K.mis({
    'u2-periodo-por-d': { tema: 'qu21', micro: 'mc-config', tipo: 'procedimiento',
      t: 'Tomar el número del subnivel d como el período del elemento.',
      exp: tx`El período es el mayor nivel de energía ocupado, el del subnivel $s$ más externo. En un elemento de transición el último subnivel que se llena es $(n-1)d$. $\ce{Fe}$: $[\mathrm{Ar}]\,4s^{2}\,3d^{6}$; el $3d$ NO da el período: el mayor $n$ es $4$, así que está en el período $4$.` },
    'u2-grupo-solo-d': { tema: 'qu21', micro: 'mc-config', tipo: 'procedimiento',
      t: 'Hallar el grupo de un elemento de transición contando solo los electrones d.',
      exp: tx`En el bloque $d$ el grupo es la suma de los electrones $ns$ y $(n-1)d$. $\ce{Fe}$: $4s^{2}\,3d^{6}$, $2 + 6 = 8$, grupo $8$. Contar solo los $3d$ daría el grupo $6$, que es el del $\ce{Cr}$.` },
    'u2-romano-vs-18': { tema: 'qu21', micro: 'mc-tabla', tipo: 'lectura',
      t: 'Confundir el número romano del grupo A con la numeración de 1 a 18.',
      exp: tx`Los grupos A llevan el romano I a VIII: $\ce{Cl}$ es del grupo VIIA, que en la numeración de 1 a 18 es el grupo $17$ ($\mathrm{VIIA} = 7 + 10$). Los dos nombres señalan la misma columna; hay que indicar cuál se usa y no mezclarlos.` },
    'u2-signo-ion': { tema: 'qu21', micro: 'mc-tabla', tipo: 'conceptual',
      t: 'Confundir si un átomo forma un catión o un anión.',
      exp: tx`Los metales (pocos electrones de valencia) pierden electrones y forman cationes: $\ce{Na -> Na+ + e-}$. Los no metales (muchos electrones de valencia) ganan electrones y forman aniones: $\ce{Cl + e- -> Cl-}$. El ion queda con configuración de gas noble.` },
    'u2-h-alcalino': { tema: 'qu21', micro: 'mc-tabla', tipo: 'conceptual',
      t: 'Creer que el hidrógeno es un metal alcalino por estar en el grupo 1.',
      exp: tx`El hidrógeno se escribe en el grupo $1$ porque tiene un electrón de valencia ($1s^{1}$), pero es un no metal gaseoso, $\ce{H2}$. Los alcalinos son los metales del grupo 1 desde el $\ce{Li}$ hacia abajo.` },
    'u2-n-subnivel-d': { tema: 'qu21', micro: 'mc-config', tipo: 'procedimiento',
      t: 'Olvidar que el subnivel d de un período tiene número cuántico principal una unidad menor.',
      exp: tx`En el período $4$ se llena el $3d$; en el período $5$, el $4d$. El subnivel $d$ siempre va un nivel atrás del período: $(n-1)d$.` },
    'u2-den-suma': { tema: 'qu22', micro: 'mc-en', tipo: 'cálculo',
      t: 'Sumar las electronegatividades en lugar de restarlas.',
      exp: tx`La diferencia de electronegatividad es el valor mayor MENOS el menor: $\Delta EN = |EN_{1} - EN_{2}|$. Para $\ce{Na}$ ($0{,}9$) y $\ce{Cl}$ ($3{,}0$): $3{,}0 - 0{,}9 = 2{,}1$, no $3{,}9$.` },
    'u2-anion-menor': { tema: 'qu22', micro: 'mc-en', tipo: 'conceptual',
      t: 'Creer que un anión es más pequeño que su átomo neutro.',
      exp: tx`Al ganar electrones, la carga nuclear es la misma pero hay más electrones que se repelen entre sí: el anión es MAYOR que su átomo. $r(\ce{Cl-}) = 181\un{pm}$ frente a $r(\ce{Cl}) = 99\un{pm}$.` },
    'u2-radio-ion-igual': { tema: 'qu22', micro: 'mc-en', tipo: 'conceptual',
      t: 'Creer que un ion tiene el mismo radio que su átomo.',
      exp: tx`Cambiar el número de electrones cambia el tamaño: el catión es menor ($r(\ce{Na+}) = 98\un{pm} < r(\ce{Na}) = 186\un{pm}$) y el anión es mayor ($r(\ce{Cl-}) = 181\un{pm} > r(\ce{Cl}) = 99\un{pm}$).` },
    'u2-iso-mas-protones-mas-grande': { tema: 'qu22', micro: 'mc-en', tipo: 'conceptual',
      t: 'Creer que, entre iones con los mismos electrones, el de más protones es el más grande.',
      exp: tx`Si los electrones son los mismos (isoelectrónicos), el ion con MÁS protones atrae con más fuerza esa misma nube y es MÁS PEQUEÑO: $r(\ce{O^2-}) = 140 > r(\ce{F-}) = 133 > r(\ce{Na+}) = 98 > r(\ce{Mg^2+}) = 78\un{pm}$.` },
    'u2-ei-sin-mol': { tema: 'qu22', micro: 'mc-en', tipo: 'cálculo',
      t: 'Olvidar pasar a moles antes de multiplicar por la energía de ionización.',
      exp: tx`La energía de ionización está dada POR MOL de átomos. Primero se calcula $n = \dfrac{m}{M}$ y después $E = n \times EI$. Multiplicar la masa directamente por la energía por mol da un valor sin sentido.` },
    'u2-periodo-mas-capas': { tema: 'qu22', micro: 'mc-en', tipo: 'conceptual',
      t: 'Atribuir la tendencia dentro de un período a que hay más niveles de energía.',
      exp: tx`Dentro de un período todos los átomos tienen el MISMO número de niveles ocupados. Lo que cambia es la carga nuclear efectiva, que aumenta hacia la derecha. Los niveles de energía extra explican la tendencia dentro de un GRUPO.` },
    'u2-carga-nuclear-total': { tema: 'qu22', micro: 'mc-en', tipo: 'conceptual',
      t: 'Creer que la carga nuclear efectiva es igual a la carga nuclear total.',
      exp: tx`Los electrones de las capas internas apantallan (tapan) parte de la carga del núcleo: $Z_{ef} \approx Z - (\text{electrones internos})$. En un grupo, $Z$ crece pero también crece el apantallamiento, así que la carga nuclear efectiva cambia poco; lo que cambia es la distancia.` },
    'u2-ae-igual-ei': { tema: 'qu22', micro: 'mc-en', tipo: 'conceptual',
      t: 'Confundir la afinidad electrónica con la energía de ionización.',
      exp: tx`La energía de ionización es la energía para ARRANCAR un electrón a un átomo neutro: $\ce{Na(g) -> Na+(g) + e-}$. La afinidad electrónica es la energía que se libera al AÑADIR un electrón: $\ce{Cl(g) + e- -> Cl-(g)}$.` },
    'u2-en-gas-noble': { tema: 'qu22', micro: 'mc-en', tipo: 'conceptual',
      t: 'Creer que los gases nobles son los elementos más electronegativos.',
      exp: tx`Los gases nobles casi no forman enlaces, así que en la escala de electronegatividad usada aquí no tienen valor. El más electronegativo es el $\ce{F}$ ($4{,}0$), arriba y a la derecha SIN contar el grupo 18.` },
    'u2-ei-metal-alto': { tema: 'qu22', micro: 'mc-en', tipo: 'conceptual',
      t: 'Creer que los metales tienen energías de ionización altas.',
      exp: tx`Los metales pierden electrones con facilidad: su energía de ionización es BAJA ($\ce{Na}$: $496\un{kJ/mol}$; $\ce{Cs}$: $376\un{kJ/mol}$). Las más altas son las de los gases nobles y las del $\ce{F}$.` }
  });

  // ---------- Selección de comparaciones (siempre con RQUI.est.coincide) ----------
  const memo = {};
  const atomos = prop => SIMB().filter(s => Q.existe(s));
  const ionesRI = () => {
    const out = [];
    SIMB().forEach(el => Object.keys(ELS()[el].radioIonico || {}).forEach(i => { if (Q.existe(i)) out.push(i); }));
    return out;
  };
  // Para cada propiedad: mayor[a] = lista de b con a > b (según datos y tendencia), menor[a] = lista de b con a < b.
  function grafo(prop) {
    if (memo[prop]) return memo[prop];
    const nodos = prop === 'radioIonico' ? SIMB().filter(s => ELS()[s].radio != null).concat(ionesRI()) : atomos(prop);
    const mayor = {}, menor = {}, ady = {};
    nodos.forEach(n => { mayor[n] = []; menor[n] = []; ady[n] = new Set(); });
    for (let i = 0; i < nodos.length; i++) for (let j = i + 1; j < nodos.length; j++) {
      const a = nodos[i], b = nodos[j];
      let ok = false;
      try { ok = E.coincide(prop, a, b); } catch (e) { ok = false; }
      if (!ok) continue;
      const m = E.comparar(prop, a, b), l = m === a ? b : a;
      mayor[m].push(l); menor[l].push(m); ady[a].add(b); ady[b].add(a);
    }
    return (memo[prop] = { nodos, mayor, menor, ady });
  }
  // Cliques de tamaño k (todos los pares coinciden).
  function cliques(prop, k, filtro) {
    const key = prop + '|' + k + '|' + (filtro ? filtro.name : '');
    if (memo[key]) return memo[key];
    const g = grafo(prop), out = [];
    const nodos = g.nodos.filter(n => !filtro || filtro(n));
    const rec = (act, cand) => {
      if (act.length === k) { out.push(act.slice()); return; }
      cand.forEach((n, i) => {
        const nx = cand.slice(i + 1).filter(m => g.ady[n].has(m));
        act.push(n); rec(act, nx); act.pop();
      });
    };
    rec([], nodos);
    return (memo[key] = out);
  }
  const mismaLinea = (a, b) => { const A = ELS()[a], B = ELS()[b]; return A.periodo === B.periodo || A.grupo === B.grupo; };
  // Elige una respuesta y 4 distractores: sentido 'mayor' → la respuesta es mayor que todos.
  function unoVsCuatro(R, prop, sentido, soloLinea) {
    const g = grafo(prop), tabla = sentido === 'mayor' ? g.mayor : g.menor;
    const cand = g.nodos.filter(n => (tabla[n] || []).filter(m => !soloLinea || mismaLinea(n, m)).length >= 4);
    if (!cand.length) return null;
    const ok = pick(R, cand);
    const otros = K.pickN(R, tabla[ok].filter(m => !soloLinea || mismaLinea(ok, m)), 4);
    return { ok, otros };
  }
  const linea = (a, b) => { const A = ELS()[a], B = ELS()[b]; return A.grupo === B.grupo ? 'grupo' : A.periodo === B.periodo ? 'periodo' : 'mixto'; };
  const tipoLinea = (ok, otros) => {
    const ls = uniq(otros.map(o => linea(ok, o)));
    return ls.length === 1 ? ls[0] : 'mixto';
  };

  // ---------- Banco común de textos de razones por propiedad ----------
  // R_PROP[prop][sentido][linea] = { ok, wr:[{t, mis}] }; sentido = 'mayor' | 'menor' (de la respuesta)
  const RZ = {
    radio: {
      mayor: {
        grupo: { ok: 'Está más abajo en el grupo: tiene más niveles de energía ocupados y sus electrones externos están más lejos del núcleo.',
          wr: [{ t: 'Está más abajo en el grupo: tiene mayor carga nuclear efectiva, que lo hace más grande.', mis: 'u2-carga-nuclear-total' }, { t: 'Está más arriba en el grupo: sus electrones externos están más lejos del núcleo.', mis: 'e-tendencia-invertida' }, { t: 'Tiene más electrones de valencia que los demás.', mis: null }] },
        periodo: { ok: 'Está más a la izquierda en el período: su carga nuclear efectiva es menor y atrae menos a los electrones externos.',
          wr: [{ t: 'Está más a la izquierda en el período: tiene más niveles de energía ocupados.', mis: 'u2-periodo-mas-capas' }, { t: 'Está más a la derecha en el período: su carga nuclear efectiva es mayor y por eso el átomo se expande.', mis: 'e-tendencia-invertida' }, { t: 'Tiene más protones, así que atrae más y es más grande.', mis: 'u2-carga-nuclear-total' }] },
        mixto: { ok: 'Está más abajo (más niveles de energía) y más a la izquierda (menor carga nuclear efectiva): los dos efectos agrandan el átomo.',
          wr: [{ t: 'Está más arriba y más a la derecha, donde los electrones externos están más lejos del núcleo.', mis: 'e-tendencia-invertida' }, { t: 'Tiene más protones que los demás, así que atrae más y es más grande.', mis: 'u2-carga-nuclear-total' }, { t: 'Solo importa el número de electrones de valencia.', mis: null }] }
      },
      menor: {
        grupo: { ok: 'Está más arriba en el grupo: tiene menos niveles de energía ocupados y sus electrones externos están más cerca del núcleo.',
          wr: [{ t: 'Está más arriba en el grupo: tiene menor carga nuclear total, así que es más pequeño.', mis: 'u2-carga-nuclear-total' }, { t: 'Está más abajo en el grupo: sus electrones externos están más cerca del núcleo.', mis: 'e-tendencia-invertida' }, { t: 'Tiene menos electrones de valencia que los demás.', mis: null }] },
        periodo: { ok: 'Está más a la derecha en el período: su carga nuclear efectiva es mayor y atrae con más fuerza a los electrones externos.',
          wr: [{ t: 'Está más a la derecha en el período: tiene menos niveles de energía ocupados.', mis: 'u2-periodo-mas-capas' }, { t: 'Está más a la izquierda en el período: su carga nuclear efectiva es mayor.', mis: 'e-tendencia-invertida' }, { t: 'Tiene menos electrones, así que es más pequeño.', mis: null }] },
        mixto: { ok: 'Está más arriba (menos niveles de energía) y más a la derecha (mayor carga nuclear efectiva): los dos efectos achican el átomo.',
          wr: [{ t: 'Está más abajo y más a la izquierda, donde los electrones están más cerca del núcleo.', mis: 'e-tendencia-invertida' }, { t: 'Tiene menos protones que los demás.', mis: 'u2-carga-nuclear-total' }, { t: 'Solo importa la masa atómica.', mis: null }] }
      }
    },
    ei1: {
      mayor: {
        grupo: { ok: 'Está más arriba en el grupo: su electrón externo está más cerca del núcleo y más atraído, así que cuesta más arrancarlo.',
          wr: [{ t: 'Está más abajo en el grupo: tiene más niveles de energía y por eso retiene mejor su electrón externo.', mis: 'e-tendencia-invertida' }, { t: 'Es un metal, y los metales retienen con fuerza sus electrones.', mis: 'u2-ei-metal-alto' }, { t: 'Tiene más niveles de energía, que apantallan menos el núcleo.', mis: null }] },
        periodo: { ok: 'Está más a la derecha en el período: mayor carga nuclear efectiva y menor radio, así que el electrón externo está más atraído.',
          wr: [{ t: 'Está más a la izquierda en el período: tiene un solo electrón externo, que se retiene mejor.', mis: 'e-tendencia-invertida' }, { t: 'Tiene más niveles de energía ocupados que los demás.', mis: 'u2-periodo-mas-capas' }, { t: 'Es un metal, y los metales retienen con fuerza sus electrones.', mis: 'u2-ei-metal-alto' }] },
        mixto: { ok: 'Está más arriba y más a la derecha: menor radio y mayor carga nuclear efectiva, así que su electrón externo está muy atraído.',
          wr: [{ t: 'Está más abajo y más a la izquierda, donde el núcleo atrae más al electrón externo.', mis: 'e-tendencia-invertida' }, { t: 'Es un metal, y los metales retienen con fuerza sus electrones.', mis: 'u2-ei-metal-alto' }, { t: 'Solo importa la masa atómica.', mis: null }] }
      },
      menor: {
        grupo: { ok: 'Está más abajo en el grupo: su electrón externo está más lejos del núcleo y más apantallado, así que se arranca con facilidad.',
          wr: [{ t: 'Está más arriba en el grupo: su electrón externo está más lejos del núcleo.', mis: 'e-tendencia-invertida' }, { t: 'Tiene mayor carga nuclear efectiva que los demás del grupo.', mis: 'u2-carga-nuclear-total' }, { t: 'Tiene más electrones de valencia que los demás.', mis: null }] },
        periodo: { ok: 'Está más a la izquierda en el período: menor carga nuclear efectiva y mayor radio, así que el electrón externo se arranca con facilidad.',
          wr: [{ t: 'Está más a la derecha en el período: su electrón externo está más lejos del núcleo.', mis: 'e-tendencia-invertida' }, { t: 'Tiene menos niveles de energía ocupados.', mis: 'u2-periodo-mas-capas' }, { t: 'Tiene mayor carga nuclear efectiva que los demás.', mis: null }] },
        mixto: { ok: 'Está más abajo y más a la izquierda: mayor radio y menor carga nuclear efectiva, así que su electrón externo se arranca con facilidad.',
          wr: [{ t: 'Está más arriba y más a la derecha, donde el electrón externo está más lejos del núcleo.', mis: 'e-tendencia-invertida' }, { t: 'Tiene la mayor carga nuclear efectiva de todos.', mis: null }, { t: 'Tiene la mayor masa atómica, así que pesa más y se arranca mejor.', mis: null }] }
      }
    },
    en: {
      mayor: {
        grupo: { ok: 'Está más arriba en el grupo: su núcleo está más cerca del par de electrones del enlace y lo atrae con más fuerza.',
          wr: [{ t: 'Está más abajo en el grupo: tiene más protones y atrae más a los electrones del enlace.', mis: 'e-tendencia-invertida' }, { t: 'Tiene más niveles de energía, que lo hacen atraer mejor los electrones.', mis: null }, { t: 'Es un gas noble, que atrae con fuerza los electrones.', mis: 'u2-en-gas-noble' }] },
        periodo: { ok: 'Está más a la derecha en el período: mayor carga nuclear efectiva y menor radio, así que atrae con más fuerza los electrones del enlace.',
          wr: [{ t: 'Está más a la izquierda en el período: tiene pocos electrones de valencia y los atrae más.', mis: 'e-tendencia-invertida' }, { t: 'Tiene más niveles de energía ocupados.', mis: 'u2-periodo-mas-capas' }, { t: 'Es un gas noble, que atrae con fuerza los electrones.', mis: 'u2-en-gas-noble' }] },
        mixto: { ok: 'Está más arriba y más a la derecha: es más pequeño y tiene mayor carga nuclear efectiva, así que atrae con fuerza los electrones del enlace.',
          wr: [{ t: 'Está más abajo y más a la izquierda, donde el núcleo atrae más a los electrones.', mis: 'e-tendencia-invertida' }, { t: 'Es el que tiene más niveles de energía.', mis: null }, { t: 'Es un gas noble, que atrae con fuerza los electrones.', mis: 'u2-en-gas-noble' }] }
      },
      menor: {
        grupo: { ok: 'Está más abajo en el grupo: el núcleo está más lejos de los electrones del enlace y los atrae con menos fuerza.',
          wr: [{ t: 'Está más arriba en el grupo: el núcleo está más lejos de los electrones del enlace.', mis: 'e-tendencia-invertida' }, { t: 'Tiene menos protones, así que atrae poco.', mis: 'u2-carga-nuclear-total' }, { t: 'Tiene menos electrones de valencia que los demás.', mis: null }] },
        periodo: { ok: 'Está más a la izquierda en el período: menor carga nuclear efectiva y mayor radio, así que atrae débilmente los electrones del enlace.',
          wr: [{ t: 'Está más a la derecha en el período: tiene menos niveles de energía ocupados.', mis: 'u2-periodo-mas-capas' }, { t: 'Está más a la derecha en el período: atrae débilmente los electrones.', mis: 'e-tendencia-invertida' }, { t: 'Es un no metal, que atrae poco los electrones.', mis: null }] },
        mixto: { ok: 'Está más abajo y más a la izquierda: es más grande y su carga nuclear efectiva es menor, así que atrae débilmente los electrones del enlace.',
          wr: [{ t: 'Está más arriba y más a la derecha, donde el núcleo atrae menos a los electrones.', mis: 'e-tendencia-invertida' }, { t: 'Tiene la menor masa atómica.', mis: null }, { t: 'Es un no metal, que atrae poco los electrones.', mis: null }] }
      }
    },
    metalico: {
      mayor: {
        grupo: { ok: 'Está más abajo en el grupo: su electrón externo está más lejos del núcleo, la energía de ionización es menor y pierde electrones con más facilidad.',
          wr: [{ t: 'Está más arriba en el grupo: pierde electrones con más facilidad.', mis: 'e-tendencia-invertida' }, { t: 'Está más abajo en el grupo: su energía de ionización es mayor.', mis: 'u2-ei-metal-alto' }, { t: 'Tiene más electrones de valencia que los demás.', mis: null }] },
        periodo: { ok: 'Está más a la izquierda en el período: menor carga nuclear efectiva, menor energía de ionización y menor electronegatividad; pierde electrones con facilidad.',
          wr: [{ t: 'Está más a la derecha en el período: pierde electrones con más facilidad.', mis: 'e-tendencia-invertida' }, { t: 'Está más a la izquierda en el período: tiene más niveles de energía.', mis: 'u2-periodo-mas-capas' }, { t: 'Tiene una energía de ionización más alta, que facilita perder electrones.', mis: 'u2-ei-metal-alto' }] },
        mixto: { ok: 'Está más abajo y más a la izquierda: su energía de ionización y su electronegatividad son menores, así que pierde electrones con facilidad.',
          wr: [{ t: 'Está más arriba y más a la derecha, donde pierde electrones con más facilidad.', mis: 'e-tendencia-invertida' }, { t: 'Tiene la energía de ionización más alta, que facilita perder electrones.', mis: 'u2-ei-metal-alto' }, { t: 'Es el que tiene más electrones de valencia.', mis: null }] }
      },
      menor: {
        grupo: { ok: 'Está más arriba en el grupo: su energía de ionización es mayor y le cuesta más perder electrones.',
          wr: [{ t: 'Está más abajo en el grupo: le cuesta más perder electrones.', mis: 'e-tendencia-invertida' }, { t: 'Tiene menos protones, así que pierde electrones con más facilidad.', mis: null }, { t: 'Tiene menos niveles de energía, así que es más metálico.', mis: null }] },
        periodo: { ok: 'Está más a la derecha en el período: mayor carga nuclear efectiva, mayor energía de ionización y mayor electronegatividad; le cuesta perder electrones.',
          wr: [{ t: 'Está más a la izquierda en el período: le cuesta perder electrones.', mis: 'e-tendencia-invertida' }, { t: 'Está más a la derecha en el período: tiene más niveles de energía.', mis: 'u2-periodo-mas-capas' }, { t: 'Su energía de ionización es baja, así que no pierde electrones.', mis: null }] },
        mixto: { ok: 'Está más arriba y más a la derecha: mayor energía de ionización y mayor electronegatividad; le cuesta perder electrones.',
          wr: [{ t: 'Está más abajo y más a la izquierda, donde le cuesta más perder electrones.', mis: 'e-tendencia-invertida' }, { t: 'Tiene una energía de ionización baja, así que no pierde electrones.', mis: null }, { t: 'Es el que tiene menos masa atómica.', mis: null }] }
      }
    }
  };

  // ======================================================================================
  // 2.1 ESTRUCTURA DE LA TABLA PERIÓDICA
  // ======================================================================================
  const FAM = {
    'alcalino': { n: 'metales alcalinos', g: 1, v: 'un solo electrón de valencia ($ns^{1}$)' },
    'alcalinoterreo': { n: 'metales alcalinotérreos', g: 2, v: 'dos electrones de valencia ($ns^{2}$)' },
    'halogeno': { n: 'halógenos', g: 17, v: 'siete electrones de valencia ($ns^{2}np^{5}$)' },
    'gas-noble': { n: 'gases nobles', g: 18, v: 'la capa de valencia completa (ocho electrones; dos en el helio)' }
  };
  const CLASE = {
    'metal': 'Es un metal: tiene brillo, conduce la electricidad y sus átomos tienden a perder electrones (forman cationes).',
    'no metal': 'Es un no metal: no conduce la electricidad y sus átomos tienden a ganar electrones (forman aniones).',
    'metaloide': 'Es un metaloide: tiene propiedades intermedias entre las de un metal y las de un no metal.'
  };
  const CLASE_MIX = {
    'metal': 'Es un metal: sus átomos tienden a ganar electrones y formar aniones.',
    'no metal': 'Es un no metal: sus átomos tienden a perder electrones y formar cationes.'
  };
  const CLASE_WHY = {
    'metal': 'Porque está en la zona de los metales de la tabla (a la izquierda y debajo de la línea en zigzag) y sus átomos pierden electrones con facilidad.',
    'no metal': 'Porque está en la zona de los no metales (arriba y a la derecha de la línea en zigzag) y sus átomos atraen con fuerza los electrones.',
    'metaloide': 'Porque está junto a la línea en zigzag que separa a los metales de los no metales.'
  };
  const gpTxt = (g, p) => 'grupo ' + g + ', período ' + p;
  const pgTxt = (p, g) => 'período ' + p + ', grupo ' + g;
  const ordinalFila = ['', 'primer', 'segundo', 'tercer', 'cuarto', 'quinto', 'sexto', 'séptimo'];
  const gnPrev = { 2: ['He', 2], 3: ['Ne', 10], 4: ['Ar', 18], 5: ['Kr', 36] };

  // Grupo de un elemento representativo: (número romano A) y electrones de valencia.
  const valA = s => E.valencia(s);

  // Banco de afirmaciones (qu21, plantilla de concepto d3)
  const BANCO21 = {
    ciertas: [
      { t: 'El hidrógeno se escribe en el grupo 1, pero no es un metal alcalino.', r: 'Porque tiene un electrón de valencia como los alcalinos, pero es un no metal que forma moléculas $\\ce{H2}$.', rw: [{ t: 'Porque tiene el mismo número atómico que el litio.', mis: null }, { t: 'Porque está en el período 1, donde solo hay metales.', mis: 'e-grupo-periodo' }, { t: 'Porque es un gas noble.', mis: null }] },
      { t: 'Los elementos de un mismo período tienen el mismo número de niveles de energía ocupados.', r: 'Porque el período es el mayor valor de $n$ ocupado, y es el mismo para toda la fila.', rw: [{ t: 'Porque todos los elementos de una fila tienen los mismos electrones de valencia.', mis: 'e-grupo-periodo' }, { t: 'Porque todos los elementos de una fila tienen la misma masa atómica.', mis: null }, { t: 'Porque su número atómico es parecido.', mis: null }] },
      { t: 'El helio está en el grupo 18, aunque su configuración sea $1s^{2}$ y pertenezca al bloque s.', r: 'Porque su único nivel está completo y se comporta como los demás gases nobles.', rw: [{ t: 'Porque tiene ocho electrones de valencia.', mis: 'e-valencia' }, { t: 'Porque su último subnivel es p.', mis: null }, { t: 'Porque está a la derecha del hidrógeno y debe ir en la última columna por su masa.', mis: null }] },
      { t: 'Los elementos del bloque d (grupos 3 a 12) son metales de transición.', r: 'Porque en ellos se llena el subnivel $(n-1)d$ y todos son metales.', rw: [{ t: 'Porque en ellos se llena el subnivel p.', mis: null }, { t: 'Porque están en los grupos A.', mis: null }, { t: 'Porque tienen ocho electrones de valencia.', mis: 'e-valencia' }] },
      { t: 'El período de un elemento coincide con el mayor nivel de energía ocupado (el mayor $n$ de su configuración).', r: 'Porque cada período nuevo comienza cuando se empieza a llenar un nivel $n$ nuevo (subnivel $ns$).', rw: [{ t: 'Porque el período es el número de electrones de valencia.', mis: 'e-grupo-periodo' }, { t: 'Porque el período es el número de subniveles llenos.', mis: null }, { t: 'Porque el período coincide con el número atómico.', mis: null }] },
      { t: 'Los halógenos tienen siete electrones de valencia ($ns^{2}np^{5}$) y tienden a formar iones con carga $1-$.', r: 'Porque les falta un electrón para completar el octeto y lo ganan con facilidad.', rw: [{ t: 'Porque les sobran siete electrones, que pierden con facilidad.', mis: 'u2-signo-ion' }, { t: 'Porque están en el período 7.', mis: 'e-grupo-periodo' }, { t: 'Porque son metales de transición.', mis: null }] },
      { t: 'En los grupos A, el número romano del grupo (IA a VIIIA) indica los electrones de valencia.', r: 'Porque en el bloque s o p los electrones de valencia son los de $ns$ y $np$, y su suma coincide con ese número.', rw: [{ t: 'Porque coincide con el número del período.', mis: 'e-grupo-periodo' }, { t: 'Porque coincide con el número atómico.', mis: null }, { t: 'Porque coincide con la masa atómica.', mis: null }] },
      { t: 'Los alcalinos y los alcalinotérreos pertenecen al bloque s.', r: 'Porque su último electrón entra en un subnivel $ns$ (con $1$ o $2$ electrones).', rw: [{ t: 'Porque son elementos de transición.', mis: null }, { t: 'Porque su último electrón entra en un subnivel p.', mis: null }, { t: 'Porque son no metales.', mis: null }] },
      { t: 'Un metaloide, como el silicio, tiene propiedades intermedias entre las de un metal y las de un no metal.', r: 'Porque se ubica junto a la línea en zigzag que separa a los metales de los no metales.', rw: [{ t: 'Porque se ubica en el bloque f.', mis: null }, { t: 'Porque es un gas a temperatura ambiente.', mis: null }, { t: 'Porque es el elemento más electronegativo.', mis: null }] },
      { t: 'El bloque p comprende los grupos 13 a 18 (el helio, aunque está en el grupo 18, es del bloque s).', r: 'Porque en esos elementos se llena el subnivel $np$, con de $1$ a $6$ electrones.', rw: [{ t: 'Porque en ellos se llena el subnivel d.', mis: null }, { t: 'Porque empiezan donde termina el bloque f.', mis: null }, { t: 'Porque tienen siempre ocho electrones de valencia.', mis: 'e-valencia' }] }
    ],
    falsas: [
      { t: 'El hidrógeno es un metal alcalino porque está en el grupo 1.', mis: 'u2-h-alcalino' },
      { t: 'El período es la columna de la tabla y el grupo es la fila.', mis: 'e-grupo-periodo' },
      { t: 'Los elementos de un mismo grupo tienen el mismo número de niveles de energía ocupados.', mis: 'e-grupo-periodo' },
      { t: 'El helio es del bloque p porque está en el grupo 18.', mis: null },
      { t: 'Todos los elementos del bloque d son no metales.', mis: null },
      { t: 'Los gases nobles son muy reactivos porque tienen la capa de valencia incompleta.', mis: null },
      { t: 'El número de electrones de valencia de un elemento coincide siempre con su número atómico.', mis: 'e-valencia' },
      { t: 'Los halógenos forman cationes con carga $1+$.', mis: 'u2-signo-ion' },
      { t: 'Los metales se encuentran arriba a la derecha de la tabla.', mis: null },
      { t: 'Los elementos de un mismo grupo tienen el mismo número atómico.', mis: null },
      { t: 'El bloque s comprende los grupos 13 a 18.', mis: null },
      { t: 'Los metales alcalinos tienen dos electrones de valencia.', mis: 'e-valencia' }
    ]
  };

  C.qu21 = {
    objetivo: [
      'Ubicar un elemento en la tabla (período, grupo y bloque) a partir de su configuración electrónica, y deducir la configuración de valencia a partir de su ubicación.',
      'Distinguir grupos (columnas, numeración 1 a 18 y A/B), períodos (filas) y bloques s, p, d y f.',
      'Clasificar los elementos en metales, no metales y metaloides, y reconocer las familias: alcalinos, alcalinotérreos, halógenos y gases nobles.',
      'Relacionar el grupo con los electrones de valencia y con el ion más probable de un elemento representativo.'
    ],
    teoria: K.teo({
      intro: '<p>La tabla periódica es un mapa: cada casilla es un elemento y su <b>posición</b> te cuenta cuántos protones tiene, cómo están ordenados sus electrones y cómo se va a comportar. En esta clase aprendes a leer ese mapa en los tres niveles: lo que se observa en el laboratorio, lo que pasa con los electrones de los átomos y cómo se escribe.</p>',
      ideas: [
        {
          t: '1. La tabla ordena a los elementos por número atómico',
          macro: 'Los elementos se ordenan por <b>número atómico $Z$ creciente</b>, de izquierda a derecha y de arriba abajo. Al hacerlo, sustancias con propiedades parecidas caen en la misma columna: el sodio, el potasio y el litio son metales blandos que reaccionan con el agua; el flúor, el cloro y el bromo son no metales que reaccionan con los metales para formar sales. Por eso se llama tabla <i>periódica</i>: las propiedades se repiten con cierta regularidad.',
          submicro: 'El número atómico es el número de protones del núcleo y, en el átomo neutro, el de electrones. Al pasar a la casilla siguiente se agrega un protón y un electrón. Los electrones se acomodan en niveles y subniveles según el diagrama de las diagonales (tema 1.4), así que cada cierto número de elementos se vuelve a empezar un nivel nuevo: ahí empieza una fila.',
          simbolico: 'El elemento de número atómico $11$ es $\\ce{Na}$ y el $12$ es $\\ce{Mg}$. Un símbolo con el número atómico abajo a la izquierda se escribe $\\ce{^{23}_{11}Na}$.',
          fig: { kind: 'tablaPeriodica', bloques: true }
        },
        {
          t: '2. Períodos: las filas',
          macro: 'La tabla tiene <b>7 períodos</b> (filas horizontales), numerados de arriba abajo. Cada período comienza con un metal muy reactivo (un alcalino, salvo en el período 1) y termina con un gas noble, casi inerte. Las filas no tienen la misma longitud: el período 1 tiene $2$ elementos; los períodos 2 y 3, $8$ cada uno; los períodos 4 y 5, $18$ cada uno.',
          submicro: 'El <b>número del período es el mayor nivel de energía $n$ ocupado</b> por electrones en el átomo neutro. Todos los átomos de una fila tienen el mismo número de capas con electrones. Cada fila empieza al comenzar a llenarse un nivel nuevo, con el subnivel $ns$, y termina cuando el subnivel $np$ queda lleno (gas noble).',
          simbolico: '$\\ce{Cl}$: $[\\mathrm{Ne}]\\,3s^{2}\\,3p^{5}$. El mayor $n$ es $3$: período $3$. $\\ce{Fe}$: $[\\mathrm{Ar}]\\,4s^{2}\\,3d^{6}$. El mayor $n$ es $4$ (el $3d$ no cuenta): período $4$.',
          fig: { kind: 'tablaPeriodica', bloques: false, resaltar: ['Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne'] }
        },
        {
          t: '3. Grupos: las columnas',
          macro: 'Las <b>columnas</b> se llaman grupos y se numeran de $1$ a $18$ (numeración IUPAC). Existe otra forma de rotularlos, con romanos y las letras A y B: los grupos 1, 2 y 13 a 18 son los grupos A (IA a VIIIA) y los grupos 3 a 12 son los B. Los elementos de un mismo grupo reaccionan de manera parecida: son una «familia».',
          submicro: 'Los elementos de un grupo tienen la <b>misma configuración de valencia</b>: igual número de electrones en el nivel más externo, pero en un nivel $n$ distinto. Como la química de un átomo la determinan esos electrones externos, el grupo explica las semejanzas. Ejemplo: $\\ce{Li}$, $\\ce{Na}$ y $\\ce{K}$ terminan en $ns^{1}$.',
          simbolico: 'Grupo 17 = grupo VIIA: $ns^{2}np^{5}$ (siete electrones de valencia). Regla de los grupos A: el número romano es el número de electrones de valencia. El grupo 17 se escribe VIIA, no «grupo 7».'
        },
        {
          t: '4. Bloques s, p, d y f',
          macro: 'Si pintas la tabla por zonas aparecen cuatro bloques: <b>s</b> (grupos 1 y 2, metales muy reactivos), <b>p</b> (grupos 13 a 18, con metales, metaloides, no metales y gases nobles), <b>d</b> (grupos 3 a 12, los metales de transición, como el hierro, el cobre y el cinc) y <b>f</b> (las dos filas de abajo, lantánidos y actínidos; este curso no las usa).',
          submicro: 'El bloque lo da el <b>último subnivel que se llena</b> siguiendo el diagrama de las diagonales. El subnivel $s$ admite $2$ electrones (2 columnas), el $p$ admite $6$ (6 columnas), el $d$ admite $10$ (10 columnas) y el $f$ admite $14$. Esa es la razón de los anchos de la tabla. El helio es la excepción de colocación: es $1s^{2}$ (bloque $s$), pero se escribe en el grupo 18 porque su nivel está lleno y se comporta como gas noble.',
          simbolico: '$\\ce{Na}$: $[\\mathrm{Ne}]\\,3s^{1}$, bloque $s$. $\\ce{S}$: $[\\mathrm{Ne}]\\,3s^{2}\\,3p^{4}$, bloque $p$. $\\ce{Fe}$: $[\\mathrm{Ar}]\\,4s^{2}\\,3d^{6}$, bloque $d$.',
          fig: { kind: 'tablaPeriodica', bloques: true, grupos: true }
        },
        {
          t: '5. Ubicar un elemento a partir de su configuración',
          macro: 'Dada la información de cómo están ordenados los electrones de un átomo, puedes decir en qué casilla está sin mirar la tabla. Es una destreza útil en el examen, donde la tabla puede no estar disponible.',
          submicro: [
            '<b>Período</b> = el mayor $n$ de la configuración (el del subnivel $s$ más externo).',
            '<b>Bloque</b> = letra del último subnivel que se llena.',
            '<b>Bloque s</b>: grupo = número de electrones del subnivel $ns$ ($1$ o $2$).',
            '<b>Bloque p</b>: grupo = $12 +$ (electrones en $np$). Equivale a $10 +$ (electrones de valencia), porque $ns^{2}$ siempre está lleno. El grupo A es el número de electrones de valencia.',
            '<b>Bloque d</b>: grupo = (electrones en $ns$) + (electrones en $(n-1)d$). Los grupos 8, 9 y 10 forman el VIIIB.'
          ],
          simbolico: [
            '$\\ce{Cl}$: $[\\mathrm{Ne}]\\,3s^{2}\\,3p^{5}$ → período $3$, bloque $p$, grupo $12 + 5 = 17$ (VIIA).',
            '$\\ce{Fe}$: $[\\mathrm{Ar}]\\,4s^{2}\\,3d^{6}$ → período $4$, bloque $d$, grupo $2 + 6 = 8$ (VIIIB).',
            '$\\ce{Cr}$: $[\\mathrm{Ar}]\\,4s^{1}\\,3d^{5}$ (excepción) → grupo $1 + 5 = 6$ (VIB); $\\ce{Cu}$: $[\\mathrm{Ar}]\\,4s^{1}\\,3d^{10}$ → grupo $1 + 10 = 11$ (IB).',
            '$\\ce{Ga}$: $[\\mathrm{Ar}]\\,4s^{2}\\,3d^{10}\\,4p^{1}$ → período $4$, grupo $12 + 1 = 13$ (los $3d^{10}$ completos no cuentan como valencia).'
          ]
        },
        {
          t: '6. El camino de vuelta: de la ubicación a la configuración',
          macro: 'Si conoces el período y el grupo de un elemento, puedes escribir su configuración de valencia y saber cuántos electrones externos tiene. Contar casillas desde el gas noble anterior también te da su número atómico.',
          submicro: 'Parte del gas noble del período anterior (su configuración abreviada es el «núcleo») y avanza casilla por casilla llenando $ns$, luego $(n-1)d$ si es el bloque d, y luego $np$. Cada casilla es un electrón más.',
          simbolico: [
            'Período 3, grupo 16: núcleo $[\\mathrm{Ne}]$, $3s^{2}$ y $12 + 4 = 16$ → $3p^{4}$: $[\\mathrm{Ne}]\\,3s^{2}\\,3p^{4}$, que es el $\\ce{S}$ ($Z = 10 + 6 = 16$).',
            'Período 4, grupo 8: núcleo $[\\mathrm{Ar}]$, $4s^{2}$ y $3d^{6}$ ($2 + 6 = 8$): $\\ce{Fe}$, $Z = 18 + 8 = 26$.',
            'Regla de conteo del número atómico: en los períodos 4 y 5, $Z = Z_{\\text{gas noble anterior}} + \\text{grupo}$. En los períodos 2 y 3, $Z = Z_{\\text{gas noble anterior}} + \\text{grupo}$ si el grupo es 1 o 2, y $Z_{\\text{gas noble anterior}} + \\text{grupo} - 10$ si el grupo es 13 a 18.'
          ]
        },
        {
          t: '7. Metales, no metales y metaloides',
          macro: 'Una <b>línea en zigzag</b> (de la izquierda del boro a la izquierda del astato) separa a los dos grandes grupos. Los <b>metales</b> (la gran mayoría) son brillantes, conducen el calor y la electricidad, se dejan golpear en láminas (maleables) y estirar en hilos (dúctiles). Los <b>no metales</b> (arriba a la derecha, más el hidrógeno) son opacos y quebradizos si son sólidos y no conducen la electricidad. Los <b>metaloides</b> ($\\ce{B}$, $\\ce{Si}$, $\\ce{Ge}$, $\\ce{As}$ en el catálogo de este curso) están sobre la línea: son semiconductores, con propiedades intermedias.',
          submicro: 'Los átomos de los metales tienen pocos electrones de valencia y baja energía de ionización: <b>pierden electrones con facilidad</b> y forman cationes. Los átomos de los no metales tienen muchos electrones de valencia y alta electronegatividad: <b>ganan electrones</b> y forman aniones, o los comparten. Los electrones sueltos de la red metálica explican el brillo y la conducción.',
          simbolico: '$\\ce{Na -> Na+ + e-}$ (un metal pierde un electrón); $\\ce{Cl + e- -> Cl-}$ (un no metal gana un electrón). El carácter metálico aumenta hacia abajo y hacia la izquierda (tema 2.2).'
        },
        {
          t: '8. Familias importantes y el ion que forman',
          macro: [
            '<b>Metales alcalinos</b> (grupo 1, sin el H): $\\ce{Li}$, $\\ce{Na}$, $\\ce{K}$, $\\ce{Rb}$, $\\ce{Cs}$. Metales blandos que reaccionan con el agua con violencia.',
            '<b>Metales alcalinotérreos</b> (grupo 2): $\\ce{Be}$, $\\ce{Mg}$, $\\ce{Ca}$, $\\ce{Sr}$, $\\ce{Ba}$. Metales algo más duros y menos reactivos que los alcalinos.',
            '<b>Halógenos</b> (grupo 17): $\\ce{F}$, $\\ce{Cl}$, $\\ce{Br}$, $\\ce{I}$. No metales muy reactivos que forman sales con los metales.',
            '<b>Gases nobles</b> (grupo 18): $\\ce{He}$, $\\ce{Ne}$, $\\ce{Ar}$, $\\ce{Kr}$, $\\ce{Xe}$. Gases monoatómicos que casi no reaccionan.'
          ],
          submicro: 'Alcalinos: $ns^{1}$ (pierden 1 electrón). Alcalinotérreos: $ns^{2}$ (pierden 2). Halógenos: $ns^{2}np^{5}$ (ganan 1). Gases nobles: $ns^{2}np^{6}$, capa de valencia llena (en el helio, $1s^{2}$). <b>Los átomos tienden a la configuración de gas noble</b>; los iones que resultan son isoelectrónicos con un gas noble. Esto no significa que «quieran» completar el octeto: es una regla útil para predecir.',
          simbolico: 'Grupo 1 → carga $1+$ ($\\ce{Na+}$); grupo 2 → $2+$ ($\\ce{Mg^2+}$); grupo 13 → $3+$ ($\\ce{Al^3+}$); grupo 15 → $3-$ ($\\ce{N^3-}$); grupo 16 → $2-$ ($\\ce{O^2-}$); grupo 17 → $1-$ ($\\ce{Cl-}$). Los metales de transición forman varios iones ($\\ce{Fe^2+}$ y $\\ce{Fe^3+}$), así que su carga no se deduce del grupo.',
          fig: { kind: 'tablaPeriodica', bloques: false, resaltar: ['Li', 'Na', 'K', 'Rb', 'Cs', 'Be', 'Mg', 'Ca', 'Sr', 'Ba', 'F', 'Cl', 'Br', 'I', 'He', 'Ne', 'Ar', 'Kr', 'Xe'] }
        }
      ],
      regla: '<b>Regla de ubicación.</b> Período = mayor $n$. Bloque = letra del último subnivel que se llena. Grupo: bloque $s$, los electrones de $ns$; bloque $p$, $12 +$ (electrones de $np$); bloque $d$, electrones de $ns$ + electrones de $(n-1)d$.',
      si: 'Para ubicar un átomo NEUTRO a partir de su configuración (o escribirla a partir de su ubicación), para saber cuántos electrones de valencia tiene un elemento representativo y para predecir si formará un catión o un anión.',
      no: 'La regla del grupo para el bloque $d$ no sirve para iones (se quitan primero los $4s$, tema 1.4) y el número de electrones de valencia de un metal de transición no es único. No uses los grupos B para predecir una carga única.',
      porque: 'La configuración electrónica depende solo del número de electrones, y el diagrama de las diagonales hace que cada cierto número de elementos se llene el mismo tipo de subnivel. Los subniveles $s$, $p$, $d$ y $f$ caben $2$, $6$, $10$ y $14$ electrones: por eso las filas miden $2$, $8$, $8$, $18$, $18$, $32$. Elementos con la misma configuración de valencia terminan en la misma columna y por eso se parecen: la química la deciden los electrones externos.',
      convenciones: [
        'Se usa la numeración IUPAC de $1$ a $18$ y, entre paréntesis, la notación A/B (IA a VIIIA y IB a VIIIB). Fe, Co y Ni forman el VIIIB (grupos 8, 9 y 10); los gases nobles son el VIIIA.',
        'El hidrógeno se ubica en el grupo $1$, pero es un no metal y no pertenece a la familia de los alcalinos. El helio se ubica en el grupo $18$ pero es del bloque $s$.',
        'Metaloides en este curso: $\\ce{B}$, $\\ce{Si}$, $\\ce{Ge}$, $\\ce{As}$. Los lantánidos y los actínidos (bloque f) no se preguntan.',
        'Para configuraciones se usa el orden de llenado por las diagonales y la notación abreviada con el gas noble entre corchetes. $\\ce{Cr}$ y $\\ce{Cu}$ tienen su configuración excepcional (tema 1.4).'
      ]
    }),
    ej: [[6, 9], [12, 4], [10, 6]],
    errores: [
      'Confundir <b>grupo</b> con <b>período</b>: el período es la FILA (mayor nivel de energía $n$) y el grupo es la COLUMNA (electrones de valencia parecidos). El $\\ce{Cl}$ está en el período $3$ y en el grupo $17$, no al revés.',
      'Tomar el número del subnivel $d$ como el período: en $[\\mathrm{Ar}]\\,4s^{2}\\,3d^{6}$ el período es $4$ (el mayor $n$), no $3$.',
      'Hallar el grupo de un metal de transición contando solo los electrones $d$: hay que sumar también los del $ns$ ($2 + 6 = 8$ para el $\\ce{Fe}$).',
      'Mezclar las dos numeraciones: el grupo VIIA es el grupo $17$, no el grupo $7$ (el grupo 7 es el VIIB). Siempre indica cuál numeración usas.',
      'Contar los $3d^{10}$ completos del $\\ce{Ga}$ o del $\\ce{Br}$ como electrones de valencia: los de valencia son los del nivel $n$ más alto ($4s$ y $4p$).',
      'Creer que el hidrógeno es un metal alcalino por estar en el grupo $1$: es un no metal.',
      'Decir que el helio es del bloque $p$: su configuración es $1s^{2}$, bloque $s$ (aunque se escriba en el grupo $18$).',
      'Confundir quién forma cationes y quién aniones: los metales (pocos electrones de valencia) pierden electrones; los no metales (muchos) los ganan.'
    ],
    preguntas: []
  };

  // ---------- Plantillas de 2.1 ----------
  const tabMarcas = (marcas) => ({ kind: 'tablaPeriodica', bloques: true, marcas });
  const wrapGrp = (a, b) => a >= 1 && a <= 18 && b >= 1 && b <= 7;

  C.qu21.preguntas = [
    // 0 · d1 · casilla marcada → grupo y período
    { d: 1, kind: 'grafica', tipo: 'Ubicar una casilla: grupo y período', micro: 'mc-tabla',
      gen: R => {
        const el = pick(R, SIMB()), u = posi(el), g = u.grupo, p = u.periodo;
        const wr = [];
        const add = (a, b, mis) => { if (wrapGrp(a, b) && !(a === g && b === p)) wr.push({ t: gpTxt(a, b), mis: mis || null }); };
        if (g <= 7) add(p, g, 'e-grupo-periodo');
        if (g >= 13) add(g - 10, p, 'u2-romano-vs-18');
        add(g, p < 7 ? p + 1 : p - 1);
        add(g < 18 ? g + 1 : g - 1, p);
        add(g > 1 ? g - 1 : g + 1, p > 1 ? p - 1 : p + 1);
        add(g + 2 <= 18 ? g + 2 : g - 2, p);
        return K.rep(R, {
          q: 'En la tabla periódica de la figura, la casilla marcada con «?» corresponde a un elemento. ¿En qué grupo (numeración de 1 a 18) y en qué período está?',
          ok: gpTxt(g, p), wr, fig: tabMarcas({ [el]: '?' }),
          sol: sol({ idea: 'El grupo es la columna (el número de arriba) y el período es la fila (el número de la izquierda).',
            pasos: [[txt('Columna (número de arriba): grupo ') + ' ' + g], [txt('Fila (número de la izquierda): período ') + ' ' + p]],
            res: txt('grupo ') + g + ',\\ ' + txt('período ') + p,
            verif: 'La casilla es la del ' + nomce(el) + ': grupo ' + g + ' (' + u.grupoAB + '), período ' + p + '.' }),
          key: 'u2-ubica|' + el, especies: [el], verif: { f: 'ubicar', args: [el], res: { grupo: g, periodo: p } }
        });
      } },

    // 1 · d1 · familia (concepto con why)
    { d: 1, kind: 'concepto', tipo: 'Familia de un elemento (dos niveles)', micro: 'mc-tabla',
      gen: R => {
        const els = SIMB().filter(s => ELS()[s].familia && (ELS()[s].familia !== 'gas-noble' || true));
        const el = pick(R, els), f = ELS()[el].familia, u = posi(el), F = FAM[f];
        const variante = R.int(0, 1);
        const nombres = ['metales alcalinos', 'metales alcalinotérreos', 'halógenos', 'gases nobles', 'metales de transición'];
        const q = variante === 0
          ? '¿A qué familia de la tabla periódica pertenece el ' + nomce(el) + '?'
          : 'Un átomo neutro tiene la configuración electrónica ' + D(cfgAb(el)) + '. ¿A qué familia de la tabla periódica pertenece?';
        const razon = k => 'Porque está en el grupo ' + FAM[k].g + ' y tiene ' + FAM[k].v + '.';
        const otras = Object.keys(FAM).filter(k => k !== f);
        return K.tt(R, {
          q, ok: F.n, wr: nombres.filter(n => n !== F.n).map(n => ({ t: n, mis: n === 'metales de transición' ? 'e-grupo-periodo' : null })),
          why: { ok: razon(f), wr: otras.map(k => ({ t: razon(k), mis: null })).concat([{ t: 'Porque está en el período ' + u.periodo + ', y todos los elementos de un período forman una familia.', mis: 'e-grupo-periodo' }]) },
          sol: sol({ idea: 'La familia la da el grupo, que se lee en la configuración de valencia.',
            pasos: [[txt('Configuración: ') + cfgAb(el)], [txt('Período ') + u.periodo + ',\\ ' + txt('grupo ') + u.grupo], [txt('Grupo ') + u.grupo + '\\ \\Rightarrow\\ ' + txt(F.n)]],
            res: txt(F.n), verif: 'Coincide con la ubicación del ' + nomce(el) + ' en la tabla.' }),
          key: 'u2-familia|' + el + '|' + variante, especies: [el]
        });
      } },

    // 2 · d1 · electrones de valencia desde el grupo (numérico)
    { d: 1, kind: 'problema', tipo: 'Electrones de valencia desde el grupo', micro: 'mc-valencia',
      gen: R => {
        const el = pick(R, SIMB().filter(s => valA(s) != null));
        const u = posi(el), v = valA(el);
        const dis = [];
        if (u.grupo !== v) dis.push({ v: u.grupo, mis: 'e-valencia' });
        if (u.periodo !== v) dis.push({ v: u.periodo, mis: 'e-grupo-periodo' });
        [v + 1, v - 1, v + 2, 8].forEach(x => { if (x >= 1 && x !== v) dis.push({ v: x }); });
        return K.num(R, {
          q: 'El elemento ' + nomce(el) + ' está en el grupo ' + u.grupo + ' (' + u.grupoAB + ') de la tabla periódica. ¿Cuántos electrones de valencia tiene su átomo neutro?',
          ans: v, u: '', d: 0, dis,
          sol: sol({ idea: 'En los grupos A, el número romano es el número de electrones de valencia; con la numeración de 1 a 18, los grupos 13 a 18 tienen (grupo − 10).',
            pasos: [[txt('Grupo ') + u.grupo + '\\ \\ (' + u.grupoAB + ')'], u.grupo <= 2 ? ['v = ' + u.grupo] : ['v = ' + u.grupo + ' - 10 = ' + v]],
            res: 'v = ' + v, verif: 'La configuración de valencia del ' + nomce(el) + ' es ' + D(E.configTex(el, { abreviada: true })) + ', con ' + v + ' electrones en el nivel más externo.' }),
          key: 'u2-valgrupo|' + el, especies: [el], verif: { f: 'valencia', args: [el], res: v }
        });
      } },

    // 3 · d1 · metal / no metal / metaloide (concepto con why)
    { d: 1, kind: 'concepto', tipo: 'Metal, no metal o metaloide (dos niveles)', micro: 'mc-tabla',
      gen: R => {
        const el = pick(R, SIMB().filter(s => ['metal', 'no metal', 'metaloide'].indexOf(ELS()[s].clase) >= 0 && ELS()[s].familia !== 'gas-noble' && s !== 'H'));
        const cl = ELS()[el].clase;
        const wr = Object.keys(CLASE).filter(k => k !== cl).map(k => ({ t: CLASE[k], mis: null }));
        Object.keys(CLASE_MIX).forEach(k => { if (k !== cl) wr.push({ t: CLASE_MIX[k], mis: 'u2-signo-ion' }); else wr.push({ t: CLASE_MIX[k], mis: 'u2-signo-ion' }); });
        const wrWhy = Object.keys(CLASE_WHY).filter(k => k !== cl).map(k => ({ t: CLASE_WHY[k], mis: null }))
          .concat([{ t: 'Porque su masa atómica es alta.', mis: null }, { t: 'Porque está en el bloque f.', mis: null }]);
        return K.tt(R, {
          q: '¿Cuál de las siguientes afirmaciones describe correctamente al elemento ' + nomce(el) + '?',
          ok: CLASE[cl], wr, why: { ok: CLASE_WHY[cl], wr: wrWhy },
          sol: sol({ idea: 'Los metales están a la izquierda y abajo de la línea en zigzag, los no metales a la derecha y arriba, y los metaloides sobre la línea.',
            pasos: [[txt('Elemento: ') + '\\ce{' + el + '}\\ \\ ' + txt('(' + cl + ')')]],
            res: txt(cl), verif: 'Los metales forman cationes; los no metales, aniones; los metaloides son semiconductores.' }),
          key: 'u2-clase|' + el, especies: [el]
        });
      } },

    // 4 · d2 · bloque y último subnivel (casilla marcada)
    { d: 2, kind: 'grafica', tipo: 'Bloque y último subnivel de una casilla', micro: 'mc-config',
      gen: R => {
        const el = pick(R, SIMB().filter(s => ELS()[s].bloque !== 'f' && ELS()[s].z <= 56));
        const u = posi(el), b = u.bloque, p = u.periodo;
        const subDe = bb => (bb === 'd' ? p - 1 : bb === 'f' ? p - 2 : p) + bb;
        const txtOp = bb => 'bloque $' + bb + '$, subnivel $' + subDe(bb) + '$';
        const ok = txtOp(b), wr = [];
        const minN = { s: 1, p: 2, d: 3, f: 4 };
        ['s', 'p', 'd', 'f'].forEach(bb => [p - 1, p, p + 1].forEach(n => {
          if (n < minN[bb] || n > 7 || (bb === b && n === +subDe(b).charAt(0))) return;
          const mis = (bb === 's' && b === 'd' && n === p) ? 'e-config-3d-antes-4s' : (bb === 'd' && b === 'd') ? 'u2-n-subnivel-d' : null;
          wr.push({ t: 'bloque $' + bb + '$, subnivel $' + n + bb + '$', mis });
        }));
        return K.rep(R, {
          q: 'La casilla marcada con «?» corresponde a un elemento. ¿A qué bloque pertenece y cuál es el último subnivel que se llena en su átomo neutro?',
          ok, wr, fig: tabMarcas({ [el]: '?' }),
          sol: sol({ idea: 'El bloque se ve por la zona de la tabla; el período da el nivel del subnivel $s$ y $p$, y el subnivel $d$ va un nivel atrás.',
            pasos: [[txt('Período ') + p + ',\\ ' + txt('grupo ') + u.grupo], [txt('Zona de la tabla: bloque ') + b], [txt('Último subnivel: ') + subDe(b)]],
            res: txt('bloque ') + b + ',\\ ' + txt('subnivel ') + subDe(b),
            verif: 'Es el ' + nomce(el) + ', de configuración ' + D(cfgAb(el)) + '.' }),
          key: 'u2-bloque|' + el, especies: [el]
        });
      } },

    // 5 · d2 · qué tienen en común (concepto con why)
    { d: 2, kind: 'concepto', tipo: 'Qué tienen en común dos elementos (dos niveles)', micro: 'mc-tabla',
      gen: R => {
        const grupos = {};
        SIMB().filter(s => esSP(s) && s !== 'H' && ELS()[s].z <= 56).forEach(s => { (grupos[ELS()[s].grupo] = grupos[ELS()[s].grupo] || []).push(s); });
        const porGrupo = Object.keys(grupos).filter(g => grupos[g].length >= 2);
        let a, b, mismoGrupo = R.int(0, 1) === 0;
        if (mismoGrupo) { const g = pick(R, porGrupo); [a, b] = K.pickN(R, grupos[g], 2); }
        else {
          const per = {}; SIMB().filter(s => esSP(s) && s !== 'H' && ELS()[s].z <= 56).forEach(s => { (per[ELS()[s].periodo] = per[ELS()[s].periodo] || []).push(s); });
          const p = pick(R, Object.keys(per).filter(k => per[k].length >= 2)); [a, b] = K.pickN(R, per[p], 2);
        }
        [a, b] = [a, b].sort((x, y) => ELS()[x].z - ELS()[y].z);
        const G = ELS()[a].grupo, P = ELS()[a].periodo;
        const okG = 'Tienen el mismo número de electrones de valencia: están en el mismo grupo.';
        const okP = 'Tienen el mismo número de niveles de energía ocupados: están en el mismo período.';
        const wrCom = [{ t: 'Tienen el mismo número atómico.', mis: null }, { t: 'Tienen la misma masa atómica.', mis: null }, { t: 'Tienen el mismo número de neutrones.', mis: null }];
        const q = '¿Qué característica comparten los átomos de ' + nomce(a) + ' y ' + nomce(b) + '?';
        if (mismoGrupo) return K.tt(R, { q, ok: okG, wr: [{ t: okP, mis: 'e-grupo-periodo' }].concat(wrCom),
          why: { ok: 'Porque la química de un átomo la deciden sus electrones externos, y los de un mismo grupo tienen la misma configuración de valencia.', wr: [{ t: 'Porque tienen casi la misma masa atómica.', mis: null }, { t: 'Porque tienen el mismo número de protones.', mis: null }, { t: 'Porque tienen el mismo número de capas con electrones.', mis: 'e-grupo-periodo' }] },
          sol: sol({ idea: 'Ubica los dos elementos: misma columna significa mismo grupo.', pasos: [['\\ce{' + a + '}:\\ ' + txt('grupo ') + ELS()[a].grupo], ['\\ce{' + b + '}:\\ ' + txt('grupo ') + ELS()[b].grupo]], res: txt('mismo grupo (' + G + ')'), verif: 'Los dos tienen ' + valA(a) + ' electrones de valencia.' }),
          key: 'u2-comun|g|' + a + '|' + b, especies: [a, b] });
        return K.tt(R, { q, ok: okP, wr: [{ t: okG, mis: 'e-grupo-periodo' }].concat(wrCom),
          why: { ok: 'Porque el período es el mayor valor de $n$ ocupado y es el mismo para toda la fila.', wr: [{ t: 'Porque la química de un átomo solo depende de sus protones.', mis: null }, { t: 'Porque en la misma fila los átomos tienen la misma configuración de valencia.', mis: 'e-grupo-periodo' }, { t: 'Porque en la misma fila los átomos tienen la misma masa.', mis: null }] },
          sol: sol({ idea: 'Ubica los dos elementos: misma fila significa mismo período.', pasos: [['\\ce{' + a + '}:\\ ' + txt('período ') + ELS()[a].periodo], ['\\ce{' + b + '}:\\ ' + txt('período ') + ELS()[b].periodo]], res: txt('mismo período (' + P + ')'), verif: 'Los dos tienen electrones hasta el nivel $n = ' + P + '$.' }),
          key: 'u2-comun|p|' + a + '|' + b, especies: [a, b] });
      } },

    // 6 · d2 · configuración → período y grupo
    { d: 2, kind: 'problema', tipo: 'De la configuración al período y al grupo', micro: 'mc-config',
      gen: R => {
        const el = pick(R, POOL_CFG().filter(s => s !== 'He')), u = posi(el), g = u.grupo, p = u.periodo, b = u.bloque;
        const cfg = D(cfgAb(el));
        const wr = [];
        const add = (pp, gg, mis) => { if (wrapGrp(gg, pp) && !(pp === p && gg === g)) wr.push({ t: pgTxt(pp, gg), mis: mis || null }); };
        const m = E.config(el).filter(o => o.l === (b === 'd' ? 2 : b === 'p' ? 1 : 0) && o.n === (b === 'd' ? p - 1 : p)).reduce((s, o) => s + o.e, 0);
        if (b === 'd') { add(p - 1, g, 'u2-periodo-por-d'); add(p, m, 'u2-grupo-solo-d'); add(p - 1, m, 'u2-periodo-por-d'); }
        if (b === 'p') { add(p, m, 'u2-romano-vs-18'); add(p, g - 10, 'u2-romano-vs-18'); }
        if (g <= 7) add(g, p, 'e-grupo-periodo');
        add(p + 1 <= 7 ? p + 1 : p - 1, g); add(p, g < 18 ? g + 1 : g - 1); add(p, g > 1 ? g - 1 : g + 2); add(p + 1 <= 7 ? p + 1 : p - 1, g < 18 ? g + 1 : g - 1); add(p > 1 ? p - 1 : p + 1, g - 1 >= 1 ? g - 1 : g + 1);
        const expl = b === 's' ? 'Bloque $s$: el grupo es el número de electrones de $ns$.' : b === 'p' ? 'Bloque $p$: grupo $= 12 +$ electrones de $np$.' : 'Bloque $d$: grupo $=$ electrones de $ns$ $+$ electrones de $(n-1)d$.';
        const lineas = [[txt('Mayor ') + 'n = ' + p + '\\ \\Rightarrow\\ ' + txt('período ') + p]];
        lineas.push([txt('Último subnivel: ') + ultimoSub(el) + '\\ \\Rightarrow\\ ' + txt('bloque ') + b]);
        lineas.push([b === 'p' ? txt('Grupo ') + ' = 12 + ' + m + ' = ' + g : b === 'd' ? txt('Grupo ') + ' = ' + (g - m) + ' + ' + m + ' = ' + g : txt('Grupo ') + ' = ' + g]);
        return K.tt(R, {
          kind: 'problema',
          q: 'Un átomo neutro tiene la configuración electrónica ' + cfg + '. ¿En qué período y en qué grupo (1 a 18) de la tabla periódica está?',
          ok: pgTxt(p, g), wr, sol: sol({ idea: 'El período es el mayor $n$. ' + expl, pasos: lineas, res: txt('período ') + p + ',\\ ' + txt('grupo ') + g, verif: 'Es el ' + nomce(el) + ', del grupo ' + u.grupoAB + '.' }),
          key: 'u2-cfgubica|' + el, especies: [el], verif: { f: 'ubicar', args: [el], res: { grupo: g, periodo: p } }
        });
      } },

    // 7 · d2 · electrones de valencia desde la configuración (numérico)
    { d: 2, kind: 'problema', tipo: 'Electrones de valencia desde la configuración', micro: 'mc-valencia',
      gen: R => {
        const el = pick(R, POOL_CFG().filter(s => valA(s) != null && s !== 'H' && s !== 'He'));
        const v = valA(el), u = posi(el), cfg = D(cfgAb(el));
        const cf = E.config(el), nmax = u.periodo;
        const np = cf.filter(o => o.n === nmax && o.l === 1).reduce((s, o) => s + o.e, 0);
        const d10 = cf.filter(o => o.l === 2 && o.n === nmax - 1).reduce((s, o) => s + o.e, 0);
        const dis = [];
        if (np && np !== v) dis.push({ v: np, mis: 'e-valencia' });
        if (d10) dis.push({ v: v + d10, mis: 'e-valencia' });
        if (u.grupo !== v) dis.push({ v: u.grupo, mis: 'e-valencia' });
        [v + 1, v - 1, 8, v + 2].forEach(x => { if (x >= 1 && x !== v) dis.push({ v: x }); });
        return K.num(R, {
          q: 'Un átomo neutro tiene la configuración electrónica ' + cfg + '. ¿Cuántos electrones de valencia tiene?', ans: v, u: '', d: 0, dis,
          sol: sol({ idea: 'Los electrones de valencia son los del nivel de mayor $n$ ($ns$ y $np$); los subniveles $d$ completos de niveles internos no cuentan.',
            pasos: [[txt('Mayor ') + 'n = ' + nmax], ['v = ' + cf.filter(o => o.n === nmax).map(o => o.e).join(' + ') + ' = ' + v]],
            res: 'v = ' + v, verif: 'Es el ' + nomce(el) + ', del grupo ' + u.grupoAB + ': el número romano coincide con ' + v + '.' }),
          key: 'u2-valcfg|' + el, especies: [el], verif: { f: 'valencia', args: [el], res: v }
        });
      } },

    // 8 · d2 · carga del ion estable (concepto con why)
    { d: 2, kind: 'concepto', tipo: 'Carga del ion más probable (dos niveles)', micro: 'mc-tabla',
      gen: R => {
        const carga = { 1: 1, 2: 2, 13: 3, 15: -3, 16: -2, 17: -1 };
        const el = pick(R, SIMB().filter(s => carga[ELS()[s].grupo] != null && s !== 'H' && s !== 'B' && esSP(s)));
        const u = posi(el), c = carga[u.grupo], variante = R.int(0, 1);
        const ct = x => '$' + Math.abs(x) + (x > 0 ? '+' : '-') + '$';
        const todas = [1, 2, 3, -1, -2, -3];
        const wr = todas.filter(x => x !== c).map(x => ({ t: ct(x), mis: (x === -c) ? 'u2-signo-ion' : (Math.sign(x) === Math.sign(c) ? 'e-valencia' : null) }));
        const razon = x => (x > 0 ? 'Pierde ' + x + (x === 1 ? ' electrón' : ' electrones') + ' de valencia y queda con la configuración de un gas noble.' : 'Gana ' + (-x) + (x === -1 ? ' electrón' : ' electrones') + ' y completa ocho en su capa de valencia, como un gas noble.');
        const q = variante === 0 ? 'El elemento ' + nomce(el) + ' forma un ion monoatómico estable. ¿Cuál es la carga de ese ion?'
          : 'Un elemento está en el período ' + u.periodo + ' y en el grupo ' + u.grupo + ' (' + u.grupoAB + '). ¿Qué carga tiene el ion monoatómico estable que forma?';
        return K.tt(R, { q, ok: ct(c), wr,
          why: { ok: razon(c), wr: todas.filter(x => x !== c).map(x => ({ t: razon(x), mis: x === -c ? 'u2-signo-ion' : null })) },
          sol: sol({ idea: 'El átomo tiende a la configuración del gas noble más cercano: los de pocos electrones de valencia los pierden y los de muchos los ganan.',
            pasos: [[txt('Grupo ') + u.grupo + '\\ \\Rightarrow\\ ' + valA(el) + '\\ ' + txt('electrones de valencia')], [c > 0 ? txt('Pierde ') + c + '\\ \\Rightarrow\\ \\ce{' + el + '}^{' + c + '+}' : txt('Gana ') + (-c) + '\\ \\Rightarrow\\ \\ce{' + el + '}^{' + (-c) + '-}']],
            res: txt('carga ') + Math.abs(c) + (c > 0 ? '+' : '-'), verif: 'El ion queda con ' + (E.electrones(el) - c) + ' electrones, igual que un gas noble.' }),
          key: 'u2-ion|' + el + '|' + variante, especies: [el]
        });
      } },

    // 9 · d2 · dos casillas de la misma familia
    { d: 2, kind: 'grafica', tipo: 'Casillas de la misma familia', micro: 'mc-tabla',
      gen: R => {
        const porG = {};
        SIMB().filter(s => esSP(s) && s !== 'H').forEach(s => { (porG[ELS()[s].grupo] = porG[ELS()[s].grupo] || []).push(s); });
        const gs = Object.keys(porG).filter(g => porG[g].length >= 2);
        const g0 = pick(R, gs);
        const par = K.pickN(R, porG[g0], 2);
        const otros = K.pickN(R, gs.filter(g => g !== g0), 3).map(g => pick(R, porG[g]));
        const todos = K.shuf(R, par.concat(otros));
        const marcas = {}; todos.forEach((s, i) => { marcas[s] = letras[i]; });
        const L1 = marcas[par[0]], L2 = marcas[par[1]];
        const parTxt = (a, b) => a < b ? 'Las casillas ' + a + ' y ' + b : 'Las casillas ' + b + ' y ' + a;
        const ok = parTxt(L1, L2);
        const wr = [];
        for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) { const t = parTxt(letras[i], letras[j]); if (t !== ok) wr.push({ t, mis: null }); }
        const lg = s => ELS()[s].grupo;
        return K.rep(R, {
          q: 'En la tabla de la figura hay cinco casillas marcadas con las letras A a E. Dos de ellas son elementos de la misma familia (el mismo grupo). ¿Cuáles?',
          ok, wr, fig: tabMarcas(marcas),
          sol: sol({ idea: 'Los elementos de una familia están en la misma columna: lee el grupo de cada casilla.',
            pasos: todos.map(s => [txt('Casilla ' + marcas[s] + ': grupo ') + lg(s)]), res: txt(ok), verif: 'Son ' + nomce(par[0]) + ' y ' + nomce(par[1]) + ', del grupo ' + lg(par[0]) + '.' }),
          key: 'u2-pares|' + todos.slice().sort().join(','), especies: todos
        });
      } },

    // 10 · d3 · número atómico desde período y grupo (pasos, numérico)
    { d: 3, kind: 'pasos', tipo: 'Número atómico desde el período y el grupo', micro: 'mc-tabla',
      gen: R => {
        const el = pick(R, SIMB().filter(s => ELS()[s].periodo >= 2 && ELS()[s].periodo <= 5 && ELS()[s].z > 2));
        const u = posi(el), g = u.grupo, p = u.periodo, [gn, zg] = gnPrev[p];
        const z = ELS()[el].z;
        const paso = (p <= 3 && g >= 13) ? g - 10 : g;
        const dis = [{ v: zg + g, mis: null }, { v: zg + g - 10, mis: null }, { v: g, mis: 'e-grupo-periodo' }, { v: z + 1 }, { v: z - 1 }, { v: z + 2 }, { v: z - 8 }, { v: z + 8 }, { v: z - 10 }, { v: z + 10 }].filter(x => x.v !== z && x.v > 0);
        return K.num(R, {
          kind: 'pasos',
          q: 'Un elemento está en el período ' + p + ' y en el grupo ' + g + ' de la tabla periódica. El gas noble del período anterior es el ' + nombre(gn) + ' (' + ce(gn) + '), con $Z = ' + zg + '$. Cuenta las casillas desde ese gas noble y halla el número atómico del elemento.',
          ans: z, u: '', d: 0, dis, noExtra: true,
          sol: sol({ idea: 'Cada casilla es un electrón más. En los períodos 4 y 5 hay que contar los $10$ elementos del bloque d; en los períodos 2 y 3 se salta del grupo 2 al 13.',
            datos: ['p = ' + p, txt('grupo ') + ' = ' + g, 'Z_{' + txt('gas noble') + '} = ' + zg],
            pasos: [p >= 4 || g <= 2 ? ['Z = ' + zg + ' + ' + g + ' = ' + z] : ['Z = ' + zg + ' + (' + g + ' - 10) = ' + zg + ' + ' + paso + ' = ' + z]],
            res: 'Z = ' + z, verif: 'El elemento con $Z = ' + z + '$ es el ' + nomce(el) + ': configuración ' + D(cfgAb(el)) + ', período ' + p + ', grupo ' + g + '.' }),
          key: 'u2-zpos|' + el, especies: [gn, el], verif: { f: 'desdeUbicacion', args: [{ periodo: p, grupo: g }], res: el }
        });
      } },

    // 11 · d3 · pasos: cinco números atómicos, ¿cuáles dos son de la misma familia?
    { d: 3, kind: 'pasos', tipo: 'Misma familia a partir de números atómicos', micro: 'mc-config',
      gen: R => {
        const porG = {};
        SIMB().filter(s => esSP(s) && s !== 'H' && ELS()[s].z <= 54 && s !== 'B').forEach(s => { (porG[ELS()[s].grupo] = porG[ELS()[s].grupo] || []).push(s); });
        const gs = Object.keys(porG).filter(g => porG[g].length >= 2);
        const g0 = pick(R, gs);
        const par = K.pickN(R, porG[g0], 2);
        const otros = K.pickN(R, gs.filter(g => g !== g0), 3).map(g => pick(R, porG[g]));
        const todos = K.shuf(R, par.concat(otros));
        const zt = s => ELS()[s].z;
        const parTxt = (a, b) => '$' + Math.min(zt(a), zt(b)) + '$ y $' + Math.max(zt(a), zt(b)) + '$';
        const ok = parTxt(par[0], par[1]);
        const wr = [];
        for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) { const t = parTxt(todos[i], todos[j]); if (t !== ok) wr.push({ t, mis: null }); }
        const zs = todos.map(zt).sort((a, b) => a - b);
        return K.tt(R, {
          kind: 'pasos',
          q: 'Se tienen los átomos neutros de cinco elementos, de números atómicos $' + zs.join(', ') + '$. Dos de ellos pertenecen a la misma familia (el mismo grupo). ¿Cuáles son sus números atómicos?',
          ok, wr,
          sol: sol({ idea: 'Escribe la configuración de cada átomo, cuenta sus electrones de valencia y ubica el grupo.',
            pasos: zs.map(z => { const s = todos.find(x => zt(x) === z); return ['Z = ' + z + ':\\ ' + cfgAb(s) + '\\ \\Rightarrow\\ ' + txt('grupo ') + ELS()[s].grupo]; }),
            res: 'Z = ' + Math.min(zt(par[0]), zt(par[1])) + ',\\ ' + Math.max(zt(par[0]), zt(par[1])), verif: 'Son ' + nomce(par[0]) + ' y ' + nomce(par[1]) + ', del grupo ' + ELS()[par[0]].grupoAB + '.' }),
          key: 'u2-zfam|' + zs.join(','), especies: todos
        });
      } },

    // 12 · d3 · pasos: configuración → afirmación completa
    { d: 3, kind: 'pasos', tipo: 'Del electrón al lugar y al tipo de elemento', micro: 'mc-config',
      gen: R => {
        const el = pick(R, POOL_CFG().filter(s => s !== 'H' && s !== 'He'));
        const E0 = ELS()[el], u = posi(el), g = u.grupo, p = u.periodo, b = u.bloque, cl = E0.clase;
        const nomBloque = { s: 'bloque s', p: 'bloque p', d: 'bloque d' };
        const tipoEl = b === 'd' ? 'metal de transición' : b === 's' ? (E0.familia === 'alcalino' ? 'metal alcalino' : 'metal alcalinotérreo') : (E0.familia === 'halogeno' ? 'halógeno' : E0.familia === 'gas-noble' ? 'gas noble' : cl);
        const desc = (tipo, bl, pp, gg) => tipo + ', ' + bl + ', período ' + pp + ', grupo ' + gg;
        const ok = desc(tipoEl, nomBloque[b], p, g);
        const wr = [];
        const otrosB = ['s', 'p', 'd'].filter(x => x !== b);
        wr.push({ t: desc(tipoEl, nomBloque[otrosB[0]], p, g), mis: b === 'd' ? 'e-config-3d-antes-4s' : null });
        wr.push({ t: desc(tipoEl, nomBloque[b], p + 1 <= 7 ? p + 1 : p - 1, g), mis: null });
        wr.push({ t: desc(tipoEl, nomBloque[b], p, g < 18 ? g + 1 : g - 1), mis: null });
        if (b === 'd') wr.push({ t: desc(tipoEl, nomBloque[b], p - 1, g), mis: 'u2-periodo-por-d' });
        else wr.push({ t: desc(cl === 'no metal' ? 'metal' : 'no metal', nomBloque[b], p, g), mis: 'u2-signo-ion' });
        if (b === 'd') wr.push({ t: desc(tipoEl, nomBloque[b], p, g - 2 >= 3 ? g - 2 : g + 2), mis: 'u2-grupo-solo-d' });
        const cfg = D(cfgAb(el));
        return K.tt(R, {
          kind: 'pasos',
          q: 'Un átomo neutro tiene la configuración electrónica ' + cfg + '. ¿Cuál de las siguientes opciones describe correctamente al elemento?',
          ok: ok.charAt(0).toUpperCase() + ok.slice(1),
          wr: wr.map(x => ({ t: x.t.charAt(0).toUpperCase() + x.t.slice(1), mis: x.mis })),
          sol: sol({ idea: 'De la configuración salen el período (mayor $n$), el bloque (último subnivel), el grupo y, con ellos, el tipo de elemento.',
            pasos: [[txt('Mayor ') + 'n = ' + p + '\\ \\Rightarrow\\ ' + txt('período ') + p], [txt('Último subnivel: ') + ultimoSub(el) + '\\ \\Rightarrow\\ ' + txt('bloque ') + b], [txt('Grupo ') + ' = ' + g + '\\ \\ (' + u.grupoAB + ')'], [txt('Tipo: ' + tipoEl)]],
            res: txt(ok), verif: 'Es el ' + nomce(el) + '.' }),
          key: 'u2-cfgtipo|' + el, especies: [el], verif: { f: 'ubicar', args: [el], res: { grupo: g, periodo: p, bloque: b } }
        });
      } },

    // 13 · d3 · banco de afirmaciones sobre la tabla (concepto con why)
    { d: 3, kind: 'concepto', tipo: 'Afirmaciones sobre la estructura de la tabla (dos niveles)', micro: 'mc-tabla',
      gen: R => {
        const i = R.int(0, BANCO21.ciertas.length - 1), v = BANCO21.ciertas[i];
        const fs = K.pickN(R, BANCO21.falsas.map((f, j) => ({ f, j })), 4);
        return K.tt(R, {
          q: '¿Cuál de las siguientes afirmaciones sobre la estructura de la tabla periódica es correcta?',
          ok: v.t, wr: fs.map(x => ({ t: x.f.t, mis: x.f.mis })),
          why: { ok: v.r, wr: v.rw },
          sol: sol({ idea: 'Revisa cada afirmación contra las reglas de ubicación: período = mayor $n$, grupo = electrones de valencia, bloque = último subnivel.',
            pasos: [], res: txt('La correcta es la que concuerda con las reglas de ubicación'), verif: 'Razón: ' + v.r }),
          key: 'u2-banco|' + i + '|' + fs.map(x => x.j).sort().join('.')
        });
      } },

    // 14 · d2 · tipo de elemento de una casilla marcada
    { d: 2, kind: 'grafica', tipo: 'Tipo de elemento de una casilla marcada', micro: 'mc-tabla',
      gen: R => {
        const el = pick(R, SIMB().filter(s => ['metal', 'no metal', 'metaloide'].indexOf(ELS()[s].clase) >= 0 && ELS()[s].z <= 56));
        const cl = ELS()[el].clase, u = posi(el);
        const wr = Object.keys(CLASE).filter(k => k !== cl).map(k => ({ t: CLASE[k], mis: null }));
        Object.keys(CLASE_MIX).forEach(k => wr.push({ t: CLASE_MIX[k], mis: 'u2-signo-ion' }));
        return K.rep(R, {
          q: 'La casilla marcada con «?» de la figura contiene un elemento. ¿Cuál de las afirmaciones lo describe correctamente?',
          ok: CLASE[cl], wr, fig: tabMarcas({ [el]: '?' }),
          sol: sol({ idea: 'Fíjate en la posición respecto a la línea en zigzag que baja desde el boro hacia el astato.',
            pasos: [[txt('Período ') + u.periodo + ',\\ ' + txt('grupo ') + u.grupo], [txt('Zona: ' + cl)]], res: txt(cl), verif: 'Es el ' + nomce(el) + '.' }),
          key: 'u2-clasecasilla|' + el, especies: [el]
        });
      } },

    // 15 · d2 · diferencia de número atómico entre elementos consecutivos de un grupo
    { d: 2, kind: 'problema', tipo: 'Número atómico del siguiente elemento de un grupo', micro: 'mc-tabla',
      gen: R => {
        const porG = {};
        SIMB().filter(s => ELS()[s].z <= 56).forEach(s => { (porG[ELS()[s].grupo] = porG[ELS()[s].grupo] || []).push(s); });
        const pares = [];
        Object.keys(porG).forEach(g => { const l = porG[g].filter(s => esSP(s)).sort((a, b) => ELS()[a].z - ELS()[b].z); for (let i = 0; i + 1 < l.length; i++) if (ELS()[l[i + 1]].periodo === ELS()[l[i]].periodo + 1) pares.push([l[i], l[i + 1]]); });
        const [a, b] = pick(R, pares), za = ELS()[a].z, zb = ELS()[b].z, dif = zb - za;
        const dir = R.int(0, 1);
        const dis = [{ v: dif, mis: null }, { v: dif + 10 }, { v: dif - 10 }, { v: dif + 8 }, { v: dif - 8 }, { v: dif + 2 }].filter(x => x.v > 0);
        const res = dir === 0 ? zb : za;
        const q = dir === 0
          ? 'El ' + nomce(a) + ' tiene $Z = ' + za + '$. El elemento que está justo debajo de él en el mismo grupo ¿qué número atómico tiene?'
          : 'El ' + nomce(b) + ' tiene $Z = ' + zb + '$. El elemento que está justo encima de él en el mismo grupo ¿qué número atómico tiene?';
        const vals = dir === 0 ? [{ v: za + 8 }, { v: za + 18 }, { v: za + 10 }, { v: za + 2 }, { v: za + 1 }, { v: za + 32 }] : [{ v: zb - 8 }, { v: zb - 18 }, { v: zb - 10 }, { v: zb - 2 }, { v: zb - 1 }, { v: zb - 32 }];
        const per = ELS()[b].periodo - 1;
        return K.num(R, {
          kind: 'problema', q, ans: res, u: '', d: 0, dis: vals.concat([{ v: res + 3 }, { v: res - 3 }, { v: res + 5 }, { v: res - 5 }, { v: res + 6 }]).filter(x => x.v !== res && x.v > 0), noExtra: true,
          sol: sol({ idea: 'Entre dos elementos consecutivos de un grupo hay tantas casillas como elementos tiene el período del primero (' + [0, 2, 8, 8, 18, 18, 32][ELS()[a].periodo] + ' casillas en el período ' + ELS()[a].periodo + ').',
            pasos: [[txt('Casillas entre ellos: ') + [0, 2, 8, 8, 18, 18, 32][ELS()[a].periodo]], dir === 0 ? ['Z = ' + za + ' + ' + dif + ' = ' + zb] : ['Z = ' + zb + ' - ' + dif + ' = ' + za]],
            res: 'Z = ' + res, verif: 'El elemento buscado es el ' + nomce(dir === 0 ? b : a) + ', en el período ' + (dir === 0 ? ELS()[b].periodo : ELS()[a].periodo) + ' y grupo ' + ELS()[a].grupo + '.' }),
          key: 'u2-zdif|' + a + '|' + b + '|' + dir, especies: [a, b]
        });
      } }
  ];
})();
