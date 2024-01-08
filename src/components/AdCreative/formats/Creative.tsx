import React from 'react';
import { AdCreativeMedia } from '#/src/components/AdCreative/AdCreativeAsset';
import type { AdCreativeAsset } from '#/src/components/AdCreative/types';

export const Creative: React.FC<{
  asset?: AdCreativeAsset;
  width: number;
  isLoading?: boolean;
  onLoad: () => void;
}> = (props) => {
  const { asset, width, isLoading, onLoad } = props;

  return (
    <div className={'w-full overflow-hidden rounded-lg shadow-xl bg-white'}>
      {asset && width ? (
        <AdCreativeMedia width={width} asset={asset} onLoad={onLoad} />
      ) : (
        <div className={'w-full aspect-square flex justify-center items-center'}>
          {isLoading || !width ? null : (
            <span className={'text-gray-500 text-xs'}>Asset not longer available</span>
          )}
        </div>
      )}
    </div>
  );
};
