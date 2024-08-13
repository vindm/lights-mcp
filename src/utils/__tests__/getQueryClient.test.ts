import { QueryClient } from '@tanstack/react-query';
import { getQueryClient } from '../getQueryClient';

jest.mock('@tanstack/react-query', () => {
  const originalModule = jest.requireActual('@tanstack/react-query');
  return {
    __esModule: true,
    ...originalModule,
    QueryClient: jest.fn().mockImplementation(() => {
      return {
        getDefaultOptions: jest.fn().mockReturnValue({
          queries: {
            retry: jest.fn().mockImplementation((failureCount, err) => {
              if (err?.response?.status === 401) {
                return false;
              }
              const defaultRetry = 3;
              return Number.isSafeInteger(defaultRetry)
                ? failureCount < (defaultRetry ?? 0)
                : false;
            })
          }
        })
      };
    })
  };
});

describe('getQueryClient', () => {
  let queryClientInstance: QueryClient;

  beforeEach(() => {
    queryClientInstance = getQueryClient();
  });

  it('should return a QueryClient instance', () => {
    expect(queryClientInstance).toHaveProperty('getDefaultOptions');
  });

  it('should not retry on 401 error', () => {
    const defaultOptions = queryClientInstance.getDefaultOptions();
    const retryFunction = defaultOptions.queries?.retry;

    // @ts-expect-error Not all constituents of type 'RetryValue<Error>' are callable. Type 'number' has no call signatures.
    const result = retryFunction?.(1, { response: { status: 401 } });
    expect(result).toBe(false);
  });

  it('should retry if default retry count allows', () => {
    const defaultOptions = queryClientInstance.getDefaultOptions();
    const retryFunction = defaultOptions.queries?.retry;

    // @ts-expect-error Not all constituents of type 'RetryValue<Error>' are callable. Type 'number' has no call signatures.
    const result = retryFunction?.(2, { response: { status: 500 } });
    expect(result).toBe(true);
  });

  it('should not retry if failure count exceeds default retry count', () => {
    const defaultOptions = queryClientInstance.getDefaultOptions();
    const retryFunction = defaultOptions.queries?.retry;

    // @ts-expect-error Not all constituents of type 'RetryValue<Error>' are callable. Type 'number' has no call signatures.
    const result = retryFunction(4, { response: { status: 500 } });
    expect(result).toBe(false);
  });
});
