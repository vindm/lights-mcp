import { TimeoutId } from '@datadog/browser-core';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

export const useScrollToLastReadMessage = (props) => {
  const { chatId, messages, isLoadingChat } = props;

  const listRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastReadMessageRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const [lastReadIndex, setLastReadIndex] = useState(messages.length - 1);

  const scrollToLastReadMessage = () => {
    lastReadMessageRef.current?.scrollIntoView({ behavior: 'smooth', inline: 'start' });
  };

  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (listRef.current) {
      const observer = new ResizeObserver((entries) => {
        for (const entry of entries) {
          setDimensions({
            width: entry.contentRect.width,
            height: entry.contentRect.height
          });
        }
      });

      observer.observe(listRef.current);

      // Cleanup function
      return () => {
        observer.disconnect();
      };
    }
  }, []);

  console.log({ height: dimensions.height });

  useLayoutEffect(() => {
    let timer: TimeoutId;

    if (
      containerRef.current &&
      lastReadMessageRef.current &&
      checkInView(containerRef.current, lastReadMessageRef.current)
    ) {
      timer = setTimeout(() => {
        scrollToLastReadMessage();
        setLastReadIndex(messages.length - 1);
      }, 1);
    } else if (!lastReadMessageRef.current) {
      timer = setTimeout(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth', inline: 'start' });
      }, 1);
      setLastReadIndex(messages.length - 1);
    }

    return () => {
      timer && clearTimeout(timer);
    };
  }, [dimensions.height]);

  return {
    lastReadIndex,
    bottomRef,
    listRef,
    containerRef,
    lastReadMessageRef,
    scrollToLastReadMessage
  };
};

function checkInView(container, element, partial) {
  //Get container properties
  const cTop = container.scrollTop;
  const cBottom = cTop + container.clientHeight;

  //Get element properties
  const eTop = element.offsetTop;
  const eBottom = eTop + element.clientHeight;

  //Check if in view
  const isTotal = eTop >= cTop && eBottom <= cBottom;
  const isPartial =
    partial && ((eTop < cTop && eBottom > cTop) || (eBottom > cBottom && eTop < cBottom));

  //Return outcome
  return isTotal || isPartial;
}
