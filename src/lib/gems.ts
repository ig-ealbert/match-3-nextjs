import { COLUMNS, GEMS, ROWS } from "@/constants";

export function getRandomGem() {
  const randomNumber = Math.floor(Math.random() * GEMS.length);
  return GEMS[randomNumber];
}

export function initializeGrid() {
  const grid = [];
  for (let i = 0; i < ROWS; i++) {
    const row = [];
    for (let j = 0; j < COLUMNS; j++) {
      row.push(getRandomGem());
    }
    grid.push(row);
  }
  return grid;
}
