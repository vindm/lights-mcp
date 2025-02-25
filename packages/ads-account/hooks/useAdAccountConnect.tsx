import { useCallback, useEffect, useId, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import fbLoginConfig from '#/packages/ads-account/config/fbLoginConfig';
import linkedinLoginConfig from '#/packages/ads-account/config/linkedinLoginConfig';
import tiktokLoginConfig from '#/packages/ads-account/config/tiktokLoginConfig';
import { Platform } from '#/packages/ads-account/constants/Platform';
import { WorkspaceAdAccountRequest } from '#/packages/workspace/types/WorkspaceAdAccountRequest';

declare const FB: any;

export type AdModals = Record<Platform, boolean>;

export interface AdAccountCredentials {
  accessToken: string;
  refreshToken?: string;
}

export type AdAccountsCredentialsMap = Record<Platform, AdAccountCredentials>;

type FacebookData = {
  authResponse: {
    accessToken: string;
    userID: string;
    expiresIn: number;
    signedRequest: string;
    graphDomain: string;
    data_access_expiration_time: number;
  };
  status: 'connected' | 'not_authorized' | 'unknown';
};

export const useAdAccountConnect = (props: { source?: string } = {}) => {
  const { source } = props;

  const id = useId();
  const state = useMemo(
    () => ({
      source: source || id
    }),
    [source, id]
  );
  const stateStr = JSON.stringify(state);

  const [adModals, setAdModals] = useState<AdModals>({} as AdModals);
  const [adCredsMap, setAdCredsMap] = useState<AdAccountsCredentialsMap>(
    {} as AdAccountsCredentialsMap
  );
  const [fetchedAdAccounts, setFetchedAdAccounts] = useState<WorkspaceAdAccountRequest[]>([]);

  const setAdModal = useCallback(
    (key: Platform, value: boolean) => {
      setAdModals((prev) => ({ ...prev, [key]: value }));
    },
    [setAdModals]
  );

  const setAdCreds = useCallback(
    (key: Platform, cred: AdAccountCredentials) => {
      setAdCredsMap((prev) => ({ ...prev, [key]: cred }));
    },
    [setAdCredsMap]
  );

  const handleFacebookLogin = useCallback(() => {
    FB.login(
      (response: FacebookData) => {
        if (response.status === 'connected') {
          setAdModal(Platform.META, true);
          setAdCreds(Platform.META, {
            accessToken: response.authResponse.accessToken
          });
          console.log('Logged in.');
        } else {
          console.log('Not logged in.');
        }
      },
      { scope: fbLoginConfig.scope }
    );
  }, [setAdModal, setAdCreds]);

  const handleLinkedinLogin = useCallback(() => {
    const width = 500;
    const height = 600;
    // Center popup window relative to the current window
    const left = window.innerWidth / 2 - width / 2 + window.screenX;
    const top = window.innerHeight / 2 - height / 2 + window.screenY;

    window.open(
      `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${linkedinLoginConfig.client_id}&redirect_uri=${encodeURIComponent(`${linkedinLoginConfig.redirect_uri}`)}&scope=${linkedinLoginConfig.scope}&state=${stateStr}`,
      'authWindow',
      `width=${width},height=${height},top=${top},left=${left},scrollbars=yes,resizable=yes`
    );
  }, [stateStr]);

  const handleTiktokLogin = useCallback(() => {
    const width = 500;
    const height = 600;
    // Center popup window relative to the current window
    const left = window.innerWidth / 2 - width / 2 + window.screenX;
    const top = window.innerHeight / 2 - height / 2 + window.screenY;

    window.open(
      `https://business-api.tiktok.com/portal/auth?app_id=${tiktokLoginConfig.app_id}&response_type=code&redirect_uri=${encodeURIComponent(`${tiktokLoginConfig.redirect_uri}`)}&state=${stateStr}`,
      'authWindow',
      `width=${width},height=${height},top=${top},left=${left},scrollbars=yes,resizable=yes`
    );
  }, [stateStr]);

  const handleYouTubeLogin = useCallback(() => {
    const width = 500;
    const height = 600;
    // Center popup window relative to the current window
    const left = window.innerWidth / 2 - width / 2 + window.screenX;
    const top = window.innerHeight / 2 - height / 2 + window.screenY;

    window.open(
      `/connect-callback/google-ads`,
      'authWindow',
      `width=${width},height=${height},top=${top},left=${left},scrollbars=yes,resizable=yes`
    );
  }, []);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.data?.type !== 'oauth') {
        return;
      }

      if (event.data?.state?.source && event.data.source !== state.source) {
        return;
      }

      if (event.data.platform === Platform.LINKEDIN || event.data.platform === 'LINKEDIN') {
        if (event.data.success) {
          setAdModal(Platform.LINKEDIN, true);
          setAdCreds(Platform.LINKEDIN, {
            accessToken: event.data.accessToken,
            refreshToken: event.data.refreshToken
          });
        } else {
          console.log('Failed to connect with LinkedIn');
        }
      } else if (event.data.platform === Platform.TIKTOK || event.data.platform === 'TIKTOK') {
        if (event.data.success) {
          setAdModal(Platform.TIKTOK, true);
          setAdCreds(Platform.TIKTOK, { accessToken: event.data.accessToken });
        } else {
          console.log('Failed to connect with TikTok');
        }
      } else if (event.data.platform === Platform.GOOGLE_ADS) {
        if (event.data.success) {
          console.log('Connected with YouTube', event);
          setAdModal(Platform.GOOGLE_ADS, true);
          setAdCreds(Platform.GOOGLE_ADS, {
            accessToken: event.data.accessToken,
            refreshToken: event.data.refreshToken
          });
          setFetchedAdAccounts(event.data.fetchedAdAccounts);
        } else {
          console.log('Failed to connect with YouTube', event);
          toast.error('Failed to connect with YouTube', { autoClose: 5000 });
        }
      }
    };

    window.addEventListener('message', onMessage);

    return () => {
      window.removeEventListener('message', onMessage);
    };
  }, [setAdModal, setAdCreds, state]);

  const connect = useCallback(
    (platform: Platform) => {
      switch (platform) {
        case Platform.META:
          return handleFacebookLogin();
        case Platform.LINKEDIN:
          return handleLinkedinLogin();
        case Platform.TIKTOK:
          return handleTiktokLogin();
        case Platform.GOOGLE_ADS:
          return handleYouTubeLogin();
        default:
          return undefined;
      }
    },
    [handleFacebookLogin, handleLinkedinLogin, handleTiktokLogin, handleYouTubeLogin]
  );

  return {
    adModals,
    setAdModal,
    adCredsMap,
    connect,
    fetchedAdAccounts
  };
};
