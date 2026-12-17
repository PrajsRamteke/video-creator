#!/bin/sh
set -eu
ffmpeg -y -loglevel error -i build/voice.wav -i build/score.wav -filter_complex '[0:a]highpass=f=85,acompressor=threshold=0.15:ratio=2.4:attack=7:release=85:makeup=1.45,pan=stereo|c0=c0|c1=c0,aresample=48000[v];[1:a]volume=0.79[m];[v][m]amix=inputs=2:duration=longest:normalize=0,loudnorm=I=-15:TP=-1.8:LRA=7,aresample=48000' -c:a pcm_s24le build/mix.wav
