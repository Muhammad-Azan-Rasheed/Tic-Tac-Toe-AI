
import random

from game_logic import check_winner, check_draw

# Player symbols
AI_PLAYER = "O"
HUMAN_PLAYER = "X"


def minimax(board, is_maximizing, depth=0):
    winner = check_winner(board)

    if winner == AI_PLAYER:
        return 10 - depth

    if winner == HUMAN_PLAYER:
        return depth - 10

    if check_draw(board):
        return 0

    if is_maximizing:
        best_score = float("-inf")

        for i in range(9):
            if board[i] is None:
                board[i] = AI_PLAYER
                score = minimax(board, False, depth + 1)
                board[i] = None

                best_score = max(best_score, score)

        return best_score

    else:
        best_score = float("inf")

        for i in range(9):
            if board[i] is None:
                board[i] = HUMAN_PLAYER
                score = minimax(board, True, depth + 1)
                board[i] = None

                best_score = min(best_score, score)

        return best_score


def find_best_move(board):
    best_score = float("-inf")
    best_move = None

    for i in range(9):
        if board[i] is None:
            board[i] = AI_PLAYER
            score = minimax(board, False, 1)
            board[i] = None

            if score > best_score:
                best_score = score
                best_move = i

    return best_move


def get_ai_move(board, difficulty):
    available_moves = [
        i for i in range(9) if board[i] is None
    ]

    if not available_moves:
        return None

    if difficulty == "easy":
        return random.choice(available_moves)

    if difficulty == "medium":
        if random.random() < 0.5:
            return find_best_move(board)

        return random.choice(available_moves)

    if difficulty == "hard":
        return find_best_move(board)

    raise ValueError("Invalid difficulty level.")
