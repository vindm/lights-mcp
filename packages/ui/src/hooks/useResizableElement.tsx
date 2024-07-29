'use client';
import cookie from 'js-cookie';
import debounce from 'lodash/debounce';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { num } from 'video.js';
import { useLocalStorage } from './useLocalStorage';

export type UseResizableElementProps = {
  minWidth?: number;
  defaultWidth?: number;
  maxWidth?: number;
  direction?: 'left' | 'right';
  storageKey?: string;
  cookieKey?: string;
  generation?: number;
};
export const useResizableElement = (props: UseResizableElementProps) => {
  const {
    minWidth = 300,
    defaultWidth = 750,
    maxWidth = 1500,
    direction = 'left',
    storageKey,
    cookieKey,
    generation
  } = props;

  const [storageWidth, setStorageWidth] = useLocalStorage(storageKey || '', null, { generation });
  const cookieWidth = cookie.get(cookieKey || '');

  const [width, setWidth] = useState<number | null>(cookieWidth || storageWidth || defaultWidth);
  const resizable = useRef(false);
  const [isResizing, setIsResizing] = useState(false);

  const handleWindowMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!resizable.current) {
        return;
      }

      setWidth((previousWidth) => {
        const newWidth = direction === 'left' ? window.innerWidth - e.clientX : e.clientX;

        const isWidthInRange = newWidth >= minWidth && newWidth <= maxWidth;

        return isWidthInRange ? newWidth : previousWidth;
      });
    },
    [direction]
  );

  const handleWindowMouseUp = useCallback(() => {
    setIsResizing(false);
    resizable.current = false;
  }, []);

  const handleHandlerMouseDown = useCallback(() => {
    setIsResizing(true);
    resizable.current = true;
  }, []);

  useEffect(() => {
    if (isResizing) {
      window.addEventListener('mousemove', handleWindowMouseMove);
      window.addEventListener('mouseup', handleWindowMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleWindowMouseMove);
      window.removeEventListener('mouseup', handleWindowMouseUp);
    };
  }, [isResizing]);

  const saveWidth = useMemo(() => debounce(setStorageWidth, 1000), []);

  useEffect(() => {
    if (storageKey) {
      saveWidth(width);
    }
    if (cookieKey) {
      cookie.set(cookieKey, width);
    }
  }, [width]);

  useEffect(() => {
    setWidth((prev) => Math.min(prev, maxWidth));
  }, [maxWidth]);

  return {
    width,
    isResizing,
    handleHandlerMouseDown
  };
};
