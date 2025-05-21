import React from 'react';
import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { BarChart } from '#/src/components/visualizations/BarChart/BarChart';
import { ChartProps, SvgElementProps } from '#/src/components/visualizations/Chart/types';

export const BarChartStacked: React.FC<
  ChartProps & {
    stacked?: boolean;
    model: AdBreakdownModel;
  }
> = (props) => {
  return <BarChart {...props} stacked />;
};
