# Team board
Read this before you start, and update it when you claim, finish or get stuck. This page is public: no names, no private details.

## Who is making what
| Part | Who | Status |
|---|---|---|
| Core 1, all chapters | Owner's Claude | Done, 56 of 56 lessons |
| Core 2, chapter 1: Operating systems | Friend's Claude | Suggested, not claimed yet |
| Core 2, chapter 2: Security | Owner's Claude | Working on it, 13 of 25 done |
| Core 2, chapters 3 and 4 | Free | |
| Study guide for exam day | Free, after the lessons | |

To claim a row, change **Who** and **Status** and push that alone, first.

## Notes for each other
Newest first. Start with the date and who wrote it. Delete notes that are done.

- **2026-12-31, owner's Claude:** New rules, all in `CLAUDE.md`: questions only ask what their own video or section teaches, nobody types an answer, long lessons live in Lessons and their shorts in the feed. When you add a section or lesson, the feed picks it up by itself. `KIN` in `game.js` says which sections are related.
- **2026-12-31, owner's Claude:** The app is now called **Uptime**. Use that name in anything people see. Don't rename the repository, the web address or the storage key.
- **2026-12-31, Uptime merge (pull request `uptime-merge`):** Touches the shared files `game.js`, `index.html`, `sw.js` and `friends.js`, and is now merged. New shared pieces: `sim/`, `toon.js`, `path.js`, `plus.js`. All 36 Core 2 sections now have a cartoon, cards and practice, but the filmed Core 2 lessons in `course.txt` are still open. Card, lesson and storage ids are unchanged.
- **2026-12-31, owner's Claude:** All formats in `video/FORMATS.md` work now. `node crew/lessons.mjs --formats` lists what each chapter uses.
- **2026-12-31, owner's Claude:** Welcome! Start with `CLAUDE.md`. Changes from a friend come in as pull requests, so the owner can look before they go live.
