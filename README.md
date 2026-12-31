# Cert Scroll
A study app for CompTIA exams, starting with A+ Core 1 (220-1201) and Core 2 (220-1202): a swipe feed, boss fights, a mock exam, and an archive of one-minute narrated lessons with notes and questions.

| Folder | What's in it |
|---|---|
| `lessons/` | One file per lesson: script, scenes, notes, questions |
| `course.txt` | The whole course in order: every chapter, every lesson, what each must cover |
| `tags.txt` | The hashtags on each video and what they mean |
| `extras/` | Videos that aren't lessons, like how to install |
| `art/` | Pictures: five bosses in five poses, PC parts, chapter badges and menu icons |
| `lib/` | The finished videos, one per lesson |
| `video/` | The shared look, voice and captions. Every video comes from here |
| `tools/` | App tests, test frames, and the picture orders for Codex |
| `crew/` | Card sources and the checks |
| `index.html`, `game.js`, `friends.js`, `art.js`, `sw.js` | The app. Installs on phones and computers and works offline |
| `icons/`, `fonts/` | Drawn by `crew/icons.mjs`, and open-license fonts |

**Working together:** `CLAUDE.md` has the rules, `TEAM.md` shows who is making what. Set up once with `./setup.sh`. Every pull request is checked by itself.
**Add a lesson:** write `lessons/core2-2.7-hardening.json` like the others, then run `./make-lesson.sh core2-2.7-hardening`.
**Run it:** `npx http-server .` and open the address it prints.

House format: 30 to 60 seconds, opens with a hook, has one trap, ends with "Remember", three questions. `crew/lessons.mjs` refuses anything else. How we work is in `STUDIO.md`.

The voice is Kokoro (Apache 2.0). Not affiliated with CompTIA.

**Online:** https://darkhamster233-rgb.github.io/cert-scroll/. GitHub Pages serves the `main` branch, so every push goes live by itself.

There is no server and there are no accounts. Progress stays on each device, and friend challenges travel inside the link.
