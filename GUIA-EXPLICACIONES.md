# Guía de redacción de las explicaciones de Matemática

Esta guía manda sobre cualquier explicación de Matemática de Rumbo. Toda sesión que escriba o rehaga una explicación, una ficha o una lección la sigue.
Viene de la sección 3 del encargo «Explicaciones que cualquiera pueda entender (v3)» de Stefano. Si algo de aquí choca con trabajo anterior, manda esta guía.
Por ejemplo, ya no se usan ejemplos de IVA.

**Lo que no se negocia:** no se cambian enunciados, opciones, respuestas correctas ni dificultad. Si una clave parece mal, no se toca: se anota en «claves dudosas» con el cálculo y se reporta. Toda cifra se verifica con `node pruebas/mat-verificar.js`. No se inventan razonamientos detrás de una opción, ni fórmulas, ni ejercicios.

---

## 1. El estándar: el «lector cero»

Escribe cada explicación para un **lector cero**: alguien que sabe sumar, restar, multiplicar y dividir, pero que nunca vio este tema.

Una explicación pasa la prueba solo si el lector cero puede seguirla **sin detenerse a preguntar nada**. Cada palabra técnica, cada símbolo, cada conversión y cada operación:
- ya está explicada antes, o
- se explica en el «¿Por qué?» de ese paso, o
- tiene una burbuja (símbolos) o un enlace a una ficha (conceptos y fórmulas).

Si algo falta, es un **salto**, y los saltos son el defecto número uno.

## 2. Qué ve el estudiante

1. **Qué piden:** una frase con lo que hay que encontrar.
2. **Método:** el nombre del método, enlazado a su ficha, y en una frase por qué funciona.
3. **Pasos cortos:** una línea por paso, con la operación completa. Cada línea se entiende por sí sola.
4. **«¿Por qué?» en cada paso:** un desplegable cerrado que se abre solo con un clic.
5. **Respuesta:** en el mismo formato y con las mismas unidades que las opciones (la app la toma de la opción correcta).
6. **Estrategia de examen:** un camino más concreto para cuando no recuerdes el método. También sirve de comprobación.
7. **Si elegiste…:** solo cuando el estudiante falló. Qué razonamiento lo llevó a esa opción y por qué falla.

Además: **burbujas** en los símbolos especiales (∠, △, m∠, segmentos…) y **fichas** que se abren en un panel al costado.

## 3. Ejemplo de referencia

**Ejercicio:** Un precio sube 25 % y luego baja 10 %. ¿Qué porcentaje cambió respecto al original?
Opciones: A) 15 % · B) 12,5 % · C) 35 % · D) 22,5 %

- **Qué piden:** el cambio porcentual total después de dos cambios seguidos.
- **Método:** [cambios porcentuales sucesivos]. Cada cambio se convierte en un multiplicador, y los multiplicadores se multiplican. Los porcentajes no se suman ni se restan.
- **1. Subir 25 % → multiplicar por 1,25** · *¿Por qué por 1,25?* El precio de partida es el 100 %. Si sube 25 %, ahora tienes 100 % + 25 % = 125 % de ese precio. Un porcentaje se pasa a número dividiéndolo entre 100: 125 ÷ 100 = 1,25.
- **2. Bajar 10 % → multiplicar por 0,90** · *¿Por qué por 0,90 y no por 0,10?* Bajar 10 % es quedarte con lo que sobra: 100 % − 10 % = 90 %. Y 90 ÷ 100 = 0,90. Si multiplicaras por 0,10, obtendrías solo la parte que se quita.
- **3. Junta los dos cambios: 1,25 × 0,90 = 1,25 − 0,125 = 1,125** · *¿Por qué se multiplica en vez de restar 25 − 10?* El segundo cambio se aplica sobre el precio que ya subió. Multiplicar por 0,90 es quitar el 10 %: el 10 % de 1,25 es 0,125, y 1,25 − 0,125 = 1,125.
- **4. 1,125 = 112,5 % del original → subió 12,5 %** · *¿Por qué 1,125 quiere decir que subió 12,5 %?* 1,125 × 100 = 112,5 %. El original era el 100 %, así que la diferencia es 12,5 %. Como es positiva, subió.
- **Respuesta:** B) 12,5 %
- **Estrategia de examen:** supón que el precio es 100. Sube 25 %: 125. Baja 10 % de 125 (12,5): 112,5. Subió 12,5 sobre 100 → 12,5 %. Son los mismos números del método, multiplicados por 100.
- **Si elegiste 15 %:** juntaste 25 − 10 como si los dos se sacaran del mismo precio. Pero el 10 % se saca de 125, así que baja 12,5 y no 10. *(Paso 3.)*
- **Si elegiste 35 %:** sumaste 25 + 10. El segundo cambio es una bajada. *(Paso 2.)*
- **Si elegiste 22,5 %:** quitaste el 10 % solo a la subida. La bajada se aplica a todo el precio. *(Paso 3.)*

