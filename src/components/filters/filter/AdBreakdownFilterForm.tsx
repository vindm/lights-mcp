import { PlusIcon } from '@heroicons/react/20/solid';
import React, { memo, useCallback, useEffect } from 'react';
import { FieldError, FieldErrors } from 'react-hook-form';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { AdBreakdownSpecsFilter } from '#/packages/model/types/AdBreakdownModel';
import { Button, classNames } from '#/packages/ui';
import { AdBreakdownFilterCondition } from './AdBreakdownFilterCondition';
import { useAdBreakdownFilters } from './useAdBreakdownFilters';

export const AdBreakdownFilterForm: React.FC<{
  value?: AdBreakdownSpecsFilter;
  adsAccountsIds?: AdsAccount['id'][];
  isOpen: boolean;
  contentItemId?: string;
  setIsOpen: (isOpen: boolean) => void;
  setIsSubOpen: (isOpen: boolean) => void;
  onChange?: (value: AdBreakdownSpecsFilter) => void;
  className?: string;
  allowRemoveLastCondition?: boolean;
  customDefaultValue?: AdBreakdownSpecsFilter;
}> = memo((props) => {
  const {
    value,
    adsAccountsIds,
    isOpen,
    setIsOpen,
    setIsSubOpen,
    onChange,
    contentItemId,
    className,
    allowRemoveLastCondition,
    customDefaultValue
  } = props;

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
    resetField,
    errors
  } = useAdBreakdownFilters({
    adsAccountsIds,
    value,
    customDefaultValue,
    onChange: useCallback(
      (value) => {
        onChange?.(value);
        setIsOpen(false);
      },
      [onChange, setIsOpen]
    )
  });

  useEffect(() => {
    if (!isOpen) {
      cancelChanges();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  return (
    <form
      className={classNames('flex flex-col p-4 gap-y-4', className)}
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
              adsAccountIds={adsAccountsIds}
              contentItemId={contentItemId}
              resetField={resetField}
              removeCondition={removeCondition}
              onSubOpenChange={setIsSubOpen}
              allowRemoveLastCondition={allowRemoveLastCondition}
            />
          );
        })}
      </div>

      <div className='flex justify-between items-center gap-3 content-baseline'>
        <Button size='xs' weight={'ghost'} color='white' onClick={addCondition} icon={PlusIcon}>
          Add condition
        </Button>
        <div className={'flex gap-x-2 items-center'}>
          <div className={'flex flex-col items-end gap-y-2'}>
            <Button color='primary' type='submit' isLoading={isSubmitting}>
              Apply
            </Button>
            {!isValid && isSubmitted ? <ErrorMessages errors={errors} /> : null}
          </div>
        </div>
      </div>
    </form>
  );
});

// This can be extended for other errors.
const ErrorMessages: React.FC<{ errors: FieldErrors<AdBreakdownSpecsFilter> }> = ({ errors }) => {
  // If errors is an empty object, return null
  if (!Object.keys(errors).length) {
    return null;
  }

  return (
    <ul className={'flex flex-col gap-y-2'}>
      {errors.conditions
        ? (errors.conditions as Array<{ value?: FieldError } | undefined>)?.map(
            (condition, idx) => {
              if (!condition) {
                return null;
              }

              return (
                <li key={idx} className='text-xs text-red-500'>
                  {`Condition ${idx + 1}: `}
                  {condition.value?.message}
                </li>
              );
            }
          )
        : null}
    </ul>
  );
};
