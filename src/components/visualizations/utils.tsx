import { Breakdown } from '#/src/types/Breakdown';
import { formatURLLabel } from '#/src/utils/format/formatURLLabel';

export const DEFAULT_SELECTED_ITEMS_COUNT = 20;

export const axisLineClassName = 'stroke-neutral-2';
export const tickLineClassName = 'stroke-neutral-2';
export const tickLabelClassName = 'fill-gray-600 text-[10px] font-sans';

export const placeholderColorScale = () => 'gray-200';
export type ColorScale = (key: string, index?: number) => string;

export const formatBreakdownLabel = (breakdown: string, label: string) =>
  breakdown === Breakdown.LANDING_PAGE ? formatURLLabel(label) : label;
