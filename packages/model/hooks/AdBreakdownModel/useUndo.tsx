import isEqual from 'lodash.isequal';
import { usePathname } from 'next/navigation';
import { Dispatch, SetStateAction, useCallback, useEffect, useState } from 'react';
import { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';

const MAX_HISTORY_LENGTH = 50;

export const useUndo = ({
  value,
  setValue
}: {
  value: AdBreakdownSpecs;
  setValue: Dispatch<SetStateAction<AdBreakdownSpecs>>;
}) => {
  const pathname = usePathname();
  const [history, setHistory] = useState<AdBreakdownSpecs[]>([]);

  const undoAvailable = history.length >= 2;

  const undo = useCallback(() => {
    if (undoAvailable) {
      const previousState = history[history.length - 2];
      const newHistory = history.slice(0, -1);
      setHistory(newHistory);
      setValue(previousState);
    }
  }, [history, setValue, undoAvailable]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        e.preventDefault();
        undo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo]);

  useEffect(() => {
    if (pathname.startsWith('/report')) {
      setHistory((prev) => {
        if (!isEqual(prev[prev.length - 1], value)) {
          const newHistory = [...prev, value].slice(-MAX_HISTORY_LENGTH);
          return newHistory;
        }
        return prev;
      });
    }
  }, [value, pathname]);

  return { undo, undoAvailable };
};
