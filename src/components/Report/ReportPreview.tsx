import { ParentSize } from '@visx/responsive';
import React from 'react';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { useVisualizationFocusedAxesState } from '#/packages/model/hooks/AdBreakdownModel/visualization/useVisualizationFocusedAxesState';
import {
  AdBreakdownModel,
  AdBreakdownSpecsLayoutMode
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { getBreakdownsPropertyNames } from '#/packages/model-field/utils/getBreakdownsPropertyNames';
import { classNames } from '#/packages/ui';
import { AdBreakdownVisualizationProps } from '#/src/components/Report/ReportVisualizations';
import { AdBreakdownChart } from '#/src/components/visualizations/AdBreakdownChart';
import { useSelectedColumns } from '#/src/components/visualizations/useSelectedColumnsState';
import { normalizeKey } from '#/src/components/visualizations/utils';
import { TablePreview } from './TablePreview';

export const ReportPreview: React.FC<{
  id: ContentItem['id'];
  size: AdBreakdownVisualizationProps['size'];
  height?: number;
  publicMode?: boolean;
  model: AdBreakdownModel;
  selectedVisualization?: ChartType;
  collectionPreview?: boolean;
}> = (props) => {
  const {
    id,
    model,
    height = 112,
    selectedVisualization,
    size,
    publicMode,
    collectionPreview
  } = props;
  const [selectedColumns] = useSelectedColumns({ model });
  const focusedAxes = useVisualizationFocusedAxesState();
  const isTableMode = model.modelData.layout.mode === AdBreakdownSpecsLayoutMode.TABLE;

  return (
    <div
      className={classNames(
        'flex-0 w-full h-full relative rounded-t overflow-hidden',
        selectedVisualization === ChartType.GALLERY && !isTableMode
          ? 'p-2 pb-0'
          : selectedVisualization &&
              [ChartType.BAR, ChartType.BAR_STACKED].includes(selectedVisualization) &&
              !isTableMode
            ? 'px-1'
            : '',
        collectionPreview && 'rounded'
      )}
    >
      <ParentSize>
        {({ width }) => {
          return isTableMode ? (
            <TablePreview collectionPreview={collectionPreview} height={height} />
          ) : (
            <AdBreakdownChart
              id={`${id}-${normalizeKey(getBreakdownsPropertyNames(model.modelData.config.breakdowns).join('_'))}`}
              model={model}
              width={width}
              height={selectedVisualization === ChartType.GALLERY ? height - 8 : height}
              size={size}
              disableUI
              disableScales
              focusedAxes={focusedAxes}
              publicMode={publicMode}
              selectedColumns={selectedColumns}
            />
          );
        }}
      </ParentSize>
    </div>
  );
};
