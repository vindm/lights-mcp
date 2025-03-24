import { ParentSize } from '@visx/responsive';
import React, { memo } from 'react';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { getBreakdownsPropertyNames } from '#/packages/model-field/utils/getBreakdownsPropertyNames';
import { classNames } from '#/packages/ui';
import { AdBreakdownVisualizationProps } from '#/src/components/Report/ReportVisualizations';
import { AdBreakdownChart } from '#/src/components/visualizations/AdBreakdownChart';
import { useSelectedColumns } from '#/src/components/visualizations/useSelectedColumnsState';
import { normalizeKey } from '#/src/components/visualizations/utils';
import { useVisualizationFocusedAxesState } from '#/src/hooks/AdBreakdownModel/visualization/useVisualizationFocusedAxesState';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const ReportPreview: React.FC<{
  id: ContentItem['id'];
  size: AdBreakdownVisualizationProps['size'];
  height?: number;
  publicMode: boolean;
  model: AdBreakdownModel;
  selectedVisualization?: ChartType;
}> = memo((props) => {
  const { id, model, height = 68.636, selectedVisualization, size, publicMode } = props;
  const [selectedColumns] = useSelectedColumns({ model });
  const focusedAxes = useVisualizationFocusedAxesState();

  return (
    <div
      className={classNames(
        'flex-0 w-full h-full relative rounded-t overflow-hidden',
        selectedVisualization === ChartType.GALLERY
          ? 'p-2 pb-0'
          : [ChartType.BAR, ChartType.BAR_STACKED].includes(selectedVisualization)
            ? 'px-1'
            : ''
      )}
    >
      <ParentSize>
        {({ width }) => (
          <AdBreakdownChart
            id={`${id}-${normalizeKey(getBreakdownsPropertyNames(model.modelData.config.breakdowns).join('_'))}`}
            model={model}
            width={width}
            height={height - (selectedVisualization === ChartType.GALLERY ? -16 : -24)}
            size={size}
            disableUI
            disableScales
            // isDataEmpty={isEmpty}
            // disabled={disabled}
            // isStatic={isStatic}
            focusedAxes={focusedAxes}
            publicMode={publicMode}
            selectedColumns={selectedColumns}
          />
        )}
      </ParentSize>
    </div>
  );
});
