import { useMemo } from 'react';
import { AD_ID_BY_PLATFORM } from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import type { ContentItem } from '#/packages/content-item/types/ContentItem';
import { useModelFields } from '#/packages/model-field/hooks/useModelFields';
import type { ModelField } from '#/packages/model-field/types/ModelField';
import {
  getCustomDimensionFields,
  getDimensionFields,
  getMeasurementFields
} from '#/packages/model-field/utils';
import {
  LOGICAL_OPERATOR,
  STRING_COMPARISON
} from '#/src/components/filters/AdBreakdownFilter/enums';
import type {
  AdBreakdownModel,
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AdBreakdownSpecsFilter
} from '#/src/types/AdBreakdownModel';
import type { AdCreative } from '#/src/types/AdCreative';
import { AdCreativeAssetType } from '#/src/types/AdCreative';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import { useAdBreakdownModel } from '../../hooks/AdBreakdownModel/useAdBreakdownModel';
import { createBaseColumn } from '../../hooks/AdBreakdownModel/utils/columns';

const EXCLUDED_COLUMNS = ['accountId', 'breakdown', 'videoAsset', 'imageAsset', 'assetType'];
const createAdCreativeModelSpecs = (
  adsAccount: AdsAccount,
  breakdown: Breakdown | undefined,
  modelData: AdBreakdownSpecs,
  modelFields: ModelField[],
  assetType?: AdCreative['assetType']
): AdBreakdownSpecs =>
  structuredClone({
    ...modelData,
    config: {
      ...modelData.config,
      sort: [
        { propertyName: AD_ID_BY_PLATFORM[adsAccount?.type] || Breakdown.AD_ID, direction: 'DESC' }
      ],
      breakdown: AD_ID_BY_PLATFORM[adsAccount?.type] || Breakdown.AD_ID,
      selectedVisualization: ChartType.PREVIEW,
      dynamicFilters: [
        breakdown && {
          operator: LOGICAL_OPERATOR.AND,
          conditions: [
            {
              propertyName: modelData.config.breakdown,
              operator: STRING_COMPARISON.EQUALS,
              value: breakdown
            }
          ]
        }
      ].filter(Boolean) as AdBreakdownSpecsFilter[]
    },
    columns: [
      createBaseColumn(AD_ID_BY_PLATFORM[adsAccount?.type] || Breakdown.AD_ID),
      createBaseColumn(Breakdown.AD_NAME),
      createBaseColumn(Breakdown.CALL_TO_ACTION_TYPE),
      createBaseColumn(Breakdown.HEADLINE),
      createBaseColumn(Breakdown.COPY),
      createBaseColumn(Breakdown.ASSET_TYPE),
      createBaseColumn(Breakdown.LANDING_PAGE),
      createBaseColumn('thumbnailUrl')
    ] as AdBreakdownSpecsColumn[]
  });

export const useAdCreativeModel = (props: {
  id: ContentItem['id'];
  adsAccount: AdsAccount;
  breakdown?: Breakdown;
  modelData?: AdBreakdownSpecs;
  assetType?: AdCreative['assetType'];
}): AdBreakdownModel => {
  const { id, adsAccount, breakdown, modelData, assetType } = props;

  const { modelFields } = useModelFields(modelData?.config.adsAccountId);

  const input = useMemo<AdBreakdownSpecs | undefined>(
    () =>
      modelData && modelFields?.length && adsAccount
        ? createAdCreativeModelSpecs(adsAccount, breakdown, modelData, modelFields, assetType)
        : undefined,
    [breakdown, modelData, modelFields]
  );

  return useAdBreakdownModel(id, input);
};
