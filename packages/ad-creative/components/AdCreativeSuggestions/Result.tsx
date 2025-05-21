import React from 'react';
import Markdown from 'react-markdown';
import type { AdCreative } from '#/packages/ad-creative/types/AdCreative';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { Loader } from '#/packages/ui';
import { useAdCreativeSuggestionStreamQuery } from '../../queries/useAdCreativeSuggestionsStreamQuery';

export const Result: React.FC<{
  currency?: string;
  modelData: AdBreakdownSpecs;
  adsAccounts: AdsAccount[];
  metric?: string;
  ad: AdCreative & { imageUrl?: string };
  refAds: (AdCreative & { imageUrl?: string })[];
  isLoading?: boolean;
}> = (props) => {
  const { currency, modelData, metric, ad, refAds, isLoading } = props;

  const {
    data: suggestion,
    error,
    isLoading: isResultLoading
  } = useAdCreativeSuggestionStreamQuery({
    modelData,
    currency,
    metric,
    ad,
    refAds,
    isLoading
  });

  return isLoading || (isResultLoading && !suggestion) ? (
    <div className={'flex flex-col h-full flex-1 items-center justify-center gap-y-2 pb-[70px]'}>
      <Loader size={'lg'} />
      <span className={'text-gray-600'}>Generating recommendations...</span>
    </div>
  ) : error ? (
    <div className={'flex flex-col h-full flex-1 items-center justify-center gap-y-2'}>
      <p>Something went wrong</p>
    </div>
  ) : (
    <div className={'min-h-full flex flex-col p-6'}>
      <div
        className={
          '[&>h3:not(:first-child)]:pt-6 [&>h3:not(:first-child)]:mt-6 [&>h3:not(:first-child)]:border-t'
        }
      >
        <Markdown
          components={{
            p: (props) => <p className={'text-sm text-gray-700 mb-3'} {...props} />,
            li: (props) => <li className={'text-sm text-gray-700 my-1'} {...props} />,
            h3: (props) => <h3 className={'text-sm font-bold text-gray-700 mb-3'} {...props} />,
            h4: (props) => <h4 className={'text-sm font-medium text-gray-900 mb-2'} {...props} />
          }}
        >
          {suggestion as string}
        </Markdown>
      </div>
    </div>
  );
};
