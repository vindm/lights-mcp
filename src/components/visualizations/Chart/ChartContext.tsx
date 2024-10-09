import React, { createContext } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ChartType } from '#/src/types/ChartType';

export const ChartContext = createContext<{
  disableScales: boolean;
  isWidget: boolean;
  isStatic: boolean;
  disableToolTip: boolean;
  setDisableToolTip: React.Dispatch<React.SetStateAction<boolean>>;
  selectedChartType?: ChartType;
  adsAccountId?: AdsAccount['id'];
  currency?: string;
}>({
  disableScales: false,
  isWidget: false,
  isStatic: false,
  selectedChartType: ChartType.BAR,
  adsAccountId: undefined,
  currency: 'USD',
  disableToolTip: true,
  setDisableToolTip: () => {
    console.log('setDisableToolTip');
  }
});
