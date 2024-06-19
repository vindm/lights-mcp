import { IScaleTypeOption } from '#/src/components/visualizations/Chart/settings/scaleTypeOptions';
import { IAxisKeyOption } from '#/src/hooks/AdBreakdownModel/visualization/createAxisKeyOptions';
import { AxisSettingsModelValue } from '#/src/hooks/AdBreakdownModel/visualization/initVisualizationConfig';
import { VisualizationConfig } from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import { AxisAssignment, AxisAssignmentGroup } from '#/src/types/AdBreakdownModel';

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

  yAxisKeyOptions: IAxisKeyOption[];
  yAxisScaleOptions: IScaleTypeOption[];
  handleYAxisKeysChange: (type: AxisAssignmentGroup, val: AxisKey[]) => void;
  handleYAxisScaleChange: (type: AxisAssignmentGroup, val: AxisScaleType) => void;
  handleYAxisGuidelinesChange: (type: AxisAssignmentGroup, val: boolean) => void;

  xAxisKeyOptions: IAxisKeyOption[];
  xAxisScaleOptions: IScaleTypeOption[];
  handleXAxisKeysChange: (type: AxisAssignmentGroup, val: AxisKey[]) => void;
  handleXAxisScaleChange: (type: AxisAssignmentGroup, val: AxisScaleType) => void;
  handleXAxisGuidelinesChange: (type: AxisAssignmentGroup, val: boolean) => void;
  handleXAxisThumbnailsChange: (type: AxisAssignmentGroup, val: boolean) => void;

  handleSeriesAxisKeysChange: (type: AxisAssignmentGroup, val: boolean) => void;
  handleSeriesAxisThumbnailsChange: (type: AxisAssignmentGroup, val: boolean) => void;
}
