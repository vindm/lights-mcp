import { useMemo } from 'react';
import { ChartType } from '#/packages/model/types/ChartType';
import { visualizationsConfig } from '#/packages/model/visualizationsConfig';
import { ModelFieldType } from '#/packages/model-field/types/ModelField';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';
import {
  useColumnsColorScale,
  useRowsColorScale
} from '#/src/components/visualizations/Chart/scale/useColorScale';
import { placeholderColorScale } from '#/src/components/visualizations/utils';

export const useVisualizationColorScales = (props: {
  rows?: string[];
  columns?: string[];
  selectedVisualization: ChartType;
  showPlaceholder?: boolean;
  modelFieldsMap?: ModelFieldsMap;
}) => {
  const { rows, columns, showPlaceholder, selectedVisualization, modelFieldsMap } = props;

  const config = visualizationsConfig[selectedVisualization];

  const finalColumns = useMemo<string[]>(
    () =>
      columns
        ?.map((c) => {
          const field = modelFieldsMap?.get(c);

          if (
            field?.visible &&
            [
              ModelFieldType.MEASUREMENT,
              ModelFieldType.CALCULATED,
              ModelFieldType.DYNAMIC_MEASUREMENT
            ].includes(field?.fieldType)
          ) {
            return c;
          }
        })
        .filter(Boolean) as string[],
    [columns, modelFieldsMap]
  );

  const useColumnsBaseColor =
    !(selectedVisualization === ChartType.LINE && rows?.length === 1) &&
    config?.useColumnsBaseColor;

  const rowColorScale = useRowsColorScale({
    rows,
    showPlaceholder,
    useBaseColor: !useColumnsBaseColor
  });

  const columnColorScale = useColumnsColorScale({
    columns: finalColumns,
    showPlaceholder,
    useBaseColor: Boolean(useColumnsBaseColor)
  });

  return {
    rowColorScale,
    columnColorScale,
    placeholderColorScale
  };
};
