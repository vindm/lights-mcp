import React, { useMemo } from 'react';
import {
  type AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { visualizationsConfig } from '#/packages/model/visualizationsConfig';
import { ModelFieldType, ModelFieldsMap } from '#/packages/model-field';
import { useImmediateItemState } from '#/packages/ui';
import type { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { MetricsTags } from '#/src/components/metrics/MetricsTags';
import { MetricsTagsPlaceholder } from '#/src/components/metrics/MetricsTagsPlaceholder';
import { useColumnsColorScale } from '#/src/components/visualizations/Chart/scale/useColorScale';
import { UseSelectedColumnsState } from '#/src/components/visualizations/useSelectedColumnsState';

export const MeasurementsSelect: React.FC<{
  options?: MetricsDropdownOption[];
  disabled?: boolean;
  selectedColumns?: UseSelectedColumnsState[0];
  setSelectedColumns: UseSelectedColumnsState[1];
  modelFieldsMap?: ModelFieldsMap;
}> = (props) => {
  const { selectedColumns, setSelectedColumns, options, disabled, modelFieldsMap } = props;

  const [value, onChange] = useImmediateItemState<AdBreakdownSpecsColumn['propertyName'][]>(
    selectedColumns,
    setSelectedColumns
  );

  const finalColumns = useMemo<string[]>(
    () =>
      value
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
    [value, modelFieldsMap]
  );

  const selectedColumnColorScale = useColumnsColorScale({
    columns: finalColumns
  });

  return options ? (
    <MetricsTags
      className='flex-1'
      value={value}
      options={options}
      disabled={disabled}
      limit={visualizationsConfig[ChartType.GALLERY].axes[AxisAssignment.Y].max ?? Infinity}
      colorScale={selectedColumnColorScale}
      onChange={onChange}
    />
  ) : (
    <MetricsTagsPlaceholder />
  );
};
