import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import { formatValueShort } from '#/src/utils/format/formatValueShort';

const minBarWidth = 50;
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

export const getFieldLabel = (
  propertyName: string,
  value: any,
  modelFieldsMap?: ModelFieldsMap,
  currency?: string
) => {
  const format = modelFieldsMap?.get(propertyName)?.renderFormat;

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
