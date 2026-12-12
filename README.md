# 🐱 Cat & Dog 🐶

[![CI](https://github.com/wielkate/cat-dog-tango/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/wielkate/cat-dog-tango/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**Love LinkedIn's Tango as much as I do? Try a pet version.**

Fill the 6×6 grid with cats and dogs. Free, in your browser, nothing to install.

### [▶ Play now](https://wielkate.github.io/cat-dog-tango/)

<p align="center">
  <img src="docs/images/play.gif" alt="A cat's paw taps the info button, a hint explains the next move, pets peek in, the board is solved and confetti falls" width="280">
</p>

## Why you'll like it

- 🐾 **11 222 boards.** Every valid 6×6 board, each in easy, medium and hard. You will not run out.
- 💡 **Hints that teach.** The Hint button fills in one cell and tells you why.
  Every puzzle has exactly one solution and can be solved by pure logic. No guessing.
- 🐕 **Pets drop by.** A cat's paw says hello when you arrive, and now and then a cat or a dog
  peeks in to look at your board. 12 breeds.
- ♿ **Accessible.** Play with the keyboard (arrow keys to move, Enter to change a cell). Every cell and clue
  has a spoken description for screen readers, and an automated axe check runs in CI.
- 📱 **Everywhere.** Works on phone and desktop, remembers the boards you solved, and plays offline once opened.

## UI

<table>
  <tr>
    <td align="center"><img src="docs/images/start-paw.png" alt="A cat's paw covers the info button" width="200"><br><sub><b>A paw says hello</b></sub></td>
    <td align="center"><img src="docs/images/cat-visit.png" alt="A tuxedo cat peeks in from the top of the screen and a paw reaches in from the bottom" width="200"><br><sub><b>A cat and a paw peek in</b></sub></td>
    <td align="center"><img src="docs/images/dog-visit.png" alt="A pug peeks in from the bottom of the screen" width="200"><br><sub><b>A dog does too</b></sub></td>
    <td align="center"><img src="docs/images/hint.png" alt="A highlighted cell and a note explaining why it must hold a cat" width="200"><br><sub><b>Hints explain why</b></sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/images/pause.png" alt="The board is blurred while the game is paused" width="200"><br><sub><b>Pause freezes the clock</b></sub></td>
    <td align="center"><img src="docs/images/boards-menu.png" alt="The boards menu with numbered tiles" width="200"><br><sub><b>Pick any board</b></sub></td>
    <td align="center"><img src="docs/images/info.png" alt="The how-to-play dialog" width="200"><br><sub><b>Rules in one tap</b></sub></td>
    <td align="center"><img src="docs/images/solved.png" alt="A solved board with confetti and the solving time" width="200"><br><sub><b>Solved, with confetti</b></sub></td>
  </tr>
</table>

## The rules

- Fill every cell with 🐱 or 🐶. Tap a cell to cycle: empty → 🐱 → 🐶 → empty.
- No more than 2 identical symbols next to each other, in a row or a column.
- Every row and column has exactly 3 🐱 and 3 🐶.
- `=` between two cells means the same symbol, `×` means different.

## Run it yourself with [development guide](DEVELOPMENT.md).

---

An unofficial fan project inspired by LinkedIn's Tango. Not affiliated with or endorsed by LinkedIn.
