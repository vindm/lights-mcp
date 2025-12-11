import { FieldRenderFormat } from '#/packages/model-field/types/ModelField';
import { FormatValueOpts } from '#/packages/model-field/utils/format/types';
import { formatURLLabel } from '#/packages/ui/src/utils/format/formatURLLabel';
import { getNumberFormatter } from '#/packages/ui/src/utils/format/getNumberFormatter';
import { getActiveAdsLabel } from '../getActiveAdsLabel';
import { getSuperadsScoreLabel } from '../getSuperadsScoreLabel';

export function formatValueFull(
  value: string | number | null | undefined,
  opts?: FormatValueOpts
): string | React.ReactNode {
  const { format, currency, countAdId, rawValue, withUnit = true } = opts || {};

  if (format === FieldRenderFormat.SUPERADS_SCORE) {
    return getSuperadsScoreLabel(value, rawValue);
  }

  if (value === null || value === '' || value === undefined) {
    return 'None';
  }

  if (format === FieldRenderFormat.STRING || format === FieldRenderFormat.FACEBOOK_PAGE) {
    return value.toString();
  }

  if (format == FieldRenderFormat.URL) {
    return formatURLLabel(value as string);
  }

  if (format === FieldRenderFormat.BOOLEAN) {
    return value ? 'Yes' : 'No';
  }

  const numericValue = value as number;
  const numeral = getNumberFormatter(currency);

  if (format == FieldRenderFormat.PERCENTAGE) {
    if (isNaN(numericValue)) {
      return 'None';
    }
    const unit = withUnit ? '%' : '';
    return numeral(`.2~${unit}`)(numericValue);
  }

  if (format === FieldRenderFormat.USD || format === FieldRenderFormat.MONEY) {
    if (isNaN(numericValue)) {
      return 'None';
    }

    const unit = withUnit ? '$' : '';
    return numeral(Math.abs(numericValue) < 1 ? `${unit}.2~f` : `${unit},.2~f`)(numericValue);
  }

  if (format === FieldRenderFormat.NUMBER || format === FieldRenderFormat.FLOAT) {
    if (isNaN(numericValue)) {
      return 'None';
    }
    return numeral(',.2~f')(numericValue);
  }

  if (format === FieldRenderFormat.ACTIVE_STATUS) {
    return getActiveAdsLabel(numericValue, countAdId, rawValue);
  }

  return value?.toString();
}
