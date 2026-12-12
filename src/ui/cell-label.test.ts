import { describe, expect, it } from "vitest";
import { EdgeHint } from "../game/edge-hint";
import { CAT, DOG } from "../game/symbols";
import { describeCell, describeEdgeHint } from "./cell-label";

const FIRST_CELL = { row: 0, column: 0 };

function describeFreeCell(
  overrides: Partial<Parameters<typeof describeCell>[0]>,
) {
  return describeCell({
    position: FIRST_CELL,
    value: null,
    isGiven: false,
    isBreakingRules: false,
    ...overrides,
  });
}

describe("describeCell", () => {
  it("counts rows and columns from 1", () => {
    expect(describeFreeCell({ position: { row: 1, column: 2 } })).toBe(
      "Row 2, column 3, empty",
    );
  });

  it("names a cat", () => {
    expect(describeFreeCell({ value: CAT })).toBe("Row 1, column 1, cat");
  });

  it("names a dog", () => {
    expect(describeFreeCell({ value: DOG })).toBe("Row 1, column 1, dog");
  });

  it("says that a given cell cannot be changed", () => {
    expect(describeFreeCell({ value: CAT, isGiven: true })).toBe(
      "Row 1, column 1, cat, given, cannot be changed",
    );
  });

  it("says that a cell breaks a rule", () => {
    expect(describeFreeCell({ value: DOG, isBreakingRules: true })).toBe(
      "Row 1, column 1, dog, breaks a rule",
    );
  });
});

describe("describeEdgeHint", () => {
  it("says that two cells must be the same", () => {
    const edgeHint = new EdgeHint(
      { row: 0, column: 1 },
      { row: 0, column: 2 },
      "same",
    );

    expect(describeEdgeHint(edgeHint)).toBe(
      "Clue: row 1, column 2 and row 1, column 3 must be the same",
    );
  });

  it("says that two cells must be different", () => {
    const edgeHint = new EdgeHint(
      { row: 2, column: 4 },
      { row: 3, column: 4 },
      "different",
    );

    expect(describeEdgeHint(edgeHint)).toBe(
      "Clue: row 3, column 5 and row 4, column 5 must be different",
    );
  });
});
