import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { getCells, getFirstFreeCell, openBoard } from "./page";

test.beforeEach(async ({ page }) => {
  await openBoard(page);
});

test("has no automatically detectable accessibility violations", async ({
  page,
}) => {
  const results = await new AxeBuilder({ page }).analyze();

  expect(results.violations).toEqual([]);
});

test("describes every cell with its place and contents", async ({ page }) => {
  const firstCell = getCells(page).first();

  await expect(firstCell).toHaveAttribute(
    "aria-label",
    /^Row 1, column 1, (empty|cat|dog)/,
  );
});

test("says when a cell is given and cannot be changed", async ({ page }) => {
  const givenCell = getCells(page).locator(":scope.locked").first();

  await expect(givenCell).toHaveAttribute(
    "aria-label",
    /given, cannot be changed/,
  );
  await expect(givenCell).toHaveAttribute("aria-disabled", "true");
});

test("updates the description of a cell when its contents change", async ({
  page,
}) => {
  const cell = getFirstFreeCell(page);

  await cell.click();

  await expect(cell).toHaveAttribute("aria-label", /, cat/);
});

test("describes the clue between two cells", async ({ page }) => {
  const clue = page.locator("#board .edge-hint").first();

  await expect(clue).toHaveAttribute(
    "aria-label",
    /^Clue: row \d, column \d and row \d, column \d must be (the same|different)$/,
  );
});

test("moves between cells with the arrow keys", async ({ page }) => {
  const firstCell = getCells(page).first();

  await firstCell.focus();
  await page.keyboard.press("ArrowRight");
  await expect(getCells(page).nth(1)).toBeFocused();

  await page.keyboard.press("ArrowDown");
  await expect(getCells(page).nth(7)).toBeFocused();

  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowUp");
  await expect(firstCell).toBeFocused();
});

test("stays on the edge of the board when an arrow key points outside it", async ({
  page,
}) => {
  const firstCell = getCells(page).first();

  await firstCell.focus();
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("ArrowLeft");

  await expect(firstCell).toBeFocused();
});

test("keeps the focus on a cell after it is changed with the keyboard", async ({
  page,
}) => {
  const cell = getFirstFreeCell(page);

  await cell.focus();
  await page.keyboard.press("Enter");

  await expect(cell).toHaveText("🐱");
  await expect(cell).toBeFocused();
});