## 4. Los saltos que debes cazar

| Salto | Ejemplo | Cómo se arregla |
|---|---|---|
| Conversión sin explicar | De 125 % a 1,25 sin decir «÷ 100». | Muestra la conversión en la línea o en el «¿Por qué?». |
| Operación hecha «de cabeza» sin mostrar cómo | «1,25 × 0,90 = 1,125» sin el truco. | Muestra el camino mental: 1,25 − 0,125. |
| Palabra técnica sin definir | multiplicador, incógnita, coeficiente, hipotenusa, suplementario, congruente. | Defínela en una frase la primera vez, o enlaza su ficha. |
| Símbolo sin burbuja | ∠, m∠, △, ≅, ∥, √, \|x\|. | Escríbelo dentro de `$…$`: la burbuja sale sola. |
| Método elegido sin decir por qué | «Usamos la ley de senos» sin más. | Una frase de por qué ese método sirve aquí. |
| Número que aparece de la nada | Un 48 que no salió de ninguna línea anterior. | Agrega el paso que lo produce. |
| Regla mecánica sin justificar | «Pasa restando». | Explica la balanza: haces lo mismo en los dos lados. «Pasa restando» queda solo como atajo. |
| Mismo objeto con dos nombres | «precio inicial» y luego «valor original». | Un solo nombre en toda la explicación. |
| Responder algo distinto de lo que piden | Dar x cuando piden 2x + 1. | Último paso: «Responde lo que piden». |
| Lenguaje que asume | «simplemente», «obviamente», «es fácil», «basta con», «como ya sabes». | Elimínalo. |

## 5. El desplegable «¿Por qué?»

- Va en **todos** los pasos. Está **cerrado**, se abre **solo con un clic** (o con el teclado) y nunca se abre solo, ni en el paso donde falló el estudiante.
- El título es la **pregunta concreta** que se haría el estudiante. Bien: «¿Por qué por 0,90 y no por 0,10?». Mal: «¿Por qué?».
- La respuesta **justifica con el principio**; no repite el cálculo con otras palabras.
- Entre 1 y 3 frases, unas 60 palabras como máximo. Si hace falta más, divide el paso en dos.
- Si el paso usa un truco de cálculo mental, el «¿Por qué?» lo explica.

## 6. Cálculo mental y elección del método

Ninguno de los dos exámenes permite calculadora. **Cada operación del camino principal debe poder hacerse de cabeza, y su «¿Por qué?» muestra cómo.**

- Multiplicadores fáciles sí van en el camino principal: 1,25; 0,90; 0,80; 1,10; 1,50; 0,75.
- Si el producto necesita más de dos movimientos mentales (1,15 × 0,85) o fracciones poco intuitivas (23/20), el camino principal es el concreto (precio 100: 100 → 115 → 97,75) y el multiplicador queda en la ficha.
- Herramientas: 10 % = corre la coma un lugar · 5 % = la mitad del 10 % · 1 % = corre la coma dos lugares · 15 % = 10 % + 5 % · 25 % = la cuarta parte · mitades y dobles (25 × 16 = 50 × 8 = 100 × 4) · redondear y ajustar (99 × 6 = 600 − 6) · descomponer (12 × 15 = 120 + 60).
- Orden: **concreto primero** (decidido el 10-12-2026 por la evidencia de «concreteness fading»: Fyfe, McNeil, Son y Goldstone, 2014). Primero el caso con números fáciles (precio 100), luego el método general conectado de forma explícita con ese caso. El método general es lo último que se lee y lo que se lleva a la ficha.

## 7. Estrategia de examen y comprobación

- La estrategia es un camino **distinto** del método: suponer 100, probar las opciones, estimar.
- Si no comprueba el resultado, agrega una **comprobación** por otro camino: estimación; reemplazar en el **enunciado** (no en la ecuación que armaste); operación inversa; sentido geométrico.
- Repetir el mismo cálculo no cuenta como comprobación.
- Si el enunciado da un valor concreto, la estrategia usa ese valor en lugar de suponer 100.

## 8. «Si elegiste…»

