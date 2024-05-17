import { ModelField } from '#/src/types/ModelField';
import { formatValueShort } from '#/src/utils/format/formatValueShort';

export const BAR_COLUMNS_LIMIT = 8;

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
export const getFieldLabel = (
  propertyName: string,
  value: any,
  modelFields?: ModelField[],
  currency?: string
) => {
  const format = modelFields?.find((it) => it.propertyName === propertyName)?.renderFormat;

  return formatValueShort(value, format, currency);
};

export interface DrawBarProps {
  x: number;
  y: number;
  width: number;
  height: number;
  radius: number;
}

export function drawBar(props: DrawBarProps) {
  const { x, y, width, height, radius = 0 } = props;
  const finalRadius = Math.min(Math.min(radius, height), width / 3);

  return `M${x} ${y + finalRadius}
           A${finalRadius} ${radius} 0 0 1 ${x + finalRadius} ${y}
           H${x + width}
           V${y + height}
           H${x}
           V${y + finalRadius}`;
}
