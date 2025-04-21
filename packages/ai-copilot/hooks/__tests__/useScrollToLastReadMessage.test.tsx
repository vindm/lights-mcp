import { act, cleanup, render } from '@testing-library/react';
import React, { useEffect } from 'react';
import { useScrollToLastReadMessage } from '../useScrollToLastReadMessage';

jest.useFakeTimers();
afterEach(cleanup);

// Mock scrollIntoView
const scrollIntoViewMock = jest.fn();
HTMLElement.prototype.scrollIntoView = scrollIntoViewMock;

// Mock ResizeObserver
class ResizeObserverMock {
  observe = jest.fn();
  disconnect = jest.fn();
}
(global as any).ResizeObserver = ResizeObserverMock;

const createElementWithGeometry = ({
  scrollTop = 0,
  clientHeight = 100,
  offsetTop = 0,
  elementHeight = 50
} = {}) => {
  const container = document.createElement('div');
  const element = document.createElement('div');
  container.appendChild(element);

  Object.defineProperty(container, 'scrollTop', { value: scrollTop });
  Object.defineProperty(container, 'clientHeight', { value: clientHeight });
  Object.defineProperty(element, 'offsetTop', { value: offsetTop });
  Object.defineProperty(element, 'clientHeight', { value: elementHeight });

  return { container, element };
};

const TestComponent = ({ chatId, messages, isLoadingChat }: any) => {
  const {
    listRef,
    containerRef,
    bottomRef,
    lastMessageRef,
    lastReadMessageRef,
    lastReadIndex,
    scrollToLastReadMessage
  } = useScrollToLastReadMessage({ chatId, messages, isLoadingChat });

  useEffect(() => {
    scrollToLastReadMessage();
  }, []);

  return (
    <div>
      <div ref={containerRef}>
        <div ref={listRef}>
          {messages.map((msg: any, index: number) => (
            <div
              key={msg.id}
              ref={
                index === messages.length - 1
                  ? lastMessageRef
                  : index === messages.length - 2
                    ? lastReadMessageRef
                    : undefined
              }
            >
              {msg.text}
            </div>
          ))}
          <div ref={bottomRef}>Bottom</div>
        </div>
      </div>
      <div data-testid='last-read-index'>{lastReadIndex}</div>
    </div>
  );
};

describe('useScrollToLastReadMessage', () => {
  beforeEach(() => {
    scrollIntoViewMock.mockClear();
  });

  it('scrolls to lastReadMessage if in view', () => {
    const { container, element } = createElementWithGeometry();
    const { getByTestId } = render(
      <TestComponent
        chatId='1'
        isLoadingChat={false}
        messages={[
          { id: 'm1', text: 'msg1' },
          { id: 'm2', text: 'msg2' }
        ]}
      />
    );

    act(() => {
      jest.advanceTimersByTime(250);
    });

    expect(scrollIntoViewMock).toHaveBeenCalled();
    expect(getByTestId('last-read-index').textContent).toBe('1');
  });

  it('scrolls to bottom if lastReadMessage is missing', () => {
    render(
      <TestComponent
        chatId='2'
        isLoadingChat={false}
        messages={[{ id: 'm1', text: 'only one message' }]}
      />
    );

    act(() => {
      jest.advanceTimersByTime(1);
    });

    expect(scrollIntoViewMock).toHaveBeenCalled();
  });

  it('resets lastReadIndex on chatId change or isLoadingChat change', () => {
    const { rerender, getByTestId } = render(
      <TestComponent chatId='abc' isLoadingChat={false} messages={[{ id: 'm1', text: 'msg' }]} />
    );

    rerender(
      <TestComponent chatId='xyz' isLoadingChat={false} messages={[{ id: 'm1', text: 'msg' }]} />
    );
    expect(getByTestId('last-read-index').textContent).toBe('-1');

    rerender(
      <TestComponent chatId='xyz' isLoadingChat={true} messages={[{ id: 'm1', text: 'msg' }]} />
    );
    expect(getByTestId('last-read-index').textContent).toBe('-1');
  });

  it('skips scrolling if listRef is not present', () => {
    const TestEmpty = () => {
      const { scrollToLastReadMessage } = useScrollToLastReadMessage({
        chatId: 'abc',
        messages: [],
        isLoadingChat: false
      });

      useEffect(() => {
        scrollToLastReadMessage();
      }, []);

      return null;
    };

    render(<TestEmpty />);
    expect(scrollIntoViewMock).not.toHaveBeenCalled();
  });

  it('disconnects ResizeObserver on unmount', () => {
    const disconnectMock = jest.fn();
    (global as any).ResizeObserver = class {
      observe = jest.fn();
      disconnect = disconnectMock;
    };

    const { unmount } = render(
      <TestComponent chatId='1' isLoadingChat={false} messages={[{ id: 'm1', text: 'x' }]} />
    );

    unmount();
    expect(disconnectMock).toHaveBeenCalled();
  });

  it('clears timeout on unmount', () => {
    const clearTimeoutSpy = jest.spyOn(global, 'clearTimeout');
    const { unmount } = render(
      <TestComponent chatId='1' isLoadingChat={false} messages={[{ id: 'm1', text: 'x' }]} />
    );

    unmount();
    expect(clearTimeoutSpy).toHaveBeenCalled();
  });
});
