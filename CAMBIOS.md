# Colores nuevos con la skill "ui-ux-pro-max" (29-11-2026)

## Qué subir a tu repositorio
- `app.js` (reemplaza)
- `style.css` (reemplaza)

Ya incluyen todo lo anterior: materias bloqueadas, diseño, bienvenida, animaciones y la revisión
de accesibilidad. `index.html` no cambia.

## Qué le pedí a la skill y qué usé
Busqué en su base de paletas las de apps de estudio, e-learning y universidades.

| Sugerencia de la skill | ¿La usé? | Por qué |
|---|---|---|
| Azul de "estudio y concentración" con acento cálido | **Sí, es la base** | Transmite calma y foco, y el acento cálido sirve para logros |
| Verde azulado con naranja (e-learning) | Como opción 2 | Se ve bien, pero se parece al verde de "correcta" |
| Azul marino con dorado (universidad) | Como opción 3 | Serio y elegante, algo más apagado |
| Estilo infantil con morado y letra Comic Neue | No | Rumbo es para bachilleres, no para niños |

## Qué cambió (paleta "Azul enfoque")
1. **Fondo.** Pasó de beige a un gris azulado muy claro. Las tarjetas blancas resaltan más.
2. **Menú y barra del celular.** Azul marino más profundo.
3. **Botones y enlaces.** Azul vivo en vez de azul petróleo: se distingue mejor qué se puede tocar.
4. **Insignia de repasos.** Ámbar, para que se note lo pendiente.
5. **Correcto, incorrecto y aviso.** Verde, rojo y ámbar más limpios, con su fondo suave.
6. **Color de cada materia.** Más distintos entre sí: Matemática índigo, Física naranja,
   Química verde azulado, Lenguaje morado y PAA frambuesa.
7. **Modo oscuro.** Fondo azul noche en vez de gris, con las mismas ideas en tonos claros.

Medí todo el texto de la app en claro y en oscuro (1272 textos en 12 pantallas): todo cumple
el mínimo de contraste 4.5:1.

## Dónde está en el código
- `style.css`, al inicio: bloques `:root` (tema claro) y `[data-theme="dark"]` (tema oscuro).
  Cada color es una variable, por ejemplo `--accent` (botones y enlaces) o `--mat` (Matemática).
  Para probar otro color cambias solo ese valor y se actualiza en toda la app.
- Antes el menú usaba `--brand`; ahora hay variables con nombre según dónde se usan:
  `--chrome` (menú y barra), `--hero-a/--hero-b` (tarjeta destacada) e `--intro-a/--intro-b`
  (bienvenida).
- `app.js`, `applyTheme`: el color de la barra del navegador en el celular se toma de `--chrome`.
