import React from 'react';
import type { AdBreakdownModel } from '#/src/hooks/AdBreakdownModel';
import type { AdCreative } from '#/src/components/AdCreative/types';
import { AdDetails } from '#/src/components/AdCreativeInsights/AdDetails';
import { AdMetrics } from '#/src/components/AdCreativeInsights/AdMetrics';

export const AdCreativeInsights: React.FC<{
  ad: AdCreative;
  model: AdBreakdownModel;
  isLoading?: boolean;
}> = (props) => {
  const { ad, model, isLoading } = props;

  return (
    <div className={'divide-y px-6'}>
      <AdDetails ad={ad} model={model} isLoading={isLoading} />
      <AdMetrics ad={ad} model={model} isLoading={isLoading} />
    </div>
  );
};
