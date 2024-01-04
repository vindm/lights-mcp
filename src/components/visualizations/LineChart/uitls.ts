import { abbrNum } from '#/src/utils/abbrNum';
import { ModelFields } from '#/src/api/datamodel';

export const LINE_METRICS_LIMIT = 1;

export const getLineChartLabel = (
  item: { key: string; value?: number },
  modelFields: ModelFields[]
) => {
  const { key, value } = item;
  const format = (modelFields || []).filter((it) => it.propertyName === key)?.[0]?.renderFormat;

  if (value == null) {
    return 'None';
  }
  if (format == 'USD') {
    return '$' + abbrNum(value);
  } else {
    return abbrNum(value);
  }
};
