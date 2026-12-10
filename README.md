# Vier Gewinnt (Connect Four)

A browser-based Connect Four game written in TypeScript, built as part of the
Web-based Engineering (WBE) course at ZHAW.

**Play it here:** <https://kimberlymo.github.io/vier-gewinnt/index.html>

## Team

- **Kimberly Moorhouse** ([@kimberlymo](https://github.com/kimberlymo))
- **Felix Bieri**: ([@felix-bieri](https://github.com/felix-bieri))

## Features

- Play a two-player game of Connect Four on a 7 × 6 board.
- Detect four-in-a-row wins and draws, and start a new game.
- Save and load the game state in the browser's Local Storage.
- Save and load the game state through the API server.
- Multiple undo is not currently implemented.

## Implementation notes

The game logic and browser interface are written in TypeScript. The browser
interface updates the page directly; it does not use React or a state hook.
Using a state hook was optional for the assignment.

## Development

```bash
npm install
npm run build   # compile TypeScript
npm start      # build and serve locally
```

`npm start` serves the game locally at <http://localhost:3000/index.html>.
