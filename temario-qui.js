/* Temario de Química · Rumbo — ÚNICO archivo de configuración (modelo: temario-mat.js / temario-fis.js).
   Para actualizar el temario edita solo este archivo. Un tema con "activo": false no existe para la app
   (ni ruta, ni simulacros, ni diagnóstico); los prereq que apunten a temas inactivos se ignoran.
   Los temas del nivel "ext" (fuera del temario EPN 2027-A) se activan poniendo "activo": true. */
window.RUMBO_TEMARIO_QUI = {
  "version": "EPN 2027-A",
  "fuente": "Escuela Politécnica Nacional: Guía de estudio para el examen de admisión a carreras de tercer nivel 2027-A (propósito: evaluar conocimientos básicos sobre la estructura de la materia y las reacciones químicas).",
  "bibliografia": [
    "Chang, R. y Goldsby, K. Química (12.ª ed.). McGraw-Hill.",
    "Hein, M., Willard, S. y Arena, S. Fundamentos de química. Cengage."
  ],
  "nota": "Ejercicios originales en el estilo de esa bibliografía. No se copian enunciados.",
  "objetivos": { "EPN": "Examen de admisión de la EPN" },
  "examen": {
    "nombre": "Simulacro EPN · Química",
    "modalidad": "Digital, presencial, opción múltiple",
    "preguntas": 20,
    "minutos": 40,
    "opciones": 4,
    "puntajeTotal": 1000,
    "calculadora": false,
    "requiereAprobarMatematica": true,
    "distribucion": { "u1": 5, "u2": 5, "u3": 5, "u4": 5 },
    "dificultad": { "1": 4, "2": 10, "3": 6 },
    "nota": "20 preguntas en 40 minutos (60 con el tiempo adicional por discapacidad), 4 opciones y sin descuento: Lineamientos de admisión de la EPN, Resolución CD-043-2026. La guía 2027-A dice hasta 120 minutos para Física, Química y Lenguaje juntas: 40 cada una."
  },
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
    "sinNivel3": ["qu50"]
  },
  "tarjetasDias": [1, 3, 7, 14, 30, 60],
  "tolerancia": 0.02,
  "avogadro": "6,02 \\times 10^{23}",
  "convenciones": {
    "espinPrimerElectron": "+1/2",
    "ordenMl": "de -l a +l",
    "criterioIonico": { "fuente": "Chang", "deltaEN": 2.0, "zonaGrisDesde": 1.5, "zonaGrisHasta": 2.0 },
    "escalaEN": "Pauling (valores de Chang)",
    "sistematicaOxacidos": "oxo"
  },
  "activar": {
    "tablaPeriodicaEnExamen": false,
    "radiacionEM": false,
    "hibridacion": false,
    "orbitalesMoleculares": false,
    "balanceoIonElectron": false,
    "analisisCombustion": true,
    "vista3D": false
  },
  "diagnostico": {
    "minutosMax": 60, "itemsMaximos": 54, "itemsPorSubtema": 3, "dificultadInicial": 2,
    "partes": [
      { "id": "A", "nombre": "Parte A · Matemática para química", "temas": ["qu01"], "estilo": ["problema", "pasos"] },
      { "id": "B", "nombre": "Parte B · Química básica", "temas": ["qu11", "qu12", "qu13", "qu14", "qu21", "qu23"], "prueba": ["qu14", "qu23"], "estilo": ["problema", "grafica"] },
      { "id": "C", "nombre": "Parte C · Conceptos y representaciones", "temas": ["qu22", "qu31", "qu32", "qu33", "qu34", "qu35"], "prueba": ["qu34", "qu35"], "estilo": ["concepto", "grafica"] },
      { "id": "D", "nombre": "Parte D · Problemas tipo EPN", "temas": ["qu41", "qu42", "qu43", "qu44"], "prueba": ["qu44", "qu42"], "estilo": ["pasos", "problema"] }
    ],
    "bases": ["qu02", "qu03"]
  },
  "compartido": [
    { "si": ["fis:f01", "fis:f02", "fis:f03"], "entonces": "qui:qu01" },
    { "si": ["mat:mt03", "mat:mt04", "mat:mt14", "mat:mt15"], "entonces": "qui:qu01" },
    { "si": ["qui:qu01"], "entonces": "fis:f01" },
    { "si": ["qui:qu01"], "entonces": "mat:mt03" },
    { "si": ["qui:qu01", "qui:qu11"], "entonces": "fis:f03" }
  ],
  "fueraDeAlcance": ["gases", "soluciones y concentración", "termoquímica", "cinética", "equilibrio", "ácidos y bases (pH)", "electroquímica", "química orgánica", "química nuclear", "enlace metálico", "hibridación", "orbitales moleculares", "radiación electromagnética", "balanceo ion-electrón"],
  "niveles": [
    { "id": "n0", "nombre": "Nivel 0 · Bases", "base": true,
      "desc": "Solo se habilita si el diagnóstico lo pide. Cada tema se puede saltar con su test.",
      "temas": [
        { "id": "qu01", "codigo": "0.1", "titulo": "Herramientas matemáticas para química", "prereq": [], "minutos": 45, "activo": true },
        { "id": "qu02", "codigo": "0.2", "titulo": "Química desde cero: materia, átomos, elementos, compuestos y fórmulas", "prereq": [], "minutos": 40, "activo": true },
        { "id": "qu03", "codigo": "0.3", "titulo": "Uso de la tabla periódica: ubicar elementos, metales y no metales", "prereq": ["qu02"], "minutos": 35, "activo": true }
      ] },
    { "id": "u1", "nombre": "Unidad 1 · Estructura atómica",
      "desc": "Unidades y medidas, clasificación de la materia, partículas e isótopos, y configuración electrónica de átomos e iones.",
      "temas": [
        { "id": "qu11", "codigo": "1.1", "titulo": "Transformación de unidades, densidad, temperatura y cifras significativas", "prereq": ["qu01"], "minutos": 60, "activo": true },
        { "id": "qu12", "codigo": "1.2", "titulo": "Clasificación de la materia, propiedades y cambios", "prereq": ["qu02"], "minutos": 45, "activo": true },
        { "id": "qu13", "codigo": "1.3", "titulo": "Partículas fundamentales, modelos atómicos, isótopos e iones", "prereq": ["qu02"], "minutos": 55, "activo": true },
        { "id": "qu14", "codigo": "1.4", "titulo": "Estructura electrónica de átomos e iones", "prereq": ["qu13"], "minutos": 80, "activo": true }
      ] },
    { "id": "u2", "nombre": "Unidad 2 · Tabla periódica moderna",
      "desc": "Organización de la tabla, propiedades periódicas, nomenclatura inorgánica y estados de oxidación.",
      "temas": [
        { "id": "qu21", "codigo": "2.1", "titulo": "Estructura de la tabla periódica", "prereq": ["qu14", "qu03"], "minutos": 45, "activo": true },
        { "id": "qu22", "codigo": "2.2", "titulo": "Propiedades periódicas", "prereq": ["qu21"], "minutos": 55, "activo": true },
        { "id": "qu23", "codigo": "2.3", "titulo": "Nomenclatura inorgánica y estados de oxidación", "prereq": ["qu21", "qu13"], "minutos": 150, "activo": true }
      ] },
    { "id": "u3", "nombre": "Unidad 3 · Enlace químico",
      "desc": "Enlace iónico y covalente, estructuras de Lewis, geometría molecular, polaridad y fuerzas intermoleculares.",
      "temas": [
        { "id": "qu31", "codigo": "3.1", "titulo": "Enlace iónico", "prereq": ["qu22", "qu13"], "minutos": 45, "activo": true },
        { "id": "qu32", "codigo": "3.2", "titulo": "Enlace covalente", "prereq": ["qu22"], "minutos": 45, "activo": true },
        { "id": "qu33", "codigo": "3.3", "titulo": "Estructuras de Lewis", "prereq": ["qu14", "qu22", "qu32"], "minutos": 75, "activo": true },
        { "id": "qu34", "codigo": "3.4", "titulo": "Geometría molecular (RPECV) y polaridad", "prereq": ["qu33"], "minutos": 65, "activo": true },
        { "id": "qu35", "codigo": "3.5", "titulo": "Fuerzas intermoleculares", "prereq": ["qu34"], "minutos": 50, "activo": true }
      ] },
    { "id": "u4", "nombre": "Unidad 4 · Estequiometría",
      "desc": "El mol, fórmulas empíricas y moleculares, reacciones químicas y cálculos estequiométricos.",
      "temas": [
        { "id": "qu41", "codigo": "4.1", "titulo": "El mol, masa molar y composición porcentual", "prereq": ["qu11", "qu23"], "minutos": 60, "activo": true },
        { "id": "qu42", "codigo": "4.2", "titulo": "Fórmulas empíricas y moleculares", "prereq": ["qu41"], "minutos": 55, "activo": true },
        { "id": "qu43", "codigo": "4.3", "titulo": "Reacciones químicas: ecuaciones, tipos, balanceo y redox", "prereq": ["qu23", "qu12"], "minutos": 90, "activo": true },
        { "id": "qu44", "codigo": "4.4", "titulo": "Cálculos estequiométricos, limitante, rendimiento y pureza", "prereq": ["qu41", "qu43"], "minutos": 90, "activo": true }
      ] },
    { "id": "n2", "nombre": "Nivel 2 · Integración tipo examen",
      "desc": "Problemas que combinan unidades y simulacros con formato EPN.",
      "temas": [
        { "id": "qu50", "codigo": "N2", "titulo": "Problemas combinados tipo examen", "prereq": ["qu42", "qu44", "qu35", "qu23"], "minutos": 90, "activo": true }
      ] },
    { "id": "ext", "nombre": "Temas adicionales (desactivados)",
      "desc": "Fuera del temario EPN 2027-A. Solo aparecen si se activan aquí.",
      "temas": [
        { "id": "qx01", "codigo": "X.1", "titulo": "Gases", "prereq": ["qu44"], "minutos": 60, "activo": false },
        { "id": "qx02", "codigo": "X.2", "titulo": "Soluciones y concentración", "prereq": ["qu41"], "minutos": 60, "activo": false },
        { "id": "qx03", "codigo": "X.3", "titulo": "Termoquímica", "prereq": ["qu44"], "minutos": 60, "activo": false },
        { "id": "qx04", "codigo": "X.4", "titulo": "Cinética química", "prereq": ["qu44"], "minutos": 60, "activo": false },
        { "id": "qx05", "codigo": "X.5", "titulo": "Equilibrio químico", "prereq": ["qx04"], "minutos": 60, "activo": false },
        { "id": "qx06", "codigo": "X.6", "titulo": "Ácidos y bases (pH)", "prereq": ["qx02", "qx05"], "minutos": 70, "activo": false },
        { "id": "qx07", "codigo": "X.7", "titulo": "Electroquímica", "prereq": ["qu43", "qx05"], "minutos": 70, "activo": false },
        { "id": "qx08", "codigo": "X.8", "titulo": "Química orgánica", "prereq": ["qu35"], "minutos": 80, "activo": false },
        { "id": "qx09", "codigo": "X.9", "titulo": "Química nuclear", "prereq": ["qu13"], "minutos": 50, "activo": false },
        { "id": "qx10", "codigo": "X.10", "titulo": "Enlace metálico", "prereq": ["qu32"], "minutos": 40, "activo": false }
      ] }
  ]
};