- Uno por cada opción incorrecta que salga de un **error reconocible**. Formato: qué razonamiento hiciste → por qué falla, en 2 o 3 frases. Habla del razonamiento, nunca de la persona.
- Indica el paso donde se separa del correcto (`paso: N`). Ese paso lleva la marca «Aquí estuvo el error», pero su desplegable **no** se abre solo.
- Si una opción no sale de un error reconocible, **no inventes**: no pongas `e` en esa opción (o usa `siSinError: N`).
- Si el estudiante acertó, los errores van juntos en el desplegable cerrado «Errores comunes» (automático).

## 9. Lenguaje

- Español de Ecuador, con **tú**. Sin voseo ni expresiones de España.
- **Frases de 20 palabras o menos.** Una idea por frase, voz activa.
- Pasos en imperativo: «Convierte», «Multiplica», «Compara», «Responde lo que piden».
- Sin relleno: nada de «¡Muy bien!», «¡Tú puedes!» ni emojis decorativos.
- Separador decimal y unidades iguales a los de las opciones (coma: `1{,}25`).

## 10. Proceso para cada explicación

1. Resuelve tú el ejercicio y anota todo lo que tuviste que saber.
2. Marca lo que un lector cero no sabe; resuélvelo con un paso, un «¿Por qué?», una burbuja o una ficha.
3. Escribe Qué piden y Método.
4. Escribe los pasos cortos: una operación por línea.
5. Escribe un «¿Por qué?» por paso, con la pregunta del estudiante.
6. Escribe la estrategia o la comprobación, conectada al método.
7. Escribe «Si elegiste…» para cada opción incorrecta reconocible.
8. Revisa que la respuesta tenga el formato de las opciones.
9. Lee como lector cero, en dos pasadas: solo las líneas cortas; luego cada «¿Por qué?» contra la tabla de saltos.
10. Corre `node pruebas/mat-verificar.js --tema <id>` y luego `--avance`.

**Preguntas conceptuales** (`tipo: 'concepto'`): Qué piden, Idea, 2 o 3 frases de razonamiento (con «¿Por qué?» si hace falta), Respuesta y Si elegiste….

## 11. Lecciones (de lo concreto a lo general)

1. Para qué sirve (1 frase, ligada a la EPN o la USFQ). 2. Símbolos y palabras nuevas, antes de usarlos. 3. Un caso concreto con números fáciles. 4. El método general, conectado con el caso concreto. 5. Un segundo ejemplo que cambia **un solo** rasgo. 6. Error típico (2 o 3 frases). 7. Fichas del tema. 8. Ahora tú: 1 ejercicio con la solución plegada.

## 12. Por qué este formato funciona

| Idea | Evidencia | Dónde se aplica |
|---|---|---|
| Ejemplos resueltos | Sweller y Cooper; Atkinson, Derry, Renkl y Wortham. | Toda explicación es un ejemplo resuelto completo. |
| Etiquetas de propósito | Catrambone; Margulieux y col. | Pasos con verbo de propósito. |
| Autoexplicación | Chi y col.; Renkl. | «¿Por qué?» plegado, con pregunta concreta. |
| Reversión por experticia | Kalyuga y col. | Línea corta visible; detalle plegado. |
| Uso de la ayuda | Aleven y col. | La línea corta debe bastar sola; señal visible en símbolos. |
| Refutación del error | Schroeder y Kucera; McLaren, Adams y Mayer. | «Si elegiste…». |
| De lo concreto a lo abstracto | Fyfe, McNeil, Son y Goldstone. | Lecciones; estrategia del 100 ↔ método. |
| Comparar métodos | Rittle-Johnson y Star. | Método + estrategia de examen. |
| Atención dividida | Ginns (metaanálisis). | Fichas en panel junto al ejercicio; figura junto a los pasos. |
| Punto ciego del experto | Nathan y Petrosino. | Caza de saltos. |

---

## 13. Formato técnico (formato 2)

La plantilla de `data-mat.js` devuelve `sol` con `v: 2`. El renderizador está en `mat-expl.js`.

```js
sol: {
  v: 2,
  piden: 'El cambio porcentual total después de dos cambios seguidos.',
  metodo: { f: 'pct-sucesivos', t: 'Cada cambio se convierte en un multiplicador, y los multiplicadores se multiplican.' },
  pasos: [
    { t: `Sube $${a}\\,\\%$: multiplica por $${m1}$.`, por: [`¿Por qué por $${m1}$?`, `El precio de partida es el $100\\,\\%$. …`] },
    // …
  ],
  estrategia: { t: 'Si no recuerdas el método, supón que el precio es $100$.', pasos: ['…'], conecta: 'Son los mismos números del método, multiplicados por $100$.' },
  comp: '…',                                   // opcional si la estrategia ya comprueba
  si: { resta: { t: 'Juntaste … Pero …', paso: 3 } },
  orden: 'general'                             // o 'concreto'
}
```

