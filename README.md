# Tic Tac Toe Game

A simple and interactive Tic Tac Toe game built with HTML, CSS, and JavaScript. Play against a friend or challenge the computer!

## Features

- **Two Game Modes:**
  - Player vs Player (PvP)
  - Player vs Computer (PvC)
- **Smart AI:** Computer opponent with strategic gameplay
- **Responsive Design:** Works on desktop and mobile devices
- **Clean UI:** Modern and intuitive interface
- **Win Detection:** Automatically detects wins and draws

## Files Structure

```
tic-tac-toe/
│
├── tic-tac-toe.html      # Main HTML file
├── tic-tac.css     # Styling
├── tic-tac.js      # Game logic
└── README.md       # This file
```

## How to Play

1. **Download/Clone** all three files (`tic-tac-toe.html`, `tic-tac.css`, `tic-tac.js`)
2. **Place them in the same folder**
3. **Open `tic-tac-toe.html`** in your web browser
4. **Select a game mode:**
   - Click "Player vs Player" to play with a friend
   - Click "Player vs Computer" to play against AI
5. **Take turns** clicking on empty squares
6. **Win** by getting three in a row (horizontally, vertically, or diagonally)

## Game Rules

- Player 1 (X) always goes first
- Players alternate turns
- First player to get 3 marks in a row wins
- If all 9 squares are filled with no winner, it's a draw
- Click "New Game" to restart anytime

## Customization

### Change Colors
Edit `tic-tac.css` to change colors:
- Player X color: `.current-x` and `.cell.x`
- Player O color: `.current-o` and `.cell.o`
- Button colors: `.mode-btn` and `.reset-btn`

### Add Background Image
In `tic-tac.css`, update the `body` style:
```css
body {
    background-image: url('your-image.jpg');
    background-size: cover;
    background-position: center;
}
```

### Adjust Size
Modify `.container` in `tic-tac.css`:
```css
.container {
    max-width: 380px; /* Change this value */
}
```

## Browser Support

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript (ES5)

## Credits

Created as a fun project to learn web development basics.

## License

Free to use and modify for personal and educational purposes.

---

Enjoy the game! 🎮