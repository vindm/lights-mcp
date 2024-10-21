import React, { createContext } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ChartType } from '#/src/types/ChartType';

export const ChartContext = createContext<{
  id: string;
  disableScales?: boolean;
  isWidget?: boolean;
  isStatic?: boolean;
  disableToolTip: boolean;
  setDisableToolTip: React.Dispatch<React.SetStateAction<boolean>>;
  selectedChartType?: ChartType;
  adsAccountIds?: AdsAccount['id'][];
  currency?: string;
}>({
  id: '',
  disableScales: false,
  isWidget: false,
  isStatic: false,
  selectedChartType: ChartType.BAR,
  adsAccountIds: undefined,
  currency: 'USD',
  disableToolTip: true,
  setDisableToolTip: () => {
    console.log('setDisableToolTip');
  }
});
