#!/bin/bash
# Start a new video from the working example, so it renders straight away.
#   bash new_video.sh <short-name> [--plain|--long|--story] [--dir <parent>]
#     default = example-aktif (Kenapa Harga Berakhiran Sembilan, 36 s, ready to rewrite)
#     --story = example-cerita (Order Masuk Jam Dua Malam, 1:43, mode cerita)
#     --plain = example (the upstream minimal example, no narration yet)
#     --long  = example-panjang (Empat Saudara, 1:59 reference)
set -eu
SKILL="$(cd "$(dirname "$0")/.." && pwd)"
USAGE="usage: new_video.sh <short-name> [--plain|--long|--story] [--dir <parent>]"
NAME="${1:?$USAGE}"; shift
PARENT="$HOME/faceless-shorts"; PLAIN=0; LONG=0; STORY=0
while [ $# -gt 0 ]; do case "$1" in
  --plain) PLAIN=1; shift ;;
  --long) LONG=1; shift ;;
  --story) STORY=1; shift ;;
  --dir) PARENT="${2:?}"; shift 2 ;;
  *) echo "unknown option $1" >&2; exit 2 ;;
esac; done
if [ "$PLAIN" = 1 ]; then SRC="$SKILL/example"
elif [ "$LONG" = 1 ]; then SRC="$SKILL/example-panjang"
elif [ "$STORY" = 1 ]; then SRC="$SKILL/example-cerita"
else SRC="$SKILL/example-aktif"
fi
[ -d "$SRC" ] || { echo "no example at $SRC ($USAGE)" >&2; exit 2; }
DST="$PARENT/$NAME"
[ -e "$DST" ] && { echo "$DST already exists: pick another name" >&2; exit 2; }
mkdir -p "$PARENT"; cp -R "$SRC" "$DST"; mkdir -p "$DST/renders" "$DST/review"
if [ -d "$DST/data" ] && [ "$PLAIN" = 1 ]; then rm -f "$DST/data/narration.wav" "$DST/data/mix.wav"; fi
echo "$DST"
echo "from $(basename "$SRC"). Read $SKILL/AKTIF.md + STYLE.md, then rewrite script.json + src/shots.js"
