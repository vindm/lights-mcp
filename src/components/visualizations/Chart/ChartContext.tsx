import React, { createContext } from 'react';
import { AdsAccount } from '#/src/types/AdsAccount';
import { ChartType } from '#/src/types/ChartType';

export const ChartContext = createContext<{
  disableToolTip: boolean;
  setDisableToolTip: React.Dispatch<React.SetStateAction<boolean>>;
  selectedChartType?: ChartType;
  adsAccount?: AdsAccount;
}>({
  selectedChartType: ChartType.BAR,
  adsAccount: undefined,
  disableToolTip: true,
  setDisableToolTip: () => {
    console.log('setDisableToolTip');
  }
});
