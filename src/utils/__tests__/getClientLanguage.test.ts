import { waitFor } from '@testing-library/react';
import { getClientLanguage } from '../../../packages/ui/src/utils/getClientLanguage';

describe('getClientLanguage', () => {
  beforeEach(() => {
    Object.defineProperty(global.navigator, 'languages', {
      value: ['en-US', 'fr'],
      configurable: true
    });
    Object.defineProperty(global.navigator, 'language', {
      value: 'en-US',
      configurable: true
    });
  });

  it('should return the first language from navigator.languages if it is defined', () => {
    expect(getClientLanguage()).toBe('en-US');
  });

  it('should return navigator.language if navigator.languages is undefined', () => {
    Object.defineProperty(global.navigator, 'languages', {
      value: undefined,
      configurable: true
    });
    Object.defineProperty(global.navigator, 'language', {
      value: 'fr-CA',
      configurable: true
    });
    expect(getClientLanguage()).toBe('fr-CA');
  });

  it('should return navigator.language if navigator.languages is an empty array', async () => {
    Object.defineProperty(global.navigator, 'languages', {
      value: [],
      configurable: true
    });
    Object.defineProperty(global.navigator, 'language', {
      value: 'es-ES',
      configurable: true
    });

    await waitFor(() => {
      expect(getClientLanguage()).toBe('es-ES');
    });
  });
});
