import { ModelFields } from '#/src/api/datamodel';
import { abbrNum } from '#/src/utils/abbrNum';
import { formatURLLabel } from '#/src/components/visualizations/utils';

export const BAR_METRICS_LIMIT = 8;

export function getLabelForBar(bar: any, modelFields?: ModelFields[]) {
  const { key, value } = bar;
  const format = modelFields?.filter((it) => it.propertyName === key)[0]?.renderFormat;

  if (value == null) {
    return 'None';
  }

  if (format == 'PERCENTAGE') {
    return abbrNum(roundToDecimal(value * 100)) + '%';
  }

  if (format === 'STRING' || format === 'FACEBOOK_PAGE') {
    return value;
  }

  if (format == 'URL') {
    return formatURLLabel(value);
  }

  if (format == 'USD') {
    return '$' + abbrNum(roundToDecimal(value));
  } else {
    return abbrNum(roundToDecimal(value));
  }
}

function roundToDecimal(num: number) {
  return Math.round((num + Number.EPSILON) * 100) / 100;
}
