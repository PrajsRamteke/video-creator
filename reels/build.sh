#!/bin/sh
# Usage from project root: sh reels/build.sh 001-giant-ants [preview|final|all]
set -eu
cd "$(dirname "$0")"
root="$PWD"
py="$root/../series/hipi-and-the-little-whys/season/season3/work/env/bin/python"
cd "${1:?Pass the reel folder name}"
mode=${2:-all}
case "$mode" in
  preview|all)
    "$py" ../voice.py
    "$py" score.py
    sh ../mix.sh
    node ../render.js sheet
    ;;
  final) ;;
  *) echo "Choose preview, final or all" >&2; exit 2 ;;
esac
if [ "$mode" != preview ]; then
  node ../render.js still "$(node -p "require('./story.json').cover")"
  node ../render.js
  "$py" ../verify.py
fi
