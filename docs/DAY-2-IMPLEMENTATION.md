
# Day 2 — Game Development

## Project
Tic-Tac-Toe AI

## Date
25 December 2026

## 1. Game Mode Selection
Implemented two game modes:
- Local PvP — two players share one device.
- Player vs AI — one player competes against the AI.

## 2. Local PvP
- Players alternate between X and O.
- Win and draw detection.
- Independent scoreboard.
- New Game functionality.

## 3. Player vs AI
- Human plays as X.
- AI plays as O.
- Flask backend integration.
- Stateless AI move API.

## 4. AI Difficulty Levels

### Easy
Selects a random available move.

### Medium
Uses a 50% chance of Minimax and a 50% chance of a random move.

### Hard
Uses the Minimax algorithm to play optimally.

## 5. Independent Scoreboards
Implemented separate scoreboards for:
- Local PvP
- PvAI Easy
- PvAI Medium
- PvAI Hard

Scores remain available while the application is running.

## 6. Testing
Tested:
- Mode selection and navigation.
- Local PvP gameplay.
- AI responses at all difficulty levels.
- Win and draw detection.
- New Game and Back to Modes.
- Independent scoreboards.

All performed tests passed.

## 7. Technologies
- React
- JavaScript
- Python
- Flask
- Minimax Algorithm
- CSS

## Conclusion
Day 2 successfully implemented both game modes, three AI difficulty levels, and independent scoreboards.
