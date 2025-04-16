'use client';

import { useMutation } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { Platform } from '#/packages/ads-account/constants/Platform';
import { Loader } from '#/packages/ui';

type GoogleAdsCustomerDetails = {
  id: string;
  descriptiveName: string;
  status: string;
  currencyCode: string;
  loginAccountId: string;
  error?: string;
};

type GoogleAdsResponse = {
  success: boolean;
  accessToken?: string;
  refreshToken?: string;
  customersDetails?: GoogleAdsCustomerDetails[];
};

const ConnectCallbackPage = () => {
  const searchParams = useSearchParams();
  const code = searchParams.get('code');

  const { mutate: exchangeCode } = useMutation<GoogleAdsResponse, Error, string>({
    mutationFn: async (code: string) => {
      const response = await fetch('/connect-callback/google-ads/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ code })
      });
      return response.json();
    },
    onSuccess: (data) => {
      // console.log('data', data);
      if (data.success) {
        window.opener?.postMessage(
          {
            type: 'oauth',
            platform: Platform.GOOGLE_ADS,
            accessToken: data.accessToken,
            refreshToken: data.refreshToken,
            fetchedAdAccounts: data?.customersDetails
              ?.filter((account) => !account.error)
              ?.map((account) => ({
                accountId: account.id,
                loginAccountId: account.loginAccountId,
                type: Platform.GOOGLE_ADS,
                refreshToken: data.refreshToken,
                accessToken: data.accessToken ?? '',
                name: account.descriptiveName,
                status: account.status,
                currency: account.currencyCode
              })),
            success: true
          },
          '*'
        );
      } else {
        window.opener?.postMessage(
          {
            type: 'oauth',
            platform: Platform.GOOGLE_ADS,
            success: false,
            data,
            code
          },
          '*'
        );
      }
    },
    onError: (error) => {
      window.opener?.postMessage(
        {
          type: 'oauth',
          platform: Platform.GOOGLE_ADS,
          success: false,
          error,
          code
        },
        '*'
      );
    },
    onSettled: () => {
      setTimeout(() => {
        window.close();
      }, 1000);
    }
  });

  useEffect(() => {
    if (code) {
      exchangeCode(code);
    }
  }, [code]);

  if (!code) {
    return null;
  }

  return (
    <div className='flex justify-center items-center h-screen'>
      <Loader size='xl' />
    </div>
  );
};

export default ConnectCallbackPage;
