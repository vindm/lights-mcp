import { IScaleTypeOption } from '#/src/components/visualizations/Chart/settings/scaleTypeOptions';
import { IAxisKeyOption } from '#/src/hooks/AdBreakdownModel/visualization/createAxisKeyOptions';
import { AxisSettingsModelValue } from '#/src/hooks/AdBreakdownModel/visualization/initVisualizationConfig';
import { VisualizationConfig } from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import {
  AdBreakdownSpecsColumn,
  AxisAssignment,
  AxisAssignmentGroup
} from '#/src/types/AdBreakdownModel';

type AxisKey = string;

export enum AxisScaleType {
  LINEAR = 'linear',
  LOG = 'log',
  CLUSTERED = 'clustered'
}

export interface YAxisConfig {
  keys: string[] | undefined;
  scale: AxisScaleType;
  guidelines: boolean | undefined;
}

export interface XAxisConfig {
  keys: string[] | undefined;
  scale: AxisScaleType;
  guidelines: boolean | undefined;
  thumbnails: boolean | undefined;
}

export interface SeriesAxisConfig {
  keys: string[] | undefined;
  scale: AxisScaleType;
  guidelines: boolean | undefined;
  thumbnails: boolean | undefined;
  breakdownAxisOrientation: 'vertical' | 'horizontal';
}

export interface AxisConfig {
  [AxisAssignment.Y]: Record<AxisAssignmentGroup, YAxisConfig>;
  [AxisAssignment.X]: Record<AxisAssignmentGroup, XAxisConfig>;
  [AxisAssignment.SERIES]: Record<AxisAssignmentGroup, SeriesAxisConfig>;
}

export interface AdBreakdownChartSettingsModel {
  modelValue: AxisSettingsModelValue;

  config: VisualizationConfig;

  axesSettings: Record<
    AxisAssignment,
    {
      columns: AdBreakdownSpecsColumn[];
      keyOptions: {
        label: string;
        value: string;
        renderFormat: string;
      }[];
    }
  >;

  handleAxisSettingsChange: (
    axis: AxisAssignment,
    type: AxisAssignmentGroup,
    val: Partial<AxisConfig[AxisAssignment][AxisAssignmentGroup]>
  ) => void;
}
