
def create_board():
    """Create an empty 3x3 Tic-Tac-Toe board."""
    return [None] * 9


def check_winner(board):
    """Check whether X or O has won."""

    winning_combinations = [
        (0, 1, 2),
        (3, 4, 5),
        (6, 7, 8),
        (0, 3, 6),
        (1, 4, 7),
        (2, 5, 8),
        (0, 4, 8),
        (2, 4, 6)
    ]

    for a, b, c in winning_combinations:
        if board[a] and board[a] == board[b] == board[c]:
            return board[a]

    return None


def check_draw(board):
    """Check whether the game is a draw."""
    return all(cell is not None for cell in board) and check_winner(board) is None
