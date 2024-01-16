import { useCallback, useEffect, useMemo } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { BASE_STRING_COMPARISON_OPERATORS_OPTIONS, BREAKDOWN_FIELDS } from './constants';
import type { Filter } from './types';

const defaultValue = {
  operator: 'AND',
  conditions: []
};

export const useAdBreakdownFilters = (props: {
  value?: Filter;
  onChange: (value: Filter) => void;
}) => {
  const { value, onChange } = props;

  const {
    control,
    register,
    reset,
    watch,
    handleSubmit,
    formState: { isValid, isSubmitting, isSubmitted }
  } = useForm<Filter>({
    defaultValues: {
      ...defaultValue,
      ...(value || {})
    }
  });

  const { append, remove } = useFieldArray({
    control,
    name: 'conditions'
  });

  const addCondition = useCallback(() => {
    const fields = watch('conditions');
    const lastField = fields[fields.length - 1];

    append({
      fieldName: lastField?.fieldName || BREAKDOWN_FIELDS[0],
      operator: lastField?.operator || BASE_STRING_COMPARISON_OPERATORS_OPTIONS[0].value,
      value: ''
    });
  }, []);

  const removeCondition = useCallback((index: number) => {
    remove(index);
  }, []);

  const applyChanges = useMemo(
    () =>
      handleSubmit((filter) => {
        onChange(filter);
      }),
    [handleSubmit]
  );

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
    cancelChanges,
    onShow: () => {
      if (!watch('conditions').length) {
        addCondition();
      }
    }
  };
};
