'use client';
import { useCallback, useEffect } from 'react';
import { Controller, useFieldArray, useForm } from 'react-hook-form';
import { PlusIcon, XMarkIcon } from '@heroicons/react/20/solid';
import { FunnelIcon, TrashIcon } from '@heroicons/react/24/outline';
import { Button } from './Button';
import { Dropdown } from './Dropdown';
import { TextInput } from './TextInput';
import MenuFilter from '#/src/components/filters/MenuFilter';
import { pluralize } from '#/src/utils/pluralize';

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
      withChevron={appliedFilters > 0}
      label={
        appliedFilters == 0 ? (
          <>
            Add filter
            <PlusIcon className='h-4 w-4 text-gray-500' />
          </>
        ) : (
          <>
            <FunnelIcon className='shrink-0 mr-1 h-4 w-4 text-gray-400' /> {appliedFilters}{' '}
            <span>{pluralize(appliedFilters, 'filter')} applied</span>
            {/*<XMarkIcon*/}
            {/*  className='ml-1 h-4 w-4 text-gray-500 hover:text-black cursor-pointer absolute z-10 right-0'*/}
            {/*  aria-hidden='true'*/}
            {/*  onClick={(e) => {*/}
            {/*    e.preventDefault();*/}
            {/*    e.stopPropagation();*/}
            {/*    removeValues(e);*/}
            {/*  }}*/}
            {/*/>*/}
          </>
        )
      }
    >
      <form className={'p-2'} onSubmit={save}>
        {getValues('conditions').length ? (
          <table className='mb-4 table-auto w-full'>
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
                          size={'xs'}
                          color={'default'}
                          options={FIELDNAME_OPTIONS}
                          {...field}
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
                          size={'xs'}
                          color={'default'}
                          options={STRING_OPERATORS}
                          {...field}
                        />
                      )}
                    />
                  </td>
                  <td>
                    <TextInput
                      type='text'
                      size={'small'}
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
        ) : null}

        <Button size='sm' weight={'inline'} color='secondary' onClick={addCondition}>
          Add condition
          <PlusIcon className='h-4 w-4 text-gray-500' />
        </Button>

        <div className='flex justify-end items-center gap-3 content-baseline mt-4'>
          <div className='text-sm text-red-500'>{!isValid && 'Some fields are not filled out'}</div>
          <Button color='primary' type='submit' isLoading={isSubmitting}>
            Save
          </Button>
        </div>
      </form>
    </Dropdown>
  );
}
