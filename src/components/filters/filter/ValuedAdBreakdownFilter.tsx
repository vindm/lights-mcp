import React, { memo, useCallback } from 'react';
import {
  AdBreakdownFilter,
  AdBreakdownFilterProps
} from '#/src/components/filters/filter/AdBreakdownFilter';
import type { AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';

export const ValuedAdBreakdownFilter: React.FC<
  Omit<AdBreakdownFilterProps, 'onChange'> & {
    index: number;
    onChange?: (index: number, filter?: AdBreakdownSpecsFilter) => void;
  }
> = memo((props) => {
  const { index, onChange, ...rest } = props;

  const handleChange = useCallback(
    (filter?: AdBreakdownSpecsFilter) => {
      return onChange?.(index, filter);
    },
    [index, onChange]
  );

  return <AdBreakdownFilter {...rest} onChange={onChange && handleChange} />;
});
