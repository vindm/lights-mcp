import { useCallback, useMemo } from 'react';
import {
  useColumnsColorScale,
  useRowsColorScale
} from '#/src/components/visualizations/Chart/scale/useColorScale';
import { ColorScale } from '#/src/components/visualizations/utils';
import { NOT_MEASURABLE_MODEL_FIELDS } from '#/src/constants/modelFields';
import { VisualizationFocusedAxesState } from '#/src/hooks/AdBreakdownModel/useChartSettingsModel';
import { visualizationConfigs } from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import { AdBreakdownSpecsColumn, AxisAssignment } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const useVisualizationColorScales = (props: {
  modelColumns: AdBreakdownSpecsColumn[];
  selectedRows?: string[];
  // selectedColumns?: string[];
  selectedVisualization: ChartType;
  showPlaceholder?: boolean;
  useColumnsBaseColor?: boolean;
  rowAxis?: AxisAssignment;
  columnAxis?: AxisAssignment;
  getAxisFocusedKey?: VisualizationFocusedAxesState['getAxisFocusedKey'];
}) => {
  const config = visualizationConfigs[props.selectedVisualization];

  const {
    modelColumns,
    selectedRows,
    showPlaceholder,
    rowAxis = config.rowAxis || AxisAssignment.SERIES,
    columnAxis = config.columnAxis || AxisAssignment.X,
    getAxisFocusedKey
  } = props;

  const selectedColumns = useMemo(
    () =>
      modelColumns
        .filter((c) => !NOT_MEASURABLE_MODEL_FIELDS.includes(c.propertyName))
        .map((c) => c.propertyName),
    [modelColumns]
  );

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

  const focusedRowAxisKey = rowAxis && getAxisFocusedKey?.(rowAxis);
  const focusedColumnKey = columnAxis && getAxisFocusedKey?.(columnAxis);

  const rowColorScaleWithFocus: ColorScale = useCallback(
    (key, ...rest) => {
      const color = rowColorScale(key, ...rest);

      if (!config.useColumnsBaseColor || !focusedRowAxisKey || key === focusedRowAxisKey) {
        return color;
      }

      return `${color}/30`;
    },
    [rowColorScale, focusedRowAxisKey]
  );

  const columnColorScaleWithFocus: ColorScale = useCallback(
    (key, ...rest) => {
      const color = columnColorScale(key, ...rest);

      if (config.useColumnsBaseColor || !focusedColumnKey || key === focusedColumnKey) {
        return color;
      }

      return `${color}/20`;
    },
    [columnColorScale, focusedColumnKey, config.useColumnsBaseColor]
  );

  return {
    rowColorScale: rowColorScaleWithFocus,
    columnColorScale: columnColorScaleWithFocus
  };
};
