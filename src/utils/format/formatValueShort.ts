import { FieldRenderFormat } from '#/src/types/ModelField';
import { formatURLLabel } from '#/src/utils/format/formatURLLabel';
import { getNumberFormatter } from '#/src/utils/format/getNumberFormatter';

export function formatValueShort(
  value: string | number,
  format?: FieldRenderFormat,
  currency?: string
) {
  if (value == null) {
    return 'None';
  }

  const numeral = getNumberFormatter(currency);

  if (format === FieldRenderFormat.STRING || format === FieldRenderFormat.FACEBOOK_PAGE) {
    return value;
  }

  if (format == FieldRenderFormat.URL) {
    return formatURLLabel(value as string);
  }

  const numericValue = value as number;

  if (format == FieldRenderFormat.PERCENTAGE) {
    return numeral(numericValue < 1 ? '.2~%' : '.2~%')(numericValue);
  }

  if (format == FieldRenderFormat.USD || format === FieldRenderFormat.MONEY) {
    return numeral(numericValue < 1 ? '$.2~f' : '$.2~s')(numericValue);
  }

  if (format === FieldRenderFormat.NUMBER || format === FieldRenderFormat.FLOAT) {
    return numeral(numericValue < 1 ? '.3~f' : '.2~s')(numericValue);
  }

  return value;
}
