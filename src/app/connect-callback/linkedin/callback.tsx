'use client';
import { useEffect } from 'react';

const ConnectCallbackPage = (accessToken: string) => {
  useEffect(() => {
    window.opener?.postMessage(
      {
        type: 'oauth',
        platform: 'linkedin',
        accessToken
      },
      '*'
    );
    window.close();
  }, []);

  return null; // This page does not need to render anything
};

export default ConnectCallbackPage;
