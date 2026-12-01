# chess-timer

A simple two-player chess clock that runs in the browser, built with plain JavaScript and [Tailwind CSS](https://tailwindcss.com/) v4.

The interface has some Indonesian text.

## Features

- Preset times of 3, 10, or 30 minutes per player
- Custom time in whole minutes
- Switch turns by clicking the clock screen or pressing **Space**
- The active player's side is highlighted in green
- Reset button to return to the time selection

## Getting Started

```bash
git clone https://github.com/DrakinoTora/chess-timer.git
cd chess-timer
python3 -m http.server 8000 --bind 127.0.0.1 -d dist
```

Then open <http://localhost:8000>. On Windows, use `python` instead of `python3`.

The compiled CSS is already in `dist/`, so no build step is needed to run the app.

> Opening `dist/index.html` directly from the file system does not work. The script is loaded as a JavaScript module, which browsers block on `file://` pages. Use a local server, such as the command above or the VS Code Live Server extension.

## How to Play

1. Choose a time: **3 min**, **10 min**, **30 min**, or **Custom**.
2. Press **Space** or click the clock screen to start. Player 1 (left) starts first.
3. After each move, press **Space** or click again to pass the turn.
4. When a clock reaches 0:00, the game stops.
5. Press **Reset** to choose a new time.

## Development

You need [Node.js](https://nodejs.org/) and npm.

```bash
npm ci
npx tailwindcss -i ./src/input.css -o ./dist/output.css --watch
```

Keep this running while you edit. Remove `--watch` to build once.

## Project Structure

```
chess-timer/
├── dist/
│   ├── index.html    # page layout
│   ├── config.js     # clock logic
│   └── output.css    # compiled Tailwind CSS
├── src/
│   ├── input.css     # Tailwind entry point
│   └── output.css    # compiled CSS, not used by the page
└── package.json
```

## Known Issues

- **The clock screen is visible before a time is chosen.** It appears below the selection screen. Adding the `hidden` class to `#timer-screen` in `index.html` fixes this.
- **Timing is only accurate to whole seconds.** One shared one-second interval charges each tick to whoever is active at that moment, so a very quick move may cost nothing, while another may cost a full second.
- **No message when time runs out.** The clock stops at 0:00, but the loser is not announced.
- **Custom values below 1 minute** such as `0.5` are rounded down to zero.

## Possible Improvements

- Pause and resume
- Time increment per move
- Millisecond-accurate timing based on timestamps
- A clear time-out message
- Add `node_modules/` to `.gitignore` and remove it from the repository
