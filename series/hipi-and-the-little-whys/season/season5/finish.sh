#!/bin/sh
# Render, check and package one or more episodes, one at a time.   sh finish.sh 3 4 5      (logs in episodes/epNNN/render.log)
cd "$(dirname "$0")" && for n in "$@"; do d=episodes/ep$(printf %03d $n); { node build.js $n | grep -v '^[0-9]*/[0-9]* ' && node audit.js $n && node output.js $n && python3 words.py $n; } > $d/render.log 2>&1; echo "ep$n done, exit $?"; tail -14 $d/render.log; done
