import {
  BASE_STRING_OPERATORS,
  COMBINE_OPERATORS,
  filedItems,
  NUMBER_OPERATORS,
  STRING_OPERATORS
} from '#/src/components/filters/AdBreakdownFilter/constants';
import { Breakdown } from '#/src/types/Breakdown';
import { Button, classNames, Select } from '#/packages/ui';
import { Controller } from 'react-hook-form';
import { FieldSelect } from '#/src/components/filters/AdBreakdownFilter/FieldSelect';
import { ValueInput } from '#/src/components/filters/AdBreakdownFilter/ValueInput';
import { TrashIcon } from '@heroicons/react/24/outline';
import React from 'react';

export const FilterCondition = (props) => {
  const { modelValue, value, index, control, watch, removeCondition, register } = props;

  const isMetricField = !filedItems.some((item) => item.value === value.fieldName);

  const operatorOptions =
    value.fieldName == Breakdown.FACEBOOK_PAGE_ID
      ? BASE_STRING_OPERATORS
      : isMetricField
        ? NUMBER_OPERATORS
        : STRING_OPERATORS;

  return (
    <div className={'flex input-group items-center gap-x-2'}>
      <div
        className={classNames(
          'shrink-0 text-right',
          watch('conditions').length > 1
            ? watch('operator') === 'OR'
              ? 'w-[46px]'
              : 'w-[56px]'
            : 'w-[48px]'
        )}
      >
        {index === 0 ? (
          <span className={'text-xs font-semibold leading-7 '}>Where</span>
        ) : index === 1 ? (
          <Controller
            name='operator'
            control={control}
            render={({ field }) => (
              <Select
                className='min-w-max'
                color={'tertiary'}
                size={'xs'}
                disabled={index !== 1}
                options={COMBINE_OPERATORS}
                {...field}
              />
            )}
          />
        ) : (
          <div className={'pr-0.5'}>
            <span className={'text-xs font-semibold leading-7 '}>
              {watch('operator').toLowerCase()}
            </span>
          </div>
        )}
      </div>
      <div className={'flex flex-1 items-center'}>
        <Controller
          name={`conditions.${index}.fieldName`}
          rules={{ required: true }}
          control={control}
          render={({ field }) => (
            <FieldSelect
              buttonProps={{
                flex: true,
                side: 'left',
                className: 'min-w-[132px] max-w-[198px] truncate'
              }}
              modelValue={modelValue}
              wFull
              size={'xs'}
              color={'tertiary'}
              {...field}
            />
          )}
        />
        <Controller
          name={`conditions.${index}.operator`}
          control={control}
          rules={{ required: true }}
          render={({ field }) => (
            <Select
              buttonProps={{ flex: true, side: 'right', className: 'w-[132px] shrink-0 -ml-px' }}
              wFull
              size={'xs'}
              color={'tertiary'}
              options={operatorOptions}
              {...field}
            />
          )}
        />
      </div>
      <ValueInput
        size={'xs'}
        index={index}
        rowValue={value}
        modelValue={modelValue}
        control={control}
        register={register}
        className={'w-[132px] shrink-0 grow-0 font-medium'}
      />
      {watch('conditions').length > 1 ? (
        <Button
          size={'xs'}
          weight={'ghost'}
          color={'neutral'}
          noBorder
          icon={TrashIcon}
          onClick={() => removeCondition(index)}
        />
      ) : null}
    </div>
  );
};
