import { TimeoutId } from '@datadog/browser-core';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

export const useScrollToLastReadMessage = (props) => {
  const { chatId, messages, isLoadingChat, enabled = true } = props;

  const listRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastMessageRef = useRef<HTMLDivElement>(null);
  const lastReadMessageRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const [lastReadIndex, setLastReadIndex] = useState(-1);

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

      return () => {
        observer.disconnect();
      };
    }
  }, []);

  const prevChatId = useRef(chatId);
  useLayoutEffect(() => {
    if (!enabled) {
      return;
    }

    let timer: TimeoutId;
    const inView =
      containerRef.current &&
      lastReadMessageRef.current &&
      checkInView(containerRef.current, lastReadMessageRef.current);

    if (inView) {
      timer = setTimeout(() => {
        scrollToLastReadMessage();
        setLastReadIndex(messages.length - 1);
      }, 250);
    } else if (!lastReadMessageRef.current) {
      timer = setTimeout(() => {
        (lastMessageRef?.current || bottomRef.current)?.scrollIntoView({
          behavior: 'smooth',
          inline: 'start'
        });
      }, 1);
      setLastReadIndex(messages.length - 1);
    }

    return () => timer && clearTimeout(timer);
  }, [dimensions.height, enabled]);

  useEffect(() => {
    setLastReadIndex(-1);
  }, [isLoadingChat, chatId]);

  useEffect(() => {
    if (chatId !== prevChatId.current) {
      lastMessageRef.current = null;
      lastReadMessageRef.current = null;
      prevChatId.current = chatId;
    }
  }, [chatId]);

  return {
    lastReadIndex,
    bottomRef,
    listRef,
    containerRef,
    lastMessageRef,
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
