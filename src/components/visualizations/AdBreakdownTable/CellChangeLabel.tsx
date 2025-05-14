import React, { memo } from 'react';
import { FieldGoalDirection } from '#/packages/model-field';
import { ChangeLabel } from '#/src/components/metrics/ChangeLabel';

export const CellChangeLabel = memo((props) => {
  const { field, datum, rest } = props;

  const shouldBePositive = field?.goalDirection === FieldGoalDirection.HIGHER;

  const diff =
    datum.previousPeriod?.[field.propertyName] === 0
      ? Infinity
      : datum.previousPeriod?.[field.propertyName]
        ? (datum[field.propertyName] - datum.previousPeriod?.[field.propertyName]) /
          datum.previousPeriod?.[field.propertyName]
        : Infinity;

  return (
    <ChangeLabel
      diff={diff}
      previousPeriodValue={datum.previousPeriod?.[field.propertyName]}
      shouldBePositive={shouldBePositive}
      indicator={'icon'}
      className={'truncate flex items-center max-w-full shrink-1'}
      {...rest}
    />
  );
});
