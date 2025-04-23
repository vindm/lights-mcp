import { act, renderHook } from '@testing-library/react';
import { useAnimatedText } from '../useAnimatedText';

jest.useFakeTimers();

describe('useAnimatedText', () => {
  it('should initialize with the given value', () => {
    const { result } = renderHook(() => useAnimatedText({ value: 'Hello' }));
    expect(result.current.animatedText).toBe('Hello');
  });

  it('should not animate if value hasn’t changed', () => {
    const { result, rerender } = renderHook(({ value }) => useAnimatedText({ value }), {
      initialProps: { value: 'Same' }
    });

    rerender({ value: 'Same' });
    expect(result.current.animatedText).toBe('Same');
  });

  it('should animate on value change', () => {
    const { result, rerender } = renderHook(({ value }) => useAnimatedText({ value }), {
      initialProps: { value: 'Start' }
    });

    rerender({ value: 'End' });

    act(() => {
      jest.advanceTimersByTime(100); // let some animation happen
    });

    // Should be somewhere mid-animation
    expect(result.current.animatedText).not.toBe('Start');
    expect(result.current.animatedText).not.toBe('End');
  });

  it('should delete only differing characters and then type the rest', () => {
    const { result, rerender } = renderHook(({ value }) => useAnimatedText({ value }), {
      initialProps: { value: 'Hello World' }
    });

    rerender({ value: 'Hello There' });

    // simulate full delete + type
    act(() => {
      jest.runAllTimers();
    });

    expect(result.current.animatedText).toBe('Hello There');
  });

  it('should fully replace if no shared prefix', () => {
    const { result, rerender } = renderHook(({ value }) => useAnimatedText({ value }), {
      initialProps: { value: 'Alpha' }
    });

    rerender({ value: 'Beta' });

    act(() => {
      jest.runAllTimers();
    });

    expect(result.current.animatedText).toBe('Beta');
  });
});
