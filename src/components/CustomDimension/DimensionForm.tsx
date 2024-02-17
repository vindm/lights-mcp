import React, { forwardRef, useCallback } from 'react';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { Controller, FieldValues, useFieldArray, useForm } from 'react-hook-form';
import { usePostCustomBreakdown } from '#/src/queries/useCustomDimensionsQuery';
import { Button, Dropdown, DropdownMenu, FormField, Select, TextInput } from '#/packages/ui';
import { ExclamationCircleIcon, PlusIcon } from '@heroicons/react/20/solid';
import { DimensionValueDefinition } from '#/src/components/CustomDimension/DimensionValue/DimensionValueDefinition';
import { DimensionValueExtraction } from '#/src/components/CustomDimension/DimensionValue/DimensionValueExtraction';

enum BreakdownType {
  GROUP_EXPRESSION = 'GROUP_EXPRESSION',
  EXTRACT_EXPRESSION = 'EXTRACT_EXPRESSION'
}

export const DimensionForm: React.FC<{
  value?: any;
  onSubmit: (form: FieldValues) => Promise<any>;
  mode?: 'create' | 'edit';
}> = (props) => {
  const { value, onSubmit, mode = 'create' } = props;

  const defaultExpression = {
    rules: [
      {
        // adAccountId: workspace?.adsAccount?.[0]?.id
      }
    ]
  };

  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting }
  } = useForm({
    values: value,
    defaultValues: {
      name: '',
      description: '',
      breakdownType: BreakdownType.GROUP_EXPRESSION,
      expressions: [defaultExpression, defaultExpression]
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'expressions'
  });

  const watchType = watch('breakdownType');

  return (
    <form
      key='custom-breakdown'
      className={'flex flex-col gap-y-4 mt-4'}
      onSubmit={handleSubmit(onSubmit)}
    >
      <FormField label={'Name'} id={'name'} errors={[errors.name && 'Please type in a name']}>
        <div className={'relative'}>
          <TextInput
            id='name'
            size='small'
            placeholder='E.g. Unique Selling Point'
            invalid={Boolean(errors.name)}
            disabled={mode === 'edit'}
            {...register('name', { required: true })}
          />
          {errors.name && (
            <div className='pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3'>
              <ExclamationCircleIcon className='h-5 w-5 text-red-500' aria-hidden='true' />
            </div>
          )}
        </div>
      </FormField>
      <FormField label={'Description'} id={'description'} errors={[]}>
        <div className={'relative'}>
          <TextInput
            size='small'
            id='description'
            placeholder='E.g. USP in Facebook ads'
            invalid={Boolean(errors.description)}
            {...register('description', { required: false })}
          />
        </div>
      </FormField>

      <div className={'relative mt-4 flex items-center justify-between'}>
        <Controller
          name='breakdownType'
          control={control}
          render={({ field }) => (
            <Select
              color={'neutral'}
              options={[
                { label: 'Define dimension values', value: BreakdownType.GROUP_EXPRESSION },
                { label: 'Extract dimension values', value: BreakdownType.EXTRACT_EXPRESSION }
              ]}
              value={field.value}
              onChange={(value) => {
                field.onChange(value);
                setValue('expressions', [defaultExpression]);
              }}
            />
          )}
        />

        <Button
          color={'tertiary'}
          icon={PlusIcon}
          onClick={() => append(defaultExpression)}
          className={'pr-4 pl-3'}
        >
          Add value
        </Button>
      </div>

      <div className={'flex flex-col gap-y-4'}>
        {fields.map((field, index) => {
          if (watchType === BreakdownType.GROUP_EXPRESSION) {
            return (
              <DimensionValueDefinition
                index={index}
                control={control}
                errors={errors}
                register={register}
                watch={watch}
                remove={() => remove(index)}
              />
            );
          } else {
            return (
              <DimensionValueExtraction
                index={index}
                control={control}
                errors={errors}
                register={register}
                watch={watch}
                remove={() => remove(index)}
              />
            );
          }
        })}
      </div>

      {fields.length > 2 ? (
        <Button
          color={'neutral'}
          size='lg'
          weight='outline'
          wFull
          className={'bg-gray-50 text-gray-600'}
          onClick={() => append(defaultExpression)}
          icon={PlusIcon}
        >
          Add value
        </Button>
      ) : null}

      <div className={'flex justify-end mt-4'}>
        <Button
          type='submit'
          size='lg'
          flex={true}
          justify={'center'}
          color='secondary'
          isLoading={isSubmitting}
          className={'mt-2'}
        >
          {mode === 'create' && (isSubmitting ? 'Creating...' : 'Create dimension')}
          {mode === 'edit' && (isSubmitting ? 'Saving...' : 'Save dimension')}
        </Button>
      </div>
    </form>
  );
};
