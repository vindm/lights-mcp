import '@testing-library/jest-dom';

// Mock pusher context.
jest.mock('./src/context/pusher');

// Mock analytics segment
jest.mock('@segment/analytics-next', () => ({
  ...jest.requireActual('@segment/analytics-next'),
  AnalyticsBrowser: {
    load: jest.fn(() => ({
      page: jest.fn(),
      track: jest.fn()
    })),
    track: jest.fn()
  }
}));

const mockIntersectionObserver = jest.fn();

mockIntersectionObserver.mockReturnValue({
  observe: () => null,
  unobserve: () => null,
  disconnect: () => null
});
window.IntersectionObserver = mockIntersectionObserver;

// eslint-disable-next-line @typescript-eslint/no-empty-function
window.HTMLElement.prototype.scrollIntoView = function () {};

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
