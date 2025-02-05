import React from 'react';
import { ModelField } from '#/packages/model-field/types/ModelField';
import { MetricCardProps } from '#/src/components/metrics/MetricCard';

const checkboxSize = 30;
const defaultCellSize = 150;

export interface ColumnMeta {
  field: ModelField;
  label: string;
  tip?: MetricCardProps;
}

export const getFieldExportColumnSize = (
  index: number,
  fields: ModelField[],
  parentWidth: number
) => {
  const firstSize = (1.5 * parentWidth) / fields.length;
  return index === 0 ? firstSize : (parentWidth - firstSize) / (fields.length - 1);
};

export const getFieldDefaultColumnSize = (
  index: number,
  fields: ModelField[],
  parentWidth: number
) => {
  return index === 0
    ? Math.max(
        COL_SIZES[fields[index].propertyName] || 350,
        Math.min(
          parentWidth -
            2 -
            fields
              .slice(1)
              .reduce(
                (acc, f) =>
                  acc +
                  Math.max(
                    (COL_SIZES[f.propertyName] || defaultCellSize) +
                      (f.propertyName.includes('_prev') ? 0 : checkboxSize),
                    (parentWidth -
                      parentWidth / (fields.length > 5 ? 4 : fields.length > 4 ? 3 : 2)) /
                      (fields.length - 1)
                  ),
                0
              )
        ),
        parentWidth / (fields.length > 5 ? 4 : fields.length > 4 ? 3 : 2)
      )
    : Math.max(
        (COL_SIZES[fields[index].propertyName] || defaultCellSize) +
          (fields[index].propertyName.includes('_prev') ? 0 : checkboxSize),
        (parentWidth - parentWidth / (fields.length > 5 ? 4 : fields.length > 4 ? 3 : 2)) /
          (fields.length - 1)
      );
};

const normalizeSize = (size: number): number =>
  size === Number.MAX_SAFE_INTEGER ? defaultCellSize + checkboxSize : size;

export const getHeaderSize = (
  index: number,
  headers: { getSize: () => number }[],
  parentWidth: number
) => {
  const header = headers[index];
  const baseSize = normalizeSize(header.getSize());

  if (index === headers.length - 1) {
    return Math.max(
      baseSize,
      parentWidth -
        2 -
        headers.slice(0, headers.length - 1).reduce((sum, h) => sum + normalizeSize(h.getSize()), 0)
    );
  }

  return baseSize;
};

export const getCellSize = (
  index: number,
  cells: { column: { getSize: () => number } }[],
  parentWidth: number
) => {
  const cell = cells[index];
  const baseSize = normalizeSize(cell.column.getSize());

  if (index === cells.length - 1) {
    return Math.max(
      baseSize,
      parentWidth -
        2 -
        cells
          .slice(0, cells.length - 1)
          .reduce((sum, c) => sum + normalizeSize(c.column.getSize()), 0)
    );
  }

  return baseSize;
};

export const COL_SIZES = {
  adName: 200,
  adsetName: 350,
  landingPage: 350,
  campaignName: 200,
  videoAsset: 350,
  body: 350,
  title: 350
} as Record<string, number>;

export const CELL_PLACEHOLDER = 'LOADING';
export const buildPlaceholderDataFields = (fields: string[], count = 5): Partial<ModelField>[] =>
  fields.length
    ? fields.map((it) => ({
        propertyName: it
      }))
    : new Array(count).fill('').map((item, i) => ({
        propertyName: `placeholder_${i}`
      }));

export const getPlaceholderData = (dataFields: ModelField[], count: number) => {
  const cells = dataFields.reduce(
    (acc: Record<string, string>, field: ModelField) => ({
      ...acc,
      [field.propertyName]: CELL_PLACEHOLDER
    }),
    {}
  );

  return new Array(count).fill(cells);
};
