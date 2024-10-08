import { useMemo } from 'react';
import { ModelFieldsMap } from '#/packages/model-fields/hooks/useModelFields';
import { ModelFieldType } from '#/packages/model-fields/types/ModelField';
import {
  useColumnsColorScale,
  useRowsColorScale
} from '#/src/components/visualizations/Chart/scale/useColorScale';
import { placeholderColorScale } from '#/src/components/visualizations/utils';
import { visualizationsConfig } from '#/src/config/visualizationsConfig';
import { ChartType } from '#/src/types/ChartType';

export const useVisualizationColorScales = (props: {
  rows?: string[];
  columns: string[];
  selectedVisualization: ChartType;
  showPlaceholder?: boolean;
  disableScales?: boolean;
  modelFieldsMap?: ModelFieldsMap;
}) => {
  const { rows, columns, showPlaceholder, disableScales, selectedVisualization, modelFieldsMap } =
    props;

  const config = visualizationsConfig[selectedVisualization];

  const finalColumns = useMemo<string[]>(
    () =>
      columns
        .map((c) => {
          const field = modelFieldsMap?.get(c);

          if (
            field?.visible &&
            [ModelFieldType.MEASUREMENT, ModelFieldType.CALCULATED].includes(field?.fieldType)
          ) {
            return c;
          }
        })
        .filter(Boolean) as string[],
    [columns, modelFieldsMap, disableScales]
  );

  const rowColorScale = useRowsColorScale({
    rows,
    showPlaceholder,
    disableScales,
    useBaseColor: !config?.useColumnsBaseColor
  });

  const columnColorScale = useColumnsColorScale({
    columns: finalColumns,
    showPlaceholder,
    disableScales,
    useBaseColor: Boolean(config?.useColumnsBaseColor)
  });

  return {
    rowColorScale,
    columnColorScale,
    placeholderColorScale
  };
};
