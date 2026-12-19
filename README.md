# تعلّم مع نور — KG2 lessons

Three lessons for a five-year-old, Arabic and English, every spoken line recorded.

Live: https://tasleeha.github.io/kg2-learn/

- `index.html` + `app.js` + `styles.css` — unit one: shapes and numbers 1–10.
- `letters.html` + `letters.js` — unit two: the letters, eight short parts (four Arabic, four English).
- `colors.html` + `colors.js` — unit three: the colours and the numbers 11 to 20.

## How the site works

Plain static files. No build step, no framework, no external requests except the web font.

Every spoken line is a recorded clip inside one MP3 per language, back to back:

- `ar.mp3` + `en.mp3` + `times.json` — unit one (47 lines each).
- `letters-ar.mp3` + `letters-en.mp3` + `letters-times.json` — unit two (113 and 107 lines).
- `colors-ar.mp3` + `colors-en.mp3` + `colors-times.json` — unit three (69 lines each).

The index maps each line id to `[start_ms, duration_ms, text]`. The player seeks to the
line, plays it, and stops itself at the end. Nothing calls the browser's speech API, so the
lesson plays on a phone with no Arabic voice installed. The third field is the text shown
in the caption under the stage.

## Regenerating the audio

The scripts in this folder produced the sprites. They need Python 3, ffmpeg, and
`pip install edge-tts`.

- `lines.py` — every line of unit one, plus the voice and speed.
- `build.py` — records unit one, trims silence, matches loudness, concatenates, encodes
  48 kbps mono MP3, writes `times.json`.
- `letters_data.py` — the alphabet tables (letter, name, sound, example word, picture),
  the part split, and the lines for unit two.
- `build_letters.py` — records unit two the same way, writes `letters-times.json`, and
  writes the JS tables (`LETTERS`, `PARTS`) that are pasted at the top of `letters.js`.
- `colors_data.py` — the colour table (name in both languages, friendly shape, colour,
  an example a child knows) and the numbers 11 to 20, plus the lines for unit three.
- `build_colors.py` — records unit three the same way, writes `colors-times.json`, and
  writes the JS tables (`COLOURS`, `NUMS`) that are pasted at the top of `colors.js`.

Paths at the top of `build.py` (`OUT`, `SITE_AUDIO`) and `build_letters.py` (`OUT`, `SITE`)
are absolute; point them at your checkout before running. `build_colors.py` writes into the
folder it sits in and keeps its scratch files in `/tmp/kg2/cbuild`.

Voices: `ar-EG-SalmaNeural` for Arabic and `en-US-AvaNeural` for English, both at `-10%`.
Each clip is trimmed of silence at both ends, lifted 3 dB with a limiter, and padded with
120 ms of silence before and 260 ms after so a seek always lands cleanly.

## Editing the lessons

`app.js` and `letters.js` are the source for the screens. To change wording on screen,
edit the `TXT` tables; to change what is spoken, edit the line text in the Python data and
re-run the build, because the audio is recorded, not generated at runtime.

## Two notes

- The pictures on the letter word cards are emoji, so they render with the phone's emoji
  font. All of them are Emoji 11 or older.
- `app.js`, `letters.js` and `colors.js` each carry the same small audio player; it is
  duplicated on purpose so each lesson is a single self-contained file.
