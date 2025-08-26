import React from 'react';
import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { LineChart } from '#/src/components/visualizations/LineChart/LineChart';

export const LineChartGradient: React.FC<
  ChartProps & {
    stacked?: boolean;
    positive?: boolean;
    model: AdBreakdownModel;
  }
> = (props) => {
  return <LineChart {...props} gradient />;
};
