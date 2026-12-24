/* Rumbo · Página Formulario: las fichas de todas las materias en un solo lugar.
 *   #/formulario                 elige la materia (recuerda la última)
 *   #/formulario/<materia>       fis, qui, len o mat
 *   #/formulario/<subtema>       abre la materia de ese subtema con sus fichas a la vista
 * Las fichas se dibujan al abrirlas, no todas juntas: con cientos de fichas, dibujarlas de una vez trababa el celular.
 * Fichas: mat-fichas.js y *-guia-*.js (RUMBO_GUIA.fichas). Dibujo de cada ficha: RMAT.ficha (mat-expl.js).
 */
(window.RUMBO_PLUGINS = window.RUMBO_PLUGINS || []).push(function (A) {
  'use strict';
  const M = window.RMAT, G = window.RUMBO_GUIA;
  if (!M || !M.ficha || !G) return;
  const FI = G.fichas, TOP = A.TOPIC, esc = A.esc, KEY = 'rumbo-formulario';
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const txtDe = f => norm([f.t, f.que, f.cuando, (f.claves || []).join(' ')].join(' ').replace(/\\[a-z]+|[${}]/gi, ' '));
  const nombre = t => (TOP[t] ? `${TOP[t].codigo ? TOP[t].codigo + ' ' : ''}${TOP[t].title}` : t);
  const orden = {}; (window.RUMBO_SUBJECTS || []).forEach(s => (s.topics || []).forEach((t, i) => { orden[t.id] = i; }));
  const leer = () => { try { return localStorage.getItem(KEY); } catch (_) { return null; } };
  const guardar = v => { try { localStorage.setItem(KEY, v); } catch (_) { /* sin almacenamiento */ } };
  const n = (k, a, b) => `${k} ${k === 1 ? a : b}`;

  A.routes.formulario = function (arg) {
    const mats = A.SUBJECTS ? A.SUBJECTS.filter(s => Object.values(FI).some(f => f.subj === s.id)) : (window.RUMBO_SUBJECTS || []).filter(s => Object.values(FI).some(f => f.subj === s.id));
    const tema0 = arg && TOP[arg] ? arg : null;
    let sid = tema0 ? TOP[tema0].subj : mats.some(s => s.id === arg) ? arg : leer();
    if (!mats.some(s => s.id === sid)) sid = mats[0].id;
    let q0 = '';
    const fbs = A.S.explFb || {}, perd = Object.keys(fbs).map(k => ({ k, n: Object.values(fbs[k].pasos).reduce((a, b) => a + b, 0), p: fbs[k].pasos })).filter(x => x.n).sort((a, b) => b.n - a.n);
    const deTema = id => { const q = A.Q && A.Q[id]; return q && TOP[q.topic] ? nombre(q.topic) : id; };
    // Solo se nombran las materias que ya tienen fichas.
    const de = mats.length === (A.SUBJECTS || window.RUMBO_SUBJECTS).length ? 'todas las materias' : mats.map(s => s.name).join(', ').replace(/, ([^,]*)$/, ' y $1');
    A.setView(`<h1>Formulario</h1><p class="sub">Fórmulas, reglas y métodos de ${de}. Toca una ficha para ver qué es, cuándo se usa, los pasos y un ejemplo.</p>
      <div class="fm-mats" role="group" aria-label="Materia"${mats.length < 2 ? ' hidden' : ''}>${mats.map(s => `<button type="button" class="btn fm-mat" data-mat="${s.id}" aria-pressed="false">${A.sw(s)}${esc(s.name)}</button>`).join('')}</div>
      <div class="card fm-filtros"><label class="fm-l">${mats.length > 1 ? 'Buscar en todas las materias' : 'Buscar una ficha'} <input id="fmq" type="search" placeholder="${mats.length > 1 ? 'Por ejemplo: fuerza, mol, coma' : 'Por ejemplo: porcentaje'}" autocomplete="off"></label>
      <label class="fm-l">Examen <select id="fme"><option value="">Los dos</option><option value="EPN">EPN</option><option value="PAA">USFQ (PAA)</option></select></label></div>
      <p class="small muted" id="fmn" role="status"></p><div id="fml"></div>
      ${perd.length ? `<details class="card"><summary><b>Explicaciones donde te perdiste</b></summary><ul>${perd.map(x => `<li>${esc(deTema(x.k))}: ${Object.keys(x.p).map(p => `paso ${esc(p)} (${x.p[p]})`).join(', ')}</li>`).join('')}</ul></details>` : ''}`);
    const $ = i => document.getElementById(i), box = $('fml');
    const item = id => `<details class="fm-it" data-id="${esc(id)}"><summary>${M.xtxt(FI[id].t)}</summary><div class="fm-cuerpo"></div></details>`;
    function abre(d) {
      const c = d.querySelector('.fm-cuerpo');
      if (d.open && c && !c.firstChild) c.innerHTML = M.ficha(d.dataset.id, 'fm-' + d.dataset.id, true);
    }
    // El evento toggle no sube por el árbol: se escucha en la fase de captura.
    box.addEventListener('toggle', ev => { if (ev.target.classList && ev.target.classList.contains('fm-it')) abre(ev.target); }, true);
    function draw() {
      const q = norm($('fmq').value.trim()), x = $('fme').value;
      const ids = Object.keys(FI).filter(i => { const f = FI[i]; return (q || f.subj === sid) && (!x || f.exam === x || f.exam === 'AMBOS') && (!q || q.split(/\s+/).every(w => txtDe(f).includes(w))); });
      const grupos = {}; ids.forEach(i => { (grupos[FI[i].tema] = grupos[FI[i].tema] || []).push(i); });
      const temas = Object.keys(grupos).sort((a, b) => mats.findIndex(s => s.id === (TOP[a] || {}).subj) - mats.findIndex(s => s.id === (TOP[b] || {}).subj) || (orden[a] || 0) - (orden[b] || 0));
      A.app().querySelectorAll('[data-mat]').forEach(b => { const on = !q && b.dataset.mat === sid; b.classList.toggle('primary', on); b.setAttribute('aria-pressed', String(on)); });
      $('fmn').textContent = q ? `${n(ids.length, 'ficha', 'fichas')} con «${$('fmq').value.trim()}»` : n(ids.length, 'ficha', 'fichas');
      box.innerHTML = temas.map(t => `<details class="card fm-tema" ${q || temas.length === 1 || t === tema0 ? 'open' : ''} id="fmt-${esc(t)}"><summary><b>${esc(nombre(t))}</b> <span class="small muted fm-n">· ${n(grupos[t].length, 'ficha', 'fichas')}${q && TOP[t] ? ' · ' + esc((mats.find(s => s.id === TOP[t].subj) || {}).name || '') : ''}</span></summary>${grupos[t].map(item).join('')}</details>`).join('')
        || '<div class="card empty">No hay fichas con esa búsqueda. Prueba con otra palabra.</div>';
    }
    $('fmq').addEventListener('input', () => { if ($('fmq').value !== q0) { q0 = $('fmq').value; draw(); } });
    $('fme').addEventListener('input', draw);
    A.app().querySelectorAll('[data-mat]').forEach(b => b.addEventListener('click', () => { sid = b.dataset.mat; guardar(sid); $('fmq').value = ''; q0 = ''; draw(); }));
    guardar(sid); draw();
    if (tema0) { const e = $('fmt-' + tema0); if (e) e.scrollIntoView({ block: 'start' }); }
  };
});
