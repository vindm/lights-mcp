import { IBoardRow } from '#/src/components/Collection/Board/types';
import { buildRowsList } from '../buildRowsList';

describe('buildRowsList', () => {
  test('should handle empty items and savedRows', () => {
    const items: { id: string; isFolder: boolean }[] = [];
    const savedRows: IBoardRow[] = [];

    const finalLayout = buildRowsList(items, savedRows);

    expect(finalLayout.length).toBe(0);
  });

  test('should handle items not present in savedRows', () => {
    const items = [
      { id: 'newItem1', isFolder: false },
      { id: 'newItem2', isFolder: false }
    ];
    const savedRows: IBoardRow[] = [
      {
        id: 'row1',
        cells: [{ id: 'oldItem1', ratio: 6 }]
      }
    ];

    const finalLayout = buildRowsList(items, savedRows);

    expect(finalLayout.length).toBe(1);
    expect(finalLayout[0].cells[0].id).toBe('newItem1');
    expect(finalLayout[0].cells[1].id).toBe('newItem2');
  });

  test('should respect item order and separate isFolder items', () => {
    const items = [
      { id: 'item1', isFolder: false },
      { id: 'item2', isFolder: true },
      { id: 'item3', isFolder: false },
      { id: 'item4', isFolder: true }
    ];

    const savedRows: IBoardRow[] = [
      {
        id: 'row1',
        cells: [
          { id: 'item1', ratio: 6 },
          { id: 'item3', ratio: 6 }
        ]
      },
      {
        id: 'row2',
        cells: [
          { id: 'item2', ratio: 6 },
          { id: 'item4', ratio: 6 }
        ]
      }
    ];

    const finalLayout = buildRowsList(items, savedRows);

    expect(finalLayout.length).toBe(4); // Should create separate rows for each isFolder group
    expect(finalLayout[0].cells[0].id).toBe('item1');
    expect(finalLayout[1].cells[0].id).toBe('item2');
    expect(finalLayout[2].cells[0].id).toBe('item3');
    expect(finalLayout[3].cells[0].id).toBe('item4');
  });

  test('should normalize ratios per row', () => {
    const items = [
      { id: 'item1', isFolder: false },
      { id: 'item2', isFolder: false },
      { id: 'item3', isFolder: false }
    ];

    const savedRows: IBoardRow[] = [
      {
        id: 'row1',
        cells: [
          { id: 'item1', ratio: 5 },
          { id: 'item2', ratio: 5 },
          { id: 'item3', ratio: 5 }
        ]
      }
    ];

    const finalLayout = buildRowsList(items, savedRows);

    expect(finalLayout.length).toBe(1);
    expect(finalLayout[0].cells.length).toBe(3);
    const totalRatio = finalLayout[0].cells.reduce((sum, cell) => sum + cell.ratio, 0);
    expect(totalRatio).toBe(12); // Ratios should sum to 12
  });

  test('should default to 2 cells per new row', () => {
    const items = [
      { id: 'item1', isFolder: false },
      { id: 'item2', isFolder: false },
      { id: 'item3', isFolder: false },
      { id: 'item4', isFolder: false }
    ];

    const savedRows: IBoardRow[] = [];

    const finalLayout = buildRowsList(items, savedRows);

    expect(finalLayout.length).toBe(2); // Should create 2 rows
    expect(finalLayout[0].cells.length).toBe(2);
    expect(finalLayout[1].cells.length).toBe(2);
  });

  test('should preserve saved layout when possible', () => {
    const items = [
      { id: 'item1', isFolder: false },
      { id: 'item2', isFolder: false }
    ];

    const savedRows: IBoardRow[] = [
      {
        id: 'row1',
        cells: [
          { id: 'item1', ratio: 6 },
          { id: 'item2', ratio: 6 }
        ]
      }
    ];

    const finalLayout = buildRowsList(items, savedRows);

    expect(finalLayout.length).toBe(1);
    expect(finalLayout[0].id).toBe('row1'); // Should keep the same row ID
    expect(finalLayout[0].cells[0].id).toBe('item1');
    expect(finalLayout[0].cells[1].id).toBe('item2');
  });

  test('should reorder cells when possible', () => {
    const items = [
      { id: 'item2', isFolder: false },
      { id: 'item1', isFolder: false }
    ];

    const savedRows: IBoardRow[] = [
      {
        id: 'row1',
        cells: [
          { id: 'item1', ratio: 6 },
          { id: 'item2', ratio: 6 }
        ]
      }
    ];

    const finalLayout = buildRowsList(items, savedRows);

    expect(finalLayout.length).toBe(1);
    expect(finalLayout[0].id).toBe('row1'); // Should keep the same row ID
    expect(finalLayout[0].cells[0].id).toBe('item2');
    expect(finalLayout[0].cells[1].id).toBe('item1');
  });

  test('should group items into rows with up to 2 cells when restructuring saved layout', () => {
    const items = [
      { id: '1', isFolder: false },
      { id: '4', isFolder: false },
      { id: '2', isFolder: false },
      { id: '3', isFolder: false }
    ];

    const savedRows: IBoardRow[] = [
      {
        id: 'row_saved_1',
        cells: [
          { id: '1', ratio: 4 },
          { id: '2', ratio: 4 },
          { id: '3', ratio: 4 }
        ]
      },
      {
        id: 'row_saved_2',
        cells: [{ id: '4', ratio: 12 }]
      }
    ];

    const finalLayout = buildRowsList(items, savedRows);

    expect(finalLayout.length).toBe(3);
    expect(finalLayout[0].cells.map((cell) => cell.id)).toEqual(['1']);
    expect(finalLayout[0].cells.map((cell) => cell.ratio)).toEqual([12]);
    expect(finalLayout[1].cells.map((cell) => cell.id)).toEqual(['4']);
    expect(finalLayout[1].cells.map((cell) => cell.ratio)).toEqual([12]);
    expect(finalLayout[2].cells.map((cell) => cell.id)).toEqual(['2', '3']);
    expect(finalLayout[2].cells.map((cell) => cell.ratio)).toEqual([6, 6]);
  });

  test('should handle items with mixed isFolder values in saved rows', () => {
    const items = [
      { id: 'item1', isFolder: false },
      { id: 'item2', isFolder: true },
      { id: 'item3', isFolder: false }
    ];

    const savedRows: IBoardRow[] = [
      {
        id: 'row1',
        cells: [
          { id: 'item1', ratio: 6 },
          { id: 'item2', ratio: 6 }
        ]
      },
      {
        id: 'row2',
        cells: [{ id: 'item3', ratio: 12 }]
      }
    ];

    const finalLayout = buildRowsList(items, savedRows);

    expect(finalLayout.length).toBe(3);
    expect(finalLayout[0].cells.map((cell) => cell.id)).toEqual(['item1']);
    expect(finalLayout[1].cells.map((cell) => cell.id)).toEqual(['item2']);
    expect(finalLayout[2].cells.map((cell) => cell.id)).toEqual(['item3']);
  });

  test('should handle items with same isFolder values but saved in different rows', () => {
    const items = [
      { id: 'item1', isFolder: false },
      { id: 'item2', isFolder: false },
      { id: 'item3', isFolder: false }
    ];

    const savedRows: IBoardRow[] = [
      {
        id: 'row1',
        cells: [{ id: 'item1', ratio: 12 }]
      },
      {
        id: 'row2',
        cells: [
          { id: 'item2', ratio: 6 },
          { id: 'item3', ratio: 6 }
        ]
      }
    ];

    const finalLayout = buildRowsList(items, savedRows);

    expect(finalLayout.length).toBe(2);
    expect(finalLayout[0].id).toBe('row1');
    expect(finalLayout[0].cells.map((cell) => cell.id)).toEqual(['item1']);
    expect(finalLayout[1].id).toBe('row2');
    expect(finalLayout[1].cells.map((cell) => cell.id)).toEqual(['item2', 'item3']);
  });

  test('should create new rows when saved rows cannot be reused due to isFolder mismatch', () => {
    const items = [
      { id: 'item1', isFolder: true },
      { id: 'item2', isFolder: false }
    ];

    const savedRows: IBoardRow[] = [
      {
        id: 'row1',
        cells: [
          { id: 'item1', ratio: 6 },
          { id: 'item2', ratio: 6 }
        ]
      }
    ];

    const finalLayout = buildRowsList(items, savedRows);

    expect(finalLayout.length).toBe(2);
    expect(finalLayout[0].cells.map((cell) => cell.id)).toEqual(['item1']);
    expect(finalLayout[1].cells.map((cell) => cell.id)).toEqual(['item2']);
  });

  test('should handle items with gaps in savedRows', () => {
    const items = [
      { id: 'item1', isFolder: false },
      { id: 'item2', isFolder: false },
      { id: 'item3', isFolder: false },
      { id: 'item4', isFolder: false }
    ];

    const savedRows: IBoardRow[] = [
      {
        id: 'row1',
        cells: [
          { id: 'item1', ratio: 6 },
          { id: 'item3', ratio: 6 }
        ]
      }
    ];

    const finalLayout = buildRowsList(items, savedRows);

    expect(finalLayout.length).toBe(3);
    expect(finalLayout[0].cells.map((cell) => cell.id)).toEqual(['item1']);
    expect(finalLayout[1].cells.map((cell) => cell.id)).toEqual(['item2', 'item3']);
    expect(finalLayout[2].cells.map((cell) => cell.id)).toEqual(['item4']);
  });

  test('should assign new IDs to new rows and avoid duplicate IDs', () => {
    const items = [
      { id: 'item1', isFolder: false },
      { id: 'item2', isFolder: false }
    ];

    const savedRows: IBoardRow[] = [
      {
        id: 'row_duplicate',
        cells: [{ id: 'item1', ratio: 6 }]
      },
      {
        id: 'row_duplicate',
        cells: [{ id: 'item2', ratio: 6 }]
      }
    ];

    const finalLayout = buildRowsList(items, savedRows);

    const rowIds = finalLayout.map((row) => row.id);
    const uniqueRowIds = new Set(rowIds);
    expect(uniqueRowIds.size).toBe(finalLayout.length);
  });

  test('should normalize ratios and respect minimum size', () => {
    const items = [
      { id: 'item1', isFolder: false },
      { id: 'item2', isFolder: false }
    ];

    const savedRows: IBoardRow[] = [
      {
        id: 'row1',
        cells: [
          { id: 'item1', ratio: 2 },
          { id: 'item2', ratio: 2 }
        ]
      }
    ];

    const finalLayout = buildRowsList(items, savedRows);

    expect(finalLayout[0].cells.map((cell) => cell.ratio)).toEqual([6, 6]);
  });

  test('should handle more than 4 cells per saved row when reusing', () => {
    const items = [
      { id: 'item1', isFolder: false },
      { id: 'item2', isFolder: false },
      { id: 'item3', isFolder: false },
      { id: 'item4', isFolder: false },
      { id: 'item5', isFolder: false }
    ];

    const savedRows: IBoardRow[] = [
      {
        id: 'row1',
        cells: [
          { id: 'item1', ratio: 2 },
          { id: 'item2', ratio: 2 },
          { id: 'item3', ratio: 2 },
          { id: 'item4', ratio: 2 },
          { id: 'item5', ratio: 2 }
        ]
      }
    ];

    const finalLayout = buildRowsList(items, savedRows);

    expect(finalLayout.length).toBe(2);
    expect(finalLayout[0].cells.length).toBe(4);
    expect(finalLayout[1].cells.length).toBe(1);
    const totalRatio = finalLayout[0].cells.reduce((sum, cell) => sum + cell.ratio, 0);
    expect(totalRatio).toBe(12);
  });

  test('should not include items not present in the items list', () => {
    const items = [
      { id: 'item1', isFolder: false },
      { id: 'item2', isFolder: false }
    ];

    const savedRows: IBoardRow[] = [
      {
        id: 'row1',
        cells: [
          { id: 'item1', ratio: 6 },
          { id: 'item2', ratio: 6 },
          { id: 'item3', ratio: 6 } // item3 is not in items
        ]
      }
    ];

    const finalLayout = buildRowsList(items, savedRows);

    expect(finalLayout[0].cells.map((cell) => cell.id)).toEqual(['item1', 'item2']);
  });

  test('should handle items appearing multiple times in savedRows', () => {
    const items = [
      { id: 'item1', isFolder: false },
      { id: 'item2', isFolder: false }
    ];

    const savedRows: IBoardRow[] = [
      {
        id: 'row1',
        cells: [{ id: 'item1', ratio: 6 }]
      },
      {
        id: 'row2',
        cells: [
          { id: 'item1', ratio: 6 },
          { id: 'item2', ratio: 6 }
        ]
      }
    ];

    const finalLayout = buildRowsList(items, savedRows);

    expect(finalLayout.length).toBe(1);
    expect(finalLayout[0].cells.map((cell) => cell.id)).toEqual(['item1', 'item2']);
  });

  test('should handle items with different types in cells', () => {
    const items = [
      { id: 'item1', isFolder: false },
      { id: 'item2', isFolder: false }
    ];

    const savedRows: IBoardRow[] = [
      {
        id: 'row1',
        cells: [
          { id: 'item1', ratio: 6, type: 'custom-type' },
          { id: 'item2', ratio: 6 }
        ]
      }
    ];

    const finalLayout = buildRowsList(items, savedRows);

    expect(finalLayout[0].cells[0].type).toBe('custom-type');
    expect(finalLayout[0].cells[1].type).toBe('CONTENT_ITEM');
  });
});
