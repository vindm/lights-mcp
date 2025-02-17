import React, { ReactNode, memo, useEffect, useMemo, useState } from 'react';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { useModelAdsAccounts } from '#/src/hooks/AdBreakdownModel/useModelAdsAccount';
import { createPeriod } from '#/src/utils/date/createPeriod';

export const ChartContextProvider = memo<{
  id;
  adsAccountIds;
  selectedChartType;
  disableUI?: boolean;
  disableScales?: boolean;
  isWidget?: boolean;
  isStatic?: boolean;
  size: 'small' | 'medium' | 'large';
  currency;
  period;
  timeRangeType;
  comparePeriod;
  compareTimeRangeType;
  chartContainerRef;
  layoutMode?: string;
  breakdowns: Breakdown[];
  children: ReactNode;
}>((props) => {
  const {
    id,
    adsAccountIds,
    selectedChartType,
    disableScales,
    isWidget = false,
    isStatic = isWidget,
    size = disableScales ? 'xs' : isWidget ? 'sm' : 'md',
    currency,
    period,
    timeRangeType,
    comparePeriod,
    compareTimeRangeType,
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
      comparePeriod || compareTimeRangeType
        ? {
            period: createPeriod(comparePeriod, compareTimeRangeType),
            timeRangeType: compareTimeRangeType
          }
        : null,
    [comparePeriod, compareTimeRangeType]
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
