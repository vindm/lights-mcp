import { renderHook } from '@testing-library/react';
import { act } from 'react';
import { useCopyToClipboard, useCopyToClipboardProps } from '../useCopyToClipboard';

describe('useCopyToClipboard', () => {
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  const mock = jest.fn(() => {});

  beforeAll(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: mock
      }
    });
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  const props: useCopyToClipboardProps = {
    text: 'test text',
    hoverTooltipText: 'Copy',
    copiedTooltipText: 'Copied!',
    hovered: false,
    success: false
  };

  it('calls copyToClipboard with text provided on creation when copy is called without a parameter', async () => {
    const { result } = renderHook(() => useCopyToClipboard(props));

    await act(async () => {
      await result.current.copy();
    });
    expect(mock).toHaveBeenCalledWith(props.text);
  });

  it('calls copyToClipboard with a text provided as a copy parameter', async () => {
    const { result } = renderHook(() => useCopyToClipboard(props));

    const textToBeCopied = 'new one!';

    await act(async () => {
      await result.current.copy(textToBeCopied);
    });
    expect(mock).toHaveBeenCalledWith(textToBeCopied);
  });

  it('sets isCopied to true when copy is called', async () => {
    const { result } = renderHook(() => useCopyToClipboard(props));

    await act(async () => await result.current.copy());
    expect(result.current.isCopied).toBe(true);
  });

  it('sets isCopied to false after timeout', async () => {
    jest.useFakeTimers();
    const { result } = renderHook(() => useCopyToClipboard(props));

    await act(async () => {
      await result.current.copy();
    });

    expect(result.current.isCopied).toBe(true);

    act(() => {
      jest.advanceTimersByTime(2000);
    });

    expect(result.current.isCopied).toBe(false);
  });

  it('should not set isCopied to false if timeout is cleared', async () => {
    jest.useFakeTimers();
    const { result, unmount } = renderHook(() => useCopyToClipboard(props));

    await act(async () => await result.current.copy());
    expect(result.current.isCopied).toBe(true);
    unmount();
    jest.advanceTimersByTime(2000);
    expect(result.current.isCopied).toBe(true);
  });

  it('returns the correct tooltip when isCopied is false', () => {
    const { result } = renderHook(() => useCopyToClipboard(props));

    expect(result.current.tip).toEqual({ title: 'Copy', open: false });
  });

  it('returns the correct tooltip when isCopied is true', () => {
    const { result } = renderHook(() => useCopyToClipboard({ ...props, success: true }));

    expect(result.current.tip).toEqual({ title: 'Copied!', forceOpen: true, open: true });
  });
});
