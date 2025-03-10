import { formatURLLabel } from '../formatURLLabel';

describe('formatURLLabel', () => {
  it('should remove http:// from the URL', () => {
    const result = formatURLLabel('http://example.com');
    expect(result).toBe('example.com');
  });

  it('should remove https:// from the URL', () => {
    const result = formatURLLabel('https://example.com');
    expect(result).toBe('example.com');
  });

  it('should remove www. from the URL', () => {
    const result = formatURLLabel('www.example.com');
    expect(result).toBe('example.com');
  });

  it('should remove http:// and www. from the URL', () => {
    const result = formatURLLabel('http://www.example.com');
    expect(result).toBe('example.com');
  });

  it('should remove https:// and www. from the URL', () => {
    const result = formatURLLabel('https://www.example.com');
    expect(result).toBe('example.com');
  });

  it('should return the same label if there is no protocol or www.', () => {
    const result = formatURLLabel('example.com');
    expect(result).toBe('example.com');
  });

  it('should handle an empty string', () => {
    const result = formatURLLabel('');
    expect(result).toBe('');
  });

  it('should handle undefined', () => {
    const result = formatURLLabel(undefined as unknown as string);
    expect(result).toBe('');
  });

  it('should handle null', () => {
    const result = formatURLLabel(null as unknown as string);
    expect(result).toBe('');
  });

  it('should handle a label without protocol and www.', () => {
    const result = formatURLLabel('sub.example.com');
    expect(result).toBe('sub.example.com');
  });

  it('should handle a URL with only http://', () => {
    const result = formatURLLabel('http://');
    expect(result).toBe('');
  });

  it('should handle a URL with only https://', () => {
    const result = formatURLLabel('https://');
    expect(result).toBe('');
  });

  it('should handle a URL with only www.', () => {
    const result = formatURLLabel('www.');
    expect(result).toBe('');
  });

  it('should handle a complex URL with query parameters and fragments', () => {
    const result = formatURLLabel('https://www.example.com/path?query=1#fragment');
    expect(result).toBe('example.com/path?query=1#fragment');
  });
});
