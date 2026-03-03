import { describe, it } from "@jest/globals";
import assert from "node:assert";
import { isValidSwap, swapGems } from "./move";

describe("Move helper functions", () => {
  const testBoard = [
    ["a", "a", "b", "b", "c", "c"],
    ["a", "a", "b", "b", "c", "c"],
    ["a", "a", "b", "b", "c", "c"],
    ["a", "a", "b", "b", "c", "c"],
    ["a", "a", "b", "b", "c", "c"],
    ["a", "a", "b", "b", "c", "c"],
  ];

  it("Checks if swap is valid adjacent cell vertical", () => {
    const isValid = isValidSwap([0, 1], [1, 1]);
    assert.strictEqual(isValid, true);
  });

  it("Checks if swap is valid adjacent cell horizontal", () => {
    const isValid = isValidSwap([0, 1], [0, 2]);
    assert.strictEqual(isValid, true);
  });

  it("Checks if swap is not valid adjacent cell diagonal", () => {
    const isValid = isValidSwap([0, 1], [1, 2]);
    assert.strictEqual(isValid, false);
  });

  it("Swaps gems", () => {
    const board = swapGems(testBoard, [0, 1], [0, 2]);
    const expected = testBoard.map((row) => row.slice());
    expected[0][1] = testBoard[0][2];
    expected[0][2] = testBoard[0][1];
    assert.deepStrictEqual(board, expected);
  });

  it("Does not swap gems", () => {
    const board = swapGems(testBoard, [], []);
    assert.deepStrictEqual(board, testBoard);
  });
});
