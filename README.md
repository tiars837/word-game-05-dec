# Vowel Vault — Crack the Word Vault

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/tiars837/word-game-05-dec/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/tiars837/word-game-05-dec/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

An entry for the [make.fun](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) bounty
"Build a Word Game People Want to Play".

## The game

Someone stole every vowel from the words and locked them in a vault. You hold the five
vowel keys — **A E I O U** — and nothing else.

Each round a word appears with its vowels stolen. Put the vowels back **in order, left to
right**, by clicking a vowel tile or pressing its key. A right vowel opens its lock; a wrong
one trips the alarm: −10 points and one key gone. Crack the word before the 45-second timer
runs out or your 3 keys are gone. Six rounds per game; score 100 per word plus time and
streak bonuses.

The twist: you never type a consonant. The game is not about knowing the word — it is
about hearing it. Read the hint, say the word in your head, and the missing vowels give
themselves away.

## Play it

Serve `game/` with any static server and open `index.html` in desktop Chrome. No install,
no network: every script, style and sound is a local file or built in the browser.

```
cd game && python3 -m http.server 8000
```

## Files

- `main.ts` — the entrypoint: copies `game/` and `screenshots/` to `/output` and writes
  `/output/dossier.json` with `buildDossier` from `vendor/makefun-game.ts`.
- `game/index.html`, `game/style.css` — the page and its look.
- `game/src/words.js` — the word list with hints.
- `game/src/audio.js` — WebAudio sound effects (no audio files).
- `game/src/main.js` — the game: rounds, timer, keys, scoring, feedback.
- `screenshots/` — real renders of the game in a browser.
- `vendor/makefun-game.ts` — make.fun's dossier library, unchanged from the kit.

## License

MIT — see [LICENSE](LICENSE).
