import React from 'react';
import { AdCreativeAsset } from '#/src/components/AdCreative/AdCreativeAsset';

export const Creative: React.FC<{
  asset: {
    id: string;
    type: string;
    source: string;
    embedHtml?: string;
    width: number;
    height: number;
  };
  width: number;
  isLoading?: boolean;
  onLoad: () => void;
}> = (props) => {
  const { asset, width, isLoading, onLoad } = props;

  return (
    <div className={'w-full overflow-hidden rounded-lg shadow-lg bg-white'}>
      {asset && width ? (
        <AdCreativeAsset width={width} asset={asset} onLoad={onLoad} />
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
