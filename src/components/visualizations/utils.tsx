import React from 'react';
import { BAR_COLUMNS_LIMIT } from '#/src/components/visualizations/BarChart/utils';
import { GALLERY_METRICS_LIMIT } from '#/src/components/visualizations/GalleryChart/utils';
import { LINE_METRICS_LIMIT } from '#/src/components/visualizations/LineChart/uitls';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import { formatURLLabel } from '#/src/utils/format/formatURLLabel';

export const DEFAULT_SELECTED_ITEMS_COUNT = 20;

export const axisLineClassName = 'stroke-neutral-2';
export const tickLineClassName = 'stroke-neutral-2';
export const tickLabelClassName = 'fill-gray-600 text-[10px] font-sans';

export const placeholderColorScale = () => 'gray-200';

export const formatBreakdownLabel = (breakdown: string, label: string) =>
  breakdown === Breakdown.LANDING_PAGE ? formatURLLabel(label) : label;

export const LimitByChartType: Record<ChartType, number> = {
  [ChartType.LINE]: LINE_METRICS_LIMIT,
  [ChartType.BAR]: BAR_COLUMNS_LIMIT,
  [ChartType.GALLERY]: GALLERY_METRICS_LIMIT,
  [ChartType.TABLE]: Infinity
};
