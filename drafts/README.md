# Chapter 4 scripts, ready to record
13 finished scripts for Core 2, chapter 4, with their shorts inside. They are written and fact-checked, and every picture they use is already in `video/pics/`. They need a voice, a drawing and a test.

For each lesson, from the repo root, with the newest `main` merged in:
1. Copy `drafts/<id>.json` to `.build/`.
2. `node video/shorts.mjs <id>` writes the shorts to `.build/<id>-s1.json` and so on.
3. Record the lesson and its shorts with `video/voice.py`.
4. Sketch them with `node tools/frames.mjs <id>` and look at every frame. Then draw them with `video/render.mjs`, at most two at a time.
5. `node drafts/file.cjs <id>`, then `npm run check`.
6. Test the app. See `CLAUDE.md`.

Keep every short under 60 seconds. `core2-4.6-incident-s3` is close, so check it after recording.
Open pull requests of up to four lessons, and leave this folder out of them: `git rm -r --cached drafts` before you commit.
