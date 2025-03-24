import { useMemo } from 'react';
import {
  FieldGoalDirection,
  FieldRenderFormat,
  ModelField,
  ModelFieldGroupName,
  ModelFieldType
} from '#/packages/model-field';
import { useModelFieldsByAdsAccounts } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { getBreakdownsPropertyNames } from '#/packages/model-field/utils/getBreakdownsPropertyNames';
import { buildPlaceholderDataFields } from '#/src/components/visualizations/AdBreakdownTable/utils';
import { AdBreakdownModel, AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';

const excludedDimensions = ['countAdId', 'thumbnailUrl', 'largeThumbnailUrl'];

export const useTableDataFields = (props: { model: AdBreakdownModel }) => {
  const { model } = props;

  const { modelData, adsAccounts } = model;
  const { modelFieldsMap } = useModelFieldsByAdsAccounts(adsAccounts);

  const modelColumns = modelData.columns;
  const breakdowns = modelData.config.breakdowns;

  const allFields = useMemo<ModelField[]>(() => {
    const breakdownNames = getBreakdownsPropertyNames(breakdowns);
    const columns: AdBreakdownSpecsColumn['propertyName'][] = modelColumns
      .filter(
        (column) =>
          ![
            ...excludedDimensions,
            breakdowns.includes(Breakdown.ASSET_TYPE) ? null : Breakdown.ASSET_TYPE
          ].includes(column.propertyName)
      )
      .map((column) => column.propertyName);

    const dataFields =
      modelFieldsMap &&
      ([...breakdowns, ...columns.filter((propertyName) => !breakdownNames.includes(propertyName))]
        .map((k) => (typeof k === 'string' ? modelFieldsMap.get(k) : k))
        .filter(Boolean) as ModelField[]);

    if (breakdowns.length === 0) {
      dataFields?.unshift({
        name: '',
        propertyName: Breakdown.NONE,
        renderFormat: FieldRenderFormat.STRING,
        fieldType: ModelFieldType.DIMENSION,
        goalDirection: FieldGoalDirection.HIGHER,
        groupName: ModelFieldGroupName.CHANNEL_DIMENSION,
        visible: true,
        sql: ''
      } as ModelField);
    }

    return dataFields?.length ? dataFields : (buildPlaceholderDataFields(columns) as ModelField[]);
  }, [modelColumns, modelFieldsMap, breakdowns]);

  return allFields;
};
