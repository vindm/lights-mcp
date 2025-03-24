import { RenderResult, renderHook, waitFor } from '@testing-library/react';

import { act } from 'react';
import { useFormContext } from 'react-hook-form';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { STRING_COMPARISON } from '#/src/components/filters/filter/enums';
import { useAdBreakdownFilters } from '../useAdBreakdownFilters';

jest.mock('../../../../../packages/model-field/hooks/useModelFieldsByAdsAccountIds');
jest.mock('react-hook-form', () => ({
  ...jest.requireActual('react-hook-form'),
  useFormContext: jest.fn()
}));

describe('useAdBreakdownFilters', () => {
  const mockUseModelFields = useModelFieldsByAdsAccountIds as jest.Mock;
  const mockUseFormContext = useFormContext as jest.Mock;

  const modelFields = [
    { propertyName: 'field1', fieldType: 'DIMENSION', visible: true },
    { propertyName: 'field2', fieldType: 'DIMENSION', visible: true }
  ];

  beforeEach(() => {
    mockUseModelFields.mockReturnValue({ modelFields, isLoading: false });
    mockUseFormContext.mockReturnValue({
      control: {},
      register: jest.fn(),
      reset: jest.fn(),
      watch: jest.fn().mockReturnValue([]),
      handleSubmit: jest.fn((fn) => fn),
      formState: { isValid: false, isSubmitting: false, isSubmitted: false, errors: {} }
    });
  });

  it('should initialize with default values', async () => {
    let result: any;

    await act(async () => {
      result = renderHook(() =>
        useAdBreakdownFilters({ value: undefined, onChange: jest.fn(), adsAccountId: '1' })
      ).result;
    });

    expect(result.current.isValid).toBe(true);
    expect(result.current.isLoading).toBe(false);
    await waitFor(() => {
      expect(result.current.watch('conditions')).toEqual([
        {
          propertyName: 'field1',
          operator: STRING_COMPARISON.IN,
          value: ['']
        }
      ]);
    });
  });

  it('should add a new condition', async () => {
    const { result } = renderHook(() =>
      useAdBreakdownFilters({ value: undefined, onChange: jest.fn(), adsAccountsIds: ['1'] })
    );

    await act(async () => {
      result.current.addCondition();
    });

    expect(result.current.watch('conditions').length).toBe(2);
    expect(result.current.watch('conditions')).toEqual([
      {
        propertyName: 'field1',
        operator: STRING_COMPARISON.IN,
        value: ['']
      },
      {
        propertyName: 'field1',
        operator: STRING_COMPARISON.IN,
        value: ['']
      }
    ]);
  });

  it('should remove a condition', async () => {
    const { result } = renderHook(() =>
      useAdBreakdownFilters({ value: undefined, onChange: jest.fn(), adsAccountsIds: ['1'] })
    );

    await act(async () => {
      result.current.addCondition();
    });

    await act(async () => {
      result.current.removeCondition(0);
    });

    expect(result.current.watch('conditions').length).toBe(1);
  });

  it('should apply changes and call onChange with formatted values', async () => {
    const onChangeMock = jest.fn();
    const { result } = renderHook(() =>
      useAdBreakdownFilters({ value: undefined, onChange: onChangeMock, adsAccountsIds: ['1'] })
    );

    await act(async () => {
      result.current.applyChanges();
    });

    await waitFor(() => {
      expect(onChangeMock).toHaveBeenCalled();
    });
  });

  it('should cancel changes and reset form values', async () => {
    const { result } = renderHook(() =>
      useAdBreakdownFilters({ value: undefined, onChange: jest.fn(), adsAccountsIds: ['1'] })
    );

    await act(async () => {
      result.current.addCondition();
    });

    await act(async () => {
      result.current.cancelChanges();
    });

    expect(result.current.watch('conditions').length).toBe(1);
  });
});
