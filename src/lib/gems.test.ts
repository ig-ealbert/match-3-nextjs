import { describe, it } from "@jest/globals";
import assert from "node:assert";
import { getRandomGem, initializeGrid } from "./gems";
import { COLUMNS, GEMS, ROWS } from "@/constants";

describe("Gems helper functions", () => {
  it("Gets random gem", () => {
    const randomGem = getRandomGem();
    assert.ok(GEMS.includes(randomGem));
  });

  it("Initializes grid", () => {
    const board = initializeGrid();
    assert.strictEqual(board.length, ROWS);
    assert.strictEqual(board[0].length, COLUMNS);
  });
});
