'use client';
import { useEffect } from 'react';
import { Loader } from '#/packages/ui';
import { Platform } from '#/src/constants/Platform';

const ConnectCallbackPage = ({ searchParams }: any) => {
  useEffect(() => {
    window.opener?.postMessage(
      {
        type: 'oauth',
        platform: Platform.LINKEDIN,
        source: searchParams.source,
        accessToken: searchParams.accessToken,
        refreshToken: searchParams.refreshToken,
        success: Boolean(searchParams.accessToken && searchParams.refreshToken)
      },
      '*'
    );
    window.close();
  }, [searchParams.accessToken, searchParams.refreshToken]);

  return (
    <div className='flex justify-center items-center h-screen'>
      <Loader size={'large'} />
    </div>
  );
};

export default ConnectCallbackPage;
