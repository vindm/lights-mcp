import { AD_ID_BY_PLATFORM } from '#/packages/ads-account/constants/Platform';
import { ModelFieldsMap } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelField, ModelFieldType } from '#/packages/model-field/types/ModelField';
import { getDimensionFields } from '#/packages/model-field/utils';
import {
  LOGICAL_OPERATOR,
  STRING_COMPARISON
} from '#/src/components/filters/AdBreakdownFilter/enums';
import { visualizationsConfig } from '#/src/config/visualizationsConfig';
import { createBaseColumn, createColumn } from '#/src/hooks/AdBreakdownModel/utils/columns';
import { getVisualizationAxisColumns } from '#/src/hooks/AdBreakdownModel/visualization/columns/getVisualizationAxisColumns';
import { updateVisualizationColumns } from '#/src/hooks/AdBreakdownModel/visualization/columns/updateVisualizationColumns';
import {
  AdBreakdownModel,
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn
} from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const createDetailedBreakdownModelSpecs = (
  props: {
    data: any;
    modelFields?: ModelField[];
    modelFieldsMap?: ModelFieldsMap;
  } & Pick<AdBreakdownModel, 'adsAccounts' | 'modelData'>
): AdBreakdownSpecs => {
  const { data, adsAccounts, modelData: initialModelData, modelFields, modelFieldsMap } = props;

  const modelData = structuredClone(initialModelData);
  const dimensionFields = getDimensionFields(modelFields);

  const currentSelectedVisualization = modelData.config.selectedVisualization;
  const currentBreakdown = modelData.config.breakdown;
  const nextBreakdown = (adsAccounts && AD_ID_BY_PLATFORM[adsAccounts[0]?.type]) || Breakdown.AD_ID;
  const visualizationConfig = visualizationsConfig[currentSelectedVisualization];

  const dimensionColumns = [
    createBaseColumn(nextBreakdown) as AdBreakdownSpecsColumn,
    ...dimensionFields
      .filter((field) => field.propertyName !== nextBreakdown)
      // .filter((field) => isChannelDimension(field))
      .filter((field) =>
        [
          Breakdown.AD_NAME,
          Breakdown.ADSET_NAME,
          Breakdown.CAMPAIGN_NAME,
          Breakdown.THUMBNAIL_URL
        ].includes(field.propertyName)
      )
      .map((field) => createBaseColumn(field.propertyName))
  ].filter(Boolean);

  const measurementColumns = modelData.columns.filter((col) => {
    const field = modelFieldsMap?.get(col.propertyName);

    return (
      col.propertyName !== currentBreakdown &&
      field?.visible &&
      [ModelFieldType.MEASUREMENT, ModelFieldType.CALCULATED].includes(field?.fieldType)
    );
  });

  modelData.config = {
    ...modelData.config,
    selectedVisualization: ChartType.BAR,
    sort: [{ propertyName: nextBreakdown, direction: 'ASC' }],
    selectedRows: undefined,
    breakdown: nextBreakdown,
    dynamicFilters: [
      currentBreakdown
        ? {
            operator: LOGICAL_OPERATOR.AND,
            conditions: [
              {
                propertyName: modelData.config.breakdown as string,
                operator: STRING_COMPARISON.EQUALS,
                value: data[currentBreakdown]
              }
            ]
          }
        : null
    ].filter(Boolean)
  };

  modelData.columns = [...dimensionColumns, ...measurementColumns] as AdBreakdownSpecsColumn[];

  modelData.visualization = updateVisualizationColumns({
    modelData,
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
