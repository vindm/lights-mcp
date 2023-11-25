'use client';
import { useCallback } from 'react';
import { Controller, useFieldArray, useForm } from 'react-hook-form';
import { PlusIcon } from '@heroicons/react/20/solid';
import { FunnelIcon, TrashIcon, XMarkIcon } from '@heroicons/react/24/outline';
import Button from './Button';
import { Dropdown } from './Dropdown';
import MenuFilter from '#/src/components/filters/MenuFilter';

const FIELDNAME_OPTIONS = [
  { label: 'Ad name', value: 'adName' },
  { label: 'Ad id', value: 'adId' },
  { label: 'Adset name', value: 'adsetName' },
  { label: 'Adset id', value: 'adsetId' },
  { label: 'Campaign name', value: 'campaignName' },
  { label: 'Campaign id', value: 'campaignId' }
];

const STRING_OPERATORS = [
  { label: 'equals', value: 'EQUALS' },
  { label: 'not equals', value: 'NOT_EQUALS' },
  { label: 'contains', value: 'CONTAINS' },
  { label: 'not contains', value: 'NOT_CONTAINS' }
];

const defaultValue = {
  operator: 'AND',
  conditions: []
};

export default function AdBreakdownFilterButton(props) {
  const {
    control,
    register,
    reset,
    getValues,
    handleSubmit,
    formState: { isValid, isSubmitting }
  } = useForm({
    defaultValues: {
      ...defaultValue,
      ...(props.value && props.value[0])
    }
  });
  const { append, prepend, remove } = useFieldArray({
    control, // control props comes from useForm (optional: if you are using FormContext)
    name: 'conditions' // unique name for your Field Array
  });

  function firstColumn(index: number) {
    if (index == 0) {
      return 'Where';
    }
    if (index == 1) {
      const options = [
        { label: 'and', value: 'AND' },
        { label: 'or', value: 'OR' }
      ];
      return (
        <Controller
          name='operator'
          control={control}
          render={({ field }) => (
            <MenuFilter color={'default'} size={'xs'} options={options} {...field} />
          )}
        />
      );
    } else {
      return getValues('operator').toLowerCase();
    }
  }

  const addCondition = useCallback(() => {
    append({});
  }, []);

  const removeCondition = useCallback((index) => {
    remove(index);
  }, []);

  const save = useCallback(
    handleSubmit((form) => {
      props.onChange([form]);
    }),
    [handleSubmit]
  );

  const removeValues = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    reset(defaultValue);
    props.onChange([{ ...defaultValue }]);
  }, []);

  const filterArray = Array.isArray(props.value) ? props.value : [props.value];
  const appliedFilters = ((filterArray || []).map((it: any) => it.conditions) || []).flat().length;

  return (
    <Dropdown
      size={'sm'}
      color={'tertiary'}
      width={'[32rem]'}
      label={
        appliedFilters == 0 ? (
          <>
            Add filter
            <PlusIcon className='h-4 w-4 text-gray-500' />
          </>
        ) : (
          <>
            {appliedFilters == 1 && (
              <>
                <FunnelIcon className='-mr-1 h-4 w-4 text-gray-400' /> {appliedFilters} filter
                applied
              </>
            )}
            {appliedFilters > 1 && (
              <>
                <FunnelIcon className='-mr-1 h-4 w-4 text-gray-400' /> {appliedFilters} filters
                applied
              </>
            )}
            <XMarkIcon
              className='-mr-1 h-5 w-5 text-gray-400 cursor-pointer'
              aria-hidden='true'
              onClick={removeValues}
            />
          </>
        )
      }
    >
      <form onSubmit={save}>
        <table className='my-2 table-auto w-full'>
          <tbody>
            {getValues('conditions').map((it, index) => (
              <tr key={it.key}>
                <td className='text-xs p-2'>{firstColumn(index)}</td>
                <td>
                  <Controller
                    name={`conditions.${index}.fieldName`}
                    rules={{ required: true }}
                    control={control}
                    render={({ field }) => (
                      <MenuFilter
                        wFull
                        size={'xs'}
                        color={'default'}
                        options={FIELDNAME_OPTIONS}
                        {...field}
                        className='w-full'
                      />
                    )}
                  />
                </td>
                <td>
                  <Controller
                    name={`conditions.${index}.operator`}
                    control={control}
                    rules={{ required: true }}
                    render={({ field }) => (
                      <MenuFilter
                        wFull
                        size={'xs'}
                        color={'default'}
                        options={STRING_OPERATORS}
                        {...field}
                      />
                    )}
                  />
                </td>
                <td>
                  <input
                    type='text'
                    {...register(`conditions.${index}.value`)}
                    className='block text-xs border-0 bg-transparent py-1 px-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 '
                  />
                </td>
                <td>
                  <TrashIcon
                    className='w-4 h-4 mx-1 cursor-pointer'
                    onClick={() => removeCondition(index)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <Button className={'mx-2'} size='sm' color='secondary' onClick={addCondition}>
          Add condition
          <PlusIcon className='h-4 w-4 text-gray-500' />
        </Button>

        <div className='flex justify-end items-center gap-3 content-baseline m-2 mt-4'>
          <div className='text-sm text-red-500'>{!isValid && 'Some fields are not filled out'}</div>
          <Button color='primary' type='submit' isLoading={isSubmitting}>
            Save
          </Button>
        </div>
      </form>
    </Dropdown>
  );
}
