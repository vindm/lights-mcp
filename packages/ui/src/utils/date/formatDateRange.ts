export interface DateFormat {
  day?: 'numeric' | '2-digit';
  month?: 'numeric' | '2-digit' | 'long' | 'short' | 'narrow';
  year?: 'numeric' | '2-digit';
  locale?: string;
  timeZone?: string;
}

export function formatDateRange<DateType extends Date>(
  from: DateType,
  to: DateType,
  opts?: DateFormat
): string | undefined {
  const defaultFormat: DateFormat = {
    locale: 'en-GB',
    day: 'numeric',
    month: 'numeric',
    year: 'numeric',
    timeZone: 'UTC'
  };
  const { locale, ...format } = opts || {};
  const mergedFormats: DateFormat = { ...defaultFormat, ...format };

  const fromFormattedParts: Intl.DateTimeFormatPart[] = new Intl.DateTimeFormat(
    locale,
    mergedFormats
  )
    .formatToParts(from)
    .filter((part) => part.type !== 'literal');

  const toFormattedParts: Intl.DateTimeFormatPart[] = new Intl.DateTimeFormat(locale, mergedFormats)
    .formatToParts(to)
    .filter((part) => part.type !== 'literal');

  if (fromFormattedParts.length > 3 || toFormattedParts.length > 3) {
    console.error('Unexpected length of formatted parts array.');
    return undefined;
  }

  const datePartsType: string[] = fromFormattedParts.map((part) => part.type);

  if (
    fromFormattedParts.map((i) => i.value).join('') ===
    toFormattedParts.map((i) => i.value).join('')
  ) {
    return datePartsType
      .map((type, index) => [
        index === 0 ? '' : type === 'year' ? ', ' : ' ',
        getDatePartValueByType(type, fromFormattedParts)
      ])
      .flat()
      .filter(Boolean)
      .join('');
  }

  if (from.getUTCMonth() === to.getUTCMonth() && from.getUTCFullYear() === to.getUTCFullYear()) {
    const fromFormat = getDatePartValueByType('day', fromFormattedParts);
    const toFormat = getDatePartValueByType('day', toFormattedParts);

    return datePartsType
      .map((type, index) => [
        index === 0 ? '' : type === 'year' ? ', ' : ' ',
        type === 'day'
          ? `${fromFormat} - ${toFormat}`
          : getDatePartValueByType(type, fromFormattedParts)
      ])
      .flat()
      .filter(Boolean)
      .join('');
  }

  if (from.getUTCFullYear() === to.getUTCFullYear()) {
    const fromFormat: string[] = [];
    const toFormat: string[] = [];

    datePartsType
      .filter((type) => type !== 'year')
      .forEach((type, index) => {
        fromFormat.push(index === 0 ? '' : ' ', getDatePartValueByType(type, fromFormattedParts));
        toFormat.push(index === 0 ? '' : ' ', getDatePartValueByType(type, toFormattedParts));
      });

    return `${fromFormat.filter(Boolean).join('')} - ${toFormat.filter(Boolean).join('')}, ${getDatePartValueByType('year', fromFormattedParts)}`;
  }

  const fromFormat: string[] = [];
  const toFormat: string[] = [];

  datePartsType.forEach((type, index) => {
    fromFormat.push(
      index === 0 ? '' : type === 'year' ? ', ' : ' ',
      getDatePartValueByType(type, fromFormattedParts)
    );
    toFormat.push(
      index === 0 ? '' : type === 'year' ? ', ' : ' ',
      getDatePartValueByType(type, toFormattedParts)
    );
  });

  return `${fromFormat.filter(Boolean).join('')} - ${toFormat.filter(Boolean).join('')}`;
}

function getDatePartValueByType(type: string, dateParts: Intl.DateTimeFormatPart[]): string {
  return dateParts.filter((part) => part.type === type)[0].value;
}
