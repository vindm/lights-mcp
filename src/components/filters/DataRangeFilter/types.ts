import { DateRange } from 'react-aria';
import { DropdownProps } from '#/packages/ui';
import { AdBreakdownSpecsPeriod } from '#/src/types/AdBreakdownModel';
import { CUSTOM_LAST_UNIT } from '#/src/types/CustomLastUnitType';
import { COMPARE_RANGE_TYPE, TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';

export type DateRangeFilterValue = {
  period: DateRange | null;
  timeRangeType?: TIME_RANGE_TYPE;
  compare?: {
    period?: AdBreakdownSpecsPeriod | null;
    timeRangeType?: COMPARE_RANGE_TYPE | null;
  };
  customLast?: { n: number; unit: CUSTOM_LAST_UNIT };
  customSince?: { start: string };
  compareTo?: COMPARE_RANGE_TYPE;
};

export type DateRangeFilterCompareValue = {
  period: DateRange | null;
  timeRangeType?: COMPARE_RANGE_TYPE | null;
};

export type DateRangeFilterValueOnChange = (
  period: AdBreakdownSpecsPeriod | null,
  timeRangeType: TIME_RANGE_TYPE,
  compare?: {
    period?: AdBreakdownSpecsPeriod | null;
    timeRangeType?: COMPARE_RANGE_TYPE | null;
  },
  customLast?: { n: number; unit: CUSTOM_LAST_UNIT },
  customSince?: { start: string }
) => void;

export type DateRangeFilterProps = Pick<
  DropdownProps,
  'size' | 'isStatic' | 'disabled' | 'buttonProps'
> & {
  value: DateRangeFilterValue;
  className?: string;
  onChange: DateRangeFilterValueOnChange;
  compareValue?: DateRangeFilterCompareValue;
};
