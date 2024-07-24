import React, { createContext } from 'react';
import { AdsAccount } from '#/src/types/AdsAccount';
import { ChartType } from '#/src/types/ChartType';

export const ChartContext = createContext<{
  disableToolTip: boolean;
  setDisableToolTip: React.Dispatch<React.SetStateAction<boolean>>;
  selectedChartType?: ChartType;
  adsAccountId?: AdsAccount['id'];
  currency?: string;
}>({
  selectedChartType: ChartType.BAR,
  adsAccountId: undefined,
  currency: 'USD',
  disableToolTip: true,
  setDisableToolTip: () => {
    console.log('setDisableToolTip');
  }
});
