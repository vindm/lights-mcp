import { getFullMetricValueLabel, getShortMetricValueLabel } from '#/src/components/metrics/utils';
import { ModelField } from '#/src/types/ModelField';

export const LINE_METRICS_LIMIT = 1;
export const axisTickFormat = (propertyName: string, value: any, modelFields?: ModelField[]) => {
  const renderFormat = modelFields?.find((it) => it.propertyName == propertyName)?.renderFormat;

  return getShortMetricValueLabel(value, renderFormat);
};
export const getFieldLabel = (propertyName: string, value: any, modelFields: ModelField[]) => {
  const format = modelFields?.find((it) => it.propertyName === propertyName)?.renderFormat;

  return getFullMetricValueLabel(value, format);
};
