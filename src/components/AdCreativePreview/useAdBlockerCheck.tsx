import { useEffect, useRef, useState } from 'react';

export const useAdBlockerCheck = () => {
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

  return { iframeError, iframeRef, checkIframeContent };
};
