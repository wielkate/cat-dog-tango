import { BOARD_SIZE } from "../game/board-constants";
import type { CellPosition } from "../game/cell-position";

const LAST_INDEX = BOARD_SIZE - 1;

const ARROW_KEY_OFFSETS: Record<
  string,
  { rowOffset: number; columnOffset: number }
> = {
  ArrowUp: { rowOffset: -1, columnOffset: 0 },
  ArrowDown: { rowOffset: 1, columnOffset: 0 },
  ArrowLeft: { rowOffset: 0, columnOffset: -1 },
  ArrowRight: { rowOffset: 0, columnOffset: 1 },
};

function keepInsideBoard(index: number): number {
  return Math.min(LAST_INDEX, Math.max(0, index));
}

// The cell an arrow key moves to. At the edge of the board the focus stays where it is.
// Returns null for any other key.
export function findCellAfterArrowKey(
  position: CellPosition,
  key: string,
): CellPosition | null {
  const offsets = ARROW_KEY_OFFSETS[key];

  if (offsets === undefined) {
    return null;
  }

  return {
    row: keepInsideBoard(position.row + offsets.rowOffset),
    column: keepInsideBoard(position.column + offsets.columnOffset),
  };
}
