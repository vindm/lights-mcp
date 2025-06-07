import { ChartType } from '#/packages/model/types/ChartType';

export const getAdBreakdownResultQueryUrl = (selectedVisualization: ChartType) =>
  [ChartType.LINE, ChartType.LINE_STACKED].includes(selectedVisualization)
    ? `/content-item/answer/line`
    : `/content-item/answer`;
