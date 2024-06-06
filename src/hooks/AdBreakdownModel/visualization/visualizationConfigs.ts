import {
  AdBreakdownSpecsColumn,
  AxisAssignment,
  AxisAssignmentGroup
} from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

type ColumnsDecl = (Partial<AdBreakdownSpecsColumn> | AdBreakdownSpecsColumn['propertyName'])[];

export type AxisDecl = {
  limit?: number;
  sides: AxisAssignmentGroup[];
  defaultColumns?: ColumnsDecl;
  requiredColumns?: ColumnsDecl;
};

export type VisualizationConfig = {
  breakdownAxis: AxisAssignment;
  rowAxis: AxisAssignment;
  columnAxis: AxisAssignment;
  useColumnsBaseColor?: boolean;
  axes: Record<AxisAssignment, AxisDecl>;
};

export const visualizationConfigs: Record<ChartType, VisualizationConfig> = {
  [ChartType.BAR]: {
    breakdownAxis: AxisAssignment.X,
    useColumnsBaseColor: false,
    rowAxis: AxisAssignment.SERIES,
    columnAxis: AxisAssignment.X,
    axes: {
      [AxisAssignment.Y]: {
        limit: 8,
        sides: [0, 1],
        defaultColumns: ['spend', 'clicks', 'reach']
      },
      [AxisAssignment.X]: {
        limit: 1,
        sides: [0]
      },
      [AxisAssignment.SERIES]: {
        sides: [0],
        requiredColumns: ['countAdId']
      }
    }
  },
  [ChartType.BAR_STACKED]: {
    breakdownAxis: AxisAssignment.X,
    useColumnsBaseColor: false,
    rowAxis: AxisAssignment.SERIES,
    columnAxis: AxisAssignment.X,
    axes: {
      [AxisAssignment.Y]: {
        limit: 8,
        sides: [0, 1],
        defaultColumns: ['spend', 'clicks', 'reach']
      },
      [AxisAssignment.X]: {
        limit: 1,
        sides: [0]
      },
      [AxisAssignment.SERIES]: {
        sides: [0],
        requiredColumns: ['countAdId']
      }
    }
  },
  [ChartType.LINE]: {
    breakdownAxis: AxisAssignment.SERIES,
    useColumnsBaseColor: true,
    rowAxis: AxisAssignment.SERIES,
    columnAxis: AxisAssignment.X,
    axes: {
      [AxisAssignment.Y]: {
        limit: 1,
        sides: [0],
        defaultColumns: ['spend']
      },
      [AxisAssignment.X]: {
        limit: 1,
        sides: [0],
        requiredColumns: ['dateStart']
      },
      [AxisAssignment.SERIES]: {
        sides: [0],
        requiredColumns: ['countAdId']
      }
    }
  },
  [ChartType.LINE_STACKED]: {
    breakdownAxis: AxisAssignment.SERIES,
    useColumnsBaseColor: true,
    rowAxis: AxisAssignment.SERIES,
    columnAxis: AxisAssignment.X,
    axes: {
      [AxisAssignment.Y]: {
        limit: 1,
        sides: [0],
        defaultColumns: ['spend']
      },
      [AxisAssignment.X]: {
        limit: 1,
        sides: [0],
        requiredColumns: ['dateStart']
      },
      [AxisAssignment.SERIES]: {
        sides: [0],
        requiredColumns: ['countAdId']
      }
    }
  },
  [ChartType.GALLERY]: {
    breakdownAxis: AxisAssignment.X,
    useColumnsBaseColor: false,
    rowAxis: AxisAssignment.SERIES,
    columnAxis: AxisAssignment.X,
    axes: {
      [AxisAssignment.Y]: {
        limit: 8,
        sides: [0],
        defaultColumns: ['spend', 'clicks', 'reach']
      },
      [AxisAssignment.X]: {
        limit: 1,
        sides: [0]
      },
      [AxisAssignment.SERIES]: {
        sides: [0],
        requiredColumns: ['countAdId']
      }
    }
  }
};
