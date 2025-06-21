import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { getBreakdownsPropertyNames } from '#/packages/model-field/utils/getBreakdownsPropertyNames';
import { getBreakdownValue } from '#/packages/model-field/utils/getBreakdownValue';
import { formatURLLabel } from '#/packages/ui/src/utils/format/formatURLLabel';

export const DEFAULT_SELECTED_ITEMS_COUNT = 10;

export const axisLineClassName = 'stroke-neutral-200 pointer-events-none';
export const tickLineClassName = 'stroke-neutral-200';
export const tickLabelClassName = 'fill-gray-600 text-[10px] font-sans';

export const placeholderColorScale = () => 'loader';
export type ColorScale = (key: string, index?: number) => string;

export const formatBreakdownLabel = (breakdown: string, label: string) =>
  breakdown === Breakdown.LANDING_PAGE ? formatURLLabel(label) : label;

export const normalizeKey = (key?: string | null): string => {
  return String(key || '')?.replace(/[^a-zA-Z0-9]+/g, '') || '';
};
export const accentColorsRange = Array(10)
  .fill('')
  .map((_, i) => `accent-${i + 1}`);
export const neutralColorsRange = Array(4)
  .fill('')
  .map((_, i) => `gray-${i + 1}00`)
  .reverse();

export const buildDataAxisKey = (
  datum: Record<string, any>,
  props: (Breakdown | CustomDimension | string)[]
) => {
  return datum
    ? props
        .map((prop) => getBreakdownValue(datum, prop) || 'None')
        .filter(Boolean)
        .join(' | ')
    : '';
};

export const buildDataAxisLabel = (
  datum: Record<string, any>,
  props: (Breakdown | CustomDimension)[]
) => {
  return getBreakdownsPropertyNames(props)
    .map((prop) => formatBreakdownLabel(prop, datum?.[prop]))
    .filter(Boolean)
    .join(', ');
};
