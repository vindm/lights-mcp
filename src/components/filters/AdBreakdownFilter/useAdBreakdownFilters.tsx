import { useFieldArray, useForm } from 'react-hook-form';
import {
  BASE_STRING_OPERATORS,
  defaultValue,
  filedItems
} from '#/src/components/filters/AdBreakdownFilter/constants';
import { useCallback, useEffect } from 'react';

export const useAdBreakdownFilters = (props: { value: any; onChange: (values: any[]) => void }) => {
  const { value, onChange } = props;

  const filterArray = Array.isArray(value) ? value : [value];

  const {
    control,
    register,
    reset,
    watch,
    handleSubmit,
    formState: { isValid, isSubmitting, isSubmitted }
  } = useForm({
    defaultValues: {
      ...defaultValue,
      ...filterArray[0]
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
      fieldName: lastField?.fieldName || filedItems[0].value,
      operator: lastField?.operator || BASE_STRING_OPERATORS[0].value
    });
  }, []);

  const removeCondition = useCallback((index) => {
    remove(index);
  }, []);

  const applyChanges = useCallback(
    handleSubmit((form) => {
      onChange([form]);
    }),
    [handleSubmit]
  );

  const cancelChanges = useCallback(() => {
    reset({
      ...defaultValue,
      ...filterArray[0]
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
