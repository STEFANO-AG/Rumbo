#!/usr/bin/env bash
# Stop: recuerda registrar en el cerebro si hubo cambios desde la última línea de bitácora,
# como mucho una vez cada INTERVALO_MIN minutos. En cualquier otro caso sale en silencio.
INTERVALO_MIN=45
# Raíz de Rumbo = carpeta que contiene .claude/hooks/ (sin subprocesos; vale también en la nube).
S=${BASH_SOURCE[0]//\\//}; P=${S%/.claude/hooks/*}
[[ $P == "$S" ]] && P=.
[[ $P == /* || $P == [A-Za-z]:/* ]] || P="$PWD/$P"
IFS= read -r -d '' IN
[[ $IN =~ \"stop_hook_active\"[[:space:]]*:[[:space:]]*true ]] && exit 0
M="$P/.claude/.ultimo_recordatorio"
printf -v now '%(%s)T' -1
if [[ -f $M ]]; then
  read -r last < "$M"
  (( now - ${last:-0} < INTERVALO_MIN * 60 )) && exit 0
fi
shopt -s nullglob
bits=("$P"/cerebro/bitacora/*.md)
(( ${#bits[@]} )) || exit 0
bit=${bits[-1]}
cambio=0
# a) cambios sin commit (git respeta .gitignore), más nuevos que la bitácora
while IFS= read -r l; do
  f=${l:3}; f=${f##* -> }; f=${f#\"}; f=${f%\"}
  case $f in cerebro|cerebro/*|.claude/*) continue ;; esac
  [[ $P/$f -nt $bit ]] && { cambio=1; break; }
done < <(git -C "$P" status --porcelain --untracked-files=all 2>/dev/null)
# b) commits posteriores a la última escritura en la bitácora
if (( !cambio )); then
  bm=$(stat -c %Y "$bit" 2>/dev/null) || bm=0
  [[ -n $(git -C "$P" log --since="@$bm" --format=%h -1 -- . ':!cerebro' ':!.claude' 2>/dev/null) ]] && cambio=1
fi
(( cambio )) || exit 0
printf '%s\n' "$now" > "$M"
printf '%s\n' '{"decision":"block","reason":"Hubo cambios desde el último registro. Si se completó algo significativo o hubo una decisión/trampa, regístralo en 1–3 líneas; si no, no escribas nada y termina."}'
