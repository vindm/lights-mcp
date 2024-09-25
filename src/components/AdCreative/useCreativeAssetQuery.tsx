import { useMetaAssetsQuery } from '#/src/queries/useMetaAssetsQuery';

export const useCreativeAssetQuery = (props) => {
  const { id, disabled, adId, adsAccount } = props;

  const {
    data: assets,
    isLoading,
    isError
  } = useMetaAssetsQuery({
    id,
    public: disabled,
    adId,
    accountId: adsAccount?.id || ''
  });

  return {
    data: assets?.[0],
    isLoading,
    isError
  };
};
