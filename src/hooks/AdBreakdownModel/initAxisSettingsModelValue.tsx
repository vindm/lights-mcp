import type { IAxisKeyOption } from '#/src/components/visualizations/Chart/settings/createAxisKeyOptions';
import {
  AxisConfig,
  AxisScaleType,
  AxisType,
  XAxisType,
  YAxisType
} from '#/src/types/AdBreakdownChartSettingsModel';

export type AxisSettingsModelValue = AxisConfig;

export const initAxisSettingsModelValue = (props: {
  config?: AxisConfig;
  xKeyOptions: IAxisKeyOption[];
  yKeyOptions: IAxisKeyOption[];
  includeThumbnail?: boolean;
}): AxisSettingsModelValue => {
  const { config = {} as AxisConfig, yKeyOptions, xKeyOptions, includeThumbnail } = props;

  const yLeftAxisKeys =
    config[AxisType.Y]?.[YAxisType.LEFT]?.keys ??
    ((yKeyOptions.length <= 2 ? [yKeyOptions[0]?.value] : []) as IAxisKeyOption['value'][]);
  const yRightAxisKeys =
    config[AxisType.Y]?.[YAxisType.RIGHT]?.keys ??
    ((yKeyOptions.length === 2 ? [yKeyOptions[1]?.value] : []) as IAxisKeyOption['value'][]);
  const xBottomAxisKeys =
    config[AxisType.X]?.[XAxisType.BOTTOM]?.keys ??
    ((xKeyOptions.length <= 2 ? [xKeyOptions[0]?.value] : []) as IAxisKeyOption['value'][]);
  const xTopAxisKeys =
    config[AxisType.X]?.[XAxisType.TOP]?.keys ??
    ((xKeyOptions.length === 2 ? [xKeyOptions[1]?.value] : []) as IAxisKeyOption['value'][]);

  return {
    [AxisType.Y]: {
      [YAxisType.LEFT]: {
        keys: yLeftAxisKeys,
        scale: config[AxisType.Y]?.[YAxisType.LEFT]?.scale ?? AxisScaleType.LINEAR,
        guidelines: config[AxisType.Y]?.[YAxisType.LEFT]?.guidelines ?? true
      },
      [YAxisType.RIGHT]: {
        keys: yRightAxisKeys,
        scale: config[AxisType.Y]?.[YAxisType.RIGHT]?.scale ?? AxisScaleType.LINEAR,
        guidelines: config[AxisType.Y]?.[YAxisType.RIGHT]?.guidelines ?? true
      }
    },
    [AxisType.X]: {
      [XAxisType.BOTTOM]: {
        keys: xBottomAxisKeys,
        scale: config[AxisType.X]?.[XAxisType.BOTTOM]?.scale ?? AxisScaleType.LINEAR,
        thumbnails: config[AxisType.X]?.[XAxisType.BOTTOM]?.thumbnails ?? includeThumbnail,
        guidelines: config[AxisType.X]?.[XAxisType.BOTTOM]?.guidelines ?? false
      },
      [XAxisType.TOP]: {
        keys: xTopAxisKeys,
        scale: config[AxisType.X]?.[XAxisType.TOP]?.scale ?? AxisScaleType.LINEAR,
        thumbnails: config[AxisType.X]?.[XAxisType.TOP]?.thumbnails ?? includeThumbnail,
        guidelines: config[AxisType.X]?.[XAxisType.TOP]?.guidelines ?? false
      }
    }
  };
};
