import { ModelField } from '#/src/types/ModelField';

export const BAR_COLUMNS_LIMIT = 8;
import { formatValueShort } from '#/src/utils/format/formatValueShort';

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

export const getKeyGroups = (props: {
  keys?: string[];
  axis1Keys?: string[];
  axis2Keys?: string[];
  modelFields?: ModelField[];
  stacked?: boolean;
}): string[][] => {
  const { keys, axis1Keys, axis2Keys, modelFields, stacked } = props;

  const keyGroupsByFormat: Record<string, string[]> = (keys || [])
    .filter((key) => !axis1Keys?.includes(key) && !axis2Keys?.includes(key))
    .reduce(
      (acc, key) => {
        const renderFormat = modelFields?.find((field) => field.propertyName === key)?.renderFormat;

        return renderFormat
          ? {
              ...acc,
              [renderFormat]: [...(acc[renderFormat] || []), key]
            }
          : acc;
      },
      {} as Record<string, string[]>
    );

  return stacked
    ? [axis1Keys || [], axis2Keys || [], ...Object.values(keyGroupsByFormat)].filter(
        (group) => group?.length
      )
    : (keys || []).map((key) => [key]);
};
