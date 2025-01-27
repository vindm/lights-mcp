import { ExclamationCircleIcon, PlusIcon } from '@heroicons/react/20/solid';
import React from 'react';
import { Controller, FieldValues, useFieldArray, useForm } from 'react-hook-form';
import { Button, FormField, Select, TextInput } from '#/packages/ui';
import { LOGICAL_OPERATOR } from '#/src/components/filters/AdBreakdownFilter/enums';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import {
  CustomDimension,
  CustomDimensionType,
  DimensionFilterExpression,
  DimensionSqlExpression
} from '#/src/types/CustomDimension';
import { DimensionValueDefinition } from './DimensionValue/DimensionValueDefinition';
import { DimensionValueExtraction } from './DimensionValue/DimensionValueExtraction';

export type DimensionFormProps = {
  value?: Partial<CustomDimension>;
  onSubmit: (form: FieldValues) => Promise<CustomDimension>;
  mode?: 'create' | 'edit';
  referenceValue?: string;
  invalidNames?: string[];
  dimensions?: CustomDimension[];
};

const valueErrors = {
  required: 'Please type in a name',
  unique: 'Name must be unique'
};

export const DimensionForm: React.FC<DimensionFormProps> = (props) => {
  const { value, onSubmit, mode = 'create', referenceValue, invalidNames } = props;

  const [workspace] = useWorkspace();

  const defaultSqlExpression = {
    expression: '',
    rule: {
      adAccountIds: [workspace?.adsAccount?.[0]?.id].filter(Boolean),
      operator: LOGICAL_OPERATOR.AND
    }
  } as DimensionSqlExpression;

  const defaultFilterExpression = {
    groupName: '',
    rules: [
      {
        adAccountIds: [workspace?.adsAccount?.[0]?.id].filter(Boolean)
      }
    ]
  } as DimensionFilterExpression;

  const {
    register,
    resetField,
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting, isDirty }
  } = useForm<Partial<CustomDimension>>({
    values: value,
    defaultValues: {
      name: '',
      description: '',
      breakdownType: CustomDimensionType.GROUP_EXPRESSION,
      expressions: value?.expressions?.length ? value.expressions : [defaultFilterExpression]
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'expressions'
  });

  const watchType = watch('breakdownType');
  const watchExpressions = watch('expressions');

  const getDefaultExpression = (breakdownType = watchType) =>
    breakdownType === CustomDimensionType.GROUP_EXPRESSION
      ? defaultFilterExpression
      : defaultSqlExpression;

  return (
    <form
      key='custom-breakdown'
      className={'flex flex-col gap-y-4 mt-2'}
      onSubmit={handleSubmit(onSubmit)}
    >
      <FormField
        label={'Name'}
        id={'name'}
        errors={errors.name ? [valueErrors[errors.name?.type as keyof typeof valueErrors]] : []}
      >
        <div className={'relative'}>
          <TextInput
            id='name'
            size='small'
            placeholder='E.g. Unique Selling Point'
            invalid={Boolean(errors.name)}
            disabled={mode === 'edit'}
            {...register('name', {
              required: true,
              validate: {
                unique: (fieldValue) =>
                  !invalidNames || !invalidNames.includes(fieldValue?.toLowerCase().trim() || '')
              }
            })}
          />
          {errors.name && (
            <div className='pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3'>
              <ExclamationCircleIcon className='h-5 w-5 text-red-500' aria-hidden='true' />
            </div>
          )}
        </div>
      </FormField>
      <FormField label={'Description'} id={'description'} errors={[]}>
        <TextInput
          size='small'
          id='description'
          placeholder='E.g. USP in Facebook ads'
          invalid={Boolean(errors.description)}
          {...register('description', { required: false })}
        />
      </FormField>

      <div className={'relative mt-4 flex items-center justify-between'}>
        <Controller
          name='breakdownType'
          control={control}
          render={({ field }) => (
            <Select
              color={'neutral'}
              buttonProps={{ noBorder: true }}
              options={[
                { label: 'Define dimension values', value: CustomDimensionType.GROUP_EXPRESSION },
                { label: 'Extract dimension values', value: CustomDimensionType.EXTRACT_EXPRESSION }
              ]}
              value={field.value}
              onChange={(value) => {
                field.onChange(value);
                setValue('expressions', [
                  getDefaultExpression(value as CustomDimensionType) as DimensionFilterExpression
                ]);
              }}
            />
          )}
        />

        <Button
          color={'tertiary'}
          icon={PlusIcon}
          onClick={() => append(getDefaultExpression())}
          className={'pr-4 pl-3'}
        >
          Add value
        </Button>
      </div>

      <div className={'flex flex-col gap-y-4'}>
        {fields.map((field, index) => {
          if (watchType === CustomDimensionType.GROUP_EXPRESSION) {
            return (
              <DimensionValueDefinition
                key={field.id || index}
                index={index}
                control={control}
                errors={errors}
                setValue={setValue}
                invalidNames={(watchExpressions as DimensionFilterExpression[])
                  .filter((item, i) => i !== index)
                  .map((item) => item.groupName?.toLowerCase().trim())}
                referenceValue={referenceValue}
                register={register}
                resetField={resetField}
                watch={watch}
                remove={() => remove(index)}
              />
            );
          } else {
            return (
              <DimensionValueExtraction
                key={field.id || index}
                index={index}
                control={control}
                errors={errors}
                setValue={setValue}
                resetField={resetField}
                invalidNames={(watchExpressions as DimensionSqlExpression[])
                  ?.filter((item, i) => i !== index)
                  .map((item) => item.expression?.toLowerCase().trim())}
                referenceValue={referenceValue}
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
          onClick={() => append(getDefaultExpression())}
          icon={PlusIcon}
        >
          Add value
        </Button>
      ) : null}

      <div className={'flex justify-end mt-0'}>
        <Button
          type='submit'
          size='lg'
          flex={true}
          justify={'center'}
          color='primary'
          isLoading={isSubmitting}
          className={'mt-2'}
          isDisabled={!isDirty}
        >
          {mode === 'create' && (isSubmitting ? 'Creating...' : 'Create dimension')}
          {mode === 'edit' && (isSubmitting ? 'Saving...' : 'Save dimension')}
        </Button>
      </div>
    </form>
  );
};
