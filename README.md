<p align="center"><img src="docs/icon.png" width="128" alt=""></p>

# Drumroll Designer

A small desktop app for writing tunes for the **KiwiCo Eureka Crate Programmable Music Box**, the hand-cranked kit where pegs on a drum lift hammers onto eight tone bars.

The drum has **28 steps** and the keyboard plays **C D E F G A B C**. Drumroll Designer lays its grid out like KiwiCo's printable blank drumroll sheet (step 1 at the bottom, notes left to right), so what you see on screen is what you peg onto the drum.

![Drumroll Designer with Frère Jacques loaded](docs/screenshot.png)

## Features

- **Peg grid.** Click or drag across the 28 × 8 grid to place pegs. Ruled lines every two steps match the paper sheet.
- **Tone bars and keyboard entry.** Click the bars or press <kbd>A</kbd>–<kbd>K</kbd> to write notes at the current step and move on. Hold <kbd>Shift</kbd> for chords, <kbd>Space</kbd> for a rest.
- **Playback.** Hear the drumroll looped like the real drum, with adjustable crank speed.
- **Import.** Bring in **MIDI files**, **ABC notation** or plain **letter notes** (`E D C D E E E`, `C4 F#4 G4`). The importer:
  - picks a melody track automatically (MIDI) or lets you choose
  - transposes into C major when that clearly fits better
  - folds out-of-range notes into the box's one octave, keeping high and low C in the right direction
  - nudges or drops sharps and flats (the box has none)
  - expands ABC repeats and first/second endings
  - splits long tunes into several 28-step drumrolls you can save in one go
- **Editing.** Undo/redo, rotate the whole song earlier or later (it wraps, like the drum), and move every note up or down the scale.
- **Text and peg lists.** Type tunes as text, and copy a numbered peg list to work from while pegging the drum.
- **Songs.** Save songs inside the app, or to `.drumroll` files you can back up and share. Four traditional tunes are included to start from.
- **Fits big screens.** On wide screens it switches to a three-column layout sized to the window, so a maximised 4K window is used properly.

Everything runs offline. No accounts, no network access, no telemetry.

## Install (Linux)

Grab the latest build from [Releases](https://github.com/hiraethsystems/Drumroll-Designer/releases).

**AppImage** (portable, runs from anywhere):

```sh
chmod +x Drumroll-Designer-*-x86_64.AppImage
./Drumroll-Designer-*-x86_64.AppImage
```

AppImages need FUSE 2. On Debian 13 / Ubuntu 24.04 and newer, install it with `sudo apt install libfuse2t64`, or run the AppImage with `--appimage-extract-and-run` instead.

**Debian / Ubuntu package** (adds a menu entry and opens `.drumroll` files):

```sh
sudo apt install ./drumroll-designer_*_amd64.deb
```

## Build from source

Needs Node.js 20 or newer.

```sh
npm install
npm start          # run it
npm run dist       # build the AppImage and .deb into dist/
```

The whole interface is `app/index.html` (plain HTML, CSS and JavaScript, no framework). `main.js` and `preload.js` only add the window and the native Save/Open dialogs.

## Song text format

One token per step, separated by spaces or new lines:

| Token | Meaning |
| --- | --- |
| `C` `D` `E` `F` `G` `A` `B` | the low C up to B |
| `C'` | the high C |
| `C+E+G` | several notes on one step |
| `-` | a rest |

## Where to find tunes

Folk and traditional tunes in ABC notation: [abcnotation.com](https://abcnotation.com/). Public-domain classical MIDI files: [The Mutopia Project](https://www.mutopiaproject.org/). The box only plays one octave of C major, so simple melodies work best.

## Releases

Publishing a release on GitHub (or pushing a tag like `v1.1.0`) builds the AppImage and `.deb` on GitHub Actions and attaches them to that release.

## Licence

MIT, see [LICENSE](LICENSE). The bundled Barlow font is under the SIL Open Font Licence (`app/fonts/OFL.txt`).

Not affiliated with or endorsed by KiwiCo. "KiwiCo" and "Eureka Crate" are their trademarks, used here only to say which music box this works with.

Made by Aisling (Hiraeth Systems).
