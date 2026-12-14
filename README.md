# XO – Impossible Level

A Tic-Tac-Toe (XO) game where the computer never loses. The AI looks at every possible move using the minimax algorithm, so the best result you can get is a draw.

Developed by **Sharanu N Dibbadamani**.

## Features

- Unbeatable AI (minimax with alpha-beta pruning)
- Choose your side: play **X** and move first, or play **O** and let the AI start
- Scoreboard for your wins, draws and AI wins
- Winning line is highlighted when the game ends
- X and O are drawn with a small animation
- Works on desktop and mobile screens
- Keyboard friendly, and respects the "reduce motion" setting

## Tech Stack

- HTML
- CSS
- JavaScript (no frameworks, no libraries, no build step)

## Project Structure

```
xo-game/
├── index.html   # page layout
├── style.css    # styling and animations
├── script.js    # game logic and AI
└── README.md
```

## How to Run

No installation is needed.

1. Download or clone the project.
2. Open `index.html` in any modern browser.

If you prefer a local server:

```bash
# Python 3
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## How to Play

1. Pick your side with the buttons at the top (X goes first).
2. Click an empty square to place your mark.
3. Get three in a row (horizontal, vertical or diagonal) to win.
4. Use **New game** to play again. The score stays until you press **Reset score**.

## How the AI Works

The computer uses the **minimax** algorithm. It plays out every possible way the game could continue and picks the move with the best outcome, assuming you also play your best.

- A win for the computer scores `10 - depth`, a loss scores `depth - 10`, and a draw scores `0`. Using depth means the AI prefers a faster win and delays a loss for as long as possible.
- **Alpha-beta pruning** skips branches that cannot change the final decision, which keeps the search fast.
- Tic-Tac-Toe is small enough to search completely, so the AI plays perfectly. If you play well, the game ends in a draw. If you make a mistake, the AI will win.

## Customizing

- **Colors:** change the variables at the top of `style.css` (`--x-color`, `--o-color`, `--bg`, etc.).
- **AI thinking delay:** change the `450` (milliseconds) in the `setTimeout` inside `computerMove()` in `script.js`.
- **Credit text:** edit the `.credit` line and the footer in `index.html`.

## Deploying

Because it is just static files, you can host it for free on GitHub Pages, Netlify or Vercel. For GitHub Pages: push the folder to a repository, then go to **Settings → Pages** and select the main branch.

## Ideas for Improvement

- Add easier difficulty levels
- Add a two-player mode
- Save the score in `localStorage`
- Add sound effects

## License

Released under the MIT License. Feel free to use and modify it.