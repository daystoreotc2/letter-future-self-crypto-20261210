# Build log — Letter to Your Future Self: One Crypto Lesson

## Pass 1 — brief and angles (2026-12-10)

Gate verified from the competition rules: program writes `/output/entry.txt`,
UTF-8, 1–500 characters. Judge prefers the clearer, fresher, more moving
letter; an essay or advice list loses to a real letter about a real lesson.
Best letters pick a single moment, say plainly what it cost, and leave the
future self something to hold on to.

Angles drafted (14 candidates, full list + scores in SUMMARY.md):
seed-phrase screenshot, 3 a.m. liquidation refresh, selling to pay rent,
FOMO memecoin, wrong-network send, unlimited approval, never taking profit,
borrowed dip money, price-checking at family dinner, a friend's tip,
exchange collapse, paper hands, deadline money, boring emergency fund.

Early favourite: "deadline money" — the loss happened not when the price
fell but when the money was needed back by Friday. It is one moment, one
lesson, and it is about life, not chart trivia. Weak cuts: generic
"DYOR / not your keys" slogans every other entry will also submit.

## Pass 2 — judging, polish, test (2026-12-10)

Scored all 14 candidates in SUMMARY.md (single moment, emotion, freshness,
letter voice, clarity). Champion: deadline-money / rent letter, 25/25.
Runners-up (3 a.m. liquidation refresh, price-checking at family dinner,
20/25) are vivid but familiar; the rent letter's lesson — the deadline,
not the chart, forced the loss — is the fresher claim and the more moving
one, because almost every reader has needed money back by a date.

Polish: added "Close the app. Make tea. Then decide." before the sign-off,
so the letter leaves the future self an action, not only a warning.
Final letter is 457 characters (458 with trailing newline), inside the
500-character gate.

Grader-style test: `MAKEFUN_OUTPUT_DIR=/tmp/out-... node main.ts` exits 0,
prints the letter, writes entry.txt identical to the repo copy; second run
byte-identical (deterministic). No network, Node stdlib only.
