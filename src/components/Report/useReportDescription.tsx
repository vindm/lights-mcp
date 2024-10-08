import React from 'react';
import { ContentItem } from '#/packages/content-items/types/ContentItem';
import { useModelFields } from '#/packages/model-fields/hooks/useModelFields';
import { formatDateRange } from '#/packages/ui';
import { TIME_RANGE_LABELS } from '#/src/components/filters/DataRangeFilter/consts';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';

export const useReportDescription: React.FC<{ model: AdBreakdownModel; report: ContentItem }> = (
  props
) => {
  const { model, report } = props;
  const { description } = report;

  const adsAccount = model.adsAccount;
  const { modelFieldsMap } = useModelFields(adsAccount?.id);

  const config = model.modelData.config;
  const groupedBy = config.breakdown && modelFieldsMap?.get(config.breakdown)?.name;

  const serializedConfig = [
    adsAccount?.adsAccountName,
    config.period?.start
      ? formatDateRange(new Date(config.period.start), new Date(config.period.end), {
          month: 'short'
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
