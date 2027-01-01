# Uptime
A study app for CompTIA exams, starting with A+ Core 1 (220-1201) and Core 2 (220-1202): a swipe feed, flashcards, boss fights, practice exams, a road map of lessons, hands-on SIMs, and an archive of narrated videos with notes and questions. Light and dark mode.

| Folder | What's in it |
|---|---|
| `lessons/` | One file per lesson: script, scenes, notes, questions |
| `course.txt` | The whole course in order: every chapter, every lesson, what each must cover |
| `tags.txt` | The hashtags on each video and what they mean |
| `extras/` | Videos that aren't lessons, like how to install |
| `art/` | Pictures: nine bosses in five poses (6 to 9 are Core 2, drawn by `crew/bosses.mjs`), PC parts, chapter badges and menu icons |
| `lib/` | The finished videos, one per lesson |
| `plus.js`, `plus-cards.js` | Terms, big ideas, questions and tickets for all 63 sections of both exams, and how they turn into feed cards |
| `toon.js`, `toons.js`, `voice/` | The cartoon stories: drawn live in the browser, timed to the voices. No video files |
| `drop.js` | Dragging words into a sentence, for the feed and the road map |
| `story-q.js` | Three questions for every cartoon |
| `path.js`, `path.css` | The road map in Lessons, with practice rounds and section quizzes |
| `sim/` | The SIM tab: 35 labs, 16 help desk tickets and the port games |
| `video/` | The shared look, voice and captions. Every video comes from here |
| `tools/` | App tests, test frames, and the picture orders for Codex |
| `crew/` | Card sources and the checks |
| `index.html`, `game.js`, `usage.js`, `friends.js`, `art.js`, `sw.js` | The app. Installs on phones and computers and works offline |
| `icons/`, `fonts/` | Drawn by `crew/icons.mjs`, and open-license fonts |

**Working together:** `CLAUDE.md` has the rules, `TEAM.md` shows who is making what. Set up once with `./setup.sh`. Every pull request is checked by itself.
**Add a lesson:** write `lessons/core2-2.7-hardening.json` like the others, then run `./make-lesson.sh core2-2.7-hardening`.
**Colors:** the page uses variables (`--bg`, `--fg`, `--surf`, `--soft`, `--pop`...) set at the top of `index.html`, once for light and once for dark. `--ink` is always dark and only goes on bright fills.
**Progress:** everything saved or loaded goes through `tidy()` in `game.js`, which drops damaged pieces and keeps the rest. A new kind of saved data needs a line there, or it’s dropped. `tools/tests/break.cjs` tries to break the app.
**Run it:** `npx http-server .` and open the address it prints.

House format: up to a minute, or up to 3:30 with `"long": true` and `"shorts"` for the feed, opens with a hook, has one trap, ends with "Remember", three pick-one questions and two playable ones. `crew/lessons.mjs` refuses anything else. How we work is in `STUDIO.md`.

The voice is Kokoro (Apache 2.0). Not affiliated with CompTIA.

**The name:** the app was called Cert Scroll until 2026-12-31. The repository, the web address and the `core1-scroll` storage key keep the old name on purpose: changing them would break friends’ links or lose their progress.
**Online:** https://darkhamster233-rgb.github.io/cert-scroll/. GitHub Pages serves the `main` branch, so every push goes live by itself.

There is no server and there are no accounts. Progress stays on each device, and friend challenges travel inside the link.
