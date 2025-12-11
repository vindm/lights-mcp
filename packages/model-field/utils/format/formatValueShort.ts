import { FieldRenderFormat } from '#/packages/model-field/types/ModelField';
import { FormatValueOpts } from '#/packages/model-field/utils/format/types';
import { formatURLLabel } from '#/packages/ui/src/utils/format/formatURLLabel';
import { getNumberFormatter } from '#/packages/ui/src/utils/format/getNumberFormatter';
import { getActiveAdsLabel } from '../getActiveAdsLabel';
import { getSuperadsScoreLabel } from '../getSuperadsScoreLabel';

export function formatValueShort(value: string | number, opts?: FormatValueOpts) {
  const { format, currency, countAdId, rawValue, withUnit = true } = opts || {};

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
  const absNumericValue = Math.abs(numericValue);

  if (format === FieldRenderFormat.NUMBER) {
    return numeral(
      absNumericValue > 999
        ? '.3~s'
        : absNumericValue > 99
          ? '.1~f'
          : absNumericValue >= 1
            ? '.2~f'
            : '.3~f'
    )(absNumericValue === 0 ? 0 : Math.max(0.01, absNumericValue) * (numericValue < 0 ? -1 : 1));
  }

  if (format === FieldRenderFormat.FLOAT) {
    const val = numeral(absNumericValue > 999 ? '.3~s' : absNumericValue >= 1 ? '.2~f' : '.3~f')(
      absNumericValue === 0 ? 0 : Math.max(0.01, absNumericValue) * (numericValue < 0 ? -1 : 1)
    );

    return absNumericValue > 999 || val.includes('.') ? val : val + '.0';
  }

  if (format === FieldRenderFormat.USD || format === FieldRenderFormat.MONEY) {
    return numeral(
      `$${absNumericValue > 999 ? '.2~s' : absNumericValue > 99 ? '.0~f' : absNumericValue >= 1 ? '.1~f' : '.2~f'}`
    )(absNumericValue === 0 ? 0 : Math.max(0.01, absNumericValue) * (numericValue < 0 ? -1 : 1));
  }

  if (format === FieldRenderFormat.PERCENTAGE) {
    const unit = withUnit ? '%' : '';
    return numeral(absNumericValue >= 0.01 ? `.0~${unit}` : `.1~${unit}`)(
      Math.max(absNumericValue, 0.0001) * (numericValue < 0 ? -1 : 1)
    );
  }

  if (format === FieldRenderFormat.SUPERADS_SCORE) {
    return getSuperadsScoreLabel(value, rawValue);
  }

  if (format === FieldRenderFormat.ACTIVE_STATUS) {
    return getActiveAdsLabel(numericValue, countAdId, rawValue);
  }

  return value;
}
