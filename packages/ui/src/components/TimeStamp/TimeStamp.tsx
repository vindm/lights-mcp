import React from 'react';
import { useTimeStamp, useTimeStampProps } from '../../hooks';
import { Tooltip } from '../Tooltip';

export type TimeStampProps = Omit<useTimeStampProps, 'timeZone'> & {
  timezone?: useTimeStampProps['timeZone'];
  tooltip?: boolean | string;
};

export const TimeStamp: React.FC<TimeStampProps> = (props) => {
  const {
    time,
    timezone: timeZone,
    dateFormat,
    timeFormat,
    zoneFormat,
    weekDayFormat,
    hideCurrentYear,
    divider,
    tooltip,
    Component = 'span',
    ...rest
  } = props;

  const { timestamp, zone } = useTimeStamp({
    time,
    timeZone,
    dateFormat,
    timeFormat,
    zoneFormat,
    weekDayFormat,
    hideCurrentYear,
    divider
  });

  const { timestamp: tooltipTimestamp } = useTimeStamp({
    time,
    timeZone,
    dateFormat: 'do MMMM yyyy',
    timeFormat: 'HH:mm a',
    zoneFormat,
    divider: ', '
  });

  const content = (
    <Component {...rest}>
      {timestamp}
      {zone ? ' ' : ''}
      {zone ? <span>{zone}</span> : null}
    </Component>
  );

  return tooltip ? (
    <Tooltip content={typeof tooltip === 'string' ? tooltip : tooltipTimestamp}>{content}</Tooltip>
  ) : (
    content
  );
};

export default TimeStamp;
