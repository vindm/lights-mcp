import { act, renderHook } from '@testing-library/react';
import { useUserClickDetect } from '../useUserClickDetect';

const createMain = () => {
  const main = document.createElement('main');
  document.body.appendChild(main);

  main.getBoundingClientRect = () => ({
    left: 0,
    top: 0,
    right: 100,
    bottom: 100,
    width: 100,
    height: 100,
    x: 0,
    y: 0,
    toJSON: () => ''
  });
  return main as HTMLElement;
};

describe('useUserClickDetect', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('is false initially', () => {
    const main = createMain();
    const { result, unmount } = renderHook(() => useUserClickDetect());
    expect(result.current.hasUserClicked).toBe(false);
    unmount();
    main.remove();
  });

  it('becomes true on pointer inside main by coordinates', () => {
    const main = createMain();
    const { result } = renderHook(() => useUserClickDetect());

    const evt = new MouseEvent('pointerdown', { clientX: 50, clientY: 50, bubbles: true });
    act(() => {
      main.dispatchEvent(evt);
    });

    expect(result.current.hasUserClicked).toBe(true);
    main.remove();
  });

  it('stays false on pointer outside main', () => {
    createMain();
    const outside = document.createElement('div');
    document.body.appendChild(outside);
    const { result } = renderHook(() => useUserClickDetect());

    const evt = new MouseEvent('pointerdown', { clientX: 200, clientY: 200, bubbles: true });
    act(() => {
      outside.dispatchEvent(evt);
    });

    expect(result.current.hasUserClicked).toBe(false);
  });

  it('becomes true when target is inside main even without coordinates', () => {
    const main = createMain();
    const child = document.createElement('button');
    main.appendChild(child);
    const { result } = renderHook(() => useUserClickDetect());

    const evt = new Event('pointerdown', { bubbles: true });
    act(() => {
      child.dispatchEvent(evt);
    });

    expect(result.current.hasUserClicked).toBe(true);
  });
});
