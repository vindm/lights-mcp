import { PlusIcon } from '@heroicons/react/20/solid';
import { useQuery } from '@tanstack/react-query';
import { AnimatePresence, motion } from 'framer-motion';
import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Controller,
  FieldValues,
  Path,
  UseFormReturn,
  useFieldArray,
  useForm
} from 'react-hook-form';
import { mergeRefs } from 'react-merge-refs';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { DimensionValueDefinition } from '#/packages/custom-dimension/components/InlineForm/DimensionValueDefinition';
import { SaveDimensionButton } from '#/packages/custom-dimension/components/InlineForm/SaveDimensionButton';
import { replaceDimensionEqualsWithIn } from '#/packages/custom-dimension/components/InlineForm/utils';
import { Suggestions } from '#/packages/custom-dimension/components/Suggestions';
import {
  CustomDimension,
  CustomDimensionType,
  DimensionFilterExpression
} from '#/packages/custom-dimension/types/CustomDimension';
import { AdBreakdownSpecsColumn } from '#/packages/model/types/AdBreakdownModel';
import { Button, DropdownButton, FormField, NameInput } from '#/packages/ui';
import { useAnimatedText } from '#/packages/ui/src/hooks/useTypingText/useAnimatedText';
import { MinimizeIcon } from '#/packages/ui/src/icons/MinimizeIcon';
import { useUserQuery } from '#/packages/user/queries/useUserQuery';
import backendHttpClient from '#/src/api/backendHttpClient';
import { useWorkspace } from '#/src/api/session/hooks/useWorkspace';

export type InlineDimensionFormProps = {
  value?: Partial<CustomDimension>;
  mode?: 'create' | 'edit';
  referenceValue?: string;
  columns?: AdBreakdownSpecsColumn[];
  invalidNames?: string[];
  dimensions?: CustomDimension[];
  convertToCurrency?: string;
  contentItemId?: string;
  adsAccounts: AdsAccount[];
  withSuggestions?: boolean;
  suggestionsWasShown?: boolean;
  setSuggestionsWasShown: (suggestionsWasShown?: boolean) => void;
  onClose?: () => void;
  onSubmit: (form: Partial<CustomDimension>) => void | Promise<void>;
  onDimensionSubmit: (dimension: CustomDimension) => void;
  onSuggestionSelected: (dimension: Partial<CustomDimension>) => void;
};

