#!/bin/bash
# Start a new video from a style's working example, so it renders straight away.
#   bash new_video.sh <style> <short-name> [--plain] [--dir <parent>]
#     default = styles/<style>/example-aktif when present (the busy, proven Indonesian example)
#     --plain = styles/<style>/example (the upstream minimal example, no narration yet)
#   bash new_video.sh --list
set -eu
SKILL="$(cd "$(dirname "$0")/.." && pwd)"
if [ "${1:-}" = "--list" ]; then for d in "$SKILL"/styles/*/; do echo "$(basename "$d")"; done; exit 0; fi
USAGE="usage: new_video.sh <style> <short-name> [--plain] [--dir <parent>]   (styles: $(ls "$SKILL/styles" | tr '\n' ' '))"
STYLE="${1:?$USAGE}"; NAME="${2:?$USAGE}"; shift 2
PARENT="$HOME/faceless-shorts"; PLAIN=0
while [ $# -gt 0 ]; do case "$1" in
  --plain) PLAIN=1; shift ;;
  --dir) PARENT="${2:?}"; shift 2 ;;
  *) echo "unknown option $1" >&2; exit 2 ;;
esac; done
[ -d "$SKILL/styles/$STYLE" ] || { echo "no style '$STYLE' ($USAGE)" >&2; exit 2; }
if [ "$PLAIN" = 1 ] || [ ! -d "$SKILL/styles/$STYLE/example-aktif" ]; then
  SRC="$SKILL/styles/$STYLE/example"
else
  SRC="$SKILL/styles/$STYLE/example-aktif"
fi
[ -d "$SRC" ] || { echo "no example in '$STYLE' ($USAGE)" >&2; exit 2; }
DST="$PARENT/$NAME"
[ -e "$DST" ] && { echo "$DST already exists: pick another name" >&2; exit 2; }
mkdir -p "$PARENT"; cp -R "$SRC" "$DST"; mkdir -p "$DST/renders" "$DST/review"
if [ -d "$DST/data" ] && [ "$PLAIN" = 1 ]; then rm -f "$DST/data/narration.wav" "$DST/data/mix.wav"; fi
echo "$DST"
echo "style: $STYLE (from $(basename "$SRC")). Read $SKILL/styles/$STYLE/AKTIF.md + STYLE.md, then rewrite script.json + src/shots.js"
