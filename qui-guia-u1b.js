/* Rumbo · Química, Unidad 1, segunda parte (qu13–qu14): lecciones, fichas y explicaciones paso a paso. Formato: guia.js y
 * GUIA-EXPLICACIONES.md. Va después de guia.js. T es String.raw: en estos textos, el TeX se escribe con una sola barra. */
(function (W) {
  'use strict';
  const T = String.raw, G = W.RUMBO_GUIA;
  if (!G) { console.error('Rumbo: qui-guia-u1b.js necesita guia.js antes en index.html.'); return; }
  const p = (t, q, r) => ({ t, por: [q, r] });

  G.add('qui', {
    // ---------- Fichas ----------
    fichas: {
      'z-a-neutrones': {
        t: 'Protones, neutrones y electrones', tema: 'qu13', exam: 'EPN',
        formula: T`\ce{^{A}_{Z}X}\qquad n = A - Z`,
        letras: [[T`$Z$`, 'número atómico: protones'], [T`$A$`, 'número másico: protones más neutrones'], [T`$n$`, 'neutrones'], [T`$\ce{X}$`, 'símbolo del elemento']],
        que: 'Dice cuántas partículas de cada clase tiene un átomo.',
        cuando: 'Dan la notación de un átomo o una tabla de partículas.',
        como: ['El número de abajo, Z, son los protones.', 'Resta: el de arriba menos el de abajo da los neutrones.', 'Si el átomo es neutro, los electrones son iguales a los protones.'],
        tabla: { cab: ['Partícula', 'Carga', 'Dónde está', 'Masa'], filas: [['Protón', '1+', 'núcleo', 'cerca de 1 u'], ['Neutrón', '0', 'núcleo', 'cerca de 1 u'], ['Electrón', '1−', 'alrededor del núcleo', 'casi nada']] },
        porque: 'En el núcleo solo hay protones y neutrones. Si a todos les quitas los protones, quedan los neutrones.',
        ejemplo: T`$\ce{^{23}_{11}Na}$: $11$ protones, $23 - 11 = 12$ neutrones y $11$ electrones.`,
        error: 'Usar la masa de la tabla periódica como A. Esa es un promedio y tiene decimales; A es un conteo.',
        truco: 'A de «arriba», y A de «ambos»: protones y neutrones.',
        rel: ['electrones-de-un-ion', 'isotopos']
      },
      'electrones-de-un-ion': {
        t: 'Electrones de un ion', tema: 'qu13', exam: 'EPN',
        formula: T`\text{electrones} = Z - \text{carga}`,
        letras: [[T`$Z$`, 'número de protones'], ['carga', 'la del ion, con su signo']],
        que: 'Un ion es un átomo que perdió o ganó electrones. Lo demás no cambia.',
        cuando: 'La especie tiene un número con + o − arriba a la derecha.',
        como: ['Busca los protones, Z.', 'Si la carga es positiva, réstala: perdió electrones.', 'Si la carga es negativa, súmala: ganó electrones.'],
        porque: 'Los electrones son negativos. Al perder uno, sobra una carga positiva del núcleo.',
        ejemplo: T`$\ce{Na+}$: $11 - 1 = 10$ electrones. $\ce{Cl-}$: $17 + 1 = 18$ electrones.`,
        error: 'Pensar que un catión ganó protones. Con un protón más ya sería otro elemento.',
        truco: 'En «catión», la t parece un signo +.',
        rel: ['z-a-neutrones', 'cargas-por-grupo', 'configuracion-iones']
      },
      'isotopos': {
        t: 'Isótopos', tema: 'qu13', exam: 'EPN',
        que: 'Son átomos del mismo elemento con distinto número de neutrones.',
        cuando: 'Comparan dos átomos y preguntan en qué se parecen o se diferencian.',
        como: ['Mira los protones de los dos.', '¿Son iguales? Es el mismo elemento.', '¿Y los neutrones son distintos? Son isótopos.'],
        tabla: { cab: ['Comparación', 'Protones', 'Neutrones', 'Electrones'], filas: [['Dos isótopos', 'iguales', 'distintos', 'iguales'], ['Átomo y su ion', 'iguales', 'iguales', 'distintos'], ['Dos elementos', 'distintos', 'pueden coincidir', 'pueden coincidir']] },
        porque: 'Los protones dicen qué elemento es. Los neutrones solo cambian la masa.',
        ejemplo: T`$\ce{^{12}_{6}C}$ y $\ce{^{14}_{6}C}$: los dos tienen $6$ protones, con $6$ y $8$ neutrones.`,
        error: T`Llamar isótopos a $\ce{^{14}_{6}C}$ y $\ce{^{14}_{7}N}$ porque tienen el mismo $14$. Son elementos distintos.`,
        truco: 'IsótoPo: igual en Protones.',
        rel: ['z-a-neutrones', 'masa-atomica-promedio']
      },
      'masa-atomica-promedio': {
        t: 'Masa atómica promedio', tema: 'qu13', exam: 'EPN',
        formula: T`\bar{M} = f_1\cdot m_1 + f_2\cdot m_2\qquad f_1 + f_2 = 1`,
        letras: [[T`$\bar{M}$`, 'masa promedio, en u'], [T`$f$`, 'fracción de cada isótopo (75 % es 0,75)'], [T`$m$`, 'masa de cada isótopo']],
        que: 'Es la masa que aparece en la tabla periódica. Pesa más el isótopo más abundante.',
        cuando: 'Dan porcentajes de isótopos, o dan el promedio y piden un porcentaje.',
        como: ['Pasa cada porcentaje a fracción.', 'Multiplica cada masa por su fracción.', 'Suma.', 'Si buscas la abundancia, llama x a una fracción y 1 − x a la otra.'],
        porque: 'De cada 100 átomos hay más de unos que de otros. El promedio se acerca a los que más hay.',
        ejemplo: T`Cloro, $75\,\%$ de masa $35$ y $25\,\%$ de masa $37$: $0{,}75\cdot 35 + 0{,}25\cdot 37 = 35{,}5$.`,
        error: T`Promediar sin pesos: $\dfrac{35 + 37}{2} = 36$. Eso solo sirve si hay la mitad de cada uno.`,
        truco: 'El resultado siempre queda entre las dos masas, más cerca del más abundante.',
        rel: ['isotopos', 'media-ponderada', 'porcentaje']
      },
      'modelos-atomicos': {
        t: 'Modelos del átomo', tema: 'qu13', exam: 'EPN',
        que: 'Son cinco ideas de cómo es un átomo. Cada una corrigió a la anterior con un experimento.',
        cuando: 'Dan una idea o un experimento y piden el científico, o al revés.',
        como: ['Busca la palabra clave de la pregunta.', 'Únela con el modelo de la tabla.', 'Si piden el límite, piensa qué añadió el modelo siguiente.'],
        tabla: { cab: ['Modelo', 'Idea', 'Prueba', 'Lo que no explicó'], filas: [['Dalton', 'esfera que no se divide', 'proporciones fijas en los compuestos', 'los electrones'], ['Thomson', 'electrones dentro de una masa positiva', 'rayos catódicos', 'por qué rebotan partículas alfa'], ['Rutherford', 'núcleo pequeño y positivo; casi todo vacío', 'lámina de oro', 'por qué el electrón no cae'], ['Bohr', 'niveles de energía fijos', 'líneas de color del hidrógeno', 'átomos con varios electrones'], ['Mecánico-cuántico', 'orbitales: zonas probables', 'electrones que actúan como ondas', '—']] },
        porque: 'Cuando un resultado no encaja, el modelo se cambia. Así avanza la ciencia.',
        ejemplo: 'Unas pocas partículas alfa rebotaron en el oro. Tenía que haber algo pequeño, denso y positivo: el núcleo.',
        error: 'Dar a Rutherford los niveles de energía. Son de Bohr.',
        truco: '«Da Tu Respuesta Bien Clara»: Dalton, Thomson, Rutherford, Bohr, Cuántico.',
        rel: ['z-a-neutrones', 'numeros-cuanticos']
      },
      'orden-de-llenado': {
        t: 'Orden de llenado de los electrones', tema: 'qu14', exam: 'EPN',
        formula: T`1s\;2s\;2p\;3s\;3p\;4s\;3d\;4p\;5s\;4d\;5p\;6s`,
        que: 'Es el orden en que los electrones ocupan los subniveles, del de menos energía al de más.',
        cuando: 'Escribes una configuración electrónica.',
        como: ['Cuenta los electrones. En un átomo neutro son Z.', 'Llena en el orden de la lista: s con 2, p con 6, d con 10.', 'Detente cuando se acaben.', 'Suma los exponentes: deben dar Z.'],
        porque: 'Un electrón va al lugar libre de menor energía. El 4s queda un poco más bajo que el 3d cuando se empieza a llenar.',
        ejemplo: T`Hierro, $Z = 26$: $1s^2\,2s^2\,2p^6\,3s^2\,3p^6\,4s^2\,3d^6$. Corto: $[\mathrm{Ar}]\,4s^2\,3d^6$.`,
        error: 'Llenar el 3d antes que el 4s.',
        truco: 'Lee la tabla periódica fila por fila, de izquierda a derecha. Las zonas s, d y p salen en ese orden.',
        rel: ['capacidad-subniveles', 'hund-pauli', 'configuracion-iones', 'excepciones-cr-cu']
      },
      'capacidad-subniveles': {
        t: 'Cuántos electrones caben', tema: 'qu14', exam: 'EPN',
        formula: T`\text{nivel } n:\quad n^2\text{ orbitales},\quad 2n^2\text{ electrones}`,
        letras: [[T`$n$`, 'número del nivel: 1, 2, 3…']],
        que: 'Dice cuántos orbitales y electrones admite cada subnivel y cada nivel.',
        cuando: 'Preguntan por capacidad máxima, o para revisar una configuración.',
        como: ['Identifica si preguntan por un subnivel o por un nivel entero.', 'Subnivel: usa la tabla.', 'Nivel: usa la fórmula con n.'],
        tabla: { cab: ['Subnivel', 'l', 'Orbitales', 'Electrones'], filas: [['s', '0', '1', '2'], ['p', '1', '3', '6'], ['d', '2', '5', '10'], ['f', '3', '7', '14']] },
        porque: 'En cada orbital caben 2 electrones. Por eso los electrones son el doble de los orbitales.',
        ejemplo: T`Nivel $3$: $3^2 = 9$ orbitales y $2\cdot 9 = 18$ electrones.`,
        error: 'Creer que el nivel 3 admite 8. Admite 18, contando el 3d.',
        truco: '2, 6, 10, 14: sube de cuatro en cuatro.',
        rel: ['orden-de-llenado', 'numeros-cuanticos']
      },
      'hund-pauli': {
        t: 'Reglas de Pauli y de Hund', tema: 'qu14', exam: 'EPN',
        que: 'Dicen cómo se reparten los electrones en las casillas. Cada casilla es un orbital.',
        cuando: 'Dibujas casillas con flechas o cuentas electrones desapareados.',
        como: ['Dibuja las casillas del subnivel: s 1, p 3, d 5.', 'Pon una flecha hacia arriba en cada casilla.', 'Cuando todas tengan una, empieza a poner las segundas, hacia abajo.', 'Cuenta las casillas con una sola flecha: son los desapareados.'],
        porque: 'Los electrones se repelen: prefieren casillas separadas. Y dos en la misma casilla deben girar al revés.',
        ejemplo: T`$2p^4$ (oxígeno): tres flechas arriba y una abajo. Quedan $2$ desapareados.`,
        error: T`Poner los dos electrones de $2p^2$ en la misma casilla. Van en casillas distintas.`,
        truco: 'Como en el bus: cada quien se sienta solo hasta que no quedan asientos vacíos.',
        rel: ['capacidad-subniveles', 'magnetismo', 'orden-de-llenado']
      },
      'configuracion-iones': {
        t: 'Configuración de un ion', tema: 'qu14', exam: 'EPN',
        que: 'Dice de dónde salen los electrones que un átomo pierde.',
        cuando: 'Piden la configuración de un ion, sobre todo de un metal de transición.',
        como: ['Escribe la configuración del átomo neutro.', 'Busca el nivel con el número más alto.', 'Quita de ahí primero: el 4s antes que el 3d.', 'En un anión, agrega electrones en el orden de llenado.'],
        porque: 'Los 4s están, en promedio, más lejos del núcleo. Son los primeros en irse aunque hayan entrado antes.',
        ejemplo: T`$\ce{Fe}$: $[\mathrm{Ar}]\,4s^2\,3d^6$. $\ce{Fe^2+}$: $[\mathrm{Ar}]\,3d^6$. $\ce{Fe^3+}$: $[\mathrm{Ar}]\,3d^5$.`,
        error: T`Escribir $\ce{Fe^2+}$ como $[\mathrm{Ar}]\,4s^2\,3d^4$. No sale lo último que entró, sale lo de más afuera.`,
        truco: 'En un ion de estos metales, el 4s desaparece primero.',
        rel: ['orden-de-llenado', 'electrones-de-un-ion', 'excepciones-cr-cu']
      },
      'excepciones-cr-cu': {
        t: 'Las excepciones: cromo y cobre', tema: 'qu14', exam: 'EPN',
        formula: T`\ce{Cr}: [\mathrm{Ar}]\,4s^1\,3d^5\qquad \ce{Cu}: [\mathrm{Ar}]\,4s^1\,3d^{10}`,
        que: 'Dos metales que pasan un electrón del 4s al 3d.',
        cuando: 'El elemento es Cr o Cu. La plata y el oro hacen lo mismo que el cobre.',
        como: ['Escribe la configuración normal.', 'Pasa un electrón del 4s al 3d.', 'Si es un ion, quita primero el 4s que quedó.'],
        porque: 'El átomo queda con menos energía si el 3d está justo a la mitad (5) o lleno (10).',
        ejemplo: T`$\ce{Cu^2+}$: desde $[\mathrm{Ar}]\,4s^1\,3d^{10}$ salen el $4s$ y uno del $3d$. Queda $[\mathrm{Ar}]\,3d^9$.`,
        error: T`Escribir $4s^2\,3d^4$ para el cromo y $4s^2\,3d^9$ para el cobre.`,
        rel: ['orden-de-llenado', 'configuracion-iones']
      },
      'numeros-cuanticos': {
        t: 'Los cuatro números cuánticos', tema: 'qu14', exam: 'EPN',
        que: 'Son la dirección de un electrón: piso, departamento, cuarto y sentido de giro.',
        cuando: T`Dan un conjunto $(n, l, m_l, m_s)$ y preguntan si es posible o de qué subnivel es.`,
        como: ['n es el nivel: 1, 2, 3…', 'l es el subnivel: s es 0, p es 1, d es 2 y f es 3. Siempre menor que n.', 'El tercero va desde −l hasta +l. Dice qué casilla.', 'El último es +½ o −½. Dice hacia dónde apunta la flecha.'],
        tabla: { cab: ['Número', 'Qué dice', 'Valores'], filas: [[T`$n$`, 'nivel', '1, 2, 3…'], [T`$l$`, 'subnivel', T`de $0$ a $n-1$`], [T`$m_l$`, 'casilla', T`de $-l$ a $+l$`], [T`$m_s$`, 'giro', T`$+\tfrac12$ o $-\tfrac12$`]] },
        porque: 'No hay dos electrones de un átomo con los cuatro números iguales. Esa es la regla de Pauli.',
        ejemplo: T`$(3, 2, 0, +\tfrac12)$ es un electrón $3d$. En cambio $(2, 2, 0, +\tfrac12)$ no existe: $l$ no puede valer lo mismo que $n$.`,
        error: T`Aceptar $l = n$. En el nivel $2$ no hay subnivel d.`,
        rel: ['capacidad-subniveles', 'hund-pauli']
      },
      'magnetismo': {
        t: 'Paramagnético o diamagnético', tema: 'qu14', exam: 'EPN',
        que: 'Dice si un imán atrae a un átomo o ion.',
        cuando: 'Preguntan por el magnetismo o por electrones desapareados.',
        como: ['Escribe la configuración.', 'Dibuja solo el subnivel incompleto.', '¿Queda alguna flecha sola? Paramagnético. ¿Ninguna? Diamagnético.'],
        porque: 'Cada electrón actúa como un imán diminuto. Dos en la misma casilla se anulan; uno solo, no.',
        ejemplo: T`Oxígeno, $2p^4$: $2$ desapareados, paramagnético. Cinc, $4s^2\,3d^{10}$: ninguno, diamagnético.`,
        error: T`Decidir por si $Z$ es par. El oxígeno tiene $8$ electrones y es paramagnético.`,
        truco: 'PARAmagnético: tiene electrones sin PAReja y el imán lo atrae. DIAmagnético: todos en pareja.',
        rel: ['hund-pauli', 'configuracion-iones']
      }
    },

    // ---------- Lecciones ----------
    lecciones: {
      qu13: [
        {
          t: 'Contar las partículas de un átomo',
          para: 'Con dos números sabes todo lo que hay en un átomo. Es de lo más preguntado y se responde en segundos.',
          palabras: [['Número atómico (Z)', 'cuántos protones hay. Dice qué elemento es.'], ['Número másico (A)', 'protones más neutrones.'], ['Neutro', 'con tantos protones como electrones.']],
          concreto: {
            t: T`¿Qué partículas tiene $\ce{^{23}_{11}Na}$?`,
            pasos: [
              p(T`El de abajo es $11$: hay $11$ protones.`, '¿Y si el sodio tuviera otro número?', T`No sería sodio. Todo átomo con $11$ protones es sodio, y al revés.`),
              p(T`Neutrones: $23 - 11 = 12$.`, '¿Por qué se resta?', T`El $23$ cuenta protones y neutrones juntos. Al quitar los protones quedan los neutrones.`),
              p(T`Electrones: $11$, porque es neutro.`, '¿Cómo sé que es neutro?', 'No tiene ningún signo + o − arriba a la derecha.')
            ],
            cierre: T`$11$ protones, $12$ neutrones y $11$ electrones.`
          },
          metodo: {
            t: T`Protones $= Z$. Neutrones $= A - Z$. Electrones $= Z - \text{carga}$.`,
            pasos: [
              p('Lee el número de abajo: son los protones.', '¿Y si no está escrito?', 'Búscalo en la tabla periódica con el símbolo.'),
              p('Resta el de arriba menos el de abajo.', '¿Puede salir negativo?', 'Nunca. Si pasa, cambiaste los números de lugar.'),
              p('Ajusta los electrones si hay carga.', '¿En qué sentido?', 'Carga positiva, faltan electrones. Carga negativa, sobran.')
            ],
            conecta: T`En el sodio: $Z = 11$, $A = 23$ y carga $0$.`
          },
          ejemplo2: {
            cambia: 'ahora tiene carga',
            t: T`¿Cuántos electrones tiene $\ce{Na+}$?`,
            pasos: [
              p(T`Sigue teniendo $11$ protones.`, '¿No ganó un protón para ser positivo?', T`No. Con $12$ protones sería magnesio.`),
              p(T`Perdió un electrón: $11 - 1 = 10$.`, '¿Por qué queda positivo al perder?', T`Quedan $11$ cargas positivas y $10$ negativas. Sobra una positiva.`)
            ],
            cierre: T`Tiene $10$ electrones. Lo demás no cambió.`
          },
          error: 'Creer que un catión se forma ganando protones. Los protones no se mueven en una reacción química.',
          fichas: ['z-a-neutrones', 'electrones-de-un-ion', 'cargas-por-grupo'],
          truco: 'Haz siempre una mini tabla de tres filas: p, n, e. Después respondes cualquier pregunta.',
          ahora: { q: T`¿Cuántos protones, neutrones y electrones tiene $\ce{^{35}_{17}Cl-}$?`, sol: [T`Protones: $17$. Neutrones: $35 - 17 = 18$.`, T`Electrones: $17 + 1 = 18$, porque ganó uno.`] }
        },
        {
          t: 'Isótopos y masa promedio',
          para: 'Explica por qué la tabla periódica tiene decimales. Se pide en los tres sentidos: promedio, porcentaje o masa.',
          palabras: [['Isótopos', 'átomos del mismo elemento con distinto número de neutrones.'], ['Abundancia', 'qué porcentaje de los átomos es de cada isótopo.'], ['u', 'la unidad para la masa de los átomos.']],
          concreto: {
            t: T`De cada $100$ átomos de cloro, $75$ tienen masa $35$ y $25$ tienen masa $37$. ¿Cuál es la masa promedio?`,
            pasos: [
              p(T`Los primeros aportan $0{,}75\cdot 35 = 26{,}25$.`, T`¿Por qué $0{,}75$?`, T`Son $75$ de cada $100$: $\dfrac{75}{100} = 0{,}75$.`),
              p(T`Los otros aportan $0{,}25\cdot 37 = 9{,}25$.`, '¿Por qué aportan menos si pesan más?', 'Porque hay menos.'),
              p(T`Suma: $26{,}25 + 9{,}25 = 35{,}5$.`, '¿Tiene sentido?', T`Sí. Queda entre $35$ y $37$, y más cerca de $35$, que es el más abundante.`)
            ],
            cierre: T`La masa promedio es $35{,}5\un{u}$.`
          },
          metodo: {
            t: T`$\bar{M} = f_1\cdot m_1 + f_2\cdot m_2$, y las fracciones suman $1$.`,
            pasos: [
              p('Pasa los porcentajes a fracción.', T`¿Qué pasa si dejo $75$?`, 'El resultado sale 100 veces más grande.'),
              p('Multiplica cada masa por su fracción y suma.', '¿Cómo reviso?', 'El promedio siempre queda entre la masa menor y la mayor.'),
              p(T`Si falta una abundancia, llámala $x$. La otra es $1 - x$.`, T`¿Por qué $1 - x$?`, 'Entre las dos forman todos los átomos, que son 1 en fracción.')
            ],
            conecta: T`En el cloro: fracciones $0{,}75$ y $0{,}25$, que suman $1$.`
          },
          ejemplo2: {
            cambia: 'conoces el promedio y buscas el porcentaje',
            t: T`El boro tiene isótopos de masa $10$ y $11$, y su promedio es $10{,}8$. ¿Qué porcentaje es de masa $11$?`,
            pasos: [
              p(T`De $10$ a $11$ hay $11 - 10 = 1$.`, '¿Para qué miro la distancia?', 'El promedio está más cerca del isótopo que más abunda.'),
              p(T`De $10$ al promedio hay $10{,}8 - 10 = 0{,}8$.`, '¿Qué significa?', T`El promedio avanzó $0{,}8$ del camino hacia el $11$. Esa es la fracción de masa $11$.`),
              p(T`Comprueba: $0{,}2\cdot 10 + 0{,}8\cdot 11 = 10{,}8$.`, T`¿De dónde sale $0{,}2$?`, T`Es lo que falta para $1$: $1 - 0{,}8 = 0{,}2$.`)
            ],
            cierre: T`El $80\,\%$ es de masa $11$.`
          },
          error: T`Sumar las dos masas y dividir para $2$. Con el cloro daría $36$, y la tabla dice $35{,}5$.`,
          fichas: ['isotopos', 'masa-atomica-promedio', 'media-ponderada'],
          truco: 'Antes de calcular, mira de qué lado queda el promedio. Eso elimina la mitad de las opciones.',
          ahora: { q: T`Un elemento tiene $80\,\%$ de masa $20$ y $20\,\%$ de masa $22$. ¿Cuál es su masa promedio?`, sol: [T`$0{,}80\cdot 20 = 16$ y $0{,}20\cdot 22 = 4{,}4$.`, T`$16 + 4{,}4 = 20{,}4\un{u}$.`] }
        },
        {
          t: 'La historia del átomo en cinco modelos',
          para: 'Siempre cae al menos una. Si unes cada modelo con su experimento, no hay que memorizar.',
          palabras: [['Modelo', 'una idea de cómo es algo que no se puede ver.'], ['Partícula alfa', 'una partícula positiva y pesada, que se usó como bala.'], ['Espectro', 'los colores de luz que emite un elemento caliente.']],
          concreto: {
            t: 'Rutherford disparó partículas alfa contra una lámina de oro. Casi todas pasaron y unas pocas rebotaron. ¿Qué concluyó?',
            pasos: [
              p('Casi todas pasan: el átomo está casi vacío.', '¿Qué se esperaba?', 'Que todas pasaran casi rectas. Se creía que la carga positiva estaba repartida por todo el átomo.'),
              p('Unas pocas rebotan: hay algo pequeño, denso y positivo.', '¿Por qué positivo?', 'Porque rechazó a partículas positivas. Cargas iguales se repelen.')
            ],
            cierre: 'Descubrió el núcleo.'
          },
          metodo: {
            t: 'Une tres cosas: el experimento, la idea y el nombre.',
            pasos: [
              p('Subraya la palabra clave de la pregunta.', '¿Cuáles son las claves?', 'Indivisible, electrones en masa positiva, núcleo, niveles, orbitales.'),
              p('Únela con su modelo.', '¿En qué orden van?', 'Dalton, Thomson, Rutherford, Bohr, mecánico-cuántico.'),
              p('Si piden el límite, mira qué añadió el siguiente.', '¿Por qué funciona?', 'Cada modelo nació para arreglar lo que el anterior no explicaba.')
            ],
            conecta: 'Lámina de oro, núcleo, Rutherford.'
          },
          ejemplo2: {
            cambia: 'el experimento ahora es de luz',
            t: 'El hidrógeno caliente emite solo algunos colores, no todos. ¿Qué modelo lo explica?',
            pasos: [
              p('Solo algunos colores: solo algunas energías.', '¿Qué tiene que ver el color?', 'Cada color de luz lleva una energía distinta.'),
              p('El electrón salta entre niveles fijos.', '¿Quién lo propuso?', 'Bohr. En el modelo de Rutherford, el electrón podría tener cualquier energía.')
            ],
            cierre: 'El modelo de Bohr.'
          },
          error: 'Imaginar el orbital como el camino de un planeta. Es una zona donde es probable encontrar al electrón.',
          fichas: ['modelos-atomicos'],
          truco: '«Da Tu Respuesta Bien Clara»: Dalton, Thomson, Rutherford, Bohr, Cuántico.',
          ahora: { q: 'Los rayos catódicos son iguales con cualquier metal. ¿Qué modelo nació de ahí?', sol: ['Los rayos están hechos de electrones. Si salen iguales de cualquier metal, todos los átomos los tienen.', 'Es el modelo de Thomson.'] }
        }
      ],
      qu14: [
        {
          t: 'El edificio de los electrones',
          para: 'La configuración electrónica explica la tabla periódica, los iones y los enlaces. Es la base de la unidad que sigue.',
          palabras: [['Nivel', 'el piso donde está el electrón: 1, 2, 3…'], ['Subnivel', 'el tipo de departamento de ese piso: s, p, d o f.'], ['Orbital', 'cada cuarto. Caben 2 electrones.']],
          concreto: {
            t: T`¿Cómo se acomodan los $8$ electrones del oxígeno?`,
            pasos: [
              p(T`Los dos primeros van a $1s$: $1s^2$.`, '¿Qué significa cada parte?', T`El $1$ es el piso, la s es el departamento y el $2$ pequeño cuenta electrones.`),
              p(T`Los dos que siguen, a $2s$: $2s^2$.`, '¿Por qué no caben más en el primero?', 'En s solo hay un cuarto, con 2 electrones.'),
              p(T`Quedan $8 - 4 = 4$. Van a $2p$: $2p^4$.`, '¿Se llena el 2p?', 'No. Ahí caben 6.')
            ],
            cierre: T`$1s^2\,2s^2\,2p^4$. Los exponentes suman $2 + 2 + 4 = 8$.`
          },
          metodo: {
            t: T`Llena en este orden: $1s\;2s\;2p\;3s\;3p\;4s\;3d\;4p\;5s$. Caben: s $2$, p $6$, d $10$.`,
            pasos: [
              p('Cuenta los electrones.', '¿Cuántos son?', T`En un átomo neutro, los mismos que $Z$.`),
              p('Reparte en orden, llenando cada uno antes de pasar.', '¿Por qué el 4s va antes que el 3d?', 'Porque al empezar a llenarse tiene un poco menos de energía.'),
              p('Suma los exponentes.', '¿Para qué?', T`Deben dar $Z$. Es la comprobación más rápida que hay.`)
            ],
            conecta: T`Oxígeno: $8$ electrones, y la suma dio $8$.`
          },
          ejemplo2: {
            cambia: 'el átomo es más grande y se usa la forma corta',
            t: T`Escribe la configuración del hierro, $Z = 26$, en forma corta.`,
            pasos: [
              p(T`El gas noble anterior es el argón, con $18$.`, '¿Para qué lo busco?', T`$[\mathrm{Ar}]$ reemplaza los primeros $18$ electrones y ahorra escribir.`),
              p(T`Faltan $26 - 18 = 8$: dos en $4s$ y seis en $3d$.`, '¿Por qué empiezo en 4s?', 'Es el subnivel que sigue después del argón.')
            ],
            cierre: T`$[\mathrm{Ar}]\,4s^2\,3d^6$.`
          },
          error: T`Creer que el nivel $3$ solo admite $8$ electrones. Admite $18$, contando el $3d$.`,
          fichas: ['orden-de-llenado', 'capacidad-subniveles'],
          truco: 'Lee la tabla periódica fila por fila y sale el orden solo.',
          ahora: { q: T`Escribe la configuración del fósforo, $Z = 15$.`, sol: [T`$1s^2\,2s^2\,2p^6$ son $10$. Faltan $5$.`, T`$3s^2\,3p^3$. Queda $1s^2\,2s^2\,2p^6\,3s^2\,3p^3$, y suma $15$.`] }
        },
        {
          t: 'Casillas, flechas y magnetismo',
          para: 'Con un dibujo de casillas cuentas electrones solos y decides si un imán atrae al átomo.',
          palabras: [['Desapareado', 'un electrón que está solo en su casilla.'], ['Paramagnético', 'con electrones desapareados. El imán lo atrae.'], ['Diamagnético', 'con todos en pareja.']],
          concreto: {
            t: T`¿Cuántos electrones solos tiene el nitrógeno, $1s^2\,2s^2\,2p^3$?`,
            pasos: [
              p(T`$1s$ y $2s$ están llenos: ahí no hay solos.`, '¿Por qué los descarto?', 'Una casilla con 2 está completa.'),
              p(T`En $2p$ hay $3$ casillas y $3$ electrones: uno en cada una.`, '¿Por qué no se juntan?', 'Se repelen. Mientras haya casillas vacías, van separados.')
            ],
            cierre: T`Tiene $3$ desapareados: es paramagnético.`
          },
          metodo: {
            t: 'Primero una flecha en cada casilla. Después, las segundas.',
            pasos: [
              p('Dibuja solo el último subnivel incompleto.', '¿Cuántas casillas pongo?', 'Para s, 1. Para p, 3. Para d, 5.'),
              p('Pon flechas hacia arriba, una por casilla.', '¿Todas hacia el mismo lado?', 'Sí. Eso dice la regla de Hund.'),
              p('Si sobran electrones, ponlos hacia abajo.', '¿Pueden ir dos hacia arriba en una casilla?', 'No. Lo prohíbe la regla de Pauli.')
            ],
            conecta: T`Nitrógeno: $3$ electrones, $3$ casillas, $3$ solos.`
          },
          ejemplo2: {
            cambia: 'hay un electrón más que casillas',
            t: T`¿Y el oxígeno, $2p^4$?`,
            pasos: [
              p('Tres flechas hacia arriba, una en cada casilla.', '¿Y la cuarta?', 'Ya no hay casillas vacías. Se junta con la primera, hacia abajo.'),
              p(T`Quedan $2$ casillas con una sola flecha.`, '¿Es magnético aunque Z sea par?', T`Sí. Con $8$ electrones igual hay $2$ solos. Mirar si $Z$ es par engaña.`)
            ],
            cierre: T`Tiene $2$ desapareados: es paramagnético.`
          },
          error: 'Emparejar electrones cuando todavía hay casillas vacías.',
          fichas: ['hund-pauli', 'magnetismo'],
          truco: 'Atajo: hasta la mitad, todos están solos. Pasada la mitad, los solos son los que faltan para llenarlo.',
          ahora: { q: T`¿Cuántos desapareados tiene el hierro, $[\mathrm{Ar}]\,4s^2\,3d^6$?`, sol: [T`$3d$ tiene $5$ casillas. Cinco flechas arriba y una abajo.`, T`Una casilla queda completa y $4$ quedan con una sola: $4$ desapareados.`] }
        },
        {
          t: 'Iones, excepciones y números cuánticos',
          para: 'Son las preguntas que separan un puntaje bueno de uno alto. Tienen reglas cortas.',
          palabras: [['Metal de transición', 'los del centro de la tabla, que llenan el subnivel d.'], ['Número cuántico', 'uno de los cuatro números que ubican a un electrón.']],
          concreto: {
            t: T`El hierro es $[\mathrm{Ar}]\,4s^2\,3d^6$. ¿Cómo queda $\ce{Fe^2+}$?`,
            pasos: [
              p('Tiene que perder 2 electrones.', '¿Pierde los últimos que entraron?', 'No. Pierde los que están más afuera.'),
              p(T`El nivel más alto es el $4$: salen los dos $4s$.`, '¿Cómo se sabe que es así?', T`Todos los metales de esta zona que forman iones $2+$ pierden los $4s$. El cinc, $4s^2\,3d^{10}$, solo forma $\ce{Zn^2+}$.`)
            ],
            cierre: T`$\ce{Fe^2+}$: $[\mathrm{Ar}]\,3d^6$.`
          },
          metodo: {
            t: T`Quita primero del nivel con el número más alto. Recuerda dos excepciones: $\ce{Cr}$ es $4s^1\,3d^5$ y $\ce{Cu}$ es $4s^1\,3d^{10}$.`,
            pasos: [
              p('Escribe el átomo neutro. Mira si es Cr o Cu.', '¿Por qué son distintos?', 'Con el 3d a la mitad o lleno, el átomo queda con menos energía.'),
              p('Quita los 4s y después los 3d.', '¿Y si es un anión?', 'Ahí se agregan electrones, en el orden normal de llenado.'),
              p(T`Para números cuánticos, revisa que $l$ sea menor que $n$.`, '¿Qué más reviso?', T`Que $m_l$ esté entre $-l$ y $+l$.`)
            ],
            conecta: T`En el hierro salieron los dos $4s$ y el $3d^6$ no se tocó.`
          },
          ejemplo2: {
            cambia: 'el metal es una excepción',
            t: T`¿Cómo queda $\ce{Cu^2+}$?`,
            pasos: [
              p(T`El cobre es $[\mathrm{Ar}]\,4s^1\,3d^{10}$.`, T`¿Por qué no $4s^2\,3d^9$?`, 'Un electrón pasa al 3d y lo deja lleno.'),
              p(T`Salen dos: el único $4s$ y uno del $3d$.`, '¿Por qué toca el 3d?', 'En el 4s solo había uno.')
            ],
            cierre: T`$\ce{Cu^2+}$: $[\mathrm{Ar}]\,3d^9$.`
          },
          error: T`Escribir $\ce{Fe^2+}$ como $[\mathrm{Ar}]\,4s^2\,3d^4$. «Lo último que entra es lo primero que sale» no vale aquí.`,
          fichas: ['configuracion-iones', 'excepciones-cr-cu', 'numeros-cuanticos'],
          truco: T`s, p, d, f son $l = 0, 1, 2, 3$. En el nivel $n$ hay $n$ subniveles: el $2$ solo tiene s y p.`,
          ahora: { q: T`¿Existe un electrón con $n = 3$, $l = 2$, $m_l = -3$?`, sol: [T`$l = 2$ es menor que $3$: bien. Es un $3d$.`, T`$m_l$ va de $-2$ a $+2$. El $-3$ se sale: no existe.`] }
        }
      ]
    },

    // ---------- Explicaciones ----------
    expl: {
      'qu13-1': { piden: 'Cuántas partículas de una clase tiene el átomo.', f: 'z-a-neutrones', metodo: 'Abajo están los protones. Arriba, protones más neutrones. En un átomo neutro, electrones = protones.',
        pasos: [p('Escribe las tres cantidades y elige la que piden.', '¿Y si piden todas las partículas?', 'Suma las tres: protones, neutrones y electrones.')],
        truco: 'Arriba menos abajo da los neutrones. Todo lo demás es el número de abajo.' },
      'qu13-2': { piden: 'Cuántas partículas de una clase tiene el ion.', f: 'electrones-de-un-ion', metodo: 'La carga solo cambia los electrones. Protones y neutrones se cuentan igual que siempre.',
        pasos: [p('Resta la carga, con su signo, a los protones.', '¿Y con carga negativa?', 'Restar un negativo es sumar: tiene electrones de más.')],
        truco: 'Si piden protones o neutrones, ignora la carga: está para distraer.' },
      'qu13-3': { piden: 'La partícula que cumple las dos pistas.', f: 'z-a-neutrones', metodo: 'Con una pista descartas una o dos partículas. La segunda decide.',
        pasos: [p('Usa primero la carga y después el lugar.', '¿Qué partículas están en el núcleo?', 'El protón y el neutrón. Los dos tienen casi la misma masa.')],
        truco: 'Tiene masa y no tiene carga: neutrón. Casi sin masa: electrón.' },
      'qu13-4': { piden: 'Qué científico propuso la idea, o qué idea es de quién.', f: 'modelos-atomicos', metodo: 'Busca la palabra clave: indivisible, masa positiva, núcleo, niveles u orbitales.',
        pasos: [p('Une la palabra clave con su modelo.', '¿En qué se diferencian Rutherford y Bohr?', 'Rutherford puso el núcleo. Bohr puso niveles de energía fijos para los electrones.')],
        truco: 'Órbita es de Bohr. Orbital y números cuánticos son del modelo actual.' },
      'qu13-5': { piden: 'La masa promedio de los átomos de la muestra.', f: 'masa-atomica-promedio', metodo: 'Multiplica cada masa por su fracción y suma.',
        pasos: [p('Pasa las abundancias a fracción, multiplica y suma.', '¿Por qué no sumo y divido para 2?', 'No hay la misma cantidad de cada isótopo. El más abundante pesa más en el promedio.')],
        truco: 'Atajo: parte de la masa menor y suma la diferencia por la fracción del pesado.' },
      'qu13-6': { piden: 'En qué se parecen o se diferencian dos átomos.', f: 'isotopos', metodo: 'Compara los números de abajo. Si son iguales, es el mismo elemento.',
        pasos: [p('Compara protones primero y neutrones después.', '¿El mismo número de arriba los hace isótopos?', 'No. Lo que tiene que coincidir es el número de protones.')],
        truco: 'Mismo símbolo, distinto número de arriba: isótopos.' },
      'qu13-7': { piden: 'La notación que corresponde a esas partículas.', f: 'z-a-neutrones', metodo: 'Abajo, protones. Arriba, protones más neutrones. La carga, protones menos electrones.',
        pasos: [p('Calcula los tres números uno por uno.', '¿Cómo sale el signo de la carga?', 'Si hay más protones que electrones, positiva. Si hay más electrones, negativa.')],
        truco: 'Los protones dan el elemento. Con eso ya descartas opciones.' },
      'qu13-8': { piden: 'La especie con la misma cantidad de electrones.', f: 'electrones-de-un-ion', metodo: 'Calcula los electrones de cada una: protones menos carga.',
        pasos: [p('Haz la cuenta para el modelo y para cada opción.', '¿Cómo se llaman estas especies?', 'Isoelectrónicas: tienen igual número de electrones aunque sean elementos distintos.')],
        truco: 'Los iones comunes tienen los electrones de un gas noble cercano.' },
      'qu13-9': { piden: 'Qué se concluyó de una observación.', f: 'modelos-atomicos', metodo: 'Pregunta qué tendría que ser cierto para que pase eso.',
        pasos: [p('Une el experimento con su idea.', '¿Cuáles son los cuatro clásicos?', 'Proporciones fijas, Dalton. Rayos catódicos, Thomson. Lámina de oro, Rutherford. Líneas de color, Bohr.')],
        truco: 'En la lámina de oro: «la mayoría pasa» es vacío, «unas pocas rebotan» es núcleo.' },
      'qu13-10': { piden: 'El nombre y la notación de una especie.', f: 'electrones-de-un-ion', metodo: 'Los protones dan el elemento. Protones menos electrones da la carga.',
        pasos: [p('Halla el elemento, el número másico y la carga.', '¿Catión o anión?', 'Catión si faltan electrones. Anión si sobran.')],
        truco: 'Con la carga y el elemento suele alcanzar para elegir. El número másico confirma.' },
      'qu13-11': { piden: 'Qué porcentaje de los átomos es de un isótopo.', f: 'masa-atomica-promedio', metodo: 'Llama x a una fracción y 1 − x a la otra. El promedio debe dar la masa atómica.',
        pasos: [p('Plantea la ecuación, despeja y pasa a porcentaje.', '¿Qué reviso al final?', 'Que respondas por el isótopo que piden. Los dos porcentajes suman 100.')],
        truco: 'Atajo: la fracción del pesado es lo que el promedio avanzó desde el ligero, entre la distancia total.' },
      'qu13-12': { piden: 'Qué cambia y qué no cuando se forma un ion.', f: 'electrones-de-un-ion', metodo: 'Solo se mueven electrones. El núcleo no cambia.',
        pasos: [p('Mira el signo: positivo perdió, negativo ganó.', '¿Por qué no se mueven los protones?', 'Están atrapados en el núcleo. Si cambiaran, sería otro elemento.')],
        truco: 'Tacha toda opción que mueva protones o neutrones.' },
      'qu13-13': { piden: 'El número atómico o el másico de un ion.', f: 'electrones-de-un-ion', metodo: 'Primero los protones: electrones más carga, con su signo. Después suma los neutrones si piden A.',
        pasos: [p('Recupera los protones y suma lo que haga falta.', '¿Por qué electrones más carga?', 'Un catión 2+ perdió 2. Al devolvérselos, tienes tantos como protones.')],
        truco: 'Catión: más protones que electrones. Anión: menos. Úsalo para revisar.' },
      'qu13-14': { piden: 'Qué par de la tabla son isótopos.', f: 'isotopos', metodo: 'Busca dos filas con los mismos protones y distintos neutrones.',
        pasos: [p('Recorre solo la columna de protones.', '¿Y si se repiten protones y neutrones?', 'Entonces es el mismo isótopo. Si cambian los electrones, uno es ion.')],
        truco: 'Tapa las otras columnas. Busca el número repetido.' },
      'qu13-15': { piden: 'Qué significa cada número de la notación.', f: 'z-a-neutrones', metodo: 'Abajo, los protones: dicen el elemento. Arriba, protones más neutrones.',
        pasos: [p('Ubica el número de la pregunta: ¿arriba o abajo?', '¿Es A la masa atómica de la tabla?', 'No. A es un conteo entero. La de la tabla es un promedio de isótopos.')],
        truco: 'El número menor siempre es Z.' },
      'qu13-16': { piden: 'Qué no pudo explicar un modelo.', f: 'modelos-atomicos', metodo: 'Piensa qué añadió el modelo siguiente. Eso es lo que faltaba.',
        pasos: [p('Ubica el modelo en la fila y mira el que sigue.', '¿Qué le faltaba a Rutherford?', 'Decir por qué el electrón que gira no cae al núcleo. Bohr propuso niveles fijos.')],
        truco: 'Dalton sin electrones, Thomson sin núcleo, Rutherford sin niveles, Bohr sin orbitales.' },
      'qu13-17': { piden: 'La carga del ion, y a veces el número de oxidación.', f: 'electrones-de-un-ion', metodo: 'La carga es de todo el ion. El número de oxidación es de un solo átomo.',
        pasos: [p('Lee la carga arriba a la derecha, o cuenta los electrones movidos.', '¿Cómo saco el número de oxidación?', 'La suma de todos los átomos da la carga del ion. El oxígeno suele valer −2.')],
        truco: 'La carga se escribe 2+. El número de oxidación se escribe +2.' },

      'qu14-1': { piden: 'Dónde están todos los electrones del átomo.', f: 'orden-de-llenado', metodo: 'Llena en orden: 1s 2s 2p 3s 3p 4s 3d 4p. Caben 2 en s, 6 en p y 10 en d.',
        pasos: [p('Reparte y lleva la cuenta acumulada.', '¿Cuándo paro?', 'Cuando la suma de los exponentes llega a Z.')],
        truco: 'Suma los exponentes de cada opción. Las que no dan Z se tachan.' },
      'qu14-2': { piden: 'Qué subnivel se llena antes o después.', f: 'orden-de-llenado', metodo: 'Recita la lista: 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s.',
        pasos: [p('Ubica el subnivel en la lista.', '¿Hay una regla si la olvido?', 'Suma nivel y subnivel, con s 0, p 1, d 2. Se llena primero la suma menor.')],
        truco: 'Si empatan en la suma, va primero el de nivel menor.' },
      'qu14-3': { piden: 'Cuántos electrones hay en la última capa.', f: 'cargas-por-grupo', metodo: 'Busca el nivel más alto y suma todos sus electrones.',
        pasos: [p('Escribe la configuración y suma los del nivel mayor.', '¿Cuento solo el último subnivel?', 'No. Cuentan el s y el p de ese nivel, los dos.')],
        truco: 'En los grupos 1, 2 y 13 a 18, es la última cifra del grupo. El helio es la excepción.' },
      'qu14-4': { piden: 'Cuántos orbitales o electrones caben.', f: 'capacidad-subniveles', metodo: 'Mira si preguntan por un subnivel o por un nivel entero, y si por orbitales o electrones.',
        pasos: [p('Usa la tabla para subniveles y la fórmula para niveles.', '¿Qué relación hay entre orbitales y electrones?', 'Los electrones son el doble: caben 2 en cada orbital.')],
        truco: 'Subraya «orbitales» o «electrones». El doble o la mitad es la trampa.' },
      'qu14-5': { piden: 'El dibujo correcto de casillas y flechas.', f: 'hund-pauli', metodo: 'Escribe la configuración. Después, una flecha por casilla y luego las segundas.',
        pasos: [p('Cuenta los electrones de cada subnivel y dibújalos tú antes de mirar.', '¿Y si es un ion?', 'Quita primero los 4s. Después dibuja.')],
        truco: 'Tacha las opciones con una casilla vacía al lado de una pareja.' },
      'qu14-6': { piden: 'Cuántos electrones están solos en su casilla.', f: 'hund-pauli', metodo: 'Mira solo el subnivel incompleto y reparte: primero uno en cada casilla.',
        pasos: [p('Dibuja las casillas y cuenta las de una sola flecha.', '¿Los subniveles llenos cuentan?', 'No. Ahí todos están en pareja.')],
        truco: 'Con más de la mitad lleno, los solos son los que faltan para llenarlo.' },
      'qu14-7': { piden: 'Cómo queda un metal al perder electrones.', f: 'configuracion-iones', metodo: 'Salen primero los del nivel más alto: el 4s antes que el 3d.',
        pasos: [p('Quita los 4s y, si faltan, sigue con los 3d.', '¿Por qué no salen primero los 3d?', 'Los 4s están más lejos del núcleo, y por eso se van antes.')],
        truco: 'Si una opción de ion todavía tiene 4s, casi siempre está mal.' },
      'qu14-8': { piden: 'Los cuatro números del último electrón que entró.', f: 'numeros-cuanticos', metodo: 'El último subnivel da los dos primeros números. La casilla da el tercero y la flecha, el cuarto.',
        pasos: [p('Escribe el último subnivel y dibuja sus casillas.', '¿Cómo numero las casillas?', T`De izquierda a derecha, desde $-l$ hasta $+l$. En d: $-2, -1, 0, +1, +2$.`)],
        truco: 'Tacha primero las opciones imposibles: el segundo número debe ser menor que el primero.' },
      'qu14-9': { piden: 'Si un imán atrae al átomo.', f: 'magnetismo', metodo: 'Cuenta los electrones solos. Con uno o más, paramagnético. Con ninguno, diamagnético.',
        pasos: [p('Dibuja el subnivel incompleto.', '¿Sirve mirar si Z es par?', 'No siempre. Con Z impar seguro hay uno solo. Con Z par hay que dibujar.')],
        truco: 'Si todos los subniveles están llenos, es diamagnético. No dibujes nada.' },
      'qu14-10': { piden: 'La configuración corta, con el gas noble.', f: 'orden-de-llenado', metodo: 'Busca el gas noble anterior. Réstalo de Z y reparte lo que falta.',
        pasos: [p('Escribe el gas noble y sigue desde el s del nivel que toca.', '¿Con qué subnivel empiezo?', 'Después del neón, 3s. Después del argón, 4s. Después del kriptón, 5s.')],
        truco: 'He 2, Ne 10, Ar 18, Kr 36, Xe 54. Apréndelos: ahorran medio problema.' },
      'qu14-11': { piden: 'Tres respuestas juntas: configuración, electrones solos y magnetismo.', f: 'magnetismo', metodo: 'Ve en orden. Cada parte sale de la anterior.',
        pasos: [p('Configuración, casillas y magnetismo.', '¿Puedo descartar antes de terminar?', 'Sí. Con la configuración bien hecha ya se caen varias opciones.')],
        truco: 'Busca opciones que se contradigan: «0 desapareados y paramagnético» es imposible.' },
      'qu14-12': { piden: 'La configuración o los electrones solos del cromo o el cobre.', f: 'excepciones-cr-cu', metodo: 'En estos dos, un electrón del 4s pasa al 3d.',
        pasos: [p('Escribe la excepción y, si es ion, quita primero el 4s.', '¿Por qué pasa el electrón?', 'El 3d a la mitad o lleno tiene menos energía.')],
        truco: 'Si ves Z = 24 o Z = 29, piensa en la excepción antes de escribir.' },
      'qu14-13': { piden: 'Qué elemento es, a partir del último electrón.', f: 'numeros-cuanticos', metodo: 'Los dos primeros números dan el subnivel. Los otros dicen cuántos electrones hay en él.',
        pasos: [p('Reconstruye el subnivel, cuenta y suma todos los electrones.', '¿Cómo sé cuántos hay?', 'Con flecha arriba, cuenta las casillas hasta ahí. Con flecha abajo, suma además una vuelta completa.')],
        truco: 'Es el mismo dibujo de siempre, leído al revés.' },
      'qu14-14': { piden: 'Cuántos electrones cumplen una condición.', f: 'numeros-cuanticos', metodo: 'Traduce la condición: n es el nivel, l el subnivel, el tercero la casilla y el cuarto la flecha.',
        pasos: [p('Escribe la configuración y suma solo los que cumplen.', '¿Qué electrones tienen el tercero igual a 0?', 'Todos los s y, en cada p o d, los de la casilla del medio.')],
        truco: 'El 3d es del nivel 3 aunque se llene después del 4s.' },
      'qu14-15': { piden: 'Qué elemento tiene ese dibujo de casillas.', f: 'hund-pauli', metodo: 'Cuenta las flechas. Si hay un gas noble al inicio, suma sus electrones.',
        pasos: [p('Suma todos los electrones: ese número es Z.', '¿Por qué los electrones dan Z?', 'El átomo es neutro: tiene tantos electrones como protones.')],
        truco: 'Fíjate si el dibujo muestra todos los electrones o solo los que siguen al gas noble.' },
      'qu14-17': { piden: 'Qué regla rompe un dibujo mal hecho.', f: 'hund-pauli', metodo: 'Revisa en orden: ¿se saltó un subnivel?, ¿hay dos flechas iguales juntas?, ¿hay parejas y casillas vacías?',
        pasos: [p('Compara el dibujo con el correcto.', '¿Qué dice cada regla?', 'Aufbau: llena de menor a mayor energía. Pauli: dos juntos van al revés. Hund: primero uno por casilla.')],
        truco: 'Dos flechas iguales en una casilla, Pauli. Pareja junto a un hueco, Hund. Subnivel saltado, Aufbau.' }
    }
  });
})(window);
