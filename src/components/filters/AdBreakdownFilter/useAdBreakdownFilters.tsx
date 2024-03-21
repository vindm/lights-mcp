import { useCallback, useEffect, useMemo } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import type { AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';
import { BREAKDOWN_FIELDS } from './constants';
import { STRING_COMPARISON } from './enums';
import { AdBreakdownSpecsFilterCondition } from '#/src/types/AdBreakdownModel';

const defaultValue: AdBreakdownSpecsFilter = {
  operator: 'AND',
  conditions: [
    {
      propertyName: BREAKDOWN_FIELDS[0],
      operator: STRING_COMPARISON.EQUALS,
      value: ''
    }
  ]
};

export const useAdBreakdownFilters = (props: {
  value?: AdBreakdownSpecsFilter;
  onChange: (value: AdBreakdownSpecsFilter) => void;
}) => {
  const { value, onChange } = props;

  const {
    control,
    register,
    reset,
    watch,
    handleSubmit,
    formState: { isValid, isSubmitting, isSubmitted }
  } = useForm<AdBreakdownSpecsFilter>({
    defaultValues: useMemo(
      () => ({
        ...defaultValue,
        ...(value || {})
      }),
      [defaultValue, value]
    )
  });

  const { append, remove } = useFieldArray({
    control,
    name: 'conditions'
  });

  const addCondition = useCallback(() => {
    const fields: AdBreakdownSpecsFilterCondition[] = watch('conditions');
    const lastField = fields[fields.length - 1];

    append({
      propertyName: lastField?.propertyName || BREAKDOWN_FIELDS[0],
      operator: lastField?.operator || STRING_COMPARISON.EQUALS,
      value: ''
    } as AdBreakdownSpecsFilterCondition);
  }, []);

  const removeCondition = useCallback(
    (index: number) => {
      remove(index);
    },
    [remove]
  );

  const applyChanges = useMemo(() => handleSubmit(onChange), [handleSubmit, onChange]);

  const cancelChanges = useCallback(() => {
    reset({
      ...defaultValue,
      ...(value || {})
    });
  }, [value]);

  useEffect(() => {
    cancelChanges();
  }, [value]);

  return {
    isValid,
    isSubmitted,
    isSubmitting,
    watch,
    control,
    register,
    addCondition,
    removeCondition,
    applyChanges,
    cancelChanges
  };
};
