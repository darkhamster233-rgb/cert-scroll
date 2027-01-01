#!/bin/bash
# Turns lesson files into finished videos and adds them to the archive.
# Usage: ./make-lesson.sh core1-2.5-devices [more ids]
# Needs: ffmpeg, node with playwright, python packages kokoro-onnx and soundfile.
set -e; cd "$(dirname "$0")"; B=.build; M=$B/model; mkdir -p $M lib
U=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -f $M/kokoro.onnx ] || curl -sfL -o $M/kokoro.onnx $U/kokoro-v1.0.int8.onnx
[ -f $M/voices.bin ] || curl -sfL -o $M/voices.bin $U/voices-v1.0.bin
# Python: a private copy in .build/venv if there is one, else python3. On Windows, plain python3 is only a shop link.
PY=python3; for p in $B/venv/Scripts/python.exe $B/venv/bin/python; do [ -x $p ] && PY=$p; done; export PYTHONUTF8=1
node crew/lessons.mjs --draft
$PY video/voice.py $(for i in "$@"; do [ -f lessons/$i.json ] && echo lessons/$i.json || echo lessons/long/$i.json; done) $B $M
for i in "$@"; do node video/render.mjs $B/$i lib/$i.mp4; echo "made $i"; done
# shorts for the feed, cut from the long lessons
for f in $(node video/shorts.mjs "$@"); do $PY video/voice.py $f $B $M; s=$(basename $f .json); node video/render.mjs $B/$s lib/$s.mp4; echo "made $s"; done
[ -f crew/src_study.html ] && node crew/build.mjs
node crew/lessons.mjs
