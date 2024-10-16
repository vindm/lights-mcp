import React from 'react';
import { PLATFORM_DECL } from '#/packages/ads-account/constants/Platform';
import { ContentItemDescription } from '#/packages/content-item/components/ContentItemDescription';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { useModelFieldsByAdsAccounts } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Skeleton, classNames, formatDateRange, useComponentInitialized } from '#/packages/ui';
import { TIME_RANGE_LABELS } from '#/src/components/filters/DataRangeFilter/consts';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';

export const ReportDescription: React.FC<{
  model: AdBreakdownModel;
  report?: ContentItem;
  className?: string;
}> = (props) => {
  const { model, report, className } = props;

  const isInit = useComponentInitialized();

  const adsAccounts = model.adsAccounts;
  const { modelFieldsMap } = useModelFieldsByAdsAccounts(adsAccounts);

  const config = model.modelData.config;
  const groupedBy =
    config.breakdown && modelFieldsMap && modelFieldsMap.get(config.breakdown)?.name;

  const serializedConfig = [
    adsAccounts?.map((adsAccount) => adsAccount?.adsAccountName).join(', '),
    !isInit
      ? ''
      : config.period?.start
        ? formatDateRange(new Date(config.period.start), new Date(config.period.end), {
            month: 'short'
          })
        : TIME_RANGE_LABELS[config.timeRangeType]?.toLowerCase(),
    groupedBy ? `grouped by ${groupedBy}` : null
  ]
    .filter(Boolean)
    .join(', ');

  const Icon = adsAccounts?.[0]?.type ? PLATFORM_DECL[adsAccounts[0].type]?.element : null;

  return (
    <div className={classNames('flex items-center gap-1.5', className)}>
      <Skeleton active={!isInit}>{Icon && <Icon className={'w-3 h-3 shrink-0'} />}</Skeleton>
      <Skeleton active={!isInit}>
        {isInit && (
          <ContentItemDescription className={'truncate inline'}>
            {report?.description ? (
              <span
                className={'inline-block'}
                dangerouslySetInnerHTML={{ __html: report?.description || '' }}
              />
            ) : null}
            {report?.description && serializedConfig ? ' — ' : ''}
            {serializedConfig}
          </ContentItemDescription>
        )}
      </Skeleton>
    </div>
  );
};
