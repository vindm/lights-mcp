import React from 'react';
import { Breakdown } from '#/src/types/Breakdown';
import { formatURLLabel } from '#/src/components/metrics/utils';
import { ChartType } from '#/src/types/ChartType';
import { LINE_METRICS_LIMIT } from '#/src/components/visualizations/LineChart/uitls';
import { BAR_METRICS_LIMIT } from '#/src/components/visualizations/BarChart/utils';
import { GALLERY_METRICS_LIMIT } from '#/src/components/visualizations/GalleryChart/utils';

export const DEFAULT_SELECTED_ITEMS_COUNT = 8;

export const axisLineClassName = 'stroke-neutral-2';
export const tickLineClassName = 'stroke-neutral-2';
export const tickLabelClassName = 'fill-gray-600 text-[10px] font-sans';

export const placeholderColorScale = () => 'black/10';

export const formatBreakdownLabel = (breakdown: string, label: string) =>
  breakdown === Breakdown.LANDING_PAGE ? formatURLLabel(label) : label;
export const LimitByChartType: Record<ChartType, number> = {
  [ChartType.LINE]: LINE_METRICS_LIMIT,
  [ChartType.BAR]: BAR_METRICS_LIMIT,
  [ChartType.GALLERY]: GALLERY_METRICS_LIMIT,
  [ChartType.TABLE]: Infinity
};
