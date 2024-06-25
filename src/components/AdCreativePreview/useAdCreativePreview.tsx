import { useEffect, useState } from 'react';
import { AdCreativeAsset } from '#/src/types/AdCreative';

export const useAdCreativePreview = (props: {
  assets?: AdCreativeAsset[];
  isLoading: boolean;
  onAssetChange: (asset: any) => void;
}) => {
  const { assets, isLoading, onAssetChange } = props;

  const [asset, setAsset] = useState<AdCreativeAsset | undefined>(undefined);
  const [isMediaLoading, setIsMediaLoading] = useState<boolean>(true);

  useEffect(() => {
    setIsMediaLoading(Boolean(asset?.id));
    onAssetChange(asset);
  }, [asset?.id]);

  useEffect(() => {
    if (isLoading) {
      setIsMediaLoading(true);
    }
    if (assets?.[0] !== asset) {
      setAsset(assets?.[0]);
    }
  }, [isLoading, assets]);

  return {
    asset,
    isMediaLoading,
    setIsMediaLoading
  };
};
