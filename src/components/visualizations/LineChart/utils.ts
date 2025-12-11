import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';
import { formatValueFull } from '#/packages/model-field/utils/format/formatValueFull';
import { formatValueShort } from '#/packages/model-field/utils/format/formatValueShort';
import { Data, Datum } from '#/src/components/visualizations/LineChart/types';

export const axisTickFormat = (
  propertyName: string,
  value: any,
  modelFieldsMap?: ModelFieldsMap,
  currency?: string
) => {
  const renderFormat = modelFieldsMap?.get(propertyName)?.renderFormat;

  return formatValueShort(value, { format: renderFormat, currency, rawValue: true });
};
export const getFieldLabel = (
  propertyName: string,
  value: any,
  modelFieldsMap: ModelFieldsMap,
  currency?: string,
  countAdId?: number
) => {
  const format = modelFieldsMap?.get(propertyName)?.renderFormat;

  return formatValueFull(value, { format, currency, countAdId });
};

export const normalizeData = (data: Data[], key: string) =>
  data.map((item: Data) => {
    let normalizedDateStart = item['dateStart'];

    if (normalizedDateStart) {
      const date = new Date(normalizedDateStart);
      date.setUTCHours(0, 0, 0, 0);
      normalizedDateStart = date.getTime();
    }

    return {
      ...item,
      [key]: item[key] || 0,
      ['dateStart']: normalizedDateStart
    };
  });

export enum SummaryField {
  FROM_PREV_FRAME = 'fromPrevPeriod',
  OF_FRAME_TOTAL = 'ofFrameTotal',
  OF_GROUP_TOTAL = 'ofGroupTotal',
  FROM_AVERAGE = 'fromAverage',
  FROM_COMPARE = 'fromCompare'
}

export type DatumSummary = Partial<Record<SummaryField, number>>;

export const buildSummary = (props: {
  datum: Datum;
  average?: number;
  frameTotal: number;
  groupTotal: number;
  prevY: number;
  getters;
}): DatumSummary => {
  const { datum, groupTotal, frameTotal, prevY, getters } = props;

  return {
    [SummaryField.FROM_PREV_FRAME]: prevY ? (getters.y(datum) - prevY) / prevY : Infinity,
    [SummaryField.OF_FRAME_TOTAL]: frameTotal ? getters.y(datum) / frameTotal : Infinity,
    [SummaryField.OF_GROUP_TOTAL]: groupTotal ? getters.y(datum) / groupTotal : Infinity
  };
};
