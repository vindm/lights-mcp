import { renderHook } from '@testing-library/react';
import { useComponentInitialized } from '../useComponentInitialized';

describe('useComponentInitialized', () => {
  it('should return true once mounted', () => {
    const { result } = renderHook(() => useComponentInitialized());
    expect(result.current).toBe(true);
  });
});
