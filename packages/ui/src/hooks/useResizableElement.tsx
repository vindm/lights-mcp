import { useEffect, useMemo, useRef, useState } from 'react';
import debounce from 'lodash/debounce';
import { useLocalStorage } from '#/packages/ui/src/hooks/useLocalStorage';

export type UseResizableElementProps = {
  minWidth?: number;
  defaultWidth?: number;
  maxWidth?: number;
  direction?: 'left' | 'right';
  storageKey?: string;
};
export const useResizableElement = (props: UseResizableElementProps) => {
  const {
    minWidth = 300,
    defaultWidth = 750,
    maxWidth = 1500,
    direction = 'left',
    storageKey
  } = props;

  const [savedWidth, setSavedWidth] = useLocalStorage(storageKey || '', defaultWidth);

  const [width, setWidth] = useState(savedWidth);
  const resizable = useRef(false);
  const [isResizing, setIsResizing] = useState(false);

  const handleWindowMouseMove = (e: MouseEvent) => {
    if (!resizable.current) {
      return;
    }

    setWidth((previousWidth) => {
      const newWidth = direction === 'left' ? window.innerWidth - e.clientX : e.clientX;

      const isWidthInRange = newWidth >= minWidth && newWidth <= maxWidth;

      return isWidthInRange ? newWidth : previousWidth;
    });
  };

  const handleWindowMouseUp = () => {
    setIsResizing(false);
    resizable.current = false;
  };

  const handleHandlerMouseDown = () => {
    setIsResizing(true);
    resizable.current = true;
  };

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

  const saveWidth = useMemo(() => debounce(setSavedWidth, 1000), []);

  useEffect(() => {
    if (storageKey) {
      saveWidth(width);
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
