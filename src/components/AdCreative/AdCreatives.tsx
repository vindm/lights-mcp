import React, { useEffect, useState } from 'react';
import { Skeleton } from '#/packages/ui';
import { BriefStream } from '#/src/components/AdCreativeBrief/BriefStream';
import { AdCreativeInsights } from '#/src/components/AdCreativeInsights/AdCreativeInsights';
import { AdCreativePreview } from '#/src/components/AdCreativePreview/AdCreativePreview';
import { AdCreativeSuggestions } from '#/src/components/AdCreativeSuggestions/AdCreativeSuggestions';
import { ErrorMessage } from '#/src/components/ErrorMessage';
import DateRangeFilter from '#/src/components/filters/DataRangeFilter/DateRangeFilter';
import { Failed } from '#/src/components/visualizations/Chart/EmptyChart';
import { AD_ID_BY_PLATFORM } from '#/src/constants/Platform';
import { useAdCreativeModel } from '#/src/hooks/useAdCreativeModel';
import { useWorkspaceAdsAccount } from '#/src/hooks/useWorkspaceAdsAccount';
import { useAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery';
import { useMetaAssetsQuery } from '#/src/queries/useMetaAssetsQuery';
import { AdBreakdownSpecs, AdBreakdownSpecsPeriod } from '#/src/types/AdBreakdownModel';
import { AdCreative, AdCreativeAsset } from '#/src/types/AdCreative';
import { ChartType } from '#/src/types/ChartType';
import type { ContentItem } from '#/src/types/ContentItem';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';
import { createPeriod } from '#/src/utils/date/createPeriod';
import { AdCreativeInsightsSwitcher } from './AdCreativeInsightsSwitcher';
import { AdsSelector } from './AdsSelector';
import { AdCreativeInsightType } from './enums';

export const AdCreatives: React.FC<{
  id: ContentItem['id'];
  disabled?: boolean;
  adBreakdownData: any;
  modelData: AdBreakdownSpecs;
  countAdId: number;
}> = (props) => {
  const { id, disabled, adBreakdownData, modelData, countAdId } = props;

  const adsAccount = useWorkspaceAdsAccount(modelData?.config.adsAccountId);
  const idAttr = AD_ID_BY_PLATFORM[adsAccount?.type];

  const model = useAdCreativeModel({
    id,
    breakdown: modelData?.config.breakdown && adBreakdownData[modelData.config.breakdown],
    modelData,
    assetType: adBreakdownData?.assetType
  });

  const {
    data: loadedAds,
    isFetching: isAdsFetching,
    isError: isAdsError
  } = useAdBreakdownResultQuery(model, ChartType.TABLE, {
    public: disabled,
    keepPreviousData: true,
    refetchOnWindowFocus: false
  });

  const ads = loadedAds?.result as AdCreative[];

  const [adId, setAdId] = useState<string | undefined>(ads?.[0]?.[idAttr]);
  const [asset, setAsset] = useState<AdCreativeAsset | undefined>(undefined);
  const [view, setView] = useState(AdCreativeInsightType.INSIGHTS);

  const ad = ads?.find((item) => item[idAttr] === adId);

  const { data: assets, isFetching: isAssetsLoading } = useMetaAssetsQuery({
    id,
    public: disabled,
    adId,
    accountId: model?.modelData.config.adsAccountId || ''
  });

  useEffect(() => {
    if (ads && !adId) {
      setAdId(ads[0]?.[idAttr]);
    }
  }, [ads]);

  if (isAdsError) {
    return <ErrorMessage className={'sm:min-h-[720px]'} />;
  }

  return (
    <div className={'flex flex-col flex-1 sm:overflow-hidden'}>
      <div
        className={
          'flex flex-wrap items-center justify-between px-6 py-3 mt-6 gap-3 border border-neutral-2 bg-gray-50'
        }
      >
        <div className={'flex gap-2 items-center flex-wrap'}>
          {countAdId > 1 ? (
            <Skeleton active={!ads?.length || !adId} width={'192px'}>
              <AdsSelector idAttr={idAttr} items={ads} selected={adId} setSelected={setAdId} />
            </Skeleton>
          ) : null}

          <Skeleton active={!ads?.length || !adId}>
            <DateRangeFilter
              size={'xs'}
              value={{
                period: createPeriod(
                  model.modelData.config.period as AdBreakdownSpecsPeriod,
                  model.modelData.config.timeRangeType
                ),
                timeRangeType: model.modelData.config.timeRangeType
              }}
              onChange={(period: any, timeRangeType: TIME_RANGE_TYPE = TIME_RANGE_TYPE.CUSTOM) =>
                model.setDateRange(
                  period?.start
                    ? { start: period.start.toString(), end: period.end.toString() }
                    : period,
                  timeRangeType
                )
              }
            />
          </Skeleton>
        </div>

        <div className={'max-sm:hidden'}>
          <AdCreativeInsightsSwitcher value={view} onChange={setView} />
        </div>
      </div>

      <div
        className={
          'flex flex-col sm:flex-row relative divide-y sm:divide-y-0 sm:divide-x sm:overflow-hidden'
        }
      >
        <div className={'sm:flex-1 sm:overflow-y-auto bg-gray-100'}>
          <div className={'h-full sm:min-h-[720px]'}>
            <div className={'flex flex-1 min-h-full max-w-full justify-center items-center'}>
              <div
                className={
                  'flex flex-1 w-full max-h-full justify-center items-center gap-x-6 rounded-b-lg'
                }
              >
                <AdCreativePreview
                  ad={ad}
                  assets={assets}
                  isError={isAdsError}
                  isLoading={isAdsFetching || isAssetsLoading}
                  onAssetChange={setAsset}
                />
              </div>
            </div>
          </div>
        </div>

        <div className={'relative flex-1'}>
          <div className={'flex sm:absolute inset-0'}>
            <div className={'h-full w-full sm:overflow-y-auto'}>
              <div className={'flex flex-col w-full pb-6 min-h-full'}>
                <div className={'flex sm:hidden p-4 pb-0 justify-center'}>
                  <AdCreativeInsightsSwitcher value={view} onChange={setView} />
                </div>
                {view === AdCreativeInsightType.INSIGHTS ? (
                  <AdCreativeInsights
                    ad={ad}
                    model={model}
                    isLoading={isAdsFetching || isAssetsLoading}
                  />
                ) : null}
                {view === AdCreativeInsightType.BRIEF ? (
                  <BriefStream ad={ad} asset={asset} isAssetLoading={isAssetsLoading} />
                ) : null}
                {view === AdCreativeInsightType.SUGGESTIONS ? (
                  <AdCreativeSuggestions
                    ad={ad}
                    disabled={disabled}
                    asset={asset}
                    model={model}
                    isAssetsLoading={isAssetsLoading}
                  />
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
