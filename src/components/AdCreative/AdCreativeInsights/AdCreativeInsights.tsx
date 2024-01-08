import { AdDetails } from '#/src/components/AdCreative/AdCreativeInsights/AdDetails';
import { AdMetrics } from '#/src/components/AdCreative/AdCreativeInsights/AdMetrics';
import React from 'react';
import DateRangeFilter from '#/src/components/filters/DateRangeFilter';

export const AdCreativeInsights = (props) => {
  const { ad, model, isLoading } = props;

  return (
    <div className={'divide-y px-6'}>
      <AdDetails ad={ad} model={model} isLoading={isLoading} />
      <AdMetrics ad={ad} model={model} isLoading={isLoading} />
    </div>
  );
};
