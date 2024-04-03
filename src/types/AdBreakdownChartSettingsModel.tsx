import { IAxisKeyOption } from '#/src/components/visualizations/Chart/settings/createAxisKeyOptions';
import { IScaleTypeOption } from '#/src/components/visualizations/Chart/settings/scaleTypeOptions';
import { AxisSettingsModelValue } from '#/src/hooks/AdBreakdownModel/initAxisSettingsModelValue';

type AxisKey = string;

export enum AxisScaleType {
  LINEAR = 'linear',
  LOG = 'log',
  CLUSTERED = 'clustered'
}

export enum YAxisType {
  LEFT = 'left',
  RIGHT = 'right'
}

export enum XAxisType {
  TOP = 'top',
  BOTTOM = 'bottom'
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

export enum AxisType {
  X = 'xAxis',
  Y = 'yAxis'
}

export interface AxisConfig {
  [AxisType.Y]: Record<YAxisType, YAxisConfig>;
  [AxisType.X]: Record<XAxisType, XAxisConfig>;
}

export interface AdBreakdownChartSettingsModel {
  modelValue: AxisSettingsModelValue;

  yAxisKeyOptions: IAxisKeyOption[];
  yAxisScaleOptions: IScaleTypeOption[];
  handleYAxisKeysChange: (type: YAxisType, val: AxisKey[]) => void;
  handleYAxisScaleChange: (type: YAxisType, val: AxisScaleType) => void;
  handleYAxisGuidelinesChange: (type: YAxisType, val: boolean) => void;

  xAxisKeyOptions: IAxisKeyOption[];
  xAxisScaleOptions: IScaleTypeOption[];
  handleXAxisKeysChange: (type: XAxisType, val: AxisKey[]) => void;
  handleXAxisScaleChange: (type: XAxisType, val: AxisScaleType) => void;
  handleXAxisGuidelinesChange: (type: XAxisType, val: boolean) => void;
  handleXAxisThumbnailsChange: (type: XAxisType, val: boolean) => void;
}
