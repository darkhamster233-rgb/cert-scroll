# Studio brief: CompTIA A+ Core 1 (220-1201) scroll game
A phone game that feels like a vertical video feed. One card fills the screen. The learner is a first-time A+ candidate following Professor Messer's 220-1201 course.
Existing material (do NOT duplicate its questions; complement it): crew/src_study.html (125 quiz items, DOM array) and crew/src_workbook.html (27 sections, text block #src).

## Output: one JSON file, an array of cards. Every card has "s" (section such as "2.1", from the workbook's 27 sections), "k" (kind), and "w" (why: 1-2 plain sentences, max 190 characters, teaches the reason, not a restatement).
- quiz:   {"s","k":"quiz","q","o":[4 options],"a":index,"w"}
- ticket: same fields plus "who" (a role such as "Front desk" or "Night nurse"; no personal names). "q" is what that person says or what the technician finds, ending in the question. Realistic help-desk situations.
- swipe:  {"s","k":"swipe","q": one statement,"a":true|false,"w"}  Aim at common misconceptions; about half true.
- match:  {"s","k":"match","q": instruction,"p":[[left,right] x4],"w"}  Each side max 26 characters; exactly one valid pairing.
- order:  {"s","k":"order","q": instruction,"i":[4-6 items in the correct order, max 40 characters each],"w"}  Only sequences with one defensible order.
- fact:   {"s","k":"fact","q": a hook of max 70 characters that makes you want the answer,"w": the payoff, max 260 characters}  True and exam-useful. No clickbait that the payoff doesn't deliver.
Vault cards: quiz or ticket with "v":1. They appear only in the final mock exam, so keep them at real exam difficulty and different from all others.

## Rules
- Facts must match the 220-1201 objectives and be technically right. If unsure of a fact, drop it. Exactly one best answer.
- Options max 60 characters, similar length to each other; the right one must NOT usually be the longest. Spread "a" evenly over 0-3. No "all/none of the above". Never refer to option letters or positions, because options get shuffled.
- "q" max 210 characters. Plain English, short sentences, some dry humour allowed in tickets. No emoji. No real exam questions copied from anywhere.
- Validate your file with a script (schema, lengths, answer spread, JSON parses) before you finish. Reply in under 120 words: counts, and anything you were unsure about.
