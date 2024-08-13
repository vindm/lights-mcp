import { act, renderHook } from '@testing-library/react';
import { useMobileDetect } from '../useMobileDetect';

describe('useMobileDetect', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return initial match state correctly', () => {
    window.matchMedia = jest.fn().mockImplementation((query) => ({
      matches: query === '(max-width: 600px)',
      media: query,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn()
    }));

    const { result } = renderHook(() => useMobileDetect('(max-width: 600px)'));

    expect(result.current).toBe(true);
  });

  it('should update match state on media query change', () => {
    let listeners: any[] = [];
    window.matchMedia = jest.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      addEventListener: jest.fn((event, callback) => {
        listeners.push(callback);
      }),
      removeEventListener: jest.fn((event, callback) => {
        listeners = listeners.filter((listener) => listener !== callback);
      })
    }));

    const { result } = renderHook(() => useMobileDetect('(max-width: 600px)'));

    expect(result.current).toBe(false);

    act(() => {
      listeners.forEach((listener) => listener({ matches: true }));
    });

    expect(result.current).toBe(true);
  });

  it('should remove event listener on cleanup', () => {
    const removeEventListener = jest.fn();
    window.matchMedia = jest.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      addEventListener: jest.fn(),
      removeEventListener
    }));

    const { unmount } = renderHook(() => useMobileDetect('(max-width: 600px)'));

    unmount();

    expect(removeEventListener).toHaveBeenCalledTimes(1);
  });
});
