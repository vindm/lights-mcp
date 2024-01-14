import { AdDetails } from '#/src/components/AdCreativeInsights/AdDetails';
import { AdMetrics } from '#/src/components/AdCreativeInsights/AdMetrics';
import React from 'react';

export const AdCreativeInsights = (props) => {
  const { ad, model, isLoading } = props;

  return (
    <div className={'divide-y px-6'}>
      <AdDetails ad={ad} model={model} isLoading={isLoading} />
      <AdMetrics ad={ad} model={model} isLoading={isLoading} />
    </div>
  );
};
