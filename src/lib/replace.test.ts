import { describe, it } from "@jest/globals";
import assert from "node:assert";
import { fall, replace } from "./replace";
import { EMPTY } from "@/constants";

describe("Replace helper functions", () => {
  const testBoard = [
    ["a", "a", "b", "b", "c", "c"],
    ["b", "b", "c", "c", "a", "a"],
    ["a", "a", "b", "b", "c", "c"],
    ["b", "b", "a", "a", "b", "b"],
    ["a", "a", "c", "c", "b", "b"],
    ["a", "a", "b", "b", "c", "c"],
  ];

  it("Falls when empty spaces on row 5", () => {
    const board = testBoard.map((row) => row.slice());
    board[5] = [EMPTY, EMPTY, EMPTY, EMPTY, EMPTY, EMPTY];
    const actual = fall(board);
    const expected = [];
    expected.push(board[5]);
    expected.push(board[0]);
    expected.push(board[1]);
    expected.push(board[2]);
    expected.push(board[3]);
    expected.push(board[4]);
    assert.deepStrictEqual(actual, expected);
  });

  it("Falls when empty spaces on column 0", () => {
    const board = testBoard.map((row) => row.slice());
    board[1][0] = EMPTY;
    board[2][0] = EMPTY;
    board[3][0] = EMPTY;
    board[4][0] = EMPTY;
    board[5][0] = EMPTY;
    const actual = fall(board);
    const expected = board.map((row) => row.slice());
    expected[0][0] = EMPTY;
    expected[5][0] = "a";
    assert.deepStrictEqual(actual, expected);
  });

  it("Replaces empty spaces", () => {
    const board = testBoard.map((row) => row.slice());
    board[0][0] = EMPTY;
    board[5][0] = EMPTY;
    board[5][5] = EMPTY;
    board[0][5] = EMPTY;
    const actual = replace(board);
    assert.ok(actual[0][0] !== EMPTY);
    assert.ok(actual[5][0] !== EMPTY);
    assert.ok(actual[5][5] !== EMPTY);
    assert.ok(actual[0][5] !== EMPTY);
  });
});
