import os
from flask_cors import CORS
from flask import Flask, jsonify, request

from game_logic import check_winner, check_draw
from ai import get_ai_move

app = Flask(__name__)
allowed_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

frontend_url = os.getenv("FRONTEND_URL")

if frontend_url:
    allowed_origins.append(frontend_url.rstrip("/"))

CORS(app, resources={
    r"/api/*": {"origins": allowed_origins}
})

@app.route("/")
def home():
    return jsonify({
        "message": "Tic-Tac-Toe Backend is Running!",
        "status": "success"
    })


@app.route("/health")
def health():
    return jsonify({"status": "healthy"})


@app.route("/api/ai/move", methods=["POST"])
def ai_move():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "error": "Please send valid JSON."
        }), 400

    board = data.get("board")
    difficulty = data.get("difficulty")

    # Validate board
    if not isinstance(board, list) or len(board) != 9:
        return jsonify({
            "error": "Board must contain exactly 9 cells."
        }), 400

    if any(cell not in (None, "X", "O") for cell in board):
        return jsonify({
            "error": "Board contains invalid cell values."
        }), 400

    # Validate difficulty
    if difficulty not in ("easy", "medium", "hard"):
        return jsonify({
            "error": "Difficulty must be easy, medium, or hard."
        }), 400

    # Validate turn order
    x_count = board.count("X")
    o_count = board.count("O")

    if x_count != o_count + 1:
        return jsonify({
            "error": "Invalid board: it is not the AI's turn."
        }), 400

    # Check whether the game has already ended
    if check_winner(board) or check_draw(board):
        return jsonify({
            "error": "The game is already over."
        }), 400

    if check_winner(board) == "O":
        return jsonify({
            "error": "The AI has already won."
        }), 400

    # Calculate AI move
    move = get_ai_move(board, difficulty)

    if move is None:
        return jsonify({
            "error": "No available moves."
        }), 400

    # Return the updated board
    updated_board = board.copy()
    updated_board[move] = "O"

    return jsonify({
        "board": updated_board,
        "move": move,
        "winner": check_winner(updated_board),
        "is_draw": check_draw(updated_board),
        "difficulty": difficulty
    })


if __name__ == "__main__":
    app.run(debug=True, port=5000)
