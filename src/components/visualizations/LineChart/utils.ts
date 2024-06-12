import { setHours, setMinutes, setSeconds } from 'date-fns';
import { Data } from '#/src/components/visualizations/LineChart/types';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import { formatValueFull } from '#/src/utils/format/formatValueFull';
import { formatValueShort } from '#/src/utils/format/formatValueShort';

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

export const normalizeData = (data: Data[]) =>
  data.map((item: Data) => ({
    ...item,
    ['dateStart']:
      item['dateStart'] &&
      new Date(setSeconds(setMinutes(setHours(item['dateStart'], 0), 0), 0)).getTime()
  }));

export enum SummaryField {
  FROM_PREV_FRAME = 'fromPrevPeriod',
  OF_FRAME_TOTAL = 'ofFrameTotal',
  OF_GROUP_TOTAL = 'ofGroupTotal',
  FROM_AVERAGE = 'fromAverage'
}

export const buildSummary = ({ datum, groupTotal, frameTotal, prevY, yKey, average }) => {
  return {
    [SummaryField.FROM_PREV_FRAME]: prevY ? (datum[yKey] - prevY) / prevY : 0,
    [SummaryField.OF_FRAME_TOTAL]: datum[yKey] / frameTotal,
    [SummaryField.OF_GROUP_TOTAL]: datum[yKey] / groupTotal
  };
};
