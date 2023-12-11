import { useEffect, useRef, useState } from 'react';

export type UseResizableElementProps = {
  minWidth?: number;
  defaultWidth?: number;
  maxWidth?: number;
  direction?: 'left' | 'right';
};
export const useResizableElement = (props: UseResizableElementProps) => {
  const { minWidth = 300, defaultWidth = 750, maxWidth = 1500, direction = 'left' } = props;
  const [width, setWidth] = useState(defaultWidth);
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

  const handleHandlerMouseDown = () => {
    setIsResizing(true);
    resizable.current = true;
  };

  return {
    width,
    isResizing,
    handleHandlerMouseDown
  };
};
