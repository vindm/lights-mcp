import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelField } from '#/packages/model-field/types/ModelField';
import { getBreakdownsPropertyNames } from '#/packages/model-field/utils/getBreakdownsPropertyNames';
import { MetricCardProps } from '#/src/components/metrics/MetricCard';

const checkboxSize = 30;
const defaultSecondCellSize = 150;
const defaultFirstCellSize = 350;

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

export const getFieldExportColumnSizes = (
  fields: ModelField[],
  parentWidth: number,
  breakdowns: (Breakdown | CustomDimension)[]
) => {
  const firstSize = (1.5 * parentWidth) / fields.length;
  const secondSize = (parentWidth - firstSize) / (fields.length - 1);
  const breakdownNames = getBreakdownsPropertyNames(breakdowns);

  return fields.map((field) => {
    return breakdownNames.includes(field.propertyName) ? firstSize : secondSize;
  });
};

export const getFieldDefaultColumnSizes = (
  fields: ModelField[],
  parentWidth: number,
  breakdowns: (Breakdown | CustomDimension)[]
) => {
  const breakdownNames = getBreakdownsPropertyNames(breakdowns);
  const baseSizes = fields.map((field) =>
    breakdownNames.includes(field.propertyName)
      ? COL_SIZES[field.propertyName] || defaultFirstCellSize
      : (COL_SIZES[field.propertyName] || defaultSecondCellSize) +
        (field.propertyName.includes('_prev') ? 0 : checkboxSize)
  );

  const sum = baseSizes.reduce((sum, size) => sum + size, 0);
  const diff = parentWidth - sum;

  const normalizedSizes =
    diff > 0 ? baseSizes.map((size) => size + diff * (size / sum)) : baseSizes;

  return normalizedSizes;
};

export const getFieldDefaultColumnSize = (
  index: number,
  fields: ModelField[],
  parentWidth: number
) => {
  const finalSize =
    index === 0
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
                      (COL_SIZES[f.propertyName] || defaultSecondCellSize) +
                        (f.propertyName.includes('_prev') ? 0 : checkboxSize),
                      (parentWidth -
                        parentWidth / (fields.length > 5 ? 4 : fields.length > 4 ? 3 : 2)) /
                        (fields.length - 1)
                    ),
                  0
                ),
            parentWidth / (fields.length > 5 ? 4 : fields.length > 4 ? 3 : 2)
          )
        )
      : Math.max(
          (COL_SIZES[fields[index].propertyName] || defaultSecondCellSize) +
            (fields[index].propertyName.includes('_prev') ? 0 : checkboxSize),
          (parentWidth - parentWidth / (fields.length > 5 ? 4 : fields.length > 4 ? 3 : 2)) /
            (fields.length - 1)
        );

  return finalSize;
};

const normalizeSize = (size: number): number =>
  size === Number.MAX_SAFE_INTEGER ? defaultSecondCellSize + checkboxSize : size;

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
  [Breakdown.AD_NAME]: 300,
  [Breakdown.CAMPAIGN_NAME]: 200,
  [Breakdown.ASSET_TYPE]: 150,
  [Breakdown.CALL_TO_ACTION_TYPE]: 150,
  [Breakdown.IMAGE_ASSET]: 200,
  [Breakdown.HEADLINE]: 200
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
