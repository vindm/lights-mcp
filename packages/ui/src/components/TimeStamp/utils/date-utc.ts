'use client';
import { utcToZonedTime } from 'date-fns-tz';

/**
 * Takes a date and shifts it by a timezone offset between localtime and UTC,
 * so for GMT-4: 2022-08-31T23:59:59.000Z becomes 2022-09-01T03:59:59.000Z
 *
 * Useful when:
 * - you have a date as a string i.e. "2022-05-30" and you want to convert it to date but to be UTC (new Date('2022-05-30') will return beginning of this day in local timezone)
 * - you want to calculate start/end of the month UTC using functions from date-fns/tz.
 * In this case you can call startOfMonth(dateUtc(timestamp))
 *
 *  - (hack-ish) you get a timestamp in UTC and want to provide it to a DatePicker that operates on localtime,
 * so after internal conversion to local time in the component it could display still UTC value
 */
export function dateUtc(date: string | number | Date): Date {
  return utcToZonedTime(date, 'UTC');
}
