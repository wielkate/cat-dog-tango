import type { CellPosition } from "../game/cell-position";
import type { EdgeHint, HintType } from "../game/edge-hint";
import { SYMBOL_NAMES, type CellValue } from "../game/symbols";

export interface CellDescription {
  position: CellPosition;
  value: CellValue;
  isGiven: boolean;
  isBreakingRules: boolean;
}

const HINT_MEANINGS: Record<HintType, string> = {
  same: "must be the same",
  different: "must be different",
};

// Rows and columns are counted from 1, as a player counts them.
function describePosition(position: CellPosition): string {
  return `row ${position.row + 1}, column ${position.column + 1}`;
}

// What a screen reader says for a cell: where it is, what is in it and anything special about it.
export function describeCell(description: CellDescription): string {
  const { position, value, isGiven, isBreakingRules } = description;
  const symbolName = value === null ? "empty" : SYMBOL_NAMES[value];
  const details = [describePosition(position), symbolName];

  if (isGiven) {
    details.push("given, cannot be changed");
  }

  if (isBreakingRules) {
    details.push("breaks a rule");
  }

  return capitalizeFirstLetter(details.join(", "));
}

// What a screen reader says for an "=" or "×" between two cells.
export function describeEdgeHint(edgeHint: EdgeHint): string {
  const firstCell = describePosition(edgeHint.first);
  const secondCell = describePosition(edgeHint.second);
  return `Clue: ${firstCell} and ${secondCell} ${HINT_MEANINGS[edgeHint.type]}`;
}

function capitalizeFirstLetter(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
