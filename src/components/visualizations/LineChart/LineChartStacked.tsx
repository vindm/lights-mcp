import React from 'react';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { LineChart } from '#/src/components/visualizations/LineChart/LineChart';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';

export const LineChartStacked: React.FC<
  ChartProps & {
    stacked?: boolean;
    model: AdBreakdownModel;
  }
> = (props) => {
  return <LineChart {...props} stacked />;
};
