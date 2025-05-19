'use client';
import debounce from 'lodash/debounce';
import isEqual from 'lodash.isequal';
import { useCallback, useEffect, useRef, useState, useTransition } from 'react';

interface DebouncedFunc<T extends (...args: any[]) => any> {
  /**
   * Call the original function, but applying the debounce rules.
   *
   * If the debounced function can be run immediately, this calls it and returns its return
   * value.
   *
   * Otherwise, it returns the return value of the last invocation, or undefined if the debounced
   * function was not invoked yet.
   */
  (...args: Parameters<T>): ReturnType<T> | undefined;

  /**
   * Throw away any pending invocation of the debounced function.
   */
  cancel(): void;

  /**
   * If there is a pending invocation of the debounced function, invoke it immediately and return
   * its return value.
   *
   * Otherwise, return the value from the last invocation, or undefined if the debounced function
   * was never invoked.
   */
  flush(): ReturnType<T> | undefined;
}

export const useImmediateItemState = <T extends any | undefined>(
  initialState: T | undefined,
  onChange: (state: T) => void,
  timeout = 500
): [T | undefined, (state: T) => void] => {
  const [_, startTransition] = useTransition();

  const debouncedRef = useRef<DebouncedFunc<(state: T) => void>>(null);

  useEffect(() => {
    if (onChange) {
      debouncedRef.current = debounce(onChange, timeout);
    }

    return () => {
      debouncedRef.current?.cancel?.(); // cancel previous debounce on cleanup
    };
  }, [onChange, timeout]);

  const [state, setState] = useState<T | undefined>(initialState);

  const handleChange = useCallback((state: T) => {
    setState(state);
    debouncedRef.current && startTransition(() => debouncedRef.current?.(state));
  }, []);

  useEffect(() => {
    if (!isEqual(initialState, state)) {
      setState(initialState);
    }
  }, [initialState]);

  return [state, handleChange];
};
