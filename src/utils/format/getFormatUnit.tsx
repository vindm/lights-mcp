import { FieldRenderFormat } from '#/packages/model-fields/types/ModelField';
import { getCurrencyConfig } from '#/src/utils/format/getCurrencyConfig';
import { NUMERIC_FORMATS } from '#/src/utils/format/types';

const UNITS = {
  [FieldRenderFormat.PERCENTAGE]: '%'
};

export const getFormatUnit = (format: FieldRenderFormat, currency?: string) => {
  if (NUMERIC_FORMATS.includes(format)) {
    const unit =
      format === FieldRenderFormat.MONEY || format === FieldRenderFormat.USD
        ? getCurrencyConfig(currency)?.sign
        : UNITS[format as FieldRenderFormat.PERCENTAGE];

    return unit;
  }
};
