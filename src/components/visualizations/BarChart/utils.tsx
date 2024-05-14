import { getShortMetricValueLabel } from '#/src/components/metrics/utils';
import { ModelField } from '#/src/types/ModelField';

export const BAR_METRICS_LIMIT = 8;

const minBarWidth = 50;
const maxBarWidth = 80;
const minBarGroupWidth = 140;

export const calculateDynamicWidth = (
  groupsCount: number,
  barsCount: number,
  width: number,
  margin: { left: number; right: number }
): number => {
  const minGroupWidth = Math.max(minBarGroupWidth, barsCount * minBarWidth);

  return Math.max(minGroupWidth * groupsCount, width - margin.left - margin.right);
};

export const calculateSpace = (bandwidth: number, barsCount: number): number => {
  return Math.max((bandwidth - maxBarWidth * barsCount) / 2, 0);
};
export const getFieldLabel = (propertyName: string, value: any, modelFields?: ModelField[]) => {
  const format = modelFields?.find((it) => it.propertyName === propertyName)?.renderFormat;

  return getShortMetricValueLabel(value, format);
};
