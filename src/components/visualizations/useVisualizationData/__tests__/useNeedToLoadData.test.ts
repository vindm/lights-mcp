import { renderHook } from '@testing-library/react';
import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { VisualizationState } from '../../types';
import { useNeedToLoadData } from '../useNeedToLoadData';

describe('useNeedToLoadData', () => {
  const createModel = (columns: Array<{ propertyName: string }>): AdBreakdownModel => ({
    modelData: {
      // @ts-expect-error - mock
      columns
    }
  });

  const createState = (
    columns: Array<{ propertyName: string }>,
    selectedRows: any[],
    loadedBreakdown: string | null = null
  ): VisualizationState => ({
    visualization: {
      // @ts-expect-error - mock
      columns
    },
    selectedRows,
    // @ts-expect-error - mock
    loadedBreakdown
  });

  // @ts-expect-error - mock
  const createInitialData = (result: any[]): IUseVisualizationDataProps['data'] => ({
    result
  });

  it('will load data when there is no initialData, columns mismatched and breakdown mismatched', () => {
    const state = createState([{ propertyName: 'col1' }], ['row1'], 'loadedBreakdown');
    const model = createModel([{ propertyName: 'col2' }]);
    const { result } = renderHook(() =>
      useNeedToLoadData({ initialData: undefined, state, model })
    );

    expect(result.current).toBe(true);
  });

  it('will load data when there is initialData, columns mismatched and breakdown mismatched', () => {
    const state = createState([{ propertyName: 'col1' }], ['row1'], 'loadedBreakdown');
    const model = createModel([{ propertyName: 'col2' }]);
    const initialData = createInitialData([{ loadedBreakdown: 'row2' }]);
    const { result } = renderHook(() => useNeedToLoadData({ initialData, state, model }));

    expect(result.current).toBe(true);
  });

  it.skip('will load data when there is initialData, columns matched and breakdown mismatched', () => {
    const state = createState([{ propertyName: 'col1' }], ['row1'], 'loadedBreakdown');
    const model = createModel([{ propertyName: 'col1' }]);
    const initialData = createInitialData([{ loadedBreakdown: 'row2' }]);
    const { result } = renderHook(() => useNeedToLoadData({ initialData, state, model }));

    expect(result.current).toBe(true);
  });

  it('will load data when there is initialData, columns mismatched and breakdown matched', () => {
    const state = createState([{ propertyName: 'col1' }], ['row1'], 'loadedBreakdown');
    const model = createModel([{ propertyName: 'col2' }]);
    const initialData = createInitialData([{ loadedBreakdown: 'row1' }]);
    const { result } = renderHook(() => useNeedToLoadData({ initialData, state, model }));

    expect(result.current).toBe(true);
  });

  it('will load data when there is no initialData, columns matched and breakdown matched', () => {
    const state = createState([{ propertyName: 'col1' }], ['row1'], 'loadedBreakdown');
    const model = createModel([{ propertyName: 'col1' }]);
    const { result } = renderHook(() =>
      useNeedToLoadData({ initialData: undefined, state, model })
    );

    expect(result.current).toBe(true);
  });

  it('will not load data when there is initialData, columns matched and breakdown matched', () => {
    const state = createState([{ propertyName: 'col1' }], ['row1'], 'loadedBreakdown');
    const model = createModel([{ propertyName: 'col1' }]);
    const initialData = createInitialData([{ loadedBreakdown: 'row1' }]);
    const { result } = renderHook(() => useNeedToLoadData({ initialData, state, model }));

    expect(result.current).toBe(false);
  });
});
