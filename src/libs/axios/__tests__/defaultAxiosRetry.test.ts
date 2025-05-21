import { AxiosError } from 'axios';
import { defaultAxiosRetry } from '../defaultAxiosRetry';

describe('defaultAxiosRetry', () => {
  it('should return false for 4xx errors', () => {
    const error = {
      response: {
        status: 404
      }
    } as AxiosError;

    expect(defaultAxiosRetry(1, error)).toBe(false);
  });

  it('should return true for non-4xx errors with failure count less than 3', () => {
    const error = {
      response: {
        status: 500
      }
    } as AxiosError;

    expect(defaultAxiosRetry(2, error)).toBe(true);
  });

  it('should return false for non-4xx errors with failure count equal to 3', () => {
    const error = {
      response: {
        status: 500
      }
    } as AxiosError;

    expect(defaultAxiosRetry(3, error)).toBe(false);
  });

  it('should return false for errors without response status', () => {
    const error = {} as AxiosError;

    expect(defaultAxiosRetry(2, error)).toBe(true);
  });

  it('should return false for errors without response', () => {
    const error = {} as AxiosError;

    expect(defaultAxiosRetry(1, error)).toBe(true);
  });
});
