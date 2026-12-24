/* Rumbo · Registro común de fichas, lecciones y explicaciones de todas las materias (window.RUMBO_GUIA).
 *
 * Matemática trae lo suyo en mat-fichas.js y data-mat.js. Física, Química y Lenguaje lo traen en sus archivos
 * *-guia-*.js, que llaman a:
 *   RUMBO_GUIA.add('fis', {
 *     fichas:    { 'id-ficha': { t, tema, exam, que, cuando, como, … } },   // mismo formato que mat-fichas.js, y además:
 *                                                                            // formula (TeX), tabla { cab, filas }, truco
 *     lecciones: { f21: [ { t, para, palabras, concreto, metodo, ejemplo2, error, fichas, ahora } ] },   // GUIA-EXPLICACIONES.md, §11
 *     expl:      { 'f21-1': { piden, f, metodo, pasos: [{ t, por: [pregunta, respuesta] }], truco, si } },  // §15: expl-cursos.js
 *     tipos:     { inferencia: { … } }                                       // Lenguaje: explicación por tipo de pregunta, o 'ln24/conclusion' si cambia en ese subtema
 *   });
 * Va después de mat-fichas.js y antes de mat-expl.js.
 */
(function (W) {
  'use strict';
  const G = W.RUMBO_GUIA = { fichas: {}, lecciones: {}, expl: {}, tipos: {}, avisos: [] };
  const aviso = m => { G.avisos.push(m); if (W.console) console.error('Rumbo · guía: ' + m); };
  G.add = (subj, o) => {
    ['fichas', 'lecciones', 'expl'].forEach(k => Object.keys(o[k] || {}).forEach(id => {
      if (G[k][id]) return aviso(`${k}: «${id}» ya existe (${subj}).`);
      G[k][id] = k === 'fichas' ? Object.assign({ subj }, o[k][id]) : o[k][id];
    }));
    Object.keys(o.tipos || {}).forEach(id => {
      if (G.tipos[subj + ':' + id]) return aviso(`tipos: «${id}» ya existe (${subj}).`);
      G.tipos[subj + ':' + id] = o.tipos[id];
    });
  };
  if (W.RUMBO_FICHAS_MAT) G.add('mat', { fichas: W.RUMBO_FICHAS_MAT });
})(typeof window !== 'undefined' ? window : globalThis);
