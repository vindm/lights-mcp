import { useCallback, useEffect, useMemo } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import {
  formatPercentageValue,
  parsePercentageValue
} from '#/src/components/filters/AdBreakdownFilter/controls/PercentageValueController';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import type { AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';
import { AdBreakdownSpecsFilterCondition } from '#/src/types/AdBreakdownModel';
import { FieldRenderFormat, ModelField } from '#/src/types/ModelField';
import { AdsAccount } from '#/src/types/Workspace';
import { BREAKDOWN_FIELDS } from './constants';
import { STRING_COMPARISON } from './enums';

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
const parsersByRenderFormat: Partial<
  Record<FieldRenderFormat, (value: AdBreakdownSpecsFilterCondition['value']) => any>
> = {
  [FieldRenderFormat.PERCENTAGE]: parsePercentageValue
};
const formattersByRenderFormat: Partial<
  Record<FieldRenderFormat, (value: AdBreakdownSpecsFilterCondition['value']) => any>
> = {
  [FieldRenderFormat.PERCENTAGE]: formatPercentageValue
};
const parseValue = (props: { value?: AdBreakdownSpecsFilter; modelFields?: ModelField[] }) => {
  const { value, modelFields = [] } = props;

  return {
    ...(value || {}),
    conditions: (value?.conditions || defaultValue.conditions).map((condition) => {
      const field = modelFields.find(
        (modelField) => modelField.propertyName === condition.propertyName
      );

      const parse = field && parsersByRenderFormat[field.renderFormat];

      return {
        ...condition,
        value: parse ? parse(condition.value) : condition.value
      };
    })
  };
};

const formatValue = (props: { value: AdBreakdownSpecsFilter; modelFields?: ModelField[] }) => {
  const { value, modelFields = [] } = props;

  return {
    ...value,
    conditions: (value.conditions || []).map((condition) => {
      const field = modelFields.find(
        (modelField) => modelField.propertyName === condition.propertyName
      );

      const format = field && formattersByRenderFormat[field.renderFormat];

      return {
        ...condition,
        value: format ? format(condition.value) : condition.value
      };
    })
  };
};

export const useAdBreakdownFilters = (props: {
  value?: AdBreakdownSpecsFilter;
  onChange: (value: AdBreakdownSpecsFilter) => void;
  adsAccountId?: AdsAccount['id'];
}) => {
  const { value, adsAccountId, onChange } = props;

  const { data: modelFields } = useModelFieldsQuery(adsAccountId);

  const normalizedValue = useMemo(
    () =>
      value &&
      parseValue({
        value,
        modelFields
      }),
    [value, modelFields]
  );

  const {
    control,
    register,
    reset,
    watch,
    handleSubmit,
    formState: { isValid, isSubmitting, isSubmitted, errors }
  } = useForm<AdBreakdownSpecsFilter>({
    defaultValues: useMemo(
      () => ({
        ...defaultValue,
        ...(normalizedValue || {})
      }),
      [defaultValue, normalizedValue]
    )
  });

  const fields: AdBreakdownSpecsFilterCondition[] = watch('conditions');

  const { append, remove } = useFieldArray({
    control,
    name: 'conditions'
  });

  const addCondition = useCallback(() => {
    const lastField = fields[fields.length - 1];

    append({
      propertyName: lastField?.propertyName || BREAKDOWN_FIELDS[0],
      operator: lastField?.operator || STRING_COMPARISON.EQUALS,
      value: ''
    } as AdBreakdownSpecsFilterCondition);
  }, [fields]);

  const removeCondition = useCallback(
    (index: number) => {
      remove(index);
    },
    [remove]
  );

  const applyChanges = useMemo(
    () =>
      handleSubmit((value) => {
        const formattedValue = formatValue({ value, modelFields });

        onChange?.(formattedValue);
      }),
    [handleSubmit, onChange, modelFields]
  );

  const cancelChanges = useCallback(() => {
    reset({
      ...defaultValue,
      ...(normalizedValue || {})
    });
  }, [normalizedValue]);

  useEffect(() => {
    cancelChanges();
  }, [normalizedValue]);

  return {
    isValid,
    isSubmitted,
    isSubmitting,
    watch,
    control,
    register,
    errors,
    addCondition,
    removeCondition,
    applyChanges,
    cancelChanges
  };
};
