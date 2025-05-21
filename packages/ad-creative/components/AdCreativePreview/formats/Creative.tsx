import React from 'react';
import type { AdCreativeAsset } from '#/packages/ad-creative/types/AdCreative';
import { AdCreativeMedia } from '../AdCreativeMedia';

export const Creative: React.FC<{
  assets?: AdCreativeAsset[];
  width: number;
  isLoading?: boolean;
  onLoad: () => void;
}> = (props) => {
  const { assets, width, isLoading, onLoad } = props;
  const asset = assets?.[0];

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
