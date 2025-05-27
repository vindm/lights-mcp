import { useMutation } from '@tanstack/react-query';
import httpClient from '#/src/libs/api/backendHttpClient';

type GeneratePublicAdPreviewParams = {
  contentItemId: string;
  accountId: string;
  adId: string;
};

function generatePublicAdPreviewApi({
  contentItemId,
  accountId,
  adId
}: GeneratePublicAdPreviewParams) {
  return httpClient.post(`/content-item/${contentItemId}/generate-public-ad-preview`, {
    accountId,
    adId
  });
}

export function useGeneratePublicAdPreviewMutation(props?: {
  onSuccess?: (data: { value: string }) => void;
  onError?: (error: unknown) => void;
}) {
  const { onSuccess, onError } = props || {};

  return useMutation({
    mutationFn: ({ contentItemId, accountId, adId }: GeneratePublicAdPreviewParams) =>
      generatePublicAdPreviewApi({ contentItemId, accountId, adId }),
    onSuccess: (data) => {
      if (onSuccess) {
        onSuccess(data);
      }
    },
    onError: (error) => {
      if (onError) {
        onError(error);
      }
    }
  });
}
