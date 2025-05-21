import { useMemo } from 'react';
import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { AdBreakdownModel, AdBreakdownSpecsColumn } from '#/packages/model/types/AdBreakdownModel';
import {
  FieldGoalDirection,
  FieldRenderFormat,
  ModelField,
  ModelFieldGroupName,
  ModelFieldType,
  isSuperadsMetric
} from '#/packages/model-field';
import { useModelFieldsByAdsAccounts } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { getBreakdownsPropertyNames } from '#/packages/model-field/utils/getBreakdownsPropertyNames';
import { buildPlaceholderDataFields } from '#/src/components/visualizations/AdBreakdownTable/utils';

const excludedDimensions = ['countAdId', 'thumbnailUrl', 'largeThumbnailUrl'];

export const useTableDataFields = (props: { model: AdBreakdownModel }) => {
  const { model } = props;

  const { modelData, adsAccounts } = model;
  const { modelFieldsMap } = useModelFieldsByAdsAccounts(adsAccounts);

  const modelColumns = modelData.columns;
  const breakdowns = modelData.config.breakdowns;

  const allFields = useMemo<ModelField[]>(() => {
    const breakdownNames = getBreakdownsPropertyNames(breakdowns);
    const measurements = modelColumns
      .filter((col) => !breakdownNames.includes(col.propertyName))
      .map((col) => col.propertyName);

    const columns: AdBreakdownSpecsColumn['propertyName'][] = [
      ...breakdowns,
      ...measurements
    ].filter(
      (key) =>
        ![
          ...excludedDimensions,
          breakdowns.includes(Breakdown.ASSET_TYPE) ? null : Breakdown.ASSET_TYPE
        ].includes(key)
    );

    const dataFields =
      modelFieldsMap &&
      (
        columns
          .map(
            (key) =>
              modelColumns.find((c) => c.customBreakdown && c.propertyName === key) ||
              modelFieldsMap.get(key)
          )
          .filter(Boolean) as (ModelField | CustomDimension)[]
      ).map((k) =>
        isSuperadsMetric(k) ? { ...k, renderFormat: FieldRenderFormat.SUPERADS_SCORE } : k
      );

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

    return modelFieldsMap && dataFields?.length
      ? dataFields
      : (buildPlaceholderDataFields(columns) as ModelField[]);
  }, [modelColumns, modelFieldsMap, breakdowns]);

  return allFields;
};
