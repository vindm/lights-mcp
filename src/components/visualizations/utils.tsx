import React from 'react';
import { Breakdown } from '#/src/types/Breakdown';
import { formatURLLabel } from '#/src/components/metrics/utils';

export const DEFAULT_SELECTED_ITEMS_COUNT = 8;

export const axisLineClassName = 'stroke-neutral-2';
export const tickLineClassName = 'stroke-neutral-2';
export const tickLabelClassName = 'fill-gray-600 text-[10px] font-sans';

export const placeholderColorScale = () => 'black/10';

export const formatBreakdownLabel = (breakdown: string, label: string) =>
  breakdown === Breakdown.LANDING_PAGE ? formatURLLabel(label) : label;
