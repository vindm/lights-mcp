import { renderHook } from '@testing-library/react';
// @ts-expect-error mocking js-cookie
import cookie from 'js-cookie';
import { act } from 'react';
import { useLocalStorage } from '../useLocalStorage';
import { useResizableElement } from '../useResizableElement';

jest.mock('js-cookie');
jest.mock('lodash/debounce', () =>
  jest.fn((fn) => {
    fn.cancel = jest.fn();
    return fn;
  })
);
jest.mock('../useLocalStorage');

describe('useResizableElement', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should initialize width from cookie if available', () => {
    (cookie.get as jest.Mock).mockReturnValue('800');
    (useLocalStorage as jest.Mock).mockReturnValue([null, jest.fn()]);

    const { result } = renderHook(() => useResizableElement({ cookieKey: 'testKey' }));

    expect(result.current.width).toBe(800);
  });

  it('should initialize width from local storage if available and cookie is not set', () => {
    (cookie.get as jest.Mock).mockReturnValue(null);
    (useLocalStorage as jest.Mock).mockReturnValue(['700', jest.fn()]);

    const { result } = renderHook(() => useResizableElement({ storageKey: 'testKey' }));

    expect(result.current.width).toBe(700);
  });

  it('should initialize width to default if cookie and local storage are not set', () => {
    (cookie.get as jest.Mock).mockReturnValue(null);
    (useLocalStorage as jest.Mock).mockReturnValue([null, jest.fn()]);

    const { result } = renderHook(() => useResizableElement({ defaultWidth: 600 }));

    expect(result.current.width).toBe(600);
  });

  it('should not update width on mouse move outside bounds', () => {
    (useLocalStorage as jest.Mock).mockReturnValue([null, jest.fn()]);

    const { result } = renderHook(() => useResizableElement({ minWidth: 300, maxWidth: 1500 }));
    const { handleHandlerMouseDown } = result.current;

    act(() => {
      handleHandlerMouseDown();
      window.dispatchEvent(new MouseEvent('mousemove', { clientX: 2000 }));
    });

    expect(result.current.width).toBe(750); // Default width
  });

  it('should clean up event listeners on unmount', () => {
    (useLocalStorage as jest.Mock).mockReturnValue([null, jest.fn()]);
    const { unmount } = renderHook(() => useResizableElement({}));

    const removeEventListenerSpy = jest.spyOn(window, 'removeEventListener');

    unmount();

    expect(removeEventListenerSpy).toHaveBeenCalledWith('mousemove', expect.any(Function));
    expect(removeEventListenerSpy).toHaveBeenCalledWith('mouseup', expect.any(Function));
  });
});
