'use client';

import { createCalendar, getLocalTimeZone, parseDate, today } from '@internationalized/date';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useDateRangePicker, useLocale, useRangeCalendar } from 'react-aria';
import { useDateRangePickerState, useRangeCalendarState } from 'react-stately';
import { useAnalytics } from '#/packages/analytics';
import { useContentItemsActionsContext } from '#/packages/content-item/components/ContentItemActionsProvider';
import { COMPARE_RANGE_TYPE, TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { PAYWALL_TYPE } from '#/packages/subscription/types/Checkout';
import { createComparePeriod } from '#/src/utils/date/createComparePeriod';
import { createPeriod } from '#/src/utils/date/createPeriod';
import {
  DateRangeFilterCompareValue,
  DateRangeFilterValue,
  DateRangeFilterValueOnChange
} from './types';

type UseDateRangeFilterStateProps = {
  value: DateRangeFilterValue;
  onChange: DateRangeFilterValueOnChange;
  compareValue?: DateRangeFilterCompareValue;
  minAvailableDate?: string;
};

export const useDateRangeFilterState = ({
  value,
  onChange,
  compareValue,
  minAvailableDate
}: UseDateRangeFilterStateProps) => {
  const [intermediateState, setIntermediateState] = useState<
    DateRangeFilterValue & { compareValue?: DateRangeFilterCompareValue | null }
  >({
    ...value,
    compareValue
  });
  const ref = useRef(null);
  const labelId = useId();
  const analytics = useAnalytics();
  const { subscription } = useSubscription();
  const { paywallTrigger } = useContentItemsActionsContext();

  const recreateCompareValue = useCallback((prev: typeof intermediateState) => {
    const withCompare = prev?.compareValue?.timeRangeType === COMPARE_RANGE_TYPE.PREVIOUS_PERIOD;

    if (!withCompare) {
      return {};
    }

    const newComparePeriod = prev?.period
      ? createComparePeriod(prev?.period, COMPARE_RANGE_TYPE.PREVIOUS_PERIOD)
      : null;

    return {
      compareValue: {
        timeRangeType: withCompare ? COMPARE_RANGE_TYPE.PREVIOUS_PERIOD : null,
        period:
          withCompare && newComparePeriod
            ? {
                start: parseDate(newComparePeriod?.start),
                end: parseDate(newComparePeriod?.end)
              }
            : null
      }
    };
  }, []);

  useEffect(() => {
    const incomingValue = { ...value, compareValue };
    const updatedIntermediateState = {
      ...incomingValue,
      ...recreateCompareValue(incomingValue)
    };

    setIntermediateState(updatedIntermediateState);
  }, [value, compareValue]);

  const state = useDateRangePickerState({
    onChange: (v) => {
      if (intermediateState?.timeRangeType === TIME_RANGE_TYPE.CUSTOM_SINCE) {
        setIntermediateState((prev) => {
          if (v?.start) {
            return {
              ...prev,
              period: { start: v?.start, end: today(getLocalTimeZone()) },
              customSince: { start: v?.start },
              ...recreateCompareValue({
                ...prev,
                period: { start: v?.start, end: today(getLocalTimeZone()) }
              })
            };
          }

          return { ...prev };
        });
      } else {
        setIntermediateState((prev) => {
          let newTimeRangeType = prev?.timeRangeType;
          const expectedPeriod = createPeriod(null, prev?.timeRangeType);
          if (
            expectedPeriod?.start.toString() !== v?.start.toString() ||
            expectedPeriod?.end.toString() !== v?.end.toString()
          ) {
            newTimeRangeType = TIME_RANGE_TYPE.CUSTOM;
          }

          return {
            ...prev,
            timeRangeType: newTimeRangeType,
            period: v,
            ...recreateCompareValue({ ...prev, period: v })
          };
        });
      }
    },
    value: intermediateState?.period,
    shouldCloseOnSelect: false
  });

  const compareState = useDateRangePickerState({
    value: intermediateState.compareValue?.period
  });

  const { startFieldProps, endFieldProps, calendarProps } = useDateRangePicker(
    {
      value: intermediateState?.period,
      'aria-labelledby': labelId
    },
    state,
    ref
  );

  const compareDateRangePicker = useDateRangePicker(
    {
      value: intermediateState.compareValue?.period,
      'aria-labelledby': labelId
    },
    compareState,
    ref
  );

  const resetChanges = () => {
    setIntermediateState({ ...value, compareValue });
    state.close();
  };

  const applyChanges = () => {
    if (!intermediateState?.period || !intermediateState?.timeRangeType) {
      return;
    }

    const selectedPeriod = createPeriod(intermediateState.period, intermediateState.timeRangeType);
    const diffInDays = selectedPeriod?.end.compare(selectedPeriod?.start);

    const isApplyRestricted =
      diffInDays &&
      subscription?.limits.daysInDateRange &&
      diffInDays >= subscription?.limits.daysInDateRange &&
      !subscription?.paid;

    if (isApplyRestricted) {
      paywallTrigger(PAYWALL_TYPE.TWO_MONTHS_LIMIT);
      analytics.track('upgrade.paywall', {
        currentSubscription: subscription?.type,
        paywallType: PAYWALL_TYPE.TWO_MONTHS_LIMIT
      });

      resetChanges();

      return;
    }

    onChange(
      {
        start: intermediateState?.period?.start.toString(),
        end: intermediateState?.period?.end.toString()
      },
      intermediateState?.timeRangeType,
      { timeRangeType: intermediateState?.compareValue?.timeRangeType },
      intermediateState?.customLast,
      intermediateState?.customSince
    );

    state.close();
  };

  const { locale } = useLocale();
  const rangeCalendarRef = useRef(null);

  const todayDate = today(getLocalTimeZone());
  const nextMonth = todayDate.add({ months: 1 });
  const lastDayOfNextMonth = nextMonth.set({
    day: nextMonth.calendar.getDaysInMonth(nextMonth)
  });

  const rangeCalendarState = useRangeCalendarState({
    ...calendarProps,
    locale,
    createCalendar,
    minValue: minAvailableDate ? parseDate(minAvailableDate) : undefined,
    maxValue: lastDayOfNextMonth
  });

  const {
    calendarProps: rangeCalendarProps,
    prevButtonProps,
    nextButtonProps,
    title
  } = useRangeCalendar(calendarProps, rangeCalendarState, rangeCalendarRef);

  useEffect(() => {
    if (intermediateState.timeRangeType === TIME_RANGE_TYPE.CUSTOM_SINCE) {
      rangeCalendarState.setAnchorDate(today(getLocalTimeZone()));
    } else {
      rangeCalendarState.setAnchorDate(null);
    }

    if (intermediateState.timeRangeType !== TIME_RANGE_TYPE.CUSTOM) {
      const focusedDate = createPeriod(
        intermediateState.period,
        intermediateState.timeRangeType
      )?.start;
      if (focusedDate) {
        rangeCalendarState.setFocusedDate(focusedDate);
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [intermediateState.timeRangeType]);

  return {
    intermediateState,
    recreateCompareValue,
    setIntermediateState,
    state,
    startFieldProps,
    endFieldProps,
    compareDateRangePicker,
    resetChanges,
    applyChanges,

    rangeCalendarRef,
    rangeCalendarState,
    rangeCalendarProps,
    prevButtonProps,
    nextButtonProps,
    title
  };
};
