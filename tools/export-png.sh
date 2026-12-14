#!/bin/sh
# export-png.sh — render an HTML or SVG file to PNG in headless Chrome.
# Usage: export-png.sh <in.html|svg> <out.png> [--dark] [--scale 2] [--size WxH]
# No crop-to-content: Chrome headless has no content-bounds option.
# The shot is a fixed window, default 1400x1000 CSS px. Use --size to change it.
set -eu
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
usage() { echo "Usage: $0 <in.html|svg> <out.png> [--dark] [--scale 2] [--size WxH]" >&2; exit 2; }
[ $# -ge 2 ] || usage
IN=$1; OUT=$2; shift 2
DARK=""; SCALE=1; SIZE="1400,1000"
while [ $# -gt 0 ]; do
  case $1 in
    --dark) DARK="--blink-settings=preferredColorScheme=0" ;;
    --scale) [ $# -ge 2 ] || usage; SCALE=$2; shift ;;
    --size) [ $# -ge 2 ] || usage; SIZE=$(echo "$2" | tr 'x' ','); shift ;;
    *) usage ;;
  esac
  shift
done
[ -f "$IN" ] || { echo "No such file: $IN" >&2; exit 1; }
[ -x "$CHROME" ] || { echo "Chrome not found: $CHROME" >&2; exit 1; }
ABS_IN="$(cd "$(dirname "$IN")" && pwd)/$(basename "$IN")"
case $OUT in /*) ABS_OUT=$OUT ;; *) ABS_OUT="$(pwd)/$OUT" ;; esac
"$CHROME" --headless=new --disable-gpu --hide-scrollbars \
  --force-device-scale-factor="$SCALE" --window-size="$SIZE" \
  --virtual-time-budget=8000 $DARK \
  --screenshot="$ABS_OUT" "file://$ABS_IN" >/dev/null 2>&1
[ -s "$ABS_OUT" ] && echo "$ABS_OUT" || { echo "Export failed" >&2; exit 1; }
