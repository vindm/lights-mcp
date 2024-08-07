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

  if (format === FieldRenderFormat.NUMBER) {
    return numeral(
      numericValue > 999 ? '.3~s' : numericValue > 99 ? '.1~f' : numericValue >= 1 ? '.2~f' : '.3~f'
    )(numericValue === 0 ? 0 : Math.max(0.01, numericValue));
  }

  if (format === FieldRenderFormat.FLOAT) {
    const val = numeral(numericValue > 999 ? '.3~s' : numericValue >= 1 ? '.2~f' : '.3~f')(
      numericValue === 0 ? 0 : Math.max(0.01, numericValue)
    );

    return numericValue > 999 || val.includes('.') ? val : val + '.0';
  }

  if (format === FieldRenderFormat.USD || format === FieldRenderFormat.MONEY) {
    return numeral(
      `$${numericValue > 999 ? '.2~s' : numericValue > 99 ? '.0~f' : numericValue >= 1 ? '.1~f' : '.2~f'}`
    )(numericValue === 0 ? 0 : Math.max(0.01, numericValue));
  }

  if (format === FieldRenderFormat.PERCENTAGE) {
    console.log(
      numericValue,
      Math.max(Math.abs(numericValue === 0 ? 0 : numericValue), 0.0001) *
        (numericValue < 0 ? -1 : 1),
      numeral('.2~%')(
        Math.max(Math.abs(numericValue === 0 ? 0 : numericValue), 0.0001) *
          (numericValue < 0 ? -1 : 1)
      )
    );
    return numeral('.2~%')(
      Math.max(Math.abs(numericValue === 0 ? 0 : numericValue), 0.0001) *
        (numericValue < 0 ? -1 : 1)
    );
  }

  return value;
}
