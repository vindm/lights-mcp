'use client';
import { useEffect, useState } from 'react';

const SCROLL_DELTA = 10;

export const useScrollDirection = (props: { enabled?: true }) => {
  const { enabled = true } = props || {};
  const [scrollDirection, setScrollDirection] = useState<'down' | 'up' | null>(null);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const updateScrollDirection = () => {
      const scrollY = window.scrollY;
      const direction = scrollY > lastScrollY ? 'down' : 'up';

      if (
        direction !== scrollDirection &&
        (scrollY - lastScrollY > SCROLL_DELTA || scrollY - lastScrollY < -SCROLL_DELTA)
      ) {
        setScrollDirection(direction);
      }
      lastScrollY = scrollY > 0 ? scrollY : 0;
    };

    if (enabled) {
      window.addEventListener('scroll', updateScrollDirection);
    }

    return () => {
      window.removeEventListener('scroll', updateScrollDirection);
    };
  }, [scrollDirection, enabled]);

  return scrollDirection;
};
