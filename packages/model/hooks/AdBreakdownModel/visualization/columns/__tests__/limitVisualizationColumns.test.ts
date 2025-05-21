import { AxisAssignment } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { visualizationsConfig } from '#/packages/model/visualizationsConfig';
import { limitVisualizationColumns } from '../limitVisualizationColumns';

describe('limitVisualizationColumns', () => {
  const mockConfig = {
    BAR: {
      axes: {
        X: { max: 2 },
        Y: { max: 3 }
      }
    },
    LINE: {
      axes: {
        X: { max: Infinity },
        Y: { max: undefined }
      }
    }
  };

  beforeAll(() => {
    // @ts-expect-error - we're mocking the config
    visualizationsConfig.BAR = mockConfig.BAR;
    // @ts-expect-error - we're mocking the config
    visualizationsConfig.LINE = mockConfig.LINE;
  });

  it('should return the original array if the limit is Infinity', () => {
    const columns = [1, 2, 3, 4];
    const result = limitVisualizationColumns(columns, ChartType.LINE, AxisAssignment.X);
    expect(result).toEqual(columns);
  });

  it('should return the original array if the limit is not defined', () => {
    const columns = [1, 2, 3, 4];
    const result = limitVisualizationColumns(columns, ChartType.LINE, AxisAssignment.Y);
    expect(result).toEqual(columns);
  });

  it('should return a sliced array if the limit is defined and less than the length of the array', () => {
    const columns = [1, 2, 3, 4];
    const result = limitVisualizationColumns(columns, ChartType.BAR, AxisAssignment.X);
    expect(result).toEqual([1, 2]);
  });

  it('should return the original array if the limit is greater than the length of the array', () => {
    const columns = [1, 2];
    const result = limitVisualizationColumns(columns, ChartType.BAR, AxisAssignment.X);
    expect(result).toEqual(columns);
  });
});
