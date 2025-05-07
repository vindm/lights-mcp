import {
  AdBreakdownSpecsColumn,
  AxisAssignment,
  AxisAssignmentGroup
} from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

type ColumnsDecl = (Partial<AdBreakdownSpecsColumn> | AdBreakdownSpecsColumn['propertyName'])[];

export type AxisDecl = {
  min?: number;
  max?: number;
  sides: AxisAssignmentGroup[];
  sideLabels?: string[];
  settings?: AxisDeclSettings | false;
  defaultColumns?: ColumnsDecl;
  requiredColumns?: ColumnsDecl;
};

export type AxisDeclSettings = {
  keys?: boolean | AxisDeclSettingsControlConfig;
  scale?: boolean;
  relative?: boolean;
  gridlines?: boolean;
  thumbnails?: boolean;
};

export type AxisDeclSettingsControlConfig = { value: string };

export const labelByAxis = {
  [AxisAssignment.Y]: 'Y axis',
  [AxisAssignment.X]: 'X axis',
  [AxisAssignment.SERIES]: 'Series axis'
};

export type VisualizationConfig = {
  breakdownAxis: AxisAssignment;
  rowAxis: AxisAssignment;
  columnAxis: AxisAssignment;
  useColumnsBaseColor?: boolean;
  axes: Record<AxisAssignment, AxisDecl>;
};

export const visualizationsConfig: Partial<Record<ChartType, VisualizationConfig>> = {
  [ChartType.BAR]: {
    breakdownAxis: AxisAssignment.X,
    rowAxis: AxisAssignment.SERIES,
    columnAxis: AxisAssignment.X,
    useColumnsBaseColor: false,
    axes: {
      [AxisAssignment.Y]: {
        settings: {
          keys: true,
          scale: true,
          gridlines: true
        },
        min: 0,
        max: Infinity,
        sides: [0, 1],
        sideLabels: ['(left side)', '(right side)'],
        defaultColumns: ['spend', 'clicks', 'impressions']
      },
      [AxisAssignment.X]: {
        settings: {
          keys: false,
          gridlines: true,
          thumbnails: true
        },
        min: 1,
        max: Infinity,
        sides: [0]
      },
      [AxisAssignment.SERIES]: {
        min: 0,
        sides: [0],
        requiredColumns: ['countAdId']
      }
    }
  },
  [ChartType.BAR_STACKED]: {
    breakdownAxis: AxisAssignment.X,
    rowAxis: AxisAssignment.SERIES,
    columnAxis: AxisAssignment.X,
    useColumnsBaseColor: false,
    axes: {
      [AxisAssignment.Y]: {
        settings: {
          keys: true,
          scale: true,
          gridlines: true,
          relative: true
        },
        min: 0,
        max: Infinity,
        sides: [0, 1],
        sideLabels: ['(left side)', '(right side)'],
        defaultColumns: ['spend', 'clicks', 'impressions']
      },
      [AxisAssignment.X]: {
        settings: {
          keys: false,
          gridlines: true,
          thumbnails: true
        },
        min: 1,
        max: Infinity,
        sides: [0]
      },
      [AxisAssignment.SERIES]: {
        min: 0,
        sides: [0],
        requiredColumns: ['countAdId']
      }
    }
  },
  [ChartType.LINE]: {
    breakdownAxis: AxisAssignment.SERIES,
    rowAxis: AxisAssignment.SERIES,
    columnAxis: AxisAssignment.X,
    useColumnsBaseColor: true,
    axes: {
      [AxisAssignment.Y]: {
        settings: {
          keys: true,
          scale: true,
          gridlines: true
        },
        min: 0,
        max: 1,
        sides: [0],
        defaultColumns: ['spend']
      },
      [AxisAssignment.X]: {
        settings: {
          keys: false,
          gridlines: true,
          thumbnails: true
        },
        min: 1,
        max: 1,
        sides: [0],
        requiredColumns: ['dateStart']
      },
      [AxisAssignment.SERIES]: {
        settings: {
          thumbnails: true
        },
        min: 1,
        sides: [0],
        requiredColumns: ['countAdId']
      }
    }
  },
  [ChartType.LINE_STACKED]: {
    breakdownAxis: AxisAssignment.SERIES,
    rowAxis: AxisAssignment.SERIES,
    columnAxis: AxisAssignment.X,
    useColumnsBaseColor: true,
    axes: {
      [AxisAssignment.Y]: {
        settings: {
          keys: true,
          scale: true,
          gridlines: true,
          relative: true
        },
        min: 0,
        max: 1,
        sides: [0],
        defaultColumns: ['spend']
      },
      [AxisAssignment.X]: {
        settings: {
          keys: false,
          gridlines: true,
          thumbnails: true
        },
        min: 1,
        max: 1,
        sides: [0],
        requiredColumns: ['dateStart']
      },
      [AxisAssignment.SERIES]: {
        settings: {
          thumbnails: true
        },
        min: 0,
        sides: [0],
        requiredColumns: ['countAdId']
      }
    }
  },
  [ChartType.GALLERY]: {
    breakdownAxis: AxisAssignment.X,
    rowAxis: AxisAssignment.SERIES,
    columnAxis: AxisAssignment.X,
    useColumnsBaseColor: false,
    axes: {
      [AxisAssignment.Y]: {
        min: 0,
        max: 8,
        sides: [0],
        defaultColumns: ['spend', 'clicks', 'impressions']
      },
      [AxisAssignment.X]: {
        min: 1,
        max: Infinity,
        sides: [0]
      },
      [AxisAssignment.SERIES]: {
        min: 0,
        sides: [0],
        requiredColumns: ['countAdId']
      }
    }
  }
};

export const tablesConfig = {
  [ChartType.TABLE]: {
    defaultColumns: ['spend', 'clicks', 'impressions'],
    requiredColumns: ['countAdId']
  },
  [ChartType.PREVIEW]: {
    defaultColumns: [],
    requiredColumns: []
  }
};
