import { getLocalTimeZone, today } from '@internationalized/date';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { DateRangeFilterLastValue } from './DateRangeFilterLastValue';
import { DateRangeTextField } from './DateRangeTextField';
import { DateRangeTextFields } from './DateRangeTextFields';
import { DateRangeFilterCompareValue, DateRangeFilterValue } from './types';

interface DateRangeInputsProps {
  intermediateState: DateRangeFilterValue & {
    compareValue?: DateRangeFilterCompareValue | null;
  };
  setIntermediateState: React.Dispatch<
    React.SetStateAction<
      DateRangeFilterValue & {
        compareValue?: DateRangeFilterCompareValue | null;
      }
    >
  >;
  recreateCompareValue: any;
}

export const DateRangeInputs: React.FC<DateRangeInputsProps> = ({
  intermediateState,
  setIntermediateState,
  recreateCompareValue
}) => {
  if (intermediateState?.timeRangeType === TIME_RANGE_TYPE.CUSTOM_LAST) {
    return (
      <DateRangeFilterLastValue
        value={intermediateState.customLast}
        onChange={setIntermediateState}
        recreateCompareValue={recreateCompareValue}
      />
    );
  }

  if (intermediateState?.timeRangeType === TIME_RANGE_TYPE.CUSTOM_SINCE) {
    return (
      <DateRangeTextField
        label={'Since'}
        initValue={
          intermediateState?.customSince?.start || intermediateState.period?.start.toString()
        }
        setDate={(start) => {
          setIntermediateState((prev) => {
            const newTimeRangeType = prev?.timeRangeType;

            return {
              ...prev,
              timeRangeType: newTimeRangeType,
              period: { start, end: today(getLocalTimeZone()) },
              customSince: { start },
              ...recreateCompareValue({
                ...prev,
                period: { start, end: today(getLocalTimeZone()) }
              })
            };
          });
        }}
      />
    );
  }

  return (
    <DateRangeTextFields
      intermediateState={intermediateState}
      setIntermediateState={setIntermediateState}
      recreateCompareValue={recreateCompareValue}
    />
  );
};
