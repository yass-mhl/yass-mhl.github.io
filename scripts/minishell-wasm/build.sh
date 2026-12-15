#!/usr/bin/env bash
# Compile le parseur de minishell en WebAssembly pour la démo du site.
# Usage : scripts/minishell-wasm/build.sh <chemin/vers/minishell>
# Prérequis : Emscripten (emcc) dans le PATH (source emsdk_env.sh).
# Sortie : public/demos/minishell/parser.js + parser.wasm
set -euo pipefail

SRC="${1:?usage: build.sh <minishell>}"
HERE="$(cd "$(dirname "$0")" && pwd)"
OUT="$HERE/../../public/demos/minishell"
S="$SRC/srcs"

# Uniquement le parsing et ce dont il dépend : pas d'exécution, pas de heredoc.
FILES=(
  "$S"/parse/parse.c "$S"/parse/tokenisation.c "$S"/parse/tokenisation_utils.c
  "$S"/parse/utils_token.c "$S"/parse/expend.c "$S"/parse/expend_util.c
  "$S"/parse/expend_d.c "$S"/parse/args.c
  "$S"/parse/dark_split/*.c
  "$S"/builtins/init_env.c "$S"/builtins/utils_env.c "$S"/builtins/env_utils.c
  "$S"/free/*.c
  "$SRC"/libft/*.c
  "$HERE"/demo.c
)

emcc -O2 -I"$SRC/includes" -I"$SRC/libft" -I"$SRC/ft_printf" -I"$SRC/get_next_line" \
  -I"$HERE/include" \
  "${FILES[@]}" \
  -sMODULARIZE -sEXPORT_NAME=createMinishellParser -sENVIRONMENT=web -sALLOW_MEMORY_GROWTH \
  -sEXPORTED_FUNCTIONS=_demo_init,_demo_parse \
  -sEXPORTED_RUNTIME_METHODS=ccall \
  -o "$OUT/parser.js"

echo "OK : $OUT/parser.js + parser.wasm"
