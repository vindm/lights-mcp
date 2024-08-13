import { UnleashClient } from '@unleash/proxy-client-react';

export const mockUnleashClient = (flags: { [name: string]: boolean } = {}, defaultValue = false) =>
  ({
    ready: Promise.resolve(),
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    on: () => {},
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    off: () => {},
    start: () => Promise.resolve(),
    stop: () => Promise.resolve(),
    isEnabled: (name: string) => flags[name] || defaultValue
  }) as unknown as UnleashClient;
