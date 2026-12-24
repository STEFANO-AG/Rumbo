/* Rumbo · Explicaciones de Física, Química y Lenguaje con el mismo formato que Matemática (window.RMAT.explCurso).
 *
 * Los ejercicios de estas materias ya traen su solución calculada (sol: datos, principio, pasos en TeX, resultado y
 * verificación). Aquí se muestra con el formato de la guía: Qué piden → Método con su ficha → pasos, cada uno con su
 * «¿Por qué?» plegado → Respuesta → Comprobación → «Si elegiste…». Lo que falta se escribe aparte, en los archivos
 * *-guia-*.js (RUMBO_GUIA.expl), con el id de la plantilla:
 *
 *   'f21-1': {
 *     piden: 'La aceleración de la caja.',
 *     f: 'segunda-ley',                      // ficha del Formulario
 *     metodo: 'Una frase de por qué ese método sirve aquí.',      // sin ella se usa el principio de la solución
 *     pasos: [ { t: 'Suma las fuerzas con su signo.', por: ['¿Pregunta concreta?', 'Respuesta.'] }, … ],
 *     truco: 'Estrategia de examen o truco para recordar.',
 *     si: { 'vec-suma': 'Sumaste… Pero…' }   // por el error típico (mis) de la opción; sin él se usa la idea a corregir
 *   }
 *   pasos[i] acompaña al bloque i de la solución (Física: cada elemento de sol.pasos; Química: ecuación, masas molares,
 *   cadenas de factores, tabla I/C/F y pasos, en el orden en que se ven). Si sobran pasos, se muestran sin fórmula.
 *   Si una plantilla cambia de forma según el caso, la entrada puede ser una función: q => ({ piden, … }) con
 *   q = la pregunta ya armada (q.s, q.q, q.key, q.o, q.c).
 * Va después de mat-expl.js. RMAT.explPartes(q) es la parte pura que usa pruebas/cursos-verificar.js.
 */
