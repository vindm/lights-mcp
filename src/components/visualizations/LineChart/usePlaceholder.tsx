import { useMemo } from 'react';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import { FieldQuery } from '#/src/types/FieldQuery';

export const usePlaceholder = (props) => {
  const { count, breakdown, model } = props;

  const placeholderMeasurements = useMemo(
    () =>
      model
        ? model
            .compileForViz(ChartType.LINE)
            .fields.filter((it: FieldQuery) => !['FILTER', 'SORT'].includes(it.type))
            .map((it: FieldQuery) => it.name)
            .filter(
              (it: FieldQuery['name']) =>
                !['thumbnailUrl', 'countAdId', 'adName', breakdown].includes(it)
            )
        : ['key-1'],
    [model, breakdown]
  );

  const placeholderData: Record<string, any>[] = useMemo(
    () => getPlaceholderData(count, breakdown, placeholderMeasurements),
    [placeholderMeasurements, count, breakdown]
  );
  const placeholderKeys = useMemo(
    () => Array.from(new Set(placeholderData.map((p) => p[breakdown]))),
    [placeholderData, breakdown]
  );

  return {
    measurements: placeholderMeasurements,
    data: placeholderData,
    keys: placeholderKeys
  };
};

const getPlaceholderData = (count, loadedBreakdown: Breakdown, measurements: string[]) => {
  return [
    new Date('01/04/2024'),
    new Date('01/05/2024'),
    new Date('01/06/2024'),
    new Date('01/07/2024'),
    new Date('01/08/2024')
  ].reduce((acc, date, j) => {
    return [
      ...acc,
      ...new Array(count).fill('').map((_, i) => ({
        [loadedBreakdown]: 'placeholder' + i,
        dateStart: date,
        [measurements[0]]:
          (i || 1) * 0.1 + (j || 1) * 0.1 + (j % 2 ? 1 : -1) * (i % 2 ? -1 : 1) * 0.1
      }))
    ];
  }, []);
};
