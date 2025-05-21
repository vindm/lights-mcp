import React, { memo, useCallback } from 'react';
import type { AdBreakdownSpecsFilter } from '#/packages/model/types/AdBreakdownModel';
import {
  AdBreakdownFilter,
  AdBreakdownFilterProps
} from '#/src/components/filters/filter/AdBreakdownFilter';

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
