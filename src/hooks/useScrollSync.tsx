import React, { useRef } from 'react';

export function useScrollSync<T1 extends HTMLElement, T2 extends HTMLElement>() {
  const firstRef = useRef<T1>(null);
  const secondRef = useRef<T2>(null);

  const handleScrollFirst = (e: React.UIEvent<T1>) => {
    if (secondRef.current) {
      secondRef.current.scrollLeft = (e.target as T1).scrollLeft;
    }
  };

  const handleScrollSecond = (e: React.UIEvent<T2>) => {
    if (firstRef.current) {
      firstRef.current.scrollLeft = (e.target as T2).scrollLeft;
    }
  };

  return {
    firstRef,
    secondRef,
    handleScrollFirst,
    handleScrollSecond
  };
}
