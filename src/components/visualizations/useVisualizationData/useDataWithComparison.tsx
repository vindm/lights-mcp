import {
  differenceInDays,
  setHours,
  setMinutes,
  setSeconds,
  startOfMonth,
  startOfWeek
} from 'date-fns';
import { useCallback, useMemo } from 'react';
import {
  LOGICAL_OPERATOR,
  STRING_COMPARISON
} from '#/src/components/filters/AdBreakdownFilter/enums';
import { useSimpleAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery/useSimpleAdBreakdownResultQuery';
import { TimeBucket } from '#/src/types/AdBreakdownModel';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';
import { createPeriod } from '#/src/utils/date/createPeriod';

export const useComparisonDataMatcher = (props) => {
  const { model } = props;
  const {
    breakdown,
    breakdowns = [breakdown].filter(Boolean),
    comparePeriod,
    period,
    timeRangeType
  } = model.modelData.config;

  const timeBucket = model.modelData.visualization.columns.find(
    (c) => c.propertyName === 'dateStart'
  )?.timeBucket;

  const expectedDiffInDays = useMemo(() => {
    const currentPeriod = createPeriod(period, timeRangeType);
    return comparePeriod
      ? timeBucket === TimeBucket.DAILY
        ? differenceInDays(new Date(currentPeriod.start), new Date(comparePeriod?.start))
        : timeBucket === TimeBucket.WEEKLY
          ? differenceInDays(
              startOfWeek(new Date(currentPeriod?.start), { weekStartsOn: 1 }),
              startOfWeek(new Date(comparePeriod?.start), { weekStartsOn: 1 })
            )
          : timeBucket === TimeBucket.MONTHLY
            ? differenceInDays(
                startOfMonth(new Date(currentPeriod?.start)),
                startOfMonth(new Date(comparePeriod?.start))
              )
            : null
      : null;
  }, [comparePeriod, period, timeRangeType, timeBucket]);

  const matchCompareDatums = useCallback(
    (datum, compareDatum) => {
      if (breakdowns.some((breakdown) => compareDatum[breakdown] !== datum[breakdown])) {
        return false;
      }

      if (!datum['dateStart']) {
        return true;
      }

      const actualDiffInDays = differenceInDays(
        setHours(setMinutes(setSeconds(new Date(datum['dateStart']), 0), 0), 0),
        setHours(setMinutes(setSeconds(new Date(compareDatum['dateStart']), 0), 0), 0)
      );

      return actualDiffInDays === expectedDiffInDays;
    },
    [breakdowns, expectedDiffInDays]
  );

  return matchCompareDatums;
};

export const useDataWithComparison = (props) => {
  const { model, isPublic, type = model.modelData.config.selectedVisualization, data } = props;
  const {
    breakdown,
    breakdowns = [breakdown].filter(Boolean),
    comparePeriod
  } = model.modelData.config;

  const {
    data: loadedComparisonData,
    isLoading: isComparisonDataLoading,
    isError: isComparisonError
  } = useSimpleAdBreakdownResultQuery(
    model.id,
    {
      ...model.modelData,
      config: {
        ...model.modelData.config,
        period: comparePeriod,
        timeRangeType: TIME_RANGE_TYPE.CUSTOM,
        dynamicFilters: breakdowns.map((breakdown) => ({
          operator: LOGICAL_OPERATOR.AND,
          conditions: [
            {
              propertyName: breakdown,
              operator: STRING_COMPARISON.IN,
              value: data?.result.map((datum) => datum[breakdown]) || []
            }
          ]
        }))
      }
    },
    type,
    {
      enabled: Boolean(data && comparePeriod),
      public: isPublic
    }
  );

  const matchCompareDatums = useComparisonDataMatcher({
    model
  });

  const dataWithComparison = useMemo(() => {
    if (!loadedComparisonData || !data) {
      return data;
    }

    return {
      ...data,
      result: data.result?.map((datum) => ({
        ...datum,
        compare: loadedComparisonData.result?.find((cdatum) => matchCompareDatums(datum, cdatum))
      }))
    };
  }, [loadedComparisonData, data, matchCompareDatums]);

  return { isLoading: isComparisonDataLoading, data: dataWithComparison };
};
