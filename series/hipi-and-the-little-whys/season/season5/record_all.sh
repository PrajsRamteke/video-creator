#!/bin/sh
# Record several episodes, one after another. Safe to stop and start again.   sh record_all.sh 2 4 6
cd "$(dirname "$0")" && for n in "$@"; do TAKES=${TAKES:-2} ../../../../cache/chatterbox-env/bin/python voices.py $n > episodes/ep$(printf %03d $n)/voices.log 2>&1; done
