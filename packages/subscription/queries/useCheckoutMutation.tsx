declare const tolt_referral: string | undefined;

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useSearchParams } from 'next/navigation';
import { useAnalytics } from '#/packages/analytics';
import { getWorkspacesQueryKey } from '#/packages/workspace/queries/useWorkspacesQuery';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { PaymentParams } from '../constants/stripe';
import { CheckoutResponse, PAYWALL_TYPE, SubscriptionType } from '../types/Checkout';

export const useCheckoutMutation = (props: {
  onSuccess?: (checkout: CheckoutResponse) => void | Promise<void>;
}) => {
  const analytics = useAnalytics();
  const queryClient = useQueryClient();
  const [workspace] = useWorkspace();
  const searchParams = useSearchParams();

  const source = searchParams.get('source') || PAYWALL_TYPE.GENERAL;

  return useMutation<CheckoutResponse, AxiosError>({
    mutationFn: async () => {
      if (!workspace?.id) {
        return Promise.reject(new Error('No workspace uuid'));
      }

      const baseDomain = window.location.origin;

      const toltReferral =
        typeof tolt_referral === 'string' ? tolt_referral : workspace.toltReferral;

      return httpClient.post<CheckoutResponse>('/stripe/checkout', {
        workspaceUuid: workspace.id,
        toltReferral: toltReferral,
        successUrl: `${baseDomain}/settings/subscription?source=${source}&payment=${PaymentParams.SUCCESS}`,
        cancelUrl: `${baseDomain}/settings/upgrade?source=${source}&payment=${PaymentParams.CANCEL}`
      });
    },
    onSuccess: async (checkout: CheckoutResponse) => {
      await queryClient.invalidateQueries({ queryKey: getWorkspacesQueryKey() });

      if (!checkout.success || !checkout.url) {
        return null;
      }

      analytics.track('subscription.checkout', { subscriptionType: SubscriptionType.PROFESSIONAL });

      return props.onSuccess?.(checkout);
    },
    onError: (error) => {
      console.error('error', error);
    }
  });
};
