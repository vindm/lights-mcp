import React, { createContext } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { AdBreakdownSpecsPeriod } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';

export const ChartContext = createContext<{
  id: string;
  disableScales?: boolean;
  isWidget?: boolean;
  isStatic?: boolean;
  disableToolTip: boolean;
  focusedExternally: boolean;
  setDisableToolTip: React.Dispatch<React.SetStateAction<boolean>>;
  selectedChartType?: ChartType;
  adsAccountIds?: AdsAccount['id'][];
  currency?: string;
  dateRange?: { period: AdBreakdownSpecsPeriod; timeRangeType: TIME_RANGE_TYPE };
  compareDateRange?: { period: AdBreakdownSpecsPeriod; timeRangeType: TIME_RANGE_TYPE };
  breakdowns: Breakdown[];
}>({
  id: '',
  disableScales: false,
  focusedExternally: false,
  isWidget: false,
  isStatic: false,
  selectedChartType: ChartType.BAR,
  adsAccountIds: undefined,
  currency: 'USD',
  disableToolTip: true,
  breakdowns: [],
  setDisableToolTip: () => {
    console.log('setDisableToolTip');
  }
});
