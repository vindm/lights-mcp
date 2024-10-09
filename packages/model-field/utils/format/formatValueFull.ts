import { FieldRenderFormat } from '#/packages/model-field/types/ModelField';
import { formatURLLabel } from '#/packages/ui/src/utils/format/formatURLLabel';
import { getNumberFormatter } from '#/packages/ui/src/utils/format/getNumberFormatter';

export function formatValueFull(
  value: string | number | null,
  format?: FieldRenderFormat,
  currency?: string
): string {
  const numeral = getNumberFormatter(currency);

  if (value === null || value === '') {
    return 'None';
  }

  if (format === FieldRenderFormat.STRING || format === FieldRenderFormat.FACEBOOK_PAGE) {
    return value?.toString();
  }

  if (format == FieldRenderFormat.URL) {
    return formatURLLabel(value as string);
  }

  if (format === FieldRenderFormat.BOOLEAN) {
    return value ? 'Yes' : 'No';
  }

  const numericValue = value as number;

  if (format == FieldRenderFormat.PERCENTAGE) {
    return numeral(numericValue < 0.01 ? '.3~%' : '.2~%')(numericValue);
  }

  if (format === FieldRenderFormat.USD || format === FieldRenderFormat.MONEY) {
    return numeral(numericValue < 1 ? '$.5~f' : '$,.2~f')(numericValue);
  }

  if (format === FieldRenderFormat.NUMBER || format === FieldRenderFormat.FLOAT) {
    return numericValue < 10 ? numeral(',.5~f')(numericValue) : numeral(',.2~f')(numericValue);
  }

  return value?.toString();
}
