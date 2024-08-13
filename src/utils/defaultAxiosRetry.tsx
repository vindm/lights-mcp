import { AxiosError } from 'axios';

export function defaultAxiosRetry(failureCount: number, error: AxiosError) {
  if (error.response?.status && error.response?.status >= 400 && error.response?.status < 500)
    return false;
  return failureCount < 3;
}
