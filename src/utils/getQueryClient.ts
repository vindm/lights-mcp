import { QueryClient } from '@tanstack/react-query';

const getQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: (
          failureCount: number,
          err: {
            response: { status: number };
            request: { url: string };
          }
        ) => {
          if (err?.response?.status === 401) {
            return false; // do not retry, trigger error
          }

          // otherwise, restore default
          const defaultRetry = new QueryClient().getDefaultOptions().queries?.retry as number;

          return Number.isSafeInteger(defaultRetry) ? failureCount < (defaultRetry ?? 0) : false;
        }
      }
    }
  });
export default getQueryClient;
