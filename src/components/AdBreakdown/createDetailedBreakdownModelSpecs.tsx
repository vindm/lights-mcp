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
import { VisualizationConfig, visualizationsConfig } from '#/packages/model/visualizationsConfig';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelField, ModelFieldType } from '#/packages/model-field/types/ModelField';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';
import { getDimensionFields } from '#/packages/model-field/utils';
import { LOGICAL_OPERATOR, STRING_COMPARISON } from '#/src/components/filters/filter/enums';

interface CreateDetailedBreakdownModelSpecsProps
  extends Pick<AdBreakdownModel, 'adsAccounts' | 'modelData'> {
  data?: { [key: string]: string | number };
  modelFields?: ModelField[];
  modelFieldsMap?: ModelFieldsMap;
  allowedDimensions?: Breakdown[];
  extraColumns?: string[];
}

export const createDetailedBreakdownModelSpecs = ({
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
}: CreateDetailedBreakdownModelSpecsProps): AdBreakdownSpecs => {
  const modelData = structuredClone(initialModelData);
  const dimensionFields = getDimensionFields(modelFields);

  const currentSelectedVisualization = modelData.config.selectedVisualization;
  const breakdowns = modelData.config.breakdowns;
  const nextBreakdown = (adsAccounts && AD_ID_BY_PLATFORM[adsAccounts[0]?.type]) || Breakdown.AD_ID;
  const visualizationConfig = (visualizationsConfig[currentSelectedVisualization] ||
    visualizationsConfig[ChartType.BAR]) as VisualizationConfig;

  const currentBreakdowns = breakdowns.map(
    (br) => modelData.columns.find((c) => c.customBreakdown && c.propertyName === br) || br
  );

  const nextBreakdowns = [
    ...(dimensionFields
      .filter(
        (field) =>
          field.propertyName !== nextBreakdown &&
          (!allowedDimensions || allowedDimensions.includes(field.propertyName as Breakdown)) &&
          (!extraColumns || !extraColumns.includes(field.propertyName))
      )
      .map((field) => field.propertyName) as Breakdown[])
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

  const dynamicFilters =
    currentBreakdowns && data
      ? [
          ...currentBreakdowns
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
                      (exp) => exp.groupName === data[breakdown.propertyName]
                    )?.rules[0].conditions || []
            }))
            .filter(Boolean),
          ...modelData.config.filters
        ]
      : undefined;

  modelData.config = {
    ...modelData.config,
    selectedVisualization: ChartType.BAR,
    sort: measurementColumns[0]
      ? [{ propertyName: measurementColumns[0].propertyName, direction: 'DESC' }]
      : [],
    breakdowns: nextBreakdowns,
    dynamicFilters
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
        modelData.visualization?.columns,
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
