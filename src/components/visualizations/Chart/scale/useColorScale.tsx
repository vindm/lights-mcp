import { scaleOrdinal } from '@visx/scale';
import { useMemo } from 'react';
import { accentColorsRange, placeholderColorScale } from '#/src/components/visualizations/utils';

const baseColorRange = ['secondary-800'];

export const useRowsColorScale = (props: {
  rows?: string[];
  showPlaceholder?: boolean;
  useBaseColor?: boolean;
}) => {
  const { rows, showPlaceholder, useBaseColor } = props;

  return useMemo(
    () =>
      showPlaceholder
        ? placeholderColorScale
        : scaleOrdinal<string, string>({
            domain: rows || [],
            range: useBaseColor ? baseColorRange : accentColorsRange
          }),
    [rows, useBaseColor, showPlaceholder]
  );
};

export const useColumnsColorScale = (props: {
  columns?: string[];
  showPlaceholder?: boolean;
  useBaseColor?: boolean;
}) => {
  const { columns, showPlaceholder, useBaseColor } = props;

  return useMemo(
    () =>
      showPlaceholder
        ? placeholderColorScale
        : scaleOrdinal<string, string>({
            domain: columns || [],
            range: useBaseColor ? baseColorRange : accentColorsRange
          }),
    [columns, useBaseColor, showPlaceholder]
  );
};
