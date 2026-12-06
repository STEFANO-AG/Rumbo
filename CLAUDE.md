# Rumbo

## Segundo cerebro
Memoria persistente en `cerebro/` (repo privado STEFANO-AG/Rumbo-cerebro clonado aquí; ignorado por git). En la nube, si `cerebro/` no existe: `bash .claude/hooks/sesion-inicio.sh --enlace`.
- `ESTADO.md` dónde estamos (≤40 líneas, se reescribe) · `PROYECTO.md` qué es, arquitectura, fases (≤150)
- `DECISIONES.md` `AAAA-MM-DD | #area | decisión | porqué | descartado: X (motivo)` (append-only)
- `TRAMPAS.md` `AAAA-MM-DD | #area | síntoma | causa | solución` (append-only)
- `bitacora/AAAA-MM.md` `AAAA-MM-DD | #area | qué se logró | archivos clave` (append-only)
- `ideas/entrada/` bandeja de Stefano · `ideas/procesadas/` · `ideas/BACKLOG.md` · `.compactaciones/` resúmenes automáticos

Reglas:
- Antes de proponer un enfoque o tocar un área: `grep -i` por `#area` o palabras clave en DECISIONES.md y TRAMPAS.md. No los leas enteros.
- Al tomar una decisión, descubrir una trampa o cuando Stefano exprese una preferencia sobre el proyecto: regístralo en ese momento (1 línea; preferencias en DECISIONES con `#preferencia`).
- Trampa o convención de una zona concreta del código → `.claude/rules/<area>.md` con `paths:`, no TRAMPAS.md.
- Al terminar una tarea o hacer commit: 1 línea en la bitácora y actualiza ESTADO.md si cambió.
- Si cambia la fase o la arquitectura: actualiza PROYECTO.md.
- Escribe poco: añade líneas con ediciones puntuales; nunca reescribas archivos largos. Solo lo que no se deduce del código ni de `git log`.
- Decisión sustituida: añade la nueva y marca la antigua `[SUPERADA → AAAA-MM-DD]`; no borres.
- Preferencias generales de Stefano (forma de trabajar) → sus preferencias de Claude/auto memory. Hechos del proyecto → cerebro/. No dupliques.
- No leas `cerebro/ideas/entrada/` ni `cerebro/.compactaciones/` salvo que Stefano lo pida o con /ideas.
- Los cambios del cerebro solo persisten con commit y push en Rumbo-cerebro: usa /guardar (sobre todo en la nube y antes de /clear).
- Nada sensible en este repo (es público): eso va solo en Rumbo-cerebro.
