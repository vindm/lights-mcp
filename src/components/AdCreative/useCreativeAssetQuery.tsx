import { useMetaAssetsQuery } from './useMetaAssetsQuery';

export const useCreativeAssetQuery = (props) => {
  const { id, disabled, adId, adsAccountId } = props;

  const {
    data: assets,
    isLoading,
    isError,
    isSuccess
  } = useMetaAssetsQuery({
    id,
    public: disabled,
    adId,
    accountId: adsAccountId || ''
  });

  return {
    data: assets?.[0],
    isLoading,
    isError: isError || (isSuccess && !assets.length)
  };
};
