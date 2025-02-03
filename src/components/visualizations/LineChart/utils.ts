import { setHours, setMinutes, setSeconds } from 'date-fns';
import { ModelFieldsMap } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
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

  return formatValueShort(value, renderFormat, currency);
};
export const getFieldLabel = (
  propertyName: string,
  value: any,
  modelFieldsMap: ModelFieldsMap,
  currency?: string
) => {
  const format = modelFieldsMap?.get(propertyName)?.renderFormat;

  return formatValueFull(value, format, currency);
};

export const normalizeData = (data: Data[], key) =>
  data.map((item: Data) => ({
    ...item,
    [key]: item[key] || 0,
    ['dateStart']:
      item['dateStart'] &&
      new Date(setSeconds(setMinutes(setHours(item['dateStart'], 0), 0), 0)).getTime()
  }));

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
  compare: number;
  average?: number;
  frameTotal: number;
  groupTotal: number;
  prevY: number;
  yKey: string;
}): DatumSummary => {
  const { datum, groupTotal, frameTotal, compare, prevY, yKey, average } = props;

  if (compare) {
    return {
      [SummaryField.FROM_COMPARE]: compare ? (datum[yKey] - compare) / compare : 0
    };
  }

  return {
    [SummaryField.FROM_PREV_FRAME]: prevY ? (datum[yKey] - prevY) / prevY : Infinity,
    [SummaryField.OF_FRAME_TOTAL]: frameTotal ? datum[yKey] / frameTotal : Infinity,
    [SummaryField.OF_GROUP_TOTAL]: groupTotal ? datum[yKey] / groupTotal : Infinity
  };
};
