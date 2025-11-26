import { useEffect, useRef, useState } from 'react';
import { IChatMessage } from '#/packages/ai-copilot/types';

export const useScrollOnResponseUpdate = (props: { message?: IChatMessage; shared?: boolean }) => {
  const { message, shared } = props;

  const containerRef = useRef<HTMLDivElement>(null);

  const [isAtBottom, setIsAtBottom] = useState(!shared && message);

  const scrollToEnd = () => {
    containerRef.current?.scrollTo({
      top: containerRef.current.scrollHeight,
      behavior: 'smooth'
    });
  };

  const isScrolling = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    let timeout;

    const handleScroll = () => {
      if (!el) return;

      clearTimeout(timeout);
      isScrolling.current = true;

      setTimeout(() => {
        isScrolling.current = false;
      }, 1000);

      const threshold = 10;
      const isAtBottom = 0 - el.scrollTop < threshold;

      setIsAtBottom(isAtBottom);
    };

    handleScroll();

    el?.addEventListener('scroll', handleScroll);

    return () => {
      el?.removeEventListener('scroll', handleScroll);
      clearTimeout(timeout);
    };
  }, [message]);

  useEffect(() => {
    if (isAtBottom && !isScrolling) {
      scrollToEnd();
    }
  }, [message?.content, message?.hints, message?.relatedTopics, message?.status]);

  return {
    containerRef,
    isAtBottom,
    scrollToEnd
  };
};
