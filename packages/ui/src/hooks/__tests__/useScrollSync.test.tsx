import { renderHook } from '@testing-library/react';
import { RefObject, useRef } from 'react';
import { useScrollSync } from '../useScrollSync';

describe('useScrollSync', () => {
  it('should synchronize scroll position between elements', () => {
    const ref1 = { current: document.createElement('div') } as RefObject<HTMLDivElement>;
    const ref2 = { current: document.createElement('div') } as RefObject<HTMLDivElement>;

    const { result } = renderHook(() => useScrollSync([ref1, ref2]));

    ref1.current.scrollLeft = 100;
    const event = new Event('scroll');
    Object.defineProperty(event, 'currentTarget', { value: ref1.current });

    result.current(event as React.UIEvent<HTMLElement>);

    expect(ref2.current.scrollLeft).toBe(100);
  });

  it('should not synchronize scroll position to the same element', () => {
    const ref1 = { current: document.createElement('div') } as RefObject<HTMLDivElement>;
    const ref2 = { current: document.createElement('div') } as RefObject<HTMLDivElement>;

    const { result } = renderHook(() => useScrollSync([ref1, ref2]));

    ref1.current.scrollLeft = 100;
    const event = new Event('scroll');
    Object.defineProperty(event, 'currentTarget', { value: ref1.current });

    result.current(event as React.UIEvent<HTMLElement>);

    expect(ref1.current.scrollLeft).toBe(100);
    expect(ref2.current.scrollLeft).toBe(100);
  });

  it('should not throw if ref is null', () => {
    const ref1 = { current: document.createElement('div') } as RefObject<HTMLDivElement>;
    const ref2 = { current: null } as RefObject<HTMLDivElement>;

    const { result } = renderHook(() => useScrollSync([ref1, ref2]));

    ref1.current.scrollLeft = 100;
    const event = new Event('scroll');
    Object.defineProperty(event, 'currentTarget', { value: ref1.current });

    expect(() => {
      result.current(event as React.UIEvent<HTMLElement>);
    }).not.toThrow();
  });
});
