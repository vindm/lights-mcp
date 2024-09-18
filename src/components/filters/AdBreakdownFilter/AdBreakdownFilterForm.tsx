import { PlusIcon } from '@heroicons/react/20/solid';
import React, { useCallback, useEffect } from 'react';
import { FieldErrors } from 'react-hook-form';
import { Button } from '#/packages/ui';
import { AdBreakdownSpecs, AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';
import { AdsAccount } from '#/src/types/AdsAccount';
import { AdBreakdownFilterCondition } from './AdBreakdownFilterCondition';
import { useAdBreakdownFilters } from './useAdBreakdownFilters';

export const AdBreakdownFilterForm: React.FC<{
  value?: AdBreakdownSpecsFilter;
  adsAccountId?: AdsAccount['adsAccountId'];
  specs: AdBreakdownSpecs;
  isOpen: boolean;
  contentItemId: string;
  setIsOpen: (isOpen: boolean) => void;
  setIsSubOpen: (isOpen: boolean) => void;
  onChange: (value: AdBreakdownSpecsFilter) => void;
}> = (props) => {
  const { value, adsAccountId, isOpen, setIsOpen, setIsSubOpen, onChange, specs, contentItemId } =
    props;

  const {
    isValid,
    isSubmitted,
    isSubmitting,
    watch,
    control,
    addCondition,
    removeCondition,
    cancelChanges,
    applyChanges,
    errors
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
    <form
      className='flex flex-col p-4 gap-y-4'
      onSubmit={applyChanges}
      data-testid='adbreakdown-filter-form'
    >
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
              specs={specs}
              contentItemId={contentItemId}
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
            {!isValid && isSubmitted ? <ErrorMessages errors={errors} /> : null}
          </div>
        </div>
      </div>
    </form>
  );
};

// This can be extended for other errors.
const ErrorMessages: React.FC<{ errors: FieldErrors<AdBreakdownSpecsFilter> }> = ({ errors }) => {
  // If errors is an empty object, return null
  if (!Object.keys(errors).length) {
    return null;
  }

  return (
    <ul className={'flex flex-col gap-y-2'}>
      {errors.conditions
        ? // @ts-expect-error - TS doesn't know that errors is a FieldErrors object
          errors.conditions?.map((condition: any, idx) => {
            if (!condition) {
              return null;
            }

            return (
              <li key={idx} className='text-xs text-red-500'>
                {`Condition ${idx + 1}: `}
                {condition.value?.message}
              </li>
            );
          })
        : null}
    </ul>
  );
};
