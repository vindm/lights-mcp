import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import { AxisConfig, YAxisConfig } from '#/src/types/AdBreakdownChartSettingsModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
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

export const getKeyGroups = (axisSettings: AxisConfig[AxisAssignment] = {}, stacked?: boolean) => {
  const configs = Object.values(axisSettings);

  if (!stacked) {
    return (
      configs
        .map((config) => config.keys || [])
        .flat()
        .map((k) => [k]) || []
    );
  }

  return configs.map((config) => config.keys).filter((keys) => keys?.length) || [];
};
export const getKeysBySide = (axisSettings: AxisConfig[AxisAssignment]) => {
  const { left, right } = Object.values(axisSettings || {}).reduce<{
    left: YAxisConfig[];
    right: YAxisConfig[];
  }>(
    (acc, axisConfig, i) => ({
      left: i % 2 === 0 ? [...acc.left, axisConfig || []] : acc.left,
      right: i % 2 === 1 ? [...acc.right, axisConfig || []] : acc.right
    }),
    {
      left: [],
      right: []
    }
  );

  return [left, right];
};
