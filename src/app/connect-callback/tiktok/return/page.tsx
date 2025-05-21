'use client';
import { use, useEffect } from 'react';
import { Platform } from '#/packages/ads-account/constants/Platform';
import { Loader } from '#/packages/ui';

const ConnectCallbackPage = (props) => {
  const searchParams = use(props.searchParams);

  useEffect(() => {
    window.opener?.postMessage(
      {
        type: 'oauth',
        platform: Platform.TIKTOK,
        source: searchParams.source,
        accessToken: searchParams.accessToken,
        success: Boolean(searchParams.accessToken)
      },
      '*'
    );
    window.close();
  }, [searchParams.accessToken]);

  return (
    <div className='flex justify-center items-center h-screen'>
      <Loader size={'large'} />
    </div>
  );
};

export default ConnectCallbackPage;
