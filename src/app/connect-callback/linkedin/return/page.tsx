'use client';
import { useEffect } from 'react';

const ConnectCallbackPage = ({ searchParams }: any) => {
  useEffect(() => {
    window.opener?.postMessage(
      {
        type: 'oauth',
        platform: 'linkedin',
        accessToken: searchParams.accessToken,
        success: !!searchParams.accessToken
      },
      '*'
    );
    window.close();
  }, []);

  return null; // This page does not need to render anything
};

export default ConnectCallbackPage;
