#!/usr/bin/env bash
# PostCompact: guarda compact_summary en cerebro/.compactaciones/AAAA-MM-DD_HHMM.md. No imprime nada.
LC_ALL=C.UTF-8
P=${CLAUDE_PROJECT_DIR:-}
if [[ -z $P ]]; then H=${BASH_SOURCE[0]%/*}; P=$(cd "$H/../.." && pwd); fi
P=${P//\\//}
D="$P/cerebro/.compactaciones"
[[ -d $P/cerebro ]] || exit 0
IFS= read -r -d '' IN
s=${IN#*\"compact_summary\"}
[[ $s == "$IN" ]] && exit 0
s=${s#*:}; s=${s#"${s%%[! $'\t\r\n']*}"}   # quitar ':' y espacios
[[ $s == \"* ]] || exit 0
s=${s:1}
re='^(([^"\\]|\\.)*)"'
[[ $s =~ $re ]] || exit 0
s=${BASH_REMATCH[1]}
s=${s//%/%%}; s=${s//\\\//\/}   # el texto pasa a ser formato de printf: interpreta \n \t \" \\ \uXXXX
[[ -d $D ]] || mkdir -p "$D"
printf -v ts '%(%Y-%m-%d_%H%M)T' -1
printf -- "$s\n" >> "$D/$ts.md"
exit 0
