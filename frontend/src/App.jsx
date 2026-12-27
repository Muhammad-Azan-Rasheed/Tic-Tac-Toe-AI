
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

function getWinner(board) {
  for (const [a, b, c] of winningCombinations) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a]
    }
  }
  return null
}

function App() {
  const [screen, setScreen] = useState('modes')
  const [mode, setMode] = useState(null)
  const [difficulty, setDifficulty] = useState('hard')

  const [board, setBoard] = useState(Array(9).fill(null))
  const [currentPlayer, setCurrentPlayer] = useState('X')
  const [winner, setWinner] = useState(null)
  const [isDraw, setIsDraw] = useState(false)

  // Independent scoreboards for Local PvP and each AI difficulty
  const [scores, setScores] = useState({
    localPvp: { x: 0, o: 0, draws: 0 },
    pvai: {
      easy: { x: 0, o: 0, draws: 0 },
      medium: { x: 0, o: 0, draws: 0 },
      hard: { x: 0, o: 0, draws: 0 },
    },
  })

  const [aiThinking, setAiThinking] = useState(false)
  const [error, setError] = useState('')

  // Record results in the correct scoreboard
  function recordResult(result, isGameDraw, gameMode, gameDifficulty) {
    setScores((previous) => {
      const currentScore =
        gameMode === 'localPvp'
          ? previous.localPvp
          : previous.pvai[gameDifficulty]

      const updatedScore = {
        ...currentScore,
        x: currentScore.x + (result === 'X' ? 1 : 0),
        o: currentScore.o + (result === 'O' ? 1 : 0),
        draws: currentScore.draws + (isGameDraw ? 1 : 0),
      }

      if (gameMode === 'localPvp') {
        return { ...previous, localPvp: updatedScore }
      }

      return {
        ...previous,
        pvai: {
          ...previous.pvai,
          [gameDifficulty]: updatedScore,
        },
      }
    })
  }

  // Start a fresh game
  function startGame(selectedMode, selectedDifficulty = 'hard') {
    setMode(selectedMode)
    setDifficulty(selectedDifficulty)
    setBoard(Array(9).fill(null))
    setCurrentPlayer('X')
    setWinner(null)
    setIsDraw(false)
    setError('')
    setAiThinking(false)
    setScreen('game')
  }

  // Return to mode selection
  function backToModes() {
    if (aiThinking) return

    setScreen('modes')
    setMode(null)
    setBoard(Array(9).fill(null))
    setWinner(null)
    setIsDraw(false)
    setCurrentPlayer('X')
    setError('')
  }

  // Restart the current game
  function handleRestart() {
    if (aiThinking) return

    setBoard(Array(9).fill(null))
    setCurrentPlayer('X')
    setWinner(null)
    setIsDraw(false)
    setError('')
  }

  // Handle Local PvP moves
  function handleLocalMove(index) {
    if (board[index] || winner || isDraw) return

    const updatedBoard = [...board]
    updatedBoard[index] = currentPlayer

    const gameWinner = getWinner(updatedBoard)
    const gameDraw =
      !gameWinner && updatedBoard.every((cell) => cell !== null)

    setBoard(updatedBoard)

    if (gameWinner) {
      setWinner(gameWinner)
      recordResult(gameWinner, false, 'localPvp')
    } else if (gameDraw) {
      setIsDraw(true)
      recordResult(null, true, 'localPvp')
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X')
    }
  }

  // Handle Player vs AI moves
  async function handleAIMove(index) {
    if (board[index] || winner || isDraw || aiThinking) return

    const updatedBoard = [...board]
    updatedBoard[index] = 'X'

    const humanWinner = getWinner(updatedBoard)
    const humanDraw =
      !humanWinner && updatedBoard.every((cell) => cell !== null)

    setBoard(updatedBoard)
    setError('')

    if (humanWinner) {
      setWinner(humanWinner)
      recordResult(humanWinner, false, 'pvai', difficulty)
      return
    }

    if (humanDraw) {
      setIsDraw(true)
      recordResult(null, true, 'pvai', difficulty)
      return
    }

    setAiThinking(true)

    try {
      const response = await fetch('https://muhammadazanrasheed.pythonanywhere.com/api/ai/move', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          board: updatedBoard,
          difficulty,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'AI move could not be completed.')
      }

      setBoard(data.board)
      setWinner(data.winner)
      setIsDraw(data.is_draw)

      if (data.winner) {
        recordResult(data.winner, false, 'pvai', difficulty)
      } else if (data.is_draw) {
        recordResult(null, true, 'pvai', difficulty)
      }
    } catch (err) {
      setBoard(board)
      setError(err.message)
    } finally {
      setAiThinking(false)
    }
  }

  // Handle board cell clicks
  function handleClick(index) {
    if (mode === 'localPvp') {
      handleLocalMove(index)
    } else if (mode === 'pvai') {
      handleAIMove(index)
    }
  }

  // Game status messages
  let gameStatus

  if (winner) {
    if (mode === 'localPvp') {
      gameStatus = `Player ${winner === 'X' ? '1' : '2'} wins! 🎉`
    } else {
      gameStatus =
        winner === 'X'
          ? 'Victory! You defeated the AI! 🎉'
          : 'AI wins this round! 🤖'
    }
  } else if (isDraw) {
    gameStatus = "It's a tie! Well played! 🤝"
  } else if (aiThinking) {
    gameStatus = 'AI is thinking... Make your next strategy! 🤖'
  } else if (mode === 'localPvp') {
    gameStatus = `Player ${currentPlayer === 'X' ? '1' : '2'}'s turn (${currentPlayer})`
  } else {
    gameStatus = 'Your turn! Make your move (X) ✨'
  }

  // Select the correct scoreboard
  const currentScores =
    mode === 'localPvp'
      ? scores.localPvp
      : scores.pvai[difficulty]

  return (
    <main className="game-container">
      <header className="game-header">
        <h1>Tic-Tac-Toe</h1>
        <p className="subtitle">
          {screen === 'modes'
            ? 'Choose your game mode'
            : screen === 'difficulty'
              ? 'Choose your AI difficulty'
              : mode === 'localPvp'
                ? 'Local Multiplayer'
                : 'Challenge yourself against the AI'}
        </p>
      </header>

      {/* Game mode selection */}
      {screen === 'modes' && (
        <section className="mode-card">
          <h2 className="mode-heading">Choose Your Game Mode</h2>
          <p className="mode-description">
            How would you like to play today?
          </p>

          <div className="mode-options">
            <button
              className="mode-option"
              onClick={() => startGame('localPvp')}
            >
              <span className="mode-icon">👥</span>
              <strong>Local PvP</strong>
              <span>Two players, one device</span>
            </button>

            <button
              className="mode-option ai-option"
              onClick={() => setScreen('difficulty')}
            >
              <span className="mode-icon">🤖</span>
              <strong>Player vs AI</strong>
              <span>Challenge the computer</span>
            </button>
          </div>
        </section>
      )}

      {/* Difficulty selection */}
      {screen === 'difficulty' && (
        <section className="mode-card">
          <h2 className="mode-heading">Select Difficulty</h2>
          <p className="mode-description">
            Choose how challenging your AI opponent should be.
          </p>

          <div className="difficulty-options">
            <button
              className="difficulty-option"
              onClick={() => startGame('pvai', 'easy')}
            >
              <strong>🟢 Easy</strong>
              <span>Beginner friendly</span>
            </button>

            <button
              className="difficulty-option"
              onClick={() => startGame('pvai', 'medium')}
            >
              <strong>🟡 Medium</strong>
              <span>Balanced challenge</span>
            </button>

            <button
              className="difficulty-option"
              onClick={() => startGame('pvai', 'hard')}
            >
              <strong>🔴 Hard</strong>
              <span>Unbeatable AI</span>
            </button>
          </div>

          <button className="back-button" onClick={backToModes}>
            ← Back to Modes
          </button>
        </section>
      )}

      {/* Game board */}
      {screen === 'game' && (
        <section className="game-card">
          <div className="game-info">
            <div className="player">
              <span className="player-symbol x-symbol">X</span>
              <span>{mode === 'localPvp' ? 'Player 1' : 'You'}</span>
            </div>

            <div className="player">
              <span className="player-symbol o-symbol">O</span>
              <span>
                {mode === 'localPvp' ? 'Player 2' : `AI (${difficulty})`}
              </span>
            </div>
          </div>

          <div
            className={`game-status ${
              winner
                ? 'winner-status'
                : isDraw
                  ? 'draw-status'
                  : aiThinking
                    ? 'thinking-status'
                    : ''
            }`}
          >
            {gameStatus}
          </div>

          {error && (
            <p className="error-message" role="alert">
              ⚠️ {error}
            </p>
          )}

          <div className="scoreboard">
            <div className="score-item">
              <span>{mode === 'localPvp' ? 'Player 1 (X)' : 'You (X)'}</span>
              <strong>{currentScores.x}</strong>
            </div>

            <div className="score-item">
              <span>Draws</span>
              <strong>{currentScores.draws}</strong>
            </div>

            <div className="score-item">
              <span>{mode === 'localPvp' ? 'Player 2 (O)' : 'AI (O)'}</span>
              <strong>{currentScores.o}</strong>
            </div>
          </div>

          <div className="game-board">
            {board.map((cell, index) => (
              <button
                key={index}
                className={`cell ${
                  cell === 'X' ? 'x-cell' : ''
                } ${cell === 'O' ? 'o-cell' : ''}`}
                onClick={() => handleClick(index)}
                disabled={
                  Boolean(cell) ||
                  Boolean(winner) ||
                  isDraw ||
                  aiThinking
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

          <button
            className="back-button"
            onClick={backToModes}
            disabled={aiThinking}
          >
            ← Back to Modes
          </button>
        </section>
      )}
    </main>
  )
}

export default App
