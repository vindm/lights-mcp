import React from 'react';
import { AdBreakdownFilter } from '#/src/components/filters/AdBreakdownFilter/AdBreakdownFilter';
import { AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';

export const Filters = (props) => {
  const { model } = props;

  return (
    <>
      {model.modelData?.config.filters.map((filter, index) => (
        <AdBreakdownFilter
          key={index}
          size={'sm'}
          adsAccountId={model.modelData.config.adsAccountId}
          value={filter}
          buttonProps={{
            className:
              model.modelData.config.filters.length === 1 ? 'max-w-[360px]' : 'max-w-[240px]'
          }}
          onChange={(filter) => {
            const nextFilters = model.modelData.config.filters
              .map((f, i) => (i === index ? filter : f))
              .filter(Boolean);

            model.setFilters(nextFilters as AdBreakdownSpecsFilter[]);
          }}
        />
      ))}
    </>
  );
};
