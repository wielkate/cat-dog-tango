# Development guide

Technical notes for **Cat & Dog**.

For what the game is and how it looks, see the [README](README.md).

## Tech stack

- **Node.js 26**: the JavaScript runtime that runs the development tools (Vite, TypeScript)
  on your computer; the game itself runs in the browser.
- **npm**: the package manager that comes with Node.js and installs the tools listed in
  `package.json`.
- **TypeScript**: JavaScript with static types, so mistakes such as a misspelled property
  are caught by the compiler.
- **Vite**: a development server that reloads the page when you save a file, and a build tool
  that bundles the project into static files.
- **Vanilla DOM**: the page is built with the browser's own DOM API, with no UI framework.
  The game has no runtime dependencies.
- **Vitest** and **Playwright**: unit tests (90% coverage required) and end-to-end tests in a real browser.
- **ESLint**, **Prettier** and **Husky**: lint and format the staged files on every commit.

## Getting started

### 1. Install Node.js and npm

npm is installed together with Node.js. The project needs **Node 26**.

- **Installer:** download Node.js 26 from <https://nodejs.org> and run it.
- **Version manager (recommended):** [nvm](https://github.com/nvm-sh/nvm)

  ```bash
  nvm install 26
  nvm use 26
  ```

### 2. Install the dependencies and start the game

```bash
npm install
npm run dev
```

Then open the address Vite prints (by default <http://localhost:5173>).

### 3. Commands

| Command                   | What it does                                                                                                                       | When to use it                                                       |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `npm install`             | Downloads every dependency listed in `package.json` into `node_modules/` and updates `package-lock.json` if needed.                | Once after cloning, and after changing dependencies.                 |
| `npm run dev`             | Starts the Vite development server with hot reload: the page updates whenever you save a source file. Stop it with `Ctrl+C`.       | While developing.                                                    |
| `npm test`                | Runs every unit test once with Vitest and exits.                                                                                   | Before every commit and pull request.                                |
| `npm run test:coverage`   | Runs the tests and prints a coverage report; fails when coverage is below 90%. DOM-only files are excluded (see `vite.config.ts`). | Before a pull request.                                               |
| `npm run build`           | Type-checks with `tsc`, then bundles the game into `dist`.                                                                         | To check that the production build works.                            |
| `npm run preview`         | Serves the built `dist` folder locally.                                                                                            | To try the production build, as the end-to-end tests do.             |
| `npm run test:e2e`        | Builds the game and drives it in a real browser with Playwright (`e2e`).                                                           | Before a pull request. First run: `npx playwright install chromium`. |
| `npm run lint:fix`        | Fixes what ESLint can fix, then formats everything with Prettier.                                                                  | When lint or the formatter complains.                                |
| `npm run export:pet-svgs` | Writes every cat and dog picture as an `.svg` file into `example/pets`.                                                            | After changing the pet artwork.                                      |

## How it works

- **Boards.** All 11 222 valid boards are stored in `src/data/boards.json`, with one puzzle per
  board and level in `easy.json`, `medium.json` and `hard.json`. `scripts/generate-puzzles.mjs`
  makes them (deterministically): it removes cells and adds `=` / `×` hints while the solution
  stays unique. The file header explains the storage format.
- **Hints.** `findHint` in `src/hints` tries the simple rules first (edge hint, neighboring pair,
  sandwich, full line), then lookahead (assume a symbol, let the simple rules run, a broken rule
  means the other symbol). The generator only keeps puzzles this can explain to the end:
  easy puzzles need the simple rules only, medium and hard may need lookahead.
  `scripts/deduction-solver.mjs` mirrors those steps; keep it in step with `src/hints/`.
- **Pets.** `VisitScheduler` sends one visitor at a time, first after 10–25 seconds and then every
  45–100 seconds. The visit is a cat or a dog or a reaching paw.

## Example board

Board 1 on the easy level, as the game starts and when solved. How the data is stored and
decoded is explained at the top of [`scripts/generate-puzzles.mjs`](scripts/generate-puzzles.mjs).

| Start                                                    | Solved                                              |
| -------------------------------------------------------- | --------------------------------------------------- |
| ![Board 1 at the start](example/example_start_board.png) | ![Board 1 solved](example/example_solved_board.png) |

## Project structure

```
cat-dog-tango/
├── .github/workflows/
│   ├── ci.yml            lint, type check, unit tests with coverage, build and end-to-end tests
│   ├── deploy.yml        publishes master to GitHub Pages
│   └── deploy-test.yml   publishes a pull request or branch as a test site
├── .husky/pre-commit     runs lint-staged (ESLint and Prettier on the staged files)
├── .run/
│   └── Run Application.run.xml  WebStorm run configuration that starts `npm run dev`
├── docs/
│   └── images/               the screenshots and the GIF shown in README.md
├── e2e/                  Playwright end-to-end tests, one spec file per area of the game
├── example/
│   ├── example_start_board.png   board 1 (easy) at the start
│   ├── example_solved_board.png  board 1 solved
│   └── pets/                 every cat and dog drawing as .svg (made by `npm run export:pet-svgs`)
├── public/
│   ├── favicon.svg           the browser-tab icon (a cat and a dog)
│   ├── apple-touch-icon.png  the same icon as a 180×180 PNG for iOS home screens
│   ├── icon-192.png, icon-512.png, icon-maskable-512.png  the icon for installing the game as an app
│   ├── social-preview.png    the 1280×640 image shown when a link to the game is shared
│   └── manifest.webmanifest  the app name, colours and icons used when the game is installed
├── scripts/
│   ├── generate-puzzles.mjs  generates src/data (all boards and their puzzles)
│   ├── clue-index.mjs        ClueIndex class: counts the boards that fit a set of clues
│   ├── export-pet-svgs.mjs   writes every pet drawing as an .svg file into example/pets/
│   └── deduction-solver.mjs  solves a puzzle with the steps of the hint button (simple rules, then
│                             try-a-symbol) to tell which puzzles the hint can explain to the end
├── src/
│   ├── main.ts               entry point: creates the GamePage and starts it
│   ├── style.css             base styling
│   ├── game/                 the game model and its rules, no DOM
│   │   ├── board-constants.ts  board size and the counting rules
│   │   ├── symbols.ts        the cat and dog symbols and the click cycle
│   │   ├── cell-position.ts  CellPosition, GivenCell, cell keys and the list of all cell positions
│   │   ├── board.ts          Board class: the grid of cells
│   │   ├── line.ts           Line: a row or a column, and helpers to walk along it
│   │   ├── edge-hint.ts      EdgeHint class: an "=" or "×" between two cells
│   │   ├── rules.ts          rule checking functions: which cells break a rule, is the board solved
│   │   ├── solution.ts       Solution: the one correct way to fill the board, and functions that use it
│   │   ├── puzzle.ts         Puzzle: given cells, edge hints and the solution of one board
│   │   ├── board-address.ts  BoardAddress: reads and writes the open board in the page address (#hard/123)
│   │   ├── puzzle-library.ts PuzzleLibrary class: decodes puzzles from src/data and picks the next board
│   │   ├── puzzle-game.ts    PuzzleGame class: one puzzle being played (clicks, undo, hint, solve)
│   │   ├── difficulty.ts     the difficulty levels and their labels
│   │   ├── change-history.ts ChangeHistory class: change history used by the undo button
│   │   └── solved-boards.ts  SolvedBoards class: solved boards per level (localStorage)
│   ├── hints/                the hint button
│   │   ├── hint.ts           Hint and findHint(): picks the cell for the hint button
│   │   ├── deduction.ts      Deduction and DeductionKind: a cell that has to hold a symbol, and which rule says so
│   │   ├── hint-deductions.ts  the simple rules that settle a cell (signs, pairs, sandwiches, full lines)
│   │   ├── hint-lookahead.ts   the fallback: assume a symbol and look for a broken rule
│   │   ├── hint-explanation.ts the sentence and the related cells shown for each kind of rule
│   │   ├── hint-note-view.ts HintNoteView class: shows the explanation beside the board
│   │   └── hint-note.css     the light-yellow note beside the board and the hint highlights
│   ├── board-menu/           the boards drawer
│   │   ├── board-menu.ts     BoardMenu class: the boards (thousands, hundreds, numbers)
│   │   ├── board-ranges.ts   splitting the boards into ranges and counting solved ones
│   │   ├── menu-drawer.ts    MenuDrawer class: opens and closes the drawer
│   │   └── board-menu.css    styling of the boards drawer
│   ├── ui/                   the page: board, buttons, timer
│   │   ├── game-page.ts      GamePage class: connects the page to the game, the stopwatch and the progress
│   │   ├── board-view.ts     BoardView class: builds the DOM for the board and positions the hints
│   │   ├── cell-label.ts     the spoken description of a cell and of an edge hint, for screen readers
│   │   ├── cell-navigation.ts  which cell an arrow key moves to
│   │   ├── difficulty-picker.ts  DifficultyPicker class: difficulty buttons
│   │   ├── stopwatch.ts      Stopwatch class
│   │   ├── timer-display.ts  TimerDisplay class: shows the stopwatch time
│   │   ├── info-dialog.ts    InfoDialog class: the "how to play" dialog
│   │   ├── start-paw.ts      the cat's forearm that reaches down and covers the ⓘ button once per session (skipped with reduced motion)
│   │   ├── arm-placement.ts  where the forearm sits so that its paw covers the button
│   │   ├── start-paw-session.ts  remembers that the forearm has played in this session
│   │   ├── cat-forearm.svg   the drawing of the forearm, inserted into the page as inline SVG
│   │   ├── required-element.ts  finds an element of index.html or fails with a clear message
│   │   ├── controls.css      styling of the difficulty and undo/reset buttons
│   │   ├── draw-attention.ts  scrolls to a button and pulses it (the Next button after a solve)
│   │   ├── background-paw.svg  the faint paw print behind the page
│   │   ├── start-paw.css     the forearm's cover-and-withdraw animation
│   │   ├── panel.css         layout of the title, timer, side buttons and info dialog
│   │   └── error-highlight.css  1-second CSS delay before rule violations turn red
│   ├── offline/              offline play
│   │   ├── service-worker.template.js  the service worker; the build fills in its file list and version
│   │   ├── service-worker-source.ts  fills in the template and lists the files to store
│   │   └── register-service-worker.ts  starts the service worker in the production build
│   ├── pets/                 the cats and dogs that peek in from the screen edges now and then
│   │   ├── pet-breeds.ts, pet-breed.ts  the 12 breeds (6 cats, 6 dogs) and their colours
│   │   ├── pet-artwork.ts    draws a head or a reaching paw as SVG
│   │   ├── pet-peek-plan.ts  picks the edge, size and where the pet looks, from free space around the board
│   │   ├── pet-peek.ts       one visit: slide in, look around, slide out
│   │   ├── pet-element.ts    builds the page element for a visit
│   │   ├── visit-scheduler.ts  VisitScheduler class: when the next visit happens (skipped with reduced motion)
│   │   ├── weighted-choice.ts, wait.ts  small helpers: a weighted random pick and a promise that waits
│   │   ├── pet-svg-files.ts  the artwork as files, for `npm run export:pet-svgs`
│   │   └── pets.css          the slide-in animation
│   ├── effects/              the celebration when a puzzle is solved
│   │   ├── confetti.ts       Confetti class: the confetti animation
│   │   ├── success-sound.ts  SuccessSound class: plays the success sound
│   │   └── assets/success.wav  the success sound
│   ├── test-support/         helpers shared by the tests (a board from text, a fake localStorage, a fake service worker scope)
│   ├── utils/                stateless helpers
│   │   ├── format-number.ts  writes 11222 as "11 222"
│   │   └── format-duration.ts  writes 83 seconds as "1 min 23 sec"
│   │   (every `<name>.test.ts` file sits next to the `<name>.ts` file it tests)
│   └── data/                 generated: boards.json (all boards) and easy/medium/hard.json (one puzzle per board)
├── .gitattributes        marks package-lock.json as a generated file
├── .gitignore            files Git ignores: node_modules, dist, .idea/
├── .npmrc                npm settings: enforce the Node version
├── .nvmrc                Node version for nvm (26)
├── CLAUDE.md             code style and workflow rules (also read by Claude Code)
├── DEVELOPMENT.md        this file
├── LICENSE               MIT license
├── README.md             the front page: what the game is and how it looks
├── eslint.config.js      ESLint rules
├── playwright.config.ts  end-to-end test settings: builds the game and serves it on port 4173
├── index.html            the page: loads src/main.ts and holds the board, buttons and menu
├── package-lock.json     exact dependency versions, generated by npm (do not edit)
├── package.json          project metadata, npm scripts, Node version, dependencies
├── tsconfig.json         TypeScript compiler settings (strict mode)
├── vite-plugins/
│   └── offline-plugin.ts     writes dist/service-worker.js after every build
└── vite.config.ts        Vite configuration (see below)
```

### Deployment: live game and test build

Two workflows publish to the `gh-pages` branch, which GitHub Pages serves
(Settings > Pages > Source: Deploy from a branch > `gh-pages` / root):

| Address                                          | Built from                                                                                                                 | Workflow                            |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `https://wielkate.github.io/cat-dog-tango/`      | `master`, on every push                                                                                                    | `.github/workflows/deploy.yml`      |
| `https://wielkate.github.io/cat-dog-tango/test/` | PR from this repository (every push to it), or any branch started by hand under Actions > Deploy test build > Run workflow | `.github/workflows/deploy-test.yml` |

There is one test site: the newest test build replaces the previous one. Both sites share one
origin, so they share `localStorage` (solved boards and times). Their offline caches are kept
apart because the cache name contains the site folder.

### Offline play

After the game has been opened once, it opens again without a network, and can be installed
from the browser menu ("Install" or "Add to Home Screen"). Progress is already kept in
`localStorage`, so solved boards and times stay as they are.
