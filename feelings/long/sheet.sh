#!/bin/bash
# bash ../sheet.sh name t1 t2 ... : small pictures of the video at these times, in one sheet
O=${OUT:-/tmp}/sh_$1; rm -rf "$O"; N=$1; shift; node ../render_wide.js sheet "$O" "$@" && ffmpeg -v error -y -framerate 1 -i "$O/%03d.jpg" -vf "tile=${COLS:-3}x$(( ($#+${COLS:-3}-1)/${COLS:-3} )):padding=6" -frames:v 1 -q:v 3 "$O.jpg" && echo "$O.jpg"
