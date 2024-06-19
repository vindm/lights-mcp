import React, { createContext } from 'react';
import { AdsAccount } from '#/src/types/AdsAccount';
import { ChartType } from '#/src/types/ChartType';

export const ChartContext = createContext<{
  selectedChartType?: ChartType;
  adsAccount?: AdsAccount;
  breakdown?: string;
  openData?: (data: any) => void;
  openMedia?: (data: any) => void;
}>({
  selectedChartType: ChartType.BAR,
  adsAccount: undefined,
  breakdown: undefined,
  openData: (data) => {
    console.log(data);
  },
  openMedia: (data) => {
    console.log(data);
  }
});
