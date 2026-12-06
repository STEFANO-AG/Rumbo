#!/usr/bin/env bash
# SessionStart (startup|clear|compact): pega en el contexto el estado del cerebro (máx. MAX caracteres).
# Con --enlace: solo localiza Rumbo-cerebro y crea el enlace cerebro/ (uso manual en la nube).
# Sin jq y con pocos subprocesos (Git Bash en Windows es lento al crear procesos).
MAX=4000
# Raíz de Rumbo = carpeta que contiene .claude/hooks/ (sin subprocesos; vale también en la nube).
S=${BASH_SOURCE[0]//\\//}; P=${S%/.claude/hooks/*}
[[ $P == "$S" ]] && P=.
[[ $P == /* || $P == [A-Za-z]:/* ]] || P="$PWD/$P"
B="$P/cerebro"
IN=""; [[ -t 0 || $1 == --enlace ]] || IFS= read -r -d '' IN

# 1) Localizar el cerebro; en la nube, enlazar el clon de Rumbo-cerebro.
if [[ ! -f $B/ESTADO.md ]]; then
  shopt -s nullglob nocaseglob
  for d in "$P"/../rumbo-cerebro "$P"/../*cerebro* /home/user/rumbo-cerebro /home/user/*/rumbo-cerebro; do
    [[ -f $d/ESTADO.md && -d $d/.git ]] || continue
    if [[ ! -e $B && $OSTYPE != msys* && $OSTYPE != cygwin* ]]; then
      [[ $d == /* ]] || d="$P/$d"
      ln -s "$d" "$B" 2>/dev/null
    fi
    break
  done
  shopt -u nocaseglob
  if [[ ! -f $B/ESTADO.md ]]; then
    echo "Sesión sin cerebro: añade STEFANO-AG/Rumbo-cerebro a la sesión"; exit 0
  fi
fi
[[ $1 == --enlace ]] && exit 0

# 2) Armar la salida.
shopt -s nullglob
IFS= read -r -d '' estado < "$B/ESTADO.md"
out="# Segundo cerebro (inyectado por hook)"$'\n'"$estado"
bits=("$B"/bitacora/*.md)
if (( ${#bits[@]} )); then
  mapfile -t L < "${bits[-1]}"
  n=${#L[@]}; i=$(( n > 8 ? n - 8 : 0 ))
  out+=$'\n'"## Bitácora (últimas 8: ${bits[-1]##*/})"
  for (( ; i < n; i++ )); do [[ ${L[i]} == \#* ]] || out+=$'\n'"${L[i]}"; done
fi
out+=$'\n'"## git log"$'\n'"$(git -C "$P" log --oneline -5 2>/dev/null)"
ideas=("$B"/ideas/entrada/*)
out+=$'\n'"Ideas sin procesar: ${#ideas[@]}"
if [[ $IN =~ \"source\"[[:space:]]*:[[:space:]]*\"compact\" ]]; then
  out+=$'\n'"Contexto recién compactado. Si el resumen contiene decisiones, trampas o preferencias que no estén en cerebro/, regístralas (1 línea cada una) antes de continuar."
fi
printf '%s\n' "${out:0:MAX}"
