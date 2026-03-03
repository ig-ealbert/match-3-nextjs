export function isValidSwap(source: number[], target: number[]) {
  const rowDiff = Math.abs(source[0] - target[0]);
  const colDiff = Math.abs(source[1] - target[1]);
  return (rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1);
}

export function swapGems(
  board: string[][],
  source: number[],
  target: number[],
) {
  if (source.length === 2 && target.length === 2) {
    const newGrid = board.map((row) => row.slice());
    const tempGem = board[source[0]][source[1]];
    newGrid[source[0]][source[1]] = newGrid[target[0]][target[1]];
    newGrid[target[0]][target[1]] = tempGem;
    return newGrid;
  }
  return board;
}
