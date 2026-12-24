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
  },
  'sumar-fracciones': {
    t: 'Sumar y restar fracciones', tema: 'mt03', exam: 'AMBOS',
    que: 'Una fracción cuenta pedazos iguales de un entero. El denominador dice en cuántos se partió; el numerador, cuántos se toman.',
    cuando: 'Cuando hay que juntar o quitar partes de un todo: «la mitad más un tercio», «le quedan».',
    como: [
      'Busca un denominador común: el número más pequeño que está en las tablas de los dos denominadores.',
      'Amplía cada fracción a ese denominador: multiplica arriba y abajo por el mismo número.',
      'Suma o resta solo los numeradores. El denominador se queda igual.',
      'Simplifica el resultado.'
    ],
    porque: 'Solo se pueden juntar pedazos del mismo tamaño. Multiplicar arriba y abajo por el mismo número es multiplicar por $1$: el valor no cambia.',
    ejemplo: '$\\dfrac{1}{2} + \\dfrac{1}{3}$: el denominador común es $6$. $\\dfrac{3}{6} + \\dfrac{2}{6} = \\dfrac{5}{6}$.',
    error: 'Sumar en línea: $\\dfrac{1}{2} + \\dfrac{1}{3}$ no es $\\dfrac{2}{5}$. Basta ver que $\\dfrac{2}{5}$ es menos que $\\dfrac{1}{2}$, y se le sumó algo.',
    rel: ['multiplicar-fracciones', 'comparar-fracciones']
  },
  'multiplicar-fracciones': {
    t: 'Multiplicar y dividir fracciones', tema: 'mt03', exam: 'AMBOS',
    que: 'Multiplicar es tomar una fracción de otra. Dividir es multiplicar por la segunda fracción al revés.',
    cuando: 'Cuando el enunciado dice «la mitad de», «$\\dfrac{2}{3}$ de lo que quedaba», o pide repartir una fracción.',
    como: [
      'Para multiplicar: numerador por numerador y denominador por denominador.',
      'Para dividir: deja la primera igual, invierte la segunda y multiplica.',
      'Simplifica el resultado.'
    ],
    porque: 'Dividir para un número es multiplicar por su inverso, el que multiplicado por él da $1$. Por ejemplo, $\\dfrac{3}{4} \\cdot \\dfrac{4}{3} = 1$.',
    ejemplo: '$\\dfrac{2}{3} \\div \\dfrac{4}{5} = \\dfrac{2}{3} \\cdot \\dfrac{5}{4} = \\dfrac{10}{12} = \\dfrac{5}{6}$.',
    error: 'Invertir la primera fracción en lugar de la segunda, o invertir también al multiplicar.',
    rel: ['sumar-fracciones']
  },
  'decimal-a-fraccion': {
    t: 'De decimal a fracción', tema: 'mt03', exam: 'AMBOS',
    que: 'Todo decimal finito se puede escribir como fracción.',
    cuando: 'Cuando las opciones están en fracciones y el dato en decimales, o al revés.',
    como: [
      'Cuenta las cifras después de la coma.',
      'Escribe el número sin coma arriba, y abajo un $1$ con tantos ceros como cifras contaste.',
      'Simplifica.'
    ],
    porque: 'Cada cifra después de la coma es un lugar más pequeño: décimos, centésimos, milésimos. $0{,}25$ son $25$ centésimos.',
    ejemplo: '$0{,}375$ tiene $3$ cifras decimales: $\\dfrac{375}{1000} = \\dfrac{3}{8}$, dividiendo arriba y abajo para $125$.',
    error: 'Contar mal las cifras decimales: $0{,}05$ es $\\dfrac{5}{100}$, no $\\dfrac{5}{10}$.',
    rel: ['sumar-fracciones']
  },
  'comparar-fracciones': {
    t: 'Comparar fracciones', tema: 'mt03', exam: 'AMBOS',
    que: 'Saber cuál de dos fracciones vale más.',
    cuando: 'Cuando piden la mayor o la menor, o ordenar fracciones.',
    como: [
      'Si tienen el mismo numerador, vale más la de denominador más pequeño.',
      'Si no, multiplica en cruz: el numerador de cada una por el denominador de la otra.',
      'Gana la fracción cuyo producto es mayor.'
    ],
    porque: 'Multiplicar en cruz es pasar las dos al mismo denominador y comparar solo los numeradores.',
    ejemplo: '$\\dfrac{3}{5}$ contra $\\dfrac{4}{7}$: $3 \\cdot 7 = 21$ y $4 \\cdot 5 = 20$. Gana $\\dfrac{3}{5}$.',
    error: 'Creer que $\\dfrac{1}{7}$ es mayor que $\\dfrac{1}{3}$ porque $7$ es mayor que $3$. Un denominador mayor da pedazos más pequeños.',
    rel: ['sumar-fracciones']
  },
  'valor-numerico': {
    t: 'Valor numérico de una expresión', tema: 'mt04', exam: 'AMBOS',
    que: 'Es el número que da una expresión con letras cuando cambias cada letra por un número.',
    cuando: 'El enunciado dice «calcula el valor de… para $x = $…», «evalúa» o «reemplaza».',
    como: [
      'Cambia cada letra por su número, entre paréntesis.',
      'Calcula en orden: potencias, después multiplicaciones y divisiones, al final sumas y restas.',
      'Cuida los signos: al multiplicar, signos iguales dan $+$ y distintos dan $-$.'
    ],
    porque: 'La letra ocupa el lugar de un número. El paréntesis asegura que el número entra completo, con su signo, en cada operación.',
    ejemplo: '$x^2 + 3x$ para $x = -2$: $(-2)^2 + 3(-2) = 4 - 6 = -2$.',
    error: 'Escribir $-2^2$ sin paréntesis. Así el cuadrado toca solo al $2$, y el resultado sale negativo.',
    rel: ['jerarquia', 'propiedades']
  },
  'despejar': {
    t: 'Despejar la incógnita (la balanza)', tema: 'mt04', exam: 'AMBOS',
    que: 'Despejar es dejar sola la letra de una ecuación para saber cuánto vale. La letra que no conoces se llama incógnita.',
    cuando: 'Piden «resuelve», «halla $x$» o el valor que hace cierta una igualdad.',
    como: [
      'Mira qué operaciones tiene encima la $x$.',
      'Deshazlas en orden inverso con la operación contraria: la resta deshace la suma y la división deshace la multiplicación.',
      'Haz cada operación en los dos lados de la igualdad.',
      'Comprueba reemplazando el resultado en la ecuación.'
    ],
    porque: 'Una igualdad es como una balanza en equilibrio. Si haces lo mismo en los dos platos, sigue en equilibrio. «Pasa restando» es un atajo de restar en los dos lados.',
    ejemplo: '$3x + 5 = 17$. Resta $5$: $3x = 17 - 5 = 12$. Divide para $3$: $x = 12 \\div 3 = 4$. Comprueba: $3 \\cdot 4 + 5 = 17$.',
    error: 'Dividir antes de quitar lo que se suma. En $3x + 5 = 17$, el $5$ también tendría que dividirse.',
    rel: ['plantear-ecuacion', 'propiedades']
  },
  'lenguaje-algebraico': {
    t: 'Lenguaje algebraico', tema: 'mt04', exam: 'AMBOS',
    que: 'Es pasar una frase con palabras a una expresión con números y letras.',
    cuando: 'Aparecen frases como «un número», «el doble de», «disminuido en», «la mitad de», «la diferencia entre».',
    como: [
      'Llama $x$ al número que no conoces.',
      'Traduce cada palabra: doble $\\to 2x$; mitad $\\to$ dividir para $2$; aumentado $\\to +$; disminuido $\\to -$; cuadrado $\\to$ elevar a $2$.',
      'Mira qué se hace primero. Si una operación toca a un grupo, ese grupo va entre paréntesis.'
    ],
    porque: 'Las frases dicen el orden de las operaciones. «La mitad de la suma» parte el resultado de sumar; por eso la suma va completa.',
    ejemplo: '«El triple de un número, aumentado en $4$» es $3x + 4$. «El triple de la suma de un número y $4$» es $3(x + 4)$.',
    error: 'Confundir el doble ($2x$) con el cuadrado ($x^2$). Con $x = 5$: $2 \\cdot 5 = 10$, pero $5^2 = 25$.',
    rel: ['plantear-ecuacion']
  },
  'propiedades': {
    t: 'Propiedades de las operaciones', tema: 'mt04', exam: 'AMBOS',
    que: 'Son reglas que permiten cambiar una expresión por otra que vale lo mismo.',
    cuando: 'Para simplificar, para despejar o cuando preguntan qué propiedad justifica un paso.',
    como: [
      'Distributiva: un número que multiplica a una suma multiplica a cada sumando: $a(b + c) = ab + ac$.',
      'Conmutativa: el orden no cambia una suma ni una multiplicación: $ab = ba$.',
      'Asociativa: no importa qué par sumas o multiplicas primero.',
      'Igualdades: si haces lo mismo en los dos lados, la igualdad sigue cierta.'
    ],
    porque: 'Multiplicar es sumar varias veces. $3(2 + 4)$ son tres grupos de $2 + 4$: juntos tienen tres $2$ y tres $4$.',
    ejemplo: '$3(2 + 4) = 3 \\cdot 6 = 18$, y también $3 \\cdot 2 + 3 \\cdot 4 = 6 + 12 = 18$.',
    error: 'Repartir solo al primer término: $3(x + 4) = 3x + 4$. El $3$ también multiplica al $4$: $3x + 12$.',
    rel: ['despejar', 'jerarquia']
  },
  'enteros-signos': {
    t: 'Operaciones con números enteros', tema: 'mt11', exam: 'AMBOS',
    que: 'Los enteros son los números sin coma, positivos, negativos y el $0$. Sirven para deudas, temperaturas bajo cero y cambios.',
    cuando: 'Cuando hay números con signo menos, dobles signos como $-(-3)$ o cambios que suben y bajan.',
    como: [
      'Cambia los dobles signos: $-(-a) = +a$ y $+(-a) = -a$.',
      'Multiplica y divide: signos iguales dan $+$; signos distintos dan $-$.',
      'Suma y resta en la recta numérica: sumar avanza a la derecha y restar retrocede.'
    ],
    porque: 'Restar es sumar el opuesto. Quitar una deuda de $5$ deja lo mismo que ganar $5$; por eso $-(-5) = +5$.',
    ejemplo: '$-4 - (-6) + 2 \\cdot (-3) = -4 + 6 - 6 = -4$.',
    error: 'Usar la regla de los signos para sumar. $-3 + (-4)$ no da $7$: son dos pasos a la izquierda seguidos, $-7$.',
    rel: ['valor-absoluto', 'jerarquia']
  },
  'valor-absoluto': {
    t: 'Valor absoluto y distancia', tema: 'mt11', exam: 'AMBOS',
    que: 'El valor absoluto de un número, $|a|$, es su distancia al $0$. Nunca es negativo.',
    cuando: 'Aparecen barras $|\\ |$, o piden la distancia entre dos puntos de la recta.',
    como: [
      'Quita el signo de lo que está dentro de las barras: $|-7| = 7$ y $|7| = 7$.',
      'La distancia entre dos números es el mayor menos el menor.',
      'Si están a lados distintos del $0$, suma sus distancias al $0$.'
    ],
    porque: 'Una distancia cuenta pasos, sin importar la dirección. De $0$ a $-7$ hay $7$ pasos, igual que de $0$ a $7$.',
    ejemplo: 'Distancia entre $-3$ y $5$: $5 - (-3) = 5 + 3 = 8$. Del $-3$ al $0$ hay $3$, y del $0$ al $5$ hay $5$.',
    error: 'Creer que las barras cambian el signo de todo. En $|3| - |5| = 3 - 5 = -2$, la resta de afuera sí puede dar negativo.',
    rel: ['enteros-signos', 'comparar-enteros']
  },
  'comparar-enteros': {
    t: 'Comparar números enteros', tema: 'mt11', exam: 'AMBOS',
    que: 'Saber cuál de dos enteros es mayor. Se mira dónde está cada uno en la recta numérica.',
    cuando: 'Piden el mayor, el menor, ordenar números o decir qué desigualdad es cierta.',
    como: [
      'Ubica los números en la recta: los negativos van a la izquierda del $0$.',
      'El que está más a la derecha es el mayor.',
      'Lee $a > b$ como «$a$ es mayor que $b$». La abertura del signo mira al mayor.'
    ],
    porque: 'Piensa en deudas: deber $8$ es peor que deber $3$. Por eso $-8$ vale menos que $-3$.',
    ejemplo: '$-3 > -8$, porque $-3$ está más cerca del $0$ y queda a la derecha de $-8$.',
    error: 'Creer que $-8$ es mayor que $-3$ porque $8$ es mayor que $3$.',
    rel: ['valor-absoluto']
  },
  'factores-primos': {
    t: 'Descomposición en factores primos', tema: 'mt12', exam: 'AMBOS',
    que: 'Es escribir un número como una multiplicación de primos. Un primo es un número mayor que $1$ que solo se divide exacto para $1$ y para sí mismo.',
    cuando: 'Piden «descompón», «factores primos», o hace falta para el MCD, el mcm o simplificar.',
    como: [
      'Divide para $2$ mientras se pueda; después para $3$, $5$, $7$…',
      'Para cuando llegues a $1$.',
      'Escribe cada primo con un exponente: cuántas veces salió.'
    ],
    porque: 'Todo número mayor que $1$ se puede escribir como producto de primos de una sola forma. Por eso la descomposición es como su huella.',
    ejemplo: '$72 \\div 2 = 36$, $36 \\div 2 = 18$, $18 \\div 2 = 9$, $9 \\div 3 = 3$, $3 \\div 3 = 1$. Entonces $72 = 2^{3}\\cdot 3^{2}$.',
    error: 'Dejar un factor que no es primo, como $72 = 8 \\cdot 9$. Hay que seguir hasta que todos sean primos.',
    rel: ['mcd-mcm', 'numeros-primos']
  },
  'mcd-mcm': {
    t: 'Máximo común divisor (MCD) y mínimo común múltiplo (mcm)', tema: 'mt12', exam: 'AMBOS',
    que: 'El MCD es el número más grande que divide exacto a dos números. El mcm es el número más pequeño que está en la tabla de los dos.',
    cuando: 'MCD: repartir en partes iguales y lo más grandes posible. mcm: cuándo vuelven a coincidir dos cosas que se repiten.',
    como: [
      'Descompón los números en factores primos.',
      'MCD: toma solo los primos comunes, con el menor exponente.',
      'mcm: toma todos los primos, con el mayor exponente.'
    ],
    porque: 'Un divisor de los dos solo puede usar los primos que ambos tienen. Un múltiplo de los dos debe contener a cada número completo.',
    ejemplo: '$12 = 2^{2}\\cdot 3$ y $18 = 2 \\cdot 3^{2}$. MCD: $2 \\cdot 3 = 6$. mcm: $2^{2}\\cdot 3^{2} = 36$.',
    error: 'Usar el mcm cuando piden el MCD. Si la respuesta debe ser menor que los datos, es el MCD; si debe ser mayor, el mcm.',
    rel: ['factores-primos', 'sumar-fracciones']
  },
  'numeros-primos': {
    t: 'Números primos', tema: 'mt12', exam: 'AMBOS',
    que: 'Un número primo es mayor que $1$ y solo se divide exacto para $1$ y para sí mismo. El $1$ no es primo.',
    cuando: 'Preguntan cuál número es primo, o hay que descomponer un número.',
    como: [
      'Prueba dividir para $2$, $3$, $5$, $7$…',
      'Para cuando el primo multiplicado por sí mismo pase el número.',
      'Si ninguna división fue exacta, el número es primo.'
    ],
    porque: 'Si un número es producto de dos factores, uno de ellos es pequeño: su cuadrado no pasa al número. Por eso basta probar los primos pequeños.',
    ejemplo: '$91$: no se divide para $2$, $3$ ni $5$, pero $91 \\div 7 = 13$. No es primo. En cambio, $89$ no se divide para $2$, $3$, $5$ ni $7$, y $10 \\cdot 10 = 100$ ya pasa a $89$: es primo.',
    error: 'Creer que todo número impar es primo. $51 = 3 \\cdot 17$ y $91 = 7 \\cdot 13$ son impares y no son primos.',
    rel: ['factores-primos']
  },
  'numero-mixto': {
    t: 'Números mixtos', tema: 'mt13', exam: 'AMBOS',
    que: 'Un número mixto junta enteros y una fracción: $2\\tfrac{1}{3}$ es $2 + \\dfrac{1}{3}$.',
    cuando: 'Las opciones o el enunciado traen números como $1\\tfrac{3}{4}$.',
    como: [
      'Para pasar a fracción: multiplica los enteros por el denominador, suma el numerador y deja el mismo denominador.',
      'Opera con las fracciones.',
      'Para volver a mixto: divide el numerador para el denominador. El cociente son los enteros y el residuo, el nuevo numerador.'
    ],
    porque: 'Cada entero tiene tantos pedazos como dice el denominador. En $2\\tfrac{1}{3}$, los $2$ enteros son $6$ tercios, más $1$: $7$ tercios.',
    ejemplo: '$2\\tfrac{1}{3}$ es $2 + \\dfrac{1}{3} = \\dfrac{2\\cdot 3 + 1}{3} = \\dfrac{7}{3}$. Al revés: $7 \\div 3$ cabe $2$ veces y sobra $1$.',
    error: 'Leer $2\\tfrac{1}{3}$ como $2 \\cdot \\dfrac{1}{3}$. Un número mixto es una suma, no una multiplicación.',
    rel: ['sumar-fracciones']
  },
  'fraccion-compuesta': {
    t: 'Fracción compuesta', tema: 'mt13', exam: 'AMBOS',
    que: 'Es una fracción que tiene fracciones arriba, abajo o en los dos lados. La raya más larga es la principal.',
    cuando: 'Ves una fracción grande con otras fracciones dentro.',
    como: [
      'Ubica la raya más larga.',
      'Resuelve todo lo de arriba hasta que sea una sola fracción. Haz lo mismo con lo de abajo.',
      'Divide: multiplica lo de arriba por lo de abajo al revés, y simplifica.'
    ],
    porque: 'La raya larga es una división de todo lo de arriba entre todo lo de abajo. Por eso cada parte se resuelve antes, como si tuviera paréntesis.',
    ejemplo: 'Arriba: $\\dfrac{1}{2} + \\dfrac{1}{4} = \\dfrac{3}{4}$. Abajo: $\\dfrac{1}{2}$. Divide: $\\dfrac{3}{4}\\cdot 2 = \\dfrac{3}{2}$.',
    error: 'Dividir lo de abajo para lo de arriba. Lo de arriba de la raya larga es lo que se divide.',
    rel: ['multiplicar-fracciones', 'sumar-fracciones']
  },
  'periodico-a-fraccion': {
    t: 'Decimal periódico a fracción', tema: 'mt13', exam: 'AMBOS',
    que: 'Un decimal periódico tiene cifras que se repiten sin fin. La raya de arriba marca las que se repiten: $0{,}\\overline{3} = 0{,}333\\ldots$',
    cuando: 'Piden escribir como fracción un decimal con raya, o con puntos suspensivos.',
    como: [
      'Llama $x$ al número.',
      'Multiplica por $10$, $100$… para que la parte que se repite quede después de la coma en dos números.',
      'Resta esos dos números: la cola infinita se anula. Despeja $x$ y simplifica.'
    ],
    porque: 'Los dos números tienen exactamente las mismas cifras infinitas después de la coma. Al restar, esas cifras se cancelan y queda un número exacto.',
    ejemplo: '$x = 0{,}\\overline{6}$. Entonces $10x = 6{,}\\overline{6}$. Resta: $9x = 6$, así que $x = \\dfrac{6}{9} = \\dfrac{2}{3}$.',
    error: 'Escribir $0{,}\\overline{3}$ como $\\dfrac{3}{10}$. Eso es $0{,}3$, que se acaba. El periódico va sobre $9$: $\\dfrac{3}{9} = \\dfrac{1}{3}$.',
    rel: ['decimal-a-fraccion']
  },
  'leyes-exponentes': {
    t: 'Leyes de los exponentes', tema: 'mt14', exam: 'AMBOS',
    que: 'El exponente dice cuántas veces se multiplica la base: $2^{3} = 2\\cdot 2\\cdot 2 = 8$. Las leyes permiten operar sin escribir todos los factores.',
    cuando: 'Hay potencias de la misma base que se multiplican o dividen, o exponentes $0$, negativos o fraccionarios.',
    como: [
      'Misma base que se multiplica: suma los exponentes. Si se divide: resta el de abajo.',
      'Exponente $0$: vale $1$. Exponente negativo: el recíproco, $a^{-n} = \\dfrac{1}{a^{n}}$.',
      'Exponente fraccionario: el denominador es la raíz y el numerador, la potencia.'
    ],
    porque: 'Todo sale de contar factores. $2^{3}\\cdot 2^{2}$ tiene $3 + 2 = 5$ factores de $2$. Y bajar el exponente en $1$ es dividir para la base: así se llega a $a^{0} = 1$ y a los negativos.',
    ejemplo: '$\\dfrac{2^{5}\\cdot 2^{-1}}{2^{2}} = 2^{5 - 1 - 2} = 2^{2} = 4$. Y $8^{\\frac{2}{3}}$: la raíz cúbica de $8$ es $2$, y $2^{2} = 4$.',
    error: 'Creer que $2^{-3}$ es negativo. Es $\\dfrac{1}{8}$: el exponente negativo da la vuelta, no cambia el signo.',
    rel: ['radicales', 'notacion-cientifica']
  },
  'radicales': {
    t: 'Simplificar y sumar radicales', tema: 'mt14', exam: 'AMBOS',
    que: 'Simplificar una raíz es sacar los cuadrados perfectos que tiene dentro: $\\sqrt{12} = 2\\sqrt{3}$. Un cuadrado perfecto es un número por sí mismo: $4$, $9$, $16$…',
    cuando: 'Piden simplificar raíces, o sumar y restar raíces que parecen distintas.',
    como: [
      'Escribe el número de adentro como un cuadrado perfecto por otro número.',
      'Saca la raíz del cuadrado perfecto: queda afuera.',
      'Suma o resta solo las raíces iguales, como términos semejantes.'
    ],
    porque: 'La raíz se reparte en una multiplicación: $\\sqrt{4\\cdot 3} = \\sqrt{4}\\cdot\\sqrt{3} = 2\\sqrt{3}$. Pero no se reparte en una suma.',
    ejemplo: '$\\sqrt{12} + \\sqrt{27} = 2\\sqrt{3} + 3\\sqrt{3} = 5\\sqrt{3}$.',
    error: 'Juntar en una sola raíz: $\\sqrt{9} + \\sqrt{16} = 3 + 4 = 7$, pero $\\sqrt{25} = 5$. La raíz no se reparte en sumas.',
    rel: ['racionalizar', 'leyes-exponentes']
  },
  'racionalizar': {
    t: 'Racionalizar', tema: 'mt14', exam: 'AMBOS',
    que: 'Es quitar la raíz del denominador de una fracción sin cambiar su valor.',
    cuando: 'Piden «racionaliza», o las opciones no tienen raíces abajo.',
    como: [
      'Si abajo hay $\\sqrt{a}$: multiplica arriba y abajo por $\\sqrt{a}$.',
      'Si abajo hay $\\sqrt{a} - \\sqrt{b}$: multiplica arriba y abajo por $\\sqrt{a} + \\sqrt{b}$, el conjugado.',
      'Simplifica los números de afuera de las raíces.'
    ],
    porque: 'Multiplicar arriba y abajo por lo mismo es multiplicar por $1$. Y $\\sqrt{a}\\cdot\\sqrt{a} = a$; con el conjugado, $(x - y)(x + y) = x^2 - y^2$ y las raíces se van.',
    ejemplo: '$\\dfrac{6}{\\sqrt{3}}\\cdot\\dfrac{\\sqrt{3}}{\\sqrt{3}} = \\dfrac{6\\sqrt{3}}{3} = 2\\sqrt{3}$.',
    error: 'Multiplicar solo abajo. Eso cambia el valor de la fracción.',
    rel: ['radicales']
  },
  'notacion-cientifica': {
    t: 'Notación científica', tema: 'mt14', exam: 'AMBOS',
    que: 'Es escribir un número como $a \\times 10^{n}$, con $a$ desde $1$ hasta menos de $10$. Sirve para números muy grandes o muy pequeños.',
    cuando: 'Aparecen potencias de $10$, o números con muchos ceros.',
    como: [
      'Multiplica (o divide) los números por un lado y las potencias de $10$ por otro.',
      'Exponentes: al multiplicar se suman; al dividir se restan.',
      'Ajusta el número: si pasa de $10$, corre la coma a la izquierda y sube el exponente. Si es menor que $1$, al revés.'
    ],
    porque: 'Las potencias de $10$ cuentan ceros: $10^{2}\\cdot 10^{3} = 100\\cdot 1000 = 10^{5}$. Correr la coma y cambiar el exponente en sentido contrario deja el valor igual.',
    ejemplo: '$(4 \\times 10^{3})\\cdot(5 \\times 10^{2}) = 20 \\times 10^{5} = 2 \\times 10^{6}$.',
    error: 'Multiplicar los exponentes: $10^{3}\\cdot 10^{2}$ no es $10^{6}$, es $10^{5}$.',
    rel: ['leyes-exponentes']
  },
  'porcentaje': {
    t: 'Porcentaje de una cantidad', tema: 'mt15', exam: 'AMBOS',
    que: 'El porcentaje dice cuántas partes de cada $100$. El $15\\,\\%$ de algo son $15$ de cada $100$ partes.',
    cuando: 'Aparece el signo $\\%$, o palabras como descuento, aumento, recargo o «por ciento».',
    como: [
      'El $1\\,\\%$: divide para $100$, corriendo la coma dos lugares.',
      'El $10\\,\\%$: corre la coma un lugar. El $5\\,\\%$ es la mitad del $10\\,\\%$.',
      'Arma el porcentaje que piden: $15\\,\\% = 10\\,\\% + 5\\,\\%$; $25\\,\\%$ es la cuarta parte; $50\\,\\%$, la mitad.'
    ],
    porque: 'La cantidad completa es el $100\\,\\%$. Si la partes en $100$ pedazos iguales, cada pedazo es el $1\\,\\%$.',
    ejemplo: 'El $15\\,\\%$ de $240$: el $10\\,\\%$ es $24$ y el $5\\,\\%$ es $12$. Total: $24 + 12 = 36$.',
    error: 'Calcular el porcentaje sobre la cantidad equivocada. Si el precio ya bajó, el descuento se calculó sobre el precio original, no sobre el nuevo.',
    rel: ['pct-multiplicador', 'pct-sucesivos']
  },
  'regla-de-tres': {
    t: 'Proporción directa (regla de tres)', tema: 'mt15', exam: 'AMBOS',
    que: 'Dos cantidades son directamente proporcionales si, cuando una se duplica, la otra también. Su división no cambia.',
    cuando: 'Recetas, mapas, precios por unidad, «a más…, más…» en la misma medida.',
    como: [
      'Escribe las dos razones en el mismo orden: $\\dfrac{a}{b} = \\dfrac{c}{x}$.',
      'Multiplica en cruz: $a\\,x = b\\,c$.',
      'Divide para despejar $x$.'
    ],
    porque: 'Si una cantidad se multiplica por un número, la otra se multiplica por el mismo. Por eso la división entre ellas se mantiene igual.',
    ejemplo: '$3$ cuadernos cuestan $6$ dólares. ¿Y $5$? $\\dfrac{3}{6} = \\dfrac{5}{x}$, así que $3x = 30$ y $x = 10$ dólares.',
    error: 'Usarla cuando una cantidad sube y la otra baja. Eso es variación inversa.',
    rel: ['variacion-inversa', 'razones']
  },
  'variacion-inversa': {
    t: 'Variación inversa', tema: 'mt15', exam: 'AMBOS',
    que: 'Dos cantidades varían en forma inversa si, cuando una se duplica, la otra se reduce a la mitad. Su multiplicación no cambia.',
    cuando: '«A más…, menos…»: más obreros, menos días; más velocidad, menos tiempo.',
    como: [
      'Multiplica los dos datos que van juntos: es el total que no cambia.',
      'Divide ese total para el nuevo dato.'
    ],
    porque: 'El trabajo total es el mismo. Si lo hacen más personas, a cada una le toca menos, y terminan antes.',
    ejemplo: '$4$ obreros tardan $6$ días: el trabajo es $4\\cdot 6 = 24$ días de un obrero. Con $8$ obreros: $24 \\div 8 = 3$ días.',
    error: 'Usar una regla de tres directa: daría que $8$ obreros tardan $12$ días, más que $4$ obreros.',
    rel: ['regla-de-tres']
  },
  'razones': {
    t: 'Razones', tema: 'mt15', exam: 'AMBOS',
    que: 'Una razón compara dos cantidades. $3 : 5$ se lee «$3$ es a $5$»: por cada $3$ de una hay $5$ de la otra.',
    cuando: 'El enunciado dice «la razón entre… es», «por cada», o usa los dos puntos.',
    como: [
      'Suma las partes de la razón para tener el total de cada grupo.',
      'La fracción de una parte es esa parte sobre el total.',
      'Para cantidades reales, multiplica las partes por el mismo número.'
    ],
    porque: 'Una razón describe un grupo que se repite. Con $3 : 5$, cada grupo tiene $3 + 5 = 8$ elementos.',
    ejemplo: 'Niñas a niños es $3 : 5$. Las niñas son $\\dfrac{3}{8}$ del total. Si hay $40$ estudiantes, hay $40 \\div 8 = 5$ grupos: $15$ niñas.',
    error: 'Responder $\\dfrac{3}{5}$ como fracción del total. Esa fracción compara niñas con niños, no con todos.',
    rel: ['regla-de-tres']
  },
  'conjuntos-venn': {
    t: 'Conjuntos y diagramas de Venn', tema: 'mt16', exam: 'AMBOS',
    que: 'Un conjunto es un grupo de elementos. Un diagrama de Venn dibuja cada conjunto como un círculo; lo que comparten queda en la parte común.',
    cuando: 'Encuestas («a cuántos les gusta…»), grupos que se mezclan, o los símbolos $\\cup$, $\\cap$, $-$ y la $c$ arriba.',
    como: [
      'Unión, $A \\cup B$: lo que está en $A$, en $B$ o en los dos. Intersección, $A \\cap B$: lo que está en los dos.',
      'Diferencia, $A - B$: lo de $A$ que no está en $B$. Complemento, $A^c$: todo lo que no está en $A$.',
      'Para llenar un diagrama, empieza por la parte común y ve hacia afuera.'
    ],
    porque: 'Si sumas $n(A) + n(B)$, los de la parte común se cuentan dos veces. Por eso $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$. Aquí $n(A)$ es cuántos elementos tiene $A$.',
    ejemplo: 'A $20$ les gusta el fútbol, a $15$ el básquet y a $5$ los dos. Solo fútbol: $20 - 5 = 15$. Alguno: $20 + 15 - 5 = 30$.',
    error: 'Confundir «solo $A$» con «$A$». Los de $A$ incluyen a los que también están en $B$.',
    rel: []
  },
  'principio-multiplicativo': {
    t: 'Principio multiplicativo (casillas)', tema: 'mt17', exam: 'AMBOS',
    que: 'Si una tarea se hace en etapas, el total de resultados es el producto de las opciones de cada etapa.',
    cuando: 'Elecciones que van juntas: «una entrada Y un plato», ropa, códigos, placas o números con cifras dadas.',
    como: [
      'Dibuja una casilla por cada etapa o posición.',
      'Escribe en cada casilla cuántas opciones tiene. Empieza por la casilla con más condiciones.',
      'Si no se puede repetir, cada casilla tiene una opción menos que la anterior.',
      'Multiplica los números de las casillas.'
    ],
    porque: 'Por cada opción de la primera etapa están todas las de la segunda. Con $3$ camisetas y $2$ gorras salen $3$ grupos de $2$: $3 \\cdot 2 = 6$. Un diagrama de árbol lo muestra: $3$ ramas, y de cada una salen $2$.',
    ejemplo: 'Códigos de $3$ letras con A, B, C y D sin repetir: $4 \\cdot 3 \\cdot 2 = 24$. Si se pueden repetir: $4 \\cdot 4 \\cdot 4 = 64$.',
    error: 'Sumar las opciones cuando las etapas van juntas. Sumar solo vale cuando eliges una cosa U otra.',
    rel: ['principio-aditivo', 'contar-pares']
  },
  'principio-aditivo': {
    t: 'Principio aditivo (separar en casos)', tema: 'mt17', exam: 'AMBOS',
    que: 'Separa las opciones en casos que no se mezclan. El total es la suma de lo que da cada caso.',
    cuando: 'Se elige una cosa U otra. También cuando una condición cambia según el caso, como si un número termina en $0$ o no.',
    como: [
      'Separa en casos que no tengan nada en común.',
      'Cuenta cada caso por separado, con casillas si hace falta.',
      'Suma los resultados de los casos.'
    ],
    porque: 'Cada resultado está en un solo caso. Al sumar, cada uno se cuenta exactamente una vez.',
    ejemplo: 'Llevar un solo libro entre $5$ novelas y $3$ cuentos: $5 + 3 = 8$ opciones.',
    error: 'Sumar casos que se mezclan: lo que está en los dos se cuenta dos veces. Ahí se resta la parte común, como en los diagramas de Venn.',
    rel: ['principio-multiplicativo', 'conjuntos-venn']
  },
  'contar-pares': {
    t: 'Contar pares (saludos y partidos)', tema: 'mt17', exam: 'AMBOS',
    que: 'Cuenta grupos de dos donde el orden no importa. El saludo de Ana con Beto es el mismo que el de Beto con Ana.',
    cuando: 'Apretones de manos, partidos de todos contra todos una sola vez, o segmentos entre puntos.',
    como: [
      'Cada uno de los $n$ se junta con los otros $n - 1$.',
      'Multiplica: $n \\cdot (n - 1)$. Aquí $n$ es cuántos hay.',
      'Divide para $2$, porque así cada par quedó contado dos veces.'
    ],
    porque: 'En $n \\cdot (n - 1)$, el par Ana y Beto aparece dos veces. Sale al contar los saludos de Ana y otra vez con los de Beto.',
    ejemplo: 'Con $5$ personas: $5 \\cdot 4 = 20$ y $20 \\div 2 = 10$ saludos. En orden: $4 + 3 + 2 + 1 = 10$.',
    error: 'Olvidar dividir para $2$. Si el orden sí importa, como elegir presidente y secretario, no se divide.',
    rel: ['principio-multiplicativo']
  },
  'operacion-definida': {
    t: 'Operación definida', tema: 'mt21', exam: 'AMBOS',
    que: 'Es una regla nueva que inventa el enunciado, con un símbolo como $\\star$. Dice qué hacer con dos números.',
    cuando: 'El enunciado dice «se define $a \\star b = \\dots$» y después pide calcular con números.',
    como: [
      'El número de la izquierda del símbolo ocupa el lugar de $a$; el de la derecha, el de $b$.',
      'Reemplaza cada letra por su número, con paréntesis si es negativo.',
      'Calcula en el orden de siempre: potencias, multiplicaciones y al final sumas y restas.',
      'Si hay paréntesis, calcúlalo primero. Su resultado entra como un número más.'
    ],
    porque: 'La regla es como una receta con dos ingredientes. Cada ingrediente tiene su lugar, así que cambiar el orden puede cambiar el resultado.',
    ejemplo: 'Si $a \\star b = 2a - b$, entonces $4 \\star (-1) = 2 \\cdot 4 - (-1) = 8 + 1 = 9$. Al revés: $(-1) \\star 4 = -2 - 4 = -6$.',
    error: 'Cambiar el orden de los números. $a \\star b$ no tiene por qué ser igual a $b \\star a$.',
    rel: ['valor-numerico', 'despejar']
  },
  'terminos-semejantes': {
    t: 'Términos semejantes', tema: 'mt21', exam: 'AMBOS',
    que: 'Son términos con la misma letra y el mismo exponente, como $5x^2$ y $-2x^2$. Solo esos se pueden juntar.',
    cuando: 'Para simplificar una expresión, sobre todo después de quitar paréntesis.',
    como: [
      'Quita los paréntesis: el número de afuera multiplica a todo lo de adentro, con su signo.',
      'Agrupa los términos que tienen la misma parte con letras.',
      'Suma o resta solo los números que van delante de las letras. La parte con letras no cambia.'
    ],
    porque: '$5x^2 - 2x^2$ son cinco veces $x^2$ menos dos veces $x^2$: quedan tres veces, $3x^2$. Es la propiedad distributiva al revés.',
    ejemplo: '$7x - 3(x - 2) = 7x - 3x + 6 = 4x + 6$. Prueba con $x = 1$: $7 - 3(1 - 2) = 10$ y $4 + 6 = 10$.',
    error: 'Juntar términos distintos: $3x + 2x^2$ no es $5x^3$. Se queda como está.',
    rel: ['propiedades', 'valor-numerico']
  },
  'productos-notables': {
    t: 'Productos notables', tema: 'mt22', exam: 'AMBOS',
    que: 'Son multiplicaciones que aparecen tanto que conviene saber su resultado de memoria.',
    cuando: 'Al ver un binomio al cuadrado, como $(x + 3)^2$, o una suma por su diferencia, como $(x + 3)(x - 3)$.',
    como: [
      'Cuadrado de un binomio: $(p + q)^2 = p^2 + 2pq + q^2$.',
      'Si es resta: $(p - q)^2 = p^2 - 2pq + q^2$. Solo cambia el signo del medio.',
      'Suma por diferencia: $(p + q)(p - q) = p^2 - q^2$.'
    ],
    porque: 'Salen de multiplicar término por término. En $(p + q)(p + q)$ aparecen $pq$ y $qp$, que juntos dan $2pq$. En $(p + q)(p - q)$ esos términos tienen signos opuestos y se cancelan.',
    ejemplo: '$(x + 3)^2 = x^2 + 6x + 9$. Prueba con $x = 1$: $4^2 = 16$ y $1 + 6 + 9 = 16$.',
    error: 'Escribir $(x + 3)^2 = x^2 + 9$. Falta el término del medio, $6x$.',
    rel: ['propiedades', 'terminos-semejantes']
  },
  'teorema-residuo': {
    t: 'Teorema del residuo', tema: 'mt22', exam: 'EPN',
    que: 'El residuo de dividir un polinomio $P(x)$ para $(x - a)$ es $P(a)$. No hace falta hacer la división.',
    cuando: 'Piden el residuo de dividir para $(x - a)$ o $(x + a)$, o un valor para que la división sea exacta.',
    como: [
      'Busca el número que hace cero al divisor: para $(x - 2)$ es $2$; para $(x + 2)$ es $-2$.',
      'Reemplaza ese número en $P(x)$ y calcula.',
      'El resultado es el residuo. Si da $0$, la división es exacta: el polinomio es divisible.'
    ],
    porque: 'Toda división cumple $P(x) = (x - a) \\cdot Q(x) + r$. Con $x = a$ el primer término vale $0$, así que queda $P(a) = r$.',
    ejemplo: 'Residuo de $x^2 + 3x - 1$ para $(x - 2)$: $P(2) = 4 + 6 - 1 = 9$.',
    error: 'Usar el número con el signo cambiado. Para $(x + 2)$ se reemplaza $-2$, no $2$.',
    rel: ['ruffini', 'valor-numerico']
  },
  'ruffini': {
    t: 'División con Ruffini', tema: 'mt22', exam: 'EPN',
    que: 'Es una forma corta de dividir un polinomio para $(x - a)$. Solo se usan los coeficientes y el número $a$.',
    cuando: 'El divisor es $x$ más o menos un número, y piden el cociente o el residuo.',
    como: [
      'Escribe los coeficientes de mayor a menor grado. Si falta un grado, pon $0$.',
      'A la izquierda, el número que hace cero al divisor.',
      'Baja el primero. Multiplícalo por el número de la izquierda y súmalo al siguiente. Repite.',
      'El último número de abajo es el residuo. Los demás son los coeficientes del cociente, un grado menor.'
    ],
    porque: 'Es la división larga sin escribir las $x$. Cada vuelta da un coeficiente del cociente y lleva lo que sobra al grado siguiente.',
    ejemplo: '$x^2 + 3x - 1$ para $(x - 2)$: baja $1$; $3 + 2 \\cdot 1 = 5$; $-1 + 2 \\cdot 5 = 9$. Cociente $x + 5$, residuo $9$.',
    error: 'Olvidar el $0$ de un grado que falta: $x^3 - 5x + 2$ tiene coeficientes $1$, $0$, $-5$ y $2$.',
    rel: ['teorema-residuo']
  },
  'factor-comun': {
    t: 'Factor común', tema: 'mt23', exam: 'AMBOS',
    que: 'Factorizar es escribir una suma como un producto. El primer paso siempre es sacar lo que se repite en todos los términos.',
    cuando: 'Piden factorizar, simplificar una fracción algebraica o resolver una ecuación igualada a $0$.',
    como: [
      'Números: saca el MCD de los coeficientes.',
      'Letras: saca cada letra que esté en todos los términos, con su menor exponente.',
      'Divide cada término para el factor común y escribe lo que queda dentro del paréntesis.',
      'Revisa si algún factor se puede factorizar otra vez.'
    ],
    porque: 'Es la propiedad distributiva al revés: $ab + ac = a(b + c)$. Si multiplicas para volver, debe salir la expresión de partida.',
    ejemplo: '$6x^3y - 4x^2y^2 = 2x^2y(3x - 2y)$. Con $x = 1$ y $y = 1$: $6 - 4 = 2$ y $2 \\cdot (3 - 2) = 2$.',
    error: 'Sacar las letras con el mayor exponente, o quedarse a medias y no sacar todo lo común.',
    rel: ['mcd-mcm', 'propiedades', 'diferencia-cuadrados']
  },
  'diferencia-cuadrados': {
    t: 'Diferencia de cuadrados', tema: 'mt23', exam: 'AMBOS',
    que: 'Un cuadrado menos otro cuadrado se factoriza como la resta por la suma: $p^2 - q^2 = (p - q)(p + q)$.',
    cuando: 'Hay dos términos restados y los dos son cuadrados, como $x^2 - 9$ o $4x^2 - 25$. También sirve para calcular rápido.',
    como: [
      'Comprueba que los dos términos son cuadrados y que se restan.',
      'Saca la raíz de cada uno: esos son $p$ y $q$.',
      'Escribe $(p - q)(p + q)$.'
    ],
    porque: 'Al multiplicar $(p - q)(p + q)$ salen $-pq$ y $+pq$, que se cancelan. Solo quedan $p^2$ y $-q^2$.',
    ejemplo: '$4x^2 - 25 = (2x - 5)(2x + 5)$. También $52^2 - 48^2 = 4 \\cdot 100 = 400$.',
    error: 'Confundirla con un binomio al cuadrado: $x^2 - 9$ no es $(x - 3)^2$. Una suma de cuadrados, como $x^2 + 9$, no se factoriza.',
    rel: ['productos-notables', 'factor-comun']
  },
  'factorizar-trinomio': {
    t: 'Factorizar un trinomio', tema: 'mt23', exam: 'AMBOS',
    que: 'Un trinomio como $x^2 + 5x + 6$ se escribe como producto de dos binomios: $(x + 2)(x + 3)$.',
    cuando: 'Hay tres términos: uno con $x^2$, uno con $x$ y un número.',
    como: [
      'Si empieza con $x^2$: busca dos números que multiplicados den el último término y sumados, el número de la $x$.',
      'Si empieza con $ax^2$: busca dos números que multipliquen $a$ por el último y sumen el número de la $x$.',
      'Con esos dos números parte el término del medio y agrupa de dos en dos.'
    ],
    porque: '$(x + m)(x + n) = x^2 + (m + n)x + mn$. Por eso el número de la $x$ es la suma y el último es el producto.',
    ejemplo: '$x^2 - x - 6$: $(-3) \\cdot 2 = -6$ y $-3 + 2 = -1$. Queda $(x - 3)(x + 2)$.',
    error: 'Equivocarse en los signos. Si el último término es negativo, un número es positivo y el otro negativo.',
    rel: ['factor-comun', 'productos-notables']
  },
  'fraccion-algebraica': {
    t: 'Simplificar fracciones algebraicas', tema: 'mt24', exam: 'AMBOS',
    que: 'Es una fracción con letras arriba o abajo. Se simplifica igual que $\\dfrac{6}{9} = \\dfrac{2}{3}$: cancelando factores comunes.',
    cuando: 'Piden simplificar, o preguntan para qué valores la fracción no está definida.',
    como: [
      'Factoriza el numerador y el denominador.',
      'Cancela solo los factores que están arriba y abajo.',
      'Los valores que hacen cero el denominador original quedan prohibidos, aunque su factor se cancele.'
    ],
    porque: 'Un factor común multiplica a todo arriba y a todo abajo. Dividir arriba y abajo para lo mismo es dividir para $1$: el valor no cambia.',
    ejemplo: '$\\dfrac{x^2 + 3x}{x^2 - 9} = \\dfrac{x(x + 3)}{(x - 3)(x + 3)} = \\dfrac{x}{x - 3}$, con $x \\ne 3$ y $x \\ne -3$.',
    error: 'Tachar términos que suman: en $\\dfrac{x + 2}{x + 5}$ no se cancela la $x$. Esa fracción ya está simplificada.',
    rel: ['factor-comun', 'diferencia-cuadrados', 'operar-fracciones-algebraicas']
  },
  'operar-fracciones-algebraicas': {
    t: 'Operar fracciones algebraicas', tema: 'mt24', exam: 'AMBOS',
    que: 'Se suman, restan, multiplican y dividen con las mismas reglas que las fracciones de números.',
    cuando: 'Hay dos o más fracciones con letras unidas por $+$, $-$, $\\cdot$ o $\\div$.',
    como: [
      'Sumar o restar: busca un denominador común, amplifica y junta los numeradores.',
      'Multiplicar: arriba por arriba y abajo por abajo. Antes, factoriza y cancela.',
      'Dividir: multiplica por la segunda fracción volteada.',
      'Si hay un menos delante de una fracción, cambia el signo de todo su numerador.'
    ],
    porque: 'Las letras representan números. Por eso las reglas de las fracciones de números siguen valiendo.',
    ejemplo: '$\\dfrac{1}{x} + \\dfrac{2}{x + 1} = \\dfrac{(x + 1) + 2x}{x(x + 1)} = \\dfrac{3x + 1}{x(x + 1)}$.',
    error: 'Sumar numeradores con numeradores y denominadores con denominadores. Eso tampoco vale con números: $\\dfrac{1}{2} + \\dfrac{1}{2}$ no es $\\dfrac{2}{4}$.',
    rel: ['sumar-fracciones', 'fraccion-algebraica']
  },
  'sucesion-aritmetica': {
    t: 'Sucesión aritmética', tema: 'mt25', exam: 'PAA',
    que: 'Es una lista de números donde cada uno es el anterior más un mismo número, la diferencia $d$.',
    cuando: 'La resta entre términos seguidos siempre da lo mismo. También en figuras que crecen igual en cada paso.',
    como: [
      'Halla la diferencia: resta un término menos el anterior.',
      'Del primer término al término $n$ hay $n - 1$ saltos.',
      'Usa $a_n = a_1 + (n - 1) \\cdot d$. Aquí $a_1$ es el primer término y $a_n$ el del lugar $n$.',
      'Si te dan el número y piden el lugar, iguala la fórmula a ese número y despeja $n$.'
    ],
    porque: 'Cada salto suma $d$. Para llegar al lugar $n$ se dan $n - 1$ saltos desde el primero, así que se suma $(n - 1) \\cdot d$.',
    ejemplo: 'En $5, 8, 11, \\ldots$ la diferencia es $3$. El término $10$ es $5 + 9 \\cdot 3 = 32$.',
    error: 'Usar $n$ saltos en lugar de $n - 1$. El primer término ya está puesto antes de saltar.',
    rel: ['sucesion-geometrica', 'patron-ciclico']
  },
  'sucesion-geometrica': {
    t: 'Sucesión geométrica', tema: 'mt25', exam: 'PAA',
    que: 'Es una lista de números donde cada uno es el anterior multiplicado por un mismo número, la razón $r$.',
    cuando: 'La división entre términos seguidos siempre da lo mismo: se duplica, se triplica, se reduce a la mitad.',
    como: [
      'Halla la razón: divide un término para el anterior.',
      'Del primer término al término $n$ hay $n - 1$ multiplicaciones.',
      'Usa $a_n = a_1 \\cdot r^{n - 1}$.'
    ],
    porque: 'Multiplicar $n - 1$ veces por $r$ es lo mismo que multiplicar por $r^{n - 1}$.',
    ejemplo: 'En $3, 6, 12, \\ldots$ la razón es $2$. El término $6$ es $3 \\cdot 2^5 = 3 \\cdot 32 = 96$.',
    error: 'Confundirla con la aritmética y sumar en vez de multiplicar. Revisa con restas y con divisiones cuál da siempre lo mismo.',
    rel: ['sucesion-aritmetica', 'leyes-exponentes']
  },
  'patron-ciclico': {
    t: 'Patrón que se repite (ciclo)', tema: 'mt25', exam: 'PAA',
    que: 'Es una lista que repite siempre el mismo grupo de elementos, en el mismo orden.',
    cuando: 'Preguntan qué elemento está en un lugar lejano, como el $100$, de algo que se repite: colores, letras, días.',
    como: [
      'Cuenta cuántos elementos tiene el ciclo.',
      'Divide el lugar para ese número y mira el residuo.',
      'Residuo $r$: es el elemento $r$ del ciclo. Residuo $0$: es el último del ciclo.'
    ],
    porque: 'Cada ciclo completo vuelve al inicio. Los ciclos completos no cambian dónde estás; solo importa lo que sobra.',
    ejemplo: 'Ciclo A, B, C. Lugar $50$: $50 = 3 \\cdot 16 + 2$, residuo $2$, es B.',
    error: 'Con residuo $0$, elegir el primero. Residuo $0$ quiere decir que el ciclo terminó justo, así que es el último.',
    rel: ['sucesion-aritmetica']
  },
  'ecuacion-fracciones': {
    t: 'Ecuaciones con fracciones', tema: 'mt31', exam: 'AMBOS',
    que: 'Una ecuación con denominadores se convierte en una sin fracciones multiplicando todo por el mcm de los denominadores.',
    cuando: 'La $x$ aparece dentro de fracciones, como en $\\dfrac{x}{3} + \\dfrac{x - 1}{2} = 4$.',
    como: [
      'Halla el mcm de todos los denominadores.',
      'Multiplica cada término de los dos lados por ese mcm y simplifica cada fracción.',
      'Si un numerador tiene dos términos, ponlo entre paréntesis antes de multiplicar.',
      'Resuelve la ecuación que queda con la balanza.'
    ],
    porque: 'Multiplicar los dos lados por el mismo número mantiene la igualdad. El mcm se elige porque se divide exacto para cada denominador.',
    ejemplo: '$\\dfrac{x}{3} + \\dfrac{x - 1}{2} = 4$. Por $6$: $2x + 3(x - 1) = 24$, o sea $5x - 3 = 24$, y $x = \\dfrac{27}{5}$.',
    error: 'Multiplicar solo las fracciones y olvidar el número suelto del otro lado. También olvidar el paréntesis: $3(x - 1)$ es $3x - 3$, no $3x - 1$.',
    rel: ['despejar', 'mcd-mcm']
  },
  'despejar-formula': {
    t: 'Despejar una letra en una fórmula', tema: 'mt31', exam: 'AMBOS',
    que: 'Es dejar sola una letra de una fórmula. Se usan las mismas reglas de la balanza que con números.',
    cuando: 'Piden una fórmula para otra letra, o conoces todos los datos menos uno que está dentro de la fórmula.',
    como: [
      'Mira qué operaciones rodean a la letra que buscas.',
      'Deshazlas de afuera hacia adentro: primero lo que suma o resta, después lo que multiplica o divide.',
      'Cada operación se hace en los dos lados, y a todo el lado.'
    ],
    porque: 'Las letras representan números. Por eso valen las mismas reglas que con números: lo que se hace a un lado se hace al otro.',
    ejemplo: '$v = v_0 + at$. Resta $v_0$: $v - v_0 = at$. Divide para $a$: $t = \\dfrac{v - v_0}{a}$.',
    error: 'Dividir solo una parte del lado: de $v - v_0 = at$ no sale $\\dfrac{v}{a} - v_0$.',
    rel: ['despejar']
  },
  'sistemas-2x2': {
    t: 'Sistema de dos ecuaciones (2×2)', tema: 'mt32', exam: 'AMBOS',
    que: 'Son dos ecuaciones con dos letras, $x$ e $y$. La solución es el par de valores que cumple las dos a la vez.',
    cuando: 'Hay dos cantidades que no conoces y dos datos sobre ellas. Por ejemplo: autos y motos, dos tipos de monedas, suma y diferencia.',
    como: [
      'Eliminación: multiplica las ecuaciones para que la $x$ lleve el mismo número en las dos. Ese número se llama coeficiente.',
      'Resta las ecuaciones: la $x$ se va y queda una ecuación con solo $y$.',
      'Sustitución: despeja una letra en una ecuación y reemplázala en la otra.',
      'Con una letra hallada, reemplaza para hallar la otra. Escribe el par en orden: $(x;\\ y)$.'
    ],
    porque: 'Si dos igualdades son ciertas, su suma y su resta también lo son. Multiplicar toda una ecuación por un número tampoco la cambia. Por eso se pueden combinar hasta que quede una sola letra.',
    ejemplo: '$x + y = 7$ y $x - y = 1$. Suma las dos: $2x = 8$, así $x = 4$. Reemplaza: $4 + y = 7$, así $y = 3$. Par: $(4;\\ 3)$.',
    error: 'Restar mal un negativo: $3y - (-y)$ es $4y$, no $2y$. Comprueba siempre el par en la ecuación que no usaste.',
    rel: ['tipos-de-sistema', 'despejar']
  },
  'sistemas-3x3': {
    t: 'Sistema de tres ecuaciones (3×3)', tema: 'mt32', exam: 'EPN',
    que: 'Son tres ecuaciones con tres letras, $x$, $y$ y $z$. La solución es la terna $(x;\\ y;\\ z)$ que cumple las tres.',
    cuando: 'El ejercicio da tres ecuaciones con tres letras.',
    como: [
      'Elige una letra para eliminar, por ejemplo la $z$.',
      'Combina dos pares de ecuaciones para que la $z$ se cancele. Quedan dos ecuaciones con $x$ e $y$.',
      'Resuelve ese sistema 2×2.',
      'Reemplaza $x$ e $y$ en una ecuación de partida para hallar $z$.'
    ],
    porque: 'Cada combinación de ecuaciones ciertas también es cierta. Al quitar la misma letra dos veces, el problema se reduce a uno que ya sabes resolver.',
    ejemplo: '$x + y + z = 6$, $x - y - z = 0$ y $y - z = 1$. Suma las dos primeras: $2x = 6$, así $x = 3$. Queda $y + z = 3$ y $y - z = 1$: $y = 2$, $z = 1$.',
    error: 'Eliminar letras distintas en cada par. Si en un par quitas la $z$ y en el otro la $y$, no queda un sistema 2×2.',
    rel: ['sistemas-2x2']
  },
  'tipos-de-sistema': {
    t: '¿Cuántas soluciones tiene un sistema?', tema: 'mt32', exam: 'AMBOS',
    que: 'Cada ecuación de un sistema 2×2 es una recta. Las rectas pueden cortarse una vez, no cortarse nunca o ser la misma.',
    cuando: 'Preguntan cuántas soluciones hay, o qué valor hace que no haya solución o que haya infinitas.',
    como: [
      'Compara los números de la $x$ y de la $y$. ¿Los de la segunda son los de la primera por un mismo número?',
      'Si no: las rectas se cortan en un punto. Hay una solución.',
      'Si sí, mira el lado derecho. Si también va multiplicado por ese número, es la misma recta: infinitas soluciones.',
      'Si el lado derecho no va multiplicado igual, son paralelas: ninguna solución.'
    ],
    porque: 'Los números de la $x$ y de la $y$ fijan la inclinación de la recta. El lado derecho solo la mueve de lugar. Misma inclinación y otro lugar: paralelas.',
    ejemplo: '$x + 2y = 3$ y $2x + 4y = 7$. La $x$ y la $y$ van por $2$, pero $3 \\cdot 2 = 6$, no $7$. Son paralelas: no hay solución.',
    error: 'Creer que todo sistema tiene una sola solución. Nunca hay exactamente dos: dos rectas distintas se cortan una vez o ninguna.',
    rel: ['sistemas-2x2']
  },
  'producto-cero': {
    t: 'Regla del producto cero', tema: 'mt33', exam: 'AMBOS',
    que: 'Si una multiplicación da $0$, al menos uno de los factores vale $0$.',
    cuando: 'Una ecuación tiene $x^2$ y se puede escribir como una multiplicación igualada a $0$.',
    como: [
      'Pasa todo a un lado, para que el otro lado sea $0$.',
      'Factoriza: escribe ese lado como una multiplicación.',
      'Iguala cada factor a $0$ y despeja cada uno.',
      'Responde con todas las soluciones.'
    ],
    porque: 'Dos números distintos de $0$ nunca dan $0$ al multiplicarse. Por eso, si el producto es $0$, uno de ellos tiene que ser $0$.',
    ejemplo: '$(x - 2)(x + 5) = 0$. Entonces $x - 2 = 0$ o $x + 5 = 0$. Así $x = 2$ o $x = -5$.',
    error: 'Usarla cuando el otro lado no es $0$. De $(x - 1)(x - 2) = 6$ no sale $x - 1 = 6$.',
    rel: ['factorizar-trinomio', 'factor-comun', 'cuadratica-incompleta']
  },
  'cuadratica-incompleta': {
    t: 'Ecuaciones de segundo grado incompletas', tema: 'mt33', exam: 'AMBOS',
    que: 'Son ecuaciones con $x^2$ a las que les falta un término: el de la $x$ sola o el número solo.',
    cuando: 'La ecuación tiene la forma $ax^2 = bx$ o $ax^2 = c$.',
    como: [
      'Si falta el número solo ($ax^2 = bx$): pasa todo a un lado y saca $x$ como factor común. Una solución es siempre $x = 0$.',
      'Si falta la $x$ sola ($ax^2 = c$): deja sola la $x^2$ y busca el número que al cuadrado da ese valor.',
      'En el segundo caso hay dos soluciones: una positiva y una negativa.'
    ],
    porque: 'Un número negativo al cuadrado da positivo: $(-3)^{2} = 9$, igual que $3^{2} = 9$. Por eso $x^2 = 9$ tiene dos soluciones.',
    ejemplo: '$2x^2 = 6x$: $2x^2 - 6x = 0$, $2x(x - 3) = 0$, así $x = 0$ o $x = 3$. Y $x^2 - 16 = 0$: $x^2 = 16$, así $x = 4$ o $x = -4$.',
    error: 'Dividir para $x$: se pierde la solución $x = 0$. Y olvidar la solución negativa de $x^2 = c$.',
    rel: ['producto-cero', 'factor-comun']
  },
  'formula-general': {
    t: 'Fórmula general de segundo grado', tema: 'mt33', exam: 'AMBOS',
    que: 'Da las soluciones de cualquier ecuación $ax^2 + bx + c = 0$: $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$.',
    cuando: 'La ecuación tiene $x^2$ y no encuentras dos números enteros para factorizar.',
    como: [
      'Pasa todo a un lado e identifica $a$, $b$ y $c$, cada uno con su signo.',
      'Calcula el discriminante: $\\Delta = b^2 - 4ac$.',
      'Reemplaza: $x = \\dfrac{-b \\pm \\sqrt{\\Delta}}{2a}$. El $\\pm$ da dos soluciones.',
      'Simplifica la raíz y luego la fracción.'
    ],
    porque: 'Sale de completar el cuadrado en $ax^2 + bx + c = 0$: se suma lo necesario para tener $(x + \\text{algo})^2$ y se saca raíz.',
    ejemplo: '$x^2 - 2x - 2 = 0$: $a = 1$, $b = -2$, $c = -2$. $\\Delta = 4 + 8 = 12$. $x = \\dfrac{2 \\pm 2\\sqrt{3}}{2} = 1 \\pm \\sqrt{3}$.',
    error: 'Dividir para $2a$ solo la raíz. La raya de la fracción divide también al $-b$.',
    rel: ['discriminante', 'radicales', 'producto-cero']
  },
  'discriminante': {
    t: 'Discriminante', tema: 'mt33', exam: 'AMBOS',
    que: 'Es el número $\\Delta = b^2 - 4ac$, el que va dentro de la raíz en la fórmula general.',
    cuando: 'Preguntan cuántas soluciones reales tiene una ecuación de segundo grado, sin resolverla.',
    como: [
      'Identifica $a$, $b$ y $c$ en $ax^2 + bx + c = 0$.',
      'Calcula $\\Delta = b^2 - 4ac$.',
      'Si es positivo, hay dos soluciones. Si es $0$, hay una. Si es negativo, no hay solución real.'
    ],
    porque: 'La fórmula tiene $\\pm\\sqrt{\\Delta}$. Si $\\Delta$ es positivo, sumar y restar su raíz da dos valores. Si es $0$, uno solo. Si es negativo, la raíz no existe entre los números reales.',
    ejemplo: '$x^2 + 2x + 5 = 0$: $\\Delta = 4 - 20 = -16$. Es negativo: no hay solución real.',
    error: 'Olvidar el signo de $c$. Con $c$ negativo, $-4ac$ se vuelve positivo.',
    rel: ['formula-general']
  },
  'suma-producto-raices': {
    t: 'Suma y producto de las soluciones', tema: 'mt33', exam: 'AMBOS',
    que: 'En $ax^2 + bx + c = 0$, las dos soluciones suman $-\\dfrac{b}{a}$ y su producto es $\\dfrac{c}{a}$.',
    cuando: 'Piden la suma o el producto de las soluciones sin resolver la ecuación.',
    como: [
      'Identifica $a$, $b$ y $c$, cada uno con su signo.',
      'Suma: $-\\dfrac{b}{a}$. No olvides el signo menos.',
      'Producto: $\\dfrac{c}{a}$.'
    ],
    porque: 'Si las soluciones son $x_1$ y $x_2$, la ecuación es $a(x - x_1)(x - x_2) = 0$. Al multiplicar, el número de la $x$ es $-a(x_1 + x_2)$, que es $b$. El número solo es $a x_1 x_2$, que es $c$.',
    ejemplo: '$x^2 - 5x + 6 = 0$ tiene soluciones $2$ y $3$. Suma: $-\\dfrac{-5}{1} = 5 = 2 + 3$. Producto: $\\dfrac{6}{1} = 6 = 2 \\cdot 3$.',
    error: 'Olvidar el menos de la suma: es $-\\dfrac{b}{a}$, no $\\dfrac{b}{a}$.',
    rel: ['formula-general']
  },
  'ecuacion-racional': {
    t: 'Ecuaciones con la incógnita en el denominador', tema: 'mt34', exam: 'PAA',
    que: 'Son ecuaciones con fracciones que tienen $x$ abajo, como $\\dfrac{3}{x - 1} = \\dfrac{2}{x + 4}$.',
    cuando: 'La $x$ aparece en algún denominador.',
    como: [
      'Anota los valores prohibidos: los que hacen $0$ algún denominador.',
      'Multiplica por los denominadores para quitar las fracciones. Con una fracción a cada lado, multiplica en cruz.',
      'Resuelve la ecuación que queda.',
      'Descarta los resultados que sean valores prohibidos.'
    ],
    porque: 'Al multiplicar por una expresión con $x$, se acepta sin querer el valor que la hace $0$. Ese valor puede salir como resultado, pero en la ecuación de partida daría una división para $0$.',
    ejemplo: '$\\dfrac{3}{x - 1} = \\dfrac{2}{x + 4}$. Prohibidos: $1$ y $-4$. En cruz: $3(x + 4) = 2(x - 1)$, $3x + 12 = 2x - 2$, $x = -14$. No es prohibido: sirve.',
    error: 'Olvidar revisar los valores prohibidos. Si el resultado anula un denominador, no es solución.',
    rel: ['ecuacion-fracciones', 'producto-cero']
  },
  'ecuacion-radical': {
    t: 'Ecuaciones con raíz cuadrada', tema: 'mt34', exam: 'PAA',
    que: 'Son ecuaciones donde la $x$ está dentro de una raíz cuadrada, como $\\sqrt{x + 3} = 5$.',
    cuando: 'La $x$ aparece debajo de una raíz.',
    como: [
      'Deja sola la raíz a un lado.',
      'Eleva al cuadrado los dos lados. Si el otro lado es un binomio, desarrolla su cuadrado completo.',
      'Resuelve la ecuación que queda.',
      'Comprueba cada resultado en la ecuación de partida y descarta los que no cumplen.'
    ],
    porque: 'Al elevar al cuadrado, un número y su opuesto dan lo mismo: $3^{2} = 9$ y $(-3)^{2} = 9$. Por eso la ecuación elevada puede tener soluciones de más.',
    ejemplo: '$\\sqrt{x + 3} = 5$. Al cuadrado: $x + 3 = 25$, así $x = 22$. Comprueba: $\\sqrt{25} = 5$.',
    error: 'No comprobar. En $\\sqrt{x} = x - 2$ salen $4$ y $1$, pero con $1$ queda $\\sqrt{1} = 1$ frente a $1 - 2 = -1$.',
    rel: ['radicales', 'producto-cero']
  },
  'trabajo-conjunto': {
    t: 'Trabajo conjunto', tema: 'mt34', exam: 'PAA',
    que: 'Problemas donde dos personas o máquinas hacen juntas un trabajo que cada una hace sola en cierto tiempo.',
    cuando: 'El enunciado da cuánto tarda cada uno solo y pregunta cuánto tardan juntos.',
    como: [
      'Si uno tarda $a$ horas, en una hora hace $\\dfrac{1}{a}$ del trabajo.',
      'Suma lo que hace cada uno en una hora.',
      'Invierte esa fracción: es el tiempo juntos.'
    ],
    porque: 'Lo que se puede sumar es el trabajo hecho en el mismo tiempo, no los tiempos. El tiempo es el trabajo completo, $1$, dividido para lo que se hace en una hora.',
    ejemplo: 'Uno tarda $3$ h y otro $6$ h. En una hora: $\\dfrac{1}{3} + \\dfrac{1}{6} = \\dfrac{2}{6} + \\dfrac{1}{6} = \\dfrac{3}{6} = \\dfrac{1}{2}$. Juntos tardan $2$ h.',
    error: 'Sumar o promediar los tiempos. Juntos siempre tardan menos que el más rápido.',
    rel: ['sumar-fracciones']
  },
  'intervalos': {
    t: 'Intervalos y recta numérica', tema: 'mt35', exam: 'AMBOS',
    que: 'Un intervalo es un tramo de la recta numérica. Sirve para escribir todos los valores que cumplen una desigualdad.',
    cuando: 'La respuesta de una inecuación, o un dibujo con un tramo sombreado.',
    como: [
      'Corchete o punto relleno: el extremo entra ($\\le$ o $\\ge$).',
      'Paréntesis o punto vacío: el extremo no entra ($<$ o $>$).',
      'El infinito siempre va con paréntesis: no es un número que se pueda alcanzar.',
      'Se escribe de menor a mayor, como se lee la recta de izquierda a derecha.'
    ],
    porque: 'Entre dos números hay infinitos valores, así que no se pueden listar. El intervalo dice dónde empieza y dónde termina el tramo, y si sus bordes entran.',
    ejemplo: '$-2 < x \\le 5$ se escribe $(-2,\\ 5]$: el $-2$ no entra y el $5$ sí. $x \\ge 3$ se escribe $[3,\\ +\\infty)$.',
    error: 'Poner corchete junto al infinito, o escribir el número mayor a la izquierda.',
    rel: ['inecuacion-lineal']
  },
  'inecuacion-lineal': {
    t: 'Inecuación de primer grado', tema: 'mt35', exam: 'AMBOS',
    que: 'Es como una ecuación de primer grado, pero con $<$, $>$, $\\le$ o $\\ge$ en lugar de $=$. La respuesta es un tramo de números.',
    cuando: 'Piden los valores de $x$ que hacen cierta una desigualdad con $x$ sin potencias.',
    como: [
      'Despeja la $x$ como en una ecuación: lo mismo en los dos lados.',
      'Si multiplicas o divides para un negativo, invierte el sentido: $<$ pasa a $>$.',
      'Escribe la respuesta como intervalo.'
    ],
    porque: 'Multiplicar por un negativo da la vuelta al orden. $2 < 6$, pero al multiplicar por $-1$ queda $-2 > -6$: el que era menor ahora es mayor.',
    ejemplo: '$5 - 2x > 1$. Resta $5$: $-2x > -4$. Divide para $-2$ e invierte: $x < 2$. Intervalo: $(-\\infty,\\ 2)$.',
    error: 'Olvidar invertir el sentido al dividir para un negativo. Sumar o restar un negativo no lo invierte.',
    rel: ['intervalos', 'despejar']
  },
  'tabla-de-signos': {
    t: 'Tabla de signos', tema: 'mt35', exam: 'EPN',
    que: 'Es una forma de ver dónde una expresión es positiva o negativa, por zonas de la recta.',
    cuando: 'Inecuaciones con $x^2$ o con $x$ en el denominador.',
    como: [
      'Pasa todo a un lado y deja $0$ al otro.',
      'Halla los puntos críticos: donde se anulan los factores y los denominadores.',
      'Prueba un número de cada zona y anota el signo.',
      'Toma las zonas con el signo que piden. Los puntos del denominador nunca entran.'
    ],
    porque: 'Una expresión solo cambia de signo donde vale $0$ o donde no existe. Entre dos puntos críticos seguidos, el signo se mantiene.',
    ejemplo: '$(x - 1)(x - 4) < 0$. Puntos: $1$ y $4$. Con $x = 2$: $(1)(-2) = -2$, negativo. Solución: $(1,\\ 4)$.',
    error: 'Multiplicar por un denominador con $x$ sin saber su signo. Eso puede invertir la desigualdad sin que lo notes.',
    rel: ['intervalos', 'producto-cero']
  },
  'ecuacion-valor-absoluto': {
    t: 'Ecuaciones con valor absoluto', tema: 'mt36', exam: 'AMBOS',
    que: 'Son ecuaciones con barras de valor absoluto, como $|2x - 1| = 5$.',
    cuando: 'La $x$ aparece dentro de las barras $|\\ |$.',
    como: [
      'Mira el lado derecho. Si es un número negativo, no hay solución.',
      'Si es positivo, plantea dos casos: lo de adentro vale ese número, o vale su opuesto.',
      'Resuelve cada caso.',
      'Si el lado derecho tiene $x$, comprueba que no quede negativo.'
    ],
    porque: 'El valor absoluto es la distancia al $0$. Hay dos números a una misma distancia del $0$, uno a cada lado: por eso salen dos casos.',
    ejemplo: '$|2x - 1| = 5$. Caso 1: $2x - 1 = 5$, $x = 3$. Caso 2: $2x - 1 = -5$, $x = -2$. Solución: $x = 3$ o $x = -2$.',
    error: 'Plantear solo el primer caso, o creer que la segunda solución es el opuesto de la primera.',
    rel: ['valor-absoluto', 'inecuacion-valor-absoluto']
  },
  'inecuacion-valor-absoluto': {
    t: 'Inecuaciones con valor absoluto', tema: 'mt36', exam: 'AMBOS',
    que: 'Son desigualdades con barras de valor absoluto, como $|x - 2| < 3$ o $|x - 2| > 3$.',
    cuando: 'La $x$ está dentro de las barras y hay $<$, $>$, $\\le$ o $\\ge$.',
    como: [
      'Menor que $c$: lo de adentro está entre $-c$ y $c$. Queda una inecuación doble y un solo tramo.',
      'Mayor que $c$: lo de adentro es mayor que $c$ o menor que $-c$. Quedan dos tramos.',
      'Despeja la $x$ en cada parte y escribe el intervalo.'
    ],
    porque: 'Menor que $c$ quiere decir cerca del $0$, a menos de $c$ de distancia. Mayor que $c$ quiere decir lejos, a un lado o al otro.',
    ejemplo: '$|x - 2| < 3$: $-3 < x - 2 < 3$, así $-1 < x < 5$. En cambio, $|x - 2| > 3$ da $x > 5$ o $x < -1$.',
    error: 'Confundir los casos: con «menor» sale un solo tramo, y con «mayor» salen dos.',
    rel: ['ecuacion-valor-absoluto', 'intervalos']
  },
  'plano-cartesiano': {
    t: 'Plano cartesiano', tema: 'mt05', exam: 'AMBOS',
    que: 'Son dos rectas numéricas que se cruzan en $0$: una horizontal, el eje $x$, y una vertical, el eje $y$. Cada punto se nombra con un par $(x;\\ y)$.',
    cuando: 'Hay que ubicar puntos, leer coordenadas o medir distancias en una cuadrícula.',
    como: [
      'Parte del origen, el cruce de los ejes: $(0;\\ 0)$.',
      'La $x$ dice cuánto ir a la derecha (positiva) o a la izquierda (negativa).',
      'La $y$ dice cuánto subir (positiva) o bajar (negativa).',
      'En la misma horizontal o vertical, la distancia es la mayor coordenada menos la menor.'
    ],
    porque: 'Con dos números se ubica cualquier punto de la hoja, igual que con calle y número se ubica una casa.',
    ejemplo: '$(3;\\ -2)$: tres a la derecha y dos hacia abajo. La distancia de $(-1;\\ 4)$ a $(5;\\ 4)$ es $5 - (-1) = 6$.',
    error: 'Escribir el par al revés, $(y;\\ x)$. Primero va siempre el movimiento horizontal.',
    rel: ['enteros-signos']
  },
  'area-perimetro': {
    t: 'Área y perímetro', tema: 'mt05', exam: 'AMBOS',
    que: 'El perímetro es el largo del borde de una figura. El área es la superficie que ocupa.',
    cuando: 'Piden cercar o bordear algo (perímetro), o cubrir o pintar una superficie (área).',
    como: [
      'Perímetro: suma todos los lados. Va en unidades de longitud, como m.',
      'Rectángulo: área = largo por ancho.',
      'Triángulo: área = base por altura, dividido para $2$. La altura forma $90^\\circ$ con la base.',
      'El área va en unidades cuadradas, como $\\mathrm{m^2}$.'
    ],
    porque: 'El área cuenta cuántos cuadrados de $1$ por $1$ caben. En un rectángulo de $5$ por $3$ caben $3$ filas de $5$: $15$. Un triángulo es la mitad de un paralelogramo con su misma base y altura.',
    ejemplo: 'Rectángulo de $8$ m por $3$ m: perímetro $2 \\cdot (8 + 3) = 22$ m; área $8 \\cdot 3 = 24\\ \\mathrm{m^2}$. Triángulo de base $8$ y altura $3$: área $12$.',
    error: 'Usar un lado inclinado como altura del triángulo, o confundir área con perímetro.',
    rel: ['area-compuesta']
  },
  'tipos-de-angulo': {
    t: 'Tipos de ángulo', tema: 'mt05', exam: 'AMBOS',
    que: 'Un ángulo mide cuánto se abren dos rectas desde un mismo punto. Se mide en grados ($^\\circ$).',
    cuando: 'Piden clasificar un ángulo o hallar una parte de un ángulo conocido.',
    como: [
      'Agudo: menos de $90^\\circ$.',
      'Recto: $90^\\circ$, como la esquina de una hoja.',
      'Obtuso: entre $90^\\circ$ y $180^\\circ$. Llano: $180^\\circ$, media vuelta.',
      'Si un ángulo se parte en dos, las partes suman el total.'
    ],
    porque: 'Una vuelta completa mide $360^\\circ$. Media vuelta es $180^\\circ$ y un cuarto de vuelta, $90^\\circ$.',
    ejemplo: 'Un ángulo recto partido en dos: si una parte mide $35^\\circ$, la otra mide $90^\\circ - 35^\\circ = 55^\\circ$.',
    error: 'Confundir el ángulo recto ($90^\\circ$) con el llano ($180^\\circ$).',
    rel: []
  },
  'area-compuesta': {
    t: 'Área de figuras compuestas', tema: 'mt05', exam: 'AMBOS',
    que: 'Son figuras formadas por rectángulos, triángulos u otras figuras simples, unidas o recortadas.',
    cuando: 'La figura no es un rectángulo ni un triángulo, pero se puede partir o completar con ellos.',
    como: [
      'Completa la figura hasta una figura simple y resta lo que sobra.',
      'O parte la figura en figuras simples y suma sus áreas.',
      'Usa un camino para resolver y el otro para comprobar.'
    ],
    porque: 'El área no cambia si cortas una figura en pedazos y los vuelves a juntar. Por eso se puede sumar por partes o restar lo que falta.',
    ejemplo: 'Un rectángulo de $10$ por $6$ sin una esquina de $3$ por $2$: $60 - 6 = 54$. Partido en dos: $10 \\cdot 4 + 7 \\cdot 2 = 54$.',
    error: 'Sumar la parte quitada en lugar de restarla.',
    rel: ['area-perimetro']
  },
  'postulado-regla': {
    t: 'Postulado de la regla (distancia en una recta)', tema: 'mt51', exam: 'EPN',
    que: 'Los puntos de una recta se pueden numerar como una regla. A cada punto le toca un número: su coordenada.',
    cuando: 'Te dan las coordenadas de dos puntos de una recta y piden la distancia entre ellos.',
    como: [
      'Resta las dos coordenadas: $PQ = |p - q|$.',
      'Si sale negativo, quita el signo.',
      'Si hay un negativo, recuerda: restar un negativo es sumar.'
    ],
    porque: 'La resta cuenta cuántas unidades separan los dos números. El valor absoluto quita el signo que depende del orden en que restaste.',
    ejemplo: 'De $-3$ a $5$: $5 - (-3) = 5 + 3 = 8$. Contando en la recta: $3$ hasta el $0$ y $5$ más.',
    error: 'Restar sin cuidar el signo: $5 - 3 = 2$ en lugar de $5 - (-3) = 8$.',
    rel: ['punto-medio', 'valor-absoluto', 'postulados-basicos']
  },
  'punto-medio': {
    t: 'Punto medio de un segmento', tema: 'mt51', exam: 'AMBOS',
    que: 'Es el punto que está entre los extremos y parte al segmento en dos mitades iguales.',
    cuando: 'El enunciado dice «punto medio», «biseca» o «la mitad del segmento».',
    como: [
      'En una recta, su coordenada es el promedio: $\\dfrac{a + b}{2}$.',
      'Si te dan expresiones con $x$, iguala las dos mitades: $AM = MB$.',
      'El segmento entero mide el doble de una mitad: $AB = 2\\,AM$.'
    ],
    porque: 'El promedio de dos números queda justo en la mitad entre ellos: está a la misma distancia de los dos.',
    ejemplo: 'Extremos en $-4$ y $10$: $\\dfrac{-4 + 10}{2} = \\dfrac{6}{2} = 3$. Comprueba: de $-4$ a $3$ hay $7$, y de $3$ a $10$ también.',
    error: 'Dividir la distancia para 2. Eso da cuánto mide cada mitad, no dónde está el punto medio.',
    rel: ['postulado-regla', 'adicion-segmentos']
  },
  'adicion-segmentos': {
    t: 'Adición de segmentos', tema: 'mt51', exam: 'AMBOS',
    que: 'Si $B$ está entre $A$ y $C$, las dos partes suman el segmento entero: $AB + BC = AC$.',
    cuando: 'Hay tres puntos en una recta y te dan las partes o el total, a veces con $x$.',
    como: [
      'Escribe $AB + BC = AC$ con los datos.',
      'Resuelve la ecuación para hallar $x$.',
      'Responde lo que piden: $x$ o una longitud.'
    ],
    porque: 'Ir de $A$ a $C$ pasando por $B$ es recorrer las dos partes, una después de la otra.',
    ejemplo: '$AB = x + 2$, $BC = 2x$ y $AC = 14$: $3x + 2 = 14$, $3x = 12$, $x = 4$. Entonces $AB = 6$.',
    error: 'Usar $AB = BC$. Eso solo vale si $B$ es el punto medio.',
    rel: ['punto-medio', 'despejar']
  },
  'postulados-basicos': {
    t: 'Postulados de punto, recta y plano', tema: 'mt51', exam: 'EPN',
    que: 'Son ideas que se aceptan sin demostrar. Con ellas se demuestra todo lo demás de la geometría.',
    cuando: 'Preguntas sobre cuántas rectas o planos pasan por ciertos puntos, o dónde se cortan.',
    como: [
      'Por dos puntos distintos pasa exactamente una recta.',
      'Dos rectas distintas se cortan, como mucho, en un punto.',
      'Tres puntos que no están en una recta determinan exactamente un plano.'
    ],
    porque: 'Coinciden con la experiencia: con una regla, por dos puntos solo trazas una línea. Un trípode nunca cojea porque tres puntos fijan un plano.',
    ejemplo: '¿Cuántas rectas pasan por $A$ y $B$ si son distintos? Una sola.',
    error: 'Confundir un punto con dos: por un solo punto pasan infinitas rectas.',
    rel: ['postulado-regla']
  },
  'pares-de-angulos': {
    t: 'Par lineal y ángulos opuestos por el vértice', tema: 'mt52', exam: 'AMBOS',
    que: 'Un par lineal son dos ángulos vecinos cuyos lados no comunes forman una recta. Los opuestos por el vértice quedan frente a frente cuando dos rectas se cortan.',
    cuando: 'Hay un rayo que sale de una recta, o dos rectas que se cortan.',
    como: [
      'Par lineal: los dos ángulos suman $180^{\\circ}$.',
      'Opuestos por el vértice: los dos ángulos miden lo mismo.',
      'Si hay expresiones con $x$, plantea la suma o la igualdad y resuelve.'
    ],
    porque: 'Dos opuestos por el vértice forman par lineal con el mismo vecino. Los dos son $180^{\\circ}$ menos ese vecino, así que son iguales.',
    ejemplo: 'Dos rectas se cortan y un ángulo mide $70^{\\circ}$. Su opuesto mide $70^{\\circ}$, y cada vecino, $180 - 70 = 110^{\\circ}$.',
    error: 'Creer que dos ángulos vecinos cualesquiera suman $180^{\\circ}$. Solo si sus otros lados forman una recta.',
    rel: ['complemento-suplemento', 'tipos-de-angulo']
  },
  'complemento-suplemento': {
    t: 'Complemento y suplemento', tema: 'mt52', exam: 'AMBOS',
    que: 'Dos ángulos son complementarios si suman $90^{\\circ}$, y suplementarios si suman $180^{\\circ}$.',
    cuando: 'El enunciado dice «complemento», «suplemento», «complementarios» o «suplementarios».',
    como: [
      'El complemento de $x$ es $90 - x$.',
      'El suplemento de $x$ es $180 - x$.',
      'Traduce el enunciado a una ecuación con esas expresiones y resuelve.'
    ],
    porque: 'El complemento es lo que le falta al ángulo para una esquina. El suplemento, lo que le falta para media vuelta.',
    ejemplo: 'Un ángulo de $35^{\\circ}$: complemento $90 - 35 = 55^{\\circ}$; suplemento $180 - 35 = 145^{\\circ}$.',
    error: 'Confundirlos. Truco: la c de complemento va antes que la s de suplemento, y 0$ va antes que 80$.',
    rel: ['pares-de-angulos', 'tipos-de-angulo']
  },
  'bisectriz': {
    t: 'Bisectriz de un ángulo', tema: 'mt52', exam: 'AMBOS',
    que: 'Es el rayo que sale del vértice y parte al ángulo en dos ángulos iguales.',
    cuando: 'El enunciado dice «bisectriz» o «biseca el ángulo».',
    como: [
      'Iguala las dos mitades.',
      'Resuelve para hallar $x$.',
      'Responde lo que piden: una mitad, o el doble para el ángulo entero.'
    ],
    porque: 'Si las dos partes son iguales y juntas forman el ángulo, cada una es la mitad del total.',
    ejemplo: 'Si la bisectriz parte un ángulo de $80^{\\circ}$, cada mitad mide $80 \\div 2 = 40^{\\circ}$.',
    error: 'Responder con una sola mitad cuando piden el ángulo entero.',
    rel: ['pares-de-angulos', 'punto-medio']
  },
  'paralelas-transversal': {
    t: 'Paralelas cortadas por una transversal', tema: 'mt53', exam: 'AMBOS',
    que: 'Una transversal es una recta que corta a dos rectas. Si esas dos son paralelas, los ocho ángulos que se forman tienen solo dos medidas.',
    cuando: 'La figura tiene dos rectas paralelas (marcadas con $\\parallel$ o con flechitas) y una recta que las corta.',
    como: [
      'Iguales: correspondientes (misma posición en cada cruce), alternos internos y alternos externos.',
      'Suman $180^{\\circ}$: conjugados internos (entre las paralelas, del mismo lado).',
      'Atajo: los agudos son iguales entre sí, los obtusos también, y un agudo más un obtuso dan $180^{\\circ}$.'
    ],
    porque: 'La transversal corta a las dos paralelas con la misma inclinación. Por eso los dos cruces son copias uno del otro.',
    ejemplo: 'Si un ángulo agudo mide $65^{\\circ}$, todos los agudos miden $65^{\\circ}$ y todos los obtusos, $180 - 65 = 115^{\\circ}$.',
    error: 'Usar estas igualdades cuando las rectas no son paralelas. Sin $\\parallel$, no valen.',
    rel: ['pares-de-angulos', 'suma-angulos-triangulo']
  },
  'suma-angulos-triangulo': {
    t: 'Suma de los ángulos de un triángulo', tema: 'mt53', exam: 'AMBOS',
    que: 'En todo triángulo, los tres ángulos interiores suman $180^{\\circ}$.',
    cuando: 'Conoces dos ángulos de un triángulo, o los tres están escritos con $x$.',
    como: [
      'Escribe: ángulo 1 + ángulo 2 + ángulo 3 $= 180$.',
      'Si hay $x$, resuelve la ecuación.',
      'Responde lo que piden: un ángulo, no $x$.'
    ],
    porque: 'Traza por un vértice la paralela al lado de enfrente. Los tres ángulos quedan juntos sobre esa recta, que mide $180^{\\circ}$.',
    ejemplo: 'Dos ángulos miden $50^{\\circ}$ y $65^{\\circ}$: $50 + 65 = 115$ y $180 - 115 = 65$. El tercero mide $65^{\\circ}$.',
    error: 'Suponer un ángulo recto porque «se ve» recto. Solo el cuadradito en la esquina indica $90^{\\circ}$.',
    rel: ['angulo-exterior', 'triangulo-isosceles', 'paralelas-transversal']
  },
  'angulo-exterior': {
    t: 'Ángulo exterior de un triángulo', tema: 'mt53', exam: 'AMBOS',
    que: 'Es el ángulo que se forma afuera del triángulo al prolongar uno de sus lados.',
    cuando: 'La figura prolonga un lado del triángulo y pregunta el ángulo de afuera.',
    como: [
      'Camino largo: halla el interior de ese vértice y réstalo de $180^{\\circ}$.',
      'Atajo: el exterior es igual a la suma de los dos interiores lejanos.'
    ],
    porque: 'El exterior y el interior de su vértice suman $180^{\\circ}$. Los tres interiores también suman $180^{\\circ}$. Por eso el exterior ocupa el lugar de los otros dos.',
    ejemplo: 'Interiores lejanos de $40^{\\circ}$ y $75^{\\circ}$: el exterior mide $40 + 75 = 115^{\\circ}$. Comprueba: el interior es $65^{\\circ}$, y $65 + 115 = 180$.',
    error: 'Responder con el ángulo interior del vértice en lugar del exterior.',
    rel: ['suma-angulos-triangulo', 'pares-de-angulos']
  },
  'criterios-congruencia': {
    t: 'Criterios de congruencia de triángulos', tema: 'mt54', exam: 'AMBOS',
    que: 'Dos triángulos son congruentes ($\\cong$) si son copias exactas. Un criterio dice qué tres datos bastan para asegurarlo.',
    cuando: 'Te dan lados o ángulos iguales de dos triángulos y preguntan si son congruentes.',
    como: [
      'LLL: los tres lados.',
      'LAL: dos lados y el ángulo entre ellos. ALA: dos ángulos y el lado entre ellos.',
      'LAA: dos ángulos y un lado que no está entre ellos.',
      'LLA y AAA no son criterios.'
    ],
    porque: 'Con esos datos el triángulo queda fijo: solo se puede armar de una manera. Con AAA puede cambiar de tamaño; con LLA a veces hay dos triángulos.',
    ejemplo: 'Si $\\overline{AB} \\cong \\overline{DE}$, $\\angle B \\cong \\angle E$ y $\\overline{BC} \\cong \\overline{EF}$, el ángulo $B$ está entre los dos lados: LAL.',
    error: 'Confundir ALA con LAA. Mira si el lado une los vértices de los dos ángulos.',
    rel: ['partes-correspondientes', 'demostracion-dos-columnas']
  },
  'partes-correspondientes': {
    t: 'Partes correspondientes de triángulos congruentes', tema: 'mt54', exam: 'AMBOS',
    que: 'En dos triángulos congruentes, cada lado y cada ángulo mide lo mismo que su pareja del otro.',
    cuando: 'Te dicen $\\triangle ABC \\cong \\triangle DEF$ y preguntan por un lado o un ángulo.',
    como: [
      'Empareja las letras por su lugar: la primera con la primera, y así.',
      'Las partes emparejadas miden lo mismo.',
      'Si hay $x$, iguala las expresiones y resuelve.'
    ],
    porque: 'Una congruencia es una copia exacta. El nombre dice qué vértice cae sobre cuál al superponer los triángulos.',
    ejemplo: 'Si $\\triangle ABC \\cong \\triangle PQR$: $A$ va con $P$, $B$ con $Q$ y $C$ con $R$. Entonces $\\overline{BC} \\cong \\overline{QR}$.',
    error: 'Fiarse de cómo se ven los triángulos. Pueden estar girados; el nombre manda.',
    rel: ['criterios-congruencia']
  },
  'demostracion-dos-columnas': {
    t: 'Demostración en dos columnas', tema: 'mt54', exam: 'EPN',
    que: 'Es una tabla: a la izquierda van las afirmaciones y a la derecha, la razón de cada una.',
    cuando: 'Te piden completar una afirmación o una razón que falta en una demostración.',
    como: [
      'Razones posibles: un dato, una definición, un postulado o un teorema ya probado.',
      'Si falta la razón: pregúntate qué regla hace verdadera esa afirmación.',
      'Si falta la afirmación: escribe justo lo que asegura la razón.'
    ],
    porque: 'Cada fila se apoya en algo ya aceptado. Así, la última fila queda probada sin dudas.',
    ejemplo: 'Afirmación: $\\overline{AD} \\cong \\overline{AD}$. Razón: propiedad reflexiva, porque todo segmento es congruente consigo mismo.',
    error: 'Escribir «Dado» para algo que no está en el enunciado.',
    rel: ['criterios-congruencia', 'partes-correspondientes']
  },
  'pitagoras': {
    t: 'Teorema de Pitágoras', tema: 'mt55', exam: 'AMBOS',
    que: 'En un triángulo rectángulo, la hipotenusa al cuadrado es igual a la suma de los catetos al cuadrado: $c^2 = a^2 + b^2$.',
    cuando: 'Hay un ángulo recto y conoces dos lados. También para saber si un triángulo es rectángulo.',
    como: [
      'Ubica la hipotenusa $c$: el lado frente al ángulo recto, el más largo.',
      'Si falta $c$, suma los cuadrados. Si falta un cateto, resta: $b^2 = c^2 - a^2$.',
      'Saca la raíz cuadrada. Una longitud siempre es positiva.'
    ],
    porque: 'Sobre cada lado se dibuja un cuadrado. Las áreas de los dos cuadrados pequeños juntas llenan el cuadrado grande.',
    ejemplo: 'Catetos $6$ y $8$: $c^2 = 36 + 64 = 100$, así que $c = 10$.',
    error: 'Sumar los lados en lugar de sus cuadrados: $6 + 8 = 14$, pero la hipotenusa mide $10$.',
    rel: ['semejanza', 'radicales']
  },
  'semejanza': {
    t: 'Triángulos semejantes', tema: 'mt55', exam: 'AMBOS',
    que: 'Dos triángulos son semejantes ($\\sim$) si tienen la misma forma. Sus lados correspondientes son proporcionales.',
    cuando: 'Dice «semejantes», hay una ampliación o reducción, o hay sombras a la misma hora.',
    como: [
      'Empareja los lados por el orden de las letras.',
      'Halla la razón: un lado del segundo dividido para su pareja del primero.',
      'Multiplica el lado que conoces por esa razón.'
    ],
    porque: 'Ampliar una figura multiplica todas sus medidas por el mismo número. Los ángulos no cambian.',
    ejemplo: 'Lados $4$ y $6$ en un triángulo; en el semejante, el lado de $4$ mide $10$. Razón: $10 \\div 4 = 2{,}5$. El otro lado: $2{,}5 \\cdot 6 = 15$.',
    error: 'Sumar la diferencia en vez de multiplicar: de $4$ a $10$ no es «sumar $6$» a cada lado.',
    rel: ['teorema-tales', 'area-semejantes', 'razones']
  },
  'teorema-tales': {
    t: 'Teorema de Tales', tema: 'mt55', exam: 'AMBOS',
    que: 'Si una recta paralela a un lado de un triángulo corta a los otros dos, los parte en pedazos proporcionales.',
    cuando: 'Hay un segmento paralelo a un lado del triángulo, con puntos sobre los otros dos lados.',
    como: [
      'Escribe pedazo de arriba entre pedazo de abajo, en cada lado.',
      'Iguala las dos fracciones.',
      'Despeja con producto cruzado.'
    ],
    porque: 'La paralela forma un triángulo pequeño semejante al grande. Por eso sus lados cambian en la misma proporción.',
    ejemplo: '$\\dfrac{2}{3} = \\dfrac{4}{EC}$: $2 \\cdot EC = 3 \\cdot 4 = 12$, así que $EC = 6$.',
    error: 'Poner un pedazo de arriba con uno de abajo en la misma posición de las fracciones.',
    rel: ['semejanza', 'regla-de-tres']
  },
  'area-semejantes': {
    t: 'Áreas de figuras semejantes', tema: 'mt55', exam: 'AMBOS',
    que: 'Si los lados de una figura se multiplican por $k$, su área se multiplica por $k^2$.',
    cuando: 'Dan la razón entre lados de dos figuras semejantes y preguntan por el área.',
    como: [
      'Halla la razón de los lados, $k$.',
      'Elévala al cuadrado.',
      'Multiplica el área conocida por $k^2$.'
    ],
    porque: 'El área usa dos medidas, largo y ancho. Cada una se multiplica por $k$.',
    ejemplo: 'Un cuadrado de lado $2$ tiene área $4$. Con lado $6$ ($k = 3$), el área es $4 \\cdot 9 = 36$.',
    error: 'Multiplicar el área solo por $k$.',
    rel: ['semejanza', 'area-perimetro']
  },
  'desigualdad-triangular': {
    t: 'Desigualdad triangular', tema: 'mt56', exam: 'AMBOS',
    que: 'En todo triángulo, cada lado es menor que la suma de los otros dos y mayor que su resta.',
    cuando: 'Preguntan si tres medidas forman un triángulo, o qué valores puede tener un lado.',
    como: [
      'Para saber si se forma: suma los dos lados menores; debe dar más que el mayor.',
      'Para el tercer lado $c$ con lados $a$ y $b$: $a - b < c < a + b$.',
      'Los extremos no sirven: con ellos la figura queda aplastada.'
    ],
    porque: 'Ir en línea recta es el camino más corto. Pasar por el tercer vértice siempre es más largo.',
    ejemplo: 'Lados $7$ y $3$: $4 < c < 10$. Los enteros posibles son del $5$ al $9$: $5$ valores.',
    error: 'Incluir los extremos: con $c = 10$, los lados $7$ y $3$ quedan en línea recta.',
    rel: ['lado-mayor-angulo-mayor', 'pitagoras']
  },
  'triangulos-especiales': {
    t: 'Triángulos de 45°-45°-90° y 30°-60°-90°', tema: 'mt56', exam: 'AMBOS',
    que: 'Son triángulos rectángulos cuyos lados siempre guardan la misma razón.',
    cuando: 'Aparecen ángulos de $45^{\\circ}$, $30^{\\circ}$ o $60^{\\circ}$, la diagonal de un cuadrado o la altura de un equilátero.',
    como: [
      '45°-45°-90°: catetos iguales; hipotenusa = cateto por $\\sqrt{2}$.',
      '30°-60°-90°: lados en razón $1 : \\sqrt{3} : 2$.',
      'El cateto menor está frente a $30^{\\circ}$; la hipotenusa es su doble.'
    ],
    porque: 'El de 45° es la mitad de un cuadrado. El de 30°-60° es la mitad de un equilátero. Pitágoras da las raíces.',
    ejemplo: 'Cuadrado de lado $5$: diagonal $5\\sqrt{2}$. Equilátero de lado $8$: altura $4\\sqrt{3}$.',
    error: 'Cambiar $\\sqrt{2}$ por $\\sqrt{3}$. El $\\sqrt{2}$ va con 45°; el $\\sqrt{3}$, con 30° y 60°.',
    rel: ['pitagoras', 'radicales']
  },
  'lado-mayor-angulo-mayor': {
    t: 'Lado mayor frente a ángulo mayor', tema: 'mt56', exam: 'AMBOS',
    que: 'En todo triángulo, el ángulo mayor está frente al lado mayor, y el menor frente al menor.',
    cuando: 'Dan los tres lados y preguntan qué ángulo es el mayor o el menor, o al revés.',
    como: [
      'Encuentra el lado mayor (o menor).',
      'El ángulo de enfrente es el del vértice que no toca ese lado.'
    ],
    porque: 'Si un ángulo se abre más, sus dos lados se separan y el lado de enfrente se alarga.',
    ejemplo: '$AB = 5$, $BC = 9$, $CA = 7$. El lado mayor es $\\overline{BC}$; el vértice que no lo toca es $A$. El ángulo mayor es $\\angle A$.',
    error: 'Elegir un ángulo que toca el lado mayor. El correcto está enfrente.',
    rel: ['desigualdad-triangular', 'suma-angulos-triangulo']
  },
  'angulos-poligono': {
    t: 'Ángulos de un polígono', tema: 'mt57', exam: 'AMBOS',
    que: 'Los ángulos interiores de un polígono de $n$ lados suman $(n - 2) \\cdot 180^{\\circ}$. Los exteriores siempre suman $360^{\\circ}$.',
    cuando: 'Preguntan la suma de ángulos, un ángulo de un polígono regular o cuántos lados tiene.',
    como: [
      'Suma de interiores: $(n - 2) \\cdot 180$.',
      'Polígono regular: cada interior es esa suma dividida para $n$.',
      'Cada exterior de un regular mide $360 \\div n$; interior y exterior suman $180^{\\circ}$.'
    ],
    porque: 'Desde un vértice, las diagonales parten el polígono en $n - 2$ triángulos, y cada uno suma $180^{\\circ}$.',
    ejemplo: 'Hexágono: $(6 - 2) \\cdot 180 = 720$. Si es regular, cada ángulo mide $720 \\div 6 = 120^{\\circ}$.',
    error: 'Usar $n \\cdot 180$ en lugar de $(n - 2) \\cdot 180$.',
    rel: ['suma-angulos-triangulo', 'diagonales-poligono']
  },
  'area-cuadrilateros': {
    t: 'Área del trapecio y del paralelogramo', tema: 'mt57', exam: 'AMBOS',
    que: 'Paralelogramo: base por altura. Trapecio: la suma de las bases por la altura, dividida entre 2.',
    cuando: 'La figura tiene dos lados paralelos (trapecio) o dos pares de lados paralelos (paralelogramo).',
    como: [
      'Ubica la altura: la distancia recta entre los lados paralelos, a $90^{\\circ}$.',
      'Paralelogramo: $A = b \\cdot h$.',
      'Trapecio: $A = (B + b) \\cdot h \\div 2$.'
    ],
    porque: 'Un paralelogramo se recorta y se pega en un rectángulo. Dos trapecios iguales forman un paralelogramo.',
    ejemplo: 'Trapecio con bases $10$ y $6$ y altura $4$: $(10 + 6) \\cdot 4 \\div 2 = 32$.',
    error: 'Usar el lado inclinado en lugar de la altura.',
    rel: ['area-perimetro', 'area-compuesta']
  },
  'diagonales-poligono': {
    t: 'Diagonales de un polígono', tema: 'mt57', exam: 'AMBOS',
    que: 'Una diagonal une dos vértices que no son vecinos. Un polígono de $n$ lados tiene $\\dfrac{n(n - 3)}{2}$ diagonales.',
    cuando: 'Preguntan cuántas diagonales tiene un polígono.',
    como: [
      'Desde cada vértice salen $n - 3$ diagonales.',
      'Multiplica por los $n$ vértices.',
      'Divide entre 2, porque cada diagonal se contó dos veces.'
    ],
    porque: 'Un vértice no se une consigo mismo ni con sus dos vecinos, porque con ellos forma lados.',
    ejemplo: 'Pentágono: $5 \\cdot 2 \\div 2 = 5$ diagonales.',
    error: 'Olvidar dividir entre 2.',
    rel: ['angulos-poligono', 'contar-pares']
  },
  'circulo': {
    t: 'Circunferencia y área del círculo', tema: 'mt58', exam: 'AMBOS',
    que: 'La circunferencia es el contorno del círculo. El área es lo que encierra. Las dos salen del radio $r$.',
    cuando: 'Ruedas, pistas, pizzas o figuras redondas. Dan el radio, el diámetro, la circunferencia o el área.',
    como: [
      'Halla el radio. Si dan el diámetro $d$, el radio es $d \\div 2$.',
      'Circunferencia: $C = 2\\pi r$, en cm.',
      'Área: $A = \\pi r^2$, en cm².',
      'Deja $\\pi$ como letra si las opciones lo traen.'
    ],
    porque: '$\\pi$ es cuántas veces cabe el diámetro en el contorno: $C = \\pi d = 2\\pi r$. Corta el círculo en tajadas finas y alterna sus puntas. Se arma casi un rectángulo de base $\\pi r$ y altura $r$. Por eso el área es $\\pi r^2$.',
    ejemplo: 'Radio $5$: circunferencia $2 \\cdot 5 = 10$, o sea $10\\pi$ cm. Área $5 \\cdot 5 = 25$, o sea $25\\pi$ cm².',
    error: 'Usar el diámetro en lugar del radio en $\\pi r^2$, o confundir $2\\pi r$ (longitud) con $\\pi r^2$ (área).',
    rel: ['arco-sector', 'area-compuesta']
  },
  'arco-sector': {
    t: 'Longitud de arco y área de un sector', tema: 'mt58', exam: 'AMBOS',
    que: 'Un arco es una parte de la circunferencia. Un sector es una parte del círculo, como una tajada de pizza.',
    cuando: 'Dan un ángulo central y el radio, y preguntan por un arco o por una tajada.',
    como: [
      'Halla la parte de la vuelta: ángulo central entre $360$.',
      'Arco: esa parte por la circunferencia, $2\\pi r$.',
      'Sector: esa parte por el área, $\\pi r^2$.'
    ],
    porque: 'Una vuelta completa mide $360^{\\circ}$. Si el ángulo ocupa un cuarto de la vuelta, el arco es un cuarto del contorno. El sector es un cuarto del área.',
    ejemplo: 'Radio $6$ y ángulo $90^{\\circ}$: la parte es $\\dfrac{90}{360} = \\dfrac{1}{4}$. Arco: $\\dfrac{1}{4} \\cdot 12 = 3$, o sea $3\\pi$. Sector: $\\dfrac{1}{4} \\cdot 36 = 9$, o sea $9\\pi$.',
    error: 'Dividir entre $180$ en lugar de $360$, o usar $\\pi r^2$ para un arco.',
    rel: ['circulo', 'angulo-inscrito']
  },
  'angulo-inscrito': {
    t: 'Ángulo inscrito y ángulo central', tema: 'mt58', exam: 'AMBOS',
    que: 'Un ángulo central tiene el vértice en el centro. Un ángulo inscrito tiene el vértice sobre la circunferencia.',
    cuando: 'Un ángulo con vértice en el borde y otro en el centro abarcan el mismo arco.',
    como: [
      'Revisa que los dos abarquen el mismo arco.',
      'Inscrito = central $\\div 2$.',
      'Central = inscrito $\\cdot 2$.'
    ],
    porque: 'Une el vértice del inscrito con el centro. Se forman triángulos isósceles, porque sus lados son radios. El ángulo exterior de cada uno es la suma de dos ángulos iguales. Así el central queda como el doble del inscrito.',
    ejemplo: 'Central de $100^{\\circ}$: el inscrito mide $100 \\div 2 = 50$, o sea $50^{\\circ}$.',
    error: 'Creer que los dos son iguales, o tomar ángulos que abarcan arcos distintos.',
    rel: ['arco-sector', 'angulo-exterior']
  },
  'volumen-prisma': {
    t: 'Volumen del prisma y del cilindro', tema: 'mt59', exam: 'PAA',
    que: 'El volumen mide cuántos cubitos de $1$ unidad caben adentro. En prismas y cilindros es el área de la base por la altura.',
    cuando: 'Cajas, tanques, piscinas, acuarios o latas. Preguntan cuánto cabe, en cm³ o m³.',
    como: [
      'Halla el área de la base: largo por ancho en una caja, $\\pi r^2$ en un cilindro.',
      'Multiplícala por la altura.',
      'Escribe la unidad al cubo: cm³ o m³.'
    ],
    porque: 'Sobre la base se pone una capa de cubitos de $1$ unidad de alto. Caben tantas capas iguales como unidades tiene la altura.',
    ejemplo: 'Caja de $5$ por $4$ por $3$: base $5 \\cdot 4 = 20$, volumen $20 \\cdot 3 = 60$ cm³.',
    error: 'Sumar las áreas de las caras. Eso da la superficie, no el volumen.',
    rel: ['volumen-cono-piramide', 'circulo']
  },
  'volumen-cono-piramide': {
    t: 'Volumen del cono y de la pirámide', tema: 'mt59', exam: 'PAA',
    que: 'Un cono o una pirámide ocupa la tercera parte del cilindro o prisma con igual base y altura.',
    cuando: 'El sólido termina en punta: helados, techos, embudos o pirámides.',
    como: [
      'Halla el área de la base.',
      'Multiplícala por la altura: es el cilindro o el prisma.',
      'Divide entre $3$.'
    ],
    porque: 'Llena un cono de agua y vacíalo en el cilindro de igual base y altura. Hacen falta exactamente tres conos.',
    ejemplo: 'Pirámide de base cuadrada de lado $3$ y altura $4$: base $3 \\cdot 3 = 9$, prisma $9 \\cdot 4 = 36$, pirámide $36 \\div 3 = 12$.',
    error: 'Olvidar dividir entre $3$.',
    rel: ['volumen-prisma', 'volumen-esfera']
  },
  'volumen-esfera': {
    t: 'Volumen de la esfera', tema: 'mt59', exam: 'PAA',
    que: 'El volumen de una esfera de radio $r$ es $\\dfrac{4}{3}\\pi r^3$.',
    cuando: 'Pelotas, burbujas, tanques esféricos. Dan el radio o el diámetro.',
    como: [
      'Halla el radio. Si dan el diámetro, divídelo entre $2$.',
      'Eleva el radio al cubo: $r \\cdot r \\cdot r$.',
      'Multiplica por $\\dfrac{4}{3}$ y deja $\\pi$ como letra.'
    ],
    porque: 'El cilindro que envuelve a la esfera mide $\\pi r^2 \\cdot 2r = 2\\pi r^3$. La esfera ocupa dos tercios de él: $\\dfrac{2}{3} \\cdot 2\\pi r^3 = \\dfrac{4}{3}\\pi r^3$.',
    ejemplo: 'Radio $3$: $3 \\cdot 3 \\cdot 3 = 27$, y $\\dfrac{4 \\cdot 27}{3} = 36$. Volumen $36\\pi$ cm³.',
    error: 'Usar $4\\pi r^2$, que es la superficie, o elevar el radio solo al cuadrado.',
    rel: ['volumen-cono-piramide', 'circulo']
  },
  'escala-volumen': {
    t: 'Escala y volumen', tema: 'mt59', exam: 'PAA',
    que: 'Si todas las medidas de un sólido se multiplican por $k$, su volumen se multiplica por $k^3$.',
    cuando: 'Maquetas, copias más grandes o más chicas, o «todas las medidas se duplican».',
    como: [
      'Halla el factor $k$ de las medidas.',
      'Elévalo al cubo: $k \\cdot k \\cdot k$.',
      'Multiplica el volumen conocido por ese resultado.'
    ],
    porque: 'El volumen usa tres medidas: largo, ancho y alto. Cada una se multiplica por $k$, así que el volumen se multiplica tres veces por $k$.',
    ejemplo: 'Un cubo de lado $1$ tiene volumen $1$. Con lado $2$ ($k = 2$), el volumen es $2 \\cdot 2 \\cdot 2 = 8$.',
    error: 'Multiplicar el volumen solo por $k$, o por $k^2$, que es el factor del área.',
    rel: ['area-semejantes', 'volumen-prisma']
  },
  'reflexiones': {
    t: 'Reflexiones en el plano', tema: 'mt510', exam: 'PAA',
    que: 'Reflejar un punto es verlo en un espejo: queda a la misma distancia del espejo, pero del otro lado.',
    cuando: 'Piden la imagen de un punto reflejado en el eje $x$, en el eje $y$ o en la recta $y = x$.',
    como: [
      'Eje $x$: cambia el signo de la $y$. $(x;\\ y) \\to (x;\\ -y)$.',
      'Eje $y$: cambia el signo de la $x$. $(x;\\ y) \\to (-x;\\ y)$.',
      'Recta $y = x$: intercambia. $(x;\\ y) \\to (y;\\ x)$.'
    ],
    porque: 'El eje $x$ es un espejo horizontal: el punto solo se mueve arriba o abajo. El eje $y$ es vertical: solo se mueve a los lados. En la recta $y = x$ las dos coordenadas cambian de papel.',
    ejemplo: '$P(3;\\ -2)$ reflejado en el eje $x$ queda en $(3;\\ 2)$. En el eje $y$ queda en $(-3;\\ -2)$.',
    error: 'Cambiar el signo de la coordenada equivocada. En el eje $x$ cambia la $y$, no la $x$.',
    rel: ['rotaciones', 'plano-cartesiano']
  },
  'rotaciones': {
    t: 'Rotaciones alrededor del origen', tema: 'mt510', exam: 'PAA',
    que: 'Rotar un punto es girarlo alrededor del origen. Su distancia al origen no cambia.',
    cuando: 'Piden la imagen de un punto girado $90^{\\circ}$ o $180^{\\circ}$, en sentido horario o antihorario.',
    como: [
      '$90^{\\circ}$ antihorario: $(x;\\ y) \\to (-y;\\ x)$.',
      '$90^{\\circ}$ horario: $(x;\\ y) \\to (y;\\ -x)$.',
      '$180^{\\circ}$: $(x;\\ y) \\to (-x;\\ -y)$.'
    ],
    porque: 'Prueba con $(1;\\ 0)$. Antihorario llega a $(0;\\ 1)$, horario a $(0;\\ -1)$ y media vuelta a $(-1;\\ 0)$. Las reglas reproducen esos movimientos.',
    ejemplo: '$P(2;\\ 5)$ girado $90^{\\circ}$ antihorario: intercambia a $(5;\\ 2)$ y cambia el signo de la primera: $(-5;\\ 2)$.',
    error: 'Girar en el sentido contrario. Antihorario es al revés que las agujas del reloj.',
    rel: ['reflexiones', 'traslaciones']
  },
  'traslaciones': {
    t: 'Traslaciones y transformaciones seguidas', tema: 'mt510', exam: 'PAA',
    que: 'Trasladar es mover un punto sin girarlo: a la derecha o izquierda, y arriba o abajo.',
    cuando: 'Dicen «se traslada» o «se mueve» unidades en una dirección. O piden dos transformaciones seguidas.',
    como: [
      'A la derecha suma a la $x$; a la izquierda resta.',
      'Arriba suma a la $y$; abajo resta.',
      'Si hay dos transformaciones, aplica una por una, en el orden dado.'
    ],
    porque: 'La $x$ mide la posición horizontal y la $y$ la vertical. Moverse en una dirección cambia solo esa coordenada.',
    ejemplo: '$P(1;\\ 4)$ trasladado $3$ a la derecha y $2$ abajo: $1 + 3 = 4$ y $4 - 2 = 2$. Queda en $(4;\\ 2)$.',
    error: 'Cambiar el orden de dos transformaciones. Reflejar y luego trasladar no da lo mismo que al revés.',
    rel: ['reflexiones', 'rotaciones']
  },
  'ejes-simetria': {
    t: 'Ejes de simetría', tema: 'mt510', exam: 'PAA',
    que: 'Un eje de simetría es una recta que dobla una figura en dos mitades que coinciden exactamente.',
    cuando: 'Preguntan cuántos ejes de simetría tiene una figura, o si una recta es eje.',
    como: [
      'Imagina doblar la figura por una recta.',
      'Si las dos mitades coinciden, es un eje.',
      'En un polígono regular de $n$ lados hay $n$ ejes.'
    ],
    porque: 'Al doblar por un eje, cada punto cae sobre su reflejo. Si algún punto no tiene pareja del otro lado, esa recta no es eje.',
    ejemplo: 'Un rectángulo que no es cuadrado tiene $2$ ejes: los que pasan por los puntos medios de lados opuestos.',
    error: 'Contar las diagonales del rectángulo como ejes. Al doblar por una diagonal, las esquinas no coinciden.',
    rel: ['reflexiones', 'angulos-poligono']
  },
  'cubo-pintado': {
    t: 'Cubo pintado y cortado', tema: 'mt510', exam: 'PAA',
    que: 'Un cubo de arista $n$ se pinta por fuera y se corta en cubitos de $1$. Cuántas caras pintadas tiene cada cubito depende de dónde está.',
    cuando: 'Preguntan cuántos cubitos tienen $3$, $2$, $1$ o $0$ caras pintadas.',
    como: [
      '$3$ caras: las $8$ esquinas.',
      '$2$ caras: $12$ aristas por $(n - 2)$.',
      '$1$ cara: $6$ caras por $(n - 2)^2$.',
      '$0$ caras: el interior, $(n - 2)^3$.'
    ],
    porque: 'En cada arista, cara o interior se quitan los cubitos del borde. Por eso aparece $n - 2$: se quita uno de cada extremo.',
    ejemplo: 'Cubo de arista $4$: $8$ esquinas, $12 \\cdot 2 = 24$ en aristas, $6 \\cdot 4 = 24$ en caras y $2 \\cdot 2 \\cdot 2 = 8$ adentro. Suman $64$.',
    error: 'Contar las esquinas dentro de las aristas. Una esquina tiene $3$ caras pintadas, no $2$.',
    rel: ['poliedros', 'volumen-prisma']
  },
  'poliedros': {
    t: 'Caras, aristas y vértices', tema: 'mt510', exam: 'PAA',
    que: 'Las caras son las superficies planas de un sólido. Las aristas son sus bordes y los vértices, sus puntas.',
    cuando: 'Preguntan cuántas caras, aristas o vértices tiene un prisma o una pirámide.',
    como: [
      'Prisma de base con $n$ lados: $n + 2$ caras, $3n$ aristas, $2n$ vértices.',
      'Pirámide de base con $n$ lados: $n + 1$ caras, $2n$ aristas, $n + 1$ vértices.',
      'Comprueba: caras + vértices − aristas $= 2$.'
    ],
    porque: 'Un prisma tiene dos bases y una cara lateral por cada lado. Una pirámide tiene una base y un triángulo por cada lado. La comprobación es la fórmula de Euler.',
    ejemplo: 'Prisma triangular: $3 + 2 = 5$ caras, $3 \\cdot 3 = 9$ aristas y $2 \\cdot 3 = 6$ vértices. Y $5 + 6 - 9 = 2$.',
    error: 'Contar un prisma como si tuviera una sola base, como una pirámide.',
    rel: ['cubo-pintado', 'volumen-cono-piramide']
  },
  'grados-radianes': {
    t: 'Grados, radianes y longitud de arco', tema: 'mt61', exam: 'EPN',
    que: 'Los ángulos se miden en grados o en radianes. Media vuelta mide $180^{\\circ}$ o $\\pi$ radianes.',
    cuando: 'El ángulo viene con $\\pi$, dicen «rad», o piden un arco con el ángulo en radianes.',
    como: [
      'De grados a radianes: multiplica por $\\dfrac{\\pi}{180}$ y simplifica.',
      'De radianes a grados: cambia $\\pi$ por $180$ y calcula.',
      'Arco: $s = r\\,\\theta$, con $\\theta$ en radianes y $r$ el radio.'
    ],
    porque: 'Un radián es el ángulo cuyo arco mide exactamente un radio. La circunferencia completa mide $2\\pi r$, o sea $2\\pi$ radios. Por eso una vuelta son $2\\pi$ radianes.',
    ejemplo: '$60^{\\circ}$: $\\dfrac{60}{180} = \\dfrac{1}{3}$, son $\\dfrac{\\pi}{3}$ rad. Con radio $6$, el arco mide $6 \\cdot \\dfrac{1}{3} = 2$, o sea $2\\pi$.',
    error: 'Multiplicar por $\\dfrac{180}{\\pi}$ cuando se va de grados a radianes, o usar $s = r\\,\\theta$ con el ángulo en grados.',
    rel: ['circulo-unitario', 'arco-sector']
  },
  'valores-notables': {
    t: 'Valores notables de seno, coseno y tangente', tema: 'mt61', exam: 'EPN',
    que: 'Los ángulos de $30^{\\circ}$, $45^{\\circ}$ y $60^{\\circ}$ tienen valores exactos. Se calculan sin calculadora.',
    cuando: 'Aparecen $30^{\\circ}$, $45^{\\circ}$, $60^{\\circ}$, $0^{\\circ}$ o $90^{\\circ}$, o sus equivalentes en radianes.',
    como: [
      'Seno: $\\dfrac{1}{2}$, $\\dfrac{\\sqrt{2}}{2}$, $\\dfrac{\\sqrt{3}}{2}$ para $30^{\\circ}$, $45^{\\circ}$, $60^{\\circ}$.',
      'Coseno: los mismos en orden inverso.',
      'Tangente: seno entre coseno.'
    ],
    porque: 'Medio triángulo equilátero de lado $2$ tiene lados $1$, $\\sqrt{3}$ y $2$: da $30^{\\circ}$ y $60^{\\circ}$. Medio cuadrado de lado $1$ tiene diagonal $\\sqrt{2}$: da $45^{\\circ}$.',
    ejemplo: '$\\tan 60^{\\circ} = \\dfrac{\\sqrt{3}}{2} \\div \\dfrac{1}{2} = \\sqrt{3}$.',
    error: 'Cruzar el seno con el coseno. El seno crece de $0^{\\circ}$ a $90^{\\circ}$; el coseno decrece.',
    rel: ['circulo-unitario', 'triangulos-especiales']
  },
  'circulo-unitario': {
    t: 'Círculo unitario, referencia y signo', tema: 'mt61', exam: 'EPN',
    que: 'En la circunferencia de radio $1$ con centro en el origen, el ángulo $\\theta$ marca un punto. Su $x$ es $\\cos\\theta$ y su $y$ es $\\operatorname{sen}\\theta$.',
    cuando: 'Piden seno, coseno o tangente de un ángulo mayor que $90^{\\circ}$.',
    como: [
      'Ubica el cuadrante: I, II, III o IV, de $90^{\\circ}$ en $90^{\\circ}$.',
      'Halla el ángulo de referencia, el agudo con el eje $x$: $180 - \\theta$, $\\theta - 180$ o $360 - \\theta$.',
      'Toma su valor notable y ponle el signo del cuadrante.'
    ],
    porque: 'El punto del ángulo y el de su referencia son reflejos: tienen las mismas coordenadas, salvo el signo. A la izquierda del eje $y$ la $x$ es negativa; abajo del eje $x$, la $y$.',
    ejemplo: '$\\cos 120^{\\circ}$: cuadrante II, referencia $180 - 120 = 60$. En el II el coseno es negativo: $-\\dfrac{1}{2}$.',
    error: 'Medir la referencia desde el eje $y$, u olvidar el signo del cuadrante.',
    rel: ['valores-notables', 'coterminales']
  },
  'coterminales': {
    t: 'Ángulos coterminales', tema: 'mt61', exam: 'EPN',
    que: 'Dos ángulos son coterminales si terminan en el mismo lugar. Difieren en vueltas completas de $360^{\\circ}$.',
    cuando: 'El ángulo es negativo o mayor que $360^{\\circ}$, o preguntan por el mismo lado terminal.',
    como: [
      'Suma o resta $360^{\\circ}$ las veces necesarias.',
      'Detente cuando quede entre $0^{\\circ}$ y $360^{\\circ}$.'
    ],
    porque: 'Una vuelta completa deja el lado terminal donde estaba. Por eso seno, coseno y tangente no cambian.',
    ejemplo: '$-300^{\\circ} + 360^{\\circ} = 60^{\\circ}$. Y $780^{\\circ} - 2 \\cdot 360^{\\circ} = 60^{\\circ}$.',
    error: 'Quitar el signo negativo. $-300^{\\circ}$ no es $300^{\\circ}$: gira en el otro sentido.',
    rel: ['circulo-unitario', 'grados-radianes']
  },
  'razones-trigonometricas': {
    t: 'Razones trigonométricas (SOH-CAH-TOA)', tema: 'mt62', exam: 'EPN',
    que: 'En un triángulo rectángulo, las razones comparan dos lados vistos desde un ángulo agudo. No dependen del tamaño del triángulo.',
    cuando: 'Hay un triángulo rectángulo con un ángulo agudo y piden un lado o una razón.',
    como: [
      'Desde el ángulo, nombra los lados: opuesto (enfrente), adyacente (lo toca) e hipotenusa (enfrente del recto).',
      'Seno = opuesto ÷ hipotenusa; coseno = adyacente ÷ hipotenusa; tangente = opuesto ÷ adyacente.',
      'Las recíprocas son esas fracciones al revés: cosecante, secante y cotangente.',
      'Si falta un lado, halla el tercero con Pitágoras.'
    ],
    porque: 'Todos los triángulos rectángulos con el mismo ángulo agudo son semejantes. Por eso sus lados guardan las mismas proporciones, y cada proporción recibe un nombre.',
    ejemplo: 'Catetos $3$ y $4$, hipotenusa $5$. Desde el ángulo opuesto al $3$: seno $\\dfrac{3}{5}$, coseno $\\dfrac{4}{5}$, tangente $\\dfrac{3}{4}$.',
    error: 'Cruzar opuesto y adyacente, o poner la fracción al revés.',
    rel: ['valores-notables', 'pitagoras', 'elevacion-depresion']
  },
  'elevacion-depresion': {
    t: 'Ángulos de elevación y de depresión', tema: 'mt62', exam: 'EPN',
    que: 'El ángulo de elevación se mide hacia arriba desde la horizontal. El de depresión, hacia abajo desde la horizontal.',
    cuando: 'Edificios, faros, escaleras, rampas, cometas o cables: algo vertical, algo horizontal y una línea inclinada.',
    como: [
      'Dibuja el triángulo rectángulo: lo vertical y lo horizontal son los catetos.',
      'Marca el ángulo. Si es de depresión, pásalo abajo: mide lo mismo.',
      'Elige la razón que une el dato con lo que piden y despeja.'
    ],
    porque: 'La horizontal de arriba y el suelo son paralelas. Por eso el ángulo de depresión y el de elevación son alternos internos: miden lo mismo.',
    ejemplo: 'A $10$ m de un edificio, se ve su punta con $45^{\\circ}$. Altura: $10 \\cdot \\tan 45^{\\circ} = 10 \\cdot 1 = 10$ m.',
    error: 'Medir el ángulo de depresión desde la vertical en vez de la horizontal.',
    rel: ['razones-trigonometricas', 'paralelas-transversal']
  },
  'identidades-fundamentales': {
    t: 'Identidades trigonométricas fundamentales', tema: 'mt63', exam: 'EPN',
    que: 'Una identidad es una igualdad que se cumple para todo ángulo. Sirve para simplificar y para hallar una razón a partir de otra.',
    cuando: 'Piden simplificar, comprobar una igualdad, o dan una razón y piden otra.',
    como: [
      'Pitagórica: $\\operatorname{sen}^2\\theta + \\cos^2\\theta = 1$.',
      'Cociente: $\\tan\\theta = \\dfrac{\\operatorname{sen}\\theta}{\\cos\\theta}$ y $\\cot\\theta = \\dfrac{\\cos\\theta}{\\operatorname{sen}\\theta}$.',
      'Recíprocas: $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$ y $\\csc\\theta = \\dfrac{1}{\\operatorname{sen}\\theta}$.',
      'Para simplificar, pasa todo a seno y coseno.'
    ],
    porque: 'En el círculo unitario, el punto del ángulo es $(\\cos\\theta;\\ \\operatorname{sen}\\theta)$ y está a distancia $1$ del origen. Por Pitágoras, $\\cos^2\\theta + \\operatorname{sen}^2\\theta = 1$.',
    ejemplo: '$\\tan\\theta\\cos\\theta = \\dfrac{\\operatorname{sen}\\theta}{\\cos\\theta} \\cdot \\cos\\theta = \\operatorname{sen}\\theta$.',
    error: 'Escribir $\\operatorname{sen}\\theta + \\cos\\theta = 1$ sin los cuadrados. Con $45^{\\circ}$ da $\\sqrt{2}$, no $1$.',
    rel: ['circulo-unitario', 'razones-trigonometricas', 'suma-angulo-doble']
  },
  'suma-angulo-doble': {
    t: 'Suma de ángulos y ángulo doble', tema: 'mt63', exam: 'EPN',
    que: 'Fórmulas para el seno y el coseno de una suma, una resta o el doble de un ángulo.',
    cuando: 'El ángulo no es notable pero se escribe como suma o resta de notables, como $75^{\\circ} = 45^{\\circ} + 30^{\\circ}$. O piden $2\\theta$.',
    como: [
      '$\\operatorname{sen}(A \\pm B) = \\operatorname{sen}A\\cos B \\pm \\cos A\\operatorname{sen}B$.',
      '$\\cos(A \\pm B) = \\cos A\\cos B \\mp \\operatorname{sen}A\\operatorname{sen}B$: el signo cambia.',
      '$\\operatorname{sen}2\\theta = 2\\operatorname{sen}\\theta\\cos\\theta$ y $\\cos 2\\theta = \\cos^2\\theta - \\operatorname{sen}^2\\theta$.'
    ],
    porque: 'Las fórmulas del ángulo doble salen de las de suma con $A = B = \\theta$. Las de suma se deducen girando puntos en el círculo unitario.',
    ejemplo: '$\\operatorname{sen}2\\theta$ con $\\operatorname{sen}\\theta = \\dfrac{3}{5}$ y $\\cos\\theta = \\dfrac{4}{5}$: $2 \\cdot \\dfrac{3}{5} \\cdot \\dfrac{4}{5} = \\dfrac{24}{25}$.',
    error: 'Creer que $\\operatorname{sen}2\\theta = 2\\operatorname{sen}\\theta$, o que $\\operatorname{sen}(A + B) = \\operatorname{sen}A + \\operatorname{sen}B$.',
    rel: ['identidades-fundamentales', 'valores-notables']
  },
  'ley-senos': {
    t: 'Ley de senos', tema: 'mt64', exam: 'EPN',
    que: 'En todo triángulo, cada lado dividido entre el seno de su ángulo de enfrente da el mismo número.',
    cuando: 'Conoces un lado con su ángulo de enfrente, y otro dato: un ángulo o un lado.',
    como: [
      'Escribe $\\dfrac{a}{\\operatorname{sen}A} = \\dfrac{b}{\\operatorname{sen}B} = \\dfrac{c}{\\operatorname{sen}C}$. La letra minúscula es el lado frente al ángulo de la misma letra.',
      'Usa solo dos fracciones: la de la pareja conocida y la de lo que buscas.',
      'Despeja multiplicando los dos lados por lo que está abajo.',
      'Si te dan dos ángulos, halla el tercero con la suma de $180^{\\circ}$.'
    ],
    porque: 'Traza la altura $h$ desde $C$. En un triángulo rectángulo, $h = b\\operatorname{sen}A$; en el otro, $h = a\\operatorname{sen}B$. Igualando, $b\\operatorname{sen}A = a\\operatorname{sen}B$. Divide entre $\\operatorname{sen}A\\operatorname{sen}B$ y sale la ley.',
    ejemplo: '$A = 30^{\\circ}$, $B = 90^{\\circ}$ y $b = 10$. Entonces $a = \\dfrac{10 \\cdot \\tfrac{1}{2}}{1} = 5$.',
    error: 'Poner cada lado con un ángulo que no está enfrente. Tampoco sirve con dos lados y el ángulo entre ellos: ahí va la ley de cosenos.',
    rel: ['ley-cosenos', 'caso-ambiguo', 'valores-notables']
  },
  'ley-cosenos': {
    t: 'Ley de cosenos', tema: 'mt64', exam: 'EPN',
    que: 'Une los tres lados de un triángulo con uno de sus ángulos. Es Pitágoras con una corrección para ángulos no rectos.',
    cuando: 'Conoces dos lados y el ángulo entre ellos (LAL), o los tres lados (LLL).',
    como: [
      '$c^2 = a^2 + b^2 - 2ab\\cos C$, donde $c$ es el lado frente al ángulo $C$.',
      'Para un lado: reemplaza y saca la raíz al final.',
      'Para un ángulo: despeja $\\cos C = \\dfrac{a^2 + b^2 - c^2}{2ab}$ y busca el ángulo con ese coseno.',
      'Si $C$ es obtuso, $\\cos C$ es negativo y el último término se suma.'
    ],
    porque: 'Si $C = 90^{\\circ}$, $\\cos C = 0$ y queda Pitágoras. Si $C$ es menor que $90^{\\circ}$, el lado $c$ es más corto que con ángulo recto, y el término resta. Si es mayor, suma.',
    ejemplo: '$a = 3$, $b = 5$ y $C = 120^{\\circ}$: $c^2 = 9 + 25 - 2 \\cdot 3 \\cdot 5 \\cdot \\left(-\\tfrac{1}{2}\\right) = 34 + 15 = 49$, así que $c = 7$.',
    error: 'Olvidar que $\\cos 120^{\\circ} = -\\tfrac{1}{2}$ y restar en lugar de sumar. O no sacar la raíz al final.',
    rel: ['ley-senos', 'pitagoras', 'valores-notables']
  },
  'caso-ambiguo': {
    t: 'Caso ambiguo (LLA)', tema: 'mt64', exam: 'EPN',
    que: 'Con dos lados y un ángulo que no está entre ellos, puede haber ningún triángulo, uno o dos.',
    cuando: 'Te dan $A$, el lado $a$ de enfrente y otro lado $b$, y piden $B$ o cuántos triángulos hay.',
    como: [
      'Si $A$ es obtuso: hay un triángulo solo si $a > b$.',
      'Si $A$ es agudo, calcula la altura $h = b\\operatorname{sen}A$.',
      'Si $a < h$, ninguno. Si $a = h$, uno (rectángulo). Si $h < a < b$, dos. Si $a \\ge b$, uno.',
      'Al hallar $B$ por seno, prueba $B$ y $180^{\\circ} - B$; sirve el que deje sitio para $C$.'
    ],
    porque: 'El lado $a$ sale de $C$ y debe tocar la base. Si es más corto que la altura, no llega. Si está entre $h$ y $b$, la toca en dos puntos, y cada punto cierra un triángulo.',
    ejemplo: '$A = 30^{\\circ}$, $b = 10$ y $a = 6$. La altura es $h = 10 \\cdot \\tfrac{1}{2} = 5$. Como $5 < 6 < 10$, hay dos triángulos.',
    error: 'Quedarse con un solo ángulo cuando el seno da dos. Un ángulo y su suplemento tienen el mismo seno.',
    rel: ['ley-senos', 'complemento-suplemento']
  },
  'area-dos-lados': {
    t: 'Área con dos lados y el ángulo entre ellos', tema: 'mt64', exam: 'EPN',
    que: 'El área de un triángulo es la mitad del producto de dos lados por el seno del ángulo que forman.',
    cuando: 'Conoces dos lados y el ángulo entre ellos, pero no la altura.',
    como: [
      '$\\text{Área} = \\dfrac{1}{2}\\,a\\,b\\operatorname{sen}C$, donde $C$ es el ángulo entre $a$ y $b$.',
      'Busca el seno del ángulo en los valores notables.',
      'Multiplica y simplifica. El área va en unidades cuadradas.'
    ],
    porque: 'El área es base por altura entre $2$. Con base $a$, la altura es el cateto opuesto a $C$ en un triángulo rectángulo de hipotenusa $b$. Por eso mide $b\\operatorname{sen}C$.',
    ejemplo: '$a = 6$, $b = 4$ y $C = 30^{\\circ}$: $\\dfrac{1}{2} \\cdot 6 \\cdot 4 \\cdot \\dfrac{1}{2} = 6$.',
    error: 'Olvidar el $\\tfrac{1}{2}$, o usar un ángulo que no está entre los dos lados.',
    rel: ['area-perimetro', 'valores-notables', 'ley-senos']
  },
  'pendiente': {
    t: 'Pendiente de una recta', tema: 'mt65', exam: 'AMBOS',
    que: 'La pendiente $m$ mide la inclinación de una recta: cuánto sube $y$ por cada unidad que avanza $x$.',
    cuando: 'Dan dos puntos de una recta, o una gráfica, y preguntan por su inclinación.',
    como: [
      'Toma dos puntos $(x_1;\\ y_1)$ y $(x_2;\\ y_2)$.',
      'Subida: $\\Delta y = y_2 - y_1$. Avance: $\\Delta x = x_2 - x_1$. Usa el mismo orden en las dos.',
      '$m = \\dfrac{\\Delta y}{\\Delta x}$. Positiva, la recta sube hacia la derecha; negativa, baja.'
    ],
    porque: 'Entre dos puntos cualesquiera de la recta, el triángulo de avance y subida siempre es semejante. Por eso la división da lo mismo, sin importar qué puntos elijas.',
    ejemplo: 'De $(1;\\ 2)$ a $(4;\\ 8)$: sube $8 - 2 = 6$ y avanza $4 - 1 = 3$. Entonces $m = \\dfrac{6}{3} = 2$.',
    error: 'Poner el avance arriba, o restar en un orden arriba y en otro abajo. Eso invierte la pendiente o le cambia el signo.',
    rel: ['ecuacion-recta', 'plano-cartesiano', 'paralelas-perpendiculares']
  },
  'ecuacion-recta': {
    t: 'Ecuación de la recta', tema: 'mt65', exam: 'AMBOS',
    que: 'Una igualdad que cumplen todos los puntos de la recta y ningún otro.',
    cuando: 'Dan un punto y la pendiente, o dos puntos, y piden la ecuación.',
    como: [
      'Punto-pendiente: $y - y_1 = m(x - x_1)$, con el punto $(x_1;\\ y_1)$.',
      'Pendiente-ordenada: $y = mx + b$. El número $b$ es donde la recta corta el eje $y$.',
      'General: $Ax + By + C = 0$. Su pendiente es $m = -\\dfrac{A}{B}$.',
      'Para pasar de una a otra, despeja $y$ haciendo lo mismo en los dos lados.'
    ],
    porque: 'Si $(x;\\ y)$ es otro punto de la recta, la pendiente entre él y $(x_1;\\ y_1)$ es $m$: $\\dfrac{y - y_1}{x - x_1} = m$. Multiplicando por $x - x_1$ sale la forma punto-pendiente.',
    ejemplo: 'Pendiente $2$ y punto $(1;\\ 3)$: $y - 3 = 2(x - 1)$, o sea $y - 3 = 2x - 2$. Sumando $3$: $y = 2x + 1$.',
    error: 'Olvidar que se restan las coordenadas: con el punto $(-2;\\ 5)$ se escribe $y - 5 = m(x + 2)$.',
    rel: ['pendiente', 'despejar', 'paralelas-perpendiculares']
  },
  'paralelas-perpendiculares': {
    t: 'Rectas paralelas y perpendiculares', tema: 'mt65', exam: 'AMBOS',
    que: 'Las pendientes dicen cómo están dos rectas: paralelas, perpendiculares o que se cortan en otro ángulo.',
    cuando: 'Piden una recta paralela o perpendicular a otra, o cómo son dos rectas dadas.',
    como: [
      'Paralelas: la misma pendiente, $m_1 = m_2$.',
      'Perpendiculares: el producto de las pendientes es $-1$. O sea, $m_2 = -\\dfrac{1}{m_1}$: se invierte y se cambia el signo.',
      'Si una ecuación es la otra multiplicada por un número, es la misma recta.'
    ],
    porque: 'Girar una recta $90^{\\circ}$ cambia el avance por la subida y le da la vuelta a una dirección. Por eso la pendiente se invierte y cambia de signo.',
    ejemplo: 'Perpendicular a $m = \\dfrac{2}{3}$: se invierte, $\\dfrac{3}{2}$, y se cambia el signo: $-\\dfrac{3}{2}$. Comprueba: $\\dfrac{2}{3} \\cdot \\left(-\\dfrac{3}{2}\\right) = -1$.',
    error: 'Para una perpendicular, cambiar solo el signo o solo invertir. Hay que hacer las dos cosas.',
    rel: ['pendiente', 'ecuacion-recta']
  },
  'distancia-puntos': {
    t: 'Distancia entre dos puntos', tema: 'mt65', exam: 'AMBOS',
    que: 'El largo del segmento que une dos puntos del plano.',
    cuando: 'Dan las coordenadas de dos puntos y piden la distancia, un lado o un perímetro.',
    como: [
      'Avance: $\\Delta x = x_2 - x_1$. Subida: $\\Delta y = y_2 - y_1$.',
      '$d = \\sqrt{(\\Delta x)^2 + (\\Delta y)^2}$.',
      'Simplifica la raíz si se puede.'
    ],
    porque: 'El avance y la subida son los catetos de un triángulo rectángulo, y el segmento es su hipotenusa. Es Pitágoras.',
    ejemplo: 'De $(1;\\ 1)$ a $(4;\\ 5)$: avance $3$ y subida $4$. $d = \\sqrt{9 + 16} = \\sqrt{25} = 5$.',
    error: 'Sumar el avance y la subida. Eso da el camino por la cuadrícula, que es más largo que la recta.',
    rel: ['pitagoras', 'plano-cartesiano', 'punto-medio-plano']
  },
  'punto-medio-plano': {
    t: 'Punto medio en el plano', tema: 'mt65', exam: 'AMBOS',
    que: 'El punto que está justo a la mitad entre dos puntos del plano.',
    cuando: 'Piden el punto medio de un segmento, o un extremo cuando se conoce el medio.',
    como: [
      '$M = \\left(\\dfrac{x_1 + x_2}{2};\\ \\dfrac{y_1 + y_2}{2}\\right)$: promedio de las $x$ y promedio de las $y$.',
      'Si falta un extremo, plantea el promedio con la incógnita y despeja.'
    ],
    porque: 'El promedio de dos números está a igual distancia de los dos. Al promediar cada coordenada, el punto queda a la mitad en las dos direcciones.',
    ejemplo: 'Entre $(2;\\ 7)$ y $(6;\\ -1)$: $\\left(\\dfrac{8}{2};\\ \\dfrac{6}{2}\\right) = (4;\\ 3)$.',
    error: 'Restar las coordenadas en lugar de sumarlas, o no dividir entre $2$.',
    rel: ['punto-medio', 'distancia-puntos']
  },
  'distancia-punto-recta': {
    t: 'Distancia de un punto a una recta', tema: 'mt65', exam: 'EPN',
    que: 'La distancia más corta de un punto a una recta. Se mide en perpendicular a la recta.',
    cuando: 'Dan un punto y una recta, y piden qué tan lejos está el punto.',
    como: [
      'Escribe la recta en la forma $Ax + By + C = 0$.',
      '$d = \\dfrac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}$, donde $(x_0;\\ y_0)$ es el punto.',
      'Si queda una raíz abajo, racionaliza.'
    ],
    porque: 'Arriba, $Ax_0 + By_0 + C$ vale $0$ si el punto está sobre la recta, y crece al alejarse. La raíz de abajo hace que el resultado no cambie al multiplicar la ecuación por un número.',
    ejemplo: 'Punto $(1;\\ 2)$ y recta $3x + 4y - 1 = 0$: arriba $|3 + 8 - 1| = 10$; abajo $\\sqrt{9 + 16} = 5$. Distancia $2$.',
    error: 'Olvidar el término $C$, o dividir entre $A^2 + B^2$ sin sacar la raíz.',
    rel: ['ecuacion-recta', 'valor-absoluto', 'racionalizar']
  },
  'ecuacion-circunferencia': {
    t: 'Ecuación de la circunferencia', tema: 'mt66', exam: 'EPN',
    que: 'Una circunferencia es el conjunto de puntos a la misma distancia $r$ de un centro $(h;\\ k)$.',
    cuando: 'Piden el centro, el radio o la ecuación de una circunferencia en el plano.',
    como: [
      'Forma ordinaria: $(x - h)^2 + (y - k)^2 = r^2$.',
      'El centro lleva los signos contrarios a los que se ven: $(x + 2)^2$ da $h = -2$.',
      'El número de la derecha es $r^2$: el radio es su raíz.',
      'Para escribir la ecuación, busca el centro y $r^2$.'
    ],
    porque: 'Un punto $(x;\\ y)$ está en la circunferencia si su distancia al centro es $r$. Esa distancia es $\\sqrt{(x - h)^2 + (y - k)^2}$. Al elevar al cuadrado sale la forma ordinaria.',
    ejemplo: 'Centro $(3;\\ -1)$ y radio $4$: $(x - 3)^2 + (y + 1)^2 = 16$.',
    error: 'Leer el centro con los signos que se ven. O tomar $r^2$ como radio: si la derecha dice $9$, el radio es $3$.',
    rel: ['distancia-puntos', 'forma-general-circunferencia', 'tangente-circunferencia']
  },
  'forma-general-circunferencia': {
    t: 'Forma general de la circunferencia', tema: 'mt66', exam: 'EPN',
    que: 'La ecuación $x^2 + y^2 + Dx + Ey + F = 0$, con los cuadrados desarrollados. Se pasa a la ordinaria completando cuadrados.',
    cuando: 'La ecuación tiene $x^2$ y $y^2$ sin paréntesis, y piden el centro o el radio.',
    como: [
      'Agrupa $x^2 + Dx$ y $y^2 + Ey$; pasa $F$ al otro lado.',
      'Suma en los DOS lados el cuadrado de la mitad de $D$, y el de la mitad de $E$.',
      'Escribe cada grupo como un cuadrado y lee el centro y $r^2$.',
      'Si la derecha da $0$, es un punto; si es negativa, no hay ningún punto.'
    ],
    porque: 'Como $(x - h)^2 = x^2 - 2hx + h^2$, a $x^2 + Dx$ le falta $\\left(\\dfrac{D}{2}\\right)^2$ para ser un cuadrado. Se suma en los dos lados para no romper la igualdad.',
    ejemplo: '$x^2 + y^2 - 6x + 4y - 3 = 0$: $(x^2 - 6x + 9) + (y^2 + 4y + 4) = 3 + 9 + 4$. Queda $(x - 3)^2 + (y + 2)^2 = 16$: centro $(3;\\ -2)$ y radio $4$.',
    error: 'Sumar los cuadrados solo a la izquierda. La derecha también los recibe.',
    rel: ['ecuacion-circunferencia', 'productos-notables']
  },
  'tangente-circunferencia': {
    t: 'Recta tangente a una circunferencia', tema: 'mt66', exam: 'EPN',
    que: 'Una recta que toca a la circunferencia en un solo punto. En ese punto es perpendicular al radio.',
    cuando: 'Piden la recta tangente en un punto, o qué rectas son tangentes.',
    como: [
      'Halla la pendiente del radio, del centro al punto de contacto.',
      'La tangente tiene la pendiente perpendicular: invertida y con el signo cambiado.',
      'Escribe la recta con el punto de contacto.',
      'Una recta está a un radio del centro si es tangente: más cerca corta en dos puntos.'
    ],
    porque: 'El punto de contacto es el punto de la recta más cercano al centro. La distancia más corta a una recta va en perpendicular. Por eso el radio forma ángulo recto con la tangente.',
    ejemplo: 'Centro $(0;\\ 0)$ y punto $(3;\\ 4)$: el radio tiene pendiente $\\dfrac{4}{3}$. La tangente tiene pendiente $-\\dfrac{3}{4}$.',
    error: 'Usar la pendiente del radio como pendiente de la tangente.',
    rel: ['paralelas-perpendiculares', 'ecuacion-circunferencia']
  },
  'funcion': {
    t: 'Función y notación f(x)', tema: 'mt41', exam: 'AMBOS',
    que: 'Una función es una regla que a cada entrada $x$ le asigna UNA sola salida, que se escribe $f(x)$.',
    cuando: 'Aparece $f(x)$, una tabla o una gráfica que relaciona dos cantidades.',
    como: [
      'Para evaluar $f(3)$, reemplaza cada $x$ por $3$, entre paréntesis, y calcula.',
      'En una gráfica, cada punto es $(x;\\ f(x))$: la salida es la altura.',
      'Una relación no es función si una misma $x$ tiene dos salidas distintas.'
    ],
    porque: 'Si una entrada tuviera dos salidas, $f(x)$ no tendría un valor definido. Por eso cada entrada tiene una sola salida.',
    ejemplo: 'Si $f(x) = x^2 - 3x$: $f(-2) = (-2)^2 - 3\\cdot(-2) = 4 + 6 = 10$.',
    error: 'Reemplazar un negativo sin paréntesis: $-2^2 = -4$, pero $(-2)^2 = 4$.',
    rel: ['composicion-funciones', 'dominio-recorrido', 'jerarquia']
  },
  'composicion-funciones': {
    t: 'Composición de funciones', tema: 'mt41', exam: 'AMBOS',
    que: 'Aplicar una función al resultado de otra. $f(g(x))$ se lee «$f$ de $g$ de $x$».',
    cuando: 'Aparece una función dentro de otra, como $f(g(2))$.',
    como: [
      'Trabaja de adentro hacia afuera.',
      'Primero calcula $g(2)$.',
      'Luego usa ese resultado como entrada de $f$.'
    ],
    porque: 'La salida de $g$ es la entrada de $f$, como dos máquinas en fila. Por eso el orden importa.',
    ejemplo: '$f(x) = x + 1$ y $g(x) = x^2$. $g(3) = 9$ y $f(9) = 10$. En cambio, $g(f(3)) = g(4) = 16$.',
    error: 'Aplicar primero la función de afuera, o multiplicar $f(x)$ por $g(x)$.',
    rel: ['funcion']
  },
  'dominio-recorrido': {
    t: 'Dominio y recorrido', tema: 'mt41', exam: 'AMBOS',
    que: 'El dominio son las entradas $x$ permitidas. El recorrido son las salidas $f(x)$ que se obtienen.',
    cuando: 'Piden para qué valores está definida una función, o qué valores puede tomar.',
    como: [
      'Dominio: quita los $x$ que dejan un denominador en $0$.',
      'Quita también los $x$ que dejan un número negativo dentro de una raíz cuadrada.',
      'Recorrido de $(x - h)^2 + k$: como el cuadrado es mayor o igual a $0$, las salidas son $k$ o más.',
      'Escribe el resultado como intervalo.'
    ],
    porque: 'No se puede dividir entre $0$. Y ningún número real al cuadrado da negativo, así que la raíz de un negativo no es real.',
    ejemplo: '$f(x) = \\sqrt{x - 2}$: pide $x - 2 \\ge 0$, o sea $x \\ge 2$. Dominio: $[2;\\ +\\infty)$.',
    error: 'Confundir dominio (entradas, eje horizontal) con recorrido (salidas, eje vertical).',
    rel: ['funcion', 'intervalos', 'inecuacion-lineal']
  },
  'transformaciones-funciones': {
    t: 'Trasladar y reflejar gráficas', tema: 'mt42', exam: 'AMBOS',
    que: 'Cambios en la fórmula que mueven o voltean la gráfica de una función sin cambiar su forma.',
    cuando: 'Piden la nueva ecuación tras mover una gráfica, o qué le pasa a la gráfica con un cambio.',
    como: [
      '$f(x) + k$ sube $k$; $f(x) - k$ baja $k$.',
      '$f(x - h)$ mueve $h$ a la DERECHA; $f(x + h)$, $h$ a la IZQUIERDA.',
      '$-f(x)$ refleja en el eje $x$; $f(-x)$ refleja en el eje $y$.',
      'Lo de afuera cambia las alturas; lo de dentro, las posiciones.'
    ],
    porque: 'En $g(x) = f(x - 3)$, la gráfica de $g$ hace en $x = 5$ lo que $f$ hacía en $x = 2$. Todo ocurre $3$ más tarde, o sea, más a la derecha.',
    ejemplo: '$y = x^2$ movida $2$ a la derecha y $1$ arriba: $y = (x - 2)^2 + 1$. El punto $(0;\\ 0)$ pasa a $(2;\\ 1)$.',
    error: 'Mover hacia el lado del signo: $(x - 3)^2$ va a la derecha, no a la izquierda.',
    rel: ['forma-vertice', 'funcion']
  },
  'forma-vertice': {
    t: 'Parábola en forma de vértice', tema: 'mt42', exam: 'AMBOS',
    que: 'La parábola $y = a(x - h)^2 + k$ tiene su vértice, el punto donde da la vuelta, en $(h;\\ k)$.',
    cuando: 'Piden el vértice de una parábola, o su ecuación a partir de una gráfica.',
    como: [
      'El vértice es $(h;\\ k)$: $h$ es el número que anula el paréntesis y $k$ el de afuera.',
      'Si $a > 0$ abre hacia arriba; si $a < 0$, hacia abajo.',
      'Para hallar $a$, usa otro punto: un paso a la derecha del vértice, la parábola sube o baja $a$.'
    ],
    porque: 'El cuadrado $(x - h)^2$ vale $0$ solo en $x = h$, y en otro lado es positivo. Por eso en $x = h$ la parábola llega a su punto más bajo o más alto.',
    ejemplo: '$y = 2(x + 1)^2 - 3$: vértice $(-1;\\ -3)$; abre hacia arriba porque $2 > 0$.',
    error: 'Leer el vértice de $(x + 2)^2 - 1$ como $(2;\\ -1)$. Es $(-2;\\ -1)$.',
    rel: ['transformaciones-funciones', 'dominio-recorrido']
  },
  'modelo-lineal': {
    t: 'Modelo lineal', tema: 'mt43', exam: 'AMBOS',
    que: 'Una fórmula $y = mx + b$ para algo que cambia lo mismo por cada unidad. $b$ es el valor inicial y $m$, el cambio por unidad.',
    cuando: 'Hay un cargo fijo más un precio por unidad, o algo que crece o baja a ritmo constante.',
    como: [
      'Identifica el valor inicial $b$: lo que hay cuando $x = 0$.',
      'Identifica el cambio por unidad $m$. Con dos datos, $m = \\dfrac{\\Delta y}{\\Delta x}$.',
      'Escribe $y = mx + b$ y reemplaza el valor que piden.'
    ],
    porque: 'Si cada unidad suma lo mismo, después de $x$ unidades se sumó $m$ unas $x$ veces. Eso es $mx$, más lo que había al inicio.',
    ejemplo: 'Taxi: $2$ dólares al subir y $0{,}5$ por kilómetro. Con $10$ km: $2 + 0{,}5 \\cdot 10 = 7$ dólares.',
    error: 'Multiplicar también el cargo fijo por la cantidad de unidades.',
    rel: ['pendiente', 'ecuacion-recta']
  },
  'maximo-minimo-cuadratica': {
    t: 'Máximo o mínimo de una cuadrática', tema: 'mt43', exam: 'AMBOS',
    que: 'Una función $y = ax^2 + bx + c$ tiene su valor más alto o más bajo en el vértice de su parábola.',
    cuando: 'Piden la altura máxima, la ganancia o el ingreso máximo, o el valor mínimo.',
    como: [
      'El vértice está en $x = -\\dfrac{b}{2a}$, o justo en medio de las dos raíces.',
      'Si $a < 0$, la parábola abre hacia abajo y es un máximo. Si $a > 0$, es un mínimo.',
      'Reemplaza esa $x$ en la función para obtener el valor máximo o mínimo.'
    ],
    porque: 'La parábola es simétrica: sube y baja igual a los dos lados del vértice. Por eso el vértice queda en medio de las raíces.',
    ejemplo: '$h = -5t^2 + 20t$: $t = -\\dfrac{20}{2 \\cdot (-5)} = 2$, y $h(2) = -20 + 40 = 20$.',
    error: 'Dar la $x$ del vértice cuando piden el valor máximo o mínimo.',
    rel: ['forma-vertice', 'formula-general']
  },
  'leer-graficos': {
    t: 'Leer gráficos de barras y de líneas', tema: 'mt71', exam: 'PAA',
    que: 'Un gráfico es una tabla dibujada: la altura de cada barra o punto es un valor.',
    cuando: 'La pregunta trae un gráfico y pide un valor, una diferencia, un total o una fracción.',
    como: [
      'Lee el título y los ejes: qué se mide y en qué unidad.',
      'Mira la escala: cuánto vale cada línea del eje vertical.',
      'Lee cada valor siguiendo el borde en horizontal hasta el eje.',
      'Responde justo lo que piden: diferencia, total o parte entre total.'
    ],
    porque: 'La mayoría de errores con gráficos no son de cuentas sino de lectura. Por eso se empieza por la escala.',
    ejemplo: 'Escala de $5$ en $5$; una barra llega a la cuarta línea: vale $20$, no $4$.',
    error: 'Contar líneas en lugar de leer la escala.',
    rel: ['grafico-circular', 'porcentaje-cambio', 'tabla-doble-entrada']
  },
  'grafico-circular': {
    t: 'Gráfico circular', tema: 'mt71', exam: 'PAA',
    que: 'Un círculo dividido en sectores. Cada sector es un porcentaje del total, y el círculo entero es el $100\\,\\%$.',
    cuando: 'Dan un gráfico de pastel y preguntan cuántas personas o qué ángulo corresponde a un sector.',
    como: [
      'Personas: el porcentaje del total, $\\dfrac{p}{100} \\cdot N$.',
      'Ángulo: el porcentaje de $360^{\\circ}$. Cada $5\\,\\%$ vale $18^{\\circ}$.',
      'Para comparar dos sectores, resta los porcentajes y luego pasa a personas.'
    ],
    porque: 'Todo el círculo representa a todos: $100\\,\\%$ y $360^{\\circ}$. Un sector del $25\\,\\%$ ocupa la cuarta parte de la vuelta: $90^{\\circ}$.',
    ejemplo: '$40$ estudiantes y un sector del $15\\,\\%$: el $10\\,\\%$ es $4$ y el $5\\,\\%$ es $2$. Son $6$ estudiantes.',
    error: 'Dar el porcentaje cuando piden personas, o al revés.',
    rel: ['porcentaje', 'leer-graficos']
  },
  'tabla-doble-entrada': {
    t: 'Tabla de doble entrada', tema: 'mt71', exam: 'PAA',
    que: 'Una tabla que cruza dos características: filas para una y columnas para otra.',
    cuando: 'Preguntan qué fracción de un grupo cumple algo, con una tabla de filas y columnas.',
    como: [
      'Lee qué grupo fija la pregunta: «del grupo X» o «de quienes eligieron Y».',
      'Suma solo ese grupo, fila o columna: ese es el denominador.',
      'El numerador es la celda donde se cruzan las dos condiciones.'
    ],
    porque: 'Una fracción compara la parte con el todo del que se habla. Si la pregunta habla de una fila, el todo es esa fila.',
    ejemplo: 'Fila «Mañana»: $5$, $8$ y $7$. Del grupo «Mañana», la fracción que eligió la segunda columna es $\\dfrac{8}{20} = \\dfrac{2}{5}$.',
    error: 'Dividir entre el total general cuando la pregunta habla de un solo grupo.',
    rel: ['leer-graficos', 'sumar-fracciones']
  },
  'porcentaje-cambio': {
    t: 'Porcentaje de cambio', tema: 'mt71', exam: 'PAA',
    que: 'Cuánto cambió un valor, comparado con lo que había al inicio, expresado en porcentaje.',
    cuando: 'Preguntan en qué porcentaje aumentó o disminuyó algo.',
    como: [
      'Cambio $=$ valor nuevo $-$ valor original.',
      'Divide el cambio para el valor ORIGINAL y multiplica por $100$.',
      'Si sale positivo, aumentó; si sale negativo, disminuyó.'
    ],
    porque: 'Un porcentaje siempre compara con una base. «Aumentó $25\\,\\%$» significa que el aumento es la cuarta parte de lo que había ANTES.',
    ejemplo: 'De $40$ a $50$: cambio $10$. $\\dfrac{10}{40} \\cdot 100\\,\\% = 25\\,\\%$.',
    error: 'Dividir para el valor nuevo, o responder la diferencia cuando piden el porcentaje.',
    rel: ['porcentaje', 'pct-sucesivos', 'leer-graficos']
  },
  'media': {
    t: 'Media (promedio)', tema: 'mt72', exam: 'PAA',
    que: 'Lo que valdría cada dato si el total se repartiera por igual entre todos.',
    cuando: 'Piden el promedio, o dan un promedio y preguntan por un dato o por la suma.',
    como: [
      'Suma todos los datos.',
      'Divide la suma para cuántos datos hay.',
      'Si conoces la media, la suma es media por cantidad.'
    ],
    porque: 'Si todos los datos valieran lo mismo que la media, la suma no cambiaría. Por eso suma = media por cantidad.',
    ejemplo: 'Datos $4;\\ 7;\\ 10$: la suma es $21$ y son $3$ datos. Media: $21 \\div 3 = 7$.',
    error: 'Dividir para un dato menos, o dar la suma sin dividir.',
    rel: ['mediana', 'moda-rango', 'media-ponderada']
  },
  'mediana': {
    t: 'Mediana', tema: 'mt72', exam: 'PAA',
    que: 'El dato del medio cuando la lista está ordenada de menor a mayor.',
    cuando: 'Piden el dato central, o comparan la media y la mediana.',
    como: [
      'Ordena la lista de menor a mayor.',
      'Si la cantidad es impar, el central está en la posición (cantidad $+ 1) \\div 2$.',
      'Si es par, promedia los dos datos centrales.'
    ],
    porque: 'La mediana deja la misma cantidad de datos a cada lado. Un dato enorme no la mueve, porque solo cuenta la posición.',
    ejemplo: 'Datos $9;\\ 2;\\ 5;\\ 7$. Ordenados: $2;\\ 5;\\ 7;\\ 9$. Mediana: $\\dfrac{5 + 7}{2} = 6$.',
    error: 'Tomar el dato del medio sin ordenar la lista.',
    rel: ['media', 'moda-rango']
  },
  'moda-rango': {
    t: 'Moda y rango', tema: 'mt72', exam: 'PAA',
    que: 'La moda es el valor que más se repite. El rango es el dato mayor menos el menor.',
    cuando: 'Piden el valor más frecuente, o cuánto se separan los datos.',
    como: [
      'Moda: cuenta cuántas veces aparece cada valor y elige el que más aparece.',
      'En una tabla, la moda es el valor con la mayor frecuencia.',
      'Rango: busca el mayor y el menor de toda la lista y réstalos.'
    ],
    porque: 'La moda mira solo las repeticiones. El rango mide la distancia entre los extremos.',
    ejemplo: 'Datos $3;\\ 8;\\ 3;\\ 5;\\ 3$. Moda: $3$, que aparece $3$ veces. Rango: $8 - 3 = 5$.',
    error: 'Responder la frecuencia en lugar del valor como moda.',
    rel: ['media', 'mediana']
  },
  'media-ponderada': {
    t: 'Media de grupos y de tablas', tema: 'mt72', exam: 'PAA',
    que: 'La media cuando unos valores pesan más que otros: grupos de distinto tamaño o valores que se repiten.',
    cuando: 'Dan dos grupos con su tamaño y su promedio, o una tabla de frecuencias.',
    como: [
      'Halla la suma de cada grupo: media por cantidad, o valor por frecuencia.',
      'Junta todas las sumas.',
      'Divide para el total de datos, no para el número de grupos.'
    ],
    porque: 'La media de todos es suma total entre cantidad total. Un grupo más grande aporta más a la suma.',
    ejemplo: '$2$ personas con media $10$ y $8$ con media $5$: $\\dfrac{20 + 40}{10} = 6$, no $7{,}5$.',
    error: 'Promediar los promedios de grupos de distinto tamaño.',
    rel: ['media', 'mediana']
  },
  'probabilidad': {
    t: 'Probabilidad: favorables entre posibles', tema: 'mt73', exam: 'PAA',
    que: 'Un número entre $0$ y $1$ que dice qué parte de los resultados posibles cumple lo pedido.',
    cuando: 'Se saca algo al azar: una bola, una carta, un dado, un estudiante de un grupo.',
    como: [
      'Cuenta todos los resultados posibles.',
      'Cuenta los favorables: los que cumplen lo pedido.',
      'Divide favorables entre posibles y simplifica.'
    ],
    porque: 'Si cada resultado tiene la misma oportunidad, el evento ocurre en esa fracción de las veces.',
    ejemplo: 'Bolsa con $3$ rojas y $5$ azules. $P(\\text{roja}) = \\dfrac{3}{3 + 5} = \\dfrac{3}{8}$.',
    error: 'Dividir para los casos que no sirven en lugar del total.',
    rel: ['probabilidad-complemento', 'dos-dados', 'frecuencia-esperada']
  },
  'probabilidad-complemento': {
    t: 'Probabilidad de lo contrario', tema: 'mt73', exam: 'PAA',
    que: 'Un evento y su contrario suman $1$. Por eso $P(\\text{no } A) = 1 - P(A)$.',
    cuando: 'Piden que algo NO pase, o es más fácil contar lo contrario.',
    como: [
      'Halla la probabilidad de que sí pase.',
      'Réstala de $1$.',
      'Para restar, escribe $1$ con el mismo denominador.'
    ],
    porque: 'Siempre pasa una de las dos cosas y nunca las dos. Juntas cubren todos los casos.',
    ejemplo: 'Si $P(\\text{lluvia}) = \\dfrac{2}{7}$, entonces $P(\\text{no lluvia}) = \\dfrac{7}{7} - \\dfrac{2}{7} = \\dfrac{5}{7}$.',
    error: 'Voltear la fracción. Eso puede dar más de $1$, que no es una probabilidad.',
    rel: ['probabilidad']
  },
  'dos-dados': {
    t: 'Dos dados: 36 resultados', tema: 'mt73', exam: 'PAA',
    que: 'Al lanzar dos dados hay $6\\cdot 6 = 36$ resultados igual de probables. Cada uno es un par ordenado.',
    cuando: 'Se lanzan dos dados y preguntan por la suma o por lo que sale en cada uno.',
    como: [
      'Piensa en un dado rojo y uno azul.',
      'Escribe cada resultado como (rojo; azul).',
      'Lista los pares que cumplen y divide para $36$.'
    ],
    porque: 'Cada cara del primer dado se combina con las $6$ del segundo: son $6$ grupos de $6$.',
    ejemplo: 'Suma $4$: $(1;\\ 3),\\ (2;\\ 2),\\ (3;\\ 1)$. $P = \\dfrac{3}{36} = \\dfrac{1}{12}$.',
    error: 'Contar $(1;\\ 3)$ y $(3;\\ 1)$ como un solo resultado.',
    rel: ['probabilidad']
  },
  'probabilidad-areas': {
    t: 'Probabilidad con áreas', tema: 'mt73', exam: 'PAA',
    que: 'Si algo cae al azar en una figura, la probabilidad es área favorable entre área total.',
    cuando: 'Un dardo, una gota o un punto cae al azar dentro de una figura con una parte marcada.',
    como: [
      'Halla el área total de la figura.',
      'Halla el área de la parte marcada.',
      'Divide la parte entre el total.'
    ],
    porque: 'Cada pedazo de igual tamaño tiene la misma oportunidad. Por eso cuenta la fracción del área.',
    ejemplo: 'Círculos de radios $1$ y $3$: $P(\\text{pequeño}) = \\dfrac{\\pi\\cdot 1^2}{\\pi\\cdot 3^2} = \\dfrac{1}{9}$, no $\\dfrac{1}{3}$.',
    error: 'Comparar los radios en lugar de las áreas.',
    rel: ['probabilidad', 'circulo']
  },
  'frecuencia-esperada': {
    t: 'Frecuencia esperada', tema: 'mt73', exam: 'PAA',
    que: 'Cuántas veces se espera que ocurra algo si se repite muchas veces: repeticiones por probabilidad.',
    cuando: 'Dan una probabilidad y un número de intentos, y preguntan cuántas veces se espera el resultado.',
    como: [
      'Multiplica el número de repeticiones por la probabilidad.',
      'De cabeza: divide para el denominador y multiplica por el numerador.'
    ],
    porque: 'La probabilidad dice qué parte de las veces ocurre. Esa parte del total se halla multiplicando.',
    ejemplo: '$60$ lanzamientos con $P = \\dfrac{2}{3}$: $60 \\div 3 = 20$, y $20\\cdot 2 = 40$ canastas.',
    error: 'Restar del total y dar las veces que NO ocurre.',
    rel: ['probabilidad']
  },
  'problema-combinado': {
    t: 'Resolver un problema combinado', tema: 'mt80', exam: 'AMBOS',
    que: 'Un problema largo que junta dos o tres temas que ya conoces. Lo difícil es plantearlo.',
    cuando: 'El enunciado da varios datos y la pregunta no sale con una sola fórmula.',
    como: [
      'Lee qué piden y nombra con una letra lo que no sabes.',
      'Haz un dibujo o una tabla con los datos.',
      'Traduce cada dato a una ecuación y resuélvelas.',
      'Responde lo que piden y comprueba en el enunciado.'
    ],
    porque: 'Cada dato es un eslabón de una cadena. Si nombras bien las incógnitas, cada eslabón es un tema que ya sabes.',
    ejemplo: 'Rectángulo de perímetro $14$ y área $12$: $x + y = 7$ y $xy = 12$. Los lados son $4$ y $3$.',
    error: 'Responder un valor intermedio, como un lado, cuando piden otro, como la diagonal.',
    rel: ['plantear-ecuacion', 'sistemas-2x2', 'pitagoras']
  },
  'funcion-exponencial': {
    t: 'Función exponencial', tema: 'mt44', exam: 'PAA',
    que: 'Una función con la $x$ en el exponente: $f(x) = a\\cdot b^x$. El $a$ es el valor inicial y el $b$, el número por el que se multiplica en cada paso.',
    cuando: 'Algo crece o baja multiplicándose: bacterias, noticias que se comparten, dinero con un porcentaje fijo cada año.',
    como: [
      'Reemplaza $x$ en el exponente.',
      'Calcula primero la potencia.',
      'Multiplica por el valor inicial, $a$.'
    ],
    porque: 'Multiplicar varias veces por $b$ se escribe corto como una potencia. Con $x = 0$, la potencia vale $1$ y queda solo $a$.',
    ejemplo: '$f(x) = 5\\cdot 2^x$: $f(3) = 5\\cdot 2^3 = 5\\cdot 8 = 40$.',
    error: 'Multiplicar $5\\cdot 2$ antes de elevar. El exponente toca solo a la base.',
    rel: ['crecimiento-por-pasos', 'lineal-o-exponencial']
  },
  'crecimiento-por-pasos': {
    t: 'Se duplica cada cierto tiempo', tema: 'mt44', exam: 'PAA',
    que: 'La cantidad final es la inicial por la base elevada al número de PASOS: $a\\cdot b^n$.',
    cuando: 'El enunciado dice «se duplica cada $3$ horas», «se triplica cada semana» o algo parecido.',
    como: [
      'Pasos: divide el tiempo total para lo que dura un paso.',
      'Eleva: $2$ si se duplica, $3$ si se triplica.',
      'Multiplica por la cantidad inicial.'
    ],
    porque: 'El exponente cuenta cuántas veces se multiplicó. Eso ocurre una vez por paso, no una vez por hora.',
    ejemplo: '$10$ bacterias que se duplican cada $4$ horas, en $12$ horas: $12 \\div 4 = 3$ pasos. $10\\cdot 2^3 = 80$.',
    error: 'Usar las horas como exponente, o sumar lo mismo en cada paso.',
    rel: ['funcion-exponencial']
  },
  'lineal-o-exponencial': {
    t: '¿Lineal o exponencial?', tema: 'mt44', exam: 'PAA',
    que: 'Lineal: cada paso SUMA lo mismo. Exponencial: cada paso MULTIPLICA por lo mismo.',
    cuando: 'Dan una tabla y piden la función, o preguntan cómo crece una cantidad.',
    como: [
      'Revisa que la $x$ avance de uno en uno.',
      'Resta valores seguidos. Si todas las restas son iguales, es lineal.',
      'Si no, divide valores seguidos. Si todas las divisiones son iguales, es exponencial.'
    ],
    porque: 'La resta muestra lo que se suma en cada paso. La división muestra por cuánto se multiplica.',
    ejemplo: '$3, 6, 12, 24$: las restas son $3, 6, 12$. Las divisiones dan siempre $2$. Es $f(x) = 3\\cdot 2^x$.',
    error: 'Mirar solo los dos primeros valores. Dos valores siempre calzan con una recta.',
    rel: ['funcion-exponencial', 'razon-de-cambio', 'modelo-lineal']
  },
  'razon-de-cambio': {
    t: 'Razón de cambio promedio', tema: 'mt44', exam: 'PAA',
    que: 'Cuánto cambia una cantidad por cada unidad de la otra: $\\dfrac{\\text{cambio de } y}{\\text{cambio de } x}$.',
    cuando: 'Piden «por minuto», «por mes» o «en promedio» entre dos momentos.',
    como: [
      'Resta los valores: final menos inicial.',
      'Resta los tiempos en el mismo orden.',
      'Divide el cambio del valor para el cambio de tiempo.'
    ],
    porque: 'Es repartir el cambio en partes iguales, una para cada unidad de tiempo. Es la pendiente de la recta que une los dos puntos.',
    ejemplo: 'De $20$ L en el minuto $2$ a $50$ L en el minuto $8$: $\\dfrac{50 - 20}{8 - 2} = \\dfrac{30}{6} = 5$ L por minuto.',
    error: 'Dividir el valor final para el tiempo final, sin restar los del comienzo.',
    rel: ['pendiente', 'lineal-o-exponencial']
  },
  'operaciones-funciones': {
    t: 'Operaciones con funciones', tema: 'mt44', exam: 'PAA',
    que: 'Sumar, restar, multiplicar o dividir lo que dan dos funciones con la MISMA $x$. Por ejemplo, $(f + g)(x) = f(x) + g(x)$.',
    cuando: 'Aparece $(f + g)(3)$, $(f - g)(3)$ o $(f\\cdot g)(3)$.',
    como: [
      'Evalúa $f$ en el número.',
      'Evalúa $g$ en el mismo número.',
      'Opera los dos resultados con el signo que está entre $f$ y $g$.'
    ],
    porque: 'Cada función da un número. Con dos números ya se puede sumar, restar o multiplicar.',
    ejemplo: '$f(x) = 2x$ y $g(x) = x + 1$: $(f\\cdot g)(3) = 6\\cdot 4 = 24$.',
    error: 'Confundir $(f\\cdot g)(3)$ con $f(g(3))$, que mete un resultado dentro de la otra función.',
    rel: ['composicion-funciones', 'funcion']
  },
  'area-superficie': {
    t: 'Área de superficie', tema: 'mt59', exam: 'PAA',
    que: 'La suma de las áreas de todas las caras de un sólido. Se mide en unidades cuadradas, como cm².',
    cuando: 'Hay que forrar, pintar o cubrir un sólido por fuera.',
    como: [
      'Caja: $2(ab + ah + bh)$. Son tres pares de caras iguales.',
      'Cubo: $6$ veces el área de una cara.',
      'Cilindro cerrado: $2\\pi r^2 + 2\\pi r h$. Dos bases y el costado.'
    ],
    porque: 'Si abres el sólido y lo extiendes, quedan figuras planas. El costado del cilindro es un rectángulo de largo $2\\pi r$.',
    ejemplo: 'Caja de $4$, $3$ y $2$ cm: $2\\cdot (12 + 8 + 6) = 52$ cm².',
    error: 'Multiplicar las tres medidas. Eso es el volumen: lo que cabe adentro.',
    rel: ['volumen-prisma', 'area-perimetro']
  },
  'desviacion-estandar': {
    t: 'Desviación estándar', tema: 'mt74', exam: 'PAA',
    que: 'Una distancia típica de los datos a su media. Mientras más separados están los datos, más grande es.',
    cuando: 'Comparan qué grupo varía más, o piden la desviación estándar de pocos datos.',
    como: [
      'Halla la media y réstala a cada dato.',
      'Eleva al cuadrado cada resta.',
      'Promedia los cuadrados: esa es la varianza.',
      'Saca la raíz cuadrada.'
    ],
    porque: 'Las restas suman siempre $0$. Al cuadrado ya no se anulan, y la raíz regresa a las unidades de los datos.',
    ejemplo: '$1;\\ 1;\\ 5;\\ 5$: media $3$, restas $-2;\\ -2;\\ 2;\\ 2$, cuadrados $4;\\ 4;\\ 4;\\ 4$. Promedio $4$ y $\\sqrt{4} = 2$.',
    error: 'Creer que una media alta significa más dispersión. Con datos iguales, la dispersión es $0$.',
    rel: ['media', 'moda-rango']
  },
  'poblacion-muestra': {
    t: 'Población y muestra', tema: 'mt74', exam: 'PAA',
    que: 'Población: TODOS los que se quieren estudiar. Muestra: la parte que de verdad se pregunta o se mide.',
    cuando: 'Hablan de una encuesta, o piden estimar un total a partir de unos pocos.',
    como: [
      'Revisa que la muestra se eligió al azar entre todos.',
      'Halla qué parte de la muestra cumple.',
      'Aplica esa parte a la población.'
    ],
    porque: 'Si todos tienen la misma oportunidad de salir, la muestra se parece a la población.',
    ejemplo: 'De $50$ encuestados, $10$ van a pie. De $600$: $\\dfrac{10}{50}\\cdot 600 = 120$.',
    error: 'Creer que una muestra grande siempre sirve. Si se elige mal, no representa a todos.',
    rel: ['porcentaje', 'probabilidad']
  },
  'permutaciones': {
    t: 'Permutaciones (el orden importa)', tema: 'mt75', exam: 'PAA',
    que: 'Las formas de colocar elementos en orden. Con todos: $n!$. Con $r$ de $n$: $r$ casillas que empiezan en $n$ y bajan de uno en uno.',
    cuando: 'Hay puestos, cargos o lugares distintos: primero, segundo, presidenta, secretaria.',
    como: [
      'Pregunta: si intercambio dos, ¿el resultado es otro? Si es otro, el orden importa.',
      'Dibuja una casilla por cada puesto.',
      'Empieza con $n$ opciones y baja una en cada casilla. Multiplica.'
    ],
    porque: 'Lo que ya se colocó no se usa otra vez. Por eso cada casilla tiene una opción menos.',
    ejemplo: 'Oro, plata y bronce entre $6$: $6\\cdot 5\\cdot 4 = 120$. Ordenar $4$ libros: $4\\cdot 3\\cdot 2\\cdot 1 = 24$.',
    error: 'Usar la misma cantidad de opciones en todas las casillas. Eso solo vale si se puede repetir.',
    rel: ['combinaciones', 'principio-multiplicativo']
  },
  'combinaciones': {
    t: 'Combinaciones (el orden no importa)', tema: 'mt75', exam: 'PAA',
    que: 'Los grupos que se pueden formar sin fijarse en el orden. Ana y Beto es el mismo grupo que Beto y Ana.',
    cuando: 'Comités, equipos sin posiciones, sabores, ingredientes, preguntas para responder.',
    como: [
      'Cuenta con casillas, como si el orden importara.',
      'Halla de cuántas formas se ordenan los elegidos: $r!$.',
      'Divide lo primero para lo segundo.'
    ],
    porque: 'Con casillas, cada grupo sale repetido una vez por cada orden. Dividir deja uno solo.',
    ejemplo: '$3$ sabores entre $6$: $\\dfrac{6\\cdot 5\\cdot 4}{3\\cdot 2\\cdot 1} = \\dfrac{120}{6} = 20$.',
    error: 'Dividir para $3$ en lugar de $3\\cdot 2\\cdot 1 = 6$.',
    rel: ['permutaciones', 'contar-pares']
  },
  'probabilidad-condicional': {
    t: 'Probabilidad condicional', tema: 'mt76', exam: 'PAA',
    que: 'La probabilidad de algo cuando ya se sabe otra cosa. $P(A \\mid B)$ se lee «probabilidad de $A$ dado $B$».',
    cuando: 'El enunciado dice «se sabe que», «dado que», «si ya» o «entre los que».',
    como: [
      'Busca lo que ya se sabe y marca solo ese grupo.',
      'Su total es el nuevo denominador.',
      'Arriba van los que cumplen las dos cosas.'
    ],
    porque: 'Lo que ya se sabe deja fuera a los demás. Los casos posibles son menos.',
    ejemplo: 'De $12$ mujeres, $3$ usan lentes. Si se sabe que es mujer, $P(\\text{lentes}) = \\dfrac{3}{12} = \\dfrac{1}{4}$.',
    error: 'Dividir para el total de la tabla en lugar del total del grupo que ya se conoce.',
    rel: ['probabilidad', 'eventos-seguidos']
  },
  'eventos-seguidos': {
    t: 'Dos eventos: multiplicar', tema: 'mt76', exam: 'PAA',
    que: 'Para que pase una cosa Y después la otra, se multiplican las probabilidades.',
    cuando: 'Se sacan dos bolas, se lanza varias veces, o piden «las dos», «ninguna» o «al menos una».',
    como: [
      'Halla la probabilidad de lo primero.',
      'Halla la de lo segundo con lo que queda. Sin devolver, hay uno menos.',
      'Multiplica.',
      '«Al menos una»: calcula «ninguna» y réstala de $1$.'
    ],
    porque: 'En una parte de las veces pasa lo primero, y en una parte de ESAS pasa lo segundo. Parte de una parte es multiplicar.',
    ejemplo: '$3$ rojas y $2$ azules, sin devolver: $P(\\text{dos rojas}) = \\dfrac{3}{5}\\cdot \\dfrac{2}{4} = \\dfrac{6}{20} = \\dfrac{3}{10}$.',
    error: 'Sumar las probabilidades, o repetir la misma fracción cuando no se devuelve.',
    rel: ['probabilidad-condicional', 'probabilidad-complemento']
  }
};
