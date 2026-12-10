/* Rumbo · Fichas de conceptos, métodos y fórmulas de Matemática.
 * Una ficha por concepto. Se abre en un panel desde cualquier explicación (enlace con el id de la ficha)
 * y también está en la página Formulario (#/formulario), con búsqueda y filtros.
 * Formato de cada ficha (las reglas de redacción están en GUIA-EXPLICACIONES.md):
 *   t: nombre · tema: id del subtema (temario-mat.js) · exam: 'EPN' | 'PAA' | 'AMBOS'
 *   que: qué es (1 o 2 frases) · cuando: señales del enunciado · como: 2 a 4 pasos cortos
 *   letras: (opcional) qué significa cada letra de la fórmula y sus unidades
 *   porque: por qué funciona (va plegado) · ejemplo: ejemplo resuelto corto, con cálculo mental
 *   error: error típico · rel: ids de fichas relacionadas
 * Las fórmulas van entre $...$ (KaTeX). Toda cifra se verifica con: node pruebas/mat-verificar.js
 */
window.RUMBO_FICHAS_MAT = {
  'pct-sucesivos': {
    t: 'Cambios porcentuales sucesivos', tema: 'mt15', exam: 'AMBOS',
    que: 'Un valor cambia en porcentaje dos o más veces seguidas. Cada cambio se aplica sobre el valor que dejó el anterior.',
    cuando: 'Señales del enunciado: «y luego», «después», «sobre el nuevo precio», «dos descuentos seguidos», «un año sube y al siguiente baja».',
    como: [
      'Convierte cada cambio en su multiplicador: subir $25\\,\\%$ es $\\times 1{,}25$; bajar $10\\,\\%$ es $\\times 0{,}90$.',
      'Multiplica los multiplicadores.',
      'Lee el resultado: si da más de $1$, subió; si da menos de $1$, bajó.'
    ],
    porque: 'Cada cambio toma como nuevo $100\\,\\%$ el valor que dejó el cambio anterior. Por eso los porcentajes no se suman: cada uno se calcula sobre una base distinta.',
    ejemplo: 'Sube $20\\,\\%$ y luego baja $20\\,\\%$: $1{,}20 \\cdot 0{,}80 = 1{,}20 - 0{,}24 = 0{,}96$. Bajó $4\\,\\%$. Con precio $100$: $100 \\to 120 \\to 96$.',
    error: 'Creer que subir y bajar el mismo porcentaje deja el precio igual. El ejemplo muestra que no vuelve al original.',
    rel: ['pct-multiplicador']
  },
  'pct-multiplicador': {
    t: 'Porcentaje como multiplicador', tema: 'mt15', exam: 'AMBOS',
    que: 'Un aumento o una rebaja en porcentaje se hace con una sola multiplicación.',
    cuando: 'El enunciado pide el valor después de un aumento, un descuento, una subida o una bajada.',
    como: [
      'Subir $p\\,\\%$: te quedas con el $100\\,\\%$ más el $p\\,\\%$. Divide ese total entre $100$.',
      'Bajar $p\\,\\%$: te quedas con el $100\\,\\%$ menos el $p\\,\\%$. Divide ese resto entre $100$.',
      'Multiplica el valor por ese número.'
    ],
    porque: 'El valor de partida es el $100\\,\\%$. Si sube $15\\,\\%$, el nuevo valor es el $115\\,\\%$ del de partida, y $115 \\div 100 = 1{,}15$.',
    ejemplo: 'Un libro de $40$ dólares baja $10\\,\\%$: $40 \\cdot 0{,}90 = 40 - 4 = 36$ dólares.',
    error: 'Multiplicar por $0{,}10$ para bajar $10\\,\\%$. Eso da la parte que se quita, no el precio que queda.',
    rel: ['pct-sucesivos']
  },
  'plantear-ecuacion': {
    t: 'Plantear y resolver una ecuación de primer grado', tema: 'mt31', exam: 'AMBOS',
    que: 'Una ecuación es una igualdad con un número que no conoces: la incógnita. Resolverla es encontrar ese número.',
    cuando: 'El problema relaciona cantidades («la suma es», «el doble de», «en total») y pide una de ellas.',
    como: [
      'Nombra con una letra lo que no conoces y escribe las demás cantidades con esa letra.',
      'Traduce el enunciado a una igualdad.',
      'Despeja la letra haciendo lo mismo en los dos lados.',
      'Responde lo que piden y comprueba en el enunciado.'
    ],
    porque: 'Una ecuación es como una balanza en equilibrio. Si sumas, restas, multiplicas o divides lo mismo en los dos lados, sigue en equilibrio. «Pasa restando» y «pasa dividiendo» son atajos de esto.',
    ejemplo: 'Un número más $7$ es $19$: $x + 7 = 19$. Resta $7$ en los dos lados: $x = 19 - 7 = 12$. Comprueba: $12 + 7 = 19$.',
    error: 'Comprobar en la ecuación que tú armaste. Si la ecuación está mal, el error no aparece. Comprueba en el enunciado.',
    rel: []
  },
  'triangulo-isosceles': {
    t: 'Triángulo isósceles', tema: 'mt53', exam: 'AMBOS',
    que: 'Un triángulo con dos lados iguales. Los ángulos frente a esos lados, llamados ángulos de la base, también son iguales.',
    cuando: 'El enunciado o la figura dicen que dos lados son congruentes ($\\overline{AB} \\cong \\overline{AC}$) o los marcan con rayitas iguales.',
    como: [
      'Ubica los dos lados iguales y el vértice donde se juntan.',
      'Los dos ángulos frente a esos lados miden lo mismo.',
      'Usa que los tres ángulos suman $180^{\\circ}$ para hallar el que falta.'
    ],
    porque: 'Si doblas el triángulo por la línea que baja del vértice al medio de la base, las dos mitades coinciden. Por eso los ángulos de la base miden lo mismo.',
    ejemplo: 'El ángulo del vértice mide $40^{\\circ}$. A la base le quedan $180 - 40 = 140$ grados, y cada ángulo mide $140 \\div 2 = 70$ grados.',
    error: 'Tomar como iguales el ángulo del vértice y uno de la base. Los iguales son los dos de la base.',
    rel: []
  },
  'multiplicacion-larga': {
    t: 'Multiplicación larga', tema: 'mt01', exam: 'AMBOS',
    que: 'Multiplicar a mano por un número de varias cifras, una cifra a la vez.',
    cuando: 'Cuando hay que multiplicar sin calculadora y el segundo número tiene dos cifras o más.',
    como: [
      'Multiplica el primer número por la cifra de las unidades.',
      'Multiplícalo por la cifra de las decenas. Escribe ese resultado corrido un lugar a la izquierda, que es lo mismo que agregarle un $0$.',
      'Suma los dos productos.'
    ],
    porque: 'Un número de dos cifras es la suma de sus decenas y sus unidades: $34 = 30 + 4$. Multiplicar por $34$ es multiplicar por $30$ y por $4$, y juntar.',
    ejemplo: '$215 \\cdot 34$: primero $215 \\cdot 4 = 860$; luego $215 \\cdot 30 = 6450$. Suma: $860 + 6450 = 7310$.',
    error: 'No correr el segundo producto. Sumar $860 + 645 = 1505$ da mucho menos de lo que debe dar.',
    rel: ['division-larga']
  },
  'division-larga': {
    t: 'División larga (en casita)', tema: 'mt01', exam: 'AMBOS',
    que: 'Dividir a mano, cifra por cifra. El dividendo va a la izquierda, el divisor a la derecha y el cociente debajo del divisor.',
    cuando: 'Para repartir en partes iguales, saber cuántas veces cabe un número en otro o hallar lo que sobra.',
    como: [
      'Toma las primeras cifras del dividendo que alcancen para el divisor.',
      'Mira cuántas veces cabe, escribe esa cifra en el cociente y resta.',
      'Baja la cifra siguiente y repite. Si no alcanza, escribe $0$ en el cociente.',
      'Lo que sobra al final es el residuo. Debe ser menor que el divisor.'
    ],
    letras: ['$D$: dividendo, lo que se reparte.', '$d$: divisor, en cuántas partes o grupos.', '$q$: cociente, cuántas veces cabe.', '$r$: residuo, lo que sobra.'],
    porque: 'Cada paso forma la mayor cantidad posible de grupos de $d$ en ese lugar: centenas, decenas, unidades. Por eso al final se cumple $D = d \\cdot q + r$.',
    ejemplo: '$1236$ para $12$: $12$ cabe $1$ vez en $12$ y sobra $0$. Bajas el $3$: no alcanza, escribes $0$. Bajas el $6$: $12 \\cdot 3 = 36$. Cociente $103$, residuo $0$. Comprueba: $12 \\cdot 103 = 1236$.',
    error: 'Olvidar el $0$ del cociente: $1236$ para $12$ da $103$, no $13$.',
    rel: ['multiplicacion-larga']
  },
  'jerarquia': {
    t: 'Orden de las operaciones', tema: 'mt02', exam: 'AMBOS',
    que: 'El orden acordado para resolver una expresión con varias operaciones, para que todos lleguen al mismo resultado.',
    cuando: 'Siempre que una expresión tenga dos o más operaciones distintas, también cuando tiene letras.',
    como: [
      'Signos de agrupación, de adentro hacia afuera: paréntesis, corchetes y llaves.',
      'Potencias y raíces.',
      'Multiplicaciones y divisiones, de izquierda a derecha.',
      'Sumas y restas, de izquierda a derecha.'
    ],
    porque: 'Multiplicar es una suma abreviada: $3 \\cdot 4 = 4 + 4 + 4$. Por eso se completa antes de sumarla con otros números. Los paréntesis sirven para cambiar ese orden cuando hace falta.',
    ejemplo: '$12 - 3 \\cdot 2^2$: primero la potencia, $2^2 = 4$. Luego $3 \\cdot 4 = 12$. Al final $12 - 12 = 0$.',
    error: 'Operar de izquierda a derecha sin mirar el orden: $2 + 3 \\cdot 4$ da $14$, no $20$. Y $-3^2$ vale $-9$: el cuadrado es solo del $3$.',
    rel: ['signos-agrupacion']
  },
  'signos-agrupacion': {
    t: 'Signos de agrupación', tema: 'mt02', exam: 'AMBOS',
    que: 'Paréntesis $(\\ )$, corchetes $[\\ ]$ y llaves $\\{\\ \\}$. Juntan lo que debe resolverse antes que lo demás.',
    cuando: 'Cuando una expresión tiene uno dentro de otro, o un signo menos delante de un paréntesis.',
    como: [
      'Resuelve primero el de más adentro hasta que sea un solo número.',
      'Sigue con el que lo contiene, y así hasta afuera.',
      'Un menos delante de un paréntesis resta todo lo que vale el paréntesis.'
    ],
    porque: 'Cada signo de agrupación es como una caja. Para usar la de afuera, necesitas saber cuánto vale la de adentro.',
    ejemplo: '$20 - [\\,8 - (5 - 2)\\,]$: el paréntesis vale $5 - 2 = 3$; el corchete, $8 - 3 = 5$; al final $20 - 5 = 15$.',
    error: 'Quitar un paréntesis precedido de menos y cambiar el signo solo del primer número: $10 - (4 - 1)$ es $10 - 4 + 1 = 7$, no $10 - 4 - 1$.',
    rel: ['jerarquia']
  }
};
