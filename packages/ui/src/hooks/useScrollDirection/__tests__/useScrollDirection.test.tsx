import { renderHook } from '@testing-library/react';
import { act } from 'react';
import { useScrollDirection } from '../useScrollDirection';

describe('useScrollDirection', () => {
  beforeAll(() => {
    Object.defineProperty(window, 'scrollY', {
      writable: true,
      configurable: true,
      value: 0
    });
  });

  const mockScrollEvent = (scrollY: number) => {
    Object.defineProperty(window, 'scrollY', { value: scrollY });
    window.dispatchEvent(new Event('scroll'));
  };

  afterEach(() => {
    act(() => {
      mockScrollEvent(0);
    });
  });

  it('should return null initially', () => {
    const { result } = renderHook(() => useScrollDirection());
    expect(result.current).toBeNull();
  });

  it('should return "down" when scrolling down', () => {
    const { result } = renderHook(() => useScrollDirection());

    act(() => {
      mockScrollEvent(20);
    });

    expect(result.current).toBe('down');
  });

  it('should return "up" when scrolling up', () => {
    const { result } = renderHook(() => useScrollDirection());

    act(() => {
      mockScrollEvent(20);
    });

    expect(result.current).toBe('down');

    act(() => {
      mockScrollEvent(5);
    });

    expect(result.current).toBe('up');
  });

  it('should not update direction if scroll delta is less than SCROLL_DELTA', () => {
    const { result } = renderHook(() => useScrollDirection());

    act(() => {
      mockScrollEvent(5);
    });

    expect(result.current).toBeNull();

    act(() => {
      mockScrollEvent(10);
    });

    expect(result.current).toBeNull();
  });

  it('should remove event listener on cleanup', () => {
    const addEventListenerSpy = jest.spyOn(window, 'addEventListener');
    const removeEventListenerSpy = jest.spyOn(window, 'removeEventListener');

    const { unmount } = renderHook(() => useScrollDirection());

    expect(addEventListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function));

    unmount();

    expect(removeEventListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function));
  });
});
