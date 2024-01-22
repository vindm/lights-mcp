import { AdBreakdownFilter } from '#/src/components/filters/AdBreakdownFilter/AdBreakdownFilter';
import { BreakdownFilter } from '#/src/types/BreakdownFilter';
import React from 'react';

export const Filters = (props) => {
  const { model } = props;

  return (
    <>
      {model.modelData?.filters.map((filter, index) => (
        <AdBreakdownFilter
          key={index}
          size={'sm'}
          modelValue={model.modelData}
          value={filter}
          buttonProps={{
            className: model.modelData.filters.length === 1 ? 'max-w-[360px]' : 'max-w-[240px]'
          }}
          onChange={(filter) => {
            const nextFilters = model.modelData.filters
              .map((f, i) => (i === index ? filter : f))
              .filter(Boolean);

            model.setFilters(nextFilters as BreakdownFilter[]);
          }}
        />
      ))}
    </>
  );
};
