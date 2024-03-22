'use client';
import { useEffect } from 'react';

const ConnectCallbackPage = ({ searchParams }: any) => {
  useEffect(() => {
    window.opener?.postMessage(
      {
        type: 'oauth',
        platform: 'linkedin',
        accessToken: searchParams.accessToken,
        refreshToken: searchParams.refreshToken,
        success: Boolean(searchParams.accessToken && searchParams.refreshToken)
      },
      '*'
    );
    window.close();
  }, [searchParams.accessToken, searchParams.refreshToken]);

  return null; // This page does not need to render anything
};

export default ConnectCallbackPage;
