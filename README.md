# Riffle

A daily word game in English, French, Spanish and German. Three words were riffled together like a deck of cards, so each
word's letters are still in order but interleaved with the others:

    G R S E A D T L O L U B O P L Y E E   =   GREATLY + SLOPE + DOUBLE

Tap letters left to right (skipping any you like) to pull out a word of 3+ letters.
Each letter can be used once. Clear the strip in as few words as possible: par is 3,
and a long word that wasn't hidden can put you under par. The share result is a
colour barcode showing which word each letter went into, without spoiling the letters.

## Languages

English, French, Spanish and German, picked under Language in Settings. On a first visit
Riffle uses the browser's language if it has it, else English. The choice sets the puzzle
words, the accepted guesses and the interface text, and is remembered. Each language has
its own daily puzzle, progress and stats. Accents are ignored (É, È and Ê are all E; Œ is
OE), as in French Scrabble; so are the Spanish tilde (Ñ is N) and German umlauts (Ä is A),
and ß is SS.

| | Accepted guesses | Secret words |
|---|---|---|
| English | ENABLE word list (public domain), 172,727 words | NGSL 1.2 lemmas, 5-7 letters (1,332) |
| French | npm `an-array-of-french-words` 2.0.0 (MIT, derived from the Letterpress word list), 318,800 words | Éduscol frequency list, 5-7 letters (744) |
| Spanish | npm `an-array-of-spanish-words` 2.0.0 (MIT, derived from the Letterpress word list), 634,956 words | RAE CORPES XXI frequency list (CC BY-SA 4.0), 5-7 letters (1,011) |
| German | npm `all-the-german-words` 1.1.0 (MIT, from the German Wiktionary and the Letterpress word list), 591,154 words of up to 12 letters | DeReWo frequency list (© IDS Mannheim, CC BY-NC 3.0), 5-7 letters (894) |

German makes compound words without end, so its accepted guesses stop at 12 letters: the
full list is three times bigger. Because the German secret words come from a CC BY-NC list,
like the German cards in Words, they must not be used commercially.

To add a language: add its sources under `build/<lang>/`, a `build("<lang>", ...)` line
in `build/build.py`, and an entry in `i18n.js`.

## Files

    index.html, style.css, app.js   the whole app (no build step, no dependencies)
    i18n.js                         interface text and per-language settings
    data/<lang>/answers.json        secret-word pool, most common first (French keeps accents for display)
    data/<lang>/dict.txt            accepted guesses, 3+ letters, a-z only
    build/build.py                  regenerates data/ from build/<lang>/ and ../words/data/<lang>

Daily puzzles are generated in the browser from a seed (`riffle-daily-<n>` in English,
`riffle-daily-fr-<n>` in French, and so on), where #1 is 16 Nov 2026 local time. The generator
picks three distinct words totalling 15-18 letters and interleaves them so no word
shows more than 2 letters in a row and no hidden word appears as a plain substring.
Progress and stats live in localStorage (other languages' keys are prefixed `fr:`, `es:`, `de:`).

## Run locally

    python3 -m http.server 4174 --directory /path/to/mco.dev/static

Then open http://localhost:4174/riffle/.

## Install on a phone

The app is an installable web app: `manifest.webmanifest` describes it, and `sw.js`
is a network-first service worker, so it is always current when online and still
opens offline. Nothing needs bumping on release. The icons in `icons/` are rendered
from the SVG sources by `bash build/icons/render.sh` (needs Google Chrome).

## License

Code by Marc Cohen is licensed under the [Apache License 2.0](LICENSE). If you
redistribute it or build on it, keep the [NOTICE](NOTICE) file with your copy, as the
license requires. I'd also appreciate a credit in your README and on any website or app
you make from it, such as: *Based on [Riffle](https://github.com/mco-gh/riffle) by Marc Cohen.*
Third-party code and data keep their own licenses, as noted above and in `vendor/`.
