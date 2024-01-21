import React from 'react';
import {
  PhotoIcon,
  VideoCameraIcon,
  Square3Stack3DIcon,
  ViewColumnsIcon,
  QueueListIcon
} from '@heroicons/react/24/outline';
import { classNames, truncateText, Skeleton, LoaderOverlay } from '#/packages/ui';
import { MeasurementOption, ModelFields } from '#/src/api/datamodel';
import { ChartType } from '#/src/types/ChartType';
import { MetricsTags, MetricsTagsPlaceholder } from '#/src/components/metrics/MetricsTags';
import { MetricsList } from '#/src/components/metrics/MetricsList';
import { useVisualizationQueryResult } from '#/src/components/visualizations/useVisualizationQueryResult';
import { getAdBreakdownItemsCountLabel } from '#/src/components/AdBreakdown/getAdBreakdownItemsCountLabel';
import { Thumbnail } from '#/src/components/Thumbnail';
import { ItemVisualized, MeasurementVisualized } from '../types';
import { EmptyChart } from '../EmptyChart';
import { ChartLayout } from '../ChartLayout';
import { GALLERY_METRICS_LIMIT } from './utils';
import { usePlaceholder } from './usePlaceholder';
import { AdCreativeAssetType } from '#/src/types/AdCreative';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';

type GalleryChartProps = {
  model: AdBreakdownModel;
  isEmptyFiltered?: boolean;
  isModelUpdating?: boolean;
  width: number;
  height: number;
  countAdId?: number;
  openData?: (item: any) => void;
  openMedia?: (item: any) => void;
  modelFields: ModelFields[];
  disabled?: boolean;
  measurementOptions?: MeasurementOption[];
  visualizedItems: ItemVisualized[];
  visualizedItemsColorScale: (key: string) => string;
  visualizedMeasurementsColorScale: (key: string) => string;
  onVisualizedMeasurementsChanged: (items: MeasurementVisualized[]) => void;
};

const assetTypeLabels: Record<AdCreativeAssetType, { label: string; icon: React.FC<any> }> = {
  [AdCreativeAssetType.IMAGE]: { label: 'Image', icon: PhotoIcon },
  [AdCreativeAssetType.VIDEO]: { label: 'Video', icon: VideoCameraIcon },
  [AdCreativeAssetType.CAROUSEL]: { label: 'Carousel', icon: ViewColumnsIcon },
  [AdCreativeAssetType.MIXED]: { label: 'Mixed', icon: Square3Stack3DIcon },
  [AdCreativeAssetType.UNKNOWN]: { label: 'Unknown', icon: QueueListIcon }
};

export default function GalleryChart(props: GalleryChartProps) {
  const {
    model,
    isModelUpdating,
    isEmptyFiltered,
    visualizedItems,
    modelFields,
    measurementOptions,
    countAdId,
    height,
    visualizedMeasurementsColorScale,
    onVisualizedMeasurementsChanged,
    openData,
    openMedia
  } = props;

  const modelData = model.modelData;

  const {
    isLoading,
    data: loadedData,
    keys: loadedKeys,
    loadedBreakdown,
    includeThumbnail
  } = useVisualizationQueryResult({
    type: ChartType.GALLERY,
    model,
    isModelUpdating,
    visualizedItems
  });

  const placeholder = usePlaceholder({
    count: countAdId || visualizedItems.length || Math.floor(props.width / 250),
    breakdown: loadedBreakdown,
    model,
    visualizedItems
  });

  const showPlaceholder = isLoading && !isEmptyFiltered && !loadedData?.length;
  const keys = showPlaceholder ? placeholder.keys : loadedKeys;
  const data = showPlaceholder ? placeholder.data : loadedData;

  return (
    <ChartLayout
      model={model}
      selectedChartType={ChartType.GALLERY}
      chartOptions={
        measurementOptions ? (
          <MetricsTags
            className='flex-1'
            value={modelData.vizMeasurements?.GALLERY}
            options={measurementOptions}
            disabled={props.disabled}
            limit={GALLERY_METRICS_LIMIT}
            colorScale={visualizedMeasurementsColorScale}
            onChange={onVisualizedMeasurementsChanged}
          />
        ) : (
          <MetricsTagsPlaceholder />
        )
      }
    >
      <div
        className={'relative'}
        style={isEmptyFiltered ? { height } : showPlaceholder ? { minHeight: height } : null}
      >
        <LoaderOverlay
          isLoading={isLoading && !showPlaceholder}
          isInitialLoading={isLoading && !data?.length}
        />
        {data?.length ? (
          <div
            className={classNames('grid gap-4 py-4')}
            style={{
              gridTemplateColumns: `repeat(${Math.floor(props.width / 250)}, minmax(0, 1fr))`
            }}
          >
            {data.map((item) => {
              const assetTypeConfig = assetTypeLabels[item?.assetType as AdCreativeAssetType] || {
                label: 'Image',
                icon: QueueListIcon
              };

              return (
                <div
                  key={item[loadedBreakdown]}
                  className={'rounded border border-neutral-2 hover:bg-gray-100'}
                >
                  {includeThumbnail ? (
                    <div className={'bg-gray-50 relative'}>
                      <Thumbnail
                        lowSrc={item.thumbnailUrl}
                        src={item.largeThumbnailUrl}
                        loading={showPlaceholder}
                        className={'rounded-t w-full h-full'}
                        Loader={null}
                        onClick={() => openMedia?.(item)}
                      />
                      <div className={'absolute bottom-3 left-3'}>
                        <Skeleton active={showPlaceholder}>
                          <div className={'flex items-center p-2 gap-x-2 bg-black/50 rounded'}>
                            <assetTypeConfig.icon className={'w-6 h-6 text-white'} />
                            <span className={'text-sm text-white'}>{assetTypeConfig.label}</span>
                          </div>
                        </Skeleton>
                      </div>
                    </div>
                  ) : (
                    <div
                      className={
                        'bg-gray-50 flex flex-col flex-1 aspect-square items-center justify-center p-4 cursor-pointer gap-y-1'
                      }
                      onClick={() => openData?.(item)}
                    >
                      <Skeleton active={showPlaceholder} width={'75%'}>
                        <p
                          className={
                            'font-medium text-sm text-gray-900 text-center break-all max-w-full'
                          }
                        >
                          {truncateText(item[loadedBreakdown] || 'None', 144)}
                        </p>
                      </Skeleton>
                      {includeThumbnail ? null : (
                        <Skeleton active={showPlaceholder}>
                          <span className='text-xs truncate text-center font-sans font-medium text-gray-500 max-w-full'>
                            {showPlaceholder ? '10 ads' : getAdBreakdownItemsCountLabel(item)}
                          </span>
                        </Skeleton>
                      )}
                    </div>
                  )}
                  <div
                    className={'flex flex-col pt-4 pb-3 px-4 gap-y-2 text-sm cursor-pointer'}
                    onClick={() => openData?.(item)}
                  >
                    {includeThumbnail ? (
                      <Skeleton active={showPlaceholder} width={'75%'}>
                        <h3 className={'truncate text-sm font-semibold'}>
                          {item[loadedBreakdown]}
                        </h3>
                      </Skeleton>
                    ) : null}
                    <MetricsList
                      loading={showPlaceholder}
                      items={keys.map((key: string) => ({ key, value: item[key] }))}
                      modelFields={modelFields}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        ) : isEmptyFiltered ? (
          <EmptyChart />
        ) : null}
      </div>
    </ChartLayout>
  );
}
