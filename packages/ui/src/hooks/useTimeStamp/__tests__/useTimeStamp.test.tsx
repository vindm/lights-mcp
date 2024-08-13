import { renderHook } from '@testing-library/react';
import { getYear } from 'date-fns';
import { format as formatDate, utcToZonedTime } from 'date-fns-tz';
import { useCurrentTime } from '../../useCurrentTime';
import { useTimeStamp, useTimeStampProps } from '../useTimeStamp';

jest.mock('date-fns', () => ({
  ...jest.requireActual('date-fns'),
  getYear: jest.fn()
}));

jest.mock('date-fns-tz', () => ({
  ...jest.requireActual('date-fns-tz'),
  format: jest.fn(),
  utcToZonedTime: jest.fn()
}));

jest.mock('../../useCurrentTime', () => ({
  useCurrentTime: jest.fn()
}));

describe('useTimeStamp', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return timestamp and zone label correctly with default formats', () => {
    const mockDate = new Date('2023-08-01T12:00:00Z');
    (useCurrentTime as jest.Mock).mockReturnValue(mockDate);
    (utcToZonedTime as jest.Mock).mockReturnValue(mockDate);
    (formatDate as jest.Mock).mockImplementation(
      (date, format) => `${format}-${date.toISOString()}`
    );
    (getYear as jest.Mock).mockReturnValue(2023);

    const props: useTimeStampProps = {
      time: mockDate,
      timeZone: 'America/New_York'
    };

    const { result } = renderHook(() => useTimeStamp(props));

    expect(result.current.timestamp).toBe(
      'MMM dd, yyyy-2023-08-01T12:00:00.000Z • HH:mm:ss-2023-08-01T12:00:00.000Z'
    );
    expect(result.current.zone).toBe('(z)-2023-08-01T12:00:00.000Z');
  });

  it('should handle custom dateFormat and timeFormat', () => {
    const mockDate = new Date('2023-08-01T12:00:00Z');
    (useCurrentTime as jest.Mock).mockReturnValue(mockDate);
    (utcToZonedTime as jest.Mock).mockReturnValue(mockDate);
    (formatDate as jest.Mock).mockImplementation(
      (date, format) => `${format}-${date.toISOString()}`
    );
    (getYear as jest.Mock).mockReturnValue(2023);

    const props: useTimeStampProps = {
      time: mockDate,
      timeZone: 'America/New_York',
      dateFormat: 'yyyy-MM-dd',
      timeFormat: 'HH:mm'
    };

    const { result } = renderHook(() => useTimeStamp(props));

    expect(result.current.timestamp).toBe(
      'yyyy-MM-dd-2023-08-01T12:00:00.000Z • HH:mm-2023-08-01T12:00:00.000Z'
    );
    expect(result.current.zone).toBe('(z)-2023-08-01T12:00:00.000Z');
  });

  it('should handle hideCurrentYear', () => {
    const mockDate = new Date('2023-08-01T12:00:00Z');
    (useCurrentTime as jest.Mock).mockReturnValue(mockDate);
    (utcToZonedTime as jest.Mock).mockReturnValue(mockDate);
    (formatDate as jest.Mock).mockImplementation(
      (date, format) => `${format}-${date.toISOString()}`
    );
    (getYear as jest.Mock).mockReturnValue(2023);

    const props: useTimeStampProps = {
      time: mockDate,
      timeZone: 'America/New_York',
      hideCurrentYear: true
    };

    const { result } = renderHook(() => useTimeStamp(props));

    expect(result.current.timestamp).toBe(
      'MMM dd-2023-08-01T12:00:00.000Z • HH:mm:ss-2023-08-01T12:00:00.000Z'
    );
    expect(result.current.zone).toBe('(z)-2023-08-01T12:00:00.000Z');
  });

  it('should handle null dateFormat', () => {
    const mockDate = new Date('2023-08-01T12:00:00Z');
    (useCurrentTime as jest.Mock).mockReturnValue(mockDate);
    (utcToZonedTime as jest.Mock).mockReturnValue(mockDate);
    (formatDate as jest.Mock).mockImplementation(
      (date, format) => `${format}-${date.toISOString()}`
    );
    (getYear as jest.Mock).mockReturnValue(2023);

    const props: useTimeStampProps = {
      time: mockDate,
      timeZone: 'America/New_York',
      dateFormat: null
    };

    const { result } = renderHook(() => useTimeStamp(props));

    expect(result.current.timestamp).toBe('HH:mm:ss-2023-08-01T12:00:00.000Z');
    expect(result.current.zone).toBe('(z)-2023-08-01T12:00:00.000Z');
  });

  it('should handle empty weekDayFormat', () => {
    const mockDate = new Date('2023-08-01T12:00:00Z');
    (useCurrentTime as jest.Mock).mockReturnValue(mockDate);
    (utcToZonedTime as jest.Mock).mockReturnValue(mockDate);
    (formatDate as jest.Mock).mockImplementation(
      (date, format) => `${format}-${date.toISOString()}`
    );
    (getYear as jest.Mock).mockReturnValue(2023);

    const props: useTimeStampProps = {
      time: mockDate,
      timeZone: 'America/New_York',
      weekDayFormat: ''
    };

    const { result } = renderHook(() => useTimeStamp(props));

    expect(result.current.timestamp).toBe(
      'MMM dd, yyyy-2023-08-01T12:00:00.000Z • HH:mm:ss-2023-08-01T12:00:00.000Z'
    );
    expect(result.current.zone).toBe('(z)-2023-08-01T12:00:00.000Z');
  });
});
