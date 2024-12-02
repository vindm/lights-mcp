import {
  useDynamicImageQuery,
  useDynamicVideoQuery,
  useMetaAssetsQuery
} from './useMetaAssetsQuery';

export const useCreativeAssetQuery = (props) => {
  const { id, disabled, adId, videoId, imageHash, adsAccountId } = props;

  const assetsQuery = useMetaAssetsQuery({
    id,
    public: disabled,
    adId: !imageHash && !videoId ? adId : null,
    accountId: adsAccountId || ''
  });

  const dynamicImageAssetsQuery = useDynamicImageQuery({
    id,
    public: disabled,
    adId,
    hash: imageHash,
    accountId: adsAccountId || ''
  });

  const dynamicVideoAssetsQuery = useDynamicVideoQuery({
    id,
    public: disabled,
    adId,
    videoId,
    accountId: adsAccountId || ''
  });

  const {
    data: assets,
    isLoading,
    isError,
    isSuccess
  } = imageHash ? dynamicImageAssetsQuery : videoId ? dynamicVideoAssetsQuery : assetsQuery;

  return {
    data: assets?.[0],
    isLoading,
    isError: isError || (isSuccess && !assets.length)
  };
};
