import { FieldRenderFormat } from '#/packages/model-field/types/ModelField';
import { NUMERIC_FORMATS } from '#/packages/model-field/utils/format/types';
import { getCurrencyConfig } from '#/packages/ui/src/utils/format/getCurrencyConfig';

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
