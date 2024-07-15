import { useMemo } from 'react';
import {
  useColumnsColorScale,
  useRowsColorScale
} from '#/src/components/visualizations/Chart/scale/useColorScale';
import { placeholderColorScale } from '#/src/components/visualizations/utils';
import { visualizationConfigs } from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import { AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { ModelFieldType } from '#/src/types/ModelField';

export const useVisualizationColorScales = (props: {
  rows?: string[];
  columns: AdBreakdownSpecsColumn[];
  selectedVisualization: ChartType;
  showPlaceholder?: boolean;
  modelFieldsMap?: ModelFieldsMap;
}) => {
  const { rows, columns, showPlaceholder, selectedVisualization, modelFieldsMap } = props;

  const config = visualizationConfigs[selectedVisualization];

  const finalColumns = useMemo<string[]>(
    () =>
      columns
        .map((c) => {
          const field = modelFieldsMap?.get(c.propertyName);

          if (
            field?.visible &&
            [ModelFieldType.MEASUREMENT, ModelFieldType.CALCULATED].includes(field?.fieldType)
          ) {
            return c.propertyName;
          }
        })
        .filter(Boolean) as string[],
    [columns, modelFieldsMap]
  );

  const rowColorScale = useRowsColorScale({
    rows,
    showPlaceholder,
    useBaseColor: !config?.useColumnsBaseColor
  });

  const columnColorScale = useColumnsColorScale({
    columns: finalColumns,
    showPlaceholder,
    useBaseColor: Boolean(config?.useColumnsBaseColor)
  });

  return {
    rowColorScale,
    columnColorScale,
    placeholderColorScale
  };
};
