#!/bin/bash
# Draws finished videos again with the newest look and the same voice. Nothing is recorded.
# First look:  tools/redraw.sh look core1-5.1-boot [more ids]   writes .build/<id>/sheet.png, one frame per shot
# Then draw:   tools/redraw.sh draw core1-5.1-boot [more ids]   replaces lib/<id>.mp4
# It needs the timing of each voice: .build/<id>/timing.json, or drafts/timing/<id>.json. The voice comes out of the video itself.
cd "$(dirname "$0")/.."; how=$1; shift; bad=0
for i in "$@"; do d=.build/$i; mkdir -p $d
 [ -f $d/timing.json ] || cp drafts/timing/$i.json $d/timing.json 2>/dev/null || { echo "$i: no timing, record it with make-lesson.sh"; bad=1; continue; }
 # a short is cut from its long lesson first
 case $i in *-s[0-9]) [ -f .build/$i.json ] || node video/shorts.mjs ${i%-s?} >/dev/null;; esac
 [ -f $d/voice.wav ] || ffmpeg -v error -y -i lib/$i.mp4 -vn -ar 24000 -ac 1 $d/voice.wav || { bad=1; continue; }
 if [ "$how" = draw ]; then SYNC_ONLY=1 node tools/frames.mjs $i >/dev/null && node video/render.mjs $d $d/out.mp4 && mv $d/out.mp4 lib/$i.mp4 && echo "made $i" || { echo "FAILED $i"; bad=1; }
 else node tools/frames.mjs $i || bad=1; fi
done; exit $bad
