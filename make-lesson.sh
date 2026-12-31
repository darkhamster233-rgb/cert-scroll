#!/bin/bash
# Turns lesson files into finished videos and adds them to the archive.
# Usage: ./make-lesson.sh core1-2.5-devices [more ids]
# Needs: ffmpeg, node with playwright, python packages kokoro-onnx and soundfile.
set -e; cd "$(dirname "$0")"; B=.build; M=$B/model; mkdir -p $M lib
U=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -f $M/kokoro.onnx ] || curl -sfL -o $M/kokoro.onnx $U/kokoro-v1.0.int8.onnx
[ -f $M/voices.bin ] || curl -sfL -o $M/voices.bin $U/voices-v1.0.bin
node crew/lessons.mjs --draft
python3 video/voice.py $(for i in "$@"; do echo lessons/$i.json; done) $B $M
for i in "$@"; do node video/render.mjs $B/$i lib/$i.mp4; echo "made $i"; done
[ -f crew/src_study.html ] && node crew/build.mjs
node crew/lessons.mjs