(function (W) {
  'use strict';
  const L = W.RFIS, M = W.RMAT, G = W.RUMBO_GUIA;
  if (!L || !M || !M.expl || !G) { console.error('Rumbo: expl-cursos.js necesita fis-motor.js, mat-motor.js, guia.js y mat-expl.js antes en index.html.'); return; }
  const SIDS = new Set(['fis', 'qui', 'len']);
  const sujeto = sid => (W.RUMBO_SUBJECTS || []).find(s => s.id === sid) || {};
  const POR_BLOQUE = {
    formula: ['Escribe la ley con letras.', ['¿Por qué primero con letras?', 'Así ves qué falta y puedes despejar sin arrastrar números. También es más fácil encontrar un error.']],
    despeje: ['Deja sola la incógnita.', ['¿Qué se puede hacer para dejarla sola?', 'La misma operación en los dos lados. La igualdad es una balanza: si haces lo mismo a los dos lados, sigue en equilibrio.']],
    numeros: ['Reemplaza los datos con sus unidades.', ['¿Para qué escribir las unidades?', 'Porque te avisan de los errores. Si la unidad final no es la de lo que piden, algo salió mal en el camino.']],
    ecuacion: ['Escribe la ecuación balanceada.', ['¿Por qué tiene que estar balanceada?', 'Los átomos no se crean ni desaparecen. Los coeficientes dicen cuántas partículas de cada sustancia participan.']],
    masas: ['Calcula las masas molares que vas a usar.', ['¿Para qué sirve la masa molar?', 'Dice cuántos gramos pesa un mol. Es el puente entre los gramos, que se miden, y los moles, que se cuentan.']],
    cadena: ['Convierte con factores.', ['¿Por qué se multiplica por una fracción?', 'Arriba y abajo hay la misma cantidad, escrita en dos unidades. La fracción vale uno: cambia la unidad y no la cantidad.']],
    icf: ['Arma la tabla de inicio, cambio y final.', ['¿Por qué se trabaja en moles?', 'Los coeficientes de la ecuación son relaciones entre partículas. Por eso el cambio se calcula en moles y no en gramos.']],
    paso: ['', null], texto: ['', null]
  };
  function bloquesFis(s) {
    const P = s.pasos || [], n = P.length;
    return P.map((b, i) => ({ k: n > 1 && i === n - 1 ? 'numeros' : i === 0 ? 'formula' : 'despeje', h: L.pasos(b), tex: b }));
  }
  // Las partes de la explicación de una pregunta ya armada, o null si no aplica. Pura: sirve en node.
  function partes(q) {
    if (!q || !SIDS.has(q.subj) || !q.s) return null;
    const id = q.of || q.id, S = sujeto(q.subj), s = q.s, v2 = M.isExpl(s);
    const ti = q.inst && q.inst.tipo, de = k => G.tipos[q.subj + ':' + k];
    // De lo más preciso a lo más general: esta plantilla, este tipo en este subtema, el tipo, el subtema.
    let g = G.expl[id] || (ti && (de(q.topic + '/' + ti) || de(ti))) || de(q.topic) || null;
    const propio = !!g || v2;
    if (typeof g === 'function') { try { g = g(q); } catch (e) { console.error('Rumbo: explicación de ' + id, e); g = null; } }
    g = g || {};
    if (v2) return { e: Object.assign({ orden: 'general' }, s, { si: sis(q, S, Object.assign({}, g.si, s.si)) }), err: errs(q), propio, g, bloques: [] };
    const str = typeof s === 'string', conc = str || q.kind === 'concepto';
    const bl = q.lhtml ? [] : str ? [] : s.qsol ? (W.RQUI && W.RQUI.solBloques ? W.RQUI.solBloques(s) : []) : bloquesFis(s);
    const gp = g.pasos || [];
    const pasos = bl.map((b, i) => { const d = POR_BLOQUE[b.k] || ['', null], x = gp[i] || {}; return { t: x.t != null ? x.t : b.k === 'cadena' && b.t ? '' : d[0], h: b.h, por: x.por || d[1] || undefined, tex: b.tex, k: b.k }; })
      .concat(gp.slice(bl.length).map(x => ({ t: x.t, por: x.por })));
    const e = { v: 2, orden: 'general', tipo: conc ? 'concepto' : undefined, pasos };
    e.piden = g.piden || (!str && !q.lhtml && s.piden) || (!str && s.incog ? `El valor de $${s.incog}$.` : 'La opción que responde la pregunta.');
    const met = g.metodo || (!str && !q.lhtml ? s.principio || s.idea : '');
    if (met || g.f) e.metodo = { f: g.f, t: met || '' };
    if (!str && s.datos && s.datos.length) e.datosH = `<div class="sol-row"><b>Datos:</b><span class="sol-datos">${s.datos.map(d => `<span>${L.tex('$' + d + '$')}</span>`).join('')}</span></div>`;
    if (!str && s.fig) e.fig = s.fig;
    if (q.lhtml) { e.cuerpoH = String(s); e.resH = ''; }
    else if (str) e.cuerpoH = `<p class="xp-p"><b>Razonamiento:</b> ${M.xtxt(s)}</p>`;
    else if (s.res) e.cuerpoH = L.caja(s.res);
    if (!str && s.verif) e.comp = s.verif;
    if (g.truco) e.estrategia = { t: g.truco, n: g.trucoTitulo || 'Truco para el examen' };
    e.si = q.lhtml ? {} : sis(q, S, g.si);
    return { e, err: q.lhtml ? [] : errs(q), propio, g, bloques: bl };
  }
  const errs = q => (q.o || []).map((_, i) => (q.err && q.err[i]) || (q.mis && q.mis[i]) || null);
  // «Si elegiste…»: lo escrito para esta plantilla; si no hay, la idea a corregir o el error típico de la materia.
  function sis(q, S, si) {
    const out = {}, MIS = S.MIS || {}, ERR = S.ERR || {};
    errs(q).forEach(k => {
      if (!k || out[k]) return;
      const x = si && si[k];
      if (x) { out[k] = typeof x === 'string' ? { t: x } : Object.assign({}, x); return; }
      const m = MIS[k] || ERR[k]; if (!m) return;
      out[k] = { t: `${m.t}${/[.?!]$/.test(m.t) ? '' : '.'}${m.exp ? ' ' + m.exp : ''}`, gen: true };
    });
    return out;
  }
  M.explPartes = partes;
  M.explCurso = (q, sel, order) => {
    const p = partes(q); if (!p) return null;
    return M.expl(p.e, { o: q.lhtml ? [] : q.o, c: q.c, err: p.err, sel: q.lhtml ? null : typeof sel === 'number' ? sel : null, qid: q.id, order });
  };
  // ¿La explicación de esta pregunta ya dice qué pasó con la opción elegida? (entonces curso.js no repite la idea a corregir)
  M.conExpl = q => !!q && (M.isExpl(q.s) || (SIDS.has(q.subj) && !q.lhtml && !!q.s));
})(typeof window !== 'undefined' ? window : globalThis);
