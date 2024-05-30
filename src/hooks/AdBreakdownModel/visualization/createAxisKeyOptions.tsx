import React from 'react';
import { MetricLabel } from '#/src/components/metrics/MetricsList';
import { AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { FieldRenderFormat, ModelField } from '#/src/types/ModelField';

export type IAxisKeyOption = {
  value: string;
  renderFormat?: FieldRenderFormat;
  label: React.ReactNode;
  extra: React.ReactNode;
};

export const createAxisKeyOptions = (
  columns: AdBreakdownSpecsColumn[],
  modelFields?: ModelField[]
): IAxisKeyOption[] =>
  columns.map((column) => {
    const field = (modelFields || []).find((field) => field.propertyName === column.propertyName);
    const label = (
      <div className={'flex items-center justify-between'}>
        <MetricLabel propertyName={column.propertyName} name={field?.name} />
      </div>
    );
    return {
      value: column.propertyName,
      renderFormat: field?.renderFormat,
      label,
      extra: field?.renderFormat
    };
  });
