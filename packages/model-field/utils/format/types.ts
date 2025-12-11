import { FieldRenderFormat } from '#/packages/model-field/types/ModelField';

export const NUMERIC_FORMATS = [
  FieldRenderFormat.USD,
  FieldRenderFormat.MONEY,
  FieldRenderFormat.PERCENTAGE,
  FieldRenderFormat.NUMBER,
  FieldRenderFormat.FLOAT,
  FieldRenderFormat.SUPERADS_SCORE
];

export interface FormatValueOpts {
  format?: FieldRenderFormat;
  currency?: string;
  countAdId?: number;
  rawValue?: boolean;
  withUnit?: boolean;
}
