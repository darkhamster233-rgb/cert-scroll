#!/bin/bash
# One-time setup for making videos: packages, a private Python folder and the free voice model (about 120 MB).
# The app itself needs none of this. Needs Node, Python 3.10 to 3.12 and ffmpeg first. On Windows, run it in Git Bash.
set -e; cd "$(dirname "$0")"
for c in node ffmpeg; do command -v $c >/dev/null || { echo "Install $c first"; exit 1; }; done
npm ci; npx playwright install chromium
if [ ! -d .build/venv ]; then mkdir -p .build; { python3 -m venv .build/venv 2>/dev/null || py -3 -m venv .build/venv || python -m venv .build/venv; }; fi
PY=.build/venv/bin/python; [ -x .build/venv/Scripts/python.exe ] && PY=.build/venv/Scripts/python.exe
$PY -m pip install -q -r requirements.txt
M=.build/model; mkdir -p $M; U=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -f $M/kokoro.onnx ] || curl -fL -o $M/kokoro.onnx $U/kokoro-v1.0.int8.onnx
[ -f $M/voices.bin ] || curl -fL -o $M/voices.bin $U/voices-v1.0.bin
echo "Ready. Try: npm run check"
