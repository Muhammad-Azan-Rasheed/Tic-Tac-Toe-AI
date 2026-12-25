import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [winner, setWinner] = useState(null)
  const [isDraw, setIsDraw] = useState(false)

  const [xScore, setXScore] = useState(0)
  const [oScore, setOScore] = useState(0)
  const [draws, setDraws] = useState(0)

  const [loading, setLoading] = useState(true)
  const [aiThinking, setAiThinking] = useState(false)
  const [error, setError] = useState('')

  // Load the game state from Flask
  async function loadGame() {
    try {
      const response = await fetch('/api/game')

      if (!response.ok) {
        throw new Error('Could not connect to the backend.')
      }

      const data = await response.json()

      setBoard(data.board)
      setWinner(data.winner)
      setIsDraw(data.is_draw)
      setError('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadGame()
  }, [])

  // Send the human's move to Flask
  async function handleClick(index) {
    if (board[index] || winner || isDraw || aiThinking || loading) {
      return
    }

    setAiThinking(true)
    setError('')

    try {
      const response = await fetch('/api/game/move', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ position: index }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Move could not be completed.')
      }

      setBoard(data.board)
      setWinner(data.winner)
      setIsDraw(data.is_draw)

      if (data.winner === 'X') {
        setXScore((score) => score + 1)
      } else if (data.winner === 'O') {
        setOScore((score) => score + 1)
      } else if (data.is_draw) {
        setDraws((score) => score + 1)
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setAiThinking(false)
    }
  }

  // Restart the game through Flask
  async function handleRestart() {
    setAiThinking(true)
    setError('')

    try {
      const response = await fetch('/api/game/reset', {
        method: 'POST',
      })

      if (!response.ok) {
        throw new Error('Could not restart the game.')
      }

      const data = await response.json()

      setBoard(data.board)
      setWinner(data.winner)
      setIsDraw(data.is_draw)
    } catch (err) {
      setError(err.message)
    } finally {
      setAiThinking(false)
    }
  }

    let gameStatus

  if (loading) {
    gameStatus = 'Preparing your game...'
  } else if (winner) {
    gameStatus = winner === 'X'
      ? 'Victory! You defeated the AI! 🎉'
      : 'AI wins this round! 🤖'
  } else if (isDraw) {
    gameStatus = "It's a tie! Well played! 🤝"
  } else if (aiThinking) {
    gameStatus = 'AI is thinking... Make your next strategy! 🤖'
  } else {
    gameStatus = 'Your turn! Make your move (X) ✨'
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
            <span>You</span>
          </div>

          <div className="player">
            <span className="player-symbol o-symbol">O</span>
            <span>AI</span>
          </div>
        </div>

        <div className={`game-status ${winner ? 'winner-status' : isDraw ? 'draw-status' : aiThinking ? 'thinking-status' : ''}`}>
          {gameStatus}
        </div>

        {error && (
        <p className="error-message" role="alert">
        ⚠️ {error}
        </p>
        )}

        <div className="scoreboard">
          <div className="score-item">
            <span>You (X)</span>
            <strong>{xScore}</strong>
          </div>

          <div className="score-item">
            <span>Draws</span>
            <strong>{draws}</strong>
          </div>

          <div className="score-item">
            <span>AI (O)</span>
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
              disabled={
                Boolean(cell) || Boolean(winner) ||
                isDraw || aiThinking || loading
              }
              aria-label={`Cell ${index + 1}${cell ? `, ${cell}` : ', empty'}`}
            >
              {cell}
            </button>
          ))}
        </div>

        <button
          className="restart-button"
          onClick={handleRestart}
          disabled={aiThinking}
        >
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
