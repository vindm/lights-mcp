import React, { createContext } from 'react';
import { AdsAccount } from '#/src/types/AdsAccount';
import { ChartType } from '#/src/types/ChartType';

export const ChartContext = createContext<{
  selectedChartType?: ChartType;
  adsAccount?: AdsAccount;
  disableToolTip?: boolean;
  setDisableToolTip: (isDisabled?: boolean) => void;
}>({
  selectedChartType: ChartType.BAR,
  adsAccount: undefined,
  disableToolTip: true,
  setDisableToolTip: () => {
    console.log('setDisableToolTip');
  }
});
