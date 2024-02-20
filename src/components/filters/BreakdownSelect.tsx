import React, { useMemo } from 'react';
import { useFlag } from '@unleash/nextjs';
import { Select, SelectProps } from '#/packages/ui';
import { ModelFieldType } from '#/src/types/ModelField';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';

export const BreakdownSelect = (
  props: Omit<SelectProps, 'options'> & { adsAccountId?: string }
) => {
  const { data: modelFields } = useModelFieldsQuery(props.adsAccountId);

  const filters = [
    ModelFieldType.DIMENSION,
    useFlag('superads.custom-dimensions') && ModelFieldType.CUSTOM_DIMENSION
  ].filter(Boolean);

  const dimensionOptions = useMemo<SelectProps['options']>(() => {
    return (modelFields || [])
      .filter((it) => it.visible && filters.includes(it.fieldType))
      .map((it) => ({
        value: it.propertyName,
        label: it.name,
        tooltip: it.description
      }));
  }, [modelFields, filters]);

  return <Select options={dimensionOptions} {...props} />;
};
