import { waitFor } from '@testing-library/react';
import { renderHook } from '@testing-library/react-hooks';
import { useWhyDidYouUpdate } from '../useWhyDidYouUpdate';

describe('useWhyDidYouUpdate', () => {
  it('should log changes to console when props are updated', async () => {
    const consoleSpy = jest.spyOn(console, 'log');
    const name = 'ComponentName';
    const props = {
      prop1: 'value1',
      prop2: 'value2'
    };
    const nextProps = {
      prop1: 'value1',
      prop2: 'newValue2'
    };

    const { rerender } = renderHook((props) => useWhyDidYouUpdate(name, props), {
      initialProps: props
    });

    await rerender(nextProps);

    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalledWith('[why-did-you-update]', name, {
        prop2: {
          from: 'value2',
          to: 'newValue2'
        }
      });
    });

    consoleSpy.mockRestore();
  });

  it('should not log anything when props are not updated', () => {
    const consoleSpy = jest.spyOn(console, 'log');
    const name = 'ComponentName';
    const props = {
      prop1: 'value1',
      prop2: 'value2'
    };

    renderHook(() => useWhyDidYouUpdate(name, props));

    expect(consoleSpy).not.toHaveBeenCalled();

    consoleSpy.mockRestore();
  });
});
