import React from 'react';
import { AriaDatePickerProps, DateValue } from 'react-aria';
import { CUSTOM_LAST_UNIT } from '#/packages/model/types/CustomLastUnitType';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { UseDateRangeProps, classNames, formatDateRange, useDateRange } from '#/packages/ui';
import {
  CUSTOM_LAST_UNIT_LABELS,
  TIME_RANGE_LABELS
} from '#/src/components/filters/date-range/consts';

export const DateRangeLabel: React.FC<
  UseDateRangeProps & {
    isActive: boolean;
    timeRangeType?: TIME_RANGE_TYPE;
    compareStart?: AriaDatePickerProps<DateValue>;
    compareEnd?: AriaDatePickerProps<DateValue>;
    customSince?: { start: string };
    customLast?: { n: number; unit: CUSTOM_LAST_UNIT };
  }
> = ({
  timeRangeType = TIME_RANGE_TYPE.CUSTOM,
  dateFormat,
  start,
  end,
  isActive,
  compareStart,
  compareEnd,
  customSince,
  customLast
}) => {
  const { label } = useDateRange({
    dateFormat: dateFormat,
    start: start,
    end: end
  });
  const compareDateRange = useDateRange({
    dateFormat: dateFormat,
    start: compareStart,
    end: compareEnd
  });

  const timeRangeLabel =
    timeRangeType === TIME_RANGE_TYPE.CUSTOM ? '' : TIME_RANGE_LABELS[timeRangeType];

  return label ? (
    <div className={'inline truncate space-x-1'}>
      {timeRangeLabel ? (
        <span className={classNames(isActive ? 'text-gray-400' : 'text-gray-500')}>
          {timeRangeType === TIME_RANGE_TYPE.CUSTOM_LAST && customLast
            ? `Last ${customLast?.n} ${CUSTOM_LAST_UNIT_LABELS[customLast?.unit]}: `
            : timeRangeType === TIME_RANGE_TYPE.CUSTOM_SINCE && customSince
              ? `Since ${formatDateRange(
                  new Date(customSince?.start),
                  new Date(customSince?.start),
                  {
                    month: 'short',
                    ...dateFormat,
                    locale: 'en-GB',
                    timeZone: 'UTC'
                  }
                )}: `
              : `${timeRangeLabel?.trim()}: `}
        </span>
      ) : null}

      <span>{label?.trim()}</span>

      {compareStart?.value && compareEnd?.value ? (
        <>
          <span className={classNames('text-gray-200', !isActive && 'text-gray-500')}>vs.</span>
          <span>{compareDateRange.label?.trim()}</span>
        </>
      ) : null}
    </div>
  ) : null;
};
