#!/bin/bash
# usage: make.sh OUTPUT.mp4   (needs python3+numpy+pillow, gcc, ffmpeg)
set -eo pipefail
here=$(cd "$(dirname "$0")" && pwd); w=$(mktemp -d); trap 'rm -rf "$w"' EXIT
python3 "$here/plan.py" "$w"; gcc -O3 -march=native -ffast-math "$here/render.c" -o "$w/render" -lm
python3 "$here/music.py" "$w" & pids=$!
for i in 0 1 2 3; do
  a=$((i*2070/4)); b=$(((i+1)*2070/4)); echo "file seg$i.mp4" >> "$w/list"
  "$w/render" "$w" $a $b | ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s 1080x1920 -r 60 -i - -vf scale=out_color_matrix=bt709 -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
    -c:v libx264 -preset veryfast -crf 19 -maxrate 18M -bufsize 36M -pix_fmt yuv420p -threads 1 "$w/seg$i.mp4" & pids="$pids $!"
done
for p in $pids; do wait $p; done
ffmpeg -v error -y -f concat -i "$w/list" -i "$w/music.wav" -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.5 -ar 48000 -c:a aac -b:a 192k -movflags +faststart -shortest "$1"
