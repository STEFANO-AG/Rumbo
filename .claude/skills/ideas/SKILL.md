---
name: ideas
description: Procesa la bandeja cerebro/ideas/entrada/ y la integra en el BACKLOG.
disable-model-invocation: true
context: fork
model: sonnet
---
# /ideas — procesar la bandeja de ideas

Trabajas sobre `cerebro/` (raíz de Rumbo). Si no existe, ejecuta `bash .claude/hooks/sesion-inicio.sh --enlace`; si sigue sin existir, responde "Sesión sin cerebro" y termina.

1. Lee TODO lo que haya en `cerebro/ideas/entrada/` (ignora `.gitkeep`). Si está vacío, responde "Sin ideas nuevas" y termina.
2. Separa cada archivo en ideas sueltas. Deduplica entre ellas y contra `cerebro/ideas/BACKLOG.md` (grep por palabras clave; no repitas lo que ya está, como mucho añade el nuevo origen).
3. Contrasta cada idea con `cerebro/DECISIONES.md` usando `grep -i` por #area y palabras clave. Si contradice una decisión vigente (sin `[SUPERADA`), márcala con `⚠ contradice: <decisión, fecha>`.
4. Añade al final de BACKLOG.md 1 línea por idea:
   `AAAA-MM-DD | Alta/Media/Baja | Bajo/Medio/Alto | #area | idea | origen: archivo | ⚠ contradice: …`
   Prioridad según impacto en aprobar el examen EPN/USFQ; esfuerzo estimado con lo que sabes del proyecto (`cerebro/PROYECTO.md`, solo lo necesario).
5. Mueve los originales (no borres nada) a `cerebro/ideas/procesadas/AAAA-MM-DD/` con `git mv` si están versionados, o `mv`.
6. Commit y push en Rumbo-cerebro igual que el paso 5 de /guardar (`git add -A`, commit "ideas: AAAA-MM-DD", pull, push a main o a la rama de la sesión si main está bloqueada).
7. Devuelve un resumen de máx. 10 líneas: ideas añadidas por prioridad, duplicados descartados, contradicciones y resultado del push.
