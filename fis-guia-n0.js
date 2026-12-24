/* Rumbo · Física, Nivel 0 (f01–f06): lecciones, fichas y explicaciones paso a paso. Formato: guia.js y GUIA-EXPLICACIONES.md.
 * Va después de guia.js. T es String.raw: en estos textos, el TeX se escribe con una sola barra. */
(function (W) {
  'use strict';
  const T = String.raw, G = W.RUMBO_GUIA;
  if (!G) { console.error('Rumbo: fis-guia-n0.js necesita guia.js antes en index.html.'); return; }
  const p = (t, q, r) => ({ t, por: [q, r] });

  G.add('fis', {
    // ---------- Fichas ----------
    fichas: {
      'despejar-fisica': {
        t: 'Despejar en tres capas', tema: 'f01', exam: 'EPN',
        formula: T`v = v_0 + a\,t \;\Rightarrow\; t = \dfrac{v - v_0}{a}`,
        que: 'Es dejar sola la letra que buscas, quitando lo que la rodea en un orden fijo.',
        cuando: 'La incógnita aparece una sola vez en la fórmula y conoces todo lo demás.',
        como: ['Capa 1: quita lo que suma o resta.', 'Capa 2: quita lo que multiplica o divide.', 'Capa 3: quita el cuadrado con una raíz.', 'Haz cada operación en los dos lados y a todo el lado.'],
        porque: 'La igualdad es una balanza. Si haces lo mismo en los dos platos, sigue en equilibrio.',
        ejemplo: T`$20 = 5 + 3t$. Resta $5$: $15 = 3t$. Divide para $3$: $t = 5$.`,
        error: T`Dividir solo un término. De $v = v_0 + at$ no sale $t = \dfrac{v}{a} - v_0$.`,
        truco: 'Es como quitarse los zapatos y las medias: se deshace en el orden contrario.',
        rel: ['despejar-formula', 'despejar-cuadrado']
      },
      'despejar-cuadrado': {
        t: 'Quitar un cuadrado con una raíz', tema: 'f01', exam: 'EPN',
        formula: T`v^2 = A \;\Rightarrow\; v = \sqrt{A}`,
        que: 'La raíz cuadrada deshace el cuadrado. Se usa cuando la incógnita está elevada al cuadrado.',
        cuando: T`El cuadrado ya está solo en su lado. $A$ no puede ser negativo.`,
        como: ['Deja solo el cuadrado: quita todo lo que lo multiplica, divide o suma.', 'Saca la raíz de todo el otro lado.', 'Si buscas una rapidez o un tiempo, usa la raíz positiva.'],
        porque: T`La raíz pregunta: «¿qué número por sí mismo da esto?». Para $16$ es $4$, porque $4\cdot 4 = 16$.`,
        ejemplo: T`$16 = \tfrac12\cdot 2\cdot v^2$. Queda $v^2 = 16$ y $v = \sqrt{16} = 4\un{m/s}$.`,
        error: T`Sacar la raíz de una parte sola. $\sqrt{\dfrac{2E}{m}}$ lleva también la $m$ dentro de la raíz.`,
        rel: ['despejar-fisica', 'despejar-formula']
      },
      'prop-directa': {
        t: 'Proporcionalidad directa', tema: 'f02', exam: 'EPN', formula: T`y = k\,x`,
        que: 'Dos cantidades crecen juntas por el mismo factor: si una se duplica, la otra también.',
        cuando: 'Lo demás no cambia y la gráfica es una recta que pasa por el origen.',
        como: ['Busca la letra en la fórmula: está arriba y sin exponente.', T`Divide: $\dfrac{y}{x}$ da siempre lo mismo.`, 'El factor de una es el factor de la otra.'],
        letras: [T`$k$: el número fijo que las une. Sus unidades son las de $y$ divididas para las de $x$.`],
        porque: T`$y$ es siempre el mismo número de veces $x$. Si $x$ se triplica, ese producto también.`,
        ejemplo: T`$W = m\,g$ con $g = 10\un{m/s^2}$: $2\un{kg}$ pesan $20\un{N}$ y $4\un{kg}$ pesan $40\un{N}$.`,
        error: T`Llamar proporcional a cualquier recta que sube. $y = 2x + 5$ no lo es: con $x = 0$ no da $0$.`,
        rel: ['prop-inversa', 'metodo-factor']
      },
      'prop-inversa': {
        t: 'Proporcionalidad inversa', tema: 'f02', exam: 'EPN', formula: T`y = \dfrac{k}{x}`,
        que: 'Una cantidad crece y la otra baja por el mismo factor: si una se duplica, la otra queda en la mitad.',
        cuando: T`Lo demás no cambia. El producto $x\cdot y$ da siempre lo mismo.`,
        como: ['Busca la letra en la fórmula: está abajo y sin exponente.', T`Multiplica: $x\cdot y$ es constante.`, 'Si una se multiplica por un factor, la otra se divide para ese factor.'],
        porque: 'Es repartir lo mismo entre más partes. A cada parte le toca menos.',
        ejemplo: T`Un viaje de $120\un{km}$: a $60\un{km/h}$ tarda $2\un{h}$; a $120\un{km/h}$ tarda $1\un{h}$.`,
        error: 'Creer que baja en línea recta. La gráfica es una curva que baja rápido y luego despacio.',
        rel: ['prop-directa', 'variacion-inversa', 'metodo-factor']
      },
      'prop-cuadratica': {
        t: 'Proporcional al cuadrado (y al cuadrado inverso)', tema: 'f02', exam: 'EPN',
        formula: [T`y = k\,x^2`, T`y = \dfrac{k}{x^2}`],
        que: 'El cambio entra dos veces. Si una cantidad se duplica, la otra se multiplica por cuatro o se divide para cuatro.',
        cuando: 'Lo demás no cambia y la letra está al cuadrado en la fórmula.',
        como: ['Busca la letra con el exponente 2.', 'Eleva el factor al cuadrado.', 'Si la letra está arriba, multiplica. Si está abajo, divide.'],
        porque: T`El cuadrado es la letra por sí misma. Con el doble queda $2\cdot 2 = 4$.`,
        ejemplo: 'Una pizza con el doble de diámetro tiene cuatro veces el área.',
        error: 'Duplicar en vez de cuadruplicar.',
        truco: 'Dibuja un cuadrado de lado 2: dentro caben cuatro cuadrados de lado 1.',
        rel: ['metodo-factor', 'prop-directa']
      },
      'metodo-factor': {
        t: 'Método del factor', tema: 'f02', exam: 'EPN',
        que: 'Sirve para saber cómo cambia un resultado sin conocer los números. Solo sigues por cuánto se multiplica cada letra.',
        cuando: 'La fórmula solo tiene productos, divisiones y potencias. No sirve si hay sumas.',
        como: ['Escribe cada cambio como «por un factor». Bajar a la mitad es por ½.', 'Pon cada factor en el lugar de su letra, con su exponente.', 'Calcula solo con los factores. Las letras que no cambian valen 1.'],
        porque: 'Las cantidades que no cambian son iguales antes y después. Al comparar, se cancelan.',
        ejemplo: T`$a = \dfrac{F}{m}$ con el doble de fuerza y el doble de masa: $\dfrac{2}{2} = 1$. La aceleración no cambia.`,
        error: T`Usarlo en fórmulas con sumas, como $v = v_0 + at$. Duplicar $t$ no duplica $v$.`,
        truco: '¿Hay duda? Prueba con el doble: ¿sale 2, ½, 4 o ¼? Esa pregunta clasifica casi cualquier fórmula del curso.',
        rel: ['prop-directa', 'prop-inversa', 'prop-cuadratica']
      },
      'prefijos-si': {
        t: 'Prefijos del SI', tema: 'f03', exam: 'EPN',
        que: 'Son letras delante de la unidad. Cada una significa «multiplica por esta potencia de 10».',
        cuando: 'La medida tiene kilo, mili, micro u otro prefijo y quieres calcular con ella.',
        tabla: { cab: ['Prefijo', 'Símbolo', 'Vale', 'Ejemplo'], filas: [['giga', 'G', '$10^{9}$', 'GW'], ['mega', 'M', '$10^{6}$', 'MJ'], ['kilo', 'k', '$10^{3}$', 'km'], ['centi', 'c', '$10^{-2}$', 'cm'], ['mili', 'm', '$10^{-3}$', 'mg'], ['micro', 'µ', '$10^{-6}$', 'µs'], ['nano', 'n', '$10^{-9}$', 'nm']] },
        como: ['Borra el prefijo y escribe su potencia de 10 en ese lugar.', 'Junta las potencias.', 'Deja el número de adelante entre 1 y 10.'],
        porque: 'El prefijo es una abreviatura. «5 km» es la forma corta de «5 por mil metros».',
        ejemplo: T`$250\un{mg} = 250\times 10^{-3}\un{g} = 2{,}5\times 10^{-1}\un{g}$.`,
        error: 'Confundir m (mili, muy pequeño) con M (mega, muy grande).',
        truco: 'De nano a giga van de mil en mil: n, µ, m, unidad, k, M, G. El centi es la excepción.',
        rel: ['notacion-cientifica', 'operar-potencias-diez', 'factor-conversion']
      },
      'operar-potencias-diez': {
        t: 'Multiplicar y dividir con potencias de 10', tema: 'f03', exam: 'EPN',
        formula: [T`10^m\cdot 10^n = 10^{m+n}`, T`\dfrac{10^m}{10^n} = 10^{m-n}`],
        que: 'Los números se operan por un lado y los exponentes por otro.',
        cuando: 'Multiplicas o divides cantidades en notación científica.',
        como: ['Multiplica o divide los números de adelante.', 'Al multiplicar, suma los exponentes. Al dividir, réstalos.', 'Si el número de adelante pasa de 10, corre la coma y sube el exponente.'],
        porque: T`$10^2\cdot 10^3$ son dos dieces por tres dieces. En total, cinco dieces: $10^5$.`,
        ejemplo: T`$\dfrac{6\times 10^{8}}{2\times 10^{3}} = 3\times 10^{5}$.`,
        error: T`Sumar exponentes cuando los números se suman. $10^2 + 10^3$ es $1100$, no $10^5$.`,
        rel: ['notacion-cientifica', 'prefijos-si']
      },
      'cifras-significativas': {
        t: 'Cifras significativas', tema: 'f03', exam: 'EPN',
        que: 'Son las cifras que de verdad se midieron. Dicen qué tan precisa es la medida.',
        cuando: 'Los números vienen de medir. Los números exactos, como el ½ de una fórmula, no cuentan.',
        como: ['Empieza en la primera cifra que no es cero.', 'Cuenta todas las que siguen, también los ceros del final que van después de la coma.', 'Al multiplicar o dividir, deja tantas cifras como el dato que tiene menos.'],
        porque: 'Un resultado no puede ser más preciso que las medidas con las que se calculó.',
        ejemplo: T`$0{,}0250\un{m}$ tiene $3$ cifras: el $2$, el $5$ y el $0$ final.`,
        error: 'Contar los ceros de la izquierda. Solo ubican la coma: desaparecen si cambias de unidad.',
        truco: 'Pásalo a notación científica y cuenta las cifras de adelante.',
        rel: ['notacion-cientifica']
      },
      'kmh-a-ms': {
        t: 'De km/h a m/s', tema: 'f04', exam: 'EPN',
        formula: [T`\text{m/s} = \dfrac{\text{km/h}}{3{,}6}`, T`\text{km/h} = \text{m/s}\times 3{,}6`],
        que: 'Es el cambio de unidad de rapidez que más se usa en Física.',
        cuando: 'El problema da una rapidez en km/h y los demás datos están en metros y segundos.',
        como: ['De km/h a m/s: divide para 3,6.', 'De m/s a km/h: multiplica por 3,6.', 'Comprueba: el número en m/s siempre es el menor.'],
        porque: T`Un kilómetro son $1000\un{m}$ y una hora son $3600\un{s}$. $\dfrac{3600}{1000} = 3{,}6$.`,
        ejemplo: T`$72\un{km/h}$: $\dfrac{72}{3{,}6} = 20$, o sea $20\un{m/s}$.`,
        error: 'Multiplicar cuando toca dividir.',
        truco: 'Aprende cuatro parejas: 36 y 10; 54 y 15; 72 y 20; 90 y 25.',
        rel: ['factor-conversion', 'velocidad-constante']
      },
      'factor-conversion': {
        t: 'Factor de conversión', tema: 'f04', exam: 'EPN',
        formula: T`40\un{cm}\cdot \dfrac{1\un{m}}{100\un{cm}} = 0{,}40\un{m}`,
        que: 'Es una fracción que vale 1, porque arriba y abajo hay la misma cantidad en dos unidades.',
        cuando: 'Quieres cambiar de unidad sin cambiar la cantidad.',
        como: ['Escribe la igualdad entre las dos unidades.', 'Arma la fracción con la unidad que sobra en el lado contrario.', 'Simplifica las unidades y calcula.'],
        porque: T`Multiplicar por $1$ no cambia nada. $1\un{m}$ y $100\un{cm}$ son el mismo largo, así que su división vale $1$.`,
        ejemplo: T`$5\un{min}\cdot \dfrac{60\un{s}}{1\un{min}} = 300\un{s}$.`,
        error: 'Poner la fracción al revés. Las unidades no se simplifican: es la señal del error.',
        rel: ['kmh-a-ms', 'conversion-area-volumen', 'prefijos-si']
      },
      'conversion-area-volumen': {
        t: 'Convertir áreas y volúmenes', tema: 'f04', exam: 'EPN',
        formula: [T`1\un{m^2} = 10^{4}\un{cm^2}`, T`1\un{m^3} = 10^{6}\un{cm^3} = 1000\un{L}`],
        que: 'Si la unidad está al cuadrado o al cubo, el factor de conversión también.',
        cuando: T`La unidad tiene exponente: $\mathrm{cm^2}$, $\mathrm{m^3}$.`,
        como: ['Escribe el factor de la unidad simple.', 'Elévalo al mismo exponente que la unidad.', 'Multiplica.'],
        porque: T`Un cuadrado de $1\un{m}$ de lado tiene $100$ filas de $100$ cuadritos. Son $10\,000\un{cm^2}$.`,
        ejemplo: T`$150\un{cm^2} = 150\times 10^{-4}\un{m^2} = 1{,}5\times 10^{-2}\un{m^2}$.`,
        error: 'Dividir para 100 en vez de 10 000.',
        rel: ['factor-conversion']
      },
      'unidades-derivadas': {
        t: 'Qué hay dentro de N, J, W y Pa', tema: 'f04', exam: 'EPN',
        que: 'Son nombres cortos de combinaciones de kilogramo, metro y segundo.',
        cuando: 'Quieres revisar si una fórmula puede ser correcta, o simplificar unidades.',
        tabla: { cab: ['Unidad', 'Mide', 'Sale de', 'Equivale a'], filas: [['newton (N)', 'fuerza', '$F = m\\,a$', '$\\mathrm{kg\\cdot m/s^2}$'], ['joule (J)', 'trabajo y energía', '$W = F\\,d$', '$\\mathrm{kg\\cdot m^2/s^2}$'], ['watt (W)', 'potencia', '$P = W/t$', '$\\mathrm{kg\\cdot m^2/s^3}$'], ['pascal (Pa)', 'presión', '$p = F/A$', '$\\mathrm{kg/(m\\cdot s^2)}$']] },
        como: ['Recuerda una fórmula donde aparezca la cantidad.', 'Reemplaza cada letra por su unidad.', 'Simplifica.'],
        porque: 'Las unidades se multiplican y se dividen igual que los números de la fórmula.',
        ejemplo: T`Un joule: $\mathrm{N\cdot m} = \mathrm{kg\cdot \tfrac{m}{s^2}\cdot m} = \mathrm{kg\cdot m^2/s^2}$.`,
        error: 'Escribir N donde va kg. El newton mide fuerza y el kilogramo mide masa.',
        truco: 'Si las unidades no dan, la fórmula está mal. Si dan, puede estar bien, pero falta revisar los números sin unidad.',
        rel: ['factor-conversion']
      },
      'componentes-con-angulo': {
        t: 'Componentes con seno y coseno', tema: 'f05', exam: 'EPN',
        formula: [T`\text{pegada al ángulo} = F\cos\theta`, T`\text{frente al ángulo} = F\sen\theta`],
        que: 'Una flecha inclinada se reparte en dos partes perpendiculares. Cada parte es un lado del triángulo.',
        cuando: 'La flecha es la hipotenusa, el lado más largo del triángulo rectángulo.',
        como: ['Dibuja el triángulo y marca el ángulo.', 'El lado que toca el ángulo usa coseno.', 'El lado de enfrente usa seno.', 'Comprueba: cada parte es menor que la flecha.'],
        letras: [T`$F$: tamaño de la flecha, en sus unidades.`, T`$\theta$: el ángulo que marcaste, en grados.`],
        porque: 'El seno y el coseno dicen qué fracción de la hipotenusa mide cada lado.',
        ejemplo: T`$50\un{N}$ a $37^{\circ}$ del suelo: horizontal $50\cdot 0{,}8 = 40\un{N}$; vertical $50\cdot 0{,}6 = 30\un{N}$.`,
        error: 'Creer que coseno siempre es horizontal. Si el ángulo se mide desde la vertical, se cambian.',
        truco: 'Coseno: el lado que está contigo, pegado al ángulo.',
        rel: ['razones-trigonometricas', 'triangulo-37-53', 'pitagoras']
      },
      'triangulo-37-53': {
        t: 'Triángulo 3-4-5: ángulos de 37° y 53°', tema: 'f05', exam: 'EPN',
        formula: [T`\sen 37^{\circ} \approx 0{,}6 \qquad \cos 37^{\circ} \approx 0{,}8`, T`\sen 53^{\circ} \approx 0{,}8 \qquad \cos 53^{\circ} \approx 0{,}6`],
        que: 'Es un triángulo rectángulo de lados 3, 4 y 5. Sirve para calcular sin calculadora.',
        cuando: 'Aparecen 37° o 53°, o los lados son múltiplos de 3, 4 y 5 (6-8-10, 9-12-15).',
        como: ['Dibuja el triángulo con lados 3, 4 y 5.', 'El ángulo pequeño (37°) está frente al 3. El de 53°, frente al 4.', 'Lee el seno y el coseno en el dibujo.'],
        porque: T`$3^2 + 4^2 = 25$ y $5^2 = 25$: cumple Pitágoras. Los ángulos exactos son $36{,}87^{\circ}$ y $53{,}13^{\circ}$.`,
        ejemplo: T`$\sen 37^{\circ} \approx \dfrac{3}{5} = 0{,}6$.`,
        error: 'Cambiar los valores entre sí. Al ángulo pequeño le toca el lado pequeño enfrente.',
        rel: ['valores-notables', 'componentes-con-angulo', 'pitagoras']
      },
      'pendiente-fisica': {
        t: 'Pendiente de una gráfica', tema: 'f06', exam: 'EPN',
        formula: T`\text{pendiente} = \dfrac{\Delta y}{\Delta x} = \dfrac{y_2 - y_1}{x_2 - x_1}`,
        que: 'Dice cuánto cambia el eje vertical por cada unidad del eje horizontal.',
        cuando: 'El tramo es recto. En una curva, se usa la recta que la toca en ese punto (la tangente).',
        como: ['Elige dos puntos de la recta que se lean bien.', 'Resta las alturas.', 'Resta los tiempos.', 'Divide: alturas para tiempos.'],
        tabla: { cab: ['Gráfica', 'La pendiente es'], filas: [['posición–tiempo', 'la velocidad'], ['velocidad–tiempo', 'la aceleración']] },
        porque: 'Restar quita lo que ya había al empezar. Queda solo lo que cambió.',
        ejemplo: T`De $2\un{m}$ a $10\un{m}$ en $4\un{s}$: $\dfrac{10 - 2}{4} = 2$, o sea $2\un{m/s}$.`,
        error: T`Dividir la altura para el tiempo, $\dfrac{10}{4}$, cuando la recta no sale del origen.`,
        truco: 'Mira las unidades: metros divididos para segundos es velocidad.',
        rel: ['pendiente', 'area-bajo-curva']
      },
      'area-bajo-curva': {
        t: 'Área bajo una gráfica', tema: 'f06', exam: 'EPN',
        formula: [T`A_{\triangle} = \tfrac12\,\text{base}\cdot\text{altura}`, T`A_{\square} = \text{base}\cdot\text{altura}`],
        que: 'Es el espacio entre la línea y el eje del tiempo. Dice cuánto se acumuló.',
        cuando: 'Tienes una gráfica velocidad–tiempo y buscas el desplazamiento, o fuerza–distancia y buscas el trabajo.',
        como: ['Corta la figura en triángulos y rectángulos.', 'Calcula el área de cada pieza.', 'Suma. Lo que está debajo del eje se resta.'],
        porque: T`Con velocidad constante, la distancia es $v\cdot t$. En la gráfica, eso es altura por base: el área.`,
        ejemplo: T`De $0$ a $6\un{m/s}$ en $4\un{s}$: $\tfrac12\cdot 4\cdot 6 = 12$, o sea $12\un{m}$.`,
        error: 'Olvidar el ½ del triángulo.',
        truco: 'Mira las unidades: (m/s) por s da metros.',
        rel: ['pendiente-fisica', 'area-perimetro']
      }
    },

    // ---------- Lecciones ----------
    lecciones: {
      f01: [
        {
          t: 'Despejar cuando se multiplica o se divide',
          para: 'Cada problema de Física termina igual: dejar sola una letra. Aquí empiezas con el caso más corto.',
          palabras: [['Incógnita', 'la letra que buscas.'], ['Despejar', 'dejar sola la incógnita en un lado del signo igual.'], ['Fórmula', 'una igualdad con letras. Cada letra representa una cantidad.']],
          concreto: {
            t: T`Un bus recorre $100\un{m}$ a $5\un{m/s}$. ¿Cuánto tarda? La fórmula es $v = \dfrac{d}{t}$.`,
            pasos: [
              p(T`Escribe la fórmula con los números: $5 = \dfrac{100}{t}$.`, '¿Qué representa cada letra?', T`$v$ es la rapidez, $d$ la distancia y $t$ el tiempo. Solo falta $t$.`),
              p(T`Multiplica los dos lados por $t$: $5\,t = 100$.`, T`¿Por qué se multiplica por $t$?`, T`$t$ está abajo, dividiendo. Multiplicar deshace la división y $t$ sube.`),
              p(T`Divide los dos lados para $5$: $t = \dfrac{100}{5} = 20$.`, T`¿Por qué se divide para $5$?`, T`El $5$ multiplica a $t$. Dividir deshace esa multiplicación y $t$ queda sola.`)
            ],
            cierre: T`El bus tarda $20\un{s}$.`
          },
          metodo: {
            t: 'Mira qué le hace cada letra a la incógnita y haz la operación contraria en los dos lados.',
            pasos: [
              p(T`Con letras: $v = \dfrac{d}{t}$ pasa a $v\,t = d$.`, '¿Qué cambió frente al caso del bus?', T`Nada. Es la misma cuenta, pero con letras en lugar de $5$ y $100$.`),
              p(T`Divide los dos lados para $v$: $t = \dfrac{d}{v}$.`, '¿De qué sirve dejarlo con letras?', 'Sirve para cualquier bus. Solo cambias los números al final.')
            ],
            conecta: T`Con $d = 100$ y $v = 5$ vuelve a salir $\dfrac{100}{5} = 20$.`
          },
          ejemplo2: {
            cambia: 'ahora la incógnita está multiplicando desde el inicio',
            t: T`Una fuerza neta de $12\un{N}$ empuja una caja de $4\un{kg}$. Halla $a$ en $F = m\,a$.`,
            pasos: [
              p(T`$12 = 4\,a$.`, T`¿Quién acompaña a $a$?`, T`El $4$, que la multiplica. Es lo único que hay que quitar.`),
              p(T`Divide los dos lados para $4$: $a = \dfrac{12}{4} = 3$.`, '¿Por qué ahora hay un solo paso?', T`$a$ ya estaba arriba. En el bus, primero hubo que subir la $t$.`)
            ],
            cierre: T`La aceleración es $3\un{m/s^2}$.`
          },
          error: T`Restar cuando la letra multiplica: $a = F - m$. En $F = m\,a$ no hay sumas; se deshace dividiendo.`,
          fichas: ['despejar-fisica', 'despejar-formula'],
          truco: 'Tapa la incógnita con el dedo. Lo que la toca es lo que tienes que quitar.',
          ahora: { q: T`Despeja $m$ de $W = m\,g$ y calcula $m$ con $W = 80\un{N}$ y $g = 10\un{m/s^2}$.`, sol: [T`Divide para $g$: $m = \dfrac{W}{g}$.`, T`$m = \dfrac{80}{10} = 8$, o sea $8\un{kg}$.`] }
        },
        {
          t: 'Primero las sumas, después los productos',
          para: 'Muchas fórmulas tienen una suma y un producto juntos. El orden decide si llegas bien o mal.',
          palabras: [['Término', 'cada parte que se suma o se resta.'], ['Rapidez inicial', T`la que tiene el objeto al empezar. Se escribe $v_0$ y se lee «v cero».`]],
          concreto: {
            t: T`Una moto va a $5\un{m/s}$ y acelera a $3\un{m/s^2}$. ¿Cuándo llega a $20\un{m/s}$? Se usa $v = v_0 + a\,t$.`,
            pasos: [
              p(T`Pon los números: $20 = 5 + 3t$.`, T`¿Qué significa $3t$?`, T`Lo que gana la moto: $3\un{m/s}$ por cada segundo, durante $t$ segundos.`),
              p(T`Resta $5$ en los dos lados: $15 = 3t$.`, T`¿Por qué se quita primero el $5$?`, T`El $5$ ya lo tenía. Al quitarlo, queda solo lo que ganó: $15\un{m/s}$.`),
              p(T`Divide para $3$: $t = \dfrac{15}{3} = 5$.`, T`¿Qué cuenta esa división?`, T`Cuántas veces cabe $3$ en $15$. Cada vez es un segundo.`)
            ],
            cierre: T`Tarda $5\un{s}$. Revisa: $5 + 3\cdot 5 = 20$.`
          },
          metodo: {
            t: 'Capa 1: quita lo que suma o resta. Capa 2: quita lo que multiplica o divide.',
            pasos: [
              p(T`Resta $v_0$: $v - v_0 = a\,t$.`, '¿Por qué se empieza por la suma?', T`En la fórmula, la suma se hace al final. Para deshacer, se va al revés: primero lo último.`),
              p(T`Divide todo el lado para $a$: $t = \dfrac{v - v_0}{a}$.`, '¿Por qué la raya cubre toda la resta?', T`La división se hace al lado completo. Si divides solo $v$, la balanza se desequilibra.`)
            ],
            conecta: T`Con los datos de la moto: $\dfrac{20 - 5}{3} = 5$.`
          },
          ejemplo2: {
            cambia: 'ahora se busca la aceleración y la moto frena',
            t: T`Un auto pasa de $18\un{m/s}$ a $6\un{m/s}$ en $4\un{s}$. Halla $a$ en $v = v_0 + a\,t$.`,
            pasos: [
              p(T`$6 = 18 + 4a$. Resta $18$: $-12 = 4a$.`, '¿Por qué sale un número negativo?', T`El auto perdió $12\un{m/s}$. El signo menos dice que la rapidez bajó.`),
              p(T`Divide para $4$: $a = \dfrac{-12}{4} = -3$.`, '¿Qué cambió en el método?', 'Nada. Primero la suma y después el producto; solo cambió la letra buscada.')
            ],
            cierre: T`La aceleración es $-3\un{m/s^2}$: pierde $3\un{m/s}$ cada segundo.`
          },
          error: T`Escribir $t = \dfrac{v}{a} - v_0$. Con la moto daría $\dfrac{20}{3} - 5 \approx 1{,}7$, y a ese tiempo aún no va a $20\un{m/s}$.`,
          fichas: ['despejar-fisica'],
          truco: 'Te pones las medias y luego los zapatos. Para quitártelos vas al revés: despejar es igual.',
          ahora: { q: T`Despeja $t$ de $v = v_0 + a\,t$ con $v = 30$, $v_0 = 10$ y $a = 4$.`, sol: [T`Resta: $30 - 10 = 20$.`, T`Divide: $t = \dfrac{20}{4} = 5$, o sea $5\un{s}$.`] }
        },
        {
          t: 'El cuadrado se quita al final, con una raíz',
          para: 'La caída libre y la energía tienen letras al cuadrado. Falta una capa más: la raíz.',
          palabras: [['Al cuadrado', T`multiplicado por sí mismo: $4^2 = 4\cdot 4 = 16$.`], ['Raíz cuadrada', T`lo contrario del cuadrado: $\sqrt{16} = 4$.`]],
          concreto: {
            t: T`Una pelota de $2\un{kg}$ tiene $16\un{J}$ de energía cinética. ¿Qué rapidez lleva? $E_c = \tfrac12 m\,v^2$.`,
            pasos: [
              p(T`Pon los números: $16 = \tfrac12\cdot 2\cdot v^2$.`, T`¿Cuánto vale $\tfrac12\cdot 2$?`, T`Vale $1$. Entonces queda $16 = v^2$.`),
              p(T`Saca la raíz: $v = \sqrt{16} = 4$.`, '¿Qué pregunta la raíz?', T`¿Qué número por sí mismo da $16$? Es $4$, porque $4\cdot 4 = 16$.`)
            ],
            cierre: T`La pelota va a $4\un{m/s}$.`
          },
          metodo: {
            t: 'Deja solo el cuadrado y, al final, saca la raíz de todo el otro lado.',
            pasos: [
              p(T`Multiplica por $2$: $2E_c = m\,v^2$.`, T`¿Por qué por $2$?`, T`El $\tfrac12$ divide para dos. Multiplicar por $2$ lo deshace.`),
              p(T`Divide para $m$: $v^2 = \dfrac{2E_c}{m}$.`, '¿Ya se puede sacar la raíz?', 'Sí. El cuadrado está solo: ya nada lo multiplica ni lo divide.'),
              p(T`Raíz de todo el lado: $v = \sqrt{\dfrac{2E_c}{m}}$.`, T`¿Por qué la $m$ también queda dentro?`, 'La raíz se saca al lado completo, igual que la división.')
            ],
            conecta: T`Con la pelota: $\sqrt{\dfrac{2\cdot 16}{2}} = \sqrt{16} = 4$.`
          },
          ejemplo2: {
            cambia: 'la letra al cuadrado es el tiempo de una caída',
            t: T`Una piedra cae $20\un{m}$ desde el reposo. Halla $t$ en $h = \tfrac12 g\,t^2$ con $g = 10\un{m/s^2}$.`,
            pasos: [
              p(T`$20 = \tfrac12\cdot 10\cdot t^2$, es decir, $20 = 5t^2$.`, T`¿De dónde sale el $5$?`, T`Es $\tfrac12\cdot 10 = 5$.`),
              p(T`Divide para $5$: $t^2 = \dfrac{20}{5} = 4$.`, '¿Por qué no se saca la raíz antes?', T`El $5$ todavía multiplica al cuadrado. Primero se deja solo.`),
              p(T`$t = \sqrt{4} = 2$.`, T`¿Y el $-2$?`, 'También cumple la cuenta, pero un tiempo de caída no puede ser negativo.')
            ],
            cierre: T`Tarda $2\un{s}$. Revisa: $5\cdot 2^2 = 20$.`
          },
          error: T`Olvidar la raíz y responder $t = 4\un{s}$. Con ese tiempo caería $5\cdot 4^2 = 80\un{m}$, no $20\un{m}$.`,
          fichas: ['despejar-cuadrado', 'despejar-fisica'],
          truco: 'Orden para deshacer: sumas, productos, potencias. La raíz va siempre al final.',
          ahora: { q: T`Un carro de $4\un{kg}$ tiene $E_c = 72\un{J}$. ¿Cuál es su rapidez?`, sol: [T`$v^2 = \dfrac{2\cdot 72}{4} = 36$.`, T`$v = \sqrt{36} = 6$, o sea $6\un{m/s}$.`] }
        }
      ],
      f02: [
        {
          t: 'Directa o inversa: ¿suben juntas?',
          para: 'La EPN pregunta qué pasa «si se duplica» algo, sin dar números. Se responde mirando la fórmula.',
          palabras: [['Factor', 'el número por el que se multiplica una cantidad. Duplicar es factor 2.'], ['Directamente proporcional', 'las dos cambian por el mismo factor.'], ['Inversamente proporcional', 'si una se multiplica por un factor, la otra se divide para ese factor.']],
          concreto: {
            t: T`Un viaje de $120\un{km}$. ¿Qué pasa con el tiempo si duplicas la rapidez?`,
            pasos: [
              p(T`A $60\un{km/h}$: $\dfrac{120}{60} = 2$ horas.`, '¿Qué cuenta esa división?', T`Cuántas veces cabe $60\un{km}$ en el viaje. Cada vez es una hora.`),
              p(T`A $120\un{km/h}$: $\dfrac{120}{120} = 1$ hora.`, '¿Qué pasó con el tiempo?', T`La rapidez se multiplicó por $2$ y el tiempo se dividió para $2$. Es inversa.`)
            ],
            cierre: 'Con el doble de rapidez, tardas la mitad.'
          },
          metodo: {
            t: 'Mira dónde está la letra en la fórmula. Arriba: directa. Abajo: inversa.',
            pasos: [
              p(T`En $t = \dfrac{d}{v}$, la $v$ está abajo: $t$ es inversa a $v$.`, '¿Por qué abajo significa inversa?', 'Dividir para un número más grande da un resultado más pequeño.'),
              p(T`En la misma fórmula, $d$ está arriba: $t$ es directa a $d$.`, '¿Tiene sentido en el viaje?', T`Sí. Con la misma rapidez, el doble de camino toma el doble de tiempo.`)
            ],
            conecta: T`En el viaje, $v\cdot t$ dio siempre lo mismo: $60\cdot 2 = 120$ y $120\cdot 1 = 120$.`
          },
          ejemplo2: {
            cambia: 'la letra está arriba y el factor es 3',
            t: T`El peso es $W = m\,g$. Si la masa se triplica en el mismo lugar, ¿qué pasa con el peso?`,
            pasos: [
              p(T`$m$ está arriba y sin exponente: es directa.`, T`¿Y la $g$?`, 'No cambia, porque el lugar es el mismo. Por eso solo importa la masa.'),
              p(T`Con $2\un{kg}$: $2\cdot 10 = 20\un{N}$. Con $6\un{kg}$: $6\cdot 10 = 60\un{N}$.`, '¿Para qué probar con números?', T`Para confirmar: $60$ es tres veces $20$.`)
            ],
            cierre: 'El peso también se triplica.'
          },
          error: 'Creer que siempre «si una se duplica, la otra también». Depende de dónde está la letra en la fórmula.',
          fichas: ['prop-directa', 'prop-inversa'],
          truco: '¿Dudas? Inventa números fáciles, duplica uno y mira qué pasa.',
          ahora: { q: T`$a = \dfrac{F}{m}$. Con la misma fuerza, la masa se cuadruplica. ¿Qué pasa con la aceleración?`, sol: [T`$m$ está abajo: es inversa.`, T`La aceleración se divide para $4$.`] }
        },
        {
          t: 'Al cuadrado: el doble da cuatro veces más',
          para: 'Frenar, la energía y la gravedad tienen un cuadrado. Por eso cambian más de lo que uno espera.',
          palabras: [['Cuadrática', 'el factor entra dos veces, porque la letra está al cuadrado.'], ['Cuadrado inverso', 'la letra está al cuadrado y abajo: el resultado se divide para el factor al cuadrado.']],
          concreto: {
            t: T`Un cuadrado de lado $1$ tiene área $1$. ¿Qué área tiene uno de lado $2$?`,
            pasos: [
              p(T`Área del pequeño: $1\cdot 1 = 1$.`, '¿Cómo se saca el área de un cuadrado?', 'Lado por lado.'),
              p(T`Área del grande: $2\cdot 2 = 4$.`, T`¿Por qué no es $2$?`, 'Creció a lo ancho y también a lo alto. El doble entra dos veces.')
            ],
            cierre: 'Con el doble de lado, el área es cuatro veces mayor.'
          },
          metodo: {
            t: 'Busca el exponente 2 y eleva el factor al cuadrado. Arriba multiplica; abajo divide.',
            pasos: [
              p(T`En $E_c = \tfrac12 m\,v^2$, si $v$ se duplica: factor $2^2 = 4$.`, T`¿Y el $\tfrac12$ y la $m$?`, 'No cambian. Están igual antes y después, así que no afectan la comparación.'),
              p(T`En $F = G\,\dfrac{m_1 m_2}{r^2}$, si $r$ se duplica: factor $\dfrac{1}{2^2} = \dfrac14$.`, '¿Por qué ahora se divide?', T`$r^2$ está abajo. Abajo hay un número cuatro veces mayor, y el resultado baja a la cuarta parte.`)
            ],
            conecta: 'Es el mismo cuadrado dibujado: cuatro cuadritos dentro del grande.'
          },
          ejemplo2: {
            cambia: 'el factor es 3',
            t: T`La distancia de frenado es $d = \dfrac{v^2}{2\mu g}$. Un auto triplica su rapidez. ¿Cuánto crece $d$?`,
            pasos: [
              p(T`$v$ está arriba y al cuadrado: factor $3^2 = 9$.`, T`¿Por qué no es $3\cdot 2 = 6$?`, T`El cuadrado no multiplica por dos. Multiplica el factor por sí mismo: $3\cdot 3 = 9$.`),
              p(T`Si frenaba en $5\un{m}$, ahora necesita $5\cdot 9 = 45\un{m}$.`, '¿Qué enseña esto al manejar?', 'Un poco más de rapidez alarga mucho la frenada.')
            ],
            cierre: T`La distancia de frenado se multiplica por $9$.`
          },
          error: T`Multiplicar el factor por $2$ en vez de elevarlo. Con factor $3$ sale $9$, no $6$.`,
          fichas: ['prop-cuadratica', 'metodo-factor'],
          truco: 'Dibuja el cuadrado de lado 2 con sus cuatro cuadritos. Ese dibujo responde la pregunta.',
          ahora: { q: 'Una pizza tiene el triple del diámetro de otra. ¿Cuántas veces más área tiene?', sol: [T`El área crece con el cuadrado: $3^2 = 9$.`, 'Tiene nueve veces el área.'] }
        },
        {
          t: 'El método del factor: dos cambios a la vez',
          para: 'En el examen cambian dos cosas juntas. Este método lo resuelve en una línea, sin datos.',
          palabras: [['Constante', 'una cantidad que no cambia en el problema.'], [T`$a'$`, 'se lee «a prima». Es el valor nuevo, después del cambio.']],
          concreto: {
            t: 'Empujas un carrito. Luego lo empujas con el doble de fuerza, pero lleva el doble de masa. ¿Acelera más?',
            pasos: [
              p(T`Inventa números: $F = 10\un{N}$ y $m = 5\un{kg}$. Sale $a = \dfrac{10}{5} = 2$.`, '¿Se puede inventar?', 'Sí. La pregunta es cuánto cambia, y eso no depende de los números iniciales.'),
              p(T`Ahora duplica los dos: $a = \dfrac{20}{10} = 2$.`, '¿Por qué no cambió?', 'El doble de fuerza ayuda y el doble de masa estorba lo mismo. Se compensan.')
            ],
            cierre: 'La aceleración queda igual.'
          },
          metodo: {
            t: 'Escribe solo los factores, cada uno en el lugar de su letra y con su exponente.',
            pasos: [
              p(T`Para el carrito: $\dfrac{2}{2} = 1$.`, '¿Dónde quedaron las letras?', T`La nueva es $\dfrac{2F}{2m}$. Al comparar con $\dfrac{F}{m}$, las letras son iguales y se cancelan.`),
              p(T`Factor $1$ significa «igual». Factor $\dfrac12$ significa «la mitad».`, '¿Cómo se lee el factor?', 'Es por cuánto se multiplica el valor de antes.')
            ],
            conecta: T`Da lo mismo que con números: $2\un{m/s^2}$ antes y $2\un{m/s^2}$ después.`
          },
          ejemplo2: {
            cambia: 'una de las letras está al cuadrado',
            t: T`$a_c = \dfrac{v^2}{r}$. La rapidez se duplica y el radio también. ¿Cuál es el factor?`,
            pasos: [
              p(T`Arriba: $2^2 = 4$.`, T`¿Por qué $4$ y no $2$?`, T`$v$ está al cuadrado. Su factor también se eleva.`),
              p(T`Abajo: $2$. Entonces $\dfrac{4}{2} = 2$.`, '¿Qué significa ese resultado?', 'La aceleración nueva es el doble de la anterior.')
            ],
            cierre: T`$a_c' = 2\,a_c$.`
          },
          error: T`Usar el método con sumas. En $v = v_0 + at$, duplicar $t$ no duplica $v$.`,
          fichas: ['metodo-factor', 'prop-cuadratica'],
          truco: 'Si no recuerdas el método, pon 1 en todas las letras y luego pon los factores.',
          ahora: { q: T`$F = G\,\dfrac{m_1 m_2}{r^2}$. $m_1$ se multiplica por $4$ y $r$ por $2$. ¿Qué pasa con $F$?`, sol: [T`Arriba $4$; abajo $2^2 = 4$.`, T`$\dfrac{4}{4} = 1$: la fuerza no cambia.`] }
        }
      ],
      f03: [
        {
          t: 'Escribir números enormes y diminutos',
          para: 'En Física hay planetas y electrones. La notación científica evita contar ceros.',
          palabras: [['Potencia de 10', T`un diez multiplicado varias veces por sí mismo: $10^3 = 1000$.`], ['Exponente', T`el número pequeño de arriba. En $10^3$ es el $3$.`], ['Notación científica', T`un número entre $1$ y $10$, por una potencia de $10$.`]],
          concreto: {
            t: T`El radio de la Tierra es de unos $6\,400\,000\un{m}$. Escríbelo corto.`,
            pasos: [
              p(T`Pon la coma después de la primera cifra: $6{,}4$.`, '¿Por qué ahí?', T`El número de adelante debe quedar entre $1$ y $10$.`),
              p(T`Cuenta los lugares que se movió la coma: $6$.`, '¿Desde dónde se cuenta?', T`Desde el final de $6\,400\,000$ hasta quedar después del $6$.`),
              p(T`Escribe $6{,}4\times 10^{6}\un{m}$.`, '¿Por qué el exponente es positivo?', T`El número es grande. Para recuperarlo hay que multiplicar por un millón, $10^6$.`)
            ],
            cierre: T`$6\,400\,000\un{m} = 6{,}4\times 10^{6}\un{m}$.`
          },
          metodo: {
            t: 'Mueve la coma hasta que quede una sola cifra distinta de cero adelante. El exponente cuenta los lugares.',
            pasos: [
              p('Número grande: exponente positivo. Número menor que 1: exponente negativo.', '¿Cómo recordar el signo?', T`Pregunta si el número es mayor o menor que $1$. Eso decide el signo.`),
              p(T`Comprueba al revés: $6{,}4$ con la coma $6$ lugares a la derecha da $6\,400\,000$.`, '¿Para qué volver atrás?', 'Es la forma más rápida de ver si el signo quedó bien.')
            ],
            conecta: T`En la Tierra, la coma se movió $6$ lugares y el exponente fue $6$.`
          },
          ejemplo2: {
            cambia: 'ahora el número es muy pequeño',
            t: T`Un cabello mide $0{,}00008\un{m}$ de ancho. Escríbelo en notación científica.`,
            pasos: [
              p(T`La primera cifra que no es cero es $8$. La coma se mueve $5$ lugares a la derecha.`, '¿Qué pasa con los ceros?', 'Solo ubicaban la coma. El exponente hace ahora ese trabajo.'),
              p(T`Es menor que $1$: el exponente es $-5$. Queda $8\times 10^{-5}\un{m}$.`, T`¿Y si pusiera $10^{5}$?`, T`Serían $800\,000\un{m}$. Un cabello no mide $800$ kilómetros.`)
            ],
            cierre: T`$0{,}00008\un{m} = 8\times 10^{-5}\un{m}$.`
          },
          error: 'Poner el signo del exponente al revés. Un número menor que 1 lleva exponente negativo.',
          fichas: ['notacion-cientifica'],
          truco: 'Antes de escribir, di en voz alta: «¿es grande o pequeño?». Grande es más; pequeño es menos.',
          ahora: { q: T`Escribe $0{,}0036\un{kg}$ en notación científica.`, sol: [T`La coma se mueve $3$ lugares hasta $3{,}6$.`, T`Es menor que $1$: $3{,}6\times 10^{-3}\un{kg}$.`] }
        },
        {
          t: 'Prefijos: kilo, mili y micro son potencias de 10',
          para: 'Los datos vienen en mg, km o µs. Antes de calcular, hay que quitar el prefijo.',
          palabras: [['Prefijo', T`letra delante de la unidad que dice por cuánto multiplicar. La k de km es «por $1000$».`], ['SI', 'Sistema Internacional de Unidades. Usa metro, kilogramo y segundo.']],
          concreto: {
            t: T`Una pastilla trae $500\un{mg}$. ¿Cuántos gramos son?`,
            pasos: [
              p(T`La m (mili) significa «la milésima parte»: $10^{-3}$.`, '¿Qué es una milésima parte?', T`Partir algo en $1000$ pedazos iguales y tomar uno.`),
              p(T`Reemplaza: $500\times 10^{-3}\un{g} = 0{,}5\un{g}$.`, '¿Tiene sentido un número menor?', 'Sí. El gramo es más grande que el miligramo, así que se necesitan menos.')
            ],
            cierre: T`La pastilla tiene $0{,}5\un{g}$: medio gramo.`
          },
          metodo: {
            t: 'Borra el prefijo, escribe su potencia de 10 y ajusta el número.',
            pasos: [
              p(T`En notación científica: $0{,}5 = 5\times 10^{-1}$.`, T`¿Por qué $-1$?`, T`La coma se movió un lugar a la derecha y el número es menor que $1$.`),
              p('Si la unidad final es más grande, el número baja. Si es más pequeña, sube.', '¿Por qué van al revés?', 'La cantidad es la misma. Con cucharas grandes necesitas menos cucharadas.')
            ],
            conecta: T`$500\un{mg}$ y $5\times 10^{-1}\un{g}$ son la misma pastilla.`
          },
          ejemplo2: {
            cambia: 'el prefijo es grande',
            t: T`Una central da $2{,}5\un{GW}$. Escríbelo en watts.`,
            pasos: [
              p(T`G (giga) es $10^{9}$: $2{,}5\times 10^{9}\un{W}$.`, '¿Hay que mover la coma?', T`No. $2{,}5$ ya está entre $1$ y $10$.`),
              p('El watt es más pequeño que el gigawatt: el número creció.', '¿Coincide con lo esperado?', 'Sí. Unidad más pequeña, número más grande.')
            ],
            cierre: T`$2{,}5\un{GW} = 2{,}5\times 10^{9}\un{W}$.`
          },
          error: T`Leer m como M. $1\un{mW}$ es $10^{-3}\un{W}$ y $1\un{MW}$ es $10^{6}\un{W}$.`,
          fichas: ['prefijos-si', 'notacion-cientifica'],
          truco: 'Di la escalera: nano, micro, mili, unidad, kilo, mega, giga. Cada escalón es mil.',
          ahora: { q: T`Escribe $40\un{\mu s}$ en segundos, en notación científica.`, sol: [T`µ es $10^{-6}$: $40\times 10^{-6}\un{s}$.`, T`Con el número entre $1$ y $10$: $4\times 10^{-5}\un{s}$.`] }
        },
        {
          t: 'Operar con potencias de 10 y redondear bien',
          para: 'Sin calculadora, las potencias de 10 convierten cuentas largas en sumas de números pequeños.',
          palabras: [['Cifras significativas', 'las que de verdad se midieron. Se cuentan desde la primera que no es cero.'], ['Redondear', 'escribir el número con menos cifras, lo más cerca posible del original.']],
          concreto: {
            t: T`La luz avanza $3\times 10^{8}\un{m}$ cada segundo. ¿Cuánto avanza en $2\times 10^{2}\un{s}$?`,
            pasos: [
              p(T`Multiplica los números: $3\cdot 2 = 6$.`, '¿Por qué por separado?', 'En una multiplicación, el orden no importa. Puedes juntar los números y las potencias.'),
              p(T`Suma los exponentes: $8 + 2 = 10$.`, '¿Por qué se suman?', T`$10^{8}$ son ocho dieces y $10^{2}$ son dos. Multiplicados, son diez dieces.`)
            ],
            cierre: T`Avanza $6\times 10^{10}\un{m}$.`
          },
          metodo: {
            t: 'Números con números. Exponentes: se suman al multiplicar y se restan al dividir.',
            pasos: [
              p(T`Dividir: $\dfrac{6\times 10^{8}}{2\times 10^{3}} = 3\times 10^{8 - 3} = 3\times 10^{5}$.`, '¿Por qué se restan?', 'Tres dieces de abajo se simplifican con tres de arriba. Quedan cinco.'),
              p(T`Con negativos: $10^{2}\cdot 10^{-5} = 10^{2 + (-5)} = 10^{-3}$.`, '¿Cómo se suma un negativo?', T`Sumar $-5$ es restar $5$: $2 - 5 = -3$.`)
            ],
            conecta: 'Es la misma regla de la luz: juntar dieces es sumar exponentes.'
          },
          ejemplo2: {
            cambia: 'los datos son medidas y hay que redondear',
            t: T`Una lámina mide $2{,}5\un{m}$ por $1{,}13\un{m}$. ¿Cuál es su área con las cifras correctas?`,
            pasos: [
              p(T`$2{,}5\cdot 1{,}13 = 2{,}825$.`, '¿Se puede dejar así?', 'No. Parecería que mediste con más precisión de la que tenías.'),
              p(T`$2{,}5$ tiene $2$ cifras y $1{,}13$ tiene $3$. Deja $2$ cifras: $2{,}8\un{m^2}$.`, '¿Por qué manda el que tiene menos?', 'El resultado es tan bueno como su dato menos preciso. Una cadena se rompe por el eslabón débil.')
            ],
            cierre: T`El área es $2{,}8\un{m^2}$.`
          },
          error: T`Multiplicar los exponentes. $10^{2}\cdot 10^{3}$ es $100\cdot 1000 = 100\,000$: cinco ceros, no seis.`,
          fichas: ['operar-potencias-diez', 'cifras-significativas'],
          truco: 'Cuenta ceros con números fáciles: cien por mil es cien mil. Ahí ves la suma 2 + 3.',
          ahora: { q: T`Calcula $\dfrac{8\times 10^{-2}}{4\times 10^{3}}$.`, sol: [T`Números: $\dfrac{8}{4} = 2$.`, T`Exponentes: $-2 - 3 = -5$. Queda $2\times 10^{-5}$.`] }
        }
      ],
      f04: [
        {
          t: 'Cambiar de unidad con fracciones que valen 1',
          para: 'Casi todos los errores de Física empiezan por una unidad mal cambiada. Este método no falla.',
          palabras: [['Unidad', 'la cantidad con la que comparas al medir: metro, segundo, kilogramo.'], ['Factor de conversión', 'una fracción con la misma cantidad arriba y abajo, en dos unidades.']],
          concreto: {
            t: T`Una mesa mide $150\un{cm}$. ¿Cuántos metros son?`,
            pasos: [
              p(T`Sabes que $1\un{m} = 100\un{cm}$. Arma la fracción $\dfrac{1\un{m}}{100\un{cm}}$.`, '¿Cuánto vale esa fracción?', T`Vale $1$: arriba y abajo está el mismo largo.`),
              p(T`$150\un{cm}\cdot \dfrac{1\un{m}}{100\un{cm}} = \dfrac{150}{100}\un{m} = 1{,}5\un{m}$.`, '¿Por qué los centímetros van abajo?', 'Porque quieres que desaparezcan. Arriba y abajo se simplifican, como en cualquier fracción.')
            ],
            cierre: T`La mesa mide $1{,}5\un{m}$.`
          },
          metodo: {
            t: 'Multiplica por una fracción que vale 1, con la unidad que sobra en el lado contrario.',
            pasos: [
              p('Escribe siempre la unidad, no solo el número.', '¿Qué ganas con eso?', 'Si la fracción está al revés, la unidad no se va. Te das cuenta en el momento.'),
              p('Puedes poner varias fracciones seguidas.', '¿Cambia la cantidad?', T`No. Multiplicar por $1$ varias veces no cambia nada.`)
            ],
            conecta: T`En la mesa, los cm se simplificaron y quedó solo el metro.`
          },
          ejemplo2: {
            cambia: 'hay que cambiar dos unidades a la vez',
            t: T`Un auto va a $72\un{km/h}$ en la Simón Bolívar. ¿Cuántos m/s son?`,
            pasos: [
              p(T`En una hora recorre $72\,000\un{m}$.`, '¿De dónde salen?', T`Son $72$ kilómetros de $1000\un{m}$ cada uno.`),
              p(T`Una hora tiene $3600\un{s}$: $\dfrac{72\,000}{3600} = 20$.`, '¿Por qué se divide para los segundos?', 'Quieres los metros de UN segundo. Los repartes entre todos los segundos de la hora.'),
              p(T`Atajo: $\dfrac{72}{3{,}6} = 20$.`, T`¿De dónde sale $3{,}6$?`, T`Es $\dfrac{3600}{1000} = 3{,}6$. Junta los dos cambios en uno.`)
            ],
            cierre: T`Va a $20\un{m/s}$.`
          },
          error: T`Multiplicar por $3{,}6$ para pasar a m/s. Saldrían $259\un{m/s}$: más rápido que un avión de pasajeros al volar.`,
          fichas: ['factor-conversion', 'kmh-a-ms'],
          truco: 'Memoriza cuatro: 36 km/h son 10 m/s; 54 son 15; 72 son 20; 90 son 25.',
          ahora: { q: T`Un ciclista va a $18\un{km/h}$. ¿Cuántos m/s son?`, sol: [T`Divide para $3{,}6$: $\dfrac{18}{3{,}6} = 5$.`, T`Va a $5\un{m/s}$. Es la mitad de $36\un{km/h}$, que son $10\un{m/s}$.`] }
        },
        {
          t: 'Áreas y volúmenes: el factor también se eleva',
          para: T`Con $\mathrm{cm^2}$ y $\mathrm{m^3}$, el factor de siempre da mal. Aquí ves por qué.`,
          palabras: [['Metro cuadrado', T`el área de un cuadrado de $1\un{m}$ de lado.`], ['Litro', T`la milésima parte de un metro cúbico: $1\un{m^3} = 1000\un{L}$.`]],
          concreto: {
            t: T`¿Cuántos $\mathrm{cm^2}$ hay en $1\un{m^2}$?`,
            pasos: [
              p(T`Dibuja un cuadrado de $100\un{cm}$ por $100\un{cm}$.`, T`¿Por qué $100$?`, T`Porque $1\un{m}$ son $100\un{cm}$, a lo ancho y a lo alto.`),
              p(T`Caben $100$ filas de $100$ cuadritos: $100\cdot 100 = 10\,000$.`, T`¿Por qué no son $100$?`, T`$100$ cuadritos llenan solo una fila. Faltan las otras $99$.`)
            ],
            cierre: T`$1\un{m^2} = 10\,000\un{cm^2}$.`
          },
          metodo: {
            t: 'Escribe el factor de la unidad simple y elévalo al exponente de la unidad.',
            pasos: [
              p(T`$1\un{cm} = 10^{-2}\un{m}$, así que $1\un{cm^2} = (10^{-2})^2\un{m^2} = 10^{-4}\un{m^2}$.`, '¿Por qué se eleva el factor?', 'El área es largo por ancho. El cambio de unidad se hace en los dos.'),
              p(T`Para volumen: $1\un{cm^3} = (10^{-2})^3\un{m^3} = 10^{-6}\un{m^3}$.`, '¿Por qué al cubo?', 'Un volumen tiene largo, ancho y alto. El cambio se hace tres veces.')
            ],
            conecta: T`$10^{-4}$ es lo mismo que dividir para $10\,000$, los cuadritos del dibujo.`
          },
          ejemplo2: {
            cambia: 'ahora es un volumen y se pide en litros',
            t: T`Una cisterna tiene $2\un{m^3}$ de agua. ¿Cuántos litros son?`,
            pasos: [
              p(T`$1\un{m^3} = 1000\un{L}$.`, '¿De dónde sale?', T`Un litro es un cubo de $10\un{cm}$ de lado. En un metro cúbico caben $10\cdot 10\cdot 10 = 1000$.`),
              p(T`$2\cdot 1000 = 2000\un{L}$.`, '¿El número debía crecer?', 'Sí. El litro es más pequeño que el metro cúbico: se necesitan más.')
            ],
            cierre: T`La cisterna tiene $2000\un{L}$.`
          },
          error: T`Decir que $150\un{cm^2}$ son $1{,}5\un{m^2}$. Se dividió para $100$ una sola vez; son $0{,}015\un{m^2}$.`,
          fichas: ['conversion-area-volumen', 'factor-conversion'],
          truco: 'El exponente de la unidad te dice cuántas veces usar el factor.',
          ahora: { q: T`Un terreno tiene $3\un{m^2}$. ¿Cuántos $\mathrm{cm^2}$ son?`, sol: [T`$1\un{m^2} = 10\,000\un{cm^2}$.`, T`$3\cdot 10\,000 = 30\,000\un{cm^2}$.`] }
        },
        {
          t: 'Las unidades te dicen si la fórmula está bien',
          para: 'Si olvidas una fórmula en el examen, las unidades te ayudan a elegir la opción correcta.',
          palabras: [['Análisis dimensional', 'revisar una fórmula mirando solo sus unidades.'], ['Newton', T`unidad de fuerza. Es $\mathrm{kg\cdot m/s^2}$.`], ['Joule', T`unidad de trabajo y energía. Es $\mathrm{N\cdot m}$.`]],
          concreto: {
            t: T`¿El tiempo de un viaje es $\dfrac{d}{v}$ o $d\cdot v$? Decide solo con las unidades.`,
            pasos: [
              p(T`$d\cdot v$: metros por metros sobre segundo. Da $\mathrm{m^2/s}$.`, '¿Puede ser un tiempo?', 'No. Un tiempo se mide en segundos.'),
              p(T`$\dfrac{d}{v}$: $\mathrm{m}$ dividido para $\mathrm{\tfrac{m}{s}}$. Los metros se van y quedan segundos.`, '¿Por qué los segundos suben?', T`Dividir para una fracción es multiplicar por ella al revés: $\mathrm{m\cdot \tfrac{s}{m}} = \mathrm{s}$.`)
            ],
            cierre: T`Es $\dfrac{d}{v}$: es la única que da segundos.`
          },
          metodo: {
            t: 'Cambia cada letra por su unidad, simplifica y compara con la unidad que debe salir.',
            pasos: [
              p(T`De $F = m\,a$: el newton es $\mathrm{kg\cdot m/s^2}$.`, '¿Hay que memorizarlo?', 'No. Recuerda la fórmula y reemplaza las unidades.'),
              p(T`De $W = F\,d$: el joule es $\mathrm{N\cdot m} = \mathrm{kg\cdot m^2/s^2}$.`, '¿Por qué los metros quedan al cuadrado?', 'Hay un metro dentro del newton y otro de la distancia.')
            ],
            conecta: 'Es lo mismo que hiciste con el viaje, con más unidades.'
          },
          ejemplo2: {
            cambia: 'hay una raíz en la fórmula',
            t: T`Un objeto cae de una altura $h$. ¿Su rapidez es $\sqrt{2gh}$ o $2gh$?`,
            pasos: [
              p(T`$g\,h$ da $\mathrm{\tfrac{m}{s^2}\cdot m} = \mathrm{m^2/s^2}$.`, '¿Qué unidad es esa?', 'Es una rapidez al cuadrado. Falta quitar el cuadrado.'),
              p(T`$\sqrt{\mathrm{m^2/s^2}} = \mathrm{m/s}$.`, T`¿Y el $2$?`, 'No tiene unidades. Este análisis no puede decir si está bien o mal.')
            ],
            cierre: T`Solo $\sqrt{2gh}$ da m/s.`
          },
          error: 'Creer que las unidades prueban toda la fórmula. Solo descartan las imposibles: un ½ olvidado no se nota.',
          fichas: ['unidades-derivadas', 'kmh-a-ms'],
          truco: 'Antes de resolver, mira en qué unidad están las opciones. A veces eso ya descarta dos.',
          ahora: { q: T`La potencia es trabajo dividido para tiempo. ¿A qué equivale el watt en kg, m y s?`, sol: [T`$\mathrm{J/s}$, y el joule es $\mathrm{kg\cdot m^2/s^2}$.`, T`Queda $\mathrm{kg\cdot m^2/s^3}$.`] }
        }
      ],
      f05: [
        {
          t: 'Opuesto y adyacente dependen del ángulo',
          para: 'Las fuerzas inclinadas se resuelven con un triángulo. Primero hay que saber quién es quién.',
          palabras: [['Triángulo rectángulo', 'el que tiene un ángulo de 90°.'], ['Hipotenusa', 'el lado más largo. Está frente al ángulo de 90°.'], ['Cateto opuesto', 'el lado que está frente al ángulo que miras.'], ['Cateto adyacente', 'el lado corto que toca el ángulo que miras.']],
          concreto: {
            t: T`Una rampa mide $5\un{m}$, sube $3\un{m}$ y avanza $4\un{m}$. Mira el ángulo del suelo.`,
            pasos: [
              p(T`El lado de enfrente es la altura: $3\un{m}$. Es el opuesto.`, '¿Cómo sé cuál está enfrente?', 'Párate en el ángulo y mira hacia adentro. El lado que ves al fondo es el opuesto.'),
              p(T`$\sen\theta = \dfrac{\text{opuesto}}{\text{hipotenusa}} = \dfrac{3}{5} = 0{,}6$.`, '¿Qué significa ese número?', T`La altura es el $0{,}6$ de la rampa. Vale para cualquier rampa con esa inclinación.`),
              p(T`$\cos\theta = \dfrac{\text{adyacente}}{\text{hipotenusa}} = \dfrac{4}{5} = 0{,}8$.`, '¿Y qué dice el coseno?', T`Qué fracción de la rampa es el avance horizontal: el $0{,}8$.`)
            ],
            cierre: T`Ese ángulo mide cerca de $37^{\circ}$.`
          },
          metodo: {
            t: 'Marca el ángulo primero. Después nombra los lados: el de enfrente usa seno; el que lo toca usa coseno.',
            pasos: [
              p(T`Seno: opuesto sobre hipotenusa. Coseno: adyacente sobre hipotenusa.`, '¿Y la tangente?', T`Opuesto sobre adyacente: $\dfrac{3}{4}$ en la rampa. No usa la hipotenusa.`),
              p('Si cambias de ángulo, vuelve a nombrar los lados.', '¿Por qué hay que repetirlo?', 'El lado que estaba enfrente de un ángulo toca al otro. Los nombres se intercambian.')
            ],
            conecta: T`En la rampa, seno y coseno son $0{,}6$ y $0{,}8$ mirando desde el suelo.`
          },
          ejemplo2: {
            cambia: 'miras la misma rampa desde el ángulo de arriba',
            t: 'En la misma rampa, ¿cuánto vale el seno del ángulo de arriba?',
            pasos: [
              p(T`Desde arriba, el lado de enfrente es el horizontal: $4\un{m}$.`, '¿Cambió el triángulo?', 'No. Cambió el ángulo desde el que miras.'),
              p(T`$\sen\theta = \dfrac{4}{5} = 0{,}8$. Es el ángulo de $53^{\circ}$.`, '¿Por qué se cambiaron los valores?', 'El seno de un ángulo es el coseno del otro. Juntos suman 90°.')
            ],
            cierre: T`$\sen 53^{\circ} \approx 0{,}8$, igual que $\cos 37^{\circ}$.`
          },
          error: '«Seno es vertical y coseno es horizontal.» En la misma rampa, desde arriba, el seno usa el lado horizontal.',
          fichas: ['razones-trigonometricas', 'triangulo-37-53'],
          truco: 'Coseno: el lado que está contigo, pegado al ángulo.',
          ahora: { q: T`Un triángulo tiene lados $6$, $8$ y $10$. ¿Cuánto vale el seno del ángulo que está frente al $6$?`, sol: [T`Opuesto $6$, hipotenusa $10$.`, T`$\sen\theta = \dfrac{6}{10} = 0{,}6$: es el ángulo de $37^{\circ}$.`] }
        },
        {
          t: 'Partir una flecha en dos: componentes',
          para: 'Es la herramienta más usada en Dinámica: cambia una fuerza inclinada por dos rectas.',
          palabras: [['Componente', 'la parte de una flecha que apunta en una dirección.'], ['Horizontal', 'como el suelo. Se usa la letra x.'], ['Vertical', 'como una plomada. Se usa la letra y.']],
          concreto: {
            t: T`Jalas una maleta con $50\un{N}$. La correa forma $37^{\circ}$ con el suelo. ¿Cuánto jala hacia adelante?`,
            pasos: [
              p('La correa es la hipotenusa. El lado horizontal toca el ángulo.', '¿Cómo lo sabes?', 'El ángulo está entre la correa y el suelo. El lado del suelo es parte del ángulo.'),
              p(T`Usa coseno: $50\cdot 0{,}8 = 40$.`, T`¿Qué dice el $0{,}8$?`, T`Que el $80\,\%$ de tu fuerza jala hacia adelante.`),
              p(T`Hacia arriba usa seno: $50\cdot 0{,}6 = 30$.`, T`¿Por qué no suman $50$?`, T`Las dos partes son perpendiculares. Se juntan con Pitágoras: $\sqrt{40^2 + 30^2} = 50$.`)
            ],
            cierre: T`Jalas $40\un{N}$ hacia adelante y $30\un{N}$ hacia arriba.`
          },
          metodo: {
            t: T`Lado que toca el ángulo: $F\cos\theta$. Lado de enfrente: $F\sen\theta$.`,
            pasos: [
              p(T`Sale de $\cos\theta = \dfrac{\text{ady}}{F}$: multiplica los dos lados por $F$.`, '¿Hay que memorizar dos fórmulas nuevas?', 'No. Son las mismas razones, con el cateto despejado.'),
              p(T`Comprueba: cada parte debe ser menor que $F$.`, '¿Por qué no puede ser mayor?', 'La hipotenusa es el lado más largo del triángulo.')
            ],
            conecta: T`$40$ y $30$ son menores que $50$, como debe ser.`
          },
          ejemplo2: {
            cambia: 'el ángulo se mide desde la vertical',
            t: T`Una cuerda jala con $20\un{N}$ y forma $30^{\circ}$ con la vertical. ¿Cuánto jala hacia arriba?`,
            pasos: [
              p('Ahora el lado vertical toca el ángulo.', '¿Qué cambió?', 'El ángulo está entre la cuerda y la vertical, no el suelo.'),
              p(T`Vertical: $20\cdot \cos 30^{\circ} = 20\cdot 0{,}87 = 17{,}4$.`, '¿Por qué la vertical usa coseno?', 'Porque es el lado pegado al ángulo. No importa si está parado o acostado.')
            ],
            cierre: T`Jala unos $17{,}4\un{N}$ hacia arriba.`
          },
          error: 'Usar siempre coseno para la x. Primero mira desde dónde se mide el ángulo.',
          fichas: ['componentes-con-angulo', 'triangulo-37-53'],
          truco: T`Prueba con $0^{\circ}$: si la flecha está acostada, toda la fuerza va por el lado que toca el ángulo. $\cos 0^{\circ} = 1$.`,
          ahora: { q: T`Una fuerza de $10\un{N}$ forma $53^{\circ}$ con la horizontal. ¿Cuánto vale su parte vertical?`, sol: [T`Está enfrente del ángulo: usa seno.`, T`$10\cdot 0{,}8 = 8$, o sea $8\un{N}$.`] }
        },
        {
          t: 'Hallar la hipotenusa o el ángulo sin calculadora',
          para: 'La EPN no menciona calculadora en su guía. Con tres triángulos conocidos resuelves casi todo.',
          palabras: [['Teorema de Pitágoras', T`en un triángulo rectángulo, $c^2 = a^2 + b^2$, y $c$ es la hipotenusa.`], ['Tangente', 'opuesto dividido para adyacente.']],
          concreto: {
            t: T`Caminas $6\un{m}$ al este y $8\un{m}$ al norte. ¿A qué distancia quedaste del inicio?`,
            pasos: [
              p(T`$c^2 = 6^2 + 8^2 = 36 + 64 = 100$.`, '¿Por qué se usa Pitágoras?', 'Este y norte forman 90°. La línea recta al inicio es la hipotenusa.'),
              p(T`$c = \sqrt{100} = 10$.`, T`¿Por qué no son $14$?`, T`$14\un{m}$ es lo que caminaste. En línea recta siempre es menos.`)
            ],
            cierre: T`Quedaste a $10\un{m}$. Es el triángulo 3-4-5, multiplicado por dos.`
          },
          metodo: {
            t: 'Con dos catetos, usa Pitágoras. Con un cateto y el ángulo, despeja del seno o del coseno.',
            pasos: [
              p(T`De $\sen\theta = \dfrac{\text{op}}{\text{hip}}$ sale $\text{hip} = \dfrac{\text{op}}{\sen\theta}$.`, '¿Por qué ahora se divide?', 'La hipotenusa está abajo. Al subirla y dejarla sola, el seno pasa a dividir.'),
              p(T`Para el ángulo, calcula la tangente y compárala: $\dfrac34$ es $37^{\circ}$, $1$ es $45^{\circ}$ y $\dfrac43$ es $53^{\circ}$.`, '¿Por qué con la tangente?', 'Solo usa los dos catetos. No hace falta conocer la hipotenusa.')
            ],
            conecta: T`En la caminata, la tangente es $\dfrac{8}{6} = \dfrac{4}{3}$: caminaste a $53^{\circ}$ del este.`
          },
          ejemplo2: {
            cambia: 'se conoce la altura y el ángulo',
            t: T`Una rampa sube $6\un{m}$ y forma $37^{\circ}$ con el suelo. ¿Cuánto mide?`,
            pasos: [
              p(T`La altura es el opuesto: $\sen 37^{\circ} = \dfrac{6}{\text{hip}}$.`, '¿Por qué seno?', 'Une justo lo que tienes (opuesto) con lo que buscas (hipotenusa).'),
              p(T`$\text{hip} = \dfrac{6}{0{,}6} = 10$.`, '¿Cómo reviso?', T`$10$ es mayor que $6$: la hipotenusa es el lado más largo.`)
            ],
            cierre: T`La rampa mide $10\un{m}$.`
          },
          error: T`Multiplicar en vez de dividir: $6\cdot 0{,}6 = 3{,}6$. La rampa no puede ser más corta que su altura.`,
          fichas: ['pitagoras', 'triangulo-37-53', 'valores-notables'],
          truco: 'Busca múltiplos de 3-4-5: 6-8-10, 9-12-15, 12-16-20. Aparecen a cada rato.',
          ahora: { q: T`Un camino sube $5\un{m}$ mientras avanza $5\un{m}$. ¿Qué ángulo forma con el suelo?`, sol: [T`Tangente: $\dfrac{5}{5} = 1$.`, T`Es $45^{\circ}$: los dos catetos son iguales.`] }
        }
      ],
      f06: [
        {
          t: 'Pendiente: cuánto cambia por segundo',
          para: 'La EPN pide sacar velocidades de una gráfica. El error más común es leer la altura.',
          palabras: [['Eje horizontal', 'la línea de abajo. Casi siempre es el tiempo.'], ['Eje vertical', 'la línea de la izquierda. Dice qué cantidad se mide.'], ['Pendiente', 'cuánto sube la línea por cada paso hacia la derecha.'], [T`$\Delta$`, 'se lee «delta» y significa cambio: final menos inicial.']],
          concreto: {
            t: T`Estás a $2\un{m}$ de la puerta y caminas. A los $4\un{s}$ estás a $10\un{m}$. ¿A qué velocidad caminas?`,
            pasos: [
              p(T`Cambio de posición: $10 - 2 = 8$.`, T`¿Por qué se restan los $2$?`, T`Ya estabas ahí al empezar. No los caminaste.`),
              p(T`Reparte en los segundos: $\dfrac{8}{4} = 2$.`, '¿Por qué se divide para el tiempo?', 'Quieres saber cuánto avanzas en UN segundo.')
            ],
            cierre: T`Caminas a $2\un{m/s}$. En la gráfica, esa es la pendiente.`
          },
          metodo: {
            t: T`Pendiente $= \dfrac{\Delta y}{\Delta t}$: resta alturas, resta tiempos y divide.`,
            pasos: [
              p('Elige dos puntos de la recta donde se lean bien los números.', '¿Importa cuáles?', 'No. En una recta, la pendiente es la misma en cualquier tramo.'),
              p('En posición–tiempo da la velocidad. En velocidad–tiempo da la aceleración.', '¿Cómo recordarlo?', T`Con las unidades. $\mathrm{m}$ dividido para $\mathrm{s}$ es m/s; m/s dividido para s es $\mathrm{m/s^2}$.`)
            ],
            conecta: T`En tu caminata: $\dfrac{10 - 2}{4 - 0} = 2$.`
          },
          ejemplo2: {
            cambia: 'la línea baja',
            t: T`En una gráfica v–t, la velocidad baja de $12\un{m/s}$ a $4\un{m/s}$ entre $1\un{s}$ y $5\un{s}$. ¿Cuál es la aceleración?`,
            pasos: [
              p(T`$\Delta v = 4 - 12 = -8$.`, '¿Por qué sale negativo?', 'Es final menos inicial. La velocidad bajó.'),
              p(T`$\Delta t = 5 - 1 = 4$, y $\dfrac{-8}{4} = -2$.`, '¿Qué significa el signo?', T`Que la línea baja: pierde $2\un{m/s}$ cada segundo.`)
            ],
            cierre: T`La aceleración es $-2\un{m/s^2}$.`
          },
          error: T`Dividir $\dfrac{10}{4} = 2{,}5$. Eso cuenta los $2\un{m}$ que ya tenías. Solo funciona si la recta sale del origen.`,
          fichas: ['pendiente-fisica', 'pendiente'],
          truco: 'Antes de dividir, mira dónde empieza la línea. Si no empieza en cero, resta.',
          ahora: { q: T`Una gráfica x–t va de $6\un{m}$ (en $0\un{s}$) a $21\un{m}$ (en $5\un{s}$). ¿Cuál es la velocidad?`, sol: [T`$21 - 6 = 15$.`, T`$\dfrac{15}{5} = 3$, o sea $3\un{m/s}$.`] }
        },
        {
          t: 'Área: lo que se acumula',
          para: 'De una gráfica de velocidad se saca la distancia, sin fórmulas nuevas: es un área.',
          palabras: [['Área bajo la curva', 'el espacio entre la línea y el eje del tiempo.'], ['Desplazamiento', 'cuánto cambió la posición, con su signo.']],
          concreto: {
            t: T`Un tren va a $20\un{m/s}$ constantes durante $5\un{s}$. ¿Cuánto avanza?`,
            pasos: [
              p(T`$20\cdot 5 = 100$ metros.`, '¿Por qué se multiplica?', T`Avanza $20\un{m}$ en cada segundo, y son $5$ segundos.`),
              p(T`En la gráfica v–t hay un rectángulo de base $5$ y altura $20$. Su área es $100$.`, '¿Es casualidad?', 'No. Base por altura es tiempo por velocidad: la misma cuenta.')
            ],
            cierre: T`Avanza $100\un{m}$: el área del rectángulo.`
          },
          metodo: {
            t: 'Corta la figura en rectángulos y triángulos, y suma sus áreas.',
            pasos: [
              p(T`Rectángulo: $\text{base}\cdot\text{altura}$. Triángulo: $\tfrac12\cdot\text{base}\cdot\text{altura}$.`, T`¿Por qué el $\tfrac12$?`, 'Un triángulo así es la mitad de un rectángulo cortado por la diagonal.'),
              p('Lo que queda debajo del eje se resta.', '¿Por qué se resta?', 'Ahí la velocidad es negativa: el objeto regresa.')
            ],
            conecta: 'El tren es el caso más corto: un solo rectángulo.'
          },
          ejemplo2: {
            cambia: 'el objeto parte del reposo',
            t: T`Un bus pasa de $0$ a $6\un{m/s}$ en $4\un{s}$ y sigue a $6\un{m/s}$ por $3\un{s}$ más. ¿Cuánto avanza?`,
            pasos: [
              p(T`Triángulo: $\tfrac12\cdot 4\cdot 6 = 12$.`, '¿Qué parte del viaje es?', T`Los primeros $4\un{s}$, mientras acelera. En la gráfica, la línea sube.`),
              p(T`Rectángulo: $3\cdot 6 = 18$.`, '¿Y esta parte?', 'Cuando ya va a rapidez constante. La línea es horizontal.'),
              p(T`Total: $12 + 18 = 30$.`, '¿Cómo revisar que es razonable?', T`A $6\un{m/s}$ todo el tiempo serían $42\un{m}$. Salió menos porque empezó quieto.`)
            ],
            cierre: T`Avanza $30\un{m}$.`
          },
          error: T`Olvidar el $\tfrac12$ del triángulo. Contarías como si el bus hubiera arrancado ya a $6\un{m/s}$.`,
          fichas: ['area-bajo-curva', 'area-perimetro'],
          truco: '¿Pendiente o área? Mira las unidades: dividir ejes da m/s²; multiplicarlos da metros.',
          ahora: { q: T`La velocidad sube de $0$ a $10\un{m/s}$ en $6\un{s}$. ¿Qué distancia recorre?`, sol: [T`Es un triángulo de base $6$ y altura $10$.`, T`$\tfrac12\cdot 6\cdot 10 = 30$, o sea $30\un{m}$.`] }
        },
        {
          t: 'Contar la historia de una gráfica',
          para: 'Una gráfica no es una foto del camino. Es una historia del tiempo, y hay que saber leerla.',
          palabras: [['Gráfica x–t', 'dice dónde está el objeto en cada instante.'], ['Gráfica v–t', 'dice qué tan rápido va en cada instante.'], ['Reposo', 'quieto: su posición no cambia.']],
          concreto: {
            t: 'Caminas hasta la tienda, compras y regresas. ¿Cómo se ve tu gráfica posición–tiempo?',
            pasos: [
              p('Al ir, la línea sube.', '¿Por qué sube?', 'Cada segundo estás más lejos de casa.'),
              p('En la tienda, la línea es horizontal.', '¿Significa que caminas en plano?', 'No. Significa que tu posición no cambia: estás quieto comprando.'),
              p('Al volver, la línea baja.', '¿Bajaste una cuesta?', 'No. Estás cada vez más cerca de casa. El dibujo no muestra el terreno.')
            ],
            cierre: 'Sube, queda plana y baja: así se ve ir, parar y volver.'
          },
          metodo: {
            t: 'Primero lee el nombre del eje vertical. Después pregunta qué hace esa cantidad en cada tramo.',
            pasos: [
              p('Línea horizontal en x–t: reposo.', '¿Por qué?', 'La posición es la misma en todos esos instantes.'),
              p('Línea horizontal en v–t: rapidez constante, no reposo.', '¿Y cuándo hay reposo en v–t?', 'Cuando la línea está justo sobre el eje, en cero.'),
              p('Más inclinada significa cambio más rápido.', '¿Y más alta?', 'Más alta solo dice que el valor es mayor. No dice que cambie más rápido.')
            ],
            conecta: 'En la tienda, x–t fue horizontal. En una v–t, ese tramo estaría en cero.'
          },
          ejemplo2: {
            cambia: 'hay que comparar tres tramos',
            t: T`Un auto está a $0\un{m}$, $10\un{m}$, $40\un{m}$ y $45\un{m}$ en $0$, $2$, $4$ y $6\un{s}$. ¿Cuándo va más rápido?`,
            pasos: [
              p(T`Primer tramo: $\dfrac{10 - 0}{2} = 5$. Segundo: $\dfrac{40 - 10}{2} = 15$. Tercero: $\dfrac{45 - 40}{2} = 2{,}5$.`, '¿Qué comparas?', 'La pendiente de cada tramo, que es su velocidad.'),
              p(T`La mayor es $15\un{m/s}$, entre $2\un{s}$ y $4\un{s}$.`, '¿Por qué no es al final, donde está más alto?', 'Ahí está más lejos, pero avanza poco. Lejos no es lo mismo que rápido.')
            ],
            cierre: T`Va más rápido entre $2\un{s}$ y $4\un{s}$: el tramo más inclinado.`
          },
          error: 'Ver la gráfica como un dibujo del camino. El eje de abajo es tiempo, no distancia.',
          fichas: ['pendiente-fisica', 'area-bajo-curva'],
          truco: 'Pon el dedo en el eje de abajo, avánzalo y di qué pasa: «ahora está más lejos», «ahora no se mueve».',
          ahora: { q: 'En una gráfica v–t, la línea es horizontal en 8 m/s. ¿El objeto está quieto?', sol: ['No. Va siempre a 8 m/s.', 'Estaría quieto si la línea estuviera en 0.'] }
        }
      ]
    },

    // ---------- Explicaciones ----------
    expl: {
      'f01-1': {
        piden: 'La misma fórmula, con otra letra sola en un lado.', f: 'despejar-fisica',
        metodo: 'Mira qué rodea a la letra. Quita primero lo que suma y después lo que multiplica o divide.',
        pasos: [
          p('Escribe la fórmula y ubica la letra que buscas.', '¿Para qué ubicarla primero?', 'Para ver qué la acompaña. Eso es lo único que tienes que quitar.'),
          p('Haz la operación contraria en los dos lados hasta dejarla sola.', '¿Cómo sé cuál es la contraria?', 'Si algo la multiplica, divide. Si algo la divide, multiplica. Si algo se suma, resta. Hazlo a todo el lado.')
        ],
        truco: 'Comprueba con números fáciles. Inventa valores que cumplan la fórmula y mira qué opción los respeta.',
        si: { despeje: 'Usaste una operación que no deshace la de la fórmula, o la hiciste solo a una parte. Cada operación se hace a todo el lado.' }
      },
      'f01-2': q => (!/sqrt/.test(q.s.res || '') ? {
        piden: 'La misma fórmula, con la letra pedida sola. El cuadrado es de otra letra.', f: 'despejar-fisica',
        metodo: 'La letra que buscas no tiene cuadrado: está abajo, dividiendo. Primero súbela.',
        pasos: [
          p('Escribe la fórmula y ubica la letra que buscas.', '¿Hace falta una raíz?', 'No. El cuadrado está sobre otra letra. Esa se queda con su cuadrado.'),
          p('Multiplica por la letra para subirla y divide para lo que la acompaña.', '¿Por qué dos pasos?', 'Primero sale de abajo. Después se quita lo que ahora la multiplica.')
        ],
        truco: 'Mira qué letra tiene el cuadrado. Solo se saca raíz si es la que buscas.',
        si: { cuadrado: 'Quitaste o cambiaste el cuadrado de la otra letra. Pero ese cuadrado no se toca.', despeje: 'Multiplicaste donde se divide, o al revés. Revisa el orden de los pasos.' }
      } : {
        piden: 'La misma fórmula, con la letra que está al cuadrado ya sola.', f: 'despejar-cuadrado',
        metodo: 'La letra tiene un cuadrado encima. Primero queda solo el cuadrado; la raíz va al final.',
        pasos: [
          p('Escribe la fórmula y mira qué rodea al cuadrado.', '¿Por qué mirar primero lo que lo rodea?', 'Lo que multiplica o divide al cuadrado se quita antes. La raíz se saca cuando el cuadrado ya está solo.'),
          p('Quita lo que multiplica o divide y, al final, saca la raíz.', '¿Por qué la raíz cubre todo el lado?', 'Se hace la misma operación al lado completo. Si dejas algo fuera, la igualdad se rompe.')
        ],
        truco: 'Elimina primero las opciones sin raíz: si la letra estaba al cuadrado, la respuesta necesita una.'
      }),
      'f01-3': {
        piden: 'Un número: el valor de la letra que está al cuadrado.', f: 'despejar-cuadrado',
        metodo: 'Despeja primero con letras. Después pon los números y saca la raíz.',
        pasos: [
          p('Escribe la fórmula que da el problema.', '¿Qué conozco y qué falta?', 'Conoces todo menos la letra que está al cuadrado. Esa es la incógnita.'),
          p('Deja sola la incógnita.', '¿Por qué se despeja antes de poner números?', 'Con letras hay menos que escribir. Además, ves si la raíz cubre todo.'),
          p('Pon los números, opera dentro de la raíz y sácala.', '¿Por qué las unidades salen bien?', 'Dentro de la raíz quedan al cuadrado, y la raíz quita ese cuadrado.')
        ],
        truco: 'Prueba las opciones en la fórmula original. La correcta reproduce el dato del enunciado.',
        si: { cuadrado: 'Diste el valor antes de sacar la raíz, o sin elevar. Pero la letra está al cuadrado: falta la raíz al final.', mitad: 'Perdiste el ½ de la fórmula. Pero ese ½ pasa como un 2 que multiplica al otro lado.' }
      },
      'f01-4': {
        piden: 'La aceleración, despejada de una fórmula con una suma y un producto.', f: 'despejar-fisica',
        metodo: 'Hay una suma y un producto. Se quita primero la suma y después el producto.',
        pasos: [
          p('Escribe la fórmula y marca la letra a.', '¿Qué rodea a la a?', T`La multiplica $2d$, y a ese producto se le suma $v_0^2$.`),
          p(T`Resta $v_0^2$ y después divide todo para $2d$.`, '¿Por qué en ese orden?', T`Es como quitarse los zapatos antes que las medias. La suma se hizo al final; se deshace primero.`),
          p('Pon los números. Eleva cada rapidez antes de restar.', '¿Por qué no se puede restar y luego elevar?', T`Da distinto. Por ejemplo, $5^2 - 3^2 = 16$, pero $(5 - 3)^2 = 4$.`)
        ],
        truco: 'Comprueba en la fórmula original: con tu aceleración debe salir la rapidez final al cuadrado.',
        si: { cuadrado: 'Restaste las rapideces y luego elevaste, u olvidaste elevar. Pero la fórmula eleva cada una por separado.', signo: 'Sumaste los cuadrados. Pero la rapidez inicial pasa restando al otro lado.', mitad: 'Dividiste solo para la distancia. Pero la fórmula tiene un 2 que también divide.' }
      },
      'f01-5': {
        piden: 'Un número: el valor de la letra que falta.', f: 'despejar-fisica',
        metodo: 'La fórmula solo tiene productos y divisiones. Se despeja con la operación contraria y luego se reemplaza.',
        pasos: [
          p('Escribe la fórmula y ubica la letra que falta.', '¿Cómo sé cuál falta?', 'Es la que pregunta el enunciado. Las otras dos tienen número.'),
          p('Deja sola esa letra.', '¿Qué operación hago?', 'La contraria a la que tiene. Si está abajo, primero súbela multiplicando.'),
          p('Pon los números con sus unidades y calcula.', '¿Para qué las unidades?', 'Si la unidad final es la que piden, el despeje está bien. Si sale otra, revisa.')
        ],
        truco: 'Pregunta si el resultado tiene sentido y pruébalo en la fórmula original.',
        si: { despeje: 'Dividiste al revés, multiplicaste o restaste. Pero al probar ese número en la fórmula original, no sale el dato.' }
      },
      'f02-1': {
        piden: 'Por cuánto se multiplica el resultado cuando cambia una sola letra.', f: 'prop-directa',
        metodo: 'Mira dónde está esa letra. Está arriba y sin exponente: es una relación directa.',
        pasos: [
          p('Busca en la fórmula la letra que cambia. Las demás se quedan igual.', '¿Por qué las demás no importan?', 'Valen lo mismo antes y después. Al comparar, se cancelan.'),
          p('Está arriba y sin exponente: el resultado cambia por el mismo factor.', '¿Cómo lo compruebo rápido?', 'Inventa números. Calcula una vez, cambia el dato y calcula otra vez. Compara los dos resultados.')
        ],
        truco: 'Pon 1 en todas las letras y calcula. Luego cambia una y vuelve a calcular.',
        si: { cuadrado: 'Usaste un cuadrado, o dijiste que no cambia. Pero esa letra no tiene exponente en la fórmula.', despeje: 'Dividiste. Pero la letra está arriba: al crecer, el resultado también crece.' }
      },
      'f02-2': {
        piden: 'Por cuánto cambia el resultado cuando crece una letra que está abajo.', f: 'prop-inversa',
        metodo: 'La letra que cambia está abajo, dividiendo. Si crece, el resultado baja.',
        pasos: [
          p('Busca en la fórmula la letra que cambia: está en el denominador, abajo.', '¿Qué significa estar abajo?', 'Que divide. Repartir entre más partes deja menos en cada una.'),
          p('El resultado se divide para el mismo factor.', '¿Por qué el mismo y no su cuadrado?', 'La letra no tiene exponente. El factor entra una sola vez.')
        ],
        truco: 'Piensa en algo conocido: con el doble de rapidez, un viaje tarda la mitad.',
        si: { despeje: 'Multiplicaste. Pero la letra está abajo: al crecer, el resultado baja.', cuadrado: 'Usaste un cuadrado, o dijiste que no cambia. Pero esa letra aparece abajo y sin exponente.' }
      },
      'f02-3': {
        piden: 'Por cuánto cambia el resultado cuando cambia una letra que está al cuadrado.', f: 'prop-cuadratica',
        metodo: 'La letra que cambia tiene exponente 2. Su factor también se eleva al cuadrado.',
        pasos: [
          p('Busca la letra que cambia y mira su exponente: es 2.', '¿Qué hace ese 2?', 'La letra se multiplica por sí misma. Su cambio entra dos veces.'),
          p('Eleva el factor al cuadrado. Si la letra está arriba, multiplica; si está abajo, divide.', '¿Por qué no se multiplica el factor por 2?', T`Elevar no es duplicar. Con factor $3$ sale $3\cdot 3 = 9$, no $6$.`)
        ],
        truco: 'Recuerda el cuadrado de lado 2: caben cuatro cuadritos de lado 1.',
        si: { cuadrado: 'Usaste el factor sin elevarlo. Pero la letra está al cuadrado: el factor entra dos veces.', despeje: 'Cambiaste multiplicar por dividir. Pero mira si la letra está arriba o abajo de la fracción.' }
      },
      'f02-4': {
        piden: 'Cuánto vale la cantidad nueva comparada con la anterior, después de dos cambios.', f: 'metodo-factor',
        metodo: 'Pon cada factor en el lugar de su letra y calcula solo con los factores.',
        pasos: [
          p('Escribe la fórmula con cada letra multiplicada por su factor.', '¿Por qué los paréntesis?', 'El cuadrado también alcanza al factor. Sin el paréntesis, se olvida elevarlo.'),
          p('Eleva el factor de la letra que está al cuadrado y junta los números.', '¿Por qué quedan las letras de antes?', 'No cambiaron. Juntas forman el valor original, y el número de adelante es el factor total.')
        ],
        truco: 'Haz los cambios de uno en uno: primero el de arriba, después el de abajo.',
        si: { cuadrado: 'Un factor quedó sin elevar, o elevaste el que no tocaba. Pero solo una de las dos letras está al cuadrado.' }
      },
      'f02-5': {
        piden: 'Qué relación hay entre y y x: directa, inversa, cuadrática o solo lineal.', f: 'metodo-factor',
        metodo: 'Haz la prueba del doble: busca un x y su doble, y compara los dos valores de y.',
        pasos: [
          p('Mira qué pasa en x = 0. Si y no vale 0, no es proporcional.', '¿Por qué ese punto importa?', 'En una relación proporcional, el doble de nada es nada. La línea pasa por el origen.'),
          p('Elige un x y su doble, y compara los valores de y.', '¿Qué dice cada resultado?', 'Si y se duplica, es directa. Si baja a la mitad, es inversa. Si se cuadruplica, es con el cuadrado.')
        ],
        truco: 'Una recta que no pasa por el origen es lineal, pero no proporcional.',
        si: { 'graf-altura': 'Miraste solo si es una recta. Pero para ser proporcional también tiene que pasar por el origen.' }
      },
      'f02-6': {
        piden: 'El valor nuevo de y cuando cambia x.', f: 'metodo-factor',
        metodo: 'Averigua por cuánto se multiplicó x. Después aplica ese factor a y, según la relación.',
        pasos: [
          p('Escribe lo que no cambia en esa relación.', '¿Qué es lo que no cambia?', T`En la directa, $\dfrac{y}{x}$. En la inversa, el producto $x\,y$. Si hay un cuadrado, se usa $x^2$.`),
          p(T`Deja sola la $y$ nueva.`, '¿Qué representa la fracción que queda?', T`Es el factor: cuántas veces más grande o más pequeña es la $x$ nueva.`),
          p('Pon los números y calcula.', '¿Cómo sé si va bien?', 'En la directa, si x crece, y crece. En la inversa, si x crece, y baja.')
        ],
        truco: 'Trabaja con el factor: es más corto que buscar la constante k.',
        si: { despeje: 'Usaste la relación al revés, o sumaste el cambio. Pero aquí todo cambia por un factor.', cuadrado: 'Elevaste, o dejaste de elevar, el factor. Pero revisa qué relación dice el enunciado.' }
      },
      'f03-1': {
        piden: 'El mismo número, escrito con una sola cifra antes de la coma y una potencia de 10.', f: 'notacion-cientifica',
        metodo: 'Se mueve la coma y se cuenta. El exponente guarda los lugares que se movió.',
        pasos: [
          p('Mueve la coma hasta que quede una sola cifra, distinta de cero, adelante.', '¿Por qué solo una cifra?', 'Así todos escriben el número igual y se compara rápido.'),
          p('Cuenta los lugares y pon el signo: negativo si el número es menor que 1.', '¿Por qué ese signo?', T`$10^{-3}$ es dividir para $1000$. Hace falta para que el número vuelva a ser pequeño.`)
        ],
        truco: 'Descarta primero por el signo del exponente y después cuenta los lugares.',
        si: { prefijo: 'El signo o el número del exponente no coincide. Pero si vuelves a mover la coma, no sale el número original.', cifras: 'Vale lo mismo, pero no está en notación científica. El número de adelante tiene que estar entre 1 y 10.' }
      },
      'f03-2': {
        piden: 'La misma cantidad en otra unidad, en notación científica.', f: 'prefijos-si',
        metodo: 'El prefijo es una potencia de 10. Se escribe esa potencia y se ajusta la coma.',
        pasos: [
          p('Cambia el prefijo por su potencia de 10 y corre la coma hasta tener un número entre 1 y 10.', '¿Cómo sé si el exponente va bien?', 'Si la unidad nueva es más grande, el número baja. Si es más pequeña, el número sube.')
        ],
        truco: 'Decide primero si el número debe subir o bajar. Eso descarta dos opciones.',
        si: { prefijo: 'El exponente no corresponde a ese prefijo. Pero mira la tabla: cada prefijo tiene un solo exponente, con su signo.' }
      },
      'f03-3': {
        piden: 'El resultado, en notación científica y sin calculadora.', f: 'operar-potencias-diez',
        pasos: [
          p('Opera los números por un lado y los exponentes por otro.', '¿Se multiplican los exponentes?', T`No. Al multiplicar se suman: $10^2\cdot 10^3$ es $100\cdot 1000$, que tiene cinco ceros. Al dividir se restan.`)
        ],
        truco: 'Con exponentes negativos usa paréntesis: restar −3 es sumar 3.',
        si: { prefijo: 'El exponente no sale. Al multiplicar se suman y al dividir se restan, con cuidado en los signos.' }
      },
      'f03-4': {
        piden: 'Cuántas cifras de esa medida dan información de verdad.', f: 'cifras-significativas',
        metodo: 'Se empieza a contar en la primera cifra que no es cero.',
        pasos: [
          p('Salta los ceros de la izquierda.', '¿Por qué no cuentan?', T`Solo ubican la coma. $0{,}005\un{m}$ y $5\un{mm}$ son la misma medida, con una cifra.`),
          p('Cuenta todas las demás, también los ceros del medio y los del final después de la coma.', '¿Por qué cuenta un cero al final?', T`$7{,}00$ dice que se midió hasta las centésimas. $7$ solo dice que está cerca de siete.`)
        ],
        truco: 'En notación científica, mira solo el número de adelante. La potencia de 10 no cuenta.',
        si: { cifras: 'Contaste ceros de la izquierda, o dejaste fuera uno del final. Los de la izquierda no cuentan; los del final, tras la coma, sí.' }
      },
      'f03-5': {
        piden: 'El resultado de multiplicar dos medidas, redondeado como corresponde.', f: 'cifras-significativas',
        pasos: [
          p('Multiplica con todas las cifras.', '¿Por qué no redondear antes?', 'Si redondeas antes, el error crece. Se redondea una sola vez, al final.'),
          p('Redondea al número de cifras del dato que tiene menos.', '¿Por qué manda el que tiene menos?', 'El resultado no puede ser más preciso que la peor de tus medidas.')
        ],
        truco: 'Para redondear mira la cifra siguiente: con 5 o más, sube; con menos, se queda.',
        si: { cifras: 'Redondeaste a otro número de cifras. Cuenta las del dato que tiene menos y deja esas.', despeje: 'Sumaste las medidas. Pero esta cantidad se halla multiplicando.', prefijo: 'La coma quedó corrida un lugar. Estima antes con números enteros.' }
      },
      'f04-1': {
        piden: 'La misma rapidez, escrita en otra unidad.', f: 'kmh-a-ms',
        pasos: [
          p('Multiplica por factores que valen 1, hasta que solo queden las unidades nuevas.', T`¿De dónde sale el $3{,}6$?`, T`Una hora tiene $3600\un{s}$ y un kilómetro, $1000\un{m}$. $\dfrac{3600}{1000} = 3{,}6$.`)
        ],
        truco: 'Aprende 36 km/h = 10 m/s. De ahí salen 18, 54, 72, 90 y 108.',
        si: { kmh: 'Multiplicaste cuando tocaba dividir, o al revés, o cambiaste solo una de las dos unidades. El número en m/s siempre es el menor.' }
      },
      'f04-2': {
        piden: 'La misma cantidad en la unidad del SI.', f: 'factor-conversion',
        pasos: [
          p('Multiplica por la fracción que vale 1, con la unidad vieja en el lado contrario.', '¿Cómo sé qué va arriba?', 'La unidad que quieres al final va arriba. La que quieres quitar va abajo, para que se simplifique.')
        ],
        truco: 'Si pasas a una unidad más grande, el número baja. Si pasas a una más pequeña, sube.',
        si: { unidad: 'Usaste un factor de otro tamaño, o la fracción al revés. Escribe las unidades: la vieja tiene que simplificarse.' }
      },
      'f04-3': q => (/fundamental/.test(q.q) ? {
        piden: 'La magnitud que no se arma con otras.', f: 'unidades-derivadas', metodo: 'Las magnitudes fundamentales de la mecánica son tres: longitud, masa y tiempo.',
        pasos: [
          p('Pregunta si la unidad se puede escribir con kg, m y s.', '¿Qué significa si se puede?', 'Que es derivada: sale de otras. El newton, por ejemplo, es kg·m/s².'),
          p('La que no se puede partir es la fundamental.', '¿Cuántas hay en total?', 'Siete en el SI: metro, kilogramo, segundo, amperio, kelvin, mol y candela.')
        ],
        truco: 'Si sale de una fórmula, es derivada: F = ma, W = Fd, P = W/t.'
      } : {
        piden: 'Qué unidades salen, o qué fórmula tiene las unidades correctas.', f: 'unidades-derivadas',
        metodo: 'Cambia cada letra por su unidad y simplifica.',
        pasos: [
          p('Escribe una fórmula conocida con esa cantidad y cambia cada letra por su unidad.', '¿Y si no recuerdo la unidad?', T`Sácala de una fórmula. De $F = m\,a$ sale el newton: $\mathrm{kg\cdot m/s^2}$.`),
          p('Simplifica y compara con las opciones.', '¿Qué se descarta?', 'Toda opción con otra unidad. No importa si los números parecen correctos.')
        ],
        truco: 'Las unidades se tratan como letras: se multiplican, se dividen y se simplifican.',
        si: { despeje: 'Dividiste donde se multiplica, o al revés. Vuelve a la fórmula y reemplaza letra por letra.', cuadrado: 'Un exponente quedó distinto. Cuenta cuántos metros y cuántos segundos entran en la fórmula.' }
      }),
      'f04-4': {
        piden: 'La misma área en metros cuadrados.', f: 'conversion-area-volumen',
        pasos: [
          p('Multiplica por el factor de los metros elevado al cuadrado.', '¿Por qué se eleva?', 'El área es largo por ancho. Los centímetros se cambian en los dos.')
        ],
        truco: T`Recuerda el dibujo: $100$ filas de $100$ cuadritos hacen $1\un{m^2}$.`,
        si: { unidad: 'Usaste el factor una sola vez, o al revés. Un metro cuadrado tiene 10 000 centímetros cuadrados, no 100.' }
      },
      'f04-5': {
        piden: 'La distancia en metros. Los datos vienen en km/h y minutos.', f: 'kmh-a-ms',
        metodo: 'Primero se pasa todo a metros y segundos. Después se usa la fórmula.',
        pasos: [
          p('Escribe la fórmula de la rapidez constante.', '¿Por qué se multiplica?', 'Cada segundo avanza lo mismo. Se repite tantas veces como segundos hay.'),
          p('Pon la rapidez en m/s y el tiempo en segundos.', '¿Qué pasa si no convierto?', 'Las unidades no se simplifican: km/h por minutos no da metros.')
        ],
        truco: 'Escribe los datos convertidos al inicio, antes de mirar la fórmula.',
        si: { kmh: 'Usaste los km/h sin pasarlos a m/s. Divide para 3,6 antes de multiplicar.', unidad: 'Usaste los minutos como si fueran segundos. Multiplica los minutos por 60.' }
      },
      'f05-1': {
        piden: 'Cuánto mide un lado corto del triángulo.', f: 'componentes-con-angulo',
        pasos: [
          p('Escribe la razón que une lo que tienes con lo que buscas.', '¿Seno o coseno?', 'Si el lado está enfrente del ángulo, seno. Si toca el ángulo, coseno.'),
          p('Multiplica los dos lados por la hipotenusa.', '¿Por qué se multiplica?', 'La hipotenusa está dividiendo. Multiplicar la quita de abajo.'),
          p('Pon los valores.', '¿De dónde sale el decimal?', T`Del triángulo 3-4-5: $\sen 37^{\circ} \approx 0{,}6$ y $\cos 37^{\circ} \approx 0{,}8$. Para $53^{\circ}$ se cambian.`)
        ],
        truco: 'Descarta las opciones iguales o mayores que la hipotenusa: un cateto siempre es más corto.',
        si: { 'cos-sen': 'Usaste la otra razón, o la hipotenusa completa. Mira si el lado está enfrente del ángulo o lo toca.', despeje: 'Dividiste. Pero un cateto se halla multiplicando la hipotenusa por el seno o el coseno.' }
      },
      'f05-2': {
        piden: 'El valor de un seno o un coseno conocido.', f: 'valores-notables',
        metodo: 'Dibuja el triángulo que tiene ese ángulo y lee sus lados.',
        pasos: [
          p('Elige el triángulo. Para 37° y 53°, el 3-4-5. Para 30° y 60°, la mitad de uno de lados iguales. Para 45°, medio cuadrado.', '¿Por qué dibujarlo?', 'Así no dependes de memorizar una tabla. El dibujo te da el valor.'),
          p('Lee opuesto sobre hipotenusa para el seno, o adyacente sobre hipotenusa para el coseno.', '¿Cómo reviso?', 'El seno crece cuando el ángulo crece. El coseno baja.')
        ],
        truco: T`Orden para el seno: $30^{\circ}$ es $0{,}5$; $37^{\circ}$, $0{,}6$; $45^{\circ}$, $0{,}71$; $53^{\circ}$, $0{,}8$; $60^{\circ}$, $0{,}87$.`,
        si: { 'cos-sen': 'Ese es el valor de la otra razón. Dibuja el triángulo y mira si el lado está enfrente o pegado.' }
      },
      'f05-3': {
        piden: 'Cuánto mide el lado más largo, la hipotenusa.', f: 'triangulo-37-53',
        pasos: [
          p('Une la altura con la rampa: es seno, porque la altura está enfrente del ángulo.', '¿Por qué no coseno?', 'El coseno usa el lado del suelo, y ese no lo conoces.'),
          p('Divide los dos lados para el seno.', '¿Por qué ahora se divide?', 'El seno multiplica a la rampa. Dividir la deja sola.'),
          p('Pon los números.', '¿Cómo se divide para un decimal?', T`Multiplica arriba y abajo por $10$: $\dfrac{12}{0{,}6} = \dfrac{120}{6} = 20$.`)
        ],
        truco: 'La rampa tiene que ser más larga que su altura. Descarta las opciones menores.',
        si: { despeje: 'Multiplicaste en vez de dividir. Saldría una rampa más corta que su altura.', 'cos-sen': 'Usaste coseno. Pero la altura está enfrente del ángulo: le toca seno.' }
      },
      'f05-4': {
        piden: 'La distancia en línea recta entre el inicio y el final.', f: 'pitagoras',
        pasos: [
          p('Escribe Pitágoras con la hipotenusa sola.', '¿Por qué hay un triángulo rectángulo?', 'Este y norte son perpendiculares: forman 90°.'),
          p('Eleva cada lado, suma y saca la raíz.', '¿Puedo sumar antes de elevar?', T`No. $3^2 + 4^2 = 25$, pero $(3 + 4)^2 = 49$. Dan distinto.`)
        ],
        truco: 'Busca un múltiplo de 3-4-5 y no tendrás que calcular la raíz.',
        si: { 'vec-suma': 'Sumaste los dos tramos. Eso es lo que recorrió, no la distancia en línea recta.', cuadrado: 'Te faltó la raíz. Ese número es la distancia al cuadrado.', signo: 'Restaste los cuadrados. Pero la hipotenusa se halla sumándolos.' }
      },
      'f05-5': {
        piden: 'El ángulo de la subida, a partir de los dos lados cortos.', f: 'triangulo-37-53',
        pasos: [
          p('Divide la altura para el avance y simplifica.', '¿Qué dice esa fracción?', T`Cuánto sube por cada metro que avanza. Si da $\dfrac34$ o $\dfrac43$, es el triángulo 3-4-5.`),
          p('Halla la hipotenusa y el seno para confirmar.', '¿Hace falta este paso?', T`Es una segunda comprobación: $0{,}6$ corresponde a $37^{\circ}$ y $0{,}8$ a $53^{\circ}$.`)
        ],
        truco: 'Si sube menos de lo que avanza, el ángulo es menor que 45°. Si sube más, es mayor.',
        si: { 'trig-angulo': 'Es el otro ángulo del mismo triángulo. Al ángulo pequeño le toca enfrente el lado corto.' }
      },
      'f05-6': {
        piden: 'Cuánto de esa fuerza va en una sola dirección.', f: 'componentes-con-angulo',
        pasos: [
          p('Elige seno o coseno según el lugar del lado.', '¿Cómo decido?', 'El ángulo se mide desde la horizontal. La parte horizontal lo toca: coseno. La vertical está enfrente: seno.'),
          p('Multiplica la fuerza por ese valor.', '¿Qué representa el decimal?', 'La fracción de la fuerza que va en esa dirección. Siempre es menor que 1.')
        ],
        truco: 'Con ángulo pequeño, casi toda la fuerza es horizontal. Con ángulo grande, casi toda es vertical.',
        si: { 'cos-sen': 'Es la otra componente. Mira si te piden la horizontal o la vertical.', componentes: 'Usaste la fuerza completa. Pero está inclinada: solo una parte va en esa dirección.', 'vec-suma': 'Restaste las dos componentes. Pero piden una sola.' }
      },
      'f06-1': {
        piden: 'La velocidad, sacada de la inclinación de la recta.', f: 'pendiente-fisica',
        pasos: [
          p('La velocidad es cuánto cambia la posición por segundo: la pendiente.', '¿Por qué no es la altura de la línea?', 'La altura dice dónde está. La pendiente dice qué tan rápido cambia de lugar.'),
          p('Resta las posiciones, resta los tiempos y divide.', '¿Por qué se resta la posición inicial?', 'Ya estaba ahí en el instante cero. No la recorrió en ese tiempo.')
        ],
        truco: 'Mira si la recta empieza en cero. Si no, dividir la altura final para el tiempo da mal.',
        si: { 'graf-altura': 'Leíste la altura final, o la dividiste para el tiempo sin restar el inicio. La velocidad es el cambio de posición por segundo.', despeje: 'Dividiste el tiempo para la distancia. Las unidades saldrían en s/m, que no es una velocidad.' }
      },
      'f06-2': {
        piden: 'La distancia, sacada del espacio que hay debajo de la línea.', f: 'area-bajo-curva',
        pasos: [
          p('Corta la figura: un triángulo mientras acelera y un rectángulo mientras va constante.', '¿Por qué el área da la distancia?', 'Base por altura es tiempo por velocidad. Eso es justo la distancia.'),
          p('Calcula cada área y súmalas.', T`¿Por qué el triángulo lleva $\tfrac12$?`, 'Es la mitad del rectángulo que tiene su misma base y altura.')
        ],
        truco: 'Revisa el tamaño: tiene que salir menos que si hubiera ido siempre a la rapidez máxima.',
        si: { 'area-pend': 'Calculaste la pendiente o solo una parte del área. La distancia es toda el área, el triángulo y el rectángulo.', mitad: 'Olvidaste el ½ del triángulo. Contaste como si hubiera empezado ya a la rapidez máxima.' }
      },
      'f06-3': {
        piden: 'El instante en que la línea llega a cierta velocidad.', f: 'pendiente-fisica',
        pasos: [
          p('Halla cuánto cambia la velocidad por segundo: la pendiente.', '¿No basta mirar la gráfica?', 'Si la cuadrícula deja leer el punto, sí. La cuenta sirve para confirmar.'),
          p('Resta la velocidad inicial y divide para la aceleración.', '¿Por qué se resta la inicial?', 'No partió de cero. Solo falta ganar la diferencia.')
        ],
        truco: 'Con el dedo: del eje vertical ve a la derecha hasta la línea y baja al eje del tiempo.',
        si: { 'graf-altura': 'Leíste otro número de la gráfica: el final, o la propia velocidad. Piden el tiempo, que está en el eje de abajo.', despeje: 'Dividiste sin restar la velocidad inicial. La línea no empieza en cero.' }
      },
      'f06-4': {
        piden: 'Qué está haciendo el objeto en ese tramo.', f: 'pendiente-fisica',
        metodo: 'Lee primero el eje vertical: ¿es posición o velocidad? La misma línea significa cosas distintas.',
        pasos: [
          p('Mira qué cantidad está en el eje vertical.', '¿Por qué empezar por ahí?', 'Una línea horizontal en x–t es estar quieto. En v–t es ir a rapidez constante.'),
          p('Pregunta qué hace esa cantidad en el tramo: ¿sube, baja o no cambia?', '¿Y la forma del dibujo?', 'No muestra el camino. El eje de abajo es el tiempo, no el suelo.')
        ],
        truco: 'Di en voz alta: «mientras pasa el tiempo, la (posición o velocidad)…». La frase se completa sola.',
        si: { 'graf-trayect': 'Leíste la línea como un dibujo del camino. Pero el eje horizontal es tiempo.', 'graf-altura': 'Confundiste el valor de la línea con su inclinación. Mira qué cantidad está en el eje vertical.' }
      },
      'f06-5': {
        piden: 'En qué tramo el auto va más rápido.', f: 'pendiente-fisica',
        metodo: 'En una gráfica x–t, ir más rápido es tener la línea más inclinada.',
        pasos: [
          p('Calcula la pendiente de cada tramo: cambio de posición dividido para el tiempo.', '¿Por qué tramo por tramo?', 'En cada uno la recta tiene otra inclinación: el auto cambió de rapidez.'),
          p('Elige el tramo con la pendiente mayor.', '¿Por qué no el punto más alto?', 'Más alto es más lejos del origen. Estar lejos no es ir rápido.')
        ],
        truco: 'Si los tramos duran lo mismo, basta ver cuál sube más.',
        si: { 'graf-altura': 'Elegiste por la altura de la línea. Pero la altura es la posición; la rapidez es la inclinación.' }
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
