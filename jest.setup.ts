import '@testing-library/jest-dom';

// Mock pusher context.
jest.mock('./src/context/pusher');

beforeEach(() => {
  const storageMock = function () {
    let store: { [key: string]: string } = {};

    return {
      getItem(key: string) {
        return store[key];
      },
      setItem(key: string, value: string) {
        store[key] = value;
      },
      clear() {
        store = {};
      },
      removeItem(key: string) {
        delete store[key];
      },
      getAll() {
        return store;
      },
      length: Object.keys(store).length,
      key(): string | null {
        return '';
      }
    };
  };
  window.localStorage = storageMock();
  window.sessionStorage = storageMock();
});

afterAll(() => {
  global.localStorage = window.localStorage;
  global.sessionStorage = window.sessionStorage;
});
