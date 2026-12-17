
from game_logic import check_winner, check_draw

# Player symbols
AI_PLAYER = "O"
HUMAN_PLAYER = "X"


def minimax(board, is_maximizing):
    # Check whether the game has ended
    winner = check_winner(board)

    if winner == AI_PLAYER:
        return 1

    if winner == HUMAN_PLAYER:
        return -1

    if check_draw(board):
        return 0

    # AI's turn: maximize the score
    if is_maximizing:
        best_score = float("-inf")

        for i in range(9):
            if board[i] is None:
                board[i] = AI_PLAYER

                score = minimax(board, False)

                board[i] = None

                best_score = max(best_score, score)

        return best_score

    # Human's turn: minimize the score
    else:
        best_score = float("inf")

        for i in range(9):
            if board[i] is None:
                board[i] = HUMAN_PLAYER

                score = minimax(board, True)

                board[i] = None

                best_score = min(best_score, score)

        return best_score


def find_best_move(board):
    best_score = float("-inf")
    best_move = None

    for i in range(9):
        if board[i] is None:
            board[i] = AI_PLAYER

            score = minimax(board, False)

            board[i] = None

            if score > best_score:
                best_score = score
                best_move = i

    return best_move