export const InlineDimensionForm: React.FC<InlineDimensionFormProps> = memo((props) => {
  const {
    value: initialValue,
    onSubmit,
    referenceValue,
    columns,
    adsAccounts,
    convertToCurrency,
    contentItemId,
    withSuggestions,
    onDimensionSubmit,
    onClose,
    suggestionsWasShown,
    setSuggestionsWasShown
  } = props;

  const [addModal, setAddModal] = useState(false);
  const adAccountIds = useMemo(() => adsAccounts.map((adsAccount) => adsAccount.id), [adsAccounts]);

  const defaultFilterExpression = useMemo(
    () =>
      ({
        groupName: '',
        rules: [{ adAccountIds }]
      }) as DimensionFilterExpression,
    [adAccountIds]
  );

  const value = useMemo<Partial<CustomDimension> | undefined>(() => {
    const val = replaceDimensionEqualsWithIn(initialValue);

    return (
      val && {
        ...val,
        expressions: val.expressions?.length
          ? val.expressions
          : [defaultFilterExpression, defaultFilterExpression]
      }
    );
  }, [initialValue, defaultFilterExpression]);

  const form = useForm<Partial<CustomDimension>>({
    values: value,
    defaultValues: {
      name: (columns?.some((c) => c.propertyName === value?.propertyName) && value?.name) || '',
      propertyName: value?.propertyName || '',
      description: value?.description || '',
      breakdownType: value?.breakdownType || CustomDimensionType.SIMPLIFIED_EXPRESSION,
      expressions: value?.expressions?.length
        ? value.expressions
        : [defaultFilterExpression, defaultFilterExpression]
    }
  });

  const {
    trigger,
    register,
    resetField,
    control,
    setValue,
    watch,
    formState: { errors, isDirty, isSubmitting },
    handleSubmit
  } = form;

  const reset = useReset(form);

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'expressions'
  });

  const watchAll = watch();
  const watchExpressions = watch('expressions');

  const handleDuplicateExpression = useCallback(
    (idx: number) => {
      append({
        ...(watchExpressions?.[idx] || {}),
        groupName: `${watchExpressions?.[idx].groupName || ''} (2)`
      } as DimensionFilterExpression);
    },
    [append, watchExpressions]
  );

  const prev = useRef<Partial<CustomDimension> | null>(null);
  const handleSuggestionSelected = useCallback(
    (dimension: Partial<CustomDimension>) => {
      if (dimension) {
        if (!prev.current) {
          prev.current = value;
        }
        reset(dimension);
      } else {
        reset(prev.current || {}, {});
        prev.current = null;
      }
    },
    [reset, value]
  );

  const enabled =
    !watchAll.name &&
    Boolean(
      watchExpressions?.filter((expr) => expr.groupName && expr.rules?.[0]?.conditions?.length > 0)
        .length
    );

  const { data: user } = useUserQuery();
  const workspace = useWorkspace()?.[0];
  const infoQuery = useQuery({
    queryKey: [
      'info',
      {
        expressions: watchExpressions
          ?.filter((expr) => expr.groupName && expr.rules?.[0]?.conditions?.length > 0)
          .map((expr) => ({
            ...expr
          }))
      }
    ],
    queryFn: ({ queryKey }) =>
      backendHttpClient.post('/adgen/describe-dimension', {
        expressions: queryKey[1].expressions,
        user: {
          id: user?.user.id,
          name: [user?.user.firstName, user?.user.lastName].join(' '),
          email: user?.user.email
        },
        workspace: {
          id: workspace?.id,
          name: workspace?.name
        }
      }),
    enabled
  });

  const promiseRef = useRef<Promise<any>>(null);
  const resolveRef = useRef<((data: any) => void) | null>(null);

  const finalOnSubmit = (values) => {
    if (infoQuery.isLoading && enabled) {
      promiseRef.current = new Promise((resolve) => {
        resolveRef.current = resolve;
      });

      return promiseRef.current.then((data) => {
        return onSubmit({
          ...values,
          name: values.name || data?.name
        });
      });
    }

    return onSubmit({
      ...values,
      name: values.name || infoQuery.data?.name
    });
  };

  const inputRef = useRef<HTMLInputElement>(null);
  const { animatedText: placeholder } = useAnimatedText({
    value: enabled ? infoQuery.data?.name : 'Custom breakdown',
    transition: enabled && !isSubmitting
  });

  useEffect(() => {
    if (!infoQuery.isLoading && enabled) {
      setTimeout(() => {
        resolveRef.current?.(infoQuery.data);
        resolveRef.current = null;
        promiseRef.current = null;
      }, 300);
    }
  }, [infoQuery.isLoading, infoQuery.data, enabled, isSubmitting]);

  return (
    <>
      <SaveDimensionButton
        isOpen={addModal}
        onClose={() => setAddModal(false)}
        value={watchAll}
        adAccountIds={adAccountIds}
        onSubmit={onDimensionSubmit}
      />
      <form
        data-testid='create-breakdown-form'
        className={'flex flex-col pb-0.5'}
        onSubmit={handleSubmit(finalOnSubmit)}
      >
        <input type='hidden' {...register(`description`)} />
        <input type='hidden' {...register(`propertyName`)} />
        <input type='hidden' {...register(`breakdownType`)} />
        <div className={'px-2 flex gap-2 justify-between items-center shrink-0'}>
          <FormField
            className={'flex flex-1 my-3'}
            errors={errors.name ? ['Name must be unique'] : []}
          >
            <Controller
              name={'name'}
              control={control}
              rules={{
                validate: {
                  unique: (value) => {
                    if (!value) return true;

                    const isNew = !prev.current?.name;
                    const isNameTaken = columns?.some(
                      (c) => c.name === value && c.propertyName !== watchAll.propertyName
                    );

                    if (isNew) {
                      return !isNameTaken;
                    }

                    return !isNameTaken || value === prev.current?.name;
                  }
                }
              }}
              render={({ field }) => (
                <NameInput
                  {...field}
                  ref={mergeRefs([inputRef, field?.ref])}
                  data-testid={`breakdown-name-field`}
                  placeholder={placeholder}
                  className={'text-sm placeholder-gray-700'}
                  containerClassName={'flex-1'}
                  buttonProps={{ className: '-right-2' }}
                />
              )}
            />
          </FormField>

          <div className={'flex gap-2 items-center'}>
            <Button
              color={'neutral'}
              weight={'ghost'}
              icon={MinimizeIcon}
              tip={{ content: 'Minimize' }}
              onClick={onClose}
              data-testid={'minimize-breakdown-form'}
            />
          </div>
        </div>

        <AnimatePresence>
          {withSuggestions ? (
            <Suggestions
              key={[...adAccountIds].sort().join('')}
              columns={columns}
              adsAccounts={adsAccounts}
              onSelect={handleSuggestionSelected}
              selected={watchAll?.propertyName || value?.propertyName}
              wasShown={suggestionsWasShown}
              setWasShown={setSuggestionsWasShown}
            />
          ) : null}
        </AnimatePresence>

        <div className={'flex shrink-0 flex-col gap-y-2 p-2'}>
          <AnimatePresence>
            {fields.map((field, index) => (
              <motion.div
                key={index}
                layout
                className={'overflow-hidden'}
                data-testid={`breakdown-group-${index + 1}`}
                initial={{ opacity: 0, height: 0 }}
                exit={{ opacity: 0, height: 0 }}
                animate={{ opacity: 100, height: 'auto' }}
              >
                <DimensionValueDefinition
                  key={field.groupName || index}
                  index={index}
                  control={control}
                  errors={errors}
                  setValue={setValue}
                  contentItemId={contentItemId}
                  invalidNames={
                    (watchExpressions as DimensionFilterExpression[])
                      ?.filter?.((item, i) => i !== index)
                      .map((item) => item.groupName?.toLowerCase().trim()) || []
                  }
                  referenceValue={referenceValue}
                  register={register}
                  resetField={resetField}
                  watch={watch}
                  trigger={trigger}
                  adAccountIds={adAccountIds}
                  currency={convertToCurrency}
                  remove={remove}
                  onDuplicate={handleDuplicateExpression}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className={'flex justify-between pl-0.5 gap-4'}>
          <div className={'flex justify-between pl-0.5 gap-2'}>
            <DropdownButton
              size='sm'
              color={'white'}
              weight={'ghost'}
              icon={PlusIcon}
              iconProps={{ className: 'group-hover/button:text-secondary-950' }}
              onClick={() => append(defaultFilterExpression)}
            >
              Add group
            </DropdownButton>
            {/*<DropdownButton*/}
            {/*  size='sm'*/}
            {/*  weight={'ghost'}*/}
            {/*  color={'white'}*/}
            {/*  icon={ArrowPathIcon}*/}
            {/*  iconProps={{ className: 'group-hover/button:text-secondary-950' }}*/}
            {/*  onClick={() =>*/}
            {/*    reset({*/}
            {/*      name: '',*/}
            {/*      description: '',*/}
            {/*      propertyName: '',*/}
            {/*      expressions: [defaultFilterExpression, defaultFilterExpression]*/}
            {/*    })*/}
            {/*  }*/}
            {/*>*/}
            {/*  Reset*/}
            {/*</DropdownButton>*/}
          </div>
          <div className={'flex justify-between pl-0.5 gap-2'}>
            {value?.id ? (
              <div />
            ) : (
              <Button
                weight={'outline'}
                color={'primary'}
                className={!isDirty && !watchAll?.propertyName ? 'bg-transparent' : undefined}
                isDisabled={!isDirty && !watchAll?.propertyName}
                data-testid={'save-breakdown-form'}
                onClick={() => setAddModal((prev) => !prev)}
                tip={{
                  content:
                    'Apply and save these custom breakdowns as a reusable breakdown for future reports.',
                  positionStrategy: 'fixed',
                  place: 'bottom-end'
                }}
              >
                {'Save and apply'}
              </Button>
            )}
            <div className={'flex items-center gap-2'}>
              <Button
                type={'submit'}
                color={'primary'}
                isLoading={isSubmitting}
                data-testid={'submit-breakdown-form'}
                isDisabled={(!isDirty && !watchAll?.propertyName) || isSubmitting}
                tip={{
                  content: value?.id
                    ? 'Save custom breakdown'
                    : [
                        'Apply these groups to current report only.',
                        `It won't be available as a breakdown option in other reports.`
                      ],
                  positionStrategy: 'fixed',
                  place: 'bottom-end'
                }}
              >
                {value?.id ? 'Save' : 'Apply'}
              </Button>
            </div>
          </div>
        </div>
      </form>
    </>
  );
});

export const useReset = <T extends FieldValues>(form: UseFormReturn<T>) => {
  const { getValues, setValue } = form;

  return (newValues: Partial<T> = {}) =>
    Object.keys({ ...getValues(), ...(newValues || {}) }).forEach((field) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      setValue(field as Path<T>, ((newValues || {})[field as keyof T] as any) ?? undefined);
    });
};
