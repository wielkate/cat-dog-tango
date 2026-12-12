import "./error-highlight.css";
import type { Board } from "../game/board";
import { BOARD_SIZE } from "../game/board-constants";
import {
  getAllCellPositions,
  toCellKey,
  type CellKey,
  type CellPosition,
} from "../game/cell-position";
import type { EdgeHint, HintType } from "../game/edge-hint";
import { SYMBOL_EMOJIS } from "../game/symbols";
import { describeCell, describeEdgeHint } from "./cell-label";
import { findCellAfterArrowKey } from "./cell-navigation";

export interface BoardViewModel {
  board: Board;
  lockedCellKeys: Set<CellKey>;
  cellKeysBreakingRules: Set<CellKey>;
  edgeHints: EdgeHint[];
  // The cell the last hint filled in, and the cells its explanation points at.
  hintTargetCellKey: CellKey | null;
  hintRelatedCellKeys: Set<CellKey>;
}

const HINT_TEXT: Record<HintType, string> = {
  same: "=",
  different: "×",
};

// Draws the board into the page: the cells, and the "=" and "×" hints on the edges between them.
export class BoardView {
  constructor(
    private readonly boardElement: HTMLElement,
    private readonly onCellClick: (position: CellPosition) => void,
  ) {
    this.boardElement.addEventListener("keydown", (keyboardEvent) =>
      this.moveFocusWithArrowKey(keyboardEvent),
    );
  }

  render(viewModel: BoardViewModel): void {
    // The cells are rebuilt on every change, so the focused one is found again afterwards.
    const focusedPosition = this.findFocusedCellPosition();
    this.boardElement.style.setProperty("--board-size", String(BOARD_SIZE));
    this.boardElement.replaceChildren(
      ...getAllCellPositions().map((position) =>
        this.createCellElement(position, viewModel),
      ),
      ...viewModel.edgeHints.map((edgeHint) =>
        this.createEdgeHintElement(edgeHint),
      ),
    );

    if (focusedPosition !== null) {
      this.findCellElement(focusedPosition)?.focus();
    }
  }

  setBlurred(isBlurred: boolean): void {
    this.boardElement.classList.toggle("blurred", isBlurred);
  }

  private createCellElement(
    position: CellPosition,
    viewModel: BoardViewModel,
  ): HTMLButtonElement {
    const cellKey = toCellKey(position);
    const isLocked = viewModel.lockedCellKeys.has(cellKey);
    const value = viewModel.board.getValue(position);

    const cellElement = document.createElement("button");
    cellElement.type = "button";
    cellElement.className = "cell";
    cellElement.classList.toggle("locked", isLocked);
    cellElement.classList.toggle(
      "error",
      viewModel.cellKeysBreakingRules.has(cellKey),
    );
    cellElement.classList.toggle(
      "hint-target",
      cellKey === viewModel.hintTargetCellKey,
    );
    cellElement.classList.toggle(
      "hint-related",
      viewModel.hintRelatedCellKeys.has(cellKey),
    );
    cellElement.textContent = value === null ? "" : SYMBOL_EMOJIS[value];
    cellElement.dataset.row = String(position.row);
    cellElement.dataset.column = String(position.column);
    cellElement.setAttribute(
      "aria-label",
      describeCell({
        position,
        value,
        isGiven: isLocked,
        isBreakingRules: viewModel.cellKeysBreakingRules.has(cellKey),
      }),
    );
    cellElement.addEventListener("click", () => this.onCellClick(position));

    if (isLocked) {
      cellElement.tabIndex = -1;
      cellElement.setAttribute("aria-disabled", "true");
    }

    return cellElement;
  }

  private moveFocusWithArrowKey(keyboardEvent: KeyboardEvent): void {
    const focusedPosition = this.findFocusedCellPosition();

    if (focusedPosition === null) {
      return;
    }

    const nextPosition = findCellAfterArrowKey(
      focusedPosition,
      keyboardEvent.key,
    );

    if (nextPosition === null) {
      return;
    }

    keyboardEvent.preventDefault();
    this.findCellElement(nextPosition)?.focus();
  }

  private findFocusedCellPosition(): CellPosition | null {
    const focusedElement = document.activeElement;
    const isCellFocused =
      focusedElement instanceof HTMLElement &&
      this.boardElement.contains(focusedElement) &&
      focusedElement.classList.contains("cell");

    if (!isCellFocused) {
      return null;
    }

    return {
      row: Number(focusedElement.dataset.row),
      column: Number(focusedElement.dataset.column),
    };
  }

  private findCellElement(position: CellPosition): HTMLElement | null {
    return this.boardElement.querySelector<HTMLElement>(
      `.cell[data-row="${position.row}"][data-column="${position.column}"]`,
    );
  }

  // A hint is centred in the middle of the edge shared by its two cells:
  private createEdgeHintElement(edgeHint: EdgeHint): HTMLDivElement {
    const hintElement = document.createElement("div");
    hintElement.className = "edge-hint";
    hintElement.textContent = HINT_TEXT[edgeHint.type];
    hintElement.setAttribute("role", "img");
    hintElement.setAttribute("aria-label", describeEdgeHint(edgeHint));
    hintElement.style.left = this.calculateCenterOffset(
      edgeHint.first.column,
      edgeHint.second.column,
    );
    hintElement.style.top = this.calculateCenterOffset(
      edgeHint.first.row,
      edgeHint.second.row,
    );
    return hintElement;
  }

  // Distance from the board's top-left padding edge to the center of the position
  // halfway between two cell indexes (equal indexes give the cell's own center).
  private calculateCenterOffset(
    firstIndex: number,
    secondIndex: number,
  ): string {
    const middleIndex = (firstIndex + secondIndex) / 2;
    return `calc(var(--board-padding) + ${middleIndex} * (var(--cell-size) + var(--cell-gap)) + var(--cell-size) / 2)`;
  }
}
