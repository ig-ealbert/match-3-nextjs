import { COLUMNS, EMPTY, ROWS } from "@/constants";

export function crush(board: string[][]) {
  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board[0].length; col++) {
      const gem = board[row][col];
      if (col < COLUMNS - 2 && gem !== EMPTY) {
        if (board[row][col + 1] === gem && board[row][col + 2] === gem) {
          // horizontal match
          board[row][col] = EMPTY;
          while (col < COLUMNS - 1 && board[row][col + 1] === gem) {
            board[row][col + 1] = EMPTY;
            col++;
          }
        }
      }
      if (row < ROWS - 2 && gem !== EMPTY) {
        if (board[row + 1][col] === gem && board[row + 2][col] === gem) {
          // vertical match
          board[row][col] = EMPTY;
          while (row < ROWS - 1 && board[row + 1][col] === gem) {
            board[row + 1][col] = EMPTY;
            row++;
          }
        }
      }
    }
  }
  return board;
}
