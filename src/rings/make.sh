#!/bin/bash
# usage: make.sh OUTPUT.mp4 [PRESET.json SONG]   preset "start" = where in the song the video begins
#  (needs python3+numpy+pillow, gcc, ffmpeg)
set -eo pipefail
here=$(cd "$(dirname "$0")" && pwd); w=$(mktemp -d); trap 'rm -rf "$w"' EXIT
python3 "$here/plan.py" "$w" ${2:+"$2"}; read -r F N < <(cat "$w/info"; echo); gcc -O3 -march=native -ffast-math "$here/render.c" -o "$w/render" -lm
if [ -n "${3:-}" ]; then
  read -r st du < <(python3 -c "import json,sys;c=json.load(open(sys.argv[1]));print(c['start'],c['dur'])" "$2")
  ffmpeg -v error -y -i "$3" -vn -ar 44100 -af "asetpts=N/SR/TB,atrim=start=$st:duration=$du,asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st=$(python3 -c "print($du-.9)"):d=0.9" -ac 2 "$w/music.wav"; python3 "$here/muffle.py" "$w/music.wav" "$2"; pids=
else python3 "$here/music.py" "$w" & pids=$!; fi
for i in 0 1 2 3; do
  a=$((i*F/4)); b=$(((i+1)*F/4)); echo "file seg$i.mp4" >> "$w/list"
  "$w/render" "$w" $a $b $N | ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s 1080x1920 -r 60 -i - -vf scale=out_color_matrix=bt709 -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
    -c:v libx264 -preset veryfast -crf 19 -maxrate 18M -bufsize 36M -pix_fmt yuv420p -threads 1 "$w/seg$i.mp4" & pids="$pids $!"
done
for p in $pids; do wait $p; done
lufs=$(ffmpeg -hide_banner -i "$w/music.wav" -af ebur128 -f null - 2>&1 | grep "I:" | tail -1 | grep -oE -- "-[0-9.]+")
af="volume=$(python3 -c "print(-14-($lufs))")dB,alimiter=limit=0.84:level=false"   # static gain: keeps the muffled/open contrast
ffmpeg -v error -y -f concat -i "$w/list" -i "$w/music.wav" -map 0:v -map 1:a -c:v copy -af "$af" -ar 48000 -c:a aac -b:a 192k -movflags +faststart -shortest "$1"
