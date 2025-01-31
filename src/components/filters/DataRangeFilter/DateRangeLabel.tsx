import React from 'react';
import { UseDateRangeProps, classNames, useDateRange } from '#/packages/ui';
import { TIME_RANGE_LABELS } from '#/src/components/filters/DataRangeFilter/consts';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';

export const DateRangeLabel: React.FC<
  UseDateRangeProps & {
    isActive: boolean;
    timeRangeType: TIME_RANGE_TYPE;
  }
> = (props) => {
  const { label } = useDateRange({
    dateFormat: props.dateFormat,
    start: props.start,
    end: props.end
  });
  const compareDateRange = useDateRange({
    dateFormat: props.dateFormat,
    start: props.compareStart,
    end: props.compareEnd
  });

  const timeRangeLabel =
    props.timeRangeType === TIME_RANGE_TYPE.CUSTOM ? '' : TIME_RANGE_LABELS[props.timeRangeType];

  return label ? (
    <div className={'inline truncate space-x-1'}>
      {timeRangeLabel ? (
        <span className={classNames('text-gray-200', !props.isActive && 'text-gray-500')}>
          {timeRangeLabel?.trim()}:
        </span>
      ) : null}
      <span>{label?.trim()}</span>
      {props.compareStart?.value && props.compareEnd?.value ? (
        <>
          <span className={classNames('text-gray-200', !props.isActive && 'text-gray-500')}>
            vs.
          </span>
          <span>{compareDateRange.label?.trim()}</span>
        </>
      ) : null}
    </div>
  ) : null;
};
