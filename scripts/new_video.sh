#!/bin/bash
# Start a new video from the inside-out working example, so it renders straight away.
#   bash new_video.sh <short-name> [--plain] [--dir <parent>]     (old form "new_video.sh inside-out <name>" still works)
#     default = styles/inside-out/example-aktif (Kenapa Harga Berakhiran Sembilan, 36 s, ready to rewrite)
#     --plain = styles/inside-out/example (the upstream minimal example, no narration yet)
#     --long  = styles/inside-out/example-panjang (Empat Saudara, 1:59 reference)
#   bash new_video.sh --list
set -eu
SKILL="$(cd "$(dirname "$0")/.." && pwd)"
if [ "${1:-}" = "--list" ]; then for d in "$SKILL"/styles/*/; do echo "$(basename "$d")"; done; exit 0; fi
USAGE="usage: new_video.sh [<short-name>] [--plain|--long] [--dir <parent>]   (style: inside-out)"
STYLE=inside-out
# style arg is optional now that inside-out is the only style; accept both old and new call forms
if [ -d "$SKILL/styles/${1:-}" ]; then shift; fi
NAME="${1:?$USAGE}"; shift
PARENT="$HOME/faceless-shorts"; PLAIN=0; LONG=0
while [ $# -gt 0 ]; do case "$1" in
  --plain) PLAIN=1; shift ;;
  --long) LONG=1; shift ;;
  --dir) PARENT="${2:?}"; shift 2 ;;
  *) echo "unknown option $1" >&2; exit 2 ;;
esac; done
[ -d "$SKILL/styles/$STYLE" ] || { echo "no style '$STYLE' ($USAGE)" >&2; exit 2; }
if [ "$PLAIN" = 1 ]; then SRC="$SKILL/styles/$STYLE/example"
elif [ "$LONG" = 1 ]; then SRC="$SKILL/styles/$STYLE/example-panjang"
elif [ -d "$SKILL/styles/$STYLE/example-aktif" ]; then SRC="$SKILL/styles/$STYLE/example-aktif"
else SRC="$SKILL/styles/$STYLE/example"
fi
[ -d "$SRC" ] || { echo "no example in '$STYLE' ($USAGE)" >&2; exit 2; }
DST="$PARENT/$NAME"
[ -e "$DST" ] && { echo "$DST already exists: pick another name" >&2; exit 2; }
mkdir -p "$PARENT"; cp -R "$SRC" "$DST"; mkdir -p "$DST/renders" "$DST/review"
if [ -d "$DST/data" ] && [ "$PLAIN" = 1 ]; then rm -f "$DST/data/narration.wav" "$DST/data/mix.wav"; fi
echo "$DST"
echo "style: $STYLE (from $(basename "$SRC")). Read $SKILL/styles/$STYLE/AKTIF.md + STYLE.md, then rewrite script.json + src/shots.js"
