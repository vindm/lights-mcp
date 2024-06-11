import { PlusIcon } from '@heroicons/react/20/solid';
import React, { useCallback, useEffect } from 'react';
import { Button } from '#/packages/ui';
import { AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';
import { AdsAccount } from '#/src/types/AdsAccount';
import { AdBreakdownFilterCondition } from './AdBreakdownFilterCondition';
import { useAdBreakdownFilters } from './useAdBreakdownFilters';

export const AdBreakdownFilterForm: React.FC<{
  value?: AdBreakdownSpecsFilter;
  adsAccountId?: AdsAccount['adsAccountId'];
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  setIsSubOpen: (isOpen: boolean) => void;
  onChange: (value: AdBreakdownSpecsFilter) => void;
}> = (props) => {
  const { value, adsAccountId, isOpen, setIsOpen, setIsSubOpen, onChange } = props;

  const {
    isValid,
    isSubmitted,
    isSubmitting,
    watch,
    control,
    addCondition,
    removeCondition,
    cancelChanges,
    applyChanges
  } = useAdBreakdownFilters({
    adsAccountId,
    value,
    onChange: useCallback(
      (value) => {
        onChange(value);
        setIsOpen(false);
      },
      [onChange]
    )
  });

  useEffect(() => {
    if (!isOpen) {
      cancelChanges();
    }
  }, [isOpen]);

  return (
    <form className='flex flex-col p-4 gap-y-4' onSubmit={applyChanges}>
      <div className={'flex flex-col gap-y-3'}>
        {watch('conditions').map((it, index: number) => {
          return (
            <AdBreakdownFilterCondition
              key={[it.propertyName, it.operator, index].join('')}
              index={index}
              value={it.propertyName}
              watch={watch}
              control={control}
              adsAccountId={adsAccountId}
              removeCondition={removeCondition}
              onSubOpenChange={setIsSubOpen}
            />
          );
        })}
      </div>

      <div className='flex justify-between items-center gap-3 content-baseline'>
        <Button size='xs' weight={'ghost'} color='neutral' onClick={addCondition} icon={PlusIcon}>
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
  );
};
