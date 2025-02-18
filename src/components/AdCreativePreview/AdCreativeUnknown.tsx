import { useEffect, useRef, useState } from 'react';
import { AdCreativeUnknownAsset } from '#/src/types/AdCreative';
import { NavButton } from '../NavButton';

export const AdCreativeUnknown: React.FC<{
  asset: AdCreativeUnknownAsset;
  onLoad: () => void;
  width: number;
}> = ({ asset, onLoad }) => {
  const [iframeError, setIframeError] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const checkIframeContent = () => {
    const iframeElement = iframeRef.current;
    if (!iframeElement) return;

    if (iframeElement.clientWidth === 0 || iframeElement.clientHeight === 0) {
      setIframeError(true);
    }
  };

  useEffect(() => {
    const iframeElement = iframeRef.current;
    if (!iframeElement) return;

    let activeRequests = 0;
    let timeoutId: NodeJS.Timeout;

    const performanceObserver = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        // @ts-expect-error - initiatorType is not typed
        if (entry.initiatorType === 'iframe') {
          if (entry.entryType === 'resource') {
            activeRequests++;

            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => {
              if (activeRequests === 0) {
                checkIframeContent();
              }
            }, 500);

            // Simulate request completion after the resource loads
            setTimeout(() => {
              activeRequests = Math.max(0, activeRequests - 1);
            }, 0);
          }
        }
      });
    });

    performanceObserver.observe({
      entryTypes: ['resource'],
      buffered: true
    });

    return () => {
      performanceObserver.disconnect();
      clearTimeout(timeoutId);
    };
  }, []);
  const isLinkedIn = asset?.permalinkUrl?.includes('linkedin.com/');
  const embedUrl = isLinkedIn
    ? asset?.permalinkUrl?.replace('linkedin.com/', 'linkedin.com/embed/')
    : asset?.permalinkUrl;

  if (isLinkedIn) {
    if (iframeError) {
      return (
        <div className='flex flex-col justify-center items-center gap-y-4 w-full h-full p-4 text-center'>
          <p className='text-sm text-gray-500'>
            This LinkedIn content cannot be displayed.
            <br />
            Please try to disable your ad blocker and try again.
          </p>
          <NavButton
            size='xl'
            weight='solid'
            color='primary'
            href={asset.permalinkUrl}
            target='_blank'
          >
            Open on LinkedIn
          </NavButton>
        </div>
      );
    }

    return (
      <iframe
        ref={iframeRef}
        title={`video-embed`}
        onLoad={() => {
          onLoad();
          checkIframeContent();
        }}
        src={embedUrl}
        allowFullScreen={true}
        height={'100%'}
        width={'100%'}
        className={'min-h-[500px]'}
      />
    );
  }

  return (
    <div className='flex flex-col justify-center items-center gap-y-4 w-full h-full p-4 text-center'>
      <iframe src={embedUrl} onLoad={onLoad} className='hidden' title={'onload-placeholder'} />
      <p className='text-sm text-gray-500'>
        We couldn't display this creative.
        <br />
        Please open it in a new tab.
      </p>
      <NavButton size='xl' weight='solid' color='primary' href={asset.permalinkUrl} target='_blank'>
        Open creative
      </NavButton>
    </div>
  );
};
