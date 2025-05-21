import { createColumn } from '#/packages/model/hooks/AdBreakdownModel/utils/columns';
import { AdBreakdownSpecsColumn } from '#/packages/model/types/AdBreakdownModel';
import { addVisualizationColumns } from '../addVisualizationColumns';

jest.mock('../../../utils/columns', () => ({
  createColumn: jest.fn((field: string, axis: string) => ({
    field,
    axisAssignment: axis
  }))
}));

describe('addVisualizationColumns', () => {
  const mockColumn = (field: string, axis: string): AdBreakdownSpecsColumn => ({
    field,
    axisAssignment: axis
  });

  const initialModel = {
    visualization: {
      columns: [mockColumn('clicks', 'x'), mockColumn('impressions', 'y')]
    }
  };

  it('replaces columns on the same axis', () => {
    const result = addVisualizationColumns(initialModel, ['cpc'], 'y');
    expect(result).toEqual([
      mockColumn('clicks', 'x'),
      mockColumn('cpc', 'y') // new 'y' column replaces 'impressions'
    ]);
  });

  it('keeps columns from other axes', () => {
    const result = addVisualizationColumns(initialModel, ['cpc'], 'x');
    expect(result).toEqual([mockColumn('impressions', 'y'), mockColumn('cpc', 'x')]);
  });

  it('converts string fields to column objects using createColumn', () => {
    addVisualizationColumns(initialModel, ['roas'], 'y');
    expect(createColumn).toHaveBeenCalledWith('roas', 'y');
  });

  it('uses existing columns if already AdBreakdownSpecsColumn', () => {
    const newCol: AdBreakdownSpecsColumn = { field: 'ctr', axisAssignment: 'y' };
    const result = addVisualizationColumns(initialModel, [newCol], 'y');
    expect(result).toContainEqual(newCol);
  });

  it('returns only non-null columns', () => {
    (createColumn as jest.Mock).mockReturnValueOnce(null);
    const result = addVisualizationColumns(initialModel, ['broken'], 'x');
    expect(result).toEqual([
      mockColumn('impressions', 'y') // original y column remains
    ]);
  });

  it('handles case where visualization.columns is undefined', () => {
    const modelWithoutColumns = { visualization: {} };
    const result = addVisualizationColumns(modelWithoutColumns, ['cpc'], 'y');
    expect(result).toEqual([mockColumn('cpc', 'y')]);
  });

  it('handles case where model.visualization is undefined', () => {
    const model = {};
    const result = addVisualizationColumns(model, ['cpc'], 'y');
    expect(result).toEqual([mockColumn('cpc', 'y')]);
  });
});
