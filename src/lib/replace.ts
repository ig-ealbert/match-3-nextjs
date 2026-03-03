import { EMPTY } from "@/constants";
import { getRandomGem } from "./gems";

export function replace(board: string[][]) {
  fall(board);
  for (let i = 0; i < board.length; i++) {
    for (let j = 0; j < board[0].length; j++) {
      if (board[i][j] === EMPTY) {
        board[i][j] = getRandomGem();
      }
    }
  }
  return board;
}

function fall(board: string[][]) {
  for (let col = board[0].length - 1; col > 0; col--) {
    for (let row = board.length - 1; row > 0; row--) {
      if (board[row][col] === EMPTY) {
        let k = row - 1;
        let pieceToFall = board[k][col];
        while (pieceToFall === EMPTY && k > 0) {
          k--;
          pieceToFall = board[k][col];
        }
        board[row][col] = pieceToFall;
        board[k][col] = EMPTY;
      }
    }
  }
  return board;
}
