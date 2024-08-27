import { renderHook } from './renderHook';

// This suppresses console.error from cluttering the test output.
export const mockConsoleError = () => {
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  jest.spyOn(console, 'error').mockImplementation(() => {});
};

export const restoreConsoleError = () => {
  // @ts-expect-error - suppresses error for mockRestore
  if (console.error.mockRestore !== undefined) {
    // @ts-expect-error - suppresses error for mockRestore
    console.error.mockRestore();
  }
};

/**
 * Catch an error thrown by a hook.
 */
export const catchHookError = (args: any) => {
  let error;
  mockConsoleError();

  try {
    renderHook(args);
  } catch (e) {
    error = e;
  }

  restoreConsoleError();
  return error;
};
