/* Temario de Matemática · Rumbo
 * ÚNICO archivo de configuración del temario de Matemática. Cuando la EPN o la USFQ publiquen guías nuevas,
 * se cambia solo este archivo (sin tocar app.js ni data-mat.js):
 *  - Cada subtema lleva su etiqueta: "EPN", "PAA" o "AMBOS". El objetivo del estudiante (EPN, USFQ o Ambos)
 *    decide qué subtemas entran en su ruta y en qué orden.
 *  - Para quitar un subtema: bórralo de "temas". Para agregar uno: agrégalo con un id nuevo; si data-mat.js
 *    todavía no tiene su contenido, la app lo muestra como "contenido en preparación".
 *  - "activar" enciende o apaga partes opcionales (por ejemplo, fórmulas de suma y ángulo doble).
 *  - Formato de los simulacros, umbrales, días de repaso y reglas de los repasos (bloque "repaso") también se cambian aquí.
 * Es un objeto JSON dentro de un .js para que funcione abriendo index.html sin internet ni servidor.
 */
window.RUMBO_TEMARIO_MAT = {
  "version": "EPN 2027-A · PAA (USFQ)",
  "fuentes": [
    "Escuela Politécnica Nacional: Guía de estudio para el examen de admisión a carreras de tercer nivel 2027-A (propósito: evaluar el razonamiento algebraico, geométrico y trigonométrico).",
    "College Board: guía de estudio y prueba de práctica de la Prueba de Aptitud Académica (PAA), la que usa la USFQ."
  ],
  "bibliografia": [
    "Stewart, J., Redlin, L. y Watson, S. Precálculo: matemáticas para el cálculo (6.ª ed.). Cengage.",
    "Moise, E. y Downs, F. Geometría moderna. Addison-Wesley.",
    "Lehmann, C. Geometría analítica. Limusa."
  ],
  "nota": "Todos los ejercicios son originales, en el estilo de esa bibliografía. No se copian enunciados de libros ni de pruebas oficiales.",
  "objetivos": {
    "EPN": "Examen de admisión de la EPN",
    "USFQ": "PAA de la USFQ (razonamiento matemático)",
    "AMBOS": "EPN y USFQ"
  },
  "objetivoPorDefecto": "AMBOS",
  "examenes": {
    "EPN": { "nombre": "Simulacro EPN · Matemática", "modalidad": "Digital, presencial, opción múltiple", "preguntas": 30, "minutos": 90, "opciones": 4, "puntajeTotal": 1000, "calculadora": false,
      "nota": "30 preguntas en 90 minutos: Lineamientos de admisión, Resolución CD-043-2026, y guía 2027-A. Ningún documento menciona la calculadora: solo se lleva identificación, comprobante y lápiz o esferográfico. Matemática es habilitante: solo quien la aprueba rinde Física, Química y Lenguaje." },
    "PAA": { "nombre": "Simulacro PAA · Matemáticas", "secciones": [ { "preguntas": 55, "minutos": 60 } ], "opciones": 4, "calculadora": false,
      "cuadricula": { "columnas": 4, "porSeccion": 10 }, "puntoDecimal": true,
      "nota": "Prueba de práctica del College Board: 55 ejercicios en 60 minutos; del 1 al 45 con 4 opciones (A–D) y del 46 al 55 con respuesta en una cuadrícula de 4 columnas. La guía dice que no hay descuento y que no hace falta calculadora. (La versión anterior tenía 2 × 25 preguntas y 5 opciones.)" }
  },
  "opcionesPorEstilo": { "EPN": 4, "PAA": 4, "AMBOS": 4 },
  "umbrales": {
    "teoria": 60,
    "dominio": 85,
    "pruebaSubtema": 80,
    "exoneracion": 85,
    "certezaAlta": 4,
    "reintentoHoras": 24
  },
  "repasoDias": [1, 3, 7, 14, 30, 60],
  "repaso": {
    "_nota": "Repasos versión 2 (repaso.js). Los días de arriba son los pasos; después de 60 días, mantenimiento cada «mantenimientoDias». Con fecha de examen, ningún repaso cae después: los que caerían después se adelantan a «repasoFinal» (entre 7 y 3 días antes).",
    "mantenimientoDias": 60,
    "consolidadoEnPaso": 4,
    "repasoFinal": [3, 7],
    "subtemasPorSesion": 6,
    "preguntasPorSubtema": 2,
    "minSubtemasMezclados": 3,
    "reaprenderEnSesion": true,
    "mezcla": { "preguntas": 12, "minSubtemas": 4, "cadaDias": 14, "avisarDiasAntes": 28 }
  },
  "diagnostico": {
    "minutosMax": 75,
    "itemsMaximos": 35,
    "itemsPorSubtema": 3,
    "nivelInicial": "E",
    "niveles": [
      { "id": "B", "nombre": "Bases", "temas": ["mt01", "mt02", "mt03", "mt04", "mt05"], "prueba": ["mt02", "mt03", "mt04"] },
      { "id": "A", "nombre": "Aritmética y datos", "temas": ["mt11", "mt12", "mt13", "mt14", "mt15", "mt16", "mt17", "mt71", "mt72", "mt73"], "prueba": ["mt13", "mt15", "mt14"] },
      { "id": "E", "nombre": "Álgebra elemental", "temas": ["mt21", "mt23", "mt25", "mt31", "mt32"], "prueba": ["mt31", "mt23", "mt32"] },
      { "id": "I", "nombre": "Álgebra intermedia y funciones", "temas": ["mt22", "mt24", "mt33", "mt34", "mt35", "mt36", "mt41", "mt42", "mt43"], "prueba": ["mt33", "mt35", "mt41"] },
      { "id": "G", "nombre": "Geometría", "temas": ["mt51", "mt52", "mt53", "mt54", "mt55", "mt56", "mt57", "mt58", "mt59", "mt510"], "prueba": ["mt53", "mt55", "mt57"] },
      { "id": "T", "nombre": "Trigonometría y geometría analítica", "temas": ["mt61", "mt62", "mt63", "mt64", "mt65", "mt66"], "prueba": ["mt62", "mt65", "mt64"] }
    ]
  },
  "activar": {
    "identidadesSumaYAnguloDoble": false
  },
  "explicaciones": {
    "nota": "Orden de las explicaciones en formato 2: 'general' (método y luego números concretos) o 'concreto' (números concretos y luego el método). Una explicación puede forzar 'concreto' cuando el cálculo con el método no se hace de cabeza.",
    "orden": "concreto"
  },
  "escalera": {
    "nota": "Escalera de refuerzo (mat-escalera.js). Valores iniciales: se ajustan aquí cuando haya datos reales. Diseño aprobado en la Fase 3 (10-12-2026).",
    "fallosParaLeccion": [2, 4],
    "ejerciciosTrasLeccion": 3,
    "aciertosMinimosTrasLeccion": 2,
    "temasPreviosMax": 2,
    "preguntasPorTemaPrevio": 3,
    "aciertosMinimosTemaPrevio": 2,
    "repasoSeguidosParaLograr": 2,
    "repasoMaxEjercicios": 4,
    "repasosParaDominar": 2,
    "conFechaExamen": { "fraccion": 0.15, "minDias": 1, "maxDias": 7, "ultimoDiaAntesDelExamen": 1 },
    "sinFechaExamen": [2, 5],
    "maxSeguidosMismoSubtema": 8,
    "temasPreviosNota": "Cambios al mapa de prereq solo para la escalera: 3.6 usa 3.1 y 1.1 (sus ecuaciones no necesitan inecuaciones); 1.5 suma 0.3 (decimales); N2 no baja a temas previos.",
    "temasPrevios": { "mt36": ["mt31", "mt11"], "mt15": ["mt13", "mt03"] },
    "sinNivel3": ["mt80"]
  },
  "compartidoConFisica": {
    "nota": "Si se aprueba uno, queda aprobado el otro. Los de un solo sentido: el subtema de Matemática es más amplio que la herramienta de Física.",
    "ambos": { "mt15": "f02", "mt62": "f05" },
    "deMatematicaAFisica": { "mt31": "f01", "mt14": "f03" }
  },
  "fueraDeAlcance": ["cálculo (límites, derivadas, integrales)", "logaritmos", "números complejos", "matrices y determinantes", "series y sumatorias", "ecuaciones trigonométricas", "funciones trigonométricas inversas", "gráficas de funciones trigonométricas", "cónicas distintas de la circunferencia", "vectores", "estadística inferencial", "aptitud espacial abstracta (estaba en el examen EPN 2024, no en la guía 2027-A)"],
  "niveles": [
    { "id": "n0", "nombre": "Nivel 0 · Bases", "base": true,
      "desc": "Solo se habilita si el diagnóstico lo pide, sin importar qué tan básico sea. Cada tema se puede saltar con su test.",
      "temas": [
        { "id": "mt01", "codigo": "0.1", "titulo": "Operaciones con números naturales y división larga", "etiqueta": "AMBOS", "prereq": [], "minutos": 40 },
        { "id": "mt02", "codigo": "0.2", "titulo": "Jerarquía de operaciones y signos de agrupación", "etiqueta": "AMBOS", "prereq": ["mt01"], "minutos": 35 },
        { "id": "mt03", "codigo": "0.3", "titulo": "Fracciones y decimales desde cero", "etiqueta": "AMBOS", "prereq": ["mt01"], "minutos": 45 },
        { "id": "mt04", "codigo": "0.4", "titulo": "Prealgebra: lenguaje algebraico, valor numérico y ecuaciones de un paso", "etiqueta": "AMBOS", "prereq": ["mt02", "mt03"], "minutos": 40 },
        { "id": "mt05", "codigo": "0.5", "titulo": "Plano cartesiano, ángulos, perímetro y área básicos", "etiqueta": "AMBOS", "prereq": ["mt01"], "minutos": 40 }
      ] },
    { "id": "u1", "nombre": "Unidad 1 · Números y aritmética", "desc": "Enteros, teoría de números, racionales, reales, proporciones y porcentajes, conjuntos y conteo.",
      "temas": [
        { "id": "mt11", "codigo": "1.1", "titulo": "Números enteros: operaciones, recta numérica y valor absoluto", "etiqueta": "AMBOS", "prereq": ["mt02"], "minutos": 45 },
        { "id": "mt12", "codigo": "1.2", "titulo": "Teoría de números: factores, múltiplos, primos, MCD y mcm", "etiqueta": "PAA", "notaEtiqueta": "PAA, base para EPN", "prereq": ["mt01"], "minutos": 45 },
        { "id": "mt13", "codigo": "1.3", "titulo": "Números racionales: fracciones, fracciones compuestas y decimales", "etiqueta": "AMBOS", "prereq": ["mt03", "mt11", "mt12"], "minutos": 55 },
        { "id": "mt14", "codigo": "1.4", "titulo": "Números reales: exponentes, radicales, racionalización y notación científica", "etiqueta": "AMBOS", "prereq": ["mt13"], "minutos": 65 },
        { "id": "mt15", "codigo": "1.5", "titulo": "Razones, proporciones, porcentajes y variación", "etiqueta": "PAA", "prereq": ["mt13"], "minutos": 55 },
        { "id": "mt16", "codigo": "1.6", "titulo": "Conjuntos y diagramas de Venn", "etiqueta": "PAA", "prereq": ["mt11"], "minutos": 45 },
        { "id": "mt17", "codigo": "1.7", "titulo": "Conteo: principio multiplicativo, listas y diagramas de árbol", "etiqueta": "PAA", "prereq": ["mt01"], "minutos": 40 }
      ] },
    { "id": "u2", "nombre": "Unidad 2 · Expresiones algebraicas", "desc": "Lenguaje algebraico, polinomios, factorización, fracciones algebraicas y patrones.",
      "temas": [
        { "id": "mt21", "codigo": "2.1", "titulo": "Lenguaje algebraico y operaciones definidas", "etiqueta": "PAA", "prereq": ["mt04", "mt11"], "minutos": 45 },
        { "id": "mt22", "codigo": "2.2", "titulo": "Polinomios: operaciones, productos notables, división y Ruffini", "etiqueta": "AMBOS", "notaEtiqueta": "AMBOS · residuo y Ruffini solo EPN", "prereq": ["mt21", "mt14"], "minutos": 65 },
        { "id": "mt23", "codigo": "2.3", "titulo": "Factorización", "etiqueta": "AMBOS", "prereq": ["mt22"], "minutos": 65 },
        { "id": "mt24", "codigo": "2.4", "titulo": "Fracciones algebraicas", "etiqueta": "EPN", "prereq": ["mt23", "mt13"], "minutos": 60 },
        { "id": "mt25", "codigo": "2.5", "titulo": "Patrones y sucesiones simples", "etiqueta": "PAA", "prereq": ["mt21"], "minutos": 35 }
      ] },
    { "id": "u3", "nombre": "Unidad 3 · Ecuaciones e inecuaciones", "desc": "Primer grado, sistemas, segundo grado, racionales y con radicales, inecuaciones y valor absoluto.",
      "temas": [
        { "id": "mt31", "codigo": "3.1", "titulo": "Ecuaciones de primer grado y problemas de planteamiento", "etiqueta": "AMBOS", "prereq": ["mt21", "mt13"], "minutos": 60 },
        { "id": "mt32", "codigo": "3.2", "titulo": "Sistemas de ecuaciones lineales 2×2 y 3×3", "etiqueta": "AMBOS", "notaEtiqueta": "2×2 AMBOS · 3×3 EPN", "prereq": ["mt31"], "minutos": 65 },
        { "id": "mt33", "codigo": "3.3", "titulo": "Ecuaciones de segundo grado", "etiqueta": "AMBOS", "prereq": ["mt23", "mt14"], "minutos": 65 },
        { "id": "mt34", "codigo": "3.4", "titulo": "Ecuaciones racionales y con radicales", "etiqueta": "PAA", "prereq": ["mt33", "mt24"], "minutos": 50 },
        { "id": "mt35", "codigo": "3.5", "titulo": "Inecuaciones lineales, cuadráticas y racionales", "etiqueta": "EPN", "notaEtiqueta": "EPN · las lineales también PAA", "prereq": ["mt31", "mt23"], "minutos": 65 },
        { "id": "mt36", "codigo": "3.6", "titulo": "Valor absoluto: ecuaciones e inecuaciones", "etiqueta": "AMBOS", "prereq": ["mt35", "mt11"], "minutos": 50 }
      ] },
    { "id": "u4", "nombre": "Unidad 4 · Funciones", "desc": "Concepto, notación, dominio y recorrido; gráficas y transformaciones; modelos lineales, cuadráticos y exponenciales.",
      "temas": [
        { "id": "mt41", "codigo": "4.1", "titulo": "Concepto de función, notación f(x), dominio y recorrido", "etiqueta": "PAA", "prereq": ["mt31"], "minutos": 50 },
        { "id": "mt42", "codigo": "4.2", "titulo": "Gráficas y transformaciones", "etiqueta": "PAA", "prereq": ["mt41", "mt05"], "minutos": 50 },
        { "id": "mt43", "codigo": "4.3", "titulo": "Funciones lineal y cuadrática como modelos", "etiqueta": "PAA", "prereq": ["mt42", "mt33"], "minutos": 55 },
        { "id": "mt44", "codigo": "4.4", "titulo": "Función exponencial, razón de cambio y operaciones con funciones", "etiqueta": "PAA", "prereq": ["mt41", "mt14"], "minutos": 55 }
      ] },
    { "id": "u5", "nombre": "Unidad 5 · Geometría plana", "desc": "Axiomas, ángulos, paralelas, congruencia, semejanza y Pitágoras, polígonos, círculo, sólidos y transformaciones.",
      "temas": [
        { "id": "mt51", "codigo": "5.1", "titulo": "Punto, recta y distancia: postulado de la regla", "etiqueta": "EPN", "prereq": ["mt05", "mt11"], "minutos": 45 },
        { "id": "mt52", "codigo": "5.2", "titulo": "Ángulos: par lineal, opuestos por el vértice, complementarios y suplementarios", "etiqueta": "AMBOS", "prereq": ["mt51"], "minutos": 45 },
        { "id": "mt53", "codigo": "5.3", "titulo": "Paralelismo y suma de ángulos del triángulo", "etiqueta": "AMBOS", "prereq": ["mt52"], "minutos": 55 },
        { "id": "mt54", "codigo": "5.4", "titulo": "Congruencia de triángulos y demostraciones en dos columnas", "etiqueta": "EPN", "notaEtiqueta": "EPN · congruencia básica también PAA", "prereq": ["mt53"], "minutos": 65 },
        { "id": "mt55", "codigo": "5.5", "titulo": "Semejanza, teorema de Tales y teorema de Pitágoras", "etiqueta": "AMBOS", "prereq": ["mt54", "mt15", "mt14"], "minutos": 70 },
        { "id": "mt56", "codigo": "5.6", "titulo": "Desigualdad triangular y triángulos especiales", "etiqueta": "PAA", "prereq": ["mt55"], "minutos": 45 },
        { "id": "mt57", "codigo": "5.7", "titulo": "Polígonos: ángulos, perímetros, áreas y áreas sombreadas", "etiqueta": "PAA", "prereq": ["mt53", "mt05"], "minutos": 55 },
        { "id": "mt58", "codigo": "5.8", "titulo": "Círculo: arcos, longitud y área", "etiqueta": "PAA", "prereq": ["mt57"], "minutos": 45 },
        { "id": "mt59", "codigo": "5.9", "titulo": "Sólidos: volumen y área de superficie", "etiqueta": "PAA", "prereq": ["mt57", "mt58"], "minutos": 40 },
        { "id": "mt510", "codigo": "5.10", "titulo": "Transformaciones geométricas y sentido espacial", "etiqueta": "PAA", "prereq": ["mt05", "mt52"], "minutos": 40 }
      ] },
    { "id": "u6", "nombre": "Unidad 6 · Trigonometría y geometría analítica", "desc": "Ángulos y círculo unitario, razones, identidades, leyes de senos y cosenos, rectas y circunferencia.",
      "temas": [
        { "id": "mt61", "codigo": "6.1", "titulo": "Ángulos en grados y radianes, valores notables y círculo unitario", "etiqueta": "EPN", "prereq": ["mt56"], "minutos": 55 },
        { "id": "mt62", "codigo": "6.2", "titulo": "Razones trigonométricas y triángulos rectángulos", "etiqueta": "EPN", "prereq": ["mt55", "mt61"], "minutos": 60 },
        { "id": "mt63", "codigo": "6.3", "titulo": "Identidades trigonométricas fundamentales", "etiqueta": "EPN", "prereq": ["mt62", "mt24"], "minutos": 55 },
        { "id": "mt64", "codigo": "6.4", "titulo": "Ley de senos (caso ambiguo) y ley de cosenos", "etiqueta": "EPN", "prereq": ["mt62", "mt55"], "minutos": 60 },
        { "id": "mt65", "codigo": "6.5", "titulo": "Rectas en el plano", "etiqueta": "AMBOS", "notaEtiqueta": "AMBOS · distancia de un punto a una recta solo EPN", "prereq": ["mt31", "mt32", "mt05"], "minutos": 60 },
        { "id": "mt66", "codigo": "6.6", "titulo": "Circunferencia: ecuación ordinaria y general", "etiqueta": "EPN", "prereq": ["mt65", "mt33"], "minutos": 55 }
      ] },
    { "id": "u7", "nombre": "Unidad 7 · Estadística y probabilidad", "desc": "Tablas y gráficos, media, mediana y moda, dispersión y muestras, permutaciones y combinaciones, probabilidad simple y condicional.",
      "temas": [
        { "id": "mt71", "codigo": "7.1", "titulo": "Lectura de tablas y gráficos", "etiqueta": "PAA", "prereq": ["mt15"], "minutos": 35 },
        { "id": "mt72", "codigo": "7.2", "titulo": "Media, mediana y moda", "etiqueta": "PAA", "prereq": ["mt13"], "minutos": 35 },
        { "id": "mt73", "codigo": "7.3", "titulo": "Probabilidad de un evento simple", "etiqueta": "PAA", "prereq": ["mt13", "mt17"], "minutos": 35 },
        { "id": "mt74", "codigo": "7.4", "titulo": "Dispersión, población y muestra", "etiqueta": "PAA", "prereq": ["mt72", "mt15"], "minutos": 45 },
        { "id": "mt75", "codigo": "7.5", "titulo": "Permutaciones y combinaciones", "etiqueta": "PAA", "prereq": ["mt17"], "minutos": 45 },
        { "id": "mt76", "codigo": "7.6", "titulo": "Probabilidad condicional y eventos seguidos", "etiqueta": "PAA", "prereq": ["mt73"], "minutos": 50 }
      ] },
    { "id": "n2", "nombre": "Nivel 2 · Integración tipo examen", "desc": "Problemas que combinan unidades y simulacros con el formato y el tiempo reales de la EPN y de la PAA.",
      "temas": [
        { "id": "mt80", "codigo": "N2", "titulo": "Problemas combinados tipo examen", "etiqueta": "AMBOS", "prereq": ["mt55", "mt62", "mt33", "mt35", "mt43", "mt32"], "minutos": 90 }
      ] }
  ]
};
