declare const tolt_referral: string | undefined;

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useAnalytics } from '#/packages/analytics';
import { getWorkspacesQueryKey } from '#/packages/workspace/queries/useWorkspacesQuery';
import httpClient from '#/src/api/backendHttpClient';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { PaymentParams } from '../constants/stripe';
import { CheckoutResponse, SubscriptionType } from '../types/Checkout';

export const useCheckoutMutation = (props: {
  onSuccess?: (checkout: CheckoutResponse) => void | Promise<void>;
}) => {
  const analytics = useAnalytics();
  const queryClient = useQueryClient();
  const [workspace] = useWorkspace();

  return useMutation<CheckoutResponse, AxiosError>({
    mutationFn: async () => {
      if (!workspace?.id) {
        return Promise.reject(new Error('No workspace uuid'));
      }

      const baseDomain = window.location.origin;

      return httpClient.post<CheckoutResponse>('/stripe/checkout', {
        workspaceUuid: workspace.id,
        toltReferral: tolt_referral || workspace.toltReferral,
        successUrl: `${baseDomain}/settings/subscription?payment=${PaymentParams.SUCCESS}`,
        cancelUrl: `${baseDomain}/settings/upgrade?payment=${PaymentParams.CANCEL}`
      });
    },
    onSuccess: async (checkout: CheckoutResponse) => {
      await queryClient.invalidateQueries({ queryKey: getWorkspacesQueryKey() });

      if (!checkout.success || !checkout.url) {
        return null;
      }

      analytics.track('subscription.checkout', { subscriptionType: SubscriptionType.PROFESSIONAL });

      return props.onSuccess?.(checkout);
    }
  });
};
