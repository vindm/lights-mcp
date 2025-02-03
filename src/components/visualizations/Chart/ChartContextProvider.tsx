import React, { useEffect, useMemo, useState } from 'react';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { useModelAdsAccounts } from '#/src/hooks/AdBreakdownModel/useModelAdsAccount';
import { createPeriod } from '#/src/utils/date/createPeriod';

export const ChartContextProvider = (props) => {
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
};
