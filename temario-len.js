/* Temario de Verbal y Lenguaje · Rumbo — ÚNICO archivo de configuración (modelo: temario-mat.js y temario-qui.js).
   Para actualizar el temario o el formato de un examen, edita solo este archivo.
   - Cada subtema lleva su etiqueta: "EPN", "PAA" o "AMBOS". "tambien" marca un subtema de un examen que también
     sirve para el otro: cuenta como parte de los dos objetivos.
   - Un tema con "activo": false no existe para la app (ni ruta, ni simulacros, ni diagnóstico). Los del nivel
     "ext" están desactivados por defecto: se encienden con "activo": true si una guía nueva los incluye.
   - "activar" enciende partes sueltas de un subtema.
   El formato de los exámenes (preguntas, minutos y opciones) también se cambia aquí. */
window.RUMBO_TEMARIO_LEN = {
  "version": "EPN 2027-A · PAA (USFQ)",
  "fuentes": [
    "Escuela Politécnica Nacional: Guía de estudio 2027-A y Lineamientos para la admisión a las carreras de tercer nivel (Res. CD-043-2026): 20 preguntas de Lenguaje en 40 minutos, 4 opciones, sin descuento. Propósito del examen de Lenguaje: evaluar comprensión lectora, pensamiento crítico y capacidad de argumentación.",
    "College Board: Guía de estudio de la PAA, prueba de práctica y manual del examinador (2024): Lectura, 45 preguntas en 50 minutos; Redacción, 25 en 30 minutos; 4 opciones, sin descuento. La USFQ pide la PAA; su página no publica esta tabla."
  ],
  "bibliografia": [
    "Rubio, Dueñas, García y Garzón. Competencias lingüísticas: una propuesta para su desarrollo en la educación superior. Uniminuto, 2019.",
    "Copi, I., Cohen, C. y McMahon, K. Introducción a la lógica. Pearson. (Clasificación de argumentos y falacias.)",
    "RAE y ASALE. Ortografía de la lengua española (2010), Nueva gramática de la lengua española (2009) y Diccionario panhispánico de dudas (2005). La Academia Ecuatoriana de la Lengua forma parte de ASALE."
  ],
  "nota": "Todos los textos y preguntas son originales, escritos para Rumbo, o de dominio público con su autor. No se copian lecturas ni preguntas de exámenes, libros ni pruebas protegidas.",
  "objetivos": { "EPN": "Lenguaje del examen de admisión de la EPN", "USFQ": "Lectura y Redacción de la PAA (USFQ)", "AMBOS": "Los dos exámenes" },
  "objetivoPorDefecto": "AMBOS",
  "examenes": {
    "EPN": {
      "nombre": "Simulacro EPN · Lenguaje",
      "modalidad": "Digital, presencial, opción múltiple",
      "preguntas": 20,
      "minutos": 40,
      "opciones": 4,
      "descuento": 0,
      "requiereAprobarMatematica": true,
      "distribucion": { "lectura": 10, "razonamiento": 5, "escritura": 5 },
      "nota": "20 preguntas en 40 minutos (Lineamientos, Res. CD-043-2026, y Guía 2027-A). Con discapacidad acreditada, la EPN da 50 % más de tiempo. La EPN no publica cuántas preguntas hay de cada unidad: «distribucion» es una estimación de Rumbo."
    },
    "PAA_LECTURA": {
      "nombre": "Simulacro PAA · Lectura",
      "secciones": [{ "preguntas": 45, "minutos": 50 }],
      "opciones": 4,
      "lecturas": [
        { "tipo": "narrativo", "preguntas": 11 },
        { "tipo": "medio", "preguntas": 7 },
        { "tipo": "grafico", "preguntas": 7 },
        { "tipo": "poema", "preguntas": 7 },
        { "tipo": "par", "preguntas": 7 }
      ],
      "relleno": ["medio", "corto"],
      "nota": "45 preguntas en 50 minutos (College Board). El tipo de lecturas sigue la prueba de práctica oficial: un relato, un texto de ciencias, uno con gráfico, un poema y dos textos relacionados. Las que faltan hasta 45 salen de otro texto."
    },
    "PAA_REDACCION": {
      "nombre": "Simulacro PAA · Redacción",
      "secciones": [{ "preguntas": 25, "minutos": 30 }],
      "opciones": 4,
      "segmentos": 4,
      "nota": "25 preguntas en 30 minutos sobre 4 textos con oraciones numeradas (College Board)."
    },
    "PAA": { "descuento": 0, "notaDescuento": "La PAA vigente no resta puntos por las respuestas incorrectas: responde todas." }
  },
  "opcionesPorEstilo": { "EPN": 4, "PAA": 4 },
  "umbrales": { "teoria": 60, "dominio": 85, "pruebaSubtema": 80, "exoneracion": 85, "certezaAlta": 4, "reintentoHoras": 24 },
  "repasoDias": [1, 3, 7, 14, 30, 60],
  "repaso": {
    "_nota": "Repasos versión 2 (repaso.js), igual que en Matemática: después de 60 días, mantenimiento; con fecha de examen, ningún repaso cae después de ella.",
    "mantenimientoDias": 60,
    "consolidadoEnPaso": 4,
    "repasoFinal": [3, 7],
    "subtemasPorSesion": 6,
    "preguntasPorSubtema": 2,
    "minSubtemasMezclados": 3,
    "reaprenderEnSesion": true,
    "mezcla": { "preguntas": 10, "minSubtemas": 4, "cadaDias": 14, "avisarDiasAntes": 28 }
  },
  "escalera": {
    "_nota": "Escalera de refuerzo (mat-escalera.js), con los mismos valores que Matemática: corrección, lección completa, tema base y repaso días después.",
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
    "sinNivel3": ["ln91"]
  },
  "tarjetasDias": [1, 3, 7, 14, 30, 60],
  "lectura": {
    "caracteresPorLinea": 58,
    "numerarCada": 5,
    "longitudes": { "corto": [100, 200], "medio": [300, 500], "largo": [600, 800], "par": [200, 300] },
    "legibilidad": "Fernández-Huerta (1959) e INFLESZ (Barrio-Cantalejo y otros, 2008)",
    "velocidad": {
      "bandas": [[0, 130, "lenta"], [130, 200, "en desarrollo"], [200, 280, "adecuada"], [280, 9999, "rápida"]],
      "referencia": "Referencia orientativa: en adultos, la lectura silenciosa de no ficción ronda las 240 palabras por minuto (Brysbaert, 2019, estudios en inglés). Sin comprensión, la velocidad no sirve: se mide junto con los aciertos."
    }
  },
  "diagnostico": {
    "minutosMax": 70,
    "itemsMaximos": 54,
    "itemsPorSubtema": 3,
    "dificultadInicial": 2,
    "nota": "Adaptativo con el mismo algoritmo que Química (qui-diag.js): empieza en dificultad media, sube si aciertas y baja si fallas; si un subtema sale mal, revisa lo que necesita (también las bases del Nivel 0). «estilo»: tipo del 1.º y 2.º ítem de cada subtema (concepto = literal o identificación; problema = inferencial o corrección; pasos = crítico o aplicación). «prueba»: subtemas que se evalúan primero; si se dominan, sus prerrequisitos se dan por probables.",
    "partes": [
      { "id": "A", "nombre": "Parte A · Bases", "inspiracion": "PROLEC-SE-R (Cuetos y otros)", "temas": ["ln01", "ln02", "ln03", "ln04", "ln05"], "soloSiHaceFalta": true, "estilo": ["concepto", "problema"] },
      { "id": "B", "nombre": "Parte B · Comprensión lectora", "inspiracion": "PISA, CompLEC (Llorens y otros, 2011) y ECOMPLEC (León y otros)", "temas": ["ln21", "ln22", "ln23", "ln24", "ln25", "ln26"], "prueba": ["ln24", "ln26"], "textos": [3, 4], "estilo": ["concepto", "problema"] },
      { "id": "C", "nombre": "Parte C · Razonamiento y argumentación", "inspiracion": "Watson-Glaser, Cornell Critical Thinking Test (nivel X) y CCTST", "temas": ["ln11", "ln12", "ln13", "ln27", "ln32"], "prueba": ["ln27", "ln32"], "estilo": ["problema", "pasos"] },
      { "id": "D", "nombre": "Parte D · Escritura indirecta", "inspiracion": "Comunicación escrita de la guía de la EPN", "temas": ["ln31", "ln33", "ln34", "ln35", "ln36"], "prueba": ["ln34", "ln35"], "estilo": ["concepto", "problema"] }
    ],
    "niveles": { "literal": ["ln21", "ln22"], "inferencial": ["ln23", "ln24", "ln25"], "critico": ["ln26", "ln27"] }
  },
  "activar": {
    "subrayarEnSimulacros": false,
    "resaltarVocabularioEnSimulacros": false
  },
  "compartido": "La comprensión de enunciados se refuerza en Matemática, Física y Química: los errores que marques allí como «Leí mal el enunciado» aparecen aquí, y el subtema 2.1 incluye enunciados de problemas.",
  "fueraDeAlcance": [
    "historia de la literatura (autores, movimientos y géneros para memorizar)",
    "análisis sintáctico formal más allá de lo que necesita la concordancia",
    "morfología y fonética",
    "redacción de ensayos largos",
    "oratoria",
    "inglés"
  ],
  "niveles": [
    { "id": "n0", "nombre": "Nivel 0 · Bases", "base": true, "desc": "Solo se habilita si el diagnóstico lo pide. Cada tema se puede saltar con su test.", "temas": [
      { "id": "ln01", "codigo": "0.1", "titulo": "Fluidez lectora: leer y responder preguntas literales", "etiqueta": "AMBOS", "prereq": [], "minutos": 35 },
      { "id": "ln02", "codigo": "0.2", "titulo": "Vocabulario básico: contexto, familias de palabras, prefijos y sufijos", "etiqueta": "AMBOS", "prereq": [], "minutos": 40 },
      { "id": "ln03", "codigo": "0.3", "titulo": "La oración: sujeto, predicado y verbo conjugado", "etiqueta": "AMBOS", "prereq": [], "minutos": 40 },
      { "id": "ln04", "codigo": "0.4", "titulo": "Categorías gramaticales básicas", "etiqueta": "AMBOS", "prereq": ["ln03"], "minutos": 40 },
      { "id": "ln05", "codigo": "0.5", "titulo": "Signos básicos: punto, coma enumerativa, ¿? ¡! y mayúsculas", "etiqueta": "AMBOS", "prereq": [], "minutos": 30 }
    ] },
    { "id": "u1", "nombre": "Unidad 1 · Comunicación y pensamiento lógico", "desc": "La comunicación, la razón y el pensamiento lógico, y los juicios propios.", "temas": [
      { "id": "ln11", "codigo": "1.1", "titulo": "La comunicación: elementos y funciones del lenguaje", "etiqueta": "EPN", "prereq": [], "minutos": 35 },
      { "id": "ln12", "codigo": "1.2", "titulo": "La razón y el pensamiento lógico: premisas, deducción, silogismos y condicionales", "etiqueta": "EPN", "tambien": "PAA", "nota": "La deducción también sirve para la PAA.", "prereq": [], "minutos": 75 },
      { "id": "ln13", "codigo": "1.3", "titulo": "Análisis, interpretación y juicios de valor propios", "etiqueta": "EPN", "prereq": [], "minutos": 50, "escritura": "postura" }
    ] },
    { "id": "u2", "nombre": "Unidad 2 · Lectura e interpretación de textos", "desc": "Comprensión literal, inferencial y crítica, con textos de distinto tipo y longitud.", "temas": [
      { "id": "ln21", "codigo": "2.1", "titulo": "Comprensión literal: localizar, secuenciar y parafrasear", "etiqueta": "AMBOS", "prereq": ["ln01"], "minutos": 45 },
      { "id": "ln22", "codigo": "2.2", "titulo": "Vocabulario en contexto: polisemia y sentido figurado", "etiqueta": "AMBOS", "prereq": ["ln02"], "minutos": 45 },
      { "id": "ln23", "codigo": "2.3", "titulo": "Tema, idea principal, ideas secundarias, título y resumen", "etiqueta": "AMBOS", "prereq": ["ln21"], "minutos": 50 },
      { "id": "ln24", "codigo": "2.4", "titulo": "Inferencias: propósito, tono, supuestos, conclusiones, causa y efecto", "etiqueta": "AMBOS", "prereq": ["ln21", "ln23"], "minutos": 60 },
      { "id": "ln25", "codigo": "2.5", "titulo": "Estructura del texto: tipos, organización y función de las partes", "etiqueta": "AMBOS", "prereq": ["ln23"], "minutos": 50 },
      { "id": "ln26", "codigo": "2.6", "titulo": "Lectura crítica: tesis, evidencia, credibilidad, sesgos y textos pareados", "etiqueta": "AMBOS", "nota": "Los textos pareados A y B son de la PAA.", "prereq": ["ln12", "ln24"], "minutos": 70 },
      { "id": "ln27", "codigo": "2.7", "titulo": "Razonamiento lógico aplicado a textos: conclusiones, supuestos, fortalecer y debilitar", "etiqueta": "EPN", "tambien": "PAA", "prereq": ["ln12"], "minutos": 60 },
      { "id": "ln28", "codigo": "2.8", "titulo": "Análisis literario: poemas, relatos y lenguaje figurado", "etiqueta": "PAA", "prereq": ["ln22", "ln24"], "minutos": 50 },
      { "id": "ln29", "codigo": "2.9", "titulo": "Textos con gráficos y tablas", "etiqueta": "PAA", "prereq": ["ln21", "ln24"], "minutos": 45 }
    ] },
    { "id": "u3", "nombre": "Unidad 3 · Comunicación escrita", "desc": "Párrafo, argumentación, puntuación, concordancia y Redacción de la PAA.", "temas": [
      { "id": "ln31", "codigo": "3.1", "titulo": "Construcción del párrafo: unidad, coherencia, cohesión y conectores", "etiqueta": "AMBOS", "prereq": ["ln23"], "minutos": 60, "escritura": "parrafo" },
      { "id": "ln32", "codigo": "3.2", "titulo": "Argumentación lógica y falacias (según Copi)", "etiqueta": "EPN", "prereq": ["ln12"], "minutos": 80, "escritura": "argumento" },
      { "id": "ln33", "codigo": "3.3", "titulo": "Signos de puntuación según la norma RAE/ASALE", "etiqueta": "AMBOS", "prereq": ["ln05", "ln03"], "minutos": 60 },
      { "id": "ln34", "codigo": "3.4", "titulo": "Concordancia gramatical", "etiqueta": "AMBOS", "prereq": ["ln03", "ln04"], "minutos": 55 },
      { "id": "ln35", "codigo": "3.5", "titulo": "Mejorar oraciones: claridad, paralelismo, dequeísmo, redundancias y gerundio", "etiqueta": "EPN", "prereq": ["ln03", "ln04"], "minutos": 55 },
      { "id": "ln36", "codigo": "3.6", "titulo": "Vocabulario y conectores: completar oraciones", "etiqueta": "AMBOS", "nota": "Apoyo para los dos exámenes: la PAA vigente ya no trae este tipo de ejercicio, pero sí pregunta por el sentido de las palabras.", "prereq": ["ln22"], "minutos": 45 },
      { "id": "ln37", "codigo": "3.7", "titulo": "Redacción de la PAA: quitar, generalizar, unir, agregar y decir de forma indirecta", "etiqueta": "PAA", "prereq": ["ln23", "ln24"], "minutos": 60 }
    ] },
    { "id": "ext", "nombre": "Temas opcionales (desactivados)", "desc": "No están en la guía EPN 2027-A ni como tipos aparte en la guía de la PAA. Se encienden aquí si una guía nueva los incluye.", "temas": [
      { "id": "lx1", "codigo": "E.1", "titulo": "Analogías", "etiqueta": "AMBOS", "prereq": ["ln22"], "minutos": 35, "activo": false },
      { "id": "lx2", "codigo": "E.2", "titulo": "Sinónimos y antónimos", "etiqueta": "AMBOS", "prereq": ["ln02"], "minutos": 30, "activo": false },
      { "id": "lx3", "codigo": "E.3", "titulo": "Ortografía y acentuación", "etiqueta": "AMBOS", "prereq": ["ln04"], "minutos": 50, "activo": false },
      { "id": "lx4", "codigo": "E.4", "titulo": "Lógica proposicional con tablas de verdad", "etiqueta": "EPN", "prereq": ["ln12"], "minutos": 50, "activo": false }
    ] },
    { "id": "n2", "nombre": "Nivel 2 · Integración tipo examen", "desc": "Textos largos con preguntas mixtas, estrategias de examen y simulacros cronometrados.", "temas": [
      { "id": "ln91", "codigo": "N2", "titulo": "Textos largos con preguntas mixtas y estrategias de examen", "etiqueta": "AMBOS", "prereq": ["ln26", "ln27", "ln31", "ln33", "ln34"], "minutos": 90 }
    ] }
  ]
};
