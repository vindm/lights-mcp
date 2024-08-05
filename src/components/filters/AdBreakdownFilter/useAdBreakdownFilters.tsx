import { useCallback, useEffect, useMemo } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import {
  formatPercentageValue,
  parsePercentageValue
} from '#/src/components/filters/AdBreakdownFilter/controls/PercentageValueController';
import { useModelFields } from '#/src/hooks/useModelFields';
import type { AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';
import { AdBreakdownSpecsFilterCondition } from '#/src/types/AdBreakdownModel';
import { AdsAccount } from '#/src/types/AdsAccount';
import { FieldRenderFormat, ModelField, ModelFieldType } from '#/src/types/ModelField';
import { STRING_COMPARISON } from './enums';

export const getAdBreakdownFiltersDefaultValue = (
  modelFields?: ModelField[]
): AdBreakdownSpecsFilter => {
  return {
    operator: 'AND',
    conditions: [
      {
        propertyName: getDimensionFields(modelFields)[0]?.propertyName || '',
        operator: STRING_COMPARISON.EQUALS,
        value: ''
      }
    ]
  };
};

export const getDimensionFields = (
  modelFields?: ModelField[],
  opts: { includeNotVisible?: boolean; includeDynamic?: boolean } = {}
) => {
  const { includeNotVisible = false, includeDynamic = false } = opts;

  return (
    modelFields?.filter(
      (field) =>
        field.fieldType === ModelFieldType.DIMENSION &&
        (includeNotVisible || field.visible) &&
        (includeDynamic || !field.propertyName.startsWith('dynamic'))
    ) || []
  );
};
export const getCustomDimensionFields = (modelFields?: ModelField[]) => {
  return (
    modelFields?.filter(
      (field) => field.visible && field.fieldType === ModelFieldType.CUSTOM_DIMENSION
    ) || []
  );
};
export const getMeasurementFields = (modelFields?: ModelField[]) => {
  return (
    modelFields?.filter(
      (field) =>
        field.visible &&
        field.fieldType !== ModelFieldType.CUSTOM_DIMENSION &&
        field.fieldType !== ModelFieldType.DIMENSION
    ) || []
  );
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
  adsAccountId?: AdsAccount['id'];
}) => {
  const { value, adsAccountId, onChange } = props;

  const { modelFields, isLoading } = useModelFields(adsAccountId);

  const adBreakdownFiltersDefaultValue = getAdBreakdownFiltersDefaultValue(modelFields);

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
    watch,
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
      operator: lastField?.operator || STRING_COMPARISON.EQUALS,
      value: ''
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
    addCondition,
    removeCondition,
    applyChanges,
    cancelChanges
  };
};
