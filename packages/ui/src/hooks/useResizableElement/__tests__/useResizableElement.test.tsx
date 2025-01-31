import { renderHook, waitFor } from '@testing-library/react';
// @ts-expect-error mocking js-cookie
import cookie from 'js-cookie';
import { act, useCallback } from 'react';
import { useLocalStorage } from '../../useLocalStorage';
import { useResizableElement } from '../useResizableElement';

jest.mock('js-cookie');
jest.mock('lodash/debounce', () =>
  jest.fn((fn) => {
    fn.cancel = jest.fn();
    return fn;
  })
);
jest.mock('../../useLocalStorage');
jest.mock('../../../../../analytics', () => ({
  ...jest.requireActual('../../../../../analytics'),
  useAnalytics: jest.fn()
}));

const mockEvent = {
  clientX: 100,
  clientY: 200,
  stopPropagation: jest.fn(),
  preventDefault: jest.fn(),
  currentTarget: null
} as unknown as React.PointerEvent<HTMLDivElement>;

describe('useResizableElement', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should initialize width from cookie if available', () => {
    (cookie.get as jest.Mock).mockReturnValue('800');
    (useLocalStorage as jest.Mock).mockReturnValue([null, jest.fn()]);

    const { result } = renderHook(() => useResizableElement({ cookieKey: 'testKey' }));

    expect(result.current.value).toBe(800);
  });

  it('should initialize value from local storage if available and cookie is not set', () => {
    (cookie.get as jest.Mock).mockReturnValue(null);
    (useLocalStorage as jest.Mock).mockReturnValue(['700', jest.fn()]);

    const { result } = renderHook(() => useResizableElement({ storageKey: 'testKey' }));

    expect(result.current.value).toBe(700);
  });

  it('should initialize value to default if cookie and local storage are not set', () => {
    (cookie.get as jest.Mock).mockReturnValue(null);
    (useLocalStorage as jest.Mock).mockReturnValue([null, jest.fn()]);

    const { result } = renderHook(() => useResizableElement({ defaultValue: 600 }));

    expect(result.current.value).toBe(600);
  });

  it('should return number if enabled=false', () => {
    (cookie.get as jest.Mock).mockReturnValue('800');
    (useLocalStorage as jest.Mock).mockReturnValue([null, jest.fn()]);

    const { result } = renderHook(() =>
      useResizableElement({ cookieKey: 'testKey', defaultValue: 100, enabled: false })
    );

    expect(result.current.value).toBe(100);
  });

  it('should return correct value if enabled switched to true', async () => {
    (cookie.get as jest.Mock).mockReturnValue(undefined);
    (useLocalStorage as jest.Mock).mockReturnValue([null, jest.fn()]);

    const { result } = renderHook((props) => useResizableElement(props), {
      initialProps: { cookieKey: 'testKey', defaultValue: 100, enabled: false }
    });

    expect(result.current.value).toBe(100);
  });

  it('should return correct value if enabled switched to true and defaultValue wasnt inited', async () => {
    (cookie.get as jest.Mock).mockReturnValue(undefined);
    (useLocalStorage as jest.Mock).mockReturnValue([null, jest.fn()]);

    const { result, rerender } = renderHook((props) => useResizableElement(props), {
      initialProps: { defaultValue: undefined, enabled: false }
    });

    expect(result.current.value).toBe(undefined);

    await rerender({ defaultValue: 200, enabled: true });

    expect(result.current.value).toBe(200);
  });

  it('should set isResizing to true on handleHandlerMouseDown and call onStart', async () => {
    (cookie.get as jest.Mock).mockReturnValue(undefined);
    (useLocalStorage as jest.Mock).mockReturnValue([null, jest.fn()]);

    const onStart = jest.fn();
    const { result } = renderHook(() => useResizableElement({ onStart }));

    act(() => {
      result.current.handleHandlerPointerDown(mockEvent);
    });

    expect(result.current.isResizing).toBe(true);
    expect(onStart).toHaveBeenCalled();
  });

  it('should set isResizing to false on window pointerup event and call onEnd', () => {
    (cookie.get as jest.Mock).mockReturnValue(undefined);
    (useLocalStorage as jest.Mock).mockReturnValue([null, jest.fn()]);

    const onEnd = jest.fn();
    const { result } = renderHook(() => useResizableElement({ onEnd }));

    act(() => {
      result.current.handleHandlerPointerDown(mockEvent);
    });

    act(() => {
      window.dispatchEvent(new Event('pointerup'));
    });

    expect(result.current.isResizing).toBe(false);
    expect(onEnd).toHaveBeenCalled();
  });

  it('should update width on mouse move', async () => {
    (useLocalStorage as jest.Mock).mockReturnValue([null, jest.fn()]);

    const { result } = renderHook(() =>
      useResizableElement({ minValue: 300, maxValue: 1500, direction: 'right' })
    );
    const { handleHandlerPointerDown } = result.current;

    await act(() => {
      handleHandlerPointerDown(mockEvent);
    });

    await act(() => {
      window.dispatchEvent(new MouseEvent('pointermove', { clientX: 777 }));
    });

    await act(() => {
      window.dispatchEvent(new MouseEvent('pointerup', { clientX: 777 }));
    });

    expect(result.current.value).toBe(777);
  });

  it('should update width on mouse move and static width on end', async () => {
    const onChange = jest.fn();

    (useLocalStorage as jest.Mock).mockReturnValue([null, jest.fn()]);

    const { result } = renderHook(() =>
      useResizableElement({
        minValue: 300,
        maxValue: 1500,
        defaultValue: 750,
        direction: 'right',
        onChange
      })
    );
    expect(onChange).toHaveBeenCalledWith(750);

    const { handleHandlerPointerDown } = result.current;

    await act(() => {
      handleHandlerPointerDown(mockEvent);
    });

    await act(() => {
      window.dispatchEvent(new MouseEvent('pointermove', { clientX: 777 }));
    });
    expect(result.current.value).toBe(777);
    expect(result.current.staticValue).toBe(750);
    expect(onChange).toBeCalledTimes(1);

    await act(() => {
      window.dispatchEvent(new MouseEvent('pointermove', { clientX: 444 }));
    });
    expect(result.current.value).toBe(444);
    expect(result.current.staticValue).toBe(750);
    expect(onChange).toBeCalledTimes(1);

    await act(() => {
      window.dispatchEvent(new MouseEvent('pointerup'));
    });
    expect(result.current.value).toBe(444);
    expect(result.current.staticValue).toBe(444);
    expect(onChange).toBeCalledTimes(2);
    expect(onChange).toHaveBeenCalledWith(444);
  });

  it('should call onChange when resizing ends', () => {
    (cookie.get as jest.Mock).mockReturnValue('0.5');
    (useLocalStorage as jest.Mock).mockReturnValue([null, jest.fn()]);

    const onChange = jest.fn();

    // Mock elements
    const elem = {
      getBoundingClientRect: jest.fn().mockReturnValue({ right: 600 })
    } as unknown as HTMLElement;
    const resizer = {
      getBoundingClientRect: jest.fn().mockReturnValue({ left: 500, width: 10 })
    } as unknown as HTMLDivElement;

    const elemRef = { current: null } as React.RefObject<HTMLElement>;
    const handlerRef = { current: null } as React.RefObject<HTMLDivElement>;

    const { result } = renderHook(() =>
      useResizableElement({
        direction: 'left',
        onChange,
        defaultValue: 100,
        elemRef,
        handlerRef
      })
    );

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenLastCalledWith(100);

    act(() => {
      result.current.ref(elem);
      result.current.handlerRef(resizer);
    });

    // Start resizing
    act(() => {
      result.current.handleHandlerPointerDown(new MouseEvent('pointerdown', { clientX: 505 }));
    });

    // Simulate pointermove
    act(() => {
      window.dispatchEvent(new MouseEvent('pointermove', { clientX: 400 }));
    });

    // End resizing
    act(() => {
      window.dispatchEvent(new MouseEvent('pointerup'));
    });

    expect(result.current.isResizing).toBe(false);

    expect(onChange).toHaveBeenCalledTimes(2);
    expect(onChange).toHaveBeenLastCalledWith(200);
  });

  it('should use parse and format to process storage data', async () => {
    (cookie.get as jest.Mock).mockReturnValue('0.5');
    (useLocalStorage as jest.Mock).mockReturnValue([null, jest.fn()]);

    const width = 1000;

    const { result } = renderHook(() =>
      useResizableElement({
        direction: 'right',
        cookieKey: 'testKey',
        parseStorage: useCallback((val) => (val ? width * val : val), [width]),
        formatStorage: useCallback((val) => (val ? val / width : val), [width])
      })
    );

    expect(result.current.value).toBe(500);

    await waitFor(() => {
      expect(cookie.set as jest.Mock).toHaveBeenCalledWith('testKey', 0.5);
    });

    const { handleHandlerPointerDown } = result.current;

    await act(() => {
      handleHandlerPointerDown(mockEvent);
    });
    expect(result.current.isResizing).toBe(true);

    await act(() => {
      window.dispatchEvent(new MouseEvent('pointermove', { clientX: 999 }));
    });
    await act(() => {
      window.dispatchEvent(new MouseEvent('pointerup'));
    });

    await waitFor(() => {
      expect(result.current.isResizing).toBe(false);
    });

    expect(result.current.value).toBe(999);

    await waitFor(() => {
      expect(cookie.set as jest.Mock).toHaveBeenCalledWith('testKey', 0.999);
    });
  });

  it('should not update width on mouse move outside bounds', async () => {
    (useLocalStorage as jest.Mock).mockReturnValue([null, jest.fn()]);

    const { result } = renderHook(() =>
      useResizableElement({ minValue: 300, maxValue: 1500, defaultValue: 750, direction: 'right' })
    );
    const { handleHandlerPointerDown } = result.current;

    await act(() => {
      handleHandlerPointerDown(mockEvent);
    });
    await act(() => {
      window.dispatchEvent(new MouseEvent('pointermove', { clientX: 2000 }));
    });
    expect(result.current.value).toBe(750); // Default width

    await act(() => {
      window.dispatchEvent(new MouseEvent('pointerup'));
    });
  });

  it('should clean up event listeners on unmount', () => {
    (useLocalStorage as jest.Mock).mockReturnValue([null, jest.fn()]);
    const { unmount } = renderHook(() => useResizableElement({}));

    const removeEventListenerSpy = jest.spyOn(window, 'removeEventListener');

    unmount();

    expect(removeEventListenerSpy).toHaveBeenCalledWith('pointermove', expect.any(Function));
    expect(removeEventListenerSpy).toHaveBeenCalledWith('pointerup', expect.any(Function));
  });
});
