'use client';
import { use, useEffect } from 'react';
import { Platform } from '#/packages/ads-account/constants/Platform';
import { Loader } from '#/packages/ui';

const ConnectCallbackPage = (props: any) => {
  const searchParams = use(props.searchParams);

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
