import {
  useColumnsColorScale,
  useRowsColorScale
} from '#/src/components/visualizations/Chart/scale/useColorScale';
import { visualizationConfigs } from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import { ChartType } from '#/src/types/ChartType';

export const useVisualizationColorScales = (props: {
  selectedRows?: string[];
  selectedColumns?: string[];
  selectedVisualization: ChartType;
  showPlaceholder?: boolean;
  useColumnsBaseColor?: boolean;
}) => {
  const config = visualizationConfigs[props.selectedVisualization];

  const { selectedRows, selectedColumns, showPlaceholder } = props;

  const rowColorScale = useRowsColorScale({
    rows: selectedRows,
    useBaseColor: !config.useColumnsBaseColor,
    showPlaceholder
  });
  const columnColorScale = useColumnsColorScale({
    columns: selectedColumns,
    useBaseColor: config.useColumnsBaseColor,
    showPlaceholder
  });

  return {
    rowColorScale,
    columnColorScale
  };
};
