import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { CheckoutResponse } from '../types/Checkout';

export const useBillingPortal = (props?: {
  onSuccess?: (resp: CheckoutResponse) => void | Promise<void>;
}) => {
  const [workspace] = useWorkspace();

  return useMutation<CheckoutResponse, AxiosError>({
    mutationFn: async () => {
      if (!workspace?.id) {
        return Promise.reject(new Error('No workspace uuid'));
      }

      const baseDomain = window.location.origin;

      return httpClient.post<CheckoutResponse>('/stripe/portal', {
        workspaceUuid: workspace.id,
        returnUrl: `${baseDomain}/settings/subscription`
      });
    },
    onSuccess: async (resp: CheckoutResponse) => {
      await props?.onSuccess?.(resp);
    },
    onError: (error) => {
      console.error('error', error);
    }
  });
};