- **Respuesta:** no se escribe; sale de la opción correcta. Si una conceptual necesita otra cosa, `res` debe coincidir con la opción.
- **«Si elegiste…»:** cada distractor lleva `e: 'id'` en `NX(...)`, `CON(...)` o `EX(...)` (por ejemplo `{ v: a - b, mis: 'pct-ida-vuelta', e: 'resta' }`). `si.<id>` es su texto. `mis` sigue sirviendo al registro de errores.
- **Fichas:** `mat-fichas.js`. Se enlazan con `metodo.f` o dentro del texto con `[[id]]` o `[[id|texto]]`.
- **Símbolos:** siempre dentro de `$…$` (`\angle ABC`, `m\angle ABC`, `\triangle ABC`, `\overline{AB}`, `\cong`, `\sim`, `\parallel`, `\perp`, `\sqrt{…}`, `\pi`, `|x|`, `\sen`, `\cos`, `\tan`). La burbuja sale sola; el texto está en `mat-glosario.js`.
- **Cuentas:** siempre dentro de `$…$` y con `=`. La verificación evalúa cada igualdad numérica con aritmética exacta y falla si no da. Una cuenta fuera de `$…$` hace fallar la verificación.
- **Pasos que dependen de una opción:** `{ opcion: <texto de la opción>, t, por }`. Si esa opción no se muestra (estilo EPN con 4 opciones), el paso se omite. Pon esos pasos al final y en el orden de las opciones (`base.o`): así el número de paso de «Si elegiste…» no cambia al ocultar la última.
- **Números:** calcúlalos en la plantilla a partir de los datos (nunca escritos a mano), con `num(...)` para la coma decimal.

## 14. Verificación y registro

- `node pruebas/mat-verificar.js` revisa todas las plantillas con 40 semillas. Falla por partes que faltan, igualdades que no dan, enlaces o símbolos rotos, KaTeX y cambios en enunciados, opciones, claves o dificultad (`pruebas/mat-huella.json`).
- `--avance` reescribe `AVANCE-EXPLICACIONES.md` (registro por subtema).
- `--huella` vuelve a guardar la huella: **solo** si Stefano aprobó cambiar ejercicios.
- Límite conocido: se verifican las igualdades numéricas. Una igualdad con letras (`2x = 10`) se cuenta como «no evaluable»; ahí la comprobación del enunciado es la que protege.

## 15. Física, Química y Lenguaje
Usan el mismo estándar que Matemática, pero su contenido vive en archivos aparte (`fis-guia-*.js`, `qui-guia-*.js`, `len-guia-*.js`). Cada archivo llama a `RUMBO_GUIA.add(materia, { fichas, lecciones, expl, tipos })` (formato en `guia.js`). Los generadores no se tocan.

- **Qué se escribe por plantilla (`expl`):** `piden`, `f` (la ficha principal), `metodo`, `pasos` con su pregunta, `truco` y `si`. Los números salen de la solución del generador: aquí va el método, no el resultado.
- **Física y Química:** los pasos acompañan, en orden, a los de la solución del generador. Si un paso no tiene cuenta, se dice qué se decide ahí.
- **Lenguaje:** hay cientos de preguntas sobre textos, así que se explica por tipo de pregunta. Se busca en este orden:
  1. `expl[id]`, para una plantilla concreta;
  2. `tipos['ln27/credibilidad']`, si ese tipo se explica distinto en un subtema;
  3. `tipos.credibilidad`, para todos los subtemas;
  4. `tipos.ln27`, para todo el subtema.
- Una clave de `tipos` no se repite entre archivos: `guia.js` avisa en la consola.
- En Lenguaje, la opción incorrecta ya trae su motivo en el texto; no hace falta `si`.
- El punto va después de las comillas de cierre: «Así».
- **Verificación:** `node pruebas/cursos-verificar.js` (o `--solo len`, `--tema ln31,ln32`). Revisa que no falte ninguna lección, explicación o ficha enlazada, las igualdades, el largo de las frases, las palabras prohibidas y que ningún «¿Por qué?» quede sin una pregunta concreta.
