export function isValidSwap(source: number[], target: number[]) {
  const rowDiff = Math.abs(source[0] - target[0]);
  const colDiff = Math.abs(source[1] - target[1]);
  return (rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1);
}
