import { useMemo } from 'react';
import { AD_ID_BY_PLATFORM } from '#/packages/ads-account/constants/Platform';
import {
  LOGICAL_OPERATOR,
  STRING_COMPARISON
} from '#/src/components/filters/AdBreakdownFilter/enums';
import { createBaseColumn } from '#/src/hooks/AdBreakdownModel/utils/columns';
import { useSimpleAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery/useSimpleAdBreakdownResultQuery';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const useDimensionsSectionData = (props) => {
  const { id, idAttr, modelConfig, adId, adsAccount, disabled, config, enabled } = props;

  const requestSpecs = useMemo<AdBreakdownSpecs>(
    () => ({
      columns: [
        createBaseColumn(idAttr),
        ...(config.items || []).map((key) => (key === idAttr ? null : createBaseColumn(key)))
      ].filter(Boolean),
      config: {
        ...(modelConfig || {}),
        adsAccountId: adsAccount?.id,
        sort: [{ propertyName: (config.items || [])[0], direction: 'ASC' }],
        compareTimeRangeType: null,
        comparePeriod: null,
        dynamicFilters: [
          {
            operator: LOGICAL_OPERATOR.AND,
            conditions: [
              {
                propertyName: idAttr,
                operator: STRING_COMPARISON.EQUALS,
                value: adId
              }
            ]
          }
        ]
      },
      visualizations: {},
      pagination: { pageNumber: 0, pageSize: 1 }
    }),
    [modelConfig, adId, config.items, adsAccount?.type]
  );

  return useSimpleAdBreakdownResultQuery(id, requestSpecs, ChartType.PREVIEW, {
    enabled: Boolean(adId && enabled),
    public: disabled,
    keepPreviousData: true,
    refetchOnWindowFocus: false
  });
};
