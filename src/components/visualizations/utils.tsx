import { Breakdown } from '#/src/types/Breakdown';
import { formatURLLabel } from '#/src/utils/format/formatURLLabel';

export const DEFAULT_SELECTED_ITEMS_COUNT = 10;

export const axisLineClassName = 'stroke-neutral-2 pointer-events-none';
export const tickLineClassName = 'stroke-neutral-2';
export const tickLabelClassName = 'fill-gray-600 text-[10px] font-sans';

export const placeholderColorScale = () => 'loader';
export type ColorScale = (key: string, index?: number) => string;

export const formatBreakdownLabel = (breakdown: string, label: string) =>
  breakdown === Breakdown.LANDING_PAGE ? formatURLLabel(label) : label;
export const normalizeKey = (key?: string | null): string => {
  return String(key || '')?.replace(/[^a-zA-Z0-9]+/g, '') || '';
};
