import React, { ReactNode, memo, useEffect, useMemo, useState } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useModelAdsAccounts } from '#/packages/model/hooks/AdBreakdownModel/useModelAdsAccount';
import {
  AdBreakdownSpecsLayoutMode,
  AdBreakdownSpecsPeriod
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { createPeriod } from '#/src/utils/date/createPeriod';

export const ChartContextProvider = memo<{
  id?: string;
  adsAccountIds?: AdsAccount['id'][];
  selectedChartType: ChartType;
  disableUI?: boolean;
  disableScales?: boolean;
  isWidget?: boolean;
  isStatic?: boolean;
  size: 'xs' | 'sm' | 'md';
  currency: string;
  period: AdBreakdownSpecsPeriod | null;
  timeRangeType: TIME_RANGE_TYPE;
  comparePeriod: AdBreakdownSpecsPeriod | null;
  compareTo?: TIME_RANGE_TYPE | null;
  chartContainerRef: React.RefObject<HTMLDivElement>;
  layoutMode?: AdBreakdownSpecsLayoutMode;
  breakdowns: Breakdown[];
  children: ReactNode;
  disableGuidelines?: boolean;
}>((props) => {
  const {
    id,
    adsAccountIds,
    selectedChartType,
    disableScales,
    disableGuidelines,
    isWidget = false,
    isStatic = isWidget,
    size = disableScales ? 'xs' : isWidget ? 'sm' : 'md',
    currency,
    period,
    timeRangeType,
    comparePeriod,
    compareTo,
    ...rest
  } = props;

  const adsAccounts = useModelAdsAccounts(id, adsAccountIds);

  const [disableToolTip, setDisableToolTip] = useState(isStatic);

  const dateRange = useMemo(
    () => ({
      period: createPeriod(period, timeRangeType),
      timeRangeType
    }),
    [period, timeRangeType]
  );
  const compareDateRange = useMemo(
    () =>
      comparePeriod || compareTo
        ? {
            period: createPeriod(comparePeriod, compareTo),
            timeRangeType: compareTo
          }
        : null,
    [comparePeriod, compareTo]
  );

  useEffect(() => {
    setDisableToolTip(isStatic);
  }, [isStatic]);

  return (
    <ChartContext.Provider
      value={{
        id,
        size,
        isStatic,
        isWidget,
        adsAccountIds,
        disableScales,
        disableGuidelines,
        currency: currency ?? adsAccounts?.[0]?.currency,
        selectedChartType,
        disableToolTip,
        setDisableToolTip,
        dateRange,
        compareDateRange,
        ...rest
      }}
    >
      {props.children}
    </ChartContext.Provider>
  );
});
