'use client';
import React, { useState } from 'react';
import { PlusIcon, XMarkIcon } from '@heroicons/react/20/solid';
import { FunnelIcon } from '@heroicons/react/24/outline';
import { Button, classNames, Dropdown, DropdownProps } from '#/packages/ui';
import { useAdBreakdownFilters } from './useAdBreakdownFilters';
import { AdBreakdownFilterLabel } from './AdBreakdownFilterLabel';
import { AdBreakdownFilterCondition } from './AdBreakdownFilterCondition';
import type { AdBreakdownSpecs, AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';

export const AdBreakdownFilter: React.FC<
  Omit<DropdownProps, 'children'> & {
    disabled?: boolean;
    modelValue: AdBreakdownSpecs;
    value?: AdBreakdownSpecsFilter;
    onChange: (value?: AdBreakdownSpecsFilter) => void;
  }
> = (props) => {
  const { modelValue, disabled, value, onChange, ...rest } = props;
  const appliedFilters = value?.conditions.length || 0;

  const [isOpen, setIsOpen] = useState(false);

  const {
    isValid,
    isSubmitted,
    isSubmitting,
    watch,
    control,
    addCondition,
    removeCondition,
    applyChanges,
    cancelChanges
  } = useAdBreakdownFilters({
    value,
    onChange: async (...args) => {
      await onChange(...args);
      setIsOpen(false);
    }
  });

  const selectedLabel =
    appliedFilters == 0 ? null : <AdBreakdownFilterLabel modelValue={modelValue} value={value} />;

  const withResetBtn = appliedFilters > 0 && !disabled;

  return (
    <div className={'relative w-fit'}>
      <Dropdown
        size={'sm'}
        color={'tertiary'}
        width={'[32rem]'}
        withChevron={false}
        open={isOpen}
        onOpenChange={(isOpen) => {
          if (!isOpen) {
            cancelChanges();
          }
          setIsOpen(isOpen);
        }}
        tip={appliedFilters === 0 ? null : <FilterTip>{selectedLabel}</FilterTip>}
        ToggleIcon={appliedFilters == 0 ? PlusIcon : undefined}
        icon={appliedFilters > 0 ? FunnelIcon : null}
        iconProps={{ className: 'text-gray-400' }}
        label={appliedFilters === 0 ? 'Add filter' : selectedLabel}
        {...rest}
        buttonProps={{
          ...rest.buttonProps,
          isStatic: disabled,
          className: classNames(withResetBtn ? 'pr-[26px]' : '', rest.buttonProps?.className)
        }}
      >
        <form className='flex flex-col p-4 gap-y-4' onSubmit={applyChanges}>
          <div className={'flex flex-col gap-y-3'}>
            {(watch('conditions') as AdBreakdownSpecsFilter['conditions']).map(
              (it, index: number) => (
                <AdBreakdownFilterCondition
                  key={[it.propertyName, it.operator, index].join('')}
                  index={index}
                  value={it}
                  watch={watch}
                  control={control}
                  modelValue={modelValue}
                  removeCondition={removeCondition}
                />
              )
            )}
          </div>

          <div className='flex justify-between items-center gap-3 content-baseline'>
            <Button
              size='xs'
              weight={'ghost'}
              color='neutral'
              onClick={addCondition}
              icon={PlusIcon}
            >
              Add condition
            </Button>
            <div className={'flex gap-x-2 items-center'}>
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
      {withResetBtn ? (
        <Button
          plain
          size={'sm'}
          color={'neutral'}
          weight={'inline'}
          tip={'Remove filter'}
          className={
            'absolute top-1/2 -right-1 -translate-x-1/2 -translate-y-1/2 text-gray-500 hover:text-black'
          }
          icon={XMarkIcon}
          onClick={() => onChange()}
        />
      ) : null}
    </div>
  );
};

const FilterTip: React.FC<{ children: React.ReactNode }> = (props) => {
  return (
    <div className={'flex flex-col gap-y-1'}>
      <span className={'text-white text-sm font-semibold'}>Filter by</span>
      <div className={'block bg-accent-8/[.05] rounded border border-accent-7/20 px-1.5 py-1 mt-1'}>
        <span className={'font-mono text-xs text-accent-8'}>{props.children}</span>
      </div>
    </div>
  );
};
