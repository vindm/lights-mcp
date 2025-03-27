import React from 'react';
import { ModelFieldsMap } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { FieldRenderFormat } from '#/packages/model-field/types/ModelField';
import { MetricLabel } from '#/src/components/metrics/MetricLabel';
import { AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';

export type IAxisKeyOption = {
  value: string;
  label: React.ReactNode;
  group: string;
  renderFormat?: FieldRenderFormat;
};

export const createAxisKeyOptions = (
  columns: AdBreakdownSpecsColumn[],
  modelFieldsMap: ModelFieldsMap | undefined,
  limit = Infinity
): IAxisKeyOption[] =>
  columns.slice(0, limit).map((column) => {
    const field = modelFieldsMap?.get(column.propertyName);
    const label = (
      <div className={'flex items-center justify-between'}>
        <MetricLabel propertyName={column.propertyName} name={field?.name} />
      </div>
    );
    return {
      value: column.propertyName,
      label,
      group: groupLabelByFieldRenderFormat[field?.renderFormat as FieldRenderFormat] || '',
      renderFormat: field?.renderFormat
    };
  });

const groupLabelByFieldRenderFormat: Partial<Record<FieldRenderFormat, string>> = {
  [FieldRenderFormat.USD]: 'Monetary',
  [FieldRenderFormat.MONEY]: 'Monetary',
  [FieldRenderFormat.NUMBER]: 'Numbers',
  [FieldRenderFormat.FLOAT]: 'Float numbers',
  [FieldRenderFormat.PERCENTAGE]: 'Percents',
  [FieldRenderFormat.STRING]: 'Strings',
  [FieldRenderFormat.URL]: 'URLs',
  [FieldRenderFormat.BOOLEAN]: 'Booleans'
};
