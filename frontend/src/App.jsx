
import { useState } from 'react'
import './App.css'

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

function calculateWinner(board) {
  for (const [a, b, c] of winningCombinations) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a]
    }
  }

  return null
}

function App() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [xIsNext, setXIsNext] = useState(true)

  const [xScore, setXScore] = useState(0)
  const [oScore, setOScore] = useState(0)
  const [draws, setDraws] = useState(0)
  
  const winner = calculateWinner(board)
  const isDraw = !winner && board.every((cell) => cell !== null)

  function handleClick(index) {
    if (board[index] || winner || isDraw) {
      return
    }

    const updatedBoard = [...board]
    updatedBoard[index] = xIsNext ? 'X' : 'O'

    setBoard(updatedBoard)

    const gameWinner = calculateWinner(updatedBoard)
    const gameIsDraw = !gameWinner && updatedBoard.every(
    (cell) => cell !== null
    )

    if (gameWinner === 'X') {
    setXScore((score) => score + 1)
    } else if (gameWinner === 'O') {
    setOScore((score) => score + 1)
    } else if (gameIsDraw) {
    setDraws((score) => score + 1)
    }

    setXIsNext(!xIsNext)
  }

  function handleRestart() {
    setBoard(Array(9).fill(null))
    setXIsNext(true)
  }

  let gameStatus

  if (winner) {
    gameStatus = `Player ${winner} wins! 🎉`
  } else if (isDraw) {
    gameStatus = "It's a draw!"
  } else {
    gameStatus = `Player ${xIsNext ? 'X' : 'O'}'s turn`
  }

  return (
    <main className="game-container">
      <header className="game-header">
        <p className="eyebrow">SOFTWARE ENGINEERING PROJECT</p>
        <h1>Tic-Tac-Toe</h1>
        <p className="subtitle">Challenge yourself against the AI</p>
      </header>

      <section className="game-card">
        <div className="game-info">
          <div className="player">
            <span className="player-symbol x-symbol">X</span>
            <span>Player X</span>
          </div>

          <div className="player">
            <span className="player-symbol o-symbol">O</span>
            <span>Player O</span>
          </div>
        </div>

        <div className="game-status">
          {gameStatus}
        </div>
        <div className="scoreboard">
          <div className="score-item">
          <span>Player X</span>
          <strong>{xScore}</strong>
          </div>

        <div className="score-item">
          <span>Draws</span>
          <strong>{draws}</strong>
        </div>

        <div className="score-item">
        <span>Player O</span>
        <strong>{oScore}</strong>
        </div>
      </div>

        <div className="game-board">
          {board.map((cell, index) => (
            <button
              key={index}
              className={`cell ${cell === 'X' ? 'x-cell' : ''} ${
                cell === 'O' ? 'o-cell' : ''
              }`}
              onClick={() => handleClick(index)}
              disabled={Boolean(cell) || Boolean(winner) || isDraw}
              aria-label={`Cell ${index + 1}${cell ? `, ${cell}` : ', empty'}`}
            >
              {cell}
            </button>
          ))}
        </div>

        <button className="restart-button" onClick={handleRestart}>
          ↻ New Game
        </button>
      </section>

      <footer className="game-footer">
        <p>Built with React & Flask</p>
        <p>© 2026 Tic-Tac-Toe AI Project</p>
      </footer>
    </main>
  )
}

export default App
