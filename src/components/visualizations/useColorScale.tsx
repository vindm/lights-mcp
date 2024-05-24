import { scaleOrdinal } from '@visx/scale';
import { useMemo } from 'react';
import { ChartType } from '#/src/types/ChartType';

export const baseColorScale = 'primary-5';
export const accentColorsScale = Array(8)
  .fill('')
  .map((_, i) => `accent-${i + 1}`);

export const useRowsColorScale = (props: { rows?: string[]; visualization: ChartType }) => {
  const { rows, visualization } = props;

  return useMemo(
    () =>
      scaleOrdinal<string, string>({
        domain: rows || [],
        range:
          visualization === ChartType.LINE || visualization === ChartType.LINE_STACKED
            ? accentColorsScale
            : [baseColorScale]
      }),
    [rows, visualization]
  );
};

export const useColumnsColorScale = (props: { columns?: string[]; visualization: ChartType }) => {
  const { columns, visualization } = props;

  return useMemo(
    () =>
      scaleOrdinal<string, string>({
        domain: columns || [],
        range:
          visualization === ChartType.LINE || visualization === ChartType.LINE_STACKED
            ? [baseColorScale]
            : accentColorsScale
      }),
    [columns, visualization]
  );
};
