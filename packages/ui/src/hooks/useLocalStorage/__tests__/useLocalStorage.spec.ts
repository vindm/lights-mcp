import { act, renderHook } from '@testing-library/react';
import { useLocalStorage } from '../useLocalStorage';

const key = 'testKey';
const initialValue = 'testValue';
const newValue = 'newValue';
const generation = 1;

beforeEach(() => {
  localStorage.clear?.();
});

describe('useLocalStorage hook', () => {
  const consoleErrorMock = jest.spyOn(console, 'error').mockImplementation();

  afterAll(() => {
    consoleErrorMock.mockRestore();
  });

  it('returns initial value when there is no stored value', () => {
    const { result } = renderHook(() => useLocalStorage(key, initialValue));

    expect(result.current[0]).toBe(initialValue);
    expect(localStorage.getItem(key)).toBeNull();
  });

  it('returns stored value when there is a stored value', () => {
    localStorage.setItem(key, JSON.stringify({ value: newValue, generation }));
    const { result } = renderHook(() => useLocalStorage(key, initialValue, { generation }));

    expect(result.current[0]).toBe(newValue);
    expect(localStorage.getItem(key)).toBe(JSON.stringify({ value: newValue, generation }));
  });

  it('returns initial value when there is a stored value with a different generation', () => {
    localStorage.setItem(key, JSON.stringify({ value: newValue, generation: generation + 1 }));
    const { result } = renderHook(() => useLocalStorage(key, initialValue, { generation }));

    expect(result.current[0]).toBe(initialValue);
    expect(localStorage.getItem(key)).toBe(
      JSON.stringify({ value: newValue, generation: generation + 1 })
    );
  });

  it('sets the value in the localStorage when the setValue function is called', () => {
    const { result } = renderHook(() => useLocalStorage(key, initialValue, { generation }));
    const [, setValue] = result.current;

    act(() => {
      setValue(newValue);
    });
    expect(result.current[0]).toBe(newValue);
    expect(localStorage.getItem(key)).toBe(JSON.stringify({ generation, value: newValue }));
  });

  it('updates the value in the localStorage when the setValue function is called with a function', () => {
    const { result } = renderHook(() => useLocalStorage(key, initialValue, { generation }));
    const [, setValue] = result.current;

    act(() => {
      setValue((value) => value + 'Updated');
    });
    expect(result.current[0]).toBe(initialValue + 'Updated');
    expect(localStorage.getItem(key)).toBe(
      JSON.stringify({ generation, value: initialValue + 'Updated' })
    );
  });

  it('handles errors gracefully when the localStorage is not available', () => {
    const originalWindow = window;

    // @ts-expect-error - window is read-only
    // eslint-disable-next-line no-global-assign
    window = undefined;
    const { result } = renderHook(() => useLocalStorage(key, initialValue));

    expect(result.current[0]).toBe(initialValue);
    // eslint-disable-next-line no-global-assign
    window = originalWindow;
  });

  it('handles errors gracefully when the localStorage throws an error', async () => {
    const mockLocalStorage = {
      getItem: jest.fn(() => {
        throw new Error('localStorage error');
      }),
      setItem: jest.fn(() => {
        throw new Error('localStorage error');
      }),
      removeItem: jest.fn()
    };

    const originalLocalStorage = window.localStorage;
    Object.defineProperty(window, 'localStorage', { value: mockLocalStorage, writable: true });

    const { result } = renderHook(() => useLocalStorage(key, initialValue));

    expect(result.current[0]).toBe(initialValue);
    expect(consoleErrorMock).toHaveBeenCalledWith(new Error('localStorage error'));
    const [, setValue] = result.current;

    try {
      act(() => {
        setValue(newValue);
      });
    } catch (error) {
      // eslint-disable-next-line no-console
    }

    expect(result.current[0]).toBe(initialValue);
    Object.defineProperty(window, 'localStorage', { value: originalLocalStorage, writable: true });
  });

  it('returns the current localStorage state when calling resync (to sync with changes done outside of that hook)', async () => {
    const { result } = renderHook(() => useLocalStorage(key, initialValue, { generation }));
    const [, setValue, sync] = result.current;

    act(() => {
      setValue((value) => value + 'Updated');
    });
    expect(result.current[0]).toBe(initialValue + 'Updated');
    expect(localStorage.getItem(key)).toBe(
      JSON.stringify({ generation, value: initialValue + 'Updated' })
    );

    // external change to the cache
    localStorage.setItem(key, JSON.stringify({ generation: generation, value: 'Updated outside' }));

    act(() => {
      sync();
    });

    expect(localStorage.getItem(key)).toBe(
      JSON.stringify({ generation, value: 'Updated outside' })
    );
    expect(result.current[0]).toBe('Updated outside');
  });
});
