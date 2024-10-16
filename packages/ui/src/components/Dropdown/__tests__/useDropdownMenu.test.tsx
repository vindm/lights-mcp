import { act, renderHook } from '@testing-library/react';
import { useMenuSearch } from '#/packages/ui/src/components/Menu/MenuSearch/useMenuSearch';
import { useDropdownMenu } from '../useDropdownMenu';

// Mocking useMenuSearch hook
jest.mock('../../Menu/MenuSearch/useMenuSearch', () => ({
  useMenuSearch: jest.fn()
}));

const mockUseMenuSearch = useMenuSearch as jest.Mock;

describe('useDropdownMenu', () => {
  const mockOptions = [
    { id: '1', label: 'Option 1', group: 'group1', disabled: false },
    { id: '2', label: 'Option 2', group: 'group2', disabled: true }
  ];

  const mockGroups = [
    { header: 'group1', items: [{ id: '1', label: 'Option 1', disabled: false }] },
    { header: 'group2', items: [{ id: '2', label: 'Option 2', disabled: true }] }
  ];

  beforeEach(() => {
    // Reset mock behavior before each test
    mockUseMenuSearch.mockReturnValue({
      filter: '',
      filteredKeys: [],
      onFilterChange: jest.fn()
    });
  });

  it('should initialize with provided value, options, and open state', () => {
    const { result } = renderHook(() =>
      useDropdownMenu({ value: '1', options: mockOptions, groups: mockGroups, open: true })
    );

    expect(result.current.open).toBe(true);
    expect(result.current.selectedKeys).toEqual(['1']);
    expect(result.current.disabledKeys).toEqual(['2']);
  });

  it('should handle opening and closing dropdown', () => {
    const { result } = renderHook(() =>
      useDropdownMenu({ value: '1', options: mockOptions, groups: mockGroups })
    );

    expect(result.current.open).toBe(false);

    // Open the dropdown
    act(() => {
      result.current.onOpenChange(true);
    });

    expect(result.current.open).toBe(true);

    // Close the dropdown
    act(() => {
      result.current.onOpenChange(false);
    });

    expect(result.current.open).toBe(false);
  });

  it('should call onFilterChange when dropdown is opened', () => {
    const mockOnFilterChange = jest.fn();
    mockUseMenuSearch.mockReturnValue({
      filter: '',
      filteredKeys: [],
      onFilterChange: mockOnFilterChange
    });

    const { result } = renderHook(() =>
      useDropdownMenu({ value: '1', options: mockOptions, groups: mockGroups })
    );

    act(() => {
      result.current.onOpenChange(true);
    });

    expect(mockOnFilterChange).toHaveBeenCalledWith('');
  });

  it('should update selectedKeys and disabledKeys correctly', () => {
    const { result } = renderHook(() =>
      useDropdownMenu({ value: ['1', '2'], options: mockOptions, groups: mockGroups })
    );

    expect(result.current.selectedKeys).toEqual(['1', '2']);
    expect(result.current.disabledKeys).toEqual(['2']);
  });

  it('should reset filter on open change', () => {
    const { result } = renderHook(() =>
      useDropdownMenu({ value: '1', options: mockOptions, groups: mockGroups })
    );

    const onFilterChange = result.current.onFilterChange;

    // Simulate filter change
    act(() => {
      result.current.onOpenChange(true);
    });

    expect(onFilterChange).toHaveBeenCalledWith('');
  });
});
