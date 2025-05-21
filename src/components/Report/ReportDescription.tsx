import React, { useMemo } from 'react';
import { PLATFORM_DECL } from '#/packages/ads-account/constants/Platform';
import { usePlatforms } from '#/packages/ads-account/hooks/usePlatforms';
import { ContentItemDescription } from '#/packages/content-item/components/ContentItemDescription';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { useModelFieldsByAdsAccounts } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import {
  AvatarStack,
  Icon,
  Skeleton,
  classNames,
  formatDateRange,
  useComponentInitialized
} from '#/packages/ui';
import { TIME_RANGE_LABELS } from '#/src/components/filters/date-range/consts';

export const ReportDescription: React.FC<{
  model: AdBreakdownModel;
  report?: ContentItem;
  className?: string;
}> = (props) => {
  const { model, report, className } = props;

  const isInit = useComponentInitialized();
  const platforms = usePlatforms();

  const adsAccounts = model.adsAccounts;
  const { modelFieldsMap } = useModelFieldsByAdsAccounts(adsAccounts);

  const config = model.modelData.config;
  const groupedBy =
    modelFieldsMap &&
    config.breakdowns
      ?.map((breakdown) =>
        typeof breakdown === 'string' ? modelFieldsMap.get(breakdown)?.name : breakdown?.name
      )
      .join(', ');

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

  const usedPlatforms = useMemo(
    () => Array.from(new Set(adsAccounts?.map((acc) => acc.type) || [])).filter(Boolean),
    [adsAccounts]
  );
  const isMultiple = usedPlatforms.length > 1;

  const PlatformIcon = adsAccounts?.[0]?.type ? PLATFORM_DECL[adsAccounts[0].type]?.element : null;

  return (
    <div className={classNames('flex items-center gap-1.5', className)}>
      <Skeleton active={!isInit}>
        {isMultiple ? (
          <AvatarStack
            size={'sm'}
            total={usedPlatforms?.length}
            limit={5}
            direction={'ltr'}
            defaultColor={'group-hover/header:bg-dark-100 bg-neutral-50'}
            avatarClassName={classNames('outline-0 rounded-xs transition-all', 'shadow-none')}
          >
            {usedPlatforms
              .slice(0, 5)
              .reverse()
              .map((id) => (
                <Icon
                  key={id}
                  icon={platforms.get(id)?.element}
                  iconProps={{ className: 'w-3.5 h-3.5' }}
                />
              ))}
          </AvatarStack>
        ) : (
          PlatformIcon && <PlatformIcon className={'w-3 h-3 shrink-0'} />
        )}
      </Skeleton>
      <Skeleton active={!isInit}>
        {isInit && (
          <ContentItemDescription className={'truncate inline'}>
            {report?.description
              ? report?.description.replace(/<\/?[^>]+(>|$)/g, '').replace(/\n/g, '') || ''
              : null}
            {report?.description && serializedConfig ? ' — ' : ''}
            {serializedConfig}
          </ContentItemDescription>
        )}
      </Skeleton>
    </div>
  );
};
