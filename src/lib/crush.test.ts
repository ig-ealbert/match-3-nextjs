import { describe, it } from "@jest/globals";
import assert from "node:assert";
import { crush } from "./crush";
import { EMPTY } from "@/constants";

describe("Crush helper functions", () => {
  const testBoard = [
    ["a", "a", "b", "b", "c", "c"],
    ["b", "b", "c", "c", "a", "a"],
    ["a", "a", "b", "b", "c", "c"],
    ["b", "b", "a", "a", "b", "b"],
    ["a", "a", "c", "c", "b", "b"],
    ["a", "a", "b", "b", "c", "c"],
  ];

  it("Crushes horizontal match 3", () => {
    const board = testBoard.map((row) => row.slice());
    board[0] = ["a", "a", "a", "b", "b", "c"];
    const actual = crush(board);
    const expected = testBoard.map((row) => row.slice());
    expected[0] = [EMPTY, EMPTY, EMPTY, "b", "b", "c"];
    assert.deepStrictEqual(actual, expected);
  });

  it("Crushes horizontal match 6", () => {
    const board = testBoard.map((row) => row.slice());
    board[0] = ["a", "a", "a", "a", "a", "a"];
    const actual = crush(board);
    const expected = testBoard.map((row) => row.slice());
    expected[0] = [EMPTY, EMPTY, EMPTY, EMPTY, EMPTY, EMPTY];
    assert.deepStrictEqual(actual, expected);
  });

  it("Crushes vertical match 3", () => {
    const board = testBoard.map((row) => row.slice());
    board[1][0] = "a";
    const actual = crush(board);
    const expected = testBoard.map((row) => row.slice());
    expected[0][0] = EMPTY;
    expected[1][0] = EMPTY;
    expected[2][0] = EMPTY;
    assert.deepStrictEqual(actual, expected);
  });

  it("Crushes vertical match 6", () => {
    const board = testBoard.map((row) => row.slice());
    board[1][0] = "a";
    board[3][0] = "a";
    const actual = crush(board);
    const expected = testBoard.map((row) => row.slice());
    expected[0][0] = EMPTY;
    expected[1][0] = EMPTY;
    expected[2][0] = EMPTY;
    expected[3][0] = EMPTY;
    expected[4][0] = EMPTY;
    expected[5][0] = EMPTY;
    assert.deepStrictEqual(actual, expected);
  });
});
