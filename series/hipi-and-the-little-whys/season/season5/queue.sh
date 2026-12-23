#!/bin/sh
# Wait for each episode's voices, then check, render and verify it.   sh queue.sh 3 4 5
cd "$(dirname "$0")" && for n in "$@"; do d=episodes/ep$(printf %03d $n); want=$(node -p "require('./$d/script.json').lines.length")
  until [ "$(ls $d/voice 2>/dev/null | grep -c json)" -ge "$want" ]; do sleep 15; done; sleep 5
  echo "== ep$n voices ready $(date +%H:%M)"; awk '{for(i=1;i<=NF;i++) if($i=="match" && $(i+1)<.9) print "weak",$0}' $d/voices.log; node build.js $n --check > $d/check.log 2>&1; cat $d/check.log
  if grep -q 'framing ok' $d/check.log; then WORKERS=${WORKERS:-3} nice -n 12 sh finish.sh $n; else echo "ep$n NOT rendered: fix framing"; fi; echo "== ep$n finished $(date +%H:%M)"; done
