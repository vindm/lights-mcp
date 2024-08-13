import { renderHook } from '@testing-library/react';
import debounce from 'lodash/debounce';
import { act } from 'react';
import { useDebouncedAsync } from '../useDebouncedAsync'; // Adjust the import path as needed

jest.mock('lodash/debounce', () => {
  const originalModule = jest.requireActual('lodash/debounce');
  return jest.fn((fn: (...args: any[]) => void, delay: number) => {
    const debouncedFn = originalModule(fn, delay);
    debouncedFn.cancel = jest.fn();
    return debouncedFn;
  });
});

describe('useDebouncedAsync', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call the debounced function after the specified delay', () => {
    jest.useFakeTimers();

    const asyncFunction = jest.fn().mockResolvedValue('result');
    const { result } = renderHook(() => useDebouncedAsync(asyncFunction, 500));

    act(() => {
      result.current('arg1', 'arg2');
    });

    expect(asyncFunction).not.toHaveBeenCalled();

    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(asyncFunction).toHaveBeenCalledWith('arg1', 'arg2');

    jest.useRealTimers();
  });

  it('should handle errors from the async function', async () => {
    jest.useFakeTimers();

    console.error = jest.fn();

    const asyncFunction = jest.fn().mockRejectedValue(new Error('test error'));
    const { result } = renderHook(() => useDebouncedAsync(asyncFunction, 500));

    act(() => {
      result.current('arg1', 'arg2');
    });

    await act(async () => {
      jest.advanceTimersByTime(500);
    });

    expect(console.error).toHaveBeenCalledWith('Async function error:', expect.any(Error));
  });

  it('should cancel the debounced function on unmount', () => {
    const asyncFunction = jest.fn();
    const { result, unmount } = renderHook(() => useDebouncedAsync(asyncFunction, 500));

    act(() => {
      result.current('arg1', 'arg2');
    });

    unmount();

    // @ts-expect-error - debounced function is a mock
    const debouncedFn = debounce.mock.results[0].value;
    expect(debouncedFn.cancel).toHaveBeenCalled();
  });
});
