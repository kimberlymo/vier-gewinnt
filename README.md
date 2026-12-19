# Vier Gewinnt (Connect Four)

A browser-based Connect Four game written in TypeScript, built as part of the
Web-based Engineering (WBE) course at ZHAW.

**Play it here:** <https://kimberlymo.github.io/vier-gewinnt/index.html>

## Team

- **Kimberly Moorhouse** ([@kimberlymo](https://github.com/kimberlymo))

## Features

- Play a two-player game of Connect Four on a 7 × 6 board.
- Detect four-in-a-row wins and draws, and start a new game.
- Save and load the game state in the browser's Local Storage.
- Save and load the game state through the API server.
- Multiple undo is not currently implemented.
- Uses React useState to manage the game state

> [!NOTE] The server function (without localstorage) only works locally and not in GitHub Pages!

## Development

```bash
npm install
npm run build   # compile TypeScript
npm start      # build and serve locally
```

`npm start` serves the game locally at <http://localhost:3000/index.html>.
