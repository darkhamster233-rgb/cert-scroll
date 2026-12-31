#!/usr/bin/env bash
# Smaller copies of the lesson videos in .build/small, for places with a size limit.
# The live site always uses the full-size ones in lib/. Only new or changed videos are made again.
cd "$(dirname "$0")/.." && mkdir -p .build/small
one(){ o=.build/small/$(basename "$1"); [ "$o" -nt "$1" ] && exit 0; nice -n 10 ffmpeg -y -loglevel error -i "$1" -c:v libx264 -preset medium -crf 27 -vf scale=540:960 -threads 2 -c:a aac -b:a 72k -movflags +faststart "$o.part.mp4" && mv "$o.part.mp4" "$o" || echo "FAILED $1"; }
export -f one
printf '%s\n' lib/core*.mp4 | xargs -P 3 -I{} bash -c 'one {}'
du -sh .build/small
