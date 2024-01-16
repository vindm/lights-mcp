'use client';
import React from 'react';
import { PlusIcon } from '@heroicons/react/20/solid';
import { FunnelIcon } from '@heroicons/react/24/outline';
import { Button, Dropdown, pluralize } from '#/packages/ui';
import { useAdBreakdownFilters } from './useAdBreakdownFilters';
import { AdBreakdownFilterCondition } from './AdBreakdownFilterCondition';
import { AdBreakdownModelValue } from '#/src/hooks/AdBreakdownModel';

export default function AdBreakdownFilter(props: {
  modelValue: AdBreakdownModelValue;
  disabled?: boolean;
  value: any;
  onChange: (values: any[]) => void;
}) {
  const { modelValue, disabled, value, onChange } = props;

  const filterArray = Array.isArray(value) ? value : [value];
  const appliedFilters = ((filterArray || []).map((it: any) => it.conditions) || []).flat().length;

  const {
    isValid,
    isSubmitted,
    isSubmitting,
    watch,
    control,
    addCondition,
    removeCondition,
    applyChanges,
    cancelChanges,
    onShow
  } = useAdBreakdownFilters({
    value,
    onChange
  });

  return (
    <Dropdown
      size={'sm'}
      color={'tertiary'}
      disabled={disabled}
      width={'[32rem]'}
      withChevron={appliedFilters > 0}
      onOpenChange={(isOpen) => {
        isOpen && onShow();
      }}
      ToggleIcon={appliedFilters == 0 ? PlusIcon : undefined}
      icon={appliedFilters > 0 ? FunnelIcon : null}
      iconProps={{ className: 'text-gray-400' }}
      label={
        appliedFilters == 0 ? (
          <>Add filter</>
        ) : (
          <span>
            {appliedFilters} {pluralize(appliedFilters, 'filter')} applied
          </span>
        )
      }
    >
      <form className='flex flex-col p-4 gap-y-4' onSubmit={applyChanges}>
        <div className={'flex flex-col gap-y-3'}>
          {watch('conditions').map((it: any, index: number) => (
            <AdBreakdownFilterCondition
              key={index}
              index={index}
              value={it}
              watch={watch}
              control={control}
              modelValue={modelValue}
              removeCondition={removeCondition}
            />
          ))}
        </div>

        <div className='flex justify-between items-center gap-3 content-baseline'>
          <Button size='xs' weight={'ghost'} color='neutral' onClick={addCondition} icon={PlusIcon}>
            Add condition
          </Button>
          <div className={'flex gap-x-2 items-center'}>
            <Button color='secondary' weight={'outline'} onClick={() => cancelChanges()}>
              Cancel
            </Button>
            <div className={'flex flex-col items-end gap-y-2'}>
              <Button color='secondary' type='submit' isLoading={isSubmitting}>
                Apply
              </Button>
              {!isValid && isSubmitted ? (
                <div className='text-sm text-red-500'>Some fields are not filled out</div>
              ) : null}
            </div>
          </div>
        </div>
      </form>
    </Dropdown>
  );
}
