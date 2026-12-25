
# Day 1 — Game Modes & Architecture

## Project
Tic-Tac-Toe AI

**Course:** Software Engineering — Fall 2026  
**Student:** Muhammad Azan Rasheed  
**Roll Number:** BSDSF24A022

## 1. Game Modes

### Local PvP — Player vs Player
- Two players share the same device.
- Player X starts, followed by Player O.
- Both players take alternate turns.
- Works offline.
- Available on website and Android app.

### PvAI — Player vs AI
- Human plays as X.
- AI plays as O.
- Uses the Minimax algorithm.
- Supports Easy, Medium and Hard difficulty.
- Requires an internet connection to access the hosted Flask backend.
- Available on website and Android app.

## 2. Game Mode Selection Screen

- Display two large game-mode cards.
- Local PvP card: Play with a friend.
- PvAI card: Play against AI.
- Use the existing modern dark theme.
- Make the screen responsive for desktop, tablet and mobile.

## 3. Independent Game States

Each mode maintains its own:
- Game board
- Current player
- Turn management
- Winner and draw status
- Scoreboard

Local PvP is managed entirely by React.

PvAI uses React for the interface and Flask for AI calculations.

## 4. Technology Architecture

- Frontend: React
- Development server: Vite
- Backend: Python Flask
- AI: Minimax algorithm
- Android integration: Capacitor
- Hosting: Render (planned)

## 5. No-Database Architecture

- No user registration or login.
- No MySQL or MongoDB.
- Game state is managed in React.
- Scores and preferences can be saved in local storage.
- Flask processes independent AI requests using the board provided by each client.
- No permanent server-side player records.

## 6. Platform Support

| Feature | Website | Android App |
|---|---|---|
| Local PvP | Yes | Yes |
| PvAI | Yes | Yes |
| Offline Local PvP | Yes | Yes |
| Online PvAI | Yes | Yes |

## 7. Day 1 Conclusion

The architecture and requirements for both game modes have been planned. Development will proceed in small, tested steps while preserving the existing React, Flask and Minimax implementation.
