#!/bin/sh
set -eu
cd "$(dirname "$0")"
mkdir -p build output
# Retain all 343 original AAC packets. Only encode the added reaction, compensating
# for the AAC encoder's priming frame by sliding the start of the fade.
ffmpeg -y -v error -i source.mp4 -map 0:a -c:a copy -f adts build/sketch.aac
ffmpeg -y -v error -i ../006-ramesh-stick/source.mp4 -vn -af 'atrim=start_sample=506596:end_sample=742350,asetpts=PTS-STARTPTS,afade=t=in:st=0.154:d=0.11,afade=t=out:st=5.29:d=0.05' -c:a aac -b:a 192k -f adts build/reaction.aac
cat build/sketch.aac build/reaction.aac > build/join.aac
ffmpeg -y -v error -f lavfi -i color=c=black:s=716x1274:r=30:d=8 -i ../006-ramesh-stick/source.mp4 -i build/join.aac \
 -filter_complex '[0:v]trim=end_frame=239,setpts=PTS-STARTPTS,setsar=1[a];[1:v]trim=start_frame=344,setpts=PTS-STARTPTS,setsar=1[b];[a][b]concat=n=2:v=1:a=0[out]' \
 -map '[out]' -map 2:a -c:v libx264 -preset fast -crf 8 -pix_fmt yuv420p -r 30 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a copy -bsf:a aac_adtstoasc build/master.mp4
