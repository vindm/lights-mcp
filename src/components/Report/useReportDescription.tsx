import React from 'react';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { useModelFieldsByAdsAccounts } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { formatDateRange } from '#/packages/ui';
import { TIME_RANGE_LABELS } from '#/src/components/filters/date-range/consts';

export const useReportDescription: React.FC<{ model: AdBreakdownModel; report: ContentItem }> = (
  props
) => {
  const { model, report } = props;
  const { description } = report;

  const adsAccounts = model.adsAccounts;
  const { modelFieldsMap } = useModelFieldsByAdsAccounts(adsAccounts);

  const config = model.modelData.config;
  const groupedBy = config.breakdowns
    ?.map((breakdown) =>
      typeof breakdown === 'string' ? modelFieldsMap?.get(breakdown)?.name : breakdown?.name
    )
    .join(', ');

  const serializedConfig = [
    adsAccounts?.map((acc) => acc.adsAccountName).join(', '),
    config.period?.start
      ? formatDateRange(new Date(config.period.start), new Date(config.period.end), {
          month: 'short',
          locale: 'en-GB'
        })
      : TIME_RANGE_LABELS[config.timeRangeType]?.toLowerCase(),
    groupedBy ? `grouped by ${groupedBy}` : null
  ]
    .filter(Boolean)
    .join(', ');

  const finalDescription = [description?.replace(/<[^>]+>/g, ''), serializedConfig]
    .filter(Boolean)
    .join(' — ');

  return finalDescription;
};
