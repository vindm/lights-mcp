import React from 'react';
import { ChangeLabel } from '#/src/components/metrics/MetricsList';

export const CellChangeLabel = (props) => {
  const { field, datum, rest } = props;

  const shouldBePositive = !field.propertyName.startsWith('cost');

  const diff =
    datum.compare?.[field.propertyName] === 0
      ? Infinity
      : datum.compare?.[field.propertyName]
        ? (datum[field.propertyName] - datum.compare?.[field.propertyName]) /
          datum.compare?.[field.propertyName]
        : Infinity;

  return (
    <ChangeLabel
      diff={diff}
      shouldBePositive={shouldBePositive}
      indicator={'icon'}
      className={'truncate flex items-center max-w-full shrink-1'}
      {...rest}
    />
  );
};
