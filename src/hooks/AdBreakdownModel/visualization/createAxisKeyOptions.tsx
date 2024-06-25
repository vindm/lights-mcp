import React from 'react';
import { firstLetterUp } from '#/packages/ui';
import { MetricLabel } from '#/src/components/metrics/MetricsList';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import { AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { FieldRenderFormat } from '#/src/types/ModelField';

export type IAxisKeyOption = {
  value: string;
  label: React.ReactNode;
  group: string;
  renderFormat?: FieldRenderFormat;
};

export const createAxisKeyOptions = (
  columns: AdBreakdownSpecsColumn[],
  modelFieldsMap?: ModelFieldsMap
): IAxisKeyOption[] =>
  columns.map((column) => {
    const field = modelFieldsMap?.get(column.propertyName);
    const label = (
      <div className={'flex items-center justify-between'}>
        <MetricLabel propertyName={column.propertyName} name={field?.name} />
      </div>
    );
    return {
      value: column.propertyName,
      label,
      group: firstLetterUp(field?.renderFormat?.toLowerCase() || ''),
      renderFormat: field?.renderFormat
    };
  });
