import { TickFormatter } from '@visx/axis';
import { scaleLinear, scaleLog } from '@visx/scale';
import { useCallback, useContext, useMemo } from 'react';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { AnyYScale } from '#/src/components/visualizations/Chart/types';
import { axisTickFormat } from '#/src/components/visualizations/LineChart/utils';
import { useModelFields } from '#/src/hooks/useModelFields';
import { FieldRenderFormat } from '#/src/types/ModelField';
import { formatValueShort } from '#/src/utils/format/formatValueShort';

export const useAxisScale = (props: {
  key: string;
  relative: boolean;
  scale: AnyYScale;
  scaleType: 'linear' | 'log';
}) => {
  const { relative, scale, scaleType, key } = props;
  const { adsAccountId, currency } = useContext(ChartContext);
  const { modelFieldsMap } = useModelFields(adsAccountId);

  const logAxisScale = useMemo(
    () =>
      scaleLog({
        nice: true,
        round: true,
        clamp: true,
        domain: [0.1, 100],
        range: scale?.range()
      }),
    [scale]
  );

  const axisScale = useMemo(
    () =>
      scaleLinear({
        domain: [0, 100],
        range: scale?.range()
      }),
    [scale]
  );

  const finalScale: AnyYScale = relative ? (scaleType === 'log' ? logAxisScale : axisScale) : scale;

  const tickFormat: TickFormatter<unknown> = useCallback(
    (v) => {
      return key
        ? relative
          ? formatValueShort(v / 100, FieldRenderFormat.PERCENTAGE, currency)
          : axisTickFormat(key, v, modelFieldsMap, currency)
        : '';
    },
    [key, modelFieldsMap, currency, relative]
  );

  console.log({
    relative,
    scaleType,
    tickValues: relative && scaleType === 'log' ? relativeLogTickValues : undefined
  });

  return {
    scale: finalScale,
    tickFormat,
    tickValues: relative && scaleType === 'log' ? relativeLogTickValues : undefined
  };
};

const relativeLogTickValues = [0.1, 0.3, 1, 3, 10, 30, 100];
