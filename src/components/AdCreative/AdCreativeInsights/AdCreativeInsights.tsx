import { AdDetails } from '#/src/components/AdCreative/AdCreativeInsights/AdDetails';
import { AdMetrics } from '#/src/components/AdCreative/AdCreativeInsights/AdMetrics';
import React from 'react';

export const AdCreativeInsights = (props) => {
  const { ad, model } = props;

  return (
    <div className={'divide-y px-6'}>
      <AdDetails ad={ad} model={model} />
      <AdMetrics ad={ad} model={model} />
    </div>
  );
};
