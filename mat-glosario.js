/* Rumbo · Glosario de símbolos de Matemática (burbujas).
 * Cada símbolo especial de una explicación, lección o ficha lleva una burbuja: qué significa y cómo se lee.
 * mat-expl.js marca solo los símbolos dentro de las fórmulas; aquí va el texto de cada burbuja.
 *  - s: cómo se escribe · lee: cómo se lee en voz alta · sig: qué significa (una o dos frases cortas).
 *  - {L} se reemplaza por las letras del símbolo separadas (A B C); {V} por la letra del medio (el vértice).
 *  - Máximo unas 25 palabras por burbuja (la verificación automática lo controla).
 * Para agregar un símbolo: agrégalo aquí y su patrón en MARCAS de mat-expl.js.
 */
window.RUMBO_GLOSARIO_MAT = {
  ang:   { s: '∠ABC', lee: 'ángulo {L}', sig: 'El ángulo cuyo vértice es {V}, la letra del medio.' },
  mang:  { s: 'm∠ABC', lee: 'medida del ángulo {L}', sig: 'Es un número: cuántos grados mide el ángulo. Sin la m, ∠ es el ángulo mismo.' },
  seg:   { s: 'AB con barra encima', lee: 'segmento {L}', sig: 'El pedazo de recta entre esos dos puntos, incluidos los extremos.' },
  recta: { s: 'AB con flecha doble encima', lee: 'recta {L}', sig: 'Pasa por esos dos puntos y sigue sin fin hacia los dos lados.' },
  tri:   { s: '△ABC', lee: 'triángulo {L}', sig: 'El triángulo cuyos vértices son esos tres puntos.' },
  cong:  { s: '≅', lee: 'es congruente con', sig: 'Misma forma y mismo tamaño.' },
  sem:   { s: '∼', lee: 'es semejante a', sig: 'Misma forma; el tamaño puede cambiar y los lados son proporcionales.' },
  par:   { s: '∥', lee: 'es paralela a', sig: 'Las dos rectas nunca se cortan.' },
  perp:  { s: '⊥', lee: 'es perpendicular a', sig: 'Se cortan formando un ángulo de 90°.' },
  raiz:  { s: '√', lee: 'raíz cuadrada de', sig: 'El número que, multiplicado por sí mismo, da lo que está adentro.' },
  pi:    { s: 'π', lee: 'pi', sig: 'Cuántas veces cabe el diámetro en el contorno del círculo; aproximadamente 3,14.' },
  abs:   { s: '|x|', lee: 'valor absoluto', sig: 'La distancia del número al cero; nunca es negativa.' },
  sen:   { s: 'sen', lee: 'seno', sig: 'En un triángulo rectángulo: cateto opuesto ÷ hipotenusa.' },
  cos:   { s: 'cos', lee: 'coseno', sig: 'En un triángulo rectángulo: cateto adyacente ÷ hipotenusa.' },
  tan:   { s: 'tan', lee: 'tangente', sig: 'En un triángulo rectángulo: cateto opuesto ÷ cateto adyacente.' },
  // Física
  vec:   { s: 'F con flecha encima', lee: 'vector', sig: 'Una magnitud con tamaño y dirección, como una fuerza o una velocidad.' },
  suma:  { s: '∑', lee: 'suma de', sig: 'Suma todas las cantidades de ese tipo, cada una con su signo.' },
  delta: { s: 'Δ', lee: 'delta, el cambio de', sig: 'Valor final menos valor inicial.' },
  mu:    { s: 'μ', lee: 'mu', sig: 'Coeficiente de rozamiento: cuánto se agarran dos superficies. No tiene unidades.' }
};
