import { describe, expect, it } from "vitest";
import { BOARD_SIZE } from "../game/board-constants";
import { findCellAfterArrowKey } from "./cell-navigation";

const MIDDLE_CELL = { row: 2, column: 3 };
const LAST_INDEX = BOARD_SIZE - 1;

describe("findCellAfterArrowKey", () => {
  it("moves one cell in the direction of the arrow", () => {
    expect(findCellAfterArrowKey(MIDDLE_CELL, "ArrowUp")).toEqual({
      row: 1,
      column: 3,
    });
    expect(findCellAfterArrowKey(MIDDLE_CELL, "ArrowDown")).toEqual({
      row: 3,
      column: 3,
    });
    expect(findCellAfterArrowKey(MIDDLE_CELL, "ArrowLeft")).toEqual({
      row: 2,
      column: 2,
    });
    expect(findCellAfterArrowKey(MIDDLE_CELL, "ArrowRight")).toEqual({
      row: 2,
      column: 4,
    });
  });

  it("stays on the top and left edges", () => {
    const topLeftCell = { row: 0, column: 0 };

    expect(findCellAfterArrowKey(topLeftCell, "ArrowUp")).toEqual(topLeftCell);
    expect(findCellAfterArrowKey(topLeftCell, "ArrowLeft")).toEqual(
      topLeftCell,
    );
  });

  it("stays on the bottom and right edges", () => {
    const bottomRightCell = { row: LAST_INDEX, column: LAST_INDEX };

    expect(findCellAfterArrowKey(bottomRightCell, "ArrowDown")).toEqual(
      bottomRightCell,
    );
    expect(findCellAfterArrowKey(bottomRightCell, "ArrowRight")).toEqual(
      bottomRightCell,
    );
  });

  it("ignores keys that are not arrows", () => {
    expect(findCellAfterArrowKey(MIDDLE_CELL, "Enter")).toBeNull();
  });
});
