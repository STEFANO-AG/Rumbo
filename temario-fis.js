/* Temario de Física · Rumbo
 * ÚNICO archivo de configuración del temario. Cuando la EPN publique una guía nueva, se cambia
 * solo este archivo (sin tocar app.js ni data-fis.js):
 *  - Para quitar un subtema del curso: bórralo de "temas".
 *  - Para agregar uno nuevo: agrégalo aquí con un id nuevo; si data-fis.js todavía no tiene su
 *    contenido, la app lo muestra como "contenido en preparación".
 *  - Formato del examen, umbrales y días de repaso también se cambian aquí.
 * Es un objeto JSON dentro de un .js para que funcione abriendo index.html sin internet ni servidor.
 */
window.RUMBO_TEMARIO_FIS = {
  "version": "2027-A",
  "fuente": "Guía de estudio para el examen de admisión a carreras de tercer nivel 2027-A, Escuela Politécnica Nacional",
  "url": "https://www.epn.edu.ec/wp-content/uploads/2026/12/4.-Guia_estudio_2027-A.pdf",
  "bibliografia": [
    "Hewitt, P. G. (2016). Física conceptual (12.ª ed.). Pearson. → estilo de las preguntas conceptuales",
    "Serway, R. A. y Vuille, C. (2018). Fundamentos de física (10.ª ed.). Cengage. → estilo de los problemas numéricos"
  ],
  "examen": {
    "modalidad": "Digital, presencial, opción múltiple",
    "preguntas": 20,
    "minutos": 40,
    "minutosMatematica": 90,
    "opciones": 4,
    "calculadora": false,
    "requiereAprobarMatematica": true,
    "puntajeTotal": 1000,
    "nota": "20 preguntas en 40 minutos (60 con el tiempo adicional por discapacidad), 4 opciones y sin descuento: Lineamientos de admisión de la EPN, Resolución CD-043-2026. La guía 2027-A dice hasta 120 minutos para Física, Química y Lenguaje juntas: 40 cada una."
  },
  "umbrales": {
    "teoria": 60,
    "dominio": 85,
    "pruebaSubtema": 80,
    "exoneracion": 85,
    "certezaAlta": 4,
    "reintentoHoras": 24,
    "fcNewtoniano": 60
  },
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
    "sinNivel3": ["f40"]
  },
  "diagnostico": { "minutosMax": 60, "itemsMinimosPorSubtema": 3, "itemsHerramientas": 2 },
  "fueraDeAlcance": ["cálculo (derivadas e integrales)", "torque y rotación de cuerpos rígidos", "movimiento armónico simple", "fluidos", "calor y termodinámica", "ondas y sonido", "electricidad y magnetismo", "óptica", "física moderna", "choques en dos dimensiones"],
  "niveles": [
    { "id": "n0", "nombre": "Nivel 0 · Herramientas para física", "base": true,
      "desc": "Solo se habilita si el diagnóstico lo pide. Si ya aprobaste el tema equivalente en Matemática, cuenta como aprobado.",
      "temas": [
        { "id": "f01", "codigo": "0.1", "titulo": "Despeje de variables en fórmulas", "prereq": [], "equivMat": ["mt31"], "minutos": 35 },
        { "id": "f02", "codigo": "0.2", "titulo": "Proporcionalidad directa, inversa y cuadrática", "prereq": ["f01"], "equivMat": ["mt15"], "minutos": 35 },
        { "id": "f03", "codigo": "0.3", "titulo": "Notación científica, prefijos SI y cifras significativas", "prereq": [], "equivMat": ["mt14"], "minutos": 35 },
        { "id": "f04", "codigo": "0.4", "titulo": "Magnitudes, unidades del SI y conversiones", "prereq": ["f03"], "equivMat": [], "minutos": 35 },
        { "id": "f05", "codigo": "0.5", "titulo": "Trigonometría del triángulo rectángulo para física", "prereq": ["f01"], "equivMat": ["mt62"], "minutos": 40 },
        { "id": "f06", "codigo": "0.6", "titulo": "Lectura de gráficas: pendiente y área", "prereq": ["f02"], "equivMat": [], "minutos": 35 }
      ] },
    { "id": "u1", "nombre": "Unidad 1 · Inercia y movimiento",
      "desc": "Primera ley, vectores, equilibrio, cinemática en una dimensión, caída libre, proyectiles y satélites.",
      "temas": [
        { "id": "f11", "codigo": "1.1", "titulo": "Primera ley de Newton e inercia", "prereq": [], "minutos": 40 },
        { "id": "f12", "codigo": "1.2", "titulo": "Vectores, suma vectorial y fuerza neta", "prereq": ["f05"], "minutos": 55 },
        { "id": "f13", "codigo": "1.3", "titulo": "Equilibrio estático y dinámico", "prereq": ["f11", "f12"], "minutos": 55 },
        { "id": "f14", "codigo": "1.4", "titulo": "Movimiento rectilíneo: MRU, MRUV y gráficas", "prereq": ["f01", "f04", "f06"], "minutos": 70 },
        { "id": "f15", "codigo": "1.5", "titulo": "Caída libre y lanzamiento vertical", "prereq": ["f14"], "minutos": 50 },
        { "id": "f16", "codigo": "1.6", "titulo": "Proyectiles y satélites", "prereq": ["f05", "f12", "f14", "f15"], "minutos": 65 }
      ] },
    { "id": "u2", "nombre": "Unidad 2 · Segunda y tercera leyes de Newton",
      "desc": "Diagramas de cuerpo libre, gravitación, rozamiento, acción y reacción, movimiento circular y momento lineal.",
      "temas": [
        { "id": "f21", "codigo": "2.1", "titulo": "Segunda ley de Newton y diagramas de cuerpo libre", "prereq": ["f12", "f13"], "minutos": 70 },
        { "id": "f22", "codigo": "2.2", "titulo": "Gravitación universal, peso y masa", "prereq": ["f02", "f03", "f21"], "minutos": 50 },
        { "id": "f23", "codigo": "2.3", "titulo": "Rozamiento y resistencia del aire", "prereq": ["f21"], "minutos": 55 },
        { "id": "f24", "codigo": "2.4", "titulo": "Tercera ley: acción y reacción", "prereq": ["f11"], "minutos": 35 },
        { "id": "f25", "codigo": "2.5", "titulo": "Movimiento circular uniforme", "prereq": ["f21", "f14"], "minutos": 60 },
        { "id": "f26", "codigo": "2.6", "titulo": "Momento lineal, impulso y choques en una dimensión", "prereq": ["f21", "f12"], "minutos": 65 }
      ] },
    { "id": "u3", "nombre": "Unidad 3 · Energía",
      "desc": "Trabajo y potencia, teorema trabajo-energía, energía potencial, conservación y fuentes de energía.",
      "temas": [
        { "id": "f31", "codigo": "3.1", "titulo": "Trabajo, potencia y eficiencia", "prereq": ["f21", "f05"], "minutos": 55 },
        { "id": "f32", "codigo": "3.2", "titulo": "Teorema trabajo-energía cinética", "prereq": ["f31"], "minutos": 45 },
        { "id": "f33", "codigo": "3.3", "titulo": "Fuerzas conservativas y energía potencial", "prereq": ["f31"], "minutos": 45 },
        { "id": "f34", "codigo": "3.4", "titulo": "Conservación de la energía mecánica", "prereq": ["f31", "f32", "f33"], "minutos": 60 },
        { "id": "f35", "codigo": "3.5", "titulo": "Fuentes de energía y transformaciones", "prereq": ["f34"], "minutos": 30 }
      ] },
    { "id": "n2", "nombre": "Nivel 2 · Integración tipo examen",
      "desc": "Problemas que combinan unidades, como en el examen. Después, simulacros completos y cronometrados.",
      "temas": [
        { "id": "f40", "codigo": "N2", "titulo": "Problemas combinados tipo examen", "prereq": ["f16", "f26", "f34"], "minutos": 60 }
      ] }
  ]
};
