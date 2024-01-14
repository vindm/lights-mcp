import { abbrNum } from '#/packages/ui';
import { ModelFields } from '#/src/api/datamodel';
import { formatURLLabel } from '#/src/components/visualizations/utils';

export const BAR_METRICS_LIMIT = 8;

const minBarWidth = 40;
const minBarGroupWidth = 140;
export const minBarGroupPadding = 0.2;
export const minBarPadding = 0.2;

export const calculateDynamicWidth = (
  groupsCount: number,
  barsCount: number,
  width: number,
  margin: { left: number; right: number }
): number => {
  const groupWidth = Math.max(minBarWidth * barsCount, 140);

  return Math.max(
    groupWidth * groupsCount + (groupsCount - 1) * (groupWidth * minBarGroupPadding),
    width - margin.left - margin.right
  );
};

export const calculateSpace = (bandwidth: number, barsCount: number): number =>
  Math.max((bandwidth - 80 * barsCount) / 2, 0);

import { format as numeral } from 'd3-format';

export function getLabelForBar(bar: any, modelFields?: ModelFields[]) {
  const { key, value } = bar;
  const format = modelFields?.filter((it) => it.propertyName === key)[0]?.renderFormat;

  // console.log(format, value);

  if (value == null) {
    return 'None';
  }

  if (format === 'STRING' || format === 'FACEBOOK_PAGE') {
    return value;
  }

  if (format == 'URL') {
    return formatURLLabel(value);
  }

  if (format == 'PERCENTAGE') {
    return numeral('.1~%')(value);
  }

  if (format == 'USD') {
    return numeral('$.2s')(value);
  }

  if (format === 'NUMBER') {
    return numeral('.2s')(value);
  }

  const label = abbrNum(roundToDecimal(value));

  if (isNaN(label)) {
    return value;
  }

  return label;
}

function roundToDecimal(num: number) {
  return Math.round((num + Number.EPSILON) * 100) / 100;
}
