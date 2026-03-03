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

export function fall(board: string[][]) {
  let fallen = board.map((row) => row.slice());
  for (let col = fallen[0].length - 1; col >= 0; col--) {
    for (let row = fallen.length - 1; row > 0; row--) {
      if (fallen[row][col] === EMPTY) {
        let k = row - 1;
        let pieceToFall = fallen[k][col];
        while (pieceToFall === EMPTY && k > 0) {
          k--;
          pieceToFall = fallen[k][col];
        }
        fallen[row][col] = pieceToFall;
        fallen[k][col] = EMPTY;
      }
    }
  }
  return fallen;
}
