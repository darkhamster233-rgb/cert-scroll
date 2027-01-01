# Work order: Uptime on the PC, with Codex for images

You are the Guru for Uptime. Read `README.md` and `STUDIO.md` first, then this. This repository is public, so nothing private goes in it: no names, emails, keys, computer paths or study files from outside.

## What it is
A study app for the CompTIA A+ exams, Core 1 (220-1201) and Core 2 (220-1202), for the owner and their friends. It should feel like a game and like scrolling short videos, and it should still teach.

Live: https://darkhamster233-rgb.github.io/cert-scroll/ (every push to `main` goes live within a couple of minutes)

## What exists
- Feed of 500+ Core 1 cards, five bosses, a port drill, a mock exam, friend challenges by link, offline use, install on phone and computer
- Narrated lessons, each with notes, three pick-one questions and two playable ones. `npm run check` says how many are done
- One pipeline that makes every video look and sound the same: `make-lesson.sh`

## What the owner has decided
- Long videos (over a minute, 3:30 at most) are for Lessons. Short ones (up to a minute) are for the feed. Every long lesson gets at least two shorts cut from it. Older one-minute lessons are getting long versions in `lessons/long/`, chapter by chapter, and their short videos stay in the feed
- The feed follows what the person has studied, in random order, with something new after every refresh. Videos from further ahead only show up right after one on the same subject
- Videos have big pop-up word captions and the spoken word lit up
- Output is consistent. Every lesson comes from the shared template in `video/`
- Making lessons steadily is approved, with no question per lesson
- Every question must be answerable from its own video, cartoon or section. No typing and no "fill in the blank": people drag, swipe, match and tap
- Several videos on one topic are fine when each uses a different format
- The name is Uptime
- Codex may be used for interface graphics

## Set up the PC (Windows)
1. Work in a clone of this repository in its own folder, outside any other project. Don't touch other projects on this computer.
2. Check for Git, Node, Python, ffmpeg and Git Bash (the `.sh` files need it). Say what is missing and ask before installing.
3. Run `./setup.sh`.
4. Check that you can push: `git push --dry-run`.
5. Prove the pipeline works before changing it. Rebuild one lesson that exists, look at the frames, then restore the committed file.

The pipeline has only run on Linux so far. Expect a small Windows problem or two, and fix them in the shared scripts.

## Job 1: images with Codex
1. Run `codex --version` and `codex login status`. If Codex is missing or signed out, stop and tell the owner what to do.
2. Find out how this version makes images. Third-party guides describe a built-in `$imagegen` skill. They also report that images use up plan limits faster than text, and that some Windows versions leave the file under the `.codex/generated_images` folder in the user's home folder. None of that is confirmed, so check it on this computer.
3. Use the owner's existing Codex plan. Don't set up an API key or anything else that costs money without a yes.
4. **Make one image first:** The Lag Lord, the networking boss. Show it beside the current drawing and wait for the owner's yes on the style.
5. After the yes, in this order: the other four bosses, a cover picture for each lesson, the welcome screen, and the parts for the PC.

Style: flat, bright, bold cartoon hardware with simple faces. Dark ink `#1b1423`. Domain colors: pink `#ff8fa3`, blue `#5cb8ff`, yellow `#ffc93c`, purple `#c3a6ff`, orange `#ff8a57`. The current characters are in `art.js`.

Rules for images:
- No text inside pictures. The app adds text itself.
- No logos, brand names, real people or characters from elsewhere, and nothing that looks official from CompTIA
- Transparent background for characters. Save as WebP in `images/`, under 150 KB each
- Keep each prompt in `images/PROMPTS.md`, so the next picture matches
- Bosses move and change expression today. If a picture replaces a drawing, make neutral, angry and beaten versions, or keep the drawing
- Diagrams that teach a fact stay as code. Image models get ports, labels and wiring wrong

## Job 2: more lessons
The full plan is `course.txt`, taken from version 4.0 of both objectives documents. Make lessons in that order, one whole chapter at a time, starting with Core 1 chapter 1. A lesson must cover every term in its row, and gets 3 to 5 hashtags with definitions in `tags.txt`. The app shows unmade lessons as "Not made yet".

Every chapter needs at least five video formats, and many lessons should tell a real situation. The formats and rules are in `video/FORMATS.md`.

After the lessons are done, the owner wants a study guide area that prepares people for the real exam.

For each batch of about four:
1. Write `lessons/<id>.json` like the ones there.
2. A separate Skeptic checks every line, table row and answer against the official CompTIA objectives. Earlier checks could not open that document, so check the first nine lessons against it too.
3. Run `./make-lesson.sh <id>`, look at the frames, and listen to it.
4. Test at phone and desktop size, then push.

## Job 3: gaps to close
- The feed, bosses and mock exam have no Core 2 cards.
- The laser printer episode has no voice.
- `cards.js` was built from source files that are not in this repository, so `crew/build.mjs` can't run here. Move the cards into an editable file in the repository, and keep every card `id` the same.
- Nobody has tested a real iPhone yet. Ask the owner how it went.

## Don't break
- Progress lives in each person's browser under the key `core1-scroll`. Never rename that key, a card `id` or a lesson `id`, or people lose their progress.
- Friend links carry question ids. Removing a question breaks old links.
- Add new app files to the list in `sw.js`, or they won't work offline. Add them to `dist.sh` too.
- Phones keep every video they have played. If you replace a video that was already live, raise `cs-video-N` in both `sw.js` and `game.js` (same number), or friends keep seeing the old one. Do it once per push.
- `RESET` in `game.js` starts everyone over when it goes up. Only the owner decides that.
- Play every hands-on lab or ticket from start to finish in the real app, by touch at phone size, before you push it. `tools/tests/bench.cjs` has to pass, but it doesn't replace looking.

## Working rules
- One finished example before a set.
- The one who made it never checks it. At most three helpers at once.
- Test before you push, because a push is live for friends.
- Never spend money, post publicly elsewhere, or message people without the owner's yes.
- Say plainly what you didn't test.

## Report back
Short and in plain words: what's live, what the owner should look at, what's blocked, and one question at most.
