import { PlusIcon } from '@heroicons/react/20/solid';
import React, { useMemo } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ModelFieldGroupName } from '#/packages/model-field';
import { Button, DropdownButton } from '#/packages/ui';
import { DimensionValueDefinition } from '#/src/components/CustomDimension/InlineForm/DimensionValueDefinition';
import { replaceDimensionEqualsWithIn } from '#/src/components/CustomDimension/InlineForm/utils';
import {
  CustomDimension,
  CustomDimensionType,
  DimensionFilterExpression
} from '#/src/types/CustomDimension';

export type InlineDimensionFormProps = {
  value?: Partial<CustomDimension>;
  onSubmit: (form: Partial<CustomDimension>) => void | Promise<void>;
  mode?: 'create' | 'edit';
  referenceValue?: string;
  invalidNames?: string[];
  dimensions?: CustomDimension[];
  convertToCurrency?: string;
  contentItemId?: string;
  adAccountIds: AdsAccount['id'][];
};

export const InlineDimensionForm: React.FC<InlineDimensionFormProps> = (props) => {
  const {
    value: initialValue,
    onSubmit,
    referenceValue,
    adAccountIds,
    convertToCurrency,
    contentItemId
  } = props;

  const value = useMemo<Partial<CustomDimension> | undefined>(
    () => replaceDimensionEqualsWithIn(initialValue),
    [initialValue]
  );

  const defaultFilterExpression = useMemo(
    () =>
      ({
        groupName: '',
        rules: [{ adAccountIds }]
      }) as DimensionFilterExpression,
    [adAccountIds]
  );

  const {
    trigger,
    register,
    resetField,
    control,
    setValue,
    watch,
    formState: { errors, isValid, isSubmitting },
    handleSubmit
  } = useForm<Partial<CustomDimension>>({
    values: value,
    defaultValues: {
      name: value?.name || '',
      groupName: value?.groupName || ModelFieldGroupName.COMPARE_DIMENSION,
      description: value?.description || '',
      breakdownType: value?.breakdownType || CustomDimensionType.GROUP_EXPRESSION,
      expressions: value?.expressions?.length
        ? value.expressions
        : [defaultFilterExpression, defaultFilterExpression]
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'expressions'
  });

  const watchExpressions = watch('expressions');

  return (
    <form
      key='custom-breakdown'
      className={'flex flex-col gap-y-0.5 pb-0.5'}
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className={'flex flex-col gap-y-2 p-2'}>
        {fields.map((field, index) => (
          <DimensionValueDefinition
            key={field.id || index}
            index={index}
            isDimensionValid={isValid}
            control={control}
            errors={errors}
            setValue={setValue}
            contentItemId={contentItemId}
            invalidNames={(watchExpressions as DimensionFilterExpression[])
              .filter((item, i) => i !== index)
              .map((item) => item.groupName?.toLowerCase().trim())}
            referenceValue={referenceValue}
            register={register}
            resetField={resetField}
            watch={watch}
            trigger={trigger}
            adAccountIds={adAccountIds}
            currency={convertToCurrency}
            remove={remove}
          />
        ))}
      </div>

      <div className={'flex justify-between pl-0.5'}>
        <DropdownButton
          color={'white'}
          weight={'ghost'}
          size='sm'
          onClick={() => append(defaultFilterExpression)}
          icon={PlusIcon}
          iconProps={{ className: 'group-hover/button:text-secondary-950' }}
        >
          Add group
        </DropdownButton>
        <div>
          <Button type={'submit'} color={'primary'} isLoading={isSubmitting}>
            Apply
          </Button>
        </div>
      </div>
    </form>
  );
};
