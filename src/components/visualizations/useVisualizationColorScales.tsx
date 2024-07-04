import { useMemo } from 'react';
import {
  useColumnsColorScale,
  useRowsColorScale
} from '#/src/components/visualizations/Chart/scale/useColorScale';
import { placeholderColorScale } from '#/src/components/visualizations/utils';
import { visualizationConfigs } from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import { ChartType } from '#/src/types/ChartType';

export const useVisualizationColorScales = (props: {
  rows?: string[];
  columns?: string[];
  selectedVisualization: ChartType;
  showPlaceholder?: boolean;
  modelFieldsMap?: ModelFieldsMap;
}) => {
  const { rows, columns, showPlaceholder, selectedVisualization } = props;

  const config = visualizationConfigs[selectedVisualization];

  const rowColorScale = useRowsColorScale({
    rows,
    showPlaceholder,
    useBaseColor: !config?.useColumnsBaseColor
  });

  const columnColorScale = useColumnsColorScale({
    columns: columns,
    showPlaceholder,
    useBaseColor: Boolean(config?.useColumnsBaseColor)
  });

  return {
    rowColorScale,
    columnColorScale,
    placeholderColorScale
  };
};
