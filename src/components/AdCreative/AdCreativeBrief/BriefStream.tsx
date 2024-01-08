import React from 'react';
import Markdown from 'react-markdown';
import { Loader } from '#/packages/ui';
import { AdCreative, AdCreativeAsset } from '#/src/components/AdCreative/types';
import { useBriefStreamQuery } from './useBriefStreamQuery';

export const BriefStream: React.FC<{
  ad?: AdCreative;
  asset?: AdCreativeAsset;
  isAssetsLoading?: boolean;
}> = (props) => {
  const { ad, asset, isAssetsLoading } = props;

  const {
    data: brief,
    error,
    isLoading
  } = useBriefStreamQuery({
    ad,
    asset,
    isAssetsLoading
  });

  return isLoading && !brief ? (
    <div className={'flex flex-col h-full flex-1 items-center justify-center gap-y-2'}>
      <span>Generating creative brief...</span>
      <Loader size={'large'} />
    </div>
  ) : error ? (
    <div>
      <p>Something went wrong</p>
    </div>
  ) : (
    <div className={'min-h-full flex flex-col'}>
      <div
        className={
          'p-6 [&>h3:not(:first-child)]:pt-6 [&>h3:not(:first-child)]:mt-6 [&>h3:not(:first-child)]:border-t'
        }
      >
        <Markdown
          components={{
            p: (props) => <p className={'text-sm text-gray-700 mb-3'} {...props} />,
            h3: (props) => <h3 className={'text-sm font-bold text-gray-700 mb-3'} {...props} />,
            h4: (props) => <h4 className={'text-sm font-medium text-gray-900 mb-2'} {...props} />
          }}
        >
          {brief as string}
        </Markdown>
      </div>
    </div>
  );
};
