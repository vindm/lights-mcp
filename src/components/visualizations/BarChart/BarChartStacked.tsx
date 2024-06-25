import React from 'react';
import { BarChart } from '#/src/components/visualizations/BarChart/BarChart';
import { ChartProps, SvgElementProps } from '#/src/components/visualizations/Chart/types';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';

export const BarChartStacked: React.FC<
  ChartProps & {
    stacked?: boolean;
    model: AdBreakdownModel;
  }
> = (props) => {
  return <BarChart {...props} stacked />;
};
