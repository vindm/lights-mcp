'use client';

import { CalendarIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { COMPARE_RANGE_TYPE, TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { Dropdown, RangeCalendar } from '#/packages/ui';
import { DataRangePresets } from '#/src/components/filters/date-range/DataRangePresets';
import { DateRangeLabel } from '#/src/components/filters/date-range/DateRangeLabel';
import { createPeriod } from '#/src/utils/date/createPeriod';
import { DateRangeFilterFooter } from './DateRangeFilterFooter';
import { DateRangeInputs } from './DateRangeInputs';
import { DateRangeTextField } from './DateRangeTextField';
import { DateRangeFilterProps } from './types';
import { useDateRangeFilterState } from './useDateRangeFilterState';

const DateRangeFilter: React.FC<DateRangeFilterProps> = ({
  minAvailableDate,
  value,
  size,
  onChange,
  disabled,
  isStatic,
  buttonProps,
  compareValue
}) => {
  const {
    recreateCompareValue,
    setIntermediateState,
    intermediateState,
    state,
    startFieldProps,
    endFieldProps,
    compareDateRangePicker,
    resetChanges,
    applyChanges,
    rangeCalendarRef,
    rangeCalendarState,
    rangeCalendarProps,
    prevButtonProps,
    nextButtonProps,
    title
  } = useDateRangeFilterState({ value, onChange, compareValue, minAvailableDate });

  const compareModeEnabled = Boolean(intermediateState?.compareValue?.timeRangeType);

  return (
    <Dropdown
      withChevron
      size={size}
      color={'white'}
      weight='outline'
      open={state.isOpen}
      disabled={disabled}
      isStatic={isStatic}
      buttonProps={{ 'data-testid': 'date-picker-dropdown', ...buttonProps }}
      icon={CalendarIcon}
      label={
        <DateRangeLabel
          start={startFieldProps}
          end={endFieldProps}
          compareStart={compareDateRangePicker.startFieldProps}
          compareEnd={compareDateRangePicker.endFieldProps}
          isActive={state.isOpen}
          timeRangeType={intermediateState?.timeRangeType}
          customSince={intermediateState?.customSince}
          customLast={intermediateState?.customLast}
        />
      }
      onOpenChange={(isOpen) => {
        if (isOpen) {
          state.open();
        } else {
          resetChanges();
          state.close();
        }
      }}
    >
      {state.isOpen ? (
        <div>
          <div className='flex p-4 pb-0 items-stretch relative'>
            <DataRangePresets
              value={intermediateState?.timeRangeType}
              onChange={(v: TIME_RANGE_TYPE) => {
                const newPeriod = createPeriod(null, v, {
                  customLast: intermediateState?.customLast,
                  customSince: intermediateState?.customSince
                });

                setIntermediateState((state) => {
                  const newValue = {
                    ...state,
                    period: v === TIME_RANGE_TYPE.CUSTOM ? state?.period || newPeriod : newPeriod,
                    timeRangeType: v,
                    ...recreateCompareValue({
                      ...state,
                      period: v === TIME_RANGE_TYPE.CUSTOM ? state?.period || newPeriod : newPeriod
                    })
                  };

                  return newValue;
                });
              }}
            />

            <div className='flex flex-col max-w-[252px] gap-3 ml-36'>
              <DateRangeInputs
                intermediateState={intermediateState}
                setIntermediateState={setIntermediateState}
                recreateCompareValue={recreateCompareValue}
              />

              {compareModeEnabled ? (
                <div
                  data-userflow-id={'compare-date-range-inputs'}
                  className='flex flex-col gap-3 border-gray-200 border-t pt-4 mt-1'
                >
                  <span className='text-gray-750 text-xs font-medium'>Compare</span>
                  <div className='flex items-center gap-4'>
                    <DateRangeTextField
                      label={'Start'}
                      initValue={intermediateState?.compareValue?.period?.start.toString()}
                      disabled
                    />
                    <DateRangeTextField
                      label={'End'}
                      initValue={intermediateState?.compareValue?.period?.end.toString()}
                      disabled
                    />
                  </div>
                </div>
              ) : null}

              <RangeCalendar
                rangeCalendarRef={rangeCalendarRef}
                rangeCalendarState={rangeCalendarState}
                rangeCalendarProps={rangeCalendarProps}
                prevButtonProps={prevButtonProps}
                nextButtonProps={nextButtonProps}
                title={title}
                timeRangeType={intermediateState?.timeRangeType}
                disableRange={intermediateState?.timeRangeType === TIME_RANGE_TYPE.CUSTOM_SINCE}
                minAvailableDate={minAvailableDate}
                compareStart={
                  intermediateState?.compareValue?.timeRangeType ===
                  COMPARE_RANGE_TYPE.PREVIOUS_PERIOD
                    ? compareDateRangePicker.startFieldProps
                    : undefined
                }
                compareEnd={
                  intermediateState?.compareValue?.timeRangeType ===
                  COMPARE_RANGE_TYPE.PREVIOUS_PERIOD
                    ? compareDateRangePicker.endFieldProps
                    : undefined
                }
              />
            </div>
          </div>

          <DateRangeFilterFooter
            compareModeEnabled={compareModeEnabled}
            setIntermediateState={setIntermediateState}
            resetChanges={resetChanges}
            applyChanges={applyChanges}
            onClose={() => state.close()}
            isDisabled={Boolean(
              intermediateState?.period &&
                intermediateState?.period?.end < intermediateState?.period?.start
            )}
          />
        </div>
      ) : null}
    </Dropdown>
  );
};

export default DateRangeFilter;
