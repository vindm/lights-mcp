import { v4 as uuid } from 'uuid';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { isFolderContentItem, isTextContentItem } from '#/packages/content-item/utils/type';
import { AdBreakdownSpecsLayoutMode } from '#/packages/model/types/AdBreakdownModel';
import { IBoardCell, IBoardItemData, IBoardRow } from '#/src/components/Collection/Board/types';
import { normalizeRatios } from '#/src/components/Collection/Board/utils/normalizeRatios/normalizeRatios';
import { columnsBase } from '#/src/components/Collection/constants';

/**
 * Builds the final layout by arranging items into rows and cells.
 * @param items - The list of items to include in the layout.
 * @param savedRows - The last saved layout.
 * @returns The final layout.
 */
export const buildRowsList = (
  items: IBoardItemData[],
  savedRows: IBoardRow[] = []
): IBoardRow[] => {
  const itemMap = new Map(items.map((item, index) => [item.id, { ...item, index }]));
  const savedCellToRowMap = new Map<string, IBoardRow>();

  // Map saved cells to their rows
  for (const row of savedRows) {
    for (const cell of row.cells) {
      if (itemMap.has(cell.id)) {
        savedCellToRowMap.set(cell.id, row);
      }
    }
  }

  const finalRows: IBoardRow[] = [];
  const usedRowIds = new Set<string>(); // Set to track used row IDs
  let i = 0;

  while (i < items.length) {
    const currentItem = items[i];
    const currentIsFolder = isFolderContentItem(currentItem);
    let savedRow: IBoardRow | null = null;
    let rowCells: IBoardCell[] = [];
    let canReuseRow = false;

    // Attempt to reuse saved row starting from current item
    const savedRowCandidate = savedCellToRowMap.get(currentItem.id);

    if (savedRowCandidate) {
      const savedRowItems = savedRowCandidate.cells
        .filter((cell) => itemMap.has(cell.id))
        .map((cell) => {
          const itemData = itemMap.get(cell.id);
          return {
            ...cell,
            index: itemData ? itemData.index : -1,
            isFolder: itemData ? isFolderContentItem(itemData as ContentItem) : false,
            isText: itemData ? isTextContentItem(itemData as ContentItem) : false,
            mode: itemData?.specs?.layout?.mode
          };
        })
        .sort((a, b) => a.index - b.index);

      let j = i;
      let k = 0;

      while (
        j < items.length &&
        k < savedRowItems.length &&
        items[j].id === savedRowItems[k].id &&
        isFolderContentItem(items[j]) === currentIsFolder &&
        isFolderContentItem(savedRowItems[k]) === currentIsFolder &&
        rowCells.length < 4 // Allow up to 4 cells for reused rows
      ) {
        rowCells.push({
          id: savedRowItems[k].id,
          ratio: savedRowItems[k].ratio,
          type: getType(savedRowItems[k].type),
          mode: savedRowItems[k].mode,
          isText: savedRowItems[k].isText
        });
        j++;
        k++;
      }

      if (rowCells.length > 0) {
        canReuseRow = true;
        savedRow = savedRowCandidate;
        i = j;
      }
    }

    if (!canReuseRow) {
      // Build a new row with a default of 2 cells per new row
      const rowIsFolder = currentIsFolder;
      let j = i;
      rowCells = [];

      while (
        j < items.length &&
        isFolderContentItem(items[j] as ContentItem) === rowIsFolder &&
        rowCells.length < 2 // Default to 2 cells for new rows
      ) {
        const item = items[j];
        let cell: IBoardCell;

        if (savedCellToRowMap.has(item.id)) {
          const savedCellRow = savedCellToRowMap.get(item.id);
          const savedCell = savedCellRow?.cells.find((c) => c.id === item.id);

          if (savedCell) {
            cell = {
              ...savedCell,
              type: getType(savedCell.type)
            };
          } else {
            // Fallback if the saved cell is not found
            cell = {
              id: item.id,
              ratio: columnsBase / 2,
              type: getType()
            };
          }
        } else {
          // Default creation when the item is not in the map
          cell = {
            id: item.id,
            ratio: columnsBase / 2,
            type: getType()
          };
        }

        rowCells.push(cell);
        j++;
      }
      savedRow = null;
      i = j;
    }

    // Normalize ratios
    const ratios = rowCells.map((cell) => cell.ratio);
    const normalizedRatios = normalizeRatios(ratios);
    rowCells.forEach((cell, idx) => {
      cell.ratio = normalizedRatios[idx];
    });

    // Assign row ID, ensuring uniqueness
    let rowId: string;
    if (canReuseRow && savedRow) {
      if (usedRowIds.has(savedRow.id)) {
        rowId = uuid();
      } else {
        rowId = savedRow.id;
      }
    } else {
      rowId = uuid();
    }
    usedRowIds.add(rowId);

    // Create the row
    const row: IBoardRow = {
      id: rowId,
      height: savedRow ? savedRow.height : null,
      hidden: currentIsFolder || (savedRow ? savedRow.hidden : false) || false,
      cells: rowCells,
      wholeRowIsTable: rowCells.every((cell) => cell.mode === AdBreakdownSpecsLayoutMode.TABLE),
      wholeRowIsText: rowCells.every((cell) => cell.isText)
    };

    finalRows.push(row);
  }

  return finalRows;
};

const getType = (value?: string) => (!value || value === 'content-item' ? 'CONTENT_ITEM' : value);
