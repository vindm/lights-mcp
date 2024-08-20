import { TimeoutId } from '@datadog/browser-core';
import { useLayoutEffect, useRef, useState } from 'react';

export const useScrollToLastReadMessage = (props) => {
  const { messages } = props;

  const containerRef = useRef<HTMLDivElement>(null);
  const lastReadMessageRef = useRef<HTMLDivElement>(null);
  const [lastReadIndex, setLastReadIndex] = useState(messages.length - 1);

  const scrollToLastReadMessage = () => {
    lastReadMessageRef.current?.scrollIntoView({ behavior: 'smooth', inline: 'start' });
  };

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
      }, 500);
    } else {
      setLastReadIndex(messages.length - 1);
    }

    return () => {
      timer && clearTimeout(timer);
    };
  }, [messages]);

  return {
    lastReadIndex,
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
