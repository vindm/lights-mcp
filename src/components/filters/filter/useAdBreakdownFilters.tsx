import { useCallback, useEffect, useMemo } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import type { AdBreakdownSpecsFilter } from '#/packages/model/types/AdBreakdownModel';
import { AdBreakdownSpecsFilterCondition } from '#/packages/model/types/AdBreakdownModel';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { FieldRenderFormat, ModelField } from '#/packages/model-field/types/ModelField';
import { getDimensionFields } from '#/packages/model-field/utils';
import {
  formatPercentageValue,
  parsePercentageValue
} from '#/src/components/filters/filter/controls/PercentageValueController';
import { LOGICAL_OPERATOR, STRING_COMPARISON } from './enums';

export const getAdBreakdownFiltersDefaultValue = (
  modelFields?: ModelField[]
): AdBreakdownSpecsFilter => ({
  operator: LOGICAL_OPERATOR.AND,
  conditions: [
    {
      propertyName: getDimensionFields(modelFields)[0]?.propertyName || '',
      operator: STRING_COMPARISON.IN,
      value: ['']
    }
  ]
});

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
const parseValue = (props: {
  value?: AdBreakdownSpecsFilter;
  modelFields?: ModelField[];
  defaultValue?: AdBreakdownSpecsFilter;
}) => {
  const { value, modelFields = [], defaultValue } = props;

  return {
    ...(value || {}),
    conditions: (value?.conditions || defaultValue?.conditions || []).map((condition) => {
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
  adsAccountsIds?: AdsAccount['id'][];
  customDefaultValue?: AdBreakdownSpecsFilter;
}) => {
  const { value, adsAccountsIds, onChange, customDefaultValue } = props;

  const { modelFields, isLoading } = useModelFieldsByAdsAccountIds(adsAccountsIds);

  const adBreakdownFiltersDefaultValue =
    customDefaultValue || getAdBreakdownFiltersDefaultValue(modelFields);

  const normalizedValue = useMemo(
    () =>
      value &&
      parseValue({
        value,
        modelFields,
        defaultValue: adBreakdownFiltersDefaultValue
      }),
    [value, modelFields]
  );

  const {
    control,
    register,
    reset,
    resetField,
    watch,
    setValue,
    handleSubmit,
    formState: { isValid, isSubmitting, isSubmitted, errors }
  } = useForm<AdBreakdownSpecsFilter>({
    defaultValues: useMemo(
      () => ({
        ...adBreakdownFiltersDefaultValue,
        ...(normalizedValue || {})
      }),
      [adBreakdownFiltersDefaultValue, normalizedValue]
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
      propertyName:
        lastField?.propertyName || adBreakdownFiltersDefaultValue.conditions[0].propertyName,
      operator: lastField?.operator || STRING_COMPARISON.IN,
      value: ['']
    } as AdBreakdownSpecsFilterCondition);
  }, [fields, adBreakdownFiltersDefaultValue]);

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
      ...adBreakdownFiltersDefaultValue,
      ...(normalizedValue || {})
    });
  }, [normalizedValue, adBreakdownFiltersDefaultValue]);

  useEffect(() => {
    cancelChanges();
  }, [normalizedValue]);

  return {
    isValid,
    isSubmitted,
    isSubmitting,
    isLoading,
    watch,
    control,
    register,
    errors,
    setValue,
    resetField,
    addCondition,
    removeCondition,
    applyChanges,
    cancelChanges
  };
};
