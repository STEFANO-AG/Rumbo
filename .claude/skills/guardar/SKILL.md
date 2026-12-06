---
name: guardar
description: Checkpoint del segundo cerebro. Registra en cerebro/ las decisiones, trampas y avances de la conversación y hace commit y push en Rumbo-cerebro. Úsala antes de /clear o /compact, al cerrar la sesión o cuando el hook Stop lo recuerde.
---
# /guardar — checkpoint del cerebro

Lo importante: solo AÑADE líneas (ediciones puntuales). Nunca reescribas archivos largos. Solo guarda lo que no se deduce del código ni de `git log`.

1. Revisa la conversación desde el último registro (`tail -3` de la bitácora del mes y `git -C cerebro log -1`).
2. Añade 1 línea por cada elemento nuevo, con los formatos del CLAUDE.md:
   - decisión → `cerebro/DECISIONES.md`; si sustituye otra, marca la antigua `[SUPERADA → AAAA-MM-DD]`
   - trampa general → `cerebro/TRAMPAS.md`; si es de una zona del código → `.claude/rules/<area>.md` (con `paths:`)
   - avance significativo → `cerebro/bitacora/AAAA-MM.md`
   - preferencia de Stefano sobre el proyecto → DECISIONES con `#preferencia`
   - Antes de añadir, `grep -i` para no duplicar.
3. Reescribe `cerebro/ESTADO.md` (máx. 40 líneas, secciones fijas) solo si cambió algo.
4. `cerebro/PROYECTO.md`: solo si cambió la fase o la arquitectura.
5. Persistencia, desde la raíz de Rumbo (en la nube `/home/user/rumbo`; si `cerebro/` no existe, primero `bash .claude/hooks/sesion-inicio.sh --enlace`):
   ```bash
   cd cerebro && git add -A && git commit -qm "cerebro: $(date +%F)" \
     && git pull -q --no-rebase origin main && git push -q origin HEAD:main
   ```
   Si `pull` deja un conflicto (solo puede pasar en ESTADO.md o PROYECTO.md; el resto se une solo), quédate con la versión más reciente y combina a mano. Si el push a main es rechazado, haz `git push -u origin HEAD` a una rama propia y dilo en el informe.
6. Informa en máx. 5 líneas: qué se guardó (archivo + resumen) y el resultado del push.

No escribas nada si no hay nada nuevo; dilo en 1 línea.
