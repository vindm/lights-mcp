import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { toast } from 'react-toastify';
import { ChatWithDataProvider } from '../../components/ChatWithDataContext';
import { useSendMessage } from '../useSendMessage';

jest.useFakeTimers();
jest.mock('react-toastify', () => ({ toast: { error: jest.fn() } }));
jest.mock('../useCopilotTypeContext', () => ({
  useCopilotType: () => ({ copilotApiSlug: 'copilot-test' })
}));
jest.mock('../../../subscription/hooks/useSubscription', () => ({
  useSubscription: () => ({ subscription: { level: 'pro' } })
}));
jest.mock('../../../../src/libs/api/backendHttpClient', () => ({
  default: { post: jest.fn(() => Promise.resolve()) }
}));

const queryClient = new QueryClient();
const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={queryClient}>
    <ChatWithDataProvider>{children}</ChatWithDataProvider>
  </QueryClientProvider>
);

describe('useSendMessage', () => {
  const baseProps = {
    chatId: 'chat1',
    isNewChat: true,
    messages: [{ id: '1', role: 'user', content: 'Hello' }],
    isDataLoading: false,
    setIsMessageComplete: jest.fn(),
    setChatState: jest.fn(),
    buildMessagePayload: jest.fn(({ messages }) => ({ payload: messages })),
    addChatOptimistically: jest.fn(),
    isChatInList: jest.fn(() => false)
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('sends a message immediately if not loading', async () => {
    const { result } = renderHook(() => useSendMessage(baseProps), { wrapper });

    await act(() => {
      result.current.sendMessage(baseProps.messages);
    });

    expect(baseProps.setChatState).toHaveBeenCalledWith(expect.any(Function));
    expect(baseProps.setIsMessageComplete).toHaveBeenCalledWith(false);
    expect(baseProps.buildMessagePayload).toHaveBeenCalled();
  });

  it('defers message if data is loading', async () => {
    const props = { ...baseProps, isDataLoading: true };
    const { result } = renderHook(() => useSendMessage(props), { wrapper });

    act(() => {
      result.current.sendMessage(props.messages);
    });

    expect(props.setIsMessageComplete).toHaveBeenCalledWith(false);

    act(() => {
      jest.advanceTimersByTime(89999);
    });
    expect(toast.error).not.toHaveBeenCalled();

    act(() => {
      jest.advanceTimersByTime(1);
    });
    expect(toast.error).toHaveBeenCalledWith(
      'Data has been loading for too long, please try again later'
    );
    expect(props.setIsMessageComplete).toHaveBeenCalledWith(true);
  });

  it('sends deferred message after loading completes', async () => {
    let isDataLoading = true;
    const props = {
      ...baseProps,
      isDataLoading
    };

    const { result, rerender } = renderHook(() => useSendMessage({ ...props, isDataLoading }), {
      wrapper
    });

    await act(() => {
      result.current.sendMessage(baseProps.messages);
    });

    expect(props.setIsMessageComplete).toHaveBeenCalledWith(false);

    // Simulate loading complete
    isDataLoading = false;
    rerender();

    await act(() => {
      jest.runAllTimers(); // flush all timers
    });

    await waitFor(() => expect(baseProps.buildMessagePayload).toHaveBeenCalled());
  });

  it('calls toast and sets complete on error', async () => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const mockPost = await require('../../../../src/libs/api/backendHttpClient').default.post;
    mockPost.mockRejectedValueOnce(new Error('fail'));

    const props = { ...baseProps };
    const { result } = renderHook(() => useSendMessage(props), { wrapper });

    await act(() => {
      result.current.sendMessage(props.messages);
    });

    expect(toast.error).toHaveBeenCalledWith('Something went wrong. Please try again later');
    expect(props.setIsMessageComplete).toHaveBeenCalledWith(true);
  });

  it('clears timer on unmount', () => {
    const props = { ...baseProps, isDataLoading: true };
    const { result, unmount } = renderHook(() => useSendMessage(props), { wrapper });

    act(() => {
      result.current.sendMessage(props.messages);
    });

    const clearTimeoutSpy = jest.spyOn(global, 'clearTimeout');
    unmount();
    expect(clearTimeoutSpy).toHaveBeenCalled();
  });
});
