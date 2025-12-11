import { TickFormatter } from '@visx/axis';
import { scaleLinear, scaleLog } from '@visx/scale';
import { useCallback, useContext, useMemo } from 'react';
import { AxisScaleType } from '#/packages/model/types/AdBreakdownChartSettingsModel';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { FieldRenderFormat } from '#/packages/model-field/types/ModelField';
import { formatValueShort } from '#/packages/model-field/utils/format/formatValueShort';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { generateLogTickValues } from '#/src/components/visualizations/Chart/scale/generateLogTickValues';
import { AnyYScale } from '#/src/components/visualizations/Chart/types';
import { axisTickFormat } from '#/src/components/visualizations/LineChart/utils';

export const useAxisScale = (props: {
  key: string;
  relative: boolean;
  scale: AnyYScale;
  scaleType: AxisScaleType;
  height: number;
}) => {
  const { relative, height, scale: initialScale, scaleType, key } = props;
  const { adsAccountIds, currency } = useContext(ChartContext);
  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const scale: AnyYScale = useMemo(
    () =>
      relative
        ? scaleType === 'log'
          ? scaleLog({
              nice: true,
              round: true,
              clamp: true,
              domain: [0.1, 100],
              range: initialScale?.range()
            })
          : scaleLinear({
              domain: [0, 100],
              range: initialScale?.range()
            })
        : initialScale,
    [relative, initialScale, scaleType]
  );

  const tickFormat: TickFormatter<unknown> = useCallback(
    (v) => {
      return key
        ? relative
          ? formatValueShort(v / 100, { format: FieldRenderFormat.PERCENTAGE, currency })
          : axisTickFormat(key, v, modelFieldsMap, currency)
        : '';
    },
    [key, modelFieldsMap, currency, relative]
  );

  const tickValues = useMemo(() => {
    return scaleType === 'log'
      ? relative
        ? relativeLogTickValues
        : generateLogTickValues(scale, Math.max(Math.round(height / 80), 2))
      : undefined;
  }, [scaleType, relative, relativeLogTickValues, scale, height]);

  return {
    scale,
    tickFormat,
    tickValues
  };
};

const relativeLogTickValues = [0.1, 0.3, 1, 3, 10, 30, 100];
