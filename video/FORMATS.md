# Video formats
Scrolling should feel like a real feed. **Every chapter needs at least five formats, and two lessons in a row never look the same.** `npm run check` fails when a finished chapter has fewer than five formats, more than two plain lessons, or two alike in a row. `node crew/lessons.mjs --formats` lists them.

## Start from something that really happens
At least half of the lessons in a chapter tell a real situation: someone's screen goes black before a meeting, a café's Wi-Fi dies every lunch, a printer jams on payday. Show the symptom first, then what a technician checks, in order, then the fix. Make the people and companies up.

## What popular shorts share
Open on something odd in the first second. Change the picture every 2 to 4 seconds. Keep the camera moving. End on a twist. Borrow the format only: characters, art and scripts are always our own.

## The formats
| Scene type | What it looks like | Good for | File |
|---|---|---|---|
| `story` | Cartoon with Pip, Max, Dot and the crook | Real situations, cause and effect | `fresh.js` |
| `call` | A help desk phone call with two voices | Asking the right questions | `real.js` |
| `pov` | Filmed by the technician, with a REC overlay | Walking to the problem | `real.js` |
| `case` | Detective board with photos and red string | Finding the cause | `real.js` |
| `choose` | "What would you do?" with a health bar | First steps, safety | `real.js` |
| `count` | Countdown, five to one | Warning signs | `real.js` |
| `news` | Breaking news | One big failure | `real.js` |
| `er` | Emergency room for gadgets, with a heart monitor | Phones and hardware | `real.js` |
| `wipe` | Broken and fixed, side by side | Anything you can see | `real.js` |
| `ticket` | A help desk queue that fills up and clears | Many small problems | `real.js` |
| `endnotes`, `endlock` | Sticky notes, or phone notifications | The last line, instead of the plain `end` | `real.js` |
| `chat` | Text messages, two voices | Advice for a friend | `looks.js` |
| `tier` | Tier list | Comparing things | `looks.js` |
| `guess` | Guess before the timer ends | Names and shapes | `looks.js` |
| `"look":"space"` | Planets and stars | Big ideas | `looks.js` |
| `zoom` | One endless zoom | Things inside things | `fresh.js` |
| `inside`, `stack` | Cutaway layers, dropping blocks | How it's built | `fresh.js` |
| `swipe` | Profile cards | Types of something | `fresh.js` |
| `split`, `receipt` | Who does the work, a bill | Duties, costs | `fresh.js` |
| `race`, `board`, `chalk` | Racing bars, airport board, blackboard | Speeds, records, addresses | `fresh.js` |
| `hook`, `list`, `steps`, `duo`, `trap`, `end` | The plain look | Use sparingly, never as the main part of two lessons in a chapter | `scenes.js` |

The rule about `hook`, `trap` and `end` is about the names of the scenes, not how they look. A story's hook, trap and ending are part of the story: `"trap": {"type": "story"}`.

A new idea becomes a new scene type that everyone can use. Add it to this table.
