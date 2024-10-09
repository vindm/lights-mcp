import { hashToId } from '#/packages/ui';

describe('hashToId', () => {
  it('should return 0 if hash is undefined', () => {
    expect(hashToId(undefined)).toBe(0);
  });

  it('should return 0 if hash is an empty string', () => {
    expect(hashToId('')).toBe(0);
  });

  it('should convert hash containing only digits to a number', () => {
    expect(hashToId('12345')).toBe(12345);
  });

  it('should strip non-digit characters and convert to a number', () => {
    expect(hashToId('abc12345def')).toBe(12345);
  });

  it('should limit the length to 5 digits', () => {
    expect(hashToId('1234567890')).toBe(12345);
  });

  it('should handle hash with mixed characters and digits', () => {
    expect(hashToId('a1b2c3d4e5f6')).toBe(12345);
  });

  it('should handle leading and trailing non-digit characters', () => {
    expect(hashToId('a12345z')).toBe(12345);
  });
});
