import { renderHook } from '@testing-library/react';
import { useObserver, useObserverProps } from '../useObserver';

describe('useObserver', () => {
  let mockObserve: jest.Mock;
  let mockUnobserve: jest.Mock;

  beforeEach(() => {
    mockObserve = jest.fn();
    mockUnobserve = jest.fn();

    // @ts-expect-error - mock
    global.IntersectionObserver = jest.fn(() => ({
      observe: mockObserve,
      unobserve: mockUnobserve
    }));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should initialize correctly', () => {
    const ref = { current: document.createElement('div') };
    const props: useObserverProps = { ref, enabled: false };

    renderHook(() => useObserver(props));

    expect(mockObserve).not.toHaveBeenCalled();
  });

  it('should create observer and observe element when enabled', () => {
    const ref = { current: document.createElement('div') };
    const props: useObserverProps = { ref, enabled: true };

    renderHook(() => useObserver(props));

    expect(mockObserve).toHaveBeenCalledWith(ref.current);
  });

  it('should not create observer when disabled', () => {
    const ref = { current: document.createElement('div') };
    const props: useObserverProps = { ref, enabled: false };

    renderHook(() => useObserver(props));

    expect(mockObserve).not.toHaveBeenCalled();
  });

  it('should call onIntersect when element intersects', () => {
    const ref = { current: document.createElement('div') };
    const onIntersect = jest.fn();
    const props: useObserverProps = { ref, enabled: true, onIntersect };

    renderHook(() => useObserver(props));

    const observerCallback = (global.IntersectionObserver as jest.Mock).mock.calls[0][0];
    observerCallback([{ isIntersecting: true }]);

    expect(onIntersect).toHaveBeenCalled();
  });

  it('should unobserve element on cleanup', () => {
    const ref = { current: document.createElement('div') };
    const props: useObserverProps = { ref, enabled: true };

    const { unmount } = renderHook(() => useObserver(props));
    unmount();

    expect(mockUnobserve).toHaveBeenCalledWith(ref.current);
  });
});
