import { useCallback, useEffect, useRef, useState } from 'react';

export const useUserClickDetect = <T,>(getCurrentState?: () => T) => {
  const [hasUserClicked, setHasUserClicked] = useState<boolean>(false);
  const baselineStateRef = useRef<T | undefined>(undefined);
  const isBaselineCaptured = useRef<boolean>(false);

  const captureBaseline = useCallback(() => {
    if (!isBaselineCaptured.current && getCurrentState) {
      baselineStateRef.current = getCurrentState();
      isBaselineCaptured.current = true;
    }
  }, [getCurrentState]);

  useEffect(() => {
    const mainElement = document.querySelector('main');
    if (!mainElement) {
      return;
    }

    const isPointInsideMain = (clientX: number, clientY: number) => {
      const rect = mainElement.getBoundingClientRect();
      return (
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom
      );
    };

    const handlePointer = (event: Event) => {
      let clientX: number | null = null;
      let clientY: number | null = null;

      if ((event as PointerEvent).clientX !== undefined) {
        clientX = (event as PointerEvent).clientX;
        clientY = (event as PointerEvent).clientY;
      } else if ((event as MouseEvent).clientX !== undefined) {
        clientX = (event as MouseEvent).clientX;
        clientY = (event as MouseEvent).clientY;
      } else if ((event as TouchEvent).touches && (event as TouchEvent).touches.length > 0) {
        const touch = (event as TouchEvent).touches[0];
        clientX = touch.clientX;
        clientY = touch.clientY;
      }

      const targetNode = event.target as Node | null;
      const insideByTarget = !!(
        targetNode &&
        (targetNode === mainElement || mainElement.contains(targetNode))
      );

      if (clientX !== null && clientY !== null) {
        const insideByCoords = isPointInsideMain(clientX, clientY);
        if (insideByCoords || insideByTarget) {
          captureBaseline();
          setHasUserClicked(true);
        }
        return;
      }

      if (insideByTarget) {
        captureBaseline();
        setHasUserClicked(true);
      }
    };

    const options: AddEventListenerOptions = { capture: true, passive: true };
    document.addEventListener('pointerdown', handlePointer, options);

    return () => {
      document.removeEventListener('pointerdown', handlePointer, options);
    };
  }, [captureBaseline]);

  return { hasUserClicked, userInteractionBaseline: baselineStateRef.current };
};
