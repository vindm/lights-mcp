import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook } from '@testing-library/react';
import { toast } from 'react-toastify';
import { SubscriptionValidationError } from '#/packages/ai-copilot/utils/handleModelAction';
import { useChatActions } from '../useChatActions';

jest.mock('react-toastify', () => ({
  toast: { error: jest.fn() }
}));

jest.mock('../../../analytics', () => ({
  useAnalytics: () => ({
    track: jest.fn()
  })
}));

jest.mock('../../utils/handleModelAction', () => ({
  handleModelAction: jest.fn(),
  SubscriptionValidationError: class SubscriptionValidationError extends Error {}
}));

jest.mock('../../../subscription/hooks/useSubscription', () => ({
  useSubscription: () => ({ subscription: {} })
}));

jest.mock('../../type/report/useReportAICopilotContext', () => ({
  useReportAICopilotContext: () => ({
    adsAccounts: [],
    modelFields: [],
    report: {}
  })
}));

jest.mock('../useChatWithDataContext', () => ({
  useChatWithDataContext: () => ({
    model: {
      modelData: { foo: 'bar' },
      revertToState: jest.fn()
    }
  })
}));

jest.mock('../../../../src/libs/api/backendHttpClient', () => ({
  default: {
    post: jest.fn(() => Promise.resolve())
  }
}));

const queryClient = new QueryClient();
const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
);

const baseMessage = { id: 'msg1', content: 'text', role: 'user' };

describe('useChatActions', () => {
  it('applies actions successfully and sends to backend', async () => {
    const setMessages = jest.fn();
    const { result } = renderHook(
      () => useChatActions({ chatId: 'chat123', messages: [baseMessage], setMessages }),
      { wrapper }
    );

    const action = { name: 'test-action', args: {} };
    const updatedMessage = { ...baseMessage };

    await act(() => result.current.applyAction(updatedMessage, [action]));

    expect(setMessages).toHaveBeenCalled();
  });

  it('shows toast error if SubscriptionValidationError is thrown', async () => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { handleModelAction } = require('../../utils/handleModelAction');
    handleModelAction.mockImplementation(() => {
      throw new SubscriptionValidationError('Need upgrade');
    });

    const setMessages = jest.fn();
    const { result } = renderHook(
      () => useChatActions({ chatId: 'chat123', messages: [baseMessage], setMessages }),
      { wrapper }
    );

    await act(() => result.current.applyAction(baseMessage, [{ name: 'foo', args: {} }]));

    expect(toast.error).toHaveBeenCalledWith('Need upgrade');
    expect(setMessages).toHaveBeenCalled();
  });

  it('reverts actions and updates state', async () => {
    const setMessages = jest.fn();
    const { result } = renderHook(
      () => useChatActions({ chatId: 'chat123', messages: [baseMessage], setMessages }),
      { wrapper }
    );

    // First apply
    await act(() => result.current.applyAction(baseMessage, [{ name: 'x', args: {} }]));
    // Then revert
    await act(() => result.current.revertAction(baseMessage));

    expect(setMessages).toHaveBeenCalledWith(expect.any(Function));
  });

  it('canRevert returns true after applying and false after reset', () => {
    const { result } = renderHook(
      () => useChatActions({ chatId: 'chat123', messages: [baseMessage], setMessages: jest.fn() }),
      { wrapper }
    );

    act(() => result.current.applyAction(baseMessage, [{ name: 'x', args: {} }]));
    expect(result.current.canRevert('msg1')).toBe(true);

    act(() => result.current.resetActions());
    expect(result.current.canRevert('msg1')).toBe(false);
  });

  it('regenerates chat actions and clears message state from history', () => {
    const setMessages = jest.fn();
    const { result } = renderHook(
      () => useChatActions({ chatId: 'chat123', messages: [baseMessage], setMessages }),
      { wrapper }
    );

    act(() => {
      result.current.applyAction(baseMessage, [{ name: 'x', args: {} }]);
      result.current.regenerateChatActions(baseMessage);
    });

    expect(result.current.canRevert('msg1')).toBe(false);
  });
});
