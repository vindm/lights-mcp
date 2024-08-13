import { getLocalTimeZone, today } from '@internationalized/date';
import { createInterval } from '../createInterval';

jest.mock('@internationalized/date', () => ({
  getLocalTimeZone: jest.fn(),
  today: jest.fn()
}));

describe('createInterval', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should create an interval with the correct start and end dates', () => {
    const mockDate = {
      subtract: jest.fn(({ days }) => ({
        toString: () => `2023-07-20`
      })),
      toString: () => `2023-07-25`
    };
    (today as jest.Mock).mockReturnValue(mockDate);
    (getLocalTimeZone as jest.Mock).mockReturnValue('America/New_York');

    const result = createInterval(5);
    expect(result).toEqual({ start: '2023-07-20', end: '2023-07-25' });
    expect(getLocalTimeZone).toHaveBeenCalled();
    expect(today).toHaveBeenCalledWith('America/New_York');
    expect(mockDate.subtract).toHaveBeenCalledWith({ days: 5 });
  });

  it('should handle interval with 0 days', () => {
    const mockDate = {
      subtract: jest.fn(({ days }) => ({
        toString: () => `2023-07-25`
      })),
      toString: () => `2023-07-25`
    };
    (today as jest.Mock).mockReturnValue(mockDate);
    (getLocalTimeZone as jest.Mock).mockReturnValue('America/New_York');

    const result = createInterval(0);
    expect(result).toEqual({ start: '2023-07-25', end: '2023-07-25' });
    expect(getLocalTimeZone).toHaveBeenCalled();
    expect(today).toHaveBeenCalledWith('America/New_York');
    expect(mockDate.subtract).toHaveBeenCalledWith({ days: 0 });
  });

  it('should handle negative days', () => {
    const mockDate = {
      subtract: jest.fn(({ days }) => ({
        toString: () => `2023-07-30`
      })),
      toString: () => `2023-07-25`
    };
    (today as jest.Mock).mockReturnValue(mockDate);
    (getLocalTimeZone as jest.Mock).mockReturnValue('America/New_York');

    const result = createInterval(-5);
    expect(result).toEqual({ start: '2023-07-30', end: '2023-07-25' });
    expect(getLocalTimeZone).toHaveBeenCalled();
    expect(today).toHaveBeenCalledWith('America/New_York');
    expect(mockDate.subtract).toHaveBeenCalledWith({ days: -5 });
  });
});
