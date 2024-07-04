import {
  LOGICAL_OPERATOR,
  STRING_COMPARISON
} from '#/src/components/filters/AdBreakdownFilter/enums';
import { getDimensionFields } from '#/src/components/filters/AdBreakdownFilter/useAdBreakdownFilters';
import { AD_ID_BY_PLATFORM } from '#/src/constants/Platform';
import { createBaseColumn, createColumn } from '#/src/hooks/AdBreakdownModel/utils/columns';
import {
  getVisualizationAxisColumns,
  updateVisualizationAxisColumns
} from '#/src/hooks/AdBreakdownModel/visualization/axisColumns';
import { visualizationConfigs } from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import { ModelField, ModelFieldsMap } from '#/src/hooks/useModelFields';
import {
  AdBreakdownModel,
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn
} from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';

export const createDetailedBreakdownModelSpecs = (
  props: {
    data: any;
    modelFields?: ModelField[];
    modelFieldsMap?: ModelFieldsMap;
  } & Pick<AdBreakdownModel, 'adsAccount' | 'modelData'>
): AdBreakdownSpecs => {
  const { data, adsAccount, modelData: initialModelData, modelFields, modelFieldsMap } = props;

  const modelData = structuredClone(initialModelData);
  const dimensionFields = getDimensionFields(modelFields);

  const currentSelectedVisualization = modelData.config.selectedVisualization;
  const currentBreakdown = modelData.config.breakdown;
  const nextBreakdown = AD_ID_BY_PLATFORM[adsAccount.type] || Breakdown.AD_ID;
  const visualizationConfig = visualizationConfigs[currentSelectedVisualization];

  modelData.config = {
    ...modelData.config,
    selectedRows: undefined,
    breakdown: nextBreakdown,
    dynamicFilters: [
      {
        operator: LOGICAL_OPERATOR.AND,
        conditions: [
          {
            propertyName: modelData.config.breakdown,
            operator: STRING_COMPARISON.EQUALS,
            value: data[currentBreakdown]
          }
        ]
      }
    ]
  };

  modelData.columns = [
    createBaseColumn(nextBreakdown) as AdBreakdownSpecsColumn,
    ...dimensionFields.map((field) => createBaseColumn(field.propertyName)),
    ...modelData.columns.filter((col) => col.propertyName !== currentBreakdown)
  ] as AdBreakdownSpecsColumn[];

  modelData.visualization = updateVisualizationAxisColumns({
    modelData: modelData,
    modelFieldsMap,
    visualizationType: currentSelectedVisualization,
    axis: visualizationConfig.breakdownAxis,
    axisColumns: [
      createColumn(nextBreakdown, visualizationConfig.breakdownAxis) as AdBreakdownSpecsColumn,
      ...(getVisualizationAxisColumns(
        modelData.visualization.columns,
        visualizationConfig.breakdownAxis
      ).filter((column) => column.propertyName !== currentBreakdown) as AdBreakdownSpecsColumn[])
    ]
  });

  modelData.pagination = {
    pageNumber: 0,
    pageSize: 10
  };

  return modelData;
};
