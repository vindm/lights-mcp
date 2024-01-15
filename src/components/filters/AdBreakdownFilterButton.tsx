'use client';
import React, { useCallback } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { PlusIcon } from '@heroicons/react/20/solid';
import { FunnelIcon } from '@heroicons/react/24/outline';
import { Button, Dropdown, pluralize } from '#/packages/ui';
import { BASE_STRING_OPERATORS, defaultValue, filedItems } from './AdBreakdownFilter/constants';
import { FilterCondition } from './AdBreakdownFilter/FilterCondition';

export default function AdBreakdownFilterButton(props) {
  const { modelValue, disabled, value, onChange } = props;

  const filterArray = Array.isArray(value) ? value : [value];
  const appliedFilters = ((filterArray || []).map((it: any) => it.conditions) || []).flat().length;

  const {
    control,
    register,
    reset,
    watch,
    getValues,
    handleSubmit,
    formState: { isValid, isSubmitting, isSubmitted }
  } = useForm({
    defaultValues: {
      ...defaultValue,
      ...filterArray[0]
    }
  });

  const { append, prepend, remove } = useFieldArray({
    control, // control props comes from useForm (optional: if you are using FormContext)
    name: 'conditions' // unique name for your Field Array
  });

  const addCondition = useCallback(() => {
    const fields = watch('conditions');
    const lastField = fields[fields.length - 1];

    append({
      fieldName: lastField?.fieldName || filedItems[0].value,
      operator: lastField?.operator || BASE_STRING_OPERATORS[0].value
    });
  }, []);

  const removeCondition = useCallback((index) => {
    remove(index);
  }, []);

  const save = useCallback(
    handleSubmit((form) => {
      onChange([form]);
    }),
    [handleSubmit]
  );

  const removeValues = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    reset(defaultValue);
    onChange([{ ...defaultValue }]);
  }, []);

  return (
    <Dropdown
      size={'sm'}
      color={'tertiary'}
      disabled={disabled}
      width={'[32rem]'}
      withChevron={appliedFilters > 0}
      onOpenChange={(isOpen) => {
        if (isOpen && !watch('conditions').length) {
          addCondition();
        }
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
      <form className='flex flex-col p-4 gap-y-4' onSubmit={save}>
        <div className={'flex flex-col gap-y-3 mb-4'}>
          {watch('conditions').length
            ? watch('conditions').map((it: any, index: number) => (
                <FilterCondition
                  key={index}
                  value={it}
                  index={index}
                  control={control}
                  watch={watch}
                  modelValue={modelValue}
                  removeCondition={removeCondition}
                  register={register}
                />
              ))
            : null}
        </div>

        <div className='flex justify-between items-center gap-3 content-baseline'>
          <Button size='xs' weight={'ghost'} color='neutral' onClick={addCondition} icon={PlusIcon}>
            Add condition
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
      </form>
    </Dropdown>
  );
}
