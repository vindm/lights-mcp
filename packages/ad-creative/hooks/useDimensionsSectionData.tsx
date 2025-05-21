import { useMemo } from 'react';
import { AD_ID_BY_PLATFORM } from '#/packages/ads-account/constants/Platform';
import { useSimpleAdBreakdownResultQuery } from '#/packages/answer/queries/useAdBreakdownResultQuery/useSimpleAdBreakdownResultQuery';
import { createBaseColumn } from '#/packages/model/hooks/AdBreakdownModel/utils/columns';
import { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { LOGICAL_OPERATOR, STRING_COMPARISON } from '#/src/components/filters/filter/enums';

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
        compareTo: null,
        comparePeriod: null,
        dynamicFilters: [
          {
            operator: LOGICAL_OPERATOR.AND,
            conditions: [
              {
                propertyName: idAttr,
                operator: STRING_COMPARISON.IN,
                value: [adId]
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
