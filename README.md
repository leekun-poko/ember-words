# ember-words

[![make.fun · Build a Word Game People Want to Play](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leekun-poko/ember-words/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leekun-poko/ember-words/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Ember Words** — a campfire word game where the fire is the clock. You start with 100 seconds of fire and a rack of seven wooden letter logs. Spell a word of three or more letters from the tiles and feed it to the fire for points and a little time back. Find six words on one rack and fresh logs roll in. Use all seven tiles in a single word and it is a BONFIRE: +200 points and +8 seconds, and the flames flare. When the fire dies, the round ends and your rank is named — from First Spark to Ember Master.

The wordplay twist is that time, score and survival are the same resource: every word is both points and fuel, so a fast short word can be the right play when the flames are low, while the seven-letter word hiding in every rack (PLASTER, RETINAS, BLASTER, CERTAIN, GRANITE, SLANDER and their kin) is always worth hunting when the fire is healthy. Each of the six hand-built racks hides 67–110 checked words, and the game tells you how many are still hiding, how many bonfires you have lit and what your best word is. Wrong guesses shake, explain themselves, and cost nothing but the seconds they took. Hints cost 25 points and whisper the first two letters of the longest word still hiding.

Controls — type letters on the keyboard or tap tiles, Enter to feed the word, Backspace to undo a letter, Esc to clear, Shuffle to reorder the logs, H or the Hint button for a hint, M to mute. Sound is synthesized live with Web Audio — no files, no network: the game plays fully offline.

## Run it

```sh
node serve.ts   # then open http://localhost:8080
# hand it in / build the dossier:
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
