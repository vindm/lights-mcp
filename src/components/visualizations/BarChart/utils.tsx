import { AxisConfig, YAxisConfig } from '#/packages/model/types/AdBreakdownChartSettingsModel';
import { AxisAssignment } from '#/packages/model/types/AdBreakdownModel';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';
import { formatValueShort } from '#/packages/model-field/utils/format/formatValueShort';

const minBarWidth = 12;
const minBarGroupWidth = 8;

export const calculateDynamicWidth = (
  groupsCount: number,
  barsCount: number,
  width: number
): number => {
  const minGroupWidth = Math.max(minBarGroupWidth, barsCount * minBarWidth);

  return Math.max(minGroupWidth * groupsCount, width);
};

export const getFieldLabel = (
  propertyName: string,
  value: any,
  modelFieldsMap?: ModelFieldsMap,
  currency?: string,
  countAdId?: number
) => {
  const format = modelFieldsMap?.get(propertyName)?.renderFormat;

  return formatValueShort(value, { format, currency, countAdId, rawValue: true });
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
           A${finalRadius} ${finalRadius} 0 0 1 ${x + finalRadius} ${y}
           H${x + width}
           V${y + height}
           H${x}
           V${y + finalRadius}`;
}

export const getKeyGroups = (
  axisSettings: AxisConfig[AxisAssignment] = {},
  keys: string[],
  stacked?: boolean
) => {
  const configs = Object.values(axisSettings);

  const configKeys = configs.map((config) => config.keys || []);

  const keyGroups = stacked
    ? configKeys.filter((keys) => keys?.length)
    : configKeys.flat().map((k) => [k]);

  return keyGroups
    .map((g) => [...g].sort((a, b) => (keys?.indexOf(a) - keys?.indexOf(b) > 0 ? 1 : -1)))
    .sort((a, b) => (keys?.indexOf(a[0]) - keys?.indexOf(b[0]) > 0 ? 1 : -1));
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
