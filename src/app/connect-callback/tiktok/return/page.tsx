'use client';
import { useEffect } from 'react';
import { Loader } from '#/packages/ui';

const ConnectCallbackPage = ({ searchParams }: any) => {
  useEffect(() => {
    window.opener?.postMessage(
      {
        type: 'oauth',
        platform: 'tiktok',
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
