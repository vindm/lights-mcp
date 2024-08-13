import { act, renderHook } from '@testing-library/react';
import { useCurrentTime } from '../useCurrentTime';

describe('useCurrentTime', () => {
  jest.useFakeTimers();

  it('returns the correct initial time', () => {
    const { result } = renderHook(() => useCurrentTime({ time: '2023-01-01T00:00:00Z' }));
    expect(result.current).toBe(new Date('2023-01-01T00:00:00Z').getTime());
  });

  it('updates the time every second when live is true', () => {
    const { result } = renderHook(() => useCurrentTime({ live: true }));

    const initialTime = result.current;
    act(() => {
      jest.advanceTimersByTime(1000);
    });

    expect(result.current).toBeGreaterThan(initialTime as number);
  });

  it('does not update the time when live is false', () => {
    const { result } = renderHook(() => useCurrentTime({ live: false }));

    const initialTime = result.current;
    act(() => {
      jest.advanceTimersByTime(1000);
    });

    expect(result.current).toBe(initialTime);
  });
});
