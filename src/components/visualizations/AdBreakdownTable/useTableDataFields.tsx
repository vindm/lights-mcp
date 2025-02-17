import { useMemo } from 'react';
import { ModelField } from '#/packages/model-field';
import { useModelFieldsByAdsAccounts } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { buildPlaceholderDataFields } from '#/src/components/visualizations/AdBreakdownTable/utils';
import { AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';

const excludedDimensions = ['countAdId', 'thumbnailUrl', 'largeThumbnailUrl'];

export const useTableDataFields = (props) => {
  const { model } = props;

  const { modelData, adsAccounts } = model;
  const { modelFieldsMap } = useModelFieldsByAdsAccounts(adsAccounts);

  const modelColumns = modelData.columns;
  const breakdowns = modelData.config.breakdowns;

  const allFields = useMemo<ModelField[]>(() => {
    const fields: AdBreakdownSpecsColumn['propertyName'][] = modelColumns
      .filter(
        (column) =>
          ![
            ...excludedDimensions,
            breakdowns.includes(Breakdown.ASSET_TYPE) ? null : Breakdown.ASSET_TYPE
          ].includes(column.propertyName)
      )
      .map((column) => column.propertyName);

    const finalFields = [
      ...fields.filter((propertyName) => breakdowns.includes(propertyName)),
      ...fields.filter((propertyName) => !breakdowns.includes(propertyName))
    ].filter(Boolean);

    const dataFields =
      modelFieldsMap &&
      (finalFields.map((k) => modelFieldsMap.get(k)).filter(Boolean) as ModelField[]).filter(
        Boolean
      );

    return dataFields?.length
      ? dataFields
      : (buildPlaceholderDataFields(finalFields) as ModelField[]);
  }, [modelColumns, modelFieldsMap, breakdowns]);

  return allFields;
};
