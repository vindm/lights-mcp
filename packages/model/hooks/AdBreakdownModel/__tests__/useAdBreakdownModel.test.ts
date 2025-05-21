import { mock } from '#/src/utils/test-utils/mocks/mockFactory';
import { renderHook } from '#/src/utils/test-utils/renderHook';
import { useAdBreakdownModel } from '../useAdBreakdownModel';
import { useModel } from '../useModel';

jest.mock('../useModel');

describe('useAdBreakdownModel', () => {
  const mockUseModel = useModel as jest.Mock;

  const id = mock.contentItem().id;
  const specs = mock.adBreakdownSpecs();
  const model = mock.adBreakdownModel();
  const updateFunction = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns data from useModel and calls updateFunction', () => {
    mockUseModel.mockReturnValue(model);

    const expectedResult = model;
    const data = renderHook(() => useAdBreakdownModel(id, specs, updateFunction));

    expect(data.result.current).toEqual(expectedResult);
    expect(updateFunction).toHaveBeenCalled();
  });
});
