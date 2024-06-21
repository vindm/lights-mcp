import {
  AdBreakdownSpecsColumn,
  AxisAssignment,
  AxisAssignmentGroup
} from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

type ColumnsDecl = (Partial<AdBreakdownSpecsColumn> | AdBreakdownSpecsColumn['propertyName'])[];

export type AxisDecl = {
  min?: number;
  limit?: number;
  sides: AxisAssignmentGroup[];
  sideLabels?: string[];
  settings?: AxisDeclSettings;
  defaultColumns?: ColumnsDecl;
  requiredColumns?: ColumnsDecl;
};

export type AxisDeclSettings = {
  keys?: boolean | AxisDeclSettingsControlConfig;
  scale?: boolean;
  gridlines?: boolean;
  thumbnails?: boolean;
};

export type AxisDeclSettingsControlConfig = { value: string };

export type VisualizationConfig = {
  breakdownAxis: AxisAssignment;
  rowAxis: AxisAssignment;
  columnAxis: AxisAssignment;
  useColumnsBaseColor?: boolean;
  axes: Record<AxisAssignment, AxisDecl>;
};

export const visualizationConfigs: Partial<Record<ChartType, VisualizationConfig>> = {
  [ChartType.BAR]: {
    breakdownAxis: AxisAssignment.X,
    useColumnsBaseColor: false,
    rowAxis: AxisAssignment.SERIES,
    columnAxis: AxisAssignment.X,
    axes: {
      [AxisAssignment.Y]: {
        settings: {
          keys: true,
          scale: true,
          gridlines: true
        },
        min: 0,
        limit: 8,
        sides: [0, 1],
        sideLabels: ['Metrics axis 1', 'Metrics axis 2'],
        defaultColumns: ['spend', 'clicks', 'reach']
      },
      [AxisAssignment.X]: {
        settings: {
          keys: {
            value: 'Ad Group'
          },
          gridlines: true,
          thumbnails: true
        },
        min: 1,
        limit: 1,
        sides: [0],
        sideLabels: ['Dimensions axis']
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
    useColumnsBaseColor: false,
    rowAxis: AxisAssignment.SERIES,
    columnAxis: AxisAssignment.X,
    axes: {
      [AxisAssignment.Y]: {
        settings: {
          keys: true,
          scale: true,
          gridlines: true
        },
        min: 0,
        limit: 8,
        sides: [0, 1],
        sideLabels: ['Metrics axis 1', 'Metrics axis 2'],
        defaultColumns: ['spend', 'clicks', 'reach']
      },
      [AxisAssignment.X]: {
        settings: {
          keys: {
            value: 'Ad Group'
          },
          gridlines: true,
          thumbnails: true
        },
        min: 1,
        limit: 1,
        sides: [0],
        sideLabels: ['Dimensions axis']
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
    useColumnsBaseColor: true,
    rowAxis: AxisAssignment.SERIES,
    columnAxis: AxisAssignment.X,
    axes: {
      [AxisAssignment.Y]: {
        settings: {
          keys: true,
          scale: true,
          gridlines: true
        },
        min: 0,
        limit: 1,
        sides: [0],
        sideLabels: ['Metrics axis', 'Metrics axis 2'],
        defaultColumns: ['spend']
      },
      [AxisAssignment.X]: {
        settings: {
          keys: {
            value: 'Date Start'
          },
          gridlines: true
        },
        min: 1,
        limit: 1,
        sides: [0],
        sideLabels: ['Dimensions axis'],
        requiredColumns: ['dateStart']
      },
      [AxisAssignment.SERIES]: {
        settings: {
          keys: {
            value: 'Ad Group'
          },
          thumbnails: true
        },
        min: 1,
        sides: [0],
        sideLabels: ['Series axis'],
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
        settings: {
          keys: true,
          scale: true,
          gridlines: true
        },
        min: 0,
        limit: 1,
        sides: [0],
        sideLabels: ['Metrics axis', 'Metrics axis 2'],
        defaultColumns: ['spend']
      },
      [AxisAssignment.X]: {
        settings: {
          keys: {
            value: 'Date Start'
          },
          gridlines: true
        },
        min: 1,
        limit: 1,
        sides: [0],
        sideLabels: ['Dimensions axis'],
        requiredColumns: ['dateStart']
      },
      [AxisAssignment.SERIES]: {
        settings: {
          keys: {
            value: 'Ad Group'
          },
          thumbnails: true
        },
        min: 0,
        sides: [0],
        sideLabels: ['Series axis'],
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
        min: 0,
        limit: 8,
        sides: [0],
        defaultColumns: ['spend', 'clicks', 'reach']
      },
      [AxisAssignment.X]: {
        min: 1,
        limit: 1,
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
