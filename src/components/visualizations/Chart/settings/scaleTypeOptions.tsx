import { AxisScaleType } from '#/src/types/AdBreakdownChartSettingsModel';

export type IScaleTypeOption = { label: string; value: AxisScaleType };
export const scaleTypeOptions: IScaleTypeOption[] = [
  {
    label: 'Linear scale',
    value: AxisScaleType.LINEAR
  },
  {
    label: 'Logarithmic scale',
    value: AxisScaleType.LOG
  },
  {
    label: 'Clustered scale',
    value: AxisScaleType.CLUSTERED
  }
];
