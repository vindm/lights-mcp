import { useEffect, useRef, useState } from 'react';
import { IChatMessage } from '#/packages/ai-copilot/types';

export const useScrollOnResponseUpdate = (props: { message?: IChatMessage; shared?: boolean }) => {
  const { message, shared } = props;

  const containerRef = useRef<HTMLDivElement>(null);

  const [isAtBottom, setIsAtBottom] = useState(!shared);

  const scrollToEnd = () => {
    containerRef.current?.scrollTo({
      top: containerRef.current.scrollHeight,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    const el = containerRef.current;

    const handleScroll = () => {
      if (!el) return;

      const threshold = 100;
      const isAtBottom = 0 - el.scrollTop < threshold;

      setIsAtBottom(isAtBottom);
    };

    el?.addEventListener('scroll', handleScroll);

    return () => {
      el?.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (isAtBottom) {
      scrollToEnd();
    }
  }, [message?.content, message?.hints, message?.relatedTopics, message?.status]);

  return {
    containerRef,
    isAtBottom,
    scrollToEnd
  };
};
