import { AD_ID_BY_PLATFORM } from '#/packages/ads-account/constants/Platform';
import {
  createBaseColumn,
  createColumn
} from '#/packages/model/hooks/AdBreakdownModel/utils/columns';
import { getVisualizationAxisColumns } from '#/packages/model/hooks/AdBreakdownModel/visualization/columns/getVisualizationAxisColumns';
import { updateVisualizationColumns } from '#/packages/model/hooks/AdBreakdownModel/visualization/columns/updateVisualizationColumns';
import {
  AdBreakdownModel,
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { visualizationsConfig } from '#/packages/model/visualizationsConfig';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelField, ModelFieldType } from '#/packages/model-field/types/ModelField';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';
import { getDimensionFields } from '#/packages/model-field/utils';
import { LOGICAL_OPERATOR, STRING_COMPARISON } from '#/src/components/filters/filter/enums';

export const createDetailedBreakdownModelSpecs = (
  props: {
    data?: any;
    modelFields?: ModelField[];
    modelFieldsMap?: ModelFieldsMap;
    allowedDimensions?: Breakdown[];
    extraColumns?: string[];
  } & Pick<AdBreakdownModel, 'adsAccounts' | 'modelData'>
): AdBreakdownSpecs => {
  const {
    data,
    adsAccounts,
    modelData: initialModelData,
    modelFields,
    modelFieldsMap,
    extraColumns,
    allowedDimensions = [
      Breakdown.AD_NAME,
      Breakdown.ADSET_NAME,
      Breakdown.CAMPAIGN_NAME,
      Breakdown.THUMBNAIL_URL
    ]
  } = props;

  const modelData = structuredClone(initialModelData);
  const dimensionFields = getDimensionFields(modelFields);

  const currentSelectedVisualization = modelData.config.selectedVisualization;
  const breakdowns = modelData.config.breakdowns;
  const nextBreakdown = (adsAccounts && AD_ID_BY_PLATFORM[adsAccounts[0]?.type]) || Breakdown.AD_ID;
  const visualizationConfig =
    visualizationsConfig[currentSelectedVisualization] || visualizationsConfig[ChartType.BAR];

  const currentBreakdowns = breakdowns.map(
    (br) => modelData.columns.find((c) => c.customBreakdown && c.propertyName === br) || br
  );

  const nextBreakdowns = [
    // nextBreakdown,
    ...dimensionFields
      .filter((field) => field.propertyName !== nextBreakdown)
      .filter(
        (field) => !allowedDimensions || allowedDimensions.includes(field.propertyName as Breakdown)
      )
      .filter((field) => (extraColumns ? !extraColumns.includes(field.propertyName) : true))
      .map((field) => field.propertyName)
  ];

  const dimensionColumns = nextBreakdowns.map(createBaseColumn).filter(Boolean);

  const measurementColumns = modelData.columns.filter((col) => {
    const field = modelFieldsMap?.get(col.propertyName);

    return (
      !currentBreakdowns.includes(col.propertyName as Breakdown) &&
      !col.customBreakdown &&
      field?.visible &&
      [
        ModelFieldType.MEASUREMENT,
        ModelFieldType.CALCULATED,
        ModelFieldType.DYNAMIC_MEASUREMENT
      ].includes(field?.fieldType)
    );
  });

  const finalExtraColumns = extraColumns?.map(createBaseColumn) || [];

  modelData.config = {
    ...modelData.config,
    selectedVisualization: ChartType.BAR,
    sort: measurementColumns[0]
      ? [{ propertyName: measurementColumns[0].propertyName, direction: 'DESC' }]
      : [],
    breakdowns: nextBreakdowns,
    dynamicFilters:
      currentBreakdowns && data
        ? currentBreakdowns
            .map((breakdown) => ({
              operator: LOGICAL_OPERATOR.AND,
              conditions:
                typeof breakdown === 'string'
                  ? [
                      {
                        propertyName: breakdown as string,
                        operator: STRING_COMPARISON.IN,
                        value: [data[breakdown]]
                      }
                    ]
                  : breakdown?.customBreakdown?.find(
                      // @fixme
                      (exp) => exp.groupName === data[breakdown.propertyName]
                    )?.rules[0].conditions || []
            }))
            .filter(Boolean)
        : null
  };

  modelData.columns = [
    ...dimensionColumns,
    ...measurementColumns,
    ...finalExtraColumns
  ] as AdBreakdownSpecsColumn[];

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
      ).filter(
        (column) => !currentBreakdowns.includes(column.propertyName as Breakdown)
      ) as AdBreakdownSpecsColumn[])
    ]
  });

  modelData.pagination = {
    pageNumber: 0,
    pageSize: 10
  };

  return modelData;
};
