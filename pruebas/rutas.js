/* Rumbo · pruebas · dónde está cada archivo de la app (node, sin dependencias).
 *
 * Las pruebas nombran los archivos por su nombre ('qui-motor.js', 'katex.min.js'...) y este módulo
 * los busca en las carpetas de la app. Así, si un archivo cambia de carpeta, basta con añadir la
 * carpeta a CARPETAS (y a index.html); las pruebas no cambian.
 *
 *   const { ruta } = require('./rutas.js');
 *   ruta(raiz, 'qui-motor.js')  // -> <raiz>/js/quimica/qui-motor.js
 *
 * Si no lo encuentra devuelve <raiz>/<nombre> (vale para maquetas con todo en la raíz, QUI_RAIZ).
 */
'use strict';
const fs = require('fs');
const path = require('path');

const CARPETAS = [
  '',
  'vendor/katex',
  'css',
  'js',
  'js/matematica',
  'js/fisica',
  'js/quimica',
  'js/quimica/catalogos',
  'js/quimica/datos',
  'js/lenguaje'
];

function ruta(raiz, nombre) {
  for (const c of CARPETAS) {
    const p = path.join(raiz, c, nombre);
    if (fs.existsSync(p)) return p;
  }
  return path.join(raiz, nombre);
}

module.exports = { ruta, CARPETAS };
