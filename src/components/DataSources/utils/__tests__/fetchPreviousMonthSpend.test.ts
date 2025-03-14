import { fetchPreviousMonthSpend } from '../fetchPreviousMonthSpend';
import { getPreviousMonthDateRange } from '../getPreviousMonthDateRange';

jest.mock('../getPreviousMonthDateRange', () => ({
  getPreviousMonthDateRange: jest.fn()
}));

const mockFBApi = jest.fn();

// @ts-expect-error FB is not defined
global.FB = {
  api: mockFBApi
};

describe('fetchPreviousMonthSpend', () => {
  beforeEach(() => {
    jest.resetAllMocks();
    (getPreviousMonthDateRange as jest.Mock).mockReturnValue({
      since: '2023-01-01',
      until: '2023-01-31'
    });
  });

  it('should resolve with correct spend value', async () => {
    mockFBApi.mockImplementation((_, callback) => {
      callback({ data: [{ spend: '150.75' }] });
    });
    const result = await fetchPreviousMonthSpend('12345');
    expect(result).toBe(150.75);
  });

  it('should resolve with 0 if no spend is present', async () => {
    mockFBApi.mockImplementation((_, callback) => {
      callback({ data: [{}] });
    });
    const result = await fetchPreviousMonthSpend('12345');
    expect(result).toBe(0);
  });

  it('should reject if there is an error', async () => {
    mockFBApi.mockImplementation((_, callback) => {
      callback({ error: 'Error message' });
    });
    await expect(fetchPreviousMonthSpend('12345')).rejects.toEqual('Error message');
  });
});
