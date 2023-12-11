import { renderHook, act } from '@testing-library/react';
import useSessionStorage from '../useSessionStorage';

const key = 'testKey';
const initialValue = 'testValue';
const newValue = 'newValue';
const generation = 1;

beforeEach(() => {
  sessionStorage.clear();
});

describe('useSessionStorage hook', () => {
  it('returns initial value when there is no window object', () => {
    const originalWindow = window;

    // eslint-disable-next-line no-global-assign
    window = undefined;
    const { result } = renderHook(() => useSessionStorage(key, initialValue));

    expect(result.current[0]).toBe(initialValue);
    // eslint-disable-next-line no-global-assign
    window = originalWindow;
  });

  it('returns initial value when there is no stored value', () => {
    const { result } = renderHook(() => useSessionStorage(key, initialValue));

    expect(result.current[0]).toBe(initialValue);
    expect(sessionStorage.getItem(key)).toBeNull();
  });

  it('returns stored value when there is a stored value', () => {
    sessionStorage.setItem(key, JSON.stringify({ value: newValue, generation }));
    const { result } = renderHook(() => useSessionStorage(key, initialValue, { generation }));

    expect(result.current[0]).toBe(newValue);
    expect(sessionStorage.getItem(key)).toBe(JSON.stringify({ value: newValue, generation }));
  });

  it('returns initial value when there is a stored value with a different generation', () => {
    sessionStorage.setItem(key, JSON.stringify({ value: newValue, generation: generation + 1 }));
    const { result } = renderHook(() => useSessionStorage(key, initialValue, { generation }));

    expect(result.current[0]).toBe(initialValue);
    expect(sessionStorage.getItem(key)).toBe(
      JSON.stringify({ value: newValue, generation: generation + 1 })
    );
  });

  it('sets the value in the sessionStorage when the setValue function is called', () => {
    const { result } = renderHook(() => useSessionStorage(key, initialValue, { generation }));
    const [, setValue] = result.current;

    act(() => {
      setValue(newValue);
    });
    expect(result.current[0]).toBe(newValue);
    expect(sessionStorage.getItem(key)).toBe(JSON.stringify({ generation, value: newValue }));
  });

  it('handles errors gracefully when the sessionStorage is not available', () => {
    const originalWindow = window;

    // eslint-disable-next-line no-global-assign
    window = undefined;
    const { result } = renderHook(() => useSessionStorage(key, initialValue));

    expect(result.current[0]).toBe(initialValue);
    // eslint-disable-next-line no-global-assign
    window = originalWindow;
  });

  it('handles errors gracefully when the sessionStorage throws an error', () => {
    const mockLocalStorage = {
      getItem: jest.fn(() => {
        throw new Error('sessionStorage error');
      }),
      setItem: jest.fn(() => {
        throw new Error('sessionStorage error');
      }),
      removeItem: jest.fn()
    };

    const originalLocalStorage = window.sessionStorage;

    Object.defineProperty(window, 'sessionStorage', { value: mockLocalStorage, writable: true });

    const { result } = renderHook(() => useSessionStorage(key, initialValue));

    expect(result.current[0]).toBe(initialValue);
    const [, setValue] = result.current;

    try {
      act(() => {
        setValue(newValue);
      });
    } catch (e) {}
    expect(result.current[0]).toBe(newValue);

    Object.defineProperty(window, 'sessionStorage', {
      value: originalLocalStorage,
      writable: true
    });
  });
});
