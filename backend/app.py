from flask import Flask, jsonify, request

from game_logic import create_board, check_winner, check_draw
from ai import find_best_move

app = Flask(__name__)

# Current game state
game = {
    "board": create_board(),
    "current_player": "X",
    "winner": None,
    "is_draw": False
}


@app.route("/")
def home():
    return jsonify({
        "message": "Tic-Tac-Toe Backend is Running!",
        "status": "success"
    })


@app.route("/health")
def health():
    return jsonify({"status": "healthy"})


@app.route("/api/game", methods=["GET"])
def get_game():
    return jsonify(game)


@app.route("/api/game/move", methods=["POST"])
def make_move():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Please send valid JSON."}), 400

    position = data.get("position")

    if type(position) is not int or not 0 <= position <= 8:
        return jsonify({
            "error": "Position must be an integer between 0 and 8."
        }), 400

    if game["winner"] or game["is_draw"]:
        return jsonify({"error": "The game is already over."}), 400

    if game["board"][position] is not None:
        return jsonify({"error": "This position is already occupied."}), 400

    # Human makes a move as X
    game["board"][position] = "X"

    game["winner"] = check_winner(game["board"])
    game["is_draw"] = check_draw(game["board"])

    # AI responds as O if the game is still running
    if not game["winner"] and not game["is_draw"]:
        ai_move = find_best_move(game["board"])

        if ai_move is not None:
            game["board"][ai_move] = "O"

        game["winner"] = check_winner(game["board"])
        game["is_draw"] = check_draw(game["board"])

    # Human plays next if the game is still running
    if not game["winner"] and not game["is_draw"]:
        game["current_player"] = "X"

    return jsonify(game)


@app.route("/api/game/reset", methods=["POST"])
def reset_game():
    game["board"] = create_board()
    game["current_player"] = "X"
    game["winner"] = None
    game["is_draw"] = False

    return jsonify({
        "message": "New game started.",
        **game
    })


if __name__ == "__main__":
    app.run(debug=True, port=5000)
