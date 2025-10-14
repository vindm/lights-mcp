import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import {
  useDynamicImageQuery,
  useDynamicVideoQuery,
  useMetaAssetsQuery
} from './useMetaAssetsQuery';

export const useCreativeAssetQuery = (props) => {
  const { id, disabled, adId, videoId, imageHash, adsAccountId } = props;
  const [workspace] = useWorkspace();

  const assetsQuery = useMetaAssetsQuery({
    id,
    public: disabled,
    adId: !imageHash && !videoId ? adId : null,
    accountId: adsAccountId || '',
    workspaceId: workspace?.id || ''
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
    data: assets,
    isLoading,
    isError:
      isError ||
      (isSuccess && !assets.length) ||
      (isSuccess &&
        assets?.every((asset) => !asset.source && !asset.permalinkUrl && !asset.embedHtml))
  };
};
