import { CalendarDate } from '@internationalized/date';
import { DateRange } from 'react-aria';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { createPeriod } from '#/src/utils/date/createPeriod';
import { DateRangeTextField } from './DateRangeTextField';

interface DateRangeTextFieldsProps {
  intermediateState?: {
    timeRangeType?: TIME_RANGE_TYPE;
    period: DateRange | null;
  };

  setIntermediateState: React.Dispatch<
    React.SetStateAction<
      | {
          timeRangeType?: TIME_RANGE_TYPE;
          period: DateRange | null;
        }
      | undefined
    >
  >;

  recreateCompareValue: (prev: any) => any;
}

export const DateRangeTextFields: React.FC<DateRangeTextFieldsProps> = ({
  intermediateState,
  setIntermediateState,
  recreateCompareValue
}) => {
  return (
    <div className='flex items-center gap-4'>
      <DateRangeTextField
        label={'Start'}
        initValue={intermediateState?.period?.start.toString()}
        setDate={(start) => {
          setIntermediateState((prev) => {
            let newTimeRangeType = prev?.timeRangeType;
            const expectedPeriod = createPeriod(null, prev?.timeRangeType);

            if (expectedPeriod?.start.toString() !== start.toString()) {
              newTimeRangeType = TIME_RANGE_TYPE.CUSTOM;
            }

            return {
              ...prev,
              timeRangeType: newTimeRangeType,
              period: { start, end: prev?.period?.end as CalendarDate },
              ...recreateCompareValue(prev)
            };
          });
        }}
      />
      <DateRangeTextField
        label={'End'}
        initValue={intermediateState?.period?.end.toString()}
        setDate={(end) => {
          setIntermediateState((prev) => {
            let newTimeRangeType = prev?.timeRangeType;
            const expectedPeriod = createPeriod(null, prev?.timeRangeType);

            if (expectedPeriod?.start.toString() !== end.toString()) {
              newTimeRangeType = TIME_RANGE_TYPE.CUSTOM;
            }

            return {
              timeRangeType: newTimeRangeType,
              period: { end, start: prev?.period?.start as CalendarDate },
              ...recreateCompareValue(prev)
            };
          });
        }}
      />
    </div>
  );
};
