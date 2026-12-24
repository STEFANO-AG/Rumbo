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
            res: 'v = ' + v, verif: 'La configuración de valencia del ' + nomce(el) + ' es ' + D(E.configTex(el, { abreviada: true })) + ', con ' + v + (v === 1 ? ' electrón' : ' electrones') + ' en el nivel más externo.' }),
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
        const el = pick(R, SIMB().filter(s => ELS()[s].bloque !== 'f' && ELS()[s].z <= 56 && ELS()[s].z > 2));
        const u = posi(el), b = u.bloque, p = u.periodo;
        const subDe = bb => (bb === 'd' ? p - 1 : bb === 'f' ? p - 2 : p) + bb;
        const txtOp = bb => 'bloque $' + bb + '$, subnivel $' + subDe(bb) + '$';
        const ok = txtOp(b), wr = [];
        const minN = { s: 1, p: 2, d: 3, f: 4 };
        const addW = (bb, n, mis) => { if (n >= minN[bb] && n <= 7 && !(bb === b && n === +subDe(b).charAt(0))) wr.push({ t: 'bloque $' + bb + '$, subnivel $' + n + bb + '$', mis: mis || null }); };
        ['s', 'p', 'd', 'f'].filter(bb => bb !== b).forEach(bb => addW(bb, Math.max(minN[bb], +subDe(bb).charAt(0)), bb === 's' && b === 'd' ? 'e-config-3d-antes-4s' : null));
        if (b === 'd') addW('d', p, 'u2-n-subnivel-d'); else { addW(b, p + 1, null); addW(b, p - 1, null); }
        addW(b === 'd' ? 'd' : b, b === 'd' ? p - 2 : p + 2, null);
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
            pasos: [[txt('Mayor ') + 'n = ' + nmax], ['v = ' + (cf.filter(o => o.n === nmax).length > 1 ? cf.filter(o => o.n === nmax).map(o => o.e).join(' + ') + ' = ' : '') + v]],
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
            pasos: [todos.map(s => txt('Casilla ' + marcas[s] + ': grupo ') + lg(s))], res: txt(ok), verif: 'Son ' + nomce(par[0]) + ' y ' + nomce(par[1]) + ', del grupo ' + lg(par[0]) + '.' }),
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
            pasos: [zs.map(z => { const s = todos.find(x => zt(x) === z); return 'Z = ' + z + ':\\ ' + cfgAb(s) + '\\ \\Rightarrow\\ ' + txt('grupo ') + ELS()[s].grupo; })],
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
            pasos: [], res: txt('Afirmación correcta'), verif: 'La afirmación correcta es: «' + v.t + '» Razón: ' + v.r }),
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
          sol: sol({ idea: 'Al bajar un período en un grupo, $Z$ aumenta en el número de elementos del período: en los grupos 1 y 2 el del período de arriba, y en los grupos 13 a 18 el del período de abajo (porque se agrega el bloque d).',
            pasos: [[txt('Casillas entre ellos: ') + dif], dir === 0 ? ['Z = ' + za + ' + ' + dif + ' = ' + zb] : ['Z = ' + zb + ' - ' + dif + ' = ' + za]],
            res: 'Z = ' + res, verif: 'El elemento buscado es el ' + nomce(dir === 0 ? b : a) + ', en el período ' + (dir === 0 ? ELS()[b].periodo : ELS()[a].periodo) + ' y grupo ' + ELS()[a].grupo + '.' }),
          key: 'u2-zdif|' + a + '|' + b + '|' + dir, especies: [a, b]
        });
      } }
  ];

  // ======================================================================================
  // 2.2 PROPIEDADES PERIÓDICAS
  // ======================================================================================
  C.qu22 = {
    objetivo: [
      'Explicar, con la carga nuclear efectiva y el número de niveles de energía, las tendencias del radio atómico, la energía de ionización, la electronegatividad y el carácter metálico.',
      'Comparar elementos y especies (átomos e iones) a partir de su ubicación en la tabla, sin calculadora y sin tabla de datos.',
      'Distinguir el radio de un catión, de un anión y de su átomo neutro, y ordenar series isoelectrónicas.',
      'Interpretar mapas de la tabla y gráficas de tendencias, y resolver problemas sencillos con la energía de ionización y la afinidad electrónica.'
    ],
    teoria: K.teo({
      intro: '<p>Las propiedades de los elementos no cambian al azar: <b>varían de forma regular</b> al recorrer un período o un grupo. Con solo saber dónde está un elemento puedes predecir si su átomo es grande o pequeño, si pierde electrones con facilidad o si atrae con fuerza los electrones de un enlace. Todo se explica con dos ideas: la <b>carga nuclear efectiva</b> y el <b>número de niveles de energía</b>.</p>',
      ideas: [
        {
          t: '1. Carga nuclear efectiva y apantallamiento (idea conceptual)',
          macro: 'En un concierto, las filas de adelante te tapan parte del escenario. Algo parecido pasa en el átomo: el núcleo atrae a los electrones externos, pero los electrones internos «se interponen» y debilitan esa atracción. No se mide con una balanza: se deduce de las propiedades que se pueden medir, como la facilidad de arrancar un electrón.',
          submicro: 'El núcleo tiene $Z$ protones. Los electrones de las capas internas apantallan (tapan) parte de esa carga, así que un electrón externo siente una <b>carga nuclear efectiva</b> menor: $Z_{ef} \\approx Z - (\\text{electrones internos})$. <b>En un período</b> ($Z$ aumenta y los electrones nuevos entran en la MISMA capa) casi no hay más apantallamiento: $Z_{ef}$ <b>aumenta</b> hacia la derecha y el núcleo atrae más fuerte. <b>En un grupo</b>, cada fila agrega una capa interna: la distancia aumenta mucho y los electrones externos están más lejos.',
          simbolico: '$\\ce{Na}$: $Z = 11$, 10 electrones internos, $Z_{ef} \\approx 1$. $\\ce{Cl}$: $Z = 17$, 10 electrones internos, $Z_{ef} \\approx 7$. Mismo número de capas, mucha más atracción en el cloro: por eso el $\\ce{Cl}$ es más pequeño que el $\\ce{Na}$.'
        },
        {
          t: '2. Radio atómico',
          macro: 'El tamaño de un átomo se expresa con el <b>radio atómico</b> (en picómetros, $1\\un{pm} = 10^{-12}\\un{m}$): la mitad de la distancia entre los núcleos de dos átomos iguales unidos. Un mol de potasio ocupa más espacio que un mol de sodio y este más que uno de litio: los átomos de los metales alcalinos son cada vez más grandes hacia abajo.',
          submicro: '<b>Aumenta hacia abajo en un grupo</b> (cada fila agrega un nivel de energía y los electrones externos están más lejos) y <b>disminuye hacia la derecha en un período</b> (aumenta la carga nuclear efectiva, que acerca los electrones al núcleo). El átomo más grande está abajo a la izquierda ($\\ce{Cs}$) y el más pequeño arriba a la derecha (sin contar el $\\ce{H}$ ni los gases nobles: $\\ce{F}$).',
          simbolico: 'Período 3: $r(\\ce{Na}) = 186 > r(\\ce{Mg}) = 160 > r(\\ce{Al}) = 143 > r(\\ce{Si}) = 118 > r(\\ce{P}) = 110 > r(\\ce{S}) = 103 > r(\\ce{Cl}) = 99\\un{pm}$. Grupo 1: $r(\\ce{Li}) = 152 < r(\\ce{Na}) = 186 < r(\\ce{K}) = 227\\un{pm}$.',
          fig: { kind: 'tendenciaGrafica', prop: 'radio', elementos: ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl'], valores: true }
        },
        {
          t: '3. Radio iónico: el catión es MENOR y el anión es MAYOR que su átomo',
          macro: 'Los iones también tienen tamaño. Un ion sodio es mucho más pequeño que un átomo de sodio, y un ion cloruro es mayor que un átomo de cloro. Por eso, en el cristal de sal ($\\ce{NaCl}$), el $\\ce{Cl-}$ es la bola grande y el $\\ce{Na+}$ la pequeña.',
          submicro: 'Un <b>catión</b> pierde electrones: suele desaparecer la capa más externa, y los electrones que quedan sienten la misma carga nuclear con menos repulsión entre ellos: el ion es <b>menor</b> que el átomo, y más pequeño cuanto mayor es su carga. Un <b>anión</b> gana electrones: la carga nuclear es la misma pero hay más repulsión entre electrones: el ion es <b>mayor</b>. Entre especies <b>isoelectrónicas</b> (igual número de electrones) es más pequeña la que tiene MÁS protones, porque atrae más a la misma nube.',
          simbolico: '$r(\\ce{Na+}) = 98 < r(\\ce{Na}) = 186\\un{pm}$; $r(\\ce{Cl-}) = 181 > r(\\ce{Cl}) = 99\\un{pm}$. Serie de 10 electrones: $\\ce{O^2-}$ ($Z = 8$, $140$) $>$ $\\ce{F-}$ ($Z = 9$, $133$) $>$ $\\ce{Na+}$ ($Z = 11$, $98$) $>$ $\\ce{Mg^2+}$ ($Z = 12$, $78$) $>$ $\\ce{Al^3+}$ ($Z = 13$, $57$). Todos tienen la configuración del $\\ce{Ne}$.',
          fig: { kind: 'tendenciaGrafica', prop: 'radioIonico', elementos: ['O^2-', 'F^-', 'Na^+', 'Mg^2+', 'Al^3+'], valores: true }
        },
        {
          t: '4. Energía de ionización',
          macro: 'Es la energía que hay que dar para arrancar un electrón a un átomo. Se mide en $\\un{kJ/mol}$. Al sodio y al potasio se les arranca un electrón con poca energía: por eso reaccionan con tanta facilidad. A un gas noble cuesta muchísimo más, porque lo retiene con enorme fuerza.',
          submicro: 'La <b>primera energía de ionización</b> ($EI_1$) es la energía necesaria para arrancar el electrón MÁS externo de un átomo neutro en estado gaseoso. <b>Aumenta hacia la derecha</b> en un período (mayor $Z_{ef}$, menor radio) y <b>disminuye hacia abajo</b> en un grupo (electrón más lejano y más apantallado). Los metales tienen $EI$ baja; los gases nobles, la más alta. Cada electrón siguiente cuesta más: $EI_2 > EI_1$, porque queda un ion positivo que retiene más a los electrones.',
          simbolico: '$\\ce{Na(g) -> Na+(g) + e-}$ con $EI_1 = 496\\un{kJ/mol}$. En el grupo 1: $\\ce{Li}$ $520$, $\\ce{Na}$ $496$, $\\ce{K}$ $419$, $\\ce{Rb}$ $403$, $\\ce{Cs}$ $376\\un{kJ/mol}$. Hay irregularidades pequeñas dentro de un período (por ejemplo entre el $\\ce{Be}$ y el $\\ce{B}$, o entre el $\\ce{N}$ y el $\\ce{O}$) que este curso no pregunta; la tendencia general es la que se evalúa.',
          fig: { kind: 'tendenciaGrafica', prop: 'ei1', elementos: ['Li', 'Na', 'K', 'Rb', 'Cs'], valores: true }
        },
        {
          t: '5. Afinidad electrónica',
          macro: 'Es la energía que se libera cuando un átomo gaseoso capta un electrón. Los halógenos la tienen más alta: son los átomos que «toman» un electrón con más facilidad, y por eso el cloro forma cloruros con casi todos los metales.',
          submicro: 'En este curso, la afinidad electrónica se da en $\\un{kJ/mol}$ con signo positivo cuando el átomo LIBERA energía al captar el electrón. En general <b>aumenta hacia la derecha</b> en un período y los halógenos son los de mayor valor. No es una tendencia limpia: hay irregularidades (el $\\ce{Cl}$ libera más energía que el $\\ce{F}$) y los gases nobles, el $\\ce{Be}$, el $\\ce{Mg}$ y el $\\ce{N}$ no liberan energía. Por eso solo se pregunta en comparaciones sencillas dentro de un período.',
          simbolico: '$\\ce{Cl(g) + e- -> Cl-(g)}$ con $AE = 349\\un{kJ/mol}$ liberados. No la confundas con la ionización: la ionización ARRANCA un electrón; la afinidad lo AÑADE. Período 3: $\\ce{Na}$ $53$, $\\ce{Al}$ $42$, $\\ce{Si}$ $134$, $\\ce{S}$ $200$, $\\ce{Cl}$ $349\\un{kJ/mol}$.'
        },
        {
          t: '6. Electronegatividad',
          macro: 'Mide la fuerza con que un átomo atrae los electrones de un enlace. No se mide en un átomo aislado: se deduce de cómo se comparten los electrones en los enlaces. Por eso el agua es polar: el oxígeno atrae los electrones más que el hidrógeno.',
          submicro: '<b>Aumenta hacia la derecha</b> en un período y <b>hacia arriba</b> en un grupo. El elemento más electronegativo es el $\\ce{F}$ y los menos, los alcalinos de abajo. Los gases nobles casi no forman enlaces: no tienen valor en la escala. La diferencia entre las electronegatividades de dos átomos enlazados ($\\Delta EN$) anticipa el tipo de enlace (tema 3.1).',
          simbolico: 'Escala de Pauling (valores de Chang): $\\ce{F}$ $4{,}0$; $\\ce{O}$ $3{,}5$; $\\ce{N}$ y $\\ce{Cl}$ $3{,}0$; $\\ce{C}$ $2{,}5$; $\\ce{H}$ $2{,}1$; $\\ce{Na}$ $0{,}9$. $\\Delta EN = |EN_{1} - EN_{2}|$: para $\\ce{Na}$ y $\\ce{Cl}$, $3{,}0 - 0{,}9 = 2{,}1$.',
          fig: { kind: 'tablaPeriodica', bloques: false, tendencia: 'en' }
        },
        {
          t: '7. Carácter metálico',
          macro: 'Un elemento es más metálico cuanto más fácilmente pierde electrones y forma cationes. Los metales, además, brillan y conducen la electricidad. Sus óxidos disueltos en agua forman bases; los óxidos de los no metales forman ácidos. El cesio es el más metálico de la tabla; el flúor, el menos.',
          submicro: 'El carácter metálico es la facilidad para <b>perder electrones</b>: va con una energía de ionización y una electronegatividad bajas. <b>Aumenta hacia abajo</b> en un grupo y <b>hacia la izquierda</b> en un período; es decir, se mueve al revés que la electronegatividad. Es la razón por la que en un mismo grupo se pasa de no metal a metal al bajar (del $\\ce{C}$ al $\\ce{Pb}$).',
          simbolico: 'Grupo 14: $\\ce{C}$ (no metal) $<$ $\\ce{Si}$, $\\ce{Ge}$ (metaloides) $<$ $\\ce{Sn}$, $\\ce{Pb}$ (metales). Período 3: $\\ce{Na}$ $>$ $\\ce{Mg}$ $>$ $\\ce{Al}$ $>$ $\\ce{Si}$ $>$ $\\ce{P}$ $>$ $\\ce{S}$ $>$ $\\ce{Cl}$.',
          fig: { kind: 'tablaPeriodica', bloques: false, tendencia: 'metalico' }
        },
        {
          t: '8. Método para comparar dos o más elementos',
          macro: 'En el examen te piden «¿cuál es mayor?» o «ordena de menor a mayor». No hace falta memorizar valores: basta con la posición en la tabla y la dirección de la flecha de cada propiedad.',
          submicro: [
            '1) Ubica cada elemento (período y grupo; a partir de su configuración si hace falta).',
            '2) Decide si están en el mismo grupo (compara niveles de energía), en el mismo período (compara carga nuclear efectiva) o si uno está arriba a la derecha del otro (los dos efectos van en el mismo sentido).',
            '3) Aplica la flecha: radio ↑ abajo y ← izquierda; $EI$, $EN$ ↑ arriba y → derecha.',
            '4) Si son iones: catión menor que su átomo, anión mayor; si son isoelectrónicos, mayor $Z$ significa menor radio.'
          ],
          simbolico: 'Ejemplo: ¿quién tiene mayor $EI$, $\\ce{Mg}$ o $\\ce{Ca}$? Mismo grupo (2); el $\\ce{Mg}$ está arriba, su electrón está más cerca y más atraído: $EI(\\ce{Mg}) = 738 > EI(\\ce{Ca}) = 590\\un{kJ/mol}$.',
          fig: { kind: 'tablaPeriodica', bloques: false, tendencia: 'radio' }
        }
      ],
      regla: '<b>Tendencias generales.</b> En un período, de izquierda a derecha: el radio atómico DISMINUYE; la energía de ionización, la electronegatividad (y en general la afinidad electrónica) AUMENTAN; el carácter metálico DISMINUYE. En un grupo, de arriba abajo: el radio AUMENTA; la energía de ionización y la electronegatividad DISMINUYEN; el carácter metálico AUMENTA. Catión $<$ átomo $<$ anión; en una serie isoelectrónica, a mayor $Z$, menor radio.',
      si: 'Para comparar dos o más elementos, o especies, cuando uno está en el mismo grupo o período que el otro, o está arriba a la derecha (o abajo a la izquierda) del otro. Para explicar por qué un átomo es más grande, pierde electrones con más facilidad o atrae más fuerte los electrones de un enlace.',
      no: 'No uses las flechas para comparar elementos situados en diagonal cruzada (uno arriba a la izquierda y otro abajo a la derecha): los dos efectos se oponen y no se puede predecir sin datos. Las irregularidades (por ejemplo la $EI$ del $\\ce{O}$ frente a la del $\\ce{N}$, o la $AE$ del $\\ce{F}$ frente a la del $\\ce{Cl}$) son tema de cursos superiores. Los gases nobles no tienen electronegatividad ni radio comparable aquí.',
      porque: 'Todo depende de la atracción entre el núcleo y los electrones externos, que crece con la carga nuclear efectiva y decrece con la distancia. Al bajar en un grupo la distancia aumenta porque hay un nivel más, así que el electrón externo está menos atraído: más grande, más fácil de arrancar, menos electronegativo. Al avanzar en un período se agrega un protón por casilla y los electrones nuevos entran en la misma capa; apenas se apantallan unos a otros, y la carga nuclear efectiva crece: más pequeño, más difícil de ionizar, más electronegativo.',
      convenciones: [
        'Radios en $\\un{pm}$ ($1\\un{pm} = 10^{-12}\\un{m}$), energías de ionización y afinidades electrónicas en $\\un{kJ/mol}$. La afinidad electrónica es positiva si el átomo libera energía al captar el electrón.',
        'Electronegatividad: escala de Pauling con los valores de Chang (F $4{,}0$; O $3{,}5$; Cl y N $3{,}0$; C $2{,}5$; H $2{,}1$; Na $0{,}9$).',
        'Las comparaciones se hacen solo entre pares donde la tendencia y los datos coinciden; los gases nobles se excluyen de radio y electronegatividad.',
        'La carga nuclear efectiva se trata solo de forma conceptual (sin la regla de Slater).'
      ]
    }),
    ej: [[13, 5], [15, 4], [8, 3]],
    errores: [
      'Pensar que un <b>catión</b> es más grande que su átomo: pierde electrones, y el ion es MENOR ($r(\\ce{Na+}) < r(\\ce{Na})$). El anión sí es mayor que su átomo.',
      'Invertir la tendencia: el radio aumenta hacia ABAJO y hacia la IZQUIERDA; la energía de ionización y la electronegatividad aumentan hacia ARRIBA y hacia la DERECHA.',
      'Explicar la tendencia en un período con «más capas»: dentro de un período todos tienen las mismas capas; lo que aumenta es la carga nuclear efectiva.',
      'Creer que los metales tienen energía de ionización alta: es BAJA, por eso pierden electrones con facilidad.',
      'Creer que los gases nobles son los más electronegativos: no tienen valor en la escala; el más electronegativo es el $\\ce{F}$.',
      'Confundir la afinidad electrónica (energía al AÑADIR un electrón) con la energía de ionización (energía para ARRANCARLO).',
      'En una serie isoelectrónica, creer que el ion con más protones es el mayor: atrae más a los mismos electrones y es el MENOR.',
      'Sumar las electronegatividades en lugar de restarlas para hallar $\\Delta EN$.',
      'Comparar elementos en diagonal cruzada, donde las dos tendencias se oponen, como si la flecha decidiera.'
    ],
    preguntas: []
  };

  // ---------- Ayudantes de 2.2 ----------
  const SENT = {
    radio: { mayor: 'el mayor radio atómico', menor: 'el menor radio atómico' },
    ei1: { mayor: 'la mayor primera energía de ionización', menor: 'la menor primera energía de ionización' },
    en: { mayor: 'la mayor electronegatividad', menor: 'la menor electronegatividad' },
    metalico: { mayor: 'el mayor carácter metálico', menor: 'el menor carácter metálico' }
  };
  const NUMERICAS = ['radio', 'ei1', 'en'];
  const val = (prop, id) => E.valor(prop, id);
  const perms = a => a.length <= 1 ? [a.slice()] : a.flatMap((x, i) => perms(a.slice(0, i).concat(a.slice(i + 1))).map(p => [x].concat(p)));
  // Orden ascendente de un conjunto cuyos pares coinciden (según los datos y la tendencia).
  const ordenAsc = (prop, arr) => arr.slice().sort((a, b) => (E.comparar(prop, a, b) === a ? 1 : -1));
  const cadenaOrden = (arr, desc, f) => D(arr.map(f || (x => Q.ce(x))).join(desc ? ' > ' : ' < '));
  // Distractores de un orden: invertido, intercambios adyacentes y el resto de permutaciones.
  function ordenesMal(ok, mis, f) {
    const key = x => x.join('|');
    const vistos = new Set([key(ok)]), out = [];
    const add = (p, m) => { if (!vistos.has(key(p))) { vistos.add(key(p)); out.push({ p, mis: m || null }); } };
    add(ok.slice().reverse(), mis);
    for (let i = 0; i + 1 < ok.length; i++) { const p = ok.slice(); [p[i], p[i + 1]] = [p[i + 1], p[i]]; add(p); }
    perms(ok).forEach(p => add(p));
    return out;
  }
  function soloIon(n) { return /\^/.test(n); }
  // Selección de una respuesta frente a cuatro distractores, con razones.
  function conceptoUnoVsCuatro(R, prop, sentido, soloLin, tipo, preg, clave) {
    const sel = unoVsCuatro(R, prop, sentido, soloLin);
    if (!sel) return null;
    const ok = sel.ok, otros = sel.otros, tl = tipoLinea(ok, otros), rz = RZ[prop][sentido][tl];
    const todos = [ok].concat(otros);
    let misMenor = null;
    if (NUMERICAS.indexOf(prop) >= 0) {
      const vs = otros.map(o => ({ o, v: val(prop, o) })).sort((a, b) => sentido === 'mayor' ? a.v - b.v : b.v - a.v);
      misMenor = vs[0].o;
    }
    const orden = todos.slice().sort();
    const f = prop === 'ei1' ? 'ionización' : '';
    return K.tt(R, {
      q: preg(ok),
      ok: ce(ok), wr: otros.map(o => ({ t: ce(o), mis: o === misMenor ? 'e-tendencia-invertida' : null })),
      why: { ok: rz.ok, wr: rz.wr },
      sol: sol({ idea: 'Ubica los elementos en la tabla y aplica la flecha de la propiedad: ' + (tl === 'grupo' ? 'en un grupo manda el número de niveles de energía.' : tl === 'periodo' ? 'en un período manda la carga nuclear efectiva.' : 'los dos efectos van en el mismo sentido.'),
        pasos: [todos.map(s => '\\ce{' + s + '}:\\ ' + txt('período ') + ELS()[s].periodo + ',\\ ' + txt('grupo ') + ELS()[s].grupo)],
        res: '\\ce{' + ok + '}', verif: 'Es el ' + nomce(ok) + (NUMERICAS.indexOf(prop) >= 0 ? ': ' + D(PROPSIMB[prop] + '(\\ce{' + ok + '}) = ' + numProp(prop, ok)) : '') + '.' }),
      key: tipo + '|' + prop + '|' + sentido + '|' + ok + '|' + orden.join(','),
      especies: todos, verif: { f: 'comparar', args: [prop, ok, otros[0]], res: E.comparar(prop, ok, otros[0]) }
    });
  }
  const PROPSIMB = { radio: 'r', ei1: 'EI_{1}', en: 'EN' };
  const numProp = (prop, id) => { const v = val(prop, id); return prop === 'radio' ? num(v, 0) + '\\un{pm}' : prop === 'ei1' ? num(v, 0) + '\\un{kJ/mol}' : num(v, 1); };

  // Elementos de las plantillas de tres elementos descritos (s y p, con configuración preguntable)
  function trio(R, prop) {
    const ok = n => ELS()[n] && ELS()[n].z <= 54 && E.preguntable(n, 'config') && esSP(n) && n !== 'H' && n !== 'He';
    const filtro = function trioFiltro(n) { return ok(n); };
    const cl = cliques(prop, 3, filtro);
    if (!cl.length) return null;
    return pick(R, cl);
  }
  function plantillaOrdenTres(R, modo) {
    const prop = pick(R, ['radio', 'ei1', 'en', 'metalico']);
    const tri = trio(R, prop);
    if (!tri) return null;
    const asc = ordenAsc(prop, tri), desc = R.int(0, 1) === 1;
    const orden = desc ? asc.slice().reverse() : asc;
    const barajados = K.shuf(R, tri), letra = {}; barajados.forEach((s, i) => { letra[s] = 'ABC'[i]; });
    const ls = x => letra[x];
    const okT = D(orden.map(ls).join(desc ? ' > ' : ' < '));
    const malos = ordenesMal(orden.map(ls), 'e-tendencia-invertida');
    const wr = malos.map(m => ({ t: D(m.p.join(desc ? ' > ' : ' < ')), mis: m.mis }));
    const bl = 'ABC'.split('').map(l => barajados.find(s => letra[s] === l));
    const zs = bl.map(s => ELS()[s].z);
    const desc1 = modo === 'cfg'
      ? 'Los átomos neutros A, B y C tienen estas configuraciones electrónicas: ' + bl.map((s, i) => 'A B C'.split(' ')[i] + ': ' + D(cfgAb(s))).join('; ') + '.'
      : 'Los átomos neutros A, B y C tienen números atómicos $Z = ' + zs[0] + '$, $Z = ' + zs[1] + '$ y $Z = ' + zs[2] + '$, respectivamente.';
    const sentido = desc ? 'de mayor a menor' : 'de menor a mayor';
    const lineas = bl.map((s, i) => [(modo === 'z' ? 'Z = ' + zs[i] + ':\\ ' + cfgAb(s) + '\\ \\Rightarrow\\ ' : cfgAb(s) + '\\ \\Rightarrow\\ ') + txt('período ') + ELS()[s].periodo + ',\\ ' + txt('grupo ') + ELS()[s].grupo + '\\ \\Rightarrow\\ \\ce{' + s + '}\\ (' + 'ABC'[i] + ')']);
    return K.tt(R, {
      kind: 'pasos',
      q: desc1 + ' Ordénalos ' + sentido + ' según su ' + PROPN[prop] + '.',
      ok: okT, wr,
      sol: sol({ idea: 'Primero identifica cada elemento (período y grupo) y después aplica la tendencia de ' + PROPN[prop] + ': ' + (prop === 'radio' ? 'crece hacia abajo y hacia la izquierda.' : prop === 'metalico' ? 'crece hacia abajo y hacia la izquierda.' : 'crece hacia arriba y hacia la derecha.'),
        pasos: [lineas.map(x => x[0])].concat([[txt('Orden: ') + orden.map(s => '\\ce{' + s + '}').join(desc ? ' > ' : ' < ')]]),
        res: orden.map(ls).join(desc ? ' > ' : ' < '), verif: 'Los elementos son ' + bl.map(s => ce(s)).join(', ') + '.' }),
      key: 'u2-trio|' + modo + '|' + prop + '|' + bl.join(',') + '|' + (desc ? 'd' : 'a'), especies: bl,
      verif: { f: 'comparar', args: [prop, tri[0], tri[1]], res: E.comparar(prop, tri[0], tri[1]) }
    });
  }

  // Bancos de afirmaciones de 2.2
  const BANCO22 = {
    ciertas: [
      { t: 'El radio atómico aumenta al bajar en un grupo.', r: 'Porque cada fila agrega un nivel de energía y los electrones externos quedan más lejos del núcleo.', rw: [{ t: 'Porque aumenta la carga nuclear efectiva.', mis: 'u2-carga-nuclear-total' }, { t: 'Porque los átomos de abajo tienen menos protones.', mis: null }, { t: 'Porque disminuye el número de niveles de energía.', mis: 'e-tendencia-invertida' }] },
      { t: 'La primera energía de ionización disminuye al bajar en un grupo.', r: 'Porque el electrón externo está más lejos del núcleo y más apantallado, y se arranca con más facilidad.', rw: [{ t: 'Porque el núcleo de los átomos de abajo tiene menos protones.', mis: null }, { t: 'Porque en los átomos de abajo el electrón externo está más cerca del núcleo.', mis: 'e-tendencia-invertida' }, { t: 'Porque los átomos de abajo tienen más electrones de valencia.', mis: null }] },
      { t: 'La electronegatividad aumenta al avanzar hacia la derecha en un período.', r: 'Porque la carga nuclear efectiva aumenta y el núcleo atrae con más fuerza los electrones del enlace.', rw: [{ t: 'Porque hacia la derecha hay más niveles de energía.', mis: 'u2-periodo-mas-capas' }, { t: 'Porque el radio atómico aumenta hacia la derecha.', mis: 'e-tendencia-invertida' }, { t: 'Porque los gases nobles son los más electronegativos.', mis: 'u2-en-gas-noble' }] },
      { t: 'Un catión es menor que su átomo neutro.', r: 'Porque al perder electrones, la misma carga nuclear atrae a menos electrones (y suele desaparecer la capa externa).', rw: [{ t: 'Porque al perder electrones disminuye la carga nuclear.', mis: null }, { t: 'Porque al perder electrones aumenta la repulsión entre los que quedan.', mis: 'm-cation-mas-grande' }, { t: 'Porque los iones de un mismo elemento tienen siempre el mismo radio.', mis: 'u2-radio-ion-igual' }] },
      { t: 'Un anión es mayor que su átomo neutro.', r: 'Porque al ganar electrones aumenta la repulsión entre ellos y la misma carga nuclear los retiene peor.', rw: [{ t: 'Porque al ganar electrones aumenta la carga nuclear.', mis: null }, { t: 'Porque al ganar electrones los atrae más el núcleo.', mis: 'u2-anion-menor' }, { t: 'Porque los iones de un mismo elemento tienen siempre el mismo radio.', mis: 'u2-radio-ion-igual' }] },
      { t: 'Los metales tienen energías de ionización bajas.', r: 'Porque sus electrones externos están poco atraídos y se pierden con facilidad.', rw: [{ t: 'Porque tienen muchos electrones de valencia y los comparten.', mis: null }, { t: 'Porque su carga nuclear efectiva es la mayor de la tabla.', mis: 'u2-ei-metal-alto' }, { t: 'Porque son los elementos más electronegativos.', mis: null }] },
      { t: 'El carácter metálico aumenta al bajar en un grupo.', r: 'Porque la energía de ionización disminuye y el átomo pierde electrones con más facilidad.', rw: [{ t: 'Porque la energía de ionización aumenta y retiene mejor sus electrones.', mis: 'e-tendencia-invertida' }, { t: 'Porque aumenta la electronegatividad.', mis: 'e-tendencia-invertida' }, { t: 'Porque hay menos niveles de energía.', mis: null }] },
      { t: 'La segunda energía de ionización de un átomo es mayor que la primera.', r: 'Porque es más difícil arrancar un electrón a un ion positivo, que retiene mejor a sus electrones.', rw: [{ t: 'Porque el segundo electrón está más lejos del núcleo.', mis: null }, { t: 'Porque al perder un electrón el núcleo pierde un protón.', mis: null }, { t: 'Porque el átomo neutro ya tiene la configuración de un gas noble.', mis: null }] },
      { t: 'El flúor es el elemento más electronegativo de la tabla.', r: 'Porque es muy pequeño y está arriba a la derecha, donde la carga nuclear efectiva es grande (sin contar los gases nobles).', rw: [{ t: 'Porque es el elemento con más niveles de energía.', mis: null }, { t: 'Porque tiene la menor energía de ionización.', mis: null }, { t: 'Porque es un gas noble.', mis: 'u2-en-gas-noble' }] },
      { t: 'En un período, el radio atómico disminuye de izquierda a derecha.', r: 'Porque los electrones nuevos entran en la misma capa y la carga nuclear efectiva aumenta.', rw: [{ t: 'Porque cada elemento tiene un nivel de energía menos.', mis: 'u2-periodo-mas-capas' }, { t: 'Porque disminuye el número de protones.', mis: null }, { t: 'Porque la carga nuclear efectiva disminuye.', mis: 'e-tendencia-invertida' }] },
      { t: 'La afinidad electrónica es la energía que se libera cuando un átomo gaseoso capta un electrón.', r: 'Porque mide la tendencia del átomo a ganar un electrón y formar un anión.', rw: [{ t: 'Porque mide la energía necesaria para arrancar un electrón del átomo.', mis: 'u2-ae-igual-ei' }, { t: 'Porque mide la fuerza con que el átomo atrae los electrones de un enlace.', mis: null }, { t: 'Porque mide el tamaño del anión.', mis: null }] },
      { t: 'En una serie isoelectrónica, el ion con más protones es el de menor radio.', r: 'Porque atrae con más fuerza a los mismos electrones.', rw: [{ t: 'Porque los protones ocupan más espacio y hacen al ion más grande.', mis: 'u2-iso-mas-protones-mas-grande' }, { t: 'Porque tiene más electrones.', mis: null }, { t: 'Porque tiene menos niveles de energía.', mis: null }] }
    ],
    falsas: [
      { t: 'El radio atómico disminuye al bajar en un grupo.', mis: 'e-tendencia-invertida' },
      { t: 'La energía de ionización aumenta al bajar en un grupo.', mis: 'e-tendencia-invertida' },
      { t: 'Un catión es mayor que su átomo neutro.', mis: 'm-cation-mas-grande' },
      { t: 'Un anión es menor que su átomo neutro.', mis: 'u2-anion-menor' },
      { t: 'Los metales tienen energías de ionización altas.', mis: 'u2-ei-metal-alto' },
      { t: 'Los gases nobles son los elementos más electronegativos.', mis: 'u2-en-gas-noble' },
      { t: 'La afinidad electrónica es la energía necesaria para arrancar un electrón de un átomo.', mis: 'u2-ae-igual-ei' },
      { t: 'En un período, el radio atómico aumenta de izquierda a derecha.', mis: 'e-tendencia-invertida' },
      { t: 'En un período, el radio atómico disminuye porque aumenta el número de niveles de energía.', mis: 'u2-periodo-mas-capas' },
      { t: 'La electronegatividad aumenta al bajar en un grupo.', mis: 'e-tendencia-invertida' },
      { t: 'La carga nuclear efectiva es igual a la carga nuclear total.', mis: 'u2-carga-nuclear-total' },
      { t: 'El carácter metálico aumenta hacia la derecha en un período.', mis: 'e-tendencia-invertida' },
      { t: 'La primera energía de ionización de un átomo es mayor que la segunda.', mis: null },
      { t: 'Dos iones de un mismo elemento con distinta carga tienen el mismo radio.', mis: 'u2-radio-ion-igual' }
    ]
  };

  // ---------- Tramos para la plantilla de carga nuclear efectiva y para la gráfica ----------
  const TRAMOS = [
    { tipo: 'periodo', lab: 'período 2', ids: ['Li', 'Be', 'B', 'C', 'N', 'O', 'F'] },
    { tipo: 'periodo', lab: 'período 3', ids: ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl'] },
    { tipo: 'periodo', lab: 'período 4', ids: ['K', 'Ca', 'Ga', 'Ge', 'As', 'Se', 'Br'] },
    { tipo: 'grupo', lab: 'grupo 1', ids: ['Li', 'Na', 'K', 'Rb', 'Cs'] },
    { tipo: 'grupo', lab: 'grupo 2', ids: ['Be', 'Mg', 'Ca', 'Sr', 'Ba'] },
    { tipo: 'grupo', lab: 'grupo 17', ids: ['F', 'Cl', 'Br', 'I'] },
    { tipo: 'grupo', lab: 'grupo 14', ids: ['C', 'Si', 'Ge', 'Sn', 'Pb'] },
    { tipo: 'grupo', lab: 'grupo 18', ids: ['He', 'Ne', 'Ar', 'Kr', 'Xe'] }
  ];
  const EFEC = {
    radio: ['el radio atómico', 'm'], ei1: ['la energía de ionización', 'f'], en: ['la electronegatividad', 'f'], metalico: ['el carácter metálico', 'm']
  };
  const efecto = (prop, sube) => EFEC[prop][0] + (sube ? ' aumenta' : ' disminuye');
  const PORQUE_TIPO = {
    periodo: 'Porque en un período se agregan protones y los electrones nuevos entran en la misma capa, que apenas apantalla: la carga nuclear efectiva cambia y el núcleo atrae con otra fuerza a los electrones externos.',
    grupo: 'Porque en un grupo cada elemento tiene un nivel de energía más (o uno menos): los electrones externos quedan más lejos (o más cerca) del núcleo y más apantallados (o menos).'
  };

  // ---------- Selección de cinco casillas A–E (el elemento correcto frente a cuatro con la tendencia a su favor) ----------
  function casillasAE(R, prop, flechas, soloLinea, claveTipo) {
    const sentido = pick(R, ['mayor', 'menor']);
    const sel = unoVsCuatro(R, prop, sentido, soloLinea);
    if (!sel) return null;
    const todos = K.shuf(R, [sel.ok].concat(sel.otros));
    const marcas = {}; todos.forEach((s, i) => { marcas[s] = letras[i]; });
    const fig = { kind: 'tablaPeriodica', bloques: false, marcas };
    if (flechas) fig.tendencia = prop;
    const tl = tipoLinea(sel.ok, sel.otros), rz = RZ[prop][sentido][tl];
    const wr = sel.otros.map(o => ({ t: 'Casilla ' + marcas[o], mis: null }));
    const ap = ELS();
    return K.rep(R, {
      q: 'En la tabla de la figura hay cinco casillas marcadas con las letras A a E' + (flechas ? '; las flechas indican hacia dónde aumenta la propiedad' : '') + '. ¿Qué casilla contiene el elemento con ' + SENT[prop][sentido] + '?',
      ok: 'Casilla ' + marcas[sel.ok], wr, fig,
      sol: sol({ idea: 'Lee el período y el grupo de cada casilla y aplica la tendencia de ' + PROPN[prop] + '.',
        pasos: [todos.map(s => txt('Casilla ' + marcas[s] + ': período ') + ap[s].periodo + ',\\ ' + txt('grupo ') + ap[s].grupo)],
        res: txt('Casilla ' + marcas[sel.ok]), verif: rz.ok + ' Es el ' + nomce(sel.ok) + '.' }),
      key: claveTipo + '|' + prop + '|' + sentido + '|' + sel.ok + '|' + sel.otros.slice().sort().join(','), especies: todos
    });
  }

  C.qu22.preguntas = [
    // 0 · d1 · mayor o menor radio atómico (misma línea)
    { d: 1, kind: 'concepto', tipo: 'Mayor o menor radio atómico (dos niveles)', micro: 'mc-en',
      gen: R => { const s = pick(R, ['mayor', 'menor']); return conceptoUnoVsCuatro(R, 'radio', s, true, 'u2-rad', ok => '¿Cuál de los siguientes átomos tiene ' + SENT.radio[s] + '?'); } },

    // 1 · d1 · casillas A–E con flechas de tendencia
    { d: 1, kind: 'grafica', tipo: 'Leer las flechas de tendencia en la tabla', micro: 'mc-en',
      gen: R => casillasAE(R, pick(R, ['radio', 'ei1', 'en', 'metalico']), true, true, 'u2-flechas') },

    // 2 · d1 · diferencia de electronegatividad (numérico)
    { d: 1, kind: 'problema', tipo: 'Diferencia de electronegatividad', micro: 'mc-en',
      gen: R => {
        const con = SIMB().filter(s => ELS()[s].en != null);
        const a = pick(R, con), b = pick(R, con);
        if (a === b) return null;
        const ea = ELS()[a].en, eb = ELS()[b].en, d = E.dEN(a, b);
        if (d <= 0) return null;
        const may = ea > eb ? a : b, men = ea > eb ? b : a;
        const dis = [{ v: Math.round((ea + eb) * 10) / 10, mis: 'u2-den-suma' }, { v: ELS()[may].en }, { v: ELS()[men].en }, { v: Math.round((d + 1) * 10) / 10 }, { v: Math.round((d + 0.5) * 10) / 10 }, { v: Math.round((d * 2) * 10) / 10 }].filter(x => x.v > 0 && Math.abs(x.v - d) > 1e-9);
        return K.num(R, {
          q: 'Un enlace une átomos de ' + nomce(a) + ' y de ' + nomce(b) + '. Sus electronegatividades son $EN(\\ce{' + a + '}) = ' + num(ea, 1) + '$ y $EN(\\ce{' + b + '}) = ' + num(eb, 1) + '$. Calcula la diferencia de electronegatividad $\\Delta EN$.',
          ans: d, u: '', d: 1, dis, conv: ENCONV,
          sol: sol({ datos: ['EN(\\ce{' + may + '}) = ' + num(val('en', may), 1), 'EN(\\ce{' + men + '}) = ' + num(val('en', men), 1)], piden: 'La diferencia de electronegatividad $\\Delta EN$ (siempre el valor mayor menos el menor).',
            pasos: [['\\Delta EN = EN(\\ce{' + may + '}) - EN(\\ce{' + men + '}) = ' + num(ELS()[may].en, 1) + ' - ' + num(ELS()[men].en, 1) + ' = ' + num(d, 1)]], res: '\\Delta EN = ' + num(d, 1),
            verif: 'Una diferencia no puede ser negativa ni mayor que el valor más grande.' }),
          key: 'u2-den|' + [a, b].sort().join(','), especies: [a, b], verif: { f: 'dEN', args: [a, b], res: d }
        });
      } },

    // 3 · d1 · carga nuclear efectiva al recorrer un tramo
    { d: 1, kind: 'concepto', tipo: 'Carga nuclear efectiva y tendencia a lo largo de un período o grupo (dos niveles)', micro: 'mc-en',
      gen: R => {
        const tr = pick(R, TRAMOS), prop = pick(R, ['radio', 'ei1', 'en', 'metalico']);
        let a, b, ok = false;
        for (let t = 0; t < 12 && !ok; t++) { a = pick(R, tr.ids); b = pick(R, tr.ids); ok = a !== b && E.coincide(prop, a, b); }
        if (!ok) return null;
        const ea = ELS()[a], eb = ELS()[b];
        const sube = E.comparar(prop, a, b) === b;
        const avanza = eb.z > ea.z;   // período: hacia la derecha; grupo: hacia abajo
        const causaP = s => 'la carga nuclear efectiva ' + (s ? 'aumenta' : 'disminuye');
        const causaG = s => 'el número de niveles de energía ' + (s ? 'aumenta' : 'disminuye');
        const causaV = tr.tipo === 'periodo' ? causaP(avanza) : causaG(avanza);
        const otra = tr.tipo === 'periodo' ? causaG(avanza) : causaP(avanza);
        const cap1 = x => cap(x);
        const f = (c, e) => cap1(c) + ', así que ' + e + '.';
        const misOtra = tr.tipo === 'periodo' ? 'u2-periodo-mas-capas' : 'u2-carga-nuclear-total';
        const wr = [
          { t: f(causaV, efecto(prop, !sube)), mis: 'e-tendencia-invertida' },
          { t: f(otra, efecto(prop, sube)), mis: misOtra },
          { t: f(otra, efecto(prop, !sube)), mis: misOtra },
          { t: 'Ni la carga nuclear efectiva ni el número de niveles de energía cambian, así que ' + efecto(prop, sube).replace(/ (aumenta|disminuye)$/, ' se mantiene igual') + '.', mis: null }
        ];
        const wrWhy = [{ t: tr.tipo === 'periodo' ? PORQUE_TIPO.grupo : PORQUE_TIPO.periodo, mis: tr.tipo === 'periodo' ? 'u2-periodo-mas-capas' : 'u2-carga-nuclear-total' },
          { t: 'Porque cambia la masa atómica y los átomos más pesados atraen más.', mis: null }, { t: 'Porque cambia el número de neutrones del núcleo.', mis: null }];
        return K.tt(R, {
          q: 'Los elementos ' + nomce(a) + ' y ' + nomce(b) + ' están en el mismo ' + tr.lab + '. ¿Qué ocurre con ' + EFEC[prop][0] + ' al pasar del ' + nombre(a) + ' al ' + nombre(b) + '?',
          ok: f(causaV, efecto(prop, sube)), wr,
          why: { ok: PORQUE_TIPO[tr.tipo], wr: wrWhy },
          sol: sol({ idea: tr.tipo === 'periodo' ? 'En un período los electrones nuevos entran en la misma capa: lo que cambia es la carga nuclear efectiva.' : 'En un grupo cada fila agrega un nivel de energía: lo que cambia es la distancia al núcleo.',
            pasos: [['\\ce{' + a + '}\\ \\to\\ \\ce{' + b + '}:\\ ' + txt(tr.tipo === 'periodo' ? (avanza ? 'hacia la derecha' : 'hacia la izquierda') : (avanza ? 'hacia abajo' : 'hacia arriba'))], [txt(cap(causaV))], [txt(cap(efecto(prop, sube)))]],
            res: txt(cap(efecto(prop, sube))), verif: 'Datos del catálogo: ' + D(PROPSIMB[prop] ? PROPSIMB[prop] + '(\\ce{' + a + '}) = ' + numProp(prop, a) + ',\\ ' + PROPSIMB[prop] + '(\\ce{' + b + '}) = ' + numProp(prop, b) : '\\text{carácter metálico}') + '.' }),
          key: 'u2-zef|' + tr.lab + '|' + prop + '|' + a + '|' + b, especies: [a, b]
        });
      } },

    // 4 · d1 · mayor o menor energía de ionización
    { d: 1, kind: 'concepto', tipo: 'Mayor o menor energía de ionización (dos niveles)', micro: 'mc-en',
      gen: R => { const s = pick(R, ['mayor', 'menor']); return conceptoUnoVsCuatro(R, 'ei1', s, true, 'u2-ei', ok => '¿Cuál de los siguientes átomos necesita ' + (s === 'mayor' ? 'más' : 'menos') + ' energía para perder su primer electrón (' + SENT.ei1[s] + ')?'); } },

    // 5 · d2 · electronegatividad o carácter metálico (cualquier posición)
    { d: 2, kind: 'concepto', tipo: 'Electronegatividad o carácter metálico (dos niveles)', micro: 'mc-en',
      gen: R => {
        const prop = pick(R, ['en', 'metalico']), s = pick(R, ['mayor', 'menor']);
        const q = prop === 'en' ? '¿Cuál de los siguientes elementos es ' + (s === 'mayor' ? 'el más' : 'el menos') + ' electronegativo?'
          : '¿Cuál de los siguientes elementos es ' + (s === 'mayor' ? 'el más' : 'el menos') + ' metálico?';
        return conceptoUnoVsCuatro(R, prop, s, false, 'u2-en2', () => q);
      } },

    // 6 · d2 · ion y su átomo
    { d: 2, kind: 'concepto', tipo: 'Radio de un ion frente al de su átomo (dos niveles)', micro: 'mc-en',
      gen: R => {
        const iones = ionesRI().filter(i => { const el = i.match(/^[A-Z][a-z]?/)[0]; return ELS()[el].radio != null; });
        const ion = pick(R, iones), el = ion.match(/^[A-Z][a-z]?/)[0], cat = /\+$/.test(ion);
        const rel = (i, a, menor) => 'El radio del ' + ce(i) + ' es ' + (menor ? 'menor' : 'mayor') + ' que el de su átomo ' + ce(a) + '.';
        const ok = rel(ion, el, cat);
        const otros = K.pickN(R, iones.filter(i => i !== ion && i.match(/^[A-Z][a-z]?/)[0] !== el), 2);
        const cm = i => /\+$/.test(i);
        const elOf = i => i.match(/^[A-Z][a-z]?/)[0];
        const wr = [
          { t: rel(ion, el, !cat), mis: cat ? 'm-cation-mas-grande' : 'u2-anion-menor' },
          { t: 'El radio del ' + ce(ion) + ' es igual al de su átomo ' + ce(el) + ', porque el núcleo no cambia.', mis: 'u2-radio-ion-igual' },
          { t: rel(otros[0], elOf(otros[0]), !cm(otros[0])), mis: cm(otros[0]) ? 'm-cation-mas-grande' : 'u2-anion-menor' },
          { t: rel(otros[1], elOf(otros[1]), !cm(otros[1])), mis: cm(otros[1]) ? 'm-cation-mas-grande' : 'u2-anion-menor' }
        ];
        const rc = 'Porque al perder electrones la misma carga nuclear atrae a menos electrones, y suele desaparecer la capa más externa.';
        const ra = 'Porque al ganar electrones aumenta la repulsión entre ellos y la misma carga nuclear los retiene peor.';
        const rv = cat ? 'Porque al perder electrones aumenta la repulsión entre los que quedan.' : 'Porque al ganar electrones el núcleo los atrae con más fuerza.';
        return K.tt(R, {
          q: '¿Cuál de las siguientes afirmaciones sobre el tamaño de los iones es correcta?', ok, wr,
          why: { ok: cat ? rc : ra, wr: [{ t: rv, mis: cat ? 'm-cation-mas-grande' : 'u2-anion-menor' }, { t: 'Porque el ion y su átomo tienen el mismo número de protones y por eso el mismo tamaño.', mis: 'u2-radio-ion-igual' }, { t: 'Porque la masa del ion cambia al cambiar sus electrones.', mis: null }] },
          sol: sol({ idea: 'Un catión es menor que su átomo y un anión es mayor.', pasos: [[ '\\ce{' + el + '}\\ \\to\\ \\ce{' + ion + '}:\\ ' + txt(cat ? 'pierde electrones' : 'gana electrones')], [txt('r(ion) ' + (cat ? '<' : '>') + ' r(átomo)')]],
            res: txt('El ion es ' + (cat ? 'menor' : 'mayor') + ' que su átomo'), verif: D('r(\\ce{' + ion + '}) = ' + num(E.valor('radioIonico', ion), 0) + '\\un{pm}' + ',\\ r(\\ce{' + el + '}) = ' + num(E.valor('radio', el), 0) + '\\un{pm}') + '.' }),
          key: 'u2-ion-atomo|' + ion + '|' + otros.slice().sort().join(','), especies: [ion, el].concat(otros, otros.map(elOf))
        });
      } },

    // 7 · d2 · ordenar elementos por una propiedad
    { d: 2, kind: 'problema', tipo: 'Ordenar elementos por una propiedad periódica', micro: 'mc-en',
      gen: R => {
        const prop = pick(R, ['radio', 'ei1', 'en', 'metalico']);
        let k = 4, cl = cliques(prop, 4);
        if (!cl.length) { k = 3; cl = cliques(prop, 3); }
        const items = pick(R, cl), asc = ordenAsc(prop, items), desc = R.int(0, 1) === 1, ord = desc ? asc.slice().reverse() : asc;
        const wr = ordenesMal(ord).map(m => ({ t: cadenaOrden(m.p, desc), mis: null }));
        wr[0].mis = 'e-tendencia-invertida';
        const pn = prop === 'radio' ? 'radio atómico' : prop === 'ei1' ? 'primera energía de ionización' : prop === 'en' ? 'electronegatividad' : 'carácter metálico';
        const q = 'Ordena los siguientes elementos ' + (desc ? 'de mayor a menor' : 'de menor a mayor') + ' según su ' + pn + ': ' + K.shuf(R, items).map(ce).join(', ') + '.';
        return K.tt(R, {
          kind: 'problema', q,
          ok: cadenaOrden(ord, desc), wr,
          sol: sol({ idea: 'Ubica cada elemento y aplica la flecha de ' + PROPN[prop] + ' (' + (prop === 'radio' || prop === 'metalico' ? 'crece hacia abajo y hacia la izquierda' : 'crece hacia arriba y hacia la derecha') + ').',
            pasos: [items.map(s => '\\ce{' + s + '}:\\ ' + txt('período ') + ELS()[s].periodo + ',\\ ' + txt('grupo ') + ELS()[s].grupo)].concat([[txt('Orden: ') + ord.map(s => '\\ce{' + s + '}').join(desc ? ' > ' : ' < ')]]),
            res: ord.map(s => '\\ce{' + s + '}').join(desc ? ' > ' : ' < '), verif: 'El primero y el último del orden están en los extremos de la tendencia.' }),
          key: 'u2-ord|' + prop + '|' + items.slice().sort().join(',') + '|' + (desc ? 'd' : 'a'), especies: items,
          verif: { f: 'comparar', args: [prop, items[0], items[1]], res: E.comparar(prop, items[0], items[1]) }
        });
      } },

    // 8 · d2 · ordenar radios de iones (serie isoelectrónica o mezcla)
    { d: 2, kind: 'problema', tipo: 'Ordenar radios de iones y átomos', micro: 'mc-en',
      gen: R => {
        const iones = ionesRI();
        const iso = R.int(0, 9) < 6;
        let items;
        if (iso) {
          const g = {};
          iones.forEach(i => { (g[E.electrones(i)] = g[E.electrones(i)] || []).push(i); });
          const gs = Object.keys(g).filter(e => g[e].length >= 3);
          const grp = g[pick(R, gs)];
          items = K.pickN(R, grp, Math.min(grp.length, R.int(3, 4)));
        } else {
          const cl = cliques('radioIonico', 3, soloIonOAtomo);
          items = pick(R, cl);
        }
        if (!items.every((a, i) => items.every((b, j) => i === j || E.coincide('radioIonico', a, b)))) return null;
        const asc = items.slice().sort((a, b) => E.valor('radioIonico', a) - E.valor('radioIonico', b));
        const desc = R.int(0, 1) === 1, ord = desc ? asc.slice().reverse() : asc;
        const isoReal = new Set(items.map(i => E.electrones(i))).size === 1;
        const wr = ordenesMal(ord).map(m => ({ t: cadenaOrden(m.p, desc), mis: null }));
        wr[0].mis = isoReal ? 'u2-iso-mas-protones-mas-grande' : 'e-tendencia-invertida';
        const lineas = items.map(s => { const sp = E.especie(s); return ['\\ce{' + s + '}:\\ Z = ' + sp.z + ',\\ ' + txt('electrones: ') + sp.electrones]; });
        return K.tt(R, {
          kind: 'problema',
          q: 'Ordena las siguientes especies ' + (desc ? 'de mayor a menor' : 'de menor a mayor') + ' radio: ' + K.shuf(R, items).map(ce).join(', ') + '.',
          ok: cadenaOrden(ord, desc), wr,
          sol: sol({ idea: isoReal ? 'Todas tienen el mismo número de electrones (son isoelectrónicas): el radio es menor cuanto más protones tiene el núcleo.' : 'El catión es menor que su átomo, el anión es mayor, y en un grupo el radio crece hacia abajo.',
            pasos: [lineas.map(x => x[0])].concat([[txt('Orden: ') + ord.map(s => '\\ce{' + s + '}').join(desc ? ' > ' : ' < ')]]),
            res: ord.map(s => '\\ce{' + s + '}').join(desc ? ' > ' : ' < '), verif: 'Radios (pm): ' + ord.map(s => D('\\ce{' + s + '}\\ ' + num(E.valor('radioIonico', s), 0))).join('; ') + '.' }),
          key: 'u2-ordion|' + items.slice().sort().join(',') + '|' + (desc ? 'd' : 'a'), especies: items.concat(items.map(i => i.match(/^[A-Z][a-z]?/)[0])),
          verif: { f: 'comparar', args: ['radioIonico', items[0], items[1]], res: E.comparar('radioIonico', items[0], items[1]) }
        });
      } },

    // 9 · d2 · gráfica de tendencia: ¿qué afirmación la describe?
    { d: 2, kind: 'grafica', tipo: 'Interpretar una gráfica de tendencia', micro: 'mc-en',
      gen: R => {
        const GR = [
          { prop: 'radio', tr: 0 }, { prop: 'radio', tr: 1 }, { prop: 'en', tr: 0 }, { prop: 'en', tr: 1 }, { prop: 'radio', tr: 3 }, { prop: 'radio', tr: 4 }, { prop: 'radio', tr: 5 },
          { prop: 'ei1', tr: 3 }, { prop: 'ei1', tr: 4 }, { prop: 'ei1', tr: 5 }, { prop: 'ei1', tr: 7 }, { prop: 'en', tr: 3 }, { prop: 'en', tr: 5 }, { prop: 'iso', tr: -1 }
        ];
        const g = pick(R, GR);
        let ids, tipo, lab, prop = g.prop;
        if (prop === 'iso') { prop = 'radioIonico'; tipo = 'iso'; lab = 'especies con 10 electrones'; ids = K.shuf(R, ['O^2-', 'F^-', 'Na^+', 'Mg^2+', 'Al^3+']).slice(0, R.int(4, 5)).sort((a, b) => E.especie(a).z - E.especie(b).z); }
        else { const tr = TRAMOS[g.tr]; tipo = tr.tipo; lab = tr.lab; const n = tr.ids.length; const k = R.int(Math.min(4, n), n); const ini = R.int(0, n - k); ids = tr.ids.slice(ini, ini + k); }
        if (prop === 'en') ids = ids.filter(s => ELS()[s].en != null);
        const vals = ids.map(s => E.valor(prop, s));
        if (ids.length < 4 || vals.some(v => v == null)) return null;
        const dec = vals[vals.length - 1] < vals[0];
        if (!vals.every((v, i) => i === 0 || (dec ? v < vals[i - 1] : v > vals[i - 1]))) return null;
        const nombreP = prop === 'radioIonico' ? 'radio' : PROPN[prop];
        const det = { radio: 'el radio atómico', ei1: 'la energía de ionización', en: 'la electronegatividad', radioIonico: 'el radio' }[prop];
        const mov = tipo === 'periodo' ? 'al avanzar de izquierda a derecha en el período' : tipo === 'grupo' ? 'al bajar en el grupo' : 'al aumentar el número atómico';
        const cT = { periodo: 'porque aumenta la carga nuclear efectiva y atrae con más fuerza a los electrones externos', grupo: 'porque cada elemento tiene un nivel de energía más y los electrones externos quedan más lejos del núcleo', iso: 'porque, con el mismo número de electrones, hay más protones que atraen a la nube' };
        const cW = { periodo: cT.grupo, grupo: cT.periodo, iso: 'porque cada especie tiene un nivel de energía más' };
        const misW = { periodo: 'u2-periodo-mas-capas', grupo: null, iso: null };
        const afirma = (dd, c) => cap(det) + ' ' + (dd ? 'disminuye' : 'aumenta') + ' ' + mov + ', ' + c + '.';
        const wr = [
          { t: afirma(dec, cW[tipo]), mis: misW[tipo] },
          { t: afirma(!dec, cT[tipo]), mis: tipo === 'iso' ? 'u2-iso-mas-protones-mas-grande' : 'e-tendencia-invertida' },
          { t: afirma(!dec, cW[tipo]), mis: tipo === 'iso' ? 'u2-iso-mas-protones-mas-grande' : 'e-tendencia-invertida' },
          { t: cap(det) + ' casi no cambia a lo largo de la serie, porque todos los elementos tienen propiedades parecidas.', mis: null }
        ];
        const fig = { kind: 'tendenciaGrafica', prop, elementos: ids, valores: R.int(0, 1) === 1 };
        const fin = ids[ids.length - 1], ini2 = ids[0];
        return K.rep(R, {
          q: 'La gráfica muestra ' + det + ' de ' + (tipo === 'iso' ? 'varias especies isoelectrónicas' : 'los elementos del ' + lab) + '. ¿Qué afirmación describe correctamente la tendencia y su causa?',
          ok: afirma(dec, cT[tipo]), wr, fig,
          sol: sol({ idea: 'Compara el primer y el último punto de la gráfica, y explica la tendencia con la carga nuclear efectiva (período), los niveles de energía (grupo) o los protones (isoelectrónicas).',
            pasos: [[txt('Primer punto: ') + '\\ce{' + ini2 + '}\\ ' + num(vals[0], prop === 'en' ? 1 : 0)], [txt('Último punto: ') + '\\ce{' + fin + '}\\ ' + num(vals[vals.length - 1], prop === 'en' ? 1 : 0)], [txt(cap(det) + (dec ? ' disminuye' : ' aumenta') + ' ' + mov)]],
            res: txt(cap(det) + (dec ? ' disminuye' : ' aumenta')), verif: 'Causa: ' + cT[tipo] + '.' }),
          key: 'u2-graf|' + prop + '|' + ids.join(',') + '|' + (fig.valores ? 1 : 0), especies: ids
        });
      } },

    // 10 · d2 · banco de afirmaciones sobre propiedades periódicas
    { d: 2, kind: 'concepto', tipo: 'Afirmaciones sobre propiedades periódicas (dos niveles)', micro: 'mc-en',
      gen: R => {
        const i = R.int(0, BANCO22.ciertas.length - 1), v = BANCO22.ciertas[i];
        const fs = K.pickN(R, BANCO22.falsas.map((f, j) => ({ f, j })), 4);
        return K.tt(R, {
          q: '¿Cuál de las siguientes afirmaciones sobre las propiedades periódicas es correcta?',
          ok: v.t, wr: fs.map(x => ({ t: x.f.t, mis: x.f.mis })), why: { ok: v.r, wr: v.rw },
          sol: sol({ idea: 'Aplica las tendencias: radio ↑ abajo y ← izquierda; $EI$, $EN$ ↑ arriba y → derecha; catión menor y anión mayor que su átomo.', pasos: [], res: txt('Afirmación correcta'), verif: 'La afirmación correcta es: «' + v.t + '» Razón: ' + v.r }),
          key: 'u2-banco|' + i + '|' + fs.map(x => x.j).sort().join('.')
        });
      } },

    // 11 · d2 · casillas A–E sin flechas
    { d: 2, kind: 'grafica', tipo: 'Comparar cinco casillas de la tabla', micro: 'mc-en',
      gen: R => casillasAE(R, pick(R, ['radio', 'ei1', 'en', 'metalico']), false, false, 'u2-casillas') },

    // 12 · d2 · energía para ionizar n mol (numérico)
    { d: 2, kind: 'problema', tipo: 'Energía para ionizar una cantidad de átomos', micro: 'mc-en',
      gen: R => {
        const el = pick(R, SIMB().filter(s => ELS()[s].ei1 != null));
        const ei = ELS()[el].ei1;
        const ns = [2, 3, 4, 5].concat(ei % 2 === 0 ? [0.5, 1.5] : []);
        const n = pick(R, ns), ans = Q.clean(ei * n);
        const dd = Number.isInteger(ans) ? 0 : 1;
        const dis = [{ v: ei, mis: 'u2-ei-sin-mol' }, { v: Q.clean(ei / n), mis: 'e-factor-invertido' }, { v: Q.clean(ans * 1000), mis: 'e-prefijo' }, { v: Q.clean(ans + ei) }, { v: Q.clean(Math.abs(ans - ei)) }].filter(x => x.v > 0 && Math.abs(x.v * Math.pow(10, dd) - Math.round(x.v * Math.pow(10, dd))) < 1e-9);
        return K.num(R, {
          q: 'La primera energía de ionización del ' + nomce(el) + ' es $' + num(ei, 0) + '\\un{kJ/mol}$. ¿Cuántos kJ se necesitan para quitar un electrón a cada átomo de $' + num(n, Number.isInteger(n) ? 0 : 1) + '\\un{mol}$ de ' + nombre(el) + ' gaseoso?',
          ans, u: 'kJ', d: dd, dis,
          sol: sol({ datos: ['EI_{1}(\\ce{' + el + '}) = ' + num(ei, 0) + '\\un{kJ/mol}', 'n = ' + num(n, Number.isInteger(n) ? 0 : 1) + '\\un{mol}'], piden: 'La energía total para quitar un electrón a cada átomo.',
            idea: 'La energía de ionización está dada por mol de átomos: se multiplica por los moles.',
            pasos: [['E = n \\times EI_{1} = ' + num(n, Number.isInteger(n) ? 0 : 1) + '\\un{mol} \\times ' + num(ei, 0) + '\\un{kJ/mol} = ' + num(ans, dd) + '\\un{kJ}']], res: 'E = ' + num(ans, dd) + '\\un{kJ}',
            verif: 'Si hay más moles que $1$, la energía total debe ser mayor que la de un mol.' }),
          key: 'u2-enmol|' + el + '|' + n, especies: [el], verif: { f: 'valor', args: ['ei1', el], res: ei }
        });
      } },

    // 13 · d3 · tres elementos descritos por su configuración
    { d: 3, kind: 'pasos', tipo: 'Ordenar tres elementos dados por su configuración', micro: 'mc-config',
      gen: R => plantillaOrdenTres(R, 'cfg') },

    // 14 · d3 · tres elementos descritos por su número atómico
    { d: 3, kind: 'pasos', tipo: 'Ordenar tres elementos dados por su número atómico', micro: 'mc-config',
      gen: R => plantillaOrdenTres(R, 'z') },

    // 15 · d3 · energía a partir de una masa (ionización o afinidad)
    { d: 3, kind: 'pasos', tipo: 'Energía de ionización o afinidad a partir de una masa', micro: 'mc-en',
      gen: R => {
        const tipo = R.int(0, 1) === 0 ? 'ei' : 'ae';
        let el, n, prop, dato;
        if (tipo === 'ei') {
          el = pick(R, SIMB().filter(s => ELS()[s].ei1 != null && Number.isInteger(Q.masaMolar(s)) && s !== 'He' && s !== 'H'));
          n = pick(R, [0.5, 1.5, 2, 2.5, 4]); prop = 'ei1'; dato = ELS()[el].ei1;
        } else { el = pick(R, ['F', 'Cl', 'Br', 'I']); n = pick(R, [2, 3, 4]); prop = 'ae'; dato = ELS()[el].ae; }
        const M = Q.masaMolar(el), m = Q.clean(n * M), ans = Q.clean(n * dato);
        const dd = Number.isInteger(ans) ? 0 : 1;
        const bien = x => x > 0 && Math.abs(x * Math.pow(10, dd) - Math.round(x * Math.pow(10, dd))) < 1e-9;
        const dis = [{ v: Q.clean(m * dato), mis: 'u2-ei-sin-mol' }, { v: Q.clean(dato / n), mis: 'e-factor-invertido' }, { v: Q.clean(dato * M), mis: 'e-masa-molar-subindice' }, { v: Q.clean(ans / 1000), mis: 'e-prefijo' }].filter(x => bien(x.v));
        const dm = Number.isInteger(m) ? 0 : 1, dn = Number.isInteger(n) ? 0 : 1;
        const qEI = 'La primera energía de ionización del ' + nomce(el) + ' es $' + num(dato, 0) + '\\un{kJ/mol}$. Una muestra de $' + num(m, dm) + '\\un{g}$ de ' + nombre(el) + ' gaseoso se ioniza quitando un electrón a cada átomo. ¿Cuántos kJ se necesitan?';
        const qAE = 'La afinidad electrónica del ' + nomce(el) + ' es $' + num(dato, 0) + '\\un{kJ/mol}$ (energía que se libera al captar un electrón). Una muestra de $' + num(m, dm) + '\\un{g}$ de ' + nombre(el) + ' gaseoso capta un electrón por cada átomo. ¿Cuántos kJ se liberan?';
        return K.num(R, {
          kind: 'pasos', q: tipo === 'ei' ? qEI : qAE, ans, u: 'kJ', d: dd, dis, masas: [el], conv: tipo === 'ae' ? 'La afinidad electrónica es positiva cuando el átomo libera energía.' : undefined,
          sol: sol({ datos: [(tipo === 'ei' ? 'EI_{1}' : 'AE') + ' = ' + num(dato, 0) + '\\un{kJ/mol}', 'm = ' + num(m, dm) + '\\un{g}', 'M = ' + num(M, Number.isInteger(M) ? 0 : 1) + '\\un{g/mol}'],
            piden: tipo === 'ei' ? 'La energía necesaria para ionizar la muestra.' : 'La energía liberada al captar los electrones.',
            idea: 'Primero se pasa la masa a moles y después se multiplica por la energía por mol.',
            pasos: [['n = \\dfrac{m}{M} = \\dfrac{' + num(m, dm) + '\\un{g}}{' + num(M, Number.isInteger(M) ? 0 : 1) + '\\un{g/mol}} = ' + num(n, dn) + '\\un{mol}'], ['E = n \\times ' + (tipo === 'ei' ? 'EI_{1}' : 'AE') + ' = ' + num(n, dn) + '\\un{mol} \\times ' + num(dato, 0) + '\\un{kJ/mol} = ' + num(ans, dd) + '\\un{kJ}']],
            res: 'E = ' + num(ans, dd) + '\\un{kJ}', verif: 'La muestra tiene ' + num(n, dn) + ' mol; la energía crece proporcionalmente con los moles.' }),
          key: 'u2-enmasa|' + tipo + '|' + el + '|' + n, especies: [el], verif: { f: 'valor', args: [prop, el], res: dato }
        });
      } },

    // 16 · d3 · afinidad electrónica (comparación didáctica dentro de un período)
    { d: 3, kind: 'concepto', tipo: 'Afinidad electrónica dentro de un período (dos niveles)', micro: 'mc-en',
      gen: R => {
        const s = pick(R, ['mayor', 'menor']);
        const sel = unoVsCuatro(R, 'ae', s, true);
        if (!sel) return null;
        const todos = [sel.ok].concat(sel.otros);
        const rzOk = s === 'mayor' ? 'Está más a la derecha en el período: su carga nuclear efectiva es mayor y libera más energía al captar un electrón.' : 'Está más a la izquierda en el período: su carga nuclear efectiva es menor y libera menos energía al captar un electrón.';
        const rzWr = [{ t: s === 'mayor' ? 'Está más a la izquierda en el período: libera más energía al captar un electrón.' : 'Está más a la derecha en el período: libera menos energía al captar un electrón.', mis: 'e-tendencia-invertida' },
          { t: 'Tiene más niveles de energía ocupados que los demás elementos del período.', mis: 'u2-periodo-mas-capas' }, { t: 'Es el que menos energía necesita para perder un electrón, así que es el que más energía libera al ganarlo.', mis: 'u2-ae-igual-ei' }, { t: 'Los gases nobles liberan siempre la mayor energía al captar un electrón.', mis: null }];
        const vs = sel.otros.map(o => ({ o, v: ELS()[o].ae })).sort((a, b) => s === 'mayor' ? a.v - b.v : b.v - a.v);
        return K.tt(R, {
          q: '¿Cuál de los siguientes átomos libera ' + (s === 'mayor' ? 'más' : 'menos') + ' energía al captar un electrón (' + (s === 'mayor' ? 'mayor' : 'menor') + ' afinidad electrónica)?',
          ok: ce(sel.ok), wr: sel.otros.map(o => ({ t: ce(o), mis: o === vs[0].o ? 'e-tendencia-invertida' : null })),
          why: { ok: rzOk, wr: rzWr }, conv: 'La afinidad electrónica es positiva cuando el átomo libera energía. Es una tendencia general: se comparan solo elementos del mismo período.',
          sol: sol({ idea: 'En un período la afinidad electrónica crece, en general, hacia la derecha, con los halógenos en el máximo.',
            pasos: [todos.map(x => '\\ce{' + x + '}:\\ ' + txt('período ') + ELS()[x].periodo + ',\\ ' + txt('grupo ') + ELS()[x].grupo + ',\\ AE = ' + num(ELS()[x].ae, 0) + '\\un{kJ/mol}')], res: '\\ce{' + sel.ok + '}',
            verif: 'Es el ' + nomce(sel.ok) + ': ' + D('AE = ' + num(ELS()[sel.ok].ae, 0) + '\\un{kJ/mol}') + '.' }),
          key: 'u2-ae|' + s + '|' + sel.ok + '|' + sel.otros.slice().sort().join(','), especies: todos, verif: { f: 'comparar', args: ['ae', sel.ok, sel.otros[0]], res: E.comparar('ae', sel.ok, sel.otros[0]) }
        });
      } }
  ];
  function soloIonOAtomo(n) { return true; }
})();
