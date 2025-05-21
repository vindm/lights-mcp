import { CUSTOM_LAST_UNIT } from '#/packages/model/types/CustomLastUnitType';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { Select, TextInput } from '#/packages/ui';
import { createPeriod } from '#/src/utils/date/createPeriod';
import { CUSTOM_LAST_UNIT_LABELS } from './consts';
import { DateRangeFilterCompareValue, DateRangeFilterValue } from './types';

export const DateRangeFilterLastValue: React.FC<{
  value?: {
    n: number;
    unit: CUSTOM_LAST_UNIT;
  };
  onChange: React.Dispatch<
    React.SetStateAction<
      DateRangeFilterValue & {
        compareValue?: DateRangeFilterCompareValue | null;
      }
    >
  >;
  recreateCompareValue: (prev: any) => any;
}> = ({ value = { n: 3, unit: CUSTOM_LAST_UNIT.DAY }, onChange, recreateCompareValue }) => {
  return (
    <div className='flex items-center gap-2'>
      <span className='text-gray-750 text-xs font-medium'>Last</span>
      <TextInput
        type='number'
        size={'small'}
        inputClassName={'text-xs'}
        placeholder={'#'}
        className={'w-2/5'}
        max={366}
        min={1}
        value={value?.n}
        onChange={(event) => {
          const inputValue = event.target.value;
          const numericValue = inputValue === '' ? '' : Number(inputValue);

          onChange((prevValue) => ({
            ...prevValue,
            period: createPeriod(null, TIME_RANGE_TYPE.CUSTOM_LAST, {
              customLast: {
                ...prevValue?.customLast,
                n: numericValue
              }
            }),
            customLast: {
              ...prevValue?.customLast,
              n: numericValue
            },
            ...recreateCompareValue({
              ...prevValue,
              period: createPeriod(null, TIME_RANGE_TYPE.CUSTOM_LAST, {
                customLast: {
                  unit: prevValue?.customLast?.unit,
                  n: numericValue
                }
              })
            })
          }));
        }}
      />
      <Select
        containerClassName={'w-3/5'}
        buttonClassName='py-[5px] px-2 border border-neutral-300 hover:border-neutral-400 text-gray-750 text-xs w-full'
        onChange={(v) => {
          onChange((prevValue) => {
            return {
              ...prevValue,
              period: createPeriod(null, TIME_RANGE_TYPE.CUSTOM_LAST, {
                customLast: {
                  ...prevValue?.customLast,
                  unit: v as CUSTOM_LAST_UNIT
                }
              }),
              customLast: {
                ...prevValue?.customLast,
                unit: v as CUSTOM_LAST_UNIT
              },
              ...recreateCompareValue({
                ...prevValue,
                period: createPeriod(null, TIME_RANGE_TYPE.CUSTOM_LAST, {
                  customLast: {
                    ...prevValue?.customLast,
                    unit: v as CUSTOM_LAST_UNIT
                  }
                })
              })
            };
          });
        }}
        options={[
          {
            label: CUSTOM_LAST_UNIT_LABELS[CUSTOM_LAST_UNIT.DAY],
            value: CUSTOM_LAST_UNIT.DAY
          },
          {
            label: CUSTOM_LAST_UNIT_LABELS[CUSTOM_LAST_UNIT.WEEK],
            value: CUSTOM_LAST_UNIT.WEEK
          },
          {
            label: CUSTOM_LAST_UNIT_LABELS[CUSTOM_LAST_UNIT.MONTH],
            value: CUSTOM_LAST_UNIT.MONTH
          }
        ]}
        useButtonWidth={true}
        value={value?.unit}
      />
    </div>
  );
};
