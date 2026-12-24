// Revisa el banco de textos: palabras según longitud, legibilidad, preguntas por texto, subtemas, etiquetas y posición de la clave.
global.window = global; global.__rlenSilencio = true;
const fs = require('fs'), path = require('path'), vm = require('vm'); const SRC = path.join(__dirname, '..');
['temario-len.js', 'len-motor.js', 'data-len-comun.js'].concat(fs.readdirSync(SRC).filter(f => /^len-textos-.*\.js$/.test(f)).sort())
  .forEach(f => vm.runInThisContext(fs.readFileSync(path.join(SRC, f), 'utf8'), { filename: f }));
const RL = window.RLEN, RANGO = { corto: [100, 200], medio: [300, 500], largo: [600, 800], poema: [40, 150], grafico: [170, 300], segmento: [40, 220] };
let mal = 0; const porSub = {}, porTipo = {};
RL.ORDEN.forEach(id => {
  const tx = RL.TX[id];
  let rango = tx.par ? null : RANGO[tx.long], ok = true, extra = '';
  if (tx.par) { const a = tx.A.cuerpo.split(/\s+/).filter(Boolean).length, b = tx.B.cuerpo.split(/\s+/).filter(Boolean).length; extra = ` A=${a} B=${b}`; ok = a >= 200 && a <= 300 && b >= 200 && b <= 300; }
  else ok = tx.palabras >= rango[0] && tx.palabras <= rango[1];
  if (!ok) mal++;
  const ps = tx.preguntas || [];
  ps.forEach(p => { [].concat(p.sub).forEach(s => porSub[s] = (porSub[s] || 0) + 1); porTipo[p.tipo] = (porTipo[p.tipo] || 0) + 1;
    if (!RL.TIPOS[p.tipo]) { console.log(`  ${id}·${p.n}: tipo desconocido ${p.tipo}`); mal++; }
    p.oR.slice(1).forEach(o => { if (!o.tag || !RL.TAGS[o.tag]) { console.log(`  ${id}·${p.n}: etiqueta ${o.tag}`); mal++; } if (!o.por) { console.log(`  ${id}·${p.n}: distractor sin «por»`); mal++; } });
    if (p.oR.length < 4) { console.log(`  ${id}·${p.n}: ${p.oR.length} opciones (hacen falta 4)`); mal++; }
    if (new Set(p.oR.map(o => o.t)).size !== p.oR.length) { console.log(`  ${id}·${p.n}: opciones repetidas`); mal++; }
    if (!p.evR.length && p.tipo !== 'tipotexto') { console.log(`  ${id}·${p.n}: sin evidencia`); }
  });
  console.log(`${ok ? ' ' : '✗'} ${id.padEnd(4)} ${String(tx.long || 'par').padEnd(6)} ${String(tx.palabras).padStart(4)} pal${extra} · ${String(tx.nLineas).padStart(3)} líneas · INFLESZ ${tx.leg.inflesz.toFixed(0)} · d${tx.d} · ${ps.length} preg · ${tx.tipo || ''}`);
});
console.log('Por subtema', JSON.stringify(porSub)); console.log('Por tipo', JSON.stringify(porTipo));
console.log('Problemas: ' + mal + ' · Avisos: ' + RL.avisos.length); RL.avisos.forEach(a => console.log(' · ' + a));
